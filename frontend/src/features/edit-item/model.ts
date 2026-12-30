import { z } from 'zod'

import type { OrderItem, Product } from '@/shared/api/types'

export const itemSchema = z.object({
    productId: z.string().min(1, 'Выберите товар.'),
    quantity: z
        .number('Укажите количество.')
        .int('Укажите целое число.')
        .positive('Укажите количество больше нуля.'),
})

export function availableForItem(product: Product, item?: OrderItem) {
    const ownReserve = item?.productId === product.id ? item.quantity : 0

    return product.available + ownReserve
}

export function stepQuantity(quantity: number, delta: number) {
    return Math.max(1, (quantity || 0) + delta)
}
