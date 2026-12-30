import type { Order, OrderItem } from '@/shared/api/types'

export type OrderAction =
    | { type: 'editOrder' | 'deleteOrder'; order: Order }
    | { type: 'editItem'; order: Order; item?: OrderItem }
    | { type: 'transfer' | 'deleteItem'; item: OrderItem; productName: string }
