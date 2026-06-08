  import { CLOSE_REWARD_MAX, CLOSE_THRESHOLD, EXACT_REWARD } from '../constants'
import type { Outcome } from '../types'

export function scoreAttempt(result: number, target: number): Outcome {
  const distance = Math.abs(result - target)
  if (distance < 1e-9) {
    return { kind: 'exact', reward: EXACT_REWARD }
  }
  if (distance <= CLOSE_THRESHOLD) {
    const ratio = 1 - distance / (CLOSE_THRESHOLD + 1)
    const reward = Math.max(1, Math.round(CLOSE_REWARD_MAX * ratio))
    return { kind: 'close', distance, reward }
  }
  return { kind: 'miss', distance }
}

export function targetHeatColor(result: number, target: number): string {
  const distance = Math.abs(result - target)
  const range = Math.max(target, 50)
  const t = Math.min(1, distance / range)
  const hue = (1 - t) * 130
  return `hsl(${hue.toFixed(0)} 75% 55%)`
}
