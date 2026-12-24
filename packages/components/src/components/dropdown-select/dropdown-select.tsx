import { computePosition } from '@floating-ui/dom';
import {
  Component,
  Element,
  Event,
  EventEmitter,
  h,
  Host,
  Prop,
  State,
  VNode,
  Watch,
} from '@stencil/core';
import classNames from 'classnames';
import { emitEvent, generateUniqueId } from '../../utils/utils';

enum Actions {
  Close = 'Close',
  CloseSelect = 'CloseSelect',
  First = 'First',
  Last = 'Last',
  Next = 'Next',
  Open = 'Open',
  PageDown = 'PageDown',
  PageUp = 'PageUp',
  Previous = 'Previous',
  Select = 'Select',
  Type = 'Type',
}

const DEFAULT_ICON_SIZE = 20;

interface SelectOption {
  label: string;
  value: any;
  disabled: boolean;
  ItemElement: VNode;
}

const isElementValue = (x: unknown): x is Element & { value: string } =>
  typeof (x as { value: unknown }).value === 'string';
const readValue = (element: Element) =>
  isElementValue(element) ? element.value : null;

const isElementDisabled = (x: unknown): x is Element & { disable: boolean } => {
  return typeof (x as { disable: unknown }).disable === 'boolean';
};
const readDisabled = (element: Element) => {
  const attr = element.getAttribute('disabled');
  return (
    (attr !== null && `${attr}` !== 'false') ||
    (isElementDisabled(element) ? element.disable : false)
  );
};

const readOptions = (hostElement: HTMLElement): SelectOption[] => {
  const children = Array.from(hostElement.children);
  const options = children.filter(
    (x: HTMLElement) => x.tagName !== 'INPUT' && x.hidden === false
  );
  return options.map((x) => ({
    label: x.textContent.trim(),
    value: x.getAttribute('value') ?? readValue(x),
    disabled: readDisabled(x),
    ItemElement: <span innerHTML={x.outerHTML}></span>,
  }));
};

function getActionFromKey(event: KeyboardEvent, open: boolean) {
  const { key, altKey, ctrlKey, metaKey } = event;

  if (!open && ['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(key)) {
    return Actions['Open'];
  }

  if (key === 'Home') {
    return Actions['First'];
  }

  if (key === 'End') {
    return Actions['Last'];
  }

  if (
    ['Backspace', 'Clear'].includes(key) ||
    (key.length === 1 && key !== ' ' && !altKey && !ctrlKey && !metaKey)
  ) {
    return Actions['Type'];
  }

  if (!open) {
    return;
  }

  if (key === 'ArrowUp' && altKey) {
    return Actions['CloseSelect'];
  }
  if (key === 'ArrowDown' && !altKey) {
    return Actions['Next'];
  }

  switch (key) {
    case 'ArrowUp':
      return Actions['Previous'];
    case 'PageUp':
      return Actions['PageUp'];
    case 'PageDown':
      return Actions['PageDown'];
    case 'Escape':
      return Actions['Close'];
    case 'Enter':
      return Actions['CloseSelect'];
    case ' ':
      return Actions['CloseSelect'];
  }
}

function jumpToIndex(from: number, action: Actions, options: SelectOption[]) {
  const JUMP_SIZE = 10;
  const findNearestEnabled = (current: number, step: number) => {
    let nextIndex: number = current;
    let nextOption: SelectOption;

    do {
      nextIndex += step;
      nextOption = options[nextIndex];
      if (nextOption === undefined) {
        break;
      }
    } while (nextOption?.disabled);

    return nextOption ? nextIndex : current;
  };

  let nearest: number;
  switch (action) {
    case Actions['First']:
      return options[0]?.disabled ? findNearestEnabled(-1, 1) : 0;
    case Actions['Last']:
      nearest = findNearestEnabled(options.length, -1);
      return nearest === options.length ? -1 : nearest; // rare case when all options are disabled
    case Actions['Previous']:
      nearest = findNearestEnabled(from, from === -1 ? 1 : -1);
      return nearest === options.length ? -1 : nearest; // rare case when all options are disabled
    case Actions['Next']:
      return findNearestEnabled(from, 1);
    case Actions['PageUp']:
      const lowerBound = Math.max(from - JUMP_SIZE, -1);
      return findNearestEnabled(lowerBound, 1);
    case Actions['PageDown']:
      const upperBound = Math.min(from + JUMP_SIZE, options.length);
      nearest = findNearestEnabled(upperBound, -1);
      return nearest === options.length ? -1 : nearest; // rare case when all options are disabled
    default:
      return from;
  }
}

function matchEnabledOptions(options: SelectOption[] = [], filter: string) {
  return options.filter(
    (option) =>
      !option.disabled &&
      option.label.toLowerCase().indexOf(filter.toLowerCase()) === 0
  );
}

function getIndexByChar(
  values: SelectOption[],
  filter: string,
  startIndex = 0
) {
  const sortedOptions = [
    ...values.slice(startIndex),
    ...values.slice(0, startIndex),
  ];
  const firstHit = matchEnabledOptions(sortedOptions, filter)[0];
  const allMatchingChars = (array) => array.every((char) => char === array[0]);

  if (firstHit) {
    return values.indexOf(firstHit);
  }

  if (allMatchingChars(filter.split(''))) {
    const hits = matchEnabledOptions(sortedOptions, filter[0]);
    return values.indexOf(hits[0]);
  }

  return -1;
}

function keepInView(activeElement: HTMLElement, scrollParent: HTMLElement) {
  const { offsetHeight, offsetTop } = activeElement;
  const { offsetHeight: parentOffsetHeight, scrollTop } = scrollParent;

  const isAboveParent = offsetTop < scrollTop;
  const isBelowParent =
    offsetTop + offsetHeight > scrollTop + parentOffsetHeight;

  if (isBelowParent) {
    return (scrollParent.scrollTop =
      offsetTop + offsetHeight - parentOffsetHeight);
  }

  if (isAboveParent) {
    return (scrollParent.scrollTop = offsetTop);
  }
}

function hasOverflow(element: HTMLElement) {
  return element && element.clientHeight < element.scrollHeight;
}

function isInView(element: HTMLElement) {
  const rect = element.getBoundingClientRect();
  const parentRect = {
    top: 0,
    left: 0,
    right: window.innerWidth || document.documentElement.clientWidth,
    bottom: window.innerHeight || document.documentElement.clientHeight,
  };

  return (
    rect.top >= parentRect.top &&
    rect.left >= parentRect.left &&
    rect.bottom <= parentRect.bottom &&
    rect.right <= parentRect.right
  );
}

let activeDropdown = null;

@Component({
  tag: 'scale-dropdown-select',
  styleUrl: 'dropdown-select.css',
  shadow: true,
})
export class DropdownSelect {
  @Element() hostElement: HTMLElement;

  @Prop() comboboxId?: string = 'combobox';
  @Prop() label: string;
  @Prop() name?: string;
  @Prop() helperText?: string = '';
  @Prop() disabled?: boolean;
  @Prop() readonly?: boolean;
  @Prop() transparent?: boolean;
  @Prop() invalid?: boolean = false;
  @Prop() variant?: 'informational' | 'warning' | 'danger' | 'success' =
    'informational';
  @Prop({ mutable: true, reflect: true }) value: any;
  /** @see {@url https://floating-ui.com/docs/computePosition#strategy} */
  @Prop() floatingStrategy: 'absolute' | 'fixed' = 'absolute';
  /** (optional) to hide the label */
  @Prop() hideLabelVisually?: boolean = false;
  /** (optional) Screen reader text appended to the selected element */
  @Prop() ariaLabelSelected?: string = 'selected';
  /** (optional) Text displayed in high contrast mode only to indicate disabled state */
  @Prop() hcmLabelDisabled?: string = 'this field is disabled';
  /** (optional) id or space separated list of ids of elements that provide or link to additional related information. */
  @Prop() ariaDetailsId?: string;
  @Prop() allowClear?: boolean = false;
  /** (optional) clear button inside the dropdown, that clears all iputs and resets the dropdown */

  @Event({ eventName: 'scale-change' }) scaleChange!: EventEmitter<void>;
  @Event({ eventName: 'scale-focus' }) scaleFocus!: EventEmitter<void>;
  @Event({ eventName: 'scale-blur' }) scaleBlur!: EventEmitter<void>;
  @Event({ eventName: 'scale-keydown' }) scaleKeydown!: EventEmitter<void>;
  @State() options?: string | { label: string; value: any }[] = '';
  @State() open: boolean = false;
  // -1 while closed: `steal-focus` must not be set so the combobox keeps its
  // focus outline. It is set to the selected option's index when the list opens.
  @State() currentIndex: number = -1;
  @State() queryString: string = '';
  @State() queryTimeout: any = null;
  @State() hasFocus: boolean = false;

  private comboEl: HTMLElement;
  private scrollContainer: HTMLElement;
  private listboxPadEl: HTMLElement;
  private hiddenInput: HTMLInputElement;
  // Created once, so `aria-describedby` does not change on each render.
  private readonly helperTextId = `helper-message-${generateUniqueId()}`;

  @Watch('value')
  valueChange(newValue) {
    // Do not set currentIndex while the dropdown is closed. Doing so would add
    // the `steal-focus` CSS part and suppress the focus outline.
    // However, when the dropdown is already open, controlled/programmatic value
    // updates must keep currentIndex in sync so the highlighted option and
    // aria-activedescendant stay aligned with the selected value.
    if (this.open) {
      this.currentIndex = readOptions(this.hostElement).findIndex(
        ({ value }) => value === newValue
      );
    }

    this.updateInputHidden(newValue);
  }

  @Watch('name')
  nameChange() {
    this.updateInputHiddenName();
  }

  componentDidRender() {
    if (!this.open) {
      return;
    }
    if (this.floatingStrategy === 'fixed') {
      this.listboxPadEl.style.width = `${
        this.comboEl.getBoundingClientRect().width
      }px`;
    }
    computePosition(this.comboEl, this.listboxPadEl, {
      placement: 'bottom',
      strategy: this.floatingStrategy,
    }).then(({ x, y }) => {
      Object.assign(this.listboxPadEl.style, {
        left: `${x}px`,
        top: `${y}px`,
      });
    });
  }

  // this workaround is needed to make the component work with form
  // https://github.com/ionic-team/stencil/issues/2284
  componentDidLoad() {
    this.appendInputHidden();
  }

  appendInputHidden(): void {
    const input = document.createElement('input');
    input.value = this.value ?? '';
    input.type = 'hidden';
    this.hostElement.appendChild(input);
    this.hiddenInput = input;
    this.updateInputHiddenName();
  }

  /**
   * Without a name, the hidden input must not be sent with the form
   * (a `name` of `undefined` would send the field "undefined").
   */
  updateInputHiddenName(): void {
    if (!this.hiddenInput) {
      return;
    }
    if (this.name) {
      this.hiddenInput.name = this.name;
      this.hiddenInput.id = this.name;
    } else {
      this.hiddenInput.removeAttribute('name');
      this.hiddenInput.removeAttribute('id');
    }
  }

  updateInputHidden(value: string = this.value): void {
    if (!this.hiddenInput) {
      return;
    }
    this.hiddenInput.value = value ?? '';
  }

  /**
   * Option ids are not derived from the option value: a value can be empty,
   * contain spaces or match another id, which breaks `aria-activedescendant`.
   */
  getOptionId(index: number) {
    return `${this.comboboxId}-option-${index}`;
  }

  selectOption = (index) => {
    this.currentIndex = index;
    this.value = readOptions(this.hostElement)[index].value;
    emitEvent(this, 'scale-change', { value: this.value });
  };

  handleOptionChange(index) {
    this.currentIndex = index;

    if (index > -1) {
      this.bringIntoView(index);
    }
  }

  bringIntoView(index) {
    const options: NodeListOf<HTMLElement> =
      this.scrollContainer.querySelectorAll('[role=option]');

    if (hasOverflow(this.scrollContainer)) {
      keepInView(options[index], this.scrollContainer);
    }

    if (!isInView(options[index])) {
      options[index].scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }

  setOpen(open) {
    if (this.open === open) {
      return;
    }

    if (this.disabled) {
      return;
    }
    // read-only only blocks opening, so blur can still close a list opened before readonly was set
    if (open && this.readonly) {
      return;
    }
    this.open = open;

    if (!this.open) {
      this.comboEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      this.comboEl.focus();
      this.currentIndex = -1;
    } else {
      // Initialize currentIndex to the currently selected item so that keyboard
      // navigation starts from the right position and the item is highlighted.
      this.currentIndex = readOptions(this.hostElement).findIndex(
        ({ value }) => value === this.value
      );
    }
  }

  handleOptionClick(event, index) {
    event.stopPropagation();
    if (this.readonly || readOptions(this.hostElement)[index].disabled) {
      return;
    }

    this.handleOptionChange(index);
    this.selectOption(index);
    this.setOpen(false);
  }

  getSearchString(char) {
    if (typeof this.queryTimeout === 'number') {
      window.clearTimeout(this.queryTimeout);
    }

    this.queryTimeout = window.setTimeout(() => {
      this.queryString = '';
    }, 500);

    this.queryString += char;
    return this.queryString;
  }

  buildQueryString(char) {
    this.setOpen(true);

    const queryString = this.getSearchString(char);
    const queryIndex = getIndexByChar(
      readOptions(this.hostElement),
      queryString,
      this.currentIndex + 1
    );

    if (queryIndex >= 0) {
      this.handleOptionChange(queryIndex);
    } else {
      window.clearTimeout(this.queryTimeout);
      this.queryString = '';
    }
  }

  handleKeyDown = (event) => {
    const { key } = event;
    const options = readOptions(this.hostElement);
    const action = getActionFromKey(event, this.open);
    emitEvent(this, 'scale-keydown', event);

    // read-only: focusable like a native read-only input, but no key opens it or picks an option
    if (this.readonly) {
      return;
    }

    switch (action) {
      case Actions['Last']:
      case Actions['First']:
        this.setOpen(true);
      case Actions['Next']:
      case Actions['Previous']:
      case Actions['PageUp']:
      case Actions['PageDown']:
        event.preventDefault();
        return this.handleOptionChange(
          jumpToIndex(this.currentIndex, action, options)
        );
      case Actions['CloseSelect']:
        event.preventDefault();
        if (options[this.currentIndex]?.disabled) {
          return;
        }
        if (this.currentIndex !== -1) {
          this.selectOption(this.currentIndex);
        }
      case Actions['Close']:
        event.preventDefault();
        return this.setOpen(false);
      case Actions['Type']:
        return this.buildQueryString(key);
      case Actions['Open']:
        event.preventDefault();
        return this.setOpen(true);
    }
  };

  handleBlur = () => {
    this.setOpen(false);
    emitEvent(this, 'scale-blur');
  };

  handleFocus = () => {
    emitEvent(this, 'scale-focus');
  };

  handleClick = () => {
    // * This is a fix to prevent the dropdown from being opened when the user clicks on another combobox.
    // ! https://github.com/telekom/scale/issues/2285
    if (activeDropdown && activeDropdown !== this) {
      activeDropdown.setOpen(false);
    }

    this.setOpen(!this.open);
    activeDropdown = this;

    const indexOfValue = readOptions(this.hostElement).findIndex(
      ({ value }) => value === this.value
    );
    if (indexOfValue > -1) {
      setTimeout(() => {
        this.bringIntoView(indexOfValue);
      });
    }
  };

  render() {
    const element =
      readOptions(this.hostElement).find(({ value }) => value === this.value) ??
      ({} as any);

    const ValueElement = element.ItemElement;
    const hasEmptyValueElement = element.value === '';
    const helperTextId = this.helperTextId;
    const describedBy = [
      this.helperText ? helperTextId : null,
      this.ariaDetailsId,
    ]
      .filter(Boolean)
      .join(' ');
    const ariaDescribedByAttr = { 'aria-describedby': describedBy };

    return (
      <Host>
        <div part={this.getBasePartMap()}>
          <div part="combobox-container">
            <label id={`${this.comboboxId}-label`} part="label">
              {this.label}
            </label>
            <div
              ref={(el) => (this.comboEl = el)}
              aria-controls={`${this.comboboxId}-listbox`}
              aria-expanded={this.open ? 'true' : 'false'}
              aria-haspopup="listbox"
              aria-labelledby={`${this.comboboxId}-label`}
              aria-details={this.ariaDetailsId}
              id={this.comboboxId}
              part="combobox"
              role="combobox"
              tabindex={this.disabled ? '-1' : '0'}
              onBlur={this.handleBlur}
              onFocus={this.handleFocus}
              onClick={this.handleClick}
              onKeyDown={this.handleKeyDown}
              {...(this.open && readOptions(this.hostElement)[this.currentIndex]
                ? {
                    'aria-activedescendant': this.getOptionId(
                      this.currentIndex
                    ),
                  }
                : {})}
              {...(describedBy ? ariaDescribedByAttr : {})}
              {...(this.invalid ? { 'aria-invalid': 'true' } : {})}
              {...(this.readonly ? { 'aria-readonly': 'true' } : {})}
            >
              <span part="combobox-value">
                {hasEmptyValueElement ? '' : ValueElement}
              </span>
            </div>
            <div part="listbox-pad" ref={(el) => (this.listboxPadEl = el)}>
              <div
                ref={(el) => (this.scrollContainer = el)}
                part="listbox-scroll-container"
                onMouseDown={(e) => {
                  e.preventDefault();
                }}
              >
                <div
                  part="listbox"
                  role="listbox"
                  id={`${this.comboboxId}-listbox`}
                  aria-labelledby={`${this.comboboxId}-label`}
                  tabindex="-1"
                >
                  {readOptions(this.hostElement).map(
                    ({ value, disabled, ItemElement }, index) => (
                      <div
                        role="option"
                        part={this.getOptionPartMap(index, disabled)}
                        id={this.getOptionId(index)}
                        onClick={(event) => {
                          this.handleOptionClick(event, index);
                        }}
                        {...(value === this.value
                          ? { 'aria-selected': 'true' }
                          : {})}
                        {...(disabled ? { 'aria-disabled': 'true' } : {})}
                      >
                        {ItemElement}
                        {value === this.value ? (
                          <div>
                            <scale-icon-action-checkmark
                              size={16}
                            ></scale-icon-action-checkmark>
                            <span class="sr-only">
                              {this.ariaLabelSelected}
                            </span>
                          </div>
                        ) : null}
                      </div>
                    )
                  )}
                </div>
              </div>
            </div>
            {this.allowClear && this.value ? (
              <scale-icon-action-close
                accessibility-title="close"
                part="clear"
                onClick={this.handleClearClick}
              ></scale-icon-action-close>
            ) : (
              <div part="icon">
                {this.open ? (
                  <scale-icon-navigation-collapse-up
                    decorative
                    size={DEFAULT_ICON_SIZE}
                  />
                ) : (
                  <scale-icon-navigation-collapse-down
                    decorative
                    size={DEFAULT_ICON_SIZE}
                  />
                )}
              </div>
            )}
          </div>
          {this.helperText && (
            <scale-helper-text
              helperText={this.helperText}
              variant={this.invalid ? 'danger' : this.variant}
              id={helperTextId}
            ></scale-helper-text>
          )}

          {this.disabled && (
            <div class="hcm-disabled">{this.hcmLabelDisabled}</div>
          )}
        </div>
      </Host>
    );
  }

  getBasePartMap() {
    const animated = this.value != null && this.value !== '';

    return classNames(
      'select',
      this.open && `open`,
      this.disabled && `disabled`,
      this.readonly && `readonly`,
      this.transparent && 'transparent',
      this.invalid && `invalid`,
      this.currentIndex > -1 && `steal-focus`,
      animated && 'animated',
      this.helperText && 'has-helper-text',
      this.floatingStrategy && `strategy-${this.floatingStrategy}`,
      this.hideLabelVisually && 'hide-label'
    );
  }

  getOptionPartMap(index: number, disabled: boolean) {
    return classNames(
      'option',
      index === this.currentIndex && `current`,
      disabled && `disabled`
    );
  }

  private handleClearClick = (event: MouseEvent) => {
    event.stopPropagation();
    if (this.disabled || this.readonly) {
      return;
    }

    this.value = '';
    this.currentIndex = -1;
    emitEvent(this, 'scale-change', { value: this.value });
  };
}
