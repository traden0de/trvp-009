import assert from 'node:assert/strict'
import { test } from 'node:test'

import { availableForItem, itemSchema, stepQuantity } from '../src/features/edit-item/model.ts'
import { orderSchema } from '../src/features/edit-order/schema.ts'
import { selectOrders } from '../src/pages/OrdersPage/model/selectOrders.ts'

const today = '2028-02-28'
const orders = [
    { id: 'ЗК-1', customer: 'Иванов', date: today, items: [] },
    { id: 'ЗК-2', customer: 'Иванова', date: '2028-02-29', items: [] },
    { id: 'ЗК-3', customer: 'Орлов', date: today, items: [] },
]
const selection = { today, query: '', filter: 'all', selectedId: 'ЗК-2' }

test('Фильтр и поиск по ФИО работают вместе, счётчик учитывает все заказы', () => {
    const view = selectOrders(orders, { ...selection, query: ' ИВАНОВ ', filter: 'later' })

    assert.deepEqual(view.shown, [orders[1]])
    assert.equal(view.selected, orders[1])
    assert.equal(view.todayCount, 2)
})

test('Поиск по ID выбирает первый видимый заказ и корректно обрабатывает пустой список', () => {
    assert.equal(selectOrders(orders, selection).selected, orders[1])
    assert.equal(selectOrders(orders, { ...selection, query: 'зк-3' }).selected, orders[2])
    assert.equal(selectOrders(orders, { ...selection, filter: 'today' }).selected, orders[0])
    assert.equal(selectOrders(orders, { ...selection, query: 'нет' }).selected, undefined)
    assert.equal(selectOrders([], selection).selected, undefined)
})

test('Форма заказа проверяет границы рабочего дня, реальную дату и имя', () => {
    const schema = orderSchema(today)
    const order = { customer: ' Иванов ', date: today }

    assert.equal(schema.parse(order).customer, 'Иванов')
    assert.ok(schema.safeParse({ ...order, date: '2028-02-29' }).success)
    assert.ok(!schema.safeParse({ ...order, date: '2028-02-27' }).success)
    assert.ok(!schema.safeParse({ ...order, date: '2028-02-30' }).success)
    assert.ok(!schema.safeParse({ ...order, customer: ' ' }).success)
    assert.ok(!schema.safeParse({ ...order, customer: 'а'.repeat(121) }).success)
})

test('В форме доступен собственный резерв только при выборе того же товара', () => {
    const product = { id: 'A', name: 'Мышь', stock: 10, reserved: 8, available: 2 }
    const item = { id: '1', orderId: 'ЗК-1', productId: 'A', quantity: 3 }

    assert.equal(availableForItem(product), 2)
    assert.equal(availableForItem(product, item), 5)
    assert.equal(availableForItem({ ...product, id: 'B' }, item), 2)
})

test('Выбор товара обязателен, количество целое положительное, шаг ограничен снизу', () => {
    assert.ok(!itemSchema.safeParse({ productId: '', quantity: 1 }).success)
    assert.ok(itemSchema.safeParse({ productId: 'A', quantity: 1 }).success)

    for (const quantity of [NaN, 0, -1, 0.1]) {
        assert.ok(!itemSchema.safeParse({ productId: 'A', quantity }).success)
    }

    assert.equal(stepQuantity(NaN, 1), 1)
    assert.equal(stepQuantity(1, -1), 1)
    assert.equal(stepQuantity(2, 1), 3)
})
