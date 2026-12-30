import type { OrderAction } from '@/widgets/OrderDetails'
import { OrderForm } from '@/features/edit-order'
import { ItemForm } from '@/features/edit-item'
import { TransferItem } from '@/features/transfer-item'
import { DeleteOrder } from '@/features/delete-order'
import { DeleteItem } from '@/features/delete-item'
import type { WarehouseState } from '@/shared/api/types'

export type DialogAction = OrderAction | { type: 'createOrder' }

interface Props {
    action: DialogAction
    state: WarehouseState
    close: () => void
    done: (message: string, select?: string) => void
}

export function OrderDialogs({ action, state, close, done }: Props) {
    switch (action.type) {
        case 'createOrder':
            return <OrderForm today={state.date} close={close} onSaved={id => done('Заказ создан', id)} />
        case 'editOrder':
            return (
                <OrderForm
                    today={state.date}
                    order={action.order}
                    close={close}
                    onSaved={id => done('Заказ изменён', id)}
                />
            )
        case 'deleteOrder':
            return <DeleteOrder order={action.order} close={close} onDeleted={() => done('Заказ удалён')} />
        case 'editItem':
            return (
                <ItemForm
                    orderId={action.order.id}
                    products={state.products}
                    item={action.item}
                    close={close}
                    onSaved={() => done(action.item ? 'Позиция изменена' : 'Позиция добавлена')}
                />
            )
        case 'deleteItem':
            return (
                <DeleteItem
                    item={action.item}
                    productName={action.productName}
                    close={close}
                    onDeleted={() => done('Позиция удалена')}
                />
            )
        case 'transfer':
            return (
                <TransferItem
                    item={action.item}
                    productName={action.productName}
                    orders={state.orders}
                    close={close}
                    onTransferred={id => done('Позиция перенесена в заказ ' + id, id)}
                />
            )
    }
}
