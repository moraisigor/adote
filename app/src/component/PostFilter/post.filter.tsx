// TODO: need review
'use client'

import { useState, type FunctionComponent } from 'react'

import { AdjustmentsHorizontalIcon, XMarkIcon } from '@heroicons/react/16/solid'
import { Button, Dialog, DialogAction, DialogBody, DialogHead, TouchTarget } from '@hollowsoft/estopinha'
import { useTranslations } from 'next-intl'

import { CitySelect } from '@/component/CitySelect'
import { ToggleGroup } from '@/component/ToggleGroup'

import { Gender } from '@/type/gender'
import { Kind } from '@/type/kind'
import type { Location } from '@/type/location'

export type Filter = {
  location: Location[]
  kind?: Kind
  gender?: Gender
}

type PostFilterProps = {
  value: Filter
  onChange: (value: Filter) => void
}

const name = <T extends string>(list: { value: T; label: string }[], value: T) =>
  list.find((e) => e.value === value)?.label ?? value

const Chip = ({ label, onRemove }: { label: string; onRemove: () => void }) => {
  const t = useTranslations('PostFilter')

  return (
    <li class='inline-flex shrink-0 items-center gap-0.5 rounded-md bg-text-primary/5 py-1 pr-1 pl-2.5 text-sm/5 font-medium text-primary sm:py-0.5 sm:text-xs/5 dark:bg-text-primary/10'>
      {label}
      <button
        type='button'
        aria-label={t('remove', { label })}
        class='relative grid size-6 place-items-center rounded-sm text-secondary hover:bg-text-primary/5 hover:text-primary focus-visible:outline-2 focus-visible:outline-accent sm:size-5 dark:hover:bg-text-primary/10'
        onClick={onRemove}>
        <TouchTarget>
          <XMarkIcon class='size-4 sm:size-3.5' />
        </TouchTarget>
      </button>
    </li>
  )
}

// the city search stays in the bar and applies at once; species and sex live in a dialog that applies on "Ver pets"
export const PostFilter: FunctionComponent<PostFilterProps> = ({ value, onChange }: PostFilterProps) => {
  const t = useTranslations('PostFilter')

  const KIND = [
    { value: Kind.CAT, label: t('kind.cat') },
    { value: Kind.DOG, label: t('kind.dog') }
  ]

  const GENDER = [
    { value: Gender.MALE, label: t('gender.male') },
    { value: Gender.FEMALE, label: t('gender.female') }
  ]

  const [open, setOpen] = useState(false)

  const [draft, setDraft] = useState<Pick<Filter, 'kind' | 'gender'>>({})

  const count = (value.kind ? 1 : 0) + (value.gender ? 1 : 0)

  // the dialog starts from what the feed shows, so closing without applying discards the draft
  const onOpen = () => {
    setDraft({ kind: value.kind, gender: value.gender })
    setOpen(true)
  }

  const onApply = () => {
    onChange({ ...value, ...draft })
    setOpen(false)
  }

  return (
    <div class='flex flex-wrap items-center gap-3 lg:flex-nowrap'>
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
        </DialogBody>
        <DialogAction>
          <Button
            plain
            disabled={!draft.kind && !draft.gender}
            onClick={() => setDraft({})}>
            {t('clear')}
          </Button>
          <Button onClick={onApply}>{t('apply')}</Button>
        </DialogAction>
      </Dialog>
    </div>
  )
}
