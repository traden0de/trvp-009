import type { EntityManager } from 'typeorm'
import { addDays } from '../../common/dates'
import { Order } from '../../modules/orders/entities/order.entity'
import { OrderItem } from '../../modules/order-items/entities/order-item.entity'
import { Product } from '../../modules/products/entities/product.entity'

const products: [string, string, number][] = [
    ['KB-101', 'Клавиатура Logitech K380', 32],
    ['MS-102', 'Мышь Logitech M650', 45],
    ['MN-103', 'Монитор Xiaomi 27″', 16],
    ['HP-104', 'Наушники Sony WH-CH520', 26],
    ['CB-105', 'Кабель USB-C, 1 м', 90],
    ['CH-106', 'Адаптер питания 65 Вт', 40],
    ['HB-107', 'USB-хаб Baseus 6 в 1', 18],
    ['SD-108', 'SSD Samsung 1 ТБ', 12],
    ['WC-109', 'Веб-камера Logitech C920', 20],
    ['LP-110', 'Ноутбук Lenovo IdeaPad 15', 10],
    ['SP-111', 'Колонка JBL Go 4', 15],
    ['RT-112', 'Роутер TP-Link Archer C6', 24],
]

const orders: [string, number, [string, number][]][] = [
    [
        'Иванов Алексей Сергеевич',
        0,
        [
            ['KB-101', 3],
            ['MS-102', 5],
            ['MN-103', 2],
        ],
    ],
    [
        'Смирнова Анна Игоревна',
        0,
        [
            ['HP-104', 4],
            ['CB-105', 12],
        ],
    ],
    [
        'Кузнецов Дмитрий Олегович',
        0,
        [
            ['LP-110', 6],
            ['MS-102', 6],
            ['HB-107', 2],
            ['CH-106', 4],
        ],
    ],
    ['Волкова Мария Андреевна', 1, [['SD-108', 8]]],
    [
        'Орлов Михаил Петрович',
        1,
        [
            ['WC-109', 3],
            ['MN-103', 1],
            ['KB-101', 2],
        ],
    ],
    [
        'Соколова Дарья Павловна',
        2,
        [
            ['SP-111', 4],
            ['HP-104', 3],
        ],
    ],
    [
        'Фёдоров Никита Ильич',
        3,
        [
            ['LP-110', 2],
            ['CH-106', 2],
            ['HB-107', 2],
        ],
    ],
    [
        'Павлова Елена Романовна',
        5,
        [
            ['RT-112', 5],
            ['CB-105', 8],
        ],
    ],
]

export async function seed(manager: EntityManager, day: string) {
    await manager.insert(
        Product,
        products.map(([id, name, stock]) => ({ id, name, stock })),
    )
    for (const [customer, offset, items] of orders) {
        const order = await manager.save(Order, { customer, date: addDays(day, offset) })
        await manager.insert(
            OrderItem,
            items.map(([productId, quantity]) => ({ orderId: order.id, productId, quantity })),
        )
    }
}
