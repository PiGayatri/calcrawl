import type { Operator, Token } from '../types'

const PRECEDENCE: Record<Operator, number> = {
  '+': 1,
  '-': 1,
  '*': 2,
  '/': 2,
}

function apply(a: number, b: number, op: Operator): number {
  switch (op) {
    case '+':
      return a + b
    case '-':
      return a - b
    case '*':
      return a * b
    case '/':
      return b === 0 ? 0 : a / b
  }
}

export function evaluate(tokens: Token[]): number {
  if (tokens.length === 0) return 0

  const output: Token[] = []
  const ops: Operator[] = []

  for (const t of tokens) {
    if (t.type === 'number') {
      output.push(t)
    } else {
      while (
        ops.length > 0 &&
        PRECEDENCE[ops[ops.length - 1]!] >= PRECEDENCE[t.value]
      ) {
        output.push({ type: 'operator', value: ops.pop()! })
      }
      ops.push(t.value)
    }
  }
  while (ops.length > 0) {
    output.push({ type: 'operator', value: ops.pop()! })
  }

  const stack: number[] = []
  for (const t of output) {
    if (t.type === 'number') {
      stack.push(t.value)
    } else {
      const b = stack.pop() ?? 0
      const a = stack.pop() ?? 0
      stack.push(apply(a, b, t.value))
    }
  }
  return stack[0] ?? 0
}

export function formatExpression(tokens: Token[], pending?: string): string {
  const parts = tokens.map((t) => (t.type === 'number' ? String(t.value) : ` ${t.value} `))
  const tail = pending && pending.length > 0 ? pending : ''
  return (parts.join('') + tail).trim()
}
