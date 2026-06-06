export type Operator = '+' | '-' | '*' | '/'

export type Token =
  | { type: 'number'; value: number }
  | { type: 'operator'; value: Operator }

export type OperatorInventory = Record<Operator, number>

export type GameStatus = 'playing' | 'won' | 'lost' | 'gameover'

export type Outcome =
  | { kind: 'exact'; reward: number }
  | { kind: 'close'; distance: number; reward: number }
  | { kind: 'miss'; distance: number }

export interface GameState {
  round: number
  totalRounds: number
  gold: number
  goldThisRound: number
  target: number
  expression: Token[]
  currentInput: string
  operators: OperatorInventory
  disabledDigits: number[]
  status: GameStatus
  lastResult: number | null
  lastOutcome: Outcome | null
}
