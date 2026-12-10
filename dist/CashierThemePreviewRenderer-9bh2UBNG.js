/* CASHIER_CORE_CRYPTO_SELECT=0 */
import { Ai as e, R as t, a as n, t as r } from "./icons-B55ve3oS.js";
import { D as i, L as a, U as o, _ as s, a as c, it as l, o as u, r as d, s as f, t as p, ut as m, v as h, y as g } from "./previewScope-DbvfD39K.js";
import { _, a as v, c as y, d as b, f as x, g as ee, l as S, n as C, p as w, t as T, u as te } from "./CircularProgress-CyIclrdA.js";
import { n as ne, r as E, t as re } from "./MethodSwitcherView-DNc0_DB0.js";
import { E as D, S as O, T as k, c as A, d as ie, f as j, i as ae, l as oe, p as se, r as ce, s as le, t as ue, u as de, w as M } from "./PaymentAccordionView-CbcimY1-.js";
import { t as N } from "./Input-BzloC0kS.js";
import { r as fe } from "./StatusHeaderView-Dav0MgAH.js";
import { n as pe, t as me } from "./QuickPaymentAmountView-BDbnysAT.js";
import { Suspense as he, createElement as P, lazy as F, useId as I, useState as L } from "react";
import { Fragment as R, jsx as z, jsxs as B } from "react/jsx-runtime";
// ../cashier-ui/src/BonusSummaryAwardsView.tsx
function ge({ awards: e, attributes: t = se, testId: n }) {
	if (!e.length) return null;
	let r = t("bonus-summary-awards");
	return /* @__PURE__ */ z(w, {
		as: "section",
		phase: "result",
		rootAttributes: {
			...r,
			"data-testid": n,
			"data-slot": "bonus-summary-awards"
		},
		children: e.map((e) => /* @__PURE__ */ P(m, {
			...t("bonus-summary-award", { slug: e.id }),
			key: e.id
		}, e.text))
	});
}
// ../ui/src/lib/CashierThemePreviewRenderer.tsx
function _e() {
	let [t, r] = L(null), [i, a] = L(null), o = () => {
		a(null);
	};
	return /* @__PURE__ */ B(R, { children: [/* @__PURE__ */ B("div", {
		"data-pc-ui": "",
		className: "flex flex-wrap gap-2",
		children: [
			/* @__PURE__ */ z(n, {
				label: "Preview modal",
				onClick: () => {
					a("modal");
				}
			}),
			/* @__PURE__ */ z(n, {
				label: "Preview drawer",
				onClick: () => {
					a("drawer");
				}
			}),
			/* @__PURE__ */ z(n, {
				label: "Preview payment list",
				onClick: () => {
					a("payments");
				}
			})
		]
	}), /* @__PURE__ */ B("div", {
		"data-pc-ui": "",
		ref: r,
		"data-slot": "overlay-preview",
		className: e("relative isolate overflow-hidden", i ? "h-[min(31rem,65dvh)]" : "hidden"),
		children: [
			t && i === "modal" && /* @__PURE__ */ z(g, {
				isOpen: !0,
				onClose: o,
				title: "Modal preview",
				description: "Review your details",
				portalContainer: t,
				footer: /* @__PURE__ */ z(n, {
					label: "Done",
					onClick: o
				}),
				children: /* @__PURE__ */ z(N, {
					label: "Name",
					placeholder: "Enter your name"
				})
			}),
			t && i === "drawer" && /* @__PURE__ */ z(h, {
				isOpen: !0,
				onClose: o,
				side: "bottom",
				title: "Drawer preview",
				description: "Review your details",
				portalContainer: t,
				footer: /* @__PURE__ */ z(n, {
					label: "Done",
					onClick: o
				}),
				children: /* @__PURE__ */ z("div", {
					"data-pc-ui": "",
					className: "p-4",
					children: /* @__PURE__ */ z(N, {
						label: "Name",
						placeholder: "Enter your name"
					})
				})
			}),
			t && i === "payments" && /* @__PURE__ */ z(O, {
				isOpen: !0,
				onClose: o,
				title: "Choose payment type",
				closeButtonLabel: "Close",
				portalContainer: t,
				overlayClassName: "flex flex-col justify-end",
				contentClassName: "max-h-[min(31rem,100%)] w-full min-h-0 rounded-t-[var(--pc-radius-2xl)]",
				children: /* @__PURE__ */ B("div", {
					"data-pc-ui": "",
					className: "flex flex-col gap-2 p-3",
					children: [/* @__PURE__ */ z(H, {
						title: "Card",
						description: "€10 – €5,000",
						logoSeed: "card",
						selected: !0
					}), /* @__PURE__ */ z(H, {
						title: "Bank transfer",
						description: "€20 – €10,000",
						logoSeed: "bank"
					})]
				})
			})
		]
	})] });
}
var ve = "pc-ui__cashier-theme-preview", ye = F(async () => ({ default: (await import("./src-BFk2FoUf.js").then((e) => e.i)).default })), be = () => typeof navigator < "u" && !navigator.userAgent.toLowerCase().includes("jsdom"), xe = "[@container_(max-width:620px)]:ps-[var(--pc-resolved-space-inset-compact,0.5rem)]", V = {
	...b,
	fontSize: "var(--pc-font-payment-section-heading-size, 1rem)",
	fontWeight: "var(--pc-font-payment-section-heading-weight, 600)",
	lineHeight: "var(--pc-font-payment-section-heading-line-height, 1.5rem)",
	letterSpacing: "var(--pc-font-payment-section-heading-letter-spacing, normal)"
};
function H({ title: t, logoSeed: n, description: r, meta: i = [], logo: a, selected: s = !1, layout: c = "list", disabled: l = !1, accordionHeader: u = !1, themeSlot: d, panelBorder: f = !1, shape: p = "default", bonusCount: m, actions: h, embedded: g = !1, children: _ }) {
	let v = c === "grid", y = m == null ? null : /* @__PURE__ */ z(ae, {
		count: m,
		attributes: (e) => e === "bonus-count" ? { "data-slot": "cashier-preview-bonus-count" } : {}
	}), b = !v && y ? [...i, {
		id: "bonus-count",
		value: y
	}] : i;
	return /* @__PURE__ */ z(M, {
		isGrid: v,
		titleContent: t,
		hasNameSlot: !0,
		hasDescriptionSlot: !!r,
		descriptionContent: r,
		meta: /* @__PURE__ */ z(ie, {
			as: "p",
			items: b,
			align: v ? "center" : "left"
		}),
		bonusLabel: v ? y : void 0,
		logoNode: /* @__PURE__ */ z("div", {
			"data-pc-ui": "",
			"data-slot": "cashier-preview-logo",
			className: e("flex shrink-0 items-center justify-center", u ? "h-[var(--pc-logo-height,var(--pc-size-payment-types-accordion-header-logo-height,var(--pc-size-payment-list-item-logo-height,2.25rem)))] w-[var(--pc-logo-width,var(--pc-size-payment-types-accordion-header-logo-width,var(--pc-size-payment-list-item-logo-width,3rem)))]" : "h-[var(--pc-logo-height,var(--pc-size-payment-list-item-logo-height,2.25rem))] w-[var(--pc-logo-width,var(--pc-size-payment-list-item-logo-width,3rem))]"),
			children: a ?? /* @__PURE__ */ z(o, {
				seed: n ?? "cashier-item",
				layout: c,
				alt: ""
			})
		}),
		isSelected: s,
		showSelectedIndicator: !0,
		isDisabled: l,
		interactive: !1,
		hoverMode: l || u ? "none" : "group",
		includeDataTheme: !u,
		themeSlot: u ? "payment-types-accordion-header" : d,
		shape: p,
		embedded: g,
		actions: h,
		section: _ ? {
			content: _,
			border: !0
		} : void 0,
		className: e("pc-ui__cashier-list-grid-item-panel", f && "border"),
		hooks: { "payment-list-item": { "data-preview-layout": c } },
		onSelect: () => void 0
	});
}
var U = () => void 0;
function W({ label: e = "Enter amount", amount: t, min: n = "Min: €100", max: r = "Max: €100,000", suggestions: i = [], activeSuggestion: a, attachedSummary: o = !1, showLimitMeta: s = !0 }) {
	let c = typeof t == "string" || typeof t == "number" ? String(t) : "";
	return /* @__PURE__ */ z(me, {
		rootAttributes: { className: "pc-ui__cashier-amount-panel" },
		hasLimitMeta: s,
		attachedSummary: o,
		locked: !0,
		header: /* @__PURE__ */ z(l, {
			"data-pc-ui": "",
			"data-pc-heading-source": "cashier-header",
			children: e
		}),
		amount: /* @__PURE__ */ z(pe, {
			value: c,
			formattedValue: c,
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
		renderSuggestions: i.length > 0 ? (e) => /* @__PURE__ */ z(G, {
			suggestions: i,
			activeSuggestion: a,
			className: e
		}) : void 0
	});
}
var G = ({ suggestions: e, activeSuggestion: t, className: n }) => /* @__PURE__ */ z(de, {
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
}), Se = () => /* @__PURE__ */ z("div", {
	"data-pc-ui": "",
	className: "flex flex-col w-full",
	"data-payment-field-row": "amount",
	children: /* @__PURE__ */ z(N, {
		label: "Amount",
		defaultValue: "150",
		inputMode: "numeric",
		pattern: "[0-9]*",
		reserveMessageSpace: !1,
		belowFieldContent: /* @__PURE__ */ z(G, {
			suggestions: [
				"€100",
				"€150",
				"€250"
			],
			activeSuggestion: "€150"
		})
	})
}), Ce = () => /* @__PURE__ */ z("div", {
	"data-pc-ui": "",
	className: "flex flex-col w-full",
	"data-payment-field-row": "saveAccount",
	children: /* @__PURE__ */ z(a, {
		label: "Remember this payment type",
		reserveMessageSpace: !1
	})
});
function K({ rows: t, attachedToAmount: n = !1, children: r }) {
	return /* @__PURE__ */ z(j, {
		summaryFields: t.map((e, t) => ({
			...e,
			id: e.id ?? String(t)
		})),
		panelBorderEdges: n ? "without-top" : "all",
		attachedAmountLayout: n ? "prompt" : void 0,
		className: e("pc-ui__cashier-payment-summary", n && "rounded-t-none border-t border-t-[var(--pc-color-payment-summary-divider,var(--pc-color-border))]"),
		children: r
	});
}
function we({ awards: e = ["+€150 bonus"] }) {
	return /* @__PURE__ */ z(ge, {
		awards: e.map((e, t) => ({
			id: String(t),
			text: e
		})),
		attributes: (e) => ({ "data-slot": e })
	});
}
function q({ title: t, subtitle: n, status: r, theme: i, className: a, subtitleClassName: o }) {
	let s = be(), c = /* @__PURE__ */ z("span", {
		"data-pc-ui": "",
		"aria-hidden": "true",
		className: "flex h-full w-full items-center justify-center rounded-full bg-[var(--pc-color-icon-background,var(--pc-resolved-theme-surface))] text-[var(--pc-color-icon-foreground,var(--pc-resolved-theme-foreground))]",
		children: r === "failed" ? "!" : r === "successful" ? "✓" : "i"
	});
	return /* @__PURE__ */ z(fe, {
		title: t,
		subtitle: n,
		theme: i,
		titleAs: "h3",
		className: e("pc-ui__cashier-status-header", a),
		subtitleClassName: o,
		leading: s ? /* @__PURE__ */ z(he, {
			fallback: c,
			children: /* @__PURE__ */ z(ye, {
				className: "h-full w-full text-inherit",
				name: r,
				backgroundColor: "var(--pc-color-icon-background,var(--pc-resolved-theme-surface))",
				foregroundColor: "var(--pc-color-icon-foreground,var(--pc-resolved-theme-foreground))",
				loop: !0
			})
		}) : c
	});
}
var J = ({ title: e, children: t }) => /* @__PURE__ */ B("section", {
	"data-pc-ui": "",
	className: "pc-geometry flex min-w-0 flex-col gap-[var(--pc-resolved-space-stack-gap-compact,0.5rem)]",
	children: [/* @__PURE__ */ z("h3", {
		"data-pc-ui": "",
		className: "text-sm font-semibold leading-tight text-[var(--pc-resolved-theme-foreground)]",
		children: e
	}), t]
}), Y = ({ label: e, type: t }) => {
	let n;
	return n = t === "positive" ? "success" : t === "negative" ? "danger" : t, /* @__PURE__ */ z("div", {
		"data-pc-ui": "",
		"data-notification-type": t,
		children: /* @__PURE__ */ z(c, {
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
}], Te = [{
	id: "limits",
	value: "€100 - €500,000"
}, {
	id: "fee",
	value: "€10 Fee"
}], Z = ({ label: e, icon: t, variant: r = "neutral", appearance: i = "ghost", size: a = "xs", showTooltip: o, dataSlot: s }) => /* @__PURE__ */ z(n, {
	variant: r,
	appearance: i,
	size: a,
	iconOnly: !0,
	showTooltip: o,
	leadingIcon: t,
	label: e,
	"data-slot": s
}), Ee = ({ message: e = "Add €75 more to reach €150 and claim the full offer.", progressCurrentStep: t = 49, rangeLabels: n = {
	min: "€15",
	max: "€150"
} }) => {
	let [r, i] = L("offered"), a = r === "accepted";
	return /* @__PURE__ */ z(oe, {
		message: r === "offered" ? e : a ? "Full offer selected." : "Top-up declined.",
		success: a,
		progress: /* @__PURE__ */ z(le, {
			percentage: a ? 100 : t + 1,
			success: a,
			rangeLabels: n,
			label: "Bonus top-up progress"
		}),
		actions: /* @__PURE__ */ z(A, {
			disabled: !1,
			rejectLabel: "No thanks",
			acceptLabel: "Yes, please!",
			onReject: () => {
				i("declined");
			},
			onAccept: () => {
				i("accepted");
			}
		})
	});
}, Q = ({ compact: e = !1, title: t = "Casino Bonus", description: n = "100% up to 150 EUR + 25 Mega Spins", message: i = "Add €75 more to reach €150 and claim the full offer.", progressCurrentStep: a = 49, rangeLabels: o = {
	min: "€15",
	max: "€150"
} }) => /* @__PURE__ */ z(M, {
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
	logoNode: /* @__PURE__ */ z("div", {
		"data-pc-ui": "",
		className: "flex h-[var(--pc-size-payment-list-item-logo-height,2.25rem)] w-[var(--pc-size-payment-list-item-logo-width,3rem)] shrink-0 items-center justify-center",
		children: /* @__PURE__ */ z(D, { className: "h-8 w-8" })
	}),
	actions: /* @__PURE__ */ B(R, { children: [/* @__PURE__ */ z(Z, {
		label: "Bonus information",
		icon: /* @__PURE__ */ z(r, {}),
		size: "sm",
		dataSlot: "bonus-picker-information"
	}), /* @__PURE__ */ z(Z, {
		label: "Change bonus",
		icon: /* @__PURE__ */ z(k, {}),
		size: "sm",
		dataSlot: "bonus-picker-change"
	})] }),
	section: e ? void 0 : {
		border: !0,
		width: "full",
		content: /* @__PURE__ */ z(Ee, {
			message: i,
			progressCurrentStep: a,
			rangeLabels: o
		})
	}
}), De = () => {
	let e = I(), [t, n] = L(!0), r = `${e}-panel`, i = () => {
		n((e) => !e);
	};
	return /* @__PURE__ */ z(ue, {
		attributes: {},
		theme: "neutral",
		selected: !0,
		expanded: t,
		expandable: !0,
		unavailable: !1,
		disabled: !1,
		headerId: `${e}-header`,
		panelId: r,
		label: "Swish payment details",
		hoverMode: "none",
		animate: !1,
		onToggle: i,
		header: /* @__PURE__ */ z(H, {
			title: "Swish",
			bonusCount: 2,
			logo: /* @__PURE__ */ z(o, {
				seed: "swish",
				layout: "list",
				alt: ""
			}),
			accordionHeader: !0,
			selected: !1,
			actions: /* @__PURE__ */ z(ce, {
				label: t ? "Collapse Swish" : "Expand Swish",
				expanded: t,
				panelId: r,
				onToggle: i
			})
		}),
		body: /* @__PURE__ */ B("div", {
			"data-pc-ui": "",
			className: "flex min-w-0 flex-col gap-[var(--pc-resolved-space-stack-gap,0.75rem)]",
			children: [
				/* @__PURE__ */ z(Se, {}),
				/* @__PURE__ */ z(Ce, {}),
				/* @__PURE__ */ z(Q, {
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
		footer: /* @__PURE__ */ z(j, {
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
}, Oe = [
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
], ke = [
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
function $({ uiTheme: r, cssUrlText: a, colourMode: c, style: l, dataTestId: m = "theme-builder-cashier-preview" }) {
	let { id: h, container: g, setContainer: b, scopeSelector: w } = p(), D = d(r, {
		scopeSelector: w,
		cssUrlText: a
	}), O = {
		...D.variables,
		...l
	};
	return /* @__PURE__ */ z(t, {
		portalContainer: g,
		children: /* @__PURE__ */ B("div", {
			"data-pc-ui": "",
			ref: b,
			"data-pc-preview-instance": h,
			"data-pc-colour-mode": c,
			"data-testid": m,
			"data-theme": "default",
			style: O,
			className: e(ve, "pc-canvas relative isolate", "@container flex w-full max-w-full min-w-0 flex-col gap-[var(--pc-resolved-space-stack-gap-spacious,1.25rem)] rounded-[var(--pc-radius-lg)] text-[var(--pc-resolved-theme-foreground)]"),
			children: [
				D.cssText && /* @__PURE__ */ z("style", {
					"data-pc-ui": "",
					"data-slot": "cashier-theme-preview-brand-css",
					children: D.cssText
				}),
				/* @__PURE__ */ z(J, {
					title: "Overlays",
					children: /* @__PURE__ */ z(_e, {})
				}),
				/* @__PURE__ */ B(J, {
					title: "Shell Controls",
					children: [/* @__PURE__ */ B("div", {
						"data-pc-ui": "",
						"data-slot": "cashier-preview-shell-controls",
						className: e("pc-geometry flex flex-wrap items-center justify-between gap-[var(--pc-resolved-space-inline-gap,0.5rem)] py-[var(--pc-resolved-space-inset-compact,0.5rem)]", S),
						children: [/* @__PURE__ */ z(i, {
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
						}), /* @__PURE__ */ z(E, {})]
					}), /* @__PURE__ */ z("div", {
						"data-pc-ui": "",
						className: y,
						children: /* @__PURE__ */ z(re, {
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
				/* @__PURE__ */ B(J, {
					title: "Interactive Prompts",
					children: [/* @__PURE__ */ z(u, {
						className: xe,
						title: "No payment types available",
						size: "md",
						appearance: "outline",
						icon: /* @__PURE__ */ z(ee, {}),
						tone: "danger"
					}), /* @__PURE__ */ z(u, {
						className: S,
						title: "You are only claiming 60% of this offer",
						size: "md",
						body: /* @__PURE__ */ B(R, { children: [
							"Add ",
							/* @__PURE__ */ z("strong", {
								"data-pc-ui": "",
								children: "€80"
							}),
							" more to reach ",
							/* @__PURE__ */ z("strong", {
								"data-pc-ui": "",
								children: "€200"
							}),
							" and claim the full offer."
						] }),
						icon: /* @__PURE__ */ z(T, {
							value: 60,
							strokeWidth: 5.5,
							contentClassName: "inset-[20%]",
							ariaLabel: "Bonus claim progress 60 percent",
							children: /* @__PURE__ */ z("div", {
								"data-pc-ui": "",
								className: "flex h-[82%] w-[82%] items-center justify-center",
								children: /* @__PURE__ */ z(_, {})
							})
						}),
						tone: "secondary",
						actions: [{
							id: "bonus-top-up-dismiss",
							label: "No thanks",
							variant: f.dismiss
						}, {
							id: "bonus-top-up",
							label: "Yes, please!",
							variant: f.accept
						}]
					})]
				}),
				/* @__PURE__ */ z(J, {
					title: "Summary",
					children: /* @__PURE__ */ z("div", {
						"data-pc-ui": "",
						className: "flex min-w-0 flex-col gap-[var(--pc-resolved-space-stack-gap,0.75rem)]",
						"data-slot": "summary-examples",
						children: /* @__PURE__ */ B("div", {
							"data-pc-ui": "",
							className: "flex min-w-0 flex-col gap-[var(--pc-space-bonus-summary-block-gap,var(--pc-bonus-summary-block-gap,var(--pc-resolved-space-stack-gap-spacious,1.25rem)))]",
							"data-slot": "summary-page-example",
							children: [
								/* @__PURE__ */ z(q, {
									title: "Successful",
									subtitle: "Your payment was successful",
									status: "successful",
									theme: "success",
									className: "pbe-[var(--pc-space-bonus-summary-block-gap,var(--pc-bonus-summary-block-gap,var(--pc-resolved-space-stack-gap-spacious,1.25rem)))]",
									subtitleClassName: "mb-0"
								}),
								/* @__PURE__ */ z(we, {}),
								/* @__PURE__ */ z(K, { rows: [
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
				/* @__PURE__ */ z(J, {
					title: "List and Grid Items",
					children: /* @__PURE__ */ B("div", {
						"data-pc-ui": "",
						className: "flex min-w-0 flex-col gap-[var(--pc-resolved-space-stack-gap,0.75rem)]",
						"data-slot": "list-grid-examples",
						children: [
							/* @__PURE__ */ B("div", {
								"data-pc-ui": "",
								className: "flex min-w-0 flex-col gap-[var(--pc-resolved-space-stack-gap,0.75rem)]",
								children: [
									/* @__PURE__ */ z("h4", {
										"data-pc-ui": "",
										"data-slot": "payment-section-preview-heading",
										className: "break-words text-[var(--pc-color-payment-section-heading-foreground,var(--pc-resolved-theme-foreground))] [text-align:var(--pc-text-align-payment-section-heading,start)]",
										style: V,
										children: "Cards"
									}),
									/* @__PURE__ */ z(H, {
										title: "Card",
										meta: X,
										bonusCount: 4,
										selected: !0
									}),
									/* @__PURE__ */ z(H, {
										title: "Swish",
										meta: [{
											id: "limits",
											value: "€50 - €10,000"
										}, {
											id: "fee",
											value: "No Fee"
										}],
										logo: /* @__PURE__ */ z(o, {
											seed: "swish",
											layout: "list",
											alt: ""
										})
									})
								]
							}),
							/* @__PURE__ */ z("h4", {
								"data-pc-ui": "",
								"data-slot": "payment-section-preview-heading",
								className: "break-words text-[var(--pc-color-payment-section-heading-foreground,var(--pc-resolved-theme-foreground))] [text-align:var(--pc-text-align-payment-section-heading,start)]",
								style: {
									...V,
									marginBlockStart: x
								},
								children: "Other payment methods"
							}),
							/* @__PURE__ */ B("div", {
								"data-pc-ui": "",
								className: "grid grid-cols-2 gap-x-[var(--pc-resolved-space-inline-gap-spacious,0.75rem)] gap-y-[var(--pc-resolved-space-stack-gap,0.75rem)]",
								children: [/* @__PURE__ */ z(H, {
									title: "Bank",
									meta: Te,
									bonusCount: 2,
									layout: "grid",
									selected: !0
								}), /* @__PURE__ */ z(H, {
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
				/* @__PURE__ */ z(J, {
					title: "Accordion",
					children: /* @__PURE__ */ z(De, {})
				}),
				/* @__PURE__ */ B(J, {
					title: "Progress Bar",
					children: [/* @__PURE__ */ z(s, {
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
					}), /* @__PURE__ */ z(s, {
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
				/* @__PURE__ */ z(J, {
					title: "Pickers",
					children: /* @__PURE__ */ B("div", {
						"data-pc-ui": "",
						className: e("flex min-w-0 flex-col", te),
						children: [/* @__PURE__ */ z(H, {
							title: "Card",
							meta: X,
							bonusCount: 4,
							panelBorder: !0,
							themeSlot: "payment-type-picker",
							actions: /* @__PURE__ */ z(Z, {
								label: "Change payment type",
								icon: /* @__PURE__ */ z(k, {}),
								size: "sm"
							})
						}), /* @__PURE__ */ z(Q, {})]
					})
				}),
				/* @__PURE__ */ z(J, {
					title: "Notifications",
					children: /* @__PURE__ */ B("div", {
						"data-pc-ui": "",
						className: "grid grid-cols-1 gap-x-[var(--pc-resolved-space-inline-gap,0.5rem)] gap-y-[var(--pc-resolved-space-stack-gap-compact,0.5rem)] @lg:grid-cols-2",
						children: [
							/* @__PURE__ */ z(Y, {
								label: "Info",
								type: "info"
							}),
							/* @__PURE__ */ z(Y, {
								label: "Warning",
								type: "warning"
							}),
							/* @__PURE__ */ z(Y, {
								label: "Positive",
								type: "positive"
							}),
							/* @__PURE__ */ z(Y, {
								label: "Danger",
								type: "negative"
							})
						]
					})
				}),
				/* @__PURE__ */ z(J, {
					title: "Status",
					children: /* @__PURE__ */ B("div", {
						"data-pc-ui": "",
						className: "grid grid-cols-2 gap-x-[var(--pc-resolved-space-inline-gap-spacious,0.75rem)] gap-y-[var(--pc-resolved-space-stack-gap,0.75rem)] @lg:grid-cols-3",
						children: [
							/* @__PURE__ */ z(q, {
								title: "Successful",
								subtitle: "Your payment was successful",
								status: "successful",
								theme: "success"
							}),
							/* @__PURE__ */ z(q, {
								title: "Failed",
								subtitle: "Your payment failed",
								status: "failed",
								theme: "danger"
							}),
							/* @__PURE__ */ z(q, {
								title: "Cancelled",
								subtitle: "Your payment was cancelled",
								status: "failed",
								theme: "danger"
							}),
							/* @__PURE__ */ z(q, {
								title: "Error",
								subtitle: "Your payment hit an error",
								status: "failed",
								theme: "danger"
							}),
							/* @__PURE__ */ z(q, {
								title: "Pending",
								subtitle: "Your payment is pending",
								status: "information",
								theme: "info"
							}),
							/* @__PURE__ */ z(q, {
								title: "Processing",
								subtitle: "Your payment is being processed",
								status: "information",
								theme: "info"
							}),
							/* @__PURE__ */ z(q, {
								title: "Inconsistent",
								subtitle: "Review may be needed",
								status: "information",
								theme: "unknown"
							})
						]
					})
				}),
				/* @__PURE__ */ B(J, {
					title: "Buttons",
					children: [/* @__PURE__ */ B("div", {
						"data-pc-ui": "",
						className: e("grid grid-cols-2", v),
						children: [
							/* @__PURE__ */ z(n, {
								variant: "primary",
								size: "lg",
								fullWidth: !0,
								label: "Deposit"
							}),
							/* @__PURE__ */ z(n, {
								variant: "secondary",
								size: "lg",
								fullWidth: !0,
								label: "Back"
							}),
							/* @__PURE__ */ z(n, {
								variant: "primary",
								size: "lg",
								fullWidth: !0,
								loading: !0,
								label: "Processing"
							}),
							/* @__PURE__ */ z(n, {
								variant: "primary",
								size: "lg",
								fullWidth: !0,
								disabled: !0,
								label: "Disabled"
							}),
							/* @__PURE__ */ z(n, {
								variant: "danger",
								size: "lg",
								fullWidth: !0,
								label: "Delete"
							})
						]
					}), /* @__PURE__ */ z(ne, {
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
				/* @__PURE__ */ z(J, {
					title: "Credit Card",
					children: /* @__PURE__ */ z(C, {
						fields: Oe,
						colourMode: c,
						uiTheme: r,
						embedded: !0
					})
				}),
				/* @__PURE__ */ z(J, {
					title: "Payment Form",
					children: /* @__PURE__ */ B("div", {
						"data-pc-ui": "",
						className: "flex min-w-0 flex-col gap-[var(--pc-resolved-space-stack-gap,0.75rem)]",
						"data-slot": "payment-form-examples",
						children: [/* @__PURE__ */ B("div", {
							"data-pc-ui": "",
							className: "flex min-w-0 flex-col [container-type:inline-size]",
							children: [/* @__PURE__ */ z(W, {
								amount: "€497.89",
								suggestions: [
									"€497.89",
									"€698.35",
									"€722.93"
								],
								activeSuggestion: "€497.89",
								attachedSummary: !0
							}), /* @__PURE__ */ z("div", {
								"data-pc-ui": "",
								className: "w-full",
								"data-slot": "quick-payment-summary-surface",
								children: /* @__PURE__ */ z(K, {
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
						}), /* @__PURE__ */ z(C, {
							fields: ke,
							colourMode: c,
							uiCardBrand: !1,
							uiTheme: r,
							embedded: !0
						})]
					})
				})
			]
		})
	});
}
export { W as CashierAmountPanel, H as CashierListGridItemPanel, K as CashierPaymentSummaryPanel, q as CashierStatusHeader, $ as CashierThemePreview, $ as default, E as CashierUserBalanceChip };
