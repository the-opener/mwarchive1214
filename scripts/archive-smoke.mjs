// SPDX-License-Identifier: GPL-3.0-or-later
// Serves the built archive under /mwarchive1214/, as GitHub Pages will, and checks in
// Chromium that the shop opens with no account and sends no request to another site.
import { createServer } from 'node:http'
import { readFile, stat } from 'node:fs/promises'
import { extname, join, normalize } from 'node:path'
import { chromium } from 'playwright'

const root = process.argv[2] ?? 'dist', prefix = '/mwarchive1214/'
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml',
  '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.wasm': 'application/wasm', '.webmanifest': 'application/manifest+json' }
const server = createServer(async (req, res) => {
  const url = new URL(req.url, 'http://x')
  if (!url.pathname.startsWith(prefix)) { res.writeHead(404).end(); return }
  let file = normalize(join(root, decodeURIComponent(url.pathname.slice(prefix.length))))
  try { if ((await stat(file)).isDirectory()) file = join(file, 'index.html') } catch { file = join(root, '404.html') }
  try { res.writeHead(200, { 'content-type': types[extname(file)] ?? 'application/octet-stream' }).end(await readFile(file)) }
  catch { res.writeHead(404).end() }
}).listen(4173)
const base = 'http://localhost:4173' + prefix
const browser = await chromium.launch()
const page = await browser.newPage()
const outside = [], failures = []
page.on('request', request => { if (!request.url().startsWith('http://localhost:4173/') && !request.url().startsWith('data:') && !request.url().startsWith('blob:')) outside.push(request.url()) })
page.on('pageerror', error => failures.push('page error: ' + error.message))
const check = async (hash, expect) => {
  await page.goto(base + hash, { waitUntil: 'networkidle' })
  await page.waitForTimeout(1500)
  const text = await page.locator('body').innerText()
  for (const want of expect) if (!text.includes(want)) failures.push(`${hash || 'home'}: missing "${want}"`)
  for (const banned of ['Sign in', 'Create account', 'Log in', 'Account / sign in', 'Support Modwerk', 'Works for me', 'Report an issue', 'Reviews & discussion'])
    if (text.includes(banned)) failures.push(`${hash || 'home'}: still shows "${banned}"`)
  console.log('ok', hash || 'home')
}
await check('', ['Choose your machine', 'Unofficial archive'])
await check('#library', ['Mini Verb'])
await check('#module/miniverb', ['Mini Verb'])
await check('#octatrack/set', [])
await check('#faq', [])
await check('#account/login', ['Not in this archive'])
await check('#forum', ['Not in this archive'])
if (await page.goto(base + '#library', { waitUntil: 'networkidle' }) && await page.locator('.bookmark-toggle').count()) failures.push('#library: still shows bookmark buttons')
await browser.close(); server.close()
if (outside.length) failures.push('requests to other sites:\n  ' + [...new Set(outside)].join('\n  '))
if (failures.length) { console.error(failures.join('\n')); process.exit(1) }
console.log('Archive smoke test passed.')
