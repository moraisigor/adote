import { BreedResponse } from '@/module/breed/breed.response'
import type { Kind } from '@/module/breed/type/kind'
import { LocationResponse } from '@/module/location/location.response'

import { url } from '@/helper/image'

import type { PetView } from './repository/pet.schema'
import type { Gender } from './type/gender'
import type { Precision } from './type/precision'
import type { Size } from './type/size'
import type { State } from './type/state'

class PostPetResponse {
  readonly image: string[]
  readonly location: LocationResponse

  constructor(post: NonNullable<PetView['post']>) {
    const { image, location } = post

    this.image = image.map((e) => url(e) ?? '')
    this.location = new LocationResponse(location)
  }
}

export class PetResponse {
  readonly id: string
  readonly name: string
  readonly image: string
  readonly age: Date
  readonly precision: Precision
  readonly kind: Kind
  readonly size: Size
  readonly gender: Gender
  readonly breed: BreedResponse
  readonly post?: PostPetResponse
  readonly state: State

  constructor(pet: PetView) {
    const { image, breed, post } = pet

    this.id = pet.id
    this.name = pet.name
    this.image = url(image) ?? ''
    this.age = pet.age
    this.precision = pet.precision
    this.kind = pet.kind
    this.size = pet.size
    this.gender = pet.gender
    this.breed = new BreedResponse(breed)

    if (post) {
      this.post = new PostPetResponse(post)
    }

    this.state = pet.state
  }
}

export class RemovePetResponse {
  readonly id: string

  constructor(id: string) {
    this.id = id
  }
}
