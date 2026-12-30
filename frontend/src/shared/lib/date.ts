export function addDays(day: string, count: number): string {
    const date = new Date(day)
    date.setUTCDate(date.getUTCDate() + count)
    return date.toISOString().slice(0, 10)
}

const longDate = new Intl.DateTimeFormat('ru-RU', {
    timeZone: 'UTC',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
})
const briefDate = new Intl.DateTimeFormat('ru-RU', { timeZone: 'UTC', day: 'numeric', month: 'short' })
export const formatDay = (day: string) => longDate.format(new Date(day)).replace(/\s*г\.$/, '')
export function relativeDay(date: string, today: string) {
    if (today === date) return 'Сегодня'
    if (addDays(today, 1) === date) return 'Завтра'
    if (date.slice(0, 4) !== today.slice(0, 4)) return date.split('-').reverse().join('.')
    return briefDate.format(new Date(date))
}
