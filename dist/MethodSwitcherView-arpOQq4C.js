/* CASHIER_CORE_CRYPTO_SELECT=0 */
import { V as e, t, vn as n, yn as r } from "./CSPContext-jfok9xnc.js";
import { A as i, B as a, F as o, I as s, O as c, P as l, j as u, r as d, w as f, z as p } from "./CircularProgress-DVCsKxVh.js";
import { Ai as m, D as h, Dr as g, Fr as _, Ir as v, Mi as y, Mr as b, N as x, Oi as S, Pi as C, Rr as w, Si as T, Ti as E, Wn as D, Yr as ee, Yt as O, _ as k, a as A, ai as j, ar as M, bn as te, c as N, fi as P, i as F, jr as I, ki as L, kr as R, m as z, mt as B, pi as V, s as H, ti as ne, v as U, wi as W, x as G, yn as K, zi as q, zr as re } from "./useCopyToClipboard-BWwe7RKP.js";
import { A as ie, D as ae, p as oe } from "./PaymentAccordionView-DAtd8gl9.js";
import { a as se } from "./uiTheme-DR0kLFuk.js";
import * as J from "react";
import { Children as ce, forwardRef as le, isValidElement as ue, useRef as de } from "react";
import { Fragment as et, jsx as Y, jsxs as X } from "react/jsx-runtime";
// ../ui-foundation/src/lib/SegmentedBadge.tsx
var Z = le(function({ className: e, ...t }, n) {
	return /* @__PURE__ */ Y("span", {
		...t,
		ref: n,
		"data-pc-ui": "",
		"data-slot": "segmented-badge-segment",
		className: L("relative inline-flex min-w-0 items-center gap-1 px-2 py-0.5 empty:hidden [overflow-wrap:anywhere] [&_svg]:pointer-events-none [&_svg]:shrink-0", e)
	});
});
function tt({ segments: e, className: t, ...n }) {
	let r = ce.toArray(e).filter((e) => e !== "");
	return r.length ? /* @__PURE__ */ Y(ie, {
		...n,
		"data-segmented-badge": "",
		className: L("h-auto min-h-5 max-w-full min-w-0 shrink gap-0 p-0 whitespace-normal", "[&>[data-slot=segmented-badge-segment]:not(:empty)~[data-slot=segmented-badge-segment]:not(:empty)]:before:absolute", "[&>[data-slot=segmented-badge-segment]:not(:empty)~[data-slot=segmented-badge-segment]:not(:empty)]:before:start-0", "[&>[data-slot=segmented-badge-segment]:not(:empty)~[data-slot=segmented-badge-segment]:not(:empty)]:before:top-1/2", "[&>[data-slot=segmented-badge-segment]:not(:empty)~[data-slot=segmented-badge-segment]:not(:empty)]:before:-translate-y-1/2", "[&>[data-slot=segmented-badge-segment]:not(:empty)~[data-slot=segmented-badge-segment]:not(:empty)]:before:h-3", "[&>[data-slot=segmented-badge-segment]:not(:empty)~[data-slot=segmented-badge-segment]:not(:empty)]:before:border-s", "[&>[data-slot=segmented-badge-segment]:not(:empty)~[data-slot=segmented-badge-segment]:not(:empty)]:before:border-[var(--pc-color-border)]", "[&>[data-slot=segmented-badge-segment]:not(:empty)~[data-slot=segmented-badge-segment]:not(:empty)]:before:content-[\"\"]", t),
		children: r.map((e, t) => ue(e) && e.type === Z ? e : /* @__PURE__ */ Y(Z, { children: e }, ue(e) ? e.key ?? t : t))
	}) : null;
}
// ../../node_modules/@base-ui/react/utils/getCssDimensions.mjs
function nt(e) {
	let t = b(e), n = parseFloat(t.width) || 0, r = parseFloat(t.height) || 0, i = w(e), a = i ? e.offsetWidth : n, o = i ? e.offsetHeight : r;
	return (O(n) !== a || O(r) !== o) && (n = a, r = o), {
		width: n,
		height: r
	};
}
// ../ui-foundation/src/lib/ButtonLink.tsx
var rt = le(function({ label: e, variant: t = "primary", appearance: n = "solid", size: r = "md", fullWidth: i, className: a, ...o }, s) {
	let { variant: c, appearance: l } = h(t, n), u = H(r, "md");
	return /* @__PURE__ */ Y("a", {
		"data-pc-ui": "",
		...o,
		ref: s,
		"data-theme": G(c),
		"data-pc-appearance": l,
		className: L(N, se("button"), z(l), k(u.base), ...A.map((e) => u[e] && U(u[e], !1, e)), i && "w-full min-w-0 whitespace-normal [overflow-wrap:anywhere]", a),
		children: /* @__PURE__ */ Y("span", {
			"data-pc-ui": "",
			className: "relative z-[1] inline-flex items-center justify-center",
			children: e
		})
	});
}), it = "h-3.5 w-3.5 shrink-0";
function at({ balance: e = "€1,340", bonusBalance: t = "€100", balanceIcon: n = /* @__PURE__ */ Y(M, {
	strokeWidth: D,
	className: it,
	"aria-hidden": "true",
	"data-testid": "cashier-preview-coins-icon"
}), bonusIcon: r = /* @__PURE__ */ Y(ae, { className: it }), ariaLabel: i = "Balance and bonus balance", testId: a, rootAttributes: o, balanceRowAttributes: s, balanceValueAttributes: c, bonusRowAttributes: l, bonusValueAttributes: u }) {
	let d = e !== null, f = t !== null;
	return /* @__PURE__ */ Y(tt, {
		variant: "secondary",
		render: /* @__PURE__ */ Y("div", { "data-pc-ui": "" }),
		id: o?.id,
		className: S(o?.className, "pc-ui__cashier-user-balance-chip min-h-8 rounded-[var(--pc-radius-tag,var(--pc-radius-2xl))]", "border-[var(--pc-color-border)] text-sm font-medium"),
		"data-pc-slot": o?.["data-pc-slot"],
		"data-pc-slug": o?.["data-pc-slug"],
		"data-pc-part": o?.["data-pc-part"],
		role: "group",
		"aria-label": i,
		"data-testid": o?.["data-testid"] ?? a,
		segments: [d ? /* @__PURE__ */ X(Z, {
			id: s?.id,
			className: S(s?.className, "inline-flex min-w-0 items-center gap-1"),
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
			className: S(l?.className, "inline-flex min-w-0 items-center gap-1"),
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
var ot = "w-full whitespace-normal text-center break-words [overflow-wrap:anywhere]", st = "inline-flex min-h-10 w-full items-center justify-center px-2 text-center text-sm font-medium leading-snug text-[var(--pc-color-foreground-muted)] break-words [overflow-wrap:anywhere]", ct = S(st, "underline decoration-[var(--pc-color-foreground-muted)] underline-offset-4 transition-colors hover:text-[var(--pc-resolved-theme-foreground)] focus-visible:outline-none focus-visible:ring-[length:var(--pc-size-button-focus-ring,3px)] focus-visible:ring-[var(--pc-color-button-focus-ring,var(--pc-color-input-focus-ring))]");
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
	}) : /* @__PURE__ */ Y(F, {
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
		className: S(r("summary-actions").className, "pc-geometry grid w-full gap-x-[var(--pc-space-summary-actions-gap,var(--pc-resolved-space-inline-gap-spacious,0.75rem))] gap-y-[var(--pc-space-summary-actions-gap,var(--pc-resolved-space-stack-gap,0.75rem))]", e === "stack" && "grid-cols-1"),
		style: e === "row" ? { gridTemplateColumns: `repeat(${String(t.length)}, minmax(0, 1fr))` } : void 0,
		children: t.map((e) => /* @__PURE__ */ Y("div", {
			"data-pc-ui": "",
			"data-slot": "summary-action",
			"data-summary-action-id": e.id,
			className: S(r("summary-action", { slug: e.id }).className, "flex min-w-0 justify-center"),
			children: /* @__PURE__ */ Y(lt, {
				item: e,
				onActivate: n
			})
		}, e.id))
	});
}
// ../ui-foundation/src/lib/adopted/ShadcnRadioGroup.tsx
function dt({ className: e, ...t }) {
	return /* @__PURE__ */ Y(l, {
		...t,
		"data-slot": "radio-group",
		className: (t) => L("grid gap-3", typeof e == "function" ? e(t) : e)
	});
}
function en(e) {
	return /* @__PURE__ */ Y(u, {
		...e,
		"data-slot": "radio-group-item"
	});
}
// ../../node_modules/@base-ui/react/tabs/root/TabsRootContext.mjs
var Q = /*#__PURE__*/ J.createContext(void 0);
process.env.NODE_ENV !== "production" && (Q.displayName = "TabsRootContext");
function tn() {
	let e = J.useContext(Q);
	if (e === void 0) throw Error(process.env.NODE_ENV === "production" ? q(64) : "Base UI: TabsRootContext is missing. Tabs parts must be placed within <Tabs.Root>.");
	return e;
}
// ../../node_modules/@base-ui/react/tabs/root/TabsRootDataAttributes.mjs
var nn = "data-activation-direction", $ = { tabActivationDirection: (e) => ({ [nn]: e }) }, rn = /*#__PURE__*/ J.forwardRef(function(e, t) {
	let { className: i, defaultValue: a = 0, onValueChange: o, orientation: s = "horizontal", render: c, value: l, style: u, ...d } = e, f = e.defaultValue !== void 0, p = J.useRef([]), [h, g] = J.useState(() => /* @__PURE__ */ new Map()), [_, v] = r({
		controlled: l,
		default: a,
		name: "Tabs",
		state: "value"
	}), y = l !== void 0, [b, x] = J.useState(() => /* @__PURE__ */ new Map()), S = J.useRef(void 0), C = J.useCallback((e) => an(b, e), [b]), [w, T] = J.useState(() => ({
		previousValue: _,
		tabActivationDirection: "none"
	})), { previousValue: D, tabActivationDirection: O } = w, k = O, A = !1;
	D !== _ && (k = on(D, _, s, b), A = D != null && _ != null && C(_) == null);
	let M = A ? D : _, te = D !== M || O !== k;
	W(() => {
		te && T({
			previousValue: M,
			tabActivationDirection: k
		});
	}, [
		M,
		te,
		k
	]);
	let N = E((e, t) => {
		t.activationDirection = on(_, e, s, b), o?.(e, t), t.isCanceled || v(e);
	}), F = E((e, t) => {
		o?.(e, ee(t, void 0, void 0, { activationDirection: "none" }));
	}), I = E((e, t) => (g((n) => {
		let r = new Map(n);
		return r.set(e, t), r;
	}), () => {
		g((n) => {
			if (n.get(e) !== t) return n;
			let r = new Map(n);
			return r.delete(e), r;
		});
	})), L = J.useCallback((e) => h.get(e), [h]), R = J.useCallback((e) => {
		for (let t of b.values()) if (e === t.value) return t.id;
	}, [b]), z = J.useMemo(() => ({
		getTabElementBySelectedValue: C,
		getTabIdByPanelValue: R,
		getTabPanelIdByValue: L,
		onValueChange: N,
		orientation: s,
		registerMountedTabPanel: I,
		setTabMap: x,
		tabActivationDirection: k,
		value: _
	}), [
		C,
		R,
		L,
		N,
		s,
		I,
		x,
		k,
		_
	]), B = J.useMemo(() => {
		for (let e of b.values()) if (e.value === _) return e;
	}, [b, _]), V = J.useMemo(() => {
		for (let e of b.values()) if (!e.disabled) return e.value;
	}, [b]), H = J.useRef(!f), U = J.useRef(a), G = J.useRef(f), K = J.useRef(!1);
	W(() => {
		if (y) return;
		function e(e, t) {
			v(e), T({
				previousValue: e,
				tabActivationDirection: "none"
			}), F(e, t), H.current = !1;
		}
		if (b.size === 0) {
			K.current && _ !== null && !S.current?.isConnected && e(null, P);
			return;
		}
		K.current = !0, S.current = b.keys().next().value;
		let t = B?.disabled, n = B == null && _ !== null;
		if (!t && _ === U.current && (G.current = !1), G.current && t && _ === U.current) return;
		let r = H.current;
		if (t || n) {
			let n = V ?? null;
			if (_ === n) {
				H.current = !1;
				return;
			}
			let i = P;
			r ? i = j : t && (i = ne), e(n, i);
		} else r && B != null && (F(_, j), H.current = !1);
	}, [
		V,
		y,
		F,
		B,
		v,
		b,
		_
	]);
	let q = m("div", e, {
		state: {
			orientation: s,
			tabActivationDirection: k
		},
		ref: t,
		props: d,
		stateAttributesMapping: $
	});
	return /*#__PURE__*/ Y(Q.Provider, {
		value: z,
		children: /*#__PURE__*/ Y(n, {
			elementsRef: p,
			children: q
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
	if (e === void 0) throw Error(process.env.NODE_ENV === "production" ? q(65) : "Base UI: TabsListContext is missing. TabsList parts must be placed within <Tabs.List>.");
	return e;
}
// ../../node_modules/@base-ui/react/tabs/tab/TabsTab.mjs
var ln = /*#__PURE__*/ J.forwardRef(function(e, t) {
	let { className: n, disabled: r = !1, render: i, value: a, id: o, nativeButton: c = !0, style: l, ...u } = e, { value: d, getTabPanelIdByValue: f, onValueChange: h, orientation: _, tabActivationDirection: v } = tn(), { activateOnFocus: y, registerTabResizeObserverElement: b, tabsListElement: x } = cn(), { highlightedIndex: S, onHighlightedIndexChange: C } = I(), w = T(o), D = J.useMemo(() => ({
		disabled: r,
		id: w,
		value: a
	}), [
		r,
		w,
		a
	]), { compositeProps: O, compositeRef: k, index: A } = p({ metadata: D }), j = a === d, M = J.useRef(!1), N = J.useRef(null), P = E((e) => {
		N.current?.(), N.current = e ? b(e) : null;
	});
	W(() => {
		if (M.current) {
			M.current = !1;
			return;
		}
		if (!(j && A > -1 && S !== A)) return;
		let e = x;
		if (e != null) {
			let t = K(R(e));
			if (t && te(e, t)) return;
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
	let { getButtonProps: F, buttonRef: L } = g({
		disabled: r,
		native: c,
		focusableWhenDisabled: !0
	}), z = f(a), B = J.useRef(!1), H = J.useRef(!1);
	function ne(e) {
		h(a, ee(V, e.nativeEvent, void 0, { activationDirection: "none" }));
	}
	return m("button", e, {
		state: {
			disabled: r,
			active: j,
			orientation: _,
			tabActivationDirection: v
		},
		ref: [
			t,
			L,
			k,
			P
		],
		props: [
			O,
			{
				role: "tab",
				"aria-controls": z,
				"aria-selected": j,
				id: w,
				onClick: function(e) {
					j || r || ne(e);
				},
				onFocus: function(e) {
					j || r || y && (!B.current || H.current) && ne(e);
				},
				onPointerDown: function(e) {
					if (j || r) return;
					B.current = !0, H.current = e.button === 0;
					let t = R(e.currentTarget);
					function n() {
						B.current = !1, H.current = !1, t.removeEventListener("pointerup", n), t.removeEventListener("pointercancel", n);
					}
					t.addEventListener("pointerup", n), t.addEventListener("pointercancel", n);
				},
				[s]: j ? "" : void 0,
				onKeyDownCapture() {
					M.current = !0;
				}
			},
			u,
			F
		],
		stateAttributesMapping: $
	});
});
process.env.NODE_ENV !== "production" && (ln.displayName = "TabsTab");
// ../../node_modules/@base-ui/react/utils/useIsHydrating.mjs
function un() {
	return C;
}
function dn() {
	return !1;
}
function er() {
	return !0;
}
// ../../node_modules/@base-ui/react/internals/PrehydrationScript.mjs
function tr(e) {
	let { script: n } = e, { nonce: r } = t();
	return B(un, dn, er) ? /*#__PURE__*/ Y("script", {
		nonce: r,
		dangerouslySetInnerHTML: { __html: n },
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
	let h = 0, g = 0, _ = 0, v = 0, y = 0, b = 0, x = !1;
	if (u != null && d != null) {
		let e = s(u);
		if (e != null) {
			x = !0;
			let { width: t, height: n } = nt(e), { width: r, height: i } = nt(d), a = e.getBoundingClientRect(), o = d.getBoundingClientRect(), s = r > 0 ? o.width / r : 1, c = i > 0 ? o.height / i : 1, l = ei(e, d);
			h = l.left, _ = l.top;
			let u = (a.left - o.left) / s + d.scrollLeft - d.clientLeft, f = (a.top - o.top) / c + d.scrollTop - d.clientTop, p = ni(e);
			Math.abs(u - p.x - h) <= ur && Math.abs(f - p.y - _) <= ur && (h = u, _ = f), y = t, b = n, g = d.scrollWidth - h - y, v = d.scrollHeight - _ - b;
		}
	}
	let S = x ? {
		left: h,
		right: g,
		top: _,
		bottom: v
	} : null, C = x ? {
		width: y,
		height: b
	} : null, w = x ? {
		[nr]: `${h}px`,
		[rr]: `${g}px`,
		[ir]: `${_}px`,
		[ar]: `${v}px`,
		[or]: `${y}px`,
		[sr]: `${b}px`
	} : void 0, T = m("span", e, {
		state: {
			orientation: c,
			activeTabPosition: S,
			activeTabSize: C,
			tabActivationDirection: l
		},
		ref: t,
		props: [
			{
				role: "presentation",
				style: w,
				hidden: !(x && y > 0 && b > 0)
			},
			o,
			{ suppressHydrationWarning: !0 }
		],
		stateAttributesMapping: lr
	});
	return u == null ? null : /*#__PURE__*/ X(J.Fragment, { children: [T, i && (cr ||= /*#__PURE__*/ Y(tr, { script: "" }))] });
});
process.env.NODE_ENV !== "production" && (dr.displayName = "TabsIndicator");
function ei(e, t) {
	let n = ti(e), r = ti(t), i = n.left - r.left - t.clientLeft, a = n.top - r.top - t.clientTop, o = _(e);
	for (; w(o) && o !== t && !re(o);) i -= o.scrollLeft, a -= o.scrollTop, o = _(o);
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
	let t = v(e).getComputedStyle(e), { x: n, y: r } = f(e, t), i = n, a = r, { translate: o } = t;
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
	let { activateOnFocus: n = !1, className: r, loopFocus: i = !0, render: a, style: s, ...c } = e, { orientation: l, setTabMap: u, tabActivationDirection: d } = tn(), [f, p] = J.useState(0), [m, h] = J.useState(null), g = J.useRef(/* @__PURE__ */ new Set()), _ = J.useRef(/* @__PURE__ */ new Set()), v = J.useRef(null);
	W(() => {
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
	let b = E((e) => (g.current.add(e), () => {
		g.current.delete(e);
	})), x = E((e) => (_.current.add(e), v.current?.observe(e), () => {
		_.current.delete(e), v.current?.unobserve(e);
	})), S = {
		orientation: l,
		tabActivationDirection: d
	}, C = {
		"aria-orientation": l === "vertical" ? "vertical" : void 0,
		role: "tablist"
	}, w = J.useMemo(() => ({
		activateOnFocus: n,
		registerIndicatorUpdateListener: b,
		registerTabResizeObserverElement: x,
		tabsListElement: m
	}), [
		n,
		b,
		x,
		m
	]);
	return /*#__PURE__*/ Y(sn.Provider, {
		value: w,
		children: /*#__PURE__*/ Y(o, {
			render: a,
			className: r,
			style: s,
			state: S,
			refs: [t, h],
			props: [C, c],
			stateAttributesMapping: $,
			highlightedIndex: f,
			enableHomeAndEndKeys: !0,
			loopFocus: i,
			orientation: l,
			onHighlightedIndexChange: p,
			onMapChange: u,
			disabledIndices: y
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
		className: (t) => L("pc-shadcn-tabs gap-2 group/tabs flex data-[orientation=horizontal]:flex-col", typeof e == "function" ? e(t) : e),
		...n
	});
}
var oi = d("rounded-[var(--pc-radius-button)] p-1 group-data-[orientation=horizontal]/tabs:h-9 data-[variant=line]:rounded-none group-data-[orientation=vertical]/tabs:rounded-2xl group/tabs-list inline-flex w-fit items-center justify-center text-[var(--pc-color-foreground-muted)] group-data-[orientation=vertical]/tabs:h-fit group-data-[orientation=vertical]/tabs:flex-col", {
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
		className: (n) => L(oi({ variant: t }), typeof e == "function" ? e(n) : e),
		...n
	});
}
function ci({ className: e, ...t }) {
	return /* @__PURE__ */ Y(ln, {
		"data-pc-ui": "",
		"data-slot": "tabs-trigger",
		className: (t) => L("gap-2 rounded-[var(--pc-radius-button)] border border-transparent! px-3 py-1 text-sm font-medium group-data-[orientation=vertical]/tabs:px-3 group-data-[orientation=vertical]/tabs:py-1.5 group-data-[orientation=vertical]/tabs:rounded-2xl has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2 [&_svg:not([class*=size-])]:size-4 relative inline-flex h-[calc(100%-1px)] flex-1 items-center justify-center whitespace-nowrap text-[color-mix(in_srgb,var(--pc-resolved-theme-foreground)_60%,transparent)] transition-colors duration-[var(--pc-motion-duration-control,100ms)] motion-reduce:transition-none group-data-[orientation=vertical]/tabs:w-full group-data-[orientation=vertical]/tabs:justify-start hover:text-[var(--pc-resolved-theme-foreground)] focus-visible:border-[var(--pc-color-input-focus-ring)] focus-visible:ring-[3px] focus-visible:ring-[var(--pc-color-input-focus-ring)] focus-visible:outline-1 focus-visible:outline-[var(--pc-color-input-focus-ring)] disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0", "group-data-[variant=line]/tabs-list:bg-transparent group-data-[variant=line]/tabs-list:data-active:bg-transparent", "data-active:bg-[var(--pc-tabs-active-background)] data-active:text-[var(--pc-resolved-theme-foreground)] data-active:border-[var(--pc-tabs-active-border)]", "after:absolute after:bg-[var(--pc-resolved-theme-foreground)] after:opacity-0 after:transition-opacity after:duration-[var(--pc-motion-duration-disclosure,160ms)] motion-reduce:after:transition-none group-data-[orientation=horizontal]/tabs:after:inset-x-0 group-data-[orientation=horizontal]/tabs:after:bottom-[-5px] group-data-[orientation=horizontal]/tabs:after:h-0.5 group-data-[orientation=vertical]/tabs:after:inset-y-0 group-data-[orientation=vertical]/tabs:after:-right-1 group-data-[orientation=vertical]/tabs:after:w-0.5 group-data-[variant=line]/tabs-list:data-active:after:opacity-100", typeof e == "function" ? e(t) : e),
		...t
	});
}
var li = dr;
// ../ui-foundation/src/workspace-tab-rail.tsx
function ui({ tabs: t, value: n, label: r, inset: i = !1, presentation: a = "default", layout: o = "content", scrollRecords: s = !1, wrapLabels: l = !1, viewportRef: u, listAttributes: d, onClose: f, actions: p, children: m }) {
	let h = a === "browser", g = s || h && o === "content", _ = (t) => /* @__PURE__ */ X("div", {
		"data-pc-ui": "",
		role: "presentation",
		"data-slot": "workspace-tab",
		className: S("relative flex", l ? "items-stretch" : "items-center", s && "h-10", s && t.closable && "shrink-0", h ? "min-w-0 max-w-44" : "h-full max-w-56 shrink-0"),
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
			className: S("min-w-0 focus-visible:ring-inset focus-visible:outline-offset-[-3px]", l ? "h-auto text-center whitespace-normal" : "h-full", h ? S("justify-start rounded-none", t.closable && f && "pe-8") : S(i ? "min-h-10" : k("lg"), t.closable && f && (i ? "pr-7" : "pr-10"))),
			children: [
				t.icon,
				t.labelLoading ? /* @__PURE__ */ Y(x, {
					size: "xs",
					tone: "muted",
					fadeInMs: 0
				}) : /* @__PURE__ */ Y("span", {
					"data-pc-ui": "",
					className: l ? "min-w-0 wrap-anywhere" : "min-w-3 truncate",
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
		}), t.closable && f && /* @__PURE__ */ Y(F, {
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
		className: S("pc-workspace-tab-viewport flex min-w-0 flex-1 items-stretch", h ? "w-full overflow-hidden" : "overflow-x-auto scroll-fade-x", i && !h && "px-2"),
		children: /* @__PURE__ */ Y(si, {
			...d,
			"data-pc-ui": "",
			variant: "line",
			"aria-label": r,
			activateOnFocus: !1,
			className: S("pc-workspace-tab-list relative shrink-0 justify-start p-0", d?.className, h ? S("w-full min-w-0", l ? "min-h-10 group-data-[orientation=horizontal]/tabs:h-auto" : "group-data-[orientation=horizontal]/tabs:h-10") : "group-data-[orientation=horizontal]/tabs:h-auto", !h && !i && "w-max min-w-full"),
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
		className: S("flex min-w-0 shrink-0 items-stretch border-b border-[var(--pc-color-border)] bg-[var(--pc-color-sidebar,var(--pc-resolved-theme-surface))]", !s && "[&_[data-slot=scroll-area-scrollbar]]:hidden"),
		children: [
			s ? v : /* @__PURE__ */ Y(c, {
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
var di = "var(--pc-color-payment-method-switcher-indicator,var(--pc-color-payment-method-switcher-background-active,var(--pc-resolved-theme-action-background)))", ea = S("text-[var(--pc-color-payment-method-switcher-foreground-active,var(--pc-resolved-theme-action-foreground))]", "hover:text-[var(--pc-color-payment-method-switcher-foreground-hover,var(--pc-color-payment-method-switcher-foreground-active,var(--pc-resolved-theme-action-foreground)))]"), ta = S("text-[var(--pc-color-payment-method-switcher-foreground,var(--pc-color-foreground-muted))]", "hover:text-[var(--pc-color-payment-method-switcher-foreground-hover,var(--pc-resolved-theme-foreground))]"), na = S("min-w-0 rounded-[var(--pc-radius-full)] whitespace-normal wrap-anywhere", "cursor-pointer text-center transition-colors motion-reduce:transition-none", "focus-visible:z-10 focus-visible:outline-solid focus-visible:outline-2", "focus-visible:outline-[var(--pc-color-input-focus-ring)]", "disabled:cursor-not-allowed disabled:opacity-60", "[font-family:var(--pc-font-button-family,inherit)] [font-weight:var(--pc-font-button-weight,500)]", "[letter-spacing:var(--pc-font-button-letter-spacing,normal)] [font-size-adjust:var(--pc-font-size-adjust,none)]", k("xs"), "@max-sm:px-[var(--pc-space-button-padding-x,0.25rem)]", U("sm", !1, "2xl"));
function ra({ method: e, options: t, onSelect: n, label: r, disabled: o = !1, interactivePrompts: s = !1, alignPromptSpacing: c = !1, showSwitcher: l = !0, balance: u, attributes: d = oe, renderControl: f }) {
	let p = de(null), m = c ? "pbs-[var(--pc-resolved-space-inset-compact,0.5rem)] pbe-[var(--pc-resolved-space-stack-gap,0.75rem)]" : "py-[var(--pc-resolved-space-inset-compact,0.5rem)]", h = i(p), g = (e) => f?.(e) ?? e, _ = (r) => {
		let i = t.find((e) => e.value === r);
		!o && i && i.value !== e && n(i.value);
	};
	if (!l) {
		if (!u) return null;
		let e = d("method-switcher-balance-only");
		return /* @__PURE__ */ Y("div", {
			"data-pc-ui": "",
			...e,
			className: S(e.className, "flex min-h-[3.25rem] w-full items-center justify-end", m),
			children: u
		});
	}
	if (!u) {
		let n = d("method-switcher-tabs");
		return g(/* @__PURE__ */ Y("fieldset", {
			ref: (e) => {
				p.current = e;
			},
			"data-pc-ui": "",
			disabled: o,
			className: S("pc-cashier-method-tab-rail min-w-0", c && "mbe-[var(--pc-resolved-space-stack-gap,0.75rem)]", s && !c && "mbe-[var(--pc-resolved-space-stack-gap-compact,0.5rem)] @md:mbe-[var(--pc-resolved-space-stack-gap,1rem)]"),
			children: /* @__PURE__ */ Y(a, {
				direction: h,
				children: /* @__PURE__ */ Y(ai, {
					"data-pc-ui": "",
					value: e,
					onValueChange: _,
					className: "contents",
					children: /* @__PURE__ */ Y(ui, {
						tabs: t.map((e) => ({
							...e,
							disabled: o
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
		className: S(v.className, "flex w-full flex-wrap items-center justify-between gap-x-[var(--pc-resolved-space-inline-gap-compact,0.5rem)] gap-y-[var(--pc-resolved-space-stack-gap,1rem)] @sm:gap-x-[var(--pc-resolved-space-inline-gap,1rem)]", m),
		children: [/* @__PURE__ */ Y("div", {
			"data-pc-ui": "",
			...y,
			className: S(y.className, "min-w-0 flex-[1_1_max-content]"),
			children: g(/* @__PURE__ */ Y(a, {
				direction: h,
				children: /* @__PURE__ */ Y(dt, {
					value: e,
					onValueChange: _,
					"aria-label": r,
					disabled: o,
					"data-switcher-host": "true",
					"data-switcher-mode": "full",
					className: "inline-grid max-w-full auto-cols-fr grid-flow-col gap-0.5 rounded-[var(--pc-radius-full)] border border-[var(--pc-color-payment-method-switcher-border,var(--pc-color-border-weaker))] p-1",
					style: { "--_pc-method-switcher-indicator": di },
					children: t.map((t) => {
						let n = t.value === e;
						return /* @__PURE__ */ Y(en, {
							value: t.value,
							disabled: o,
							nativeButton: !0,
							render: /* @__PURE__ */ Y("button", {
								"data-pc-ui": "",
								type: "button"
							}),
							"data-theme": n ? "primary" : void 0,
							className: S(na, n ? S(ea, "[background:var(--_pc-method-switcher-indicator)]") : S(ta, "[background:var(--pc-color-payment-method-switcher-background,transparent)]", "hover:[background:var(--pc-color-payment-method-switcher-background-hover,var(--pc-color-border-weakest))]")),
							children: t.labelContent ?? t.label
						}, t.value);
					})
				})
			}))
		}), /* @__PURE__ */ Y("div", {
			"data-pc-ui": "",
			...b,
			className: S(b.className, "flex min-w-0 max-w-full items-center"),
			children: u
		})]
	});
}
export { ut as n, at as r, ra as t };
