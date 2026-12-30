import { useContext } from 'react'
import { StarshipContext } from '../contexts/StarshipContext'

export default function CatalogStatus() {
  const { status, starships, fetchedAt, error, retry } = useContext(StarshipContext)
  if (status === 'loading') return <div className="state-panel" role="status"><div className="signal-loader" aria-hidden="true" /><h2>Connecting to the archives…</h2><p>Retrieving the starship catalog.</p></div>
  if (status === 'error') return <div className="state-panel warning" role="alert"><h2>{starships.length ? 'Showing saved catalog' : 'Catalog unavailable'}</h2><p>{error}</p>{starships.length > 0 && fetchedAt && <p className="muted">Last updated: {new Date(fetchedAt).toLocaleString()}</p>}<button type="button" className="action primary" onClick={retry}>Retry connection</button></div>
  if (status === 'refreshing') return <p className="muted refresh-status" role="status">Showing saved catalog while checking for updates…</p>
  return null
}
