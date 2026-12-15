import { ARCHIVE } from './config/archive.ts'
export const SITE_NAME = ARCHIVE ? 'Modwerk Archive' : 'Modwerk'
/** A page's title as tabs, bookmarks and link previews show it: the page first, then the site. */
export function pageTitle(name: string, site: string = SITE_NAME): string { return name + ' · ' + site }
export const HOME_TITLE = ARCHIVE ? SITE_NAME + ' · Unofficial copy of the Modwerk mod shop' : SITE_NAME + ' · Community mods for electronic music hardware'
export const HOME_DESCRIPTION = ARCHIVE ? 'An unofficial, account-free archive of the Modwerk mod shop. Browse community mods for Elektron hardware and build firmware in your browser from your own OS file. Not run by Modwerk.' : 'Community mods for electronic music hardware. Build Octatrack, Digitakt, Digitone and Rytm firmware in your browser, or help open up the next instrument. Firmware stays on your device.'
