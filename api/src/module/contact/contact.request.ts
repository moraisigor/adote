import { Transform } from 'class-transformer'
import { IsEmail, IsOptional, IsPhoneNumber, IsUrl } from 'class-validator'

import { format, REGION } from '@/helper/phone'

export class ContactRequest {
  @IsEmail()
  @IsOptional()
  readonly mail?: string

  @IsPhoneNumber(REGION)
  @IsOptional()
  @Transform(({ value }) => format(value))
  readonly phone?: string

  @IsUrl()
  @IsOptional()
  readonly social?: string
}
