import type { GameStatus, Outcome } from '../types'
import styles from './OutcomeBanner.module.css'

interface OutcomeBannerProps {
  status: GameStatus
  outcome: Outcome | null
  onNext: () => void
  onReset: () => void
}

export function OutcomeBanner({ status, outcome, onNext, onReset }: OutcomeBannerProps) {
  if (status === 'playing') {
    if (!outcome || outcome.kind === 'exact') return null
    return (
      <div className={styles.toast}>
        {outcome.kind === 'close'
          ? `CLOSE! off by ${outcome.distance.toFixed(0)} — +${outcome.reward} gold`
          : `MISS — off by ${outcome.distance.toFixed(0)}`}
      </div>
    )
  }

  if (status === 'won') {
    return (
      <div className={styles.overlay}>
        <div className={styles.card}>
          <h2 className={styles.title}>ROUND CLEAR</h2>
          {outcome?.kind === 'exact' && (
            <p className={styles.sub}>+{outcome.reward} gold</p>
          )}
          <button type="button" className={styles.cta} onClick={onNext}>
            NEXT ROUND
          </button>
        </div>
      </div>
    )
  }

  if (status === 'gameover') {
    return (
      <div className={styles.overlay}>
        <div className={styles.card}>
          <h2 className={styles.title}>RUN COMPLETE</h2>
          <button type="button" className={styles.cta} onClick={onReset}>
            PLAY AGAIN
          </button>
        </div>
      </div>
    )
  }

  return null
}
