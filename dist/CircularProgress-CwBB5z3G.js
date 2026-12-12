/* CASHIER_CORE_CRYPTO_SELECT=0 */
import { X as e, Y as t, dt as n, it as r, lt as i, o as a } from "./previewScope-rHyWauPo.js";
import { Ai as o, br as s, gr as c, ir as l, ji as u, mr as d, qn as f, yr as p } from "./icons-CUFfY5ub.js";
import { a as m } from "./uiTheme-BN3EqKxM.js";
import "./Input-CCPTsA6Q.js";
import "./uiTheme-z3nAXSef.js";
import { Suspense as h, lazy as g, useId as _ } from "react";
import { jsx as v, jsxs as y } from "react/jsx-runtime";
// ../ui-foundation/src/lib/itemRecipes.ts
var b = "[background:var(--pc-resolved-item-background)] text-[var(--pc-resolved-item-text)] border-[var(--pc-resolved-item-border)] rounded-[var(--pc-resolved-item-radius)]", x = "hover:[background:var(--pc-resolved-item-background-hover)] hover:text-[var(--pc-resolved-item-text-hover)] active:[background:var(--pc-resolved-item-background-active)] active:text-[var(--pc-resolved-item-text-active)]", S = "group-hover:[background:var(--pc-resolved-item-background-hover)] group-hover:text-[var(--pc-resolved-item-text-hover)] group-active:[background:var(--pc-resolved-item-background-active)] group-active:text-[var(--pc-resolved-item-text-active)]", C = "text-[var(--pc-resolved-item-title)] group-hover:text-[var(--pc-resolved-item-text-hover)] group-active:text-[var(--pc-resolved-item-text-active)]", w = "text-[var(--pc-resolved-item-description)] group-hover:text-[var(--pc-resolved-item-text-hover)] group-active:text-[var(--pc-resolved-item-text-active)]", T = "outline-2 [outline-style:solid] -outline-offset-2 outline-[var(--pc-resolved-item-border-selected)]", E = (e) => function({ className: t }) {
	return /* @__PURE__ */ v(e, {
		"data-pc-ui": "",
		size: 20,
		"aria-hidden": "true",
		focusable: "false",
		className: t
	});
}, D = E(p), O = E(s), k = E(d), A = E(l), j = E(f), M = E(c);
// ../cashier-ui/src/AwardCollectionView.tsx
function N({ children: r, phase: s, appearance: c, variant: l, size: u, layout: d, alignment: f, preview: p, rootAttributes: m, embedded: h = !1, as: g = "div" }) {
	let b = _(), x = {
		...m,
		"data-pc-awards": !0
	};
	if (s === "preview" && p) {
		let e = g, t = p.awards.map((e) => e.text), n = typeof Intl.ListFormat == "function" && typeof Intl.ListFormat.prototype.formatToParts == "function" ? new Intl.ListFormat(p.awards[0]?.localisation.locale, {
			style: "long",
			type: "conjunction"
		}).formatToParts(t).flatMap((e, t, n) => {
			if (e.type !== "element") return [];
			let r = t + 1 < n.length ? n[t + 1] : void 0;
			return [r?.type === "literal" ? r.value : void 0];
		}) : t.map((e, n) => n < t.length - 1 ? ", " : void 0);
		return /* @__PURE__ */ v(e, {
			...x,
			children: /* @__PURE__ */ v(a, {
				colourContext: "secondary-tinted",
				size: "md",
				icon: /* @__PURE__ */ v(A, {}),
				title: /* @__PURE__ */ v("span", {
					"data-pc-ui": "",
					id: b,
					children: p.label
				}),
				titleText: p.label,
				body: /* @__PURE__ */ v("ul", {
					"data-pc-ui": "",
					"data-pc-purchase-awards": !0,
					role: "list",
					"aria-labelledby": b,
					children: p.awards.map((e, t) => /* @__PURE__ */ y("li", {
						"data-pc-ui": "",
						className: "inline",
						children: [/* @__PURE__ */ v("bdi", {
							"data-pc-ui": "",
							"data-pc-award": e.id,
							"data-pc-award-source": "bonus",
							"data-pc-bonus-code": e.bonusCode,
							lang: e.localisation.locale,
							dir: e.localisation.direction,
							children: e.text
						}), n[t] && /* @__PURE__ */ v("span", {
							"data-pc-ui": "",
							"aria-hidden": "true",
							children: n[t]
						})]
					}, e.key))
				})
			})
		});
	}
	let S = !h && s === "result" && c === void 0 && l === void 0 && u === void 0, C = f ?? (s === "result" ? "centre" : "start"), w = n({
		appearance: c,
		variant: l,
		size: u,
		layout: d ?? (s === "result" ? "stack" : "row"),
		alignment: C
	});
	return /* @__PURE__ */ v(t, {
		...x,
		as: g,
		style: S ? { borderRadius: "var(--pc-radius-bonus-summary,var(--pc-bonus-summary-radius,var(--pc-radius-payment-summary,var(--pc-radius-panel,var(--pc-radius-lg)))))" } : void 0,
		className: o(m?.className, h && "rounded-none border-x-0", S && [
			"mx-auto w-[var(--pc-size-bonus-summary-width,var(--pc-bonus-summary-width,fit-content))] max-w-[var(--pc-size-bonus-summary-max-width,var(--pc-bonus-summary-max-width,100%))]",
			"rounded-[var(--pc-radius-bonus-summary,var(--pc-bonus-summary-radius,var(--pc-radius-payment-summary,var(--pc-radius-panel,var(--pc-radius-lg)))))]",
			"border-[length:var(--pc-size-bonus-summary-border-width,var(--pc-bonus-summary-border-width,1px))] border-[var(--pc-color-bonus-summary-border,var(--pc-bonus-summary-border-colour,var(--pc-resolved-theme-foreground)))]",
			"[background:var(--pc-color-bonus-summary-background,var(--pc-bonus-summary-surface-colour,var(--pc-resolved-theme-surface)))]",
			"px-[var(--pc-space-bonus-summary-padding-x,var(--pc-bonus-summary-padding-x,1rem))] py-[var(--pc-space-bonus-summary-padding-y,var(--pc-bonus-summary-padding-y,0.625rem))]",
			"text-[length:var(--pc-font-size-bonus-summary-mobile,var(--pc-bonus-summary-mobile-font-size,1rem))] @sm:text-[length:var(--pc-font-size-bonus-summary,var(--pc-bonus-summary-font-size,1.125rem))] text-[var(--pc-color-bonus-summary-foreground,var(--pc-bonus-summary-colour,var(--pc-resolved-theme-foreground)))]"
		], C === "centre" && "text-center", C === "start" && "text-start", C === "end" && "text-end"),
		dataTheme: S ? "secondary-tinted" : void 0,
		variant: w.variant,
		inheritTheme: h && l === void 0,
		size: w.size,
		appearance: w.appearance,
		chrome: !S && w.chrome && (!h || c !== void 0),
		spacing: S || h ? "flush" : "default",
		children: /* @__PURE__ */ v(e, { children: /* @__PURE__ */ v(i, {
			layout: w.layout,
			alignment: w.alignment,
			attributes: { "data-pc-purchase-awards": !0 },
			children: r
		}) })
	});
}
// ../cashier-ui/src/cashierSpacing.ts
var P = "px-[var(--pc-resolved-space-inset-compact,0.5rem)] @sm:px-[var(--pc-resolved-space-inset,1rem)]", F = "px-[var(--pc-resolved-space-inset,1rem)]", I = {
	prompt: "px-[var(--pc-internal-amount-panel-inset)] [--pc-internal-amount-panel-inset:var(--pc-space-panel-padding,var(--pc-resolved-space-inset,1rem))]",
	legacy: "px-[var(--pc-internal-amount-panel-inset)] [--pc-internal-amount-panel-inset:var(--pc-space-panel-padding,var(--pc-resolved-space-inset-spacious,1.5rem))]"
}, L = "pbe-[var(--pc-resolved-space-inset-spacious,1.5rem)]", R = "gap-[var(--pc-resolved-space-stack-gap,1rem)]", z = "gap-[var(--pc-resolved-space-inline-gap-spacious,1rem)]", B = {
	paddingBlockStart: "var(--pc-space-payment-section-heading-before, var(--pc-resolved-space-inset-compact, 0.5rem))",
	paddingBlockEnd: "var(--pc-space-payment-section-heading-after, var(--pc-resolved-space-inset-compact, 0.5rem))",
	paddingInlineStart: "var(--pc-space-payment-section-heading-inset, var(--pc-resolved-space-inset-compact, 0.5rem))",
	paddingInlineEnd: "var(--pc-resolved-space-inset, 1rem)"
}, V = "var(--pc-space-payment-section-gap, var(--pc-resolved-space-stack-gap-spacious, 1.5rem))", H = "@container min-w-0 w-full text-center text-[var(--pc-resolved-theme-foreground)] group-data-[stuck=true]:py-[var(--pc-resolved-space-inset-compact,0.5rem)]", U = "[--pc-internal-cashier-header-main-size:clamp(1.125rem,calc(1rem+1.15cqi),1.625rem)] [--pc-resolved-heading-main-size:var(--pc-internal-cashier-header-main-size)] group-data-[stuck=true]:[--pc-resolved-heading-main-size:calc(var(--pc-internal-cashier-header-main-size)-0.125rem)]", W = "flex items-center gap-[var(--pc-resolved-space-inline-gap,1rem)]", G = "min-w-0 [overflow-wrap:anywhere]", K = "mbe-[var(--pc-resolved-space-stack-gap-compact,0.5rem)] min-w-0 [overflow-wrap:anywhere]", q = "flex flex-col gap-1", J = "flex items-center justify-center", Y = {
	stacked: {
		container: "text-center",
		layout: "flex-col",
		titleWrapper: ""
	},
	row: {
		container: "text-left",
		layout: "flex-row flex-wrap",
		titleWrapper: "min-w-0 items-start"
	}
}, X = {
	default: { container: "py-[calc((var(--pc-resolved-space-inset-compact,0.5rem)+var(--pc-resolved-space-inset,1rem))/2)] @xl:py-[var(--pc-resolved-space-inset,1rem)]" },
	details: {
		container: u("text-left py-[var(--pc-resolved-space-inset-compact,0.5rem)] group-data-[stuck=true]:py-[calc(var(--pc-resolved-space-inset-compact,0.5rem)/2)]", P),
		layout: "flex-row flex-wrap items-center w-full group-data-[stuck=true]:items-center",
		titleWrapper: "items-start min-w-0 w-full gap-0 group-data-[stuck=true]:flex-row group-data-[stuck=true]:items-center group-data-[stuck=true]:gap-1 group-data-[stuck=true]:flex-wrap",
		title: "w-full group-data-[stuck=true]:w-auto group-data-[stuck=true]:flex-1 group-data-[stuck=true]:min-w-[10ch]",
		leading: "flex-shrink-0",
		titleMeta: "group-data-[stuck=true]:shrink-0 group-data-[stuck=true]:max-w-full"
	}
}, ee = {
	stacked: {
		container: "group-data-[stuck=true]:text-center",
		layout: "group-data-[stuck=true]:flex-col",
		titleWrapper: ""
	},
	row: {
		container: "group-data-[stuck=true]:text-left",
		layout: "group-data-[stuck=true]:flex-row",
		titleWrapper: "group-data-[stuck=true]:items-start"
	}
};
function te({ title: e, titleAs: t = "h2", titleTypography: n = "main", subtitle: i, renderTitleBlock: a = (e) => e, subtitleAs: o, leading: s, trailing: c, titleMeta: l, variant: d = "default", layout: f = "stacked", stuckLayout: p, className: m, layoutClassName: h, titleWrapperClassName: g, titleClassName: _, subtitleClassName: b, leadingClassName: x, trailingClassName: S, titleMetaClassName: C }) {
	let w = !!(e || i || l);
	if (!(s || c || w)) return null;
	let T = Y[f], E = p ? ee[p] : null, D = X[d], O = o ? o === "p" : typeof i == "string" || typeof i == "number", k = u("pc-geometry", H, T.container, D.container, E?.container, m), A = u(W, T.layout, D.layout, E?.layout, h), j = u(q, T.titleWrapper, D.titleWrapper, E?.titleWrapper, g), M = u(G, D.title, _), N = u(J, D.leading, x), P = u("min-w-0 max-w-full", D.trailing, S), F = u(K, D.subtitle, b), I = u(D.titleMeta, C), L = w ? /* @__PURE__ */ y("div", {
		"data-pc-ui": "",
		className: j,
		children: [
			e && (n === "section" ? /* @__PURE__ */ v(r, {
				as: t,
				"data-pc-ui": "",
				"data-pc-heading-source": "cashier-header",
				className: M,
				children: e
			}) : /* @__PURE__ */ v(t, {
				"data-pc-ui": "",
				"data-pc-heading": "main",
				"data-pc-heading-source": "cashier-header",
				className: u(U, M),
				children: e
			})),
			l ? I ? /* @__PURE__ */ v("div", {
				"data-pc-ui": "",
				className: I,
				children: l
			}) : l : null,
			i ? v(O ? "p" : "div", {
				"data-pc-ui": "",
				"data-pc-heading": "description",
				"data-pc-heading-source": "cashier-subtitle",
				className: F,
				children: i
			}) : null
		]
	}) : null;
	return /* @__PURE__ */ v("div", {
		"data-pc-ui": "",
		className: k,
		children: /* @__PURE__ */ y("div", {
			"data-pc-ui": "",
			className: A,
			children: [
				s && /* @__PURE__ */ v("div", {
					"data-pc-ui": "",
					className: N,
					children: s
				}),
				a(L),
				c && /* @__PURE__ */ v("div", {
					"data-pc-ui": "",
					className: P,
					children: c
				})
			]
		})
	});
}
// ../ui-foundation/src/lib/recipeVariants.ts
function ne(e, t) {
	return (n = {}) => u(e, Object.keys(t.variants).map((e) => {
		let r = n[e] ?? t.defaultVariants?.[e];
		return r == null ? void 0 : t.variants[e][String(r)];
	}), n.className);
}
// ../ui/src/lib/CashierLivePreview.tsx
var re = g(() => import("./CashierLivePreviewRenderer-ofYVvUOh.js"));
function ie(e) {
	return /* @__PURE__ */ v(h, {
		fallback: /* @__PURE__ */ v("div", {
			"data-pc-ui": "",
			role: "status",
			"aria-busy": "true",
			"data-slot": "cashier-preview-loading",
			className: "min-h-24 rounded-[var(--pc-radius-lg)] bg-[var(--pc-resolved-theme-surface)] p-4 text-sm text-[var(--pc-color-foreground-muted)]",
			children: "Preparing interactive preview…"
		}),
		children: /* @__PURE__ */ v(re, {
			fields: e.fields,
			notifications: e.notifications,
			notificationsContainerClassName: e.notificationsContainerClassName,
			logo: e.logo,
			uiCardBrand: e.uiCardBrand,
			uiTheme: e.uiTheme,
			colourMode: e.colourMode,
			brandlessCardShellTheme: e.brandlessCardShellTheme,
			emptyFieldsMessage: e.emptyFieldsMessage,
			embedded: e.embedded
		})
	});
}
// ../ui/src/lib/CircularProgress.tsx
var Z = 44, ae = "0 0 44 44", Q = 4, oe = "var(--pc-color-circular-progress-track,var(--pc-color-progress-track,var(--pc-color-depth-2)))", se = "var(--pc-color-circular-progress-indicator,var(--pc-color-progress-fill,var(--pc-color-primary,var(--pc-resolved-theme-action-background))))", $ = (e, t, n) => Math.min(Math.max(e, t), n);
function ce({ value: e, max: t = 100, strokeWidth: n = Q, className: r, contentClassName: i, trackColor: a = oe, indicatorColor: s = se, ariaLabel: c, children: l }) {
	let u = Number.isFinite(t) && t > 0 ? t : 100, d = Number.isFinite(e) ? $(e, 0, u) : 0, f = Number.isFinite(n) ? $(n, 1.5, 10) : Q, p = (Z - f) / 2, h = 2 * Math.PI * p, g = h * (1 - d / u);
	return /* @__PURE__ */ y("div", {
		"data-pc-ui": "",
		"data-slot": "circular-progress",
		role: c ? "progressbar" : void 0,
		"aria-label": c,
		"aria-hidden": c ? void 0 : "true",
		"aria-valuemin": c ? 0 : void 0,
		"aria-valuemax": c ? u : void 0,
		"aria-valuenow": c ? Math.round(d) : void 0,
		className: o(m("circularProgress"), "relative block h-full w-full", r),
		children: [/* @__PURE__ */ y("svg", {
			"data-pc-ui": "",
			viewBox: ae,
			className: "block h-full w-full -rotate-90 overflow-visible",
			children: [/* @__PURE__ */ v("circle", {
				"data-pc-ui": "",
				cx: Z / 2,
				cy: Z / 2,
				r: p,
				fill: "none",
				style: { stroke: a },
				strokeWidth: f
			}), /* @__PURE__ */ v("circle", {
				"data-pc-ui": "",
				cx: Z / 2,
				cy: Z / 2,
				r: p,
				fill: "none",
				style: { stroke: s },
				strokeWidth: f,
				strokeLinecap: "round",
				strokeDasharray: h,
				strokeDashoffset: g,
				className: o("transition-[stroke-dashoffset] duration-[var(--pc-motion-duration-content,160ms)]", "motion-reduce:transition-none", "ease-[var(--pc-motion-ease-reveal)]", "will-change-[stroke-dashoffset]")
			})]
		}), l && /* @__PURE__ */ v("div", {
			"data-pc-ui": "",
			"data-slot": "circular-progress-content",
			className: o("absolute inset-[18%] flex items-center justify-center", i),
			children: l
		})]
	});
}
export { T as C, x as S, C as T, A as _, z as a, w as b, F as c, B as d, V as f, k as g, O as h, te as i, P as l, D as m, ie as n, I as o, N as p, ne as r, L as s, ce as t, R as u, j as v, b as w, S as x, M as y };
