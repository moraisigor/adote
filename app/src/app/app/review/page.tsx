// TODO: need review
'use client'

import { useState, type FunctionComponent } from 'react'

import {
  Alert,
  AlertAction,
  AlertDescription,
  AlertTitle,
  Button,
  Dialog,
  DialogAction,
  DialogBody,
  DialogDescription,
  DialogHead,
  FormDescription,
  FormElement,
  FormError,
  FormLabel,
  Head,
  Text,
  TextArea
} from '@hollowsoft/estopinha'
import { useLocale, useTranslations } from 'next-intl'

import type { ReviewOrganization } from '@/type/organization.review'
import { OrganizationState } from '@/type/organization.state'
import { Role } from '@/type/role'

import {
  useAmountReviewOrganization,
  useListReviewOrganizationPage,
  useSaveOrganizationState
} from '@/http/organization'
import { useGetCurrentUser } from '@/http/user'

import { ago } from '@/helper/date'
import { cnpj } from '@/helper/document'
import { national } from '@/helper/phone'

const AMOUNT = 20

const MIN = 10

const MAX = 300

const Skeleton: FunctionComponent = () => (
  <li
    aria-hidden='true'
    class='py-5'>
    <div class='h-4 w-1/3 rounded-sm bg-secondary motion-safe:animate-pulse' />
    <div class='mt-2.5 h-3.5 w-1/2 rounded-sm bg-secondary' />
    <div class='mt-2 h-3.5 w-2/5 rounded-sm bg-secondary' />
  </li>
)

// the last organization shown, so the text stays while the alert or dialog closes
const useLast = (organization?: ReviewOrganization) => {
  const [last, setLast] = useState(organization)

  if (organization && organization !== last) {
    setLast(organization)
  }

  return organization ?? last
}

type ActionProps = {
  organization?: ReviewOrganization
  onClose: () => void
}

// approving lets the organization publish pets right away, so it asks once
const Approve = ({ organization, onClose }: ActionProps) => {
  const t = useTranslations('ReviewPage.approve')

  const shown = useLast(organization)

  const { mutate: save, isPending, isError, reset } = useSaveOrganizationState()

  const close = () => {
    if (isPending) {
      return
    }

    reset()
    onClose()
  }

  const onApprove = () => {
    if (!organization) {
      return
    }

    save(
      { id: organization.id, organization: { state: OrganizationState.APPROVE } },
      {
        onSuccess: () => {
          reset()
          onClose()
        }
      }
    )
  }

  return (
    <Alert
      open={Boolean(organization)}
      onClose={close}>
      <AlertTitle>{t('title', { name: shown?.name ?? '' })}</AlertTitle>
      <AlertDescription>{t('description')}</AlertDescription>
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
          onClick={close}>
          {t('cancel')}
        </Button>
        <Button
          disabled={isPending}
          onClick={onApprove}>
          {isPending ? t('busy') : t('confirm')}
        </Button>
      </AlertAction>
    </Alert>
  )
}

// the reason goes to the organization's members, in their menu
const Reject = ({ organization, onClose }: ActionProps) => {
  const t = useTranslations('ReviewPage.reject')

  const shown = useLast(organization)

  const [reason, setReason] = useState('')

  const [submit, setSubmit] = useState(false)

  const { mutate: save, isPending, isError, reset } = useSaveOrganizationState()

  const invalid = reason.trim().length < MIN

  const close = () => {
    if (isPending) {
      return
    }

    setReason('')
    setSubmit(false)
    reset()
    onClose()
  }

  const onReject = () => {
    setSubmit(true)

    if (!organization || invalid) {
      return
    }

    save(
      {
        id: organization.id,
        organization: { state: OrganizationState.DENY, reason: reason.trim() }
      },
      {
        onSuccess: () => {
          setReason('')
          setSubmit(false)
          reset()
          onClose()
        }
      }
    )
  }

  return (
    <Dialog
      open={Boolean(organization)}
      onClose={close}>
      <DialogHead>{t('title', { name: shown?.name ?? '' })}</DialogHead>
      <DialogDescription>{t('description')}</DialogDescription>
      <DialogBody>
        <FormElement>
          <FormLabel>{t('label')}</FormLabel>
          <FormDescription>{t('hint')}</FormDescription>
          <TextArea
            name='reason'
            rows={4}
            maxLength={MAX}
            autoFocus
            value={reason}
            invalid={submit && invalid}
            onChange={(e) => setReason(e.target.value)}
          />
          {submit && invalid && <FormError>{t('invalid', { min: MIN, max: MAX })}</FormError>}
        </FormElement>
        {isError && (
          <p
            role='alert'
            class='mt-6 text-base/6 text-red-600 sm:text-sm/6 dark:text-red-500'>
            {t('error')}
          </p>
        )}
      </DialogBody>
      <DialogAction>
        <Button
          plain
          disabled={isPending}
          onClick={close}>
          {t('cancel')}
        </Button>
        <Button
          disabled={isPending}
          onClick={onReject}>
          {isPending ? t('busy') : t('confirm')}
        </Button>
      </DialogAction>
    </Dialog>
  )
}

// platform manager: organizations waiting for review, oldest first, to approve or reject with a reason
export default function Page() {
  const t = useTranslations('ReviewPage')

  const locale = useLocale()

  const { data: user } = useGetCurrentUser()

  const manager = user?.role === Role.MANAGER

  const { data: amount } = useAmountReviewOrganization(manager)

  const { data, isPending, isError, refetch, hasNextPage, isFetchingNextPage, fetchNextPage } =
    useListReviewOrganizationPage({ amount: AMOUNT }, manager)

  const [approve, setApprove] = useState<ReviewOrganization>()
  const [reject, setReject] = useState<ReviewOrganization>()

  const list = data?.pages.flat() ?? []

  if (user && !manager) {
    return (
      <div class='max-w-3xl'>
        <div class='border-b border-border pb-6'>
          <Head>{t('title')}</Head>
        </div>
        <Text class='py-16'>{t('denied')}</Text>
      </div>
    )
  }

  return (
    <div class='max-w-3xl'>
      <div class='flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-border pb-6'>
        <div>
          <Head>{t('title')}</Head>
          <Text class='mt-1'>{t('description')}</Text>
        </div>
        {amount !== undefined && amount > 0 && (
          <Text class='tabular-nums'>{t('count', { count: amount })}</Text>
        )}
      </div>
      {isError && !list.length ? (
        <div class='py-16'>
          <Text>{t('error')}</Text>
          <Button
            out
            class='mt-4'
            onClick={() => refetch()}>
            {t('retry')}
          </Button>
        </div>
      ) : !isPending && !list.length ? (
        <div class='py-16'>
          <Text>{t('empty')}</Text>
        </div>
      ) : (
        <ul
          class='divide-y divide-border'
          aria-busy={isPending || isFetchingNextPage}>
          {list.map((e) => (
            <li
              key={e.id}
              class='flex flex-col gap-4 py-5 sm:flex-row sm:items-start sm:justify-between sm:gap-6'>
              <div class='min-w-0'>
                <p class='text-base/6 font-medium break-words text-primary sm:text-sm/6'>{e.name}</p>
                <dl class='mt-1 grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 text-base/6 sm:text-sm/6'>
                  <dt class='text-secondary'>{t('key')}</dt>
                  <dd class='break-words text-primary'>{e.key}</dd>
                  <dt class='text-secondary'>{t('document')}</dt>
                  <dd class='text-primary tabular-nums'>{cnpj(e.document)}</dd>
                  {e.user && (
                    <>
                      <dt class='text-secondary'>{t('user')}</dt>
                      <dd class='text-primary'>
                        {e.user.name && <>{e.user.name} · </>}
                        <a
                          href={`tel:${e.user.phone}`}
                          class='rounded-sm font-medium whitespace-nowrap tabular-nums underline decoration-text-primary/20 underline-offset-2 hover:decoration-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent'>
                          {national(e.user.phone.slice(3))}
                        </a>
                      </dd>
                    </>
                  )}
                </dl>
                <p class='mt-1 text-sm/5 text-secondary'>
                  <time dateTime={e.create}>{ago(e.create, locale)}</time>
                </p>
              </div>
              <div class='flex shrink-0 gap-3 *:flex-1 sm:*:flex-none'>
                <Button
                  out
                  onClick={() => setReject(e)}>
                  {t('reject.open')}
                </Button>
                <Button onClick={() => setApprove(e)}>{t('approve.open')}</Button>
              </div>
            </li>
          ))}
          {(isPending || isFetchingNextPage) && Array.from({ length: 3 }, (_, i) => <Skeleton key={i} />)}
        </ul>
      )}
      {hasNextPage && (
        <div class='border-t border-border pt-6'>
          <Button
            out
            disabled={isFetchingNextPage}
            onClick={() => fetchNextPage()}>
            {t('more')}
          </Button>
        </div>
      )}
      <Approve
        organization={approve}
        onClose={() => setApprove(undefined)}
      />
      <Reject
        organization={reject}
        onClose={() => setReject(undefined)}
      />
    </div>
  )
}
