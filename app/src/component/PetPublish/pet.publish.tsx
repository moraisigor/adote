// TODO: need review
'use client'

import type { FunctionComponent } from 'react'

import { BadgeView, Button } from '@hollowsoft/estopinha'
import { useTranslations } from 'next-intl'

import type { Pet } from '@/type/pet'
import { State } from '@/type/state'

import { useSavePetState } from '@/http/pet'

type PetPublishProps = {
  pet: Pet
  out?: boolean
}

type PetStatusProps = {
  pet: Pet
}

export const PetStatus: FunctionComponent<PetStatusProps> = ({ pet: { state, post } }: PetStatusProps) => {
  const t = useTranslations('PetPublish')

  if (state === State.PUBLIC) {
    return <BadgeView color='orange'>{t('status.public')}</BadgeView>
  }

  if (state === State.ADOPT) {
    return <BadgeView color='zinc'>{t('status.adopt')}</BadgeView>
  }

  return <BadgeView color='zinc'>{post ? t('status.draft') : t('status.empty')}</BadgeView>
}

// a pet without a post publishes through the editor, since a post needs photos and a city
export const PetPublish: FunctionComponent<PetPublishProps> = ({ pet, out }: PetPublishProps) => {
  const t = useTranslations('PetPublish')

  const { id, state, post } = pet

  const { mutate: save, isPending, isError } = useSavePetState()

  const style = out ? { out: true as const } : { plain: true as const }

  if (!post) {
    return (
      <Button
        {...style}
        href={`/app/pet/post?id=${id}`}>
        {t('publish.idle')}
      </Button>
    )
  }

  const publish = state === State.PUBLIC

  const label = publish
    ? { idle: t('unpublish.idle'), busy: t('unpublish.busy'), error: t('unpublish.error') }
    : { idle: t('publish.idle'), busy: t('publish.busy'), error: t('publish.error') }

  return (
    <span class='inline-flex flex-wrap items-center gap-x-3 gap-y-1'>
      <Button
        {...style}
        disabled={isPending}
        onClick={() => save({ id, pet: { state: publish ? State.PRIVATE : State.PUBLIC } })}>
        {isPending ? label.busy : label.idle}
      </Button>
      {isError && (
        <span
          role='alert'
          class='text-sm/5 text-red-600 dark:text-red-500'>
          {label.error}
        </span>
      )}
    </span>
  )
}
