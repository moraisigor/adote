// TODO: need review
'use client'

import { useState, type FunctionComponent } from 'react'

import {
  Alert,
  AlertAction,
  AlertDescription,
  AlertTitle,
  Button,
  SubHead,
  Text
} from '@hollowsoft/estopinha'
import { useRouter } from 'next/navigation'
import { useTranslations } from 'next-intl'

import type { Organization } from '@/type/organization'

import { useRemoveOrganization } from '@/http/organization'

import { useOrganizationStore } from '@/store/organization.store'

type OrganizationRemoveProps = {
  organization: Organization
}

export const OrganizationRemove: FunctionComponent<OrganizationRemoveProps> = ({
  organization
}: OrganizationRemoveProps) => {
  const t = useTranslations('OrganizationRemove')

  const { id, name } = organization

  const router = useRouter()

  const [open, setOpen] = useState(false)

  const { setCurrent } = useOrganizationStore()

  const { mutate: remove, isPending, isError, reset } = useRemoveOrganization()

  const onClose = () => {
    if (!isPending) {
      reset()
      setOpen(false)
    }
  }

  // the organization is gone, so the user goes back to acting as themselves
  const onRemove = () =>
    remove(id, {
      onSuccess: () => {
        setCurrent(undefined)
        router.replace('/app/home')
      }
    })

  return (
    <section class='mt-16 max-w-xl border-t border-border pt-6'>
      <SubHead>{t('title')}</SubHead>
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
        <AlertTitle>{t('alertTitle', { name })}</AlertTitle>
        <AlertDescription>{t('alertDescription')}</AlertDescription>
        {isError && (
          <p
            role='alert'
            class='mt-4 text-base/6 text-red-600 sm:text-sm/6 dark:text-red-500'>
            {t('error')}
          </p>
        )}
        <AlertAction>
          <Button
            plain
            disabled={isPending}
            onClick={onClose}>
            {t('cancel')}
          </Button>
          <Button
            disabled={isPending}
            onClick={onRemove}>
            {isPending ? t('removing') : t('remove')}
          </Button>
        </AlertAction>
      </Alert>
    </section>
  )
}
