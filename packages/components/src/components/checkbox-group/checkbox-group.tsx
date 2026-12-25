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
  h,
  Host,
  Listen,
  Element,
  Prop,
  State,
} from '@stencil/core';
import { CheckboxInterface } from '../checkbox/checkbox';
import statusNote from '../../utils/status-note';

/**
 * A group of checkboxes with a parent checkbox that selects or clears all children.
 * Put `scale-checkbox` children in the default slot. The parent checkbox shows the
 * indeterminate state when only some children are checked. Disabled children do not change.
 * The component has no shadow DOM.
 *
 * @part parent-checkbox - the parent `scale-checkbox` that selects or clears all children
 * @part fieldset - the `<fieldset>` that wraps the child checkboxes
 *
 * @slot - the child `scale-checkbox` elements
 */
@Component({
  tag: 'scale-checkbox-group',
  styleUrl: './checkbox-group.css',
  shadow: false,
})
export class CheckboxGroup {
  observer: MutationObserver;

  @Element() host: HTMLElement;

  /** (optional) Name of the native input of the parent checkbox. */
  @Prop() name?: string;
  /** (optional) Label of the parent checkbox. It is also the hidden legend of the fieldset. */
  @Prop() label: string = '';
  /** (optional) Accessible name of the group. It is the hidden legend and the first part of the `aria-label` of the parent checkbox. If not set, `label` is used. Use it in place of the deprecated `aria-label` attribute on the host. */
  @Prop() ariaLabelCheckboxGroup?: string;
  /** (optional) Text that shows below the parent checkbox. Use it for help or for the error message when `invalid` is true. */
  @Prop() helperText?: string;
  /** @deprecated - use `invalid` in place of `status`. */
  @Prop() status?: string = '';
  /** (optional) If `true`, the parent checkbox shows the invalid (error) state. */
  @Prop() invalid?: boolean = false;
  /** (optional) Value of the native input of the parent checkbox. */
  @Prop() value?: string = '';
  /** (optional) `id` of the native input of the parent checkbox. */
  @Prop({ mutable: true }) inputId?: string;
  /** (optional) Injected CSS styles */
  @Prop() styles?: string;

  /** (optional) Text added to the `aria-label` of the parent checkbox when not all children are checked. Change it for localization. */
  @Prop() selectText?: string = 'Select all';
  /** (optional) Text added to the `aria-label` of the parent checkbox when all children are checked. Change it for localization. */
  @Prop() unselectText?: string = 'Unselect all';

  @State() checked;
  @State() indeterminate;
  @State() disabled;

  private groupNode;
  private actionText: string;

  @Listen('scale-change')
  handleCheckboxChange(ev) {
    const el = ev.composedPath()[0];
    const { tagName, checked } = el;

    // make sure the event belongs to a scale checkbox
    if (tagName.toLowerCase() === 'scale-checkbox') {
      if (el !== this.groupNode) {
        this.updateParentCheckboxState();
      } else {
        this.updateChildrenCheckboxStates(checked);
        this.updateParentCheckboxState();
      }
    }
  }

  componentDidRender() {
    if (this.status !== '') {
      statusNote({
        tag: 'deprecated',
        message:
          'Property "status" is deprecated. Please use the "invalid" property!',
        type: 'warn',
        source: this.host,
      });
    }
    if (this.host.hasAttribute('aria-label')) {
      statusNote({
        tag: 'deprecated',
        message:
          'Property "ariaLabel" is deprecated. Please use the "ariaLabelCheckboxGroup" property!',
        type: 'warn',
        source: this.host,
      });
    }
  }

  componentDidLoad() {
    this.updateParentCheckboxState();
    const fieldset = this.host.querySelector('fieldset');
    const mo = new MutationObserver(() => {
      this.updateParentCheckboxState();
    });
    mo.observe(fieldset, {
      childList: true,
    });
    this.observer = mo;
  }

  disconnectedCallback() {
    if (this.observer) {
      this.observer.disconnect();
    }
  }

  getChildNodes() {
    return Array.from(
      this.host.querySelector('fieldset').querySelectorAll('scale-checkbox')
    ) as CheckboxInterface[];
  }

  updateChildrenCheckboxStates(checked) {
    const childNodes = this.getChildNodes().filter((node) => !node.disabled);

    childNodes.forEach((node) => {
      if (checked !== undefined) {
        node.checked = checked;
        node.indeterminate = false;
      }
    });
  }

  updateParentCheckboxState() {
    const childNodes = this.getChildNodes();

    const checked = childNodes?.map((childNode) => childNode.checked);
    const indeterminate = childNodes?.map(
      (childNode) => childNode.indeterminate
    );
    const disabled = childNodes?.map((childNode) => childNode.disabled);

    const allChecked = checked.every(Boolean);
    const someChecked = checked.some(Boolean);

    const someIndeterminate = indeterminate.some(Boolean);

    const allDisabled = disabled.every(Boolean);

    this.checked = allChecked || someChecked;
    this.indeterminate = someIndeterminate || (someChecked && !allChecked);
    this.disabled = allDisabled;
    this.actionText = allChecked ? this.unselectText : this.selectText;
  }

  render() {
    return (
      <Host class="checkbox-group">
        <scale-checkbox
          ref={(el) => (this.groupNode = el)}
          name={this.name}
          label={this.label}
          ariaLabelCheckbox={`${this.ariaLabelCheckboxGroup || this.label} - ${
            this.actionText
          }`}
          helperText={this.helperText}
          status={this.status}
          invalid={this.invalid}
          value={this.value}
          inputId={this.inputId}
          checked={this.checked}
          indeterminate={this.indeterminate}
          disabled={this.disabled}
          part="parent-checkbox"
        />
        <fieldset part="fieldset">
          <legend>{this.ariaLabelCheckboxGroup || this.label}</legend>
          <slot />
        </fieldset>
      </Host>
    );
  }
}
