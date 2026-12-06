import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Menu, ShoppingBag, X } from 'lucide-react'
import { useCart } from '@/cart/store'
import { useDialog } from '@/lib/use-dialog'
import { cn } from '@/lib/utils'
import { NAV } from '@/data/nav'
import { useSettings } from '@/i18n/context'
import { Seal } from './Seal'

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <Seal className="size-8 text-lg" />
      <span className="font-display text-2xl font-semibold tracking-[0.18em] text-jade-900">SHAN</span>
    </span>
  )
}

/**
 * Переключатель из двух значений одной кнопкой: на телефоне видно только текущее,
 * шире — оба, текущее выделено.
 */
function Toggle({
  options,
  active,
  label,
  onToggle,
}: {
  options: [string, string]
  active: 0 | 1
  label: string
  onToggle: () => void
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={label}
      className="inline-flex h-11 min-w-11 items-center justify-center rounded-full px-1 text-[13px] font-semibold tracking-[0.06em] text-jade-900 transition-colors hover:bg-jade-100 sm:border sm:border-line sm:px-1"
    >
      {options.map((o, i) => (
        <span
          key={o}
          aria-hidden="true"
          className={cn(
            'tabular h-8 min-w-8 items-center justify-center rounded-full px-1.5 transition-colors',
            i === active ? 'inline-flex sm:bg-jade-800 sm:text-paper' : 'hidden text-ink-soft sm:inline-flex',
          )}
        >
          {o}
        </span>
      ))}
    </button>
  )
}

export function Header({ onOpenCart }: { onOpenCart: () => void }) {
  const { count } = useCart()
  const { t, lang, currency, toggleLang, toggleCurrency } = useSettings()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useDialog<HTMLDivElement>(menuOpen, () => setMenuOpen(false))

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Меню не нужно на широких экранах — закрываем при расширении окна
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)')
    const onChange = () => mq.matches && setMenuOpen(false)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  const cartLabel = count > 0 ? t.header.cart(count) : t.header.cartEmpty

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-40 transition-[background-color,border-color,backdrop-filter] duration-300',
          scrolled
            ? 'border-b border-line/70 bg-milk/85 backdrop-blur-md'
            : 'border-b border-transparent bg-transparent',
        )}
      >
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 md:h-20 md:px-10">
          <a href="#top" aria-label={t.header.home} className="inline-flex h-11 items-center rounded-sm">
            <Logo />
          </a>

          <nav aria-label={t.header.mainNav} className="hidden md:block">
            <ul className="flex items-center gap-1 lg:gap-3">
              {NAV.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="group relative inline-flex h-11 items-center px-3 text-[15px] font-medium text-ink-soft transition-colors hover:text-jade-900"
                  >
                    {t.nav[item.key]}
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-3 bottom-2 h-px origin-left scale-x-0 bg-cinnabar transition-transform duration-300 group-hover:scale-x-100"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-0.5 sm:gap-1.5">
            <Toggle
              options={['RU', 'EN']}
              active={lang === 'ru' ? 0 : 1}
              label={t.header.switchLanguage}
              onToggle={toggleLang}
            />
            <Toggle
              options={['₽', '€']}
              active={currency === 'RUB' ? 0 : 1}
              label={t.header.switchCurrency(currency === 'RUB' ? 'EUR' : 'RUB')}
              onToggle={toggleCurrency}
            />
            <button
              type="button"
              onClick={onOpenCart}
              aria-label={cartLabel}
              className="relative inline-flex size-11 items-center justify-center rounded-full text-jade-900 transition-colors hover:bg-jade-100"
            >
              <ShoppingBag size={22} strokeWidth={1.6} aria-hidden="true" />
              <AnimatePresence>
                {count > 0 && (
                  <motion.span
                    key="badge"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    transition={{ type: 'spring', stiffness: 500, damping: 28 }}
                    aria-hidden="true"
                    className="tabular absolute right-0.5 top-0.5 grid min-w-5 place-items-center rounded-full bg-cinnabar px-1 text-[11px] font-bold leading-5 text-paper"
                  >
                    {count}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label={t.header.openMenu}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className="inline-flex size-11 items-center justify-center rounded-full text-jade-900 transition-colors hover:bg-jade-100 md:hidden"
            >
              <Menu size={24} strokeWidth={1.6} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            ref={menuRef}
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label={t.header.menu}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.18 } }}
            transition={{ duration: 0.25 }}
            className="paper-grain fixed inset-0 z-50 flex flex-col bg-milk md:hidden"
          >
            <div className="flex h-16 items-center justify-between px-5">
              <Logo />
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label={t.header.closeMenu}
                className="inline-flex size-11 items-center justify-center rounded-full text-jade-900 hover:bg-jade-100"
              >
                <X size={24} strokeWidth={1.6} aria-hidden="true" />
              </button>
            </div>
            <nav aria-label={t.header.mobileNav} className="flex flex-1 flex-col justify-center px-6 pb-16">
              <ul className="space-y-2">
                {NAV.map((item, i) => (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05 + i * 0.05, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <a
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className="flex items-baseline gap-4 py-2 font-display text-5xl font-medium text-jade-900"
                    >
                      <span aria-hidden="true" className="tabular font-sans text-sm font-medium text-ink-soft">0{i + 1}</span>
                      {t.nav[item.key]}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </nav>
            <p className="px-6 pb-8 text-sm text-ink-soft">{t.header.notShop}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
