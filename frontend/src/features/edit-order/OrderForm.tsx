import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'

import { saveOrder } from '@/entities/order'
import { useWarehouseMutation } from '@/entities/warehouse'
import { Input } from '@/shared/ui/Input/Input'
import { Field } from '@/shared/ui/Field/Field'
import { Modal } from '@/shared/ui/Modal/Modal'

import { orderSchema } from './schema'

import type { Order, OrderInput } from '@/shared/api/types'

interface Props {
    order?: Order
    today: string
    close: () => void
    onSaved: (id: string) => void
}

export function OrderForm({ order, today, close, onSaved }: Props) {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<OrderInput>({
        resolver: zodResolver(orderSchema(today)),
        defaultValues: {
            customer: order?.customer ?? '',
            date: order?.date ?? today,
        },
    })

    const save = useWarehouseMutation(
        (input: OrderInput) => saveOrder(input, order?.id),
        result => onSaved(result.id),
    )

    return (
        <Modal
            title={order ? 'Изменить заказ' : 'Новый заказ'}
            submitLabel={order ? 'Сохранить' : 'Создать заказ'}
            close={close}
            error={save.error}
            pending={save.isPending}
            onSubmit={handleSubmit(input => save.mutate(input))}
        >
            <Field
                label="ФИО заказчика"
                id="customer"
                error={errors.customer?.message}
            >
                <Input
                    id="customer"
                    maxLength={120}
                    placeholder="Иванов Иван Иванович"
                    aria-invalid={!!errors.customer}
                    aria-describedby={errors.customer && 'customer-error'}
                    {...register('customer')}
                />
            </Field>
            <Field
                label="Дата заказа"
                id="date"
                error={errors.date?.message}
            >
                <Input
                    type="date"
                    id="date"
                    min={today}
                    max="9999-12-31"
                    aria-invalid={!!errors.date}
                    aria-describedby={errors.date && 'date-error'}
                    {...register('date')}
                />
            </Field>
        </Modal>
    )
}
