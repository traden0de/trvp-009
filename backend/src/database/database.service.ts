import { Inject, Injectable, type OnModuleInit } from '@nestjs/common'
import { DataSource, type EntityManager } from 'typeorm'

import { initializeDay, lockDay } from './working-day'

@Injectable()
export class DatabaseService implements OnModuleInit {
    constructor(
        private readonly source: DataSource,
        @Inject('START_DATE') private readonly today: string,
    ) {}

    async onModuleInit() {
        const schema = this.source.driver.schema

        if (!schema) {
            throw new Error('Не задана схема базы данных.')
        }

        await this.source.query(`CREATE SCHEMA IF NOT EXISTS "${schema}"`)
        await this.source.runMigrations()
        await this.startDay(this.today)
    }

    async startDay(today: string) {
        await this.source.transaction(manager => initializeDay(manager, today))
    }

    // Смена дня и резервирование используют одну блокировку до завершения транзакции.
    write<T>(operation: (manager: EntityManager, day: string) => Promise<T>) {
        return this.source.transaction(async manager => {
            const { day } = await lockDay(manager)

            return operation(manager, day)
        })
    }
}
