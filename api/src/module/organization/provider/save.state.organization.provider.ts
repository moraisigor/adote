// TODO: need review
import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common'

import { isNil } from 'lodash-es'
import { Types } from 'mongoose'

import { assign } from '@/helper/repository'

import { OrganizationResponse } from '../organization.response'
import { OrganizationRepository } from '../repository/organization.repository'
import { OrganizationState } from '../type/organization.state'

@Injectable()
export class SaveStateOrganizationProvider {
  constructor(private readonly repository: OrganizationRepository) {}

  // only an organization in review can be activated or rejected; activating clears the reason
  async run(id: string, state: OrganizationState, reason?: string): Promise<OrganizationResponse> {
    const find = await this.repository.find({ _id: id }, 'state', { populate: [] })

    if (isNil(find)) {
      throw new NotFoundException()
    }

    if (find.state !== OrganizationState.REVIEW) {
      throw new BadRequestException()
    }

    const map = assign({
      state,
      reason: state === OrganizationState.DENY ? reason : undefined
    })

    const organization = await this.repository.save(new Types.ObjectId(id), map, { returnDocument: 'after' })

    if (isNil(organization)) {
      throw new NotFoundException()
    }

    return new OrganizationResponse(organization)
  }
}
