import { ConflictException, Injectable, NotFoundException } from '@nestjs/common'
import type { EntityManager } from 'typeorm'

import { Inventory } from './entities/inventory.entity'
import { Product } from './entities/product.entity'

function planMovement(product: Product, shipped: number) {
    const received = 1 + Math.floor(Math.random() * 10)

    return {
        stock: product.stock - shipped + received,
        shipment: { productId: product.id, shipped, received },
    }
}

@Injectable()
export class ProductsService {
    inventory(manager: EntityManager) {
        return manager.getRepository(Inventory).find({ order: { name: 'ASC' } })
    }

    async checkStock(manager: EntityManager, id: string, quantity: number, reservedByItem = 0) {
        const product = await manager.findOneBy(Inventory, { id })

        if (!product) {
            throw new NotFoundException('Товар не найден.')
        }

        const available = product.available + reservedByItem

        if (quantity > available) {
            throw new ConflictException(
                `Недостаточно товара «${product.name}». Доступно ${available} шт., запрошено ${quantity} шт.`,
            )
        }
    }

    async shipAndReceive(manager: EntityManager, outgoing: ReadonlyMap<string, number>) {
        const repository = manager.getRepository(Product)
        const products = await repository.find({ order: { id: 'ASC' } })
        const movements = products.map(product => planMovement(product, outgoing.get(product.id) ?? 0))

        for (const { shipment, stock } of movements) {
            await repository.update(shipment.productId, { stock })
        }

        return movements.map(movement => movement.shipment)
    }
}
