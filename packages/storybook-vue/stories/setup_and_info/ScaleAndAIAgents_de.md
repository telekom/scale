# Scale und KI-Agenten

KI-Coding-Agenten (zum Beispiel Claude Code, GitHub Copilot, Cursor oder Codex) können UIs mit Scale bauen. Damit der Agent die richtige Komponente und API verwendet, braucht er die Scale-Dokumentation. `@telekom/scale-components` enthält sie als [Agent Skill](https://agentskills.io/specification).

## Inhalt des Pakets

| Datei                           | Inhalt                                                                                                                                                                                                                           |
| ------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `dist/skills/scale-components/` | Agent Skill: Regeln, Design-Regeln, Komponentenauswahl, Muster (Formular, Dialog, Feedback, Seitenrahmen), Framework-Setup, Komponenten-Index, eine Seite pro Komponente (Einsatz, API), Design-Guidelines, Design-Tokens, Icons |
| `dist/custom-elements.json`     | [Custom Elements Manifest](https://github.com/webcomponents/custom-elements-manifest) aller Komponenten                                                                                                                          |
| `dist/scale-components.json`    | Stencil-Docs-JSON aller Komponenten                                                                                                                                                                                              |

Der Skill wird beim Build aus dem Quellcode der Komponenten und dieser Dokumentation erzeugt. Er passt immer zur installierten Version.

## Skill installieren

Nach `npm install @telekom/scale-components` führe in deinem Projekt aus:

```bash
npx skills add ./node_modules/@telekom/scale-components/dist/skills/scale-components
```

Der Befehl fragt, welche Agenten du nutzt, und kopiert den Skill in deren Skill-Ordner in deinem Projekt (zum Beispiel `.claude/skills/` für Claude Code). Die Kopie aktualisiert sich nicht selbst. Führe den Befehl nach einem Scale-Update erneut aus.

Ohne npm (zum Beispiel mit dem CDN): Lade `telekom-scale-components-skill-<version>.zip` aus dem [GitHub-Release](https://github.com/telekom/scale/releases) deiner Scale-Version herunter. Die ZIP-Datei enthält den Ordner `scale-components/`. Entpacke sie in den Skill-Ordner deines Agenten, zum Beispiel in `.claude/skills/`. Verwende die ZIP-Datei der Version, die deine App lädt. Ältere Releases haben diese ZIP-Datei nicht. Nutze für sie das npm-Paket.

Der Skill lädt nur, was die Aufgabe braucht: zuerst die Regeln und den Komponenten-Index, dann die Framework-Anleitung und die Seiten der Komponenten, die der Agent verwendet.

## Regeln für deine Agenten-Anweisungen

Agenten ohne Skill-Unterstützung können die Dateien direkt lesen. Füge diesen Block in deine `AGENTS.md`, `CLAUDE.md`, `.github/copilot-instructions.md` oder Cursor-Regeln ein:

```markdown
## UI: Telekom Scale

- Use @telekom/scale-components (scale-\* tags) for all UI elements that Scale has.
- Before you use a component, read
  node_modules/@telekom/scale-components/dist/skills/scale-components/SKILL.md
  and the page of the component in references/components/<tag>.md.
- Use only documented properties, slots and events. Events are kebab-case: scale-change.
- Give each form control a label. Icon-only buttons need icon-only and inner-aria-label.
- Do not add deprecated or work-in-progress tags (marked in the index of SKILL.md).
- Use max. one primary scale-button per view. Show a field error with invalid and helper-text.
- Style only with component properties, CSS custom properties, ::part() and
  --telekom-\* design tokens.
```

## Neutrales Paket

Der Skill ist noch nicht in `@telekom/scale-components-neutral` enthalten.
