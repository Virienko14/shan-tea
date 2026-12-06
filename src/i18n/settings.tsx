// Провайдер языка и валюты. Выбор хранится в localStorage этого браузера и никуда не отправляется.

import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { RUB_PER_EUR, SettingsContext, type Currency, type Lang } from './context'
import { DICTS } from './dict'

const read = <T extends string>(key: string, allowed: T[], fallback: T): T => {
  try {
    const v = localStorage.getItem(key)
    return allowed.includes(v as T) ? (v as T) : fallback
  } catch {
    return fallback
  }
}

const save = (key: string, value: string) => {
  try {
    localStorage.setItem(key, value)
  } catch {
    // приватный режим — просто не запоминаем
  }
}

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(() => read('shan-lang', ['ru', 'en'], 'ru'))
  const [currency, setCurrency] = useState<Currency>(() => read('shan-currency', ['RUB', 'EUR'], 'RUB'))
  const t = DICTS[lang]

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = t.meta.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.meta.description)
  }, [lang, t])

  const toggleLang = useCallback(() => {
    setLang((l) => {
      const next = l === 'ru' ? 'en' : 'ru'
      save('shan-lang', next)
      return next
    })
  }, [])

  const toggleCurrency = useCallback(() => {
    setCurrency((c) => {
      const next = c === 'RUB' ? 'EUR' : 'RUB'
      save('shan-currency', next)
      return next
    })
  }, [])

  const price = useMemo(() => {
    const format = new Intl.NumberFormat(lang === 'ru' ? 'ru-RU' : 'en-IE', {
      style: 'currency',
      currency,
      currencyDisplay: 'narrowSymbol', // ₽ и €, а не «RUB» в английской версии
      maximumFractionDigits: currency === 'EUR' ? 2 : 0,
      minimumFractionDigits: 0,
    })
    return (rub: number) => format.format(currency === 'EUR' ? rub / RUB_PER_EUR : rub)
  }, [lang, currency])

  const value = useMemo(
    () => ({ lang, currency, t, toggleLang, toggleCurrency, price }),
    [lang, currency, t, toggleLang, toggleCurrency, price],
  )

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>
}
