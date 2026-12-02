import { useI18n } from '../../i18n'
import Section from '../ui/Section'
import SectionHeading from '../ui/SectionHeading'
import Reveal from '../ui/Reveal'
import Icon from '../ui/Icon'

const STEPS = [['pen', 'p1'], ['check', 'p2'], ['file', 'p3'], ['landmark', 'p4'], ['card', 'p5']]

/** Parcours en zigzag sur ordinateur, liste verticale sur téléphone. */
export default function Journey() {
  const { t } = useI18n()
  return (
    <Section id="parcours">
      <SectionHeading eyebrow={t('c_eb')} title={t('c_h')} lead={t('c_p')} />
      <Reveal className="relative mt-8 flex flex-col gap-3.5 pl-11 md:mt-9 md:grid md:grid-cols-2 md:gap-x-[76px] md:gap-y-2.5 md:pl-0">
        {/* ligne centrale */}
        <span className="absolute bottom-1.5 left-[15px] top-1.5 w-0.5 bg-linear-to-b from-line via-soft to-line md:left-1/2 md:-translate-x-1/2" />
        {STEPS.map(([icon, k], i) => {
          const left = i % 2 === 0
          return (
            <div
              key={k}
              style={{ gridColumn: left ? 1 : 2, gridRow: `${i + 1} / span 2` }}
              className="relative rounded-[18px] border border-line bg-card px-[18px] py-3.5 transition duration-300 hover:-translate-y-[3px] hover:border-soft"
            >
              <span
                className={`absolute left-[-44px] top-4 grid size-[30px] place-items-center rounded-full bg-violet text-[13px] font-extrabold text-white shadow-[0_0_0_6px_var(--bg),0_6px_16px_var(--glow)] ${
                  left ? 'md:left-auto md:right-[-53px]' : 'md:left-[-53px]'
                }`}
              >
                {i + 1}
              </span>
              <h3 className="mb-1 flex items-center gap-2 text-base font-bold">
                <Icon name={icon} className="text-lg text-accent" />
                <span>{t(`${k}h`)}</span>
              </h3>
              <p className="text-sm text-muted">{t(`${k}p`)}</p>
            </div>
          )
        })}
      </Reveal>
    </Section>
  )
}
