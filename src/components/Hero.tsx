import { useRef, type ReactNode } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { ArrowDown, ArrowRight, Info } from 'lucide-react'
import { PHOTOS, photoSrcSet, photoUrl } from '@/lib/images'
import { useSettings } from '@/i18n/context'
import { Seal } from './Seal'

const EASE = [0.22, 1, 0.36, 1] as const

function Line({ children, delay }: { children: ReactNode; delay: number }) {
  return (
    <span className="block overflow-hidden pb-[0.08em]">
      <motion.span
        className="block"
        initial={{ y: '105%' }}
        animate={{ y: 0 }}
        transition={{ duration: 1, delay, ease: EASE }}
      >
        {children}
      </motion.span>
    </span>
  )
}

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const { t, lang } = useSettings()
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '14%'])
  const glyphY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '-18%'])

  return (
    <section
      ref={ref}
      id="top"
      aria-labelledby="hero-title"
      className="relative overflow-hidden pt-24 pb-16 md:pt-28 md:pb-24"
    >
      {/* Огромный иероглиф-фон: декор, скрыт от скринридеров */}
      <motion.span
        aria-hidden="true"
        style={{ y: glyphY }}
        className="pointer-events-none absolute -right-[8vw] top-10 select-none font-cjk text-[62vw] leading-none text-sand/70 md:-right-[2vw] md:top-0 md:text-[44vw]"
      >
        山
      </motion.span>

      <div className="relative mx-auto grid max-w-[1440px] grid-cols-1 gap-12 px-5 md:grid-cols-12 md:gap-6 md:px-10">
        <div className="md:col-span-7 md:pt-10 lg:pt-[4vh]">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="mb-8 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-jade-700 md:mb-10 md:tracking-[0.28em] lg:mb-[4vh]"
          >
            <span className="h-px w-10 bg-cinnabar" aria-hidden="true" />
            {t.hero.eyebrow}
          </motion.p>

          <h1
            key={lang}
            id="hero-title"
            className="font-display text-[clamp(3.4rem,min(11vw,15vh),9.5rem)] font-medium leading-[0.88] tracking-[-0.02em] text-jade-900"
          >
            <Line delay={0.15}>{t.hero.line1}</Line>
            <Line delay={0.27}>{t.hero.line2}</Line>
            <Line delay={0.39}>
              <span className="italic text-jade-700">{t.hero.line3a}</span> {t.hero.line3b}
            </Line>
          </h1>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7, ease: EASE }}
            className="mt-10 max-w-md md:mt-14 lg:mt-[5vh] lg:ml-[18%]"
          >
            <p className="text-lg leading-relaxed text-ink-soft">
              {t.hero.lead}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <a
                href="#catalog"
                className="group inline-flex h-13 items-center gap-3 rounded-full bg-jade-800 px-7 text-[15px] font-semibold text-paper transition-colors hover:bg-jade-900"
              >
                {t.hero.cta}
                <ArrowRight
                  size={18}
                  strokeWidth={1.8}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </a>
              <a
                href="#brew"
                className="inline-flex h-11 items-center border-b border-jade-800/40 text-[15px] font-semibold text-jade-800 transition-colors hover:border-cinnabar hover:text-cinnabar"
              >
                {t.hero.brew}
              </a>
            </div>
            <p className="mt-6 flex items-start gap-2 text-[13px] leading-relaxed text-ink-soft">
              <Info size={14} strokeWidth={1.8} aria-hidden="true" className="mt-0.5 shrink-0 text-cinnabar" />
              {t.hero.concept}
            </p>
          </motion.div>
        </div>

        <div className="relative md:col-span-5 md:mt-24">
          <motion.figure
            initial={reduce ? false : { clipPath: 'inset(100% 0% 0% 0%)' }}
            animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
            transition={{ duration: 1.3, delay: 0.25, ease: EASE }}
            className="relative ml-auto aspect-[4/5] w-[88%] overflow-hidden rounded-t-full bg-jade-900 md:w-full"
          >
            <motion.img
              style={{ y: imageY, scale: 1.15 }}
              src={photoUrl(PHOTOS.hero, 1200)}
              srcSet={photoSrcSet(PHOTOS.hero)}
              sizes="(min-width: 768px) 40vw, 88vw"
              alt={t.hero.photoAlt}
              width={1200}
              height={1500}
              fetchPriority="high"
              className="h-full w-full object-cover"
            />
          </motion.figure>

          <motion.div
            initial={{ opacity: 0, rotate: -14, scale: 0.8 }}
            animate={{ opacity: 1, rotate: -6, scale: 1 }}
            transition={{ duration: 0.7, delay: 1.1, ease: EASE }}
            className="absolute -left-1 bottom-10 lg:-left-10 lg:bottom-16"
          >
            <Seal className="size-20 text-5xl md:size-24 md:text-6xl" />
          </motion.div>

          <p
            className="absolute -right-1 top-8 hidden text-xs font-semibold uppercase tracking-[0.3em] text-ink-soft [writing-mode:vertical-rl] lg:-right-8 lg:block"
            aria-hidden="true"
          >
            {t.hero.regions}
          </p>
        </div>
      </div>

      <div className="relative mx-auto mt-16 hidden max-w-[1440px] items-center gap-3 px-10 text-sm text-ink-soft md:flex">
        <ArrowDown size={16} strokeWidth={1.6} aria-hidden="true" className="text-cinnabar" />
        {t.hero.scrollHint}
      </div>
    </section>
  )
}
