import { useEffect, useState } from 'react'
import { getCocktailById } from '../services/api.js'
import CocktailCard from './CocktailCard.jsx'

function FavoriteCocktail({ id, onToggleFavorite }) {
  const [cocktail, setCocktail] = useState(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    let active = true

    getCocktailById(id)
      .then((result) => {
        if (active) setCocktail(result)
      })
      .catch(() => {
        if (active) setFailed(true)
      })

    return () => {
      active = false
    }
  }, [id])

  if (failed) {
    return (
      <div className="results-note">
        <p>No se pudo cargar el cóctel {id}.</p>
        <button className="text-button" type="button" onClick={() => onToggleFavorite(id)}>Quitar de favoritos</button>
      </div>
    )
  }

  if (!cocktail) return <p className="results-note" role="status">Cargando cóctel…</p>

  return <CocktailCard cocktail={cocktail} isFavorite onToggleFavorite={onToggleFavorite} />
}

export default function FavoritesPanel({ favorites, onToggleFavorite }) {
  if (!favorites.length) return <p className="results-note" role="status">Todavía no tienes favoritos.</p>

  return (
    <section className="cocktail-grid" aria-label="Cócteles favoritos">
      {favorites.map((id) => (
        <FavoriteCocktail key={id} id={id} onToggleFavorite={onToggleFavorite} />
      ))}
    </section>
  )
}
