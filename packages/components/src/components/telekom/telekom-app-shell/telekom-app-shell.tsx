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

import { Component, h, Prop, Host, Element } from '@stencil/core';
import { HTMLStencilElement } from '@stencil/core/internal';

/**
 * The page layout for Telekom applications: a header, the main content and a footer.
 * Put a `scale-telekom-header` in the `header` slot, the page content in the default slot, and a `scale-telekom-footer` in the `footer` slot.
 * The content goes in a `main` element; the shell is at least as high as the viewport.
 *
 * @slot header - The page header, normally `scale-telekom-header`.
 * @slot - The page content. It is rendered in a `main` element.
 * @slot footer - The page footer, normally `scale-telekom-footer`.
 * @part base - The container of header, content and footer.
 * @part content - The `main` element around the default slot.
 */
@Component({
  tag: 'scale-telekom-app-shell',
  styleUrl: 'telekom-app-shell.css',
  shadow: true,
})
export class Shell {
  @Element() hostElement: HTMLStencilElement;

  /** (optional) Injected CSS styles */
  @Prop() styles?: string;

  render() {
    return (
      <Host>
        {this.styles && <style>{this.styles}</style>}

        <div part="base">
          <slot name="header"></slot>
          <main part="content">
            <slot></slot>
          </main>
          <slot name="footer"></slot>
        </div>
      </Host>
    );
  }
}
