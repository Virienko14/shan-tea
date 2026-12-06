// Каталог учебного концепта. Цены демонстрационные, товары не продаются.

export type TeaType = 'oolong' | 'red' | 'puer'

export type TeaVariant = {
  id: string
  label: string
  price: number
}

export type Brewing = {
  /** Температура воды, °C */
  temp: number
  /** Граммы чая на 100 мл воды */
  gramsPer100: number
  /** Длительность проливов в секундах, по порядку */
  steeps: number[]
  /** Короткая подсказка к первому проливу */
  rinse: string
}

export type TeaPhotoData = {
  id: string
  alt: string
  /** Ширина / высота исходного снимка — нужна для кадрирования */
  ratio: number
  /** Кадрирование: точка в долях снимка, которую держим в центре, и приближение */
  focus?: { x: number; y: number; zoom: number }
}

export type Tea = {
  id: string
  name: string
  hanzi: string
  pinyin: string
  type: TeaType
  region: string
  origin: string
  /** Фраза для каталога */
  tagline: string
  description: string
  notes: string[]
  /** Насыщенность от 1 до 5 — для шкалы в карточке */
  body: number
  photo: TeaPhotoData
  variants: TeaVariant[]
  brewing: Brewing
}

/** Порядок фильтров каталога; подписи — в i18n/dict.ts */
export const TEA_TYPES: (TeaType | 'all')[] = ['all', 'oolong', 'red', 'puer']

export const TEAS: Tea[] = [
  {
    id: 'da-hong-pao',
    name: 'Да Хун Пао',
    hanzi: '大红袍',
    pinyin: 'Dà Hóng Páo',
    type: 'oolong',
    region: 'Уишань, Фуцзянь',
    origin: 'Утёсный улун с хребта Уишань',
    tagline: 'Минеральный, тёплый, с долгим послевкусием',
    description:
      'Утёсный улун, выросший на скальных склонах Уишаня. Лист скручен в тёмные длинные полоски и прогрет на углях: в чашке — настой цвета старой меди, глубокий и согревающий. С каждым проливом обжарка отступает, и на первый план выходит минеральность камня.',
    notes: ['печёный хлеб', 'тёмный шоколад', 'сухофрукты', 'минеральность'],
    body: 5,
    photo: {
      id: '1759523710626-199a2da96085',
      alt: 'Тёмные скрученные листья улуна в терракотовой чаше',
      ratio: 1000 / 1112,
    },
    variants: [
      { id: '50', label: '50 г', price: 2900 },
      { id: '100', label: '100 г', price: 5400 },
    ],
    brewing: {
      temp: 98,
      gramsPer100: 7,
      steeps: [10, 12, 15, 20, 30, 45],
      rinse: 'Короткий промыв 5 секунд раскроет лист.',
    },
  },
  {
    id: 'jin-jun-mei',
    name: 'Цзинь Цзюнь Мэй',
    hanzi: '金骏眉',
    pinyin: 'Jīn Jùn Méi',
    type: 'red',
    region: 'Тунмугуань, Фуцзянь',
    origin: 'Красный чай из почек',
    tagline: 'Медовый, бархатный, мягкий',
    description:
      'Красный чай, собранный из молодых почек в горах Тунмугуань. Тонкие закрученные чаинки с золотистым ворсом дают прозрачный янтарный настой без резкости. Хорош для знакомства с китайским чаем: прощает ошибки и раскрывается даже в простой чашке.',
    notes: ['мёд', 'батат', 'какао', 'полевые цветы'],
    body: 3,
    photo: {
      id: '1777178800173-5bd1e663636f',
      alt: 'Сухие чайные листья пересыпают в глиняный чайник',
      ratio: 1.5,
    },
    variants: [
      { id: '50', label: '50 г', price: 3400 },
      { id: '100', label: '100 г', price: 6300 },
    ],
    brewing: {
      temp: 88,
      gramsPer100: 5,
      steeps: [5, 8, 10, 15, 20, 30],
      rinse: 'Промыв не обязателен: почки нежные.',
    },
  },
  {
    id: 'tie-guan-yin',
    name: 'Те Гуань Инь',
    hanzi: '铁观音',
    pinyin: 'Tiě Guānyīn',
    type: 'oolong',
    region: 'Аньси, Фуцзянь',
    origin: 'Слабоокисленный улун',
    tagline: 'Цветочный, сливочный, светлый',
    description:
      'Светлый улун из уезда Аньси. Лист скатан в плотные изумрудные шарики, которые в гайвани раскрываются в целые побеги. Настой светло-золотой, с ароматом орхидеи и сирени и сливочной мягкостью во вкусе.',
    notes: ['орхидея', 'сирень', 'сливки', 'свежая зелень'],
    body: 2,
    photo: {
      id: '1546852199-2d8e8c4aaada',
      alt: 'Гайвань с раскрывшимися зелёными листьями на бамбуковой доске',
      ratio: 1.5,
      focus: { x: 0.72, y: 0.4, zoom: 1.3 },
    },
    variants: [
      { id: '50', label: '50 г', price: 1800 },
      { id: '100', label: '100 г', price: 3300 },
    ],
    brewing: {
      temp: 92,
      gramsPer100: 7,
      steeps: [15, 15, 20, 25, 35, 50],
      rinse: 'Промыв 5 секунд — шарики начнут раскрываться.',
    },
  },
  {
    id: 'sheng-puer',
    name: 'Шэн пуэр',
    hanzi: '生普洱',
    pinyin: 'Shēng Pǔ’ěr',
    type: 'puer',
    region: 'Юньнань',
    origin: 'Прессованный пуэр естественного старения',
    tagline: 'Живой, яркий, с медленной сладостью',
    description:
      'Шэн пуэр из Юньнани, спрессованный в блин. В молодости он бодрый и травянистый, с лёгкой горчинкой, которая быстро сменяется сладостью в горле. С годами вкус становится глубже: шэн хранят и пьют годами, наблюдая, как он меняется.',
    notes: ['абрикос', 'луговые травы', 'мёд', 'лёгкая горчинка'],
    body: 4,
    photo: {
      id: '1765809411613-9870f2f2d459',
      alt: 'Стопки прессованных чайных блинов в бумажной обёртке на полках',
      ratio: 1.5,
    },
    variants: [
      { id: '100', label: '100 г', price: 2600 },
      { id: '357', label: 'Блин 357 г', price: 8200 },
    ],
    brewing: {
      temp: 95,
      gramsPer100: 5,
      steeps: [10, 10, 15, 20, 30, 45],
      rinse: 'Промойте дважды по 5 секунд — прессованный лист раскроется.',
    },
  },
]

export const getTea = (id: string) => TEAS.find((tea) => tea.id === id)

type TeaText = Pick<Tea, 'name' | 'region' | 'origin' | 'tagline' | 'description' | 'notes'> & {
  alt: string
  rinse: string
  variants: Record<string, string>
}

/** Английские тексты чаёв; русские — в самом каталоге выше */
const TEA_EN: Record<string, TeaText> = {
  'da-hong-pao': {
    name: 'Da Hong Pao',
    region: 'Wuyi, Fujian',
    origin: 'Rock oolong from the Wuyi range',
    tagline: 'Mineral, warm, with a long finish',
    description:
      'A rock oolong grown on the cliffs of Wuyishan. The leaf is twisted into long dark strips and roasted over charcoal: in the cup it gives a deep, warming liquor the colour of old copper. With every steep the roast recedes and the minerality of the rock comes forward.',
    notes: ['baked bread', 'dark chocolate', 'dried fruit', 'minerality'],
    alt: 'Dark twisted oolong leaves in a terracotta bowl',
    rinse: 'A short 5-second rinse will open the leaf.',
    variants: { '50': '50 g', '100': '100 g' },
  },
  'jin-jun-mei': {
    name: 'Jin Jun Mei',
    region: 'Tongmuguan, Fujian',
    origin: 'Red tea made from buds',
    tagline: 'Honeyed, velvety, gentle',
    description:
      'A red tea picked from young buds in the Tongmuguan mountains. Thin curled buds with golden down give a clear amber liquor with no harshness. A good first Chinese tea: forgiving of mistakes and open even in a simple cup.',
    notes: ['honey', 'sweet potato', 'cocoa', 'wildflowers'],
    alt: 'Dry tea leaves being poured into a clay teapot',
    rinse: 'No rinse needed: the buds are delicate.',
    variants: { '50': '50 g', '100': '100 g' },
  },
  'tie-guan-yin': {
    name: 'Tie Guan Yin',
    region: 'Anxi, Fujian',
    origin: 'Lightly oxidised oolong',
    tagline: 'Floral, creamy, bright',
    description:
      'A light oolong from Anxi county. The leaf is rolled into tight emerald balls that unfurl into whole shoots in the gaiwan. The liquor is pale gold, with an aroma of orchid and lilac and a creamy softness on the palate.',
    notes: ['orchid', 'lilac', 'cream', 'fresh greens'],
    alt: 'A gaiwan with unfurled green leaves on a bamboo tray',
    rinse: 'A 5-second rinse — the balls will start to open.',
    variants: { '50': '50 g', '100': '100 g' },
  },
  'sheng-puer': {
    name: 'Sheng pu’er',
    region: 'Yunnan',
    origin: 'Pressed pu’er for natural ageing',
    tagline: 'Lively, bright, with a slow sweetness',
    description:
      'Sheng pu’er from Yunnan, pressed into a cake. When young it is brisk and grassy, with a slight bitterness that quickly turns into sweetness in the throat. With the years the taste grows deeper: sheng is kept and drunk for years, watching it change.',
    notes: ['apricot', 'meadow herbs', 'honey', 'light bitterness'],
    alt: 'Stacks of pressed tea cakes in paper wrappers on shelves',
    rinse: 'Rinse twice for 5 seconds — the pressed leaf will open up.',
    variants: { '100': '100 g', '357': 'Cake, 357 g' },
  },
}

/** Чай на выбранном языке: русский — как есть, английский — с переведёнными текстами */
export function localizeTea(tea: Tea, lang: 'ru' | 'en'): Tea {
  // Всегда от исходного (русского) описания — так можно повторно переводить уже переведённый чай
  const base = TEAS.find((t) => t.id === tea.id) ?? tea
  const text = lang === 'en' ? TEA_EN[tea.id] : undefined
  if (!text) return base
  return {
    ...base,
    name: text.name,
    region: text.region,
    origin: text.origin,
    tagline: text.tagline,
    description: text.description,
    notes: text.notes,
    photo: { ...tea.photo, alt: text.alt },
    variants: base.variants.map((v) => ({ ...v, label: text.variants[v.id] ?? v.label })),
    brewing: { ...base.brewing, rinse: text.rinse },
  }
}
