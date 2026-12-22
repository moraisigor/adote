import { ContactResponse } from '@/module/contact/contact.response'
import { LocationResponse } from '@/module/location/location.response'

import { url } from '@/helper/image'

import type { OrganizationView, ReviewOrganizationView } from './repository/organization.schema'
import { OrganizationRole } from './type/organization.role'
import type { OrganizationState } from './type/organization.state'

class UserReviewOrganizationResponse {
  readonly id: string
  readonly name?: string
  readonly phone: string

  constructor(user: ReviewOrganizationView['member'][number]['user']) {
    this.id = user.id
    this.name = user.name
    this.phone = user.phone
  }
}

export class KeyOrganizationResponse {
  readonly available: boolean

  constructor(available: boolean) {
    this.available = available
  }
}

export class AmountOrganizationResponse {
  readonly amount: number

  constructor(amount: number) {
    this.amount = amount
  }
}

export class OrganizationResponse {
  readonly id: string
  readonly create: Date
  readonly key: string
  readonly name: string
  readonly image?: string
  readonly document: string
  readonly contact?: ContactResponse
  readonly location?: LocationResponse
  readonly state: OrganizationState

  constructor(organization: OrganizationView) {
    const { contact, location } = organization

    this.id = organization.id
    this.create = organization.create
    this.key = organization.key
    this.name = organization.name
    this.image = url(organization.image)
    this.document = organization.document

    if (contact) {
      this.contact = new ContactResponse(contact)
    }

    if (location) {
      this.location = new LocationResponse(location)
    }

    this.state = organization.state
  }
}

export class ReviewOrganizationResponse extends OrganizationResponse {
  readonly user?: UserReviewOrganizationResponse

  constructor(organization: ReviewOrganizationView) {
    super(organization)

    const member = organization.member.find((e) => e.role === OrganizationRole.MANAGER)

    if (member) {
      this.user = new UserReviewOrganizationResponse(member.user)
    }
  }
}

export class RemoveOrganizationResponse {
  readonly id: string

  constructor(id: string) {
    this.id = id
  }
}
