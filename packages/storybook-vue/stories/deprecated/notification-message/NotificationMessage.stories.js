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

const ScaleNotificationMessage = stencilComponent('scale-notification-message');

export default {
  title: 'Deprecated Components/Notification Message',
  component: ScaleNotificationMessage,
  argTypes: {
    variant: {
      options: ['error', 'warning', 'success', 'informational'],
      control: {
        type: 'select',
      },
    },
  },
  args: { variant: 'informational' },
};

const Template = (args, { argTypes }) => ({
  props: {
    ...ScaleNotificationMessage.props,
    heading: String,
    text: String,
  },
  template: `
    <scale-notification-message   
      :variant="variant"
      :dismissible="dismissible"
      :auto-hide-duration="autoHideDuration"
      :auto-hide="autoHide"
      :opened="opened"
      :close-button-label="closeButtonLabel"
      :close-button-title="closeButtonTitle"
    >
      {{ heading }} 
      <p v-if="text" slot="text">{{ text }}</p>
    </scale-notification-message>
  `,
});

export const Standard = {
  name: 'Standard',
  args: {
    opened: true,
    heading: 'Notification text goes here',
  },
  render: withArgs(Template),
};

export const Warning = {
  name: 'Warning',
  args: {
    opened: true,
    variant: 'warning',
    heading: 'Notification text goes here',
  },
  render: withArgs(Template),
};

export const Error = {
  name: 'Error',
  args: {
    opened: true,
    variant: 'error',
    heading: 'Notification text goes here',
  },
  render: withArgs(Template),
};

export const Success = {
  name: 'Success',
  args: {
    opened: true,
    variant: 'success',
    heading: 'Notification text goes here',
  },
  render: withArgs(Template),
};

export const Informational = {
  name: 'Informational',
  args: {
    opened: true,
    variant: 'informational',
    heading: 'Notification text goes here',
  },
  render: withArgs(Template),
};

export const Dismissible = {
  name: 'Dismissible',
  args: {
    opened: true,
    dismissible: true,
    heading: 'Notification text goes here',
  },
  render: withArgs(Template),
};

export const Timeout = {
  name: 'Timeout',
  args: {
    opened: true,
    autoHideDuration: 4000,
    autoHide: true,
    heading: 'Notification text goes here',
  },
  render: withArgs(Template),
};

export const WithText = {
  name: 'With Text',
  args: {
    opened: true,
    heading: 'Notification text goes here',
    text: 'Here you can add some more text',
  },
  render: withArgs(Template),
};
