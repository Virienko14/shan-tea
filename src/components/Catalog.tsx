import { useId, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, ChevronDown, Plus } from 'lucide-react'
import { TEA_TYPES, type Tea, type TeaType } from '@/data/teas'
import { useSettings } from '@/i18n/context'
import { useTeas } from '@/i18n/use-teas'
import { cn } from '@/lib/utils'
import { Reveal } from './Reveal'
import { TeaPhoto } from './TeaPhoto'

type Sort = 'default' | 'price-asc' | 'price-desc'

const SORTS: Sort[] = ['default', 'price-asc', 'price-desc']

const minPrice = (tea: Tea) => Math.min(...tea.variants.map((v) => v.price))

/** Разные пропорции и положения строк — каталог не превращается в сетку одинаковых карточек */
const LAYOUTS = [
  { image: 'md:w-[84%] lg:w-auto lg:col-span-7', text: 'lg:col-span-4 lg:col-start-9 lg:pt-16', aspect: 'aspect-[4/3]', flip: false },
  { image: 'md:ml-auto md:w-[70%] lg:ml-0 lg:w-auto lg:col-span-5 lg:col-start-8', text: 'lg:col-span-5 lg:col-start-1 lg:row-start-1 lg:pt-28', aspect: 'aspect-[4/5]', flip: true },
  { image: 'md:ml-[8%] md:w-[80%] lg:ml-0 lg:w-auto lg:col-span-6 lg:col-start-2', text: 'lg:col-span-4 lg:col-start-9 lg:pt-8', aspect: 'aspect-[5/4]', flip: false },
  { image: 'md:ml-auto md:w-[66%] lg:ml-0 lg:w-auto lg:col-span-6 lg:col-start-7', text: 'lg:col-span-5 lg:col-start-1 lg:row-start-1 lg:pt-20', aspect: 'aspect-[3/4]', flip: true },
]

export function BodyScale({ value, className }: { value: number; className?: string }) {
  const { t } = useSettings()
  return (
    <span className={cn('inline-flex items-center gap-1', className)} role="img" aria-label={t.catalog.bodyScale(value)}>
      {Array.from({ length: 5 }, (_, i) => (
        <span
          key={i}
          className={cn('h-1.5 w-4 rounded-full', i < value ? 'bg-jade-800' : 'bg-line')}
        />
      ))}
    </span>
  )
}

function TeaRow({
  tea,
  index,
  onOpen,
  onQuickAdd,
}: {
  tea: Tea
  index: number
  onOpen: (tea: Tea) => void
  onQuickAdd: (tea: Tea) => void
}) {
  const { t, price } = useSettings()
  const layout = LAYOUTS[index % LAYOUTS.length]
  const first = tea.variants[0]
  const titleId = `tea-${tea.id}-title`

  return (
    <motion.li
      layout="position"
      initial={{ opacity: 0, y: 32 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, transition: { duration: 0.2 } }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      aria-labelledby={titleId}
      className="grid grid-cols-1 gap-7 md:gap-10 lg:grid-cols-12 lg:gap-6"
    >
      <div className={cn('relative', layout.image)}>
        <button
          type="button"
          tabIndex={-1}
          aria-hidden="true"
          onClick={() => onOpen(tea)}
          className={cn('group relative block w-full overflow-hidden bg-sand', layout.aspect)}
        >
          <TeaPhoto
            photo={tea.photo}
            alt=""
            width={1000}
            sizes="(min-width: 768px) 50vw, 100vw"
            boxClassName="transition-transform duration-[1.2s] ease-[var(--ease-out-soft)] group-hover:scale-[1.04]"
          />
        </button>
        <span
          aria-hidden="true"
          className={cn(
            'pointer-events-none absolute -bottom-5 font-cjk text-5xl leading-none text-jade-900 [writing-mode:vertical-rl] lg:-bottom-8 lg:text-6xl',
            layout.flip ? 'left-4 lg:-left-8' : 'right-4 lg:-right-8',
          )}
        >
          <span className="bg-milk px-2 py-3">{tea.hanzi}</span>
        </span>
      </div>

      <div className={cn('flex flex-col pt-4 md:max-w-xl', layout.text)}>
        <p className="flex items-center gap-3 text-[13px] font-semibold uppercase tracking-[0.18em] text-jade-700">
          <span aria-hidden="true" className="tabular text-cinnabar">0{index + 1}</span>
          {t.typeLabel[tea.type]} · {tea.region}
        </p>
        <h3
          id={titleId}
          className="mt-4 font-display text-[clamp(2.25rem,6vw,4.5rem)] font-medium leading-[0.95] text-jade-900"
        >
          {tea.name}
        </h3>
        <p className="mt-1 text-sm italic text-ink-soft">{tea.pinyin}</p>
        <p className="mt-5 text-lg leading-snug text-ink">{tea.tagline}</p>
        <ul className="mt-4 flex flex-wrap gap-x-3 gap-y-1 text-[15px] text-ink-soft" aria-label={t.catalog.notes}>
          {tea.notes.map((note, i) => (
            <li key={note} className="flex items-center gap-3">
              {i > 0 && <span aria-hidden="true" className="size-1 rounded-full bg-cinnabar/70" />}
              {note}
            </li>
          ))}
        </ul>
        <div className="mt-5 flex items-center gap-3 text-sm text-ink-soft">
          <span>{t.catalog.body}</span>
          <BodyScale value={tea.body} />
        </div>

        <div className="mt-8 flex flex-wrap items-end justify-between gap-x-6 gap-y-5 border-t border-line pt-5">
          <p className="leading-tight">
            <span className="block text-[13px] uppercase tracking-[0.16em] text-ink-soft">{t.catalog.from}</span>
            <span className="tabular font-display text-3xl font-semibold text-jade-900">
              {price(first.price)}
            </span>
            <span className="text-sm text-ink-soft"> / {first.label}</span>
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onOpen(tea)}
              aria-label={t.catalog.moreAbout(tea.name)}
              className="inline-flex h-11 items-center gap-1.5 whitespace-nowrap rounded-full border border-jade-800/30 px-5 text-sm font-semibold text-jade-800 transition-colors hover:border-jade-800 hover:bg-jade-100"
            >
              {t.catalog.more}
              <ArrowUpRight size={16} strokeWidth={1.8} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onQuickAdd(tea)}
              aria-label={t.catalog.addItem(`${tea.name}, ${first.label}`)}
              className="inline-flex h-11 items-center gap-1.5 whitespace-nowrap rounded-full bg-jade-800 px-5 text-sm font-semibold text-paper transition-colors hover:bg-jade-900"
            >
              <Plus size={16} strokeWidth={2} aria-hidden="true" />
              {t.catalog.add}
            </button>
          </div>
        </div>
      </div>
    </motion.li>
  )
}

export function Catalog({
  onOpen,
  onQuickAdd,
}: {
  onOpen: (tea: Tea) => void
  onQuickAdd: (tea: Tea) => void
}) {
  const [type, setType] = useState<TeaType | 'all'>('all')
  const [sort, setSort] = useState<Sort>('default')
  const sortId = useId()
  const { t } = useSettings()
  const all = useTeas()

  const teas = useMemo(() => {
    const list = all.filter((x) => type === 'all' || x.type === type)
    if (sort === 'price-asc') return [...list].sort((a, b) => minPrice(a) - minPrice(b))
    if (sort === 'price-desc') return [...list].sort((a, b) => minPrice(b) - minPrice(a))
    return list
  }, [all, type, sort])

  return (
    <section id="catalog" aria-labelledby="catalog-title" className="relative py-24 md:py-36">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <Reveal className="grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-jade-700">{t.catalog.eyebrow}</p>
            <h2
              id="catalog-title"
              className="mt-4 font-display text-[clamp(3rem,7vw,6rem)] font-medium leading-[0.92] text-jade-900"
            >
              {t.catalog.titleA}
              <br />
              <span className="italic text-jade-700">{t.catalog.titleB}</span>
            </h2>
          </div>
          <p className="max-w-sm text-ink-soft md:col-span-4 md:col-start-9">
            {t.catalog.intro}
          </p>
        </Reveal>

        <div className="relative z-20 -mx-5 mt-14 border-y border-line bg-milk/90 px-5 py-3 backdrop-blur-md md:sticky md:top-20 md:-mx-10 md:px-10">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div role="group" aria-label={t.catalog.filter} className="flex flex-wrap gap-1">
              {TEA_TYPES.map((id) => {
                const active = type === id
                const n = id === 'all' ? all.length : all.filter((x) => x.type === id).length
                return (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setType(id)}
                    className={cn(
                      'relative inline-flex h-11 shrink-0 items-center gap-1.5 rounded-full px-3 text-sm font-semibold transition-colors sm:px-4',
                      active ? 'text-paper' : 'text-jade-800 hover:bg-jade-100',
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="filter-pill"
                        className="absolute inset-0 rounded-full bg-jade-800"
                        transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                      />
                    )}
                    <span className="relative">{t.catalog.types[id]}</span>
                    <span className={cn('tabular relative text-xs', active ? 'text-paper/70' : 'text-ink-soft')}>
                      {n}
                    </span>
                  </button>
                )
              })}
            </div>

            <div className="flex items-center gap-2">
              <label htmlFor={sortId} className="text-sm text-ink-soft">
                {t.catalog.sort}
              </label>
              <div className="relative">
                <select
                  id={sortId}
                  value={sort}
                  onChange={(e) => setSort(e.target.value as Sort)}
                  className="h-11 appearance-none rounded-full border border-line bg-paper pr-9 pl-4 text-sm font-semibold text-jade-900 hover:border-jade-700"
                >
                  {SORTS.map((s) => (
                    <option key={s} value={s}>
                      {t.catalog.sorts[s]}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  size={16}
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-jade-800"
                />
              </div>
            </div>
          </div>
        </div>

        <p className="sr-only" aria-live="polite">
          {t.catalog.shown(teas.length)}
        </p>

        {teas.length === 0 ? (
          <div className="py-24 text-center">
            <p className="font-display text-3xl text-jade-900">{t.catalog.empty}</p>
            <button
              type="button"
              onClick={() => setType('all')}
              className="mt-4 h-11 rounded-full border border-jade-800/30 px-5 text-sm font-semibold text-jade-800"
            >
              {t.catalog.showAll}
            </button>
          </div>
        ) : (
          <ul className="mt-16 space-y-28 md:mt-24 md:space-y-40">
            <AnimatePresence mode="popLayout" initial={false}>
              {teas.map((tea, i) => (
                <TeaRow key={tea.id} tea={tea} index={i} onOpen={onOpen} onQuickAdd={onQuickAdd} />
              ))}
            </AnimatePresence>
          </ul>
        )}
      </div>
    </section>
  )
}
