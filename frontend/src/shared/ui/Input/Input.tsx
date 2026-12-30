import type { ComponentProps } from 'react'
import s from './Input.module.css'

export function Input({ className = '', ...props }: ComponentProps<'input'>) {
    return <input className={s.input + ' ' + className} {...props} />
}
