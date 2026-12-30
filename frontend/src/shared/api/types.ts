export interface OrderInput {
    customer: string
    date: string
}

export interface ItemInput {
    productId: string
    quantity: number
}

export interface OrderItem extends ItemInput {
    id: string
    orderId: string
}

export interface Order extends OrderInput {
    id: string
    items: OrderItem[]
}

export interface Product {
    id: string
    name: string
    stock: number
    reserved: number
    available: number
}

export interface WarehouseState {
    date: string
    orders: Order[]
    products: Product[]
}

export interface DayReport {
    date: string
    ordersShipped: number
    shipments: { productId: string; shipped: number; received: number }[]
}
