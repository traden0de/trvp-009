import { deleteItem } from '@/entities/order-item'
import { useWarehouseMutation } from '@/entities/warehouse'
import type { OrderItem } from '@/shared/api/types'
import { Modal } from '@/shared/ui/Modal/Modal'

interface Props {
    item: OrderItem
    productName: string
    close: () => void
    onDeleted: () => void
}

export function DeleteItem({ item, productName, close, onDeleted }: Props) {
    const remove = useWarehouseMutation(deleteItem, onDeleted)
    return (
        <Modal
            title="Удалить позицию?"
            submitLabel="Удалить позицию"
            danger
            close={close}
            pending={remove.isPending}
            error={remove.error}
            onSubmit={event => {
                event.preventDefault()
                remove.mutate(item.id)
            }}
        >
            <p>
                Из заказа {item.orderId} будет удалена позиция «{productName}», {item.quantity} шт. Резерв
                освободится.
            </p>
        </Modal>
    )
}
