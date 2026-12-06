// Фотографии — Unsplash (лицензия Unsplash). Размеры подбираются через srcset.

const WIDTHS = [480, 800, 1200, 1600, 2000]

export function photoUrl(id: string, width = 1200, quality = 72) {
  return `https://images.unsplash.com/photo-${id}?w=${width}&q=${quality}&auto=format&fit=crop`
}

export function photoSrcSet(id: string, maxWidth = 2000) {
  return WIDTHS.filter((w) => w <= maxWidth)
    .map((w) => `${photoUrl(id, w)} ${w}w`)
    .join(', ')
}

export const PHOTOS = {
  hero: '1507513319174-e556268bb244',
  pour: '1629440408433-a9e951bfbcd8',
  slopes: '1455157823797-3019317cbcf0',
  stillLife: '1532136868905-8094ef8ef5f2',
} as const
