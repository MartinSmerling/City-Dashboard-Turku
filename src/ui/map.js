import { fetchCafes } from "../api/poi.js";

let map;

export function initMap() {
  map = L.map("map").setView([60.4518, 22.2666], 13);

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: "© OpenStreetMap",
  }).addTo(map);

  addCafesToMap();
}

export async function addCafesToMap() {
  try {
    const cafes = await fetchCafes();

    cafes.forEach((cafe) => {
      const lat = cafe.lat;
      const lon = cafe.lon;
      const name = cafe.tags?.name || "Kahvila";

      L.marker([lat, lon])
        .addTo(map)
        .bindPopup(`<strong>${name}</strong>`);
    });
  } catch (e) {
    console.error("Kahviloiden lataus epäonnistui:", e);
  }
}