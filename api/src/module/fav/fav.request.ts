import { IsMongoId } from 'class-validator'

import { PageRequest } from '@/helper/page'

export class AddFavParam {
  @IsMongoId({ message: 'the pet is not valid' })
  readonly pet!: string
}

export class RemoveFavParam {
  @IsMongoId({ message: 'the pet is not valid' })
  readonly pet!: string
}

export class ListFavRequest extends PageRequest {}
