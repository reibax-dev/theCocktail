import { isFruitMeasuredByWeight, isKnownLiquid } from './ingredientLabels.js'

const mlPerFluidOunce = 29.57353
const gramsPerOunce = 28.34952
const formatNumber = new Intl.NumberFormat('es-ES', { maximumFractionDigits: 1 })

const amount = String.raw`(?:\d+\s+\d+/\d+|\d+/\d+|\d*\s*[¼½¾⅓⅔⅛]|\d+(?:[.,]\d+)?|[.,]\d+)`
const measurePattern = new RegExp(
  String.raw`^(${amount})(?:\s*[-–]\s*(${amount}))?\s*(fl\.?\s*oz\.?|(?:us\s+)?fluid ounces?|oz\.?|ounces?|ml|cl|l|dash(?:es)?|drops?|splashes|splash|pinch(?:es)?|tsp|teaspoons?|tbsp|tblsp|tablespoons?|spoons?|handfuls?|shots?|parts?|cups?|bottles?|slices?|wedges?|cubes?|whole)$`,
  'i',
)

const fractions = { '¼': 1 / 4, '½': 1 / 2, '¾': 3 / 4, '⅓': 1 / 3, '⅔': 2 / 3, '⅛': 1 / 8 }
const unitLabels = [
  [/^dash(?:es)?$/, 'toque', 'toques'],
  [/^drops?$/, 'gota', 'gotas'],
  [/^splash(?:es)?$/, 'chorrito', 'chorritos'],
  [/^pinch(?:es)?$/, 'pizca', 'pizcas'],
  [/^(tsp|teaspoons?)$/, 'cucharadita', 'cucharaditas'],
  [/^(tbsp|tblsp|tablespoons?)$/, 'cucharada', 'cucharadas'],
  [/^spoons?$/, 'cuchara', 'cucharas'],
  [/^handfuls?$/, 'puñado', 'puñados'],
  [/^shots?$/, 'chupito', 'chupitos'],
  [/^parts?$/, 'parte', 'partes'],
  [/^cups?$/, 'taza', 'tazas'],
  [/^bottles?$/, 'botella', 'botellas'],
  [/^slices?$/, 'rodaja', 'rodajas'],
  [/^wedges?$/, 'gajo', 'gajos'],
  [/^cubes?$/, 'cubo', 'cubos'],
  [/^whole$/, 'unidad entera', 'unidades enteras'],
]

const measureLabels = {
  coarse: 'De grano grueso',
  cubes: 'En cubitos',
  dash: 'Un toque',
  'fill with': 'Para completar',
  'garnish with': 'Para decorar',
  top: 'Para completar',
  'to taste': 'Al gusto',
  'twist of': 'Una tira de piel',
  '1 twist of': 'Una tira de piel',
  whole: 'Sin trocear',
}

function parseAmount(text) {
  const fraction = fractions[text.at(-1)]
  if (fraction) return Number(text.slice(0, -1)) + fraction

  if (text.includes('/')) {
    const parts = text.trim().split(/\s+/)
    const [numerator, denominator] = parts.at(-1).split('/').map(Number)
    const whole = parts.length === 2 ? Number(parts[0]) : 0
    return denominator ? whole + numerator / denominator : NaN
  }

  return Number(text.replace(',', '.'))
}

export function formatMeasure(measure, ingredient) {
  const original = measure.trim()
  const key = original.toLowerCase()
  if (Object.hasOwn(measureLabels, key)) return measureLabels[key]
  if (/^juice of \d/.test(key)) return `Zumo de ${original.slice(9)}`

  const qualifier = original.match(/\s+(Bacard[ií]|fresh)$/i)
  const quantity = qualifier ? original.slice(0, qualifier.index) : original
  const match = quantity.match(measurePattern)
  if (!match) return original

  const [, from, to, unitText] = match
  const unit = unitText.toLowerCase()
  const first = parseAmount(from)
  const last = to ? parseAmount(to) : first
  if (!Number.isFinite(first) || !Number.isFinite(last)) return original

  const fresh = qualifier?.[1].toLowerCase() === 'fresh'
  const bacardi = qualifier && !fresh
  let note = ''
  if (fresh) note = /\bjuice\b/i.test(ingredient) ? ' (recién exprimido)' : ' (fresco)'
  if (bacardi) note = ' (Bacardí)'

  let factor
  let outputUnit = 'mL'
  if (unit === 'ml') factor = 1
  if (unit === 'cl') factor = 10
  if (unit === 'l') factor = 1000
  if (unit.startsWith('fl') || unit.includes('fluid')) factor = mlPerFluidOunce
  if (/^(oz\.?|ounces?)$/.test(unit)) {
    if (isKnownLiquid(ingredient)) {
      factor = mlPerFluidOunce
    } else if (!bacardi && isFruitMeasuredByWeight(ingredient)) {
      factor = gramsPerOunce
      outputUnit = 'g'
    }
  }

  if (factor) {
    const start = formatNumber.format(first * factor)
    const end = to ? `–${formatNumber.format(last * factor)}` : ''
    return `${start}${end} ${outputUnit}${note}`
  }

  if (bacardi) return original

  const label = unitLabels.find(([pattern]) => pattern.test(unit))
  if (!label) return original

  const count = to ? `${from}–${to}` : from
  return `${count.replaceAll('.', ',')} ${first <= 1 && !to ? label[1] : label[2]}${note}`
}
