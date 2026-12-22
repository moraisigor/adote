import type { MergeType } from 'mongoose'

import { BreedResponse } from '@/module/breed/breed.response'
import type { Kind } from '@/module/breed/type/kind'
import { ContactResponse } from '@/module/contact/contact.response'
import { LocationResponse } from '@/module/location/location.response'
import type { PetView } from '@/module/pet/repository/pet.schema'
import type { Gender } from '@/module/pet/type/gender'
import type { Precision } from '@/module/pet/type/precision'
import type { Size } from '@/module/pet/type/size'
import type { State } from '@/module/pet/type/state'

import { url } from '@/helper/image'

export type PostView = MergeType<
  PetView,
  {
    post: NonNullable<PetView['post']>
  }
>

class PetPostResponse {
  readonly id: string
  readonly name: string
  readonly age: Date
  readonly precision: Precision
  readonly kind: Kind
  readonly size: Size
  readonly gender: Gender
  readonly breed: BreedResponse

  constructor(pet: PostView) {
    const { breed } = pet

    this.id = pet.id
    this.name = pet.name
    this.age = pet.age
    this.precision = pet.precision
    this.kind = pet.kind
    this.size = pet.size
    this.gender = pet.gender
    this.breed = new BreedResponse(breed)
  }
}

class UserPostResponse {
  readonly id: string
  readonly name?: string
  readonly image?: string
  readonly contact?: ContactResponse

  constructor(user: NonNullable<PostView['user']>) {
    const { contact } = user

    this.id = user.id
    this.name = user.name
    this.image = url(user.image)

    if (contact) {
      this.contact = new ContactResponse(contact)
    }
  }
}

class OrganizationPostResponse {
  readonly id: string
  readonly name: string
  readonly image?: string
  readonly contact?: ContactResponse

  constructor(organization: NonNullable<PostView['organization']>) {
    const { contact } = organization

    this.id = organization.id
    this.name = organization.name
    this.image = url(organization.image)

    if (contact) {
      this.contact = new ContactResponse(contact)
    }
  }
}

export class PostResponse {
  readonly id: string
  readonly image: string[]
  readonly location: LocationResponse
  readonly pet: PetPostResponse
  readonly user?: UserPostResponse
  readonly organization?: OrganizationPostResponse
  readonly state: State

  constructor(pet: PostView) {
    const { post, user, organization } = pet

    this.id = pet.id
    this.image = post.image.map((e) => url(e) ?? '')
    this.location = new LocationResponse(post.location)
    this.pet = new PetPostResponse(pet)

    if (user) {
      this.user = new UserPostResponse(user)
    }

    if (organization) {
      this.organization = new OrganizationPostResponse(organization)
    }

    this.state = pet.state
  }
}

export class RemovePostResponse {
  readonly id: string

  constructor(id: string) {
    this.id = id
  }
}
