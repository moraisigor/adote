import type { Location } from './location'
import type { Organization } from './organization'
import type { Pet } from './pet'
import { State } from './state'
import type { User } from './user'

export type Post = {
  readonly id: string
  readonly image: string[]
  readonly pet: Pet
  readonly location: Location
  readonly state: State
  readonly user?: User
  readonly organization?: Organization
}
