# City Dashboard – Turku on web‑sovellus, joka yhdistää Turun kaupunkidataa yhteen selkeään näkymään.
Sovellus näyttää:

- säätiedot
- ilmanlaadun mittaukset
- Turun kahvilat kartalla
- interaktiivisen kartan

## Ominaisuudet
### Sää

Haetaan FMI WFS‑rajapinnasta
Näytetään tuore lämpötiladata
Kevyt ja nopea toteutus

### Ilmanlaatu (moderni kortti)

Data Open‑Meteo Air Quality API:sta
Mittarit: PM2.5, PM10, NO₂, O₃
Kaunis, värikoodattu kortti:

vihreä = hyvä
keltainen = kohtalainen
punainen = huono

Badge‑ikonit (emoji‑pohjaiset)

### Turun kahvilat kartalla

Haetaan Turun alueen kahvilat OpenStreetMap (Overpass API)
Markerit kartalla
Popup avautuu automaattisesti hoverissa → ei klikkailua
Rise‑on‑hover korostaa markerin

### Interaktiivinen kartta

Leaflet → kevyt, kaunis, nopea
Taustakartta: OpenStreetMap
Responsiivinen koko sivun leveydellä


### Teknologiat
Frontend

HTML5
CSS3 (Grid, Flexbox, custom UI, kortit)
JavaScript (ES Modules)

Kartta

Leaflet
OpenStreetMap

Datat

FMI sää (WFS API)
Open‑Meteo ilmanlaatu
OSM Overpass kahvilat

Muut

Hover‑popupit
Badge‑tyyliset ikonit
Animoinnit (CSS keyframes)


📁 Kansiorakenne
/src
  /api
    air.js        → ilmanlaatu API
    poi.js        → kahvilat (Overpass)
    weather.js    → sää
  /ui
    air.js        → ilmanlaatu UI
    map.js        → kartta + kahvila‑markkerit
    layout.js     → teemat
  app.js          → sovelluksen käynnistys

index.html
styles.css
README.md