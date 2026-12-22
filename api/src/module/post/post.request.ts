import { Transform, type TransformFnParams } from 'class-transformer'
import { ArrayMaxSize, isArray, IsArray, IsEnum, IsMongoId, IsOptional, Matches } from 'class-validator'

import { Kind } from '@/module/breed/type/kind'
import { IMAGE_PATTERN } from '@/module/image/type/image'
import { Age } from '@/module/pet/type/age'
import { Gender } from '@/module/pet/type/gender'

import { PageRequest } from '@/helper/page'

export class GetPostParam {
  @IsMongoId({ message: 'the id is not valid' })
  readonly id!: string
}

export class SavePostParam {
  @IsMongoId({ message: 'the id is not valid' })
  readonly id!: string
}

export class RemovePostParam {
  @IsMongoId({ message: 'the id is not valid' })
  readonly id!: string
}

export class ListPostRequest extends PageRequest {
  @IsEnum(Age)
  @IsOptional()
  readonly age?: Age

  @IsEnum(Kind)
  @IsOptional()
  readonly kind?: Kind

  @IsEnum(Gender)
  @IsOptional()
  readonly gender?: Gender

  @IsArray()
  @IsOptional()
  @ArrayMaxSize(10)
  @IsMongoId({ each: true, message: 'the location is not valid' })
  @Transform(({ value }: TransformFnParams) => {
    if (isArray(value)) {
      return value as string[]
    }

    return [value] as string[]
  })
  readonly location?: string[]

  @IsMongoId({ message: 'the organization is not valid' })
  @IsOptional()
  readonly organization?: string
}

export class SavePostRequest {
  @IsArray()
  @ArrayMaxSize(4)
  @Matches(IMAGE_PATTERN, { each: true })
  readonly image!: string[]

  @IsMongoId({ message: 'the location is not valid' })
  readonly location!: string
}
