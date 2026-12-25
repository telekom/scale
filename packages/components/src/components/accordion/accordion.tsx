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
  Element,
  Component,
  h,
  Prop,
  Host,
  Listen,
  Watch,
} from '@stencil/core';
import classnames from 'classnames';

/**
 * Accordion groups several `scale-collapsible` panels.
 * Use it to show a list of sections that the user can expand and collapse.
 * Put `scale-collapsible` elements as direct children.
 *
 * @slot - The `scale-collapsible` children of the accordion.
 * @part base - The wrapper element around the slotted collapsibles.
 */
@Component({
  tag: 'scale-accordion',
  shadow: true,
})
export class Accordion {
  @Element() el: HTMLElement;
  /** (optional) Injected CSS styles */
  @Prop() styles?: string;
  /** If `true`, only one `scale-collapsible` child can be open at a time. When the user opens one, the accordion closes the others. */
  @Prop() dependent: boolean = false;
  /** If `true`, all `scale-collapsible` children are open when the accordion loads. Has no effect when `dependent` is `true`. */
  @Prop() expanded: boolean = false;
  /** Heading level (`aria-level`) that the accordion sets on all `scale-collapsible` children. Set it so the headings fit the heading structure of the page. If `null` and `icon-location` is `left`, each child keeps its own `heading-level`. If `icon-location` is `right`, or when it changes, the accordion sets this value (also `null`) on all children, so set a heading level in that case. */
  @Prop() headingLevel: number | null = null;
  /** (optional) Position of the expand/collapse icon in the heading of each `scale-collapsible` child: `left` or `right`. The accordion sets this value on all children. */
  @Prop() iconLocation?: 'left' | 'right' = 'left';

  /**
   * Handle `dependent`
   */
  @Listen('scale-expand')
  collapsibleHandler(event: CustomEvent) {
    event.stopPropagation();
    const { expanded } = event.detail;
    if (!this.dependent || expanded === false) {
      return;
    }
    this.getCollapsibleChildren().forEach((child) => {
      if (child !== event.target && child.hasAttribute('expanded')) {
        child.expanded = false;
      }
    });
  }

  @Watch('headingLevel')
  headingLevelChanged(newValue: number | null) {
    this.propagatePropsToChildren(newValue, this.iconLocation);
  }

  @Watch('iconLocation')
  iconLocationChanged(newValue: 'left' | 'right') {
    this.propagatePropsToChildren(this.headingLevel, newValue);
  }

  connectedCallback() {
    /**
     * Handle `expanded`
     */
    if (this.expanded && !this.dependent) {
      this.getCollapsibleChildren().forEach((child) => {
        child.expanded = this.expanded;
      });
    }
  }

  componentDidLoad() {
    if (this.headingLevel !== null || this.iconLocation !== 'left') {
      this.propagatePropsToChildren(this.headingLevel, this.iconLocation);
    }
  }

  getCollapsibleChildren(): HTMLScaleCollapsibleElement[] {
    return Array.from(this.el.children).filter(
      (el) => el.tagName === 'SCALE-COLLAPSIBLE'
    ) as HTMLScaleCollapsibleElement[];
  }

  propagatePropsToChildren(
    headingLevel: number,
    iconLocation: 'left' | 'right'
  ) {
    this.getCollapsibleChildren().forEach((item) => {
      item.headingLevel = headingLevel;
      item.iconLocation = iconLocation;
    });
  }

  render() {
    return (
      <Host>
        {this.styles && <style>{this.styles}</style>}

        <div class={this.getCssClassMap()} part="base">
          <slot />
        </div>
      </Host>
    );
  }

  getCssClassMap() {
    return classnames('accordion');
  }
}
