import { ApiProperty } from '@nestjs/swagger'
import { Column, Entity, JoinColumn, ManyToOne, PrimaryColumn, type Relation } from 'typeorm'
import { Order } from '../../orders/entities/order.entity'
import { Product } from '../../products/entities/product.entity'

@Entity('items')
export class OrderItem {
    @ApiProperty({ example: 'П-1001', readOnly: true })
    @PrimaryColumn('text', { default: () => "'П-' || nextval('item_number')" })
    id!: string

    @ApiProperty()
    @Column('text', { name: 'order_id' })
    orderId!: string

    @ApiProperty()
    @Column('text', { name: 'product_id' })
    productId!: string

    @ApiProperty()
    @Column('integer')
    quantity!: number

    @ManyToOne(() => Order, order => order.items, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'order_id' })
    order!: Relation<Order>

    @ManyToOne(() => Product)
    @JoinColumn({ name: 'product_id' })
    product!: Relation<Product>
}
