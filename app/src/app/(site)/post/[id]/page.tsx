// TODO: need review
'use client'

import { useState, type FunctionComponent } from 'react'

import { useParams } from 'next/navigation'

import { ChevronLeftIcon } from '@heroicons/react/16/solid'
import { CheckIcon } from '@heroicons/react/20/solid'
import { AvatarView, Button, Head, Link, Text, TouchTarget } from '@hollowsoft/estopinha'
import { HttpStatusCode, isAxiosError } from 'axios'
import { useTranslations } from 'next-intl'

import { AdoptDialog } from '@/component/AdoptDialog'
import { PetGallery } from '@/component/PetGallery'
import { PetSave } from '@/component/PetSave'

import { useGetPost } from '@/http/post'

import { uf } from '@/helper/location'
import { usePetLabel } from '@/helper/pet'
import { cn } from '@/helper/style'

const Back: FunctionComponent = () => {
  const t = useTranslations('PostPage')

  const styles = cn([
    // base
    'relative -ml-1 inline-flex items-center gap-1 rounded-md py-2 pr-2 text-base/6 text-secondary sm:py-1 sm:text-sm/6',
    // hover
    'transition-colors duration-150 data-hover:text-primary',
    // focus
    'focus:not-data-focus:outline-hidden data-focus:outline-2 data-focus:outline-offset-2 data-focus:outline-accent'
  ])

  return (
    <Link
      href='/'
      class={styles}>
      <TouchTarget>
        <ChevronLeftIcon class='size-4' />
        {t('back')}
      </TouchTarget>
    </Link>
  )
}

const Skeleton: FunctionComponent = () => (
  <div
    aria-hidden='true'
    class='mt-3 lg:grid lg:grid-cols-12 lg:items-start lg:gap-x-12'>
    <div class='aspect-4/3 rounded-xl bg-secondary motion-safe:animate-pulse lg:col-span-7' />
    <div class='mt-5 lg:col-span-5 lg:mt-0'>
      <div class='h-7 w-2/5 rounded-sm bg-secondary' />
      <div class='mt-2.5 h-4 w-3/5 rounded-sm bg-secondary' />
      <div class='mt-6 h-16 rounded-lg bg-secondary' />
      <div class='mt-8 h-10 rounded-lg bg-secondary' />
    </div>
  </div>
)

export default function Page() {
  const t = useTranslations('PostPage')

  const label = usePetLabel()

  const { id } = useParams<{ id: string }>()

  const { data: post, isPending, error, refetch, isRefetching } = useGetPost(id)

  const [open, setOpen] = useState(false)

  // the phone the poster will call, once the request is sent
  const [sent, setSent] = useState<string>()

  if (isPending) {
    return (
      <div class='mx-auto max-w-7xl px-4 pt-4 pb-16 sm:px-6 sm:pt-6 lg:px-8 lg:pt-8'>
        <Back />
        <Skeleton />
      </div>
    )
  }

  if (!post) {
    const gone =
      isAxiosError(error) &&
      [HttpStatusCode.BadRequest, HttpStatusCode.NotFound].includes(error.response?.status ?? 0)

    return (
      <div class='mx-auto max-w-7xl px-4 pt-4 pb-24 sm:px-6 sm:pt-6 lg:px-8 lg:pt-8'>
        <Back />
        <div class='mt-10 max-w-xl sm:mt-16'>
          <Head>{gone ? t('gone.head') : t('error.head')}</Head>
          <Text class='mt-1'>{gone ? t('gone.text') : t('error.text')}</Text>
          {gone ? (
            <Button
              out
              href='/'
              class='mt-6'>
              {t('gone.other')}
            </Button>
          ) : (
            <Button
              out
              disabled={isRefetching}
              onClick={() => refetch()}
              class='mt-6'>
              {isRefetching ? t('error.loading') : t('error.retry')}
            </Button>
          )}
        </div>
      </div>
    )
  }

  const { pet, image, location, user, organization } = post

  const poster = organization ?? user

  const fact = [
    { term: t('fact.gender'), detail: label.gender(pet.gender) },
    { term: t('fact.age'), detail: label.age(pet) },
    { term: t('fact.size'), detail: label.size(pet.size) },
    { term: t('fact.breed'), detail: pet.breed.name }
  ]

  // the same pair lives in the phone's bottom bar and in the desktop side column
  const action = (
    <div class='flex items-start gap-3'>
      <PetSave id={post.id} />
      {sent ? (
        <p
          role='status'
          class='flex h-11 flex-1 items-center justify-center gap-2 rounded-lg bg-text-primary/5 text-base/6 font-semibold text-primary sm:h-9 sm:text-sm/6 dark:bg-text-primary/10'>
          <CheckIcon class='size-5 sm:size-4' />
          {t('sent')}
        </p>
      ) : (
        <Button
          class='flex-1'
          onClick={() => setOpen(true)}>
          {t('adopt')}
        </Button>
      )}
    </div>
  )

  return (
    <div class='mx-auto max-w-7xl px-4 pt-4 pb-4 sm:px-6 sm:pt-6 lg:px-8 lg:pt-8 lg:pb-24'>
      <title>{t('title', { name: pet.name })}</title>
      <Back />
      <div class='mt-3 lg:grid lg:grid-cols-12 lg:items-start lg:gap-x-12'>
        <div class='lg:col-span-7'>
          <PetGallery
            name={pet.name}
            image={image}
          />
        </div>
        <div class='mt-5 lg:sticky lg:top-8 lg:col-span-5 lg:mt-0'>
          <h1 class='text-2xl/8 font-semibold break-words text-primary sm:text-xl/8'>{pet.name}</h1>
          <p class='text-base/6 text-secondary sm:text-sm/6'>
            {t('location', { kind: label.kind(pet.kind), city: location.city, state: uf(location.state) })}
          </p>
          <dl class='mt-5 grid grid-cols-2 gap-1 rounded-lg bg-text-primary/5 p-1'>
            {fact.map((e) => (
              <div
                key={e.term}
                class='min-w-0 rounded-md bg-primary px-3 py-2 ring-1 ring-border dark:bg-text-primary/10'>
                <dt class='text-sm/5 text-secondary sm:text-xs/5'>{e.term}</dt>
                <dd class='text-base/6 font-medium break-words text-primary sm:text-sm/6'>{e.detail}</dd>
              </div>
            ))}
          </dl>
          {poster && (
            <div class='mt-5 flex items-center gap-3'>
              <AvatarView
                square={Boolean(organization)}
                name={poster.name}
                image={poster.image}
                class='size-10'
              />
              <div class='min-w-0'>
                <p class='truncate text-base/6 font-medium text-primary sm:text-sm/6'>{poster.name}</p>
                <p class='text-sm/5 text-secondary'>
                  {organization ? t('poster.organization') : t('poster.user')}
                </p>
              </div>
            </div>
          )}
          {sent && (
            <Text class='mt-5'>
              {t.rich('call', {
                poster: poster?.name ?? t('poster.fallback', { gender: pet.gender, name: pet.name }),
                phone: sent,
                strong: (chunk) => <span class='font-medium whitespace-nowrap text-primary'>{chunk}</span>
              })}
            </Text>
          )}
          <div class='mt-8 hidden border-t border-border pt-6 lg:block'>{action}</div>
        </div>
      </div>
      {/* hidden, not removed, while the dialog is open: the sheet needs the bottom edge, and focus returns to this button on close */}
      <div
        class={cn([
          // base
          'fixed inset-x-0 bottom-0 z-10 border-t border-border bg-primary lg:hidden',
          // spacing
          'px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:px-6',
          open && 'invisible'
        ])}>
        {action}
      </div>
      <AdoptDialog
        open={open}
        pet={pet}
        poster={poster?.name}
        sent={sent}
        onSent={setSent}
        onClose={() => setOpen(false)}
      />
    </div>
  )
}
