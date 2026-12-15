// SPDX-License-Identifier: GPL-3.0-or-later
import { describe, expect, it } from 'vitest'
import { archiveResponse } from './archive'

describe('archive service stand-in', () => {
  it('reports no accounts, so sign-in never appears', async () => {
    expect(await archiveResponse('/auth/session', 'GET').json()).toEqual({ available: false, admin: false, user: null })
  })
  it('lets every build through without an account', async () => {
    const reply = archiveResponse('/auth/build-access', 'POST')
    expect(reply.ok).toBe(true)
  })
  it('offers no hosted base images, so builds use your own OS file', async () => {
    expect(await archiveResponse('/bases', 'GET').json()).toEqual({ images: [] })
  })
  it('refuses everything else without contacting a server', () => {
    expect(archiveResponse('/forum/threads', 'POST').status).toBe(503)
  })
})
