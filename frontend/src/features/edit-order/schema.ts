import { z } from 'zod'

export function orderSchema(today: string) {
    return z.object({
        customer: z.string().trim().min(1, 'Введите ФИО заказчика.').max(120, 'Максимум 120 символов.'),
        date: z.iso
            .date('Укажите дату заказа.')
            .refine(day => day >= today, 'Дата не может быть раньше рабочего дня.'),
    })
}
