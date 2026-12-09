import { useEffect, useState } from 'react'
import Navbar from './components/Navbar.jsx'
import FavoritesPanel from './components/FavoritesPanel.jsx'
import CatalogPage from './pages/CatalogPage.jsx'
import useLocalStorage from './hooks/useLocalStorage.js'
import './App.css'

const textSizes = [90, 100, 110, 125, 150, 175, 200]

function getFavoriteIds(storedFavorites) {
  if (!Array.isArray(storedFavorites)) return []

  const ids = storedFavorites.map((favorite) => favorite?.id ?? favorite)
  const validIds = ids.filter((id) => typeof id === 'string' || typeof id === 'number')
  return [...new Set(validIds.map(String))]
}

export default function App() {
  const [page, setPage] = useState('catalog')
  const [storedFavorites, setFavorites] = useLocalStorage('favorites', [])
  const [storedTextSize, setTextSize] = useLocalStorage('textSize', 100)
  const favorites = getFavoriteIds(storedFavorites)
  const textSize = textSizes.includes(storedTextSize) ? storedTextSize : 100
  const textSizeIndex = textSizes.indexOf(textSize)

  useEffect(() => {
    const root = document.documentElement
    root.style.setProperty('--text-size', `${textSize}%`)
    return () => root.style.removeProperty('--text-size')
  }, [textSize])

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
      <Navbar
        page={page}
        onPageChange={setPage}
        textSize={textSize}
        onDecreaseText={textSizeIndex > 0
          ? () => setTextSize(textSizes[textSizeIndex - 1])
          : undefined}
        onIncreaseText={textSizeIndex < textSizes.length - 1
          ? () => setTextSize(textSizes[textSizeIndex + 1])
          : undefined}
      />

      <main className="site-main">
        <div hidden={page !== 'catalog'}>
          <CatalogPage favorites={favorites} onToggleFavorite={toggleFavorite} />
        </div>

        {page === 'favorites' && (
          <section aria-labelledby="favorites-title">
            <h1 className="page-title" id="favorites-title">Favoritos</h1>
            <FavoritesPanel favorites={favorites} onToggleFavorite={toggleFavorite} />
          </section>
        )}
      </main>

      <footer className="site-footer">
        Fotos: <a href="https://www.thecocktaildb.com/">TheCocktailDB</a>
      </footer>
    </>
  )
}
