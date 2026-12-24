// TODO: need review
'use client'

import { Suspense } from 'react'

import { useRouter, useSearchParams } from 'next/navigation'

import {
  Button,
  DescriptionDetail,
  DescriptionList,
  DescriptionTerm,
  Head,
  SubHead,
  Text
} from '@hollowsoft/estopinha'
import { useTranslations } from 'next-intl'

import { PetPublish, PetStatus } from '@/component/PetPublish'

import type { Pet } from '@/type/pet'

import { useGetPet } from '@/http/pet'

import { usePetLabel } from '@/helper/pet'

const Post = ({ pet }: { pet: Pet }) => {
  const t = useTranslations('PetDetailPage')

  const { id, name, post } = pet

  if (!post) {
    return (
      <>
        <Text class='mt-2'>{t('post.empty', { name })}</Text>
        <Button
          class='mt-4'
          href={`/app/pet/post?id=${id}`}>
          {t('post.add')}
        </Button>
      </>
    )
  }

  const { image, location } = post

  return (
    <>
      {image.length > 0 && (
        <ul class='mt-4 grid grid-cols-3 gap-2 sm:grid-cols-5 sm:gap-3'>
          {image.map((e, i) => (
            <li
              key={e}
              class='relative aspect-4/3 overflow-hidden rounded-xl bg-secondary after:absolute after:inset-0 after:rounded-xl after:ring-1 after:ring-text-primary/5 after:ring-inset dark:after:ring-text-primary/10'>
              <img
                src={e}
                alt={t('post.photoAlt', { name, number: i + 2 })}
                class='size-full object-cover'
              />
            </li>
          ))}
        </ul>
      )}
      <Text class='mt-3'>
        {location.city}, {location.state}
      </Text>
      <div class='mt-6 flex flex-wrap items-center gap-3'>
        <PetPublish
          out
          pet={pet}
        />
        <Button
          out
          href={`/app/pet/post?id=${id}`}>
          {t('post.edit')}
        </Button>
      </div>
    </>
  )
}

const Detail = () => {
  const t = useTranslations('PetDetailPage')

  const label = usePetLabel()

  const router = useRouter()

  const param = useSearchParams()

  const id = param.get('id') ?? ''

  const created = param.get('created') !== null

  const { data: pet, isPending, isError, refetch } = useGetPet(id, Boolean(id))

  if (!id) {
    return (
      <div class='max-w-xl'>
        <Text>{t('notFound')}</Text>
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
        class='max-w-xl'>
        <div class='h-7 w-40 rounded-sm bg-secondary motion-safe:animate-pulse' />
        <div class='mt-3 h-4 w-64 rounded-sm bg-secondary' />
      </div>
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

  const { name, kind, breed, size, gender, post } = pet

  return (
    <div class='max-w-xl'>
      {created && !post && (
        <div
          role='status'
          class='mb-8 rounded-lg bg-secondary p-5 ring-1 ring-border'>
          <p class='text-base/6 font-semibold text-primary sm:text-sm/6'>{t('created.title', { name })}</p>
          <Text class='mt-1'>{t('created.text', { name })}</Text>
          <div class='mt-4 flex flex-col gap-3 sm:flex-row sm:items-center'>
            <Button href={`/app/pet/post?id=${pet.id}`}>{t('created.add')}</Button>
            <Button
              plain
              onClick={() => router.replace(`/app/pet/detail?id=${pet.id}`)}>
              {t('created.dismiss')}
            </Button>
          </div>
        </div>
      )}
      <div class='flex flex-wrap items-center gap-3 border-b border-border pb-6'>
        <Head>{name}</Head>
        <PetStatus pet={pet} />
      </div>
      <div class='relative mt-6 aspect-4/3 overflow-hidden rounded-xl bg-secondary after:absolute after:inset-0 after:rounded-xl after:ring-1 after:ring-text-primary/5 after:ring-inset sm:max-w-sm dark:after:ring-text-primary/10'>
        <img
          src={pet.image}
          alt={t('coverAlt', { name })}
          class='size-full object-cover'
        />
      </div>
      <DescriptionList class='mt-2'>
        <DescriptionTerm>{t('kind')}</DescriptionTerm>
        <DescriptionDetail>{label.kind(kind)}</DescriptionDetail>
        <DescriptionTerm>{t('breed')}</DescriptionTerm>
        <DescriptionDetail>{breed.name}</DescriptionDetail>
        <DescriptionTerm>{t('size')}</DescriptionTerm>
        <DescriptionDetail>{label.size(size)}</DescriptionDetail>
        <DescriptionTerm>{t('gender')}</DescriptionTerm>
        <DescriptionDetail>{label.gender(gender)}</DescriptionDetail>
        <DescriptionTerm>{t('age')}</DescriptionTerm>
        <DescriptionDetail>{label.age(pet)}</DescriptionDetail>
      </DescriptionList>
      {!(created && !post) && (
        <section class='mt-10'>
          <SubHead>{t('post.title')}</SubHead>
          <Post pet={pet} />
        </section>
      )}
    </div>
  )
}

export default function Page() {
  return (
    <Suspense>
      <Detail />
    </Suspense>
  )
}
