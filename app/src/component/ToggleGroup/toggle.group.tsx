// TODO: need review
'use client'

import type { ComponentProps } from 'react'

import { Button } from '@headlessui/react'
import { TouchTarget } from '@hollowsoft/estopinha'

import { cn } from '@/helper/style'

type ToggleGroupProps<T extends string> = {
  label: string
  value?: T
  options: {
    value: T
    label: string
  }[]
  onChange: (value?: T) => void
} & Omit<ComponentProps<'div'>, 'onChange'>

const styles = {
  root: 'flex gap-2',
  chip: cn([
    // base
    'relative rounded-lg px-3 py-2 text-sm/6 font-medium text-primary/70 ring-1 ring-border ring-inset select-none sm:py-1.5',
    // hover: data-* sorts after aria-*, so it skips the pressed chip
    'transition-colors duration-150 not-aria-pressed:data-hover:bg-text-primary/5 not-aria-pressed:data-hover:text-primary',
    // focus
    'focus:not-data-focus:outline-hidden data-focus:outline-2 data-focus:outline-offset-2 data-focus:outline-accent',
    // pressed
    'aria-pressed:bg-accent aria-pressed:text-accent aria-pressed:ring-accent'
  ])
}

// one optional choice as chips: tapping the other chip swaps to it, tapping the pressed one clears it
export const ToggleGroup = <T extends string>({
  label,
  value,
  options,
  onChange,
  class: style,
  ...props
}: ToggleGroupProps<T>) => {
  return (
    <div
      {...props}
      role='group'
      aria-label={label}
      class={cn([styles.root, style])}>
      {options.map((e) => {
        const pressed = e.value === value

        return (
          <Button
            key={e.value}
            aria-pressed={pressed}
            class={styles.chip}
            onClick={() => onChange(pressed ? undefined : e.value)}>
            <TouchTarget>{e.label}</TouchTarget>
          </Button>
        )
      })}
    </div>
  )
}
