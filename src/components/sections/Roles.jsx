import { useI18n } from '../../i18n'
import Section from '../ui/Section'
import SectionHeading from '../ui/SectionHeading'
import Reveal from '../ui/Reveal'
import Icon from '../ui/Icon'

const ROLES = [
  ['cap', 'r1'], ['board', 'r2'], ['compass', 'r3'], ['pen', 'r4'], ['landmark', 'r5'],
  ['book', 'r6'], ['shield', 'r7'], ['users', 'r8'], ['card', 'r9'], ['sliders', 'r10'],
]

export default function Roles() {
  const { t } = useI18n()
  return (
    <Section id="roles" alt>
      <SectionHeading eyebrow={t('r_eb')} title={t('r_h')} lead={t('r_p')} />
      <Reveal className="mx-auto mt-8 flex max-w-[900px] flex-wrap justify-center gap-2.5 md:mt-9 md:gap-3">
        {ROLES.map(([icon, k]) => (
          <div key={k} className="flex items-center gap-2.5 rounded-full border border-line bg-card py-2 pl-2 pr-4 text-sm font-bold transition hover:-translate-y-0.5 hover:border-soft md:py-[9px] md:pl-2.5 md:pr-5 md:text-[14.5px]">
            <span className="grid size-8 place-items-center rounded-full bg-tint text-base text-accent md:size-[34px] md:text-[17px]"><Icon name={icon} /></span>
            {t(k)}
          </div>
        ))}
      </Reveal>
    </Section>
  )
}
