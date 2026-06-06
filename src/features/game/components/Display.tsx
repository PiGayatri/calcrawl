import { useMemo } from 'react'
import type { Token } from '../types'
import { formatExpression } from '../utils/evaluate'
import { targetHeatColor } from '../utils/scoring'
import styles from './Display.module.css'

interface DisplayProps {
  expression: Token[]
  currentInput: string
  lastResult: number | null
  target: number
}

export function Display({ expression, currentInput, lastResult, target }: DisplayProps) {
  const exprText = useMemo(
    () => formatExpression(expression, currentInput),
    [expression, currentInput],
  )

  const liveValue = useMemo(() => {
    if (currentInput.length > 0) return currentInput
    if (lastResult !== null) return formatNumber(lastResult)
    return '0'
  }, [currentInput, lastResult])

  const heat = useMemo(() => {
    if (lastResult === null) return undefined
    return { color: targetHeatColor(lastResult, target) }
  }, [lastResult, target])

  return (
    <div className={styles.display}>
      <div className={styles.expression}>{exprText || ' '}</div>
      <div className={styles.value} style={heat}>
        {liveValue}
      </div>
    </div>
  )
}

function formatNumber(n: number): string {
  if (Number.isInteger(n)) return String(n)
  return n.toFixed(2).replace(/\.?0+$/, '')
}
