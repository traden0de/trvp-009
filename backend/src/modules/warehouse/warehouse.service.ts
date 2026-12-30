import { ConflictException, Injectable } from '@nestjs/common'
import { DataSource } from 'typeorm'

import { addDays } from '../../common/dates'
import { DatabaseService } from '../../database/database.service'
import { Calendar } from '../../database/entities/calendar.entity'
import { OrdersService } from '../orders/orders.service'
import { ProductsService } from '../products/products.service'
import { sumByProduct } from './shipment'

import type { DayReport, WarehouseState } from './dto/warehouse.dto'

@Injectable()
export class WarehouseService {
    constructor(
        private readonly source: DataSource,
        private readonly database: DatabaseService,
        private readonly orders: OrdersService,
        private readonly products: ProductsService,
    ) {}

    async health() {
        await this.source.query('SELECT 1')

        return { status: 'ok' }
    }

    state(): Promise<WarehouseState> {
        return this.source.transaction('REPEATABLE READ', async manager => {
            const { day } = await manager.findOneByOrFail(Calendar, { id: 1 })
            const orders = await this.orders.list(manager)
            const products = await this.products.inventory(manager)

            return { date: day, orders, products }
        })
    }

    advance(expected: string): Promise<DayReport> {
        return this.database.write(async (manager, day) => {
            if (expected !== day) {
                throw new ConflictException('Рабочая дата уже изменилась. Обновите список заказов.')
            }

            const due = await this.orders.dueOn(manager, day)
            const shipments = await this.products.shipAndReceive(manager, sumByProduct(due))
            await this.orders.removeShipped(manager, day)

            const date = addDays(day, 1)
            await manager.update(Calendar, 1, { day: date })

            return { date, ordersShipped: due.length, shipments }
        })
    }
}
