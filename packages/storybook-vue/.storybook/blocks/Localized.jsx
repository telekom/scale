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

import React from 'react';
import { Markdown } from '@storybook/blocks';
import { useLocale } from './globals.jsx';

// The usage markdown starts with the same title block as the docs page:
// <div ...><h1>Name</h1><img .../></div>. Remove it inside the docs page.
const LEADING_TITLE =
  /^\s*(<div[^>]*>\s*<h1>[\s\S]*?<\/h1>[\s\S]*?<\/div>|#\s[^\n]*)\s*/;

export const stripTitle = (markdown = '') =>
  markdown.replace(LEADING_TITLE, '');

// Moves markdown headings one level down (outside code fences), so they fit
// below the "Usage" section heading.
export const demoteHeadings = (markdown = '') => {
  let fence = false;
  return markdown
    .split('\n')
    .map((line) => {
      if (/^\s*```/.test(line)) fence = !fence;
      return !fence && /^#{1,5} /.test(line) ? `#${line}` : line;
    })
    .join('\n');
};

/** Markdown in the current language: <LocalizedMarkdown en={en} de={de} /> */
export const LocalizedMarkdown = ({ en, de, withoutTitle = false }) => {
  const locale = useLocale();
  const text = (locale === 'de' ? de : en) || en || '';
  return <Markdown>{withoutTitle ? stripTitle(text) : text}</Markdown>;
};

/** Children in the current language: <Localized en={<p>…</p>} de={<p>…</p>} /> */
export const Localized = ({ en, de }) => {
  const locale = useLocale();
  return <>{locale === 'de' ? de : en}</>;
};

/**
 * The non-interactive usage guidelines of a component, from its markdown
 * files (`<component>.md` and `<component>_de.md`). Shown as static text and
 * images: no canvas, no controls.
 */
export const Usage = ({ en, de }) => {
  const locale = useLocale();
  const text = demoteHeadings(
    stripTitle((locale === 'de' ? de : en) || en || '')
  );
  return (
    <section className="scale-docs-section scale-docs-usage" id="usage">
      <h2>{locale === 'de' ? 'Verwendung' : 'Usage'}</h2>
      <div className="scale-docs-usage-content">
        <Markdown>{text}</Markdown>
      </div>
    </section>
  );
};
