// TODO: need review
'use client'

import { useState, type ComponentProps, type FunctionComponent } from 'react'

import {
  Alert,
  AlertAction,
  AlertDescription,
  AlertTitle,
  Button,
  SubHead,
  Text
} from '@hollowsoft/estopinha'
import { useTranslations } from 'next-intl'

import { useExpire } from '@/http/auth'
import { useRemoveUser } from '@/http/user'

import { useOrganizationStore } from '@/store/organization.store'

import { cn } from '@/helper/style'

type UserRemoveProps = ComponentProps<'section'>

export const UserRemove: FunctionComponent<UserRemoveProps> = ({
  class: style,
  ...props
}: UserRemoveProps) => {
  const t = useTranslations('UserRemove')

  const [open, setOpen] = useState(false)

  const { setCurrent } = useOrganizationStore()

  const { mutate: remove, isPending, isError, reset } = useRemoveUser()
  const { mutate: expire, isPending: isExpirePending } = useExpire()

  const pending = isPending || isExpirePending

  const onClose = () => {
    if (!pending) {
      reset()
      setOpen(false)
    }
  }

  // a full load drops every cached query of the deleted account
  const onRemove = () =>
    remove(undefined, {
      onSuccess: () =>
        expire(undefined, {
          onSettled: () => {
            setCurrent(undefined)
            window.location.replace('/')
          }
        })
    })

  return (
    <section
      {...props}
      class={cn(['mt-16 max-w-xl border-t border-border pt-6', style])}>
      <SubHead>{t('head')}</SubHead>
      <Text class='mt-1'>{t('description')}</Text>
      <Button
        out
        class='mt-6'
        onClick={() => setOpen(true)}>
        {t('remove')}
      </Button>
      <Alert
        open={open}
        onClose={onClose}>
        <AlertTitle>{t('alert.title')}</AlertTitle>
        <AlertDescription>{t('alert.description')}</AlertDescription>
        {isError && (
          <p
            role='alert'
            class='mt-4 text-base/6 text-red-600 sm:text-sm/6 dark:text-red-500'>
            {t('alert.error')}
          </p>
        )}
        <AlertAction>
          <Button
            plain
            disabled={pending}
            onClick={onClose}>
            {t('alert.cancel')}
          </Button>
          <Button
            disabled={pending}
            onClick={onRemove}>
            {pending ? t('alert.removing') : t('remove')}
          </Button>
        </AlertAction>
      </Alert>
    </section>
  )
}
