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
import { DocsContext } from '@storybook/blocks';

// Event name of `GLOBALS_UPDATED` in storybook/internal/core-events.
const GLOBALS_UPDATED = 'globalsUpdated';

const readGlobals = (context) => {
  const store = context && context.store;
  if (!store) return {};
  const source = store.userGlobals || store.globals;
  return (source && source.get && source.get()) || {};
};

/** Current Storybook globals inside a docs page; re-renders on change. */
export function useDocsGlobals() {
  const context = React.useContext(DocsContext);
  const [globals, setGlobals] = React.useState(() => readGlobals(context));
  React.useEffect(() => {
    const channel = context && context.channel;
    if (!channel) return undefined;
    const update = ({ globals: next }) => setGlobals({ ...next });
    channel.on(GLOBALS_UPDATED, update);
    return () => channel.off(GLOBALS_UPDATED, update);
  }, [context]);
  return globals;
}

export function useLocale() {
  const { locale } = useDocsGlobals();
  return locale === 'de' ? 'de' : 'en';
}

/** Inline text in the current language: <T en="Examples" de="Beispiele" /> */
export const T = ({ en, de }) => {
  const locale = useLocale();
  return <>{locale === 'de' ? de : en}</>;
};
