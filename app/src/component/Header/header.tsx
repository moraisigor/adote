// TODO: need review
import type { ComponentProps, FunctionComponent, ReactNode } from 'react'

import { useTranslations } from 'next-intl'

import { Menu } from './menu'

type HeaderProps = {
  option: {
    url: string
    name: string
    children: ReactNode
  }
} & ComponentProps<'header'>

export const Header: FunctionComponent<HeaderProps> = ({ option, ...props }: HeaderProps) => {
  const t = useTranslations('Header')

  const { url, name, children } = option

  return (
    // the deep cerulean bar takes the dark tokens, so the logo, avatar and focus ring read light on it in both modes
    <header
      {...props}
      class='dark bg-cerulean-900'>
      <nav
        class='mx-auto flex max-w-7xl items-center justify-between p-6 lg:px-8'
        aria-label={t('navigation')}>
        <a
          class='-m-1.5 p-1.5'
          href={url}>
          <span class='sr-only'>{name}</span>
          {children}
        </a>
        <Menu />
      </nav>
    </header>
  )
}
