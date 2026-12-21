// TODO: need review
import { Injectable } from '@nestjs/common'

import { ListReviewOrganizationRequest } from '../organization.request'
import { ReviewOrganizationResponse } from '../organization.response'
import { OrganizationRepository } from '../repository/organization.repository'
import type { ReviewOrganizationView } from '../repository/organization.schema'
import { OrganizationState } from '../type/organization.state'

@Injectable()
export class ReviewOrganizationProvider {
  constructor(private readonly repository: OrganizationRepository) {}

  // oldest first, so no request waits behind newer ones
  async run(request: ListReviewOrganizationRequest): Promise<ReviewOrganizationResponse[]> {
    const { page, amount } = request

    const skip = (page - 1) * amount

    const list = await this.repository.list(
      skip,
      amount,
      { state: OrganizationState.REVIEW },
      {},
      {
        sort: { create: 1, _id: 1 },
        populate: [{ path: 'member.user', select: 'name phone' }]
      }
    )

    return list.map((e) => new ReviewOrganizationResponse(e as unknown as ReviewOrganizationView))
  }
}
