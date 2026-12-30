import type { ConfigService } from '@nestjs/config'
import type { TypeOrmModuleOptions } from '@nestjs/typeorm'

import { Calendar } from '../database/entities/calendar.entity'
import { InitialWarehouse1798500000000 } from '../database/migrations/1798500000000-initial-warehouse'
import { Order } from '../modules/orders/entities/order.entity'
import { OrderItem } from '../modules/order-items/entities/order-item.entity'
import { Inventory } from '../modules/products/entities/inventory.entity'
import { Product } from '../modules/products/entities/product.entity'

export function databaseConfig(config: ConfigService): TypeOrmModuleOptions {
    const schema = config.get<string>('DB_SCHEMA', 'trvp_009')

    if (!/^[a-z][a-z0-9_]{0,62}$/.test(schema)) {
        throw new Error('Некорректный DB_SCHEMA')
    }

    const url = config.get<string>('DATABASE_URL')

    return {
        type: 'postgres',
        ...(url
            ? { url }
            : {
                    host: config.get<string>('DB_HOST', '127.0.0.1'),
                    port: Number(config.get('DB_PORT', 5433)),
                    username: config.get<string>('DB_USER', 'warehouse'),
                    password: config.get<string>('DB_PASSWORD', 'warehouse_local'),
                    database: config.get<string>('DB_NAME', 'warehouse'),
                }),
        schema,
        extra: { options: `-c search_path=${schema} -c datestyle=ISO,MDY` },
        synchronize: false,
        entities: [Calendar, Order, OrderItem, Product, Inventory],
        migrations: [InitialWarehouse1798500000000],
        retryAttempts: 3,
    }
}
