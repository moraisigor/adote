// TODO: need review
import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common'

import { isNil } from 'lodash-es'
import { Types } from 'mongoose'

import { PermissionProvider } from '@/module/permission/provider'

import { PetResponse } from '../pet.response'
import { PetRepository } from '../repository/pet.repository'
import { State } from '../type/state'

@Injectable()
export class SaveStatePetProvider {
  constructor(
    private readonly permission: PermissionProvider,
    private readonly repository: PetRepository
  ) {}

  async run(id: string, state: State, current: string): Promise<PetResponse> {
    const find = await this.repository.find({ _id: id }, 'post user organization', { populate: [] })

    const pet = await this.permission.resource.run(current, find)

    // a post brings the photos and the city, so there is nothing to publish without one
    if (state === State.PUBLIC && isNil(pet.post)) {
      throw new BadRequestException()
    }

    const result = await this.repository.save(new Types.ObjectId(id), { state }, { returnDocument: 'after' })

    if (isNil(result)) {
      throw new NotFoundException()
    }

    return new PetResponse(result)
  }
}
