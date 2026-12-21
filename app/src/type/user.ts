import { Contact } from './contact'
import { Location } from './location'
import { Role } from './role'

export type User = {
  readonly id: string
  readonly phone: string
  readonly name?: string
  readonly image?: string
  readonly fav: string[]
  readonly contact?: Contact
  readonly location?: Location
  readonly role: Role
}
