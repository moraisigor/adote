import { ContactResponse } from '@/module/contact/contact.response'
import { LocationResponse } from '@/module/location/location.response'
import { OrganizationResponse } from '@/module/organization/organization.response'
import type { OrganizationView } from '@/module/organization/repository/organization.schema'
import { OrganizationRole } from '@/module/organization/type/organization.role'

import { url } from '@/helper/image'
import { id } from '@/helper/repository'

import type { UserView } from './repository/user.schema'
import type { Role } from './type/role'

export class UserResponse {
  readonly id: string
  readonly name?: string
  readonly image?: string
  readonly contact?: ContactResponse
  readonly location?: LocationResponse

  constructor(user: UserView) {
    const { contact, location } = user

    this.id = user.id
    this.name = user.name
    this.image = url(user.image)

    if (contact) {
      this.contact = new ContactResponse(contact)
    }

    if (location) {
      this.location = new LocationResponse(location)
    }
  }
}

export class CurrentUserResponse extends UserResponse {
  readonly phone: string
  readonly fav: string[]
  readonly role: Role

  constructor(user: UserView) {
    super(user)

    this.phone = user.phone
    this.fav = user.fav.map((e) => String(e))
    this.role = user.role
  }
}

export class OrganizationUserResponse extends OrganizationResponse {
  readonly role: OrganizationRole

  constructor(organization: OrganizationView, current: string) {
    super(organization)

    const member = organization.member.find((e) => id(e.user) === current)

    this.role = member?.role ?? OrganizationRole.MEMBER
  }
}

export class RemoveUserResponse {
  readonly id: string

  constructor(id: string) {
    this.id = id
  }
}
