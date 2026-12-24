// TODO: need review
'use client'

import type { FunctionComponent } from 'react'

import { Button, Head, Link, Text } from '@hollowsoft/estopinha'
import { useLocale, useTranslations } from 'next-intl'

import { useAmountAdopter, useListAdopterPage } from '@/http/adopter'

import { useOrganizationStore } from '@/store/organization.store'

import { ago } from '@/helper/date'
import { national } from '@/helper/phone'
import { cn } from '@/helper/style'

const AMOUNT = 20

const Skeleton: FunctionComponent = () => (
  <li
    aria-hidden='true'
    class='py-4'>
    <div class='h-4 w-1/3 rounded-sm bg-secondary motion-safe:animate-pulse' />
    <div class='mt-2.5 h-3.5 w-1/2 rounded-sm bg-secondary' />
  </li>
)

// every adoption request for the user, or for the organization they are acting as, newest first
export default function Page() {
  const t = useTranslations('AdopterPage')

  const locale = useLocale()

  const { current: organization } = useOrganizationStore()

  const { data: count } = useAmountAdopter({ organization })

  const { data, isPending, isError, refetch, hasNextPage, isFetchingNextPage, fetchNextPage } =
    useListAdopterPage({
      amount: AMOUNT,
      organization
    })

  const list = data?.pages.flat() ?? []

  return (
    <div class='max-w-3xl'>
      <div class='flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-border pb-6'>
        <Head>{t('title')}</Head>
        {count !== undefined && count > 0 && <Text class='tabular-nums'>{t('count', { count })}</Text>}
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
        </div>
      ) : (
        <ul
          class='divide-y divide-border'
          aria-busy={isPending || isFetchingNextPage}>
          {list.map((e) => (
            <li
              key={e.id}
              class='flex flex-wrap items-center gap-x-4 gap-y-1 py-4 sm:flex-nowrap'>
              <div class='min-w-0 basis-full sm:flex-1 sm:basis-auto'>
                <p class='truncate text-base/6 font-medium text-primary sm:text-sm/6'>{e.name}</p>
                <p class='text-sm/5 text-secondary'>
                  {t.rich('want', {
                    name: e.pet.name,
                    link: (c) => (
                      <Link
                        href={`/app/pet/detail?id=${e.pet.id}`}
                        class={cn([
                          // base
                          'rounded-sm font-medium text-primary underline decoration-text-primary/20 underline-offset-2',
                          // hover
                          'data-hover:decoration-text-primary',
                          // focus
                          'focus:not-data-focus:outline-hidden data-focus:outline-2 data-focus:outline-offset-2 data-focus:outline-accent'
                        ])}>
                        {c}
                      </Link>
                    )
                  })}{' '}
                  · <time dateTime={e.create}>{ago(e.create, locale)}</time>
                </p>
              </div>
              <a
                href={`tel:${e.phone}`}
                class='-my-2.5 rounded-sm py-2.5 text-base/6 font-medium whitespace-nowrap text-primary tabular-nums sm:my-0 sm:py-0 underline decoration-text-primary/20 underline-offset-2 hover:decoration-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:text-sm/6'>
                {national(e.phone.slice(3))}
              </a>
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
            {t('more')}
          </Button>
        </div>
      )}
    </div>
  )
}
