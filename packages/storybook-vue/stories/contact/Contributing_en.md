# Contributing to Scale

Scale enables the Telekom developer community to share their skills. Whether you fix a bug, improve usability or build entire new components: Contribution is what makes Scale an invaluable asset to the Telekom product ecosystem.

## Open Source, Open Beta

Our open-source design system is currently an open beta and it is growing and evolving every day.

## How You Can Contribute

- Report an issue in our [repository](https://github.com/telekom/scale/issues)
- Fix a bug and send a [pull request](https://github.com/telekom/scale/pulls)
- If you want to contribute design work and new components, send an e-mail to <a href="mailto:contact@brand-design.telekom.com">contact@brand-design.telekom.com</a>

Please refer to the [Contribution Guidelines](https://github.com/telekom/scale/blob/master/CONTRIBUTING.md) on GitHub and follow the [Code of Conduct](https://github.com/telekom/scale/blob/master/CODE_OF_CONDUCT.md).

## Development Workflow for Contributions

### Pull Requests

When opening a new MR it is advised to branch off the latest `master` branch. We loosely follow the `Git flow` standards for branch naming e.g. `feat|feature`, `fix`, `chore`, `test` etc. All pull requests are then merged into `master` and released through the `CI` pipeline via the `release` branch.

### Tests

When developing new features or components it is required to provide `unit tests` and `end to end` tests if appropriate and aim at 100% test coverage. Unit tests (`*.spec.ts`) run with `Vitest` and `@stencil/vitest`, end to end tests (`*.e2e.ts`) run with `Playwright` and `@stencil/playwright`. In addition we use `screenshot tests` for components in `packages/visual-tests`. Please take a look at the existing components as an example or visit the official documentation:

- https://stenciljs.com/docs/testing-overview
- https://vitest.dev/
- https://playwright.dev/

### Tooling

We strongly recommend you use the `VSCode text editor` since most of our code is written in `Typescript` and it offers amazing support for the language.
