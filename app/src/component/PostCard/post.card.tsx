// TODO: need review
import type { ComponentProps, FunctionComponent } from 'react'

import { Link } from '@hollowsoft/estopinha'

import type { Post } from '@/type/post'

import { usePetLabel } from '@/helper/pet'
import { cn } from '@/helper/style'

type PostCardProps = {
  post: Post
} & Omit<ComponentProps<typeof Link>, 'href'>

export const PostCard: FunctionComponent<PostCardProps> = ({
  post,
  class: style,
  ...props
}: PostCardProps) => {
  const label = usePetLabel()

  const { id, image, pet, location, user, organization } = post

  const [cover] = image

  const poster = organization?.name ?? user?.name

  const styles = cn([
    // base
    'group block overflow-hidden rounded-xl border border-border',
    // focus
    'focus:not-data-focus:outline-hidden data-focus:outline-2 data-focus:outline-offset-4 data-focus:outline-accent',
    style
  ])

  return (
    <Link
      {...props}
      href={`/post/${id}`}
      class={styles}>
      <div class='aspect-4/3 bg-secondary'>
        {cover && (
          <img
            src={cover}
            alt={pet.name}
            loading='lazy'
            class='size-full object-cover transition duration-200 group-data-hover:brightness-95'
          />
        )}
      </div>
      <div class='p-3'>
        <h2 class='text-lg/6 font-semibold text-primary sm:text-base/6'>{pet.name}</h2>
        <p class='mt-0.5 text-base/6 text-primary sm:text-sm/6'>
          {pet.breed.name} · {label.size(pet.size)} · {label.gender(pet.gender)} · {label.age(pet)}
        </p>
        <p class='mt-0.5 text-sm/5 font-medium text-primary'>
          {location.city}, {location.state}
        </p>
        {poster && <p class='text-sm/5 text-secondary'>{poster}</p>}
      </div>
    </Link>
  )
}
