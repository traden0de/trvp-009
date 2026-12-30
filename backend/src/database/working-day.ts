import { LessThan, type EntityManager } from 'typeorm'

import { Order } from '../modules/orders/entities/order.entity'
import { Calendar } from './entities/calendar.entity'
import { seed } from './seeds/warehouse.seed'

export function lockDay(manager: EntityManager) {
    return manager.findOneOrFail(Calendar, {
        where: { id: 1 },
        lock: { mode: 'pessimistic_write' },
    })
}

export async function initializeDay(manager: EntityManager, today: string) {
    const inserted = await manager
        .createQueryBuilder()
        .insert()
        .into(Calendar)
        .values({ id: 1, day: today })
        .orIgnore()
        .returning('id')
        .execute()

    if (inserted.raw.length) {
        await seed(manager, today)
    }

    const calendar = await lockDay(manager)

    if (today > calendar.day) {
        calendar.day = today
        await manager.save(calendar)
    }

    await manager.delete(Order, { date: LessThan(calendar.day) })
}
