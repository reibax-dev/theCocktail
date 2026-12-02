import { useEffect, useState } from 'react'
import { getCocktailsByFirstLetter } from './services/api.js'
import './App.css'
import CocktailCard from './components/CocktailCard.jsx'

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
    <section className = "cocktail">
      {cocktails.map ( cocktail => (
        <CocktailCard key = {cocktail.id} cocktail = {cocktail} />

      ))}
    </section>
  )
}

export default App
