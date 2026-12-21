// TODO: need review
'use client'

import type { FunctionComponent } from 'react'

import {
  Button,
  Head,
  SubHead,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Text,
  TextLink
} from '@hollowsoft/estopinha'
import { useTranslations } from 'next-intl'

import { PostCard } from '@/component/PostCard'

import { useListAdopter } from '@/http/adopter'
import { useListPostUser } from '@/http/user'

import { useOrganizationStore } from '@/store/organization.store'

import { national } from '@/helper/phone'

const AMOUNT = 4

type SectionProps = {
  organization?: string
}

const AdopterSection: FunctionComponent<SectionProps> = ({ organization }: SectionProps) => {
  const t = useTranslations('HomePage.adopter')

  const { data, isPending, isError } = useListAdopter({ page: 1, amount: AMOUNT, organization })

  return (
    <section>
      <div class='flex items-baseline justify-between gap-4'>
        <SubHead>{t('title')}</SubHead>
        {data && data.length > 0 && (
          <TextLink
            href='/app/adopter'
            class='text-sm/6'>
            {t('all')}
          </TextLink>
        )}
      </div>
      {isError ? (
        <Text class='mt-4'>{t('error')}</Text>
      ) : isPending ? (
        <Text class='mt-4'>{t('loading')}</Text>
      ) : !data.length ? (
        <Text class='mt-4'>{t('empty')}</Text>
      ) : (
        <Table class='mt-4'>
          <TableHead>
            <TableRow>
              <TableHeader>{t('name')}</TableHeader>
              <TableHeader>{t('phone')}</TableHeader>
              <TableHeader>{t('pet')}</TableHeader>
            </TableRow>
          </TableHead>
          <TableBody>
            {data.map((e) => (
              <TableRow key={e.id}>
                <TableCell class='font-medium'>{e.name}</TableCell>
                <TableCell>
                  <TextLink href={`tel:${e.phone}`}>{national(e.phone.slice(3))}</TextLink>
                </TableCell>
                <TableCell>{e.pet.name}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </section>
  )
}

const PostSection: FunctionComponent<SectionProps> = ({ organization }: SectionProps) => {
  const t = useTranslations('HomePage.post')

  const { data, isPending, isError } = useListPostUser({ page: 1, amount: AMOUNT, organization })

  return (
    <section>
      <SubHead>{t('title')}</SubHead>
      {isError ? (
        <Text class='mt-4'>{t('error')}</Text>
      ) : isPending ? (
        <Text class='mt-4'>{t('loading')}</Text>
      ) : !data.length ? (
        <Text class='mt-4'>{t('empty')}</Text>
      ) : (
        <ul class='mt-4 grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-x-5 xl:grid-cols-4'>
          {data.map((e) => (
            <li key={e.id}>
              <PostCard post={e} />
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default function Page() {
  const t = useTranslations('HomePage')

  const { current: organization } = useOrganizationStore()

  return (
    <div class='space-y-10'>
      <div class='flex flex-wrap items-end justify-between gap-4'>
        <Head>{t('title')}</Head>
        <div class='flex gap-3'>
          <Button
            out
            href='/app/pet/create'>
            {t('petCreate')}
          </Button>
          <Button href='/app/pet'>{t('postCreate')}</Button>
        </div>
      </div>
      <AdopterSection organization={organization} />
      <PostSection organization={organization} />
    </div>
  )
}
