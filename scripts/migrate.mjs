import { readdir, readFile } from 'node:fs/promises'
import pg from 'pg'

const url = process.env.DATABASE_URL?.trim()
if (!url) {
  console.log('migrate: no hosted database for this build')
  process.exit(0)
}

// Keep the migration lock on a single connection across transactions.
const client = new pg.Client({ connectionString: process.env.DATABASE_URL_UNPOOLED?.trim() || url })
try {
  await client.connect()
  await client.query("set lock_timeout = '60s'")
  await client.query('select pg_advisory_lock(7272741)')
  await client.query(`create table if not exists schema_migrations (
    name text primary key, applied_at timestamptz not null default now()
  )`)
  const done = new Set((await client.query('select name from schema_migrations')).rows.map(r => r.name))
  for (const file of (await readdir('migrations')).sort()) {
    if (!file.endsWith('.sql') || done.has(file)) continue
    await client.query('begin')
    try {
      await client.query(await readFile(`migrations/${file}`, 'utf8'))
      await client.query('insert into schema_migrations (name) values ($1)', [file])
      await client.query('commit')
      console.log(`migrate: applied ${file}`)
    } catch (error) {
      await client.query('rollback')
      throw error
    }
  }
} catch (error) {
  // Connection errors may include private connection details.
  console.error('Database migration failed:', error.code ?? 'unknown error')
  process.exitCode = 1
} finally {
  await client.end()
}
