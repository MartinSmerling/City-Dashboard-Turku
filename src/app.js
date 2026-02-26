import { fetchWeather } from "./api/weather.js";
import { initMap } from "./ui/map.js";
import { setupThemeToggle } from "./ui/layout.js";
import { loadAirQuality } from "./ui/air.js";

document.addEventListener("DOMContentLoaded", async () => {
  setupThemeToggle();
  initMap();
  loadAirQuality();

  const weatherHtml = await fetchWeather();
  document.getElementById("weather-content").innerHTML = weatherHtml;
});