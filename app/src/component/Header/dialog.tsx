// TODO: need review

import type { FunctionComponent, ReactNode } from 'react'

import { Dialog as DialogComponent, DialogPanel } from '@headlessui/react'
import { XMarkIcon } from '@heroicons/react/24/outline'
import { Link } from '@hollowsoft/estopinha'
import { useTranslations } from 'next-intl'

type DialogProps = {
  open: boolean
  option: {
    url: string
    name: string
    children: ReactNode
  }
  navigation?: {
    key: string
    name: string
  }[]
  setOpen: (open: boolean) => void
  onNavigation?: (key: string) => void
}

export const Dialog: FunctionComponent<DialogProps> = ({
  open,
  option: { url, name, children },
  navigation,
  setOpen,
  onNavigation
}: DialogProps) => {
  const t = useTranslations('Header')

  return (
    <DialogComponent
      open={open}
      onClose={setOpen}>
      <div class='fixed inset-0 z-50' />
      <DialogPanel class='fixed inset-y-0 right-0 z-50 w-full overflow-y-auto bg-primary p-6 sm:max-w-sm sm:ring-1 sm:ring-border'>
        <div class='flex items-center justify-between'>
          <Link
            class='-m-1.5 p-1.5'
            href={url}>
            <span class='sr-only'>{name}</span>
            {children}
          </Link>
          <button
            class='-m-2.5 rounded-md p-2.5 text-secondary'
            type='button'
            onClick={() => setOpen(false)}>
            <span class='sr-only'>{t('closeMenu')}</span>
            <XMarkIcon
              class='size-6'
              aria-hidden='true'
            />
          </button>
        </div>
        <div class='mt-6 flow-root'>
          <div class='-my-6 divide-y divide-border'>
            <div class='space-y-2 py-6'>
              {navigation?.map((e) => {
                const { key, name } = e

                return (
                  <span
                    class='-mx-3 block rounded-lg px-3 py-2 text-base/7 font-semibold text-primary hover:bg-secondary'
                    key={key}
                    onClick={() => onNavigation?.(key)}>
                    {name}
                  </span>
                )
              })}
            </div>
          </div>
        </div>
      </DialogPanel>
    </DialogComponent>
  )
}
