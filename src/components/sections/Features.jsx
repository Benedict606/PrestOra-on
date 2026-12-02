import { useI18n } from '../../i18n'
import Section from '../ui/Section'
import SectionHeading from '../ui/SectionHeading'
import Reveal from '../ui/Reveal'
import Icon from '../ui/Icon'

const FEATURES = [
  ['book', 'f1'], ['shield', 'f2'], ['receipt', 'f3'], ['users', 'f4'], ['bell', 'f5'], ['globe', 'f6'],
]

export default function Features() {
  const { t } = useI18n()
  return (
    <Section id="fonctions">
      <SectionHeading eyebrow={t('f_eb')} title={t('f_h')} lead={t('f_p')} />
      <div className="mt-8 grid gap-3.5 sm:grid-cols-2 md:mt-7 md:gap-3.5 lg:grid-cols-3">
        {FEATURES.map(([icon, k], i) => (
          <Reveal key={k} delay={(i % 3) * 80}>
            <div className="flex h-full gap-4 rounded-[20px] border border-line bg-card p-[18px] transition duration-300 hover:-translate-y-1 hover:border-soft hover:shadow-soft md:block md:p-5">
              <div className="grid size-11 flex-none place-items-center rounded-[14px] bg-tint text-[21px] text-accent md:mb-3.5">
                <Icon name={icon} />
              </div>
              <div>
                <h3 className="mb-1 text-[17px] font-bold">{t(`${k}h`)}</h3>
                <p className="text-sm text-muted md:text-[14px]">{t(`${k}p`)}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
