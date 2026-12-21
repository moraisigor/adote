// TODO: need review
'use client'

import type { FunctionComponent } from 'react'

import { Alert, AlertAction, AlertDescription, AlertTitle, Button } from '@hollowsoft/estopinha'
import { useLocale, useTranslations } from 'next-intl'

import type { Organization } from '@/type/organization'
import { OrganizationState } from '@/type/organization.state'

import { useRemoveOrganization } from '@/http/organization'

type OrganizationNoticeProps = {
  open: boolean
  organization?: Organization
  onClose: () => void
}

// shown instead of switching to an organization that isn't active yet; removing it frees the name, key and cnpj
export const OrganizationNotice: FunctionComponent<OrganizationNoticeProps> = ({
  open,
  organization,
  onClose
}: OrganizationNoticeProps) => {
  const t = useTranslations('OrganizationNotice')

  const locale = useLocale()

  const { mutate: remove, isPending, isError, reset } = useRemoveOrganization()

  const close = () => {
    if (isPending) {
      return
    }

    reset()
    onClose()
  }

  const onRemove = () => {
    if (!organization) {
      return
    }

    remove(organization.id, {
      onSuccess: () => {
        reset()
        onClose()
      }
    })
  }

  const rejected = organization?.state === OrganizationState.REJECTED

  const date = organization
    ? new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'long' }).format(new Date(organization.create))
    : ''

  return (
    <Alert
      open={open}
      onClose={close}>
      {organization &&
        (rejected ? (
          <>
            <AlertTitle>{t('rejected.title', { name: organization.name })}</AlertTitle>
            <AlertDescription>{t('rejected.description')}</AlertDescription>
            {organization.reason && (
              <blockquote class='mt-4 rounded-lg bg-text-primary/5 px-4 py-3 text-base/6 text-primary sm:text-sm/6 dark:bg-text-primary/10'>
                {organization.reason}
              </blockquote>
            )}
          </>
        ) : (
          <>
            <AlertTitle>{t('review.title', { name: organization.name })}</AlertTitle>
            <AlertDescription>{t('review.description', { date })}</AlertDescription>
          </>
        ))}
      {isError && (
        <p
          role='alert'
          class='mt-4 text-base/6 text-red-600 sm:text-sm/6 dark:text-red-500'>
          {t('error')}
        </p>
      )}
      <AlertAction>
        {rejected ? (
          <>
            <Button
              plain
              disabled={isPending}
              onClick={close}>
              {t('close')}
            </Button>
            <Button
              disabled={isPending}
              onClick={onRemove}>
              {isPending ? t('removing') : t('rejected.remove')}
            </Button>
          </>
        ) : (
          <>
            <Button
              plain
              disabled={isPending}
              onClick={onRemove}>
              {isPending ? t('removing') : t('review.cancel')}
            </Button>
            <Button
              disabled={isPending}
              onClick={close}>
              {t('review.close')}
            </Button>
          </>
        )}
      </AlertAction>
    </Alert>
  )
}
