import { lazy, Suspense, useCallback, useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import { PackageOpen, Plus } from 'lucide-react'

import { OrderDetails } from '@/widgets/OrderDetails'
import { OrdersList } from '@/widgets/OrdersList'
import { Button } from '@/shared/ui/Button/Button'
import { Modal } from '@/shared/ui/Modal/Modal'
import { Toast } from '@/shared/ui/Toast/Toast'

import { useOrderSelection } from './model/useOrderSelection'

import type { WarehouseState } from '@/shared/api/types'
import type { DialogAction } from './OrderDialogs'

import layout from '@/shared/ui/layout.module.css'
import s from './OrdersPage.module.css'

function DialogLoadError({ close }: { close: () => void }) {
    return (
        <Modal
            title="Не удалось загрузить форму"
            submitLabel="Обновить страницу"
            close={close}
            onSubmit={event => {
                event.preventDefault()
                window.location.reload()
            }}
        >
            <p role="alert">Проверьте соединение и обновите страницу.</p>
        </Modal>
    )
}

const OrderDialogs = lazy(() =>
    import('./OrderDialogs').then(
        module => ({ default: module.OrderDialogs }),
        () => ({ default: DialogLoadError }),
    ),
)

export function OrdersPage() {
    const state = useOutletContext<WarehouseState>()

    return (
        <OrdersWorkspace
            key={state.date}
            state={state}
        />
    )
}

function OrdersWorkspace({ state }: { state: WarehouseState }) {
    const { list, selected, showDetails, revealOrder, clearSelection, back } = useOrderSelection(state)
    const [dialog, open] = useState<DialogAction>()
    const [toast, setToast] = useState('')
    const closeToast = useCallback(() => setToast(''), [])

    function done(message: string, id?: string) {
        if (id) {
            revealOrder(id)
        } else if (dialog?.type === 'deleteOrder') {
            clearSelection()
        }

        open(undefined)
        setToast(message)
    }

    return (
        <div className={showDetails && selected ? s.open : undefined}>
            <div className={layout.pageTitle + ' ' + s.title}>
                <h1>
                    Заказы <span className={layout.count}>{state.orders.length}</span>
                </h1>
                <Button
                    className={s.create}
                    onClick={() => open({ type: 'createOrder' })}
                >
                    <Plus />
                    Новый заказ
                </Button>
            </div>
            <div className={s.workspace}>
                <OrdersList {...list} />
                {selected ? (
                    <OrderDetails
                        order={selected}
                        products={state.products}
                        open={open}
                        back={back}
                    />
                ) : (
                    <div className={[layout.panel, layout.empty, s.placeholder].join(' ')}>
                        <PackageOpen />
                        <strong>Нет выбранного заказа</strong>
                        <p>Здесь появятся данные заказчика и товары.</p>
                    </div>
                )}
            </div>
            {dialog && (
                <Suspense fallback={<p role="status">Загружаем форму…</p>}>
                    <OrderDialogs
                        action={dialog}
                        state={state}
                        close={() => open(undefined)}
                        done={done}
                    />
                </Suspense>
            )}
            {toast && !dialog && (
                <Toast
                    message={toast}
                    close={closeToast}
                />
            )}
        </div>
    )
}
