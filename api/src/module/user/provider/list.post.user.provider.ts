import { Injectable } from '@nestjs/common'

import { PermissionProvider } from '@/module/permission/provider'
import { PetRepository } from '@/module/pet/repository/pet.repository'
import { PostResponse, type PostView } from '@/module/post/post.response'

import { ListPostUserRequest } from '../user.request'

@Injectable()
export class ListPostUserProvider {
  constructor(
    private readonly permission: PermissionProvider,
    private readonly repository: PetRepository
  ) {}

  async run(request: ListPostUserRequest, current: string): Promise<PostResponse[]> {
    const { page, amount, organization } = request

    const skip = (page - 1) * amount

    const scope = await this.permission.scope.run(current, organization)

    const list = await this.repository.list(
      skip,
      amount,
      Object.assign({ post: { $exists: true } }, scope),
      {},
      { sort: { _id: -1 } }
    )

    return list.map((e) => new PostResponse(e as PostView))
  }
}
