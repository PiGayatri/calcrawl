import { OPERATOR_ORDER } from '../constants'
import type { Operator, OperatorInventory } from '../types'
import styles from './OperatorPad.module.css'

interface OperatorPadProps {
  operators: OperatorInventory
  onPress: (op: Operator) => void
}

const GLYPH: Record<Operator, string> = {
  '+': '+',
  '-': '−',
  '*': '∗',
  '/': '∕',
}

const LABEL: Record<Operator, string> = {
  '+': 'plus',
  '-': 'minus',
  '*': 'times',
  '/': 'divide',
}

export function OperatorPad({ operators, onPress }: OperatorPadProps) {
  return (
    <div className={styles.pad}>
      {OPERATOR_ORDER.map((op) => {
        const count = operators[op]
        const disabled = count <= 0
        return (
          <button
            key={op}
            type="button"
            className={styles.key}
            disabled={disabled}
            onClick={() => onPress(op)}
            aria-label={`${LABEL[op]} (${count} left)`}
          >
            <span className={styles.glyph}>{GLYPH[op]}</span>
            <span className={styles.count}>{count}</span>
          </button>
        )
      })}
    </div>
  )
}
