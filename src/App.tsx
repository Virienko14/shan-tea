import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Check } from 'lucide-react'
import { useCart } from '@/cart/store'
import { TEAS, type Tea } from '@/data/teas'
import { useSettings } from '@/i18n/context'
import { BrewGuide } from '@/components/BrewGuide'
import { CartDrawer } from '@/components/CartDrawer'
import { Catalog } from '@/components/Catalog'
import { Faq } from '@/components/Faq'
import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { Hero } from '@/components/Hero'
import { ProductDialog } from '@/components/ProductDialog'
import { Story } from '@/components/Story'

type Toast = { id: number; text: string }

export default function App() {
  const { add } = useCart()
  const { t } = useSettings()
  const [product, setProduct] = useState<Tea | null>(null)
  const [cartOpen, setCartOpen] = useState(false)
  const [brewTeaId, setBrewTeaId] = useState(TEAS[0].id)
  const [toast, setToast] = useState<Toast | null>(null)

  useEffect(() => {
    if (!toast) return
    const id = setTimeout(() => setToast(null), 4000)
    return () => clearTimeout(id)
  }, [toast])

  const addToCart = useCallback(
    (tea: Tea, variantId: string, qty = 1) => {
      add(tea.id, variantId, qty)
      const variant = tea.variants.find((v) => v.id === variantId)
      setToast({ id: Date.now(), text: t.toast.added(`${tea.name}, ${variant?.label ?? ''}`) })
    },
    [add, t],
  )

  // Переход к гиду выполняем после закрытия окна: до этого прокрутка страницы заблокирована
  const scrollToBrew = useRef(false)
  const openBrew = (tea: Tea) => {
    setBrewTeaId(tea.id)
    scrollToBrew.current = true
    setProduct(null)
  }
  const onDialogExited = () => {
    if (!scrollToBrew.current) return
    scrollToBrew.current = false
    // Кадр ожидания: окно успевает размонтироваться, снять блокировку и вернуть фокус
    requestAnimationFrame(() => {
      const brew = document.getElementById('brew')
      brew?.scrollIntoView({ block: 'start' })
      brew?.querySelector<HTMLInputElement>('input[name="brew-tea"]:checked')?.focus({ preventScroll: true })
    })
  }

  return (
    <>
      <a
        href="#catalog"
        className="sr-only z-[60] rounded-full bg-jade-900 px-5 py-3 text-paper focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        {t.skipLink}
      </a>
      <Header onOpenCart={() => setCartOpen(true)} />
      <main>
        <Hero />
        <Catalog onOpen={setProduct} onQuickAdd={(tea) => addToCart(tea, tea.variants[0].id)} />
        <Story />
        <BrewGuide teaId={brewTeaId} onTeaChange={setBrewTeaId} />
        <Faq />
      </main>
      <Footer />

      <ProductDialog
        tea={product}
        onClose={() => setProduct(null)}
        onAdd={(tea, variantId, qty) => {
          addToCart(tea, variantId, qty)
          setProduct(null)
        }}
        onBrew={openBrew}
        onExitComplete={onDialogExited}
      />
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />

      <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-4 z-[45] flex justify-center px-4">
        <AnimatePresence>
          {toast && (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12, transition: { duration: 0.18 } }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-auto flex max-w-md items-center gap-3 rounded-full bg-jade-900 py-2 pr-2 pl-4 text-sm text-paper shadow-xl"
            >
              <Check size={16} strokeWidth={2} aria-hidden="true" className="shrink-0 text-cinnabar-light" />
              <span className="min-w-0">{toast.text}</span>
              <button
                type="button"
                onClick={() => {
                  setToast(null)
                  setCartOpen(true)
                }}
                className="h-9 shrink-0 rounded-full bg-paper px-4 font-semibold text-jade-900 hover:bg-milk"
              >
                {t.toast.open}
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  )
}
