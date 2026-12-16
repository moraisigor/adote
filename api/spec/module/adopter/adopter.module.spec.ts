import { HttpStatus } from '@nestjs/common'

import { afterAll, beforeAll, describe, expect, test } from 'bun:test'

import type { AdopterResponse } from '@/module/adopter/adopter.response'

import { Spec } from '../spec'

describe('adopter module', async () => {
  const spec = await Spec.build()

  beforeAll(async () => {
    await spec.start()

    await spec.scenario.adopter()
  })

  // get /adopter
  describe('/adopter', () => {
    test('should list adopter', async () => {
      const { token } = spec.scenario.session()

      await spec.scenario.build.adopter.create()

      const { statusCode: status, json } = await spec.application
        .inject()
        .get('/api/adopter')
        .query({ page: '1', amount: '10' })
        .cookies({ token: token.hash })
        .end()

      const response = json<AdopterResponse[]>()

      expect(status).toBe(HttpStatus.OK)

      expect(response).toContainEqual({
        id: expect.any(String),
        create: expect.any(String),
        name: 'Name',
        phone: '+5511999999999',
        pet: {
          id: expect.any(String),
          name: 'Oreo'
        }
      })
    })

    test('should list adopter with organization', async () => {
      const { token } = spec.scenario.session()

      const { id: organization } = await spec.scenario.build.organization.create()

      await spec.scenario.build.adopter.create('Oreo', organization)

      const { statusCode: status, json } = await spec.application
        .inject()
        .get('/api/adopter')
        .query({ page: '1', amount: '10', organization })
        .cookies({ token: token.hash })
        .end()

      const response = json<AdopterResponse[]>()

      expect(status).toBe(HttpStatus.OK)

      expect(response).toContainEqual({
        id: expect.any(String),
        create: expect.any(String),
        name: 'Name',
        phone: '+5511999999999',
        pet: {
          id: expect.any(String),
          name: 'Oreo'
        }
      })
    })

    test('should not list adopter organization without permission', async () => {
      const { token } = await spec.scenario.account('+5511999999999')

      const [{ id: organization }] = await spec.scenario.build.user.organization()

      const { statusCode: status } = await spec.application
        .inject()
        .get('/api/adopter')
        .query({ page: '1', amount: '10', organization })
        .cookies({ token: token.hash })
        .end()

      expect(status).toBe(HttpStatus.FORBIDDEN)
    })
  })

  // post /adopter
  describe('/adopter', () => {
    test('should create adopter', async () => {
      const {
        pet: { id: pet }
      } = await spec.scenario.build.post.create()

      const { statusCode: status } = await spec.application
        .inject()
        .post('/api/adopter')
        .body({
          name: 'Name',
          phone: '+5511999999999',
          pet: pet
        })
        .end()

      expect(status).toBe(HttpStatus.NO_CONTENT)
    })

    test.each([[{}], ['+5599']])('should not create adopter with %p phone', async (phone) => {
      const {
        pet: { id: pet }
      } = await spec.scenario.build.post.create()

      const { statusCode: status } = await spec.application
        .inject()
        .post('/api/adopter')
        .body({
          name: 'Name',
          phone: phone,
          pet: pet
        })
        .end()

      expect(status).toBe(HttpStatus.BAD_REQUEST)
    })
  })

  afterAll(async () => {
    await spec.stop()
  })
})
