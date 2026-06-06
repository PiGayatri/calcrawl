import {
  ROUND_TARGETS,
  STARTING_GOLD,
  STARTING_OPERATORS,
  TOTAL_ROUNDS,
} from '../constants'
import type { GameState } from '../types'

export function createInitialState(round = 1): GameState {
  return {
    round,
    totalRounds: TOTAL_ROUNDS,
    gold: STARTING_GOLD,
    goldThisRound: 0,
    target: ROUND_TARGETS[round - 1] ?? 42,
    expression: [],
    currentInput: '',
    operators: { ...STARTING_OPERATORS },
    disabledDigits: [],
    status: 'playing',
    lastResult: null,
    lastOutcome: null,
  }
}
