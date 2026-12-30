import type { ReactNode } from 'react'

import s from './Field.module.css'

interface FieldProps {
    id: string
    label: string
    error?: string
    children: ReactNode
}

export function Field({ id, label, error, children }: FieldProps) {
    return (
        <div className={s.field}>
            <label htmlFor={id}>{label}</label>
            {children}
            {error && (
                <span
                    id={id + '-error'}
                    role="alert"
                >
                    {error}
                </span>
            )}
        </div>
    )
}
