// SPDX-License-Identifier: GPL-3.0-or-later
// Fails when the built archive holds something it must not publish: Elektron OS or base
// files, the excluded Midiverb modules, or a page that may talk to a server.
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'

const root = process.argv[2] ?? 'dist'
const problems = []
const walk = dir => readdirSync(dir).flatMap(name => {
  const path = join(dir, name)
  return statSync(path).isDirectory() ? walk(path) : [path]
})
for (const path of walk(root)) {
  const rel = relative(root, path)
  if (/\.(syx|img|bin|hex|zip)$/i.test(rel)) problems.push(rel + ': firmware-like file')
  if (/midiverb/i.test(rel)) problems.push(rel + ': excluded Midiverb module')
  if (rel.endsWith('.html')) {
    const policy = readFileSync(path, 'utf8').replaceAll('&#39;', "'").match(/connect-src ([^;"]*)/)?.[1]?.trim()
    if (policy !== undefined && policy !== "'self'") problems.push(rel + ': connect-src allows ' + policy)
  }
}
if (problems.length) { console.error(problems.join('\n')); process.exit(1) }
console.log('Archive audit passed.')
