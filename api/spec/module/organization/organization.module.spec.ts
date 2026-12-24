import { HttpStatus } from '@nestjs/common'

import { afterAll, beforeAll, describe, expect, test } from 'bun:test'
import { Types } from 'mongoose'

import type {
  OrganizationResponse,
  RemoveOrganizationResponse
} from '@/module/organization/organization.response'
import { OrganizationState } from '@/module/organization/type/organization.state'
import { Role } from '@/module/user/type/role'

import { Spec } from '../spec'

describe('organization module', async () => {
  const spec = await Spec.build()

  beforeAll(async () => {
    await spec.start()

    await spec.scenario.organization()
  })

  // get /organization
  describe('/organization', () => {
    test('should not list organization without permission', async () => {
      const { token } = spec.scenario.session()

      const { statusCode: status } = await spec.application
        .inject()
        .get('/api/organization')
        .cookies({ token: token.hash })
        .end()

      expect(status).toBe(HttpStatus.FORBIDDEN)
    })
  })

  // get /organization/id
  describe('/organization/id', () => {
    test('should get organization', async () => {
      const { id } = await spec.scenario.build.organization.create('Get Organization')

      const { statusCode: status, json } = await spec.application
        .inject()
        .get(`/api/organization/${id}`)
        .end()

      const response = json<OrganizationResponse>()

      expect(status).toBe(HttpStatus.OK)

      expect(response).toMatchObject({
        id,
        name: 'Get Organization'
      })
    })

    test('should not get unknown organization', async () => {
      const id = new Types.ObjectId().toHexString()

      const { statusCode: status } = await spec.application.inject().get(`/api/organization/${id}`).end()

      expect(status).toBe(HttpStatus.NOT_FOUND)
    })
  })

  // post /organization
  describe('/organization', () => {
    test('should create organization', async () => {
      const { token } = spec.scenario.session()

      const { statusCode: status, json } = await spec.application
        .inject()
        .post('/api/organization')
        .cookies({ token: token.hash })
        .body({
          key: 'create',
          name: 'Create',
          document: '75477181000140'
        })
        .end()

      const response = json<OrganizationResponse>()

      expect(status).toBe(HttpStatus.CREATED)

      expect(response).toMatchObject({
        id: expect.any(String),
        key: 'create',
        name: 'Create',
        document: '75477181000140',
        state: OrganizationState.REVIEW
      })
    })
  })

  // put /organization/id
  describe('/organization/id', () => {
    test('should save organization', async () => {
      const { token } = spec.scenario.session()

      const { id } = await spec.scenario.build.organization.create('Save')

      const { statusCode: status, json } = await spec.application
        .inject()
        .put(`/api/organization/${id}`)
        .cookies({ token: token.hash })
        .body({
          name: 'Save',
          contact: {
            mail: 'mail@example.com',
            phone: '+5599999999999'
          }
        })
        .end()

      const response = json<OrganizationResponse>()

      expect(status).toBe(HttpStatus.OK)

      expect(response).toMatchObject({
        id,
        name: 'Save',
        contact: {
          mail: 'mail@example.com',
          phone: '+5599999999999'
        }
      })
    })
  })

  // delete /organization/id
  describe('/organization/id', () => {
    test('should remove organization', async () => {
      const { token } = spec.scenario.session()

      const { id } = await spec.scenario.build.organization.create('Remove')

      const { statusCode: status, json } = await spec.application
        .inject()
        .delete(`/api/organization/${id}`)
        .cookies({ token: token.hash })
        .end()

      const response = json<RemoveOrganizationResponse>()

      expect(status).toBe(HttpStatus.OK)

      expect(response).toMatchObject({
        id
      })
    })

    test('should not remove unknown organization', async () => {
      const { token } = spec.scenario.session()

      const id = new Types.ObjectId().toHexString()

      const { statusCode: status } = await spec.application
        .inject()
        .delete(`/api/organization/${id}`)
        .cookies({ token: token.hash })
        .end()

      expect(status).toBe(HttpStatus.NOT_FOUND)
    })

    test('should not remove organization without permission', async () => {
      const { token } = await spec.scenario.account('+5511999999999')

      const { id } = await spec.scenario.build.organization.create('Remove')

      const { statusCode: status } = await spec.application
        .inject()
        .delete(`/api/organization/${id}`)
        .cookies({ token: token.hash })
        .end()

      expect(status).toBe(HttpStatus.FORBIDDEN)
    })
  })

  describe('as manager', () => {
    beforeAll(async () => {
      await spec.scenario.manager()
    })

    // get /organization
    describe('/organization', () => {
      test('should list organization', async () => {
        const { token } = spec.scenario.session(Role.MANAGER)

        await spec.scenario.build.organization.create()

        const { statusCode: status, json } = await spec.application
          .inject()
          .get('/api/organization')
          .cookies({ token: token.hash })
          .end()

        const response = json<OrganizationResponse[]>()

        expect(status).toBe(HttpStatus.OK)

        expect(response).toContainEqual(
          expect.objectContaining({
            id: expect.any(String),
            name: 'Name'
          })
        )
      })
    })
  })

  afterAll(async () => {
    await spec.stop()
  })
})
