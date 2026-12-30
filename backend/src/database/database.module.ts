import { localDay } from '../common/dates'
import { Module } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { TypeOrmModule } from '@nestjs/typeorm'
import { databaseConfig } from '../config/database.config'
import { DatabaseService } from './database.service'

@Module({
    imports: [TypeOrmModule.forRootAsync({ inject: [ConfigService], useFactory: databaseConfig })],
    providers: [DatabaseService, { provide: 'START_DATE', useFactory: () => localDay() }],
    exports: [DatabaseService],
})
export class DatabaseModule {}
