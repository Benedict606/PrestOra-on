import { useI18n } from '../../i18n'
import Section from '../ui/Section'
import SectionHeading from '../ui/SectionHeading'
import Reveal from '../ui/Reveal'
import Icon from '../ui/Icon'

const STEPS = [['download', 'g1'], ['phone', 'g2'], ['lock', 'g3'], ['layers', 'g4']]

export default function GetStarted() {
  const { t } = useI18n()
  return (
    <Section id="demarrer">
      <SectionHeading eyebrow={t('s_eb')} title={t('s_h')} />
      <div className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-2 md:mt-9 lg:grid-cols-4 lg:gap-4">
        {STEPS.map(([icon, k], i) => (
          <Reveal key={k} delay={i * 80}>
            <div className="group relative flex h-full gap-4 overflow-hidden rounded-3xl border border-line bg-card p-[18px] transition duration-300 hover:-translate-y-1.5 hover:border-soft hover:shadow-soft md:block md:p-[26px]">
              <span className="absolute right-4 top-2 hidden text-[60px] font-extrabold leading-none text-tint transition group-hover:text-soft/50 md:block">0{i + 1}</span>
              <div className="relative grid size-[46px] flex-none place-items-center rounded-2xl bg-violet text-[22px] text-white shadow-[0_10px_24px_var(--glow)] md:mb-[18px] md:size-[50px]">
                <Icon name={icon} />
              </div>
              <div className="relative">
                <h3 className="mb-1 text-[17px] font-bold md:text-lg">{t(`${k}h`)}</h3>
                <p className="text-sm text-muted md:text-[14.5px]">{t(`${k}p`)}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
