import CocktailCard from './CocktailCard.jsx'

function CocktailGrid({ cocktails, favorites, onToggleFavorite }) {
    if (!cocktails || cocktails.length === 0) {
        return <p className="results-note" role="status">No se han encontrado cócteles.</p>
    }

    return (
        <section className="cocktail-grid">
            {cocktails.map((cocktail) => (
                <CocktailCard
                    key={cocktail.id}
                    cocktail={cocktail}
                    isFavorite={favorites.includes(cocktail.id)}
                    onToggleFavorite={onToggleFavorite}
                />
            ))}
        </section>
    )
}

export default CocktailGrid
