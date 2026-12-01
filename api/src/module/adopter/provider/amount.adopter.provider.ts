import { Injectable } from '@nestjs/common'

import { PermissionProvider } from '@/module/permission/provider'

import { AmountAdopterRequest } from '../adopter.request'
import { AmountAdopterResponse } from '../adopter.response'
import { AdopterRepository } from '../repository/adopter.repository'

@Injectable()
export class AmountAdopterProvider {
  constructor(
    private readonly permission: PermissionProvider,
    private readonly repository: AdopterRepository
  ) {}

  async run(request: AmountAdopterRequest, current: string): Promise<AmountAdopterResponse> {
    const { organization } = request

    const scope = await this.permission.scope.run(current, organization)

    const amount = await this.repository.count(scope)

    return new AmountAdopterResponse(amount)
  }
}
