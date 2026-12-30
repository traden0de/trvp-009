import * as Radix from '@radix-ui/react-select'
import { Check, ChevronDown } from 'lucide-react'

import type { ComponentProps, ReactNode } from 'react'

import s from './Select.module.css'

type TriggerProps = Pick<
    ComponentProps<typeof Radix.Trigger>,
    'ref' | 'onBlur' | 'aria-invalid' | 'aria-describedby'
>

interface Props extends TriggerProps {
    id?: string
    label: string
    value: string
    onChange: (value: string) => void
    options: { value: string; label: string }[]
    placeholder?: string
    icon?: ReactNode
    className?: string
}

export function Select({
    id,
    label,
    value,
    options,
    onChange,
    icon,
    className = '',
    placeholder,
    ...triggerProps
}: Props) {
    return (
        <Radix.Root
            value={value}
            onValueChange={onChange}
        >
            <Radix.Trigger
                id={id}
                aria-label={label}
                title={label}
                className={s.trigger + ' ' + className}
                {...triggerProps}
            >
                {icon ?? (
                    <>
                        <Radix.Value placeholder={placeholder} />
                        <ChevronDown size={16} />
                    </>
                )}
            </Radix.Trigger>
            <Radix.Portal>
                <Radix.Content
                    position="popper"
                    sideOffset={4}
                    align={icon ? 'end' : 'start'}
                    className={s.content}
                    data-compact={!!icon}
                >
                    <Radix.Viewport>
                        {options.map(option => (
                            <Radix.Item
                                className={s.option}
                                key={option.value}
                                value={option.value}
                            >
                                <Radix.ItemText>{option.label}</Radix.ItemText>
                                <Radix.ItemIndicator>
                                    <Check size={16} />
                                </Radix.ItemIndicator>
                            </Radix.Item>
                        ))}
                    </Radix.Viewport>
                </Radix.Content>
            </Radix.Portal>
        </Radix.Root>
    )
}
