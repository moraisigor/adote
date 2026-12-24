// TODO: need review
'use client'

import type { FunctionComponent } from 'react'

import { HeartIcon as HeartOutlineIcon } from '@heroicons/react/24/outline'
import { HeartIcon } from '@heroicons/react/24/solid'
import { Button } from '@hollowsoft/estopinha'
import { HttpStatusCode, isAxiosError } from 'axios'
import { useTranslations } from 'next-intl'

import { useAddFav, useRemoveFav } from '@/http/fav'
import { useGetCurrentUser } from '@/http/user'

import { cn } from '@/helper/style'

type PetSaveProps = {
  id: string
}

// the api answers 400 once the fav list is full
const full = (error: unknown) => isAxiosError(error) && error.response?.status === HttpStatusCode.BadRequest

const icon = 'size-5 sm:size-4'

// a signed-out visitor signs in first and comes back to this pet
export const PetSave: FunctionComponent<PetSaveProps> = ({ id }: PetSaveProps) => {
  const t = useTranslations('PetSave')

  const { data: user, isPending: isUserPending } = useGetCurrentUser()

  const add = useAddFav()
  const remove = useRemoveFav()

  const error = add.error ?? remove.error

  if (!user && !isUserPending) {
    return (
      <Button
        out
        href={`/sign?next=/post/${id}`}>
        <HeartOutlineIcon
          data-slot='icon'
          class={icon}
        />
        {t('save')}
      </Button>
    )
  }

  const saved = user?.fav.includes(id) ?? false

  const onClick = () => {
    add.reset()
    remove.reset()

    if (saved) {
      remove.mutate(id)
    } else {
      add.mutate(id)
    }
  }

  return (
    <div class='flex flex-col items-end gap-1'>
      <Button
        out
        aria-pressed={saved}
        disabled={isUserPending}
        onClick={onClick}>
        {saved ? (
          <HeartIcon
            data-slot='icon'
            class={cn([icon, 'text-tangerine-600! dark:text-tangerine-400!'])}
          />
        ) : (
          <HeartOutlineIcon
            data-slot='icon'
            class={icon}
          />
        )}
        {saved ? t('saved') : t('save')}
      </Button>
      {error && (
        <p
          role='alert'
          class='text-sm/5 text-red-600 dark:text-red-500'>
          {full(error) ? t('errorFull') : t('error')}
        </p>
      )}
    </div>
  )
}
