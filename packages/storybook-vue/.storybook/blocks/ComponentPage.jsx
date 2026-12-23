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
import { useLocale } from './globals.jsx';

const BADGES = {
  aa: { src: 'assets/aa.png', alt: 'Accessible AA' },
  beta: { src: 'assets/beta.png', alt: 'Beta' },
  deprecated: { src: 'assets/deprecated.png', alt: 'Deprecated Component' },
};

const EXAMPLES = { en: 'Examples', de: 'Beispiele' };

/**
 * Title of a component page with an optional badge.
 * <ComponentHeader title="Button" badge="aa" />
 * The link to the usage section is the "Usage" button in the toolbar.
 */
export const ComponentHeader = ({ title, badge }) => {
  const badgeImage = badge && BADGES[badge];
  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        width: '100%',
      }}
    >
      <h1>{title}</h1>
      {badgeImage && <img src={badgeImage.src} alt={badgeImage.alt} />}
    </div>
  );
};

/** Heading of the example list: <ExamplesHeading /> */
export const ExamplesHeading = () => {
  const locale = useLocale();
  return <h2 id="examples">{EXAMPLES[locale]}</h2>;
};
