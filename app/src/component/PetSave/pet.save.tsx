// TODO: need review
'use client'

import type { FunctionComponent } from 'react'

import { HeartIcon as HeartOutlineIcon } from '@heroicons/react/24/outline'
import { HeartIcon } from '@heroicons/react/24/solid'
import { Button } from '@hollowsoft/estopinha'
import { isAxiosError } from 'axios'

import { useAddFav, useRemoveFav } from '@/http/fav'
import { useGetCurrentUser } from '@/http/user'

type PetSaveProps = {
  id: string
}

const message = (error: unknown) => {
  if (isAxiosError(error) && error.response?.status === 400) {
    return 'Você já salvou 100 pets.'
  }

  return 'Não foi possível salvar.'
}

const icon = 'size-5 sm:size-4'

// a signed-out visitor signs in first and comes back to this pet
export const PetSave: FunctionComponent<PetSaveProps> = ({ id }: PetSaveProps) => {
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
        Salvar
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
            class={`${icon} text-primary!`}
          />
        ) : (
          <HeartOutlineIcon
            data-slot='icon'
            class={icon}
          />
        )}
        {saved ? 'Salvo' : 'Salvar'}
      </Button>
      {error && (
        <p
          role='alert'
          class='text-sm/5 text-red-600 dark:text-red-500'>
          {message(error)}
        </p>
      )}
    </div>
  )
}
