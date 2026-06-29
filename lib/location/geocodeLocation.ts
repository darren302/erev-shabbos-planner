import { UserLocation } from '@/lib/zmanim/zmanimSettings'

function genId() {
  return Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2)
}

type NominatimResult = {
  lat: string
  lon: string
  display_name: string
  address?: {
    city?: string
    town?: string
    village?: string
    county?: string
    state?: string
    country?: string
    country_code?: string
  }
}

// Forward geocode: text query → UserLocation
export async function geocodeQuery(query: string): Promise<UserLocation[]> {
  const url = new URL('https://nominatim.openstreetmap.org/search')
  url.searchParams.set('q', query)
  url.searchParams.set('format', 'json')
  url.searchParams.set('addressdetails', '1')
  url.searchParams.set('limit', '5')

  const res = await fetch(url.toString(), {
    headers: { 'Accept-Language': 'en-US,en', 'User-Agent': 'ErevApp/1.0' },
  })
  if (!res.ok) throw new Error('Geocoding request failed')

  const results: NominatimResult[] = await res.json()

  return results.map(r => {
    const city = r.address?.city || r.address?.town || r.address?.village || query
    const region = r.address?.state || r.address?.county || ''
    const country = r.address?.country || ''
    const timezone = guessTimezone(parseFloat(r.lat), parseFloat(r.lon))
    return {
      id: genId(),
      label: 'Home',
      city,
      region,
      country,
      latitude: parseFloat(r.lat),
      longitude: parseFloat(r.lon),
      timezone,
      isDefault: false,
      createdAt: new Date().toISOString(),
    }
  })
}

// Reverse geocode: lat/lon → UserLocation
export async function reverseGeocode(lat: number, lon: number): Promise<UserLocation> {
  const url = new URL('https://nominatim.openstreetmap.org/reverse')
  url.searchParams.set('lat', String(lat))
  url.searchParams.set('lon', String(lon))
  url.searchParams.set('format', 'json')
  url.searchParams.set('addressdetails', '1')

  const res = await fetch(url.toString(), {
    headers: { 'Accept-Language': 'en-US,en', 'User-Agent': 'ErevApp/1.0' },
  })
  if (!res.ok) throw new Error('Reverse geocoding request failed')

  const r: NominatimResult & { address: NonNullable<NominatimResult['address']> } = await res.json()
  const city = r.address.city || r.address.town || r.address.village || 'Unknown'
  const region = r.address.state || ''
  const country = r.address.country || ''
  const timezone = guessTimezone(lat, lon)

  return {
    id: genId(),
    label: 'My Location',
    city,
    region,
    country,
    latitude: lat,
    longitude: lon,
    timezone,
    isDefault: true,
    createdAt: new Date().toISOString(),
  }
}

// Basic timezone guess from coordinates using Intl if available, otherwise offset heuristic.
// The Hebcal API will correct this on its end — this is just a fallback label.
function guessTimezone(lat: number, lon: number): string {
  // US timezone heuristics based on longitude
  if (lat > 24 && lat < 50) {
    if (lon > -68 && lon < -52) return 'America/Halifax'
    if (lon > -82 && lon < -68) return 'America/New_York'
    if (lon > -92 && lon < -82) return 'America/Chicago'
    if (lon > -115 && lon < -92) return 'America/Denver'
    if (lon > -125 && lon < -115) return 'America/Los_Angeles'
  }
  if (lat > 49 && lat < 84 && lon > -141 && lon < -52) return 'America/Toronto'
  if (lat > 29 && lat < 34 && lon > 34 && lon < 36) return 'Asia/Jerusalem'
  if (lat > 51 && lat < 56 && lon > -2 && lon < 2) return 'Europe/London'
  // Generic fallback — Hebcal will use lat/lon directly anyway
  return 'UTC'
}
