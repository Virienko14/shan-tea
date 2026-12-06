import { NAV } from '@/data/nav'
import { useSettings } from '@/i18n/context'
import { Seal } from './Seal'

export function Footer() {
  const { t } = useSettings()
  return (
    <footer className="relative overflow-hidden bg-jade-950 text-paper">
      <div className="mx-auto max-w-[1440px] px-5 pt-20 pb-10 md:px-10 md:pt-28">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:col-span-6">
            <p className="inline-flex items-center gap-2 rounded-full border border-cinnabar-light/60 px-4 py-1.5 text-[13px] font-semibold uppercase tracking-[0.18em] text-cinnabar-light">
              {t.footer.badge}
            </p>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-paper/80">
              {t.footer.text}
            </p>
          </div>

          <nav aria-label={t.footer.nav} className="md:col-span-3 md:col-start-8">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-jade-200">{t.footer.sections}</p>
            <ul className="mt-3">
              {NAV.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="inline-flex h-11 items-center text-paper/85 hover:text-paper hover:underline">
                    {t.nav[item.key]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-2">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-jade-200">{t.footer.resources}</p>
            <ul className="mt-3 text-paper/85">
              <li>
                <a
                  href="https://unsplash.com"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-11 items-center hover:text-paper hover:underline"
                >
                  {t.footer.photos}
                </a>
              </li>
              <li>
                <a
                  href="https://21st.dev"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-11 items-center hover:text-paper hover:underline"
                >
                  {t.footer.components}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-20 flex items-end justify-between gap-6 border-t border-paper/15 pt-8">
          <p
            aria-hidden="true"
            className="font-display text-[clamp(4.5rem,18vw,15rem)] leading-[0.8] font-semibold tracking-[0.06em] text-paper/95"
          >
            SHAN
          </p>
          <Seal className="mb-2 size-16 shrink-0 text-4xl md:size-24 md:text-6xl" />
        </div>
        <p className="mt-6 text-sm text-paper/60">{t.footer.bottom}</p>
      </div>
    </footer>
  )
}
