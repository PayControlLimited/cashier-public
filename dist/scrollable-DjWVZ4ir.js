/* CASHIER_CORE_CRYPTO_SELECT=0 */
import { Mt as e, jt as t } from "./purchase-i0xtX9tk.js";
import { $ as n, $t as r, Ai as i, B as a, Bi as o, Bn as s, Br as c, Bt as l, Ct as u, Di as d, En as f, Et as p, Fi as m, Fn as h, Gt as g, Ir as _, It as v, Jr as y, Kr as b, Kt as x, Li as S, Ln as ee, Lr as C, Lt as te, Ni as w, Nr as T, Ot as E, Pi as D, Pn as O, Pt as k, Q as A, Qt as ne, Ri as j, Rr as M, Rt as re, Sr as N, St as ie, Tt as ae, Un as oe, Ur as P, V as se, Vr as F, Vt as ce, W as I, Wr as L, Wt as le, X as R, Xr as z, Xt as ue, Yr as de, Yt as fe, Z as pe, Zt as me, _i as he, _r as ge, an as _e, ar as B, at as et, br as tt, bt as nt, cn as rt, cr as V, ct as it, di as at, dr as H, dt as U, et as W, fr as G, ft as ot, gt as st, hr as ct, i as lt, ir as ut, it as dt, ji as ft, ki as K, kt as pt, ln as q, lr as mt, nn as ht, nr as gt, nt as _t, on as en, or as J, ot as tn, q as nn, qr as rn, qt as an, rr as on, rt as sn, sn as Y, sr as cn, st as ln, tr as un, tt as dn, un as fn, ur as pn, vn as mn, wt as hn, x as gn, xt as _n, yn as er, yr as tr, z as nr, zi as rr, zn as ir, zt as ar } from "./useCopyToClipboard-DPzertaA.js";
import { a as or } from "./uiTheme-BvYnAb1f.js";
import * as X from "react";
import { createContext as sr, createElement as cr, forwardRef as lr, useCallback as Z, useContext as ur, useEffect as dr, useId as fr, useLayoutEffect as pr, useMemo as mr, useRef as hr, useState as gr, useSyncExternalStore as _r } from "react";
import { Fragment as ei, jsx as Q, jsxs as ti } from "react/jsx-runtime";
import * as ni from "react-dom";
// ../field-rules/src/fieldOverrides.ts
var ri = /* @__PURE__ */ new Set([
	"	",
	"\n",
	"\v",
	"\f",
	"\r",
	" "
]), ii = (e) => {
	let t = 0, n = e.length;
	for (; t < n && ri.has(e[t]);) t += 1;
	for (; n > t && ri.has(e[n - 1]);) --n;
	return e.slice(t, n);
}, ai = (e) => typeof e == "string" ? ii(e) : typeof e == "boolean" ? String(e) : typeof e == "number" && Number.isFinite(e) ? ii(String(e)) : "", oi = (e) => e instanceof Error ? e.message : String(e), si = (e, { onInvalidPattern: t } = {}) => {
	if (!e || e.length === 0) return [];
	let n = [];
	for (let r of e) {
		let e = r.when?.fieldId, i = r.when?.pattern, a = r.set;
		if (e && i && a) try {
			n.push({
				fieldId: e,
				guard: new RegExp(i),
				set: a
			});
		} catch (e) {
			t?.(i, oi(e));
		}
	}
	return n;
}, ci = (e, t) => {
	let n = {};
	for (let { fieldId: r, guard: i, set: a } of e) {
		let e = ai(t[r]);
		e.length !== 0 && (Array.from(e).length > 512 || i.test(e) && (a.rule && (n.rule = a.rule), a.required && (n.required = a.required), a.hidden !== void 0 && (n.hidden = a.hidden)));
	}
	return n;
}, li = (e, t, n) => {
	if (!e.overrides || e.overrides.length === 0) return e;
	let { overrides: r, ...i } = e, a = i, { rule: o, required: s, hidden: c } = ci(t, n);
	return o === void 0 && s === void 0 && c === void 0 || ((o !== void 0 || s !== void 0) && (a.validation = {
		...e.validation,
		...o === void 0 ? {} : { rules: [o] },
		...s === void 0 ? {} : { required: s }
	}), c !== void 0 && (a.hidden = c)), a;
}, ui = "This field is required", di = "Invalid value", fi = (e, t = {}) => {
	if (!/^(0[1-9]|1[0-2])[0-9]{2}$/.test(e)) return !1;
	let n = t.maxFutureYears ?? 19;
	if (!Number.isInteger(n) || n < 0 || n > 49) return !1;
	let r = t.now ?? /* @__PURE__ */ new Date();
	if (!Number.isFinite(r.getTime())) return !1;
	let i = r.getUTCFullYear() % 100, a = r.getUTCMonth() + 1, o = Number(e.slice(0, 2)), s = (Number(e.slice(2, 4)) - i + 100) % 100;
	return !(s > n || s === 0 && o < a || s === n && o > a);
}, pi = (e, t) => typeof e == "string" && e.trim().length > 0 ? e : t, mi = (e) => {
	if (!e || e.length === 0) return [];
	let t = [];
	for (let n of e) {
		let { pattern: e } = n;
		if (typeof e == "string" && e.length !== 0) try {
			t.push({
				pattern: e,
				regex: new RegExp(e),
				message: pi(n.invalidMessage, di)
			});
		} catch (t) {
			if (process.env.NODE_ENV !== "production") {
				let n = t instanceof Error ? t.message : String(t);
				console.warn("[validation] Unable to compile RegExp for pattern \"%s\": %s", e, n);
			}
		}
	}
	return t;
}, hi = (e, { forceRequired: t = !1 } = {}) => {
	let n = t || !!e?.required?.value, r = mi(e?.rules), i = !!e?.iban?.value, a = e?.expiryDate, o = a?.value === !0;
	if (!n && r.length === 0 && !i && !o) return;
	let s = n ? {
		value: !0,
		invalidMessage: pi(e?.required?.invalidMessage, ui)
	} : void 0, c = i ? {
		value: !0,
		invalidMessage: pi(e?.iban?.invalidMessage, di)
	} : void 0, l = a?.value === !0 ? {
		value: !0,
		maxFutureYears: a.maxFutureYears ?? 19,
		invalidMessage: pi(a.invalidMessage, di)
	} : void 0;
	return {
		...s ? { required: s } : {},
		...c ? { iban: c } : {},
		...l ? { expiryDate: l } : {},
		...r.length > 0 ? { rules: r } : {}
	};
}, gi = (n, r) => {
	let i = hi(n, r), a = !!i?.required, o = i?.required?.invalidMessage ?? ui, s = !!i?.iban?.value, c = i?.iban?.invalidMessage ?? di, l = i?.expiryDate;
	return {
		config: i,
		evaluate: (n, u) => {
			let d = !!u?.includeRequired;
			if (n == null) return d && a ? o : void 0;
			let f = null;
			if (typeof n == "string" ? f = n : (typeof n == "number" || typeof n == "boolean") && (f = String(n)), f === null || ii(f).length === 0) return d && a ? o : void 0;
			if (Array.from(f).length > 512) return i?.rules?.[0]?.message ?? di;
			let p = s ? e(f) : f;
			for (let { regex: e, message: t } of i?.rules ?? []) if (!e.test(p)) return t;
			if (s && !t(f)) return c;
			if (l && !fi(f, {
				now: r?.now?.(),
				maxFutureYears: l.maxFutureYears
			})) return l.invalidMessage;
		}
	};
};
// ../../node_modules/@base-ui/react/use-render/useRender.mjs
function _i(e) {
	return ft(e.defaultTagName ?? "div", e, e);
}
// ../ui-foundation/src/lib/icons/CloseIcon.tsx
function ea({ className: e, strokeWidth: t = d }) {
	return /* @__PURE__ */ Q(he, {
		"data-pc-ui": "",
		size: 16,
		"aria-hidden": "true",
		focusable: "false",
		className: e,
		strokeWidth: t
	});
}
// ../../node_modules/@base-ui/react/floating-ui-react/utils/enqueueFocus.mjs
var ta = 0;
function na(e, t = {}) {
	let { preventScroll: n = !1, sync: r = !1, shouldFocus: i } = t;
	cancelAnimationFrame(ta);
	function a() {
		(!i || i()) && e?.focus({ preventScroll: n });
	}
	if (r) return a(), m;
	let o = requestAnimationFrame(a);
	return ta = o, () => {
		ta === o && (cancelAnimationFrame(o), ta = 0);
	};
}
// ../../node_modules/@base-ui/react/floating-ui-react/utils/markOthers.mjs
var ra = {
	inert: /* @__PURE__ */ new WeakMap(),
	"aria-hidden": /* @__PURE__ */ new WeakMap()
}, ia = "data-base-ui-inert", aa = {
	inert: /* @__PURE__ */ new WeakSet(),
	"aria-hidden": /* @__PURE__ */ new WeakSet()
}, oa = /* @__PURE__ */ new WeakMap(), sa = 0;
function ca(e) {
	return e ? de(e) ? e.host : ca(e.parentNode) : null;
}
var la = (e, t) => t.map((t) => {
	if (e.contains(t)) return t;
	let n = ca(t);
	return e.contains(n) ? n : null;
}).filter((e) => e != null), ua = (e) => {
	let t = /* @__PURE__ */ new Set();
	return e.forEach((e) => {
		let n = e;
		for (; n && !t.has(n);) t.add(n), n = n.parentNode;
	}), t;
}, da = (e, t, n) => {
	let r = [], i = (e) => {
		e && !n.has(e) && Array.from(e.children).forEach((e) => {
			F(e) !== "script" && (t.has(e) ? i(e) : r.push(e));
		});
	};
	return i(e), r;
};
function fa(e, t, n, r, { mark: i = !0 }) {
	let a = null;
	r ? a = "inert" : n && (a = "aria-hidden");
	let o = null, s = null, c = la(t, e), l = i ? da(t, ua(c), new Set(c)) : [], u = [], d = [];
	if (a) {
		let e = ra[a], n = function(e) {
			return aa[e];
		}(a);
		s = n, o = e;
		let r = la(t, Array.from(t.querySelectorAll("[aria-live]"))), i = c.concat(r);
		da(t, ua(i), new Set(i)).forEach((t) => {
			let r = t.getAttribute(a), i = r !== null && r !== "false", o = (e.get(t) || 0) + 1;
			e.set(t, o), u.push(t), o === 1 && i && n.add(t), i || t.setAttribute(a, a === "inert" ? "" : "true");
		});
	}
	return i && l.forEach((e) => {
		let t = (oa.get(e) || 0) + 1;
		oa.set(e, t), d.push(e), t === 1 && e.setAttribute(ia, "");
	}), sa += 1, () => {
		o && u.forEach((e) => {
			let t = (o.get(e) || 0) - 1;
			o.set(e, t), t || (!s?.has(e) && a && e.removeAttribute(a), s?.delete(e));
		}), i && d.forEach((e) => {
			let t = (oa.get(e) || 0) - 1;
			oa.set(e, t), t || e.removeAttribute(ia);
		}), --sa || (ra.inert = /* @__PURE__ */ new WeakMap(), ra["aria-hidden"] = /* @__PURE__ */ new WeakMap(), aa.inert = /* @__PURE__ */ new WeakSet(), aa["aria-hidden"] = /* @__PURE__ */ new WeakSet(), oa = /* @__PURE__ */ new WeakMap());
	};
}
function pa(e, t = {}) {
	let { ariaHidden: n = !1, inert: r = !1, mark: i = !0 } = t;
	return fa(e, T(e[0]).body, n, r, { mark: i });
}
// ../../node_modules/@base-ui/react/floating-ui-react/components/FloatingFocusManager.mjs
function ma(e, t) {
	let n = L(cn(e));
	return e instanceof n.KeyboardEvent ? "keyboard" : e instanceof n.FocusEvent ? t || "keyboard" : "pointerType" in e ? e.pointerType || "keyboard" : "touches" in e ? "touch" : e instanceof n.MouseEvent ? t || (e.detail === 0 ? "keyboard" : "mouse") : "";
}
var ha = 20, ga = [];
function _a() {
	ga = ga.filter((e) => e.deref()?.isConnected);
}
function eo(e) {
	_a(), e && F(e) !== "body" && (ga.push(new WeakRef(e)), ga.length > ha && (ga = ga.slice(-20)));
}
function to() {
	return _a(), ga[ga.length - 1]?.deref();
}
function no(e) {
	if (e.hasAttribute("tabindex") && !e.hasAttribute("data-tabindex") || !e.getAttribute("role")?.includes("dialog")) return;
	let t = ar(e).filter((e) => {
		let t = e.getAttribute("data-tabindex") || "";
		return g(e) || e.hasAttribute("data-tabindex") && !t.startsWith("-");
	}), n = e.getAttribute("tabindex");
	t.length === 0 ? n !== "0" && (e.setAttribute("tabindex", "0"), e.setAttribute("data-tabindex", "0")) : (n !== "-1" || e.hasAttribute("data-tabindex") && e.getAttribute("data-tabindex") !== "-1") && (e.setAttribute("tabindex", "-1"), e.setAttribute("data-tabindex", "-1"));
}
function ro(e) {
	let { context: t, children: n, disabled: r = !1, initialFocus: i = !0, returnFocus: a = !0, restoreFocus: o = !1, modal: c = !0, closeOnFocusOut: u = !0, openInteractionType: d = "", nextFocusableElement: f, previousFocusableElement: m, beforeContentFocusGuardRef: h, externalTree: y, getInsideElements: S } = e, C = "rootStore" in t ? t.rootStore : t, w = C.useState("open"), E = C.useState("domReferenceElement"), D = C.useState("floatingElement"), { events: O, dataRef: k } = C.context, A = M(() => k.current.floatingContext?.nodeId), ne = i === !1, N = ir(E) && ne, ie = Y(i), ae = Y(a), oe = Y(d), P = Y(w), se = Y(c), I = p(y), L = pt(), R = X.useRef(!1), z = X.useRef(!1), ue = X.useRef(!1), de = X.useRef(null), fe = X.useRef(""), pe = X.useRef(""), he = X.useRef(null), ge = X.useRef(null), _e = j(he, h, L?.beforeInsideRef), et = j(ge, L?.afterInsideRef), nt = tt(), V = tt(), it = en(), at = L != null, U = ee(D), W = M((e = U) => e ? x(e) : []), G = M(() => S?.().filter((e) => e != null) ?? []);
	X.useEffect(() => {
		if (r || !c) return;
		let e = T(U);
		return q(e, "keydown", function(e) {
			e.key === "Tab" && J(U, B(T(U))) && W().length === 0 && !N && H(e);
		});
	}, [
		r,
		U,
		c,
		N,
		W
	]), X.useEffect(() => {
		if (r || !w) return;
		let e = T(U);
		function t() {
			ue.current = !1;
		}
		return rt(q(e, "pointerdown", function(e) {
			let t = cn(e), n = G(), r = J(D, t) || J(E, t) || J(L?.portalNode, t) || n.some((e) => e === t || J(e, t));
			ue.current = !r, pe.current = e.pointerType || "keyboard", t?.closest("[data-base-ui-click-trigger]") && (z.current = !0, V.start(0, () => {
				z.current = !1;
			}));
		}, !0), q(e, "pointerup", t, !0), q(e, "pointercancel", t, !0), q(e, "keydown", function() {
			pe.current = "keyboard";
		}, !0), t);
	}, [
		r,
		D,
		E,
		U,
		w,
		L,
		V,
		G
	]), X.useEffect(() => {
		if (r || !u) return;
		let e = T(U);
		function t(t) {
			let n = t.relatedTarget, r = t.currentTarget, i = cn(t);
			c && n == null && i != null && J(D, i) && eo(i), queueMicrotask(() => {
				let a = A(), s = C.context.triggerElements, l = G(), u = n?.hasAttribute(v("focus-guard")) && [
					he.current,
					ge.current,
					L?.beforeInsideRef.current,
					L?.afterInsideRef.current,
					L?.beforeOutsideRef.current,
					L?.afterOutsideRef.current,
					_n(m),
					_n(f)
				].includes(n), d = !(J(E, n) || J(D, n) || J(n, D) || J(L?.portalNode, n) || l.some((e) => e === n || J(e, n)) || s.hasMatchingElement((e) => J(e, n)) || u || I && (re(I.nodesRef.current, a).find((e) => J(e.context?.elements.floating, n) || J(e.context?.elements.domReference, n)) || te(I.nodesRef.current, a).find((e) => [e.context?.elements.floating, ee(e.context?.elements.floating)].includes(n) || e.context?.elements.domReference === n)));
				if (r === E && U && no(U), o && r !== E && !me(i) && B(e) === e.body) {
					if (b(U) && (U.focus(), o === "popup")) {
						it.request(() => {
							U.focus();
						});
						return;
					}
					let e = W(), t = de.current, n = (t && e.includes(t) ? t : null) || e[e.length - 1] || U;
					b(n) && n.focus();
				}
				k.current.insideReactTree ? k.current.insideReactTree = !1 : (N || !c) && n && d && !z.current && (N || n !== to()) && (R.current = !0, C.setOpen(!1, fn(mn, t)));
			});
		}
		let n = b(E) ? E : null;
		if (D || n) return rt(n && q(n, "focusout", t), n && q(n, "pointerdown", function() {
			z.current = !0, V.start(0, () => {
				z.current = !1;
			});
		}), D && q(D, "focusin", function(e) {
			let t = cn(e);
			g(t) && (de.current = t);
		}), D && q(D, "focusout", t), D && L && q(D, "focusout", function() {
			ue.current || (k.current.insideReactTree = !0, nt.start(0, () => {
				k.current.insideReactTree = !1;
			}));
		}, !0));
	}, [
		r,
		E,
		D,
		U,
		c,
		I,
		L,
		C,
		u,
		o,
		W,
		N,
		A,
		k,
		nt,
		V,
		it,
		f,
		m,
		G
	]), X.useEffect(() => {
		if (r || !D || !w) return;
		let e = Array.from(L?.portalNode?.querySelectorAll(`[${v("portal")}]`) || []), t = (I ? te(I.nodesRef.current, A()) : []).find((e) => ir(e.context?.elements.domReference || null))?.context?.elements.domReference, n = pa([
			D,
			...e,
			he.current,
			ge.current,
			L?.beforeOutsideRef.current,
			L?.afterOutsideRef.current,
			...G(),
			t,
			_n(m),
			_n(f),
			N ? E : null
		].filter((e) => e != null), {
			ariaHidden: c || N,
			mark: !1
		}), i = pa([D, ...e].filter((e) => e != null));
		return () => {
			i(), n();
		};
	}, [
		w,
		r,
		E,
		D,
		c,
		L,
		N,
		I,
		A,
		f,
		m,
		G
	]), _(() => {
		if (!w || r || !b(U)) return;
		fe.current = "", pe.current = "";
		let e = T(U), t = B(e);
		queueMicrotask(() => {
			let n = ie.current, r = typeof n == "function" ? n(oe.current || "") : n;
			if (r === void 0 || r === !1 || J(U, t)) return;
			let i = null, a = () => (i ??= W(U))[0] || U, o;
			o = r === !0 || r === null ? a() : _n(r), o ||= a();
			let s = J(U, B(e));
			na(o, {
				preventScroll: o === U,
				shouldFocus() {
					if (!P.current) return !1;
					let n = B(e);
					return !se.current && n !== t && !J(U, n) ? !1 : s ? !0 : !(n !== o && J(U, n));
				}
			});
		});
	}, [
		r,
		w,
		U,
		W,
		ie,
		oe,
		P,
		se
	]), _(() => {
		if (r || !U) return;
		let e = T(U), t = B(e), n = oe.current == null;
		eo(t);
		function i(e) {
			if (e.open || (fe.current = ma(e.nativeEvent, pe.current)), e.reason === "trigger-hover" && e.nativeEvent.type === "mouseleave" && (R.current = !0), e.reason === "outside-press") {
				if (e.nested) R.current = !1;
				else if (mt(e.nativeEvent) || pn(e.nativeEvent)) R.current = !1;
				else {
					let e = !1;
					T(U).createElement("div").focus({ get preventScroll() {
						return e = !0, !1;
					} }), e ? R.current = !1 : R.current = !0;
				}
			}
		}
		O.on("openchange", i);
		function a(e) {
			let r = ae.current, i = typeof r == "function" ? r(e) : r;
			if (i === void 0 || i === !1) return null;
			i === null && (i = !0);
			let a = E?.isConnected ? E : null, o = t?.isConnected && F(t) !== "body" ? t : null, s = n ? o || a : a || o;
			return s ||= to() || null, typeof i == "boolean" ? s : _n(i) || s || null;
		}
		return () => {
			O.off("openchange", i);
			let t = B(e), n = G(), r = J(D, t) || n.some((e) => e === t || J(e, t)) || I && re(I.nodesRef.current, A(), !1).some((e) => J(e.context?.elements.floating, t)), o = ae.current, s = fe.current, c = a(s);
			queueMicrotask(() => {
				var n = c;
				let i = n ? g(n) ? n : x(n)[0] || n : null, a = typeof o != "boolean";
				if (o && !R.current && b(i) && (a || i === t || t === e.body || r)) {
					let e = { preventScroll: !0 };
					s === "keyboard" && (e.focusVisible = !0), i.focus(e);
				}
				R.current = !1;
			});
		};
	}, [
		r,
		D,
		U,
		ae,
		oe,
		O,
		I,
		E,
		A,
		G
	]), _(() => {
		if (!ct || w || !D) return;
		let e = B(T(D));
		b(e) && s(e) && J(D, e) && e.blur();
	}, [w, D]), _(() => {
		if (!r && L) return L.setFocusManagerState({
			modal: c,
			closeOnFocusOut: u,
			open: w,
			onOpenChange: C.setOpen,
			domReference: E
		}), () => {
			L.setFocusManagerState(null);
		};
	}, [
		r,
		L,
		c,
		w,
		C,
		u,
		E
	]), _(() => {
		if (!r && U) return no(U), () => {
			queueMicrotask(_a);
		};
	}, [r, U]);
	let ot = !r && (!c || !N) && (at || c);
	return /*#__PURE__*/ ti(X.Fragment, { children: [
		ot && /*#__PURE__*/ Q(ht, {
			"data-type": "inside",
			ref: _e,
			onFocus: (e) => {
				if (c) {
					let e = W();
					na(e[e.length - 1]);
				} else L?.portalNode && (R.current = !1, le(e, L.portalNode) ? l(E)?.focus() : _n(m ?? L.beforeOutsideRef)?.focus());
			}
		}),
		n,
		ot && /*#__PURE__*/ Q(ht, {
			"data-type": "inside",
			ref: et,
			onFocus: (e) => {
				c ? na(W()[0]) : L?.portalNode && (u && (R.current = !0), le(e, L.portalNode) ? ce(E)?.focus() : _n(f ?? L.afterOutsideRef)?.focus());
			}
		})
	] });
}
// ../../node_modules/@base-ui/react/floating-ui-react/hooks/useClick.mjs
function io(e, t = {}) {
	let { enabled: n = !0, event: r = "click", toggle: i = !0, ignoreMouse: a = !1, stickIfOpen: o = !0, touchOpenDelay: c = 0, reason: l = h } = t, u = "rootStore" in e ? e.rootStore : e, d = u.context.dataRef, f = X.useRef(void 0), p = en(), m = tt(), g = X.useMemo(() => {
		function e(e, t, n, r) {
			let i = fn(l, t, n);
			e && r === "touch" && c > 0 ? m.start(c, () => {
				u.setOpen(!0, i);
			}) : u.setOpen(e, i);
		}
		function t(e, t, n) {
			let r = d.current.openEvent, a = u.select("domReferenceElement") !== t;
			return e && a || !e || !i ? !0 : r && o ? !n(r.type) : !1;
		}
		return {
			onPointerDown(e) {
				f.current = V(e.pointerType, !0) && pn(e.nativeEvent) ? "virtual" : e.pointerType;
			},
			onMouseDown(n) {
				let i = f.current, o = n.nativeEvent, c = u.select("open");
				if (n.button !== 0 || r === "click" || V(i, !0) && a) return;
				let l = t(c, n.currentTarget, (e) => e === "click" || e === "mousedown"), d = cn(o);
				if (s(d)) {
					e(l, o, d, i);
					return;
				}
				let m = n.currentTarget;
				p.request(() => {
					e(l, o, m, i);
				});
			},
			onClick(n) {
				if (r === "mousedown-only") return;
				let i = f.current;
				r === "mousedown" && i ? f.current = void 0 : V(i, !0) && a || e(t(u.select("open"), n.currentTarget, (e) => e === "click" || e === "mousedown" || e === "keydown" || e === "keyup"), n.nativeEvent, n.currentTarget, i);
			},
			onKeyDown() {
				f.current = void 0;
			}
		};
	}, [
		d,
		r,
		a,
		l,
		u,
		o,
		i,
		p,
		m,
		c
	]);
	return X.useMemo(() => n ? { reference: g } : D, [n, g]);
}
// ../../node_modules/@base-ui/react/floating-ui-react/hooks/useListNavigation.mjs
var ao = "Escape";
function oo(e) {
	return ct && e.movementX === 0 && e.movementY === 0;
}
function so(e, t, n) {
	switch (e) {
		case "vertical": return t;
		case "horizontal": return n;
		default: return t || n;
	}
}
function co(e, t) {
	return so(t, e === "ArrowUp" || e === "ArrowDown", e === "ArrowLeft" || e === "ArrowRight");
}
function lo(e, t, n) {
	return so(t, e === "ArrowDown", n ? e === "ArrowLeft" : e === "ArrowRight") || e === "Enter" || e === " " || e === "";
}
function uo(e, t) {
	let { listRef: n, activeIndex: r, onNavigate: i = () => {}, enabled: a = !0, selectedIndex: o = null, allowEscape: s = !1, loopFocus: c = !1, nested: l = !1, rtl: u = !1, virtual: d = !1, focusItemOnOpen: m = "auto", focusItemOnHover: h = !0, openOnArrowKeyDown: g = !0, disabledIndices: v = void 0, orientation: y = "vertical", parentOrientation: x, id: S, resetOnPointerLeave: C = !0, externalTree: te, grid: w } = t, E = w != null;
	process.env.NODE_ENV !== "production" && (s && (c || console.warn("`useListNavigation` looping must be enabled to allow escaping."), d || console.warn("`useListNavigation` must be virtual to allow escaping.")), y === "vertical" && E && console.warn("In grid list navigation mode, the `orientation` should", "be either \"horizontal\" or \"both\"."));
	let D = "rootStore" in e ? e.rootStore : e, O = D.useState("open"), k = D.useState("floatingElement"), A = D.useState("domReferenceElement"), j = D.context.dataRef, re = ee(k), N = ir(A), ie = Y(re), oe = ae(), P = p(te), se = X.useRef(m), F = X.useRef(o ?? -1), ce = X.useRef(null), I = X.useRef(!0), L = M((e) => {
		i(F.current === -1 ? null : F.current, e);
	}), le = X.useRef(!!k), R = X.useRef(O), z = X.useRef(!1), de = X.useRef(!1), pe = X.useRef(null), me = Y(v), he = Y(O), ge = Y(o), _e = Y(C), et = en(), tt = en(), nt = M(() => {
		function e(e) {
			d ? P?.events.emit("virtualfocus", e) : pe.current = na(e, {
				sync: z.current,
				preventScroll: !0
			});
		}
		let t = n.current[F.current], r = de.current;
		t && e(t), (z.current ? (e) => e() : (e) => et.request(e))(() => {
			let i = n.current[F.current] || t;
			i && (t || e(i), W && (r || !I.current) && i.scrollIntoView?.({
				block: "nearest",
				inline: "nearest"
			}));
		});
	});
	_(() => {
		j.current.orientation = y;
	}, [j, y]), _(() => {
		a && (O && k ? (F.current = o ?? -1, se.current && o != null && (de.current = !0, L())) : le.current && (F.current = -1, L()));
	}, [
		a,
		O,
		k,
		o,
		L
	]), _(() => {
		if (a) {
			if (!O) z.current = !1;
			else if (k) {
				if (r == null) {
					if (z.current = !1, ge.current != null) return;
					if (le.current && (F.current = -1, nt()), (!R.current || !le.current) && se.current && (ce.current != null || se.current === !0 && ce.current == null)) {
						let e = 0, t = () => {
							n.current[0] == null ? (e < 2 && (e ? (e) => tt.request(e) : queueMicrotask)(t), e += 1) : (F.current = ce.current == null || lo(ce.current, y, u) || l ? ue(n) : fe(n), ce.current = null, L());
						};
						t();
					}
				} else ne(n.current, r) || (F.current = r, nt(), de.current = !1);
			}
		}
	}, [
		a,
		O,
		k,
		r,
		ge,
		l,
		n,
		y,
		u,
		L,
		nt,
		tt
	]), _(() => {
		if (!a || k || !P || d || !le.current) return;
		let e = P.nodesRef.current, t = e.find((e) => e.id === oe)?.context?.elements.floating, n = B(T(A ?? t ?? null)), r = e.some((e) => e.context && J(e.context.elements.floating, n));
		t && !r && I.current && t.focus({ preventScroll: !0 });
	}, [
		a,
		k,
		A,
		P,
		oe,
		d
	]), _(() => {
		R.current = O, le.current = !!k;
	}), _(() => {
		O || (ce.current = null, se.current = m);
	}, [O, m]);
	let rt = r != null, V = M((e) => {
		if (!he.current) return;
		let t = n.current.indexOf(e.currentTarget);
		t !== -1 && (F.current !== t || r !== t) && (F.current = t, L(e));
	}), it = M(() => x ?? P?.nodesRef.current.find((e) => e.id === oe)?.context?.dataRef?.current.orientation), at = M(() => ue(n, me.current)), U = M((e) => {
		if (I.current = !1, z.current = !0, e.which === 229 || !he.current && e.currentTarget === ie.current) return;
		if (l && function(e, t, n, r) {
			return t === "both" || t === "horizontal" && r ? e === ao : so(t, n ? e === on : e === gt, e === ut);
		}(e.key, y, u, E)) {
			co(e.key, it()) || H(e), D.setOpen(!1, fn(f, e.nativeEvent)), b(A) && (d ? P?.events.emit("virtualfocus", A) : A.focus());
			return;
		}
		let t = F.current, r = ue(n, v), i = fe(n, v);
		if (N || (e.key === "Home" && (H(e), F.current = r, L(e)), e.key === "End" && (H(e), F.current = i, L(e))), w != null) {
			let t = w(e, F.current, n, y, c, u, v, r, i);
			if (t != null && (F.current = t, L(e)), y === "both") return;
		}
		if (co(e.key, y)) {
			if (H(e), O && !d && B(e.currentTarget.ownerDocument) === e.currentTarget) {
				F.current = lo(e.key, y, u) ? r : i, L(e);
				return;
			}
			lo(e.key, y, u) ? c ? t >= i ? s && t !== n.current.length ? F.current = -1 : (z.current = !1, F.current = r) : F.current = an(n.current, {
				startingIndex: t,
				disabledIndices: v
			}) : F.current = Math.min(i, an(n.current, {
				startingIndex: t,
				disabledIndices: v
			})) : c ? t <= r ? s && t !== -1 ? F.current = n.current.length : (z.current = !1, F.current = i) : F.current = an(n.current, {
				startingIndex: t,
				decrement: !0,
				disabledIndices: v
			}) : F.current = Math.max(r, an(n.current, {
				startingIndex: t,
				decrement: !0,
				disabledIndices: v
			})), ne(n.current, F.current) && (F.current = -1), L(e);
		}
	}), W = X.useMemo(() => ({
		onFocus(e) {
			z.current = !0, V(e);
		},
		onClick: ({ currentTarget: e }) => e.focus({ preventScroll: !0 }),
		onMouseMove(e) {
			oo(e) || (z.current = !0, de.current = !1, h && V(e));
		},
		onPointerLeave(e) {
			if (!he.current || !I.current || e.pointerType === "touch") return;
			z.current = !0;
			let t = e.relatedTarget;
			if (h && !n.current.includes(t) && _e.current && (pe.current?.(), pe.current = null, F.current = -1, L(e), !d)) {
				let e = ie.current, t = B(T(e));
				e && J(e, t) && e.focus({ preventScroll: !0 });
			}
		}
	}), [
		V,
		he,
		ie,
		h,
		n,
		L,
		_e,
		d
	]), G = X.useMemo(() => d && O && rt && { "aria-activedescendant": `${S}-${r}` }, [
		d,
		O,
		rt,
		S,
		r
	]), ot = X.useMemo(() => ({
		...N ? {} : G,
		onKeyDown(e) {
			if (e.key === "Tab" && e.shiftKey && O && !d) {
				let t = cn(e.nativeEvent);
				if (t && !J(ie.current, t)) return;
				H(e), D.setOpen(!1, fn(mn, e.nativeEvent)), b(A) && A.focus();
			} else U(e);
		},
		onPointerMove(e) {
			oo(e) || (I.current = !0);
		}
	}), [
		G,
		U,
		ie,
		N,
		D,
		O,
		d,
		A
	]), st = X.useMemo(() => {
		function e(e) {
			D.setOpen(!0, fn(f, e.nativeEvent, e.currentTarget));
		}
		function t(e) {
			m === "auto" && mt(e.nativeEvent) && (se.current = !d);
		}
		function n(e) {
			se.current = m, m === "auto" && pn(e.nativeEvent) && (se.current = !0);
		}
		return {
			onKeyDown(t) {
				let n = D.select("open");
				I.current = !1;
				let r = t.key.startsWith("Arrow"), i = function(e, t, n) {
					return so(t, n ? e === gt : e === on, e === un);
				}(t.key, it(), u), a = co(t.key, y), o = (l ? i : a) || t.key === "Enter" || t.key.trim() === "";
				if (d && n) return U(t);
				if (n || g || !r) {
					if (o) {
						let e = co(t.key, it());
						ce.current = l && e ? null : t.key;
					}
					l ? i && (H(t), n ? (F.current = at(), L(t)) : e(t)) : a && (ge.current != null && (F.current = ge.current), H(t), !n && g ? e(t) : U(t), n && L(t));
				}
			},
			onFocus(e) {
				D.select("open") && !d && (F.current = -1, L(e));
			},
			onPointerDown: n,
			onPointerEnter: n,
			onMouseDown: t,
			onClick: t
		};
	}, [
		U,
		m,
		at,
		l,
		L,
		D,
		g,
		y,
		it,
		u,
		ge,
		d
	]), ct = X.useMemo(() => ({
		...G,
		...st
	}), [G, st]);
	return X.useMemo(() => a ? {
		reference: ct,
		floating: ot,
		item: W,
		trigger: st
	} : {}, [
		a,
		ct,
		ot,
		st,
		W
	]);
}
// ../../node_modules/@base-ui/react/floating-ui-react/hooks/useTypeahead.mjs
function fo(e, t) {
	let { listRef: n, elementsRef: i, activeIndex: a, onMatch: o, disabledIndices: s, onTyping: c, enabled: l = !0, resetMs: u = 750, selectedIndex: d = null } = t, f = "rootStore" in e ? e.rootStore : e, p = f.useState("open"), m = tt(), h = X.useRef(""), g = X.useRef(d ?? a ?? -1), v = X.useRef(null), y = M((e) => {
		function t(e) {
			let t = function(e) {
				return i?.current[e];
			}(e);
			return t && !me(t) || t?.matches(":disabled") ? !1 : s == null || !r(w, e, s);
		}
		function l(e, n, r = 0) {
			if (e.length === 0) return -1;
			let i = (r % e.length + e.length) % e.length, a = n.toLowerCase();
			for (let n = 0; n < e.length; n += 1) {
				let r = (i + n) % e.length;
				if (e[r]?.toLowerCase().startsWith(a) && t(r)) return r;
			}
			return -1;
		}
		let f = n.current;
		if (h.current.length > 0 && e.key === " " && (H(e), c?.(!0)), h.current.length > 0 && h.current[0] !== " " && l(f, h.current) === -1 && e.key !== " " && c?.(!1), f == null || e.key.length !== 1 || e.ctrlKey || e.metaKey || e.altKey) return;
		p && e.key !== " " && (H(e), c?.(!0));
		let _ = h.current === "";
		_ && (g.current = d ?? a ?? -1), f.every((e, n) => e && t(n) ? e[0]?.toLowerCase() !== e[1]?.toLowerCase() : !0) && h.current === e.key && (h.current = "", g.current = v.current), h.current += e.key, m.start(u, () => {
			h.current = "", g.current = v.current, c?.(!1);
		});
		let y = ((_ ? d ?? a ?? -1 : g.current) ?? 0) + 1, b = l(f, h.current, y);
		b === -1 ? e.key !== " " && (h.current = "", c?.(!1)) : (o?.(b), v.current = b);
	}), b = M((e) => {
		let t = e.relatedTarget, n = f.select("domReferenceElement"), r = f.select("floatingElement");
		J(n, t) || J(r, t) || (m.clear(), h.current = "", g.current = v.current, c?.(!1));
	});
	_(() => {
		(p || d === null) && (m.clear(), v.current = null, h.current !== "" && (h.current = ""));
	}, [
		p,
		d,
		m
	]);
	let x = X.useMemo(() => ({
		onKeyDown: y,
		onBlur: b
	}), [y, b]);
	return X.useMemo(() => l ? {
		reference: x,
		floating: x
	} : {}, [l, x]);
}
// ../../node_modules/@base-ui/utils/inertValue.mjs
function po(e) {
	return S(19) ? e : e ? "true" : void 0;
}
// ../ui-foundation/src/lib/icons/SearchIcon.tsx
function mo({ className: e, strokeWidth: t = d }) {
	return /* @__PURE__ */ Q(at, {
		"data-pc-ui": "",
		size: 20,
		"aria-hidden": "true",
		focusable: "false",
		className: e,
		strokeWidth: t
	});
}
// ../../node_modules/@base-ui/react/utils/styles.mjs
var ho = "base-ui-disable-scrollbar", go = {
	className: ho,
	getElement(e) {
		return /*#__PURE__*/ Q("style", {
			nonce: e,
			href: ho,
			precedence: "base-ui:low",
			children: `.${ho}{scrollbar-width:none}.${ho}::-webkit-scrollbar{display:none}`
		});
	}
};
process.env.NODE_ENV !== "production" && (go.getElement.displayName = "styleDisableScrollbar.getElement");
// ../../node_modules/@base-ui/react/internals/csp-context/CSPContext.mjs
var _o = /*#__PURE__*/ X.createContext(void 0);
process.env.NODE_ENV !== "production" && (_o.displayName = "CSPContext");
var es = { disableStyleElements: !1 };
function ts() {
	return X.useContext(_o) ?? es;
}
// ../../node_modules/@base-ui/utils/clamp.mjs
function ns(e, t = -(2 ** 53 - 1), n = 2 ** 53 - 1) {
	return Math.max(t, Math.min(e, n));
}
function rs(e, t) {
	return Math.max(0, e - t);
}
function is(e, t) {
	if (t <= 0) return 0;
	let n = ns(e, 0, t), r = n, i = t - n, a = r <= 1, o = i <= 1;
	return a && o ? r <= i ? 0 : t : a ? 0 : o ? t : n;
}
// ../ui-foundation/src/lib/nativeInputEvents.ts
var as, os = () => {
	if (as !== void 0) return as ?? void 0;
	let e = (typeof globalThis == "object" ? globalThis : void 0)?.Event;
	return (as = typeof e == "function" ? e : null) ?? void 0;
}, ss = (e) => {
	let t = os();
	if (!t) return;
	let n = { bubbles: !0 }, r = new t("input", n);
	e.dispatchEvent?.(r);
	let i = new t("change", n);
	e.dispatchEvent?.(i);
}, cs = "value", ls = /* @__PURE__ */ new WeakMap(), us = (e) => {
	let t = Object.getPrototypeOf(e);
	if (!t) return;
	let n = ls.get(t);
	if (n !== void 0) return n ?? void 0;
	let r = Object.getOwnPropertyDescriptor(t, cs)?.set;
	if (!r || typeof r != "function") {
		ls.set(t, null);
		return;
	}
	let i = (e, t) => {
		Reflect.apply(r, e, [t]);
	};
	return ls.set(t, i), i;
}, ds = (e, t) => {
	let n = us(e);
	n ? n(e, t) : Reflect.set(e, cs, t);
}, fs = (e, t) => {
	if (e && typeof e == "object" && typeof t == "string") return t.split(".").reduce((e, t) => {
		if (e && typeof e == "object") return e[t];
	}, e);
}, ps = (e, t) => {
	if (e) {
		if (typeof e == "function") e(t);
		else try {
			e.current = t;
		} catch {}
	}
}, ms = (e) => {
	if (e != null) {
		if (typeof e == "string") return e;
		if (e instanceof Error) return e.message;
		if (typeof e == "number" || typeof e == "boolean") return String(e);
	}
}, hs = (e) => e == null ? !1 : typeof e == "string" ? e.length > 0 : typeof e == "number" ? !Number.isNaN(e) : typeof e == "boolean" ? !0 : Array.isArray(e) ? e.length > 0 : e instanceof Date && !Number.isNaN(e.getTime()), gs = (e) => typeof e == "object" && !!e, _s = (e, t) => {
	if (t && gs(e)) return fs(e, t);
}, ec = (e) => e ? typeof e == "boolean" ? e : Array.isArray(e) ? e.some(ec) : gs(e) ? Object.values(e).some(ec) : !!e : !1, tc = ({ forwardedRef: e, field: t, meta: n, form: r, innerRef: i, id: a, name: o, value: s, defaultValue: c, explicitError: l, helperText: u, onChange: d, onBlur: f }) => {
	let p = t?.name ?? o, m = fr(), h = a ?? `${p ?? "field"}-${m}`, { errors: g, touched: _, submitCount: v } = r ?? {}, y = gs(g) ? g : void 0, b = gs(_) ? _ : void 0, x = v ?? 0, S = l ?? n?.error ?? _s(y, p), ee = n?.touched ?? _s(b, p), C = !!(t || r || n), te = S != null, w = C && ec(b), T = te && (l !== void 0 || !C || ee || w || x > 0) ? l ?? ms(S) : void 0, E = T ? void 0 : u, D = Z((t) => {
		ps(e, t), ps(i, t);
	}, [e, i]), O = Z((e) => {
		t?.onChange(e), d?.(e);
	}, [t, d]), k = Z((e) => {
		t?.onBlur(e), f?.(e);
	}, [t, f]), A = t?.value ?? s, ne = hs(A ?? c), j = {};
	return j.ref = D, j.onBlur = k, j.onChange = O, j.id = h, p !== void 0 && (j.name = p), A === void 0 ? c !== void 0 && (j.defaultValue = c) : j.value = A, {
		inputId: h,
		resolvedName: p,
		mergedRef: D,
		handleChange: O,
		handleBlur: k,
		resolvedValue: A,
		hasValue: ne,
		errorContent: T,
		helperContent: E,
		sharedProps: j
	};
}, nc = ({ value: e, required: t = !1, validation: n, validationMode: r = "local", metaTouched: i, submitCount: a, resolvedName: o, setFieldError: s, handleChange: c, handleBlur: l, setManagedError: u, getValueFromChangeEvent: d, getValueFromBlurEvent: f, normalizeValue: p }) => {
	let { config: m, evaluate: h } = mr(() => gi(n, { forceRequired: t }), [t, n]), g = r === "local" && !!m;
	dr(() => {
		r === "external" && u(void 0);
	}, [r, u]);
	let _ = Z((e) => p ? p(e) : e, [p]), v = hr({ display: !1 }), y = hr(0), b = Z(() => {
		let e = y.current;
		return () => {
			e === y.current && (v.current = { display: !1 }, u(void 0));
		};
	}, [u]), x = Z((e, t) => {
		let n = typeof e == "string" ? e : void 0, r = v.current;
		(r.message !== n || r.display !== t) && (v.current = {
			message: n,
			display: t
		}, s && o && s(o, n), u(t ? n : void 0));
	}, [
		o,
		s,
		u
	]), S = Z((e, t) => {
		if (!g) return;
		let n = _(e);
		return h(n, { includeRequired: t });
	}, [
		h,
		_,
		g
	]);
	dr(() => {
		if (!g) return;
		let t = S(e, !0), n = (i ?? (a === void 0 && v.current.display)) || (a ?? 0) > 0;
		x(t, n);
	}, [
		x,
		i,
		S,
		g,
		a,
		e
	]);
	let ee = Z((e) => {
		if (y.current += 1, c(e), !g) return;
		let t = d(e), n = S(t, !0);
		x(n, !!i || (a ?? 0) > 0);
	}, [
		x,
		d,
		c,
		i,
		S,
		g,
		a
	]), C = Z((t) => {
		if (y.current += 1, l(t), !g) return;
		let n = f ? f(t) : e, r = S(n, !0);
		x(r, !0);
	}, [
		x,
		f,
		l,
		S,
		g,
		e
	]);
	return {
		onChange: g ? ee : c,
		onBlur: g ? C : l,
		normalizedValidation: m,
		shouldValidate: g,
		prepareValidationReset: b
	};
}, rc = /* @__PURE__ */ new Set([
	"true",
	"1",
	"yes",
	"y",
	"on"
]), ic = /* @__PURE__ */ new Set([
	"false",
	"0",
	"no",
	"n",
	"off",
	""
]), ac = (e) => {
	if (typeof e == "boolean") return e;
	if (typeof e == "number") return Number.isNaN(e) ? void 0 : e !== 0;
	if (typeof e == "string") {
		let t = e.trim().toLowerCase();
		return rc.has(t) ? !0 : !ic.has(t) && void 0;
	}
}, oc = sr({ hideLabel: !1 }), sc = ({ hideLabel: e = !1, children: t }) => /* @__PURE__ */ Q(oc.Provider, {
	value: { hideLabel: e },
	children: t
}), cc = () => ur(oc), lc = sr({
	isGrouped: !1,
	reserveChildMessageSpace: !0,
	suppressChildMessages: !1
}), uc = ({ children: e, reserveChildMessageSpace: t = !1, suppressChildMessages: n = !0 }) => /* @__PURE__ */ Q(lc.Provider, {
	value: {
		isGrouped: !0,
		reserveChildMessageSpace: t,
		suppressChildMessages: n
	},
	children: e
}), dc = () => ur(lc), fc = "__pcSupportsResponsivePreferenceFieldChrome", pc = (e) => (e[fc] = !0, e), mc = K("[&:has(input:-webkit-autofill)]:[background-color:var(--pc-autofill-surface,var(--pc-color-input-autofill-background))]", "[&:has(textarea:-webkit-autofill)]:[background-color:var(--pc-autofill-surface,var(--pc-color-input-autofill-background))]", "[&:has(select:-webkit-autofill)]:[background-color:var(--pc-autofill-surface,var(--pc-color-input-autofill-background))]", "[&:has(input:-internal-autofill-previewed)]:[background-color:var(--pc-autofill-surface,var(--pc-color-input-autofill-background))]", "[&:has(textarea:-internal-autofill-previewed)]:[background-color:var(--pc-autofill-surface,var(--pc-color-input-autofill-background))]", "[&:has(select:-internal-autofill-previewed)]:[background-color:var(--pc-autofill-surface,var(--pc-color-input-autofill-background))]", "[&:has(input:-internal-autofill-selected)]:[background-color:var(--pc-autofill-surface,var(--pc-color-input-autofill-background))]", "[&:has(textarea:-internal-autofill-selected)]:[background-color:var(--pc-autofill-surface,var(--pc-color-input-autofill-background))]", "[&:has(select:-internal-autofill-selected)]:[background-color:var(--pc-autofill-surface,var(--pc-color-input-autofill-background))]"), hc = K("[--pc-resolved-autofill-colour:var(--pc-internal-autofill-backing,var(--pc-resolved-autofill-backing,transparent))]", "[&:-webkit-autofill]:[box-shadow:0_0_0_1000px_var(--pc-autofill-surface,var(--pc-color-input-autofill-background))_inset,0_0_0_1000px_var(--pc-resolved-autofill-colour,transparent)_inset,0_0_0_1000px_var(--pc-resolved-theme-surface,Canvas)_inset,0_0_0_1000px_Canvas_inset]", "[&:-webkit-autofill]:[-webkit-text-fill-color:var(--pc-color-input-autofill-foreground)]", "[&:-webkit-autofill]:[caret-color:var(--pc-color-input-autofill-foreground)]", "[&:-webkit-autofill]:[background-color:var(--pc-autofill-surface,var(--pc-color-input-autofill-background))]", "[&:-internal-autofill-previewed]:[box-shadow:0_0_0_1000px_var(--pc-autofill-surface,var(--pc-color-input-autofill-background))_inset,0_0_0_1000px_var(--pc-resolved-autofill-colour,transparent)_inset,0_0_0_1000px_var(--pc-resolved-theme-surface,Canvas)_inset,0_0_0_1000px_Canvas_inset]", "[&:-internal-autofill-previewed]:[-webkit-text-fill-color:var(--pc-color-input-autofill-foreground)]", "[&:-internal-autofill-previewed]:[caret-color:var(--pc-color-input-autofill-foreground)]", "[&:-internal-autofill-previewed]:[background-color:var(--pc-autofill-surface,var(--pc-color-input-autofill-background))]", "[&:-internal-autofill-selected]:[box-shadow:0_0_0_1000px_var(--pc-autofill-surface,var(--pc-color-input-autofill-background))_inset,0_0_0_1000px_var(--pc-resolved-autofill-colour,transparent)_inset,0_0_0_1000px_var(--pc-resolved-theme-surface,Canvas)_inset,0_0_0_1000px_Canvas_inset]", "[&:-internal-autofill-selected]:[-webkit-text-fill-color:var(--pc-color-input-autofill-foreground)]", "[&:-internal-autofill-selected]:[caret-color:var(--pc-color-input-autofill-foreground)]", "[&:-internal-autofill-selected]:[background-color:var(--pc-autofill-surface,var(--pc-color-input-autofill-background))]"), gc = K("transition-[background-color] has-[:focus-visible]:transition-none", "duration-[var(--pc-motion-duration-control,100ms)]", "motion-reduce:transition-none"), _c = K("min-h-[var(--pc-size-input-height,2.25rem)] rounded-[var(--pc-radius-input,var(--pc-radius-3xl))] border", "overflow-hidden data-[disabled=true]:opacity-50", gc, "[background-color:var(--pc-color-input-background,var(--pc-palette-input-background,var(--pc-resolved-theme-surface)))]", "hover:[background-color:var(--pc-color-input-background-hover,var(--pc-color-input-background,var(--pc-palette-input-background,var(--pc-resolved-theme-surface))))]", "has-[:focus-visible]:[background-color:var(--pc-color-input-background,var(--pc-palette-input-background,var(--pc-resolved-theme-surface)))]", "has-[:focus-visible]:hover:[background-color:var(--pc-color-input-background-hover,var(--pc-color-input-background,var(--pc-palette-input-background,var(--pc-resolved-theme-surface))))]", "data-[readonly=true]:[background-color:var(--pc-color-input-readonly-background,var(--pc-color-input-background,var(--pc-palette-input-background,var(--pc-resolved-theme-surface))))]", "data-[readonly=true]:hover:[background-color:var(--pc-color-input-readonly-background,var(--pc-color-input-background,var(--pc-palette-input-background,var(--pc-resolved-theme-surface))))]", "data-[disabled=true]:cursor-not-allowed", "data-[disabled=true]:[background-color:var(--pc-color-input-disabled-background,var(--pc-color-input-background,var(--pc-palette-input-background,var(--pc-resolved-theme-surface))))]", "data-[disabled=true]:hover:[background-color:var(--pc-color-input-disabled-background,var(--pc-color-input-background,var(--pc-palette-input-background,var(--pc-resolved-theme-surface))))]", "forced-colors:has-[:focus-visible]:outline forced-colors:has-[:focus-visible]:outline-2", "forced-colors:has-[:focus-visible]:outline-offset-2", "forced-colors:has-[:focus-visible]:outline-[CanvasText]", mc), el = K("min-h-0 rounded-[var(--pc-radius-input-multiline,var(--pc-radius-input,var(--pc-radius-2xl)))]"), tl = "has-[:focus-visible]:[box-shadow:0_0_0_var(--pc-size-input-focus-ring,3px)_var(--pc-color-input-focus-ring,var(--pc-color-input-focus-border,var(--pc-palette-input-focus-border,var(--pc-resolved-theme-foreground))))]", nl = "[box-shadow:0_0_0_var(--pc-size-input-focus-ring,3px)_var(--pc-color-input-focus-ring,var(--pc-color-input-focus-border,var(--pc-palette-input-focus-border,var(--pc-resolved-theme-foreground))))]", rl = K("peer-focus-visible:ring-[length:var(--pc-size-input-focus-ring,3px)]", "peer-focus-visible:ring-[color:var(--pc-color-input-focus-ring,var(--pc-color-input-focus-border,var(--pc-palette-input-focus-border,var(--pc-resolved-theme-foreground))))]", "forced-colors:peer-focus-visible:outline forced-colors:peer-focus-visible:outline-2", "forced-colors:peer-focus-visible:outline-offset-2", "forced-colors:peer-focus-visible:outline-[CanvasText]"), il = K("ring-[length:var(--pc-size-input-focus-ring,3px)]", "ring-[color:var(--pc-color-input-invalid-focus-ring)]", "peer-focus-visible:ring-[color:var(--pc-color-input-invalid-focus-ring)]"), al = "hover:[&:where(:not([data-disabled=true],[data-readonly=true],:disabled,[aria-invalid=true],[aria-disabled=true],[aria-readonly=true],:focus-visible,[aria-expanded=true],:has(:focus-visible,[aria-expanded=true],[aria-invalid=true],:is(input,textarea)[readonly],[data-slot=input-group-control]:disabled)))]:border-[var(--pc-color-input-border-hover,var(--pc-color-input-border,var(--pc-color-border)))]", ol = K("border-[var(--pc-color-input-border,var(--pc-color-border))]", al, "has-[:focus-visible]:border-[var(--pc-color-input-focus-border,var(--pc-palette-input-focus-border,var(--pc-color-input-focus-ring,var(--pc-resolved-theme-foreground))))]", tl, "data-[readonly=true]:border-[var(--pc-color-input-readonly-border,var(--pc-color-input-border,var(--pc-color-border)))]", "data-[readonly=true]:has-[:focus-visible]:border-[var(--pc-color-input-readonly-border,var(--pc-color-input-focus-border,var(--pc-palette-input-focus-border,var(--pc-color-border))))]", "data-[readonly=true]:has-[:focus-visible]:[box-shadow:0_0_0_var(--pc-size-input-focus-ring,3px)_var(--pc-color-input-readonly-focus-ring,var(--pc-color-input-focus-ring))]"), sl = ol, cl = K("[background-color:var(--pc-color-input-invalid-background,var(--pc-color-input-background,var(--pc-palette-input-background,var(--pc-resolved-theme-surface))))]", "hover:[background-color:var(--pc-color-input-invalid-background-hover,var(--pc-color-input-invalid-background,var(--pc-color-input-background-hover,var(--pc-color-input-background,var(--pc-palette-input-background,var(--pc-resolved-theme-surface))))))]", "has-[:focus-visible]:[background-color:var(--pc-color-input-invalid-background,var(--pc-color-input-background,var(--pc-palette-input-background,var(--pc-resolved-theme-surface))))]", "has-[:focus-visible]:hover:[background-color:var(--pc-color-input-invalid-background-hover,var(--pc-color-input-invalid-background,var(--pc-color-input-background-hover,var(--pc-color-input-background,var(--pc-palette-input-background,var(--pc-resolved-theme-surface))))))]", "border-[var(--pc-color-input-danger-border,var(--pc-color-input-invalid-border,var(--pc-palette-input-invalid-border,var(--pc-color-destructive-ink,var(--pc-internal-cashier-field-error-fallback)))))]", "has-[:focus-visible]:border-[var(--pc-color-input-invalid-border,var(--pc-palette-input-invalid-border,var(--pc-color-input-focus-border,var(--pc-palette-input-focus-border,var(--pc-color-destructive-ink,var(--pc-internal-cashier-field-error-fallback))))))]", "has-[:focus-visible]:[box-shadow:0_0_0_var(--pc-size-input-focus-ring,3px)_var(--pc-color-input-invalid-focus-ring,var(--pc-color-input-invalid-border,var(--pc-palette-input-invalid-border,var(--pc-color-destructive-ink,var(--pc-internal-cashier-field-error-fallback)))))]"), ll = K("text-[var(--pc-color-input-foreground,var(--pc-color-input-text,currentColor))]", "caret-[var(--pc-color-input-foreground,var(--pc-color-input-text,currentColor))]", "[&:where(input,textarea):read-only:where(:enabled)]:text-[var(--pc-color-input-readonly-foreground,var(--pc-color-foreground-muted))]"), ul = "placeholder:text-[var(--pc-color-input-placeholder,var(--pc-color-foreground-muted))]", dl = K("disabled:text-[var(--pc-color-input-disabled-foreground,var(--pc-color-input-invalid-foreground,var(--pc-color-input-error-foreground,var(--pc-internal-cashier-field-error-fallback,var(--pc-resolved-theme-foreground)))))]", "text-[var(--pc-color-input-invalid-foreground,var(--pc-color-input-error-foreground,var(--pc-internal-cashier-field-error-fallback,var(--pc-resolved-theme-foreground))))]", "caret-[var(--pc-color-input-invalid-foreground,var(--pc-color-input-error-foreground,var(--pc-internal-cashier-field-error-fallback,var(--pc-resolved-theme-foreground))))]"), fl = "placeholder:text-[var(--pc-color-input-invalid-placeholder,var(--pc-color-input-placeholder,var(--pc-color-foreground-muted)))]", pl = K("disabled:text-[var(--pc-color-input-disabled-foreground,var(--pc-color-input-foreground,var(--pc-color-input-text,currentColor)))]", "disabled:placeholder:text-[var(--pc-color-input-disabled-foreground,var(--pc-color-input-placeholder,var(--pc-color-foreground-muted)))]"), ml = "text-[var(--pc-color-input-icon,var(--pc-color-foreground-muted))]", hl = K("[font-family:var(--pc-font-input-label-family,inherit)]", "text-[length:var(--pc-font-input-label-size,14px)]", "leading-[var(--pc-font-input-label-line-height,20px)]", "[font-weight:var(--pc-font-input-label-weight,500)]", "[letter-spacing:var(--pc-font-input-label-letter-spacing,inherit)]", "[font-style:var(--pc-font-input-label-style,inherit)]", "[text-transform:var(--pc-font-input-label-text-transform,inherit)]"), gl = K("block max-w-full whitespace-normal [overflow-wrap:anywhere]", hl), _l = K(gl, "text-[var(--pc-color-input-label-foreground,var(--pc-color-foreground-muted))]"), eu = "text-[var(--pc-color-input-error-foreground,var(--pc-internal-cashier-field-error-fallback,var(--pc-resolved-theme-foreground)))]", tu = "mb-[var(--pc-space-input-label-gap,0.25rem)]", nu = "gap-[var(--pc-space-input-label-gap,0.25rem)]", ru = "[--pc-internal-sidebar-row-hover:var(--pc-color-depth-2,var(--pc-color-sidebar-accent,var(--pc-palette-navigation-hover-background)))]", iu = "mt-[var(--pc-space-input-label-gap,0.75rem)] block max-w-full", au = {
	error: "[font-family:var(--pc-font-input-error-family,inherit)] text-[length:var(--pc-font-input-error-size,var(--_pc-input-message-size,14px))] leading-[var(--pc-font-input-error-line-height,var(--_pc-input-message-line-height,20px))] [font-weight:var(--pc-font-input-error-weight,400)] [letter-spacing:var(--pc-font-input-error-letter-spacing,inherit)] [font-style:var(--pc-font-input-error-style,inherit)] [text-transform:var(--pc-font-input-error-text-transform,inherit)]",
	helper: "[font-family:var(--pc-font-input-helper-family,inherit)] text-[length:var(--pc-font-input-helper-size,var(--_pc-input-message-size,14px))] leading-[var(--pc-font-input-helper-line-height,var(--_pc-input-message-line-height,20px))] [font-weight:var(--pc-font-input-helper-weight,400)] [letter-spacing:var(--pc-font-input-helper-letter-spacing,inherit)] [font-style:var(--pc-font-input-helper-style,inherit)] [text-transform:var(--pc-font-input-helper-text-transform,inherit)]"
}, ou = {
	error: "text-[var(--pc-color-input-error-foreground,var(--pc-internal-cashier-field-error-fallback,var(--pc-resolved-theme-foreground)))]",
	helper: "text-[var(--pc-color-input-helper-foreground,var(--pc-color-foreground-muted))]",
	darkError: "text-[var(--pc-color-input-error-foreground,var(--pc-internal-cashier-field-error-fallback,var(--pc-resolved-theme-foreground)))]",
	darkHelper: "text-[var(--pc-color-input-helper-foreground,var(--pc-color-foreground-muted))]"
}, su = {
	error: `${iu} ${au.error} ${ou.error}`,
	helper: `${iu} ${au.helper} ${ou.helper}`,
	darkError: `${iu} ${au.error} ${ou.darkError}`,
	darkHelper: `${iu} ${au.helper} ${ou.darkHelper}`
}, cu = "flex items-center", lu = ml, uu = [_c].join(" "), du = "px-[var(--pc-space-input-padding-x,0.875rem)]", fu = "px-[var(--pc-space-input-padding-x,0.875rem)]", pu = {
	neutralLight: ol,
	neutralDark: ol,
	errorLight: cl,
	errorDark: cl
}, mu = "text-[length:var(--pc-font-size-input,var(--pc-internal-cashier-input-size-fallback,16px))] leading-[var(--pc-font-line-height-input,20px)] [font-family:var(--pc-font-input-family,inherit)] [font-weight:var(--pc-font-input-weight,inherit)] [letter-spacing:var(--pc-font-input-letter-spacing,inherit)] [font-size-adjust:var(--pc-font-size-adjust,none)]", hu = "py-[var(--pc-space-input-padding-y,0.5rem)]", gu = "py-[var(--pc-space-input-padding-y,0.5rem)]", _u = "py-[var(--pc-space-input-padding-y,0.5rem)]", ed = "py-[var(--pc-space-input-padding-y,0.5rem)]", td = "py-[calc(var(--pc-space-input-padding-y,0.5rem)*0.75)]", nd = "py-[calc(var(--pc-space-input-padding-y,0.5rem)*0.75)]", rd = `${hu} ${mu}`, id = `${gu} ${mu}`, ad = `${_u} ${mu}`, od = `${ed} ${mu}`, sd = `${td} ${mu}`, cd = `${nd} ${mu}`, ld = {
	typography: mu,
	padding: {
		default: hu,
		hiddenDefault: gu,
		select: _u,
		hiddenSelect: ed,
		compact: td,
		hiddenCompact: nd
	},
	spacing: {
		default: rd,
		hiddenDefault: id,
		textarea: `${mu} py-[calc(var(--pc-space-input-padding-y,0.25rem)*3)]`,
		hiddenTextarea: `${mu} py-[calc(var(--pc-space-input-padding-y,0.25rem)*3)]`,
		select: ad,
		hiddenSelect: od,
		compact: sd,
		selectCompact: sd,
		hiddenCompact: cd,
		hiddenSelectCompact: cd
	}
}, ud = hc, dd = [
	"peer w-full bg-transparent outline-0 px-0",
	ll,
	ul,
	ud
].join(" "), fd = [
	"peer block w-full min-h-16 resize-none field-sizing-content bg-transparent px-0 outline-0",
	ll,
	ul,
	ud
].join(" "), $ = {
	container: "flex flex-col",
	label: { floating: "absolute max-w-full overflow-hidden text-ellipsis whitespace-nowrap pointer-events-none leading-tight transition-colors duration-[var(--pc-motion-duration-control,100ms)] motion-reduce:transition-none" },
	control: ld,
	wrapper: {
		base: uu,
		inline: "relative flex w-full items-center",
		block: "relative flex w-full",
		spacing: du,
		spacingCompact: fu,
		spacingWithLabel: du,
		spacingWithLabelCompact: "px-[var(--pc-space-input-padding-x,0.875rem)]",
		spacingWithoutLabel: fu,
		spacingWithoutLabelCompact: "px-[var(--pc-space-input-padding-x,0.875rem)]",
		tone: pu
	},
	adornment: {
		base: cu,
		dark: lu
	},
	gap: "gap-[var(--pc-space-input-gap,0.625rem)]",
	inner: "relative flex-1",
	input: {
		base: dd,
		textarea: fd
	},
	messages: {
		base: iu,
		tone: ou,
		composed: su
	}
}, pd = {
	container: $.container,
	message: {
		base: iu,
		errorTone: ou.error,
		helperTone: ou.helper,
		darkErrorTone: ou.darkError,
		darkHelperTone: ou.darkHelper
	},
	adornment: {
		base: cu,
		darkTone: lu
	}
}, md = $.messages.composed, hd = $.adornment, gd = $.inner, _d = $.gap, ef = $.control, tf = $.wrapper.inline, nf = $.wrapper.block, rf = $.wrapper.base, af = ol, of = sl, sf = cl, cf = $.wrapper.spacingWithLabel, lf = $.wrapper.spacingWithLabelCompact, uf = $.wrapper.spacingWithoutLabel, df = $.wrapper.spacingWithoutLabelCompact, ff = $.input.base, pf = $.input.textarea, mf = "appearance-none [&::-webkit-search-decoration]:hidden [&::-webkit-search-cancel-button]:hidden [&::-webkit-search-results-button]:hidden [&::-webkit-search-results-decoration]:hidden", hf = "appearance-none [font-variant-numeric:tabular-nums] [&::-webkit-calendar-picker-indicator]:hidden [&::-webkit-calendar-picker-indicator]:appearance-none [&::-webkit-inner-spin-button]:hidden [&::-webkit-clear-button]:hidden";
// ../ui-foundation/src/lib/InputClearButton.tsx
function gf({ label: e, onClear: t }) {
	return /* @__PURE__ */ Q(lt, {
		type: "button",
		variant: "neutral",
		appearance: "ghost",
		size: "xs",
		iconOnly: !0,
		label: e,
		leadingIcon: /* @__PURE__ */ Q(ea, {}),
		"data-slot": "input-clear-button",
		onMouseDown: (e) => {
			e.preventDefault();
		},
		onClick: (e) => {
			e.preventDefault(), e.stopPropagation(), t();
		}
	});
}
function _f(e) {
	!e || e.disabled || e.readOnly || (ds(e, ""), ss(e), e.focus({ preventScroll: !0 }));
}
// ../ui-foundation/src/lib/utils/text.ts
function ep(e) {
	if (typeof e == "string" || typeof e == "number") return String(e);
}
// ../ui-foundation/src/lib/FieldControlAction.tsx
var tp = "__pcSupportsFieldControlAction", np = (e) => (e[tp] = !0, e), rp = sr(null), ip = rp.Provider;
function ap({ children: e }) {
	let t = ur(rp);
	return /* @__PURE__ */ Q(ip, {
		value: null,
		children: t ? /* @__PURE__ */ ti("div", {
			"data-pc-ui": "",
			"data-slot": "field-control-action-row",
			className: K("flex w-full min-w-0 gap-3", t.alignment === "start" ? "items-start" : "items-center"),
			children: [/* @__PURE__ */ Q("div", {
				"data-pc-ui": "",
				className: "min-w-0 flex-1",
				children: e
			}), /* @__PURE__ */ Q("div", {
				"data-pc-ui": "",
				"data-slot": "field-control-action",
				className: "flex shrink-0",
				children: t.action
			})]
		}) : e
	});
}
// ../ui-foundation/src/lib/FieldLayout.tsx
function op({ styles: e, tone: t = "light", messageClassName: n, error: r, helper: a, errorClassName: o, helperClassName: s, reserveSpace: c = !0, messageId: l }) {
	let u = ep(r), d = ep(a), f = i(e.error, t === "dark" ? e.darkErrorTone : void 0, n, o), p = i(e.helper, t === "dark" ? e.darkHelperTone : void 0, n, s);
	if (r) return /* @__PURE__ */ Q("span", {
		"data-pc-ui": "",
		id: l,
		"data-slot": "field-message",
		className: f,
		title: u,
		role: "alert",
		children: r
	});
	if (a) return /* @__PURE__ */ Q("span", {
		"data-pc-ui": "",
		id: l,
		"data-slot": "field-message",
		className: p,
		title: d,
		children: a
	});
	if (!c) return null;
	let m = i(p, "opacity-0 select-none pointer-events-none");
	return /* @__PURE__ */ Q("span", {
		"data-pc-ui": "",
		id: l,
		"data-slot": "field-message",
		className: m,
		"aria-hidden": "true",
		children: "message placeholder"
	});
}
function sp({ baseClassName: e, containerClassName: t, belowFieldContent: n, belowFieldContentClassName: r, belowFieldContentInheritsTheme: a = !0, children: o, style: s, dataTheme: c, ...l }) {
	let u = i(e, or("field"), t), { styles: d, tone: f, messageClassName: p, error: m, helper: h, errorClassName: g, helperClassName: _, reserveSpace: v, messageId: y } = l, b = n == null ? null : /* @__PURE__ */ Q("div", {
		"data-pc-ui": "",
		"data-slot": "field-below-content",
		className: i("mt-4", r),
		children: /* @__PURE__ */ Q(ip, {
			value: null,
			children: n
		})
	}), x = v !== !1 || m || h ? /* @__PURE__ */ Q(ip, {
		value: null,
		children: /* @__PURE__ */ Q(op, {
			styles: d,
			tone: f,
			messageClassName: p,
			error: m,
			helper: h,
			errorClassName: g,
			helperClassName: _,
			reserveSpace: v,
			messageId: y
		})
	}) : null;
	return a ? /* @__PURE__ */ ti("div", {
		"data-pc-ui": "",
		className: u,
		style: s,
		"data-theme": c,
		children: [
			o,
			b,
			x
		]
	}) : /* @__PURE__ */ ti("div", {
		"data-pc-ui": "",
		className: u,
		style: s,
		children: [
			/* @__PURE__ */ Q("div", {
				"data-pc-ui": "",
				"data-theme": c,
				children: o
			}),
			b,
			x && /* @__PURE__ */ Q("div", {
				"data-pc-ui": "",
				"data-theme": c,
				children: x
			})
		]
	});
}
// ../ui-foundation/src/lib/formFieldVisuals.ts
var cp = "pointer-events-none h-4 w-4 shrink-0 transition-transform duration-[var(--pc-motion-duration-disclosure,160ms)] ease-[var(--pc-motion-ease-reveal)] motion-reduce:transition-none", lp = ({ hideLabel: e, isCompact: t, withLabelDefaultClassName: n, hiddenLabelDefaultClassName: r, withLabelCompactClassName: i, hiddenLabelCompactClassName: a }) => e ? t ? a ?? r : r : t ? i ?? n : n, up = ({ isOpen: e = !1, spinOnGroupFocus: t = !1 }) => K(cp, e && "rotate-180", t && "group-focus-within:rotate-180"), dp = (e) => up(e), fp = ({ variant: e, hasError: t = !1 }) => ({
	variant: e,
	dataTheme: e === "neutral" ? void 0 : gn(e)
}), pp = "pc-skeleton-shimmer block max-w-full rounded-[calc(var(--pc-radius-lg)*4)] [background:var(--pc-color-depth-3,var(--pc-palette-inset-background))] motion-reduce:animate-none", mp = lr(function({ as: e = "div", className: t, "aria-hidden": n = !0, "data-slot": r, ...a }, o) {
	let s = {
		...a,
		"data-pc-ui": "",
		ref: o,
		"aria-hidden": n,
		"data-slot": r ?? "skeleton",
		className: i(pp, t)
	};
	return cr(e, s);
});
mp.displayName = "Skeleton";
// ../ui-foundation/src/lib/icons/ChevronDownIcon.tsx
function hp({ className: e, strokeWidth: t = d }) {
	return /* @__PURE__ */ Q(z, {
		"data-pc-ui": "",
		size: 16,
		"aria-hidden": "true",
		focusable: "false",
		className: e,
		strokeWidth: t
	});
}
// ../../node_modules/@base-ui/utils/useControlled.mjs
function gp({ controlled: e, default: t, name: n, state: r = "value" }) {
	let { current: i } = X.useRef(e !== void 0), [a, o] = X.useState(t), s = i && e !== void 0 ? e : a;
	if (process.env.NODE_ENV !== "production") {
		X.useEffect(() => {
			i !== (e !== void 0) && C([
				`A component is changing the ${i ? "" : "un"}controlled ${r} state of ${n} to be ${i ? "un" : ""}controlled.`,
				"Elements should not switch from uncontrolled to controlled (or vice versa).",
				`Decide between using a controlled or uncontrolled ${n} element for the lifetime of the component.`,
				"The nature of the state is determined during the first render. It's considered controlled if the value is not `undefined`.",
				"More info: https://fb.me/react-controlled-components"
			].join("\n"));
		}, [
			r,
			n,
			e
		]);
		let { current: a } = X.useRef(t);
		X.useEffect(() => {
			!i && _p(a) !== _p(t) && C([`A component is changing the default ${r} state of an uncontrolled ${n} after being initialized. To suppress this warning opt to use a controlled ${n}.`].join("\n"));
		}, [t]);
	}
	return [s, X.useCallback((e) => {
		i || o(e);
	}, [])];
}
function _p(e) {
	let t = 0, n = /* @__PURE__ */ new WeakMap();
	try {
		return JSON.stringify(e, function(e, r) {
			if (!(e === "_owner" && this != null && typeof this == "object" && "$$typeof" in this)) {
				if (typeof r == "bigint") return `__bigint__:${r}`;
				if (typeof r == "object" && r) {
					let e = n.get(r);
					if (e !== void 0) return `__object__:${e}`;
					n.set(r, t), t += 1;
				}
				return r;
			}
		}) ?? `__top__:${typeof e}`;
	} catch {
		return "__unserializable__";
	}
}
// ../../node_modules/@base-ui/react/internals/composite/list/CompositeListContext.mjs
var em = /*#__PURE__*/ X.createContext({
	register: () => {},
	unregister: () => {},
	subscribeMapChange: () => () => {},
	nextIndexRef: { current: 0 }
});
process.env.NODE_ENV !== "production" && (em.displayName = "CompositeListContext");
// ../../node_modules/@base-ui/react/internals/composite/list/useCompositeListItem.mjs
function tm(e = {}) {
	let { guess: t, label: n, metadata: r, textRef: i, index: a } = e, { register: o, unregister: s, subscribeMapChange: c, nextIndexRef: l } = X.useContext(em), u = X.useRef(-1), [d, f] = X.useState(a == null && t ? () => {
		if (u.current === -1) {
			let e = l.current;
			l.current += 1, u.current = e;
		}
		return u.current;
	} : -1), p = a ?? d, m = X.useRef(null), h = X.useCallback((e) => {
		let t = m.current;
		t && s(t), m.current = e, e && o(e, {
			metadata: r ?? null,
			index: a ?? null,
			label: n,
			textRef: i
		});
	}, [
		a,
		o,
		s,
		r,
		n,
		i
	]);
	return _(() => {
		if (a == null) return c((e) => {
			let t = m.current ? e.get(m.current)?.index : null;
			t != null && f(t);
		});
	}, [a, c]), {
		ref: h,
		index: p
	};
}
// ../../node_modules/@base-ui/react/toolbar/root/ToolbarRootContext.mjs
var nm = /*#__PURE__*/ X.createContext(void 0);
process.env.NODE_ENV !== "production" && (nm.displayName = "ToolbarRootContext");
function rm(e) {
	let t = X.useContext(nm);
	if (t === void 0 && !e) throw Error(process.env.NODE_ENV === "production" ? o(69) : "Base UI: ToolbarRootContext is missing. Toolbar parts must be placed within <Toolbar.Root>.");
	return t;
}
// ../../node_modules/@base-ui/react/internals/composite/composite.mjs
var im = "ArrowUp", am = "ArrowDown", om = "ArrowLeft", sm = "ArrowRight", cm = "Home", lm = /* @__PURE__ */ new Set([
	im,
	am,
	om,
	sm,
	cm,
	"End"
]), um = "Shift", dm = [
	um,
	"Control",
	"Alt",
	"Meta"
];
function fm(e) {
	return !!(b(e) && e.tagName === "INPUT" && e.selectionStart != null || b(e) && e.tagName === "TEXTAREA");
}
function pm(e, t, n, r) {
	if (!e || !t || !t.scrollTo) return;
	let i = e.scrollLeft, a = e.scrollTop, o = e.clientWidth < e.scrollWidth, s = e.clientHeight < e.scrollHeight;
	if (o && r !== "vertical") {
		let r = mm(e, t, "left"), a = hm(e), o = hm(t);
		n === "ltr" && (r + t.offsetWidth + o.scrollMarginRight > e.scrollLeft + e.clientWidth - a.scrollPaddingRight ? i = r + t.offsetWidth + o.scrollMarginRight - e.clientWidth + a.scrollPaddingRight : r - o.scrollMarginLeft < e.scrollLeft + a.scrollPaddingLeft && (i = r - o.scrollMarginLeft - a.scrollPaddingLeft)), n === "rtl" && (r - o.scrollMarginLeft < e.scrollLeft + a.scrollPaddingLeft ? i = r - o.scrollMarginLeft - a.scrollPaddingLeft : r + t.offsetWidth + o.scrollMarginRight > e.scrollLeft + e.clientWidth - a.scrollPaddingRight && (i = r + t.offsetWidth + o.scrollMarginRight - e.clientWidth + a.scrollPaddingRight));
	}
	if (s && r !== "horizontal") {
		let n = mm(e, t, "top"), r = hm(e), i = hm(t);
		n - i.scrollMarginTop < e.scrollTop + r.scrollPaddingTop ? a = n - i.scrollMarginTop - r.scrollPaddingTop : n + t.offsetHeight + i.scrollMarginBottom > e.scrollTop + e.clientHeight - r.scrollPaddingBottom && (a = n + t.offsetHeight + i.scrollMarginBottom - e.clientHeight + r.scrollPaddingBottom);
	}
	e.scrollTo({
		left: i,
		top: a,
		behavior: "auto"
	});
}
function mm(e, t, n) {
	let r = n === "left" ? "offsetLeft" : "offsetTop", i = 0;
	for (; t.offsetParent && (i += t[r], t.offsetParent !== e);) t = t.offsetParent;
	return i;
}
function hm(e) {
	let t = getComputedStyle(e);
	return {
		scrollMarginTop: parseFloat(t.scrollMarginTop) || 0,
		scrollMarginRight: parseFloat(t.scrollMarginRight) || 0,
		scrollMarginBottom: parseFloat(t.scrollMarginBottom) || 0,
		scrollMarginLeft: parseFloat(t.scrollMarginLeft) || 0,
		scrollPaddingTop: parseFloat(t.scrollPaddingTop) || 0,
		scrollPaddingRight: parseFloat(t.scrollPaddingRight) || 0,
		scrollPaddingBottom: parseFloat(t.scrollPaddingBottom) || 0,
		scrollPaddingLeft: parseFloat(t.scrollPaddingLeft) || 0
	};
}
// ../../node_modules/@base-ui/react/internals/composite/list/CompositeList.mjs
function gm(e) {
	let { children: t, elementsRef: n, labelsRef: r, onMapChange: i } = e, a = M(i), [, o] = X.useState(!1), s = rr(eh).current, c = rr(_m).current, l = X.useRef(0), u = X.useRef(!0), d = X.useRef(null), f = X.useRef(null), p = M(() => {
		u.current || (u.current = !0, o((e) => !e));
	}), m = M((e, t) => {
		c.set(e, t), p();
	}), h = M((e) => {
		c.delete(e), p();
	}), g = M((e) => {
		let t = /* @__PURE__ */ new Map();
		return n.current.length = 0, r && (r.current.length = 0), e.forEach((e) => {
			t.set(e.element, {
				...e.registration.metadata ?? {},
				index: e.index
			}), n.current[e.index] = e.element, r && (r.current[e.index] = e.registration.label === void 0 ? e.registration.textRef?.current?.textContent ?? e.element.textContent : e.registration.label);
		}), l.current = n.current.length, t;
	});
	function v(e) {
		if (f.current?.disconnect(), f.current = null, typeof MutationObserver != "function" || e.length < 2) return;
		let t = new MutationObserver((n) => {
			if (!rh(n)) return;
			let r = null;
			for (let n of e) if (n.isConnected) {
				if (r && ih(r, n) > 0) {
					t.disconnect(), p();
					return;
				}
				r = n;
			}
		});
		f.current = t;
		let n = /* @__PURE__ */ new Set();
		for (let t = 1; t < e.length; t += 1) {
			let r = nh(e[t - 1], e[t]);
			r && n.add(r);
		}
		n.forEach((e) => t.observe(e, { childList: !0 }));
	}
	let y = M(() => {
		let [e, t] = th(c), n = g(e), r = d.current, i = !r || r.length !== e.length || e.some((e, t) => {
			let n = r[t];
			return e.index !== n.index || e.element !== n.element || e.registration.index !== n.registration.index || e.registration.metadata !== n.registration.metadata;
		});
		v(t), d.current = e, u.current = !1, i && (s.forEach((e) => e(n)), a(n));
	});
	_(() => (!u.current && d.current && g(d.current), () => {
		n.current = [], r && (r.current = []);
	}), [
		n,
		r,
		g
	]), _(() => {
		u.current && y();
	}), _(() => () => {
		f.current?.disconnect(), u.current = !0;
	}, []);
	let b = M((e) => (s.add(e), () => {
		s.delete(e);
	})), x = X.useMemo(() => ({
		register: m,
		unregister: h,
		subscribeMapChange: b,
		nextIndexRef: l
	}), [
		m,
		h,
		b,
		l
	]);
	return /*#__PURE__*/ Q(em.Provider, {
		value: x,
		children: t
	});
}
function _m() {
	return /* @__PURE__ */ new Map();
}
function eh() {
	return /* @__PURE__ */ new Set();
}
function th(e) {
	let t = /* @__PURE__ */ new Set(), n = [], r = [];
	e.forEach((e, i) => {
		if (!i.isConnected) return;
		let a = e.index, o = {
			index: a ?? -1,
			element: i,
			registration: e
		};
		a === null ? r.push(o) : a >= 0 && (t.add(a), n.push(o));
	});
	let i = 0;
	return r.sort((e, t) => ih(e.element, t.element)), r.forEach((e) => {
		for (; t.has(i);) i += 1;
		e.index = i, n.push(e), i += 1;
	}), t.size > 0 && n.sort((e, t) => e.index - t.index), [n, r.map((e) => e.element)];
}
function nh(e, t) {
	let n = e.parentElement;
	for (; n && !n.contains(t);) n = n.parentElement;
	return n;
}
function rh(e) {
	for (let t of e) for (let e = 0; e < t.removedNodes.length; e += 1) if (t.removedNodes[e].isConnected) return !0;
	return !1;
}
function ih(e, t) {
	return e.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;
}
// ../../node_modules/@base-ui/react/utils/InternalBackdrop.mjs
var ah = /*#__PURE__*/ X.forwardRef(function(e, t) {
	let { cutout: n, ...r } = e, i;
	if (n) {
		let e = n.getBoundingClientRect();
		i = `polygon(0% 0%,100% 0%,100% 100%,0% 100%,0% 0%,${e.left}px ${e.top}px,${e.left}px ${e.bottom}px,${e.right}px ${e.bottom}px,${e.right}px ${e.top}px,${e.left}px ${e.top}px)`;
	}
	return /*#__PURE__*/ Q("div", {
		ref: t,
		role: "presentation",
		"data-base-ui-inert": "",
		...r,
		style: {
			position: "fixed",
			inset: 0,
			userSelect: "none",
			WebkitUserSelect: "none",
			clipPath: i
		}
	});
});
process.env.NODE_ENV !== "production" && (ah.displayName = "InternalBackdrop");
// ../../node_modules/@base-ui/utils/useScrollLock.mjs
var oh = {}, sh = {}, ch = "";
function lh(e, t) {
	return y(e) ? e : t;
}
function uh(e, t, n) {
	return /hidden|clip/.test(e.getComputedStyle(lh(t, n)).overflowY);
}
function dh(e) {
	if (typeof document > "u") return !1;
	let t = T(e);
	return L(t).innerWidth - t.documentElement.clientWidth > 0;
}
function fh(e) {
	if (!(typeof CSS < "u" && CSS.supports && CSS.supports("scrollbar-gutter", "stable")) || typeof document > "u") return !1;
	let t = T(e), n = t.documentElement, r = lh(n, t.body), i = r.style.overflowY, a = n.style.scrollbarGutter;
	n.style.scrollbarGutter = "stable", r.style.overflowY = "scroll";
	let o = r.offsetWidth;
	r.style.overflowY = "hidden";
	let s = r.offsetWidth;
	return r.style.overflowY = i, n.style.scrollbarGutter = a, o === s;
}
function ph(e) {
	let t = T(e), n = lh(t.documentElement, t.body), r = {
		overflowY: n.style.overflowY,
		overflowX: n.style.overflowX
	};
	return Object.assign(n.style, {
		overflowY: "hidden",
		overflowX: "hidden"
	}), () => {
		Object.assign(n.style, r);
	};
}
function mh(e) {
	let t = T(e), n = t.documentElement, r = t.body, i = L(n), a = 0, o = 0, s = !1, c = _e.create();
	if (ct && (i.visualViewport?.scale ?? 1) !== 1) return () => {};
	function l() {
		let t = i.getComputedStyle(n), c = i.getComputedStyle(r), l = (t.scrollbarGutter || "").includes("both-edges") ? "stable both-edges" : "stable";
		a = n.scrollTop, o = n.scrollLeft, oh = {
			scrollbarGutter: n.style.scrollbarGutter,
			overflowY: n.style.overflowY,
			overflowX: n.style.overflowX
		}, ch = n.style.scrollBehavior, sh = {
			position: r.style.position,
			height: r.style.height,
			width: r.style.width,
			boxSizing: r.style.boxSizing,
			overflowY: r.style.overflowY,
			overflowX: r.style.overflowX,
			scrollBehavior: r.style.scrollBehavior
		};
		let u = n.scrollHeight > n.clientHeight, d = n.scrollWidth > n.clientWidth, f = t.overflowY === "scroll" || c.overflowY === "scroll", p = t.overflowX === "scroll" || c.overflowX === "scroll", m = Math.max(0, i.innerWidth - r.clientWidth), h = Math.max(0, i.innerHeight - r.clientHeight), g = parseFloat(c.marginTop) + parseFloat(c.marginBottom), _ = parseFloat(c.marginLeft) + parseFloat(c.marginRight), v = lh(n, r);
		(s = fh(e)) ? (n.style.scrollbarGutter = l, v.style.overflowY = "hidden", v.style.overflowX = "hidden") : (Object.assign(n.style, {
			scrollbarGutter: l,
			overflowY: "hidden",
			overflowX: "hidden"
		}), (u || f) && (n.style.overflowY = "scroll"), (d || p) && (n.style.overflowX = "scroll"), Object.assign(r.style, {
			position: "relative",
			height: g || h ? `calc(100dvh - ${g + h}px)` : "100dvh",
			width: _ || m ? `calc(100vw - ${_ + m}px)` : "100vw",
			boxSizing: "border-box",
			overflowY: "hidden",
			overflowX: "hidden",
			scrollBehavior: "unset"
		}), r.scrollTop = a, r.scrollLeft = o, n.setAttribute("data-base-ui-scroll-locked", ""), n.style.scrollBehavior = "unset");
	}
	function u() {
		Object.assign(n.style, oh), Object.assign(r.style, sh), s || (n.scrollTop = a, n.scrollLeft = o, n.removeAttribute("data-base-ui-scroll-locked"), n.style.scrollBehavior = ch);
	}
	l();
	let d = q(i, "resize", function() {
		u(), c.request(l);
	});
	return () => {
		c.cancel(), u(), typeof i.removeEventListener == "function" && d();
	};
}
var hh = new class {
	lockCount = 0;
	restore = null;
	timeoutLock = tr.create();
	timeoutUnlock = tr.create();
	acquire(e) {
		return this.lockCount += 1, this.lockCount === 1 && this.restore === null && this.timeoutLock.start(0, () => this.lock(e)), this.release;
	}
	release = () => {
		--this.lockCount, this.lockCount === 0 && this.restore && this.timeoutUnlock.start(0, this.unlock);
	};
	unlock = () => {
		this.lockCount === 0 && this.restore && (this.restore?.(), this.restore = null);
	};
	lock(e) {
		if (this.lockCount === 0 || this.restore !== null) return;
		let t = T(e), n = t.documentElement, r = t.body, i = L(n);
		if (uh(i, n, r)) {
			let t = new i.MutationObserver(() => {
				uh(i, n, r) || (t.disconnect(), this.restore = null, this.lock(e));
			}), a = { attributes: !0 };
			t.observe(n, a), t.observe(r, a), this.restore = () => t.disconnect();
			return;
		}
		let a = ge || !dh(e);
		this.restore = a ? ph(e) : mh(e);
	}
}();
function gh(e = !0, t = null) {
	_(() => {
		if (e) return hh.acquire(t);
	}, [e, t]);
}
// ../../node_modules/@base-ui/react/utils/useAnchoredPopupScrollLock.mjs
var _h = 20;
function eg(e, t, n, r) {
	let [i, a] = X.useState(!1);
	_(() => {
		if (!e || !t || n == null) {
			a(!1);
			return;
		}
		let r = T(n).documentElement.clientWidth, i = n.offsetWidth;
		a(r > 0 && i > 0 && i >= r - _h);
	}, [
		e,
		t,
		n
	]), gh(e && (!t || i), r);
}
// ../../node_modules/@base-ui/utils/useEnhancedClickHandler.mjs
function tg(e) {
	let t = X.useRef(""), n = X.useCallback((n) => {
		n.defaultPrevented || (t.current = n.pointerType, e(n, n.pointerType));
	}, [e]);
	return {
		onClick: X.useCallback((n) => {
			n.detail === 0 ? e(n, "keyboard") : ("pointerType" in n ? e(n, n.pointerType) : e(n, t.current), t.current = "");
		}, [e]),
		onPointerDown: n
	};
}
// ../../node_modules/@base-ui/react/internals/useValueChanged.mjs
function ng(e, t) {
	let n = X.useRef(e), r = M(t);
	_(() => {
		n.current !== e && r(n.current), n.current = e;
	}, [e, r]);
}
function rg(e) {
	let [t, n] = X.useState(null), r = function(e, t) {
		let { onClick: n, onPointerDown: r } = tg(M((n, r) => {
			(typeof e == "function" ? e() : e) || t(r || (ge ? "touch" : ""));
		}));
		return X.useMemo(() => ({
			onClick: n,
			onPointerDown: r
		}), [n, r]);
	}(e, n);
	return ng(e, (t) => {
		t && !e && n(null);
	}), X.useMemo(() => ({
		openMethod: t,
		triggerProps: r
	}), [t, r]);
}
// ../../node_modules/@base-ui/react/utils/getPseudoElementBounds.mjs
var ig = 5;
function ag(e, t) {
	let n = og(t);
	return e.clientX >= n.left - ig && e.clientX <= n.right + ig && e.clientY >= n.top - ig && e.clientY <= n.bottom + ig;
}
function og(e) {
	let t = e.getBoundingClientRect(), n = L(e);
	if (G) return t;
	let r = n.getComputedStyle(e, "::before"), i = n.getComputedStyle(e, "::after");
	if (r.content === "none" && i.content === "none") return t;
	let a = parseFloat(r.width) || 0, o = parseFloat(r.height) || 0, s = parseFloat(i.width) || 0, c = parseFloat(i.height) || 0, l = Math.max(t.width, a, s), u = Math.max(t.height, o, c), d = l - t.width, f = u - t.height;
	return {
		left: t.left - d / 2,
		right: t.right + d / 2,
		top: t.top - f / 2,
		bottom: t.bottom + f / 2
	};
}
// ../../node_modules/@base-ui/utils/isElementDisabled.mjs
function sg(e) {
	return e == null || e.hasAttribute("disabled") || e.getAttribute("aria-disabled") === "true";
}
// ../ui-foundation/src/lib/adopted/usePopupPlacement.ts
function cg({ open: e, anchor: t, popup: n, boundary: r, lockPlacement: i, fitContent: a }) {
	let o = hr(null), s = hr(null), c = hr(null), [l, u] = gr("bottom"), d = Z(() => {
		let e = t();
		return e ? {
			contextElement: e,
			getBoundingClientRect: () => {
				let t = e.getBoundingClientRect(), n = o.current;
				return (!n || Math.abs(t.top - n.top) > 24 && Math.abs(t.bottom - n.bottom) > 24 || Math.abs(t.left - n.left) > 24 && Math.abs(t.right - n.right) > 24) && (o.current = t, n && queueMicrotask(() => c.current?.())), o.current ?? t;
			}
		} : null;
	}, [t]);
	return pr(() => {
		if (!e) {
			o.current = null, s.current = null;
			return;
		}
		let l = t();
		if (!l || !n) return;
		let f = l.ownerDocument.defaultView, p = () => {
			let e = d()?.getBoundingClientRect();
			if (!e) return;
			let t = r?.getBoundingClientRect(), o = t ? t.top + (r?.clientTop ?? 0) : 0, c = (t ? o + (r?.clientHeight ?? 0) : f?.innerHeight ?? 0) - e.bottom - 20, l = e.top - o - 20, p = a ? n.querySelector("[role=\"listbox\"]") : null, m = p ? p.scrollHeight - p.clientHeight + (n.offsetHeight - n.clientHeight) : 0, h = c >= Math.max(96, n.scrollHeight + m) || c >= l || !a && c >= 140 ? "bottom" : "top";
			s.current ??= h, u(i ? s.current : h);
		};
		c.current = p, p();
		let m = typeof ResizeObserver > "u" ? null : new ResizeObserver(p);
		return m?.observe(l), m?.observe(n), r && m?.observe(r), f?.addEventListener("resize", p), f?.addEventListener("scroll", p, !0), () => {
			c.current = null, m?.disconnect(), f?.removeEventListener("resize", p), f?.removeEventListener("scroll", p, !0);
		};
	}, [
		t,
		r,
		a,
		i,
		e,
		n,
		d
	]), {
		side: l,
		resolveAnchor: d
	};
}
// ../ui-foundation/src/lib/overlayFocus.ts
var lg = {
	drawer: 1050,
	modal: 2e3,
	popup: 2200
}, ug = "a[href],area[href],button:not([disabled]),input:not([disabled]):not([type=\"hidden\"]),select:not([disabled]),textarea:not([disabled]),iframe,audio[controls],video[controls],[contenteditable]:not([contenteditable=\"false\"]),[tabindex]:not([tabindex=\"-1\"])";
function dg(e) {
	if (!e) return [];
	let t = e.querySelectorAll(ug);
	return Array.from(t).filter((e) => {
		if (e.hasAttribute("disabled") || e.getAttribute("aria-hidden") === "true" || e.closest("[aria-hidden=\"true\"]") || e.tabIndex < 0) return !1;
		if (typeof window < "u") {
			let t = window.getComputedStyle(e);
			if (t.display === "none" || t.visibility === "hidden") return !1;
		}
		return !0;
	});
}
var fg = 0, pg = null;
function mg() {
	if (typeof document > "u") return () => void 0;
	let { body: e } = document;
	return fg === 0 && (pg = e.style.overflow || null, e.style.overflow = "hidden"), fg += 1, () => {
		fg !== 0 && --fg === 0 && typeof document < "u" && (pg === null ? document.body.style.removeProperty("overflow") : document.body.style.overflow = pg, pg = null);
	};
}
var hg = [], gg = 0, _g = /* @__PURE__ */ new Set(), e_ = (e) => (_g.add(e), () => {
	_g.delete(e);
}), t_ = () => {
	_g.forEach((e) => {
		e();
	});
};
function n_(e, t, n = null) {
	return _r(e_, () => {
		let r;
		for (let e of hg) e.scope === n && (e.priority < t || e.priority >= lg.popup || (!r || e.priority > r.priority || e.priority === r.priority && e.order > r.order) && (r = e));
		return r?.id === e;
	}, () => !1);
}
function r_(e, t, n = !1) {
	let r = hg.find((t) => t.id === e);
	if (!r) return !1;
	let i = t === document ? document.activeElement : t, a = hg.filter((e) => (!n || e.trapsFocus) && (i instanceof Node ? !e.scope || e.scope.contains(i) : e.scope === r.scope));
	if (!a.length) return !1;
	let o = (e, t) => t.priority > e.priority || t.priority === e.priority && t.order > e.order ? t : e, s = a.reduce(o);
	for (; s.containerRef?.current;) {
		let e = s.containerRef.current, t = a.filter((t) => {
			let n = t.containerRef?.current;
			return n && n !== e && e.contains(n);
		});
		if (t.length === 0) break;
		s = t.reduce(o);
	}
	return s.id === e;
}
function i_({ isOpen: e, instanceId: t, priority: n, scope: r = null, trapsFocus: i = !0, containerRef: a }) {
	pr(() => {
		if (e) return function(e, t, n, r, i) {
			hg.some((t) => t.id === e) || (hg.push({
				id: e,
				priority: t,
				containerRef: i,
				order: ++gg,
				scope: n,
				trapsFocus: r
			}), t_());
		}(t, n, r, i, a), () => {
			{
				let e = t, n = hg.findIndex((t) => t.id === e);
				n < 0 || (hg.splice(n, 1), t_());
			}
		};
	}, [
		a,
		t,
		e,
		n,
		r,
		i
	]);
}
function a_({ closeOnEscape: e = !0, containerRef: t, instanceId: n, isOpen: r, onClose: i, trapFocus: a = !0 }) {
	let o = Z((o) => {
		if (!r) return;
		if (o.key === "Escape") {
			if (!r_(n, o.target) || !e || !i) return;
			o.preventDefault(), o.stopPropagation(), o.stopImmediatePropagation(), i();
			return;
		}
		if (o.key !== "Tab" || !a || !r_(n, o.target, !0)) return;
		let s = t.current;
		if (!s) return;
		let c = dg(s);
		if (c.length === 0) {
			o.preventDefault(), s.focus();
			return;
		}
		let l = document.activeElement, u = c[0], d = c[c.length - 1];
		o.shiftKey ? l && l !== u && s.contains(l) || (o.preventDefault(), d.focus()) : l === d && (o.preventDefault(), u.focus());
	}, [
		e,
		t,
		n,
		r,
		i,
		a
	]);
	dr(() => {
		if (r) return document.addEventListener("keydown", o, { capture: !0 }), () => {
			document.removeEventListener("keydown", o, { capture: !0 });
		};
	}, [o, r]);
}
// ../ui-foundation/src/lib/adopted/usePopupScope.ts
function o_({ open: e, onClose: t, anchorRef: n, popup: r, container: i, usePortal: a = !0, menuOwner: o }) {
	return i_({
		isOpen: e,
		instanceId: fr(),
		priority: lg.popup,
		scope: i,
		trapsFocus: !1
	}), dr(() => {
		if (!e || !a) return;
		let s = (i ?? n?.current)?.ownerDocument ?? document, c = (e) => {
			if (!(e instanceof Node)) return !1;
			let t = r.current;
			if (t?.contains(e) || o !== void 0 && e instanceof Element && e.closest("[data-pc-menu-owner]")?.getAttribute("data-pc-menu-owner") === o) return !0;
			let n = t?.querySelectorAll("[role=\"combobox\"][aria-expanded=\"true\"][aria-controls]") ?? [];
			return Array.from(n).some((t) => (t.getAttribute("aria-controls")?.split(/\s+/u) ?? []).some((t) => s.getElementById(t)?.contains(e)));
		}, l = (e) => {
			c(e.target) || t?.();
		};
		return s.addEventListener("wheel", l, {
			capture: !0,
			passive: !0
		}), s.addEventListener("touchmove", l, {
			capture: !0,
			passive: !0
		}), () => {
			s.removeEventListener("wheel", l, !0), s.removeEventListener("touchmove", l, !0);
		};
	}, [
		n,
		i,
		t,
		e,
		r,
		a,
		o
	]), () => {};
}
// ../ui-foundation/src/lib/dropdownPrimitives.tsx
var s_ = K("group relative"), c_ = K("pc-menu-option flex min-w-0 w-full items-center justify-between gap-2.5 rounded-[calc(var(--pc-radius-dropdown)-0.25rem)] px-3 py-2 text-start text-sm font-medium", "focus-visible:outline-none", "forced-colors:focus-visible:outline-solid forced-colors:focus-visible:outline-2 forced-colors:focus-visible:outline-offset-2 forced-colors:focus-visible:outline-[CanvasText]", "disabled:cursor-not-allowed disabled:opacity-60"), l_ = [
	"w-full border-0 bg-transparent",
	"px-2 py-1.5",
	ef.typography,
	"text-[var(--pc-color-dropdown-search-foreground,var(--pc-color-dropdown-foreground))]",
	"caret-[var(--pc-color-dropdown-search-foreground,var(--pc-color-dropdown-foreground))]",
	"placeholder:text-[var(--pc-color-dropdown-search-placeholder,var(--pc-color-dropdown-muted-foreground))]",
	"disabled:text-[var(--pc-color-dropdown-muted-foreground)]",
	"focus:outline-none",
	"disabled:cursor-default disabled:opacity-60"
].join(" ");
function u_({ leading: e, label: t, description: n, trailing: r, labelId: i, descriptionId: a }) {
	return /* @__PURE__ */ ti(ei, { children: [
		e && /* @__PURE__ */ Q("span", {
			"data-pc-ui": "",
			className: "flex h-4 w-4 shrink-0 items-center justify-center",
			children: e
		}),
		/* @__PURE__ */ ti("span", {
			"data-pc-ui": "",
			className: "min-w-0 flex-1",
			children: [/* @__PURE__ */ Q("span", {
				"data-pc-ui": "",
				id: i,
				className: "block break-words text-sm text-current",
				children: t
			}), n && /* @__PURE__ */ Q("span", {
				"data-pc-ui": "",
				id: a,
				className: "mt-0.5 block text-xs text-[var(--pc-color-dropdown-muted-foreground)]",
				children: n
			})]
		}),
		r
	] });
}
var d_ = K("pc-popup-motion pc-inverted-menu", "overflow-x-hidden overflow-y-auto rounded-[var(--pc-radius-dropdown,var(--pc-radius-2xl))] [background:var(--pc-color-dropdown-background,var(--pc-resolved-theme-surface))] text-[var(--pc-color-dropdown-foreground,var(--pc-resolved-theme-foreground))]", "border border-[var(--pc-color-dropdown-border,var(--pc-color-border))] p-[var(--pc-space-dropdown-padding,0.375rem)] shadow-lg outline-none"), f_ = K("w-max min-w-[min(max(9rem,var(--anchor-width)),var(--available-width))]", "max-h-[var(--available-height)] max-w-[var(--available-width)]"), p_ = /*#__PURE__*/ X.createContext(void 0);
process.env.NODE_ENV !== "production" && (p_.displayName = "PopoverRootContext");
function m_(e) {
	let t = X.useContext(p_);
	if (t === void 0 && !e) throw Error(process.env.NODE_ENV === "production" ? o(47) : "Base UI: PopoverRootContext is missing. Popover parts must be placed within <Popover.Root>.");
	return t;
}
// ../../node_modules/@base-ui/react/popover/store/PopoverStore.mjs
var h_ = {
	...pe,
	disabled: (e) => e.disabled,
	instantType: (e) => e.instantType,
	openMethod: (e) => e.openMethod,
	openChangeReason: (e) => e.openChangeReason,
	modal: (e) => e.modal,
	focusManagerModal: (e) => e.focusManagerModal,
	stickIfOpen: (e) => e.stickIfOpen,
	titleElementId: (e) => e.titleElementId,
	descriptionElementId: (e) => e.descriptionElementId,
	openOnHover: (e) => e.openOnHover,
	closeDelay: (e) => e.closeDelay,
	adaptiveOrigin: (e) => e.adaptiveOrigin
}, g_ = class extends st {
	constructor(e, t, n) {
		let r = new A();
		super(__(e, r, t, n), e1(r), h_);
	}
	setOpen = (e, t) => {
		let n = t.reason === O, r = t.reason === "trigger-press" && t.event.detail === 0, i = !e && (t.reason === "escape-key" || t.reason == null), a = dn(t), o = this.select("activeTriggerId");
		if (!e && t.reason === "close-press" && t.trigger == null && o != null && (t.trigger = this.context.triggerElements.getById(o) ?? this.select("activeTriggerElement") ?? void 0), this.context.onOpenChange?.(e, t), t.isCanceled) return;
		this.state.floatingRootContext.dispatchOpenChange(e, t);
		let s = () => {
			let n = sn(this.state, e, t.trigger, a());
			n.openChangeReason = t.reason, this.update(n);
		}, c;
		n ? (this.set("stickIfOpen", !0), this.context.stickIfOpenTimeout.start(500, () => {
			this.set("stickIfOpen", !1);
		}), ni.flushSync(s)) : s(), r ? c = "click" : i ? c = "dismiss" : t.reason === "focus-out" && (c = "focus"), this.set("instantType", c);
	};
};
function __(e, t, n, r = !1) {
	let i = {
		...R(t, n, r),
		disabled: !1,
		modal: !1,
		focusManagerModal: !1,
		instantType: void 0,
		openMethod: null,
		openChangeReason: null,
		titleElementId: void 0,
		descriptionElementId: void 0,
		stickIfOpen: !0,
		openOnHover: !1,
		closeDelay: 0,
		adaptiveOrigin: void 0,
		...e
	};
	return i.open && e?.mounted === void 0 && (i.mounted = !0), i;
}
function e1(e) {
	return {
		popupRef: /*#__PURE__*/ X.createRef(),
		onOpenChange: void 0,
		onOpenChangeComplete: void 0,
		triggerFocusTargetRef: /*#__PURE__*/ X.createRef(),
		beforeContentFocusGuardRef: /*#__PURE__*/ X.createRef(),
		stickIfOpenTimeout: new tr(),
		triggerElements: e
	};
}
// ../../node_modules/@base-ui/react/popover/root/PopoverRoot.mjs
var t1 = N(function({ props: e }) {
	let { children: t, open: n, defaultOpen: r = !1, onOpenChange: i, onOpenChangeComplete: a, modal: o = !1, handle: s, triggerId: c, defaultTriggerId: l = null } = e, u = function(e, t) {
		let n = ln((e, n) => new g_(t, e, n));
		return X.useEffect(() => n.context.stickIfOpenTimeout.disposeEffect(), [n]), n;
	}(s, {
		modal: o,
		open: r,
		openProp: n,
		activeTriggerId: l,
		triggerIdProp: c
	});
	u.useControlledProp("openProp", n), u.useControlledProp("triggerIdProp", c);
	let d = u.useState("open"), f = u.useState("mounted"), p = u.useState("payload");
	u.useContextCallback("onOpenChange", i), u.useContextCallback("onOpenChangeComplete", a), it(u, d), dt(u);
	let { forceUnmount: m } = et(d, u, () => {
		u.update({
			stickIfOpen: !0,
			openChangeReason: null
		});
	});
	u.useSyncedValues({ modal: o }), X.useEffect(() => {
		d || u.context.stickIfOpenTimeout.clear();
	}, [u, d]), X.useImperativeHandle(e.actionsRef, () => ({
		unmount: m,
		close: () => u.setOpen(!1, fn(er))
	}), [m, u]);
	let h = d || f;
	return /*#__PURE__*/ ti(p_.Provider, {
		value: u,
		children: [
			s && /*#__PURE__*/ Q(W, {
				handle: s,
				store: u
			}),
			h && /*#__PURE__*/ Q(r1, {
				store: u,
				modal: o
			}),
			typeof t == "function" ? t({ payload: p }) : t
		]
	});
});
process.env.NODE_ENV !== "production" && (t1.displayName = "PopoverRootComponent");
function n1(e) {
	return m_(!0) ? /*#__PURE__*/ Q(t1, { props: e }) : /*#__PURE__*/ Q(u, { children: /*#__PURE__*/ Q(t1, { props: e }) });
}
function r1({ store: e, modal: t }) {
	let n = e.useState("floatingRootContext"), r = nt(n, { outsidePressEvent: {
		mouse: t === "trap-focus" ? "sloppy" : "intentional",
		touch: "sloppy"
	} }), i = r.reference, a = r.floating;
	return tn(e, {
		activeTriggerProps: i,
		inactiveTriggerProps: i,
		popupProps: a
	}), null;
}
// ../../node_modules/@base-ui/react/popover/portal/PopoverPortalContext.mjs
var i1 = /*#__PURE__*/ X.createContext(void 0);
process.env.NODE_ENV !== "production" && (i1.displayName = "PopoverPortalContext");
function a1() {
	let e = X.useContext(i1);
	if (e === void 0) throw Error(process.env.NODE_ENV === "production" ? o(45) : "Base UI: <Popover.Portal> is missing.");
	return e;
}
// ../../node_modules/@base-ui/react/popover/portal/PopoverPortal.mjs
var o1 = /*#__PURE__*/ X.forwardRef(function(e, t) {
	let { keepMounted: n = !1, ...r } = e;
	return m_().useState("mounted") || n ? /*#__PURE__*/ Q(i1.Provider, {
		value: n,
		children: /*#__PURE__*/ Q(E, {
			ref: t,
			...r
		})
	}) : null;
});
process.env.NODE_ENV !== "production" && (o1.displayName = "PopoverPortal");
// ../../node_modules/@base-ui/react/popover/positioner/PopoverPositionerContext.mjs
var s1 = /*#__PURE__*/ X.createContext(void 0);
process.env.NODE_ENV !== "production" && (s1.displayName = "PopoverPositionerContext");
function c1() {
	let e = X.useContext(s1);
	if (!e) throw Error(process.env.NODE_ENV === "production" ? o(46) : "Base UI: PopoverPositionerContext is missing. PopoverPositioner parts must be placed within <Popover.Positioner>.");
	return e;
}
// ../../node_modules/@base-ui/react/popover/positioner/PopoverPositioner.mjs
var l1 = /*#__PURE__*/ X.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, anchor: a, positionMethod: o, side: s, align: c, sideOffset: l, alignOffset: u, collisionBoundary: d = "clipping-ancestors", collisionPadding: f, arrowPadding: p, sticky: m, disableAnchorTracking: h = !1, collisionAvoidance: g = k, ...v } = e, y = m_(), b = a1(), x = hn(), S = y.useState("floatingRootContext"), ee = y.useState("mounted"), C = y.useState("open"), te = y.useState("openChangeReason"), w = y.useState("activeTriggerElement"), T = y.useState("modal"), E = y.useState("openMethod"), D = y.useState("positionerElement"), O = y.useState("instantType"), A = y.useState("transitionStatus"), ne = y.useState("adaptiveOrigin"), j = X.useRef(null), M = ot(D), re = se({
		anchor: a,
		floatingRootContext: S,
		positionMethod: o,
		mounted: ee,
		side: s,
		sideOffset: l,
		align: c,
		alignOffset: u,
		arrowPadding: p,
		collisionBoundary: d,
		collisionPadding: f,
		sticky: m,
		disableAnchorTracking: h,
		keepMounted: b,
		nodeId: x,
		collisionAvoidance: g,
		adaptiveOrigin: ne
	}), N = S.useState("domReferenceElement");
	_(() => {
		let e = N, t = j.current;
		if (e && (j.current = e), t && e && e !== t) {
			y.set("instantType", void 0);
			let e = new AbortController();
			return M(() => {
				y.set("instantType", "trigger-change");
			}, e.signal), () => {
				e.abort();
			};
		}
	}, [
		N,
		M,
		y
	]);
	let ae = T === !0 && te !== "trigger-hover";
	eg(C && ae, E === "touch", D, w);
	let oe = y.useStateSetter("positionerElement"), P = {
		open: C,
		side: re.side,
		align: re.align,
		anchorHidden: re.anchorHidden,
		instant: O
	}, F = nr(e, P, {
		styles: re.positionerStyles,
		transitionStatus: A,
		props: v,
		refs: [t, oe],
		hidden: !ee,
		inert: !C
	});
	return /*#__PURE__*/ ti(s1.Provider, {
		value: re,
		children: [ee && ae && /*#__PURE__*/ Q(ah, {
			inert: po(!C),
			cutout: w
		}), /*#__PURE__*/ Q(ie, {
			id: x,
			children: F
		})]
	});
});
process.env.NODE_ENV !== "production" && (l1.displayName = "PopoverPositioner");
// ../../node_modules/@base-ui/react/utils/closePart.mjs
var u1 = /*#__PURE__*/ X.createContext(void 0);
process.env.NODE_ENV !== "production" && (u1.displayName = "ClosePartContext");
// ../../node_modules/@base-ui/react/popover/popup/PopoverPopup.mjs
var d1 = /*#__PURE__*/ X.forwardRef(function(e, t) {
	let { render: r, className: i, style: o, initialFocus: s, finalFocus: c, ...l } = e, u = m_(), d = c1(), f = rm(!0) != null, { context: p, hasClosePart: m } = function() {
		let [e, t] = X.useState(0), n = M(() => (t((e) => e + 1), () => {
			t((e) => Math.max(0, e - 1));
		}));
		return {
			context: X.useMemo(() => ({ register: n }), [n]),
			hasClosePart: e > 0
		};
	}(), h = u.useState("open"), g = u.useState("openMethod"), _ = u.useState("instantType"), v = u.useState("transitionStatus"), y = u.useState("popupProps"), x = u.useState("titleElementId"), S = u.useState("descriptionElementId"), ee = u.useState("modal"), C = u.useState("mounted"), te = u.useState("openChangeReason"), w = u.useState("activeTriggerElement"), T = u.useState("floatingRootContext"), E = T.useState("floatingId"), D = u.useState("disabled"), O = u.useState("openOnHover"), k = u.useState("closeDelay");
	U({
		open: h,
		ref: u.context.popupRef,
		onComplete() {
			h && u.context.onOpenChangeComplete?.(!0);
		}
	}), nn(T, {
		enabled: O && !D,
		closeDelay: k
	});
	let A = s === void 0 ? _t(u.context.popupRef) : s, ne = ee !== !1 && m;
	u.useSyncedValue("focusManagerModal", ne);
	let j = u.useStateSetter("popupElement"), re = {
		open: h,
		side: d.side,
		align: d.align,
		instant: _,
		transitionStatus: v
	}, N = ft("div", e, {
		state: re,
		ref: [
			t,
			u.context.popupRef,
			j
		],
		props: [
			y,
			{
				id: E,
				role: "dialog",
				...n,
				"aria-labelledby": x,
				"aria-describedby": S,
				onKeyDown(e) {
					f && lm.has(e.key) && e.stopPropagation();
				}
			},
			a(v),
			l
		],
		stateAttributesMapping: oe
	});
	return /*#__PURE__*/ Q(ro, {
		context: T,
		openInteractionType: g,
		modal: ne,
		disabled: !C || te === "trigger-hover",
		initialFocus: A,
		returnFocus: c,
		restoreFocus: "popup",
		previousFocusableElement: b(w) ? w : void 0,
		nextFocusableElement: u.context.triggerFocusTargetRef,
		beforeContentFocusGuardRef: u.context.beforeContentFocusGuardRef,
		children: /*#__PURE__*/ Q(u1.Provider, {
			value: p,
			children: N
		})
	});
});
process.env.NODE_ENV !== "production" && (d1.displayName = "PopoverPopup");
// ../ui-foundation/src/lib/formSkeletons.tsx
function f1({ showLabel: e, labelClassName: t, compact: n = !1, widthClassName: r }) {
	return e ? /* @__PURE__ */ Q("span", {
		"data-pc-ui": "",
		"aria-hidden": "true",
		className: t,
		"data-slot": "field-skeleton-label",
		children: /* @__PURE__ */ Q(mp, {
			as: "span",
			className: i("block rounded-full", n ? "h-2.5 w-16" : "h-3 w-20", r)
		})
	}) : null;
}
function p1({ compact: e = !1, helper: t, error: n, reserveSpace: r = !0, widthClassName: a }) {
	if (t || n || r) return /* @__PURE__ */ Q(mp, {
		as: "span",
		"data-slot": "field-skeleton-message",
		className: i("block rounded-full", e ? "h-2.5 w-24" : "h-3 w-28", a)
	});
}
// ../../node_modules/@base-ui/react/internals/serializeValue.mjs
function m1(e) {
	if (e == null) return "";
	if (typeof e == "string") return e;
	try {
		return JSON.stringify(e);
	} catch {
		return String(e);
	}
}
// ../../node_modules/@base-ui/react/field/control/FieldControlDataAttributes.mjs
var h1 = "data-valid", g1 = "data-invalid", _1 = {
	badInput: !1,
	customError: !1,
	patternMismatch: !1,
	rangeOverflow: !1,
	rangeUnderflow: !1,
	stepMismatch: !1,
	tooLong: !1,
	tooShort: !1,
	typeMismatch: !1,
	valid: null,
	valueMissing: !1
}, e0 = {
	valid: null,
	touched: !1,
	dirty: !1,
	filled: !1,
	focused: !1
}, t0 = {
	disabled: !1,
	...e0
}, n0 = { valid(e) {
	return e === null ? null : e ? { [h1]: "" } : { [g1]: "" };
} }, r0 = {
	invalid: void 0,
	name: void 0,
	validityData: {
		state: _1,
		errors: [],
		error: "",
		value: "",
		initialValue: null
	},
	setValidityData: m,
	disabled: void 0,
	setTouched: m,
	setDirty: m,
	setFilled: m,
	setFocused: m,
	validationMode: "onSubmit",
	shouldValidateOnChange: () => !1,
	state: t0,
	registerFieldControl: m,
	validation: {
		getValidationProps: (e, t = D) => t,
		inputRef: { current: null },
		registeredInputs: /* @__PURE__ */ new Map(),
		registerInput: m,
		getInputControl: () => null,
		commit: async () => {},
		change: m
	}
}, i0 = /*#__PURE__*/ X.createContext(r0);
process.env.NODE_ENV !== "production" && (i0.displayName = "FieldRootContext");
function a0(e = !0) {
	let t = X.useContext(i0);
	if (t.setValidityData === m && !e) throw Error(process.env.NODE_ENV === "production" ? o(28) : "Base UI: FieldRootContext is missing. Field parts must be placed within <Field.Root>.");
	return t;
}
// ../../node_modules/@base-ui/react/internals/field-register-control/useRegisterFieldControl.mjs
function o0(e, t, n, r, i = !0, a) {
	let { registerFieldControl: o } = a0(), s = rr(() => Symbol());
	_(() => {
		let c = s.current;
		i ? o(c, {
			controlRef: e,
			getValue: r,
			id: t,
			name: a,
			value: n
		}) : o(c, void 0);
	}, [
		e,
		i,
		r,
		t,
		a,
		o,
		s,
		n
	]), _(() => {
		let e = s.current;
		return () => {
			o(e, void 0);
		};
	}, [o, s]);
}
// ../../node_modules/@base-ui/react/internals/form-context/FormContext.mjs
var s0 = /*#__PURE__*/ X.createContext({
	elementRef: { current: null },
	formRef: { current: { fields: /* @__PURE__ */ new Map() } },
	errors: {},
	clearErrors: m,
	validationMode: "onSubmit",
	submitCountRef: { current: 0 }
});
process.env.NODE_ENV !== "production" && (s0.displayName = "FormContext");
function c0() {
	return X.useContext(s0);
}
// ../../node_modules/@base-ui/react/internals/labelable-provider/LabelableContext.mjs
var l0 = /*#__PURE__*/ X.createContext({
	controlId: void 0,
	registerControlId: m,
	resetControlId: m,
	labelId: void 0,
	setLabelId: m,
	messageIds: [],
	setMessageIds: m,
	getDescriptionProps: (e) => e
});
process.env.NODE_ENV !== "production" && (l0.displayName = "LabelableContext");
function u0() {
	return X.useContext(l0);
}
// ../../node_modules/@base-ui/react/internals/labelable-provider/useLabelableId.mjs
function d0(e = {}) {
	let { id: t, enabled: n = !0 } = e, { controlId: r, registerControlId: i, resetControlId: a } = u0(), o = I(), s = rr(() => Symbol()), c = X.useRef(!1), l = X.useRef(!1), u = M(() => {
		c.current && i !== m && (c.current = !1, i(s.current, void 0));
	});
	return _(() => {
		if (!n || i === m) {
			u();
			return;
		}
		let e;
		if (t !== void 0) l.current = !0, e = t;
		else if (l.current) e = o;
		else {
			a();
			return;
		}
		e === void 0 ? u() : (c.current = !0, i(s.current, e));
	}, [
		t,
		n,
		i,
		a,
		o,
		s,
		u
	]), _(() => u, [u]), (n ? r : void 0) ?? t ?? o;
}
// ../../node_modules/@base-ui/react/utils/scrollable.mjs
function f0(e, t = !1) {
	let { overflowY: n } = c(e);
	return n !== "auto" && n !== "scroll" ? !1 : t ? e.clientHeight > 0 : e.scrollHeight > e.clientHeight;
}
function p0(e, t = !1) {
	let { overflowX: n } = c(e);
	return n !== "auto" && n !== "scroll" ? !1 : t ? e.clientWidth > 0 : e.scrollWidth > e.clientWidth;
}
function m0(e, t, n = !1) {
	return t === "vertical" ? f0(e, n) : p0(e, n);
}
function h0(e, t, n) {
	let r = e;
	for (; b(r) && r !== t && !rn(r);) {
		for (let e of n) if (m0(r, e)) return !0;
		r = P(r);
	}
	return !1;
}
function g0(e, t, n = "vertical", r = !1) {
	let i = b(e) ? e : null;
	for (; b(i) && i !== t && !rn(i);) {
		if (m0(i, n, r)) return i;
		i = P(i);
	}
	return m0(t, n, r) ? t : null;
}
export { rm as $, il as $t, mg as A, ii as An, lf as At, gh as B, pl as Bt, l_ as C, uo as Cn, tf as Ct, o_ as D, _i as Dn, uf as Dt, s_ as E, ea as En, rf as Et, sg as F, _l as Ft, sm as G, eu as Gt, gm as H, cl as Ht, ag as I, tu as It, cm as J, nu as Jt, im as K, fl as Kt, rg as L, nl as Lt, a_ as M, pf as Mt, i_ as N, mf as Nt, lg as O, si as On, df as Ot, cg as P, ru as Pt, pm as Q, rl as Qt, ng as R, ml as Rt, f_ as S, fo as Sn, gd as St, c_ as T, ro as Tn, md as Tt, am as U, ol as Ut, ah as V, tl as Vt, om as W, al as Wt, um as X, gc as Xt, dm as Y, hl as Yt, fm as Z, el as Zt, d1 as _, ns as _n, pd as _t, u0 as a, uc as an, up as at, n1 as b, mo as bn, af as bt, r0 as c, cc as cn, sp as ct, e0 as d, ac as dn, ep as dt, ul as en, tm as et, _1 as f, nc as fn, gf as ft, p1 as g, is as gn, _d as gt, f1 as h, rs as hn, hd as ht, d0 as i, pc as in, fp as it, n_ as j, ff as jt, r_ as k, li as kn, cf as kt, i0 as l, ps as ln, ap as lt, m1 as m, ds as mn, hf as mt, h0 as n, ll as nn, hp as nt, c0 as o, dc as on, dp as ot, n0 as p, tc as pn, _f as pt, lm as q, dl as qt, f0 as r, gl as rn, mp as rt, o0 as s, sc as sn, lp as st, g0 as t, _c as tn, gp as tt, a0 as u, hs as un, np as ut, l1 as v, ts as vn, ef as vt, d_ as w, io as wn, nf as wt, u_ as x, po as xn, of as xt, o1 as y, go as yn, sf as yt, eg as z, hc as zt };
