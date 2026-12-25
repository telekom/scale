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
 * Card is a container with a raised surface. It groups content about one topic.
 * If you set `to`, the whole card becomes a link (`<a>`). In that case, do not put buttons or links inside the card.
 * Without `to`, the card is a `<div>` with `role="group"`.
 *
 * @slot - The content of the card.
 * @part border - The outer wrapper. It has a transparent border for high contrast mode.
 * @part base - The card element (`<a>` or `<div>`). It also gets the part name `interactive` when `to` is set.
 * @part body - The inner wrapper around the slotted content. It sets the padding.
 */
@Component({
  tag: 'scale-card',
  styleUrl: 'card.css',
  shadow: true,
})
export class Card {
  /** (optional) URL of the link. When set, the whole card is a link and shows hover, focus and pressed states. */
  @Prop() to?: string = '';
  /** (optional) Accessible name of the card (`aria-label`). For a link card, it replaces the text content as the link name. Set it when the content does not describe the link target well. */
  @Prop() label?: string = '';
  /** (optional) The `target` of the link (for example `_blank`). Used only with `to`. */
  @Prop() target?: string = '_self';
  /** (optional) The `rel` of the link (for example `noopener noreferrer`). Used only with `to`. */
  @Prop() rel?: string = '';
  /** (optional) Injected CSS styles */
  @Prop() styles?: string;

  render() {
    const Tag = !!this.to ? 'a' : 'div';

    return (
      <Host>
        {this.styles && <style>{this.styles}</style>}
        <div class="card-border" part="border">
          <Tag
            class={this.getCssClassMap()}
            part={classNames('base', !!this.to && 'interactive')}
            {...(!this.to ? { role: 'group' } : {})}
            {...(!!this.to ? { href: this.to } : {})}
            {...(!!this.target ? { target: this.target } : {})}
            {...(!!this.rel ? { rel: this.rel } : {})}
            {...(!!this.label ? { ['aria-label']: this.label } : {})}
          >
            <div class="card__body" part="body">
              <slot />
            </div>
          </Tag>
        </div>
      </Host>
    );
  }

  getCssClassMap() {
    return classNames('card', !!this.to && 'card--interactive');
  }
}
