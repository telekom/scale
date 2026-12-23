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

// Channel events between the "Usage" toolbar button (manager) and the
// <Usage> block of a docs page (preview).

/** Preview -> manager: `{ available: boolean }`, the docs page has a usage section. */
export const USAGE_AVAILABLE = 'scale/usage-available';

/** Manager -> preview: scroll to the usage section and focus it. */
export const SHOW_USAGE = 'scale/show-usage';
