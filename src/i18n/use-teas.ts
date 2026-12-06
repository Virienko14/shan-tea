import { useMemo } from 'react'
import { TEAS, localizeTea, type Tea } from '@/data/teas'
import { useSettings } from './context'

/** Каталог на выбранном языке */
export function useTeas() {
  const { lang } = useSettings()
  return useMemo(() => TEAS.map((t) => localizeTea(t, lang)), [lang])
}

/** Один чай на выбранном языке (например, из корзины) */
export function useLocalize() {
  const { lang } = useSettings()
  return (tea: Tea) => localizeTea(tea, lang)
}
