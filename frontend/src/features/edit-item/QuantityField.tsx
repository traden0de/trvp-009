import { Minus, Plus } from 'lucide-react'

import { Button } from '@/shared/ui/Button/Button'
import { Input } from '@/shared/ui/Input/Input'
import { Field } from '@/shared/ui/Field/Field'

import type { UseFormRegisterReturn } from 'react-hook-form'

import s from './ItemForm.module.css'

interface Props {
    quantity: number
    available?: number
    error?: string
    input: UseFormRegisterReturn<'quantity'>
    onStep: (delta: number) => void
}

export function QuantityField({ quantity, available, error, input, onStep }: Props) {
    const description = [error && 'quantity-error', available !== undefined && 'quantity-hint']
        .filter(Boolean)
        .join(' ')

    return (
        <Field
            label="Количество, шт."
            id="quantity"
            error={error}
        >
            <div className={s.quantity}>
                <Button
                    variant="outline"
                    aria-label="Уменьшить количество"
                    disabled={quantity <= 1}
                    onClick={() => onStep(-1)}
                >
                    <Minus />
                </Button>
                <Input
                    type="number"
                    step={1}
                    min={1}
                    id="quantity"
                    aria-invalid={!!error}
                    aria-describedby={description || undefined}
                    {...input}
                />
                <Button
                    variant="outline"
                    aria-label="Увеличить количество"
                    onClick={() => onStep(1)}
                >
                    <Plus />
                </Button>
            </div>
            {available !== undefined && (
                <p
                    id="quantity-hint"
                    className={s.fieldHint}
                >
                    Доступно для этой позиции <b>{available} шт.</b>
                </p>
            )}
        </Field>
    )
}
