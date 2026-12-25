import { Component, h, Host, Prop } from '@stencil/core';
import classNames from 'classnames';

let i = 0;

/**
 * Loading spinner shows that content is loading or a process is running.
 * It has an animated circle and an optional visible text. A hidden live region tells screen readers about the loading state.
 *
 * @part spinner - The wrapper of the spinner. It also gets the part names `alignment-<alignment>`, `variant-<variant>`, `size-<size>` and `text` (when `text` is set).
 * @part container - The wrapper of the animated circles.
 * @part text - The visible text. Only present when `text` is set.
 */
@Component({
  tag: 'scale-loading-spinner',
  styleUrl: './loading-spinner.css',
  shadow: true,
})
export class LoadingSpinner {
  // todo the variant white should be renamed for dark mode
  /** Color variant: `primary` (magenta, for light backgrounds) or `white` (for dark or colored backgrounds). */
  @Prop() variant: 'white' | 'primary' = 'primary';
  /** Position of the text relative to the circle: `horizontal` (text on the right) or `vertical` (text below). */
  @Prop() alignment: 'horizontal' | 'vertical' = 'horizontal';
  /** Visible text next to the circle, for example "Loading data". Screen readers read it if `accessibility-title` is not set. */
  @Prop() text: string;
  /** Text for screen readers in the live region. If not set, the component uses `text`, or "Loading" if `text` is also not set. Translate it for your language. */
  @Prop() accessibilityTitle: string;
  /** Size of the circle: `small` (24px) or `large` (48px). */
  @Prop() size: 'small' | 'large' = 'small';

  componentWillLoad() {
    i++;
  }

  render() {
    return (
      <Host>
        <div part={this.getBasePartMap()} class={this.getCssClassMap()}>
          <div part="container" class="spinner__container">
            <svg class="spinner__circle" viewBox="0 0 50 50" aria-hidden="true">
              <circle
                class="path"
                cx="25"
                cy="25"
                r="22.5"
                fill="none"
                stroke-width="4"
              ></circle>
            </svg>
            <svg
              class="spinner__circle-background"
              viewBox="0 0 50 50"
              aria-hidden="true"
            >
              <circle
                class="path"
                cx="25"
                cy="25"
                r="22.5"
                fill="none"
                stroke-width="4"
              ></circle>
            </svg>
          </div>
          <div class="sr-only" aria-live="polite" id={`spinner-label-${i}`}>
            {this.accessibilityTitle
              ? this.accessibilityTitle
              : this.text || 'Loading'}
          </div>
          {this.text ? (
            <div part="text" class="spinner__text" aria-hidden="true">
              {this.text}
            </div>
          ) : (
            <div></div>
          )}
        </div>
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
    const name = 'spinner';
    const prefix = mode === 'basePart' ? '' : `${name}--`;

    return classNames(
      name,
      this.alignment && `${prefix}alignment-${this.alignment}`,
      this.variant && `${prefix}variant-${this.variant}`,
      this.size && `${prefix}size-${this.size}`,
      this.text && `${prefix}text`
    );
  }
}
