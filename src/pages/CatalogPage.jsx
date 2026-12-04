import { useEffect, useState } from 'react'
//import AlphabeticPage from '../components/AlphabeticPage.jsx'
import CocktailGrid from '../components/CocktailGrid.jsx'
import SearchBar from '../components/SearchBar.jsx'
import { getCocktailsByFirstLetter, getCocktailsByName } from '../services/api.js'

export default function CatalogPage({ favorites, onToggleFavorite }) {
    const [query, setQuery] = useState('')
    const [search, setSearch] = useState({ letter: 'a', name: '' })
    const [alcohol, setAlcohol] = useState('')
    const [cocktails, setCocktails] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        const controller = new AbortController()

        async function loadCocktails() {
            try {
                const results = search.name
                    ? await getCocktailsByName(search.name, controller.signal)
                    : await getCocktailsByFirstLetter(search.letter, controller.signal)

                if (!controller.signal.aborted) setCocktails(results)
            } catch (error) {
                if (!controller.signal.aborted) setError(error.message)
            } finally {
                if (!controller.signal.aborted) setLoading(false)
            }
        }

        loadCocktails()
        return () => controller.abort()
    }, [search])
    function changeSearch(letter, name) {
        setLoading(true)
        setError(null)
        setSearch({ letter, name })
    }

    /* function showLetter(letter) {
        setQuery('')
        changeSearch(letter, '')
    } */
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

            {/* <SearchBar
                query={query}
                onQueryChange={setQuery}
                onSearch={(name) => changeSearch(search.letter, name)}
            /> */}
            <SearchBar
                onSearch={(name) => changeSearch(search.letter, name)}
                onChange={showLetter}
            />

            {/* <AlphabeticPage letter={search.letter} onLetterChange={showLetter} /> */}

            <label>
                Alcohol
                <select value={alcohol} onChange={(event) => setAlcohol(event.target.value)}>
                    <option value="">Todos</option>
                    <option value="alcoholic">Con alcohol</option>
                    <option value="non alcoholic">Sin alcohol</option>
                </select>
            </label>

            {search.name && (
                <button type="button" onClick={() => showLetter(search.letter)}>
                    Volver a la letra {search.letter.toUpperCase()}
                </button>
            )}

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