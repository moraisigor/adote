import { Injectable } from '@nestjs/common'

import { Types } from 'mongoose'

import { OrganizationRepository } from '@/module/organization/repository/organization.repository'

import { ListOrganizationUserRequest } from '../user.request'
import { OrganizationUserResponse } from '../user.response'

@Injectable()
export class ListOrganizationUserProvider {
  constructor(private readonly repository: OrganizationRepository) {}

  async run(request: ListOrganizationUserRequest, current: string): Promise<OrganizationUserResponse[]> {
    const { page, amount } = request

    const skip = (page - 1) * amount

    const list = await this.repository.list(skip, amount, {
      'member.user': new Types.ObjectId(current)
    })

    return list.map((e) => new OrganizationUserResponse(e, current))
  }
}
