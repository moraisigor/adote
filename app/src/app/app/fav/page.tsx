// TODO: need review
'use client'

import type { FunctionComponent } from 'react'

import { Button, Head, Text } from '@hollowsoft/estopinha'
import { useTranslations } from 'next-intl'

import { PostCard } from '@/component/PostCard'

import { useListFavPage } from '@/http/fav'

const AMOUNT = 12

const Skeleton: FunctionComponent = () => (
  <li
    aria-hidden='true'
    class='overflow-hidden rounded-xl border border-border'>
    <div class='aspect-4/3 bg-secondary motion-safe:animate-pulse' />
    <div class='p-3'>
      <div class='mt-1 h-4 w-1/2 rounded-sm bg-secondary' />
      <div class='mt-2.5 h-3.5 w-2/3 rounded-sm bg-secondary' />
    </div>
  </li>
)

// the pets the user saved from the public pages; they belong to the person, not to an organization
export default function Page() {
  const t = useTranslations('FavPage')

  const { data, isPending, isError, refetch, hasNextPage, isFetchingNextPage, fetchNextPage } =
    useListFavPage(AMOUNT)

  const list = data?.pages.flat() ?? []

  return (
    <div>
      <div class='border-b border-border pb-6'>
        <Head>{t('title')}</Head>
      </div>
      {isError && !list.length ? (
        <div class='py-16'>
          <Text>{t('error')}</Text>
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
          <Button
            out
            href='/'
            class='mt-4'>
            {t('browse')}
          </Button>
        </div>
      ) : (
        <ul
          class='grid grid-cols-1 gap-8 pt-6 sm:grid-cols-2 sm:gap-x-5 xl:grid-cols-4'
          aria-busy={isPending || isFetchingNextPage}>
          {list.map((e) => (
            <li key={e.id}>
              <PostCard post={e} />
            </li>
          ))}
          {(isPending || isFetchingNextPage) && Array.from({ length: 3 }, (_, i) => <Skeleton key={i} />)}
        </ul>
      )}
      {hasNextPage && (
        <div class='mt-8 border-t border-border pt-6'>
          <Button
            out
            disabled={isFetchingNextPage}
            onClick={() => fetchNextPage()}>
            {t('more')}
          </Button>
        </div>
      )}
    </div>
  )
}
