import { useI18n } from '../../i18n'
import { useAutoIndex } from '../../hooks/useAutoIndex'
import Section from '../ui/Section'
import Reveal from '../ui/Reveal'
import Icon from '../ui/Icon'
import PhoneFrame from '../phone/PhoneFrame'
import PhoneScreens from '../phone/screens'

const TABS = [['layers', 'tb1'], ['book', 'tb2'], ['shield', 'tb3'], ['receipt', 'tb4']]

export default function Inside() {
  const { t } = useI18n()
  const [index, setIndex] = useAutoIndex(TABS.length, 5000)

  return (
    <Section id="interieur" alt>
      <div className="grid items-center gap-10 md:grid-cols-2 md:gap-12">
        <Reveal>
          <span className="mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[.14em] text-accent before:h-0.5 before:w-5 before:rounded before:bg-current before:content-[''] md:mb-4 md:text-[12.5px]">
            {t('i_eb')}
          </span>
          <h2 className="text-[clamp(27px,7.4vw,34px)] font-extrabold md:text-[clamp(28px,3.4vw,40px)]">{t('i_h')}</h2>
          <p className="mt-3 text-base text-muted md:mt-4 md:text-lg">{t('i_p')}</p>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {TABS.map(([icon, k], i) => (
              <button
                key={k}
                type="button"
                data-on={i === index}
                onClick={() => setIndex(i)}
                className="flex w-full items-center gap-3.5 rounded-2xl border border-line bg-card p-4 text-left transition hover:border-soft md:flex-col md:items-start md:gap-2.5 md:data-[on=true]:border-violet md:data-[on=true]:shadow-soft md:[&[data-on=true]_.ic]:bg-violet md:[&[data-on=true]_.ic]:text-white"
              >
                <span className="ic grid size-[38px] flex-none place-items-center rounded-xl bg-tint text-[19px] text-accent transition">
                  <Icon name={icon} />
                </span>
                <span>
                  <h3 className="mb-0.5 text-base font-bold">{t(`${k}h`)}</h3>
                  <p className="text-sm leading-snug text-muted md:text-[12.5px]">{t(`${k}p`)}</p>
                </span>
              </button>
            ))}
          </div>
        </Reveal>

        {/* L'image du téléphone n'apparaît qu'à partir de la tablette */}
        <div className="stage hidden justify-center md:flex">
          <PhoneFrame><PhoneScreens index={index} /></PhoneFrame>
        </div>
      </div>
    </Section>
  )
}
