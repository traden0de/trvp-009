import { indexProducts } from '@/entities/product'
import { formatDay } from '@/shared/lib/date'

import type { DayReport, Product } from '@/shared/api/types'

import layout from '@/shared/ui/layout.module.css'
import s from './AdvanceDay.module.css'

interface Props {
    report: DayReport
    products: Product[]
}

export function ShipmentReport({ report, products }: Props) {
    const productsById = indexProducts(products)

    return (
        <>
            <p>
                Новая дата — <b>{formatDay(report.date)}</b>.<br />
                Отгружено заказов — <b>{report.ordersShipped}</b>.
            </p>
            <div className={s.report}>
                <table className={layout.table}>
                    <thead>
                        <tr>
                            <th>Товар</th>
                            <th>Расход</th>
                            <th>Приход</th>
                        </tr>
                    </thead>
                    <tbody>
                        {report.shipments.map(row => (
                            <tr key={row.productId}>
                                <td>{productsById.get(row.productId)?.name}</td>
                                <td>{row.shipped || '—'}</td>
                                <td>+{row.received}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </>
    )
}
