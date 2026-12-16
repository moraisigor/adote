import { Transform, type TransformFnParams } from 'class-transformer'
import { IsString, Length } from 'class-validator'

import { trim } from '@/helper/string'

export class SearchLocationRequest {
  @IsString()
  @Length(2, 40)
  @Transform(({ value }: TransformFnParams) => trim(value))
  readonly search!: string
}
