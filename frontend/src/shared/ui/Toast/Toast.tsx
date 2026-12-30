import { useEffect } from 'react'
import { CheckCircle2, X } from 'lucide-react'
import s from './Toast.module.css'

export function Toast({ message, close }: { message: string; close: () => void }) {
    useEffect(() => {
        const timer = setTimeout(close, 3000)
        return () => clearTimeout(timer)
    }, [message, close])

    return (
        <div className={s.toast} role="status">
            <CheckCircle2 />
            {message}
            <button aria-label="Закрыть уведомление" onClick={close}>
                <X />
            </button>
        </div>
    )
}
