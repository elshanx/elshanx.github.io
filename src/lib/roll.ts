export type RollDigit = { char: string; before: string }

const TURN = '0123456789'

export function rollDigits(value: number, suffix: string): RollDigit[] {
  const digits = Array.from(String(value), (char, index) => ({
    char,
    before: Array.from((index === 0 ? '' : TURN) + TURN.slice(0, Number(char))).join('\n'),
  }))
  return suffix ? [...digits, { char: suffix, before: '' }] : digits
}
