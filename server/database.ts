import { readdir, readFile } from 'node:fs/promises'
import pg from 'pg'

export type Query = <T = Record<string, unknown>>(sql: string, params?: unknown[]) => Promise<T[]>
type Database = {
  query: Query
  transaction<T>(run: (query: Query) => Promise<T>): Promise<T>
}

function postgres(connectionString: string): Database {
  const pool = new pg.Pool({ connectionString, max: 5, connectionTimeoutMillis: 5000 })
  const queries = (client: pg.Pool | pg.PoolClient): Query =>
    async <T>(sql: string, params?: unknown[]) => (await client.query(sql, params)).rows as T[]
  return {
    query: queries(pool),
    async transaction(run) {
      const client = await pool.connect()
      try {
        await client.query('begin')
        const result = await run(queries(client))
        await client.query('commit')
        return result
      } catch (error) {
        await client.query('rollback')
        throw error
      } finally {
        client.release()
      }
    },
  }
}

// Tests use independent in-memory stores. Development persists in .pglite
// and runs the same SQL migrations as the published Postgres database.
export async function localDatabase(directory?: string): Promise<Database & { close(): Promise<void> }> {
  const { PGlite } = await import('@electric-sql/pglite')
  const db = new PGlite(directory)
  try {
    await db.exec('create table if not exists schema_migrations (name text primary key)')
    const done = new Set((await db.query<{ name: string }>('select name from schema_migrations')).rows.map(r => r.name))
    for (const file of (await readdir('migrations')).sort()) {
      if (!file.endsWith('.sql') || done.has(file)) continue
      const migration = await readFile(`migrations/${file}`, 'utf8')
      await db.transaction(async tx => {
        await tx.exec(migration)
        await tx.query('insert into schema_migrations (name) values ($1)', [file])
      })
    }
  } catch (error) {
    await db.close().catch(() => {})
    throw error
  }
  return {
    query: async <T>(sql: string, params?: unknown[]) => (await db.query<T>(sql, params)).rows,
    transaction: run => db.transaction(tx =>
      run(async <T>(sql: string, params?: unknown[]) => (await tx.query<T>(sql, params)).rows)),
    close: () => db.close(),
  }
}

// Vite can reload this module. Never open the same local directory twice.
const shared = globalThis as typeof globalThis & { livingPagesDB?: Promise<Database> }

export function database(): Promise<Database> {
  const url = process.env.DATABASE_URL?.trim()
  if (url) return shared.livingPagesDB ??= Promise.resolve(postgres(url))
  if (process.env.CURSOR_APP_ID?.trim() || process.env.VERCEL) {
    throw new Error('Published narration requires Postgres')
  }
  return shared.livingPagesDB ??= localDatabase(process.env.NODE_ENV === 'production' ? undefined : '.pglite')
    .catch(error => {
      shared.livingPagesDB = undefined
      throw error
    })
}
