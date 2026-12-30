import { http } from '@/shared/api/http'
import type { OrderInput } from '@/shared/api/types'

export async function saveOrder(input: OrderInput, id?: string) {
    const response = id
        ? await http.put<{ id: string }>('/orders/' + id, input)
        : await http.post<{ id: string }>('/orders', input)
    return response.data
}

export const deleteOrder = (id: string) => http.delete('/orders/' + id)
