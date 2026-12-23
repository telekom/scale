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

const ScaleDivider = stencilComponent('scale-divider');

export default {
  title: 'Components/Divider',
  component: ScaleDivider,
  argTypes: {},
};

const ICON =
  'M16.471,8.321 L12.613594,0.502886112 L8.755,8.321 L0.126435258,9.57533801 L6.37,15.66 L4.89610548,24.2548735 L12.613,20.197 L20.3310826,24.2548735 L18.856,15.66 L25.1007528,9.57533801 L16.471,8.321 Z M9.41891527,9.23556376 L12.613,2.761 L15.8082728,9.23556376 L22.951,10.273 L17.7826928,15.3122039 L19.003,22.427 L12.613594,19.067774 L6.223,22.427 L7.44449521,15.3122039 L2.275,10.273 L9.41891527,9.23556376 Z';

const Template = (args, { argTypes }) => ({
  components: { ScaleDivider },
  props: ScaleDivider.props,
  template: `
    <scale-divider
      :vertical="vertical"
      :styles="styles"
    >
    </scale-divider>
  `,
});

export const Standard = {
  name: 'Standard',
  args: {},
  render: withArgs(Template),
};

export const Vertical = {
  name: 'Vertical',
  args: {
    vertical: true,
    styles: `
        .divider--vertical {
          height: 150px !important
        }`,
  },
  render: withArgs(Template),
};
