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

import { Component, Prop, h, Host } from '@stencil/core';
import classNames from 'classnames';

/**
 * Divider is a thin line that separates content visually.
 * It is horizontal by default; set `vertical` for a vertical line, for example between items in a row.
 * The divider is decorative (`aria-hidden="true"`), so screen readers ignore it.
 *
 * @part base - The wrapper of the line. It sets the padding. It also gets the part name `vertical` when `vertical` is set.
 * @part rule-horizontal - The horizontal line (`<hr>`).
 * @part rule-vertical - The vertical line.
 */
@Component({
  tag: 'scale-divider',
  styleUrl: './divider.css',
  shadow: true,
})
export class Divider {
  /** (optional) If `true`, the divider is a vertical line. The line takes the height of its container (min. height from `--min-height-vertical`). */
  @Prop() vertical?: boolean = false;
  /** (optional) Injected CSS styles */
  @Prop() styles?: string;

  render() {
    return (
      <Host>
        {this.styles && <style>{this.styles}</style>}

        <div
          class={this.getCssClassMap()}
          aria-hidden="true"
          part={classNames('base', this.vertical && 'vertical')}
        >
          {!this.vertical ? (
            <hr class="divider__horizontal" part="rule-horizontal" />
          ) : (
            <span class="divider__vertical" part="rule-vertical" />
          )}
        </div>
      </Host>
    );
  }

  getCssClassMap() {
    return classNames('divider', this.vertical && `divider--vertical`);
  }
}
