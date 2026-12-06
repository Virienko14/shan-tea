/**
 * QuantityStepper — адаптация компонента «Quantity Stepper» (Spectrum UI)
 * из каталога 21st.dev: https://21st.dev/@arihantcodes_1f7b8c4d/components/quantity-stepper
 *
 * Изменения: framer-motion → motion/react, русские подписи, токены SHAN
 * вместо нейтральной палитры, увеличенные зоны нажатия (≥ 40px),
 * убран тёмный режим (у сайта одна светлая тема).
 *
 * Поведение оригинала сохранено: «прокрутка» цифр по направлению изменения,
 * ускорение при удержании, лёгкая встряска у границ, ARIA spinbutton,
 * учёт prefers-reduced-motion.
 *
 * Добавлено для SHAN: подписи на языке сайта; onRemove — на минимуме минус становится
 * корзиной и убирает товар; число можно нажать и ввести количество с клавиатуры.
 */

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type KeyboardEvent,
  type MouseEvent,
  type PointerEvent,
} from 'react'
import { AnimatePresence, motion, useAnimationControls, useReducedMotion } from 'motion/react'
import { Minus, Plus, Trash2 } from 'lucide-react'
import { useSettings } from '@/i18n/context'
import { cn } from '@/lib/utils'

export interface QuantityStepperProps {
  value?: number
  defaultValue?: number
  onValueChange?: (value: number) => void
  min?: number
  max?: number
  step?: number
  size?: 'sm' | 'md'
  disabled?: boolean
  /** Название товара — попадает в подписи для скринридера */
  itemName?: string
  /** Если задано: на минимуме минус убирает товар (вместо упора в границу) */
  onRemove?: () => void
  className?: string
}

const HOLD_DELAY = 400
const HOLD_INTERVAL = 90
const HOLD_FAST_INTERVAL = 45
const HOLD_FAST_AFTER = 8
const FLASH_DURATION = 400

const SPRING_SNAPPY = { type: 'spring', stiffness: 500, damping: 30 } as const
const ROLL_SPRING = { type: 'spring', stiffness: 400, damping: 30 } as const
const ROLL_REPEAT = { duration: 0.1, ease: 'easeOut' } as const
const SHAKE = [0, -4, 4, -2, 2, 0]

const SIZES = {
  sm: { container: 'h-12 gap-0 px-0.5', button: 'h-11 w-11', icon: 15, value: 'h-9 min-w-7 text-[15px]' },
  md: { container: 'h-12 gap-0.5 px-0.5', button: 'h-11 w-11', icon: 16, value: 'h-10 min-w-9 text-base' },
} as const

const rollVariants = {
  enter: (direction: number) => ({ y: direction * 12, opacity: 0 }),
  center: { y: 0, opacity: 1 },
  exit: (direction: number) => ({ y: direction * -12, opacity: 0 }),
}

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v))

export function QuantityStepper({
  value: valueProp,
  defaultValue = 1,
  onValueChange,
  min = 1,
  max = 99,
  step = 1,
  size = 'md',
  disabled = false,
  itemName,
  onRemove,
  className,
}: QuantityStepperProps) {
  const reduce = useReducedMotion()
  const { t } = useSettings()
  const label = itemName ? `${t.stepper.quantity}: ${itemName}` : t.stepper.quantity
  const suffix = itemName ? `: ${itemName}` : ''
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)
  const [internal, setInternal] = useState(() => clamp(defaultValue, min, max))
  const [direction, setDirection] = useState(1)
  const [flash, setFlash] = useState(0)
  const [repeating, setRepeating] = useState(false)
  const [announcement, setAnnouncement] = useState('')
  const shake = useAnimationControls()

  const current = clamp(valueProp ?? internal, min, max)
  const atMin = current <= min
  const atMax = current >= max
  const s = SIZES[size]

  const valueRef = useRef(current)
  useEffect(() => {
    valueRef.current = current
  }, [current])

  const delayRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const repeatRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const countRef = useRef(0)

  const stopRepeat = useCallback(() => {
    if (delayRef.current !== null) clearTimeout(delayRef.current)
    if (repeatRef.current !== null) clearInterval(repeatRef.current)
    delayRef.current = null
    repeatRef.current = null
    countRef.current = 0
    setRepeating(false)
  }, [])

  useEffect(() => stopRepeat, [stopRepeat])

  useEffect(() => {
    if (flash === 0) return
    if (!reduce) {
      shake.set({ x: 0 })
      void shake.start({ x: SHAKE, transition: { duration: 0.3, ease: 'easeInOut' } })
    }
    const id = setTimeout(() => setFlash(0), FLASH_DURATION)
    return () => clearTimeout(id)
  }, [flash, reduce, shake])

  const commit = useCallback(
    (next: number) => {
      setDirection(next > valueRef.current ? 1 : -1)
      valueRef.current = next
      if (valueProp === undefined) setInternal(next)
      onValueChange?.(next)
    },
    [valueProp, onValueChange],
  )

  const stepBy = useCallback(
    (delta: number) => {
      const next = clamp(valueRef.current + delta, min, max)
      if (next === valueRef.current) {
        if (delta < 0 && onRemove) {
          onRemove()
          return false
        }
        setFlash((c) => c + 1)
        setAnnouncement(delta < 0 ? t.stepper.min(min) : t.stepper.max(max))
        return false
      }
      commit(next)
      setAnnouncement(`${label}: ${next}`)
      return true
    },
    [min, max, commit, label, onRemove, t],
  )

  const startHold = (delta: number) => (event: PointerEvent<HTMLButtonElement>) => {
    if (disabled) return
    if (event.pointerType === 'mouse' && event.button !== 0) return
    stopRepeat()
    if (!stepBy(delta)) return
    delayRef.current = setTimeout(() => {
      setRepeating(true)
      const tick = () => {
        if (!stepBy(delta)) return stopRepeat()
        countRef.current += 1
        if (countRef.current === HOLD_FAST_AFTER) {
          if (repeatRef.current !== null) clearInterval(repeatRef.current)
          repeatRef.current = setInterval(tick, HOLD_FAST_INTERVAL)
        }
      }
      repeatRef.current = setInterval(tick, HOLD_INTERVAL)
    }, HOLD_DELAY)
  }

  // Клавиатура и скринридеры присылают click без pointer-событий (detail === 0)
  const onButtonClick = (delta: number) => (event: MouseEvent<HTMLButtonElement>) => {
    if (event.detail === 0) stepBy(delta)
  }

  const onSpinKey = (event: KeyboardEvent<HTMLSpanElement>) => {
    if (disabled) return
    const map: Record<string, number> = {
      ArrowUp: current + step,
      ArrowRight: current + step,
      ArrowDown: current - step,
      ArrowLeft: current - step,
      Home: min,
      End: max,
    }
    if (!(event.key in map)) return
    event.preventDefault()
    const next = clamp(map[event.key], min, max)
    if (next === current) {
      if (event.key !== 'Home' && event.key !== 'End') {
        setFlash((c) => c + 1)
        setAnnouncement(next <= min ? t.stepper.min(min) : t.stepper.max(max))
      }
      return
    }
    commit(next)
  }

  // Ввод числа с клавиатуры: нажать на число → поле ввода; Enter или уход фокуса — применить
  const startEdit = () => {
    if (disabled) return
    setDraft(String(current))
    setEditing(true)
  }

  useEffect(() => {
    if (!editing) return
    inputRef.current?.focus()
    inputRef.current?.select()
  }, [editing])

  const finishEdit = (apply: boolean) => {
    setEditing(false)
    if (!apply) return
    const typed = parseInt(draft, 10)
    if (Number.isNaN(typed)) return
    if (typed < min && onRemove) return onRemove()
    const next = clamp(typed, min, max)
    if (next !== typed) {
      setFlash((c) => c + 1)
      setAnnouncement(typed < min ? t.stepper.min(min) : t.stepper.max(max))
    }
    if (next !== current) commit(next)
  }

  const onDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value.replace(/\D/g, '').slice(0, 3))
  }

  const onDraftKey = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      event.preventDefault()
      finishEdit(true)
    } else if (event.key === 'Escape') {
      event.preventDefault()
      event.stopPropagation() // не закрываем корзину — только отменяем ввод
      finishEdit(false)
    }
  }

  const removeMode = atMin && !!onRemove

  const buttonClasses = cn(
    'flex shrink-0 items-center justify-center rounded-full text-jade-800 transition-colors',
    'hover:bg-jade-100 active:bg-jade-200 disabled:cursor-not-allowed',
    s.button,
  )
  const squish = reduce || disabled ? undefined : { scale: 0.86 }
  const roll = reduce || flash > 0 ? { duration: 0 } : repeating ? ROLL_REPEAT : ROLL_SPRING
  const pressTransition = reduce ? { duration: 0 } : SPRING_SNAPPY

  return (
    <div
      role="group"
      aria-label={label}
      className={cn(
        'inline-flex select-none items-center rounded-full border border-line bg-paper',
        disabled && 'pointer-events-none opacity-50',
        s.container,
        className,
      )}
    >
      <motion.button
        type="button"
        disabled={disabled}
        aria-label={removeMode ? `${t.stepper.remove}${suffix}` : `${t.stepper.decrease}${suffix}`}
        aria-disabled={atMin && !onRemove}
        onPointerDown={startHold(-step)}
        onPointerUp={stopRepeat}
        onPointerLeave={stopRepeat}
        onPointerCancel={stopRepeat}
        onClick={onButtonClick(-step)}
        whileTap={squish}
        transition={pressTransition}
        className={cn(buttonClasses, atMin && !onRemove && 'opacity-40', removeMode && 'hover:text-cinnabar')}
      >
        {removeMode ? (
          <Trash2 size={s.icon} strokeWidth={1.75} aria-hidden="true" />
        ) : (
          <Minus size={s.icon} strokeWidth={1.75} aria-hidden="true" />
        )}
      </motion.button>

      {editing ? (
        <input
          ref={inputRef}
          type="text"
          inputMode="numeric"
          pattern="[0-9]*"
          enterKeyHint="done"
          aria-label={label}
          value={draft}
          onChange={onDraftChange}
          onKeyDown={onDraftKey}
          onBlur={() => finishEdit(true)}
          // 16px — иначе iPhone приближает страницу при фокусе
          className={cn(
            'tabular w-11 rounded-sm border border-jade-700 bg-paper px-1 text-center text-base font-semibold text-ink outline-none',
            s.value,
          )}
        />
      ) : (
      <motion.span
        role="spinbutton"
        aria-valuenow={current}
        aria-valuemin={min}
        aria-valuemax={max}
        aria-label={label}
        aria-description={t.stepper.edit}
        title={t.stepper.edit}
        tabIndex={disabled ? -1 : 0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            startEdit()
          } else if (/^\d$/.test(e.key)) {
            e.preventDefault()
            setDraft(e.key)
            setEditing(true)
          } else onSpinKey(e)
        }}
        onClick={startEdit}
        animate={shake}
        className={cn(
          'tabular flex cursor-text items-center justify-center overflow-hidden rounded-sm px-1 font-semibold transition-colors hover:bg-jade-100',
          flash > 0 ? 'text-cinnabar' : 'text-ink',
          s.value,
        )}
      >
        <AnimatePresence mode="popLayout" initial={false} custom={direction}>
          <motion.span
            key={current}
            className="inline-block"
            custom={direction}
            variants={rollVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={roll}
          >
            {current}
          </motion.span>
        </AnimatePresence>
      </motion.span>
      )}

      <motion.button
        type="button"
        disabled={disabled}
        aria-label={`${t.stepper.increase}${suffix}`}
        aria-disabled={atMax}
        onPointerDown={startHold(step)}
        onPointerUp={stopRepeat}
        onPointerLeave={stopRepeat}
        onPointerCancel={stopRepeat}
        onClick={onButtonClick(step)}
        whileTap={squish}
        transition={pressTransition}
        className={cn(buttonClasses, atMax && 'opacity-40')}
      >
        <Plus size={s.icon} strokeWidth={1.75} aria-hidden="true" />
      </motion.button>

      <span className="sr-only" aria-live="polite">
        {announcement}
      </span>
    </div>
  )
}
