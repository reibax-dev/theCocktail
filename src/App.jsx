import { useEffect, useState } from 'react'
import { getCocktailsByFirstLetter } from './services/api.js'
import './App.css'

const LETTERS = 'abcdefghijklmnopqrstuvwxyz0123456789'.split('')

function App() {
  const [cocktails, setCocktails] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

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

  if (loading) return <p>Cargando...</p>
  if (error) return <p>Error: {error}</p>

  return (
    <section className="cocktail">
      {cocktails.map((cocktail) => (
        <article key={cocktail.id} className="cocktail_card">
          <img src={cocktail.image} alt={cocktail.name} />
          <h2>{cocktail.name}</h2>
          <p>{cocktail.category} - {cocktail.alcoholic}</p>
          <p>{cocktail.glass}</p>
          <p>{cocktail.ingredients}</p>
          <p>{cocktail.measurements}</p>
          <p>{cocktail.instructions}</p>
        </article>
      ))}
    </section>
  )
}

export default App
