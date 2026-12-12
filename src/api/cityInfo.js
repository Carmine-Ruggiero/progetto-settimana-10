export async function fetchCityInfo(city) {
  const url = `https://it.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(city)}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error("Nessuna descrizione trovata");
  const data = await res.json();
  // a volte il nome porta a una pagina "omonimie": la scarto
  if (data.type === "disambiguation") throw new Error("Nessuna descrizione trovata");
  return data;
}
