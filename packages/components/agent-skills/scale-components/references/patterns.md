# Patterns

Start points for common screens, in plain HTML. Change the bindings and events to the syntax of your framework (see its file in `frameworks/`). Check each tag on its component page before you add more attributes.

## Form

- Each control has a `label`. Mark required fields with `required`.
- On error: set `invalid` and put the error text in `helper-text`. Remove `invalid` when the value is correct.
- Buttons go below the form, aligned left. The main action is first and is the only `primary` button.

```html
<form id="contact" novalidate>
  <scale-text-field label="Name" name="name" required></scale-text-field>
  <scale-text-field
    label="Email"
    name="email"
    type="email"
    required
    invalid
    helper-text="Enter your email address, for example name@example.com"
  ></scale-text-field>
  <scale-dropdown-select label="Topic" name="topic">
    <scale-dropdown-select-item value="billing"
      >Billing</scale-dropdown-select-item
    >
    <scale-dropdown-select-item value="contract"
      >Contract</scale-dropdown-select-item
    >
  </scale-dropdown-select>
  <scale-radio-button-group label="Contact me by">
    <scale-radio-button
      name="channel"
      value="email"
      label="Email"
      checked
    ></scale-radio-button>
    <scale-radio-button
      name="channel"
      value="phone"
      label="Phone"
    ></scale-radio-button>
  </scale-radio-button-group>
  <scale-checkbox
    name="terms"
    label="I agree to the terms of use"
    required
  ></scale-checkbox>
  <div class="actions">
    <scale-button type="submit">Send</scale-button>
    <scale-button type="button" variant="secondary">Cancel</scale-button>
  </div>
</form>
```

```css
#contact {
  display: grid;
  gap: var(--telekom-spacing-composition-space-06);
  max-width: 40rem;
}
#contact .actions {
  display: flex;
  gap: var(--telekom-spacing-composition-space-04);
}
```

## Confirm dialog

Use a modal only to confirm a critical or not reversible action. The `heading` names the action. The main action is the last button.

```html
<scale-modal heading="Delete the file?" size="small">
  <p>You can not undo this action.</p>
  <scale-button slot="action" variant="secondary">Cancel</scale-button>
  <scale-button slot="action">Delete</scale-button>
</scale-modal>
```

```js
const modal = document.querySelector('scale-modal');
modal.opened = true; // open
modal.addEventListener('scale-close', () => {
  /* the user closed it: Escape, close button or backdrop */
});
```

## Feedback after an action

- Next to the related content: `scale-notification` (default `type="inline"`).
- For the whole page or section: `type="banner"`.
- Short confirmation that goes away: `type="toast"` with `delay`. The toast does not position itself, so place it with your own CSS. Do not use `delay` for errors or for messages that the user must act on.
- While data loads: `scale-loading-spinner` with `text`.

```html
<scale-notification
  variant="success"
  heading="Your message was sent"
  opened
></scale-notification>

<scale-notification
  type="toast"
  variant="success"
  heading="Saved"
  delay="4000"
  opened
></scale-notification>

<scale-notification
  variant="danger"
  heading="The message was not sent"
  dismissible
  opened
>
  <span slot="text">Check your connection and try again.</span>
</scale-notification>

<scale-loading-spinner text="Loading data"></scale-loading-spinner>
```

## Page frame

```html
<scale-telekom-app-shell>
  <scale-telekom-header slot="header" app-name="Customer portal" logo-href="/">
    <scale-telekom-nav-list slot="main-nav" variant="main-nav">
      <scale-telekom-nav-item active
        ><a href="/">Overview</a></scale-telekom-nav-item
      >
      <scale-telekom-nav-item
        ><a href="/contracts">Contracts</a></scale-telekom-nav-item
      >
    </scale-telekom-nav-list>
  </scale-telekom-header>

  <scale-grid>
    <scale-grid-item size="4,8,16">
      <h1>Overview</h1>
    </scale-grid-item>
    <scale-grid-item size="4,4,8">
      <scale-card>Contract details</scale-card>
    </scale-grid-item>
    <scale-grid-item size="4,4,8">
      <scale-card>Invoices</scale-card>
    </scale-grid-item>
  </scale-grid>

  <scale-telekom-footer slot="footer">
    <scale-telekom-footer-content>
      <span slot="notice">© Deutsche Telekom AG</span>
      <ul slot="navigation">
        <li><a href="/imprint">Imprint</a></li>
        <li><a href="/privacy">Data privacy</a></li>
      </ul>
    </scale-telekom-footer-content>
  </scale-telekom-footer>
</scale-telekom-app-shell>
```

For mobile navigation and flyouts, read the `scale-telekom-header` page.
