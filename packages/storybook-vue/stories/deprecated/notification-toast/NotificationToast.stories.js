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

const ScaleNotificationToast = stencilComponent('scale-notification-toast');

export default {
  title: 'Deprecated Components/Notification Toast',
  component: ScaleNotificationToast,
  argTypes: {
    variant: {
      options: ['error', 'warning', 'success', 'informational'],
      control: {
        type: 'select',
      },
    },
    alignment: {
      options: ['bottom-right', 'bottom-left', 'top-right', 'top-left'],
      control: {
        type: 'select',
      },
    },
  },
  args: { variant: 'informational', alignment: 'top-right' },
};

const Template = (args, { argTypes }) => ({
  props: {
    ...ScaleNotificationToast.props,
  },
  template: `<div style="height: 100px">
    <scale-notification-toast 
      story
      :position-vertical="positionVertical"
      :position-horizontal="positionHorizontal"
      :variant="variant" 
      :alignment="alignment"
      :opened="opened"
      :auto-hide-duration="autoHideDuration"
      :auto-hide="autoHide"
      :close-button-label="closeButtonLabel"
      :close-button-title="closeButtonTitle"
      ><p slot="header">Informational toast headline</p>
    </scale-notification-toast>
    </div>
  `,
});

const TemplateText = (args, { argTypes }) => ({
  props: {
    ...ScaleNotificationToast.props,
  },
  template: `<div style="height: 100px">
    <scale-notification-toast 
      story
      :variant="variant"
      :opened="opened"
      ><p slot="header">Informational toast headline</p>
      <p slot="body">Subheadline goes here.</p>
    </scale-notification-toast>
    </div>
  `,
});

const TemplateLink = (args, { argTypes }) => ({
  props: {
    ...ScaleNotificationToast.props,
  },
  template: `<div style="height: 100px">
    <scale-notification-toast 
      story 
      :variant="variant"
      :opened="opened"
      ><p slot="header">Informational toast headline</p>
      <p slot="link">Link Text</p>
    </scale-notification-toast>
    </div>
  `,
});

export const Standard = {
  name: 'Standard',
  args: {
    opened: true,
  },
  render: withArgs(Template),
};

export const Warning = {
  name: 'Warning',
  args: {
    opened: true,
    variant: 'warning',
  },
  render: withArgs(Template),
};

export const Error = {
  name: 'Error',
  args: {
    opened: true,
    variant: 'error',
  },
  render: withArgs(Template),
};

export const Success = {
  name: 'Success',
  args: {
    opened: true,
    variant: 'success',
  },
  render: withArgs(Template),
};

export const Informational = {
  name: 'Informational',
  args: {
    opened: true,
    variant: 'informational',
  },
  render: withArgs(Template),
};

export const Timeout = {
  name: 'Timeout',
  args: {
    opened: true,
    autoHide: true,
    autHideDuration: '4000',
  },
  render: withArgs(Template),
};

export const WithText = {
  name: 'With Text',
  args: {
    opened: true,
  },
  render: withArgs(TemplateText),
};

export const WithLink = {
  name: 'With Link',
  args: {
    opened: true,
  },
  render: withArgs(TemplateLink),
};
