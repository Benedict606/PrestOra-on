import Reveal from './Reveal'

/** Surtitre, titre et chapeau d'une section. */
export default function SectionHeading({ eyebrow, title, lead, center = true, className = '' }) {
  return (
    <Reveal className={`${center ? 'text-center' : ''} ${className}`}>
      <span className={`mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[.14em] text-accent before:h-0.5 before:w-5 before:rounded before:bg-current before:content-[''] md:mb-4 md:text-[12.5px]`}>
        {eyebrow}
      </span>
      <h2 className="text-[clamp(27px,7.4vw,34px)] font-extrabold md:text-[clamp(30px,3.6vw,44px)]">{title}</h2>
      {lead && (
        <p className={`mt-3 max-w-[640px] text-base text-muted md:mt-4 md:text-lg ${center ? 'mx-auto' : ''}`}>{lead}</p>
      )}
    </Reveal>
  )
}
