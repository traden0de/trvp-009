// Календарные дни храним в ISO-формате без часового пояса.
export function localDay(now = new Date()): string {
    const local = new Date(now.getTime() - now.getTimezoneOffset() * 60_000)
    return local.toISOString().slice(0, 10)
}

export function addDays(day: string, count: number): string {
    const date = new Date(day)
    date.setUTCDate(date.getUTCDate() + count)
    return date.toISOString().slice(0, 10)
}
