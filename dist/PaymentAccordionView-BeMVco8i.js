/* CASHIER_CORE_CRYPTO_SELECT=0 */
import { B as e, L as t, et as n } from "./Select-CBMyQb8H.js";
import { C as r, S as i, o as a, w as o, x as s } from "./CircularProgress-CwBB5z3G.js";
import { At as c, Ct as l, Dt as u, Et as d, Mt as f, Ot as p, Pt as m, St as h, Tt as g, Y as _, _ as v, kt as y, mt as b, v as x, wt as S, xt as ee } from "./previewScope-rHyWauPo.js";
import { Ai as C, Gn as w, S as te, _r as T, a as E, i as ne, ji as re, nr as D } from "./icons-CUFfY5ub.js";
import { c as ie } from "./uiTheme-BN3EqKxM.js";
import { Children as ae, Fragment as oe, useCallback as se, useId as ce, useRef as O } from "react";
import { Fragment as k, jsx as A, jsxs as j } from "react/jsx-runtime";
// ../ui-foundation/src/lib/icons/PresentIcon.tsx
function M({ className: e, strokeWidth: t = w }) {
	return /* @__PURE__ */ A(D, {
		"data-pc-ui": "",
		size: 20,
		"aria-hidden": "true",
		focusable: "false",
		className: e,
		strokeWidth: t,
		"data-testid": "present-icon"
	});
}
// ../ui-foundation/src/lib/icons/SwitchArrowsIcon.tsx
function N({ className: e, strokeWidth: t = w }) {
	return /* @__PURE__ */ A(T, {
		"data-pc-ui": "",
		size: 24,
		"aria-hidden": "true",
		focusable: "false",
		className: e,
		strokeWidth: t
	});
}
// ../cashier-ui/src/PaymentMethodView.tsx
var P = [
	"payment-list-item",
	"payment-list-item-main",
	"payment-list-item-main-trigger",
	"payment-list-item-title",
	"payment-list-item-description",
	"payment-list-item-actions",
	"payment-list-item-full-row-meta",
	"payment-list-item-section"
];
function le({ children: e, placement: t = "item", isGrid: n = !1, id: r, dataSlot: i = "payment-list-item-actions", domClassName: a, onClick: o, onKeyDown: s }) {
	let c = ae.toArray(e).filter(Boolean);
	return c.length === 0 ? null : /* @__PURE__ */ A(S, {
		id: r,
		"data-slot": i,
		className: C(a, "relative z-[2] flex items-center justify-end gap-1", n ? "absolute end-2 top-2" : (() => {
			switch (t) {
				case "content-start": return "ms-auto self-start translate-y-px";
				case "section": return "shrink-0 self-center";
				default: return "ms-auto self-center";
			}
		})()),
		onClick: o,
		onKeyDown: s,
		children: c
	});
}
function ue({ isGrid: e = !1, compact: t, variant: n = "neutral", appearance: a = "solid", shape: p = "default", titleContent: m, hasNameSlot: _, descriptionContent: v, hasDescriptionSlot: b = !1, descriptionPresentation: x = "description", meta: S, metaPlacement: w = "content", isSelected: T = !1, showSelectedIndicator: E = !0, bonusLabel: ne = null, badges: re, interactive: D = !0, includeDataTheme: ae = !0, hoverMode: O = "self", themeSlot: M, isDisabled: N = !1, isUnavailable: P = !1, density: ue = "default", embedded: F = !1, embeddedSurfacePosition: de = "middle", actions: fe, actionsAlignment: pe = "item", interactiveSurface: me = "item", section: I, actionStopsPropagation: L = !0, ariaLabel: he, ariaExpanded: R, ariaControls: ge, className: _e, animationClassName: ve, animationStyle: ye, limitMeta: be, hasVisibleLimitMeta: xe = !1, logoNode: z, infoAction: Se, hasInfoAction: Ce = !1, onSelect: we, hooks: B = {}, renderPrimaryContent: V }) {
	let H = D && !N, Te = !!t, Ee = ue === "compact", De = p === "rounded", Oe = n === "unknown" ? "unknown" : te(n), ke = ae && !F, Ae = ce(), U = ne, je = [...re ?? [], ...e && U ? [{
		id: "bonus",
		label: U
	}] : []], Me = M === "payment-types-accordion-header", W = ie({
		scope: Me ? "accordion-header" : M ?? "list-item",
		selected: T,
		disabled: N || P,
		appearance: a,
		embedded: F
	}), Ne = C("w-full line-clamp-none break-words", "text-[var(--pc-resolved-item-title)]", !N && !P && "text-[var(--pc-resolved-item-title)] group-hover:text-[var(--pc-resolved-item-text-hover)] group-active:text-[var(--pc-resolved-item-text-active)]", e ? "justify-center text-center" : "text-start"), Pe = e ? "text-center" : "text-start", Fe = C("relative min-w-0", e ? "flex-none items-center w-full" : "items-start flex-1"), Ie = !(!S || w !== "full-row" || e), G = !!I?.content && !e, Le = M === "bonus-picker", Re = (Le || M === "payment-type-picker") && !G && !e && !F, ze = G && me === "main", K = G && me === "content", q = K && I?.headerLayout !== "list-row", J = H && !ze && !K, Y = H && ze, X = H && K, Z = Le && X, Q;
	O === "group" && !N && !P ? Q = s : O === "self" && (Q = i);
	let Be = Z && Q ? s : Q, Ve = r, He = C("pc-ui__panel relative isolate min-w-0 overflow-hidden", "font-[family-name:var(--pc-font-panel-family,inherit)] text-[length:var(--pc-font-panel-size,0.875rem)] leading-[var(--pc-font-panel-line-height,1.25rem)] tracking-[var(--pc-font-panel-letter-spacing,normal)] font-[number:var(--pc-font-panel-weight,400)]", o, G && "flex-col gap-0 p-0", !G && e && "aspect-square flex-col flex-nowrap items-center justify-around", !G && !e && "flex-row items-center", Re && "px-[var(--pc-space-panel-padding,var(--pc-payment-list-item-inline-padding))]", a === "ghost" && "border-transparent", F && "border-0 rounded-none px-0", F && !G && !e && (Te || Ee ? "gap-x-2" : "gap-x-3"), F && !G && de === "first" && "pt-0", F && !G && de === "last" && "pb-0", F && !G && de === "only" && "py-0", !F && Me && "border-0", !F && De && "rounded-[var(--pc-radius-payment-picker,var(--pc-radius-full))]", J && "group cursor-pointer", !H && (N || O !== "group") && "cursor-default", (J || O === "group") && Q, Ie && "flex-wrap", e ? null : Te ? "[--pc-internal-payment-list-item-logo-reservation:1.375rem] @md:[--pc-internal-payment-list-item-logo-reservation:1.5rem]" : De ? "[--pc-internal-payment-list-item-logo-reservation:1rem] @sm:[--pc-internal-payment-list-item-logo-reservation:1.75rem] @lg:[--pc-internal-payment-list-item-logo-reservation:1.875rem] @xl:[--pc-internal-payment-list-item-logo-reservation:2.875rem]" : "[--pc-internal-payment-list-item-logo-reservation:1.25rem] @sm:[--pc-internal-payment-list-item-logo-reservation:2rem]", "[--pc-payment-list-item-inline-padding:var(--pc-resolved-space-inset,1rem)]", "[--pc-internal-payment-list-item-inline-gap:var(--pc-resolved-space-inline-gap,1rem)]", !e && "[--pc-payment-list-item-content-inset:calc(var(--pc-payment-list-item-inline-padding)+var(--pc-internal-payment-list-item-inline-gap)+var(--pc-internal-payment-list-item-logo-reservation))]", K && "[--pc-payment-list-item-panel-action-inset:calc(var(--pc-resolved-space-inset-compact,0.5rem)+var(--pc-payment-list-item-inline-padding))]", ve, _e), Ue = C("relative flex w-full min-w-0 gap-[var(--pc-internal-payment-list-item-inline-gap)]", K ? q && "p-[var(--pc-resolved-space-inset-compact,0.5rem)]" : "items-center px-[var(--pc-payment-list-item-inline-padding)] py-[var(--pc-resolved-space-inset,1rem)]", (Y || Z) && "group cursor-pointer", Z && q && "group/bonus-picker", Y && Q), We = C("relative flex w-full min-w-0 items-center gap-[var(--pc-internal-payment-list-item-inline-gap)] px-[var(--pc-payment-list-item-inline-padding)]", q ? "py-[var(--pc-resolved-space-inset-compact,0.5rem)]" : "py-[var(--pc-resolved-space-inset,1rem)]", q && "rounded-[var(--pc-resolved-item-radius)]", Z && q && "after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] group-hover/bonus-picker:after:border group-hover/bonus-picker:after:border-[color:var(--pc-resolved-item-border)]", q && De && "rounded-[var(--pc-radius-payment-picker,var(--pc-radius-full))]", X && "cursor-pointer", X && !Z && "group", Z && "transition-colors", X && Be), Ge = !!(b || xe || S), Ke = je.length > 0 ? /* @__PURE__ */ A("div", {
		"data-pc-ui": "",
		className: C("flex flex-wrap gap-1", e ? "justify-center text-center" : "justify-start text-start", e && Ge && "-mt-0.5"),
		children: je.map((e) => e.content ? /* @__PURE__ */ A(oe, { children: e.content }, e.id) : /* @__PURE__ */ A(f, {
			variant: "outline",
			"data-theme": te(e.variant ?? "success"),
			className: C("h-auto rounded-[var(--pc-radius-full)] border-transparent bg-[var(--pc-resolved-theme-surface)] px-2.5 py-1 text-xs font-medium leading-tight", e.variant === "neutral" ? "text-[var(--pc-color-foreground-muted)]" : "text-[var(--pc-resolved-theme-foreground)]", e.id !== "bonus" && "italic"),
			children: e.label
		}, e.id))
	}) : null, qe = !!(b || be || w === "content" && S || Ke), Je = x === "lone-body" && b && !_ && !(xe || U !== null && !e) && !(w === "content" && S) && !Ke, Ye = "text-xs @sm:text-sm @md:leading-tight";
	x === "list-label" ? Ye = "text-sm font-medium leading-snug" : Je && (Ye = "text-sm @sm:text-base @md:leading-tight");
	let Xe = null;
	qe ? Xe = /* @__PURE__ */ j(g, {
		className: Fe,
		children: [
			_ && /* @__PURE__ */ A(c, {
				render: /* @__PURE__ */ A("h3", { "data-pc-ui": "" }),
				style: W,
				id: Ae,
				className: C(B["payment-list-item-title"]?.className, Ne),
				children: m
			}),
			b && /* @__PURE__ */ A(d, {
				render: /* @__PURE__ */ A("p", { "data-pc-ui": "" }),
				style: W,
				className: C(B["payment-list-item-description"]?.className, Ye, "text-[var(--pc-resolved-item-description)]", Pe),
				children: v
			}),
			be,
			w === "content" && S,
			Ke
		]
	}) : _ && (Xe = /* @__PURE__ */ A(c, {
		render: /* @__PURE__ */ A("h3", { "data-pc-ui": "" }),
		style: W,
		id: Ae,
		className: C(B["payment-list-item-title"]?.className, Ne),
		children: m
	}));
	let Ze = fe, Qe = se((e) => {
		L && e.target instanceof Element && e.target.closest("button, a[href], [role=\"button\"]") && e.stopPropagation();
	}, [L]), $e = se((e) => {
		L && e.stopPropagation();
	}, [L]), et = /* @__PURE__ */ j(le, {
		id: B["payment-list-item-actions"]?.id,
		domClassName: B["payment-list-item-actions"]?.className,
		isGrid: e,
		placement: pe,
		onClick: Qe,
		onKeyDown: $e,
		children: [Se, Ze]
	}), tt = Ie ? /* @__PURE__ */ A("div", {
		"data-pc-ui": "",
		"data-slot": "payment-list-item-full-row-meta",
		className: C(B["payment-list-item-full-row-meta"]?.className, "relative z-[1] basis-full min-w-0"),
		children: S
	}) : null, nt = G ? /* @__PURE__ */ A(u, {
		style: W,
		"data-slot": "payment-list-item-section",
		onClick: (e) => {
			e.stopPropagation();
		},
		onKeyDown: (e) => {
			e.stopPropagation();
		},
		className: C(B["payment-list-item-section"]?.className, "relative z-[1] basis-full min-w-0", (I?.width ?? "content-aligned") === "full" ? ["w-full", q ? ["pl-[var(--pc-payment-list-item-panel-action-inset)]", "pr-[var(--pc-payment-list-item-panel-action-inset)]"] : "px-[var(--pc-payment-list-item-inline-padding)]"] : ["ms-[var(--pc-payment-list-item-content-inset)]", "w-[calc(100%-var(--pc-payment-list-item-content-inset))]"], I?.border && ["border-t border-[var(--pc-resolved-item-divider)]", "py-[var(--pc-resolved-space-inset,1rem)]"]),
		children: I?.content
	}) : null, rt = (e) => e ? /* @__PURE__ */ A(ee, {
		label: he,
		labelledBy: Ae,
		expanded: R,
		controls: ge,
		onSelect: we
	}) : null, it = (e) => e ? (e) => {
		h(e, () => {
			Le && R !== void 0 && e.currentTarget.querySelector("[data-item-activation]")?.focus({ preventScroll: !0 }), we();
		});
	} : void 0, at = /* @__PURE__ */ j(k, { children: [z && (N || P ? /* @__PURE__ */ A("div", {
		"data-pc-ui": "",
		className: e ? "contents *:grayscale *:opacity-45" : "inline-flex shrink-0 grayscale opacity-45",
		children: z
	}) : z), Xe] }), ot = V?.(at) ?? at, st = /* @__PURE__ */ j(k, { children: [
		ot,
		et,
		tt
	] }), $ = B["payment-list-item"] ?? {}, ct = B["payment-list-item-main"] ?? {}, lt = B["payment-list-item-main-trigger"] ?? {};
	return /* @__PURE__ */ j(l, {
		size: Te || Ee ? "xs" : "sm",
		variant: a === "outline" ? "outline" : "default",
		...$,
		"data-selected": T ? "true" : void 0,
		id: B["payment-list-item"]?.id,
		"data-pc-slot": $["data-pc-slot"],
		"data-pc-slug": $["data-pc-slug"],
		"data-pc-interactive": J ? "true" : void 0,
		"data-pc-expanded": J ? R : void 0,
		onClick: it(J),
		"aria-disabled": N || void 0,
		"data-theme": ke ? Oe : void 0,
		"data-pc-appearance": a,
		style: {
			...W,
			...ye ?? $.style
		},
		className: C($.className, He, e && "relative", "outline-[var(--pc-resolved-item-border-selected)] -outline-offset-2", T && E && [
			"[outline-style:solid]",
			Ve,
			"-outline-offset-2"
		].join(" ")),
		children: [
			rt(J),
			G ? /* @__PURE__ */ j(y, {
				"data-slot": "payment-list-item-main",
				"data-pc-slot": ct["data-pc-slot"],
				"data-pc-slug": ct["data-pc-slug"],
				"data-pc-interactive": Y ? "true" : void 0,
				"data-pc-expanded": Y ? R : void 0,
				onClick: it(Y || Z),
				className: C(ct.className, Ue),
				children: [rt(Y), K ? /* @__PURE__ */ j("div", {
					"data-pc-ui": "",
					"data-slot": "payment-list-item-main-trigger",
					"data-pc-slot": lt["data-pc-slot"],
					"data-pc-slug": lt["data-pc-slug"],
					"data-pc-interactive": X ? "true" : void 0,
					"data-pc-expanded": X ? R : void 0,
					onClick: it(X && !Z),
					className: C(lt.className, We),
					children: [rt(X), st]
				}) : st]
			}) : st,
			nt
		]
	});
}
// ../cashier-ui/src/CashierDrawerView.tsx
var F = "bottom";
function de({ isOpen: e, onClose: t, side: n = F, title: r, children: i, portalContainer: a, closeButtonLabel: o, overlayClassName: s, contentClassName: c, variant: l, contentRef: u }) {
	return /* @__PURE__ */ A(x, {
		isOpen: e,
		onClose: t,
		side: n,
		title: r,
		closeButtonLabel: o,
		portalContainer: a,
		overlayClassName: s,
		contentClassName: c,
		showSwipeHandle: !0,
		variant: l,
		contentRef: u,
		children: i
	});
}
// ../cashier-ui/src/entranceAnimation.ts
var fe = "pc-enter-rise", pe = "pc-enter-rise-item", me = "pc-enter-panel", I = "pc-enter-sweep", L = "pc-enter-sweep-item", he = 70, R = 45, ge = 100, _e = 360, ve = 3, ye = 36, be = 12, xe = 80, z = (e) => Number.isFinite(e) ? Math.max(0, e) : 0, Se = (e, t) => t <= 1 ? 0 : e / (t - 1), Ce = (e, t) => {
	switch (t) {
		case "linear": return e;
		case "ease-out": return 1 - (1 - e) ** 1.35;
		default: return e;
	}
}, we = ({ index: e, total: t, direction: n = "forward", baseDelayMs: r = he, staggerMs: i = R, maxAdditionalDelayMs: a, distribution: o = "step" }) => {
	let s = Math.trunc(z(e)), c = Math.max(s + 1, Math.trunc(z(t ?? s + 1))), l = n === "reverse" ? Math.max(0, c - s - 1) : s, u = (() => {
		if (a !== void 0) {
			let e = Ce(Se(l, c), o);
			return Math.round(r + e * a);
		}
		return Math.round(r + l * i);
	})();
	return { animationDelay: `${String(u)}ms` };
}, B = (e, t, n = "forward", { baseDelayMs: r = ge, maxAdditionalDelayMs: i = _e, distribution: a = "linear", staggerMode: o = "distributed" } = {}) => {
	if (o === "distributed") return we({
		index: e,
		total: t,
		direction: n,
		baseDelayMs: r,
		maxAdditionalDelayMs: i,
		distribution: a
	});
	let s = Math.trunc(z(e)), c = Math.max(s + 1, Math.trunc(z(t))), l = n === "reverse" ? Math.max(0, c - s - 1) : s, u = Math.min(c, ve), d = Math.max(0, (u - 1) * ye), f = Math.min(z(i), d), p = u > 1 ? f / (u - 1) : 0, m = (() => {
		if (l < u) return Math.round(r + l * p);
		let e = Math.max(z(i) - f, 0);
		if (e <= 0 || c - u <= 0) return Math.round(r + f);
		let t = Math.min(be, e);
		return Math.round(r + f + t);
	})();
	return { animationDelay: `${String(m)}ms` };
}, V = ({ baseDelayMs: e = ge } = {}) => ({ animationDelay: `${String(Math.max(0, Math.round(e - xe)))}ms` }), H = (e, t) => ({
	"data-pc-slot": e,
	"data-pc-slug": t?.slug,
	"data-pc-part": t?.part
}), Te = "w-full border-b border-[var(--pc-color-payment-summary-divider,var(--pc-color-border))] last:border-b-0", Ee = "flex w-full items-baseline justify-between gap-x-[var(--pc-resolved-space-inline-gap,1rem)] text-[var(--pc-color-payment-summary-row-foreground,var(--pc-color-payment-summary-foreground,var(--pc-resolved-theme-foreground)))] text-[length:var(--pc-font-payment-summary-size,0.875rem)] leading-[var(--pc-font-payment-summary-line-height,1.25rem)] tracking-[var(--pc-font-payment-summary-letter-spacing,normal)]", De = "shrink-0 max-w-[50%] font-[number:var(--pc-font-payment-summary-label-weight,400)] text-[var(--pc-color-payment-summary-label-foreground,var(--pc-color-payment-summary-row-foreground,var(--pc-resolved-theme-foreground)))]", Oe = "min-w-0 break-words text-end tabular-nums";
function ke({ summaryFields: e, variant: t = "neutral", rowVariants: n, className: r, children: i, panelBorderEdges: o = "all", surfaceChrome: s = "panel", attachedAmountLayout: c, animationDirection: l, animationStyleOptions: u, animateEntrance: d = !1, attributes: f = H, renderDetails: p }) {
	let m = t === null, h = t === null ? void 0 : te(t), g = s === "panel", v = "default";
	g ? c !== "legacy" && (v = "compact") : v = "flush";
	let y = ae.toArray(i).length > 0, b = e.length > 0, x = l ?? (y ? "forward" : "reverse"), S = +!!y + (y && b ? 1 : 0) + e.length, ee = +!!y, w = +!!y + (y && b ? 1 : 0), T = {
		staggerMode: "compressed-tail",
		...u
	}, E = re("w-full", g && [
		"[background:var(--pc-color-payment-summary-background,var(--pc-color-panel-background,var(--pc-color-card,var(--pc-resolved-theme-surface))))]",
		"text-[var(--pc-color-payment-summary-foreground,var(--pc-color-panel-foreground,var(--pc-resolved-theme-foreground)))]",
		"rounded-[var(--pc-radius-payment-summary,var(--pc-radius-panel,var(--pc-radius-3xl)))]"
	], g && o === "without-top" && "border-t-0", g && c && [
		a[c],
		"relative rounded-t-none border-t border-t-transparent",
		"before:pointer-events-none before:absolute before:-top-px before:inset-x-[var(--pc-internal-payment-summary-inset)]",
		"before:border-t before:border-[var(--pc-color-payment-summary-divider,var(--pc-color-border))]"
	], g ? "[--pc-internal-payment-summary-inset:var(--pc-resolved-panel-padding)]" : "[--pc-internal-payment-summary-inset:var(--pc-space-panel-padding,var(--pc-resolved-space-inset,1rem))]", "[--pc-internal-payment-summary-row-padding-default:var(--pc-internal-payment-summary-inset)]", d && "pc-enter-panel", r), ne = f("payment-summary"), D = f("payment-summary-children", { part: "children" }), ie = f("payment-summary-divider", { part: "divider" }), oe = b ? /* @__PURE__ */ j("div", {
		"data-pc-ui": "",
		className: "flex w-full flex-col",
		children: [y && /* @__PURE__ */ A("div", {
			"data-pc-ui": "",
			"data-pc-slot": ie["data-pc-slot"],
			"data-pc-part": ie["data-pc-part"],
			"data-payment-summary-divider": "true",
			className: C(ie.className, "border-b border-[var(--pc-color-payment-summary-divider,var(--pc-color-border))]", d && "pc-enter-panel-item"),
			style: d ? B(ee, S, x, T) : void 0
		}), e.map(({ id: t, label: r, value: i }, a) => {
			let o = a === 0, s = a === e.length - 1, c = n?.[t], l = c ? te(c) : void 0, u = f("payment-summary-row", { slug: t }), p = f("payment-summary-row-content", { slug: t }), m = f("payment-summary-label", { slug: t }), h = f("payment-summary-value", { slug: t });
			return /* @__PURE__ */ A("div", {
				"data-pc-ui": "",
				"data-pc-slot": u["data-pc-slot"],
				"data-pc-slug": u["data-pc-slug"],
				"data-payment-summary-row": t,
				className: C(u.className, Te, d && "pc-enter-panel-item", !y && o ? "pt-0" : "pbs-[var(--pc-space-payment-summary-row-padding,var(--pc-internal-payment-summary-row-padding-default))]", s ? "pb-0" : "pbe-[var(--pc-space-payment-summary-row-padding,var(--pc-internal-payment-summary-row-padding-default))]"),
				style: d ? B(w + a, S, x, T) : void 0,
				children: /* @__PURE__ */ j("div", {
					"data-pc-ui": "",
					"data-pc-slot": p["data-pc-slot"],
					"data-pc-slug": p["data-pc-slug"],
					"data-payment-summary-row-content": t,
					"data-theme": l,
					className: C(p.className, Ee),
					children: [/* @__PURE__ */ A("span", {
						"data-pc-ui": "",
						"data-pc-slot": m["data-pc-slot"],
						"data-pc-slug": m["data-pc-slug"],
						className: C(m.className, De),
						children: r
					}), /* @__PURE__ */ A("span", {
						"data-pc-ui": "",
						"data-pc-slot": h["data-pc-slot"],
						"data-pc-slug": h["data-pc-slug"],
						className: C(h.className, Oe, l && l !== "neutral" ? "text-[var(--pc-color-payment-summary-value-foreground,var(--pc-color-payment-summary-row-foreground,var(--pc-resolved-theme-foreground)))]" : "text-[var(--pc-color-payment-summary-value-foreground,var(--pc-color-foreground-muted))]"),
						children: i
					})]
				})
			}, t);
		})]
	}) : null;
	return /* @__PURE__ */ A(_, {
		as: "div",
		size: "lg",
		"data-pc-slot": ne["data-pc-slot"],
		dataTheme: h,
		inheritTheme: m,
		chrome: g,
		spacing: v,
		className: C(ne.className, E),
		style: d ? V(T) : void 0,
		children: /* @__PURE__ */ j("div", {
			"data-pc-ui": "",
			className: "flex w-full flex-col gap-0",
			children: [y && /* @__PURE__ */ A("div", {
				"data-pc-ui": "",
				"data-pc-slot": D["data-pc-slot"],
				"data-pc-part": D["data-pc-part"],
				"data-payment-summary-children": "true",
				"data-payment-summary-stack": "",
				className: C(D.className, b && "pbe-[var(--pc-space-payment-summary-row-padding,var(--pc-internal-payment-summary-row-padding-default))]", d && "pc-enter-panel-item"),
				style: d ? B(0, S, x, T) : void 0,
				children: i
			}), p ? p(oe) : oe]
		})
	});
}
// ../cashier-ui/src/PaymentMetaView.tsx
function Ae({ as: e = "div", items: t, rowGap: n = "tight", align: r = "center", truncate: i = !1, className: a }) {
	return t.length === 0 ? null : /* @__PURE__ */ A(e, {
		"data-pc-ui": "",
		className: C(i ? "min-w-0 line-clamp-2 leading-tight @md:leading-snug" : "flex flex-wrap items-center leading-tight @md:leading-snug", !i && (n === "normal" ? "gap-y-1.5" : "gap-y-0.5"), r === "left" ? "justify-start text-left" : "justify-center text-center", a),
		children: t.map((e, n) => {
			let r = i && n > 0, a = !i && n < t.length - 1, o = /* @__PURE__ */ j(k, { children: [e.label && /* @__PURE__ */ j(k, { children: [/* @__PURE__ */ A("span", {
				"data-pc-ui": "",
				className: "font-medium",
				children: e.label
			}), ": "] }), /* @__PURE__ */ A("span", {
				"data-pc-ui": "",
				children: e.value
			})] });
			return /* @__PURE__ */ j("span", {
				"data-pc-ui": "",
				"data-payment-meta-item": e.id,
				"data-theme": e.theme ?? (e.id === "bonus" ? "success" : void 0),
				className: C("inline-flex items-center whitespace-nowrap", (e.theme || e.id === "bonus") && "text-[var(--pc-resolved-context-tinted-foreground,var(--pc-resolved-theme-foreground))]"),
				children: [
					r ? /* @__PURE__ */ A("span", {
						"data-pc-ui": "",
						"aria-hidden": "true",
						className: "mx-1 text-[var(--pc-color-foreground-muted)]",
						children: "|"
					}) : null,
					o,
					a ? /* @__PURE__ */ A("span", {
						"data-pc-ui": "",
						"aria-hidden": "true",
						className: "mx-1 text-[var(--pc-color-foreground-muted)]",
						children: "|"
					}) : null
				]
			}, e.id);
		})
	});
}
// ../cashier-ui/src/SuggestedAmountsView.tsx
var U = (e) => `repeat(${String(Math.min(e, 4))}, minmax(0, 1fr))`, je = C("[--pc-color-button-background:var(--pc-color-suggested-amount-background,var(--pc-resolved-payment-control-fill,var(--pc-color-depth-4)))]", "[--pc-color-button-foreground:var(--pc-color-suggested-amount-foreground)]", "[--pc-color-button-background-hover:var(--pc-color-suggested-amount-background-hover,var(--pc-resolved-payment-control-hover,var(--pc-resolved-context-hover)))]", "[--pc-color-button-background-active:var(--pc-color-suggested-amount-background-active,var(--pc-resolved-payment-control-pressed,var(--pc-resolved-context-pressed)))]", "[--pc-color-button-foreground-hover:var(--pc-color-suggested-amount-foreground-hover)]", "[--pc-color-button-foreground-active:var(--pc-color-suggested-amount-foreground-active)]", "rounded-[var(--pc-radius-suggested-amount,var(--pc-radius-3xl))]"), Me = C("[--pc-color-button-background:var(--pc-color-suggested-amount-background-active,var(--pc-color-primary,var(--pc-resolved-theme-action-background)))]", "[--pc-color-button-foreground:var(--pc-color-suggested-amount-foreground-active,var(--pc-color-primary-foreground,var(--pc-resolved-theme-action-foreground)))]", "[--pc-color-button-background-hover:var(--pc-color-suggested-amount-background-hover,var(--pc-color-button-background))]", "[--pc-color-button-background-active:var(--pc-color-suggested-amount-background-active,var(--pc-color-button-background))]", "[--pc-color-button-foreground-hover:var(--pc-color-suggested-amount-foreground-hover,var(--pc-color-button-foreground))]", "enabled:active:text-[var(--pc-color-suggested-amount-foreground-active,var(--pc-color-button-foreground))]", "rounded-[var(--pc-radius-suggested-amount,var(--pc-radius-3xl))]");
function W({ items: e, onSelect: t, size: n = "xs", className: r, style: i, rootAttributes: a }) {
	return e.length === 0 ? null : /* @__PURE__ */ A("div", {
		"data-pc-ui": "",
		...a,
		"data-slot": "suggested-amounts",
		style: {
			...i,
			gridTemplateColumns: U(e.length)
		},
		className: C(a?.className, "grid text-center", "gap-[var(--pc-internal-suggested-amount-gap,var(--pc-resolved-space-inline-gap-compact,0.25rem))] @sm:gap-[var(--pc-internal-suggested-amount-gap,var(--pc-resolved-space-inline-gap,0.5rem))]", r),
		children: e.map((e) => /* @__PURE__ */ A(E, {
			id: e.domId,
			label: e.label,
			variant: e.selected ? "secondary" : "neutral",
			appearance: e.selected ? "solid" : "muted",
			size: n,
			disabled: e.disabled,
			className: C(e.selected ? Me : je, "min-w-0 w-full bg-clip-border", "disabled:[--pc-internal-control-state-text:color-mix(in_oklab,var(--pc-resolved-control-disabled-fill),var(--pc-color-button-foreground,var(--pc-resolved-control-state-text-default))_60%)]"),
			onMouseDown: (e) => {
				e.preventDefault();
			},
			onClick: () => {
				t(e.value);
			}
		}, `cashier-amount-suggestion-${e.id}`))
	});
}
// ../cashier-ui/src/BonusViews.tsx
function Ne(e) {
	return !Number.isFinite(e.count) || e.count <= 0 ? null : /* @__PURE__ */ A(Pe, {
		count: e.count,
		attributes: e.attributes
	});
}
function Pe({ count: e, attributes: t = H }) {
	let n = t("bonus-count"), r = t("bonus-count-value");
	return /* @__PURE__ */ j(f, {
		...n,
		variant: "outline",
		className: C(n.className, "gap-1 whitespace-nowrap border-transparent bg-transparent p-0 text-inherit [font-weight:inherit]"),
		"data-testid": "cashier-bonus-count",
		children: [/* @__PURE__ */ A(D, {
			strokeWidth: w,
			"data-pc-ui": "",
			size: 12,
			"aria-hidden": "true",
			className: "shrink-0"
		}), /* @__PURE__ */ A("span", {
			"data-pc-ui": "",
			...r,
			"data-testid": "cashier-bonus-count-value",
			children: e
		})]
	});
}
function Fe({ items: e, align: t = "left", tone: n = "hint" }) {
	return e.length ? /* @__PURE__ */ A("div", {
		"data-pc-ui": "",
		"data-theme": n === "hint" ? "success" : void 0,
		className: C("text-xs @sm:text-sm text-[var(--pc-resolved-context-tinted-foreground,var(--pc-resolved-theme-foreground))] italic", t === "center" ? "text-center" : "text-start"),
		children: e.map((e) => /* @__PURE__ */ A("p", {
			"data-pc-ui": "",
			children: e.label
		}, e.key))
	}) : null;
}
function Ie({ percentage: e, success: t, rangeLabels: n, label: r }) {
	let i = Number.isFinite(e) ? Math.max(0, Math.min(100, Math.round(e))) : 0;
	return /* @__PURE__ */ A("div", {
		"data-pc-ui": "",
		"data-slot": "bonus-picker-progress",
		className: C("flex w-full min-w-0 flex-col", t ? "text-[var(--pc-color-success-foreground)] [&_[data-slot=linear-progress-bar]]:[--pc-linear-progress-surface:var(--pc-color-success-foreground)]" : "text-[var(--pc-color-foreground-muted)]"),
		children: /* @__PURE__ */ A(v, {
			size: "xs",
			variant: t ? "success" : "primary",
			stepCount: 101,
			currentStepIndex: i,
			showPercentageLabel: !0,
			trackTone: "depth",
			rangeLabelsColour: "inherit",
			rangeLabels: n,
			ariaLabel: r
		})
	});
}
function G({ disabled: e, rejectLabel: t, acceptLabel: r, onReject: i, onAccept: a }) {
	return /* @__PURE__ */ j(le, {
		placement: "section",
		dataSlot: "bonus-picker-top-up-actions",
		domClassName: "bonus-picker-top-up-actions",
		children: [/* @__PURE__ */ A(E, {
			"data-slot": "bonus-picker-top-up-reject",
			variant: "neutral",
			appearance: "ghost",
			size: "sm",
			label: t,
			"aria-label": t,
			iconOnly: !0,
			showTooltip: !0,
			disabled: e,
			leadingIcon: /* @__PURE__ */ A(n, {}),
			onClick: (e) => {
				e.stopPropagation(), i();
			}
		}), /* @__PURE__ */ A(E, {
			"data-slot": "bonus-picker-top-up-accept",
			variant: "primary",
			appearance: "solid",
			size: "sm",
			label: r,
			"aria-label": r,
			iconOnly: !0,
			showTooltip: !0,
			disabled: e,
			leadingIcon: /* @__PURE__ */ A(ne, {}),
			onClick: (e) => {
				e.stopPropagation(), a();
			}
		})]
	});
}
function Le({ notice: e, message: t, progress: n, actions: r, success: i, attributes: a = H }) {
	if (!e && !t && !n) return null;
	let o = a("bonus-picker-top-up-section"), s = a("bonus-picker-top-up-content"), c = a("bonus-picker-top-up-progress");
	return /* @__PURE__ */ j(u, {
		...o,
		"data-slot": "bonus-picker-top-up-section",
		className: C(o.className, "w-full min-w-0 @lg:gap-[var(--pc-resolved-space-inline-gap,1rem)]"),
		children: [/* @__PURE__ */ j(g, {
			...s,
			"data-slot": "bonus-picker-top-up-content",
			className: C(s.className, "gap-[var(--pc-resolved-space-stack-gap-compact,0.5rem)] group-data-[size=xs]/item:gap-[var(--pc-resolved-space-stack-gap-compact,0.5rem)]"),
			children: [
				e,
				!e && t && /* @__PURE__ */ A(d, {
					render: /* @__PURE__ */ A("p", { "data-pc-ui": "" }),
					className: C("line-clamp-none min-w-0 leading-snug", n && "text-xs", i ? "text-[var(--pc-color-success-foreground)]" : "text-[var(--pc-color-foreground-muted)]"),
					children: t
				}),
				n && /* @__PURE__ */ A("div", {
					"data-pc-ui": "",
					...c,
					"data-slot": "bonus-picker-top-up-progress",
					className: C(c.className, "min-w-0 w-full"),
					children: n
				})
			]
		}), r]
	});
}
// ../cashier-ui/src/PaymentAccordionView.tsx
function Re({ id: e, rootAttributes: t, contentAttributes: n, animate: r, children: i }) {
	return /* @__PURE__ */ A("div", {
		"data-pc-ui": "",
		id: e,
		...t,
		className: C(t?.className, "w-full"),
		children: /* @__PURE__ */ A(p, {
			...n,
			role: "presentation",
			className: C("grid grid-cols-1 gap-1.5", n?.className, r && "pc-enter-sweep"),
			style: {
				...r ? V({ staggerMode: "compressed-tail" }) : {},
				"--pc-resolved-accordion-surface": "var(--pc-color-card,var(--pc-resolved-theme-surface))"
			},
			children: i
		})
	});
}
function ze({ label: n, expanded: r, panelId: i, onToggle: a }) {
	return /* @__PURE__ */ A(E, {
		variant: "neutral",
		appearance: "ghost",
		size: "sm",
		iconOnly: !0,
		showTooltip: !1,
		label: n,
		"aria-controls": i,
		"aria-expanded": r,
		"data-slot": "payment-types-accordion-toggle",
		className: "[--pc-color-button-foreground:var(--pc-color-accordion-header-foreground,var(--pc-color-list-item-foreground,var(--pc-color-panel-foreground,var(--pc-resolved-theme-foreground))))]",
		leadingIcon: /* @__PURE__ */ A(t, { className: e({ isOpen: r }) }),
		onClick: (e) => {
			e.stopPropagation(), a(e.currentTarget);
		}
	});
}
function K({ attributes: e, theme: t, selected: n, expanded: r, expandable: i, unavailable: a, disabled: o, headerId: s, panelId: c, label: u, hoverMode: d, animate: f, style: p, onToggle: g, header: _, body: v, bodyVisible: y = !0, footer: x }) {
	let S = O(null), w = i && !a;
	return /* @__PURE__ */ j(b.Root, {
		className: C("gap-0 p-0 rounded-[var(--pc-radius-accordion-item,var(--pc-radius-panel,var(--pc-radius-2xl)))] border border-[var(--pc-color-panel-border,var(--pc-color-border))]", r || n ? "overflow-visible" : "overflow-hidden"),
		value: r && w ? [c] : [],
		disabled: o || a,
		onValueChange: (e) => {
			e.includes(c) !== r && S.current && g(S.current);
		},
		render: /* @__PURE__ */ A(b.Item, {
			value: c,
			"data-selected": n ? "true" : void 0,
			className: "rounded-[var(--pc-radius-accordion-item,var(--pc-radius-panel,var(--pc-radius-2xl)))] bg-[var(--pc-resolved-accordion-item-background)] data-open:bg-[var(--pc-resolved-accordion-item-background)]",
			render: /* @__PURE__ */ A(l, {
				...e,
				"data-theme": t,
				variant: "outline",
				size: "sm",
				style: {
					...p,
					"--pc-resolved-accordion-item-background": "var(--pc-color-accordion-item-background,var(--pc-color-list-item-background,var(--pc-color-panel-background,var(--pc-resolved-accordion-surface,var(--pc-resolved-theme-surface)))))"
				},
				className: C(e.className, "pc-ui__panel relative isolate flex-nowrap items-stretch gap-0 p-0", r || n ? "overflow-visible" : "overflow-hidden", f && "pc-enter-sweep-item")
			})
		}),
		children: [
			/* @__PURE__ */ j(b.Header, {
				render: /* @__PURE__ */ A("div", { "data-pc-ui": "" }),
				id: s,
				"aria-disabled": a ? void 0 : o,
				className: C("relative isolate min-w-0 w-full", r ? "rounded-t-[var(--pc-radius-accordion-header,var(--pc-radius-accordion-item,var(--pc-radius-panel,var(--pc-radius-2xl))))]" : "rounded-[var(--pc-radius-accordion-header,var(--pc-radius-accordion-item,var(--pc-radius-panel,var(--pc-radius-2xl))))]", !r && d === "group" && "group", o || a ? "cursor-default" : "cursor-pointer"),
				onClick: (e) => {
					if (o || a) return;
					let t = e.currentTarget;
					h(e, () => {
						g(t);
					});
				},
				children: [!a && (w ? /* @__PURE__ */ A(b.Trigger, {
					"data-slot": "selection-surface-control",
					showChevron: !1,
					className: "absolute inset-0 h-full w-full rounded-[inherit] border-0 p-0",
					render: /* @__PURE__ */ A(ee, {
						ref: S,
						label: u,
						disabled: o
					})
				}) : /* @__PURE__ */ A(ee, {
					ref: S,
					label: u,
					disabled: o,
					onSelect: (e) => {
						g(e.currentTarget);
					}
				})), /* @__PURE__ */ A("div", {
					"data-pc-ui": "",
					className: "relative z-1 w-full overflow-hidden rounded-[inherit]",
					children: _
				})]
			}),
			w && /* @__PURE__ */ A(b.Panel, {
				id: c,
				role: "region",
				"aria-labelledby": s,
				keepMounted: !0,
				"aria-hidden": !r,
				inert: m(!r),
				className: C("min-w-0 w-full px-0", r ? "overflow-visible" : "overflow-hidden"),
				children: r && /* @__PURE__ */ j(k, { children: [/* @__PURE__ */ A("div", {
					"data-pc-ui": "",
					"data-slot": "payment-types-accordion-body",
					hidden: !y,
					className: C("pc-geometry min-w-0 rounded-b-[inherit] border-t border-[var(--pc-color-accordion-item-divider,var(--pc-color-accordion-header-border,var(--pc-color-border)))]", "[--pc-internal-amount-panel-inset:var(--pc-space-panel-padding,var(--pc-resolved-space-inset,1rem))]", "p-[var(--pc-internal-amount-panel-inset)]"),
					children: v
				}), x && /* @__PURE__ */ A("div", {
					"data-pc-ui": "",
					"data-slot": "payment-types-accordion-footer",
					className: C("pc-geometry min-w-0 empty:hidden rounded-b-[var(--pc-radius-accordion-item,var(--pc-radius-panel,var(--pc-radius-2xl)))]", "border-t border-[var(--pc-color-accordion-item-divider,var(--pc-color-border))]", "[background:var(--pc-color-accordion-header-background,var(--pc-resolved-accordion-item-background))]", "text-[var(--pc-color-accordion-header-foreground,var(--pc-color-list-item-foreground,var(--pc-color-panel-foreground,var(--pc-resolved-theme-foreground))))]", "p-[var(--pc-space-panel-padding,var(--pc-resolved-space-inset,1rem))]"),
					children: x
				})] })
			}),
			n && /* @__PURE__ */ A("span", {
				"data-pc-ui": "",
				"aria-hidden": "true",
				"data-slot": "payment-types-accordion-selection",
				className: "pointer-events-none absolute -inset-px z-2 rounded-[inherit] border-2 border-[var(--pc-color-accordion-item-border-selected,var(--pc-color-primary,var(--pc-resolved-theme-action-background)))]"
			})
		]
	});
}
export { P as C, M as E, de as S, N as T, me as _, Ne as a, B as b, G as c, Ae as d, ke as f, I as g, L as h, Pe as i, Le as l, pe as m, Re as n, Fe as o, H as p, ze as r, Ie as s, K as t, W as u, fe as v, ue as w, V as x, we as y };
