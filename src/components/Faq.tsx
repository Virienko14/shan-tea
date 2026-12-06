/**
 * FAQ — на основе компонента «Editorial service list» (ibrandify UI) из каталога 21st.dev:
 * https://21st.dev/@ibrandify/components/editorial-service-list
 *
 * Взята структура: нумерованные строки, сдвиг заголовка при наведении, плавное
 * раскрытие через grid-template-rows, связка aria-expanded / aria-controls.
 * Изменения: токены и шрифты SHAN, асимметричная раскладка (заголовок слева),
 * тексты на русском и английском, убран демонстрационный «seeking»-режим.
 */

import { useId, useState } from 'react'
import { ChevronRight } from 'lucide-react'
import { useSettings } from '@/i18n/context'
import { cn } from '@/lib/utils'
import { Reveal } from './Reveal'

export function Faq() {
  const [open, setOpen] = useState(0)
  const id = useId()
  const { t } = useSettings()

  return (
    <section id="faq" aria-labelledby="faq-title" className="py-24 md:py-36">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 px-5 md:grid-cols-12 md:gap-6 md:px-10">
        <Reveal className="md:col-span-4">
          <div className="md:sticky md:top-32">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-jade-700">FAQ</p>
            <h2
              id="faq-title"
              className="mt-4 font-display text-[clamp(3rem,6vw,5rem)] font-medium leading-[0.95] text-jade-900"
            >
              {t.faq.title} <span className="italic text-jade-700">{t.faq.titleB}</span>
            </h2>
            <p className="mt-6 max-w-xs text-ink-soft">
              {t.faq.intro}
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="md:col-span-8 md:col-start-5">
          <div className="border-b border-line">
            {t.faq.items.map((item, i) => {
              const expanded = open === i
              return (
                <div key={item.q} className="border-t border-line">
                  <h3>
                    <button
                      type="button"
                      id={`${id}-q-${i}`}
                      aria-expanded={expanded}
                      aria-controls={`${id}-a-${i}`}
                      onClick={() => setOpen(expanded ? -1 : i)}
                      className="group flex w-full items-center gap-4 py-6 text-left md:py-7"
                    >
                      <span aria-hidden="true" className="tabular w-8 shrink-0 text-sm font-semibold text-cinnabar md:w-12">
                        0{i + 1}
                      </span>
                      <span
                        className={cn(
                          'font-display text-2xl leading-tight font-medium text-jade-900 transition-transform duration-300 md:text-3xl',
                          expanded ? 'translate-x-2' : 'group-hover:translate-x-2',
                        )}
                      >
                        {item.q}
                      </span>
                      <span aria-hidden="true" className="ml-auto hidden shrink-0 text-[13px] uppercase tracking-[0.14em] text-ink-soft lg:inline">
                        {item.tag}
                      </span>
                      <ChevronRight
                        size={20}
                        strokeWidth={1.6}
                        aria-hidden="true"
                        className={cn(
                          'ml-auto shrink-0 text-ink-soft transition-transform duration-300 group-hover:text-jade-900 lg:ml-6',
                          expanded && 'rotate-90 text-cinnabar',
                        )}
                      />
                    </button>
                  </h3>
                  <div
                    id={`${id}-a-${i}`}
                    role="region"
                    aria-labelledby={`${id}-q-${i}`}
                    inert={!expanded}
                    className={cn(
                      'grid transition-[grid-template-rows,opacity] duration-300 ease-out',
                      expanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
                    )}
                  >
                    <div className="overflow-hidden">
                      <p className="max-w-2xl pb-7 pl-12 text-[17px] leading-relaxed text-ink-soft md:pl-16">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
