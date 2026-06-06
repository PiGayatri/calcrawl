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
      <div className={styles.shell}>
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
        <OutcomeBanner
          status={state.status}
          outcome={state.lastOutcome}
          onNext={actions.nextRound}
          onReset={actions.reset}
        />
      </div>
    </div>
  )
}
