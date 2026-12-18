// TODO: need review
import type { Area } from 'react-easy-crop'

import { IMAGE_SIZE } from '@/type/image'

const WIDTH = 1600

const QUALITY = [0.82, 0.7, 0.55]

const load = (source: string) =>
  new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new Image()

    image.onload = () => resolve(image)
    image.onerror = reject
    image.src = source
  })

const native = (canvas: HTMLCanvasElement, quality: number) =>
  new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/webp', quality))

// safari can't encode webp from a canvas and silently returns a png, so fall back to wasm
const encode = async (canvas: HTMLCanvasElement, quality: number) => {
  const blob = await native(canvas, quality)

  if (blob?.type === 'image/webp') {
    return blob
  }

  const { encode } = await import('@jsquash/webp')

  const data = canvas.getContext('2d')!.getImageData(0, 0, canvas.width, canvas.height)

  const buffer = await encode(data, { quality: Math.round(quality * 100) })

  return new Blob([buffer], { type: 'image/webp' })
}

export const crop = async (source: string, area: Area, max: number = WIDTH): Promise<Blob> => {
  const image = await load(source)

  const width = Math.min(Math.round(area.width), max)
  const height = Math.round((width * area.height) / area.width)

  const canvas = document.createElement('canvas')

  canvas.width = width
  canvas.height = height

  canvas.getContext('2d')!.drawImage(image, area.x, area.y, area.width, area.height, 0, 0, width, height)

  for (const quality of QUALITY) {
    const blob = await encode(canvas, quality)

    if (blob.size <= IMAGE_SIZE) {
      return blob
    }
  }

  throw new Error('image too large')
}

// the api returns public urls; saves take the storage key back
export const key = (url: string) => url.match(/(pet|post|user|organization)\/[\w-]{24}\.webp$/)?.[0] ?? url
