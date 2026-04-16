// lib/places.js
// Fetches nearby emergency services using Google Places API

const GOOGLE_API_KEY = process.env.GOOGLE_PLACES_API_KEY;
const BASE_URL = "https://maps.googleapis.com/maps/api/place";

const SERVICE_TYPES = {
  hospital: {
    keyword: "hospital trauma centre emergency",
    type: "hospital",
    emoji: "🏥",
    label: "Hospital / Trauma Centre",
  },
  police: {
    keyword: "police station",
    type: "police",
    emoji: "👮",
    label: "Police Station",
  },
  ambulance: {
    keyword: "ambulance service",
    type: "health",
    emoji: "🚑",
    label: "Ambulance Service",
  },
  towing: {
    keyword: "towing service vehicle rescue",
    type: "car_repair",
    emoji: "🚗",
    label: "Towing / Vehicle Rescue",
  },
  puncture: {
    keyword: "tyre puncture shop",
    type: "car_repair",
    emoji: "🔧",
    label: "Puncture / Tyre Shop",
  },
  petrol: {
    keyword: "petrol pump fuel station",
    type: "gas_station",
    emoji: "⛽",
    label: "Petrol / Fuel Station",
  },
};

/**
 * Fetch nearby places for a given service type
 */
async function fetchNearbyPlaces(lat, lng, serviceKey, radiusMeters = 5000) {
  const service = SERVICE_TYPES[serviceKey];
  if (!service) return [];

  const url =
    `${BASE_URL}/nearbysearch/json?` +
    `location=${lat},${lng}` +
    `&radius=${radiusMeters}` +
    `&keyword=${encodeURIComponent(service.keyword)}` +
    `&key=${GOOGLE_API_KEY}`;

  try {
    const res = await fetch(url);
    const data = await res.json();

    if (data.status !== "OK" && data.status !== "ZERO_RESULTS") {
      console.error("Places API error:", data.status, data.error_message);
      return [];
    }

    return (data.results || []).slice(0, 3).map((place) => ({
      name: place.name,
      address: place.vicinity,
      rating: place.rating || null,
      open: place.opening_hours?.open_now ?? null,
      placeId: place.place_id,
      lat: place.geometry.location.lat,
      lng: place.geometry.location.lng,
      distance: getDistanceKm(lat, lng, place.geometry.location.lat, place.geometry.location.lng),
      mapsLink: `https://www.google.com/maps/place/?q=place_id:${place.place_id}`,
      emoji: service.emoji,
      label: service.label,
    }));
  } catch (err) {
    console.error("fetchNearbyPlaces error:", err);
    return [];
  }
}

/**
 * Get all emergency services near a location
 */
export async function getAllEmergencyServices(lat, lng) {
  const [hospitals, police, towing, puncture] = await Promise.all([
    fetchNearbyPlaces(lat, lng, "hospital"),
    fetchNearbyPlaces(lat, lng, "police"),
    fetchNearbyPlaces(lat, lng, "towing"),
    fetchNearbyPlaces(lat, lng, "puncture"),
  ]);

  return { hospitals, police, towing, puncture };
}

/**
 * Get only critical emergency services (hospital + police)
 */
export async function getCriticalServices(lat, lng) {
  const [hospitals, police] = await Promise.all([
    fetchNearbyPlaces(lat, lng, "hospital"),
    fetchNearbyPlaces(lat, lng, "police"),
  ]);
  return { hospitals, police };
}

/**
 * Get vehicle-related services (towing + puncture + petrol)
 */
export async function getVehicleServices(lat, lng) {
  const [towing, puncture, petrol] = await Promise.all([
    fetchNearbyPlaces(lat, lng, "towing"),
    fetchNearbyPlaces(lat, lng, "puncture"),
    fetchNearbyPlaces(lat, lng, "petrol"),
  ]);
  return { towing, puncture, petrol };
}

/**
 * Haversine formula to compute distance in km
 */
function getDistanceKm(lat1, lng1, lat2, lng2) {
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return +(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))).toFixed(1);
}

function toRad(deg) {
  return (deg * Math.PI) / 180;
}

/**
 * Format services into a WhatsApp-friendly message
 */
export function formatServicesMessage(services, type = "all") {
  let msg = "";

  const formatList = (items, title) => {
    if (!items || items.length === 0) return "";
    let section = `*${title}*\n`;
    items.forEach((p, i) => {
      section += `${i + 1}. *${p.name}*\n`;
      section += `   📍 ${p.address}\n`;
      section += `   📏 ${p.distance} km away\n`;
      if (p.rating) section += `   ⭐ ${p.rating}/5\n`;
      section += `   🔗 ${p.mapsLink}\n\n`;
    });
    return section;
  };

  if (type === "all" || type === "emergency") {
    msg += formatList(services.hospitals, "🏥 Nearest Hospitals / Trauma Centres");
    msg += formatList(services.police, "👮 Nearest Police Stations");
  }
  if (type === "all" || type === "vehicle") {
    msg += formatList(services.towing, "🚗 Towing / Vehicle Rescue");
    msg += formatList(services.puncture, "🔧 Puncture / Tyre Shops");
  }
  if (services.petrol) {
    msg += formatList(services.petrol, "⛽ Petrol / Fuel Stations");
  }

  return msg.trim();
}
