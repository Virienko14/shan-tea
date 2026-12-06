import { useMemo, useReducer, type ReactNode } from 'react'
import { getTea } from '@/data/teas'
import { CartContext, reducer, type CartValue } from './store'

export function CartProvider({ children }: { children: ReactNode }) {
  const [raw, dispatch] = useReducer(reducer, [])

  const value = useMemo<CartValue>(() => {
    const lines = raw.flatMap((line) => {
      const tea = getTea(line.teaId)
      const variant = tea?.variants.find((v) => v.id === line.variantId)
      if (!tea || !variant) return []
      return [{ ...line, tea, variant, total: variant.price * line.qty }]
    })
    return {
      lines,
      count: lines.reduce((sum, l) => sum + l.qty, 0),
      subtotal: lines.reduce((sum, l) => sum + l.total, 0),
      add: (teaId, variantId, qty = 1) => dispatch({ type: 'add', teaId, variantId, qty }),
      setQty: (teaId, variantId, qty) => dispatch({ type: 'set', teaId, variantId, qty }),
      remove: (teaId, variantId) => dispatch({ type: 'remove', teaId, variantId }),
      clear: () => dispatch({ type: 'clear' }),
    }
  }, [raw])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
