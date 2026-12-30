import { Body, Controller, Get, HttpCode, Post } from '@nestjs/common'
import {
    ApiBadRequestResponse,
    ApiConflictResponse,
    ApiOkResponse,
    ApiOperation,
    ApiTags,
} from '@nestjs/swagger'

import { BadRequestDto, ConflictDto } from '../../common/api-error.dto'
import { AdvanceDayDto, DayReport, HealthDto, WarehouseState } from './dto/warehouse.dto'
import { WarehouseService } from './warehouse.service'

@ApiTags('Склад')
@Controller()
export class WarehouseController {
    constructor(private readonly warehouse: WarehouseService) {}

    @Get('health')
    @ApiOperation({ summary: 'Проверить подключение к базе' })
    @ApiOkResponse({ type: HealthDto, description: 'База данных доступна' })
    health() {
        return this.warehouse.health()
    }

    @Get('warehouse')
    @ApiOperation({ summary: 'Получить рабочую дату, заказы и остатки' })
    @ApiOkResponse({ type: WarehouseState, description: 'Согласованный снимок склада' })
    state() {
        return this.warehouse.state()
    }

    @Post('days/advance')
    @HttpCode(200)
    @ApiOperation({ summary: 'Отгрузить заказы, пополнить склад и сменить дату' })
    @ApiOkResponse({ type: DayReport, description: 'Новая рабочая дата и отчёт по каждому товару' })
    @ApiBadRequestResponse({ type: BadRequestDto, description: 'Некорректная рабочая дата или лишние поля' })
    @ApiConflictResponse({ type: ConflictDto, description: 'Рабочая дата уже изменилась' })
    advance(@Body() body: AdvanceDayDto) {
        return this.warehouse.advance(body.date)
    }
}
