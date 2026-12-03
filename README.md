# AtlasLab – Länder-Wiki & Flaggen-Quiz

AtlasLab ist eine barrierearm konzipierte, responsive Angular-Web-App,
die geografisches Wissen vermittelt und spielerisches Lernen ermöglicht.

Die Anwendung besteht aus einem Länder-Wiki mit Such- und Filterfunktionen
sowie einem interaktiven Flaggen-Quiz. Sämtliche Daten werden aus
öffentlichen Online-Datenquellen bezogen und vollständig im Frontend
verarbeitet. Ein eigenes Backend ist nicht erforderlich.

## Team und Arbeitsaufteilung

| Teammitglied | Aufgaben |
| --- | --- |
| Katja Riedl | Country-Service, Quiz-Logik, Quiz-Oberfläche, Barrierefreiheitserklärung |
| Annika Proksch | Länder-Wiki, Navigation, globale App-Konfiguration, globales Design, Deployment |
| Gemeinsam | Testing, Barrierefreiheit, Lighthouse-Analyse, Dokumentation |

## Funktionen

### Länder-Wiki

- Übersicht über souveräne Staaten
- Suche nach Ländernamen
- Filterung nach Kontinenten
- Darstellung der Nationalflaggen
- Anzeige detaillierter Länderinformationen
- Behandlung von Lade-, Fehler- und Leerzuständen

### Flaggen-Quiz

- Zehn zufällig ausgewählte Länder pro Spielrunde
- Vier unterschiedliche Antwortmöglichkeiten pro Frage
- Zufällige Position der richtigen Antwort
- Überprüfung der ausgewählten Antwort
- Visuelles und textliches Feedback
- Punktevergabe und Streak-System
- Fragenzähler und Fortschrittsanzeige
- Keine wiederholten Fragen innerhalb einer Spielrunde
- Ergebnisübersicht
- Neustart des Quiz

## Tech-Stack

| Technologie | Verwendung |
| --- | --- |
| Angular (Standalone) | Frontend-Framework |
| TypeScript | Anwendungs- und Spiellogik |
| HTML | Semantische Seitenstruktur |
| CSS | Design und responsives Layout |
| Angular Signals | Zustandsverwaltung |
| RxJS | Asynchroner Datenabruf und Caching |
| Angular Router | Navigation |
| Docker | Entwicklungsumgebung |
| Nginx | Auslieferung des Produktions-Builds |
| Git / Forgejo | Versionsverwaltung |
| Cloudflare Pages | Geplantes Hosting |

## Datenquellen

- [mledoze/countries](https://github.com/mledoze/countries)
- [jsDelivr](https://www.jsdelivr.com/)
- [FlagCDN](https://flagcdn.com/)

Als Datenquelle wird der öffentliche Open-Source-Datensatz
`mledoze/countries` verwendet, welcher über das Content Delivery
Network jsDelivr im JSON-Format abgerufen wird.

Aufgrund der Anfragebeschränkungen und der erforderlichen
Authentifizierung der REST Countries API wurde bewusst diese
Alternative gewählt.

Die Nationalflaggen werden über FlagCDN eingebunden.

Der zentrale Country-Service übernimmt den Datenabruf, die Filterung
auf unabhängige Staaten sowie die Bereitstellung der Ländernamen
und Flaggen-URLs.

Durch RxJS `shareReplay(1)` werden bereits geladene Länderdaten
wiederverwendet und unnötige HTTP-Anfragen vermieden.

Die Verarbeitung der Daten sowie die gesamte Such-, Filter- und
Quiz-Logik erfolgen vollständig im Frontend.

## Projektstruktur

```text
AtlasLab/
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── app/
│   │   │   ├── components/
│   │   │   │   ├── accessibility/
│   │   │   │   ├── navbar/
│   │   │   │   ├── quiz/
│   │   │   │   └── wiki/
│   │   │   ├── models/
│   │   │   ├── services/
│   │   │   │   ├── country.service.ts
│   │   │   │   └── quiz.service.ts
│   │   │   ├── app.config.ts
│   │   │   ├── app.routes.ts
│   │   │   ├── app.ts
│   │   │   ├── app.html
│   │   │   └── app.css
│   │   ├── index.html
│   │   ├── main.ts
│   │   └── styles.css
│   ├── Dockerfile
│   ├── nginx.conf
│   └── package.json
├── docker-compose.yml
└── README.md
```

## Architektur

AtlasLab verwendet Standalone Angular und trennt die
Anwendungslogik von der Darstellung.

### Country-Service

Der Country-Service ist für die zentrale Verwaltung der
Länderdaten verantwortlich.

- Abrufen der Länderdaten
- Zwischenspeichern der geladenen Daten
- Filterung auf unabhängige Staaten
- Suche nach eindeutigen Ländercodes
- Bereitstellung deutscher Ländernamen
- Generierung von Flaggen-URLs

### Quiz-Service

Der Quiz-Service enthält die gesamte Spiellogik.

- Zufällige Fragengenerierung
- Generierung der Antwortmöglichkeiten
- Antwortüberprüfung
- Verwaltung des Spielzustands
- Berechnung von Punkten und Streaks
- Vermeidung wiederholter Fragen
- Verwaltung des Fragenfortschritts
- Beenden und Zurücksetzen des Quiz

Die Zustände werden mithilfe von Angular Signals verwaltet,
wodurch Änderungen automatisch in der Benutzeroberfläche
dargestellt werden.

## Installation und Ausführung

### Voraussetzungen

- Git
- Docker
- Docker Compose

### Entwicklungsumgebung starten

Im Hauptverzeichnis des Projekts:

```bash
docker compose up --build
```

Die Anwendung ist anschließend unter folgender Adresse erreichbar:

http://localhost:4200

Durch Hot-Reload werden Änderungen am Quellcode automatisch
übernommen. Ein erneuter Docker-Build ist bei Änderungen an
TypeScript-, HTML- oder CSS-Dateien nicht notwendig.

### Entwicklungsumgebung stoppen

```bash
docker compose down
```

## Barrierefreiheit

Die Anwendung wird mit dem Ziel entwickelt, die Anforderungen
der WCAG 2.2 auf Konformitätsstufe AA zu erfüllen.

Dabei werden insbesondere folgende Aspekte berücksichtigt:

- Vollständige Tastaturbedienbarkeit
- Sichtbare Fokusindikatoren
- Ausreichende Farbkontraste
- Semantische HTML-Struktur
- Verständliche Fehlermeldungen
- ARIA-Live-Regionen für dynamische Inhalte
- Informationen unabhängig von Farben
- Alternativtexte für Bilder
- Ausreichend große Bedienelemente
- Responsives Layout
- Nutzbarkeit bei 200 % Zoom
- Berücksichtigung reduzierter Bewegung
- Alternative zum rein visuellen Flaggen-Quiz
- Barrierefreiheitserklärung

## Testing und Lighthouse

Zur Überprüfung der Funktionalität, Benutzerfreundlichkeit
und Barrierefreiheit werden folgende Methoden eingesetzt:

- Chrome DevTools
- Lighthouse
- axe DevTools
- Manuelle Funktionstests
- Tastaturtests
- Responsive-Design-Tests
- Tests bei 200 % Zoom

Die Lighthouse-Analyse erfolgt vor und nach den Optimierungen
jeweils für Desktop und Mobilgeräte.

### Lighthouse-Ergebnisse

| Kategorie | Desktop vorher | Desktop nachher | Mobile vorher | Mobile nachher |
| --- | --- | --- | --- | --- |
| Performance | – | – | – | – |
| Accessibility | – | – | – | – |
| Best Practices | – | – | – | – |
| SEO | – | – | – | – |

Ziel ist ein Accessibility-Score von mindestens 90 Punkten.
