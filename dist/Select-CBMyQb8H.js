/* CASHIER_CORE_CRYPTO_SELECT=0 */
import { gt as e, ht as t } from "./purchase-BkVpFFS4.js";
import { $ as n, $r as r, $t as i, Ai as a, An as o, At as s, B as c, Bi as l, Br as u, Bt as d, Ci as f, Cn as p, Di as m, Dn as h, Dr as g, Ei as _, En as v, Er as y, Fi as b, Fr as x, Ft as S, Gn as C, Gt as w, H as T, Hi as E, Hr as D, Ht as O, Ii as k, Ir as A, It as j, Jr as M, Jt as N, Kn as P, Kt as ee, Lr as te, Mi as F, Mn as I, Mt as L, Nt as R, Or as z, Ot as ne, Pi as re, Pn as B, Pr as V, Pt as H, Q as U, Qr as W, Qt as ie, Ri as ae, Rr as G, S as oe, Si as se, Sn as ce, St as le, Ti as ue, Tn as de, Tr as fe, Tt as pe, Un as me, Ur as he, Ut as ge, V as _e, Vi as K, Vn as ve, Vr as ye, Vt as be, W as xe, Wn as Se, Wr as Ce, Wt as q, X as we, Yr as Te, Yt as Ee, Z as De, Zr as J, Zt as Oe, _i as ke, _n as Ae, _t as je, a as Me, ai as Ne, at as Pe, bn as Fe, bt as Ie, ci as Le, cn as Re, ct as ze, di as Be, ei as Ve, en as He, et as Ue, fi as We, ft as Ge, gn as Ke, gt as qe, hi as Je, i as Ye, ii as Xe, in as Ze, it as Qe, ji as $e, jn as et, jr as tt, jt as nt, ki as rt, kn as it, kr as at, li as ot, nn as st, nt as ct, oi as lt, on as ut, ot as dt, pi as ft, pr as pt, pt as mt, q as ht, qr as gt, qt as _t, rn as vt, rt as yt, sn as bt, st as xt, ti as St, tn as Ct, tt as wt, ui as Tt, vn as Et, vt as Dt, wi as Ot, wn as kt, wr as At, wt as jt, xi as Mt, xn as Y, xt as X, yn as Nt, yt as Pt, z as Ft, zi as It, zr as Lt, zt as Rt } from "./icons-CUFfY5ub.js";
import { a as zt } from "./uiTheme-BN3EqKxM.js";
import * as Z from "react";
import { Fragment as Bt, createContext as Vt, createElement as Ht, forwardRef as Ut, isValidElement as Wt, useCallback as Q, useContext as Gt, useEffect as Kt, useId as qt, useLayoutEffect as Jt, useMemo as Yt, useRef as Xt, useState as Zt, useSyncExternalStore as Qt } from "react";
import { Fragment as $t, jsx as $, jsxs as en } from "react/jsx-runtime";
import * as tn from "react-dom";
import { flushSync as nn } from "react-dom";
// ../field-rules/src/fieldOverrides.ts
var rn = /* @__PURE__ */ new Set([
	"	",
	"\n",
	"\v",
	"\f",
	"\r",
	" "
]), an = (e) => {
	let t = 0, n = e.length;
	for (; t < n && rn.has(e[t]);) t += 1;
	for (; n > t && rn.has(e[n - 1]);) --n;
	return e.slice(t, n);
}, on = (e) => typeof e == "string" ? an(e) : typeof e == "boolean" ? String(e) : typeof e == "number" && Number.isFinite(e) ? an(String(e)) : "", sn = (e) => e instanceof Error ? e.message : String(e), cn = (e, { onInvalidPattern: t } = {}) => {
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
			t?.(i, sn(e));
		}
	}
	return n;
}, ln = (e, t) => {
	let n = {};
	for (let { fieldId: r, guard: i, set: a } of e) {
		let e = on(t[r]);
		e.length !== 0 && (Array.from(e).length > 512 || i.test(e) && (a.rule && (n.rule = a.rule), a.required && (n.required = a.required), a.hidden !== void 0 && (n.hidden = a.hidden)));
	}
	return n;
}, un = (e, t, n) => {
	if (!e.overrides || e.overrides.length === 0) return e;
	let { overrides: r, ...i } = e, a = i, { rule: o, required: s, hidden: c } = ln(t, n);
	return o === void 0 && s === void 0 && c === void 0 || ((o !== void 0 || s !== void 0) && (a.validation = {
		...e.validation,
		...o === void 0 ? {} : { rules: [o] },
		...s === void 0 ? {} : { required: s }
	}), c !== void 0 && (a.hidden = c)), a;
}, dn = "This field is required", fn = "Invalid value", pn = (e, t = {}) => {
	if (!/^(0[1-9]|1[0-2])[0-9]{2}$/.test(e)) return !1;
	let n = t.maxFutureYears ?? 19;
	if (!Number.isInteger(n) || n < 0 || n > 49) return !1;
	let r = t.now ?? /* @__PURE__ */ new Date();
	if (!Number.isFinite(r.getTime())) return !1;
	let i = r.getUTCFullYear() % 100, a = r.getUTCMonth() + 1, o = Number(e.slice(0, 2)), s = (Number(e.slice(2, 4)) - i + 100) % 100;
	return !(s > n || s === 0 && o < a || s === n && o > a);
}, mn = (e, t) => typeof e == "string" && e.trim().length > 0 ? e : t, hn = (e) => {
	if (!e || e.length === 0) return [];
	let t = [];
	for (let n of e) {
		let { pattern: e } = n;
		if (typeof e == "string" && e.length !== 0) try {
			t.push({
				pattern: e,
				regex: new RegExp(e),
				message: mn(n.invalidMessage, fn)
			});
		} catch (t) {
			if (process.env.NODE_ENV !== "production") {
				let n = t instanceof Error ? t.message : String(t);
				console.warn("[validation] Unable to compile RegExp for pattern \"%s\": %s", e, n);
			}
		}
	}
	return t;
}, gn = (e, { forceRequired: t = !1 } = {}) => {
	let n = t || !!e?.required?.value, r = hn(e?.rules), i = !!e?.iban?.value, a = e?.expiryDate, o = a?.value === !0;
	if (!n && r.length === 0 && !i && !o) return;
	let s = n ? {
		value: !0,
		invalidMessage: mn(e?.required?.invalidMessage, dn)
	} : void 0, c = i ? {
		value: !0,
		invalidMessage: mn(e?.iban?.invalidMessage, fn)
	} : void 0, l = a?.value === !0 ? {
		value: !0,
		maxFutureYears: a.maxFutureYears ?? 19,
		invalidMessage: mn(a.invalidMessage, fn)
	} : void 0;
	return {
		...s ? { required: s } : {},
		...c ? { iban: c } : {},
		...l ? { expiryDate: l } : {},
		...r.length > 0 ? { rules: r } : {}
	};
}, _n = (n, r) => {
	let i = gn(n, r), a = !!i?.required, o = i?.required?.invalidMessage ?? dn, s = !!i?.iban?.value, c = i?.iban?.invalidMessage ?? fn, l = i?.expiryDate;
	return {
		config: i,
		evaluate: (n, u) => {
			let d = !!u?.includeRequired;
			if (n == null) return d && a ? o : void 0;
			let f = null;
			if (typeof n == "string" ? f = n : (typeof n == "number" || typeof n == "boolean") && (f = String(n)), f === null || an(f).length === 0) return d && a ? o : void 0;
			if (Array.from(f).length > 512) return i?.rules?.[0]?.message ?? fn;
			let p = s ? e(f) : f;
			for (let { regex: e, message: t } of i?.rules ?? []) if (!e.test(p)) return t;
			if (s && !t(f)) return c;
			if (l && !pn(f, {
				now: r?.now?.(),
				maxFutureYears: l.maxFutureYears
			})) return l.invalidMessage;
		}
	};
};
// ../../node_modules/@base-ui/utils/useControlled.mjs
function vn({ controlled: e, default: t, name: n, state: r = "value" }) {
	let { current: i } = Z.useRef(e !== void 0), [a, o] = Z.useState(t), s = i && e !== void 0 ? e : a;
	if (process.env.NODE_ENV !== "production") {
		Z.useEffect(() => {
			i !== (e !== void 0) && rt([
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
		let { current: a } = Z.useRef(t);
		Z.useEffect(() => {
			!i && yn(a) !== yn(t) && rt([`A component is changing the default ${r} state of an uncontrolled ${n} after being initialized. To suppress this warning opt to use a controlled ${n}.`].join("\n"));
		}, [t]);
	}
	return [s, Z.useCallback((e) => {
		i || o(e);
	}, [])];
}
function yn(e) {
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
var bn = /*#__PURE__*/ Z.createContext({
	register: () => {},
	unregister: () => {},
	subscribeMapChange: () => () => {},
	nextIndexRef: { current: 0 }
});
process.env.NODE_ENV !== "production" && (bn.displayName = "CompositeListContext");
function xn() {
	return Z.useContext(bn);
}
// ../../node_modules/@base-ui/react/internals/composite/list/CompositeList.mjs
function Sn(e) {
	let { children: t, elementsRef: n, labelsRef: r, onMapChange: i } = e, a = m(i), [, o] = Z.useState(!1), s = l(wn).current, c = l(Cn).current, u = Z.useRef(0), d = Z.useRef(!0), f = Z.useRef(null), p = Z.useRef(null), h = m(() => {
		d.current || (d.current = !0, o((e) => !e));
	}), g = m((e, t) => {
		c.set(e, t), h();
	}), v = m((e) => {
		c.delete(e), h();
	}), y = m((e) => {
		let t = /* @__PURE__ */ new Map();
		return n.current.length = 0, r && (r.current.length = 0), e.forEach((e) => {
			t.set(e.element, {
				...e.registration.metadata ?? {},
				index: e.index
			}), n.current[e.index] = e.element, r && (r.current[e.index] = e.registration.label === void 0 ? e.registration.textRef?.current?.textContent ?? e.element.textContent : e.registration.label);
		}), u.current = n.current.length, t;
	});
	function b(e) {
		if (p.current?.disconnect(), p.current = null, typeof MutationObserver != "function" || e.length < 2) return;
		let t = new MutationObserver((n) => {
			if (!Dn(n)) return;
			let r = null;
			for (let n of e) if (n.isConnected) {
				if (r && On(r, n) > 0) {
					t.disconnect(), h();
					return;
				}
				r = n;
			}
		});
		p.current = t;
		let n = /* @__PURE__ */ new Set();
		for (let t = 1; t < e.length; t += 1) {
			let r = En(e[t - 1], e[t]);
			r && n.add(r);
		}
		n.forEach((e) => t.observe(e, { childList: !0 }));
	}
	let x = m(() => {
		let [e, t] = Tn(c), n = y(e), r = f.current, i = !r || r.length !== e.length || e.some((e, t) => {
			let n = r[t];
			return e.index !== n.index || e.element !== n.element || e.registration.index !== n.registration.index || e.registration.metadata !== n.registration.metadata;
		});
		b(t), f.current = e, d.current = !1, i && (s.forEach((e) => e(n)), a(n));
	});
	_(() => (!d.current && f.current && y(f.current), () => {
		n.current = [], r && (r.current = []);
	}), [
		n,
		r,
		y
	]), _(() => {
		d.current && x();
	}), _(() => () => {
		p.current?.disconnect(), d.current = !0;
	}, []);
	let S = m((e) => (s.add(e), () => {
		s.delete(e);
	})), C = Z.useMemo(() => ({
		register: g,
		unregister: v,
		subscribeMapChange: S,
		nextIndexRef: u
	}), [
		g,
		v,
		S,
		u
	]);
	return /*#__PURE__*/ $(bn.Provider, {
		value: C,
		children: t
	});
}
function Cn() {
	return /* @__PURE__ */ new Map();
}
function wn() {
	return /* @__PURE__ */ new Set();
}
function Tn(e) {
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
	return r.sort((e, t) => On(e.element, t.element)), r.forEach((e) => {
		for (; t.has(i);) i += 1;
		e.index = i, n.push(e), i += 1;
	}), t.size > 0 && n.sort((e, t) => e.index - t.index), [n, r.map((e) => e.element)];
}
function En(e, t) {
	let n = e.parentElement;
	for (; n && !n.contains(t);) n = n.parentElement;
	return n;
}
function Dn(e) {
	for (let t of e) for (let e = 0; e < t.removedNodes.length; e += 1) if (t.removedNodes[e].isConnected) return !0;
	return !1;
}
function On(e, t) {
	return e.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;
}
// ../../node_modules/@base-ui/react/internals/composite/list/useCompositeListItem.mjs
function kn(e = {}) {
	let { guess: t, label: n, metadata: r, textRef: i, index: a } = e, { register: o, unregister: s, subscribeMapChange: c, nextIndexRef: l } = xn(), u = Z.useRef(-1), [d, f] = Z.useState(a == null && t ? () => {
		if (u.current === -1) {
			let e = l.current;
			l.current += 1, u.current = e;
		}
		return u.current;
	} : -1), p = a ?? d, m = Z.useRef(null), h = Z.useCallback((e) => {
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
// ../../node_modules/@base-ui/react/floating-ui-react/utils/enqueueFocus.mjs
var An = 0;
function jn(e, t = {}) {
	let { preventScroll: n = !1, sync: r = !1, shouldFocus: i } = t;
	cancelAnimationFrame(An);
	function a() {
		(!i || i()) && e?.focus({ preventScroll: n });
	}
	if (r) return a(), k;
	let o = requestAnimationFrame(a);
	return An = o, () => {
		An === o && (cancelAnimationFrame(o), An = 0);
	};
}
// ../../node_modules/@base-ui/react/floating-ui-react/utils/markOthers.mjs
var Mn = {
	inert: /* @__PURE__ */ new WeakMap(),
	"aria-hidden": /* @__PURE__ */ new WeakMap()
}, Nn = "data-base-ui-inert", Pn = {
	inert: /* @__PURE__ */ new WeakSet(),
	"aria-hidden": /* @__PURE__ */ new WeakSet()
}, Fn = /* @__PURE__ */ new WeakMap(), In = 0;
function Ln(e) {
	return Pn[e];
}
function Rn(e) {
	return e ? he(e) ? e.host : Rn(e.parentNode) : null;
}
var zn = (e, t) => t.map((t) => {
	if (e.contains(t)) return t;
	let n = Rn(t);
	return e.contains(n) ? n : null;
}).filter((e) => e != null), Bn = (e) => {
	let t = /* @__PURE__ */ new Set();
	return e.forEach((e) => {
		let n = e;
		for (; n && !t.has(n);) t.add(n), n = n.parentNode;
	}), t;
}, Vn = (e, t, n) => {
	let r = [], i = (e) => {
		e && !n.has(e) && Array.from(e.children).forEach((e) => {
			x(e) !== "script" && (t.has(e) ? i(e) : r.push(e));
		});
	};
	return i(e), r;
};
function Hn(e, t, n, r, { mark: i = !0 }) {
	let a = null;
	r ? a = "inert" : n && (a = "aria-hidden");
	let o = null, s = null, c = zn(t, e), l = i ? Vn(t, Bn(c), new Set(c)) : [], u = [], d = [];
	if (a) {
		let e = Mn[a], n = Ln(a);
		s = n, o = e;
		let r = zn(t, Array.from(t.querySelectorAll("[aria-live]"))), i = c.concat(r);
		Vn(t, Bn(i), new Set(i)).forEach((t) => {
			let r = t.getAttribute(a), i = r !== null && r !== "false", o = (e.get(t) || 0) + 1;
			e.set(t, o), u.push(t), o === 1 && i && n.add(t), i || t.setAttribute(a, a === "inert" ? "" : "true");
		});
	}
	return i && l.forEach((e) => {
		let t = (Fn.get(e) || 0) + 1;
		Fn.set(e, t), d.push(e), t === 1 && e.setAttribute(Nn, "");
	}), In += 1, () => {
		o && u.forEach((e) => {
			let t = (o.get(e) || 0) - 1;
			o.set(e, t), t || (!s?.has(e) && a && e.removeAttribute(a), s?.delete(e));
		}), i && d.forEach((e) => {
			let t = (Fn.get(e) || 0) - 1;
			Fn.set(e, t), t || e.removeAttribute(Nn);
		}), --In, In || (Mn.inert = /* @__PURE__ */ new WeakMap(), Mn["aria-hidden"] = /* @__PURE__ */ new WeakMap(), Pn.inert = /* @__PURE__ */ new WeakSet(), Pn["aria-hidden"] = /* @__PURE__ */ new WeakSet(), Fn = /* @__PURE__ */ new WeakMap());
	};
}
function Un(e, t = {}) {
	let { ariaHidden: n = !1, inert: r = !1, mark: i = !0 } = t, a = tt(e[0]).body;
	return Hn(e, a, n, r, { mark: i });
}
// ../../node_modules/@base-ui/react/floating-ui-react/components/FloatingFocusManager.mjs
function Wn(e, t) {
	let n = G(ce(e));
	return e instanceof n.KeyboardEvent ? "keyboard" : e instanceof n.FocusEvent ? t || "keyboard" : "pointerType" in e ? e.pointerType || "keyboard" : "touches" in e ? "touch" : e instanceof n.MouseEvent ? t || (e.detail === 0 ? "keyboard" : "mouse") : "";
}
var Gn = 20, Kn = [];
function qn() {
	Kn = Kn.filter((e) => e.deref()?.isConnected);
}
function Jn(e) {
	qn(), e && x(e) !== "body" && (Kn.push(new WeakRef(e)), Kn.length > Gn && (Kn = Kn.slice(-20)));
}
function Yn() {
	return qn(), Kn[Kn.length - 1]?.deref();
}
function Xn(e) {
	return e ? d(e) ? e : be(e)[0] || e : null;
}
function Zn(e) {
	if (e.hasAttribute("tabindex") && !e.hasAttribute("data-tabindex") || !e.getAttribute("role")?.includes("dialog")) return;
	let t = H(e).filter((e) => {
		let t = e.getAttribute("data-tabindex") || "";
		return d(e) || e.hasAttribute("data-tabindex") && !t.startsWith("-");
	}), n = e.getAttribute("tabindex");
	t.length === 0 ? n !== "0" && (e.setAttribute("tabindex", "0"), e.setAttribute("data-tabindex", "0")) : (n !== "-1" || e.hasAttribute("data-tabindex") && e.getAttribute("data-tabindex") !== "-1") && (e.setAttribute("tabindex", "-1"), e.setAttribute("data-tabindex", "-1"));
}
function Qn(e) {
	let { context: t, children: n, disabled: r = !1, initialFocus: i = !0, returnFocus: a = !0, restoreFocus: s = !1, modal: c = !0, closeOnFocusOut: l = !0, openInteractionType: f = "", nextFocusableElement: p, previousFocusableElement: h, beforeContentFocusGuardRef: b, externalTree: C, getInsideElements: w } = e, T = "rootStore" in t ? t.rootStore : t, E = T.useState("open"), D = T.useState("domReferenceElement"), O = T.useState("floatingElement"), { events: k, dataRef: A } = T.context, M = m(() => A.current.floatingContext?.nodeId), N = i === !1, P = vt(D) && N, te = g(i), F = g(a), I = g(f), ne = g(E), re = g(c), B = le(C), V = pe(), H = Z.useRef(!1), U = Z.useRef(!1), W = Z.useRef(!1), ie = Z.useRef(null), ae = Z.useRef(""), G = Z.useRef(""), oe = Z.useRef(null), se = Z.useRef(null), ue = It(oe, b, V?.beforeInsideRef), fe = It(se, V?.afterInsideRef), me = Se(), he = Se(), ge = Te(), _e = V != null, K = Ct(O), ve = m((e = K) => e ? be(e) : []), ye = m(() => w?.().filter((e) => e != null) ?? []);
	Z.useEffect(() => {
		if (r || !c) return;
		function e(e) {
			e.key === "Tab" && Y(K, Fe(tt(K))) && ve().length === 0 && !P && v(e);
		}
		let t = tt(K);
		return z(t, "keydown", e);
	}, [
		r,
		K,
		c,
		P,
		ve
	]), Z.useEffect(() => {
		if (r || !E) return;
		let e = tt(K);
		function t() {
			W.current = !1;
		}
		function n(e) {
			let t = ce(e), n = ye(), r = Y(O, t) || Y(D, t) || Y(V?.portalNode, t) || n.some((e) => e === t || Y(e, t));
			W.current = !r, G.current = e.pointerType || "keyboard", t?.closest("[data-base-ui-click-trigger]") && (U.current = !0, he.start(0, () => {
				U.current = !1;
			}));
		}
		function i() {
			G.current = "keyboard";
		}
		return He(z(e, "pointerdown", n, !0), z(e, "pointerup", t, !0), z(e, "pointercancel", t, !0), z(e, "keydown", i, !0), t);
	}, [
		r,
		O,
		D,
		K,
		E,
		V,
		he,
		ye
	]), Z.useEffect(() => {
		if (r || !l) return;
		let e = tt(K);
		function t() {
			U.current = !0, he.start(0, () => {
				U.current = !1;
			});
		}
		function n(e) {
			let t = ce(e);
			d(t) && (ie.current = t);
		}
		function i(t) {
			let n = t.relatedTarget, r = t.currentTarget, i = ce(t);
			c && n == null && i != null && Y(O, i) && Jn(i), queueMicrotask(() => {
				let a = M(), o = T.context.triggerElements, l = ye(), d = n?.hasAttribute(nt("focus-guard")) && [
					oe.current,
					se.current,
					V?.beforeInsideRef.current,
					V?.afterInsideRef.current,
					V?.beforeOutsideRef.current,
					V?.afterOutsideRef.current,
					y(h),
					y(p)
				].includes(n), f = !(Y(D, n) || Y(O, n) || Y(n, O) || Y(V?.portalNode, n) || l.some((e) => e === n || Y(e, n)) || o.hasMatchingElement((e) => Y(e, n)) || d || B && (R(B.nodesRef.current, a).find((e) => Y(e.context?.elements.floating, n) || Y(e.context?.elements.domReference, n)) || L(B.nodesRef.current, a).find((e) => [e.context?.elements.floating, Ct(e.context?.elements.floating)].includes(n) || e.context?.elements.domReference === n)));
				if (r === D && K && Zn(K), s && r !== D && !ee(i) && Fe(e) === e.body) {
					if (u(K) && (K.focus(), s === "popup")) {
						ge.request(() => {
							K.focus();
						});
						return;
					}
					let e = ve(), t = ie.current, n = (t && e.includes(t) ? t : null) || e[e.length - 1] || K;
					u(n) && n.focus();
				}
				A.current.insideReactTree ? A.current.insideReactTree = !1 : (P || !c) && n && f && !U.current && (P || n !== Yn()) && (H.current = !0, T.setOpen(!1, J(Ne, t)));
			});
		}
		function a() {
			W.current || (A.current.insideReactTree = !0, me.start(0, () => {
				A.current.insideReactTree = !1;
			}));
		}
		let o = u(D) ? D : null;
		if (O || o) return He(o && z(o, "focusout", i), o && z(o, "pointerdown", t), O && z(O, "focusin", n), O && z(O, "focusout", i), O && V && z(O, "focusout", a, !0));
	}, [
		r,
		D,
		O,
		K,
		c,
		B,
		V,
		T,
		l,
		s,
		ve,
		P,
		M,
		A,
		me,
		he,
		ge,
		p,
		h,
		ye
	]), Z.useEffect(() => {
		if (r || !O || !E) return;
		let e = Array.from(V?.portalNode?.querySelectorAll(`[${nt("portal")}]`) || []), t = (B ? L(B.nodesRef.current, M()) : []).find((e) => vt(e.context?.elements.domReference || null))?.context?.elements.domReference, n = Un([
			O,
			...e,
			oe.current,
			se.current,
			V?.beforeOutsideRef.current,
			V?.afterOutsideRef.current,
			...ye(),
			t,
			y(h),
			y(p),
			P ? D : null
		].filter((e) => e != null), {
			ariaHidden: c || P,
			mark: !1
		}), i = Un([O, ...e].filter((e) => e != null));
		return () => {
			i(), n();
		};
	}, [
		E,
		r,
		D,
		O,
		c,
		V,
		P,
		B,
		M,
		p,
		h,
		ye
	]), _(() => {
		if (!E || r || !u(K)) return;
		ae.current = "", G.current = "";
		let e = tt(K), t = Fe(e);
		queueMicrotask(() => {
			let n = te.current, r = typeof n == "function" ? n(I.current || "") : n;
			if (r === void 0 || r === !1 || Y(K, t)) return;
			let i = null, a = () => (i ??= ve(K), i[0] || K), o;
			o = r === !0 || r === null ? a() : y(r), o ||= a();
			let s = Y(K, Fe(e));
			jn(o, {
				preventScroll: o === K,
				shouldFocus() {
					if (!ne.current) return !1;
					let n = Fe(e);
					return !re.current && n !== t && !Y(K, n) ? !1 : s ? !0 : !(n !== o && Y(K, n));
				}
			});
		});
	}, [
		r,
		E,
		K,
		ve,
		te,
		I,
		ne,
		re
	]), _(() => {
		if (r || !K) return;
		let e = tt(K), t = Fe(e), n = I.current == null;
		Jn(t);
		function i(e) {
			if (e.open || (ae.current = Wn(e.nativeEvent, G.current)), e.reason === "trigger-hover" && e.nativeEvent.type === "mouseleave" && (H.current = !0), e.reason === "outside-press") {
				if (e.nested) H.current = !1;
				else if (kt(e.nativeEvent) || de(e.nativeEvent)) H.current = !1;
				else {
					let e = !1;
					tt(K).createElement("div").focus({ get preventScroll() {
						return e = !0, !1;
					} }), e ? H.current = !1 : H.current = !0;
				}
			}
		}
		k.on("openchange", i);
		function a(e) {
			let r = F.current, i = typeof r == "function" ? r(e) : r;
			if (i === void 0 || i === !1) return null;
			i === null && (i = !0);
			let a = D?.isConnected ? D : null, o = t?.isConnected && x(t) !== "body" ? t : null, s = n ? o || a : a || o;
			return s ||= Yn() || null, typeof i == "boolean" ? s : y(i) || s || null;
		}
		return () => {
			k.off("openchange", i);
			let t = Fe(e), n = ye(), r = Y(O, t) || n.some((e) => e === t || Y(e, t)) || B && R(B.nodesRef.current, M(), !1).some((e) => Y(e.context?.elements.floating, t)), o = F.current, s = ae.current, c = a(s);
			queueMicrotask(() => {
				let n = Xn(c), i = typeof o != "boolean";
				if (o && !H.current && u(n) && (i || n === t || t === e.body || r)) {
					let e = { preventScroll: !0 };
					s === "keyboard" && (e.focusVisible = !0), n.focus(e);
				}
				H.current = !1;
			});
		};
	}, [
		r,
		O,
		K,
		F,
		I,
		k,
		B,
		D,
		M,
		ye
	]), _(() => {
		if (!o || E || !O) return;
		let e = Fe(tt(O));
		u(e) && Ze(e) && Y(O, e) && e.blur();
	}, [E, O]), _(() => {
		if (!r && V) return V.setFocusManagerState({
			modal: c,
			closeOnFocusOut: l,
			open: E,
			onOpenChange: T.setOpen,
			domReference: D
		}), () => {
			V.setFocusManagerState(null);
		};
	}, [
		r,
		V,
		c,
		E,
		T,
		l,
		D
	]), _(() => {
		if (!r && K) return Zn(K), () => {
			queueMicrotask(qn);
		};
	}, [r, K]);
	let xe = !r && (!c || !P) && (_e || c);
	return /*#__PURE__*/ en(Z.Fragment, { children: [
		xe && /*#__PURE__*/ $(Oe, {
			"data-type": "inside",
			ref: ue,
			onFocus: (e) => {
				if (c) {
					let e = ve();
					jn(e[e.length - 1]);
				} else V?.portalNode && (H.current = !1, Rt(e, V.portalNode) ? S(D)?.focus() : y(h ?? V.beforeOutsideRef)?.focus());
			}
		}),
		n,
		xe && /*#__PURE__*/ $(Oe, {
			"data-type": "inside",
			ref: fe,
			onFocus: (e) => {
				c ? jn(ve()[0]) : V?.portalNode && (l && (H.current = !0), Rt(e, V.portalNode) ? j(D)?.focus() : y(p ?? V.afterOutsideRef)?.focus());
			}
		})
	] });
}
// ../../node_modules/@base-ui/react/floating-ui-react/hooks/useClick.mjs
function $n(e, t = {}) {
	let { enabled: n = !0, event: r = "click", toggle: i = !0, ignoreMouse: a = !1, stickIfOpen: o = !0, touchOpenDelay: s = 0, reason: c = se } = t, l = "rootStore" in e ? e.rootStore : e, u = l.context.dataRef, d = Z.useRef(void 0), f = Te(), m = Se(), h = Z.useMemo(() => {
		function e(e, t, n, r) {
			let i = J(c, t, n);
			e && r === "touch" && s > 0 ? m.start(s, () => {
				l.setOpen(!0, i);
			}) : l.setOpen(e, i);
		}
		function t(e, t, n) {
			let r = u.current.openEvent, a = l.select("domReferenceElement") !== t;
			return e && a || !e || !i ? !0 : r && o ? !n(r.type) : !1;
		}
		return {
			onPointerDown(e) {
				d.current = p(e.pointerType, !0) && de(e.nativeEvent) ? "virtual" : e.pointerType;
			},
			onMouseDown(n) {
				let i = d.current, o = n.nativeEvent, s = l.select("open");
				if (n.button !== 0 || r === "click" || p(i, !0) && a) return;
				let c = t(s, n.currentTarget, (e) => e === "click" || e === "mousedown"), u = ce(o);
				if (Ze(u)) {
					e(c, o, u, i);
					return;
				}
				let m = n.currentTarget;
				f.request(() => {
					e(c, o, m, i);
				});
			},
			onClick(n) {
				if (r === "mousedown-only") return;
				let i = d.current;
				r === "mousedown" && i ? d.current = void 0 : p(i, !0) && a || e(t(l.select("open"), n.currentTarget, (e) => e === "click" || e === "mousedown" || e === "keydown" || e === "keyup"), n.nativeEvent, n.currentTarget, i);
			},
			onKeyDown() {
				d.current = void 0;
			}
		};
	}, [
		u,
		r,
		a,
		c,
		l,
		o,
		i,
		f,
		m,
		s
	]);
	return Z.useMemo(() => n ? { reference: h } : b, [n, h]);
}
// ../../node_modules/@base-ui/react/floating-ui-react/hooks/useFloatingRootContext.mjs
function er(e) {
	let { open: t = !1, onOpenChange: n, elements: r = {} } = e, i = ue(), a = X() != null;
	if (process.env.NODE_ENV !== "production") {
		let e = r.reference;
		e && !Lt(e) && console.error("Cannot pass a virtual element to the `elements.reference` option,", "as it must be a real DOM element. Use `context.setPositionReference()`", "instead.");
	}
	let o = l(() => new Ge({
		open: t,
		transitionStatus: void 0,
		onOpenChange: n,
		referenceElement: r.reference ?? null,
		floatingElement: r.floating ?? null,
		triggerElements: new U(),
		floatingId: i,
		syncOnly: !1,
		nested: a
	})).current;
	return _(() => {
		let e = {
			open: t,
			floatingId: i
		};
		r.reference !== void 0 && (e.referenceElement = r.reference, e.domReferenceElement = Lt(r.reference) ? r.reference : null), r.floating !== void 0 && (e.floatingElement = r.floating), o.update(e);
	}, [
		t,
		i,
		r.reference,
		r.floating,
		o
	]), o.context.onOpenChange = n, o.context.nested = a, o;
}
// ../../node_modules/@base-ui/react/floating-ui-react/hooks/useListNavigation.mjs
var tr = "Escape";
function nr(e) {
	return o && e.movementX === 0 && e.movementY === 0;
}
function rr(e, t, n) {
	switch (e) {
		case "vertical": return t;
		case "horizontal": return n;
		default: return t || n;
	}
}
function ir(e, t) {
	return rr(t, e === "ArrowUp" || e === "ArrowDown", e === "ArrowLeft" || e === "ArrowRight");
}
function ar(e, t, n) {
	return rr(t, e === "ArrowDown", n ? e === "ArrowLeft" : e === "ArrowRight") || e === "Enter" || e === " " || e === "";
}
function or(e, t, n) {
	return rr(t, n ? e === Ae : e === Et, e === Ke);
}
function sr(e, t, n, r) {
	return t === "both" || t === "horizontal" && r ? e === tr : rr(t, n ? e === Et : e === Ae, e === Nt);
}
function cr(e, t) {
	let { listRef: n, activeIndex: r, onNavigate: i = () => {}, enabled: a = !0, selectedIndex: o = null, allowEscape: s = !1, loopFocus: c = !1, nested: l = !1, rtl: d = !1, virtual: f = !1, focusItemOnOpen: p = "auto", focusItemOnHover: h = !0, openOnArrowKeyDown: y = !0, disabledIndices: b = void 0, orientation: x = "vertical", parentOrientation: S, id: C, resetOnPointerLeave: T = !0, externalTree: E, grid: D } = t, k = D != null;
	process.env.NODE_ENV !== "production" && (s && (c || console.warn("`useListNavigation` looping must be enabled to allow escaping."), f || console.warn("`useListNavigation` must be virtual to allow escaping.")), x === "vertical" && k && console.warn("In grid list navigation mode, the `orientation` should", "be either \"horizontal\" or \"both\"."));
	let A = "rootStore" in e ? e.rootStore : e, j = A.useState("open"), M = A.useState("floatingElement"), N = A.useState("domReferenceElement"), P = A.context.dataRef, ee = Ct(M), te = vt(N), F = g(ee), I = X(), L = le(E), R = Z.useRef(p), z = Z.useRef(o ?? -1), ne = Z.useRef(null), re = Z.useRef(!0), B = m((e) => {
		i(z.current === -1 ? null : z.current, e);
	}), V = Z.useRef(!!M), H = Z.useRef(j), U = Z.useRef(!1), W = Z.useRef(!1), ie = Z.useRef(null), ae = g(b), G = g(j), oe = g(o), se = g(T), ue = Te(), fe = Te(), pe = m(() => {
		function e(e) {
			f ? L?.events.emit("virtualfocus", e) : ie.current = jn(e, {
				sync: U.current,
				preventScroll: !0
			});
		}
		let t = n.current[z.current], r = W.current;
		t && e(t), (U.current ? (e) => e() : (e) => ue.request(e))(() => {
			let i = n.current[z.current] || t;
			i && (t || e(i), ve && (r || !re.current) && i.scrollIntoView?.({
				block: "nearest",
				inline: "nearest"
			}));
		});
	});
	_(() => {
		P.current.orientation = x;
	}, [P, x]), _(() => {
		a && (j && M ? (z.current = o ?? -1, R.current && o != null && (W.current = !0, B())) : V.current && (z.current = -1, B()));
	}, [
		a,
		j,
		M,
		o,
		B
	]), _(() => {
		if (a) {
			if (!j) U.current = !1;
			else if (M) {
				if (r == null) {
					if (U.current = !1, oe.current != null) return;
					if (V.current && (z.current = -1, pe()), (!H.current || !V.current) && R.current && (ne.current != null || R.current === !0 && ne.current == null)) {
						let e = 0, t = () => {
							n.current[0] == null ? (e < 2 && (e ? (e) => fe.request(e) : queueMicrotask)(t), e += 1) : (z.current = ne.current == null || ar(ne.current, x, d) || l ? w(n) : q(n), ne.current = null, B());
						};
						t();
					}
				} else _t(n.current, r) || (z.current = r, pe(), W.current = !1);
			}
		}
	}, [
		a,
		j,
		M,
		r,
		oe,
		l,
		n,
		x,
		d,
		B,
		pe,
		fe
	]), _(() => {
		if (!a || M || !L || f || !V.current) return;
		let e = L.nodesRef.current, t = e.find((e) => e.id === I)?.context?.elements.floating, n = Fe(tt(N ?? t ?? null)), r = e.some((e) => e.context && Y(e.context.elements.floating, n));
		t && !r && re.current && t.focus({ preventScroll: !0 });
	}, [
		a,
		M,
		N,
		L,
		I,
		f
	]), _(() => {
		H.current = j, V.current = !!M;
	}), _(() => {
		j || (ne.current = null, R.current = p);
	}, [j, p]);
	let me = r != null, he = m((e) => {
		if (!G.current) return;
		let t = n.current.indexOf(e.currentTarget);
		t !== -1 && (z.current !== t || r !== t) && (z.current = t, B(e));
	}), ge = m(() => S ?? L?.nodesRef.current.find((e) => e.id === I)?.context?.dataRef?.current.orientation), _e = m(() => w(n, ae.current)), K = m((e) => {
		if (re.current = !1, U.current = !0, e.which === 229 || !G.current && e.currentTarget === F.current) return;
		if (l && sr(e.key, x, d, k)) {
			ir(e.key, ge()) || v(e), A.setOpen(!1, J(ft, e.nativeEvent)), u(N) && (f ? L?.events.emit("virtualfocus", N) : N.focus());
			return;
		}
		let t = z.current, r = w(n, b), i = q(n, b);
		if (te || (e.key === "Home" && (v(e), z.current = r, B(e)), e.key === "End" && (v(e), z.current = i, B(e))), D != null) {
			let t = D(e, z.current, n, x, c, d, b, r, i);
			if (t != null && (z.current = t, B(e)), x === "both") return;
		}
		if (ir(e.key, x)) {
			if (v(e), j && !f && Fe(e.currentTarget.ownerDocument) === e.currentTarget) {
				z.current = ar(e.key, x, d) ? r : i, B(e);
				return;
			}
			ar(e.key, x, d) ? c ? t >= i ? s && t !== n.current.length ? z.current = -1 : (U.current = !1, z.current = r) : z.current = O(n.current, {
				startingIndex: t,
				disabledIndices: b
			}) : z.current = Math.min(i, O(n.current, {
				startingIndex: t,
				disabledIndices: b
			})) : c ? t <= r ? s && t !== -1 ? z.current = n.current.length : (U.current = !1, z.current = i) : z.current = O(n.current, {
				startingIndex: t,
				decrement: !0,
				disabledIndices: b
			}) : z.current = Math.max(r, O(n.current, {
				startingIndex: t,
				decrement: !0,
				disabledIndices: b
			})), _t(n.current, z.current) && (z.current = -1), B(e);
		}
	}), ve = Z.useMemo(() => ({
		onFocus(e) {
			U.current = !0, he(e);
		},
		onClick: ({ currentTarget: e }) => e.focus({ preventScroll: !0 }),
		onMouseMove(e) {
			nr(e) || (U.current = !0, W.current = !1, h && he(e));
		},
		onPointerLeave(e) {
			if (!G.current || !re.current || e.pointerType === "touch") return;
			U.current = !0;
			let t = e.relatedTarget;
			if (h && !n.current.includes(t) && se.current && (ie.current?.(), ie.current = null, z.current = -1, B(e), !f)) {
				let e = F.current, t = Fe(tt(e));
				e && Y(e, t) && e.focus({ preventScroll: !0 });
			}
		}
	}), [
		he,
		G,
		F,
		h,
		n,
		B,
		se,
		f
	]), ye = Z.useMemo(() => f && j && me && { "aria-activedescendant": `${C}-${r}` }, [
		f,
		j,
		me,
		C,
		r
	]), be = Z.useMemo(() => ({
		...te ? {} : ye,
		onKeyDown(e) {
			if (e.key === "Tab" && e.shiftKey && j && !f) {
				let t = ce(e.nativeEvent);
				if (t && !Y(F.current, t)) return;
				v(e), A.setOpen(!1, J(Ne, e.nativeEvent)), u(N) && N.focus();
			} else K(e);
		},
		onPointerMove(e) {
			nr(e) || (re.current = !0);
		}
	}), [
		ye,
		K,
		F,
		te,
		A,
		j,
		f,
		N
	]), xe = Z.useMemo(() => {
		function e(e) {
			A.setOpen(!0, J(ft, e.nativeEvent, e.currentTarget));
		}
		function t(e) {
			p === "auto" && kt(e.nativeEvent) && (R.current = !f);
		}
		function n(e) {
			R.current = p, p === "auto" && de(e.nativeEvent) && (R.current = !0);
		}
		return {
			onKeyDown(t) {
				let n = A.select("open");
				re.current = !1;
				let r = t.key.startsWith("Arrow"), i = or(t.key, ge(), d), a = ir(t.key, x), o = (l ? i : a) || t.key === "Enter" || t.key.trim() === "";
				if (f && n) return K(t);
				if (n || y || !r) {
					if (o) {
						let e = ir(t.key, ge());
						ne.current = l && e ? null : t.key;
					}
					l ? i && (v(t), n ? (z.current = _e(), B(t)) : e(t)) : a && (oe.current != null && (z.current = oe.current), v(t), !n && y ? e(t) : K(t), n && B(t));
				}
			},
			onFocus(e) {
				A.select("open") && !f && (z.current = -1, B(e));
			},
			onPointerDown: n,
			onPointerEnter: n,
			onMouseDown: t,
			onClick: t
		};
	}, [
		K,
		p,
		_e,
		l,
		B,
		A,
		y,
		x,
		ge,
		d,
		oe,
		f
	]), Se = Z.useMemo(() => ({
		...ye,
		...xe
	}), [ye, xe]);
	return Z.useMemo(() => a ? {
		reference: Se,
		floating: be,
		item: ve,
		trigger: xe
	} : {}, [
		a,
		Se,
		be,
		xe,
		ve
	]);
}
// ../../node_modules/@base-ui/react/floating-ui-react/hooks/useTypeahead.mjs
function lr(e, t) {
	let { listRef: n, elementsRef: r, activeIndex: i, onMatch: a, disabledIndices: o, onTyping: s, enabled: c = !0, resetMs: l = 750, selectedIndex: u = null } = t, d = "rootStore" in e ? e.rootStore : e, f = d.useState("open"), p = Se(), h = Z.useRef(""), g = Z.useRef(u ?? i ?? -1), y = Z.useRef(null), b = m((e) => {
		function t(e) {
			return r?.current[e];
		}
		function c(e) {
			let n = t(e);
			return n && !ee(n) || n?.matches(":disabled") ? !1 : o == null || !N(re, e, o);
		}
		function d(e, t, n = 0) {
			if (e.length === 0) return -1;
			let r = (n % e.length + e.length) % e.length, i = t.toLowerCase();
			for (let t = 0; t < e.length; t += 1) {
				let n = (r + t) % e.length;
				if (e[n]?.toLowerCase().startsWith(i) && c(n)) return n;
			}
			return -1;
		}
		let m = n.current;
		if (h.current.length > 0 && e.key === " " && (v(e), s?.(!0)), h.current.length > 0 && h.current[0] !== " " && d(m, h.current) === -1 && e.key !== " " && s?.(!1), m == null || e.key.length !== 1 || e.ctrlKey || e.metaKey || e.altKey) return;
		f && e.key !== " " && (v(e), s?.(!0));
		let _ = h.current === "";
		_ && (g.current = u ?? i ?? -1), m.every((e, t) => e && c(t) ? e[0]?.toLowerCase() !== e[1]?.toLowerCase() : !0) && h.current === e.key && (h.current = "", g.current = y.current), h.current += e.key, p.start(l, () => {
			h.current = "", g.current = y.current, s?.(!1);
		});
		let b = ((_ ? u ?? i ?? -1 : g.current) ?? 0) + 1, x = d(m, h.current, b);
		x === -1 ? e.key !== " " && (h.current = "", s?.(!1)) : (a?.(x), y.current = x);
	}), x = m((e) => {
		let t = e.relatedTarget, n = d.select("domReferenceElement"), r = d.select("floatingElement");
		Y(n, t) || Y(r, t) || (p.clear(), h.current = "", g.current = y.current, s?.(!1));
	});
	_(() => {
		(f || u === null) && (p.clear(), y.current = null, h.current !== "" && (h.current = ""));
	}, [
		f,
		u,
		p
	]);
	let S = Z.useMemo(() => ({
		onKeyDown: b,
		onBlur: x
	}), [b, x]);
	return Z.useMemo(() => c ? {
		reference: S,
		floating: S
	} : {}, [c, S]);
}
// ../../node_modules/@base-ui/utils/inertValue.mjs
function ur(e) {
	return ae(19) ? e : e ? "true" : void 0;
}
// ../../node_modules/@base-ui/utils/usePreviousValue.mjs
function dr(e) {
	let [t, n] = Z.useState({
		current: e,
		previous: null
	});
	return Object.is(e, t.current) || n({
		current: e,
		previous: t.current
	}), t.previous;
}
// ../../node_modules/@base-ui/react/toolbar/root/ToolbarRootContext.mjs
var fr = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (fr.displayName = "ToolbarRootContext");
function pr(e) {
	let t = Z.useContext(fr);
	if (t === void 0 && !e) throw Error(process.env.NODE_ENV === "production" ? K(69) : "Base UI: ToolbarRootContext is missing. Toolbar parts must be placed within <Toolbar.Root>.");
	return t;
}
// ../../node_modules/@base-ui/react/internals/composite/composite.mjs
var mr = "ArrowUp", hr = "ArrowDown", gr = "ArrowLeft", _r = "ArrowRight", vr = "Home", yr = /* @__PURE__ */ new Set([
	mr,
	hr,
	gr,
	_r,
	vr,
	"End"
]), br = "Shift", xr = [
	br,
	"Control",
	"Alt",
	"Meta"
];
function Sr(e) {
	return u(e) && e.tagName === "INPUT";
}
function Cr(e) {
	return !!(Sr(e) && e.selectionStart != null || u(e) && e.tagName === "TEXTAREA");
}
function wr(e, t, n, r) {
	if (!e || !t || !t.scrollTo) return;
	let i = e.scrollLeft, a = e.scrollTop, o = e.clientWidth < e.scrollWidth, s = e.clientHeight < e.scrollHeight;
	if (o && r !== "vertical") {
		let r = Tr(e, t, "left"), a = Er(e), o = Er(t);
		n === "ltr" && (r + t.offsetWidth + o.scrollMarginRight > e.scrollLeft + e.clientWidth - a.scrollPaddingRight ? i = r + t.offsetWidth + o.scrollMarginRight - e.clientWidth + a.scrollPaddingRight : r - o.scrollMarginLeft < e.scrollLeft + a.scrollPaddingLeft && (i = r - o.scrollMarginLeft - a.scrollPaddingLeft)), n === "rtl" && (r - o.scrollMarginLeft < e.scrollLeft + a.scrollPaddingLeft ? i = r - o.scrollMarginLeft - a.scrollPaddingLeft : r + t.offsetWidth + o.scrollMarginRight > e.scrollLeft + e.clientWidth - a.scrollPaddingRight && (i = r + t.offsetWidth + o.scrollMarginRight - e.clientWidth + a.scrollPaddingRight));
	}
	if (s && r !== "horizontal") {
		let n = Tr(e, t, "top"), r = Er(e), i = Er(t);
		n - i.scrollMarginTop < e.scrollTop + r.scrollPaddingTop ? a = n - i.scrollMarginTop - r.scrollPaddingTop : n + t.offsetHeight + i.scrollMarginBottom > e.scrollTop + e.clientHeight - r.scrollPaddingBottom && (a = n + t.offsetHeight + i.scrollMarginBottom - e.clientHeight + r.scrollPaddingBottom);
	}
	e.scrollTo({
		left: i,
		top: a,
		behavior: "auto"
	});
}
function Tr(e, t, n) {
	let r = n === "left" ? "offsetLeft" : "offsetTop", i = 0;
	for (; t.offsetParent && (i += t[r], t.offsetParent !== e);) t = t.offsetParent;
	return i;
}
function Er(e) {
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
// ../../node_modules/@base-ui/react/utils/InternalBackdrop.mjs
var Dr = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { cutout: n, ...r } = e, i;
	if (n) {
		let e = n.getBoundingClientRect();
		i = `polygon(0% 0%,100% 0%,100% 100%,0% 100%,0% 0%,${e.left}px ${e.top}px,${e.left}px ${e.bottom}px,${e.right}px ${e.bottom}px,${e.right}px ${e.top}px,${e.left}px ${e.top}px)`;
	}
	return /*#__PURE__*/ $("div", {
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
process.env.NODE_ENV !== "production" && (Dr.displayName = "InternalBackdrop");
// ../../node_modules/@base-ui/utils/useScrollLock.mjs
var Or = {}, kr = {}, Ar = "";
function jr(e, t) {
	return D(e) ? e : t;
}
function Mr(e, t, n) {
	return /hidden|clip/.test(e.getComputedStyle(jr(t, n)).overflowY);
}
function Nr(e) {
	if (typeof document > "u") return !1;
	let t = tt(e);
	return G(t).innerWidth - t.documentElement.clientWidth > 0;
}
function Pr(e) {
	if (!(typeof CSS < "u" && CSS.supports && CSS.supports("scrollbar-gutter", "stable")) || typeof document > "u") return !1;
	let t = tt(e), n = t.documentElement, r = t.body, i = jr(n, r), a = i.style.overflowY, o = n.style.scrollbarGutter;
	n.style.scrollbarGutter = "stable", i.style.overflowY = "scroll";
	let s = i.offsetWidth;
	i.style.overflowY = "hidden";
	let c = i.offsetWidth;
	return i.style.overflowY = a, n.style.scrollbarGutter = o, s === c;
}
function Fr(e) {
	let t = tt(e), n = t.documentElement, r = t.body, i = jr(n, r), a = {
		overflowY: i.style.overflowY,
		overflowX: i.style.overflowX
	};
	return Object.assign(i.style, {
		overflowY: "hidden",
		overflowX: "hidden"
	}), () => {
		Object.assign(i.style, a);
	};
}
function Ir(e) {
	let t = tt(e), n = t.documentElement, r = t.body, i = G(n), a = 0, s = 0, c = !1, l = M.create();
	if (o && (i.visualViewport?.scale ?? 1) !== 1) return () => {};
	function u() {
		let t = i.getComputedStyle(n), o = i.getComputedStyle(r), l = (t.scrollbarGutter || "").includes("both-edges") ? "stable both-edges" : "stable";
		a = n.scrollTop, s = n.scrollLeft, Or = {
			scrollbarGutter: n.style.scrollbarGutter,
			overflowY: n.style.overflowY,
			overflowX: n.style.overflowX
		}, Ar = n.style.scrollBehavior, kr = {
			position: r.style.position,
			height: r.style.height,
			width: r.style.width,
			boxSizing: r.style.boxSizing,
			overflowY: r.style.overflowY,
			overflowX: r.style.overflowX,
			scrollBehavior: r.style.scrollBehavior
		};
		let u = n.scrollHeight > n.clientHeight, d = n.scrollWidth > n.clientWidth, f = t.overflowY === "scroll" || o.overflowY === "scroll", p = t.overflowX === "scroll" || o.overflowX === "scroll", m = Math.max(0, i.innerWidth - r.clientWidth), h = Math.max(0, i.innerHeight - r.clientHeight), g = parseFloat(o.marginTop) + parseFloat(o.marginBottom), _ = parseFloat(o.marginLeft) + parseFloat(o.marginRight), v = jr(n, r);
		c = Pr(e), c ? (n.style.scrollbarGutter = l, v.style.overflowY = "hidden", v.style.overflowX = "hidden") : (Object.assign(n.style, {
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
		}), r.scrollTop = a, r.scrollLeft = s, n.setAttribute("data-base-ui-scroll-locked", ""), n.style.scrollBehavior = "unset");
	}
	function d() {
		Object.assign(n.style, Or), Object.assign(r.style, kr), c || (n.scrollTop = a, n.scrollLeft = s, n.removeAttribute("data-base-ui-scroll-locked"), n.style.scrollBehavior = Ar);
	}
	function f() {
		d(), l.request(u);
	}
	u();
	let p = z(i, "resize", f);
	return () => {
		l.cancel(), d(), typeof i.removeEventListener == "function" && p();
	};
}
var Lr = new class {
	lockCount = 0;
	restore = null;
	timeoutLock = me.create();
	timeoutUnlock = me.create();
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
		let t = tt(e), n = t.documentElement, r = t.body, i = G(n);
		if (Mr(i, n, r)) {
			let t = new i.MutationObserver(() => {
				Mr(i, n, r) || (t.disconnect(), this.restore = null, this.lock(e));
			}), a = { attributes: !0 };
			t.observe(n, a), t.observe(r, a), this.restore = () => t.disconnect();
			return;
		}
		let a = I || !Nr(e);
		this.restore = a ? Fr(e) : Ir(e);
	}
}();
function Rr(e = !0, t = null) {
	_(() => {
		if (e) return Lr.acquire(t);
	}, [e, t]);
}
// ../../node_modules/@base-ui/react/utils/useAnchoredPopupScrollLock.mjs
var zr = 20;
function Br(e, t, n, r) {
	let [i, a] = Z.useState(!1);
	_(() => {
		if (!e || !t || n == null) {
			a(!1);
			return;
		}
		let r = tt(n).documentElement.clientWidth, i = n.offsetWidth;
		a(r > 0 && i > 0 && i >= r - zr);
	}, [
		e,
		t,
		n
	]), Rr(e && (!t || i), r);
}
// ../../node_modules/@base-ui/utils/useEnhancedClickHandler.mjs
function Vr(e) {
	let t = Z.useRef(""), n = Z.useCallback((n) => {
		n.defaultPrevented || (t.current = n.pointerType, e(n, n.pointerType));
	}, [e]);
	return {
		onClick: Z.useCallback((n) => {
			n.detail === 0 ? e(n, "keyboard") : ("pointerType" in n ? e(n, n.pointerType) : e(n, t.current), t.current = "");
		}, [e]),
		onPointerDown: n
	};
}
// ../../node_modules/@base-ui/react/internals/useValueChanged.mjs
function Hr(e, t) {
	let n = Z.useRef(e), r = m(t);
	_(() => {
		n.current !== e && r(n.current), n.current = e;
	}, [e, r]);
}
// ../../node_modules/@base-ui/react/utils/useOpenInteractionType.mjs
function Ur(e, t) {
	let { onClick: n, onPointerDown: r } = Vr(m((n, r) => {
		(typeof e == "function" ? e() : e) || t(r || (I ? "touch" : ""));
	}));
	return Z.useMemo(() => ({
		onClick: n,
		onPointerDown: r
	}), [n, r]);
}
function Wr(e) {
	let [t, n] = Z.useState(null), r = Ur(e, n);
	return Hr(e, (t) => {
		t && !e && n(null);
	}), Z.useMemo(() => ({
		openMethod: t,
		triggerProps: r
	}), [t, r]);
}
// ../../node_modules/@base-ui/react/utils/getPseudoElementBounds.mjs
var Gr = 5;
function Kr(e, t) {
	let n = qr(t);
	return e.clientX >= n.left - Gr && e.clientX <= n.right + Gr && e.clientY >= n.top - Gr && e.clientY <= n.bottom + Gr;
}
function qr(e) {
	let t = e.getBoundingClientRect(), n = G(e);
	if (h) return t;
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
function Jr(e) {
	return e == null || e.hasAttribute("disabled") || e.getAttribute("aria-disabled") === "true";
}
// ../ui-foundation/src/lib/adopted/usePopupPlacement.ts
function Yr({ open: e, anchor: t, popup: n, boundary: r, lockPlacement: i, fitContent: a }) {
	let o = Xt(null), s = Xt(null), c = Xt(null), [l, u] = Zt("bottom"), d = Q(() => {
		let e = t();
		return e ? {
			contextElement: e,
			getBoundingClientRect: () => {
				let t = e.getBoundingClientRect(), n = o.current;
				return (!n || Math.abs(t.top - n.top) > 24 && Math.abs(t.bottom - n.bottom) > 24 || Math.abs(t.left - n.left) > 24 && Math.abs(t.right - n.right) > 24) && (o.current = t, n && queueMicrotask(() => c.current?.())), o.current ?? t;
			}
		} : null;
	}, [t]);
	return Jt(() => {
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
var Xr = {
	drawer: 1050,
	modal: 2e3,
	popup: 2200
}, Zr = "a[href],area[href],button:not([disabled]),input:not([disabled]):not([type=\"hidden\"]),select:not([disabled]),textarea:not([disabled]),iframe,audio[controls],video[controls],[contenteditable]:not([contenteditable=\"false\"]),[tabindex]:not([tabindex=\"-1\"])";
function Qr(e) {
	if (!e) return [];
	let t = e.querySelectorAll(Zr);
	return Array.from(t).filter((e) => {
		if (e.hasAttribute("disabled") || e.getAttribute("aria-hidden") === "true" || e.closest("[aria-hidden=\"true\"]") || e.tabIndex < 0) return !1;
		if (typeof window < "u") {
			let t = window.getComputedStyle(e);
			if (t.display === "none" || t.visibility === "hidden") return !1;
		}
		return !0;
	});
}
var $r = 0, ei = null;
function ti() {
	if (typeof document > "u") return () => void 0;
	let { body: e } = document;
	return $r === 0 && (ei = e.style.overflow || null, e.style.overflow = "hidden"), $r += 1, () => {
		$r !== 0 && (--$r, $r === 0 && typeof document < "u" && (ei === null ? document.body.style.removeProperty("overflow") : document.body.style.overflow = ei, ei = null));
	};
}
var ni = [], ri = 0, ii = /* @__PURE__ */ new Set(), ai = (e) => (ii.add(e), () => {
	ii.delete(e);
}), oi = () => {
	ii.forEach((e) => {
		e();
	});
};
function si(e, t, n = null) {
	return Qt(ai, () => {
		let r;
		for (let e of ni) e.scope === n && (e.priority < t || e.priority >= Xr.popup || (!r || e.priority > r.priority || e.priority === r.priority && e.order > r.order) && (r = e));
		return r?.id === e;
	}, () => !1);
}
function ci(e, t, n, r, i) {
	ni.some((t) => t.id === e) || (ni.push({
		id: e,
		priority: t,
		containerRef: i,
		order: ++ri,
		scope: n,
		trapsFocus: r
	}), oi());
}
function li(e) {
	let t = ni.findIndex((t) => t.id === e);
	t < 0 || (ni.splice(t, 1), oi());
}
function ui(e, t, n = !1) {
	let r = ni.find((t) => t.id === e);
	if (!r) return !1;
	let i = t === document ? document.activeElement : t, a = ni.filter((e) => (!n || e.trapsFocus) && (i instanceof Node ? !e.scope || e.scope.contains(i) : e.scope === r.scope));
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
function di({ isOpen: e, instanceId: t, priority: n, scope: r = null, trapsFocus: i = !0, containerRef: a }) {
	Jt(() => {
		if (e) return ci(t, n, r, i, a), () => {
			li(t);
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
function fi({ closeOnEscape: e = !0, containerRef: t, instanceId: n, isOpen: r, onClose: i, trapFocus: a = !0 }) {
	let o = Q((o) => {
		if (!r) return;
		if (o.key === "Escape") {
			if (!ui(n, o.target) || !e || !i) return;
			o.preventDefault(), o.stopPropagation(), o.stopImmediatePropagation(), i();
			return;
		}
		if (o.key !== "Tab" || !a || !ui(n, o.target, !0)) return;
		let s = t.current;
		if (!s) return;
		let c = Qr(s);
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
	Kt(() => {
		if (r) return document.addEventListener("keydown", o, { capture: !0 }), () => {
			document.removeEventListener("keydown", o, { capture: !0 });
		};
	}, [o, r]);
}
// ../ui-foundation/src/lib/adopted/usePopupScope.ts
function pi({ open: e, onClose: t, anchorRef: n, popup: r, container: i, usePortal: a = !0, menuOwner: o }) {
	return di({
		isOpen: e,
		instanceId: qt(),
		priority: Xr.popup,
		scope: i,
		trapsFocus: !1
	}), Kt(() => {
		if (!e || !a) return;
		let s = (i ?? n?.current)?.ownerDocument ?? document, c = (e) => e instanceof Node && (r.current?.contains(e) || o !== void 0 && e instanceof Element && e.closest("[data-pc-menu-owner]")?.getAttribute("data-pc-menu-owner") === o), l = (e) => {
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
// ../ui-foundation/src/lib/formControlPrimitives.ts
var mi = a("[&:has(input:-webkit-autofill)]:[background-color:var(--pc-autofill-surface,var(--pc-color-input-autofill-background))]", "[&:has(textarea:-webkit-autofill)]:[background-color:var(--pc-autofill-surface,var(--pc-color-input-autofill-background))]", "[&:has(select:-webkit-autofill)]:[background-color:var(--pc-autofill-surface,var(--pc-color-input-autofill-background))]", "[&:has(input:-internal-autofill-previewed)]:[background-color:var(--pc-autofill-surface,var(--pc-color-input-autofill-background))]", "[&:has(textarea:-internal-autofill-previewed)]:[background-color:var(--pc-autofill-surface,var(--pc-color-input-autofill-background))]", "[&:has(select:-internal-autofill-previewed)]:[background-color:var(--pc-autofill-surface,var(--pc-color-input-autofill-background))]", "[&:has(input:-internal-autofill-selected)]:[background-color:var(--pc-autofill-surface,var(--pc-color-input-autofill-background))]", "[&:has(textarea:-internal-autofill-selected)]:[background-color:var(--pc-autofill-surface,var(--pc-color-input-autofill-background))]", "[&:has(select:-internal-autofill-selected)]:[background-color:var(--pc-autofill-surface,var(--pc-color-input-autofill-background))]"), hi = a("[--pc-resolved-autofill-colour:var(--pc-internal-autofill-backing,var(--pc-resolved-autofill-backing,transparent))]", "[&:-webkit-autofill]:[box-shadow:0_0_0_1000px_var(--pc-autofill-surface,var(--pc-color-input-autofill-background))_inset,0_0_0_1000px_var(--pc-resolved-autofill-colour,transparent)_inset,0_0_0_1000px_var(--pc-resolved-theme-surface,Canvas)_inset,0_0_0_1000px_Canvas_inset]", "[&:-webkit-autofill]:[-webkit-text-fill-color:var(--pc-color-input-autofill-foreground)]", "[&:-webkit-autofill]:[caret-color:var(--pc-color-input-autofill-foreground)]", "[&:-webkit-autofill]:[background-color:var(--pc-autofill-surface,var(--pc-color-input-autofill-background))]", "[&:-internal-autofill-previewed]:[box-shadow:0_0_0_1000px_var(--pc-autofill-surface,var(--pc-color-input-autofill-background))_inset,0_0_0_1000px_var(--pc-resolved-autofill-colour,transparent)_inset,0_0_0_1000px_var(--pc-resolved-theme-surface,Canvas)_inset,0_0_0_1000px_Canvas_inset]", "[&:-internal-autofill-previewed]:[-webkit-text-fill-color:var(--pc-color-input-autofill-foreground)]", "[&:-internal-autofill-previewed]:[caret-color:var(--pc-color-input-autofill-foreground)]", "[&:-internal-autofill-previewed]:[background-color:var(--pc-autofill-surface,var(--pc-color-input-autofill-background))]", "[&:-internal-autofill-selected]:[box-shadow:0_0_0_1000px_var(--pc-autofill-surface,var(--pc-color-input-autofill-background))_inset,0_0_0_1000px_var(--pc-resolved-autofill-colour,transparent)_inset,0_0_0_1000px_var(--pc-resolved-theme-surface,Canvas)_inset,0_0_0_1000px_Canvas_inset]", "[&:-internal-autofill-selected]:[-webkit-text-fill-color:var(--pc-color-input-autofill-foreground)]", "[&:-internal-autofill-selected]:[caret-color:var(--pc-color-input-autofill-foreground)]", "[&:-internal-autofill-selected]:[background-color:var(--pc-autofill-surface,var(--pc-color-input-autofill-background))]"), gi = a("transition-[background-color] has-[:focus-visible]:transition-none", "duration-[var(--pc-motion-duration-control,100ms)]", "motion-reduce:transition-none"), _i = a("min-h-[var(--pc-size-input-height,2.25rem)] rounded-[var(--pc-radius-input,var(--pc-radius-3xl))] border", "overflow-hidden data-[disabled=true]:opacity-50", gi, "[background-color:var(--pc-color-input-background,var(--pc-palette-input-background,var(--pc-resolved-theme-surface)))]", "hover:[background-color:var(--pc-color-input-background-hover,var(--pc-color-input-background,var(--pc-palette-input-background,var(--pc-resolved-theme-surface))))]", "has-[:focus-visible]:[background-color:var(--pc-color-input-background,var(--pc-palette-input-background,var(--pc-resolved-theme-surface)))]", "has-[:focus-visible]:hover:[background-color:var(--pc-color-input-background-hover,var(--pc-color-input-background,var(--pc-palette-input-background,var(--pc-resolved-theme-surface))))]", "data-[readonly=true]:[background-color:var(--pc-color-input-readonly-background,var(--pc-color-input-background,var(--pc-palette-input-background,var(--pc-resolved-theme-surface))))]", "data-[readonly=true]:hover:[background-color:var(--pc-color-input-readonly-background,var(--pc-color-input-background,var(--pc-palette-input-background,var(--pc-resolved-theme-surface))))]", "data-[disabled=true]:cursor-not-allowed", "data-[disabled=true]:[background-color:var(--pc-color-input-disabled-background,var(--pc-color-input-background,var(--pc-palette-input-background,var(--pc-resolved-theme-surface))))]", "data-[disabled=true]:hover:[background-color:var(--pc-color-input-disabled-background,var(--pc-color-input-background,var(--pc-palette-input-background,var(--pc-resolved-theme-surface))))]", "forced-colors:has-[:focus-visible]:outline forced-colors:has-[:focus-visible]:outline-2", "forced-colors:has-[:focus-visible]:outline-offset-2", "forced-colors:has-[:focus-visible]:outline-[CanvasText]", mi), vi = a("min-h-0 rounded-[var(--pc-radius-input-multiline,var(--pc-radius-input,var(--pc-radius-2xl)))]"), yi = "has-[:focus-visible]:[box-shadow:0_0_0_var(--pc-size-input-focus-ring,3px)_var(--pc-color-input-focus-ring,var(--pc-color-input-focus-border,var(--pc-palette-input-focus-border,var(--pc-resolved-theme-foreground))))]", bi = "has-[:focus-visible]:[box-shadow:0_0_0_var(--pc-size-input-focus-ring,3px)_var(--pc-color-input-invalid-focus-ring,var(--pc-color-input-invalid-border,var(--pc-palette-input-invalid-border,var(--pc-color-destructive-ink,var(--pc-internal-cashier-field-error-fallback)))))]", xi = a("peer-focus-visible:ring-[length:var(--pc-size-input-focus-ring,3px)]", "peer-focus-visible:ring-[color:var(--pc-color-input-focus-ring,var(--pc-color-input-focus-border,var(--pc-palette-input-focus-border,var(--pc-resolved-theme-foreground))))]", "forced-colors:peer-focus-visible:outline forced-colors:peer-focus-visible:outline-2", "forced-colors:peer-focus-visible:outline-offset-2", "forced-colors:peer-focus-visible:outline-[CanvasText]"), Si = a("ring-[length:var(--pc-size-input-focus-ring,3px)]", "ring-[color:var(--pc-color-input-invalid-focus-ring)]", "peer-focus-visible:ring-[color:var(--pc-color-input-invalid-focus-ring)]"), Ci = "hover:[&:where(:not([data-disabled=true],[data-readonly=true],:disabled,[aria-invalid=true],[aria-disabled=true],[aria-readonly=true],:focus-visible,[aria-expanded=true],:has(:focus-visible,[aria-expanded=true],[aria-invalid=true],:is(input,textarea)[readonly],[data-slot=input-group-control]:disabled)))]:border-[var(--pc-color-input-border-hover,var(--pc-color-input-border,var(--pc-color-border)))]", wi = a("border-[var(--pc-color-input-border,var(--pc-color-border))]", Ci, "has-[:focus-visible]:border-[var(--pc-color-input-focus-border,var(--pc-palette-input-focus-border,var(--pc-color-input-focus-ring,var(--pc-resolved-theme-foreground))))]", yi, "data-[readonly=true]:border-[var(--pc-color-input-readonly-border,var(--pc-color-input-border,var(--pc-color-border)))]", "data-[readonly=true]:has-[:focus-visible]:border-[var(--pc-color-input-readonly-border,var(--pc-color-input-focus-border,var(--pc-palette-input-focus-border,var(--pc-color-border))))]", "data-[readonly=true]:has-[:focus-visible]:[box-shadow:0_0_0_var(--pc-size-input-focus-ring,3px)_var(--pc-color-input-readonly-focus-ring,var(--pc-color-input-focus-ring))]"), Ti = wi, Ei = a("[background-color:var(--pc-color-input-invalid-background,var(--pc-color-input-background,var(--pc-palette-input-background,var(--pc-resolved-theme-surface))))]", "hover:[background-color:var(--pc-color-input-invalid-background-hover,var(--pc-color-input-invalid-background,var(--pc-color-input-background-hover,var(--pc-color-input-background,var(--pc-palette-input-background,var(--pc-resolved-theme-surface))))))]", "has-[:focus-visible]:[background-color:var(--pc-color-input-invalid-background,var(--pc-color-input-background,var(--pc-palette-input-background,var(--pc-resolved-theme-surface))))]", "has-[:focus-visible]:hover:[background-color:var(--pc-color-input-invalid-background-hover,var(--pc-color-input-invalid-background,var(--pc-color-input-background-hover,var(--pc-color-input-background,var(--pc-palette-input-background,var(--pc-resolved-theme-surface))))))]", "border-[var(--pc-color-input-danger-border,var(--pc-color-input-invalid-border,var(--pc-palette-input-invalid-border,var(--pc-color-destructive-ink,var(--pc-internal-cashier-field-error-fallback)))))]", "has-[:focus-visible]:border-[var(--pc-color-input-invalid-border,var(--pc-palette-input-invalid-border,var(--pc-color-input-focus-border,var(--pc-palette-input-focus-border,var(--pc-color-destructive-ink,var(--pc-internal-cashier-field-error-fallback))))))]", bi), Di = a("text-[var(--pc-color-input-foreground,var(--pc-color-input-text,currentColor))]", "caret-[var(--pc-color-input-foreground,var(--pc-color-input-text,currentColor))]", "[&:where(input,textarea):read-only:where(:enabled)]:text-[var(--pc-color-input-readonly-foreground,var(--pc-color-foreground-muted))]"), Oi = "placeholder:text-[var(--pc-color-input-placeholder,var(--pc-color-foreground-muted))]", ki = a("disabled:text-[var(--pc-color-input-disabled-foreground,var(--pc-color-input-invalid-foreground,var(--pc-color-input-error-foreground,var(--pc-internal-cashier-field-error-fallback,var(--pc-resolved-theme-foreground)))))]", "text-[var(--pc-color-input-invalid-foreground,var(--pc-color-input-error-foreground,var(--pc-internal-cashier-field-error-fallback,var(--pc-resolved-theme-foreground))))]", "caret-[var(--pc-color-input-invalid-foreground,var(--pc-color-input-error-foreground,var(--pc-internal-cashier-field-error-fallback,var(--pc-resolved-theme-foreground))))]"), Ai = "placeholder:text-[var(--pc-color-input-invalid-placeholder,var(--pc-color-input-placeholder,var(--pc-color-foreground-muted)))]", ji = a("disabled:text-[var(--pc-color-input-disabled-foreground,var(--pc-color-input-foreground,var(--pc-color-input-text,currentColor)))]", "disabled:placeholder:text-[var(--pc-color-input-disabled-foreground,var(--pc-color-input-placeholder,var(--pc-color-foreground-muted)))]"), Mi = "text-[var(--pc-color-input-icon,var(--pc-color-foreground-muted))]", Ni = a("[font-family:var(--pc-font-input-label-family,inherit)]", "text-[length:var(--pc-font-input-label-size,14px)]", "leading-[var(--pc-font-input-label-line-height,20px)]", "[font-weight:var(--pc-font-input-label-weight,500)]", "[letter-spacing:var(--pc-font-input-label-letter-spacing,inherit)]", "[font-style:var(--pc-font-input-label-style,inherit)]", "[text-transform:var(--pc-font-input-label-text-transform,inherit)]"), Pi = a("block max-w-full whitespace-normal [overflow-wrap:anywhere]", Ni), Fi = a(Pi, "text-[var(--pc-color-input-label-foreground,var(--pc-color-foreground-muted))]"), Ii = "text-[var(--pc-color-input-error-foreground,var(--pc-internal-cashier-field-error-fallback,var(--pc-resolved-theme-foreground)))]", Li = "mb-[var(--pc-space-input-label-gap,0.25rem)]", Ri = "gap-[var(--pc-space-input-label-gap,0.25rem)]", zi = "flex flex-col", Bi = "mt-[var(--pc-space-input-label-gap,0.75rem)] block max-w-full", Vi = {
	error: "[font-family:var(--pc-font-input-error-family,inherit)] text-[length:var(--pc-font-input-error-size,var(--_pc-input-message-size,14px))] leading-[var(--pc-font-input-error-line-height,var(--_pc-input-message-line-height,20px))] [font-weight:var(--pc-font-input-error-weight,400)] [letter-spacing:var(--pc-font-input-error-letter-spacing,inherit)] [font-style:var(--pc-font-input-error-style,inherit)] [text-transform:var(--pc-font-input-error-text-transform,inherit)]",
	helper: "[font-family:var(--pc-font-input-helper-family,inherit)] text-[length:var(--pc-font-input-helper-size,var(--_pc-input-message-size,14px))] leading-[var(--pc-font-input-helper-line-height,var(--_pc-input-message-line-height,20px))] [font-weight:var(--pc-font-input-helper-weight,400)] [letter-spacing:var(--pc-font-input-helper-letter-spacing,inherit)] [font-style:var(--pc-font-input-helper-style,inherit)] [text-transform:var(--pc-font-input-helper-text-transform,inherit)]"
}, Hi = {
	error: "text-[var(--pc-color-input-error-foreground,var(--pc-internal-cashier-field-error-fallback,var(--pc-resolved-theme-foreground)))]",
	helper: "text-[var(--pc-color-input-helper-foreground,var(--pc-color-foreground-muted))]",
	darkError: "text-[var(--pc-color-input-error-foreground,var(--pc-internal-cashier-field-error-fallback,var(--pc-resolved-theme-foreground)))]",
	darkHelper: "text-[var(--pc-color-input-helper-foreground,var(--pc-color-foreground-muted))]"
}, Ui = {
	error: `${Bi} ${Vi.error} ${Hi.error}`,
	helper: `${Bi} ${Vi.helper} ${Hi.helper}`,
	darkError: `${Bi} ${Vi.error} ${Hi.darkError}`,
	darkHelper: `${Bi} ${Vi.helper} ${Hi.darkHelper}`
}, Wi = "flex items-center", Gi = Mi, Ki = [_i].join(" "), qi = "relative flex w-full items-center", Ji = "relative flex w-full", Yi = "px-[var(--pc-space-input-padding-x,0.875rem)]", Xi = "px-[var(--pc-space-input-padding-x,0.875rem)]", Zi = "px-[var(--pc-space-input-padding-x,0.875rem)]", Qi = "px-[var(--pc-space-input-padding-x,0.875rem)]", $i = {
	neutralLight: wi,
	neutralDark: wi,
	errorLight: Ei,
	errorDark: Ei
}, ea = "text-[length:var(--pc-font-size-input,var(--pc-internal-cashier-input-size-fallback,16px))] leading-[var(--pc-font-line-height-input,20px)] [font-family:var(--pc-font-input-family,inherit)] [font-weight:var(--pc-font-input-weight,inherit)] [letter-spacing:var(--pc-font-input-letter-spacing,inherit)] [font-size-adjust:var(--pc-font-size-adjust,none)]", ta = "py-[var(--pc-space-input-padding-y,0.5rem)]", na = "py-[var(--pc-space-input-padding-y,0.5rem)]", ra = "py-[var(--pc-space-input-padding-y,0.5rem)]", ia = "py-[var(--pc-space-input-padding-y,0.5rem)]", aa = "py-[calc(var(--pc-space-input-padding-y,0.5rem)*0.75)]", oa = "py-[calc(var(--pc-space-input-padding-y,0.5rem)*0.75)]", sa = `${ta} ${ea}`, ca = `${na} ${ea}`, la = `${ra} ${ea}`, ua = `${ia} ${ea}`, da = `${aa} ${ea}`, fa = `${oa} ${ea}`, pa = {
	typography: ea,
	padding: {
		default: ta,
		hiddenDefault: na,
		select: ra,
		hiddenSelect: ia,
		compact: aa,
		hiddenCompact: oa
	},
	spacing: {
		default: sa,
		hiddenDefault: ca,
		textarea: `${ea} py-[calc(var(--pc-space-input-padding-y,0.25rem)*3)]`,
		hiddenTextarea: `${ea} py-[calc(var(--pc-space-input-padding-y,0.25rem)*3)]`,
		select: la,
		hiddenSelect: ua,
		compact: da,
		selectCompact: da,
		hiddenCompact: fa,
		hiddenSelectCompact: fa
	}
}, ma = "absolute max-w-full overflow-hidden text-ellipsis whitespace-nowrap pointer-events-none leading-tight transition-colors duration-[var(--pc-motion-duration-control,100ms)] motion-reduce:transition-none", ha = "gap-[var(--pc-space-input-gap,0.625rem)]", ga = "relative flex-1", _a = hi, va = "appearance-none [&::-webkit-search-decoration]:hidden [&::-webkit-search-cancel-button]:hidden [&::-webkit-search-results-button]:hidden [&::-webkit-search-results-decoration]:hidden", ya = "appearance-none [font-variant-numeric:tabular-nums] [&::-webkit-calendar-picker-indicator]:hidden [&::-webkit-calendar-picker-indicator]:appearance-none [&::-webkit-inner-spin-button]:hidden [&::-webkit-clear-button]:hidden", ba = "appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:hidden [&::-webkit-outer-spin-button]:hidden", xa = [
	"peer w-full bg-transparent outline-0 px-0",
	Di,
	Oi,
	_a
].join(" "), Sa = [
	"peer block w-full min-h-16 resize-none field-sizing-content bg-transparent px-0 outline-0",
	Di,
	Oi,
	_a
].join(" "), Ca = {
	container: zi,
	label: { floating: ma },
	control: pa,
	wrapper: {
		base: Ki,
		inline: qi,
		block: Ji,
		spacing: Yi,
		spacingCompact: Zi,
		spacingWithLabel: Yi,
		spacingWithLabelCompact: Xi,
		spacingWithoutLabel: Zi,
		spacingWithoutLabelCompact: Qi,
		tone: $i
	},
	adornment: {
		base: Wi,
		dark: Gi
	},
	gap: ha,
	inner: ga,
	input: {
		base: xa,
		textarea: Sa
	},
	messages: {
		base: Bi,
		tone: Hi,
		composed: Ui
	}
}, wa = {
	container: Ca.container,
	message: {
		base: Bi,
		errorTone: Hi.error,
		helperTone: Hi.helper,
		darkErrorTone: Hi.darkError,
		darkHelperTone: Hi.darkHelper
	},
	adornment: {
		base: Wi,
		darkTone: Gi
	}
}, Ta = Ca.messages.composed, Ea = Ca.adornment, Da = Ca.inner, Oa = Ca.gap, ka = Ca.control, Aa = Ca.wrapper.inline, ja = Ca.wrapper.block, Ma = Ca.wrapper.base, Na = wi, Pa = Ti, Fa = Ei, Ia = Ca.wrapper.spacingWithLabel, La = Ca.wrapper.spacingWithLabelCompact, Ra = Ca.wrapper.spacingWithoutLabel, za = Ca.wrapper.spacingWithoutLabelCompact, Ba = Ca.input.base, Va = Ca.input.textarea, Ha = va, Ua = ya, Wa = ba, Ga = a("group relative"), Ka = a("flex min-w-0 w-full items-center justify-between gap-2.5 rounded-[calc(var(--pc-radius-dropdown)-0.25rem)] px-3 py-2 text-start text-sm font-medium text-[var(--pc-color-dropdown-foreground,var(--pc-resolved-theme-foreground))]", "focus-visible:[background:var(--pc-color-dropdown-item-background-hover,var(--pc-color-depth-2))]", "hover:[background:var(--pc-color-dropdown-item-background-hover,var(--pc-color-depth-2))] active:[background:var(--pc-color-dropdown-item-background-active,var(--pc-color-depth-2))]", "focus-visible:outline-none", "forced-colors:focus-visible:outline-solid forced-colors:focus-visible:outline-2 forced-colors:focus-visible:outline-offset-2 forced-colors:focus-visible:outline-[CanvasText]", "disabled:cursor-not-allowed disabled:opacity-60", "data-[selected=true]:[background:var(--pc-color-dropdown-item-background-selected,var(--pc-color-dropdown-item-background-hover,var(--pc-color-depth-2)))] data-[selected=true]:text-[var(--pc-color-dropdown-foreground,var(--pc-resolved-theme-foreground))]", "data-[selected=true]:hover:[background:var(--pc-color-dropdown-item-background-selected-hover,var(--pc-color-dropdown-item-background-selected,var(--pc-color-depth-2)))] data-[selected=true]:active:[background:var(--pc-color-dropdown-item-background-selected-active,var(--pc-color-dropdown-item-background-active,var(--pc-color-depth-2)))]"), qa = [
	"w-full border-0 bg-transparent",
	"px-2 py-1.5",
	ka.typography,
	"text-[var(--pc-color-dropdown-search-foreground,var(--pc-color-dropdown-foreground))]",
	"caret-[var(--pc-color-dropdown-search-foreground,var(--pc-color-dropdown-foreground))]",
	"placeholder:text-[var(--pc-color-dropdown-search-placeholder,var(--pc-color-dropdown-muted-foreground))]",
	"disabled:text-[var(--pc-color-dropdown-muted-foreground)]",
	"focus:outline-none",
	"disabled:cursor-default disabled:opacity-60"
].join(" ");
function Ja({ leading: e, label: t, description: n, trailing: r, labelId: i, descriptionId: a }) {
	return /* @__PURE__ */ en($t, { children: [
		e && /* @__PURE__ */ $("span", {
			"data-pc-ui": "",
			className: "flex h-4 w-4 shrink-0 items-center justify-center",
			children: e
		}),
		/* @__PURE__ */ en("span", {
			"data-pc-ui": "",
			className: "min-w-0 flex-1",
			children: [/* @__PURE__ */ $("span", {
				"data-pc-ui": "",
				id: i,
				className: "block break-words text-sm text-current",
				children: t
			}), n && /* @__PURE__ */ $("span", {
				"data-pc-ui": "",
				id: a,
				className: "mt-0.5 block text-xs text-[var(--pc-color-dropdown-muted-foreground)]",
				children: n
			})]
		}),
		r
	] });
}
var Ya = a("pc-popup-motion pc-inverted-menu", "overflow-x-hidden overflow-y-auto rounded-[var(--pc-radius-dropdown,var(--pc-radius-2xl))] [background:var(--pc-color-dropdown-background,var(--pc-resolved-theme-surface))] text-[var(--pc-color-dropdown-foreground,var(--pc-resolved-theme-foreground))]", "border border-[var(--pc-color-dropdown-border,var(--pc-color-border))] p-[var(--pc-space-dropdown-padding,0.375rem)] shadow-lg outline-none"), Xa = a("w-max min-w-[min(max(9rem,var(--anchor-width)),var(--available-width))]", "max-h-[var(--available-height)] max-w-[var(--available-width)]"), Za = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (Za.displayName = "PopoverRootContext");
function Qa(e) {
	let t = Z.useContext(Za);
	if (t === void 0 && !e) throw Error(process.env.NODE_ENV === "production" ? K(47) : "Base UI: PopoverRootContext is missing. Popover parts must be placed within <Popover.Root>.");
	return t;
}
// ../../node_modules/@base-ui/react/popover/store/PopoverStore.mjs
var $a = {
	...De,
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
}, eo = class extends mt {
	constructor(e, t, n) {
		let r = new U();
		super(to(e, r, t, n), no(r), $a);
	}
	setOpen = (e, t) => {
		let n = t.reason === Mt, r = t.reason === "trigger-press" && t.event.detail === 0, i = !e && (t.reason === "escape-key" || t.reason == null), a = wt(t), o = this.select("activeTriggerId");
		if (!e && t.reason === "close-press" && t.trigger == null && o != null && (t.trigger = this.context.triggerElements.getById(o) ?? this.select("activeTriggerElement") ?? void 0), this.context.onOpenChange?.(e, t), t.isCanceled) return;
		this.state.floatingRootContext.dispatchOpenChange(e, t);
		let s = () => {
			let n = yt(this.state, e, t.trigger, a());
			n.openChangeReason = t.reason, this.update(n);
		};
		n ? (this.set("stickIfOpen", !0), this.context.stickIfOpenTimeout.start(500, () => {
			this.set("stickIfOpen", !1);
		}), tn.flushSync(s)) : s();
		let c;
		r ? c = "click" : i ? c = "dismiss" : t.reason === "focus-out" && (c = "focus"), this.set("instantType", c);
	};
};
function to(e, t, n, r = !1) {
	let i = {
		...we(t, n, r),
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
function no(e) {
	return {
		popupRef: /*#__PURE__*/ Z.createRef(),
		onOpenChange: void 0,
		onOpenChangeComplete: void 0,
		triggerFocusTargetRef: /*#__PURE__*/ Z.createRef(),
		beforeContentFocusGuardRef: /*#__PURE__*/ Z.createRef(),
		stickIfOpenTimeout: new me(),
		triggerElements: e
	};
}
// ../../node_modules/@base-ui/react/popover/root/PopoverRoot.mjs
var ro = B(function({ props: e }) {
	let { children: t, open: n, defaultOpen: r = !1, onOpenChange: i, onOpenChangeComplete: a, modal: o = !1, handle: s, triggerId: c, defaultTriggerId: l = null } = e, u = ao(s, {
		modal: o,
		open: r,
		openProp: n,
		activeTriggerId: l,
		triggerIdProp: c
	});
	u.useControlledProp("openProp", n), u.useControlledProp("triggerIdProp", c);
	let d = u.useState("open"), f = u.useState("mounted"), p = u.useState("payload");
	u.useContextCallback("onOpenChange", i), u.useContextCallback("onOpenChangeComplete", a), ze(u, d), Qe(u);
	let { forceUnmount: m } = Pe(d, u, () => {
		u.update({
			stickIfOpen: !0,
			openChangeReason: null
		});
	});
	u.useSyncedValues({ modal: o }), Z.useEffect(() => {
		d || u.context.stickIfOpenTimeout.clear();
	}, [u, d]), Z.useImperativeHandle(e.actionsRef, () => ({
		unmount: m,
		close: () => u.setOpen(!1, J(lt))
	}), [m, u]);
	let h = d || f;
	return /*#__PURE__*/ en(Za.Provider, {
		value: u,
		children: [
			s && /*#__PURE__*/ $(Ue, {
				handle: s,
				store: u
			}),
			h && /*#__PURE__*/ $(oo, {
				store: u,
				modal: o
			}),
			typeof t == "function" ? t({ payload: p }) : t
		]
	});
});
process.env.NODE_ENV !== "production" && (ro.displayName = "PopoverRootComponent");
function io(e) {
	return Qa(!0) ? /*#__PURE__*/ $(ro, { props: e }) : /*#__PURE__*/ $(Pt, { children: /*#__PURE__*/ $(ro, { props: e }) });
}
function ao(e, t) {
	let n = xt((e, n) => new eo(t, e, n));
	return Z.useEffect(() => n.context.stickIfOpenTimeout.disposeEffect(), [n]), n;
}
function oo({ store: e, modal: t }) {
	let n = e.useState("floatingRootContext"), r = je(n, { outsidePressEvent: {
		mouse: t === "trap-focus" ? "sloppy" : "intentional",
		touch: "sloppy"
	} }), i = r.reference, a = r.floating;
	return dt(e, {
		activeTriggerProps: i,
		inactiveTriggerProps: i,
		popupProps: a
	}), null;
}
// ../../node_modules/@base-ui/react/popover/portal/PopoverPortalContext.mjs
var so = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (so.displayName = "PopoverPortalContext");
function co() {
	let e = Z.useContext(so);
	if (e === void 0) throw Error(process.env.NODE_ENV === "production" ? K(45) : "Base UI: <Popover.Portal> is missing.");
	return e;
}
// ../../node_modules/@base-ui/react/popover/portal/PopoverPortal.mjs
var lo = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { keepMounted: n = !1, ...r } = e;
	return Qa().useState("mounted") || n ? /*#__PURE__*/ $(so.Provider, {
		value: n,
		children: /*#__PURE__*/ $(jt, {
			ref: t,
			...r
		})
	}) : null;
});
process.env.NODE_ENV !== "production" && (lo.displayName = "PopoverPortal");
// ../../node_modules/@base-ui/react/popover/positioner/PopoverPositionerContext.mjs
var uo = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (uo.displayName = "PopoverPositionerContext");
function fo() {
	let e = Z.useContext(uo);
	if (!e) throw Error(process.env.NODE_ENV === "production" ? K(46) : "Base UI: PopoverPositionerContext is missing. PopoverPositioner parts must be placed within <Popover.Positioner>.");
	return e;
}
// ../../node_modules/@base-ui/react/popover/positioner/PopoverPositioner.mjs
var po = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, anchor: a, positionMethod: o, side: l, align: u, sideOffset: d, alignOffset: f, collisionBoundary: p = "clipping-ancestors", collisionPadding: m, arrowPadding: h, sticky: g, disableAnchorTracking: v = !1, collisionAvoidance: y = s, ...b } = e, x = Qa(), S = co(), C = Ie(), w = x.useState("floatingRootContext"), E = x.useState("mounted"), D = x.useState("open"), O = x.useState("openChangeReason"), k = x.useState("activeTriggerElement"), A = x.useState("modal"), j = x.useState("openMethod"), M = x.useState("positionerElement"), N = x.useState("instantType"), P = x.useState("transitionStatus"), ee = x.useState("adaptiveOrigin"), te = Z.useRef(null), F = fe(M), I = T({
		anchor: a,
		floatingRootContext: w,
		positionMethod: o,
		mounted: E,
		side: l,
		sideOffset: d,
		align: u,
		alignOffset: f,
		arrowPadding: h,
		collisionBoundary: p,
		collisionPadding: m,
		sticky: g,
		disableAnchorTracking: v,
		keepMounted: S,
		nodeId: C,
		collisionAvoidance: y,
		adaptiveOrigin: ee
	}), L = w.useState("domReferenceElement");
	_(() => {
		let e = L, t = te.current;
		if (e && (te.current = e), t && e && e !== t) {
			x.set("instantType", void 0);
			let e = new AbortController();
			return F(() => {
				x.set("instantType", "trigger-change");
			}, e.signal), () => {
				e.abort();
			};
		}
	}, [
		L,
		F,
		x
	]);
	let R = A === !0 && O !== "trigger-hover";
	Br(D && R, j === "touch", M, k);
	let z = x.useStateSetter("positionerElement"), ne = {
		open: D,
		side: I.side,
		align: I.align,
		anchorHidden: I.anchorHidden,
		instant: N
	}, re = c(e, ne, {
		styles: I.positionerStyles,
		transitionStatus: P,
		props: b,
		refs: [t, z],
		hidden: !E,
		inert: !D
	});
	return /*#__PURE__*/ en(uo.Provider, {
		value: I,
		children: [E && R && /*#__PURE__*/ $(Dr, {
			inert: ur(!D),
			cutout: k
		}), /*#__PURE__*/ $(Dt, {
			id: C,
			children: re
		})]
	});
});
process.env.NODE_ENV !== "production" && (po.displayName = "PopoverPositioner");
// ../../node_modules/@base-ui/react/utils/closePart.mjs
var mo = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (mo.displayName = "ClosePartContext");
function ho() {
	let [e, t] = Z.useState(0), n = m(() => (t((e) => e + 1), () => {
		t((e) => Math.max(0, e - 1));
	}));
	return {
		context: Z.useMemo(() => ({ register: n }), [n]),
		hasClosePart: e > 0
	};
}
// ../../node_modules/@base-ui/react/popover/popup/PopoverPopup.mjs
var go = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: r, className: i, style: a, initialFocus: o, finalFocus: s, ...c } = e, l = Qa(), d = fo(), f = pr(!0) != null, { context: p, hasClosePart: m } = ho(), h = l.useState("open"), g = l.useState("openMethod"), _ = l.useState("instantType"), v = l.useState("transitionStatus"), y = l.useState("popupProps"), b = l.useState("titleElementId"), x = l.useState("descriptionElementId"), S = l.useState("modal"), C = l.useState("mounted"), w = l.useState("openChangeReason"), T = l.useState("activeTriggerElement"), E = l.useState("floatingRootContext"), D = E.useState("floatingId"), O = l.useState("disabled"), k = l.useState("openOnHover"), A = l.useState("closeDelay");
	At({
		open: h,
		ref: l.context.popupRef,
		onComplete() {
			h && l.context.onOpenChangeComplete?.(!0);
		}
	}), ht(E, {
		enabled: k && !O,
		closeDelay: A
	});
	let j = o === void 0 ? ct(l.context.popupRef) : o, M = S !== !1 && m;
	l.useSyncedValue("focusManagerModal", M);
	let N = l.useStateSetter("popupElement"), P = {
		open: h,
		side: d.side,
		align: d.align,
		instant: _,
		transitionStatus: v
	}, ee = F("div", e, {
		state: P,
		ref: [
			t,
			l.context.popupRef,
			N
		],
		props: [
			y,
			{
				id: D,
				role: "dialog",
				...n,
				"aria-labelledby": b,
				"aria-describedby": x,
				onKeyDown(e) {
					f && yr.has(e.key) && e.stopPropagation();
				}
			},
			_e(v),
			c
		],
		stateAttributesMapping: bt
	});
	return /*#__PURE__*/ $(Qn, {
		context: E,
		openInteractionType: g,
		modal: M,
		disabled: !C || w === "trigger-hover",
		initialFocus: j,
		returnFocus: s,
		restoreFocus: "popup",
		previousFocusableElement: u(T) ? T : void 0,
		nextFocusableElement: l.context.triggerFocusTargetRef,
		beforeContentFocusGuardRef: l.context.beforeContentFocusGuardRef,
		children: /*#__PURE__*/ $(mo.Provider, {
			value: p,
			children: ee
		})
	});
});
process.env.NODE_ENV !== "production" && (go.displayName = "PopoverPopup");
// ../ui-foundation/src/lib/nativeInputEvents.ts
var _o, vo = () => {
	if (_o !== void 0) return _o ?? void 0;
	let e = (typeof globalThis == "object" ? globalThis : void 0)?.Event;
	return _o = typeof e == "function" ? e : null, _o ?? void 0;
}, yo = (e) => {
	let t = vo();
	if (!t) return;
	let n = { bubbles: !0 }, r = new t("input", n);
	e.dispatchEvent?.(r);
	let i = new t("change", n);
	e.dispatchEvent?.(i);
}, bo = "value", xo = /* @__PURE__ */ new WeakMap(), So = (e) => {
	let t = Object.getPrototypeOf(e);
	if (!t) return;
	let n = xo.get(t);
	if (n !== void 0) return n ?? void 0;
	let r = Object.getOwnPropertyDescriptor(t, bo)?.set;
	if (!r || typeof r != "function") {
		xo.set(t, null);
		return;
	}
	let i = (e, t) => {
		Reflect.apply(r, e, [t]);
	};
	return xo.set(t, i), i;
}, Co = (e, t) => {
	let n = So(e);
	n ? n(e, t) : Reflect.set(e, bo, t);
}, wo = (e, t) => {
	if (e && typeof e == "object" && typeof t == "string") return t.split(".").reduce((e, t) => {
		if (e && typeof e == "object") return e[t];
	}, e);
}, To = (e, t) => {
	if (e) {
		if (typeof e == "function") e(t);
		else try {
			e.current = t;
		} catch {}
	}
}, Eo = (e) => {
	if (e != null) {
		if (typeof e == "string") return e;
		if (e instanceof Error) return e.message;
		if (typeof e == "number" || typeof e == "boolean") return String(e);
	}
}, Do = (e) => e == null ? !1 : typeof e == "string" ? e.length > 0 : typeof e == "number" ? !Number.isNaN(e) : typeof e == "boolean" ? !0 : Array.isArray(e) ? e.length > 0 : e instanceof Date && !Number.isNaN(e.getTime()), Oo = (e) => typeof e == "object" && !!e, ko = (e, t) => {
	if (t && Oo(e)) return wo(e, t);
}, Ao = (e) => e ? typeof e == "boolean" ? e : Array.isArray(e) ? e.some(Ao) : Oo(e) ? Object.values(e).some(Ao) : !!e : !1, jo = ({ forwardedRef: e, field: t, meta: n, form: r, innerRef: i, id: a, name: o, value: s, defaultValue: c, explicitError: l, helperText: u, onChange: d, onBlur: f }) => {
	let p = t?.name ?? o, m = qt(), h = a ?? `${p ?? "field"}-${m}`, { errors: g, touched: _, submitCount: v } = r ?? {}, y = Oo(g) ? g : void 0, b = Oo(_) ? _ : void 0, x = v ?? 0, S = l ?? n?.error ?? ko(y, p), C = n?.touched ?? ko(b, p), w = !!(t || r || n), T = S != null, E = w && Ao(b), D = T && (l !== void 0 || !w || C || E || x > 0) ? l ?? Eo(S) : void 0, O = D ? void 0 : u, k = Q((t) => {
		To(e, t), To(i, t);
	}, [e, i]), A = Q((e) => {
		t?.onChange(e), d?.(e);
	}, [t, d]), j = Q((e) => {
		t?.onBlur(e), f?.(e);
	}, [t, f]), M = t?.value ?? s, N = Do(M ?? c), P = {};
	return P.ref = k, P.onBlur = j, P.onChange = A, P.id = h, p !== void 0 && (P.name = p), M === void 0 ? c !== void 0 && (P.defaultValue = c) : P.value = M, {
		inputId: h,
		resolvedName: p,
		mergedRef: k,
		handleChange: A,
		handleBlur: j,
		resolvedValue: M,
		hasValue: N,
		errorContent: D,
		helperContent: O,
		sharedProps: P
	};
}, Mo = ({ value: e, required: t = !1, validation: n, validationMode: r = "local", metaTouched: i, submitCount: a, resolvedName: o, setFieldError: s, handleChange: c, handleBlur: l, setManagedError: u, getValueFromChangeEvent: d, getValueFromBlurEvent: f, normalizeValue: p }) => {
	let { config: m, evaluate: h } = Yt(() => _n(n, { forceRequired: t }), [t, n]), g = r === "local" && !!m;
	Kt(() => {
		r === "external" && u(void 0);
	}, [r, u]);
	let _ = Q((e) => p ? p(e) : e, [p]), v = Xt({ display: !1 }), y = Xt(0), b = Q(() => {
		let e = y.current;
		return () => {
			e === y.current && (v.current = { display: !1 }, u(void 0));
		};
	}, [u]), x = Q((e, t) => {
		let n = typeof e == "string" ? e : void 0, r = v.current;
		(r.message !== n || r.display !== t) && (v.current = {
			message: n,
			display: t
		}, s && o && s(o, n), u(t ? n : void 0));
	}, [
		o,
		s,
		u
	]), S = Q((e, t) => {
		if (!g) return;
		let n = _(e);
		return h(n, { includeRequired: t });
	}, [
		h,
		_,
		g
	]);
	Kt(() => {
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
	let C = Q((e) => {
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
	]), w = Q((t) => {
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
		onChange: g ? C : c,
		onBlur: g ? w : l,
		normalizedValidation: m,
		shouldValidate: g,
		prepareValidationReset: b
	};
}, No = /* @__PURE__ */ new Set([
	"true",
	"1",
	"yes",
	"y",
	"on"
]), Po = /* @__PURE__ */ new Set([
	"false",
	"0",
	"no",
	"n",
	"off",
	""
]), Fo = (e) => {
	if (typeof e == "boolean") return e;
	if (typeof e == "number") return Number.isNaN(e) ? void 0 : e !== 0;
	if (typeof e == "string") {
		let t = e.trim().toLowerCase();
		return No.has(t) ? !0 : !Po.has(t) && void 0;
	}
};
// ../ui-foundation/src/lib/icons/CloseIcon.tsx
function Io({ className: e, strokeWidth: t = C }) {
	return /* @__PURE__ */ $(pt, {
		"data-pc-ui": "",
		size: 16,
		"aria-hidden": "true",
		focusable: "false",
		className: e,
		strokeWidth: t
	});
}
// ../ui-foundation/src/lib/InputClearButton.tsx
function Lo({ label: e, onClear: t }) {
	return /* @__PURE__ */ $(Me, {
		type: "button",
		variant: "neutral",
		appearance: "ghost",
		size: "xs",
		iconOnly: !0,
		label: e,
		leadingIcon: /* @__PURE__ */ $(Io, {}),
		"data-slot": "input-clear-button",
		onMouseDown: (e) => {
			e.preventDefault();
		},
		onClick: (e) => {
			e.preventDefault(), e.stopPropagation(), t();
		}
	});
}
function Ro(e) {
	!e || e.disabled || e.readOnly || (Co(e, ""), yo(e), e.focus({ preventScroll: !0 }));
}
// ../ui-foundation/src/lib/FormFieldLabelContext.tsx
var zo = Vt({ hideLabel: !1 }), Bo = ({ hideLabel: e = !1, children: t }) => /* @__PURE__ */ $(zo.Provider, {
	value: { hideLabel: e },
	children: t
}), Vo = () => Gt(zo), Ho = Vt({
	isGrouped: !1,
	reserveChildMessageSpace: !0,
	suppressChildMessages: !1
}), Uo = ({ children: e, reserveChildMessageSpace: t = !1, suppressChildMessages: n = !0 }) => /* @__PURE__ */ $(Ho.Provider, {
	value: {
		isGrouped: !0,
		reserveChildMessageSpace: t,
		suppressChildMessages: n
	},
	children: e
}), Wo = () => Gt(Ho), Go = "__pcSupportsResponsivePreferenceFieldChrome", Ko = (e) => (e[Go] = !0, e);
// ../ui-foundation/src/lib/utils/text.ts
function qo(e) {
	if (typeof e == "string" || typeof e == "number") return String(e);
}
// ../ui-foundation/src/lib/FieldControlAction.tsx
var Jo = "__pcSupportsFieldControlAction", Yo = (e) => (e[Jo] = !0, e), Xo = Vt(null), Zo = Xo.Provider;
function Qo({ children: e }) {
	let t = Gt(Xo);
	return /* @__PURE__ */ $(Zo, {
		value: null,
		children: t ? /* @__PURE__ */ en("div", {
			"data-pc-ui": "",
			"data-slot": "field-control-action-row",
			className: a("flex w-full min-w-0 gap-3", t.alignment === "start" ? "items-start" : "items-center"),
			children: [/* @__PURE__ */ $("div", {
				"data-pc-ui": "",
				className: "min-w-0 flex-1",
				children: e
			}), /* @__PURE__ */ $("div", {
				"data-pc-ui": "",
				"data-slot": "field-control-action",
				className: "flex shrink-0",
				children: t.action
			})]
		}) : e
	});
}
// ../ui-foundation/src/lib/FieldLayout.tsx
function $o({ styles: e, tone: t = "light", messageClassName: n, error: r, helper: i, errorClassName: a, helperClassName: o, reserveSpace: s = !0, messageId: c }) {
	let l = qo(r), u = qo(i), d = $e(e.error, t === "dark" ? e.darkErrorTone : void 0, n, a), f = $e(e.helper, t === "dark" ? e.darkHelperTone : void 0, n, o);
	if (r) return /* @__PURE__ */ $("span", {
		"data-pc-ui": "",
		id: c,
		"data-slot": "field-message",
		className: d,
		title: l,
		role: "alert",
		children: r
	});
	if (i) return /* @__PURE__ */ $("span", {
		"data-pc-ui": "",
		id: c,
		"data-slot": "field-message",
		className: f,
		title: u,
		children: i
	});
	if (!s) return null;
	let p = $e(f, "opacity-0 select-none pointer-events-none");
	return /* @__PURE__ */ $("span", {
		"data-pc-ui": "",
		id: c,
		"data-slot": "field-message",
		className: p,
		"aria-hidden": "true",
		children: "message placeholder"
	});
}
function es({ baseClassName: e, containerClassName: t, belowFieldContent: n, belowFieldContentClassName: r, belowFieldContentInheritsTheme: i = !0, children: a, style: o, dataTheme: s, ...c }) {
	let l = $e(e, zt("field"), t), { styles: u, tone: d, messageClassName: f, error: p, helper: m, errorClassName: h, helperClassName: g, reserveSpace: _, messageId: v } = c, y = n == null ? null : /* @__PURE__ */ $("div", {
		"data-pc-ui": "",
		"data-slot": "field-below-content",
		className: $e("mt-4", r),
		children: /* @__PURE__ */ $(Zo, {
			value: null,
			children: n
		})
	}), b = _ !== !1 || p || m ? /* @__PURE__ */ $(Zo, {
		value: null,
		children: /* @__PURE__ */ $($o, {
			styles: u,
			tone: d,
			messageClassName: f,
			error: p,
			helper: m,
			errorClassName: h,
			helperClassName: g,
			reserveSpace: _,
			messageId: v
		})
	}) : null;
	return i ? /* @__PURE__ */ en("div", {
		"data-pc-ui": "",
		className: l,
		style: o,
		"data-theme": s,
		children: [
			a,
			y,
			b
		]
	}) : /* @__PURE__ */ en("div", {
		"data-pc-ui": "",
		className: l,
		style: o,
		children: [
			/* @__PURE__ */ $("div", {
				"data-pc-ui": "",
				"data-theme": s,
				children: a
			}),
			y,
			b && /* @__PURE__ */ $("div", {
				"data-pc-ui": "",
				"data-theme": s,
				children: b
			})
		]
	});
}
// ../ui-foundation/src/lib/formFieldVisuals.ts
var ts = "pointer-events-none h-4 w-4 shrink-0 transition-transform duration-[var(--pc-motion-duration-disclosure,160ms)] ease-[var(--pc-motion-ease-reveal)] motion-reduce:transition-none", ns = ({ hideLabel: e, isCompact: t, withLabelDefaultClassName: n, hiddenLabelDefaultClassName: r, withLabelCompactClassName: i, hiddenLabelCompactClassName: a }) => e ? t ? a ?? r : r : t ? i ?? n : n, rs = ({ isOpen: e = !1, spinOnGroupFocus: t = !1 }) => a(ts, e && "rotate-180", t && "group-focus-within:rotate-180"), is = (e) => rs(e), as = ({ variant: e, hasError: t = !1 }) => ({
	variant: e,
	dataTheme: e === "neutral" ? void 0 : oe(e)
}), os = "pc-skeleton-shimmer block max-w-full rounded-[calc(var(--pc-radius-lg)*4)] [background:var(--pc-color-depth-3)] motion-reduce:animate-none", ss = Ut(function({ as: e = "div", className: t, "aria-hidden": n = !0, "data-slot": r, ...i }, a) {
	let o = {
		...i,
		"data-pc-ui": "",
		ref: a,
		"aria-hidden": n,
		"data-slot": r ?? "skeleton",
		className: $e(os, t)
	};
	return Ht(e, o);
});
ss.displayName = "Skeleton";
// ../ui-foundation/src/lib/icons/ChevronDownIcon.tsx
function cs({ className: e, strokeWidth: t = C }) {
	return /* @__PURE__ */ $(P, {
		"data-pc-ui": "",
		size: 16,
		"aria-hidden": "true",
		focusable: "false",
		className: e,
		strokeWidth: t
	});
}
// ../ui-foundation/src/lib/ChoiceFieldShell.tsx
function ls({ compact: e, disabled: t, invalid: n, open: r, grouped: i, ghost: a, className: o }) {
	let s = e ? za : Ra;
	return a && !n && !i ? $e(Aa, Oa, s, "group min-h-8 min-w-0 max-w-full rounded-[var(--pc-radius-button)] border-0 bg-transparent", yi, t ? "cursor-not-allowed opacity-50" : ["hover:bg-[var(--pc-color-button-background-hover,var(--pc-color-accent,var(--pc-color-depth-2)))]", "hover:[&_:is(button[role=combobox],select)]:text-[var(--pc-color-button-foreground-hover,var(--pc-color-accent-foreground,var(--pc-color-input-foreground,var(--pc-resolved-theme-foreground))))]"], o) : $e(Aa, Oa, "group min-w-0 max-w-full", i ? "min-h-full border-0 bg-transparent px-0 shadow-none" : [
		Ma,
		s,
		n ? Fa : Na,
		r && !t && !n && ["[box-shadow:0_0_0_var(--pc-size-input-focus-ring,3px)_var(--pc-color-input-focus-ring,var(--pc-color-input-focus-border,var(--pc-palette-input-focus-border,var(--pc-resolved-theme-foreground))))]", "border-[var(--pc-color-input-focus-border,var(--pc-palette-input-focus-border,var(--pc-color-input-focus-ring,var(--pc-resolved-theme-foreground))))]"]
	], o);
}
function us(e, t) {
	return $e(Fi, Li, e && "text-[var(--pc-color-input-error-foreground,var(--pc-internal-cashier-field-error-fallback,var(--pc-resolved-theme-foreground)))]", t);
}
function ds({ open: e, spinOnGroupFocus: t }) {
	return /* @__PURE__ */ $("span", {
		"data-pc-ui": "",
		"data-slot": "choice-field-chevron",
		className: "inline-flex shrink-0",
		children: /* @__PURE__ */ $(cs, { className: is({
			isOpen: e,
			spinOnGroupFocus: t
		}) })
	});
}
// ../ui-foundation/src/lib/formSkeletons.tsx
function fs({ showLabel: e, labelClassName: t, compact: n = !1, widthClassName: r }) {
	return e ? /* @__PURE__ */ $("span", {
		"data-pc-ui": "",
		"aria-hidden": "true",
		className: t,
		"data-slot": "field-skeleton-label",
		children: /* @__PURE__ */ $(ss, {
			as: "span",
			className: $e("block rounded-full", n ? "h-2.5 w-16" : "h-3 w-20", r)
		})
	}) : null;
}
function ps({ compact: e = !1, helper: t, error: n, reserveSpace: r = !0, widthClassName: i }) {
	if (t || n || r) return /* @__PURE__ */ $(ss, {
		as: "span",
		"data-slot": "field-skeleton-message",
		className: $e("block rounded-full", e ? "h-2.5 w-24" : "h-3 w-28", i)
	});
}
// ../ui-foundation/src/lib/useScrollEdgeFade.ts
var ms = 16, hs = .82;
function gs(e, t) {
	return e <= .5 ? 1 : 1 - hs * Math.min(1, e / Math.min(t, ms));
}
function _s(e, t, n, r = 0) {
	Jt(() => {
		let r = e.current, i = t.current, a = n?.current, o = r?.ownerDocument.defaultView;
		if (!r || !i || !o) return;
		let s, c = "", l = () => {
			s = void 0;
			let e = r.clientHeight, t = Math.max(0, r.scrollHeight - e), n = Math.max(0, Math.min(r.scrollTop, t)), o = t - n, l = n, u = 0;
			if (a && e > 0) {
				let t = a.getBoundingClientRect(), n = r.getBoundingClientRect(), o = n.height / r.offsetHeight || 1, s = (t.bottom - n.top) / o;
				u = Math.max(0, Math.min(e, s - r.clientTop));
				let c = i.getBoundingClientRect().top;
				l = Math.max(0, (t.top - c) / o);
			}
			let d = gs(l, l + o), f = gs(o, t), p = t > 0 && e > u && (d < 1 || f < 1), m = p ? `${String(u)} ${String(d)} ${String(f)}` : "";
			m !== c && (c = m, r.toggleAttribute("data-scroll-edge-fade", p), p && (r.style.setProperty("--pc-scroll-edge-inset", `${String(u)}px`), r.style.setProperty("--pc-scroll-edge-leading", String(d)), r.style.setProperty("--pc-scroll-edge-trailing", String(f))));
		}, u = () => {
			s ??= o.requestAnimationFrame(l);
		};
		l(), r.addEventListener("scroll", u, { passive: !0 });
		let d = typeof ResizeObserver == "function" ? new ResizeObserver(u) : void 0;
		return d?.observe(r), d?.observe(i), a && d?.observe(a), d || o.addEventListener("resize", u), () => {
			r.removeEventListener("scroll", u), d?.disconnect(), d || o.removeEventListener("resize", u), s !== void 0 && o.cancelAnimationFrame(s), r.removeAttribute("data-scroll-edge-fade");
			for (let e of [
				"inset",
				"leading",
				"trailing"
			]) r.style.removeProperty(`--pc-scroll-edge-${e}`);
		};
	}, [
		e,
		t,
		n,
		r
	]);
}
// ../../node_modules/@base-ui/utils/useOnFirstRender.mjs
function vs(e) {
	let t = Z.useRef(!0);
	t.current && (t.current = !1, e());
}
// ../../node_modules/@base-ui/react/floating-ui-react/hooks/gridNavigation.mjs
function ys(e, t, n, r, i, a, o, s, c, l = 2) {
	let u = ge(n.current, {
		event: e,
		orientation: r,
		loopFocus: i,
		rtl: a,
		cols: l,
		disabledIndices: o,
		minIndex: s,
		maxIndex: c,
		prevIndex: t > c ? s : t,
		stopEvent: !0
	});
	return _t(n.current, u) ? void 0 : u;
}
// ../../node_modules/@base-ui/react/combobox/root/ComboboxRootContext.mjs
var bs = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (bs.displayName = "ComboboxRootContext");
var xs = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (xs.displayName = "ComboboxFloatingContext");
var Ss = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (Ss.displayName = "ComboboxDerivedItemsContext");
var Cs = /*#__PURE__*/ Z.createContext(!1);
process.env.NODE_ENV !== "production" && (Cs.displayName = "ComboboxHasItemsContext");
var ws = /*#__PURE__*/ Z.createContext("");
process.env.NODE_ENV !== "production" && (ws.displayName = "ComboboxInputValueContext");
function Ts() {
	let e = Z.useContext(bs);
	if (!e) throw Error(process.env.NODE_ENV === "production" ? K(22) : "Base UI: ComboboxRootContext is missing. Combobox parts must be placed within <Combobox.Root>.");
	return e;
}
function Es() {
	let e = Z.useContext(xs);
	if (!e) throw Error(process.env.NODE_ENV === "production" ? K(23) : "Base UI: ComboboxFloatingContext is missing. Combobox parts must be placed within <Combobox.Root>.");
	return e;
}
function Ds() {
	let e = Z.useContext(Ss);
	if (!e) throw Error(process.env.NODE_ENV === "production" ? K(24) : "Base UI: ComboboxItemsContext is missing. Combobox parts must be placed within <Combobox.Root>.");
	return e;
}
function Os() {
	return Z.useContext(ws);
}
function ks() {
	return Z.useContext(Cs);
}
// ../../node_modules/@base-ui/utils/areArraysEqual.mjs
function As(e, t, n = Object.is) {
	let { length: r } = e;
	if (r !== t.length) return !1;
	for (let i = 0; i < r; i += 1) if (!n(e[i], t[i])) return !1;
	return !0;
}
// ../../node_modules/@base-ui/react/internals/itemEquality.mjs
var js = (e, t) => Object.is(e, t);
function Ms(e, t, n) {
	return e == null || t == null ? Object.is(e, t) : n(e, t);
}
function Ns(e, t, n) {
	return Array.isArray(e) && Array.isArray(t) ? !As(e, t, (e, t) => Ms(e, t, n)) : e !== t;
}
function Ps(e, t, n) {
	return e ? e.some((e) => e !== void 0 && Ms(t, e, n)) : !1;
}
function Fs(e, t, n) {
	return e ? e.findIndex((e) => e !== void 0 && Ms(e, t, n)) : -1;
}
function Is(e, t) {
	if (t !== js) return (n) => Ps(e, n, t);
	let n = new Set(e);
	return n.delete(void 0), (t) => n.has(t) && (t !== 0 || e.some((e) => Object.is(t, e)));
}
function Ls(e, t, n, r) {
	let i = r && Array.isArray(t) ? e.findIndex(Is(t, n)) : Fs(e, t, n);
	return i === -1 ? null : i;
}
function Rs(e, t, n, r, i, a) {
	return Ps(r, t, i) ? a != null && e > a && Ps(r, n[a], i) ? a : e : e === a ? Ls(n, r, i, !0) : a;
}
function zs(e, t, n) {
	return e.filter((e) => !Ms(t, e, n));
}
// ../../node_modules/@base-ui/react/internals/serializeValue.mjs
function Bs(e) {
	if (e == null) return "";
	if (typeof e == "string") return e;
	try {
		return JSON.stringify(e);
	} catch {
		return String(e);
	}
}
// ../../node_modules/@base-ui/react/internals/resolveValueLabel.mjs
function Vs(e) {
	return typeof e == "object" && !!e && Array.isArray(e.items);
}
function Hs(e) {
	return Vs(e?.[0]);
}
function Us(e) {
	return Hs(e) ? e.flatMap((e) => e.items) : e;
}
function Ws(e) {
	if (!Array.isArray(e)) return e != null && "null" in e;
	let t = e;
	if (Hs(t)) {
		for (let e of t) for (let t of e.items) if (t && t.value == null && t.label != null) return !0;
		return !1;
	}
	for (let e of t) if (e && e.value == null && e.label != null) return !0;
	return !1;
}
function Gs(e, t) {
	if (t && e != null) return t(e) ?? "";
	if (e && typeof e == "object") {
		if ("label" in e && e.label != null) return String(e.label);
		if ("value" in e) return String(e.value);
	}
	return Bs(e);
}
function Ks(e, t) {
	return t && e != null ? t(e) ?? "" : e && typeof e == "object" && "value" in e && "label" in e ? Bs(e.value) : Bs(e);
}
// ../../node_modules/@base-ui/react/combobox/store.mjs
var qs = {
	id: (e) => e.id,
	labelId: (e) => e.labelId,
	items: (e) => e.items,
	selectedValue: (e) => e.selectedValue,
	hasSelectionChips: (e) => {
		let t = e.selectedValue;
		return Array.isArray(t) && t.length > 0;
	},
	hasSelectedValue: (e) => {
		let { selectedValue: t, selectionMode: n } = e;
		return t == null ? !1 : n === "multiple" && Array.isArray(t) ? t.length > 0 : !0;
	},
	hasNullItemLabel: (e, t) => t ? Ws(e.items) : !1,
	open: (e) => e.open,
	mounted: (e) => e.mounted,
	forceMounted: (e) => e.forceMounted,
	inline: (e) => e.inline,
	activeIndex: (e) => e.activeIndex,
	selectedIndex: (e) => e.selectedIndex,
	isActive: (e, t) => e.activeIndex === t,
	isSelected: (e, t) => {
		let n = e.isItemEqualToValue, r = e.selectedValue;
		return Array.isArray(r) ? r.some((e) => Ms(t, e, n)) : Ms(t, r, n);
	},
	transitionStatus: (e) => e.transitionStatus,
	popupProps: (e) => e.popupProps,
	listProps: (e) => e.listProps,
	inputProps: (e) => e.inputProps,
	triggerProps: (e) => e.triggerProps,
	itemProps: (e) => e.itemProps,
	positionerElement: (e) => e.positionerElement,
	listElement: (e) => e.listElement,
	popupId: (e) => e.popupId,
	triggerElement: (e) => e.triggerElement,
	inputElement: (e) => e.inputElement,
	inputGroupElement: (e) => e.inputGroupElement,
	popupSide: (e) => e.popupSide,
	openMethod: (e) => e.openMethod,
	inputInsidePopup: (e) => e.inputInsidePopup,
	inputOwnsFormValue: (e) => e.inputOwnsFormValue,
	selectionMode: (e) => e.selectionMode,
	name: (e) => e.name,
	form: (e) => e.form,
	disabled: (e) => e.disabled,
	readOnly: (e) => e.readOnly,
	required: (e) => e.required,
	grid: (e) => e.grid,
	virtualized: (e) => e.virtualized,
	itemToStringLabel: (e) => e.itemToStringLabel,
	isItemEqualToValue: (e) => e.isItemEqualToValue,
	modal: (e) => e.modal,
	autoHighlight: (e) => e.autoHighlight
}, Js = "data-valid", Ys = "data-invalid", Xs = {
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
}, Zs = {
	valid: null,
	touched: !1,
	dirty: !1,
	filled: !1,
	focused: !1
}, Qs = {
	disabled: !1,
	...Zs
}, $s = { valid(e) {
	return e === null ? null : e ? { [Js]: "" } : { [Ys]: "" };
} }, ec = {
	invalid: void 0,
	name: void 0,
	validityData: {
		state: Xs,
		errors: [],
		error: "",
		value: "",
		initialValue: null
	},
	setValidityData: k,
	disabled: void 0,
	setTouched: k,
	setDirty: k,
	setFilled: k,
	setFocused: k,
	validationMode: "onSubmit",
	shouldValidateOnChange: () => !1,
	state: Qs,
	registerFieldControl: k,
	validation: {
		getValidationProps: (e, t = b) => t,
		inputRef: { current: null },
		registeredInputs: /* @__PURE__ */ new Map(),
		registerInput: k,
		getInputControl: () => null,
		commit: async () => {},
		change: k
	}
}, tc = /*#__PURE__*/ Z.createContext(ec);
process.env.NODE_ENV !== "production" && (tc.displayName = "FieldRootContext");
function nc(e = !0) {
	let t = Z.useContext(tc);
	if (t.setValidityData === k && !e) throw Error(process.env.NODE_ENV === "production" ? K(28) : "Base UI: FieldRootContext is missing. Field parts must be placed within <Field.Root>.");
	return t;
}
// ../../node_modules/@base-ui/react/internals/field-register-control/useRegisterFieldControl.mjs
function rc(e, t, n, r, i = !0, a) {
	let { registerFieldControl: o } = nc(), s = l(() => Symbol());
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
var ic = /*#__PURE__*/ Z.createContext({
	elementRef: { current: null },
	formRef: { current: { fields: /* @__PURE__ */ new Map() } },
	errors: {},
	clearErrors: k,
	validationMode: "onSubmit",
	submitCountRef: { current: 0 }
});
process.env.NODE_ENV !== "production" && (ic.displayName = "FormContext");
function ac() {
	return Z.useContext(ic);
}
// ../../node_modules/@base-ui/react/internals/labelable-provider/LabelableContext.mjs
var oc = /*#__PURE__*/ Z.createContext({
	controlId: void 0,
	registerControlId: k,
	resetControlId: k,
	labelId: void 0,
	setLabelId: k,
	messageIds: [],
	setMessageIds: k,
	getDescriptionProps: (e) => e
});
process.env.NODE_ENV !== "production" && (oc.displayName = "LabelableContext");
function sc() {
	return Z.useContext(oc);
}
// ../../node_modules/@base-ui/react/internals/labelable-provider/useLabelableId.mjs
function cc(e = {}) {
	let { id: t, enabled: n = !0 } = e, { controlId: r, registerControlId: i, resetControlId: a } = sc(), o = Ot(), s = l(() => Symbol()), c = Z.useRef(!1), u = Z.useRef(!1), d = m(() => {
		c.current && i !== k && (c.current = !1, i(s.current, void 0));
	});
	return _(() => {
		if (!n || i === k) {
			d();
			return;
		}
		let e;
		if (t !== void 0) u.current = !0, e = t;
		else if (u.current) e = o;
		else {
			a();
			return;
		}
		e === void 0 ? d() : (c.current = !0, i(s.current, e));
	}, [
		t,
		n,
		i,
		a,
		o,
		s,
		d
	]), _(() => d, [d]), (n ? r : void 0) ?? t ?? o;
}
// ../../node_modules/@base-ui/react/combobox/root/utils/index.mjs
function lc(e) {
	return e == null ? void 0 : `${e}-popup`;
}
function uc(e, t) {
	return (n, r) => n != null && e.contains(n, r, t);
}
// ../../node_modules/@base-ui/utils/stringifyLocale.mjs
function dc(e) {
	return Array.isArray(e) ? e.map((e) => dc(e)).join(",") : e == null ? "" : String(e);
}
// ../../node_modules/@base-ui/react/internals/filter.mjs
var fc = /* @__PURE__ */ new Map();
function pc(e = {}) {
	let t = {
		usage: "search",
		sensitivity: "base",
		ignorePunctuation: !0,
		...e
	}, n = `${dc(e.locale)}|${JSON.stringify(t)}`, r = fc.get(n);
	if (r) return r;
	let i = new Intl.Collator(e.locale, t), a = {
		contains(e, t, n) {
			if (!t) return !0;
			let r = Gs(e, n);
			for (let e = 0; e <= r.length - t.length; e += 1) if (i.compare(r.slice(e, e + t.length), t) === 0) return !0;
			return !1;
		},
		startsWith(e, t, n) {
			if (!t) return !0;
			let r = Gs(e, n);
			return i.compare(r.slice(0, t.length), t) === 0;
		},
		endsWith(e, t, n) {
			if (!t) return !0;
			let r = Gs(e, n), a = t.length;
			return r.length >= a && i.compare(r.slice(r.length - a), t) === 0;
		}
	};
	return fc.set(n, a), a;
}
// ../../node_modules/@base-ui/react/combobox/root/utils/useFilter.mjs
var mc = pc;
// ../../node_modules/@base-ui/react/utils/scrollable.mjs
function hc(e, t = !1) {
	let { overflowY: n } = V(e);
	return n !== "auto" && n !== "scroll" ? !1 : t ? e.clientHeight > 0 : e.scrollHeight > e.clientHeight;
}
function gc(e, t = !1) {
	let { overflowX: n } = V(e);
	return n !== "auto" && n !== "scroll" ? !1 : t ? e.clientWidth > 0 : e.scrollWidth > e.clientWidth;
}
function _c(e, t, n = !1) {
	return t === "vertical" ? hc(e, n) : gc(e, n);
}
function vc(e, t, n) {
	let r = e;
	for (; u(r) && r !== t && !ye(r);) {
		for (let e of n) if (_c(r, e)) return !0;
		r = te(r);
	}
	return !1;
}
function yc(e, t, n = "vertical", r = !1) {
	let i = u(e) ? e : null;
	for (; u(i) && i !== t && !ye(i);) {
		if (_c(i, n, r)) return i;
		i = te(i);
	}
	return _c(t, n, r) ? t : null;
}
// ../../node_modules/@base-ui/react/combobox/root/utils/constants.mjs
var bc = Symbol("none"), xc = {
	value: bc,
	index: -1
};
// ../../node_modules/@base-ui/react/combobox/items/itemCollection.mjs
function Sc(e, t, n) {
	let r = e.get(t);
	if (r !== void 0 || n === js) return r;
	for (let [r, i] of e) if (Ms(r, t, n)) return i;
}
// ../../node_modules/@base-ui/react/combobox/root/AriaCombobox.mjs
function Cc(e) {
	let { id: t, onOpenChangeComplete: r, defaultSelectedValue: a = null, selectedValue: o, onSelectedValueChange: s, defaultInputValue: c, inputValue: d, open: f, defaultOpen: p = !1, selectionMode: h, onItemHighlighted: v, name: y, form: x, disabled: S = !1, readOnly: C = !1, required: w = !1, inputRef: T, grid: D = !1, items: O, filteredItems: j, filter: M, filterQuery: N, openOnInputClick: P = !0, autoHighlight: ee = !1, keepHighlight: te = !1, highlightItemOnHover: F = !0, loopFocus: I = !0, itemToStringLabel: L, itemToStringValue: R, isItemEqualToValue: z = js, virtualized: ne = !1, inline: B = !1, fillInputOnItemPress: V = !0, modal: H = !1, limit: U = -1, autoComplete: ae = "list", formAutoComplete: G, locale: oe, submitOnItemClick: se = !1 } = e, { clearErrors: le } = ac(), { setDirty: ue, validityData: de, setFilled: fe, name: pe, disabled: me, setTouched: he, setFocused: ge, validationMode: _e, validation: ve } = nc(), ye = xe(), be = cc({ id: t }), Se = mc({ locale: oe }), Ce = Array.isArray(O) ? null : O;
	if (Ce && typeof Ce.label != "function") throw Error(process.env.NODE_ENV === "production" ? K(100) : "Base UI: the `items` prop received an object that is not a collection, so its items cannot be read. Pass an array of items, an array of groups with items, or the result of `createItems()`. See https://base-ui.com/react/components/combobox#createitems");
	let q = Ce ? Ce.data : O, we = Ce?.value, Te = we ? void 0 : q, Ee = Z.useMemo(() => {
		if (!j || !we) return;
		let e = Us(j), t = e.map(we), n;
		return {
			values: t,
			findItem(r, i) {
				if (!n) {
					n = /* @__PURE__ */ new Map();
					for (let r = 0; r < t.length; r += 1) n.has(t[r]) || n.set(t[r], e[r]);
				}
				return Sc(n, r, i);
			}
		};
	}, [j, we]), De = Z.useMemo(() => Ce ? (e) => Ce.label(e, z, (e) => {
		let t = Ee?.findItem(e, z);
		return t == null ? Gs(e, L) : Ce.itemLabel(t);
	}) : L, [
		Ce,
		L,
		Ee,
		z
	]), Oe = Z.useMemo(() => Ce ? Object.assign((e) => Ce.itemLabel(e), { selected: (e) => Gs(e, De) }) : L, [
		Ce,
		De,
		L
	]);
	function Ae(e) {
		return Gs(e, De);
	}
	let [Me, Ne] = Z.useState(!1), [Pe, Fe] = Z.useState(null), Ie = Z.useRef(Pe), Re = Z.useRef([]), ze = Z.useRef([]), Ve = Z.useRef(null), He = Z.useRef(null), Ue = Z.useRef(null), Ge = Z.useRef(null), Ke = Z.useRef(null), qe = Z.useRef(!0), Ye = Z.useRef(!1), Xe = Z.useRef(null), Ze = Z.useRef(null), Qe = Z.useRef(null), $e = Z.useRef(xc), et = Z.useRef(null), tt = Z.useRef([]), nt = Z.useRef(null), rt = me || S, it = pe ?? y, at = h === "multiple", st = h === "single", ct = d !== void 0 || c !== void 0, lt = q !== void 0, ut = j !== void 0, dt;
	dt = ee === "always" ? "always" : ee ? "input-change" : !1;
	let [ft, pt] = vn({
		controlled: o,
		default: at ? a ?? re : a,
		name: "Combobox",
		state: "selectedValue"
	}), ht = Z.useMemo(() => M === null ? () => !0 : M === void 0 ? uc(Se, Oe) : M, [
		M,
		Se,
		Oe
	]), _t = l(() => ct ? c ?? "" : st ? Ae(ft) : "").current, [vt, yt] = vn({
		controlled: d,
		default: _t,
		name: "Combobox",
		state: "inputValue"
	}), [bt, xt] = vn({
		controlled: f,
		default: p,
		name: "Combobox",
		state: "open"
	}), St = Hs(q), Ct = !bt && Pe !== null ? Pe : String(vt).trim(), wt = st ? Ae(ft) : "", Et = st && !Me && Ct !== "" && wt.length === Ct.length && Se.contains(wt, Ct), Dt = Et ? "" : N ?? Ct, Ot = lt && ut && Et && (!Ce || Ce.hasValue(ft, z)), kt = Z.useMemo(() => q ? Us(q) : re, [q]), jt = Z.useMemo(() => {
		if (j && !Ot) return j;
		if (!q) return re;
		if (St) {
			let e = q, t = [], n = 0;
			for (let r of e) {
				if (U > -1 && n >= U) break;
				let e = U > -1 ? U - n : Infinity, i = Dt === "" ? r.items.slice(0, e) : [];
				if (Dt !== "") for (let t of r.items) {
					if (i.length >= e) break;
					ht(t, Dt, Oe) && i.push(t);
				}
				if (i.length > 0) {
					let e = {
						...r,
						items: i
					};
					t.push(e), n += i.length;
				}
			}
			return t;
		}
		if (Dt === "") return U > -1 ? kt.slice(0, U) : kt;
		let e = [];
		for (let t of kt) {
			if (U > -1 && e.length >= U) break;
			ht(t, Dt, Oe) && e.push(t);
		}
		return e;
	}, [
		j,
		Ot,
		q,
		St,
		Dt,
		U,
		ht,
		Oe,
		kt
	]), Mt = Z.useMemo(() => {
		if (Ee && jt === j) return Ee.values;
		let e = Us(jt);
		return we ? e.map((e) => we(e)) : e;
	}, [
		jt,
		j,
		Ee,
		we
	]), X = l(() => {
		let e = null;
		return B && bt && lt && h !== "none" && (e = Ls(Mt, ft, z, at)), new mt({
			id: be,
			labelId: void 0,
			selectedValue: ft,
			open: bt,
			items: Te,
			selectionMode: h,
			name: it,
			form: x,
			disabled: rt,
			readOnly: C,
			required: w,
			grid: D,
			virtualized: ne,
			openOnInputClick: P,
			itemToStringLabel: De,
			isItemEqualToValue: z,
			modal: H,
			autoHighlight: dt,
			submitOnItemClick: se,
			hasInputValue: ct,
			mounted: !1,
			forceMounted: !1,
			transitionStatus: "idle",
			inline: B,
			activeIndex: null,
			selectedIndex: e,
			popupProps: {},
			listProps: {},
			inputProps: {},
			triggerProps: {},
			itemProps: b,
			positionerElement: null,
			listElement: null,
			popupId: void 0,
			triggerElement: null,
			inputElement: null,
			inputGroupElement: null,
			popupSide: null,
			openMethod: null,
			inputInsidePopup: !0,
			inputOwnsFormValue: h === "none"
		}, {
			onOpenChangeComplete: k,
			setOpen: k,
			setInputValue: k,
			setSelectedValue: k,
			setIndices: k,
			handleSelection: k,
			forceMount: k,
			requestSubmit: k,
			listRef: Re,
			labelsRef: ze,
			popupRef: Ve,
			emptyRef: Ke,
			inputRef: He,
			startDismissRef: Ue,
			endDismissRef: Ge,
			keyboardActiveRef: qe,
			chipsContainerRef: Xe,
			clearRef: Ze,
			valuesRef: tt,
			pointerDownItemRef: nt,
			selectionEventRef: Qe
		}, qs);
	}).current, Nt = h === "none" ? vt : ft, Pt = Z.useMemo(() => h === "none" ? Nt : Array.isArray(ft) ? ft.map((e) => Ks(e, R)) : Ks(ft, R), [
		Nt,
		R,
		h,
		ft
	]), Ft = m(v), Lt = m(r), Rt = X.useState("activeIndex"), zt = X.useState("selectedIndex"), Bt = X.useState("positionerElement"), Vt = X.useState("listElement"), Ht = X.useState("triggerElement"), Ut = X.useState("inputElement"), Wt = X.useState("inputGroupElement"), Q = X.useState("inline"), Gt = X.useState("inputInsidePopup"), Kt = X.useState("inputOwnsFormValue"), qt = st && !Gt && vt === wt, Jt = g(Ht), { mounted: Yt, setMounted: Xt, transitionStatus: Zt } = gt(bt), { openMethod: Qt, triggerProps: $t } = Wr(bt), tn = m(() => Pt);
	rc(Gt ? Jt : He, be, Nt, tn, !rt, y);
	let nn = m(() => {
		q ? ze.current = Mt.map(Ae) : X.set("forceMounted", !0);
	}), rn = m((e, t, n) => {
		if (t === -1) {
			if ($e.current === xc) return;
			$e.current = xc;
		} else $e.current = {
			value: e,
			index: t
		};
		Ft(e, W(n, void 0, { index: t }));
	}), an = m((e) => {
		let t = {};
		e.activeIndex !== void 0 && (t.activeIndex = e.activeIndex), e.selectedIndex !== void 0 && (t.selectedIndex = e.selectedIndex), X.update(t);
		let n = e.activeIndex;
		if (n === void 0) return;
		let r = e.type || "none";
		n === null ? rn(void 0, -1, r) : rn(tt.current[n], n, r);
	}), on = m((t, n) => {
		if (e.onInputValueChange?.(t, n), !n.isCanceled) {
			if (Ye.current = n.reason === ot, n.reason === "input-change") {
				bt && Pe !== null && Fe(null);
				let e = n.event, r = e.inputType;
				if (e.type === "compositionend" || r != null && r !== "" && r !== "insertReplacementText") {
					let e = t.trim() !== "";
					e && Ne(!0), et.current = { hasQuery: e };
					let n = X.state.listElement;
					if (!X.state.virtualized && n) {
						let e = Ve.current;
						for (let t of A(n.firstElementChild ?? n)) {
							if (!u(t) || (e ? !Y(e, t) : t.getAttribute("role") === "dialog")) break;
							if (hc(t)) {
								t.scrollTop = 0;
								break;
							}
						}
					}
					e && dt && X.state.activeIndex == null && (bt || Q) && X.set("activeIndex", 0);
				}
			} else n.reason === "input-clear" && t === "" && X.state.inputInsidePopup && (et.current = {
				hasQuery: !1,
				selection: !0
			});
			yt(t);
		}
	}), sn = m((e) => {
		let t = !e && Gt && !Q && vt !== "" && (String(vt).trim() === Pe || vt === wt);
		!e && (t || vt === "" || qt) && Ne(!1), Fe(null), t && on("", J(ot));
	}), cn = m((t, n) => {
		if (bt !== t && (n.reason === "escape-key" && lt && Mt.length === 0 && !Ke.current && n.allowPropagation(), e.onOpenChange?.(t, n), !n.isCanceled && (t && Pe !== null && sn(n.reason === Le), !t && Me && (st ? (Q || Fe(Ct), Ct === "" && Ne(!1)) : at && (Q || Fe(Ct), Gt && an({ activeIndex: null }), (!Gt || Q) && on("", J(ot, n.event, void 0, { isItemPress: n.reason === Be })))), xt(t), !t && Gt && (n.reason === "focus-out" || n.reason === "outside-press") && (he(!0), ge(!1), _e === "onBlur")))) {
			let e = h === "none" ? vt : ft;
			ve.commit(e);
		}
	}), ln = m((e, t) => {
		s?.(e, t), t.isCanceled || (pt(e), (h === "none" && Ve.current && V || st && !X.state.inputInsidePopup) && on(Ae(e), J(t.reason, t.event)));
	}), un = m((e, t) => {
		let n = ce(e), r = Qe.current ?? e;
		Qe.current = null;
		let i = J(Be, r), a = n?.closest("a")?.getAttribute("href");
		if (a) a.startsWith("#") && cn(!1, i);
		else if (at) {
			let e = Array.isArray(ft) ? ft : [], n = Ps(e, t, z), r = n ? zs(e, t, z) : [...e, t];
			if (ln(r, i), i.isCanceled || !(He.current && He.current.value.trim() !== "")) return;
			if (X.state.inputInsidePopup) {
				on("", J(ot, i.event, void 0, { isItemPress: !0 }));
				let e = et.current;
				e && !n && (e.toggledValue = t);
			} else cn(!1, i);
		} else {
			if (ln(t, i), i.isCanceled) return;
			cn(!1, i);
		}
	}), dn = m(() => {
		let e = ve.inputRef.current?.form ?? X.state.inputElement?.form;
		e && typeof e.requestSubmit == "function" && e.requestSubmit();
	}), fn = m(() => {
		if (Xt(!1), Lt?.(!1), Ne(!1), Fe(null), an(h === "none" ? {
			activeIndex: null,
			selectedIndex: null
		} : { activeIndex: null }), at && He.current && He.current.value !== "" && !Ye.current && on("", J(ot)), st) {
			if (X.state.inputInsidePopup) He.current && He.current.value !== "" && on("", J(ot));
			else {
				let e = Ae(ft);
				He.current && He.current.value !== e && on(e, J(e === "" ? ot : Je));
			}
		}
	}), pn = Z.useMemo(() => Q && Bt ? { current: Bt.closest("[role=\"dialog\"]") } : Ve, [Q, Bt]);
	At({
		enabled: !e.actionsRef,
		open: bt,
		ref: pn,
		onComplete() {
			bt || fn();
		}
	}), Z.useImperativeHandle(e.actionsRef, () => ({ unmount: fn }), [fn]), _(function() {
		let e = Ie.current !== null && Pe === null;
		if (Ie.current = Pe, bt && (!e || !lt) || (bt || (nt.current = null), h === "none")) return;
		let t = lt ? Mt : tt.current;
		an({ selectedIndex: Ls(t, ft, z, at) });
	}, [
		bt,
		Pe,
		ft,
		h,
		at,
		lt,
		Mt,
		z,
		an
	]), _(() => {
		q && (tt.current = Mt, Re.current.length = Mt.length);
	}, [q, Mt]), _(() => {
		let e = et.current;
		if (e) {
			let t = bt || Q || X.state.positionerElement?.hidden === !1;
			if (e.hasQuery) dt && t && X.set("activeIndex", 0), et.current = null;
			else if (String(vt).trim() === "" && (et.current = null, t)) {
				let t = e.selection;
				dt === "always" && !t && X.state.selectionMode === "none" && X.set("activeIndex", 0), queueMicrotask(() => {
					if (!X.state.open && !X.state.inline || He.current && He.current.value.trim() !== "") return;
					let n = X.state.selectedValue, r = X.state.selectionMode === "multiple";
					if (r && Array.isArray(n) ? n.length > 0 : X.state.selectionMode !== "none" && n != null) {
						let t = lt || ut ? Mt : tt.current, i = Fs(t, e.toggledValue, X.state.isItemEqualToValue);
						X.set("activeIndex", i === -1 ? Ls(t, n, X.state.isItemEqualToValue, r) : i);
					} else t ? X.set("activeIndex", null) : dt === "always" && X.set("activeIndex", 0);
				});
			}
		}
		if (!bt && !Q) return;
		let t = lt || ut ? Mt : tt.current, n = X.state.activeIndex;
		if (n == null) {
			if (dt === "always" && t.length > 0) {
				X.set("activeIndex", 0);
				return;
			}
			rn(void 0, -1, Je);
			return;
		}
		if (n >= t.length) {
			rn(void 0, -1, Je), X.set("activeIndex", null);
			return;
		}
		let r = t[n], i = $e.current.value, a = i !== bc && Ms(r, i, X.state.isItemEqualToValue);
		$e.current.index === n && a || rn(r, n, Je);
	}, [
		Rt,
		dt,
		rn,
		ut,
		lt,
		Mt,
		Q,
		bt,
		X,
		vt
	]), _(() => {
		fe(h === "none" ? String(vt) !== "" : at ? Array.isArray(ft) && ft.length > 0 : ft != null);
	}, [
		fe,
		h,
		vt,
		ft,
		at
	]), Z.useEffect(() => {
		lt && dt && Mt.length === 0 && an({ activeIndex: null });
	}, [
		lt,
		dt,
		Mt.length,
		an
	]);
	function mn() {
		bt && Ct !== "" && Ct !== String(_t) && !qt && Ne(!0);
	}
	function hn() {
		bt && Pe !== null && sn(!1);
	}
	let gn = !1;
	function _n() {
		!gn && vt !== wt && (gn = !0, on(wt, J(Je)));
	}
	function yn() {
		h !== "none" && (le(it), ue(Ns(ft, de.initialValue, z)), ve.change(ft), st && !ct && !Gt && _n());
	}
	function bn() {
		st && !ct && !Gt && !Me && _n();
	}
	function xn() {
		h === "none" && (le(it), ue(vt !== de.initialValue), ve.change(vt));
	}
	Hr(Ct, mn), Hr(bt, hn), Hr(ft, yn), Hr(wt, bn), Hr(q, bn), Hr(vt, xn);
	let Sn = er({
		open: Q ? !0 : bt,
		onOpenChange: cn,
		elements: {
			reference: Gt ? Ht : Ut,
			floating: Bt
		}
	}), Cn = D ? "grid" : "listbox", wn = bt || Q, Tn = wn ? "true" : "false", En = Z.useMemo(() => {
		let e = Ut?.tagName === "INPUT", t = Ut == null || e, n = t || wn, r = t ? {
			autoComplete: "off",
			spellCheck: "false",
			autoCorrect: "off",
			autoCapitalize: "none"
		} : {};
		return n && (r.role = "combobox", r["aria-expanded"] = Tn, r["aria-haspopup"] = Cn, r["aria-controls"] = wn ? Vt?.id : void 0, r["aria-autocomplete"] = C ? "none" : ae), {
			reference: r,
			floating: { role: "presentation" }
		};
	}, [
		Ut,
		wn,
		Tn,
		Cn,
		Vt?.id,
		ae,
		C
	]), Dn = $n(Sn, {
		enabled: !rt && P,
		event: "mousedown-only",
		toggle: !1,
		touchOpenDelay: Gt ? 0 : 100,
		reason: Tt
	}), On = je(Sn, {
		enabled: !rt && !Q,
		outsidePressEvent: {
			mouse: "sloppy",
			touch: "intentional"
		},
		bubbles: Q ? !0 : void 0,
		outsidePress(e) {
			let t = ce(e);
			return !Y(Ht, t) && !Y(Ze.current, t) && !Y(Xe.current, t) && !Y(Wt, t);
		}
	}), kn = cr(Sn, {
		enabled: !rt,
		id: be,
		listRef: Re,
		activeIndex: Rt,
		selectedIndex: zt,
		virtual: !0,
		loopFocus: I,
		allowEscape: I && !dt,
		focusItemOnOpen: Me || h === "none" && !dt ? !1 : "auto",
		focusItemOnHover: F,
		resetOnPointerLeave: !te,
		orientation: D ? "horizontal" : void 0,
		rtl: ye === "rtl",
		disabledIndices: re,
		grid: D ? ys : void 0,
		onNavigate(e, t) {
			(t || bt) && Zt !== "ending" && an(t ? {
				activeIndex: e,
				type: qe.current ? We : ke
			} : { activeIndex: e });
		}
	}), An = Z.useMemo(() => E(kn.reference, { onKeyDown(e) {
		D && X.state.activeIndex == null && (e.key === "ArrowLeft" || e.key === "ArrowRight") && e.preventBaseUIHandler();
	} }, On.reference, Dn.reference, En.reference), [
		kn.reference,
		On.reference,
		Dn.reference,
		En.reference,
		D,
		X
	]), jn = Z.useMemo(() => E(n, On.floating), [On.floating]), Mn = Z.useMemo(() => E(kn.floating, En.floating), [kn.floating, En.floating]), Nn = Z.useMemo(() => {
		let e = kn.item;
		return e ? {
			...e,
			onFocus: void 0
		} : b;
	}, [kn.item]);
	X.useContextCallback("setOpen", cn), X.useContextCallback("setInputValue", on), X.useContextCallback("setSelectedValue", ln), X.useContextCallback("setIndices", an), X.useContextCallback("handleSelection", un), X.useContextCallback("forceMount", nn), X.useContextCallback("requestSubmit", dn), X.useContextCallback("onOpenChangeComplete", r), vs(() => {
		X.update({
			inline: B,
			popupProps: jn,
			listProps: Mn,
			inputProps: An,
			triggerProps: $t,
			itemProps: Nn
		});
	});
	let Pn = {
		id: be,
		selectedValue: ft,
		open: bt,
		mounted: Yt,
		transitionStatus: Zt,
		items: Te,
		inline: B,
		popupProps: jn,
		listProps: Mn,
		inputProps: An,
		triggerProps: $t,
		itemProps: Nn,
		openMethod: Qt,
		selectionMode: h,
		name: it,
		form: x,
		disabled: rt,
		readOnly: C,
		required: w,
		grid: D,
		virtualized: ne,
		openOnInputClick: P,
		itemToStringLabel: De,
		modal: H,
		autoHighlight: dt,
		isItemEqualToValue: z,
		submitOnItemClick: se,
		hasInputValue: ct
	};
	_(() => {
		X.update({
			...Pn,
			inputOwnsFormValue: h === "none" && (B || !X.state.inputInsidePopup)
		});
	}, [X, ...Object.values(Pn)]);
	let Fn = It(T, ve.inputRef), In = Z.useMemo(() => ({
		query: Ct,
		hasItems: lt,
		filteredItems: jt,
		flatFilteredValues: Mt
	}), [
		Ct,
		lt,
		jt,
		Mt
	]), Ln = Z.useMemo(() => Array.isArray(Nt) ? "" : Ks(Nt, R), [Nt, R]), Rn = at && Array.isArray(ft) && ft.length > 0, zn = at || h === "none" && Kt ? void 0 : it, Bn = Z.useMemo(() => !at || !Array.isArray(ft) || !it ? null : ft.map((e) => {
		let t = Ks(e, R);
		return /*#__PURE__*/ $("input", {
			type: "hidden",
			form: x,
			name: it,
			value: t,
			disabled: rt
		}, t);
	}), [
		at,
		ft,
		x,
		it,
		R,
		rt
	]), Vn = /*#__PURE__*/ en(Z.Fragment, { children: [
		e.children,
		/*#__PURE__*/ $("input", {
			...ve.getValidationProps(rt, {
				onFocus() {
					Gt ? Ht?.focus() : (He.current || Ht)?.focus();
				},
				onChange(e) {
					if (e.nativeEvent.defaultPrevented || rt || C) return;
					let t = e.currentTarget.value, n = t.toLowerCase(), r = J(Je, e.nativeEvent), i = () => tt.current.findIndex((e) => Ks(e, R).toLowerCase() === n || Ae(e).toLowerCase() === n);
					function a() {
						if (at) return;
						if (h === "none") {
							on(t, r);
							return;
						}
						let e = i();
						e === -1 && (e = tt.current.findIndex((e, t) => {
							let r = ze.current[t];
							return r != null && r.toLowerCase() === n;
						}));
						let a = e === -1 ? void 0 : tt.current[e];
						a != null && ln?.(a, r);
					}
					st && (nn(), q && i() === -1 && X.set("forceMounted", !0)), queueMicrotask(a);
				}
			}),
			id: be && zn == null ? `${be}-hidden-input` : void 0,
			form: x,
			name: zn,
			autoComplete: G,
			disabled: rt,
			required: w && !Rn,
			readOnly: C,
			value: Ln,
			ref: Fn,
			style: zn ? i : ie,
			tabIndex: -1,
			"aria-hidden": !0,
			suppressHydrationWarning: !0
		}),
		Bn
	] });
	return /*#__PURE__*/ $(bs.Provider, {
		value: X,
		children: /*#__PURE__*/ $(xs.Provider, {
			value: Sn,
			children: /*#__PURE__*/ $(Cs.Provider, {
				value: lt,
				children: /*#__PURE__*/ $(Ss.Provider, {
					value: In,
					children: /*#__PURE__*/ $(ws.Provider, {
						value: vt,
						children: Vn
					})
				})
			})
		})
	});
}
// ../../node_modules/@base-ui/react/combobox/root/ComboboxRoot.mjs
function wc(e) {
	let { multiple: t = !1, defaultValue: n, value: r, onValueChange: i, autoComplete: a, ...o } = e;
	return /*#__PURE__*/ $(Cc, {
		...o,
		selectionMode: t ? "multiple" : "single",
		selectedValue: r,
		defaultSelectedValue: n,
		onSelectedValueChange: i,
		formAutoComplete: a
	});
}
// ../../node_modules/@base-ui/react/utils/resolveAriaLabelledBy.mjs
function Tc(e, t) {
	return e ?? t;
}
var Ec = "data-popup-side", Dc = "data-list-empty", Oc = {
	...Re,
	...$s,
	popupSide: (e) => e ? { [Ec]: e } : null,
	listEmpty: (e) => e ? { [Dc]: "" } : null
}, kc = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (kc.displayName = "ComboboxChipsContext");
function Ac() {
	return Z.useContext(kc);
}
// ../../node_modules/@base-ui/react/combobox/positioner/ComboboxPositionerContext.mjs
var jc = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (jc.displayName = "ComboboxPositionerContext");
function Mc(e) {
	let t = Z.useContext(jc);
	if (t === void 0 && !e) throw Error(process.env.NODE_ENV === "production" ? K(21) : "Base UI: <Combobox.Popup> and <Combobox.Arrow> must be used within the <Combobox.Positioner> component");
	return t;
}
// ../../node_modules/@base-ui/react/combobox/utils/ComboboxInternalDismissButton.mjs
var Nc = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let n = Ts(), { buttonRef: r, getButtonProps: a } = at({ native: !1 }), o = It(t, r);
	function s(e) {
		n.context.setOpen(!1, J(St, e.nativeEvent, e.currentTarget));
	}
	let c = a({ onClick: s });
	return /*#__PURE__*/ $("span", {
		ref: o,
		...c,
		"aria-label": "Dismiss",
		tabIndex: void 0,
		style: i
	});
});
process.env.NODE_ENV !== "production" && (Nc.displayName = "ComboboxInternalDismissButton");
// ../../node_modules/@base-ui/react/combobox/utils/parts.mjs
function Pc(e) {
	let t = e.useState("mounted"), n = e.useState("popupSide"), r = e.useState("positionerElement");
	return t && r ? n : null;
}
function Fc() {
	return Ds().filteredItems.length === 0;
}
function Ic(e) {
	return e === "rtl" ? ["ArrowRight", "ArrowLeft"] : ["ArrowLeft", "ArrowRight"];
}
function Lc(e, t) {
	let n = e >= t - 1 ? t - 2 : e;
	return n >= 0 ? n : void 0;
}
function Rc(e, t, n) {
	let r = e.context.listRef.current[t];
	r && (e.context.selectionEventRef.current = n, r.click(), e.context.selectionEventRef.current = null);
}
// ../../node_modules/@base-ui/react/combobox/input/ComboboxInput.mjs
var zc = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: r, disabled: i = !1, id: a, style: o, ...s } = e, { state: c, disabled: l, setTouched: u, setFocused: d, validationMode: f, validation: p } = nc(), { labelId: h } = sc(), g = Ac(), _ = !!Mc(!0), y = Ts(), b = Os(), x = xe(), S = y.useState("required"), C = y.useState("disabled"), w = y.useState("readOnly"), T = y.useState("name"), E = y.useState("form"), D = y.useState("selectionMode"), O = y.useState("autoHighlight"), k = y.useState("inputProps"), A = y.useState("triggerProps"), j = y.useState("open"), M = y.useState("mounted"), N = y.useState("selectedValue"), P = y.useState("id"), ee = y.useState("inline"), te = y.useState("modal"), I = !!O, L = Pc(y), R = l || C || i, z = Fc(), ne = _ || ee, re = !ne || te, B = Ot(a ?? (ne ? void 0 : P)), V = _ ? Zs : c, [H, U] = Z.useState(null), W = Z.useRef(!1), ie = Z.useRef(null), ae = Z.useRef(!1), G = D === "none" && !_, oe = m((e) => {
		let t = _ || y.state.inline;
		t && !y.state.hasInputValue && y.context.setInputValue("", J(Je)), y.update({
			inputElement: e,
			inputInsidePopup: t,
			inputOwnsFormValue: G
		});
	}), se = _ ? s : p.getValidationProps(R, s);
	function ce() {
		y.context.setIndices({
			activeIndex: null,
			selectedIndex: null,
			type: y.context.keyboardActiveRef.current ? We : ke
		});
	}
	function le() {
		y.context.keyboardActiveRef.current = !1;
	}
	let ue = {
		...V,
		open: j,
		disabled: R,
		readOnly: w,
		popupSide: L,
		listEmpty: z
	};
	function de(e) {
		if (!g) return;
		let t, { highlightedChipIndex: n } = g, r = g.chipsRef.current.length, [i, a] = Ic(x);
		return n === void 0 ? (e.key === i && (e.currentTarget.selectionStart ?? 0) === 0 && N.length > 0 && (e.preventDefault(), t = r > 0 ? r - 1 : void 0), t) : (e.key === i ? (e.preventDefault(), t = n > 0 ? n - 1 : void 0) : e.key === a ? (e.preventDefault(), t = n < r - 1 ? n + 1 : void 0) : (e.key === "Backspace" || e.key === "Delete") && (e.preventDefault(), t = Lc(n, N.length), ce()), t);
	}
	let fe = F("input", e, {
		state: ue,
		ref: [
			t,
			y.context.inputRef,
			oe
		],
		props: [
			k,
			A,
			{
				value: H ?? b,
				"aria-readonly": w || void 0,
				"aria-required": S || void 0,
				"aria-labelledby": h,
				disabled: R,
				readOnly: w,
				required: D === "none" ? S : void 0,
				form: E,
				...G && T && { name: T },
				id: B,
				onFocus() {
					if (d(!0), !ee || !ae.current) return;
					ae.current = !1;
					let e = ie.current;
					e != null && Object.hasOwn(y.context.valuesRef.current, e) && y.context.setIndices({ activeIndex: e });
				},
				onBlur() {
					u(!0), d(!1);
					let e = y.state.activeIndex;
					if (ee && e !== null && O !== "always" && (ie.current = e, ae.current = !0, y.context.setIndices({ activeIndex: null })), f === "onBlur") {
						let e = D === "none" ? b : N;
						p.commit(e);
					}
				},
				onCompositionStart(e) {
					et || (W.current = !0, U(e.currentTarget.value));
				},
				onCompositionEnd(e) {
					W.current = !1;
					let t = e.currentTarget.value;
					U(null), y.context.setInputValue(t, J(Le, e.nativeEvent));
				},
				onChange(e) {
					let t = e.nativeEvent, n = t.inputType, r = !n || n === "insertReplacementText", i = W.current || !r;
					function a(e) {
						!w && !R && e && i && (y.context.setOpen(!0, J(Le, t)), I || ce());
					}
					if (W.current) {
						let n = e.currentTarget.value;
						U(n), n === "" && !y.state.openOnInputClick && !y.state.inputInsidePopup && y.context.setOpen(!1, J(ot, t));
						let r = n.trim(), i = I && r !== "";
						a(r), j && y.state.activeIndex !== null && !i && ce();
						return;
					}
					let o = J(Le, t);
					if (y.context.setInputValue(e.currentTarget.value, o), o.isCanceled) return;
					let s = e.currentTarget.value === "", c = J(ot, t);
					s && !y.state.inputInsidePopup && (D === "single" && y.context.setSelectedValue(null, c), y.state.openOnInputClick || y.context.setOpen(!1, c)), a(e.currentTarget.value.trim()), j && y.state.activeIndex !== null && !I && ce();
				},
				onKeyDown(e) {
					if (e.ctrlKey || e.shiftKey || e.altKey || e.metaKey) return;
					if (y.context.keyboardActiveRef.current = !0, R || w) {
						w && e.key === "Enter" && j && y.state.activeIndex !== null && v(e);
						return;
					}
					let t = e.currentTarget, n = t.scrollWidth - t.clientWidth, r = x === "rtl";
					if (e.key === "Home") {
						v(e);
						let n = it && r ? t.value.length : 0;
						t.setSelectionRange(n, n), t.scrollLeft = 0;
						return;
					}
					if (e.key === "End") {
						v(e);
						let i = it && r ? 0 : t.value.length;
						t.setSelectionRange(i, i), t.scrollLeft = r ? -n : n;
						return;
					}
					if (!M && e.key === "Escape") {
						let t = D === "multiple" && Array.isArray(N) ? N.length === 0 : N === null, n = J(Xe, e.nativeEvent), r = D === "multiple" ? [] : null;
						y.context.setInputValue("", n), y.context.setSelectedValue(r, n), t || y.state.inline || n.isPropagationAllowed || e.stopPropagation();
						return;
					}
					if (g && e.key === "Backspace" && t.value === "" && g.highlightedChipIndex === void 0 && Array.isArray(N) && N.length > 0) {
						let t = g.chipsRef.current.length, n = t > 0 ? t - 1 : N.length - 1, r = N.filter((e, t) => t !== n);
						ce(), y.context.setSelectedValue(r, J(Je, e.nativeEvent));
						return;
					}
					let i = g?.highlightedChipIndex !== void 0, a = de(e);
					if (g?.setHighlightedChipIndex(a), a === void 0 ? i && y.context.inputRef.current?.focus() : g?.chipsRef.current[a]?.focus(), e.which !== 229 && e.key === "Enter" && j) {
						let t = y.state.activeIndex, n = e.nativeEvent;
						if (t === null) {
							if (ee) return;
							y.context.setOpen(!1, J(Je, n));
							return;
						}
						v(e), Rc(y, t, n);
					}
				},
				onPointerMove: le,
				onPointerDown: le
			},
			se
		],
		stateAttributesMapping: Oc
	}), pe = _ ? /*#__PURE__*/ $(tc.Provider, {
		value: ec,
		children: fe
	}) : fe;
	return /*#__PURE__*/ en(Z.Fragment, { children: [j && re && /*#__PURE__*/ $(Nc, { ref: y.context.startDismissRef }), pe] });
});
process.env.NODE_ENV !== "production" && (zc.displayName = "ComboboxInput");
// ../../node_modules/@base-ui/react/combobox/utils/handleInputPress.mjs
function Bc(e, t, n, r) {
	if (e.baseUIHandlerPrevented) return;
	let i = ce(e.nativeEvent), a = Lt(i) ? i : null;
	(a === e.currentTarget || !r?.(a) && !st(a)) && (e.preventDefault(), n || (t.context.inputRef.current?.focus(), t.state.openOnInputClick && t.context.setOpen(!0, J(Tt, e.nativeEvent))));
}
// ../../node_modules/@base-ui/react/combobox/trigger/ComboboxTrigger.mjs
var Vc = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: i, nativeButton: a = !0, disabled: o = !1, id: s, style: c, ...l } = e, { state: u, disabled: d, setTouched: f, setFocused: p, validationMode: h, validation: g } = nc(), { labelId: _ } = sc(), y = Ts(), b = y.useState("selectionMode"), x = y.useState("disabled"), S = y.useState("readOnly"), C = y.useState("required"), w = y.useState("positionerElement"), T = y.useState("listElement"), E = y.useState("popupId"), D = y.useState("triggerProps"), O = y.useState("inputInsidePopup"), k = y.useState("id"), A = y.useState("labelId"), j = y.useState("open"), M = y.useState("selectedValue"), N = y.useState("activeIndex"), P = y.useState("selectedIndex"), ee = y.useState("hasSelectedValue"), te = Es(), I = Os(), L = Se(), R = d || x || o, z = Fc(), ne = Pc(y);
	cc({ id: O ? s : void 0 });
	let re = O ? s ?? k : s, B = Tc(_, A), V;
	j && O ? V = E ?? lc(k) : j && (V = T?.id);
	let H = Z.useRef("");
	function U(e) {
		H.current = e.pointerType;
	}
	let { reference: W } = lr(te, {
		enabled: !j && !S && !x && b === "single",
		listRef: y.context.labelsRef,
		activeIndex: N,
		selectedIndex: P,
		onMatch(e) {
			let t = y.context.valuesRef.current[e];
			t !== void 0 && y.context.setSelectedValue(t, J(Je));
		}
	}), { reference: ie } = $n(te, {
		enabled: !x,
		event: "mousedown"
	}), { buttonRef: ae, getButtonProps: G } = at({
		native: a,
		disabled: R
	}), oe = {
		...u,
		readOnly: S,
		open: j,
		disabled: R,
		popupSide: ne,
		listEmpty: z,
		placeholder: b !== "none" && !ee
	}, se = m((e) => {
		y.set("triggerElement", e);
	});
	return F("button", e, {
		ref: [
			t,
			ae,
			se
		],
		state: oe,
		props: [
			D,
			ie,
			W,
			{
				id: re,
				tabIndex: O ? 0 : -1,
				role: O ? "combobox" : void 0,
				"aria-expanded": j,
				"aria-haspopup": O ? "dialog" : "listbox",
				"aria-controls": V,
				"aria-required": O && C || void 0,
				"aria-readonly": O && S || void 0,
				"aria-labelledby": B,
				onPointerDown: U,
				onPointerEnter: U,
				onFocus() {
					p(!0), R || L.start(0, y.context.forceMount);
				},
				onBlur(e) {
					if (!Y(w, e.relatedTarget) && (f(!0), p(!1), h === "onBlur")) {
						let e = b === "none" ? I : M;
						g.commit(e);
					}
				},
				onMouseDown(e) {
					if (R || (O || te.set("domReferenceElement", e.currentTarget), y.context.forceMount(), H.current !== "touch" && (y.context.inputRef.current?.focus(), O || e.preventDefault()), j)) return;
					let t = tt(e.currentTarget);
					function n(e) {
						let t = y.state.triggerElement;
						if (!t) return;
						let n = ce(e), i = y.state.positionerElement, a = y.state.listElement;
						Y(t, n) || Y(i, n) || Y(a, n) || Kr(e, t) || y.context.setOpen(!1, J(r, e));
					}
					O && t.addEventListener("mouseup", n, { once: !0 });
				},
				onKeyDown(e) {
					(e.key === "ArrowDown" || e.key === "ArrowUp") && (v(e), y.context.setOpen(!0, J(ft, e.nativeEvent)), y.context.inputRef.current?.focus());
				}
			},
			g.getValidationProps(R, l),
			G
		],
		stateAttributesMapping: Oc
	});
});
process.env.NODE_ENV !== "production" && (Vc.displayName = "ComboboxTrigger");
// ../../node_modules/@base-ui/react/combobox/collection/GroupCollectionContext.mjs
var Hc = /*#__PURE__*/ Z.createContext(null);
process.env.NODE_ENV !== "production" && (Hc.displayName = "GroupCollectionContext");
function Uc() {
	return Z.useContext(Hc);
}
// ../../node_modules/@base-ui/react/combobox/collection/ComboboxCollection.mjs
function Wc(e) {
	let { children: t } = e, { filteredItems: n } = Ds(), r = Uc(), i = r ? r.items : n;
	return /*#__PURE__*/ $(Z.Fragment, { children: i.map(t) });
}
// ../../node_modules/@base-ui/react/combobox/list/ComboboxList.mjs
var Gc = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	var n;
	let { render: r, className: i, style: a, children: o, ...s } = e, c = Ts(), l = Es(), u = !!Mc(!0), { filteredItems: d, hasItems: f } = Ds(), p = c.useState("selectionMode"), h = c.useState("grid"), g = c.useState("readOnly"), _ = c.useState("listProps"), y = c.useState("virtualized"), b = c.useState("forceMounted"), x = p === "multiple", S = d.length === 0, C = m((e) => {
		c.set("positionerElement", e);
	}), w = m((e) => {
		c.set("listElement", e);
	}), T = Z.useMemo(() => typeof o == "function" ? n ||= /*#__PURE__*/ $(Wc, { children: o }) : o, [o]), E = { empty: S }, D = l.useState("floatingId"), O = F("div", e, {
		state: E,
		ref: [
			t,
			w,
			u ? null : C
		],
		props: [
			_,
			{
				children: T,
				tabIndex: -1,
				id: D,
				role: h ? "grid" : "listbox",
				"aria-multiselectable": x ? "true" : void 0,
				"aria-readonly": !h && g ? !0 : void 0,
				onKeyDown(e) {
					if (!(c.state.disabled || c.state.readOnly) && e.key === "Enter") {
						let t = c.state.activeIndex;
						if (t == null) return;
						v(e), Rc(c, t, e.nativeEvent);
					}
				},
				onKeyDownCapture() {
					c.context.keyboardActiveRef.current = !0;
				},
				onPointerMoveCapture() {
					c.context.keyboardActiveRef.current = !1;
				}
			},
			s
		]
	});
	if (y) return O;
	let k = f && !b ? void 0 : c.context.labelsRef;
	return /*#__PURE__*/ $(Sn, {
		elementsRef: c.context.listRef,
		labelsRef: k,
		children: O
	});
});
process.env.NODE_ENV !== "production" && (Gc.displayName = "ComboboxList");
// ../../node_modules/@base-ui/react/combobox/portal/ComboboxPortalContext.mjs
var Kc = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (Kc.displayName = "ComboboxPortalContext");
function qc() {
	let e = Z.useContext(Kc);
	if (e === void 0) throw Error(process.env.NODE_ENV === "production" ? K(20) : "Base UI: <Combobox.Portal> is missing.");
	return e;
}
// ../../node_modules/@base-ui/react/combobox/portal/ComboboxPortal.mjs
var Jc = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { keepMounted: n = !1, ...r } = e, i = Ts(), a = i.useState("mounted"), o = i.useState("forceMounted");
	return a || n || o ? /*#__PURE__*/ $(Kc.Provider, {
		value: n,
		children: /*#__PURE__*/ $(jt, {
			ref: t,
			...r
		})
	}) : null;
});
process.env.NODE_ENV !== "production" && (Jc.displayName = "ComboboxPortal");
// ../../node_modules/@base-ui/react/combobox/positioner/ComboboxPositioner.mjs
var Yc = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: r, anchor: i, positionMethod: a, side: o, align: s, sideOffset: l, alignOffset: u, collisionBoundary: d = "clipping-ancestors", collisionPadding: f, arrowPadding: p, sticky: h, disableAnchorTracking: g = !1, collisionAvoidance: v = ne, style: y, ...b } = e, x = Ts(), S = Es(), C = qc(), w = x.useState("modal"), E = x.useState("open"), D = x.useState("mounted"), O = x.useState("openMethod"), k = x.useState("positionerElement"), A = x.useState("triggerElement"), j = x.useState("inputElement"), M = x.useState("inputGroupElement"), N = x.useState("inputInsidePopup"), P = x.useState("transitionStatus"), ee = Fc(), te = T({
		anchor: i ?? (N ? A : M ?? j),
		floatingRootContext: S,
		positionMethod: a,
		mounted: D,
		side: o,
		sideOffset: l,
		align: s,
		alignOffset: u,
		arrowPadding: p,
		collisionBoundary: d,
		collisionPadding: f,
		sticky: h,
		disableAnchorTracking: g,
		keepMounted: C,
		collisionAvoidance: v,
		lazyFlip: !0
	});
	Br(E && w, O === "touch", k, A);
	let F = {
		open: E,
		side: te.side,
		align: te.align,
		anchorHidden: te.anchorHidden,
		empty: ee
	};
	_(() => {
		x.set("popupSide", te.side);
	}, [x, te.side]);
	let I = m((e) => {
		x.set("positionerElement", e);
	}), L = c(e, F, {
		styles: te.positionerStyles,
		transitionStatus: P,
		props: b,
		refs: [t, I],
		hidden: !D,
		inert: !E
	});
	return /*#__PURE__*/ en(jc.Provider, {
		value: te,
		children: [D && w && /*#__PURE__*/ $(Dr, {
			inert: ur(!E),
			cutout: M ?? j ?? A
		}), L]
	});
});
process.env.NODE_ENV !== "production" && (Yc.displayName = "ComboboxPositioner");
// ../../node_modules/@base-ui/react/combobox/popup/ComboboxPopup.mjs
var Xc = {
	...ut,
	...Ce
}, Zc = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, initialFocus: a, finalFocus: o, ...s } = e, c = Ts(), l = Mc(), u = Es(), d = c.useState("mounted"), f = c.useState("open"), p = c.useState("openMethod"), m = c.useState("popupProps"), h = c.useState("transitionStatus"), g = c.useState("inputInsidePopup"), v = c.useState("inputElement"), y = c.useState("modal"), b = c.useState("id"), x = Fc(), S = s.id ?? (g ? lc(b) : void 0);
	_(() => (c.set("popupId", c.context.popupRef.current?.id || S), () => {
		c.set("popupId", void 0);
	}), [c, S]), At({
		open: f,
		ref: c.context.popupRef,
		onComplete() {
			f && c.context.onOpenChangeComplete(!0);
		}
	});
	let C = {
		open: f,
		side: l.side,
		align: l.align,
		anchorHidden: l.anchorHidden,
		transitionStatus: h,
		empty: x
	}, w = F("div", e, {
		state: C,
		ref: [t, c.context.popupRef],
		props: [
			m,
			{
				id: S,
				role: g ? "dialog" : "presentation",
				onFocus(e) {
					let t = ce(e.nativeEvent);
					p !== "touch" && (Y(c.state.listElement, t) || t === e.currentTarget) && c.context.inputRef.current?.focus();
				}
			},
			_e(h),
			s
		],
		stateAttributesMapping: Xc
	}), T = a === void 0 ? g ? (e) => e === "touch" ? c.context.popupRef.current : v : !1 : a, E;
	E = o ?? (g ? void 0 : !1);
	let D = !g || y;
	return /*#__PURE__*/ $(Qn, {
		context: u,
		disabled: !d,
		modal: D,
		openInteractionType: p,
		initialFocus: T,
		returnFocus: E,
		getInsideElements: () => [c.context.startDismissRef.current, c.context.endDismissRef.current],
		children: /*#__PURE__*/ en(Z.Fragment, { children: [w, D && /*#__PURE__*/ $(Nc, { ref: c.context.endDismissRef })] })
	});
});
process.env.NODE_ENV !== "production" && (Zc.displayName = "ComboboxPopup");
// ../../node_modules/@base-ui/react/combobox/item/ComboboxItemContext.mjs
var Qc = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (Qc.displayName = "ComboboxItemContext");
function $c() {
	let e = Z.useContext(Qc);
	if (!e) throw Error(process.env.NODE_ENV === "production" ? K(19) : "Base UI: ComboboxItemContext is missing. ComboboxItem parts must be placed within <Combobox.Item>.");
	return e;
}
// ../../node_modules/@base-ui/react/combobox/row/ComboboxRowContext.mjs
var el = /*#__PURE__*/ Z.createContext(!1);
process.env.NODE_ENV !== "production" && (el.displayName = "ComboboxRowContext");
function tl() {
	return Z.useContext(el);
}
// ../../node_modules/@base-ui/react/combobox/item/ComboboxItem.mjs
function nl(e) {
	let { componentProps: t, forwardedRef: n, virtualized: r, indexFromFilter: i } = e, { render: a, className: o, style: s, value: c = null, index: l, disabled: u = !1, nativeButton: d = !1, ...f } = t, p = Z.useRef(null), m = kn({
		guess: !0,
		index: l,
		textRef: p
	}), h = Ts(), g = tl(), v = ks(), y = h.useState("selectionMode"), b = h.useState("disabled"), x = h.useState("readOnly"), S = h.useState("isItemEqualToValue"), C = b || u, w = y !== "none", T = l ?? i ?? m.index, E = T !== -1, D = h.useState("id"), O = h.useState("isActive", T), k = h.useState("isSelected", c), A = h.useState("itemProps"), j = Z.useRef(null), M = D != null && E ? `${D}-${T}` : void 0, N = k && w;
	_(() => {
		if (!E || !r && l == null) return;
		let e = h.context.listRef.current;
		return e[T] = j.current, () => {
			delete e[T];
		};
	}, [
		E,
		r,
		T,
		l,
		h
	]), _(() => {
		if (!E || v) return;
		let e = h.context.valuesRef.current;
		return e[T] = c, () => {
			delete e[T];
		};
	}, [
		E,
		v,
		T,
		c,
		h
	]), _(() => {
		if (!E || v) return;
		let e = h.state.selectedValue, t = h.state.selectedIndex;
		h.state.selectionMode === "multiple" && Array.isArray(e) ? t = Rs(T, c, h.context.valuesRef.current, e, S, t) : Ms(c, e, S) && (t = T), h.set("selectedIndex", t);
	}, [
		E,
		v,
		h,
		T,
		c,
		S
	]);
	let { getButtonProps: P, buttonRef: ee } = at({
		disabled: C,
		focusableWhenDisabled: !0,
		native: d,
		composite: !0
	}), te = {
		disabled: C,
		selected: N,
		highlighted: O
	};
	function I(e) {
		function t() {
			h.context.handleSelection(e, c);
		}
		h.state.submitOnItemClick ? (tn.flushSync(t), h.context.requestSubmit()) : t();
	}
	let L = {
		id: M,
		role: g ? "gridcell" : "option",
		"aria-selected": w ? N : void 0,
		tabIndex: void 0,
		onPointerDownCapture(e) {
			e.isPrimary && (h.context.pointerDownItemRef.current = e.currentTarget), e.preventDefault();
		},
		onMouseDown(e) {
			e.preventDefault();
		},
		onClick(e) {
			C || x || I(e.nativeEvent);
		},
		onMouseUp(e) {
			let t = h.context.pointerDownItemRef.current === e.currentTarget;
			h.context.pointerDownItemRef.current = null, C || x || e.button !== 0 || t || !O || I(e.nativeEvent);
		}
	}, R = F("div", t, {
		ref: [
			ee,
			n,
			m.ref,
			j
		],
		state: te,
		props: [
			A,
			L,
			f,
			P
		]
	}), z = Z.useMemo(() => ({
		selected: N,
		textRef: p
	}), [N, p]);
	return /*#__PURE__*/ $(Qc.Provider, {
		value: z,
		children: R
	});
}
function rl(e) {
	let { componentProps: t, forwardedRef: n } = e, r = Ts().useState("isItemEqualToValue"), { flatFilteredValues: i } = Ds(), a = Fs(i, t.value ?? null, r);
	return /*#__PURE__*/ $(nl, {
		componentProps: t,
		forwardedRef: n,
		virtualized: !0,
		indexFromFilter: a
	});
}
var il = /*#__PURE__*/ Z.memo(/*#__PURE__*/ Z.forwardRef(function(e, t) {
	let n = Ts().useState("virtualized");
	return n && e.index == null ? /*#__PURE__*/ $(rl, {
		componentProps: e,
		forwardedRef: t
	}) : /*#__PURE__*/ $(nl, {
		componentProps: e,
		forwardedRef: t,
		virtualized: n,
		indexFromFilter: void 0
	});
}));
process.env.NODE_ENV !== "production" && (il.displayName = "ComboboxItem");
// ../../node_modules/@base-ui/react/combobox/item-indicator/ComboboxItemIndicator.mjs
var al = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { selected: n } = $c();
	return e.keepMounted || n ? /*#__PURE__*/ $(ol, {
		...e,
		ref: t
	}) : null;
});
process.env.NODE_ENV !== "production" && (al.displayName = "ComboboxItemIndicator");
var ol = /*#__PURE__*/ Z.memo(/*#__PURE__*/ Z.forwardRef((e, t) => {
	let { render: n, className: r, style: i, keepMounted: a, ...o } = e, { selected: s } = $c(), c = Z.useRef(null), { transitionStatus: l, setMounted: u } = gt(s), d = F("span", e, {
		ref: [t, c],
		state: {
			selected: s,
			transitionStatus: l
		},
		props: [{
			"aria-hidden": !0,
			children: "✔️"
		}, o],
		stateAttributesMapping: Ce
	});
	return At({
		batch: !0,
		enabled: !s,
		open: s,
		ref: c,
		onComplete() {
			s || u(!1);
		}
	}), d;
}));
process.env.NODE_ENV !== "production" && (ol.displayName = "Inner");
// ../../node_modules/@base-ui/react/combobox/chips/ComboboxChips.mjs
var sl = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, ...a } = e, o = Ts(), s = o.useState("open"), c = o.useState("hasSelectionChips"), [l, u] = Z.useState(void 0);
	s && l !== void 0 && u(void 0);
	let d = Z.useRef([]), f = F("div", e, {
		ref: [t, o.context.chipsContainerRef],
		props: [
			c ? { role: "toolbar" } : b,
			{ onMouseDown(e) {
				Bc(e, o, o.state.disabled);
			} },
			a
		]
	}), p = Z.useMemo(() => ({
		highlightedChipIndex: l,
		setHighlightedChipIndex: u,
		chipsRef: d
	}), [
		l,
		u,
		d
	]);
	return /*#__PURE__*/ $(kc.Provider, {
		value: p,
		children: /*#__PURE__*/ $(Sn, {
			elementsRef: d,
			children: f
		})
	});
});
process.env.NODE_ENV !== "production" && (sl.displayName = "ComboboxChips");
// ../../node_modules/@base-ui/react/combobox/chip/ComboboxChipContext.mjs
var cl = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (cl.displayName = "ComboboxChipContext");
function ll() {
	let e = Z.useContext(cl);
	if (!e) throw Error(process.env.NODE_ENV === "production" ? K(17) : "Base UI: ComboboxChipContext is missing. ComboboxChip parts must be placed within <Combobox.Chip>.");
	return e;
}
// ../../node_modules/@base-ui/react/combobox/chip/ComboboxChip.mjs
var ul = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, ...a } = e, o = Ts(), { setHighlightedChipIndex: s, chipsRef: c } = Ac(), l = xe(), u = o.useState("disabled"), d = o.useState("readOnly"), f = o.useState("selectedValue"), { ref: p, index: m } = kn();
	function h(e) {
		let t = m, [n, r] = Ic(l);
		return e.key === n ? (e.preventDefault(), t = m > 0 ? m - 1 : void 0) : e.key === r ? (e.preventDefault(), t = m < c.current.length - 1 ? m + 1 : void 0) : e.key === "Backspace" || e.key === "Delete" ? (t = Lc(m, f.length), v(e), o.context.setIndices({
			activeIndex: null,
			selectedIndex: null,
			type: We
		}), o.context.setSelectedValue(f.filter((e, t) => t !== m), J(Je, e.nativeEvent))) : e.key === "Enter" || e.key === " " ? (v(e), t = void 0) : e.key === "ArrowDown" || e.key === "ArrowUp" ? (v(e), o.context.setOpen(!0, J(ft, e.nativeEvent)), t = void 0) : e.key.length !== 1 || e.ctrlKey || e.metaKey || e.altKey || (t = void 0), t;
	}
	let g = F("div", e, {
		ref: [t, p],
		state: { disabled: u },
		props: [{
			tabIndex: -1,
			"aria-disabled": u || void 0,
			"aria-readonly": d || void 0,
			onKeyDown(e) {
				if (u || d) return;
				let t = h(e);
				tn.flushSync(() => {
					s(t);
				}), t === void 0 ? o.context.inputRef.current?.focus() : c.current[t]?.focus();
			}
		}, a]
	}), _ = Z.useMemo(() => ({ index: m }), [m]);
	return /*#__PURE__*/ $(cl.Provider, {
		value: _,
		children: g
	});
});
process.env.NODE_ENV !== "production" && (ul.displayName = "ComboboxChip");
// ../../node_modules/@base-ui/react/combobox/chip-remove/ComboboxChipRemove.mjs
var dl = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: r, disabled: i = !1, nativeButton: a = !0, style: o, ...s } = e, c = Ts(), { index: l } = ll(), u = c.useState("disabled"), d = c.useState("readOnly"), f = c.useState("selectedValue"), p = c.useState("isItemEqualToValue"), m = u || i, { buttonRef: h, getButtonProps: g } = at({
		native: a,
		disabled: m || d,
		focusableWhenDisabled: !0
	}), _ = { disabled: m };
	function y(e) {
		let t = c.state.activeIndex;
		if (t == null) return;
		let n = Fs(c.context.valuesRef.current, e, p);
		n !== -1 && t === n && c.context.setIndices({
			activeIndex: null,
			type: c.context.keyboardActiveRef.current ? We : ke
		});
	}
	function b(e) {
		let t = J(Ve, e.nativeEvent), n = f[l];
		return y(n), c.context.setSelectedValue(f.filter((e, t) => t !== l), t), c.context.inputRef.current?.focus(), t;
	}
	return F("button", e, {
		ref: [t, h],
		state: _,
		props: [
			{
				tabIndex: -1,
				onMouseDown(e) {
					e.preventDefault();
				},
				onClick(e) {
					b(e).isPropagationAllowed || e.stopPropagation();
				},
				onKeyDown(e) {
					e.key !== "Enter" && e.key !== " " || b(e).isPropagationAllowed || v(e);
				}
			},
			s,
			g
		]
	});
});
process.env.NODE_ENV !== "production" && (dl.displayName = "ComboboxChipRemove");
// ../../node_modules/@tanstack/virtual-core/dist/esm/lazy-measurements.js
function fl(e) {
	return typeof e == "object" ? e.key : e;
}
function pl(e, t) {
	let n = e.length;
	return new Proxy(e, { get(e, r, i) {
		if (typeof r == "string") {
			let i = r.charCodeAt(0);
			if (i >= 48 && i <= 57) {
				let i = +r;
				if (Number.isInteger(i) && i >= 0 && i < n) {
					let n = e[i];
					if (typeof n != "object") {
						let r = t[i * 2];
						n = e[i] = {
							index: i,
							key: n,
							start: r,
							size: t[i * 2 + 1],
							end: r + t[i * 2 + 1],
							lane: 0
						};
					}
					return n;
				}
			}
			if (r === "length") return n;
		}
		return Reflect.get(e, r, i);
	} });
}
// ../../node_modules/@tanstack/virtual-core/dist/esm/utils.js
function ml(e, t, n) {
	let r = n.initialDeps ?? [], i, a = !0;
	function o() {
		let o = process.env.NODE_ENV !== "production" && !!n.key && !!n.debug?.call(n), s = 0;
		o && (s = Date.now());
		let c = e();
		if (!(c.length !== r.length || c.some((e, t) => r[t] !== e))) return i;
		r = c;
		let l = 0;
		if (o && (l = Date.now()), i = t(...c), o) {
			let e = Math.round((Date.now() - s) * 100) / 100, t = Math.round((Date.now() - l) * 100) / 100, r = t / 16, i = (e, t) => {
				for (e = String(e); e.length < t;) e = " " + e;
				return e;
			};
			console.info(`%c⏱ ${i(t, 5)} /${i(e, 5)} ms`, `
            font-size: .6rem;
            font-weight: bold;
            color: hsl(${Math.max(0, Math.min(120 - 120 * r, 120))}deg 100% 31%);`, n?.key);
		}
		return n?.onChange && !(a && n.skipInitialOnChange) && n.onChange(i), a = !1, i;
	}
	return o.updateDeps = (e) => {
		r = e;
	}, o;
}
function hl(e, t) {
	if (e === void 0) throw Error(`Unexpected undefined${t ? `: ${t}` : ""}`);
	return e;
}
var gl = (e, t) => Math.abs(e - t) < 1.01, _l = (e, t, n) => {
	let r;
	return Object.assign(function(...i) {
		e.clearTimeout(r), r = e.setTimeout(() => t.apply(this, i), n);
	}, { cancel: () => {
		e.clearTimeout(r);
	} });
}, vl, yl = () => {
	if (vl !== void 0) return vl;
	if (typeof navigator > "u") return vl = !1;
	if (/iP(hone|od|ad)/.test(navigator.userAgent)) return vl = !0;
	let e = navigator.maxTouchPoints;
	return vl = navigator.platform === "MacIntel" && e !== void 0 && e > 0;
}, bl = (e) => {
	let { offsetWidth: t, offsetHeight: n } = e;
	return {
		width: t,
		height: n
	};
}, xl = (e) => e, Sl = (e) => {
	let t = Math.max(e.startIndex - e.overscan, 0), n = Math.min(e.endIndex + e.overscan, e.count - 1) - t + 1, r = Array(n);
	for (let e = 0; e < n; e++) r[e] = t + e;
	return r;
}, Cl = (e, t) => {
	let n = e.scrollElement;
	if (!n) return;
	let r = e.targetWindow;
	if (!r) return;
	let i = (e) => {
		let { width: n, height: r } = e;
		t({
			width: Math.round(n),
			height: Math.round(r)
		});
	};
	if (i(bl(n)), !r.ResizeObserver) return () => {};
	let a = new r.ResizeObserver((t) => {
		let r = () => {
			let e = t[0];
			if (e?.borderBoxSize) {
				let t = e.borderBoxSize[0];
				if (t) {
					i({
						width: t.inlineSize,
						height: t.blockSize
					});
					return;
				}
			}
			i(bl(n));
		};
		e.options.useAnimationFrameWithResizeObserver ? requestAnimationFrame(r) : r();
	});
	return a.observe(n, { box: "border-box" }), () => {
		a.unobserve(n);
	};
}, wl = { passive: !0 }, Tl = typeof window > "u" || "onscrollend" in window, El = (e, t, n) => {
	let r = e.scrollElement;
	if (!r) return;
	let i = e.targetWindow;
	if (!i) return;
	let a = e.options.useScrollendEvent && Tl, o = 0, s = a ? null : _l(i, () => t(n(r), !1), e.options.isScrollingResetDelay), c = (e) => () => {
		o = n(r), s?.(), t(o, e);
	}, l = c(!0), u = c(!1);
	return r.addEventListener("scroll", l, wl), a && r.addEventListener("scrollend", u, wl), () => {
		r.removeEventListener("scroll", l), a && r.removeEventListener("scrollend", u), s?.cancel();
	};
}, Dl = (e, t) => El(e, t, (t) => {
	let { horizontal: n, isRtl: r } = e.options;
	return n ? t.scrollLeft * (r && -1 || 1) : t.scrollTop;
}), Ol = (e, t, n) => {
	if (n.options.useCachedMeasurements) {
		let t = n.indexFromElement(e), r = n.options.getItemKey(t);
		return n.itemSizeCache.get(r) ?? n.options.estimateSize(t);
	}
	if (t?.borderBoxSize) {
		let e = t.borderBoxSize[0];
		if (e) return Math.round(e[n.options.horizontal ? "inlineSize" : "blockSize"]);
	}
	if (!t) {
		let t = n.indexFromElement(e), r = n.options.getItemKey(t), i = n.itemSizeCache.get(r);
		if (i !== void 0) return i;
	}
	return e[n.options.horizontal ? "offsetWidth" : "offsetHeight"];
}, kl = (e, { adjustments: t = 0, behavior: n }, r) => {
	var i, a;
	(a = (i = r.scrollElement)?.scrollTo) == null || a.call(i, {
		[r.options.horizontal ? "left" : "top"]: e + t,
		behavior: n
	});
};
function Al(e, t, n, r) {
	if (t === 0) return !1;
	let i = r(0), a = /* @__PURE__ */ new Set(), o = 0;
	for (; o < e;) {
		let e = n(o);
		if (e === i) break;
		a.add(e), o++;
	}
	let s = e - o;
	if (s === 0 || s >= t) return !1;
	for (let e = 0; e < s; e++) if (r(e) !== n(o + e)) return !1;
	for (let e = s; e < t; e++) if (a.has(r(e))) return !1;
	return !0;
}
var jl = class {
	constructor(e) {
		this.unsubs = [], this.scrollElement = null, this.targetWindow = null, this.isScrolling = !1, this.scrollState = null, this.measurementsCache = [], this._singleLaneMeasurements = null, this.itemSizeCache = /* @__PURE__ */ new Map(), this.itemSizeCacheVersion = 0, this.laneAssignments = /* @__PURE__ */ new Map(), this.pendingMin = null, this.prevLanes = void 0, this.lanesChangedFlag = !1, this.lanesSettling = !1, this.pendingScrollAnchor = null, this.scrollRect = null, this.scrollOffset = null, this.scrollDirection = null, this.scrollAdjustments = 0, this._iosDeferredAdjustment = 0, this._iosTouching = !1, this._iosJustTouchEnded = !1, this._iosTouchEndTimerId = null, this._intendedScrollOffset = null, this._clampedAdjustment = null, this.elementsCache = /* @__PURE__ */ new Map(), this.now = () => {
			var e;
			return ((e = this.targetWindow?.performance)?.now)?.call(e) ?? Date.now();
		}, this.observer = /* @__PURE__ */ (() => {
			let e = null, t = () => e || (!this.targetWindow || !this.targetWindow.ResizeObserver ? null : e = new this.targetWindow.ResizeObserver((e) => {
				e.forEach((e) => {
					let t = () => {
						let t = e.target, n = this.indexFromElement(t);
						if (t.isConnected) this.isIndexInRange(n) && this.shouldMeasureDuringScroll(n) && this.resizeItem(n, this.options.measureElement(t, e, this));
						else {
							this.observer.unobserve(t);
							for (let [e, n] of this.elementsCache) if (n === t) {
								this.elementsCache.delete(e);
								break;
							}
						}
					};
					this.options.useAnimationFrameWithResizeObserver ? requestAnimationFrame(t) : t();
				});
			}));
			return {
				disconnect: () => {
					var n;
					(n = t()) == null || n.disconnect(), e = null;
				},
				observe: (e) => t()?.observe(e, { box: "border-box" }),
				unobserve: (e) => t()?.unobserve(e)
			};
		})(), this.range = null, this.setOptions = (e) => {
			let t = {
				debug: !1,
				initialOffset: 0,
				overscan: 1,
				paddingStart: 0,
				paddingEnd: 0,
				scrollPaddingStart: 0,
				scrollPaddingEnd: 0,
				horizontal: !1,
				getItemKey: xl,
				rangeExtractor: Sl,
				onChange: () => {},
				measureElement: Ol,
				initialRect: {
					width: 0,
					height: 0
				},
				scrollMargin: 0,
				gap: 0,
				indexAttribute: "data-index",
				initialMeasurementsCache: [],
				lanes: 1,
				anchorTo: "start",
				followOnAppend: !1,
				scrollEndThreshold: 1,
				isScrollingResetDelay: 150,
				enabled: !0,
				isRtl: !1,
				useScrollendEvent: !1,
				useAnimationFrameWithResizeObserver: !1,
				laneAssignmentMode: "estimate",
				useCachedMeasurements: !1
			};
			for (let n in e) {
				let r = e[n];
				r !== void 0 && (t[n] = r);
			}
			let n = this.options, r = null, i = null, a = !1;
			if (n !== void 0 && n.enabled && t.enabled && t.anchorTo === "end" && this.scrollElement !== null) {
				let e = n.count, o = t.count, s = this.getMeasurements(), c = this._singleLaneMeasurements?.items ?? s, l = (e) => fl(c[e]), u = e > 0 ? l(0) : null, d = e > 0 ? l(e - 1) : null;
				if (o !== e || e > 0 && o > 0 && (t.getItemKey(0) !== u || t.getItemKey(o - 1) !== d)) {
					a = !0;
					let c = e > 0 ? this.getVirtualItemForOffset(this.getScrollOffset()) ?? s[0] : null;
					c && (r = [c.key, this.getScrollOffset() - c.start]);
					let u = t.followOnAppend === !0 ? "auto" : t.followOnAppend || null;
					u && o > 0 && this.isAtEnd(n.scrollEndThreshold) && (e === 0 || t.getItemKey(o - 1) !== d) && (o > e || Al(e, o, l, t.getItemKey)) && (i = u);
				}
			}
			this.options = t, a && (this.pendingMin = 0, this.itemSizeCacheVersion++);
			let o = !1, s = 0;
			if (r && this.scrollOffset !== null) {
				let [e, t] = r, n = this.getMeasurements(), { count: a, getItemKey: c } = this.options, l = 0;
				for (; l < a && c(l) !== e;) l++;
				if (l < a) {
					let e = n[l];
					if (e) {
						let n = Math.max(0, e.start + t);
						!i && n !== this.scrollOffset && (s = n - this.scrollOffset, this.scrollOffset = n, o = !0);
					}
				}
			}
			(o || i) && (this.pendingScrollAnchor = [
				o ? r[0] : null,
				o ? r[1] : 0,
				i,
				s
			]);
		}, this.notify = (e) => {
			var t, n;
			(n = (t = this.options).onChange) == null || n.call(t, this, e);
		}, this.maybeNotify = ml(() => (this.calculateRange(), [
			this.isScrolling,
			this.range ? this.range.startIndex : null,
			this.range ? this.range.endIndex : null
		]), (e) => {
			this.notify(e);
		}, {
			key: process.env.NODE_ENV !== "production" && "maybeNotify",
			debug: () => this.options.debug,
			initialDeps: [
				this.isScrolling,
				this.range ? this.range.startIndex : null,
				this.range ? this.range.endIndex : null
			]
		}), this.cleanup = () => {
			this.unsubs.filter(Boolean).forEach((e) => e()), this.unsubs = [], this.observer.disconnect(), this.rafId != null && this.targetWindow && (this.targetWindow.cancelAnimationFrame(this.rafId), this.rafId = null), this.scrollState = null, this.isScrolling = !1, this.scrollDirection = null, this._iosDeferredAdjustment = 0, this._iosTouching = !1, this._iosJustTouchEnded = !1, this._clampedAdjustment = null, this.scrollElement = null, this.targetWindow = null;
		}, this._didMount = () => () => {
			this.cleanup();
		}, this._willUpdate = () => {
			let e = this.options.enabled ? this.options.getScrollElement() : null;
			if (this.scrollElement !== e) {
				if (this.cleanup(), !e) {
					this.maybeNotify();
					return;
				}
				if (this.scrollElement = e, this.targetWindow = this.scrollElement && "ownerDocument" in this.scrollElement ? this.scrollElement.ownerDocument.defaultView : this.scrollElement?.window ?? null, this.elementsCache.forEach((e) => {
					this.observer.observe(e);
				}), this.unsubs.push(this.options.observeElementRect(this, (e) => {
					this.scrollRect = e, this.maybeNotify();
				})), this.unsubs.push(this.options.observeElementOffset(this, (e, t) => {
					if (t && this._intendedScrollOffset === null && e === this.scrollOffset) return;
					this._intendedScrollOffset !== null && Math.abs(e - this._intendedScrollOffset) < 1.5 && (e = this._intendedScrollOffset), this._intendedScrollOffset = null, this._clampedAdjustment !== null && Math.abs(e - this._clampedAdjustment.maxAtWrite) >= 1.5 && (this._clampedAdjustment = null), this.scrollAdjustments = 0;
					let n = this.getScrollOffset();
					this.scrollDirection = t ? n === e ? this.scrollDirection : n < e ? "forward" : "backward" : null, this.scrollOffset = e, this.isScrolling = t, this._flushIosDeferredIfReady(), this.scrollState && this.scheduleScrollReconcile(), this.maybeNotify();
				})), "addEventListener" in this.scrollElement) {
					let e = this.scrollElement, t = () => {
						this._iosTouching = !0, this._iosJustTouchEnded = !1, this._iosTouchEndTimerId !== null && this.targetWindow != null && (this.targetWindow.clearTimeout(this._iosTouchEndTimerId), this._iosTouchEndTimerId = null);
					}, n = () => {
						this._iosTouching = !1, yl() && this.targetWindow != null && (this._iosJustTouchEnded = !0, this._iosTouchEndTimerId = this.targetWindow.setTimeout(() => {
							this._iosJustTouchEnded = !1, this._iosTouchEndTimerId = null, this._flushIosDeferredIfReady();
						}, 150));
					};
					e.addEventListener("touchstart", t, wl), e.addEventListener("touchend", n, wl), this.unsubs.push(() => {
						e.removeEventListener("touchstart", t), e.removeEventListener("touchend", n), this._iosTouchEndTimerId !== null && this.targetWindow != null && (this.targetWindow.clearTimeout(this._iosTouchEndTimerId), this._iosTouchEndTimerId = null);
					});
				}
				this._scrollToOffset(this.getScrollOffset(), {
					adjustments: void 0,
					behavior: void 0
				});
			}
			let t = this.pendingScrollAnchor;
			if (this.pendingScrollAnchor = null, t && this.scrollElement && this.options.enabled) {
				let [e, n, r, i] = t;
				e !== null && !r && (yl() && (this.isScrolling || this._iosTouching || this._iosJustTouchEnded) ? i !== 0 && (this._iosDeferredAdjustment += i) : this.scrollState?.behavior === "smooth" && !gl(this.getScrollOffset() - i, this.scrollState.lastTargetOffset) || this._scrollToOffset(this.getScrollOffset(), {
					adjustments: void 0,
					behavior: void 0
				})), r && this.scrollToEnd({ behavior: r });
			}
			this._retryClampedAdjustment();
		}, this._retryClampedAdjustment = () => {
			if (this._clampedAdjustment === null || !this.scrollElement || !this.options.enabled) return;
			let { target: e, maxAtWrite: t } = this._clampedAdjustment, n = this.getMaxScrollOffset();
			n > t + .5 && (this._clampedAdjustment = e > n + .5 ? {
				target: e,
				maxAtWrite: n
			} : null, this._scrollToOffset(e, {
				adjustments: void 0,
				behavior: void 0
			}));
		}, this._flushIosDeferredIfReady = () => {
			if (this._iosDeferredAdjustment === 0 || this.isScrolling || this._iosTouching || this._iosJustTouchEnded) return;
			let e = this.getScrollOffset(), t = this.getMaxScrollOffset();
			if (e < 0 || e > t) return;
			if (this._iosDeferredAdjustment < 0 && e >= t - 1) {
				this._iosDeferredAdjustment = 0;
				return;
			}
			let n = this._iosDeferredAdjustment;
			this._iosDeferredAdjustment = 0, this._scrollToOffset(e, {
				adjustments: this.scrollAdjustments += n,
				behavior: void 0
			});
		}, this.rafId = null, this.getSize = () => this.options.enabled ? (this.scrollRect = this.scrollRect ?? this.options.initialRect, this.scrollRect[this.options.horizontal ? "width" : "height"]) : (this.scrollRect = null, 0), this.getScrollOffset = () => this.options.enabled ? (this.scrollOffset = this.scrollOffset ?? (typeof this.options.initialOffset == "function" ? this.options.initialOffset() : this.options.initialOffset), this.scrollOffset) : (this.scrollOffset = null, 0), this.getMeasurementOptions = ml(() => [
			this.options.count,
			this.options.paddingStart,
			this.options.scrollMargin,
			this.options.getItemKey,
			this.options.enabled,
			this.options.lanes,
			this.options.laneAssignmentMode,
			this.options.gap
		], (e, t, n, r, i, a, o, s) => (this.prevLanes !== void 0 && this.prevLanes !== a && (this.lanesChangedFlag = !0), this.prevLanes = a, this.pendingMin = null, {
			count: e,
			paddingStart: t,
			scrollMargin: n,
			getItemKey: r,
			enabled: i,
			lanes: a,
			laneAssignmentMode: o,
			gap: s
		}), { key: !1 }), this.isIndexInRange = (e) => e >= 0 && e < this.options.count, this.getMeasurements = ml(() => [this.getMeasurementOptions(), this.itemSizeCacheVersion], ({ count: e, paddingStart: t, scrollMargin: n, getItemKey: r, enabled: i, lanes: a, laneAssignmentMode: o, gap: s }, c) => {
			let l = this.itemSizeCache;
			if (!i) return this.measurementsCache = [], this._singleLaneMeasurements = null, this.itemSizeCache.clear(), this.laneAssignments.clear(), [];
			if (this.laneAssignments.size > e) for (let t of this.laneAssignments.keys()) t >= e && this.laneAssignments.delete(t);
			this.lanesChangedFlag && (this.lanesChangedFlag = !1, this.lanesSettling = !0, this.measurementsCache = [], this._singleLaneMeasurements = null, this.itemSizeCache.clear(), this.laneAssignments.clear(), this.pendingMin = null), this.measurementsCache.length === 0 && !this.lanesSettling && (this.measurementsCache = this.options.initialMeasurementsCache, this.measurementsCache.forEach((e) => {
				this.itemSizeCache.set(e.key, e.size);
			}));
			let u = this.lanesSettling ? 0 : this.pendingMin ?? 0;
			if (this.pendingMin = null, this.lanesSettling && this.measurementsCache.length === e && (this.lanesSettling = !1), a === 1) {
				let i = e * 2, a = this._singleLaneMeasurements?.flat;
				if (!a || a.length < i) {
					let e = new Float64Array(i);
					a && u > 0 && e.set(a.subarray(0, u * 2)), a = e;
				}
				let o = u === 0 ? Array(e) : this._singleLaneMeasurements.items.slice(), c;
				if (u === 0) c = t + n;
				else {
					let e = u - 1;
					c = a[e * 2] + a[e * 2 + 1] + s;
				}
				for (let t = u; t < e; t++) {
					let e = r(t);
					o[t] = e;
					let n = l.get(e), i = typeof n == "number" ? n : this.options.estimateSize(t);
					a[t * 2] = c, a[t * 2 + 1] = i, c += i + s;
				}
				this._singleLaneMeasurements = {
					flat: a,
					items: o
				};
				let d = pl(o, a);
				return this.measurementsCache = d, d;
			}
			let d = this.measurementsCache.slice(0, u), f = Array(a).fill(void 0), p = new Float64Array(a), m = 0;
			for (let e = 0; e < u; e++) {
				let t = d[e];
				t && (f[t.lane] === void 0 && m++, f[t.lane] = e, p[t.lane] = t.end);
			}
			for (let i = u; i < e; i++) {
				let e = r(i), c = this.laneAssignments.get(i), u, h, g = o === "estimate" || l.has(e);
				if (c !== void 0 && this.options.lanes > 1) {
					u = c;
					let e = f[u], r = e === void 0 ? void 0 : d[e];
					h = r ? r.end + s : t + n;
				} else if (m === a) {
					let e = 0, t = p[0], n = f[0];
					for (let r = 1; r < a; r++) {
						let i = p[r];
						(i < t || i === t && f[r] < n) && (e = r, t = i, n = f[r]);
					}
					u = e, h = t + s, g && this.laneAssignments.set(i, u);
				} else u = i % this.options.lanes, h = t + n, g && this.laneAssignments.set(i, u);
				let _ = l.get(e), v = typeof _ == "number" ? _ : this.options.estimateSize(i), y = h + v;
				d[i] = {
					index: i,
					start: h,
					size: v,
					end: y,
					key: e,
					lane: u
				}, f[u] === void 0 && m++, f[u] = i, p[u] = y;
			}
			return this.measurementsCache = d, d;
		}, {
			key: process.env.NODE_ENV !== "production" && "getMeasurements",
			debug: () => this.options.debug
		}), this.calculateRange = ml(() => [
			this.getMeasurements(),
			this.getSize(),
			this.getScrollOffset(),
			this.options.lanes
		], (e, t, n, r) => e.length === 0 || t === 0 ? (this.range = null, null) : (this.range = Pl(e, t, n, r, r === 1 && this._singleLaneMeasurements !== null ? this._singleLaneMeasurements.flat : null), this.range), {
			key: process.env.NODE_ENV !== "production" && "calculateRange",
			debug: () => this.options.debug
		}), this.getVirtualIndexes = ml(() => {
			let e = null, t = null, n = this.calculateRange();
			return n && (e = n.startIndex, t = n.endIndex), this.maybeNotify.updateDeps([
				this.isScrolling,
				e,
				t
			]), [
				this.options.rangeExtractor,
				this.options.overscan,
				this.options.count,
				e,
				t
			];
		}, (e, t, n, r, i) => r === null || i === null ? [] : e({
			startIndex: r,
			endIndex: i,
			overscan: t,
			count: n
		}), {
			key: process.env.NODE_ENV !== "production" && "getVirtualIndexes",
			debug: () => this.options.debug
		}), this.indexFromElement = (e) => {
			let t = this.options.indexAttribute, n = e.getAttribute(t);
			return n ? parseInt(n, 10) : (console.warn(`Missing attribute name '${t}={index}' on measured element.`), -1);
		}, this.shouldMeasureDuringScroll = (e) => {
			if (!this.scrollState || this.scrollState.behavior !== "smooth") return !0;
			let t = this.scrollState.index ?? this.getVirtualItemForOffset(this.scrollState.lastTargetOffset)?.index;
			if (t !== void 0 && this.range) {
				let n = Math.max(this.options.overscan, Math.ceil((this.range.endIndex - this.range.startIndex) / 2)), r = Math.max(0, t - n), i = Math.min(this.options.count - 1, t + n);
				return e >= r && e <= i;
			}
			return !0;
		}, this.measureElement = (e) => {
			if (!e) {
				this.elementsCache.forEach((e, t) => {
					e.isConnected || (this.observer.unobserve(e), this.elementsCache.delete(t));
				});
				return;
			}
			let t = this.indexFromElement(e);
			if (!this.isIndexInRange(t)) return;
			let n = this.options.getItemKey(t), r = this.elementsCache.get(n);
			r !== e && (r && this.observer.unobserve(r), this.observer.observe(e), this.elementsCache.set(n, e)), (!this.isScrolling || this.scrollState) && this.shouldMeasureDuringScroll(t) && this.resizeItem(t, this.options.measureElement(e, void 0, this));
		}, this.resizeItem = (e, t) => {
			if (!this.isIndexInRange(e)) return;
			let n, r, i, a = this._singleLaneMeasurements?.flat;
			if (this.options.lanes === 1 && a != null) i = this.options.getItemKey(e), r = a[e * 2], n = a[e * 2 + 1];
			else {
				let t = this.measurementsCache[e];
				if (!t) return;
				i = t.key, r = t.start, n = t.size;
			}
			let o = this.itemSizeCache.get(i) ?? n, s = t - o;
			if (s !== 0) {
				let a = this.options.anchorTo === "end" && this.scrollState?.behavior !== "smooth" && this.getVirtualDistanceFromEnd() <= this.options.scrollEndThreshold, c = a ? this.getTotalSize() : 0, l = this.getScrollOffset() + this.scrollAdjustments, u = this.itemSizeCache.has(i) ? r + o <= l && this.scrollDirection !== "backward" : r < l, d = this.scrollState?.behavior !== "smooth" && (this.shouldAdjustScrollPositionOnItemSizeChange === void 0 ? u : this.shouldAdjustScrollPositionOnItemSizeChange(this.measurementsCache[e] ?? {
					index: e,
					key: i,
					start: r,
					size: n,
					end: r + n,
					lane: 0
				}, s, this));
				(this.pendingMin === null || e < this.pendingMin) && (this.pendingMin = e), this.itemSizeCache.set(i, t), this.itemSizeCacheVersion++;
				let f = !1;
				a ? f = this.applyScrollAdjustment(this.getTotalSize() - c) : d && (f = this.applyScrollAdjustment(s)), this.notify(f), this._retryClampedAdjustment();
			}
		}, this.getVirtualItems = ml(() => [this.getVirtualIndexes(), this.getMeasurements()], (e, t) => {
			let n = [];
			for (let r = 0, i = e.length; r < i; r++) {
				let i = t[e[r]];
				n.push(i);
			}
			return n;
		}, {
			key: process.env.NODE_ENV !== "production" && "getVirtualItems",
			debug: () => this.options.debug
		}), this.getVirtualItemForOffset = (e) => {
			let t = this.getMeasurements();
			if (t.length === 0) return;
			let n = this._singleLaneMeasurements?.flat, r = this.options.lanes === 1 && n != null;
			return hl(t[Ml(0, t.length - 1, r ? (e) => n[e * 2] : (e) => hl(t[e]).start, e)]);
		}, this.getMaxScrollOffset = () => {
			if (!this.scrollElement) return 0;
			if ("scrollHeight" in this.scrollElement) return this.options.horizontal ? this.scrollElement.scrollWidth - this.scrollElement.clientWidth : this.scrollElement.scrollHeight - this.scrollElement.clientHeight;
			{
				let e = this.scrollElement.document.documentElement;
				return this.options.horizontal ? e.scrollWidth - this.scrollElement.innerWidth : e.scrollHeight - this.scrollElement.innerHeight;
			}
		}, this.getVirtualDistanceFromEnd = () => Math.max(this.getTotalSize() - this.getSize() - this.getScrollOffset(), 0), this.getDistanceFromEnd = () => Math.max(this.getMaxScrollOffset() - this.getScrollOffset(), 0), this.isAtEnd = (e = this.options.scrollEndThreshold) => this.getDistanceFromEnd() <= e, this.getOffsetForAlignment = (e, t, n = 0) => {
			if (!this.scrollElement) return 0;
			let r = this.getSize(), i = this.getScrollOffset();
			t === "auto" && (t = e >= i + r ? "end" : "start"), t === "center" ? e += (n - r) / 2 : t === "end" && (e -= r);
			let a = this.getMaxScrollOffset();
			return Math.max(Math.min(a, e), 0);
		}, this.getOffsetForIndex = (e, t = "auto") => {
			e = Math.max(0, Math.min(e, this.options.count - 1));
			let n = this.getSize(), r = this.getScrollOffset(), i = this.measurementsCache[e];
			if (!i) return;
			if (t === "auto") {
				if (i.end >= r + n - this.options.scrollPaddingEnd) t = "end";
				else if (i.start <= r + this.options.scrollPaddingStart) t = "start";
				else return [r, t];
			}
			if (t === "end" && e === this.options.count - 1) return [this.getMaxScrollOffset(), t];
			let a = t === "end" ? i.end + this.options.scrollPaddingEnd : i.start - this.options.scrollPaddingStart;
			return [this.getOffsetForAlignment(a, t, i.size), t];
		}, this.scrollToOffset = (e, { align: t = "start", behavior: n = "auto" } = {}) => {
			this._iosDeferredAdjustment = 0;
			let r = this.getOffsetForAlignment(e, t), i = this.now();
			this.scrollState = {
				index: null,
				align: t,
				behavior: n,
				startedAt: i,
				lastTargetOffset: r,
				stableFrames: 0
			}, this._scrollToOffset(r, {
				adjustments: void 0,
				behavior: n
			}), this.scheduleScrollReconcile();
		}, this.scrollToIndex = (e, { align: t = "auto", behavior: n = "auto" } = {}) => {
			this._iosDeferredAdjustment = 0, e = Math.max(0, Math.min(e, this.options.count - 1));
			let r = this.getOffsetForIndex(e, t);
			if (!r) return;
			let [i, a] = r, o = this.now();
			this.scrollState = {
				index: e,
				align: a,
				behavior: n,
				startedAt: o,
				lastTargetOffset: i,
				stableFrames: 0
			}, this._scrollToOffset(i, {
				adjustments: void 0,
				behavior: n
			}), this.scheduleScrollReconcile();
		}, this.scrollBy = (e, { behavior: t = "auto" } = {}) => {
			let n = this.getScrollOffset() + e, r = this.now();
			this.scrollState = {
				index: null,
				align: "start",
				behavior: t,
				startedAt: r,
				lastTargetOffset: n,
				stableFrames: 0
			}, this._scrollToOffset(n, {
				adjustments: void 0,
				behavior: t
			}), this.scheduleScrollReconcile();
		}, this.scrollToEnd = ({ behavior: e = "auto" } = {}) => {
			this.options.count > 0 ? this.scrollToIndex(this.options.count - 1, {
				align: "end",
				behavior: e
			}) : this.scrollToOffset(Math.max(this.getTotalSize() - this.getSize(), 0), { behavior: e });
		}, this.getTotalSize = () => {
			let e = this.getMeasurements(), t;
			if (e.length === 0) t = this.options.paddingStart;
			else if (this.options.lanes === 1) {
				let n = e.length - 1, r = this._singleLaneMeasurements?.flat;
				t = r == null ? e[n]?.end ?? 0 : r[n * 2] + r[n * 2 + 1];
			} else {
				let n = Array(this.options.lanes).fill(null), r = e.length - 1;
				for (; r >= 0 && n.some((e) => e === null);) {
					let t = e[r];
					n[t.lane] === null && (n[t.lane] = t.end), r--;
				}
				t = Math.max(...n.filter((e) => e !== null));
			}
			return Math.max(t - this.options.scrollMargin + this.options.paddingEnd, 0);
		}, this.takeSnapshot = () => {
			let e = [];
			if (this.itemSizeCache.size === 0) return e;
			let t = this.getMeasurements();
			for (let n of t) n && this.itemSizeCache.has(n.key) && e.push({
				index: n.index,
				key: n.key,
				start: n.start,
				size: n.size,
				end: n.end,
				lane: n.lane
			});
			return e;
		}, this._scrollToOffset = (e, { adjustments: t, behavior: n }) => {
			this._intendedScrollOffset = e + (t ?? 0), this.options.scrollToFn(e, {
				behavior: n,
				adjustments: t
			}, this);
		}, this.measure = () => {
			this.pendingMin = null, this.itemSizeCache.clear(), this.laneAssignments.clear(), this.itemSizeCacheVersion++, this.notify(!1);
		}, this.setOptions(e);
	}
	applyScrollAdjustment(e, t) {
		if (e === 0) return !1;
		if (process.env.NODE_ENV !== "production" && this.options.debug && console.info("correction", e), yl() && (this.isScrolling || this._iosTouching || this._iosJustTouchEnded)) return this._iosDeferredAdjustment += e, !1;
		{
			let n = this.getScrollOffset() + this.scrollAdjustments + e, r = this.scrollElement, i = r !== null && ("scrollHeight" in r || "document" in r) ? this.getMaxScrollOffset() : null;
			return this._clampedAdjustment = i !== null && n > i + .5 ? {
				target: n,
				maxAtWrite: i
			} : null, this._scrollToOffset(this.getScrollOffset(), {
				adjustments: this.scrollAdjustments += e,
				behavior: t
			}), this.scrollOffset !== null && (this.scrollOffset += this.scrollAdjustments, this.scrollOffset < 0 && (this.scrollOffset = 0), this.scrollAdjustments = 0), !0;
		}
	}
	scheduleScrollReconcile() {
		this.targetWindow ? this.rafId ??= this.targetWindow.requestAnimationFrame(() => {
			this.rafId = null, this.reconcileScroll();
		}) : this.scrollState = null;
	}
	reconcileScroll() {
		if (!this.scrollState || !this.scrollElement) return;
		if (this.now() - this.scrollState.startedAt > 5e3) {
			this.scrollState = null;
			return;
		}
		let e = this.scrollState.index == null ? void 0 : this.getOffsetForIndex(this.scrollState.index, this.scrollState.align), t = e ? e[0] : this.scrollState.lastTargetOffset, n = t !== this.scrollState.lastTargetOffset;
		if (!n && gl(t, this.getScrollOffset())) {
			if (this.scrollState.stableFrames++, this.scrollState.stableFrames >= 1) {
				this.getScrollOffset() !== t && this._scrollToOffset(t, {
					adjustments: void 0,
					behavior: "auto"
				}), this.scrollState = null;
				return;
			}
		} else if (this.scrollState.stableFrames = 0, n) {
			let e = this.getSize() || 600, n = Math.abs(t - this.getScrollOffset()), r = this.scrollState.behavior === "smooth" && n > e;
			this.scrollState.lastTargetOffset = t, r || (this.scrollState.behavior = "auto"), this._scrollToOffset(t, {
				adjustments: void 0,
				behavior: r ? "smooth" : "auto"
			});
		}
		this.scheduleScrollReconcile();
	}
}, Ml = (e, t, n, r) => {
	for (; e <= t;) {
		let i = (e + t) / 2 | 0, a = n(i);
		if (a < r) e = i + 1;
		else if (a > r) t = i - 1;
		else return i;
	}
	return e > 0 ? e - 1 : 0;
};
function Nl(e, t, n) {
	let r = 0;
	for (; r <= t;) {
		let i = (r + t) / 2 | 0, a = e[i * 2];
		if (a < n) r = i + 1;
		else if (a > n) t = i - 1;
		else return i;
	}
	return r > 0 ? r - 1 : 0;
}
function Pl(e, t, n, r, i) {
	let a = e.length - 1;
	if (e.length <= r) return {
		startIndex: 0,
		endIndex: a
	};
	if (r === 1 && i !== null) {
		let e = Nl(i, a, n), r = e, o = n + t;
		for (; r < a && i[r * 2] + i[r * 2 + 1] < o;) r++;
		return {
			startIndex: e,
			endIndex: r
		};
	}
	let o = Ml(0, a, (t) => e[t].start, n), s = o;
	if (r === 1) for (; s < a && e[s].end < n + t;) s++;
	else if (r > 1) {
		let i = Array(r).fill(0);
		for (; s < a && i.some((e) => e < n + t);) {
			let t = e[s];
			i[t.lane] = t.end, s++;
		}
		let c = Array(r).fill(n + t);
		for (; o >= 0 && c.some((e) => e >= n);) {
			let t = e[o];
			c[t.lane] = t.start, o--;
		}
		o = Math.max(0, o - o % r), s = Math.min(a, s + (r - 1 - s % r));
	}
	return {
		startIndex: o,
		endIndex: s
	};
}
// ../../node_modules/@tanstack/react-virtual/dist/esm/index.js
var Fl = typeof document < "u" ? Z.useLayoutEffect : Z.useEffect;
function Il({ useFlushSync: e = !0, directDomUpdates: t = !1, directDomUpdatesMode: n = "transform", ...r }) {
	let i = Z.useReducer((e) => e + 1, 0)[1], a = Z.useRef({
		enabled: t,
		mode: n,
		container: null,
		lastSize: null,
		lastPositions: /* @__PURE__ */ new WeakMap(),
		prevRange: null
	});
	a.current.enabled = t, a.current.mode = n;
	let o = Z.useRef(!1), s = (e) => {
		let t = a.current;
		if (!t.enabled || !t.container) return;
		let n = e.getTotalSize();
		if (n !== t.lastSize) {
			t.lastSize = n;
			let r = e.options.horizontal ? "width" : "height";
			t.container.style[r] = `${n}px`;
		}
	}, c = (e) => {
		let t = a.current;
		if (!t.enabled || !t.container) return;
		s(e);
		let n = !!e.options.horizontal, r = t.mode === "transform", i = n ? "left" : "top", o = e.options.scrollMargin, c = e.getVirtualItems();
		for (let a of c) {
			let s = a.start - o, c = e.elementsCache.get(a.key);
			c && t.lastPositions.get(c) !== s && (t.lastPositions.set(c, s), r ? c.style.transform = n ? `translate3d(${s}px, 0, 0)` : `translate3d(0, ${s}px, 0)` : c.style[i] = `${s}px`);
		}
	}, l = {
		...r,
		onChange: (t, n) => {
			var s;
			let l = a.current, u = !0;
			if (l.enabled) {
				c(t);
				let e = t.range, n = l.prevRange;
				u = !n || n.isScrolling !== t.isScrolling || n.startIndex !== e?.startIndex || n.endIndex !== e?.endIndex, u && (l.prevRange = e ? {
					startIndex: e.startIndex,
					endIndex: e.endIndex,
					isScrolling: t.isScrolling
				} : null);
			}
			u && (e && n && !o.current ? nn(i) : i()), (s = r.onChange) == null || s.call(r, t, n);
		}
	}, [u] = Z.useState(() => {
		let e = new jl(l), t = e.measureElement;
		return e.measureElement = (e) => {
			o.current = !0;
			try {
				t(e);
			} finally {
				o.current = !1;
			}
		}, Object.assign(e, { containerRef: (t) => {
			let n = a.current;
			if (n.container = t, n.lastSize = null, t && n.enabled) {
				let r = e.getTotalSize();
				n.lastSize = r;
				let i = e.options.horizontal ? "width" : "height";
				t.style[i] = `${r}px`;
			}
		} });
	});
	return u.setOptions(l), Fl(() => u._didMount(), []), Fl(() => (s(u), u._willUpdate())), Fl(() => {
		c(u);
	}), u;
}
function Ll(e) {
	return Il({
		observeElementRect: Cl,
		observeElementOffset: Dl,
		scrollToFn: kl,
		...e
	});
}
// ../ui-foundation/src/lib/adopted/UntrappedChoicePopup.tsx
function Rl({ open: e, onClose: t, anchorRef: n, children: r }) {
	let i = ve(), a = Ft(), o = Xt(null), [s, c] = Zt(null), { side: l, resolveAnchor: u } = Yr({
		open: e,
		anchor: Q(() => n.current, [n]),
		popup: s,
		boundary: a,
		lockPlacement: !0,
		fitContent: !0
	}), d = pi({
		open: e,
		onClose: t,
		anchorRef: n,
		popup: o,
		container: a
	}), f = Q((e) => {
		o.current = e, c(e);
	}, []);
	return Kt(() => {
		if (!e) return;
		let r = n.current?.ownerDocument ?? document, i = (e) => {
			let r = e.target;
			!(r instanceof Node) || n.current?.contains(r) || o.current?.contains(r) || t();
		};
		return r.addEventListener("pointerdown", i, !0), r.addEventListener("focusin", i, !0), () => {
			r.removeEventListener("pointerdown", i, !0), r.removeEventListener("focusin", i, !0);
		};
	}, [
		n,
		t,
		e
	]), /* @__PURE__ */ $(io, {
		open: e,
		modal: !1,
		onOpenChange: (e) => {
			e || t();
		},
		children: /* @__PURE__ */ $(lo, {
			"data-pc-ui": "",
			container: a ?? i ?? void 0,
			children: /* @__PURE__ */ $(po, {
				"data-pc-ui": "",
				anchor: u,
				side: l,
				align: "start",
				sideOffset: 8,
				collisionPadding: 12,
				collisionAvoidance: {
					side: "none",
					align: "shift",
					fallbackAxisSide: "none"
				},
				collisionBoundary: a ?? "clipping-ancestors",
				positionMethod: a ? "absolute" : "fixed",
				className: "z-[2200] isolate",
				children: /* @__PURE__ */ $(go, {
					"data-pc-ui": "",
					role: "presentation",
					initialFocus: !1,
					finalFocus: !1,
					ref: f,
					onPointerDownCapture: d,
					onMouseDownCapture: d,
					onTouchStartCapture: d,
					onKeyDownCapture: d,
					className: $e(Ya, Xa, "flex min-h-0 flex-col overflow-y-hidden"),
					children: r
				})
			})
		})
	});
}
// ../ui-foundation/src/lib/adopted/ChoiceList.tsx
var zl = wc, Bl = zc, Vl = Gc, Hl = Vc, Ul = sl;
function Wl({ children: e, removeLabel: t, disabled: n }) {
	return /* @__PURE__ */ en(ul, {
		"data-pc-ui": "",
		"data-slot": "combobox-chip",
		className: "flex h-[1.375rem] w-fit min-w-0 max-w-full items-center justify-center gap-1 rounded-[var(--pc-radius-3xl)] [background:var(--pc-multiselect-chip-background,var(--pc-color-depth-3))] ps-2 pe-0 text-xs font-medium text-[var(--pc-color-input-foreground,var(--pc-resolved-theme-foreground))] whitespace-nowrap",
		children: [/* @__PURE__ */ $("span", {
			"data-pc-ui": "",
			className: "min-w-0 overflow-hidden text-ellipsis",
			children: e
		}), /* @__PURE__ */ $(dl, {
			"data-pc-ui": "",
			"data-slot": "combobox-chip-remove",
			"data-pc-multiselect-chip": "true",
			"aria-label": t,
			disabled: n,
			onPointerDown: (e) => {
				e.stopPropagation();
			},
			onMouseDown: (e) => {
				e.stopPropagation();
			},
			onKeyDown: (e) => {
				e.stopPropagation();
			},
			onClick: (e) => {
				e.stopPropagation();
			},
			className: "pointer-events-auto inline-flex size-5 shrink-0 cursor-pointer items-center justify-center rounded-full opacity-50 hover:opacity-100 focus-visible:outline-2 focus-visible:outline-[var(--pc-color-input-focus-border,var(--pc-resolved-theme-foreground))] focus-visible:-outline-offset-2 disabled:pointer-events-none disabled:opacity-50",
			children: /* @__PURE__ */ $(pt, {
				strokeWidth: C,
				"aria-hidden": "true",
				className: "pointer-events-none size-3"
			})
		})]
	});
}
function Gl(e) {
	return e.nativeEvent.isComposing ? (e.preventBaseUIHandler(), !0) : !1;
}
function Kl(e) {
	return e.dialog ? Ht(ql, e) : /* @__PURE__ */ $(Rl, {
		open: e.open,
		onClose: e.onClose,
		anchorRef: e.anchorRef,
		children: e.children
	});
}
function ql({ open: e, onClose: t, anchorRef: n, id: r, labelledBy: i, ariaLabel: a, ownerId: o, children: s }) {
	let c = ve(), l = Ft(), u = Xt(null), [d, f] = Zt(null), { side: p, resolveAnchor: m } = Yr({
		open: e,
		anchor: Q(() => n.current, [n]),
		popup: d,
		boundary: l,
		lockPlacement: !0,
		fitContent: !0
	}), h = pi({
		open: e,
		onClose: t,
		anchorRef: n,
		popup: u,
		container: l
	}), g = Q((e) => {
		u.current = e, f(e);
	}, []);
	return /* @__PURE__ */ $(Jc, {
		"data-pc-ui": "",
		container: l ?? c ?? void 0,
		children: /* @__PURE__ */ $(Yc, {
			"data-pc-ui": "",
			anchor: m,
			side: p,
			collisionAvoidance: {
				side: "none",
				align: "shift",
				fallbackAxisSide: "none"
			},
			align: "start",
			sideOffset: 8,
			collisionPadding: 12,
			collisionBoundary: l ?? "clipping-ancestors",
			positionMethod: l ? "absolute" : "fixed",
			className: "z-[2200] isolate",
			children: /* @__PURE__ */ $(Zc, {
				"data-pc-ui": "",
				ref: g,
				id: r,
				role: "dialog",
				"aria-labelledby": i,
				"aria-label": a,
				"data-dropdown-menu-owner": o ?? i,
				onPointerDownCapture: h,
				onMouseDownCapture: h,
				onTouchStartCapture: h,
				onKeyDownCapture: h,
				className: $e(Ya, Xa, "flex min-h-0 flex-col overflow-y-hidden"),
				children: s
			})
		})
	});
}
var Jl = Ut(function({ placeholder: e, ariaLabel: t, onKeyDown: n, query: r }, i) {
	let a = Xt(null);
	return /* @__PURE__ */ en("div", {
		"data-pc-ui": "",
		className: "flex shrink-0 items-center gap-1 border-b border-[var(--pc-color-border-weakest)] px-1 py-2",
		children: [/* @__PURE__ */ $(zc, {
			"data-pc-ui": "",
			ref: (e) => {
				a.current = e, To(i, e);
			},
			autoComplete: "off",
			className: qa,
			placeholder: e,
			"aria-label": t,
			onKeyDown: n
		}), r && /* @__PURE__ */ $(Lo, {
			label: `Clear ${t}`,
			onClear: () => {
				Ro(a.current);
			}
		})]
	});
});
function Yl({ children: e }) {
	return /* @__PURE__ */ $("div", {
		"data-pc-ui": "",
		className: "flex shrink-0 flex-col border-b border-[var(--pc-color-border-weakest)] py-1",
		onMouseDown: (e) => {
			e.preventDefault(), e.stopPropagation();
		},
		onTouchStart: (e) => {
			e.preventDefault(), e.stopPropagation();
		},
		children: e
	});
}
function Xl({ label: e, onClick: t, disabled: n }) {
	return /* @__PURE__ */ $("button", {
		"data-pc-ui": "",
		type: "button",
		className: Ka,
		disabled: n,
		onClick: t,
		children: /* @__PURE__ */ $(Ja, { label: e })
	});
}
function Zl({ value: e, label: t, description: n, disabled: r, selected: i = !1, leading: o, trailing: s, index: c, showIndicator: l = !1 }) {
	let u = qt(), d = n ? `${u}-label` : void 0, f = n ? `${u}-description` : void 0, p = /* @__PURE__ */ $(Ja, {
		leading: o,
		label: t,
		description: n,
		labelId: d,
		descriptionId: f,
		trailing: s ?? (l && /* @__PURE__ */ $("span", {
			"data-pc-ui": "",
			"aria-hidden": "true",
			className: "flex size-4 shrink-0 items-center justify-center",
			children: r ? i && /* @__PURE__ */ $(Ye, {}) : /* @__PURE__ */ $(al, { children: /* @__PURE__ */ $(Ye, {}) })
		}))
	});
	return r ? /* @__PURE__ */ $("div", {
		"data-pc-ui": "",
		className: Ga,
		children: /* @__PURE__ */ $("div", {
			"data-pc-ui": "",
			role: "option",
			"aria-labelledby": d,
			"aria-describedby": f,
			"aria-disabled": "true",
			"aria-selected": i,
			"data-disabled": "true",
			"data-selected": i ? "true" : void 0,
			className: a(Ka, "cursor-not-allowed opacity-60"),
			children: p
		})
	}) : /* @__PURE__ */ $("div", {
		"data-pc-ui": "",
		className: Ga,
		children: /* @__PURE__ */ $(il, {
			"data-pc-ui": "",
			"aria-labelledby": d,
			"aria-describedby": f,
			value: e,
			index: c,
			"data-selected": i ? "true" : void 0,
			disabled: r,
			className: (e) => a(Ka, "data-[disabled]:cursor-not-allowed data-[disabled]:opacity-60", e.highlighted && "[background:var(--pc-color-dropdown-item-background-hover,var(--pc-color-depth-2))]"),
			children: p
		})
	});
}
function Ql(e, t, n) {
	let r = Xt(null), [i, a] = Zt(null), o = Q((e) => {
		r.current = e, a(e);
	}, []), [s, c] = Zt(), l = s === void 0 ? -1 : e.findIndex((e) => e.value === s), u = Ll({
		count: n ? e.length : 0,
		enabled: n,
		getScrollElement: () => i,
		estimateSize: () => 40,
		initialRect: {
			width: 240,
			height: 320
		},
		overscan: 12,
		getItemKey: (t) => e[t]?.value ?? t,
		rangeExtractor: (e) => {
			let t = Sl(e);
			return l < 0 || t.includes(l) ? t : [...t, l].sort((e, t) => e - t);
		}
	}), d = (t, { reason: r }) => {
		if (!n || (c(t), t === void 0 || r === "pointer")) return;
		let i = e.findIndex((e) => e.value === t);
		i < 0 || queueMicrotask(() => {
			u.scrollToIndex(i, { align: "auto" });
		});
	}, f = Yt(() => new Map(n ? t.map((e, t) => [e, t]) : []), [n, t]);
	return {
		listRef: r,
		attachList: o,
		rows: u.getVirtualItems(),
		totalSize: u.getTotalSize(),
		measureElement: u.measureElement,
		enabled: n,
		onItemHighlighted: d,
		indexes: f
	};
}
function $l({ options: e, selected: t, empty: n, choiceWindow: r, className: i, ...a }) {
	let { listRef: o, attachList: s, rows: c, totalSize: l, measureElement: u, enabled: d, indexes: f } = r, p = Xt(null);
	_s(o, p);
	let m = (e) => /* @__PURE__ */ $(Zl, {
		value: e.value,
		label: e.label,
		description: e.description,
		leading: e.leading,
		trailing: e.trailing,
		disabled: e.disabled,
		selected: t(e.value),
		showIndicator: !0,
		index: f.get(e.value)
	}, e.value);
	return /* @__PURE__ */ $(Vl, {
		...a,
		"data-pc-ui": "",
		ref: s,
		className: $e("min-h-0 overflow-y-auto overscroll-y-contain py-1", i),
		children: /* @__PURE__ */ en("div", {
			"data-pc-ui": "",
			ref: p,
			role: "presentation",
			className: "relative",
			style: d && e.length > 0 ? { height: l } : void 0,
			children: [e.length === 0 && /* @__PURE__ */ $("div", {
				"data-pc-ui": "",
				className: "px-3 py-3 text-sm text-[var(--pc-color-dropdown-muted-foreground)]",
				children: n
			}), d ? c.map((t) => {
				let n = e.at(t.index);
				return n ? /* @__PURE__ */ $("div", {
					"data-pc-ui": "",
					role: "presentation",
					ref: u,
					"data-index": t.index,
					className: "absolute inset-x-0 top-0",
					style: { transform: `translateY(${String(t.start)}px)` },
					children: m(n)
				}, t.key) : null;
			}) : e.map(m)]
		})
	});
}
// ../../node_modules/@base-ui/react/select/root/SelectRootContext.mjs
var eu = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (eu.displayName = "SelectRootContext");
var tu = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (tu.displayName = "SelectRootPropsContext");
var nu = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (nu.displayName = "SelectFloatingContext");
function ru() {
	let e = Z.useContext(eu);
	if (e === void 0) throw Error(process.env.NODE_ENV === "production" ? K(60) : "Base UI: SelectRootContext is missing. Select parts must be placed within <Select.Root>.");
	return e;
}
function iu() {
	let e = Z.useContext(tu);
	if (e === void 0) throw Error(process.env.NODE_ENV === "production" ? K(101) : "Base UI: SelectRootPropsContext is missing. Select parts must be placed within <Select.Root>.");
	return e;
}
function au() {
	let e = Z.useContext(nu);
	if (e === void 0) throw Error(process.env.NODE_ENV === "production" ? K(61) : "Base UI: SelectFloatingContext is missing. Select parts must be placed within <Select.Root>.");
	return e;
}
// ../../node_modules/@base-ui/react/select/store.mjs
var ou = {
	id: (e) => e.id,
	labelId: (e) => e.labelId,
	modal: (e) => e.modal,
	items: (e) => e.items,
	itemToStringLabel: (e) => e.itemToStringLabel,
	isItemEqualToValue: (e) => e.isItemEqualToValue,
	value: (e) => e.value,
	hasSelectedValue: (e) => {
		let { value: t, multiple: n, itemToStringValue: r } = e;
		return t == null ? !1 : n && Array.isArray(t) ? t.length > 0 : Ks(t, r) !== "";
	},
	hasNullItemLabel: (e, t) => t ? Ws(e.items) : !1,
	open: (e) => e.open,
	mounted: (e) => e.mounted,
	forceMount: (e) => e.forceMount,
	transitionStatus: (e) => e.transitionStatus,
	openMethod: (e) => e.openMethod,
	activeIndex: (e) => e.activeIndex,
	selectedIndex: (e) => e.selectedIndex,
	isActive: (e, t) => e.activeIndex === t,
	isSelected: (e, t) => {
		let n = e.isItemEqualToValue, r = e.value;
		return e.multiple ? Array.isArray(r) && r.some((e) => Ms(t, e, n)) : Ms(t, r, n);
	},
	isSelectedByFocus: (e, t) => e.selectedIndex === t,
	popupProps: (e) => e.popupProps,
	triggerProps: (e) => e.triggerProps,
	triggerElement: (e) => e.triggerElement,
	positionerElement: (e) => e.positionerElement,
	listElement: (e) => e.listElement,
	popupSide: (e) => e.popupSide,
	scrollUpArrowVisible: (e) => e.scrollUpArrowVisible,
	scrollDownArrowVisible: (e) => e.scrollDownArrowVisible,
	hasScrollArrows: (e) => e.hasScrollArrows
};
// ../../node_modules/@base-ui/utils/clamp.mjs
function su(e, t = -(2 ** 53 - 1), n = 2 ** 53 - 1) {
	return Math.max(t, Math.min(e, n));
}
function cu(e, t) {
	return Math.max(0, e - t);
}
function lu(e, t) {
	if (t <= 0) return 0;
	let n = su(e, 0, t), r = n, i = t - n, a = r <= 1, o = i <= 1;
	return a && o ? r <= i ? 0 : t : a ? 0 : o ? t : n;
}
// ../../node_modules/@base-ui/react/select/root/SelectRoot.mjs
function uu(e) {
	let { id: t, value: r, defaultValue: a = null, onValueChange: o, open: s, defaultOpen: c = !1, onOpenChange: u, name: d, form: f, autoComplete: p, disabled: h = !1, readOnly: v = !1, required: y = !1, modal: x = !0, actionsRef: S, inputRef: C, onOpenChangeComplete: w, items: T, multiple: D = !1, itemToStringLabel: O, itemToStringValue: A, isItemEqualToValue: j = js, highlightItemOnHover: M = !0, children: N } = e, { clearErrors: P } = ac(), { setDirty: ee, setTouched: te, setFocused: F, validityData: I, setFilled: L, name: R, disabled: z, validation: ne, validationMode: B } = nc(), V = cc({ id: t }), H = z || h, U = R ?? d, [W, ae] = vn({
		controlled: r,
		default: D ? a ?? re : a,
		name: "Select",
		state: "value"
	}), [G, oe] = vn({
		controlled: s,
		default: c,
		name: "Select",
		state: "open"
	}), se = Z.useRef([]), ce = Z.useRef([]), le = Z.useRef(null), ue = Z.useRef(null), de = Z.useRef(0), fe = Z.useRef(null), pe = Z.useRef([]), me = Z.useRef(!1), he = Z.useRef(null), ge = Z.useRef(null), _e = Z.useRef({
		allowSelectedMouseUp: !1,
		allowUnselectedMouseUp: !1,
		dragY: 0
	}), K = Z.useRef(!1), ve = Z.useRef(W), { mounted: ye, setMounted: be, transitionStatus: xe } = gt(G), { openMethod: Se, triggerProps: Ce } = Wr(G), q = l(() => new mt({
		id: V,
		labelId: void 0,
		modal: x,
		multiple: D,
		itemToStringLabel: O,
		itemToStringValue: A,
		isItemEqualToValue: j,
		value: W,
		open: G,
		mounted: ye,
		transitionStatus: xe,
		items: T,
		forceMount: !1,
		openMethod: null,
		activeIndex: null,
		selectedIndex: null,
		popupProps: b,
		triggerProps: b,
		triggerElement: null,
		positionerElement: null,
		listElement: null,
		popupSide: null,
		scrollUpArrowVisible: !1,
		scrollDownArrowVisible: !1,
		hasScrollArrows: !1
	}, {
		setValue: k,
		setOpen: k,
		handleScrollArrowVisibility: k,
		onOpenChangeComplete: k,
		listRef: se,
		popupRef: le,
		scrollHandlerRef: ue,
		scrollArrowsMountedCountRef: de,
		valueRef: fe,
		valuesRef: pe,
		labelsRef: ce,
		typingRef: me,
		selectionRef: _e,
		firstItemTextRef: he,
		selectedItemTextRef: ge,
		alignItemWithTriggerActiveRef: K,
		initialValueRef: ve
	}, ou)).current, we = q.useState("activeIndex"), Te = q.useState("selectedIndex"), Ee = q.useState("triggerElement"), De = q.useState("positionerElement"), Oe = dr(Se), ke = Se ?? Oe, Ae = Z.useMemo(() => D ? "" : Ks(W, A), [
		D,
		W,
		A
	]), Me = Z.useMemo(() => D && Array.isArray(W) ? W.map((e) => Ks(e, A)) : Ks(W, A), [
		D,
		W,
		A
	]);
	rc(g(Ee), V, W, m(() => Me), !H, d);
	let Ne = D ? Array.isArray(W) && W.length > 0 : W != null && Ae !== "";
	_(() => {
		L(Ne);
	}, [Ne, L]), _(function() {
		let e = Ls(pe.current, W, j, D);
		e === null && (ge.current = null), G || q.set("selectedIndex", e);
	}, [
		D,
		G,
		W,
		j,
		q
	]), Hr(W, () => {
		P(U), ee(Ns(W, I.initialValue, j)), ne.change(W);
	});
	let Pe = m((e, t) => {
		u?.(e, t), t.isCanceled || (oe(e), e || t.reason !== "focus-out" && t.reason !== "outside-press" || (te(!0), F(!1), B === "onBlur" && ne.commit(W)));
	}), Fe = m(() => {
		be(!1), q.update({
			activeIndex: null,
			openMethod: null,
			scrollUpArrowVisible: !1,
			scrollDownArrowVisible: !1
		}), w?.(!1);
	});
	At({
		enabled: !S,
		open: G,
		ref: le,
		onComplete() {
			G || Fe();
		}
	}), Z.useImperativeHandle(S, () => ({ unmount: Fe }), [Fe]);
	let Ie = m((e, t) => {
		o?.(e, t), t.isCanceled || ae(e);
	}), Le = m((e) => {
		let t = cu(e.scrollHeight, e.clientHeight), n = lu(e.scrollTop, t), r = n > 0, i = n < t;
		q.set("scrollUpArrowVisible", r), q.set("scrollDownArrowVisible", i);
	}), Re = er({
		open: G,
		onOpenChange: Pe,
		elements: {
			reference: Ee,
			floating: De
		}
	}), ze = $n(Re, {
		enabled: !H,
		event: "mousedown"
	}), Be = je(Re), Ve = cr(Re, {
		enabled: !H,
		listRef: se,
		activeIndex: we,
		selectedIndex: Te,
		disabledIndices: re,
		onNavigate(e) {
			(e !== null || G) && q.set("activeIndex", e);
		},
		focusItemOnHover: M
	}), He = lr(Re, {
		enabled: !H && (G || !v && !D),
		listRef: ce,
		activeIndex: we,
		selectedIndex: Te,
		disabledIndices: (e) => Jr(se.current[e]),
		onMatch(e) {
			G ? q.set("activeIndex", e) : Ie(pe.current[e], J(Je));
		},
		onTyping(e) {
			me.current = e;
		}
	}), Ue = Z.useMemo(() => E(He.reference, Ve.reference, Be.reference, ze.reference, Ce), [
		ze.reference,
		He.reference,
		Ve.reference,
		Be.reference,
		Ce
	]), We = Z.useMemo(() => E(n, He.floating, Ve.floating, Be.floating), [
		He.floating,
		Ve.floating,
		Be.floating
	]), Ge = Ve.item ?? b;
	q.useContextCallback("setValue", Ie), q.useContextCallback("setOpen", Pe), q.useContextCallback("handleScrollArrowVisibility", Le), q.useContextCallback("onOpenChangeComplete", w), vs(() => {
		q.update({
			popupProps: We,
			triggerProps: Ue
		});
	}), q.useSyncedValues({
		id: V,
		modal: x,
		multiple: D,
		value: W,
		open: G,
		mounted: ye,
		transitionStatus: xe,
		popupProps: We,
		triggerProps: Ue,
		items: T,
		itemToStringLabel: O,
		itemToStringValue: A,
		isItemEqualToValue: j,
		openMethod: ke
	});
	let Ke = Z.useMemo(() => ({
		disabled: H,
		readOnly: v,
		required: y,
		multiple: D,
		highlightItemOnHover: M,
		itemProps: Ge
	}), [
		H,
		v,
		y,
		D,
		M,
		Ge
	]), qe = It(C, ne.inputRef), Ye = D ? void 0 : U, Xe = Z.useMemo(() => !D || !Array.isArray(W) || !U ? null : W.map((e) => {
		let t = Ks(e, A);
		return /*#__PURE__*/ $("input", {
			type: "hidden",
			form: f,
			name: U,
			value: t,
			disabled: H
		}, t);
	}), [
		D,
		W,
		f,
		U,
		A,
		H
	]);
	return /*#__PURE__*/ en(eu.Provider, {
		value: q,
		children: [
			/*#__PURE__*/ $(tu.Provider, {
				value: Ke,
				children: /*#__PURE__*/ $(nu.Provider, {
					value: Re,
					children: N
				})
			}),
			/*#__PURE__*/ $("input", {
				...ne.getValidationProps(H, {
					onFocus() {
						q.state.triggerElement?.focus({ focusVisible: !0 });
					},
					onChange(e) {
						if (e.nativeEvent.defaultPrevented || H || v) return;
						let t = e.currentTarget.value, n = J(Je, e.nativeEvent);
						function r() {
							if (D) return;
							let e = t.toLowerCase(), r = pe.current.findIndex((t) => Ks(t, A).toLowerCase() === e || Gs(t, O).toLowerCase() === e);
							r === -1 && (r = pe.current.findIndex((t, n) => {
								let r = ce.current[n];
								return r != null && r.toLowerCase() === e;
							}));
							let i = pe.current[r];
							i != null && Ie(i, n);
						}
						q.set("forceMount", !0), queueMicrotask(r);
					}
				}),
				id: V && Ye == null ? `${V}-hidden-input` : void 0,
				form: f,
				name: Ye,
				autoComplete: p,
				value: Ae,
				disabled: H,
				required: y && !(D && Ne),
				readOnly: v,
				ref: qe,
				style: U ? i : ie,
				tabIndex: -1,
				"aria-hidden": !0,
				suppressHydrationWarning: !0
			}),
			Xe
		]
	});
}
var du = "data-popup-side", fu = 400, pu = {
	...Re,
	...$s,
	popupSide: (e) => e ? { [du]: e } : null,
	value: () => null
}, mu = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: i, id: a, disabled: o = !1, nativeButton: s = !0, style: c, ...l } = e, { setTouched: u, setFocused: d, validationMode: f, validation: p, state: m, disabled: h } = nc(), { labelId: _ } = sc(), v = ru(), { readOnly: y, required: b, disabled: x } = iu(), S = h || x || o, C = v.useState("open"), w = v.useState("mounted"), T = v.useState("value"), D = v.useState("triggerProps"), O = v.useState("positionerElement"), k = v.useState("listElement"), A = v.useState("popupSide"), j = v.useState("id"), M = v.useState("labelId"), N = v.useState("hasSelectedValue"), P = w && O ? A : null, ee = a ?? j, te = Tc(_, M);
	cc({ id: a });
	let I = g(O), L = Z.useRef(null), { getButtonProps: R, buttonRef: z } = at({
		disabled: S,
		native: s
	}), ne = v.useStateSetter("triggerElement"), re = Se(), B = Se(), V = Se();
	Z.useEffect(() => {
		if (C) return V.start(fu, () => {
			v.context.selectionRef.current.allowUnselectedMouseUp = !0, v.context.selectionRef.current.allowSelectedMouseUp = !0;
		}), () => {
			V.clear();
		};
		v.context.selectionRef.current = {
			allowSelectedMouseUp: !1,
			allowUnselectedMouseUp: !1,
			dragY: 0
		}, B.clear();
	}, [
		C,
		v,
		B,
		V
	]);
	let H = E(D, {
		id: ee,
		role: "combobox",
		"aria-expanded": C,
		"aria-haspopup": "listbox",
		"aria-controls": C ? k?.id ?? Ct(O)?.id : void 0,
		"aria-labelledby": te,
		"aria-readonly": y || void 0,
		"aria-required": b || void 0,
		tabIndex: S ? -1 : 0,
		onFocus(e) {
			d(!0), C && v.context.alignItemWithTriggerActiveRef.current && v.context.setOpen(!1, J(Je, e.nativeEvent)), re.start(0, () => {
				v.set("forceMount", !0);
			});
		},
		onBlur(e) {
			Y(O, e.relatedTarget) || (u(!0), d(!1), f === "onBlur" && p.commit(T));
		},
		onMouseDown(e) {
			if (C) return;
			let t = tt(e.currentTarget);
			function n(e) {
				if (!L.current) return;
				let t = e.target;
				Y(L.current, t) || Y(I.current, t) || Kr(e, L.current) || v.context.setOpen(!1, J(r, e));
			}
			B.start(0, () => {
				t.addEventListener("mouseup", n, { once: !0 });
			});
		}
	}, l, R), U = p.getValidationProps(S, H);
	U.role = "combobox";
	let W = {
		...m,
		open: C,
		disabled: S,
		value: T,
		readOnly: y,
		popupSide: P,
		placeholder: !N
	};
	return F("button", e, {
		ref: [
			t,
			L,
			z,
			ne
		],
		state: W,
		stateAttributesMapping: pu,
		props: U
	});
});
process.env.NODE_ENV !== "production" && (mu.displayName = "SelectTrigger");
// ../../node_modules/@base-ui/react/select/portal/SelectPortal.mjs
var hu = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let n = ru(), r = n.useState("mounted"), i = n.useState("forceMount");
	return r || i ? /*#__PURE__*/ $(jt, {
		ref: t,
		...e
	}) : null;
});
process.env.NODE_ENV !== "production" && (hu.displayName = "SelectPortal");
// ../../node_modules/@base-ui/react/select/positioner/SelectPositionerContext.mjs
var gu = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (gu.displayName = "SelectPositionerContext");
function _u() {
	let e = Z.useContext(gu);
	if (!e) throw Error(process.env.NODE_ENV === "production" ? K(59) : "Base UI: SelectPositionerContext is missing. SelectPositioner parts must be placed within <Select.Positioner>.");
	return e;
}
// ../../node_modules/@base-ui/react/select/popup/utils.mjs
function vu(e, t) {
	e && Object.assign(e.style, t);
}
var yu = {
	position: "relative",
	maxHeight: "100%",
	overflowX: "hidden",
	overflowY: "auto"
}, bu = { position: "fixed" }, xu = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { anchor: n, className: r, render: i, positionMethod: a, side: o, align: s, sideOffset: l, alignOffset: u, collisionBoundary: d = "clipping-ancestors", collisionPadding: f, arrowPadding: p, sticky: h, disableAnchorTracking: g, alignItemWithTrigger: v = !0, collisionAvoidance: y = ne, style: b, ...x } = e, S = ru(), C = au(), w = S.useState("open"), E = S.useState("mounted"), D = S.useState("modal"), O = S.useState("value"), k = S.useState("openMethod"), A = S.useState("positionerElement"), j = S.useState("triggerElement"), M = S.useState("isItemEqualToValue"), N = S.useState("transitionStatus"), P = Z.useRef(null), ee = Z.useRef(null), [te, F] = Z.useState(v), I = E && te && k !== "touch";
	!E && te !== v && F(v), Z.useImperativeHandle(S.context.alignItemWithTriggerActiveRef, () => I), Br((I || D) && w, k === "touch", A, j);
	let L = T({
		anchor: n,
		floatingRootContext: C,
		positionMethod: a,
		mounted: E,
		side: o,
		sideOffset: l,
		align: s,
		alignOffset: u,
		arrowPadding: p,
		collisionBoundary: d,
		collisionPadding: f,
		sticky: h,
		disableAnchorTracking: g ?? I,
		collisionAvoidance: y,
		keepMounted: !0
	}), R = I ? "none" : L.side, z = I ? bu : L.positionerStyles, re = {
		open: w,
		side: R,
		align: L.align,
		anchorHidden: L.anchorHidden
	};
	_(() => {
		S.set("popupSide", L.side);
	}, [S, L.side]);
	let B = S.useStateSetter("positionerElement"), V = c(e, re, {
		styles: z,
		transitionStatus: N,
		props: x,
		refs: [t, B],
		hidden: !E,
		inert: !w
	}), H = Z.useRef(0), U = m((e) => {
		if (S.context.valuesRef.current.length === 0) return;
		let t = H.current;
		H.current = e.size;
		let n = J(Je);
		if (t !== 0 && !S.state.multiple && O !== null && Fs(S.context.valuesRef.current, O, M) === -1) {
			let e = S.context.initialValueRef.current, t = e != null && Fs(S.context.valuesRef.current, e, M) !== -1 ? e : null;
			S.context.setValue(t, n), t === null && (S.set("selectedIndex", null), S.context.selectedItemTextRef.current = null);
		}
		if (t !== 0 && S.state.multiple && Array.isArray(O)) {
			let e = O.filter((e) => Fs(S.context.valuesRef.current, e, M) !== -1);
			e.length !== O.length && (S.context.setValue(e, n), e.length === 0 && (S.set("selectedIndex", null), S.context.selectedItemTextRef.current = null));
		}
		if (w && I) {
			S.update({
				scrollUpArrowVisible: !1,
				scrollDownArrowVisible: !1
			});
			let e = { height: "" };
			vu(A, e), vu(S.context.popupRef.current, e);
		}
	}), W = Z.useMemo(() => ({
		...L,
		side: R,
		alignItemWithTriggerActive: I,
		setControlledAlignItemWithTrigger: F,
		scrollUpArrowRef: P,
		scrollDownArrowRef: ee
	}), [
		L,
		R,
		I,
		F
	]);
	return /*#__PURE__*/ $(Sn, {
		elementsRef: S.context.listRef,
		labelsRef: S.context.labelsRef,
		onMapChange: U,
		children: /*#__PURE__*/ en(gu.Provider, {
			value: W,
			children: [E && D && /*#__PURE__*/ $(Dr, {
				inert: ur(!w),
				cutout: j
			}), V]
		})
	});
});
process.env.NODE_ENV !== "production" && (xu.displayName = "SelectPositioner");
// ../../node_modules/@base-ui/react/utils/styles.mjs
var Su = "base-ui-disable-scrollbar", Cu = {
	className: Su,
	getElement(e) {
		return /*#__PURE__*/ $("style", {
			nonce: e,
			href: Su,
			precedence: "base-ui:low",
			children: `.${Su}{scrollbar-width:none}.${Su}::-webkit-scrollbar{display:none}`
		});
	}
};
process.env.NODE_ENV !== "production" && (Cu.getElement.displayName = "styleDisableScrollbar.getElement");
// ../../node_modules/@base-ui/react/internals/csp-context/CSPContext.mjs
var wu = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (wu.displayName = "CSPContext");
var Tu = { disableStyleElements: !1 };
function Eu() {
	return Z.useContext(wu) ?? Tu;
}
// ../../node_modules/@base-ui/react/select/positioner/SelectPositionerCssVars.mjs
var Du = "--transform-origin", Ou = {
	...ut,
	...Ce
}, ku = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, finalFocus: a, ...s } = e, c = ru(), { multiple: l, readOnly: u, highlightItemOnHover: d } = iu(), p = au(), { side: h, align: g, alignItemWithTriggerActive: v, isPositioned: y, setControlledAlignItemWithTrigger: b } = _u(), x = pr(!0) != null, S = xe(), { nonce: C, disableStyleElements: w } = Eu(), T = c.useState("id"), E = c.useState("open"), D = c.useState("openMethod"), O = c.useState("mounted"), k = c.useState("popupProps"), A = c.useState("transitionStatus"), j = c.useState("triggerElement"), M = c.useState("positionerElement"), N = c.useState("listElement"), P = Z.useRef(!1), ee = Z.useRef(!1), te = Z.useRef({}), I = Te(), L = m((e) => {
		if (!M || !c.context.popupRef.current || !ee.current) return;
		let t = M.style.top === "0px", n = M.style.bottom === "0px";
		if (P.current || !v || !t && !n) {
			c.context.handleScrollArrowVisibility(e);
			return;
		}
		let r = Mu(M), i = Nu(M.getBoundingClientRect().height, "y", r), a = tt(M), o = G(M), s = o.getComputedStyle(M), l = parseFloat(s.marginTop), u = parseFloat(s.marginBottom), d = Au(o.getComputedStyle(c.context.popupRef.current)), f = Math.min(a.documentElement.clientHeight - l - u, d), p = e.scrollTop, m = ju(e), h = null, g = (e) => {
			M.style.height = `${e}px`;
		}, _ = t ? m - p : p, y = Math.min(i + _, f);
		if (_ <= 1) {
			let n = su(_, 0, f - i);
			n > 0 && g(i + n), e.scrollTop = t ? m : 0, f - (i + n) <= 1 && (P.current = !0), c.context.handleScrollArrowVisibility(e);
			return;
		}
		f - y > 1 ? h = t ? Infinity : 0 : n && p < m && (h = p - (_ - (i + _ - f)));
		let b = Math.ceil(y);
		if (b !== 0 && g(b), h != null) {
			let t = su(h, 0, ju(e));
			Math.abs(e.scrollTop - t) > 1 && (e.scrollTop = t);
		}
		b >= f - 1 && (P.current = !0), c.context.handleScrollArrowVisibility(e);
	});
	Z.useImperativeHandle(c.context.scrollHandlerRef, () => L, [L]), At({
		open: E,
		ref: c.context.popupRef,
		onComplete() {
			E && c.context.onOpenChangeComplete(!0);
		}
	});
	let R = {
		open: E,
		transitionStatus: A,
		side: h,
		align: g
	};
	_(() => {
		M && c.context.popupRef.current && !Object.keys(te.current).length && (te.current = {
			top: M.style.top || "0",
			left: M.style.left || "0",
			right: M.style.right,
			height: M.style.height,
			bottom: M.style.bottom,
			minHeight: M.style.minHeight,
			maxHeight: M.style.maxHeight,
			marginTop: M.style.marginTop,
			marginBottom: M.style.marginBottom
		});
	}, [c, M]), _(() => {
		E || v || (ee.current = !1, P.current = !1, vu(M, te.current));
	}, [
		E,
		v,
		M
	]), _(() => {
		let e = c.context.popupRef.current;
		if (!E || !j || !M || !e || v && !y || c.state.transitionStatus === "ending") return;
		if (ee.current = !0, e.style.removeProperty(Du), !v) {
			I.request(() => c.context.handleScrollArrowVisibility(N || e));
			return;
		}
		let t = Iu(e);
		try {
			let t = c.context.selectedItemTextRef.current;
			t?.isConnected || (t = !c.select("hasSelectedValue") && c.context.firstItemTextRef.current?.isConnected ? c.context.firstItemTextRef.current : null);
			let n = c.context.valueRef.current, r = G(M), i = r.getComputedStyle(M), a = r.getComputedStyle(e), s = tt(j), l = Mu(j), u = Pu(j.getBoundingClientRect(), l), f = Pu(M.getBoundingClientRect(), l), p = u.height, m = N || e, h = m.scrollHeight, g = parseFloat(a.borderBottomWidth), _ = parseFloat(i.marginTop) || 10, v = parseFloat(i.marginBottom) || 10, y = parseFloat(i.minHeight) || 100, x = Au(a), C = s.documentElement.clientHeight - _ - v, w = s.documentElement.clientWidth, T = C - u.bottom + p, E, D = S === "rtl" ? u.right - f.width : u.left, O = 0;
			if (t && n) {
				let e = Pu(n.getBoundingClientRect(), l);
				E = Pu(t.getBoundingClientRect(), l), D = f.left + (S === "rtl" ? e.right - E.right : e.left - E.left);
				let r = e.top - u.top + e.height / 2;
				O = E.top - f.top + E.height / 2 - r;
			}
			let k = T + O + v + g, A = Math.min(C, k), ee = C - _ - v, F = k - A, I = w - 5;
			M.style.left = `${su(D, 5, I - f.width)}px`, M.style.height = `${A}px`, M.style.maxHeight = "none", M.style.marginTop = `${_}px`, M.style.marginBottom = `${v}px`, e.style.height = "100%";
			let L = ju(m), R = F >= L - 1;
			R && (A = Math.min(C, f.height) - (F - L));
			let z = u.top < 20 || u.bottom > C - 20 || Math.ceil(A) + 1 < Math.min(h, y), ne = (r.visualViewport?.scale ?? 1) !== 1 && o;
			if (z || ne) {
				vu(M, te.current), b(!1);
				return;
			}
			let re = Math.max(y, A);
			if (R) {
				let e = Math.max(0, C - k);
				M.style.top = f.height >= ee ? "0" : `${e}px`, M.style.height = `${A}px`, m.scrollTop = ju(m);
			} else M.style.bottom = "0", m.scrollTop = F;
			if (E) {
				let t = f.top, n = f.height, r = E.top + E.height / 2, i = su(n > 0 ? (r - t) / n * 100 : 50, 0, 100);
				e.style.setProperty(Du, `50% ${i}%`);
			}
			(re === C || A >= x) && (P.current = !0), c.context.handleScrollArrowVisibility(m), d && c.state.selectedIndex === null && c.state.activeIndex === null && c.context.listRef.current[0] != null && c.set("activeIndex", 0);
		} finally {
			t();
		}
	}, [
		c,
		E,
		M,
		j,
		v,
		b,
		I,
		N,
		d,
		S,
		y
	]), Z.useEffect(() => {
		if (!v || !M || !E) return;
		let e = G(M);
		function t(e) {
			c.context.setOpen(!1, J(f, e));
		}
		return z(e, "resize", t);
	}, [
		c,
		v,
		M,
		E
	]);
	let ne = {
		...N ? { role: "presentation" } : {
			role: "listbox",
			"aria-multiselectable": l || void 0,
			"aria-readonly": u || void 0,
			id: `${T}-list`
		},
		onKeyDown(e) {
			x && yr.has(e.key) && e.stopPropagation();
		},
		onScroll(e) {
			N || L(e.currentTarget);
		},
		...v && { style: N ? { height: "100%" } : yu },
		className: !N && v ? Cu.className : void 0
	}, re = F("div", e, {
		ref: [t, c.context.popupRef],
		state: R,
		stateAttributesMapping: Ou,
		props: [
			k,
			ne,
			_e(A),
			s
		]
	});
	return /*#__PURE__*/ en(Z.Fragment, { children: [!w && Cu.getElement(C), /*#__PURE__*/ $(Qn, {
		context: p,
		modal: !1,
		disabled: !O,
		openInteractionType: D,
		returnFocus: a,
		restoreFocus: !0,
		children: re
	})] });
});
process.env.NODE_ENV !== "production" && (ku.displayName = "SelectPopup");
function Au(e) {
	let t = e.maxHeight;
	return t.endsWith("px") && parseFloat(t) || Infinity;
}
function ju(e) {
	return cu(e.scrollHeight, e.clientHeight);
}
function Mu(e) {
	return qe.getScale(e);
}
function Nu(e, t, n) {
	return e / n[t];
}
function Pu(e, t) {
	return Ee({
		x: Nu(e.x, "x", t),
		y: Nu(e.y, "y", t),
		width: Nu(e.width, "x", t),
		height: Nu(e.height, "y", t)
	});
}
var Fu = [
	["transform", "none"],
	["scale", "1"],
	["translate", "0 0"]
];
function Iu(e) {
	let { style: t } = e, n = {};
	for (let [e, r] of Fu) n[e] = t.getPropertyValue(e), t.setProperty(e, r, "important");
	return () => {
		for (let [e] of Fu) {
			let r = n[e];
			r ? t.setProperty(e, r) : t.removeProperty(e);
		}
	};
}
// ../../node_modules/@base-ui/react/select/list/SelectList.mjs
var Lu = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, ...a } = e, o = ru(), { multiple: s, readOnly: c } = iu(), { alignItemWithTriggerActive: l } = _u(), u = o.useState("hasScrollArrows"), d = o.useState("openMethod"), f = {
		id: `${o.useState("id")}-list`,
		role: "listbox",
		"aria-multiselectable": s || void 0,
		"aria-readonly": c || void 0,
		onScroll(e) {
			o.context.scrollHandlerRef.current?.(e.currentTarget);
		},
		...l && { style: yu },
		className: u && d !== "touch" ? Cu.className : void 0
	}, p = o.useStateSetter("listElement");
	return F("div", e, {
		ref: [t, p],
		props: [f, a]
	});
});
process.env.NODE_ENV !== "production" && (Lu.displayName = "SelectList");
// ../../node_modules/@base-ui/react/select/item/SelectItemContext.mjs
var Ru = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (Ru.displayName = "SelectItemContext");
function zu() {
	let e = Z.useContext(Ru);
	if (!e) throw Error(process.env.NODE_ENV === "production" ? K(57) : "Base UI: SelectItemContext is missing. SelectItem parts must be placed within <Select.Item>.");
	return e;
}
// ../../node_modules/@base-ui/react/select/item/SelectItem.mjs
var Bu = /*#__PURE__*/ Z.memo(/*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, value: a = null, label: o, disabled: s = !1, nativeButton: c = !1, ...l } = e, u = Z.useRef(null), d = kn({
		guess: !0,
		label: o,
		textRef: u
	}), f = ru(), { itemProps: p, multiple: m, disabled: h, readOnly: g } = iu(), v = h || s, y = f.useState("isActive", d.index), b = f.useState("open"), x = f.useState("isSelected", a), S = f.useState("isSelectedByFocus", d.index), C = f.useState("isItemEqualToValue"), w = d.index, T = Z.useRef(null);
	_(() => {
		let e = f.context.valuesRef.current;
		return e[w] = a, () => {
			delete e[w];
		};
	}, [
		w,
		a,
		f
	]), _(() => {
		let e = f.state.value, t = f.state.selectedIndex, n = t, r;
		m && Array.isArray(e) ? (n = Rs(w, a, f.context.valuesRef.current, e, C, t), r = n === w, w === t && !r && (f.context.selectedItemTextRef.current = null)) : (r = e !== void 0 && Ms(a, e, C), r && (n = w)), f.set("selectedIndex", n), r && u.current && (f.context.selectedItemTextRef.current = u.current);
	}, [
		w,
		m,
		C,
		f,
		a
	]);
	let E = Z.useRef("mouse"), D = Z.useRef(!1), { getButtonProps: O, buttonRef: k } = at({
		disabled: v,
		focusableWhenDisabled: !0,
		native: c,
		composite: !0
	}), A = {
		disabled: v,
		selected: x,
		highlighted: y
	};
	function j(e) {
		if (h || g) return;
		let t = f.state.value;
		if (m) {
			let n = Array.isArray(t) ? t : [], r = x ? zs(n, a, C) : [...n, a];
			f.context.setValue(r, J(Be, e));
		} else f.context.setValue(a, J(Be, e)), f.context.setOpen(!1, J(Be, e));
	}
	function M() {
		f.context.selectionRef.current.dragY = 0;
	}
	let N = {
		role: "option",
		"aria-selected": x,
		tabIndex: b && y ? 0 : -1,
		onKeyDown(e) {
			f.set("activeIndex", w), e.key === " " && f.context.typingRef.current && e.preventDefault();
		},
		onClick(e) {
			let t = E.current !== "touch", n = e.nativeEvent.pointerType, r = t && kt(e.nativeEvent) && (n !== void 0 || y), i = t && !r && !D.current;
			D.current = !1, v || i || j(e.nativeEvent);
		},
		onPointerEnter(e) {
			E.current = e.pointerType;
		},
		onPointerMove(e) {
			if (e.pointerType === "mouse" && e.buttons === 1) {
				let t = f.context.selectionRef.current;
				t.dragY += e.movementY, t.dragY ** 2 >= 64 && (t.allowUnselectedMouseUp = !0);
			}
		},
		onPointerDown(e) {
			E.current = e.pointerType, D.current = !0, M();
		},
		onMouseUp() {
			if (M(), v || E.current === "touch" || D.current) return;
			let e = !f.context.selectionRef.current.allowSelectedMouseUp && x, t = !f.context.selectionRef.current.allowUnselectedMouseUp && !x;
			e || t || (D.current = !0, T.current?.click(), D.current = !1);
		}
	}, P = F("div", e, {
		ref: [
			k,
			t,
			d.ref,
			T
		],
		state: A,
		props: [
			p,
			N,
			l,
			O
		]
	}), ee = Z.useMemo(() => ({
		selected: x,
		index: w,
		textRef: u,
		selectedByFocus: S
	}), [
		x,
		w,
		u,
		S
	]);
	return /*#__PURE__*/ $(Ru.Provider, {
		value: ee,
		children: P
	});
}));
process.env.NODE_ENV !== "production" && (Bu.displayName = "SelectItem");
// ../../node_modules/@base-ui/react/select/item-text/SelectItemText.mjs
var Vu = /*#__PURE__*/ Z.memo(/*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { index: n, textRef: r, selectedByFocus: i } = zu(), a = ru(), { render: o, className: s, style: c, ...l } = e, u = Z.useCallback((e) => {
		e && (n === 0 && (a.context.firstItemTextRef.current = e), i && (a.context.selectedItemTextRef.current = e));
	}, [
		a,
		n,
		i
	]);
	return F("div", e, {
		ref: [
			u,
			t,
			r
		],
		props: l
	});
}));
process.env.NODE_ENV !== "production" && (Vu.displayName = "SelectItemText");
// ../ui-foundation/src/lib/adopted/PlainSelect.tsx
var Hu = uu, Uu = mu;
function Wu({ open: e, onClose: t, anchorRef: n, id: r, labelledBy: i, ariaLabel: o, children: s }) {
	let c = Ft(), l = ve(), u = Xt(null), [d, f] = Zt(null), { side: p, resolveAnchor: m } = Yr({
		open: e,
		anchor: Q(() => n.current, [n]),
		popup: d,
		boundary: c,
		lockPlacement: !0
	}), h = pi({
		open: e,
		onClose: t,
		anchorRef: n,
		popup: u,
		container: c
	}), g = Q((e) => {
		u.current = e, f(e);
	}, []);
	return /* @__PURE__ */ $(hu, {
		"data-pc-ui": "",
		container: c ?? l ?? void 0,
		children: /* @__PURE__ */ $(xu, {
			"data-pc-ui": "",
			anchor: m,
			side: p,
			sideOffset: 8,
			align: "start",
			alignItemWithTrigger: !1,
			collisionPadding: 12,
			collisionBoundary: c ?? "clipping-ancestors",
			positionMethod: c ? "absolute" : "fixed",
			className: "z-[2200] isolate",
			children: /* @__PURE__ */ $(ku, {
				id: `${r}-popup`,
				"data-pc-ui": "",
				ref: g,
				onPointerDownCapture: h,
				onMouseDownCapture: h,
				className: a(Ya, Xa),
				children: /* @__PURE__ */ $(Lu, {
					id: r,
					"aria-labelledby": i,
					"aria-label": o,
					className: "overflow-y-auto scroll-fade-y py-1",
					children: s
				})
			})
		})
	});
}
function Gu({ value: e, label: t, disabled: n, leading: r, trailing: i, description: o }) {
	let s = qt(), c = o ? `${s}-label` : void 0, l = o ? `${s}-description` : void 0;
	return /* @__PURE__ */ $("div", {
		"data-pc-ui": "",
		className: Ga,
		children: /* @__PURE__ */ $(Bu, {
			"data-pc-ui": "",
			value: e,
			"aria-labelledby": c,
			"aria-describedby": l,
			disabled: n,
			className: a(Ka, "data-[disabled]:cursor-not-allowed data-[disabled]:opacity-60", "data-[highlighted]:[background:var(--pc-color-dropdown-item-background-hover,var(--pc-color-depth-2))]"),
			children: /* @__PURE__ */ $(Ja, {
				leading: r,
				label: /* @__PURE__ */ $(Vu, { children: t }),
				trailing: i,
				description: o,
				labelId: c,
				descriptionId: l
			})
		})
	});
}
// ../ui-foundation/src/lib/selectSearchUtils.ts
var Ku = (e) => typeof e == "string" || typeof e == "number" ? String(e) : Array.isArray(e) ? e.map((e) => Ku(e)).join(" ") : Wt(e) ? Ku(e.props.children ?? "") : "", qu = (e) => e.trim().toLowerCase(), Ju = (e, t) => e.map((e) => ({
	option: e,
	text: qu(t(e).map(Ku).filter(Boolean).join(" "))
})), Yu = (e, t) => e.filter((e) => !t || e.text.includes(t)).map((e) => e.option), Xu = (e, t) => typeof e == "string" && e.length > 0 ? `Search ${e}` : t, Zu = 8, Qu = /* @__PURE__ */ new Set(/* @__PURE__ */ "belowFieldContent.belowFieldContentClassName.belowFieldContentInheritsTheme.containerClassName.density.error.errorClassName.field.form.helperClassName.helperText.hideLabel.innerRef.label.labelClassName.messageClassName.meta.optionLeadingIconByValue.optionDescriptionByValue.reserveMessageSpace.renderSelectedLabel.searchPlaceholder.noMatchesMessage.emptyMessage.optionSearchTextByValue.optionLabelByValue.buttonRef.onOpenChange.popupAction.searchThreshold.searchable.selectClassName.skeleton.validation.validationMode.variant".split(".")), $u = (e) => e ? Object.fromEntries(Object.entries(e).filter(([e]) => !Qu.has(e))) : {}, ed = {
	container: wa.container,
	layout: {
		labelOffset: "left-0",
		compactLabelOffset: "left-0",
		selectSpacing: ka.spacing.select,
		hiddenSelectSpacing: ka.spacing.hiddenSelect,
		selectSpacingCompact: ka.spacing.selectCompact,
		hiddenSelectSpacingCompact: ka.spacing.hiddenSelectCompact
	},
	control: {
		base: [
			Ba,
			"flex items-center text-left",
			"cursor-pointer",
			ji
		].join(" "),
		disabled: "cursor-not-allowed",
		display: "block min-w-0 flex-1 overflow-hidden text-ellipsis whitespace-nowrap"
	},
	nativeSelect: {
		base: [
			Ba,
			"appearance-none cursor-pointer",
			ji
		].join(" "),
		multiple: "appearance-auto cursor-default min-h-32",
		option: "[&>option]:bg-[var(--pc-resolved-theme-surface)] [&>option]:text-[var(--pc-resolved-theme-foreground)]",
		hidden: "sr-only"
	},
	adornment: {
		base: Ea.base,
		disabled: "text-[var(--pc-color-input-disabled-foreground,var(--pc-color-input-icon,var(--pc-color-foreground-muted)))]"
	},
	dropdown: {
		content: "flex flex-col",
		list: "min-h-0 overflow-y-auto overscroll-y-contain py-1",
		empty: "px-3 py-3 text-sm text-[var(--pc-color-foreground-muted)]",
		optionSelectedIcon: "shrink-0 text-[var(--pc-resolved-theme-foreground)]"
	},
	message: {
		error: Ta.error,
		helper: Ta.helper
	},
	inner: `${Da} min-w-0`
}, td = (e) => typeof e == "string" || typeof e == "number" || typeof e == "boolean" ? String(e) : null, nd = (e) => {
	if (e == null) return [];
	if (Array.isArray(e)) return e.map(td).filter((e) => e !== null).filter((e) => e.length > 0);
	let t = td(e);
	return t === null || t.length === 0 ? [] : [t];
}, rd = (e) => {
	if (e == null) return;
	if (Array.isArray(e)) {
		let [t] = e;
		if (t === void 0) return;
		let n = td(t);
		return n === null ? void 0 : n;
	}
	let t = td(e);
	return t === null ? void 0 : t;
}, id = (e) => {
	let t = [], n = !0, r = (e) => {
		if (e == null || typeof e == "boolean") return;
		if (Array.isArray(e)) {
			e.forEach(r);
			return;
		}
		if (typeof e == "string") {
			if (e.trim().length === 0) return;
			n = !1;
			return;
		}
		if (typeof e == "number" || !Wt(e)) {
			n = !1;
			return;
		}
		if (e.type === Bt) {
			let t = e.props;
			r(t.children);
			return;
		}
		if (e.type !== "option") {
			n = !1;
			return;
		}
		let i = e.props;
		t.push({
			value: td(i.value) ?? "",
			label: i.children ?? "",
			disabled: !!i.disabled,
			hidden: !!i.hidden
		});
	};
	return r(e), {
		options: t,
		supportsCustomSingle: n
	};
}, ad = (e) => ({
	target: e,
	currentTarget: e,
	type: "change",
	timeStamp: Date.now(),
	bubbles: !0,
	cancelable: !0,
	defaultPrevented: !1,
	eventPhase: 3,
	isTrusted: !1,
	nativeEvent: typeof Event == "function" ? new Event("change", { bubbles: !0 }) : void 0,
	preventDefault: () => void 0,
	isDefaultPrevented: () => !1,
	stopPropagation: () => void 0,
	isPropagationStopped: () => !1,
	persist: () => void 0
}), od = (e) => ({
	target: e,
	currentTarget: e,
	type: "blur",
	timeStamp: Date.now(),
	bubbles: !1,
	cancelable: !1,
	defaultPrevented: !1,
	eventPhase: 3,
	isTrusted: !1,
	nativeEvent: typeof FocusEvent == "function" ? new FocusEvent("blur") : void 0,
	relatedTarget: typeof document == "object" ? document.activeElement : null,
	preventDefault: () => void 0,
	isDefaultPrevented: () => !1,
	stopPropagation: () => void 0,
	isPropagationStopped: () => !1,
	persist: () => void 0
}), sd = Ut(function({ variant: e, label: t, hideLabel: n, helperText: r, belowFieldContent: i, belowFieldContentClassName: a, belowFieldContentInheritsTheme: o = !0, error: s, containerClassName: c, className: l, selectClassName: u, labelClassName: d, messageClassName: f, helperClassName: p, errorClassName: m, field: h, meta: g, form: _, innerRef: v, onChange: y, onBlur: b, validation: x, validationMode: S = "internal", required: C, id: w, name: T, value: E, defaultValue: D, leadingAdornment: O, clearable: k = !1, clearLabel: A = "Clear", clearValue: j = "", trailingAdornment: M, leadingAdornmentClassName: N, trailingAdornmentClassName: P, children: ee, density: te = "default", appearance: F = "field", reserveMessageSpace: I, skeleton: L = !1, searchable: R = "auto", searchThreshold: z = Zu, searchPlaceholder: ne = "Search options", noMatchesMessage: re = "No options match your search.", emptyMessage: B = "No options are available.", optionSearchTextByValue: V, optionLabelByValue: H, buttonRef: U, onOpenChange: W, popupAction: ie, optionLeadingIconByValue: ae, optionDescriptionByValue: G, renderSelectedLabel: oe, ...se }, ce) {
	let le = typeof _ == "string" ? void 0 : _, ue = typeof _ == "string" ? _ : void 0, [de, fe] = Zt(), { inputId: pe, resolvedName: me, handleChange: he, handleBlur: ge, errorContent: _e, helperContent: K, sharedProps: ve, mergedRef: ye, resolvedValue: be } = jo({
		forwardedRef: ce,
		field: h,
		meta: g,
		form: le,
		innerRef: v,
		id: w,
		name: T,
		value: E,
		defaultValue: D,
		explicitError: s ?? de,
		helperText: r,
		onChange: y,
		onBlur: b
	}), { isGrouped: xe, reserveChildMessageSpace: Se, suppressChildMessages: Ce } = Wo(), q = xe && Ce, we = _e, Te = q ? void 0 : _e, Ee = q ? void 0 : K, De = !!se.multiple, J = !L && (!!we || se["aria-invalid"] === !0 || se["aria-invalid"] === "true"), { dataTheme: Oe } = as({
		variant: e,
		hasError: J
	}), ke = Q((e) => {
		fe(e);
	}, []), Ae = Object.prototype.hasOwnProperty.call(ve, "value"), je = Object.prototype.hasOwnProperty.call(ve, "defaultValue"), Ne = Ae ? ve.value : void 0, Pe = je ? ve.defaultValue : D, { options: Fe, supportsCustomSingle: Ie } = Yt(() => id(ee), [ee]), Le = pe, Re = `${Le}-label`, ze = `${Le}-listbox`, Be = `${Le}-native`, Ve = Yt(() => rd(Ne), [Ne]), He = Yt(() => rd(Pe), [Pe]), Ue = Yt(() => nd(Pe), [Pe]), We = Yt(() => nd(Ne), [Ne]), Ge = Fe[0]?.value ?? "", Ke = Ae ? Ve ?? Ge : He ?? Ge, [qe, Je] = Zt(() => Ae ? We : Ue), [Xe, Ze] = Zt(() => Ke), [Qe, et] = Zt(!1), [tt, nt] = Zt(""), rt = Xt(/* @__PURE__ */ new Map());
	Kt(() => {
		let e = rt.current;
		return () => {
			for (let t of e.keys()) window.cancelAnimationFrame(t);
			e.clear();
		};
	}, []);
	let it = Ae ? Ve ?? Ge : Xe, at = We;
	Ae || (at = De ? qe : nd(it));
	let ot = Q((e) => e.currentTarget.multiple ? Array.from(e.currentTarget.selectedOptions).map((e) => e.value) : e.currentTarget.value, []), st = Q((e) => De && Array.isArray(e) ? e.join(",") : e, [De]), ct;
	ct = De ? Ae ? be : qe : it;
	let { onChange: lt, onBlur: ut, normalizedValidation: dt, prepareValidationReset: ft } = Mo({
		value: ct,
		required: S !== "external" && C,
		validation: S === "external" ? void 0 : x,
		validationMode: S === "external" ? "external" : "local",
		metaTouched: g?.touched,
		submitCount: le?.submitCount,
		resolvedName: me,
		setFieldError: le?.setFieldError,
		handleChange: he,
		handleBlur: ge,
		setManagedError: ke,
		getValueFromChangeEvent: ot,
		getValueFromBlurEvent: ot,
		normalizeValue: st
	}), pt = Xt(null), mt = Xt(null), ht = Xt(null), gt = Q((e) => {
		pt.current = e, ye(e);
	}, [ye]), _t = Q((e) => {
		ht.current = e, To(U, e);
	}, [U]), vt = De || typeof se.size == "number" && se.size > 1 || !Ie, yt = Xt({
		hasValueProp: Ae,
		isMultiple: De,
		currentSelection: at,
		currentSingleValue: it,
		prepareValidationReset: ft
	});
	Jt(() => {
		yt.current = {
			hasValueProp: Ae,
			isMultiple: De,
			currentSelection: at,
			currentSingleValue: it,
			prepareValidationReset: ft
		};
	}, [
		at,
		it,
		Ae,
		De,
		ft
	]), Kt(() => {
		let e = pt.current, t = e?.form;
		if (!e || !t) return;
		let n, r = (t) => {
			for (let e of rt.current.values()) e.push(t);
			clearTimeout(n);
			let r = yt.current.prepareValidationReset();
			n = setTimeout(() => {
				if (t.defaultPrevented) return;
				let n = yt.current;
				if (n.hasValueProp) for (let t of Array.from(e.options)) t.selected = n.isMultiple ? n.currentSelection.includes(t.value) : t.value === n.currentSingleValue;
				else Je(Array.from(e.selectedOptions, (e) => e.value)), Ze(e.value);
				nt(""), et(!1), r();
			}, 0);
		};
		return t.addEventListener("reset", r), () => {
			clearTimeout(n), t.removeEventListener("reset", r);
		};
	}, [
		ue,
		vt,
		L
	]);
	let bt = Xt(!1);
	Kt(() => {
		bt.current !== Qe && (bt.current = Qe, W?.(Qe));
	}, [Qe, W]);
	let xt = Math.max(0, z), St = !vt && (R === !0 || !!ie || R !== !1 && Fe.length >= xt), Ct = St ? qu(tt) : "", wt = Yt(() => Fe.flatMap((e, t) => e.hidden ? [] : [{
		option: e,
		index: t
	}]), [Fe]), Tt = Yt(() => Ju(wt, ({ option: e }) => [
		e.value,
		e.label,
		G?.[e.value],
		V?.[e.value]
	]), [
		wt,
		G,
		V
	]), Et = Yt(() => Ct ? Yu(Tt, Ct) : wt, [
		wt,
		Ct,
		Tt
	]), Dt = Q(() => {
		let e = pt.current;
		if (!e) return;
		let t = e;
		if (t.focus?.(), !e.multiple) {
			try {
				t.showPicker?.();
				return;
			} catch {}
			t.click?.();
		}
	}, []), { hideLabel: Ot } = Vo(), kt = t ?? me ?? "", At = qo(kt), jt = n ?? (xe ? !0 : Ot) ?? !1, Mt = I ?? (xe && !Se ? !1 : void 0), Y = !jt && (typeof t != "string" || t.length !== 0), X = te === "compact", Nt = (() => {
		let e = se["aria-label"] ?? ve["aria-label"];
		return typeof e == "string" ? e : void 0;
	})(), Pt = (() => {
		let e = se["aria-labelledby"] ?? ve["aria-labelledby"];
		return typeof e == "string" && e.trim().length > 0 ? e.trim() : void 0;
	})(), Ft = jt && typeof kt == "string" && kt.length > 0 && Pt === void 0 ? Nt ?? kt : Nt, It = Fe.find((e) => e.value === it) ?? (Fe.length > 0 ? Fe[0] : null), Lt = It === null ? "" : H?.[It.value] ?? It.label, Rt = It === null ? null : ae?.[It.value], zt = qo(Lt), Z = !!It?.hidden && !it, Bt = Yt(() => Fe.filter((e) => !e.disabled).map((e) => e.value), [Fe]), Vt = Yt(() => Et.filter((e) => !e.option.disabled).map((e) => e.option.value), [Et]), Ht = Yt(() => Et.map(({ option: e }) => ({
		...e,
		label: H?.[e.value] ?? e.label,
		leading: ae?.[e.value],
		description: G?.[e.value]
	})), [
		G,
		H,
		ae,
		Et
	]), Ut = Ql(Ht, Vt, St && Fe.length >= 200), Wt = () => {
		et(!1), nt("");
	}, Gt = () => {
		Qe || vt || se.disabled || (nt(""), et(!0));
	}, qt = (e) => {
		if (e.disabled) return;
		let t = pt.current;
		t && (Ae || Ze(e.value), Co(t, e.value), lt(ad(t)), et(!1), ht.current?.focus());
	}, Qt = (e) => {
		if (e.target instanceof Element && e.target.closest("[data-slot=select-clear-button]") || se.disabled) return;
		if (vt) {
			let t = pt.current;
			if (!t) return;
			let n = e.target;
			if (n && t.contains(n)) return;
			e.preventDefault(), Dt();
			return;
		}
		let t = ht.current;
		if (!t) return;
		let n = e.target;
		n && t.contains(n) || (e.preventDefault(), t.focus(), Qe || Gt());
	}, tn = Q((e) => {
		let t = e.currentTarget.multiple ? Array.from(e.currentTarget.selectedOptions).map((e) => e.value) : [e.currentTarget.value];
		Ae || (Je(t), e.currentTarget.multiple || Ze(e.currentTarget.value)), lt(e);
	}, [Ae, lt]), nn = (e) => {
		if (Gl(e) || e.key !== "Enter" || e.currentTarget.getAttribute("aria-activedescendant")) return;
		e.preventDefault(), e.preventBaseUIHandler();
		let t = Et.find((e) => !e.option.disabled)?.option;
		t && qt(t);
	}, rn = () => {
		let e = [], t = window.requestAnimationFrame(() => {
			rt.current.delete(t);
			let n = mt.current?.ownerDocument ?? (typeof document == "object" ? document : null), r = n?.activeElement ?? null, i = n?.getElementById(St ? `${ze}-dialog` : `${ze}-popup`) ?? null;
			if (r instanceof Node && (mt.current?.contains(r) || i?.contains(r))) return;
			Wt();
			let a = pt.current;
			if (!a) return;
			let o = od(a);
			e.some((e) => !e.defaultPrevented) ? ge(o) : ut(o);
		});
		rt.current.set(t, e);
	}, an = $e(X ? "[--_pc-input-message-size:12px] [--_pc-input-message-line-height:16px]" : void 0, f), on = !!se.disabled, sn = us(J, d), cn = ns({
		hideLabel: !0,
		isCompact: X,
		withLabelDefaultClassName: ed.layout.selectSpacing,
		hiddenLabelDefaultClassName: ed.layout.hiddenSelectSpacing,
		withLabelCompactClassName: ed.layout.selectSpacingCompact,
		hiddenLabelCompactClassName: ed.layout.hiddenSelectSpacingCompact
	}), ln = $e(ed.control.base, "min-h-0", cn, on ? ed.control.disabled : void 0, J ? ki : void 0, u), un = $e(ed.nativeSelect.base, "min-h-0", cn, De && ed.nativeSelect.multiple, ed.nativeSelect.option, J ? ki : void 0, u), dn = ls({
		compact: X,
		disabled: on,
		invalid: J,
		open: Qe && !vt,
		grouped: xe,
		ghost: F === "ghost",
		className: $e("cursor-pointer", l)
	}), fn = $e(ed.adornment.base, on ? ed.adornment.disabled : void 0, N), pn = M ?? (De ? null : /* @__PURE__ */ $(ds, { open: !vt && Qe })), mn = k && !on && !L && !De && it !== j ? /* @__PURE__ */ $(Me, {
		type: "button",
		variant: "neutral",
		appearance: "ghost",
		size: "xs",
		iconOnly: !0,
		label: A,
		"aria-label": `${A} ${qo(t) ?? "selection"}`,
		leadingIcon: /* @__PURE__ */ $(Io, {}),
		"data-slot": "select-clear-button",
		onClick: (e) => {
			e.stopPropagation();
			let t = pt.current;
			t && (Ae || Ze(j), Co(t, j), lt(ad(t)), et(!1), (ht.current ?? t).focus({ preventScroll: !0 }));
		}
	}) : null, hn = mn || pn ? /* @__PURE__ */ en($t, { children: [mn, pn] }) : null, gn = $e(ed.adornment.base, "text-[var(--pc-color-input-icon,var(--pc-color-foreground-muted))]", on ? ed.adornment.disabled : void 0, P), _n = Ee !== void 0 || Te !== void 0, vn = !_n && I !== !1;
	if (L) {
		let e = _n ? /* @__PURE__ */ $(ps, {
			compact: X,
			helper: Ee,
			error: Te,
			reserveSpace: !1
		}) : void 0;
		return /* @__PURE__ */ en(es, {
			baseClassName: ed.container,
			containerClassName: c,
			dataTheme: Oe,
			styles: ed.message,
			messageClassName: an,
			helperClassName: p,
			errorClassName: m,
			helper: e,
			reserveSpace: xe ? Mt !== !1 : vn,
			children: [Y && /* @__PURE__ */ $("label", {
				"data-pc-ui": "",
				id: Re,
				htmlFor: Le,
				className: sn,
				title: At,
				children: kt
			}), /* @__PURE__ */ $(Qo, { children: /* @__PURE__ */ en("div", {
				"data-pc-ui": "",
				className: dn,
				"data-disabled": on ? "true" : void 0,
				"data-skeleton": "true",
				"data-slot": xe ? "field-group-control" : "select-skeleton-shell",
				children: [
					O && /* @__PURE__ */ $("div", {
						"data-pc-ui": "",
						className: fn,
						children: /* @__PURE__ */ $(ss, { className: "h-4 w-4 rounded-full" })
					}),
					/* @__PURE__ */ $("div", {
						"data-pc-ui": "",
						className: ed.inner,
						children: /* @__PURE__ */ $("div", {
							"data-pc-ui": "",
							"aria-hidden": "true",
							className: $e(ln, "flex items-center text-transparent select-none"),
							children: /* @__PURE__ */ $(ss, { className: "h-3.5 w-3/5 rounded-full" })
						})
					}),
					hn && /* @__PURE__ */ $("div", {
						"data-pc-ui": "",
						className: gn,
						children: /* @__PURE__ */ $(ss, { className: "h-4 w-4 rounded-full" })
					})
				]
			}) })]
		});
	}
	let yn = dt?.required?.value ?? C, bn = $u(se), xn = {
		...bn,
		...ve,
		form: ue,
		id: Le,
		ref: gt,
		className: un
	}, Sn = `${pe}-message`, Cn = [bn["aria-describedby"], Te || Ee ? Sn : void 0].filter(Boolean).join(" ") || void 0;
	xn["aria-describedby"] = Cn, Ft === void 0 ? Pt === void 0 ? Y && (xn["aria-labelledby"] = Re) : xn["aria-labelledby"] = Pt : xn["aria-label"] = Ft, xn.onChange = tn, xn.onBlur = ut, yn && (xn.required = !0, xn["aria-required"] = !0), J && (xn["aria-invalid"] = !0), De ? Ae ? xn.value = at : xn.defaultValue = Ue : Ae ? xn.value = it : xn.defaultValue = He;
	let wn = {
		...bn,
		id: Be,
		form: ue,
		name: me,
		className: ed.nativeSelect.hidden,
		tabIndex: -1,
		disabled: on,
		required: yn,
		...Ae ? { value: it } : { defaultValue: He },
		onChange: tn
	};
	wn["aria-hidden"] = !0;
	let Tn = (() => {
		if (Ft === void 0) return Pt ?? (Y ? Re : void 0);
	})(), En = !St && (Et.length > 0 ? Et.map(({ option: e, index: t }) => {
		let n = e.value === it;
		return /* @__PURE__ */ $(Gu, {
			value: e.value,
			disabled: e.disabled,
			label: H?.[e.value] ?? e.label,
			leading: ae?.[e.value],
			description: G?.[e.value],
			trailing: n && /* @__PURE__ */ $("span", {
				"data-pc-ui": "",
				className: ed.dropdown.optionSelectedIcon,
				children: /* @__PURE__ */ $(Ye, {})
			})
		}, `${e.value}-${String(t)}`);
	}) : /* @__PURE__ */ $("div", {
		"data-pc-ui": "",
		className: ed.dropdown.empty,
		children: "No options are available."
	})), Dn = St ? Hl : Uu, On = /* @__PURE__ */ en($t, { children: [
		/* @__PURE__ */ en(es, {
			baseClassName: ed.container,
			containerClassName: c,
			belowFieldContent: i,
			belowFieldContentClassName: a,
			belowFieldContentInheritsTheme: o,
			dataTheme: Oe,
			styles: ed.message,
			messageClassName: an,
			helperClassName: p,
			errorClassName: m,
			messageId: Sn,
			error: Te,
			helper: Ee,
			reserveSpace: Mt !== !1,
			children: [Y && /* @__PURE__ */ $("label", {
				"data-pc-ui": "",
				id: Re,
				htmlFor: Le,
				className: sn,
				title: At,
				children: kt
			}), /* @__PURE__ */ $(Qo, { children: /* @__PURE__ */ en("div", {
				"data-pc-ui": "",
				ref: mt,
				className: dn,
				"data-disabled": on ? "true" : void 0,
				onMouseDown: Qt,
				"data-slot": xe ? "field-group-control" : "select-shell",
				"data-pc-appearance": F === "ghost" && !J && !xe ? F : void 0,
				children: [
					O && /* @__PURE__ */ $("div", {
						"data-pc-ui": "",
						className: fn,
						children: O
					}),
					/* @__PURE__ */ $("div", {
						"data-pc-ui": "",
						className: ed.inner,
						children: vt ? /* @__PURE__ */ $("select", {
							"data-pc-ui": "",
							...xn,
							children: ee
						}) : /* @__PURE__ */ en($t, { children: [/* @__PURE__ */ $("select", {
							"data-pc-ui": "",
							ref: gt,
							...wn,
							children: ee
						}), /* @__PURE__ */ en(Dn, {
							"data-pc-ui": "",
							id: Le,
							ref: _t,
							type: "button",
							role: "combobox",
							"aria-expanded": Qe,
							"aria-controls": St ? `${ze}-dialog` : ze,
							"aria-haspopup": St ? "dialog" : "listbox",
							"aria-describedby": Cn,
							"aria-invalid": J ? !0 : void 0,
							"aria-required": yn ? !0 : void 0,
							"aria-label": Ft,
							"aria-labelledby": Tn,
							disabled: on,
							autoFocus: se.autoFocus,
							className: ln,
							onBlur: rn,
							children: [Rt && /* @__PURE__ */ $("span", {
								"data-pc-ui": "",
								"aria-hidden": "true",
								className: "mr-2 flex shrink-0 items-center",
								children: Rt
							}), /* @__PURE__ */ $("span", {
								"data-pc-ui": "",
								"data-slot": Z ? "select-placeholder" : "select-value",
								className: $e(ed.control.display, Z && "text-[var(--pc-color-input-placeholder,var(--pc-color-foreground-muted))]"),
								title: zt,
								children: It && oe ? oe(It.value, Lt) : Lt
							})]
						})] })
					}),
					hn && /* @__PURE__ */ $("div", {
						"data-pc-ui": "",
						className: gn,
						children: hn
					})
				]
			}) })]
		}),
		!vt && St && /* @__PURE__ */ $(Kl, {
			id: `${ze}-dialog`,
			anchorRef: mt,
			open: Qe,
			onClose: Wt,
			dialog: !0,
			labelledBy: Y ? Re : void 0,
			ariaLabel: Ft,
			children: /* @__PURE__ */ en("div", {
				"data-pc-ui": "",
				className: "flex min-h-0 flex-col",
				children: [
					/* @__PURE__ */ $(Jl, {
						query: tt,
						onKeyDown: nn,
						placeholder: ne,
						ariaLabel: Xu(kt, "Search options")
					}),
					/* @__PURE__ */ $($l, {
						id: ze,
						"aria-labelledby": Y ? Re : void 0,
						"aria-label": Ft,
						className: ed.dropdown.list,
						options: Ht,
						selected: (e) => e === it,
						empty: Ct ? re : B,
						choiceWindow: Ut
					}),
					ie && /* @__PURE__ */ $("div", {
						"data-pc-ui": "",
						"data-slot": "select-popup-action",
						className: "shrink-0 border-t border-[var(--pc-color-border)] p-1",
						children: /* @__PURE__ */ $(Me, {
							variant: "neutral",
							appearance: "ghost",
							size: "sm",
							fullWidth: !0,
							alignment: "start",
							label: ie.label,
							leadingIcon: ie.leadingIcon,
							disabled: ie.disabled,
							onClick: () => {
								Wt(), ht.current?.focus({ preventScroll: !0 }), ie.onSelect();
							}
						})
					})
				]
			})
		}),
		!vt && !St && /* @__PURE__ */ $(Wu, {
			id: ze,
			labelledBy: Y ? Re : void 0,
			ariaLabel: Ft,
			anchorRef: mt,
			open: Qe,
			onClose: Wt,
			children: /* @__PURE__ */ $("div", {
				"data-pc-ui": "",
				className: ed.dropdown.content,
				children: En
			})
		})
	] });
	return !St && !vt ? /* @__PURE__ */ $(Hu, {
		value: it,
		open: Qe,
		modal: !1,
		disabled: on,
		onOpenChange: (e) => {
			e ? Gt() : Wt();
		},
		onValueChange: (e) => {
			let t = Fe.find((t) => t.value === e);
			t && qt(t);
		},
		children: On
	}) : /* @__PURE__ */ $(zl, {
		modal: !1,
		open: Qe,
		onOpenChange: (e) => {
			e ? Gt() : Wt();
		},
		value: it,
		onValueChange: (e) => {
			let t = Fe.find((t) => t.value === e);
			t && qt(t);
		},
		inputValue: tt,
		onInputValueChange: (e, t) => {
			t.reason === "input-change" && nt(e);
		},
		items: Bt,
		filteredItems: Vt,
		virtualized: Ut.enabled,
		onItemHighlighted: Ut.onItemHighlighted,
		filter: null,
		autoHighlight: !0,
		disabled: vt || on,
		children: On
	});
});
sd.displayName = "Select", Ko(sd), Yo(sd);
export { Ro as $, vi as $t, $s as A, wr as An, Ra as At, rs as B, cn as Bn, Mi as Bt, vc as C, _r as Cn, Na as Ct, rc as D, xr as Dn, ja as Dt, ac as E, vr as En, Aa as Et, us as F, $n as Fn, Ba as Ft, Yo as G, wi as Gt, ns as H, an as Hn, ji as Ht, ls as I, Qn as In, Va as It, Uo as J, Ai as Jt, qo as K, Ci as Kt, cs as L, kn as Ln, Ha as Lt, fs as M, ur as Mn, Ia as Mt, ps as N, lr as Nn, La as Nt, nc as O, br as On, Ta as Ot, ds as P, cr as Pn, Wa as Pt, Lo as Q, gi as Qt, ss as R, Sn as Rn, Fi as Rt, yc as S, gr as Sn, Fa as St, sc as T, yr as Tn, Da as Tt, es as U, yi as Ut, is as V, un as Vn, hi as Vt, Qo as W, Ei as Wt, Bo as X, Ri as Xt, Wo as Y, ki as Yt, Vo as Z, Ni as Zt, zl as _, Hr as _n, Ua as _t, Ku as a, Pi as an, jo as at, Gl as b, Dr as bn, wa as bt, lu as c, ui as cn, go as ct, Yl as d, fi as dn, io as dt, xi as en, Io as et, Wl as f, di as fn, Ja as ft, $l as g, Wr as gn, Ga as gt, Kl as h, Kr as hn, Ka as ht, Yu as i, Di as in, Mo as it, Bs as j, pr as jn, za as jt, Xs as k, Cr as kn, Ma as kt, su as l, ti as ln, po as lt, Bl as m, Jr as mn, Ya as mt, Ju as n, Oi as nn, Do as nt, Eu as o, pi as on, yo as ot, Ul as p, Yr as pn, qa as pt, Ko as q, Ii as qt, qu as r, _i as rn, Fo as rt, Cu as s, Xr as sn, Co as st, sd as t, Si as tn, To as tt, Xl as u, si as un, lo as ut, Jl as v, Br as vn, Ea as vt, cc as w, mr as wn, Pa as wt, Ql as x, hr as xn, ka as xt, Hl as y, Rr as yn, Oa as yt, as as z, vn as zn, Li as zt };
