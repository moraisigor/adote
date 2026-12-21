// TODO: need review
import { useMutation } from '@tanstack/react-query'

import type { ImageKind } from '@/type/image'

import { client } from '../http.client'

type SaveImageResponse = {
  readonly key: string
  readonly url: string
}

// the signed url only accepts the exact type, size and owner it was signed for
export const useSaveImage = () => {
  return useMutation({
    mutationFn: async ({ kind, blob, user }: { kind: ImageKind; blob: Blob; user: string }) => {
      const {
        data: { key, url }
      } = await client.post<SaveImageResponse>('/image', { kind, size: blob.size, extension: blob.type })

      const response = await fetch(url, {
        method: 'PUT',
        body: blob,
        headers: { 'Content-Type': blob.type, 'x-amz-meta-user': user }
      })

      if (!response.ok) {
        throw new Error(`upload failed: ${response.status}`)
      }

      return key
    },
    mutationKey: ['SaveImage']
  })
}
