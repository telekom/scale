# Storybook Vue

Documentation of the Scale components, built with Storybook 8
(`@storybook/vue3-vite`, Vue 3, MDX 3).

On a fresh clone, install the dependencies and generate the icon components
first (the component build needs them):

```sh
yarn bootstrap                                     # install dependencies
yarn workspace @telekom/scale-components generate  # icon components
```

Then build the components and start Storybook:

```sh
yarn workspace @telekom/scale-components build     # loader, CSS and docs-json
yarn workspace @telekom/scale-storybook-vue start  # dev server on port 6006
yarn workspace @telekom/scale-storybook-vue build  # static build in storybook-static/
```

To build only some stories while you work on them:

```sh
SB_ONLY='../stories/components/button/*.@(mdx|stories.js)' yarn workspace @telekom/scale-storybook-vue build
```

## Structure of a component page

Each component has a folder in `stories/components/<name>/` with:

- `<Name>.stories.js`: the stories (CSF). Keep the story names stable: the
  story ID (`components-<name>--<story>`) is used by the visual tests.
- `<Name>.mdx`: the docs page. It shows, in this order:
  - `<ComponentHeader title="…" badge="aa" />` and `<ExamplesHeading />`,
  - one section per example with `<Canvas of={Stories.X} />` and the HTML code,
  - `<ComponentApi tag="scale-…" />` (or `tags={[…]}`): properties, events,
    methods, slots and parts, generated from the Stencil `docs-json` output,
  - `<Usage en={usage_en} de={usage_de} />`: the usage guidelines from
    `<name>.md` and `<name>_de.md` (static text and images).
- optional Vue wrapper components (`Scale<Name>.vue`).

The toolbar has a language switch (English / Deutsch) and a color mode switch
(Light / Dark). Use `useLocale()` or `<LocalizedMarkdown en={…} de={…} />` from
`.storybook/blocks` for text in both languages. Sidebar labels in German are in
`translations.json`.

## Writing stories

- Templates are Vue 3 templates. On `scale-*` elements, bindings are set as
  HTML attributes, and `false` removes the attribute (as in Vue 2, see
  `.storybook/vue-scale-attrs.js`). Use `:prop.prop="…"` for DOM properties.
- `render: withArgs(Template)` (from `.storybook/story-helpers.js`) makes the
  args available in the template by name, e.g. `:size="size"`.
- Every event of a Scale component is shown in the Actions panel of the canvas
  automatically. Do not call `action()` for these events. To show native
  events too, set `parameters: { scaleActions: { extra: ['click'] } }`.

## Adding a new component

- Copy an existing folder, e.g. `stories/components/button`.
- Write the stories and the docs page.
- Add the English and German usage markdown files and import them with `?raw`.
- Add visual tests in `packages/visual-tests/src/<name>.visual.spec.js`.
