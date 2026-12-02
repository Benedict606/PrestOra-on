import { useEffect, useRef, useState } from 'react'

/** Renvoie `scrolled` (page défilée) et une ref à poser sur la barre de progression. */
export function useScrollProgress() {
  const bar = useRef(null)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    let raf = 0
    const run = () => {
      raf = 0
      const y = window.scrollY
      const h = document.documentElement.scrollHeight - window.innerHeight
      if (bar.current) bar.current.style.width = (h > 0 ? (y / h) * 100 : 0) + '%'
      setScrolled(y > 30)
    }
    const on = () => { if (!raf) raf = requestAnimationFrame(run) }
    run()
    window.addEventListener('scroll', on, { passive: true })
    window.addEventListener('resize', on)
    return () => { window.removeEventListener('scroll', on); window.removeEventListener('resize', on); cancelAnimationFrame(raf) }
  }, [])
  return { bar, scrolled }
}
