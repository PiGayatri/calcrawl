import { useCallback, useMemo, useReducer } from 'react'
import type { Operator } from '../types'
import { createInitialState } from '../state/initialState'
import { gameReducer } from '../state/reducer'

export function useGame() {
  const [state, dispatch] = useReducer(gameReducer, undefined, () =>
    createInitialState(),
  )

  const actions = useMemo(
    () => ({
      pressDigit: (digit: number) => dispatch({ type: 'PRESS_DIGIT', digit }),
      pressDecimal: () => dispatch({ type: 'PRESS_DECIMAL' }),
      pressOperator: (op: Operator) => dispatch({ type: 'PRESS_OPERATOR', op }),
      pressClear: () => dispatch({ type: 'PRESS_CLEAR' }),
      pressEquals: () => dispatch({ type: 'PRESS_EQUALS' }),
      nextRound: () => dispatch({ type: 'NEXT_ROUND' }),
      reset: () => dispatch({ type: 'RESET' }),
    }),
    [],
  )

  const operatorsExhausted = useCallback(
    () =>
      Object.values(state.operators).every((c) => c <= 0) &&
      state.expression.length === 0 &&
      state.currentInput.length === 0,
    [state.operators, state.expression, state.currentInput],
  )

  return { state, actions, operatorsExhausted: operatorsExhausted() }
}
