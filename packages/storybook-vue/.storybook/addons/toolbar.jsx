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

// Toolbar switches for the documentation language (English / Deutsch) and the
// color mode (Light / Dark). Both choices persist in localStorage, as before.
// On a docs page with a usage section, a "Usage" button scrolls to it.

import React from 'react';
import {
  addons,
  types,
  useGlobals,
  useStorybookApi,
} from '@storybook/manager-api';
import { IconButton, Separator } from '@storybook/components';
import translations from '../../translations.json';
import { SHOW_USAGE, USAGE_AVAILABLE } from './usage-events.js';

const LOCALE_KEY = 'persistedLocale';
const COLOR_MODE_KEY = 'persistedColorMode';

const read = (key, fallback) => {
  try {
    const value = window.localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch (e) {
    return fallback;
  }
};
const write = (key, value) => {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    // Storage can be unavailable (private mode); the switch still works.
  }
};

// Pages with a Scale component that does not support dark mode.
const LIGHT_ONLY = [
  'new-release-sketch-library-update',
  'setup-info-getting-started-for-designers',
];

const labels = new Map(translations.map((t) => [t.id, t]));

// Small store for the language, so sidebar labels re-render on a switch.
let currentLocale = read(LOCALE_KEY, 'en');
const listeners = new Set();
const setLocale = (locale) => {
  currentLocale = locale;
  listeners.forEach((listener) => listener());
};
const subscribe = (listener) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

const Label = ({ item }) => {
  const locale = React.useSyncExternalStore(subscribe, () => currentLocale);
  const translation = labels.get(item.id);
  return <>{(translation && translation[locale]) || item.name}</>;
};

/** Sidebar label in the current language (see translations.json). */
export const translateLabel = (item) =>
  labels.has(item.id) ? <Label item={item} /> : item.name;

const Switch = ({ options, value, onChange, title }) => (
  <>
    {options.map((option) => (
      <IconButton
        key={option.value}
        active={value === option.value}
        title={`${title}: ${option.label}`}
        aria-pressed={value === option.value}
        onClick={() => onChange(option.value)}
      >
        {option.label}
      </IconButton>
    ))}
  </>
);

const LanguageTool = () => {
  const [globals, updateGlobals] = useGlobals();
  const locale = globals.locale;

  // Apply the persisted language once the preview has reported its globals.
  const applied = React.useRef(false);
  React.useEffect(() => {
    if (applied.current || locale === undefined) return;
    applied.current = true;
    const persisted = read(LOCALE_KEY, 'en');
    if (locale !== persisted) updateGlobals({ locale: persisted });
  }, [locale]);

  React.useEffect(() => {
    if (locale && locale !== currentLocale) setLocale(locale);
  }, [locale]);

  return (
    <Switch
      title="Language"
      value={locale}
      options={[
        { value: 'en', label: 'English' },
        { value: 'de', label: 'Deutsch' },
      ]}
      onChange={(next) => {
        write(LOCALE_KEY, next);
        updateGlobals({ locale: next });
      }}
    />
  );
};

const ColorModeTool = () => {
  const [globals, updateGlobals] = useGlobals();
  const api = useStorybookApi();
  const storyId = api.getUrlState().storyId || '';
  const lightOnly = LIGHT_ONLY.some((id) => storyId.startsWith(id));
  const colorMode = globals.colorMode;

  // `colorMode` has no initial value, so iframe-only views (visual tests)
  // follow prefers-color-scheme. Once the preview reported its globals
  // (`locale` is set), apply the persisted mode.
  React.useEffect(() => {
    if (globals.locale === undefined) return;
    const persisted = read(COLOR_MODE_KEY, 'light');
    const wanted = lightOnly ? 'light' : persisted;
    if (colorMode !== wanted) updateGlobals({ colorMode: wanted });
  }, [lightOnly, globals.locale, colorMode === undefined]);

  return (
    <Switch
      title="Color mode"
      value={colorMode}
      options={[
        { value: 'light', label: 'Light' },
        { value: 'dark', label: 'Dark' },
      ]}
      onChange={(next) => {
        write(COLOR_MODE_KEY, next);
        updateGlobals({ colorMode: lightOnly ? 'light' : next });
      }}
    />
  );
};

// Small store: does the current docs page have a usage section?
// The <Usage> block of the preview reports it (see usage-events.js).
let usageAvailable = false;
const usageListeners = new Set();
const setUsageAvailable = (available) => {
  usageAvailable = available;
  usageListeners.forEach((listener) => listener());
};
const subscribeUsage = (listener) => {
  usageListeners.add(listener);
  return () => usageListeners.delete(listener);
};

const UsageTool = () => {
  const api = useStorybookApi();
  const [globals] = useGlobals();
  const available = React.useSyncExternalStore(
    subscribeUsage,
    () => usageAvailable
  );
  if (!available) return null;
  const label = globals.locale === 'de' ? 'Verwendung' : 'Usage';
  return (
    <>
      <Separator />
      <IconButton title={label} onClick={() => api.emit(SHOW_USAGE)}>
        {label}
      </IconButton>
    </>
  );
};

export const registerToolbar = () => {
  addons.register('@telekom/scale-toolbar', (api) => {
    api.on(USAGE_AVAILABLE, ({ available }) => setUsageAvailable(available));

    addons.add('@telekom/scale-toolbar/color-mode', {
      type: types.TOOL,
      title: 'Color mode',
      match: () => true,
      render: () => (
        <>
          <Separator />
          <ColorModeTool />
        </>
      ),
    });
    addons.add('@telekom/scale-toolbar/language', {
      type: types.TOOL,
      title: 'Language',
      match: () => true,
      render: () => (
        <>
          <Separator />
          <LanguageTool />
        </>
      ),
    });
    addons.add('@telekom/scale-toolbar/usage', {
      type: types.TOOL,
      title: 'Usage',
      match: ({ viewMode }) => viewMode === 'docs',
      render: () => <UsageTool />,
    });
  });
};
