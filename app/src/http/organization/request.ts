import { OrganizationState } from '@/type/organization.state'

export type ListReviewOrganizationRequest = {
  readonly page: number
  readonly amount: number
}

export type CreateOrganizationRequest = {
  readonly key: string
  readonly name: string
  readonly document: string
}

export type SaveOrganizationRequest = {
  readonly name: string
  readonly location?: string
  readonly contact?: {
    readonly mail?: string
    readonly phone?: string
    readonly social?: string
  }
}

export type SaveOrganizationStateRequest = {
  readonly state: OrganizationState
  readonly reason?: string
}
