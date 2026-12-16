import { Transform } from 'class-transformer'
import { IsMongoId, IsOptional, IsPhoneNumber, IsString, Length } from 'class-validator'

import { PageRequest } from '@/helper/page'
import { format, REGION } from '@/helper/phone'
import { trim } from '@/helper/string'

export class ListAdopterRequest extends PageRequest {
  @IsMongoId({ message: 'the organization is not valid' })
  @IsOptional()
  readonly organization?: string
}

export class AmountAdopterRequest {
  @IsMongoId({ message: 'the organization is not valid' })
  @IsOptional()
  readonly organization?: string
}

export class CreateAdopterRequest {
  @IsString()
  @Length(2, 40)
  @Transform(({ value }) => trim(value))
  readonly name!: string

  @IsPhoneNumber(REGION)
  @Transform(({ value }) => format(value))
  readonly phone!: string

  @IsMongoId({ message: 'the pet is not valid' })
  readonly pet!: string
}
