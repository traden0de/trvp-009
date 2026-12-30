import { useState } from 'react'

import { transferItem } from '@/entities/order-item'
import { useWarehouseMutation } from '@/entities/warehouse'
import { Field } from '@/shared/ui/Field/Field'
import { Modal } from '@/shared/ui/Modal/Modal'
import { Select } from '@/shared/ui/Select/Select'

import type { Order, OrderItem } from '@/shared/api/types'

interface Props {
    item: OrderItem
    productName: string
    orders: Order[]
    close: () => void
    onTransferred: (id: string) => void
}

export function TransferItem({ item, productName, orders, close, onTransferred }: Props) {
    const [target, setTarget] = useState('')
    const destinations = orders.filter(order => order.id !== item.orderId)
    const transfer = useWarehouseMutation(
        (id: string) => transferItem(item.id, id),
        response => onTransferred(response.data.orderId),
    )

    return (
        <Modal
            title="Перенести позицию"
            submitLabel="Перенести"
            pending={transfer.isPending}
            disabled={!target}
            error={transfer.error}
            close={close}
            onSubmit={event => {
                event.preventDefault()
                transfer.mutate(target)
            }}
        >
            <p>
                {productName}, {item.quantity} шт. · Заказ {item.orderId}
            </p>
            {destinations.length ? (
                <Field
                    label="В какой заказ перенести"
                    id="target"
                >
                    <Select
                        id="target"
                        label="В какой заказ перенести"
                        placeholder="Выберите заказ"
                        value={target}
                        onChange={setTarget}
                        options={destinations.map(order => ({
                            value: order.id,
                            label: order.id + ' · ' + order.customer,
                        }))}
                    />
                </Field>
            ) : (
                <p>Для переноса сначала создайте ещё один заказ.</p>
            )}
        </Modal>
    )
}
