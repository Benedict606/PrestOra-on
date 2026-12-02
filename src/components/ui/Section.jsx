/**
 * Une section = la hauteur de l'écran sur ordinateur (md et plus),
 * sa hauteur naturelle sur téléphone.
 */
export default function Section({ id, alt = false, className = '', children }) {
  return (
    <section
      id={id}
      className={`relative flex items-center py-16 md:min-h-svh md:pt-[84px] md:pb-9 ${alt ? 'bg-bg2' : ''} ${className}`}
    >
      <div className="wrap">{children}</div>
    </section>
  )
}
