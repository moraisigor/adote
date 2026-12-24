import type { Organization } from './organization'
import { OrganizationRole } from './organization.role'

export type OrganizationUser = Organization & {
  readonly role: OrganizationRole
}
