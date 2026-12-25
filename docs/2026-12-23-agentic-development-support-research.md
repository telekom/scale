# Agentic development support for design system consumers: research

Date: 2026-12-23
Scope: How UI component libraries help app developers who use AI coding agents build UIs correctly. Goal: a setup Scale can copy.

Method: WebFetch against official docs, raw GitHub files, and spec pages. WebSearch was not available in this run. Where a fetch failed (404 or 403), the item is marked "not verified". Many monorepo `AGENTS.md` files found in this run are written for contributors, not consumers. Each table row says which kind it is.

---

## 1. Summary

- Three artifact types matter most for consumers: a machine-readable component API (CEM or similar), an `llms.txt` or `llms-full.txt` index, and an agent skill or rules pack. Some libraries ship all three. ([llmstxt.org](https://llmstxt.org/), [agentskills.io](https://agentskills.io/specification), [Stencil CEM output](https://stenciljs.com/docs/docs-custom-elements-manifest))
- Web Awesome is the closest model for Scale. It is a web component library. It generates an `llms.txt` and two Agent Skills into `node_modules` on every build. The component skill is built from the docs and the Custom Elements Manifest. ([Web Awesome AI](https://webawesome.com/docs/ai), [Agent Skills](https://webawesome.com/docs/ai/agent-skills), [llms](https://webawesome.com/docs/ai/llms))
- MCP servers are now common for consumers. shadcn/ui, Nuxt UI, Storybook, Angular CLI, and Figma all expose one. Tools cover component search, props, examples, and docs. ([shadcn MCP](https://ui.shadcn.com/docs/mcp), [Nuxt UI AI](https://ui.nuxt.com/docs/getting-started/ai), [Storybook MCP](https://storybook.js.org/docs/ai/reference/mcp-server), [Angular MCP](https://angular.dev/ai/mcp))
- Ant Design gives the most complete llms set in this run. It has an index, a full file, per-component `.md` files, and a semantic file that lists DOM structure and usage. ([Ant Design llms](https://ant.design/docs/react/llms))
- Stencil can emit a Custom Elements Manifest natively with `docs-custom-elements-manifest` (since Stencil v4.42). Scale can add this output target with little work. ([Stencil docs](https://stenciljs.com/docs/docs-custom-elements-manifest))
- `AGENTS.md` is an open format with no required fields. It is stewarded by the Agentic AI Foundation under the Linux Foundation. Nearest file wins in a monorepo. ([agents.md](https://agents.md))
- Many web component repos ship `AGENTS.md` or `CLAUDE.md` for contributors (Porsche, iX, Calcite, Vaadin, UI5, Spectrum, Fluent). These help maintainers. They do not help app developers unless copied or packaged. ([Porsche AGENTS.md](https://raw.githubusercontent.com/porsche-design-system/porsche-design-system/main/AGENTS.md), [iX AGENTS.md](https://raw.githubusercontent.com/siemens/ix/main/AGENTS.md), [Vaadin CLAUDE.md](https://raw.githubusercontent.com/vaadin/web-components/main/CLAUDE.md))
- Good consumer content states rules as short do and don't lines. The rules cover component choice, a11y, framework wrappers, and tokens. Porsche's contributor file is the clearest example of a11y as a hard rule. ([Porsche AGENTS.md](https://raw.githubusercontent.com/porsche-design-system/porsche-design-system/main/AGENTS.md))
- Design tokens: DTCG format is still a draft (2025.10). Figma Code Connect links design components to code, and the Figma MCP server reads those links. ([DTCG draft](https://www.designtokens.org/tr/drafts/format/), [Figma Code Connect](https://help.figma.com/hc/en-us/articles/23920389749655-Code-Connect))
- Framework notes are a common content gap. Angular, React, and Vue each have a special case. The Angular CLI MCP and skills cover Angular, not wrapper use of web components. ([Angular MCP](https://angular.dev/ai/mcp), [Angular skills](https://angular.dev/ai/agent-skills))

---

## 2. Comparison table

Legend: WC = web component library. OTHER = framework or React-first library. "Consumer" means the artifact is for app developers, not repo contributors.

| Library | Type | AGENTS.md | llms.txt | Skills / rules | MCP server | CEM / machine-readable API | Notes |
|---|---|---|---|---|---|---|---|
| Web Awesome (Shoelace successor) | WC | Not found in this run | Yes, generated into npm dist ([llms](https://webawesome.com/docs/ai/llms)) | Yes, 2 Agent Skills in `dist/skills/` ([skills](https://webawesome.com/docs/ai/agent-skills)) | Not found | Yes, skill is built from the CEM ([skills](https://webawesome.com/docs/ai/agent-skills)) | Best model. Install by `npx skills add ./node_modules/...` |
| Shoelace | WC | Not found in visible root ([repo](https://github.com/shoelace-style/shoelace)) | Not found | Not found | None in README | `custom-elements-manifest.config.js` present ([repo](https://github.com/shoelace-style/shoelace)) | Points AI users to a migration to Web Awesome ([repo](https://github.com/shoelace-style/shoelace)) |
| Ionic (Stencil) | WC | Not found in `core/` listing ([repo](https://github.com/ionic-team/ionic-framework/tree/main/core)) | Not verified | Not verified | Not verified | Not verified | Root and `.github` not checked |
| Porsche Design System (Stencil) | WC | Yes, contributor-focused ([AGENTS.md](https://raw.githubusercontent.com/porsche-design-system/porsche-design-system/main/AGENTS.md)) | Not verified (403) ([llms.txt](https://designsystem.porsche.com/v3/llms.txt)) | `.cursor/rules/` holds pointers to package AGENTS.md ([AGENTS.md](https://raw.githubusercontent.com/porsche-design-system/porsche-design-system/main/AGENTS.md)) | Not verified | Not verified | Also `context7.json` in root ([repo](https://github.com/porsche-design-system/porsche-design-system)) |
| Siemens iX (Stencil) | WC | Yes, contributor-focused ([AGENTS.md](https://raw.githubusercontent.com/siemens/ix/main/AGENTS.md)) | Not found | `skills/` and `.agents/skills/` in repo ([repo](https://github.com/siemens/ix)) | Not found | `@documentation` and `@figma-main-component-id` JSDoc tags required ([AGENTS.md](https://raw.githubusercontent.com/siemens/ix/main/AGENTS.md)) | Docs live in separate `siemens/ix-docs` repo |
| Calcite (Esri, Stencil) | WC | Yes, root ([repo](https://github.com/Esri/calcite-design-system)) | Not found | Not found in visible listing | Not found | Not verified | Master branch file; content not read in full |
| Spectrum Web Components (Adobe) | WC | Yes, root ([repo](https://github.com/adobe/spectrum-web-components)) | Not found | `.ai/`, `.claude/`, `.cursor/` dirs ([repo](https://github.com/adobe/spectrum-web-components)) | Not found | Not verified | Mostly contributor tooling |
| Vaadin web components (Lit) | WC | Not found | Not found | `CLAUDE.md` and `.claude/` ([CLAUDE.md](https://raw.githubusercontent.com/vaadin/web-components/main/CLAUDE.md)) | Not found | React wrappers generated from `custom-elements.json` ([CLAUDE.md](https://raw.githubusercontent.com/vaadin/web-components/main/CLAUDE.md)) | Contributor-focused |
| SAP UI5 Web Components | WC | Yes ([repo](https://github.com/SAP/ui5-webcomponents)) | Not found | `.claude/skills/`, `.cursor/rules/`, `skills/` ([repo](https://github.com/SAP/ui5-webcomponents)) | Not found | Not verified | Contributor-focused |
| Material Web / Lion / FAST / PatternFly Elements / Red Hat DS | WC | Not verified | Not verified (PatternFly llms.txt 404) | Not verified | Not verified | Not verified | Not checked in this run |
| Carbon (IBM) | OTHER | Not found | Yes, 279 links, 8 sections ([llms.txt](https://carbondesignsystem.com/llms.txt)) | Not found | Yes, Carbon MCP server ([llms.txt](https://carbondesignsystem.com/llms.txt)) | Not verified | Carbon MCP is a separate GitHub repo |
| Material 3 | OTHER | Not verified | Not found (404) ([m3](https://m3.material.io/llms.txt)) | Not verified | Not verified | Not verified | |
| MUI | OTHER | Not verified | Not verified (404 at two URLs) | Not verified | Not verified | Not verified | Not confirmed in this run |
| Chakra UI | OTHER | Not verified | Yes, split files ([llms.txt](https://www.chakra-ui.com/llms.txt)) | Not verified | Not verified | Not verified | Full set at `llms-full.txt`, plus per-topic files |
| Mantine | OTHER | Not verified | Yes, index of ~470 `.md` pages + `llms-full.txt` ([llms.txt](https://mantine.dev/llms.txt)) | Not verified | Not verified | Not verified | Per-page markdown at `/llms/*.md` |
| Ant Design | OTHER | Not verified | Yes: `llms.txt`, `llms-full.txt`, `llms-semantic.md`, `design.md` ([Ant llms](https://ant.design/docs/react/llms)) | Not verified | Yes, separate MCP guide at `/docs/react/mcp` ([Ant llms](https://ant.design/docs/react/llms)) | Not verified | Best llms set. Setup prompt per tool |
| Nuxt UI | OTHER | Not verified | Not stated on AI page | Not verified | Yes, HTTP at `https://ui.nuxt.com/mcp` ([Nuxt UI AI](https://ui.nuxt.com/docs/getting-started/ai)) | Not verified | About 12 tools, `X-MCP-Tools` header limits them |
| shadcn/ui | OTHER | Not verified | Yes, ~111 links ([llms.txt](https://raw.githubusercontent.com/shadcn-ui/ui/main/apps/v4/public/llms.txt)) | Not verified | Yes, `npx shadcn@latest mcp` ([shadcn MCP](https://ui.shadcn.com/docs/mcp)) | Registry JSON via `components.json` ([shadcn MCP](https://ui.shadcn.com/docs/mcp)) | Install: `pnpm dlx shadcn@latest mcp init --client claude` |
| PrimeVue | OTHER | Not verified | Yes, 127 links, under `primevue.dev` ([llms.txt](https://primevue.dev/llms/llms.txt)) | Yes, "PrimeVue Plugin" adds skills + MCP ([llms.txt](https://primevue.dev/llms/llms.txt)) | Yes, MCP guide ([llms.txt](https://primevue.dev/llms/llms.txt)) | Not verified | Domain moved from primevue.org to primevue.dev (301) |
| Angular Material / Angular | OTHER | Not verified | Not confirmed | Yes, `npx skills add https://github.com/angular/skills` ([Angular skills](https://angular.dev/ai/agent-skills)) | Yes, `npx @angular/cli mcp` ([Angular MCP](https://angular.dev/ai/mcp)) | Not applicable | Tools include `get_best_practices`, `search_documentation` |
| Storybook | OTHER (tool) | Storybook docs say its AGENTS.md section lists skills ([Storybook AI](https://storybook.js.org/docs/ai)) | Not stated | Yes, skills: Setup, Component docs, Write stories, Test stories, UI review ([Storybook AI](https://storybook.js.org/docs/ai)) | Yes, `@storybook/addon-mcp` at `localhost:6006/mcp` ([MCP ref](https://storybook.js.org/docs/ai/reference/mcp-server)) | Components manifest used by docs tools ([MCP ref](https://storybook.js.org/docs/ai/reference/mcp-server)) | Directly relevant to Scale's Storybook docs site |
| Figma (design tool) | Tool | n/a | n/a | n/a | Yes, Figma MCP (tool names not verified) ([Code Connect](https://help.figma.com/hc/en-us/articles/23920389749655-Code-Connect)) | Mapping files, not CEM | Code Connect links design to code and feeds the MCP |
| Primer (GitHub) | OTHER | Not verified | Not verified | Not verified | Not verified | Not verified | Page checked had no AI content ([Primer MCP page](https://primer.style/product/getting-started/mcp/)) |
| Fluent UI (Microsoft, React) | OTHER | Yes, root ([repo](https://github.com/microsoft/fluentui)) | Not found | `.agents/skills/`, `.claude/skills/` ([repo](https://github.com/microsoft/fluentui)) | Not found | Not verified | Contributor-focused |
| Salesforce SLDS, Atlassian, Radix, Vuetify | OTHER | Not verified | Not verified | Not verified | Not verified (repo URLs 404) | Not verified | Not checked |

---

## 3. Per-pattern deep dive

### 3.1 AGENTS.md

**Spec.** A plain Markdown file at repo root. No required fields. In a monorepo, nested files go in each subproject. The closest file to the edited file wins. Explicit user prompts override it. Recommended sections: project overview, build and test commands, code style, testing, security. ([agents.md](https://agents.md))

**How libraries use it.**

- For contributors: Porsche, iX, Calcite, Spectrum, UI5, Fluent, Vaadin (CLAUDE.md). ([Porsche](https://raw.githubusercontent.com/porsche-design-system/porsche-design-system/main/AGENTS.md), [iX](https://raw.githubusercontent.com/siemens/ix/main/AGENTS.md), [Calcite](https://github.com/Esri/calcite-design-system), [Spectrum](https://github.com/adobe/spectrum-web-components), [UI5](https://github.com/SAP/ui5-webcomponents), [Fluent](https://github.com/microsoft/fluentui))
- Porsche's file has pointer files. `.github/instructions/` and `.cursor/rules/` each hold one pointer per package AGENTS.md. It also says Claude Code loads nested AGENTS.md only while the repo has no `CLAUDE.md`. The file tells maintainers not to add one. ([Porsche AGENTS.md](https://raw.githubusercontent.com/porsche-design-system/porsche-design-system/main/AGENTS.md))
- For consumers: Storybook's guidance adds a section to the project AGENTS.md that names which skills to use and how to run story tests. ([Storybook AI](https://storybook.js.org/docs/ai))

**Structure excerpt (iX, contributor).** Sections: "Agent operating principles", "Source of truth and precedence", "Repository architecture (must-know)", "Development rules", "Testing expectations", "Documentation and examples", "Security and contribution hygiene". Key quotes:
- "Change source files, not generated artifacts."
- "Do not hand-edit generated proxy files (look for auto-generated comments)."
- "Keep accessibility parity across frameworks."
([iX AGENTS.md](https://raw.githubusercontent.com/siemens/ix/main/AGENTS.md))

**Consumer enablement.** For a consumer library, the usual path is a copy-paste template in the docs, or a file the consumer creates from a generator. Ant Design gives a one-line prompt per tool (for example "Read https://ant.design/llms-full.txt and understand Ant Design components"). It also names where each tool reads its config, such as `CLAUDE.md` or `.codex/settings.json`. ([Ant llms](https://ant.design/docs/react/llms))

**Gap for Scale.** No library in this run ships a consumer-facing `AGENTS.md` inside its npm package. Web Awesome ships skills instead. A consumer-side `AGENTS.md` template in the docs is the simplest option.

### 3.2 llms.txt and llms-full.txt

**Spec.** Served at `/llms.txt` at a site root or any subpath. Markdown structure: optional BOM, H1 name (the only required part), blockquote summary, optional `Base URL:`, optional detail blocks, then H2 sections with `[name](url): notes` links. Sites may also serve per-page `.md` and link them with `rel="alternate" type="text/markdown"`. ([llmstxt.org](https://llmstxt.org/))

**Examples with structure.**

- Carbon: H1 "Carbon Design System", blockquote, 8 H2 sections (Getting Started, Foundations, Components, Patterns, Data Visualization, Building Experiences, Support, Resources), 279 links. Also lists the Carbon MCP server. ([llms.txt](https://carbondesignsystem.com/llms.txt))
- Chakra UI v3: H1 "Chakra UI v3 Documentation for LLMs", then links to `llms-full.txt`, `llms-components.txt`, `llms-charts.txt`, `llms-styling.txt`, `llms-theming.txt`. Split by topic so an agent loads only what it needs. ([llms.txt](https://www.chakra-ui.com/llms.txt))
- Mantine: an index of about 470 pages. Each link points to a standalone `.md` under `/llms/`. A single `llms-full.txt` exists too. ([llms.txt](https://mantine.dev/llms.txt))
- shadcn/ui: H1 "shadcn/ui", blockquote, nine H2 sections, about 111 links. Indexes doc pages, does not link a full file. ([llms.txt](https://raw.githubusercontent.com/shadcn-ui/ui/main/apps/v4/public/llms.txt))
- Ant Design: five files plus per-component `.md` (for example `https://ant.design/components/button.md`) and a `button/semantic.md` for DOM structure. ([Ant llms](https://ant.design/docs/react/llms))
- Web Awesome: `llms.txt` in `dist/`, and in `dist-cdn/`. It has a list of components and an API reference for each (slots, properties, methods, events, CSS custom properties, parts, states). ([llms](https://webawesome.com/docs/ai/llms))

**Missing or not found.** Porsche (403), Material 3 (404), PatternFly (404), Primer (no file found). Angular has no `llms.txt` in this run; it uses MCP and skills instead.

### 3.3 Skills and rules files

**Agent Skills spec.** A skill is a directory with `SKILL.md`. Optional `scripts/`, `references/`, `assets/`. The `name` must match the folder name. Max 64 characters. The `description` is max 1024 characters and should say what the skill does and when to use it. Load in three steps: metadata at start, body on activation (keep under 500 lines), references on demand. Keep references one level deep. ([agentskills.io](https://agentskills.io/specification))

Example:
```markdown
---
name: pdf-processing
description: Extract PDF text, fill forms, merge files. Use when handling PDFs.
---
```
([agentskills.io](https://agentskills.io/specification))

**Claude Code.** Reads `SKILL.md` frontmatter. Extra fields are allowed here: `allowed-tools`, `disable-model-invocation`, `paths`, `context`, and more. Locations: `~/.claude/skills/`, `.claude/skills/` (project), and `<plugin>/skills/`. Plugin skills appear as `/plugin-name:skill-name`. ([Claude Code skills](https://code.claude.com/docs/en/skills)) Outside Claude Code, only `name`, `description`, `license`, `compatibility`, `metadata`, and `allowed-tools` are valid. ([Claude Code skills](https://code.claude.com/docs/en/skills))

**Web Awesome (best consumer example).**
- Two skills ship in npm: `webawesome` (component reference) and `webawesome-design` (layout, theming, composition). ([skills](https://webawesome.com/docs/ai/agent-skills))
- Location: `node_modules/@awesome.me/webawesome/dist/skills/webawesome/`. ([skills](https://webawesome.com/docs/ai/agent-skills))
- Install: `npx skills add ./node_modules/@awesome.me/webawesome/dist/skills/webawesome`. The CLI copies the skill to `.agents/skills/` and links it into `.claude/skills/`. Copies do not update by themselves; rerun after an upgrade. ([skills](https://webawesome.com/docs/ai/agent-skills))
- Component reference has a component decision tree, per-component docs, framework guides (React, Vue, Angular, Svelte), form controls, `--wa-*` theming tokens. ([skills](https://webawesome.com/docs/ai/agent-skills))
- `webawesome` is generated at build time from the docs and the Custom Elements Manifest. `webawesome-design` is hand-written; a verification script checks frontmatter, links and size budgets. ([skills](https://webawesome.com/docs/ai/agent-skills))

**Angular.** Skills at `https://github.com/angular/skills`. Install: `npx skills add https://github.com/angular/skills`. Skills: `angular-developer` and `angular-new-app`. Topics include ARIA and accessibility. ([Angular skills](https://angular.dev/ai/agent-skills))

**Storybook.** Skills for Setup, Component docs, Write stories, Test stories, and UI review. Repo `AGENTS.md` points to them. ([Storybook AI](https://storybook.js.org/docs/ai))

**Cursor.** Rules live in `.cursor/rules/*.mdc`. Repos that use this path in this run: Porsche, SAP UI5, Spectrum (dir). The Cursor docs page redirected and could not be read. Frontmatter fields not verified in this run. ([Porsche repo](https://github.com/porsche-design-system/porsche-design-system))

**GitHub Copilot.** Repo-wide file `.github/copilot-instructions.md`. Path files `.github/instructions/NAME.instructions.md` with `applyTo: "**/*.ts,**/*.tsx"` frontmatter. Copilot also reads `AGENTS.md` (nearest wins) and `CLAUDE.md` or `GEMINI.md` in root. Path-specific files are used by Copilot cloud agent and code review on GitHub.com. No size limit stated. ([GitHub Docs](https://docs.github.com/en/copilot/how-tos/configure-custom-instructions/add-repository-instructions))

**Ant Design per-tool.** Cursor: `.cursor/rules` or `@Docs`. Windsurf: `.windsurf/rules`. Claude Code: `CLAUDE.md`. Codex: `AGENTS.md`. Gemini CLI: `.gemini/config.json`. ([Ant llms](https://ant.design/docs/react/llms))

### 3.4 MCP servers

**Spec.** Tools are discovered with `tools/list` and called with `tools/call`. Each tool has `name`, `description`, `inputSchema`, optional `outputSchema` and `annotations`. Tool errors return `isError: true` so the model can self-correct. The spec says a human should stay in the loop for tool calls. ([MCP tools spec](https://modelcontextprotocol.io/specification/2025-11-25/server/tools))

**Consumer MCP servers and their tools.**

- **Storybook** (`@storybook/addon-mcp`, HTTP at `http://localhost:6006/mcp`): `stories-preview`, `stories-changed`, `stories-find-by-component`, `review-create`, `docs-list`, `docs-show`, `docs-show-story`, `test-run`. Docs tools need a components manifest. Install: `npx storybook add @storybook/addon-mcp`. ([MCP ref](https://storybook.js.org/docs/ai/reference/mcp-server))
- **Angular CLI** (`npx @angular/cli mcp`): `ai_tutor`, `devserver_start`, `devserver_stop`, `devserver_wait_for_build`, `get_best_practices`, `list_projects`, `onpush_zoneless_migration`, `run_target`, `search_documentation`. Flags `--read-only` and `--local-only`. ([Angular MCP](https://angular.dev/ai/mcp))
- **Nuxt UI** (`https://ui.nuxt.com/mcp`): `search-components`, `search-composables`, `search-icons`, `search-documentation`, `get-component`, `get-component-metadata`, `get-documentation-page`, `list-templates`, `get-template`, `list-examples`, `get-example`, `get-migration-guide`. The `X-MCP-Tools` header limits which tools are exposed. ([Nuxt UI AI](https://ui.nuxt.com/docs/getting-started/ai))
- **shadcn/ui** (`npx shadcn@latest mcp`): browse components, blocks, and templates; search registries; install by natural language. Private registries set in `components.json`. Tool names not listed on the page. ([shadcn MCP](https://ui.shadcn.com/docs/mcp))
- **Carbon** (MCP endpoint and GitHub repo listed in llms.txt): details not read. ([Carbon llms](https://carbondesignsystem.com/llms.txt))
- **PrimeVue** (MCP plus "PrimeVue Plugin" that adds skills and MCP in one install): details not read. ([PrimeVue llms](https://primevue.dev/llms/llms.txt))
- **Figma MCP**: uses Code Connect mappings to add code info to design context. Tool names not verified. ([Code Connect](https://help.figma.com/hc/en-us/articles/23920389749655-Code-Connect))

**Pattern to copy.** The useful tools are: search components, get props and API, get examples, get docs page, check a11y guidance, list tokens. Nuxt UI and Storybook cover most of this.

### 3.5 Custom Elements Manifest (CEM) and machine-readable APIs

**CEM.** The analyzer runs as `custom-elements-manifest analyze` (or `cem analyze`) and writes `custom-elements.json`. It supports Stencil with a plugin flag or in `custom-elements-manifest.config.js`. ([CEM analyzer](https://custom-elements-manifest.open-wc.org/analyzer/getting-started/))

**Stencil native CEM.** Stencil 4.42 added output target `docs-custom-elements-manifest`. Config:
```ts
outputTargets: [
  { type: 'docs-custom-elements-manifest', file: 'path/to/cem.json' }
]
```
Output covers properties, methods, events, attributes, CSS variables (through `@prop` JSDoc), slots and parts (`@slot`, `@part`), and custom states (`@AttachInternals`). Demos from a `usage/` folder go into `demos`. Stencil does not check that slots match `render()` or that demos are current. ([Stencil CEM](https://stenciljs.com/docs/docs-custom-elements-manifest))

**Stencil docs-json.** Lists output targets `docs-readme`, `docs-json`, `docs-custom-elements-manifest`, `docs-vscode`, `docs-custom`, and `stats`. ([Stencil docs](https://stenciljs.com/docs/docs-json))

**Who uses CEM for agents.**
- Web Awesome's skill reference is generated from the CEM at build time. ([skills](https://webawesome.com/docs/ai/agent-skills))
- Vaadin generates React wrappers from each component's `custom-elements.json`. ([CLAUDE.md](https://raw.githubusercontent.com/vaadin/web-components/main/CLAUDE.md))
- Shoelace ships a CEM config. ([repo](https://github.com/shoelace-style/shoelace))
- Web Awesome's `llms.txt` API reference uses the same data (slots, props, methods, events, CSS properties, parts, states). ([llms](https://webawesome.com/docs/ai/llms))
- An open-wc `wc-mcp` project was intended to read CEM for an MCP server. Repo URLs returned 404 and npm returned 403. **Not verified.**

### 3.6 Design tokens

- DTCG format draft (2025.10): token files are JSON. Recommended extensions `.tokens` and `.tokens.json`. A token is any object with `$value`. `$type` is required, or inherited from a group. Tools must not guess type from value. Status: draft, not a W3C standard. ([DTCG](https://www.designtokens.org/tr/drafts/format/))
- Web Awesome exposes tokens as CSS custom properties with the `--wa-*` prefix. Skill covers theming with these tokens. ([skills](https://webawesome.com/docs/ai/agent-skills))
- Figma Code Connect: maps design components to code components. Template files are now the recommended format. Mappings feed the Figma MCP so an agent sees the real code component in design context. Requires paid Figma plans. ([Code Connect](https://help.figma.com/hc/en-us/articles/23920389749655-Code-Connect))
- Ant Design publishes `design.md` for AI design tools. ([Ant llms](https://ant.design/docs/react/llms))

---

## 4. Content: design language, a11y, performance, framework integration

**Design language and component choice.**
- Web Awesome's `webawesome` skill has a component decision tree. This tells the agent which component to pick for a job. ([skills](https://webawesome.com/docs/ai/agent-skills))
- Porsche: "Teams should prefer PDS components over custom widgets." ([Porsche AGENTS.md](https://raw.githubusercontent.com/porsche-design-system/porsche-design-system/main/AGENTS.md))
- Web Awesome `webawesome-design` skill covers layout, composition, and design principles as separate reference files. ([skills](https://webawesome.com/docs/ai/agent-skills))
- Ant Design's semantic files list DOM structure and usage per component. ([Ant llms](https://ant.design/docs/react/llms))

**Accessibility.**
- Porsche rules (contributor file, but the same rules work for consumers): "Use ARIA only when needed; never add ARIA that conflicts with native semantics." "Pass extra ARIA to a PDS component through its `aria` prop, never as `aria-*` attributes on the host." "Prefer `:focus-visible` over `:focus`." "Respect `prefers-reduced-motion`." ([Porsche AGENTS.md](https://raw.githubusercontent.com/porsche-design-system/porsche-design-system/main/AGENTS.md))
- iX: tests must include `makeAxeBuilder` coverage. ([iX AGENTS.md](https://raw.githubusercontent.com/siemens/ix/main/AGENTS.md))
- Angular skill covers ARIA. ([Angular skills](https://angular.dev/ai/agent-skills))
- PrimeVue guide page on WCAG compliance. ([PrimeVue llms](https://primevue.dev/llms/llms.txt))

**Performance.**
- Porsche's file has no dedicated performance section. It uses build order and clean rebuild rules. ([Porsche AGENTS.md](https://raw.githubusercontent.com/porsche-design-system/porsche-design-system/main/AGENTS.md))
- Angular MCP has `onpush_zoneless_migration` and `get_best_practices`. ([Angular MCP](https://angular.dev/ai/mcp))
- PrimeVue has an auto-import and tree-shaking guide. ([PrimeVue llms](https://primevue.dev/llms/llms.txt))
- Not found in this run: a consumer library with explicit lazy-loading or hydration rules for agents.

**Framework integration.**
- Porsche ships Angular, React, Vue wrappers with Next.js and React Router integrations. The wrappers must match the web component. ([Porsche AGENTS.md](https://raw.githubusercontent.com/porsche-design-system/porsche-design-system/main/AGENTS.md))
- iX: React, Angular, and Vue packages are generated from Stencil output targets. Generated proxies must not be hand-edited. Hand-written helpers are allowed. ([iX AGENTS.md](https://raw.githubusercontent.com/siemens/ix/main/AGENTS.md))
- Web Awesome skill has framework guides for React, Vue, Angular, Svelte. ([skills](https://webawesome.com/docs/ai/agent-skills))
- Not covered by any library in this run: Angular `CUSTOM_ELEMENTS_SCHEMA`, React 19 custom element props and events, Vue `isCustomElement`, and vanilla loader rules in agent content. Scale writes these from primary framework docs (React: https://react.dev/reference/react-dom/components#custom-html-elements, Vue: https://vuejs.org/guide/extras/web-components.html).

---

## 5. Stencil-specific findings

- **Stencil can emit CEM natively.** Output target `docs-custom-elements-manifest`, from Stencil v4.42. This is the path of least effort for Scale. ([Stencil CEM](https://stenciljs.com/docs/docs-custom-elements-manifest))
- **Scale already emits `docs-json` and `docs-vscode`.** Adding the CEM target uses the same JSDoc source. Keep JSDoc complete for `@slot`, `@part`, `@prop` (CSS variables). ([Stencil docs](https://stenciljs.com/docs/docs-json))
- **Stencil does not check doc accuracy.** Slots and demos can drift from `render()`. Add a CI check. ([Stencil CEM](https://stenciljs.com/docs/docs-custom-elements-manifest))
- **Porsche (Stencil)**: `AGENTS.md`, `.cursor/rules/`, `context7.json` (contributor and context tooling). Consumer artifacts not verified. ([repo](https://github.com/porsche-design-system/porsche-design-system))
- **iX (Stencil)**: `AGENTS.md`, `skills/`, `.agents/skills/`. Component tags `@documentation` and `@figma-main-component-id` JSDoc. ([repo](https://github.com/siemens/ix), [AGENTS.md](https://raw.githubusercontent.com/siemens/ix/main/AGENTS.md))
- **Calcite (Stencil)**: `AGENTS.md` at root. ([repo](https://github.com/Esri/calcite-design-system))
- **Ionic (Stencil)**: no agent files in `core/`. Root not checked. ([repo](https://github.com/ionic-team/ionic-framework/tree/main/core))
- **Web Awesome** is not Stencil-based. Its CEM-to-skill pipeline still works as a model. ([skills](https://webawesome.com/docs/ai/agent-skills))

---

## 6. Open questions and unverified items

- Porsche consumer llms.txt (403). Whether Porsche ships skills to consumers. ([llms.txt](https://designsystem.porsche.com/v3/llms.txt))
- Cursor rules frontmatter fields (docs page redirected). ([Cursor](https://cursor.com/docs))
- Exact tool names for Figma MCP and Carbon MCP.
- `wc-mcp` (open-wc, CEM-based MCP): repo 404 at two paths, npm 403. Not verified.
- `package.json` `customElements` field: a convention in the CEM ecosystem, not verified against a spec in this run.
- MUI, Material 3, Material Web, Lion, FAST, PatternFly, Red Hat DS, Atlassian, Salesforce, Radix, Vuetify: not verified (404 or not checked).
- Chakra and Mantine MCP: not found. Only llms.txt verified.
- WebSearch was not available, so blog claims were not checked beyond the pages listed here.

---

## 7. Sources

- agents.md: https://agents.md
- llms.txt spec: https://llmstxt.org/
- Agent Skills spec: https://agentskills.io/specification
- Claude Code skills: https://code.claude.com/docs/en/skills
- CEM analyzer: https://custom-elements-manifest.open-wc.org/analyzer/getting-started/
- Stencil docs-json: https://stenciljs.com/docs/docs-json
- Stencil CEM output: https://stenciljs.com/docs/docs-custom-elements-manifest
- Web Awesome AI: https://webawesome.com/docs/ai
- Web Awesome agent skills: https://webawesome.com/docs/ai/agent-skills
- Web Awesome llms: https://webawesome.com/docs/ai/llms
- Porsche AGENTS.md: https://raw.githubusercontent.com/porsche-design-system/porsche-design-system/main/AGENTS.md
- Porsche repo: https://github.com/porsche-design-system/porsche-design-system
- iX AGENTS.md: https://raw.githubusercontent.com/siemens/ix/main/AGENTS.md
- iX repo: https://github.com/siemens/ix
- Calcite repo: https://github.com/Esri/calcite-design-system
- Ionic core: https://github.com/ionic-team/ionic-framework/tree/main/core
- Shoelace repo: https://github.com/shoelace-style/shoelace
- Vaadin CLAUDE.md: https://raw.githubusercontent.com/vaadin/web-components/main/CLAUDE.md
- SAP UI5 Web Components repo: https://github.com/SAP/ui5-webcomponents
- Spectrum repo: https://github.com/adobe/spectrum-web-components
- Fluent UI repo: https://github.com/microsoft/fluentui
- Carbon llms.txt: https://carbondesignsystem.com/llms.txt
- Chakra llms.txt: https://www.chakra-ui.com/llms.txt
- Mantine llms.txt: https://mantine.dev/llms.txt
- Ant Design llms: https://ant.design/docs/react/llms
- shadcn llms.txt: https://raw.githubusercontent.com/shadcn-ui/ui/main/apps/v4/public/llms.txt
- shadcn MCP: https://ui.shadcn.com/docs/mcp
- Nuxt UI AI: https://ui.nuxt.com/docs/getting-started/ai
- PrimeVue llms.txt: https://primevue.dev/llms/llms.txt
- Angular MCP: https://angular.dev/ai/mcp
- Angular skills: https://angular.dev/ai/agent-skills
- Storybook AI: https://storybook.js.org/docs/ai
- Storybook MCP reference: https://storybook.js.org/docs/ai/reference/mcp-server
- GitHub Copilot repo instructions: https://docs.github.com/en/copilot/how-tos/configure-custom-instructions/add-repository-instructions
- MCP tools spec: https://modelcontextprotocol.io/specification/2025-11-25/server/tools
- DTCG format draft: https://www.designtokens.org/tr/drafts/format/
- Figma Code Connect: https://help.figma.com/hc/en-us/articles/23920389749655-Code-Connect
- React custom elements: https://react.dev/reference/react-dom/components#custom-html-elements
- Vue and web components: https://vuejs.org/guide/extras/web-components.html
