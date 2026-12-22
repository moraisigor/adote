import { Injectable } from '@nestjs/common'

import { Types } from 'mongoose'

import { PermissionProvider } from '@/module/permission/provider'
import { PetRepository } from '@/module/pet/repository/pet.repository'
import { State } from '@/module/pet/type/state'

import { RemovePostResponse } from '../post.response'

@Injectable()
export class RemovePostProvider {
  constructor(
    private readonly permission: PermissionProvider,
    private readonly repository: PetRepository
  ) {}

  async run(id: string, current: string): Promise<RemovePostResponse> {
    const find = await this.repository.find({ _id: id, post: { $exists: true } }, 'user organization', {
      populate: []
    })

    await this.permission.resource.run(current, find)

    await this.repository.save(new Types.ObjectId(id), {
      $set: { state: State.PRIVATE },
      $unset: { post: 1 }
    })

    return new RemovePostResponse(id)
  }
}
