import assert from 'node:assert/strict'
import 'reflect-metadata'
import { randomBytes } from 'node:crypto'
import type { TestContext } from 'node:test'

import { ConfigService } from '@nestjs/config'
import { Test } from '@nestjs/testing'
import { DataSource } from 'typeorm'

import { AppModule } from '../src/app.module'
import { configureApplication } from '../src/config/application'
import type { WarehouseState } from '../src/modules/warehouse/dto/warehouse.dto'

export const today = '2028-02-28'
export const tomorrow = '2028-02-29'

export async function setup(t: TestContext) {
    const schema = 'trvp_test_' + randomBytes(10).toString('hex')

    const launch = async (date: string) => {
        const module = await Test.createTestingModule({ imports: [AppModule] })
            .overrideProvider(ConfigService)
            .useValue(new ConfigService({ DB_SCHEMA: schema }))
            .overrideProvider('START_DATE')
            .useValue(date)
            .compile()

        const app = module.createNestApplication()
        configureApplication(app)
        await app.listen(0, '127.0.0.1')

        return app
    }

    let app = await launch(today)
    let url = (await app.getUrl()) + '/api'

    const restart = async (date: string) => {
        await app.close()
        app = await launch(date)
        url = (await app.getUrl()) + '/api'
    }

    t.after(async () => {
        try {
            await app.get(DataSource).query('DROP SCHEMA "' + schema + '" CASCADE')
        } finally {
            await app.close()
        }
    })

    const request = async <T = unknown>(
        method: string,
        path: string,
        body?: unknown,
        status = 200,
    ): Promise<T> => {
        const response = await fetch(url + path, {
            method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body),
        })
        const data: unknown = response.status === 204 ? undefined : await response.json()
        assert.equal(response.status, status, JSON.stringify(data))

        return data as T
    }

    const state = () => request<WarehouseState>('GET', '/warehouse')

    return {
        request,
        state,
        restart,
        get url() {
            return url
        },
        get app() {
            return app
        },
    }
}
