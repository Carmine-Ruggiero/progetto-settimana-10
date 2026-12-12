<img width="1568" height="686" alt="image" src="https://github.com/user-attachments/assets/988cd2e9-3f94-4d39-a3a7-89c1b989c3f7" />





# Meteo App ⛅

Applicazione meteo realizzata con React e Bootstrap, senza Redux. Permette di cercare una città e vedere il meteo attuale, le previsioni dei prossimi giorni, gli orari di alba e tramonto e una breve descrizione della città con una foto.

Progetto della settimana 10 (W10-D5).

## Funzionalità

- Ricerca di una città dalla barra di ricerca (invio per confermare)
- Pulsanti rapidi per Genova, Milano, Roma e Napoli
- Quattro card con vento, probabilità di pioggia, temperatura e umidità, ognuna con la variazione prevista per le prossime ore
- Grafico ad area con la temperatura alla stessa ora nei prossimi giorni
- Pannello laterale con città, paese, ora locale, icona e descrizione del meteo, alba e tramonto (con "tra 2 ore", "6 ore fa")
- **Extra:** riquadro con foto e descrizione della città, preso da Wikipedia
- Messaggio di errore quando la città non viene trovata
- Layout responsive grazie alla griglia di Bootstrap

## Tecnologie

- React con Vite
- Bootstrap e React-Bootstrap
- Recharts per il grafico
- Lucide React per le icone
- OpenWeatherMap API per i dati meteo
- API REST di Wikipedia per descrizione e foto delle città (extra)

## API utilizzate

### OpenWeatherMap

URL base: `https://api.openweathermap.org/data/2.5`

| Endpoint | Cosa restituisce |
|---|---|
| `/weather` | meteo attuale |
| `/forecast` | previsioni per 5 giorni, ogni 3 ore |

Le due chiamate partono in parallelo con `Promise.all`. Serve una chiave API.

### Wikipedia (extra)

Ho aggiunto come **extra** un riquadro con la foto e la descrizione della città cercata:

```js
`https://it.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(city)}`
```

Non serve nessuna chiave.

## Come avviare il progetto

1. Clona il repository ed entra nella cartella:

   ```bash
   git clone <url-del-repository>
   cd progetto-settimana-10
   ```

2. Installa le dipendenze:

   ```bash
   npm install
   ```

3. Crea nella cartella principale (accanto a `package.json`) un file chiamato `.env` con la tua chiave di OpenWeatherMap:

   ```env
   VITE_OWM_KEY=la_tua_chiave
   ```

   La chiave gratuita si ottiene registrandosi su [openweathermap.org](https://openweathermap.org). Il file `.env.example` mostra il formato. Il file `.env` è nel `.gitignore` e non va mai caricato su GitHub.

4. Avvia l'app:

   ```bash
   npm run dev
   ```

   Poi apri l'indirizzo mostrato nel terminale (di solito http://localhost:5173).

> Se modifichi il `.env` mentre il server è acceso, riavvialo: Vite legge il file solo all'avvio.

## Struttura del progetto

```text
progetto-settimana-10/
├── public/
├── src/
│   ├── api/
│   │   ├── cityInfo.js       chiamata a Wikipedia (extra)
│   │   └── weather.js        chiamate a OpenWeatherMap
│   ├── components/
│   │   ├── CityInfo.jsx      foto e descrizione della città (extra)
│   │   ├── Header.jsx        data, ricerca e città rapide
│   │   ├── MainContent.jsx   card statistiche, grafico e info città
│   │   ├── SidePanel.jsx     meteo attuale, alba e tramonto
│   │   ├── StatCard.jsx      singola card (vento, pioggia, ...)
│   │   └── TempChart.jsx     grafico delle temperature
│   ├── utils/
│   │   └── format.js         orari locali, nome del paese, tempo relativo
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .env.example
├── .gitignore
├── .oxlintrc.json
├── index.html
├── package-lock.json
├── package.json
├── README.md
└── vite.config.js
```

L'app è divisa in tre parti principali: `Header`, `MainContent` e `SidePanel`.

## Gestione dello stato

Lo stato dell'applicazione sta tutto in `App.jsx`, con `useState` (`city`, `data`, `loading`, `error`) e un `useEffect` che rifà la chiamata all'API ogni volta che cambia la città.

- I dati scendono ai componenti figli tramite props.
- Le azioni dell'utente risalgono con le funzioni passate come props: `Header` chiama `onSearch`, cioè il `setCity` di `App`.
- Lo stato che serve a un solo componente resta locale: il testo scritto nella barra di ricerca è dentro `Header`, e i dati di Wikipedia sono dentro `CityInfo`.

Per un'app di questa dimensione bastano gli hook di React, e Redux non serve.

## Autore

Carmine
