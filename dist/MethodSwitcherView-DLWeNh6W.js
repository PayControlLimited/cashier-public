/* CASHIER_CORE_CRYPTO_SELECT=0 */
import { Rn as e, et as t, o as n, zn as r } from "./Select-CBMyQb8H.js";
import { r as i } from "./CircularProgress-CwBB5z3G.js";
import { E as a, H as o, M as s, N as c, O as l, P as u, S as d, at as f, k as p, ot as m, st as h, u as g } from "./previewScope-rHyWauPo.js";
import { Ai as _, Br as v, Di as y, Ei as b, Gn as x, Ii as S, Lr as C, Mi as w, Nr as T, P as E, Pi as D, Pr as O, Rr as k, Vi as A, Vr as j, Xt as M, Zr as ee, a as N, ar as P, bn as F, hi as I, ht as L, ji as R, jr as z, kr as B, mi as V, ri as H, si as U, v as W, wi as G, xn as K, y as q } from "./icons-CUFfY5ub.js";
import { E as J, p as Y } from "./PaymentAccordionView-BeMVco8i.js";
import * as X from "react";
import { useRef as te } from "react";
import { jsx as Z, jsxs as Q } from "react/jsx-runtime";
// ../../node_modules/@base-ui/utils/useForcedRerendering.mjs
function ne() {
	let [, e] = X.useState({});
	return X.useCallback(() => {
		e({});
	}, []);
}
// ../../node_modules/@base-ui/react/utils/getCssDimensions.mjs
function re(e) {
	let t = O(e), n = parseFloat(t.width) || 0, r = parseFloat(t.height) || 0, i = v(e), a = i ? e.offsetWidth : n, o = i ? e.offsetHeight : r;
	return (M(n) !== a || M(r) !== o) && (n = a, r = o), {
		width: n,
		height: r
	};
}
// ../cashier-ui/src/BalanceChipView.tsx
var ie = "h-3.5 w-3.5 shrink-0";
function ae({ balance: e = "€1,340", bonusBalance: t = "€100", balanceIcon: n = /* @__PURE__ */ Z(P, {
	strokeWidth: x,
	className: ie,
	"aria-hidden": "true",
	"data-testid": "cashier-preview-coins-icon"
}), bonusIcon: r = /* @__PURE__ */ Z(J, { className: ie }), ariaLabel: i = "Balance and bonus balance", testId: a, rootAttributes: o, balanceRowAttributes: s, balanceValueAttributes: c, bonusRowAttributes: l, bonusValueAttributes: u }) {
	let d = e !== null, f = t !== null;
	return /* @__PURE__ */ Z(m, {
		variant: "secondary",
		render: /* @__PURE__ */ Z("div", { "data-pc-ui": "" }),
		id: o?.id,
		className: _(o?.className, "pc-ui__cashier-user-balance-chip min-h-8 rounded-[var(--pc-radius-tag,var(--pc-radius-2xl))]", "border-[var(--pc-color-border)] text-sm font-medium"),
		"data-pc-slot": o?.["data-pc-slot"],
		"data-pc-slug": o?.["data-pc-slug"],
		"data-pc-part": o?.["data-pc-part"],
		role: "group",
		"aria-label": i,
		"data-testid": o?.["data-testid"] ?? a,
		segments: [d ? /* @__PURE__ */ Q(h, {
			id: s?.id,
			className: _(s?.className, "inline-flex min-w-0 items-center gap-1"),
			"data-pc-slot": s?.["data-pc-slot"],
			"data-pc-slug": s?.["data-pc-slug"],
			"data-pc-part": s?.["data-pc-part"],
			"data-testid": s?.["data-testid"],
			children: [n, /* @__PURE__ */ Z("span", {
				"data-pc-ui": "",
				id: c?.id,
				className: c?.className,
				"data-pc-slot": c?.["data-pc-slot"],
				"data-pc-slug": c?.["data-pc-slug"],
				"data-pc-part": c?.["data-pc-part"],
				"data-testid": c?.["data-testid"],
				children: e
			})]
		}, "balance") : null, f ? /* @__PURE__ */ Q(h, {
			id: l?.id,
			className: _(l?.className, "inline-flex min-w-0 items-center gap-1"),
			"data-pc-slot": l?.["data-pc-slot"],
			"data-pc-slug": l?.["data-pc-slug"],
			"data-pc-part": l?.["data-pc-part"],
			"data-testid": l?.["data-testid"],
			children: [r, /* @__PURE__ */ Z("span", {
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
var oe = "w-full whitespace-normal text-center break-words [overflow-wrap:anywhere]", se = "inline-flex min-h-10 w-full items-center justify-center px-2 text-center text-sm font-medium leading-snug text-[var(--pc-color-foreground-muted)] break-words [overflow-wrap:anywhere]", ce = _(se, "underline decoration-[var(--pc-color-foreground-muted)] underline-offset-4 transition-colors hover:text-[var(--pc-resolved-theme-foreground)] focus-visible:outline-none focus-visible:ring-[length:var(--pc-size-button-focus-ring,3px)] focus-visible:ring-[var(--pc-color-button-focus-ring,var(--pc-color-input-focus-ring))]");
function le({ item: e, onActivate: t }) {
	return e.kind === "text" ? e.link ? /* @__PURE__ */ Z("a", {
		"data-pc-ui": "",
		...e.link,
		className: ce,
		children: e.label
	}) : /* @__PURE__ */ Z("span", {
		"data-pc-ui": "",
		className: se,
		children: e.label
	}) : e.link ? /* @__PURE__ */ Z(g, {
		href: e.link.href,
		target: e.link.target,
		rel: e.link.rel,
		download: e.link.download,
		referrerPolicy: e.link.referrerPolicy,
		label: e.label,
		variant: e.theme,
		size: "lg",
		fullWidth: !0,
		className: oe
	}) : /* @__PURE__ */ Z(N, {
		label: e.label,
		variant: e.theme,
		size: "lg",
		fullWidth: !0,
		className: oe,
		onClick: () => {
			t(e.id);
		}
	});
}
function ue({ layout: e, items: t, onActivate: n, attributes: r = Y }) {
	return /* @__PURE__ */ Z("div", {
		"data-pc-ui": "",
		"data-testid": "cashier-summary-actions",
		"data-slot": "summary-actions",
		"data-layout": e,
		className: _(r("summary-actions").className, "pc-geometry grid w-full gap-x-[var(--pc-space-summary-actions-gap,var(--pc-resolved-space-inline-gap-spacious,0.75rem))] gap-y-[var(--pc-space-summary-actions-gap,var(--pc-resolved-space-stack-gap,0.75rem))]", e === "stack" && "grid-cols-1"),
		style: e === "row" ? { gridTemplateColumns: `repeat(${String(t.length)}, minmax(0, 1fr))` } : void 0,
		children: t.map((e) => /* @__PURE__ */ Z("div", {
			"data-pc-ui": "",
			"data-slot": "summary-action",
			"data-summary-action-id": e.id,
			className: _(r("summary-action", { slug: e.id }).className, "flex min-w-0 justify-center"),
			children: /* @__PURE__ */ Z(le, {
				item: e,
				onActivate: n
			})
		}, e.id))
	});
}
// ../ui-foundation/src/lib/adopted/ShadcnRadioGroup.tsx
function de({ className: e, ...t }) {
	return /* @__PURE__ */ Z(s, {
		...t,
		"data-slot": "radio-group",
		className: (t) => R("grid gap-3", typeof e == "function" ? e(t) : e)
	});
}
function fe(e) {
	return /* @__PURE__ */ Z(p, {
		...e,
		"data-slot": "radio-group-item"
	});
}
// ../../node_modules/@base-ui/react/tabs/root/TabsRootContext.mjs
var pe = /*#__PURE__*/ X.createContext(void 0);
process.env.NODE_ENV !== "production" && (pe.displayName = "TabsRootContext");
function me() {
	let e = X.useContext(pe);
	if (e === void 0) throw Error(process.env.NODE_ENV === "production" ? A(64) : "Base UI: TabsRootContext is missing. Tabs parts must be placed within <Tabs.Root>.");
	return e;
}
// ../../node_modules/@base-ui/react/tabs/root/TabsRootDataAttributes.mjs
var he = "data-activation-direction", $ = { tabActivationDirection: (e) => ({ [he]: e }) }, ge = /*#__PURE__*/ X.forwardRef(function(t, n) {
	let { className: i, defaultValue: a = 0, onValueChange: o, orientation: s = "horizontal", render: c, value: l, style: u, ...d } = t, f = t.defaultValue !== void 0, p = X.useRef([]), [m, h] = X.useState(() => /* @__PURE__ */ new Map()), [g, _] = r({
		controlled: l,
		default: a,
		name: "Tabs",
		state: "value"
	}), v = l !== void 0, [x, S] = X.useState(() => /* @__PURE__ */ new Map()), C = X.useRef(void 0), T = X.useCallback((e) => _e(x, e), [x]), [E, D] = X.useState(() => ({
		previousValue: g,
		tabActivationDirection: "none"
	})), { previousValue: O, tabActivationDirection: k } = E, A = k, j = !1;
	O !== g && (A = ve(O, g, s, x), j = O != null && g != null && T(g) == null);
	let M = j ? O : g, N = O !== M || k !== A;
	b(() => {
		N && D({
			previousValue: M,
			tabActivationDirection: A
		});
	}, [
		M,
		N,
		A
	]);
	let P = y((e, t) => {
		t.activationDirection = ve(g, e, s, x), o?.(e, t), t.isCanceled || _(e);
	}), F = y((e, t) => {
		o?.(e, ee(t, void 0, void 0, { activationDirection: "none" }));
	}), I = y((e, t) => (h((n) => {
		let r = new Map(n);
		return r.set(e, t), r;
	}), () => {
		h((n) => {
			if (n.get(e) !== t) return n;
			let r = new Map(n);
			return r.delete(e), r;
		});
	})), L = X.useCallback((e) => m.get(e), [m]), R = X.useCallback((e) => {
		for (let t of x.values()) if (e === t.value) return t.id;
	}, [x]), z = X.useMemo(() => ({
		getTabElementBySelectedValue: T,
		getTabIdByPanelValue: R,
		getTabPanelIdByValue: L,
		onValueChange: P,
		orientation: s,
		registerMountedTabPanel: I,
		setTabMap: S,
		tabActivationDirection: A,
		value: g
	}), [
		T,
		R,
		L,
		P,
		s,
		I,
		S,
		A,
		g
	]), B = X.useMemo(() => {
		for (let e of x.values()) if (e.value === g) return e;
	}, [x, g]), W = X.useMemo(() => {
		for (let e of x.values()) if (!e.disabled) return e.value;
	}, [x]), G = X.useRef(!f), K = X.useRef(a), q = X.useRef(f), J = X.useRef(!1);
	b(() => {
		if (v) return;
		function e(e, t) {
			_(e), D({
				previousValue: e,
				tabActivationDirection: "none"
			}), F(e, t), G.current = !1;
		}
		if (x.size === 0) {
			J.current && g !== null && !C.current?.isConnected && e(null, V);
			return;
		}
		J.current = !0, C.current = x.keys().next().value;
		let t = B?.disabled, n = B == null && g !== null;
		if (!t && g === K.current && (q.current = !1), q.current && t && g === K.current) return;
		let r = G.current;
		if (t || n) {
			let n = W ?? null;
			if (g === n) {
				G.current = !1;
				return;
			}
			let i = V;
			r ? i = U : t && (i = H), e(n, i);
		} else r && B != null && (F(g, U), G.current = !1);
	}, [
		W,
		v,
		F,
		B,
		_,
		x,
		g
	]);
	let Y = w("div", t, {
		state: {
			orientation: s,
			tabActivationDirection: A
		},
		ref: n,
		props: d,
		stateAttributesMapping: $
	});
	return /*#__PURE__*/ Z(pe.Provider, {
		value: z,
		children: /*#__PURE__*/ Z(e, {
			elementsRef: p,
			children: Y
		})
	});
});
process.env.NODE_ENV !== "production" && (ge.displayName = "TabsRoot");
function _e(e, t) {
	for (let [n, r] of e.entries()) if (t === r.value) return n;
	return null;
}
function ve(e, t, n, r) {
	if (e == null || t == null) return "none";
	let [i, a, o] = n === "horizontal" ? [
		"left",
		"left",
		"right"
	] : [
		"top",
		"up",
		"down"
	], s = _e(r, e), c = _e(r, t);
	if (s == null || c == null) return s !== c && (typeof e == "number" || typeof e == "string") && typeof e == typeof t ? t > e ? o : a : "none";
	let l = s.getBoundingClientRect()[i], u = c.getBoundingClientRect()[i];
	return u < l ? a : u > l ? o : "none";
}
// ../../node_modules/@base-ui/react/tabs/list/TabsListContext.mjs
var ye = /*#__PURE__*/ X.createContext(void 0);
process.env.NODE_ENV !== "production" && (ye.displayName = "TabsListContext");
function be() {
	let e = X.useContext(ye);
	if (e === void 0) throw Error(process.env.NODE_ENV === "production" ? A(65) : "Base UI: TabsListContext is missing. TabsList parts must be placed within <Tabs.List>.");
	return e;
}
// ../../node_modules/@base-ui/react/tabs/tab/TabsTab.mjs
var xe = /*#__PURE__*/ X.forwardRef(function(e, t) {
	let { className: n, disabled: r = !1, render: i, value: a, id: s, nativeButton: c = !0, style: l, ...d } = e, { value: f, getTabPanelIdByValue: p, onValueChange: m, orientation: h, tabActivationDirection: g } = me(), { activateOnFocus: _, registerTabResizeObserverElement: v, tabsListElement: x } = be(), { highlightedIndex: S, onHighlightedIndexChange: C } = T(), E = G(s), D = X.useMemo(() => ({
		disabled: r,
		id: E,
		value: a
	}), [
		r,
		E,
		a
	]), { compositeProps: O, compositeRef: k, index: A } = o({ metadata: D }), j = a === f, M = X.useRef(!1), N = X.useRef(null), P = y((e) => {
		N.current?.(), N.current = e ? v(e) : null;
	});
	b(() => {
		if (M.current) {
			M.current = !1;
			return;
		}
		if (!(j && A > -1 && S !== A)) return;
		let e = x;
		if (e != null) {
			let t = F(z(e));
			if (t && K(e, t)) return;
		}
		r || C(A);
	}, [
		j,
		A,
		S,
		C,
		r,
		x
	]);
	let { getButtonProps: L, buttonRef: R } = B({
		disabled: r,
		native: c,
		focusableWhenDisabled: !0
	}), V = p(a), H = X.useRef(!1), U = X.useRef(!1);
	function W(e) {
		m(a, ee(I, e.nativeEvent, void 0, { activationDirection: "none" }));
	}
	function q(e) {
		j || r || W(e);
	}
	function J(e) {
		j || r || _ && (!H.current || U.current) && W(e);
	}
	function Y(e) {
		if (j || r) return;
		H.current = !0, U.current = e.button === 0;
		let t = z(e.currentTarget);
		function n() {
			H.current = !1, U.current = !1, t.removeEventListener("pointerup", n), t.removeEventListener("pointercancel", n);
		}
		t.addEventListener("pointerup", n), t.addEventListener("pointercancel", n);
	}
	return w("button", e, {
		state: {
			disabled: r,
			active: j,
			orientation: h,
			tabActivationDirection: g
		},
		ref: [
			t,
			R,
			k,
			P
		],
		props: [
			O,
			{
				role: "tab",
				"aria-controls": V,
				"aria-selected": j,
				id: E,
				onClick: q,
				onFocus: J,
				onPointerDown: Y,
				[u]: j ? "" : void 0,
				onKeyDownCapture() {
					M.current = !0;
				}
			},
			d,
			L
		],
		stateAttributesMapping: $
	});
});
process.env.NODE_ENV !== "production" && (xe.displayName = "TabsTab");
// ../../node_modules/@base-ui/react/utils/useIsHydrating.mjs
function Se() {
	return S;
}
function Ce() {
	return !1;
}
function we() {
	return !0;
}
function Te() {
	return L(Se, Ce, we);
}
// ../../node_modules/@base-ui/react/internals/PrehydrationScript.mjs
function Ee(e) {
	let { script: t } = e, { nonce: r } = n();
	return Te() ? /*#__PURE__*/ Z("script", {
		nonce: r,
		dangerouslySetInnerHTML: { __html: t },
		suppressHydrationWarning: !0
	}) : null;
}
// ../../node_modules/@base-ui/react/tabs/indicator/TabsIndicatorCssVars.mjs
var De = "--active-tab-left", Oe = "--active-tab-right", ke = "--active-tab-top", Ae = "--active-tab-bottom", je = "--active-tab-width", Me = "--active-tab-height", Ne, Pe = {
	...$,
	activeTabPosition: () => null,
	activeTabSize: () => null
}, Fe = 2, Ie = /*#__PURE__*/ X.forwardRef(function(e, t) {
	let { className: n, render: r, renderBeforeHydration: i = !1, style: a, ...o } = e, { getTabElementBySelectedValue: s, orientation: c, tabActivationDirection: l, value: u } = me(), { tabsListElement: d, registerIndicatorUpdateListener: f } = be(), p = ne();
	X.useEffect(() => f(p), [f, p]);
	let m = 0, h = 0, g = 0, _ = 0, v = 0, y = 0, b = !1;
	if (u != null && d != null) {
		let e = s(u);
		if (e != null) {
			b = !0;
			let { width: t, height: n } = re(e), { width: r, height: i } = re(d), a = e.getBoundingClientRect(), o = d.getBoundingClientRect(), s = r > 0 ? o.width / r : 1, c = i > 0 ? o.height / i : 1, l = Le(e, d);
			m = l.left, g = l.top;
			let u = (a.left - o.left) / s + d.scrollLeft - d.clientLeft, f = (a.top - o.top) / c + d.scrollTop - d.clientTop, p = ze(e);
			Math.abs(u - p.x - m) <= Fe && Math.abs(f - p.y - g) <= Fe && (m = u, g = f), v = t, y = n, h = d.scrollWidth - m - v, _ = d.scrollHeight - g - y;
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
		[De]: `${m}px`,
		[Oe]: `${h}px`,
		[ke]: `${g}px`,
		[Ae]: `${_}px`,
		[je]: `${v}px`,
		[Me]: `${y}px`
	} : void 0, T = w("span", e, {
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
		stateAttributesMapping: Pe
	});
	return u == null ? null : /*#__PURE__*/ Q(X.Fragment, { children: [T, i && (Ne ||= /*#__PURE__*/ Z(Ee, { script: "" }))] });
});
process.env.NODE_ENV !== "production" && (Ie.displayName = "TabsIndicator");
function Le(e, t) {
	let n = Re(e), r = Re(t), i = n.left - r.left - t.clientLeft, a = n.top - r.top - t.clientTop, o = C(e);
	for (; v(o) && o !== t && !j(o);) i -= o.scrollLeft, a -= o.scrollTop, o = C(o);
	return {
		left: i,
		top: a
	};
}
function Re(e) {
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
function ze(e) {
	let t = k(e).getComputedStyle(e), { x: n, y: r } = d(e, t), i = n, a = r, { translate: o } = t;
	if (o && o !== "none") {
		let t = o.split(" ");
		i += Be(t[0], e.offsetWidth), a += Be(t[1], e.offsetHeight);
	}
	return {
		x: i,
		y: a
	};
}
function Be(e, t) {
	if (!e) return 0;
	let n = parseFloat(e);
	return Number.isFinite(n) ? e.endsWith("%") ? n / 100 * t : n : 0;
}
// ../../node_modules/@base-ui/react/tabs/list/TabsList.mjs
var Ve = /*#__PURE__*/ X.forwardRef(function(e, t) {
	let { activateOnFocus: n = !1, className: r, loopFocus: i = !0, render: a, style: o, ...s } = e, { orientation: l, setTabMap: u, tabActivationDirection: d } = me(), [f, p] = X.useState(0), [m, h] = X.useState(null), g = X.useRef(/* @__PURE__ */ new Set()), _ = X.useRef(/* @__PURE__ */ new Set()), v = X.useRef(null);
	b(() => {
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
	let x = y((e) => (g.current.add(e), () => {
		g.current.delete(e);
	})), S = y((e) => (_.current.add(e), v.current?.observe(e), () => {
		_.current.delete(e), v.current?.unobserve(e);
	})), C = {
		orientation: l,
		tabActivationDirection: d
	}, w = {
		"aria-orientation": l === "vertical" ? "vertical" : void 0,
		role: "tablist"
	}, T = X.useMemo(() => ({
		activateOnFocus: n,
		registerIndicatorUpdateListener: x,
		registerTabResizeObserverElement: S,
		tabsListElement: m
	}), [
		n,
		x,
		S,
		m
	]);
	return /*#__PURE__*/ Z(ye.Provider, {
		value: T,
		children: /*#__PURE__*/ Z(c, {
			render: a,
			className: r,
			style: o,
			state: C,
			refs: [t, h],
			props: [w, s],
			stateAttributesMapping: $,
			highlightedIndex: f,
			enableHomeAndEndKeys: !0,
			loopFocus: i,
			orientation: l,
			onHighlightedIndexChange: p,
			onMapChange: u,
			disabledIndices: D
		})
	});
});
process.env.NODE_ENV !== "production" && (Ve.displayName = "TabsList");
// ../ui-foundation/src/lib/adopted/ShadcnTabs.tsx
function He({ className: e, orientation: t = "horizontal", ...n }) {
	return /* @__PURE__ */ Z(ge, {
		"data-pc-ui": "",
		"data-slot": "tabs",
		orientation: t,
		"data-orientation": t,
		className: (t) => R("pc-shadcn-tabs gap-2 group/tabs flex data-[orientation=horizontal]:flex-col", typeof e == "function" ? e(t) : e),
		...n
	});
}
var Ue = i("rounded-[var(--pc-radius-button)] p-1 group-data-[orientation=horizontal]/tabs:h-9 data-[variant=line]:rounded-none group-data-[orientation=vertical]/tabs:rounded-2xl group/tabs-list inline-flex w-fit items-center justify-center text-[var(--pc-color-foreground-muted)] group-data-[orientation=vertical]/tabs:h-fit group-data-[orientation=vertical]/tabs:flex-col", {
	variants: { variant: {
		default: " bg-[var(--pc-tabs-muted)]",
		line: " gap-1 bg-transparent"
	} },
	defaultVariants: { variant: "default" }
});
function We({ className: e, variant: t = "default", ...n }) {
	return /* @__PURE__ */ Z(Ve, {
		"data-pc-ui": "",
		"data-slot": "tabs-list",
		"data-variant": t,
		className: (n) => R(Ue({ variant: t }), typeof e == "function" ? e(n) : e),
		...n
	});
}
function Ge({ className: e, ...t }) {
	return /* @__PURE__ */ Z(xe, {
		"data-pc-ui": "",
		"data-slot": "tabs-trigger",
		className: (t) => R("gap-2 rounded-[var(--pc-radius-button)] border border-transparent! px-3 py-1 text-sm font-medium group-data-[orientation=vertical]/tabs:px-3 group-data-[orientation=vertical]/tabs:py-1.5 group-data-[orientation=vertical]/tabs:rounded-2xl has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2 [&_svg:not([class*=size-])]:size-4 relative inline-flex h-[calc(100%-1px)] flex-1 items-center justify-center whitespace-nowrap text-[color-mix(in_srgb,var(--pc-resolved-theme-foreground)_60%,transparent)] transition-colors duration-[var(--pc-motion-duration-control,100ms)] motion-reduce:transition-none group-data-[orientation=vertical]/tabs:w-full group-data-[orientation=vertical]/tabs:justify-start hover:text-[var(--pc-resolved-theme-foreground)] focus-visible:border-[var(--pc-color-input-focus-ring)] focus-visible:ring-[3px] focus-visible:ring-[var(--pc-color-input-focus-ring)] focus-visible:outline-1 focus-visible:outline-[var(--pc-color-input-focus-ring)] disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0", "group-data-[variant=line]/tabs-list:bg-transparent group-data-[variant=line]/tabs-list:data-active:bg-transparent", "data-active:bg-[var(--pc-tabs-active-background)] data-active:text-[var(--pc-resolved-theme-foreground)] data-active:border-[var(--pc-tabs-active-border)]", "after:absolute after:bg-[var(--pc-resolved-theme-foreground)] after:opacity-0 after:transition-opacity after:duration-[var(--pc-motion-duration-disclosure,160ms)] motion-reduce:after:transition-none group-data-[orientation=horizontal]/tabs:after:inset-x-0 group-data-[orientation=horizontal]/tabs:after:bottom-[-5px] group-data-[orientation=horizontal]/tabs:after:h-0.5 group-data-[orientation=vertical]/tabs:after:inset-y-0 group-data-[orientation=vertical]/tabs:after:-right-1 group-data-[orientation=vertical]/tabs:after:w-0.5 group-data-[variant=line]/tabs-list:data-active:after:opacity-100", typeof e == "function" ? e(t) : e),
		...t
	});
}
var Ke = Ie;
// ../ui-foundation/src/workspace-tab-rail.tsx
function qe({ tabs: e, value: n, label: r, inset: i = !1, presentation: o = "default", layout: s = "content", wrapLabels: c = !1, viewportRef: l, listAttributes: u, onClose: d, actions: f, children: p }) {
	let m = o === "browser";
	return /* @__PURE__ */ Q("div", {
		"data-pc-ui": "",
		"data-slot": "workspace-tabs",
		"data-presentation": m ? o : void 0,
		"data-layout": s === "equal" ? s : void 0,
		className: "flex min-w-0 shrink-0 items-stretch border-b border-[var(--pc-color-border)] bg-[var(--pc-color-sidebar,var(--pc-resolved-theme-surface))] [&_[data-slot=scroll-area-scrollbar]]:hidden",
		children: [
			/* @__PURE__ */ Z(a, {
				className: "min-w-0 flex-1",
				orientation: "horizontal",
				viewportFill: !1,
				children: /* @__PURE__ */ Z("div", {
					"data-pc-ui": "",
					ref: l,
					className: _("flex min-w-0 flex-1 items-stretch", m ? "w-full overflow-hidden" : "overflow-x-auto scroll-fade-x [scrollbar-width:none]", i && !m && "px-2"),
					children: /* @__PURE__ */ Q(We, {
						...u,
						"data-pc-ui": "",
						variant: "line",
						"aria-label": r,
						activateOnFocus: !1,
						className: _("pc-workspace-tab-list relative shrink-0 justify-start p-0", u?.className, m ? _("w-full min-w-0", c ? "min-h-10 group-data-[orientation=horizontal]/tabs:h-auto" : "group-data-[orientation=horizontal]/tabs:h-10") : "group-data-[orientation=horizontal]/tabs:h-auto", !m && !i && "w-max min-w-full"),
						children: [e.map((e) => /* @__PURE__ */ Q("div", {
							"data-pc-ui": "",
							role: "presentation",
							"data-slot": "workspace-tab",
							className: _("relative flex", c ? "items-stretch" : "items-center", m ? "min-w-0 max-w-44" : "h-full max-w-56 shrink-0"),
							children: [/* @__PURE__ */ Q(Ge, {
								"data-pc-ui": "",
								value: e.value,
								disabled: e.disabled,
								"aria-label": e.label,
								"aria-busy": e.labelLoading || void 0,
								title: e.description ?? e.label,
								onKeyDown: (t) => {
									t.key === "Delete" && e.closable && !e.busy && d && (t.preventDefault(), d(e.value));
								},
								className: _("min-w-0 focus-visible:ring-inset focus-visible:outline-offset-[-3px]", c ? "h-auto text-center whitespace-normal" : "h-full", m ? _("justify-start rounded-none", e.closable && d && "pe-8") : _(i ? "min-h-10" : W("lg"), e.closable && d && (i ? "pr-7" : "pr-10"))),
								children: [
									e.icon,
									e.labelLoading ? /* @__PURE__ */ Z(E, {
										size: "xs",
										tone: "muted",
										fadeInMs: 0
									}) : /* @__PURE__ */ Z("span", {
										"data-pc-ui": "",
										className: c ? "min-w-0 wrap-anywhere" : "min-w-3 truncate",
										children: e.labelContent ?? e.label
									}),
									e.badge,
									e.busy && /* @__PURE__ */ Z("span", {
										"data-pc-ui": "",
										role: "status",
										"aria-label": "Action in progress",
										className: "size-1.5 shrink-0 rounded-full bg-current"
									})
								]
							}), e.closable && d && /* @__PURE__ */ Z(N, {
								type: "button",
								appearance: "ghost",
								variant: "neutral",
								size: m ? "xs" : "2xs",
								iconOnly: !0,
								leadingIcon: /* @__PURE__ */ Z(t, {}),
								className: m ? "absolute end-1.5 rounded-none" : "absolute right-0.5",
								"data-slot": m ? "workspace-tab-close" : void 0,
								label: `Close ${e.label}`,
								tabIndex: e.value === n ? 0 : -1,
								disabled: e.busy,
								onClick: () => {
									d(e.value);
								}
							})]
						}, e.value)), /* @__PURE__ */ Z(Ke, {
							"data-pc-ui": "",
							"data-slot": "tabs-indicator",
							className: "pc-workspace-tab-indicator pointer-events-none absolute bottom-0 left-0 h-0.5 bg-[var(--pc-internal-tab-rail-indicator,var(--pc-resolved-theme-foreground))]"
						})]
					})
				})
			}),
			f && /* @__PURE__ */ Z("div", {
				"data-pc-ui": "",
				"data-slot": "workspace-tab-utilities",
				className: "flex shrink-0 items-center gap-2 px-3",
				children: f
			}),
			p
		]
	});
}
// ../cashier-ui/src/MethodSwitcherView.tsx
var Je = "var(--pc-color-payment-method-switcher-indicator,var(--pc-color-payment-method-switcher-background-active,var(--pc-resolved-theme-action-background)))", Ye = _("text-[var(--pc-color-payment-method-switcher-foreground-active,var(--pc-resolved-theme-action-foreground))]", "hover:text-[var(--pc-color-payment-method-switcher-foreground-hover,var(--pc-color-payment-method-switcher-foreground-active,var(--pc-resolved-theme-action-foreground)))]"), Xe = _("text-[var(--pc-color-payment-method-switcher-foreground,var(--pc-color-foreground-muted))]", "hover:text-[var(--pc-color-payment-method-switcher-foreground-hover,var(--pc-resolved-theme-foreground))]"), Ze = _("min-w-0 rounded-[var(--pc-radius-full)] whitespace-normal wrap-anywhere", "cursor-pointer text-center transition-colors motion-reduce:transition-none", "focus-visible:z-10 focus-visible:outline-solid focus-visible:outline-2", "focus-visible:outline-[var(--pc-color-input-focus-ring)]", "disabled:cursor-not-allowed disabled:opacity-60", "[font-family:var(--pc-font-button-family,inherit)] [font-weight:var(--pc-font-button-weight,500)]", "[letter-spacing:var(--pc-font-button-letter-spacing,normal)] [font-size-adjust:var(--pc-font-size-adjust,none)]", W("xs"), "@max-sm:px-[var(--pc-space-button-padding-x,0.25rem)]", q("sm", !1, "2xl"));
function Qe({ method: e, options: t, onSelect: n, label: r, disabled: i = !1, interactivePrompts: a = !1, alignPromptSpacing: o = !1, showSwitcher: s = !0, balance: c, attributes: u = Y, renderControl: d }) {
	let p = te(null), m = o ? "pbs-[var(--pc-resolved-space-inset-compact,0.5rem)] pbe-[var(--pc-resolved-space-stack-gap,0.75rem)]" : "py-[var(--pc-resolved-space-inset-compact,0.5rem)]", h = l(p), g = (e) => d?.(e) ?? e, v = (r) => {
		let a = t.find((e) => e.value === r);
		!i && a && a.value !== e && n(a.value);
	};
	if (!s) {
		if (!c) return null;
		let e = u("method-switcher-balance-only");
		return /* @__PURE__ */ Z("div", {
			"data-pc-ui": "",
			...e,
			className: _(e.className, "flex min-h-[3.25rem] w-full items-center justify-end", m),
			children: c
		});
	}
	if (!c) {
		let n = u("method-switcher-tabs");
		return g(/* @__PURE__ */ Z("fieldset", {
			ref: (e) => {
				p.current = e;
			},
			"data-pc-ui": "",
			disabled: i,
			className: _("pc-cashier-method-tab-rail min-w-0", o && "mbe-[var(--pc-resolved-space-stack-gap,0.75rem)]", a && !o && "mbe-[var(--pc-resolved-space-stack-gap-compact,0.5rem)] @md:mbe-[var(--pc-resolved-space-stack-gap,1rem)]"),
			children: /* @__PURE__ */ Z(f, {
				direction: h,
				children: /* @__PURE__ */ Z(He, {
					"data-pc-ui": "",
					value: e,
					onValueChange: v,
					className: "contents",
					children: /* @__PURE__ */ Z(qe, {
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
	let y = u("method-switcher-top-menu"), b = u("method-switcher-control"), x = u("method-switcher-balance");
	return /* @__PURE__ */ Q("div", {
		"data-pc-ui": "",
		...y,
		ref: (e) => {
			p.current = e;
		},
		className: _(y.className, "flex w-full flex-wrap items-center justify-between gap-x-[var(--pc-resolved-space-inline-gap-compact,0.5rem)] gap-y-[var(--pc-resolved-space-stack-gap,1rem)] @sm:gap-x-[var(--pc-resolved-space-inline-gap,1rem)]", m),
		children: [/* @__PURE__ */ Z("div", {
			"data-pc-ui": "",
			...b,
			className: _(b.className, "min-w-0 flex-[1_1_max-content]"),
			children: g(/* @__PURE__ */ Z(f, {
				direction: h,
				children: /* @__PURE__ */ Z(de, {
					value: e,
					onValueChange: v,
					"aria-label": r,
					disabled: i,
					"data-switcher-host": "true",
					"data-switcher-mode": "full",
					className: "inline-grid max-w-full auto-cols-fr grid-flow-col gap-0.5 rounded-[var(--pc-radius-full)] border border-[var(--pc-color-payment-method-switcher-border,var(--pc-color-border-weaker))] p-1",
					style: { "--_pc-method-switcher-indicator": Je },
					children: t.map((t) => {
						let n = t.value === e;
						return /* @__PURE__ */ Z(fe, {
							value: t.value,
							disabled: i,
							nativeButton: !0,
							render: /* @__PURE__ */ Z("button", {
								"data-pc-ui": "",
								type: "button"
							}),
							"data-theme": n ? "primary" : void 0,
							className: _(Ze, n ? _(Ye, "[background:var(--_pc-method-switcher-indicator)]") : _(Xe, "[background:var(--pc-color-payment-method-switcher-background,transparent)]", "hover:[background:var(--pc-color-payment-method-switcher-background-hover,var(--pc-color-border-weakest))]")),
							children: t.labelContent ?? t.label
						}, t.value);
					})
				})
			}))
		}), /* @__PURE__ */ Z("div", {
			"data-pc-ui": "",
			...x,
			className: _(x.className, "flex min-w-0 max-w-full items-center"),
			children: c
		})]
	});
}
export { ue as n, ae as r, Qe as t };
