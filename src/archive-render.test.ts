// @vitest-environment jsdom
// SPDX-License-Identifier: GPL-3.0-or-later
// Renders the whole app as the archive build does (VITE_ARCHIVE=1), with no server behind it.
import 'fake-indexeddb/auto'
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

vi.hoisted(() => {
  window.matchMedia = (query: string) => ({ matches: false, media: query, onchange: null, addListener: () => {}, removeListener: () => {}, addEventListener: () => {}, removeEventListener: () => {}, dispatchEvent: () => true }) as unknown as MediaQueryList
})
vi.mock('./config/archive', async original => ({ ...await original<typeof import('./config/archive')>(), ARCHIVE: true }))
vi.mock('./config/hiatus', async original => ({ ...await original<typeof import('./config/hiatus')>(), SITE_HIATUS: false }))
vi.mock('./engine/protocol', async original => ({ ...await original<typeof import('./engine/protocol')>(), USB_LINK: false }))

let root: Root, container: HTMLDivElement
const requests: string[] = []
beforeEach(() => {
  requests.length = 0
  vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true)
  vi.stubGlobal('fetch', vi.fn(async (input: string) => { requests.push(String(input)); return new Response('{}', { status: 404 }) }))
  HTMLDialogElement.prototype.showModal = function () { this.setAttribute('open', '') }
  HTMLDialogElement.prototype.close = function () { this.removeAttribute('open') }
  vi.spyOn(window, 'scrollTo').mockImplementation(() => {})
  vi.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(() => {})
  vi.spyOn(HTMLMediaElement.prototype, 'load').mockImplementation(() => {})
  for (const name of ['scrollTo', 'scrollIntoView']) Object.defineProperty(HTMLElement.prototype, name, { configurable: true, value: () => {} })
  container = document.createElement('div'); document.body.append(container); root = createRoot(container)
})
afterEach(async () => { await act(() => root.unmount()); container.remove(); vi.restoreAllMocks(); vi.unstubAllGlobals(); localStorage.clear() })

async function open(hash: string, want?: string) {
  window.location.hash = hash
  const { default: Workspace } = await import('./Workspace')
  await act(async () => root.render(createElement(Workspace)))
  await act(() => vi.dynamicImportSettled())
  if (want) await vi.waitFor(() => { if (!container.textContent?.includes(want)) throw new Error('waiting for ' + want) }, { timeout: 20_000, interval: 100 })
  return container.textContent ?? ''
}

describe('archive build', { timeout: 60_000 }, () => {
  it('opens the machine overview with the archive note and no sign-in', async () => {
    const text = await open('overview', 'Choose your machine')
    expect(text).toContain('Choose your machine')
    expect(text).toContain('Unofficial archive')
    for (const banned of ['Sign in', 'Create account', 'Support Modwerk']) expect(text).not.toContain(banned)
  })
  it('lists modules in the library and opens a module page', async () => {
    expect(await open('library', 'Mini Verb')).toContain('Mini Verb')
    await act(() => root.unmount()); root = createRoot(container)
    const module = await open('module/miniverb', 'Mini Verb')
    expect(module).toContain('Mini Verb')
    for (const banned of ['Works for me', 'Report an issue', 'Reviews & discussion', 'Sign in']) expect(module).not.toContain(banned)
    expect(container.querySelector('.bookmark-toggle')).toBeNull()
  })
  it('answers account and forum pages with a note instead of a sign-in', async () => {
    expect(await open('account/login', 'Not in this archive')).toContain('Not in this archive')
  })
  it('never asks a server for anything but the site’s own files', async () => {
    await open('overview')
    expect(requests.filter(url => /^https?:/.test(url) && !url.startsWith(window.location.origin))).toEqual([])
  })
})
