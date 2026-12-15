// SPDX-License-Identifier: GPL-3.0-or-later
// Archive build (VITE_ARCHIVE=1): a static, account-free copy of the mod shop. No community service, accounts,
// usage counts or hosted OS files: modules are browsed and built in the browser from the musician's own OS file.
// Read by the site (import.meta.env) and by vite.config.ts in Node (process.env).
type Env = { VITE_ARCHIVE?: string }
const viteEnv = (import.meta as { env?: Env }).env
const nodeEnv = (globalThis as { process?: { env?: Env } }).process?.env
export const ARCHIVE = (viteEnv?.VITE_ARCHIVE ?? nodeEnv?.VITE_ARCHIVE) === '1'
/** Where this archive's own source lives; shown on the About page and in the sidebar. */
export const ARCHIVE_SOURCE = 'https://github.com/the-opener/mwarchive1214'
export const UPSTREAM_SOURCE = 'https://github.com/repeat98/modwerk'
export const UPSTREAM_REVISION = '4c707cbc9504379d8e8eb8d59cd733c919733ca1'

/** The answers the archive gives in place of the community service: nobody is signed in, building needs no account,
 * no prebuilt bases or stock OS copies are offered, and everything else is unavailable. Nothing leaves the browser. */
export function archiveResponse(path: string, method: string): Response {
  const route = path.split('?')[0]
  const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } })
  if (method === 'GET' && route === '/auth/session') return json({ available: false, admin: false, user: null })
  if (method === 'GET' && route === '/developer/auth/session') return json({ available: false, user: null })
  if (method === 'GET' && route === '/catalog') return json([])
  if (method === 'GET' && route === '/bases') return json({ images: [] })
  if (method === 'POST' && route === '/auth/build-access') return json({ ok: true })
  return json({ error: 'This archive has no accounts or community service.' }, 503)
}
