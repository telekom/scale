![Scale](https://raw.githubusercontent.com/telekom/scale/main/assets/Scale%20-%20The%20Telekom%20Digital%20Design%20System.png)

Scale is the digital design system for Telekom products and experiences. By default, Scale is built to align with our corporate brand and design but allows for easy customization to fit your particular product. It helps you build your digital products faster and create superior experiences with ease. With production-ready components for code and design, a central library, and comprehensive documentation, Scale has everything you need. Currently, Scale is an open beta.

Scale components are customizable and written in TypeScript. If you want to represent the corporate identity of a separate brand, you need to replace the Telekom default theme (see detailed instructions below).

![Scale badge](https://img.shields.io/badge/telekom-scale-%23e20074.svg) [![License: MPL-2.0](https://img.shields.io/badge/License-MPL%202.0-brightgreen.svg)](./LICENSE) ![GitHub code size in bytes](https://img.shields.io/github/languages/code-size/telekom/scale.svg?style=flat-square) ![GitHub repo size](https://img.shields.io/github/repo-size/telekom/scale.svg?style=flat-square)

# Welcome to Scale

Access the [comprehensive documentation for Scale](https://telekom.github.io/scale/).

# Are you a designer?

We provide a comprehensive Sketch library for designers building Telekom software. All components in the Sketch library are also available to your developers as code, making the handover very smooth and straightforward. For more information, access the [Scale website](https://telekom.github.io/scale/?path=/docs/setup-info-getting-started-for-designers--page).

# Customizing Scale for open source software

Although the code for Scale is free and available under the MPL 2.0 License, Deutsche Telekom fully reserves all rights to the Telekom brand. To prevent users from getting confused about the source of a digital product or experience, there are strict restrictions on using the Telekom brand and design, even when built into code that we provide. For any customization other than explicitly for the Telekom, you must replace the Deutsche Telekom default theme.

To use Scale as open source software and customize it with a neutral theme, please follow the instructions for our [open source version](#open-source-version).

## Open source version

By following the instructions for the open source version, you obtain source code/packages that use a neutral theme and are fully covered by the MPL-2.0 License.

### Setup with NPM

```
npm install @telekom/scale-components-neutral@next
```

> To install the [version prior to dark mode](https://github.com/telekom/scale/releases/tag/v3.0.0-beta.53), do `npm install @telekom/scale-components-neutral` (without `@next`)

To use the components, you need to load a CSS file and some JavaScript. The CSS file includes the fonts and design tokens.

### Setup with plain HTML

```html
<link
  rel="stylesheet"
  href="node_modules/@telekom/scale-components-neutral/dist/scale-components/scale-components.css"
/>
<script
  type="module"
  src="node_modules/@telekom/scale-components-neutral/dist/scale-components/scale-components.esm.js"
></script>
```

### Setup with a bundler or ES modules

```javascript
import '@telekom/scale-components-neutral/dist/scale-components/scale-components.css';
import { defineCustomElements } from '@telekom/scale-components-neutral/loader';

defineCustomElements();
```

### NPM packages

| Package name                            | Description                 |
| --------------------------------------- | --------------------------- |
| @telekom/scale-components-neutral       | Stencil components          |
| @telekom/scale-components-react-neutral | Component proxies for React |

> 2026-10-06: The long-deprecated Angular, Vue, and Scale design-token packages have been removed from this repository and its release pipeline. Angular and Vue support Web Components directly; use `@telekom/scale-components-neutral`. Design tokens are maintained independently in [`@telekom/design-tokens`](https://www.npmjs.com/package/@telekom/design-tokens). See the [removal announcement](https://github.com/telekom/scale/blob/main/docs/2026-10-06-deprecated-packages-removed.md) for migration details.

### Using the source code directly

If you want to use the source code, remove the following folders. These folders contain all the protected brand and design assets of the Telekom and are not available under the MPL-2.0 License:

| Folder                                     | Content                   |
| ------------------------------------------ | ------------------------- |
| assets                                     | Scale key visual          |
| packages/components/src/components/telekom | Telekom components        |
| packages/components/src/telekom            | Telekom fonts & icons     |
| packages/components/src/html/telekom       | Telekom code examples     |
| packages/visual-tests/                     | Visual tests              |
| storybook-vue                              | Telekom branded storybook |

## Telekom version

Please note that the use of the Telekom brand and design assets – including but not limited to the logos, the color magenta, the typeface and icons, as well as the footer and header components – are not available for free use and require Deutsche Telekom's express permission for use in commerce.

### Setup with NPM

Install the Scale component library in your project with NPM or Yarn:

```
npm install @telekom/scale-components@latest
```

> To install the [version prior to dark mode](https://github.com/telekom/scale/releases/tag/v3.0.0-beta.53), do `npm install @telekom/scale-components@3.0.0-beta.53`

### Setup with plain HTML

```html
<link
  rel="stylesheet"
  href="node_modules/@telekom/scale-components/dist/scale-components/scale-components.css"
/>
<script
  type="module"
  src="node_modules/@telekom/scale-components/dist/scale-components/scale-components.esm.js"
></script>
```

### Setup with a bundler or ES modules

```javascript
import '@telekom/scale-components/dist/scale-components/scale-components.css';
import { defineCustomElements } from '@telekom/scale-components/loader';

defineCustomElements();
```

### Setup for AI coding agents

The package contains an [Agent Skill](https://agentskills.io) for AI coding agents (Claude Code, GitHub Copilot, Cursor, Codex and others). It tells the agent the components, props, events, slots, CSS custom properties, icons and design tokens of the installed version. Install it into your project after you install the package:

```
npx skills add ./node_modules/@telekom/scale-components/dist/skills/scale-components
```

Without npm: each [GitHub release](https://github.com/telekom/scale/releases) has the skill as `telekom-scale-components-skill-<version>.zip`. The zip contains the folder `scale-components/`. Unzip it into the skill folder of your agent, for example into `.claude/skills/`. Releases before this change do not have the zip.

The package also contains a [Custom Elements Manifest](https://github.com/webcomponents/custom-elements-manifest) at `dist/custom-elements.json` for IDEs and other tools. For more information, see [Scale and AI Agents](https://telekom.github.io/scale/?path=/docs/setup-info-scale-and-ai-agents--docs).

### NPM packages

| Package name                    | Description                 |
| ------------------------------- | --------------------------- |
| @telekom/scale-components       | Stencil components          |
| @telekom/scale-components-react | Component proxies for React |

> 2026-10-06: The long-deprecated Angular, Vue, and Scale design-token packages have been removed. Use `@telekom/scale-components` directly in Angular and Vue. Scale uses the independent [`@telekom/design-tokens`](https://www.npmjs.com/package/@telekom/design-tokens) package. See the [removal announcement](https://github.com/telekom/scale/blob/main/docs/2026-10-06-deprecated-packages-removed.md).

### Using the source code directly

Simply clone/download this repository and use the source code as is.

## Monorepo packages overview

| Package name     | Description                                  |
| ---------------- | -------------------------------------------- |
| components       | Stencil components                           |
| components-react | Component proxies for React (auto-generated) |
| storybook-vue    | Our Storybook                                |
| visual-tests     | Visual snapshot testing                      |

# Contributing

## Code of conduct

This project has adopted the [Contributor Covenant](https://www.contributor-covenant.org/) in version 2.0 as our code of conduct. Please see the details in our [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md). All contributors must abide by the code of conduct.

## How to contribute

We always welcome and encourage contributions and feedback. For more information on how to contribute, the project structure, as well as additional information, see our [Contribution Guidelines](./CONTRIBUTING.md). By participating in this project, you agree to abide by its [Code of Conduct](./CODE_OF_CONDUCT.md) at all times.

## Contributors

Our commitment to open source means that we are enabling - even encouraging - all interested parties to contribute and become part of its developer community.

# Licensing

Copyright (c) 2021 Egor Kirpichev and contributors, Deutsche Telekom AG

Licensed under the **Mozilla Public License 2.0 (MPL-2.0)** (the "License"); you may not use this file except in compliance with the License.

You may obtain a copy of the License by reviewing the file [LICENSE](./LICENSE) in the repository.

Unless required by applicable law or agreed to in writing, software distributed under the License is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied. See the [LICENSE](./LICENSE) for the specific language governing permissions and limitations under the License.

# Local development

## Get dependencies

```bash
yarn
```

## Build assets

```bash
yarn build
```

## Start development mode

```bash
yarn start
```

## Component development

### Useful commands

See the `scripts` section inside `package.json` for a list of all available commands

### Testing

Spec tests (`*.spec.ts`) run with [Vitest](https://vitest.dev) and `@stencil/vitest`. E2E tests (`*.e2e.ts`) run with [Playwright](https://playwright.dev) and `@stencil/playwright`.

| Command                            | Description                                          |
| ---------------------------------- | ---------------------------------------------------- |
| `yarn test`                        | Run all spec tests, then all e2e tests               |
| `yarn test:spec`                   | Run all spec tests once                              |
| `yarn test:spec component-name`    | Run the spec tests whose file path contains the name |
| `yarn vitest`                      | Run the spec tests in watch mode                     |
| `yarn test:spec -u`                | Run all spec tests and update the snapshots          |
| `yarn test:e2e`                    | Run all e2e tests (builds and serves Stencil first)  |
| `yarn test:e2e component-name`     | Run the e2e tests whose file path contains the name  |
| `yarn playwright install chromium` | Install the browser for the e2e tests (one time)     |

> Arguments after `test:spec` go to `vitest run`, and arguments after `test:e2e` go to `playwright test`. `yarn test` takes no arguments.

Stop any dev server on port `3333` before running E2E tests. Playwright starts its own server so it tests the current checkout.

### Format & lint

| Command       | Description                          |
| ------------- | ------------------------------------ |
| `yarn format` | Run formatter on all supported files |
| `yarn lint`   | Run linter for all supported files   |

### Before you push

In order to satisfy the `CI` pipeline it is advised to run some scripts before pushing your changes to remote. Here some crucial ones:

`yarn format`
`yarn lint`
`yarn test:spec`
`yarn test:e2e`

If a snapshot changed on purpose, run `yarn test:spec -u` and review the changed `__snapshots__` files before you commit them.

> If any of the above commands throw an error, please fix the errors before pushing to remote

---

Find [Telekom Scale on GitHub](https://github.com/telekom/scale).
