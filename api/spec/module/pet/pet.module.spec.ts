import { HttpStatus } from '@nestjs/common'

import { afterAll, beforeAll, describe, expect, test } from 'bun:test'
import { Types } from 'mongoose'

import { Kind } from '@/module/breed/type/kind'
import { ImageKind } from '@/module/image/type/image.kind'
import type { PetResponse, RemovePetResponse } from '@/module/pet/pet.response'
import { Gender } from '@/module/pet/type/gender'
import { Precision } from '@/module/pet/type/precision'
import { Size } from '@/module/pet/type/size'

import { Spec } from '../spec'

describe('pet module', async () => {
  const spec = await Spec.build()

  beforeAll(async () => {
    await spec.start()

    await spec.scenario.pet()
  })

  // get /pet
  describe('/pet', () => {
    test('should list pet', async () => {
      const { token } = spec.scenario.session()

      await spec.scenario.build.pet.create()

      const { statusCode: status, json } = await spec.application
        .inject()
        .get('/api/pet')
        .cookies({ token: token.hash })
        .query({ page: '1', amount: '10' })
        .end()

      const response = json<PetResponse[]>()

      expect(status).toBe(HttpStatus.OK)

      expect(response).toHaveLength(1)

      expect(response).toMatchObject([
        {
          id: expect.any(String),
          name: 'Oreo',
          image: expect.any(String),
          age: spec.scenario.age,
          precision: Precision.MONTH,
          kind: Kind.DOG,
          size: Size.MEDIUM,
          gender: Gender.MALE,
          breed: {
            id: expect.any(String),
            name: 'Buldogue Inglês'
          }
        }
      ])
    })

    test('should not list pet organization without permission', async () => {
      const { token } = await spec.scenario.account('+5511999999999')

      const [{ id: organization }] = await spec.scenario.build.user.organization()

      const { statusCode: status } = await spec.application
        .inject()
        .get('/api/pet')
        .query({ page: '1', amount: '10', organization })
        .cookies({ token: token.hash })
        .end()

      expect(status).toBe(HttpStatus.FORBIDDEN)
    })
  })

  // get /pet/id
  describe('/pet/id', () => {
    test('should get pet', async () => {
      const { token } = spec.scenario.session()

      const { id } = await spec.scenario.build.pet.create()

      const { statusCode: status, json } = await spec.application
        .inject()
        .get(`/api/pet/${id}`)
        .cookies({ token: token.hash })
        .end()

      const response = json<PetResponse>()

      expect(status).toBe(HttpStatus.OK)

      expect(response).toMatchObject({
        id: id,
        name: 'Oreo',
        image: expect.any(String),
        age: spec.scenario.age,
        precision: Precision.MONTH,
        kind: Kind.DOG,
        size: Size.MEDIUM,
        gender: Gender.MALE,
        breed: {
          id: expect.any(String),
          name: 'Buldogue Inglês'
        }
      })
    })

    test('should not get unknown pet', async () => {
      const { token } = spec.scenario.session()

      const id = new Types.ObjectId().toHexString()

      const { statusCode: status } = await spec.application
        .inject()
        .get(`/api/pet/${id}`)
        .cookies({ token: token.hash })
        .end()

      expect(status).toBe(HttpStatus.NOT_FOUND)
    })

    test('should not get pet without permission', async () => {
      const { token } = await spec.scenario.account('+5511999999999')

      const { id } = await spec.scenario.build.pet.create()

      const { statusCode: status } = await spec.application
        .inject()
        .get(`/api/pet/${id}`)
        .cookies({ token: token.hash })
        .end()

      expect(status).toBe(HttpStatus.NOT_FOUND)
    })
  })

  // post /pet
  describe('/pet', () => {
    test('should create pet', async () => {
      const { token } = spec.scenario.session()

      const image = await spec.scenario.build.image.save(ImageKind.PET)

      const list = await spec.scenario.build.breed.list()

      const { id: breed } = list.find((e) => e.name === 'Buldogue Inglês') ?? { id: null }

      const { statusCode: status, json } = await spec.application
        .inject()
        .post('/api/pet')
        .cookies({ token: token.hash })
        .body({
          name: 'Oreo',
          image: image,
          age: spec.scenario.age,
          precision: Precision.MONTH,
          kind: Kind.DOG,
          size: Size.MEDIUM,
          gender: Gender.MALE,
          breed: breed
        })
        .end()

      const response = json<PetResponse>()

      expect(status).toBe(HttpStatus.CREATED)

      expect(response).toMatchObject({
        id: expect.any(String),
        name: 'Oreo',
        image: expect.any(String),
        age: spec.scenario.age,
        precision: Precision.MONTH,
        kind: Kind.DOG,
        size: Size.MEDIUM,
        gender: Gender.MALE,
        breed: {
          id: expect.any(String),
          name: 'Buldogue Inglês'
        }
      })
    })

    test('should create pet with organization', async () => {
      const { token } = spec.scenario.session()

      const image = await spec.scenario.build.image.save(ImageKind.PET)

      const list = await spec.scenario.build.breed.list()

      const { id: breed } = list.find((e) => e.name === 'Buldogue Inglês') ?? { id: null }

      const [{ id: organization }] = await spec.scenario.build.user.organization()

      const { statusCode: status, json } = await spec.application
        .inject()
        .post('/api/pet')
        .cookies({ token: token.hash })
        .body({
          name: 'Oreo',
          image: image,
          age: spec.scenario.age,
          precision: Precision.MONTH,
          kind: Kind.DOG,
          size: Size.MEDIUM,
          gender: Gender.MALE,
          breed: breed,
          organization: organization
        })
        .end()

      const response = json<PetResponse>()

      expect(status).toBe(HttpStatus.CREATED)

      expect(response).toMatchObject({
        id: expect.any(String),
        name: 'Oreo',
        image: expect.any(String),
        age: spec.scenario.age,
        precision: Precision.MONTH,
        kind: Kind.DOG,
        size: Size.MEDIUM,
        gender: Gender.MALE,
        breed: {
          id: expect.any(String),
          name: 'Buldogue Inglês'
        }
      })
    })

    test('should not create pet organization without permission', async () => {
      const { token } = await spec.scenario.account('+5511999999999')

      const image = await spec.scenario.build.image.save(ImageKind.PET)

      const list = await spec.scenario.build.breed.list()

      const { id: breed } = list.find((e) => e.name === 'Buldogue Inglês') ?? { id: null }

      const [{ id: organization }] = await spec.scenario.build.user.organization()

      const { statusCode: status } = await spec.application
        .inject()
        .post('/api/pet')
        .cookies({ token: token.hash })
        .body({
          name: 'Oreo',
          image: image,
          age: spec.scenario.age,
          precision: Precision.MONTH,
          kind: Kind.DOG,
          size: Size.MEDIUM,
          gender: Gender.MALE,
          breed: breed,
          organization: organization
        })
        .end()

      expect(status).toBe(HttpStatus.FORBIDDEN)
    })
  })

  // put /pet/id
  describe('/pet/id', () => {
    test('should save pet', async () => {
      const { token } = spec.scenario.session()

      const { id } = await spec.scenario.build.pet.create()

      const list = await spec.scenario.build.breed.list()

      const { id: breed } = list.find((e) => e.name === 'Sem Raça Definida') ?? { id: null }

      const { statusCode: status, json } = await spec.application
        .inject()
        .put(`/api/pet/${id}`)
        .cookies({ token: token.hash })
        .body({
          name: 'Estopinha',
          age: spec.scenario.age,
          precision: Precision.MONTH,
          kind: Kind.DOG,
          size: Size.MEDIUM,
          gender: Gender.FEMALE,
          breed: breed
        })
        .end()

      const response = json<PetResponse>()

      expect(status).toBe(HttpStatus.OK)

      expect(response).toMatchObject({
        name: 'Estopinha',
        image: expect.any(String),
        age: spec.scenario.age,
        precision: Precision.MONTH,
        kind: Kind.DOG,
        size: Size.MEDIUM,
        gender: Gender.FEMALE,
        breed: {
          id: expect.any(String),
          name: 'Sem Raça Definida'
        }
      })
    })

    test('should not save unknown pet', async () => {
      const { token } = spec.scenario.session()

      const id = new Types.ObjectId().toHexString()

      const list = await spec.scenario.build.breed.list()

      const { id: breed } = list.find((e) => e.name === 'Sem Raça Definida') ?? { id: null }

      const { statusCode: status } = await spec.application
        .inject()
        .put(`/api/pet/${id}`)
        .cookies({ token: token.hash })
        .body({
          name: 'Estopinha',
          age: spec.scenario.age,
          precision: Precision.MONTH,
          kind: Kind.DOG,
          size: Size.MEDIUM,
          gender: Gender.FEMALE,
          breed: breed
        })
        .end()

      expect(status).toBe(HttpStatus.NOT_FOUND)
    })

    test('should not save pet without permission', async () => {
      const { token } = await spec.scenario.account('+5511999999999')

      const { id } = await spec.scenario.build.pet.create()

      const list = await spec.scenario.build.breed.list()

      const { id: breed } = list.find((e) => e.name === 'Sem Raça Definida') ?? { id: null }

      const { statusCode: status } = await spec.application
        .inject()
        .put(`/api/pet/${id}`)
        .cookies({ token: token.hash })
        .body({
          name: 'Estopinha',
          age: spec.scenario.age,
          precision: Precision.MONTH,
          kind: Kind.DOG,
          size: Size.MEDIUM,
          gender: Gender.FEMALE,
          breed: breed
        })
        .end()

      expect(status).toBe(HttpStatus.NOT_FOUND)
    })
  })

  // delete /pet/id
  describe('/pet/id', () => {
    test('should remove pet', async () => {
      const { token } = spec.scenario.session()

      const { id } = await spec.scenario.build.pet.create()

      const { statusCode: status, json } = await spec.application
        .inject()
        .delete(`/api/pet/${id}`)
        .cookies({ token: token.hash })
        .end()

      const response = json<RemovePetResponse>()

      expect(status).toBe(HttpStatus.OK)

      expect(response).toMatchObject({
        id
      })
    })

    test('should not remove unknown pet', async () => {
      const { token } = spec.scenario.session()

      const id = new Types.ObjectId().toHexString()

      const { statusCode: status } = await spec.application
        .inject()
        .delete(`/api/pet/${id}`)
        .cookies({ token: token.hash })
        .end()

      expect(status).toBe(HttpStatus.NOT_FOUND)
    })

    test('should not remove pet without permission', async () => {
      const { token } = await spec.scenario.account('+5511999999999')

      const { id } = await spec.scenario.build.pet.create()

      const { statusCode: status } = await spec.application
        .inject()
        .delete(`/api/pet/${id}`)
        .cookies({ token: token.hash })
        .end()

      expect(status).toBe(HttpStatus.NOT_FOUND)
    })
  })

  afterAll(async () => {
    await spec.stop()
  })
})
