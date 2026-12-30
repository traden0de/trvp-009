import { ListFilter, X } from 'lucide-react'

import { Search } from '@/shared/ui/Search/Search'
import { Select } from '@/shared/ui/Select/Select'

import s from './OrdersList.module.css'

export interface OrderFiltersProps {
    total: number
    todayCount: number
    query: string
    onSearch: (query: string) => void
    filter: string
    onFilter: (filter: string) => void
}

export function OrderFilters({ total, todayCount, query, onSearch, filter, onFilter }: OrderFiltersProps) {
    const filters = [
        { value: 'all', label: `Все заказы (${total})` },
        { value: 'today', label: `Сегодня (${todayCount})` },
        { value: 'later', label: `Позже (${total - todayCount})` },
    ]

    return (
        <>
            <div className={s.orderTools}>
                <Search
                    label="Поиск заказов"
                    placeholder="Поиск по ФИО или ID"
                    value={query}
                    onChange={onSearch}
                />
                <Select
                    value={filter}
                    onChange={onFilter}
                    label="Фильтр по дате"
                    icon={<ListFilter />}
                    options={filters}
                    className={s.filter + (filter === 'all' ? '' : ' ' + s.active)}
                />
            </div>
            {filter !== 'all' && (
                <button
                    className={s.filterReset}
                    onClick={() => onFilter('all')}
                >
                    {filter === 'today' ? 'Сегодня' : 'Позже'}
                    <X size={14} />
                </button>
            )}
        </>
    )
}
