import { Injectable } from '@nestjs/common'

import { AmountAdopterProvider } from './amount.adopter.provider'
import { CreateAdopterProvider } from './create.adopter.provider'
import { ListAdopterProvider } from './list.adopter.provider'

@Injectable()
export class AdopterProvider {
  constructor(
    readonly list: ListAdopterProvider,
    readonly amount: AmountAdopterProvider,
    readonly create: CreateAdopterProvider
  ) {}
}
