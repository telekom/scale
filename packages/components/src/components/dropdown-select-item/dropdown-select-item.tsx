import { Component, Element, h, Prop } from '@stencil/core';

/**
 * One option of a `scale-dropdown-select`. Put it as a direct child of `scale-dropdown-select`.
 * The dropdown reads `value`, `disabled` and the text of each item, and copies the item into its list.
 *
 * @part base - the wrapper around the prefix, label and suffix
 * @part prefix - the wrapper around the `prefix` slot
 * @part label - the wrapper around the default slot
 * @part suffix - the wrapper around the `suffix` slot
 *
 * @slot - the text of the option
 * @slot prefix - content before the text, for example an icon
 * @slot suffix - content after the text
 */
@Component({
  tag: 'scale-dropdown-select-item',
  styleUrl: 'dropdown-select-item.css',
  shadow: true,
})
export class DropdownSelectItem {
  @Element() hostElement: HTMLElement;
  /** (optional) Not used by the component. The parent `scale-dropdown-select` sets the selected state from its `value`. */
  @Prop() selected?: boolean;
  /** (optional) Not used by the component. */
  @Prop() focused?: boolean;
  /** Value of the option. The parent `scale-dropdown-select` gets this value when the user selects the option. */
  @Prop({ reflect: true }) value?: any;
  /** (optional) If `true`, the user can not select the option. */
  @Prop({ reflect: true }) disabled?: boolean;

  render() {
    return (
      <div part="base">
        <div part="prefix">
          <slot name="prefix"></slot>
        </div>

        <div part="label">
          <slot></slot>
        </div>
        <div part="suffix">
          <slot name="suffix"></slot>
        </div>
      </div>
    );
  }
}
