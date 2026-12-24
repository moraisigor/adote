// TODO: need review
'use client'

import { useEffect, useState, type ComponentProps, type FunctionComponent, type KeyboardEvent } from 'react'

import {
  Button,
  Combobox as ComboBoxComponent,
  ComboboxInput as ComboBoxInput,
  ComboboxOption as ComboBoxOption,
  ComboboxOptions as ComboBoxOptions
} from '@headlessui/react'
import { CheckIcon, MagnifyingGlassIcon, XMarkIcon } from '@heroicons/react/16/solid'
import { TouchTarget } from '@hollowsoft/estopinha'
import { useTranslations } from 'next-intl'

import type { Location } from '@/type/location'

import { useSearchLocation } from '@/http/location'

import { cn } from '@/helper/style'

const MIN = 2

type CitySelectProps = {
  value: Location[]
  max?: number
  title?: string
  large?: boolean
  invalid?: boolean
  onChange: (value: Location[]) => void
} & Omit<ComponentProps<'div'>, 'onChange'>

// large is the feed's main search: taller, and it keeps the phone text and chip sizes from sm
const SIZE = {
  field: ['min-h-11 py-1.5 sm:min-h-9 sm:py-1', 'min-h-12 py-2 sm:min-h-11 sm:py-1.5'],
  icon: ['top-3 sm:top-2.5 sm:size-4', 'top-3.5 sm:top-3'],
  chip: ['sm:text-xs/5', ''],
  remove: ['sm:size-5', ''],
  x: ['sm:size-3.5', ''],
  input: ['sm:text-sm/6', ''],
  option: ['sm:text-sm/6', '']
}

const useDebounce = (value: string, delay: number = 250) => {
  const [debounce, setDebounce] = useState(value)

  useEffect(() => {
    const timer = setTimeout(() => setDebounce(value), delay)

    return () => clearTimeout(timer)
  }, [value, delay])

  return debounce
}

const label = ({ city, state }: Location) => `${city}, ${state}`

export const CitySelect: FunctionComponent<CitySelectProps> = ({
  value,
  max = 10,
  title,
  large,
  invalid,
  onChange,
  class: style,
  ...props
}: CitySelectProps) => {
  const t = useTranslations('CitySelect')

  const [query, setQuery] = useState('')

  const size = Number(!!large)

  const search = useDebounce(query.trim())

  const enabled = search.length >= MIN

  const { data: list = [], isFetching } = useSearchLocation(search, enabled)

  const full = value.length >= max

  // with a single slot, a new pick replaces the current one
  const onSelect = (selected: Location[]) => {
    setQuery('')
    onChange(max === 1 ? selected.slice(-1) : selected)
  }

  const onRemove = (location: Location) => onChange(value.filter((e) => e.id !== location.id))

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Backspace' && query === '' && value.length) {
      onChange(value.slice(0, -1))
    }
  }

  const status = (() => {
    if (full && max > 1) {
      return t('limit', { max })
    }

    if (!enabled) {
      return null
    }

    if (isFetching && !list.length) {
      return t('searching')
    }

    if (!list.length) {
      return t('empty')
    }

    return null
  })()

  const styles = {
    root: cn(['relative', style]),
    field: cn([
      // base
      'relative flex w-full flex-wrap items-center gap-x-1.5 gap-y-2.5 rounded-lg border border-border pr-2 pl-10',
      // hover and focus
      'hover:border-text-primary/20 has-focus:border-transparent has-focus:ring-2 has-focus:ring-accent',
      // invalid
      'data-invalid:border-red-500 dark:data-invalid:border-red-600',
      // dark mode
      'dark:bg-text-primary/5',
      SIZE.field[size]
    ]),
    icon: cn(['pointer-events-none absolute left-3.5 size-5 text-secondary', SIZE.icon[size]]),
    chip: cn([
      // base
      'inline-flex max-w-[calc(100%-4.375rem)] min-w-0 items-center gap-0.5 rounded-md py-0.5 pr-0.5 pl-2',
      // text
      'text-sm/5 font-medium text-primary',
      // fill
      'bg-text-primary/5 dark:bg-text-primary/10',
      SIZE.chip[size]
    ]),
    remove: cn([
      // base
      'relative grid size-6 place-items-center rounded-sm text-secondary',
      // hover
      'data-hover:bg-text-primary/5 data-hover:text-primary dark:data-hover:bg-text-primary/10',
      // focus
      'focus:not-data-focus:outline-hidden data-focus:outline-2 data-focus:outline-accent',
      SIZE.remove[size]
    ]),
    x: cn(['size-4', SIZE.x[size]]),
    input: cn([
      // base
      'flex-1 bg-transparent px-1 text-base/6 text-primary outline-hidden placeholder:text-secondary',
      max === 1 ? 'min-w-16' : 'min-w-40',
      SIZE.input[size]
    ]),
    option: cn([
      // base
      'group flex cursor-default items-center gap-2 rounded-lg px-3 py-2.5 text-base/6 text-primary select-none sm:py-1.5',
      // focus
      'data-focus:bg-text-primary/5 dark:data-focus:bg-text-primary/10',
      SIZE.option[size]
    ])
  }

  return (
    <ComboBoxComponent
      multiple
      by='id'
      value={value}
      onChange={onSelect}
      onClose={() => setQuery('')}>
      <div
        {...props}
        data-slot='control'
        class={styles.root}>
        <div
          data-invalid={invalid || undefined}
          class={styles.field}>
          <MagnifyingGlassIcon class={styles.icon} />
          {value.map((e) => (
            <span
              key={e.id}
              title={label(e)}
              class={styles.chip}>
              <span class='truncate'>{label(e)}</span>
              <Button
                aria-label={t('remove', { city: label(e) })}
                class={styles.remove}
                onClick={() => onRemove(e)}>
                <TouchTarget>
                  <XMarkIcon class={styles.x} />
                </TouchTarget>
              </Button>
            </span>
          ))}
          <ComboBoxInput
            aria-label={title ?? t('title')}
            placeholder={
              !value.length
                ? t('placeholder.search')
                : max === 1
                  ? t('placeholder.change')
                  : t('placeholder.add')
            }
            autoComplete='off'
            class={styles.input}
            displayValue={() => query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={onKeyDown}
          />
        </div>
        {(status || (enabled && list.length > 0)) && (
          <ComboBoxOptions class='absolute inset-x-0 top-full z-20 mt-2 max-h-80 scroll-py-1 overflow-y-auto overscroll-contain rounded-xl bg-secondary/75 p-1 shadow-lg ring-1 ring-border backdrop-blur-xl empty:invisible'>
            {status && <p class='px-3 py-2 text-sm/6 text-secondary'>{status}</p>}
            {(!full || max === 1) &&
              list.map((e) => (
                <ComboBoxOption
                  key={e.id}
                  value={e}
                  class={styles.option}>
                  <span class='flex-1 truncate'>{label(e)}</span>
                  <CheckIcon class='invisible size-4 group-data-selected:visible' />
                </ComboBoxOption>
              ))}
          </ComboBoxOptions>
        )}
      </div>
    </ComboBoxComponent>
  )
}
