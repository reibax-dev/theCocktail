import { useState } from 'react'

const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789".split("");

function SearchBar({ onSearch, onChange }) {
  const [query, setQuery] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    onSearch(query.trim())
  }

  function handleClick(letter){
    onChange(letter);
  }

  return (
    <>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Buscar cóctel por nombre..."
        />
        <button type="submit">Buscar</button>
      </form>
      <ul class="alphabetic_list">
        { alphabet.map((letter)=>(
          <li key={letter} onClick={()=>handleClick(letter)}>{letter}</li>
        ))}
      </ul>
    </>

  )
}

export default SearchBar
