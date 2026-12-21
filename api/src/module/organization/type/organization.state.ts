export const OrganizationState = {
  APPROVE: 'approve',
  DENY: 'deny',
  REVIEW: 'review'
} as const

export type OrganizationState = (typeof OrganizationState)[keyof typeof OrganizationState]
