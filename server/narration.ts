import { createHash } from 'node:crypto'
import { getIdentity } from '../cursor/identity.js'
import { passageRoot } from '../src/story/narration-proof.js'
import { maxTakeChars, maxTakeCues, voices, type SpokenTitle, type VoiceProblem } from '../src/story/voices.js'
import { guestCookie, guestReader } from './guest-reader.js'
import { recordingCache } from './narration-cache.js'
import { approvedChapters } from './narration-roots.js'

const noStore = { 'Cache-Control': 'private, no-store' }
const maxBytes = 6144
const recordings = recordingCache()
type Take = { book: SpokenTitle; text: string; offsets: number[]; proof: unknown }

function fail(status: number, problem?: VoiceProblem) {
  const headers = new Headers(noStore)
  if (problem) headers.set('X-Narration-Error', problem)
  return new Response(null, { status, headers })
}

async function providerFailure(response: Response) {
  // ElevenLabs reports both rejected credentials and exhausted quota as
  // 401 on some accounts. Neither is a problem with the reader's session.
  const body = await response.json().catch(() => null)
  const code = body?.detail?.code ?? body?.detail?.status
  if (code === 'voice_not_found' || code === 'voice_access_denied') return fail(502, 'voice')
  if (code === 'quota_exceeded' || code === 'insufficient_credits' || response.status === 402) return fail(502, 'credits')
  if (code === 'missing_permissions' || code === 'insufficient_permissions' || response.status === 403) return fail(502, 'permission')
  if (code === 'invalid_api_key' || response.status === 401) return fail(502, 'key')
  if (response.status === 429) return fail(429, 'busy')
  return fail(502, 'service')
}

async function readTake(request: Request): Promise<Take | undefined> {
  if (Number(request.headers.get('content-length')) > maxBytes) return
  const reader = request.body?.getReader()
  if (!reader) return
  const bytes = new Uint8Array(maxBytes)
  let length = 0
  while (true) {
    const { done, value } = await reader.read()
    if (done) break
    if (length + value.length > maxBytes) {
      await reader.cancel()
      return
    }
    bytes.set(value, length)
    length += value.length
  }
  const { book, text, offsets, proof } = JSON.parse(new TextDecoder().decode(bytes.subarray(0, length)))
  if (typeof book !== 'string' || !Object.hasOwn(voices, book)) return
  if (typeof text !== 'string' || !text.trim() || text.length > maxTakeChars) return
  if (!Array.isArray(offsets) || offsets[0] !== 0 || offsets.length > maxTakeCues) return
  if (!offsets.every((at, i) => Number.isSafeInteger(at) && at < text.length && (!i || at > offsets[i-1]))) return
  return { book: book as SpokenTitle, text, offsets, proof }
}

// Normal reading uses about 1,000 characters a minute. Allow a little fast
// browsing, but bound simultaneous jobs and credit use on each warm instance.
const usage = new Map<string, { until: number; chars: number; jobs: number }>()
let pending = 0
function reserve(reader: string, chars: number, guest: boolean) {
  if (pending >= 4) return false
  const now = Date.now()
  for (const [id, entry] of usage) if (entry.until <= now) usage.delete(id)
  const limits = [{ id: reader, span: 60_000, chars: 5_000, jobs: 18 }]
  // Cookies can be discarded, so also bound spend across all guest sessions.
  if (guest) limits.push(
    { id: 'guest-minute', span: 60_000, chars: 12_000, jobs: 36 },
    { id: 'guest-hour', span: 3_600_000, chars: 100_000, jobs: 1_000 },
  )
  const windows = limits.map(limit => ({
    limit, entry: usage.get(limit.id) ?? { until: now + limit.span, chars: 0, jobs: 0 },
  }))
  if (windows.some(({ entry, limit }) => entry.chars + chars > limit.chars || entry.jobs >= limit.jobs)) return false
  for (const { entry, limit } of windows) {
    usage.set(limit.id, { ...entry, chars: entry.chars + chars, jobs: entry.jobs + 1 })
  }
  return true
}

type Alignment = { characters: string[]; character_start_times_seconds: number[] }

/** Map the provider's actual character times to our UTF-16 caption offsets.
 * Paragraph breaks can be collapsed, expanded to CRLF, or padded. Ignore
 * only whitespace; never guess timings or match different spoken words. */
function cueTimes({ text, offsets }: Take, alignment?: Alignment | null) {
  if (!alignment) return
  const { characters, character_start_times_seconds: times } = alignment
  if (!Array.isArray(characters) || !Array.isArray(times) || characters.length !== times.length) return
  const starts = [0]
  let wordStarts: number[] | undefined = []
  let offset = 0
  for (const [i, token] of characters.entries()) {
    if (typeof token !== 'string') return
    for (const character of token) {
      if (/\s/u.test(character)) continue
      while (offset < text.length && /\s/u.test(text[offset])) offset++
      if (!text.startsWith(character, offset)) return
      if (offset === offsets[starts.length]) {
        if (!Number.isFinite(times[i]) || times[i] <= starts[starts.length-1]) return
        if (wordStarts?.length && wordStarts.at(-1)! >= times[i]) wordStarts = undefined
        starts.push(times[i])
      }
      // Word boundaries belong to the original captions, not the provider's
      // whitespace. A bad word time must never invalidate a playable take.
      if (wordStarts && (offset === offsets[starts.length-1] || /\s/u.test(text[offset-1]))) {
        if (Number.isFinite(times[i]) && times[i] >= (wordStarts.at(-1) ?? 0)) wordStarts.push(times[i])
        else wordStarts = undefined
      }
      offset += character.length
    }
  }
  if (starts.length === offsets.length && !text.slice(offset).trim()) return { starts, wordStarts }
}

async function synthesize(take: Take, key: string, url: string, body: string) {
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'xi-api-key': key },
    body,
    // A paid generation may now have other listeners. Finish and save it
    // even if the first listener skips away after the request was sent.
    signal: AbortSignal.timeout(30_000),
    redirect: 'error',
    cache: 'no-store',
  })
  if (!response.ok) return providerFailure(response)
  const { audio_base64: encoded, alignment, normalized_alignment } = await response.json()
  if (typeof encoded !== 'string' || !encoded || encoded.length > 5_600_000) return fail(502, 'audio')
  const mp3 = Buffer.from(encoded, 'base64')
  if (mp3.toString('latin1',0,3) !== 'ID3' && !(mp3[0] === 0xff && (mp3[1] & 0xe0) === 0xe0)) {
    return fail(502, 'audio')
  }
  const timing = cueTimes(take, alignment) ?? cueTimes(take, normalized_alignment)
  if (timing) return { mp3, ...timing }
  return take.offsets.length === 1 ? { mp3, starts: [0] } : fail(502, 'timing')
}

export async function narration(request: Request, credential: string | undefined, record = recordings) {
  const site = request.headers.get('sec-fetch-site')
  if (site !== null && site !== 'same-origin' && site !== 'none') return fail(403)
  if (request.method !== 'GET' && request.method !== 'POST') return fail(405)
  const viewer = await getIdentity(request)
  // Only a genuinely absent identity may start an anonymous reading.
  if (viewer.verified ? viewer.kind !== 'person' : viewer.reason !== 'missing_header') return fail(401, 'session')
  const key = credential?.trim()
  if (request.method === 'GET') {
    if (!key || viewer.verified) return Response.json({ available: !!key }, { headers: noStore })
    return Response.json({ available: true, guest: true }, {
      headers: { ...noStore, 'Set-Cookie': guestCookie(request, key) },
    })
  }
  if (!key) return fail(503, 'unconfigured')
  const reader = viewer.verified ? viewer.sub : guestReader(request, key)
  if (!reader) return fail(401, 'session')
  if (!viewer.verified && site === null) {
    const origin = request.headers.get('origin')
    if (!origin || origin === 'null') return fail(403)
  }
  if (!/^application\/json(?:;|$)/i.test(request.headers.get('content-type') ?? '')) return fail(415)
  const take = await readTake(request).catch(() => undefined)
  if (!take) return fail(400)
  // Check the same exact chapter proof for every listener, even on a hit.
  // Neither an object ID nor a chapter number is enough to request audio.
  const root = await passageRoot(take.book, take, take.proof)
  if (!root || !approvedChapters.has(root)) return fail(422, 'edition')

  const voice = voices[take.book]
  const url = `https://api.elevenlabs.io/v1/text-to-speech/${voice.id}/with-timestamps?output_format=mp3_44100_128`
  const body = JSON.stringify({ text: take.text, model_id: voice.model, voice_settings: voice.settings })
  const fingerprint = createHash('sha256').update(JSON.stringify([take.book, url, body, take.offsets])).digest('hex')
  try {
    const clip = await record(fingerprint, async () => {
      if (request.signal.aborted) return fail(408, 'offline')
      if (!reserve(reader, take.text.length, !viewer.verified)) return fail(429, 'busy')
      pending++
      try {
        return await synthesize(take, key, url, body)
      } catch {
        return fail(502, 'service')
      } finally {
        pending--
      }
    })
    if (clip instanceof Response) return clip
    const headers = new Headers({
      ...noStore, 'Content-Type': 'audio/mpeg', 'X-Passage-Starts': JSON.stringify(clip.starts),
    })
    if (clip.wordStarts) {
      const times = JSON.stringify(clip.wordStarts)
      if (times.length <= 4096) headers.set('X-Word-Starts', times)
    }
    return new Response(new Uint8Array(clip.mp3), { headers })
  } catch {
    // Never fall through to a second, uncached provider call on storage errors.
    return fail(503, 'storage')
  }
}
