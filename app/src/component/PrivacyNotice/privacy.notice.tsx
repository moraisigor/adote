// TODO: need review

import type { ComponentProps, FunctionComponent, ReactNode } from 'react'

import { useTranslations } from 'next-intl'

type PrivacyNoticeProps = {
  label?: {
    accept: string
    reject: string
  }
  content: ReactNode
  onReject?: () => void
  onAccept?: () => void
} & ComponentProps<'div'>

export const PrivacyNotice: FunctionComponent<PrivacyNoticeProps> = ({
  label,
  content,
  onReject,
  onAccept,
  ...props
}: PrivacyNoticeProps) => {
  const t = useTranslations('PrivacyNotice')

  const { accept, reject } = label ?? { accept: t('accept'), reject: t('reject') }

  return (
    <div
      {...props}
      class='fixed inset-x-0 bottom-0 flex flex-col justify-between gap-x-8 gap-y-4 border-t border-border bg-primary p-6 shadow-lg md:flex-row md:items-center lg:px-8 dark:shadow-none'>
      <p class='max-w-4xl text-sm/6 text-primary'>{content}</p>
      <div class='flex flex-none items-center gap-x-5'>
        <button
          type='button'
          class='rounded-md bg-accent px-3 py-2 text-sm font-semibold text-accent shadow-xs hover:bg-accent/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent'
          onClick={onAccept}>
          {accept}
        </button>
        <button
          type='button'
          class='text-sm/6 font-semibold text-primary hover:text-secondary'
          onClick={onReject}>
          {reject}
        </button>
      </div>
    </div>
  )
}
