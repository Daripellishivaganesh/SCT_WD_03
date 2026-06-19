import { useEffect, useState } from 'react'

const isBrowser = typeof window !== 'undefined'

function readValue(key, fallback) {
  if (!isBrowser) return fallback

  try {
    const storedValue = window.localStorage.getItem(key)
    return storedValue ? JSON.parse(storedValue) : fallback
  } catch {
    return fallback
  }
}

export function useLocalStorage(key, fallback) {
  const [value, setValue] = useState(() => readValue(key, fallback))

  useEffect(() => {
    if (!isBrowser) return
    window.localStorage.setItem(key, JSON.stringify(value))
  }, [key, value])

  const removeValue = () => {
    if (!isBrowser) return
    window.localStorage.removeItem(key)
    setValue(fallback)
  }

  return [value, setValue, removeValue]
}
