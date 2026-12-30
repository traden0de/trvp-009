import type { Order } from '@/shared/api/types'

export function positions(n: number) {
    if (n % 100 >= 11 && n % 100 <= 14) return n + ' позиций'
    if (n % 10 === 1) return n + ' позиция'
    if (n % 10 >= 2 && n % 10 <= 4) return n + ' позиции'
    return n + ' позиций'
}

export function units(order: Order) {
    return order.items.reduce((sum, item) => sum + item.quantity, 0)
}
