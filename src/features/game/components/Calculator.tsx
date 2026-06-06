import type { Operator, OperatorInventory } from '../types'
import { ActionPad } from './ActionPad'
import styles from './Calculator.module.css'
import { NumberPad } from './NumberPad'
import { OperatorPad } from './OperatorPad'

interface CalculatorProps {
  operators: OperatorInventory
  disabledDigits: number[]
  onDigit: (d: number) => void
  onDecimal: () => void
  onOperator: (op: Operator) => void
  onClear: () => void
  onEquals: () => void
}

export function Calculator(props: CalculatorProps) {
  return (
    <div className={styles.calculator}>
      <div className={styles.numbers}>
        <NumberPad
          disabledDigits={props.disabledDigits}
          onDigit={props.onDigit}
          onDecimal={props.onDecimal}
        />
      </div>
      <div className={styles.operators}>
        <OperatorPad operators={props.operators} onPress={props.onOperator} />
      </div>
      <div className={styles.actions}>
        <ActionPad onClear={props.onClear} onEquals={props.onEquals} />
      </div>
    </div>
  )
}
