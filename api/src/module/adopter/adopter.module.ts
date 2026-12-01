import { Module } from '@nestjs/common'
import { MongooseModule } from '@nestjs/mongoose'

import { PermissionModule } from '@/module/permission/permission.module'
import { PetModule } from '@/module/pet/pet.module'

import { AdopterController } from './adopter.controller'
import { RemoveAdopterListener } from './listener/remove.adopter.listener'
import { AdopterProvider } from './provider'
import { AmountAdopterProvider } from './provider/amount.adopter.provider'
import { CreateAdopterProvider } from './provider/create.adopter.provider'
import { ListAdopterProvider } from './provider/list.adopter.provider'
import { AdopterRepository } from './repository/adopter.repository'
import { Adopter, AdopterSchema } from './repository/adopter.schema'

@Module({
  imports: [
    PermissionModule,
    PetModule,
    // dependency
    MongooseModule.forFeature([{ name: Adopter.name, schema: AdopterSchema }])
  ],
  exports: [AdopterRepository],
  providers: [
    AdopterProvider,
    AdopterRepository,
    AmountAdopterProvider,
    CreateAdopterProvider,
    ListAdopterProvider,
    RemoveAdopterListener
  ],
  controllers: [AdopterController]
})
export class AdopterModule {}
