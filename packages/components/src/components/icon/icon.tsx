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
 * Icon is the low-level SVG icon component. It draws a path from `path`, or references an SVG symbol by `name`.
 * For the Scale icon set, use the ready-made `scale-icon-<category>-<name>` components (for example `scale-icon-action-close`).
 * Set `accessibility-title` for an icon that has a meaning, or `decorative` for an icon that is only decoration.
 * The component has no shadow DOM, so the parts are plain `part` attributes (select them with `scale-icon [part="base"]`).
 *
 * @part base - The `<svg>` element.
 * @part path - The `<path>` element. Only present when `path` is set.
 */
@Component({
  tag: 'scale-icon',
  styleUrl: './icon.css',
})
export class Icon {
  /**
   * A name that will be used to reference an SVG object defined elsewhere,
   * via `<use xlink:href="">`. `icon-` will be prepended to the name, so if
   * you pass `circle`, it will look for for the `icon-circle` id
   * e.g. `<use xlink:href="#icon-circle">`.
   * If there is no element in the document with the id by the name provided,
   * this component will render empty.
   */
  @Prop() name?: string;
  /**
   * A path shape to be used in the `d` attribute of a path element.
   */
  @Prop() path?: string;
  /**
   * Will be used for both `width` and `height`, all icons are square.
   * Keep in mind the `viewBox` attribute is set to "0 0 24 24".
   */
  @Prop({ reflect: true }) size?: number = 24;
  /** The SVG `fill` of the path. The default uses the CSS variable `--icon-color` and falls back to `currentColor`, so the icon takes the text color. */
  @Prop() fill?: string = 'var(--icon-color, currentColor)';
  /** The SVG `stroke` of the path. */
  @Prop() stroke?: string = 'transparent';
  /** (optional) If `true`, the icon gets `tabindex="0"` and can receive keyboard focus. Use it only when the icon has its own interaction. */
  @Prop() focusable?: boolean = false;
  /** (optional) If `true`, the SVG gets `aria-hidden="true"` and screen readers ignore it. Use it when the icon is only decoration or when text next to it gives the same information. */
  @Prop() decorative?: boolean = false;
  /** (optional) Accessible name of the icon. It is rendered as SVG `<title>`. Set it when the icon is the only content that gives the information (standalone icon). */
  @Prop() accessibilityTitle?: string;

  render() {
    const pathAttributes = {
      fill: this.fill,
      stroke: this.stroke,
    };
    const ariaHidden = this.decorative ? { 'aria-hidden': 'true' } : {};
    const focusable = this.focusable ? { tabindex: 0 } : {};
    return (
      <Host>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          class={this.getCssClassMap()}
          part="base"
          width={this.size}
          height={this.size}
          viewBox="0 0 24 24"
          role="img"
          {...ariaHidden}
          {...focusable}
        >
          {this.accessibilityTitle && <title>{this.accessibilityTitle}</title>}
          {this.path ? (
            <path d={this.path} {...pathAttributes} part="path" />
          ) : (
            <use xlinkHref={`#icon-${this.name}`} {...pathAttributes} />
          )}
        </svg>
      </Host>
    );
  }

  getCssClassMap() {
    return classNames('icon');
  }
}
