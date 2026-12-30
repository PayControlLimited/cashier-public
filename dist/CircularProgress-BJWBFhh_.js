/* CASHIER_CORE_CRYPTO_SELECT=0 */
import { $ as e, A as t, B as n, Cn as r, D as i, E as a, En as o, F as s, G as c, H as l, I as u, K as d, L as f, M as p, N as m, O as h, P as g, Q as _, R as v, Sn as y, T as b, Tn as x, U as S, V as C, W as w, X as T, Y as E, Z as D, _ as O, _n as k, a as A, b as j, et as M, f as N, gn as P, i as F, j as I, k as L, m as R, n as z, nt as B, o as V, ot as H, p as U, q as ee, rt as W, s as te, t as ne, tt as G, u as K, v as re, vn as q, w as J, wn as ie, x as ae, xn as oe, y as se, yn as ce, z as le } from "./scrollable-DjWVZ4ir.js";
import { $ as ue, $n as de, $t as fe, Ai as Y, At as pe, B as me, Bi as he, Bt as ge, Ci as _e, Cr as et, Ct as tt, Di as nt, Dr as rt, Dt as it, E as at, Ei as ot, Er as st, Et as ct, Fi as lt, Fn as ut, Fr as dt, Ft as ft, G as pt, Gn as mt, Gr as ht, H as gt, Hn as _t, Ht as en, I as tn, Ii as nn, Ir as rn, J as an, K as on, Kr as sn, Lr as cn, Mi as ln, Mn as un, Mr as dn, Mt as fn, Ni as pn, Nr as mn, On as hn, Or as gn, Ot as _n, Pi as er, Pr as tr, Pt as nr, Q as rr, Qn as ir, Qt as ar, R as or, Ri as sr, Rr as X, Si as cr, Sr as lr, St as ur, Tr as dr, Tt as fr, U as pr, Un as mr, Ur as hr, Ut as gr, V as _r, Vi as ei, W as ti, Wn as ni, Wr as ri, Wt as ii, X as ai, Xt as oi, Y as si, Yt as ci, Z as li, Zr as ui, _ as di, a as fi, an as pi, ar as mi, at as hi, bi as gi, br as _i, bt as ea, ct as ta, dt as na, er as ra, et as ia, fi as aa, fn as oa, ft as sa, gr as ca, gt as la, hi as ua, hn as da, hr as fa, i as pa, in as ma, it as ha, ji as ga, jn as _a, jr as eo, ki as to, kr as no, li as ro, ln as io, lt as ao, mt as oo, nn as so, nt as co, o as lo, on as uo, or as fo, ot as po, pr as mo, pt as ho, q as go, qr as _o, qt as es, rn as ts, rt as ns, s as rs, si as is, sn as as, sr as os, st as ss, tt as cs, un as ls, ut as us, v as ds, vi as fs, vn as ps, vr as ms, w as hs, wi as gs, wn as _s, wr as ec, wt as tc, x as nc, yn as rc, z as ic, zi as ac, zr as oc } from "./useCopyToClipboard-DPzertaA.js";
import { C as sc, S as cc, i as lc, m as uc, p as dc } from "./previewScope-CcxctrpR.js";
import { a as fc } from "./uiTheme-BvYnAb1f.js";
import { t as pc } from "./AlertCircleIcon-csjkvMcz.js";
import { t as mc } from "./ChevronLeftIcon-D4k7UNAB.js";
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
// ../../node_modules/@base-ui/react/direction-provider/DirectionProvider.mjs
var ou = function(e) {
	let { direction: t = "ltr" } = e, n = Z.useMemo(() => ({ direction: t }), [t]);
	return /*#__PURE__*/ Q(gt.Provider, {
		value: n,
		children: e.children
	});
};
process.env.NODE_ENV !== "production" && (ou.displayName = "DirectionProvider");
// ../../node_modules/@base-ui/react/scroll-area/root/ScrollAreaRootContext.mjs
var su = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (su.displayName = "ScrollAreaRootContext");
function cu() {
	let e = Z.useContext(su);
	if (e === void 0) throw Error(process.env.NODE_ENV === "production" ? he(53) : "Base UI: ScrollAreaRootContext is missing. ScrollArea parts must be placed within <ScrollArea.Root>.");
	return e;
}
// ../../node_modules/@base-ui/react/scroll-area/utils/getOffset.mjs
function lu(e, t, n) {
	if (!e) return 0;
	let r = getComputedStyle(e), i = `${t}${n === "x" ? "Inline" : "Block"}`, a = parseFloat(r[`${i}Start`]);
	return n === "x" && t === "margin" ? a * 2 : a + parseFloat(r[`${i}End`]);
}
// ../../node_modules/@base-ui/react/scroll-area/root/stateAttributes.mjs
var uu = (e) => (t) => t ? { [e]: "" } : null, du = {
	hasOverflowX: uu("data-has-overflow-x"),
	hasOverflowY: uu("data-has-overflow-y"),
	overflowXStart: uu("data-overflow-x-start"),
	overflowXEnd: uu("data-overflow-x-end"),
	overflowYStart: uu("data-overflow-y-start"),
	overflowYEnd: uu("data-overflow-y-end"),
	cornerHidden: () => null
}, fu = "--scroll-area-corner-height", pu = "--scroll-area-corner-width", mu = "data-orientation", hu = {
	x: 0,
	y: 0
}, gu = {
	width: 0,
	height: 0
}, _u = {
	xStart: !1,
	xEnd: !1,
	yStart: !1,
	yEnd: !1
}, ed = {
	x: !0,
	y: !0,
	corner: !0
}, td = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: r, overflowEdgeThreshold: i, style: a, ...o } = e, { xStart: s, xEnd: c, yStart: l, yEnd: u } = nd(i), d = ti(), f = _i(), p = _i(), { nonce: m, disableStyleElements: h } = q(), [g, _] = Z.useState(!1), [v, y] = Z.useState(!1), [b, x] = Z.useState(!1), [S, C] = Z.useState(!1), [w, T] = Z.useState(!1), [E, D] = Z.useState(gu), [O, k] = Z.useState(gu), [A, j] = Z.useState(_u), [M, N] = Z.useState(ed), P = Z.useRef(null), F = Z.useRef(null), I = Z.useRef(null), L = Z.useRef(null), R = Z.useRef(null), z = Z.useRef(null), B = Z.useRef(null), V = Z.useRef(null), H = Z.useRef(0), U = Z.useRef(0), ee = Z.useRef(0), W = Z.useRef(0), te = Z.useRef("vertical"), ne = Z.useRef(hu), G = Z.useRef(null);
	function K(e) {
		let t = e ? x : y, n = e ? f : p;
		t(!0), n.start(500, () => {
			t(!1);
		});
	}
	let re = X((e) => {
		let t = e.x - ne.current.x, n = e.y - ne.current.y;
		ne.current = e, n !== 0 && K(!0), t !== 0 && K(!1);
	}), J = X(() => {
		let e = F.current;
		e && G.current === null && (G.current = e.style.scrollSnapType, e.style.scrollSnapType = "none");
	}), ie = X((e) => {
		if (e.button !== 0 || V.current !== null && (te.current === "vertical" ? R.current : z.current)?.hasPointerCapture(V.current)) return;
		V.current = e.pointerId, H.current = e.clientY, U.current = e.clientX, te.current = e.currentTarget.getAttribute(mu);
		let t = F.current;
		t && (ee.current = t.scrollTop, W.current = t.scrollLeft, J()), (te.current === "vertical" ? R.current : z.current)?.setPointerCapture(e.pointerId);
	}), ae = X((e) => {
		if (e.pointerId !== V.current) return;
		V.current = null, (te.current === "vertical" ? x : y)(!1), G.current !== null && (F.current && (F.current.style.scrollSnapType = G.current), G.current = null);
		let t = te.current === "vertical" ? R.current : z.current;
		t?.hasPointerCapture(e.pointerId) && t.releasePointerCapture(e.pointerId);
	}), oe = X((e) => {
		if (e.pointerId !== V.current) return;
		if (e.buttons % 2 == 0) {
			ae(e);
			return;
		}
		let t = F.current;
		if (!t) return;
		let n = te.current === "vertical", r = n ? R.current : z.current, i = n ? I.current : L.current;
		if (!r || !i) return;
		let a = n ? "y" : "x", o = lu(i, "padding", a), s = lu(r, "margin", a), c = n ? r.offsetHeight : r.offsetWidth, l = (n ? i.offsetHeight : i.offsetWidth) - c - o - s, u = n ? e.clientY - H.current : e.clientX - U.current, d = l <= 0 ? 0 : u / l, f = n ? t.scrollHeight : t.scrollWidth, p = n ? t.clientHeight : t.clientWidth, m = (n ? ee.current : W.current) + d * (f - p);
		n ? t.scrollTop = m : t.scrollLeft = m, e.preventDefault(), K(n);
	});
	function se(e) {
		C(e.pointerType === "touch");
	}
	function le(e) {
		if (se(e), e.pointerType !== "touch") {
			let t = fo(P.current, e.target);
			_(t);
		}
	}
	let ue = Z.useMemo(() => ({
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
	]), de = {
		role: "presentation",
		onPointerEnter: le,
		onPointerMove: le,
		onPointerDown: se,
		onPointerLeave() {
			_(!1);
		},
		style: {
			position: "relative",
			[fu]: `${E.height}px`,
			[pu]: `${E.width}px`
		}
	}, fe = ga("div", e, {
		state: ue,
		ref: [t, P],
		props: [de, o],
		stateAttributesMapping: du
	}), Y = Z.useMemo(() => ({
		handlePointerDown: ie,
		handlePointerMove: oe,
		handlePointerUp: ae,
		handleScroll: re,
		disableViewportSnap: J,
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
		scrollbarYRef: I,
		scrollbarXRef: L,
		thumbYRef: R,
		thumbXRef: z,
		rootId: d,
		hiddenState: M,
		setHiddenState: N,
		overflowEdges: A,
		setOverflowEdges: j,
		viewportState: ue,
		overflowEdgeThreshold: {
			xStart: s,
			xEnd: c,
			yStart: l,
			yEnd: u
		}
	}), [
		ie,
		oe,
		ae,
		re,
		J,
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
		ue,
		s,
		c,
		l,
		u
	]);
	return /*#__PURE__*/ $(su.Provider, {
		value: Y,
		children: [!h && ce.getElement(m), fe]
	});
});
process.env.NODE_ENV !== "production" && (td.displayName = "ScrollAreaRoot");
function nd(e) {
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
var rd = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (rd.displayName = "ScrollAreaViewportContext");
function id() {
	let e = Z.useContext(rd);
	if (e === void 0) throw Error(process.env.NODE_ENV === "production" ? he(55) : "Base UI: ScrollAreaViewportContext missing. ScrollAreaViewport parts must be placed within <ScrollArea.Viewport>.");
	return e;
}
// ../../node_modules/@base-ui/react/scroll-area/scrollbar/ScrollAreaScrollbarCssVars.mjs
var ad = "--scroll-area-thumb-height", od = "--scroll-area-thumb-width", sd = [
	"--scroll-area-overflow-x-start",
	"--scroll-area-overflow-x-end",
	"--scroll-area-overflow-y-start",
	"--scroll-area-overflow-y-end"
], cd = !1, ld = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, ...a } = e, { viewportRef: o, scrollbarYRef: s, scrollbarXRef: c, thumbYRef: l, thumbXRef: u, cornerRef: d, cornerSize: f, setCornerSize: p, setThumbSize: m, rootId: h, setHiddenState: g, hiddenState: _, setHasMeasuredScrollbar: v, handleScroll: y, touchModality: b, setHovering: x, setOverflowEdges: S, overflowEdgeThreshold: C, viewportState: w } = cu(), T = pr(), E = Z.useRef(!0), D = Z.useRef([
		NaN,
		NaN,
		NaN,
		NaN
	]), O = _i(), k = _i(), A = X(() => {
		var e, t;
		let n = o.current, r = s.current, i = c.current, a = l.current, h = u.current, _ = d.current;
		if (!n) return;
		let y = n.scrollHeight, b = n.scrollWidth, x = n.clientHeight, w = n.clientWidth, E = n.scrollTop, O = n.scrollLeft, k = D.current, A = Number.isNaN(k[0]);
		if (k[0] = x, k[1] = y, k[2] = w, k[3] = b, A && v(!0), y === 0 || b === 0) return;
		let j = (e = n.clientHeight >= n.scrollHeight, t = n.clientWidth >= n.scrollWidth, {
			y: e,
			x: t,
			corner: e || t
		}), M = j.y, N = j.x, F = w / b, I = x / y, L = Math.max(0, b - w), R = Math.max(0, y - x), z = 0, B = 0;
		N || (z = P(T === "rtl" ? -O : O, L), B = L - z);
		let V = M ? 0 : P(E, R), H = M ? 0 : R - V, U = N ? 0 : w, ee = M ? 0 : x, W = 0, te = 0;
		!N && !M && (W = r?.offsetWidth || 0, te = i?.offsetHeight || 0);
		let ne = f.width === 0 && f.height === 0, G = ne ? W : 0, K = ne ? te : 0, re = lu(i, "padding", "x"), q = lu(r, "padding", "y"), J = lu(h, "margin", "x"), ie = lu(a, "margin", "y"), ae = U - re - J, oe = ee - q - ie, se = i ? Math.min(i.offsetWidth - G, ae) : ae, ce = r ? Math.min(r.offsetHeight - K, oe) : oe, le = Math.max(16, se * F), ue = Math.max(16, ce * I);
		if (m((e) => ud(e, {
			width: le,
			height: ue
		})), r && a) {
			let e = dd(a, ad, E, R, y, ue, r.offsetHeight - ue - q - ie);
			a.style.transform = `translate3d(0,${e}px,0)`;
		}
		if (i && h) {
			let e = i.offsetWidth - le - re - J, t = dd(h, od, T === "rtl" ? -O : O, L, b, le, e);
			h.style.transform = `translate3d(${T === "rtl" ? -t : t}px,0,0)`;
		}
		let de = [
			z,
			B,
			V,
			H
		];
		sd.forEach((e, t) => {
			n.style.setProperty(e, `${de[t]}px`);
		}), _ && p((e) => ud(e, {
			width: W,
			height: te
		})), g((e) => ud(e, j));
		let fe = {
			xStart: !N && z > C.xStart,
			xEnd: !N && B > C.xEnd,
			yStart: !M && V > C.yStart,
			yEnd: !M && H > C.yEnd
		};
		S((e) => ud(e, fe));
	});
	rn(() => {
		cd || fa || (typeof CSS < "u" && "registerProperty" in CSS && sd.forEach((e) => {
			try {
				CSS.registerProperty({
					name: e,
					syntax: "<length>",
					inherits: !1,
					initialValue: "0px"
				});
			} catch {}
		}), cd = !0);
	}, []), rn(() => {
		queueMicrotask(A);
	}, [
		A,
		_,
		T,
		C.xStart,
		C.xEnd,
		C.yStart,
		C.yEnd
	]), rn(() => {
		o.current?.matches(":hover") && x(!0);
	}, [o, x]), rn(() => {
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
		className: ce.className,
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
	}, N = ga("div", e, {
		ref: [t, o],
		state: w,
		props: [M, a],
		stateAttributesMapping: du
	}), F = Z.useMemo(() => ({ computeThumbPosition: A }), [A]);
	return /*#__PURE__*/ Q(rd.Provider, {
		value: F,
		children: N
	});
});
process.env.NODE_ENV !== "production" && (ld.displayName = "ScrollAreaViewport");
function ud(e, t) {
	for (let n in t) if (e[n] !== t[n]) return t;
	return e;
}
function dd(e, t, n, r, i, a, o) {
	let s = k(n, 0, r), c = n - s, l = Math.max(16, a * i / (i + Math.abs(c)));
	return e.style.setProperty(t, c ? `${l}px` : ""), (r ? s / r * o : 0) + (c > 0 ? a - l : 0);
}
// ../../node_modules/@base-ui/react/scroll-area/scrollbar/ScrollAreaScrollbarContext.mjs
var fd = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (fd.displayName = "ScrollAreaScrollbarContext");
function pd() {
	let e = Z.useContext(fd);
	if (e === void 0) throw Error(process.env.NODE_ENV === "production" ? he(54) : "Base UI: ScrollAreaScrollbarContext is missing. ScrollAreaScrollbar parts must be placed within <ScrollArea.Scrollbar>.");
	return e;
}
// ../../node_modules/@base-ui/react/scroll-area/scrollbar/ScrollAreaScrollbar.mjs
var md = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: r, orientation: i = "vertical", keepMounted: a = !1, style: o, ...s } = e, { hovering: c, scrollingX: l, scrollingY: u, hiddenState: d, scrollbarYRef: f, scrollbarXRef: p, viewportRef: m, thumbYRef: h, thumbXRef: g, handlePointerDown: _, handlePointerUp: v, handleScroll: y, disableViewportSnap: b, rootId: x, thumbSize: S, hasMeasuredScrollbar: C, viewportState: w } = cu(), T = i === "vertical", E = {
		...w,
		hovering: c,
		scrolling: T ? u : l,
		orientation: i
	}, D = pr(), O = !C && !a, k = T ? d.y : d.x, A = a || !k;
	Z.useEffect(() => {
		if (!A) return;
		let e = m.current, t = T ? f.current : p.current;
		if (t) return io(t, "wheel", function(t) {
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
			let t = os(e.nativeEvent), n = T ? h.current : g.current;
			if (n && fo(n, t)) return;
			let r = m.current;
			if (!r) return;
			let i = T ? f.current : p.current;
			if (!n || !i) return;
			let a = T ? "y" : "x", o = lu(n, "margin", a), s = lu(i, "padding", a), c = T ? n.offsetHeight : n.offsetWidth, l = i.getBoundingClientRect(), u = T ? e.clientY - l.top - c / 2 - s + o / 2 : e.clientX - l.left - c / 2 - s + o / 2, d = T ? r.scrollHeight : r.scrollWidth, v = T ? r.clientHeight : r.clientWidth, x = (T ? i.offsetHeight : i.offsetWidth) - c - s - o;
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
				bottom: `var(${fu})`,
				insetInlineEnd: 0,
				[ad]: `${S.height}px`
			} : {
				insetInlineStart: 0,
				insetInlineEnd: `var(${pu})`,
				bottom: 0,
				[od]: `${S.width}px`
			}
		}
	}, M = ga("div", e, {
		ref: [t, T ? f : p],
		state: E,
		props: [j, s],
		stateAttributesMapping: du
	});
	return A ? /*#__PURE__*/ Q(fd.Provider, {
		value: i,
		children: M
	}) : null;
});
process.env.NODE_ENV !== "production" && (md.displayName = "ScrollAreaScrollbar");
// ../../node_modules/@base-ui/react/scroll-area/content/ScrollAreaContent.mjs
var hd = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, ...a } = e, { computeThumbPosition: o } = id(), { hasMeasuredScrollbar: s, viewportState: c } = cu(), l = Z.useRef(null), u = Z.useRef(s);
	return rn(() => {
		if (typeof ResizeObserver > "u") return;
		let e = !1, t = new ResizeObserver(() => {
			!e && (e = !0, !u.current) || o();
		});
		return l.current && t.observe(l.current), () => {
			t.disconnect();
		};
	}, [o]), ga("div", e, {
		ref: [t, l],
		state: c,
		stateAttributesMapping: du,
		props: [{
			role: "presentation",
			style: { minWidth: "fit-content" }
		}, a]
	});
});
process.env.NODE_ENV !== "production" && (hd.displayName = "ScrollAreaContent");
// ../../node_modules/@base-ui/react/scroll-area/thumb/ScrollAreaThumb.mjs
var gd = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, ...a } = e, { thumbYRef: o, thumbXRef: s, handlePointerDown: c, handlePointerMove: l, handlePointerUp: u, scrollingX: d, scrollingY: f, hasMeasuredScrollbar: p } = cu(), m = pd(), h = m === "vertical";
	return ga("div", e, {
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
process.env.NODE_ENV !== "production" && (gd.displayName = "ScrollAreaThumb");
// ../../node_modules/@base-ui/react/scroll-area/corner/ScrollAreaCorner.mjs
var _d = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, ...a } = e, { cornerRef: o, cornerSize: s, hiddenState: c } = cu(), l = ga("div", e, {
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
process.env.NODE_ENV !== "production" && (_d.displayName = "ScrollAreaCorner");
// ../ui-foundation/src/lib/ScrollArea.tsx
var ef = el(!1);
function tf({ orientation: e }) {
	return /* @__PURE__ */ Q(md, {
		"data-pc-ui": "",
		"data-slot": "scroll-area-scrollbar",
		orientation: e,
		className: to("z-30 flex touch-none select-none p-px opacity-0 transition-opacity motion-reduce:transition-none", "data-[hovering]:opacity-100 data-[scrolling]:opacity-100 group-focus-within/scroll-area:opacity-100", e === "vertical" ? "w-[var(--pc-scroll-area-scrollbar-size)]" : "h-[var(--pc-scroll-area-scrollbar-size)] flex-col"),
		children: /* @__PURE__ */ Q(gd, {
			"data-pc-ui": "",
			"data-slot": "scroll-area-thumb",
			className: "relative flex-1 rounded-[var(--pc-radius-sm,0px)] bg-[var(--pc-color-foreground,var(--pc-resolved-theme-foreground))] forced-colors:bg-[CanvasText]"
		})
	});
}
function nf({ children: e, className: t, style: n, orientation: r = "vertical", scrollable: i = !0, viewportFill: a = !0, observeContent: o = !1 }) {
	if (!al(ef)) return e;
	let s = e.props.role ?? (e.type === "nav" ? "navigation" : void 0) ?? (e.type === "ul" || e.type === "ol" ? "list" : void 0), c = o ? _c(e, {}, /* @__PURE__ */ Q(hd, {
		style: r === "horizontal" ? void 0 : { minWidth: 0 },
		children: e.props.children
	})) : e;
	return /* @__PURE__ */ $(td, {
		"data-slot": "scroll-area",
		hidden: e.props.hidden,
		className: to("pc-scroll-area group/scroll-area relative flex min-h-0 min-w-0 flex-col", "[--pc-scroll-area-scrollbar-size:calc(var(--spacing,0.25rem)*2)]", t),
		style: n,
		children: [
			/* @__PURE__ */ Q(ld, {
				role: s,
				"data-pc-scroll-area-viewport": "",
				className: to("pc-scroll-area-viewport min-h-0 min-w-0 max-h-[inherit] rounded-[inherit] outline-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--pc-color-input-focus-ring)]", a ? "h-full flex-1" : "h-auto flex-[0_1_auto]"),
				style: {
					overflowX: i && r !== "vertical" ? "auto" : "hidden",
					overflowY: i && r !== "horizontal" ? "auto" : "hidden"
				},
				render: c
			}),
			i && r !== "horizontal" && /* @__PURE__ */ Q(tf, { orientation: "vertical" }),
			i && r !== "vertical" && /* @__PURE__ */ Q(tf, { orientation: "horizontal" }),
			/* @__PURE__ */ Q(_d, {})
		]
	});
}
// ../ui-foundation/src/lib/icons/InfoIcon.tsx
function rf({ className: e, strokeWidth: t = nt }) {
	return /* @__PURE__ */ Q(ot, {
		"data-pc-ui": "",
		size: 24,
		"aria-hidden": "true",
		focusable: "false",
		className: e,
		strokeWidth: t
	});
}
// ../../node_modules/@base-ui/react/menu/positioner/MenuPositionerContext.mjs
var af = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (af.displayName = "MenuPositionerContext");
function of(e) {
	let t = Z.useContext(af);
	if (t === void 0 && !e) throw Error(process.env.NODE_ENV === "production" ? he(33) : "Base UI: MenuPositionerContext is missing. MenuPositioner parts must be placed within <Menu.Positioner>.");
	return t;
}
// ../../node_modules/@base-ui/react/menu/root/MenuRootContext.mjs
var sf = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (sf.displayName = "MenuRootContext");
function cf(e) {
	let t = Z.useContext(sf);
	if (t === void 0 && !e) throw Error(process.env.NODE_ENV === "production" ? he(36) : "Base UI: MenuRootContext is missing. Menu parts must be placed within <Menu.Root>.");
	return t;
}
// ../../node_modules/@base-ui/react/context-menu/root/ContextMenuRootContext.mjs
var lf = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (lf.displayName = "ContextMenuRootContext");
function uf(e = !0) {
	let t = Z.useContext(lf);
	if (t === void 0 && !e) throw Error(process.env.NODE_ENV === "production" ? he(25) : "Base UI: ContextMenuRootContext is missing. ContextMenu parts must be placed within <ContextMenu.Root>.");
	return t;
}
// ../../node_modules/@base-ui/react/menu/checkbox-item/MenuCheckboxItemContext.mjs
var df = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (df.displayName = "MenuCheckboxItemContext");
function ff() {
	let e = Z.useContext(df);
	if (e === void 0) throw Error(process.env.NODE_ENV === "production" ? he(30) : "Base UI: MenuCheckboxItemContext is missing. MenuCheckboxItem parts must be placed within <Menu.CheckboxItem>.");
	return e;
}
// ../../node_modules/@base-ui/react/menu/item/useMenuItemCommonProps.mjs
function pf(e) {
	let { closeOnClick: t, highlighted: n, id: r, nodeId: i, store: a, typingRef: o, itemRef: s, itemMetadata: c } = e, { events: l } = a.useState("floatingTreeRoot"), u = a.useState("open"), d = uf(!0), f = d !== void 0;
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
				reason: _s
			});
		},
		onMouseUp(e) {
			if (d) {
				let t = d.initialCursorPointRef.current;
				if (d.initialCursorPointRef.current = null, f && t && Math.abs(e.clientX - t.x) <= 1 && Math.abs(e.clientY - t.y) <= 1 || f && !ms && e.button === 2) return;
			}
			s.current && a.context.allowMouseUpTriggerRef.current && (!f || e.button === 2) && c.type === "regular-item" && dn(s.current, e, { detail: 1 });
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
var mf = { type: "regular-item" };
function hf(e) {
	let { closeOnClick: t, disabled: n, highlighted: r, id: i, store: a, typingRef: o = a.context.typingRef, nativeButton: s, itemMetadata: c, nodeId: l } = e, u = Z.useRef(null), { getButtonProps: d, buttonRef: f } = eo({
		disabled: n,
		focusableWhenDisabled: !0,
		native: s,
		composite: !0
	}), p = pf({
		closeOnClick: t,
		highlighted: r,
		id: i,
		nodeId: l,
		store: a,
		typingRef: o,
		itemRef: u,
		itemMetadata: c
	}), m = Z.useCallback((e) => ei(p, { onMouseEnter() {
		c.type === "submenu-trigger" && c.setActive();
	} }, e, d), [
		p,
		d,
		c
	]), h = sr(u, f);
	return Z.useMemo(() => ({
		getItemProps: m,
		itemRef: h
	}), [m, h]);
}
// ../../node_modules/@base-ui/react/menu/checkbox-item/MenuCheckboxItemDataAttributes.mjs
var gf = "data-checked", _f = "data-unchecked", ep = {
	checked(e) {
		return e ? { [gf]: "" } : { [_f]: "" };
	},
	...ir
}, tp = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: r, id: i, label: a, nativeButton: o = !1, disabled: s = !1, closeOnClick: c = !1, checked: l, defaultChecked: u, onCheckedChange: d, style: f, ...p } = e, m = M({
		guess: !0,
		label: a
	}), h = of(!0), g = ti(i), { store: _ } = cf(), v = _.useState("disabled"), y = s || v, b = _.useState("isActive", m.index), x = _.useState("itemProps"), [S, C] = G({
		controlled: l,
		default: u ?? !1,
		name: "MenuCheckboxItem",
		state: "checked"
	}), { getItemProps: w, itemRef: T } = hf({
		closeOnClick: c,
		disabled: y,
		highlighted: b,
		id: g,
		store: _,
		nativeButton: o,
		nodeId: h?.context.nodeId,
		itemMetadata: mf
	}), E = Z.useMemo(() => ({
		disabled: y,
		highlighted: b,
		checked: S
	}), [
		y,
		b,
		S
	]), D = ga("div", e, {
		state: E,
		stateAttributesMapping: ep,
		props: [
			x,
			{
				role: "menuitemcheckbox",
				"aria-checked": S,
				onClick: function(e) {
					let t = ls(_s, e.nativeEvent, void 0, { preventUnmountOnClose: lt });
					d?.(!S, t), t.isCanceled || C((e) => !e);
				}
			},
			p,
			w
		],
		ref: [
			T,
			t,
			m.ref
		]
	});
	return /*#__PURE__*/ Q(df.Provider, {
		value: E,
		children: D
	});
});
process.env.NODE_ENV !== "production" && (tp.displayName = "MenuCheckboxItem");
// ../../node_modules/@base-ui/react/menu/checkbox-item-indicator/MenuCheckboxItemIndicator.mjs
var np = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, keepMounted: a = !1, ...o } = e, s = ff(), c = Z.useRef(null), { transitionStatus: l, mounted: u, setMounted: d } = ho(s.checked);
	na({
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
	return ga("span", e, {
		state: f,
		ref: [t, c],
		stateAttributesMapping: ep,
		props: {
			"aria-hidden": !0,
			...o
		},
		enabled: a || u
	});
});
process.env.NODE_ENV !== "production" && (np.displayName = "MenuCheckboxItemIndicator");
// ../../node_modules/@base-ui/react/menu/group/MenuGroupContext.mjs
var rp = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (rp.displayName = "MenuGroupContext");
// ../../node_modules/@base-ui/react/menu/item/MenuItem.mjs
var ip = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: r, id: i, label: a, nativeButton: o = !1, disabled: s = !1, closeOnClick: c = !0, style: l, ...u } = e, d = M({
		guess: !0,
		label: a
	}), f = of(!0), p = ti(i), { store: m } = cf(), h = m.useState("disabled"), g = s || h, _ = m.useState("isActive", d.index), v = m.useState("itemProps"), { getItemProps: y, itemRef: b } = hf({
		closeOnClick: c,
		disabled: g,
		highlighted: _,
		id: p,
		store: m,
		nativeButton: o,
		nodeId: f?.context.nodeId,
		itemMetadata: mf
	});
	return ga("div", e, {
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
process.env.NODE_ENV !== "production" && (ip.displayName = "MenuItem");
// ../../node_modules/@base-ui/react/menu/link-item/MenuLinkItem.mjs
var ap = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: r, id: i, label: a, closeOnClick: o = !1, style: s, ...c } = e, l = Z.useRef(null), u = M({
		guess: !0,
		label: a
	}), d = of(!0)?.context.nodeId, f = ti(i), { store: p } = cf(), m = p.useState("isActive", u.index), h = p.useState("itemProps"), g = p.context.typingRef, { getButtonProps: _, buttonRef: v } = eo({
		native: !1,
		composite: !0
	}), y = pf({
		closeOnClick: o,
		highlighted: m,
		id: f,
		nodeId: d,
		store: p,
		typingRef: g,
		itemRef: l,
		itemMetadata: mf
	});
	return ga("a", e, {
		state: { highlighted: m },
		props: [
			h,
			c,
			function(e) {
				return ei(y, e, _);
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
process.env.NODE_ENV !== "production" && (ap.displayName = "MenuLinkItem");
// ../../node_modules/@base-ui/react/menu/popup/MenuPopup.mjs
var op = /*#__PURE__*/ Z.forwardRef(function(t, n) {
	let { render: r, className: i, style: a, finalFocus: o, ...s } = t, { store: c } = cf(), { side: l, align: u } = of(), d = e(!0) != null, f = c.useState("open"), p = c.useState("transitionStatus"), m = c.useState("popupProps"), h = c.useState("mounted"), g = c.useState("instantType"), _ = c.useState("activeTriggerElement"), v = c.useState("parent"), y = c.useState("lastOpenChangeReason"), b = c.useState("rootId"), S = c.useState("floatingRootContext"), C = c.useState("floatingTreeRoot"), w = c.useState("closeDelay"), T = c.useState("hoverEnabled"), E = c.useState("disabled"), D = c.useState("openMethod"), O = v.type === "context-menu";
	na({
		open: f,
		ref: c.context.popupRef,
		onComplete() {
			f && c.context.onOpenChangeComplete?.(!0);
		}
	}), Z.useEffect(() => {
		function e(e) {
			c.setOpen(!1, ls(e.reason, e.domEvent));
		}
		return C.events.on("close", e), () => {
			C.events.off("close", e);
		};
	}, [C.events, c]), go(S, {
		enabled: T && !E && !O && v.type !== "menubar",
		closeDelay: w
	});
	let k = c.useStateSetter("popupElement"), A = {
		transitionStatus: p,
		side: l,
		align: u,
		open: f,
		nested: v.type === "menu",
		instant: g
	}, j = ga("div", t, {
		state: A,
		ref: [
			n,
			c.context.popupRef,
			k
		],
		stateAttributesMapping: mr,
		props: [
			m,
			{ onKeyDown(e) {
				d && ee.has(e.key) && e.stopPropagation();
			} },
			me(p),
			s,
			{ "data-rootownerid": b }
		]
	}), M = v.type === void 0 || O;
	return (_ || v.type === "menubar" && y !== "outside-press") && (M = !0), /*#__PURE__*/ Q(x, {
		context: S,
		openInteractionType: D,
		modal: O,
		disabled: !h,
		returnFocus: o === void 0 ? M : o,
		initialFocus: v.type !== "menu",
		restoreFocus: !0,
		externalTree: v.type === "menubar" ? void 0 : C,
		previousFocusableElement: _,
		nextFocusableElement: v.type === void 0 ? c.context.triggerFocusTargetRef : void 0,
		beforeContentFocusGuardRef: v.type === void 0 ? c.context.beforeContentFocusGuardRef : void 0,
		children: j
	});
});
process.env.NODE_ENV !== "production" && (op.displayName = "MenuPopup");
// ../../node_modules/@base-ui/react/menu/portal/MenuPortalContext.mjs
var sp = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (sp.displayName = "MenuPortalContext");
function cp() {
	let e = Z.useContext(sp);
	if (e === void 0) throw Error(process.env.NODE_ENV === "production" ? he(32) : "Base UI: <Menu.Portal> is missing.");
	return e;
}
// ../../node_modules/@base-ui/react/menu/portal/MenuPortal.mjs
var lp = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { keepMounted: n = !1, ...r } = e, { store: i, parent: a } = cf();
	if (!(i.useState("mounted") || n)) return null;
	let o = a.type === "menu" || a.type === "menubar" ? "group" : void 0;
	return /*#__PURE__*/ Q(sp.Provider, {
		value: n,
		children: /*#__PURE__*/ Q(_n, {
			ref: t,
			...r,
			portalOwnerRole: o
		})
	});
});
process.env.NODE_ENV !== "production" && (lp.displayName = "MenuPortal");
// ../../node_modules/@base-ui/react/menu/positioner/MenuPositioner.mjs
var up = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { anchor: n, positionMethod: r = "absolute", className: i, render: a, side: o, align: s, sideOffset: c = 0, alignOffset: u = 0, collisionBoundary: d = "clipping-ancestors", collisionPadding: f = 5, arrowPadding: p = 5, sticky: m = !1, disableAnchorTracking: h = !1, collisionAvoidance: g = fn, style: _, ...v } = e, { store: y } = cf(), b = cp(), x = uf(!0), S = y.useState("parent"), w = y.useState("floatingRootContext"), T = y.useState("floatingTreeRoot"), E = y.useState("mounted"), D = y.useState("open"), O = y.useState("modal"), k = y.useState("openMethod"), A = y.useState("activeTriggerElement"), j = y.useState("transitionStatus"), M = y.useState("positionerElement"), N = y.useState("instantType"), P = y.useState("adaptiveOrigin"), F = y.useState("lastOpenChangeReason"), I = y.useState("floatingNodeId"), L = y.useState("floatingParentNodeId"), R = w.useState("domReferenceElement"), z = Z.useRef(null), B = sa(M), V = n, H = c, U = u, ee = s, W = g;
	S.type === "context-menu" && (V = n ?? S.context?.anchor, ee ??= "start", !o && ee !== "center" && (U = e.alignOffset ?? 2, H = e.sideOffset ?? -5));
	let te = o, ne = ee;
	S.type === "menu" ? (te ??= "inline-end", ne ??= "start", W = e.collisionAvoidance ?? nr) : S.type === "menubar" && (te ??= S.context.orientation === "vertical" ? "inline-end" : "bottom", ne ??= "start");
	let G = S.type === "context-menu", K = _r({
		anchor: V,
		floatingRootContext: w,
		positionMethod: x ? "fixed" : r,
		mounted: E,
		side: te,
		sideOffset: H,
		align: ne,
		alignOffset: U,
		arrowPadding: G ? 0 : p,
		collisionBoundary: d,
		collisionPadding: f,
		sticky: m,
		nodeId: I,
		keepMounted: b,
		disableAnchorTracking: h,
		collisionAvoidance: W,
		shift: G ? {
			crossAxis: !("side" in W && W.side === "flip"),
			rootBoundary: "layoutViewport"
		} : void 0,
		externalTree: T,
		adaptiveOrigin: P
	});
	Z.useEffect(() => {
		function e(e) {
			e.open && (e.parentNodeId === I && y.set("hoverEnabled", !1), e.nodeId !== I && e.parentNodeId === y.select("floatingParentNodeId") && y.setOpen(!1, ls(_a)));
		}
		return T.events.on("menuopenchange", e), () => {
			T.events.off("menuopenchange", e);
		};
	}, [
		y,
		T.events,
		I
	]), Z.useEffect(() => {
		if (y.select("floatingParentNodeId") == null) return;
		function e(e) {
			if (e.open || e.nodeId !== y.select("floatingParentNodeId")) return;
			let t = e.reason ?? "sibling-open";
			y.setOpen(!1, ls(t));
		}
		return T.events.on("menuopenchange", e), () => {
			T.events.off("menuopenchange", e);
		};
	}, [T.events, y]);
	let re = _i();
	Z.useEffect(() => {
		D || re.clear();
	}, [D, re]), Z.useEffect(() => {
		function e(e) {
			if (D && e.nodeId === y.select("floatingParentNodeId")) {
				if (e.target && A && A !== e.target) {
					let e = y.select("closeDelay");
					e > 0 ? re.isStarted() || re.start(e, () => {
						y.setOpen(!1, ls(_a));
					}) : y.setOpen(!1, ls(_a));
				} else re.clear();
			}
		}
		return T.events.on("itemhover", e), () => {
			T.events.off("itemhover", e);
		};
	}, [
		T.events,
		D,
		A,
		y,
		re
	]), Z.useEffect(() => {
		let e = {
			open: D,
			nodeId: I,
			parentNodeId: L,
			reason: y.select("lastOpenChangeReason")
		};
		T.events.emit("menuopenchange", e);
	}, [
		T.events,
		D,
		y,
		I,
		L
	]), rn(() => {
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
	let q = {
		open: D,
		side: K.side,
		align: K.align,
		anchorHidden: K.anchorHidden,
		nested: S.type === "menu",
		instant: N
	}, J = S.type === "menubar" && S.context.modal;
	le(D && (J || O && F !== "trigger-hover"), k === "touch", M, A);
	let ie = ic(e, q, {
		styles: K.positionerStyles,
		transitionStatus: j,
		props: v,
		refs: [t, y.useStateSetter("positionerElement")],
		hidden: !E,
		inert: !D
	}), ae = E && S.type !== "menu" && (S.type !== "menubar" && O && F !== "trigger-hover" || S.type === "menubar" && S.context.modal), se = null;
	return S.type === "menubar" ? se = S.context.contentElement : S.type === void 0 && (se = A), /*#__PURE__*/ $(af.Provider, {
		value: K,
		children: [ae && /*#__PURE__*/ Q(C, {
			ref: S.type === "context-menu" || S.type === "nested-context-menu" ? S.context.internalBackdropRef : null,
			inert: oe(!D),
			cutout: se
		}), /*#__PURE__*/ Q(ur, {
			id: I,
			children: /*#__PURE__*/ Q(l, {
				elementsRef: y.context.itemDomElements,
				labelsRef: y.context.itemLabels,
				children: ie
			})
		})]
	});
});
process.env.NODE_ENV !== "production" && (up.displayName = "MenuPositioner");
// ../../node_modules/@base-ui/react/menu/radio-group/MenuRadioGroupContext.mjs
var dp = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (dp.displayName = "MenuRadioGroupContext");
function fp() {
	let e = Z.useContext(dp);
	if (e === void 0) throw Error(process.env.NODE_ENV === "production" ? he(34) : "Base UI: MenuRadioGroupContext is missing. MenuRadioGroup parts must be placed within <Menu.RadioGroup>.");
	return e;
}
// ../../node_modules/@base-ui/react/menu/radio-group/MenuRadioGroup.mjs
var pp = /*#__PURE__*/ Z.memo(/*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: r, value: i, defaultValue: a, onValueChange: o, disabled: s = !1, style: c, "aria-labelledby": l, ...u } = e, [d, f] = Z.useState(void 0), [p, m] = G({
		controlled: i,
		default: a,
		name: "MenuRadioGroup"
	}), h = X((e, t) => {
		o?.(e, t), t.isCanceled || m(e);
	}), g = ga("div", e, {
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
	return /*#__PURE__*/ Q(rp.Provider, {
		value: f,
		children: /*#__PURE__*/ Q(dp.Provider, {
			value: _,
			children: g
		})
	});
}));
process.env.NODE_ENV !== "production" && (pp.displayName = "MenuRadioGroup");
// ../../node_modules/@base-ui/react/menu/radio-item/MenuRadioItemContext.mjs
var mp = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (mp.displayName = "MenuRadioItemContext");
function hp() {
	let e = Z.useContext(mp);
	if (e === void 0) throw Error(process.env.NODE_ENV === "production" ? he(35) : "Base UI: MenuRadioItemContext is missing. MenuRadioItem parts must be placed within <Menu.RadioItem>.");
	return e;
}
// ../../node_modules/@base-ui/react/menu/radio-item/MenuRadioItem.mjs
var gp = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: r, id: i, label: a, nativeButton: o = !1, disabled: s = !1, closeOnClick: c = !1, value: l, style: u, ...d } = e, f = M({
		guess: !0,
		label: a
	}), p = of(!0), m = ti(i), { store: h } = cf(), g = h.useState("isActive", f.index), _ = h.useState("itemProps"), { value: v, setValue: y, disabled: b } = fp(), x = h.useState("disabled"), S = s || b || x, C = v === l, { getItemProps: w, itemRef: T } = hf({
		closeOnClick: c,
		disabled: S,
		highlighted: g,
		id: m,
		store: h,
		nativeButton: o,
		nodeId: p?.context.nodeId,
		itemMetadata: mf
	}), E = Z.useMemo(() => ({
		disabled: S,
		highlighted: g,
		checked: C
	}), [
		S,
		g,
		C
	]), D = ga("div", e, {
		state: E,
		stateAttributesMapping: ep,
		props: [
			_,
			{
				role: "menuitemradio",
				"aria-checked": C,
				onClick: function(e) {
					let t = ls(_s, e.nativeEvent, void 0, { preventUnmountOnClose: lt });
					y(l, t);
				}
			},
			d,
			w
		],
		ref: [
			T,
			t,
			f.ref
		]
	});
	return /*#__PURE__*/ Q(mp.Provider, {
		value: E,
		children: D
	});
});
process.env.NODE_ENV !== "production" && (gp.displayName = "MenuRadioItem");
// ../../node_modules/@base-ui/react/menu/radio-item-indicator/MenuRadioItemIndicator.mjs
var _p = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, keepMounted: a = !1, ...o } = e, s = hp(), c = Z.useRef(null), { transitionStatus: l, mounted: u, setMounted: d } = ho(s.checked);
	na({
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
	return ga("span", e, {
		state: f,
		stateAttributesMapping: ep,
		ref: [t, c],
		props: {
			"aria-hidden": !0,
			...o
		},
		enabled: a || u
	});
});
process.env.NODE_ENV !== "production" && (_p.displayName = "MenuRadioItemIndicator");
// ../../node_modules/@base-ui/react/menubar/MenubarContext.mjs
var em = /*#__PURE__*/ Z.createContext(null);
process.env.NODE_ENV !== "production" && (em.displayName = "MenubarContext");
function tm(e) {
	let t = Z.useContext(em);
	if (t === null && !e) throw Error(process.env.NODE_ENV === "production" ? he(5) : "Base UI: MenubarContext is missing. Menubar parts must be placed within <Menubar>.");
	return t;
}
// ../../node_modules/@base-ui/react/menu/store/MenuStore.mjs
var nm = {
	...li,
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
}, rm = class extends la {
	constructor(e, t, n = !1) {
		let r = new rr(), i = am(r, t, n, e);
		super(i, im(r), nm), this.unsubscribeParentListener = this.observe("parent", (e) => {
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
function im(e) {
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
function am(e, t, n = !1, r) {
	return {
		...ai(e, t, n),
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
		floatingTreeRoot: new it(),
		floatingNodeId: void 0,
		floatingParentNodeId: null,
		itemProps: er,
		keyboardEventRelay: void 0,
		closeDelay: 0,
		adaptiveOrigin: void 0,
		...r
	};
}
// ../../node_modules/@base-ui/react/menu/submenu-root/MenuSubmenuRootContext.mjs
var om = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (om.displayName = "MenuSubmenuRootContext");
function sm() {
	return Z.useContext(om);
}
// ../../node_modules/@base-ui/react/menu/root/MenuRoot.mjs
var cm = lr(function(e) {
	let { children: t, open: n, onOpenChange: i, onOpenChangeComplete: a, defaultOpen: o = !1, disabled: s = !1, modal: c, loopFocus: l = !0, orientation: u = "vertical", actionsRef: d, closeParentOnEsc: p = !1, handle: m, triggerId: h, defaultTriggerId: g = null, highlightItemOnHover: _ = !0 } = e, v = uf(!0), b = cf(!0), x = tm(!0), S = sm(), C = Z.useMemo(() => S && b ? {
		type: "menu",
		store: b.store
	} : x ? {
		type: "menubar",
		context: x
	} : v && !b ? {
		type: "context-menu",
		context: v
	} : { type: void 0 }, [
		v,
		b,
		x,
		S
	]), w = ft(), T = ft(), E = fr(), D = C.type === "menu" ? C.store : void 0, O = (n ?? o) && D?.state.transitionStatus === "starting", k = ac(() => O ? D?.state.instantType : void 0).current, A = function(e, t, n) {
		return ac(() => new rm(e, t, n)).current;
	}({
		open: o,
		openProp: n,
		activeTriggerId: g,
		triggerIdProp: h,
		parent: C,
		disabled: s,
		highlightItemOnHover: _,
		modal: C.type === void 0 ? c : void 0,
		rootId: w,
		instantType: k
	}, T, E != null);
	A.useControlledProp("openProp", n), A.useControlledProp("triggerIdProp", h), A.useContextCallback("onOpenChangeComplete", a);
	let j = A.useState("floatingTreeRoot"), M = tc(j), N = A.useState("open"), P = A.useState("activeTriggerElement"), F = A.useState("positionerElement"), I = A.useState("hoverEnabled"), L = A.useState("disabled"), R = A.useState("lastOpenChangeReason"), z = A.useState("parent"), B = A.useState("activeIndex"), V = A.useState("payload"), H = A.useState("floatingParentNodeId"), U = Z.useRef(null), ee = Z.useRef(z.type !== "context-menu"), W = _i(), te = Z.useRef(!0), ne = _i(), G = H != null;
	process.env.NODE_ENV !== "production" && z.type !== void 0 && c !== void 0 && console.warn("Base UI: The `modal` prop is not supported on nested menus. It will be ignored.");
	let { openMethod: K, triggerProps: re } = f(N);
	A.useSyncedValues({
		disabled: s,
		highlightItemOnHover: _,
		modal: z.type === void 0 ? c : void 0,
		openMethod: K,
		rootId: w
	}), ha(A);
	let { forceUnmount: q, transitionStatus: J } = hi(N, A, () => {
		A.set("allowMouseEnter", !1);
	}, O), ie = sa(A.context.popupRef);
	Z.useEffect(() => {
		if (k === void 0) return;
		let e = () => {
			A.state.instantType === k && A.set("instantType", void 0);
		};
		if (!N) {
			e();
			return;
		}
		if (J !== void 0) return;
		if (A.context.popupRef.current == null) {
			e();
			return;
		}
		let t = new AbortController();
		return ie(e, t.signal), () => {
			t.abort();
		};
	}, [
		k,
		N,
		J,
		ie,
		A
	]), rn(() => {
		v && !b ? A.update({
			parent: {
				type: "context-menu",
				context: v
			},
			floatingNodeId: M,
			floatingParentNodeId: E
		}) : b && A.update({
			floatingNodeId: M,
			floatingParentNodeId: E
		});
	}, [
		v,
		b,
		M,
		E,
		A
	]), Z.useEffect(() => {
		N || (U.current = null), z.type === "context-menu" && (N ? W.start(500, () => {
			ee.current = !0;
		}) : (W.clear(), ee.current = !1));
	}, [
		W,
		N,
		z.type
	]), rn(() => {
		!N && !I && A.set("hoverEnabled", !0);
	}, [
		N,
		I,
		A
	]);
	let ae = X((e, t) => {
		let n = t.reason;
		if (!e && !A.select("open") || N === e && t.trigger === P && R === n) return;
		let r = cs(t);
		if (!e && t.trigger == null && (t.trigger = P ?? void 0), i?.(e, t), t.isCanceled) return;
		A.state.floatingRootContext.dispatchOpenChange(e, t);
		let a = t.event;
		if (e === !1 && a?.type === "click" && a.pointerType === "touch" && !te.current) return;
		e && n === "trigger-focus" ? (te.current = !1, ne.start(300, () => {
			te.current = !0;
		})) : (te.current = !0, ne.clear());
		let o = (n === "trigger-press" || n === "item-press") && a.detail === 0, s = !e && (n === "escape-key" || n == null);
		U.current = t.event;
		let c = ns(A.state, e, t.trigger, r());
		c.openChangeReason = n, c.instantType = z.type === "menubar" && (n === "trigger-focus" || n === "focus-out" || n === "trigger-hover" || n === "list-navigation" || n === "sibling-open") ? "group" : o || s ? o ? "click" : "dismiss" : void 0, A.update(c);
	}), oe = oo({
		popupStore: A,
		floatingRootContext: A.state.floatingRootContext,
		floatingId: T,
		nested: E != null,
		onOpenChange: ae
	}), se = oe.context.events;
	rn(() => {
		let e = ({ open: e, eventDetails: t }) => ae(e, t);
		return se.on("setOpen", e), () => {
			se?.off("setOpen", e);
		};
	}, [se, ae]);
	let ce = Z.useCallback(() => {
		A.setOpen(!1, ls(rc));
	}, [A]), le;
	Z.useImperativeHandle(d, () => ({
		unmount: q,
		close: ce
	}), [q, ce]), z.type === "context-menu" && (le = z.context), Z.useImperativeHandle(le?.positionerRef, () => F, [F]), Z.useImperativeHandle(le?.actionsRef, () => ({ setOpen: ae }), [ae]);
	let de = ea(oe, {
		enabled: !L,
		bubbles: { escapeKey: p && z.type === "menu" },
		outsidePress() {
			return z.type !== "context-menu" || U.current?.type === "contextmenu" || ee.current;
		},
		externalTree: G ? j : void 0
	}), fe = pr(), Y = Z.useCallback((e) => {
		A.select("activeIndex") !== e && A.set("activeIndex", e);
	}, [A]), pe = r(oe, {
		enabled: !L,
		listRef: A.context.itemDomElements,
		activeIndex: B,
		nested: z.type !== void 0,
		loopFocus: l,
		orientation: u,
		parentOrientation: z.type === "menubar" ? z.context.orientation : void 0,
		rtl: fe === "rtl",
		disabledIndices: pn,
		onNavigate: Y,
		openOnArrowKeyDown: z.type !== "context-menu",
		externalTree: G ? j : void 0,
		focusItemOnHover: _
	}), me = Z.useCallback((e) => {
		A.context.typingRef.current = e;
	}, [A]), he = y(oe, {
		enabled: !L,
		listRef: A.context.itemLabels,
		elementsRef: A.context.itemDomElements,
		activeIndex: B,
		resetMs: 500,
		onMatch: (e) => {
			N && e !== B && A.set("activeIndex", e);
		},
		onTyping: me
	}), ge = Z.useMemo(() => {
		let e = ei(he.reference, pe.reference, de.reference, { onMouseMove() {
			A.set("allowMouseEnter", !0);
		} }, re);
		return e["aria-haspopup"] = "menu", e["aria-expanded"] = N, e;
	}, [
		A,
		he.reference,
		pe.reference,
		de.reference,
		re,
		N
	]), _e = Z.useMemo(() => {
		let e = ei(pe.trigger, de.trigger, re);
		return e["aria-haspopup"] = "menu", e["aria-expanded"] = !1, e;
	}, [
		pe.trigger,
		de.trigger,
		re
	]);
	ac(() => (A.update({ inactiveTriggerProps: _e }), null));
	let et = Z.useMemo(() => ei(ue, {
		id: T,
		role: "menu",
		"aria-orientation": u === "horizontal" ? "horizontal" : void 0,
		"aria-labelledby": P?.id,
		onMouseMove() {
			A.set("allowMouseEnter", !0), z.type === "menu" && A.set("hoverEnabled", !1);
		},
		onClick() {
			A.select("hoverEnabled") && A.set("hoverEnabled", !1);
		},
		onKeyDown(e) {
			let t = A.select("keyboardEventRelay");
			t && !e.isPropagationStopped() && t(e);
		}
	}, he.floating, pe.floating, de.floating), [
		P,
		T,
		u,
		z.type,
		A,
		he.floating,
		pe.floating,
		de.floating
	]), nt = pe.item ?? er;
	po(A, {
		floatingRootContext: oe,
		activeTriggerProps: ge,
		inactiveTriggerProps: _e,
		popupProps: et,
		itemProps: nt
	});
	let rt = Z.useMemo(() => ({
		store: A,
		parent: C
	}), [A, C]), it = /*#__PURE__*/ $(sf.Provider, {
		value: rt,
		children: [m && /*#__PURE__*/ Q(ia, {
			handle: m,
			store: A
		}), typeof t == "function" ? t({ payload: V }) : t]
	});
	return z.type === void 0 || z.type === "context-menu" ? /*#__PURE__*/ Q(tt, {
		externalTree: j,
		children: it
	}) : it;
});
process.env.NODE_ENV !== "production" && (cm.displayName = "MenuRoot");
// ../../node_modules/@base-ui/react/menu/submenu-root/MenuSubmenuRoot.mjs
function lm(e) {
	let t = cf().store, n = Z.useMemo(() => ({ parentMenu: t }), [t]);
	return /*#__PURE__*/ Q(om.Provider, {
		value: n,
		children: /*#__PURE__*/ Q(cm, { ...e })
	});
}
// ../../node_modules/@base-ui/react/internals/composite/item/useCompositeItem.mjs
function um(e = {}) {
	let { highlightItemOnHover: t, highlightedIndex: n, onHighlightedIndexChange: r } = dt(), { ref: i, index: a } = M(e), o = n === a, s = Z.useRef(null), c = sr(i, s);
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
function dm(e) {
	let { render: t, className: n, style: r, state: i = er, props: a = pn, refs: o = pn, metadata: s, stateAttributesMapping: c, tag: l = "div", ...u } = e, { compositeProps: d, compositeRef: f } = um({ metadata: s });
	return ga(l, e, {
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
function fm(e) {
	if (sn(e) && e.hasAttribute("data-rootownerid")) return e.getAttribute("data-rootownerid");
	if (!_o(e)) return fm(hr(e));
}
// ../../node_modules/@base-ui/react/utils/popups/useTriggerFocusGuards.mjs
function pm(e, t) {
	let n = Z.useRef(null);
	return {
		preFocusGuardRef: n,
		handlePreFocusGuardFocus: function(t) {
			hl.flushSync(() => {
				e.setOpen(!1, ls(ps, t.nativeEvent, t.currentTarget));
			}), gr(n.current)?.focus();
		},
		handleFocusTargetFocus: function(n) {
			let r = e.select("positionerElement");
			if (r && ii(n, r)) e.context.beforeContentFocusGuardRef.current?.focus();
			else {
				hl.flushSync(() => {
					e.setOpen(!1, ls(ps, n.nativeEvent, n.currentTarget));
				});
				let i = en(e.context.triggerFocusTargetRef.current || t.current);
				for (; i !== null && fo(r, i);) {
					let e = i;
					if ((i = ge(i)) === e) break;
				}
				i?.focus();
			}
		}
	};
}
// ../../node_modules/@base-ui/react/utils/useMixedToggleClickHandler.mjs
function mm(e) {
	let { enabled: t = !0, mouseDownAction: n, open: r } = e, i = Z.useRef(!1);
	return Z.useMemo(() => t ? {
		onMouseDown: (e) => {
			(n === "open" && !r || n === "close" && r) && (i.current = !0, mn(e.currentTarget).addEventListener("click", () => {
				i.current = !1;
			}, { once: !0 }));
		},
		onClick: (e) => {
			i.current && (i.current = !1, e.preventBaseUIHandler());
		}
	} : er, [
		t,
		n,
		r
	]);
}
// ../../node_modules/@base-ui/react/menu/trigger/MenuTrigger.mjs
var hm = et(function(e, t) {
	let { render: n, className: r, style: i, disabled: a = !1, nativeButton: o = !0, id: s, openOnHover: c, delay: l = 100, closeDelay: d = 0, handle: f, payload: p, ...m } = e, h = cf(!0), g = si(f) ?? h?.store;
	if (!g) throw Error(process.env.NODE_ENV === "production" ? he(85) : "Base UI: <Menu.Trigger> must be either used within a <Menu.Root> component or provided with a handle.");
	let _ = ti(s), v = g.useState("isTriggerActive", _), y = g.useState("floatingRootContext"), b = g.useState("isOpenedByTrigger", _), x = g.useState("triggerPopupId", _), S = Z.useRef(null), C = function() {
		let e = tm(!0);
		return Z.useMemo(() => e ? {
			type: "menubar",
			context: e
		} : { type: void 0 }, [e]);
	}(), w = dt(!0), T = ct(), E = Z.useMemo(() => T ?? new it(), [T]), D = tc(E), O = fr(), { registerTrigger: k, isMountedByThisTrigger: A } = ao(_, S, g, {
		payload: p,
		closeDelay: d,
		parent: C,
		floatingTreeRoot: E,
		floatingNodeId: D,
		floatingParentNodeId: O,
		keyboardEventRelay: w?.relayKeyboardEvent
	}), j = C.type === "menubar", M = g.useState("disabled"), N = a || M || j && C.context.disabled, { getButtonProps: P, buttonRef: F } = eo({
		disabled: N,
		native: o
	});
	Z.useEffect(() => {
		!b && C.type === void 0 && (g.context.allowMouseUpTriggerRef.current = !1);
	}, [
		g,
		b,
		C.type
	]);
	let I = Z.useRef(null), L = _i(), R = X((e) => {
		if (!I.current) return;
		L.clear(), g.context.allowMouseUpTriggerRef.current = !1;
		let t = e.target;
		fo(I.current, t) || fo(g.select("positionerElement"), t) || t === I.current || t != null && fm(t) === g.select("rootId") || u(e, I.current) || E.events.emit("close", {
			domEvent: e,
			reason: oa
		});
	});
	Z.useEffect(() => {
		b && g.select("lastOpenChangeReason") === "trigger-hover" && mn(I.current).addEventListener("mouseup", R, { once: !0 });
	}, [
		b,
		R,
		g
	]);
	let z = j && C.context.hasSubmenuOpen, B = on(y, {
		enabled: (c ?? z) && !N && (!j || z && !A),
		handleClose: pt({ blockPointerEvents: !j }),
		mouseOnly: !0,
		move: !1,
		restMs: C.type === void 0 ? l : void 0,
		delay: { close: d },
		triggerElementRef: S,
		externalTree: E,
		isActiveTrigger: v,
		isClosing: () => g.select("transitionStatus") === "ending"
	}), V = gm(b, g.select("lastOpenChangeReason")), H = ie(y, {
		enabled: !N,
		event: b && j ? "click" : "mousedown",
		toggle: !0,
		ignoreMouse: !1,
		stickIfOpen: C.type === void 0 && V
	}), U = an(y, { enabled: !N && z }), ee = mm({
		open: b,
		enabled: j,
		mouseDownAction: "open"
	}), W = Z.useMemo(() => ei(U.reference, H.reference), [U.reference, H.reference]), te = g.useState("triggerProps", A), { preFocusGuardRef: ne, handlePreFocusGuardFocus: G, handleFocusTargetFocus: K } = pm(g, S), re = {
		disabled: N,
		open: b
	}, q = [
		I,
		t,
		F,
		k,
		S
	], J = [
		W,
		B ?? er,
		te,
		{
			"aria-haspopup": "menu",
			"aria-controls": x,
			id: _,
			onMouseDown: (e) => {
				g.select("open") || (L.start(200, () => {
					g.context.allowMouseUpTriggerRef.current = !0;
				}), mn(e.currentTarget).addEventListener("mouseup", R, { once: !0 }));
			}
		},
		j ? { role: "menuitem" } : {},
		ee,
		m,
		P
	], ae = ga("button", e, {
		enabled: !j,
		stateAttributesMapping: ni,
		state: re,
		ref: q,
		props: J
	});
	return j ? /*#__PURE__*/ Q(dm, {
		tag: "button",
		render: n,
		className: r,
		style: i,
		state: re,
		refs: q,
		props: J,
		stateAttributesMapping: ni
	}) : b ? /*#__PURE__*/ $(Z.Fragment, { children: [
		/*#__PURE__*/ Q(so, {
			ref: ne,
			onFocus: G
		}, `${_}-pre-focus-guard`),
		/*#__PURE__*/ Q(Z.Fragment, { children: ae }, _),
		/*#__PURE__*/ Q(so, {
			ref: g.context.triggerFocusTargetRef,
			onFocus: K
		}, `${_}-post-focus-guard`)
	] }) : /*#__PURE__*/ Q(Z.Fragment, { children: ae }, _);
});
process.env.NODE_ENV !== "production" && (hm.displayName = "MenuTrigger");
function gm(e, t) {
	let n = _i(), [r, i] = Z.useState(!1);
	return rn(() => {
		e && t === "trigger-hover" ? (i(!0), n.start(500, () => {
			i(!1);
		})) : e || (n.clear(), i(!1));
	}, [
		e,
		t,
		n
	]), r;
}
// ../../node_modules/@base-ui/react/separator/Separator.mjs
var _m = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { className: n, render: r, orientation: i = "horizontal", style: a, ...o } = e;
	return ga("div", e, {
		state: { orientation: i },
		ref: t,
		props: [{
			role: "separator",
			"aria-orientation": i
		}, o]
	});
});
process.env.NODE_ENV !== "production" && (_m.displayName = "Separator");
// ../../node_modules/@base-ui/react/menu/submenu-trigger/MenuSubmenuTrigger.mjs
var eh = { "aria-expanded": void 0 }, th = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, label: a, id: o, nativeButton: c = !1, openOnHover: l = !0, delay: u = 100, closeDelay: d = 0, disabled: f = !1, ...p } = e, m = sm();
	if (!m?.parentMenu) throw Error(process.env.NODE_ENV === "production" ? he(37) : "Base UI: <Menu.SubmenuTrigger> must be placed in <Menu.SubmenuRoot>.");
	let h = M({
		guess: !0,
		label: a
	}), g = of(), { store: _ } = cf(), v = ti(o), y = _.useState("open"), b = _.useState("floatingRootContext"), x = _.useState("floatingTreeRoot"), S = _.useState("triggerPopupId", v), C = us(v, _), w = X((e) => {
		C(e), e !== null && _.select("open") && _.select("activeTriggerId") == null && _.update({
			activeTriggerId: v ?? null,
			activeTriggerElement: e,
			closeDelay: d
		});
	}), T = Z.useRef(null), E = Z.useCallback((e) => {
		T.current = e, _.set("activeTriggerElement", e);
	}, [_]);
	rn(() => (w(T.current), () => w(null)), [
		w,
		v,
		_
	]), _.useSyncedValue("closeDelay", d);
	let D = m.parentMenu, O = _.useState("disabled"), k = D.useState("disabled"), A = f || O || k;
	process.env.NODE_ENV !== "production" && Z.useEffect(() => {
		let e = T.current;
		if (e && s(e) && !A) {
			let e = oc.captureOwnerStack?.() || "";
			nn(`A disabled element was detected on <Menu.SubmenuTrigger>. To properly disable the trigger, use the \`disabled\` prop on the component instead of setting it on the rendered element.${e}`);
		}
	});
	let j = D.useState("itemProps"), N = D.useState("isActive", h.index), P = Z.useMemo(() => ({
		type: "submenu-trigger",
		setActive() {
			D.select("highlightItemOnHover") && D.set("activeIndex", h.index);
		}
	}), [D, h.index]), { getItemProps: F, itemRef: I } = hf({
		closeOnClick: !1,
		disabled: A,
		highlighted: N,
		id: v,
		store: _,
		typingRef: D.context.typingRef,
		nativeButton: c,
		itemMetadata: P,
		nodeId: g?.context.nodeId
	}), L = _.useState("hoverEnabled"), R = on(b, {
		enabled: L && l && !A,
		handleClose: pt({ blockPointerEvents: !0 }),
		mouseOnly: !0,
		move: !0,
		restMs: u,
		delay: {
			open: u,
			close: d
		},
		shouldOpen: u > 0 ? () => D.select("allowMouseEnter") : void 0,
		triggerElementRef: T,
		externalTree: x,
		isClosing: () => _.select("transitionStatus") === "ending",
		guardStaleOpen: !0
	}), z = ie(b, {
		enabled: !A,
		event: "mousedown",
		toggle: !l,
		ignoreMouse: l,
		stickIfOpen: !1
	}).reference ?? er, B = _.useState("triggerProps", !0);
	delete B.id;
	let V = {
		disabled: A,
		highlighted: N,
		open: y
	}, H = _.useState("openMethod"), U = _.useState("lastOpenChangeReason") === "list-navigation" || H === "keyboard";
	return ga("div", e, {
		state: V,
		stateAttributesMapping: mt,
		props: [
			z,
			R,
			B,
			j,
			y && U && mo ? eh : void 0,
			{
				"aria-controls": S,
				tabIndex: y || N ? 0 : -1,
				onBlur() {
					N && D.set("activeIndex", null);
				}
			},
			p,
			F
		],
		ref: [
			t,
			h.ref,
			I,
			w,
			E
		]
	});
});
process.env.NODE_ENV !== "production" && (th.displayName = "MenuSubmenuTrigger");
// ../ui-foundation/src/lib/adopted/ActionMenu.tsx
function nh({ options: e, disabled: t, portalContainer: n, collisionBoundary: r, owner: i, selectionMode: a }) {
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
			className: Y("pc-action-menu-item", e.className),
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
		}, l = e.link && !c.disabled ? /* @__PURE__ */ Q(ap, {
			className: c.className,
			"data-pc-ui": "",
			"data-pc-control-ramp": "",
			"data-variant": e.theme,
			"data-theme": e.theme,
			"data-selected": e.selected ? "true" : void 0,
			closeOnClick: e.closeOnSelect ?? !0,
			render: e.link,
			children: s
		}) : a === "single" && e.selected !== void 0 ? /* @__PURE__ */ $(gp, {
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
				children: /* @__PURE__ */ Q(_p, { children: /* @__PURE__ */ Q(ua, {
					strokeWidth: nt,
					size: 16,
					"aria-hidden": "true"
				}) })
			}), s]
		}) : e.selected === void 0 ? /* @__PURE__ */ Q(ip, {
			...c,
			closeOnClick: e.closeOnSelect ?? !0,
			children: s
		}) : /* @__PURE__ */ $(tp, {
			...c,
			checked: e.selected,
			closeOnClick: e.closeOnSelect ?? !0,
			children: [/* @__PURE__ */ Q("span", {
				"data-pc-ui": "",
				className: "pc-action-menu-check",
				children: /* @__PURE__ */ Q(np, { children: /* @__PURE__ */ Q(ua, {
					strokeWidth: nt,
					size: 16,
					"aria-hidden": "true"
				}) })
			}), s]
		}), u = (e) => {
			let o = /* @__PURE__ */ Q(nh, {
				options: e,
				disabled: t,
				portalContainer: n,
				collisionBoundary: r,
				owner: i,
				selectionMode: a
			});
			return a === "single" ? /* @__PURE__ */ Q(pp, {
				value: e.find((e) => e.selected)?.id ?? "",
				children: o
			}) : o;
		};
		return /* @__PURE__ */ $(hc, { children: [
			o > 0 && e.separatorBefore && /* @__PURE__ */ Q(_m, {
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
				children: [e.renderSubmenu || e.children?.length ? /* @__PURE__ */ $(lm, { children: [/* @__PURE__ */ $(th, {
					...c,
					children: [s, /* @__PURE__ */ Q(cr, {
						"data-pc-ui": "",
						strokeWidth: nt,
						"aria-hidden": "true",
						className: "pc-action-menu-chevron"
					})]
				}), /* @__PURE__ */ Q(lp, {
					container: n ?? void 0,
					children: /* @__PURE__ */ Q(up, {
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
						children: /* @__PURE__ */ Q(op, {
							"data-pc-ui": "",
							"data-pc-control-ramp": "",
							"data-pc-menu-owner": i,
							className: "pc-action-menu pc-popup-motion pc-inverted-menu",
							"aria-label": typeof e.label == "string" ? e.label : void 0,
							children: e.renderSubmenu ? e.renderSubmenu(u) : u(e.children ?? [])
						})
					})
				})] }) : l, e.trailingAction && /* @__PURE__ */ Q(ip, {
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
function rh({ id: e, options: t = [], header: n, selectionMode: r, trigger: a, onOpenChange: o, isOpen: s, disabled: c, align: l = "start", widthMode: u = "content", lockPlacementWhileOpen: d, labelledBy: f, className: p, anchorRef: m, usePortal: h = !1, portalContainer: _, focusOnOpen: v = !1, onRequestClose: y, theme: b, side: x }) {
	let S = no(), C = or(), w = _ ?? C, T = ul(null), E = il((e) => {
		T.current = e;
	}, []), D = ul(null), [O, k] = dl(null), A = il((e) => {
		D.current = e, k(e?.parentElement ?? null);
	}, []), j = w ?? (h ? S : O), M = ul(null), N = ul(null), P = sl(), F = ul(!1), I = ul(!1);
	ol(() => {
		F.current = !1, s || (I.current = !1);
	}, [s]);
	let [L, R] = dl(null), z = il(() => {
		F.current || (F.current = !0, o?.(!1), y?.());
	}, [o, y]), B = dr(s, z) && t.length > 0, V = i({
		open: B,
		onClose: y,
		anchorRef: m,
		popup: M,
		container: w,
		usePortal: h,
		menuOwner: P
	}), H = il(() => m?.current ?? T.current ?? D.current?.parentElement ?? null, [m]), { side: U, resolveAnchor: ee } = g({
		open: B && d === !0,
		anchor: H,
		popup: L,
		boundary: h ? w : null,
		lockPlacement: d
	}), W = il((e) => {
		M.current = e, R(e);
	}, []);
	return ol(() => {
		if (!B) return;
		let e = H()?.ownerDocument, t = H(), n = e?.activeElement;
		n instanceof HTMLElement && t?.contains(n) && n.matches("button,[role=button]") ? N.current = n : t?.matches("button,[role=button]") ? N.current = t : N.current = t?.querySelector("button[aria-haspopup]") ?? (n instanceof HTMLElement ? n : null);
	}, [
		B,
		v,
		H
	]), /* @__PURE__ */ $(cm, {
		open: B,
		modal: !1,
		onOpenChange: (e, t) => {
			(a || t.reason !== "sibling-open") && (e ? o?.(!0) : t.reason === "outside-press" && t.event.target instanceof Node && H()?.contains(t.event.target) || z());
		},
		children: [
			a && /* @__PURE__ */ Q(hm, {
				ref: E,
				render: a
			}),
			/* @__PURE__ */ Q("span", {
				"data-pc-ui": "",
				ref: A,
				style: { display: "contents" }
			}),
			/* @__PURE__ */ Q(lp, {
				container: h ? w ?? S ?? void 0 : D,
				children: /* @__PURE__ */ Q(up, {
					"data-pc-ui": "",
					anchor: d ? ee : H,
					side: x ?? (d ? U : "bottom"),
					align: l,
					sideOffset: 4,
					collisionPadding: 8,
					collisionBoundary: w ?? "clipping-ancestors",
					collisionAvoidance: !d || x ? {
						side: "flip",
						align: "shift",
						fallbackAxisSide: "end"
					} : {
						side: "none",
						align: "shift",
						fallbackAxisSide: "none"
					},
					positionMethod: h && !w ? "fixed" : "absolute",
					className: "pc-action-menu-positioner",
					children: /* @__PURE__ */ $(op, {
						"data-pc-ui": "",
						"data-pc-control-ramp": "",
						ref: W,
						id: e,
						"aria-labelledby": f,
						"data-dropdown-menu-owner": f,
						"data-pc-menu-owner": P,
						"data-theme": b,
						onFocus: (e) => {
							v && !I.current && (I.current = !0, e.target === e.currentTarget && e.currentTarget.querySelector("[role^=\"menuitem\"]:not([data-disabled])")?.focus());
						},
						finalFocus: () => {
							let e = M.current, t = e?.ownerDocument.activeElement;
							if (t instanceof HTMLElement && t !== e?.ownerDocument.body && t !== N.current && !e?.contains(t)) return !1;
							let n = N.current;
							return n?.isConnected && !n.closest("[hidden], [inert]") ? n : !1;
						},
						onPointerDownCapture: V,
						onKeyDownCapture: V,
						className: Y("pc-action-menu pc-popup-motion pc-inverted-menu", u === "anchor" ? "w-[var(--anchor-width)]" : "min-w-[min(max(12rem,var(--anchor-width)),var(--available-width))]", p),
						children: [n && /* @__PURE__ */ $(ml, { children: [/* @__PURE__ */ Q("div", {
							"data-pc-ui": "",
							className: "pc-action-menu-heading",
							children: n
						}), /* @__PURE__ */ Q(_m, {
							"data-pc-ui": "",
							className: "pc-action-menu-separator"
						})] }), r === "single" ? /* @__PURE__ */ Q(pp, {
							value: t.find((e) => e.selected)?.id ?? "",
							children: /* @__PURE__ */ Q(nh, {
								options: t,
								disabled: c,
								portalContainer: j,
								collisionBoundary: w,
								owner: P,
								selectionMode: "single"
							})
						}) : /* @__PURE__ */ Q(nh, {
							options: t,
							disabled: c,
							portalContainer: j,
							collisionBoundary: w,
							owner: P
						})]
					})
				})
			})
		]
	});
}
// ../ui-foundation/src/lib/DropdownListItem.tsx
var ih = to("pc-menu-option-action absolute end-1 top-1/2 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-[var(--pc-radius-lg)]", "cursor-pointer", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--pc-resolved-theme-foreground)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--pc-resolved-theme-surface)]", "forced-colors:focus-visible:outline-solid forced-colors:focus-visible:outline-2 forced-colors:focus-visible:outline-offset-2 forced-colors:focus-visible:outline-[CanvasText]", "disabled:cursor-not-allowed disabled:text-[var(--pc-color-foreground-muted)]"), ah = nl(function({ wrapperAs: e = "div", wrapperId: t, wrapperRole: n, wrapperAriaSelected: r, wrapperAriaDisabled: i, label: o, description: s, leading: c, trailing: l, selected: u = !1, highlighted: d = !1, disabled: f = !1, suppressDisabledCursor: p = !1, theme: m, role: h, ariaSelected: g, onClick: _, onMouseEnter: v, trailingAction: y, className: x }, S) {
	let C = e, w = nc(m), T = nc(y?.theme ?? m), E = Y(b, y ? "pe-10" : void 0, p ? "disabled:cursor-default" : void 0, x);
	return tl(C, {
		"data-pc-ui": "",
		id: t,
		role: n,
		"aria-selected": r,
		"aria-disabled": i,
		className: a
	}, /* @__PURE__ */ $(ml, { children: [/* @__PURE__ */ Q("button", {
		"data-pc-ui": "",
		ref: S,
		type: "button",
		role: h,
		"aria-selected": g,
		disabled: f,
		"data-pc-control-ramp": "",
		"data-theme": w,
		"data-highlighted": d ? "" : void 0,
		"data-selected": u ? "true" : void 0,
		"data-disabled": f ? "true" : void 0,
		className: E,
		onClick: _,
		onMouseEnter: v,
		children: /* @__PURE__ */ Q(ae, {
			leading: c,
			label: o,
			description: s,
			trailing: l
		})
	}), y ? /* @__PURE__ */ Q("button", {
		"data-pc-ui": "",
		type: "button",
		"data-pc-control-ramp": "",
		role: y.role,
		"aria-label": y.ariaLabel,
		disabled: f || y.disabled,
		"data-theme": T,
		"data-disabled": f || y.disabled ? "true" : void 0,
		className: ih,
		onClick: y.onClick,
		children: /* @__PURE__ */ Q("span", {
			"data-pc-ui": "",
			className: "flex h-4 w-4 items-center justify-center",
			children: y.icon
		})
	}) : null] }));
});
// ../ui-foundation/src/lib/adopted/AnchoredOverlay.tsx
function oh({ open: e, onClose: t, anchorRef: n, portalContainer: r, usePortal: a = !1, align: o, side: s, widthMode: c, lockPlacementWhileOpen: l, id: u, role: d, labelledBy: f, initialFocus: p = !1, theme: m, className: h, onKeyDown: _, children: v }) {
	let y = st(), b = e && y;
	ol(() => {
		e && !y && t?.();
	}, [
		e,
		y,
		t
	]);
	let x = no(), S = or(), C = r ?? S, w = ul(null), T = ul(null), [E, D] = dl(null), k = i({
		open: b,
		onClose: t,
		anchorRef: n,
		popup: T,
		container: C,
		usePortal: a
	}), A = il(() => n?.current ?? w.current?.parentElement, [n]), { side: M, resolveAnchor: N } = g({
		open: b,
		anchor: A,
		popup: E,
		boundary: a ? C : null,
		lockPlacement: l
	}), P = il((e) => {
		T.current = e, D(e);
	}, []), F = /* @__PURE__ */ Q(re, {
		"data-pc-ui": "",
		anchor: N,
		side: s ?? M,
		collisionAvoidance: s ? {
			side: "flip",
			align: "shift",
			fallbackAxisSide: "end"
		} : {
			side: "none",
			align: "shift",
			fallbackAxisSide: "none"
		},
		align: o,
		sideOffset: 8,
		collisionPadding: 12,
		collisionBoundary: C ?? "clipping-ancestors",
		positionMethod: a && !C ? "fixed" : "absolute",
		className: "z-[2200] isolate",
		children: /* @__PURE__ */ Q(O, {
			"data-pc-ui": "",
			ref: P,
			id: u,
			role: d,
			"aria-labelledby": f,
			"data-dropdown-menu-owner": f,
			"data-theme": m,
			initialFocus: p,
			finalFocus: !0,
			onKeyDown: _,
			onPointerDownCapture: k,
			onMouseDownCapture: k,
			onTouchStartCapture: k,
			onKeyDownCapture: k,
			className: Y("max-h-[var(--available-height)] max-w-[var(--available-width)]", c === "anchor" ? "w-[var(--anchor-width)] min-w-0" : "min-w-[min(max(12rem,var(--anchor-width)),var(--available-width))]", h),
			children: v
		})
	});
	return /* @__PURE__ */ $(j, {
		open: b,
		modal: !1,
		onOpenChange: (e, r) => {
			if (e) return;
			let i = r.event.target;
			r.reason === "outside-press" && i instanceof Node && n?.current?.contains(i) || t?.();
		},
		children: [/* @__PURE__ */ Q("span", {
			"data-pc-ui": "",
			ref: w,
			style: { display: "contents" }
		}), /* @__PURE__ */ Q(se, {
			"data-pc-ui": "",
			container: a ? C ?? x ?? void 0 : w,
			children: F
		})]
	});
}
// ../ui-foundation/src/lib/DropdownMenu.tsx
function sh(e) {
	return e.renderContent === void 0 && (e.menuRole ?? "menu") === "menu" ? /* @__PURE__ */ Q(rh, { ...e }) : /* @__PURE__ */ Q(ch, { ...e });
}
function ch({ id: e, options: t = [], renderContent: n, isOpen: r, theme: i, disabled: a = !1, align: o = "start", side: s, widthMode: c = "content", lockPlacementWhileOpen: l = !1, menuRole: u = "menu", labelledBy: d, className: f, anchorRef: p, usePortal: m = !1, portalContainer: h = null, focusOnOpen: g = !1, onRequestClose: _ }) {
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
	return /* @__PURE__ */ Q(oh, {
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
		theme: nc(i),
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
		className: Y(J, f),
		children: w ?? t.map((e, t) => {
			let n = e.trailingAction, r = e.id ?? String(t);
			return /* @__PURE__ */ Q(ah, {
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
// ../ui-foundation/src/lib/layout/contentFooterLayout.ts
var lh = "flex max-h-full min-h-0 min-w-0 flex-col", uh = "min-h-0 min-w-0 flex-[0_1_auto]", dh = "min-h-0 min-w-0 max-h-[50%] shrink-0 overflow-y-auto overscroll-y-contain";
to("z-10 shrink-0 border-t border-[var(--pc-color-border)] bg-[var(--pc-resolved-theme-surface)]", "px-[var(--pc-space-workspace-action-rail-inline-inset,var(--pc-resolved-space-inset-spacious,1rem))]", "py-[var(--pc-space-workspace-action-rail-block-inset,var(--pc-resolved-space-inset,0.75rem))]");
var fh = to("flex shrink-0 flex-wrap items-center justify-end", "gap-[var(--pc-resolved-space-inline-gap,0.5rem)]"), ph = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (ph.displayName = "AccordionRootContext");
function mh() {
	let e = Z.useContext(ph);
	if (e === void 0) throw Error(process.env.NODE_ENV === "production" ? he(10) : "Base UI: AccordionRootContext is missing. Accordion parts must be placed within <Accordion.Root>.");
	return e;
}
// ../../node_modules/@base-ui/react/accordion/root/AccordionRoot.mjs
var hh = { value: () => null }, gh = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: r, disabled: i = !1, hiddenUntilFound: a, keepMounted: o, loopFocus: s, onValueChange: c, multiple: u = !1, orientation: d = "vertical", value: f, defaultValue: p, style: m, ...h } = e, g = p ?? pn;
	/* istanbul ignore else -- `process.env.NODE_ENV` is a build-time constant under test */
	process.env.NODE_ENV !== "production" && Z.useEffect(() => {
		a && o === !1 && nn("The `keepMounted={false}` prop on `Accordion.Root` is ignored when `hiddenUntilFound` is enabled, since panels must remain mounted while closed.");
	}, [a, o]);
	let _ = Z.useRef([]), [v, y] = G({
		controlled: f,
		default: g,
		name: "Accordion",
		state: "value"
	}), b = X((e, t, n) => {
		if (!u) {
			let t = v[0] === e ? [] : [e];
			if (c?.(t, n), n.isCanceled) return;
			y(t);
		} else if (t) {
			let t = v.slice();
			if (t.push(e), c?.(t, n), n.isCanceled) return;
			y(t);
		} else {
			let t = v.filter((t) => t !== e);
			if (c?.(t, n), n.isCanceled) return;
			y(t);
		}
	}), x = Z.useMemo(() => ({
		value: v,
		disabled: i,
		orientation: d
	}), [
		v,
		i,
		d
	]), S = Z.useMemo(() => ({
		disabled: i,
		handleValueChange: b,
		hiddenUntilFound: a ?? !1,
		keepMounted: o ?? !1,
		state: x,
		value: v
	}), [
		i,
		b,
		a,
		o,
		x,
		v
	]), C = ga("div", e, {
		state: x,
		ref: t,
		props: h,
		stateAttributesMapping: hh
	});
	return /*#__PURE__*/ Q(ph.Provider, {
		value: S,
		children: /*#__PURE__*/ Q(l, {
			elementsRef: _,
			children: C
		})
	});
});
process.env.NODE_ENV !== "production" && (gh.displayName = "AccordionRoot");
// ../../node_modules/@base-ui/react/collapsible/root/useCollapsibleRoot.mjs
function _h(e) {
	let { open: t, defaultOpen: n = !1, onOpenChange: r, disabled: i } = e, [a, o] = G({
		controlled: t,
		default: n,
		name: "Collapsible",
		state: "open"
	}), { mounted: s, setMounted: c, transitionStatus: l } = ho(a, !0, !0), u = ti(), [d, f] = Z.useState(), p = d === null ? void 0 : d ?? u, m = X((e) => {
		let t = !a, n = ls(ut, e.nativeEvent);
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
var eg = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (eg.displayName = "CollapsibleRootContext");
function tg() {
	let e = Z.useContext(eg);
	if (e === void 0) throw Error(process.env.NODE_ENV === "production" ? he(15) : "Base UI: CollapsibleRootContext is missing. Collapsible parts must be placed within <Collapsible.Root>.");
	return e;
}
// ../../node_modules/@base-ui/react/accordion/item/AccordionItemContext.mjs
var ng = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (ng.displayName = "AccordionItemContext");
function rg() {
	let e = Z.useContext(ng);
	if (e === void 0) throw Error(process.env.NODE_ENV === "production" ? he(9) : "Base UI: AccordionItemContext is missing. Accordion parts must be placed within <Accordion.Item>.");
	return e;
}
var ig = ra, ag = "data-panel-open", og = { "data-open": "" }, sg = { "data-closed": "" }, cg = { open(e) {
	return e ? { [ag]: "" } : null;
} }, lg = { open(e) {
	return e ? og : sg;
} }, ug = "data-index", dg = {
	...lg,
	index: (e) => ({ [ug]: String(e) }),
	...ir,
	value: () => null
}, fg = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { className: n, disabled: r = !1, onOpenChange: i, render: a, value: o, style: s, ...c } = e, { ref: l, index: u } = M(), d = sr(t, l), { disabled: f, handleValueChange: p, state: m, value: h } = mh(), g = ti(), _ = o ?? g, v = r || f, y = h.indexOf(_) !== -1, b = X((e, t) => {
		i?.(e, t), t.isCanceled || p(_, e, t);
	}), x = _h({
		open: y,
		onOpenChange: b,
		disabled: v
	}), S = Z.useMemo(() => ({
		open: x.open,
		disabled: x.disabled,
		transitionStatus: x.transitionStatus
	}), [
		x.open,
		x.disabled,
		x.transitionStatus
	]), C = Z.useMemo(() => ({
		...x,
		onOpenChange: b,
		state: S
	}), [
		x,
		S,
		b
	]), w = Z.useMemo(() => ({
		...m,
		hidden: !y && !x.mounted,
		index: u,
		disabled: v,
		open: y
	}), [
		x.mounted,
		v,
		u,
		y,
		m
	]), T = ti(), [E, D] = Z.useState(), O = E === null ? void 0 : E ?? T, k = Z.useMemo(() => ({
		defaultTriggerId: T,
		open: y,
		state: w,
		setTriggerId: D,
		triggerId: O
	}), [
		T,
		y,
		w,
		D,
		O
	]), A = ga("div", e, {
		state: w,
		ref: d,
		props: c,
		stateAttributesMapping: dg
	});
	return /*#__PURE__*/ Q(eg.Provider, {
		value: C,
		children: /*#__PURE__*/ Q(ng.Provider, {
			value: k,
			children: A
		})
	});
});
process.env.NODE_ENV !== "production" && (fg.displayName = "AccordionItem");
// ../../node_modules/@base-ui/react/accordion/header/AccordionHeader.mjs
var pg = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, ...a } = e, { state: o } = rg();
	return ga("h3", e, {
		state: o,
		ref: t,
		props: a,
		stateAttributesMapping: dg
	});
});
process.env.NODE_ENV !== "production" && (pg.displayName = "AccordionHeader");
// ../../node_modules/@base-ui/react/accordion/trigger/AccordionTrigger.mjs
var mg = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { disabled: n, className: r, id: i, render: a, nativeButton: o = !0, style: s, ...c } = e, { panelId: l, open: u, handleTrigger: d, disabled: f } = tg(), { getButtonProps: p, buttonRef: m } = eo({
		disabled: n || f,
		focusableWhenDisabled: !0,
		native: o
	}), { defaultTriggerId: h, state: g, setTriggerId: _ } = rg(), v = i || void 0, y = v ?? h;
	return rn(() => (_((e) => v ?? (e === null ? void 0 : e)), () => {
		_((e) => e === v ? null : e);
	}), [v, _]), ga("button", e, {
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
		stateAttributesMapping: cg
	});
});
process.env.NODE_ENV !== "production" && (mg.displayName = "AccordionTrigger");
// ../../node_modules/@base-ui/react/collapsible/panel/useCollapsiblePanel.mjs
var hg = {
	height: void 0,
	width: void 0
};
function gg(e) {
	let { externalRef: t, hiddenUntilFound: n, id: r, keepMounted: i, mounted: a, onOpenChange: o, open: s, setMounted: c, setOpen: l, transitionStatus: u } = e, d = Z.useRef(null), f = Z.useRef(null), [p, m] = Z.useState(hg), h = Z.useRef(hg), g = Z.useRef(!1), _ = Z.useRef(s), v = Z.useRef(!1), [y, b] = Z.useState(!1), x = Z.useRef(null), S = sr(t, d), C = as(s), w = sa(d), T = !s && !a, E = y ? "idle" : u, D = s && (_.current || v.current), O = !s && a && f.current === "css-animation" && p.height === void 0 && p.width === void 0 ? h.current : p, k = n && T && f.current !== "css-animation", A = X((e, t = !0) => {
		t && (h.current = e), m(e);
	}), j = X(() => {
		x.current?.(), x.current = null;
	}), M = X((e) => {
		j(), x.current = () => {
			x.current = null, e();
		};
	}), N = X(() => {
		s && a && f.current === "css-animation" && (v.current = !0);
	});
	rn(() => {
		y && u !== "starting" && b(!1);
	}, [y, u]), Z.useEffect(() => () => {
		N(), j();
	}, [N, j]), rn(() => {
		let e = d.current;
		if (!e) return;
		!s && x.current && j();
		let t = e_(e, D);
		if (f.current = t, s && u === "idle" && _.current && t === "css-animation") {
			h.current = _g(e);
			return;
		}
		if (s && u === "starting") {
			let n = g.current;
			if (g.current = !1, t === "none") {
				A(_g(e)), b(!0);
				return;
			}
			if (t === "css-transition") {
				let t = r_(e);
				if (A(_g(e)), !n) return t;
				let r = n_(e, "transition-duration", "0s");
				return M(r), b(!0), t;
			}
			A(_g(e));
			let r = n_(e, "animation-name", "none");
			if (!n) {
				r();
				return;
			}
			let i = n_(e, "animation-duration", "0s");
			r(), M(i), b(!0);
			return;
		}
		if (!s && a && (u === "idle" || u === "starting")) {
			if (_.current = !1, v.current = !1, t === "none") {
				A(hg, !1), c(!1);
				return;
			}
			A(_g(e));
			return;
		}
		if (u !== "ending") return;
		if (t === "none") {
			c(!1);
			return;
		}
		let n = _g(e);
		n.height > 0 || n.width > 0 ? (A(n), t === "css-animation" && n_(e, "animation-name", "none")()) : c(!1);
	}, [
		a,
		s,
		j,
		A,
		c,
		M,
		D,
		u
	]), na({
		enabled: s && a && E === "idle",
		open: !0,
		ref: d,
		onComplete() {
			s && A(hg, !1);
		}
	}), Z.useEffect(() => {
		if (s || !a || E !== "ending" || !d.current) return;
		let e = new AbortController(), t = -1;
		function n() {
			C.current || (c(!1), A(hg, !1));
		}
		return t = pi.request(() => {
			w(n, e.signal);
		}), () => {
			pi.cancel(t), e.abort();
		};
	}, [
		C,
		a,
		s,
		E,
		w,
		A,
		c
	]), rn(() => {
		let e = d.current;
		e && n && T && e.setAttribute("hidden", "until-found");
	}, [T, n]), Z.useEffect(function() {
		let e = d.current;
		if (e) return io(e, "beforematch", function(e) {
			let t = ls(hn, e);
			o(!0, t), t.isCanceled || (g.current = !0, l(!0));
		});
	}, [o, l]);
	let P = i || n || a || s;
	return {
		height: O.height,
		props: {
			...k ? { [ig]: "" } : void 0,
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
function _g(e) {
	return {
		height: e.scrollHeight,
		width: e.scrollWidth
	};
}
function e_(e, t) {
	let n = ri(e).getComputedStyle(e), r = (n.animationName.split(",").map((e) => e.trim()).some((e) => e !== "" && e !== "none") || t) && t_(n.animationDuration), i = t_(n.transitionDuration);
	return r && i ? 
	/* istanbul ignore else -- `process.env.NODE_ENV` is a build-time constant under test */
	(process.env.NODE_ENV !== "production" && nn("CSS transitions and CSS animations both detected on Collapsible or Accordion panel.", "Only one of either animation type should be used."), "css-transition") : i ? "css-transition" : r ? "css-animation" : "none";
}
function t_(e) {
	return e.split(",").map((e) => e.trim()).some((e) => e !== "" && Number.parseFloat(e) > 0);
}
function n_(e, t, n) {
	let r = e.style.getPropertyValue(t), i = e.style.getPropertyPriority(t);
	return e.style.setProperty(t, n), () => {
		r === "" ? e.style.removeProperty(t) : e.style.setProperty(t, r, i);
	};
}
function r_(e) {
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
	let r = pi.request(n);
	return () => {
		pi.cancel(r), n();
	};
}
// ../../node_modules/@base-ui/react/accordion/panel/AccordionPanelCssVars.mjs
var i_ = "--accordion-panel-height", a_ = "--accordion-panel-width", o_ = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { className: n, hiddenUntilFound: r, keepMounted: i, id: a, render: o, style: s, ...c } = e, { hiddenUntilFound: l, keepMounted: u } = mh(), { defaultPanelId: d, mounted: f, onOpenChange: p, open: m, setMounted: h, setOpen: g, setPanelIdState: _, transitionStatus: v } = tg(), y = r ?? l, b = i ?? u, x = a || void 0, S = a ?? d;
	process.env.NODE_ENV !== "production" && Z.useEffect(() => {
		i === !1 && y && nn("The `keepMounted={false}` prop on an `Accordion.Panel` is ignored when `hiddenUntilFound` is enabled on the panel or root, since the panel must remain mounted while closed.");
	}, [y, i]), rn(() => (_((e) => x ?? (e === null ? void 0 : e)), () => {
		_((e) => e === x ? null : e);
	}), [x, _]);
	let { height: C, props: w, ref: T, shouldPreventOpenAnimation: E, shouldRender: D, transitionStatus: O, width: k } = gg({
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
	}), { state: A, triggerId: j } = rg(), M = {
		...A,
		transitionStatus: O
	}, N = ln(s, M), P = ga("div", {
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
					[i_]: C === void 0 ? "auto" : `${C}px`,
					[a_]: k === void 0 ? "auto" : `${k}px`
				}
			},
			c,
			N ? { style: N } : void 0,
			E ? { style: { animationName: "none" } } : void 0
		],
		stateAttributesMapping: dg
	});
	return D ? P : null;
});
process.env.NODE_ENV !== "production" && (o_.displayName = "AccordionPanel");
// ../ui-foundation/src/lib/adopted/AccordionParts.ts
var s_ = "gap-6 p-4 text-start text-sm font-medium", c_ = "pt-0 pb-4", l_ = {
	Root: function({ className: e, ...t }) {
		return tl(gh, {
			"data-slot": "accordion",
			"data-pc-ui": "",
			...t,
			className: (t) => Y("overflow-hidden rounded-[var(--pc-radius-2xl)] border border-[var(--pc-color-border)] flex w-full flex-col", typeof e == "function" ? e(t) : e)
		});
	},
	Item: function({ className: e, ...t }) {
		return tl(fg, {
			"data-slot": "accordion-item",
			"data-pc-ui": "",
			...t,
			className: (t) => Y("bg-[var(--pc-color-accordion-item-background,var(--pc-color-panel-background,transparent))] data-open:bg-[var(--pc-color-accordion-item-background,var(--pc-color-panel-background,color-mix(in_srgb,var(--pc-resolved-theme-muted-background)_50%,transparent)))] not-last:border-b border-[var(--pc-color-panel-border,var(--pc-color-border))]", typeof e == "function" ? e(t) : e)
		});
	},
	Header: function({ className: e, ...t }) {
		return tl(pg, {
			"data-pc-ui": "",
			...t,
			className: (t) => Y("flex", typeof e == "function" ? e(t) : e)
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
		return tl(mg, {
			...i,
			...r,
			className: (t) => Y("**:data-[slot=accordion-trigger-icon]:text-[var(--pc-color-foreground-muted)] hover:underline **:data-[slot=accordion-trigger-icon]:ms-auto **:data-[slot=accordion-trigger-icon]:size-4 group/accordion-trigger relative flex flex-1 items-start justify-between border border-transparent transition-colors duration-[var(--pc-motion-duration-control,100ms)] motion-reduce:transition-none outline-none aria-disabled:pointer-events-none aria-disabled:opacity-50", s_, typeof e == "function" ? e(t) : e),
			children: tl(hc, null, t, n && tl(aa, {
				strokeWidth: 1.5,
				...a,
				className: "pointer-events-none shrink-0 group-aria-expanded/accordion-trigger:hidden"
			}), n && tl(is, {
				strokeWidth: 1.5,
				...a,
				className: "pointer-events-none hidden shrink-0 group-aria-expanded/accordion-trigger:inline"
			}))
		});
	},
	Panel: function({ className: e, ...t }) {
		return tl(o_, {
			"data-slot": "accordion-content",
			"data-pc-ui": "",
			...t,
			className: (t) => Y("px-4 text-sm overflow-hidden data-[starting-style]:h-0 data-[ending-style]:h-0 h-[var(--accordion-panel-height)] transition-[height] duration-[var(--pc-motion-duration-disclosure,160ms)] ease-[var(--pc-motion-ease-reveal)] motion-reduce:transition-none", typeof e == "function" ? e(t) : e)
		});
	}
}, u_ = (e) => ({
	variant: e.variant ?? "neutral",
	appearance: e.appearance === "plain" ? "ghost" : e.appearance,
	chrome: e.appearance !== "plain",
	size: e.size ?? "md",
	alignment: e.alignment ?? "start",
	layout: e.layout ?? "row"
});
function d_({ children: e, attributes: t, layout: n = "row", alignment: r = "start" }) {
	return /* @__PURE__ */ Q("ul", {
		"data-pc-ui": "",
		...t,
		"data-layout": n,
		className: to("flex min-w-0 gap-x-6 gap-y-2 font-medium", n === "stack" ? "flex-col" : "flex-wrap", r === "centre" && "justify-center text-center", r === "end" && "justify-end text-end", r === "start" && "text-start"),
		children: e
	});
}
function f_({ children: e, className: t, ...n }) {
	return /* @__PURE__ */ Q(sc, {
		render: /* @__PURE__ */ Q("li", {
			"data-pc-ui": "",
			...n
		}),
		className: Y("m-0 w-auto max-w-full gap-0 break-words border-0 p-0 text-inherit font-medium leading-snug", t),
		children: e
	});
}
// ../../node_modules/@base-ui/react/internals/composite/constants.mjs
var p_ = "data-composite-item-active";
// ../../node_modules/@base-ui/react/internals/composite/root/useCompositeRoot.mjs
function m_(e) {
	let { loopFocus: t = !0, orientation: n = "both", grid: r, onLoop: i, direction: a, highlightedIndex: o, onHighlightedIndexChange: l, rootRef: u, enableHomeAndEndKeys: f = !1, stopEventPropagation: p, disabledIndices: m, modifierKeys: h = pn } = e, [g, v] = Z.useState(0), y = r != null, b = Z.useRef(null), x = sr(b, u), C = Z.useRef([]), T = Z.useRef(!1), E = Z.useRef(null), O = o ?? g, k = X((e, t = !1) => {
		if (E.current = C.current[e] ?? null, (l ?? v)(e), t) {
			let t = C.current[e];
			_(b.current, t, a, n);
		}
	}), A = X((e) => {
		if (e.size === 0) return;
		if (T.current) {
			let e = C.current, t = e.indexOf(E.current);
			if (t === -1) {
				let t = e[O];
				!t || fe(e, O, m) ? k(h_(e, m)) : E.current = t;
			} else t !== O && k(t);
			return;
		}
		T.current = !0;
		let t = Array.from(e.keys()), r = t.find((e) => e?.hasAttribute("data-composite-item-active")) ?? null, i = r ? e.get(r)?.index ?? -1 : -1;
		if (i !== -1) k(i);
		else if (fe(t, O, m)) {
			let e = es(t, { disabledIndices: m });
			ar(t, e) || k(e);
		}
		_(b.current, r, a, n);
	});
	rn(() => {
		if (m == null || o != null || !T.current) return;
		let e = C.current;
		if (fe(e, O, m)) {
			let t = es(e, { disabledIndices: m });
			ar(e, t) || k(t);
		}
	}, [
		m,
		o,
		O,
		C,
		k
	]);
	let j = X((e, t, n) => i ? i(e, t, n, C) : n), M = X((e) => {
		let o = e.key === "Home" || e.key === "End";
		if (!ee.has(e.key) || !f && o || g_(e, h) || !b.current) return;
		let l = a === "rtl", u = l ? w : c, g = l ? c : w, _ = n === "vertical" ? S : u, v = n === "vertical" ? d : g, x = os(e.nativeEvent);
		if (x != null && D(x) && !s(x)) {
			let t = x.selectionStart, n = x.selectionEnd, r = x.value;
			if (t == null || e.shiftKey || t !== n || e.key !== v && t < r.length || e.key !== _ && t > 0) return;
		}
		let T = O, E = oi(C, m), A = ci(C, m);
		r != null && (T = r({
			disabledIndices: m,
			elementsRef: C,
			event: e,
			highlightedIndex: O,
			loopFocus: t,
			maxIndex: A,
			minIndex: E,
			onLoop: j,
			orientation: n,
			rtl: l
		}));
		let M = n !== "vertical" && e.key === u || n !== "horizontal" && e.key === "ArrowDown", N = n !== "vertical" && e.key === g || n !== "horizontal" && e.key === "ArrowUp";
		f && (e.key === "Home" ? T = E : e.key === "End" && (T = A)), T === O && (M || N) && (t && T === A && M ? (T = E, i && (T = i(e, O, T, C))) : t && T === E && N ? (T = A, i && (T = i(e, O, T, C))) : T = es(C.current, {
			startingIndex: T,
			decrement: N,
			disabledIndices: m
		})), T !== O && !ar(C.current, T) && (p && e.stopPropagation(), (y || o || M || N) && e.preventDefault(), k(T, !0), queueMicrotask(() => {
			C.current[T]?.focus();
		}));
	});
	return {
		props: {
			ref: x,
			onFocus(e) {
				let t = b.current, n = os(e.nativeEvent);
				t && n != null && D(n) && n.setSelectionRange(0, n.value.length);
			},
			onKeyDown: M
		},
		highlightedIndex: O,
		onHighlightedIndexChange: k,
		elementsRef: C,
		onMapChange: A,
		relayKeyboardEvent: M
	};
}
function h_(e, t) {
	let n = -1;
	for (let r = 0; r < e.length; r += 1) {
		let i = e[r];
		if (i && !fe(e, r, t)) {
			if (i.hasAttribute("data-composite-item-active")) return r;
			n === -1 && (n = r);
		}
	}
	return Math.max(n, 0);
}
function g_(e, t) {
	for (let n of E) if (!t.includes(n) && e.getModifierState(n)) return !0;
	return !1;
}
// ../../node_modules/@base-ui/react/internals/composite/root/CompositeRoot.mjs
function __(e) {
	let { render: t, className: n, style: r, refs: i = pn, props: a = pn, state: o = er, stateAttributesMapping: s, highlightedIndex: c, onHighlightedIndexChange: u, orientation: d, grid: f, loopFocus: p, onLoop: m, enableHomeAndEndKeys: h, onMapChange: g, stopEventPropagation: _ = !0, rootRef: v, disabledIndices: y, modifierKeys: b, highlightItemOnHover: x = !1, tag: S = "div", ...C } = e, { props: w, highlightedIndex: T, onHighlightedIndexChange: E, elementsRef: D, onMapChange: O, relayKeyboardEvent: k } = m_({
		grid: f,
		loopFocus: p,
		onLoop: m,
		orientation: d,
		highlightedIndex: c,
		onHighlightedIndexChange: u,
		rootRef: v,
		stopEventPropagation: _,
		enableHomeAndEndKeys: h,
		direction: pr(),
		disabledIndices: y,
		modifierKeys: b
	}), A = ga(S, e, {
		state: o,
		ref: i,
		props: [
			w,
			...a,
			C
		],
		stateAttributesMapping: s
	}), j = Z.useMemo(() => ({
		highlightedIndex: T,
		onHighlightedIndexChange: E,
		highlightItemOnHover: x,
		relayKeyboardEvent: k
	}), [
		T,
		E,
		x,
		k
	]);
	return /*#__PURE__*/ Q(tr.Provider, {
		value: j,
		children: /*#__PURE__*/ Q(l, {
			elementsRef: D,
			onMapChange: (e) => {
				g?.(e), O(e);
			},
			children: A
		})
	});
}
Object.keys(N);
function e1(e, t) {
	return e.matches(":disabled") ? !1 : !t || e.form === t || e.form === null && !e.hasAttribute("form");
}
// ../../node_modules/@base-ui/react/fieldset/root/FieldsetRootContext.mjs
var t1 = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (t1.displayName = "FieldsetRootContext");
function n1(e = !1) {
	let t = Z.useContext(t1);
	if (!t && !e) throw Error(process.env.NODE_ENV === "production" ? he(86) : "Base UI: FieldsetRootContext is missing. Fieldset parts must be placed within <Fieldset.Root>.");
	return t;
}
// ../../node_modules/@base-ui/react/radio-group/RadioGroupContext.mjs
var r1 = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (r1.displayName = "RadioGroupContext");
// ../../node_modules/@base-ui/react/radio-group/RadioGroup.mjs
var i1 = [T], a1 = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: r, disabled: i, readOnly: a, required: o, onValueChange: s, value: c, defaultValue: l, form: u, name: d, inputRef: f, id: p, style: m, ...h } = e, { setTouched: g, setFocused: _, validationMode: y, name: b, disabled: x, state: S, validation: C, setDirty: w, setFilled: T, validityData: E } = K(), { labelId: D } = A(), { clearErrors: O, elementRef: k } = V(), j = n1(!0), M = x || i, N = b ?? d, P = ti(p), [F, I] = G({
		controlled: c,
		default: l,
		name: "RadioGroup",
		state: "value"
	}), [L, R] = Z.useState(!1), z = X((e, t) => {
		s?.(e, t), t.isCanceled || I(e);
	}), B = C.getInputControl, H = Z.useMemo(() => ({ get current() {
		return B();
	} }), [B]), ee = Z.useRef(null), W = Z.useRef(null);
	function ne(e) {
		let t;
		return f && (typeof f == "function" ? t = f(e) : f.current = e), ee.current = e, t;
	}
	let re = X((e) => {
		if (!e || e.disabled) return;
		W.current ||= e;
		let t = ee.current, n = e.checked || t == null || t.disabled ? ne(e) : void 0;
		return () => {
			W.current === e && (W.current = null), ee.current === e ? n ? (n(), ee.current = null) : ne(null) : n?.();
		};
	}), q = X(() => {
		let e = k.current;
		if (!e) return F ?? null;
		for (let t of C.registeredInputs.keys()) if (t.checked && e1(t, e)) return F ?? null;
		return null;
	});
	te(H, P, F ?? null, q, !M, d), v(F, () => {
		O(N), w(F !== E.initialValue), T(F != null), C.change(F);
		let e = W.current;
		F == null && e && !e.disabled && ne(e);
	});
	let J = D ?? j?.legendId, ie = {
		...S,
		disabled: M ?? !1,
		required: o ?? !1,
		readOnly: a ?? !1
	}, ae = Z.useMemo(() => ({
		checkedValue: F,
		disabled: M,
		form: u,
		validation: C,
		name: N,
		readOnly: a,
		registerInputRef: re,
		required: o,
		setCheckedValue: z,
		setTouched: R,
		touched: L
	}), [
		F,
		M,
		u,
		C,
		N,
		a,
		re,
		o,
		z,
		R,
		L
	]), oe = {
		id: p,
		role: "radiogroup",
		"aria-required": o || void 0,
		"aria-disabled": M || void 0,
		"aria-readonly": a || void 0,
		"aria-labelledby": J,
		onFocus() {
			_(!0);
		},
		onBlur(e) {
			fo(e.currentTarget, e.relatedTarget) || (g(!0), _(!1), y === "onBlur" && C.commit(F));
		},
		onKeyDownCapture(e) {
			e.key.startsWith("Arrow") && (R(!0), _(!0));
		}
	};
	return /*#__PURE__*/ Q(r1.Provider, {
		value: ae,
		children: /*#__PURE__*/ Q(__, {
			render: n,
			className: r,
			style: m,
			state: ie,
			props: [
				oe,
				h,
				(e) => C.getValidationProps(M ?? !1, e)
			],
			refs: [t],
			stateAttributesMapping: U,
			enableHomeAndEndKeys: !1,
			modifierKeys: i1
		})
	});
});
process.env.NODE_ENV !== "production" && (a1.displayName = "RadioGroup");
// ../../node_modules/@base-ui/react/radio/root/RadioRootDataAttributes.mjs
var o1 = "data-checked", s1 = "data-unchecked", c1 = {
	checked(e) {
		return e ? { [o1]: "" } : { [s1]: "" };
	},
	...ir,
	...U
}, l1 = /*#__PURE__*/ Z.createContext({ disabled: !1 });
process.env.NODE_ENV !== "production" && (l1.displayName = "FieldItemContext");
function u1() {
	return Z.useContext(l1);
}
// ../../node_modules/@base-ui/react/internals/labelable-provider/useAriaLabelledBy.mjs
function d1(e, t, n, r = !0, i) {
	let [a, o] = Z.useState(), s = ti(i ? `${i}-label` : void 0), c = e ?? t ?? a;
	return rn(() => {
		let i = e || t || !r ? void 0 : function(e, t) {
			let n = f1(e);
			if (n) return !n.id && t && (n.id = t), n.id || void 0;
		}(n.current, s);
		a !== i && o(i);
	}), c;
}
function f1(e) {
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
var p1 = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (p1.displayName = "RadioRootContext");
// ../../node_modules/@base-ui/react/radio/root/RadioRoot.mjs
var m1 = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: r, disabled: i = !1, readOnly: a = !1, required: o = !1, "aria-labelledby": s, value: c, inputRef: l, nativeButton: u = !1, id: d, style: f, ...p } = e, m = Z.useContext(r1), { disabled: h, readOnly: g, required: _, form: v, checkedValue: y, touched: b = !1, validation: x, name: S, setCheckedValue: C = lt, setTouched: w = lt, registerInputRef: T = lt } = m ?? {}, { setTouched: E, setFilled: D, state: O, disabled: k } = K(), j = u1(), { labelId: M, getDescriptionProps: N } = A(), P = k || j.disabled || h || i, I = g || a, L = _ || o, z = v, B = m ? y === c : c === "", V = Z.useRef(null), H = Z.useRef(null), U = x?.registerInput, ee = Z.useCallback((e) => U?.(e, {
		controlRef: V,
		value: void 0
	}), [U]), W = sr(l, H, T, ee);
	rn(() => {
		H.current?.checked && D(!0);
	}, [D]), rn(() => {
		H.current && T(P && B ? null : H.current);
	}, [
		B,
		P,
		T
	]);
	let te = ti(), ne = F({ id: d }), G = u ? void 0 : ne, re = {
		role: "radio",
		"aria-checked": B,
		"aria-labelledby": d1(s, M, H, !u, G),
		[p_]: B ? "" : void 0,
		id: u ? ne : te,
		onKeyDown(e) {
			e.key === "Enter" && e.preventDefault();
		},
		onClick(e) {
			if (e.defaultPrevented || P || I) return;
			e.preventDefault();
			let t = H.current;
			t && dn(t, e);
		},
		onFocus(e) {
			e.defaultPrevented || P || I || !b || (H.current?.click(), w(!1));
		}
	}, { getButtonProps: q, buttonRef: J } = eo({
		disabled: P,
		native: u,
		composite: !1
	}), ie = {
		type: "radio",
		ref: W,
		form: z,
		id: G,
		name: S,
		tabIndex: -1,
		style: S ? ma : ts,
		"aria-hidden": !0,
		...c === void 0 ? er : { value: R(c) },
		disabled: P,
		checked: B,
		required: L,
		readOnly: I,
		onChange(e) {
			if (e.nativeEvent.defaultPrevented || P || I || c === void 0) return;
			let t = ls(hn, e.nativeEvent);
			C(c, t), t.isCanceled || E(!0);
		},
		onClick(e) {
			e.stopPropagation();
		},
		onFocus() {
			V.current?.focus();
		}
	}, ae = Z.useMemo(() => ({
		...O,
		required: L,
		disabled: P,
		readOnly: I,
		checked: B
	}), [
		O,
		P,
		I,
		B,
		L
	]), oe = ae, se = m !== void 0, ce = [
		t,
		V,
		J
	], le = [
		re,
		p,
		q,
		N,
		x ? (e) => x.getValidationProps(P, e) : er
	], ue = ga("span", e, {
		enabled: !se,
		state: ae,
		ref: ce,
		props: le,
		stateAttributesMapping: c1
	});
	return /*#__PURE__*/ $(p1.Provider, {
		value: oe,
		children: [se ? /*#__PURE__*/ Q(dm, {
			tag: "span",
			render: n,
			className: r,
			style: f,
			state: ae,
			refs: ce,
			props: le,
			stateAttributesMapping: c1
		}) : ue, /*#__PURE__*/ Q("input", {
			...ie,
			suppressHydrationWarning: !0
		})]
	});
});
process.env.NODE_ENV !== "production" && (m1.displayName = "RadioRoot");
// ../ui-foundation/src/lib/adopted/useElementDirection.ts
var h1 = /* @__PURE__ */ new WeakMap();
function g1(e, t) {
	let n = h1.get(e);
	n || (n = /* @__PURE__ */ new Set(), h1.set(e, n), queueMicrotask(() => {
		let t = h1.get(e);
		h1.delete(e);
		let n = [...t ?? []].flatMap((e) => e() ?? []);
		n.length && gl(() => {
			n.forEach((e) => {
				e();
			});
		});
	})), n.add(t);
}
function _1(e) {
	let [t, n] = dl("ltr"), r = ul("ltr");
	return rt(() => {
		let t = e && "current" in e ? e.current : e, i = t?.ownerDocument.defaultView;
		if (!t || !i) return;
		let a = !0, o = () => {
			if (!a) return;
			let e = i.getComputedStyle(t).direction, o = t.closest("[dir]")?.getAttribute("dir"), s = (e || o) === "rtl" ? "rtl" : "ltr";
			if (s !== r.current) return () => {
				a && (r.current = s, n(s));
			};
		}, s = () => {
			g1(t.ownerDocument, o);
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
			a = !1, h1.get(t.ownerDocument)?.delete(o), l.disconnect(), t.ownerDocument.removeEventListener("load", c, !0);
		};
	}, [e]), t;
}
// ../ui-foundation/src/lib/useSlidingIndicator.ts
function e0({ activeKey: e, dependencies: t = [] }) {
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
var t0 = 2, n0 = 8, r0 = 120, i0 = "relative inline-block min-w-0 max-w-full align-top", a0 = to("relative inline-flex max-w-full items-center rounded-[var(--pc-radius-full)]", "border border-[var(--pc-color-switcher-border,var(--pc-color-border-weaker))] bg-transparent p-1", "flex-nowrap"), o0 = a0, s0 = to("overflow-x-auto scroll-fade-x overflow-y-hidden", "[scrollbar-width:thin] [scrollbar-color:var(--pc-color-depth-3,var(--pc-palette-divider))_transparent]", "[&::-webkit-scrollbar]:h-[6px]", "[&::-webkit-scrollbar-track]:bg-transparent", "[&::-webkit-scrollbar-thumb]:bg-[var(--pc-color-depth-3,var(--pc-palette-divider))]", "[&::-webkit-scrollbar-thumb]:rounded-[var(--pc-radius-full)]"), c0 = to(a0, "overflow-hidden"), l0 = to(a0, "pointer-events-none fixed left-[-9999px] top-[-9999px] z-[-1] w-max max-w-none overflow-visible opacity-0"), u0 = {
	default: "md",
	compact: "sm"
}, d0 = {
	"2xs": "gap-0.5",
	xs: "gap-0.5",
	sm: "gap-1",
	md: "gap-1",
	lg: "gap-1",
	xl: "gap-1"
}, f0 = {
	"2xs": to("h-4 w-4 p-0 text-[0.6875rem]", "[&_svg]:h-2.5 [&_svg]:w-2.5"),
	xs: to("h-5 w-5 p-0.5 text-xs", "[&_svg]:h-3 [&_svg]:w-3"),
	sm: to("h-6 w-6 p-0.5 text-sm", "[&_svg]:h-3.5 [&_svg]:w-3.5"),
	md: to("h-7 w-7 p-1 text-sm", "[&_svg]:h-4 [&_svg]:w-4"),
	lg: to("h-8 w-8 p-1 text-base", "[&_svg]:h-[18px] [&_svg]:w-[18px]"),
	xl: to("h-9 w-9 p-1.5 text-lg", "[&_svg]:h-5 [&_svg]:w-5")
}, p0 = {
	"2xs": "h-2.5 w-2.5",
	xs: "h-3 w-3",
	sm: "h-3.5 w-3.5",
	md: "h-4 w-4",
	lg: "h-[18px] w-[18px]",
	xl: "h-5 w-5"
}, m0 = {
	"2xs": "h-2.5 w-2.5",
	xs: "h-3 w-3",
	sm: "h-3.5 w-3.5",
	md: "h-4 w-4",
	lg: "h-[18px] w-[18px]",
	xl: "h-5 w-5"
}, h0 = {
	"2xs": "h-5 w-5 p-0 text-[0.6875rem]",
	xs: "h-5 w-5 p-0 text-xs",
	sm: "h-7 w-7 p-0 text-sm",
	md: "h-8 w-8 p-0 text-base",
	lg: "h-9 w-9 p-0 text-base",
	xl: "h-10 w-10 p-0 text-lg"
}, g0 = hs, _0 = (e, t = !1) => to(di(e.base, t), ...fi.map((n) => e[n] && ds(e[n], t, n))), ev = to("relative z-10 inline-flex items-center justify-center rounded-[var(--pc-radius-full)] font-medium transition-colors whitespace-nowrap leading-none cursor-pointer disabled:cursor-not-allowed [font-variant-numeric:tabular-nums]", "focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--pc-color-border)] focus-visible:ring-offset-[var(--pc-resolved-theme-surface)]", "focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-[var(--pc-color-input-focus-ring)]", "forced-colors:focus-visible:outline-[CanvasText]"), tv = (e) => {
	e.target instanceof Element && e.target.closest("[role=\"radio\"]") || e.preventBaseUIHandler();
}, nv = "relative z-10 inline-flex min-w-0 cursor-pointer items-center gap-0.5 rounded-[var(--pc-radius-full)] pr-1.5", rv = "text-[var(--pc-resolved-theme-foreground)]", iv = "text-[var(--pc-color-foreground-muted)] hover:[background:var(--pc-color-border-weakest)]", av = "[background:var(--pc-color-switcher-indicator,var(--pc-resolved-theme-action-background))] data-[theme=secondary]:[background:var(--pc-color-switcher-indicator,var(--pc-resolved-theme-surface))]", ov = (e) => typeof e == "string" || typeof e == "number", sv = (e) => ov(e) ? String(e) : Array.isArray(e) ? e.map((e) => sv(e)).join(" ") : "", cv = (e, t) => e === "danger" ? to(t ? "text-inherit" : "text-[var(--pc-resolved-context-foreground)]", "hover:[background:var(--pc-resolved-context-tinted-hover)] hover:text-[var(--pc-resolved-context-foreground)]") : to(t ? "text-inherit" : "text-[var(--pc-color-foreground-muted)]", "hover:[background:var(--pc-resolved-theme-surface)]"), lv = ({ hostNode: e, probeExpandedWidth: t }) => {
	let n = Math.ceil(e.clientWidth), r = Math.ceil(e.parentElement?.clientWidth ?? 0);
	return t ? Math.max(n, r) : n > 0 && r > 0 ? Math.min(n, r) : r > 0 ? r : n;
};
function uv({ options: e, value: t, onChange: n, variant: r = "default", size: i, disabled: a = !1, allowReselect: o = !1, className: s, optionClassName: c, activeOptionClassName: l, inactiveOptionClassName: u, ariaLabel: d, navigation: f, overflowBehaviour: p = "dropdown", overflowMode: m = "auto", skeleton: h = !1 }) {
	let g = rs(i ?? u0[r], u0[r]), _ = nc("secondary"), [v, y] = dl(!1), [b, x] = dl(!1), [S, C] = dl(() => p !== "dropdown" || m !== "auto"), [w, T] = dl(!1), E = ul(null), D = _1(E), O = ul(null), k = ul(null), A = ul(null), j = ul(null), M = ul(null), N = ul(null), P = ul(!1), F = ul(p !== "dropdown" || m !== "auto"), { setContainerNode: I, registerOption: L, indicator: R } = e0({
		activeKey: t,
		dependencies: [
			e,
			g,
			!!f
		]
	});
	ol(() => {
		P.current = b;
	}, [b]), ol(() => {
		F.current = S;
	}, [S]);
	let z = il(() => {
		M.current !== null && (window.clearTimeout(M.current), M.current = null);
	}, []), V = il((e, t = {}) => {
		let { immediate: n = !1 } = t, r = () => {
			N.current = null, x((t) => t === e ? t : (t && !e && T(!1), e)), C(!0);
		};
		n || !F.current ? (z(), r()) : e === P.current ? (N.current = null, z()) : (N.current = e, z(), M.current = window.setTimeout(() => {
			M.current = null, N.current !== null && r();
		}, r0));
	}, [z]);
	ol(() => () => {
		z();
	}, [z]);
	let U = il((e) => {
		E.current = e;
	}, []), ee = il((e) => {
		k.current = e, A.current = null, I(e);
	}, [I]), te = il((e) => {
		k.current = e, A.current = e, I(null);
	}, [I]), ne = il(() => {
		if (p === "scroll" || m === "full") {
			z(), N.current = null, T(!1), x(!1), C(!0);
			return;
		}
		if (m === "collapsed") {
			z(), N.current = null, x(!0), C(!0);
			return;
		}
		let e = E.current, t = j.current;
		if (!e || !t) return;
		let n = Math.ceil(t.scrollWidth), r = P.current, i = lv({
			hostNode: e,
			probeExpandedWidth: r
		});
		if (i <= 0 || n <= 0) return;
		let a = r ? n > i - n0 : n > i + t0;
		V(a);
	}, [
		V,
		z,
		p,
		m
	]), G = b;
	m === "collapsed" ? G = !0 : m === "full" && (G = !1);
	let K = p === "dropdown" && G;
	cl(() => {
		let e = O.current, t = E.current;
		if (!e || e.isConnected || !t) return;
		let n = !1;
		return queueMicrotask(() => {
			if (n || !t.isConnected || O.current !== e) return;
			let r = t.ownerDocument;
			r.activeElement && r.activeElement !== r.body || (K ? t.querySelector("[data-switcher-mode=\"collapsed\"] button[aria-haspopup=\"menu\"]:not(:disabled)") : t.querySelector("[role=\"radio\"][aria-checked=\"true\"]:not(:disabled)") ?? t.querySelector("[role=\"radio\"]:not(:disabled)"))?.focus({ preventScroll: !0 });
		}), () => {
			n = !0;
		};
	}, [K]);
	let re = p === "dropdown" && m === "auto" && !S;
	ol(() => {
		if (!a) return;
		let e = requestAnimationFrame(() => {
			T(!1);
		});
		return () => {
			cancelAnimationFrame(e);
		};
	}, [a]), cl(() => {
		if (p === "scroll") return;
		let e = null, t = () => {
			e !== null && cancelAnimationFrame(e), e = requestAnimationFrame(() => {
				e = null, a && T(!1), ne();
			});
		};
		t();
		let n = typeof ResizeObserver == "function" ? new ResizeObserver(() => {
			t();
		}) : null;
		if (n) {
			let e = /* @__PURE__ */ new Set(), t = (t) => {
				t && !e.has(t) && (e.add(t), n.observe(t));
			}, r = E.current;
			t(r), t(k.current), t(j.current), t(r?.parentElement ?? null), t(r?.parentElement?.parentElement ?? null);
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
		f,
		c,
		l,
		u,
		e,
		t,
		s,
		p,
		m,
		g,
		a,
		ne
	]);
	let q = K && !a && w, J = Y(rv, l), ie = Y(iv, u), ae = Y("pointer-events-none absolute rounded-[var(--pc-radius-full)]", av, v ? "transition-[top,left,width,height] duration-[var(--pc-motion-duration-disclosure,160ms)] ease-[var(--pc-motion-ease-reveal)]" : "transition-none"), oe = f?.canGoPrevious ?? !0, se = f?.canGoNext ?? !0, ce = Y(ev, _0(g, !0), "z-20 shrink-0 disabled:opacity-50", ie, f?.buttonClassName), le = ll(() => e.find((e) => e.value === t) ?? null, [e, t]), ue = ll(() => le ? ov(le.label) ? le.label : le.ariaLabel ?? le.label : null, [le]), de = to("inline-flex shrink-0 items-center justify-center text-current", lo(p0, g), "[&>svg]:h-full [&>svg]:w-full"), fe = (e, t) => t ? /* @__PURE__ */ $(ml, { children: [/* @__PURE__ */ Q("span", {
		"data-pc-ui": "",
		className: de,
		children: t
	}), e] }) : e, pe = ll(() => e.map((e) => {
		let r = e.value === t, i = e.disabled === !0, s = r && !o, c = e.trailingAction, l = ov(e.label) ? e.label : e.ariaLabel ?? e.label;
		return {
			id: e.value,
			label: l,
			icon: e.leadingIcon,
			theme: r ? "neutral" : void 0,
			selected: r,
			disabled: i || s,
			suppressDisabledCursor: s && !i,
			onSelect: () => {
				a || i || s || (v || y(!0), n(e.value));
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
		v,
		n,
		e,
		t
	]), me = Y(i0, at, !h && re && "invisible pointer-events-none", a ? "opacity-60 pointer-events-none" : "", s), he = Y(o0, p === "scroll" ? s0 : "overflow-hidden", lo(d0, g)), ge = Y(c0, lo(d0, g)), _e = Y(l0, lo(d0, g)), et = Y(ev, _0(g), c, J, av, "z-20 min-w-0 flex-1 justify-start gap-2 px-3"), tt = Y(ev, lo(h0, g), ie, "z-20 shrink-0"), nt = sl(), rt = `${nt}-menu`, it = (t) => {
		a || e.length === 0 || (t.currentTarget.focus({ preventScroll: !0 }), T(!0));
	}, ot = (t) => {
		a || e.length === 0 || (t.currentTarget.focus({ preventScroll: !0 }), T((e) => !e));
	}, st = /* @__PURE__ */ $("div", {
		"data-pc-ui": "",
		"aria-hidden": !0,
		ref: j,
		className: _e,
		"data-switcher-measurement": "true",
		children: [
			f && /* @__PURE__ */ Q("button", {
				"data-pc-ui": "",
				type: "button",
				tabIndex: -1,
				disabled: a || !oe,
				className: ce,
				children: f.previousIcon ?? "<"
			}),
			e.map(({ value: e, label: n, leadingIcon: r, disabled: i, trailingAction: o }) => {
				let s = e === t, l = !!o, u = s ? J : ie, d = l ? u : void 0, f = l ? void 0 : u, p = Y(ev, _0(g), lo(g0, g), c, r ? "gap-2" : void 0, l ? "min-w-0 flex-auto bg-transparent pr-0.5" : void 0, f, i ? "opacity-50 cursor-not-allowed" : ""), m = Y(nv, d, i ? "opacity-50" : void 0), h = Y(ev, lo(f0, g), "shrink-0 rounded-[inherit] bg-transparent", cv(o?.theme, s), o?.disabled ? "opacity-50 cursor-not-allowed" : void 0);
				return o ? /* @__PURE__ */ $("div", {
					"data-pc-ui": "",
					className: m,
					"data-theme": s ? _ : void 0,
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
			f && /* @__PURE__ */ Q("button", {
				"data-pc-ui": "",
				type: "button",
				tabIndex: -1,
				disabled: a || !se,
				className: ce,
				children: f.nextIcon ?? ">"
			})
		]
	});
	if (h) {
		let t = Y(ev, _0(g), lo(g0, g), c, "cursor-default"), n = Y(ev, _0(g, !0), f?.buttonClassName, "cursor-default");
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
					f && /* @__PURE__ */ Q("div", {
						"data-pc-ui": "",
						className: n,
						children: /* @__PURE__ */ Q(W, { className: "h-4 w-4 rounded-full" })
					}),
					e.map(({ value: e, label: n }) => {
						let r = sv(n).trim().length;
						return /* @__PURE__ */ Q("div", {
							"data-pc-ui": "",
							className: t,
							children: /* @__PURE__ */ Q(W, {
								className: "h-3 rounded-full",
								style: { width: `${String(Math.max(4, Math.min(r, 14)))}ch` }
							})
						}, e);
					}),
					f && /* @__PURE__ */ Q("div", {
						"data-pc-ui": "",
						className: n,
						children: /* @__PURE__ */ Q(W, { className: "h-4 w-4 rounded-full" })
					})
				]
			})
		});
	}
	return /* @__PURE__ */ $("div", {
		"data-pc-ui": "",
		ref: U,
		className: me,
		"data-switcher-host": "true",
		onFocusCapture: (e) => {
			e.target instanceof HTMLElement && (O.current = e.target);
		},
		onBlurCapture: (e) => {
			if (e.currentTarget.contains(e.relatedTarget)) return;
			if (e.relatedTarget) {
				O.current = null;
				return;
			}
			let t = e.target;
			queueMicrotask(() => {
				O.current === t && t.isConnected && t.ownerDocument.activeElement !== t && (O.current = null);
			});
		},
		children: [K ? /* @__PURE__ */ $("div", {
			"data-pc-ui": "",
			role: "group",
			"aria-label": d,
			className: ge,
			ref: te,
			"data-switcher-mode": "collapsed",
			children: [
				f && /* @__PURE__ */ Q("button", {
					"data-pc-ui": "",
					type: "button",
					"aria-label": f.previousAriaLabel ?? "Previous",
					disabled: a || !oe,
					className: ce,
					onClick: () => {
						!a && oe && (v || y(!0), f.onPrevious());
					},
					children: f.previousIcon ?? "<"
				}),
				/* @__PURE__ */ Q("button", {
					"data-pc-ui": "",
					id: nt,
					type: "button",
					"aria-haspopup": "menu",
					"aria-expanded": q,
					"aria-controls": rt,
					"aria-label": d,
					disabled: a || e.length === 0,
					className: et,
					"data-theme": _,
					onClick: it,
					children: /* @__PURE__ */ $("span", {
						"data-pc-ui": "",
						className: "flex min-w-0 flex-1 items-center gap-2 text-left",
						children: [le?.leadingIcon ? /* @__PURE__ */ Q("span", {
							"data-pc-ui": "",
							className: de,
							children: le.leadingIcon
						}) : null, /* @__PURE__ */ Q("span", {
							"data-pc-ui": "",
							className: "min-w-0 truncate",
							children: ue
						})]
					})
				}),
				/* @__PURE__ */ Q("button", {
					"data-pc-ui": "",
					type: "button",
					"aria-label": "Toggle options",
					"aria-haspopup": "menu",
					"aria-expanded": q,
					"aria-controls": rt,
					disabled: a || e.length === 0,
					className: tt,
					onClick: ot,
					children: /* @__PURE__ */ Q("span", {
						"data-pc-ui": "",
						className: Y(H({ isOpen: q }), lo(m0, g), "inline-flex items-center justify-center [&>svg]:h-full [&>svg]:w-full"),
						children: /* @__PURE__ */ Q(B, {})
					})
				}),
				f && /* @__PURE__ */ Q("button", {
					"data-pc-ui": "",
					type: "button",
					"aria-label": f.nextAriaLabel ?? "Next",
					disabled: a || !se,
					className: ce,
					onClick: () => {
						!a && se && (v || y(!0), f.onNext());
					},
					children: f.nextIcon ?? ">"
				}),
				/* @__PURE__ */ Q(sh, {
					id: rt,
					options: pe,
					selectionMode: "single",
					isOpen: q,
					align: "start",
					widthMode: "content",
					usePortal: !0,
					anchorRef: A,
					labelledBy: nt,
					onRequestClose: () => {
						T(!1);
					}
				})
			]
		}) : /* @__PURE__ */ Q(ou, {
			direction: D,
			children: /* @__PURE__ */ $(a1, {
				"data-pc-ui": "",
				value: t,
				disabled: a,
				onValueChange: (e) => {
					y(!0), n(e);
				},
				onKeyDownCapture: tv,
				onKeyDown: tv,
				"aria-label": d,
				className: he,
				ref: ee,
				"data-switcher-mode": "full",
				children: [
					R.ready && /* @__PURE__ */ Q("div", {
						"data-pc-ui": "",
						"aria-hidden": !0,
						className: ae,
						"data-theme": _,
						style: {
							top: R.top,
							left: R.left,
							width: R.width,
							height: R.height
						}
					}),
					f && /* @__PURE__ */ Q("button", {
						"data-pc-ui": "",
						type: "button",
						"aria-label": f.previousAriaLabel ?? "Previous",
						disabled: a || !oe,
						className: ce,
						onClick: () => {
							!a && oe && (v || y(!0), f.onPrevious());
						},
						children: f.previousIcon ?? "<"
					}),
					e.map(({ value: e, label: r, leadingIcon: i, disabled: s, ariaLabel: l, trailingAction: u }) => {
						let d = e === t, f = d ? _ : void 0, p = !!u, m = d ? J : ie, h = p ? m : void 0, b = p ? void 0 : m, x = Y(ev, _0(g), lo(g0, g), c, i ? "gap-2" : void 0, p ? "min-w-0 flex-auto bg-transparent pr-0.5" : void 0, b, s ? "opacity-50 cursor-not-allowed" : ""), S = Y(nv, h, a || s ? "opacity-50 cursor-not-allowed" : void 0), C = Y(ev, lo(f0, g), "shrink-0 rounded-[inherit] bg-transparent", cv(u?.theme, d), u?.disabled ? "opacity-50 cursor-not-allowed" : void 0), w = () => {
							d && !o || a || s || (v || y(!0), n(e));
						}, T = {
							onClick: () => {
								d && o && w();
							},
							onKeyDown: (e) => {
								e.key === "Enter" && (e.preventDefault(), e.currentTarget.click());
							}
						};
						return u ? /* @__PURE__ */ $("div", {
							"data-pc-ui": "",
							ref: L(e),
							className: S,
							"data-theme": f,
							onClick: (e) => {
								e.target instanceof Element && !e.target.closest("button") && e.currentTarget.querySelector("[role=\"radio\"]")?.click();
							},
							children: [/* @__PURE__ */ Q(m1, {
								value: e,
								disabled: a || s,
								nativeButton: !0,
								render: /* @__PURE__ */ Q("button", {
									"data-pc-ui": "",
									type: "button",
									role: "radio",
									"aria-checked": d,
									"aria-label": l,
									disabled: a || s,
									className: x,
									...T,
									children: fe(r, i)
								})
							}), /* @__PURE__ */ Q("button", {
								"data-pc-ui": "",
								type: "button",
								"aria-label": u.ariaLabel,
								"data-semantic-tone": u.theme,
								disabled: a || u.disabled,
								className: C,
								onClick: (e) => {
									e.preventDefault(), e.stopPropagation(), a || u.disabled || u.onSelect?.();
								},
								children: u.icon
							})]
						}, e) : /* @__PURE__ */ Q(m1, {
							value: e,
							disabled: a || s,
							nativeButton: !0,
							render: /* @__PURE__ */ Q("button", {
								"data-pc-ui": "",
								type: "button",
								role: "radio",
								"aria-checked": d,
								"aria-label": l,
								disabled: a || s,
								className: x,
								"data-theme": f,
								ref: L(e),
								...T,
								children: fe(r, i)
							})
						}, e);
					}),
					f && /* @__PURE__ */ Q("button", {
						"data-pc-ui": "",
						type: "button",
						"aria-label": f.nextAriaLabel ?? "Next",
						disabled: a || !se,
						className: ce,
						onClick: () => {
							!a && se && (v || y(!0), f.onNext());
						},
						children: f.nextIcon ?? ">"
					})
				]
			})
		}), st]
	});
}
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
	let s = st() && e, c = ul(/* @__PURE__ */ new Map());
	return rt(() => {
		if (s) for (let [e, [t, n]] of c.current) e.isConnected ? (e.scrollTop = t, e.scrollLeft = n) : c.current.delete(e);
	}, [s]), /* @__PURE__ */ Q(ec, {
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
	if (!e && t === void 0) throw Error(process.env.NODE_ENV === "production" ? he(27) : "Base UI: DialogRootContext is missing. Dialog parts must be placed within <Dialog.Root>.");
	return t;
}
// ../../node_modules/@base-ui/react/dialog/backdrop/DialogBackdrop.mjs
var hv = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, forceRender: a = !1, ...o } = e, s = mv(), c = s.useState("open"), l = s.useState("nested"), u = s.useState("mounted"), d = {
		open: c,
		transitionStatus: s.useState("transitionStatus")
	};
	return ga("div", e, {
		state: d,
		ref: [s.context.backdropRef, t],
		stateAttributesMapping: mr,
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
	let { render: n, className: r, style: i, id: a, ...o } = e, s = mv(), c = ti(a);
	return s.useSyncedValueWithCleanup("descriptionElementId", c), ga("p", e, {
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
	if (e === void 0) throw Error(process.env.NODE_ENV === "production" ? he(26) : "Base UI: <Dialog.Portal> is missing.");
	return e;
}
// ../../node_modules/@base-ui/react/dialog/popup/DialogPopupCssVars.mjs
var ty = "--nested-dialogs", ny = "data-nested-dialog-open", ry = {
	..._t,
	...ir,
	nestedDialogOpen(e) {
		return e ? { [ny]: "" } : null;
	}
}, iy = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, finalFocus: a, initialFocus: o, ...s } = e, c = mv(), l = c.useState("descriptionElementId"), u = c.useState("disablePointerDismissal"), d = c.useState("floatingRootContext"), f = c.useState("popupProps"), p = c.useState("modal"), m = c.useState("mounted"), h = c.useState("nested"), g = c.useState("nestedOpenDialogCount"), _ = c.useState("open"), v = c.useState("openMethod"), y = c.useState("titleElementId"), b = c.useState("transitionStatus"), S = c.useState("role"), C = d.useState("floatingId");
	ey(), na({
		open: _,
		ref: c.context.popupRef,
		onComplete() {
			_ && c.context.onOpenChangeComplete?.(!0);
		}
	});
	let w = o === void 0 ? co(c.context.popupRef) : o, T = g > 0, E = c.useStateSetter("popupElement"), D = ga("div", e, {
		state: {
			open: _,
			nested: h,
			transitionStatus: b,
			nestedDialogOpen: T
		},
		props: [
			f,
			{
				id: C,
				"aria-labelledby": y,
				"aria-describedby": l,
				role: S,
				...ue,
				hidden: !m,
				onKeyDown(e) {
					ee.has(e.key) && e.stopPropagation();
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
	return /*#__PURE__*/ Q(x, {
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
		children: /*#__PURE__*/ $(_n, {
			ref: t,
			...r,
			children: [a && o === !0 && /*#__PURE__*/ Q(C, {
				ref: i.context.internalBackdropRef,
				inert: oe(!s)
			}), e.children]
		})
	}) : null;
});
process.env.NODE_ENV !== "production" && (ay.displayName = "DialogPortal");
// ../../node_modules/@base-ui/react/dialog/root/useDialogRoot.mjs
function oy({ store: e, parentContext: t, isDrawer: r }) {
	let i = e.useState("open"), a = e.useState("disablePointerDismissal"), o = e.useState("modal"), s = e.useState("popupElement"), c = e.useState("floatingRootContext"), [l, u] = Z.useState(0), [d, f] = Z.useState(0), p = l === 0, m = ea(c, {
		outsidePressEvent() {
			return e.context.internalBackdropRef.current || e.context.backdropRef.current ? "intentional" : {
				mouse: o === "trap-focus" ? "sloppy" : "intentional",
				touch: "sloppy"
			};
		},
		outsidePress(t) {
			if (!e.context.outsidePressEnabledRef.current || "button" in t && t.button !== 0) return !1;
			if ("touches" in t) {
				if (t.type === "touchend") {
					if (t.changedTouches.length !== 1 || t.touches.length !== 0) return !1;
				} else if (t.touches.length !== 1) return !1;
			}
			let n = os(t);
			if (p && !a) {
				if (o) {
					let t = e.context.internalBackdropRef.current, r = e.context.backdropRef.current;
					return t || r ? t === n || r === n || fo(n, s) && !n?.hasAttribute("data-base-ui-portal") : !0;
				}
				return !0;
			}
			return !1;
		},
		escapeKey: p
	});
	return n(i && o === !0, s), e.useContextCallback("onNestedDialogOpen", (e, t) => {
		u(e), f(t);
	}), rn(() => (t?.onNestedDialogOpen && (i ? t.onNestedDialogOpen(l + 1, d + +!!r) : t.onNestedDialogOpen(0, 0)), () => {
		t?.onNestedDialogOpen && i && t.onNestedDialogOpen(0, 0);
	}), [
		r,
		i,
		l,
		d,
		t
	]), po(e, {
		activeTriggerProps: m.reference,
		inactiveTriggerProps: m.trigger,
		popupProps: m.floating,
		nestedOpenDialogCount: l,
		nestedOpenDrawerCount: d
	}), null;
}
// ../../node_modules/@base-ui/react/dialog/store/DialogStore.mjs
var sy = {
	...li,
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
}, cy = class extends la {
	constructor(e, t, n) {
		let r = new rr(), i = ly(e, r, t, n);
		super(i, uy(r), sy);
	}
	setOpen = (e, t) => {
		t.preventUnmountOnClose = () => {
			this.set("preventUnmountingOnClose", !0);
		}, !e && t.trigger == null && this.state.activeTriggerId != null && (t.trigger = this.state.activeTriggerElement ?? void 0), this.context.onOpenChange?.(e, t), t.isCanceled || (this.state.floatingRootContext.dispatchOpenChange(e, t), this.update(ns(this.state, e, t.trigger)));
	};
};
function ly(e, t, n, r = !1) {
	return {
		...ai(t, n, r),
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
	}, b = ss((e, t) => new cy({
		open: i,
		openProp: r,
		activeTriggerId: f,
		triggerIdProp: d,
		...y
	}, e, t), !0);
	b.useControlledProp("openProp", r), b.useControlledProp("triggerIdProp", d), b.useSyncedValues(y), b.useContextCallback("onOpenChange", a), b.useContextCallback("onOpenChangeComplete", o);
	let x = b.useState("open"), S = b.useState("mounted"), C = b.useState("payload");
	ta(b, x), ha(b);
	let { forceUnmount: w } = hi(x, b);
	Z.useImperativeHandle(l, () => ({
		unmount: w,
		close: () => b.setOpen(!1, ls(rc))
	}), [w, b]);
	let T = x || S;
	return /*#__PURE__*/ $(pv.Provider, {
		value: b,
		children: [
			u && /*#__PURE__*/ Q(ia, {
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
var fy = lr(function(e) {
	return dy("dialog", e);
});
process.env.NODE_ENV !== "production" && (fy.displayName = "DialogRoot");
// ../../node_modules/@base-ui/react/dialog/viewport/DialogViewport.mjs
var py = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, children: a, ...o } = e, s = ey(), c = mv(), l = c.useState("open"), u = c.useState("nested"), d = c.useState("transitionStatus"), f = c.useState("nestedOpenDialogCount"), p = c.useState("mounted"), m = c.useStateSetter("viewportElement");
	return ga("div", e, {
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
	let { render: n, className: r, style: i, id: a, ...o } = e, s = mv(), c = ti(a);
	return s.useSyncedValueWithCleanup("titleElementId", c), ga("h2", e, {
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
	return ga("div", e, {
		state: d,
		ref: [s.context.backdropRef, t],
		stateAttributesMapping: mr,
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
	return mv(), ga("div", e, {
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
	if (e !== !0 && t === void 0) throw Error(process.env.NODE_ENV === "production" ? he(90) : "Base UI: DrawerRootContext is missing. Drawer parts must be placed within <Drawer.Root>.");
	return t;
}
// ../../node_modules/@base-ui/react/drawer/root/useDrawerSnapPoints.mjs
function n4(e, t) {
	let n = e + t;
	return n >= 0 ? t : -Math.sqrt(-n) - e;
}
function r4(e, t, n) {
	if (!Number.isFinite(t) || t <= 0) return null;
	if (typeof e == "number") return Number.isFinite(e) ? e <= 1 ? k(e, 0, 1) * t : e : null;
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
	let e = mv(), { snapPoints: t, activeSnapPoint: n, setActiveSnapPoint: r, popupHeight: i } = t4(), a = e.useState("viewportElement"), [o, s] = Z.useState(0), [c, l] = Z.useState(16), u = X(() => {
		let e = mn(a).documentElement;
		s(a ? a.offsetHeight : e.clientHeight);
		let t = parseFloat(getComputedStyle(e).fontSize);
		Number.isFinite(t) && l(t);
	});
	rn(() => {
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
			let r = k(n, 0, e);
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
			let a = k(r, 0, t);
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
	...mr,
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
	let { render: n, className: r, style: i, finalFocus: a, initialFocus: o, ...s } = e, c = mv(), l = c.context.popupRef, { swipeDirection: u, frontmostHeight: d, hasNestedDrawer: f, nestedSwiping: p, nestedSwipeProgressStore: m, onPopupHeightChange: h, notifyParentFrontmostHeight: g, notifyParentHasNestedDrawer: _ } = t4(), v = c.useState("descriptionElementId"), y = c.useState("disablePointerDismissal"), b = c.useState("floatingRootContext"), S = c.useState("popupProps"), C = c.useState("modal"), w = c.useState("mounted"), T = c.useState("nested"), E = c.useState("nestedOpenDrawerCount"), D = c.useState("transitionStatus"), O = c.useState("open"), k = c.useState("openMethod"), A = c.useState("titleElementId"), j = c.useState("role"), M = b.useState("floatingId"), N = s.id ?? M, P = Z.useContext(o4);
	ey();
	let { snapPoints: F, activeSnapPoint: I, activeSnapPointOffset: L } = a4(), R = E > 0, z = P?.swiping ?? !1, B = P?.swipeStrength ?? null, [V, H] = Z.useState(0), U = Z.useRef(0);
	/* istanbul ignore else -- process.env.NODE_ENV is a build-time constant. */
	process.env.NODE_ENV !== "production" && Z.useEffect(() => {
		if (P) return;
		let e = oc.captureOwnerStack?.() || "";
		cn(`<Drawer.Popup> expected to be rendered within <Drawer.Viewport>. Omitting the viewport disables drawer swipe handling and touch scroll locking. Wrap <Drawer.Popup> in <Drawer.Viewport>.${e}`);
	}, [P]);
	let W = X(() => {
		let e = l.current;
		if (!e) return;
		let t = e.offsetHeight;
		if (U.current > 0 && d > U.current && t > U.current) return;
		if (U.current > 0 && f) {
			let e = U.current;
			H(e), h(e);
			return;
		}
		let n = t;
		n !== U.current && (U.current = n, H(n), h(n));
	});
	rn(() => {
		if (!w) {
			U.current = 0, H(0), h(0);
			return;
		}
		let e = l.current;
		if (!e || (c4(), W(), typeof ResizeObserver != "function")) return;
		let t = new ResizeObserver(W);
		return t.observe(e), () => {
			t.disconnect();
		};
	}, [
		W,
		w,
		R,
		h,
		l
	]), rn(() => {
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
	}, [m, l]), rn(() => {
		if (O) return g?.(d), () => {
			g?.(0);
		};
	}, [
		d,
		O,
		g
	]), rn(() => {
		if (_) return _(O || D === "ending"), () => {
			_(!1);
		};
	}, [
		_,
		O,
		D
	]), na({
		open: O,
		ref: l,
		onComplete() {
			O && c.context.onOpenChangeComplete?.(!0);
		}
	});
	let te = o === void 0 ? l : o, ne = c.useStateSetter("popupElement"), G = {
		open: O,
		nested: T,
		transitionStatus: D,
		expanded: I === 1,
		nestedDrawerOpen: R,
		nestedDrawerSwiping: p,
		swipeDirection: u,
		swiping: z
	}, K;
	V && (f || D === "ending") && (K = `${V}px`);
	let re = F && F.length > 0 && (u === "down" || u === "up"), q = null;
	re && L !== null && (q = u === "up" ? -L : L);
	let J = P ? P.getDragStyles() : er;
	if (re && u === "down") {
		let e = L ?? 0, t = Number.parseFloat(String(J[n2]));
		J = z && Number.isFinite(t) ? {
			...J,
			transform: void 0,
			[n2]: `${n4(e, t)}px`
		} : {
			...J,
			transform: void 0
		};
	}
	let ie = ga("div", e, {
		state: G,
		props: [
			S,
			{
				id: N,
				"aria-labelledby": A,
				"aria-describedby": v,
				role: j,
				...ue,
				hidden: !w,
				onKeyDown(e) {
					ee.has(e.key) && e.stopPropagation();
				},
				style: {
					...J,
					[a2]: "0",
					[gy]: E,
					[_y]: K,
					[r2]: typeof q == "number" ? `${q}px` : "0px",
					[e2]: d ? `${d}px` : void 0,
					[i2]: typeof B == "number" && Number.isFinite(B) && B > 0 ? `${B}` : "1"
				}
			},
			s
		],
		ref: [
			t,
			l,
			ne
		],
		stateAttributesMapping: l4
	});
	return /*#__PURE__*/ Q(x, {
		context: b,
		openInteractionType: k,
		disabled: !w,
		closeOnFocusOut: !y,
		initialFocus: te,
		returnFocus: a,
		modal: C !== !1,
		restoreFocus: "popup",
		children: ie
	});
});
process.env.NODE_ENV !== "production" && (u4.displayName = "DrawerPopup");
// ../../node_modules/@base-ui/react/drawer/portal/DrawerPortal.mjs
var d4 = ay, f4, p4;
function m4(e) {
	let { children: t, open: n, defaultOpen: r = !1, onOpenChange: i, onOpenChangeComplete: a, disablePointerDismissal: o = !1, modal: s = !0, actionsRef: c, handle: l, triggerId: u, defaultTriggerId: d = null, swipeDirection: f = "down", snapToSequentialPoints: p = !1, snapPoints: m, snapPoint: h, defaultSnapPoint: g, onSnapPointChange: _ } = e, v = t4(!0), y = v?.onNestedSwipeProgressChange, b = v?.onNestedFrontmostHeightChange, x = v?.onNestedSwipingChange, S = v?.onNestedDrawerPresenceChange, [C, w] = Z.useState(0), [T, E] = Z.useState(0), [D, O] = Z.useState(!1), [k, A] = Z.useState(!1), [j] = Z.useState(h4), M = g === void 0 ? m?.[0] ?? null : g, N = h !== void 0, [P, F] = G({
		controlled: h,
		default: M,
		name: "Drawer",
		state: "snapPoint"
	}), I = Z.useRef(!1), L = Z.useRef(!1), R = X((e, t) => {
		let n = t ?? ls("none");
		_?.(e, n), n.isCanceled || F(e);
	}), z = Z.useMemo(() => N || !m || m.length === 0 ? P : P === null || !m.some((e) => Object.is(e, P)) ? M : P, [
		P,
		N,
		M,
		m
	]), B = X((e) => {
		w(e), !I.current && e > 0 && E(e);
	}), V = X((e) => {
		e > 0 ? (I.current = !0, E(e)) : (I.current = !1, C > 0 && E(C));
	}), H = X((e) => {
		O(e);
	}), U = X((e) => {
		j.set(e), y?.(e);
	}), ee = X((e) => {
		A(e), x?.(e);
	}), W = X((e, t) => {
		i?.(e, t), t.isCanceled || !e && m && m.length > 0 && R(M, ls(t.reason, t.event, t.trigger));
	}), te = Z.useMemo(() => ({
		swipeDirection: f,
		swipeAreaActiveRef: L,
		snapToSequentialPoints: p,
		snapPoints: m,
		activeSnapPoint: z,
		setActiveSnapPoint: R,
		frontmostHeight: T,
		popupHeight: C,
		hasNestedDrawer: D,
		nestedSwiping: k,
		nestedSwipeProgressStore: j,
		onNestedDrawerPresenceChange: H,
		onPopupHeightChange: B,
		onNestedFrontmostHeightChange: V,
		onNestedSwipingChange: ee,
		onNestedSwipeProgressChange: U,
		notifyParentFrontmostHeight: b,
		notifyParentSwipingChange: x,
		notifyParentSwipeProgressChange: y,
		notifyParentHasNestedDrawer: S
	}), [
		z,
		T,
		D,
		k,
		j,
		S,
		y,
		x,
		b,
		H,
		V,
		U,
		ee,
		B,
		C,
		R,
		m,
		p,
		L,
		f
	]), ne = dy("drawer", {
		open: n,
		defaultOpen: r,
		onOpenChange: W,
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
		value: te,
		children: ne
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
	return rn(() => {
		if (r) return () => {
			r(t);
		};
	}, [r, t]), rn(() => {
		n?.(t, i);
	}, [
		i,
		n,
		t
	]), Z.useEffect(() => {
		if (!i || !s || !ca) return;
		let e = ri(o).CloseWatcher;
		if (!e) return;
		let n = new e(), r = io(n, "close", function(e) {
			t.select("open") && t.setOpen(!1, ls(da, e));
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
	let n = (t ?? ri(e).getComputedStyle(e)).transform, r = 0, i = 0, a = 1;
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
	let { enabled: t, directions: n, elementRef: r, movementCssVars: i, canStart: a, ignoreSelectorWhenTouch: o = !0, ignoreScrollableAncestors: s = !1, swipeThreshold: c, onDismiss: l, onProgress: u, onCancel: d, onSwipeStart: f, onRelease: p, onSwipingChange: m, trackDrag: h = !0 } = e, g = s3, _ = n.length === 1 ? n[0] : void 0, v = Math.max(0, typeof c == "number" ? c : t3), y = n.includes("left"), b = n.includes("right"), x = n.includes("up"), S = n.includes("down"), C = y || b, w = x || S, T = Z.useMemo(() => {
		let e = [];
		return w && e.push("vertical"), C && e.push("horizontal"), e;
	}, [C, w]), [E, D] = Z.useState(void 0), [O, A] = Z.useState(!1), [j, M] = Z.useState(!1), N = Z.useRef({
		x: 0,
		y: 0
	}), P = Z.useRef({
		x: 0,
		y: 0
	}), F = Z.useRef(null), I = Z.useRef({
		x: 0,
		y: 0,
		scale: 1
	}), L = Z.useRef(void 0), R = Z.useRef(0), B = Z.useRef(!1), V = Z.useRef({
		x: 0,
		y: 0
	}), H = Z.useRef(null), U = Z.useRef(!1), ee = Z.useRef(!1), W = Z.useRef(!1), te = Z.useRef(null), G = Z.useRef(!1), K = Z.useRef(!1), re = Z.useRef({
		width: 0,
		height: 0
	}), q = Z.useRef(0), J = Z.useRef(v), ie = Z.useRef(null), ae = Z.useRef(null), oe = Z.useRef(null), se = Z.useRef({
		x: 0,
		y: 0
	}), ce = Z.useRef(null), le = Z.useRef(!1), ue = Z.useRef(null), de = X((e) => {
		le.current !== e && (le.current = e, A(e), m?.(e));
	});
	function fe(e) {
		if (!e) return;
		let t = r.current, n = ie.current;
		if (!t || !n) return;
		let i = n({
			element: t,
			direction: e
		});
		J.current = Math.max(0, i);
	}
	let Y = X((e, t) => {
		let n = Number.isFinite(e) ? k(e, 0, 1) : 0, r = n !== q.current, i = !1;
		if (t) {
			let e = ce.current;
			i = !e || e.deltaX !== t.deltaX || e.deltaY !== t.deltaY || e.direction !== t.direction;
		}
		(r || i) && (q.current = n, t ? ce.current = t : r && (ce.current = null), u?.(n, t));
	}), pe = X((e) => {
		let t = r.current;
		if (!h || !t) {
			e || (ue.current = null);
			return;
		}
		let n = t.style, a = ue.current;
		e ? (a || (ue.current = [n.transition, n.transform]), n.transition = "none") : a && ([n.transition, n.transform] = a, ue.current = null);
		let o = P.current, s = I.current, c = o.x - s.x, l = o.y - s.y;
		e && (n.transform = u3(o, s.scale), ee.current) || (n.setProperty(i.x, `${c}px`), n.setProperty(i.y, `${l}px`));
	});
	function me(e, t) {
		if (t === null) return;
		let n = oe.current;
		if (n && t > n.time) {
			let r = Math.max(t - n.time, a3);
			se.current = {
				x: (e.x - n.x) / r,
				y: (e.y - n.y) / r
			};
		}
		oe.current = {
			x: e.x,
			y: e.y,
			time: t
		};
	}
	let he = Z.useCallback(() => {
		D(void 0), de(!1), M(!1), Y(0), J.current = v, ie.current = null, N.current = {
			x: 0,
			y: 0
		}, P.current = {
			x: 0,
			y: 0
		}, I.current = {
			x: 0,
			y: 0,
			scale: 1
		}, L.current = void 0, R.current = 0, B.current = !1, V.current = {
			x: 0,
			y: 0
		}, H.current = null, U.current = !1, F.current = null, W.current = !1, te.current = null, G.current = !1, K.current = !1, re.current = {
			width: 0,
			height: 0
		}, ae.current = null, oe.current = null, se.current = {
			x: 0,
			y: 0
		}, ce.current = null, pe(!1);
	}, [
		de,
		v,
		pe,
		Y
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
		return _4(r.current?.getRootNode(), e.x, e.y) ?? os(t);
	}
	function tt(e, t) {
		let n = (n) => {
			let r = ne(e, t, n), i = mn(r);
			return r === i.body || r === i.documentElement ? null : r;
		};
		return C && !w ? n("horizontal") : w && !C ? n("vertical") : n("vertical") ?? n("horizontal");
	}
	function nt(e, t, n) {
		G.current = !1;
		let i = _e(e), a = et(t, e.nativeEvent), l = mn(r.current).body, u = i && l ? tt(a, l) : null, d = n?.ignoreScrollableTarget ?? !1;
		if (u && !d || (G.current = !!(u && d), a && a.closest(g) && (!i || o))) return !1;
		let p = r.current;
		if (s && p && a && T.length > 0 && !(n?.ignoreScrollableAncestors ?? !1) && z(a, p, T)) return !1;
		if (B.current = !1, L.current = void 0, R.current = 0, N.current = t, ae.current = l3(e.timeStamp), V.current = t, F.current = t, J.current = v, ie.current = typeof c == "function" ? c : null, p) {
			re.current = {
				width: p.offsetWidth,
				height: p.offsetHeight
			}, fe(_);
			let t = e3(p);
			I.current = t, P.current = {
				x: t.x,
				y: t.y
			}, me({
				x: t.x,
				y: t.y
			}, ae.current), "touches" in e || d3(p, e.pointerId, "setPointerCapture");
		}
		return f?.(e.nativeEvent), de(!0), H.current = null, ee.current = !!p?.hasAttribute("data-base-ui-swipe-transform-only"), U.current = !(ee.current && !n && a?.closest("[data-base-ui-swipe-handle]")), Y(0), pe(!0), !0;
	}
	function rt() {
		it(), G.current = !1, F.current = null;
	}
	function it() {
		W.current = !1, te.current = null;
	}
	function at(e) {
		if (rt(), !le.current) return;
		de(!1), H.current = null;
		let t = I.current;
		P.current = {
			x: t.x,
			y: t.y
		}, D(void 0), K.current = !1, pe(!1);
		let n = r.current;
		n && d3(n, e.pointerId, "releasePointerCapture"), Y(0, {
			deltaX: 0,
			deltaY: 0,
			direction: void 0
		}), d?.(e.nativeEvent);
	}
	function ot(e, t, n) {
		let r = (e, t, n, r, i) => e > 0 && t <= 0 && r || e < 0 && t >= Math.max(0, n) && i, i = Math.abs(t), a = Math.abs(n);
		return w && n !== 0 && (!C || a >= i) ? r(n, e.scrollTop, e.scrollHeight - e.clientHeight, S, x) : C && t !== 0 && (!w || i > a) ? r(t, e.scrollLeft, e.scrollWidth - e.clientWidth, b, y) : null;
	}
	let st = X((e) => {
		if (!t || e.defaultPrevented || e.nativeEvent.defaultPrevented || !("touches" in e) && e.button !== 0) return;
		let n = ge(e);
		n && (W.current = !0, te.current = n, G.current = !1, K.current = !("touches" in e), (!a || a(n, {
			nativeEvent: e.nativeEvent,
			direction: _
		})) && nt(e, n) && it());
	});
	function ct(e, n, r) {
		if (!t || !le.current) return;
		let i = os(e.nativeEvent);
		if (_e(e) && !G.current && tt(i, e.currentTarget)) return;
		if ("touches" in e || e.preventDefault(), U.current && (U.current = !1, h)) {
			N.current = n;
			let t = l3(e.timeStamp);
			t !== null && (ae.current = t);
		}
		let a = n.x, o = n.y, s = r.x, c = r.y;
		(c < 0 && o > V.current.y || c > 0 && o < V.current.y) && (V.current = {
			x: V.current.x,
			y: o
		}), (s < 0 && a > V.current.x || s > 0 && a < V.current.x) && (V.current = {
			x: a,
			y: V.current.y
		});
		let l = a - N.current.x, u = o - N.current.y, d = o - V.current.y, f = a - V.current.x, p = H.current, m;
		if (p === null && C && w && Math.sqrt(l * l + u * u) >= r3 && (p = Math.abs(l) > Math.abs(u) ? "horizontal" : "vertical", H.current = p), !L.current) p === "vertical" ? u > 0 ? m = "down" : u < 0 && (m = "up") : p === "horizontal" ? l > 0 ? m = "right" : l < 0 && (m = "left") : m = Math.abs(l) >= Math.abs(u) ? l > 0 ? "right" : "left" : u > 0 ? "down" : "up", m && (m === "left" && y || m === "right" && b || m === "up" && x || m === "down" && S) && (L.current = m, R.current = c3(m, l, u), D(m), fe(m));
		else {
			let e = L.current, t = c3(e, f, d);
			t > J.current ? (B.current = !1, D(e)) : !(y && b) && !(x && S) && R.current - t >= n3 && (B.current = !0);
		}
		let g = function(e, t) {
			let n = (e) => Math.sign(e) * Math.abs(e) ** .5, r = (e, t, r) => !t && e < 0 || !r && e > 0 ? n(e) : e;
			return {
				x: C ? r(e, y, b) : n(e),
				y: w ? r(t, x, S) : n(t)
			};
		}(l, u), v = I.current.x, T = I.current.y;
		p === "horizontal" ? C && (v += g.x) : (p === "vertical" || C && (v += g.x), w && (T += g.y));
		let E = P.current, O = v !== E.x || T !== E.y;
		P.current = {
			x: v,
			y: T
		}, O && pe(!0), me({
			x: v,
			y: T
		}, l3(e.timeStamp));
		let k = v - I.current.x, A = T - I.current.y, j = {
			deltaX: k,
			deltaY: A,
			direction: L.current
		}, M = 0, F = _ ?? L.current;
		if (F) {
			let e = F === "left" || F === "right" ? re.current.width : re.current.height, t = I.current.scale || 1, n = c3(F, k, A);
			e > 0 && t > 0 && n > 0 && (M = n / (e * t));
		}
		Y(M, j);
	}
	let lt = X((e) => {
		if (!t) return;
		let i = P.current, a = I.current, o = i.x - a.x, s = i.y - a.y, c = {
			deltaX: o,
			deltaY: s,
			direction: L.current
		};
		if (!le.current) {
			rt(), Y(0, c);
			return;
		}
		de(!1), H.current = null, rt(), K.current = !1;
		let u = r.current;
		u && ("touches" in e || d3(u, e.pointerId, "releasePointerCapture"));
		let d = o, f = s, m = ae.current, h = l3(e.timeStamp), g = m !== null && h !== null && h > m ? h - m : 0, v = g > 0 ? Math.max(g, i3) : 0, y = v > 0 ? d / v : 0, b = v > 0 ? f / v : 0, x = se.current.x, S = se.current.y, C = oe.current;
		if (C && h !== null && h >= C.time) {
			let e = h - C.time;
			if (e <= o3) {
				let t = Math.max(e, a3), n = i.x - C.x, r = i.y - C.y, a = n / t, o = r / t;
				a !== 0 && (x = a), o !== 0 && (S = o);
			} else S = x = 0;
		}
		let w = p?.({
			event: e.nativeEvent,
			direction: L.current,
			deltaX: d,
			deltaY: f,
			velocityX: y,
			velocityY: b,
			releaseVelocityX: x,
			releaseVelocityY: S
		}), T = typeof w == "boolean";
		if (B.current && !T) {
			P.current = {
				x: a.x,
				y: a.y
			}, D(void 0), pe(!1), Y(0, c);
			return;
		}
		let E = !1, O;
		if (T) E = w, O = L.current ?? _;
		else for (let e of n) if (c3(e, d, f) > J.current) {
			E = !0, O = e;
			break;
		}
		E && O ? (D(O), M(!0), pe(!1), l?.(e.nativeEvent, { direction: O })) : (P.current = {
			x: a.x,
			y: a.y
		}, D(void 0), pe(!1), Y(0, c));
	}), ut = X((e) => {
		let t = ge(e);
		if (!t) return;
		let n = !1;
		if (!("touches" in e)) {
			let t = e.buttons % 2 == 1;
			if (t && (K.current = !0), e.buttons !== 0 && !t) {
				at(e);
				return;
			}
			if (e.buttons === 0 && K.current) {
				if (!le.current) {
					lt(e);
					return;
				}
				n = !0;
			}
		}
		if (!O && W.current) {
			if (!_e(e) && (e.defaultPrevented || e.nativeEvent.defaultPrevented)) {
				rt();
				return;
			}
			if (!a || a(t, {
				nativeEvent: e.nativeEvent,
				direction: _
			})) {
				let n = te.current, i = !1;
				if (_e(e)) {
					let a = r.current;
					if (n && a) {
						let r = et(t, e.nativeEvent), o = mn(a).body, s = o ? tt(r, o) : null;
						if (s && (fo(a, s) || fo(s, a))) {
							let e = ot(s, t.x - n.x, t.y - n.y);
							if (e === !1) return;
							e === !0 && (i = !0);
						}
					}
				}
				nt(e, t, {
					ignoreScrollableTarget: i,
					ignoreScrollableAncestors: i
				}) && (n && i ? (it(), N.current = n, V.current = n, F.current = n, U.current = !1) : (it(), G.current = !1));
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
	}), dt = X((e, t) => {
		ut({
			touches: e.touches,
			currentTarget: t,
			nativeEvent: e,
			defaultPrevented: e.defaultPrevented,
			timeStamp: e.timeStamp
		});
	}), ft = Z.useCallback(() => {
		let e = le.current, t = P.current, n = I.current, r = t.x - n.x, a = t.y - n.y;
		return !e && r === 0 && a === 0 && !j ? {
			[i.x]: "0px",
			[i.y]: "0px"
		} : {
			transition: e ? "none" : void 0,
			transform: e ? u3(t, n.scale) : void 0,
			[i.x]: e && ee.current ? "0px" : `${r}px`,
			[i.y]: e && ee.current ? "0px" : `${a}px`
		};
	}, [j, i]);
	return {
		swiping: O,
		swipeDirection: E,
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
	let { render: n, className: r, style: i, children: a, ...o } = e, s = mv(), c = s.context.popupRef, l = s.context.backdropRef, { swipeDirection: u, notifyParentSwipingChange: d, notifyParentSwipeProgressChange: f, frontmostHeight: p, snapToSequentialPoints: m, swipeAreaActiveRef: h } = t4(), g = d2(), { snapPoints: _, resolvedSnapPoints: v, activeSnapPoint: y, activeSnapPointOffset: b, setActiveSnapPoint: x, popupHeight: S } = a4(), C = s.useState("open"), w = s.useState("mounted"), T = s.useState("nested"), E = s.useState("nestedOpenDrawerCount"), D = s.useState("viewportElement"), O = s.useState("popupElement"), A = g?.visualStateStore, j = E > 0, M = u === "left" || u === "right" ? "horizontal" : "vertical", N = M === "vertical", P = N ? "horizontal" : "vertical", [F, I] = Z.useState(null), L = Z.useRef(void 0), R = Z.useRef(null), z = uo(), B = Z.useRef(!1), V = Z.useRef(!1), H = Z.useRef(""), U = Z.useRef(!1), ee = Z.useRef(!1), W = Z.useRef(null), te = Z.useContext(h3), G = Z.useMemo(() => {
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
	]), K = Z.useMemo(() => !G || b === null ? null : k((b - G.minOffset) / G.range, 0, 1), [b, G]), re = Z.useMemo(() => _ && _.length > 0 && (u === "down" || u === "up") ? u === "down" ? ["down", "up"] : ["up", "down"] : [u], [_, u]), q = X((e) => {
		c.current?.toggleAttribute(h2, e), l.current?.toggleAttribute(h2, e);
	}), J = X(() => {
		q(!1), c.current?.removeAttribute(de), I(null);
	}), ie = X(() => {
		V.current && (V.current = !1, d?.(!1));
	}), ae = X((e, t, n) => {
		let r = C && !T && t, i = r ? e : 0, a = C && t ? e : 0;
		n && f && (f(a), a <= 0 && ie()), A?.set({
			swipeProgress: i,
			frontmostHeight: i > 0 ? p : 0
		});
		let o = l.current;
		if (!o) return;
		let s = r && i > 0;
		o.style.setProperty(a2, s ? `${i}` : "0"), s && p > 0 ? o.style.setProperty(_y, `${p}px`) : o.style.removeProperty(_y);
	});
	function oe(e, t, n, r, i, a, o, s) {
		let c = m6(e, t);
		if (c <= 0) return null;
		let l = ((t === "down" || t === "up") && _ && _.length > 0 ? b ?? 0 : 0) + c3(t, n, r), u = Math.max(0, c - l);
		if (u <= 0) return null;
		let d = c3(t, o, s), f = Math.abs(d) > 0 ? d : c3(t, i, a);
		if (f <= r6) return null;
		let p = k(f, r6, i6);
		return s6 + (k(u / p, a6, o6) - a6) / 280 * .9;
	}
	function se(e) {
		if (V.current || !e) return;
		let t = c3(e.direction ?? u, e.deltaX, e.deltaY);
		Math.abs(t) < g3 || (V.current = !0, d?.(!0));
	}
	let ce = f3({
		enabled: w && !j,
		directions: re,
		elementRef: s.context.popupRef,
		ignoreSelectorWhenTouch: !1,
		ignoreScrollableAncestors: !0,
		movementCssVars: {
			x: t2,
			y: n2
		},
		onSwipeStart(e) {
			if ("touches" in e || e.pointerType === "touch") return;
			let t = c.current, n = mn(t).getSelection?.();
			if (!n || n.isCollapsed) return;
			let r = ht(n.anchorNode) ? n.anchorNode : n.anchorNode?.parentElement, i = ht(n.focusNode) ? n.focusNode : n.focusNode?.parentElement;
			(fo(t, r) || fo(t, i)) && n.removeAllRanges();
		},
		onSwipingChange(e) {
			B.current = e, f6(s.context.backdropRef.current, e), !e && !f && ie();
		},
		swipeThreshold({ element: e, direction: t }) {
			return h6(e, t);
		},
		canStart(e, t) {
			let n = s.context.popupRef.current;
			if (!n) return !1;
			let r = n.ownerDocument, i = _4(n.getRootNode(), e.x, e.y);
			if (!i || !fo(n, i)) return !1;
			let a = t.nativeEvent;
			return !(("touches" in a || a.pointerType === "touch") && g6(r, n));
		},
		onProgress(e, t) {
			let n = B.current;
			n && se(t);
			let r = !!(_ && _.length > 0);
			if (n && u === "down" && r && t) {
				let e = s.context.popupRef.current;
				e && (e.style.removeProperty("transform"), e.style.setProperty(n2, `${n4(b ?? 0, t.deltaY)}px`));
			}
			let i = e;
			if (G && S > 0) {
				let e = b ?? G.minOffset;
				n && t && Number.isFinite(t.deltaY) ? i = ((e) => k((e - G.minOffset) / G.range, 0, 1))(k(e + t.deltaY, 0, S)) : K !== null && (i = K);
			}
			n || (f?.(0), ie()), ae(i, !0, n);
		},
		onRelease({ event: e, deltaX: t, deltaY: n, direction: r, velocityX: i, velocityY: a, releaseVelocityX: o, releaseVelocityY: c }) {
			let l = s.context.popupRef.current;
			if (!l) {
				J();
				return;
			}
			let d = l;
			function f(e) {
				ie(), q(!0), d.style.removeProperty("transition"), d.setAttribute(de, ""), hl.flushSync(() => {
					I(oe(d, e, t, n, i, a, o, c));
				});
			}
			if (!_ || _.length === 0) {
				if (!r) {
					J();
					return;
				}
				let e = c3(r, t, n);
				if (e <= 0) return J(), !1;
				if (c3(r, i, a) >= _3) return f(r), !0;
				let o = e > h6(d, r);
				return o ? f(r) : J(), o;
			}
			if (u !== "down" && u !== "up") {
				J();
				return;
			}
			if (!S) return J(), !1;
			if (v.length === 0) {
				J();
				return;
			}
			let p = u === "down" ? n : -n, h = Math.sign(p), g = u === "down" ? c : -c, C = u === "down" ? a : -a, w = g;
			if (h !== 0 && Math.abs(p) >= g3) {
				let e = Math.sign(w);
				e !== 0 && e !== h && (w = C);
			}
			let T = b ?? 0, E = k(T + p, 0, S), D = Math.abs(w) >= e6 ? k(w, -4, n6) * t6 : 0, O = m ? E : k(E + D, 0, S), A = ls(un, e), j = () => (ae(0, !0, !0), J(), !1), M = (e) => (x(e.value, A), j()), N = (e) => r ? (x(null, A), A.isCanceled ? j() : (L.current = y, f(u), !0)) : M(e);
			if (m) {
				let e = [...v].sort((e, t) => e.offset - t.offset), t = e.map((e) => e.offset), n = i4(t, T), r = e[i4(t, O)], i = Math.sign(w), a = h !== 0 && i !== 0 && i === h && Math.abs(w) >= e6, o = O;
				if (a) {
					let t = k(n + h, 0, e.length - 1);
					if (t !== n) {
						let n = e[t];
						(h > 0 ? O < n.offset : O > n.offset) && (r = n, o = n.offset);
					} else if (h > 0) return N(r);
				}
				return Math.abs(o - S) < Math.abs(o - r.offset) ? N(r) : M(r);
			}
			let P = v[i4(v.map((e) => e.offset), O)];
			return w >= _3 && p > 0 || Math.abs(O - S) < Math.abs(O - P.offset) ? N(P) : M(P);
		},
		onDismiss(e) {
			A?.set({
				swipeProgress: 0,
				frontmostHeight: 0
			});
			let t = s.context.backdropRef.current;
			t && (t.style.setProperty(a2, "0"), t.style.removeProperty(_y));
			let n = ls(un, e);
			if (s.setOpen(!1, n), n.isCanceled) {
				let t = L.current;
				t !== void 0 && x(t, ls(un, e)), L.current = void 0, R.current?.(), J();
			} else if (s.select("open")) {
				let t = e;
				z.request(() => {
					if (s.select("open")) {
						let e = L.current;
						e !== void 0 && x(e, ls(un, t)), L.current = void 0, J(), R.current?.();
					} else L.current = void 0;
				});
			} else L.current = void 0, q(!0);
		}
	}), le = ce.getPointerProps(), ue = ce.getTouchProps(), { moveNative: fe, reset: Y } = ce;
	R.current = Y, Z.useEffect(() => {
		let e = D ?? O;
		if (!e) return;
		let t = e, n = mn(t);
		function r(e, r, i) {
			let a = N ? i.clientY - r.lastY : i.clientX - r.lastX;
			if (e.touches.length === 2 || g6(n, t) || !C || !w || j || _6(r, e, i, N)) return;
			let o = r.scrollTarget;
			if (!o || o === n.documentElement || o === n.body) e.cancelable && e.preventDefault(), e.stopPropagation(), fe(e, t);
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
				r.allowSwipe === !0 && (e.stopPropagation(), fe(e, t));
			}
		}
		return io(n, "touchmove", function(e) {
			if (te?.onTouchMove(e), ee.current) return;
			let t = W.current, n = e.touches[0];
			n && t && (r(e, t, n), function(e, t) {
				e.lastX = t.clientX, e.lastY = t.clientY;
			}(t, n));
		}, {
			passive: !1,
			capture: !0
		});
	}, [
		w,
		j,
		C,
		O,
		N,
		M,
		u,
		fe,
		D,
		te
	]), rn(() => {
		G && !ce.swiping && ae(!C || T ? 0 : K ?? 0, !0, !1);
	}, [
		ae,
		p,
		T,
		f,
		C,
		K,
		G,
		ce.swiping,
		s,
		A
	]), rn(() => {
		if (f) return C || f(0), () => {
			f(0);
		};
	}, [f, C]), rn(() => {
		C && (h.current || Y(), J());
	}, [
		J,
		C,
		Y,
		h
	]), rn(() => {
		let e = l.current;
		return () => {
			A?.set({
				swipeProgress: 0,
				frontmostHeight: 0
			}), f6(e, !1);
			let t = l.current;
			t !== e && f6(t, !1), ie();
		};
	}, [
		l,
		ie,
		A
	]);
	let pe = Z.useMemo(() => ({
		swiping: ce.swiping,
		getDragStyles: ce.getDragStyles,
		swipeStrength: F ?? null,
		setSwipeDismissed: q
	}), [
		q,
		ce.getDragStyles,
		ce.swiping,
		F
	]);
	function me(e) {
		ee.current = e, W.current = null;
	}
	function he() {
		me(!1), H.current = "", U.current = !1;
	}
	function ge(e) {
		return H.current = "", e.pointerType !== "touch";
	}
	return /*#__PURE__*/ Q(py, {
		ref: t,
		className: r,
		style: i,
		render: n,
		...ei(o, {
			onPointerDown(e) {
				if (H.current = e.pointerType, U.current = e.pointerType === "pen", !C || !w || j) return;
				let t = _4(e.currentTarget.getRootNode(), e.clientX, e.clientY);
				p6(t) || function(e) {
					return !!e?.closest(u6);
				}(t) || e.pointerType !== "touch" && le.onPointerDown?.(e);
			},
			onPointerMove(e) {
				e.pointerType !== "touch" && le.onPointerMove?.(e);
			},
			onPointerUp(e) {
				ge(e) && le.onPointerUp?.(e);
			},
			onPointerCancel(e) {
				ge(e) && le.onPointerCancel?.(e);
			},
			onTouchStart(e) {
				if (H.current === "pen" && U.current) {
					U.current = !1, me(!1);
					return;
				}
				if (!C || !w || j) {
					me(!1);
					return;
				}
				let t = e.touches[0];
				if (!t) return;
				if (function(e, t) {
					return e.composedPath().some((e) => function(e, t) {
						return e instanceof t.HTMLInputElement && e.type === "range";
					}(e, t));
				}(e.nativeEvent, ri(e.currentTarget))) {
					me(!1);
					return;
				}
				let n = e.currentTarget, r = _4(n.getRootNode(), t.clientX, t.clientY), i = os(e.nativeEvent), a = ht(i) ? i : n;
				if (!fo(n, a) || (te?.onTouchStart(e), p6(r))) {
					me(!0);
					return;
				}
				ee.current = !1;
				let o = ne(a, n, M), s = ne(a, n, P) != null, c = null;
				o && (c = tb(o, M, u) ? null : !1), W.current = {
					startX: t.clientX,
					startY: t.clientY,
					lastX: t.clientX,
					lastY: t.clientY,
					scrollTarget: o,
					hasCrossAxisScrollableContent: s,
					allowSwipe: c,
					preserveNativeCrossAxisScroll: !1,
					drawerAxisAttributed: !1
				}, ue.onTouchStart?.(e);
			},
			onTouchEnd(e) {
				te?.onTouchEnd(e), he(), ue.onTouchEnd?.(e);
			},
			onTouchCancel(e) {
				te?.onTouchCancel(), he(), ue.onTouchCancel?.(e);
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
	return !!e?.closest(pe);
}
function m6(e, t) {
	return t === "left" || t === "right" ? e.offsetWidth : e.offsetHeight;
}
function h6(e, t) {
	return Math.max(m6(e, t) * .5, g3);
}
function g6(e, t) {
	let n = mi(e);
	if (n && fo(t, n) && (n.tagName === "INPUT" || n.tagName === "TEXTAREA")) {
		let { selectionStart: e, selectionEnd: t } = n;
		if (e != null && t != null && e < t) return !0;
	}
	let r = e.getSelection?.();
	return !r || r.isCollapsed ? !1 : function(e, t) {
		let n = ht(e.anchorNode) ? e.anchorNode : e.anchorNode?.parentElement, r = ht(e.focusNode) ? e.focusNode : e.focusNode?.parentElement;
		return e.containsNode(t, !0) || fo(t, n) || fo(t, r);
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
function ob({ open: e, alert: n = !1, drawerSide: r, onClose: i, onOpenChangeComplete: a, instanceId: o, priority: s, trapFocus: c, portalContainer: l, closeOnOverlayClick: u, closeOnEscape: d = !0, children: f }) {
	let p = ib()?.busy === !0, m = I(o, s, l ?? null);
	ol(() => {
		if (e && m && !l && !c) return t();
	}, [
		m,
		e,
		l,
		c
	]);
	let h = n ? hy : fy;
	r && (h = m4);
	let g = r ? { swipeDirection: {
		top: "up",
		bottom: "down",
		left: "left",
		right: "right"
	}[r] } : {};
	return /* @__PURE__ */ Q(h, {
		...g,
		open: e,
		onOpenChangeComplete: a,
		modal: c && !l && m,
		disablePointerDismissal: p || !u || !i,
		onOpenChange: (e, t) => {
			if (e || p || !i || !L(o, t.event.target)) t.cancel();
			else if (t.reason === "focus-out" || t.reason === "escape-key" && (!d || l)) t.cancel();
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
			children: f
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
function cb({ isOpen: e, onClose: t, onOpenChangeComplete: n, unsavedChanges: r = !1, discardConfirmation: i, bodyLayout: a = "scroll", title: s, description: c, notification: l, tabs: u, children: d, stickyContent: f, footer: g, size: _ = "md", variant: v, forceMaxHeight: y = !1, overlayClassName: b, contentClassName: x, headerClassName: S, bodyClassName: C, stickyContentClassName: w, footerClassName: T, titleClassName: E, descriptionClassName: D, closeButtonClassName: O, closeButtonLabel: k = "Close modal", showCloseButton: A = !0, closeOnOverlayClick: j = !0, closeOnEscape: M = !0, trapFocus: N = !0, restoreFocus: P = !0, initialFocusRef: F, portalContainer: I, animationMode: R = "preload-first-open" }) {
	let z = ib(), B = dr(e, z?.onOwnerInvalidated ?? t), V = dv(B, r, t, z?.busy), H = V.requestClose, U = sl(), ee = sl(), W = sl(), te = ul(null), ne = ul(null), [G, K] = dl(0);
	cl(() => {
		B && tn();
	}, [B]), cl(() => {
		if (!B || !u || u.panels) return;
		let e = ne.current;
		if (!e) return;
		let t = () => {
			K((t) => Math.max(t, e.scrollHeight));
		};
		t();
		let n = typeof ResizeObserver > "u" ? null : new ResizeObserver(t);
		return n?.observe(e), () => n?.disconnect();
	}, [
		B,
		u,
		d
	]);
	let re = or(), q = I ?? re, J = no()?.closest("[popover=\"manual\"]"), ie = z?.ownerLayer ?? q ?? J ?? (typeof document > "u" ? void 0 : document.body), [ae, oe] = dl(null), [se, ce] = dl(B);
	B && !se && ce(!0);
	let le = il((e) => {
		e || ce(!1), n?.(e);
	}, [n]), ue = a === "scroll" ? nf : "div", de = !(!z || q || j), fe = iy, pe = my, me = gv;
	return m({
		containerRef: te,
		isOpen: B,
		instanceId: U,
		priority: h.modal,
		scope: q
	}), p({
		closeOnEscape: M,
		containerRef: te,
		instanceId: U,
		isOpen: B && !!q,
		onClose: H,
		trapFocus: N && !!q
	}), /* @__PURE__ */ $(gn, {
		container: ae,
		children: [/* @__PURE__ */ Q(ob, {
			open: B,
			onClose: H,
			onOpenChangeComplete: le,
			instanceId: U,
			priority: h.modal,
			trapFocus: N,
			portalContainer: q,
			closeOnOverlayClick: j,
			closeOnEscape: M,
			alert: de,
			children: (B || se) && /* @__PURE__ */ $(ay, {
				ref: oe,
				container: ie,
				keepMounted: !0,
				"data-pc-ui": "",
				"aria-hidden": !B,
				inert: au(!B),
				className: Y("inset-0 z-[2000] flex items-center justify-center", "[--pc-dialog-viewport-inset:var(--pc-resolved-space-inset-spacious,1rem)] p-[var(--pc-dialog-viewport-inset)]", q ? "absolute" : "fixed", a !== "scroll" && "[container-type:size] [container-name:pc-dialog]", b),
				children: [/* @__PURE__ */ Q(hv, {
					forceRender: !0,
					"data-pc-motion": R === "standard" ? "none" : void 0,
					"data-slot": z ? "alert-dialog-overlay" : "dialog-overlay",
					className: "absolute inset-0 bg-[var(--pc-color-backdrop)] pc-dialog-backdrop-motion"
				}), /* @__PURE__ */ $(fe, {
					ref: te,
					"data-pc-motion": R === "standard" ? "none" : void 0,
					finalFocus: P,
					initialFocus: () => L(U) ? F?.current ?? (!z || te.current) : !1,
					"data-pc-ui": "",
					"data-slot": z ? "alert-dialog-content" : "dialog-content",
					"data-size": z ? "default" : void 0,
					"data-theme": nc(v),
					role: z?.role ?? "dialog",
					"aria-busy": z?.busy || void 0,
					tabIndex: -1,
					"aria-labelledby": s ? ee : void 0,
					"aria-describedby": [z?.descriptionId ?? (c ? W : void 0)].filter(Boolean).join(" ") || void 0,
					className: Y("pc-dialog-content relative z-10 flex min-h-0 min-w-0 w-full max-h-[calc(100dvh_-_2*var(--pc-dialog-viewport-inset))] flex-col gap-[var(--pc-resolved-space-stack-gap-spacious,1.25rem)] overflow-hidden rounded-[var(--pc-radius-modal,var(--pc-radius-3xl))] p-[var(--_pc-dialog-padding)] text-sm shadow-xl ring-1 ring-[var(--pc-color-modal-border,color-mix(in_srgb,var(--pc-resolved-theme-foreground)_5%,transparent))] dark:ring-[var(--pc-color-modal-border,color-mix(in_srgb,var(--pc-resolved-theme-foreground)_10%,transparent))] outline-none pc-dialog-motion", "[--_pc-dialog-padding:var(--_pc-overlay-content-inset,var(--pc-resolved-space-inset-spacious,1rem))]", "bg-[var(--pc-color-modal-background,var(--pc-resolved-theme-surface))] text-[var(--pc-color-modal-foreground,var(--pc-resolved-theme-foreground))]", "[--pc-resolved-autofill-backing:var(--pc-color-modal-background,var(--pc-resolved-theme-surface))]", sb[_], a !== "scroll" && [
						"min-h-[min(22rem,100cqh)]",
						"[@container_pc-dialog_(max-height:30rem)]:gap-[var(--pc-resolved-space-stack-gap,0.75rem)]",
						"[@container_pc-dialog_(max-height:30rem)]:[--_pc-dialog-padding:var(--pc-resolved-space-inset,0.75rem)]"
					], q && "max-h-full", y && (q ? "h-full" : "h-[calc(100dvh_-_2*var(--pc-dialog-viewport-inset))]"), R === "standard" && "transition-none", fc("modal"), x),
					children: [
						A && t && /* @__PURE__ */ Q("div", {
							"data-pc-heading": s ? "dialog" : void 0,
							"data-pc-ui": "",
							className: Y("absolute end-(--_pc-dialog-padding) z-10", s ? "top-[calc(var(--_pc-dialog-padding)+0.5lh)] -translate-y-1/2" : "top-(--_pc-dialog-padding)", O),
							children: /* @__PURE__ */ Q(pa, {
								variant: "neutral",
								appearance: "ghost",
								size: "sm",
								showTooltip: !1,
								iconOnly: !0,
								label: k,
								"aria-label": k,
								onClick: H,
								disabled: z?.busy,
								"data-slot": "dialog-close",
								leadingIcon: /* @__PURE__ */ Q(o, {})
							})
						}),
						(s || c) && /* @__PURE__ */ $("header", {
							"data-pc-ui": "",
							"data-slot": z ? "alert-dialog-header" : "dialog-header",
							className: Y("flex shrink-0 flex-col", z ? "gap-[var(--pc-resolved-space-stack-gap-compact,0.5rem)] text-start" : "gap-1.5", A && "pe-8", S),
							children: [s && /* @__PURE__ */ Q(pe, {
								id: ee,
								"data-slot": z ? "alert-dialog-title" : "dialog-title",
								"data-pc-heading": "dialog",
								className: Y("[overflow-wrap:anywhere]", E),
								children: s
							}), c && /* @__PURE__ */ Q(me, {
								render: /* @__PURE__ */ Q("div", { "data-pc-ui": "" }),
								id: z?.descriptionId ?? W,
								"data-slot": z ? "alert-dialog-description" : "dialog-description",
								"data-pc-heading": "description",
								className: Y("text-[var(--pc-color-modal-muted-foreground,var(--pc-color-foreground-muted))]", D),
								children: c
							})]
						}),
						u && /* @__PURE__ */ Q(uv, {
							options: u.options,
							value: u.value,
							onChange: u.onChange,
							ariaLabel: u.ariaLabel,
							disabled: u.disabled
						}),
						f && /* @__PURE__ */ Q("div", {
							"data-pc-ui": "",
							"data-slot": "sticky-content",
							className: Y("shrink-0", w),
							children: f
						}),
						(d || u || l) && /* @__PURE__ */ Q(ue, {
							"data-pc-ui": a === "scroll" ? void 0 : "",
							className: Y("flex min-h-0 shrink flex-1 flex-col overflow-hidden", a === "workspace" && ["[--_pc-workspace-title-inset:var(--_pc-dialog-padding)]", "-mx-[var(--_pc-workspace-title-inset)]"], a === "scroll" && "-m-1 [&>[data-pc-scroll-area-viewport]]:m-0"),
							style: G ? { flexBasis: G } : void 0,
							children: /* @__PURE__ */ $("div", {
								"data-pc-ui": "",
								ref: (e) => {
									ne.current = e, e && u && !u.panels && K((t) => Math.max(t, e.scrollHeight));
								},
								style: G ? { flexBasis: G } : void 0,
								"data-slot": "dialog-body",
								className: Y("-m-1 min-h-0 min-w-0 overflow-y-auto scroll-fade-y overscroll-contain p-1", y && "flex-1", a !== "scroll" && "m-0 flex flex-1 flex-col overflow-hidden p-0", a === "workspace" && ["[--pc-color-workspace-main-background:transparent]", "[--pc-color-panel-background:transparent]"], C),
								children: [l && /* @__PURE__ */ $("div", {
									"data-pc-ui": "",
									role: l.variant === "danger" ? "alert" : "status",
									"data-theme": nc(l.variant),
									className: "mb-4 text-sm data-[theme=danger]:flex data-[theme=danger]:items-start data-[theme=danger]:gap-2 data-[theme=danger]:rounded-[var(--pc-radius-2xl)] data-[theme=danger]:px-3 data-[theme=danger]:py-2 data-[theme=danger]:[background:var(--pc-resolved-theme-surface)] data-[theme=danger]:text-[var(--pc-resolved-theme-foreground)]",
									children: [l.variant === "danger" && /* @__PURE__ */ Q(pc, {
										"aria-hidden": "true",
										className: "mt-0.5 size-4 shrink-0"
									}), l.message]
								}), u?.panels ? /* @__PURE__ */ Q("div", {
									"data-pc-ui": "",
									"data-slot": "modal-tab-panels",
									className: "grid min-w-0 grid-cols-1 items-start",
									children: u.options.map((e) => {
										let t = u.panels?.[e.value];
										if (t === void 0) return null;
										let n = e.value === u.value;
										return /* @__PURE__ */ Q(fv, {
											visible: n,
											keepLayout: !0,
											role: "tabpanel",
											"data-active": String(n),
											className: Y("col-start-1 row-start-1 min-w-0", !n && "invisible pointer-events-none"),
											children: t
										}, e.value);
									})
								}) : d]
							})
						}),
						g && /* @__PURE__ */ Q("footer", {
							"data-pc-ui": "",
							"data-slot": z ? "alert-dialog-footer" : "dialog-footer",
							className: Y(fh, T),
							children: g
						})
					]
				})]
			})
		}), /* @__PURE__ */ Q(lb, {
			isOpen: V.confirmationOpen,
			onKeepEditing: V.keepEditing,
			onDiscard: V.discard,
			portalContainer: q,
			ownerLayer: ae,
			copy: i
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
			footer: /* @__PURE__ */ $(ml, { children: [/* @__PURE__ */ Q(pa, {
				label: a?.keepEditingLabel ?? "Keep editing",
				variant: "neutral",
				appearance: "outline",
				onClick: t
			}), /* @__PURE__ */ Q(pa, {
				label: a?.discardLabel ?? "Discard changes",
				variant: "danger",
				onClick: n
			})] })
		})
	}) : null;
}
// ../ui-foundation/src/lib/drawerRecipes.ts
var ub = "group/drawer-popup pointer-events-auto absolute z-50 m-(--drawer-inset,0px) flex h-(--drawer-content-height) max-h-(--drawer-content-max-height,none) min-h-0 w-(--drawer-content-width,auto) flex-col outline-none select-none [interpolate-size:allow-keywords] data-nested-drawer-open:overflow-hidden data-nested-drawer-open:brightness-95 after:pointer-events-none after:absolute after:bg-(--drawer-bleed-background,var(--pc-resolved-theme-surface)) data-[swipe-axis=x]:after:inset-y-0 data-[swipe-axis=x]:after:w-(--bleed) data-[swipe-axis=y]:after:inset-x-0 data-[swipe-axis=y]:after:h-(--bleed) data-[swipe-direction=down]:after:top-full data-[swipe-direction=left]:after:right-full data-[swipe-direction=right]:after:left-full data-[swipe-direction=up]:after:bottom-full [--drawer-content-height:var(--drawer-height,auto)] data-[swipe-axis=y]:[--drawer-content-max-height:calc(100%-1rem)] [--bleed:3rem] [--peek:1rem] [--stack-height:var(--drawer-frontmost-height,var(--drawer-height,0px))] [--stack-peek-offset:max(0px,calc((var(--nested-drawers)-var(--stack-progress))*var(--peek)))] [--stack-progress:clamp(0,var(--drawer-swipe-progress),1)] [--stack-scale-base:max(0,calc(1-(var(--nested-drawers)*var(--stack-step))))] [--stack-scale:clamp(0,calc(var(--stack-scale-base)+(var(--stack-step)*var(--stack-progress))),1)] [--stack-shrink:calc(1-var(--stack-scale))] [--stack-step:0.05] data-[swipe-axis=y]:inset-x-0 data-[swipe-axis=y]:data-nested-drawer-open:h-(--stack-height) data-[swipe-axis=x]:inset-y-0 data-[swipe-axis=x]:flex-row data-[swipe-direction=down]:bottom-0 data-[swipe-direction=down]:origin-bottom data-[swipe-direction=down]:[--closed-transform:translate3d(0,calc(100%+var(--drawer-inset,0px)+2px),0)] data-[swipe-direction=down]:[--translate-y:calc(var(--drawer-snap-point-offset,0px)+var(--drawer-swipe-movement-y)-var(--stack-peek-offset)-(var(--stack-shrink)*var(--stack-height)))] data-[swipe-direction=up]:top-0 data-[swipe-direction=up]:origin-top data-[swipe-direction=up]:[--closed-transform:translate3d(0,calc(-100%-var(--drawer-inset,0px)-2px),0)] data-[swipe-direction=up]:[--translate-y:calc(var(--drawer-snap-point-offset,0px)+var(--drawer-swipe-movement-y)+var(--stack-peek-offset)+(var(--stack-shrink)*var(--stack-height)))] data-[swipe-direction=left]:left-0 data-[swipe-direction=left]:origin-left data-[swipe-direction=left]:[--closed-transform:translate3d(calc(-100%-var(--drawer-inset,0px)-2px),0,0)] data-[swipe-direction=left]:[--translate-x:calc(var(--drawer-swipe-movement-x)+var(--stack-peek-offset)+(var(--stack-shrink)*100%))] data-[swipe-direction=right]:right-0 data-[swipe-direction=right]:origin-right data-[swipe-direction=right]:[--closed-transform:translate3d(calc(100%+var(--drawer-inset,0px)+2px),0,0)] data-[swipe-direction=right]:[--translate-x:calc(var(--drawer-swipe-movement-x)-var(--stack-peek-offset)-(var(--stack-shrink)*100%))] pc-drawer-popup bg-[var(--pc-color-drawer-background,var(--pc-resolved-theme-surface))] text-[var(--pc-color-drawer-foreground,var(--pc-resolved-theme-foreground))] [--pc-resolved-autofill-backing:var(--pc-color-drawer-background,var(--pc-resolved-theme-surface))] rounded-[var(--pc-radius-drawer,var(--pc-radius-3xl))] border border-[var(--pc-color-border)] text-sm shadow-xl [--drawer-bleed-background:transparent] [--drawer-inset:0.5rem] [--drawer-stacked-shadow:0_-20px_25px_-5px_rgb(0_0_0/0.1),0_-8px_10px_-6px_rgb(0_0_0/0.1)] data-[swipe-direction=down]:data-nested-drawer-open:shadow-(--drawer-stacked-shadow) motion-reduce:transition-none", db = "absolute inset-0 bg-[var(--pc-color-backdrop)] data-ending-style:opacity-0 data-starting-style:opacity-0 motion-reduce:transition-none", fb = "flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden overscroll-contain rounded-[inherit] transition-opacity duration-[var(--pc-motion-duration-content,160ms)] motion-reduce:transition-none select-text group-data-nested-drawer-open/drawer-popup:opacity-0 group-data-nested-drawer-swiping/drawer-popup:opacity-100 group-data-swiping/drawer-popup:select-none motion-reduce:transition-none", pb = "preload-always", mb = "inset-0 z-[1050] flex h-full w-full overflow-clip", hb = "shrink-0 bg-inherit p-(--_pc-overlay-content-inset)", gb = "border-b border-[var(--pc-color-border)]", _b = "text-[var(--pc-color-drawer-foreground,var(--pc-resolved-theme-foreground))] break-words", e8 = "text-[var(--pc-color-drawer-muted-foreground,var(--pc-color-foreground-muted))] break-words", t8 = "min-h-0 w-full min-w-0 flex-1 overflow-y-auto scroll-fade-y overflow-x-hidden [scrollbar-width:thin] [scrollbar-color:var(--pc-color-depth-3,var(--pc-palette-divider))_transparent] [&::-webkit-scrollbar]:w-[6px] [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-[var(--pc-color-depth-3,var(--pc-palette-divider))] [&::-webkit-scrollbar-thumb]:rounded-[var(--pc-radius-full)]", n8 = Y("px-[var(--pc-resolved-space-inset-spacious,1rem)] py-[var(--pc-resolved-space-inset-spacious,1rem)] bg-[color:color-mix(in oklab,var(--pc-resolved-theme-surface) 90%, rgba(0,0,0,0))]", "bg-inherit p-(--_pc-overlay-content-inset)"), r8 = Y("px-[var(--pc-resolved-space-inset-spacious,1rem)] py-[var(--pc-resolved-space-inset,0.75rem)] bg-[color:color-mix(in oklab,var(--pc-resolved-theme-surface) 96%, rgba(0,0,0,0))]", "bg-inherit px-(--_pc-overlay-content-inset)"), i8 = {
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
function l8({ isOpen: e, onClose: t, onOpenChangeComplete: n, onKeyDown: r, unsavedChanges: i = !1, discardConfirmation: a, side: s = "right", size: c, title: l, description: u, headerActions: d, variant: f, onBack: g, backButtonLabel: _ = "Back", backButtonDisabled: v = !1, children: y, portalContainer: b, overlayClassName: x, contentClassName: S, bodyClassName: C, closeOnOverlayClick: w = !0, closeOnEscape: T = !0, trapFocus: E = !0, restoreFocus: D = !0, initialFocusRef: O, ariaLabel: k, ariaLabelledby: A, ariaDescribedby: j, contentRef: M, fullSize: N = !1, rootClassName: P, showCloseButton: F = !0, showSwipeHandle: I = !1, closeButtonDisabled: R = !1, closeButtonClassName: z, closeButtonLabel: B, stickyContent: V, stickyContentClassName: H, contentFooter: U, footer: ee, showHeaderDivider: W = !1, keepMounted: te = !1, animationMode: ne = pb }) {
	let G = ib(), K = dr(e, G?.onOwnerInvalidated ?? t), re = dv(K, i, t, G?.busy), q = re.requestClose, [J, ie] = dl(K), [ae, oe] = dl(K);
	K && !J && ie(!0), K && !ae && oe(!0);
	let se = il((e) => {
		e || ie(!1), n?.(e);
	}, [n]), ce = ul(null), le = ul(null), ue = ul(null), de = N ? "full" : c ?? "md";
	ue.current === null && (ue.current = `pc-drawer-${String(++c8)}`);
	let fe = ue.current, pe = ll(() => ({ size: i8[s][de] }), [de, s]), me = no(), he = or(), ge = b ?? he, _e = fl(a8, o8, s8);
	cl(() => {
		K && tn();
	}, [K]), m({
		containerRef: ce,
		isOpen: K,
		instanceId: fe,
		priority: h.drawer,
		scope: ge
	}), p({
		closeOnEscape: T,
		containerRef: ce,
		instanceId: fe,
		isOpen: K && !!ge,
		onClose: q,
		trapFocus: E && !!ge
	});
	let et = il((e) => {
		ce.current = e, M?.(e);
	}, [M]);
	cl(() => {
		let e = ce.current;
		e?.toggleAttribute("inert", !K);
		let t = ge?.ownerDocument;
		if (!D || !t) {
			le.current = null;
			return;
		}
		let n = t.activeElement;
		if (K) {
			!le.current && n instanceof HTMLElement && n !== t.body && !e?.contains(n) && (le.current = n);
			return;
		}
		let r = typeof D == "object" ? D.current : null, i = r?.isConnected ? r : le.current;
		le.current = null, i?.isConnected && (n === t.body || e?.contains(n)) && i.focus({ preventScroll: !0 });
	}, [
		K,
		ge,
		D
	]);
	let tt = il(() => {
		K && w && t && L(fe) && q?.();
	}, [
		K,
		w,
		t,
		q,
		fe
	]), nt = il((e) => {
		e.stopPropagation();
	}, []), rt = ll(() => Y(ge ? `absolute ${mb}` : `fixed ${mb}`, x), [x, ge]), it = Y(ub, "pc-sheet-motion", ne === "standard" && "transition-none", pe.size, fc("drawer"), S, "max-w-[calc(100%-1rem)]"), at = ll(() => B ?? k ?? "Close drawer", [k, B]), ot = nc(f), st = sl(), ct = sl(), lt = A || (l ? st : void 0), ut = j || (u ? ct : void 0), dt = lt ? void 0 : k, ft = ge ?? me ?? _e;
	if (!ft) return null;
	let pt = !!g, mt = !!(l || u || d || pt || F && t), ht = !!(I && s === "bottom" && q), gt = mt && /* @__PURE__ */ Q("header", {
		"data-pc-ui": "",
		className: Y(hb, ht && "pbs-[var(--pc-space-4,1rem)] pbe-[var(--_pc-drawer-swipe-header-after,var(--pc-space-4,1rem))]", W && gb),
		children: /* @__PURE__ */ $("div", {
			"data-pc-ui": "",
			className: Y("flex justify-between", "gap-[var(--pc-resolved-space-inline-gap-spacious,0.75rem)]", l ? "items-start" : "items-center"),
			children: [/* @__PURE__ */ $("div", {
				"data-pc-ui": "",
				className: "min-w-0 flex-1 space-y-1.5",
				children: [l && /* @__PURE__ */ Q(p3, {
					id: lt,
					"data-slot": "drawer-title",
					"data-pc-heading": "pane",
					className: _b,
					children: l
				}), u && /* @__PURE__ */ Q(l2, {
					id: ut,
					"data-slot": "drawer-description",
					"data-pc-heading": "description",
					className: e8,
					children: u
				})]
			}), /* @__PURE__ */ $("div", {
				"data-pc-ui": "",
				"data-base-ui-swipe-ignore": ht || void 0,
				"data-pc-heading": l ? "pane" : void 0,
				className: Y("flex shrink-0 items-center", "gap-[var(--pc-resolved-space-inline-gap,0.5rem)]", l && "translate-y-[calc(0.5lh-50%)]"),
				children: [
					pt && g && /* @__PURE__ */ Q(pa, {
						variant: "neutral",
						appearance: "ghost",
						size: "sm",
						label: _,
						onClick: g,
						disabled: v,
						iconOnly: !0,
						leadingIcon: /* @__PURE__ */ Q(mc, {})
					}),
					d,
					F && t && /* @__PURE__ */ Q("span", {
						"data-pc-ui": "",
						className: Y("flex shrink-0", z),
						children: /* @__PURE__ */ Q(pa, {
							variant: "neutral",
							appearance: "ghost",
							size: "sm",
							showTooltip: !1,
							"data-slot": "drawer-close",
							label: at,
							onClick: q,
							disabled: R || G?.busy,
							iconOnly: !0,
							leadingIcon: /* @__PURE__ */ Q(o, {})
						})
					})
				]
			})]
		})
	}), _t = /* @__PURE__ */ Q(nf, {
		className: U ? uh : "flex-1",
		viewportFill: !U,
		observeContent: !!U,
		children: /* @__PURE__ */ Q("div", {
			"data-pc-ui": "",
			className: Y(t8, U && "min-h-0 min-w-0 flex-[0_1_auto]", C),
			children: y
		})
	});
	return /* @__PURE__ */ $(ml, { children: [/* @__PURE__ */ Q(ob, {
		drawerSide: s,
		open: K,
		onOpenChangeComplete: se,
		onClose: q,
		instanceId: fe,
		priority: h.drawer,
		trapFocus: E,
		portalContainer: ge,
		closeOnOverlayClick: w,
		closeOnEscape: T,
		children: /* @__PURE__ */ $(d4, {
			container: ft,
			keepMounted: te && ae,
			hidden: !K && !J,
			"data-pc-ui": "",
			onClick: nt,
			className: Y(rt, P, !K && !J && "hidden", K || J ? "pointer-events-auto" : "pointer-events-none"),
			role: "presentation",
			"aria-hidden": !K,
			children: [/* @__PURE__ */ Q(o2, {
				render: /* @__PURE__ */ Q("button", {
					"data-pc-ui": "",
					type: "button"
				}),
				forceRender: !0,
				"data-pc-ui": "",
				"data-pc-motion": ne === "standard" ? "none" : void 0,
				className: Y(db, "pc-sheet-backdrop-motion", ne === "standard" && "transition-none"),
				"aria-label": at,
				"data-slot": "drawer-backdrop",
				onPointerDown: (e) => {
					e.preventDefault();
				},
				tabIndex: -1,
				"aria-hidden": "true",
				onClick: (e) => {
					e.stopPropagation(), tt();
				}
			}), /* @__PURE__ */ Q(d6, {
				"data-pc-ui": "",
				className: "pointer-events-none absolute inset-0 overflow-clip",
				children: /* @__PURE__ */ $(u4, {
					ref: et,
					"data-base-ui-swipe-transform-only": "",
					"data-pc-motion": ne === "standard" ? "none" : void 0,
					onClick: nt,
					onKeyDown: (e) => {
						K && L(fe) && r?.(e), e.defaultPrevented && e.preventBaseUIHandler();
					},
					initialFocus: () => L(fe) ? O?.current ?? (!G || ce.current) : !1,
					finalFocus: D,
					"data-pc-ui": "",
					role: G?.role ?? "dialog",
					"aria-busy": G?.busy || void 0,
					"aria-labelledby": lt,
					"aria-describedby": [ut, G?.descriptionId].filter(Boolean).join(" ") || void 0,
					"aria-label": dt,
					tabIndex: -1,
					"data-theme": ot,
					"data-side": s,
					"data-swipe-axis": s === "left" || s === "right" ? "x" : "y",
					className: Y("pointer-events-auto", it),
					children: [ht && /* @__PURE__ */ $("div", {
						"data-pc-ui": "",
						"data-slot": "drawer-masthead",
						"data-base-ui-swipe-handle": "",
						"data-disabled": G?.busy || void 0,
						"data-base-ui-swipe-ignore": G?.busy || void 0,
						children: [/* @__PURE__ */ Q("div", {
							"aria-hidden": "true",
							"data-pc-ui": "",
							"data-slot": "drawer-swipe-handle",
							children: /* @__PURE__ */ Q("span", { "data-pc-ui": "" })
						}), gt]
					}), /* @__PURE__ */ $(c2, {
						"data-pc-ui": "",
						"data-drawer-internals": "",
						className: Y(fb),
						children: [
							!ht && gt,
							V ? /* @__PURE__ */ Q("div", {
								"data-pc-ui": "",
								className: Y("flex-shrink-0", r8, H),
								"data-slot": "sticky-content",
								children: V
							}) : null,
							U ? /* @__PURE__ */ $("div", {
								"data-pc-ui": "",
								className: Y(lh, "flex-1"),
								children: [_t, /* @__PURE__ */ Q("div", {
									"data-pc-ui": "",
									"data-slot": "drawer-content-footer",
									className: dh,
									children: U
								})]
							}) : _t,
							ee ? /* @__PURE__ */ Q("div", {
								"data-pc-ui": "",
								"data-slot": "drawer-footer",
								className: Y(fh, n8),
								children: ee
							}) : null
						]
					})]
				})
			})]
		})
	}), /* @__PURE__ */ Q(lb, {
		isOpen: re.confirmationOpen,
		onKeepEditing: re.keepEditing,
		onDiscard: re.discard,
		portalContainer: ge,
		copy: a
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
}, d8 = u8(_e), f8 = u8(gs), p8 = u8(fs), m8 = u8(ro), h8 = u8(ui), g8 = u8(gi);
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
	let p = !l && t === "result" && n === void 0 && r === void 0 && i === void 0, m = o ?? (t === "result" ? "centre" : "start"), h = u_({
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
		className: to(c?.className, l && "rounded-none border-x-0", p && [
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
		children: /* @__PURE__ */ Q(uc, { children: /* @__PURE__ */ Q(d_, {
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
		container: Y("text-left py-[var(--pc-resolved-space-inset-compact,0.5rem)] group-data-[stuck=true]:py-[calc(var(--pc-resolved-space-inset-compact,0.5rem)/2)]", ex),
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
	let x = hx[u], S = d ? _x[d] : null, C = gx[l], w = a ? a === "p" : typeof r == "string" || typeof r == "number", T = Y("pc-geometry", cx, x.container, C.container, S?.container, f), E = Y(ux, x.layout, C.layout, S?.layout, p), D = Y(px, x.titleWrapper, C.titleWrapper, S?.titleWrapper, m), O = Y(dx, C.title, h), k = Y(mx, C.leading, _), A = Y("min-w-0 max-w-full", C.trailing, v), j = Y(fx, C.subtitle, g), M = Y(C.titleMeta, y), N = b ? /* @__PURE__ */ $("div", {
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
				className: Y(lx, O),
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
	return (n = {}) => Y(e, Object.keys(t.variants).map((e) => {
		let r = n[e] ?? t.defaultVariants?.[e];
		return r == null ? void 0 : t.variants[e][String(r)];
	}), n.className);
}
// ../ui/src/lib/CashierLivePreview.tsx
var n5 = rl(() => import("./CashierLivePreviewRenderer-t2oLvmuM.js"));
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
		className: to(fc("circularProgress"), "relative block h-full w-full", r),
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
				className: to("transition-[stroke-dashoffset] duration-[var(--pc-motion-duration-content,160ms)]", "motion-reduce:transition-none", "ease-[var(--pc-motion-ease-reveal)]", "will-change-[stroke-dashoffset]")
			})]
		}), c && /* @__PURE__ */ Q("div", {
			"data-pc-ui": "",
			"data-slot": "circular-progress-content",
			className: to("absolute inset-[18%] flex items-center justify-center", i),
			children: c
		})]
	});
}
export { ru as $, a1 as A, eg as B, c3 as C, m1 as D, _1 as E, s_ as F, lh as G, _h as H, l_ as I, um as J, sh as K, gg as L, p_ as M, f_ as N, d1 as O, c_ as P, au as Q, lg as R, ab as S, uv as T, uh as U, tg as V, dh as W, nf as X, rf as Y, ou as Z, m8 as _, ax as a, l8 as b, tx as c, ox as d, tu as et, sx as f, p8 as g, f8 as h, e5 as i, nu as it, __ as j, u1 as k, ex as l, d8 as m, r5 as n, iu as nt, nx as o, _8 as p, _m as q, t5 as r, _l as rt, rx as s, u5 as t, eu as tt, ix as u, h8 as v, e3 as w, cb as x, g8 as y, cg as z };
