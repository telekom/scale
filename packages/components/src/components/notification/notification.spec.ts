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

import { describe, it, expect } from 'vitest';
import { render } from '@stencil/vitest';
import './notification';

// Note: these tests render <scale-notification-toast>, which is not a registered
// component (the component is <scale-notification>). The tag stays un-upgraded,
// so do not wait for it to be defined. Kept as in the Jest version.
describe('Notification ', () => {
  it('should match snapshot', async () => {
    const page = await render<any>(
      `<scale-notification-toast opened></scale-notification-toast>`,
      { clearStage: true, waitForReady: false }
    );
    expect(page.root).toMatchSnapshot();
  });
  it('should match snapshot, type=banner', async () => {
    const page = await render<any>(
      `<scale-notification-toast opened type="banner"></scale-notification-toast>`,
      { clearStage: true, waitForReady: false }
    );
    expect(page.root).toMatchSnapshot();
  });
  it('should match snapshot, type=toast', async () => {
    const page = await render<any>(
      `<scale-notification-toast opened type="toast"></scale-notification-toast>`,
      { clearStage: true, waitForReady: false }
    );
    expect(page.root).toMatchSnapshot();
  });
});
