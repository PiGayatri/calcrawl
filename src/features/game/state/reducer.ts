import { ROUND_TARGETS, STARTING_OPERATORS } from '../constants'
import type { GameState, Token } from '../types'
import { evaluate } from '../utils/evaluate'
import { scoreAttempt } from '../utils/scoring'
import type { GameAction } from './actions'
import { createInitialState } from './initialState'

function parsePending(input: string): number | null {
  if (input.length === 0) return null
  const n = Number(input)
  return Number.isFinite(n) ? n : null
}

export function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case 'PRESS_DIGIT': {
      if (state.status !== 'playing') return state
      if (state.disabledDigits.includes(action.digit)) return state
      const next = state.currentInput + String(action.digit)
      if (next.length > 9) return state
      return { ...state, currentInput: next }
    }

    case 'PRESS_DECIMAL': {
      if (state.status !== 'playing') return state
      if (state.currentInput.includes('.')) return state
      const next = state.currentInput.length === 0 ? '0.' : state.currentInput + '.'
      return { ...state, currentInput: next }
    }

    case 'PRESS_OPERATOR': {
      if (state.status !== 'playing') return state
      if (state.operators[action.op] <= 0) return state

      const pending = parsePending(state.currentInput)
      const expression: Token[] = [...state.expression]

      if (pending !== null) {
        expression.push({ type: 'number', value: pending })
      } else if (expression.length === 0) {
        return state
      } else if (expression[expression.length - 1]?.type === 'operator') {
        expression.pop()
      }

      expression.push({ type: 'operator', value: action.op })

      return {
        ...state,
        expression,
        currentInput: '',
        operators: {
          ...state.operators,
          [action.op]: state.operators[action.op] - 1,
        },
      }
    }

    case 'PRESS_CLEAR': {
      if (state.status !== 'playing') return state
      return {
        ...state,
        expression: [],
        currentInput: '',
      }
    }

    case 'PRESS_EQUALS': {
      if (state.status !== 'playing') return state

      const pending = parsePending(state.currentInput)
      const tokens: Token[] = [...state.expression]
      if (pending !== null) tokens.push({ type: 'number', value: pending })
      while (tokens.length > 0 && tokens[tokens.length - 1]!.type === 'operator') {
        tokens.pop()
      }
      if (tokens.length === 0) return state

      const result = evaluate(tokens)
      const outcome = scoreAttempt(result, state.target)
      const reward = outcome.kind === 'miss' ? 0 : outcome.reward

      const won = outcome.kind === 'exact'
      const isFinalRound = state.round >= state.totalRounds

      return {
        ...state,
        expression: tokens,
        currentInput: String(result),
        lastResult: result,
        lastOutcome: outcome,
        gold: state.gold + reward,
        goldThisRound: reward,
        status: won ? (isFinalRound ? 'gameover' : 'won') : 'playing',
      }
    }

    case 'NEXT_ROUND': {
      if (state.status !== 'won') return state
      const nextRound = state.round + 1
      if (nextRound > state.totalRounds) {
        return { ...state, status: 'gameover' }
      }
      return {
        ...state,
        round: nextRound,
        target: ROUND_TARGETS[nextRound - 1] ?? state.target,
        expression: [],
        currentInput: '',
        operators: { ...STARTING_OPERATORS },
        goldThisRound: 0,
        status: 'playing',
        lastResult: null,
        lastOutcome: null,
      }
    }

    case 'RESET':
      return createInitialState()
  }
}
