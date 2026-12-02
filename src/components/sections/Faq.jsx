import { useState } from 'react'
import { useI18n } from '../../i18n'
import Section from '../ui/Section'
import SectionHeading from '../ui/SectionHeading'
import Reveal from '../ui/Reveal'
import Icon from '../ui/Icon'

export default function Faq() {
  const { t } = useI18n()
  const [open, setOpen] = useState(null)
  return (
    <Section id="faq" alt>
      <SectionHeading eyebrow={t('q_eb')} title={t('q_h')} />
      <Reveal className="mx-auto mt-8 max-w-[720px] md:mt-9">
        {[1, 2, 3, 4].map((n) => {
          const isOpen = open === n
          return (
            <div key={n} className={`mb-2.5 overflow-hidden rounded-2xl border bg-card transition ${isOpen ? 'border-soft' : 'border-line hover:border-soft'}`}>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpen(isOpen ? null : n)}
                className="flex w-full items-center gap-3 px-4 py-4 text-left text-[15.5px] font-bold md:px-[18px] md:py-[15px] md:text-[15px]"
              >
                <Icon name="help" className="text-[19px] text-accent" />
                <span>{t(`q${n}`)}</span>
                <Icon name="chev" className={`ml-auto text-muted transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
              </button>
              <div className={`grid transition-[grid-template-rows] duration-300 ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                <p className="overflow-hidden px-4 text-[14.5px] text-muted md:pl-[49px] md:pr-[18px]">
                  <span className="block pb-4">{t(`a${n}`)}</span>
                </p>
              </div>
            </div>
          )
        })}
      </Reveal>
    </Section>
  )
}
