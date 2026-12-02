import { useState } from 'react'
import { useI18n } from '../../i18n'
import { useTheme } from '../../hooks/useTheme'
import { useScrollProgress } from '../../hooks/useScrolled'
import { asset } from '../../config/site'
import Icon from '../ui/Icon'
import Button from '../ui/Button'
import Segmented from './Segmented'

const LINKS = [
  ['fonctions', 'nav1'],
  ['interieur', 'nav5'],
  ['parcours', 'nav2'],
  ['roles', 'nav3'],
  ['faq', 'nav6'],
]

function Switches({ big }) {
  const { lang, setLang } = useI18n()
  const [theme, setTheme] = useTheme()
  return (
    <>
      <Segmented
        big={big}
        value={theme}
        onChange={setTheme}
        options={[
          { value: 'light', label: 'Clair', icon: <Icon name="sun" className={big ? 'text-lg' : 'text-[15px]'} /> },
          { value: 'dark', label: 'Sombre', icon: <Icon name="moon" className={big ? 'text-lg' : 'text-[15px]'} /> },
        ]}
      />
      <Segmented
        big={big}
        value={lang}
        onChange={setLang}
        options={[{ value: 'fr', label: 'FR' }, { value: 'en', label: 'EN' }]}
      />
    </>
  )
}

export default function Navbar() {
  const { t } = useI18n()
  const [open, setOpen] = useState(false)
  const { bar, scrolled } = useScrollProgress()
  const solid = scrolled || open

  return (
    <>
      <div ref={bar} className="fixed left-0 top-0 z-[100] h-[3px] w-0 bg-linear-to-r from-violet to-soft" />
      <nav
        className={`fixed inset-x-0 top-0 z-[60] transition ${
          solid ? 'bg-bg/85 shadow-[0_1px_0_var(--border)] backdrop-blur-lg' : ''
        }`}
      >
        <div className="wrap flex h-16 items-center gap-3 lg:h-[70px] lg:gap-3.5">
          <a href="#top" className="flex items-center gap-2.5 text-xl font-extrabold">
            <img src={asset('logo.jpg')} alt="" className="size-9 rounded-[10px]" />
            PrestOra
          </a>

          {/* Ordinateur */}
          <div className="ml-auto hidden gap-1.5 text-[14.5px] font-semibold text-muted lg:flex">
            {LINKS.map(([id, k]) => (
              <a key={id} href={`#${id}`} className="rounded-[10px] px-3 py-2 transition hover:bg-tint hover:text-accent">
                {t(k)}
              </a>
            ))}
          </div>
          <div className="hidden items-center gap-3.5 lg:flex">
            <Switches />
            <Button href="#telecharger" className="!rounded-xl !px-[18px] !py-2.5 text-sm">
              <Icon name="download" className="text-lg" />
              {t('navdl')}
            </Button>
          </div>

          {/* Téléphone et tablette : bouton menu */}
          <button
            type="button"
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
            className="ml-auto grid size-11 place-items-center rounded-xl border border-line bg-card text-[22px] lg:hidden"
          >
            <Icon name={open ? 'x' : 'menu'} />
          </button>
        </div>

        <div className={`grid transition-[grid-template-rows] duration-300 lg:hidden ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
          <div className="overflow-hidden bg-bg">
            <div className="wrap flex flex-col gap-1 pb-5 pt-2">
              {LINKS.map(([id, k]) => (
                <a
                  key={id}
                  href={`#${id}`}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-3 py-3.5 text-[17px] font-bold active:bg-tint active:text-accent"
                >
                  {t(k)}
                </a>
              ))}
              <div className="flex items-center justify-between gap-3 px-1 py-3">
                <Switches big />
              </div>
              <Button href="#telecharger" onClick={() => setOpen(false)} className="!py-[15px] text-base">
                <Icon name="download" className="text-lg" />
                {t('navdl')}
              </Button>
            </div>
            <div className="border-b border-line" />
          </div>
        </div>
      </nav>
    </>
  )
}
