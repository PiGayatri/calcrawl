import styles from './Hud.module.css'

interface HudProps {
  gold: number
  target: number
  round: number
  totalRounds: number
}

function Screws() {
  return (
    <>
      <span className={`${styles.screw} ${styles.screw1}`} aria-hidden />
      <span className={`${styles.screw} ${styles.screw2}`} aria-hidden />
      <span className={`${styles.screw} ${styles.screw3}`} aria-hidden />
      <span className={`${styles.screw} ${styles.screw4}`} aria-hidden />
    </>
  )
}

export function Hud({ gold, target, round, totalRounds }: HudProps) {
  return (
    <div className={styles.hud}>
      <div className={`${styles.pill} ${styles.gold}`}>
        <Screws />
        <span className={styles.label}>GOLD</span>
        <span className={styles.value}>
          <span className={styles.coin} aria-hidden />
          {gold.toLocaleString()}
        </span>
      </div>
      <div className={`${styles.pill} ${styles.target}`}>
        <Screws />
        <span className={styles.label}>TARGET</span>
        <span className={styles.value}>{target}</span>
      </div>
      <div className={`${styles.pill} ${styles.round}`}>
        <Screws />
        <span className={styles.label}>ROUND</span>
        <span className={styles.value}>
          {String(round).padStart(2, '0')}/{String(totalRounds).padStart(2, '0')}
        </span>
      </div>
    </div>
  )
}
