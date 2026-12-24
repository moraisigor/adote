// TODO: need review
'use client'

import { useState, type FormEvent } from 'react'

import { useRouter } from 'next/navigation'

import { Button as ButtonComponent } from '@headlessui/react'
import {
  Button,
  ComboBox,
  ComboBoxLabel,
  ComboBoxOption,
  FormElement,
  FormError,
  FormGroup,
  FormLabel,
  FormLegend,
  FormSet,
  Head,
  Input,
  Text,
  TouchTarget
} from '@hollowsoft/estopinha'
import { useTranslations } from 'next-intl'

import { ChoiceGroup } from '@/component/ChoiceGroup'
import { PetAge, type PetAgeValue } from '@/component/PetAge'
import { PostImage, useUpload } from '@/component/PostImage'

import type { Breed } from '@/type/breed'
import { Gender } from '@/type/gender'
import { ImageKind } from '@/type/image'
import { Kind } from '@/type/kind'
import { Size } from '@/type/size'

import { useListBreed } from '@/http/breed'
import { useCreatePet } from '@/http/pet'

import { useOrganizationStore } from '@/store/organization.store'

import { usePetLabel } from '@/helper/pet'
import { cn } from '@/helper/style'

const KIND = [Kind.CAT, Kind.DOG]

const SIZE = [Size.SMALL, Size.MEDIUM, Size.LARGE]

const GENDER = [Gender.MALE, Gender.FEMALE]

const MIN = 2

const MAX = 20

export default function Page() {
  const t = useTranslations('PetCreatePage')

  const label = usePetLabel()

  const router = useRouter()

  const { current: organization } = useOrganizationStore()

  const [kind, setKind] = useState<Kind>()
  const [name, setName] = useState('')
  const [breed, setBreed] = useState<Breed | null>(null)
  const [size, setSize] = useState<Size>()
  const [gender, setGender] = useState<Gender>()
  const [age, setAge] = useState<PetAgeValue>()

  const [submit, setSubmit] = useState(false)

  const photo = useUpload(ImageKind.PET)

  const [cover] = photo.items

  const {
    data: list = [],
    isPending: isBreedPending,
    isError: isBreedError,
    refetch
  } = useListBreed(kind ?? Kind.CAT, !!kind)

  const { mutate: create, isPending, isError } = useCreatePet()

  const loading = !!kind && isBreedPending

  const option = kind ? list : []

  const value = breed ?? option[0] ?? null

  const error = {
    image: !cover,
    kind: !kind,
    name: name.trim().length < MIN,
    size: !size,
    gender: !gender,
    age: !age,
    breed: !!kind && !value
  }

  const onKindChange = (value: Kind) => {
    setKind(value)
    setBreed(null)
  }

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    setSubmit(true)

    if (!kind || !size || !gender || !age || !value || error.name || !cover?.key) {
      return
    }

    create(
      { name: name.trim(), image: cover.key, kind, size, gender, ...age, breed: value.id, organization },
      { onSuccess: ({ id }) => router.push(`/app/pet/detail?id=${id}&created`) }
    )
  }

  return (
    <form
      noValidate
      class='max-w-xl'
      onSubmit={onSubmit}>
      <div class='border-b border-border pb-6'>
        <Head>{t('title')}</Head>
        <Text class='mt-1'>{t('description')}</Text>
      </div>
      <FormSet class='mt-8'>
        <FormLegend>{t('photo.label')}</FormLegend>
        <div class='mt-3'>
          <PostImage
            items={photo.items}
            max={1}
            invalid={submit && (error.image || photo.failed)}
            onAdd={photo.add}
            onRemove={photo.remove}
            onRetry={photo.retry}
            onSort={photo.sort}
          />
        </div>
        {/* FormError only works inside a FormElement, and this group is a fieldset */}
        {submit && (error.image || photo.failed) && (
          <p
            role='alert'
            class='mt-3 text-base/6 text-red-600 sm:text-sm/6 dark:text-red-500'>
            {error.image ? t('photo.required') : t('photo.failed')}
          </p>
        )}
      </FormSet>
      <FormSet class='mt-8'>
        <FormGroup>
          <FormElement>
            <FormLabel>{t('kind.label')}</FormLabel>
            <ChoiceGroup
              value={kind}
              options={KIND.map((value) => ({ value, label: label.kind(value) }))}
              invalid={submit && error.kind}
              onChange={onKindChange}
            />
            {submit && error.kind && <FormError>{t('kind.required')}</FormError>}
          </FormElement>
          <FormElement>
            <FormLabel>{t('name.label')}</FormLabel>
            <Input
              name='name'
              autoComplete='off'
              maxLength={MAX}
              value={name}
              invalid={submit && error.name}
              onChange={(e) => setName(e.target.value)}
            />
            {submit && error.name && <FormError>{t('name.length', { min: MIN, max: MAX })}</FormError>}
          </FormElement>
          <FormElement disabled={!kind || loading}>
            <FormLabel>{t('breed.label')}</FormLabel>
            <ComboBox<Breed | null>
              hint={!kind ? t('breed.hintKind') : loading ? t('breed.hintLoading') : t('breed.hint')}
              options={option}
              value={kind ? value : null}
              display={(e) => e?.name ?? null}
              onChange={setBreed}>
              {(e) => (
                <ComboBoxOption value={e}>
                  <ComboBoxLabel>{e?.name}</ComboBoxLabel>
                </ComboBoxOption>
              )}
            </ComboBox>
            {isBreedError ? (
              <FormError>
                {t('breed.loadError')}{' '}
                <ButtonComponent
                  class={cn([
                    // base
                    'relative rounded-sm font-medium underline underline-offset-2',
                    // focus
                    'focus:not-data-focus:outline-hidden data-focus:outline-2 data-focus:outline-offset-2 data-focus:outline-accent'
                  ])}
                  onClick={() => refetch()}>
                  <TouchTarget>{t('breed.retry')}</TouchTarget>
                </ButtonComponent>
              </FormError>
            ) : (
              submit && !loading && error.breed && <FormError>{t('breed.required')}</FormError>
            )}
          </FormElement>
          <FormElement>
            <FormLabel>{t('size.label')}</FormLabel>
            <ChoiceGroup
              value={size}
              options={SIZE.map((value) => ({ value, label: label.size(value) }))}
              invalid={submit && error.size}
              onChange={setSize}
            />
            {submit && error.size && <FormError>{t('size.required')}</FormError>}
          </FormElement>
          <FormElement>
            <FormLabel>{t('gender.label')}</FormLabel>
            <ChoiceGroup
              value={gender}
              options={GENDER.map((value) => ({ value, label: label.gender(value) }))}
              invalid={submit && error.gender}
              onChange={setGender}
            />
            {submit && error.gender && <FormError>{t('gender.required')}</FormError>}
          </FormElement>
          <PetAge
            submit={submit}
            onChange={setAge}
          />
        </FormGroup>
      </FormSet>
      <div class='mt-10 flex flex-col gap-4 border-t border-border pt-6 sm:flex-row-reverse sm:items-center'>
        <Button
          type='submit'
          disabled={isPending || photo.uploading}>
          {isPending ? t('submit.busy') : photo.uploading ? t('submit.uploading') : t('submit.idle')}
        </Button>
        {isError && (
          <p
            role='alert'
            class='text-base/6 text-red-600 sm:mr-auto sm:text-sm/6 dark:text-red-500'>
            {t('submit.error')}
          </p>
        )}
      </div>
    </form>
  )
}
