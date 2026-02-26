// src/api/weather.js
export async function fetchWeather() {
  try {
    const url =
      "https://opendata.fmi.fi/wfs?service=WFS&version=2.0.0" +
      "&request=getFeature&storedquery_id=fmi::observations::weather::simple" +
      "&place=Turku";

    const response = await fetch(url);
    if (!response.ok) throw new Error("FMI API error");

    const text = await response.text();

    // Etsi nimenomaan t2m-parametri
    const match = text.match(
      /<BsWfs:ParameterName>t2m<\/BsWfs:ParameterName>\s*<BsWfs:ParameterValue>(.*?)<\/BsWfs:ParameterValue>/
    );

    const temperature = match ? match[1] : "Ei dataa";
    return `<strong>Lämpötila:</strong> ${temperature}°C`;
  } catch (error) {
    console.error(error);
    return "Virhe ladattaessa säätä.";
  }
}