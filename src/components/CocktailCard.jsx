
function CocktailCard ({ cocktail, isFavorite, onToggleFavorite }) {
    return (
        <article className="cocktail_card">
            <img src={cocktail.image} alt={cocktail.name} />
            <h2>{cocktail.name}</h2>
            {/* <p>{cocktail.category} - {cocktail.alcoholic}</p> */}
            <h3>Vaso Recomendado</h3>
            <p>{cocktail.glass}</p>
            <h3>Ingredientes</h3>
            <p>{cocktail.ingredients.join(', ')}</p>
            <h3>Medidas</h3>
            <p>{cocktail.measurements.join(', ')}</p>
            <h3>Instrucciones</h3>
            <p>{cocktail.instructions}</p>
            <button className="cocktail__like" onClick={() => onToggleFavorite(cocktail.id)}>
                {isFavorite ? 'Unlike' : <span>❤️</span>}
            </button>
        </article>
    )
};

export default CocktailCard;  