import { Component, h, Host, Prop, Element, Watch } from '@stencil/core';

/**
 * Adds the `px` suffix to a string number
 * but leaves other units untouched.
 * 1  -> 1px
 * 5% -> 5%
 */
const numToPx = (val: string) => (Number.isNaN(Number(val)) ? val : val + 'px');

/**
 * Callout is a round label that draws attention to a short text, for example a price or "New".
 * By default it has absolute position. Put it in a parent element with `position: relative` and set `top`, `right`, `bottom` or `left`.
 * Each direct child shows on its own line.
 * Add the class `scl-callout-text-small` or `scl-callout-text-large` to a child to change its font size.
 *
 * @slot - The text content of the callout. Use one element per line.
 * @part base - The inner wrapper around the slotted content. It sets the padding and the font.
 */
@Component({
  tag: 'scale-callout',
  styleUrl: 'callout.css',
  shadow: true,
})
export class Callout {
  @Element() hostElement: HTMLElement;

  /** (optional) Color variant of the callout: `primary` (magenta), `blue`, `white` or `black`. If not set, the callout has a dark background. */
  @Prop() variant?: 'primary' | 'blue' | 'white' | 'black' | string;
  /** (optional) Rotation of the callout in degrees, for example `-10`. */
  @Prop() rotation?: number = 0;
  /** (optional) CSS `top` value for the absolute position. A number without unit gets `px`. Other units (for example `5%`) stay as they are. */
  @Prop() top?: string;
  /** (optional) CSS `right` value for the absolute position. A number without unit gets `px`. Other units (for example `5%`) stay as they are. */
  @Prop() right?: string;
  /** (optional) CSS `bottom` value for the absolute position. A number without unit gets `px`. Other units (for example `5%`) stay as they are. */
  @Prop() bottom?: string;
  /** (optional) CSS `left` value for the absolute position. A number without unit gets `px`. Other units (for example `5%`) stay as they are. */
  @Prop() left?: string;
  /** (optional) Injected CSS styles */
  @Prop() styles?: string;

  connectedCallback() {
    this.syncPropsToCSS();
  }

  @Watch('rotation')
  @Watch('top')
  @Watch('right')
  @Watch('bottom')
  @Watch('left')
  rotationChanged() {
    this.syncPropsToCSS();
  }

  syncPropsToCSS() {
    this.hostElement.style.setProperty('--rotation', `${this.rotation}deg`);

    if (
      this.top != null ||
      this.right != null ||
      this.bottom != null ||
      this.left != null
    ) {
      Object.assign(this.hostElement.style, {
        top: numToPx(this.top),
        right: numToPx(this.right),
        bottom: numToPx(this.bottom),
        left: numToPx(this.left),
      });
    }
  }

  render() {
    return (
      <Host>
        {this.styles && <style>{this.styles}</style>}
        <div part="base">
          <slot></slot>
        </div>
      </Host>
    );
  }
}
