import { ApiProperty } from '@nestjs/swagger'
import { Column, Entity, OneToMany, PrimaryColumn, type Relation } from 'typeorm'
import { OrderItem } from '../../order-items/entities/order-item.entity'

@Entity('orders')
export class Order {
    @ApiProperty({ example: 'ЗК-1001', readOnly: true })
    @PrimaryColumn('text', { default: () => "'ЗК-' || nextval('order_number')" })
    id!: string

    @ApiProperty()
    @Column('varchar', { length: 120 })
    customer!: string

    @ApiProperty({ format: 'date' })
    @Column('date')
    date!: string

    @ApiProperty({ type: () => [OrderItem] })
    @OneToMany(() => OrderItem, item => item.order)
    items!: Relation<OrderItem[]>
}
