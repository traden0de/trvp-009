import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common'
import type { EntityManager } from 'typeorm'

import { DatabaseService } from '../../database/database.service'
import { Order } from './entities/order.entity'

import type { OrderDto } from './dto/order.dto'

@Injectable()
export class OrdersService {
    constructor(private readonly database: DatabaseService) {}

    list(manager: EntityManager) {
        return manager.getRepository(Order).find({
            relations: { items: true },
            order: { date: 'ASC', id: 'ASC', items: { id: 'ASC' } },
        })
    }

    dueOn(manager: EntityManager, date: string) {
        return manager.find(Order, {
            where: { date },
            relations: { items: true },
        })
    }

    removeShipped(manager: EntityManager, date: string) {
        return manager.delete(Order, { date })
    }

    async require(manager: EntityManager, id: string) {
        if (!(await manager.existsBy(Order, { id }))) {
            throw new NotFoundException('Заказ не найден.')
        }
    }

    save(input: OrderDto, id?: string) {
        return this.database.write(async (manager, day) => {
            if (input.date < day) {
                throw new BadRequestException('Выберите текущую или будущую дату заказа.')
            }

            const orders = manager.getRepository(Order)

            if (id) {
                const result = await orders.update(id, input)

                if (!result.affected) {
                    throw new NotFoundException('Заказ не найден.')
                }

                return { id }
            }

            const created = await orders.save(orders.create(input))

            return { id: created.id }
        })
    }

    remove(id: string) {
        return this.database.write(async manager => {
            const result = await manager.delete(Order, id)

            if (!result.affected) {
                throw new NotFoundException('Заказ не найден.')
            }
        })
    }
}
