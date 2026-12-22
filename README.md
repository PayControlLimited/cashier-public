# @paycontrollimited/cashier

PayControl Cashier package for embedding Cashier as a React component or a `pc-cashier` web component.

Interface glyphs include [Remix Icon](https://remixicon.com), under the
[Remix Icon License](https://github.com/Remix-Design/RemixIcon/blob/master/License).

## Choose an integration

| Your host | Start here | Responsibility |
| --- | --- | --- |
| React application | [React example](#react), then [styles](#styles) | Mount the component with environment configuration and user-bound credentials |
| Next.js application | [Next.js example](#nextjs-app-router) | Keep browser mounting at the client boundary |
| Vue, Angular or another browser host | [Framework examples](#framework-examples) or [Custom Element](#web-component-usage-framework-agnostic) | Register `pc-cashier` and assign structured configuration through its property |

Cashier owns payment forms, provider actions and payment observation. Your server
owns session credentials and commercial order/price authority. Obtain endpoint
values for your environment; addresses in examples are not deployment discovery.

## Read by task

- **Mount and style:** [installation](#installation), [styles](#styles),
  [framework examples](#framework-examples).
- **Pass provider risk values:** [Breeze and Coinflow](#browser-risk-signals).
- **Observe or recover a payment:** [callbacks](#payment-callbacks),
  [embedding lifecycle](#embedding-lifecycle-and-guarded-host-actions),
  [recovery](#recovering-an-active-payment).
- **Change presentation:** [UI overrides](#cashier-ui-overrides),
  [DOM hooks](#dom-hooks), [flow behaviour](#flow-behaviour).
- **Control an existing instance:** [imperative API](#imperative-runtime-api),
  [merchant elements](#merchant-elements-and-purchase-recovery),
  [offers and prices](#offers-and-pricing),
  [checkout tutorial](#tutorial-build-a-merchant-checkout).
- **Migrate old settings:** [legacy bonus migration](#legacy-bonus-migration).
- **Inspect the package interface:** [root exports](#root-exports) and the type
  declarations shipped with your installed version.

This README includes installation, lifecycle, offer migration and a complete
merchant checkout example. Exact declarations ship with your installed package.

## Installation

```bash
npm install @paycontrollimited/cashier
# or
yarn add @paycontrollimited/cashier
```

### Content Security Policy

For React and `<pc-cashier>`, configure CSP on the checkout document. When using
Hosted Fields with an enforced policy, append the configured `hostedFieldsUrl`
origin to the existing `frame-src` allowlist. The default is
`https://hf.pvault.net`; substitute your approved deployment origin if different.
For example, change `frame-src 'self' https://existing-frames.example.com;` to:

```http
frame-src 'self' https://existing-frames.example.com https://hf.pvault.net;
```

This is a directive excerpt: retain the rest of your policy and your existing
approved sources. Edit the original rule, rather than adding another `frame-src`
or policy. Replace `'none'` if present; if the directive is absent, account for
the `child-src`/`default-src` fallback. Use the exact origin, without a path or
wildcard.

A blocked iframe can leave card inputs on the loading placeholder even though
Cashier renders. Reload the checkout, select a card payment type using Hosted
Fields, and confirm the inputs appear without a `frame-src` violation in the
browser console. Check all enforced response-header and meta policies.

### Return API connections

Separately, allow the configured Return API origin in `connect-src` so Cashier
can report a missing 3DS Method callback. This does not grant iframe permission.

## Browser risk signals

Enable the `breeze` or `coinflow` collector in `payment_types`. Pass the values
your page has collected in `hostRiskContext` before mounting Cashier.

```ts
const hostRiskContext = {
  breeze: { sessionId: breezeSessionId },
  coinflow: { deviceId: coinflowDeviceId, expiresAt: coinflowExpiresAt },
}
```

Supply the entries you use. For Breeze, initialise the risk SDK on your page
and await `getSessionAsync()`. For Coinflow, use the device ID and its
provider-approved expiry as an ISO date-time with a timezone. Include
`hostRiskContext` in your Cashier configuration. Hosted integrations send it
in the existing `configure` message.

At submission Cashier uses these values for matching card deposits. Explicit
payment input takes precedence. If the Coinflow value is missing, invalid or
expired, Cashier tries nSure if that SDK is already loaded in its window. It
omits unavailable values and submits the payment for routing. Keep risk
identifiers out of URLs and application logs.

This behaviour requires the payment-type collector support described in the
[changelog](CHANGELOG.md). Cashier 1.6.2 through 1.7.2 can block card deposits
with an invalid or expired Coinflow value.

## Styles

For React integrations, import the bundled stylesheet once in your host application:

```ts
import '@paycontrollimited/cashier/styles'
```

The stylesheet includes both Cashier and shared UI styles.  
For web-component integrations, `defineCashier()` injects required styles automatically.

Cashier inherits your page or wrapper's font family. Set `uiTheme.fontFamily`
or configure the `--pc-font-family` token in `uiTheme` to choose a font for
that instance. An explicit `fontFamily` takes precedence when both are supplied;
component font tokens retain their more specific overrides. Removing the
instance font configuration restores inheritance. Cashier does not reset the
host document's typography.

Cashier resolves complex theme colours for secure card fields in the active
colour scheme. If card fields become unavailable after a custom theme update,
try the default theme and check for unusually long custom property values.
Keep unrelated application data out of `--pc-*` and `--hf-*` variables.
Reapply a smaller `uiTheme` to restore the fields without restarting checkout.

> **Note:** Cashier is rendered as part of your page, so your global CSS can style Cashier elements. If your app uses global selectors like `button`, `input`, `select`, or `textarea`, scope them to your app area or exclude Cashier (`#cashier-root` for React wrappers, `pc-cashier` for web-component usage).
>
> ```css
> :where(button, input, select, textarea):not(#cashier-root *):not(pc-cashier *) {
>   /* host app primitive styles */
> }
> ```
>
> Cashier fills its host container. Give the host either a real height or a
> minimum height. A `min-height` wrapper is enough for normal page layouts. If
> you use `height: 100%`, every parent up the tree must also have a real height.
>
> ```tsx
> export function Checkout() {
>   return (
>     <div id="cashier-root" style={{ minHeight: 640 }}>
>       <Cashier config={config} />
>     </div>
>   )
> }
> ```
>
> ```html
> <pc-cashier style="display:block;min-height:640px;"></pc-cashier>
> ```

## Framework examples

### React

```tsx
import Cashier, { CashierMethods, type CashierConfig } from '@paycontrollimited/cashier'
import '@paycontrollimited/cashier/styles'

const config: Partial<CashierConfig> = {
  merchantId: '<merchant-id>',
  userId: '<user-id>',
  sessionId: '<user-session>',
  apiUrl: 'https://payment-api.example.com',
  hostedFieldsUrl: 'https://hosted-fields.example.com',
  method: CashierMethods.PAYIN,
  currency: 'EUR',
  locale: 'en-GB',
  uiSelectorPrefix: 'merchant-checkout-a',
}

export function Checkout() {
  return <Cashier config={config} />
}
```

Keep configuration stable between renders. Add order contents, offers and
callbacks using the focused examples below rather than copying every default.

### Next.js (App Router)

Import global styles in `app/layout.tsx`:

```tsx
import '@paycontrollimited/cashier/styles'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
```

Render Cashier from a client component with `ssr: false`:
Cashier uses browser APIs, so skip server rendering for this component.

```tsx
'use client'

import dynamic from 'next/dynamic'
import {
  CashierMethods,
  type CashierConfig,
} from '@paycontrollimited/cashier'

const Cashier = dynamic(
  () => import('@paycontrollimited/cashier').then((module) => module.default),
  { ssr: false },
)

const config: Partial<CashierConfig> = {
  merchantId: '<merchant-id>',
  userId: '<user-id>',
  sessionId: '<session-id>',
  method: CashierMethods.PAYIN,
  apiUrl: 'https://api.paycontrol.app',
  uiInteractivePrompts: true,
  uiProgressBar: true,
  uiShowFees: true,
}

export default function CheckoutPage() {
  return (
    <div style={{ minHeight: 640 }}>
      <Cashier config={config} />
    </div>
  )
}
```

### Vue 3

Register the custom element in your app bootstrap:

```ts
import { createApp } from 'vue'
import App from './App.vue'

const app = createApp(App)
app.config.compilerOptions.isCustomElement = (tag) => tag === 'pc-cashier'
app.mount('#app')
```

Use it in a component:

```vue
<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { CashierMethods, defineCashier, type CashierConfig } from '@paycontrollimited/cashier'

const cashierConfig: Partial<CashierConfig> = {
  merchantId: '<merchant-id>',
  userId: '<user-id>',
  sessionId: '<session-id>',
  method: CashierMethods.PAYIN,
  apiUrl: 'https://api.paycontrol.app',
  uiInteractivePrompts: true,
  uiProgressBar: true,
  uiShowFees: true,
}

const cashierRef = ref<HTMLElement & { config?: Partial<CashierConfig> } | null>(
  null,
)

onMounted(() => {
  defineCashier()
  if (cashierRef.value) {
    cashierRef.value.config = cashierConfig
  }
})
</script>

<template>
  <pc-cashier ref="cashierRef"></pc-cashier>
</template>
```

### Angular

No separate stylesheet import is required when using `defineCashier()`.

Use the component:

```ts
import { AfterViewInit, Component, ElementRef, ViewChild } from '@angular/core'
import { CashierMethods, defineCashier, type CashierConfig } from '@paycontrollimited/cashier'

@Component({
  selector: 'app-checkout',
  template: '<pc-cashier #cashierEl></pc-cashier>',
})
export class CheckoutComponent implements AfterViewInit {
  @ViewChild('cashierEl', { static: true })
  cashierEl!: ElementRef<HTMLElement & { config?: Partial<CashierConfig> }>

  ngAfterViewInit() {
    const cashierConfig: Partial<CashierConfig> = {
      merchantId: '<merchant-id>',
      userId: '<user-id>',
      sessionId: '<session-id>',
      method: CashierMethods.PAYIN,
      apiUrl: 'https://api.paycontrol.app',
      uiInteractivePrompts: true,
      uiProgressBar: true,
      uiShowFees: true,
    }

    defineCashier()
    this.cashierEl.nativeElement.config = cashierConfig
  }
}
```

Allow the custom element in your module:

```ts
import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core'

@NgModule({
  declarations: [CheckoutComponent],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class CheckoutModule {}
```

## Web component usage (framework agnostic)

Register the component before assigning configuration. Structured values and
callbacks belong on the DOM property, not a string-valued HTML attribute.

```ts
import { defineCashier, CashierMethods, type CashierConfig } from '@paycontrollimited/cashier'

defineCashier()

const config: Partial<CashierConfig> = {
  merchantId: '<merchant-id>',
  userId: '<user-id>',
  sessionId: '<user-session>',
  apiUrl: 'https://payment-api.example.com',
  hostedFieldsUrl: 'https://hosted-fields.example.com',
  method: CashierMethods.PAYIN,
  currency: 'EUR',
  locale: 'en-GB',
  uiSelectorPrefix: 'merchant-checkout-a',
}

const element = document.querySelector<HTMLElement & {
  config?: Partial<CashierConfig>
}>('pc-cashier')
if (element) element.config = config
```

Give the host the sizing described above. Add offers and order presentation using
the checkout tutorial; lifecycle and resume properties remain separate from
`config`.

## Embedding lifecycle and guarded host actions

The optional top-level `onEmbeddingStateChanged` prop reports a readonly
`CashierEmbeddingSnapshot`. It is separate from `CashierConfig`; the Custom
Element exposes the same callback as a JavaScript property. It never reports
configuration, credentials, form values, provider payloads or raw errors.

```tsx
import { useRef } from 'react'
import Cashier, { type CashierHandle } from '@paycontrollimited/cashier'

const ref = useRef<CashierHandle>(null)
<Cashier ref={ref} config={config} onEmbeddingStateChanged={(state) => {
  // Readiness requires completed bootstrap and a committed Cashier runtime.
  setReady(state.lifecycle === 'ready')
}} />
```

`CashierHandle` retains its existing methods and adds:

- `getEmbeddingState()`: current lifecycle (`bootstrapping`, `ready`, `error` or
  `disposed`), `busy`, `canGoBack`, recovery state and optional safe error code.
- `requestBack()`: requests guarded Cashier history navigation.
- `requestClose()`: checks whether the host may close. An accepted result does
  not unmount Cashier, cancel a payment or declare a financial outcome.
- `reconcile()`: refreshes the current payment using the existing status owner.

Commands return `{ status: 'accepted' }` or `{ status: 'rejected', reason }`.
A rejected command has no effect. Retained handles reject after destruction.
The observer runs after committed updates; equivalent snapshots are suppressed,
replacement observers receive the current snapshot, and observer failures are
isolated. `onInit` retains its existing configuration callback semantics.

Recovery is `{ kind: 'unsubmitted' }`, `{ kind: 'known', paymentId }` or
`{ kind: 'unknown-creation' }`. Cashier marks creation uncertain before dispatch;
if creation has an uncertain outcome without a payment ID, the absence of an ID does not prove
that no payment exists. Cashier prevents another submission in that state for every integration,
including hosts without a lifecycle observer. Preserve the instance and resolve the payment
with the merchant; neither reconciliation nor recreation automatically retries
creation. An explicit verified payment ID can use `resumePaymentId`.

Change only `sessionId` to refresh credentials within the existing API, merchant
and user scope. This preserves active provider content. Session-only recovery
still requires the documented original ownership context. `uiTheme` also updates
without recreating Cashier; other configuration changes may remount the runtime.

## Recovering an active payment

Cashier normally keeps an active payment alive across its own configuration,
runtime and route remounts. If the host must destroy and recreate the complete
Cashier component, retain the payment ID received by `onPaymentCreated` and
pass it back through the top-level `resumePaymentId` prop:

```tsx
import { useState } from 'react'
import Cashier, {
  type CashierConfig,
} from '@paycontrollimited/cashier'

export function Checkout({
  initialPaymentId,
}: {
  initialPaymentId?: string
}) {
  const [resumePaymentId, setResumePaymentId] = useState(initialPaymentId)
  const checkoutConfig: Partial<CashierConfig> = {
    ...config,
    onPaymentCreated: (result) => {
      if (result && 'paymentId' in result && result.paymentId) {
        setResumePaymentId(result.paymentId)
      }
    },
    onPaymentFinished: () => setResumePaymentId(undefined),
  }

  return (
    <Cashier
      config={checkoutConfig}
      resumePaymentId={resumePaymentId}
    />
  )
}
```

`resumePaymentId` is not part of `CashierConfig`, cannot be supplied by remote
merchant configuration, and has no HTML attribute. For a Custom Element,
assign its DOM property before connection or upgrade when possible:

```ts
cashierElement.resumePaymentId = retainedPaymentId
```

Adopting a recovered payment does not replay `onPaymentCreated`. The same
payment ID is consumed once per Cashier instance; removing the prop does not
cancel tracking, and a different ID is rejected while another non-terminal
payment is active. Clear the host-retained ID from `onPaymentFinished`.

Recovery restores the latest server-known status and supported provider actions. It
cannot restore an iframe's in-memory state, unsent provider-form values, or
Hosted Fields values. Avoid destroying an active Cashier when the provider
interaction itself must remain continuous. Cashier does not write payment IDs
to browser storage; persistence across complete host destruction remains the
host's responsibility. A 3DS Method action with timeout reporting is not
restarted after Cashier recreation; recovery observes its status only.

## Offers and pricing

<a id="shared-offers-and-merchant-confirmed-prices"></a>

This current-contract example shows a reward without repricing the payment:

```ts
import { CashierMethods, CashierOffersStyle, type CashierConfig } from '@paycontrollimited/cashier'

const offerConfiguration: Partial<CashierConfig> = {
  uiOffers: true,
  uiOffersStyle: CashierOffersStyle.PICKER_PAYMENT_FORM,
  uiOffersAvailable: true,
  user: { payinCount: 4, totalPayinAmount: 900, daysSinceRegistration: 14 },
  offers: [{
    id: 'welcome',
    title: 'Welcome reward',
    description: '100% reward up to EUR 200',
    pricing: 'unchanged',
    submission: { bonusCode: 'WELCOME' }, // Only if your payment setup expects this code.
    conditions: { include: [{ method: CashierMethods.PAYIN, minAmount: 20 }] },
    awards: [{
      id: 'match', type: 'currency', paymentStatuses: ['successful'],
      message: '+{value} reward',
      value: { type: 'percentage', value: 100, maxValue: 200 },
    }],
  }],
}
```

Merge this into the authenticated configuration used to mount Cashier. Offer IDs
must be unique. A catalogue of `offers: []` deliberately selects canonical mode
with no offers; it does not fall back to `bonuses`. Missing user facts evaluate
as zero. Keep the server-side checks even when the browser shows eligibility.


### Merchant-confirmed prices

Configure `offers` (`CashierOffer[]`) for the offer picker. One selection can grant awards and request a merchant-owned discount.
`pricing: 'merchant'` requires `lockAmount`, `paymentContextId`, and a host
`onCheckoutUpdateRequested` handler to acknowledge changes. A displayed coupon or
offer ID is not a submission code; opt in with `submission: { bonusCode }`.
Legacy `bonuses` and UI/handle/callback names remain compatible adapters.

`initialAmount` is always authoritative. Item `pricing` supports reference/current
money, fixed/percentage display previews, explicit unit/line basis and identified
merchant saving allocations. `checkout.pricing` compares the confirmed order
amount; fees stay separate. There is no item-sum, cart, tax, shipping or payable
engine. For merchant-rounded lines, provide `pricing.amount` directly rather than
inventing unit money by division. `unitPrice` still works as shorthand.

See the complete [merchant checkout tutorial](#tutorial-build-a-merchant-checkout)
for the correlated request and acknowledgement implementation.

The boundary applies confirmed facts atomically without remounting the runtime,
route or Hosted Fields. Pending money remains the previous confirmed money; Pay
is disabled. Known rejection restores Pay only if the previous confirmation is
still valid. Unknown/timeout/expiry requires fresh merchant confirmation through
`refreshCheckout`; no automatic timeout retry occurs. A 30-second deadline does
not prove the previous price remains valid. Backend validation remains essential.

Zero-price acknowledgement replaces payment inputs with an explicit
`onNoPaymentRequired` handoff. It does not tokenise, create a payment or emit a
payment-success event. Repeated **Return to shop** actions emit the handoff once
for the confirmed checkout. The merchant completes the order. At Pay, recovery v4
captures literal offer binding, wording and comparison facts; v1/v2/v3 readers
remain supported.

## Imperative runtime API

Use `CashierHandle` through a React ref or the registered `pc-cashier` element
when host facts change. Where a command returns a receipt, it describes acceptance, not a
payment or fulfilment result. Data setters such as `setOffers` return no receipt. Optional methods require a compatible installed
version. Merchant-priced selection commits only after host acknowledgement.

| Task | Methods |
| --- | --- |
| Update host facts | `setUser`, `setUserBalance`; the latter changes balance fields only |
| Update offers and selection | `setOffers`, `selectOffer` |
| Confirm or recover prices | `refreshCheckout`, `resolveCheckoutUpdate`, `rejectCheckoutUpdate`, `getCheckoutState` |
| Observe and navigate | `getEmbeddingState`, `requestBack`, `requestClose`, `reconcile` |

### React ref example

Configure the catalogue when mounting Cashier. The button selects an offer from
that applied catalogue after Cashier is ready; it does not replace the catalogue.

```tsx
import { useRef } from 'react'
import Cashier, {
  type CashierConfig, type CashierHandle, type CashierOffer,
} from '@paycontrollimited/cashier'

const offers: CashierOffer[] = [{
  id: 'loyalty', title: 'Loyalty reward', description: '60% reward up to EUR 120',
  pricing: 'unchanged',
  awards: [{
    id: 'match', type: 'currency', paymentStatuses: ['successful'],
    message: '+{value} reward',
    value: { type: 'percentage', value: 60, maxValue: 120 },
  }],
}]

export function Checkout({ config }: { config: Partial<CashierConfig> }) {
  const cashierRef = useRef<CashierHandle>(null)
  return (
    <>
      <button type="button" onClick={() => {
        const handle = cashierRef.current
        if (!handle?.selectOffer) return
        const result = handle.selectOffer('loyalty')
        if (result.status === 'rejected') {
          console.error('Offer selection was rejected:', result.reason)
        }
      }}>
        Apply loyalty offer
      </button>
      <Cashier ref={cashierRef} config={{ ...config, offers }} />
    </>
  )
}
```

The example deliberately has no submission code. Add
`submission: { bonusCode: 'LOYAL' }` only if your payment setup expects that code;
`id: 'loyalty'` identifies the selection, not the payment wire value.

### Web component runtime example

Include the offers in the element's initial `config` before connecting it. Once
Cashier is ready, a later host action can select an ID from that catalogue:

```ts
import type { CashierHandle } from '@paycontrollimited/cashier'

export function selectConfiguredOffer(offerId: string | null) {
  const element = document.querySelector<HTMLElement & CashierHandle>('pc-cashier')
  if (!element?.selectOffer) return
  const result = element.selectOffer(offerId)
  if (result.status === 'rejected') {
    console.error('Offer selection was rejected:', result.reason)
  }
  return result
}
```

### Replace the catalogue

Catalogue replacement is a separate operation. `setOffers` schedules an update;
its return does not establish that the new catalogue has been applied. Do not
call `selectOffer` immediately afterwards for a newly introduced ID. Let the
payer select from Cashier's updated picker, or configure the catalogue before
mounting as above.

```ts
import type { CashierHandle, CashierOffer } from '@paycontrollimited/cashier'

export function replaceOffers(handle: CashierHandle, offers: CashierOffer[]) {
  handle.setOffers?.(offers)
}
```

Passing `undefined` to `setOffers`, `setUser` or `setUserBalance` clears that
runtime override and falls back to configuration. Malformed offer updates retain
the accepted catalogue. React handle updates survive bootstrap and same-principal
runtime remounts; changing API, merchant or user clears them. Without `userId`, a
session change also clears them. Assigning the web component's `config` property
clears runtime overrides, including values supplied during bootstrap. A
theme-only update preserves overrides and the current form for the same payer,
including when the host supplies a new array with equivalent offers. A changed
offer catalogue clears overrides.

Legacy bonus setters remain adapters for existing integrations; migrate their
callers together with configuration and callbacks.

See [legacy migration](#legacy-bonus-migration) before replacing bonus adapters.

## Merchant elements and purchase recovery

Use `presentation.elements` for ordered text, actions and awards, grouped by scope,
screens, placement and layout. Members share semantic visuals. Reuse the same scoped
member ID across screens to reuse one captured fact with different presentation;
conflicting definitions reject. No separate rules or action-layout API is needed.
The [checkout tutorial](#tutorial-build-a-merchant-checkout) includes goods and
a support footer, followed by the complete merchant-confirmation callback.

Payment definitions, resolved translations, exact quantities, URLs and visibility freeze
at final Pay; global content and cosmetics remain live. Update the presentation prop/property
without remounting payment fields. Notifications announce only when explicitly requested.
Existing bonus aliases, summary actions, slots, screens, selectors, theme tokens
and callbacks retain their compatibility contracts. Merchant additions do not implicitly replace standard payment controls.

`resumePaymentContext` beside `resumePaymentId` accepts frozen purchase facts,
display membership (v2), display items (v3), and confirmed offer/pricing facts (v4).
All four readers retain literal historical wording.
Identity or exact-money contradictions omit purchase content while retaining authoritative
payment details and current global declarations. Recovery cannot prove fulfilment.

After uncertain creation retain the instance, discover the existing payment ID on your
server, then call `reconcile({ paymentId, paymentContextId? })`. Failed candidates retain
the uncertainty lock. No browser persistence or automatic unlock is provided.

Pure element/content/recovery validators are exported through `/purchase`.


## Tutorial: build a merchant checkout

<a id="merchant-checkout-tutorial"></a>

Start with the React or web-component setup above and credentials supplied by
your application. This tutorial adds content first, then optional repricing.
The merchant's order service remains responsible for prices and order completion;
this integration uses the existing Payment API without changing its contract.

### 1. Show an order and a support link

Set `initialAmount: '125'`, `currency: 'EUR'` and `lockAmount: true`. Add
`presentation.elements` on the separate presentation prop/property with a
payment-scoped goods group at `placement: 'summary'`
and a global footer. For example:

```ts
const elements = [
  {
    id: 'goods', scope: 'payment', placement: 'summary', layout: 'list',
    items: [{ id: 'shirt', kind: 'item', title: 'Cotton T-shirt', quantity: 1,
      unitPrice: '125', pricing: { referenceAmount: '150' } }],
  },
  {
    id: 'help', scope: 'global', placement: 'bottom',
    items: [{ id: 'support', kind: 'text',
      text: 'For payment assistance, visit our [support centre](https://merchant.example/support).' }],
  },
] satisfies CashierElement[]
```

Import `CashierElement` from `@paycontrollimited/cashier`. With no `offers` or
`checkout` configuration, this is a fixed checkout: the item price is informative
and Cashier submits the configured amount through the selected payment method.
Use `kind: 'award'` for a benefit such as reward points. Set its result statuses
explicitly when the wording should appear only after a successful payment.

### 2. Add merchant-confirmed offer selection

Fetch an initial order snapshot from your own service. It contains the confirmed
amount, currency, unique `paymentContextId` revision, selected offer ID and complete
payment-scoped elements. The function below converts that snapshot into Cashier
configuration and connects selection/refresh requests to your service. Supply
`getHandle` from a React ref or the registered `pc-cashier` element, and implement
`confirmOrder` using your existing authenticated order client.

If you add amount conditions to a merchant-priced offer, your service must supply
an independent `eligibilityAmount` in the initial snapshot and **every** snapshot
returned by `confirmOrder`, regardless of the selection. Initial configuration
does not carry that value into later acknowledgements. A missing value causes
`resolveCheckoutUpdate` to reject with `invalid-input`, leaving Pay disabled.

[cashier-checkout-tutorial-start]: # "<!-- cashier-checkout-tutorial:start -->"

```ts
import {
  CashierMethods,
  type CashierCheckoutSnapshot,
  type CashierCheckoutUpdateRequest,
  type CashierConfig,
  type CashierHandle,
  type CashierPresentation,
} from '@paycontrollimited/cashier'

// The merchant supplies these operations using its existing order service.
// Confirmed prices and revisions must come from that service, not browser maths.
export function merchantCheckout(
  credentials: Pick<CashierConfig, 'merchantId' | 'userId' | 'sessionId'>,
  order: CashierCheckoutSnapshot,
  getHandle: () => CashierHandle | null,
  confirmOrder: (
    request: CashierCheckoutUpdateRequest,
  ) => Promise<CashierCheckoutSnapshot>,
  completeFreeOrder: (revision: string) => void | Promise<void>,
): { config: Partial<CashierConfig>, presentation: CashierPresentation } {
  const config: Partial<CashierConfig> = {
    ...credentials,
    method: CashierMethods.PAYIN,
    initialAmount: order.initialAmount,
    currency: order.currency,
    lockAmount: true,
    paymentContextId: order.paymentContextId,
    selectedOfferId: order.selectedOfferId,
    checkout: {
      eligibilityAmount: order.eligibilityAmount,
      pricing: order.pricing,
      expiresAt: order.expiresAt,
    },
    offers: [{
      id: 'member',
      title: 'Member saving',
      description: 'Your shop confirms the final price before payment.',
      pricing: 'merchant',
    }],
    uiOffers: true,
    onCheckoutUpdateRequested: async (request) => {
      const handle = getHandle()
      if (!handle?.resolveCheckoutUpdate || !handle.rejectCheckoutUpdate) return
      try {
        const checkout = await confirmOrder(request)
        const result = handle.resolveCheckoutUpdate({
          requestId: request.requestId,
          checkout,
        })
        if (result.status === 'rejected') {
          // A late response cannot overwrite a newer request or payment.
          return
        }
      }
      catch {
        // A lost response does not establish which revision the shop accepted.
        handle.rejectCheckoutUpdate({ requestId: request.requestId, outcome: 'unknown' })
      }
    },
    onNoPaymentRequired: ({ paymentContextId }) =>
      completeFreeOrder(paymentContextId),
  }
  return { config, presentation: { elements: order.elements } }
}
```

[cashier-checkout-tutorial-end]: # "<!-- cashier-checkout-tutorial:end -->"

Pass the returned values to
`<Cashier ref={cashierRef} config={config} presentation={presentation} />`. For a
web component, assign `config` to `element.config` and `presentation` to
`element.presentation`. Presentation is an extension property, separate from
`CashierConfig`. Configure `apiUrl` and `hostedFieldsUrl` as in
the setup guide. Keep the configuration stable between ordinary renders.

Exercise the flow: choose **Member saving**, confirm the new amount from the
merchant service, and continue to payment. While the request is pending, Pay is
disabled and entered details remain mounted. Return a rejected/unknown outcome
to verify recovery; **Refresh order** requests a fresh confirmation. An accepted
zero amount shows **No payment required** and invokes the merchant handoff only
when the payer chooses **Return to shop**.

The refresh action requires `onCheckoutUpdateRequested`, a locked amount and an
order revision in `paymentContextId`. The merchant handler fetches current order
details from its own service and confirms them with `resolveCheckoutUpdate`;
Cashier does not call an order-service endpoint automatically. When refresh is
unavailable, Cashier shows merchant-contact guidance instead of an inactive
button. Refresh is disabled while an existing payment owns the interaction.

The example omits `submission.bonusCode` because an order-service discount does
not need a bonus code. Add that binding only when your existing payment setup
expects it. Cashier does not infer one from `id: 'member'`.

### 3. Resume the original payment

Retain each confirmed order revision in the merchant service and bind the
created payment ID in `onPaymentCreated`. Build the recovery context from that
original revision using the [purchase recovery contract](#merchant-elements-and-purchase-recovery). Supply that
context with the matching `resumePaymentId` after a redirect or reload. Do not
rebuild historical contents from today's product catalogue or current offer
selection. If the original context is unavailable, resume authoritative payment
status without inventing purchase facts.

## Cashier UI overrides

Cashier UI overrides change approved UI while Cashier keeps payment state,
validation, API/status work, provider execution and Hosted Fields. Omit
`presentation` to keep the standard Cashier unchanged. The prop is an
independently hot-updated UI contract, not `CashierConfig`.

React integrations use the canonical `CashierPresentation` type shown below.
Custom Elements use `CashierDomPresentation` because their entries are
synchronous DOM renderers rather than React components. Both bindings expose
the same screen and slot models, actions, options and diagnostics.

```tsx
import Cashier, {
  type CashierPresentation,
} from '@paycontrollimited/cashier'

const presentation: CashierPresentation = {
  slots: {
    header: ({ model }) => (
      <header>
        {model.title && <h1>{model.title.value}</h1>}
        {model.subtitle && <p>{model.subtitle.value}</p>}
      </header>
    ),
  },
  screens: {
    processing: {
      scope: 'screen',
      component: ({ model }) => (
        <main role="status" aria-live="polite" aria-busy={model.busy}>
          <h1>{model.title.value}</h1>
          {model.message && <p>{model.message.value}</p>}
        </main>
      ),
    },
  },
}

<Cashier config={config} presentation={presentation} />
```

`<Cashier {...config} presentation={presentation} />` also works. Adding,
removing or replacing presentation does not restart an in-flight Cashier.
Adding an override to an active standard protected task waits for that task to
end. Replacing or removing an override that has mounted its `ProtectedSurface`
also waits; an override that never mounts the offered surface cannot freeze its
own removal. These rules keep form drafts and Hosted Fields mounted. Other
presentation changes apply immediately.
For a Custom Element presentation that should replace an initially protected
screen, assign the `presentation` property before the element connects (or
before `defineCashier()` upgrades it); a first assignment made after the task
starts follows the same deferral rule.
The installed package version defines the presentation contract. TypeScript
reports incompatible shapes during upgrades; invalid JavaScript shapes fall
back safely.

Available slots are:

| ID | Replaces | Cashier still owns |
| --- | --- | --- |
| `header` | Title/subtitle block | Leading and trailing controls plus header layout |
| `methodSwitcher` | Pay-in/pay-out controls | Selection state, guarded transitions and payment task continuity |
| `progress` | Progress visual | Placement and progress calculation |
| `paymentTypeItem` | Primary logo/name/description | Selection/accessibility shell, account controls and expanded content |
| `providerActionPrompt` | Provider prompt content | Provider execution, popup ownership and status handling |
| `summaryDetails` | Final payment-summary field rows | Panel chrome, outcome header, surrounding panels and actions; other form/combo summaries are unchanged |
| `summaryActions` | Summary controls | Filtering, safe URL/restart behaviour and placement |

All Cashier-owned copy is `CashierPresentationText`: render `.value`; use the
optional `.key` only to identify or replace the complete Cashier-resolved
value. Every renderer also receives `localisation.locale` and
`localisation.direction`. Cashier does not expose its translation catalogue,
candidate resolver or formatter. Money carries its exact decimal `value`,
`currency` and Cashier-formatted `display`; do not round or reformat it.
Payment methods expose semantic identity, bounded logo variants and optional
formatted limits without leaking generated Payment API types.

`methodSwitcher` exposes the Cashier-owned pay-in/pay-out region. Render its
options and call the guarded `actions.select(method)` intent; do not mirror
method state or remount `<Cashier>` on a method change. It is available with
`content`-scoped screens while `screen` scope deliberately remains shellless.

Screen/task override IDs are `combo`, `paymentTypes`, `bonusSelection`,
`paymentDetails`, `paymentConfirmation`, `providerAction`, `summary`,
`loading`, `empty`, `processing`, `unsupported`, and `error`.

Entries use `content` by default, retaining the Cashier frame and global
controls. `screen` replaces the complete visible canvas for that active task,
including method switcher and progress, while Cashier keeps workflow and
payment effects:

```tsx
const presentation: CashierPresentation = {
  screens: {
    summary: {
      component: MerchantSummary,
      scope: 'screen',
    },
  },
}
```

Use a full screen to rearrange model fields/actions. Screens that retain a
Cashier-owned form receive an opaque `ProtectedSurface`; render it once wherever
the secure task should appear. Combo overrides receive
`model.amountEntryVisible` to determine whether amount entry applies,
Cashier-localised validation as `model.amountError`, exact/formatted
`model.amount`, and applicable effective configuration suggestions as
`model.suggestedAmounts`. When amount entry does not apply, Cashier projects an
empty amount and suggestion list, and rejects `setAmount`. Nested slots are
suppressed inside a screen.

Slots restore their standard content if they fail. Screen failures show a
Cashier-owned **Try again** / **Use standard screen** rescue. Presentation
actions return guarded accepted/rejected receipts; rejected receipts include a
Cashier-localised `message`. Duplicate asynchronous
submissions remain rejected as busy until the Cashier-owned operation settles.
Accepted means Cashier accepted the intent, not that payment succeeded.
Summary renderers use canonical `model.outcome` for icons, colour and accessible
semantics instead of parsing raw Payment API status values.

Custom Elements use the `presentation` DOM property with synchronous
`mount`/`update`/`destroy` renderers. There is no `presentation` HTML attribute.

See the complete tutorial for individual slots, rearrangement, full-screen
summary, post-submit processing, protected surfaces, DOM renderers, diagnostics
and legacy summary-action migration:
Use the slot and screen examples above; [merchant elements](#merchant-elements-and-purchase-recovery)
add order content without replacing payment controls.

## Payment callbacks

`onPaymentUpdated` fires for ordinary live status-stream messages, meaningful
status changes discovered by JSON reconciliation, and one error per distinct
status-stream outage. Message events use the same normalised payment progress
fields Cashier uses internally:

```ts
const config: Partial<CashierConfig> = {
  onPaymentUpdated(event) {
    if (event.type === 'error') {
      console.warn(event.paymentId, event.error.message)
      return
    }

    console.log(event.paymentId, event.status)
  },
}
```

Payment updates can contain bearer credentials in `redirect.timeout.reportToken`.
Log selected fields such as payment ID and status; keep full events out of logs,
analytics and browser storage.

Typical payment update event:

```ts
{
  type: 'message',
  merchantId: 'merchant_abc',
  paymentId: 'pay_123',
  status: 'ongoing',
  paymentStatus: 'ongoing',
}
```

Malformed or non-normalisable stream messages still call `onPaymentUpdated`
with the payment identity:

```ts
{
  type: 'message',
  merchantId: 'merchant_abc',
  paymentId: 'pay_123',
}
```

Cashier suppresses unchanged safety polls and the first unchanged replay after
reconnect/remount. Observation outages preserve the provider action and do not
mark the payment failed. Healthy streams reconcile over JSON once per minute;
startup, foreground return and degraded recovery reconcile sooner. Each JSON
status request performs merchant `ValidateSession` work.

If a stable observation error becomes fatal, Cashier keeps payment creation
locked and shows **Try again**. Retrying re-arms observation for the same
payment; it does not create another payment or replace a mounted provider
iframe or form. Repeated status `404` responses without a successful observation
also show **Try again** after 60 seconds; this does not mark the payment as failed.

Session-only integrations must retain the creation session until the payment's
current user is known. A replacement session alone does not establish ownership;
provide credentials for the resolved user to restore status access.

`onPaymentFinished` fires exactly once per Cashier instance when the tracked
payment reaches terminal `done`, whether SSE or JSON reconciliation discovers
it. Host callback throws and rejected promises are isolated from Cashier
tracking and navigation.

A payment can still be unresolved when the user flow completes. Cashier keeps
re-reading the summary while that is the case, and calls `onPaymentUpdated`
again once the payment settles. In this one event `paymentStatus` carries the
payment's own outcome rather than the flow status, while `status` stays `done`
because the flow did complete:

```ts
{
  type: 'message',
  merchantId: 'merchant_abc',
  paymentId: 'pay_123',
  status: 'done',
  paymentStatus: 'successful',
}
```

The re-reads slow down as they go and pause while the page is in a background
tab, resuming as soon as the user returns to it. Nothing on the summary screen
changes until the status does.

`onPaymentSummary` fires after the Summary API response loads, and again if
a later re-read returns a changed summary:

```ts
const config: Partial<CashierConfig> = {
  onPaymentSummary(event) {
    console.log(event.paymentId, event.summary.paymentStatus)
  },
}
```

`CashierPaymentSummaryResponse` mirrors the Summary API response shape as a
Cashier-owned public type for package consumers. Its deprecated `messages` array
is replaced by [`displayMessages`](#summary-display-messages).

### Summary display messages

Each `summary.displayMessages` entry has an ordered `keys` array for one displayed
line. Choose the first key with a translation. Prefer that shape; legacy flat
`messages` remain supported for older Payment API responses.

Summary field strings display exactly as supplied, including numeric references
and date-like text. Currency formatting applies only to structured
`{ value, currency }` amounts. The same values reach standard receipts and
presentation overrides; `onPaymentSummary` receives the original API response.

Typical summary event:

```ts
{
  merchantId: 'merchant_abc',
  paymentId: 'pay_123',
  summary: {
    paymentStatus: 'successful',
    messages: ['payment.success'],
    fields: [
      { id: 'amount', label: 'field.amount.summary', value: '100.00' },
    ],
  },
}
```

`onPaymentMethodChanged` fires after a real user-initiated payin/payout change.
It does not fire during initialisation, config replacement, remounts, or no-op
selection. `onPaymentFormChanged` emits deduplicated active snapshots for the
selected visible native form and emits `inactive/submitted` after successful
payment creation or provider-form advancement.

```ts
const config: Partial<CashierConfig> = {
  onPaymentMethodChanged(event) {
    console.log('Payment method', event.method)
  },
  onPaymentFormChanged(event) {
    // Native field values can contain personal data. Do not log snapshots by
    // default; inspect and retain only fields your integration genuinely needs.
    console.log('Payment form status', event.status)
  },
}
```

The form observer never exposes Hosted Fields values or tokens, PAN, CSC, or
expiry. Native provider fields, including token-like values, remain observable
when they are rendered as ordinary Cashier fields. Hosts are responsible for
protecting any native personal data they choose to process. Cashier does not
log or persist observer snapshots.
Handler replacement does not remount Cashier; the latest handler is invoked
synchronously and callback failures are isolated. Keep payment callbacks separate
from the merchant order-confirmation callbacks in the checkout tutorial.

## DOM hooks

Cashier adds stable class names in the `pc-cashier__...` format and generated
IDs for key screens and controls.

- Use `uiSelectorPrefix` to control the ID prefix.
- The default prefix is `pc-cashier`.
- If you mount multiple Cashier instances on one page, set a different prefix for each instance.
- Prefer [UI overrides](#cashier-ui-overrides) for component changes and theme tokens
  for styling. Internal child markup is not a stable selector contract.

The redesign keeps row/picker classes and IDs but moves selection onto a native
button beside merchant content. If your CSS qualifies those containers with
`[role="button"]`, use the interactive item marker when upgrading:

```css
.pc-cashier__payment-list-item:is([role="button"], [data-pc-interactive="true"]),
.pc-cashier__payment-type-picker-trigger:is([role="button"], [data-pc-interactive="true"]) {
  outline: 3px solid #b64017;
  outline-offset: -3px;
}
```

The additive rule also works with the old SDK. `data-pc-interactive` identifies
the surface owning selection; picker controls can still be disabled, indicated
by `aria-disabled`. Delegated picker wrappers and disabled payment rows omit the
state hook. Expansion styling can use `data-pc-expanded` on the same surface.
The direct child `[data-pc-part="selection-control"]` owns native focus and
activation. Class/ID-only decoration needs no change. Review focus/ancestor
rules separately; `:focus-within` includes merchant fields and other actions.

## Progress bar

Cashier shows a progress bar by default.

- Use `uiProgressBar` to show or hide it.
- The bar adapts to the active flow and omits steps that never appear.
- The bar starts empty and fills as the flow moves forward.
- Provider redirects and forms count as one provider step.
- Summary is always the final full state.

## Flow behaviour

### Configured presentation

| Concern | Behaviour |
| --- | --- |
| Fees | `direction: 'add'` displays an unsigned fee; `deduct` displays a minus sign. With `uiShowFees`, payin combo/form/confirm summaries show `Fee` and, when it changes the entered amount, `Total`. Before amount entry the total is zero. |
| Payout balances | Supplying `user.balance` and `user.withdrawableBalance` enables the withdrawable ceiling: the largest payout whose estimated debit fits in the withdrawable balance. The estimate does not know the amount, so a payout can be refused although its fee would not apply at that amount. A tighter balance produces `error.insufficient_balance`; method limits keep their own errors. |
| Payout limits | Method limits apply to the estimated debit. Cashier shows and checks them as the amounts a payer can enter: with a fee of 5 EUR on top, a maximum of 1,000 EUR becomes 995 EUR. Presentation models carry the same range; payment types passed to callbacks keep the Payment API's `limits`. |
| Payout summaries | Combo and editable forms show `Withdrawable` and `Locked`; summaries show `Remaining balance`. Locked is balance minus withdrawable, and remaining is withdrawable minus the estimated debit, both clamped at zero. Before amount entry, remaining equals withdrawable. |
| Payout fees | An added fee is taken from the balance on top of the entered amount; a deducted fee lowers `You will receive`, which the accordion, the separate payment form and the confirmation step show and the combo view does not. `uiShowFees` controls the separate `Fee` row. |
| Estimated totals | Totals, remaining balance, payout limits and the payout ceiling use the `adjustments` of the payment type, which cover all its fees and discounts. They are an estimate: fees and discounts are calculated again when the payment is processed. No total is shown when nothing is left to charge or pay out. Without `adjustments`, totals use the single `fee`, and the limits and balance calculations use the entered amount. |
| Balance refresh | `setUserBalance` updates only balance fields; `undefined` clears that runtime override. The host remains the balance authority. |
| Summary actions | Omit `summaryActions` for the default Back button; `{ items: [] }` removes actions. Items support guarded restart, safe links and text. `paymentStatuses` filters results; automatic layout stacks more than two buttons or any text action. |
| Card presentation | `uiCardBrand` enables the branded card shell/footer; disabling it uses plain form styling. |
| Theme | Structured `uiTheme` has `variables` and scoped selector-object `css`; flat themes remain compatible. |

When `uiSuggestAction` includes `onPendingPayout:cancel`, payin checks the latest
100 payout-history items for cancellable pending withdrawals. With combo view the
prompt appears on the first payment screen; otherwise it appears in details or
confirmation. A locked amount disables this feature.

1. Select a withdrawal from the drawer when several are available. Mixed
   currencies remain separate totals.
2. Confirm its amount, payment type and date. Closing confirmation leaves it
   unchanged; failure keeps the drawer available for an explicit retry.
3. Refresh host balances after successful cancellation. Callback failure does
   not turn a completed cancellation into a failed action.

Dismissing the prompt suppresses that pending set for the session; a changed set
can appear again.

The Cashier canvas uses `--pc-color-background` and
`--pc-color-foreground`. Neutral cards and panels follow the shared Card
palette, which derives from Muted and matches Backoffice section insets by
default. Set `--pc-color-card` and `--pc-color-card-foreground` to customise
panels independently of the canvas, or set `--pc-color-panel-background`
for a panel-specific override. Set `--pc-color-border` for general borders.
See the [Cashier theme guide](../../../docs/cashier/cashier-themes.md) for
legacy mappings and examples.

### Payment flow states

Cashier includes a few built-in layout behaviours that apply without extra
configuration:

- Payment-type confirm and enter-details screens render payment type, selected
  offer, and amount inside one shared summary card above the action area.
- Use `lockAmount` to keep the configured amount fixed inside Cashier. The
  locked amount is shown in the summary card instead of the editable
  payment-form amount field. A blank, malformed, non-positive or out-of-range
  locked `initialAmount` prevents payment and shows the regular amount error,
  or offers an available amountless method.
  Cashier preserves the attempted value;
  it does not substitute zero. Suggested amounts are hidden while the amount is
  locked. Offer top-up actions are hidden and restored drafts cannot change the
  locked value. Eligible partial offer awards remain available.
- Currency displays use `currencyFormatOptions`. The default
  `maximumFractionDigits: 20` keeps small positive amounts visible; an explicit
  precision setting controls display rounding without changing the payment
  amount.
  Crypto currency amounts show two decimals, and more only when the amount has
  them, unless `minimumFractionDigits` is set.
- When a payment type declares an `amount` field, payment requires a valid
  decimal greater than zero, including when its minimum is absent or zero,
  the field is hidden, or the amount is locked. Supported positive fractions
  such as `0.000001` remain valid. Editing can pass through `0` and `0.`;
  relevant feedback appears after leaving the field and clears after correction.
- Amount explanations and method availability use the same effective limits,
  including saved-account overrides and withdrawable payout balance. Before
  selection, Cashier explains when the amount falls outside all available
  ranges or in a gap between them. Unavailable accounts do not make an amount
  eligible. Selecting another method does not silently change the amount.
  Minimum and maximum feedback reuses the existing `error.amount_below_limit`
  and `error.amount_above_limit` messages. A tighter payout balance uses
  `error.insufficient_balance` (“Insufficient balance.”). Method rows keep their range metadata
  and disabled state without repeating the amount error. Ineligible methods
  cannot be selected from the picker.
- A payment type without an `amount` field is amountless. Its payment form has
  no amount controls and its request omits `amount`, including after a method
  switch. When amount-bearing alternatives exist, the unlocked combo selection
  keeps the amount draft editable so the payer can correct it before switching
  back. In separate selection, choose an amount-bearing method to correct the
  retained amount on its form. A catalogue containing only amountless methods
  hides amount entry. Amount-first mode keeps Continue available for those
  methods, including after Back. Amountless verification and a confirmed
  zero-price checkout retain their existing host handoff behaviour.
- Locked amounts preserve useful combo views: multiple methods or accounts,
  disabled alternatives, editable inline details, Hosted Fields and eligible
  offer choices. A sole usable method with no useful entry controls opens the
  existing offer/details/confirmation step. Automatic selection creates no
  payment and does not fire `onPaymentTypeSelected`. Use `uiComboView: false`
  to require the separate flow. Entry is resolved after Restart or a method
  switch; later eligibility updates leave the customer on their current screen.
- Use `uiListStyle: 'accordion'` to show payment types as an accordion. The
  selected payment type opens its payment form inside the list and moves into
  view below any sticky header, prompt, or shadow. Offer lists use the regular
  list style when this value is set.
- Use `uiComboView__PaymentTypes` to choose how payment types appear on the
  combo-view screen:
  - `'picker'` keeps the compact picker at the bottom of the screen.
  - `'accordion'` opens the payment form inside the selected payment type.
  - `'list'` and `'grid'` show selectable payment types under the amount and
    summary sections.
  - `'none'` hides payment types on the combo-view screen and sends users to
    the separate payment type step after they continue.
- When `uiComboView__PaymentForm` is enabled, selected payment type fields
  are shown on the first payment screen. Cashier submits directly from inline
  combo-view payment forms when no offer or other intermediate step is pending
  and the confirm screen would not add user-visible details. Set
  `uiPaymentConfirmView` to `true` to always show the confirm-payment screen
  before submission. With combo-view `'list'` or `'grid'`, the payment types
  remain in the chosen layout and the selected form appears below them. The
  deprecated 1.3.0 aliases `uiAmountView`,
  `uiComboView__PaymentTypePicker`, `uiAmountView__PaymentTypePicker`, and
  `uiAmountView__PaymentForm` still work. See the [layout migration](#legacy-layout-migration)
  for replacements and precedence.
- Hosted card forms keep a minimum card-like shell height even when only a
  sparse hosted-field subset is rendered, for example CSC-only verification.

### Saved payment method availability

Unavailable saved payment methods show a compact **Unavailable** badge in lists,
grids, accordions and picker drawers. They cannot be selected, while enabled
delete actions remain usable. Direct links show a generic explanation and offer
the existing new-card recovery action when a matching payment method exists.
Amount-limit failures retain their separate limit feedback.

| Translation key | Default text |
| --- | --- |
| `account.unavailable` | Unavailable |
| `account.unavailable.status_label` | Status (accessible badge prefix) |
| `account.unavailable.description` | This saved payment method is unavailable. Choose another payment method. |

These keys include localised package defaults for the supported locales and
English fallback text for other locales. Merchant translations take precedence.
They work with the existing Payment API response and translation catalogue;
unavailable reasons are not distinguished as expired or invalid in the UI.

### Amount validation translations

Amount validation uses the following translation keys. Preserve each placeholder
when overriding its text in the existing merchant or locale translation catalogue.
API-supplied translations keep their normal precedence. Cashier includes default
English fallback text when an older Payment API has not supplied these keys;
debug mode still shows keys and loading visibility keeps its existing behaviour.

| Key | Placeholders | Used for |
| --- | --- | --- |
| `error.amount_required` | None | Missing amount. |
| `error.amount_invalid` | None | Malformed or incomplete decimal. |
| `error.amount_must_be_positive` | None | Zero or negative amount. |
| `error.amount_below_limit` | `{amount}` | Effective minimum, formatted in the payment currency. |
| `error.amount_above_limit` | `{amount}` | Payment-method maximum, formatted in the payment currency. |
| `error.insufficient_balance` | None | Withdrawable payout balance is the tighter restriction, including an exhausted balance. Default: “Insufficient balance.” Localised package fallbacks preserve merchant overrides. |
| `error.amount_unsupported_ranges` | `{ranges}` | Available ranges, formatted with `locale` and `currencyFormatOptions` and joined with the locale's equivalent of “or”. Default: “Amount must be {ranges}.” |
| `error.amount_no_supported_range` | None | No available method admits a positive amount. |
| `error.amount_amountless_alternative` | None | An available method can proceed without an amount. |
| `error.amount_locked_amountless_alternative` | None | An available amountless method can proceed when the amount is locked. |
| `error.amount_locked_recovery` | None | Retained for compatibility; no longer appended to locked-amount errors. |
| `amount.range_up_to` | `{amount}` | A range with only a maximum. |
| `amount.range_from` | `{amount}` | A range with only a minimum. |

## Merchant return URL

Some providers open a window of their own from inside the provider page.
Cashier did not open that window, so it cannot close it either, and the payer
is left on a blank page there when they come back. Set `returnUrl` to a page of
your own and the payer is sent to it once the payment flow is finished, so you
can close that window or tell the payer to close it.

```ts
const config: Partial<CashierConfig> = {
  returnUrl: 'https://merchant.example/checkout/return',
}
```

What to expect:

- The host must be listed in `returnUrlHosts` on your merchant configuration.
  Payment creation is rejected when it is not.
- `paymentId` is appended to the URL as a query parameter. The payment status
  is not: read it from `GET /payment/status/{paymentId}`, from your
  `/payment-update` webhook, or from the `onPaymentFinished` callback in the
  Cashier that is still running in your own page.
- The payer is only sent there when nothing further is required of them. If the
  flow continues, they stay on the provider page and Cashier carries on.
- The redirect is best effort. Some connections treat the provider's own
  notification as the point the payment is finished; when it has not arrived by
  the time the payer returns, no redirect happens. The payment itself completes
  as usual.
- A provider page that Cashier renders in a frame is never redirected, so your
  page cannot be loaded inside the checkout.
- Cashier does not close the provider window of a payment it created with a
  return URL: that window is yours to end, and it stays yours even if you
  change the configuration while the payment is still running. Your return page
  can call `window.close()`, which browsers allow for a window opened by a
  script, and should otherwise tell the payer they can close it.

## Direct payment type selection

Use `gotoPaymentType` to open a payment type when Cashier starts. Use
`uiPreselectedPaymentType` to select a payment type in selectable lists without
opening it immediately.

Both settings accept these values:

- `<accountId>`: exact saved account ID from the payment type.
- `<paymentTypeName>`: exact `name` field returned by the payment type API.
- `<type>`: first payment type with this `type`.
- `<service>`: first payment type with this `service`.
- `<type>.<method>`
- `<type>.<service>`
- `<service>.<method>`
- `<type>.<service>.<method>`
- `<type>.<method>.<service>`

Structured values can also use the old `payment_type.` prefix for backwards
compatibility. Matching is case-insensitive. If more than one payment type
matches a structured value, Cashier uses the first one returned by the API. Use
an account ID or a more specific structured value when the exact row matters.

## Interactive prompts mode

- `uiInteractivePrompts` is enabled by default.
- When enabled, supported screens show an interactive prompt instead of the standard
  headline.
- Interactive prompt titles, body copy, and actions can be translated with
  `interactive_prompt.*` keys.
- If interactive prompt copy is missing for a screen, Cashier falls back to the standard
  headline text so the header area always stays populated.

## Legacy action migration

`uiCancelPendingPayout` was deprecated in 1.5.0. Use
[`uiSuggestAction`](#flow-behaviour) with
`CashierSuggestAction.ON_PENDING_PAYOUT_CANCEL`. Remove the old key when
migrating: an explicitly supplied legacy boolean still overrides that action.

## Legacy layout migration

These aliases were deprecated in 1.3.0. `uiComboView__PaymentTypePicker` and
`uiAmountView__PaymentForm` first shipped already deprecated in that release.
Use the current controls in [payment flow states](#payment-flow-states):

| Old setting | Replacement | Migration |
| --- | --- | --- |
| `uiAmountView` | [`uiComboView`](#payment-flow-states) | Same boolean; current key takes priority |
| `uiComboView__PaymentTypePicker`, `uiAmountView__PaymentTypePicker` | [`uiComboView__PaymentTypes`](#payment-flow-states) | `true` → `picker`, `false` → `none`; explicit current mode takes priority |
| `uiAmountView__PaymentForm` | [`uiComboView__PaymentForm`](#payment-flow-states) | Same boolean; current key takes priority |

## Legacy bonus migration

<a id="bonus-metadata"></a>

The bonus configuration aliases and selection callbacks are deprecated from
1.7.0. They remain compatibility contracts. Migrate configuration, selection and
callbacks together; changing names alone can change submitted codes or whether
a selection is removed.

| Legacy input/API | Current replacement | Behaviour and migration action |
| --- | --- | --- |
| `bonuses`, `CashierBonus` | [`offers`](#offers-and-pricing), `CashierOffer` | Give each offer a stable `id`. Keep title, description, conditions, terms and awards. Remove legacy-only `code`, `maxBonus`, `maxBonusPercentage` members. |
| `code` | [`id` plus optional `submission.bonusCode`](#offers-and-pricing) | `id` selects; the explicit binding submits the old payment code. Add it only if your existing payment integration needs that code. |
| `maxBonus`, `maxBonusPercentage` | [A `currency` percentage award with `value.maxValue`](#offers-and-pricing) | Preserve the percentage (100 when the old percentage was omitted) and cap; add `paymentStatuses` deliberately before showing result awards. These are rewards, not order discounts. |
| `uiBonuses` | [`uiOffers`](#offers-and-pricing) | Visibility is not revocation. Explicitly remove a confirmed selection; do not assume hiding the picker clears it. |
| `uiBonusesStyle` | [`uiOffersStyle`](#offers-and-pricing) | Same three layout values; unspecified current style inherits the legacy setting. Set it explicitly while migrating. |
| `uiBonusesAvailable` | [`uiOffersAvailable`](#offers-and-pricing) | Availability-count visibility only; set explicitly to avoid inherited legacy values. |
| `setBonuses` | [`setOffers`](#imperative-runtime-api) | Both share one runtime override owner with last-setter precedence. Remove obsolete callers rather than letting two sources race. |
| `setSelectedBonusCode(code)` | [`selectOffer(id)`](#imperative-runtime-api) | Select by canonical ID. The adapter can resolve one explicit binding; missing/ambiguous bindings preserve selection. Inspect the command result. |
| `clearSelectedBonus()` | [`selectOffer(null)`](#imperative-runtime-api) | Merchant-priced removal needs confirmation before committing. |
| `onBonusSelected`, `onBonusDeselected` | [`onOfferSelectionChanged`](#tutorial-build-a-merchant-checkout) | Canonical mode emits committed changes only. Do not expect both old callbacks or notification of an unconfirmed choice. |

Canonical `offers`, including an empty array, wins over `bonuses`. Canonical UI
fields override their legacy counterparts; without canonical values, compatible
style/count defaults can still come from legacy configuration. Set the intended
current fields explicitly and remove redundant legacy settings after migration.

Before enabling the migrated integration, exercise selection, removal, no-code
submission, bound-code submission, rejected/unknown price updates, expiry and
recovery of the original payment. Confirm your server receives exactly the code
it expects. Never infer fulfilment from a displayed reward or flow completion.

### Legacy example

This old shape is shown only to identify the migration input:

```json
{"bonuses":[{"code":"WELCOME","title":"Welcome","description":"100% up to EUR 200","maxBonus":200,"maxBonusPercentage":100}]}
```

Its current equivalent uses `id: 'welcome'`, the explicit
`submission: { bonusCode: 'WELCOME' }` binding and the `awards` structure in the
[current offer example](#offers-and-pricing). No new order-pricing service is required when the offer
leaves the payable amount unchanged.

## Root exports

Runtime exports from `@paycontrollimited/cashier`:

- `default` (`Cashier` React component)
- `Cashier` (named React component export)
- `defineCashier`
- `defaultCashierConfig`
- `CashierOffersStyle`
- `CashierBonusesStyle` (legacy adapter)
- `CashierComboViewPaymentTypesMode`
- `CashierLayoutListType`
- `CashierMethods`
- `CashierSuggestAction`
- `CashierSummaryActionType`

Type exports from `@paycontrollimited/cashier`:

- `CashierHandle` for runtime offer, checkout, user/balance and guarded
  navigation/recovery commands; see the imperative API below.
- `CashierEmbeddingSnapshot`, `CashierEmbeddingRecovery`,
  `CashierEmbeddingCommandResult` and `CashierEmbeddingStateChanged`
- `CashierOffer`, `CashierOfferSelectionChangedEvent`
- `CashierCheckoutSnapshot`, `CashierCheckoutUpdateRequest`,
  `CashierCheckoutUpdateResolution`, `CashierCheckoutUpdateRejection`,
  `CashierCheckoutState` and `CashierCheckoutCommandResult`
- `CashierPriceComparison`, `CashierOrderPriceComparison`, `CashierDiscount`
  and `CashierSavingAllocation`
- `CashierElement`, `CashierElementItem`, `CashierDisplayItem` and `CashierAward`
- `CashierPaymentContext` and its versioned historical shapes
- `CashierConfig`
- `CashierProps`
- `CashierOffersStyle`
- `CashierBonusesStyle` (legacy adapter)
- `CashierComboViewPaymentTypesMode`
- `CashierLocale`
- `CashierCurrency`
- `CashierNumberFormatOptions`
- `CashierDateTimeFormatOptions`
- `CashierLayoutListType`
- `CashierUser`
- `CashierUserBalance`
- `CashierBonus`
- `CashierPendingWithdrawalCancelledEvent`
- `CashierBonusTopUpEvent`
- `CashierBonusConditionItem`
- `CashierBonusConditions`
- `CashierBonusPaymentTypeConditionItem`
- `CashierBonusPaymentTypeConditions`
- `CashierPaymentCreatedResponse`
- `CashierPaymentError`
- `CashierPaymentField`
- `CashierPaymentFieldNotification`
- `CashierPaymentFormData`
- `CashierPaymentProgress`
- `CashierPaymentUpdatedEvent`
- `CashierPaymentSummaryEvent`
- `CashierPaymentSummaryField`
- `CashierPaymentSummaryResponse`
- `CashierPaymentMethodChangedEvent`
- `CashierPaymentTypeReference`
- `CashierPaymentFormFieldState`
- `CashierHostedFieldsState`
- `CashierPaymentFormState`
- `CashierPaymentFormChangedEvent`
- `CashierPaymentType`
- `CashierRedirectData`
- `CashierSummaryAction`
- `CashierSummaryActions`
- `CashierSummaryActionThemeVariant`
- `CashierSummaryUrlAction`
- `CashierTheme`
- `PayControlUiTheme`
- `HostedFieldsFontDefinition`
- `HostedFieldsFontSource`
- `CashierPresentation`, `CashierScreenProps` and `CashierSlotProps` for React
  screen and slot overrides
- `CashierDomPresentation` and its explicit DOM renderer/lifecycle types for
  the `pc-cashier` Custom Element
- `CashierPresentationError` and `CashierPresentationIntentReceipt`
- `CashierPresentationText`, `CashierPresentationLocalisation`,
  `CashierPresentationMoney`, `CashierPresentationPaymentType`,
  `CashierPresentationLogo`, `CashierPresentationLimit` and
  `CashierPresentationOutcome`
