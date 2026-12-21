import { Location } from './location'
import { Organization } from './organization'
import { Pet } from './pet'
import { State } from './state'
import { User } from './user'

export type Post = {
  readonly id: string
  readonly image: string[]
  readonly pet: Pet
  readonly location: Location
  readonly state: State
  readonly user?: User
  readonly organization?: Organization
}
