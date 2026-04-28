# BikeDecisions

Entscheidungshilfe für Bikes, Spots und Fahrt-Sessions. Läuft komplett im Browser — keine Serverkosten, keine Accounts.

## How to use

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # Produktions-Build
```

### Workflow

1. **Bikes** anlegen: Marke, Modell, Typ, Baujahr
2. **Spots** anlegen: Ort, Untergrund, Schwierigkeit
3. **Sessions** erfassen: Bike + Spot verknüpfen, Dauer, Distanz, 4 Ratings (1–5)
4. **Vergleich**: Durchschnitt aller Ratings pro Bike auf einen Blick
5. **Backup**: JSON-Export/Import über den Dashboard-Header

### Dark/Light Mode

Folgt dem System-Theme beim ersten Start. Toggle in der Sidebar (Desktop) oder im Mobile-Header.

### Unterwegs (Martina & Mario)

Die App ist für iPad und iPhone optimiert — Mobile-Sidebar klappt über das Hamburger-Menü aus. Daten werden lokal im Browser gespeichert; mit dem Backup-Export auf andere Geräte übertragen.

---

## Datenmodell

### Bike
| Feld | Typ | Beschreibung |
|------|-----|--------------|
| id | string | UUID |
| createdAt | string | ISO 8601 |
| name | string | Kurzname (z.B. "Trail-Rakete") |
| brand | string | Marke |
| model | string | Modell |
| year | number | Baujahr |
| type | MTB \| Road \| Gravel \| E-Bike \| Other | Kategorie |
| notes | string | Freitext |

### Spot
| Feld | Typ | Beschreibung |
|------|-----|--------------|
| id | string | UUID |
| createdAt | string | ISO 8601 |
| name | string | Spot-Name |
| location | string | Ort/Region |
| difficulty | Easy \| Medium \| Hard \| Expert | Schwierigkeit |
| surface | Asphalt \| Gravel \| Trail \| Mixed | Untergrund |
| notes | string | Freitext |

### Session
| Feld | Typ | Beschreibung |
|------|-----|--------------|
| id | string | UUID |
| createdAt | string | ISO 8601 |
| date | string | Fahrdatum (YYYY-MM-DD) |
| bikeId | string | FK → Bike |
| spotId | string | FK → Spot |
| durationMin | number | Dauer in Minuten |
| distanceKm | number | Distanz in km |
| ratingFun | 1–5 | Spaßfaktor |
| ratingCondition | 1–5 | Bike-Zustand subjektiv |
| ratingComfort | 1–5 | Komfort/Ergonomie |
| ratingOverall | 1–5 | Gesamteindruck |
| notes | string | Freitext |

### Backup-Format
```json
{
  "bikes": [...],
  "spots": [...],
  "sessions": [...],
  "trips": [...],
  "exportedAt": "2026-04-28T..."
}
```

---

## Roadmap

- [ ] **Trips** — mehrtägige Touren mit mehreren Sessions und Stages
- [ ] **Fotos** — Bild-Anhänge pro Session (Base64 in localStorage)
- [ ] **Karte** — Spot-Pins auf einer Leaflet-Karte
- [ ] **CSV-Export** — Sessions als Tabelle exportieren
- [ ] **PWA** — Offline-fähig, installierbar als App
- [ ] **iCloud-Sync** — Daten über CloudKit teilen (iOS-only)
