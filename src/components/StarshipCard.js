import { useContext, useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { StarshipContext } from '../contexts/StarshipContext'
import { numericField } from '../utils/catalog'
import { useLanguage } from '../i18n/LanguageContext'
import { artworkUrl, schematicUrl } from '../utils/shipArt'

export function ShipVisual({ ship,large = false }) {
  const { t } = useLanguage()
  const fallback = useMemo(() => schematicUrl(ship),[ship])
  const remote = artworkUrl(ship.name)
  const [loaded, setLoaded] = useState(null)
  useEffect(() => {
    setLoaded(null)
    if (!remote) return undefined
    let current = true
    const probe = new Image()
    probe.referrerPolicy = 'no-referrer'
    probe.onload = () => { if (current && probe.naturalWidth > 0) setLoaded(remote) }
    probe.onerror = () => { if (current) setLoaded(null) }
    probe.src = remote
    const timer = setTimeout(() => { current = false },7000)
    return () => { clearTimeout(timer); current = false; probe.onload = null; probe.onerror = null }
  },[remote])
  const isArt = !!loaded && loaded === remote
  return <figure className={`ship-visual${large ? ' ship-visual-large' : ''}`}><img className="ship-image" src={isArt ? loaded : fallback} alt={t(isArt ? 'imageAlt' : 'diagramAlt',{name:ship.name})} data-image-kind={isArt ? 'linked-artwork' : 'schematic'} referrerPolicy="no-referrer" onError={() => { if (isArt) setLoaded(null) }}/><span className="registry-no" aria-hidden="true">SW / {ship.id.padStart(3,'0')}</span><figcaption className="visual-label">{t(isArt ? 'sourceArt' : 'schematic')}</figcaption></figure>
}

export default function StarshipCard({ starship,returnPath }) {
  const { favorites,toggleFavorite,compare,toggleCompare } = useContext(StarshipContext)
  const { t,display } = useLanguage()
  const selected = compare.includes(starship.id)
  const saved = favorites.includes(starship.id)
  return <article className="ship-card"><ShipVisual ship={starship}/><div className="ship-content"><div className="card-topline"><span className="eyebrow">{display('starship_class',starship.starship_class)}</span><button type="button" className="favorite" aria-label={t(saved ? 'removeFavorite' : 'saveFavorite',{name:starship.name})} aria-pressed={saved} onClick={() => toggleFavorite(starship.id)}>{saved ? '★' : '☆'}</button></div><h2><Link to={`/starships/${starship.id}`} state={{returnPath}}>{starship.name}</Link></h2><p className="model-text">{display('model',starship.model)}</p><dl className="card-facts"><div><dt>{t('hyperdrive')}</dt><dd>{display('hyperdrive_rating',starship.hyperdrive_rating)}</dd></div><div><dt>{t('length')}</dt><dd>{display('length',starship.length)}{numericField(starship.length) !== null ? ' m' : ''}</dd></div></dl><button type="button" className="action compare-toggle" disabled={!selected && compare.length >= 3} aria-pressed={selected} aria-label={t(selected ? 'removeCompare' : 'addCompare',{name:starship.name})} onClick={() => toggleCompare(starship.id)}>{selected ? `✓ ${t('inCompare')}` : `+ ${t('compare')}`}</button></div></article>
}
