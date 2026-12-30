import { Controller, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'

import { saveItem } from '@/entities/order-item'
import { useWarehouseMutation } from '@/entities/warehouse'
import { Field } from '@/shared/ui/Field/Field'
import { Modal } from '@/shared/ui/Modal/Modal'
import { Select } from '@/shared/ui/Select/Select'

import { availableForItem, itemSchema, stepQuantity } from './model'
import { QuantityField } from './QuantityField'

import type { ItemInput, OrderItem, Product } from '@/shared/api/types'

interface Props {
    orderId: string
    item?: OrderItem
    products: Product[]
    close: () => void
    onSaved: () => void
}

export function ItemForm({ orderId, item, products, close, onSaved }: Props) {
    const {
        register,
        control,
        handleSubmit,
        setValue,
        watch,
        formState: { errors },
    } = useForm<ItemInput>({
        resolver: zodResolver(itemSchema),
        defaultValues: {
            productId: item?.productId ?? '',
            quantity: item?.quantity ?? 1,
        },
    })

    const save = useWarehouseMutation((input: ItemInput) => saveItem(orderId, input, item?.id), onSaved)
    const quantity = watch('quantity')
    const productId = watch('productId')
    const product = products.find(candidate => candidate.id === productId)

    function clearError() {
        if (save.isError) {
            save.reset()
        }
    }

    function changeQuantity(delta: number) {
        clearError()
        setValue('quantity', stepQuantity(quantity, delta), { shouldValidate: true })
    }

    return (
        <Modal
            title={item ? 'Изменить позицию' : 'Добавить позицию'}
            submitLabel={item ? 'Сохранить' : 'Добавить'}
            close={close}
            error={save.error}
            pending={save.isPending}
            onSubmit={handleSubmit(input => save.mutate(input))}
        >
            <Field
                label="Товар"
                id="product"
                error={errors.productId?.message}
            >
                <Controller
                    name="productId"
                    control={control}
                    render={({ field }) => (
                        <Select
                            id="product"
                            label="Товар"
                            placeholder="Выберите товар"
                            value={field.value}
                            ref={field.ref}
                            onBlur={field.onBlur}
                            aria-invalid={!!errors.productId}
                            aria-describedby={errors.productId && 'product-error'}
                            options={products.map(product => ({ value: product.id, label: product.name }))}
                            onChange={value => {
                                field.onChange(value)
                                clearError()
                            }}
                        />
                    )}
                />
            </Field>
            <QuantityField
                quantity={quantity}
                available={product && availableForItem(product, item)}
                error={errors.quantity?.message}
                input={register('quantity', { valueAsNumber: true, onChange: clearError })}
                onStep={changeQuantity}
            />
        </Modal>
    )
}
