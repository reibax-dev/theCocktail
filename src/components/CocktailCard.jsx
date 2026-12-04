import { translateIngredient } from '../utils/ingredientLabels.js'
import { formatMeasure } from '../utils/formatMeasure.js'

export default function CocktailCard({ cocktail, isFavorite, onToggleFavorite }) {
  const favoriteAction = isFavorite ? 'Quitar de favoritos' : 'Añadir a favoritos'

  return (
    <article className="cocktail_card">
      {cocktail.image && <img src={cocktail.image} alt="" loading="lazy" />}

      <div className="cocktail_card__body">
        <h2>{cocktail.name}</h2>

        {cocktail.glass && <p><strong>Vaso:</strong> {cocktail.glass}</p>}

        <h3>Ingredientes</h3>
        {cocktail.ingredientDetails.length > 0 ? (
          <ul>
            {cocktail.ingredientDetails.map(({ name, measure }, index) => {
              const amount = formatMeasure(measure, name)

              return (
                <li key={`${name}-${index}`}>
                  {translateIngredient(name)}{amount && ` — ${amount}`}
                </li>
              )
            })}
          </ul>
        ) : (
          <p>Ingredientes no disponibles.</p>
        )}

        <h3>Preparación</h3>
        <p>{cocktail.instructions || 'Instrucciones no disponibles.'}</p>

        <button
          className="cocktail__like"
          type="button"
          aria-label={`${favoriteAction}: ${cocktail.name}`}
          onClick={() => onToggleFavorite(cocktail.id)}
        >
          {favoriteAction}
        </button>
      </div>
    </article>
  )
}
