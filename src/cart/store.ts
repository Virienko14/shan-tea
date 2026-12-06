import { createContext, useContext } from 'react'
import type { Tea, TeaVariant } from '@/data/teas'

// Демонстрационная корзина: живёт только в памяти вкладки, никуда не отправляется.

export const MAX_QTY = 20

export type CartLine = { teaId: string; variantId: string; qty: number }

type Action =
  | { type: 'add'; teaId: string; variantId: string; qty: number }
  | { type: 'set'; teaId: string; variantId: string; qty: number }
  | { type: 'remove'; teaId: string; variantId: string }
  | { type: 'clear' }

const same = (line: CartLine, teaId: string, variantId: string) =>
  line.teaId === teaId && line.variantId === variantId

export function reducer(lines: CartLine[], action: Action): CartLine[] {
  switch (action.type) {
    case 'add': {
      const existing = lines.find((l) => same(l, action.teaId, action.variantId))
      if (existing) {
        return lines.map((l) =>
          same(l, action.teaId, action.variantId)
            ? { ...l, qty: Math.min(MAX_QTY, l.qty + action.qty) }
            : l,
        )
      }
      return [...lines, { teaId: action.teaId, variantId: action.variantId, qty: action.qty }]
    }
    case 'set':
      return lines.map((l) =>
        same(l, action.teaId, action.variantId)
          ? { ...l, qty: Math.max(1, Math.min(MAX_QTY, action.qty)) }
          : l,
      )
    case 'remove':
      return lines.filter((l) => !same(l, action.teaId, action.variantId))
    case 'clear':
      return []
  }
}

export type ResolvedLine = CartLine & { tea: Tea; variant: TeaVariant; total: number }

export type CartValue = {
  lines: ResolvedLine[]
  count: number
  subtotal: number
  add: (teaId: string, variantId: string, qty?: number) => void
  setQty: (teaId: string, variantId: string, qty: number) => void
  remove: (teaId: string, variantId: string) => void
  clear: () => void
}

export const CartContext = createContext<CartValue | null>(null)

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used inside CartProvider')
  return ctx
}
