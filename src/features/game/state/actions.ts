import type { Operator } from '../types'

export type GameAction =
  | { type: 'PRESS_DIGIT'; digit: number }
  | { type: 'PRESS_DECIMAL' }
  | { type: 'PRESS_OPERATOR'; op: Operator }
  | { type: 'PRESS_CLEAR' }
  | { type: 'PRESS_EQUALS' }
  | { type: 'NEXT_ROUND' }
  | { type: 'RESET' }
