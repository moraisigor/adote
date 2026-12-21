import { Injectable } from '@nestjs/common'

import { KeyOrganizationResponse } from '../organization.response'
import { OrganizationRepository } from '../repository/organization.repository'

@Injectable()
export class KeyOrganizationProvider {
  constructor(private readonly repository: OrganizationRepository) {}

  async run(key: string): Promise<KeyOrganizationResponse> {
    const exists = await this.repository.exists({ key })

    return new KeyOrganizationResponse(!exists)
  }
}
