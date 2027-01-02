# Ingo unterwegs

Point-and-Click-Adventure für Browser und Handy. Hauptsprache Deutsch, umschaltbar auf Englisch. Reines HTML, CSS und JavaScript, ohne Build-Schritt. Bedienung und Technik stammen aus „Getting through the life of“.

## Demo und Spielversion

| Zweig | Bedeutung |
|---|---|
| `demo` | Demoversion. Hier landen alle Änderungen zuerst. |
| `main` | Spielversion. Wird nur aktualisiert, wenn Christopher „live schalten“ sagt. |

Live schalten heißt: `demo` in `main` übernehmen. GitHub Pages liefert `main` aus. Die Versionsnummer steht in `start.js` (`NUMMER`).

## Aufbau

- `steintor.js`: Welt 1 „Steintor“, Anmeldung aller zehn Kapitel, dazu Räume, Rätsel, Dialoge und Tipps für Kapitel 1 bis 5
- `steintor2.js`: dasselbe für Kapitel 6 bis 10
- `steintorbild.js`: Schauplätze, Nebenfiguren und Gegenstände dieser Welt
- `geschichte.js`: Gerüst für alle Welten (`WELT`, `LEVEL`), Helfer und Standardantworten
- `figuren.js`: Ingo und Susi, Kleidung (`KLEID`) und Gegenstände (`DINGE`)
- `zeichnung.js`: Zeichnung der Köpfe und Körper
- `kulissen.js`: Zeichenwerkzeuge für Schauplätze
- `vatertag.js` und `vatertag2.js`: Welt 2 „Vatertag“, Kapitel 1 bis 5 und 6 bis 10, dazu die weiße Kleidung
- `vatertagbild.js`: Schauplätze, Figuren und Gegenstände von „Vatertag“
- `sprache.js`, `sprache-steintor.js` und `sprache-vatertag.js`: englische Fassung (Oberfläche, Welt 1, Welt 2), der deutsche Satz ist der Schlüssel
- `engine.js`: Bedienung, Kamera, Speichern, Ton, Vollbild

Susi ist ein Mann, „Susi“ ist sein Spitzname. In Texten immer „er“.

## Neues Level

1. In `steintor.js` unter `kapitel` ein `LEVEL('Titel','raum','ingo',[Inventar],x,y,Blickrichtung,{Merker})` ergänzen. `duo:1` lässt die zweite Figur mitlaufen, der Merker `mit:['susi','jens']` beliebig viele. `ende:[Titel,Text]` bei `WELT` ist der Abspann.
2. Den Raum unter `raeume` anlegen, seine Zeichnung in `steintorbild.js` unter `KULISSE` und `DEKO`.
3. Unter `TIPPS[n]` Ziel und Lösung für Kapitel `n` eintragen.
4. Mit `ch(2)` ins nächste Kapitel wechseln, nach dem letzten `Spiel.abspann()` aufrufen.
5. Englische Sätze in `sprache-steintor.js` ergänzen. Der Test meldet fehlende.

Eine neue Welt ist eine weitere Datei mit `WELT({...})`, in `index.html` hinter der letzten Welt eingebunden.

Felder einer Figur: `h` Größe, `dick` Breite, `muskel` Armumfang, `bein` Beinumfang, `haut`, `haar`, `frisur` oder `kopf`, `vollbart`/`kante`/`bart`, `auge`, `oben`, `unten`, `schuh`, `tshirt`, `jacke`, `brille`, `extra` (Zeichnung auf der Kleidung).

## Lokal starten und testen

```
npx http-server -p 8123
node tests/durchspielen.cjs desktop de  # oder: hoch | quer, de | en, optional Kapitelnummer oder Bereich wie 11-20 (Kapitel zählen über alle Welten)
node tests/pruefen.cjs desktop de
```

Die Tests brauchen `playwright`. `durchspielen.cjs` löst alle Kapitel mit echten Klicks, `pruefen.cjs` probiert jeden Hotspot jeder Startszene mit jedem Verb.
