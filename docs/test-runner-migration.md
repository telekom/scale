# Test runner migration: Jest to Vitest and Playwright

Status: Migration done on branch `feature/vitest-playwright-migration`. All spec and e2e tests are ported and pass. See "Results" at the end.

## Why

- Stencil 4.45.2 supports Jest 29 at most. Dependabot PR #2566 (Jest 30) cannot work.
- Stencil deprecates its built-in Jest and Puppeteer setup (stenciljs/core#6584). Stencil v5 removes it.
- Replacements named by Stencil:
  - `@stencil/vitest` for spec and component tests.
  - `@stencil/playwright` for end-to-end tests.
- Stencil says this migration cannot be automated.

## Inventory (`packages/components/src`)

| Item | Count |
| --- | --- |
| `*.spec.ts` files (unit) | 63 (all use `newSpecPage`; 369 tests) |
| `*.e2e.ts` files | 36 (all use `newE2EPage`) |
| Snapshot files (`__snapshots__`) | 58 files, 168 snapshots |

API use in spec tests:

| API | Files | Calls |
| --- | --- | --- |
| `newSpecPage` | 63 | 285 |
| `toMatchSnapshot` | 58 | 168 |
| `page.waitForChanges` | 36 | 242 (spec and e2e) |
| `jest.fn` | 18 | 50 |
| `toHaveBeenCalled` / `toBeCalled` | 19 / 2 | 47 / 5 |
| `jest.spyOn`, `jest.mock`, `jest.useFakeTimers` | 1, 2, 2 | 1, 2, 2 |

API use in e2e tests:

| API | Files | Calls |
| --- | --- | --- |
| `newE2EPage` + `setContent` | 36 | 110 |
| `page.find` (with `>>>` shadow piercing) | 35 | 88 |
| `page.findAll` | 3 | 4 |
| `toHaveClass('hydrated')` and similar | 32 | 36 |
| `page.keyboard` | 2 | 42 |
| `spyOnEvent` | 2 | 3 |
| `page.evaluate`, `page.$` | 3, 4 | 6, 10 |
| `toEqualText`, `toEqualAttribute` | 3, 1 | 11, 6 |

Heavy `>>>` users: combobox (20), breadcrumb (6), dropdown-select (4).

Config:

- `packages/components/stencil.config.ts` has a `testing` block: `testRegex` (spec and e2e), `collectCoverageFrom`, `setupFilesAfterEnv: ['./test-setup.ts']`.
- `test-setup.ts` replaces the global `MutationObserver` with a `jest.fn` mock (`observe`, `disconnect`, `trigger`).
- Script: `"test": "stencil test --max-workers=2"`. Dev dependencies: `jest ^26`, `jest-cli ^26`, `@types/jest 24`, `puppeteer ^23`.
- CI (`.github/workflows/build-pr.yml`): job `unit-tests` runs `test --spec`. Job `e2e-tests` runs `generate`, installs the Puppeteer browser, then `test --e2e`. Job `visual-tests` already uses Playwright 1.63.0 in a Docker image.

## What the new tools support

| Tool | Version found | Node | Stencil | Notes |
| --- | --- | --- | --- | --- |
| `@stencil/vitest` | 1.16.3 | 22.12+, 24, 26+ | ^4 or ^5 | Vitest 2 to 5. Spec env: `mock-doc` (default), `happy-dom`, `jsdom`. Plugin `stencilVitestPlugin` is experimental. |
| `@stencil/playwright` | 0.6.2 | 22+ | 4.13+ | Experimental. Breaking changes can come at any time. Needs `@playwright/test` 1.50+. |

Our Node is 24, so both fit. Windows and Linux CI: both use plain Node and Playwright browsers, so there is no known blocker. This is to be proven in step 1.

Known limits from the docs:

- `@stencil/vitest` `render()` replaces `newSpecPage`. Matchers exist (`toHaveClass`, `toEqualHtml`, `spyOnEvent`). Snapshot output differs from Jest, so all 58 snapshot files need a regenerate and a review.
- `vi.mock()` cannot intercept imports of a bundled component unless the plugin is used.
- `stencil-test` always builds first.
- `@stencil/playwright` has no `newE2EPage` and no `page.find`. It uses Playwright locators. Locators pierce shadow DOM by default, so `>>>` is not needed.
- `@stencil/playwright` `page.setContent()` injects the Stencil scripts. It needs a `www` or `dist` output target.

## Mapping

| Current | Target | API gap | Effort |
| --- | --- | --- | --- |
| Spec tests with `newSpecPage` (63 files, 369 tests) | `@stencil/vitest` spec project | Small. `newSpecPage({components, html})` becomes `render()`. `jest.fn` becomes `vi.fn`. Snapshots regenerate. | Medium. Mostly mechanical. |
| E2E tests (36 files) | Option A: `@stencil/playwright` | Medium. `page.find(sel)` becomes `page.locator(sel)`. `expect(el).toHaveClass` stays similar. `>>>` is dropped. | Medium. Rewrite per file. |
| E2E tests (36 files) | Option B: `@stencil/vitest` browser mode | Small to medium. Needs a browser provider (`@vitest/browser-playwright`). Docs show `render()` and `waitForStable`, but no `page.find`. | Medium. Less proven. |

## Compare the two e2e options

| Point | A: `@stencil/playwright` | B: Vitest browser mode |
| --- | --- | --- |
| Fit to real-browser tests (keyboard, focus, forms) | Strong. Playwright is the standard. | Good. Uses Playwright underneath. |
| Reuse of repo knowledge | `packages/visual-tests` already uses Playwright 1.63.0. Same config style, same Docker image. | New concept for the team. |
| Cross-browser value | Chromium, Firefox, WebKit with one setting. | Same, through the provider. |
| Maturity | Experimental, small API. | Vitest browser mode is newer. Stencil's part is experimental too. |
| One tool for all tests | No. Two runners. | Yes. One runner, projects for spec and browser. |
| Stencil guidance | Named as the e2e replacement. | Mentioned as a possible option. |

## Decision

Use both, each for its own job:

1. Spec tests go to `@stencil/vitest` (spec project, `mock-doc` environment first, to stay near today's behaviour).
2. E2E tests go to `@stencil/playwright`.

Reasons:

- It follows Stencil's own guidance. Fewer surprises at the Stencil v5 upgrade.
- Playwright is already a repo dependency and CI tool, so the team knows it.
- Playwright locators remove the need for `>>>` and the Stencil `E2EElement` wrapper.
- Vitest browser mode would add a second browser path with less Stencil support.
- Both tools run on Node 24 and need no Jest, so `jest`, `jest-cli`, `@types/jest` and `puppeteer` can go.

Re-check point: if `@stencil/playwright` is too unstable in step 3, use option B for the e2e files. The spec work does not depend on that choice.

## Risks

1. Both Stencil packages are young. Breaking changes can come. Mitigation: pin exact versions, upgrade on purpose.
2. Snapshot differences. All 58 snapshots change. Mitigation: compare the new files with the old files, not by sampling.
3. `mock-doc` and real behaviour differ. Mitigation: try `happy-dom` only if `mock-doc` fails on a test.
4. The `MutationObserver` mock in `test-setup.ts` must work in Vitest (`vi.fn` as a constructor).
5. Timing differences. The e2e tests that depend on `waitForChanges` can become flaky. Mitigation: use Playwright auto-waiting and web-first assertions.
6. CI time can rise: a Playwright browser install and a build before tests. Mitigation: cache browsers, share the build between jobs.
7. Windows paths and the Corporate network (browser download). Mitigation: document `PLAYWRIGHT_DOWNLOAD_HOST` or a mirror if needed.
8. Coverage setup (`collectCoverageFrom`) changes to Vitest coverage config.

## Effort estimate

| Step | Work | Size |
| --- | --- | --- |
| 1 | Install packages, `vitest.config.ts`, MutationObserver setup, port 3 pilot specs, prove build and run on Windows | 1 day |
| 2 | Port all spec files (plain classes first, then `newSpecPage`), regenerate and review snapshots | 3 to 4 days |
| 3 | Add `@stencil/playwright` config, port 3 pilot e2e files (button, switch, combobox) | 1 day |
| 4 | Port the remaining 33 e2e files | 3 to 4 days |
| 5 | Update scripts and CI, remove Jest and Puppeteer, update docs | 1 day |

Total: about 2 working weeks for one person.

## Step plan

1. Add `vitest`, `@stencil/vitest`, and a `vitest.config.ts` with a spec project. Port the `MutationObserver` setup. Keep Jest running in parallel.
2. Port spec tests in groups. Each commit: one group of components, plus its regenerated snapshots.
3. Add `@playwright/test` and `@stencil/playwright` to `packages/components`. Add `playwright.config.ts` and the `www` output target if needed.
4. Port e2e tests in groups.
5. Switch `test` scripts and CI jobs (`unit-tests`, `e2e-tests`). Remove the `testing` block, `jest`, `jest-cli`, `@types/jest`, `puppeteer`. Note the workflow change in the PR.
6. Final check: full run on Linux CI and on Windows.

## Results

### What was done

- Spec tests: `vitest` 4.1.12 + `@stencil/vitest` 1.16.3 (environment `stencil`, DOM `mock-doc`). 63 files, 369 tests pass, 1 `it.todo` (see below).
- E2E tests: `@playwright/test` 1.63.0 + `@stencil/playwright` 0.6.2. 36 files, 80 tests pass.
- Removed: `jest`, `jest-cli`, `@types/jest`, `puppeteer`, and the `testing` block in `stencil.config.ts`. All new versions are pinned (no `^`).
- Scripts in `packages/components`: `test` (spec then e2e), `test:spec` (`vitest run`), `test:e2e` (`playwright test`).

### How the spec tests work now

- The tests still use `newSpecPage` from `@stencil/core/testing`. We did not rewrite them to `render()`. `render()` uses a pre-built `dist`, so tests could not reach `rootInstance` or construct component classes (`new Button()`) as they do today.
- `vitest-stencil-transform.ts` is a small Vite plugin. It compiles `.tsx` components with the same Stencil options as the old Jest preprocessor (`compilerstatic` metadata). The `stencilVitestPlugin` of `@stencil/vitest` does not fit: it creates `runtimestatic` output, which `newSpecPage` cannot read.
- `test-setup.ts` has these changes:
  - `jest.fn` became `vi.fn` for the `MutationObserver` mock.
  - The old Stencil HTML snapshot serializer is registered again (see below).
  - The standard `on<event>` window properties are defined (`onkeydown`, `onmousedown`, ...). Without them, Stencil registers `onKeyDown` JSX handlers under the name `keyDown`, and `keydown` events do not reach them. The Jest environment had these properties.
  - A stub for `getAnimations()`, because mock-doc has none.
- Test files import `describe`, `it`, `expect`, `vi`, ... from `vitest`. No global types are needed. `jest.*` became `vi.*`; `toBeCalled*` became `toHaveBeenCalled*`.
- Fixes where Vitest is stricter or different from Jest:
  - `alert.spec.ts`: Jest legacy fake timers made `setTimeout` a spy. Now a `vi.spyOn(globalThis, 'setTimeout')` is used.
  - `rating-stars.spec.ts`: Vitest rejects an empty `describe`. The test inside was already commented out. It is now an `it.todo`.
  - `telekom-nav-flyout.spec.ts`: a pending `requestAnimationFrame` callback threw after the test ended. Jest hid this. An `afterEach` now lets it finish.

### Snapshots

- All 168 snapshots were deleted and written again by Vitest. Then every new snapshot was compared with the old snapshot of the same name (script in the notes folder).
- Result: 168 of 168 have the same content. Only the key format (`Name > test 1` instead of `Name test 1`) and the file header changed. Three keys differ only because of a double space in a `describe` name.
- To get this, the old Stencil serializer is used. The serializer of `@stencil/vitest` writes `<mock:shadow-root>`, drops `<style>` tags, does not sort attributes and prints `decorative` instead of `decorative=""`. With it, 151 snapshots would differ and style checks would be lost.

### E2E notes

- `page.find(sel)` became `page.locator(sel)`. `>>>` is removed (Playwright pierces open shadow roots). `toHaveClass('hydrated')` became a web-first `toHaveClass(/hydrated/)`.
- `page.accessibility.snapshot` does not exist in Playwright. `toHaveAccessibleName` is used.
- Checkbox test: the native input is covered by its label, so the click uses `force: true`.
- `createConfig()` of `@stencil/playwright` makes the dev server URL from the Stencil `devServer.address`, which is `0.0.0.0`. Windows cannot connect to it, and the run waits until the timeout. `playwright.config.ts` sets `http://localhost:3333` explicitly.
- The Playwright web server runs `stencil build --dev --watch --serve` with `stencil.config.ts`. It builds the React output target and hydrate app too, which e2e tests do not need. A smaller Stencil config for e2e (only `www`) could save about 40 seconds. Not done.
- Stencil type-checks `*.e2e.ts` during the build. A type error in an e2e file stops the web server build and shows as a web server timeout.

### Not ported / open points

- No test was deleted or skipped. One already-commented-out test in `rating-stars.spec.ts` stays commented; the `it.todo` marks it.
- `combobox.e2e.ts` > `respects allow-custom prop set to false` spies on `scaleChange`, which is not the event name (`scale-change`). Its negative check can never fail. It was ported as it was.
- Coverage (`collectCoverageFrom`) was not ported. Nothing in the repo used it.
- CI was not run. Only the commands were checked locally.

### CI changes (`.github/workflows/build-pr.yml`)

- `unit-tests`: `test --spec --max-workers=8` became `test:spec`.
- `e2e-tests`: Puppeteer browser install became `playwright install --with-deps chromium`. `test --e2e --max-workers=8 --debug` became `test:e2e`.
- `visual-storybook`: removed `PUPPETEER_SKIP_DOWNLOAD` (Puppeteer is gone).
- `packages/visual-tests/README.md` and the Contributing pages in `packages/storybook-vue` were updated.

### Run time

Machine: Windows 11 laptop, Node 24, 4 workers for every run. Wall time of the full command (start to end). CI was not measured. Old setup measured in a fresh work tree at the commit before the migration; new setup measured in this work tree.

| Step | Old (Jest + Puppeteer) | New (Vitest + Playwright) |
| --- | --- | --- |
| Spec tests, first run | 84 s | 44 s |
| Spec tests, repeat runs | 14 s, 13 s | 14 s, 15 s |
| E2E tests, first run | 143 s | 95 s (*) |
| E2E tests, repeat runs | 105 s | 58 s, 57 s |
| Tests run | 369 spec + 80 e2e | 369 spec (+1 todo) + 80 e2e |

(*) The Stencil build cache was already warm in this work tree. The old first run had an empty cache. Compare the repeat runs.

Notes:

- E2E time includes the Stencil build in both setups. Old: `stencil test --e2e` builds, then Jest runs the tests (the Jest part alone is 24 to 27 s). New: the Playwright web server builds with `stencil build --dev`, then the tests run (the tests alone take a few seconds).
- Repeat spec runs are equal. The gain for spec tests is on a cold start (no Jest cache).
- The new e2e run is about 45 % faster, mainly because the dev build is quicker than the build `stencil test --e2e` does. A smaller e2e Stencil config could cut more.
- Raw logs: session notes folder (`logs/`).
