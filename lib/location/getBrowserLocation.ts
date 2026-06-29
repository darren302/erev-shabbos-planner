export type RawCoords = {
  latitude: number
  longitude: number
  accuracy?: number
}

export async function getBrowserLocation(): Promise<RawCoords> {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !navigator.geolocation) {
      reject(new Error('Geolocation is not supported by this browser.'))
      return
    }
    navigator.geolocation.getCurrentPosition(
      pos => resolve({
        latitude: pos.coords.latitude,
        longitude: pos.coords.longitude,
        accuracy: pos.coords.accuracy,
      }),
      err => reject(err),
      {
        enableHighAccuracy: false,
        timeout: 10_000,
        maximumAge: 1000 * 60 * 60 * 24,
      }
    )
  })
}
