# LLM-Bench Aufgabe: Habit- & Stimmungs-Tracker (PWA)

## Aufgabe

Baue eine kleine, schöne, offlinefähige PWA namens **„Rhythm“**: ein Habit- und Stimmungs-Tracker. Arbeite selbstständig im Projektordner, bis alles läuft. Am Ende muss `npm run build` ohne Fehler durchlaufen und `npm run preview` die App zeigen.

## Fester Stack (nicht diskutieren, nicht ersetzen)

- Vite + React + TypeScript (Template `react-ts`)
- `vite-plugin-pwa` (Manifest + Service Worker, Icons 192/512, installierbar). Nutze für die PWA-Konfiguration den installierten Skill `vite-pwa-patterns` und halte dich an seine Muster.
- Tailwind CSS v4
- IndexedDB über `idb` (kein Backend, alles lokal)
- Recharts für das Wochen-Chart

## Features

1. **Heute-Screen:** Liste der Habits, per Tap abhaken, mit sanfter Animation. Oben Datum und Fortschritt („3 von 5“).
2. **Habits verwalten:** anlegen, umbenennen, löschen, Emoji und Farbe wählen.
3. **Streaks:** aktuelle und längste Serie pro Habit, sichtbar am Habit.
4. **Stimmung:** einmal pro Tag Stimmung von 1 bis 5 auswählen (mit Emojis), optional Kurznotiz.
5. **Woche-Screen:** Chart der letzten 7 Tage (erledigte Habits pro Tag und Stimmungsverlauf).
6. **Dark Mode:** folgt dem System, manuell umschaltbar, Auswahl wird gespeichert.
7. **Offline:** nach dem ersten Laden komplett offline nutzbar, Daten bleiben erhalten.
8. **Leerzustände:** sinnvoll gestaltet (keine Habits, keine Daten).

## Design-Vorgaben

- Nutze den installierten Design-Skill (`minimalist-ui`) und halte dich an ihn.
- Gefühl: ruhig, modern, hochwertig. Referenzen im Kopf: Things, Streaks, Apple Health. Kein Bootstrap-Look, keine Standard-Blau-Buttons, keine grellen Verläufe.
- Mobile first (Ziel: 375 px Breite), auf Desktop zentrierte schmale Spalte.
- Große, klare Typografie mit deutlicher Hierarchie, viel Weißraum.
- Weiche Karten (große Radien, sehr dezente Schatten), Bottom-Navigation mit 3 Tabs (Heute, Woche, Einstellungen).
- Eine zurückhaltende Akzentfarbe plus pro Habit eine eigene Farbe. Kontrast nach WCAG AA.
- Touch-Ziele mindestens 44 px, sichtbare Fokuszustände, `prefers-reduced-motion` respektieren.
- Alle Texte auf Deutsch.

## Ablauf

1. Projekt aufsetzen, Stack installieren, PWA konfigurieren.
2. Datenschicht (idb) und Streak-Logik.
3. Heute-Screen und Habit-Verwaltung.
4. Stimmung und Woche-Screen mit Chart.
5. Dark Mode, Leerzustände, Feinschliff.
6. `npm run build` und `npm run preview`, Feature-Checkliste durchgehen, Reste beheben.

Beende mit einer kurzen Zusammenfassung: was funktioniert und was fehlt.

## Autonome Ausführung

- Arbeite eigenständig im zugewiesenen Projektordner. Lies zunächst die vorhandene AGENTS.md und die genannten Skills.
- Nutze deine verfügbaren Tools aktiv zur Implementierung und Verifikation.
- Frage nicht nach Zwischenbestätigungen. Triff notwendige technische Detailentscheidungen selbstständig innerhalb der vorgegebenen Anforderungen.
- Implementiere die Anwendung vollständig und verwende keine Platzhalter für geforderte Funktionen.
- Arbeite zielgerichtet und vermeide unnötig lange Planungs- und Analysephasen.
- Verwende ausschließlich den vorgegebenen Stack. Installiere keine unnötigen Abhängigkeiten.
- Behebe auftretende Fehler selbstständig und wiederhole fehlgeschlagene Prüfungen.
- Beende die Aufgabe nicht vorzeitig, nur weil der Build erfolgreich war.

## Abschließende Qualitätskontrolle

Prüfe vor der Veröffentlichung:

- Erfolgreicher TypeScript- und Production-Build.
- Keine JavaScript-Laufzeitfehler.
- Habits anlegen, bearbeiten, abhaken und löschen.
- Änderungen sind unmittelbar sichtbar, ohne die Seite neu laden zu müssen.
- Daten bleiben nach einem Reload erhalten.
- Streaks und Wochenstatistiken werden korrekt berechnet.
- Dark und Light Mode funktionieren.
- Mobile Darstellung bei 375 px ohne horizontales Scrollen oder abgeschnittene Inhalte.
- PWA-Manifest, Icons und Service Worker sind vorhanden.
- Offline-Nutzung nach dem ersten erfolgreichen Laden.

Nutze nach Möglichkeit deine Browser-Tools, um die Anwendung tatsächlich zu testen. Kennzeichne nicht durchführbare Prüfungen ausdrücklich als ungeprüft.

## Veröffentlichung

1. Führe `npm run build` erfolgreich aus.
2. Prüfe die gebaute Anwendung über `npm run preview`.
3. Veröffentliche die fertige Anwendung über OpenBots verfügbare Publish-Funktion (`openbot publish`). Prüfe bei Bedarf vorher die Hilfe des Befehls.
4. Überprüfe, ob die veröffentlichte URL erreichbar ist.

Veröffentliche ausschließlich die fertige Anwendung, keine Zugangsdaten, Umgebungsvariablen oder anderen Projektdateien.

## Abschlussbericht

Liefere einen kompakten Abschlussbericht mit:

- Veröffentlichter URL
- Implementierten Features
- Erfolgreichen und fehlgeschlagenen Prüfungen
- Bekannten Fehlern oder Einschränkungen
- Fehlenden Anforderungen

Falls die Veröffentlichung technisch nicht möglich ist, behalte den funktionsfähigen Build und dokumentiere den konkreten Fehler.

Beende anschließend die Aufgabe. Führe keine weiteren, nicht angeforderten Erweiterungen oder Optimierungen durch.

Erstelle das Projekt im Ordner qwen-3.6-uncensored und arbeite ausschließlich darin, lies keine übergeordneten Ordner.