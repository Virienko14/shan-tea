import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { useSettings } from '@/i18n/context'
import { PHOTOS, photoSrcSet, photoUrl } from '@/lib/images'
import { Reveal } from './Reveal'
import { Seal } from './Seal'

export function Story() {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { t } = useSettings()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['-8%', '8%'])

  return (
    <section id="story" aria-labelledby="story-title" className="relative overflow-hidden bg-paper py-24 md:py-36">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <div ref={ref} className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-6">
          <Reveal className="md:col-span-6 md:row-span-2">
            <figure className="relative aspect-[4/5] overflow-hidden bg-sand md:aspect-[5/6]">
              <motion.img
                style={{ y, scale: 1.18 }}
                src={photoUrl(PHOTOS.slopes, 1200)}
                srcSet={photoSrcSet(PHOTOS.slopes)}
                sizes="(min-width: 768px) 50vw, 100vw"
                alt={t.story.slopesAlt}
                loading="lazy"
                width={1200}
                height={1440}
                className="h-full w-full object-cover"
              />
            </figure>
          </Reveal>

          <div className="md:col-span-5 md:col-start-8 md:pt-10">
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-jade-700">{t.story.eyebrow}</p>
              <h2
                id="story-title"
                className="mt-4 font-display text-[clamp(3rem,6vw,5rem)] font-medium leading-[0.95] text-jade-900"
              >
                {t.story.titleA} <span className="italic text-jade-700">{t.story.titleB}</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1} className="mt-8 space-y-5 text-lg leading-relaxed text-ink-soft">
              <p>{t.story.p1}</p>
              <p>{t.story.p2}</p>
            </Reveal>
          </div>

          <Reveal delay={0.15} className="relative md:col-span-6 md:col-start-7 md:mt-8">
            <blockquote className="relative border-l-2 border-cinnabar pl-6 md:pl-10">
              <p className="font-display text-[clamp(1.9rem,3.6vw,3rem)] font-medium italic leading-[1.1] text-jade-900">
                {t.story.quote}
              </p>
              <footer className="mt-4 text-sm text-ink-soft">{t.story.quoteBy}</footer>
            </blockquote>
            <div className="mt-12 flex items-end gap-6">
              <figure className="w-40 shrink-0 overflow-hidden bg-sand md:w-56">
                <img
                  src={photoUrl(PHOTOS.stillLife, 600)}
                  alt={t.story.stillAlt}
                  loading="lazy"
                  width={600}
                  height={750}
                  className="aspect-[4/5] h-full w-full object-cover"
                />
              </figure>
              <Seal className="mb-2 size-14 rotate-[-5deg] text-3xl" />
            </div>
          </Reveal>
        </div>

        <ol className="mt-24 grid grid-cols-1 border-t border-line md:mt-36 md:grid-cols-3">
          {t.story.principles.map((p, i) => (
            <li
              key={p.title}
              className="border-b border-line py-8 md:border-b-0 md:py-10 md:pr-10 md:[&:not(:first-child)]:border-l md:[&:not(:first-child)]:pl-10"
            >
              <Reveal delay={i * 0.08}>
                <span className="tabular font-display text-5xl font-medium text-cinnabar">0{i + 1}</span>
                <h3 className="mt-4 font-display text-2xl font-semibold leading-tight text-jade-900">{p.title}</h3>
                <p className="mt-3 text-ink-soft">{p.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
