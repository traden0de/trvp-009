import { deleteOrder } from '@/entities/order'
import { useWarehouseMutation } from '@/entities/warehouse'
import type { Order } from '@/shared/api/types'
import { Modal } from '@/shared/ui/Modal/Modal'

interface Props {
    order: Order
    close: () => void
    onDeleted: () => void
}

export function DeleteOrder({ order, close, onDeleted }: Props) {
    const remove = useWarehouseMutation(deleteOrder, onDeleted)
    return (
        <Modal
            title={'Удалить заказ ' + order.id + '?'}
            submitLabel="Удалить заказ"
            danger
            close={close}
            pending={remove.isPending}
            error={remove.error}
            onSubmit={event => {
                event.preventDefault()
                remove.mutate(order.id)
            }}
        >
            <p>
                Заказ на имя «{order.customer}» и все его позиции будут удалены. Зарезервированные товары снова станут
                доступны.
            </p>
        </Modal>
    )
}
