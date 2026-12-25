# Scale and AI Agents

AI coding agents (for example Claude Code, GitHub Copilot, Cursor or Codex) can build UIs with Scale. To use the correct component and API, the agent needs the Scale documentation. `@telekom/scale-components` contains it as an [Agent Skill](https://agentskills.io/specification).

## What the package contains

| File                            | Content                                                                                                                                                                                                          |
| ------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `dist/skills/scale-components/` | Agent Skill: rules, design rules, component choice, patterns (form, dialog, feedback, page frame), framework setup, component index, one page per component (when to use, API), design guidelines, tokens, icons |
| `dist/custom-elements.json`     | [Custom Elements Manifest](https://github.com/webcomponents/custom-elements-manifest) of all components                                                                                                          |
| `dist/scale-components.json`    | Stencil docs JSON of all components                                                                                                                                                                              |

The skill is generated from the component source and these docs at build time. It always matches the installed version.

## Install the skill

After `npm install @telekom/scale-components`, run in your project:

```bash
npx skills add ./node_modules/@telekom/scale-components/dist/skills/scale-components
```

The command asks which agents you use and copies the skill into their skill folder in your project (for example `.claude/skills/` for Claude Code). The copy does not update itself. Run the command again after you update Scale.

Without npm (for example with the CDN): download `telekom-scale-components-skill-<version>.zip` from the [GitHub release](https://github.com/telekom/scale/releases) of your Scale version. The zip contains the folder `scale-components/`. Unzip it into the skill folder of your agent, for example into `.claude/skills/`. Use the zip of the version that your app loads. Older releases do not have this zip. For them, use the npm package.

The skill loads only what the task needs: the rules and the component index first, then the framework guide and the pages of the components that the agent uses.

## Rules for your agent instructions

Agents that do not support skills can read the files directly. Add this block to your `AGENTS.md`, `CLAUDE.md`, `.github/copilot-instructions.md` or Cursor rules:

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

## Neutral package

The skill is not in `@telekom/scale-components-neutral` yet.
