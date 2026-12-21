import { Injectable, NotFoundException } from '@nestjs/common'

import { isNil } from 'lodash-es'

import { OrganizationResponse } from '../organization.response'
import { OrganizationRepository } from '../repository/organization.repository'
import { OrganizationState } from '../type/organization.state'

@Injectable()
export class GetOrganizationProvider {
  constructor(private readonly repository: OrganizationRepository) {}

  async run(id: string): Promise<OrganizationResponse> {
    const organization = await this.repository.find({ _id: id, state: OrganizationState.APPROVE })

    if (isNil(organization)) {
      throw new NotFoundException()
    }

    return new OrganizationResponse(organization)
  }
}
