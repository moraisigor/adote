import { Type } from 'class-transformer'
import { IsEnum, IsIn, IsInt, Max, Min } from 'class-validator'

import { IMAGE_SIZE } from './type/image'
import { ImageExtension } from './type/image.extension'
import { ImageKind } from './type/image.kind'

export class SaveImageRequest {
  @IsEnum(ImageKind)
  readonly kind!: ImageKind

  @IsInt()
  @Min(1)
  @Max(IMAGE_SIZE)
  @Type(() => Number)
  readonly size!: number

  @IsIn(Object.keys(ImageExtension), { message: 'the extension is not valid' })
  readonly extension!: ImageExtension
}
