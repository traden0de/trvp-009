import type { Product } from '@/shared/api/types'

export function indexProducts(products: readonly Product[]) {
    return new Map(products.map(product => [product.id, product]))
}
