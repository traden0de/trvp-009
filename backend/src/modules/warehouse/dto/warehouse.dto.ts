import { ApiProperty } from '@nestjs/swagger'
import { IsDateString, Matches } from 'class-validator'

import { Inventory } from '../../products/entities/inventory.entity'
import { Order } from '../../orders/entities/order.entity'

export class HealthDto {
    @ApiProperty({ enum: ['ok'], example: 'ok' })
    status!: string
}

export class AdvanceDayDto {
    @ApiProperty({ format: 'date', description: 'Рабочая дата перед переходом' })
    @IsDateString({ strict: true })
    @Matches(/^\d{4}-\d{2}-\d{2}$/)
    date!: string
}

export class WarehouseState {
    @ApiProperty({ format: 'date' })
    date!: string

    @ApiProperty({ type: [Order] })
    orders!: Order[]

    @ApiProperty({ type: [Inventory] })
    products!: Inventory[]
}

class Shipment {
    @ApiProperty({ example: 'KB-101' })
    productId!: string

    @ApiProperty({ type: 'integer', minimum: 0, example: 3 })
    shipped!: number

    @ApiProperty({ type: 'integer', minimum: 1, maximum: 10, example: 5 })
    received!: number
}

export class DayReport {
    @ApiProperty({ format: 'date' })
    date!: string

    @ApiProperty({ type: 'integer', minimum: 0, example: 3 })
    ordersShipped!: number

    @ApiProperty({ type: [Shipment] })
    shipments!: Shipment[]
}
