import { useI18n } from '../../i18n'
import { asset } from '../../config/site'
import Icon from '../ui/Icon'

/* Écrans illustrés, inspirés de l'application. Les chiffres sont des exemples. */

function AppBar() {
  return (
    <div className="abar">
      <img alt="" src={asset('logo.jpg')} />
      <b>PrestOra</b>
      <Icon name="search" />
      <Icon name="bell" />
      <span className="av">L</span>
    </div>
  )
}
const Example = () => {
  const { t } = useI18n()
  return <span className="tag-ex">{t('ex')}</span>
}

function Dashboard() {
  const { t } = useI18n()
  return (
    <>
      <AppBar />
      <div className="stg">
        <div><div className="t1">{t('hello')},</div><div className="t2">{t('admin')}</div></div>
        <div className="yr">
          <small>{t('yearL')}</small><b>2026-2027</b>
          <small style={{ marginTop: 2 }}>{t('yearS')}</small>
          <div className="bar"><i style={{ '--w': '62%' }} /></div>
        </div>
        <div className="kpis">
          <div className="kpi"><Icon name="users" /><b>128</b><small>{t('k1')}</small></div>
          <div className="kpi"><Icon name="landmark" /><b>4</b><small>{t('k2')}</small></div>
        </div>
        <div className="mod"><span className="ic"><Icon name="layers" /></span><div>{t('m1')}<small>2026-2027</small></div></div>
        <div className="mod"><span className="ic"><Icon name="users" /></span><div>{t('m2')}<small>10 {t('st1')}</small></div></div>
      </div>
      <Example />
    </>
  )
}

function Sessions() {
  const { t } = useI18n()
  const rows = [['CM', 'ses1', '12/11 · 08:00 – 10:00'], ['TD', 'ses2', '14/11 · 10:15 – 12:15'], ['TP', 'ses3', '19/11 · 14:00 – 16:00']]
  return (
    <>
      <AppBar />
      <div className="stg">
        <div className="course">
          <b>{t('cr')} · INF204</b><small>{t('crs')}</small>
          <div className="hrs"><span>{t('hrsd')}</span><span>24 / 30 h</span></div>
          <div className="pbar"><i style={{ '--w': '80%' }} /></div>
        </div>
        {rows.map(([c, k, d]) => (
          <div className="ses" key={k}>
            <span className="chip">{c}</span><div><b>{t(k)}</b><small>{d}</small></div>
            <span className="tick"><Icon name="check" /></span>
          </div>
        ))}
        <div className="fab"><Icon name="plus" />{t('addS')}</div>
      </div>
      <Example />
    </>
  )
}

function Validation() {
  const { t } = useI18n()
  const steps = [
    ['done', 'check', t('sec'), 'stpDone'], ['done', 'check', t('doy'), 'stpDone'], ['cur', 'clock', t('vra'), 'stpCur'],
    ['', 'landmark', `${t('rct')} · AG`, 'stpWait'], ['', 'card', t('cpt'), 'stpWait'],
  ]
  return (
    <>
      <AppBar />
      <div className="stg">
        <div className="ref"><span>{t('ref')}</span><b>UCB-2026-0001</b></div>
        {steps.map(([cls, ic, label, st], i) => (
          <div className={`stp ${cls}`} key={i}>
            <span className="dot"><Icon name={ic} /></span><div>{label}<small>{t(st)}</small></div>
          </div>
        ))}
        <div className="acts"><div className="n">{t('rej')}</div><div className="y">{t('val')}</div></div>
      </div>
      <Example />
    </>
  )
}

function Payslip() {
  const { t } = useI18n()
  return (
    <>
      <AppBar />
      <div className="stg">
        <div className="net"><small>{t('netL')}</small><b>1 087 $</b></div>
        <div className="ln"><span>{t('hrs')}</span><span>85 h</span></div>
        <div className="ln"><span>{t('rate')}</span><span>15 $/h</span></div>
        <div className="ln"><span>{t('gross')}</span><span>1 275 $</span></div>
        <div className="ln neg"><span>{t('tax')}</span><span>− 188 $</span></div>
        <div className="ln"><span>{t('mode')}</span><span>{t('mm')}</span></div>
        <div className="mini">
          {[38, 60, 48, 100, 70].map((h) => <i key={h} style={{ '--h': h + '%' }} />)}
        </div>
      </div>
      <Example />
    </>
  )
}

export const SCREENS = [Dashboard, Sessions, Validation, Payslip]

/** Empile les écrans ; seul celui de `index` est visible. */
export default function PhoneScreens({ index, dots = false }) {
  return (
    <>
      <div className="scs">
        {SCREENS.map((S, i) => (
          <div key={i} className={`sc ${i === index ? 'on' : ''}`}><S /></div>
        ))}
      </div>
      {dots && (
        <div className="dots">
          {SCREENS.map((_, i) => <i key={i} className={i === index ? 'on' : ''} />)}
        </div>
      )}
    </>
  )
}
