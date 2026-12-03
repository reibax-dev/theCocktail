import { useState } from 'react'

function SearchBar({ onSearch }) {
  const [query, setQuery] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    onSearch(query.trim())
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type = "text"
        value = {query}
        onChange = {(e) => setQuery(e.target.value)}
        placeholder = "Buscar cóctel por nombre..."
      />
      <button type = "submit">Buscar</button>
    </form>
  )
}

export default SearchBar
