// TODO: need review

import type { ComponentProps, FunctionComponent, ReactNode } from 'react'

import { useTranslations } from 'next-intl'

import { cn } from '@/helper/style'

type PrivacyNoticeAlertProps = {
  label?: {
    accept: string
    reject: string
  }
  content: ReactNode
  onReject?: () => void
  onAccept?: () => void
} & ComponentProps<'div'>

export const PrivacyNoticeAlert: FunctionComponent<PrivacyNoticeAlertProps> = ({
  label,
  content,
  onReject,
  onAccept,
  class: style,
  ...props
}: PrivacyNoticeAlertProps) => {
  const t = useTranslations('PrivacyNotice')

  const { accept, reject } = label ?? { accept: t('accept'), reject: t('reject') }

  const styles = cn(['pointer-events-none fixed inset-x-0 bottom-0 px-6 pb-6', style])

  return (
    <div
      {...props}
      class={styles}>
      <div class='pointer-events-auto mx-auto max-w-xl rounded-xl bg-primary p-6 shadow-lg outline-1 outline-border dark:shadow-none dark:-outline-offset-1'>
        <p class='text-sm/6 text-primary'>{content}</p>
        <div class='mt-4 flex items-center gap-x-5'>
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
    </div>
  )
}
