import { Injectable, NotFoundException } from '@nestjs/common'

import { isNil } from 'lodash-es'

import { PetRepository } from '@/module/pet/repository/pet.repository'
import { State } from '@/module/pet/type/state'

import { PostResponse, type PostView } from '../post.response'

@Injectable()
export class GetPostProvider {
  constructor(private readonly repository: PetRepository) {}

  async run(id: string): Promise<PostResponse> {
    const pet = await this.repository.find({ _id: id, state: State.PUBLIC })

    if (isNil(pet)) {
      throw new NotFoundException()
    }

    return new PostResponse(pet as PostView)
  }
}
