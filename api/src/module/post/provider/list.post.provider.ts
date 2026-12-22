import { Injectable } from '@nestjs/common'

import { Types } from 'mongoose'

import { PetRepository } from '@/module/pet/repository/pet.repository'
import { Age } from '@/module/pet/type/age'
import { State } from '@/module/pet/type/state'

import { ListPostRequest } from '../post.request'
import { PostResponse, type PostView } from '../post.response'

@Injectable()
export class ListPostProvider {
  constructor(private readonly repository: PetRepository) {}

  private range(age: Age) {
    const ago = (year: number) => {
      const time = new Date()

      time.setFullYear(time.getFullYear() - year)

      return time
    }

    return {
      [Age.PUPPY]: { $gt: ago(1) },
      [Age.ADULT]: { $gt: ago(8), $lte: ago(1) },
      [Age.SENIOR]: { $lte: ago(8) }
    }[age]
  }

  private object(list: string[]) {
    return list.map((e) => new Types.ObjectId(e))
  }

  async run(request: ListPostRequest): Promise<PostResponse[]> {
    const { page, amount, age, kind, gender, location, organization } = request

    const skip = (page - 1) * amount

    const query = Object.assign(
      { state: State.PUBLIC },
      age && { age: this.range(age) },
      kind && { kind },
      gender && { gender },
      location && { 'post.location': { $in: this.object(location) } },
      organization && { organization: new Types.ObjectId(organization) }
    )

    const list = await this.repository.list(skip, amount, query, {}, { sort: { create: 1, _id: 1 } })

    return list.map((e) => new PostResponse(e as PostView))
  }
}
