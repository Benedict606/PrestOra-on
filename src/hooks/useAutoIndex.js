import { useEffect, useState } from 'react'

/** Indice qui avance tout seul ; un choix manuel (setIndex) relance le minuteur. */
export function useAutoIndex(count, delay) {
  const [index, setIndex] = useState(0)
  useEffect(() => {
    const id = setTimeout(() => setIndex((i) => (i + 1) % count), delay)
    return () => clearTimeout(id)
  }, [index, count, delay])
  return [index, setIndex]
}
