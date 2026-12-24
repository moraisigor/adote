// TODO: need review
'use client'

import { useState, type ComponentProps, type FunctionComponent, type ReactNode } from 'react'

import { FormElement, FormError, FormLabel, Select } from '@hollowsoft/estopinha'
import { useLocale, useTranslations } from 'next-intl'

import { ChoiceGroup } from '@/component/ChoiceGroup'

import { Precision } from '@/type/precision'

const Mode = {
  DATE: 'date',
  ESTIMATE: 'estimate'
} as const

type Mode = (typeof Mode)[keyof typeof Mode]

export type PetAgeValue = {
  readonly age: string
  readonly precision: Precision
}

type State = {
  mode?: Mode
  day: string
  month: string
  year: string
  years: string
  months: string
}

type PetAgeProps = {
  submit: boolean
  onChange: (value?: PetAgeValue) => void
} & Omit<ComponentProps<'div'>, 'onChange'>

type PartProps = {
  label: string
  children: ReactNode
}

// the api accepts up to 30 years
const OLDEST = 25

const ESTIMATE = 20

const MODE = [Mode.DATE, Mode.ESTIMATE]

const calendar = {
  // months in a year
  months: 12,
  // the longest month
  days: 31,
  // the last day every month has, so going back by months never rolls over
  safe: 28,
  // a leap year until one is chosen, so 29 february stays available
  leap: 2024,
  // any year: only the month name is read from it
  sample: 2000
}

const range = (from: number, to: number) => Array.from({ length: to - from + 1 }, (_, i) => from + i)

const pad = (value: number) => String(value).padStart(2, '0')

const format = (date: Date) => `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`

const days = (month: string, year: string) =>
  month ? new Date(Number(year) || calendar.leap, Number(month), 0).getDate() : calendar.days

const problem = (state: State, now: Date) => {
  const { mode, day, month, year, years } = state

  if (!mode) {
    return 'required'
  }

  if (mode === Mode.ESTIMATE) {
    return years ? undefined : 'estimate'
  }

  if (!month || !year) {
    return 'date'
  }

  return new Date(Number(year), Number(month) - 1, Number(day) || 1) > now ? 'future' : undefined
}

const resolve = (state: State, now: Date): PetAgeValue | undefined => {
  const { mode, day, month, year, years, months } = state

  if (problem(state, now)) {
    return undefined
  }

  if (mode === Mode.ESTIMATE) {
    const back = Number(years) * calendar.months + Number(months)

    const date = new Date(now.getFullYear(), now.getMonth() - back, Math.min(now.getDate(), calendar.safe))

    return { age: format(date), precision: Precision.YEAR }
  }

  return {
    age: `${year}-${pad(Number(month))}-${pad(Number(day) || 1)}`,
    precision: day ? Precision.DAY : Precision.MONTH
  }
}

const Part: FunctionComponent<PartProps> = ({ label, children }: PartProps) => (
  <FormElement>
    <FormLabel class='font-normal! text-secondary'>{label}</FormLabel>
    {children}
  </FormElement>
)

// an exact date (the day is optional) or an approximate age, both sent as a date
export const PetAge: FunctionComponent<PetAgeProps> = ({ submit, onChange, ...props }: PetAgeProps) => {
  const t = useTranslations('PetCreatePage.age')

  const locale = useLocale()

  const [state, setState] = useState<State>({ day: '', month: '', year: '', years: '', months: '0' })

  const now = new Date()

  const error = submit ? problem(state, now) : undefined

  const name = new Intl.DateTimeFormat(locale, { month: 'long' })

  const month = range(1, calendar.months).map((e) => {
    const label = name.format(new Date(calendar.sample, e - 1, 1))

    return { value: String(e), label: label.charAt(0).toUpperCase() + label.slice(1) }
  })

  const update = (patch: Partial<State>) => {
    const next = { ...state, ...patch }

    if (Number(next.day) > days(next.month, next.year)) {
      next.day = ''
    }

    setState(next)

    onChange(resolve(next, new Date()))
  }

  return (
    <div
      {...props}
      data-slot='control'>
      <FormElement>
        <FormLabel>{t('label')}</FormLabel>
        <ChoiceGroup
          value={state.mode}
          options={MODE.map((value) => ({ value, label: t(`mode.${value}`) }))}
          invalid={error === 'required'}
          onChange={(mode) => update({ mode })}
        />
        {error === 'required' && <FormError>{t('required')}</FormError>}
      </FormElement>
      {state.mode === Mode.DATE && (
        <div class='mt-4 grid grid-cols-[5rem_1fr_6rem] gap-3'>
          <Part label={t('day')}>
            <Select
              value={state.day}
              onChange={(e) => update({ day: e.target.value })}>
              <option value=''>—</option>
              {range(1, days(state.month, state.year)).map((e) => (
                <option
                  key={e}
                  value={e}>
                  {e}
                </option>
              ))}
            </Select>
          </Part>
          <Part label={t('month')}>
            <Select
              value={state.month}
              invalid={error === 'date' && !state.month}
              onChange={(e) => update({ month: e.target.value })}>
              <option
                value=''
                disabled>
                —
              </option>
              {month.map((e) => (
                <option
                  key={e.value}
                  value={e.value}>
                  {e.label}
                </option>
              ))}
            </Select>
          </Part>
          <Part label={t('year')}>
            <Select
              value={state.year}
              invalid={error === 'date' && !state.year}
              onChange={(e) => update({ year: e.target.value })}>
              <option
                value=''
                disabled>
                —
              </option>
              {range(0, OLDEST).map((e) => (
                <option
                  key={e}
                  value={now.getFullYear() - e}>
                  {now.getFullYear() - e}
                </option>
              ))}
            </Select>
          </Part>
        </div>
      )}
      {state.mode === Mode.ESTIMATE && (
        <div class='mt-4 grid grid-cols-2 gap-3'>
          <Part label={t('years')}>
            <Select
              value={state.years}
              invalid={error === 'estimate'}
              onChange={(e) => update({ years: e.target.value })}>
              <option
                value=''
                disabled>
                —
              </option>
              {range(0, ESTIMATE).map((e) => (
                <option
                  key={e}
                  value={e}>
                  {e}
                </option>
              ))}
            </Select>
          </Part>
          <Part label={t('months')}>
            <Select
              value={state.months}
              onChange={(e) => update({ months: e.target.value })}>
              {range(0, calendar.months - 1).map((e) => (
                <option
                  key={e}
                  value={e}>
                  {e}
                </option>
              ))}
            </Select>
          </Part>
        </div>
      )}
      {state.mode &&
        (error && error !== 'required' ? (
          <p
            role='alert'
            class='mt-3 text-base/6 text-red-600 sm:text-sm/6 dark:text-red-500'>
            {t(error)}
          </p>
        ) : (
          <p class='mt-3 text-base/6 text-secondary sm:text-sm/6'>{t(`hint.${state.mode}`)}</p>
        ))}
    </div>
  )
}
