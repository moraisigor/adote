import { Transform, Type, type TransformFnParams } from 'class-transformer'
import {
  IsDate,
  IsEnum,
  IsMongoId,
  IsOptional,
  IsString,
  Length,
  Matches,
  MaxDate,
  MinDate
} from 'class-validator'

import { Kind } from '@/module/breed/type/kind'
import { IMAGE_PATTERN } from '@/module/image/type/image'

import { PageRequest } from '@/helper/page'
import { trim } from '@/helper/string'

import { Gender } from './type/gender'
import { Precision } from './type/precision'
import { Size } from './type/size'
import { State } from './type/state'

const MIN_DATE = () => {
  const time = new Date()

  time.setFullYear(time.getFullYear() - 20)

  return time
}

export class GetPetParam {
  @IsMongoId({ message: 'the id is not valid' })
  readonly id!: string
}

export class SavePetParam {
  @IsMongoId({ message: 'the id is not valid' })
  readonly id!: string
}

export class SaveImagePetParam {
  @IsMongoId({ message: 'the id is not valid' })
  readonly id!: string
}

export class SaveStatePetParam {
  @IsMongoId({ message: 'the id is not valid' })
  readonly id!: string
}

export class RemovePetParam {
  @IsMongoId({ message: 'the id is not valid' })
  readonly id!: string
}

export class ListPetRequest extends PageRequest {
  @IsMongoId({ message: 'the organization is not valid' })
  @IsOptional()
  readonly organization?: string
}

export class CreatePetRequest {
  @IsString()
  @Length(2, 20)
  @Transform(({ value }: TransformFnParams) => trim(value))
  readonly name!: string

  @IsString()
  @Matches(IMAGE_PATTERN)
  readonly image!: string

  @IsDate()
  @MinDate(MIN_DATE)
  @MaxDate(() => new Date())
  @Type(() => Date)
  readonly age!: Date

  @IsEnum(Precision)
  readonly precision!: Precision

  @IsEnum(Kind)
  readonly kind!: Kind

  @IsEnum(Size)
  readonly size!: Size

  @IsEnum(Gender)
  readonly gender!: Gender

  @IsMongoId({ message: 'the breed is not valid' })
  readonly breed!: string

  @IsMongoId({ message: 'the organization is not valid' })
  @IsOptional()
  readonly organization?: string
}

export class SavePetRequest {
  @IsString()
  @Length(2, 20)
  @Transform(({ value }: TransformFnParams) => trim(value))
  readonly name!: string

  @IsDate()
  @MinDate(MIN_DATE)
  @MaxDate(() => new Date())
  @Type(() => Date)
  readonly age!: Date

  @IsEnum(Precision)
  readonly precision!: Precision

  @IsEnum(Kind)
  readonly kind!: Kind

  @IsEnum(Size)
  readonly size!: Size

  @IsEnum(Gender)
  readonly gender!: Gender

  @IsMongoId({ message: 'the breed is not valid' })
  readonly breed!: string
}

export class SaveImagePetRequest {
  @IsString()
  @Matches(IMAGE_PATTERN)
  readonly image!: string
}

export class SaveStatePetRequest {
  @IsEnum(State)
  readonly state!: State
}
