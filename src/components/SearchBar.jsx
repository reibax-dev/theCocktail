import { useEffect, useState } from 'react'

const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'.split('')
const searchExamples = [
  'Mojito',
  'Margarita',
  'Los borrachos de Full Stack Octubre 2026',
  'Negroni',
  'Daiquiri',
]
const searchPlaceholder = 'Busca un cóctel'

export default function SearchBar({ query, activeLetter, onQueryChange, onLetterChange, children }) {
  const [preview, setPreview] = useState(null)
  const [hasFocusedSearch, setHasFocusedSearch] = useState(false)
  const hasQuery = Boolean(query)
  const animatedHint = hasFocusedSearch || hasQuery ? null : preview

  useEffect(() => {
    if (hasFocusedSearch || hasQuery) return

    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (motionPreference.matches) return

    let exampleIndex = 0
    let length = 0
    let timer = setTimeout(typeLetter, 100)

    function typeLetter() {
      const example = searchExamples[exampleIndex]
      length += 1
      setPreview(example.slice(0, length))
      timer = length === example.length
        ? setTimeout(eraseLetter, 1500)
        : setTimeout(typeLetter, 100)
    }

    function eraseLetter() {
      length -= 1
      setPreview(searchExamples[exampleIndex].slice(0, length))

      if (length > 0) {
        timer = setTimeout(eraseLetter, 50)
      } else {
        exampleIndex += 1
        if (exampleIndex < searchExamples.length) {
          timer = setTimeout(typeLetter, 250 + 100)
        } else {
          setPreview(null)
        }
      }
    }

    function stopForReducedMotion(event) {
      if (!event.matches) return
      clearTimeout(timer)
      setPreview(null)
    }

    motionPreference.addEventListener('change', stopForReducedMotion)
    return () => {
      clearTimeout(timer)
      motionPreference.removeEventListener('change', stopForReducedMotion)
    }
  }, [hasFocusedSearch, hasQuery])

  return (
    <>
      <label className="catalog-controls__field catalog-controls__search">
        Buscar por nombre
        <span className="search-input">
          <input
            type="search"
            value={query}
            placeholder={animatedHint === null ? searchPlaceholder : undefined}
            onFocus={() => setHasFocusedSearch(true)}
            onChange={(event) => onQueryChange(event.target.value)}
          />
          {animatedHint && (
            <span className="search-input__hint" aria-hidden="true">{animatedHint}</span>
          )}
        </span>
      </label>

      {children}

      <ul className="alphabetic_list" aria-label="Buscar por primera letra">
        {alphabet.map((letter) => (
          <li key={letter}>
            <button
              type="button"
              aria-pressed={activeLetter === letter.toLowerCase()}
              onClick={() => onLetterChange(letter)}
            >
              {letter}
            </button>
          </li>
        ))}
      </ul>
    </>
  )
}
