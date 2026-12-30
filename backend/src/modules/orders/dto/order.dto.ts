import { ApiProperty } from '@nestjs/swagger'
import { Transform } from 'class-transformer'
import { IsDateString, IsString, Length, Matches } from 'class-validator'

export class OrderDto {
    @ApiProperty({ example: 'Иванов Иван Иванович', minLength: 1, maxLength: 120 })
    @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
    @IsString()
    @Length(1, 120, { message: 'Укажите ФИО длиной от 1 до 120 символов.' })
    customer!: string

    @ApiProperty({ format: 'date', description: 'Дата заказа не раньше рабочего дня' })
    @Matches(/^\d{4}-\d{2}-\d{2}$/, { message: 'Формат даты — ГГГГ-ММ-ДД.' })
    @IsDateString({ strict: true }, { message: 'Некорректная дата заказа.' })
    date!: string
}

export class OrderIdDto {
    @ApiProperty({ example: 'ЗК-1001', description: 'ID заказа' })
    id!: string
}
