import assert from 'node:assert/strict'
import { test } from 'node:test'

import { DataSource, QueryFailedError } from 'typeorm'

import type { DayReport } from '../src/modules/warehouse/dto/warehouse.dto'
import { WarehouseService } from '../src/modules/warehouse/warehouse.service'
import { setup, today, tomorrow } from './test-app'

test('Заказ: создание, валидация даты и имени, неизменяемый ID, обновление и удаление', async t => {
    const { request, state } = await setup(t)
    const order = { customer: '  Петров Иван Иванович  ', date: today }
    for (const date of ['2028-02-27', '2028-02-31', '01.03.2028', '', null]) {
        await request('POST', '/orders', { ...order, date }, 400)
    }
    await request('POST', '/orders', { ...order, customer: '   ' }, 400)
    const { id } = await request<{ id: string }>('POST', '/orders', order, 201)
    assert.equal(typeof id, 'string')
    const findOrder = async () => (await state()).orders.find(o => o.id === id)
    assert.equal((await findOrder())?.customer, order.customer.trim())
    await request('PUT', '/orders/' + id, { ...order, id: 'test' }, 400)
    const edited = { customer: 'Андреев Вадим Олегович', date: tomorrow }
    assert.deepEqual(await request('PUT', '/orders/' + id, edited), { id })
    assert.deepEqual(await findOrder(), { ...edited, id, items: [] })
    await request('DELETE', '/orders/' + id, undefined, 204)
    assert.equal(await findOrder(), undefined)
    await request('DELETE', '/orders/' + id, undefined, 404)
})

test('Остаток учитывает все заказы, свой резерв можно использовать при изменении', async t => {
    const { request, state } = await setup(t)
    const { orders, products } = await state()
    const [first, second] = products
    const path = '/orders/' + orders[0].id + '/items'
    const input = { productId: first.id, quantity: first.available }
    for (const quantity of [-1, 0, '2', 1.5, null, 1e30]) {
        await request('POST', path, { ...input, quantity }, 400)
    }
    await request('POST', path, { ...input, productId: 'missing' }, 404)
    const { id } = await request<{ id: string }>('POST', path, input, 201)
    assert.equal(typeof id, 'string')
    const full = await state()
    assert.equal(full.products[0].available, 0)
    const result = await request<{ message: string }>(
        'POST',
        '/orders/' + orders[3].id + '/items',
        { ...input, quantity: 1 },
        409,
    )
    assert.match(result.message, /Доступно 0 шт/)
    await request('PUT', '/items/' + id, { ...input, quantity: first.available + 1 }, 409)
    await request('PUT', '/items/' + id, { productId: second.id, quantity: second.available + 1 }, 409)
    await request('PUT', '/items/' + id, { ...input, id: 'a' }, 400)
    assert.deepEqual(await state(), full)
    const updated = await request('PUT', '/items/' + id, { ...input, quantity: first.available - 1 })
    assert.deepEqual(updated, { id })
    assert.equal((await state()).products[0].available, 1)
    await request('PUT', '/items/' + id, { productId: second.id, quantity: 1 })
    assert.equal((await state()).products[0].available, first.available)
    assert.equal((await state()).products[1].available, second.available - 1)
    await request('DELETE', '/items/' + id, undefined, 204)
    assert.deepEqual((await state()).products, products)
})

test('Перенос сохраняет резерв и ID, удаление заказа освобождает весь резерв', async t => {
    const { request, state } = await setup(t)
    const { orders, products } = await state()
    const item = orders[0].items[0]
    const path = '/items/' + item.id + '/order'
    await request('PATCH', path, { orderId: orders[0].id }, 400)
    await request('PATCH', path, { orderId: 'missing' }, 404)
    const { id } = await request<{ id: string }>(
        'POST',
        '/orders',
        { customer: 'Заказчик', date: tomorrow },
        201,
    )
    assert.deepEqual(await request('PATCH', path, { orderId: id }), { id: item.id, orderId: id })
    const after = await state()
    assert.deepEqual(after.products, products)
    assert.ok(!after.orders[0].items.some(i => i.id === item.id))
    assert.deepEqual(after.orders.find(o => o.id === id)?.items, [{ ...item, orderId: id }])
    await request('DELETE', '/orders/' + id, undefined, 204)
    const before = products.find(p => p.id === item.productId)
    const afterRemoval = (await state()).products.find(p => p.id === item.productId)
    assert.ok(before && afterRemoval)
    assert.equal(afterRemoval.reserved, before.reserved - item.quantity)
    await request('DELETE', '/items/' + item.id, undefined, 404)
})

test('Смена дня: отгрузка только на сегодня, случайные поставки и защита от повтора', async t => {
    const { request, state } = await setup(t)
    const before = await state()
    const due = before.orders.filter(o => o.date === today)
    const report = await request<DayReport>('POST', '/days/advance', { date: today })
    assert.equal(report.ordersShipped, due.length)
    const after = await state()
    assert.equal(after.date, tomorrow)
    assert.deepEqual(
        after.orders,
        before.orders.filter(o => o.date > today),
    )
    for (const product of before.products) {
        const row = after.products.find(p => p.id === product.id)
        assert.ok(row)
        const shipped = due
            .flatMap(o => o.items)
            .reduce((sum, i) => sum + (i.productId === product.id ? i.quantity : 0), 0)
        const received = row.stock - product.stock + shipped
        assert.ok(received >= 1 && received <= 10)
        assert.equal(row.reserved, product.reserved - shipped)
        assert.equal(row.available, product.available + received)
        assert.ok(
            report.shipments.some(
                s =>
                    s.productId === product.id && s.received === received && s.shipped === shipped,
            ),
        )
    }
    await request('POST', '/days/advance', { date: today }, 409)
    await request('POST', '/orders', { customer: 'Просроченный', date: today }, 400)
    assert.deepEqual(await state(), after)
})

test('При запуске удаляются просроченные заказы и сохраняется выбранный рабочий день', async t => {
    const { restart, state, request } = await setup(t)
    const initial = await state()
    await restart(tomorrow)
    assert.deepEqual(
        (await state()).orders,
        initial.orders.filter(o => o.date >= tomorrow),
    )
    assert.deepEqual(
        (await state()).products.map(p => p.stock),
        initial.products.map(p => p.stock),
    )
    await request('POST', '/days/advance', { date: tomorrow })
    const saved = await state()
    assert.equal(saved.date, '2028-03-01')
    await restart(today)
    assert.deepEqual(await state(), saved)
})

test('При двух одновременных запросах на весь остаток проходит только один', async t => {
    const { state, url } = await setup(t)
    const {
        orders,
        products: [product],
    } = await state()
    const results = await Promise.all(
        orders.slice(0, 2).map(order =>
            fetch(url + '/orders/' + order.id + '/items', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ productId: product.id, quantity: product.available }),
            }),
        ),
    )
    assert.deepEqual(results.map(r => r.status).sort(), [201, 409])
    assert.equal((await state()).products[0].available, 0)
})

test('День без заказов всё равно приносит поставку. Новые заказы можно создать после очистки списка', async t => {
    const { request, state } = await setup(t)
    const initial = await state()
    for (const order of initial.orders) {
        await request('DELETE', '/orders/' + order.id, undefined, 204)
    }
    const empty = await state()
    assert.ok(empty.products.every(p => p.reserved === 0 && p.available === p.stock))
    const report = await request<DayReport>('POST', '/days/advance', { date: today })
    assert.equal(report.ordersShipped, 0)
    const after = await state()
    assert.deepEqual(after.orders, [])
    assert.ok(after.products.every((p, index) => p.stock > empty.products[index].stock))
    const { id } = await request<{ id: string }>(
        'POST',
        '/orders',
        { customer: 'Иванов Иван Иванович', date: tomorrow },
        201,
    )
    assert.ok(!initial.orders.some(o => o.id === id))
})

test('Проверка готовности подтверждает доступ к базе данных', async t => {
    const { request } = await setup(t)

    assert.deepEqual(await request('GET', '/health'), { status: 'ok' })
})

test('Ошибка записи даты откатывает списание, поставку и удаление заказов', async t => {
    const { app, state, request } = await setup(t)
    const source = app.get(DataSource)
    const before = await state()

    // Ограничение действует только во временной схеме теста, на последнем UPDATE транзакции.
    await source.query("ALTER TABLE calendar ADD CONSTRAINT fixed_day CHECK (day = DATE '2028-02-28')")
    try {
        await assert.rejects(app.get(WarehouseService).advance(today), error =>
            error instanceof QueryFailedError && error.message.includes('fixed_day'),
        )
        assert.deepEqual(await state(), before)
    } finally {
        await source.query('ALTER TABLE calendar DROP CONSTRAINT fixed_day')
    }

    await request('POST', '/days/advance', { date: today })
    assert.equal((await state()).date, tomorrow)
})

test('При двух одновременных переходах день меняется только один раз', async t => {
    const { state, url } = await setup(t)
    const advance = () =>
        fetch(url + '/days/advance', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ date: today }),
        })

    const responses = await Promise.all([advance(), advance()])
    assert.deepEqual(responses.map(response => response.status).sort(), [200, 409])
    assert.equal((await state()).date, tomorrow)
})
