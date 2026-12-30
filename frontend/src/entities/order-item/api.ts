import { http } from '@/shared/api/http'
import type { ItemInput } from '@/shared/api/types'

export const saveItem = (orderId: string, input: ItemInput, id?: string) =>
    id ? http.put('/items/' + id, input) : http.post('/orders/' + orderId + '/items', input)

export const transferItem = (id: string, orderId: string) =>
    http.patch<{ orderId: string }>('/items/' + id + '/order', { orderId })

export const deleteItem = (id: string) => http.delete('/items/' + id)
