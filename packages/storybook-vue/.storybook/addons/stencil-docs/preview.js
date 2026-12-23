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

// Preview annotations that the preset adds after the renderer's own. The docs
// addon combines `extractArgTypes(component)` with the argTypes of the story
// (the story wins), so a story only declares what differs from the
// component, e.g. a control type or a story-only arg.
// The Controls and ArgTypes blocks call the same function for `subcomponents`
// and for `<ArgTypes of="scale-tag-name" />`.

import { extractArgTypes, extractComponentDescription } from './index.js';

export const parameters = {
  docs: {
    extractArgTypes,
    extractComponentDescription,
  },
};
