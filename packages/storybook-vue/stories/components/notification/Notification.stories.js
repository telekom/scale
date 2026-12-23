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

const ScaleNotification = stencilComponent('scale-notification');

export default {
  title: 'Components/Notification',
  component: ScaleNotification,
  argTypes: {
    heading: {
      control: {
        type: 'text',
      },
    },
    type: {
      options: ['inline', 'banner', 'toast'],
      control: {
        type: 'select',
      },
    },
    variant: {
      options: ['informational', 'warning', 'success', 'danger'],
      control: {
        type: 'select',
      },
    },
    opened: {
      control: {
        type: 'boolean',
      },
    },
    dismissible: {
      control: {
        type: 'boolean',
      },
    },
    delay: {
      control: {
        type: 'number',
      },
    },
    innerAriaLive: {
      control: {
        type: 'text',
      },
      description: 'Deprecated! innerAriaLive has been replaced by innerRole',
    },
    headingLevel: {
      control: {
        type: 'number',
      },
    },
    ariaHeading: {
      control: {
        type: 'text',
      },
    },
    closeButtonLabel: {
      control: {
        type: 'text',
      },
    },
    closeButtonTitle: {
      control: {
        type: 'text',
      },
    },
    'scale-open': {
      description: 'Fires after the notification has been opened',
      table: {
        category: 'Events',
      },
    },
    'scale-before-close': {
      description:
        'Fires on every close attempt. Calling `event.preventDefault()` will prevent the modal from closing',
      table: {
        category: 'Events',
      },
    },
    'scale-close': {
      description: 'Fires after the notification has been closed',
      table: {
        category: 'Events',
      },
    },
  },
  args: { opened: true, dismissible: true, ariaHeading: 'Information:' },
};

const Template = (args, context) => ({
  props: {
    text: String,
    ...ScaleNotification.props,
  },
  template: `
    <div>
      <scale-notification
        :heading="heading"
        :type="type"
        :variant="variant"
        :opened="opened"
        :dismissible="dismissible"
        :aria-heading="ariaHeading"
        :delay="delay"
        :inner-aria-live="innerAriaLive"
        :close-button-label="closeButtonLabel"
        :close-button-title="closeButtonTitle"
      >
        <span v-if="text" slot="text">{{ text }}</span>
      </scale-notification>
    </div>
  `,
});

export const Standard = {
  name: 'Standard',
  args: {
    heading: 'Info notification with icon, title, copytext and close',
    text: 'Lorem ipsum dolor sit amet, consetetur tempordede invidunt ut labore et dolore.',
  },
  render: withArgs(Template),
};

export const Inline = {
  name: 'Inline',
  args: {
    heading: 'Info notification with icon, title and close',
  },
  render: withArgs(Template),
};

export const Banner = {
  name: 'Banner',
  args: {
    heading: 'Success notification with icon, title and close',
    type: 'banner',
    variant: 'success',
    ariaHeading: 'Success:',
  },
  render: withArgs(Template),
};

export const Toast = {
  name: 'Toast',
  args: {
    heading: 'Warning toast headline',
    type: 'toast',
    variant: 'warning',
    text: 'Lorem ipsum dolor sit amet, consetetur tempordede invidunt ut labore et dolore.',
    ariaHeading: 'Warning:',
  },
  render: withArgs(Template),
};

export const ToastStack = {
  name: 'Toast Stack',
  // SB6 did not pass args to this story; its own `delay` and `variant` state
  // must not be shadowed by arg bindings. Scale events reach the Actions
  // panel through the global decorator.
  render: () => ({
    data() {
      return {
        count: 1,
        delay: 0,
        variants: ['informational', 'warning', 'success', 'danger'],
        currentVariant: 0,
      };
    },
    computed: {
      variant() {
        const s = this.variants[this.currentVariant];
        return s.charAt(0).toUpperCase() + s.slice(1);
      },
    },
    template: `
        <div>
          <div ref="stack" class="scl-toast-stack"></div>
          <div style="display: flex; gap: var(--telekom-spacing-unit-x12); align-items: center">
            <scale-button variant="secondary" @click="create">Show</scale-button>
            <scale-slider
              @scale-change="$event => this.delay = $event.target.value"
              label="Delay"
              min="0"
              max="10"
              show-step-marks
              unit="s"
              helper-text="0 means no timeout."
            ></scale-slider>
          </div>
        </div>
      `,
    methods: {
      create() {
        const toast = Object.assign(
          document.createElement('scale-notification'),
          {
            heading: `${this.variant} toast headline #${this.count++}`,
            type: 'toast',
            variant: this.variants[this.currentVariant],
            delay: this.delay === 0 ? undefined : this.delay * 1000,
            dismissible: true,
            opened: false,
            innerHTML:
              '<span slot="text">Lorem ipsum dolor sit amet, consetetur tempordede invidunt ut labore et dolore.</span>',
          }
        );
        const handleClose = () => {
          toast.removeEventListener('scale-close', handleClose);
          toast.remove();
        };
        toast.addEventListener('scale-close', handleClose);
        this.$refs.stack.prepend(toast);
        toast.opened = true;
        this.currentVariant = (this.currentVariant + 1) % this.variants.length;
      },
    },
  }),
};

export const Success = {
  name: 'Success',
  args: {
    heading: 'Success notification with icon and title',
    variant: 'success',
    dismissible: false,
    ariaHeading: 'Success:',
  },
  render: withArgs(Template),
};

export const Informational = {
  name: 'Informational',
  args: {
    heading: 'Informational notification with icon and title',
    variant: 'informational',
    dismissible: false,
  },
  render: withArgs(Template),
};

export const Danger = {
  name: 'Danger',
  args: {
    heading: 'Danger notification with icon and title',
    variant: 'danger',
    dismissible: false,
    ariaHeading: 'Danger:',
  },
  render: withArgs(Template),
};

export const Warning = {
  name: 'Warning',
  args: {
    heading: 'Warning notification with icon and title',
    variant: 'warning',
    dismissible: false,
    ariaHeading: 'Warning:',
  },
  render: withArgs(Template),
};
