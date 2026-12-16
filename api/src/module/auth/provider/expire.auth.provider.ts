import { Injectable, Logger } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { JwtService } from '@nestjs/jwt'

import type { FastifyReply } from 'fastify'
import { Types } from 'mongoose'

import { UserRepository } from '@/module/user/repository/user.repository'

import { unique } from '@/helper/id'

import { OPTION, RENEW_OPTION } from '../type/cookie'

@Injectable()
export class ExpireAuthProvider {
  private readonly logger = new Logger(ExpireAuthProvider.name)

  private readonly secret: string

  constructor(
    private readonly token: JwtService,
    private readonly config: ConfigService,
    private readonly repository: UserRepository
  ) {
    this.secret = this.config.getOrThrow<string>('TOKEN_RENEW_SECRET')
  }

  async run(reply: FastifyReply, renew?: string): Promise<void> {
    reply.clearCookie('token', OPTION)
    reply.clearCookie('renew', RENEW_OPTION)

    if (renew) {
      const token = await this.token
        .verifyAsync(renew, { secret: this.secret })
        .catch((e) => this.logger.error(e))

      if (token) {
        const { sub } = token

        await this.repository.save(new Types.ObjectId(sub), {
          session: unique(40)
        })
      }
    }
  }
}
