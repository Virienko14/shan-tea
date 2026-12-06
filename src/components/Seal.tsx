import { cn } from '@/lib/utils'

/** Киноварная печать с иероглифом 山 — единственный «красный» элемент бренда */
export function Seal({ className, char = '山' }: { className?: string; char?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'inline-grid place-items-center rounded-[3px] bg-cinnabar font-cjk leading-none text-paper',
        'shadow-[inset_0_0_0_2px_rgb(251_248_242/0.18)]',
        className,
      )}
    >
      {char}
    </span>
  )
}
