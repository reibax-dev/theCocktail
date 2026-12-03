import { useEffect, useState } from 'react'
import { getCocktailsByFirstLetter, getCocktailsByName } from './services/api.js'
import './App.css'
import SearchBar from './components/SearchBar.jsx'
import CocktailGrid from './components/CocktailGrid.jsx'
import useLocalStorage from './hooks/useLocalStorage.js'

const LETTERS = 'abcdefghijklmnopqrstuvwxyz0123456789'.split('')

function App() {
  const [cocktails, setCocktails] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [favorites, setFavorites] = useLocalStorage('favorites', [])

  useEffect(() => {
    Promise.all(LETTERS.map((letter) => getCocktailsByFirstLetter(letter).catch(() => [])))
      .then((results) => {
        const byId = new Map()
        for (const list of results) {
          for (const cocktail of list) {
            byId.set(cocktail.id, cocktail)
          }
        }
        setCocktails(Array.from(byId.values()))
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  const handleSearch = (name) => {
    if (!name) return
    setLoading(true)
    setError(null)
    getCocktailsByName(name)
      .then(setCocktails)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }

  const handleChange = (letter) => {
    if (!letter) return
    setLoading(true)
    setError(null)
    getCocktailsByFirstLetter(letter)
      .then(setCocktails)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }

  const toggleFavorite = (id) => {
    setFavorites((current) =>
      current.includes(id) ? current.filter((favoriteId) => favoriteId !== id) : [...current, id],
    )
  }

  return (
    <>
      <SearchBar onSearch={handleSearch} onChange={handleChange} />
      {loading && <p>Cargando...</p>}
      {error && <p>Error: {error}</p>}
      {!loading && !error && (
        <CocktailGrid
          cocktails={cocktails}
          favorites={favorites}
          onToggleFavorite={toggleFavorite}
        />
      )}
    </>
  )
}

export default App
