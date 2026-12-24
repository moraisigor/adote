import type { Contact } from './contact'
import type { Location } from './location'
import { OrganizationState } from './organization.state'

export type Organization = {
  readonly id: string
  readonly create: string
  readonly key: string
  readonly name: string
  readonly image?: string
  readonly document: string
  readonly contact?: Contact
  readonly location?: Location
  readonly state: OrganizationState
}
