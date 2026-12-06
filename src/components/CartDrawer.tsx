import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Info, Trash2, X } from 'lucide-react'
import { MAX_QTY, useCart } from '@/cart/store'
import { useSettings } from '@/i18n/context'
import { useLocalize } from '@/i18n/use-teas'
import { photoUrl } from '@/lib/images'
import { useDialog } from '@/lib/use-dialog'
import { QuantityStepper } from './ui/quantity-stepper'

/** Порог демонстрационной бесплатной доставки (в рублях) — только для визуализации пересчёта */
const FREE_SHIPPING = 6000

function RollingPrice({ value, className }: { value: number; className?: string }) {
  const { price } = useSettings()
  const text = price(value)
  return (
    <span className={`relative inline-flex overflow-hidden ${className ?? ''}`}>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={text}
          initial={{ y: 14, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -14, opacity: 0 }}
          transition={{ duration: 0.18, ease: 'easeOut' }}
          className="tabular inline-block"
        >
          {text}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

export function CartDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  return <AnimatePresence>{open && <Drawer onClose={onClose} />}</AnimatePresence>
}

function Drawer({ onClose }: { onClose: () => void }) {
  const { lines, count, subtotal, setQty, remove, clear } = useCart()
  const { t, price, currency } = useSettings()
  const localize = useLocalize()
  const ref = useDialog<HTMLDivElement>(true, onClose)
  const [notice, setNotice] = useState(false)
  const left = Math.max(0, FREE_SHIPPING - subtotal)
  const progress = Math.min(1, subtotal / FREE_SHIPPING)

  return (
    <div className="fixed inset-0 z-50">
      <motion.div
        aria-hidden="true"
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0, transition: { duration: 0.2 } }}
        className="absolute inset-0 bg-jade-950/50 backdrop-blur-[2px]"
      />
      <motion.div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-title"
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%', transition: { duration: 0.25, ease: [0.4, 0, 1, 1] } }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-paper shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-line px-5 py-4 md:px-7">
          <h2 id="cart-title" className="font-display text-3xl font-medium text-jade-900">
            {t.cart.title}
            {count > 0 && (
              <span className="tabular ml-2 align-middle font-sans text-sm font-semibold text-ink-soft">
                {t.cart.items(count)}
              </span>
            )}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.cart.close}
            className="inline-flex size-11 items-center justify-center rounded-full text-jade-900 hover:bg-jade-100"
          >
            <X size={22} strokeWidth={1.6} aria-hidden="true" />
          </button>
        </div>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <span aria-hidden="true" className="font-cjk text-7xl text-sand">
              空
            </span>
            <p className="mt-4 font-display text-2xl text-jade-900">{t.cart.emptyTitle}</p>
            <p className="mt-2 text-sm text-ink-soft">{t.cart.emptyText}</p>
            <a
              href="#catalog"
              onClick={onClose}
              className="mt-6 inline-flex h-11 items-center rounded-full bg-jade-800 px-6 text-sm font-semibold text-paper hover:bg-jade-900"
            >
              {t.cart.toCatalog}
            </a>
          </div>
        ) : (
          <>
            <div className="border-b border-line px-5 py-4 md:px-7">
              <p className="text-sm text-ink-soft" aria-live="polite">
                {left > 0 ? (
                  <>
                    {t.cart.toFree} <span className="tabular font-semibold text-jade-900">{price(left)}</span>
                  </>
                ) : (
                  <span className="font-semibold text-jade-800">{t.cart.free}</span>
                )}
              </p>
              <div className="mt-2 h-1 overflow-hidden rounded-full bg-sand" aria-hidden="true">
                <motion.div
                  className="h-full origin-left rounded-full bg-jade-800"
                  initial={false}
                  animate={{ scaleX: progress }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>
            </div>

            <ul className="flex-1 divide-y divide-line overflow-y-auto overscroll-contain px-5 md:px-7">
              <AnimatePresence initial={false}>
                {lines.map((line) => {
                  const tea = localize(line.tea)
                  const variantLabel = tea.variants.find((v) => v.id === line.variantId)?.label ?? line.variant.label
                  const itemName = `${tea.name}, ${variantLabel}`
                  return (
                  <motion.li
                    key={`${line.teaId}-${line.variantId}`}
                    layout="position"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, transition: { duration: 0.15 } }}
                    className="flex gap-4 py-5"
                  >
                    <img
                      src={photoUrl(line.tea.photo.id, 200)}
                      alt=""
                      width={80}
                      height={96}
                      className="h-24 w-20 shrink-0 bg-sand object-cover"
                    />
                    <div className="flex min-w-0 flex-1 flex-col">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="font-display text-xl font-semibold leading-tight text-jade-900">{tea.name}</p>
                          <p className="tabular text-sm text-ink-soft">
                            {variantLabel} · {price(line.variant.price)}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => remove(line.teaId, line.variantId)}
                          aria-label={t.cart.remove(itemName)}
                          className="-mt-2.5 -mr-2.5 inline-flex size-11 shrink-0 items-center justify-center rounded-full text-ink-soft transition-colors hover:bg-sand hover:text-cinnabar"
                        >
                          <Trash2 size={18} strokeWidth={1.6} aria-hidden="true" />
                        </button>
                      </div>
                      <div className="mt-auto flex items-center justify-between gap-2 pt-3">
                        <QuantityStepper
                          size="sm"
                          value={line.qty}
                          min={1}
                          max={MAX_QTY}
                          itemName={itemName}
                          onValueChange={(q) => setQty(line.teaId, line.variantId, q)}
                          onRemove={() => remove(line.teaId, line.variantId)}
                        />
                        <RollingPrice value={line.total} className="font-semibold text-jade-900" />
                      </div>
                    </div>
                  </motion.li>
                  )
                })}
              </AnimatePresence>
            </ul>

            <div className="border-t border-line bg-milk px-5 pt-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] md:px-7">
              <dl className="space-y-1.5 text-sm">
                <div className="flex justify-between text-ink-soft">
                  <dt>{t.cart.goods}</dt>
                  <dd>
                    <RollingPrice value={subtotal} />
                  </dd>
                </div>
                <div className="flex justify-between text-ink-soft">
                  <dt>{t.cart.delivery}</dt>
                  <dd>{left > 0 ? t.cart.deliveryDemo : t.cart.deliveryFree}</dd>
                </div>
                <div className="flex items-baseline justify-between pt-2 text-jade-900">
                  <dt className="font-semibold">{t.cart.total}</dt>
                  <dd className="font-display text-3xl font-semibold" aria-live="polite">
                    <RollingPrice value={subtotal} />
                  </dd>
                </div>
              </dl>
              {currency === 'EUR' && <p className="mt-2 text-[12px] leading-snug text-ink-soft">{t.cart.rate}</p>}
              <button
                type="button"
                onClick={() => setNotice(true)}
                aria-describedby="checkout-note"
                className="mt-4 inline-flex h-12 w-full items-center justify-center rounded-full bg-jade-800 text-[15px] font-semibold text-paper transition-colors hover:bg-jade-900"
              >
                {t.cart.checkout}
              </button>
              <p
                id="checkout-note"
                role={notice ? 'status' : undefined}
                className="mt-3 flex items-start gap-2 text-[13px] leading-relaxed text-ink-soft"
              >
                <Info size={14} strokeWidth={1.8} aria-hidden="true" className="mt-0.5 shrink-0 text-cinnabar" />
                {notice ? t.cart.noteLong : t.cart.noteShort}
              </p>
              <button
                type="button"
                onClick={clear}
                className="mt-1 h-11 text-[13px] font-semibold text-ink-soft underline-offset-4 hover:text-cinnabar hover:underline"
              >
                {t.cart.clear}
              </button>
            </div>
          </>
        )}
      </motion.div>
    </div>
  )
}
