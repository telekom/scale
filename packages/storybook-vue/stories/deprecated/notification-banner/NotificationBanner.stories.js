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

const ScaleNotificationBanner = stencilComponent('scale-notification-banner');

export default {
  title: 'Deprecated Components/Notification Banner',
  component: ScaleNotificationBanner,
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
    ...ScaleNotificationBanner.props,
    heading: String,
    text: String,
    link: String,
  },
  template: `
    <scale-notification-banner   
      :variant="variant"
      :dismissible="dismissible"
      :auto-hide-duration="autoHideDuration"
      :auto-hide="autoHide"
      :opened="opened"
      :close-button-label="closeButtonLabel"
      :close-button-title="closeButtonTitle"
    >
      {{ heading }} 
      <p v-if="text">{{ text }}</p>
      <p v-if="link">{{ link }}</p>
    </scale-notification-banner>
  `,
});

const TextTemplate = (args, { argTypes }) => ({
  props: {
    ...ScaleNotificationBanner.props,
  },
  template: `
    <scale-notification-banner opened>
      Notification text goes here.
      <p slot="text">Here you can add some more text.</p>
    </scale-notification-banner>
  `,
});

const LinkTemplate = (args, { argTypes }) => ({
  props: {
    ...ScaleNotificationBanner.props,
    text: String,
  },
  template: `
    <scale-notification-banner opened>
      Notification text goes here.
      <p v-if="text">{{ text }}</p>
      <p slot="link">Link text</p>
    </scale-notification-banner>
  `,
});

const LinkTextTemplate = (args, { argTypes }) => ({
  props: {
    ...ScaleNotificationBanner.props,
    text: String,
  },
  template: `
    <scale-notification-banner opened>
      Notification text goes here.
      <p slot="text">Here you can add some more text</p>
      <p slot="link">Link text</p>
    </scale-notification-banner>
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
  },
  render: withArgs(TextTemplate),
};

export const WithLink = {
  name: 'With Link',
  args: {
    opened: true,
  },
  render: withArgs(LinkTemplate),
};

export const WithLinkAndText = {
  name: 'With Link and Text',
  args: {
    opened: true,
  },
  render: withArgs(LinkTextTemplate),
};
