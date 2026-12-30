import { ArrowLeft, CalendarDays, Pencil, Plus, Trash2, UserRound } from 'lucide-react'

import { formatDay } from '@/shared/lib/date'
import { Button } from '@/shared/ui/Button/Button'

import { OrderItems } from './OrderItems'

import type { Order, Product } from '@/shared/api/types'
import type { OrderAction } from './actions'

import layout from '@/shared/ui/layout.module.css'
import s from './OrderDetails.module.css'

interface Props {
    order: Order
    products: Product[]
    open: (action: OrderAction) => void
    back: () => void
}

export function OrderDetails({ order, products, open, back }: Props) {
    const removeClass = s.actionIcon + ' ' + s.danger

    return (
        <article className={layout.panel}>
            <Button
                className={s.mobileBack}
                variant="ghost"
                onClick={back}
            >
                <ArrowLeft />
                Все заказы
            </Button>
            <div className={s.detailHeading}>
                <h2>Заказ {order.id}</h2>
                <div className={s.actions}>
                    <Button
                        className={s.editOrder}
                        variant="outline"
                        onClick={() => open({ type: 'editOrder', order })}
                    >
                        <Pencil /> Изменить
                    </Button>
                    <Button
                        variant="ghost"
                        className={removeClass}
                        tooltip="Удалить заказ"
                        onClick={() => open({ type: 'deleteOrder', order })}
                    >
                        <Trash2 />
                    </Button>
                </div>
            </div>
            <dl className={s.orderData}>
                <div>
                    <dt>
                        <UserRound /> Заказчик
                    </dt>
                    <dd>{order.customer}</dd>
                </div>
                <div>
                    <dt>
                        <CalendarDays /> Дата заказа
                    </dt>
                    <dd>{formatDay(order.date)}</dd>
                </div>
            </dl>
            <div className={s.itemsHeading}>
                <h3>
                    Позиции заказа <span className={layout.count}>{order.items.length}</span>
                </h3>
                <Button
                    className={s.addItem}
                    variant="outline"
                    onClick={() => open({ type: 'editItem', order })}
                >
                    <Plus /> Добавить позицию
                </Button>
            </div>
            <OrderItems
                order={order}
                products={products}
                open={open}
            />
        </article>
    )
}
