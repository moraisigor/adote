import { Module } from '@nestjs/common'

import { ImageModule } from '@/module/image/image.module'
import { LocationModule } from '@/module/location/location.module'
import { PermissionModule } from '@/module/permission/permission.module'
import { PetModule } from '@/module/pet/pet.module'

import { PostController } from './post.controller'
import { PostProvider } from './provider'
import { GetPostProvider } from './provider/get.post.provider'
import { ListPostProvider } from './provider/list.post.provider'
import { RemovePostProvider } from './provider/remove.post.provider'
import { SavePostProvider } from './provider/save.post.provider'

@Module({
  imports: [ImageModule, LocationModule, PermissionModule, PetModule],
  providers: [GetPostProvider, ListPostProvider, PostProvider, RemovePostProvider, SavePostProvider],
  controllers: [PostController]
})
export class PostModule {}
