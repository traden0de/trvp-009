import { Module } from '@nestjs/common'
import { ConfigModule } from '@nestjs/config'
import { DatabaseModule } from './database/database.module'
import { OrderItemsModule } from './modules/order-items/order-items.module'
import { OrdersModule } from './modules/orders/orders.module'
import { ProductsModule } from './modules/products/products.module'
import { WarehouseModule } from './modules/warehouse/warehouse.module'

@Module({
    imports: [
        ConfigModule.forRoot({ isGlobal: true }),
        DatabaseModule,
        ProductsModule,
        OrdersModule,
        OrderItemsModule,
        WarehouseModule,
    ],
})
export class AppModule {}
