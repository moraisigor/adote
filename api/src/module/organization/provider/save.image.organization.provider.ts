import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common'

import { isNil } from 'lodash-es'
import { Types } from 'mongoose'

import { ImageProvider } from '@/module/image/provider'
import { ImageKind } from '@/module/image/type/image.kind'

import { OrganizationResponse } from '../organization.response'
import { OrganizationRepository } from '../repository/organization.repository'

@Injectable()
export class SaveImageOrganizationProvider {
  constructor(
    private readonly image: ImageProvider,
    private readonly repository: OrganizationRepository
  ) {}

  async run(id: string, image: string, current: string): Promise<OrganizationResponse> {
    const valid = await this.image.validate.run([image], ImageKind.ORGANIZATION, current)

    if (!valid) {
      throw new BadRequestException()
    }

    const organization = await this.repository.save(
      new Types.ObjectId(id),
      { image },
      { returnDocument: 'after' }
    )

    if (isNil(organization)) {
      throw new NotFoundException()
    }

    return new OrganizationResponse(organization)
  }
}
