import { useContext } from 'react'
import { StarshipContext } from '../contexts/StarshipContext'
import { useLanguage } from '../i18n/LanguageContext'

export default function CatalogStatus() {
  const { status, starships, fetchedAt, retry } = useContext(StarshipContext)
  const { t, lang } = useLanguage()
  if (status === 'loading') return <div className="state-panel" role="status"><div className="signal-loader" aria-hidden="true"/><h2>{t('connecting')}</h2><p>{t('retrieving')}</p></div>
  if (status === 'error') return <div className="state-panel warning" role="alert"><h2>{t(starships.length ? 'savedCatalog' : 'unavailable')}</h2><p>{t('networkError')}</p>{starships.length > 0 && fetchedAt && <p className="muted">{t('lastUpdated')}: {new Date(fetchedAt).toLocaleString(lang === 'tr' ? 'tr-TR' : 'en-US')}</p>}<button type="button" className="action primary" onClick={retry}>{t('retry')}</button></div>
  if (status === 'refreshing') return <p className="muted refresh-status" role="status">{t('refreshing')}</p>
  return null
}
