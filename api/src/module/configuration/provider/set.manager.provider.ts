import { BadRequestException, Injectable } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'

import { isNil } from 'lodash-es'

import { UserRepository } from '@/module/user/repository/user.repository'
import type { UserView } from '@/module/user/repository/user.schema'
import { Role } from '@/module/user/type/role'

import { format } from '@/helper/phone'

@Injectable()
export class SetManagerProvider {
  private readonly phone: string

  constructor(
    config: ConfigService,
    private readonly repository: UserRepository
  ) {
    this.phone = config.getOrThrow<string>('MANAGER_ACCOUNT')
  }

  async run(): Promise<UserView> {
    const result = await this.repository.save(
      { phone: format(this.phone) },
      {
        $set: {
          name: 'Oreo',
          role: Role.MANAGER
        }
      },
      {
        upsert: true,
        returnDocument: 'after'
      }
    )

    if (isNil(result)) {
      throw new BadRequestException()
    }

    return result
  }
}
