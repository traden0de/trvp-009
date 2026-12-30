import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

import { fetchWarehouse } from './api'

const warehouseKey = ['warehouse'] as const

export function useWarehouse() {
    return useQuery({
        queryKey: warehouseKey,
        queryFn: fetchWarehouse,
    })
}

export function useWarehouseMutation<Input, Output>(
    mutationFn: (input: Input) => Promise<Output>,
    onSuccess: (result: Output) => void,
) {
    const client = useQueryClient()
    const refresh = () => client.invalidateQueries({ queryKey: warehouseKey })

    return useMutation({
        mutationFn,
        onSuccess: async result => {
            await refresh()
            onSuccess(result)
        },
        onError: refresh,
    })
}
