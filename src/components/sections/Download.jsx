import { useEffect, useState } from 'react'
import { useI18n } from '../../i18n'
import { SITE, apkUrl } from '../../config/site'
import Section from '../ui/Section'
import SectionHeading from '../ui/SectionHeading'
import Reveal from '../ui/Reveal'
import Icon from '../ui/Icon'
import Button from '../ui/Button'

/** Déclenche le téléchargement du fichier. */
function startDownload(url, file) {
  const a = document.createElement('a')
  a.href = url
  a.download = file
  a.rel = 'noopener'
  document.body.appendChild(a)
  a.click()
  a.remove()
}

/** Vrai si le fichier existe sur le site (un hébergeur renvoie sinon la page d'accueil en HTML). */
async function fileExists(url) {
  try {
    const r = await fetch(url, { method: 'HEAD', cache: 'no-store' })
    const type = r.headers.get('content-type') || ''
    return r.ok && !type.includes('text/html')
  } catch (e) {
    return false
  }
}

export default function Download() {
  const { t } = useI18n()
  const [selected, setSelected] = useState('arm64')
  const [toast, setToast] = useState('')
  const apk = SITE.apks.find((a) => a.key === selected)
  const info = t(`d_${selected}`)

  useEffect(() => {
    if (!toast) return
    const id = setTimeout(() => setToast(''), 3500)
    return () => clearTimeout(id)
  }, [toast])

  const onDownload = async (e) => {
    e.preventDefault()
    const url = apkUrl(apk)
    // lien externe : on laisse le navigateur gérer ; fichier du site : on vérifie qu'il est bien là
    if (/^https?:\/\//.test(url) || (await fileExists(url))) {
      startDownload(url, apk.file)
      setToast(t('dlstart', { f: apk.file }))
    } else {
      setToast(t('dlsoon'))
    }
  }

  return (
    <Section id="telecharger" className="download-bg overflow-hidden text-white">
      <div className="relative text-center">
        <SectionHeading eyebrow={t('d_eb')} title={t('d_h')} lead={t('d_p')} className="[&_span]:!text-[#d6c6ff] [&_p]:!text-white/80" />

        <Reveal className="mx-auto mt-7 grid max-w-[900px] gap-3 sm:grid-cols-3 sm:gap-4 md:mt-9">
          {SITE.apks.map((a) => {
            const on = a.key === selected
            return (
              <button
                key={a.key}
                type="button"
                aria-pressed={on}
                onClick={() => setSelected(a.key)}
                className={`relative flex items-center gap-3.5 rounded-[20px] border-2 p-4 text-left transition duration-300 sm:block sm:p-5 ${
                  on
                    ? 'border-white bg-linear-to-br from-white to-[#efe6ff] shadow-[0_18px_44px_rgba(0,0,0,.32)]'
                    : 'border-white/25 bg-white/10 hover:bg-white/15'
                }`}
              >
                {a.recommended && (
                  <span className="absolute -top-3 left-[18px] rounded-full bg-[#7cffb2] px-[11px] py-[3px] text-[11px] font-extrabold text-[#06361c]">{t('rec')}</span>
                )}
                <span className={`grid size-[38px] flex-none place-items-center rounded-xl text-xl transition sm:mb-3 ${on ? 'bg-[#7b3aed] text-white' : 'bg-white/20'}`}>
                  <Icon name="cpu" />
                </span>
                <span className="block min-w-0 flex-1 pr-7 sm:pr-0">
                  <span className={`block text-lg font-bold ${on ? 'text-[#12003c]' : 'text-white'}`}>{a.label}</span>
                  <span className={`mt-0.5 block text-[13.5px] leading-normal ${on ? 'text-[#4a4560]' : 'text-white/85'}`}>{t(`o${SITE.apks.indexOf(a) + 1}`)}</span>
                  <code className={`mt-2 hidden text-[11.5px] sm:block ${on ? 'text-[#5b21b6]' : 'text-white/80'}`}>{a.file}</code>
                </span>
                <span className={`absolute right-[18px] top-[18px] grid size-[22px] place-items-center rounded-full border-2 transition ${on ? 'border-[#7b3aed] bg-[#7b3aed] text-white' : 'border-white/60'}`}>
                  <Icon name="check" className={`text-[13px] transition ${on ? 'scale-100 opacity-100' : 'scale-0 opacity-0'}`} />
                </span>
              </button>
            )
          })}
        </Reveal>

        {/* une seule ligne d'explication : le détail reste dans les cartes */}
        <p className="mt-4 hidden min-h-[22px] text-sm text-white/90 sm:block">{apk.label} : {info[0]} · {info[1]}</p>

        <div className="mt-5 flex flex-col items-center gap-2.5">
          <Button variant="white" href={apkUrl(apk)} onClick={onDownload} download className="w-full !px-6 !py-[15px] text-[15px] sm:w-auto sm:text-base">
            <Icon name="download" className="text-lg" />
            <span className="break-all">{t('dlf', { f: apk.file })}</span>
          </Button>
          <small className="text-white/75">{t('ver', { v: SITE.version })}</small>
        </div>
        <p className="mt-1 text-sm text-white/80">{t('req', { a: SITE.minAndroid })}</p>
      </div>

      <div
        role="status"
        className={`fixed bottom-6 left-1/2 z-[99] max-w-[90vw] -translate-x-1/2 rounded-[14px] bg-deep px-5 py-3.5 text-sm text-white shadow-[0_14px_40px_rgba(0,0,0,.4)] transition duration-400 ${toast ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-24 opacity-0'}`}
      >
        {toast}
      </div>
    </Section>
  )
}
