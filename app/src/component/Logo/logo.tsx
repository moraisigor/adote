// TODO: need review
import type { ComponentProps, FunctionComponent } from 'react'

import { cn } from '@/helper/style'

type LogoProps = ComponentProps<'span'>

// placeholder wordmark until the real logo exists
export const Logo: FunctionComponent<LogoProps> = ({ class: style, ...props }: LogoProps) => {
  const styles = cn(['text-xl/7 font-semibold tracking-tight text-primary', style])

  return (
    <span
      {...props}
      class={styles}>
      Adote<span class='text-tangerine-500'>.</span>
    </span>
  )
}
