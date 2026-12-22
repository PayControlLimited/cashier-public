/* CASHIER_CORE_CRYPTO_SELECT=0 */
import { Mt as e, jt as t } from "./purchase-B-WxXpO3.js";
import { $ as n, $t as r, Ai as i, At as a, B as o, Br as s, Bt as c, C as l, Cn as u, Cr as d, Ct as f, Di as p, En as m, Er as h, Fr as g, Ft as _, Gn as v, Gt as y, Hn as b, Ii as x, Ir as S, K as C, Kr as w, Kt as T, Li as E, Mi as D, Mr as O, Mt as ee, Ni as te, Nn as ne, Nr as k, Nt as A, Oi as j, Pi as M, Pt as N, Q as re, Qn as ie, Ri as P, Rr as F, Rt as ae, Si as oe, Sn as I, Sr as L, Ti as R, Tn as se, Tr as z, Un as B, Ut as ce, V as le, Vr as ue, Vt as de, Wn as fe, Wt as pe, X as me, Xt as he, Y as ge, Yr as _e, Z as et, _n as tt, _t as nt, at as rt, bi as it, bn as V, bt as H, di as U, en as at, et as ot, fr as st, ft as ct, gn as lt, gt as ut, hn as dt, i as ft, ii as pt, it as mt, jn as ht, jt as gt, ki as W, kn as _t, kr as G, kt as en, n as tn, nn, nt as rn, on as an, or as on, ot as sn, qr as K, qt as cn, r as ln, ri as un, rn as dn, rt as fn, st as pn, t as mn, tt as hn, vn as gn, vt as _n, wi as q, wn as er, wr as tr, wt as nr, x as rr, xn as ir, xt as ar, yi as or, yn as sr, yt as cr, z as lr, zi as ur, zr as dr, zt as fr } from "./useCopyToClipboard-BWwe7RKP.js";
import { a as pr } from "./uiTheme-DR0kLFuk.js";
import * as J from "react";
import { Suspense as mr, createContext as hr, createElement as gr, forwardRef as _r, lazy as ei, useCallback as Y, useContext as ti, useEffect as ni, useId as ri, useLayoutEffect as ii, useMemo as ai, useRef as oi, useState as si, useSyncExternalStore as ci } from "react";
import { Fragment as li, jsx as X, jsxs as Z } from "react/jsx-runtime";
import * as ui from "react-dom";
// ../field-rules/src/fieldOverrides.ts
var di = /* @__PURE__ */ new Set([
	"	",
	"\n",
	"\v",
	"\f",
	"\r",
	" "
]), fi = (e) => {
	let t = 0, n = e.length;
	for (; t < n && di.has(e[t]);) t += 1;
	for (; n > t && di.has(e[n - 1]);) --n;
	return e.slice(t, n);
}, pi = (e) => typeof e == "string" ? fi(e) : typeof e == "boolean" ? String(e) : typeof e == "number" && Number.isFinite(e) ? fi(String(e)) : "", mi = (e) => e instanceof Error ? e.message : String(e), hi = (e, { onInvalidPattern: t } = {}) => {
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
			t?.(i, mi(e));
		}
	}
	return n;
}, gi = (e, t) => {
	let n = {};
	for (let { fieldId: r, guard: i, set: a } of e) {
		let e = pi(t[r]);
		e.length !== 0 && (Array.from(e).length > 512 || i.test(e) && (a.rule && (n.rule = a.rule), a.required && (n.required = a.required), a.hidden !== void 0 && (n.hidden = a.hidden)));
	}
	return n;
}, _i = (e, t, n) => {
	if (!e.overrides || e.overrides.length === 0) return e;
	let { overrides: r, ...i } = e, a = i, { rule: o, required: s, hidden: c } = gi(t, n);
	return o === void 0 && s === void 0 && c === void 0 || ((o !== void 0 || s !== void 0) && (a.validation = {
		...e.validation,
		...o === void 0 ? {} : { rules: [o] },
		...s === void 0 ? {} : { required: s }
	}), c !== void 0 && (a.hidden = c)), a;
}, ea = "This field is required", ta = "Invalid value", na = (e, t = {}) => {
	if (!/^(0[1-9]|1[0-2])[0-9]{2}$/.test(e)) return !1;
	let n = t.maxFutureYears ?? 19;
	if (!Number.isInteger(n) || n < 0 || n > 49) return !1;
	let r = t.now ?? /* @__PURE__ */ new Date();
	if (!Number.isFinite(r.getTime())) return !1;
	let i = r.getUTCFullYear() % 100, a = r.getUTCMonth() + 1, o = Number(e.slice(0, 2)), s = (Number(e.slice(2, 4)) - i + 100) % 100;
	return !(s > n || s === 0 && o < a || s === n && o > a);
}, ra = (e, t) => typeof e == "string" && e.trim().length > 0 ? e : t, ia = (e) => {
	if (!e || e.length === 0) return [];
	let t = [];
	for (let n of e) {
		let { pattern: e } = n;
		if (typeof e == "string" && e.length !== 0) try {
			t.push({
				pattern: e,
				regex: new RegExp(e),
				message: ra(n.invalidMessage, ta)
			});
		} catch (t) {
			if (process.env.NODE_ENV !== "production") {
				let n = t instanceof Error ? t.message : String(t);
				console.warn("[validation] Unable to compile RegExp for pattern \"%s\": %s", e, n);
			}
		}
	}
	return t;
}, aa = (e, { forceRequired: t = !1 } = {}) => {
	let n = t || !!e?.required?.value, r = ia(e?.rules), i = !!e?.iban?.value, a = e?.expiryDate, o = a?.value === !0;
	if (!n && r.length === 0 && !i && !o) return;
	let s = n ? {
		value: !0,
		invalidMessage: ra(e?.required?.invalidMessage, ea)
	} : void 0, c = i ? {
		value: !0,
		invalidMessage: ra(e?.iban?.invalidMessage, ta)
	} : void 0, l = a?.value === !0 ? {
		value: !0,
		maxFutureYears: a.maxFutureYears ?? 19,
		invalidMessage: ra(a.invalidMessage, ta)
	} : void 0;
	return {
		...s ? { required: s } : {},
		...c ? { iban: c } : {},
		...l ? { expiryDate: l } : {},
		...r.length > 0 ? { rules: r } : {}
	};
}, oa = (n, r) => {
	let i = aa(n, r), a = !!i?.required, o = i?.required?.invalidMessage ?? ea, s = !!i?.iban?.value, c = i?.iban?.invalidMessage ?? ta, l = i?.expiryDate;
	return {
		config: i,
		evaluate: (n, u) => {
			let d = !!u?.includeRequired;
			if (n == null) return d && a ? o : void 0;
			let f = null;
			if (typeof n == "string" ? f = n : (typeof n == "number" || typeof n == "boolean") && (f = String(n)), f === null || fi(f).length === 0) return d && a ? o : void 0;
			if (Array.from(f).length > 512) return i?.rules?.[0]?.message ?? ta;
			let p = s ? e(f) : f;
			for (let { regex: e, message: t } of i?.rules ?? []) if (!e.test(p)) return t;
			if (s && !t(f)) return c;
			if (l && !na(f, {
				now: r?.now?.(),
				maxFutureYears: l.maxFutureYears
			})) return l.invalidMessage;
		}
	};
};
// ../../node_modules/@base-ui/utils/useControlled.mjs
function sa({ controlled: e, default: t, name: n, state: r = "value" }) {
	let { current: i } = J.useRef(e !== void 0), [a, o] = J.useState(t), s = i && e !== void 0 ? e : a;
	if (process.env.NODE_ENV !== "production") {
		J.useEffect(() => {
			i !== (e !== void 0) && p([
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
		let { current: a } = J.useRef(t);
		J.useEffect(() => {
			!i && ca(a) !== ca(t) && p([`A component is changing the default ${r} state of an uncontrolled ${n} after being initialized. To suppress this warning opt to use a controlled ${n}.`].join("\n"));
		}, [t]);
	}
	return [s, J.useCallback((e) => {
		i || o(e);
	}, [])];
}
function ca(e) {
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
var la = /*#__PURE__*/ J.createContext({
	register: () => {},
	unregister: () => {},
	subscribeMapChange: () => () => {},
	nextIndexRef: { current: 0 }
});
process.env.NODE_ENV !== "production" && (la.displayName = "CompositeListContext");
// ../../node_modules/@base-ui/react/internals/composite/list/CompositeList.mjs
function ua(e) {
	let { children: t, elementsRef: n, labelsRef: r, onMapChange: i } = e, a = R(i), [, o] = J.useState(!1), s = P(fa).current, c = P(da).current, l = J.useRef(0), u = J.useRef(!0), d = J.useRef(null), f = J.useRef(null), p = R(() => {
		u.current || (u.current = !0, o((e) => !e));
	}), m = R((e, t) => {
		c.set(e, t), p();
	}), h = R((e) => {
		c.delete(e), p();
	}), g = R((e) => {
		let t = /* @__PURE__ */ new Map();
		return n.current.length = 0, r && (r.current.length = 0), e.forEach((e) => {
			t.set(e.element, {
				...e.registration.metadata ?? {},
				index: e.index
			}), n.current[e.index] = e.element, r && (r.current[e.index] = e.registration.label === void 0 ? e.registration.textRef?.current?.textContent ?? e.element.textContent : e.registration.label);
		}), l.current = n.current.length, t;
	});
	function _(e) {
		if (f.current?.disconnect(), f.current = null, typeof MutationObserver != "function" || e.length < 2) return;
		let t = new MutationObserver((n) => {
			if (!ha(n)) return;
			let r = null;
			for (let n of e) if (n.isConnected) {
				if (r && ga(r, n) > 0) {
					t.disconnect(), p();
					return;
				}
				r = n;
			}
		});
		f.current = t;
		let n = /* @__PURE__ */ new Set();
		for (let t = 1; t < e.length; t += 1) {
			let r = ma(e[t - 1], e[t]);
			r && n.add(r);
		}
		n.forEach((e) => t.observe(e, { childList: !0 }));
	}
	let v = R(() => {
		let [e, t] = pa(c), n = g(e), r = d.current, i = !r || r.length !== e.length || e.some((e, t) => {
			let n = r[t];
			return e.index !== n.index || e.element !== n.element || e.registration.index !== n.registration.index || e.registration.metadata !== n.registration.metadata;
		});
		_(t), d.current = e, u.current = !1, i && (s.forEach((e) => e(n)), a(n));
	});
	q(() => (!u.current && d.current && g(d.current), () => {
		n.current = [], r && (r.current = []);
	}), [
		n,
		r,
		g
	]), q(() => {
		u.current && v();
	}), q(() => () => {
		f.current?.disconnect(), u.current = !0;
	}, []);
	let y = R((e) => (s.add(e), () => {
		s.delete(e);
	})), b = J.useMemo(() => ({
		register: m,
		unregister: h,
		subscribeMapChange: y,
		nextIndexRef: l
	}), [
		m,
		h,
		y,
		l
	]);
	return /*#__PURE__*/ X(la.Provider, {
		value: b,
		children: t
	});
}
function da() {
	return /* @__PURE__ */ new Map();
}
function fa() {
	return /* @__PURE__ */ new Set();
}
function pa(e) {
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
	return r.sort((e, t) => ga(e.element, t.element)), r.forEach((e) => {
		for (; t.has(i);) i += 1;
		e.index = i, n.push(e), i += 1;
	}), t.size > 0 && n.sort((e, t) => e.index - t.index), [n, r.map((e) => e.element)];
}
function ma(e, t) {
	let n = e.parentElement;
	for (; n && !n.contains(t);) n = n.parentElement;
	return n;
}
function ha(e) {
	for (let t of e) for (let e = 0; e < t.removedNodes.length; e += 1) if (t.removedNodes[e].isConnected) return !0;
	return !1;
}
function ga(e, t) {
	return e.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;
}
// ../../node_modules/@base-ui/react/internals/composite/list/useCompositeListItem.mjs
function _a(e = {}) {
	let { guess: t, label: n, metadata: r, textRef: i, index: a } = e, { register: o, unregister: s, subscribeMapChange: c, nextIndexRef: l } = J.useContext(la), u = J.useRef(-1), [d, f] = J.useState(a == null && t ? () => {
		if (u.current === -1) {
			let e = l.current;
			l.current += 1, u.current = e;
		}
		return u.current;
	} : -1), p = a ?? d, m = J.useRef(null), h = J.useCallback((e) => {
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
	return q(() => {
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
var eo = 0;
function to(e, t = {}) {
	let { preventScroll: n = !1, sync: r = !1, shouldFocus: i } = t;
	cancelAnimationFrame(eo);
	function a() {
		(!i || i()) && e?.focus({ preventScroll: n });
	}
	if (r) return a(), M;
	let o = requestAnimationFrame(a);
	return eo = o, () => {
		eo === o && (cancelAnimationFrame(o), eo = 0);
	};
}
// ../../node_modules/@base-ui/react/floating-ui-react/utils/markOthers.mjs
var no = {
	inert: /* @__PURE__ */ new WeakMap(),
	"aria-hidden": /* @__PURE__ */ new WeakMap()
}, ro = "data-base-ui-inert", io = {
	inert: /* @__PURE__ */ new WeakSet(),
	"aria-hidden": /* @__PURE__ */ new WeakSet()
}, ao = /* @__PURE__ */ new WeakMap(), oo = 0;
function so(e) {
	return e ? ue(e) ? e.host : so(e.parentNode) : null;
}
var co = (e, t) => t.map((t) => {
	if (e.contains(t)) return t;
	let n = so(t);
	return e.contains(n) ? n : null;
}).filter((e) => e != null), lo = (e) => {
	let t = /* @__PURE__ */ new Set();
	return e.forEach((e) => {
		let n = e;
		for (; n && !t.has(n);) t.add(n), n = n.parentNode;
	}), t;
}, uo = (e, t, n) => {
	let r = [], i = (e) => {
		e && !n.has(e) && Array.from(e.children).forEach((e) => {
			k(e) !== "script" && (t.has(e) ? i(e) : r.push(e));
		});
	};
	return i(e), r;
};
function fo(e, t, n, r, { mark: i = !0 }) {
	let a = null;
	r ? a = "inert" : n && (a = "aria-hidden");
	let o = null, s = null, c = co(t, e), l = i ? uo(t, lo(c), new Set(c)) : [], u = [], d = [];
	if (a) {
		let e = no[a], n = function(e) {
			return io[e];
		}(a);
		s = n, o = e;
		let r = co(t, Array.from(t.querySelectorAll("[aria-live]"))), i = c.concat(r);
		uo(t, lo(i), new Set(i)).forEach((t) => {
			let r = t.getAttribute(a), i = r !== null && r !== "false", o = (e.get(t) || 0) + 1;
			e.set(t, o), u.push(t), o === 1 && i && n.add(t), i || t.setAttribute(a, a === "inert" ? "" : "true");
		});
	}
	return i && l.forEach((e) => {
		let t = (ao.get(e) || 0) + 1;
		ao.set(e, t), d.push(e), t === 1 && e.setAttribute(ro, "");
	}), oo += 1, () => {
		o && u.forEach((e) => {
			let t = (o.get(e) || 0) - 1;
			o.set(e, t), t || (!s?.has(e) && a && e.removeAttribute(a), s?.delete(e));
		}), i && d.forEach((e) => {
			let t = (ao.get(e) || 0) - 1;
			ao.set(e, t), t || e.removeAttribute(ro);
		}), --oo || (no.inert = /* @__PURE__ */ new WeakMap(), no["aria-hidden"] = /* @__PURE__ */ new WeakMap(), io.inert = /* @__PURE__ */ new WeakSet(), io["aria-hidden"] = /* @__PURE__ */ new WeakSet(), ao = /* @__PURE__ */ new WeakMap());
	};
}
function po(e, t = {}) {
	let { ariaHidden: n = !1, inert: r = !1, mark: i = !0 } = t;
	return fo(e, G(e[0]).body, n, r, { mark: i });
}
// ../../node_modules/@base-ui/react/floating-ui-react/components/FloatingFocusManager.mjs
function mo(e, t) {
	let n = S(ir(e));
	return e instanceof n.KeyboardEvent ? "keyboard" : e instanceof n.FocusEvent ? t || "keyboard" : "pointerType" in e ? e.pointerType || "keyboard" : "touches" in e ? "touch" : e instanceof n.MouseEvent ? t || (e.detail === 0 ? "keyboard" : "mouse") : "";
}
var ho = 20, go = [];
function _o() {
	go = go.filter((e) => e.deref()?.isConnected);
}
function es(e) {
	_o(), e && k(e) !== "body" && (go.push(new WeakRef(e)), go.length > ho && (go = go.slice(-20)));
}
function ts() {
	return _o(), go[go.length - 1]?.deref();
}
function Q(e) {
	if (e.hasAttribute("tabindex") && !e.hasAttribute("data-tabindex") || !e.getAttribute("role")?.includes("dialog")) return;
	let t = A(e).filter((e) => {
		let t = e.getAttribute("data-tabindex") || "";
		return fr(e) || e.hasAttribute("data-tabindex") && !t.startsWith("-");
	}), n = e.getAttribute("tabindex");
	t.length === 0 ? n !== "0" && (e.setAttribute("tabindex", "0"), e.setAttribute("data-tabindex", "0")) : (n !== "-1" || e.hasAttribute("data-tabindex") && e.getAttribute("data-tabindex") !== "-1") && (e.setAttribute("tabindex", "-1"), e.setAttribute("data-tabindex", "-1"));
}
function ns(e) {
	let { context: t, children: n, disabled: i = !1, initialFocus: o = !0, returnFocus: s = !0, restoreFocus: l = !1, modal: d = !0, closeOnFocusOut: f = !0, openInteractionType: p = "", nextFocusableElement: m, previousFocusableElement: g, beforeContentFocusGuardRef: v, externalTree: b, getInsideElements: x } = e, S = "rootStore" in t ? t.rootStore : t, C = S.useState("open"), w = S.useState("domReferenceElement"), T = S.useState("floatingElement"), { events: D, dataRef: O } = S.context, te = R(() => O.current.floatingContext?.nodeId), ne = o === !1, A = nn(w) && ne, j = z(o), M = z(s), re = z(p), ie = z(C), P = z(d), oe = ar(b), I = nr(), L = J.useRef(!1), ce = J.useRef(!1), le = J.useRef(!1), ue = J.useRef(null), de = J.useRef(""), fe = J.useRef(""), pe = J.useRef(null), me = J.useRef(null), ge = E(pe, v, I?.beforeInsideRef), et = E(me, I?.afterInsideRef), tt = B(), nt = B(), rt = K(), it = I != null, H = at(T), U = R((e = H) => e ? c(e) : []), ot = R(() => x?.().filter((e) => e != null) ?? []);
	J.useEffect(() => {
		if (i || !d) return;
		let e = G(H);
		return h(e, "keydown", function(e) {
			e.key === "Tab" && V(H, sr(G(H))) && U().length === 0 && !A && se(e);
		});
	}, [
		i,
		H,
		d,
		A,
		U
	]), J.useEffect(() => {
		if (i || !C) return;
		let e = G(H);
		function t() {
			le.current = !1;
		}
		return r(h(e, "pointerdown", function(e) {
			let t = ir(e), n = ot(), r = V(T, t) || V(w, t) || V(I?.portalNode, t) || n.some((e) => e === t || V(e, t));
			le.current = !r, fe.current = e.pointerType || "keyboard", t?.closest("[data-base-ui-click-trigger]") && (ce.current = !0, nt.start(0, () => {
				ce.current = !1;
			}));
		}, !0), h(e, "pointerup", t, !0), h(e, "pointercancel", t, !0), h(e, "keydown", function() {
			fe.current = "keyboard";
		}, !0), t);
	}, [
		i,
		T,
		w,
		H,
		C,
		I,
		nt,
		ot
	]), J.useEffect(() => {
		if (i || !f) return;
		let e = G(H);
		function t(t) {
			let n = t.relatedTarget, r = t.currentTarget, i = ir(t);
			d && n == null && i != null && V(T, i) && es(i), queueMicrotask(() => {
				let o = te(), s = S.context.triggerElements, c = ot(), u = n?.hasAttribute(a("focus-guard")) && [
					pe.current,
					me.current,
					I?.beforeInsideRef.current,
					I?.afterInsideRef.current,
					I?.beforeOutsideRef.current,
					I?.afterOutsideRef.current,
					tr(g),
					tr(m)
				].includes(n), f = !(V(w, n) || V(T, n) || V(n, T) || V(I?.portalNode, n) || c.some((e) => e === n || V(e, n)) || s.hasMatchingElement((e) => V(e, n)) || u || oe && (ee(oe.nodesRef.current, o).find((e) => V(e.context?.elements.floating, n) || V(e.context?.elements.domReference, n)) || gt(oe.nodesRef.current, o).find((e) => [e.context?.elements.floating, at(e.context?.elements.floating)].includes(n) || e.context?.elements.domReference === n)));
				if (r === w && H && Q(H), l && r !== w && !y(i) && sr(e) === e.body) {
					if (F(H) && (H.focus(), l === "popup")) {
						rt.request(() => {
							H.focus();
						});
						return;
					}
					let e = U(), t = ue.current, n = (t && e.includes(t) ? t : null) || e[e.length - 1] || H;
					F(n) && n.focus();
				}
				O.current.insideReactTree ? O.current.insideReactTree = !1 : (A || !d) && n && f && !ce.current && (A || n !== ts()) && (L.current = !0, S.setOpen(!1, _e(un, t)));
			});
		}
		let n = F(w) ? w : null;
		if (T || n) return r(n && h(n, "focusout", t), n && h(n, "pointerdown", function() {
			ce.current = !0, nt.start(0, () => {
				ce.current = !1;
			});
		}), T && h(T, "focusin", function(e) {
			let t = ir(e);
			fr(t) && (ue.current = t);
		}), T && h(T, "focusout", t), T && I && h(T, "focusout", function() {
			le.current || (O.current.insideReactTree = !0, tt.start(0, () => {
				O.current.insideReactTree = !1;
			}));
		}, !0));
	}, [
		i,
		w,
		T,
		H,
		d,
		oe,
		I,
		S,
		f,
		l,
		U,
		A,
		te,
		O,
		tt,
		nt,
		rt,
		m,
		g,
		ot
	]), J.useEffect(() => {
		if (i || !T || !C) return;
		let e = Array.from(I?.portalNode?.querySelectorAll(`[${a("portal")}]`) || []), t = (oe ? gt(oe.nodesRef.current, te()) : []).find((e) => nn(e.context?.elements.domReference || null))?.context?.elements.domReference, n = po([
			T,
			...e,
			pe.current,
			me.current,
			I?.beforeOutsideRef.current,
			I?.afterOutsideRef.current,
			...ot(),
			t,
			tr(g),
			tr(m),
			A ? w : null
		].filter((e) => e != null), {
			ariaHidden: d || A,
			mark: !1
		}), r = po([T, ...e].filter((e) => e != null));
		return () => {
			r(), n();
		};
	}, [
		C,
		i,
		w,
		T,
		d,
		I,
		A,
		oe,
		te,
		m,
		g,
		ot
	]), q(() => {
		if (!C || i || !F(H)) return;
		de.current = "", fe.current = "";
		let e = G(H), t = sr(e);
		queueMicrotask(() => {
			let n = j.current, r = typeof n == "function" ? n(re.current || "") : n;
			if (r === void 0 || r === !1 || V(H, t)) return;
			let i = null, a = () => (i ??= U(H))[0] || H, o;
			o = r === !0 || r === null ? a() : tr(r), o ||= a();
			let s = V(H, sr(e));
			to(o, {
				preventScroll: o === H,
				shouldFocus() {
					if (!ie.current) return !1;
					let n = sr(e);
					return !P.current && n !== t && !V(H, n) ? !1 : s ? !0 : !(n !== o && V(H, n));
				}
			});
		});
	}, [
		i,
		C,
		H,
		U,
		j,
		re,
		ie,
		P
	]), q(() => {
		if (i || !H) return;
		let e = G(H), t = sr(e), n = re.current == null;
		es(t);
		function r(e) {
			if (e.open || (de.current = mo(e.nativeEvent, fe.current)), e.reason === "trigger-hover" && e.nativeEvent.type === "mouseleave" && (L.current = !0), e.reason === "outside-press") {
				if (e.nested) L.current = !1;
				else if (u(e.nativeEvent) || er(e.nativeEvent)) L.current = !1;
				else {
					let e = !1;
					G(H).createElement("div").focus({ get preventScroll() {
						return e = !0, !1;
					} }), e ? L.current = !1 : L.current = !0;
				}
			}
		}
		D.on("openchange", r);
		function a(e) {
			let r = M.current, i = typeof r == "function" ? r(e) : r;
			if (i === void 0 || i === !1) return null;
			i === null && (i = !0);
			let a = w?.isConnected ? w : null, o = t?.isConnected && k(t) !== "body" ? t : null, s = n ? o || a : a || o;
			return s ||= ts() || null, typeof i == "boolean" ? s : tr(i) || s || null;
		}
		return () => {
			D.off("openchange", r);
			let t = sr(e), n = ot(), i = V(T, t) || n.some((e) => e === t || V(e, t)) || oe && ee(oe.nodesRef.current, te(), !1).some((e) => V(e.context?.elements.floating, t)), o = M.current, s = de.current, l = a(s);
			queueMicrotask(() => {
				var n = l;
				let r = n ? fr(n) ? n : c(n)[0] || n : null, a = typeof o != "boolean";
				if (o && !L.current && F(r) && (a || r === t || t === e.body || i)) {
					let e = { preventScroll: !0 };
					s === "keyboard" && (e.focusVisible = !0), r.focus(e);
				}
				L.current = !1;
			});
		};
	}, [
		i,
		T,
		H,
		M,
		re,
		D,
		oe,
		w,
		te,
		ot
	]), q(() => {
		if (!_t || C || !T) return;
		let e = sr(G(T));
		F(e) && dn(e) && V(T, e) && e.blur();
	}, [C, T]), q(() => {
		if (!i && I) return I.setFocusManagerState({
			modal: d,
			closeOnFocusOut: f,
			open: C,
			onOpenChange: S.setOpen,
			domReference: w
		}), () => {
			I.setFocusManagerState(null);
		};
	}, [
		i,
		I,
		d,
		C,
		S,
		f,
		w
	]), q(() => {
		if (!i && H) return Q(H), () => {
			queueMicrotask(_o);
		};
	}, [i, H]);
	let st = !i && (!d || !A) && (it || d);
	return /*#__PURE__*/ Z(J.Fragment, { children: [
		st && /*#__PURE__*/ X(he, {
			"data-type": "inside",
			ref: ge,
			onFocus: (e) => {
				if (d) {
					let e = U();
					to(e[e.length - 1]);
				} else I?.portalNode && (L.current = !1, ae(e, I.portalNode) ? N(w)?.focus() : tr(g ?? I.beforeOutsideRef)?.focus());
			}
		}),
		n,
		st && /*#__PURE__*/ X(he, {
			"data-type": "inside",
			ref: et,
			onFocus: (e) => {
				d ? to(U()[0]) : I?.portalNode && (f && (L.current = !0), ae(e, I.portalNode) ? _(w)?.focus() : tr(m ?? I.afterOutsideRef)?.focus());
			}
		})
	] });
}
// ../../node_modules/@base-ui/react/floating-ui-react/hooks/useClick.mjs
function rs(e, t = {}) {
	let { enabled: n = !0, event: r = "click", toggle: i = !0, ignoreMouse: a = !1, stickIfOpen: o = !0, touchOpenDelay: s = 0, reason: c = it } = t, l = "rootStore" in e ? e.rootStore : e, u = l.context.dataRef, d = J.useRef(void 0), f = K(), p = B(), m = J.useMemo(() => {
		function e(e, t, n, r) {
			let i = _e(c, t, n);
			e && r === "touch" && s > 0 ? p.start(s, () => {
				l.setOpen(!0, i);
			}) : l.setOpen(e, i);
		}
		function t(e, t, n) {
			let r = u.current.openEvent, a = l.select("domReferenceElement") !== t;
			return e && a || !e || !i ? !0 : r && o ? !n(r.type) : !1;
		}
		return {
			onPointerDown(e) {
				d.current = I(e.pointerType, !0) && er(e.nativeEvent) ? "virtual" : e.pointerType;
			},
			onMouseDown(n) {
				let i = d.current, o = n.nativeEvent, s = l.select("open");
				if (n.button !== 0 || r === "click" || I(i, !0) && a) return;
				let c = t(s, n.currentTarget, (e) => e === "click" || e === "mousedown"), u = ir(o);
				if (dn(u)) {
					e(c, o, u, i);
					return;
				}
				let p = n.currentTarget;
				f.request(() => {
					e(c, o, p, i);
				});
			},
			onClick(n) {
				if (r === "mousedown-only") return;
				let i = d.current;
				r === "mousedown" && i ? d.current = void 0 : I(i, !0) && a || e(t(l.select("open"), n.currentTarget, (e) => e === "click" || e === "mousedown" || e === "keydown" || e === "keyup"), n.nativeEvent, n.currentTarget, i);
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
		p,
		s
	]);
	return J.useMemo(() => n ? { reference: m } : te, [n, m]);
}
// ../../node_modules/@base-ui/react/floating-ui-react/hooks/useListNavigation.mjs
var is = "Escape";
function as(e) {
	return _t && e.movementX === 0 && e.movementY === 0;
}
function os(e, t, n) {
	switch (e) {
		case "vertical": return t;
		case "horizontal": return n;
		default: return t || n;
	}
}
function ss(e, t) {
	return os(t, e === "ArrowUp" || e === "ArrowDown", e === "ArrowLeft" || e === "ArrowRight");
}
function cs(e, t, n) {
	return os(t, e === "ArrowDown", n ? e === "ArrowLeft" : e === "ArrowRight") || e === "Enter" || e === " " || e === "";
}
function ls(e, t) {
	let { listRef: n, activeIndex: r, onNavigate: i = () => {}, enabled: a = !0, selectedIndex: o = null, allowEscape: s = !1, loopFocus: c = !1, nested: l = !1, rtl: d = !1, virtual: f = !1, focusItemOnOpen: p = "auto", focusItemOnHover: m = !0, openOnArrowKeyDown: h = !0, disabledIndices: g = void 0, orientation: _ = "vertical", parentOrientation: v, id: y, resetOnPointerLeave: b = !0, externalTree: x, grid: S } = t, C = S != null;
	process.env.NODE_ENV !== "production" && (s && (c || console.warn("`useListNavigation` looping must be enabled to allow escaping."), f || console.warn("`useListNavigation` must be virtual to allow escaping.")), _ === "vertical" && C && console.warn("In grid list navigation mode, the `orientation` should", "be either \"horizontal\" or \"both\"."));
	let w = "rootStore" in e ? e.rootStore : e, E = w.useState("open"), D = w.useState("floatingElement"), O = w.useState("domReferenceElement"), ee = w.context.dataRef, te = at(D), ne = nn(O), k = z(te), A = H(), j = ar(x), M = J.useRef(p), N = J.useRef(o ?? -1), re = J.useRef(null), ie = J.useRef(!0), P = R((e) => {
		i(N.current === -1 ? null : N.current, e);
	}), ae = J.useRef(!!D), oe = J.useRef(E), I = J.useRef(!1), L = J.useRef(!1), B = J.useRef(null), le = z(g), ue = z(E), fe = z(o), me = z(b), he = K(), ge = K(), et = R(() => {
		function e(e) {
			f ? j?.events.emit("virtualfocus", e) : B.current = to(e, {
				sync: I.current,
				preventScroll: !0
			});
		}
		let t = n.current[N.current], r = L.current;
		t && e(t), (I.current ? (e) => e() : (e) => he.request(e))(() => {
			let i = n.current[N.current] || t;
			i && (t || e(i), ct && (r || !ie.current) && i.scrollIntoView?.({
				block: "nearest",
				inline: "nearest"
			}));
		});
	});
	q(() => {
		ee.current.orientation = _;
	}, [ee, _]), q(() => {
		a && (E && D ? (N.current = o ?? -1, M.current && o != null && (L.current = !0, P())) : ae.current && (N.current = -1, P()));
	}, [
		a,
		E,
		D,
		o,
		P
	]), q(() => {
		if (a) {
			if (!E) I.current = !1;
			else if (D) {
				if (r == null) {
					if (I.current = !1, fe.current != null) return;
					if (ae.current && (N.current = -1, et()), (!oe.current || !ae.current) && M.current && (re.current != null || M.current === !0 && re.current == null)) {
						let e = 0, t = () => {
							n.current[0] == null ? (e < 2 && (e ? (e) => ge.request(e) : queueMicrotask)(t), e += 1) : (N.current = re.current == null || cs(re.current, _, d) || l ? pe(n) : ce(n), re.current = null, P());
						};
						t();
					}
				} else T(n.current, r) || (N.current = r, et(), L.current = !1);
			}
		}
	}, [
		a,
		E,
		D,
		r,
		fe,
		l,
		n,
		_,
		d,
		P,
		et,
		ge
	]), q(() => {
		if (!a || D || !j || f || !ae.current) return;
		let e = j.nodesRef.current, t = e.find((e) => e.id === A)?.context?.elements.floating, n = sr(G(O ?? t ?? null)), r = e.some((e) => e.context && V(e.context.elements.floating, n));
		t && !r && ie.current && t.focus({ preventScroll: !0 });
	}, [
		a,
		D,
		O,
		j,
		A,
		f
	]), q(() => {
		oe.current = E, ae.current = !!D;
	}), q(() => {
		E || (re.current = null, M.current = p);
	}, [E, p]);
	let nt = r != null, rt = R((e) => {
		if (!ue.current) return;
		let t = n.current.indexOf(e.currentTarget);
		t !== -1 && (N.current !== t || r !== t) && (N.current = t, P(e));
	}), it = R(() => v ?? j?.nodesRef.current.find((e) => e.id === A)?.context?.dataRef?.current.orientation), ot = R(() => pe(n, le.current)), st = R((e) => {
		if (ie.current = !1, I.current = !0, e.which === 229 || !ue.current && e.currentTarget === k.current) return;
		if (l && function(e, t, n, r) {
			return t === "both" || t === "horizontal" && r ? e === is : os(t, n ? e === tt : e === lt, e === gn);
		}(e.key, _, d, C)) {
			ss(e.key, it()) || se(e), w.setOpen(!1, _e(U, e.nativeEvent)), F(O) && (f ? j?.events.emit("virtualfocus", O) : O.focus());
			return;
		}
		let t = N.current, r = pe(n, g), i = ce(n, g);
		if (ne || (e.key === "Home" && (se(e), N.current = r, P(e)), e.key === "End" && (se(e), N.current = i, P(e))), S != null) {
			let t = S(e, N.current, n, _, c, d, g, r, i);
			if (t != null && (N.current = t, P(e)), _ === "both") return;
		}
		if (ss(e.key, _)) {
			if (se(e), E && !f && sr(e.currentTarget.ownerDocument) === e.currentTarget) {
				N.current = cs(e.key, _, d) ? r : i, P(e);
				return;
			}
			cs(e.key, _, d) ? c ? t >= i ? s && t !== n.current.length ? N.current = -1 : (I.current = !1, N.current = r) : N.current = de(n.current, {
				startingIndex: t,
				disabledIndices: g
			}) : N.current = Math.min(i, de(n.current, {
				startingIndex: t,
				disabledIndices: g
			})) : c ? t <= r ? s && t !== -1 ? N.current = n.current.length : (I.current = !1, N.current = i) : N.current = de(n.current, {
				startingIndex: t,
				decrement: !0,
				disabledIndices: g
			}) : N.current = Math.max(r, de(n.current, {
				startingIndex: t,
				decrement: !0,
				disabledIndices: g
			})), T(n.current, N.current) && (N.current = -1), P(e);
		}
	}), ct = J.useMemo(() => ({
		onFocus(e) {
			I.current = !0, rt(e);
		},
		onClick: ({ currentTarget: e }) => e.focus({ preventScroll: !0 }),
		onMouseMove(e) {
			as(e) || (I.current = !0, L.current = !1, m && rt(e));
		},
		onPointerLeave(e) {
			if (!ue.current || !ie.current || e.pointerType === "touch") return;
			I.current = !0;
			let t = e.relatedTarget;
			if (m && !n.current.includes(t) && me.current && (B.current?.(), B.current = null, N.current = -1, P(e), !f)) {
				let e = k.current, t = sr(G(e));
				e && V(e, t) && e.focus({ preventScroll: !0 });
			}
		}
	}), [
		rt,
		ue,
		k,
		m,
		n,
		P,
		me,
		f
	]), ut = J.useMemo(() => f && E && nt && { "aria-activedescendant": `${y}-${r}` }, [
		f,
		E,
		nt,
		y,
		r
	]), ft = J.useMemo(() => ({
		...ne ? {} : ut,
		onKeyDown(e) {
			if (e.key === "Tab" && e.shiftKey && E && !f) {
				let t = ir(e.nativeEvent);
				if (t && !V(k.current, t)) return;
				se(e), w.setOpen(!1, _e(un, e.nativeEvent)), F(O) && O.focus();
			} else st(e);
		},
		onPointerMove(e) {
			as(e) || (ie.current = !0);
		}
	}), [
		ut,
		st,
		k,
		ne,
		w,
		E,
		f,
		O
	]), pt = J.useMemo(() => {
		function e(e) {
			w.setOpen(!0, _e(U, e.nativeEvent, e.currentTarget));
		}
		function t(e) {
			p === "auto" && u(e.nativeEvent) && (M.current = !f);
		}
		function n(e) {
			M.current = p, p === "auto" && er(e.nativeEvent) && (M.current = !0);
		}
		return {
			onKeyDown(t) {
				let n = w.select("open");
				ie.current = !1;
				let r = t.key.startsWith("Arrow"), i = function(e, t, n) {
					return os(t, n ? e === lt : e === tt, e === dt);
				}(t.key, it(), d), a = ss(t.key, _), o = (l ? i : a) || t.key === "Enter" || t.key.trim() === "";
				if (f && n) return st(t);
				if (n || h || !r) {
					if (o) {
						let e = ss(t.key, it());
						re.current = l && e ? null : t.key;
					}
					l ? i && (se(t), n ? (N.current = ot(), P(t)) : e(t)) : a && (fe.current != null && (N.current = fe.current), se(t), !n && h ? e(t) : st(t), n && P(t));
				}
			},
			onFocus(e) {
				w.select("open") && !f && (N.current = -1, P(e));
			},
			onPointerDown: n,
			onPointerEnter: n,
			onMouseDown: t,
			onClick: t
		};
	}, [
		st,
		p,
		ot,
		l,
		P,
		w,
		h,
		_,
		it,
		d,
		fe,
		f
	]), mt = J.useMemo(() => ({
		...ut,
		...pt
	}), [ut, pt]);
	return J.useMemo(() => a ? {
		reference: mt,
		floating: ft,
		item: ct,
		trigger: pt
	} : {}, [
		a,
		mt,
		ft,
		pt,
		ct
	]);
}
// ../../node_modules/@base-ui/react/floating-ui-react/hooks/useTypeahead.mjs
function us(e, t) {
	let { listRef: n, elementsRef: r, activeIndex: i, onMatch: a, disabledIndices: o, onTyping: s, enabled: c = !0, resetMs: l = 750, selectedIndex: u = null } = t, d = "rootStore" in e ? e.rootStore : e, f = d.useState("open"), p = B(), m = J.useRef(""), h = J.useRef(u ?? i ?? -1), g = J.useRef(null), _ = R((e) => {
		function t(e) {
			let t = function(e) {
				return r?.current[e];
			}(e);
			return t && !y(t) || t?.matches(":disabled") ? !1 : o == null || !cn(D, e, o);
		}
		function c(e, n, r = 0) {
			if (e.length === 0) return -1;
			let i = (r % e.length + e.length) % e.length, a = n.toLowerCase();
			for (let n = 0; n < e.length; n += 1) {
				let r = (i + n) % e.length;
				if (e[r]?.toLowerCase().startsWith(a) && t(r)) return r;
			}
			return -1;
		}
		let d = n.current;
		if (m.current.length > 0 && e.key === " " && (se(e), s?.(!0)), m.current.length > 0 && m.current[0] !== " " && c(d, m.current) === -1 && e.key !== " " && s?.(!1), d == null || e.key.length !== 1 || e.ctrlKey || e.metaKey || e.altKey) return;
		f && e.key !== " " && (se(e), s?.(!0));
		let _ = m.current === "";
		_ && (h.current = u ?? i ?? -1), d.every((e, n) => e && t(n) ? e[0]?.toLowerCase() !== e[1]?.toLowerCase() : !0) && m.current === e.key && (m.current = "", h.current = g.current), m.current += e.key, p.start(l, () => {
			m.current = "", h.current = g.current, s?.(!1);
		});
		let v = ((_ ? u ?? i ?? -1 : h.current) ?? 0) + 1, b = c(d, m.current, v);
		b === -1 ? e.key !== " " && (m.current = "", s?.(!1)) : (a?.(b), g.current = b);
	}), v = R((e) => {
		let t = e.relatedTarget, n = d.select("domReferenceElement"), r = d.select("floatingElement");
		V(n, t) || V(r, t) || (p.clear(), m.current = "", h.current = g.current, s?.(!1));
	});
	q(() => {
		(f || u === null) && (p.clear(), g.current = null, m.current !== "" && (m.current = ""));
	}, [
		f,
		u,
		p
	]);
	let b = J.useMemo(() => ({
		onKeyDown: _,
		onBlur: v
	}), [_, v]);
	return J.useMemo(() => c ? {
		reference: b,
		floating: b
	} : {}, [c, b]);
}
// ../../node_modules/@base-ui/utils/inertValue.mjs
function ds(e) {
	return x(19) ? e : e ? "true" : void 0;
}
// ../../node_modules/@base-ui/react/toolbar/root/ToolbarRootContext.mjs
var fs = /*#__PURE__*/ J.createContext(void 0);
process.env.NODE_ENV !== "production" && (fs.displayName = "ToolbarRootContext");
function ps(e) {
	let t = J.useContext(fs);
	if (t === void 0 && !e) throw Error(process.env.NODE_ENV === "production" ? ur(69) : "Base UI: ToolbarRootContext is missing. Toolbar parts must be placed within <Toolbar.Root>.");
	return t;
}
// ../../node_modules/@base-ui/react/internals/composite/composite.mjs
var ms = "ArrowUp", hs = "ArrowDown", gs = "ArrowLeft", _s = "ArrowRight", ec = "Home", tc = /* @__PURE__ */ new Set([
	ms,
	hs,
	gs,
	_s,
	ec,
	"End"
]), nc = "Shift", rc = [
	nc,
	"Control",
	"Alt",
	"Meta"
];
function ic(e) {
	return !!(F(e) && e.tagName === "INPUT" && e.selectionStart != null || F(e) && e.tagName === "TEXTAREA");
}
function ac(e, t, n, r) {
	if (!e || !t || !t.scrollTo) return;
	let i = e.scrollLeft, a = e.scrollTop, o = e.clientWidth < e.scrollWidth, s = e.clientHeight < e.scrollHeight;
	if (o && r !== "vertical") {
		let r = oc(e, t, "left"), a = sc(e), o = sc(t);
		n === "ltr" && (r + t.offsetWidth + o.scrollMarginRight > e.scrollLeft + e.clientWidth - a.scrollPaddingRight ? i = r + t.offsetWidth + o.scrollMarginRight - e.clientWidth + a.scrollPaddingRight : r - o.scrollMarginLeft < e.scrollLeft + a.scrollPaddingLeft && (i = r - o.scrollMarginLeft - a.scrollPaddingLeft)), n === "rtl" && (r - o.scrollMarginLeft < e.scrollLeft + a.scrollPaddingLeft ? i = r - o.scrollMarginLeft - a.scrollPaddingLeft : r + t.offsetWidth + o.scrollMarginRight > e.scrollLeft + e.clientWidth - a.scrollPaddingRight && (i = r + t.offsetWidth + o.scrollMarginRight - e.clientWidth + a.scrollPaddingRight));
	}
	if (s && r !== "horizontal") {
		let n = oc(e, t, "top"), r = sc(e), i = sc(t);
		n - i.scrollMarginTop < e.scrollTop + r.scrollPaddingTop ? a = n - i.scrollMarginTop - r.scrollPaddingTop : n + t.offsetHeight + i.scrollMarginBottom > e.scrollTop + e.clientHeight - r.scrollPaddingBottom && (a = n + t.offsetHeight + i.scrollMarginBottom - e.clientHeight + r.scrollPaddingBottom);
	}
	e.scrollTo({
		left: i,
		top: a,
		behavior: "auto"
	});
}
function oc(e, t, n) {
	let r = n === "left" ? "offsetLeft" : "offsetTop", i = 0;
	for (; t.offsetParent && (i += t[r], t.offsetParent !== e);) t = t.offsetParent;
	return i;
}
function sc(e) {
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
var cc = /*#__PURE__*/ J.forwardRef(function(e, t) {
	let { cutout: n, ...r } = e, i;
	if (n) {
		let e = n.getBoundingClientRect();
		i = `polygon(0% 0%,100% 0%,100% 100%,0% 100%,0% 0%,${e.left}px ${e.top}px,${e.left}px ${e.bottom}px,${e.right}px ${e.bottom}px,${e.right}px ${e.top}px,${e.left}px ${e.top}px)`;
	}
	return /*#__PURE__*/ X("div", {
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
process.env.NODE_ENV !== "production" && (cc.displayName = "InternalBackdrop");
// ../../node_modules/@base-ui/utils/useScrollLock.mjs
var lc = {}, uc = {}, dc = "";
function fc(e, t) {
	return s(e) ? e : t;
}
function pc(e, t, n) {
	return /hidden|clip/.test(e.getComputedStyle(fc(t, n)).overflowY);
}
function mc(e) {
	if (typeof document > "u") return !1;
	let t = G(e);
	return S(t).innerWidth - t.documentElement.clientWidth > 0;
}
function hc(e) {
	if (!(typeof CSS < "u" && CSS.supports && CSS.supports("scrollbar-gutter", "stable")) || typeof document > "u") return !1;
	let t = G(e), n = t.documentElement, r = fc(n, t.body), i = r.style.overflowY, a = n.style.scrollbarGutter;
	n.style.scrollbarGutter = "stable", r.style.overflowY = "scroll";
	let o = r.offsetWidth;
	r.style.overflowY = "hidden";
	let s = r.offsetWidth;
	return r.style.overflowY = i, n.style.scrollbarGutter = a, o === s;
}
function gc(e) {
	let t = G(e), n = fc(t.documentElement, t.body), r = {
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
function _c(e) {
	let t = G(e), n = t.documentElement, r = t.body, i = S(n), a = 0, o = 0, s = !1, c = w.create();
	if (_t && (i.visualViewport?.scale ?? 1) !== 1) return () => {};
	function l() {
		let t = i.getComputedStyle(n), c = i.getComputedStyle(r), l = (t.scrollbarGutter || "").includes("both-edges") ? "stable both-edges" : "stable";
		a = n.scrollTop, o = n.scrollLeft, lc = {
			scrollbarGutter: n.style.scrollbarGutter,
			overflowY: n.style.overflowY,
			overflowX: n.style.overflowX
		}, dc = n.style.scrollBehavior, uc = {
			position: r.style.position,
			height: r.style.height,
			width: r.style.width,
			boxSizing: r.style.boxSizing,
			overflowY: r.style.overflowY,
			overflowX: r.style.overflowX,
			scrollBehavior: r.style.scrollBehavior
		};
		let u = n.scrollHeight > n.clientHeight, d = n.scrollWidth > n.clientWidth, f = t.overflowY === "scroll" || c.overflowY === "scroll", p = t.overflowX === "scroll" || c.overflowX === "scroll", m = Math.max(0, i.innerWidth - r.clientWidth), h = Math.max(0, i.innerHeight - r.clientHeight), g = parseFloat(c.marginTop) + parseFloat(c.marginBottom), _ = parseFloat(c.marginLeft) + parseFloat(c.marginRight), v = fc(n, r);
		(s = hc(e)) ? (n.style.scrollbarGutter = l, v.style.overflowY = "hidden", v.style.overflowX = "hidden") : (Object.assign(n.style, {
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
		Object.assign(n.style, lc), Object.assign(r.style, uc), s || (n.scrollTop = a, n.scrollLeft = o, n.removeAttribute("data-base-ui-scroll-locked"), n.style.scrollBehavior = dc);
	}
	l();
	let d = h(i, "resize", function() {
		u(), c.request(l);
	});
	return () => {
		c.cancel(), u(), typeof i.removeEventListener == "function" && d();
	};
}
var el = new class {
	lockCount = 0;
	restore = null;
	timeoutLock = b.create();
	timeoutUnlock = b.create();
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
		let t = G(e), n = t.documentElement, r = t.body, i = S(n);
		if (pc(i, n, r)) {
			let t = new i.MutationObserver(() => {
				pc(i, n, r) || (t.disconnect(), this.restore = null, this.lock(e));
			}), a = { attributes: !0 };
			t.observe(n, a), t.observe(r, a), this.restore = () => t.disconnect();
			return;
		}
		let a = ht || !mc(e);
		this.restore = a ? gc(e) : _c(e);
	}
}();
function tl(e = !0, t = null) {
	q(() => {
		if (e) return el.acquire(t);
	}, [e, t]);
}
// ../../node_modules/@base-ui/react/utils/useAnchoredPopupScrollLock.mjs
var nl = 20;
function rl(e, t, n, r) {
	let [i, a] = J.useState(!1);
	q(() => {
		if (!e || !t || n == null) {
			a(!1);
			return;
		}
		let r = G(n).documentElement.clientWidth, i = n.offsetWidth;
		a(r > 0 && i > 0 && i >= r - nl);
	}, [
		e,
		t,
		n
	]), tl(e && (!t || i), r);
}
// ../../node_modules/@base-ui/utils/useEnhancedClickHandler.mjs
function il(e) {
	let t = J.useRef(""), n = J.useCallback((n) => {
		n.defaultPrevented || (t.current = n.pointerType, e(n, n.pointerType));
	}, [e]);
	return {
		onClick: J.useCallback((n) => {
			n.detail === 0 ? e(n, "keyboard") : ("pointerType" in n ? e(n, n.pointerType) : e(n, t.current), t.current = "");
		}, [e]),
		onPointerDown: n
	};
}
// ../../node_modules/@base-ui/react/internals/useValueChanged.mjs
function al(e, t) {
	let n = J.useRef(e), r = R(t);
	q(() => {
		n.current !== e && r(n.current), n.current = e;
	}, [e, r]);
}
function ol(e) {
	let [t, n] = J.useState(null), r = function(e, t) {
		let { onClick: n, onPointerDown: r } = il(R((n, r) => {
			(typeof e == "function" ? e() : e) || t(r || (ht ? "touch" : ""));
		}));
		return J.useMemo(() => ({
			onClick: n,
			onPointerDown: r
		}), [n, r]);
	}(e, n);
	return al(e, (t) => {
		t && !e && n(null);
	}), J.useMemo(() => ({
		openMethod: t,
		triggerProps: r
	}), [t, r]);
}
// ../../node_modules/@base-ui/react/utils/getPseudoElementBounds.mjs
var sl = 5;
function cl(e, t) {
	let n = ll(t);
	return e.clientX >= n.left - sl && e.clientX <= n.right + sl && e.clientY >= n.top - sl && e.clientY <= n.bottom + sl;
}
function ll(e) {
	let t = e.getBoundingClientRect(), n = S(e);
	if (m) return t;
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
function ul(e) {
	return e == null || e.hasAttribute("disabled") || e.getAttribute("aria-disabled") === "true";
}
// ../ui-foundation/src/lib/adopted/usePopupPlacement.ts
function dl({ open: e, anchor: t, popup: n, boundary: r, lockPlacement: i, fitContent: a }) {
	let o = oi(null), s = oi(null), c = oi(null), [l, u] = si("bottom"), d = Y(() => {
		let e = t();
		return e ? {
			contextElement: e,
			getBoundingClientRect: () => {
				let t = e.getBoundingClientRect(), n = o.current;
				return (!n || Math.abs(t.top - n.top) > 24 && Math.abs(t.bottom - n.bottom) > 24 || Math.abs(t.left - n.left) > 24 && Math.abs(t.right - n.right) > 24) && (o.current = t, n && queueMicrotask(() => c.current?.())), o.current ?? t;
			}
		} : null;
	}, [t]);
	return ii(() => {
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
var fl = {
	drawer: 1050,
	modal: 2e3,
	popup: 2200
}, pl = "a[href],area[href],button:not([disabled]),input:not([disabled]):not([type=\"hidden\"]),select:not([disabled]),textarea:not([disabled]),iframe,audio[controls],video[controls],[contenteditable]:not([contenteditable=\"false\"]),[tabindex]:not([tabindex=\"-1\"])";
function ml(e) {
	if (!e) return [];
	let t = e.querySelectorAll(pl);
	return Array.from(t).filter((e) => {
		if (e.hasAttribute("disabled") || e.getAttribute("aria-hidden") === "true" || e.closest("[aria-hidden=\"true\"]") || e.tabIndex < 0) return !1;
		if (typeof window < "u") {
			let t = window.getComputedStyle(e);
			if (t.display === "none" || t.visibility === "hidden") return !1;
		}
		return !0;
	});
}
var hl = 0, gl = null;
function _l() {
	if (typeof document > "u") return () => void 0;
	let { body: e } = document;
	return hl === 0 && (gl = e.style.overflow || null, e.style.overflow = "hidden"), hl += 1, () => {
		hl !== 0 && --hl === 0 && typeof document < "u" && (gl === null ? document.body.style.removeProperty("overflow") : document.body.style.overflow = gl, gl = null);
	};
}
var eu = [], tu = 0, nu = /* @__PURE__ */ new Set(), ru = (e) => (nu.add(e), () => {
	nu.delete(e);
}), iu = () => {
	nu.forEach((e) => {
		e();
	});
};
function au(e, t, n = null) {
	return ci(ru, () => {
		let r;
		for (let e of eu) e.scope === n && (e.priority < t || e.priority >= fl.popup || (!r || e.priority > r.priority || e.priority === r.priority && e.order > r.order) && (r = e));
		return r?.id === e;
	}, () => !1);
}
function ou(e, t, n = !1) {
	let r = eu.find((t) => t.id === e);
	if (!r) return !1;
	let i = t === document ? document.activeElement : t, a = eu.filter((e) => (!n || e.trapsFocus) && (i instanceof Node ? !e.scope || e.scope.contains(i) : e.scope === r.scope));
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
function su({ isOpen: e, instanceId: t, priority: n, scope: r = null, trapsFocus: i = !0, containerRef: a }) {
	ii(() => {
		if (e) return function(e, t, n, r, i) {
			eu.some((t) => t.id === e) || (eu.push({
				id: e,
				priority: t,
				containerRef: i,
				order: ++tu,
				scope: n,
				trapsFocus: r
			}), iu());
		}(t, n, r, i, a), () => {
			{
				let e = t, n = eu.findIndex((t) => t.id === e);
				n < 0 || (eu.splice(n, 1), iu());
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
function cu({ closeOnEscape: e = !0, containerRef: t, instanceId: n, isOpen: r, onClose: i, trapFocus: a = !0 }) {
	let o = Y((o) => {
		if (!r) return;
		if (o.key === "Escape") {
			if (!ou(n, o.target) || !e || !i) return;
			o.preventDefault(), o.stopPropagation(), o.stopImmediatePropagation(), i();
			return;
		}
		if (o.key !== "Tab" || !a || !ou(n, o.target, !0)) return;
		let s = t.current;
		if (!s) return;
		let c = ml(s);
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
	ni(() => {
		if (r) return document.addEventListener("keydown", o, { capture: !0 }), () => {
			document.removeEventListener("keydown", o, { capture: !0 });
		};
	}, [o, r]);
}
// ../ui-foundation/src/lib/adopted/usePopupScope.ts
function lu({ open: e, onClose: t, anchorRef: n, popup: r, container: i, usePortal: a = !0, menuOwner: o }) {
	return su({
		isOpen: e,
		instanceId: ri(),
		priority: fl.popup,
		scope: i,
		trapsFocus: !1
	}), ni(() => {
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
// ../ui-foundation/src/lib/formControlPrimitives.ts
var uu = j("[&:has(input:-webkit-autofill)]:[background-color:var(--pc-autofill-surface,var(--pc-color-input-autofill-background))]", "[&:has(textarea:-webkit-autofill)]:[background-color:var(--pc-autofill-surface,var(--pc-color-input-autofill-background))]", "[&:has(select:-webkit-autofill)]:[background-color:var(--pc-autofill-surface,var(--pc-color-input-autofill-background))]", "[&:has(input:-internal-autofill-previewed)]:[background-color:var(--pc-autofill-surface,var(--pc-color-input-autofill-background))]", "[&:has(textarea:-internal-autofill-previewed)]:[background-color:var(--pc-autofill-surface,var(--pc-color-input-autofill-background))]", "[&:has(select:-internal-autofill-previewed)]:[background-color:var(--pc-autofill-surface,var(--pc-color-input-autofill-background))]", "[&:has(input:-internal-autofill-selected)]:[background-color:var(--pc-autofill-surface,var(--pc-color-input-autofill-background))]", "[&:has(textarea:-internal-autofill-selected)]:[background-color:var(--pc-autofill-surface,var(--pc-color-input-autofill-background))]", "[&:has(select:-internal-autofill-selected)]:[background-color:var(--pc-autofill-surface,var(--pc-color-input-autofill-background))]"), du = j("[--pc-resolved-autofill-colour:var(--pc-internal-autofill-backing,var(--pc-resolved-autofill-backing,transparent))]", "[&:-webkit-autofill]:[box-shadow:0_0_0_1000px_var(--pc-autofill-surface,var(--pc-color-input-autofill-background))_inset,0_0_0_1000px_var(--pc-resolved-autofill-colour,transparent)_inset,0_0_0_1000px_var(--pc-resolved-theme-surface,Canvas)_inset,0_0_0_1000px_Canvas_inset]", "[&:-webkit-autofill]:[-webkit-text-fill-color:var(--pc-color-input-autofill-foreground)]", "[&:-webkit-autofill]:[caret-color:var(--pc-color-input-autofill-foreground)]", "[&:-webkit-autofill]:[background-color:var(--pc-autofill-surface,var(--pc-color-input-autofill-background))]", "[&:-internal-autofill-previewed]:[box-shadow:0_0_0_1000px_var(--pc-autofill-surface,var(--pc-color-input-autofill-background))_inset,0_0_0_1000px_var(--pc-resolved-autofill-colour,transparent)_inset,0_0_0_1000px_var(--pc-resolved-theme-surface,Canvas)_inset,0_0_0_1000px_Canvas_inset]", "[&:-internal-autofill-previewed]:[-webkit-text-fill-color:var(--pc-color-input-autofill-foreground)]", "[&:-internal-autofill-previewed]:[caret-color:var(--pc-color-input-autofill-foreground)]", "[&:-internal-autofill-previewed]:[background-color:var(--pc-autofill-surface,var(--pc-color-input-autofill-background))]", "[&:-internal-autofill-selected]:[box-shadow:0_0_0_1000px_var(--pc-autofill-surface,var(--pc-color-input-autofill-background))_inset,0_0_0_1000px_var(--pc-resolved-autofill-colour,transparent)_inset,0_0_0_1000px_var(--pc-resolved-theme-surface,Canvas)_inset,0_0_0_1000px_Canvas_inset]", "[&:-internal-autofill-selected]:[-webkit-text-fill-color:var(--pc-color-input-autofill-foreground)]", "[&:-internal-autofill-selected]:[caret-color:var(--pc-color-input-autofill-foreground)]", "[&:-internal-autofill-selected]:[background-color:var(--pc-autofill-surface,var(--pc-color-input-autofill-background))]"), fu = j("transition-[background-color] has-[:focus-visible]:transition-none", "duration-[var(--pc-motion-duration-control,100ms)]", "motion-reduce:transition-none"), pu = j("min-h-[var(--pc-size-input-height,2.25rem)] rounded-[var(--pc-radius-input,var(--pc-radius-3xl))] border", "overflow-hidden data-[disabled=true]:opacity-50", fu, "[background-color:var(--pc-color-input-background,var(--pc-palette-input-background,var(--pc-resolved-theme-surface)))]", "hover:[background-color:var(--pc-color-input-background-hover,var(--pc-color-input-background,var(--pc-palette-input-background,var(--pc-resolved-theme-surface))))]", "has-[:focus-visible]:[background-color:var(--pc-color-input-background,var(--pc-palette-input-background,var(--pc-resolved-theme-surface)))]", "has-[:focus-visible]:hover:[background-color:var(--pc-color-input-background-hover,var(--pc-color-input-background,var(--pc-palette-input-background,var(--pc-resolved-theme-surface))))]", "data-[readonly=true]:[background-color:var(--pc-color-input-readonly-background,var(--pc-color-input-background,var(--pc-palette-input-background,var(--pc-resolved-theme-surface))))]", "data-[readonly=true]:hover:[background-color:var(--pc-color-input-readonly-background,var(--pc-color-input-background,var(--pc-palette-input-background,var(--pc-resolved-theme-surface))))]", "data-[disabled=true]:cursor-not-allowed", "data-[disabled=true]:[background-color:var(--pc-color-input-disabled-background,var(--pc-color-input-background,var(--pc-palette-input-background,var(--pc-resolved-theme-surface))))]", "data-[disabled=true]:hover:[background-color:var(--pc-color-input-disabled-background,var(--pc-color-input-background,var(--pc-palette-input-background,var(--pc-resolved-theme-surface))))]", "forced-colors:has-[:focus-visible]:outline forced-colors:has-[:focus-visible]:outline-2", "forced-colors:has-[:focus-visible]:outline-offset-2", "forced-colors:has-[:focus-visible]:outline-[CanvasText]", uu), mu = j("min-h-0 rounded-[var(--pc-radius-input-multiline,var(--pc-radius-input,var(--pc-radius-2xl)))]"), hu = "has-[:focus-visible]:[box-shadow:0_0_0_var(--pc-size-input-focus-ring,3px)_var(--pc-color-input-focus-ring,var(--pc-color-input-focus-border,var(--pc-palette-input-focus-border,var(--pc-resolved-theme-foreground))))]", gu = "[box-shadow:0_0_0_var(--pc-size-input-focus-ring,3px)_var(--pc-color-input-focus-ring,var(--pc-color-input-focus-border,var(--pc-palette-input-focus-border,var(--pc-resolved-theme-foreground))))]", _u = j("peer-focus-visible:ring-[length:var(--pc-size-input-focus-ring,3px)]", "peer-focus-visible:ring-[color:var(--pc-color-input-focus-ring,var(--pc-color-input-focus-border,var(--pc-palette-input-focus-border,var(--pc-resolved-theme-foreground))))]", "forced-colors:peer-focus-visible:outline forced-colors:peer-focus-visible:outline-2", "forced-colors:peer-focus-visible:outline-offset-2", "forced-colors:peer-focus-visible:outline-[CanvasText]"), ed = j("ring-[length:var(--pc-size-input-focus-ring,3px)]", "ring-[color:var(--pc-color-input-invalid-focus-ring)]", "peer-focus-visible:ring-[color:var(--pc-color-input-invalid-focus-ring)]"), td = "hover:[&:where(:not([data-disabled=true],[data-readonly=true],:disabled,[aria-invalid=true],[aria-disabled=true],[aria-readonly=true],:focus-visible,[aria-expanded=true],:has(:focus-visible,[aria-expanded=true],[aria-invalid=true],:is(input,textarea)[readonly],[data-slot=input-group-control]:disabled)))]:border-[var(--pc-color-input-border-hover,var(--pc-color-input-border,var(--pc-color-border)))]", nd = j("border-[var(--pc-color-input-border,var(--pc-color-border))]", td, "has-[:focus-visible]:border-[var(--pc-color-input-focus-border,var(--pc-palette-input-focus-border,var(--pc-color-input-focus-ring,var(--pc-resolved-theme-foreground))))]", hu, "data-[readonly=true]:border-[var(--pc-color-input-readonly-border,var(--pc-color-input-border,var(--pc-color-border)))]", "data-[readonly=true]:has-[:focus-visible]:border-[var(--pc-color-input-readonly-border,var(--pc-color-input-focus-border,var(--pc-palette-input-focus-border,var(--pc-color-border))))]", "data-[readonly=true]:has-[:focus-visible]:[box-shadow:0_0_0_var(--pc-size-input-focus-ring,3px)_var(--pc-color-input-readonly-focus-ring,var(--pc-color-input-focus-ring))]"), rd = nd, id = j("[background-color:var(--pc-color-input-invalid-background,var(--pc-color-input-background,var(--pc-palette-input-background,var(--pc-resolved-theme-surface))))]", "hover:[background-color:var(--pc-color-input-invalid-background-hover,var(--pc-color-input-invalid-background,var(--pc-color-input-background-hover,var(--pc-color-input-background,var(--pc-palette-input-background,var(--pc-resolved-theme-surface))))))]", "has-[:focus-visible]:[background-color:var(--pc-color-input-invalid-background,var(--pc-color-input-background,var(--pc-palette-input-background,var(--pc-resolved-theme-surface))))]", "has-[:focus-visible]:hover:[background-color:var(--pc-color-input-invalid-background-hover,var(--pc-color-input-invalid-background,var(--pc-color-input-background-hover,var(--pc-color-input-background,var(--pc-palette-input-background,var(--pc-resolved-theme-surface))))))]", "border-[var(--pc-color-input-danger-border,var(--pc-color-input-invalid-border,var(--pc-palette-input-invalid-border,var(--pc-color-destructive-ink,var(--pc-internal-cashier-field-error-fallback)))))]", "has-[:focus-visible]:border-[var(--pc-color-input-invalid-border,var(--pc-palette-input-invalid-border,var(--pc-color-input-focus-border,var(--pc-palette-input-focus-border,var(--pc-color-destructive-ink,var(--pc-internal-cashier-field-error-fallback))))))]", "has-[:focus-visible]:[box-shadow:0_0_0_var(--pc-size-input-focus-ring,3px)_var(--pc-color-input-invalid-focus-ring,var(--pc-color-input-invalid-border,var(--pc-palette-input-invalid-border,var(--pc-color-destructive-ink,var(--pc-internal-cashier-field-error-fallback)))))]"), ad = j("text-[var(--pc-color-input-foreground,var(--pc-color-input-text,currentColor))]", "caret-[var(--pc-color-input-foreground,var(--pc-color-input-text,currentColor))]", "[&:where(input,textarea):read-only:where(:enabled)]:text-[var(--pc-color-input-readonly-foreground,var(--pc-color-foreground-muted))]"), od = "placeholder:text-[var(--pc-color-input-placeholder,var(--pc-color-foreground-muted))]", sd = j("disabled:text-[var(--pc-color-input-disabled-foreground,var(--pc-color-input-invalid-foreground,var(--pc-color-input-error-foreground,var(--pc-internal-cashier-field-error-fallback,var(--pc-resolved-theme-foreground)))))]", "text-[var(--pc-color-input-invalid-foreground,var(--pc-color-input-error-foreground,var(--pc-internal-cashier-field-error-fallback,var(--pc-resolved-theme-foreground))))]", "caret-[var(--pc-color-input-invalid-foreground,var(--pc-color-input-error-foreground,var(--pc-internal-cashier-field-error-fallback,var(--pc-resolved-theme-foreground))))]"), cd = "placeholder:text-[var(--pc-color-input-invalid-placeholder,var(--pc-color-input-placeholder,var(--pc-color-foreground-muted)))]", ld = j("disabled:text-[var(--pc-color-input-disabled-foreground,var(--pc-color-input-foreground,var(--pc-color-input-text,currentColor)))]", "disabled:placeholder:text-[var(--pc-color-input-disabled-foreground,var(--pc-color-input-placeholder,var(--pc-color-foreground-muted)))]"), ud = "text-[var(--pc-color-input-icon,var(--pc-color-foreground-muted))]", dd = j("[font-family:var(--pc-font-input-label-family,inherit)]", "text-[length:var(--pc-font-input-label-size,14px)]", "leading-[var(--pc-font-input-label-line-height,20px)]", "[font-weight:var(--pc-font-input-label-weight,500)]", "[letter-spacing:var(--pc-font-input-label-letter-spacing,inherit)]", "[font-style:var(--pc-font-input-label-style,inherit)]", "[text-transform:var(--pc-font-input-label-text-transform,inherit)]"), fd = j("block max-w-full whitespace-normal [overflow-wrap:anywhere]", dd), pd = j(fd, "text-[var(--pc-color-input-label-foreground,var(--pc-color-foreground-muted))]"), md = "text-[var(--pc-color-input-error-foreground,var(--pc-internal-cashier-field-error-fallback,var(--pc-resolved-theme-foreground)))]", hd = "mb-[var(--pc-space-input-label-gap,0.25rem)]", gd = "gap-[var(--pc-space-input-label-gap,0.25rem)]", _d = "mt-[var(--pc-space-input-label-gap,0.75rem)] block max-w-full", ef = {
	error: "[font-family:var(--pc-font-input-error-family,inherit)] text-[length:var(--pc-font-input-error-size,var(--_pc-input-message-size,14px))] leading-[var(--pc-font-input-error-line-height,var(--_pc-input-message-line-height,20px))] [font-weight:var(--pc-font-input-error-weight,400)] [letter-spacing:var(--pc-font-input-error-letter-spacing,inherit)] [font-style:var(--pc-font-input-error-style,inherit)] [text-transform:var(--pc-font-input-error-text-transform,inherit)]",
	helper: "[font-family:var(--pc-font-input-helper-family,inherit)] text-[length:var(--pc-font-input-helper-size,var(--_pc-input-message-size,14px))] leading-[var(--pc-font-input-helper-line-height,var(--_pc-input-message-line-height,20px))] [font-weight:var(--pc-font-input-helper-weight,400)] [letter-spacing:var(--pc-font-input-helper-letter-spacing,inherit)] [font-style:var(--pc-font-input-helper-style,inherit)] [text-transform:var(--pc-font-input-helper-text-transform,inherit)]"
}, tf = {
	error: "text-[var(--pc-color-input-error-foreground,var(--pc-internal-cashier-field-error-fallback,var(--pc-resolved-theme-foreground)))]",
	helper: "text-[var(--pc-color-input-helper-foreground,var(--pc-color-foreground-muted))]",
	darkError: "text-[var(--pc-color-input-error-foreground,var(--pc-internal-cashier-field-error-fallback,var(--pc-resolved-theme-foreground)))]",
	darkHelper: "text-[var(--pc-color-input-helper-foreground,var(--pc-color-foreground-muted))]"
}, nf = {
	error: `${_d} ${ef.error} ${tf.error}`,
	helper: `${_d} ${ef.helper} ${tf.helper}`,
	darkError: `${_d} ${ef.error} ${tf.darkError}`,
	darkHelper: `${_d} ${ef.helper} ${tf.darkHelper}`
}, rf = "flex items-center", af = ud, of = [pu].join(" "), sf = "px-[var(--pc-space-input-padding-x,0.875rem)]", cf = "px-[var(--pc-space-input-padding-x,0.875rem)]", lf = {
	neutralLight: nd,
	neutralDark: nd,
	errorLight: id,
	errorDark: id
}, uf = "text-[length:var(--pc-font-size-input,var(--pc-internal-cashier-input-size-fallback,16px))] leading-[var(--pc-font-line-height-input,20px)] [font-family:var(--pc-font-input-family,inherit)] [font-weight:var(--pc-font-input-weight,inherit)] [letter-spacing:var(--pc-font-input-letter-spacing,inherit)] [font-size-adjust:var(--pc-font-size-adjust,none)]", df = "py-[var(--pc-space-input-padding-y,0.5rem)]", ff = "py-[var(--pc-space-input-padding-y,0.5rem)]", pf = "py-[var(--pc-space-input-padding-y,0.5rem)]", mf = "py-[var(--pc-space-input-padding-y,0.5rem)]", hf = "py-[calc(var(--pc-space-input-padding-y,0.5rem)*0.75)]", gf = "py-[calc(var(--pc-space-input-padding-y,0.5rem)*0.75)]", _f = `${df} ${uf}`, ep = `${ff} ${uf}`, tp = `${pf} ${uf}`, np = `${mf} ${uf}`, rp = `${hf} ${uf}`, ip = `${gf} ${uf}`, ap = {
	typography: uf,
	padding: {
		default: df,
		hiddenDefault: ff,
		select: pf,
		hiddenSelect: mf,
		compact: hf,
		hiddenCompact: gf
	},
	spacing: {
		default: _f,
		hiddenDefault: ep,
		textarea: `${uf} py-[calc(var(--pc-space-input-padding-y,0.25rem)*3)]`,
		hiddenTextarea: `${uf} py-[calc(var(--pc-space-input-padding-y,0.25rem)*3)]`,
		select: tp,
		hiddenSelect: np,
		compact: rp,
		selectCompact: rp,
		hiddenCompact: ip,
		hiddenSelectCompact: ip
	}
}, op = du, sp = [
	"peer w-full bg-transparent outline-0 px-0",
	ad,
	od,
	op
].join(" "), cp = [
	"peer block w-full min-h-16 resize-none field-sizing-content bg-transparent px-0 outline-0",
	ad,
	od,
	op
].join(" "), lp = {
	container: "flex flex-col",
	label: { floating: "absolute max-w-full overflow-hidden text-ellipsis whitespace-nowrap pointer-events-none leading-tight transition-colors duration-[var(--pc-motion-duration-control,100ms)] motion-reduce:transition-none" },
	control: ap,
	wrapper: {
		base: of,
		inline: "relative flex w-full items-center",
		block: "relative flex w-full",
		spacing: sf,
		spacingCompact: cf,
		spacingWithLabel: sf,
		spacingWithLabelCompact: "px-[var(--pc-space-input-padding-x,0.875rem)]",
		spacingWithoutLabel: cf,
		spacingWithoutLabelCompact: "px-[var(--pc-space-input-padding-x,0.875rem)]",
		tone: lf
	},
	adornment: {
		base: rf,
		dark: af
	},
	gap: "gap-[var(--pc-space-input-gap,0.625rem)]",
	inner: "relative flex-1",
	input: {
		base: sp,
		textarea: cp
	},
	messages: {
		base: _d,
		tone: tf,
		composed: nf
	}
}, up = {
	container: lp.container,
	message: {
		base: _d,
		errorTone: tf.error,
		helperTone: tf.helper,
		darkErrorTone: tf.darkError,
		darkHelperTone: tf.darkHelper
	},
	adornment: {
		base: rf,
		darkTone: af
	}
}, dp = lp.messages.composed, fp = lp.adornment, pp = lp.inner, mp = lp.gap, hp = lp.control, gp = lp.wrapper.inline, _p = lp.wrapper.block, em = lp.wrapper.base, tm = nd, nm = rd, rm = id, im = lp.wrapper.spacingWithLabel, am = lp.wrapper.spacingWithLabelCompact, om = lp.wrapper.spacingWithoutLabel, sm = lp.wrapper.spacingWithoutLabelCompact, cm = lp.input.base, lm = lp.input.textarea, um = "appearance-none [&::-webkit-search-decoration]:hidden [&::-webkit-search-cancel-button]:hidden [&::-webkit-search-results-button]:hidden [&::-webkit-search-results-decoration]:hidden", dm = "appearance-none [font-variant-numeric:tabular-nums] [&::-webkit-calendar-picker-indicator]:hidden [&::-webkit-calendar-picker-indicator]:appearance-none [&::-webkit-inner-spin-button]:hidden [&::-webkit-clear-button]:hidden", fm = j("group relative"), pm = j("pc-menu-option flex min-w-0 w-full items-center justify-between gap-2.5 rounded-[calc(var(--pc-radius-dropdown)-0.25rem)] px-3 py-2 text-start text-sm font-medium", "focus-visible:outline-none", "forced-colors:focus-visible:outline-solid forced-colors:focus-visible:outline-2 forced-colors:focus-visible:outline-offset-2 forced-colors:focus-visible:outline-[CanvasText]", "disabled:cursor-not-allowed disabled:opacity-60"), mm = [
	"w-full border-0 bg-transparent",
	"px-2 py-1.5",
	hp.typography,
	"text-[var(--pc-color-dropdown-search-foreground,var(--pc-color-dropdown-foreground))]",
	"caret-[var(--pc-color-dropdown-search-foreground,var(--pc-color-dropdown-foreground))]",
	"placeholder:text-[var(--pc-color-dropdown-search-placeholder,var(--pc-color-dropdown-muted-foreground))]",
	"disabled:text-[var(--pc-color-dropdown-muted-foreground)]",
	"focus:outline-none",
	"disabled:cursor-default disabled:opacity-60"
].join(" ");
function hm({ leading: e, label: t, description: n, trailing: r, labelId: i, descriptionId: a }) {
	return /* @__PURE__ */ Z(li, { children: [
		e && /* @__PURE__ */ X("span", {
			"data-pc-ui": "",
			className: "flex h-4 w-4 shrink-0 items-center justify-center",
			children: e
		}),
		/* @__PURE__ */ Z("span", {
			"data-pc-ui": "",
			className: "min-w-0 flex-1",
			children: [/* @__PURE__ */ X("span", {
				"data-pc-ui": "",
				id: i,
				className: "block break-words text-sm text-current",
				children: t
			}), n && /* @__PURE__ */ X("span", {
				"data-pc-ui": "",
				id: a,
				className: "mt-0.5 block text-xs text-[var(--pc-color-dropdown-muted-foreground)]",
				children: n
			})]
		}),
		r
	] });
}
var gm = j("pc-popup-motion pc-inverted-menu", "overflow-x-hidden overflow-y-auto rounded-[var(--pc-radius-dropdown,var(--pc-radius-2xl))] [background:var(--pc-color-dropdown-background,var(--pc-resolved-theme-surface))] text-[var(--pc-color-dropdown-foreground,var(--pc-resolved-theme-foreground))]", "border border-[var(--pc-color-dropdown-border,var(--pc-color-border))] p-[var(--pc-space-dropdown-padding,0.375rem)] shadow-lg outline-none"), _m = j("w-max min-w-[min(max(9rem,var(--anchor-width)),var(--available-width))]", "max-h-[var(--available-height)] max-w-[var(--available-width)]"), eh = /*#__PURE__*/ J.createContext(void 0);
process.env.NODE_ENV !== "production" && (eh.displayName = "PopoverRootContext");
function th(e) {
	let t = J.useContext(eh);
	if (t === void 0 && !e) throw Error(process.env.NODE_ENV === "production" ? ur(47) : "Base UI: PopoverRootContext is missing. Popover parts must be placed within <Popover.Root>.");
	return t;
}
// ../../node_modules/@base-ui/react/popover/store/PopoverStore.mjs
var nh = {
	...me,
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
}, rh = class extends ct {
	constructor(e, t, n) {
		let r = new et();
		super(ih(e, r, t, n), ah(r), nh);
	}
	setOpen = (e, t) => {
		let n = t.reason === or, r = t.reason === "trigger-press" && t.event.detail === 0, i = !e && (t.reason === "escape-key" || t.reason == null), a = ot(t), o = this.select("activeTriggerId");
		if (!e && t.reason === "close-press" && t.trigger == null && o != null && (t.trigger = this.context.triggerElements.getById(o) ?? this.select("activeTriggerElement") ?? void 0), this.context.onOpenChange?.(e, t), t.isCanceled) return;
		this.state.floatingRootContext.dispatchOpenChange(e, t);
		let s = () => {
			let n = rn(this.state, e, t.trigger, a());
			n.openChangeReason = t.reason, this.update(n);
		}, c;
		n ? (this.set("stickIfOpen", !0), this.context.stickIfOpenTimeout.start(500, () => {
			this.set("stickIfOpen", !1);
		}), ui.flushSync(s)) : s(), r ? c = "click" : i ? c = "dismiss" : t.reason === "focus-out" && (c = "focus"), this.set("instantType", c);
	};
};
function ih(e, t, n, r = !1) {
	let i = {
		...ge(t, n, r),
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
function ah(e) {
	return {
		popupRef: /*#__PURE__*/ J.createRef(),
		onOpenChange: void 0,
		onOpenChangeComplete: void 0,
		triggerFocusTargetRef: /*#__PURE__*/ J.createRef(),
		beforeContentFocusGuardRef: /*#__PURE__*/ J.createRef(),
		stickIfOpenTimeout: new b(),
		triggerElements: e
	};
}
// ../../node_modules/@base-ui/react/popover/root/PopoverRoot.mjs
var oh = ne(function({ props: e }) {
	let { children: t, open: r, defaultOpen: i = !1, onOpenChange: a, onOpenChangeComplete: o, modal: s = !1, handle: c, triggerId: l, defaultTriggerId: u = null } = e, d = function(e, t) {
		let n = sn((e, n) => new rh(t, e, n));
		return J.useEffect(() => n.context.stickIfOpenTimeout.disposeEffect(), [n]), n;
	}(c, {
		modal: s,
		open: i,
		openProp: r,
		activeTriggerId: u,
		triggerIdProp: l
	});
	d.useControlledProp("openProp", r), d.useControlledProp("triggerIdProp", l);
	let f = d.useState("open"), p = d.useState("mounted"), m = d.useState("payload");
	d.useContextCallback("onOpenChange", a), d.useContextCallback("onOpenChangeComplete", o), pn(d, f), fn(d);
	let { forceUnmount: h } = mt(f, d, () => {
		d.update({
			stickIfOpen: !0,
			openChangeReason: null
		});
	});
	d.useSyncedValues({ modal: s }), J.useEffect(() => {
		f || d.context.stickIfOpenTimeout.clear();
	}, [d, f]), J.useImperativeHandle(e.actionsRef, () => ({
		unmount: h,
		close: () => d.setOpen(!1, _e(pt))
	}), [h, d]);
	let g = f || p;
	return /*#__PURE__*/ Z(eh.Provider, {
		value: d,
		children: [
			c && /*#__PURE__*/ X(n, {
				handle: c,
				store: d
			}),
			g && /*#__PURE__*/ X(ch, {
				store: d,
				modal: s
			}),
			typeof t == "function" ? t({ payload: m }) : t
		]
	});
});
process.env.NODE_ENV !== "production" && (oh.displayName = "PopoverRootComponent");
function sh(e) {
	return th(!0) ? /*#__PURE__*/ X(oh, { props: e }) : /*#__PURE__*/ X(_n, { children: /*#__PURE__*/ X(oh, { props: e }) });
}
function ch({ store: e, modal: t }) {
	let n = e.useState("floatingRootContext"), r = ut(n, { outsidePressEvent: {
		mouse: t === "trap-focus" ? "sloppy" : "intentional",
		touch: "sloppy"
	} }), i = r.reference, a = r.floating;
	return rt(e, {
		activeTriggerProps: i,
		inactiveTriggerProps: i,
		popupProps: a
	}), null;
}
// ../../node_modules/@base-ui/react/popover/portal/PopoverPortalContext.mjs
var lh = /*#__PURE__*/ J.createContext(void 0);
process.env.NODE_ENV !== "production" && (lh.displayName = "PopoverPortalContext");
function uh() {
	let e = J.useContext(lh);
	if (e === void 0) throw Error(process.env.NODE_ENV === "production" ? ur(45) : "Base UI: <Popover.Portal> is missing.");
	return e;
}
// ../../node_modules/@base-ui/react/popover/portal/PopoverPortal.mjs
var dh = /*#__PURE__*/ J.forwardRef(function(e, t) {
	let { keepMounted: n = !1, ...r } = e;
	return th().useState("mounted") || n ? /*#__PURE__*/ X(lh.Provider, {
		value: n,
		children: /*#__PURE__*/ X(f, {
			ref: t,
			...r
		})
	}) : null;
});
process.env.NODE_ENV !== "production" && (dh.displayName = "PopoverPortal");
// ../../node_modules/@base-ui/react/popover/positioner/PopoverPositionerContext.mjs
var fh = /*#__PURE__*/ J.createContext(void 0);
process.env.NODE_ENV !== "production" && (fh.displayName = "PopoverPositionerContext");
function ph() {
	let e = J.useContext(fh);
	if (!e) throw Error(process.env.NODE_ENV === "production" ? ur(46) : "Base UI: PopoverPositionerContext is missing. PopoverPositioner parts must be placed within <Popover.Positioner>.");
	return e;
}
// ../../node_modules/@base-ui/react/popover/positioner/PopoverPositioner.mjs
var mh = /*#__PURE__*/ J.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, anchor: a, positionMethod: o, side: s, align: c, sideOffset: l, alignOffset: u, collisionBoundary: f = "clipping-ancestors", collisionPadding: p, arrowPadding: m, sticky: h, disableAnchorTracking: g = !1, collisionAvoidance: _ = en, ...v } = e, y = th(), b = uh(), x = cr(), S = y.useState("floatingRootContext"), C = y.useState("mounted"), w = y.useState("open"), T = y.useState("openChangeReason"), E = y.useState("activeTriggerElement"), D = y.useState("modal"), O = y.useState("openMethod"), ee = y.useState("positionerElement"), te = y.useState("instantType"), ne = y.useState("transitionStatus"), k = y.useState("adaptiveOrigin"), A = J.useRef(null), j = d(ee), M = le({
		anchor: a,
		floatingRootContext: S,
		positionMethod: o,
		mounted: C,
		side: s,
		sideOffset: l,
		align: c,
		alignOffset: u,
		arrowPadding: m,
		collisionBoundary: f,
		collisionPadding: p,
		sticky: h,
		disableAnchorTracking: g,
		keepMounted: b,
		nodeId: x,
		collisionAvoidance: _,
		adaptiveOrigin: k
	}), N = S.useState("domReferenceElement");
	q(() => {
		let e = N, t = A.current;
		if (e && (A.current = e), t && e && e !== t) {
			y.set("instantType", void 0);
			let e = new AbortController();
			return j(() => {
				y.set("instantType", "trigger-change");
			}, e.signal), () => {
				e.abort();
			};
		}
	}, [
		N,
		j,
		y
	]);
	let re = D === !0 && T !== "trigger-hover";
	rl(w && re, O === "touch", ee, E);
	let ie = y.useStateSetter("positionerElement"), P = {
		open: w,
		side: M.side,
		align: M.align,
		anchorHidden: M.anchorHidden,
		instant: te
	}, F = lr(e, P, {
		styles: M.positionerStyles,
		transitionStatus: ne,
		props: v,
		refs: [t, ie],
		hidden: !C,
		inert: !w
	});
	return /*#__PURE__*/ Z(fh.Provider, {
		value: M,
		children: [C && re && /*#__PURE__*/ X(cc, {
			inert: ds(!w),
			cutout: E
		}), /*#__PURE__*/ X(nt, {
			id: x,
			children: F
		})]
	});
});
process.env.NODE_ENV !== "production" && (mh.displayName = "PopoverPositioner");
// ../../node_modules/@base-ui/react/utils/closePart.mjs
var hh = /*#__PURE__*/ J.createContext(void 0);
process.env.NODE_ENV !== "production" && (hh.displayName = "ClosePartContext");
// ../../node_modules/@base-ui/react/popover/popup/PopoverPopup.mjs
var gh = /*#__PURE__*/ J.forwardRef(function(e, t) {
	let { render: n, className: r, style: a, initialFocus: s, finalFocus: c, ...l } = e, u = th(), d = ph(), f = ps(!0) != null, { context: p, hasClosePart: m } = function() {
		let [e, t] = J.useState(0), n = R(() => (t((e) => e + 1), () => {
			t((e) => Math.max(0, e - 1));
		}));
		return {
			context: J.useMemo(() => ({ register: n }), [n]),
			hasClosePart: e > 0
		};
	}(), h = u.useState("open"), g = u.useState("openMethod"), _ = u.useState("instantType"), v = u.useState("transitionStatus"), y = u.useState("popupProps"), b = u.useState("titleElementId"), x = u.useState("descriptionElementId"), S = u.useState("modal"), w = u.useState("mounted"), T = u.useState("openChangeReason"), E = u.useState("activeTriggerElement"), D = u.useState("floatingRootContext"), O = D.useState("floatingId"), ee = u.useState("disabled"), te = u.useState("openOnHover"), ne = u.useState("closeDelay");
	L({
		open: h,
		ref: u.context.popupRef,
		onComplete() {
			h && u.context.onOpenChangeComplete?.(!0);
		}
	}), C(D, {
		enabled: te && !ee,
		closeDelay: ne
	});
	let k = s === void 0 ? hn(u.context.popupRef) : s, A = S !== !1 && m;
	u.useSyncedValue("focusManagerModal", A);
	let j = u.useStateSetter("popupElement"), M = {
		open: h,
		side: d.side,
		align: d.align,
		instant: _,
		transitionStatus: v
	}, N = i("div", e, {
		state: M,
		ref: [
			t,
			u.context.popupRef,
			j
		],
		props: [
			y,
			{
				id: O,
				role: "dialog",
				...re,
				"aria-labelledby": b,
				"aria-describedby": x,
				onKeyDown(e) {
					f && tc.has(e.key) && e.stopPropagation();
				}
			},
			o(v),
			l
		],
		stateAttributesMapping: an
	});
	return /*#__PURE__*/ X(ns, {
		context: D,
		openInteractionType: g,
		modal: A,
		disabled: !w || T === "trigger-hover",
		initialFocus: k,
		returnFocus: c,
		restoreFocus: "popup",
		previousFocusableElement: F(E) ? E : void 0,
		nextFocusableElement: u.context.triggerFocusTargetRef,
		beforeContentFocusGuardRef: u.context.beforeContentFocusGuardRef,
		children: /*#__PURE__*/ X(hh.Provider, {
			value: p,
			children: N
		})
	});
});
process.env.NODE_ENV !== "production" && (gh.displayName = "PopoverPopup");
// ../ui-foundation/src/lib/nativeInputEvents.ts
var _h, eg = () => {
	if (_h !== void 0) return _h ?? void 0;
	let e = (typeof globalThis == "object" ? globalThis : void 0)?.Event;
	return (_h = typeof e == "function" ? e : null) ?? void 0;
}, tg = (e) => {
	let t = eg();
	if (!t) return;
	let n = { bubbles: !0 }, r = new t("input", n);
	e.dispatchEvent?.(r);
	let i = new t("change", n);
	e.dispatchEvent?.(i);
}, ng = "value", rg = /* @__PURE__ */ new WeakMap(), ig = (e) => {
	let t = Object.getPrototypeOf(e);
	if (!t) return;
	let n = rg.get(t);
	if (n !== void 0) return n ?? void 0;
	let r = Object.getOwnPropertyDescriptor(t, ng)?.set;
	if (!r || typeof r != "function") {
		rg.set(t, null);
		return;
	}
	let i = (e, t) => {
		Reflect.apply(r, e, [t]);
	};
	return rg.set(t, i), i;
}, ag = (e, t) => {
	let n = ig(e);
	n ? n(e, t) : Reflect.set(e, ng, t);
}, og = (e, t) => {
	if (e && typeof e == "object" && typeof t == "string") return t.split(".").reduce((e, t) => {
		if (e && typeof e == "object") return e[t];
	}, e);
}, sg = (e, t) => {
	if (e) {
		if (typeof e == "function") e(t);
		else try {
			e.current = t;
		} catch {}
	}
}, cg = (e) => {
	if (e != null) {
		if (typeof e == "string") return e;
		if (e instanceof Error) return e.message;
		if (typeof e == "number" || typeof e == "boolean") return String(e);
	}
}, lg = (e) => e == null ? !1 : typeof e == "string" ? e.length > 0 : typeof e == "number" ? !Number.isNaN(e) : typeof e == "boolean" ? !0 : Array.isArray(e) ? e.length > 0 : e instanceof Date && !Number.isNaN(e.getTime()), ug = (e) => typeof e == "object" && !!e, dg = (e, t) => {
	if (t && ug(e)) return og(e, t);
}, fg = (e) => e ? typeof e == "boolean" ? e : Array.isArray(e) ? e.some(fg) : ug(e) ? Object.values(e).some(fg) : !!e : !1, pg = ({ forwardedRef: e, field: t, meta: n, form: r, innerRef: i, id: a, name: o, value: s, defaultValue: c, explicitError: l, helperText: u, onChange: d, onBlur: f }) => {
	let p = t?.name ?? o, m = ri(), h = a ?? `${p ?? "field"}-${m}`, { errors: g, touched: _, submitCount: v } = r ?? {}, y = ug(g) ? g : void 0, b = ug(_) ? _ : void 0, x = v ?? 0, S = l ?? n?.error ?? dg(y, p), C = n?.touched ?? dg(b, p), w = !!(t || r || n), T = S != null, E = w && fg(b), D = T && (l !== void 0 || !w || C || E || x > 0) ? l ?? cg(S) : void 0, O = D ? void 0 : u, ee = Y((t) => {
		sg(e, t), sg(i, t);
	}, [e, i]), te = Y((e) => {
		t?.onChange(e), d?.(e);
	}, [t, d]), ne = Y((e) => {
		t?.onBlur(e), f?.(e);
	}, [t, f]), k = t?.value ?? s, A = lg(k ?? c), j = {};
	return j.ref = ee, j.onBlur = ne, j.onChange = te, j.id = h, p !== void 0 && (j.name = p), k === void 0 ? c !== void 0 && (j.defaultValue = c) : j.value = k, {
		inputId: h,
		resolvedName: p,
		mergedRef: ee,
		handleChange: te,
		handleBlur: ne,
		resolvedValue: k,
		hasValue: A,
		errorContent: D,
		helperContent: O,
		sharedProps: j
	};
}, mg = ({ value: e, required: t = !1, validation: n, validationMode: r = "local", metaTouched: i, submitCount: a, resolvedName: o, setFieldError: s, handleChange: c, handleBlur: l, setManagedError: u, getValueFromChangeEvent: d, getValueFromBlurEvent: f, normalizeValue: p }) => {
	let { config: m, evaluate: h } = ai(() => oa(n, { forceRequired: t }), [t, n]), g = r === "local" && !!m;
	ni(() => {
		r === "external" && u(void 0);
	}, [r, u]);
	let _ = Y((e) => p ? p(e) : e, [p]), v = oi({ display: !1 }), y = oi(0), b = Y(() => {
		let e = y.current;
		return () => {
			e === y.current && (v.current = { display: !1 }, u(void 0));
		};
	}, [u]), x = Y((e, t) => {
		let n = typeof e == "string" ? e : void 0, r = v.current;
		(r.message !== n || r.display !== t) && (v.current = {
			message: n,
			display: t
		}, s && o && s(o, n), u(t ? n : void 0));
	}, [
		o,
		s,
		u
	]), S = Y((e, t) => {
		if (!g) return;
		let n = _(e);
		return h(n, { includeRequired: t });
	}, [
		h,
		_,
		g
	]);
	ni(() => {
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
	let C = Y((e) => {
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
	]), w = Y((t) => {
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
}, hg = /* @__PURE__ */ new Set([
	"true",
	"1",
	"yes",
	"y",
	"on"
]), gg = /* @__PURE__ */ new Set([
	"false",
	"0",
	"no",
	"n",
	"off",
	""
]), _g = (e) => {
	if (typeof e == "boolean") return e;
	if (typeof e == "number") return Number.isNaN(e) ? void 0 : e !== 0;
	if (typeof e == "string") {
		let t = e.trim().toLowerCase();
		return hg.has(t) ? !0 : !gg.has(t) && void 0;
	}
};
// ../ui-foundation/src/lib/icons/CloseIcon.tsx
function e_({ className: e, strokeWidth: t = fe }) {
	return /* @__PURE__ */ X(st, {
		"data-pc-ui": "",
		size: 16,
		"aria-hidden": "true",
		focusable: "false",
		className: e,
		strokeWidth: t
	});
}
// ../ui-foundation/src/lib/InputClearButton.tsx
function t_({ label: e, onClear: t }) {
	return /* @__PURE__ */ X(ft, {
		type: "button",
		variant: "neutral",
		appearance: "ghost",
		size: "xs",
		iconOnly: !0,
		label: e,
		leadingIcon: /* @__PURE__ */ X(e_, {}),
		"data-slot": "input-clear-button",
		onMouseDown: (e) => {
			e.preventDefault();
		},
		onClick: (e) => {
			e.preventDefault(), e.stopPropagation(), t();
		}
	});
}
function n_(e) {
	!e || e.disabled || e.readOnly || (ag(e, ""), tg(e), e.focus({ preventScroll: !0 }));
}
// ../ui-foundation/src/lib/FormFieldLabelContext.tsx
var r_ = hr({ hideLabel: !1 }), i_ = ({ hideLabel: e = !1, children: t }) => /* @__PURE__ */ X(r_.Provider, {
	value: { hideLabel: e },
	children: t
}), a_ = () => ti(r_), o_ = hr({
	isGrouped: !1,
	reserveChildMessageSpace: !0,
	suppressChildMessages: !1
}), s_ = ({ children: e, reserveChildMessageSpace: t = !1, suppressChildMessages: n = !0 }) => /* @__PURE__ */ X(o_.Provider, {
	value: {
		isGrouped: !0,
		reserveChildMessageSpace: t,
		suppressChildMessages: n
	},
	children: e
}), c_ = () => ti(o_), l_ = "__pcSupportsResponsivePreferenceFieldChrome", u_ = (e) => (e[l_] = !0, e);
// ../ui-foundation/src/lib/utils/text.ts
function d_(e) {
	if (typeof e == "string" || typeof e == "number") return String(e);
}
// ../ui-foundation/src/lib/FieldControlAction.tsx
var f_ = "__pcSupportsFieldControlAction", p_ = (e) => (e[f_] = !0, e), m_ = hr(null), h_ = m_.Provider;
function g_({ children: e }) {
	let t = ti(m_);
	return /* @__PURE__ */ X(h_, {
		value: null,
		children: t ? /* @__PURE__ */ Z("div", {
			"data-pc-ui": "",
			"data-slot": "field-control-action-row",
			className: j("flex w-full min-w-0 gap-3", t.alignment === "start" ? "items-start" : "items-center"),
			children: [/* @__PURE__ */ X("div", {
				"data-pc-ui": "",
				className: "min-w-0 flex-1",
				children: e
			}), /* @__PURE__ */ X("div", {
				"data-pc-ui": "",
				"data-slot": "field-control-action",
				className: "flex shrink-0",
				children: t.action
			})]
		}) : e
	});
}
// ../ui-foundation/src/lib/FieldLayout.tsx
function __({ styles: e, tone: t = "light", messageClassName: n, error: r, helper: i, errorClassName: a, helperClassName: o, reserveSpace: s = !0, messageId: c }) {
	let l = d_(r), u = d_(i), d = W(e.error, t === "dark" ? e.darkErrorTone : void 0, n, a), f = W(e.helper, t === "dark" ? e.darkHelperTone : void 0, n, o);
	if (r) return /* @__PURE__ */ X("span", {
		"data-pc-ui": "",
		id: c,
		"data-slot": "field-message",
		className: d,
		title: l,
		role: "alert",
		children: r
	});
	if (i) return /* @__PURE__ */ X("span", {
		"data-pc-ui": "",
		id: c,
		"data-slot": "field-message",
		className: f,
		title: u,
		children: i
	});
	if (!s) return null;
	let p = W(f, "opacity-0 select-none pointer-events-none");
	return /* @__PURE__ */ X("span", {
		"data-pc-ui": "",
		id: c,
		"data-slot": "field-message",
		className: p,
		"aria-hidden": "true",
		children: "message placeholder"
	});
}
function e1({ baseClassName: e, containerClassName: t, belowFieldContent: n, belowFieldContentClassName: r, belowFieldContentInheritsTheme: i = !0, children: a, style: o, dataTheme: s, ...c }) {
	let l = W(e, pr("field"), t), { styles: u, tone: d, messageClassName: f, error: p, helper: m, errorClassName: h, helperClassName: g, reserveSpace: _, messageId: v } = c, y = n == null ? null : /* @__PURE__ */ X("div", {
		"data-pc-ui": "",
		"data-slot": "field-below-content",
		className: W("mt-4", r),
		children: /* @__PURE__ */ X(h_, {
			value: null,
			children: n
		})
	}), b = _ !== !1 || p || m ? /* @__PURE__ */ X(h_, {
		value: null,
		children: /* @__PURE__ */ X(__, {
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
	return i ? /* @__PURE__ */ Z("div", {
		"data-pc-ui": "",
		className: l,
		style: o,
		"data-theme": s,
		children: [
			a,
			y,
			b
		]
	}) : /* @__PURE__ */ Z("div", {
		"data-pc-ui": "",
		className: l,
		style: o,
		children: [
			/* @__PURE__ */ X("div", {
				"data-pc-ui": "",
				"data-theme": s,
				children: a
			}),
			y,
			b && /* @__PURE__ */ X("div", {
				"data-pc-ui": "",
				"data-theme": s,
				children: b
			})
		]
	});
}
// ../ui-foundation/src/lib/formFieldVisuals.ts
var t1 = "pointer-events-none h-4 w-4 shrink-0 transition-transform duration-[var(--pc-motion-duration-disclosure,160ms)] ease-[var(--pc-motion-ease-reveal)] motion-reduce:transition-none", n1 = ({ hideLabel: e, isCompact: t, withLabelDefaultClassName: n, hiddenLabelDefaultClassName: r, withLabelCompactClassName: i, hiddenLabelCompactClassName: a }) => e ? t ? a ?? r : r : t ? i ?? n : n, r1 = ({ isOpen: e = !1, spinOnGroupFocus: t = !1 }) => j(t1, e && "rotate-180", t && "group-focus-within:rotate-180"), i1 = (e) => r1(e), a1 = ({ variant: e, hasError: t = !1 }) => ({
	variant: e,
	dataTheme: e === "neutral" ? void 0 : rr(e)
}), o1 = "pc-skeleton-shimmer block max-w-full rounded-[calc(var(--pc-radius-lg)*4)] [background:var(--pc-color-depth-3,var(--pc-palette-inset-background))] motion-reduce:animate-none", s1 = _r(function({ as: e = "div", className: t, "aria-hidden": n = !0, "data-slot": r, ...i }, a) {
	let o = {
		...i,
		"data-pc-ui": "",
		ref: a,
		"aria-hidden": n,
		"data-slot": r ?? "skeleton",
		className: W(o1, t)
	};
	return gr(e, o);
});
s1.displayName = "Skeleton";
// ../ui-foundation/src/lib/icons/ChevronDownIcon.tsx
function c1({ className: e, strokeWidth: t = fe }) {
	return /* @__PURE__ */ X(v, {
		"data-pc-ui": "",
		size: 16,
		"aria-hidden": "true",
		focusable: "false",
		className: e,
		strokeWidth: t
	});
}
// ../ui-foundation/src/lib/icons/SearchIcon.tsx
function l1({ className: e, strokeWidth: t = fe }) {
	return /* @__PURE__ */ X(on, {
		"data-pc-ui": "",
		size: 20,
		"aria-hidden": "true",
		focusable: "false",
		className: e,
		strokeWidth: t
	});
}
// ../ui-foundation/src/lib/Input.tsx
var u1 = ei(async () => ({ default: (await import("./SingleDatePicker-DYBKZBAz.js")).SingleDatePicker })), d1 = (e) => e == null ? "" : Array.isArray(e) ? e.join(",") : String(e), f1 = (e, t) => Number.isNaN(e) ? t : e <= 0 ? 0 : e >= t ? t : e, p1 = (e, t, n) => {
	if (!t) return 0;
	let r = f1(n, t.length);
	return r <= 0 ? 0 : e.parseUserInput(t.slice(0, r)).length;
}, m1 = (e, t, n) => {
	if (n <= 0) return 0;
	if (n >= e.parseUserInput(t).length) return t.length;
	for (let r = 0; r <= t.length; r += 1) if (e.parseUserInput(t.slice(0, r)).length >= n) return r;
	return t.length;
}, h1 = (e, t, n, r) => {
	let i = t.length, a = r.start ?? r.end ?? i, o = r.end ?? r.start ?? i, s = Math.min(a, o), c = Math.max(a, o), l = p1(e, t, s), u = p1(e, t, c);
	return {
		start: m1(e, n, l),
		end: m1(e, n, u)
	};
}, g1 = (e) => !!e && typeof e == "object" && ("start" in e || "end" in e), _1 = (e, t) => {
	if (g1(e)) return {
		start: f1(e.start ?? t, t),
		end: f1(e.end ?? t, t)
	};
	let n = f1(typeof e == "number" ? e : t, t);
	return {
		start: n,
		end: n
	};
}, e0 = (e, t) => {
	try {
		let n = t.start ?? t.end ?? null, r = t.end ?? t.start ?? null;
		e.setSelectionRange(n, r);
	} catch {}
}, t0 = /* @__PURE__ */ new Set([
	"belowFieldContent",
	"belowFieldContentClassName",
	"belowFieldContentInheritsTheme",
	"containerClassName",
	"density",
	"error",
	"errorClassName",
	"field",
	"form",
	"helperClassName",
	"helperText",
	"hideLabel",
	"innerRef",
	"inputClassName",
	"label",
	"labelClassName",
	"messageClassName",
	"meta",
	"reserveMessageSpace",
	"skeleton",
	"validation",
	"validationMode",
	"variant"
]), n0 = (e) => e ? Object.fromEntries(Object.entries(e).filter(([e, t]) => !t0.has(e) || e === "form" && typeof t == "string")) : {}, $ = {
	container: up.container,
	layout: {
		labelOffset: "left-0",
		compactLabelOffset: "left-0",
		textareaLabelOffset: "left-0",
		wrapperSpacing: im,
		wrapperSpacingCompact: am,
		wrapperHiddenSpacing: om,
		wrapperHiddenSpacingCompact: sm,
		inputSpacing: hp.spacing.default,
		hiddenInputSpacing: hp.spacing.hiddenDefault,
		textareaSpacing: hp.spacing.textarea,
		hiddenTextareaSpacing: hp.spacing.hiddenTextarea,
		compactInputSpacing: hp.spacing.compact,
		hiddenCompactInputSpacing: hp.spacing.hiddenCompact,
		compactTextareaSpacing: hp.spacing.compact,
		hiddenCompactTextareaSpacing: hp.spacing.hiddenCompact
	},
	label: {
		above: pd,
		aboveWrapper: `flex w-full min-w-0 flex-col ${gd}`
	},
	input: { base: `${cm} ${ld}` },
	textarea: {
		base: `${lm} ${ld}`,
		disabled: "disabled:cursor-not-allowed"
	},
	wrapper: {
		base: em,
		text: gp,
		textarea: _p,
		neutral: tm,
		raised: nm,
		error: rm
	},
	adornment: {
		base: fp.base,
		disabled: "text-[var(--pc-color-input-disabled-foreground,var(--pc-color-input-icon,var(--pc-color-foreground-muted)))]"
	},
	message: {
		error: dp.error,
		helper: dp.helper,
		darkErrorTone: up.message.darkErrorTone,
		darkHelperTone: up.message.darkHelperTone
	},
	inner: pp,
	gapWithAdornment: mp
}, r0 = _r(function({ variant: e, label: t, hideLabel: n, helperText: r, belowFieldContent: i, belowFieldContentClassName: a, belowFieldContentInheritsTheme: o = !0, error: s, containerClassName: c, className: u, inputClassName: d, labelClassName: f, messageClassName: p, helperClassName: m, errorClassName: h, field: g, meta: _, form: v, innerRef: y, as: b, type: x, dateTimeZone: S = "local", onChange: C, onBlur: w, onFocus: T, id: E, name: D, value: O, defaultValue: ee, leadingAdornment: te, trailingAdornment: ne, clearable: k, clearLabel: A = "Clear", copyValue: j, copyLabel: M = "Copy", copiedLabel: N = "Copied", copyErrorLabel: re = "Could not copy", copyButtonProps: P, leadingAdornmentClassName: F, trailingAdornmentClassName: ae, validation: oe, validationMode: I = "internal", required: L, density: R = "default", reserveMessageSpace: se, skeleton: z = !1, formattingAdapter: B, inputProps: ce, ...le }, ue) {
	let [de, fe] = si(), pe = s ?? de, { status: me, copy: he } = mn(), { inputId: ge, resolvedName: _e, handleChange: et, handleBlur: tt, hasValue: nt, errorContent: rt, helperContent: it, sharedProps: V, resolvedValue: H } = pg({
		forwardedRef: ue,
		field: g,
		meta: _,
		form: v,
		innerRef: y,
		id: E,
		name: D,
		value: O,
		defaultValue: ee,
		explicitError: pe,
		helperText: r,
		onChange: C,
		onBlur: w
	}), { isGrouped: U, reserveChildMessageSpace: at, suppressChildMessages: ot } = c_(), st = U && ot, ct = rt, lt = st ? void 0 : rt, ut = st ? void 0 : it, dt = `${ge}-message`, pt = R === "compact", mt = W(pt ? "[--_pc-input-message-size:12px] [--_pc-input-message-line-height:16px]" : void 0, p), ht = b === "textarea" || x === "textarea", gt = typeof x == "string" ? x.toLowerCase() : x, _t = !z && (!!ct || le["aria-invalid"] === !0 || le["aria-invalid"] === "true"), { dataTheme: G } = a1({
		variant: e,
		hasError: _t
	}), en = !ht && gt === "datetime-local", nn = en || !ht && gt === "date", rn = !ht && gt === "search", an = !ht, on = v?.setFieldValue, sn = Y((e) => an && typeof e == "boolean" ? String(e) : e, [an]), K = ai(() => ({
		...n0(ce),
		...n0(le)
	}), [ce, le]), cn = ai(() => {
		if (!an) return V;
		let e = { ...V };
		return "value" in e && (e.value = sn(e.value)), "defaultValue" in e && (e.defaultValue = sn(e.defaultValue)), e;
	}, [
		sn,
		V,
		an
	]), un = oi(null), dn = oi(null), fn = oi(!1), pn = Y((e) => {
		dn.current = e;
	}, []), { ref: hn, ...gn } = cn, _n = Object.prototype.hasOwnProperty.call(gn, "value"), q = Object.prototype.hasOwnProperty.call(gn, "defaultValue"), er = _n ? gn.value : void 0, tr = q ? gn.defaultValue : void 0, nr = _n, rr = nt ? !0 : _n ? lg(er) : q ? lg(tr) : ee !== void 0 && lg(ee), [ir, ar] = si(rr), [or, sr] = si(() => sn(tr ?? ee)), [cr, lr] = si(), ur = () => {
		lr((e) => e && {
			...e,
			open: !1
		});
	}, dr = (e) => {
		lr((t) => ({
			value: t?.open ? t.value : un.current?.value ?? "",
			open: !0,
			focusPopup: e,
			session: t?.open ? t.session : (t?.session ?? 0) + 1
		}));
	}, fr = nr ? nt : ir, pr = Y((e) => {
		let t = e.currentTarget;
		if (t instanceof HTMLInputElement) return t.type === "checkbox" ? t.checked : t.value;
		if (t instanceof HTMLTextAreaElement) return t.value;
	}, []), J = Y((e) => {
		fe(e);
	}, [fe]), hr = Y((e) => B ? d1(B.parseUserInput(e.value)) : e.value, [B]), gr = Y((e) => hr(e.currentTarget), [hr]), { onChange: _r, onBlur: ei, normalizedValidation: ti, prepareValidationReset: ri } = mg({
		value: nr ? H : or,
		required: I !== "external" && L,
		validation: I === "external" ? void 0 : oe,
		validationMode: I === "external" ? "external" : "local",
		metaTouched: _?.touched,
		submitCount: v?.submitCount,
		resolvedName: _e,
		setFieldError: v?.setFieldError,
		handleChange: et,
		handleBlur: tt,
		setManagedError: J,
		getValueFromChangeEvent: pr,
		getValueFromBlurEvent: gr,
		normalizeValue: sn
	}), ci = (e) => {
		if (!nr) {
			sr(pr(e));
			let t = e.currentTarget;
			t instanceof HTMLInputElement ? t.type === "checkbox" ? ar(t.checked) : ar(t.value.length > 0) : t instanceof HTMLTextAreaElement && ar(t.value.length > 0);
		}
		_r(e);
	}, ui = (e) => {
		nr || (sr(hr(e.currentTarget)), ar(e.currentTarget.value.length > 0)), ei(e);
	};
	ni(() => {
		an && on && _e && typeof H == "boolean" && on(_e, String(H), !1);
	}, [
		_e,
		H,
		on,
		an
	]);
	let { hideLabel: di } = a_(), fi = t ?? _e ?? "", pi;
	typeof fi == "string" ? pi = fi : typeof K["aria-label"] == "string" && (pi = K["aria-label"]);
	let mi = d_(fi), hi = n ?? (rn || U ? !0 : di) ?? !1, gi = se ?? (U && !at ? !1 : void 0), _i = !hi && (typeof t != "string" || t.length !== 0), ea = n1({
		hideLabel: hi,
		isCompact: pt,
		withLabelDefaultClassName: $.layout.wrapperSpacing,
		hiddenLabelDefaultClassName: $.layout.wrapperHiddenSpacing,
		withLabelCompactClassName: $.layout.wrapperSpacingCompact,
		hiddenLabelCompactClassName: $.layout.wrapperHiddenSpacingCompact
	}), ta = d1(j), na = !ht && ta.length > 0, { className: ra, disabled: ia, id: aa, tabIndex: oa, title: sa, "data-testid": ca, "data-payment-field-display-copy": la } = P ?? {}, ua = {
		idle: M,
		copied: N,
		error: re
	}[me], da = pi && pi.trim().length > 0 ? `${ua} ${pi}` : ua, fa = na ? /* @__PURE__ */ Z(li, { children: [/* @__PURE__ */ X("span", {
		"data-pc-ui": "",
		role: "status",
		"aria-live": "polite",
		className: "sr-only",
		children: me === "idle" ? "" : da
	}), /* @__PURE__ */ X(ft, {
		id: aa,
		type: "button",
		variant: "neutral",
		appearance: "ghost",
		size: "xs",
		iconOnly: !0,
		showTooltip: !0,
		label: ua,
		"aria-label": da,
		title: sa,
		leadingIcon: X(me === "copied" ? ln : tn, {}),
		disabled: !!K.disabled || ia,
		className: W("shrink-0", ra),
		tabIndex: oa,
		"data-slot": "input-copy-button",
		"data-testid": ca,
		"data-payment-field-display-copy": la,
		onClick: (e) => {
			e.preventDefault(), e.stopPropagation(), he(ta);
		}
	})] }) : null, pa = (k ?? rn) && fr && !K.disabled && !K.readOnly && !z ? /* @__PURE__ */ X(t_, {
		label: pi ? `${A} ${pi}` : A,
		onClear: () => {
			n_(un.current);
		}
	}) : null, ma = nn && !K.disabled && !K.readOnly && !z ? /* @__PURE__ */ X(ft, {
		type: "button",
		label: "Open calendar",
		appearance: "ghost",
		variant: "neutral",
		size: "xs",
		iconOnly: !0,
		leadingIcon: /* @__PURE__ */ X(ie, { "aria-hidden": "true" }),
		"aria-haspopup": "dialog",
		"aria-expanded": cr?.open ?? !1,
		onClick: () => {
			dr(!0);
		}
	}) : null, ha = ne || fa || pa || ma ? /* @__PURE__ */ Z(li, { children: [
		pa,
		ne,
		ma,
		fa
	] }) : null, ga = te ?? (rn ? /* @__PURE__ */ X(l1, {}) : null), _a = !!ga, eo = !!ha, to = !!K.disabled, no = !!K.readOnly, ro = to && !_t ? "border-[var(--pc-color-input-border,var(--pc-color-border))]" : void 0, io = lt ? $.wrapper.error : fr ? $.wrapper.raised : $.wrapper.neutral, ao = W($.label.above, lt ? md : void 0, f), oo = /* @__PURE__ */ X("span", {
		"data-pc-ui": "",
		className: ao,
		title: mi,
		children: fi
	}), so = _i && (z ? oo : /* @__PURE__ */ X("label", {
		"data-pc-ui": "",
		htmlFor: ge,
		children: oo
	})), co = oi({
		isControlledField: nr,
		readNativeValue: hr,
		prepareValidationReset: ri
	});
	ii(() => {
		co.current = {
			isControlledField: nr,
			readNativeValue: hr,
			prepareValidationReset: ri
		};
	}, [
		nr,
		hr,
		ri
	]), ni(() => {
		let e = un.current;
		if (!e) return;
		co.current.isControlledField || (sr(co.current.readNativeValue(e)), ar(e.value.length > 0));
		let t = e.form;
		if (!t) return;
		let n, r = (t) => {
			clearTimeout(n);
			let r = co.current.prepareValidationReset();
			n = setTimeout(() => {
				if (t.defaultPrevented) return;
				let n = co.current;
				n.isControlledField || (sr(n.readNativeValue(e)), ar(e.value.length > 0)), lr(void 0), r();
			}, 0);
		};
		return t.addEventListener("reset", r), () => {
			clearTimeout(n), t.removeEventListener("reset", r);
		};
	}, [
		ge,
		ht,
		K.form,
		z
	]);
	let lo = n1({
		hideLabel: hi,
		isCompact: pt,
		withLabelDefaultClassName: $.layout.inputSpacing,
		hiddenLabelDefaultClassName: $.layout.hiddenInputSpacing,
		withLabelCompactClassName: $.layout.compactInputSpacing,
		hiddenLabelCompactClassName: $.layout.hiddenCompactInputSpacing
	}), uo = n1({
		hideLabel: hi,
		isCompact: pt,
		withLabelDefaultClassName: $.layout.textareaSpacing,
		hiddenLabelDefaultClassName: $.layout.hiddenTextareaSpacing,
		withLabelCompactClassName: $.layout.compactTextareaSpacing,
		hiddenLabelCompactClassName: $.layout.hiddenCompactTextareaSpacing
	}), fo = _t ? sd : void 0, po = _t ? cd : void 0, mo = W($.input.base, lo, void 0, fo, po, nn ? dm : void 0, rn ? um : void 0, d), ho = W($.wrapper.text, (_a || eo) && $.gapWithAdornment, U ? "min-h-full border-0 bg-transparent px-0 shadow-none" : $.wrapper.base, U ? "px-0" : ea, U ? void 0 : io, U ? void 0 : ro, u), go = W($.wrapper.textarea, U ? "min-h-full border-0 bg-transparent px-0 shadow-none" : $.wrapper.base, mu, U ? "px-0" : ea, U ? void 0 : io, U ? void 0 : ro, u), _o = W($.textarea.base, uo, void 0, fo, po, $.textarea.disabled, d), es = W($.adornment.base, to ? $.adornment.disabled : void 0, F), ts = W($.adornment.base, to && !na ? $.adornment.disabled : void 0, ae);
	if (z) {
		let e = ht ? /* @__PURE__ */ X("div", {
			"data-pc-ui": "",
			className: go,
			"data-disabled": l(to),
			"data-readonly": l(no),
			"data-skeleton": "true",
			"data-slot": "input-skeleton-shell",
			children: /* @__PURE__ */ X("div", {
				"data-pc-ui": "",
				className: $.inner,
				children: /* @__PURE__ */ Z("div", {
					"data-pc-ui": "",
					"aria-hidden": "true",
					className: W(_o, "flex flex-col gap-2 text-transparent select-none"),
					children: [
						/* @__PURE__ */ X(s1, { className: "h-3.5 w-4/5" }),
						/* @__PURE__ */ X(s1, { className: "h-3.5 w-full" }),
						/* @__PURE__ */ X(s1, { className: "h-3.5 w-3/5" })
					]
				})
			})
		}) : /* @__PURE__ */ Z("div", {
			"data-pc-ui": "",
			className: ho,
			"data-disabled": l(to),
			"data-readonly": l(no),
			"data-skeleton": "true",
			"data-slot": "input-skeleton-shell",
			children: [
				_a && /* @__PURE__ */ X("div", {
					"data-pc-ui": "",
					className: es,
					children: ga
				}),
				/* @__PURE__ */ X("div", {
					"data-pc-ui": "",
					className: $.inner,
					children: /* @__PURE__ */ X("div", {
						"data-pc-ui": "",
						"aria-hidden": "true",
						className: W(mo, "text-transparent select-none"),
						children: /* @__PURE__ */ Z("div", {
							"data-pc-ui": "",
							"data-slot": "input-skeleton-line",
							className: "flex w-full items-center",
							children: [/* @__PURE__ */ X("span", {
								"data-pc-ui": "",
								className: "w-0 shrink-0 overflow-hidden",
								children: "\xA0"
							}), /* @__PURE__ */ X(s1, { className: W("h-3.5 translate-y-0.5", eo ? "w-2/3" : "w-4/5") })]
						})
					})
				}),
				eo && /* @__PURE__ */ X("div", {
					"data-pc-ui": "",
					className: ts,
					children: ha
				})
			]
		}), t = _i ? /* @__PURE__ */ Z("div", {
			"data-pc-ui": "",
			className: $.label.aboveWrapper,
			children: [so, /* @__PURE__ */ X(g_, { children: e })]
		}) : /* @__PURE__ */ X(g_, { children: e });
		return /* @__PURE__ */ X(e1, {
			messageId: dt,
			baseClassName: $.container,
			containerClassName: c,
			dataTheme: G,
			styles: $.message,
			messageClassName: mt,
			helperClassName: m,
			errorClassName: h,
			error: lt,
			helper: ut,
			reserveSpace: gi !== !1,
			children: t
		});
	}
	let Q = {
		...K,
		...gn
	};
	Q["aria-describedby"] = [Q["aria-describedby"], lt || ut ? dt : void 0].filter(Boolean).join(" ") || void 0, Q.ref = (e) => {
		un.current = e, hn && sg(hn, e);
	}, Q.onChange = ci, Q.onBlur = ui, hi && typeof fi == "string" && fi.length > 0 && Q["aria-label"] === void 0 && Q["aria-labelledby"] === void 0 && (Q["aria-label"] = fi), ht || (en ? (Q.type = "text", Q.inputMode ??= "numeric", Q.autoComplete ??= "off", Q.pattern ??= "\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}", Q["aria-label"] ??= typeof fi == "string" ? fi : "Date time input", Q["data-datetime-input"] = "true", (Q.placeholder === void 0 || Q.placeholder === null || Q.placeholder === "") && (Q.placeholder = "YYYY-MM-DDTHH:MM")) : Q.type = (x === "checkbox" ? "text" : x) ?? "text", rn && pi && (Q.placeholder === void 0 || Q.placeholder === null || Q.placeholder === "") && (Q.placeholder = pi));
	let ns = ti?.required?.value ?? L;
	ns && (Q.required = !0, Q["aria-required"] = !0), _t && (Q["aria-invalid"] = !0), B ? (_n ? Q.value = B.formatDisplayValue(d1(er)) : q && (Q.defaultValue = B.formatDisplayValue(d1(tr))), Q.onChange = (e) => {
		if (!B) {
			ci(e);
			return;
		}
		let t = e.currentTarget, n = t.value, r = {
			start: t.selectionStart ?? n.length,
			end: t.selectionEnd ?? n.length
		}, i = d1(B.parseUserInput(n)), a = B.formatDisplayValue(i);
		if (ag(t, i), ci(e), t.value !== a && ag(t, a), t !== (typeof document < "u" ? document.activeElement : null) || typeof t.setSelectionRange != "function") {
			if (!nr) {
				let e = t.type === "checkbox" ? t.checked : t.value.length > 0;
				ar(e);
			}
		} else if (e0(t, _1((B.restoreCaret ? B.restoreCaret(n, a, r) : void 0) ?? h1(B, n, a, r), a.length)), !nr) {
			let e = t.type === "checkbox" ? t.checked : t.value.length > 0;
			ar(e);
		}
	}) : Q.onChange = ci, Q.onFocus = (e) => {
		T?.(e), e.defaultPrevented || (fn.current ? fn.current = !1 : !ht && nn && !no && !to && dr(!1));
	};
	let rs = () => !nn || !cr || no || to ? null : /* @__PURE__ */ X(mr, {
		fallback: null,
		children: /* @__PURE__ */ X(u1, {
			anchor: dn,
			open: cr.open,
			value: cr.value,
			includeTime: en,
			timeZone: S,
			required: !!ns,
			min: typeof K.min == "string" ? K.min : void 0,
			max: typeof K.max == "string" ? K.max : void 0,
			initialFocus: cr.focusPopup,
			onClose: ur,
			finalFocus: () => {
				let e = un.current;
				return e && e !== e.ownerDocument.activeElement && (fn.current = !0), un.current ?? !1;
			},
			onChange: (e) => {
				let t = un.current;
				if (!(t instanceof HTMLInputElement)) return;
				let n = t.getAttribute("min"), r = t.getAttribute("max"), i = e;
				i && n && i < n && (i = n), i && r && i > r && (i = r), t.value !== i && (ag(t, i), t.dispatchEvent(new Event("input", { bubbles: !0 })), ar(i.length > 0));
			}
		}, cr.session)
	}), is = (e) => {
		let t = e.target;
		e.defaultPrevented || !(t instanceof Element) || t.closest("input,textarea,select,button,a[href],[role=\"button\"]") || un.current?.focus();
	}, as = /* @__PURE__ */ X("div", {
		"data-pc-ui": "",
		onClick: is,
		className: go,
		"data-disabled": l(to),
		"data-readonly": l(no),
		"data-slot": U ? "field-group-control" : "input-shell",
		children: /* @__PURE__ */ X("div", {
			"data-pc-ui": "",
			className: $.inner,
			children: /* @__PURE__ */ X("textarea", {
				"data-pc-ui": "",
				className: _o,
				...Q
			})
		})
	}), os = /* @__PURE__ */ Z("div", {
		"data-pc-ui": "",
		onClick: is,
		className: ho,
		"data-disabled": l(to),
		"data-readonly": l(no),
		"data-slot": U ? "field-group-control" : "input-shell",
		ref: pn,
		children: [
			_a && /* @__PURE__ */ X("div", {
				"data-pc-ui": "",
				className: es,
				children: ga
			}),
			/* @__PURE__ */ Z("div", {
				"data-pc-ui": "",
				className: $.inner,
				children: [/* @__PURE__ */ X("input", {
					"data-pc-ui": "",
					className: mo,
					...Q
				}), rs()]
			}),
			eo && /* @__PURE__ */ X("div", {
				"data-pc-ui": "",
				className: ts,
				children: ha
			})
		]
	}), ss = _i ? /* @__PURE__ */ Z("div", {
		"data-pc-ui": "",
		"data-slot": "input-label-stack",
		className: $.label.aboveWrapper,
		children: [so, /* @__PURE__ */ X(g_, { children: ht ? as : os })]
	}) : /* @__PURE__ */ X(g_, { children: /* @__PURE__ */ X("div", {
		"data-pc-ui": "",
		onClick: is,
		className: ht ? go : ho,
		"data-disabled": l(to),
		"data-readonly": l(no),
		"data-slot": U ? "field-group-control" : "input-shell",
		ref: ht ? void 0 : pn,
		children: ht ? /* @__PURE__ */ X("div", {
			"data-pc-ui": "",
			className: $.inner,
			children: /* @__PURE__ */ X("textarea", {
				"data-pc-ui": "",
				className: _o,
				...Q
			})
		}) : /* @__PURE__ */ Z(li, { children: [
			_a && /* @__PURE__ */ X("div", {
				"data-pc-ui": "",
				className: es,
				children: ga
			}),
			/* @__PURE__ */ Z("div", {
				"data-pc-ui": "",
				className: $.inner,
				children: [/* @__PURE__ */ X("input", {
					"data-pc-ui": "",
					className: mo,
					...Q
				}), rs()]
			}),
			eo && /* @__PURE__ */ X("div", {
				"data-pc-ui": "",
				className: ts,
				children: ha
			})
		] })
	}) });
	return /* @__PURE__ */ X(e1, {
		messageId: dt,
		baseClassName: $.container,
		containerClassName: c,
		belowFieldContent: i,
		belowFieldContentClassName: a,
		belowFieldContentInheritsTheme: o,
		dataTheme: G,
		styles: $.message,
		messageClassName: mt,
		helperClassName: m,
		errorClassName: h,
		error: lt,
		helper: ut,
		reserveSpace: gi !== !1,
		children: ss
	});
});
r0.displayName = "Input", u_(r0), p_(r0);
// ../ui-foundation/src/lib/formSkeletons.tsx
function i0({ showLabel: e, labelClassName: t, compact: n = !1, widthClassName: r }) {
	return e ? /* @__PURE__ */ X("span", {
		"data-pc-ui": "",
		"aria-hidden": "true",
		className: t,
		"data-slot": "field-skeleton-label",
		children: /* @__PURE__ */ X(s1, {
			as: "span",
			className: W("block rounded-full", n ? "h-2.5 w-16" : "h-3 w-20", r)
		})
	}) : null;
}
function a0({ compact: e = !1, helper: t, error: n, reserveSpace: r = !0, widthClassName: i }) {
	if (t || n || r) return /* @__PURE__ */ X(s1, {
		as: "span",
		"data-slot": "field-skeleton-message",
		className: W("block rounded-full", e ? "h-2.5 w-24" : "h-3 w-28", i)
	});
}
// ../../node_modules/@base-ui/react/internals/serializeValue.mjs
function o0(e) {
	if (e == null) return "";
	if (typeof e == "string") return e;
	try {
		return JSON.stringify(e);
	} catch {
		return String(e);
	}
}
// ../../node_modules/@base-ui/react/field/control/FieldControlDataAttributes.mjs
var s0 = "data-valid", c0 = "data-invalid", l0 = {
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
}, u0 = {
	valid: null,
	touched: !1,
	dirty: !1,
	filled: !1,
	focused: !1
}, d0 = {
	disabled: !1,
	...u0
}, f0 = { valid(e) {
	return e === null ? null : e ? { [s0]: "" } : { [c0]: "" };
} }, p0 = {
	invalid: void 0,
	name: void 0,
	validityData: {
		state: l0,
		errors: [],
		error: "",
		value: "",
		initialValue: null
	},
	setValidityData: M,
	disabled: void 0,
	setTouched: M,
	setDirty: M,
	setFilled: M,
	setFocused: M,
	validationMode: "onSubmit",
	shouldValidateOnChange: () => !1,
	state: d0,
	registerFieldControl: M,
	validation: {
		getValidationProps: (e, t = te) => t,
		inputRef: { current: null },
		registeredInputs: /* @__PURE__ */ new Map(),
		registerInput: M,
		getInputControl: () => null,
		commit: async () => {},
		change: M
	}
}, m0 = /*#__PURE__*/ J.createContext(p0);
process.env.NODE_ENV !== "production" && (m0.displayName = "FieldRootContext");
function h0(e = !0) {
	let t = J.useContext(m0);
	if (t.setValidityData === M && !e) throw Error(process.env.NODE_ENV === "production" ? ur(28) : "Base UI: FieldRootContext is missing. Field parts must be placed within <Field.Root>.");
	return t;
}
// ../../node_modules/@base-ui/react/internals/field-register-control/useRegisterFieldControl.mjs
function g0(e, t, n, r, i = !0, a) {
	let { registerFieldControl: o } = h0(), s = P(() => Symbol());
	q(() => {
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
	]), q(() => {
		let e = s.current;
		return () => {
			o(e, void 0);
		};
	}, [o, s]);
}
// ../../node_modules/@base-ui/react/internals/form-context/FormContext.mjs
var _0 = /*#__PURE__*/ J.createContext({
	elementRef: { current: null },
	formRef: { current: { fields: /* @__PURE__ */ new Map() } },
	errors: {},
	clearErrors: M,
	validationMode: "onSubmit",
	submitCountRef: { current: 0 }
});
process.env.NODE_ENV !== "production" && (_0.displayName = "FormContext");
function ev() {
	return J.useContext(_0);
}
// ../../node_modules/@base-ui/react/internals/labelable-provider/LabelableContext.mjs
var tv = /*#__PURE__*/ J.createContext({
	controlId: void 0,
	registerControlId: M,
	resetControlId: M,
	labelId: void 0,
	setLabelId: M,
	messageIds: [],
	setMessageIds: M,
	getDescriptionProps: (e) => e
});
process.env.NODE_ENV !== "production" && (tv.displayName = "LabelableContext");
function nv() {
	return J.useContext(tv);
}
// ../../node_modules/@base-ui/react/internals/labelable-provider/useLabelableId.mjs
function rv(e = {}) {
	let { id: t, enabled: n = !0 } = e, { controlId: r, registerControlId: i, resetControlId: a } = nv(), o = oe(), s = P(() => Symbol()), c = J.useRef(!1), l = J.useRef(!1), u = R(() => {
		c.current && i !== M && (c.current = !1, i(s.current, void 0));
	});
	return q(() => {
		if (!n || i === M) {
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
	]), q(() => u, [u]), (n ? r : void 0) ?? t ?? o;
}
// ../../node_modules/@base-ui/react/utils/scrollable.mjs
function iv(e, t = !1) {
	let { overflowY: n } = O(e);
	return n !== "auto" && n !== "scroll" ? !1 : t ? e.clientHeight > 0 : e.scrollHeight > e.clientHeight;
}
function av(e, t = !1) {
	let { overflowX: n } = O(e);
	return n !== "auto" && n !== "scroll" ? !1 : t ? e.clientWidth > 0 : e.scrollWidth > e.clientWidth;
}
function ov(e, t, n = !1) {
	return t === "vertical" ? iv(e, n) : av(e, n);
}
function sv(e, t, n) {
	let r = e;
	for (; F(r) && r !== t && !dr(r);) {
		for (let e of n) if (ov(r, e)) return !0;
		r = g(r);
	}
	return !1;
}
function cv(e, t, n = "vertical", r = !1) {
	let i = F(e) ? e : null;
	for (; F(i) && i !== t && !dr(i);) {
		if (ov(i, n, r)) return i;
		i = g(i);
	}
	return ov(t, n, r) ? t : null;
}
// ../../node_modules/@base-ui/utils/clamp.mjs
function lv(e, t = -(2 ** 53 - 1), n = 2 ** 53 - 1) {
	return Math.max(t, Math.min(e, n));
}
function uv(e, t) {
	return Math.max(0, e - t);
}
function dv(e, t) {
	if (t <= 0) return 0;
	let n = lv(e, 0, t), r = n, i = t - n, a = r <= 1, o = i <= 1;
	return a && o ? r <= i ? 0 : t : a ? 0 : o ? t : n;
}
// ../../node_modules/@base-ui/react/utils/styles.mjs
var fv = "base-ui-disable-scrollbar", pv = {
	className: fv,
	getElement(e) {
		return /*#__PURE__*/ X("style", {
			nonce: e,
			href: fv,
			precedence: "base-ui:low",
			children: `.${fv}{scrollbar-width:none}.${fv}::-webkit-scrollbar{display:none}`
		});
	}
};
process.env.NODE_ENV !== "production" && (pv.getElement.displayName = "styleDisableScrollbar.getElement");
// ../../node_modules/@base-ui/react/internals/csp-context/CSPContext.mjs
var mv = /*#__PURE__*/ J.createContext(void 0);
process.env.NODE_ENV !== "production" && (mv.displayName = "CSPContext");
var hv = { disableStyleElements: !1 };
function gv() {
	return J.useContext(mv) ?? hv;
}
export { mm as $, tl as $t, e1 as A, gd as At, n_ as B, lu as Bt, l1 as C, hu as Ct, r1 as D, md as Dt, a1 as E, td as Et, s_ as F, ed as Ft, pg as G, cu as Gt, sg as H, ou as Ht, c_ as I, od as It, mh as J, ul as Jt, ag as K, su as Kt, i_ as L, pu as Lt, p_ as M, fu as Mt, d_ as N, mu as Nt, i1 as O, cd as Ot, u_ as P, _u as Pt, _m as Q, rl as Qt, a_ as R, ad as Rt, r0 as S, fi as Sn, ld as St, s1 as T, nd as Tt, _g as U, _l as Ut, e_ as V, fl as Vt, mg as W, au as Wt, sh as X, ol as Xt, dh as Y, cl as Yt, hm as Z, al as Zt, l0 as _, _a as _n, pd as _t, lv as a, tc as an, up as at, i0 as b, hi as bn, ud as bt, iv as c, nc as cn, tm as ct, ev as d, ps as dn, dp as dt, cc as en, gm as et, g0 as f, ds as fn, em as ft, u0 as g, ns as gn, um as gt, h0 as h, rs as hn, cm as ht, dv as i, ms as in, mp as it, g_ as j, dd as jt, n1 as k, sd as kt, rv as l, ic as ln, pp as lt, m0 as m, ls as mn, sm as mt, pv as n, gs as nn, fm as nt, cv as o, ec as on, hp as ot, p0 as p, us as pn, om as pt, gh as q, dl as qt, uv as r, _s as rn, fp as rt, sv as s, rc as sn, rm as st, gv as t, hs as tn, pm as tt, nv as u, ac as un, gp as ut, f0 as v, ua as vn, hd as vt, c1 as w, id as wt, a0 as x, _i as xn, du as xt, o0 as y, sa as yn, gu as yt, t_ as z, fd as zt };
