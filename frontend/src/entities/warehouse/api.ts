import { http } from '@/shared/api/http'

import type { DayReport, WarehouseState } from '@/shared/api/types'

export async function fetchWarehouse() {
    const response = await http.get<WarehouseState>('/warehouse')

    return response.data
}

export async function advanceDay(date: string) {
    const response = await http.post<DayReport>('/days/advance', { date })

    return response.data
}
