import type { ImageKind } from '@/module/image/type/image.kind'

import { configuration } from '@/env.configuration'

export const url = (image?: string) => {
  if (image) {
    return `${configuration.STORAGE_PUBLIC}/${image}`
  }
}

export const isKey = (key: string, kind: ImageKind): boolean =>
  new RegExp(`^${kind}/[\\w-]{24}\\.webp$`).test(key)
