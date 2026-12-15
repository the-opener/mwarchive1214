import type { Session } from '../community/api'
import { hasBetaAccess } from '../community/beta-access'
import { ARCHIVE } from '../config/archive'

export function BrandName({ session }: { session: Session }) {
  return <span className="brand-name">Modwerk{ARCHIVE && <span className="brand-archive-badge">Archive</span>}{hasBetaAccess(session) && <span className="brand-beta-badge">Beta</span>}</span>
}
