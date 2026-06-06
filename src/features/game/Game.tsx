import { Calculator } from './components/Calculator'
import { Display } from './components/Display'
import { Hud } from './components/Hud'
import { OutcomeBanner } from './components/OutcomeBanner'
import styles from './Game.module.css'
import { useGame } from './hooks/useGame'

export function Game() {
  const { state, actions } = useGame()

  return (
    <div className={styles.frame}>
      <div className={styles.cabinet}>
        <div className={styles.ventLeft} aria-hidden>
          <span /><span /><span /><span /><span /><span /><span /><span /><span /><span />
        </div>
        <div className={styles.ventRight} aria-hidden>
          <span /><span /><span /><span /><span /><span /><span /><span /><span /><span />
        </div>
        <div className={styles.shell}>
          <div className={styles.titlePlate} aria-hidden>
            <span className={styles.statusDot} data-state="on" />
            <span className={styles.titleMark}>CALCRAWL</span>
            <span className={styles.statusDot} data-state="blink" />
          </div>
          <div className={styles.topVent} aria-hidden>
            <span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span />
          </div>
          <Hud
            gold={state.gold}
            target={state.target}
            round={state.round}
            totalRounds={state.totalRounds}
          />
          <Display
            expression={state.expression}
            currentInput={state.currentInput}
            lastResult={state.lastResult}
            target={state.target}
          />
          <Calculator
            operators={state.operators}
            disabledDigits={state.disabledDigits}
            onDigit={actions.pressDigit}
            onDecimal={actions.pressDecimal}
            onOperator={actions.pressOperator}
            onClear={actions.pressClear}
            onEquals={actions.pressEquals}
          />
          <div className={styles.bottomSeam} aria-hidden />
          <OutcomeBanner
            status={state.status}
            outcome={state.lastOutcome}
            onNext={actions.nextRound}
            onReset={actions.reset}
          />
        </div>
      </div>
    </div>
  )
}
