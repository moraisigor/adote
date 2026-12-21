// TODO: need review
import {
  BadRequestException,
  Injectable,
  NotFoundException,
  type CanActivate,
  type ExecutionContext
} from '@nestjs/common'
import { Reflector } from '@nestjs/core'

import { isNil } from 'lodash-es'
import { isObjectIdOrHexString } from 'mongoose'

import type { Session } from '@/type/token'

import { ORGANIZATION_PERMISSION, type Permission } from '@/decorator/organization.permission.decorator'

import { OrganizationRepository } from '@/module/organization/repository/organization.repository'

import { PermissionProvider } from '../provider'

@Injectable()
export class OrganizationPermissionGuard implements CanActivate {
  constructor(
    private readonly reflector: Reflector,
    private readonly permission: PermissionProvider,
    private readonly repository: OrganizationRepository
  ) {}

  async canActivate(context: ExecutionContext) {
    const permission = this.reflector.getAllAndOverride<Permission>(ORGANIZATION_PERMISSION, [
      context.getClass(),
      context.getHandler()
    ])

    if (isNil(permission)) {
      return true
    }

    const {
      user: {
        user: { id: user }
      },
      params: { id: organization }
    } = context.switchToHttp().getRequest<{
      user: Session
      params: { id: string }
    }>()

    if (!isObjectIdOrHexString(organization)) {
      throw new BadRequestException('the id is not valid')
    }

    const exists = await this.repository.exists({ _id: organization })

    if (!exists) {
      throw new NotFoundException()
    }

    const { role, state } = permission

    return await this.permission.organization.run(user, organization, role, state)
  }
}
