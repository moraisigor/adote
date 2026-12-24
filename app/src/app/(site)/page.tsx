// TODO: need review
'use client'

import { useEffect, useRef, useState, type FunctionComponent } from 'react'

import { Button } from '@hollowsoft/estopinha'
import { useTranslations } from 'next-intl'

import { PostCard } from '@/component/PostCard'
import { PostFilter, type Filter } from '@/component/PostFilter'

import { useListPostPage } from '@/http/post'

const AMOUNT = 12

// a new filter starts the list over, so the visitor sees its first results
const top = () => {
  if (window.scrollY > 0) {
    window.scrollTo({ top: 0 })
  }
}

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

export default function Page() {
  const t = useTranslations('SitePage')

  const [filter, setFilter] = useState<Filter>({ location: [] })

  const { location, kind, gender, age } = filter

  const end = useRef<HTMLDivElement>(null)

  const {
    data,
    isPending,
    isError,
    isFetchNextPageError,
    isFetchingNextPage,
    hasNextPage,
    fetchNextPage,
    refetch
  } = useListPostPage({
    amount: AMOUNT,
    location: location.map((e) => e.id),
    kind,
    gender,
    age
  })

  const post = data?.pages.flat() ?? []

  const onFilter = (value: Filter) => {
    setFilter(value)
    top()
  }

  const onClear = () => onFilter({ location: [] })

  // kind, sex and age narrow any city, so the empty state only names cities when they are the sole filter
  const narrow = Boolean(kind || gender || age)

  useEffect(() => {
    const element = end.current

    if (!element || !hasNextPage || isFetchNextPageError) {
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isFetchingNextPage) {
          fetchNextPage()
        }
      },
      { rootMargin: '800px 0px' }
    )

    observer.observe(element)

    return () => observer.disconnect()
  }, [hasNextPage, isFetchingNextPage, isFetchNextPageError, fetchNextPage])

  return (
    <>
      <h1 class='sr-only'>{t('title')}</h1>
      {/* sticky only from lg: on phones a bar holding many cities would cover the feed; the kit dialog sets no z-index, so the bar steps down while one is open */}
      <div class='border-b border-text-primary/5 bg-primary dark:border-text-primary/10 lg:sticky lg:top-0 lg:z-10 [:root:has([role=dialog])_&]:z-auto'>
        <div class='mx-auto max-w-7xl px-4 py-3 sm:px-6 sm:py-4 lg:px-8'>
          <PostFilter
            value={filter}
            onChange={onFilter}
          />
        </div>
      </div>
      <div class='mx-auto max-w-7xl px-4 pt-6 pb-16 sm:px-6 lg:px-8'>
        {isError && !post.length ? (
          <div class='py-24 text-center'>
            <p class='text-base/6 text-primary sm:text-sm/6'>{t('error.load')}</p>
            <div class='mt-4'>
              <Button
                out
                onClick={() => refetch()}>
                {t('retry')}
              </Button>
            </div>
          </div>
        ) : !isPending && !post.length ? (
          <div class='py-24 text-center'>
            <p class='text-base/6 text-primary sm:text-sm/6'>
              {narrow ? t('empty.filter') : location.length ? t('empty.city') : t('empty.all')}
            </p>
            {(narrow || location.length > 0) && (
              <div class='mt-4'>
                <Button
                  out
                  onClick={onClear}>
                  {narrow ? t('clearFilter') : t('allCity')}
                </Button>
              </div>
            )}
          </div>
        ) : (
          <ul
            class='grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-x-5 lg:grid-cols-3 xl:grid-cols-4'
            aria-busy={isPending || isFetchingNextPage}>
            {post.map((e) => (
              <li key={e.id}>
                <PostCard post={e} />
              </li>
            ))}
            {(isPending || isFetchingNextPage) &&
              Array.from({ length: isPending ? 4 : 2 }, (_, i) => <Skeleton key={i} />)}
          </ul>
        )}
        <div ref={end} />
        <p
          role='status'
          class='sr-only'>
          {isFetchingNextPage ? t('loadingMore') : ''}
        </p>
        {isFetchNextPageError && (
          <div class='pt-10 text-center'>
            <p class='text-sm/6 text-secondary'>{t('error.loadMore')}</p>
            <div class='mt-3'>
              <Button
                out
                onClick={() => fetchNextPage()}>
                {t('retry')}
              </Button>
            </div>
          </div>
        )}
        {post.length > 0 && !hasNextPage && !isFetchNextPageError && (
          <p class='pt-12 text-center text-sm/6 text-secondary'>{t('end')}</p>
        )}
      </div>
    </>
  )
}
