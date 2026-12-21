import { Injectable } from '@nestjs/common'

import { AmountOrganizationResponse } from '../organization.response'
import { OrganizationRepository } from '../repository/organization.repository'
import { OrganizationState } from '../type/organization.state'

@Injectable()
export class AmountOrganizationProvider {
  constructor(private readonly repository: OrganizationRepository) {}

  async run(): Promise<AmountOrganizationResponse> {
    const amount = await this.repository.count({ state: OrganizationState.REVIEW })

    return new AmountOrganizationResponse(amount)
  }
}
