import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common'

import { isNil } from 'lodash-es'
import { Types } from 'mongoose'

import { ImageProvider } from '@/module/image/provider'
import { ImageKind } from '@/module/image/type/image.kind'

import { UserRepository } from '../repository/user.repository'
import { CurrentUserResponse } from '../user.response'

@Injectable()
export class SaveImageUserProvider {
  constructor(
    private readonly image: ImageProvider,
    private readonly repository: UserRepository
  ) {}

  async run(id: string, image: string): Promise<CurrentUserResponse> {
    const valid = await this.image.validate.run([image], ImageKind.USER, id)

    if (!valid) {
      throw new BadRequestException()
    }

    const user = await this.repository.save(new Types.ObjectId(id), { image }, { returnDocument: 'after' })

    if (isNil(user)) {
      throw new NotFoundException()
    }

    return new CurrentUserResponse(user)
  }
}
