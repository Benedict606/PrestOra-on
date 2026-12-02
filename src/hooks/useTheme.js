import { useCallback, useEffect, useState } from 'react'

/** Thème clair / sombre, mémorisé. L'attribut data-theme pilote toutes les couleurs. */
export function useTheme() {
  const [theme, setThemeState] = useState(() => document.documentElement.dataset.theme || 'light')
  const setTheme = useCallback((t) => {
    document.documentElement.dataset.theme = t
    try { localStorage.setItem('theme', t) } catch (e) {}
    setThemeState(t)
  }, [])
  useEffect(() => { document.documentElement.dataset.theme = theme }, [theme])
  return [theme, setTheme]
}
