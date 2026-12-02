/** Petit sélecteur à choix unique (thème, langue). */
export default function Segmented({ value, onChange, options, className = '', big = false }) {
  return (
    <div className={`flex rounded-full bg-tint p-[3px] ${className}`}>
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          aria-label={o.label}
          aria-pressed={value === o.value}
          onClick={() => onChange(o.value)}
          className={`grid place-items-center rounded-full font-bold transition ${big ? 'px-4 py-2 text-sm' : 'px-[11px] py-1.5 text-xs'} ${
            value === o.value ? 'bg-violet text-white' : 'text-muted'
          }`}
        >
          {o.icon || o.label}
        </button>
      ))}
    </div>
  )
}
