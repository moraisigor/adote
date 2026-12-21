import { Module } from '@nestjs/common'
import { ConfigModule } from '@nestjs/config'
import { APP_FILTER, APP_GUARD, APP_INTERCEPTOR, RouterModule } from '@nestjs/core'
import { EventEmitterModule } from '@nestjs/event-emitter'
import { MongooseModule } from '@nestjs/mongoose'
import { ScheduleModule } from '@nestjs/schedule'
import { ThrottlerGuard, ThrottlerModule } from '@nestjs/throttler'

import { SentryGlobalFilter, SentryModule } from '@sentry/nestjs/setup'

import { AdopterModule } from '@/module/adopter/adopter.module'
import { AuthModule } from '@/module/auth/auth.module'
import { TokenGuard } from '@/module/auth/guard/token.guard'
import { BreedModule } from '@/module/breed/breed.module'
import { ConfigurationModule } from '@/module/configuration/configuration.module'
import { FavModule } from '@/module/fav/fav.module'
import { HealthModule } from '@/module/health/health.module'
import { ImageModule } from '@/module/image/image.module'
import { LocationModule } from '@/module/location/location.module'
import { MemoryModule } from '@/module/memory/memory.module'
import { NotifyModule } from '@/module/notify/notify.module'
import { OrganizationModule } from '@/module/organization/organization.module'
import { OrganizationPermissionGuard } from '@/module/permission/guard/organization.permission.guard'
import { PermissionGuard } from '@/module/permission/guard/permission.guard'
import { PermissionModule } from '@/module/permission/permission.module'
import { PetModule } from '@/module/pet/pet.module'
import { PostModule } from '@/module/post/post.module'
import { TaskModule } from '@/module/task/task.module'
import { UserModule } from '@/module/user/user.module'

import { env, isProduction } from '@/helper/env'

import { validate } from './env.configuration'
import { RepositoryConfigFactory } from './repository.config.factory'
import { RequestConfigFactory } from './request.config.factory'
import { RouteConfig } from './router.config.factory'
import { DuplicateInterceptor } from '@/interceptor/duplicate.interceptor'

@Module({
  imports: [
    AdopterModule,
    AuthModule,
    BreedModule,
    ConfigurationModule,
    FavModule,
    HealthModule,
    ImageModule,
    LocationModule,
    MemoryModule,
    NotifyModule,
    OrganizationModule,
    PermissionModule,
    PetModule,
    PostModule,
    TaskModule,
    UserModule,
    // dependency
    ConfigModule.forRoot({
      validate,
      isGlobal: true,
      envFilePath: `.env.${env}`,
      ignoreEnvFile: isProduction
    }),
    EventEmitterModule.forRoot(),
    MongooseModule.forRootAsync({
      useClass: RepositoryConfigFactory
    }),
    RouterModule.register(RouteConfig),
    ScheduleModule.forRoot(),
    SentryModule.forRoot(),
    ThrottlerModule.forRootAsync({
      useClass: RequestConfigFactory
    })
  ],
  providers: [
    { provide: APP_GUARD, useClass: ThrottlerGuard },
    { provide: APP_GUARD, useClass: TokenGuard },
    { provide: APP_GUARD, useClass: PermissionGuard },
    { provide: APP_GUARD, useClass: OrganizationPermissionGuard },
    { provide: APP_FILTER, useClass: SentryGlobalFilter },
    { provide: APP_INTERCEPTOR, useClass: DuplicateInterceptor }
  ]
})
export class AppModule {}
