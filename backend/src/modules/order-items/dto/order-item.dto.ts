import { ApiProperty } from '@nestjs/swagger'
import { IsInt, IsNotEmpty, IsString, Max, Min } from 'class-validator'

export class OrderItemDto {
    @ApiProperty({ example: 'KB-101', minLength: 1 })
    @IsString()
    @IsNotEmpty({ message: 'Выберите товар.' })
    productId!: string

    @ApiProperty({ type: 'integer', minimum: 1, maximum: 2147483647, example: 2 })
    @IsInt({ message: 'Количество должно быть целым числом.' })
    @Min(1, { message: 'Количество должно быть больше нуля.' })
    @Max(2147483647, { message: 'Слишком большое количество.' })
    quantity!: number
}

export class TransferDto {
    @ApiProperty({ example: 'ЗК-1002', minLength: 1 })
    @IsString()
    @IsNotEmpty({ message: 'Выберите заказ.' })
    orderId!: string
}

export class OrderItemIdDto {
    @ApiProperty({ example: 'П-1001', description: 'ID позиции' })
    id!: string
}

export class TransferResultDto extends OrderItemIdDto {
    @ApiProperty({ example: 'ЗК-1002', description: 'ID заказа после переноса' })
    orderId!: string
}
