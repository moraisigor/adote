// TODO: need review
'use client'

import { Radio, RadioGroup } from '@headlessui/react'

type ChoiceGroupProps<T extends string> = {
  value?: T
  options: {
    value: T
    label: string
  }[]
  invalid?: boolean
  onChange: (value: T) => void
}

export const ChoiceGroup = <T extends string>({ value, options, invalid, onChange }: ChoiceGroupProps<T>) => {
  return (
    <RadioGroup<'div', T | null>
      data-slot='control'
      data-invalid={invalid || undefined}
      value={value ?? null}
      onChange={(e) => e !== null && onChange(e)}
      class='grid auto-cols-fr grid-flow-col gap-1 rounded-lg bg-text-primary/5 p-1 data-invalid:ring-1 data-invalid:ring-red-500 dark:data-invalid:ring-red-600'>
      {options.map((e) => (
        <Radio
          key={e.value}
          value={e.value}
          class='cursor-default rounded-md px-3 py-2.5 text-center text-base/6 font-medium text-primary/70 transition-colors duration-150 select-none data-checked:bg-primary data-checked:text-primary data-checked:ring-1 data-checked:ring-border dark:data-checked:bg-text-primary/10 data-focus:outline-2 data-focus:outline-offset-2 data-focus:outline-accent data-hover:text-primary sm:py-1 sm:text-sm/6'>
          {e.label}
        </Radio>
      ))}
    </RadioGroup>
  )
}
