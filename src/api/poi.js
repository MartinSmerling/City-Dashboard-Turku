// src/api/poi.js
export async function fetchCafes() {
  const query = `
    [out:json];
    node
      ["amenity"="cafe"]
      (60.42,22.20,60.48,22.32);   /* Turku bounding box */
    out;
  `;

  try {
    const res = await fetch("https://overpass-api.de/api/interpreter", {
      method: "POST",
      body: query
    });

    if (!res.ok) throw new Error("Overpass error");

    const json = await res.json();
    return json.elements || [];
  } catch (err) {
    console.error(err);
    return [];
  }
}