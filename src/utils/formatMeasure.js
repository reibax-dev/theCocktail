import { isKnownLiquid } from './ingredientLabels.js'

const mlPerFluidOunce = 29.57353
const formatNumber = new Intl.NumberFormat('es-ES', { maximumFractionDigits: 1 })

const amount = String.raw`(?:\d+\s+\d+/\d+|\d+/\d+|\d*\s*[¼½¾⅓⅔⅛]|\d+(?:[.,]\d+)?|[.,]\d+)`
const measurePattern = new RegExp(
  String.raw`^(${amount})(?:\s*[-–]\s*(${amount}))?\s*(fl\.?\s*oz\.?|(?:us\s+)?fluid ounces?|oz\.?|ounces?|ml|cl|l|dash(?:es)?|drops?|splashes|splash|pinch(?:es)?|tsp|teaspoons?|tbsp|tblsp|tablespoons?|shots?|parts?|cups?|bottles?|slices?|wedges?|cubes?|whole)$`,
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
  cubes: 'En cubitos',
  dash: 'Un toque',
  'fill with': 'Para completar',
  'garnish with': 'Para decorar',
  top: 'Para completar',
  'to taste': 'Al gusto',
  'twist of': 'Una tira de piel',
  '1 twist of': 'Una tira de piel',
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

  const bacardi = original.match(/\s+Bacard[ií]$/i)
  const quantity = bacardi ? original.slice(0, bacardi.index) : original
  const match = quantity.match(measurePattern)
  if (!match) return original

  const [, from, to, unitText] = match
  const unit = unitText.toLowerCase()
  const first = parseAmount(from)
  const last = to ? parseAmount(to) : first
  if (!Number.isFinite(first) || !Number.isFinite(last)) return original

  let factor
  if (unit === 'ml') factor = 1
  if (unit === 'cl') factor = 10
  if (unit === 'l') factor = 1000
  if (unit.startsWith('fl') || unit.includes('fluid')) factor = mlPerFluidOunce
  if (/^(oz\.?|ounces?)$/.test(unit) && isKnownLiquid(ingredient)) {
    factor = mlPerFluidOunce
  }

  if (factor) {
    const start = formatNumber.format(first * factor)
    const end = to ? `–${formatNumber.format(last * factor)}` : ''
    const brand = bacardi ? ' (Bacardí)' : ''
    return `${start}${end} mL${brand}`
  }

  if (bacardi) return original

  const label = unitLabels.find(([pattern]) => pattern.test(unit))
  if (!label) return original

  const count = to ? `${from}–${to}` : from
  return `${count.replaceAll('.', ',')} ${first <= 1 && !to ? label[1] : label[2]}`
}
