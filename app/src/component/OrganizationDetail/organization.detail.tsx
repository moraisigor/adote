// TODO: need review
'use client'

import { Fragment, type ComponentProps, type FunctionComponent } from 'react'

import {
  AvatarView,
  DescriptionDetail,
  DescriptionList,
  DescriptionTerm,
  Head,
  Text
} from '@hollowsoft/estopinha'
import { useTranslations } from 'next-intl'

import type { OrganizationUser } from '@/type/organization.user'

import { cnpj } from '@/helper/document'
import { DIGITS, digits, national } from '@/helper/phone'
import { cn } from '@/helper/style'

type OrganizationDetailProps = {
  organization: OrganizationUser
} & ComponentProps<'div'>

// what a member sees: the same facts as the form, read only
export const OrganizationDetail: FunctionComponent<OrganizationDetailProps> = ({
  organization,
  class: style,
  ...props
}: OrganizationDetailProps) => {
  const t = useTranslations('OrganizationDetail')

  const { name, image, document, contact, location } = organization

  const value = [
    { term: t('city'), detail: location && `${location.city}, ${location.state}` },
    { term: 'CNPJ', detail: document && cnpj(document) },
    { term: 'WhatsApp', detail: contact?.phone && national(digits(contact.phone).slice(-DIGITS)) },
    { term: t('mail'), detail: contact?.mail },
    { term: t('social'), detail: contact?.social }
  ]

  return (
    <div
      {...props}
      class={cn(['max-w-xl', style])}>
      <div class='flex items-center gap-4 border-b border-border pb-6'>
        <AvatarView
          square
          name={name}
          image={image}
          class='size-14'
        />
        <div class='min-w-0'>
          <Head class='truncate'>{name}</Head>
          <Text>{t('member')}</Text>
        </div>
      </div>
      <DescriptionList class='mt-2'>
        {value.map(({ term, detail }) => (
          <Fragment key={term}>
            <DescriptionTerm>{term}</DescriptionTerm>
            <DescriptionDetail class={detail ? 'break-words' : 'text-secondary'}>
              {detail || t('empty')}
            </DescriptionDetail>
          </Fragment>
        ))}
      </DescriptionList>
    </div>
  )
}
