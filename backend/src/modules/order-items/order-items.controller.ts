import { Body, Controller, Delete, HttpCode, Param, Patch, Post, Put } from '@nestjs/common'
import {
    ApiBadRequestResponse,
    ApiConflictResponse,
    ApiCreatedResponse,
    ApiNoContentResponse,
    ApiNotFoundResponse,
    ApiOkResponse,
    ApiOperation,
    ApiParam,
    ApiTags,
} from '@nestjs/swagger'

import { BadRequestDto, ConflictDto, NotFoundDto } from '../../common/api-error.dto'
import { OrderItemDto, OrderItemIdDto, TransferDto, TransferResultDto } from './dto/order-item.dto'
import { OrderItemsService } from './order-items.service'

@ApiTags('Позиции')
@Controller()
export class OrderItemsController {
    constructor(private readonly items: OrderItemsService) {}

    @Post('orders/:id/items')
    @ApiOperation({ summary: 'Добавить позицию в заказ' })
    @ApiParam({ name: 'id', description: 'ID заказа', example: 'ЗК-1001' })
    @ApiCreatedResponse({ type: OrderItemIdDto, description: 'Позиция добавлена' })
    @ApiBadRequestResponse({ type: BadRequestDto, description: 'Некорректные данные позиции' })
    @ApiNotFoundResponse({ type: NotFoundDto, description: 'Заказ или товар не найден' })
    @ApiConflictResponse({ type: ConflictDto, description: 'Недостаточно товара для резерва' })
    create(@Param('id') orderId: string, @Body() body: OrderItemDto) {
        return this.items.create(orderId, body)
    }

    @Put('items/:id')
    @ApiOperation({ summary: 'Заменить товар или изменить количество' })
    @ApiParam({ name: 'id', description: 'ID позиции', example: 'П-1001' })
    @ApiOkResponse({ type: OrderItemIdDto, description: 'Позиция изменена, ID сохранён' })
    @ApiBadRequestResponse({ type: BadRequestDto, description: 'Некорректные данные позиции' })
    @ApiNotFoundResponse({ type: NotFoundDto, description: 'Позиция или товар не найден' })
    @ApiConflictResponse({ type: ConflictDto, description: 'Недостаточно товара с учётом резерва позиции' })
    update(@Param('id') id: string, @Body() body: OrderItemDto) {
        return this.items.update(id, body)
    }

    @Patch('items/:id/order')
    @ApiOperation({ summary: 'Перенести позицию с сохранением ID' })
    @ApiParam({ name: 'id', description: 'ID позиции', example: 'П-1001' })
    @ApiOkResponse({ type: TransferResultDto, description: 'Позиция перенесена, резерв сохранён' })
    @ApiBadRequestResponse({ type: BadRequestDto, description: 'Некорректные поля или выбран текущий заказ' })
    @ApiNotFoundResponse({ type: NotFoundDto, description: 'Позиция или целевой заказ не найден' })
    transfer(@Param('id') id: string, @Body() body: TransferDto) {
        return this.items.transfer(id, body.orderId)
    }

    @Delete('items/:id')
    @HttpCode(204)
    @ApiOperation({ summary: 'Удалить позицию' })
    @ApiParam({ name: 'id', description: 'ID позиции', example: 'П-1001' })
    @ApiNoContentResponse({ description: 'Позиция удалена, резерв освобождён' })
    @ApiNotFoundResponse({ type: NotFoundDto, description: 'Позиция не найдена' })
    remove(@Param('id') id: string) {
        return this.items.remove(id)
    }
}
