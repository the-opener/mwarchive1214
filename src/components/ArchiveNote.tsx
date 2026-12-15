// SPDX-License-Identifier: GPL-3.0-or-later
import { ARCHIVE_SOURCE, UPSTREAM_REVISION, UPSTREAM_SOURCE } from '../config/archive'

/** Says what this copy is: an unofficial, account-free archive of the mod shop, with its source and the original's. */
export function ArchiveNote({ compact = false }: { compact?: boolean }) {
  const links = <>
    <a href={ARCHIVE_SOURCE} target="_blank" rel="noreferrer">Archive source</a>
    <a href={UPSTREAM_SOURCE + '/tree/' + UPSTREAM_REVISION} target="_blank" rel="noreferrer">Original Modwerk source</a>
    <a href="#credits">Credits</a>
  </>
  if (compact) return links
  return <section className="archive-note" aria-label="About this archive">
    <p><strong>Unofficial archive.</strong> A copy of Modwerk’s mod shop with no accounts. Builds run in this browser from your own OS file; nothing is sent anywhere.</p>
    <p>Not run by Modwerk or Jannik Aßfalg. Modules belong to their authors under their own licences.</p>
    <nav className="archive-note-links" aria-label="Archive links">{links}</nav>
  </section>
}

/** Shown in the archive build for a page that needs an account or the community service (account, forum, news, support). */
export function ArchiveClosedPage() {
  return <section className="archive-closed-page">
    <h1>Not in this archive</h1>
    <p>This page needs an account or Modwerk’s community service, and this archive has neither. The module library, the module pages and firmware builds all work without one.</p>
    <p><a className="button button-primary" href="#library">Open the module library</a></p>
  </section>
}
