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
import { DocsContainer } from '@storybook/blocks';
import { useDocsGlobals, useLocale } from './globals.jsx';

// Docs pages without stories do not run story decorators, so the docs
// container applies the color mode picked in the toolbar.
const ColorMode = () => {
  const { colorMode } = useDocsGlobals();
  React.useEffect(() => {
    if (colorMode === 'light' || colorMode === 'dark') {
      document.body.dataset.mode = colorMode;
    }
  }, [colorMode]);
  return null;
};

// Screen readers use the language of the content picked in the toolbar.
const LocaleWrapper = ({ children }) => {
  return <div lang={useLocale()}>{children}</div>;
};

export const ScaleDocsContainer = ({ children, context, ...props }) => (
  <DocsContainer context={context} {...props}>
    <ColorMode />
    <LocaleWrapper>{children}</LocaleWrapper>
  </DocsContainer>
);
