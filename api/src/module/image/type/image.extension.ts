export const ImageExtension = {
  'image/webp': 'webp'
} as const

export type ImageExtension = keyof typeof ImageExtension
