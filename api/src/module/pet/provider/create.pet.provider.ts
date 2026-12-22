import { BadRequestException, Injectable } from '@nestjs/common'

import { isNil } from 'lodash-es'
import { Types } from 'mongoose'

import { BreedRepository } from '@/module/breed/repository/breed.repository'
import { ImageProvider } from '@/module/image/provider'
import { ImageKind } from '@/module/image/type/image.kind'
import { PermissionProvider } from '@/module/permission/provider'
import type { Scope } from '@/module/permission/type/scope'

import { CreatePetRequest } from '../pet.request'
import { PetResponse } from '../pet.response'
import { PetRepository } from '../repository/pet.repository'

@Injectable()
export class CreatePetProvider {
  constructor(
    private readonly image: ImageProvider,
    private readonly permission: PermissionProvider,
    private readonly _breed: BreedRepository,
    private readonly repository: PetRepository
  ) {}

  private build(request: CreatePetRequest, scope: Scope) {
    const { name, image, age, precision, kind, size, gender, breed } = request

    return Object.assign(
      {
        name,
        image,
        age,
        precision,
        kind,
        size,
        gender,
        breed: new Types.ObjectId(breed)
      },
      scope
    )
  }

  private async validate(request: CreatePetRequest, current: string): Promise<boolean> {
    const { image, kind, breed } = request

    return Promise.all([
      this.image.validate.run([image], ImageKind.PET, current),
      this._breed.exists({ _id: breed, kind })
    ]).then((validate) => validate.every(Boolean))
  }

  async run(request: CreatePetRequest, current: string): Promise<PetResponse> {
    const { organization } = request

    const scope = await this.permission.scope.run(current, organization)

    const valid = await this.validate(request, current)

    if (!valid) {
      throw new BadRequestException()
    }

    const pet = await this.repository.create(this.build(request, scope))

    if (isNil(pet)) {
      throw new BadRequestException()
    }

    return new PetResponse(pet)
  }
}
