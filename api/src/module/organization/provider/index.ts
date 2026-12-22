import { Injectable } from '@nestjs/common'

import { AmountOrganizationProvider } from './amount.organization.provider'
import { CreateOrganizationProvider } from './create.organization.provider'
import { GetOrganizationProvider } from './get.organization.provider'
import { KeyOrganizationProvider } from './key.organization.provider'
import { ListOrganizationProvider } from './list.organization.provider'
import { RemoveOrganizationProvider } from './remove.organization.provider'
import { ReviewOrganizationProvider } from './review.organization.provider'
import { SaveImageOrganizationProvider } from './save.image.organization.provider'
import { SaveOrganizationProvider } from './save.organization.provider'
import { SaveStateOrganizationProvider } from './save.state.organization.provider'

@Injectable()
export class OrganizationProvider {
  constructor(
    readonly get: GetOrganizationProvider,
    readonly key: KeyOrganizationProvider,
    readonly list: ListOrganizationProvider,
    readonly amount: AmountOrganizationProvider,
    readonly review: ReviewOrganizationProvider,
    readonly create: CreateOrganizationProvider,
    readonly save: SaveOrganizationProvider,
    readonly image: SaveImageOrganizationProvider,
    readonly state: SaveStateOrganizationProvider,
    readonly remove: RemoveOrganizationProvider
  ) {}
}
