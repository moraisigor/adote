// TODO: need review
import type { ComponentProps, ComponentType, FunctionComponent, SVGProps } from 'react'

import { useTranslations } from 'next-intl'

import { LocaleSelect } from '@/component/LocaleSelect'

import { cn } from '@/helper/style'

type FooterProps = {
  main: {
    url: string
    name: string
  }[]
  social: {
    url: string
    name: string
    icon: ComponentType<SVGProps<SVGSVGElement>>
  }[]
  message: string
} & ComponentProps<'footer'>

export const Footer: FunctionComponent<FooterProps> = ({
  main,
  social,
  message,
  class: style,
  ...props
}: FooterProps) => {
  const t = useTranslations('Footer')

  const styles = cn(['dark bg-cerulean-900', style])

  return (
    // the deep cerulean bar takes the dark tokens, so the locale field reads light on it in both modes
    <footer
      {...props}
      class={styles}>
      <div class='mx-auto max-w-7xl px-6 py-20 sm:py-24 lg:px-8'>
        <nav
          class='-mb-6 flex flex-wrap justify-center gap-x-12 gap-y-3 text-sm/6'
          aria-label={t('navigation')}>
          {main.map((e) => {
            const { url, name } = e

            return (
              <a
                class='text-white/75 hover:text-white'
                key={name}
                href={url}>
                {name}
              </a>
            )
          })}
        </nav>
        <div class='mt-16 flex justify-center gap-x-10'>
          {social.map((e) => {
            const { url, name, icon: Icon } = e

            return (
              <a
                class='text-white/75 hover:text-white'
                key={name}
                href={url}>
                <span class='sr-only'>{name}</span>
                <Icon
                  class='size-6'
                  aria-hidden='true'
                />
              </a>
            )
          })}
        </div>
        <p class='mt-10 text-center text-sm/6 text-white/75'>{message}</p>
        <div class='mx-auto mt-6 max-w-48'>
          <LocaleSelect />
        </div>
      </div>
    </footer>
  )
}
