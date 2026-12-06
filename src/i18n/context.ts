// Язык и валюта посетителя: контекст и хук. Провайдер — в settings.tsx.

import { createContext, useContext } from 'react'
import type { Dict } from './dict'

export type Lang = 'ru' | 'en'
export type Currency = 'RUB' | 'EUR'

/** Условный курс для демо-цен: 1 € = 100 ₽ */
export const RUB_PER_EUR = 100

export type Settings = {
  lang: Lang
  currency: Currency
  t: Dict
  toggleLang: () => void
  toggleCurrency: () => void
  /** Цена из каталога (в рублях) — в выбранной валюте и формате языка */
  price: (rub: number) => string
}

export const SettingsContext = createContext<Settings | null>(null)

export function useSettings() {
  const ctx = useContext(SettingsContext)
  if (!ctx) throw new Error('useSettings must be used inside SettingsProvider')
  return ctx
}
