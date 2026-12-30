import type { Product } from '@/shared/api/types'
import { ProductImage } from './ProductImage'
import s from './ProductLabel.module.css'

export function ProductLabel({ product, itemId }: { product: Product; itemId?: string }) {
    return (
        <div className={s.product} data-order-item={!!itemId}>
            <ProductImage id={product.id} />
            <div>
                <strong>{product.name}</strong>
                <small>{itemId ?? product.id}</small>
            </div>
        </div>
    )
}
