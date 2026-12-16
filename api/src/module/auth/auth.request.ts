import { Transform } from 'class-transformer'
import { IsNumberString, IsPhoneNumber, Length } from 'class-validator'

import { format, REGION } from '@/helper/phone'

export class AuthRequest {
  @IsPhoneNumber(REGION)
  @Transform(({ value }) => format(value))
  readonly phone!: string
}

export class VerifyRequest {
  @IsPhoneNumber(REGION)
  @Transform(({ value }) => format(value))
  readonly phone!: string

  @IsNumberString({ no_symbols: true })
  @Length(6, 6)
  readonly code!: string
}
