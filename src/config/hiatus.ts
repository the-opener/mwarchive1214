// The public site and the package files served alongside it pause together.
// The community API has the corresponding FIRMWARE_PAUSED binding in both Wrangler configs.
import { ARCHIVE } from './archive.ts'
// The archive keeps the shop open: it builds only in the browser, from the musician's own OS file.
export const SITE_HIATUS = !ARCHIVE
export const HIATUS_TITLE = "We've completely lost the plot"
export const HIATUS_DESCRIPTION = 'A note from Jannik, how to restore stock firmware, the Modwerk modding guidelines and a credit to Octabam.'
export const PAUSE_MESSAGE = 'Firmware builds, downloads and new installs are paused.'
