export function jobYears(dates: string): { start: string; range: string } {
  const [start = '', end = 'now'] = dates.match(/\d{4}/g) ?? []
  return { start, range: `${start}—${end}` }
}
