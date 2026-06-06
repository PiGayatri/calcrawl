import styles from './Hud.module.css'

interface HudProps {
  gold: number
  target: number
  round: number
  totalRounds: number
}

export function Hud({ gold, target, round, totalRounds }: HudProps) {
  return (
    <div className={styles.hud}>
      <div className={`${styles.pill} ${styles.gold}`}>
        <span className={styles.label}>GOLD:</span>
        <span className={styles.coin} aria-hidden />
        <span className={styles.value}>{gold.toLocaleString()}</span>
      </div>
      <div className={`${styles.pill} ${styles.target}`}>
        <span className={styles.label}>TARGET:</span>
        <span className={styles.value}>{target}</span>
      </div>
      <div className={`${styles.pill} ${styles.round}`}>
        <span className={styles.label}>ROUND:</span>
        <span className={styles.value}>
          {String(round).padStart(2, '0')}/{String(totalRounds).padStart(2, '0')}
        </span>
      </div>
    </div>
  )
}
