import { ArrowRightLeft, PackageOpen, Pencil, Trash2 } from 'lucide-react'

import { units } from '@/entities/order'
import { indexProducts, ProductLabel } from '@/entities/product'
import { Button } from '@/shared/ui/Button/Button'

import type { Order, OrderItem, Product } from '@/shared/api/types'
import type { OrderAction } from './actions'

import layout from '@/shared/ui/layout.module.css'
import s from './OrderDetails.module.css'

interface ItemsProps {
    order: Order
    products: Product[]
    open: (action: OrderAction) => void
}

interface RowProps extends Pick<ItemsProps, 'order' | 'open'> {
    item: OrderItem
    product: Product
}

function ItemRow({ order, item, product, open }: RowProps) {
    return (
        <tr>
            <td>
                <ProductLabel
                    product={product}
                    itemId={item.id}
                />
            </td>
            <td>{item.quantity} шт.</td>
            <td>
                <div className={s.actions}>
                    <Button
                        variant="ghost"
                        className={s.actionIcon}
                        tooltip="Изменить позицию"
                        onClick={() => open({ type: 'editItem', order, item })}
                    >
                        <Pencil />
                    </Button>
                    <Button
                        variant="ghost"
                        className={s.actionIcon}
                        tooltip="Перенести в другой заказ"
                        onClick={() => open({ type: 'transfer', item, productName: product.name })}
                    >
                        <ArrowRightLeft />
                    </Button>
                    <Button
                        variant="ghost"
                        className={s.actionIcon + ' ' + s.danger}
                        tooltip="Удалить позицию"
                        onClick={() => open({ type: 'deleteItem', item, productName: product.name })}
                    >
                        <Trash2 />
                    </Button>
                </div>
            </td>
        </tr>
    )
}

export function OrderItems({ order, products, open }: ItemsProps) {
    if (!order.items.length) {
        return (
            <div className={layout.empty}>
                <PackageOpen />
                <strong>В заказе пока нет товаров</strong>
                <p>Добавьте первую позицию со склада.</p>
            </div>
        )
    }

    const productsById = indexProducts(products)

    return (
        <table className={layout.table + ' ' + s.itemsTable}>
            <thead>
                <tr>
                    <th>Товар</th>
                    <th>Количество</th>
                    <th>Действия</th>
                </tr>
            </thead>
            <tbody>
                {order.items.map(item => {
                    const product = productsById.get(item.productId)

                    if (!product) {
                        throw new Error('В снимке склада отсутствует товар ' + item.productId)
                    }

                    return (
                        <ItemRow
                            key={item.id}
                            order={order}
                            item={item}
                            product={product}
                            open={open}
                        />
                    )
                })}
            </tbody>
            <tfoot>
                <tr>
                    <td>Итого</td>
                    <td>{units(order)} шт.</td>
                    <td />
                </tr>
            </tfoot>
        </table>
    )
}
