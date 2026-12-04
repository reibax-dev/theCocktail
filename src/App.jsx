import CatalogPage from './pages/CatalogPage.jsx'
import useLocalStorage from './hooks/useLocalStorage.js'
import './App.css'

export default function App() {
  const [favorites, setFavorites] = useLocalStorage('favorites', [])

  function toggleFavorite(id) {
    setFavorites((current) =>
      current.includes(id)
        ? current.filter((favoriteId) => favoriteId !== id)
        : [...current, id],
    )
  }

  return <CatalogPage favorites={favorites} onToggleFavorite={toggleFavorite} />
}