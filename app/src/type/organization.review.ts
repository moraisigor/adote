import type { Organization } from './organization'

export type ReviewOrganization = Organization & {
  readonly user?: {
    readonly id: string
    readonly name?: string
    readonly phone: string
  }
}
