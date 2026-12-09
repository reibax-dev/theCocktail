import { isFruitMeasuredByWeight, isKnownLiquid } from './ingredientLabels.js'

const mlPerFluidOunce = 29.57353
const gramsPerOunce = 28.34952
const formatNumber = new Intl.NumberFormat('es-ES', { maximumFractionDigits: 1 })

const amount = String.raw`(?:\d+\s+\d+/\d+|\d+/\d+|\d*\s*[¼½¾⅓⅔⅛]|\d+(?:[.,]\d+)?|[.,]\d+)`
const range = String.raw`(${amount})(?:\s*[-–]\s*(${amount}))?`
const amountOnlyPattern = new RegExp(`^${range}$`)

const metricUnits = [
  [/^ml$/, 1, 'mL'],
  [/^cl$/, 10, 'mL'],
  [/^dl$/, 100, 'mL'],
  [/^l$/, 1000, 'mL'],
  [/^g(?:r)?$/, 1, 'g'],
  [/^kg$/, 1000, 'g'],
  [/^fl\.?\s*oz\.?$|^(?:us\s+)?fluid ounces?$/, mlPerFluidOunce, 'mL'],
  [/^cups?$/, 8 * mlPerFluidOunce, 'mL'],
  [/^jiggers?$/, 1.5 * mlPerFluidOunce, 'mL'],
  [/^pints?$|^pt$/, 16 * mlPerFluidOunce, 'mL'],
  [/^quarts?$|^qt$/, 32 * mlPerFluidOunce, 'mL'],
  [/^fifth$/, 750, 'mL'],
  [/^gallons?$|^gal$/, 128 * mlPerFluidOunce, 'mL'],
  [/^pounds?$|^lbs?$/, 16 * gramsPerOunce, 'g'],
  [/^inch(?:es)?$/, 2.54, 'cm'],
]

const ouncePattern = /^(oz\.?|ounces?)$/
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
  [/^parts?$|^measures?$/, 'parte', 'partes'],
  [/^bottles?$/, 'botella', 'botellas'],
  [/^slices?$/, 'rodaja', 'rodajas'],
  [/^wedges?$/, 'gajo', 'gajos'],
  [/^cubes?$/, 'cubo', 'cubos'],
  [/^whole$/, 'unidad entera', 'unidades enteras'],
  [/^cans?$/, 'lata', 'latas'],
  [/^chunks?$|^pieces?$/, 'trozo', 'trozos'],
  [/^sprigs?$/, 'ramita', 'ramitas'],
  [/^leaves$|^leaf$/, 'hoja', 'hojas'],
  [/^strips?$/, 'tira', 'tiras'],
  [/^packages?$/, 'paquete', 'paquetes'],
  [/^sticks?$/, 'rama', 'ramas'],
  [/^glass(?:es)?$/, 'vaso', 'vasos'],
  [/^scoops?$/, 'bola', 'bolas'],
]

const units = [...metricUnits, [ouncePattern], ...unitLabels]
  .map(([pattern]) => `(?:${pattern.source.replaceAll('^', '').replaceAll('$', '')})`)
  .join('|')
const measurePattern = new RegExp(String.raw`^${range}\s*(?<unit>${units})(?:\s+(?<qualifier>.+))?$`, 'i')
const fractions = { '¼': 1 / 4, '½': 1 / 2, '¾': 3 / 4, '⅓': 1 / 3, '⅔': 2 / 3, '⅛': 1 / 8 }

const measureLabels = {
  ', orange': 'De naranja',
  '(claret)': 'Tipo clarete',
  '(if needed)': 'Si hace falta',
  '(seltzer water)': 'Agua con gas',
  '1 chunk dried': '1 trozo de jengibre seco',
  '1 large sprig': '1 ramita grande',
  '1 long strip': '1 tira larga',
  '1 small bottle': '1 botella pequeña',
  '1 twist of': 'Una tira de piel',
  '1/2 piece textural': '1/2 trozo (para dar textura)',
  '2 fresh leaves': '2 hojas frescas',
  '2 or 3': '2 o 3',
  '3 2-inch strips': '3 tiras de 5,1 cm',
  '70ml/2fl oz': '70 mL',
  'about 8 drops': 'Unas 8 gotas',
  'around rim put 1 pinch': '1 pizca para el borde',
  bacardi: 'Bacardí',
  black: 'Solo',
  chilled: 'Bien frío',
  chopped: 'En trozos',
  coarse: 'De grano grueso',
  crushed: 'Picado',
  cubes: 'En cubitos',
  dash: 'Un toque',
  fill: 'Para completar',
  'fill to top with': 'Para completar',
  'fill with': 'Para completar',
  'float bacardi': 'Bacardí, en la superficie',
  fresh: 'Fresca',
  frozen: 'En congelado',
  'full glass': '1 vaso lleno',
  garnish: 'Para decorar',
  'garnish with': 'Para decorar',
  ground: 'En polvo',
  'large bottle': '1 botella grande',
  'mikey bottle': '1 botella pequeña (formato mickey)',
  mini: 'En formato mini',
  'or lime': 'O lima',
  over: 'Para servir por encima',
  pinch: 'Una pizca',
  // En Thai Iced Coffee «pods» aparece junto a la nata, sin indicar una cantidad de nata.
  pods: 'Para servir',
  rimmed: 'Para el borde',
  slice: 'Una rodaja',
  splash: 'Un chorrito',
  sprig: 'Una ramita',
  squeeze: 'Un chorrito',
  'strong cold': 'Fuerte y frío',
  'to taste': 'Al gusto',
  top: 'Para completar',
  'top up': 'Para completar',
  'top up with': 'Para completar',
  'turkish apple': 'De manzana, estilo turco',
  'twist of': 'Una tira de piel',
  unsweetened: 'Sin endulzar',
  'very sweet': 'Muy dulce',
  wedge: 'Un gajo',
  wedges: 'En gajos',
  whole: 'Sin trocear',
}

const qualifierLabels = {
  bacardi: 'Bacardí',
  black: 'solo',
  blended: 'de mezcla',
  boiling: 'en ebullición',
  chilled: 'bien frío',
  'chopped bittersweet or semi-sweet': 'amargo o semiamargo, troceado',
  cold: 'en frío',
  cream: 'tipo Cream',
  crushed: 'triturado',
  double: 'de nata doble',
  dried: 'en seco',
  dry: 'seca',
  fine: 'de calidad',
  'finely chopped dark': 'negro, picado fino',
  frozen: 'en congelado',
  fruit: 'con fruta',
  grape: 'de uva',
  'green ginger': 'vino de jengibre Green Ginger',
  grated: 'rallada',
  ground: 'molido',
  'ground roasted': 'molido y tostado',
  hot: 'en caliente',
  iced: 'con hielo',
  instant: 'soluble',
  jamaican: 'de Jamaica',
  light: 'claro',
  'light or dark': 'claro u oscuro',
  muscatel: 'moscatel',
  plain: 'natural',
  red: 'rojo',
  schweppes: 'Schweppes',
  skimmed: 'desnatada',
  'smirnoff red label': 'Smirnoff de etiqueta roja',
  stoli: 'Stoli',
  'strong black': 'solo y fuerte',
  superfine: 'extrafino',
  sweetened: 'azucarada',
  thai: 'tailandés',
  tropical: 'tropical',
  unsweetened: 'sin endulzar',
  'white or': 'blanco o tinto',
  whole: 'entera',
  'whole green': 'verde y entero',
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

function formatMetric(first, last, factor, unit) {
  const start = formatNumber.format(first * factor)
  const end = last === undefined ? '' : `–${formatNumber.format(last * factor)}`
  return `${start}${end} ${unit}`
}

function translateQualifier(qualifier, ingredient) {
  if (!qualifier) return ''
  const key = qualifier.toLowerCase()
  if (key === 'fresh') {
    if (ingredient === 'egg white') return 'fresca'
    return /\bjuice\b/.test(ingredient) ? 'recién exprimido' : 'fresco'
  }
  if (key === 'white') return ingredient === 'creme de cacao' ? 'blanca' : 'blanco'
  if (key === 'bacardí') return 'Bacardí'
  return Object.hasOwn(qualifierLabels, key) ? qualifierLabels[key] : qualifier
}

function formatNote(qualifier, ingredient) {
  const note = translateQualifier(qualifier, ingredient)
  return note ? ` (${note})` : ''
}

function getOunceConversion(ingredient, qualifier) {
  if (isFruitMeasuredByWeight(ingredient) || ['chocolate', 'condensed milk'].includes(ingredient)
    || (ingredient === 'coffee' && qualifier?.toLowerCase() === 'instant')) {
    return [gramsPerOunce, 'g']
  }
  if (isKnownLiquid(ingredient)) return [mlPerFluidOunce, 'mL']
}

export function formatMeasure(measure, ingredient = '') {
  const original = measure.trim().replace(/\s+/g, ' ')
  const key = original.toLowerCase()
  const ingredientKey = ingredient.trim().toLowerCase().replace(/\s+/g, ' ')
  if (Object.hasOwn(measureLabels, key)) return measureLabels[key]
  if (key.startsWith('juice of ')) {
    const source = key.slice(9)
    const translated = amountOnlyPattern.test(source) ? source : formatMeasure(source, ingredient)
    return `Zumo de ${translated}`
  }

  const quantity = original.replace(/^add\s+/i, '')
  const match = quantity.match(measurePattern)
  if (!match) {
    const measuredCount = quantity.match(new RegExp(String.raw`^${range}\s+(fresh|crushed)$`, 'i'))
    if (measuredCount) {
      const [, from, to, qualifier] = measuredCount
      const count = to ? `${from}–${to}` : from
      return `${count.replaceAll('.', ',')}${formatNote(qualifier, ingredientKey)}`
    }
    return amountOnlyPattern.test(quantity) ? quantity.replaceAll('.', ',') : original
  }

  const [, from, to] = match
  const { unit: unitText, qualifier } = match.groups
  const unit = unitText.toLowerCase()
  const first = parseAmount(from)
  const last = to ? parseAmount(to) : undefined
  if (!Number.isFinite(first) || (to && !Number.isFinite(last))) return original

  const note = formatNote(qualifier, ingredientKey)
  const metric = metricUnits.find(([pattern]) => pattern.test(unit))?.slice(1)
    ?? (ouncePattern.test(unit) ? getOunceConversion(ingredientKey, qualifier) : undefined)
  if (metric) return formatMetric(first, last, ...metric) + note

  const label = unitLabels.find(([pattern]) => pattern.test(unit))
  if (!label) return original

  const count = to ? `${from}–${to}` : from
  return `${count.replaceAll('.', ',')} ${first <= 1 && !to ? label[1] : label[2]}${note}`
}

const instructionOunces = new RegExp(
  String.raw`(?<![\p{L}\d.,/])(${amount}|una?)\s*(?:onzas?(?: líquidas?)?|(?:fl\.?\s*)?oz)\b(?:\.(?=\s+de\b))?`,
  'giu',
)

export function formatInstructionMeasures(instructions = '') {
  return instructions
    .replace(instructionOunces, (match, count, offset, text) => {
      const value = /^una?$/i.test(count) ? 1 : parseAmount(count)
      if (!Number.isFinite(value)) return match

      const solidChocolate = /^\s+de chocolate\b/i.test(text.slice(offset + match.length))
      return solidChocolate
        ? formatMetric(value, undefined, gramsPerOunce, 'g')
        : formatMetric(value, undefined, mlPerFluidOunce, 'mL')
    })
    .replace(/\b(?:un|1) galón\b/gi, '3,8 L')
    .replace(/\bvaso de pinta\b/gi, 'vaso de 473 mL')
    .replace(/\b1 pulgada\b/gi, '2,5 cm')
    .replace(/\b13\s*[x×]\s*9\s*["″]/gi, '33 × 23 cm')
    .replace(/\bhorno a 300 grados\b/gi, 'horno a 150 °C')
}
