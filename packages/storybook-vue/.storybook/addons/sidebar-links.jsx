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

// External links (e.g. the contact mail address) at the bottom of the sidebar,
// in the current language. Configured in sidebar-links.json.

import React from 'react';
import { addons, types, useGlobals } from '@storybook/manager-api';
import { styled } from '@storybook/theming';
import sidebarLinks from '../../sidebar-links.json';

const Links = styled.div({
  display: 'flex',
  flexDirection: 'column',
  gap: 4,
  padding: '8px 20px 16px',
  fontSize: 16,
});

const SidebarLinks = () => {
  const [{ locale }] = useGlobals();
  const links = sidebarLinks[locale === 'de' ? 'de' : 'en'] || [];
  return (
    <Links id="sidebar-links">
      {links.map((link) => (
        <a
          key={link.href}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
        >
          {link.title}
        </a>
      ))}
    </Links>
  );
};

export const registerSidebarLinks = () => {
  addons.register('@telekom/scale-sidebar-links', () => {
    addons.add('@telekom/scale-sidebar-links/bottom', {
      type: types.experimental_SIDEBAR_BOTTOM,
      render: () => <SidebarLinks />,
    });
  });
};
