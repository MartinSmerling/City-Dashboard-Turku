const TURKU_LAT = 60.4518;
const TURKU_LON = 22.2666;

export async function fetchAirQuality() {
  const params = new URLSearchParams({
    latitude: TURKU_LAT.toString(),
    longitude: TURKU_LON.toString(),
    hourly: [
      "pm10",
      "pm2_5",
      "nitrogen_dioxide",
      "ozone"
    ].join(","),
    timezone: "Europe/Helsinki"
  });

  const url = `https://air-quality-api.open-meteo.com/v1/air-quality?${params.toString()}`;

  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`Air API error: ${res.status}`);

    const json = await res.json();
    const h = json.hourly;

    if (!h || !h.time || h.time.length === 0) {
      return { measurements: [], empty: true };
    }

    const last = h.time.length - 1;

    const rows = [];
    if (h.pm2_5 && h.pm2_5[last] != null) {
      rows.push({ parameter: "PM2.5", value: h.pm2_5[last], unit: "µg/m³", time: h.time[last] });
    }
    if (h.pm10 && h.pm10[last] != null) {
      rows.push({ parameter: "PM10", value: h.pm10[last], unit: "µg/m³", time: h.time[last] });
    }
    if (h.nitrogen_dioxide && h.nitrogen_dioxide[last] != null) {
      rows.push({ parameter: "NO₂", value: h.nitrogen_dioxide[last], unit: "µg/m³", time: h.time[last] });
    }
    if (h.ozone && h.ozone[last] != null) {
      rows.push({ parameter: "O₃", value: h.ozone[last], unit: "µg/m³", time: h.time[last] });
    }

    return { measurements: rows, empty: rows.length === 0 };
  } catch (err) {
    console.error(err);
    return { error: true, message: err.message || "Tuntematon virhe" };
  }
}