import type { OrderItem } from '../order-items/entities/order-item.entity'

interface ShipmentOrder {
    items: ReadonlyArray<Pick<OrderItem, 'productId' | 'quantity'>>
}

export function sumByProduct(orders: readonly ShipmentOrder[]) {
    const quantities = new Map<string, number>()

    for (const order of orders) {
        for (const { productId, quantity } of order.items) {
            const total = quantities.get(productId) ?? 0
            quantities.set(productId, total + quantity)
        }
    }

    return quantities
}
