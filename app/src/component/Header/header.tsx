// TODO: need review
import type { ComponentProps, FunctionComponent, ReactNode } from 'react'

import { Link, TouchTarget } from '@hollowsoft/estopinha'
import { useTranslations } from 'next-intl'

import { cn } from '@/helper/style'

import { Menu } from './menu'

type HeaderProps = {
  option: {
    url: string
    name: string
    children: ReactNode
  }
} & ComponentProps<'header'>

export const Header: FunctionComponent<HeaderProps> = ({ option, class: style, ...props }: HeaderProps) => {
  const t = useTranslations('Header')

  const { url, name, children } = option

  const styles = cn(['dark bg-cerulean-900', style])

  return (
    // the deep cerulean bar takes the dark tokens, so the logo, avatar and focus ring read light on it in both modes
    <header
      {...props}
      class={styles}>
      <nav
        class='mx-auto flex max-w-7xl items-center justify-between p-6 lg:px-8'
        aria-label={t('navigation')}>
        <Link
          class='relative -m-1.5 p-1.5'
          href={url}>
          <TouchTarget>
            <span class='sr-only'>{name}</span>
            {children}
          </TouchTarget>
        </Link>
        <Menu />
      </nav>
    </header>
  )
}
