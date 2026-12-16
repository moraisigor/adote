// TODO: need review
import type { ComponentProps, FunctionComponent } from 'react'

// placeholder wordmark until the real logo exists
export const Logo: FunctionComponent<ComponentProps<'span'>> = ({ class: style, ...props }) => {
  return (
    <span
      {...props}
      class={`text-xl/7 font-semibold tracking-tight text-primary ${style ?? ''}`}>
      Adote<span class='text-tangerine-500'>.</span>
    </span>
  )
}
