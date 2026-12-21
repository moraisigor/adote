import { Injectable } from '@nestjs/common'

import { Types } from 'mongoose'

import { OrganizationRepository } from '@/module/organization/repository/organization.repository'
import { OrganizationRole } from '@/module/organization/type/organization.role'
import { OrganizationState } from '@/module/organization/type/organization.state'

@Injectable()
export class OrganizationPermissionProvider {
  constructor(private readonly repository: OrganizationRepository) {}

  async run(
    current: string,
    organization: string,
    permission: OrganizationRole[] = [OrganizationRole.MEMBER, OrganizationRole.MANAGER],
    state: OrganizationState[] = [OrganizationState.APPROVE]
  ) {
    return await this.repository.exists({
      _id: organization,
      state: { $in: state },
      member: {
        $elemMatch: {
          user: new Types.ObjectId(current),
          role: { $in: permission }
        }
      }
    })
  }
}
