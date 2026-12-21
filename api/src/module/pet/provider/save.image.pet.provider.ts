// TODO: need review
import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common'

import { isNil } from 'lodash-es'
import { Types } from 'mongoose'

import { ImageProvider } from '@/module/image/provider'
import { ImageKind } from '@/module/image/type/image.kind'
import { PermissionProvider } from '@/module/permission/provider'

import { PetResponse } from '../pet.response'
import { PetRepository } from '../repository/pet.repository'

@Injectable()
export class SaveImagePetProvider {
  constructor(
    private readonly image: ImageProvider,
    private readonly permission: PermissionProvider,
    private readonly repository: PetRepository
  ) {}

  async run(id: string, image: string, current: string): Promise<PetResponse> {
    const find = await this.repository.find({ _id: id }, 'image user organization', { populate: [] })

    const pet = await this.permission.resource.run(current, find)

    const valid = pet.image === image || (await this.image.validate.run([image], ImageKind.PET, current))

    if (!valid) {
      throw new BadRequestException()
    }

    const result = await this.repository.save(new Types.ObjectId(id), { image }, { returnDocument: 'after' })

    if (isNil(result)) {
      throw new NotFoundException()
    }

    return new PetResponse(result)
  }
}
