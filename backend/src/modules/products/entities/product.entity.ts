import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('products')
export class Product {
    @PrimaryColumn('text')
    id!: string

    @Column('text', { unique: true })
    name!: string

    @Column('integer')
    stock!: number
}
