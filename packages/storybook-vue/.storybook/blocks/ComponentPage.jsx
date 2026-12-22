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

const NAV = {
  en: { examples: 'Examples', api: 'API', usage: 'Usage' },
  de: { examples: 'Beispiele', api: 'API', usage: 'Verwendung' },
};

/**
 * Title of a component page with optional badge and an in-page navigation.
 * <ComponentHeader title="Button" badge="aa" />
 */
export const ComponentHeader = ({
  title,
  badge,
  sections = ['examples', 'api', 'usage'],
}) => {
  const locale = useLocale();
  const badgeImage = badge && BADGES[badge];
  return (
    <>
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
      <nav className="scale-docs-nav" aria-label={title}>
        {sections.map((section, index) => (
          <React.Fragment key={section}>
            {index > 0 && ' · '}
            <a
              href={`#${section}`}
              onClick={(event) => {
                const target = document.getElementById(section);
                if (!target) return;
                event.preventDefault();
                // Move focus too, so keyboard and screen reader users
                // continue from the section they picked.
                if (!target.hasAttribute('tabindex')) {
                  target.setAttribute('tabindex', '-1');
                }
                target.scrollIntoView();
                target.focus({ preventScroll: true });
              }}
            >
              {NAV[locale][section]}
            </a>
          </React.Fragment>
        ))}
      </nav>
    </>
  );
};

/** Heading of the example list: <ExamplesHeading /> */
export const ExamplesHeading = () => {
  const locale = useLocale();
  return <h2 id="examples">{NAV[locale].examples}</h2>;
};
