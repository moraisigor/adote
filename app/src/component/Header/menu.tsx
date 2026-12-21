// TODO: need review
'use client'

import type { FunctionComponent } from 'react'

import {
  ArrowRightEndOnRectangleIcon,
  ArrowRightStartOnRectangleIcon,
  EnvelopeIcon,
  HeartIcon,
  HomeIcon,
  PlusIcon,
  UserIcon
} from '@heroicons/react/16/solid'
import {
  Avatar,
  DropDown,
  DropDownButton,
  DropDownDivider,
  DropDownItem,
  DropDownLabel,
  DropDownMenu,
  TouchTarget
} from '@hollowsoft/estopinha'
import { useTranslations } from 'next-intl'
import { usePathname } from 'next/navigation'

import { useExpire } from '@/http/auth'
import { useGetCurrentUser } from '@/http/user'

import { AvatarIcon } from '../AvatarIcon'

// signed out: the silhouette opens sign in, posting a pet and contact; signed in: the user's avatar opens the app
export const Menu: FunctionComponent = () => {
  const t = useTranslations('Header')

  const path = usePathname()

  const { data: user, isPending, refetch } = useGetCurrentUser()

  const { mutate: expire } = useExpire()

  // signing out clears the cache; refetching shows the signed-out menu on the same page
  const onSignOut = () => expire(undefined, { onSettled: () => refetch() })

  // the session is still being checked: the silhouette holds the place without a menu
  if (isPending) {
    return <AvatarIcon aria-hidden />
  }

  if (user) {
    return (
      <DropDown>
        <DropDownButton
          as={Avatar}
          name={user.name}
          image={user.image}
          class='size-10'
          aria-label={t('account')}
        />
        <DropDownMenu
          class='z-20 min-w-56'
          anchor='bottom end'>
          <DropDownItem href='/app/home'>
            <HomeIcon />
            <DropDownLabel>{t('dashboard')}</DropDownLabel>
          </DropDownItem>
          <DropDownItem href='/app/fav'>
            <HeartIcon />
            <DropDownLabel>{t('saved')}</DropDownLabel>
          </DropDownItem>
          <DropDownItem href='/app/user'>
            <UserIcon />
            <DropDownLabel>{t('profile')}</DropDownLabel>
          </DropDownItem>
          <DropDownDivider />
          <DropDownItem onClick={onSignOut}>
            <ArrowRightStartOnRectangleIcon />
            <DropDownLabel>{t('signOut')}</DropDownLabel>
          </DropDownItem>
        </DropDownMenu>
      </DropDown>
    )
  }

  return (
    <DropDown>
      <DropDownButton
        class='relative rounded-full focus:not-data-focus:outline-hidden data-focus:outline-2 data-focus:outline-offset-2 data-focus:outline-accent'
        aria-label={t('menu')}>
        <TouchTarget>
          <AvatarIcon />
        </TouchTarget>
      </DropDownButton>
      <DropDownMenu
        class='z-20 min-w-56'
        anchor='bottom end'>
        {/* sign in comes back to this page; posting a pet needs an account first */}
        <DropDownItem href={`/sign?next=${encodeURIComponent(path)}`}>
          <ArrowRightEndOnRectangleIcon />
          <DropDownLabel>{t('signIn')}</DropDownLabel>
        </DropDownItem>
        <DropDownItem href={`/sign?next=${encodeURIComponent('/app/pet/create')}`}>
          <PlusIcon />
          <DropDownLabel>{t('post')}</DropDownLabel>
        </DropDownItem>
        <DropDownDivider />
        <DropDownItem href='/contact'>
          <EnvelopeIcon />
          <DropDownLabel>{t('contact')}</DropDownLabel>
        </DropDownItem>
      </DropDownMenu>
    </DropDown>
  )
}
