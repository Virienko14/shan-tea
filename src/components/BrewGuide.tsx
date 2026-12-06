import { useEffect, useId, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Pause, Play, RotateCcw, SkipForward } from 'lucide-react'
import { type Tea } from '@/data/teas'
import { useSettings } from '@/i18n/context'
import { useTeas } from '@/i18n/use-teas'
import { PHOTOS, photoUrl } from '@/lib/images'
import { cn } from '@/lib/utils'
import { Reveal } from './Reveal'

const RING = 2 * Math.PI * 54

type Props = { teaId: string; onTeaChange: (id: string) => void }

export function BrewGuide({ teaId, onTeaChange }: Props) {
  const { t } = useSettings()
  const teas = useTeas()
  const tea = teas.find((x) => x.id === teaId) ?? teas[0]
  const [volume, setVolume] = useState(120)
  const volumeId = useId()
  const grams = Math.round(((tea.brewing.gramsPer100 * volume) / 100) * 2) / 2

  return (
    <section
      id="brew"
      aria-labelledby="brew-title"
      className="relative overflow-hidden bg-jade-900 py-24 text-paper md:py-36 [&_:focus-visible]:outline-cinnabar-light"
    >
      <img
        src={photoUrl(PHOTOS.pour, 1600)}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="pointer-events-none absolute inset-y-0 right-0 hidden h-full w-[38%] object-cover opacity-45 [mask-image:linear-gradient(to_right,transparent,black_45%)] lg:block"
      />

      <div className="relative mx-auto max-w-[1440px] px-5 md:px-10">
        <Reveal className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-jade-200">{t.brew.eyebrow}</p>
          <h2
            id="brew-title"
            className="mt-4 font-display text-[clamp(2.75rem,6.5vw,5.5rem)] font-medium leading-[0.95]"
          >
            {t.brew.titleA} <span className="italic text-jade-200">{t.brew.titleB}</span>
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-paper/80">
            {t.brew.intro}
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <fieldset>
              <legend className="text-sm font-semibold text-jade-200">{t.brew.tea}</legend>
              <div className="mt-3 grid grid-cols-2 gap-2">
                {teas.map((x) => {
                  const active = x.id === tea.id
                  return (
                    <label
                      key={x.id}
                      className={cn(
                        'flex min-h-14 flex-col items-start justify-center gap-0.5 rounded-sm border px-4 py-2 sm:flex-row sm:items-center sm:justify-between sm:gap-2 transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-cinnabar-light',
                        active
                          ? 'border-paper bg-paper text-jade-900'
                          : 'border-paper/25 text-paper hover:border-paper/60',
                      )}
                    >
                      <input
                        type="radio"
                        name="brew-tea"
                        value={x.id}
                        checked={active}
                        onChange={() => onTeaChange(x.id)}
                        className="sr-only"
                      />
                      <span className="font-display text-xl font-semibold leading-tight">{x.name}</span>
                      <span aria-hidden="true" className={cn('font-cjk text-sm whitespace-nowrap', active ? 'text-cinnabar' : 'text-paper/50')}>
                        {x.hanzi}
                      </span>
                    </label>
                  )
                })}
              </div>
            </fieldset>

            <div className="mt-10">
              <div className="flex items-baseline justify-between">
                <label htmlFor={volumeId} className="text-sm font-semibold text-jade-200">
                  {t.brew.volume}
                </label>
                <output htmlFor={volumeId} className="tabular font-display text-2xl font-semibold">
                  {volume} {t.brew.ml}
                </output>
              </div>
              <input
                id={volumeId}
                type="range"
                min={80}
                max={250}
                step={10}
                value={volume}
                onChange={(e) => setVolume(Number(e.target.value))}
                className="mt-4 h-11 w-full cursor-pointer accent-cinnabar"
              />
              <div className="flex justify-between text-xs text-paper/60" aria-hidden="true">
                <span>80 {t.brew.ml}</span>
                <span>250 {t.brew.ml}</span>
              </div>
            </div>

            <dl className="mt-10 grid grid-cols-3 border-y border-paper/20">
              {[
                { label: t.brew.water, value: `${tea.brewing.temp}°`, unit: 'C' },
                { label: t.brew.leaf, value: String(grams).replace('.', t.brew.decimal), unit: t.brew.grams },
                { label: t.brew.steeps, value: String(tea.brewing.steeps.length), unit: '+' },
              ].map((item, i) => (
                <div key={item.label} className={cn('py-5', i > 0 && 'border-l border-paper/20 pl-4')}>
                  <dt className="text-[13px] uppercase tracking-[0.16em] text-jade-200">{item.label}</dt>
                  <dd className="mt-1 font-display text-4xl font-medium md:text-5xl">
                    <AnimatePresence mode="popLayout" initial={false}>
                      <motion.span
                        key={item.value}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.25 }}
                        className="tabular inline-block"
                      >
                        {item.value}
                      </motion.span>
                    </AnimatePresence>
                    <span className="ml-0.5 text-xl text-paper/70">{item.unit}</span>
                  </dd>
                </div>
              ))}
            </dl>

            <ol className="mt-8 space-y-3 text-[15px] leading-relaxed text-paper/80">
              <li className="flex gap-3">
                <span aria-hidden="true" className="tabular font-semibold text-cinnabar-light">01</span>
                {t.brew.step1}
              </li>
              <li className="flex gap-3">
                <span aria-hidden="true" className="tabular font-semibold text-cinnabar-light">02</span>
                {tea.brewing.rinse}
              </li>
              <li className="flex gap-3">
                <span aria-hidden="true" className="tabular font-semibold text-cinnabar-light">03</span>
                {t.brew.step3}
              </li>
            </ol>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <SteepTimer key={tea.id} tea={tea} />
          </div>
        </div>
      </div>
    </section>
  )
}

function SteepTimer({ tea }: { tea: Tea }) {
  const { t } = useSettings()
  const steeps = tea.brewing.steeps
  const [index, setIndex] = useState(0)
  const [remaining, setRemaining] = useState(steeps[0] * 1000)
  const [running, setRunning] = useState(false)
  const [done, setDone] = useState<number[]>([])
  const [announce, setAnnounce] = useState('')
  const endRef = useRef(0)

  const duration = steeps[index] * 1000
  const progress = 1 - remaining / duration
  const finished = remaining <= 0

  useEffect(() => {
    if (!running) return
    endRef.current = Date.now() + remaining
    const id = setInterval(() => {
      const left = Math.max(0, endRef.current - Date.now())
      setRemaining(left)
      if (left === 0) {
        setRunning(false)
        setDone((d) => (d.includes(index) ? d : [...d, index]))
        setAnnounce(t.brew.ready(index + 1))
      }
    }, 100)
    return () => clearInterval(id)
    // remaining намеренно не в зависимостях: время отсчитывается от момента старта
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running, index])

  const select = (i: number) => {
    setRunning(false)
    setIndex(i)
    setRemaining(steeps[i] * 1000)
    setAnnounce('')
  }

  const toggle = () => {
    if (finished) {
      setRemaining(duration)
      setRunning(true)
      return
    }
    setRunning((r) => !r)
  }

  const seconds = Math.ceil(remaining / 1000)
  const hasNext = index < steeps.length - 1

  return (
    <div className="rounded-sm border border-paper/20 bg-jade-950/40 p-6 backdrop-blur-sm md:p-10">
      <div className="flex items-baseline justify-between gap-4">
        <h3 className="font-display text-3xl font-medium">{t.brew.timer}</h3>
        <span className="text-sm text-paper/70">{tea.name}</span>
      </div>

      <div className="mt-8 flex flex-col items-center gap-8 sm:flex-row sm:items-center sm:gap-10">
        <div className="relative size-52 shrink-0 md:size-60">
          <svg viewBox="0 0 120 120" className="size-full -rotate-90" aria-hidden="true">
            <circle cx="60" cy="60" r="54" fill="none" stroke="currentColor" strokeWidth="2" className="text-paper/15" />
            <circle
              cx="60"
              cy="60"
              r="54"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray={RING}
              strokeDashoffset={RING * (1 - progress)}
              className={finished ? 'text-cinnabar-light' : 'text-paper'}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <span className="text-[13px] uppercase tracking-[0.16em] text-jade-200">{t.brew.steep(index + 1)}</span>
            <span className="tabular font-display text-7xl leading-none font-medium" role="timer" aria-label={t.brew.left(seconds)}>
              {seconds}
            </span>
            <span className="text-sm text-paper/70">{finished ? t.brew.pourOut : t.brew.secondsWord}</span>
          </div>
        </div>

        <div className="flex w-full flex-col gap-3">
          <button
            type="button"
            onClick={toggle}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-paper px-6 text-[15px] font-semibold text-jade-900 transition-colors hover:bg-milk"
          >
            {running ? (
              <>
                <Pause size={18} strokeWidth={1.8} aria-hidden="true" /> {t.brew.pause}
              </>
            ) : (
              <>
                <Play size={18} strokeWidth={1.8} aria-hidden="true" />
                {finished ? t.brew.repeat : remaining < duration ? t.brew.resume : t.brew.start}
              </>
            )}
          </button>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => select(index)}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-paper/30 text-sm font-semibold transition-colors hover:border-paper"
            >
              <RotateCcw size={16} strokeWidth={1.8} aria-hidden="true" /> {t.brew.reset}
            </button>
            <button
              type="button"
              onClick={() => hasNext && select(index + 1)}
              disabled={!hasNext}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-paper/30 text-sm font-semibold transition-colors hover:border-paper disabled:cursor-not-allowed disabled:opacity-40"
            >
              <SkipForward size={16} strokeWidth={1.8} aria-hidden="true" /> {t.brew.next}
            </button>
          </div>
        </div>
      </div>

      <p className="sr-only" aria-live="assertive">
        {announce}
      </p>

      <div className="mt-10">
        <p className="text-sm font-semibold text-jade-200" id="steeps-label">
          {t.brew.steepsSeconds}
        </p>
        <ol aria-labelledby="steeps-label" className="mt-3 grid grid-cols-6 gap-1.5">
          {steeps.map((s, i) => {
            const active = i === index
            const complete = done.includes(i)
            return (
              <li key={i}>
                <button
                  type="button"
                  onClick={() => select(i)}
                  aria-current={active ? 'step' : undefined}
                  aria-label={t.brew.steepLabel(i + 1, s, complete)}
                  className={cn(
                    'tabular flex h-14 w-full flex-col items-center justify-center rounded-sm border text-sm transition-colors',
                    active
                      ? 'border-paper bg-paper text-jade-900'
                      : complete
                        ? 'border-paper/30 bg-paper/10 text-paper'
                        : 'border-paper/20 text-paper/80 hover:border-paper/60',
                  )}
                >
                  <span className="text-xs font-medium opacity-80">{i + 1}</span>
                  <span className="font-semibold">{s}</span>
                </button>
              </li>
            )
          })}
        </ol>
        <p className="mt-4 text-sm text-paper/70">
          {t.brew.later}
        </p>
      </div>
    </div>
  )
}
