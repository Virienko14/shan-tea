import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Droplets, Leaf, Thermometer, Timer, X } from 'lucide-react'
import { MAX_QTY } from '@/cart/store'
import { type Tea } from '@/data/teas'
import { useSettings } from '@/i18n/context'
import { useLocalize } from '@/i18n/use-teas'
import { useDialog } from '@/lib/use-dialog'
import { cn } from '@/lib/utils'
import { BodyScale } from './Catalog'
import { TeaPhoto } from './TeaPhoto'
import { QuantityStepper } from './ui/quantity-stepper'

type Props = {
  tea: Tea | null
  onClose: () => void
  onAdd: (tea: Tea, variantId: string, qty: number) => void
  onBrew: (tea: Tea) => void
  /** Вызывается, когда окно полностью закрылось (после анимации) */
  onExitComplete?: () => void
}

export function ProductDialog({ tea, onClose, onAdd, onBrew, onExitComplete }: Props) {
  return (
    <AnimatePresence onExitComplete={onExitComplete}>
      {tea && <DialogBody key={tea.id} tea={tea} onClose={onClose} onAdd={onAdd} onBrew={onBrew} />}
    </AnimatePresence>
  )
}

function DialogBody({ tea: source, onClose, onAdd, onBrew }: Props & { tea: Tea }) {
  const { t, price } = useSettings()
  const tea = useLocalize()(source)
  const ref = useDialog<HTMLDivElement>(true, onClose)
  const [variantId, setVariantId] = useState(tea.variants[0].id)
  const [qty, setQty] = useState(1)
  const variant = tea.variants.find((v) => v.id === variantId) ?? tea.variants[0]
  const total = variant.price * qty
  const titleId = `dialog-${tea.id}-title`

  const facts = [
    { icon: Thermometer, label: t.product.water, value: `${tea.brewing.temp} °C` },
    { icon: Leaf, label: t.product.leaf, value: t.product.leafValue(tea.brewing.gramsPer100) },
    { icon: Timer, label: t.product.firstSteep, value: t.product.seconds(tea.brewing.steeps[0]) },
    { icon: Droplets, label: t.product.steeps, value: `${tea.brewing.steeps.length}+` },
  ]

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center md:items-center md:p-8">
      <motion.div
        aria-hidden="true"
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0, transition: { duration: 0.2 } }}
        className="absolute inset-0 bg-jade-950/55 backdrop-blur-[2px]"
      />
      <motion.div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        initial={{ opacity: 0, y: 48 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 32, transition: { duration: 0.2 } }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="relative flex max-h-[92dvh] w-full max-w-5xl flex-col overflow-hidden rounded-t-2xl bg-paper shadow-2xl md:max-h-[88dvh] md:rounded-sm"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={t.product.close}
          className="absolute top-3 right-3 z-10 inline-flex size-11 items-center justify-center rounded-full bg-paper/90 text-jade-900 shadow-sm transition-colors hover:bg-jade-100"
        >
          <X size={22} strokeWidth={1.6} aria-hidden="true" />
        </button>

        <div className="grid min-h-0 flex-1 grid-cols-1 overflow-y-auto overscroll-contain md:grid-cols-2">
        <div className="relative aspect-[16/10] bg-sand md:aspect-auto md:min-h-full">
          <TeaPhoto
            photo={tea.photo}
            alt={tea.photo.alt}
            width={1000}
            loading="eager"
            sizes="(min-width: 768px) 512px, 100vw"
          />
          <span
            aria-hidden="true"
            className="absolute bottom-4 left-4 bg-paper px-2 py-3 font-cjk text-4xl leading-none text-jade-900 [writing-mode:vertical-rl]"
          >
            {tea.hanzi}
          </span>
        </div>

        <div className="flex flex-col px-6 pt-6 md:p-10">
          <p className="pr-12 text-[13px] font-semibold uppercase tracking-[0.2em] text-jade-700">
            {t.typeLabel[tea.type]} · {tea.region}
          </p>
          <h2 id={titleId} className="mt-3 font-display text-5xl font-medium leading-none text-jade-900">
            {tea.name}
          </h2>
          <p className="mt-1 text-sm italic text-ink-soft">
            {tea.pinyin} — {tea.origin.charAt(0).toLowerCase() + tea.origin.slice(1)}
          </p>
          <p className="mt-5 leading-relaxed text-ink">{tea.description}</p>

          <dl className="mt-6 grid grid-cols-2 gap-x-4 gap-y-3 border-y border-line py-5">
            {facts.map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-start gap-2.5">
                <Icon size={18} strokeWidth={1.6} aria-hidden="true" className="mt-0.5 shrink-0 text-cinnabar" />
                <div>
                  <dt className="text-[13px] text-ink-soft">{label}</dt>
                  <dd className="tabular text-[15px] font-semibold text-jade-900">{value}</dd>
                </div>
              </div>
            ))}
          </dl>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm text-ink-soft">
            <span className="flex items-center gap-3">
              {t.catalog.body} <BodyScale value={tea.body} />
            </span>
            <button
              type="button"
              onClick={() => onBrew(tea)}
              className="inline-flex h-11 items-center border-b border-jade-800/40 font-semibold text-jade-800 hover:border-cinnabar hover:text-cinnabar"
            >
              {t.product.toGuide}
            </button>
          </div>

          <fieldset className="mt-6 mb-6 md:mb-0">
            <legend className="text-sm font-semibold text-jade-900">{t.product.pack}</legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {tea.variants.map((v) => (
                <label
                  key={v.id}
                  className={cn(
                    'relative inline-flex h-11 items-center gap-2 rounded-full border px-4 text-sm font-semibold transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-cinnabar',
                    v.id === variantId
                      ? 'border-jade-800 bg-jade-800 text-paper'
                      : 'border-line text-jade-900 hover:border-jade-700',
                  )}
                >
                  <input
                    type="radio"
                    name={`variant-${tea.id}`}
                    value={v.id}
                    checked={v.id === variantId}
                    onChange={() => setVariantId(v.id)}
                    className="sr-only"
                  />
                  {v.label}
                  <span className={cn('tabular font-medium', v.id === variantId ? 'text-paper/75' : 'text-ink-soft')}>
                    {price(v.price)}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          <div className="sticky bottom-0 z-10 -mx-6 mt-auto flex items-center gap-3 border-t border-line bg-paper/95 px-6 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-sm md:static md:mx-0 md:mt-auto md:gap-4 md:border-0 md:bg-transparent md:px-0 md:pt-8 md:pb-0 md:backdrop-blur-none">
            <QuantityStepper value={qty} onValueChange={setQty} min={1} max={MAX_QTY} itemName={`${tea.name}, ${variant.label}`} />
            <button
              type="button"
              onClick={() => onAdd(tea, variant.id, qty)}
              className="inline-flex h-12 min-w-0 flex-1 items-center justify-between gap-3 whitespace-nowrap rounded-full bg-jade-800 px-5 md:px-6 text-[15px] font-semibold text-paper transition-colors hover:bg-jade-900"
            >
              <span>{t.product.add}</span>
              <span className="tabular" aria-live="polite">
                {price(total)}
              </span>
            </button>
          </div>
        </div>
        </div>
      </motion.div>
    </div>
  )
}
