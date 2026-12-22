/* CASHIER_CORE_CRYPTO_SELECT=0 */
import { $t as e, Bt as t, Gt as n, Ht as r, J as i, Jt as a, Kt as o, O as s, Qt as c, T as l, Ut as u, V as d, Vt as f, Wt as p, X as m, Xt as h, Y as g, Yt as _, Z as v, Zt as y, _ as b, _n as x, a as S, an as C, cn as w, d as T, dn as E, en as D, et as O, f as k, fn as A, gn as j, h as M, hn as N, i as P, in as F, l as ee, ln as I, mn as L, n as R, nn as z, nt as B, o as te, pn as ne, q as V, qt as re, rn as H, s as ie, sn as U, t as W, tn as ae, tt as G, u as K, un as oe, v as se, vn as ce, w as le, y as q, yn as ue } from "./CSPContext-jfok9xnc.js";
import { $ as de, Ai as J, An as fe, Ar as pe, B as me, Bi as he, Bn as ge, Ci as _e, Cr as et, Ct as tt, Di as nt, Dn as rt, Dr as it, Dt as at, E as ot, Ei as st, Er as ct, Fi as lt, Fn as ut, Fr as dt, G as ft, Gr as pt, H as mt, Hr as ht, I as gt, In as _t, Ir as en, It as tn, J as nn, K as rn, Kn as an, Kr as on, Kt as sn, Li as cn, Ln as ln, Lr as un, Lt as dn, Mi as fn, Mn as pn, Ni as mn, Nn as hn, Oi as gn, Or as _n, Pi as er, Pn as tr, Pt as nr, Q as rr, Qt as ir, R as ar, Ri as or, Rn as sr, Rr as cr, Rt as lr, Si as ur, Sr as dr, St as fr, Ti as Y, Tr as pr, Tt as mr, U as hr, Un as gr, Ur as _r, Ut as ei, V as ti, Vt as ni, W as ri, Wn as ii, Wr as ai, Wt as oi, X as si, Xt as ci, Y as li, Yr as ui, Z as di, Zr as fi, Zt as pi, _ as mi, _i as hi, _r as gi, _t as _i, a as ea, an as ta, at as na, bi as ra, bn as ia, bt as aa, cn as oa, ct as sa, ei as ca, et as la, ft as ua, gi as da, gt as fa, hr as pa, i as ma, ii as ha, ir as ga, it as _a, ji as eo, jr as to, ki as X, kn as no, kr as ro, kt as io, li as ao, lt as oo, nr as so, nt as co, o as lo, on as uo, ot as fo, pi as po, pr as mo, q as ho, qr as go, qt as _o, ri as es, rt as ts, s as ns, sn as rs, sr as is, st as as, tt as os, ur as ss, ut as cs, v as ls, vr as us, vt as ds, w as fs, wi as ps, x as ms, xn as hs, xr as gs, xt as _s, yn as ec, yr as tc, yt as nc, z as rc, zi as ic, zn as ac, zr as oc } from "./useCopyToClipboard-BWwe7RKP.js";
import { C as sc, S as cc, i as lc, m as uc, p as dc } from "./previewScope-BxjzohO3.js";
import { a as fc } from "./uiTheme-DR0kLFuk.js";
import { t as pc } from "./AlertCircleIcon-D3KI95dn.js";
import { t as mc } from "./ChevronLeftIcon-Beu6EeMy.js";
import * as Z from "react";
import { Fragment as hc, Suspense as gc, cloneElement as _c, createContext as el, createElement as tl, forwardRef as nl, lazy as rl, useCallback as il, useContext as al, useEffect as ol, useId as sl, useLayoutEffect as cl, useMemo as ll, useRef as ul, useState as dl, useSyncExternalStore as fl, version as pl } from "react";
import { Fragment as ml, jsx as Q, jsxs as $ } from "react/jsx-runtime";
import * as hl from "react-dom";
import { flushSync as gl } from "react-dom";
// ../ui-foundation/src/lib/itemRecipes.ts
var _l = "[background:var(--pc-resolved-item-background)] text-[var(--pc-resolved-item-text)] border-[var(--pc-resolved-item-border)] rounded-[var(--pc-resolved-item-radius)]", eu = "hover:[background:var(--pc-resolved-item-background-hover)] hover:text-[var(--pc-resolved-item-text-hover)] active:[background:var(--pc-resolved-item-background-active)] active:text-[var(--pc-resolved-item-text-active)]", tu = "group-hover:[background:var(--pc-resolved-item-background-hover)] group-hover:text-[var(--pc-resolved-item-text-hover)] group-active:[background:var(--pc-resolved-item-background-active)] group-active:text-[var(--pc-resolved-item-text-active)]", nu = "text-[var(--pc-resolved-item-title)] group-hover:text-[var(--pc-resolved-item-text-hover)] group-active:text-[var(--pc-resolved-item-text-active)]", ru = "text-[var(--pc-resolved-item-description)] group-hover:text-[var(--pc-resolved-item-text-hover)] group-active:text-[var(--pc-resolved-item-text-active)]", iu = "outline-2 [outline-style:solid] -outline-offset-2 outline-[var(--pc-resolved-item-border-selected)]";
// ../ui-foundation/src/lib/adopted/nativeInert.ts
function au(e) {
	return Number.parseInt(pl, 10) < 19 ? e ? "true" : void 0 : e;
}
// ../../node_modules/@base-ui/react/separator/Separator.mjs
var ou = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { className: n, render: r, orientation: i = "horizontal", style: a, ...o } = e;
	return J("div", e, {
		state: { orientation: i },
		ref: t,
		props: [{
			role: "separator",
			"aria-orientation": i
		}, o]
	});
});
process.env.NODE_ENV !== "production" && (ou.displayName = "Separator");
// ../../node_modules/@base-ui/react/accordion/root/AccordionRootContext.mjs
var su = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (su.displayName = "AccordionRootContext");
function cu() {
	let e = Z.useContext(su);
	if (e === void 0) throw Error(process.env.NODE_ENV === "production" ? ic(10) : "Base UI: AccordionRootContext is missing. Accordion parts must be placed within <Accordion.Root>.");
	return e;
}
// ../../node_modules/@base-ui/react/accordion/root/AccordionRoot.mjs
var lu = { value: () => null }, uu = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: r, disabled: i = !1, hiddenUntilFound: a, keepMounted: o, loopFocus: s, onValueChange: c, multiple: l = !1, orientation: u = "vertical", value: d, defaultValue: f, style: p, ...m } = e, h = f ?? fn;
	/* istanbul ignore else -- `process.env.NODE_ENV` is a build-time constant under test */
	process.env.NODE_ENV !== "production" && Z.useEffect(() => {
		a && o === !1 && lt("The `keepMounted={false}` prop on `Accordion.Root` is ignored when `hiddenUntilFound` is enabled, since panels must remain mounted while closed.");
	}, [a, o]);
	let g = Z.useRef([]), [_, v] = ue({
		controlled: d,
		default: h,
		name: "Accordion",
		state: "value"
	}), y = Y((e, t, n) => {
		if (!l) {
			let t = _[0] === e ? [] : [e];
			if (c?.(t, n), n.isCanceled) return;
			v(t);
		} else if (t) {
			let t = _.slice();
			if (t.push(e), c?.(t, n), n.isCanceled) return;
			v(t);
		} else {
			let t = _.filter((t) => t !== e);
			if (c?.(t, n), n.isCanceled) return;
			v(t);
		}
	}), b = Z.useMemo(() => ({
		value: _,
		disabled: i,
		orientation: u
	}), [
		_,
		i,
		u
	]), x = Z.useMemo(() => ({
		disabled: i,
		handleValueChange: y,
		hiddenUntilFound: a ?? !1,
		keepMounted: o ?? !1,
		state: b,
		value: _
	}), [
		i,
		y,
		a,
		o,
		b,
		_
	]), S = J("div", e, {
		state: b,
		ref: t,
		props: m,
		stateAttributesMapping: lu
	});
	return /*#__PURE__*/ Q(su.Provider, {
		value: x,
		children: /*#__PURE__*/ Q(ce, {
			elementsRef: g,
			children: S
		})
	});
});
process.env.NODE_ENV !== "production" && (uu.displayName = "AccordionRoot");
// ../../node_modules/@base-ui/react/collapsible/root/useCollapsibleRoot.mjs
function du(e) {
	let { open: t, defaultOpen: n = !1, onOpenChange: r, disabled: i } = e, [a, o] = ue({
		controlled: t,
		default: n,
		name: "Collapsible",
		state: "open"
	}), { mounted: s, setMounted: c, transitionStatus: l } = pt(a, !0, !0), u = ur(), [d, f] = Z.useState(), p = d === null ? void 0 : d ?? u, m = Y((e) => {
		let t = !a, n = ui(ra, e.nativeEvent);
		r(t, n), n.isCanceled || o(t);
	});
	return Z.useMemo(() => ({
		defaultPanelId: u,
		disabled: i,
		handleTrigger: m,
		mounted: s,
		open: a,
		panelId: p,
		setMounted: c,
		setOpen: o,
		setPanelIdState: f,
		transitionStatus: l
	}), [
		u,
		i,
		m,
		s,
		a,
		p,
		c,
		o,
		f,
		l
	]);
}
// ../../node_modules/@base-ui/react/collapsible/root/CollapsibleRootContext.mjs
var fu = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (fu.displayName = "CollapsibleRootContext");
function pu() {
	let e = Z.useContext(fu);
	if (e === void 0) throw Error(process.env.NODE_ENV === "production" ? ic(15) : "Base UI: CollapsibleRootContext is missing. Collapsible parts must be placed within <Collapsible.Root>.");
	return e;
}
// ../../node_modules/@base-ui/react/accordion/item/AccordionItemContext.mjs
var mu = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (mu.displayName = "AccordionItemContext");
function hu() {
	let e = Z.useContext(mu);
	if (e === void 0) throw Error(process.env.NODE_ENV === "production" ? ic(9) : "Base UI: AccordionItemContext is missing. Accordion parts must be placed within <Accordion.Item>.");
	return e;
}
var gu = ai, _u = "data-panel-open", ed = { "data-open": "" }, td = { "data-closed": "" }, nd = { open(e) {
	return e ? { [_u]: "" } : null;
} }, rd = { open(e) {
	return e ? ed : td;
} }, id = "data-index", ad = {
	...rd,
	index: (e) => ({ [id]: String(e) }),
	...ht,
	value: () => null
}, od = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { className: n, disabled: r = !1, onOpenChange: i, render: a, value: o, style: s, ...c } = e, { ref: l, index: u } = x(), d = cn(t, l), { disabled: f, handleValueChange: p, state: m, value: h } = cu(), g = ur(), _ = o ?? g, v = r || f, y = h.indexOf(_) !== -1, b = Y((e, t) => {
		i?.(e, t), t.isCanceled || p(_, e, t);
	}), S = du({
		open: y,
		onOpenChange: b,
		disabled: v
	}), C = Z.useMemo(() => ({
		open: S.open,
		disabled: S.disabled,
		transitionStatus: S.transitionStatus
	}), [
		S.open,
		S.disabled,
		S.transitionStatus
	]), w = Z.useMemo(() => ({
		...S,
		onOpenChange: b,
		state: C
	}), [
		S,
		C,
		b
	]), T = Z.useMemo(() => ({
		...m,
		hidden: !y && !S.mounted,
		index: u,
		disabled: v,
		open: y
	}), [
		S.mounted,
		v,
		u,
		y,
		m
	]), E = ur(), [D, O] = Z.useState(), k = D === null ? void 0 : D ?? E, A = Z.useMemo(() => ({
		defaultTriggerId: E,
		open: y,
		state: T,
		setTriggerId: O,
		triggerId: k
	}), [
		E,
		y,
		T,
		O,
		k
	]), j = J("div", e, {
		state: T,
		ref: d,
		props: c,
		stateAttributesMapping: ad
	});
	return /*#__PURE__*/ Q(fu.Provider, {
		value: w,
		children: /*#__PURE__*/ Q(mu.Provider, {
			value: A,
			children: j
		})
	});
});
process.env.NODE_ENV !== "production" && (od.displayName = "AccordionItem");
// ../../node_modules/@base-ui/react/accordion/header/AccordionHeader.mjs
var sd = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, ...a } = e, { state: o } = hu();
	return J("h3", e, {
		state: o,
		ref: t,
		props: a,
		stateAttributesMapping: ad
	});
});
process.env.NODE_ENV !== "production" && (sd.displayName = "AccordionHeader");
// ../../node_modules/@base-ui/react/accordion/trigger/AccordionTrigger.mjs
var cd = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { disabled: n, className: r, id: i, render: a, nativeButton: o = !0, style: s, ...c } = e, { panelId: l, open: u, handleTrigger: d, disabled: f } = pu(), { getButtonProps: p, buttonRef: m } = it({
		disabled: n || f,
		focusableWhenDisabled: !0,
		native: o
	}), { defaultTriggerId: h, state: g, setTriggerId: _ } = hu(), v = i || void 0, y = v ?? h;
	return ps(() => (_((e) => v ?? (e === null ? void 0 : e)), () => {
		_((e) => e === v ? null : e);
	}), [v, _]), J("button", e, {
		state: g,
		ref: [t, m],
		props: [
			{
				"aria-controls": u ? l : void 0,
				"aria-expanded": u,
				id: y,
				onClick: d
			},
			c,
			p
		],
		stateAttributesMapping: nd
	});
});
process.env.NODE_ENV !== "production" && (cd.displayName = "AccordionTrigger");
// ../../node_modules/@base-ui/react/collapsible/panel/useCollapsiblePanel.mjs
var ld = {
	height: void 0,
	width: void 0
};
function ud(e) {
	let { externalRef: t, hiddenUntilFound: n, id: r, keepMounted: i, mounted: a, onOpenChange: o, open: s, setMounted: c, setOpen: l, transitionStatus: u } = e, d = Z.useRef(null), f = Z.useRef(null), [p, m] = Z.useState(ld), h = Z.useRef(ld), g = Z.useRef(!1), _ = Z.useRef(s), v = Z.useRef(!1), [y, b] = Z.useState(!1), x = Z.useRef(null), S = cn(t, d), C = pr(s), w = et(d), T = !s && !a, E = y ? "idle" : u, D = s && (_.current || v.current), O = !s && a && f.current === "css-animation" && p.height === void 0 && p.width === void 0 ? h.current : p, k = n && T && f.current !== "css-animation", A = Y((e, t = !0) => {
		t && (h.current = e), m(e);
	}), j = Y(() => {
		x.current?.(), x.current = null;
	}), M = Y((e) => {
		j(), x.current = () => {
			x.current = null, e();
		};
	}), N = Y(() => {
		s && a && f.current === "css-animation" && (v.current = !0);
	});
	ps(() => {
		y && u !== "starting" && b(!1);
	}, [y, u]), Z.useEffect(() => () => {
		N(), j();
	}, [N, j]), ps(() => {
		let e = d.current;
		if (!e) return;
		!s && x.current && j();
		let t = fd(e, D);
		if (f.current = t, s && u === "idle" && _.current && t === "css-animation") {
			h.current = dd(e);
			return;
		}
		if (s && u === "starting") {
			let n = g.current;
			if (g.current = !1, t === "none") {
				A(dd(e)), b(!0);
				return;
			}
			if (t === "css-transition") {
				let t = hd(e);
				if (A(dd(e)), !n) return t;
				let r = md(e, "transition-duration", "0s");
				return M(r), b(!0), t;
			}
			A(dd(e));
			let r = md(e, "animation-name", "none");
			if (!n) {
				r();
				return;
			}
			let i = md(e, "animation-duration", "0s");
			r(), M(i), b(!0);
			return;
		}
		if (!s && a && (u === "idle" || u === "starting")) {
			if (_.current = !1, v.current = !1, t === "none") {
				A(ld, !1), c(!1);
				return;
			}
			A(dd(e));
			return;
		}
		if (u !== "ending") return;
		if (t === "none") {
			c(!1);
			return;
		}
		let n = dd(e);
		n.height > 0 || n.width > 0 ? (A(n), t === "css-animation" && md(e, "animation-name", "none")()) : c(!1);
	}, [
		a,
		s,
		j,
		A,
		c,
		M,
		D,
		u
	]), dr({
		enabled: s && a && E === "idle",
		open: !0,
		ref: d,
		onComplete() {
			s && A(ld, !1);
		}
	}), Z.useEffect(() => {
		if (s || !a || E !== "ending" || !d.current) return;
		let e = new AbortController(), t = -1;
		function n() {
			C.current || (c(!1), A(ld, !1));
		}
		return t = on.request(() => {
			w(n, e.signal);
		}), () => {
			on.cancel(t), e.abort();
		};
	}, [
		C,
		a,
		s,
		E,
		w,
		A,
		c
	]), ps(() => {
		let e = d.current;
		e && n && T && e.setAttribute("hidden", "until-found");
	}, [T, n]), Z.useEffect(function() {
		let e = d.current;
		if (e) return ct(e, "beforematch", function(e) {
			let t = ui(po, e);
			o(!0, t), t.isCanceled || (g.current = !0, l(!0));
		});
	}, [o, l]);
	let P = i || n || a || s;
	return {
		height: O.height,
		props: {
			...k ? { [gu]: "" } : void 0,
			hidden: T,
			id: r
		},
		ref: S,
		shouldPreventOpenAnimation: D,
		shouldRender: P,
		transitionStatus: E,
		width: O.width
	};
}
function dd(e) {
	return {
		height: e.scrollHeight,
		width: e.scrollWidth
	};
}
function fd(e, t) {
	let n = en(e).getComputedStyle(e), r = (n.animationName.split(",").map((e) => e.trim()).some((e) => e !== "" && e !== "none") || t) && pd(n.animationDuration), i = pd(n.transitionDuration);
	return r && i ? 
	/* istanbul ignore else -- `process.env.NODE_ENV` is a build-time constant under test */
	(process.env.NODE_ENV !== "production" && lt("CSS transitions and CSS animations both detected on Collapsible or Accordion panel.", "Only one of either animation type should be used."), "css-transition") : i ? "css-transition" : r ? "css-animation" : "none";
}
function pd(e) {
	return e.split(",").map((e) => e.trim()).some((e) => e !== "" && Number.parseFloat(e) > 0);
}
function md(e, t, n) {
	let r = e.style.getPropertyValue(t), i = e.style.getPropertyPriority(t);
	return e.style.setProperty(t, n), () => {
		r === "" ? e.style.removeProperty(t) : e.style.setProperty(t, r, i);
	};
}
function hd(e) {
	let t = {
		"justify-content": e.style.justifyContent,
		"align-items": e.style.alignItems,
		"align-content": e.style.alignContent,
		"justify-items": e.style.justifyItems
	};
	Object.keys(t).forEach((t) => {
		e.style.setProperty(t, "initial", "important");
	});
	function n() {
		Object.entries(t).forEach(([t, n]) => {
			n === "" ? e.style.removeProperty(t) : e.style.setProperty(t, n);
		});
	}
	let r = on.request(n);
	return () => {
		on.cancel(r), n();
	};
}
// ../../node_modules/@base-ui/react/accordion/panel/AccordionPanelCssVars.mjs
var gd = "--accordion-panel-height", _d = "--accordion-panel-width", ef = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { className: n, hiddenUntilFound: r, keepMounted: i, id: a, render: o, style: s, ...c } = e, { hiddenUntilFound: l, keepMounted: u } = cu(), { defaultPanelId: d, mounted: f, onOpenChange: p, open: m, setMounted: h, setOpen: g, setPanelIdState: _, transitionStatus: v } = pu(), y = r ?? l, b = i ?? u, x = a || void 0, S = a ?? d;
	process.env.NODE_ENV !== "production" && Z.useEffect(() => {
		i === !1 && y && lt("The `keepMounted={false}` prop on an `Accordion.Panel` is ignored when `hiddenUntilFound` is enabled on the panel or root, since the panel must remain mounted while closed.");
	}, [y, i]), ps(() => (_((e) => x ?? (e === null ? void 0 : e)), () => {
		_((e) => e === x ? null : e);
	}), [x, _]);
	let { height: C, props: w, ref: T, shouldPreventOpenAnimation: E, shouldRender: D, transitionStatus: O, width: k } = ud({
		externalRef: t,
		hiddenUntilFound: y,
		id: S,
		keepMounted: b,
		mounted: f,
		onOpenChange: p,
		open: m,
		setMounted: h,
		setOpen: g,
		transitionStatus: v
	}), { state: A, triggerId: j } = hu(), M = {
		...A,
		transitionStatus: O
	}, N = eo(s, M), P = J("div", {
		...e,
		style: void 0
	}, {
		state: M,
		ref: T,
		props: [
			w,
			{
				"aria-labelledby": j,
				role: "region",
				style: {
					[gd]: C === void 0 ? "auto" : `${C}px`,
					[_d]: k === void 0 ? "auto" : `${k}px`
				}
			},
			c,
			N ? { style: N } : void 0,
			E ? { style: { animationName: "none" } } : void 0
		],
		stateAttributesMapping: ad
	});
	return D ? P : null;
});
process.env.NODE_ENV !== "production" && (ef.displayName = "AccordionPanel");
// ../ui-foundation/src/lib/adopted/AccordionParts.ts
var tf = "gap-6 p-4 text-start text-sm font-medium", nf = "pt-0 pb-4", rf = {
	Root: function({ className: e, ...t }) {
		return tl(uu, {
			"data-slot": "accordion",
			"data-pc-ui": "",
			...t,
			className: (t) => X("overflow-hidden rounded-[var(--pc-radius-2xl)] border border-[var(--pc-color-border)] flex w-full flex-col", typeof e == "function" ? e(t) : e)
		});
	},
	Item: function({ className: e, ...t }) {
		return tl(od, {
			"data-slot": "accordion-item",
			"data-pc-ui": "",
			...t,
			className: (t) => X("bg-[var(--pc-color-accordion-item-background,var(--pc-color-panel-background,transparent))] data-open:bg-[var(--pc-color-accordion-item-background,var(--pc-color-panel-background,color-mix(in_srgb,var(--pc-resolved-theme-muted-background)_50%,transparent)))] not-last:border-b border-[var(--pc-color-panel-border,var(--pc-color-border))]", typeof e == "function" ? e(t) : e)
		});
	},
	Header: function({ className: e, ...t }) {
		return tl(sd, {
			"data-pc-ui": "",
			...t,
			className: (t) => X("flex", typeof e == "function" ? e(t) : e)
		});
	},
	Trigger: function({ className: e, children: t, showChevron: n = !0, ...r }) {
		let i = {
			"data-slot": "accordion-trigger",
			"data-pc-ui": ""
		}, a = {
			"aria-hidden": !0,
			"data-slot": "accordion-trigger-icon",
			"data-pc-ui": ""
		};
		return tl(cd, {
			...i,
			...r,
			className: (t) => X("**:data-[slot=accordion-trigger-icon]:text-[var(--pc-color-foreground-muted)] hover:underline **:data-[slot=accordion-trigger-icon]:ms-auto **:data-[slot=accordion-trigger-icon]:size-4 group/accordion-trigger relative flex flex-1 items-start justify-between border border-transparent transition-colors duration-[var(--pc-motion-duration-control,100ms)] motion-reduce:transition-none outline-none aria-disabled:pointer-events-none aria-disabled:opacity-50", tf, typeof e == "function" ? e(t) : e),
			children: tl(hc, null, t, n && tl(is, {
				strokeWidth: 1.5,
				...a,
				className: "pointer-events-none shrink-0 group-aria-expanded/accordion-trigger:hidden"
			}), n && tl(so, {
				strokeWidth: 1.5,
				...a,
				className: "pointer-events-none hidden shrink-0 group-aria-expanded/accordion-trigger:inline"
			}))
		});
	},
	Panel: function({ className: e, ...t }) {
		return tl(ef, {
			"data-slot": "accordion-content",
			"data-pc-ui": "",
			...t,
			className: (t) => X("px-4 text-sm overflow-hidden data-[starting-style]:h-0 data-[ending-style]:h-0 h-[var(--accordion-panel-height)] transition-[height] duration-[var(--pc-motion-duration-disclosure,160ms)] ease-[var(--pc-motion-ease-reveal)] motion-reduce:transition-none", typeof e == "function" ? e(t) : e)
		});
	}
}, af = (e) => ({
	variant: e.variant ?? "neutral",
	appearance: e.appearance === "plain" ? "ghost" : e.appearance,
	chrome: e.appearance !== "plain",
	size: e.size ?? "md",
	alignment: e.alignment ?? "start",
	layout: e.layout ?? "row"
});
function of({ children: e, attributes: t, layout: n = "row", alignment: r = "start" }) {
	return /* @__PURE__ */ Q("ul", {
		"data-pc-ui": "",
		...t,
		"data-layout": n,
		className: gn("flex min-w-0 gap-x-6 gap-y-2 font-medium", n === "stack" ? "flex-col" : "flex-wrap", r === "centre" && "justify-center text-center", r === "end" && "justify-end text-end", r === "start" && "text-start"),
		children: e
	});
}
function sf({ children: e, className: t, ...n }) {
	return /* @__PURE__ */ Q(sc, {
		render: /* @__PURE__ */ Q("li", {
			"data-pc-ui": "",
			...n
		}),
		className: X("m-0 w-auto max-w-full gap-0 break-words border-0 p-0 text-inherit font-medium leading-snug", t),
		children: e
	});
}
// ../../node_modules/@base-ui/react/direction-provider/DirectionProvider.mjs
var cf = function(e) {
	let { direction: t = "ltr" } = e, n = Z.useMemo(() => ({ direction: t }), [t]);
	return /*#__PURE__*/ Q(mt.Provider, {
		value: n,
		children: e.children
	});
};
process.env.NODE_ENV !== "production" && (cf.displayName = "DirectionProvider");
// ../../node_modules/@base-ui/react/menu/positioner/MenuPositionerContext.mjs
var lf = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (lf.displayName = "MenuPositionerContext");
function uf(e) {
	let t = Z.useContext(lf);
	if (t === void 0 && !e) throw Error(process.env.NODE_ENV === "production" ? ic(33) : "Base UI: MenuPositionerContext is missing. MenuPositioner parts must be placed within <Menu.Positioner>.");
	return t;
}
// ../../node_modules/@base-ui/react/menu/root/MenuRootContext.mjs
var df = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (df.displayName = "MenuRootContext");
function ff(e) {
	let t = Z.useContext(df);
	if (t === void 0 && !e) throw Error(process.env.NODE_ENV === "production" ? ic(36) : "Base UI: MenuRootContext is missing. Menu parts must be placed within <Menu.Root>.");
	return t;
}
// ../../node_modules/@base-ui/react/context-menu/root/ContextMenuRootContext.mjs
var pf = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (pf.displayName = "ContextMenuRootContext");
function mf(e = !0) {
	let t = Z.useContext(pf);
	if (t === void 0 && !e) throw Error(process.env.NODE_ENV === "production" ? ic(25) : "Base UI: ContextMenuRootContext is missing. ContextMenu parts must be placed within <ContextMenu.Root>.");
	return t;
}
// ../../node_modules/@base-ui/react/menu/checkbox-item/MenuCheckboxItemContext.mjs
var hf = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (hf.displayName = "MenuCheckboxItemContext");
function gf() {
	let e = Z.useContext(hf);
	if (e === void 0) throw Error(process.env.NODE_ENV === "production" ? ic(30) : "Base UI: MenuCheckboxItemContext is missing. MenuCheckboxItem parts must be placed within <Menu.CheckboxItem>.");
	return e;
}
// ../../node_modules/@base-ui/react/menu/item/useMenuItemCommonProps.mjs
function _f(e) {
	let { closeOnClick: t, highlighted: n, id: r, nodeId: i, store: a, typingRef: o, itemRef: s, itemMetadata: c } = e, { events: l } = a.useState("floatingTreeRoot"), u = a.useState("open"), d = mf(!0), f = d !== void 0;
	return Z.useMemo(() => ({
		id: r,
		role: "menuitem",
		tabIndex: u && n ? 0 : -1,
		onKeyDown(e) {
			e.key === " " && o?.current && e.preventDefault();
		},
		onMouseMove(e) {
			i && l.emit("itemhover", {
				nodeId: i,
				target: e.currentTarget
			});
		},
		onClick(e) {
			t && l.emit("close", {
				domEvent: e,
				reason: ao
			});
		},
		onMouseUp(e) {
			if (d) {
				let t = d.initialCursorPointRef.current;
				if (d.initialCursorPointRef.current = null, f && t && Math.abs(e.clientX - t.x) <= 1 && Math.abs(e.clientY - t.y) <= 1 || f && !pn && e.button === 2) return;
			}
			s.current && a.context.allowMouseUpTriggerRef.current && (!f || e.button === 2) && c.type === "regular-item" && _n(s.current, e, { detail: 1 });
		}
	}), [
		t,
		n,
		r,
		l,
		i,
		u,
		a,
		o,
		s,
		d,
		f,
		c
	]);
}
// ../../node_modules/@base-ui/react/menu/item/useMenuItem.mjs
var ep = { type: "regular-item" };
function tp(e) {
	let { closeOnClick: t, disabled: n, highlighted: r, id: i, store: a, typingRef: o = a.context.typingRef, nativeButton: s, itemMetadata: c, nodeId: l } = e, u = Z.useRef(null), { getButtonProps: d, buttonRef: f } = it({
		disabled: n,
		focusableWhenDisabled: !0,
		native: s,
		composite: !0
	}), p = _f({
		closeOnClick: t,
		highlighted: r,
		id: i,
		nodeId: l,
		store: a,
		typingRef: o,
		itemRef: u,
		itemMetadata: c
	}), m = Z.useCallback((e) => he(p, { onMouseEnter() {
		c.type === "submenu-trigger" && c.setActive();
	} }, e, d), [
		p,
		d,
		c
	]), h = cn(u, f);
	return Z.useMemo(() => ({
		getItemProps: m,
		itemRef: h
	}), [m, h]);
}
// ../../node_modules/@base-ui/react/menu/checkbox-item/MenuCheckboxItemDataAttributes.mjs
var np = "data-checked", rp = "data-unchecked", ip = {
	checked(e) {
		return e ? { [np]: "" } : { [rp]: "" };
	},
	...ht
}, ap = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: r, id: i, label: a, nativeButton: o = !1, disabled: s = !1, closeOnClick: c = !1, checked: l, defaultChecked: u, onCheckedChange: d, style: f, ...p } = e, m = x({
		guess: !0,
		label: a
	}), h = uf(!0), g = ur(i), { store: _ } = ff(), v = _.useState("disabled"), y = s || v, b = _.useState("isActive", m.index), S = _.useState("itemProps"), [C, w] = ue({
		controlled: l,
		default: u ?? !1,
		name: "MenuCheckboxItem",
		state: "checked"
	}), { getItemProps: T, itemRef: E } = tp({
		closeOnClick: c,
		disabled: y,
		highlighted: b,
		id: g,
		store: _,
		nativeButton: o,
		nodeId: h?.context.nodeId,
		itemMetadata: ep
	}), D = Z.useMemo(() => ({
		disabled: y,
		highlighted: b,
		checked: C
	}), [
		y,
		b,
		C
	]), O = J("div", e, {
		state: D,
		stateAttributesMapping: ip,
		props: [
			S,
			{
				role: "menuitemcheckbox",
				"aria-checked": C,
				onClick: function(e) {
					let t = ui(ao, e.nativeEvent, void 0, { preventUnmountOnClose: er });
					d?.(!C, t), t.isCanceled || w((e) => !e);
				}
			},
			p,
			T
		],
		ref: [
			E,
			t,
			m.ref
		]
	});
	return /*#__PURE__*/ Q(hf.Provider, {
		value: D,
		children: O
	});
});
process.env.NODE_ENV !== "production" && (ap.displayName = "MenuCheckboxItem");
// ../../node_modules/@base-ui/react/menu/checkbox-item-indicator/MenuCheckboxItemIndicator.mjs
var op = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, keepMounted: a = !1, ...o } = e, s = gf(), c = Z.useRef(null), { transitionStatus: l, mounted: u, setMounted: d } = pt(s.checked);
	dr({
		batch: !0,
		enabled: !s.checked,
		open: s.checked,
		ref: c,
		onComplete() {
			s.checked || d(!1);
		}
	});
	let f = {
		checked: s.checked,
		disabled: s.disabled,
		highlighted: s.highlighted,
		transitionStatus: l
	};
	return J("span", e, {
		state: f,
		ref: [t, c],
		stateAttributesMapping: ip,
		props: {
			"aria-hidden": !0,
			...o
		},
		enabled: a || u
	});
});
process.env.NODE_ENV !== "production" && (op.displayName = "MenuCheckboxItemIndicator");
// ../../node_modules/@base-ui/react/menu/group/MenuGroupContext.mjs
var sp = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (sp.displayName = "MenuGroupContext");
// ../../node_modules/@base-ui/react/menu/item/MenuItem.mjs
var cp = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: r, id: i, label: a, nativeButton: o = !1, disabled: s = !1, closeOnClick: c = !0, style: l, ...u } = e, d = x({
		guess: !0,
		label: a
	}), f = uf(!0), p = ur(i), { store: m } = ff(), h = m.useState("disabled"), g = s || h, _ = m.useState("isActive", d.index), v = m.useState("itemProps"), { getItemProps: y, itemRef: b } = tp({
		closeOnClick: c,
		disabled: g,
		highlighted: _,
		id: p,
		store: m,
		nativeButton: o,
		nodeId: f?.context.nodeId,
		itemMetadata: ep
	});
	return J("div", e, {
		state: {
			disabled: g,
			highlighted: _
		},
		props: [
			v,
			u,
			y
		],
		ref: [
			b,
			t,
			d.ref
		]
	});
});
process.env.NODE_ENV !== "production" && (cp.displayName = "MenuItem");
// ../../node_modules/@base-ui/react/menu/link-item/MenuLinkItem.mjs
var lp = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: r, id: i, label: a, closeOnClick: o = !1, style: s, ...c } = e, l = Z.useRef(null), u = x({
		guess: !0,
		label: a
	}), d = uf(!0)?.context.nodeId, f = ur(i), { store: p } = ff(), m = p.useState("isActive", u.index), h = p.useState("itemProps"), g = p.context.typingRef, { getButtonProps: _, buttonRef: v } = it({
		native: !1,
		composite: !0
	}), y = _f({
		closeOnClick: o,
		highlighted: m,
		id: f,
		nodeId: d,
		store: p,
		typingRef: g,
		itemRef: l,
		itemMetadata: ep
	});
	return J("a", e, {
		state: { highlighted: m },
		props: [
			h,
			c,
			function(e) {
				return he(y, e, _);
			}
		],
		ref: [
			l,
			v,
			t,
			u.ref
		]
	});
});
process.env.NODE_ENV !== "production" && (lp.displayName = "MenuLinkItem");
// ../../node_modules/@base-ui/react/menu/popup/MenuPopup.mjs
var up = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, finalFocus: a, ...o } = e, { store: s } = ff(), { side: c, align: l } = uf(), u = E(!0) != null, d = s.useState("open"), f = s.useState("transitionStatus"), p = s.useState("popupProps"), m = s.useState("mounted"), h = s.useState("instantType"), g = s.useState("activeTriggerElement"), _ = s.useState("parent"), v = s.useState("lastOpenChangeReason"), y = s.useState("rootId"), b = s.useState("floatingRootContext"), x = s.useState("floatingTreeRoot"), S = s.useState("closeDelay"), w = s.useState("hoverEnabled"), T = s.useState("disabled"), D = s.useState("openMethod"), O = _.type === "context-menu";
	dr({
		open: d,
		ref: s.context.popupRef,
		onComplete() {
			d && s.context.onOpenChangeComplete?.(!0);
		}
	}), Z.useEffect(() => {
		function e(e) {
			s.setOpen(!1, ui(e.reason, e.domEvent));
		}
		return x.events.on("close", e), () => {
			x.events.off("close", e);
		};
	}, [x.events, s]), rn(b, {
		enabled: w && !T && !O && _.type !== "menubar",
		closeDelay: S
	});
	let k = s.useStateSetter("popupElement"), A = {
		transitionStatus: f,
		side: c,
		align: l,
		open: d,
		nested: _.type === "menu",
		instant: h
	}, M = J("div", e, {
		state: A,
		ref: [
			t,
			s.context.popupRef,
			k
		],
		stateAttributesMapping: uo,
		props: [
			p,
			{ onKeyDown(e) {
				u && C.has(e.key) && e.stopPropagation();
			} },
			me(f),
			o,
			{ "data-rootownerid": y }
		]
	}), N = _.type === void 0 || O;
	return (g || _.type === "menubar" && v !== "outside-press") && (N = !0), /*#__PURE__*/ Q(j, {
		context: b,
		openInteractionType: D,
		modal: O,
		disabled: !m,
		returnFocus: a === void 0 ? N : a,
		initialFocus: _.type !== "menu",
		restoreFocus: !0,
		externalTree: _.type === "menubar" ? void 0 : x,
		previousFocusableElement: g,
		nextFocusableElement: _.type === void 0 ? s.context.triggerFocusTargetRef : void 0,
		beforeContentFocusGuardRef: _.type === void 0 ? s.context.beforeContentFocusGuardRef : void 0,
		children: M
	});
});
process.env.NODE_ENV !== "production" && (up.displayName = "MenuPopup");
// ../../node_modules/@base-ui/react/menu/portal/MenuPortalContext.mjs
var dp = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (dp.displayName = "MenuPortalContext");
function fp() {
	let e = Z.useContext(dp);
	if (e === void 0) throw Error(process.env.NODE_ENV === "production" ? ic(32) : "Base UI: <Menu.Portal> is missing.");
	return e;
}
// ../../node_modules/@base-ui/react/menu/portal/MenuPortal.mjs
var pp = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { keepMounted: n = !1, ...r } = e, { store: i, parent: a } = ff();
	if (!(i.useState("mounted") || n)) return null;
	let o = a.type === "menu" || a.type === "menubar" ? "group" : void 0;
	return /*#__PURE__*/ Q(dp.Provider, {
		value: n,
		children: /*#__PURE__*/ Q(tt, {
			ref: t,
			...r,
			portalOwnerRole: o
		})
	});
});
process.env.NODE_ENV !== "production" && (pp.displayName = "MenuPortal");
// ../../node_modules/@base-ui/react/menu/positioner/MenuPositioner.mjs
var mp = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { anchor: n, positionMethod: r = "absolute", className: i, render: a, side: o, align: s, sideOffset: l = 0, alignOffset: u = 0, collisionBoundary: d = "clipping-ancestors", collisionPadding: f = 5, arrowPadding: p = 5, sticky: m = !1, disableAnchorTracking: h = !1, collisionAvoidance: g = at, style: _, ...v } = e, { store: y } = ff(), b = fp(), x = mf(!0), S = y.useState("parent"), C = y.useState("floatingRootContext"), w = y.useState("floatingTreeRoot"), T = y.useState("mounted"), E = y.useState("open"), O = y.useState("modal"), k = y.useState("openMethod"), j = y.useState("activeTriggerElement"), M = y.useState("transitionStatus"), N = y.useState("positionerElement"), P = y.useState("instantType"), F = y.useState("adaptiveOrigin"), ee = y.useState("lastOpenChangeReason"), I = y.useState("floatingNodeId"), L = y.useState("floatingParentNodeId"), R = C.useState("domReferenceElement"), z = Z.useRef(null), B = et(N), te = n, ne = l, V = u, re = s, H = g;
	S.type === "context-menu" && (te = n ?? S.context?.anchor, re ??= "start", !o && re !== "center" && (V = e.alignOffset ?? 2, ne = e.sideOffset ?? -5));
	let ie = o, U = re;
	S.type === "menu" ? (ie ??= "inline-end", U ??= "start", H = e.collisionAvoidance ?? io) : S.type === "menubar" && (ie ??= S.context.orientation === "vertical" ? "inline-end" : "bottom", U ??= "start");
	let W = S.type === "context-menu", ae = ti({
		anchor: te,
		floatingRootContext: C,
		positionMethod: x ? "fixed" : r,
		mounted: T,
		side: ie,
		sideOffset: ne,
		align: U,
		alignOffset: V,
		arrowPadding: W ? 0 : p,
		collisionBoundary: d,
		collisionPadding: f,
		sticky: m,
		nodeId: I,
		keepMounted: b,
		disableAnchorTracking: h,
		collisionAvoidance: H,
		shift: W ? {
			crossAxis: !("side" in H && H.side === "flip"),
			rootBoundary: "layoutViewport"
		} : void 0,
		externalTree: w,
		adaptiveOrigin: F
	});
	Z.useEffect(() => {
		function e(e) {
			e.open && (e.parentNodeId === I && y.set("hoverEnabled", !1), e.nodeId !== I && e.parentNodeId === y.select("floatingParentNodeId") && y.setOpen(!1, ui(da)));
		}
		return w.events.on("menuopenchange", e), () => {
			w.events.off("menuopenchange", e);
		};
	}, [
		y,
		w.events,
		I
	]), Z.useEffect(() => {
		if (y.select("floatingParentNodeId") == null) return;
		function e(e) {
			if (e.open || e.nodeId !== y.select("floatingParentNodeId")) return;
			let t = e.reason ?? "sibling-open";
			y.setOpen(!1, ui(t));
		}
		return w.events.on("menuopenchange", e), () => {
			w.events.off("menuopenchange", e);
		};
	}, [w.events, y]);
	let G = gr();
	Z.useEffect(() => {
		E || G.clear();
	}, [E, G]), Z.useEffect(() => {
		function e(e) {
			if (E && e.nodeId === y.select("floatingParentNodeId")) {
				if (e.target && j && j !== e.target) {
					let e = y.select("closeDelay");
					e > 0 ? G.isStarted() || G.start(e, () => {
						y.setOpen(!1, ui(da));
					}) : y.setOpen(!1, ui(da));
				} else G.clear();
			}
		}
		return w.events.on("itemhover", e), () => {
			w.events.off("itemhover", e);
		};
	}, [
		w.events,
		E,
		j,
		y,
		G
	]), Z.useEffect(() => {
		let e = {
			open: E,
			nodeId: I,
			parentNodeId: L,
			reason: y.select("lastOpenChangeReason")
		};
		w.events.emit("menuopenchange", e);
	}, [
		w.events,
		E,
		y,
		I,
		L
	]), ps(() => {
		let e = R, t = z.current;
		if (e && (z.current = e), t && e && e !== t) {
			y.set("instantType", void 0);
			let e = new AbortController();
			return B(() => {
				y.set("instantType", "trigger-change");
			}, e.signal), () => {
				e.abort();
			};
		}
	}, [
		R,
		B,
		y
	]);
	let K = {
		open: E,
		side: ae.side,
		align: ae.align,
		anchorHidden: ae.anchorHidden,
		nested: S.type === "menu",
		instant: P
	}, oe = S.type === "menubar" && S.context.modal;
	c(E && (oe || O && ee !== "trigger-hover"), k === "touch", N, j);
	let se = rc(e, K, {
		styles: ae.positionerStyles,
		transitionStatus: M,
		props: v,
		refs: [t, y.useStateSetter("positionerElement")],
		hidden: !T,
		inert: !E
	}), le = T && S.type !== "menu" && (S.type !== "menubar" && O && ee !== "trigger-hover" || S.type === "menubar" && S.context.modal), q = null;
	return S.type === "menubar" ? q = S.context.contentElement : S.type === void 0 && (q = j), /*#__PURE__*/ $(lf.Provider, {
		value: ae,
		children: [le && /*#__PURE__*/ Q(D, {
			ref: S.type === "context-menu" || S.type === "nested-context-menu" ? S.context.internalBackdropRef : null,
			inert: A(!E),
			cutout: q
		}), /*#__PURE__*/ Q(_i, {
			id: I,
			children: /*#__PURE__*/ Q(ce, {
				elementsRef: y.context.itemDomElements,
				labelsRef: y.context.itemLabels,
				children: se
			})
		})]
	});
});
process.env.NODE_ENV !== "production" && (mp.displayName = "MenuPositioner");
// ../../node_modules/@base-ui/react/menu/radio-group/MenuRadioGroupContext.mjs
var hp = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (hp.displayName = "MenuRadioGroupContext");
function gp() {
	let e = Z.useContext(hp);
	if (e === void 0) throw Error(process.env.NODE_ENV === "production" ? ic(34) : "Base UI: MenuRadioGroupContext is missing. MenuRadioGroup parts must be placed within <Menu.RadioGroup>.");
	return e;
}
// ../../node_modules/@base-ui/react/menu/radio-group/MenuRadioGroup.mjs
var _p = /*#__PURE__*/ Z.memo(/*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: r, value: i, defaultValue: a, onValueChange: o, disabled: s = !1, style: c, "aria-labelledby": l, ...u } = e, [d, f] = Z.useState(void 0), [p, m] = ue({
		controlled: i,
		default: a,
		name: "MenuRadioGroup"
	}), h = Y((e, t) => {
		o?.(e, t), t.isCanceled || m(e);
	}), g = J("div", e, {
		state: { disabled: s },
		ref: t,
		props: {
			role: "group",
			"aria-labelledby": l ?? d,
			"aria-disabled": s || void 0,
			...u
		}
	}), _ = Z.useMemo(() => ({
		value: p,
		setValue: h,
		disabled: s
	}), [
		p,
		h,
		s
	]);
	return /*#__PURE__*/ Q(sp.Provider, {
		value: f,
		children: /*#__PURE__*/ Q(hp.Provider, {
			value: _,
			children: g
		})
	});
}));
process.env.NODE_ENV !== "production" && (_p.displayName = "MenuRadioGroup");
// ../../node_modules/@base-ui/react/menu/radio-item/MenuRadioItemContext.mjs
var em = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (em.displayName = "MenuRadioItemContext");
function tm() {
	let e = Z.useContext(em);
	if (e === void 0) throw Error(process.env.NODE_ENV === "production" ? ic(35) : "Base UI: MenuRadioItemContext is missing. MenuRadioItem parts must be placed within <Menu.RadioItem>.");
	return e;
}
// ../../node_modules/@base-ui/react/menu/radio-item/MenuRadioItem.mjs
var nm = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: r, id: i, label: a, nativeButton: o = !1, disabled: s = !1, closeOnClick: c = !1, value: l, style: u, ...d } = e, f = x({
		guess: !0,
		label: a
	}), p = uf(!0), m = ur(i), { store: h } = ff(), g = h.useState("isActive", f.index), _ = h.useState("itemProps"), { value: v, setValue: y, disabled: b } = gp(), S = h.useState("disabled"), C = s || b || S, w = v === l, { getItemProps: T, itemRef: E } = tp({
		closeOnClick: c,
		disabled: C,
		highlighted: g,
		id: m,
		store: h,
		nativeButton: o,
		nodeId: p?.context.nodeId,
		itemMetadata: ep
	}), D = Z.useMemo(() => ({
		disabled: C,
		highlighted: g,
		checked: w
	}), [
		C,
		g,
		w
	]), O = J("div", e, {
		state: D,
		stateAttributesMapping: ip,
		props: [
			_,
			{
				role: "menuitemradio",
				"aria-checked": w,
				onClick: function(e) {
					let t = ui(ao, e.nativeEvent, void 0, { preventUnmountOnClose: er });
					y(l, t);
				}
			},
			d,
			T
		],
		ref: [
			E,
			t,
			f.ref
		]
	});
	return /*#__PURE__*/ Q(em.Provider, {
		value: D,
		children: O
	});
});
process.env.NODE_ENV !== "production" && (nm.displayName = "MenuRadioItem");
// ../../node_modules/@base-ui/react/menu/radio-item-indicator/MenuRadioItemIndicator.mjs
var rm = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, keepMounted: a = !1, ...o } = e, s = tm(), c = Z.useRef(null), { transitionStatus: l, mounted: u, setMounted: d } = pt(s.checked);
	dr({
		batch: !0,
		enabled: !s.checked,
		open: s.checked,
		ref: c,
		onComplete() {
			s.checked || d(!1);
		}
	});
	let f = {
		checked: s.checked,
		disabled: s.disabled,
		highlighted: s.highlighted,
		transitionStatus: l
	};
	return J("span", e, {
		state: f,
		stateAttributesMapping: ip,
		ref: [t, c],
		props: {
			"aria-hidden": !0,
			...o
		},
		enabled: a || u
	});
});
process.env.NODE_ENV !== "production" && (rm.displayName = "MenuRadioItemIndicator");
// ../../node_modules/@base-ui/react/menubar/MenubarContext.mjs
var im = /*#__PURE__*/ Z.createContext(null);
process.env.NODE_ENV !== "production" && (im.displayName = "MenubarContext");
function am(e) {
	let t = Z.useContext(im);
	if (t === null && !e) throw Error(process.env.NODE_ENV === "production" ? ic(5) : "Base UI: MenubarContext is missing. Menubar parts must be placed within <Menubar>.");
	return t;
}
// ../../node_modules/@base-ui/react/menu/store/MenuStore.mjs
var om = {
	...si,
	disabled: (e) => e.parent.type === "menubar" && e.parent.context.disabled || e.disabled,
	modal: (e) => (e.parent.type === void 0 || e.parent.type === "context-menu") && (e.modal ?? !0),
	openMethod: (e) => e.openMethod,
	allowMouseEnter: (e) => e.allowMouseEnter,
	highlightItemOnHover: (e) => e.highlightItemOnHover,
	parent: (e) => e.parent,
	rootId: (e) => e.parent.type === "menu" ? e.parent.store.select("rootId") : e.parent.type === void 0 ? e.rootId : e.parent.context.rootId,
	activeIndex: (e) => e.activeIndex,
	isActive: (e, t) => e.activeIndex === t,
	hoverEnabled: (e) => e.hoverEnabled,
	instantType: (e) => e.instantType,
	lastOpenChangeReason: (e) => e.openChangeReason,
	floatingTreeRoot: (e) => e.parent.type === "menu" ? e.parent.store.select("floatingTreeRoot") : e.floatingTreeRoot,
	floatingNodeId: (e) => e.floatingNodeId,
	floatingParentNodeId: (e) => e.floatingParentNodeId,
	itemProps: (e) => e.itemProps,
	closeDelay: (e) => e.closeDelay,
	adaptiveOrigin: (e) => e.adaptiveOrigin,
	keyboardEventRelay: (e) => {
		if (e.keyboardEventRelay) return e.keyboardEventRelay;
		if (e.parent.type === "menu") return e.parent.store.select("keyboardEventRelay");
	}
}, sm = class extends ua {
	constructor(e, t, n = !1) {
		let r = new di(), i = lm(r, t, n, e);
		super(i, cm(r), om), this.unsubscribeParentListener = this.observe("parent", (e) => {
			if (this.unsubscribeParentListener?.(), e.type === "menu") {
				let t = e.store.select("rootId"), n = e.store.select("floatingTreeRoot"), r = e.store.select("keyboardEventRelay");
				this.unsubscribeParentListener = e.store.subscribe(() => {
					let i = e.store.select("rootId"), a = e.store.select("floatingTreeRoot"), o = e.store.select("keyboardEventRelay");
					(t !== i || n !== a || r !== o) && (t = i, n = a, r = o, this.notifyAll());
				}), this.context.allowMouseUpTriggerRef = e.store.context.allowMouseUpTriggerRef;
			} else e.type !== void 0 && (this.context.allowMouseUpTriggerRef = e.context.allowMouseUpTriggerRef), this.unsubscribeParentListener = null;
		});
	}
	setOpen(e, t) {
		this.state.floatingRootContext.context.events.emit("setOpen", {
			open: e,
			eventDetails: t
		});
	}
	unsubscribeParentListener = null;
};
function cm(e) {
	return {
		positionerRef: /*#__PURE__*/ Z.createRef(),
		popupRef: /*#__PURE__*/ Z.createRef(),
		typingRef: { current: !1 },
		itemDomElements: { current: [] },
		itemLabels: { current: [] },
		allowMouseUpTriggerRef: { current: !1 },
		triggerFocusTargetRef: /*#__PURE__*/ Z.createRef(),
		beforeContentFocusGuardRef: /*#__PURE__*/ Z.createRef(),
		onOpenChangeComplete: void 0,
		triggerElements: e
	};
}
function lm(e, t, n = !1, r) {
	return {
		...li(e, t, n),
		disabled: !1,
		modal: !0,
		openMethod: null,
		allowMouseEnter: !1,
		highlightItemOnHover: !0,
		parent: { type: void 0 },
		rootId: void 0,
		activeIndex: null,
		hoverEnabled: !0,
		instantType: void 0,
		openChangeReason: null,
		floatingTreeRoot: new fr(),
		floatingNodeId: void 0,
		floatingParentNodeId: null,
		itemProps: mn,
		keyboardEventRelay: void 0,
		closeDelay: 0,
		adaptiveOrigin: void 0,
		...r
	};
}
// ../../node_modules/@base-ui/react/menu/submenu-root/MenuSubmenuRootContext.mjs
var um = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (um.displayName = "MenuSubmenuRootContext");
function dm() {
	return Z.useContext(um);
}
// ../../node_modules/@base-ui/react/menu/root/MenuRoot.mjs
var fm = hn(function(e) {
	let { children: t, open: n, onOpenChange: r, onOpenChangeComplete: i, defaultOpen: a = !1, disabled: o = !1, modal: s, loopFocus: c = !0, orientation: l = "vertical", actionsRef: u, closeParentOnEsc: d = !1, handle: f, triggerId: p, defaultTriggerId: m = null, highlightItemOnHover: g = !0 } = e, _ = mf(!0), v = ff(!0), y = am(!0), b = dm(), x = Z.useMemo(() => b && v ? {
		type: "menu",
		store: v.store
	} : y ? {
		type: "menubar",
		context: y
	} : _ && !v ? {
		type: "context-menu",
		context: _
	} : { type: void 0 }, [
		_,
		v,
		y,
		b
	]), S = _e(), C = _e(), w = aa(), T = x.type === "menu" ? x.store : void 0, E = (n ?? a) && T?.state.transitionStatus === "starting", D = or(() => E ? T?.state.instantType : void 0).current, O = function(e, t, n) {
		return or(() => new sm(e, t, n)).current;
	}({
		open: a,
		openProp: n,
		activeTriggerId: m,
		triggerIdProp: p,
		parent: x,
		disabled: o,
		highlightItemOnHover: g,
		modal: x.type === void 0 ? s : void 0,
		rootId: S,
		instantType: D
	}, C, w != null);
	O.useControlledProp("openProp", n), O.useControlledProp("triggerIdProp", p), O.useContextCallback("onOpenChangeComplete", i);
	let k = O.useState("floatingTreeRoot"), A = nc(k), j = O.useState("open"), M = O.useState("activeTriggerElement"), N = O.useState("positionerElement"), P = O.useState("hoverEnabled"), F = O.useState("disabled"), ee = O.useState("lastOpenChangeReason"), I = O.useState("parent"), R = O.useState("activeIndex"), z = O.useState("payload"), B = O.useState("floatingParentNodeId"), te = Z.useRef(null), V = Z.useRef(I.type !== "context-menu"), re = gr(), H = Z.useRef(!0), ie = gr(), U = B != null;
	process.env.NODE_ENV !== "production" && I.type !== void 0 && s !== void 0 && console.warn("Base UI: The `modal` prop is not supported on nested menus. It will be ignored.");
	let { openMethod: W, triggerProps: ae } = h(j);
	O.useSyncedValues({
		disabled: o,
		highlightItemOnHover: g,
		modal: I.type === void 0 ? s : void 0,
		openMethod: W,
		rootId: S
	}), ts(O);
	let { forceUnmount: G, transitionStatus: K } = _a(j, O, () => {
		O.set("allowMouseEnter", !1);
	}, E), oe = et(O.context.popupRef);
	Z.useEffect(() => {
		if (D === void 0) return;
		let e = () => {
			O.state.instantType === D && O.set("instantType", void 0);
		};
		if (!j) {
			e();
			return;
		}
		if (K !== void 0) return;
		if (O.context.popupRef.current == null) {
			e();
			return;
		}
		let t = new AbortController();
		return oe(e, t.signal), () => {
			t.abort();
		};
	}, [
		D,
		j,
		K,
		oe,
		O
	]), ps(() => {
		_ && !v ? O.update({
			parent: {
				type: "context-menu",
				context: _
			},
			floatingNodeId: A,
			floatingParentNodeId: w
		}) : v && O.update({
			floatingNodeId: A,
			floatingParentNodeId: w
		});
	}, [
		_,
		v,
		A,
		w,
		O
	]), Z.useEffect(() => {
		j || (te.current = null), I.type === "context-menu" && (j ? re.start(500, () => {
			V.current = !0;
		}) : (re.clear(), V.current = !1));
	}, [
		re,
		j,
		I.type
	]), ps(() => {
		!j && !P && O.set("hoverEnabled", !0);
	}, [
		j,
		P,
		O
	]);
	let se = Y((e, t) => {
		let n = t.reason;
		if (!e && !O.select("open") || j === e && t.trigger === M && ee === n) return;
		let i = la(t);
		if (!e && t.trigger == null && (t.trigger = M ?? void 0), r?.(e, t), t.isCanceled) return;
		O.state.floatingRootContext.dispatchOpenChange(e, t);
		let a = t.event;
		if (e === !1 && a?.type === "click" && a.pointerType === "touch" && !H.current) return;
		e && n === "trigger-focus" ? (H.current = !1, ie.start(300, () => {
			H.current = !0;
		})) : (H.current = !0, ie.clear());
		let o = (n === "trigger-press" || n === "item-press") && a.detail === 0, s = !e && (n === "escape-key" || n == null);
		te.current = t.event;
		let c = co(O.state, e, t.trigger, i());
		c.openChangeReason = n, c.instantType = I.type === "menubar" && (n === "trigger-focus" || n === "focus-out" || n === "trigger-hover" || n === "list-navigation" || n === "sibling-open") ? "group" : o || s ? o ? "click" : "dismiss" : void 0, O.update(c);
	}), ce = cs({
		popupStore: O,
		floatingRootContext: O.state.floatingRootContext,
		floatingId: C,
		nested: w != null,
		onOpenChange: se
	}), le = ce.context.events;
	ps(() => {
		let e = ({ open: e, eventDetails: t }) => se(e, t);
		return le.on("setOpen", e), () => {
			le?.off("setOpen", e);
		};
	}, [le, se]);
	let q = Z.useCallback(() => {
		O.setOpen(!1, ui(ha));
	}, [O]), ue;
	Z.useImperativeHandle(u, () => ({
		unmount: G,
		close: q
	}), [G, q]), I.type === "context-menu" && (ue = I.context), Z.useImperativeHandle(ue?.positionerRef, () => N, [N]), Z.useImperativeHandle(ue?.actionsRef, () => ({ setOpen: se }), [se]);
	let J = fa(ce, {
		enabled: !F,
		bubbles: { escapeKey: d && I.type === "menu" },
		outsidePress() {
			return I.type !== "context-menu" || te.current?.type === "contextmenu" || V.current;
		},
		externalTree: U ? k : void 0
	}), fe = hr(), pe = Z.useCallback((e) => {
		O.select("activeIndex") !== e && O.set("activeIndex", e);
	}, [O]), me = L(ce, {
		enabled: !F,
		listRef: O.context.itemDomElements,
		activeIndex: R,
		nested: I.type !== void 0,
		loopFocus: c,
		orientation: l,
		parentOrientation: I.type === "menubar" ? I.context.orientation : void 0,
		rtl: fe === "rtl",
		disabledIndices: fn,
		onNavigate: pe,
		openOnArrowKeyDown: I.type !== "context-menu",
		externalTree: U ? k : void 0,
		focusItemOnHover: g
	}), ge = Z.useCallback((e) => {
		O.context.typingRef.current = e;
	}, [O]), tt = ne(ce, {
		enabled: !F,
		listRef: O.context.itemLabels,
		elementsRef: O.context.itemDomElements,
		activeIndex: R,
		resetMs: 500,
		onMatch: (e) => {
			j && e !== R && O.set("activeIndex", e);
		},
		onTyping: ge
	}), nt = Z.useMemo(() => {
		let e = he(tt.reference, me.reference, J.reference, { onMouseMove() {
			O.set("allowMouseEnter", !0);
		} }, ae);
		return e["aria-haspopup"] = "menu", e["aria-expanded"] = j, e;
	}, [
		O,
		tt.reference,
		me.reference,
		J.reference,
		ae,
		j
	]), rt = Z.useMemo(() => {
		let e = he(me.trigger, J.trigger, ae);
		return e["aria-haspopup"] = "menu", e["aria-expanded"] = !1, e;
	}, [
		me.trigger,
		J.trigger,
		ae
	]);
	or(() => (O.update({ inactiveTriggerProps: rt }), null));
	let it = Z.useMemo(() => he(rr, {
		id: C,
		role: "menu",
		"aria-orientation": l === "horizontal" ? "horizontal" : void 0,
		"aria-labelledby": M?.id,
		onMouseMove() {
			O.set("allowMouseEnter", !0), I.type === "menu" && O.set("hoverEnabled", !1);
		},
		onClick() {
			O.select("hoverEnabled") && O.set("hoverEnabled", !1);
		},
		onKeyDown(e) {
			let t = O.select("keyboardEventRelay");
			t && !e.isPropagationStopped() && t(e);
		}
	}, tt.floating, me.floating, J.floating), [
		M,
		C,
		l,
		I.type,
		O,
		tt.floating,
		me.floating,
		J.floating
	]), at = me.item ?? mn;
	na(O, {
		floatingRootContext: ce,
		activeTriggerProps: nt,
		inactiveTriggerProps: rt,
		popupProps: it,
		itemProps: at
	});
	let ot = Z.useMemo(() => ({
		store: O,
		parent: x
	}), [O, x]), st = /*#__PURE__*/ $(df.Provider, {
		value: ot,
		children: [f && /*#__PURE__*/ Q(de, {
			handle: f,
			store: O
		}), typeof t == "function" ? t({ payload: z }) : t]
	});
	return I.type === void 0 || I.type === "context-menu" ? /*#__PURE__*/ Q(ds, {
		externalTree: k,
		children: st
	}) : st;
});
process.env.NODE_ENV !== "production" && (fm.displayName = "MenuRoot");
// ../../node_modules/@base-ui/react/menu/submenu-root/MenuSubmenuRoot.mjs
function pm(e) {
	let t = ff().store, n = Z.useMemo(() => ({ parentMenu: t }), [t]);
	return /*#__PURE__*/ Q(um.Provider, {
		value: n,
		children: /*#__PURE__*/ Q(fm, { ...e })
	});
}
// ../../node_modules/@base-ui/react/internals/composite/item/useCompositeItem.mjs
function mm(e = {}) {
	let { highlightItemOnHover: t, highlightedIndex: n, onHighlightedIndexChange: r } = to(), { ref: i, index: a } = x(e), o = n === a, s = Z.useRef(null), c = cn(i, s);
	return {
		compositeProps: {
			tabIndex: o ? 0 : -1,
			onFocus() {
				r(a);
			},
			onMouseMove() {
				let e = s.current;
				if (!t || !e) return;
				let n = e.hasAttribute("disabled") || e.ariaDisabled === "true";
				!o && !n && e.focus();
			}
		},
		compositeRef: c,
		index: a
	};
}
// ../../node_modules/@base-ui/react/internals/composite/item/CompositeItem.mjs
function hm(e) {
	let { render: t, className: n, style: r, state: i = mn, props: a = fn, refs: o = fn, metadata: s, stateAttributesMapping: c, tag: l = "div", ...u } = e, { compositeProps: d, compositeRef: f } = mm({ metadata: s });
	return J(l, e, {
		state: i,
		ref: [f, ...o],
		props: [
			d,
			...a,
			u
		],
		stateAttributesMapping: c
	});
}
// ../../node_modules/@base-ui/react/menu/utils/findRootOwnerId.mjs
function gm(e) {
	if (cr(e) && e.hasAttribute("data-rootownerid")) return e.getAttribute("data-rootownerid");
	if (!oc(e)) return gm(dt(e));
}
// ../../node_modules/@base-ui/react/utils/popups/useTriggerFocusGuards.mjs
function _m(e, t) {
	let n = Z.useRef(null);
	return {
		preFocusGuardRef: n,
		handlePreFocusGuardFocus: function(t) {
			hl.flushSync(() => {
				e.setOpen(!1, ui(es, t.nativeEvent, t.currentTarget));
			}), dn(n.current)?.focus();
		},
		handleFocusTargetFocus: function(n) {
			let r = e.select("positionerElement");
			if (r && lr(n, r)) e.context.beforeContentFocusGuardRef.current?.focus();
			else {
				hl.flushSync(() => {
					e.setOpen(!1, ui(es, n.nativeEvent, n.currentTarget));
				});
				let i = tn(e.context.triggerFocusTargetRef.current || t.current);
				for (; i !== null && ia(r, i);) {
					let e = i;
					if ((i = nr(i)) === e) break;
				}
				i?.focus();
			}
		}
	};
}
// ../../node_modules/@base-ui/react/utils/useMixedToggleClickHandler.mjs
function eh(e) {
	let { enabled: t = !0, mouseDownAction: n, open: r } = e, i = Z.useRef(!1);
	return Z.useMemo(() => t ? {
		onMouseDown: (e) => {
			(n === "open" && !r || n === "close" && r) && (i.current = !0, ro(e.currentTarget).addEventListener("click", () => {
				i.current = !1;
			}, { once: !0 }));
		},
		onClick: (e) => {
			i.current && (i.current = !1, e.preventBaseUIHandler());
		}
	} : mn, [
		t,
		n,
		r
	]);
}
// ../../node_modules/@base-ui/react/menu/trigger/MenuTrigger.mjs
var th = tr(function(e, t) {
	let { render: n, className: r, style: i, disabled: a = !1, nativeButton: o = !0, id: s, openOnHover: c, delay: l = 100, closeDelay: u = 0, handle: d, payload: f, ...p } = e, m = ff(!0), h = nn(d) ?? m?.store;
	if (!h) throw Error(process.env.NODE_ENV === "production" ? ic(85) : "Base UI: <Menu.Trigger> must be either used within a <Menu.Root> component or provided with a handle.");
	let g = ur(s), v = h.useState("isTriggerActive", g), y = h.useState("floatingRootContext"), b = h.useState("isOpenedByTrigger", g), x = h.useState("triggerPopupId", g), S = Z.useRef(null), C = function() {
		let e = am(!0);
		return Z.useMemo(() => e ? {
			type: "menubar",
			context: e
		} : { type: void 0 }, [e]);
	}(), w = to(!0), T = _s(), E = Z.useMemo(() => T ?? new fr(), [T]), D = nc(E), O = aa(), { registerTrigger: k, isMountedByThisTrigger: A } = sa(g, S, h, {
		payload: f,
		closeDelay: u,
		parent: C,
		floatingTreeRoot: E,
		floatingNodeId: D,
		floatingParentNodeId: O,
		keyboardEventRelay: w?.relayKeyboardEvent
	}), j = C.type === "menubar", M = h.useState("disabled"), P = a || M || j && C.context.disabled, { getButtonProps: F, buttonRef: ee } = it({
		disabled: P,
		native: o
	});
	Z.useEffect(() => {
		!b && C.type === void 0 && (h.context.allowMouseUpTriggerRef.current = !1);
	}, [
		h,
		b,
		C.type
	]);
	let I = Z.useRef(null), L = gr(), R = Y((e) => {
		if (!I.current) return;
		L.clear(), h.context.allowMouseUpTriggerRef.current = !1;
		let t = e.target;
		ia(I.current, t) || ia(h.select("positionerElement"), t) || t === I.current || t != null && gm(t) === h.select("rootId") || _(e, I.current) || E.events.emit("close", {
			domEvent: e,
			reason: fi
		});
	});
	Z.useEffect(() => {
		b && h.select("lastOpenChangeReason") === "trigger-hover" && ro(I.current).addEventListener("mouseup", R, { once: !0 });
	}, [
		b,
		R,
		h
	]);
	let z = j && C.context.hasSubmenuOpen, B = ft(y, {
		enabled: (c ?? z) && !P && (!j || z && !A),
		handleClose: ri({ blockPointerEvents: !j }),
		mouseOnly: !0,
		move: !1,
		restMs: C.type === void 0 ? l : void 0,
		delay: { close: u },
		triggerElementRef: S,
		externalTree: E,
		isActiveTrigger: v,
		isClosing: () => h.select("transitionStatus") === "ending"
	}), te = nh(b, h.select("lastOpenChangeReason")), ne = N(y, {
		enabled: !P,
		event: b && j ? "click" : "mousedown",
		toggle: !0,
		ignoreMouse: !1,
		stickIfOpen: C.type === void 0 && te
	}), V = ho(y, { enabled: !P && z }), re = eh({
		open: b,
		enabled: j,
		mouseDownAction: "open"
	}), H = Z.useMemo(() => he(V.reference, ne.reference), [V.reference, ne.reference]), ie = h.useState("triggerProps", A), { preFocusGuardRef: U, handlePreFocusGuardFocus: W, handleFocusTargetFocus: ae } = _m(h, S), G = {
		disabled: P,
		open: b
	}, K = [
		I,
		t,
		ee,
		k,
		S
	], oe = [
		H,
		B ?? mn,
		ie,
		{
			"aria-haspopup": "menu",
			"aria-controls": x,
			id: g,
			onMouseDown: (e) => {
				h.select("open") || (L.start(200, () => {
					h.context.allowMouseUpTriggerRef.current = !0;
				}), ro(e.currentTarget).addEventListener("mouseup", R, { once: !0 }));
			}
		},
		j ? { role: "menuitem" } : {},
		re,
		p,
		F
	], se = J("button", e, {
		enabled: !j,
		stateAttributesMapping: rs,
		state: G,
		ref: K,
		props: oe
	});
	return j ? /*#__PURE__*/ Q(hm, {
		tag: "button",
		render: n,
		className: r,
		style: i,
		state: G,
		refs: K,
		props: oe,
		stateAttributesMapping: rs
	}) : b ? /*#__PURE__*/ $(Z.Fragment, { children: [
		/*#__PURE__*/ Q(ci, {
			ref: U,
			onFocus: W
		}, `${g}-pre-focus-guard`),
		/*#__PURE__*/ Q(Z.Fragment, { children: se }, g),
		/*#__PURE__*/ Q(ci, {
			ref: h.context.triggerFocusTargetRef,
			onFocus: ae
		}, `${g}-post-focus-guard`)
	] }) : /*#__PURE__*/ Q(Z.Fragment, { children: se }, g);
});
process.env.NODE_ENV !== "production" && (th.displayName = "MenuTrigger");
function nh(e, t) {
	let n = gr(), [r, i] = Z.useState(!1);
	return ps(() => {
		e && t === "trigger-hover" ? (i(!0), n.start(500, () => {
			i(!1);
		})) : e || (n.clear(), i(!1));
	}, [
		e,
		t,
		n
	]), r;
}
// ../../node_modules/@base-ui/react/menu/submenu-trigger/MenuSubmenuTrigger.mjs
var rh = { "aria-expanded": void 0 }, ih = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, label: o, id: s, nativeButton: c = !1, openOnHover: l = !0, delay: u = 100, closeDelay: d = 0, disabled: f = !1, ...p } = e, m = dm();
	if (!m?.parentMenu) throw Error(process.env.NODE_ENV === "production" ? ic(37) : "Base UI: <Menu.SubmenuTrigger> must be placed in <Menu.SubmenuRoot>.");
	let h = x({
		guess: !0,
		label: o
	}), g = uf(), { store: _ } = ff(), v = ur(s), y = _.useState("open"), b = _.useState("floatingRootContext"), S = _.useState("floatingTreeRoot"), C = _.useState("triggerPopupId", v), w = oo(v, _), T = Y((e) => {
		w(e), e !== null && _.select("open") && _.select("activeTriggerId") == null && _.update({
			activeTriggerId: v ?? null,
			activeTriggerElement: e,
			closeDelay: d
		});
	}), E = Z.useRef(null), D = Z.useCallback((e) => {
		E.current = e, _.set("activeTriggerElement", e);
	}, [_]);
	ps(() => (T(E.current), () => T(null)), [
		T,
		v,
		_
	]), _.useSyncedValue("closeDelay", d);
	let O = m.parentMenu, k = _.useState("disabled"), A = O.useState("disabled"), j = f || k || A;
	process.env.NODE_ENV !== "production" && Z.useEffect(() => {
		let e = E.current;
		if (e && a(e) && !j) {
			let e = st.captureOwnerStack?.() || "";
			lt(`A disabled element was detected on <Menu.SubmenuTrigger>. To properly disable the trigger, use the \`disabled\` prop on the component instead of setting it on the rendered element.${e}`);
		}
	});
	let M = O.useState("itemProps"), P = O.useState("isActive", h.index), F = Z.useMemo(() => ({
		type: "submenu-trigger",
		setActive() {
			O.select("highlightItemOnHover") && O.set("activeIndex", h.index);
		}
	}), [O, h.index]), { getItemProps: ee, itemRef: I } = tp({
		closeOnClick: !1,
		disabled: j,
		highlighted: P,
		id: v,
		store: _,
		typingRef: O.context.typingRef,
		nativeButton: c,
		itemMetadata: F,
		nodeId: g?.context.nodeId
	}), L = _.useState("hoverEnabled"), R = ft(b, {
		enabled: L && l && !j,
		handleClose: ri({ blockPointerEvents: !0 }),
		mouseOnly: !0,
		move: !0,
		restMs: u,
		delay: {
			open: u,
			close: d
		},
		shouldOpen: u > 0 ? () => O.select("allowMouseEnter") : void 0,
		triggerElementRef: E,
		externalTree: S,
		isClosing: () => _.select("transitionStatus") === "ending",
		guardStaleOpen: !0
	}), z = N(b, {
		enabled: !j,
		event: "mousedown",
		toggle: !l,
		ignoreMouse: l,
		stickIfOpen: !1
	}).reference ?? mn, B = _.useState("triggerProps", !0);
	delete B.id;
	let te = {
		disabled: j,
		highlighted: P,
		open: y
	}, ne = _.useState("openMethod"), V = _.useState("lastOpenChangeReason") === "list-navigation" || ne === "keyboard";
	return J("div", e, {
		state: te,
		stateAttributesMapping: oa,
		props: [
			z,
			R,
			B,
			M,
			y && V && rt ? rh : void 0,
			{
				"aria-controls": C,
				tabIndex: y || P ? 0 : -1,
				onBlur() {
					P && O.set("activeIndex", null);
				}
			},
			p,
			ee
		],
		ref: [
			t,
			h.ref,
			I,
			T,
			D
		]
	});
});
process.env.NODE_ENV !== "production" && (ih.displayName = "MenuSubmenuTrigger");
// ../ui-foundation/src/lib/adopted/ActionMenu.tsx
function ah({ options: e, disabled: t, portalContainer: n, collisionBoundary: r, owner: i, selectionMode: a }) {
	return e.map((e, o) => {
		let s = /* @__PURE__ */ $(ml, { children: [
			e.icon && /* @__PURE__ */ Q("span", {
				"data-pc-ui": "",
				className: "pc-action-menu-icon",
				children: e.icon
			}),
			/* @__PURE__ */ Q("span", {
				"data-pc-ui": "",
				className: "pc-action-menu-label",
				children: e.label
			}),
			e.shortcut && /* @__PURE__ */ Q("span", {
				"data-pc-ui": "",
				className: "pc-action-menu-shortcut",
				children: e.shortcut
			}),
			e.trailingIcon && /* @__PURE__ */ Q("span", {
				"data-pc-ui": "",
				className: "pc-action-menu-icon",
				children: e.trailingIcon
			})
		] }), c = {
			disabled: t || e.disabled,
			className: X("pc-action-menu-item", e.className),
			"data-pc-control-ramp": "",
			"data-variant": e.theme,
			"data-theme": e.theme,
			"data-selected": e.selected ? "true" : void 0,
			"data-disabled": t || e.disabled ? "true" : void 0,
			nativeButton: !0,
			render: /* @__PURE__ */ Q("button", {
				"data-pc-ui": "",
				type: "button",
				onClick: t || e.disabled ? void 0 : e.onSelect
			})
		}, l = e.link && !c.disabled ? /* @__PURE__ */ Q(lp, {
			className: c.className,
			"data-pc-ui": "",
			"data-pc-control-ramp": "",
			"data-variant": e.theme,
			"data-theme": e.theme,
			"data-selected": e.selected ? "true" : void 0,
			closeOnClick: e.closeOnSelect ?? !0,
			render: e.link,
			children: s
		}) : a === "single" && e.selected !== void 0 ? /* @__PURE__ */ $(nm, {
			disabled: c.disabled,
			className: c.className,
			"data-pc-control-ramp": "",
			"data-variant": e.theme,
			"data-theme": e.theme,
			"data-selected": e.selected ? "true" : void 0,
			nativeButton: !0,
			render: c.render,
			value: e.id ?? String(o),
			closeOnClick: e.closeOnSelect ?? !0,
			children: [/* @__PURE__ */ Q("span", {
				"data-pc-ui": "",
				className: "pc-action-menu-check",
				children: /* @__PURE__ */ Q(rm, { children: /* @__PURE__ */ Q(ss, {
					strokeWidth: ii,
					size: 16,
					"aria-hidden": "true"
				}) })
			}), s]
		}) : e.selected === void 0 ? /* @__PURE__ */ Q(cp, {
			...c,
			closeOnClick: e.closeOnSelect ?? !0,
			children: s
		}) : /* @__PURE__ */ $(ap, {
			...c,
			checked: e.selected,
			closeOnClick: e.closeOnSelect ?? !0,
			children: [/* @__PURE__ */ Q("span", {
				"data-pc-ui": "",
				className: "pc-action-menu-check",
				children: /* @__PURE__ */ Q(op, { children: /* @__PURE__ */ Q(ss, {
					strokeWidth: ii,
					size: 16,
					"aria-hidden": "true"
				}) })
			}), s]
		}), u = (e) => {
			let o = /* @__PURE__ */ Q(ah, {
				options: e,
				disabled: t,
				portalContainer: n,
				collisionBoundary: r,
				owner: i,
				selectionMode: a
			});
			return a === "single" ? /* @__PURE__ */ Q(_p, {
				value: e.find((e) => e.selected)?.id ?? "",
				children: o
			}) : o;
		};
		return /* @__PURE__ */ $(hc, { children: [
			o > 0 && e.separatorBefore && /* @__PURE__ */ Q(ou, {
				"data-pc-ui": "",
				className: "pc-action-menu-separator"
			}),
			e.groupLabel && /* @__PURE__ */ Q("div", {
				"data-pc-ui": "",
				className: "pc-action-menu-heading",
				children: e.groupLabel
			}),
			/* @__PURE__ */ $("div", {
				"data-pc-ui": "",
				role: "none",
				className: e.trailingAction ? "pc-action-menu-row" : "contents",
				children: [e.renderSubmenu || e.children?.length ? /* @__PURE__ */ $(pm, { children: [/* @__PURE__ */ $(ih, {
					...c,
					children: [s, /* @__PURE__ */ Q(gi, {
						"data-pc-ui": "",
						strokeWidth: ii,
						"aria-hidden": "true",
						className: "pc-action-menu-chevron"
					})]
				}), /* @__PURE__ */ Q(pp, {
					container: n ?? void 0,
					children: /* @__PURE__ */ Q(mp, {
						"data-pc-ui": "",
						className: "pc-action-menu-positioner",
						side: "inline-end",
						align: "start",
						sideOffset: 8,
						alignOffset: -4,
						collisionBoundary: r ?? [],
						collisionPadding: 8,
						collisionAvoidance: {
							side: "flip",
							align: "shift",
							fallbackAxisSide: "end"
						},
						positionMethod: r ? "absolute" : "fixed",
						children: /* @__PURE__ */ Q(up, {
							"data-pc-ui": "",
							"data-pc-control-ramp": "",
							"data-pc-menu-owner": i,
							className: "pc-action-menu pc-popup-motion pc-inverted-menu",
							"aria-label": typeof e.label == "string" ? e.label : void 0,
							children: e.renderSubmenu ? e.renderSubmenu(u) : u(e.children ?? [])
						})
					})
				})] }) : l, e.trailingAction && /* @__PURE__ */ Q(cp, {
					className: "pc-action-menu-item pc-action-menu-trailing-action",
					"data-pc-control-ramp": "",
					"aria-label": e.trailingAction.ariaLabel,
					"data-variant": e.trailingAction.theme,
					"data-theme": e.trailingAction.theme,
					"data-disabled": t || e.disabled || e.trailingAction.disabled ? "true" : void 0,
					disabled: t || e.disabled || e.trailingAction.disabled,
					nativeButton: !0,
					render: /* @__PURE__ */ Q("button", {
						"data-pc-ui": "",
						type: "button",
						onClick: t || e.disabled || e.trailingAction.disabled ? void 0 : e.trailingAction.onSelect
					}),
					children: /* @__PURE__ */ Q("span", {
						"data-pc-ui": "",
						className: "pc-action-menu-icon",
						children: e.trailingAction.icon
					})
				})]
			})
		] }, e.id ?? o);
	});
}
function oh({ id: e, options: n = [], header: r, selectionMode: i, trigger: a, onOpenChange: o, isOpen: s, disabled: c, align: l = "start", widthMode: u = "content", lockPlacementWhileOpen: d, labelledBy: f, className: p, anchorRef: m, usePortal: h = !1, portalContainer: g, focusOnOpen: _ = !1, onRequestClose: v, theme: y, side: b }) {
	let x = ge(), S = ar(), C = g ?? S, w = ul(null), T = il((e) => {
		w.current = e;
	}, []), E = ul(null), [D, O] = dl(null), k = il((e) => {
		E.current = e, O(e?.parentElement ?? null);
	}, []), A = C ?? (h ? x : D), j = ul(null), M = ul(null), N = sl(), P = ul(!1), F = ul(!1);
	ol(() => {
		P.current = !1, s || (F.current = !1);
	}, [s]);
	let [ee, I] = dl(null), L = il(() => {
		P.current || (P.current = !0, o?.(!1), v?.());
	}, [o, v]), R = _t(s, L) && n.length > 0, z = t({
		open: R,
		onClose: v,
		anchorRef: m,
		popup: j,
		container: C,
		usePortal: h,
		menuOwner: N
	}), B = il(() => m?.current ?? w.current ?? E.current?.parentElement ?? null, [m]), { side: te, resolveAnchor: ne } = re({
		open: R && d === !0,
		anchor: B,
		popup: ee,
		boundary: h ? C : null,
		lockPlacement: d
	}), V = il((e) => {
		j.current = e, I(e);
	}, []);
	return ol(() => {
		if (!R) return;
		let e = B()?.ownerDocument, t = B(), n = e?.activeElement;
		n instanceof HTMLElement && t?.contains(n) && n.matches("button,[role=button]") ? M.current = n : t?.matches("button,[role=button]") ? M.current = t : M.current = t?.querySelector("button[aria-haspopup]") ?? (n instanceof HTMLElement ? n : null);
	}, [
		R,
		_,
		B
	]), /* @__PURE__ */ $(fm, {
		open: R,
		modal: !1,
		onOpenChange: (e, t) => {
			(a || t.reason !== "sibling-open") && (e ? o?.(!0) : t.reason === "outside-press" && t.event.target instanceof Node && B()?.contains(t.event.target) || L());
		},
		children: [
			a && /* @__PURE__ */ Q(th, {
				ref: T,
				render: a
			}),
			/* @__PURE__ */ Q("span", {
				"data-pc-ui": "",
				ref: k,
				style: { display: "contents" }
			}),
			/* @__PURE__ */ Q(pp, {
				container: h ? C ?? x ?? void 0 : E,
				children: /* @__PURE__ */ Q(mp, {
					"data-pc-ui": "",
					anchor: d ? ne : B,
					side: b ?? (d ? te : "bottom"),
					align: l,
					sideOffset: 4,
					collisionPadding: 8,
					collisionBoundary: C ?? "clipping-ancestors",
					collisionAvoidance: !d || b ? {
						side: "flip",
						align: "shift",
						fallbackAxisSide: "end"
					} : {
						side: "none",
						align: "shift",
						fallbackAxisSide: "none"
					},
					positionMethod: h && !C ? "fixed" : "absolute",
					className: "pc-action-menu-positioner",
					children: /* @__PURE__ */ $(up, {
						"data-pc-ui": "",
						"data-pc-control-ramp": "",
						ref: V,
						id: e,
						"aria-labelledby": f,
						"data-dropdown-menu-owner": f,
						"data-pc-menu-owner": N,
						"data-theme": y,
						onFocus: (e) => {
							_ && !F.current && (F.current = !0, e.target === e.currentTarget && e.currentTarget.querySelector("[role^=\"menuitem\"]:not([data-disabled])")?.focus());
						},
						finalFocus: () => {
							let e = j.current, t = e?.ownerDocument.activeElement;
							if (t instanceof HTMLElement && t !== e?.ownerDocument.body && t !== M.current && !e?.contains(t)) return !1;
							let n = M.current;
							return n?.isConnected && !n.closest("[hidden], [inert]") ? n : !1;
						},
						onPointerDownCapture: z,
						onKeyDownCapture: z,
						className: X("pc-action-menu pc-popup-motion pc-inverted-menu", u === "anchor" ? "w-[var(--anchor-width)]" : "min-w-[min(max(12rem,var(--anchor-width)),var(--available-width))]", p),
						children: [r && /* @__PURE__ */ $(ml, { children: [/* @__PURE__ */ Q("div", {
							"data-pc-ui": "",
							className: "pc-action-menu-heading",
							children: r
						}), /* @__PURE__ */ Q(ou, {
							"data-pc-ui": "",
							className: "pc-action-menu-separator"
						})] }), i === "single" ? /* @__PURE__ */ Q(_p, {
							value: n.find((e) => e.selected)?.id ?? "",
							children: /* @__PURE__ */ Q(ah, {
								options: n,
								disabled: c,
								portalContainer: A,
								collisionBoundary: C,
								owner: N,
								selectionMode: "single"
							})
						}) : /* @__PURE__ */ Q(ah, {
							options: n,
							disabled: c,
							portalContainer: A,
							collisionBoundary: C,
							owner: N
						})]
					})
				})
			})
		]
	});
}
// ../ui-foundation/src/lib/DropdownListItem.tsx
var sh = gn("pc-menu-option-action absolute end-1 top-1/2 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-[var(--pc-radius-lg)]", "cursor-pointer", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--pc-resolved-theme-foreground)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--pc-resolved-theme-surface)]", "forced-colors:focus-visible:outline-solid forced-colors:focus-visible:outline-2 forced-colors:focus-visible:outline-offset-2 forced-colors:focus-visible:outline-[CanvasText]", "disabled:cursor-not-allowed disabled:text-[var(--pc-color-foreground-muted)]"), ch = nl(function({ wrapperAs: e = "div", wrapperId: t, wrapperRole: n, wrapperAriaSelected: r, wrapperAriaDisabled: i, label: a, description: o, leading: s, trailing: c, selected: l = !1, highlighted: u = !1, disabled: d = !1, suppressDisabledCursor: f = !1, theme: p, role: m, ariaSelected: h, onClick: g, onMouseEnter: _, trailingAction: y, className: b }, x) {
	let S = e, C = ms(p), w = ms(y?.theme ?? p), T = X(G, y ? "pe-10" : void 0, f ? "disabled:cursor-default" : void 0, b);
	return tl(S, {
		"data-pc-ui": "",
		id: t,
		role: n,
		"aria-selected": r,
		"aria-disabled": i,
		className: B
	}, /* @__PURE__ */ $(ml, { children: [/* @__PURE__ */ Q("button", {
		"data-pc-ui": "",
		ref: x,
		type: "button",
		role: m,
		"aria-selected": h,
		disabled: d,
		"data-pc-control-ramp": "",
		"data-theme": C,
		"data-highlighted": u ? "" : void 0,
		"data-selected": l ? "true" : void 0,
		"data-disabled": d ? "true" : void 0,
		className: T,
		onClick: g,
		onMouseEnter: _,
		children: /* @__PURE__ */ Q(v, {
			leading: s,
			label: a,
			description: o,
			trailing: c
		})
	}), y ? /* @__PURE__ */ Q("button", {
		"data-pc-ui": "",
		type: "button",
		"data-pc-control-ramp": "",
		role: y.role,
		"aria-label": y.ariaLabel,
		disabled: d || y.disabled,
		"data-theme": w,
		"data-disabled": d || y.disabled ? "true" : void 0,
		className: sh,
		onClick: y.onClick,
		children: /* @__PURE__ */ Q("span", {
			"data-pc-ui": "",
			className: "flex h-4 w-4 items-center justify-center",
			children: y.icon
		})
	}) : null] }));
});
// ../ui-foundation/src/lib/adopted/AnchoredOverlay.tsx
function lh({ open: e, onClose: n, anchorRef: r, portalContainer: a, usePortal: o = !1, align: s, side: c, widthMode: l, lockPlacementWhileOpen: u, id: d, role: f, labelledBy: p, initialFocus: h = !1, theme: _, className: v, onKeyDown: y, children: b }) {
	let x = ln(), S = e && x;
	ol(() => {
		e && !x && n?.();
	}, [
		e,
		x,
		n
	]);
	let C = ge(), w = ar(), T = a ?? w, E = ul(null), D = ul(null), [O, k] = dl(null), A = t({
		open: S,
		onClose: n,
		anchorRef: r,
		popup: D,
		container: T,
		usePortal: o
	}), j = il(() => r?.current ?? E.current?.parentElement, [r]), { side: M, resolveAnchor: N } = re({
		open: S,
		anchor: j,
		popup: O,
		boundary: o ? T : null,
		lockPlacement: u
	}), P = il((e) => {
		D.current = e, k(e);
	}, []), F = /* @__PURE__ */ Q(i, {
		"data-pc-ui": "",
		anchor: N,
		side: c ?? M,
		collisionAvoidance: c ? {
			side: "flip",
			align: "shift",
			fallbackAxisSide: "end"
		} : {
			side: "none",
			align: "shift",
			fallbackAxisSide: "none"
		},
		align: s,
		sideOffset: 8,
		collisionPadding: 12,
		collisionBoundary: T ?? "clipping-ancestors",
		positionMethod: o && !T ? "fixed" : "absolute",
		className: "z-[2200] isolate",
		children: /* @__PURE__ */ Q(V, {
			"data-pc-ui": "",
			ref: P,
			id: d,
			role: f,
			"aria-labelledby": p,
			"data-dropdown-menu-owner": p,
			"data-theme": _,
			initialFocus: h,
			finalFocus: !0,
			onKeyDown: y,
			onPointerDownCapture: A,
			onMouseDownCapture: A,
			onTouchStartCapture: A,
			onKeyDownCapture: A,
			className: X("max-h-[var(--available-height)] max-w-[var(--available-width)]", l === "anchor" ? "w-[var(--anchor-width)] min-w-0" : "min-w-[min(max(12rem,var(--anchor-width)),var(--available-width))]", v),
			children: b
		})
	});
	return /* @__PURE__ */ $(m, {
		open: S,
		modal: !1,
		onOpenChange: (e, t) => {
			if (e) return;
			let i = t.event.target;
			t.reason === "outside-press" && i instanceof Node && r?.current?.contains(i) || n?.();
		},
		children: [/* @__PURE__ */ Q("span", {
			"data-pc-ui": "",
			ref: E,
			style: { display: "contents" }
		}), /* @__PURE__ */ Q(g, {
			"data-pc-ui": "",
			container: o ? T ?? C ?? void 0 : E,
			children: F
		})]
	});
}
// ../ui-foundation/src/lib/DropdownMenu.tsx
function uh(e) {
	return e.renderContent === void 0 && (e.menuRole ?? "menu") === "menu" ? /* @__PURE__ */ Q(oh, { ...e }) : /* @__PURE__ */ Q(dh, { ...e });
}
function dh({ id: e, options: t = [], renderContent: n, isOpen: r, theme: i, disabled: a = !1, align: o = "start", side: s, widthMode: c = "content", lockPlacementWhileOpen: l = !1, menuRole: u = "menu", labelledBy: d, className: f, anchorRef: p, usePortal: m = !1, portalContainer: h = null, focusOnOpen: g = !1, onRequestClose: _ }) {
	let v = ul([]), y = n !== void 0, b = ul({
		value: "",
		time: 0
	}), x = ul(null), S = ul(void 0);
	ol(() => () => {
		S.current !== void 0 && cancelAnimationFrame(S.current);
	}, []);
	let C = il(() => v.current.flatMap((e) => e?.parentElement ? Array.from(e.parentElement.querySelectorAll("button")).filter((e) => !e.disabled) : []), []);
	ol(() => {
		if (!r || y || (x.current = document.activeElement instanceof HTMLElement ? document.activeElement : null, b.current = {
			value: "",
			time: 0
		}, !g)) return;
		let e = requestAnimationFrame(() => {
			let e = C();
			e.some((e) => e === document.activeElement) || e[0]?.focus();
		});
		return () => {
			cancelAnimationFrame(e);
		};
	}, [
		C,
		g,
		y,
		r
	]);
	let w = typeof n == "function" ? n({ close: () => _?.() }) : n, T = (e) => (t) => {
		a || e.disabled ? t.preventDefault() : (e.onSelect?.(t), _?.());
	}, E = (e) => (t) => {
		let n = e.trailingAction;
		!n || a || e.disabled || n.disabled ? t.preventDefault() : (n.onSelect?.(t), _?.());
	};
	return /* @__PURE__ */ Q(lh, {
		open: r && (y || t.length > 0),
		onClose: _,
		anchorRef: p,
		portalContainer: h,
		usePortal: m,
		align: o,
		side: s,
		widthMode: c,
		lockPlacementWhileOpen: l,
		id: e,
		role: u,
		labelledBy: d,
		initialFocus: y && g,
		theme: ms(i),
		onKeyDown: (e) => {
			if (y || e.nativeEvent.isComposing) return;
			if (e.key === "Tab") {
				let t = e.currentTarget, n = t.ownerDocument, r = Array.from(n.querySelectorAll("button,input,select,textarea,a[href],[tabindex]")).filter((e) => e.tabIndex >= 0 && !t.contains(e) && !e.hasAttribute("disabled") && !e.closest("[hidden],[inert],[aria-hidden=\"true\"]") && e.getClientRects().length > 0 && getComputedStyle(e).visibility !== "hidden"), i = r.indexOf(x.current), a = r.find((t, n) => n === i + (e.shiftKey ? -1 : 1));
				i >= 0 && a && (e.preventDefault(), _?.(), S.current = requestAnimationFrame(() => {
					a.isConnected && a.focus();
				}));
				return;
			}
			let t = C(), n = t.findIndex((e) => e === document.activeElement), r = {
				ArrowDown: (n + 1) % t.length,
				ArrowUp: (n - 1 + t.length) % t.length,
				Home: 0,
				End: t.length - 1
			}[e.key];
			if (r !== void 0) {
				e.preventDefault(), t[r]?.focus();
				return;
			}
			if (e.key.length !== 1 || e.key === " " || e.altKey || e.ctrlKey || e.metaKey) return;
			let i = e.key.toLocaleLowerCase(), a = Date.now(), o = a - b.current.time < 700 ? b.current.value : "", s = o === i ? i : o + i;
			b.current = {
				value: s,
				time: a
			};
			let c = [...t.slice(n + 1), ...t.slice(0, n + 1)], l = (e) => c.find((t) => (t.getAttribute("aria-label") ?? t.textContent).trim().toLocaleLowerCase().startsWith(e)), u = l(s) ?? l(i);
			u && (e.preventDefault(), u.focus());
		},
		className: X(O, f),
		children: w ?? t.map((e, t) => {
			let n = e.trailingAction, r = e.id ?? String(t);
			return /* @__PURE__ */ Q(ch, {
				ref: (e) => {
					v.current[t] = e;
				},
				wrapperRole: "none",
				label: e.label,
				className: e.className,
				leading: e.icon,
				trailing: e.trailingIcon ? /* @__PURE__ */ Q("span", {
					"data-pc-ui": "",
					className: "flex h-4 w-4 items-center justify-center text-current",
					children: e.trailingIcon
				}) : void 0,
				selected: e.selected === !0,
				disabled: a || e.disabled,
				suppressDisabledCursor: e.suppressDisabledCursor,
				theme: e.theme,
				role: u === "menu" ? "menuitem" : void 0,
				onClick: T(e),
				trailingAction: n ? {
					ariaLabel: n.ariaLabel,
					icon: n.icon,
					onClick: E(e),
					disabled: a || e.disabled || n.disabled,
					theme: n.theme ?? e.theme,
					role: u === "menu" ? "menuitem" : void 0
				} : void 0
			}, r);
		})
	});
}
// ../ui-foundation/src/lib/icons/InfoIcon.tsx
function fh({ className: e, strokeWidth: t = ii }) {
	return /* @__PURE__ */ Q(gs, {
		"data-pc-ui": "",
		size: 24,
		"aria-hidden": "true",
		focusable: "false",
		className: e,
		strokeWidth: t
	});
}
// ../../node_modules/@base-ui/react/internals/composite/constants.mjs
var ph = "data-composite-item-active";
// ../../node_modules/@base-ui/react/internals/composite/root/useCompositeRoot.mjs
function mh(e) {
	let { loopFocus: t = !0, orientation: n = "both", grid: r, onLoop: i, direction: o, highlightedIndex: s, onHighlightedIndexChange: c, rootRef: l, enableHomeAndEndKeys: u = !1, stopEventPropagation: d, disabledIndices: f, modifierKeys: p = fn } = e, [m, h] = Z.useState(0), g = r != null, _ = Z.useRef(null), v = cn(_, l), y = Z.useRef([]), b = Z.useRef(!1), x = Z.useRef(null), S = s ?? m, w = Y((e, t = !1) => {
		if (x.current = y.current[e] ?? null, (c ?? h)(e), t) {
			let t = y.current[e];
			oe(_.current, t, o, n);
		}
	}), T = Y((e) => {
		if (e.size === 0) return;
		if (b.current) {
			let e = y.current, t = e.indexOf(x.current);
			if (t === -1) {
				let t = e[S];
				!t || _o(e, S, f) ? w(hh(e, f)) : x.current = t;
			} else t !== S && w(t);
			return;
		}
		b.current = !0;
		let t = Array.from(e.keys()), r = t.find((e) => e?.hasAttribute("data-composite-item-active")) ?? null, i = r ? e.get(r)?.index ?? -1 : -1;
		if (i !== -1) w(i);
		else if (_o(t, S, f)) {
			let e = ni(t, { disabledIndices: f });
			sn(t, e) || w(e);
		}
		oe(_.current, r, o, n);
	});
	ps(() => {
		if (f == null || s != null || !b.current) return;
		let e = y.current;
		if (_o(e, S, f)) {
			let t = ni(e, { disabledIndices: f });
			sn(e, t) || w(t);
		}
	}, [
		f,
		s,
		S,
		y,
		w
	]);
	let E = Y((e, t, n) => i ? i(e, t, n, y) : n), D = Y((e) => {
		let s = e.key === "Home" || e.key === "End";
		if (!C.has(e.key) || !u && s || gh(e, p) || !_.current) return;
		let c = o === "rtl", l = c ? z : H, m = c ? H : z, h = n === "vertical" ? ae : l, v = n === "vertical" ? F : m, b = hs(e.nativeEvent);
		if (b != null && I(b) && !a(b)) {
			let t = b.selectionStart, n = b.selectionEnd, r = b.value;
			if (t == null || e.shiftKey || t !== n || e.key !== v && t < r.length || e.key !== h && t > 0) return;
		}
		let x = S, T = oi(y, f), D = ei(y, f);
		r != null && (x = r({
			disabledIndices: f,
			elementsRef: y,
			event: e,
			highlightedIndex: S,
			loopFocus: t,
			maxIndex: D,
			minIndex: T,
			onLoop: E,
			orientation: n,
			rtl: c
		}));
		let O = n !== "vertical" && e.key === l || n !== "horizontal" && e.key === "ArrowDown", k = n !== "vertical" && e.key === m || n !== "horizontal" && e.key === "ArrowUp";
		u && (e.key === "Home" ? x = T : e.key === "End" && (x = D)), x === S && (O || k) && (t && x === D && O ? (x = T, i && (x = i(e, S, x, y))) : t && x === T && k ? (x = D, i && (x = i(e, S, x, y))) : x = ni(y.current, {
			startingIndex: x,
			decrement: k,
			disabledIndices: f
		})), x !== S && !sn(y.current, x) && (d && e.stopPropagation(), (g || s || O || k) && e.preventDefault(), w(x, !0), queueMicrotask(() => {
			y.current[x]?.focus();
		}));
	});
	return {
		props: {
			ref: v,
			onFocus(e) {
				let t = _.current, n = hs(e.nativeEvent);
				t && n != null && I(n) && n.setSelectionRange(0, n.value.length);
			},
			onKeyDown: D
		},
		highlightedIndex: S,
		onHighlightedIndexChange: w,
		elementsRef: y,
		onMapChange: T,
		relayKeyboardEvent: D
	};
}
function hh(e, t) {
	let n = -1;
	for (let r = 0; r < e.length; r += 1) {
		let i = e[r];
		if (i && !_o(e, r, t)) {
			if (i.hasAttribute("data-composite-item-active")) return r;
			n === -1 && (n = r);
		}
	}
	return Math.max(n, 0);
}
function gh(e, t) {
	for (let n of U) if (!t.includes(n) && e.getModifierState(n)) return !0;
	return !1;
}
// ../../node_modules/@base-ui/react/internals/composite/root/CompositeRoot.mjs
function _h(e) {
	let { render: t, className: n, style: r, refs: i = fn, props: a = fn, state: o = mn, stateAttributesMapping: s, highlightedIndex: c, onHighlightedIndexChange: l, orientation: u, grid: d, loopFocus: f, onLoop: p, enableHomeAndEndKeys: m, onMapChange: h, stopEventPropagation: g = !0, rootRef: _, disabledIndices: v, modifierKeys: y, highlightItemOnHover: b = !1, tag: x = "div", ...S } = e, { props: C, highlightedIndex: w, onHighlightedIndexChange: T, elementsRef: E, onMapChange: D, relayKeyboardEvent: O } = mh({
		grid: d,
		loopFocus: f,
		onLoop: p,
		orientation: u,
		highlightedIndex: c,
		onHighlightedIndexChange: l,
		rootRef: _,
		stopEventPropagation: g,
		enableHomeAndEndKeys: m,
		direction: hr(),
		disabledIndices: v,
		modifierKeys: y
	}), k = J(x, e, {
		state: o,
		ref: i,
		props: [
			C,
			...a,
			S
		],
		stateAttributesMapping: s
	}), A = Z.useMemo(() => ({
		highlightedIndex: w,
		onHighlightedIndexChange: T,
		highlightItemOnHover: b,
		relayKeyboardEvent: O
	}), [
		w,
		T,
		b,
		O
	]);
	return /*#__PURE__*/ Q(pe.Provider, {
		value: A,
		children: /*#__PURE__*/ Q(ce, {
			elementsRef: E,
			onMapChange: (e) => {
				h?.(e), D(e);
			},
			children: k
		})
	});
}
Object.keys(b);
function eg(e, t) {
	return e.matches(":disabled") ? !1 : !t || e.form === t || e.form === null && !e.hasAttribute("form");
}
// ../../node_modules/@base-ui/react/fieldset/root/FieldsetRootContext.mjs
var tg = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (tg.displayName = "FieldsetRootContext");
function ng(e = !1) {
	let t = Z.useContext(tg);
	if (!t && !e) throw Error(process.env.NODE_ENV === "production" ? ic(86) : "Base UI: FieldsetRootContext is missing. Fieldset parts must be placed within <Fieldset.Root>.");
	return t;
}
// ../../node_modules/@base-ui/react/radio-group/RadioGroupContext.mjs
var rg = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (rg.displayName = "RadioGroupContext");
// ../../node_modules/@base-ui/react/radio-group/RadioGroup.mjs
var ig = [w], ag = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: r, disabled: i, readOnly: a, required: o, onValueChange: s, value: c, defaultValue: l, form: u, name: d, inputRef: f, id: p, style: m, ...h } = e, { setTouched: g, setFocused: _, validationMode: v, name: b, disabled: x, state: S, validation: C, setDirty: w, setFilled: E, validityData: D } = M(), { labelId: O } = K(), { clearErrors: A, elementRef: j } = T(), N = ng(!0), P = x || i, F = b ?? d, ee = ur(p), [I, L] = ue({
		controlled: c,
		default: l,
		name: "RadioGroup",
		state: "value"
	}), [R, z] = Z.useState(!1), B = Y((e, t) => {
		s?.(e, t), t.isCanceled || L(e);
	}), te = C.getInputControl, ne = Z.useMemo(() => ({ get current() {
		return te();
	} }), [te]), V = Z.useRef(null), re = Z.useRef(null);
	function H(e) {
		let t;
		return f && (typeof f == "function" ? t = f(e) : f.current = e), V.current = e, t;
	}
	let ie = Y((e) => {
		if (!e || e.disabled) return;
		re.current ||= e;
		let t = V.current, n = e.checked || t == null || t.disabled ? H(e) : void 0;
		return () => {
			re.current === e && (re.current = null), V.current === e ? n ? (n(), V.current = null) : H(null) : n?.();
		};
	}), U = Y(() => {
		let e = j.current;
		if (!e) return I ?? null;
		for (let t of C.registeredInputs.keys()) if (t.checked && eg(t, e)) return I ?? null;
		return null;
	});
	k(ne, ee, I ?? null, U, !P, d), y(I, () => {
		A(F), w(I !== D.initialValue), E(I != null), C.change(I);
		let e = re.current;
		I == null && e && !e.disabled && H(e);
	});
	let W = O ?? N?.legendId, ae = {
		...S,
		disabled: P ?? !1,
		required: o ?? !1,
		readOnly: a ?? !1
	}, G = Z.useMemo(() => ({
		checkedValue: I,
		disabled: P,
		form: u,
		validation: C,
		name: F,
		readOnly: a,
		registerInputRef: ie,
		required: o,
		setCheckedValue: B,
		setTouched: z,
		touched: R
	}), [
		I,
		P,
		u,
		C,
		F,
		a,
		ie,
		o,
		B,
		z,
		R
	]), oe = {
		id: p,
		role: "radiogroup",
		"aria-required": o || void 0,
		"aria-disabled": P || void 0,
		"aria-readonly": a || void 0,
		"aria-labelledby": W,
		onFocus() {
			_(!0);
		},
		onBlur(e) {
			ia(e.currentTarget, e.relatedTarget) || (g(!0), _(!1), v === "onBlur" && C.commit(I));
		},
		onKeyDownCapture(e) {
			e.key.startsWith("Arrow") && (z(!0), _(!0));
		}
	};
	return /*#__PURE__*/ Q(rg.Provider, {
		value: G,
		children: /*#__PURE__*/ Q(_h, {
			render: n,
			className: r,
			style: m,
			state: ae,
			props: [
				oe,
				h,
				(e) => C.getValidationProps(P ?? !1, e)
			],
			refs: [t],
			stateAttributesMapping: se,
			enableHomeAndEndKeys: !1,
			modifierKeys: ig
		})
	});
});
process.env.NODE_ENV !== "production" && (ag.displayName = "RadioGroup");
// ../../node_modules/@base-ui/react/radio/root/RadioRootDataAttributes.mjs
var og = "data-checked", sg = "data-unchecked", cg = {
	checked(e) {
		return e ? { [og]: "" } : { [sg]: "" };
	},
	...ht,
	...se
}, lg = /*#__PURE__*/ Z.createContext({ disabled: !1 });
process.env.NODE_ENV !== "production" && (lg.displayName = "FieldItemContext");
function ug() {
	return Z.useContext(lg);
}
// ../../node_modules/@base-ui/react/internals/labelable-provider/useAriaLabelledBy.mjs
function dg(e, t, n, r = !0, i) {
	let [a, o] = Z.useState(), s = ur(i ? `${i}-label` : void 0), c = e ?? t ?? a;
	return ps(() => {
		let i = e || t || !r ? void 0 : function(e, t) {
			let n = fg(e);
			if (n) return !n.id && t && (n.id = t), n.id || void 0;
		}(n.current, s);
		a !== i && o(i);
	}), c;
}
function fg(e) {
	if (!e) return;
	let t = e.parentElement;
	if (t && t.tagName === "LABEL") return t;
	let n = e.id;
	if (n) {
		let t = e.nextElementSibling;
		if (t && t.htmlFor === n) return t;
	}
	let r = e.labels;
	return r && r[0];
}
// ../../node_modules/@base-ui/react/radio/root/RadioRootContext.mjs
var pg = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (pg.displayName = "RadioRootContext");
// ../../node_modules/@base-ui/react/radio/root/RadioRoot.mjs
var mg = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: r, disabled: i = !1, readOnly: a = !1, required: o = !1, "aria-labelledby": s, value: c, inputRef: l, nativeButton: u = !1, id: d, style: f, ...p } = e, m = Z.useContext(rg), { disabled: h, readOnly: g, required: _, form: v, checkedValue: y, touched: b = !1, validation: x, name: S, setCheckedValue: C = er, setTouched: w = er, registerInputRef: T = er } = m ?? {}, { setTouched: E, setFilled: D, state: O, disabled: k } = M(), A = ug(), { labelId: j, getDescriptionProps: N } = K(), P = k || A.disabled || h || i, F = g || a, I = _ || o, L = v, R = m ? y === c : c === "", z = Z.useRef(null), B = Z.useRef(null), te = x?.registerInput, ne = Z.useCallback((e) => te?.(e, {
		controlRef: z,
		value: void 0
	}), [te]), V = cn(l, B, T, ne);
	ps(() => {
		B.current?.checked && D(!0);
	}, [D]), ps(() => {
		B.current && T(P && R ? null : B.current);
	}, [
		R,
		P,
		T
	]);
	let re = ur(), H = ee({ id: d }), ie = u ? void 0 : H, U = {
		role: "radio",
		"aria-checked": R,
		"aria-labelledby": dg(s, j, B, !u, ie),
		[ph]: R ? "" : void 0,
		id: u ? H : re,
		onKeyDown(e) {
			e.key === "Enter" && e.preventDefault();
		},
		onClick(e) {
			if (e.defaultPrevented || P || F) return;
			e.preventDefault();
			let t = B.current;
			t && _n(t, e);
		},
		onFocus(e) {
			e.defaultPrevented || P || F || !b || (B.current?.click(), w(!1));
		}
	}, { getButtonProps: W, buttonRef: ae } = it({
		disabled: P,
		native: u,
		composite: !1
	}), G = {
		type: "radio",
		ref: V,
		form: L,
		id: ie,
		name: S,
		tabIndex: -1,
		style: S ? ir : pi,
		"aria-hidden": !0,
		...c === void 0 ? mn : { value: q(c) },
		disabled: P,
		checked: R,
		required: I,
		readOnly: F,
		onChange(e) {
			if (e.nativeEvent.defaultPrevented || P || F || c === void 0) return;
			let t = ui(po, e.nativeEvent);
			C(c, t), t.isCanceled || E(!0);
		},
		onClick(e) {
			e.stopPropagation();
		},
		onFocus() {
			z.current?.focus();
		}
	}, oe = Z.useMemo(() => ({
		...O,
		required: I,
		disabled: P,
		readOnly: F,
		checked: R
	}), [
		O,
		P,
		F,
		R,
		I
	]), se = oe, ce = m !== void 0, le = [
		t,
		z,
		ae
	], ue = [
		U,
		p,
		W,
		N,
		x ? (e) => x.getValidationProps(P, e) : mn
	], de = J("span", e, {
		enabled: !ce,
		state: oe,
		ref: le,
		props: ue,
		stateAttributesMapping: cg
	});
	return /*#__PURE__*/ $(pg.Provider, {
		value: se,
		children: [ce ? /*#__PURE__*/ Q(hm, {
			tag: "span",
			render: n,
			className: r,
			style: f,
			state: oe,
			refs: le,
			props: ue,
			stateAttributesMapping: cg
		}) : de, /*#__PURE__*/ Q("input", {
			...G,
			suppressHydrationWarning: !0
		})]
	});
});
process.env.NODE_ENV !== "production" && (mg.displayName = "RadioRoot");
// ../ui-foundation/src/lib/adopted/useElementDirection.ts
var hg = /* @__PURE__ */ new WeakMap();
function gg(e, t) {
	let n = hg.get(e);
	n || (n = /* @__PURE__ */ new Set(), hg.set(e, n), queueMicrotask(() => {
		let t = hg.get(e);
		hg.delete(e);
		let n = [...t ?? []].flatMap((e) => e() ?? []);
		n.length && gl(() => {
			n.forEach((e) => {
				e();
			});
		});
	})), n.add(t);
}
function _g(e) {
	let [t, n] = dl("ltr"), r = ul("ltr");
	return sr(() => {
		let t = e && "current" in e ? e.current : e, i = t?.ownerDocument.defaultView;
		if (!t || !i) return;
		let a = !0, o = () => {
			if (!a) return;
			let e = i.getComputedStyle(t).direction, o = t.closest("[dir]")?.getAttribute("dir"), s = (e || o) === "rtl" ? "rtl" : "ltr";
			if (s !== r.current) return () => {
				a && (r.current = s, n(s));
			};
		}, s = () => {
			gg(t.ownerDocument, o);
		}, c = (e) => {
			e.target instanceof i.HTMLLinkElement && e.target.rel.toLowerCase().split(/\s+/).includes("stylesheet") && s();
		}, l = new i.MutationObserver(s);
		for (let e = t; e; e = e.parentElement) l.observe(e, {
			attributes: !0,
			attributeFilter: [
				"dir",
				"class",
				"style"
			]
		});
		return t.ownerDocument.addEventListener("load", c, !0), s(), () => {
			a = !1, hg.get(t.ownerDocument)?.delete(o), l.disconnect(), t.ownerDocument.removeEventListener("load", c, !0);
		};
	}, [e]), t;
}
// ../ui-foundation/src/lib/useSlidingIndicator.ts
function e_({ activeKey: e, dependencies: t = [] }) {
	let n = ul(null), r = ul(/* @__PURE__ */ new Map()), i = ul(null), [a, o] = dl({
		left: 0,
		top: 0,
		width: 0,
		height: 0,
		ready: !1
	}), s = il((e) => {
		n.current = e;
	}, []), c = il(() => {
		let t = n.current, i = r.current.get(e);
		if (!t || !i) {
			o((e) => e.ready ? {
				...e,
				ready: !1
			} : e);
			return;
		}
		let a = t.getBoundingClientRect(), s = i.getBoundingClientRect(), c = {
			left: s.left - a.left + t.scrollLeft - t.clientLeft,
			top: s.top - a.top + t.scrollTop - t.clientTop,
			width: s.width,
			height: s.height,
			ready: !0
		};
		o((e) => e.ready && e.left === c.left && e.top === c.top && e.width === c.width && e.height === c.height ? e : c);
	}, [e]), l = il((e) => (t) => {
		let n = r.current.get(e);
		i.current && n && n !== t && i.current.unobserve(n), r.current.set(e, t), i.current && t && i.current.observe(t);
	}, []);
	return cl(() => {
		let e = requestAnimationFrame(() => {
			c();
		}), t = () => {
			requestAnimationFrame(() => {
				c();
			});
		};
		if (window.addEventListener("resize", t), typeof ResizeObserver > "u") return () => {
			cancelAnimationFrame(e), window.removeEventListener("resize", t);
		};
		let a = new ResizeObserver(c), o = new ResizeObserver(c);
		i.current = o, r.current.forEach((e) => {
			e && o.observe(e);
		});
		let s = n.current;
		return s && a.observe(s), () => {
			cancelAnimationFrame(e), window.removeEventListener("resize", t), a.disconnect(), o.disconnect(), i.current = null;
		};
	}, [t, c]), {
		containerRef: n,
		setContainerNode: s,
		registerOption: l,
		indicator: a,
		refresh: c
	};
}
// ../ui-foundation/src/lib/Switcher.tsx
var t_ = 2, n_ = 8, r_ = 120, i_ = "relative inline-block min-w-0 max-w-full align-top", a_ = gn("relative inline-flex max-w-full items-center rounded-[var(--pc-radius-full)]", "border border-[var(--pc-color-switcher-border,var(--pc-color-border-weaker))] bg-transparent p-1", "flex-nowrap"), o_ = a_, s_ = gn("overflow-x-auto scroll-fade-x overflow-y-hidden", "[scrollbar-width:thin] [scrollbar-color:var(--pc-color-depth-3,var(--pc-palette-divider))_transparent]", "[&::-webkit-scrollbar]:h-[6px]", "[&::-webkit-scrollbar-track]:bg-transparent", "[&::-webkit-scrollbar-thumb]:bg-[var(--pc-color-depth-3,var(--pc-palette-divider))]", "[&::-webkit-scrollbar-thumb]:rounded-[var(--pc-radius-full)]"), c_ = gn(a_, "overflow-hidden"), l_ = gn(a_, "pointer-events-none fixed left-[-9999px] top-[-9999px] z-[-1] w-max max-w-none overflow-visible opacity-0"), u_ = {
	default: "md",
	compact: "sm"
}, d_ = {
	"2xs": "gap-0.5",
	xs: "gap-0.5",
	sm: "gap-1",
	md: "gap-1",
	lg: "gap-1",
	xl: "gap-1"
}, f_ = {
	"2xs": gn("h-4 w-4 p-0 text-[0.6875rem]", "[&_svg]:h-2.5 [&_svg]:w-2.5"),
	xs: gn("h-5 w-5 p-0.5 text-xs", "[&_svg]:h-3 [&_svg]:w-3"),
	sm: gn("h-6 w-6 p-0.5 text-sm", "[&_svg]:h-3.5 [&_svg]:w-3.5"),
	md: gn("h-7 w-7 p-1 text-sm", "[&_svg]:h-4 [&_svg]:w-4"),
	lg: gn("h-8 w-8 p-1 text-base", "[&_svg]:h-[18px] [&_svg]:w-[18px]"),
	xl: gn("h-9 w-9 p-1.5 text-lg", "[&_svg]:h-5 [&_svg]:w-5")
}, p_ = {
	"2xs": "h-2.5 w-2.5",
	xs: "h-3 w-3",
	sm: "h-3.5 w-3.5",
	md: "h-4 w-4",
	lg: "h-[18px] w-[18px]",
	xl: "h-5 w-5"
}, m_ = {
	"2xs": "h-2.5 w-2.5",
	xs: "h-3 w-3",
	sm: "h-3.5 w-3.5",
	md: "h-4 w-4",
	lg: "h-[18px] w-[18px]",
	xl: "h-5 w-5"
}, h_ = {
	"2xs": "h-5 w-5 p-0 text-[0.6875rem]",
	xs: "h-5 w-5 p-0 text-xs",
	sm: "h-7 w-7 p-0 text-sm",
	md: "h-8 w-8 p-0 text-base",
	lg: "h-9 w-9 p-0 text-base",
	xl: "h-10 w-10 p-0 text-lg"
}, g_ = fs, __ = (e, t = !1) => gn(mi(e.base, t), ...ea.map((n) => e[n] && ls(e[n], t, n))), e1 = gn("relative z-10 inline-flex items-center justify-center rounded-[var(--pc-radius-full)] font-medium transition-colors whitespace-nowrap leading-none cursor-pointer disabled:cursor-not-allowed [font-variant-numeric:tabular-nums]", "focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--pc-color-border)] focus-visible:ring-offset-[var(--pc-resolved-theme-surface)]", "focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-[var(--pc-color-input-focus-ring)]", "forced-colors:focus-visible:outline-[CanvasText]"), t1 = (e) => {
	e.target instanceof Element && e.target.closest("[role=\"radio\"]") || e.preventBaseUIHandler();
}, n1 = "relative z-10 inline-flex min-w-0 cursor-pointer items-center gap-0.5 rounded-[var(--pc-radius-full)] pr-1.5", r1 = "text-[var(--pc-resolved-theme-foreground)]", i1 = "text-[var(--pc-color-foreground-muted)] hover:[background:var(--pc-color-border-weakest)]", a1 = "[background:var(--pc-color-switcher-indicator,var(--pc-resolved-theme-action-background))] data-[theme=secondary]:[background:var(--pc-color-switcher-indicator,var(--pc-resolved-theme-surface))]", o1 = (e) => typeof e == "string" || typeof e == "number", s1 = (e) => o1(e) ? String(e) : Array.isArray(e) ? e.map((e) => s1(e)).join(" ") : "", c1 = (e, t) => e === "danger" ? gn(t ? "text-inherit" : "text-[var(--pc-resolved-context-foreground)]", "hover:[background:var(--pc-resolved-context-tinted-hover)] hover:text-[var(--pc-resolved-context-foreground)]") : gn(t ? "text-inherit" : "text-[var(--pc-color-foreground-muted)]", "hover:[background:var(--pc-resolved-theme-surface)]"), l1 = ({ hostNode: e, probeExpandedWidth: t }) => {
	let n = Math.ceil(e.clientWidth), r = Math.ceil(e.parentElement?.clientWidth ?? 0);
	return t ? Math.max(n, r) : n > 0 && r > 0 ? Math.min(n, r) : r > 0 ? r : n;
};
function u1({ options: e, value: t, onChange: n, variant: r = "default", size: i, disabled: a = !1, allowReselect: o = !1, className: c, optionClassName: u, activeOptionClassName: d, inactiveOptionClassName: f, ariaLabel: p, navigation: m, overflowBehaviour: h = "dropdown", overflowMode: g = "auto", skeleton: _ = !1 }) {
	let v = ns(i ?? u_[r], u_[r]), y = ms("secondary"), [b, x] = dl(!1), [S, C] = dl(!1), [w, T] = dl(() => h !== "dropdown" || g !== "auto"), [E, D] = dl(!1), O = ul(null), k = _g(O), A = ul(null), j = ul(null), M = ul(null), N = ul(null), P = ul(null), F = ul(null), ee = ul(!1), I = ul(h !== "dropdown" || g !== "auto"), { setContainerNode: L, registerOption: R, indicator: z } = e_({
		activeKey: t,
		dependencies: [
			e,
			v,
			!!m
		]
	});
	ol(() => {
		ee.current = S;
	}, [S]), ol(() => {
		I.current = w;
	}, [w]);
	let B = il(() => {
		P.current !== null && (window.clearTimeout(P.current), P.current = null);
	}, []), te = il((e, t = {}) => {
		let { immediate: n = !1 } = t, r = () => {
			F.current = null, C((t) => t === e ? t : (t && !e && D(!1), e)), T(!0);
		};
		n || !I.current ? (B(), r()) : e === ee.current ? (F.current = null, B()) : (F.current = e, B(), P.current = window.setTimeout(() => {
			P.current = null, F.current !== null && r();
		}, r_));
	}, [B]);
	ol(() => () => {
		B();
	}, [B]);
	let ne = il((e) => {
		O.current = e;
	}, []), V = il((e) => {
		j.current = e, M.current = null, L(e);
	}, [L]), re = il((e) => {
		j.current = e, M.current = e, L(null);
	}, [L]), H = il(() => {
		if (h === "scroll" || g === "full") {
			B(), F.current = null, D(!1), C(!1), T(!0);
			return;
		}
		if (g === "collapsed") {
			B(), F.current = null, C(!0), T(!0);
			return;
		}
		let e = O.current, t = N.current;
		if (!e || !t) return;
		let n = Math.ceil(t.scrollWidth), r = ee.current, i = l1({
			hostNode: e,
			probeExpandedWidth: r
		});
		if (i <= 0 || n <= 0) return;
		let a = r ? n > i - n_ : n > i + t_;
		te(a);
	}, [
		te,
		B,
		h,
		g
	]), ie = S;
	g === "collapsed" ? ie = !0 : g === "full" && (ie = !1);
	let U = h === "dropdown" && ie;
	cl(() => {
		let e = A.current, t = O.current;
		if (!e || e.isConnected || !t) return;
		let n = !1;
		return queueMicrotask(() => {
			if (n || !t.isConnected || A.current !== e) return;
			let r = t.ownerDocument;
			r.activeElement && r.activeElement !== r.body || (U ? t.querySelector("[data-switcher-mode=\"collapsed\"] button[aria-haspopup=\"menu\"]:not(:disabled)") : t.querySelector("[role=\"radio\"][aria-checked=\"true\"]:not(:disabled)") ?? t.querySelector("[role=\"radio\"]:not(:disabled)"))?.focus({ preventScroll: !0 });
		}), () => {
			n = !0;
		};
	}, [U]);
	let W = h === "dropdown" && g === "auto" && !w;
	ol(() => {
		if (!a) return;
		let e = requestAnimationFrame(() => {
			D(!1);
		});
		return () => {
			cancelAnimationFrame(e);
		};
	}, [a]), cl(() => {
		if (h === "scroll") return;
		let e = null, t = () => {
			e !== null && cancelAnimationFrame(e), e = requestAnimationFrame(() => {
				e = null, a && D(!1), H();
			});
		};
		t();
		let n = typeof ResizeObserver == "function" ? new ResizeObserver(() => {
			t();
		}) : null;
		if (n) {
			let e = /* @__PURE__ */ new Set(), t = (t) => {
				t && !e.has(t) && (e.add(t), n.observe(t));
			}, r = O.current;
			t(r), t(j.current), t(N.current), t(r?.parentElement ?? null), t(r?.parentElement?.parentElement ?? null);
		}
		let r = () => {
			t();
		};
		window.addEventListener("resize", r);
		let i = typeof document < "u" ? document.fonts : void 0, o = () => {
			t();
		};
		return i && i.addEventListener("loadingdone", o), () => {
			window.removeEventListener("resize", r), i && i.removeEventListener("loadingdone", o), n?.disconnect(), e !== null && cancelAnimationFrame(e);
		};
	}, [
		m,
		u,
		d,
		f,
		e,
		t,
		c,
		h,
		g,
		v,
		a,
		H
	]);
	let ae = U && !a && E, G = X(r1, d), K = X(i1, f), oe = X("pointer-events-none absolute rounded-[var(--pc-radius-full)]", a1, b ? "transition-[top,left,width,height] duration-[var(--pc-motion-duration-disclosure,160ms)] ease-[var(--pc-motion-ease-reveal)]" : "transition-none"), se = m?.canGoPrevious ?? !0, ce = m?.canGoNext ?? !0, q = X(e1, __(v, !0), "z-20 shrink-0 disabled:opacity-50", K, m?.buttonClassName), ue = ll(() => e.find((e) => e.value === t) ?? null, [e, t]), de = ll(() => ue ? o1(ue.label) ? ue.label : ue.ariaLabel ?? ue.label : null, [ue]), J = gn("inline-flex shrink-0 items-center justify-center text-current", lo(p_, v), "[&>svg]:h-full [&>svg]:w-full"), fe = (e, t) => t ? /* @__PURE__ */ $(ml, { children: [/* @__PURE__ */ Q("span", {
		"data-pc-ui": "",
		className: J,
		children: t
	}), e] }) : e, pe = ll(() => e.map((e) => {
		let r = e.value === t, i = e.disabled === !0, s = r && !o, c = e.trailingAction, l = o1(e.label) ? e.label : e.ariaLabel ?? e.label;
		return {
			id: e.value,
			label: l,
			icon: e.leadingIcon,
			theme: r ? "neutral" : void 0,
			selected: r,
			disabled: i || s,
			suppressDisabledCursor: s && !i,
			onSelect: () => {
				a || i || s || (b || x(!0), n(e.value));
			},
			trailingAction: c ? {
				ariaLabel: c.ariaLabel,
				icon: c.icon,
				disabled: c.disabled,
				theme: c.theme,
				onSelect: () => {
					a || c.disabled || c.onSelect?.();
				}
			} : void 0
		};
	}), [
		o,
		a,
		b,
		n,
		e,
		t
	]), me = X(i_, ot, !_ && W && "invisible pointer-events-none", a ? "opacity-60 pointer-events-none" : "", c), he = X(o_, h === "scroll" ? s_ : "overflow-hidden", lo(d_, v)), ge = X(c_, lo(d_, v)), _e = X(l_, lo(d_, v)), et = X(e1, __(v), u, G, a1, "z-20 min-w-0 flex-1 justify-start gap-2 px-3"), tt = X(e1, lo(h_, v), K, "z-20 shrink-0"), nt = sl(), rt = `${nt}-menu`, it = (t) => {
		a || e.length === 0 || (t.currentTarget.focus({ preventScroll: !0 }), D(!0));
	}, at = (t) => {
		a || e.length === 0 || (t.currentTarget.focus({ preventScroll: !0 }), D((e) => !e));
	}, st = /* @__PURE__ */ $("div", {
		"data-pc-ui": "",
		"aria-hidden": !0,
		ref: N,
		className: _e,
		"data-switcher-measurement": "true",
		children: [
			m && /* @__PURE__ */ Q("button", {
				"data-pc-ui": "",
				type: "button",
				tabIndex: -1,
				disabled: a || !se,
				className: q,
				children: m.previousIcon ?? "<"
			}),
			e.map(({ value: e, label: n, leadingIcon: r, disabled: i, trailingAction: o }) => {
				let s = e === t, c = !!o, l = s ? G : K, d = c ? l : void 0, f = c ? void 0 : l, p = X(e1, __(v), lo(g_, v), u, r ? "gap-2" : void 0, c ? "min-w-0 flex-auto bg-transparent pr-0.5" : void 0, f, i ? "opacity-50 cursor-not-allowed" : ""), m = X(n1, d, i ? "opacity-50" : void 0), h = X(e1, lo(f_, v), "shrink-0 rounded-[inherit] bg-transparent", c1(o?.theme, s), o?.disabled ? "opacity-50 cursor-not-allowed" : void 0);
				return o ? /* @__PURE__ */ $("div", {
					"data-pc-ui": "",
					className: m,
					"data-theme": s ? y : void 0,
					children: [/* @__PURE__ */ Q("button", {
						"data-pc-ui": "",
						type: "button",
						tabIndex: -1,
						disabled: a || i,
						className: p,
						children: fe(n, r)
					}), /* @__PURE__ */ Q("button", {
						"data-pc-ui": "",
						type: "button",
						tabIndex: -1,
						"data-semantic-tone": o.theme,
						disabled: a || o.disabled,
						className: h,
						children: o.icon
					})]
				}, `measure-${e}`) : /* @__PURE__ */ Q("button", {
					"data-pc-ui": "",
					type: "button",
					tabIndex: -1,
					disabled: a || i,
					className: p,
					children: fe(n, r)
				}, `measure-${e}`);
			}),
			m && /* @__PURE__ */ Q("button", {
				"data-pc-ui": "",
				type: "button",
				tabIndex: -1,
				disabled: a || !ce,
				className: q,
				children: m.nextIcon ?? ">"
			})
		]
	});
	if (_) {
		let t = X(e1, __(v), lo(g_, v), u, "cursor-default"), n = X(e1, __(v, !0), m?.buttonClassName, "cursor-default");
		return /* @__PURE__ */ Q("div", {
			"data-pc-ui": "",
			className: me,
			"data-switcher-host": "true",
			"data-slot": "switcher-skeleton-shell",
			children: /* @__PURE__ */ $("div", {
				"data-pc-ui": "",
				"aria-hidden": "true",
				className: he,
				"data-switcher-mode": "skeleton",
				children: [
					m && /* @__PURE__ */ Q("div", {
						"data-pc-ui": "",
						className: n,
						children: /* @__PURE__ */ Q(l, { className: "h-4 w-4 rounded-full" })
					}),
					e.map(({ value: e, label: n }) => {
						let r = s1(n).trim().length;
						return /* @__PURE__ */ Q("div", {
							"data-pc-ui": "",
							className: t,
							children: /* @__PURE__ */ Q(l, {
								className: "h-3 rounded-full",
								style: { width: `${String(Math.max(4, Math.min(r, 14)))}ch` }
							})
						}, e);
					}),
					m && /* @__PURE__ */ Q("div", {
						"data-pc-ui": "",
						className: n,
						children: /* @__PURE__ */ Q(l, { className: "h-4 w-4 rounded-full" })
					})
				]
			})
		});
	}
	return /* @__PURE__ */ $("div", {
		"data-pc-ui": "",
		ref: ne,
		className: me,
		"data-switcher-host": "true",
		onFocusCapture: (e) => {
			e.target instanceof HTMLElement && (A.current = e.target);
		},
		onBlurCapture: (e) => {
			if (e.currentTarget.contains(e.relatedTarget)) return;
			if (e.relatedTarget) {
				A.current = null;
				return;
			}
			let t = e.target;
			queueMicrotask(() => {
				A.current === t && t.isConnected && t.ownerDocument.activeElement !== t && (A.current = null);
			});
		},
		children: [U ? /* @__PURE__ */ $("div", {
			"data-pc-ui": "",
			role: "group",
			"aria-label": p,
			className: ge,
			ref: re,
			"data-switcher-mode": "collapsed",
			children: [
				m && /* @__PURE__ */ Q("button", {
					"data-pc-ui": "",
					type: "button",
					"aria-label": m.previousAriaLabel ?? "Previous",
					disabled: a || !se,
					className: q,
					onClick: () => {
						!a && se && (b || x(!0), m.onPrevious());
					},
					children: m.previousIcon ?? "<"
				}),
				/* @__PURE__ */ Q("button", {
					"data-pc-ui": "",
					id: nt,
					type: "button",
					"aria-haspopup": "menu",
					"aria-expanded": ae,
					"aria-controls": rt,
					"aria-label": p,
					disabled: a || e.length === 0,
					className: et,
					"data-theme": y,
					onClick: it,
					children: /* @__PURE__ */ $("span", {
						"data-pc-ui": "",
						className: "flex min-w-0 flex-1 items-center gap-2 text-left",
						children: [ue?.leadingIcon ? /* @__PURE__ */ Q("span", {
							"data-pc-ui": "",
							className: J,
							children: ue.leadingIcon
						}) : null, /* @__PURE__ */ Q("span", {
							"data-pc-ui": "",
							className: "min-w-0 truncate",
							children: de
						})]
					})
				}),
				/* @__PURE__ */ Q("button", {
					"data-pc-ui": "",
					type: "button",
					"aria-label": "Toggle options",
					"aria-haspopup": "menu",
					"aria-expanded": ae,
					"aria-controls": rt,
					disabled: a || e.length === 0,
					className: tt,
					onClick: at,
					children: /* @__PURE__ */ Q("span", {
						"data-pc-ui": "",
						className: X(s({ isOpen: ae }), lo(m_, v), "inline-flex items-center justify-center [&>svg]:h-full [&>svg]:w-full"),
						children: /* @__PURE__ */ Q(le, {})
					})
				}),
				m && /* @__PURE__ */ Q("button", {
					"data-pc-ui": "",
					type: "button",
					"aria-label": m.nextAriaLabel ?? "Next",
					disabled: a || !ce,
					className: q,
					onClick: () => {
						!a && ce && (b || x(!0), m.onNext());
					},
					children: m.nextIcon ?? ">"
				}),
				/* @__PURE__ */ Q(uh, {
					id: rt,
					options: pe,
					selectionMode: "single",
					isOpen: ae,
					align: "start",
					widthMode: "content",
					usePortal: !0,
					anchorRef: M,
					labelledBy: nt,
					onRequestClose: () => {
						D(!1);
					}
				})
			]
		}) : /* @__PURE__ */ Q(cf, {
			direction: k,
			children: /* @__PURE__ */ $(ag, {
				"data-pc-ui": "",
				value: t,
				disabled: a,
				onValueChange: (e) => {
					x(!0), n(e);
				},
				onKeyDownCapture: t1,
				onKeyDown: t1,
				"aria-label": p,
				className: he,
				ref: V,
				"data-switcher-mode": "full",
				children: [
					z.ready && /* @__PURE__ */ Q("div", {
						"data-pc-ui": "",
						"aria-hidden": !0,
						className: oe,
						"data-theme": y,
						style: {
							top: z.top,
							left: z.left,
							width: z.width,
							height: z.height
						}
					}),
					m && /* @__PURE__ */ Q("button", {
						"data-pc-ui": "",
						type: "button",
						"aria-label": m.previousAriaLabel ?? "Previous",
						disabled: a || !se,
						className: q,
						onClick: () => {
							!a && se && (b || x(!0), m.onPrevious());
						},
						children: m.previousIcon ?? "<"
					}),
					e.map(({ value: e, label: r, leadingIcon: i, disabled: s, ariaLabel: c, trailingAction: l }) => {
						let d = e === t, f = d ? y : void 0, p = !!l, m = d ? G : K, h = p ? m : void 0, g = p ? void 0 : m, _ = X(e1, __(v), lo(g_, v), u, i ? "gap-2" : void 0, p ? "min-w-0 flex-auto bg-transparent pr-0.5" : void 0, g, s ? "opacity-50 cursor-not-allowed" : ""), S = X(n1, h, a || s ? "opacity-50 cursor-not-allowed" : void 0), C = X(e1, lo(f_, v), "shrink-0 rounded-[inherit] bg-transparent", c1(l?.theme, d), l?.disabled ? "opacity-50 cursor-not-allowed" : void 0), w = () => {
							d && !o || a || s || (b || x(!0), n(e));
						}, T = {
							onClick: () => {
								d && o && w();
							},
							onKeyDown: (e) => {
								e.key === "Enter" && (e.preventDefault(), e.currentTarget.click());
							}
						};
						return l ? /* @__PURE__ */ $("div", {
							"data-pc-ui": "",
							ref: R(e),
							className: S,
							"data-theme": f,
							onClick: (e) => {
								e.target instanceof Element && !e.target.closest("button") && e.currentTarget.querySelector("[role=\"radio\"]")?.click();
							},
							children: [/* @__PURE__ */ Q(mg, {
								value: e,
								disabled: a || s,
								nativeButton: !0,
								render: /* @__PURE__ */ Q("button", {
									"data-pc-ui": "",
									type: "button",
									role: "radio",
									"aria-checked": d,
									"aria-label": c,
									disabled: a || s,
									className: _,
									...T,
									children: fe(r, i)
								})
							}), /* @__PURE__ */ Q("button", {
								"data-pc-ui": "",
								type: "button",
								"aria-label": l.ariaLabel,
								"data-semantic-tone": l.theme,
								disabled: a || l.disabled,
								className: C,
								onClick: (e) => {
									e.preventDefault(), e.stopPropagation(), a || l.disabled || l.onSelect?.();
								},
								children: l.icon
							})]
						}, e) : /* @__PURE__ */ Q(mg, {
							value: e,
							disabled: a || s,
							nativeButton: !0,
							render: /* @__PURE__ */ Q("button", {
								"data-pc-ui": "",
								type: "button",
								role: "radio",
								"aria-checked": d,
								"aria-label": c,
								disabled: a || s,
								className: _,
								"data-theme": f,
								ref: R(e),
								...T,
								children: fe(r, i)
							})
						}, e);
					}),
					m && /* @__PURE__ */ Q("button", {
						"data-pc-ui": "",
						type: "button",
						"aria-label": m.nextAriaLabel ?? "Next",
						disabled: a || !ce,
						className: q,
						onClick: () => {
							!a && ce && (b || x(!0), m.onNext());
						},
						children: m.nextIcon ?? ">"
					})
				]
			})
		}), st]
	});
}
// ../../node_modules/@base-ui/react/scroll-area/root/ScrollAreaRootContext.mjs
var d1 = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (d1.displayName = "ScrollAreaRootContext");
function f1() {
	let e = Z.useContext(d1);
	if (e === void 0) throw Error(process.env.NODE_ENV === "production" ? ic(53) : "Base UI: ScrollAreaRootContext is missing. ScrollArea parts must be placed within <ScrollArea.Root>.");
	return e;
}
// ../../node_modules/@base-ui/react/scroll-area/utils/getOffset.mjs
function p1(e, t, n) {
	if (!e) return 0;
	let r = getComputedStyle(e), i = `${t}${n === "x" ? "Inline" : "Block"}`, a = parseFloat(r[`${i}Start`]);
	return n === "x" && t === "margin" ? a * 2 : a + parseFloat(r[`${i}End`]);
}
// ../../node_modules/@base-ui/react/scroll-area/root/stateAttributes.mjs
var m1 = (e) => (t) => t ? { [e]: "" } : null, h1 = {
	hasOverflowX: m1("data-has-overflow-x"),
	hasOverflowY: m1("data-has-overflow-y"),
	overflowXStart: m1("data-overflow-x-start"),
	overflowXEnd: m1("data-overflow-x-end"),
	overflowYStart: m1("data-overflow-y-start"),
	overflowYEnd: m1("data-overflow-y-end"),
	cornerHidden: () => null
}, g1 = "--scroll-area-corner-height", _1 = "--scroll-area-corner-width", e0 = "data-orientation", t0 = {
	x: 0,
	y: 0
}, n0 = {
	width: 0,
	height: 0
}, r0 = {
	xStart: !1,
	xEnd: !1,
	yStart: !1,
	yEnd: !1
}, i0 = {
	x: !0,
	y: !0,
	corner: !0
}, a0 = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: r, overflowEdgeThreshold: i, style: a, ...o } = e, { xStart: s, xEnd: c, yStart: l, yEnd: u } = o0(i), d = ur(), f = gr(), p = gr(), { nonce: m, disableStyleElements: h } = W(), [g, _] = Z.useState(!1), [v, y] = Z.useState(!1), [b, x] = Z.useState(!1), [S, C] = Z.useState(!1), [w, T] = Z.useState(!1), [E, D] = Z.useState(n0), [O, k] = Z.useState(n0), [A, j] = Z.useState(r0), [M, N] = Z.useState(i0), P = Z.useRef(null), F = Z.useRef(null), ee = Z.useRef(null), I = Z.useRef(null), L = Z.useRef(null), z = Z.useRef(null), B = Z.useRef(null), te = Z.useRef(null), ne = Z.useRef(0), V = Z.useRef(0), re = Z.useRef(0), H = Z.useRef(0), ie = Z.useRef("vertical"), U = Z.useRef(t0), ae = Z.useRef(null);
	function G(e) {
		let t = e ? x : y, n = e ? f : p;
		t(!0), n.start(500, () => {
			t(!1);
		});
	}
	let K = Y((e) => {
		let t = e.x - U.current.x, n = e.y - U.current.y;
		U.current = e, n !== 0 && G(!0), t !== 0 && G(!1);
	}), oe = Y(() => {
		let e = F.current;
		e && ae.current === null && (ae.current = e.style.scrollSnapType, e.style.scrollSnapType = "none");
	}), se = Y((e) => {
		if (e.button !== 0 || te.current !== null && (ie.current === "vertical" ? L.current : z.current)?.hasPointerCapture(te.current)) return;
		te.current = e.pointerId, ne.current = e.clientY, V.current = e.clientX, ie.current = e.currentTarget.getAttribute(e0);
		let t = F.current;
		t && (re.current = t.scrollTop, H.current = t.scrollLeft, oe()), (ie.current === "vertical" ? L.current : z.current)?.setPointerCapture(e.pointerId);
	}), ce = Y((e) => {
		if (e.pointerId !== te.current) return;
		te.current = null, (ie.current === "vertical" ? x : y)(!1), ae.current !== null && (F.current && (F.current.style.scrollSnapType = ae.current), ae.current = null);
		let t = ie.current === "vertical" ? L.current : z.current;
		t?.hasPointerCapture(e.pointerId) && t.releasePointerCapture(e.pointerId);
	}), le = Y((e) => {
		if (e.pointerId !== te.current) return;
		if (e.buttons % 2 == 0) {
			ce(e);
			return;
		}
		let t = F.current;
		if (!t) return;
		let n = ie.current === "vertical", r = n ? L.current : z.current, i = n ? ee.current : I.current;
		if (!r || !i) return;
		let a = n ? "y" : "x", o = p1(i, "padding", a), s = p1(r, "margin", a), c = n ? r.offsetHeight : r.offsetWidth, l = (n ? i.offsetHeight : i.offsetWidth) - c - o - s, u = n ? e.clientY - ne.current : e.clientX - V.current, d = l <= 0 ? 0 : u / l, f = n ? t.scrollHeight : t.scrollWidth, p = n ? t.clientHeight : t.clientWidth, m = (n ? re.current : H.current) + d * (f - p);
		n ? t.scrollTop = m : t.scrollLeft = m, e.preventDefault(), G(n);
	});
	function q(e) {
		C(e.pointerType === "touch");
	}
	function ue(e) {
		if (q(e), e.pointerType !== "touch") {
			let t = ia(P.current, e.target);
			_(t);
		}
	}
	let de = Z.useMemo(() => ({
		scrolling: v || b,
		hasOverflowX: !M.x,
		hasOverflowY: !M.y,
		overflowXStart: A.xStart,
		overflowXEnd: A.xEnd,
		overflowYStart: A.yStart,
		overflowYEnd: A.yEnd,
		cornerHidden: M.corner
	}), [
		v,
		b,
		M.x,
		M.y,
		M.corner,
		A
	]), fe = {
		role: "presentation",
		onPointerEnter: ue,
		onPointerMove: ue,
		onPointerDown: q,
		onPointerLeave() {
			_(!1);
		},
		style: {
			position: "relative",
			[g1]: `${E.height}px`,
			[_1]: `${E.width}px`
		}
	}, pe = J("div", e, {
		state: de,
		ref: [t, P],
		props: [fe, o],
		stateAttributesMapping: h1
	}), me = Z.useMemo(() => ({
		handlePointerDown: se,
		handlePointerMove: le,
		handlePointerUp: ce,
		handleScroll: K,
		disableViewportSnap: oe,
		cornerSize: E,
		setCornerSize: D,
		thumbSize: O,
		setThumbSize: k,
		hasMeasuredScrollbar: w,
		setHasMeasuredScrollbar: T,
		touchModality: S,
		cornerRef: B,
		scrollingX: v,
		scrollingY: b,
		hovering: g,
		setHovering: _,
		viewportRef: F,
		scrollbarYRef: ee,
		scrollbarXRef: I,
		thumbYRef: L,
		thumbXRef: z,
		rootId: d,
		hiddenState: M,
		setHiddenState: N,
		overflowEdges: A,
		setOverflowEdges: j,
		viewportState: de,
		overflowEdgeThreshold: {
			xStart: s,
			xEnd: c,
			yStart: l,
			yEnd: u
		}
	}), [
		se,
		le,
		ce,
		K,
		oe,
		E,
		O,
		w,
		S,
		v,
		b,
		g,
		d,
		M,
		A,
		de,
		s,
		c,
		l,
		u
	]);
	return /*#__PURE__*/ $(d1.Provider, {
		value: me,
		children: [!h && R.getElement(m), pe]
	});
});
process.env.NODE_ENV !== "production" && (a0.displayName = "ScrollAreaRoot");
function o0(e) {
	let t = typeof e == "number" ? {
		xStart: e,
		xEnd: e,
		yStart: e,
		yEnd: e
	} : e;
	return {
		xStart: Math.max(0, t?.xStart || 0),
		xEnd: Math.max(0, t?.xEnd || 0),
		yStart: Math.max(0, t?.yStart || 0),
		yEnd: Math.max(0, t?.yEnd || 0)
	};
}
// ../../node_modules/@base-ui/react/scroll-area/viewport/ScrollAreaViewportContext.mjs
var s0 = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (s0.displayName = "ScrollAreaViewportContext");
function c0() {
	let e = Z.useContext(s0);
	if (e === void 0) throw Error(process.env.NODE_ENV === "production" ? ic(55) : "Base UI: ScrollAreaViewportContext missing. ScrollAreaViewport parts must be placed within <ScrollArea.Viewport>.");
	return e;
}
// ../../node_modules/@base-ui/react/scroll-area/scrollbar/ScrollAreaScrollbarCssVars.mjs
var l0 = "--scroll-area-thumb-height", u0 = "--scroll-area-thumb-width", d0 = [
	"--scroll-area-overflow-x-start",
	"--scroll-area-overflow-x-end",
	"--scroll-area-overflow-y-start",
	"--scroll-area-overflow-y-end"
], f0 = !1, p0 = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, ...a } = e, { viewportRef: o, scrollbarYRef: s, scrollbarXRef: c, thumbYRef: l, thumbXRef: u, cornerRef: d, cornerSize: f, setCornerSize: p, setThumbSize: m, rootId: h, setHiddenState: g, hiddenState: _, setHasMeasuredScrollbar: v, handleScroll: y, touchModality: b, setHovering: x, setOverflowEdges: S, overflowEdgeThreshold: C, viewportState: w } = f1(), T = hr(), E = Z.useRef(!0), D = Z.useRef([
		NaN,
		NaN,
		NaN,
		NaN
	]), O = gr(), k = gr(), A = Y(() => {
		var e, t;
		let n = o.current, r = s.current, i = c.current, a = l.current, h = u.current, _ = d.current;
		if (!n) return;
		let y = n.scrollHeight, b = n.scrollWidth, x = n.clientHeight, w = n.clientWidth, E = n.scrollTop, O = n.scrollLeft, k = D.current, A = Number.isNaN(k[0]);
		if (k[0] = x, k[1] = y, k[2] = w, k[3] = b, A && v(!0), y === 0 || b === 0) return;
		let j = (e = n.clientHeight >= n.scrollHeight, t = n.clientWidth >= n.scrollWidth, {
			y: e,
			x: t,
			corner: e || t
		}), M = j.y, N = j.x, F = w / b, ee = x / y, I = Math.max(0, b - w), L = Math.max(0, y - x), R = 0, z = 0;
		N || (R = P(T === "rtl" ? -O : O, I), z = I - R);
		let B = M ? 0 : P(E, L), te = M ? 0 : L - B, ne = N ? 0 : w, V = M ? 0 : x, re = 0, H = 0;
		!N && !M && (re = r?.offsetWidth || 0, H = i?.offsetHeight || 0);
		let ie = f.width === 0 && f.height === 0, U = ie ? re : 0, W = ie ? H : 0, ae = p1(i, "padding", "x"), G = p1(r, "padding", "y"), K = p1(h, "margin", "x"), oe = p1(a, "margin", "y"), se = ne - ae - K, ce = V - G - oe, le = i ? Math.min(i.offsetWidth - U, se) : se, q = r ? Math.min(r.offsetHeight - W, ce) : ce, ue = Math.max(16, le * F), de = Math.max(16, q * ee);
		if (m((e) => m0(e, {
			width: ue,
			height: de
		})), r && a) {
			let e = h0(a, l0, E, L, y, de, r.offsetHeight - de - G - oe);
			a.style.transform = `translate3d(0,${e}px,0)`;
		}
		if (i && h) {
			let e = i.offsetWidth - ue - ae - K, t = h0(h, u0, T === "rtl" ? -O : O, I, b, ue, e);
			h.style.transform = `translate3d(${T === "rtl" ? -t : t}px,0,0)`;
		}
		let J = [
			R,
			z,
			B,
			te
		];
		d0.forEach((e, t) => {
			n.style.setProperty(e, `${J[t]}px`);
		}), _ && p((e) => m0(e, {
			width: re,
			height: H
		})), g((e) => m0(e, j));
		let fe = {
			xStart: !N && R > C.xStart,
			xEnd: !N && z > C.xEnd,
			yStart: !M && B > C.yStart,
			yEnd: !M && te > C.yEnd
		};
		S((e) => m0(e, fe));
	});
	ps(() => {
		f0 || no || (typeof CSS < "u" && "registerProperty" in CSS && d0.forEach((e) => {
			try {
				CSS.registerProperty({
					name: e,
					syntax: "<length>",
					inherits: !1,
					initialValue: "0px"
				});
			} catch {}
		}), f0 = !0);
	}, []), ps(() => {
		queueMicrotask(A);
	}, [
		A,
		_,
		T,
		C.xStart,
		C.xEnd,
		C.yStart,
		C.yEnd
	]), ps(() => {
		o.current?.matches(":hover") && x(!0);
	}, [o, x]), ps(() => {
		let e = o.current;
		if (typeof ResizeObserver > "u" || !e) return;
		let t = !1, n = new ResizeObserver(() => {
			if (!t) {
				t = !0;
				let n = D.current;
				if (n[0] === e.clientHeight && n[1] === e.scrollHeight && n[2] === e.clientWidth && n[3] === e.scrollWidth) return;
			}
			A();
		});
		return n.observe(e), k.start(0, () => {
			let t = e.getAnimations({ subtree: !0 });
			t.length !== 0 && Promise.allSettled(t.map((e) => e.finished)).then(A).catch(() => {});
		}), () => {
			n.disconnect(), k.clear();
		};
	}, [
		A,
		o,
		k
	]);
	function j() {
		E.current = !1;
	}
	let M = {
		role: "presentation",
		...h && { "data-id": `${h}-viewport` },
		tabIndex: _.x && _.y ? -1 : 0,
		className: R.className,
		style: { overflow: "scroll" },
		onScroll() {
			o.current && (A(), (b || !E.current) && y({
				x: o.current.scrollLeft,
				y: o.current.scrollTop
			}), O.start(100, () => {
				E.current = !0;
			}));
		},
		onWheel: j,
		onPointerMove: j,
		onPointerEnter: j,
		onKeyDown: j
	}, N = J("div", e, {
		ref: [t, o],
		state: w,
		props: [M, a],
		stateAttributesMapping: h1
	}), F = Z.useMemo(() => ({ computeThumbPosition: A }), [A]);
	return /*#__PURE__*/ Q(s0.Provider, {
		value: F,
		children: N
	});
});
process.env.NODE_ENV !== "production" && (p0.displayName = "ScrollAreaViewport");
function m0(e, t) {
	for (let n in t) if (e[n] !== t[n]) return t;
	return e;
}
function h0(e, t, n, r, i, a, o) {
	let s = S(n, 0, r), c = n - s, l = Math.max(16, a * i / (i + Math.abs(c)));
	return e.style.setProperty(t, c ? `${l}px` : ""), (r ? s / r * o : 0) + (c > 0 ? a - l : 0);
}
// ../../node_modules/@base-ui/react/scroll-area/scrollbar/ScrollAreaScrollbarContext.mjs
var g0 = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (g0.displayName = "ScrollAreaScrollbarContext");
function _0() {
	let e = Z.useContext(g0);
	if (e === void 0) throw Error(process.env.NODE_ENV === "production" ? ic(54) : "Base UI: ScrollAreaScrollbarContext is missing. ScrollAreaScrollbar parts must be placed within <ScrollArea.Scrollbar>.");
	return e;
}
// ../../node_modules/@base-ui/react/scroll-area/scrollbar/ScrollAreaScrollbar.mjs
var ev = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: r, orientation: i = "vertical", keepMounted: a = !1, style: o, ...s } = e, { hovering: c, scrollingX: l, scrollingY: u, hiddenState: d, scrollbarYRef: f, scrollbarXRef: p, viewportRef: m, thumbYRef: h, thumbXRef: g, handlePointerDown: _, handlePointerUp: v, handleScroll: y, disableViewportSnap: b, rootId: x, thumbSize: S, hasMeasuredScrollbar: C, viewportState: w } = f1(), T = i === "vertical", E = {
		...w,
		hovering: c,
		scrolling: T ? u : l,
		orientation: i
	}, D = hr(), O = !C && !a, k = T ? d.y : d.x, A = a || !k;
	Z.useEffect(() => {
		if (!A) return;
		let e = m.current, t = T ? f.current : p.current;
		if (t) return ct(t, "wheel", function(t) {
			if (!e || t.ctrlKey) return;
			let n = !T, r = n ? "scrollLeft" : "scrollTop", i = n ? t.deltaX : t.deltaY;
			if (i === 0) return;
			let a = n ? e.scrollWidth - e.clientWidth : e.scrollHeight - e.clientHeight, o = n && D === "rtl" ? -a : 0, s = n && D === "rtl" ? 0 : a, c = e[r];
			c <= o && i < 0 || c >= s && i > 0 || (t.preventDefault(), e[r] = Math.min(s, Math.max(o, c + i)), y({
				x: e.scrollLeft,
				y: e.scrollTop
			}));
		}, { passive: !1 });
	}, [
		D,
		y,
		T,
		p,
		f,
		A,
		m
	]);
	let j = {
		...x && { "data-id": `${x}-scrollbar` },
		"aria-hidden": !0,
		onPointerDown(e) {
			if (e.button !== 0) return;
			let t = hs(e.nativeEvent), n = T ? h.current : g.current;
			if (n && ia(n, t)) return;
			let r = m.current;
			if (!r) return;
			let i = T ? f.current : p.current;
			if (!n || !i) return;
			let a = T ? "y" : "x", o = p1(n, "margin", a), s = p1(i, "padding", a), c = T ? n.offsetHeight : n.offsetWidth, l = i.getBoundingClientRect(), u = T ? e.clientY - l.top - c / 2 - s + o / 2 : e.clientX - l.left - c / 2 - s + o / 2, d = T ? r.scrollHeight : r.scrollWidth, v = T ? r.clientHeight : r.clientWidth, x = (T ? i.offsetHeight : i.offsetWidth) - c - s - o;
			if (x <= 0) return;
			let S = u / x, C = d - v;
			b(), T ? r.scrollTop = S * C : r.scrollLeft = D === "rtl" ? -(1 - S) * C : S * C, y({
				x: r.scrollLeft,
				y: r.scrollTop
			}), _(e);
		},
		onMouseDown(e) {
			e.preventDefault();
		},
		onPointerUp: v,
		onPointerCancel: v,
		style: {
			position: "absolute",
			touchAction: "none",
			WebkitUserSelect: "none",
			userSelect: "none",
			visibility: O ? "hidden" : void 0,
			...T ? {
				top: 0,
				bottom: `var(${g1})`,
				insetInlineEnd: 0,
				[l0]: `${S.height}px`
			} : {
				insetInlineStart: 0,
				insetInlineEnd: `var(${_1})`,
				bottom: 0,
				[u0]: `${S.width}px`
			}
		}
	}, M = J("div", e, {
		ref: [t, T ? f : p],
		state: E,
		props: [j, s],
		stateAttributesMapping: h1
	});
	return A ? /*#__PURE__*/ Q(g0.Provider, {
		value: i,
		children: M
	}) : null;
});
process.env.NODE_ENV !== "production" && (ev.displayName = "ScrollAreaScrollbar");
// ../../node_modules/@base-ui/react/scroll-area/content/ScrollAreaContent.mjs
var tv = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, ...a } = e, { computeThumbPosition: o } = c0(), { hasMeasuredScrollbar: s, viewportState: c } = f1(), l = Z.useRef(null), u = Z.useRef(s);
	return ps(() => {
		if (typeof ResizeObserver > "u") return;
		let e = !1, t = new ResizeObserver(() => {
			!e && (e = !0, !u.current) || o();
		});
		return l.current && t.observe(l.current), () => {
			t.disconnect();
		};
	}, [o]), J("div", e, {
		ref: [t, l],
		state: c,
		stateAttributesMapping: h1,
		props: [{
			role: "presentation",
			style: { minWidth: "fit-content" }
		}, a]
	});
});
process.env.NODE_ENV !== "production" && (tv.displayName = "ScrollAreaContent");
// ../../node_modules/@base-ui/react/scroll-area/thumb/ScrollAreaThumb.mjs
var nv = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, ...a } = e, { thumbYRef: o, thumbXRef: s, handlePointerDown: c, handlePointerMove: l, handlePointerUp: u, scrollingX: d, scrollingY: f, hasMeasuredScrollbar: p } = f1(), m = _0(), h = m === "vertical";
	return J("div", e, {
		ref: [t, h ? o : s],
		state: {
			scrolling: h ? f : d,
			orientation: m
		},
		props: [{
			onPointerDown: c,
			onPointerMove: l,
			onPointerUp: u,
			onPointerCancel: u,
			style: {
				visibility: p ? void 0 : "hidden",
				...h ? { height: "var(--scroll-area-thumb-height)" } : { width: "var(--scroll-area-thumb-width)" }
			}
		}, a]
	});
});
process.env.NODE_ENV !== "production" && (nv.displayName = "ScrollAreaThumb");
// ../../node_modules/@base-ui/react/scroll-area/corner/ScrollAreaCorner.mjs
var rv = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, ...a } = e, { cornerRef: o, cornerSize: s, hiddenState: c } = f1(), l = J("div", e, {
		ref: [t, o],
		props: [{
			"aria-hidden": !0,
			style: {
				position: "absolute",
				bottom: 0,
				insetInlineEnd: 0,
				width: s.width,
				height: s.height
			}
		}, a]
	});
	return c.corner ? null : l;
});
process.env.NODE_ENV !== "production" && (rv.displayName = "ScrollAreaCorner");
// ../ui-foundation/src/lib/ScrollArea.tsx
var iv = el(!1);
function av({ orientation: e }) {
	return /* @__PURE__ */ Q(ev, {
		"data-pc-ui": "",
		"data-slot": "scroll-area-scrollbar",
		orientation: e,
		className: gn("z-30 flex touch-none select-none p-px opacity-0 transition-opacity motion-reduce:transition-none", "data-[hovering]:opacity-100 data-[scrolling]:opacity-100 group-focus-within/scroll-area:opacity-100", e === "vertical" ? "w-[var(--pc-scroll-area-scrollbar-size)]" : "h-[var(--pc-scroll-area-scrollbar-size)] flex-col"),
		children: /* @__PURE__ */ Q(nv, {
			"data-pc-ui": "",
			"data-slot": "scroll-area-thumb",
			className: "relative flex-1 rounded-[var(--pc-radius-sm,0px)] bg-[var(--pc-color-foreground,var(--pc-resolved-theme-foreground))] forced-colors:bg-[CanvasText]"
		})
	});
}
function ov({ children: e, className: t, style: n, orientation: r = "vertical", scrollable: i = !0, viewportFill: a = !0, observeContent: o = !1 }) {
	if (!al(iv)) return e;
	let s = e.props.role ?? (e.type === "nav" ? "navigation" : void 0) ?? (e.type === "ul" || e.type === "ol" ? "list" : void 0), c = o ? _c(e, {}, /* @__PURE__ */ Q(tv, {
		style: r === "horizontal" ? void 0 : { minWidth: 0 },
		children: e.props.children
	})) : e;
	return /* @__PURE__ */ $(a0, {
		"data-slot": "scroll-area",
		hidden: e.props.hidden,
		className: gn("pc-scroll-area group/scroll-area relative flex min-h-0 min-w-0 flex-col", "[--pc-scroll-area-scrollbar-size:calc(var(--spacing,0.25rem)*2)]", t),
		style: n,
		children: [
			/* @__PURE__ */ Q(p0, {
				role: s,
				"data-pc-scroll-area-viewport": "",
				className: gn("pc-scroll-area-viewport min-h-0 min-w-0 max-h-[inherit] rounded-[inherit] outline-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--pc-color-input-focus-ring)]", a ? "h-full flex-1" : "h-auto flex-[0_1_auto]"),
				style: {
					overflowX: i && r !== "vertical" ? "auto" : "hidden",
					overflowY: i && r !== "horizontal" ? "auto" : "hidden"
				},
				render: c
			}),
			i && r !== "horizontal" && /* @__PURE__ */ Q(av, { orientation: "vertical" }),
			i && r !== "vertical" && /* @__PURE__ */ Q(av, { orientation: "horizontal" }),
			/* @__PURE__ */ Q(rv, {})
		]
	});
}
// ../ui-foundation/src/lib/layout/contentFooterLayout.ts
var sv = "flex max-h-full min-h-0 min-w-0 flex-col", cv = "min-h-0 min-w-0 flex-[0_1_auto]", lv = "min-h-0 min-w-0 max-h-[50%] shrink-0 overflow-y-auto overscroll-y-contain";
gn("z-10 shrink-0 border-t border-[var(--pc-color-border)] bg-[var(--pc-resolved-theme-surface)]", "px-[var(--pc-space-workspace-action-rail-inline-inset,var(--pc-resolved-space-inset-spacious,1rem))]", "py-[var(--pc-space-workspace-action-rail-block-inset,var(--pc-resolved-space-inset,0.75rem))]");
var uv = gn("flex shrink-0 flex-wrap items-center justify-end", "gap-[var(--pc-resolved-space-inline-gap,0.5rem)]");
// ../ui-foundation/src/lib/dialogDismissal.ts
function dv(e, t, n, r = !1) {
	let [i, a] = dl(!1);
	return !e && i && a(!1), {
		confirmationOpen: e && i,
		requestClose: n ? () => {
			e && !r && (t ? a(!0) : n());
		} : void 0,
		keepEditing: () => {
			a(!1);
		},
		discard: () => {
			e && !r && (a(!1), n?.());
		}
	};
}
// ../ui-foundation/src/lib/RetainedContent.tsx
function fv({ visible: e, keepLayout: t = !1, resetScrollOnReveal: n = !1, children: r, style: i, onScrollCapture: a, ...o }) {
	let s = ln() && e, c = ul(/* @__PURE__ */ new Map());
	return sr(() => {
		if (s) for (let [e, [t, n]] of c.current) e.isConnected ? (e.scrollTop = t, e.scrollLeft = n) : c.current.delete(e);
	}, [s]), /* @__PURE__ */ Q(ut, {
		visible: e,
		children: /* @__PURE__ */ Q("div", {
			"data-pc-ui": "",
			...o,
			hidden: !e && !t,
			inert: !s,
			"aria-hidden": !s || void 0,
			style: {
				...i,
				...!e && !t ? { display: "none" } : {},
				...!e && t ? {
					visibility: "hidden",
					pointerEvents: "none"
				} : {}
			},
			onScrollCapture: (e) => {
				s && e.target instanceof HTMLElement && c.current.set(e.target, n ? [0, 0] : [e.target.scrollTop, e.target.scrollLeft]), a?.(e);
			},
			children: r
		})
	});
}
// ../../node_modules/@base-ui/react/dialog/root/DialogRootContext.mjs
var pv = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (pv.displayName = "DialogRootContext");
function mv(e) {
	let t = Z.useContext(pv);
	if (!e && t === void 0) throw Error(process.env.NODE_ENV === "production" ? ic(27) : "Base UI: DialogRootContext is missing. Dialog parts must be placed within <Dialog.Root>.");
	return t;
}
// ../../node_modules/@base-ui/react/dialog/backdrop/DialogBackdrop.mjs
var hv = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, forceRender: a = !1, ...o } = e, s = mv(), c = s.useState("open"), l = s.useState("nested"), u = s.useState("mounted"), d = {
		open: c,
		transitionStatus: s.useState("transitionStatus")
	};
	return J("div", e, {
		state: d,
		ref: [s.context.backdropRef, t],
		stateAttributesMapping: uo,
		props: [{
			role: "presentation",
			hidden: !u,
			style: {
				userSelect: "none",
				WebkitUserSelect: "none"
			}
		}, o],
		enabled: a || !l
	});
});
process.env.NODE_ENV !== "production" && (hv.displayName = "DialogBackdrop");
// ../../node_modules/@base-ui/react/dialog/description/DialogDescription.mjs
var gv = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, id: a, ...o } = e, s = mv(), c = ur(a);
	return s.useSyncedValueWithCleanup("descriptionElementId", c), J("p", e, {
		ref: t,
		props: [{ id: c }, o]
	});
});
process.env.NODE_ENV !== "production" && (gv.displayName = "DialogDescription");
// ../../node_modules/@base-ui/react/dialog/portal/DialogPortalContext.mjs
var _v = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (_v.displayName = "DialogPortalContext");
function ey() {
	let e = Z.useContext(_v);
	if (e === void 0) throw Error(process.env.NODE_ENV === "production" ? ic(26) : "Base UI: <Dialog.Portal> is missing.");
	return e;
}
// ../../node_modules/@base-ui/react/dialog/popup/DialogPopupCssVars.mjs
var ty = "--nested-dialogs", ny = "data-nested-dialog-open", ry = {
	...ta,
	...ht,
	nestedDialogOpen(e) {
		return e ? { [ny]: "" } : null;
	}
}, iy = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, finalFocus: a, initialFocus: o, ...s } = e, c = mv(), l = c.useState("descriptionElementId"), u = c.useState("disablePointerDismissal"), d = c.useState("floatingRootContext"), f = c.useState("popupProps"), p = c.useState("modal"), m = c.useState("mounted"), h = c.useState("nested"), g = c.useState("nestedOpenDialogCount"), _ = c.useState("open"), v = c.useState("openMethod"), y = c.useState("titleElementId"), b = c.useState("transitionStatus"), x = c.useState("role"), S = d.useState("floatingId");
	ey(), dr({
		open: _,
		ref: c.context.popupRef,
		onComplete() {
			_ && c.context.onOpenChangeComplete?.(!0);
		}
	});
	let w = o === void 0 ? os(c.context.popupRef) : o, T = g > 0, E = c.useStateSetter("popupElement"), D = J("div", e, {
		state: {
			open: _,
			nested: h,
			transitionStatus: b,
			nestedDialogOpen: T
		},
		props: [
			f,
			{
				id: S,
				"aria-labelledby": y,
				"aria-describedby": l,
				role: x,
				...rr,
				hidden: !m,
				onKeyDown(e) {
					C.has(e.key) && e.stopPropagation();
				},
				style: { [ty]: g }
			},
			s
		],
		ref: [
			t,
			c.context.popupRef,
			E
		],
		stateAttributesMapping: ry
	});
	return /*#__PURE__*/ Q(j, {
		context: d,
		openInteractionType: v,
		disabled: !m,
		closeOnFocusOut: !u,
		initialFocus: w,
		returnFocus: a,
		modal: p !== !1,
		restoreFocus: "popup",
		children: D
	});
});
process.env.NODE_ENV !== "production" && (iy.displayName = "DialogPopup");
// ../../node_modules/@base-ui/react/dialog/portal/DialogPortal.mjs
var ay = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { keepMounted: n = !1, ...r } = e, i = mv(), a = i.useState("mounted"), o = i.useState("modal"), s = i.useState("open");
	return a || n ? /*#__PURE__*/ Q(_v.Provider, {
		value: n,
		children: /*#__PURE__*/ $(tt, {
			ref: t,
			...r,
			children: [a && o === !0 && /*#__PURE__*/ Q(D, {
				ref: i.context.internalBackdropRef,
				inert: A(!s)
			}), e.children]
		})
	}) : null;
});
process.env.NODE_ENV !== "production" && (ay.displayName = "DialogPortal");
// ../../node_modules/@base-ui/react/dialog/root/useDialogRoot.mjs
function oy({ store: t, parentContext: n, isDrawer: r }) {
	let i = t.useState("open"), a = t.useState("disablePointerDismissal"), o = t.useState("modal"), s = t.useState("popupElement"), c = t.useState("floatingRootContext"), [l, u] = Z.useState(0), [d, f] = Z.useState(0), p = l === 0, m = fa(c, {
		outsidePressEvent() {
			return t.context.internalBackdropRef.current || t.context.backdropRef.current ? "intentional" : {
				mouse: o === "trap-focus" ? "sloppy" : "intentional",
				touch: "sloppy"
			};
		},
		outsidePress(e) {
			if (!t.context.outsidePressEnabledRef.current || "button" in e && e.button !== 0) return !1;
			if ("touches" in e) {
				if (e.type === "touchend") {
					if (e.changedTouches.length !== 1 || e.touches.length !== 0) return !1;
				} else if (e.touches.length !== 1) return !1;
			}
			let n = hs(e);
			if (p && !a) {
				if (o) {
					let e = t.context.internalBackdropRef.current, r = t.context.backdropRef.current;
					return e || r ? e === n || r === n || ia(n, s) && !n?.hasAttribute("data-base-ui-portal") : !0;
				}
				return !0;
			}
			return !1;
		},
		escapeKey: p
	});
	return e(i && o === !0, s), t.useContextCallback("onNestedDialogOpen", (e, t) => {
		u(e), f(t);
	}), ps(() => (n?.onNestedDialogOpen && (i ? n.onNestedDialogOpen(l + 1, d + +!!r) : n.onNestedDialogOpen(0, 0)), () => {
		n?.onNestedDialogOpen && i && n.onNestedDialogOpen(0, 0);
	}), [
		r,
		i,
		l,
		d,
		n
	]), na(t, {
		activeTriggerProps: m.reference,
		inactiveTriggerProps: m.trigger,
		popupProps: m.floating,
		nestedOpenDialogCount: l,
		nestedOpenDrawerCount: d
	}), null;
}
// ../../node_modules/@base-ui/react/dialog/store/DialogStore.mjs
var sy = {
	...si,
	modal: (e) => e.modal,
	nested: (e) => e.nested,
	nestedOpenDialogCount: (e) => e.nestedOpenDialogCount,
	nestedOpenDrawerCount: (e) => e.nestedOpenDrawerCount,
	disablePointerDismissal: (e) => e.disablePointerDismissal,
	openMethod: (e) => e.openMethod,
	descriptionElementId: (e) => e.descriptionElementId,
	titleElementId: (e) => e.titleElementId,
	viewportElement: (e) => e.viewportElement,
	role: (e) => e.role
}, cy = class extends ua {
	constructor(e, t, n) {
		let r = new di(), i = ly(e, r, t, n);
		super(i, uy(r), sy);
	}
	setOpen = (e, t) => {
		t.preventUnmountOnClose = () => {
			this.set("preventUnmountingOnClose", !0);
		}, !e && t.trigger == null && this.state.activeTriggerId != null && (t.trigger = this.state.activeTriggerElement ?? void 0), this.context.onOpenChange?.(e, t), t.isCanceled || (this.state.floatingRootContext.dispatchOpenChange(e, t), this.update(co(this.state, e, t.trigger)));
	};
};
function ly(e, t, n, r = !1) {
	return {
		...li(t, n, r),
		modal: !0,
		disablePointerDismissal: !1,
		viewportElement: null,
		descriptionElementId: void 0,
		titleElementId: void 0,
		openMethod: null,
		nested: !1,
		nestedOpenDialogCount: 0,
		nestedOpenDrawerCount: 0,
		role: "dialog",
		...e
	};
}
function uy(e) {
	return {
		popupRef: /*#__PURE__*/ Z.createRef(),
		backdropRef: /*#__PURE__*/ Z.createRef(),
		internalBackdropRef: /*#__PURE__*/ Z.createRef(),
		outsidePressEnabledRef: { current: !0 },
		triggerElements: e,
		onOpenChange: void 0,
		onOpenChangeComplete: void 0
	};
}
// ../../node_modules/@base-ui/react/dialog/root/useRenderDialogRoot.mjs
function dy(e, t) {
	let { children: n, open: r, defaultOpen: i = !1, onOpenChange: a, onOpenChangeComplete: o, disablePointerDismissal: s = !1, modal: c = !0, actionsRef: l, handle: u, triggerId: d, defaultTriggerId: f = null } = t, p = e === "drawer", m = e === "alert-dialog", h = m ? !0 : c, g = m || s, _ = m ? "alertdialog" : "dialog", v = mv(!0), y = {
		modal: h,
		disablePointerDismissal: g,
		nested: v != null,
		role: _
	}, b = fo((e, t) => new cy({
		open: i,
		openProp: r,
		activeTriggerId: f,
		triggerIdProp: d,
		...y
	}, e, t), !0);
	b.useControlledProp("openProp", r), b.useControlledProp("triggerIdProp", d), b.useSyncedValues(y), b.useContextCallback("onOpenChange", a), b.useContextCallback("onOpenChangeComplete", o);
	let x = b.useState("open"), S = b.useState("mounted"), C = b.useState("payload");
	as(b, x), ts(b);
	let { forceUnmount: w } = _a(x, b);
	Z.useImperativeHandle(l, () => ({
		unmount: w,
		close: () => b.setOpen(!1, ui(ha))
	}), [w, b]);
	let T = x || S;
	return /*#__PURE__*/ $(pv.Provider, {
		value: b,
		children: [
			u && /*#__PURE__*/ Q(de, {
				handle: u,
				store: b
			}),
			T && /*#__PURE__*/ Q(oy, {
				store: b,
				parentContext: v?.context,
				isDrawer: p
			}),
			typeof n == "function" ? n({ payload: C }) : n
		]
	});
}
// ../../node_modules/@base-ui/react/dialog/root/DialogRoot.mjs
var fy = hn(function(e) {
	return dy("dialog", e);
});
process.env.NODE_ENV !== "production" && (fy.displayName = "DialogRoot");
// ../../node_modules/@base-ui/react/dialog/viewport/DialogViewport.mjs
var py = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, children: a, ...o } = e, s = ey(), c = mv(), l = c.useState("open"), u = c.useState("nested"), d = c.useState("transitionStatus"), f = c.useState("nestedOpenDialogCount"), p = c.useState("mounted"), m = c.useStateSetter("viewportElement");
	return J("div", e, {
		enabled: s || p,
		state: {
			open: l,
			nested: u,
			transitionStatus: d,
			nestedDialogOpen: f > 0
		},
		ref: [t, m],
		stateAttributesMapping: ry,
		props: [{
			role: "presentation",
			hidden: !p,
			style: { pointerEvents: l ? void 0 : "none" },
			children: a
		}, o]
	});
});
process.env.NODE_ENV !== "production" && (py.displayName = "DialogViewport");
// ../../node_modules/@base-ui/react/dialog/title/DialogTitle.mjs
var my = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, id: a, ...o } = e, s = mv(), c = ur(a);
	return s.useSyncedValueWithCleanup("titleElementId", c), J("h2", e, {
		ref: t,
		props: [{ id: c }, o]
	});
});
process.env.NODE_ENV !== "production" && (my.displayName = "DialogTitle");
// ../../node_modules/@base-ui/react/alert-dialog/root/AlertDialogRoot.mjs
function hy(e) {
	return dy("alert-dialog", e);
}
// ../../node_modules/@base-ui/react/drawer/popup/DrawerPopupCssVars.mjs
var gy = "--nested-drawers", _y = "--drawer-height", e2 = "--drawer-frontmost-height", t2 = "--drawer-swipe-movement-x", n2 = "--drawer-swipe-movement-y", r2 = "--drawer-snap-point-offset", i2 = "--drawer-swipe-strength", a2 = "--drawer-swipe-progress", o2 = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, forceRender: a = !1, ...o } = e, s = mv(), c = s.useState("open"), l = s.useState("nested"), u = s.useState("mounted"), d = {
		open: c,
		transitionStatus: s.useState("transitionStatus")
	};
	return J("div", e, {
		state: d,
		ref: [s.context.backdropRef, t],
		stateAttributesMapping: uo,
		props: [{
			role: "presentation",
			hidden: !u,
			style: {
				pointerEvents: c ? void 0 : "none",
				userSelect: "none",
				WebkitUserSelect: "none",
				[a2]: "0",
				[i2]: "1"
			}
		}, o],
		enabled: a || !l
	});
});
process.env.NODE_ENV !== "production" && (o2.displayName = "DrawerBackdrop");
// ../../node_modules/@base-ui/react/drawer/content/drawerContentAttribute.mjs
var s2 = "data-drawer-content", c2 = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, ...a } = e;
	return mv(), J("div", e, {
		ref: t,
		props: [{ [s2]: "" }, a]
	});
});
process.env.NODE_ENV !== "production" && (c2.displayName = "DrawerContent");
// ../../node_modules/@base-ui/react/drawer/description/DrawerDescription.mjs
var l2 = gv, u2 = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (u2.displayName = "DrawerProviderContext");
function d2() {
	return Z.useContext(u2);
}
var f2 = "data-expanded", p2 = "data-nested-drawer-open", m2 = "data-nested-drawer-swiping", h2 = "data-swipe-dismiss", g2 = "data-swipe-direction", _2 = "data-swiping", e4 = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (e4.displayName = "DrawerRootContext");
function t4(e) {
	let t = Z.useContext(e4);
	if (e !== !0 && t === void 0) throw Error(process.env.NODE_ENV === "production" ? ic(90) : "Base UI: DrawerRootContext is missing. Drawer parts must be placed within <Drawer.Root>.");
	return t;
}
// ../../node_modules/@base-ui/react/drawer/root/useDrawerSnapPoints.mjs
function n4(e, t) {
	let n = e + t;
	return n >= 0 ? t : -Math.sqrt(-n) - e;
}
function r4(e, t, n) {
	if (!Number.isFinite(t) || t <= 0) return null;
	if (typeof e == "number") return Number.isFinite(e) ? e <= 1 ? S(e, 0, 1) * t : e : null;
	let r = e.trim();
	if (r.endsWith("px")) {
		let e = Number.parseFloat(r);
		return Number.isFinite(e) ? e : null;
	}
	if (r.endsWith("rem")) {
		let e = Number.parseFloat(r);
		return Number.isFinite(e) ? e * n : null;
	}
	return null;
}
function i4(e, t) {
	let n = -1, r = 1e400;
	for (let i = 0; i < e.length; i += 1) {
		let a = Math.abs(e[i] - t);
		a < r && (r = a, n = i);
	}
	return n;
}
function a4() {
	let e = mv(), { snapPoints: t, activeSnapPoint: n, setActiveSnapPoint: r, popupHeight: i } = t4(), a = e.useState("viewportElement"), [o, s] = Z.useState(0), [c, l] = Z.useState(16), u = Y(() => {
		let e = ro(a).documentElement;
		s(a ? a.offsetHeight : e.clientHeight);
		let t = parseFloat(getComputedStyle(e).fontSize);
		Number.isFinite(t) && l(t);
	});
	ps(() => {
		if (u(), !a || typeof ResizeObserver != "function") return;
		let e = new ResizeObserver(u);
		return e.observe(a), () => {
			e.disconnect();
		};
	}, [u, a]);
	let d = Z.useMemo(() => {
		if (!t || t.length === 0 || o <= 0 || i <= 0) return [];
		let e = Math.min(i, o), n = t.map((t) => {
			let n = r4(t, o, c);
			if (n === null) return null;
			let r = S(n, 0, e);
			return {
				value: t,
				height: r,
				offset: Math.max(0, i - r)
			};
		}).filter((e) => !!e);
		if (n.length <= 1) return n;
		let r = [], a = [];
		for (let e = n.length - 1; e >= 0; --e) {
			let t = n[e];
			a.some((e) => Math.abs(e - t.height) <= 1) || (a.push(t.height), r.push(t));
		}
		return r.reverse(), r;
	}, [
		i,
		c,
		t,
		o
	]);
	return {
		snapPoints: t,
		activeSnapPoint: n,
		setActiveSnapPoint: r,
		popupHeight: i,
		viewportHeight: o,
		resolvedSnapPoints: d,
		activeSnapPointOffset: Z.useMemo(() => {
			if (n === null) return;
			let e = d.find((e) => Object.is(e.value, n));
			if (e) return e;
			let t = Math.min(i, o), r = r4(n, o, c);
			if (r === null) return;
			let a = S(r, 0, t);
			return d[i4(d.map((e) => e.height), a)];
		}, [
			n,
			i,
			d,
			c,
			o
		])?.offset ?? null
	};
}
// ../../node_modules/@base-ui/react/drawer/viewport/DrawerViewportContext.mjs
var o4 = /*#__PURE__*/ Z.createContext(null);
process.env.NODE_ENV !== "production" && (o4.displayName = "DrawerViewportContext");
// ../../node_modules/@base-ui/react/drawer/popup/DrawerPopup.mjs
var s4 = !1;
function c4() {
	s4 ||= (typeof CSS < "u" && "registerProperty" in CSS && ([
		t2,
		n2,
		r2
	].forEach((e) => {
		try {
			CSS.registerProperty({
				name: e,
				syntax: "<length>",
				inherits: !1,
				initialValue: "0px"
			});
		} catch {}
	}), [{
		name: a2,
		initialValue: "0"
	}, {
		name: i2,
		initialValue: "1"
	}].forEach(({ name: e, initialValue: t }) => {
		try {
			CSS.registerProperty({
				name: e,
				syntax: "<number>",
				inherits: !1,
				initialValue: t
			});
		} catch {}
	})), !0);
}
var l4 = {
	...uo,
	expanded(e) {
		return e ? { [f2]: "" } : null;
	},
	nestedDrawerOpen(e) {
		return e ? { [p2]: "" } : null;
	},
	nestedDrawerSwiping(e) {
		return e ? { [m2]: "" } : null;
	},
	swipeDirection(e) {
		return { [g2]: e };
	},
	swiping(e) {
		return e ? { [_2]: "" } : null;
	}
}, u4 = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, finalFocus: a, initialFocus: o, ...s } = e, c = mv(), l = c.context.popupRef, { swipeDirection: u, frontmostHeight: d, hasNestedDrawer: f, nestedSwiping: p, nestedSwipeProgressStore: m, onPopupHeightChange: h, notifyParentFrontmostHeight: g, notifyParentHasNestedDrawer: _ } = t4(), v = c.useState("descriptionElementId"), y = c.useState("disablePointerDismissal"), b = c.useState("floatingRootContext"), x = c.useState("popupProps"), S = c.useState("modal"), w = c.useState("mounted"), T = c.useState("nested"), E = c.useState("nestedOpenDrawerCount"), D = c.useState("transitionStatus"), O = c.useState("open"), k = c.useState("openMethod"), A = c.useState("titleElementId"), M = c.useState("role"), N = b.useState("floatingId"), P = s.id ?? N, F = Z.useContext(o4);
	ey();
	let { snapPoints: ee, activeSnapPoint: I, activeSnapPointOffset: L } = a4(), R = E > 0, z = F?.swiping ?? !1, B = F?.swipeStrength ?? null, [te, ne] = Z.useState(0), V = Z.useRef(0);
	/* istanbul ignore else -- process.env.NODE_ENV is a build-time constant. */
	process.env.NODE_ENV !== "production" && Z.useEffect(() => {
		if (F) return;
		let e = st.captureOwnerStack?.() || "";
		nt(`<Drawer.Popup> expected to be rendered within <Drawer.Viewport>. Omitting the viewport disables drawer swipe handling and touch scroll locking. Wrap <Drawer.Popup> in <Drawer.Viewport>.${e}`);
	}, [F]);
	let re = Y(() => {
		let e = l.current;
		if (!e) return;
		let t = e.offsetHeight;
		if (V.current > 0 && d > V.current && t > V.current) return;
		if (V.current > 0 && f) {
			let e = V.current;
			ne(e), h(e);
			return;
		}
		let n = t;
		n !== V.current && (V.current = n, ne(n), h(n));
	});
	ps(() => {
		if (!w) {
			V.current = 0, ne(0), h(0);
			return;
		}
		let e = l.current;
		if (!e || (c4(), re(), typeof ResizeObserver != "function")) return;
		let t = new ResizeObserver(re);
		return t.observe(e), () => {
			t.disconnect();
		};
	}, [
		re,
		w,
		R,
		h,
		l
	]), ps(() => {
		let e = () => {
			let e = l.current;
			if (!e) return;
			let t = m.getSnapshot();
			t > 0 ? e.style.setProperty(a2, `${t}`) : e.style.setProperty(a2, "0");
		};
		e();
		let t = m.subscribe(e), n = l.current;
		return () => {
			t(), n && n.style.setProperty(a2, "0");
		};
	}, [m, l]), ps(() => {
		if (O) return g?.(d), () => {
			g?.(0);
		};
	}, [
		d,
		O,
		g
	]), ps(() => {
		if (_) return _(O || D === "ending"), () => {
			_(!1);
		};
	}, [
		_,
		O,
		D
	]), dr({
		open: O,
		ref: l,
		onComplete() {
			O && c.context.onOpenChangeComplete?.(!0);
		}
	});
	let H = o === void 0 ? l : o, ie = c.useStateSetter("popupElement"), U = {
		open: O,
		nested: T,
		transitionStatus: D,
		expanded: I === 1,
		nestedDrawerOpen: R,
		nestedDrawerSwiping: p,
		swipeDirection: u,
		swiping: z
	}, W;
	te && (f || D === "ending") && (W = `${te}px`);
	let ae = ee && ee.length > 0 && (u === "down" || u === "up"), G = null;
	ae && L !== null && (G = u === "up" ? -L : L);
	let K = F ? F.getDragStyles() : mn;
	if (ae && u === "down") {
		let e = L ?? 0, t = Number.parseFloat(String(K[n2]));
		K = z && Number.isFinite(t) ? {
			...K,
			transform: void 0,
			[n2]: `${n4(e, t)}px`
		} : {
			...K,
			transform: void 0
		};
	}
	let oe = J("div", e, {
		state: U,
		props: [
			x,
			{
				id: P,
				"aria-labelledby": A,
				"aria-describedby": v,
				role: M,
				...rr,
				hidden: !w,
				onKeyDown(e) {
					C.has(e.key) && e.stopPropagation();
				},
				style: {
					...K,
					[a2]: "0",
					[gy]: E,
					[_y]: W,
					[r2]: typeof G == "number" ? `${G}px` : "0px",
					[e2]: d ? `${d}px` : void 0,
					[i2]: typeof B == "number" && Number.isFinite(B) && B > 0 ? `${B}` : "1"
				}
			},
			s
		],
		ref: [
			t,
			l,
			ie
		],
		stateAttributesMapping: l4
	});
	return /*#__PURE__*/ Q(j, {
		context: b,
		openInteractionType: k,
		disabled: !w,
		closeOnFocusOut: !y,
		initialFocus: H,
		returnFocus: a,
		modal: S !== !1,
		restoreFocus: "popup",
		children: oe
	});
});
process.env.NODE_ENV !== "production" && (u4.displayName = "DrawerPopup");
// ../../node_modules/@base-ui/react/drawer/portal/DrawerPortal.mjs
var d4 = ay, f4, p4;
function m4(e) {
	let { children: t, open: n, defaultOpen: r = !1, onOpenChange: i, onOpenChangeComplete: a, disablePointerDismissal: o = !1, modal: s = !0, actionsRef: c, handle: l, triggerId: u, defaultTriggerId: d = null, swipeDirection: f = "down", snapToSequentialPoints: p = !1, snapPoints: m, snapPoint: h, defaultSnapPoint: g, onSnapPointChange: _ } = e, v = t4(!0), y = v?.onNestedSwipeProgressChange, b = v?.onNestedFrontmostHeightChange, x = v?.onNestedSwipingChange, S = v?.onNestedDrawerPresenceChange, [C, w] = Z.useState(0), [T, E] = Z.useState(0), [D, O] = Z.useState(!1), [k, A] = Z.useState(!1), [j] = Z.useState(h4), M = g === void 0 ? m?.[0] ?? null : g, N = h !== void 0, [P, F] = ue({
		controlled: h,
		default: M,
		name: "Drawer",
		state: "snapPoint"
	}), ee = Z.useRef(!1), I = Z.useRef(!1), L = Y((e, t) => {
		let n = t ?? ui("none");
		_?.(e, n), n.isCanceled || F(e);
	}), R = Z.useMemo(() => N || !m || m.length === 0 ? P : P === null || !m.some((e) => Object.is(e, P)) ? M : P, [
		P,
		N,
		M,
		m
	]), z = Y((e) => {
		w(e), !ee.current && e > 0 && E(e);
	}), B = Y((e) => {
		e > 0 ? (ee.current = !0, E(e)) : (ee.current = !1, C > 0 && E(C));
	}), te = Y((e) => {
		O(e);
	}), ne = Y((e) => {
		j.set(e), y?.(e);
	}), V = Y((e) => {
		A(e), x?.(e);
	}), re = Y((e, t) => {
		i?.(e, t), t.isCanceled || !e && m && m.length > 0 && L(M, ui(t.reason, t.event, t.trigger));
	}), H = Z.useMemo(() => ({
		swipeDirection: f,
		swipeAreaActiveRef: I,
		snapToSequentialPoints: p,
		snapPoints: m,
		activeSnapPoint: R,
		setActiveSnapPoint: L,
		frontmostHeight: T,
		popupHeight: C,
		hasNestedDrawer: D,
		nestedSwiping: k,
		nestedSwipeProgressStore: j,
		onNestedDrawerPresenceChange: te,
		onPopupHeightChange: z,
		onNestedFrontmostHeightChange: B,
		onNestedSwipingChange: V,
		onNestedSwipeProgressChange: ne,
		notifyParentFrontmostHeight: b,
		notifyParentSwipingChange: x,
		notifyParentSwipeProgressChange: y,
		notifyParentHasNestedDrawer: S
	}), [
		R,
		T,
		D,
		k,
		j,
		S,
		y,
		x,
		b,
		te,
		B,
		ne,
		V,
		z,
		C,
		L,
		m,
		p,
		I,
		f
	]), ie = dy("drawer", {
		open: n,
		defaultOpen: r,
		onOpenChange: re,
		onOpenChangeComplete: a,
		disablePointerDismissal: o,
		modal: s,
		actionsRef: c,
		handle: l,
		triggerId: u,
		defaultTriggerId: d,
		children: typeof t == "function" ? (e) => /*#__PURE__*/ $(Z.Fragment, { children: [f4 ||= /*#__PURE__*/ Q(g4, {}), t(e)] }) : /*#__PURE__*/ $(Z.Fragment, { children: [p4 ||= /*#__PURE__*/ Q(g4, {}), t] })
	});
	return /*#__PURE__*/ Q(e4.Provider, {
		value: H,
		children: ie
	});
}
function h4() {
	let e = 0, t = /* @__PURE__ */ new Set();
	return {
		getSnapshot: () => e,
		set(n) {
			let r = Number.isFinite(n) ? n : 0;
			r !== e && (e = r, t.forEach((e) => {
				e();
			}));
		},
		subscribe(e) {
			return t.add(e), () => {
				t.delete(e);
			};
		}
	};
}
function g4() {
	let e = d2(), t = mv(!1), n = e?.setDrawerOpen, r = e?.removeDrawer, i = t.useState("open"), a = t.useState("nestedOpenDialogCount"), o = t.useState("popupElement"), s = a === 0;
	return ps(() => {
		if (r) return () => {
			r(t);
		};
	}, [r, t]), ps(() => {
		n?.(t, i);
	}, [
		i,
		n,
		t
	]), Z.useEffect(() => {
		if (!i || !s || !fe) return;
		let e = en(o).CloseWatcher;
		if (!e) return;
		let n = new e(), r = ct(n, "close", function(e) {
			t.select("open") && t.setOpen(!1, ui(ca, e));
		});
		return () => {
			r(), n.destroy();
		};
	}, [
		t,
		s,
		i,
		o
	]), null;
}
// ../../node_modules/@base-ui/react/utils/getElementAtPoint.mjs
function _4(e, t, n) {
	return typeof e?.elementFromPoint == "function" ? e.elementFromPoint(t, n) : null;
}
// ../../node_modules/@base-ui/react/utils/getElementTransform.mjs
function e3(e, t) {
	let n = (t ?? en(e).getComputedStyle(e)).transform, r = 0, i = 0, a = 1;
	if (n && n !== "none") {
		let e = n.match(/matrix(?:3d)?\(([^)]+)\)/);
		if (e) {
			let t = e[1].split(", ").map(parseFloat);
			t.length === 6 ? (r = t[4], i = t[5], a = Math.sqrt(t[0] * t[0] + t[1] * t[1])) : t.length === 16 && (r = t[12], i = t[13], a = t[0]);
		}
	}
	return {
		x: r,
		y: i,
		scale: a
	};
}
// ../../node_modules/@base-ui/react/utils/useSwipeDismiss.mjs
var t3 = 40, n3 = 10, r3 = 1, i3 = 50, a3 = 16, o3 = 80, s3 = "button,a,input,select,textarea,label,[role=\"button\"]";
function c3(e, t, n) {
	switch (e) {
		case "up": return -n;
		case "down": return n;
		case "left": return -t;
		case "right": return t;
		default: return 0;
	}
}
function l3(e) {
	return Number.isFinite(e) && e > 0 ? e : null;
}
function u3(e, t) {
	return `translate3d(${e.x}px,${e.y}px,0) scale(${t})`;
}
function d3(e, t, n) {
	let r = e[n];
	if (typeof r == "function") try {
		r.call(e, t);
	} catch (e) {
		if (e && typeof e == "object" && "name" in e && e.name === "NotFoundError") return;
		throw e;
	}
}
function f3(e) {
	let { enabled: t, directions: n, elementRef: r, movementCssVars: i, canStart: a, ignoreSelectorWhenTouch: o = !0, ignoreScrollableAncestors: s = !1, swipeThreshold: c, onDismiss: l, onProgress: u, onCancel: d, onSwipeStart: f, onRelease: p, onSwipingChange: m, trackDrag: h = !0 } = e, g = s3, _ = n.length === 1 ? n[0] : void 0, v = Math.max(0, typeof c == "number" ? c : t3), y = n.includes("left"), b = n.includes("right"), x = n.includes("up"), C = n.includes("down"), w = y || b, T = x || C, E = Z.useMemo(() => {
		let e = [];
		return T && e.push("vertical"), w && e.push("horizontal"), e;
	}, [w, T]), [D, O] = Z.useState(void 0), [k, A] = Z.useState(!1), [j, M] = Z.useState(!1), N = Z.useRef({
		x: 0,
		y: 0
	}), P = Z.useRef({
		x: 0,
		y: 0
	}), F = Z.useRef(null), ee = Z.useRef({
		x: 0,
		y: 0,
		scale: 1
	}), I = Z.useRef(void 0), L = Z.useRef(0), R = Z.useRef(!1), z = Z.useRef({
		x: 0,
		y: 0
	}), B = Z.useRef(null), ne = Z.useRef(!1), V = Z.useRef(!1), re = Z.useRef(null), H = Z.useRef(!1), U = Z.useRef(!1), W = Z.useRef({
		width: 0,
		height: 0
	}), ae = Z.useRef(0), G = Z.useRef(v), K = Z.useRef(null), oe = Z.useRef(null), se = Z.useRef(null), ce = Z.useRef({
		x: 0,
		y: 0
	}), le = Z.useRef(null), q = Z.useRef(!1), ue = Z.useRef(null), de = Y((e) => {
		q.current !== e && (q.current = e, A(e), m?.(e));
	});
	function J(e) {
		if (!e) return;
		let t = r.current, n = K.current;
		if (!t || !n) return;
		let i = n({
			element: t,
			direction: e
		});
		G.current = Math.max(0, i);
	}
	let fe = Y((e, t) => {
		let n = Number.isFinite(e) ? S(e, 0, 1) : 0, r = n !== ae.current, i = !1;
		if (t) {
			let e = le.current;
			i = !e || e.deltaX !== t.deltaX || e.deltaY !== t.deltaY || e.direction !== t.direction;
		}
		(r || i) && (ae.current = n, t ? le.current = t : r && (le.current = null), u?.(n, t));
	}), pe = Y((e) => {
		let t = r.current;
		if (!h || !t) {
			e || (ue.current = null);
			return;
		}
		let n = t.style, a = ue.current;
		e ? (a || (ue.current = [n.transition, n.transform]), n.transition = "none") : a && ([n.transition, n.transform] = a, ue.current = null);
		let o = P.current, s = ee.current, c = o.x - s.x, l = o.y - s.y;
		e && (n.transform = u3(o, s.scale)), n.setProperty(i.x, `${c}px`), n.setProperty(i.y, `${l}px`);
	});
	function me(e, t) {
		if (t === null) return;
		let n = se.current;
		if (n && t > n.time) {
			let r = Math.max(t - n.time, a3);
			ce.current = {
				x: (e.x - n.x) / r,
				y: (e.y - n.y) / r
			};
		}
		se.current = {
			x: e.x,
			y: e.y,
			time: t
		};
	}
	let he = Z.useCallback(() => {
		O(void 0), de(!1), M(!1), fe(0), G.current = v, K.current = null, N.current = {
			x: 0,
			y: 0
		}, P.current = {
			x: 0,
			y: 0
		}, ee.current = {
			x: 0,
			y: 0,
			scale: 1
		}, I.current = void 0, L.current = 0, R.current = !1, z.current = {
			x: 0,
			y: 0
		}, B.current = null, ne.current = !1, F.current = null, V.current = !1, re.current = null, H.current = !1, U.current = !1, W.current = {
			width: 0,
			height: 0
		}, oe.current = null, se.current = null, ce.current = {
			x: 0,
			y: 0
		}, le.current = null, pe(!1);
	}, [
		de,
		v,
		pe,
		fe
	]);
	function ge(e) {
		if ("touches" in e) {
			let t = e.touches[0];
			return t ? {
				x: t.clientX,
				y: t.clientY
			} : null;
		}
		return {
			x: e.clientX,
			y: e.clientY
		};
	}
	function _e(e) {
		return "touches" in e || e.pointerType === "touch";
	}
	function et(e, t) {
		return _4(r.current?.getRootNode(), e.x, e.y) ?? hs(t);
	}
	function tt(e, t) {
		let n = (n) => {
			let r = te(e, t, n), i = ro(r);
			return r === i.body || r === i.documentElement ? null : r;
		};
		return w && !T ? n("horizontal") : T && !w ? n("vertical") : n("vertical") ?? n("horizontal");
	}
	function nt(e, t, n) {
		H.current = !1;
		let i = _e(e), a = et(t, e.nativeEvent), l = ro(r.current).body, u = i && l ? tt(a, l) : null, d = n?.ignoreScrollableTarget ?? !1;
		if (u && !d || (H.current = !!(u && d), a && a.closest(g) && (!i || o))) return !1;
		let p = r.current;
		if (s && p && a && E.length > 0 && !(n?.ignoreScrollableAncestors ?? !1) && ie(a, p, E)) return !1;
		if (R.current = !1, I.current = void 0, L.current = 0, N.current = t, oe.current = l3(e.timeStamp), z.current = t, F.current = t, G.current = v, K.current = typeof c == "function" ? c : null, p) {
			W.current = {
				width: p.offsetWidth,
				height: p.offsetHeight
			}, J(_);
			let t = e3(p);
			ee.current = t, P.current = {
				x: t.x,
				y: t.y
			}, me({
				x: t.x,
				y: t.y
			}, oe.current), "touches" in e || d3(p, e.pointerId, "setPointerCapture");
		}
		return f?.(e.nativeEvent), de(!0), B.current = null, ne.current = !0, fe(0), pe(!0), !0;
	}
	function rt() {
		it(), H.current = !1, F.current = null;
	}
	function it() {
		V.current = !1, re.current = null;
	}
	function at(e) {
		if (rt(), !q.current) return;
		de(!1), B.current = null;
		let t = ee.current;
		P.current = {
			x: t.x,
			y: t.y
		}, O(void 0), U.current = !1, pe(!1);
		let n = r.current;
		n && d3(n, e.pointerId, "releasePointerCapture"), fe(0, {
			deltaX: 0,
			deltaY: 0,
			direction: void 0
		}), d?.(e.nativeEvent);
	}
	function ot(e, t, n) {
		let r = (e, t, n, r, i) => e > 0 && t <= 0 && r || e < 0 && t >= Math.max(0, n) && i, i = Math.abs(t), a = Math.abs(n);
		return T && n !== 0 && (!w || a >= i) ? r(n, e.scrollTop, e.scrollHeight - e.clientHeight, C, x) : w && t !== 0 && (!T || i > a) ? r(t, e.scrollLeft, e.scrollWidth - e.clientWidth, b, y) : null;
	}
	let st = Y((e) => {
		if (!t || e.defaultPrevented || e.nativeEvent.defaultPrevented || !("touches" in e) && e.button !== 0) return;
		let n = ge(e);
		n && (V.current = !0, re.current = n, H.current = !1, U.current = !("touches" in e), (!a || a(n, {
			nativeEvent: e.nativeEvent,
			direction: _
		})) && nt(e, n) && it());
	});
	function ct(e, n, r) {
		if (!t || !q.current) return;
		let i = hs(e.nativeEvent);
		if (_e(e) && !H.current && tt(i, e.currentTarget)) return;
		if ("touches" in e || e.preventDefault(), ne.current && (ne.current = !1, h)) {
			N.current = n;
			let t = l3(e.timeStamp);
			t !== null && (oe.current = t);
		}
		let a = n.x, o = n.y, s = r.x, c = r.y;
		(c < 0 && o > z.current.y || c > 0 && o < z.current.y) && (z.current = {
			x: z.current.x,
			y: o
		}), (s < 0 && a > z.current.x || s > 0 && a < z.current.x) && (z.current = {
			x: a,
			y: z.current.y
		});
		let l = a - N.current.x, u = o - N.current.y, d = o - z.current.y, f = a - z.current.x, p = B.current, m;
		if (p === null && w && T && Math.sqrt(l * l + u * u) >= r3 && (p = Math.abs(l) > Math.abs(u) ? "horizontal" : "vertical", B.current = p), !I.current) p === "vertical" ? u > 0 ? m = "down" : u < 0 && (m = "up") : p === "horizontal" ? l > 0 ? m = "right" : l < 0 && (m = "left") : m = Math.abs(l) >= Math.abs(u) ? l > 0 ? "right" : "left" : u > 0 ? "down" : "up", m && (m === "left" && y || m === "right" && b || m === "up" && x || m === "down" && C) && (I.current = m, L.current = c3(m, l, u), O(m), J(m));
		else {
			let e = I.current, t = c3(e, f, d);
			t > G.current ? (R.current = !1, O(e)) : !(y && b) && !(x && C) && L.current - t >= n3 && (R.current = !0);
		}
		let g = function(e, t) {
			let n = (e) => Math.sign(e) * Math.abs(e) ** .5, r = (e, t, r) => !t && e < 0 || !r && e > 0 ? n(e) : e;
			return {
				x: w ? r(e, y, b) : n(e),
				y: T ? r(t, x, C) : n(t)
			};
		}(l, u), v = ee.current.x, S = ee.current.y;
		p === "horizontal" ? w && (v += g.x) : (p === "vertical" || w && (v += g.x), T && (S += g.y));
		let E = P.current, D = v !== E.x || S !== E.y;
		P.current = {
			x: v,
			y: S
		}, D && pe(!0), me({
			x: v,
			y: S
		}, l3(e.timeStamp));
		let k = v - ee.current.x, A = S - ee.current.y, j = {
			deltaX: k,
			deltaY: A,
			direction: I.current
		}, M = 0, F = _ ?? I.current;
		if (F) {
			let e = F === "left" || F === "right" ? W.current.width : W.current.height, t = ee.current.scale || 1, n = c3(F, k, A);
			e > 0 && t > 0 && n > 0 && (M = n / (e * t));
		}
		fe(M, j);
	}
	let lt = Y((e) => {
		if (!t) return;
		let i = P.current, a = ee.current, o = i.x - a.x, s = i.y - a.y, c = {
			deltaX: o,
			deltaY: s,
			direction: I.current
		};
		if (!q.current) {
			rt(), fe(0, c);
			return;
		}
		de(!1), B.current = null, rt(), U.current = !1;
		let u = r.current;
		u && ("touches" in e || d3(u, e.pointerId, "releasePointerCapture"));
		let d = o, f = s, m = oe.current, h = l3(e.timeStamp), g = m !== null && h !== null && h > m ? h - m : 0, v = g > 0 ? Math.max(g, i3) : 0, y = v > 0 ? d / v : 0, b = v > 0 ? f / v : 0, x = ce.current.x, S = ce.current.y, C = se.current;
		if (C && h !== null && h >= C.time) {
			let e = h - C.time;
			if (e <= o3) {
				let t = Math.max(e, a3), n = i.x - C.x, r = i.y - C.y, a = n / t, o = r / t;
				a !== 0 && (x = a), o !== 0 && (S = o);
			} else S = x = 0;
		}
		let w = p?.({
			event: e.nativeEvent,
			direction: I.current,
			deltaX: d,
			deltaY: f,
			velocityX: y,
			velocityY: b,
			releaseVelocityX: x,
			releaseVelocityY: S
		}), T = typeof w == "boolean";
		if (R.current && !T) {
			P.current = {
				x: a.x,
				y: a.y
			}, O(void 0), pe(!1), fe(0, c);
			return;
		}
		let E = !1, D;
		if (T) E = w, D = I.current ?? _;
		else for (let e of n) if (c3(e, d, f) > G.current) {
			E = !0, D = e;
			break;
		}
		E && D ? (O(D), M(!0), pe(!1), l?.(e.nativeEvent, { direction: D })) : (P.current = {
			x: a.x,
			y: a.y
		}, O(void 0), pe(!1), fe(0, c));
	}), ut = Y((e) => {
		let t = ge(e);
		if (!t) return;
		let n = !1;
		if (!("touches" in e)) {
			let t = e.buttons % 2 == 1;
			if (t && (U.current = !0), e.buttons !== 0 && !t) {
				at(e);
				return;
			}
			if (e.buttons === 0 && U.current) {
				if (!q.current) {
					lt(e);
					return;
				}
				n = !0;
			}
		}
		if (!k && V.current) {
			if (!_e(e) && (e.defaultPrevented || e.nativeEvent.defaultPrevented)) {
				rt();
				return;
			}
			if (!a || a(t, {
				nativeEvent: e.nativeEvent,
				direction: _
			})) {
				let n = re.current, i = !1;
				if (_e(e)) {
					let a = r.current;
					if (n && a) {
						let r = et(t, e.nativeEvent), o = ro(a).body, s = o ? tt(r, o) : null;
						if (s && (ia(a, s) || ia(s, a))) {
							let e = ot(s, t.x - n.x, t.y - n.y);
							if (e === !1) return;
							e === !0 && (i = !0);
						}
					}
				}
				nt(e, t, {
					ignoreScrollableTarget: i,
					ignoreScrollableAncestors: i
				}) && (n && i ? (it(), N.current = n, z.current = n, F.current = n, ne.current = !1) : (it(), H.current = !1));
			}
		}
		let i = F.current, o = i === null ? {
			x: 0,
			y: 0
		} : {
			x: t.x - i.x,
			y: t.y - i.y
		};
		F.current = t, ct(e, t, o), n && !("touches" in e) && lt(e);
	}), dt = Y((e, t) => {
		ut({
			touches: e.touches,
			currentTarget: t,
			nativeEvent: e,
			defaultPrevented: e.defaultPrevented,
			timeStamp: e.timeStamp
		});
	}), ft = Z.useCallback(() => {
		let e = q.current, t = P.current, n = ee.current, r = t.x - n.x, a = t.y - n.y;
		return !e && r === 0 && a === 0 && !j ? {
			[i.x]: "0px",
			[i.y]: "0px"
		} : {
			transition: e ? "none" : void 0,
			transform: e ? u3(t, n.scale) : void 0,
			[i.x]: `${r}px`,
			[i.y]: `${a}px`
		};
	}, [j, i]);
	return {
		swiping: k,
		swipeDirection: D,
		dragDismissed: j,
		getPointerProps: Z.useCallback(() => t ? {
			onPointerDown: st,
			onPointerMove: ut,
			onPointerUp: lt,
			onPointerCancel: lt
		} : {}, [
			t,
			lt,
			ut,
			st
		]),
		getTouchProps: Z.useCallback(() => t ? {
			onTouchStart: st,
			onTouchMove: ut,
			onTouchEnd: lt,
			onTouchCancel: lt
		} : {}, [
			t,
			lt,
			ut,
			st
		]),
		moveNative: dt,
		getDragStyles: ft,
		reset: he
	};
}
// ../../node_modules/@base-ui/react/drawer/title/DrawerTitle.mjs
var p3 = my, m3 = "data-nested-dialog-open", h3 = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (h3.displayName = "DrawerVirtualKeyboardContext");
// ../../node_modules/@base-ui/react/drawer/viewport/DrawerViewport.mjs
var g3 = 10, _3 = .5, e6 = .5, t6 = 300, n6 = 4, r6 = .2, i6 = 4, a6 = 80, o6 = 360, s6 = .1, c6 = 6, l6 = 2, u6 = `[${s2}]`, d6 = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, children: a, ...o } = e, s = mv(), c = s.context.popupRef, l = s.context.backdropRef, { swipeDirection: u, notifyParentSwipingChange: d, notifyParentSwipeProgressChange: f, frontmostHeight: p, snapToSequentialPoints: m, swipeAreaActiveRef: h } = t4(), g = d2(), { snapPoints: _, resolvedSnapPoints: v, activeSnapPoint: y, activeSnapPointOffset: b, setActiveSnapPoint: x, popupHeight: C } = a4(), w = s.useState("open"), T = s.useState("mounted"), E = s.useState("nested"), D = s.useState("nestedOpenDrawerCount"), O = s.useState("viewportElement"), k = s.useState("popupElement"), A = g?.visualStateStore, j = D > 0, M = u === "left" || u === "right" ? "horizontal" : "vertical", N = M === "vertical", P = N ? "horizontal" : "vertical", [F, ee] = Z.useState(null), I = Z.useRef(void 0), L = Z.useRef(null), R = go(), z = Z.useRef(!1), B = Z.useRef(!1), ne = Z.useRef(""), V = Z.useRef(!1), re = Z.useRef(!1), H = Z.useRef(null), ie = Z.useContext(h3), U = Z.useMemo(() => {
		if (!_ || _.length < 2 || v.length < 2 || u !== "down" && u !== "up") return null;
		let e = v.map((e) => e.offset).sort((e, t) => e - t), t = e[0];
		return {
			minOffset: t,
			range: e[1] - t
		};
	}, [
		v,
		_,
		u
	]), W = Z.useMemo(() => !U || b === null ? null : S((b - U.minOffset) / U.range, 0, 1), [b, U]), ae = Z.useMemo(() => _ && _.length > 0 && (u === "down" || u === "up") ? u === "down" ? ["down", "up"] : ["up", "down"] : [u], [_, u]), G = Y((e) => {
		c.current?.toggleAttribute(h2, e), l.current?.toggleAttribute(h2, e);
	}), K = Y(() => {
		G(!1), c.current?.removeAttribute(_r), ee(null);
	}), oe = Y(() => {
		B.current && (B.current = !1, d?.(!1));
	}), se = Y((e, t, n) => {
		let r = w && !E && t, i = r ? e : 0, a = w && t ? e : 0;
		n && f && (f(a), a <= 0 && oe()), A?.set({
			swipeProgress: i,
			frontmostHeight: i > 0 ? p : 0
		});
		let o = l.current;
		if (!o) return;
		let s = r && i > 0;
		o.style.setProperty(a2, s ? `${i}` : "0"), s && p > 0 ? o.style.setProperty(_y, `${p}px`) : o.style.removeProperty(_y);
	});
	function ce(e, t, n, r, i, a, o, s) {
		let c = m6(e, t);
		if (c <= 0) return null;
		let l = ((t === "down" || t === "up") && _ && _.length > 0 ? b ?? 0 : 0) + c3(t, n, r), u = Math.max(0, c - l);
		if (u <= 0) return null;
		let d = c3(t, o, s), f = Math.abs(d) > 0 ? d : c3(t, i, a);
		if (f <= r6) return null;
		let p = S(f, r6, i6);
		return s6 + (S(u / p, a6, o6) - a6) / 280 * .9;
	}
	function le(e) {
		if (B.current || !e) return;
		let t = c3(e.direction ?? u, e.deltaX, e.deltaY);
		Math.abs(t) < g3 || (B.current = !0, d?.(!0));
	}
	let q = f3({
		enabled: T && !j,
		directions: ae,
		elementRef: s.context.popupRef,
		ignoreSelectorWhenTouch: !1,
		ignoreScrollableAncestors: !0,
		movementCssVars: {
			x: t2,
			y: n2
		},
		onSwipeStart(e) {
			if ("touches" in e || e.pointerType === "touch") return;
			let t = c.current, n = ro(t).getSelection?.();
			if (!n || n.isCollapsed) return;
			let r = un(n.anchorNode) ? n.anchorNode : n.anchorNode?.parentElement, i = un(n.focusNode) ? n.focusNode : n.focusNode?.parentElement;
			(ia(t, r) || ia(t, i)) && n.removeAllRanges();
		},
		onSwipingChange(e) {
			z.current = e, f6(s.context.backdropRef.current, e), !e && !f && oe();
		},
		swipeThreshold({ element: e, direction: t }) {
			return h6(e, t);
		},
		canStart(e, t) {
			let n = s.context.popupRef.current;
			if (!n) return !1;
			let r = n.ownerDocument, i = _4(n.getRootNode(), e.x, e.y);
			if (!i || !ia(n, i)) return !1;
			let a = t.nativeEvent;
			return !(("touches" in a || a.pointerType === "touch") && g6(r, n));
		},
		onProgress(e, t) {
			let n = z.current;
			n && le(t);
			let r = !!(_ && _.length > 0);
			if (n && u === "down" && r && t) {
				let e = s.context.popupRef.current;
				e && (e.style.removeProperty("transform"), e.style.setProperty(n2, `${n4(b ?? 0, t.deltaY)}px`));
			}
			let i = e;
			if (U && C > 0) {
				let e = b ?? U.minOffset;
				n && t && Number.isFinite(t.deltaY) ? i = ((e) => S((e - U.minOffset) / U.range, 0, 1))(S(e + t.deltaY, 0, C)) : W !== null && (i = W);
			}
			n || (f?.(0), oe()), se(i, !0, n);
		},
		onRelease({ event: e, deltaX: t, deltaY: n, direction: r, velocityX: i, velocityY: a, releaseVelocityX: o, releaseVelocityY: c }) {
			let l = s.context.popupRef.current;
			if (!l) {
				K();
				return;
			}
			let d = l;
			function f(e) {
				oe(), G(!0), d.style.removeProperty("transition"), d.setAttribute(_r, ""), hl.flushSync(() => {
					ee(ce(d, e, t, n, i, a, o, c));
				});
			}
			if (!_ || _.length === 0) {
				if (!r) {
					K();
					return;
				}
				let e = c3(r, t, n);
				if (e <= 0) return K(), !1;
				if (c3(r, i, a) >= _3) return f(r), !0;
				let o = e > h6(d, r);
				return o ? f(r) : K(), o;
			}
			if (u !== "down" && u !== "up") {
				K();
				return;
			}
			if (!C) return K(), !1;
			if (v.length === 0) {
				K();
				return;
			}
			let p = u === "down" ? n : -n, h = Math.sign(p), g = u === "down" ? c : -c, w = u === "down" ? a : -a, T = g;
			if (h !== 0 && Math.abs(p) >= g3) {
				let e = Math.sign(T);
				e !== 0 && e !== h && (T = w);
			}
			let E = b ?? 0, D = S(E + p, 0, C), O = Math.abs(T) >= e6 ? S(T, -4, n6) * t6 : 0, k = m ? D : S(D + O, 0, C), A = ui(hi, e), j = () => (se(0, !0, !0), K(), !1), M = (e) => (x(e.value, A), j()), N = (e) => r ? (x(null, A), A.isCanceled ? j() : (I.current = y, f(u), !0)) : M(e);
			if (m) {
				let e = [...v].sort((e, t) => e.offset - t.offset), t = e.map((e) => e.offset), n = i4(t, E), r = e[i4(t, k)], i = Math.sign(T), a = h !== 0 && i !== 0 && i === h && Math.abs(T) >= e6, o = k;
				if (a) {
					let t = S(n + h, 0, e.length - 1);
					if (t !== n) {
						let n = e[t];
						(h > 0 ? k < n.offset : k > n.offset) && (r = n, o = n.offset);
					} else if (h > 0) return N(r);
				}
				return Math.abs(o - C) < Math.abs(o - r.offset) ? N(r) : M(r);
			}
			let P = v[i4(v.map((e) => e.offset), k)];
			return T >= _3 && p > 0 || Math.abs(k - C) < Math.abs(k - P.offset) ? N(P) : M(P);
		},
		onDismiss(e) {
			A?.set({
				swipeProgress: 0,
				frontmostHeight: 0
			});
			let t = s.context.backdropRef.current;
			t && (t.style.setProperty(a2, "0"), t.style.removeProperty(_y));
			let n = ui(hi, e);
			if (s.setOpen(!1, n), n.isCanceled) {
				let t = I.current;
				t !== void 0 && x(t, ui(hi, e)), I.current = void 0, L.current?.(), K();
			} else if (s.select("open")) {
				let t = e;
				R.request(() => {
					if (s.select("open")) {
						let e = I.current;
						e !== void 0 && x(e, ui(hi, t)), I.current = void 0, K(), L.current?.();
					} else I.current = void 0;
				});
			} else I.current = void 0, G(!0);
		}
	}), ue = q.getPointerProps(), de = q.getTouchProps(), { moveNative: J, reset: fe } = q;
	L.current = fe, Z.useEffect(() => {
		let e = O ?? k;
		if (!e) return;
		let t = e, n = ro(t);
		function r(e, r, i) {
			let a = N ? i.clientY - r.lastY : i.clientX - r.lastX;
			if (e.touches.length === 2 || g6(n, t) || !w || !T || j || _6(r, e, i, N)) return;
			let o = r.scrollTarget;
			if (!o || o === n.documentElement || o === n.body) e.cancelable && e.preventDefault(), e.stopPropagation(), J(e, t);
			else if (!function(e, t) {
				return eb(e, t).max > 0;
			}(o, M)) e.cancelable && e.preventDefault(), e.stopPropagation();
			else {
				if (a !== 0) {
					let t = function(e, t, n, r) {
						return (nb(n, t) ? r > 0 : r < 0) && tb(e, t, n);
					}(o, M, u, a);
					r.allowSwipe ? e.cancelable && e.preventDefault() : e.cancelable && t ? (r.allowSwipe = !0, e.preventDefault()) : r.allowSwipe = !1;
				}
				r.allowSwipe === !0 && (e.stopPropagation(), J(e, t));
			}
		}
		return ct(n, "touchmove", function(e) {
			if (ie?.onTouchMove(e), re.current) return;
			let t = H.current, n = e.touches[0];
			n && t && (r(e, t, n), function(e, t) {
				e.lastX = t.clientX, e.lastY = t.clientY;
			}(t, n));
		}, {
			passive: !1,
			capture: !0
		});
	}, [
		T,
		j,
		w,
		k,
		N,
		M,
		u,
		J,
		O,
		ie
	]), ps(() => {
		U && !q.swiping && se(!w || E ? 0 : W ?? 0, !0, !1);
	}, [
		se,
		p,
		E,
		f,
		w,
		W,
		U,
		q.swiping,
		s,
		A
	]), ps(() => {
		if (f) return w || f(0), () => {
			f(0);
		};
	}, [f, w]), ps(() => {
		w && (h.current || fe(), K());
	}, [
		K,
		w,
		fe,
		h
	]), ps(() => {
		let e = l.current;
		return () => {
			A?.set({
				swipeProgress: 0,
				frontmostHeight: 0
			}), f6(e, !1);
			let t = l.current;
			t !== e && f6(t, !1), oe();
		};
	}, [
		l,
		oe,
		A
	]);
	let pe = Z.useMemo(() => ({
		swiping: q.swiping,
		getDragStyles: q.getDragStyles,
		swipeStrength: F ?? null,
		setSwipeDismissed: G
	}), [
		G,
		q.getDragStyles,
		q.swiping,
		F
	]);
	function me(e) {
		re.current = e, H.current = null;
	}
	function ge() {
		me(!1), ne.current = "", V.current = !1;
	}
	function _e(e) {
		return ne.current = "", e.pointerType !== "touch";
	}
	return /*#__PURE__*/ Q(py, {
		ref: t,
		className: r,
		style: i,
		render: n,
		...he(o, {
			onPointerDown(e) {
				if (ne.current = e.pointerType, V.current = e.pointerType === "pen", !w || !T || j) return;
				let t = _4(e.currentTarget.getRootNode(), e.clientX, e.clientY);
				p6(t) || function(e) {
					return !!e?.closest(u6);
				}(t) || e.pointerType !== "touch" && ue.onPointerDown?.(e);
			},
			onPointerMove(e) {
				e.pointerType !== "touch" && ue.onPointerMove?.(e);
			},
			onPointerUp(e) {
				_e(e) && ue.onPointerUp?.(e);
			},
			onPointerCancel(e) {
				_e(e) && ue.onPointerCancel?.(e);
			},
			onTouchStart(e) {
				if (ne.current === "pen" && V.current) {
					V.current = !1, me(!1);
					return;
				}
				if (!w || !T || j) {
					me(!1);
					return;
				}
				let t = e.touches[0];
				if (!t) return;
				if (function(e, t) {
					return e.composedPath().some((e) => function(e, t) {
						return e instanceof t.HTMLInputElement && e.type === "range";
					}(e, t));
				}(e.nativeEvent, en(e.currentTarget))) {
					me(!1);
					return;
				}
				let n = e.currentTarget, r = _4(n.getRootNode(), t.clientX, t.clientY), i = hs(e.nativeEvent), a = un(i) ? i : n;
				if (!ia(n, a) || (ie?.onTouchStart(e), p6(r))) {
					me(!0);
					return;
				}
				re.current = !1;
				let o = te(a, n, M), s = te(a, n, P) != null, c = null;
				o && (c = tb(o, M, u) ? null : !1), H.current = {
					startX: t.clientX,
					startY: t.clientY,
					lastX: t.clientX,
					lastY: t.clientY,
					scrollTarget: o,
					hasCrossAxisScrollableContent: s,
					allowSwipe: c,
					preserveNativeCrossAxisScroll: !1,
					drawerAxisAttributed: !1
				}, de.onTouchStart?.(e);
			},
			onTouchEnd(e) {
				ie?.onTouchEnd(e), ge(), de.onTouchEnd?.(e);
			},
			onTouchCancel(e) {
				ie?.onTouchCancel(), ge(), de.onTouchCancel?.(e);
			},
			[m3]: void 0
		}),
		children: /*#__PURE__*/ Q(o4.Provider, {
			value: pe,
			children: a
		})
	});
});
process.env.NODE_ENV !== "production" && (d6.displayName = "DrawerViewport");
function f6(e, t) {
	e?.toggleAttribute(_2, t);
}
function p6(e) {
	return !!e?.closest(mr);
}
function m6(e, t) {
	return t === "left" || t === "right" ? e.offsetWidth : e.offsetHeight;
}
function h6(e, t) {
	return Math.max(m6(e, t) * .5, g3);
}
function g6(e, t) {
	let n = ec(e);
	if (n && ia(t, n) && (n.tagName === "INPUT" || n.tagName === "TEXTAREA")) {
		let { selectionStart: e, selectionEnd: t } = n;
		if (e != null && t != null && e < t) return !0;
	}
	let r = e.getSelection?.();
	return !r || r.isCollapsed ? !1 : function(e, t) {
		let n = un(e.anchorNode) ? e.anchorNode : e.anchorNode?.parentElement, r = un(e.focusNode) ? e.focusNode : e.focusNode?.parentElement;
		return e.containsNode(t, !0) || ia(t, n) || ia(t, r);
	}(r, t);
}
function _6(e, t, n, r) {
	if (e.preserveNativeCrossAxisScroll) return !0;
	if (e.drawerAxisAttributed || e.allowSwipe === !0 || !e.hasCrossAxisScrollableContent) return !1;
	if (!t.cancelable) return e.preserveNativeCrossAxisScroll = !0, !0;
	let i = r ? n.clientY - e.startY : n.clientX - e.startX, a = r ? n.clientX - e.startX : n.clientY - e.startY, o = Math.abs(i), s = Math.abs(a);
	return s >= c6 && s > o + l6 ? (e.preserveNativeCrossAxisScroll = !0, !0) : o >= c6 ? (e.drawerAxisAttributed = !0, !1) : !0;
}
function eb(e, t) {
	if (t === "vertical") {
		let t = Math.max(0, e.scrollHeight - e.clientHeight);
		return {
			offset: e.scrollTop,
			max: t
		};
	}
	let n = Math.max(0, e.scrollWidth - e.clientWidth);
	return {
		offset: e.scrollLeft,
		max: n
	};
}
function tb(e, t, n) {
	let r = nb(n, t), { offset: i, max: a } = eb(e, t);
	return r ? i <= 0 : i >= a;
}
function nb(e, t) {
	return t === "vertical" ? e === "down" : e === "right";
}
// ../ui-foundation/src/lib/adopted/ControlledDialogRoot.tsx
var rb = el(null), ib = () => al(rb);
function ab({ descriptionId: e, busy: t, ownerLayer: n, onOwnerInvalidated: r, children: i }) {
	let a = ll(() => ({
		role: "alertdialog",
		descriptionId: e,
		busy: t,
		ownerLayer: n,
		onOwnerInvalidated: r
	}), [
		e,
		t,
		n,
		r
	]);
	return /* @__PURE__ */ Q(rb.Provider, {
		value: a,
		children: i
	});
}
function ob({ open: e, alert: t = !1, drawerSide: n, onClose: i, onOpenChangeComplete: a, instanceId: o, priority: s, trapFocus: c, portalContainer: l, closeOnOverlayClick: d, closeOnEscape: f = !0, children: m }) {
	let h = ib()?.busy === !0, g = p(o, s, l ?? null);
	ol(() => {
		if (e && g && !l && !c) return u();
	}, [
		g,
		e,
		l,
		c
	]);
	let _ = t ? hy : fy;
	n && (_ = m4);
	let v = n ? { swipeDirection: {
		top: "up",
		bottom: "down",
		left: "left",
		right: "right"
	}[n] } : {};
	return /* @__PURE__ */ Q(_, {
		...v,
		open: e,
		onOpenChangeComplete: a,
		modal: c && !l && g,
		disablePointerDismissal: h || !d || !i,
		onOpenChange: (e, t) => {
			if (e || h || !i || !r(o, t.event.target)) t.cancel();
			else if (t.reason === "focus-out" || t.reason === "escape-key" && (!f || l)) t.cancel();
			else {
				if (t.reason === "outside-press" && l) {
					let e = t.event.target;
					if (!(e instanceof Node) || !l.contains(e)) {
						t.cancel();
						return;
					}
				}
				i();
			}
		},
		children: /* @__PURE__ */ Q(rb.Provider, {
			value: null,
			children: m
		})
	});
}
// ../ui-foundation/src/lib/Modal.tsx
var sb = {
	sm: "max-w-sm",
	md: "max-w-md",
	lg: "max-w-2xl",
	xl: "max-w-4xl",
	full: "max-w-[min(96vw,80rem)]"
};
function cb({ isOpen: e, onClose: t, onOpenChangeComplete: i, unsavedChanges: a = !1, discardConfirmation: s, bodyLayout: c = "scroll", title: l, description: u, notification: p, tabs: m, children: h, stickyContent: g, footer: _, size: v = "md", variant: y, forceMaxHeight: b = !1, overlayClassName: x, contentClassName: S, headerClassName: C, bodyClassName: w, stickyContentClassName: T, footerClassName: E, titleClassName: D, descriptionClassName: O, closeButtonClassName: k, closeButtonLabel: A = "Close modal", showCloseButton: j = !0, closeOnOverlayClick: M = !0, closeOnEscape: N = !0, trapFocus: P = !0, restoreFocus: F = !0, initialFocusRef: ee, portalContainer: I, animationMode: L = "preload-first-open" }) {
	let R = ib(), z = _t(e, R?.onOwnerInvalidated ?? t), B = dv(z, a, t, R?.busy), te = B.requestClose, ne = sl(), V = sl(), re = sl(), H = ul(null), ie = ul(null), [U, W] = dl(0);
	cl(() => {
		z && gt();
	}, [z]), cl(() => {
		if (!z || !m || m.panels) return;
		let e = ie.current;
		if (!e) return;
		let t = () => {
			W((t) => Math.max(t, e.scrollHeight));
		};
		t();
		let n = typeof ResizeObserver > "u" ? null : new ResizeObserver(t);
		return n?.observe(e), () => n?.disconnect();
	}, [
		z,
		m,
		h
	]);
	let ae = ar(), G = I ?? ae, K = ge()?.closest("[popover=\"manual\"]"), oe = R?.ownerLayer ?? G ?? K ?? (typeof document > "u" ? void 0 : document.body), [se, ce] = dl(null), [le, q] = dl(z);
	z && !le && q(!0);
	let ue = il((e) => {
		e || q(!1), i?.(e);
	}, [i]), de = c === "workspace" ? "div" : ov, J = !(!R || G || M), fe = iy, pe = my, me = gv;
	return o({
		containerRef: H,
		isOpen: z,
		instanceId: ne,
		priority: f.modal,
		scope: G
	}), n({
		closeOnEscape: N,
		containerRef: H,
		instanceId: ne,
		isOpen: z && !!G,
		onClose: te,
		trapFocus: P && !!G
	}), /* @__PURE__ */ $(ac, {
		container: se,
		children: [/* @__PURE__ */ Q(ob, {
			open: z,
			onClose: te,
			onOpenChangeComplete: ue,
			instanceId: ne,
			priority: f.modal,
			trapFocus: P,
			portalContainer: G,
			closeOnOverlayClick: M,
			closeOnEscape: N,
			alert: J,
			children: (z || le) && /* @__PURE__ */ $(ay, {
				ref: ce,
				container: oe,
				keepMounted: !0,
				"data-pc-ui": "",
				"aria-hidden": !z,
				inert: au(!z),
				className: X("inset-0 z-[2000] flex items-center justify-center", "[--pc-dialog-viewport-inset:var(--pc-resolved-space-inset-spacious,1rem)] p-[var(--pc-dialog-viewport-inset)]", G ? "absolute" : "fixed", c === "workspace" && "[container-type:size] [container-name:pc-dialog]", x),
				children: [/* @__PURE__ */ Q(hv, {
					forceRender: !0,
					"data-pc-motion": L === "standard" ? "none" : void 0,
					"data-slot": R ? "alert-dialog-overlay" : "dialog-overlay",
					className: "absolute inset-0 bg-[var(--pc-color-backdrop)] pc-dialog-backdrop-motion"
				}), /* @__PURE__ */ $(fe, {
					ref: H,
					"data-pc-motion": L === "standard" ? "none" : void 0,
					finalFocus: F,
					initialFocus: () => r(ne) ? ee?.current ?? (!R || H.current) : !1,
					"data-pc-ui": "",
					"data-slot": R ? "alert-dialog-content" : "dialog-content",
					"data-size": R ? "default" : void 0,
					"data-theme": ms(y),
					role: R?.role ?? "dialog",
					"aria-busy": R?.busy || void 0,
					tabIndex: -1,
					"aria-labelledby": l ? V : void 0,
					"aria-describedby": [R?.descriptionId ?? (u ? re : void 0)].filter(Boolean).join(" ") || void 0,
					className: X("pc-dialog-content relative z-10 flex min-h-0 min-w-0 w-full max-h-[calc(100dvh_-_2*var(--pc-dialog-viewport-inset))] flex-col gap-[var(--pc-resolved-space-stack-gap-spacious,1.25rem)] overflow-hidden rounded-[var(--pc-radius-modal,var(--pc-radius-3xl))] p-[var(--_pc-dialog-padding)] text-sm shadow-xl ring-1 ring-[var(--pc-color-modal-border,color-mix(in_srgb,var(--pc-resolved-theme-foreground)_5%,transparent))] dark:ring-[var(--pc-color-modal-border,color-mix(in_srgb,var(--pc-resolved-theme-foreground)_10%,transparent))] outline-none pc-dialog-motion", "[--_pc-dialog-padding:var(--_pc-overlay-content-inset,var(--pc-resolved-space-inset-spacious,1rem))]", "bg-[var(--pc-color-modal-background,var(--pc-resolved-theme-surface))] text-[var(--pc-color-modal-foreground,var(--pc-resolved-theme-foreground))]", "[--pc-resolved-autofill-backing:var(--pc-color-modal-background,var(--pc-resolved-theme-surface))]", sb[v], c === "workspace" && [
						"min-h-[min(22rem,100cqh)]",
						"[@container_pc-dialog_(max-height:30rem)]:gap-[var(--pc-resolved-space-stack-gap,0.75rem)]",
						"[@container_pc-dialog_(max-height:30rem)]:[--_pc-dialog-padding:var(--pc-resolved-space-inset,0.75rem)]"
					], G && "max-h-full", b && (G ? "h-full" : "h-[calc(100dvh_-_2*var(--pc-dialog-viewport-inset))]"), L === "standard" && "transition-none", fc("modal"), S),
					children: [
						j && t && /* @__PURE__ */ Q("div", {
							"data-pc-heading": l ? "dialog" : void 0,
							"data-pc-ui": "",
							className: X("absolute end-(--_pc-dialog-padding) z-10", l ? "top-[calc(var(--_pc-dialog-padding)+0.5lh)] -translate-y-1/2" : "top-(--_pc-dialog-padding)", k),
							children: /* @__PURE__ */ Q(ma, {
								variant: "neutral",
								appearance: "ghost",
								size: "sm",
								showTooltip: !1,
								iconOnly: !0,
								label: A,
								"aria-label": A,
								onClick: te,
								disabled: R?.busy,
								"data-slot": "dialog-close",
								leadingIcon: /* @__PURE__ */ Q(d, {})
							})
						}),
						(l || u) && /* @__PURE__ */ $("header", {
							"data-pc-ui": "",
							"data-slot": R ? "alert-dialog-header" : "dialog-header",
							className: X("flex shrink-0 flex-col", R ? "gap-[var(--pc-resolved-space-stack-gap-compact,0.5rem)] text-start" : "gap-1.5", j && "pe-8", C),
							children: [l && /* @__PURE__ */ Q(pe, {
								id: V,
								"data-slot": R ? "alert-dialog-title" : "dialog-title",
								"data-pc-heading": "dialog",
								className: X("[overflow-wrap:anywhere]", D),
								children: l
							}), u && /* @__PURE__ */ Q(me, {
								render: /* @__PURE__ */ Q("div", { "data-pc-ui": "" }),
								id: R?.descriptionId ?? re,
								"data-slot": R ? "alert-dialog-description" : "dialog-description",
								"data-pc-heading": "description",
								className: X("text-[var(--pc-color-modal-muted-foreground,var(--pc-color-foreground-muted))]", O),
								children: u
							})]
						}),
						m && /* @__PURE__ */ Q(u1, {
							options: m.options,
							value: m.value,
							onChange: m.onChange,
							ariaLabel: m.ariaLabel,
							disabled: m.disabled
						}),
						g && /* @__PURE__ */ Q("div", {
							"data-pc-ui": "",
							"data-slot": "sticky-content",
							className: X("shrink-0", T),
							children: g
						}),
						(h || m || p) && /* @__PURE__ */ Q(de, {
							"data-pc-ui": c === "workspace" ? "" : void 0,
							className: X("flex min-h-0 shrink flex-1 flex-col overflow-hidden", c === "workspace" && ["[--_pc-workspace-title-inset:var(--_pc-dialog-padding)]", "-mx-[var(--_pc-workspace-title-inset)]"], c === "scroll" && "-m-1 [&>[data-pc-scroll-area-viewport]]:m-0"),
							style: U ? { flexBasis: U } : void 0,
							children: /* @__PURE__ */ $("div", {
								"data-pc-ui": "",
								ref: (e) => {
									ie.current = e, e && m && !m.panels && W((t) => Math.max(t, e.scrollHeight));
								},
								style: U ? { flexBasis: U } : void 0,
								"data-slot": "dialog-body",
								className: X("-m-1 min-h-0 min-w-0 overflow-y-auto scroll-fade-y overscroll-contain p-1", b && "flex-1", c === "workspace" && [
									"m-0 flex flex-1 flex-col overflow-hidden p-0",
									"[--pc-color-workspace-main-background:transparent]",
									"[--pc-color-panel-background:transparent]"
								], w),
								children: [p && /* @__PURE__ */ $("div", {
									"data-pc-ui": "",
									role: p.variant === "danger" ? "alert" : "status",
									"data-theme": ms(p.variant),
									className: "mb-4 text-sm data-[theme=danger]:flex data-[theme=danger]:items-start data-[theme=danger]:gap-2 data-[theme=danger]:rounded-[var(--pc-radius-2xl)] data-[theme=danger]:px-3 data-[theme=danger]:py-2 data-[theme=danger]:[background:var(--pc-resolved-theme-surface)] data-[theme=danger]:text-[var(--pc-resolved-theme-foreground)]",
									children: [p.variant === "danger" && /* @__PURE__ */ Q(pc, {
										"aria-hidden": "true",
										className: "mt-0.5 size-4 shrink-0"
									}), p.message]
								}), m?.panels ? /* @__PURE__ */ Q("div", {
									"data-pc-ui": "",
									"data-slot": "modal-tab-panels",
									className: "grid min-w-0 grid-cols-1 items-start",
									children: m.options.map((e) => {
										let t = m.panels?.[e.value];
										if (t === void 0) return null;
										let n = e.value === m.value;
										return /* @__PURE__ */ Q(fv, {
											visible: n,
											keepLayout: !0,
											role: "tabpanel",
											"data-active": String(n),
											className: X("col-start-1 row-start-1 min-w-0", !n && "invisible pointer-events-none"),
											children: t
										}, e.value);
									})
								}) : h]
							})
						}),
						_ && /* @__PURE__ */ Q("footer", {
							"data-pc-ui": "",
							"data-slot": R ? "alert-dialog-footer" : "dialog-footer",
							className: X(uv, E),
							children: _
						})
					]
				})]
			})
		}), /* @__PURE__ */ Q(lb, {
			isOpen: B.confirmationOpen,
			onKeepEditing: B.keepEditing,
			onDiscard: B.discard,
			portalContainer: G,
			ownerLayer: se,
			copy: s
		})]
	});
}
function lb({ isOpen: e, onKeepEditing: t, onDiscard: n, portalContainer: r, ownerLayer: i, copy: a }) {
	let o = sl(), [s, c] = dl(e);
	return e && !s && c(!0), s ? /* @__PURE__ */ Q(ab, {
		descriptionId: o,
		busy: !1,
		ownerLayer: i,
		children: /* @__PURE__ */ Q(cb, {
			isOpen: e,
			onOpenChangeComplete: (e) => {
				e || c(!1);
			},
			title: a?.title ?? "Discard unsaved changes?",
			description: a?.description ?? "Your changes in this dialog have not been saved.",
			onClose: t,
			portalContainer: r,
			showCloseButton: !1,
			size: "sm",
			footer: /* @__PURE__ */ $(ml, { children: [/* @__PURE__ */ Q(ma, {
				label: a?.keepEditingLabel ?? "Keep editing",
				variant: "neutral",
				appearance: "outline",
				onClick: t
			}), /* @__PURE__ */ Q(ma, {
				label: a?.discardLabel ?? "Discard changes",
				variant: "danger",
				onClick: n
			})] })
		})
	}) : null;
}
// ../ui-foundation/src/lib/drawerRecipes.ts
var ub = "group/drawer-popup pointer-events-auto absolute z-50 m-(--drawer-inset,0px) flex h-(--drawer-content-height) max-h-(--drawer-content-max-height,none) min-h-0 w-(--drawer-content-width,auto) flex-col outline-none select-none [interpolate-size:allow-keywords] data-nested-drawer-open:overflow-hidden data-nested-drawer-open:brightness-95 after:pointer-events-none after:absolute after:bg-(--drawer-bleed-background,var(--pc-resolved-theme-surface)) data-[swipe-axis=x]:after:inset-y-0 data-[swipe-axis=x]:after:w-(--bleed) data-[swipe-axis=y]:after:inset-x-0 data-[swipe-axis=y]:after:h-(--bleed) data-[swipe-direction=down]:after:top-full data-[swipe-direction=left]:after:right-full data-[swipe-direction=right]:after:left-full data-[swipe-direction=up]:after:bottom-full [--drawer-content-height:var(--drawer-height,auto)] data-[swipe-axis=y]:[--drawer-content-max-height:calc(100%-1rem)] [--bleed:3rem] [--peek:1rem] [--stack-height:var(--drawer-frontmost-height,var(--drawer-height,0px))] [--stack-peek-offset:max(0px,calc((var(--nested-drawers)-var(--stack-progress))*var(--peek)))] [--stack-progress:clamp(0,var(--drawer-swipe-progress),1)] [--stack-scale-base:max(0,calc(1-(var(--nested-drawers)*var(--stack-step))))] [--stack-scale:clamp(0,calc(var(--stack-scale-base)+(var(--stack-step)*var(--stack-progress))),1)] [--stack-shrink:calc(1-var(--stack-scale))] [--stack-step:0.05] data-[swipe-axis=y]:inset-x-0 data-[swipe-axis=y]:data-nested-drawer-open:h-(--stack-height) data-[swipe-axis=x]:inset-y-0 data-[swipe-axis=x]:flex-row data-[swipe-direction=down]:bottom-0 data-[swipe-direction=down]:origin-bottom data-[swipe-direction=down]:[--closed-transform:translate3d(0,calc(100%+var(--drawer-inset,0px)+2px),0)] data-[swipe-direction=down]:[--translate-y:calc(var(--drawer-snap-point-offset,0px)+var(--drawer-swipe-movement-y)-var(--stack-peek-offset)-(var(--stack-shrink)*var(--stack-height)))] data-[swipe-direction=up]:top-0 data-[swipe-direction=up]:origin-top data-[swipe-direction=up]:[--closed-transform:translate3d(0,calc(-100%-var(--drawer-inset,0px)-2px),0)] data-[swipe-direction=up]:[--translate-y:calc(var(--drawer-snap-point-offset,0px)+var(--drawer-swipe-movement-y)+var(--stack-peek-offset)+(var(--stack-shrink)*var(--stack-height)))] data-[swipe-direction=left]:left-0 data-[swipe-direction=left]:origin-left data-[swipe-direction=left]:[--closed-transform:translate3d(calc(-100%-var(--drawer-inset,0px)-2px),0,0)] data-[swipe-direction=left]:[--translate-x:calc(var(--drawer-swipe-movement-x)+var(--stack-peek-offset)+(var(--stack-shrink)*100%))] data-[swipe-direction=right]:right-0 data-[swipe-direction=right]:origin-right data-[swipe-direction=right]:[--closed-transform:translate3d(calc(100%+var(--drawer-inset,0px)+2px),0,0)] data-[swipe-direction=right]:[--translate-x:calc(var(--drawer-swipe-movement-x)-var(--stack-peek-offset)-(var(--stack-shrink)*100%))] pc-drawer-popup bg-[var(--pc-color-drawer-background,var(--pc-resolved-theme-surface))] text-[var(--pc-color-drawer-foreground,var(--pc-resolved-theme-foreground))] [--pc-resolved-autofill-backing:var(--pc-color-drawer-background,var(--pc-resolved-theme-surface))] rounded-[var(--pc-radius-drawer,var(--pc-radius-3xl))] border border-[var(--pc-color-border)] text-sm shadow-xl [--drawer-bleed-background:transparent] [--drawer-inset:0.5rem] [--drawer-stacked-shadow:0_-20px_25px_-5px_rgb(0_0_0/0.1),0_-8px_10px_-6px_rgb(0_0_0/0.1)] data-[swipe-direction=down]:data-nested-drawer-open:shadow-(--drawer-stacked-shadow) motion-reduce:transition-none", db = "absolute inset-0 bg-[var(--pc-color-backdrop)] data-ending-style:opacity-0 data-starting-style:opacity-0 motion-reduce:transition-none", fb = "flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden overscroll-contain rounded-[inherit] transition-opacity duration-[var(--pc-motion-duration-content,160ms)] motion-reduce:transition-none select-text group-data-nested-drawer-open/drawer-popup:opacity-0 group-data-nested-drawer-swiping/drawer-popup:opacity-100 group-data-swiping/drawer-popup:select-none motion-reduce:transition-none", pb = "preload-always", mb = "inset-0 z-[1050] flex h-full w-full overflow-clip", hb = "shrink-0 bg-inherit p-(--_pc-overlay-content-inset)", gb = "border-b border-[var(--pc-color-border)]", _b = "text-[var(--pc-color-drawer-foreground,var(--pc-resolved-theme-foreground))] break-words", e8 = "text-[var(--pc-color-drawer-muted-foreground,var(--pc-color-foreground-muted))] break-words", t8 = "min-h-0 w-full min-w-0 flex-1 overflow-y-auto scroll-fade-y overflow-x-hidden [scrollbar-width:thin] [scrollbar-color:var(--pc-color-depth-3,var(--pc-palette-divider))_transparent] [&::-webkit-scrollbar]:w-[6px] [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-[var(--pc-color-depth-3,var(--pc-palette-divider))] [&::-webkit-scrollbar-thumb]:rounded-[var(--pc-radius-full)]", n8 = X("px-[var(--pc-resolved-space-inset-spacious,1rem)] py-[var(--pc-resolved-space-inset-spacious,1rem)] bg-[color:color-mix(in oklab,var(--pc-resolved-theme-surface) 90%, rgba(0,0,0,0))]", "bg-inherit p-(--_pc-overlay-content-inset)"), r8 = X("px-[var(--pc-resolved-space-inset-spacious,1rem)] py-[var(--pc-resolved-space-inset,0.75rem)] bg-[color:color-mix(in oklab,var(--pc-resolved-theme-surface) 96%, rgba(0,0,0,0))]", "bg-inherit px-(--_pc-overlay-content-inset)"), i8 = {
	bottom: {
		xs: "w-[calc(100%-1rem)] max-h-[min(56vh,24rem,calc(100%-1rem))] min-h-[min(24vh,100%)]",
		sm: "w-[calc(100%-1rem)] max-h-[min(68vh,30rem,calc(100%-1rem))] min-h-[min(28vh,100%)]",
		md: "w-[calc(100%-1rem)] max-h-[min(80vh,36rem,calc(100%-1rem))] min-h-[min(32vh,100%)]",
		lg: "w-[calc(100%-1rem)] max-h-[min(88vh,44rem,calc(100%-1rem))] min-h-[min(36vh,100%)]",
		xl: "w-[calc(100%-1rem)] max-h-[min(92vh,52rem,calc(100%-1rem))] min-h-[min(40vh,100%)]",
		full: "w-[calc(100%-1rem)] h-[calc(100%-1rem)] max-h-[calc(100%-1rem)]"
	},
	top: {
		xs: "w-[calc(100%-1rem)] max-h-[min(56vh,24rem,calc(100%-1rem))] min-h-[min(24vh,100%)]",
		sm: "w-[calc(100%-1rem)] max-h-[min(68vh,30rem,calc(100%-1rem))] min-h-[min(28vh,100%)]",
		md: "w-[calc(100%-1rem)] max-h-[min(80vh,36rem,calc(100%-1rem))] min-h-[min(32vh,100%)]",
		lg: "w-[calc(100%-1rem)] max-h-[min(88vh,44rem,calc(100%-1rem))] min-h-[min(36vh,100%)]",
		xl: "w-[calc(100%-1rem)] max-h-[min(92vh,52rem,calc(100%-1rem))] min-h-[min(40vh,100%)]",
		full: "w-[calc(100%-1rem)] h-[calc(100%-1rem)] max-h-[calc(100%-1rem)]"
	},
	right: {
		xs: "h-[calc(100%-1rem)] w-[min(90vw,20rem)] max-w-full min-w-0",
		sm: "h-[calc(100%-1rem)] w-[min(90vw,22rem)] max-w-full min-w-0",
		md: "h-[calc(100%-1rem)] w-[min(90vw,24rem)] max-w-full min-w-0",
		lg: "h-[calc(100%-1rem)] w-[min(96vw,40rem)] max-w-full min-w-0",
		xl: "h-[calc(100%-1rem)] w-[min(98vw,48rem)] max-w-full min-w-0",
		full: "h-[calc(100%-1rem)] w-full max-w-full"
	},
	left: {
		xs: "h-[calc(100%-1rem)] w-[min(90vw,20rem)] max-w-full min-w-0",
		sm: "h-[calc(100%-1rem)] w-[min(90vw,22rem)] max-w-full min-w-0",
		md: "h-[calc(100%-1rem)] w-[min(90vw,24rem)] max-w-full min-w-0",
		lg: "h-[calc(100%-1rem)] w-[min(96vw,40rem)] max-w-full min-w-0",
		xl: "h-[calc(100%-1rem)] w-[min(98vw,48rem)] max-w-full min-w-0",
		full: "h-[calc(100%-1rem)] w-full max-w-full"
	}
}, a8 = () => () => void 0, o8 = () => typeof document > "u" ? null : document.body, s8 = () => null, c8 = 0;
function l8({ isOpen: e, onClose: t, onOpenChangeComplete: i, onKeyDown: a, unsavedChanges: s = !1, discardConfirmation: c, side: l = "right", size: u, title: p, description: m, headerActions: h, variant: g, onBack: _, backButtonLabel: v = "Back", backButtonDisabled: y = !1, children: b, portalContainer: x, overlayClassName: S, contentClassName: C, bodyClassName: w, closeOnOverlayClick: T = !0, closeOnEscape: E = !0, trapFocus: D = !0, restoreFocus: O = !0, initialFocusRef: k, ariaLabel: A, ariaLabelledby: j, ariaDescribedby: M, contentRef: N, fullSize: P = !1, rootClassName: F, showCloseButton: ee = !0, showSwipeHandle: I = !1, closeButtonDisabled: L = !1, closeButtonClassName: R, closeButtonLabel: z, stickyContent: B, stickyContentClassName: te, contentFooter: ne, footer: V, showHeaderDivider: re = !1, keepMounted: H = !1, animationMode: ie = pb }) {
	let U = ib(), W = _t(e, U?.onOwnerInvalidated ?? t), ae = dv(W, s, t, U?.busy), G = ae.requestClose, [K, oe] = dl(W), [se, ce] = dl(W);
	W && !K && oe(!0), W && !se && ce(!0);
	let le = il((e) => {
		e || oe(!1), i?.(e);
	}, [i]), q = ul(null), ue = ul(null), de = ul(null), J = P ? "full" : u ?? "md";
	de.current === null && (de.current = `pc-drawer-${String(++c8)}`);
	let fe = de.current, pe = ll(() => ({ size: i8[l][J] }), [J, l]), me = ge(), he = ar(), _e = x ?? he, et = fl(a8, o8, s8);
	cl(() => {
		W && gt();
	}, [W]), o({
		containerRef: q,
		isOpen: W,
		instanceId: fe,
		priority: f.drawer,
		scope: _e
	}), n({
		closeOnEscape: E,
		containerRef: q,
		instanceId: fe,
		isOpen: W && !!_e,
		onClose: G,
		trapFocus: D && !!_e
	});
	let tt = il((e) => {
		q.current = e, N?.(e);
	}, [N]);
	cl(() => {
		let e = q.current;
		e?.toggleAttribute("inert", !W);
		let t = _e?.ownerDocument;
		if (!O || !t) {
			ue.current = null;
			return;
		}
		let n = t.activeElement;
		if (W) {
			!ue.current && n instanceof HTMLElement && n !== t.body && !e?.contains(n) && (ue.current = n);
			return;
		}
		let r = typeof O == "object" ? O.current : null, i = r?.isConnected ? r : ue.current;
		ue.current = null, i?.isConnected && (n === t.body || e?.contains(n)) && i.focus({ preventScroll: !0 });
	}, [
		W,
		_e,
		O
	]);
	let nt = il(() => {
		W && T && t && r(fe) && G?.();
	}, [
		W,
		T,
		t,
		G,
		fe
	]), rt = il((e) => {
		e.stopPropagation();
	}, []), it = ll(() => X(_e ? `absolute ${mb}` : `fixed ${mb}`, S), [S, _e]), at = X(ub, "pc-sheet-motion", ie === "standard" && "transition-none", pe.size, fc("drawer"), C, "max-w-[calc(100%-1rem)]"), ot = ll(() => z ?? A ?? "Close drawer", [A, z]), st = ms(g), ct = sl(), lt = sl(), ut = j || (p ? ct : void 0), dt = M || (m ? lt : void 0), ft = ut ? void 0 : A, pt = _e ?? me ?? et;
	if (!pt) return null;
	let mt = !!_, ht = !!(p || m || h || mt || ee && t), en = !!(I && l === "bottom" && G), tn = ht && /* @__PURE__ */ Q("header", {
		"data-pc-ui": "",
		className: X(hb, en && "pbs-[var(--pc-space-4,1rem)] pbe-[var(--_pc-drawer-swipe-header-after,var(--pc-space-4,1rem))]", re && gb),
		children: /* @__PURE__ */ $("div", {
			"data-pc-ui": "",
			className: X("flex justify-between", "gap-[var(--pc-resolved-space-inline-gap-spacious,0.75rem)]", p ? "items-start" : "items-center"),
			children: [/* @__PURE__ */ $("div", {
				"data-pc-ui": "",
				className: "min-w-0 flex-1 space-y-1.5",
				children: [p && /* @__PURE__ */ Q(p3, {
					id: ut,
					"data-slot": "drawer-title",
					"data-pc-heading": "pane",
					className: _b,
					children: p
				}), m && /* @__PURE__ */ Q(l2, {
					id: dt,
					"data-slot": "drawer-description",
					"data-pc-heading": "description",
					className: e8,
					children: m
				})]
			}), /* @__PURE__ */ $("div", {
				"data-pc-ui": "",
				"data-base-ui-swipe-ignore": en || void 0,
				"data-pc-heading": p ? "pane" : void 0,
				className: X("flex shrink-0 items-center", "gap-[var(--pc-resolved-space-inline-gap,0.5rem)]", p && "translate-y-[calc(0.5lh-50%)]"),
				children: [
					mt && _ && /* @__PURE__ */ Q(ma, {
						variant: "neutral",
						appearance: "ghost",
						size: "sm",
						label: v,
						onClick: _,
						disabled: y,
						iconOnly: !0,
						leadingIcon: /* @__PURE__ */ Q(mc, {})
					}),
					h,
					ee && t && /* @__PURE__ */ Q("span", {
						"data-pc-ui": "",
						className: X("flex shrink-0", R),
						children: /* @__PURE__ */ Q(ma, {
							variant: "neutral",
							appearance: "ghost",
							size: "sm",
							showTooltip: !1,
							"data-slot": "drawer-close",
							label: ot,
							onClick: G,
							disabled: L || U?.busy,
							iconOnly: !0,
							leadingIcon: /* @__PURE__ */ Q(d, {})
						})
					})
				]
			})]
		})
	}), nn = /* @__PURE__ */ Q(ov, {
		className: ne ? cv : "flex-1",
		viewportFill: !ne,
		observeContent: !!ne,
		children: /* @__PURE__ */ Q("div", {
			"data-pc-ui": "",
			className: X(t8, ne && "min-h-0 min-w-0 flex-[0_1_auto]", w),
			children: b
		})
	});
	return /* @__PURE__ */ $(ml, { children: [/* @__PURE__ */ Q(ob, {
		drawerSide: l,
		open: W,
		onOpenChangeComplete: le,
		onClose: G,
		instanceId: fe,
		priority: f.drawer,
		trapFocus: D,
		portalContainer: _e,
		closeOnOverlayClick: T,
		closeOnEscape: E,
		children: /* @__PURE__ */ $(d4, {
			container: pt,
			keepMounted: H && se,
			hidden: !W && !K,
			"data-pc-ui": "",
			onClick: rt,
			className: X(it, F, !W && !K && "hidden", W || K ? "pointer-events-auto" : "pointer-events-none"),
			role: "presentation",
			"aria-hidden": !W,
			children: [/* @__PURE__ */ Q(o2, {
				render: /* @__PURE__ */ Q("button", {
					"data-pc-ui": "",
					type: "button"
				}),
				forceRender: !0,
				"data-pc-ui": "",
				"data-pc-motion": ie === "standard" ? "none" : void 0,
				className: X(db, "pc-sheet-backdrop-motion", ie === "standard" && "transition-none"),
				"aria-label": ot,
				"data-slot": "drawer-backdrop",
				onPointerDown: (e) => {
					e.preventDefault();
				},
				tabIndex: -1,
				"aria-hidden": "true",
				onClick: (e) => {
					e.stopPropagation(), nt();
				}
			}), /* @__PURE__ */ Q(d6, {
				className: "pointer-events-none absolute inset-0 overflow-clip",
				children: /* @__PURE__ */ $(u4, {
					ref: tt,
					"data-pc-motion": ie === "standard" ? "none" : void 0,
					onClick: rt,
					onKeyDown: (e) => {
						W && r(fe) && a?.(e), e.defaultPrevented && e.preventBaseUIHandler();
					},
					initialFocus: () => r(fe) ? k?.current ?? (!U || q.current) : !1,
					finalFocus: O,
					"data-pc-ui": "",
					role: U?.role ?? "dialog",
					"aria-busy": U?.busy || void 0,
					"aria-labelledby": ut,
					"aria-describedby": [dt, U?.descriptionId].filter(Boolean).join(" ") || void 0,
					"aria-label": ft,
					tabIndex: -1,
					"data-theme": st,
					"data-side": l,
					"data-swipe-axis": l === "left" || l === "right" ? "x" : "y",
					className: X("pointer-events-auto", at),
					children: [en && /* @__PURE__ */ $("div", {
						"data-pc-ui": "",
						"data-slot": "drawer-masthead",
						"data-disabled": U?.busy || void 0,
						"data-base-ui-swipe-ignore": U?.busy || void 0,
						children: [/* @__PURE__ */ Q("div", {
							"aria-hidden": "true",
							"data-pc-ui": "",
							"data-slot": "drawer-swipe-handle",
							children: /* @__PURE__ */ Q("span", { "data-pc-ui": "" })
						}), tn]
					}), /* @__PURE__ */ $(c2, {
						"data-drawer-internals": "",
						className: X(fb),
						children: [
							!en && tn,
							B ? /* @__PURE__ */ Q("div", {
								"data-pc-ui": "",
								className: X("flex-shrink-0", r8, te),
								"data-slot": "sticky-content",
								children: B
							}) : null,
							ne ? /* @__PURE__ */ $("div", {
								"data-pc-ui": "",
								className: X(sv, "flex-1"),
								children: [nn, /* @__PURE__ */ Q("div", {
									"data-pc-ui": "",
									"data-slot": "drawer-content-footer",
									className: lv,
									children: ne
								})]
							}) : nn,
							V ? /* @__PURE__ */ Q("div", {
								"data-pc-ui": "",
								"data-slot": "drawer-footer",
								className: X(uv, n8),
								children: V
							}) : null
						]
					})]
				})
			})]
		})
	}), /* @__PURE__ */ Q(lb, {
		isOpen: ae.confirmationOpen,
		onKeepEditing: ae.keepEditing,
		onDiscard: ae.discard,
		portalContainer: _e,
		copy: c
	})] });
}
// ../cashier-ui/src/CashierPromptIcons.tsx
var u8 = (e) => function({ className: t }) {
	return /* @__PURE__ */ Q(e, {
		"data-pc-ui": "",
		size: 20,
		"aria-hidden": "true",
		focusable: "false",
		className: t
	});
}, d8 = u8(us), f8 = u8(tc), p8 = u8(mo), m8 = u8(ga), h8 = u8(an), g8 = u8(pa);
// ../cashier-ui/src/AwardCollectionView.tsx
function _8({ children: e, phase: t, appearance: n, variant: r, size: i, layout: a, alignment: o, preview: s, rootAttributes: c, embedded: l = !1, as: u = "div" }) {
	let d = sl(), f = {
		...c,
		"data-pc-awards": !0
	};
	if (t === "preview" && s) {
		let e = u, t = s.awards.map((e) => e.text), n = typeof Intl.ListFormat == "function" && typeof Intl.ListFormat.prototype.formatToParts == "function" ? new Intl.ListFormat(s.awards[0]?.localisation.locale, {
			style: "long",
			type: "conjunction"
		}).formatToParts(t).flatMap((e, t, n) => {
			if (e.type !== "element") return [];
			let r = t + 1 < n.length ? n[t + 1] : void 0;
			return [r?.type === "literal" ? r.value : void 0];
		}) : t.map((e, n) => n < t.length - 1 ? ", " : void 0);
		return /* @__PURE__ */ Q(e, {
			...f,
			children: /* @__PURE__ */ Q(lc, {
				colourContext: "secondary-tinted",
				size: "md",
				icon: /* @__PURE__ */ Q(m8, {}),
				title: /* @__PURE__ */ Q("span", {
					"data-pc-ui": "",
					id: d,
					children: s.label
				}),
				titleText: s.label,
				body: /* @__PURE__ */ Q("ul", {
					"data-pc-ui": "",
					"data-pc-purchase-awards": !0,
					role: "list",
					"aria-labelledby": d,
					children: s.awards.map((e, t) => /* @__PURE__ */ $("li", {
						"data-pc-ui": "",
						className: "inline",
						children: [/* @__PURE__ */ Q("bdi", {
							"data-pc-ui": "",
							"data-pc-award": e.id,
							"data-pc-award-source": "bonus",
							"data-pc-bonus-code": e.bonusCode,
							lang: e.localisation.locale,
							dir: e.localisation.direction,
							children: e.text
						}), n[t] && /* @__PURE__ */ Q("span", {
							"data-pc-ui": "",
							"aria-hidden": "true",
							children: n[t]
						})]
					}, e.key))
				})
			})
		});
	}
	let p = !l && t === "result" && n === void 0 && r === void 0 && i === void 0, m = o ?? (t === "result" ? "centre" : "start"), h = af({
		appearance: n,
		variant: r,
		size: i,
		layout: a ?? (t === "result" ? "stack" : "row"),
		alignment: m
	});
	return /* @__PURE__ */ Q(dc, {
		...f,
		as: u,
		style: p ? { borderRadius: "var(--pc-radius-bonus-summary,var(--pc-bonus-summary-radius,var(--pc-radius-payment-summary,var(--pc-radius-panel,var(--pc-radius-lg)))))" } : void 0,
		className: gn(c?.className, l && "rounded-none border-x-0", p && [
			"mx-auto w-[var(--pc-size-bonus-summary-width,var(--pc-bonus-summary-width,fit-content))] max-w-[var(--pc-size-bonus-summary-max-width,var(--pc-bonus-summary-max-width,100%))]",
			"rounded-[var(--pc-radius-bonus-summary,var(--pc-bonus-summary-radius,var(--pc-radius-payment-summary,var(--pc-radius-panel,var(--pc-radius-lg)))))]",
			"border-[length:var(--pc-size-bonus-summary-border-width,var(--pc-bonus-summary-border-width,1px))] border-[var(--pc-color-bonus-summary-border,var(--pc-bonus-summary-border-colour,var(--pc-resolved-theme-foreground)))]",
			"[background:var(--pc-color-bonus-summary-background,var(--pc-bonus-summary-surface-colour,var(--pc-resolved-theme-surface)))]",
			"px-[var(--pc-space-bonus-summary-padding-x,var(--pc-bonus-summary-padding-x,1rem))] py-[var(--pc-space-bonus-summary-padding-y,var(--pc-bonus-summary-padding-y,0.625rem))]",
			"text-[length:var(--pc-font-size-bonus-summary-mobile,var(--pc-bonus-summary-mobile-font-size,1rem))] @sm:text-[length:var(--pc-font-size-bonus-summary,var(--pc-bonus-summary-font-size,1.125rem))] text-[var(--pc-color-bonus-summary-foreground,var(--pc-bonus-summary-colour,var(--pc-resolved-theme-foreground)))]"
		], m === "centre" && "text-center", m === "start" && "text-start", m === "end" && "text-end"),
		dataTheme: p ? "secondary-tinted" : void 0,
		variant: h.variant,
		inheritTheme: l && r === void 0,
		size: h.size,
		appearance: h.appearance,
		chrome: !p && h.chrome && (!l || n !== void 0),
		spacing: p || l ? "flush" : "default",
		children: /* @__PURE__ */ Q(uc, { children: /* @__PURE__ */ Q(of, {
			layout: h.layout,
			alignment: h.alignment,
			attributes: { "data-pc-purchase-awards": !0 },
			children: e
		}) })
	});
}
// ../cashier-ui/src/cashierSpacing.ts
var ex = "px-[var(--pc-resolved-space-inset-compact,0.5rem)] @sm:px-[var(--pc-resolved-space-inset,1rem)]", tx = "px-[var(--pc-resolved-space-inset,1rem)]", nx = {
	prompt: "px-[var(--pc-internal-amount-panel-inset)] [--pc-internal-amount-panel-inset:var(--pc-space-panel-padding,var(--pc-resolved-space-inset,1rem))]",
	legacy: "px-[var(--pc-internal-amount-panel-inset)] [--pc-internal-amount-panel-inset:var(--pc-space-panel-padding,var(--pc-resolved-space-inset-spacious,1.5rem))]"
}, rx = "pbe-[var(--pc-resolved-space-inset-spacious,1.5rem)]", ix = "gap-[var(--pc-resolved-space-stack-gap,1rem)]", ax = "gap-[var(--pc-resolved-space-inline-gap-spacious,1rem)]", ox = {
	paddingBlockStart: "var(--pc-space-payment-section-heading-before, var(--pc-resolved-space-inset-compact, 0.5rem))",
	paddingBlockEnd: "var(--pc-space-payment-section-heading-after, var(--pc-resolved-space-inset-compact, 0.5rem))",
	paddingInlineStart: "var(--pc-space-payment-section-heading-inset, var(--pc-resolved-space-inset-compact, 0.5rem))",
	paddingInlineEnd: "var(--pc-resolved-space-inset, 1rem)"
}, sx = "var(--pc-space-payment-section-gap, var(--pc-resolved-space-stack-gap-spacious, 1.5rem))", cx = "@container min-w-0 w-full text-center text-[var(--pc-resolved-theme-foreground)] group-data-[stuck=true]:py-[var(--pc-resolved-space-inset-compact,0.5rem)]", lx = "[--pc-internal-cashier-header-main-size:clamp(1.125rem,calc(1rem+1.15cqi),1.625rem)] [--pc-resolved-heading-main-size:var(--pc-internal-cashier-header-main-size)] group-data-[stuck=true]:[--pc-resolved-heading-main-size:calc(var(--pc-internal-cashier-header-main-size)-0.125rem)]", ux = "flex items-center gap-[var(--pc-resolved-space-inline-gap,1rem)]", dx = "min-w-0 [overflow-wrap:anywhere]", fx = "mbe-[var(--pc-resolved-space-stack-gap-compact,0.5rem)] min-w-0 [overflow-wrap:anywhere]", px = "flex flex-col gap-1", mx = "flex items-center justify-center", hx = {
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
}, gx = {
	default: { container: "py-[calc((var(--pc-resolved-space-inset-compact,0.5rem)+var(--pc-resolved-space-inset,1rem))/2)] @xl:py-[var(--pc-resolved-space-inset,1rem)]" },
	details: {
		container: X("text-left py-[var(--pc-resolved-space-inset-compact,0.5rem)] group-data-[stuck=true]:py-[calc(var(--pc-resolved-space-inset-compact,0.5rem)/2)]", ex),
		layout: "flex-row flex-wrap items-center w-full group-data-[stuck=true]:items-center",
		titleWrapper: "items-start min-w-0 w-full gap-0 group-data-[stuck=true]:flex-row group-data-[stuck=true]:items-center group-data-[stuck=true]:gap-1 group-data-[stuck=true]:flex-wrap",
		title: "w-full group-data-[stuck=true]:w-auto group-data-[stuck=true]:flex-1 group-data-[stuck=true]:min-w-[10ch]",
		leading: "flex-shrink-0",
		titleMeta: "group-data-[stuck=true]:shrink-0 group-data-[stuck=true]:max-w-full"
	}
}, _x = {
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
function e5({ title: e, titleAs: t = "h2", titleTypography: n = "main", subtitle: r, renderTitleBlock: i = (e) => e, subtitleAs: a, leading: o, trailing: s, titleMeta: c, variant: l = "default", layout: u = "stacked", stuckLayout: d, className: f, layoutClassName: p, titleWrapperClassName: m, titleClassName: h, subtitleClassName: g, leadingClassName: _, trailingClassName: v, titleMetaClassName: y }) {
	let b = !!(e || r || c);
	if (!(o || s || b)) return null;
	let x = hx[u], S = d ? _x[d] : null, C = gx[l], w = a ? a === "p" : typeof r == "string" || typeof r == "number", T = X("pc-geometry", cx, x.container, C.container, S?.container, f), E = X(ux, x.layout, C.layout, S?.layout, p), D = X(px, x.titleWrapper, C.titleWrapper, S?.titleWrapper, m), O = X(dx, C.title, h), k = X(mx, C.leading, _), A = X("min-w-0 max-w-full", C.trailing, v), j = X(fx, C.subtitle, g), M = X(C.titleMeta, y), N = b ? /* @__PURE__ */ $("div", {
		"data-pc-ui": "",
		className: D,
		children: [
			e && (n === "section" ? /* @__PURE__ */ Q(cc, {
				as: t,
				"data-pc-ui": "",
				"data-pc-heading-source": "cashier-header",
				className: O,
				children: e
			}) : /* @__PURE__ */ Q(t, {
				"data-pc-ui": "",
				"data-pc-heading": "main",
				"data-pc-heading-source": "cashier-header",
				className: X(lx, O),
				children: e
			})),
			c ? M ? /* @__PURE__ */ Q("div", {
				"data-pc-ui": "",
				className: M,
				children: c
			}) : c : null,
			r ? Q(w ? "p" : "div", {
				"data-pc-ui": "",
				"data-pc-heading": "description",
				"data-pc-heading-source": "cashier-subtitle",
				className: j,
				children: r
			}) : null
		]
	}) : null;
	return /* @__PURE__ */ Q("div", {
		"data-pc-ui": "",
		className: T,
		children: /* @__PURE__ */ $("div", {
			"data-pc-ui": "",
			className: E,
			children: [
				o && /* @__PURE__ */ Q("div", {
					"data-pc-ui": "",
					className: k,
					children: o
				}),
				i(N),
				s && /* @__PURE__ */ Q("div", {
					"data-pc-ui": "",
					className: A,
					children: s
				})
			]
		})
	});
}
// ../ui-foundation/src/lib/recipeVariants.ts
function t5(e, t) {
	return (n = {}) => X(e, Object.keys(t.variants).map((e) => {
		let r = n[e] ?? t.defaultVariants?.[e];
		return r == null ? void 0 : t.variants[e][String(r)];
	}), n.className);
}
// ../ui/src/lib/CashierLivePreview.tsx
var n5 = rl(() => import("./CashierLivePreviewRenderer-D3xCpjOx.js"));
function r5(e) {
	return /* @__PURE__ */ Q(gc, {
		fallback: /* @__PURE__ */ Q("div", {
			"data-pc-ui": "",
			role: "status",
			"aria-busy": "true",
			"data-slot": "cashier-preview-loading",
			className: "min-h-24 rounded-[var(--pc-radius-lg)] bg-[var(--pc-resolved-theme-surface)] p-4 text-sm text-[var(--pc-color-foreground-muted)]",
			children: "Preparing interactive preview…"
		}),
		children: /* @__PURE__ */ Q(n5, {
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
var i5 = 44, a5 = "0 0 44 44", o5 = 4, s5 = "var(--pc-color-circular-progress-track,var(--pc-color-progress-track,var(--pc-color-depth-2,var(--pc-resolved-theme-supporting-background))))", c5 = "var(--pc-color-circular-progress-indicator,var(--pc-color-progress-fill,var(--pc-color-primary,var(--pc-resolved-theme-action-background))))", l5 = (e, t, n) => Math.min(Math.max(e, t), n);
function u5({ value: e, max: t = 100, strokeWidth: n = o5, className: r, contentClassName: i, trackColor: a = s5, indicatorColor: o = c5, ariaLabel: s, children: c }) {
	let l = Number.isFinite(t) && t > 0 ? t : 100, u = Number.isFinite(e) ? l5(e, 0, l) : 0, d = Number.isFinite(n) ? l5(n, 1.5, 10) : o5, f = (i5 - d) / 2, p = 2 * Math.PI * f, m = p * (1 - u / l);
	return /* @__PURE__ */ $("div", {
		"data-pc-ui": "",
		"data-slot": "circular-progress",
		role: s ? "progressbar" : void 0,
		"aria-label": s,
		"aria-hidden": s ? void 0 : "true",
		"aria-valuemin": s ? 0 : void 0,
		"aria-valuemax": s ? l : void 0,
		"aria-valuenow": s ? Math.round(u) : void 0,
		className: gn(fc("circularProgress"), "relative block h-full w-full", r),
		children: [/* @__PURE__ */ $("svg", {
			"data-pc-ui": "",
			viewBox: a5,
			className: "block h-full w-full -rotate-90 overflow-visible",
			children: [/* @__PURE__ */ Q("circle", {
				"data-pc-ui": "",
				cx: i5 / 2,
				cy: i5 / 2,
				r: f,
				fill: "none",
				style: { stroke: a },
				strokeWidth: d
			}), /* @__PURE__ */ Q("circle", {
				"data-pc-ui": "",
				cx: i5 / 2,
				cy: i5 / 2,
				r: f,
				fill: "none",
				style: { stroke: o },
				strokeWidth: d,
				strokeLinecap: "round",
				strokeDasharray: p,
				strokeDashoffset: m,
				className: gn("transition-[stroke-dashoffset] duration-[var(--pc-motion-duration-content,160ms)]", "motion-reduce:transition-none", "ease-[var(--pc-motion-ease-reveal)]", "will-change-[stroke-dashoffset]")
			})]
		}), c && /* @__PURE__ */ Q("div", {
			"data-pc-ui": "",
			"data-slot": "circular-progress-content",
			className: gn("absolute inset-[18%] flex items-center justify-center", i),
			children: c
		})]
	});
}
export { ru as $, _g as A, cf as B, c3 as C, sv as D, lv as E, _h as F, ud as G, nf as H, ph as I, fu as J, rd as K, fh as L, dg as M, ug as N, ov as O, ag as P, au as Q, uh as R, ab as S, cv as T, tf as U, sf as V, rf as W, du as X, pu as Y, ou as Z, m8 as _, ax as a, l8 as b, tx as c, ox as d, tu as et, sx as f, p8 as g, f8 as h, e5 as i, nu as it, mg as j, u1 as k, ex as l, d8 as m, r5 as n, iu as nt, nx as o, _8 as p, nd as q, t5 as r, _l as rt, rx as s, u5 as t, eu as tt, ix as u, h8 as v, e3 as w, cb as x, g8 as y, mm as z };
