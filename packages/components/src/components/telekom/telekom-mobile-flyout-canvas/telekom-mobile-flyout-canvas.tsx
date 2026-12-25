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

import { Component, Element, Event, h, Host, Prop } from '@stencil/core';
import { HTMLStencilElement } from '@stencil/core/internal';
import { emitEvent } from '../../../utils/utils';

// TODO I wonder if we need the `mobile-` prefix for the slots if this is a different component from `telekom-header`
// TODO try and find a better name for mobile-bottom slot?

/**
 * The layout of the mobile navigation in `scale-telekom-header`: a heading with the app name, a close button, and slots for the navigation lists.
 * Put it in a `scale-telekom-nav-flyout` with `variant="mobile"`. Put a `scale-telekom-mobile-menu` in the `mobile-main-nav` slot.
 * The close button fires `scale-close-nav-flyout`; the parent `scale-telekom-nav-flyout` then closes.
 *
 * @slot heading - Replaces the default heading (an `h2` with the app name).
 * @slot close-icon - Replaces the default close icon.
 * @slot row - Replaces all the `mobile-*` slots and the meta area with your own content.
 * @slot mobile-before-main-nav - Content before the main navigation, for example a language switcher.
 * @slot mobile-main-nav - The main navigation, normally a `scale-telekom-mobile-menu`.
 * @slot mobile-after-main-nav - Content after the main navigation.
 * @slot mobile-meta-nav-external - External meta links, for example a `scale-telekom-nav-list` with `variant="meta-nav-external"`.
 * @slot mobile-meta-nav - Meta links, for example a `scale-telekom-nav-list` with `variant="meta-nav"`.
 * @slot mobile-lang-switcher - Language links, for example a `scale-telekom-nav-list` with `variant="lang-switcher"`.
 * @slot mobile-bottom - Content at the bottom.
 * @part base - The container of the component.
 * @part header - The row with the heading and the close button.
 * @part heading - The default `h2` heading.
 * @part close-button - The close button (an `a` element).
 * @part body - The container of the navigation slots.
 * @part meta - The container of the meta navigation and language switcher slots.
 */
@Component({
  tag: 'scale-telekom-mobile-flyout-canvas',
  styleUrl: 'telekom-mobile-flyout-canvas.css',
  shadow: true,
})
export class TelekomMobileFlyoutCanvas {
  @Element() hostElement: HTMLStencilElement;

  /** (optional) App name shown in the heading. Use the same value as `app-name` of `scale-telekom-header`. */
  @Prop() appName?: string;
  /** (optional) URL of the app name link. If not set (and `appNameClick` is not set), the app name is plain text. */
  @Prop() appNameLink?: string;
  /** (optional) Click handler function of the app name link, for example for router navigation. Set it as a property, not as an attribute. */
  @Prop() appNameClick?: any;
  /** (optional) Accessible label of the close button. Change it to translate the text. */
  @Prop() closeButtonLabel?: string = 'Close';
  /** (optional) Tooltip (`title`) of the close button. */
  @Prop() closeButtonTitle?: string | null = null;

  /** Fires when the user clicks the close button. `detail`: `{ originalEvent }`, the click event. The parent `scale-telekom-nav-flyout` closes when it gets this event. */
  @Event({ eventName: 'scale-close-nav-flyout' }) scaleCloseNavFlyout;

  get appNameHref(): string | undefined {
    if (this.appNameLink) {
      return this.appNameLink;
    }

    if (typeof this.appNameClick === 'function') {
      return 'javascript:void(0);';
    }

    return undefined;
  }

  render() {
    return (
      <Host>
        <div part="base">
          <div part="header">
            <slot name="heading">
              <h2 part="heading">
                {this.appNameHref ? (
                  <a
                    href={this.appNameHref}
                    onClick={
                      typeof this.appNameClick === 'function'
                        ? this.appNameClick
                        : undefined
                    }
                  >
                    {this.appName}
                  </a>
                ) : (
                  this.appName
                )}
              </h2>
            </slot>
            <a
              href="javascript:void(0)"
              onClick={(event) => {
                event.preventDefault();
                emitEvent(this, 'scale-close-nav-flyout', {
                  originalEvent: event,
                });
              }}
              title={this.closeButtonTitle}
              aria-label={this.closeButtonLabel}
              part="close-button"
            >
              <slot name="close-icon">
                <scale-icon-action-close decorative size={20} />
              </slot>
            </a>
          </div>
          <div part="body">
            <slot name="row">
              <slot name="mobile-before-main-nav"></slot>
              <slot name="mobile-main-nav"></slot>
              <slot name="mobile-after-main-nav"></slot>
              <div part="meta">
                <div>
                  <slot name="mobile-meta-nav-external"></slot>
                  <slot name="mobile-meta-nav"></slot>
                </div>
                <div>
                  <slot name="mobile-lang-switcher"></slot>
                </div>
              </div>
              <slot name="mobile-bottom"></slot>
            </slot>
          </div>
        </div>
      </Host>
    );
  }
}
