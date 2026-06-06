import styles from './ActionPad.module.css'

interface ActionPadProps {
  onClear: () => void
  onEquals: () => void
}

export function ActionPad({ onClear, onEquals }: ActionPadProps) {
  return (
    <div className={styles.pad}>
      <button
        type="button"
        className={`${styles.key} ${styles.clear}`}
        onClick={onClear}
      >
        CLEAR
      </button>
      <button
        type="button"
        className={`${styles.key} ${styles.equals}`}
        onClick={onEquals}
      >
        <span className={styles.equalsGlyph}>=</span>
        <span className={styles.equalsLabel}>EQUALS</span>
      </button>
    </div>
  )
}
