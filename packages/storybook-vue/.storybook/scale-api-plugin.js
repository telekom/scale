/**
 * @license
 * Scale https://github.com/telekom/scale
 *
 * Copyright (c) 2021 Egor Kirpichev and contributors, Deutsche Telekom AG
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */

// Exposes a slim copy of the Stencil `docs-json` output as `virtual:scale-api`.
// The full file is ~2.6 MB because of the icon components; the docs only need
// props, events, methods, slots, parts and CSS properties of each component.

import fs from 'fs';
import path from 'path';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const VIRTUAL_ID = 'virtual:scale-api';
const RESOLVED_ID = '\0' + VIRTUAL_ID;
// All icons share one API; one representative is enough for the docs.
const ICON_REPRESENTATIVE = 'scale-icon-action-favorite';

const docsJsonPath = () =>
  path.join(
    path.dirname(require.resolve('@telekom/scale-components/package.json')),
    'dist/scale-components.json'
  );

const deprecation = (docsTags = []) => {
  const tag = docsTags.find((t) => t.name === 'deprecated');
  return tag ? tag.text || true : undefined;
};

const slim = (component) => ({
  tag: component.tag,
  docs: component.docs,
  deprecated: deprecation(component.docsTags),
  props: component.props.map((p) => ({
    name: p.name,
    attr: p.attr,
    type: p.type,
    default: p.default,
    required: p.required,
    docs: p.docs,
    deprecated: deprecation(p.docsTags),
  })),
  events: component.events.map((e) => ({
    event: e.event,
    detail: e.detail,
    docs: e.docs,
    deprecated: deprecation(e.docsTags),
  })),
  methods: component.methods.map((m) => ({
    name: m.name,
    signature: m.signature,
    docs: m.docs,
    deprecated: deprecation(m.docsTags),
  })),
  slots: component.slots.map((s) => ({ name: s.name, docs: s.docs })),
  parts: component.parts.map((s) => ({ name: s.name, docs: s.docs })),
  styles: component.styles.map((s) => ({
    name: s.name,
    docs: s.docs,
    annotation: s.annotation,
  })),
});

export function scaleApiPlugin() {
  return {
    name: 'scale-api',
    resolveId(id) {
      return id === VIRTUAL_ID ? RESOLVED_ID : null;
    },
    load(id) {
      if (id !== RESOLVED_ID) return null;
      const file = docsJsonPath();
      this.addWatchFile(file);
      if (!fs.existsSync(file)) {
        throw new Error(
          `${file} is missing. Build @telekom/scale-components before Storybook.`
        );
      }
      const { components } = JSON.parse(fs.readFileSync(file, 'utf8'));
      const api = {};
      for (const component of components) {
        if (
          component.tag.startsWith('scale-icon-') &&
          component.tag !== ICON_REPRESENTATIVE
        ) {
          continue;
        }
        api[component.tag] = slim(component);
      }
      return `export default ${JSON.stringify(api)};`;
    },
  };
}
