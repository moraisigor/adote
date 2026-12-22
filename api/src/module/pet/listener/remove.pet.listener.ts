import { Injectable } from '@nestjs/common'
import { EventEmitter2, OnEvent } from '@nestjs/event-emitter'

import { isEmpty } from 'lodash-es'
import type { QueryFilter } from 'mongoose'

import { OrganizationEvent } from '@/module/organization/organization.event'
import { UserEvent } from '@/module/user/user.event'

import { PetEvent } from '../pet.event'
import { PetRepository } from '../repository/pet.repository'
import type { Pet } from '../repository/pet.schema'

@Injectable()
export class RemovePetListener {
  constructor(
    private readonly event: EventEmitter2,
    private readonly repository: PetRepository
  ) {}

  private async remove(query: QueryFilter<Pet>) {
    const list = await this.repository.distinct('_id', query)

    if (isEmpty(list)) return

    await this.event.emitAsync(
      PetEvent.REMOVE,
      list.map((e) => String(e))
    )

    await this.repository.remove(query, true)
  }

  @OnEvent(UserEvent.REMOVE, { suppressErrors: false })
  async user(user: string) {
    await this.remove({ user })
  }

  @OnEvent(OrganizationEvent.REMOVE, { suppressErrors: false })
  async organization(organization: string) {
    await this.remove({ organization })
  }
}
