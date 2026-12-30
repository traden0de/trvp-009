import { useEffect, useRef } from 'react'

import { positions } from '@/entities/order'
import { formatDay, relativeDay } from '@/shared/lib/date'
import { Button } from '@/shared/ui/Button/Button'

import { OrderFilters, type OrderFiltersProps } from './OrderFilters'

import type { Order } from '@/shared/api/types'

import layout from '@/shared/ui/layout.module.css'
import s from './OrdersList.module.css'

interface Props extends OrderFiltersProps {
    orders: Order[]
    today: string
    selectedId?: string
    onSelect: (id: string) => void
    onReset: () => void
}

export function OrdersList({ orders, today, selectedId, onSelect, onReset, ...filters }: Props) {
    const active = useRef<HTMLButtonElement>(null)
    const { query, filter, total } = filters

    useEffect(() => {
        const row = active.current
        const list = row?.parentElement

        if (row && list && list.scrollHeight > list.clientHeight) {
            row.scrollIntoView({ block: 'nearest' })
        }
    }, [selectedId, filter, query])

    return (
        <section
            aria-label="Список заказов"
            className={layout.panel}
        >
            <OrderFilters {...filters} />
            <div className={s.orderList}>
                {orders.map(order => (
                    <button
                        type="button"
                        className={s.orderRow}
                        key={order.id}
                        ref={selectedId === order.id ? active : null}
                        aria-pressed={selectedId === order.id}
                        onClick={() => onSelect(order.id)}
                    >
                        <span className={s.rowInfo}>
                            <strong>{order.id}</strong>
                            <span className={s.positionCount}>{positions(order.items.length)}</span>
                            <span
                                className={s.due + (order.date === today ? ' ' + s.today : '')}
                                title={formatDay(order.date)}
                            >
                                {relativeDay(order.date, today)}
                            </span>
                        </span>
                        <span className={s.customer}>{order.customer}</span>
                    </button>
                ))}
                {!orders.length && (
                    <div className={layout.empty}>
                        <strong>{total ? 'Заказы не найдены' : 'Заказов пока нет'}</strong>
                        {total ? (
                            <Button
                                variant="ghost"
                                onClick={onReset}
                            >
                                Сбросить поиск и фильтр
                            </Button>
                        ) : (
                            <p>Создайте первый заказ.</p>
                        )}
                    </div>
                )}
            </div>
        </section>
    )
}
