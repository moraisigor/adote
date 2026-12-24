// TODO: need review
import './style.css'

import type { ReactNode } from 'react'

import Script from 'next/script'

import { NextIntlClientProvider } from 'next-intl'
import { getLocale } from 'next-intl/server'

import { Font } from './font'
import { Provider } from './provider'

const THEME = `
  const media = matchMedia('(prefers-color-scheme: dark)')
  const apply = () => document.documentElement.classList.toggle('dark', media.matches)
  apply()
  media.addEventListener('change', apply)
`

export default async function Layout({ children }: { children: ReactNode }) {
  const locale = await getLocale()

  return (
    <html
      lang={locale}
      class={`bg-primary scheme-light dark:scheme-dark ${Font.className}`}
      suppressHydrationWarning>
      <head>
        <Script
          id='theme'
          strategy='beforeInteractive'>
          {THEME}
        </Script>
      </head>
      <body class='min-h-dvh'>
        <NextIntlClientProvider>
          <Provider>{children}</Provider>
        </NextIntlClientProvider>
      </body>
    </html>
  )
}
