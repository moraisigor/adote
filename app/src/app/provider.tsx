'use client'

import type { FunctionComponent, ReactNode } from 'react'

import Link from 'next/link'

import { LinkProvider } from '@hollowsoft/estopinha'
import { QueryClientProvider } from '@tanstack/react-query'

import { query } from '@/http/query.client'

type ProviderProps = {
  children: ReactNode
}

export const Provider: FunctionComponent<ProviderProps> = ({ children }: ProviderProps) => {
  return (
    <QueryClientProvider client={query}>
      <LinkProvider component={Link}>{children}</LinkProvider>
    </QueryClientProvider>
  )
}
