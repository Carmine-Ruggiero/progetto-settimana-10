const KEY = import.meta.env.VITE_OWM_KEY="5d00a534e06c83697da9336edc5ac1b3"
const BASE = "https://api.openweathermap.org/data/2.5";

async function get(endpoint, city) {
  const url = `${BASE}/${endpoint}?q=${encodeURIComponent(city)}&units=metric&lang=it&appid=${KEY}`;
  const res = await fetch(url);
  if (res.status === 404) throw new Error(`Città non trovata: "${city}"`);
  if (!res.ok) throw new Error("Errore nel caricamento dei dati");
  return res.json();
}

// meteo attuale + previsioni (5 giorni, ogni 3 ore) in parallelo
export async function fetchWeather(city) {
  const [current, forecast] = await Promise.all([
    get("weather", city),
    get("forecast", city),
  ]);
  return { current, forecast };
}
