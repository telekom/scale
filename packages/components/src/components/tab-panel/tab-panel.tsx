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

import { Component, Element, h, Prop, Host } from '@stencil/core';
import statusNote from '../../utils/status-note';

let i = 0;

/**
 * A tab panel is the content of one tab in a `scale-tab-nav`. Use it with `slot="panel"`, directly after its `scale-tab-header`.
 * It has `role="tabpanel"`. The parent `scale-tab-nav` shows the panel of the selected tab and hides the others.
 *
 * @slot - The content of the panel.
 * @part tab-panel - The container of the content.
 */
@Component({
  tag: 'scale-tab-panel',
  styleUrl: './tab-panel.css',
  shadow: true,
})
export class TabPanel {
  generatedId: number = i++;

  @Element() el: HTMLElement;
  /** @deprecated The panel has no size variants. Do not use it. */
  @Prop() small?: boolean = false;
  /** @deprecated The panel has no size variants. Do not use it. */
  @Prop() size: 'small' | 'large' = 'small';
  /** (optional) By default the panel has `tabindex="0"`, so keyboard users can move focus to it. Set to `false` to remove the panel from the tab sequence, for example when the first element in the panel is focusable. */
  @Prop() tabbablePanel?: boolean = true;
  /** (optional) Injected CSS styles */
  @Prop() styles?: string;

  componentDidRender() {
    if (this.small !== false) {
      statusNote({
        tag: 'deprecated',
        message: 'Property "small" is deprecated.',
        type: 'warn',
        source: this.el,
      });
    }
  }

  setTabIndex() {
    if (this.tabbablePanel === true) {
      return { tabindex: '0' };
    }
  }

  render() {
    return (
      <Host
        id={`scale-tab-panel-${this.generatedId}`}
        role="tabpanel"
        {...this.setTabIndex()}
      >
        {this.styles && <style>{this.styles}</style>}
        <div part="tab-panel" class="tab-panel">
          <slot />
        </div>
      </Host>
    );
  }
}
