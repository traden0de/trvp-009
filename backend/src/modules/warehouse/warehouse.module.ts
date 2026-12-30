import { Module } from '@nestjs/common'
import { DatabaseModule } from '../../database/database.module'
import { OrdersModule } from '../orders/orders.module'
import { ProductsModule } from '../products/products.module'
import { WarehouseController } from './warehouse.controller'
import { WarehouseService } from './warehouse.service'

@Module({
    imports: [DatabaseModule, OrdersModule, ProductsModule],
    controllers: [WarehouseController],
    providers: [WarehouseService],
})
export class WarehouseModule {}
