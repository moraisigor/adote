// TODO: need review
'use client'

import { useState, type ComponentProps, type FunctionComponent } from 'react'

import { Button as ButtonComponent } from '@headlessui/react'
import { AdjustmentsHorizontalIcon, XMarkIcon } from '@heroicons/react/16/solid'
import { Button, Dialog, DialogAction, DialogBody, DialogHead, TouchTarget } from '@hollowsoft/estopinha'
import { useTranslations } from 'next-intl'

import { CitySelect } from '@/component/CitySelect'
import { ToggleGroup } from '@/component/ToggleGroup'

import { Age } from '@/type/age'
import { Gender } from '@/type/gender'
import { Kind } from '@/type/kind'
import type { Location } from '@/type/location'

import { cn } from '@/helper/style'

export type Filter = {
  location: Location[]
  kind?: Kind
  gender?: Gender
  age?: Age
}

type PostFilterProps = {
  value: Filter
  onChange: (value: Filter) => void
} & Omit<ComponentProps<'div'>, 'onChange'>

type ChipProps = {
  label: string
  onRemove: () => void
}

const styles = {
  root: 'flex flex-wrap items-center gap-3 lg:flex-nowrap',
  chip: cn([
    // base
    'inline-flex shrink-0 items-center gap-0.5 rounded-md py-1 pr-1 pl-2.5 sm:py-0.5',
    // text
    'text-sm/5 font-medium text-primary sm:text-xs/5',
    // fill
    'bg-text-primary/5 dark:bg-text-primary/10'
  ]),
  remove: cn([
    // base
    'relative grid size-6 place-items-center rounded-sm text-secondary sm:size-5',
    // hover
    'data-hover:bg-text-primary/5 data-hover:text-primary dark:data-hover:bg-text-primary/10',
    // focus
    'focus:not-data-focus:outline-hidden data-focus:outline-2 data-focus:outline-accent'
  ])
}

const name = <T extends string>(list: { value: T; label: string }[], value: T) =>
  list.find((e) => e.value === value)?.label ?? value

const Chip: FunctionComponent<ChipProps> = ({ label, onRemove }: ChipProps) => {
  const t = useTranslations('PostFilter')

  return (
    <li class={styles.chip}>
      {label}
      <ButtonComponent
        aria-label={t('remove', { label })}
        class={styles.remove}
        onClick={onRemove}>
        <TouchTarget>
          <XMarkIcon class='size-4 sm:size-3.5' />
        </TouchTarget>
      </ButtonComponent>
    </li>
  )
}

// the city search stays in the bar and applies at once; species, sex and age live in a dialog that applies on "Ver pets"
export const PostFilter: FunctionComponent<PostFilterProps> = ({
  value,
  onChange,
  class: style,
  ...props
}: PostFilterProps) => {
  const t = useTranslations('PostFilter')

  const KIND = [
    { value: Kind.CAT, label: t('kind.cat') },
    { value: Kind.DOG, label: t('kind.dog') }
  ]

  const GENDER = [
    { value: Gender.MALE, label: t('gender.male') },
    { value: Gender.FEMALE, label: t('gender.female') }
  ]

  const AGE = [
    { value: Age.PUPPY, label: t('age.puppy') },
    { value: Age.ADULT, label: t('age.adult') },
    { value: Age.SENIOR, label: t('age.senior') }
  ]

  const [open, setOpen] = useState(false)

  const [draft, setDraft] = useState<Pick<Filter, 'kind' | 'gender' | 'age'>>({})

  const count = [value.kind, value.gender, value.age].filter(Boolean).length

  // the dialog starts from what the feed shows, so closing without applying discards the draft
  const onOpen = () => {
    setDraft({ kind: value.kind, gender: value.gender, age: value.age })
    setOpen(true)
  }

  const onApply = () => {
    onChange({ ...value, ...draft })
    setOpen(false)
  }

  return (
    <div
      {...props}
      class={cn([styles.root, style])}>
      {/* full width on phones, so chosen cities keep their names; the button and its chips take the next row */}
      <div class='min-w-0 basis-full lg:max-w-xl lg:flex-1 lg:basis-auto'>
        <CitySelect
          large
          value={value.location}
          onChange={(location) => onChange({ ...value, location })}
        />
      </div>
      <Button
        out
        aria-haspopup='dialog'
        class='shrink-0 py-[calc(--spacing(3)-1px)] sm:py-[calc(--spacing(2.5)-1px)]'
        onClick={onOpen}>
        <AdjustmentsHorizontalIcon data-slot='icon' />
        {t('filter')}
        {count > 0 && (
          <span class='-my-0.5 grid min-w-5 place-items-center rounded-full bg-accent px-1.5 text-xs/5 font-semibold text-accent tabular-nums'>
            <span class='sr-only'>, </span>
            {count}
            <span class='sr-only'> {t('active', { count })}</span>
          </span>
        )}
      </Button>
      {count > 0 && (
        <ul
          aria-label={t('activeFilter')}
          class='flex flex-wrap gap-2'>
          {value.kind && (
            <Chip
              label={name(KIND, value.kind)}
              onRemove={() => onChange({ ...value, kind: undefined })}
            />
          )}
          {value.gender && (
            <Chip
              label={name(GENDER, value.gender)}
              onRemove={() => onChange({ ...value, gender: undefined })}
            />
          )}
          {value.age && (
            <Chip
              label={name(AGE, value.age)}
              onRemove={() => onChange({ ...value, age: undefined })}
            />
          )}
        </ul>
      )}
      <Dialog
        open={open}
        onClose={() => setOpen(false)}>
        <DialogHead>{t('filter')}</DialogHead>
        <DialogBody class='space-y-8'>
          <fieldset>
            <legend class='text-base/6 font-medium text-primary sm:text-sm/6'>{t('kind.label')}</legend>
            <div class='mt-3'>
              <ToggleGroup
                label={t('kind.label')}
                value={draft.kind}
                options={KIND}
                onChange={(kind) => setDraft((e) => ({ ...e, kind }))}
              />
            </div>
          </fieldset>
          <fieldset>
            <legend class='text-base/6 font-medium text-primary sm:text-sm/6'>{t('gender.label')}</legend>
            <div class='mt-3'>
              <ToggleGroup
                label={t('gender.label')}
                value={draft.gender}
                options={GENDER}
                onChange={(gender) => setDraft((e) => ({ ...e, gender }))}
              />
            </div>
          </fieldset>
          <fieldset>
            <legend class='text-base/6 font-medium text-primary sm:text-sm/6'>{t('age.label')}</legend>
            <p class='mt-1 text-base/6 text-secondary sm:text-sm/6'>{t('age.hint')}</p>
            <div class='mt-3'>
              <ToggleGroup
                label={t('age.label')}
                value={draft.age}
                options={AGE}
                onChange={(age) => setDraft((e) => ({ ...e, age }))}
              />
            </div>
          </fieldset>
        </DialogBody>
        <DialogAction>
          <Button
            plain
            disabled={!draft.kind && !draft.gender && !draft.age}
            onClick={() => setDraft({})}>
            {t('clear')}
          </Button>
          <Button onClick={onApply}>{t('apply')}</Button>
        </DialogAction>
      </Dialog>
    </div>
  )
}
