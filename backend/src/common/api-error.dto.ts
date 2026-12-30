import { ApiProperty } from '@nestjs/swagger'

export class BadRequestDto {
    @ApiProperty({ type: 'integer', enum: [400] })
    statusCode!: number

    @ApiProperty({ enum: ['Bad Request'] })
    error!: string

    @ApiProperty({
        description: 'Сообщение бизнес-правила или список ошибок валидации полей',
        oneOf: [
            { type: 'string' },
            { type: 'array', items: { type: 'string' } },
        ],
    })
    message!: string | string[]
}

export class NotFoundDto {
    @ApiProperty({ type: 'integer', enum: [404] })
    statusCode!: number

    @ApiProperty({ enum: ['Not Found'] })
    error!: string

    @ApiProperty({ description: 'Какой объект не найден' })
    message!: string
}

export class ConflictDto {
    @ApiProperty({ type: 'integer', enum: [409] })
    statusCode!: number

    @ApiProperty({ enum: ['Conflict'] })
    error!: string

    @ApiProperty({ description: 'Причина конфликта с текущим состоянием склада' })
    message!: string
}
