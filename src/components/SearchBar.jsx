const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'.split('')

export default function SearchBar({ query, onQueryChange, onLetterChange }) {
  return (
    <>
      <label>
        Buscar por nombre{' '}
        <input
          type="search"
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
        />
      </label>

      <ul className="alphabetic_list" aria-label="Buscar por primera letra">
        {alphabet.map((letter) => (
          <li key={letter}>
            <button type="button" onClick={() => onLetterChange(letter)}>
              {letter}
            </button>
          </li>
        ))}
      </ul>
    </>
  )
}