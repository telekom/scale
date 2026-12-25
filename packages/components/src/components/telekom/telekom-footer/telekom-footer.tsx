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

import { Component, h, Host, Element } from '@stencil/core';
import { HTMLStencilElement, Prop } from '@stencil/core/internal';
import cx from 'classnames';

/**
 * The Telekom page footer. Put one `scale-telekom-footer-content` element inside it.
 * The `standard` type has a dark background with the logo. The `minimal` type has a light background and no logo.
 * The component has no shadow DOM. It styles the `a`, `span` and `ul[slot="navigation"]` elements in the footer content.
 *
 * @slot - One `scale-telekom-footer-content` element.
 */
@Component({
  tag: 'scale-telekom-footer',
  styleUrl: 'telekom-footer.css',
  shadow: false,
})
export class TelekomFooter {
  @Element() hostElement: HTMLStencilElement;
  /** (optional) Footer style: `standard` (dark background with logo) or `minimal` (light background, no logo, less space). */
  @Prop({ reflect: true }) type: 'standard' | 'minimal' = 'standard';
  render() {
    return (
      <Host
        class={cx('scale-telekom-footer', {
          // slim: this.type === 'minimal',
        })}
      >
        <slot></slot>
      </Host>
    );
  }
}
