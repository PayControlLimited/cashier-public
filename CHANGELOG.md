# Changelog

## Unreleased

## 1.8.0

### Added

- Use `hostRiskContext` to pass merchant-collected risk signals for the
  collectors enabled in `payment_types`, including Breeze risk sessions for
  card payins. Supply `hostRiskContext.breeze.sessionId` before mounting Cashier.
- Set `--pc-background-button-primary-image`,
  `--pc-background-button-primary-disabled-image` or
  `--pc-background-suggested-amount-active-image` in `uiTheme` to add gradients
  to primary buttons and the selected suggested amount.
- Set `--pc-color-semantic-surface-foreground` in `uiTheme` to choose the
  foreground on solid status surfaces independently of inline status colours.
- Offer Google Pay for eligible deposits in React and Custom Element checkouts.
  Cashier uses Google's official button and the Payment API's `TEST` or
  `PRODUCTION` configuration. The payment uses the amount and currency approved
  in the Google Pay sheet. The button style follows the footer's contrast.
  Cashier keeps the wallet button in place while checking availability and
  awaiting approval.
- Configure the palette with shadcn-compatible `uiTheme` variables. In the
  current palette, `--pc-color-primary` fills the main action and
  `--pc-color-secondary` fills supporting actions. `--pc-color-brand` and
  `--pc-color-brand-foreground` set the brand pair. Set `uiTheme.themeTokenVersion`
  to `2` or supply a primary or secondary foreground to identify this palette.
  Use `--primary` or `--secondary` when overriding one role by itself.
- Use `uiColorScheme` to select `light`, `dark`, `system` or `calculated`. The
  default, `calculated`, uses a fixed, opaque theme background and falls back
  to light. Explicit merchant colours retain their values.
- Customise shared insets and stack and inline gaps in `uiTheme`.
  `--pc-space-layout-factor` scales their lengths, and
  `--pc-space-layout-factor-compact` also scales narrow layouts below `36rem`
  of Cashier width. Exact component overrides, including zero, take precedence.
- Call `refreshTheme()` on the Cashier handle or Custom Element after changing
  scoped CSS. It refreshes the theme without replacing the payment form.
- Custom payment details and confirmation screens can read `model.canGoBack`
  to display Back only when the current flow offers it.

### Changed

- Missing, invalid or expired Coinflow host context falls back to the
  merchant-loaded nSure SDK when available. If no device ID is available,
  Cashier submits the payment for routing without it.
- Unbranded card details in Combo View use the standard payment form panel.
- Deposit bonus previews show a labelled reward row in the secondary tint.
- Bonus messages use standard text size when the progress bar is hidden.
- Cashier guidance and pending-withdrawal prompts use the Secondary Tinted
  palette. Prompts use success colours for completed actions and danger colours
  for errors. Payment selection and suggestions after a failed payment display
  the payment method's logo on the same guidance surface as the payment details
  prompt.
  Filled icons and progress graphics align with the payment list's media column.
- Branded cards tint network colours with the Cashier theme. Fields and
  network marks follow the card's local colour scheme.
  Field borders match the standard inputs' contrast, and placeholders use the
  standard colour mix with the card's fill and text colours. Validation labels
  and messages share a contrast-adjusted error colour with the default
  invalid outline, including after focus leaves Hosted Fields. Stock card
  surfaces limit brightness to keep validation text recognisably red. Custom
  card and field colours take precedence. Set
  `--pc-color-input-error-foreground` in a card brand's theme scope to set the
  validation text colour for both native and hosted fields.
- Invalid inputs keep their error border when blurred. Focus rings follow
  keyboard focus.
- Buttons show a thin edge and translucent halo on keyboard focus. Explicit
  button focus ring colour and size settings take precedence.
- Cashier styles scope their CSS reset to PayControl elements in React and
  Custom Element integrations. Apply your own reset if your host page relied
  on Cashier's reset for its controls or typography.
- Selectable payment rows and picker triggers expose native buttons, allowing
  embedded fields, links and actions to work independently. For styles that
  target `[role="button"]` or `[aria-expanded]` on a row or trigger container,
  use the `data-pc-interactive` and `data-pc-expanded` hooks. Browser automation
  can select the visible label or the button by its accessible name.
- Standalone payment details show the editable amount and suggestions before
  the bonus or offer picker and other payment fields. Checkout summaries align
  with neighbouring panels, and accordion summaries use the same inset as
  their expanded forms. Checkout item lists and accordion summaries use closer
  spacing between rows.
- Unselected suggested amounts use the same panel-derived neutral fill as
  payment inputs. Suggested Amount colour overrides still apply, and the
  selected suggestion uses Primary by default. Disabled suggestions use a
  softer label colour.
- Empty payment fields use a softer calculated placeholder colour in Cashier
  and Hosted Fields. Custom input and card placeholder colours take precedence.
- Cashier uses the shared PayControl Card, input focus and Accent colours by
  default. Merchant theme overrides and Cashier's corner radii still apply.
- Cashier uses smaller panel insets on narrow embeds and scales headings with
  its width. Sticky headings remain close in size to their expanded state.
  Branded saved-card forms have a taller minimum height for the card brand and
  security-code field. Saved and new card fields align with neighbouring panels.
- When the balance badge is hidden, Deposit and Withdraw use equal-width tabs
  that wrap long labels. Keyboard arrows move focus, and Enter or Space
  activates the focused tab. When the balance is shown, it stays beside the
  method switcher on narrow screens when both controls fit.
- Payment notifications and styled checkout messages share the interactive
  prompt surface and padding. Messages without a configured size use the
  notification text size and line height. Notification text uses the
  configured semantic foreground, with older Panel colours as fallbacks.
- Payment lists, grids, accordions and pickers share themed hover and border
  defaults. Light themes give selectable rows and the suggested payment card a
  more visible hover colour. Neutral buttons derive their hover colour from
  their own fill and foreground. Status surfaces derive their colours from the
  status accent. Card defaults to the canvas colour and respects an explicit
  Card colour, Muted colour or configured canvas. The base corner radius is
  `0.45rem`.
- Use `foreground` theme roles for text and icons. A `foreground` value takes
  precedence over its corresponding `text` role in the same theme or CSS scope.
- Checkout uses offer terminology and falls back to merchant translations under
  existing bonus and CTA keys.

### Deprecated

- Enable the `coinflow` collector in `payment_types` for all merchants and
  environments that can route card payins to Coinflow. The legacy device ID
  collection path for card payins without a matching descriptor is deprecated.

### Fixed

- Cashier bottom drawers slide in and out with a coordinated backdrop fade.
  Drag the compact header to dismiss the drawer. Pickers keep their header
  within the Cashier preview when their content scrolls. Use
  `--pc-motion-duration-drawer-enter` and `--pc-motion-duration-drawer-exit`
  to set the panel and backdrop timing together.
- Bonus terms text aligns with the drawer title.
- Escape closes the Bonus terms drawer and returns focus to the bonus picker.
- Return to payment selection when going Back from a declined payment's retry
  form, and keep Back within the selected method after switching between Deposit
  and Withdraw.
- Unavailable payment methods and saved cards keep their full logo size in
  grid layouts while retaining the dimmed styling.
- Suggested payment methods on the failed-payment summary use the same logo
  sizing as the payment method list.
- Saved card forms use the detected network logo when the API supplies the
  standard generic card logo, including from a versioned static release.
  Custom artwork still takes precedence.
- Branded card fields keep input text and placeholders readable on the field
  fill, including when a theme sets the fill alone. Resting fields sit closer
  to the card colour. Validation messages and outlines use the theme's error
  hue at a shade chosen for contrast with the card.
- An attached fee summary shares the amount panel's outer border colour.
- Standalone plain checkout messages use the same theme padding as notifications.
- The checkout clears “All set” as soon as the amount becomes invalid. The
  amount limit message still waits briefly while the payer types.
- Disabled amount suggestions and the pending-withdrawal dismiss button hover
  retain their theme colours in Chromium.
- Payers can switch payment types in the combo picker while correcting an
  editable amount. Cashier validates the amount for the selected type before
  submission.
- Choosing a suggested withdrawal amount validates it immediately. Payers
  can submit an otherwise complete form without refocusing the amount field.
- Selectable payment lists show an eligible preselected bonus's awards before
  the payment details open. Back preserves an explicit bonus choice for the
  selected payment type, including choosing no bonus. Choosing a different
  payment type can apply that type's own eligible default.
- Cashier hides Back when a locked amount opens the only eligible payment type
  directly, and keeps it hidden while the payment result loads.
- Fixed payment controls and the picker stay clear of scrolled content. The
  fades appear only where more content can scroll into view, and clear at the
  edges and over pinned headings or interactive prompts. Scroll gestures over
  the fixed controls also scroll the form.
- A checkout with no available payment types hides amount entry and its payment
  action. If payment types fail to load, Cashier offers a retry action using
  the error prompt's colour. Loading indicators contrast with the disabled
  button fill during payment processing.
- Card branding stays stable during brief changes in brand detection and
  returns to the neutral palette when the brand remains unresolved. Renaming a
  saved card preserves its configured security-code footer logo.
- Card fields, their loading indicators and Hosted Fields use the active card
  input colours, including dark card panels inside light checkouts and under
  strict Content Security Policy. Cashier sends compiled theme CSS only to
  Hosted Fields receivers that advertise support.
- Theme updates to a Custom Element preserve payer overrides for an equivalent
  offer catalogue. A new anonymous session clears the previous payer's overrides
  even when the host reuses its configuration object.
- Review messages retain the amount when a payer changes to a type whose form
  has no amount field, including Flexepin. Summary values use the row's semantic
  colour. The Withdrawable row highlights and clears alongside the insufficient
  balance error while editing a withdrawal amount.
- Dropdowns preserve focus when payers move on after making a selection.
  Single-choice controls work by pointer and keyboard inside dialogs. Closing
  a payment drawer preserves its parent form.

## 1.7.2

### Added

- Cashier displays sections supplied by the Payment API in payment-method lists,
  grids, accordions and picker drawers. Custom renderers can use the optional
  `paymentTypeGroups` field to display the same sections.
- Read-only payment steps, such as a QR code the payer scans with their banking
  app, show “Waiting for your payment” in place of a submit button. Cashier
  advances when the payment status allows it. Merchants can customise the
  message with `payment.awaiting_payment`.

### Changed

- Cashier now lists available saved accounts first, then unavailable saved
  accounts, then new payment methods, within each section or across the list
  when there are no sections. Set `uiPaymentTypesSort` to `as-provided` to keep
  the Payment API order. The default is `accounts-first`. Integrations that
  construct a complete `CashierConfig` must supply this field.
- Currency displays show up to 20 fractional digits by default so small
  positive amounts stay visible. Explicit precision settings in
  `currencyFormatOptions` control display rounding.
- Unavailable saved payment methods show an **Unavailable** badge. Direct
  links explain that the method is unavailable and offer applicable recovery
  actions. Merchants who customised `account.saved_card_expiry_invalid` can
  customise the new explanation with `account.unavailable.description`.

### Fixed

- Payment methods that require an amount reject missing, malformed, zero and
  negative amounts, including when the amount is locked or hidden. Small
  positive decimals retain their exact value, and payers can correct malformed
  prefills when the amount is editable.
- Amount validation uses the same effective limits before and after method
  selection, including saved-account limits and gaps between supported ranges.
  Cashier displays those ranges in the configured currency and locale. If the
  withdrawable balance is the tighter payout limit, Cashier shows
  “Insufficient balance.” before submission, using `error.insufficient_balance`.
- Payment methods that require no amount omit `amount` from the request.
  Switching between methods preserves the editable amount draft, and **Continue**
  remains available in amount-first flows that offer only amountless methods.
- A confirmed zero-price checkout calls `onNoPaymentRequired` once, even if
  the payer clicks **Return to shop** repeatedly. Pending and expired zero-price
  checkouts show their checkout status without an amount validation error.
- Repeated payment methods open the correct form and saved account without
  carrying over another method's values. An empty payment-method response
  clears previous choices.
- Cashier retains recovery for an in-flight payment when React Suspense
  temporarily hides it.
- Informational payment methods show payment information instead of prompting
  payers to enter details or indicating that the method is ready to pay.
- Keyboard focus stays visible on payment-method rows, accordion headers and
  floating pickers, and is preserved when choosing a method from a compact menu.

## 1.7.1

### Added

- Added independent modal, drawer, status artwork and circular-progress colour
  roles, plus card input aliases with active-brand precedence. Card aliases
  apply consistently to local cardholder fields, loading controls and secure
  Hosted Fields through existing generic input roles.

### Fixed

- Empty payment-method accordion footers no longer leave a blank strip. Fees,
  totals and merchant content remain visible when present.
- Payment-method logos retain their rounded edges in Firefox after picker and
  drawer transitions, including at fractional layout positions.
- Returning from a payment summary keeps the last entered amount for the next
  payment, including after switching through a recovery suggestion. Fees and
  discounts do not replace that entry. Locked amounts remain merchant-controlled.
- Choosing the suggested payment method after a failed payment correctly starts
  a new attempt, instead of rejecting the next card payment before submission.
- Delayed secure-field autofocus no longer takes focus back after the payer
  moves to another input.

- Summary text, including numeric payment references and date-like strings,
  now displays exactly as supplied. Structured amounts retain exact decimal
  values and use their declared currency across standard and custom summaries.

- Secure card fields recover after interrupted loading and configuration
  changes. Slow startup stays in the loading state and recovers automatically,
  without requiring a retry action or submitting a payment.
- Card branding and input grouping updates preserve the selected payment
  account, checkout amount and entered card details, keeping valid card
  payments available after presentation changes.
- Keep long summary values from squeezing labels into vertical text on narrow
  screens.
- Aligned the bonus-summary theme catalogue with the standalone runtime award
  callout, including existing aliases, spacing, typography and sizing.
- Fixed bonus-summary radius overrides competing with the base panel radius.
- Isolated component theme CSS between Cashier instances and previews. Scoped
  drawers now dismiss before their containing dialog and restore focus.
- Isolate provider POST iframe targets and guard popup cleanup by Cashier
  instance ownership while preserving merchant return windows. Closing a reused
  provider window still reaches the payment summary after its action changes.
  Equivalent status updates do not repeat provider form submissions.

- Uncertain payment recovery remains visible while a locale change reloads
  translations, including when translation loading fails. The original purchase
  stays locked until the merchant reconciles the existing payment.

## 1.7.0

### Added

- Added merchant-owned `presentation.elements` for purchase items, awards,
  Markdown text, notices and link actions. Groups control screen visibility,
  result-status filtering, placement and layout. Global content follows current
  configuration; payment-scoped facts are captured when Pay is committed and
  retained through provider handoffs and results.
- Added `offers`, `CashierOffer` and `uiOffers*` for selectable discounts and
  rewards using the existing eligibility and picker flows. Only an explicit
  `submission.bonusCode` is sent to the existing Payment API; offer IDs and
  displayed coupon codes are never submitted implicitly. Unchanged-price offers
  can refresh their catalogue without a checkout callback; the payer’s entered
  amount remains authoritative.
- Added informational item and order price comparisons, including original and
  current prices, fixed/percentage discounts and
  merchant-rounded line amounts. These display values do not calculate the
  amount charged.
- Added merchant-confirmed checkout updates through
  `onCheckoutUpdateRequested` and `resolveCheckoutUpdate`. Cashier applies the
  amount, order revision, selection and payment content together, preserves
  entered details and secure fields, and blocks Pay while prices are pending,
  expired or unconfirmed. Order refresh is available for locked, identified
  orders with a merchant update handler; unavailable recovery directs the payer
  to the merchant. Confirmed zero-price orders use `onNoPaymentRequired`
  to return control to the merchant without creating a payment.
- Added merchant-supplied purchase recovery, optional `paymentContextId`
  correlation and pure validation exports at the root and `/purchase` entry.
  Recovery preserves original payment facts, including offer bindings and
  comparison prices; missing or mismatched context is omitted. Historical
  recovery versions remain supported. Hosted integrations negotiate these
  capabilities explicitly. New checkout handle methods are optional on
  `CashierHandle`, preserving existing handle implementations and mocks.

- Added localised offer and checkout defaults for all shipped languages, with
  merchant translations taking precedence. Offers retain released bonus-key
  translations until an offer-specific translation is supplied.

### Changed

- Uncertain payment creation prevents another submission even when
  `onEmbeddingStateChanged` is not configured. Hosts can reconcile a discovered
  payment ID without creating a replacement payment.
- Locked amounts retain useful combo views, payment-method choices, secure card
  fields and eligible offers. Flows with no useful entry controls advance to
  the next step without creating a payment. Use `uiComboView: false` for a
  separate flow. Background configuration updates preserve the current screen.
- Branded card panels use a more compact minimum height while retaining room
  for stored-card security-code fields and larger content.

### Deprecated

- Bonus-named configuration, styles, callbacks and handle methods are superseded
  by their [offer equivalents](README.md#legacy-bonus-migration). Existing bonus integrations, selectors and theme
  tokens remain supported through compatibility adapters. Invalid individual
  legacy bonus awards are skipped without disabling payment; strict atomic
  validation applies to new offers and presentation elements.

### Fixed

- Concurrent payment submissions are rejected while creation is pending.
  Obsolete creation requests are cancelled when the payer changes or
  Cashier unmounts. Late responses cannot update the replacement checkout.
  Known payment recovery survives unmounting inside `onPaymentCreated`;
  status observation starts after that callback. An aborted request still
  requires recovery if its server outcome is unknown.

- Secure card fields initialise after navigation and field-container changes.
  Slow iframe navigation has a separate startup window, and fields can become
  ready when an embedded browser suspends animation frames. The card panel and
  loading skeleton remain visible until startup completes; failed startup shows
  an unavailable message, which clears after a late successful load.
- Provider iframe navigation starts after attachment, preventing its initial
  blank document from interrupting the handoff. Ordinary updates preserve the
  existing frame without repeating the provider request.
- Locked amounts remain fixed after draft restoration, asynchronous payment
  preparation and switching methods after failure. Amount suggestions and bonus
  top-up actions stay hidden, invalid locked amounts show one error, and
  separate accordion summaries retain their amount, fees and totals.
- Empty accordion forms and hidden bonus pickers no longer reserve unused space.
  Payment-method pickers show keyboard focus outlines that follow themed corners.
- Ready combo views retain the ready translation key when its translation is
  unavailable instead of requesting details that are already complete.

## 1.6.2

### Added

- Added `extraAttributes` to payment-type loading so payment-type, limit and fee
  rules can use the same attributes as payment creation. Non-empty attributes
  require a Payment API that supports `POST /payment-types`.

- Added `onEmbeddingStateChanged` and the `getEmbeddingState`, `requestBack`,
  `requestClose` and `reconcile` handle methods for React and web-component
  hosts. Hosts can observe readiness, errors and payment recovery, check
  whether closing is safe, navigate back and refresh an existing payment's
  status without submitting again. Back and close requests are blocked during
  an active payment or an uncertain creation result. Enabling the observer
  also prevents another submission when payment creation could not be confirmed.

- Added `onEmbeddingPresentationTextChanged` for React hosts to receive the
  translated title, Close and connection-loss labels, together with the current
  locale, for their surrounding payment UI.

- Added `layout="content"` for React hosts that size their container to Cashier
  content. The default is `layout="viewport"`. Changing layout preserves the
  current payment flow.

- Added support for Cashier handle updates during initial loading and across
  configuration changes for the same API, merchant and user. Updates cover user
  details, balances, bonuses and bonus selection. Changing the API, merchant or
  user clears these overrides; assigning the web component's `config` still
  clears them.

- Added optional `hostRiskContext.coinflow` for card payins using a device ID
  collected on the merchant's site. Supply `deviceId` and `expiresAt`; expired
  context blocks card verification and submission until refreshed. The error
  message uses the `error.host_risk_context_expired` translation key. Explicit
  `coinflowDeviceId` payment-field values take precedence.

- Added notification message parameters so users see values such as minimum
  deposits and required crypto confirmations in place of `{placeholder}` text.
  Parameter values are displayed as plain text.

### Changed

- Updating `uiTheme` now preserves the current payment flow and open provider
  content.

### Fixed

- Fixed Cashier browser startup when the package was built alongside tests.
- Fixed Safari cross-origin console errors when secure card fields initialise or
  reconfigure.
- Fixed dropdown fields overflowing narrow Cashier containers when an option has
  a long label.

## 1.6.1

### Added

- Added `returnUrl`, sent on payment creation, so the payer is delivered to a
  merchant page once the payment flow is finished. Set it when a provider opens
  a window of its own that Cashier cannot close: the merchant page loads there
  and decides what happens to that window. Cashier leaves the provider window of
  a payment created with a return URL open for the merchant page to close. The
  host must be listed in `returnUrlHosts` on the merchant configuration or
  payment creation is rejected, `paymentId` is appended to the URL, and a
  provider page rendered inside Cashier is never redirected.

### Fixed

- Fixed spurious origin-mismatch errors while secure card fields are loading,
  including cross-origin startup errors in Safari.
- Screen readers can announce helper text and validation errors when focusing
  payment text inputs and multiline fields.
- Selection fields connect their error and helper text to the control so screen
  readers can announce it when the field receives focus.

- The payment summary now updates on its own when a payment finishes after the
  user has completed their part of the flow. Previously a payment still marked
  pending at that moment stayed pending on screen until the page was reloaded,
  even once it had succeeded or failed. `onPaymentUpdated` is called with the
  final status when this happens.

- Card payments can continue when the issuer's 3DS Method callback is missing,
  once timeout reporting is enabled in the PayControl environment. Keep the
  active Cashier mounted: full recreation resumes status observation only.
- Persistent payment-status `404` responses show **Try again** after 60 seconds.
  Cashier retains the payment and prevents a second attempt while status access
  is unavailable.

## 1.6.0

### Added

- Added separate typography settings for input labels, amount-limit text, helper
  text and error messages. Set these CSS variables in your theme; explicit
  values are also passed to Hosted Fields:
  - Labels: `--pc-font-input-label-size`,
    `--pc-font-input-label-line-height`, `--pc-font-input-label-weight`,
    `--pc-font-input-label-letter-spacing`, `--pc-font-input-label-style`,
    `--pc-font-input-label-text-transform`.
  - Amount-limit text: `--pc-font-input-meta-size`,
    `--pc-font-input-meta-line-height`, `--pc-font-input-meta-weight`,
    `--pc-font-input-meta-letter-spacing`, `--pc-font-input-meta-style`,
    `--pc-font-input-meta-text-transform`.
  - Helper text: `--pc-font-input-helper-size`,
    `--pc-font-input-helper-line-height`, `--pc-font-input-helper-weight`,
    `--pc-font-input-helper-letter-spacing`, `--pc-font-input-helper-style`,
    `--pc-font-input-helper-text-transform`.
  - Error messages: `--pc-font-input-error-size`,
    `--pc-font-input-error-line-height`, `--pc-font-input-error-weight`,
    `--pc-font-input-error-letter-spacing`, `--pc-font-input-error-style`,
    `--pc-font-input-error-text-transform`.
- Added optional card expiry-date checks, disabled by default. Merchants can
  reject expired dates and limit how far into the future a date may be, with
  compatible Hosted Fields. When enabled, saved cards marked as having an
  invalid expiry cannot be selected but can still be deleted; users can enter
  a new card where that option is available.
- Added `resumePaymentId` so hosts can resume an existing payment after
  recreating Cashier. Available as a top-level React prop or Custom Element
  DOM property.
- Added `presentation` to customise individual parts or entire Cashier screens
  in React and Custom Element integrations. Cashier continues to handle payment
  processing and validation. Custom summary actions use
  `presentation.options.summary.actions`; existing `config.summaryActions`
  settings remain supported.
- Added validation, instructions, prefilled values and conditional fields to
  forms shown by providers during a payment. Users see input errors before
  submitting and only need to complete fields relevant to their choices.
- Added payment details that update with the user's selections, such as a
  crypto deposit address for the chosen asset and network.
- Added more specific translated field notices, such as deposit instructions
  for a selected asset, with a general message as fallback.

### Changed

- Tightened `uiSuggestAmounts` validation. Only numeric entries such as `10` or
  `10.50` are accepted; malformed entries are ignored.

### Deprecated

- Deprecated the unused `paymentStatus` and `redirect` fields on
  `CashierPaymentCreatedResponse`. `onPaymentCreated` provides the payment ID;
  use [`onPaymentUpdated` or `onPaymentFinished`](README.md#payment-callbacks) for status and redirect details.

### Fixed

- Fixed configured error borders disappearing when an input loses focus.
  `--pc-color-input-danger-border` now keeps the border visible while the input
  is invalid.
- Fixed payments getting stuck after connection loss or returning to a
  backgrounded page. Cashier restores status updates and keeps the current
  payment open, with a retry option if recovery fails. Completion callbacks
  and navigation are no longer repeated during recovery.
- Fixed payment dropdowns showing a selection after it was cleared, or a blank
  option instead of the configured prompt. They now show the prompt until the
  user selects a value.
- Fixed Cashiers on the same page sharing API settings and loaded data. Each
  now uses its own configured `apiUrl`, loads its own data and tracks its own
  payment independently.

## 1.5.2

### Added

- Added conditional field overrides for payment fields. A field's validation pattern, required flag, or visibility can now change based on another field's current value (for example a 4-digit CVV while the card number identifies an American Express card), driven entirely by backend field configuration. Overrides are forwarded to Hosted Fields only when the iframe reports the `fieldOverrides` capability; older Hosted Fields builds keep receiving exactly the static field configuration and card-field behaviour there is unchanged.

### Changed

- Changed pending-withdrawal cancellation so Cashier asks users to confirm the selected withdrawal before sending the cancellation request.

### Fixed

- Fixed pending-withdrawal amounts using the active Cashier currency instead of each withdrawal's currency. Mixed-currency totals now stay separate, and host callback errors no longer present a successful cancellation as failed.
- Fixed preselected or already-selected bonuses disappearing from bonus pickers when the current amount is below `minAmount` but within `closeToAmount`. The picker now keeps the bonus selected and marks only the bonus item as unavailable, while both the picker and its drawer show the eligibility hint. The picker remains operable, while `bonusCode` stays excluded from payment submission until the bonus is eligible.
- Fixed Deposit and Withdraw switching leaving the previous method frozen while the next method loaded. Cashier now immediately shows a full-screen loading state and reveals the requested method only after it is ready; failed switches expose the target error state and leave method switching available for recovery.
- Fixed Hosted Fields loading replacing the entire Cashier with a full-screen loader. Cashier keeps the surrounding payment screen visible, announces the secure-field loading state to assistive technology, and shows the grouped or separate Hosted Fields loading geometry locally once that geometry is known; the loading-to-ready geometry settlement, later validation-driven layout changes, and static non-interactive error state remain supported.
- Fixed Cashier toggle thumbs blending into card payment surfaces. Toggles inside branded and unbranded card layouts now use one lighter tint of the current card surface in both checked states, ordinary toggles retain the neutral default, and explicit consumer-provided toggle colours still take precedence.
- Fixed accordion payment forms collapsing and briefly flashing the payment-type list after submission, and stopped combo-view payment pickers replaying their entrance animation when submission locks or unlocks their controls. The selected form and picker now remain mounted and non-interactive until Cashier transitions to the provider or payment summary.
- Fixed padded payment field values being accepted in the form and then rejected on submission. A value with leading or trailing whitespace is now checked exactly as it will be submitted, so the field reports the problem immediately instead of the payment failing afterwards. A value consisting only of whitespace continues to count as missing rather than invalid.
- Fixed amount fields accepting arbitrary text while typing. Amount edits now keep digits and a single decimal separator, converting a typed comma to a decimal point; invalid edits such as pasted text are rejected without changing the entered amount. This applies to payment-form, provider-form, and quick-payment amount inputs.
- Fixed payments staying in a waiting state after the user's flow ends client-side for providers that never redirect the user back - for example when the user closes the provider window. When the payment status response includes the new optional `redirect.userFlowDoneUrl`, Cashier notifies the system on reaching the summary without a terminal status so the payment progresses; without the field, behaviour is unchanged.
- Fixed live status updates stopping for one payment when a page embeds more than one Cashier and another payment on the page finished or was reset. The remaining payment keeps receiving status updates and reaches its final state without a page reload.
- Fixed provider-script replacement and remount races so stale inline or window mounts cannot initialise, navigate, or remove the active provider widget. MiFinity mounts now use unique targets and close their widget during lifecycle cleanup.

## 1.5.1

### Added

- Added localised payment-type names derived from each pending withdrawal's payment type and method alongside its date in the pending-withdrawal cancellation drawer.
- Added `onPaymentMethodChanged` and `onPaymentFormChanged` callbacks, with exported event and state types. Hosts can observe pay-in/pay-out method changes and payment-form state without exposing Hosted Fields values or tokens.
- Added conditional payment fields. Cashier filters fields and options based on earlier selections, automatically selects a sole valid option, and clears values that no longer apply.
- Added `subStatus`, structured `displayMessages`, and the exported `CashierPaymentSummaryMessage` type. Cashier supports sub-status-specific messages with fallback to general status copy.
- Added `--pc-font-size-input` and `--pc-font-line-height-input`, defaulting to `16px` and `20px`, so Cashier input typography can be configured independently of the host page.
- Added fallback payment-type names when a service-specific translation is unavailable.
- Added Coinflow chargeback-protection device identification for card pay-ins. Merchant pages must load and initialise the nSure SDK; Cashier never loads it, and submission remains unchanged if it is unavailable.

### Changed

- Changed inline combo-view payment forms, including Hosted Fields loading states, to appear without entrance motion when a payment type is selected, matching accordion forms.
- Changed quick-payment spacing so amount, bonus, and payment form panels remain evenly separated, and balanced non-card field-edge spacing while preserving hosted card layouts.

### Deprecated

- Deprecated `CashierPaymentSummaryResponse.messages` in favour of [`displayMessages`](README.md#summary-display-messages); legacy Payment API responses remain supported.

### Fixed

- Fixed select fields without a configured default showing the first option but submitting an empty value.
- Fixed explicit `uiTheme` component variables being overwritten inside nested Cashier surfaces and Hosted Fields.

## 1.5.0

### Added

- Added `fetchConfig`, disabled by default, so Cashier can apply a merchant-provided `cashierConfig` asset from the payment-types response before the payment UI appears. Client-only identity, API, session, Hosted Fields, runtime data, and callbacks remain controlled by the client config.
- Added structured `uiTheme` support through `PayControlUiTheme`, including CSS variables, scoped selector CSS, and trusted `uiThemeCssText` resolved by the host from `uiTheme.cssUrl`. Flat theme variables remain supported, and resolved theme variables and CSS are forwarded to Hosted Fields.
- Added granular CSS-variable styling hooks for shared UI surfaces used by Cashier, including inputs, toggles, checkboxes, controls, cards, panels, logos, payment forms, payment summaries, payment type pickers, bonus pickers, accordions, and suggested amount buttons.
- Added `CashierBonus.awards`, `CashierAward`, and `CashierAwardValue` for status-scoped currency and item award lines on the payment summary. Currency percentage awards also drive bonus progress and top-up prompts.
- Added `uiBonusesStyle` with `page`, `picker-payment-form`, and `picker-payment-list` options. `picker-payment-form` is the default and keeps bonus selection inside the selected payment type form. `picker-payment-list` shows one global picker above selectable payment type lists and explains unavailable bonuses.
- Added `uiFixedControls`, enabled by default, to place primary Cashier actions in the fixed bottom control rail. Disabling it keeps actions inline with an adaptive bottom-rail fallback when inline placement would be clipped.
- Added `summaryActions` with `CashierSummaryActions` type exports for the payment summary action area. Omit it to keep the default Back action, set `items: []` to remove actions, or configure guarded restart buttons, safe URL buttons and links, linked text, flat text, status filters, `uiFixedControls` placement, and automatic row/stack layout.
- Added `onPaymentUpdated` and `onPaymentSummary` callbacks, plus `CashierPaymentUpdatedEvent`, `CashierPaymentSummaryEvent`, `CashierPaymentSummaryField`, and `CashierPaymentSummaryResponse` type exports, so hosts can observe payment status stream updates and the loaded Summary API result.
- Added `onPendingPayout:cancel` to `uiSuggestAction` so pending-payout cancellation can be configured with the other interactive prompt suggestions.
- Added `uiGroupCardInputs`, enabled by default, to group Hosted Fields card number, expiry, and security code into one visual card input when the Hosted Fields iframe advertises `groupedCardInputs` support. Cashier keeps separate controls for older Hosted Fields iframes or when `uiGroupCardInputs` is `false`, with matching loading and loaded control geometry.
- Added `accordion-collapsible` as a `uiListStyle` and `uiComboView__PaymentTypes` value so selected accordion payment types can collapse and clear selection when clicked again.
- Added Hosted Fields focus handoff so focus can move from hosted card fields to the next Cashier field when `hostedFieldsAutoFocusNextField` is enabled.
- Added read-only `display` and `qrcode` payment fields so providers can show copyable values and QR payloads in payment forms.
- Added non-ISO currency display support so amount animation and fee summaries preserve currency-code suffixes such as `BTC`.
- Added Pay and Play status polling support before a user ID is available by omitting `userId` from the status stream until it resolves.

### Changed

- Changed initial loading so Cashier waits for payment types and translations before showing the payment UI, allowing remote config, currency, and locale copy to apply to the first rendered screen.
- Changed typable Cashier form controls to keep a 16px mobile focus font floor, avoiding mobile browser zoom while keeping compact Cashier spacing.
- Changed `uiSuggestAction: []` to disable pending-payout cancellation prompts when `uiCancelPendingPayout` is not explicitly set. Explicit `uiCancelPendingPayout` values remain a compatibility override.

### Deprecated

- Deprecated `CashierBonus.maxBonus` and `CashierBonus.maxBonusPercentage` in favour of [`CashierBonus.awards` currency awards](README.md#offers-and-pricing). Both legacy fields remain supported as fallback metadata.
- Deprecated `uiCancelPendingPayout`; use [`uiSuggestAction` with `onPendingPayout:cancel`](README.md#legacy-action-migration) instead.

### Fixed

- Fixed the quick-payment amount area so clicking the label, amount, or empty space focuses the amount input without toggling the value.
- Fixed payment forms so externally updated, hidden, or locked amounts submit the latest effective amount instead of stale form state.
- Fixed payment submission so `bonusCode` is sent only when the selected bonus is still available for the submitted amount and payment type.
- Fixed amount limit validation for high-precision decimal values so limits above JavaScript's safe integer range are compared before numeric conversion.
- Fixed Hosted Fields initialisation reliability so card fields still configure when the Hosted Fields iframe loads or reports layout before its ready event.

## 1.4.0

### Added

- Added `uiPaymentConfirmView` setting which shows a confirmation step before payment submission even if no new significant information is added from previous steps.

### Changed

- Updated the default `merchantId` used by Cashier and Playground examples.
- Updated user journeys to skip confirmation step if no new information is added from previous steps. Set `uiPaymentConfirmView` to `true` to always force confirmation page.
- Updated accordion payment form panels to include pre-payment summaries.
- Updated UI and usability.

### Fixed

- Fixed accordion auto-scroll so manual user scrolling cancels pending automatic scroll positioning.
- Fixed amount input caret colour so it inherits theme colours.

## 1.3.2

### Added

- Added type exports for payment callbacks and payloads:
`CashierPaymentCreatedResponse`, `CashierPaymentError`, `CashierPaymentField`, `CashierPaymentFieldNotification`, `CashierPaymentFormData`, `CashierPaymentProgress`, and `CashierRedirectData`.
- Added support for payment fields with `hidden` and `defaultValue`. Hidden fields are not rendered but their default values are still submitted.

### Changed

- Updated `gotoPaymentType` and `uiPreselectedPaymentType` to accept shorter payment type, service, method, and account ID values, e.g. `accountId`, `type`, `service`, `type.method`, `type.service`, `service.method`, `type.service.method`, `type.method.service`, while keeping old `payment_type.*` values backwards compatible.
- Updated UI and usability.

### Fixed

- Fixed payment type matching and selection so saved accounts are identified by stable internal selection IDs.
- Fixed Hosted Fields iframe not rendering a transparent background when host pages use `color-scheme: dark`.
- Fixed package compatibility for browser and server-rendered apps.
- Fixed root sizing so host applications can size the widget with a `min-height` wrapper.

## 1.3.1

### Fixed

- Fixed the package output so the animated payment summary status icon no longer exposes an undeclared `lottie-web` resolver to consumer bundlers.

## 1.3.0

### Added

- Added `uiListStyle: "accordion"` for payment type lists. The selected payment type opens its form inside the list item.
- Added ability to display payment type list or forms directly in the initial view (`uiComboView`, previously `uiAmountView`) via `uiComboView__PaymentTypes` and `uiComboView__PaymentForm`.
- Added `uiComboView__PaymentTypes` settings `picker`, `accordion`, `list`, `grid`, and `none`, enabled by default as `picker`, to control how payment types appear on the intial screen.
- Added `uiBonuses`, enabled by default, to turn the full bonus flow on or off even if bonuses are configured.
- Added `CashierComboViewPaymentTypesMode` type export.
- Added `top` and `bottom` orientation support for payment type and field notifications.
- Added `trumo_payin` script-assisted provider redirect support for Trumo payins.

### Changed

- Updated UI and usability.

### Deprecated

- Deprecated `uiAmountView`, `uiAmountView__PaymentTypePicker`, and `uiAmountView__PaymentForm` names in favour of `uiComboView__*`.

## 1.2.0

### Added

- Added `uiInteractivePrompts`, enabled by default, which replaces regular headers with interactive prompts.
- Added `uiCancelPendingPayout`, enabled by default, which shows an interactive prompt for cancelling pending withdrawals in payin flows.
- Added bonus configuration options for `maxBonus` and `maxBonusPercentage` used in interactive prompts for bonus top-ups.
- Added `user.withdrawableBalance`. Withdrawable balance is treated as an amount limit and appears in payout flows.
- Added runtime methods `setBonuses`, `setUser`, `setUserBalance`, `setSelectedBonusCode`, and `clearSelectedBonus`.
- Added `onPendingWithdrawalCancelled` and `onBonusToppedUp` callbacks.
- Added `CashierHandle`, `CashierUser`, `CashierUserBalance`, `CashierBonus`, `CashierBonusConditionItem`, `CashierBonusConditions`, `CashierBonusPaymentTypeConditionItem`, `CashierBonusPaymentTypeConditions`, `CashierPaymentType`, `CashierLocale`, `CashierCurrency`, `CashierTheme`, `CashierNumberFormatOptions`, `CashierDateTimeFormatOptions`, `CashierPendingWithdrawalCancelledEvent`, and `CashierBonusTopUpEvent` type exports.
- Added user balance-related payout pre-payment summary rows `Withdrawable`, `Remaining balance` and `Locked` calculated via `user.withdrawableBalance` and `user.balance`.
- Added fee-related pre-payment summary rows `Fee` and `Total` for payin flows, and `You will receive` for payout flows, when `uiShowFees` is enabled and a payment type has fees.

### Changed

- Updated locked amount flows so `lockAmount` skips the amount step even when `uiComboView` is enabled.
- Updated `uiCardBrand={false}` flows so card Hosted Fields drop the branded shell and render like the rest of the payment form, instead of showing a brandless card.
- Updated selectable list behaviour so clicking an already selected item no longer deselects it when `uiListSelectable` is enabled.
- Updated fee display so deducted fees include a leading minus sign, making fee direction clearer.
- Updated UI and usability.

### Fixed

- Fixed i18n keys showing briefly on initialisation before i18n data is available.

## 1.1.0

### Added

- Added `uiProgressBar` which visually tracks progress across payment flows.
- Added `lockAmount` which locks the `initialAmount` set and hides `uiSuggestAmounts` visuals, for flows where amount shouldn't be user-defined.

### Changed

- Updated amount limit behaviour so over-limit amounts remain visible, show the regular error state, and keep progress blocked until the amount is valid.
- Updated credit card shell to keep a minimum card-like height when only a sparse hosted-field subset is shown, such as CSC only.
- Updated UI and usability.

## 1.0.0

### Added

- Added `placeholder` support for input fields.
- Added `uiCardBrand` so card forms can keep or disable card-brand visuals.
- Added `uiShowFees` so payment-type fee metadata can be shown or hidden independently from other payment-type meta.

### Changed

- Updated the default hosted fields URL to `https://hf.pvault.net` when no explicit `hostedFieldsUrl` is configured.
- Updated UI and usability.
  - Updated card payment presentation.
  - Refined visual layout and presentation across lists, cards, and summary.
  - Polished browser-managed field states and shared form-control behaviour used by forms.
- Updated dependencies.

## 0.0.12

### Added

- Added `uiSelectorPrefix` so you can control Cashier element ID prefixes.
- Added stable Cashier IDs and `pc-cashier__...` classes across key screens and controls.

### Changed

- Updated cross-origin payment status streaming to non-credentialed EventSource (`withCredentials: false`).
- Updated the shared Switcher behaviour so method switchers can collapse into a compact dropdown-style control when space is limited.
