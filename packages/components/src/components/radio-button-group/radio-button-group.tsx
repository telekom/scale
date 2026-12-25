import { Component, Element, h, Prop } from '@stencil/core';
import classNames from 'classnames';
import statusNote from '../../utils/status-note';
import { generateUniqueId } from '../../utils/utils';

/**
 * A group of radio buttons with a common label and helper text. It renders a `<fieldset>`
 * with the label in the `<legend>`. Put `scale-radio-button` children with the same `name`
 * in the default slot.
 *
 * @part base - the `<fieldset>`
 * @part container - the wrapper around the slotted radio buttons
 *
 * @slot - the `scale-radio-button` elements
 */
@Component({
  tag: 'scale-radio-button-group',
  styleUrl: './radio-button-group.css',
  shadow: true,
})
export class RadioButtonGroup {
  @Element() hostElement: HTMLElement;
  /** (optional) Label of the group. It shows in the `<legend>` of the fieldset. */
  @Prop() label: string = '';
  /** (optional) Text that shows below the group label. Use it for help or for the error message when `invalid` is true. */
  @Prop() helperText?: string = '';
  /** @deprecated - use `invalid` in place of `status`. The value `error` shows the invalid state. */
  @Prop() status?: string = '';
  /** (optional) If `true`, the helper text shows the error style and icon. Set `invalid` on the child radio buttons too, so that they get `aria-invalid`. */
  @Prop() invalid?: boolean = false;

  private readonly internalId = generateUniqueId();

  componentDidRender() {
    if (this.status !== '') {
      statusNote({
        tag: 'deprecated',
        message:
          'Property "status" is deprecated. Please use the "invalid" property!',
        type: 'warn',
        source: this.hostElement,
      });
    }
  }

  renderHelperIcon() {
    if (this.helperText && !this.invalid) {
      return (
        <scale-icon-alert-information size={11}></scale-icon-alert-information>
      );
    }
    if (this.invalid) {
      return <scale-icon-alert-error size={11}></scale-icon-alert-error>;
    }
  }

  render() {
    const helperTextId = `helper-message-${this.internalId}`;
    return (
      <fieldset part="base" class="radio-button-group">
        <legend class="radio-button-group__title">
          <label
            class="radio-button-group__title-label"
            aria-label={this.label}
          >
            {this.label}
          </label>
          {this.helperText ? (
            <div
              role="text"
              id={helperTextId}
              class={this.getCssClassMap()}
              aria-label={this.helperText}
            >
              {this.renderHelperIcon()}
              <span>{this.helperText}</span>
            </div>
          ) : null}
        </legend>
        <div part="container" class="radio-button-group__container">
          <slot />
        </div>
      </fieldset>
    );
  }

  getCssClassMap() {
    return classNames(
      'radio-button-group__helper-text',
      (this.status === 'error' || this.invalid) &&
        `radio-button-group__helper-text--status-error`
    );
  }
}
