import { Search as SearchIcon } from 'lucide-react'
import { Input } from '../Input/Input'
import s from './Search.module.css'

interface Props {
    label: string
    placeholder: string
    value: string
    onChange: (value: string) => void
}

export function Search({ label, placeholder, value, onChange }: Props) {
    return (
        <div className={s.search}>
            <SearchIcon />
            <Input
                type="search"
                aria-label={label}
                placeholder={placeholder}
                value={value}
                onChange={event => onChange(event.target.value)}
            />
        </div>
    )
}
