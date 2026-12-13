import { useCallback, useEffect, useState } from 'react'
import {
  getPortofolioData,
  isPortofolioEnabled,
} from '../services/portofolioApi'

export function useProtofolioData() {
  const [data, setData] = useState(isPortofolioEnabled ? null : undefined)
  const [loading, setLoading] = useState(isPortofolioEnabled)
  const [error, setError] = useState(null)
  const [requestKey, setRequestKey] = useState(0)

  const retry = useCallback(() => {
    setRequestKey((current) => current + 1)
  }, [])

  useEffect(() => {
    const controller = new AbortController()

    setLoading(true)
    setError(null)

    getPortofolioData({ signal: controller.signal })
      .then(setData)
      .catch((requestError) => {
        if (requestError.name !== 'CanceledError') {
          setError(requestError)
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false)
      })

    return () => controller.abort()
  }, [requestKey])

  return { data, loading, error, retry }
}
