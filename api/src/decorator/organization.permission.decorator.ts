import { SetMetadata } from '@nestjs/common'

import type { OrganizationRole } from '@/module/organization/type/organization.role'
import { OrganizationState } from '@/module/organization/type/organization.state'

export const ORGANIZATION_PERMISSION = 'organization_permission'

export type Permission = {
  role: OrganizationRole[]
  state: OrganizationState[]
}

export const OrganizationPermission = (
  role: OrganizationRole[],
  state: OrganizationState[] = [OrganizationState.APPROVE]
) => SetMetadata(ORGANIZATION_PERMISSION, { role, state })
