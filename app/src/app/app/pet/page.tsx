// TODO: need review
'use client'

import type { FunctionComponent } from 'react'

import { Button, Head, Link, Text } from '@hollowsoft/estopinha'
import { useTranslations } from 'next-intl'

import { PetPublish, PetStatus } from '@/component/PetPublish'

import { useListPetPage } from '@/http/pet'

import { useOrganizationStore } from '@/store/organization.store'

import { usePetLabel } from '@/helper/pet'
import { cn } from '@/helper/style'

const AMOUNT = 20

const Skeleton: FunctionComponent = () => (
  <li
    aria-hidden='true'
    class='py-4'>
    <div class='h-4 w-1/3 rounded-sm bg-secondary motion-safe:animate-pulse' />
    <div class='mt-2.5 h-3.5 w-2/3 rounded-sm bg-secondary' />
  </li>
)

export default function Page() {
  const t = useTranslations('PetPage')

  const { summary } = usePetLabel()

  const { current: organization } = useOrganizationStore()

  const { data, isPending, isError, refetch, hasNextPage, isFetchingNextPage, fetchNextPage } =
    useListPetPage({
      amount: AMOUNT,
      organization
    })

  const list = data?.pages.flat() ?? []

  return (
    <div class='max-w-3xl'>
      <div class='flex flex-wrap items-end justify-between gap-4 border-b border-border pb-6'>
        <Head>{t('title')}</Head>
        <Button href='/app/pet/create'>{t('create')}</Button>
      </div>
      {isError && !list.length ? (
        <div class='py-16'>
          <Text>{t('loadError')}</Text>
          <Button
            out
            class='mt-4'
            onClick={() => refetch()}>
            {t('retry')}
          </Button>
        </div>
      ) : !isPending && !list.length ? (
        <div class='py-16'>
          <Text>{t('empty')}</Text>
        </div>
      ) : (
        <ul
          class='divide-y divide-border'
          aria-busy={isPending || isFetchingNextPage}>
          {list.map((e) => (
            <li
              key={e.id}
              class='flex flex-wrap items-center gap-x-4 gap-y-2 py-4 sm:flex-nowrap'>
              <Link
                href={`/app/pet/detail?id=${e.id}`}
                class={cn([
                  // base
                  'flex min-w-0 basis-full items-center gap-3 rounded-md sm:flex-1 sm:basis-auto',
                  // focus
                  'focus:not-data-focus:outline-hidden data-focus:outline-2 data-focus:outline-offset-2 data-focus:outline-accent'
                ])}>
                <img
                  src={e.image}
                  alt=''
                  loading='lazy'
                  class='aspect-4/3 w-16 shrink-0 rounded-lg bg-secondary object-cover'
                />
                <span class='min-w-0'>
                  <span class='block truncate text-base/6 font-medium text-primary sm:text-sm/6'>
                    {e.name}
                  </span>
                  <span class='block truncate text-sm/5 text-secondary'>{summary(e)}</span>
                </span>
              </Link>
              <PetStatus pet={e} />
              <span class='ml-auto'>
                <PetPublish pet={e} />
              </span>
            </li>
          ))}
          {(isPending || isFetchingNextPage) && Array.from({ length: 3 }, (_, i) => <Skeleton key={i} />)}
        </ul>
      )}
      {hasNextPage && (
        <div class='border-t border-border pt-6'>
          <Button
            out
            disabled={isFetchingNextPage}
            onClick={() => fetchNextPage()}>
            {t('loadMore')}
          </Button>
        </div>
      )}
    </div>
  )
}
