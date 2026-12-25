import {
  Component,
  Prop,
  h,
  Host,
  Element,
  State,
  Event,
  EventEmitter,
  Watch,
} from '@stencil/core';
import classNames from 'classnames';
import { computePosition, flip } from '@floating-ui/dom';
import { emitEvent, generateUniqueId } from '../../utils/utils';

export interface ComboboxChangeEventDetail {
  value: string;
}

/**
 * A text input with a list of options that filters while the user types.
 * Use it when the user can select one value from a long list of strings, or type a
 * custom value (set `allowCustom`). Set the options with the `options` property (array of strings).
 * The list opens on focus and on arrow keys. Enter selects the highlighted option, Escape closes the list.
 *
 * @part combobox-container - the outer wrapper of the component
 * @part label - the `<label>`. It shows only when `label` is set.
 * @part combobox - the native `<input>` with `role="combobox"`
 * @part listbox-pad - the positioned wrapper of the option list. It shows only when the list is open and has options.
 * @part listbox - the option list with `role="listbox"`
 * @part option - one option in the list
 */
@Component({
  tag: 'scale-combobox',
  styleUrl: 'combobox.css',
  shadow: true,
})
export class Combobox {
  @Element() hostElement: HTMLElement;

  /** (optional) Injected CSS styles */
  @Prop() styles?: string;

  /** (optional) Visible label text. The label floats above the value when the input has focus or a value. */
  @Prop() label?: string = '';

  /** (optional) Accessible name of the input (`aria-label`). Use it when there is no visible `label`. */
  @Prop() inputAriaLabel?: string;

  /** (optional) `id` or space-separated `id`s of external elements that label the input (`aria-labelledby`). */
  @Prop() inputAriaLabelledBy?: string;

  /** (optional) `id` of the native input. If not set, the component makes a unique id. */
  @Prop() inputId?: string = `combobox-input-${generateUniqueId()}`;

  /** (optional) data-qa attribute for automated testing */
  @Prop() dataQa?: string;

  /** (optional) Placeholder text of the input. */
  @Prop() placeholder?: string = '';

  /** Options of the list, as an array of strings. Set it as a JavaScript property, not as an HTML attribute. */
  @Prop() options: string[] = [];

  /** (optional) Selected value. It changes when the user selects an option, or commits a custom value when `allowCustom` is true. */
  @Prop({ mutable: true }) value?: string = '';

  /** (optional) If `true`, the user can not use the combobox. */
  @Prop() disabled?: boolean = false;

  /** (optional) If `true`, the user can enter a value that is not in `options`. The value is set on Enter or on blur. Default: `false`. */
  @Prop() allowCustom?: boolean = false;

  /** (optional) Text that shows below the combobox. Use it for help or for the error message when `invalid` is true. */
  @Prop() helperText?: string = '';

  /** (optional) If `true`, the combobox shows the invalid (error) state and sets `aria-invalid`. The helper text uses the `danger` variant. */
  @Prop() invalid?: boolean = false;

  /** (optional) If `true`, the native input is required for form validation. */
  @Prop() required?: boolean = false;

  /** (optional) Function that decides if an option shows for the typed text: `(option: string, query: string) => boolean`. If not set, the component shows options that contain the text (case-insensitive). Set it as a JavaScript property. */
  @Prop() filterFunction?: (option: string, query: string) => boolean;

  @State() isOpen = false;
  @State() filteredOptions: string[] = [];
  @State() highlightedIndex = -1;
  @State() inputValue = '';
  @State() hasFocus = false;

  /** Emitted when the value changes: when the user selects an option, or commits a custom value. `detail`: `{ value: string }`. */
  @Event({ eventName: 'scale-change' })
  scaleChange: EventEmitter<ComboboxChangeEventDetail>;

  private listboxId = `combobox-listbox-${generateUniqueId()}`;
  private helperTextId = `combobox-helper-text-${generateUniqueId()}`;
  private optionIdPrefix = `combobox-option-${generateUniqueId()}`;
  private comboEl: HTMLInputElement;
  private listboxPadEl: HTMLElement;
  private scrollTimeout: ReturnType<typeof setTimeout> | null = null;
  private blurTimer: ReturnType<typeof setTimeout> | null = null;

  @Watch('value')
  valueChanged(newValue: string) {
    this.inputValue = newValue;
  }

  @Watch('options')
  optionsChanged() {
    this.filterOptions(this.inputValue);
  }

  @Watch('highlightedIndex')
  highlightedIndexChanged() {
    this.scrollToHighlighted();
  }

  @Watch('isOpen')
  isOpenChanged() {
    if (this.isOpen) {
      // Use setTimeout to ensure DOM is fully rendered before calculating position
      setTimeout(() => {
        this.updateListboxPosition();
      }, 10);
    }
  }

  @Watch('filterFunction')
  validateFilterFunction(
    customFilterFn: ((option: string, query: string) => boolean) | undefined
  ) {
    if (!customFilterFn) {
      return;
    }

    if (typeof customFilterFn !== 'function') {
      throw new Error(
        'scale-combobox: The provided filterFunction prop is not a valid function. Falling back to default filtering behavior.'
      );
    }

    // Check the return type by executing the funciton with simple payload
    const testResult = customFilterFn('test option', 'test query');
    if (typeof testResult !== 'boolean') {
      throw new Error(
        'scale-combobox: The provided filterFunction prop does not return a boolean value.'
      );
    }
  }

  componentWillLoad() {
    this.inputValue = this.value || '';
    this.filterOptions(this.inputValue);

    // Add scroll listener to update position when window scrolls
    window.addEventListener('scroll', this.handleWindowScroll, true);
  }

  disconnectedCallback() {
    window.removeEventListener('scroll', this.handleWindowScroll, true);
    if (this.scrollTimeout) {
      clearTimeout(this.scrollTimeout);
    }
  }

  render() {
    const hasValue = this.inputValue && this.inputValue !== '';
    const isAnimated = hasValue || this.hasFocus;

    const containerClass = classNames({
      'combobox-container': true,
      'combobox-open': this.isOpen,
      'combobox-disabled': this.disabled,
      'combobox-invalid': this.invalid,
      'combobox-has-focus': this.hasFocus,
      animated: isAnimated,
    });

    return (
      <Host>
        {this.styles && <style>{this.styles}</style>}

        <div part="combobox-container" class={containerClass}>
          <div class="combobox-wrapper">
            {this.label && (
              <label part="label" class="combobox-label" htmlFor={this.inputId}>
                {this.label}
              </label>
            )}

            <input
              part="combobox"
              id={this.inputId}
              type="text"
              class="combobox-input"
              value={this.inputValue}
              placeholder={this.placeholder}
              disabled={this.disabled}
              required={this.required}
              onInput={this.handleInputChange}
              onFocus={this.handleInputFocus}
              onBlur={this.handleInputBlur}
              data-qa={this.dataQa}
              onKeyDown={this.handleKeyDown}
              role="combobox"
              aria-autocomplete="list"
              aria-controls={this.listboxId}
              aria-expanded={this.isOpen}
              aria-invalid={this.invalid ? 'true' : undefined}
              aria-activedescendant={
                this.highlightedIndex >= 0
                  ? `${this.optionIdPrefix}-${this.highlightedIndex}`
                  : undefined
              }
              aria-label={this.inputAriaLabel}
              aria-labelledby={this.inputAriaLabelledBy}
              aria-describedby={this.helperText ? this.helperTextId : undefined}
              autocomplete="off"
              ref={(el) => (this.comboEl = el as HTMLInputElement)}
            />

            {this.isOpen && this.filteredOptions.length > 0 && (
              <div
                part="listbox-pad"
                ref={(el) => (this.listboxPadEl = el as HTMLElement)}
              >
                <div
                  part="listbox"
                  id={this.listboxId}
                  class="combobox-listbox"
                  role="listbox"
                >
                  {this.filteredOptions.map((option, index) => {
                    const optionId = `${this.optionIdPrefix}-${index}`;

                    return (
                      <div
                        part="option"
                        id={optionId}
                        class={classNames({
                          'combobox-option': true,
                          'combobox-option-highlighted':
                            index === this.highlightedIndex,
                        })}
                        role="option"
                        aria-selected={index === this.highlightedIndex}
                        onMouseDown={(e) => this.handleOptionClick(option, e)}
                        onMouseEnter={() => {
                          this.highlightedIndex = index;
                        }}
                      >
                        {option}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {this.helperText && (
            <div
              class="combobox-meta"
              aria-live="polite"
              aria-relevant="additions removals"
            >
              <scale-helper-text
                id={this.helperTextId}
                helperText={this.helperText}
                variant={this.invalid ? 'danger' : 'informational'}
              ></scale-helper-text>
            </div>
          )}
        </div>
      </Host>
    );
  }

  private handleWindowScroll = () => {
    if (this.isOpen) {
      // Debounce scroll updates to avoid excessive recalculations
      if (this.scrollTimeout) {
        clearTimeout(this.scrollTimeout);
      }
      this.scrollTimeout = setTimeout(() => {
        this.updateListboxPosition();
      }, 10);
    }
  };

  private filterOptions(query: string) {
    const filtered = this.options.filter((option) =>
      this.filterFunction
        ? this.filterFunction(option, query)
        : option.toLowerCase().includes(query.toLowerCase())
    );
    this.filteredOptions = filtered;
    this.highlightedIndex = -1;

    // Update listbox position when filtered options change (dropdown size changes)
    if (this.isOpen) {
      setTimeout(() => {
        this.updateListboxPosition();
      }, 0);
    }
  }

  private handleInputChange = (event: Event) => {
    const target = event.target as HTMLInputElement;
    this.inputValue = target.value;
    this.filterOptions(target.value);
    this.isOpen = true;
  };

  private handleInputFocus = () => {
    // A refocus cancels the pending blur handling of the last blur.
    clearTimeout(this.blurTimer);
    this.isOpen = true;
    this.hasFocus = true;
    this.filterOptions(this.inputValue);
  };

  private handleInputBlur = () => {
    this.hasFocus = false;
    // Only the latest blur may commit: cancel a pending one first.
    clearTimeout(this.blurTimer);
    // Delay to allow click on option to register
    // Only close if still open (in case option click already closed it)
    this.blurTimer = setTimeout(() => {
      this.commitCustomValue();
      if (this.isOpen) {
        this.isOpen = false;
      }
    }, 100);
  };

  private commitCustomValue = () => {
    if (this.value === this.inputValue) {
      return;
    }

    if (this.allowCustom) {
      this.value = this.inputValue;
      emitEvent(this, 'scale-change', { value: this.inputValue });
      return;
    }

    // Custom values are not allowed: the text in the input must not differ
    // from `value`. Accept an empty text (clears the value) or the text of an
    // option, otherwise show the current value again.
    const text = this.inputValue ?? '';
    const option =
      text === ''
        ? ''
        : (this.options.find((item) => item === text) ??
          this.options.find(
            (item) => item.toLowerCase() === text.toLowerCase()
          ));

    if (option === undefined) {
      this.inputValue = this.value ?? '';
      return;
    }

    this.inputValue = option;
    if (option !== (this.value ?? '')) {
      this.value = option;
      emitEvent(this, 'scale-change', { value: option });
    }
  };

  private handleOptionClick = (option: string, event: MouseEvent) => {
    event.preventDefault();
    event.stopPropagation();
    this.inputValue = option;
    this.value = option;
    this.isOpen = false;
    emitEvent(this, 'scale-change', { value: option });
  };

  private handleKeyDown = (event: KeyboardEvent) => {
    if (
      !this.isOpen &&
      (event.key === 'ArrowDown' || event.key === 'ArrowUp')
    ) {
      event.preventDefault();
      this.isOpen = true;
      return;
    }

    if (!this.isOpen) {
      return;
    }

    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        this.highlightedIndex = Math.min(
          this.highlightedIndex + 1,
          this.filteredOptions.length - 1
        );
        break;

      case 'ArrowUp':
        event.preventDefault();
        this.highlightedIndex = Math.max(this.highlightedIndex - 1, -1);
        break;

      case 'Enter':
        event.preventDefault();
        if (this.highlightedIndex >= 0) {
          this.handleOptionClick(
            this.filteredOptions[this.highlightedIndex],
            event as any
          );
        } else if (
          this.allowCustom &&
          this.inputValue &&
          this.inputValue !== this.value
        ) {
          this.value = this.inputValue;
          this.isOpen = false;
          emitEvent(this, 'scale-change', { value: this.inputValue });
        }
        break;

      case 'Escape':
        event.preventDefault();
        this.isOpen = false;
        break;

      case 'Tab':
        this.isOpen = false;
        break;
    }
  };

  private scrollToHighlighted = () => {
    if (this.highlightedIndex < 0) {
      return;
    }

    // Use a small delay to ensure the DOM is updated
    requestAnimationFrame(() => {
      const listbox = this.hostElement.shadowRoot?.querySelector(
        '[part="listbox"]'
      ) as HTMLElement;
      if (!listbox) {
        return;
      }

      const highlightedOption = listbox.querySelector(
        `[role="option"]:nth-child(${this.highlightedIndex + 1})`
      ) as HTMLElement;
      if (!highlightedOption) {
        return;
      }

      // Scroll the option into view
      highlightedOption.scrollIntoView({
        block: 'nearest',
        behavior: 'smooth',
      });
    });
  };

  private updateListboxPosition = () => {
    if (!this.comboEl || !this.listboxPadEl) {
      return;
    }

    // Get the input's bounding rect - this will have the actual rendered width
    const inputRect = this.comboEl.getBoundingClientRect();
    const inputWidth = inputRect.width;

    // Ensure we have a valid width before proceeding
    if (inputWidth <= 0) {
      requestAnimationFrame(() => this.updateListboxPosition());
      return;
    }

    // Set width synchronously first
    this.listboxPadEl.style.width = `${inputWidth}px`;
    this.listboxPadEl.style.boxSizing = 'border-box';

    // Then update position in next frame
    requestAnimationFrame(() => {
      // Check elements still exist and are connected to DOM
      if (!this.comboEl || !this.listboxPadEl || !this.isOpen) {
        return;
      }

      // Use floating-ui to compute the best position, accounting for scroll
      // The flip middleware will automatically switch to 'top' placement if there's not enough space below
      computePosition(this.comboEl, this.listboxPadEl, {
        placement: 'bottom',
        strategy: 'fixed',
        middleware: [
          flip({
            padding: 8, // Keep 8px gap from viewport edge
          }),
        ],
      }).then(({ x, y }) => {
        // Final check before applying styles
        if (!this.listboxPadEl || !this.comboEl || !this.isOpen) {
          return;
        }

        // Get fresh input rect for final positioning
        const freshInputRect = this.comboEl.getBoundingClientRect();
        const freshInputWidth = freshInputRect.width;

        // computePosition already provides the correct y position for 'bottom' placement
        // which places it right below the reference element
        Object.assign(this.listboxPadEl.style, {
          left: `${x}px`,
          top: `${y}px`,
          width: `${freshInputWidth}px`,
          boxSizing: 'border-box',
        });
      });
    });
  };
}
