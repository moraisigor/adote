import { Transform, Type, type TransformFnParams } from 'class-transformer'
import {
  IsIn,
  IsMongoId,
  IsNotIn,
  IsOptional,
  IsString,
  Length,
  Matches,
  ValidateNested
} from 'class-validator'

import { IsDocument } from '@/decorator/document.decorator'

import { ContactRequest } from '@/module/contact/contact.request'
import { IMAGE_PATTERN } from '@/module/image/type/image'

import { clean } from '@/helper/document'
import { PageRequest } from '@/helper/page'
import { trim } from '@/helper/string'

import { KEY_PATTERN, KEY_RESERVE } from './type/key'
import { OrganizationState } from './type/organization.state'

export class GetOrganizationParam {
  @IsMongoId({ message: 'the id is not valid' })
  readonly id!: string
}

export class SaveOrganizationParam {
  @IsMongoId({ message: 'the id is not valid' })
  readonly id!: string
}

export class SaveImageOrganizationParam {
  @IsMongoId({ message: 'the id is not valid' })
  readonly id!: string
}

export class SaveStateOrganizationParam {
  @IsMongoId({ message: 'the id is not valid' })
  readonly id!: string
}

export class RemoveOrganizationParam {
  @IsMongoId({ message: 'the id is not valid' })
  readonly id!: string
}

export class KeyOrganizationRequest {
  @IsString()
  @Length(4, 40)
  @Matches(KEY_PATTERN, { message: 'the key is not valid' })
  @IsNotIn(KEY_RESERVE, { message: 'the key is not valid' })
  readonly key!: string
}

export class ListOrganizationRequest extends PageRequest {}

export class ListReviewOrganizationRequest extends PageRequest {}

export class CreateOrganizationRequest {
  @IsString()
  @Length(4, 40)
  @Matches(KEY_PATTERN, { message: 'the key is not valid' })
  @IsNotIn(KEY_RESERVE, { message: 'the key is not valid' })
  readonly key!: string

  @IsString()
  @Length(4, 40)
  @Transform(({ value }: TransformFnParams) => trim(value))
  readonly name!: string

  @IsString()
  @IsDocument()
  @Transform(({ value }: TransformFnParams) => clean(value))
  readonly document!: string
}

export class SaveOrganizationRequest {
  @IsString()
  @Length(4, 40)
  @Transform(({ value }: TransformFnParams) => trim(value))
  readonly name!: string

  @IsOptional()
  @Type(() => ContactRequest)
  @ValidateNested()
  readonly contact?: ContactRequest

  @IsMongoId({ message: 'the location is not valid' })
  @IsOptional()
  readonly location?: string
}

export class SaveImageOrganizationRequest {
  @IsString()
  @Matches(IMAGE_PATTERN)
  readonly image!: string
}

export class SaveStateOrganizationRequest {
  @IsIn([OrganizationState.APPROVE, OrganizationState.DENY])
  readonly state!: OrganizationState
}
