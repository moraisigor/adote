// TODO: need review
import type { ComponentProps, FunctionComponent } from 'react'

import { Icon } from './icon'

type AvatarIconProps = Omit<ComponentProps<'span'>, 'class'>

export const AvatarIcon: FunctionComponent<AvatarIconProps> = (props: AvatarIconProps) => {
  return (
    <span
      {...props}
      class='inline-block size-10 overflow-hidden rounded-full bg-text-primary/10 outline -outline-offset-1 outline-border'>
      <Icon />
    </span>
  )
}
