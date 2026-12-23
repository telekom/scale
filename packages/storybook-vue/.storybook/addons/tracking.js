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

// Matomo page tracking for each story or docs page (see manager-head.html).

import { addons } from '@storybook/manager-api';

const STORY_CHANGED = 'storyChanged';

export const registerTracking = () => {
  addons.register('@telekom/scale-tracking', (api) => {
    api.on(STORY_CHANGED, (id) => {
      const paq = window._paq;
      if (!paq) return;
      const content = document.getElementById('storybook-preview-iframe');
      paq.push(['setDocumentTitle', id]);
      paq.push(['trackPageView']);
      paq.push(['MediaAnalytics::scanForMedia', content]);
      paq.push(['FormAnalytics::scanForForms', content]);
      paq.push(['trackContentImpressionsWithinNode', content]);
      paq.push(['enableLinkTracking']);
    });
  });
};
