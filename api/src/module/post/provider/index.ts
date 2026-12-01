import { Injectable } from '@nestjs/common'

import { GetPostProvider } from './get.post.provider'
import { ListPostProvider } from './list.post.provider'
import { RemovePostProvider } from './remove.post.provider'
import { SavePostProvider } from './save.post.provider'

@Injectable()
export class PostProvider {
  constructor(
    readonly get: GetPostProvider,
    readonly list: ListPostProvider,
    readonly save: SavePostProvider,
    readonly remove: RemovePostProvider
  ) {}
}
