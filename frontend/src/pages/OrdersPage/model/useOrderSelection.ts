import { useState } from 'react'

import { selectOrders } from './selectOrders'

import type { WarehouseState } from '@/shared/api/types'

export function useOrderSelection({ orders, date }: WarehouseState) {
    const [selectedId, setSelectedId] = useState('')
    const [query, setQuery] = useState('')
    const [filter, setFilter] = useState('all')
    const [showDetails, setShowDetails] = useState(false)

    const { shown, selected, todayCount } = selectOrders(orders, {
        today: date,
        selectedId,
        query,
        filter,
    })

    function resetFilters() {
        setQuery('')
        setFilter('all')
    }

    function select(id: string) {
        setSelectedId(id)
        setShowDetails(true)
    }

    function revealOrder(id: string) {
        resetFilters()
        select(id)
    }

    function clearSelection() {
        setSelectedId('')
        setShowDetails(false)
    }

    return {
        selected,
        showDetails,
        revealOrder,
        clearSelection,
        back: () => setShowDetails(false),
        list: {
            orders: shown,
            today: date,
            total: orders.length,
            todayCount,
            selectedId: selected?.id,
            onSelect: select,
            query,
            onSearch: setQuery,
            filter,
            onFilter: setFilter,
            onReset: resetFilters,
        },
    }
}
