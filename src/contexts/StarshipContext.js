import { createContext, useState, useEffect } from 'react'
import { getAllStarships, readCatalogCache, writeCatalogCache } from '../api/api'
import { FAVORITES_KEY, readFavorites } from '../utils/catalog'

export const StarshipContext = createContext()

export function StarshipContextProvider({ children }) {
  const [initialCache] = useState(readCatalogCache)
  const [starships, setStarships] = useState(initialCache?.ships || [])
  const [fetchedAt, setFetchedAt] = useState(initialCache?.fetchedAt || null)
  const [status, setStatus] = useState(initialCache ? 'refreshing' : 'loading')
  const [error, setError] = useState(null)
  const [attempt, setAttempt] = useState(0)
  const [favorites, setFavorites] = useState(readFavorites)
  const [compare, setCompare] = useState([])

  useEffect(() => {
    const controller = new AbortController()
    let active = true
    // A timed-out request is treated as a recoverable failure, not a blank screen.
    const timeout = setTimeout(() => controller.abort(), 12000)
    getAllStarships(controller.signal).then(ships => {
      if (!active) return
      const now = Date.now()
      setStarships(ships)
      setFetchedAt(now)
      setStatus('ready')
      setError(null)
      writeCatalogCache(ships, now)
    }).catch(() => {
      if (!active) return
      setStatus('error')
      setError('Could not reach the starship catalog. Check your connection and try again.')
    }).finally(() => clearTimeout(timeout))
    return () => { active = false; clearTimeout(timeout); controller.abort() }
  }, [attempt])

  useEffect(() => {
    try { window.localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites)) } catch { /* Private mode is supported. */ }
  }, [favorites])

  const toggleFavorite = id => setFavorites(current => current.includes(id) ? current.filter(value => value !== id) : [...current, id])
  const toggleCompare = id => setCompare(current => current.includes(id) ? current.filter(value => value !== id) : current.length < 3 ? [...current, id] : current)
  const retry = () => {
    setStatus(starships.length ? 'refreshing' : 'loading')
    setError(null)
    setAttempt(value => value + 1)
  }

  return <StarshipContext.Provider value={{ starships, status, error, fetchedAt, retry, favorites, toggleFavorite, compare, toggleCompare, clearCompare: () => setCompare([]) }}>{children}</StarshipContext.Provider>
}
