// TODO: need review
import type { FunctionComponent } from 'react'

import Link from 'next/link'

import { Gender } from '@/type/gender'
import type { Post } from '@/type/post'
import { Size } from '@/type/size'

const SIZE: Record<Size, string> = {
  [Size.SMALL]: 'Pequeno',
  [Size.MEDIUM]: 'Médio',
  [Size.LARGE]: 'Grande'
}

const GENDER: Record<Gender, string> = {
  [Gender.MALE]: 'Macho',
  [Gender.FEMALE]: 'Fêmea'
}

type PostCardProps = {
  post: Post
}

export const PostCard: FunctionComponent<PostCardProps> = ({ post }: PostCardProps) => {
  const { id, image, pet, location, user, organization } = post

  const [cover] = image

  const poster = organization?.name ?? user?.name

  return (
    <Link
      href={`/post/${id}`}
      class='group block overflow-hidden rounded-xl border border-border focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-500'>
      <div class='aspect-4/3 bg-secondary'>
        {cover && (
          <img
            src={cover}
            alt={pet.name}
            loading='lazy'
            class='size-full object-cover transition duration-200 group-hover:brightness-95'
          />
        )}
      </div>
      <div class='p-3'>
        <h2 class='text-lg/6 font-semibold text-primary sm:text-base/6'>{pet.name}</h2>
        <p class='mt-0.5 text-base/6 text-primary sm:text-sm/6'>
          {pet.breed.name} · {SIZE[pet.size]} · {GENDER[pet.gender]}
        </p>
        <p class='mt-0.5 text-sm/5 font-medium text-primary'>
          {location.city}, {location.state}
        </p>
        {poster && <p class='text-sm/5 text-secondary'>{poster}</p>}
      </div>
    </Link>
  )
}
