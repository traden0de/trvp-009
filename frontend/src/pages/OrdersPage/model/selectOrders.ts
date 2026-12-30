import type { Order } from '@/shared/api/types'

interface Selection {
    today: string
    query: string
    filter: string
    selectedId: string
}

export function selectOrders(orders: Order[], { today, query, filter, selectedId }: Selection) {
    const search = query.trim().toLowerCase()
    const shown = orders.filter(order => {
        const matchesDate = filter === 'all' || (filter === 'today' ? order.date === today : order.date > today)

        return matchesDate && `${order.id} ${order.customer}`.toLowerCase().includes(search)
    })

    return {
        shown,
        selected: shown.find(order => order.id === selectedId) ?? shown.at(0),
        todayCount: orders.filter(order => order.date === today).length,
    }
}
