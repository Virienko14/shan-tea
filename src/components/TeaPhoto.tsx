import { useLayoutEffect, useRef, useState } from 'react'
import type { TeaPhotoData } from '@/data/teas'
import { photoSrcSet, photoUrl } from '@/lib/images'
import { cn } from '@/lib/utils'

type Box = { left: number; top: number; width: number; height: number }

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v))

/**
 * Как object-cover, но с кадрированием: точка focus держится в центре рамки, насколько
 * позволяет снимок. Возвращает коробку, в которую кладётся фото.
 */
function coverBox(cw: number, ch: number, ratio: number, focus?: TeaPhotoData['focus']): Box {
  const zoom = focus?.zoom ?? 1
  const height = Math.max(cw / ratio, ch) * zoom
  const width = height * ratio
  const fx = focus?.x ?? 0.5
  const fy = focus?.y ?? 0.5
  return {
    width,
    height,
    left: clamp(cw / 2 - fx * width, cw - width, 0),
    top: clamp(ch / 2 - fy * height, ch - height, 0),
  }
}

/** «(min-width: 768px) 50vw, 100vw» × 1.3 → каждая ширина через calc, чтобы браузер взял снимок крупнее */
const scaleSizes = (sizes: string, zoom: number) =>
  sizes
    .split(',')
    .map((part) => part.trim().replace(/(\S+)$/, `calc($1 * ${zoom})`))
    .join(', ')

type Props = {
  photo: TeaPhotoData
  alt: string
  /** sizes для srcset при zoom = 1 — в vw или px */
  sizes: string
  width: number
  loading?: 'lazy' | 'eager'
  /** Классы для коробки с фото — например, приближение при наведении */
  boxClassName?: string
}

export function TeaPhoto({ photo, alt, sizes, width, loading = 'lazy', boxClassName }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const [box, setBox] = useState<Box | null>(null)
  const zoom = photo.focus?.zoom ?? 1

  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const measure = () => setBox(coverBox(el.clientWidth, el.clientHeight, photo.ratio, photo.focus))
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [photo])

  return (
    <div ref={ref} className="absolute inset-0 overflow-hidden">
      <div className={cn('absolute', boxClassName)} style={box ?? { inset: 0 }}>
        <img
          src={photoUrl(photo.id, width)}
          srcSet={photoSrcSet(photo.id, 2000)}
          sizes={zoom === 1 ? sizes : scaleSizes(sizes, zoom)}
          alt={alt}
          loading={loading}
          width={1000}
          height={Math.round(1000 / photo.ratio)}
          className="h-full w-full object-cover"
        />
      </div>
    </div>
  )
}
