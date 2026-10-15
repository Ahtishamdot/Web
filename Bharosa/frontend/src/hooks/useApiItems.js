import { useEffect, useState } from 'react'

export default function useApiItems(endpoint) {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true
    async function refresh() {
      try {
        const response = await fetch(endpoint)
        if (!response.ok) throw new Error('API unavailable')
        const payload = await response.json()
        if (!Array.isArray(payload.items)) throw new Error('Invalid response')
        if (active) { setItems(payload.items); setError('') }
      } catch {
        if (active) setError('Cannot load data. Start the backend on port 4000.')
      } finally {
        if (active) setLoading(false)
      }
    }
    refresh()
    window.addEventListener('bharosa:data-updated', refresh)
    return () => { active = false; window.removeEventListener('bharosa:data-updated', refresh) }
  }, [endpoint])

  return { items, loading, error }
}
