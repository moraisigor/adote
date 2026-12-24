// TODO: need review

'use client'

import type { ComponentProps, FunctionComponent } from 'react'

import { ArrowRightStartOnRectangleIcon, UserIcon } from '@heroicons/react/16/solid'
import {
  AvatarView,
  DropDown,
  DropDownButton,
  DropDownDivider,
  DropDownItem,
  DropDownLabel,
  DropDownMenu,
  NavBar,
  NavBarItem,
  NavBarSection,
  NavBarSpacer
} from '@hollowsoft/estopinha'
import { useTranslations } from 'next-intl'

type NavBarMenuProps = {
  user?: {
    name?: string
    image?: string
  }
  onSignOut?: () => void
} & ComponentProps<typeof NavBar>

export const NavBarMenu: FunctionComponent<NavBarMenuProps> = ({
  user,
  onSignOut,
  ...props
}: NavBarMenuProps) => {
  const t = useTranslations('NavBarMenu')

  return (
    <NavBar {...props}>
      <NavBarSpacer />
      <NavBarSection>
        {user && (
          <DropDown>
            <DropDownButton as={NavBarItem}>
              <AvatarView
                name={user.name}
                image={user.image}
              />
            </DropDownButton>
            <DropDownMenu
              class='min-w-64'
              anchor='bottom end'>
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
      </NavBarSection>
    </NavBar>
  )
}
