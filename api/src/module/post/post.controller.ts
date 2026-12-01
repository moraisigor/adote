import { Body, Controller, Delete, Get, Param, Put, Query } from '@nestjs/common'

import type { Session } from '@/type/token'

import { Current } from '@/decorator/current.decorator'
import { Public } from '@/decorator/public.decorator'

import {
  GetPostParam,
  ListPostRequest,
  RemovePostParam,
  SavePostParam,
  SavePostRequest
} from './post.request'
import type { PostResponse, RemovePostResponse } from './post.response'
import { PostProvider } from './provider'

@Controller('post')
export class PostController {
  constructor(private readonly provider: PostProvider) {}

  @Get()
  @Public()
  list(@Query() request: ListPostRequest): Promise<PostResponse[]> {
    return this.provider.list.run(request)
  }

  @Get(':id')
  @Public()
  get(@Param() param: GetPostParam): Promise<PostResponse> {
    const { id } = param

    return this.provider.get.run(id)
  }

  @Put(':id')
  save(
    @Param() param: SavePostParam,
    @Body() request: SavePostRequest,
    @Current() session: Session
  ): Promise<PostResponse> {
    const { id } = param
    const {
      user: { id: user }
    } = session

    return this.provider.save.run(id, request, user)
  }

  @Delete(':id')
  remove(@Param() param: RemovePostParam, @Current() session: Session): Promise<RemovePostResponse> {
    const { id } = param
    const {
      user: { id: user }
    } = session

    return this.provider.remove.run(id, user)
  }
}
