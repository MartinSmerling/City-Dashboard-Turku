import { fetchAirQuality } from "../api/air.js";

export async function loadAirQuality() {
  const box = document.getElementById("air-content");
  box.innerHTML = "<div class='aq-loading'>Ladataan ilmanlaatua...</div>";

  const result = await fetchAirQuality();

  if (result?.error) {
    box.innerHTML = `<div class="aq-error">Virhe ilmanlaadussa</div>`;
    return;
  }

  if (result?.empty) {
    box.innerHTML = "<div class='aq-empty'>Ei mittauksia saatavilla.</div>";
    return;
  }

  const rows = result.measurements.map((m) => {
    const level = getAQLevel(m.parameter, m.value); 
    return `
      <div class="aq-row ${level}">
        <div class="aq-icon">${getIcon(m.parameter)}</div>
        <div class="aq-info">
          <strong>${m.parameter}</strong>
          <span>${m.value} ${m.unit}</span>
        </div>
      </div>
    `;
  });

  box.innerHTML = rows.join("");
}


function getAQLevel(param, value) {
  switch (param) {
    case "PM2.5":
      if (value <= 10) return "good";
      if (value <= 20) return "moderate";
      return "bad";

    case "PM10":
      if (value <= 20) return "good";
      if (value <= 35) return "moderate";
      return "bad";

    case "NO₂":
      if (value <= 40) return "good";
      if (value <= 100) return "moderate";
      return "bad";

    case "O₃":
      if (value <= 60) return "good";
      if (value <= 100) return "moderate";
      return "bad";

    default:
      return "good";
  }
}


function getIcon(param) {
  switch (param) {
    case "PM2.5": return "🌫️";
    case "PM10":  return "🌁";
    case "NO₂":   return "🏭";
    case "O₃":    return "🟦";
    default:      return "💨";
  }
}