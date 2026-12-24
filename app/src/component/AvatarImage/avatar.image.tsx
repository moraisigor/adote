// TODO: need review
'use client'

import { useRef, useState, type ChangeEvent, type ComponentProps, type FunctionComponent } from 'react'

import { Button as ButtonComponent } from '@headlessui/react'
import { ArrowPathIcon } from '@heroicons/react/16/solid'
import { AvatarView, Button } from '@hollowsoft/estopinha'
import { useTranslations } from 'next-intl'

import { CropDialog } from '@/component/CropDialog'
import type { PostImageItem } from '@/component/PostImage'

import { cn } from '@/helper/style'

type AvatarImageProps = {
  name?: string
  square?: boolean
  item?: PostImageItem
  onPick: (blob: Blob) => void
  onRetry: () => void
} & ComponentProps<'div'>

// a round photo (a person) or a square logo (an organization) and one button to pick, frame and upload a new one
export const AvatarImage: FunctionComponent<AvatarImageProps> = ({
  name,
  square,
  item,
  onPick,
  onRetry,
  class: style,
  ...props
}: AvatarImageProps) => {
  const t = useTranslations('AvatarImage')

  const input = useRef<HTMLInputElement>(null)

  const [source, setSource] = useState<string>()

  const upload = item && !item.key && !item.error

  const noun = square ? 'logo' : 'photo'

  const onChange = (event: ChangeEvent<HTMLInputElement>) => {
    const [file] = event.target.files ?? []

    event.target.value = ''

    if (file) {
      setSource(URL.createObjectURL(file))
    }
  }

  const onClose = () => {
    if (source) {
      URL.revokeObjectURL(source)
    }

    setSource(undefined)
  }

  const styles = {
    root: cn(['flex items-center gap-4', style]),
    avatar: cn(['size-20', (upload || item?.error) && 'opacity-50']),
    retry: cn([
      // base
      'absolute inset-0 grid place-items-center bg-black/50',
      square ? 'rounded-[20%]' : 'rounded-full',
      // focus
      'focus:not-data-focus:outline-hidden data-focus:outline-2 data-focus:outline-offset-2 data-focus:outline-accent'
    ])
  }

  return (
    <div
      {...props}
      class={styles.root}>
      <span class='relative'>
        <AvatarView
          square={square}
          name={name}
          image={item?.url}
          class={styles.avatar}
        />
        {upload && (
          <span
            role='status'
            class='absolute inset-0 grid place-items-center'>
            <span class='rounded-full bg-black/60 p-1.5'>
              <svg
                viewBox='0 0 24 24'
                fill='none'
                aria-hidden='true'
                class='size-5 text-white motion-safe:animate-spin'>
                <circle
                  cx='12'
                  cy='12'
                  r='9'
                  stroke='currentColor'
                  strokeOpacity='0.3'
                  strokeWidth='3'
                />
                <path
                  d='M21 12a9 9 0 0 0-9-9'
                  stroke='currentColor'
                  strokeWidth='3'
                  strokeLinecap='round'
                />
              </svg>
            </span>
            <span class='sr-only'>{t(`${noun}.uploading`)}</span>
          </span>
        )}
        {item?.error && (
          <ButtonComponent
            aria-label={t(`${noun}.retry`)}
            class={styles.retry}
            onClick={onRetry}>
            <ArrowPathIcon class='size-5 fill-white' />
          </ButtonComponent>
        )}
      </span>
      <Button
        out
        disabled={upload}
        onClick={() => input.current?.click()}>
        {item ? t(`${noun}.change`) : t(`${noun}.add`)}
      </Button>
      <input
        ref={input}
        type='file'
        accept='image/*'
        tabIndex={-1}
        aria-hidden='true'
        class='sr-only'
        onChange={onChange}
      />
      <CropDialog
        round={!square}
        square={square}
        source={source}
        onClose={onClose}
        onCrop={(blob) => {
          onPick(blob)
          onClose()
        }}
      />
    </div>
  )
}
