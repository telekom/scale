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

const ScaleAccordion = stencilComponent('scale-accordion');

export default {
  title: 'Components/Accordion',
  component: ScaleAccordion,
  subcomponents: {
    'scale-collapsible': 'scale-collapsible',
  },
  argTypes: {
    dependent: {
      control: { type: 'boolean' },
    },
    expanded: {
      control: { type: 'boolean' },
    },
  },
  args: { dependent: false, expanded: false },
};

const Template = (args, { argTypes }) => ({
  components: { ScaleAccordion },
  props: {
    ...ScaleAccordion.props,
  },
  template: `
    <scale-accordion
      :styles="styles"
      :dependent="dependent"
      :expanded="expanded"
      :heading-level="headingLevel"
      :icon-location="iconLocation"
    >
      <scale-collapsible>
        <span slot="heading">Leo integer malesuada nunc vel risus</span>
        <p>Freegan kinfolk <scale-link href="/">farm-to-table humblebrag cred</scale-link>, hammock bespoke small batch pabst. 90's tumblr whatever direct trade, organic master cleanse copper mug schlitz palo santo bushwick ethical pop-up chambray portland. Sartorial austin iceland street art, pug asymmetrical marfa mustache mumblecore. Shoreditch raclette knausgaard, swag enamel pin food truck everyday carry 3 wolf moon.</p>
      </scale-collapsible>
      <scale-collapsible>
        <span slot="heading">Dolor purus non enim</span>
        <p>Bespoke austin pork belly yuccie pop-up. <scale-link href="/">Before they sold out</scale-link> YOLO kickstarter scenester meggings echo park aesthetic. Thundercats post-ironic wayfarers microdosing etsy hashtag seitan photo booth bitters.</p>
      </scale-collapsible>
      <scale-collapsible>
        <span slot="heading">Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam</span>
        <p>Biodiesel chia af hoodie tumeric bespoke letterpress man bun fashion axe helvetica brunch godard cray viral prism. Street art tattooed bitters, ugh four loko selfies you probably haven't heard of them locavore bushwick. Tattooed 90's kinfolk, banh mi umami banjo palo santo cliche. Cray wolf godard skateboard celiac taxidermy tacos offal.</p>
      </scale-collapsible>
    </scale-accordion>
  `,
});

export const Standard = {
  name: 'Standard',
  render: withArgs(Template),
};

export const Dependent = {
  name: 'Dependent',
  args: {
    dependent: true,
  },
  render: withArgs(Template),
};

export const Expanded = {
  name: 'Expanded',
  args: {
    expanded: true,
  },
  render: withArgs(Template),
};

export const HeadingLevel = {
  name: 'Heading Level',
  args: {
    headingLevel: 3,
  },
  render: withArgs(Template),
};
