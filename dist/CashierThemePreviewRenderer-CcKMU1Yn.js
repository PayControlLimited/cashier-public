/* CASHIER_CORE_CRYPTO_SELECT=0 */
import { Suspense as e, createElement as t, lazy as n, useId as r, useState as i } from "react";
import { L as a, i as o, ki as s } from "./useCopyToClipboard-DPzertaA.js";
import { S as c, a as l, c as u, i as d, r as f, t as p } from "./previewScope-CcxctrpR.js";
import { n as m, r as h, t as g } from "./MethodSwitcherView-DXgij2tI.js";
import { O as _, S as v, T as y, c as b, d as x, f as S, i as ee, k as C, l as w, p as T, r as E, s as te, t as ne, u as re, w as D } from "./PaymentAccordionView-DPOXDEhv.js";
import { r as ie } from "./StatusHeaderView-CzkfmzD6.js";
import { N as ae, T as oe, Y as se, _ as ce, a as le, b as ue, c as de, d as et, f as tt, g as nt, l as O, n as k, p as A, t as j, u as M, x as N } from "./CircularProgress-BJWBFhh_.js";
import { Fragment as P, jsx as F, jsxs as I } from "react/jsx-runtime";
import { n as L, t as R } from "./QuickPaymentAmountView-BMmB2iEU.js";
import { t as z } from "./Input-CggXt1nW.js";
import { s as rt } from "./brandTheme-B18gfmGG.js";
import { n as B } from "./cashierLivePreviewTheme-DFn7-JlU.js";
// ../cashier-ui/src/BonusSummaryAwardsView.tsx
function it({ awards: e, attributes: n = T, testId: r }) {
	if (!e.length) return null;
	let i = n("bonus-summary-awards");
	return /* @__PURE__ */ F(A, {
		as: "section",
		phase: "result",
		rootAttributes: {
			...i,
			"data-testid": r,
			"data-slot": "bonus-summary-awards"
		},
		children: e.map((e) => /* @__PURE__ */ t(ae, {
			...n("bonus-summary-award", { slug: e.id }),
			key: e.id
		}, e.text))
	});
}
// ../ui/src/lib/CashierThemePreviewRenderer.tsx
function at() {
	let [e, t] = i(null), [n, r] = i(null), a = () => {
		r(null);
	};
	return /* @__PURE__ */ I(P, { children: [/* @__PURE__ */ I("div", {
		"data-pc-ui": "",
		className: "flex flex-wrap gap-2",
		children: [
			/* @__PURE__ */ F(o, {
				label: "Preview modal",
				onClick: () => {
					r("modal");
				}
			}),
			/* @__PURE__ */ F(o, {
				label: "Preview drawer",
				onClick: () => {
					r("drawer");
				}
			}),
			/* @__PURE__ */ F(o, {
				label: "Preview payment list",
				onClick: () => {
					r("payments");
				}
			})
		]
	}), /* @__PURE__ */ I("div", {
		"data-pc-ui": "",
		ref: t,
		"data-slot": "overlay-preview",
		className: s("relative isolate overflow-hidden", n ? "h-[min(31rem,65dvh)]" : "hidden"),
		children: [
			e && n === "modal" && /* @__PURE__ */ F(N, {
				isOpen: !0,
				onClose: a,
				title: "Modal preview",
				description: "Review your details",
				portalContainer: e,
				footer: /* @__PURE__ */ F(o, {
					label: "Done",
					onClick: a
				}),
				children: /* @__PURE__ */ F(z, {
					label: "Name",
					placeholder: "Enter your name"
				})
			}),
			e && n === "drawer" && /* @__PURE__ */ F(ue, {
				isOpen: !0,
				onClose: a,
				side: "bottom",
				title: "Drawer preview",
				description: "Review your details",
				portalContainer: e,
				footer: /* @__PURE__ */ F(o, {
					label: "Done",
					onClick: a
				}),
				children: /* @__PURE__ */ F("div", {
					"data-pc-ui": "",
					className: "p-4",
					children: /* @__PURE__ */ F(z, {
						label: "Name",
						placeholder: "Enter your name"
					})
				})
			}),
			e && n === "payments" && /* @__PURE__ */ F(v, {
				isOpen: !0,
				onClose: a,
				title: "Choose payment type",
				closeButtonLabel: "Close",
				portalContainer: e,
				overlayClassName: "flex flex-col justify-end",
				contentClassName: "max-h-[min(31rem,100%)] w-full min-h-0 rounded-t-[var(--pc-radius-2xl)]",
				children: /* @__PURE__ */ I("div", {
					"data-pc-ui": "",
					className: "flex flex-col gap-2 p-3",
					children: [/* @__PURE__ */ F(H, {
						title: "Card",
						description: "€10 – €5,000",
						logoSeed: "card",
						selected: !0
					}), /* @__PURE__ */ F(H, {
						title: "Bank transfer",
						description: "€20 – €10,000",
						logoSeed: "bank"
					})]
				})
			})
		]
	})] });
}
var ot = "pc-ui__cashier-theme-preview", st = n(async () => ({ default: (await import("./src-rdDEqIyl.js").then((e) => e.i)).default })), ct = () => typeof navigator < "u" && !navigator.userAgent.toLowerCase().includes("jsdom"), lt = "[@container_(max-width:620px)]:ps-[var(--pc-resolved-space-inset-compact,0.5rem)]", V = {
	...et,
	fontSize: "var(--pc-font-payment-section-heading-size, 1rem)",
	fontWeight: "var(--pc-font-payment-section-heading-weight, 600)",
	lineHeight: "var(--pc-font-payment-section-heading-line-height, 1.5rem)",
	letterSpacing: "var(--pc-font-payment-section-heading-letter-spacing, normal)"
};
function H({ title: e, logoSeed: t, description: n, meta: r = [], logo: i, selected: a = !1, layout: o = "list", disabled: c = !1, accordionHeader: l = !1, themeSlot: d, panelBorder: f = !1, shape: p = "default", bonusCount: m, actions: h, embedded: g = !1, children: _ }) {
	let v = o === "grid", y = m == null ? null : /* @__PURE__ */ F(ee, {
		count: m,
		attributes: (e) => e === "bonus-count" ? { "data-slot": "cashier-preview-bonus-count" } : {}
	}), b = !v && y ? [...r, {
		id: "bonus-count",
		value: y
	}] : r;
	return /* @__PURE__ */ F(D, {
		isGrid: v,
		titleContent: e,
		hasNameSlot: !0,
		hasDescriptionSlot: !!n,
		descriptionContent: n,
		meta: /* @__PURE__ */ F(x, {
			as: "p",
			items: b,
			align: v ? "center" : "left"
		}),
		bonusLabel: v ? y : void 0,
		logoNode: /* @__PURE__ */ F("div", {
			"data-pc-ui": "",
			"data-slot": "cashier-preview-logo",
			className: s("flex shrink-0 items-center justify-center", l ? "h-[var(--pc-logo-height,var(--pc-size-payment-types-accordion-header-logo-height,var(--pc-size-payment-list-item-logo-height,2.25rem)))] w-[var(--pc-logo-width,var(--pc-size-payment-types-accordion-header-logo-width,var(--pc-size-payment-list-item-logo-width,3rem)))]" : "h-[var(--pc-logo-height,var(--pc-size-payment-list-item-logo-height,2.25rem))] w-[var(--pc-logo-width,var(--pc-size-payment-list-item-logo-width,3rem))]"),
			children: i ?? /* @__PURE__ */ F(u, {
				seed: t ?? "cashier-item",
				layout: o,
				alt: ""
			})
		}),
		isSelected: a,
		showSelectedIndicator: !0,
		isDisabled: c,
		interactive: !1,
		hoverMode: c || l ? "none" : "group",
		includeDataTheme: !l,
		themeSlot: l ? "payment-types-accordion-header" : d,
		shape: p,
		embedded: g,
		actions: h,
		section: _ ? {
			content: _,
			border: !0
		} : void 0,
		className: s("pc-ui__cashier-list-grid-item-panel", f && "border"),
		hooks: { "payment-list-item": { "data-preview-layout": o } },
		onSelect: () => void 0
	});
}
var U = () => void 0;
function W({ label: e = "Enter amount", amount: t, min: n = "Min: €100", max: r = "Max: €100,000", suggestions: i = [], activeSuggestion: a, attachedSummary: o = !1, showLimitMeta: s = !0 }) {
	let l = typeof t == "string" || typeof t == "number" ? String(t) : "";
	return /* @__PURE__ */ F(R, {
		rootAttributes: { className: "pc-ui__cashier-amount-panel" },
		hasLimitMeta: s,
		attachedSummary: o,
		locked: !0,
		header: /* @__PURE__ */ F(c, {
			"data-pc-ui": "",
			"data-pc-heading-source": "cashier-header",
			children: e
		}),
		amount: /* @__PURE__ */ F(L, {
			value: l,
			formattedValue: l,
			formattedContent: t,
			amountLabel: e,
			formattedMinLimit: s ? n : "",
			formattedMaxLimit: s ? r : "",
			minLimitLabel: "",
			maxLimitLabel: "",
			isOutOfRange: !1,
			numericValue: null,
			numberFlowConfig: null,
			onChange: U,
			onEdit: U,
			readOnly: !0,
			inputTabIndex: -1,
			showMeta: !1,
			attributes: (e) => ({ "data-slot": e })
		}),
		renderSuggestions: i.length > 0 ? (e) => /* @__PURE__ */ F(G, {
			suggestions: i,
			activeSuggestion: a,
			className: e
		}) : void 0
	});
}
var G = ({ suggestions: e, activeSuggestion: t, className: n }) => /* @__PURE__ */ F(re, {
	rootAttributes: { "data-slot": "amount-suggestions" },
	className: n,
	items: e.map((e) => ({
		id: e,
		value: e,
		label: e,
		selected: e === t,
		disabled: !1
	})),
	onSelect: U
}), ut = () => /* @__PURE__ */ F("div", {
	"data-pc-ui": "",
	className: "flex flex-col w-full",
	"data-payment-field-row": "amount",
	children: /* @__PURE__ */ F(z, {
		label: "Amount",
		defaultValue: "150",
		inputMode: "numeric",
		pattern: "[0-9]*",
		reserveMessageSpace: !1,
		belowFieldContent: /* @__PURE__ */ F(G, {
			suggestions: [
				"€100",
				"€150",
				"€250"
			],
			activeSuggestion: "€150"
		})
	})
}), dt = () => /* @__PURE__ */ F("div", {
	"data-pc-ui": "",
	className: "flex flex-col w-full",
	"data-payment-field-row": "saveAccount",
	children: /* @__PURE__ */ F(rt, {
		label: "Remember this payment type",
		reserveMessageSpace: !1
	})
});
function K({ rows: e, attachedToAmount: t = !1, children: n }) {
	return /* @__PURE__ */ F(S, {
		summaryFields: e.map((e, t) => ({
			...e,
			id: e.id ?? String(t)
		})),
		panelBorderEdges: t ? "without-top" : "all",
		attachedAmountLayout: t ? "prompt" : void 0,
		className: s("pc-ui__cashier-payment-summary", t && "rounded-t-none border-t border-t-[var(--pc-color-payment-summary-divider,var(--pc-color-border))]"),
		children: n
	});
}
function en({ awards: e = ["+€150 bonus"] }) {
	return /* @__PURE__ */ F(it, {
		awards: e.map((e, t) => ({
			id: String(t),
			text: e
		})),
		attributes: (e) => ({ "data-slot": e })
	});
}
function q({ title: t, subtitle: n, status: r, theme: i, className: a, subtitleClassName: o }) {
	let c = ct(), l = /* @__PURE__ */ F("span", {
		"data-pc-ui": "",
		"aria-hidden": "true",
		className: "flex h-full w-full items-center justify-center rounded-full bg-[var(--pc-color-icon-background,var(--pc-resolved-theme-surface))] text-[var(--pc-color-icon-foreground,var(--pc-resolved-theme-foreground))]",
		children: r === "failed" ? "!" : r === "successful" ? "✓" : "i"
	});
	return /* @__PURE__ */ F(ie, {
		title: t,
		subtitle: n,
		theme: i,
		titleAs: "h3",
		className: s("pc-ui__cashier-status-header", a),
		subtitleClassName: o,
		leading: c ? /* @__PURE__ */ F(e, {
			fallback: l,
			children: /* @__PURE__ */ F(st, {
				className: "h-full w-full text-inherit",
				name: r,
				backgroundColor: "var(--pc-color-icon-background,var(--pc-resolved-theme-surface))",
				foregroundColor: "var(--pc-color-icon-foreground,var(--pc-resolved-theme-foreground))",
				loop: !0
			})
		}) : l
	});
}
var J = ({ title: e, children: t }) => /* @__PURE__ */ I("section", {
	"data-pc-ui": "",
	className: "pc-geometry flex min-w-0 flex-col gap-[var(--pc-resolved-space-stack-gap-compact,0.5rem)]",
	children: [/* @__PURE__ */ F("h3", {
		"data-pc-ui": "",
		className: "text-sm font-semibold leading-tight text-[var(--pc-resolved-theme-foreground)]",
		children: e
	}), t]
}), Y = ({ label: e, type: t }) => {
	let n;
	return n = t === "positive" ? "success" : t === "negative" ? "danger" : t, /* @__PURE__ */ F("div", {
		"data-pc-ui": "",
		"data-notification-type": t,
		children: /* @__PURE__ */ F(f, {
			message: e,
			variant: n,
			rootAttributes: { "data-slot": "payment-notification-section" }
		})
	});
}, X = [{
	id: "limits",
	value: "€100 - €100,000"
}, {
	id: "fee",
	value: "2.5% Fee"
}], tn = [{
	id: "limits",
	value: "€100 - €500,000"
}, {
	id: "fee",
	value: "€10 Fee"
}], Z = ({ label: e, icon: t, variant: n = "neutral", appearance: r = "ghost", size: i = "xs", showTooltip: a, dataSlot: s }) => /* @__PURE__ */ F(o, {
	variant: n,
	appearance: r,
	size: i,
	iconOnly: !0,
	showTooltip: a,
	leadingIcon: t,
	label: e,
	"data-slot": s
}), nn = ({ message: e = "Add €75 more to reach €150 and claim the full offer.", progressCurrentStep: t = 49, rangeLabels: n = {
	min: "€15",
	max: "€150"
} }) => {
	let [r, a] = i("offered"), o = r === "accepted";
	return /* @__PURE__ */ F(w, {
		message: r === "offered" ? e : o ? "Full offer selected." : "Top-up declined.",
		success: o,
		progress: /* @__PURE__ */ F(te, {
			percentage: o ? 100 : t + 1,
			success: o,
			rangeLabels: n,
			label: "Bonus top-up progress"
		}),
		actions: /* @__PURE__ */ F(b, {
			disabled: !1,
			rejectLabel: "No thanks",
			acceptLabel: "Yes, please!",
			onReject: () => {
				a("declined");
			},
			onAccept: () => {
				a("accepted");
			}
		})
	});
}, Q = ({ compact: e = !1, title: t = "Casino Bonus", description: n = "100% up to 150 EUR + 25 Mega Spins", message: r = "Add €75 more to reach €150 and claim the full offer.", progressCurrentStep: i = 49, rangeLabels: a = {
	min: "€15",
	max: "€150"
} }) => /* @__PURE__ */ F(D, {
	titleContent: t,
	hasNameSlot: !0,
	descriptionContent: n,
	hasDescriptionSlot: !0,
	themeSlot: "bonus-picker",
	interactive: !1,
	interactiveSurface: "content",
	hoverMode: "none",
	onSelect: U,
	className: "pc-ui__cashier-list-grid-item-panel",
	hooks: { "payment-list-item": { "data-slot": "bonus-picker" } },
	logoNode: /* @__PURE__ */ F("div", {
		"data-pc-ui": "",
		className: "flex h-[var(--pc-size-payment-list-item-logo-height,2.25rem)] w-[var(--pc-size-payment-list-item-logo-width,3rem)] shrink-0 items-center justify-center",
		children: /* @__PURE__ */ F(C, { className: "h-8 w-8" })
	}),
	actions: /* @__PURE__ */ I(P, { children: [/* @__PURE__ */ F(Z, {
		label: "Bonus information",
		icon: /* @__PURE__ */ F(se, {}),
		size: "sm",
		dataSlot: "bonus-picker-information"
	}), /* @__PURE__ */ F(Z, {
		label: "Change bonus",
		icon: /* @__PURE__ */ F(_, {}),
		size: "sm",
		dataSlot: "bonus-picker-change"
	})] }),
	section: e ? void 0 : {
		border: !0,
		width: "full",
		content: /* @__PURE__ */ F(nn, {
			message: r,
			progressCurrentStep: i,
			rangeLabels: a
		})
	}
}), rn = () => {
	let e = r(), [t, n] = i(!0), a = `${e}-panel`, o = () => {
		n((e) => !e);
	};
	return /* @__PURE__ */ F(ne, {
		attributes: {},
		theme: "neutral",
		selected: !0,
		expanded: t,
		expandable: !0,
		unavailable: !1,
		disabled: !1,
		headerId: `${e}-header`,
		panelId: a,
		label: "Swish payment details",
		hoverMode: "none",
		animate: !1,
		onToggle: o,
		header: /* @__PURE__ */ F(H, {
			title: "Swish",
			bonusCount: 2,
			logo: /* @__PURE__ */ F(u, {
				seed: "swish",
				layout: "list",
				alt: ""
			}),
			accordionHeader: !0,
			selected: !1,
			actions: /* @__PURE__ */ F(E, {
				label: t ? "Collapse Swish" : "Expand Swish",
				expanded: t,
				panelId: a,
				onToggle: o
			})
		}),
		body: /* @__PURE__ */ I("div", {
			"data-pc-ui": "",
			className: "flex min-w-0 flex-col gap-[var(--pc-resolved-space-stack-gap,0.75rem)]",
			children: [
				/* @__PURE__ */ F(ut, {}),
				/* @__PURE__ */ F(dt, {}),
				/* @__PURE__ */ F(Q, {
					title: "Loyalty Lift",
					description: "60% up to 120 EUR",
					message: "Add €150 more to reach €200 and claim the full offer.",
					progressCurrentStep: 24,
					rangeLabels: {
						min: "€0",
						max: "€200"
					}
				})
			]
		}),
		footer: /* @__PURE__ */ F(S, {
			variant: null,
			surfaceChrome: "plain",
			summaryFields: [{
				id: "fee",
				label: "Fee",
				value: "€10"
			}, {
				id: "total",
				label: "Total",
				value: "€160"
			}]
		})
	});
}, an = [
	{
		id: "pan",
		label: "Card number",
		type: "text",
		placeholder: "4111 1111 1111 1111"
	},
	{
		id: "expiryDate",
		label: "Expiry date",
		type: "text",
		placeholder: "MM/YY"
	},
	{
		id: "csc",
		label: "CSC",
		type: "text",
		placeholder: "123"
	},
	{
		id: "holderName",
		label: "Holder name",
		type: "text",
		placeholder: "Jane Doe"
	},
	{
		id: "saveAccount",
		label: "Remember this card",
		type: "checkbox"
	}
], on = [
	{
		id: "account",
		label: "Account email",
		type: "text",
		placeholder: "name@example.com"
	},
	{
		id: "country",
		label: "Country",
		type: "select",
		options: [{
			label: "Sweden",
			value: "SE"
		}, {
			label: "Finland",
			value: "FI"
		}]
	},
	{
		id: "rememberAccount",
		label: "Remember this account",
		type: "checkbox"
	}
];
function $({ uiTheme: e, cssUrlText: t, colourMode: n, style: r, dataTestId: i = "theme-builder-cashier-preview" }) {
	let { id: c, container: f, setContainer: v, scopeSelector: b } = p(), x = B(e, {
		scopeSelector: b,
		cssUrlText: t
	}), S = {
		...x.variables,
		...r
	};
	return /* @__PURE__ */ F(a, {
		portalContainer: f,
		children: /* @__PURE__ */ I("div", {
			"data-pc-ui": "",
			ref: v,
			"data-pc-preview-instance": c,
			"data-pc-colour-mode": n,
			"data-testid": i,
			"data-theme": "default",
			style: S,
			className: s(ot, "pc-canvas relative isolate", "@container flex w-full max-w-full min-w-0 flex-col gap-[var(--pc-resolved-space-stack-gap-spacious,1.25rem)] rounded-[var(--pc-radius-lg)] text-[var(--pc-resolved-theme-foreground)]"),
			children: [
				x.cssText && /* @__PURE__ */ F("style", {
					"data-pc-ui": "",
					"data-slot": "cashier-theme-preview-brand-css",
					children: x.cssText
				}),
				/* @__PURE__ */ F(J, {
					title: "Overlays",
					children: /* @__PURE__ */ F(at, {})
				}),
				/* @__PURE__ */ I(J, {
					title: "Shell Controls",
					children: [/* @__PURE__ */ I("div", {
						"data-pc-ui": "",
						"data-slot": "cashier-preview-shell-controls",
						className: s("pc-geometry flex flex-wrap items-center justify-between gap-[var(--pc-resolved-space-inline-gap,0.5rem)] py-[var(--pc-resolved-space-inset-compact,0.5rem)]", O),
						children: [/* @__PURE__ */ F(oe, {
							options: [{
								value: "payin",
								label: "Deposit"
							}, {
								value: "payout",
								label: "Withdraw"
							}],
							value: "payin",
							onChange: () => void 0,
							ariaLabel: "Payment method",
							size: {
								base: "xs",
								"2xl": "sm"
							}
						}), /* @__PURE__ */ F(h, {})]
					}), /* @__PURE__ */ F("div", {
						"data-pc-ui": "",
						className: de,
						children: /* @__PURE__ */ F(g, {
							options: [{
								value: "payin",
								label: "Deposit"
							}, {
								value: "payout",
								label: "Withdraw"
							}],
							method: "payin",
							onSelect: () => void 0,
							label: "Payment method without balance"
						})
					})]
				}),
				/* @__PURE__ */ I(J, {
					title: "Interactive Prompts",
					children: [/* @__PURE__ */ F(d, {
						className: lt,
						title: "No payment types available",
						size: "md",
						appearance: "outline",
						icon: /* @__PURE__ */ F(nt, {}),
						tone: "danger"
					}), /* @__PURE__ */ F(d, {
						className: O,
						title: "You are only claiming 60% of this offer",
						size: "md",
						body: /* @__PURE__ */ I(P, { children: [
							"Add ",
							/* @__PURE__ */ F("strong", {
								"data-pc-ui": "",
								children: "€80"
							}),
							" more to reach ",
							/* @__PURE__ */ F("strong", {
								"data-pc-ui": "",
								children: "€200"
							}),
							" and claim the full offer."
						] }),
						icon: /* @__PURE__ */ F(j, {
							value: 60,
							strokeWidth: 5.5,
							contentClassName: "inset-[20%]",
							ariaLabel: "Bonus claim progress 60 percent",
							children: /* @__PURE__ */ F("div", {
								"data-pc-ui": "",
								className: "flex h-[82%] w-[82%] items-center justify-center",
								children: /* @__PURE__ */ F(ce, {})
							})
						}),
						tone: "secondary",
						actions: [{
							id: "bonus-top-up-dismiss",
							label: "No thanks",
							variant: l.dismiss
						}, {
							id: "bonus-top-up",
							label: "Yes, please!",
							variant: l.accept
						}]
					})]
				}),
				/* @__PURE__ */ F(J, {
					title: "Summary",
					children: /* @__PURE__ */ F("div", {
						"data-pc-ui": "",
						className: "flex min-w-0 flex-col gap-[var(--pc-resolved-space-stack-gap,0.75rem)]",
						"data-slot": "summary-examples",
						children: /* @__PURE__ */ I("div", {
							"data-pc-ui": "",
							className: "flex min-w-0 flex-col gap-[var(--pc-space-bonus-summary-block-gap,var(--pc-bonus-summary-block-gap,var(--pc-resolved-space-stack-gap-spacious,1.25rem)))]",
							"data-slot": "summary-page-example",
							children: [
								/* @__PURE__ */ F(q, {
									title: "Successful",
									subtitle: "Your payment was successful",
									status: "successful",
									theme: "success",
									className: "pbe-[var(--pc-space-bonus-summary-block-gap,var(--pc-bonus-summary-block-gap,var(--pc-resolved-space-stack-gap-spacious,1.25rem)))]",
									subtitleClassName: "mb-0"
								}),
								/* @__PURE__ */ F(en, {}),
								/* @__PURE__ */ F(K, { rows: [
									{
										id: "amount",
										label: "Amount",
										value: "€497.89"
									},
									{
										id: "fee",
										label: "Fee",
										value: "€10"
									},
									{
										id: "total",
										label: "Total",
										value: "€507.89"
									},
									{
										id: "status",
										label: "Status",
										value: "Successful"
									}
								] })
							]
						})
					})
				}),
				/* @__PURE__ */ F(J, {
					title: "List and Grid Items",
					children: /* @__PURE__ */ I("div", {
						"data-pc-ui": "",
						className: "flex min-w-0 flex-col gap-[var(--pc-resolved-space-stack-gap,0.75rem)]",
						"data-slot": "list-grid-examples",
						children: [
							/* @__PURE__ */ I("div", {
								"data-pc-ui": "",
								className: "flex min-w-0 flex-col gap-[var(--pc-resolved-space-stack-gap,0.75rem)]",
								children: [
									/* @__PURE__ */ F("h4", {
										"data-pc-ui": "",
										"data-slot": "payment-section-preview-heading",
										className: "break-words text-[var(--pc-color-payment-section-heading-foreground,var(--pc-resolved-theme-foreground))] [text-align:var(--pc-text-align-payment-section-heading,start)]",
										style: V,
										children: "Cards"
									}),
									/* @__PURE__ */ F(H, {
										title: "Card",
										meta: X,
										bonusCount: 4,
										selected: !0
									}),
									/* @__PURE__ */ F(H, {
										title: "Swish",
										meta: [{
											id: "limits",
											value: "€50 - €10,000"
										}, {
											id: "fee",
											value: "No Fee"
										}],
										logo: /* @__PURE__ */ F(u, {
											seed: "swish",
											layout: "list",
											alt: ""
										})
									})
								]
							}),
							/* @__PURE__ */ F("h4", {
								"data-pc-ui": "",
								"data-slot": "payment-section-preview-heading",
								className: "break-words text-[var(--pc-color-payment-section-heading-foreground,var(--pc-resolved-theme-foreground))] [text-align:var(--pc-text-align-payment-section-heading,start)]",
								style: {
									...V,
									marginBlockStart: tt
								},
								children: "Other payment methods"
							}),
							/* @__PURE__ */ I("div", {
								"data-pc-ui": "",
								className: "grid grid-cols-2 gap-x-[var(--pc-resolved-space-inline-gap-spacious,0.75rem)] gap-y-[var(--pc-resolved-space-stack-gap,0.75rem)]",
								children: [/* @__PURE__ */ F(H, {
									title: "Bank",
									meta: tn,
									bonusCount: 2,
									layout: "grid",
									selected: !0
								}), /* @__PURE__ */ F(H, {
									title: "Voucher",
									meta: [{
										id: "limits",
										value: "€10 - €5,000"
									}, {
										id: "fee",
										value: "No Fee"
									}],
									layout: "grid"
								})]
							})
						]
					})
				}),
				/* @__PURE__ */ F(J, {
					title: "Accordion",
					children: /* @__PURE__ */ F(rn, {})
				}),
				/* @__PURE__ */ I(J, {
					title: "Progress Bar",
					children: [/* @__PURE__ */ F(y, {
						ariaLabel: "Regular progress bar preview",
						variant: "secondary",
						trackTone: "depth",
						size: "xs",
						mode: "determinate",
						stepCount: 100,
						currentStepIndex: 37,
						showInitialFill: !0,
						showPercentageLabel: !0,
						rangeLabelsColour: "inherit",
						rangeLabels: {
							min: "€0",
							max: "€200"
						}
					}), /* @__PURE__ */ F(y, {
						ariaLabel: "Success progress bar preview",
						variant: "success",
						trackTone: "depth",
						size: "xs",
						mode: "determinate",
						stepCount: 100,
						currentStepIndex: 64,
						showInitialFill: !0
					})]
				}),
				/* @__PURE__ */ F(J, {
					title: "Pickers",
					children: /* @__PURE__ */ I("div", {
						"data-pc-ui": "",
						className: s("flex min-w-0 flex-col", M),
						children: [/* @__PURE__ */ F(H, {
							title: "Card",
							meta: X,
							bonusCount: 4,
							panelBorder: !0,
							themeSlot: "payment-type-picker",
							actions: /* @__PURE__ */ F(Z, {
								label: "Change payment type",
								icon: /* @__PURE__ */ F(_, {}),
								size: "sm"
							})
						}), /* @__PURE__ */ F(Q, {})]
					})
				}),
				/* @__PURE__ */ F(J, {
					title: "Notifications",
					children: /* @__PURE__ */ I("div", {
						"data-pc-ui": "",
						className: "grid grid-cols-1 gap-x-[var(--pc-resolved-space-inline-gap,0.5rem)] gap-y-[var(--pc-resolved-space-stack-gap-compact,0.5rem)] @lg:grid-cols-2",
						children: [
							/* @__PURE__ */ F(Y, {
								label: "Info",
								type: "info"
							}),
							/* @__PURE__ */ F(Y, {
								label: "Warning",
								type: "warning"
							}),
							/* @__PURE__ */ F(Y, {
								label: "Positive",
								type: "positive"
							}),
							/* @__PURE__ */ F(Y, {
								label: "Danger",
								type: "negative"
							})
						]
					})
				}),
				/* @__PURE__ */ F(J, {
					title: "Status",
					children: /* @__PURE__ */ I("div", {
						"data-pc-ui": "",
						className: "grid grid-cols-2 gap-x-[var(--pc-resolved-space-inline-gap-spacious,0.75rem)] gap-y-[var(--pc-resolved-space-stack-gap,0.75rem)] @lg:grid-cols-3",
						children: [
							/* @__PURE__ */ F(q, {
								title: "Successful",
								subtitle: "Your payment was successful",
								status: "successful",
								theme: "success"
							}),
							/* @__PURE__ */ F(q, {
								title: "Failed",
								subtitle: "Your payment failed",
								status: "failed",
								theme: "danger"
							}),
							/* @__PURE__ */ F(q, {
								title: "Cancelled",
								subtitle: "Your payment was cancelled",
								status: "failed",
								theme: "danger"
							}),
							/* @__PURE__ */ F(q, {
								title: "Error",
								subtitle: "Your payment hit an error",
								status: "failed",
								theme: "danger"
							}),
							/* @__PURE__ */ F(q, {
								title: "Pending",
								subtitle: "Your payment is pending",
								status: "information",
								theme: "info"
							}),
							/* @__PURE__ */ F(q, {
								title: "Processing",
								subtitle: "Your payment is being processed",
								status: "information",
								theme: "info"
							}),
							/* @__PURE__ */ F(q, {
								title: "Inconsistent",
								subtitle: "Review may be needed",
								status: "information",
								theme: "unknown"
							})
						]
					})
				}),
				/* @__PURE__ */ I(J, {
					title: "Buttons",
					children: [/* @__PURE__ */ I("div", {
						"data-pc-ui": "",
						className: s("grid grid-cols-2", le),
						children: [
							/* @__PURE__ */ F(o, {
								variant: "primary",
								size: "lg",
								fullWidth: !0,
								label: "Deposit"
							}),
							/* @__PURE__ */ F(o, {
								variant: "secondary",
								size: "lg",
								fullWidth: !0,
								label: "Back"
							}),
							/* @__PURE__ */ F(o, {
								variant: "primary",
								size: "lg",
								fullWidth: !0,
								loading: !0,
								label: "Processing"
							}),
							/* @__PURE__ */ F(o, {
								variant: "primary",
								size: "lg",
								fullWidth: !0,
								disabled: !0,
								label: "Disabled"
							}),
							/* @__PURE__ */ F(o, {
								variant: "danger",
								size: "lg",
								fullWidth: !0,
								label: "Delete"
							})
						]
					}), /* @__PURE__ */ F(m, {
						layout: "row",
						items: [{
							id: "restart",
							label: "Start over",
							kind: "button"
						}, {
							id: "return",
							label: "Return to shop",
							kind: "button",
							theme: "secondary"
						}],
						onActivate: () => void 0
					})]
				}),
				/* @__PURE__ */ F(J, {
					title: "Credit Card",
					children: /* @__PURE__ */ F(k, {
						fields: an,
						colourMode: n,
						uiTheme: e,
						embedded: !0
					})
				}),
				/* @__PURE__ */ F(J, {
					title: "Payment Form",
					children: /* @__PURE__ */ I("div", {
						"data-pc-ui": "",
						className: "flex min-w-0 flex-col gap-[var(--pc-resolved-space-stack-gap,0.75rem)]",
						"data-slot": "payment-form-examples",
						children: [/* @__PURE__ */ I("div", {
							"data-pc-ui": "",
							className: "flex min-w-0 flex-col [container-type:inline-size]",
							children: [/* @__PURE__ */ F(W, {
								amount: "€497.89",
								suggestions: [
									"€497.89",
									"€698.35",
									"€722.93"
								],
								activeSuggestion: "€497.89",
								attachedSummary: !0
							}), /* @__PURE__ */ F("div", {
								"data-pc-ui": "",
								className: "w-full",
								"data-slot": "quick-payment-summary-surface",
								children: /* @__PURE__ */ F(K, {
									attachedToAmount: !0,
									rows: [{
										id: "fee",
										label: "Fee",
										value: "€12.45"
									}, {
										id: "total",
										label: "Total",
										value: "€510.34"
									}]
								})
							})]
						}), /* @__PURE__ */ F(k, {
							fields: on,
							colourMode: n,
							uiCardBrand: !1,
							uiTheme: e,
							embedded: !0
						})]
					})
				})
			]
		})
	});
}
export { W as CashierAmountPanel, H as CashierListGridItemPanel, K as CashierPaymentSummaryPanel, q as CashierStatusHeader, $ as CashierThemePreview, $ as default, h as CashierUserBalanceChip };
