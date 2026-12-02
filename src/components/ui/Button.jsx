const BASE =
  'relative inline-flex items-center justify-center gap-2.5 rounded-[14px] px-6 py-3.5 font-bold transition duration-300 hover:-translate-y-0.5'

const VARIANTS = {
  primary: 'bg-linear-to-br from-[#8b4df5] to-[#6a2bdb] text-white shadow-[0_12px_30px_rgba(123,58,237,.38)]',
  line: 'border-[1.5px] border-line bg-transparent hover:border-accent hover:text-accent',
  white: 'bg-white text-[#5b21d8] shadow-[0_14px_34px_rgba(0,0,0,.3)]',
}

/** Bouton ou lien (si `href`). */
export default function Button({ variant = 'primary', href, className = '', children, ...rest }) {
  const cls = `${BASE} ${VARIANTS[variant]} ${className}`
  return href ? (
    <a href={href} className={cls} {...rest}>{children}</a>
  ) : (
    <button type="button" className={cls} {...rest}>{children}</button>
  )
}
