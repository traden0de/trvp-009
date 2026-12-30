import { Module } from '@nestjs/common'
import { DatabaseModule } from '../../database/database.module'
import { ProductsModule } from '../products/products.module'
import { OrdersModule } from '../orders/orders.module'
import { OrderItemsController } from './order-items.controller'
import { OrderItemsService } from './order-items.service'

@Module({
    imports: [DatabaseModule, OrdersModule, ProductsModule],
    controllers: [OrderItemsController],
    providers: [OrderItemsService],
})
export class OrderItemsModule {}
