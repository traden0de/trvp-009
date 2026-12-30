import type { ComponentProps } from 'react'
import * as Tooltip from '@radix-ui/react-tooltip'
import s from './Button.module.css'

interface ButtonProps extends ComponentProps<'button'> {
    variant?: 'primary' | 'outline' | 'ghost' | 'danger'
    tooltip?: string
}

export function Button({
    variant = 'primary',
    type = 'button',
    className = '',
    tooltip,
    ...props
}: ButtonProps) {
    const button = (
        <button
            type={type}
            className={[s.button, s[variant], className].join(' ')}
            aria-label={tooltip}
            {...props}
        />
    )
    if (!tooltip) return button
    return (
        <Tooltip.Root>
            <Tooltip.Trigger asChild>{button}</Tooltip.Trigger>
            <Tooltip.Portal>
                <Tooltip.Content className={s.tooltip} sideOffset={6}>
                    {tooltip}
                </Tooltip.Content>
            </Tooltip.Portal>
        </Tooltip.Root>
    )
}
