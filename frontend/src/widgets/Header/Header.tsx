import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { ArrowRight, Boxes, CalendarDays, ClipboardList } from 'lucide-react'
import { AdvanceDay } from '@/features/advance-day'
import type { WarehouseState } from '@/shared/api/types'
import { formatDay } from '@/shared/lib/date'
import { Button } from '@/shared/ui/Button/Button'
import layout from '@/shared/ui/layout.module.css'
import s from './Header.module.css'

export function Header({ state }: { state: WarehouseState }) {
    const [advance, setAdvance] = useState(false)
    return (
        <header className={s.siteHeader}>
            <div className={layout.wrap + ' ' + s.topbar}>
                <div className={s.brand}>
                    <img src="/mark.svg" alt="" />
                    Склад
                </div>
                <nav className={s.navigation} aria-label="Разделы склада">
                    <NavLink to="/orders">
                        <ClipboardList /> Заказы
                    </NavLink>
                    <NavLink to="/inventory">
                        <Boxes /> Остатки
                    </NavLink>
                </nav>
                <div className={s.workingDay}>
                    <span className={s.date}>
                        <CalendarDays />
                        {formatDay(state.date)}
                    </span>
                    <Button variant="outline" className={s.nextDay} onClick={() => setAdvance(true)}>
                        Следующий день <ArrowRight />
                    </Button>
                </div>
            </div>
            {advance && <AdvanceDay state={state} close={() => setAdvance(false)} />}
        </header>
    )
}
