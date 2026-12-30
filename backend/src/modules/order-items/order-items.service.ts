import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common'
import type { EntityManager } from 'typeorm'

import { DatabaseService } from '../../database/database.service'
import { OrdersService } from '../orders/orders.service'
import { ProductsService } from '../products/products.service'
import { OrderItem } from './entities/order-item.entity'

import type { OrderItemDto } from './dto/order-item.dto'

@Injectable()
export class OrderItemsService {
    constructor(
        private readonly database: DatabaseService,
        private readonly orders: OrdersService,
        private readonly products: ProductsService,
    ) {}

    private async find(manager: EntityManager, id: string) {
        const item = await manager.findOneBy(OrderItem, { id })

        if (!item) {
            throw new NotFoundException('Позиция не найдена.')
        }

        return item
    }

    create(orderId: string, input: OrderItemDto) {
        return this.database.write(async manager => {
            await this.orders.require(manager, orderId)
            await this.products.checkStock(manager, input.productId, input.quantity)

            const item = await manager.save(OrderItem, { ...input, orderId })

            return { id: item.id }
        })
    }

    update(id: string, input: OrderItemDto) {
        return this.database.write(async manager => {
            const current = await this.find(manager, id)
            const ownReserve = current.productId === input.productId ? current.quantity : 0

            await this.products.checkStock(manager, input.productId, input.quantity, ownReserve)
            await manager.update(OrderItem, id, input)

            return { id }
        })
    }

    transfer(id: string, orderId: string) {
        return this.database.write(async manager => {
            const current = await this.find(manager, id)

            if (current.orderId === orderId) {
                throw new BadRequestException('Выберите другой заказ.')
            }

            await this.orders.require(manager, orderId)
            await manager.update(OrderItem, id, { orderId })

            return { id, orderId }
        })
    }

    remove(id: string) {
        return this.database.write(async manager => {
            const result = await manager.delete(OrderItem, id)

            if (!result.affected) {
                throw new NotFoundException('Позиция не найдена.')
            }
        })
    }
}
