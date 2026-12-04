import { useState } from 'react'
import Navbar from './components/Navbar.jsx'
import FavoritesPanel from './components/FavoritesPanel.jsx'
import CatalogPage from './pages/CatalogPage.jsx'
import useLocalStorage from './hooks/useLocalStorage.js'
import './App.css'

function getFavoriteIds(storedFavorites) {
  if (!Array.isArray(storedFavorites)) return []

  const ids = storedFavorites.map((favorite) => favorite?.id ?? favorite)
  const validIds = ids.filter((id) => typeof id === 'string' || typeof id === 'number')
  return [...new Set(validIds.map(String))]
}

export default function App() {
  const [page, setPage] = useState('catalog')
  const [storedFavorites, setFavorites] = useLocalStorage('favorites', [])
  const favorites = getFavoriteIds(storedFavorites)

  function toggleFavorite(id) {
    const favoriteId = String(id)

    setFavorites((stored) => {
      const current = getFavoriteIds(stored)
      return current.includes(favoriteId)
        ? current.filter((value) => value !== favoriteId)
        : [...current, favoriteId]
    })
  }

  return (
    <>
      <Navbar page={page} onPageChange={setPage} />

      <main>
        <div hidden={page !== 'catalog'}>
          <CatalogPage favorites={favorites} onToggleFavorite={toggleFavorite} />
        </div>

        {page === 'favorites' && (
          <FavoritesPanel favorites={favorites} onToggleFavorite={toggleFavorite} />
        )}
      </main>
    </>
  )
}
