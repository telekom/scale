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

import { Component, h, Prop, Host, Method } from '@stencil/core';

/**
 * Link is a text link. It renders a native `<a>` element and supports its main attributes.
 * Use it for navigation to another page or section. For actions, use `scale-button`.
 * Put the link text in the default slot. Put an optional icon in the `icon` slot.
 *
 * @part anchor - The native anchor element (`<a>`) that wraps all content.
 * @part content - The wrapper around the default slot (the underlined text).
 *
 * @slot - The text of the link.
 * @slot icon - An icon next to the text, for example `scale-icon-navigation-external-link`. It is not underlined. Set its side with `icon-position`.
 */
@Component({
  tag: 'scale-link',
  styleUrl: './link.css',
  shadow: true,
})
export class Link {
  /** (optional) If `true`, the link looks disabled, the user can not click it, and it is removed from the tab order. The anchor gets `aria-disabled="true"`. */
  @Prop() disabled?: boolean = false;
  /** (optional) Remove the initial line from the text (can also be achieved via `--line-thickness-initial: 0`)
   * Remove the line for every state with `--line-thickness: 0`
   */
  @Prop() omitUnderline?: boolean = false;
  /** (optional) URL of the link target. */
  @Prop() href: string;
  /** (optional) The `download` attribute of the anchor: the file name for the download. */
  @Prop() download?: string;
  /** (optional) Position of the `icon` slot relative to the text: `before` or `after`. */
  @Prop() iconPosition?: 'before' | 'after' = 'after';
  /** (optional) The `hreflang` attribute of the anchor: the language of the linked page. */
  @Prop() hreflang?: string;
  /** (optional) The `ping` attribute of the anchor: a space-separated list of URLs that the browser notifies when the user follows the link. */
  @Prop() ping?: string;
  /** (optional) The `referrerpolicy` attribute of the anchor, for example `no-referrer`. */
  @Prop() referrerpolicy?: ReferrerPolicy;
  /** (optional) The `rel` attribute of the anchor. Set `noopener noreferrer` with `target="_blank"`. */
  @Prop() rel?: string;
  /** (optional) Where the browser opens the link: `_self`, `_blank`, `_parent` or `_top`. If you use `_blank`, tell the user that the link opens a new window, for example with an icon and text. */
  @Prop() target?: '_self' | '_blank' | '_parent' | '_top';
  /** (optional) The `type` attribute of the anchor: the MIME type of the linked resource. */
  @Prop() type?: string;
  /** (optional) The `tabindex` of the inner anchor element. When `disabled` is `true`, the anchor always gets `-1`. */
  @Prop() innerTabindex?: number;
  /** (optional) Injected CSS styles */
  @Prop() styles?: string;

  private focusableElement: HTMLElement;

  /** Moves the keyboard focus to the inner anchor element. */
  @Method()
  async setFocus() {
    this.focusableElement.focus();
  }

  getAnchorProps() {
    const props = {
      href: this.href || null,
      tabIndex: this.disabled ? -1 : this.innerTabindex,
      'aria-disabled': `${this.disabled}`,
      download: this.download || null,
      hreflang: this.hreflang || null,
      ping: this.ping || null,
      referrerpolicy: this.referrerpolicy || null,
      rel: this.rel || null,
      target: this.target || null,
      type: this.type || null,
    };
    return { ...props };
  }

  render() {
    return (
      <Host
        class={{
          disabled: this.disabled,
          reverse: this.iconPosition === 'before',
          'no-underline': this.omitUnderline,
        }}
      >
        {this.styles && <style>{this.styles}</style>}
        <a
          part="anchor"
          ref={(el) => (this.focusableElement = el)}
          {...this.getAnchorProps()}
        >
          <div part="content">
            <slot />
          </div>
          <slot name="icon" />
        </a>
      </Host>
    );
  }
}
