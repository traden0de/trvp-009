import { useState } from 'react'

import { units } from '@/entities/order'
import { advanceDay, useWarehouseMutation } from '@/entities/warehouse'
import { addDays, formatDay } from '@/shared/lib/date'
import { Modal } from '@/shared/ui/Modal/Modal'

import { ShipmentReport } from './ShipmentReport'

import type { DayReport, WarehouseState } from '@/shared/api/types'

interface Props {
    state: WarehouseState
    close: () => void
}

export function AdvanceDay({ state, close }: Props) {
    const [date] = useState(state.date)
    const [report, setReport] = useState<DayReport>()
    const advance = useWarehouseMutation(advanceDay, setReport)

    if (report) {
        return (
            <Modal
                title="Рабочий день завершён"
                submitLabel="Готово"
                hideCancel
                close={close}
                onSubmit={event => {
                    event.preventDefault()
                    close()
                }}
            >
                <ShipmentReport
                    report={report}
                    products={state.products}
                />
            </Modal>
        )
    }

    const due = state.orders.filter(order => order.date === date)
    const total = due.reduce((sum, order) => sum + units(order), 0)

    return (
        <Modal
            title="Перейти на следующий день?"
            submitLabel="Перейти на следующий день"
            close={close}
            pending={advance.isPending}
            error={advance.error}
            disabled={state.date !== date}
            onSubmit={event => {
                event.preventDefault()
                advance.mutate(date)
            }}
        >
            <p>
                К отгрузке на {formatDay(date)} — <b>{total} шт.</b>
                <br />
                Количество заказов — <b>{due.length}</b>.
            </p>
            <p>Отгруженные заказы исчезнут из списка. Склад получит от 1 до 10 единиц каждого товара.</p>
            <p>
                Новая дата — <b>{formatDay(addDays(date, 1))}</b>. Отменить переход нельзя.
            </p>
        </Modal>
    )
}
