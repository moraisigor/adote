import type { Breed } from './breed'
import { Gender } from './gender'
import { Kind } from './kind'
import type { Location } from './location'
import { Precision } from './precision'
import { Size } from './size'
import { State } from './state'

export type Pet = {
  readonly id: string
  readonly name: string
  readonly image: string
  readonly age: string
  readonly precision: Precision
  readonly kind: Kind
  readonly size: Size
  readonly gender: Gender
  readonly breed: Breed
  readonly post?: {
    readonly image: string[]
    readonly location: Location
  }
  readonly state: State
}
