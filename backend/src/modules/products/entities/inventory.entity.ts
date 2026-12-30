import { ApiProperty } from '@nestjs/swagger'
import { ViewColumn, ViewEntity } from 'typeorm'

@ViewEntity({ name: 'inventory', synchronize: false })
export class Inventory {
    @ApiProperty({ example: 'KB-101' })
    @ViewColumn()
    id!: string

    @ApiProperty()
    @ViewColumn()
    name!: string

    @ApiProperty()
    @ViewColumn()
    stock!: number

    @ApiProperty()
    @ViewColumn()
    reserved!: number

    @ApiProperty()
    @ViewColumn()
    available!: number
}
