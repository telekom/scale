# Agentic development setup for Scale consumers

Date: 2026-12-23
Status: proposal. Phase 1 is implemented (see §7).
Research base: [2026-12-23-agentic-development-support-research.md](./2026-12-23-agentic-development-support-research.md) (what other libraries do, with sources)

## 1. Goal

App teams use AI coding agents (Claude Code, Copilot, Cursor, Codex, Windsurf) to build UIs with Scale.
The agent must:

- select the correct Scale component for the job (design language),
- use the correct API (props, attributes, slots, events, methods),
- integrate it correctly in Angular, React, Vue or plain HTML/JS,
- keep accessibility (WCAG 2.1 AA) and performance,
- not override the Telekom brand look.

The agent gets this information from files that Scale ships. The consumer does not write them.

## 2. Summary

1. Ship an **Agent Skill pack inside the npm package** (`dist/skills/`). This is the main item. Web Awesome does this and is the closest model (web components, framework-agnostic). ([Web Awesome agent skills](https://webawesome.com/docs/ai/agent-skills))
2. **Generate** the component part of the skill at build time from the Stencil docs data. Write the design, accessibility and framework parts by hand. Then the API part can not drift from the release.
3. Add the Stencil output target **`docs-custom-elements-manifest`** (Custom Elements Manifest, CEM). Stencil 4.45.2 in this repo has it. ([Stencil CEM](https://stenciljs.com/docs/docs-custom-elements-manifest))
4. Publish **`llms.txt`, `llms-full.txt` and one `.md` per component** on <https://telekom.github.io/scale/>. Use them for agents that read the web and do not have `node_modules`. ([llmstxt.org](https://llmstxt.org/), [Ant Design llms](https://ant.design/docs/react/llms))
5. Give a **short consumer `AGENTS.md` snippet** (plus Copilot and Cursor variants) in the docs. It points to the skill and lists the hard rules.
6. **MCP server: later.** A small CEM-based MCP server, or the Storybook MCP addon, is an option after steps 1–4.

No library in the research ships a consumer `AGENTS.md` inside its npm package. Skills + llms.txt + CEM is the current best practice.

## 3. What Scale has now

| Source | Location | Use for agents |
|---|---|---|
| Stencil docs-json | `packages/components/dist/scale-components.json` | Full API data. Input for the generator. |
| Custom Elements Manifest | `packages/components/dist/custom-elements.json` (new, phase 1) | Standard API format for tools. |
| VS Code custom data | `packages/components/dist/vscode-data.json` | Editor completion only. |
| Per-component API readme | `packages/components/src/components/*/readme.md` (generated) | Props, events, methods, slots, CSS properties. |
| Design guidelines per component | `packages/storybook-vue/stories/components/*/<name>.md` (EN) and `_de.md` | "When to use", "When not to use", variants. This is the design language. |
| Framework guides | `packages/storybook-vue/stories/setup_and_info/ScaleAnd{Angular,React,Vue}_en.md`, `GettingStartedForDevelopers_en.md` | Setup, events, forms. |
| Foundations | `packages/storybook-vue/stories/guidelines/*_en.md` (tokens, spacing, typography, grid, theming, light and dark mode) | Tokens and theming rules. |
| Accessibility | `packages/storybook-vue/stories/setup_and_info/Accessibility_en.md` | WCAG 2.1 AA statement. Has no rules an agent can apply. |
| Examples | `examples/` (Angular, React, Vue, Nuxt SSR, vanilla, CDN, Vite) | Source for working code samples. |

Gaps:

- No `llms.txt`, no consumer agent rules on the docs site.
- The React guide is out of date. It says custom events can not be bound declaratively. React 19 supports custom element events and properties natively (see §6.2). ([React custom elements](https://react.dev/reference/react-dom/components#custom-html-elements))
- The accessibility page has no actionable rules.
- 34 of 93 components document no CSS custom properties in JSDoc. 140 of 780 props have no description. 562 props start with "(optional)" (the generator removes this prefix).
- `GettingStartedForDevelopers_en.md` shows `import { defineCustomElementScaleButton } from '@telekom/scale-components'`. The package does not export this function. The working import is `defineCustomElement` from `@telekom/scale-components/dist/components/scale-button.js`. Fixed in phase 2 (EN and DE guide). The skill uses the same import.
- Some component JSDoc is wrong or internal (for example `scale-helper-text` says "This is a superset of the default anchor `<a>` element"). Fix this in the JSDoc (phase 2). The generator has no list to hide it.

## 4. Target setup

```
@telekom/scale-components/
├── dist/
│   ├── custom-elements.json              # phase 1: CEM (Stencil output target)
│   ├── scale-components.json             # exists: docs-json
│   ├── vscode-data.json                  # exists
│   ├── llms.txt                          # later: offline copy of the index
│   └── skills/
│       ├── scale-components/             # phase 1: generated + hand-written parts
│       │   ├── SKILL.md
│       │   └── references/
│       │       ├── frameworks/{html,angular,react,vue}.md   # hand-written, load one
│       │       ├── styling.md                  # hand-written: custom props, parts, themes, dark mode
│       │       ├── tokens.md                   # generated from scale-components.css
│       │       ├── icons.md                    # generated
│       │       ├── components/<tag>.md         # generated: when to use, API
│       │       ├── guidelines/<tag>.md         # generated: full design guideline (on demand)
│       │       └── css/<tag>.md                # generated: CSS custom properties (on demand)
│       └── scale-design/                 # later: hand-written design language skill
└── package.json                          # "customElements": "dist/custom-elements.json"
```

Docs site (`https://telekom.github.io/scale/`), later:

```
/llms.txt
/llms-full.txt
/llms/components/scale-button.md
/llms/frameworks/react.md
...
```

### 4.1 Layer 1: machine-readable API (CEM)

In `packages/components/stencil.config.ts`:

```ts
{ type: 'docs-custom-elements-manifest', file: './dist/custom-elements.json' },
```

- `package.json` has `"customElements": "dist/custom-elements.json"`. Tools in the CEM ecosystem read this field. (Convention; not verified against a spec.) `dist/` is already in `files`.
- Stencil takes the data from JSDoc: `@slot`, `@part`, CSS custom properties, events. Stencil does not check that `@slot` matches `render()`. Add a CI check later. ([Stencil CEM](https://stenciljs.com/docs/docs-custom-elements-manifest))
- Audit JSDoc. Many props start with "(optional)" and have short text. The agent reads this text. Write what the prop does and when to use it.

### 4.2 Layer 2: Agent Skills in npm (main item)

Format: [Agent Skills spec](https://agentskills.io/specification). A folder with `SKILL.md` (frontmatter `name`, `description`), and `references/`. The `name` must equal the folder name. Keep `SKILL.md` under 500 lines. The agent loads references only when it needs them.

Consumer install (same as Web Awesome):

```bash
npx skills add ./node_modules/@telekom/scale-components/dist/skills/scale-components
```

The CLI asks for the agents and copies the skill into their skill folders (tested: `-a claude-code` copies it to `.claude/skills/scale-components`). The copy does not update itself. The consumer runs the command again after an upgrade. ([Web Awesome agent skills](https://webawesome.com/docs/ai/agent-skills))

**Context budget.** For one task the agent loads `SKILL.md` (about 8.5 KB), one framework file (about 1.8 KB) and the page of each tag that it uses (2–4 KB, max 9 KB). Phase 1 loaded 16 KB for `SKILL.md`, plus 15 KB for the decision table and the a11y and performance files on every task, and up to 12 KB per page. Content rules:

- Every generated line comes from a source in the repo (docs-json, Storybook guideline, CSS). The generator adds no facts and no boilerplate: no repeated event snippets, no "no guideline" notes, no generic docs link.
- Hand-written text covers only what the sources do not give in a usable form: the rules, the procedure, the framework setup and the styling methods. Each fact was checked against the Storybook docs, the built package or `examples/`.
- Large content that the agent seldom needs is in a separate file that the page links to: the full design guideline and the CSS custom properties.

**`SKILL.md`** has 9 rules, a 4-step procedure (framework file → index → page of each tag used → more only when needed) and the generated index. The index lists the top-level tags with a one-line summary. Child tags are listed as "Parts" of their parent. Deprecated tags are grouped by their replacement.

**Generated reference per component** (`references/components/<tag>.md`), built from docs-json + the Storybook guideline `.md`:

1. Deprecation note with a link to the replacement, the class JSDoc, shadow DOM, the "Accessible AA" mark.
2. "When to use" and "When not to use" from the guideline, and a link to the full guideline.
3. API tables: properties (property / attribute name, type, default), events, methods, slots, CSS parts. Deprecated props are on one line. Props, events and methods whose JSDoc starts with "Internal" or "(do not use)" are not listed.
4. A link to the CSS custom properties file, if the component has any.
5. Deprecated components: all replacement tags from the JSDoc sentence "Use `scale-…`".

The component `usage/*.md` files are not used. They are not checked against the API, and some use props and tags that do not exist (`scale-tag pill`, `scale-link underline="false"`, `<scale-text>` in the table example). Fix or delete them before they go back into the skill.

**Hand-written input** is in `packages/components/agent-skills/`:

- `scale-components/**`: `SKILL.md` template and references.

There is **no hand-written component map**. The generator deduces it from the source:

| Fact | Source |
|---|---|
| Internal (no page) | The class JSDoc starts with `Internal.` |
| Deprecated + replacement | The class JSDoc starts with `Deprecated.`. The replacement is the first `scale-*` tag after the word "use" (for example "Use `scale-notification`."). The build fails if there is no replacement, or if it does not exist or is not public. |
| Design guideline | Each Storybook folder goes to the one tag that matches it best: same name without hyphens, then same words in any order, then the tag words as word starts in order (`tab-nav` → `tab-navigation`). One English `.md` per folder. `scale-radio-button-group` gets `radio-button-group`, not `scale-radio-button`. |
| Index summary | First sentence of the class JSDoc, else of the guideline. The build fails if there is neither. |
| Parent ("Parts" in the index) | No own guideline, and the tag starts with another public tag (`scale-list-item` → `scale-list`), or its summary names a public tag with the same first word (`scale-tab-header` → `scale-tab-nav`). |
| Internal props, events, methods | The JSDoc starts with `Internal` or `(do not use)`. The page does not list them. |
| Tokens | The `--telekom-*` declarations in `dist/scale-components/scale-components.css`. |

Every component class needs a JSDoc whose first sentence says what the component is for. Then the index, status and replacement stay correct without a second file.

**`scale-design`** (later) covers the Telekom design language in more depth: color use, spacing, typography, grid, page patterns. Add a verification script for frontmatter, links and size limits, as Web Awesome does.

### 4.3 Layer 3: llms.txt on the docs site

Structure ([llmstxt.org](https://llmstxt.org/)):

```markdown
# Telekom Scale

> Scale is the Telekom design system. It ships framework-agnostic web components
> (scale-* tags) for Angular, React, Vue and plain HTML.

Install: npm install @telekom/scale-components

## Getting started
- [Setup for developers](https://telekom.github.io/scale/llms/getting-started.md): CSS + loader
- [Angular](https://telekom.github.io/scale/llms/frameworks/angular.md): CUSTOM_ELEMENTS_SCHEMA, value accessors
- [React](...), [Vue](...), [HTML](...)

## Foundations
- [Design tokens](...), [Light and dark mode](...), [Spacing](...), [Typography](...)

## Components
- [scale-button](https://telekom.github.io/scale/llms/components/scale-button.md): actions; not for navigation
- ...
```

- Generate the per-component `.md` files with the same generator as the skill. Then there is one source.
- `llms-full.txt` = all files joined. Mantine, Chakra and Ant Design do this. ([Mantine llms.txt](https://mantine.dev/llms.txt), [Chakra llms.txt](https://www.chakra-ui.com/llms.txt))
- Copy `llms.txt` into `dist/` too, as Web Awesome does. ([Web Awesome llms](https://webawesome.com/docs/ai/llms))

### 4.4 Layer 4: consumer rules snippet

Put a copy-paste block on a new docs page "Scale and AI agents". Keep it short. The details are in the skill.

```markdown
## UI: Telekom Scale
- Use @telekom/scale-components (scale-* tags) for all UI elements that Scale has.
  Do not write custom buttons, inputs, modals or tables.
- Before you use a component, read
  node_modules/@telekom/scale-components/dist/skills/scale-components/SKILL.md
  (or https://telekom.github.io/scale/llms.txt).
- Use only documented props, slots and events. Events are kebab-case: scale-change.
- Every form control needs a visible label (label prop). Icon-only buttons need inner-aria-label.
- Style only with Scale design tokens and documented CSS custom properties.
  Do not override shadow DOM internals. Do not hard-code brand colors.
```

Variants of the same text:

| Tool | File |
|---|---|
| Codex, Copilot, many others | `AGENTS.md` ([agents.md](https://agents.md)) |
| Claude Code | `CLAUDE.md`, or the skill directly |
| GitHub Copilot (path-scoped) | `.github/instructions/scale.instructions.md` with `applyTo: "**/*.{html,ts,tsx,jsx,vue}"` ([GitHub Docs](https://docs.github.com/en/copilot/how-tos/configure-custom-instructions/add-repository-instructions)) |
| Cursor | `.cursor/rules/scale.mdc` (frontmatter not verified) |

Keep a contributor `AGENTS.md` for this repo separate from the consumer content. Porsche, iX and Calcite do the same.

### 4.5 Layer 5: MCP server (later)

- **Storybook MCP** (`@storybook/addon-mcp`) gives tools such as `docs-list`, `docs-show`, `stories-find-by-component`. Its docs tools need a "components manifest". ([Storybook MCP](https://storybook.js.org/docs/ai/reference/mcp-server)) Scale now uses Storybook 8.6. The minimum version for the addon is not stated on that page. Check it before you plan this.
- **Own MCP server** (option): a small stdio server in a new package that reads `custom-elements.json` and the generated `.md` files. Tools: `list_components`, `get_component`, `search_docs`, `get_framework_guide`, `get_tokens`. Nuxt UI is a good model for the tool set. ([Nuxt UI AI](https://ui.nuxt.com/docs/getting-started/ai))
- Do this after layers 1–4. Skills and llms.txt work in all agents without a server.

## 5. Generation pipeline

```
src/components/**/*.tsx (JSDoc)  ──► Stencil build ──► dist/custom-elements.json
                                                  ──► dist/scale-components.json ─┐
storybook-vue/stories/components/*/<name>.md ─────────────────────────────────────┤
dist/scale-components/scale-components.css (token names) ─────────────────────────┤
packages/components/agent-skills/** (hand-written SKILL.md + references) ───────────┤
                                                                                  ▼
                              scripts/generate-agent-skills.js  ──►  dist/skills/**
```

- The generator is a post-build Node script (like `patch-custom-elements-types.js`), not a Stencil `docs-custom` target. It runs at the end of `yarn build`, or alone with `yarn generate:agent-skills`. Dev and watch builds stay fast.
- The Storybook guideline files are in another package. The generator reads them from `../storybook-vue/stories/components/`. If a file is not there, the page has no guideline section.

Checks in the generator (exit code 1 on failure):

- `SKILL.md` frontmatter: `name` = folder name, `description` not empty and ≤ 1024 characters.
- `SKILL.md` ≤ 500 lines.
- All relative links in the skill resolve.
- Each component in the index has a summary.
- Each deprecated component names a replacement that exists and is public.
- No guideline folder matches two tags equally.

Later CI checks:

- Each `@slot` in JSDoc exists in `render()` (Stencil does not check this).
- Framework examples compile. Use the projects in `examples/` as test harness.

## 6. Content rules

The skill in phase 1 contains these rules. Rules marked **[proposal]** need a decision by the Scale maintainers.

### 6.1 Hard rules (top of `SKILL.md`)

1. Use a Scale component when one exists for the job. [proposal]
2. Use only the documented API. [proposal]
3. Do not use deprecated components in new code. [verified: Storybook "deprecated" section; replacement mapping is a proposal]
4. Load the CSS once. It contains fonts and tokens. [verified: GettingStartedForDevelopers_en.md]
5. Register the components once at app start, before the first render. [verified: setup guides]
6. Events have the `scale-` prefix and are kebab-case. camelCase events are removed. [verified: ScaleAndVue_en.md, ScaleAndAngular_en.md]
7. Objects and arrays as DOM properties, not attributes. [verified: ScaleAndReact_en.md, React and Vue docs]
8. Each form control has a `label`. Icon-only buttons set `icon-only` and `inner-aria-label`. [proposal; props exist]
9. Style only with tokens, component custom properties and CSS parts. [verified: Theming_en.md]
10. Support light and dark mode. [proposal; source: LightAndDarkMode_en.md]

Phase 2: `SKILL.md` keeps rules 1–9. Rule 10 moved to `references/styling.md` ("Light and dark mode"), because it matters only when the agent writes CSS.

### 6.2 Framework references

| Topic | HTML / JS | Angular | React | Vue 3 |
|---|---|---|---|---|
| Register | `<script type="module" src=".../scale-components.esm.js">` or `defineCustomElements(window)` from `/loader` | `defineCustomElements()` in `main.ts` | `defineCustomElements()` in entry file | `defineCustomElements()` in `main.js` |
| CSS | `<link>` | `angular.json` → `styles` | import in entry file | import in `main.js` |
| Compiler config | none | `CUSTOM_ELEMENTS_SCHEMA` (module or standalone component `schemas`) | none | `compilerOptions.isCustomElement: tag => tag.startsWith('scale-')`; disable ESLint `vue/no-deprecated-slot-attribute` |
| Events | `el.addEventListener('scale-change', …)` | `(scale-change)="…"` | React 19: `onscale-change={…}` (case and dashes kept). React < 19: `@telekom/scale-components-react` wrapper or `ref` + `addEventListener` | `@scale-change="…"` |
| Complex props | `el.prop = value` | `[prop]="value"` | React 19 sets a property when the name exists on the element; else wrapper | Vue sets a DOM property when `key in el`; force it with `.prop` |
| Forms | read `value` / `checked` | Reactive Forms need value accessors (`examples/angular-reactive-forms`) | controlled value + `onscale-change` | no `v-model`; use `:value` + `@scale-change` |

Sources: `ScaleAndAngular_en.md`, `ScaleAndReact_en.md`, `ScaleAndVue_en.md`, `GettingStartedForDevelopers_en.md`; [React custom elements](https://react.dev/reference/react-dom/components#custom-html-elements); [Vue and web components](https://vuejs.org/guide/extras/web-components.html).

Verified before release (phase 2):

- React 19 (19.3.1) with the lazy loader, `defineCustomElements()` before `createRoot().render()`: `fields` and `rows` of `scale-data-grid` arrive as arrays (no `rows` attribute); `onscale-change` and `onscale-input` on `scale-text-field` fire. Tested with a Vite test app against the local build and Playwright. `examples/vite-react` uses React 18, so it can not test this.
- The React 18 wrapper has `onScaleChange` and the other `onScale*` props (`packages/components-react/src`).
- `ScaleAndReact_en.md` and `_de.md` have a "React 19 and later" section.

### 6.3 Accessibility, performance, design language

Phase 1 had the hand-written files `accessibility.md`, `performance.md` and `choosing-components.md`. Phase 2 removes them:

- `choosing-components.md` repeated the "When to use / When not to use" text of the guidelines. The component pages now take this text from the guidelines directly.
- `accessibility.md` and `performance.md` had rules that the Scale docs do not state, and links to example folders that do not exist (`examples/react-ssr`, `examples/nuxt3-ssr-native`). The rules that have a source are now in `SKILL.md` (label, icon-only, icons, the WCAG 2.1 AA statement) and in the framework files (loading methods, SSR).
- An accessibility checklist needs a Telekom source first (open question 5).

## 7. Rollout plan

| Phase | Work | Status |
|---|---|---|
| 1 | CEM output target and `customElements` field. Generator for component pages and index. Hand-written `SKILL.md`, framework, a11y, performance, styling and decision files. Ship `dist/skills/scale-components`. | done (not released) |
| 2 | Done: component map deduced from JSDoc and Storybook folders (no `component-meta.json`); skill made lean (content only from sources, large parts on demand, unverified hand-written files removed). Open: JSDoc audit (140 empty prop texts, CSS custom properties for 34 components), maintainer review of [proposal] rules and of the deprecations in the JSDoc. | in progress |
| 3 | Done: docs page "Scale and AI Agents" (EN, DE) with install command and rules snippet; React guide updated for React 19; neutral build skips the skill. Open: `scale-design` skill. | in progress |
| 4 | `llms.txt`, `llms-full.txt`, per-component `.md` on the docs site (same generator). | open |
| 5 | CI checks (§5). Eval: give 10 typical tasks to an agent in each `examples/` app, with and without the skill. Measure correct API use, axe errors, design rule errors. | open |
| 6 | Optional MCP server, or Storybook MCP. | open |

## 8. Open questions for maintainers

1. Which rules marked [proposal] are official Scale rules?
2. Are the `Deprecated.` JSDoc texts correct (for example `scale-toggle-group` → `scale-segmented-button`, `app-*` → `scale-telekom-header`)? Are `scale-alert`, `scale-badge` and `scale-toast` still supported?
3. Is the React wrapper still the recommendation for React 18, and what is the plan for React 19?
4. Should the guideline text move from `storybook-vue` to the component folders, so one package owns all agent content?
5. Is there a Telekom accessibility checklist (beyond WCAG 2.1 AA) that the skill can reference?
6. Neutral/whitelabel build: does it need its own skill, or one skill with a "neutral theme" section?

## 9. Sources

See the research file for the full list. Main sources used here:

- Web Awesome agent skills: https://webawesome.com/docs/ai/agent-skills
- Web Awesome llms: https://webawesome.com/docs/ai/llms
- Agent Skills spec: https://agentskills.io/specification
- llms.txt spec: https://llmstxt.org/
- AGENTS.md: https://agents.md
- Stencil CEM output target: https://stenciljs.com/docs/docs-custom-elements-manifest
- Stencil docs output targets: https://stenciljs.com/docs/docs-json
- React custom elements: https://react.dev/reference/react-dom/components#custom-html-elements
- Vue and web components: https://vuejs.org/guide/extras/web-components.html
- Storybook MCP: https://storybook.js.org/docs/ai/reference/mcp-server
- Nuxt UI AI: https://ui.nuxt.com/docs/getting-started/ai
- Ant Design llms: https://ant.design/docs/react/llms
- GitHub Copilot instructions: https://docs.github.com/en/copilot/how-tos/configure-custom-instructions/add-repository-instructions
- Porsche AGENTS.md: https://raw.githubusercontent.com/porsche-design-system/porsche-design-system/main/AGENTS.md
- Scale docs in this repo: `packages/storybook-vue/stories/setup_and_info/`, `packages/storybook-vue/stories/guidelines/`, `packages/storybook-vue/stories/components/*/`
