import type { PropsWithChildren } from 'react'
import { BrowserRouter } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import * as Tooltip from '@radix-ui/react-tooltip'

const client = new QueryClient({
    defaultOptions: { queries: { retry: 1, staleTime: 15_000 } },
})

export function AppProviders({ children }: PropsWithChildren) {
    return (
        <BrowserRouter>
            <QueryClientProvider client={client}>
                <Tooltip.Provider delayDuration={340}>{children}</Tooltip.Provider>
            </QueryClientProvider>
        </BrowserRouter>
    )
}
