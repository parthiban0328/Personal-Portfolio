const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

/** 'YYYY-MM' -> 'Mar 2026' */
export function formatMonth(ym) {
  if (!ym) return ''
  const [y, m] = ym.split('-')
  return `${MONTHS[(Number(m) || 1) - 1]} ${y}`
}

export function formatRange(start, end) {
  if (!start) return ''
  return `${formatMonth(start)} - ${end ? formatMonth(end) : 'Present'}`
}
