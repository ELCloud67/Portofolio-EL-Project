import axios from 'axios'
import localPortofolioData from '../data/portofolio'

const portofolioApiUrl = import.meta.env.VITE_PORTOFOLIO_API_URL?.trim()
export const isPortofolioEnabled = Boolean(portofolioApiUrl)

export async function getPortofolioData({ signal } = {}) {
  if (!isPortofolioEnabled) return localPortofolioData

  const response = await axios.get(portofolioApiUrl, { signal })
  const payload = response.data?.data ?? response.data

  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    throw new Error('format data portofolio dari API tidak valid')
  }

  return payload
}
