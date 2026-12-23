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

const ScaleModal = stencilComponent('scale-modal', {
  props: {
    // Story default that differs from the component default.
    heading: { type: String, default: 'Today is your lucky day' },
  },
});

export default {
  title: 'Components/Modal',
  component: ScaleModal,
  argTypes: {
    size: {
      control: {
        type: 'select',
        options: ['small', 'default', 'large'],
      },
    },
    alignActions: {
      control: {
        type: 'select',
        options: ['right', 'left'],
      },
    },
    opened: {
      control: {
        disable: true,
      },
    },
    showActions: {
      table: {
        disable: true,
      },
    },
    shortBody: {
      table: {
        disable: true,
      },
    },
    longBody: {
      table: {
        disable: true,
      },
    },
    'scale-before-close': {
      description:
        'It fires on every close attempt. Those events can be one of the event.detail.trigger, such as CLOSE_BUTTON, ESCAPE_KEY or BACKDROP, depending on the action that triggered the event. Calling `event.preventDefault()` will prevent the modal from closing.',
    },
  },
};

const Template = (args, context) => ({
  components: { ScaleModal },
  props: {
    showActions: Boolean,
    shortBody: Boolean,
    longBody: Boolean,
    ...ScaleModal.props,
  },
  data() {
    return {
      isOpen: args.opened,
    };
  },
  methods: {
    scaleClose() {
      this.isOpen = false;
    },
  },
  // Vue 2 resolved <scale-modal> to the registered ScaleModal wrapper, which
  // also provides the named "actions" slot; Vue 3 needs the component name.
  template: `
    <div>
      <ScaleModal
        :heading="heading"
        :size="size"
        :opened="isOpen"
        :duration="duration"
        :close-button-label="closeButtonLabel"
        :close-button-title="closeButtonTitle"
        :omit-close-button="omitCloseButton"
        :align-actions="alignActions"
        :styles="styles"
        :allow-injecting-style-to-body="allowInjectingStyleToBody"
        @scale-close="scaleClose()"
      >
        <template v-if="shortBody">
          <p>Hello. Welcome. What a pleasure it is to have you.</p>
        </template>
        <template v-if="longBody">
          <p>Hello. Welcome. What a pleasure it is to have you.</p>
          <scale-text-field id="text-field" label="Please enter your favorite color" helper-text="Any valid CSS value"></scale-text-field>
          <p>It is not a disaster. It's not a disaster, alright? She's not going to the cops, she's not telling a living soul. You wanna know why? One word: blowback. If she blabs, it'll be a disaster - for her. That DEA brother-in-law? Screwed! You were right under his nose. He'll be lucky if they let him bust glue sniffers at the hobby shop. The kids? Paging Dr. Phil! 'My daddy's a drug dealer and my mommy turned him in!' And the house? Gone! The feds will come in and RICO her and the kids out on the street. Good luck arguing with them on that, noooo. It's not gonna happen. She's bluffing. And she knows it.</p>
          <p>Today's your lucky day. Look around, kiddo - it's all yours. You are now the owner of this fine establishment. Free? Oh ladies, cover your ears. No... not free. Look, hey... this is a squeaky clean, highly profitable (at least potentially), local institution. Look the bottom with favor by the chamber of commerce, better business bureau at three-hundred and twelve thousand dollars, it's a steal.</p>
          <p>Don't you get it? On the outside it's a nail salon right, on the inside it's the best money laundering a growing boy could ask for. Wait, wait! Come back here. Sit. Come on, come on... humor me here for a second. You know you need to launder your money, right? Do you understand the basics of it - placement, layering, integration. Well, you wanna stay out of jail don't ya? You wanna keep your money and your freedom. Cause I got three little letters for ya, I - R - S. If they can get Capone, they can get you.</p>
          <p>What am I eighth grade hall monitor? Current whereabouts? Let me tell you something, Mike. There are rules to this lawyer thing. Attorney client privilege, that's a big one. That's something I provide for you! If I give up Pinkman, then you're gonna be asking, old Saul gives 'em up pretty easy what's to keep him from giving me up? You see, so then, where's the trust?</p>
          <p>Look, let's start with some tough love, alright? Ready for this? Here it goes: you two suck at peddling meth. Period. Good! 'Oh boo-hoo, I won't cook meth anymore!' You're a crybaby! Who needs you?! Hey, I'm unplugging the website, so no more money laundering! How do you like that?!</p>
        </template>
        <template #actions v-if="showActions">
          <scale-button slot="action" variant="secondary" @click="scaleClose">
            Cancel
          </scale-button>
          <scale-button slot="action" @click="scaleClose">
            Primary Action
          </scale-button>
        </template>
      </ScaleModal>
      <scale-button @click="isOpen = true">
        Open Modal
      </scale-button>
    </div>
  `,
});

export const Standard = {
  name: 'Standard',
  args: {
    opened: false,
    showActions: true,
    shortBody: true,
  },
  render: withArgs(Template),
};

export const StandardSmall = {
  name: 'Standard Small',
  args: {
    opened: false,
    size: 'small',
    showActions: true,
    shortBody: true,
  },
  render: withArgs(Template),
};

export const StandardLarge = {
  name: 'Standard Large',
  args: {
    opened: false,
    size: 'large',
    showActions: true,
    shortBody: true,
  },
  render: withArgs(Template),
};

export const NoActions = {
  name: 'No Actions',
  args: {
    opened: false,
    size: 'small',
    showActions: false,
    shortBody: true,
  },
  render: withArgs(Template),
};

export const WithNoBody = {
  name: 'With No Body',
  args: {
    opened: false,
    size: 'small',
    showActions: true,
    shortBody: false,
  },
  render: withArgs(Template),
};

export const ScrollingWithActions = {
  name: 'Scrolling With Actions',
  args: {
    opened: false,
    showActions: true,
    longBody: true,
  },
  render: withArgs(Template),
};
