import type { CategoryId } from '../types'

const CODES: Record<string, CategoryId> = {
  B: 'burnable',
  N: 'nonBurnable',
  P: 'plastic',
  R: 'cansBottles',
  K: 'paperClothes',
  M: 'metal',
}

/** 月ごとの書き起こし（例 '5K 6B 15PN'）→ YYYY-MM-DD をキーにした全日付の種類。収集なしは空配列 */
export const parseCalendar = (
  year: number,
  months: Record<number, string>,
): ReadonlyMap<string, CategoryId[]> => {
  const map = new Map<string, CategoryId[]>()
  for (let m = 1; m <= 12; m++) {
    const days = new Date(year, m, 0).getDate()
    for (let d = 1; d <= days; d++) {
      map.set(`${year}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`, [])
    }
    for (const token of months[m].split(' ')) {
      const [, day, codes] = token.match(/^(\d+)([A-Z]+)$/)!
      const key = `${year}-${String(m).padStart(2, '0')}-${day.padStart(2, '0')}`
      if (!map.has(key)) throw new Error(`invalid date in fixture: ${key}`)
      map.set(key, [...codes].map((c) => CODES[c]))
    }
  }
  return map
}
