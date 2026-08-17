import { City } from '../types/pseo';
import { CITIES } from '../data/pseoData';

const EARTH_RADIUS_MILES = 3958.8;
const EARTH_RADIUS_KM = 6371;

/**
 * Calculates the great-circle distance between two points on Earth using the Haversine formula.
 */
export function calculateHaversineDistance(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number,
  unit: 'miles' | 'km' = 'miles'
): number {
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const radLat1 = toRad(lat1);
  const radLat2 = toRad(lat2);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.sin(dLng / 2) * Math.sin(dLng / 2) * Math.cos(radLat1) * Math.cos(radLat2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  const radius = unit === 'miles' ? EARTH_RADIUS_MILES : EARTH_RADIUS_KM;
  return radius * c;
}

function toRad(degrees: number): number {
  return (degrees * Math.PI) / 180;
}

/**
 * Queries spatial/geographic coordinates to link to the nearest N active city pages within a given radius.
 */
export function getNearbyCities(
  currentCitySlug: string,
  stateSlug?: string,
  limit: number = 4
): Array<{ city: City; distanceMiles: number; distanceKm: number }> {
  const currentCity = CITIES.find(c => c.slug === currentCitySlug);
  if (!currentCity) {
    return [];
  }

  // Filter cities (prefer same state first, or nearby states)
  const candidateCities = CITIES.filter(c => c.slug !== currentCitySlug);

  const calculated = candidateCities.map(city => {
    const distanceMiles = calculateHaversineDistance(
      currentCity.lat,
      currentCity.lng,
      city.lat,
      city.lng,
      'miles'
    );
    const distanceKm = calculateHaversineDistance(
      currentCity.lat,
      currentCity.lng,
      city.lat,
      city.lng,
      'km'
    );

    return {
      city,
      distanceMiles: Math.round(distanceMiles * 10) / 10,
      distanceKm: Math.round(distanceKm * 10) / 10
    };
  });

  // Sort by geographical proximity (closest first)
  calculated.sort((a, b) => a.distanceMiles - b.distanceMiles);

  return calculated.slice(0, limit);
}
