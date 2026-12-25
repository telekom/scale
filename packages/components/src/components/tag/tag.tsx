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

import {
  Component,
  Element,
  Event,
  EventEmitter,
  h,
  Host,
  Prop,
} from '@stencil/core';
import classNames from 'classnames';
import { emitEvent } from '../../utils/utils';

/**
 * Tag is a small label that shows a category, a status or a keyword.
 * A tag can be a link (`href`) or dismissable (`dismissable`); otherwise it is static text.
 * A static tag sets its text as `aria-label` on the host, if you do not set one.
 *
 * @slot - The text of the tag.
 * @part base - The tag element (`<a>` with `href`, else `<span>`). It also gets the part names `size-<size>`, `type-<type>`, `color-<color>`, `link`, `dismissable` and `disabled`, according to the props.
 * @part button-dismissable - The dismiss button. Only present when `dismissable` is `true`.
 * @part icon-dismissable - The close icon in the dismiss button.
 */
@Component({
  tag: 'scale-tag',
  styleUrl: './tag.css',
  shadow: true,
})
export class Tag {
  @Element() hostElement!: HTMLElement;

  /** (optional) Set `small` for a smaller tag. If not set, the tag has the default size. */
  @Prop() size?: 'small';
  /** (optional) Color intensity: `standard` (light background) or `strong` (saturated background). */
  @Prop() type?: 'standard' | 'strong' = 'standard';
  /** (optional) Color of the tag: `standard`, `cyan`, `yellow`, `green`, `orange`, `red`, `violet`, `brown`, `olive` or `teal`. The values `black` and `dismissable` exist in the type but have no styles. Do not use color as the only way to give information. */
  @Prop() color?:
    | 'cyan'
    | 'yellow'
    | 'green'
    | 'orange'
    | 'red'
    | 'violet'
    | 'brown'
    | 'olive'
    | 'teal'
    | 'black'
    | 'dismissable'
    | 'standard' = 'standard';
  /** (optional) URL of a link. When set (and the tag is not disabled), the tag renders an `<a>` element. */
  @Prop() href?: string = '';
  /** (optional) The `target` of the link (for example `_blank`). Used only with `href`. */
  @Prop() target?: string = '_self';
  /** (optional) If `true`, the tag shows a dismiss button that fires `scale-close`. */
  @Prop() dismissable?: boolean = false;
  /** (optional) If `true`, the tag looks disabled. A link tag renders as plain text, and the dismiss button is disabled. The host gets `aria-disabled="true"`. */
  @Prop() disabled?: boolean = false;
  /** (optional) Accessible name (`aria-label`) of the dismiss button. Translate it for your language, for example "Remove filter". */
  @Prop() dismissText?: string = 'dismiss';
  /** (optional) Injected CSS styles */
  @Prop() styles?: string;

  /** Fires when the user clicks the dismiss button. It does not fire when the tag is disabled. `detail` is the original mouse event. The component does not remove itself; remove the tag in your handler. */
  @Event({ eventName: 'scale-close' }) scaleClose: EventEmitter<MouseEvent>;

  private generatedAriaLabel?: string;

  componentDidLoad() {
    this.syncReadonlyAccessibility();
  }

  componentDidUpdate() {
    this.syncReadonlyAccessibility();
  }

  componentWillUpdate() {}
  disconnectedCallback() {}

  handleClose = (event: MouseEvent) => {
    event.preventDefault();
    event.stopPropagation();
    if (this.disabled) {
      return;
    }
    emitEvent(this, 'scale-close', event);
  };

  render() {
    const TagElement = !!this.href && !this.disabled ? 'a' : 'span';
    const linkProps = !!this.href
      ? {
          href: this.href,
          target: this.target,
        }
      : {};

    return (
      <Host aria-disabled={this.disabled ? 'true' : null}>
        {this.styles && <style>{this.styles}</style>}

        <TagElement
          part={this.getBasePartMap()}
          class={this.getCssClassMap()}
          {...linkProps}
        >
          <slot onSlotchange={this.syncReadonlyAccessibility} />

          {this.dismissable && (
            <button
              part="button-dismissable"
              disabled={this.disabled}
              aria-label={this.dismissText}
              onClick={this.handleClose}
            >
              <scale-icon-action-close part="icon-dismissable" size={16} />
            </button>
          )}
        </TagElement>
      </Host>
    );
  }

  getBasePartMap() {
    return this.getCssOrBasePartMap('basePart');
  }

  getCssClassMap() {
    return this.getCssOrBasePartMap('css');
  }

  getCssOrBasePartMap(mode: 'basePart' | 'css') {
    const component = 'tag';
    const prefix = mode === 'basePart' ? '' : `${component}--`;

    return classNames(
      mode === 'basePart' ? 'base' : component,
      this.size && `${prefix}size-${this.size}`,
      this.type && `${prefix}type-${this.type}`,
      this.color && `${prefix}color-${this.color}`,
      !!this.href && `${prefix}link`,
      !!this.dismissable && `${prefix}dismissable`,
      !!this.disabled && `${prefix}disabled`
    );
  }

  private syncReadonlyAccessibility = () => {
    if (this.hasInteractiveControl()) {
      if (
        this.generatedAriaLabel != null &&
        this.hostElement.getAttribute('aria-label') === this.generatedAriaLabel
      ) {
        this.hostElement.removeAttribute('aria-label');
      }
      this.generatedAriaLabel = undefined;
      return;
    }

    const currentAriaLabel = this.hostElement.getAttribute('aria-label');
    if (
      currentAriaLabel != null &&
      currentAriaLabel !== this.generatedAriaLabel
    ) {
      return;
    }

    const text = this.hostElement.textContent?.trim().replace(/\s+/g, ' ');
    if (text) {
      this.hostElement.setAttribute('aria-label', text);
      this.generatedAriaLabel = text;
    } else {
      this.hostElement.removeAttribute('aria-label');
      this.generatedAriaLabel = undefined;
    }
  };

  private hasInteractiveControl() {
    return (!!this.href || this.dismissable) && !this.disabled;
  }
}
