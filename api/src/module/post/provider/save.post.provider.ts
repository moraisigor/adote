import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common'

import { difference, isNil } from 'lodash-es'
import { Types } from 'mongoose'

import { ImageProvider } from '@/module/image/provider'
import { ImageKind } from '@/module/image/type/image.kind'
import { LocationRepository } from '@/module/location/repository/location.repository'
import { PermissionProvider } from '@/module/permission/provider'
import { PetRepository } from '@/module/pet/repository/pet.repository'
import type { Pet, PetView } from '@/module/pet/repository/pet.schema'
import type { Post } from '@/module/pet/repository/post'

import { assign } from '@/helper/repository'

import { SavePostRequest } from '../post.request'
import { PostResponse, type PostView } from '../post.response'

@Injectable()
export class SavePostProvider {
  constructor(
    private readonly image: ImageProvider,
    private readonly permission: PermissionProvider,
    private readonly _location: LocationRepository,
    private readonly repository: PetRepository
  ) {}

  private build(request: SavePostRequest) {
    const { image, location } = request

    return assign({
      post: {
        image,
        location: new Types.ObjectId(location)
      }
    })
  }

  private async validate(pet: PetView, request: SavePostRequest, current: string): Promise<boolean> {
    const { post: { image } = { image: [] } } = pet

    const { image: next, location } = request

    return Promise.all([
      this.image.validate.run(difference(next, image), ImageKind.POST, current),
      this._location.exists({ _id: location })
    ]).then((validate) => validate.every(Boolean))
  }

  async run(id: string, request: SavePostRequest, current: string): Promise<PostResponse> {
    const find = await this.repository.find({ _id: id }, 'post user organization', { populate: [] })

    const pet = await this.permission.resource.run(current, find)

    const valid = await this.validate(pet, request, current)

    if (!valid) {
      throw new BadRequestException()
    }

    const result = await this.repository.save(new Types.ObjectId(id), this.build(request), {
      returnDocument: 'after'
    })

    if (isNil(result)) {
      throw new NotFoundException()
    }

    return new PostResponse(result as PostView)
  }
}
