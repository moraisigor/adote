// TODO: need review
'use client'

import type { ReactNode } from 'react'

import { useTranslations } from 'next-intl'

import { Footer, Header } from '@/component'
import { Logo } from '@/component/Logo'

export default function Layout({ children }: { children: ReactNode }) {
  const t = useTranslations('SiteLayout')

  return (
    <div class='flex min-h-dvh flex-col'>
      <Header
        option={{
          url: '/',
          name: 'Adote',
          children: <Logo />
        }}
      />
      <main class='flex-1'>{children}</main>
      <Footer
        main={[{ url: '/contact', name: t('contact') }]}
        social={[]}
        message=''
      />
    </div>
  )
}
