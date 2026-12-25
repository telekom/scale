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
  Prop,
  h,
  Host,
  Element,
  Listen,
  Event,
  EventEmitter,
  Watch,
} from '@stencil/core';
import classNames from 'classnames';
import { emitEvent } from '../../utils/utils';

interface SegmentStatus {
  id: string;
  selected: boolean;
}

const CHECKMARK_WIDTH_SMALL = 14;
const CHECKMARK_WIDTH_MEDIUM = 18 + 12;
const CHECKMARK_WIDTH_LARGE = 20 + 18;

/**
 * A row of connected buttons (segments). Use it to switch between views or to select options.
 * Put `scale-segment` children in the default slot. By default the user can select one segment.
 * Set `multiSelect` to allow more. All segments get the width of the widest segment,
 * or fill the container when `fullWidth` is set.
 *
 * @part segmented-button - the wrapper with `role="group"` around the segments. It also gets
 * the part names `small`, `medium` or `large`, and `full-width`.
 *
 * @slot - the `scale-segment` elements
 */
@Component({
  tag: 'scale-segmented-button',
  styleUrl: 'segmented-button.css',
  shadow: true,
})
export class SegmentedButton {
  /** segment position within button */
  position = 0;

  slottedSegments = 0;

  @Element() hostElement: HTMLElement;
  /** (optional) Size of the segments. Allowed values: `small` (default), `medium`, `large`. The component sets it on all child segments. */
  @Prop() size?: 'small' | 'medium' | 'large' = 'small';
  /** (optional) If `true`, the user can select more than one segment, and can clear all segments. */
  @Prop() multiSelect: boolean = false;
  /** (optional) Index of the selected segment. The component sets it: `-2` when no segment is selected, `-1` when `multiSelect` is true. To select a segment, set `selected` on the `scale-segment`. */
  @Prop({ mutable: true }) selectedIndex?: number;
  /** (optional) If `true`, the component disables all child segments. */
  @Prop({ reflect: true }) disabled?: boolean = false;
  /** (optional) If `true`, the segments fill the width of the container. */
  @Prop() fullWidth?: boolean = false;
  /** (optional) If `true` and no segment is selected, the component shows `helperText` as an error message. */
  @Prop() invalid?: boolean = false;
  /** (optional) Error message that shows when `invalid` is true and no segment is selected. */
  @Prop() helperText?: string = 'Please select an option';
  /** (optional) Visible label above the segments. */
  @Prop() label?: string;
  /** (optional) Injected CSS styles */
  @Prop() styles?: string;
  /** (optional) `aria-label` of the group. The component replaces the template variable `$slottedSegments` with the number of segments. Change it for localization. */
  @Prop()
  ariaLabelTranslation = `segment button with $slottedSegments`;
  /** (optional) Not used by the component. */
  @Prop({ mutable: true })
  longestButtonWidth: string;
  /**
   * Emitted when the user changes the selection. Not emitted for changes by a script (for example when a script sets `selected`).
   * Without `multiSelect`, it is emitted only when a segment becomes selected.
   * `detail`: `{ segments }`, the array of child `scale-segment` elements.
   */
  @Event({ eventName: 'scale-change' }) scaleChange: EventEmitter;

  container: HTMLElement;
  showHelperText = false;
  @Listen('scale-click')
  scaleClickHandler(
    ev: CustomEvent<{
      id: string;
      selected: boolean;
      userInteraction?: boolean;
    }>
  ) {
    const { userInteraction = true } = ev.detail; // set default to true, which leads to emit the scaleChange-event finally
    let tempState = this.getAllSegments().map((segment) => {
      return {
        id: segment.segmentId,
        selected: segment.selected,
      };
    });
    if (!this.multiSelect) {
      if (!ev.detail.selected) {
        tempState = tempState.map((obj) =>
          ev.detail.id === obj.id ? ev.detail : { ...obj }
        );
      } else {
        tempState = tempState.map((obj) =>
          ev.detail.id === obj.id ? ev.detail : { ...obj, selected: false }
        );
      }
      this.setState(tempState, userInteraction && ev.detail.selected);
    } else {
      this.setState(tempState, userInteraction);
    }
  }

  @Watch('disabled')
  @Watch('size')
  handlePropsChange() {
    this.propagatePropsToChildren();
  }

  @Watch('selectedIndex')
  selectedIndexChanged(newValue: number) {
    // The component also sets `selectedIndex` itself (see `setState`), then
    // the segment at this index is already selected and nothing changes.
    const tempState = this.getStateForSelectedIndex(newValue);
    if (tempState) {
      this.setState(tempState, false);
    }
    this.propagatePropsToChildren();
  }

  /**
   * Returns the state with only the segment at `index` selected, or `null`
   * if `index` is invalid or that segment is already the only selected one.
   * Only used in single-select mode.
   */
  getStateForSelectedIndex(index: number): SegmentStatus[] | null {
    const segments = this.getAllSegments();
    const value = Number(index);
    if (
      this.multiSelect ||
      index == null ||
      !Number.isInteger(value) ||
      value < 0 ||
      value >= segments.length ||
      (segments[value].selected === true &&
        segments.filter((segment) => segment.selected).length === 1)
    ) {
      return null;
    }
    return segments.map((segment, i) => ({
      id: segment.segmentId,
      selected: i === value,
    }));
  }

  /**
   * Keep props, needed in children buttons, in sync
   */
  propagatePropsToChildren() {
    this.getAllSegments().forEach((segment) => {
      segment.size = this.size;
      segment.selectedIndex = this.selectedIndex;
      if (this.disabled) {
        segment.disabled = true;
      }
    });
  }

  componentWillLoad() {
    const tempState: SegmentStatus[] = [];
    const segments = this.getAllSegments();
    this.slottedSegments = segments.length;
    segments.forEach((segment, i) => {
      tempState.push({
        id: segment.segmentId,
        selected: segment.selected,
      });
      segment.position = i;
      segment.ariaDescriptionTranslation = '$position $selected';
    });
    // A `selectedIndex` set by the user selects that segment.
    this.setState(
      this.getStateForSelectedIndex(this.selectedIndex) ?? tempState,
      false
    );
    this.showHelperText = this.shouldShowHelperText();
  }
  componentDidLoad() {
    const longestButtonWidth = this.getLongestButtonWidth();
    if (!this.fullWidth) {
      this.container.style.gridTemplateColumns = longestButtonWidth
        ? `repeat(${this.hostElement.children.length}, ${Math.ceil(
            longestButtonWidth
          )}px)`
        : `repeat(${this.hostElement.children.length}, auto)`;
    } else {
      this.container.style.display = 'flex';
    }
    this.propagatePropsToChildren();
  }

  componentWillUpdate() {
    this.showHelperText = this.shouldShowHelperText();
  }
  shouldShowHelperText() {
    let showHelperText = false;
    if (this.invalid && this.selectedIndex < 0) {
      showHelperText = true;
    }
    return showHelperText;
  }

  getSelectedIndex() {
    if (this.multiSelect) {
      // in multi-select having no selected segments is allowed
      return -1;
    } else {
      const allSegments = this.getAllSegments();
      const selectedIndex = allSegments.findIndex(
        (el: HTMLScaleSegmentElement) => el.selected === true
      );
      // we need to return -2 if no segment is selected
      return selectedIndex >= 0 ? selectedIndex : -2;
    }
  }

  getAdjacentSiblings = (tempState, i) => {
    let adjacentSiblings = null;
    if (i !== 0 && tempState[i].selected && tempState[i - 1].selected) {
      adjacentSiblings = 'left';
    }
    if (
      i !== tempState.length - 1 &&
      tempState[i].selected &&
      tempState[i + 1].selected
    ) {
      adjacentSiblings = `${
        adjacentSiblings ? adjacentSiblings + ' right' : 'right'
      }`;
    }
    return adjacentSiblings;
  };

  // all segmented buttons should have the same width, based on the largest one
  getLongestButtonWidth() {
    let tempWidth = 0;
    Array.from(this.hostElement.children)
      .filter((child) => child.getBoundingClientRect().width)
      .forEach((child) => {
        const selected = child.hasAttribute('selected');
        const iconOnly = child.hasAttribute('icon-only');
        const checkmark =
          this.size === 'small'
            ? CHECKMARK_WIDTH_SMALL
            : this.size === 'medium'
              ? CHECKMARK_WIDTH_MEDIUM
              : CHECKMARK_WIDTH_LARGE;
        if (selected || iconOnly) {
          tempWidth =
            child.getBoundingClientRect().width > tempWidth
              ? child.getBoundingClientRect().width
              : tempWidth;
        } else {
          tempWidth =
            child.getBoundingClientRect().width + checkmark > tempWidth
              ? child.getBoundingClientRect().width + checkmark
              : tempWidth;
        }
      });
    return tempWidth;
  }

  setState(tempState: SegmentStatus[], handleEvent: boolean = true) {
    const segments = Array.from(
      this.hostElement.querySelectorAll('scale-segment')
    );
    segments.forEach((segment, i) => {
      segment.adjacentSiblings = this.getAdjacentSiblings(tempState, i);
      segment.selected = tempState[i].selected;
    });
    this.selectedIndex = this.getSelectedIndex();
    if (handleEvent) {
      emitEvent(this, 'scale-change', { segments });
    }
  }

  getAllSegments() {
    return Array.from(this.hostElement.querySelectorAll('scale-segment'));
  }

  getAriaLabelTranslation() {
    const filledText = this.ariaLabelTranslation.replace(
      /\$slottedSegments/g,
      `${this.slottedSegments}`
    );
    return filledText;
  }

  render() {
    return (
      <Host>
        {this.styles && <style>{this.styles}</style>}
        {this.label && (
          <span class="segmented-button--label"> {this.label} </span>
        )}
        <div
          class={this.getCssClassMap()}
          part={this.getBasePartMap()}
          aria-label={this.getAriaLabelTranslation()}
          role="group"
          ref={(el) => (this.container = el as HTMLInputElement)}
        >
          <slot />
        </div>
        {this.showHelperText && (
          <scale-helper-text
            class="segmented-button--helper-text"
            helperText={this.helperText}
            variant={'danger'}
          ></scale-helper-text>
        )}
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
    const prefix = mode === 'basePart' ? '' : 'segmented-button--';

    return classNames(
      'segmented-button',
      this.size && `${prefix}${this.size}`,
      this.fullWidth && `${prefix}full-width`
    );
  }
}
