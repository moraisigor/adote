// TODO: need review
'use client'

import { useRef, useState } from 'react'

import type { ImageKind } from '@/type/image'

import { useSaveImage } from '@/http/image'
import { useGetCurrentUser } from '@/http/user'

import { key } from '@/helper/image'

import type { PostImageItem } from './post.image'

// keeps a list of photos and uploads each new one as soon as it is cropped
export const useUpload = (kind: ImageKind, initial: string[] = []) => {
  const { data: user } = useGetCurrentUser()

  const [items, setItems] = useState<PostImageItem[]>(() =>
    initial.map((e) => ({ id: e, url: e, key: key(e) }))
  )

  const blob = useRef(new Map<string, Blob>())

  const { mutateAsync: store } = useSaveImage()

  const patch = (id: string, value: Partial<PostImageItem>) =>
    setItems((list) => list.map((e) => (e.id === id ? { ...e, ...value } : e)))

  const release = (item: PostImageItem) => {
    if (blob.current.has(item.id)) {
      URL.revokeObjectURL(item.url)
      blob.current.delete(item.id)
    }
  }

  const upload = async (id: string) => {
    const file = blob.current.get(id)

    if (!file || !user) {
      patch(id, { error: true })

      return
    }

    patch(id, { error: false })

    try {
      const result = await store({ kind, blob: file, user: user.id })

      patch(id, { key: result })
    } catch {
      patch(id, { error: true })
    }
  }

  const add = (file: Blob, replace: boolean = false) => {
    const id = crypto.randomUUID()

    blob.current.set(id, file)

    if (replace) {
      items.forEach(release)
    }

    setItems((list) => [...(replace ? [] : list), { id, url: URL.createObjectURL(file) }])

    upload(id)
  }

  const remove = (id: string) => {
    const item = items.find((e) => e.id === id)

    if (item) {
      release(item)
    }

    setItems((list) => list.filter((e) => e.id !== id))
  }

  return {
    items,
    sort: setItems,
    add,
    remove,
    retry: upload,
    uploading: items.some((e) => !e.key && !e.error),
    failed: items.some((e) => e.error)
  }
}
