import { Outlet, useLocation } from 'react-router-dom'

import { Header } from '@/widgets/Header'
import { useWarehouse } from '@/entities/warehouse'
import { Button } from '@/shared/ui/Button/Button'

import layout from '@/shared/ui/layout.module.css'

export function App() {
    const { pathname } = useLocation()
    const { data, isPending, error, refetch } = useWarehouse()

    if (isPending) {
        return <main className={layout.loading}>Загружаем заказы…</main>
    }

    if (!data) {
        return (
            <main className={layout.loading}>
                <p role="alert">{error?.message}</p>
                <Button onClick={() => refetch()}>Повторить</Button>
            </main>
        )
    }

    return (
        <>
            <title>{pathname === '/inventory' ? 'Склад · Остатки' : 'Склад · Заказы'}</title>
            <Header state={data} />
            <main
                className={layout.wrap}
                tabIndex={-1}
            >
                {error && (
                    <p role="alert">
                        {error.message}{' '}
                        <Button
                            variant="ghost"
                            onClick={() => refetch()}
                        >
                            Обновить
                        </Button>
                    </p>
                )}
                <Outlet context={data} />
            </main>
        </>
    )
}
