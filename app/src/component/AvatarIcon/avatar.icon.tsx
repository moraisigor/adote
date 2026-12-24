// TODO: need review
import type { ComponentProps, FunctionComponent } from 'react'

import { cn } from '@/helper/style'

import { Icon } from './icon'

type AvatarIconProps = ComponentProps<'span'>

export const AvatarIcon: FunctionComponent<AvatarIconProps> = ({
  class: style,
  ...props
}: AvatarIconProps) => {
  const styles = cn([
    // base
    'inline-block size-10 overflow-hidden rounded-full bg-text-primary/10',
    // ring
    'outline -outline-offset-1 outline-border',
    style
  ])

  return (
    <span
      {...props}
      class={styles}>
      <Icon />
    </span>
  )
}
