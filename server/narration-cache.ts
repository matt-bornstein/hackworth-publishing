import { database, type Query } from './database.js'

export type Recording = { mp3: Uint8Array; starts: number[]; wordStarts?: number[] | null }
type Generate = () => Promise<Recording | Response>

// Each process shares in-flight work. The database coordinates cold misses
// between processes and retains completed recordings across deployments.
export function recordingCache(open = database) {
  const pending = new Map<string, ReturnType<Generate>>()

  async function load(fingerprint: string, generate: Generate) {
    const db = await open()
    const find = async (query: Query) => (await query<Recording>(
      'select mp3, starts, word_starts as "wordStarts" from narration_clips where fingerprint = $1', [fingerprint],
    ))[0]
    const existing = await find(db.query)
    if (existing) return existing

    return db.transaction(async query => {
      // A transaction-scoped lock also works through a transaction pooler.
      // Recheck after waiting: another server may just have paid for this take.
      await query('select pg_advisory_xact_lock(hashtextextended($1, 0))', [fingerprint])
      const saved = await find(query)
      if (saved) return saved
      const result = await generate()
      if (result instanceof Response) return result // no negative caching
      await query('insert into narration_clips (fingerprint, mp3, starts, word_starts) values ($1, $2, $3, $4)',
        [fingerprint, result.mp3, result.starts, result.wordStarts ?? null])
      return result
    })
  }

  return (fingerprint: string, generate: Generate) => {
    const current = pending.get(fingerprint)
    if (current) return current
    const job = load(fingerprint, generate).finally(() => pending.delete(fingerprint))
    pending.set(fingerprint, job)
    return job
  }
}
