/* CASHIER_CORE_CRYPTO_SELECT=0 */
import { En as e, H as t, tt as n, vn as r } from "./scrollable-DjWVZ4ir.js";
import { A as i, D as a, E as o, J as s, M as c, X as l, Z as u, j as d, r as f, w as p } from "./CircularProgress-BJWBFhh_.js";
import { Ai as m, Bi as h, Br as g, D as _, Di as v, Dn as y, Fi as b, Fr as x, Ir as S, Kr as C, N as w, Ni as T, Nr as E, On as D, Rr as O, Ur as k, W as A, Wr as j, _ as M, a as N, ar as P, bn as F, c as I, gn as ee, i as L, ji as R, jr as z, ki as B, m as V, or as H, qr as U, s as W, tn as G, ui as K, un as te, v as q, vt as ne, x as re } from "./useCopyToClipboard-DPzertaA.js";
import { A as ie, k as ae, p as oe } from "./PaymentAccordionView-DPOXDEhv.js";
import { a as se } from "./uiTheme-BvYnAb1f.js";
import * as J from "react";
import { Children as ce, forwardRef as le, isValidElement as ue, useRef as de } from "react";
import { Fragment as et, jsx as Y, jsxs as X } from "react/jsx-runtime";
// ../../node_modules/@base-ui/react/utils/getCssDimensions.mjs
function tt(e) {
	let t = g(e), n = parseFloat(t.width) || 0, r = parseFloat(t.height) || 0, i = C(e), a = i ? e.offsetWidth : n, o = i ? e.offsetHeight : r;
	return (G(n) !== a || G(r) !== o) && (n = a, r = o), {
		width: n,
		height: r
	};
}
// ../ui-foundation/src/lib/SegmentedBadge.tsx
var Z = le(function({ className: e, ...t }, n) {
	return /* @__PURE__ */ Y("span", {
		...t,
		ref: n,
		"data-pc-ui": "",
		"data-slot": "segmented-badge-segment",
		className: m("relative inline-flex min-w-0 items-center gap-1 px-2 py-0.5 empty:hidden [overflow-wrap:anywhere] [&_svg]:pointer-events-none [&_svg]:shrink-0", e)
	});
});
function nt({ segments: e, className: t, ...n }) {
	let r = ce.toArray(e).filter((e) => e !== "");
	return r.length ? /* @__PURE__ */ Y(ie, {
		...n,
		"data-segmented-badge": "",
		className: m("h-auto min-h-5 max-w-full min-w-0 shrink gap-0 p-0 whitespace-normal", "[&>[data-slot=segmented-badge-segment]:not(:empty)~[data-slot=segmented-badge-segment]:not(:empty)]:before:absolute", "[&>[data-slot=segmented-badge-segment]:not(:empty)~[data-slot=segmented-badge-segment]:not(:empty)]:before:start-0", "[&>[data-slot=segmented-badge-segment]:not(:empty)~[data-slot=segmented-badge-segment]:not(:empty)]:before:top-1/2", "[&>[data-slot=segmented-badge-segment]:not(:empty)~[data-slot=segmented-badge-segment]:not(:empty)]:before:-translate-y-1/2", "[&>[data-slot=segmented-badge-segment]:not(:empty)~[data-slot=segmented-badge-segment]:not(:empty)]:before:h-3", "[&>[data-slot=segmented-badge-segment]:not(:empty)~[data-slot=segmented-badge-segment]:not(:empty)]:before:border-s", "[&>[data-slot=segmented-badge-segment]:not(:empty)~[data-slot=segmented-badge-segment]:not(:empty)]:before:border-[var(--pc-color-border)]", "[&>[data-slot=segmented-badge-segment]:not(:empty)~[data-slot=segmented-badge-segment]:not(:empty)]:before:content-[\"\"]", t),
		children: r.map((e, t) => ue(e) && e.type === Z ? e : /* @__PURE__ */ Y(Z, { children: e }, ue(e) ? e.key ?? t : t))
	}) : null;
}
// ../ui-foundation/src/lib/ButtonLink.tsx
var rt = le(function({ label: e, variant: t = "primary", appearance: n = "solid", size: r = "md", fullWidth: i, className: a, ...o }, s) {
	let { variant: c, appearance: l } = _(t, n), u = W(r, "md");
	return /* @__PURE__ */ Y("a", {
		"data-pc-ui": "",
		...o,
		ref: s,
		"data-theme": re(c),
		"data-pc-appearance": l,
		className: m(I, se("button"), V(l), M(u.base), ...N.map((e) => u[e] && q(u[e], !1, e)), i && "w-full min-w-0 whitespace-normal [overflow-wrap:anywhere]", a),
		children: /* @__PURE__ */ Y("span", {
			"data-pc-ui": "",
			className: "relative z-[1] inline-flex items-center justify-center",
			children: e
		})
	});
}), it = "h-3.5 w-3.5 shrink-0";
function at({ balance: e = "€1,340", bonusBalance: t = "€100", balanceIcon: n = /* @__PURE__ */ Y(K, {
	strokeWidth: v,
	className: it,
	"aria-hidden": "true",
	"data-testid": "cashier-preview-coins-icon"
}), bonusIcon: r = /* @__PURE__ */ Y(ae, { className: it }), ariaLabel: i = "Balance and bonus balance", testId: a, rootAttributes: o, balanceRowAttributes: s, balanceValueAttributes: c, bonusRowAttributes: l, bonusValueAttributes: u }) {
	let d = e !== null, f = t !== null;
	return /* @__PURE__ */ Y(nt, {
		variant: "secondary",
		render: /* @__PURE__ */ Y("div", { "data-pc-ui": "" }),
		id: o?.id,
		className: B(o?.className, "pc-ui__cashier-user-balance-chip min-h-8 rounded-[var(--pc-radius-tag,var(--pc-radius-2xl))]", "border-[var(--pc-color-border)] text-sm font-medium"),
		"data-pc-slot": o?.["data-pc-slot"],
		"data-pc-slug": o?.["data-pc-slug"],
		"data-pc-part": o?.["data-pc-part"],
		role: "group",
		"aria-label": i,
		"data-testid": o?.["data-testid"] ?? a,
		segments: [d ? /* @__PURE__ */ X(Z, {
			id: s?.id,
			className: B(s?.className, "inline-flex min-w-0 items-center gap-1"),
			"data-pc-slot": s?.["data-pc-slot"],
			"data-pc-slug": s?.["data-pc-slug"],
			"data-pc-part": s?.["data-pc-part"],
			"data-testid": s?.["data-testid"],
			children: [n, /* @__PURE__ */ Y("span", {
				"data-pc-ui": "",
				id: c?.id,
				className: c?.className,
				"data-pc-slot": c?.["data-pc-slot"],
				"data-pc-slug": c?.["data-pc-slug"],
				"data-pc-part": c?.["data-pc-part"],
				"data-testid": c?.["data-testid"],
				children: e
			})]
		}, "balance") : null, f ? /* @__PURE__ */ X(Z, {
			id: l?.id,
			className: B(l?.className, "inline-flex min-w-0 items-center gap-1"),
			"data-pc-slot": l?.["data-pc-slot"],
			"data-pc-slug": l?.["data-pc-slug"],
			"data-pc-part": l?.["data-pc-part"],
			"data-testid": l?.["data-testid"],
			children: [r, /* @__PURE__ */ Y("span", {
				"data-pc-ui": "",
				id: u?.id,
				className: u?.className,
				"data-pc-slot": u?.["data-pc-slot"],
				"data-pc-slug": u?.["data-pc-slug"],
				"data-pc-part": u?.["data-pc-part"],
				"data-testid": u?.["data-testid"],
				children: t
			})]
		}, "bonus") : null]
	});
}
// ../cashier-ui/src/SummaryActionsView.tsx
var ot = "w-full whitespace-normal text-center break-words [overflow-wrap:anywhere]", st = "inline-flex min-h-10 w-full items-center justify-center px-2 text-center text-sm font-medium leading-snug text-[var(--pc-color-foreground-muted)] break-words [overflow-wrap:anywhere]", ct = B(st, "underline decoration-[var(--pc-color-foreground-muted)] underline-offset-4 transition-colors hover:text-[var(--pc-resolved-theme-foreground)] focus-visible:outline-none focus-visible:ring-[length:var(--pc-size-button-focus-ring,3px)] focus-visible:ring-[var(--pc-color-button-focus-ring,var(--pc-color-input-focus-ring))]");
function lt({ item: e, onActivate: t }) {
	return e.kind === "text" ? e.link ? /* @__PURE__ */ Y("a", {
		"data-pc-ui": "",
		...e.link,
		className: ct,
		children: e.label
	}) : /* @__PURE__ */ Y("span", {
		"data-pc-ui": "",
		className: st,
		children: e.label
	}) : e.link ? /* @__PURE__ */ Y(rt, {
		href: e.link.href,
		target: e.link.target,
		rel: e.link.rel,
		download: e.link.download,
		referrerPolicy: e.link.referrerPolicy,
		label: e.label,
		variant: e.theme,
		size: "lg",
		fullWidth: !0,
		className: ot
	}) : /* @__PURE__ */ Y(L, {
		label: e.label,
		variant: e.theme,
		size: "lg",
		fullWidth: !0,
		className: ot,
		onClick: () => {
			t(e.id);
		}
	});
}
function ut({ layout: e, items: t, onActivate: n, attributes: r = oe }) {
	return /* @__PURE__ */ Y("div", {
		"data-pc-ui": "",
		"data-testid": "cashier-summary-actions",
		"data-slot": "summary-actions",
		"data-layout": e,
		className: B(r("summary-actions").className, "pc-geometry grid w-full gap-x-[var(--pc-space-summary-actions-gap,var(--pc-resolved-space-inline-gap-spacious,0.75rem))] gap-y-[var(--pc-space-summary-actions-gap,var(--pc-resolved-space-stack-gap,0.75rem))]", e === "stack" && "grid-cols-1"),
		style: e === "row" ? { gridTemplateColumns: `repeat(${String(t.length)}, minmax(0, 1fr))` } : void 0,
		children: t.map((e) => /* @__PURE__ */ Y("div", {
			"data-pc-ui": "",
			"data-slot": "summary-action",
			"data-summary-action-id": e.id,
			className: B(r("summary-action", { slug: e.id }).className, "flex min-w-0 justify-center"),
			children: /* @__PURE__ */ Y(lt, {
				item: e,
				onActivate: n
			})
		}, e.id))
	});
}
// ../ui-foundation/src/lib/adopted/ShadcnRadioGroup.tsx
function dt({ className: e, ...t }) {
	return /* @__PURE__ */ Y(i, {
		...t,
		"data-slot": "radio-group",
		className: (t) => m("grid gap-3", typeof e == "function" ? e(t) : e)
	});
}
function en(e) {
	return /* @__PURE__ */ Y(a, {
		...e,
		"data-slot": "radio-group-item"
	});
}
// ../../node_modules/@base-ui/react/tabs/root/TabsRootContext.mjs
var Q = /*#__PURE__*/ J.createContext(void 0);
process.env.NODE_ENV !== "production" && (Q.displayName = "TabsRootContext");
function tn() {
	let e = J.useContext(Q);
	if (e === void 0) throw Error(process.env.NODE_ENV === "production" ? h(64) : "Base UI: TabsRootContext is missing. Tabs parts must be placed within <Tabs.Root>.");
	return e;
}
// ../../node_modules/@base-ui/react/tabs/root/TabsRootDataAttributes.mjs
var nn = "data-activation-direction", $ = { tabActivationDirection: (e) => ({ [nn]: e }) }, rn = /*#__PURE__*/ J.forwardRef(function(e, r) {
	let { className: i, defaultValue: a = 0, onValueChange: o, orientation: s = "horizontal", render: c, value: l, style: u, ...d } = e, f = e.defaultValue !== void 0, p = J.useRef([]), [m, h] = J.useState(() => /* @__PURE__ */ new Map()), [g, _] = n({
		controlled: l,
		default: a,
		name: "Tabs",
		state: "value"
	}), v = l !== void 0, [b, x] = J.useState(() => /* @__PURE__ */ new Map()), C = J.useRef(void 0), w = J.useCallback((e) => an(b, e), [b]), [T, E] = J.useState(() => ({
		previousValue: g,
		tabActivationDirection: "none"
	})), { previousValue: D, tabActivationDirection: k } = T, A = k, j = !1;
	D !== g && (A = on(D, g, s, b), j = D != null && g != null && w(g) == null);
	let M = j ? D : g, N = D !== M || k !== A;
	S(() => {
		N && E({
			previousValue: M,
			tabActivationDirection: A
		});
	}, [
		M,
		N,
		A
	]);
	let P = O((e, t) => {
		t.activationDirection = on(g, e, s, b), o?.(e, t), t.isCanceled || _(e);
	}), I = O((e, t) => {
		o?.(e, te(t, void 0, void 0, { activationDirection: "none" }));
	}), L = O((e, t) => (h((n) => {
		let r = new Map(n);
		return r.set(e, t), r;
	}), () => {
		h((n) => {
			if (n.get(e) !== t) return n;
			let r = new Map(n);
			return r.delete(e), r;
		});
	})), z = J.useCallback((e) => m.get(e), [m]), B = J.useCallback((e) => {
		for (let t of b.values()) if (e === t.value) return t.id;
	}, [b]), V = J.useMemo(() => ({
		getTabElementBySelectedValue: w,
		getTabIdByPanelValue: B,
		getTabPanelIdByValue: z,
		onValueChange: P,
		orientation: s,
		registerMountedTabPanel: L,
		setTabMap: x,
		tabActivationDirection: A,
		value: g
	}), [
		w,
		B,
		z,
		P,
		s,
		L,
		x,
		A,
		g
	]), H = J.useMemo(() => {
		for (let e of b.values()) if (e.value === g) return e;
	}, [b, g]), U = J.useMemo(() => {
		for (let e of b.values()) if (!e.disabled) return e.value;
	}, [b]), W = J.useRef(!f), G = J.useRef(a), K = J.useRef(f), q = J.useRef(!1);
	S(() => {
		if (v) return;
		function e(e, t) {
			_(e), E({
				previousValue: e,
				tabActivationDirection: "none"
			}), I(e, t), W.current = !1;
		}
		if (b.size === 0) {
			q.current && g !== null && !C.current?.isConnected && e(null, y);
			return;
		}
		q.current = !0, C.current = b.keys().next().value;
		let t = H?.disabled, n = H == null && g !== null;
		if (!t && g === G.current && (K.current = !1), K.current && t && g === G.current) return;
		let r = W.current;
		if (t || n) {
			let n = U ?? null;
			if (g === n) {
				W.current = !1;
				return;
			}
			let i = y;
			r ? i = F : t && (i = ee), e(n, i);
		} else r && H != null && (I(g, F), W.current = !1);
	}, [
		U,
		v,
		I,
		H,
		_,
		b,
		g
	]);
	let ne = R("div", e, {
		state: {
			orientation: s,
			tabActivationDirection: A
		},
		ref: r,
		props: d,
		stateAttributesMapping: $
	});
	return /*#__PURE__*/ Y(Q.Provider, {
		value: V,
		children: /*#__PURE__*/ Y(t, {
			elementsRef: p,
			children: ne
		})
	});
});
process.env.NODE_ENV !== "production" && (rn.displayName = "TabsRoot");
function an(e, t) {
	for (let [n, r] of e.entries()) if (t === r.value) return n;
	return null;
}
function on(e, t, n, r) {
	if (e == null || t == null) return "none";
	let [i, a, o] = n === "horizontal" ? [
		"left",
		"left",
		"right"
	] : [
		"top",
		"up",
		"down"
	], s = an(r, e), c = an(r, t);
	if (s == null || c == null) return s !== c && (typeof e == "number" || typeof e == "string") && typeof e == typeof t ? t > e ? o : a : "none";
	let l = s.getBoundingClientRect()[i], u = c.getBoundingClientRect()[i];
	return u < l ? a : u > l ? o : "none";
}
// ../../node_modules/@base-ui/react/tabs/list/TabsListContext.mjs
var sn = /*#__PURE__*/ J.createContext(void 0);
process.env.NODE_ENV !== "production" && (sn.displayName = "TabsListContext");
function cn() {
	let e = J.useContext(sn);
	if (e === void 0) throw Error(process.env.NODE_ENV === "production" ? h(65) : "Base UI: TabsListContext is missing. TabsList parts must be placed within <Tabs.List>.");
	return e;
}
// ../../node_modules/@base-ui/react/tabs/tab/TabsTab.mjs
var ln = /*#__PURE__*/ J.forwardRef(function(e, t) {
	let { className: n, disabled: r = !1, render: i, value: a, id: o, nativeButton: l = !0, style: u, ...d } = e, { value: f, getTabPanelIdByValue: p, onValueChange: m, orientation: h, tabActivationDirection: g } = tn(), { activateOnFocus: _, registerTabResizeObserverElement: v, tabsListElement: y } = cn(), { highlightedIndex: b, onHighlightedIndexChange: C } = x(), w = A(o), T = J.useMemo(() => ({
		disabled: r,
		id: w,
		value: a
	}), [
		r,
		w,
		a
	]), { compositeProps: k, compositeRef: j, index: M } = s({ metadata: T }), N = a === f, F = J.useRef(!1), I = J.useRef(null), ee = O((e) => {
		I.current?.(), I.current = e ? v(e) : null;
	});
	S(() => {
		if (F.current) {
			F.current = !1;
			return;
		}
		if (!(N && M > -1 && b !== M)) return;
		let e = y;
		if (e != null) {
			let t = P(E(e));
			if (t && H(e, t)) return;
		}
		r || C(M);
	}, [
		N,
		M,
		b,
		C,
		r,
		y
	]);
	let { getButtonProps: L, buttonRef: B } = z({
		disabled: r,
		native: l,
		focusableWhenDisabled: !0
	}), V = p(a), U = J.useRef(!1), W = J.useRef(!1);
	function G(e) {
		m(a, te(D, e.nativeEvent, void 0, { activationDirection: "none" }));
	}
	return R("button", e, {
		state: {
			disabled: r,
			active: N,
			orientation: h,
			tabActivationDirection: g
		},
		ref: [
			t,
			B,
			j,
			ee
		],
		props: [
			k,
			{
				role: "tab",
				"aria-controls": V,
				"aria-selected": N,
				id: w,
				onClick: function(e) {
					N || r || G(e);
				},
				onFocus: function(e) {
					N || r || _ && (!U.current || W.current) && G(e);
				},
				onPointerDown: function(e) {
					if (N || r) return;
					U.current = !0, W.current = e.button === 0;
					let t = E(e.currentTarget);
					function n() {
						U.current = !1, W.current = !1, t.removeEventListener("pointerup", n), t.removeEventListener("pointercancel", n);
					}
					t.addEventListener("pointerup", n), t.addEventListener("pointercancel", n);
				},
				[c]: N ? "" : void 0,
				onKeyDownCapture() {
					F.current = !0;
				}
			},
			d,
			L
		],
		stateAttributesMapping: $
	});
});
process.env.NODE_ENV !== "production" && (ln.displayName = "TabsTab");
// ../../node_modules/@base-ui/react/utils/useIsHydrating.mjs
function un() {
	return b;
}
function dn() {
	return !1;
}
function er() {
	return !0;
}
// ../../node_modules/@base-ui/react/internals/PrehydrationScript.mjs
function tr(e) {
	let { script: t } = e, { nonce: n } = r();
	return ne(un, dn, er) ? /*#__PURE__*/ Y("script", {
		nonce: n,
		dangerouslySetInnerHTML: { __html: t },
		suppressHydrationWarning: !0
	}) : null;
}
// ../../node_modules/@base-ui/react/tabs/indicator/TabsIndicatorCssVars.mjs
var nr = "--active-tab-left", rr = "--active-tab-right", ir = "--active-tab-top", ar = "--active-tab-bottom", or = "--active-tab-width", sr = "--active-tab-height", cr, lr = {
	...$,
	activeTabPosition: () => null,
	activeTabSize: () => null
}, ur = 2, dr = /*#__PURE__*/ J.forwardRef(function(e, t) {
	let { className: n, render: r, renderBeforeHydration: i = !1, style: a, ...o } = e, { getTabElementBySelectedValue: s, orientation: c, tabActivationDirection: l, value: u } = tn(), { tabsListElement: d, registerIndicatorUpdateListener: f } = cn(), p = function() {
		let [, e] = J.useState({});
		return J.useCallback(() => {
			e({});
		}, []);
	}();
	J.useEffect(() => f(p), [f, p]);
	let m = 0, h = 0, g = 0, _ = 0, v = 0, y = 0, b = !1;
	if (u != null && d != null) {
		let e = s(u);
		if (e != null) {
			b = !0;
			let { width: t, height: n } = tt(e), { width: r, height: i } = tt(d), a = e.getBoundingClientRect(), o = d.getBoundingClientRect(), s = r > 0 ? o.width / r : 1, c = i > 0 ? o.height / i : 1, l = ei(e, d);
			m = l.left, g = l.top;
			let u = (a.left - o.left) / s + d.scrollLeft - d.clientLeft, f = (a.top - o.top) / c + d.scrollTop - d.clientTop, p = ni(e);
			Math.abs(u - p.x - m) <= ur && Math.abs(f - p.y - g) <= ur && (m = u, g = f), v = t, y = n, h = d.scrollWidth - m - v, _ = d.scrollHeight - g - y;
		}
	}
	let x = b ? {
		left: m,
		right: h,
		top: g,
		bottom: _
	} : null, S = b ? {
		width: v,
		height: y
	} : null, C = b ? {
		[nr]: `${m}px`,
		[rr]: `${h}px`,
		[ir]: `${g}px`,
		[ar]: `${_}px`,
		[or]: `${v}px`,
		[sr]: `${y}px`
	} : void 0, w = R("span", e, {
		state: {
			orientation: c,
			activeTabPosition: x,
			activeTabSize: S,
			tabActivationDirection: l
		},
		ref: t,
		props: [
			{
				role: "presentation",
				style: C,
				hidden: !(b && v > 0 && y > 0)
			},
			o,
			{ suppressHydrationWarning: !0 }
		],
		stateAttributesMapping: lr
	});
	return u == null ? null : /*#__PURE__*/ X(J.Fragment, { children: [w, i && (cr ||= /*#__PURE__*/ Y(tr, { script: "" }))] });
});
process.env.NODE_ENV !== "production" && (dr.displayName = "TabsIndicator");
function ei(e, t) {
	let n = ti(e), r = ti(t), i = n.left - r.left - t.clientLeft, a = n.top - r.top - t.clientTop, o = k(e);
	for (; C(o) && o !== t && !U(o);) i -= o.scrollLeft, a -= o.scrollTop, o = k(o);
	return {
		left: i,
		top: a
	};
}
function ti(e) {
	let t = 0, n = 0, r = e;
	for (; r != null;) {
		t += r.offsetLeft, n += r.offsetTop;
		let e = r.offsetParent;
		e != null && (t += e.clientLeft, n += e.clientTop), r = e;
	}
	return {
		left: t,
		top: n
	};
}
function ni(e) {
	let t = j(e).getComputedStyle(e), { x: n, y: r } = p(e, t), i = n, a = r, { translate: o } = t;
	if (o && o !== "none") {
		let t = o.split(" ");
		i += ri(t[0], e.offsetWidth), a += ri(t[1], e.offsetHeight);
	}
	return {
		x: i,
		y: a
	};
}
function ri(e, t) {
	if (!e) return 0;
	let n = parseFloat(e);
	return Number.isFinite(n) ? e.endsWith("%") ? n / 100 * t : n : 0;
}
// ../../node_modules/@base-ui/react/tabs/list/TabsList.mjs
var ii = /*#__PURE__*/ J.forwardRef(function(e, t) {
	let { activateOnFocus: n = !1, className: r, loopFocus: i = !0, render: a, style: o, ...s } = e, { orientation: c, setTabMap: l, tabActivationDirection: u } = tn(), [f, p] = J.useState(0), [m, h] = J.useState(null), g = J.useRef(/* @__PURE__ */ new Set()), _ = J.useRef(/* @__PURE__ */ new Set()), v = J.useRef(null);
	S(() => {
		if (typeof ResizeObserver > "u") return;
		let e = new ResizeObserver(() => {
			g.current.forEach((e) => {
				e();
			});
		});
		return v.current = e, m && e.observe(m), _.current.forEach((t) => {
			e.observe(t);
		}), () => {
			e.disconnect(), v.current = null;
		};
	}, [m]);
	let y = O((e) => (g.current.add(e), () => {
		g.current.delete(e);
	})), b = O((e) => (_.current.add(e), v.current?.observe(e), () => {
		_.current.delete(e), v.current?.unobserve(e);
	})), x = {
		orientation: c,
		tabActivationDirection: u
	}, C = {
		"aria-orientation": c === "vertical" ? "vertical" : void 0,
		role: "tablist"
	}, w = J.useMemo(() => ({
		activateOnFocus: n,
		registerIndicatorUpdateListener: y,
		registerTabResizeObserverElement: b,
		tabsListElement: m
	}), [
		n,
		y,
		b,
		m
	]);
	return /*#__PURE__*/ Y(sn.Provider, {
		value: w,
		children: /*#__PURE__*/ Y(d, {
			render: a,
			className: r,
			style: o,
			state: x,
			refs: [t, h],
			props: [C, s],
			stateAttributesMapping: $,
			highlightedIndex: f,
			enableHomeAndEndKeys: !0,
			loopFocus: i,
			orientation: c,
			onHighlightedIndexChange: p,
			onMapChange: l,
			disabledIndices: T
		})
	});
});
process.env.NODE_ENV !== "production" && (ii.displayName = "TabsList");
// ../ui-foundation/src/lib/adopted/ShadcnTabs.tsx
function ai({ className: e, orientation: t = "horizontal", ...n }) {
	return /* @__PURE__ */ Y(rn, {
		"data-pc-ui": "",
		"data-slot": "tabs",
		orientation: t,
		"data-orientation": t,
		className: (t) => m("pc-shadcn-tabs gap-2 group/tabs flex data-[orientation=horizontal]:flex-col", typeof e == "function" ? e(t) : e),
		...n
	});
}
var oi = f("rounded-[var(--pc-radius-button)] p-1 group-data-[orientation=horizontal]/tabs:h-9 data-[variant=line]:rounded-none group-data-[orientation=vertical]/tabs:rounded-2xl group/tabs-list inline-flex w-fit items-center justify-center text-[var(--pc-color-foreground-muted)] group-data-[orientation=vertical]/tabs:h-fit group-data-[orientation=vertical]/tabs:flex-col", {
	variants: { variant: {
		default: " bg-[var(--pc-tabs-muted)]",
		line: " gap-1 bg-transparent"
	} },
	defaultVariants: { variant: "default" }
});
function si({ className: e, variant: t = "default", ...n }) {
	return /* @__PURE__ */ Y(ii, {
		"data-pc-ui": "",
		"data-slot": "tabs-list",
		"data-variant": t,
		className: (n) => m(oi({ variant: t }), typeof e == "function" ? e(n) : e),
		...n
	});
}
function ci({ className: e, ...t }) {
	return /* @__PURE__ */ Y(ln, {
		"data-pc-ui": "",
		"data-slot": "tabs-trigger",
		className: (t) => m("gap-2 rounded-[var(--pc-radius-button)] border border-transparent! px-3 py-1 text-sm font-medium group-data-[orientation=vertical]/tabs:px-3 group-data-[orientation=vertical]/tabs:py-1.5 group-data-[orientation=vertical]/tabs:rounded-2xl has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2 [&_svg:not([class*=size-])]:size-4 relative inline-flex h-[calc(100%-1px)] flex-1 items-center justify-center whitespace-nowrap text-[color-mix(in_srgb,var(--pc-resolved-theme-foreground)_60%,transparent)] transition-colors duration-[var(--pc-motion-duration-control,100ms)] motion-reduce:transition-none group-data-[orientation=vertical]/tabs:w-full group-data-[orientation=vertical]/tabs:justify-start hover:text-[var(--pc-resolved-theme-foreground)] focus-visible:border-[var(--pc-color-input-focus-ring)] focus-visible:ring-[3px] focus-visible:ring-[var(--pc-color-input-focus-ring)] focus-visible:outline-1 focus-visible:outline-[var(--pc-color-input-focus-ring)] disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0", "group-data-[variant=line]/tabs-list:bg-transparent group-data-[variant=line]/tabs-list:data-active:bg-transparent", "data-active:bg-[var(--pc-tabs-active-background)] data-active:text-[var(--pc-resolved-theme-foreground)] data-active:border-[var(--pc-tabs-active-border)]", "after:absolute after:bg-[var(--pc-resolved-theme-foreground)] after:opacity-0 after:transition-opacity after:duration-[var(--pc-motion-duration-disclosure,160ms)] motion-reduce:after:transition-none group-data-[orientation=horizontal]/tabs:after:inset-x-0 group-data-[orientation=horizontal]/tabs:after:bottom-[-5px] group-data-[orientation=horizontal]/tabs:after:h-0.5 group-data-[orientation=vertical]/tabs:after:inset-y-0 group-data-[orientation=vertical]/tabs:after:-right-1 group-data-[orientation=vertical]/tabs:after:w-0.5 group-data-[variant=line]/tabs-list:data-active:after:opacity-100", typeof e == "function" ? e(t) : e),
		...t
	});
}
var li = dr;
// ../ui-foundation/src/workspace-tab-rail.tsx
function ui({ tabs: t, value: n, label: r, inset: i = !1, presentation: a = "default", layout: o = "content", scrollRecords: s = !1, wrapLabels: c = !1, viewportRef: u, listAttributes: d, onClose: f, actions: p, children: m }) {
	let h = a === "browser", g = s || h && o === "content", _ = (t) => /* @__PURE__ */ X("div", {
		"data-pc-ui": "",
		role: "presentation",
		"data-slot": "workspace-tab",
		className: B("relative flex", c ? "items-stretch" : "items-center", s && "h-10", s && t.closable && "shrink-0", h ? "min-w-0 max-w-44" : "h-full max-w-56 shrink-0"),
		children: [/* @__PURE__ */ X(ci, {
			"data-pc-ui": "",
			value: t.value,
			disabled: t.disabled,
			"aria-label": t.label,
			"aria-busy": t.labelLoading || void 0,
			title: t.description ?? t.label,
			onKeyDown: (e) => {
				e.key === "Delete" && t.closable && !t.busy && f && (e.preventDefault(), f(t.value));
			},
			className: B("min-w-0 focus-visible:ring-inset focus-visible:outline-offset-[-3px]", c ? "h-auto text-center whitespace-normal" : "h-full", h ? B("justify-start rounded-none", t.closable && f && "pe-8") : B(i ? "min-h-10" : M("lg"), t.closable && f && (i ? "pr-7" : "pr-10"))),
			children: [
				t.icon,
				t.labelLoading ? /* @__PURE__ */ Y(w, {
					size: "xs",
					tone: "muted",
					fadeInMs: 0
				}) : /* @__PURE__ */ Y("span", {
					"data-pc-ui": "",
					className: c ? "min-w-0 wrap-anywhere" : "min-w-3 truncate",
					children: t.labelContent ?? t.label
				}),
				t.badge,
				t.busy && /* @__PURE__ */ Y("span", {
					"data-pc-ui": "",
					role: "status",
					"aria-label": "Action in progress",
					className: "size-1.5 shrink-0 rounded-full bg-current"
				}),
				g && t.value === n && /* @__PURE__ */ Y("span", {
					"data-pc-ui": "",
					"aria-hidden": "true",
					"data-slot": "tabs-indicator",
					className: "pointer-events-none absolute inset-x-0 bottom-0 h-0.5 bg-[var(--pc-internal-tab-rail-indicator,var(--pc-resolved-theme-foreground))]"
				})
			]
		}), t.closable && f && /* @__PURE__ */ Y(L, {
			type: "button",
			appearance: "ghost",
			variant: "neutral",
			size: h ? "xs" : "2xs",
			iconOnly: !0,
			leadingIcon: /* @__PURE__ */ Y(e, {}),
			className: h ? "absolute end-1.5 rounded-none" : "absolute right-0.5",
			"data-slot": h ? "workspace-tab-close" : void 0,
			label: `Close ${t.label}`,
			tabIndex: t.value === n ? 0 : -1,
			disabled: t.busy,
			onClick: () => {
				f(t.value);
			}
		})]
	}, t.value), v = /* @__PURE__ */ Y("div", {
		"data-pc-ui": "",
		ref: u,
		className: B("pc-workspace-tab-viewport flex min-w-0 flex-1 items-stretch", h ? "w-full overflow-hidden" : "overflow-x-auto scroll-fade-x", i && !h && "px-2"),
		children: /* @__PURE__ */ Y(si, {
			...d,
			"data-pc-ui": "",
			variant: "line",
			"aria-label": r,
			activateOnFocus: !1,
			className: B("pc-workspace-tab-list relative shrink-0 justify-start p-0", d?.className, h ? B("w-full min-w-0", c ? "min-h-10 group-data-[orientation=horizontal]/tabs:h-auto" : "group-data-[orientation=horizontal]/tabs:h-10") : "group-data-[orientation=horizontal]/tabs:h-auto", !h && !i && "w-max min-w-full"),
			children: s ? /* @__PURE__ */ X(et, { children: [/* @__PURE__ */ Y("div", {
				"data-pc-ui": "",
				"data-slot": "workspace-tab-permanent",
				className: "flex min-w-0 max-w-[50%] shrink-0 self-start",
				children: t.filter((e) => !e.closable).map(_)
			}), t.some((e) => e.closable) && /* @__PURE__ */ Y("div", {
				"data-pc-ui": "",
				"data-slot": "workspace-tab-records",
				tabIndex: -1,
				className: "pc-workspace-tab-viewport max-h-10 min-w-0 flex-1 overflow-x-auto overflow-y-hidden overscroll-x-contain scroll-fade-x",
				children: /* @__PURE__ */ Y("div", {
					"data-pc-ui": "",
					"data-slot": "workspace-tab-record-list",
					className: "flex w-max min-w-full",
					children: t.filter((e) => e.closable).map(_)
				})
			})] }) : /* @__PURE__ */ X(et, { children: [t.map(_), !g && /* @__PURE__ */ Y(li, {
				"data-pc-ui": "",
				"data-slot": "tabs-indicator",
				className: "pc-workspace-tab-indicator pointer-events-none absolute bottom-0 left-0 h-0.5 bg-[var(--pc-internal-tab-rail-indicator,var(--pc-resolved-theme-foreground))]"
			})] })
		})
	});
	return /* @__PURE__ */ X("div", {
		"data-pc-ui": "",
		"data-slot": "workspace-tabs",
		"data-presentation": h ? a : void 0,
		"data-layout": o === "equal" ? o : void 0,
		className: B("flex min-w-0 shrink-0 items-stretch border-b border-[var(--pc-color-border)] bg-[var(--pc-color-sidebar,var(--pc-resolved-theme-surface))]", !s && "[&_[data-slot=scroll-area-scrollbar]]:hidden"),
		children: [
			s ? v : /* @__PURE__ */ Y(l, {
				className: "min-w-0 flex-1",
				orientation: "horizontal",
				viewportFill: !1,
				children: v
			}),
			p && /* @__PURE__ */ Y("div", {
				"data-pc-ui": "",
				"data-slot": "workspace-tab-utilities",
				className: "flex shrink-0 items-center gap-2 px-3",
				children: p
			}),
			m
		]
	});
}
// ../cashier-ui/src/MethodSwitcherView.tsx
var di = "var(--pc-color-payment-method-switcher-indicator,var(--pc-color-payment-method-switcher-background-active,var(--pc-resolved-theme-action-background)))", ea = B("text-[var(--pc-color-payment-method-switcher-foreground-active,var(--pc-resolved-theme-action-foreground))]", "hover:text-[var(--pc-color-payment-method-switcher-foreground-hover,var(--pc-color-payment-method-switcher-foreground-active,var(--pc-resolved-theme-action-foreground)))]"), ta = B("text-[var(--pc-color-payment-method-switcher-foreground,var(--pc-color-foreground-muted))]", "hover:text-[var(--pc-color-payment-method-switcher-foreground-hover,var(--pc-resolved-theme-foreground))]"), na = B("min-w-0 rounded-[var(--pc-radius-full)] whitespace-normal wrap-anywhere", "cursor-pointer text-center transition-colors motion-reduce:transition-none", "focus-visible:z-10 focus-visible:outline-solid focus-visible:outline-2", "focus-visible:outline-[var(--pc-color-input-focus-ring)]", "disabled:cursor-not-allowed disabled:opacity-60", "[font-family:var(--pc-font-button-family,inherit)] [font-weight:var(--pc-font-button-weight,500)]", "[letter-spacing:var(--pc-font-button-letter-spacing,normal)] [font-size-adjust:var(--pc-font-size-adjust,none)]", M("xs"), "@max-sm:px-[var(--pc-space-button-padding-x,0.25rem)]", q("sm", !1, "2xl"));
function ra({ method: e, options: t, onSelect: n, label: r, disabled: i = !1, interactivePrompts: a = !1, alignPromptSpacing: s = !1, showSwitcher: c = !0, balance: l, attributes: d = oe, renderControl: f }) {
	let p = de(null), m = s ? "pbs-[var(--pc-resolved-space-inset-compact,0.5rem)] pbe-[var(--pc-resolved-space-stack-gap,0.75rem)]" : "py-[var(--pc-resolved-space-inset-compact,0.5rem)]", h = o(p), g = (e) => f?.(e) ?? e, _ = (r) => {
		let a = t.find((e) => e.value === r);
		!i && a && a.value !== e && n(a.value);
	};
	if (!c) {
		if (!l) return null;
		let e = d("method-switcher-balance-only");
		return /* @__PURE__ */ Y("div", {
			"data-pc-ui": "",
			...e,
			className: B(e.className, "flex min-h-[3.25rem] w-full items-center justify-end", m),
			children: l
		});
	}
	if (!l) {
		let n = d("method-switcher-tabs");
		return g(/* @__PURE__ */ Y("fieldset", {
			ref: (e) => {
				p.current = e;
			},
			"data-pc-ui": "",
			disabled: i,
			className: B("pc-cashier-method-tab-rail min-w-0", s && "mbe-[var(--pc-resolved-space-stack-gap,0.75rem)]", a && !s && "mbe-[var(--pc-resolved-space-stack-gap-compact,0.5rem)] @md:mbe-[var(--pc-resolved-space-stack-gap,1rem)]"),
			children: /* @__PURE__ */ Y(u, {
				direction: h,
				children: /* @__PURE__ */ Y(ai, {
					"data-pc-ui": "",
					value: e,
					onValueChange: _,
					className: "contents",
					children: /* @__PURE__ */ Y(ui, {
						tabs: t.map((e) => ({
							...e,
							disabled: i
						})),
						value: e,
						label: r,
						presentation: "browser",
						layout: "equal",
						wrapLabels: !0,
						listAttributes: n
					})
				})
			})
		}));
	}
	let v = d("method-switcher-top-menu"), y = d("method-switcher-control"), b = d("method-switcher-balance");
	return /* @__PURE__ */ X("div", {
		"data-pc-ui": "",
		...v,
		ref: (e) => {
			p.current = e;
		},
		className: B(v.className, "flex w-full flex-wrap items-center justify-between gap-x-[var(--pc-resolved-space-inline-gap-compact,0.5rem)] gap-y-[var(--pc-resolved-space-stack-gap,1rem)] @sm:gap-x-[var(--pc-resolved-space-inline-gap,1rem)]", m),
		children: [/* @__PURE__ */ Y("div", {
			"data-pc-ui": "",
			...y,
			className: B(y.className, "min-w-0 flex-[1_1_max-content]"),
			children: g(/* @__PURE__ */ Y(u, {
				direction: h,
				children: /* @__PURE__ */ Y(dt, {
					value: e,
					onValueChange: _,
					"aria-label": r,
					disabled: i,
					"data-switcher-host": "true",
					"data-switcher-mode": "full",
					className: "inline-grid max-w-full auto-cols-fr grid-flow-col gap-0.5 rounded-[var(--pc-radius-full)] border border-[var(--pc-color-payment-method-switcher-border,var(--pc-color-border-weaker))] p-1",
					style: { "--_pc-method-switcher-indicator": di },
					children: t.map((t) => {
						let n = t.value === e;
						return /* @__PURE__ */ Y(en, {
							value: t.value,
							disabled: i,
							nativeButton: !0,
							render: /* @__PURE__ */ Y("button", {
								"data-pc-ui": "",
								type: "button"
							}),
							"data-theme": n ? "primary" : void 0,
							className: B(na, n ? B(ea, "[background:var(--_pc-method-switcher-indicator)]") : B(ta, "[background:var(--pc-color-payment-method-switcher-background,transparent)]", "hover:[background:var(--pc-color-payment-method-switcher-background-hover,var(--pc-color-border-weakest))]")),
							children: t.labelContent ?? t.label
						}, t.value);
					})
				})
			}))
		}), /* @__PURE__ */ Y("div", {
			"data-pc-ui": "",
			...b,
			className: B(b.className, "flex min-w-0 max-w-full items-center"),
			children: l
		})]
	});
}
export { ut as n, at as r, ra as t };
