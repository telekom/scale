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

import { addons } from '@storybook/manager-api';
import scaleTheme from './scaleTheme.js';
import { registerToolbar, translateLabel } from './addons/toolbar.jsx';
import { registerSidebarLinks } from './addons/sidebar-links.jsx';
import { registerTracking } from './addons/tracking.js';

addons.setConfig({
  theme: scaleTheme,
  sidebar: {
    renderLabel: translateLabel,
  },
});

registerToolbar();
registerSidebarLinks();
registerTracking();
