export class Cocktail {
  constructor(data) {
    this.id = data.idDrink
    this.name = data.strDrink
    this.category = data.strCategory
    this.alcoholic = data.strAlcoholic
    this.glass = data.strGlass
    this.image = data.strDrinkThumb
    this.instructions = data.strInstructionsES?.trim() || data.strInstructions?.trim() || ''
    this.ingredientDetails = []

    for (let i = 1; i <= 15; i++) {
      const name = data[`strIngredient${i}`]?.trim()
      if (!name) continue

      const measure = data[`strMeasure${i}`]?.trim() || ''
      this.ingredientDetails.push({ name, measure })
    }

    this.ingredients = this.ingredientDetails.map(({ name }) => name)
    this.measurements = this.ingredientDetails.map(({ measure }) => measure)
  }
}