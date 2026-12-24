// TODO: need review
'use client'

import { Suspense } from 'react'

import { useSearchParams } from 'next/navigation'

import { Button, Text } from '@hollowsoft/estopinha'
import { useTranslations } from 'next-intl'

import { PostForm } from '@/component/PostForm'

import { useGetPet } from '@/http/pet'

const Post = () => {
  const t = useTranslations('PetPostPage')

  const param = useSearchParams()

  const id = param.get('id') ?? ''

  const { data: pet, isPending, isError, refetch } = useGetPet(id, Boolean(id))

  if (!id) {
    return (
      <div class='max-w-xl'>
        <Text>{t('missing')}</Text>
        <Button
          out
          class='mt-4'
          href='/app/pet'>
          {t('list')}
        </Button>
      </div>
    )
  }

  if (isPending) {
    return (
      <div
        aria-hidden='true'
        class='h-7 w-48 rounded-sm bg-secondary motion-safe:animate-pulse'
      />
    )
  }

  if (isError) {
    return (
      <div class='max-w-xl'>
        <Text>{t('loadError')}</Text>
        <Button
          out
          class='mt-4'
          onClick={() => refetch()}>
          {t('retry')}
        </Button>
      </div>
    )
  }

  return <PostForm pet={pet} />
}

export default function Page() {
  return (
    <Suspense>
      <Post />
    </Suspense>
  )
}
