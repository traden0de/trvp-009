import { Body, Controller, Delete, HttpCode, Param, Post, Put } from '@nestjs/common'
import {
    ApiBadRequestResponse,
    ApiCreatedResponse,
    ApiNoContentResponse,
    ApiNotFoundResponse,
    ApiOkResponse,
    ApiOperation,
    ApiParam,
    ApiTags,
} from '@nestjs/swagger'

import { BadRequestDto, NotFoundDto } from '../../common/api-error.dto'
import { OrderDto, OrderIdDto } from './dto/order.dto'
import { OrdersService } from './orders.service'

@ApiTags('Заказы')
@Controller('orders')
export class OrdersController {
    constructor(private readonly orders: OrdersService) {}

    @Post()
    @ApiOperation({ summary: 'Создать заказ' })
    @ApiCreatedResponse({ type: OrderIdDto, description: 'Заказ создан' })
    @ApiBadRequestResponse({ type: BadRequestDto, description: 'Ошибка полей или дата раньше рабочего дня' })
    create(@Body() body: OrderDto) {
        return this.orders.save(body)
    }

    @Put(':id')
    @ApiOperation({ summary: 'Изменить заказчика и дату заказа' })
    @ApiParam({ name: 'id', description: 'ID заказа', example: 'ЗК-1001' })
    @ApiOkResponse({ type: OrderIdDto, description: 'Заказ изменён, ID сохранён' })
    @ApiBadRequestResponse({ type: BadRequestDto, description: 'Ошибка полей или дата раньше рабочего дня' })
    @ApiNotFoundResponse({ type: NotFoundDto, description: 'Заказ не найден' })
    update(@Param('id') id: string, @Body() body: OrderDto) {
        return this.orders.save(body, id)
    }

    @Delete(':id')
    @HttpCode(204)
    @ApiOperation({ summary: 'Удалить заказ и освободить резерв' })
    @ApiParam({ name: 'id', description: 'ID заказа', example: 'ЗК-1001' })
    @ApiNoContentResponse({ description: 'Заказ удалён, резерв освобождён' })
    @ApiNotFoundResponse({ type: NotFoundDto, description: 'Заказ не найден' })
    remove(@Param('id') id: string) {
        return this.orders.remove(id)
    }
}
