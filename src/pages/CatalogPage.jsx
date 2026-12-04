import { useEffect, useState } from 'react'
import CocktailGrid from '../components/CocktailGrid.jsx'
import SearchBar from '../components/SearchBar.jsx'
import { getCocktailsByFirstLetter, getCocktailsByName } from '../services/api.js'

export default function CatalogPage({ favorites, onToggleFavorite }) {
    const [search, setSearch] = useState({ letter: 'a', query: '' })
    const [alcohol, setAlcohol] = useState('')
    const [cocktails, setCocktails] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        const controller = new AbortController()
        const text = search.query.trim()

        async function loadCocktails() {
            try {
                const letter = text ? text.toLowerCase() : search.letter
                const results = text.length > 1
                    ? await getCocktailsByName(text, controller.signal)
                    : await getCocktailsByFirstLetter(letter, controller.signal)

                if (!controller.signal.aborted) setCocktails(results)
            } catch (error) {
                if (!controller.signal.aborted) setError(error.message)
            } finally {
                if (!controller.signal.aborted) setLoading(false)
            }
        }

        const timer = setTimeout(loadCocktails, text ? 250 : 0)

        return () => {
            clearTimeout(timer)
            controller.abort()
        }
    }, [search])

    function changeSearch(letter, query) {
        setLoading(true)
        setError(null)
        setSearch({ letter, query })
    }

    function showLetter(letter) {
        changeSearch(letter.toLowerCase(), '')
    }

    const visibleCocktails = alcohol
        ? cocktails.filter((cocktail) =>
            cocktail.alcoholic?.toLowerCase().replaceAll('_', ' ') === alcohol)
        : cocktails

    return (
        <section>
            <h2>Catálogo</h2>

            <SearchBar
                query={search.query}
                onQueryChange={(query) => changeSearch(search.letter, query)}
                onLetterChange={showLetter}
            />

            <label>
                Alcohol{' '}
                <select value={alcohol} onChange={(event) => setAlcohol(event.target.value)}>
                    <option value="">Todos</option>
                    <option value="alcoholic">Con alcohol</option>
                    <option value="non alcoholic">Sin alcohol</option>
                </select>
            </label>



            {loading && <p role="status">Cargando cócteles...</p>}
            {error && <p role="alert">No se pudieron cargar los cócteles: {error}</p>}
            {!loading && !error && (
                <CocktailGrid
                    cocktails={visibleCocktails}
                    favorites={favorites}
                    onToggleFavorite={onToggleFavorite}
                />
            )}
        </section>
    )
}