import styles from './NumberPad.module.css'

interface NumberPadProps {
  disabledDigits: number[]
  onDigit: (digit: number) => void
  onDecimal: () => void
}

const ROWS: ReadonlyArray<ReadonlyArray<{ kind: 'digit' | 'dot' | 'blank'; value?: number }>> = [
  [
    { kind: 'digit', value: 1 },
    { kind: 'digit', value: 2 },
    { kind: 'digit', value: 3 },
    { kind: 'blank' },
  ],
  [
    { kind: 'digit', value: 4 },
    { kind: 'digit', value: 5 },
    { kind: 'digit', value: 6 },
    { kind: 'dot' },
  ],
  [
    { kind: 'digit', value: 7 },
    { kind: 'digit', value: 8 },
    { kind: 'digit', value: 9 },
    { kind: 'digit', value: 0 },
  ],
]

export function NumberPad({ disabledDigits, onDigit, onDecimal }: NumberPadProps) {
  return (
    <div className={styles.pad}>
      {ROWS.flat().map((cell, i) => {
        if (cell.kind === 'blank') {
          return <span key={i} className={styles.blank} aria-hidden />
        }
        if (cell.kind === 'dot') {
          return (
            <button
              key={i}
              type="button"
              className={styles.key}
              onClick={onDecimal}
            >
              <span className={styles.cap}>
                <span className={styles.label}>.</span>
              </span>
            </button>
          )
        }
        const disabled = disabledDigits.includes(cell.value!)
        return (
          <button
            key={i}
            type="button"
            className={styles.key}
            disabled={disabled}
            onClick={() => onDigit(cell.value!)}
          >
            <span className={styles.cap}>
              <span className={styles.label}>{cell.value}</span>
            </span>
          </button>
        )
      })}
    </div>
  )
}
