import { Fragment, useRef } from 'react'
import { useI18n } from '../../i18n'
import { useAutoIndex } from '../../hooks/useAutoIndex'
import Icon from '../ui/Icon'
import Button from '../ui/Button'
import PhoneFrame from '../phone/PhoneFrame'
import PhoneScreens, { SCREENS } from '../phone/screens'

/** Titre animé mot par mot ; la partie entre <g>…</g> prend le dégradé. */
function AnimatedTitle({ text }) {
  let n = 0
  return text.split(/(<g>.*?<\/g>)/).flatMap((part, p) => {
    const grad = part.startsWith('<g>')
    const words = (grad ? part.slice(3, -4) : part).split(' ').filter(Boolean)
    return words.map((w) => (
      <Fragment key={`${p}-${n}`}>
        <span className={`w ${grad ? 'grad' : ''}`} style={{ animationDelay: `${0.15 + n++ * 0.07}s` }}>{w}</span>{' '}
      </Fragment>
    ))
  })
}

const FLOATS = [
  { icon: 'check', title: 'n1', sub: 'n1s', pos: 'left-0 top-[12%] xl:-left-[16%]', delay: '-1s' },
  { icon: 'shield', title: 'n2', sub: 'n2s', pos: 'right-0 top-[42%] xl:-right-[6%]', delay: '-3s', green: true },
  { icon: 'card', title: 'n3', sub: 'n3s', pos: 'bottom-[10%] left-[2%]', delay: '-5s' },
]

export default function Hero() {
  const { t, lang } = useI18n()
  const [index] = useAutoIndex(SCREENS.length, 4200)
  const phone = useRef(null)
  const stage = useRef(null)

  // inclinaison du téléphone à la souris (ordinateur uniquement)
  const tilt = (e) => {
    if (!phone.current || !window.matchMedia('(hover:hover)').matches) return
    const r = stage.current.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    phone.current.style.transform = `rotateY(${x * 16}deg) rotateX(${-y * 12}deg)`
  }

  return (
    <header id="top" className="hero-bg relative flex min-h-svh items-center overflow-hidden pb-10 pt-[88px] md:pb-9 md:pt-[92px]">
      <div className="blob -right-16 -top-36 size-[300px] bg-violet opacity-25 md:size-[420px] md:opacity-30" />
      <div className="blob -bottom-28 -left-20 size-[240px] bg-soft opacity-25 [animation-delay:-7s] md:size-[320px]" />

      <div className="wrap relative grid items-center gap-10 text-center md:grid-cols-[1.05fr_.95fr] md:text-left">
        <div>
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-line bg-card py-1.5 pl-2.5 pr-4 text-[13px] font-semibold shadow-[0_4px_14px_var(--glow)] md:mb-6">
            <i className="ping size-2 rounded-full bg-ok" />
            {t('pill')}
          </span>
          <h1 key={lang} className="text-[clamp(34px,10.5vw,44px)] font-extrabold md:text-[clamp(34px,4.4vw,56px)]">
            <AnimatedTitle text={t('h1')} />
          </h1>
          <p className="mx-auto mb-7 mt-5 max-w-[500px] text-[17px] text-muted md:mx-0 md:text-[17.5px]">{t('sub')}</p>
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:justify-center md:justify-start md:gap-3.5">
            <Button href="#telecharger"><Icon name="download" />{t('cta1')}</Button>
            {/* inutile sur téléphone : la page est courte */}
            <Button href="#interieur" variant="line" className="max-sm:hidden"><span>{t('cta2')}</span><Icon name="arrow" /></Button>
          </div>
          {/* détails masqués sur petit écran pour ne pas surcharger */}
          <div className="mt-6 hidden flex-wrap gap-x-[22px] gap-y-2 text-[13.5px] font-semibold text-muted md:flex">
            {[['phone', 'fa1'], ['globe', 'fa2'], ['moon', 'fa3']].map(([ic, k]) => (
              <span key={k} className="inline-flex items-center gap-2"><Icon name={ic} className="text-lg text-accent" />{t(k)}</span>
            ))}
          </div>
        </div>

        {/* Téléphone : seulement à partir de la tablette */}
        <div ref={stage} onPointerMove={tilt} onPointerLeave={() => phone.current && (phone.current.style.transform = '')} className="stage relative hidden justify-center md:flex">
          {FLOATS.map((f) => (
            <div key={f.title} style={{ animationDelay: f.delay }} className={`float ${f.pos} hidden lg:flex`}>
              <span className={`ic ${f.green ? '!bg-ok/15 !text-ok' : ''}`}><Icon name={f.icon} /></span>
              <div><span>{t(f.title)}</span><small>{t(f.sub)}</small></div>
            </div>
          ))}
          <PhoneFrame ref={phone}><PhoneScreens index={index} dots /></PhoneFrame>
        </div>
      </div>
    </header>
  )
}
