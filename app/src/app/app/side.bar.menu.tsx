// TODO: need review

'use client'

import type { ComponentProps, FunctionComponent } from 'react'

import { usePathname } from 'next/navigation'

import { useClose } from '@headlessui/react'
import {
  ArrowRightStartOnRectangleIcon,
  CheckIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  Cog6ToothIcon,
  PlusIcon,
  UserIcon
} from '@heroicons/react/16/solid'
import {
  BuildingOfficeIcon,
  HeartIcon,
  HomeIcon,
  InboxIcon,
  ShieldCheckIcon,
  Squares2X2Icon
} from '@heroicons/react/20/solid'
import {
  AvatarView,
  BadgeView,
  DropDown,
  DropDownButton,
  DropDownDivider,
  DropDownItem,
  DropDownLabel,
  DropDownMenu,
  SideBar,
  SideBarBody,
  SideBarFooter,
  SideBarHeader,
  SideBarItem,
  SideBarLabel,
  SideBarSection
} from '@hollowsoft/estopinha'
import { useTranslations } from 'next-intl'

import type { Organization } from '@/type/organization'
import { OrganizationState } from '@/type/organization.state'
import { Role } from '@/type/role'

import { useAmountAdopter } from '@/http/adopter'
import { useAmountReviewOrganization } from '@/http/organization'

type SideBarMenuProps = {
  user?: {
    name?: string
    phone: string
    image?: string
    role: Role
  }
  current?: Organization
  organization?: Organization[]
  onOrganizationChange?: (organization?: string) => void
  onOrganizationCreate?: () => void
  onSignOut?: () => void
} & ComponentProps<typeof SideBar>

export const SideBarMenu: FunctionComponent<SideBarMenuProps> = ({
  user,
  current,
  organization,
  onOrganizationChange,
  onOrganizationCreate,
  onSignOut,
  ...props
}: SideBarMenuProps) => {
  const t = useTranslations('SideBarMenu')

  // on phones the menu lives in a drawer: picking an organization closes it; no-op on desktop
  const close = useClose()

  const path = usePathname()

  // the same scope as the requests page: the user's own, or the organization's when acting as one
  const { data: count } = useAmountAdopter({ organization: current?.id })

  // the platform manager reviews new organizations
  const manager = user?.role === Role.MANAGER

  const { data: review } = useAmountReviewOrganization(manager)

  const at = (href: string) => path === href || path.startsWith(`${href}/`)

  const onChange = (organization?: string) => {
    close()
    onOrganizationChange?.(organization)
  }

  const onCreate = () => {
    close()
    onOrganizationCreate?.()
  }

  return (
    <SideBar {...props}>
      <SideBarHeader>
        {/* who the user is acting as: their personal space or one of their organizations */}
        {user && (
          <DropDown>
            <DropDownButton
              as={SideBarItem}
              class='lg:mb-2.5'>
              {current ? (
                <AvatarView
                  square
                  name={current.name}
                  image={current.image}
                />
              ) : (
                <AvatarView
                  name={user.name}
                  image={user.image}
                />
              )}
              <SideBarLabel>{current?.name ?? t('personal')}</SideBarLabel>
              <ChevronDownIcon />
            </DropDownButton>
            <DropDownMenu
              class='min-w-80 lg:min-w-64'
              anchor='bottom start'>
              <DropDownItem
                aria-current={!current || undefined}
                onClick={() => onChange()}>
                <AvatarView
                  name={user.name}
                  image={user.image}
                />
                <DropDownLabel>{t('personal')}</DropDownLabel>
                {!current && (
                  // wrapped: a direct svg child is taken as the item icon and pinned to the first column
                  <span class='col-start-5'>
                    <CheckIcon class='size-4' />
                  </span>
                )}
              </DropDownItem>
              {organization?.map((e) => {
                const { id, name, image, state } = e

                return (
                  <DropDownItem
                    key={id}
                    aria-current={id === current?.id || undefined}
                    onClick={() => onChange(id)}>
                    <AvatarView
                      square
                      name={name}
                      image={image}
                    />
                    <DropDownLabel>{name}</DropDownLabel>
                    {id === current?.id && (
                      <span class='col-start-5'>
                        <CheckIcon class='size-4' />
                      </span>
                    )}
                    {/* not active yet: the click opens its notice instead of switching */}
                    {state !== OrganizationState.APPROVE && (
                      <span class='col-start-5'>
                        <BadgeView color={state === OrganizationState.DENY ? 'red' : 'zinc'}>
                          {t(`state.${state}`)}
                        </BadgeView>
                      </span>
                    )}
                  </DropDownItem>
                )
              })}
              <DropDownDivider />
              {current && (
                <DropDownItem
                  href='/app/organization'
                  onClick={() => close()}>
                  <Cog6ToothIcon />
                  <DropDownLabel>{t('organizationData')}</DropDownLabel>
                </DropDownItem>
              )}
              <DropDownItem onClick={onCreate}>
                <PlusIcon />
                <DropDownLabel>{t('organizationCreate')}</DropDownLabel>
              </DropDownItem>
            </DropDownMenu>
          </DropDown>
        )}
      </SideBarHeader>
      <SideBarBody>
        <SideBarSection>
          <SideBarItem
            href='/app/home'
            current={at('/app/home')}>
            <HomeIcon />
            <SideBarLabel>{t('home')}</SideBarLabel>
          </SideBarItem>
          <SideBarItem
            href='/app/pet'
            current={at('/app/pet')}>
            <Squares2X2Icon />
            <SideBarLabel>{t('pet')}</SideBarLabel>
          </SideBarItem>
          <SideBarItem
            href='/app/adopter'
            current={at('/app/adopter')}>
            <InboxIcon />
            <SideBarLabel>{t('adopter')}</SideBarLabel>
            {count !== undefined && count > 0 && (
              <span class='ml-auto rounded-full bg-text-primary/5 px-2 text-xs/5 font-medium text-primary tabular-nums dark:bg-text-primary/10'>
                <span class='sr-only'>, </span>
                {count}
                <span class='sr-only'> {t('adopterCount', { count })}</span>
              </span>
            )}
          </SideBarItem>
          <SideBarItem
            href='/app/fav'
            current={at('/app/fav')}>
            <HeartIcon />
            <SideBarLabel>{t('fav')}</SideBarLabel>
          </SideBarItem>
          {manager && (
            <SideBarItem
              href='/app/review'
              current={at('/app/review')}>
              <ShieldCheckIcon />
              <SideBarLabel>{t('review')}</SideBarLabel>
              {review !== undefined && review > 0 && (
                <span class='ml-auto rounded-full bg-text-primary/5 px-2 text-xs/5 font-medium text-primary tabular-nums dark:bg-text-primary/10'>
                  <span class='sr-only'>, </span>
                  {review}
                  <span class='sr-only'> {t('reviewCount', { count: review })}</span>
                </span>
              )}
            </SideBarItem>
          )}
          {current && (
            <SideBarItem
              href='/app/organization'
              current={at('/app/organization')}>
              <BuildingOfficeIcon />
              <SideBarLabel>{t('organization')}</SideBarLabel>
            </SideBarItem>
          )}
        </SideBarSection>
      </SideBarBody>
      <SideBarFooter class='max-lg:hidden'>
        {user && (
          <DropDown>
            <DropDownButton as={SideBarItem}>
              <span class='flex min-w-0 items-center gap-3'>
                <AvatarView
                  name={user.name}
                  image={user.image}
                  class='size-10'
                />
                <span class='min-w-0'>
                  <span class='block truncate text-sm/5 font-medium text-primary'>{user.name}</span>
                  <span class='block truncate text-xs/5 font-normal text-secondary'>{user.phone}</span>
                </span>
              </span>
              <ChevronUpIcon />
            </DropDownButton>
            <DropDownMenu
              class='min-w-64'
              anchor='top start'>
              <DropDownItem href='/app/user'>
                <UserIcon />
                <DropDownLabel>{t('account')}</DropDownLabel>
              </DropDownItem>
              <DropDownDivider />
              <DropDownItem onClick={onSignOut}>
                <ArrowRightStartOnRectangleIcon />
                <DropDownLabel>{t('signOut')}</DropDownLabel>
              </DropDownItem>
            </DropDownMenu>
          </DropDown>
        )}
      </SideBarFooter>
    </SideBar>
  )
}
