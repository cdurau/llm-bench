# CHANGES-no-jev.md — Dokumentierte Abweichungen für den No-Jev-Lauf

Basis: `habit_tracker_prompt.md` (llm-bench Habit-Tracker, byte-identisch zwischen
64-GB-Klon und GitHub main für den Promptteil oberhalb des Trenners; md5 der
GitHub-main-Fassung: 1c8db0c140b5c3de08d781cf4f215b09).

`paste-no-jev.md` = Promptteil oberhalb des `---`, mit genau drei Entfernungen
(vorgesehen durch llm-bench tests/habit-tracker/README.md, „Einen Test durchführen", Punkt 3):

1. Der komplette Abschnitt `## Arbeitsweise mit Jev` (Prompt-Zeilen 37–52).
2. Schritt 6 im Abschnitt `## Ablauf`: „Feature-Checkliste mit Jev durchgehen" →
   „Feature-Checkliste durchgehen" (Zeile 60).
3. Der Jev-Teil des abschließenden Satzes: `..., wie oft du Jev genutzt hast` entfernt (Zeile 62).

Alle übrigen Zeichen des Promptteils sind unverändert. Die Bewertungsrubrik
(unterhalb des Trenners) bleibt unangetastet und wird dem Modell nicht gezeigt.
