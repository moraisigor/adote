import { Body, Controller, Delete, Get, Param, Post, Put, Query } from '@nestjs/common'

import type { Session } from '@/type/token'

import { Current } from '@/decorator/current.decorator'

import {
  CreatePetRequest,
  GetPetParam,
  ListPetRequest,
  RemovePetParam,
  SaveImagePetParam,
  SaveImagePetRequest,
  SavePetParam,
  SavePetRequest,
  SaveStatePetParam,
  SaveStatePetRequest
} from './pet.request'
import type { PetResponse, RemovePetResponse } from './pet.response'
import { PetProvider } from './provider'

@Controller('pet')
export class PetController {
  constructor(private readonly provider: PetProvider) {}

  @Get()
  list(@Query() request: ListPetRequest, @Current() session: Session): Promise<PetResponse[]> {
    const {
      user: { id }
    } = session

    return this.provider.list.run(request, id)
  }

  @Get(':id')
  get(@Param() param: GetPetParam, @Current() session: Session): Promise<PetResponse> {
    const { id } = param
    const {
      user: { id: user }
    } = session

    return this.provider.get.run(id, user)
  }

  @Post()
  create(@Body() request: CreatePetRequest, @Current() session: Session): Promise<PetResponse> {
    const {
      user: { id }
    } = session

    return this.provider.create.run(request, id)
  }

  @Put(':id')
  save(
    @Param() param: SavePetParam,
    @Body() request: SavePetRequest,
    @Current() session: Session
  ): Promise<PetResponse> {
    const { id } = param
    const {
      user: { id: user }
    } = session

    return this.provider.save.run(id, request, user)
  }

  @Put(':id/image')
  image(
    @Param() param: SaveImagePetParam,
    @Body() request: SaveImagePetRequest,
    @Current() session: Session
  ): Promise<PetResponse> {
    const { id } = param
    const { image } = request
    const {
      user: { id: user }
    } = session

    return this.provider.image.run(id, image, user)
  }

  @Put(':id/state')
  state(
    @Param() param: SaveStatePetParam,
    @Body() request: SaveStatePetRequest,
    @Current() session: Session
  ): Promise<PetResponse> {
    const { id } = param
    const { state } = request
    const {
      user: { id: user }
    } = session

    return this.provider.state.run(id, state, user)
  }

  @Delete(':id')
  remove(@Param() param: RemovePetParam, @Current() session: Session): Promise<RemovePetResponse> {
    const { id } = param
    const {
      user: { id: user }
    } = session

    return this.provider.remove.run(id, user)
  }
}
