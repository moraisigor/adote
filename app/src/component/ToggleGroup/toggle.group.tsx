// TODO: need review
'use client'

import { TouchTarget } from '@hollowsoft/estopinha'

type ToggleGroupProps<T extends string> = {
  label: string
  value?: T
  options: {
    value: T
    label: string
  }[]
  onChange: (value?: T) => void
}

// one optional choice as chips: tapping the other chip swaps to it, tapping the pressed one clears it
export const ToggleGroup = <T extends string>({ label, value, options, onChange }: ToggleGroupProps<T>) => {
  return (
    <div
      role='group'
      aria-label={label}
      class='flex gap-2'>
      {options.map((e) => {
        const pressed = e.value === value

        return (
          <button
            key={e.value}
            type='button'
            aria-pressed={pressed}
            class='relative rounded-lg px-3 py-2 text-sm/6 font-medium text-primary/70 ring-1 ring-border transition-colors duration-150 ring-inset select-none hover:bg-text-primary/5 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent aria-pressed:bg-accent aria-pressed:text-accent aria-pressed:ring-accent sm:py-1.5'
            onClick={() => onChange(pressed ? undefined : e.value)}>
            <TouchTarget>{e.label}</TouchTarget>
          </button>
        )
      })}
    </div>
  )
}
