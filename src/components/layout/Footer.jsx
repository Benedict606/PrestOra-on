import { useI18n } from '../../i18n'
import { SITE } from '../../config/site'
import Icon from '../ui/Icon'

export default function Footer() {
  const { t } = useI18n()
  return (
    <footer className="border-t border-line bg-bg py-7 text-center text-sm text-muted">
      <div className="wrap flex flex-col items-center gap-3.5">
        <div className="flex flex-wrap items-center justify-center gap-3">
          <span>{t('contact')}</span>
          <a
            href={`mailto:${SITE.email}?subject=PrestOra`}
            className="inline-flex items-center gap-2 rounded-xl border border-line px-4 py-2.5 text-sm font-bold text-accent transition hover:border-violet hover:bg-violet hover:text-white"
          >
            <Icon name="mail" className="text-base" />
            <span className="break-all">{SITE.email}</span>
          </a>
        </div>
        <span>© {SITE.year} {SITE.author}. {t('rights')}</span>
      </div>
    </footer>
  )
}
