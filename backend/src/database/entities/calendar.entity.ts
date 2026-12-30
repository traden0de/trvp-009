import { Column, Entity, PrimaryColumn } from 'typeorm'

@Entity('calendar')
export class Calendar {
    @PrimaryColumn('smallint')
    id!: number

    @Column('date')
    day!: string
}
