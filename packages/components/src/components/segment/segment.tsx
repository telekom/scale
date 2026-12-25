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
  Method,
  Prop,
  Watch,
} from '@stencil/core';
import classNames from 'classnames';
import { emitEvent } from '../../utils/utils';

let i = 0;

/**
 * One button of a `scale-segmented-button`. Use it only as a child of `scale-segmented-button`.
 * The parent sets `size`, `position`, `selectedIndex`, `adjacentSiblings` and the selection of the other segments.
 * A selected segment shows a checkmark. For an icon-only segment, put only a `scale-icon-*` element
 * inside and set `ariaLabelSegment`.
 *
 * @part segment - the native `<button>`. It also gets the part names `small`, `medium` or `large`,
 * `selected`, `disabled`, `has-icon`, `icon-only`, and `left-sibling-selected`,
 * `right-sibling-selected` or `left-right-sibling-selected` for the current state.
 *
 * @slot - the text of the segment, or one `scale-icon-*` element (the component sets its size)
 * @slot segment-icon - an icon before the text
 */
@Component({
  tag: 'scale-segment',
  styleUrl: 'segment.css',
  shadow: true,
})
export class Segment {
  @Element() hostElement: HTMLElement;
  /** (optional) Size of the segment. Allowed values: `small` (default), `medium`, `large`. The parent `scale-segmented-button` sets it. */
  @Prop() size?: 'small' | 'medium' | 'large' = 'small';
  /** (optional) If `true`, the segment is selected. It changes when the user clicks the segment. */
  @Prop({ mutable: true }) selected?: boolean = false;
  /** (optional) If `true`, the user can not click the segment. */
  @Prop() disabled?: boolean = false;
  /** (optional) `id` of the inner button. The parent uses it to track the selection. If not set, the component makes a unique id. */
  @Prop({ reflect: true }) segmentId?: string = 'segment-' + i++;
  /** (optional) Accessible name of the button (`aria-label`). Set it for icon-only segments. */
  @Prop() ariaLabelSegment: string;
  /** (optional) CSS width of the button, for example `120px`. */
  @Prop() width?: string;
  /** (optional) Injected CSS styles */
  @Prop() styles?: string;
  /** (optional) Internal. The parent sets it to show which neighbor segments are also selected. Values: `left`, `right`, `left right`. */
  @Prop({ reflect: true, mutable: true }) adjacentSiblings?:
    'left' | 'right' | 'leftright';
  /** (optional) Text for the `$selected` template variable when the segment is selected. Change it for localization. */
  @Prop() ariaLangSelected? = 'selected';
  /** (optional) Text for the `$selected` template variable when the segment is not selected. Change it for localization. */
  @Prop() ariaLangDeselected? = 'deselected';
  /** Text of the `aria-description` of the button. The component replaces the template variables `$position` (the position in the group) and `$selected` (`ariaLangSelected` or `ariaLangDeselected`). The parent `scale-segmented-button` sets it to `$position $selected`. */
  @Prop() ariaDescriptionTranslation = '$selected';
  /** (optional) Internal. Index of the segment in the group (starts at 0). The parent sets it. */
  @Prop() position?: number;
  /** (optional) Internal. The component sets it to `true` when a `scale-icon-*` element is in the default slot. */
  @Prop({ mutable: true }) hasIcon?: boolean;
  /** (optional) Internal. The component sets it to `true` when the content is only text. */
  @Prop({ mutable: true }) textOnly?: boolean;
  /** (optional) Internal. The component sets it to `true` when the content is only one `scale-icon-*` element. */
  @Prop({ mutable: true }) iconOnly?: boolean;
  /** (optional) Internal. Index of the selected segment in the parent `scale-segmented-button`. The parent sets it. A click on the segment at this index does nothing. */
  @Prop({ mutable: true }) selectedIndex?: number;

  /** Emitted when `selected` changes, by a click or by a script. `detail`: `{ id, selected, userInteraction }`. `userInteraction` is `true` only for a click. The parent `scale-segmented-button` listens to it. */
  @Event({ eventName: 'scale-click' }) scaleClick!: EventEmitter<{
    id: string;
    selected: boolean;
    userInteraction?: boolean;
  }>;

  private focusableElement: HTMLElement;
  private userInteraction = false; // 'false' indicates that this event is triggered by internal state change

  @Watch('selected')
  selectionChanged() {
    emitEvent(this, 'scale-click', {
      id: this.segmentId,
      selected: this.selected,
      userInteraction: this.userInteraction,
    });
    this.userInteraction = false;
  }

  /** Moves the focus to the inner button. */
  @Method()
  async setFocus() {
    this.focusableElement.focus();
  }
  componentWillLoad() {
    this.handleIcon();
  }
  componentWillUpdate() {
    this.handleIcon();
  }

  getAriaDescriptionTranslation() {
    const replaceSelected = this.selected
      ? this.ariaLangSelected
      : this.ariaLangDeselected;
    const filledText = this.ariaDescriptionTranslation
      .replace(/\$position/g, `${this.position}`)
      .replace(/\$selected/g, `${replaceSelected}`);
    return filledText;
  }

  handleIcon() {
    Array.from(this.hostElement.childNodes).forEach((child) => {
      if (
        child.nodeType === 1 &&
        child.nodeName.substr(0, 10) === 'SCALE-ICON'
      ) {
        const icon: HTMLElement = this.hostElement.querySelector(
          child.nodeName
        );
        switch (this.size) {
          case 'small':
            icon.setAttribute('size', '14');
            break;
          case 'medium':
            icon.setAttribute('size', '16');
            break;
          case 'large':
            icon.setAttribute('size', '20');
            break;
        }
        icon.style.display = 'inline-flex';
        icon.style.marginRight = '4px';
        this.hasIcon = true;
      }
      if (child.nodeType === 3 && this.hostElement.childNodes.length === 1) {
        this.textOnly = true;
        const span = document.createElement('span');
        child.parentNode.insertBefore(span, child);
        span.appendChild(child);
      }
      if (
        child.nodeType === 1 &&
        child.nodeName.substr(0, 10) === 'SCALE-ICON' &&
        this.hostElement.childNodes.length === 1
      ) {
        this.iconOnly = true;
        this.hostElement.setAttribute('icon-only', 'true');
        const icon: HTMLElement = this.hostElement.querySelector(
          child.nodeName
        );
        icon.style.marginRight = '0px';
        this.selected
          ? icon.setAttribute('selected', '')
          : icon.removeAttribute('selected');
      }
    });
  }

  handleClick = (event: MouseEvent) => {
    if (this.selectedIndex === this.position) {
      return;
    }
    event.preventDefault();
    this.userInteraction = true;
    this.selected = !this.selected;
  };

  render() {
    return (
      <Host>
        {this.styles && <style>{this.styles}</style>}
        <button
          ref={(el) => (this.focusableElement = el)}
          class={this.getCssClassMap()}
          id={this.segmentId}
          onClick={this.handleClick}
          disabled={this.disabled}
          type="button"
          style={{ width: this.width }}
          aria-label={this.ariaLabelSegment}
          aria-pressed={this.selected}
          part={this.getBasePartMap()}
          aria-description={this.getAriaDescriptionTranslation()}
        >
          <div class="segment--mask">
            {!this.iconOnly && (
              <div class="success-icon-container">
                <scale-icon-action-checkmark
                  size={
                    this.size === 'small'
                      ? 14
                      : this.size === 'medium'
                        ? 16
                        : 20
                  }
                  class="scale-icon-action-checkmark"
                  aria-hidden="true"
                  selected
                />
              </div>
            )}
            <div class="icon-container">
              <slot name="segment-icon" />
            </div>
            <slot />
          </div>
        </button>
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
    const prefix = mode === 'basePart' ? '' : 'segment--';

    return classNames(
      'segment',
      this.size && `${prefix}${this.size}`,
      this.selected && `${prefix}selected`,
      this.disabled && `${prefix}disabled`,
      this.adjacentSiblings &&
        `${prefix}${this.adjacentSiblings.replace(/ /g, '-')}-sibling-selected`,
      this.hasIcon && `${prefix}has-icon`,
      this.iconOnly && `${prefix}icon-only`
    );
  }
}
