import { translateIngredient } from '../utils/ingredientLabels.js'
import { formatInstructionMeasures, formatMeasure } from '../utils/formatMeasure.js'

const alcoholLabels = {
  alcoholic: 'Con alcohol',
  'non alcoholic': 'Sin alcohol',
  'optional alcohol': 'Alcohol opcional',
}

export default function CocktailCard({ cocktail, isFavorite, onToggleFavorite }) {
  const alcoholLabel = alcoholLabels[cocktail.alcoholic?.toLowerCase().replaceAll('_', ' ')]

  return (
    <article className="cocktail_card">
      <div className="cocktail_card__media">
        {cocktail.image && <img src={cocktail.image} alt="" loading="lazy" />}
        <button
          className="cocktail__like"
          type="button"
          aria-label={`Favorito: ${cocktail.name}`}
          aria-pressed={isFavorite}
          onClick={() => onToggleFavorite(cocktail.id)}
        >
          <span aria-hidden="true">{isFavorite ? '♥' : '♡'}</span>
        </button>
      </div>

      <div className="cocktail_card__body">
        <h2>{cocktail.name}</h2>
        {alcoholLabel && <p className="cocktail_card__kind">{alcoholLabel}</p>}

        {cocktail.ingredientDetails.length > 0 ? (
          <ul className="cocktail_card__ingredients" role="list" aria-label="Ingredientes">
            {cocktail.ingredientDetails.map(({ name, measure }, index) => {
              const amount = formatMeasure(measure, name)

              return (
                <li key={`${name}-${index}`}>
                  <span>{translateIngredient(name)}</span>
                  {amount && <span className="cocktail_card__amount">{amount}</span>}
                </li>
              )
            })}
          </ul>
        ) : (
          <p>Ingredientes no disponibles.</p>
        )}

        <details className="cocktail_card__preparation">
          <summary>Preparación</summary>
          {cocktail.glass && <p><strong>Vaso:</strong> {cocktail.glass}</p>}
          <p>{formatInstructionMeasures(cocktail.instructions) || 'Instrucciones no disponibles.'}</p>
        </details>
      </div>
    </article>
  )
}
