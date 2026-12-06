import { useEffect, useRef } from 'react'

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

let locks = 0

/**
 * Поведение модального окна: Esc закрывает, Tab не выходит наружу,
 * прокрутка страницы заблокирована, фокус возвращается на кнопку-источник.
 */
export function useDialog<T extends HTMLElement>(open: boolean, onClose: () => void) {
  const ref = useRef<T>(null)
  const onCloseRef = useRef(onClose)
  useEffect(() => {
    onCloseRef.current = onClose
  }, [onClose])

  useEffect(() => {
    if (!open) return
    const previouslyFocused = document.activeElement as HTMLElement | null
    const root = document.documentElement

    // Блокировка прокрутки без сдвига макета из-за полосы прокрутки
    const scrollbar = window.innerWidth - root.clientWidth
    if (locks++ === 0) {
      root.style.overflow = 'hidden'
      root.style.paddingRight = scrollbar > 0 ? `${scrollbar}px` : ''
    }

    const node = ref.current
    const focusFirst = () => {
      const target =
        node?.querySelector<HTMLElement>('[data-autofocus]') ??
        node?.querySelector<HTMLElement>(FOCUSABLE)
      target?.focus({ preventScroll: true })
    }
    const raf = requestAnimationFrame(focusFirst)

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.stopPropagation()
        onCloseRef.current()
        return
      }
      if (event.key !== 'Tab' || !node) return
      const items = [...node.querySelectorAll<HTMLElement>(FOCUSABLE)].filter(
        (el) => el.offsetParent !== null || el === document.activeElement,
      )
      if (items.length === 0) return
      const first = items[0]
      const last = items[items.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      } else if (!node.contains(document.activeElement)) {
        event.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKey)

    return () => {
      cancelAnimationFrame(raf)
      document.removeEventListener('keydown', onKey)
      if (--locks === 0) {
        root.style.overflow = ''
        root.style.paddingRight = ''
      }
      previouslyFocused?.focus?.({ preventScroll: true })
    }
  }, [open])

  return ref
}
