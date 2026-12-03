import { useEffect, useState } from 'react'
import { getCocktailsByFirstLetter, getCocktailsByName } from './services/api.js'
import './App.css'
import SearchBar from './components/SearchBar.jsx'
import CocktailGrid from './components/CocktailGrid.jsx'
import FavoritesPanel from './components/FavoritesPanel.jsx'
import Navbar from './components/Navbar.jsx'
import useLocalStorage from './hooks/useLocalStorage.js'

const LETTERS = 'abcdefghijklmnopqrstuvwxyz0123456789'.split('')

function getFavoriteIds(storedFavorites) {
  if (!Array.isArray(storedFavorites)) return []

  // An earlier version saved cocktail objects under the same storage key.
  const ids = storedFavorites.map((favorite) => favorite?.id ?? favorite)
  const validIds = ids.filter((id) => typeof id === 'string' || typeof id === 'number')
  return [...new Set(validIds.map(String))]
}

function App() {
  const [page, setPage] = useState('catalog')
  const [cocktails, setCocktails] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [storedFavorites, setFavorites] = useLocalStorage('favorites', [])
  const favorites = getFavoriteIds(storedFavorites)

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
    setFavorites((stored) => {
      const current = getFavoriteIds(stored)
      return current.includes(id) ? current.filter((favoriteId) => favoriteId !== id) : [...current, id]
    })
  }

  return (
    <>
      <Navbar page={page} onPageChange={setPage} />
      <div hidden={page === 'favorites'}>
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
      </div>
      {page === 'favorites' && (
        <FavoritesPanel favorites={favorites} onToggleFavorite={toggleFavorite} />
      )}
    </>
  )
}

export default App
