// TODO: need review
'use client'

import type { FunctionComponent } from 'react'

import { BadgeView, Button } from '@hollowsoft/estopinha'

import type { Pet } from '@/type/pet'
import { State } from '@/type/state'

import { useSavePetState } from '@/http/pet'

type PetPublishProps = {
  pet: Pet
  out?: boolean
}

export const PetStatus: FunctionComponent<{ pet: Pet }> = ({ pet: { state, post } }: { pet: Pet }) => {
  if (state === State.PUBLIC) {
    return <BadgeView color='accent'>Publicado</BadgeView>
  }

  if (state === State.ADOPT) {
    return <BadgeView color='zinc'>Adotado</BadgeView>
  }

  return <BadgeView color='zinc'>{post ? 'Rascunho' : 'Sem fotos'}</BadgeView>
}

// a pet without a post publishes through the editor, since a post needs photos and a city
export const PetPublish: FunctionComponent<PetPublishProps> = ({ pet, out }: PetPublishProps) => {
  const { id, state, post } = pet

  const { mutate: save, isPending, isError } = useSavePetState()

  const style = out ? { out: true as const } : { plain: true as const }

  if (!post) {
    return (
      <Button
        {...style}
        href={`/app/pet/post?id=${id}`}>
        Publicar
      </Button>
    )
  }

  const publish = state === State.PUBLIC

  const label = publish
    ? { idle: 'Despublicar', busy: 'Despublicando…', error: 'Não foi possível despublicar. Tente de novo.' }
    : { idle: 'Publicar', busy: 'Publicando…', error: 'Não foi possível publicar. Tente de novo.' }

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
