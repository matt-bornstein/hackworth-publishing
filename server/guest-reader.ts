import { createHmac, randomBytes, timingSafeEqual } from 'node:crypto'

const cookie = '__Host-living-pages-reader='
const lifetime = 8 * 60 * 60

// A random handle for metering, not a login. All instances can verify it;
// rotating the server credential also expires outstanding guest permits.
function signature(payload: string, key: string) {
  return createHmac('sha256', key).update('living-pages:guest-reader:v1:').update(payload).digest('base64url')
}

export function guestReader(request: Request, key: string) {
  const value = request.headers.get('cookie')?.split(';').map(c => c.trim())
    .find(c => c.startsWith(cookie))?.slice(cookie.length)
  const match = value?.match(/^([a-f0-9]{32})\.(\d{1,12})\.([A-Za-z0-9_-]{43})$/)
  if (!match) return
  const [, id, expires, mac] = match
  if (Number(expires) * 1000 <= Date.now()) return
  const expected = signature(`${id}.${expires}`, key)
  if (timingSafeEqual(Buffer.from(mac), Buffer.from(expected))) return id
}

export function guestCookie(request: Request, key: string) {
  // Rechecking availability must not reset a reader's allowance.
  const id = guestReader(request, key) ?? randomBytes(16).toString('hex')
  const payload = `${id}.${Math.floor(Date.now() / 1000) + lifetime}`
  return `${cookie}${payload}.${signature(payload, key)}; Path=/; Max-Age=${lifetime}; HttpOnly; Secure; SameSite=Strict`
}
