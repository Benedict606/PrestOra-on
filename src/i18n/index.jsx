import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import fr from './fr'
import en from './en'

const DICTS = { fr, en }
const Ctx = createContext(null)

function initialLang() {
  try {
    const s = localStorage.getItem('lang')
    if (s === 'fr' || s === 'en') return s
  } catch (e) {}
  return (navigator.language || 'fr').startsWith('en') ? 'en' : 'fr'
}

export function I18nProvider({ children }) {
  const [lang, setLang] = useState(initialLang)

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = 'PrestOra — ' + DICTS[lang].tagline
    try { localStorage.setItem('lang', lang) } catch (e) {}
  }, [lang])

  /** t('cle') ou t('cle', { v: '1.0' }) pour remplacer {v}. Repli sur le français. */
  const t = useCallback(
    (key, vars) => {
      let s = DICTS[lang][key] ?? DICTS.fr[key] ?? key
      if (vars && typeof s === 'string') for (const k in vars) s = s.replaceAll(`{${k}}`, vars[k])
      return s
    },
    [lang],
  )
  const value = useMemo(() => ({ lang, setLang, t }), [lang, t])
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export const useI18n = () => useContext(Ctx)
