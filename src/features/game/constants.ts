import type { OperatorInventory } from './types'

export const TOTAL_ROUNDS = 10

export const ROUND_TARGETS: readonly number[] = [
  12, 25, 42, 68, 100, 144, 210, 333, 512, 777,
]

export const STARTING_OPERATORS: OperatorInventory = {
  '+': 5,
  '-': 3,
  '*': 2,
  '/': 1,
}

export const STARTING_GOLD = 1250

export const OPERATOR_ORDER: readonly ('+' | '-' | '*' | '/')[] = [
  '+',
  '-',
  '*',
  '/',
]

export const EXACT_REWARD = 250
export const CLOSE_REWARD_MAX = 100
export const CLOSE_THRESHOLD = 10
