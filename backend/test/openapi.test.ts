import assert from 'node:assert/strict'
import { test } from 'node:test'

import type { OpenAPIObject } from '@nestjs/swagger'

import { setup } from './test-app'

const operations = [
    ['/api/health', 'get', 200, 'HealthDto', []],
    ['/api/warehouse', 'get', 200, 'WarehouseState', []],
    ['/api/orders', 'post', 201, 'OrderIdDto', [400]],
    ['/api/orders/{id}', 'put', 200, 'OrderIdDto', [400, 404]],
    ['/api/orders/{id}', 'delete', 204, null, [404]],
    ['/api/orders/{id}/items', 'post', 201, 'OrderItemIdDto', [400, 404, 409]],
    ['/api/items/{id}', 'put', 200, 'OrderItemIdDto', [400, 404, 409]],
    ['/api/items/{id}', 'delete', 204, null, [404]],
    ['/api/items/{id}/order', 'patch', 200, 'TransferResultDto', [400, 404]],
    ['/api/days/advance', 'post', 200, 'DayReport', [400, 409]],
] as const

const errorModels = {
    400: 'BadRequestDto',
    404: 'NotFoundDto',
    409: 'ConflictDto',
}

test('OpenAPI описывает успешные ответы, ошибки и отсутствие тела для 204', async t => {
    const { request } = await setup(t)
    const { paths, components } = await request<OpenAPIObject>('GET', '/docs-json')
    const schemas = components?.schemas
    assert.ok(schemas)

    for (const [path, method, status, model, errors] of operations) {
        const responses = paths[path]?.[method]?.responses
        assert.ok(responses, method + ' ' + path)

        for (const code of [status, ...errors]) {
            const response: (typeof responses)[string] = responses[code]
            const label = method + ' ' + path + ' → ' + code
            assert.ok(response && 'description' in response && response.description, label)

            if (code === 204) {
                assert.equal(response.content, undefined, label)
                continue
            }

            const name = code === 400 || code === 404 || code === 409 ? errorModels[code] : model
            assert.ok(name && schemas[name], label)
            assert.deepEqual(response.content?.['application/json']?.schema, {
                $ref: '#/components/schemas/' + name,
            }, label)
        }
    }

    const fields = {
        HealthDto: ['status'],
        OrderIdDto: ['id'],
        OrderItemIdDto: ['id'],
        TransferResultDto: ['id', 'orderId'],
        BadRequestDto: ['error', 'message', 'statusCode'],
        NotFoundDto: ['error', 'message', 'statusCode'],
        ConflictDto: ['error', 'message', 'statusCode'],
    }

    for (const [name, keys] of Object.entries(fields)) {
        const schema: (typeof schemas)[string] = schemas[name]
        assert.ok(schema && 'properties' in schema, name)
        assert.deepEqual(Object.keys(schema.properties ?? {}).sort(), keys, name)
        assert.deepEqual(schema.required?.slice().sort(), keys, name)
    }
})
