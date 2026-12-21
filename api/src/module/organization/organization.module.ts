import { Module } from '@nestjs/common'
import { MongooseModule } from '@nestjs/mongoose'

import { ImageModule } from '@/module/image/image.module'

import { RemoveOrganizationListener } from './listener/remove.organization.listener'
import { OrganizationController } from './organization.controller'
import { OrganizationProvider } from './provider'
import { AmountOrganizationProvider } from './provider/amount.organization.provider'
import { CreateOrganizationProvider } from './provider/create.organization.provider'
import { GetOrganizationProvider } from './provider/get.organization.provider'
import { KeyOrganizationProvider } from './provider/key.organization.provider'
import { ListOrganizationProvider } from './provider/list.organization.provider'
import { RemoveOrganizationProvider } from './provider/remove.organization.provider'
import { ReviewOrganizationProvider } from './provider/review.organization.provider'
import { SaveImageOrganizationProvider } from './provider/save.image.organization.provider'
import { SaveOrganizationProvider } from './provider/save.organization.provider'
import { SaveStateOrganizationProvider } from './provider/save.state.organization.provider'
import { OrganizationRepository } from './repository/organization.repository'
import { Organization, OrganizationSchema } from './repository/organization.schema'

@Module({
  imports: [
    ImageModule,
    // dependency
    MongooseModule.forFeature([{ name: Organization.name, schema: OrganizationSchema }])
  ],
  exports: [OrganizationRepository],
  providers: [
    AmountOrganizationProvider,
    CreateOrganizationProvider,
    GetOrganizationProvider,
    KeyOrganizationProvider,
    ListOrganizationProvider,
    OrganizationProvider,
    OrganizationRepository,
    RemoveOrganizationListener,
    RemoveOrganizationProvider,
    ReviewOrganizationProvider,
    SaveImageOrganizationProvider,
    SaveOrganizationProvider,
    SaveStateOrganizationProvider
  ],
  controllers: [OrganizationController]
})
export class OrganizationModule {}
