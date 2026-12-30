import assert from 'node:assert/strict'
import { test } from 'node:test'

import { ConflictException, NotFoundException } from '@nestjs/common'
import { DataSource } from 'typeorm'

import { ProductsService } from '../src/modules/products/products.service'
import { sumByProduct } from '../src/modules/warehouse/shipment'

test('Отгрузка складывает повторяющиеся товары внутри заказа и между заказами', () => {
    const totals = sumByProduct([
        {
            items: [
                { productId: 'A', quantity: 3 },
                { productId: 'A', quantity: 1 },
            ],
        },
        { items: [] },
        {
            items: [
                { productId: 'B', quantity: 1 },
                { productId: 'A', quantity: 2 },
            ],
        },
    ])

    assert.deepEqual([...totals], [
        ['A', 6],
        ['B', 1],
    ])
    assert.equal(sumByProduct([]).size, 0)
})

test('Проверка остатка допускает точную границу и учитывает только переданный резерв', async t => {
    const products = new ProductsService()
    const manager = new DataSource({ type: 'postgres' }).manager
    const product = { id: 'A', name: 'Кабель', available: 2, reserved: 8, stock: 10 }
    const lookup = t.mock.method(manager, 'findOneBy', async () => product)

    await products.checkStock(manager, 'A', 2)
    await products.checkStock(manager, 'A', 5, 3)
    await assert.rejects(products.checkStock(manager, 'A', 3), ConflictException)
    await assert.rejects(products.checkStock(manager, 'A', 6, 3), ConflictException)

    lookup.mock.mockImplementation(async () => null)
    await assert.rejects(products.checkStock(manager, 'B', 1), NotFoundException)
})
