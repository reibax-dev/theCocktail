export class Cocktail {
    constructor(data) {
        this.id = data.idDrink;
        this.name = data.strDrink;
        this.category = data.strCategory;
        this.alcoholic = data.strAlcoholic;
        this.glass = data.strGlass;
        this.instructions = data.strInstructionsES;
        this.image = data.strDrinkThumb;
        this.ingredients = this.getIngredients(data);
        this.measurements = this.getMeasurements(data);

        this.getIngredients = function (data) {
            let ingredients = [];
            for (let i = 1; i <= 15; i++) {
                let ingredient = data[`strIngredient${i}`];
                if (ingredient) {
                    ingredients.push(ingredient);
                }
                else{
                    break;
                }
            }
            return ingredients;
        }

        this.getMeasurements = function (data) {
            let measurements = [];
            for (let i = 1; i <= 15; i++) {
                let measurement = data[`strMeasure${i}`];
                if (measurement) {
                    measurements.push(measurement);
                }
                else{
                    break;
                }
            }
            return measurements;
        }
    }
}