import { Injectable, NotFoundException } from '@nestjs/common'

import { isNil } from 'lodash-es'
import { Types } from 'mongoose'

import { UserRepository } from '@/module/user/repository/user.repository'

import { FavResponse } from '../fav.response'

@Injectable()
export class RemoveFavProvider {
  constructor(private readonly repository: UserRepository) {}

  async run(pet: string, current: string): Promise<FavResponse> {
    const fav = new Types.ObjectId(pet)

    const result = await this.repository.save(
      { _id: new Types.ObjectId(current), fav },
      { $pull: { fav } },
      { returnDocument: 'after' }
    )

    if (isNil(result)) {
      throw new NotFoundException()
    }

    return new FavResponse(pet)
  }
}
