import { useState } from 'react'

function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const stored = localStorage.getItem(key)
      return stored !== null ? JSON.parse(stored) : initialValue
    } catch {
      return initialValue
    }
  })

  const setStoredValue = (next) => {
    setValue((current) => {
      const nextValue = typeof next === 'function' ? next(current) : next
      try {
        localStorage.setItem(key, JSON.stringify(nextValue))
      } catch {
        // almacenamiento no disponible
      }
      return nextValue
    })
  }

  return [value, setStoredValue]
}

export default useLocalStorage
