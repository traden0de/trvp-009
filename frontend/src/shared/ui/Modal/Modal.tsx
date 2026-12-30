import { useRef, type FormEventHandler, type ReactNode } from 'react'
import * as Dialog from '@radix-ui/react-dialog'
import { CircleAlert, X } from 'lucide-react'

import { Button } from '../Button/Button'

import s from './Modal.module.css'

export { Field } from '../Field/Field'

export interface ModalProps {
    title: string
    submitLabel: string
    children: ReactNode
    close: () => void
    onSubmit: FormEventHandler<HTMLFormElement>
    pending?: boolean
    disabled?: boolean
    danger?: boolean
    error?: Error | null
    hideCancel?: boolean
}

export function Modal({
    close,
    title,
    submitLabel,
    children,
    pending,
    disabled,
    danger,
    error,
    onSubmit,
    hideCancel,
}: ModalProps) {
    const trigger = useRef<HTMLElement | null>(null)

    function rememberTrigger() {
        const active = document.activeElement
        trigger.current = active instanceof HTMLElement ? active : null
    }

    function restoreFocus(event: Event) {
        event.preventDefault()

        if (document.activeElement !== document.body) {
            return
        }

        trigger.current?.focus({ preventScroll: true })

        // После удаления строки или перехода на мобильную карточку кнопка может исчезнуть.
        if (document.activeElement === document.body) {
            document.querySelector('main')?.focus({ preventScroll: true })
        }
    }

    return (
        <Dialog.Root
            open
            onOpenChange={open => {
                if (!open && !pending) {
                    close()
                }
            }}
        >
            <Dialog.Portal>
                <Dialog.Overlay className={s.overlay} />
                <Dialog.Content
                    className={s.content}
                    aria-describedby={undefined}
                    onOpenAutoFocus={rememberTrigger}
                    onCloseAutoFocus={restoreFocus}
                >
                    <Dialog.Title className={s.title}>{title}</Dialog.Title>
                    <Dialog.Close
                        className={s.close}
                        disabled={pending}
                        aria-label="Закрыть"
                    >
                        <X size={18} />
                    </Dialog.Close>
                    <form
                        onSubmit={onSubmit}
                        noValidate
                    >
                        {children}
                        {error && (
                            <div
                                role="alert"
                                className={s.error}
                            >
                                <CircleAlert size={18} />
                                {error.message}
                            </div>
                        )}
                        <footer className={s.footer}>
                            {!hideCancel && (
                                <Button
                                    disabled={pending}
                                    variant="outline"
                                    onClick={close}
                                >
                                    Отмена
                                </Button>
                            )}
                            <Button
                                type="submit"
                                variant={danger ? 'danger' : 'primary'}
                                disabled={pending || disabled}
                            >
                                {pending ? 'Выполняется…' : submitLabel}
                            </Button>
                        </footer>
                    </form>
                </Dialog.Content>
            </Dialog.Portal>
        </Dialog.Root>
    )
}
