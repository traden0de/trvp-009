import { useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import { ProductLabel } from '@/entities/product'
import type { WarehouseState } from '@/shared/api/types'
import { Search } from '@/shared/ui/Search/Search'
import layout from '@/shared/ui/layout.module.css'
import s from './InventoryPage.module.css'

export function InventoryPage() {
    const { products } = useOutletContext<WarehouseState>()
    const [query, setQuery] = useState('')
    const shown = products.filter(p => (p.name + ' ' + p.id).toLowerCase().includes(query.trim().toLowerCase()))
    return (
        <>
            <div className={layout.pageTitle + ' ' + s.inventoryTitle}>
                <h1>
                    Остатки <span className={layout.count}>{products.length}</span>
                </h1>
                <Search
                    label="Поиск товаров"
                    placeholder="Поиск по товару или артикулу"
                    value={query}
                    onChange={setQuery}
                />
            </div>
            <div className={layout.panel + ' ' + s.inventory}>
                <table className={layout.table}>
                    <thead>
                        <tr>
                            <th>Товар</th>
                            <th>На складе</th>
                            <th>В резерве</th>
                            <th>Доступно</th>
                        </tr>
                    </thead>
                    <tbody>
                        {shown.map(p => (
                            <tr key={p.id}>
                                <td>
                                    <ProductLabel product={p} />
                                </td>
                                <td data-label="На складе">{p.stock} шт.</td>
                                <td data-label="В резерве">{p.reserved} шт.</td>
                                <td data-label="Доступно">
                                    <span className={p.available ? s.available : s.unavailable}>{p.available} шт.</span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {!shown.length && (
                    <div className={layout.empty}>
                        <strong>Таких товаров нет</strong>Измените запрос.
                    </div>
                )}
            </div>
        </>
    )
}
