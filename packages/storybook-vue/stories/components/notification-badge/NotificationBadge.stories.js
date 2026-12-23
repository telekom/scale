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

import { withArgs } from '../../../.storybook/story-helpers.js';
import { stencilComponent } from '../../../.storybook/addons/stencil-docs/vue.js';

const ScaleNotificationBadge = stencilComponent('scale-notification-badge');

export default {
  title: 'Components/Notification Badge',
  component: ScaleNotificationBadge,
  argTypes: {},
};

const IconTemplate = (args, { argTypes }) => ({
  props: {
    label: String,
    ...ScaleNotificationBadge.props,
  },
  template: `
    <scale-notification-badge
      :type="type"
      :label="label"
    ><scale-icon-user-file-user></scale-icon-user-file-user></scale-notification-badge>
  `,
});

const TextTemplate = (args, { argTypes }) => ({
  props: {
    label: String,
    ...ScaleNotificationBadge.props,
  },
  template: `
    <scale-notification-badge
      :type="type"
      :label="label"
      :max-characters="maxCharacters"
      :click-handler="clickHandler"
    ><b>Service</b></scale-notification-badge>
  `,
});

export const Standard = {
  name: 'Standard',
  args: {},
  render: withArgs(IconTemplate),
};

export const Icon = {
  name: 'Icon',
  args: {
    type: 'icon',
  },
  render: withArgs(IconTemplate),
};

export const Text = {
  name: 'Text',
  args: {
    type: 'text',
  },
  render: withArgs(TextTemplate),
};

export const LabelIcon = {
  name: 'Label icon',
  args: {
    type: 'icon',
    label: '1000000',
  },
  render: withArgs(IconTemplate),
};

export const LabelText = {
  name: 'Label text',
  args: {
    type: 'text',
    label: '1000',
  },
  render: withArgs(TextTemplate),
};
