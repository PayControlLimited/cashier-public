/* CASHIER_CORE_CRYPTO_SELECT=0 */
import { _ as e, a as t, g as n, i as r, v as i, y as a } from "./uiTheme-BvYnAb1f.js";
import * as o from "react";
import s, { cloneElement as c, createContext as l, createElement as u, forwardRef as d, isValidElement as f, useCallback as p, useContext as m, useDebugValue as h, useEffect as g, useId as _, useLayoutEffect as v, useMemo as y, useRef as b, useState as x, useSyncExternalStore as S, useSyncExternalStore as C } from "react";
import { jsx as w, jsxs as T } from "react/jsx-runtime";
import * as E from "react-dom";
// ../../node_modules/@base-ui/utils/mergeObjects.mjs
function D(e, t) {
	if (e && !t) return e;
	if (!e && t) return t;
	if (e || t) return {
		...e,
		...t
	};
}
// ../../node_modules/@base-ui/react/merge-props/mergeProps.mjs
var O = {};
function k(e, t, n, r, i) {
	if (!n && !r && !i && !e) return j(t);
	let a = j(e);
	return t && (a = M(a, t)), n && (a = M(a, n)), r && (a = M(a, r)), i && (a = M(a, i)), a;
}
function A(e) {
	if (e.length === 0) return O;
	if (e.length === 1) return j(e[0]);
	let t = j(e[0]);
	for (let n = 1; n < e.length; n += 1) t = M(t, e[n]);
	return t;
}
function j(e) {
	return I(e) ? { ...L(e, O) } : N(e);
}
function M(e, t) {
	return I(t) ? L(t, e) : P(e, t);
}
function N(e) {
	let t = { ...e };
	for (let e in t) {
		let n = t[e];
		F(e, n) && (t[e] = R(n));
	}
	return t;
}
function P(e, t) {
	if (!t) return e;
	for (let n in t) {
		let r = t[n];
		switch (n) {
			case "style":
				e[n] = D(e.style, r);
				break;
			case "className":
				e[n] = z(e.className, r);
				break;
			default: e[n] = F(n, r) ? ee(e[n], r) : r;
		}
	}
	return e;
}
function F(e, t) {
	let n = e.charCodeAt(0), r = e.charCodeAt(1), i = e.charCodeAt(2);
	return n === 111 && r === 110 && i >= 65 && i <= 90 && (typeof t == "function" || t === void 0);
}
function I(e) {
	return typeof e == "function";
}
function L(e, t) {
	return I(e) ? e(t) : e ?? O;
}
function ee(e, t) {
	return t ? e ? (...n) => {
		let r = n[0];
		if (B(r)) {
			let i = r;
			te(i);
			let a = t(...n);
			return i.baseUIHandlerPrevented || e?.(...n), a;
		}
		let i = t(...n);
		return e?.(...n), i;
	} : R(t) : e;
}
function R(e) {
	return e && ((...t) => {
		let n = t[0];
		return B(n) && te(n), e(...t);
	});
}
function te(e) {
	return e.preventBaseUIHandler = () => {
		e.baseUIHandlerPrevented = !0;
	}, e;
}
function z(e, t) {
	return t ? e ? t + " " + e : t : e;
}
function B(e) {
	return typeof e == "object" && !!e && "nativeEvent" in e;
}
var ne = function(e, t) {
	return function(n, ...r) {
		let i = new URL(e);
		return i.searchParams.set("code", n.toString()), r.forEach((e) => i.searchParams.append("args[]", e)), `${t} error #${n}; visit ${i} for the full message.`;
	};
}("https://base-ui.com/production-error", "Base UI"), re = {};
function V(e, t) {
	let n = o.useRef(re);
	return n.current === re && (n.current = e(t)), n;
}
// ../../node_modules/@base-ui/utils/useMergedRefs.mjs
function ie(e, t, n, r) {
	let i = V(ae).current;
	return function(e, t, n, r, i) {
		return e.refs[0] !== t || e.refs[1] !== n || e.refs[2] !== r || e.refs[3] !== i;
	}(i, e, t, n, r) && oe(i, [
		e,
		t,
		n,
		r
	]), i.callback;
}
function ae() {
	return {
		callback: null,
		cleanup: null,
		refs: []
	};
}
function oe(e, t) {
	e.refs = t, e.callback = t.every((e) => e == null) ? null : (n) => {
		if (e.cleanup &&= (e.cleanup(), null), n != null) {
			let r = Array(t.length).fill(null);
			for (let e = 0; e < t.length; e += 1) {
				let i = t[e];
				if (i != null) switch (typeof i) {
					case "function": {
						let t = i(n);
						typeof t == "function" && (r[e] = t);
						break;
					}
					case "object": i.current = n;
				}
			}
			e.cleanup = () => {
				for (let e = 0; e < t.length; e += 1) {
					let n = t[e];
					if (n != null) switch (typeof n) {
						case "function": {
							let t = r[e];
							typeof t == "function" ? t() : n(null);
							break;
						}
						case "object": n.current = null;
					}
				}
			};
		}
	};
}
// ../../node_modules/@base-ui/utils/reactVersion.mjs
var se = parseInt(o.version, 10);
function ce(e) {
	return se >= e;
}
// ../../node_modules/@base-ui/utils/getReactElementRef.mjs
function le(e) {
	if (!/*#__PURE__*/ o.isValidElement(e)) return null;
	let t = e, n = t.props;
	return (ce(19) ? n?.ref : t.ref) ?? null;
}
// ../../node_modules/@base-ui/utils/createLogOnce.mjs
var ue;
process.env.NODE_ENV !== "production" && (ue = /* @__PURE__ */ new Set());
function de(e, t) {
	return function(...n) {
		if (process.env.NODE_ENV !== "production") {
			let r = n.join(" "), i = t ? `${t}: ${r}` : r, a = `${e}:${i}`;
			ue.has(a) || (ue.add(a), e === "warn" ? console.warn(i) : console.error(i));
		}
	};
}
// ../../node_modules/@base-ui/utils/warn.mjs
var fe = de("warn", "Base UI");
// ../../node_modules/@base-ui/utils/empty.mjs
function pe() {}
var me = Object.freeze([]), H = Object.freeze({});
// ../../node_modules/@base-ui/react/internals/getStateAttributesProps.mjs
function he(e, t) {
	let n = {};
	for (let r in e) {
		let i = e[r];
		if (t?.hasOwnProperty(r)) {
			let e = t[r](i);
			e != null && Object.assign(n, e);
		} else i === !0 ? n[`data-${r.toLowerCase()}`] = "" : i && (n[`data-${r.toLowerCase()}`] = i.toString());
	}
	return n;
}
// ../../node_modules/@base-ui/react/utils/resolveStyle.mjs
function ge(e, t) {
	return typeof e == "function" ? e(t) : e;
}
// ../../node_modules/@base-ui/react/internals/useRenderElement.mjs
function _e(e, t, n = {}) {
	let r = t.render;
	n.enabled !== !1 && (r = it(r));
	let i = et(t, n, r);
	if (n.enabled === !1) return null;
	let a = n.state ?? H;
	return at(e, r, i, a);
}
function et(e, t, n) {
	var r;
	let { className: i, style: a } = e, { state: o = H, ref: s, props: c, stateAttributesMapping: l, enabled: u = !0 } = t, d = u ? function(e, t) {
		return typeof e == "function" ? e(t) : e;
	}(i, o) : void 0, f = u ? ge(a, o) : void 0, p = u ? he(o, l) : H, m = u && c ? (r = c, Array.isArray(r) ? A(r) : k(void 0, r)) : void 0, h = u ? D(p, m) ?? {} : H;
	return typeof document < "u" && (u ? h.ref = Array.isArray(s) ? function(e) {
		let t = V(ae).current;
		return function(e, t) {
			return e.refs.length !== t.length || e.refs.some((e, n) => e !== t[n]);
		}(t, e) && oe(t, e), t.callback;
	}([
		h.ref,
		le(n),
		...s
	]) : ie(h.ref, le(n), s) : ie(null, null)), u ? (d !== void 0 && (h.className = z(h.className, d)), f !== void 0 && (h.style = D(h.style, f)), h) : H;
}
var tt = Symbol.for("react.lazy"), nt = /^[A-Z][A-Za-z0-9$]*$/, rt = /[a-z]/;
function it(e) {
	if (e?.$$typeof !== tt) return e;
	let t = o.Children.toArray(e)[0];
	return /*#__PURE__*/ o.isValidElement(t) ? t : e;
}
function at(e, t, n, r) {
	if (t) {
		if (typeof t == "function") return process.env.NODE_ENV !== "production" && function(e) {
			let t = e.name;
			t.length !== 0 && nt.test(t) && rt.test(t) && fe(`The \`render\` prop received a function named \`${t}\` that starts with an uppercase letter.`, "This usually means a React component was passed directly as `render={Component}`.", "Base UI calls `render` as a plain function, which can break the Rules of Hooks during reconciliation.", "If this is an intentional render callback, rename it to start with a lowercase letter.", "Use `render={<Component />}` or `render={(props) => <Component {...props} />}` instead.", "https://base-ui.com/r/invalid-render-prop");
		}(t), t(n, r);
		let e = k(n, t.props);
		if (e.ref = n.ref, process.env.NODE_ENV !== "production" && !/*#__PURE__*/ o.isValidElement(t)) throw Error("Base UI: The `render` prop was provided an invalid React element as `React.isValidElement(render)` is `false`.\nA valid React element must be provided to the `render` prop because it is cloned with props to replace the default element.\nhttps://base-ui.com/r/invalid-render-prop");
		return /*#__PURE__*/ o.cloneElement(t, e);
	}
	if (e && typeof e == "string") return function(e, t) {
		return e === "button" ? /*#__PURE__*/ u("button", {
			type: "button",
			...t,
			key: t.key
		}) : e === "img" ? /*#__PURE__*/ u("img", {
			alt: "",
			...t,
			key: t.key
		}) : /*#__PURE__*/ o.createElement(e, t);
	}(e, n);
	throw Error(process.env.NODE_ENV === "production" ? ne(8) : "Base UI: Render element or function are not defined.");
}
// ../../node_modules/tailwind-merge/dist/bundle-mjs.mjs
var ot = (e, t) => {
	let n = Array(e.length + t.length);
	for (let t = 0; t < e.length; t++) n[t] = e[t];
	for (let r = 0; r < t.length; r++) n[e.length + r] = t[r];
	return n;
}, st = (e, t) => ({
	classGroupId: e,
	validator: t
}), ct = (e = /* @__PURE__ */ new Map(), t = null, n) => ({
	nextPart: e,
	validators: t,
	classGroupId: n
}), lt = "-", ut = [], dt = "arbitrary..", ft = (e) => {
	let t = ht(e), { conflictingClassGroups: n, conflictingClassGroupModifiers: r } = e;
	return {
		getClassGroupId: (e) => {
			if (e.startsWith("[") && e.endsWith("]")) return mt(e);
			let n = e.split(lt);
			return pt(n, +(n[0] === "" && n.length > 1), t);
		},
		getConflictingClassGroupIds: (e, t) => {
			if (t) {
				let t = r[e], i = n[e];
				return t ? i ? ot(i, t) : t : i || ut;
			}
			return n[e] || ut;
		}
	};
}, pt = (e, t, n) => {
	if (e.length - t === 0) return n.classGroupId;
	let r = e[t], i = n.nextPart.get(r);
	if (i) {
		let n = pt(e, t + 1, i);
		if (n) return n;
	}
	let a = n.validators;
	if (a === null) return;
	let o = t === 0 ? e.join(lt) : e.slice(t).join(lt), s = a.length;
	for (let e = 0; e < s; e++) {
		let t = a[e];
		if (t.validator(o)) return t.classGroupId;
	}
}, mt = (e) => e.slice(1, -1).indexOf(":") === -1 ? void 0 : (() => {
	let t = e.slice(1, -1), n = t.indexOf(":"), r = t.slice(0, n);
	return r ? dt + r : void 0;
})(), ht = (e) => {
	let { theme: t, classGroups: n } = e;
	return gt(n, t);
}, gt = (e, t) => {
	let n = ct();
	for (let r in e) _t(e[r], n, r, t);
	return n;
}, _t = (e, t, n, r) => {
	let i = e.length;
	for (let a = 0; a < i; a++) en(e[a], t, n, r);
}, en = (e, t, n, r) => {
	typeof e == "string" ? tn(e, t, n) : typeof e == "function" ? nn(e, t, n, r) : rn(e, t, n, r);
}, tn = (e, t, n) => {
	let r = e === "" ? t : an(t, e);
	r.classGroupId = n;
}, nn = (e, t, n, r) => {
	on(e) ? _t(e(r), t, n, r) : (t.validators === null && (t.validators = []), t.validators.push(st(n, e)));
}, rn = (e, t, n, r) => {
	let i = Object.entries(e), a = i.length;
	for (let e = 0; e < a; e++) {
		let [a, o] = i[e];
		_t(o, an(t, a), n, r);
	}
}, an = (e, t) => {
	let n = e, r = t.split(lt), i = r.length;
	for (let e = 0; e < i; e++) {
		let t = r[e], i = n.nextPart.get(t);
		i || (i = ct(), n.nextPart.set(t, i)), n = i;
	}
	return n;
}, on = (e) => "isThemeGetter" in e && e.isThemeGetter === !0, sn = (e) => {
	if (e < 1) return {
		get: () => void 0,
		set: () => {}
	};
	let t = 0, n = Object.create(null), r = Object.create(null), i = (i, a) => {
		n[i] = a, ++t > e && (t = 0, r = n, n = Object.create(null));
	};
	return {
		get(e) {
			let t = n[e];
			if (t !== void 0) return t;
			if ((t = r[e]) !== void 0) return i(e, t), t;
		},
		set(e, t) {
			e in n ? n[e] = t : i(e, t);
		}
	};
}, cn = "!", ln = ":", un = [], dn = (e, t, n, r, i) => ({
	modifiers: e,
	hasImportantModifier: t,
	baseClassName: n,
	maybePostfixModifierPosition: r,
	isExternal: i
}), fn = (e) => {
	let { prefix: t, experimentalParseClassName: n } = e, r = (e) => {
		let t = [], n = 0, r = 0, i = 0, a, o = e.length;
		for (let s = 0; s < o; s++) {
			let o = e[s];
			if (n === 0 && r === 0) {
				if (o === ln) {
					t.push(e.slice(i, s)), i = s + 1;
					continue;
				}
				if (o === "/") {
					a = s;
					continue;
				}
			}
			o === "[" ? n++ : o === "]" ? n-- : o === "(" ? r++ : o === ")" && r--;
		}
		let s = t.length === 0 ? e : e.slice(i), c = s, l = !1;
		s.endsWith(cn) ? (c = s.slice(0, -1), l = !0) : s.startsWith(cn) && (c = s.slice(1), l = !0);
		let u = a && a > i ? a - i : void 0;
		return dn(t, l, c, u);
	};
	if (t) {
		let e = t + ln, n = r;
		r = (t) => t.startsWith(e) ? n(t.slice(e.length)) : dn(un, !1, t, void 0, !0);
	}
	if (n) {
		let e = r;
		r = (t) => n({
			className: t,
			parseClassName: e
		});
	}
	return r;
}, pn = (e) => {
	let t = /* @__PURE__ */ new Map();
	return e.orderSensitiveModifiers.forEach((e, n) => {
		t.set(e, 1e6 + n);
	}), (e) => {
		let n = [], r = [];
		for (let i = 0; i < e.length; i++) {
			let a = e[i], o = a[0] === "[", s = t.has(a);
			o || s ? (r.length > 0 && (r.sort(), n.push(...r), r = []), n.push(a)) : r.push(a);
		}
		return r.length > 0 && (r.sort(), n.push(...r)), n;
	};
}, mn = (e) => ({
	cache: sn(e.cacheSize),
	parseClassName: fn(e),
	sortModifiers: pn(e),
	postfixLookupClassGroupIds: hn(e),
	...ft(e)
}), hn = (e) => {
	let t = Object.create(null), n = e.postfixLookupClassGroups;
	if (n) for (let e = 0; e < n.length; e++) t[n[e]] = !0;
	return t;
}, gn = /\s+/, _n = (e, t) => {
	let { parseClassName: n, getClassGroupId: r, getConflictingClassGroupIds: i, sortModifiers: a, postfixLookupClassGroupIds: o } = t, s = [], c = e.trim().split(gn), l = "";
	for (let e = c.length - 1; e >= 0; --e) {
		let t = c[e], { isExternal: u, modifiers: d, hasImportantModifier: f, baseClassName: p, maybePostfixModifierPosition: m } = n(t);
		if (u) {
			l = t + (l.length > 0 ? " " + l : l);
			continue;
		}
		let h = !!m, g;
		if (h) {
			g = r(p.substring(0, m));
			let e = g && o[g] ? r(p) : void 0;
			e && e !== g && (g = e, h = !1);
		} else g = r(p);
		if (!g) {
			if (!h || !(g = r(p))) {
				l = t + (l.length > 0 ? " " + l : l);
				continue;
			}
			h = !1;
		}
		let _ = d.length === 0 ? "" : d.length === 1 ? d[0] : a(d).join(":"), v = f ? _ + cn : _, y = v + g;
		if (s.indexOf(y) > -1) continue;
		s.push(y);
		let b = i(g, h);
		for (let e = 0; e < b.length; ++e) {
			let t = b[e];
			s.push(v + t);
		}
		l = t + (l.length > 0 ? " " + l : l);
	}
	return l;
}, U = (...e) => {
	let t = 0, n, r, i = "";
	for (; t < e.length;) (n = e[t++]) && (r = er(n)) && (i && (i += " "), i += r);
	return i;
}, er = (e) => {
	if (typeof e == "string") return e;
	let t, n = "";
	for (let r = 0; r < e.length; r++) e[r] && (t = er(e[r])) && (n && (n += " "), n += t);
	return n;
}, tr = (e, ...t) => {
	let n, r, i, a, o = (o) => (n = mn(t.reduce((e, t) => t(e), e())), r = n.cache.get, i = n.cache.set, a = s, s(o)), s = (e) => {
		let t = r(e);
		if (t) return t;
		let a = _n(e, n);
		return i(e, a), a;
	};
	return a = o, (...e) => a(U(...e));
}, nr = [], rr = (e) => {
	let t = (t) => t[e] || nr;
	return t.isThemeGetter = !0, t;
}, ir = /^\[(?:(\w[\w-]*):)?(.+)\]$/i, ar = /^\((?:(\w[\w-]*):)?(.+)\)$/i, or = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/, sr = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, cr = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/, lr = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/, ur = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, dr = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, fr = (e) => or.test(e), W = (e) => !!e && !Number.isNaN(Number(e)), pr = (e) => !!e && Number.isInteger(Number(e)), mr = (e) => e.endsWith("%") && W(e.slice(0, -1)), hr = (e) => sr.test(e), gr = () => !0, _r = (e) => cr.test(e) && !lr.test(e), ei = () => !1, ti = (e) => ur.test(e), ni = (e) => dr.test(e), ri = (e) => !G(e) && !K(e), ii = (e) => e.startsWith("@container") && (e[10] === "/" && e[11] !== void 0 || e[11] === "s" && e[16] !== void 0 && e.startsWith("-size/", 10) || e[11] === "n" && e[18] !== void 0 && e.startsWith("-normal/", 10)), ai = (e) => na(e, oa, ei), G = (e) => ir.test(e), oi = (e) => na(e, sa, _r), si = (e) => na(e, ca, W), ci = (e) => na(e, ua, gr), li = (e) => na(e, la, ei), ui = (e) => na(e, ia, ei), di = (e) => na(e, aa, ni), fi = (e) => na(e, da, ti), K = (e) => ar.test(e), pi = (e) => ra(e, sa), mi = (e) => ra(e, la), hi = (e) => ra(e, ia), gi = (e) => ra(e, oa), _i = (e) => ra(e, aa), ea = (e) => ra(e, da, !0), ta = (e) => ra(e, ua, !0), na = (e, t, n) => {
	let r = ir.exec(e);
	return r ? r[1] ? t(r[1]) : n(r[2]) : !1;
}, ra = (e, t, n = !1) => {
	let r = ar.exec(e);
	return r ? r[1] ? t(r[1]) : n : !1;
}, ia = (e) => e === "position" || e === "percentage", aa = (e) => e === "image" || e === "url", oa = (e) => e === "length" || e === "size" || e === "bg-size", sa = (e) => e === "length", ca = (e) => e === "number", la = (e) => e === "family-name", ua = (e) => e === "number" || e === "weight", da = (e) => e === "shadow", fa = /*#__PURE__*/ tr(() => {
	let e = rr("color"), t = rr("font"), n = rr("text"), r = rr("font-weight"), i = rr("tracking"), a = rr("leading"), o = rr("breakpoint"), s = rr("container"), c = rr("spacing"), l = rr("radius"), u = rr("shadow"), d = rr("inset-shadow"), f = rr("text-shadow"), p = rr("drop-shadow"), m = rr("blur"), h = rr("perspective"), g = rr("aspect"), _ = rr("ease"), v = rr("animate"), y = () => [
		"auto",
		"avoid",
		"all",
		"avoid-page",
		"page",
		"left",
		"right",
		"column"
	], b = () => [
		"center",
		"top",
		"bottom",
		"left",
		"right",
		"top-left",
		"left-top",
		"top-right",
		"right-top",
		"bottom-right",
		"right-bottom",
		"bottom-left",
		"left-bottom"
	], x = () => [
		...b(),
		K,
		G
	], S = () => [
		"auto",
		"hidden",
		"clip",
		"visible",
		"scroll"
	], C = () => [
		"auto",
		"contain",
		"none"
	], w = () => [
		K,
		G,
		c
	], T = () => [
		fr,
		"full",
		"auto",
		...w()
	], E = () => [
		pr,
		"none",
		"subgrid",
		K,
		G
	], D = () => [
		"auto",
		{ span: [
			"full",
			pr,
			K,
			G
		] },
		pr,
		K,
		G
	], O = () => [
		pr,
		"auto",
		K,
		G
	], k = () => [
		"auto",
		"min",
		"max",
		"fr",
		K,
		G
	], A = () => [
		"start",
		"end",
		"center",
		"between",
		"around",
		"evenly",
		"stretch",
		"baseline",
		"center-safe",
		"end-safe"
	], j = () => [
		"start",
		"end",
		"center",
		"stretch",
		"center-safe",
		"end-safe"
	], M = () => ["auto", ...w()], N = () => [
		fr,
		"auto",
		"full",
		"dvw",
		"dvh",
		"lvw",
		"lvh",
		"svw",
		"svh",
		"min",
		"max",
		"fit",
		...w()
	], P = () => [
		fr,
		"screen",
		"full",
		"dvw",
		"lvw",
		"svw",
		"min",
		"max",
		"fit",
		...w()
	], F = () => [
		fr,
		"screen",
		"full",
		"lh",
		"dvh",
		"lvh",
		"svh",
		"min",
		"max",
		"fit",
		...w()
	], I = () => [
		e,
		K,
		G
	], L = () => [
		...b(),
		hi,
		ui,
		{ position: [K, G] }
	], ee = () => ["no-repeat", { repeat: [
		"",
		"x",
		"y",
		"space",
		"round"
	] }], R = () => [
		"auto",
		"cover",
		"contain",
		gi,
		ai,
		{ size: [K, G] }
	], te = () => [
		mr,
		pi,
		oi
	], z = () => [
		"",
		"none",
		"full",
		l,
		K,
		G
	], B = () => [
		"",
		W,
		pi,
		oi
	], ne = () => [
		"solid",
		"dashed",
		"dotted",
		"double"
	], re = () => [
		"normal",
		"multiply",
		"screen",
		"overlay",
		"darken",
		"lighten",
		"color-dodge",
		"color-burn",
		"hard-light",
		"soft-light",
		"difference",
		"exclusion",
		"hue",
		"saturation",
		"color",
		"luminosity"
	], V = () => [
		W,
		mr,
		hi,
		ui
	], ie = () => [
		"",
		"none",
		m,
		K,
		G
	], ae = () => [
		"none",
		W,
		K,
		G
	], oe = () => [
		"none",
		W,
		K,
		G
	], se = () => [
		W,
		K,
		G
	], ce = () => [
		fr,
		"full",
		...w()
	];
	return {
		cacheSize: 500,
		theme: {
			animate: [
				"spin",
				"ping",
				"pulse",
				"bounce"
			],
			aspect: ["video"],
			blur: [hr],
			breakpoint: [hr],
			color: [gr],
			container: [hr],
			"drop-shadow": [hr],
			ease: [
				"in",
				"out",
				"in-out"
			],
			font: [ri],
			"font-weight": [
				"thin",
				"extralight",
				"light",
				"normal",
				"medium",
				"semibold",
				"bold",
				"extrabold",
				"black"
			],
			"inset-shadow": [hr],
			leading: [
				"none",
				"tight",
				"snug",
				"normal",
				"relaxed",
				"loose"
			],
			perspective: [
				"dramatic",
				"near",
				"normal",
				"midrange",
				"distant",
				"none"
			],
			radius: [hr],
			shadow: [hr],
			spacing: ["px", W],
			text: [hr],
			"text-shadow": [hr],
			tracking: [
				"tighter",
				"tight",
				"normal",
				"wide",
				"wider",
				"widest"
			]
		},
		classGroups: {
			aspect: [{ aspect: [
				"auto",
				"square",
				fr,
				G,
				K,
				g
			] }],
			container: ["container"],
			"container-type": [{ "@container": [
				"",
				"normal",
				"size",
				K,
				G
			] }],
			"container-named": [ii],
			columns: [{ columns: [
				W,
				G,
				K,
				s
			] }],
			"break-after": [{ "break-after": y() }],
			"break-before": [{ "break-before": y() }],
			"break-inside": [{ "break-inside": [
				"auto",
				"avoid",
				"avoid-page",
				"avoid-column"
			] }],
			"box-decoration": [{ "box-decoration": ["slice", "clone"] }],
			box: [{ box: ["border", "content"] }],
			display: [
				"block",
				"inline-block",
				"inline",
				"flex",
				"inline-flex",
				"table",
				"inline-table",
				"table-caption",
				"table-cell",
				"table-column",
				"table-column-group",
				"table-footer-group",
				"table-header-group",
				"table-row-group",
				"table-row",
				"flow-root",
				"grid",
				"inline-grid",
				"contents",
				"list-item",
				"hidden"
			],
			sr: ["sr-only", "not-sr-only"],
			float: [{ float: [
				"right",
				"left",
				"none",
				"start",
				"end"
			] }],
			clear: [{ clear: [
				"left",
				"right",
				"both",
				"none",
				"start",
				"end"
			] }],
			isolation: ["isolate", "isolation-auto"],
			"object-fit": [{ object: [
				"contain",
				"cover",
				"fill",
				"none",
				"scale-down"
			] }],
			"object-position": [{ object: x() }],
			overflow: [{ overflow: S() }],
			"overflow-x": [{ "overflow-x": S() }],
			"overflow-y": [{ "overflow-y": S() }],
			overscroll: [{ overscroll: C() }],
			"overscroll-x": [{ "overscroll-x": C() }],
			"overscroll-y": [{ "overscroll-y": C() }],
			position: [
				"static",
				"fixed",
				"absolute",
				"relative",
				"sticky"
			],
			inset: [{ inset: T() }],
			"inset-x": [{ "inset-x": T() }],
			"inset-y": [{ "inset-y": T() }],
			start: [{
				"inset-s": T(),
				start: T()
			}],
			end: [{
				"inset-e": T(),
				end: T()
			}],
			"inset-bs": [{ "inset-bs": T() }],
			"inset-be": [{ "inset-be": T() }],
			top: [{ top: T() }],
			right: [{ right: T() }],
			bottom: [{ bottom: T() }],
			left: [{ left: T() }],
			visibility: [
				"visible",
				"invisible",
				"collapse"
			],
			z: [{ z: [
				pr,
				"auto",
				K,
				G
			] }],
			basis: [{ basis: [
				fr,
				"full",
				"auto",
				s,
				...w()
			] }],
			"flex-direction": [{ flex: [
				"row",
				"row-reverse",
				"col",
				"col-reverse"
			] }],
			"flex-wrap": [{ flex: [
				"nowrap",
				"wrap",
				"wrap-reverse"
			] }],
			flex: [{ flex: [
				W,
				fr,
				"auto",
				"initial",
				"none",
				G
			] }],
			grow: [{ grow: [
				"",
				W,
				K,
				G
			] }],
			shrink: [{ shrink: [
				"",
				W,
				K,
				G
			] }],
			order: [{ order: [
				pr,
				"first",
				"last",
				"none",
				K,
				G
			] }],
			"grid-cols": [{ "grid-cols": E() }],
			"col-start-end": [{ col: D() }],
			"col-start": [{ "col-start": O() }],
			"col-end": [{ "col-end": O() }],
			"grid-rows": [{ "grid-rows": E() }],
			"row-start-end": [{ row: D() }],
			"row-start": [{ "row-start": O() }],
			"row-end": [{ "row-end": O() }],
			"grid-flow": [{ "grid-flow": [
				"row",
				"col",
				"dense",
				"row-dense",
				"col-dense"
			] }],
			"auto-cols": [{ "auto-cols": k() }],
			"auto-rows": [{ "auto-rows": k() }],
			gap: [{ gap: w() }],
			"gap-x": [{ "gap-x": w() }],
			"gap-y": [{ "gap-y": w() }],
			"justify-content": [{ justify: [...A(), "normal"] }],
			"justify-items": [{ "justify-items": [...j(), "normal"] }],
			"justify-self": [{ "justify-self": ["auto", ...j()] }],
			"align-content": [{ content: ["normal", ...A()] }],
			"align-items": [{ items: [...j(), { baseline: ["", "last"] }] }],
			"align-self": [{ self: [
				"auto",
				...j(),
				{ baseline: ["", "last"] }
			] }],
			"place-content": [{ "place-content": A() }],
			"place-items": [{ "place-items": [...j(), "baseline"] }],
			"place-self": [{ "place-self": ["auto", ...j()] }],
			p: [{ p: w() }],
			px: [{ px: w() }],
			py: [{ py: w() }],
			ps: [{ ps: w() }],
			pe: [{ pe: w() }],
			pbs: [{ pbs: w() }],
			pbe: [{ pbe: w() }],
			pt: [{ pt: w() }],
			pr: [{ pr: w() }],
			pb: [{ pb: w() }],
			pl: [{ pl: w() }],
			m: [{ m: M() }],
			mx: [{ mx: M() }],
			my: [{ my: M() }],
			ms: [{ ms: M() }],
			me: [{ me: M() }],
			mbs: [{ mbs: M() }],
			mbe: [{ mbe: M() }],
			mt: [{ mt: M() }],
			mr: [{ mr: M() }],
			mb: [{ mb: M() }],
			ml: [{ ml: M() }],
			"space-x": [{ "space-x": w() }],
			"space-x-reverse": ["space-x-reverse"],
			"space-y": [{ "space-y": w() }],
			"space-y-reverse": ["space-y-reverse"],
			size: [{ size: N() }],
			"inline-size": [{ inline: ["auto", ...P()] }],
			"min-inline-size": [{ "min-inline": ["auto", ...P()] }],
			"max-inline-size": [{ "max-inline": ["none", ...P()] }],
			"block-size": [{ block: ["auto", ...F()] }],
			"min-block-size": [{ "min-block": ["auto", ...F()] }],
			"max-block-size": [{ "max-block": ["none", ...F()] }],
			w: [{ w: [
				s,
				"screen",
				...N()
			] }],
			"min-w": [{ "min-w": [
				s,
				"screen",
				"none",
				...N()
			] }],
			"max-w": [{ "max-w": [
				s,
				"screen",
				"none",
				"prose",
				{ screen: [o] },
				...N()
			] }],
			h: [{ h: [
				"screen",
				"lh",
				...N()
			] }],
			"min-h": [{ "min-h": [
				"screen",
				"lh",
				"none",
				...N()
			] }],
			"max-h": [{ "max-h": [
				"screen",
				"lh",
				...N()
			] }],
			"font-size": [{ text: [
				"base",
				n,
				pi,
				oi
			] }],
			"font-smoothing": ["antialiased", "subpixel-antialiased"],
			"font-style": ["italic", "not-italic"],
			"font-weight": [{ font: [
				r,
				ta,
				ci
			] }],
			"font-stretch": [{ "font-stretch": [
				"ultra-condensed",
				"extra-condensed",
				"condensed",
				"semi-condensed",
				"normal",
				"semi-expanded",
				"expanded",
				"extra-expanded",
				"ultra-expanded",
				mr,
				G
			] }],
			"font-family": [{ font: [
				mi,
				li,
				t
			] }],
			"font-features": [{ "font-features": [G] }],
			"fvn-normal": ["normal-nums"],
			"fvn-ordinal": ["ordinal"],
			"fvn-slashed-zero": ["slashed-zero"],
			"fvn-figure": ["lining-nums", "oldstyle-nums"],
			"fvn-spacing": ["proportional-nums", "tabular-nums"],
			"fvn-fraction": ["diagonal-fractions", "stacked-fractions"],
			tracking: [{ tracking: [
				i,
				K,
				G
			] }],
			"line-clamp": [{ "line-clamp": [
				W,
				"none",
				K,
				si
			] }],
			leading: [{ leading: [a, ...w()] }],
			"list-image": [{ "list-image": [
				"none",
				K,
				G
			] }],
			"list-style-position": [{ list: ["inside", "outside"] }],
			"list-style-type": [{ list: [
				"disc",
				"decimal",
				"none",
				K,
				G
			] }],
			"text-alignment": [{ text: [
				"left",
				"center",
				"right",
				"justify",
				"start",
				"end"
			] }],
			"placeholder-color": [{ placeholder: I() }],
			"text-color": [{ text: I() }],
			"text-decoration": [
				"underline",
				"overline",
				"line-through",
				"no-underline"
			],
			"text-decoration-style": [{ decoration: [...ne(), "wavy"] }],
			"text-decoration-thickness": [{ decoration: [
				W,
				"from-font",
				"auto",
				K,
				oi
			] }],
			"text-decoration-color": [{ decoration: I() }],
			"underline-offset": [{ "underline-offset": [
				W,
				"auto",
				K,
				G
			] }],
			"text-transform": [
				"uppercase",
				"lowercase",
				"capitalize",
				"normal-case"
			],
			"text-overflow": [
				"truncate",
				"text-ellipsis",
				"text-clip"
			],
			"text-wrap": [{ text: [
				"wrap",
				"nowrap",
				"balance",
				"pretty"
			] }],
			indent: [{ indent: w() }],
			"tab-size": [{ tab: [
				pr,
				K,
				G
			] }],
			"vertical-align": [{ align: [
				"baseline",
				"top",
				"middle",
				"bottom",
				"text-top",
				"text-bottom",
				"sub",
				"super",
				K,
				G
			] }],
			whitespace: [{ whitespace: [
				"normal",
				"nowrap",
				"pre",
				"pre-line",
				"pre-wrap",
				"break-spaces"
			] }],
			break: [{ break: [
				"normal",
				"words",
				"all",
				"keep"
			] }],
			wrap: [{ wrap: [
				"break-word",
				"anywhere",
				"normal"
			] }],
			hyphens: [{ hyphens: [
				"none",
				"manual",
				"auto"
			] }],
			content: [{ content: [
				"none",
				K,
				G
			] }],
			"bg-attachment": [{ bg: [
				"fixed",
				"local",
				"scroll"
			] }],
			"bg-clip": [{ "bg-clip": [
				"border",
				"padding",
				"content",
				"text"
			] }],
			"bg-origin": [{ "bg-origin": [
				"border",
				"padding",
				"content"
			] }],
			"bg-position": [{ bg: L() }],
			"bg-repeat": [{ bg: ee() }],
			"bg-size": [{ bg: R() }],
			"bg-image": [{ bg: [
				"none",
				{
					linear: [
						{ to: [
							"t",
							"tr",
							"r",
							"br",
							"b",
							"bl",
							"l",
							"tl"
						] },
						pr,
						K,
						G
					],
					radial: [
						"",
						K,
						G
					],
					conic: [
						pr,
						K,
						G
					]
				},
				_i,
				di
			] }],
			"bg-color": [{ bg: I() }],
			"gradient-from-pos": [{ from: te() }],
			"gradient-via-pos": [{ via: te() }],
			"gradient-to-pos": [{ to: te() }],
			"gradient-from": [{ from: I() }],
			"gradient-via": [{ via: I() }],
			"gradient-to": [{ to: I() }],
			rounded: [{ rounded: z() }],
			"rounded-s": [{ "rounded-s": z() }],
			"rounded-e": [{ "rounded-e": z() }],
			"rounded-t": [{ "rounded-t": z() }],
			"rounded-r": [{ "rounded-r": z() }],
			"rounded-b": [{ "rounded-b": z() }],
			"rounded-l": [{ "rounded-l": z() }],
			"rounded-ss": [{ "rounded-ss": z() }],
			"rounded-se": [{ "rounded-se": z() }],
			"rounded-ee": [{ "rounded-ee": z() }],
			"rounded-es": [{ "rounded-es": z() }],
			"rounded-tl": [{ "rounded-tl": z() }],
			"rounded-tr": [{ "rounded-tr": z() }],
			"rounded-br": [{ "rounded-br": z() }],
			"rounded-bl": [{ "rounded-bl": z() }],
			"border-w": [{ border: B() }],
			"border-w-x": [{ "border-x": B() }],
			"border-w-y": [{ "border-y": B() }],
			"border-w-s": [{ "border-s": B() }],
			"border-w-e": [{ "border-e": B() }],
			"border-w-bs": [{ "border-bs": B() }],
			"border-w-be": [{ "border-be": B() }],
			"border-w-t": [{ "border-t": B() }],
			"border-w-r": [{ "border-r": B() }],
			"border-w-b": [{ "border-b": B() }],
			"border-w-l": [{ "border-l": B() }],
			"divide-x": [{ "divide-x": B() }],
			"divide-x-reverse": ["divide-x-reverse"],
			"divide-y": [{ "divide-y": B() }],
			"divide-y-reverse": ["divide-y-reverse"],
			"border-style": [{ border: [
				...ne(),
				"hidden",
				"none"
			] }],
			"divide-style": [{ divide: [
				...ne(),
				"hidden",
				"none"
			] }],
			"border-color": [{ border: I() }],
			"border-color-x": [{ "border-x": I() }],
			"border-color-y": [{ "border-y": I() }],
			"border-color-s": [{ "border-s": I() }],
			"border-color-e": [{ "border-e": I() }],
			"border-color-bs": [{ "border-bs": I() }],
			"border-color-be": [{ "border-be": I() }],
			"border-color-t": [{ "border-t": I() }],
			"border-color-r": [{ "border-r": I() }],
			"border-color-b": [{ "border-b": I() }],
			"border-color-l": [{ "border-l": I() }],
			"divide-color": [{ divide: I() }],
			"outline-style": [{ outline: [
				...ne(),
				"none",
				"hidden"
			] }],
			"outline-offset": [{ "outline-offset": [
				W,
				K,
				G
			] }],
			"outline-w": [{ outline: [
				"",
				W,
				pi,
				oi
			] }],
			"outline-color": [{ outline: I() }],
			shadow: [{ shadow: [
				"",
				"none",
				u,
				ea,
				fi
			] }],
			"shadow-color": [{ shadow: I() }],
			"inset-shadow": [{ "inset-shadow": [
				"none",
				d,
				ea,
				fi
			] }],
			"inset-shadow-color": [{ "inset-shadow": I() }],
			"ring-w": [{ ring: B() }],
			"ring-w-inset": ["ring-inset"],
			"ring-color": [{ ring: I() }],
			"ring-offset-w": [{ "ring-offset": [W, oi] }],
			"ring-offset-color": [{ "ring-offset": I() }],
			"inset-ring-w": [{ "inset-ring": B() }],
			"inset-ring-color": [{ "inset-ring": I() }],
			"text-shadow": [{ "text-shadow": [
				"none",
				f,
				ea,
				fi
			] }],
			"text-shadow-color": [{ "text-shadow": I() }],
			opacity: [{ opacity: [
				W,
				K,
				G
			] }],
			"mix-blend": [{ "mix-blend": [
				...re(),
				"plus-darker",
				"plus-lighter"
			] }],
			"bg-blend": [{ "bg-blend": re() }],
			"mask-clip": [{ "mask-clip": [
				"border",
				"padding",
				"content",
				"fill",
				"stroke",
				"view"
			] }, "mask-no-clip"],
			"mask-composite": [{ mask: [
				"add",
				"subtract",
				"intersect",
				"exclude"
			] }],
			"mask-image-linear-pos": [{ "mask-linear": [W] }],
			"mask-image-linear-from-pos": [{ "mask-linear-from": V() }],
			"mask-image-linear-to-pos": [{ "mask-linear-to": V() }],
			"mask-image-linear-from-color": [{ "mask-linear-from": I() }],
			"mask-image-linear-to-color": [{ "mask-linear-to": I() }],
			"mask-image-t-from-pos": [{ "mask-t-from": V() }],
			"mask-image-t-to-pos": [{ "mask-t-to": V() }],
			"mask-image-t-from-color": [{ "mask-t-from": I() }],
			"mask-image-t-to-color": [{ "mask-t-to": I() }],
			"mask-image-r-from-pos": [{ "mask-r-from": V() }],
			"mask-image-r-to-pos": [{ "mask-r-to": V() }],
			"mask-image-r-from-color": [{ "mask-r-from": I() }],
			"mask-image-r-to-color": [{ "mask-r-to": I() }],
			"mask-image-b-from-pos": [{ "mask-b-from": V() }],
			"mask-image-b-to-pos": [{ "mask-b-to": V() }],
			"mask-image-b-from-color": [{ "mask-b-from": I() }],
			"mask-image-b-to-color": [{ "mask-b-to": I() }],
			"mask-image-l-from-pos": [{ "mask-l-from": V() }],
			"mask-image-l-to-pos": [{ "mask-l-to": V() }],
			"mask-image-l-from-color": [{ "mask-l-from": I() }],
			"mask-image-l-to-color": [{ "mask-l-to": I() }],
			"mask-image-x-from-pos": [{ "mask-x-from": V() }],
			"mask-image-x-to-pos": [{ "mask-x-to": V() }],
			"mask-image-x-from-color": [{ "mask-x-from": I() }],
			"mask-image-x-to-color": [{ "mask-x-to": I() }],
			"mask-image-y-from-pos": [{ "mask-y-from": V() }],
			"mask-image-y-to-pos": [{ "mask-y-to": V() }],
			"mask-image-y-from-color": [{ "mask-y-from": I() }],
			"mask-image-y-to-color": [{ "mask-y-to": I() }],
			"mask-image-radial": [{ "mask-radial": [K, G] }],
			"mask-image-radial-from-pos": [{ "mask-radial-from": V() }],
			"mask-image-radial-to-pos": [{ "mask-radial-to": V() }],
			"mask-image-radial-from-color": [{ "mask-radial-from": I() }],
			"mask-image-radial-to-color": [{ "mask-radial-to": I() }],
			"mask-image-radial-shape": [{ "mask-radial": ["circle", "ellipse"] }],
			"mask-image-radial-size": [{ "mask-radial": [{
				closest: ["side", "corner"],
				farthest: ["side", "corner"]
			}] }],
			"mask-image-radial-pos": [{ "mask-radial-at": b() }],
			"mask-image-conic-pos": [{ "mask-conic": [W] }],
			"mask-image-conic-from-pos": [{ "mask-conic-from": V() }],
			"mask-image-conic-to-pos": [{ "mask-conic-to": V() }],
			"mask-image-conic-from-color": [{ "mask-conic-from": I() }],
			"mask-image-conic-to-color": [{ "mask-conic-to": I() }],
			"mask-mode": [{ mask: [
				"alpha",
				"luminance",
				"match"
			] }],
			"mask-origin": [{ "mask-origin": [
				"border",
				"padding",
				"content",
				"fill",
				"stroke",
				"view"
			] }],
			"mask-position": [{ mask: L() }],
			"mask-repeat": [{ mask: ee() }],
			"mask-size": [{ mask: R() }],
			"mask-type": [{ "mask-type": ["alpha", "luminance"] }],
			"mask-image": [{ mask: [
				"none",
				K,
				G
			] }],
			filter: [{ filter: [
				"",
				"none",
				K,
				G
			] }],
			blur: [{ blur: ie() }],
			brightness: [{ brightness: [
				W,
				K,
				G
			] }],
			contrast: [{ contrast: [
				W,
				K,
				G
			] }],
			"drop-shadow": [{ "drop-shadow": [
				"",
				"none",
				p,
				ea,
				fi
			] }],
			"drop-shadow-color": [{ "drop-shadow": I() }],
			grayscale: [{ grayscale: [
				"",
				W,
				K,
				G
			] }],
			"hue-rotate": [{ "hue-rotate": [
				W,
				K,
				G
			] }],
			invert: [{ invert: [
				"",
				W,
				K,
				G
			] }],
			saturate: [{ saturate: [
				W,
				K,
				G
			] }],
			sepia: [{ sepia: [
				"",
				W,
				K,
				G
			] }],
			"backdrop-filter": [{ "backdrop-filter": [
				"",
				"none",
				K,
				G
			] }],
			"backdrop-blur": [{ "backdrop-blur": ie() }],
			"backdrop-brightness": [{ "backdrop-brightness": [
				W,
				K,
				G
			] }],
			"backdrop-contrast": [{ "backdrop-contrast": [
				W,
				K,
				G
			] }],
			"backdrop-grayscale": [{ "backdrop-grayscale": [
				"",
				W,
				K,
				G
			] }],
			"backdrop-hue-rotate": [{ "backdrop-hue-rotate": [
				W,
				K,
				G
			] }],
			"backdrop-invert": [{ "backdrop-invert": [
				"",
				W,
				K,
				G
			] }],
			"backdrop-opacity": [{ "backdrop-opacity": [
				W,
				K,
				G
			] }],
			"backdrop-saturate": [{ "backdrop-saturate": [
				W,
				K,
				G
			] }],
			"backdrop-sepia": [{ "backdrop-sepia": [
				"",
				W,
				K,
				G
			] }],
			"border-collapse": [{ border: ["collapse", "separate"] }],
			"border-spacing": [{ "border-spacing": w() }],
			"border-spacing-x": [{ "border-spacing-x": w() }],
			"border-spacing-y": [{ "border-spacing-y": w() }],
			"table-layout": [{ table: ["auto", "fixed"] }],
			caption: [{ caption: ["top", "bottom"] }],
			transition: [{ transition: [
				"",
				"all",
				"colors",
				"opacity",
				"shadow",
				"transform",
				"none",
				K,
				G
			] }],
			"transition-behavior": [{ transition: ["normal", "discrete"] }],
			duration: [{ duration: [
				W,
				"initial",
				K,
				G
			] }],
			ease: [{ ease: [
				"linear",
				"initial",
				_,
				K,
				G
			] }],
			delay: [{ delay: [
				W,
				K,
				G
			] }],
			animate: [{ animate: [
				"none",
				v,
				K,
				G
			] }],
			backface: [{ backface: ["hidden", "visible"] }],
			perspective: [{ perspective: [
				h,
				K,
				G
			] }],
			"perspective-origin": [{ "perspective-origin": x() }],
			rotate: [{ rotate: ae() }],
			"rotate-x": [{ "rotate-x": ae() }],
			"rotate-y": [{ "rotate-y": ae() }],
			"rotate-z": [{ "rotate-z": ae() }],
			scale: [{ scale: oe() }],
			"scale-x": [{ "scale-x": oe() }],
			"scale-y": [{ "scale-y": oe() }],
			"scale-z": [{ "scale-z": oe() }],
			"scale-3d": ["scale-3d"],
			skew: [{ skew: se() }],
			"skew-x": [{ "skew-x": se() }],
			"skew-y": [{ "skew-y": se() }],
			transform: [{ transform: [
				K,
				G,
				"",
				"none",
				"gpu",
				"cpu"
			] }],
			"transform-origin": [{ origin: x() }],
			"transform-style": [{ transform: ["3d", "flat"] }],
			translate: [{ translate: ce() }],
			"translate-x": [{ "translate-x": ce() }],
			"translate-y": [{ "translate-y": ce() }],
			"translate-z": [{ "translate-z": ce() }],
			"translate-none": ["translate-none"],
			zoom: [{ zoom: [
				pr,
				K,
				G
			] }],
			accent: [{ accent: I() }],
			appearance: [{ appearance: ["none", "auto"] }],
			"caret-color": [{ caret: I() }],
			"color-scheme": [{ scheme: [
				"normal",
				"dark",
				"light",
				"light-dark",
				"only-dark",
				"only-light"
			] }],
			cursor: [{ cursor: [
				"auto",
				"default",
				"pointer",
				"wait",
				"text",
				"move",
				"help",
				"not-allowed",
				"none",
				"context-menu",
				"progress",
				"cell",
				"crosshair",
				"vertical-text",
				"alias",
				"copy",
				"no-drop",
				"grab",
				"grabbing",
				"all-scroll",
				"col-resize",
				"row-resize",
				"n-resize",
				"e-resize",
				"s-resize",
				"w-resize",
				"ne-resize",
				"nw-resize",
				"se-resize",
				"sw-resize",
				"ew-resize",
				"ns-resize",
				"nesw-resize",
				"nwse-resize",
				"zoom-in",
				"zoom-out",
				K,
				G
			] }],
			"field-sizing": [{ "field-sizing": ["fixed", "content"] }],
			"pointer-events": [{ "pointer-events": ["auto", "none"] }],
			resize: [{ resize: [
				"none",
				"",
				"y",
				"x"
			] }],
			"scroll-behavior": [{ scroll: ["auto", "smooth"] }],
			"scrollbar-thumb-color": [{ "scrollbar-thumb": I() }],
			"scrollbar-track-color": [{ "scrollbar-track": I() }],
			"scrollbar-gutter": [{ "scrollbar-gutter": [
				"auto",
				"stable",
				"both"
			] }],
			"scrollbar-w": [{ scrollbar: [
				"auto",
				"thin",
				"none"
			] }],
			"scroll-m": [{ "scroll-m": w() }],
			"scroll-mx": [{ "scroll-mx": w() }],
			"scroll-my": [{ "scroll-my": w() }],
			"scroll-ms": [{ "scroll-ms": w() }],
			"scroll-me": [{ "scroll-me": w() }],
			"scroll-mbs": [{ "scroll-mbs": w() }],
			"scroll-mbe": [{ "scroll-mbe": w() }],
			"scroll-mt": [{ "scroll-mt": w() }],
			"scroll-mr": [{ "scroll-mr": w() }],
			"scroll-mb": [{ "scroll-mb": w() }],
			"scroll-ml": [{ "scroll-ml": w() }],
			"scroll-p": [{ "scroll-p": w() }],
			"scroll-px": [{ "scroll-px": w() }],
			"scroll-py": [{ "scroll-py": w() }],
			"scroll-ps": [{ "scroll-ps": w() }],
			"scroll-pe": [{ "scroll-pe": w() }],
			"scroll-pbs": [{ "scroll-pbs": w() }],
			"scroll-pbe": [{ "scroll-pbe": w() }],
			"scroll-pt": [{ "scroll-pt": w() }],
			"scroll-pr": [{ "scroll-pr": w() }],
			"scroll-pb": [{ "scroll-pb": w() }],
			"scroll-pl": [{ "scroll-pl": w() }],
			"snap-align": [{ snap: [
				"start",
				"end",
				"center",
				"align-none"
			] }],
			"snap-stop": [{ snap: ["normal", "always"] }],
			"snap-type": [{ snap: [
				"none",
				"x",
				"y",
				"both"
			] }],
			"snap-strictness": [{ snap: ["mandatory", "proximity"] }],
			touch: [{ touch: [
				"auto",
				"none",
				"manipulation"
			] }],
			"touch-x": [{ "touch-pan": [
				"x",
				"left",
				"right"
			] }],
			"touch-y": [{ "touch-pan": [
				"y",
				"up",
				"down"
			] }],
			"touch-pz": ["touch-pinch-zoom"],
			select: [{ select: [
				"none",
				"text",
				"all",
				"auto"
			] }],
			"will-change": [{ "will-change": [
				"auto",
				"scroll",
				"contents",
				"transform",
				K,
				G
			] }],
			fill: [{ fill: ["none", ...I()] }],
			"stroke-w": [{ stroke: [
				W,
				pi,
				oi,
				si
			] }],
			stroke: [{ stroke: ["none", ...I()] }],
			"forced-color-adjust": [{ "forced-color-adjust": ["auto", "none"] }]
		},
		conflictingClassGroups: {
			"container-named": ["container-type"],
			overflow: ["overflow-x", "overflow-y"],
			overscroll: ["overscroll-x", "overscroll-y"],
			inset: [
				"inset-x",
				"inset-y",
				"inset-bs",
				"inset-be",
				"start",
				"end",
				"top",
				"right",
				"bottom",
				"left"
			],
			"inset-x": ["right", "left"],
			"inset-y": ["top", "bottom"],
			flex: [
				"basis",
				"grow",
				"shrink"
			],
			gap: ["gap-x", "gap-y"],
			p: [
				"px",
				"py",
				"ps",
				"pe",
				"pbs",
				"pbe",
				"pt",
				"pr",
				"pb",
				"pl"
			],
			px: ["pr", "pl"],
			py: ["pt", "pb"],
			m: [
				"mx",
				"my",
				"ms",
				"me",
				"mbs",
				"mbe",
				"mt",
				"mr",
				"mb",
				"ml"
			],
			mx: ["mr", "ml"],
			my: ["mt", "mb"],
			size: ["w", "h"],
			"font-size": ["leading"],
			"fvn-normal": [
				"fvn-ordinal",
				"fvn-slashed-zero",
				"fvn-figure",
				"fvn-spacing",
				"fvn-fraction"
			],
			"fvn-ordinal": ["fvn-normal"],
			"fvn-slashed-zero": ["fvn-normal"],
			"fvn-figure": ["fvn-normal"],
			"fvn-spacing": ["fvn-normal"],
			"fvn-fraction": ["fvn-normal"],
			"line-clamp": ["display", "overflow"],
			rounded: [
				"rounded-s",
				"rounded-e",
				"rounded-t",
				"rounded-r",
				"rounded-b",
				"rounded-l",
				"rounded-ss",
				"rounded-se",
				"rounded-ee",
				"rounded-es",
				"rounded-tl",
				"rounded-tr",
				"rounded-br",
				"rounded-bl"
			],
			"rounded-s": ["rounded-ss", "rounded-es"],
			"rounded-e": ["rounded-se", "rounded-ee"],
			"rounded-t": ["rounded-tl", "rounded-tr"],
			"rounded-r": ["rounded-tr", "rounded-br"],
			"rounded-b": ["rounded-br", "rounded-bl"],
			"rounded-l": ["rounded-tl", "rounded-bl"],
			"border-spacing": ["border-spacing-x", "border-spacing-y"],
			"border-w": [
				"border-w-x",
				"border-w-y",
				"border-w-s",
				"border-w-e",
				"border-w-bs",
				"border-w-be",
				"border-w-t",
				"border-w-r",
				"border-w-b",
				"border-w-l"
			],
			"border-w-x": ["border-w-r", "border-w-l"],
			"border-w-y": ["border-w-t", "border-w-b"],
			"border-color": [
				"border-color-x",
				"border-color-y",
				"border-color-s",
				"border-color-e",
				"border-color-bs",
				"border-color-be",
				"border-color-t",
				"border-color-r",
				"border-color-b",
				"border-color-l"
			],
			"border-color-x": ["border-color-r", "border-color-l"],
			"border-color-y": ["border-color-t", "border-color-b"],
			translate: [
				"translate-x",
				"translate-y",
				"translate-none"
			],
			"translate-none": [
				"translate",
				"translate-x",
				"translate-y",
				"translate-z"
			],
			"scroll-m": [
				"scroll-mx",
				"scroll-my",
				"scroll-ms",
				"scroll-me",
				"scroll-mbs",
				"scroll-mbe",
				"scroll-mt",
				"scroll-mr",
				"scroll-mb",
				"scroll-ml"
			],
			"scroll-mx": ["scroll-mr", "scroll-ml"],
			"scroll-my": ["scroll-mt", "scroll-mb"],
			"scroll-p": [
				"scroll-px",
				"scroll-py",
				"scroll-ps",
				"scroll-pe",
				"scroll-pbs",
				"scroll-pbe",
				"scroll-pt",
				"scroll-pr",
				"scroll-pb",
				"scroll-pl"
			],
			"scroll-px": ["scroll-pr", "scroll-pl"],
			"scroll-py": ["scroll-pt", "scroll-pb"],
			touch: [
				"touch-x",
				"touch-y",
				"touch-pz"
			],
			"touch-x": ["touch"],
			"touch-y": ["touch"],
			"touch-pz": ["touch"]
		},
		conflictingClassGroupModifiers: { "font-size": ["leading"] },
		postfixLookupClassGroups: ["container-type"],
		orderSensitiveModifiers: [
			"*",
			"**",
			"after",
			"backdrop",
			"before",
			"details-content",
			"file",
			"first-letter",
			"first-line",
			"marker",
			"placeholder",
			"selection"
		]
	};
}), pa = U("not-disabled:active:bg-[var(--pc-color-control-background-active,var(--pc-color-surface-strongest))]", "not-disabled:active:text-[var(--pc-color-control-foreground-active,var(--pc-color-button-foreground-active,var(--pc-color-button-foreground,var(--pc-resolved-control-pressed-ink,var(--pc-color-control-foreground,var(--pc-resolved-theme-foreground))))))]", "not-disabled:active:[--pc-resolved-control-state-text:var(--pc-color-button-foreground-active,var(--pc-color-button-foreground,var(--pc-resolved-control-pressed-ink,var(--pc-internal-control-state-text-default,var(--pc-resolved-control-state-text-default,var(--pc-resolved-theme-supporting-foreground,var(--pc-resolved-theme-foreground)))))))]", "data-[touch-active=true]:bg-[var(--pc-color-control-background-active,var(--pc-color-surface-strongest))]", "data-[touch-active=true]:text-[var(--pc-color-control-foreground-active,var(--pc-color-button-foreground-active,var(--pc-color-button-foreground,var(--pc-resolved-control-pressed-ink,var(--pc-color-control-foreground,var(--pc-resolved-theme-foreground))))))]", "data-[touch-active=true]:[--pc-resolved-control-state-text:var(--pc-color-button-foreground-active,var(--pc-color-button-foreground,var(--pc-resolved-control-pressed-ink,var(--pc-internal-control-state-text-default,var(--pc-resolved-control-state-text-default,var(--pc-resolved-theme-supporting-foreground,var(--pc-resolved-theme-foreground)))))))]"), ma = U("data-[active=true]:bg-[var(--pc-color-control-background-active,var(--pc-color-surface-strongest))]", "data-[active=true]:text-[var(--pc-color-control-foreground-active,var(--pc-color-button-foreground-active,var(--pc-color-button-foreground,var(--pc-resolved-control-pressed-ink,var(--pc-color-control-foreground,var(--pc-resolved-theme-foreground))))))]", "data-[active=true]:[--pc-resolved-control-state-text:var(--pc-color-button-foreground-active,var(--pc-color-button-foreground,var(--pc-resolved-control-pressed-ink,var(--pc-internal-control-state-text-default,var(--pc-resolved-control-state-text-default,var(--pc-resolved-theme-supporting-foreground,var(--pc-resolved-theme-foreground)))))))]");
U("group-hover:bg-[var(--pc-color-control-background-hover,var(--pc-resolved-theme-muted-background))]", "group-focus-visible:bg-[var(--pc-color-control-background-hover,var(--pc-resolved-theme-muted-background))]");
var ha = U("not-disabled:hover:bg-[var(--pc-color-control-background-hover,var(--pc-resolved-theme-muted-background))]", "not-disabled:hover:text-[var(--pc-color-control-foreground-hover,var(--pc-color-button-foreground-hover,var(--pc-color-button-foreground,var(--pc-resolved-control-hover-ink,var(--pc-color-control-foreground,var(--pc-resolved-theme-foreground))))))]", "not-disabled:hover:[--pc-resolved-control-state-text:var(--pc-color-button-foreground-hover,var(--pc-color-button-foreground,var(--pc-resolved-control-hover-ink,var(--pc-internal-control-state-text-default,var(--pc-resolved-control-state-text-default,var(--pc-resolved-theme-supporting-foreground,var(--pc-resolved-theme-foreground)))))))]"), ga = "[&:where(:not([data-theme]),[data-theme=primary],[data-theme=secondary],[data-theme=neutral])]:[--pc-color-control-foreground-hover:var(--pc-color-button-foreground-hover,var(--pc-color-button-foreground,var(--pc-resolved-control-hover-ink,var(--pc-context-control-foreground,var(--pc-color-accent-foreground,var(--pc-color-control-foreground,var(--pc-resolved-theme-foreground)))))))]", _a = U("not-disabled:hover:border-[var(--pc-internal-control-focus-border,var(--pc-color-button-border,var(--pc-internal-solid-hover-edge,var(--pc-color-transparent,var(--pc-internal-cashier-transparent-fallback)))))]", U("not-disabled:active:border-[var(--pc-internal-control-focus-border,var(--pc-color-button-border,var(--pc-internal-solid-pressed-edge,var(--pc-color-transparent,var(--pc-internal-cashier-transparent-fallback)))))]", "data-[touch-active=true]:border-[var(--pc-internal-control-focus-border,var(--pc-color-button-border,var(--pc-internal-solid-pressed-edge,var(--pc-color-transparent,var(--pc-internal-cashier-transparent-fallback)))))]"), "data-[active=true]:border-[var(--pc-internal-control-focus-border,var(--pc-color-button-border,var(--pc-internal-solid-pressed-edge,var(--pc-color-transparent,var(--pc-internal-cashier-transparent-fallback)))))]", "disabled:border-[var(--pc-color-button-border,var(--pc-color-transparent,var(--pc-internal-cashier-transparent-fallback)))]"), eo = U("[--pc-resolved-control-unfilled-text:var(--pc-resolved-context-tinted-foreground,var(--pc-resolved-theme-foreground))]", "[--pc-color-control-foreground:var(--pc-internal-control-state-text,var(--pc-resolved-control-state-text,var(--pc-color-button-foreground,var(--pc-resolved-control-state-text-default))))]", "[--pc-resolved-control-state-text-default:var(--pc-internal-control-unfilled-text,var(--pc-context-control-foreground,var(--pc-resolved-control-unfilled-text)))]"), to = "[--pc-internal-control-ink:var(--pc-color-button-foreground,var(--pc-internal-control-state-text-default,var(--pc-resolved-control-state-text-default,var(--pc-resolved-theme-foreground))))]", no = "[--pc-color-control-background:var(--pc-color-button-background,var(--pc-context-control-background,var(--pc-resolved-context-background,var(--pc-resolved-theme-surface))))]", ro = {
	solid: U(no, "[--pc-resolved-control-state-text-default:var(--pc-context-control-foreground,var(--pc-resolved-context-foreground,var(--pc-resolved-theme-foreground)))]", "[--pc-internal-control-rest-surface:var(--pc-color-control-background)]", "[--pc-color-control-border:var(--pc-color-button-border,var(--pc-internal-solid-rest-edge,var(--pc-color-transparent,var(--pc-internal-cashier-transparent-fallback))))]", to, "data-[theme=danger]:[--pc-color-control-background:var(--pc-color-button-background,var(--pc-color-destructive))]", "data-[theme=danger]:[--pc-resolved-control-state-text-default:var(--pc-color-destructive-foreground)]", "[--pc-color-control-foreground:var(--pc-internal-control-state-text,var(--pc-resolved-control-state-text,var(--pc-color-button-foreground,var(--pc-resolved-control-state-text-default))))]", "[--pc-color-control-background-hover:var(--pc-color-button-background-hover,var(--pc-context-control-hover,var(--pc-resolved-control-hover-surface,var(--pc-resolved-context-control-hover))))]", "data-[theme=neutral]:[--pc-color-control-background-hover:var(--pc-color-button-background-hover,var(--pc-context-control-hover,var(--pc-resolved-control-hover-surface,var(--pc-internal-neutral-control-hover,var(--pc-color-accent,var(--pc-resolved-context-control-hover))))))]", "[--pc-color-control-background-active:var(--pc-color-button-background-active,var(--pc-context-control-pressed,var(--pc-resolved-control-pressed-surface,var(--pc-resolved-context-control-pressed))))]", "bg-[var(--pc-color-control-background,var(--pc-resolved-theme-surface))]", "text-[var(--pc-color-control-foreground,var(--pc-resolved-theme-foreground))]", ha, pa, ma, _a, "disabled:[--pc-resolved-control-disabled-fill:var(--pc-color-control-background-disabled,var(--pc-context-control-disabled,var(--pc-resolved-context-control-disabled)))]", "disabled:bg-[var(--pc-resolved-control-disabled-fill)]", "disabled:text-[var(--pc-color-control-foreground-disabled,var(--pc-color-control-foreground,var(--pc-color-foreground-muted)))]"),
	ghost: U(eo, "[--pc-internal-control-rest-surface:transparent]", to, "[&:is([data-theme=success],[data-theme=warning],[data-theme=info],[data-theme=danger])]:[--pc-color-control-background-hover:var(--pc-color-button-background-hover,var(--pc-context-control-hover,var(--pc-resolved-context-tinted-hover)))]", "[&:is([data-theme=success],[data-theme=warning],[data-theme=info],[data-theme=danger])]:[--pc-color-control-background-active:var(--pc-color-button-background-active,var(--pc-context-control-pressed,var(--pc-resolved-context-tinted-pressed)))]", "[--pc-color-control-border:var(--pc-color-button-border,var(--pc-color-transparent,var(--pc-internal-cashier-transparent-fallback)))]", "bg-transparent text-[var(--pc-color-control-foreground,var(--pc-resolved-theme-foreground))]", "[--pc-color-control-background-hover:var(--pc-color-button-background-hover,var(--pc-context-control-hover,var(--pc-resolved-control-hover-surface,var(--pc-color-accent,var(--pc-color-depth-2,var(--pc-palette-inset-background))))))]", "[--pc-color-control-background-active:var(--pc-color-button-background-active,var(--pc-context-control-pressed,var(--pc-resolved-control-pressed-surface,var(--pc-color-surface-strongest))))]", ga, ha, pa, ma, "disabled:bg-[var(--pc-color-control-background-disabled,transparent)]", "disabled:opacity-50 data-[disabled=true]:opacity-50"),
	outline: U(eo, "[--pc-resolved-control-outline-surface:var(--pc-color-outline-surface,light-dark(var(--pc-color-background,var(--pc-resolved-theme-background,var(--pc-resolved-theme-surface))),transparent))]", "[--pc-internal-control-rest-surface:var(--pc-resolved-control-outline-surface)]", to, "[&:is([data-theme=success],[data-theme=warning],[data-theme=info],[data-theme=danger])]:[--pc-color-control-background-hover:var(--pc-color-button-background-hover,var(--pc-context-control-hover,var(--pc-resolved-context-tinted-hover)))]", "[&:is([data-theme=success],[data-theme=warning],[data-theme=info],[data-theme=danger])]:[--pc-color-control-background-active:var(--pc-color-button-background-active,var(--pc-context-control-pressed,var(--pc-resolved-context-tinted-pressed)))]", "[--pc-color-control-border:var(--pc-color-button-border,var(--pc-resolved-context-surface-border,var(--pc-palette-outline-button-border,var(--pc-color-border))))]", "border border-[var(--pc-color-control-border,var(--pc-color-control-background,var(--pc-color-transparent,var(--pc-internal-cashier-transparent-fallback))))]", "[--pc-color-control-background-hover:var(--pc-color-button-background-hover,var(--pc-context-control-hover,var(--pc-resolved-control-hover-surface,var(--pc-color-accent,var(--pc-resolved-theme-muted-background)))))]", "[--pc-color-control-background-active:var(--pc-color-button-background-active,var(--pc-context-control-pressed,var(--pc-resolved-control-pressed-surface,var(--pc-color-surface-strongest))))]", ga, "bg-[var(--pc-resolved-control-outline-surface)]", "text-[var(--pc-color-control-foreground,var(--pc-resolved-theme-foreground))]", ha, pa, ma, "disabled:bg-[var(--pc-color-control-background-disabled,var(--pc-resolved-control-outline-surface))]", "disabled:opacity-50 data-[disabled=true]:opacity-50"),
	muted: U(eo, "[--pc-internal-control-rest-surface:var(--pc-color-control-background-muted,var(--pc-color-surface-weakest))]", to, "[&:is([data-theme=primary],[data-theme=secondary],[data-theme=success],[data-theme=warning],[data-theme=info],[data-theme=danger])]:[--pc-color-control-background-hover:var(--pc-color-button-background-hover,var(--pc-resolved-context-tinted-hover))]", "[&:is([data-theme=primary],[data-theme=secondary],[data-theme=success],[data-theme=warning],[data-theme=info],[data-theme=danger])]:[--pc-color-control-background-active:var(--pc-color-button-background-active,var(--pc-resolved-context-tinted-pressed))]", "[--pc-color-control-background-muted:var(--pc-color-button-background,var(--pc-context-control-background,var(--pc-resolved-context-tinted,var(--pc-color-depth-2,var(--pc-resolved-theme-supporting-background)))))]", "[--pc-color-control-background-hover:var(--pc-color-button-background-hover,var(--pc-context-control-hover,var(--pc-resolved-control-hover-surface,var(--pc-color-accent,var(--pc-color-depth-3,var(--pc-palette-inset-background))))))]", ga, "[--pc-color-control-background-active:var(--pc-color-button-background-active,var(--pc-context-control-pressed,var(--pc-resolved-control-pressed-surface,var(--pc-color-depth-4,var(--pc-palette-strong-selection-background)))))]", "[--pc-color-control-border:var(--pc-color-button-border,var(--pc-color-transparent,var(--pc-internal-cashier-transparent-fallback)))]", "bg-[var(--pc-color-control-background-muted,var(--pc-color-surface-weakest))]", "text-[var(--pc-color-control-foreground,var(--pc-resolved-theme-foreground))]", ha, pa, ma, _a, "disabled:[--pc-resolved-control-disabled-fill:var(--pc-color-control-background-disabled,var(--pc-context-control-disabled,var(--pc-resolved-context-muted-control-disabled)))]", "disabled:bg-[var(--pc-resolved-control-disabled-fill)]", "disabled:text-[var(--pc-color-control-foreground-disabled,var(--pc-color-control-foreground,var(--pc-color-foreground-muted)))]")
}, io = {
	solid: U("data-[split-hover=true]:bg-[var(--pc-color-control-background-hover,var(--pc-resolved-theme-muted-background))]", "data-[split-hover=true]:text-[var(--pc-color-control-foreground-hover,var(--pc-color-button-foreground-hover,var(--pc-color-button-foreground,var(--pc-resolved-control-hover-ink,var(--pc-color-control-foreground,var(--pc-resolved-theme-foreground))))))]", "data-[split-hover=true]:[--pc-resolved-control-state-text:var(--pc-color-button-foreground-hover,var(--pc-color-button-foreground,var(--pc-resolved-control-hover-ink,var(--pc-internal-control-state-text-default,var(--pc-resolved-control-state-text-default,var(--pc-resolved-theme-supporting-foreground,var(--pc-resolved-theme-foreground)))))))]"),
	ghost: U("data-[split-hover=true]:bg-[var(--pc-color-control-background-hover,var(--pc-resolved-theme-muted-background))]", "data-[split-hover=true]:text-[var(--pc-color-control-foreground-hover,var(--pc-color-button-foreground-hover,var(--pc-color-button-foreground,var(--pc-resolved-control-hover-ink,var(--pc-color-control-foreground,var(--pc-resolved-theme-foreground))))))]", "data-[split-hover=true]:[--pc-resolved-control-state-text:var(--pc-color-button-foreground-hover,var(--pc-color-button-foreground,var(--pc-resolved-control-hover-ink,var(--pc-internal-control-state-text-default,var(--pc-resolved-control-state-text-default,var(--pc-resolved-theme-supporting-foreground,var(--pc-resolved-theme-foreground)))))))]"),
	outline: U("data-[split-hover=true]:bg-[var(--pc-color-control-background-hover,var(--pc-resolved-theme-muted-background))]", "data-[split-hover=true]:text-[var(--pc-color-control-foreground-hover,var(--pc-color-button-foreground-hover,var(--pc-color-button-foreground,var(--pc-resolved-control-hover-ink,var(--pc-color-control-foreground,var(--pc-resolved-theme-foreground))))))]", "data-[split-hover=true]:[--pc-resolved-control-state-text:var(--pc-color-button-foreground-hover,var(--pc-color-button-foreground,var(--pc-resolved-control-hover-ink,var(--pc-internal-control-state-text-default,var(--pc-resolved-control-state-text-default,var(--pc-resolved-theme-supporting-foreground,var(--pc-resolved-theme-foreground)))))))]"),
	muted: U("data-[split-hover=true]:bg-[var(--pc-color-control-background-hover,var(--pc-resolved-theme-muted-background))]", "data-[split-hover=true]:text-[var(--pc-color-control-foreground-hover,var(--pc-color-button-foreground-hover,var(--pc-color-button-foreground,var(--pc-resolved-control-hover-ink,var(--pc-color-control-foreground,var(--pc-resolved-theme-foreground))))))]", "data-[split-hover=true]:[--pc-resolved-control-state-text:var(--pc-color-button-foreground-hover,var(--pc-color-button-foreground,var(--pc-resolved-control-hover-ink,var(--pc-internal-control-state-text-default,var(--pc-resolved-control-state-text-default,var(--pc-resolved-theme-supporting-foreground,var(--pc-resolved-theme-foreground)))))))]")
}, ao = {
	solid: U("data-[split-press=true]:bg-[var(--pc-color-control-background-active,var(--pc-color-surface-strongest))]", "data-[split-press=true]:text-[var(--pc-color-control-foreground-active,var(--pc-color-button-foreground-active,var(--pc-color-button-foreground,var(--pc-resolved-control-pressed-ink,var(--pc-color-control-foreground,var(--pc-resolved-theme-foreground))))))]", "data-[split-press=true]:[--pc-resolved-control-state-text:var(--pc-color-button-foreground-active,var(--pc-color-button-foreground,var(--pc-resolved-control-pressed-ink,var(--pc-internal-control-state-text-default,var(--pc-resolved-control-state-text-default,var(--pc-resolved-theme-supporting-foreground,var(--pc-resolved-theme-foreground)))))))]"),
	ghost: U("data-[split-press=true]:bg-[var(--pc-color-control-background-active,var(--pc-color-surface-strongest))]", "data-[split-press=true]:text-[var(--pc-color-control-foreground-active,var(--pc-color-button-foreground-active,var(--pc-color-button-foreground,var(--pc-resolved-control-pressed-ink,var(--pc-color-control-foreground,var(--pc-resolved-theme-foreground))))))]", "data-[split-press=true]:[--pc-resolved-control-state-text:var(--pc-color-button-foreground-active,var(--pc-color-button-foreground,var(--pc-resolved-control-pressed-ink,var(--pc-internal-control-state-text-default,var(--pc-resolved-control-state-text-default,var(--pc-resolved-theme-supporting-foreground,var(--pc-resolved-theme-foreground)))))))]"),
	outline: U("data-[split-press=true]:bg-[var(--pc-color-control-background-active,var(--pc-color-surface-strongest))]", "data-[split-press=true]:text-[var(--pc-color-control-foreground-active,var(--pc-color-button-foreground-active,var(--pc-color-button-foreground,var(--pc-resolved-control-pressed-ink,var(--pc-color-control-foreground,var(--pc-resolved-theme-foreground))))))]", "data-[split-press=true]:[--pc-resolved-control-state-text:var(--pc-color-button-foreground-active,var(--pc-color-button-foreground,var(--pc-resolved-control-pressed-ink,var(--pc-internal-control-state-text-default,var(--pc-resolved-control-state-text-default,var(--pc-resolved-theme-supporting-foreground,var(--pc-resolved-theme-foreground)))))))]"),
	muted: U("data-[split-press=true]:bg-[var(--pc-color-control-background-active,var(--pc-color-surface-strongest))]", "data-[split-press=true]:text-[var(--pc-color-control-foreground-active,var(--pc-color-button-foreground-active,var(--pc-color-button-foreground,var(--pc-resolved-control-pressed-ink,var(--pc-color-control-foreground,var(--pc-resolved-theme-foreground))))))]", "data-[split-press=true]:[--pc-resolved-control-state-text:var(--pc-color-button-foreground-active,var(--pc-color-button-foreground,var(--pc-resolved-control-pressed-ink,var(--pc-internal-control-state-text-default,var(--pc-resolved-control-state-text-default,var(--pc-resolved-theme-supporting-foreground,var(--pc-resolved-theme-foreground)))))))]")
}, oo = (e) => ro[e], so = (e) => io[e], co = (e) => ao[e], lo = 1.5, uo = ({ color: e = "currentColor", size: t = 24, className: n, ...r }) => s.createElement("svg", {
	viewBox: "0 0 24 24",
	xmlns: "http://www.w3.org/2000/svg",
	width: t,
	height: t,
	fill: e,
	...r,
	className: "remixicon " + (n || "")
}, s.createElement("path", { d: "M12.8659 3.00017L22.3922 19.5002C22.6684 19.9785 22.5045 20.5901 22.0262 20.8662C21.8742 20.954 21.7017 21.0002 21.5262 21.0002H2.47363C1.92135 21.0002 1.47363 20.5525 1.47363 20.0002C1.47363 19.8246 1.51984 19.6522 1.60761 19.5002L11.1339 3.00017C11.41 2.52187 12.0216 2.358 12.4999 2.63414C12.6519 2.72191 12.7782 2.84815 12.8659 3.00017ZM10.9999 16.0002V18.0002H12.9999V16.0002H10.9999ZM10.9999 9.00017V14.0002H12.9999V9.00017H10.9999Z" })), fo = ({ color: e = "currentColor", size: t = 24, className: n, ...r }) => s.createElement("svg", {
	viewBox: "0 0 24 24",
	xmlns: "http://www.w3.org/2000/svg",
	width: t,
	height: t,
	fill: e,
	...r,
	className: "remixicon " + (n || "")
}, s.createElement("path", { d: "M12 16L6 10H18L12 16Z" })), po = ({ color: e = "currentColor", size: t = 24, className: n, ...r }) => s.createElement("svg", {
	viewBox: "0 0 24 24",
	xmlns: "http://www.w3.org/2000/svg",
	width: t,
	height: t,
	fill: e,
	...r,
	className: "remixicon " + (n || "")
}, s.createElement("path", { d: "M11.9999 13.1714L16.9497 8.22168L18.3639 9.63589L11.9999 15.9999L5.63599 9.63589L7.0502 8.22168L11.9999 13.1714Z" })), mo = ({ color: e = "currentColor", size: t = 24, className: n, ...r }) => s.createElement("svg", {
	viewBox: "0 0 24 24",
	xmlns: "http://www.w3.org/2000/svg",
	width: t,
	height: t,
	fill: e,
	...r,
	className: "remixicon " + (n || "")
}, s.createElement("path", { d: "M16 16V12L21 17L16 22V18H4V16H16ZM8 2V5.999L20 6V8H8V12L3 7L8 2Z" })), ho = ({ color: e = "currentColor", size: t = 24, className: n, ...r }) => s.createElement("svg", {
	viewBox: "0 0 24 24",
	xmlns: "http://www.w3.org/2000/svg",
	width: t,
	height: t,
	fill: e,
	...r,
	className: "remixicon " + (n || "")
}, s.createElement("path", { d: "M8 12L14 6V18L8 12Z" })), go = ({ color: e = "currentColor", size: t = 24, className: n, ...r }) => s.createElement("svg", {
	viewBox: "0 0 24 24",
	xmlns: "http://www.w3.org/2000/svg",
	width: t,
	height: t,
	fill: e,
	...r,
	className: "remixicon " + (n || "")
}, s.createElement("path", { d: "M16 12L10 18V6L16 12Z" })), _o = ({ color: e = "currentColor", size: t = 24, className: n, ...r }) => s.createElement("svg", {
	viewBox: "0 0 24 24",
	xmlns: "http://www.w3.org/2000/svg",
	width: t,
	height: t,
	fill: e,
	...r,
	className: "remixicon " + (n || "")
}, s.createElement("path", { d: "M11.9999 10.8284L7.0502 15.7782L5.63599 14.364L11.9999 8L18.3639 14.364L16.9497 15.7782L11.9999 10.8284Z" })), es = ({ color: e = "currentColor", size: t = 24, className: n, ...r }) => s.createElement("svg", {
	viewBox: "0 0 24 24",
	xmlns: "http://www.w3.org/2000/svg",
	width: t,
	height: t,
	fill: e,
	...r,
	className: "remixicon " + (n || "")
}, s.createElement("path", { d: "M6.05636 8.30049C6.11995 8.19854 6.18609 8.09835 6.25469 8H17.7453C17.8139 8.09835 17.88 8.19854 17.9436 8.30049L19.9641 7.13397L20.9641 8.86602L18.7512 10.1436C18.9134 10.7348 19 11.3573 19 12V13H22V15H19C19 15.9534 18.8094 16.8623 18.4642 17.6907L20.9641 19.134L19.9641 20.866L17.4383 19.4077C16.3533 20.7447 14.7853 21.6737 13 21.9291V14H11V21.9291C9.21467 21.6737 7.64665 20.7447 6.56171 19.4077L4.0359 20.866L3.0359 19.134L5.5358 17.6907C5.19061 16.8623 5 15.9534 5 15H2V13H5V12C5 11.3573 5.08661 10.7348 5.2488 10.1436L3.0359 8.86602L4.0359 7.13397L6.05636 8.30049ZM8 6C8 3.79086 9.79086 2 12 2C14.2091 2 16 3.79086 16 6H8Z" })), ts = ({ color: e = "currentColor", size: t = 24, className: n, ...r }) => s.createElement("svg", {
	viewBox: "0 0 24 24",
	xmlns: "http://www.w3.org/2000/svg",
	width: t,
	height: t,
	fill: e,
	...r,
	className: "remixicon " + (n || "")
}, s.createElement("path", { d: "M9 1V3H15V1H17V3H21C21.5523 3 22 3.44772 22 4V20C22 20.5523 21.5523 21 21 21H3C2.44772 21 2 20.5523 2 20V4C2 3.44772 2.44772 3 3 3H7V1H9ZM20 11H4V19H20V11ZM7 5H4V9H20V5H17V7H15V5H9V7H7V5Z" })), ns = ({ color: e = "currentColor", size: t = 24, className: n, ...r }) => s.createElement("svg", {
	viewBox: "0 0 24 24",
	xmlns: "http://www.w3.org/2000/svg",
	width: t,
	height: t,
	fill: e,
	...r,
	className: "remixicon " + (n || "")
}, s.createElement("path", { d: "M9.9997 15.1709L19.1921 5.97852L20.6063 7.39273L9.9997 17.9993L3.63574 11.6354L5.04996 10.2212L9.9997 15.1709Z" })), rs = ({ color: e = "currentColor", size: t = 24, className: n, ...r }) => s.createElement("svg", {
	viewBox: "0 0 24 24",
	xmlns: "http://www.w3.org/2000/svg",
	width: t,
	height: t,
	fill: e,
	...r,
	className: "remixicon " + (n || "")
}, s.createElement("path", { d: "M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22ZM17.4571 9.45711L11 15.9142L6.79289 11.7071L8.20711 10.2929L11 13.0858L16.0429 8.04289L17.4571 9.45711Z" })), is = ({ color: e = "currentColor", size: t = 24, className: n, ...r }) => s.createElement("svg", {
	viewBox: "0 0 24 24",
	xmlns: "http://www.w3.org/2000/svg",
	width: t,
	height: t,
	fill: e,
	...r,
	className: "remixicon " + (n || "")
}, s.createElement("path", { d: "M12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12C22 17.5228 17.5228 22 12 22ZM12 10.5858L9.17157 7.75736L7.75736 9.17157L10.5858 12L7.75736 14.8284L9.17157 16.2426L12 13.4142L14.8284 16.2426L16.2426 14.8284L13.4142 12L16.2426 9.17157L14.8284 7.75736L12 10.5858Z" })), as = ({ color: e = "currentColor", size: t = 24, className: n, ...r }) => s.createElement("svg", {
	viewBox: "0 0 24 24",
	xmlns: "http://www.w3.org/2000/svg",
	width: t,
	height: t,
	fill: e,
	...r,
	className: "remixicon " + (n || "")
}, s.createElement("path", { d: "M11.9997 10.5865L16.9495 5.63672L18.3637 7.05093L13.4139 12.0007L18.3637 16.9504L16.9495 18.3646L11.9997 13.4149L7.04996 18.3646L5.63574 16.9504L10.5855 12.0007L5.63574 7.05093L7.04996 5.63672L11.9997 10.5865Z" })), os = ({ color: e = "currentColor", size: t = 24, className: n, ...r }) => s.createElement("svg", {
	viewBox: "0 0 24 24",
	xmlns: "http://www.w3.org/2000/svg",
	width: t,
	height: t,
	fill: e,
	...r,
	className: "remixicon " + (n || "")
}, s.createElement("path", { d: "M23.0049 12.0028V14.0028C23.0049 17.3165 18.08 20.0028 12.0049 20.0028C6.03824 20.0028 1.18114 17.4116 1.00957 14.1797L1.00488 14.0028V12.0028C1.00488 15.3165 5.92975 18.0028 12.0049 18.0028C18.08 18.0028 23.0049 15.3165 23.0049 12.0028ZM12.0049 4.00281C18.08 4.00281 23.0049 6.6891 23.0049 10.0028C23.0049 13.3165 18.08 16.0028 12.0049 16.0028C5.92975 16.0028 1.00488 13.3165 1.00488 10.0028C1.00488 6.6891 5.92975 4.00281 12.0049 4.00281Z" })), ss = ({ color: e = "currentColor", size: t = 24, className: n, ...r }) => s.createElement("svg", {
	viewBox: "0 0 24 24",
	xmlns: "http://www.w3.org/2000/svg",
	width: t,
	height: t,
	fill: e,
	...r,
	className: "remixicon " + (n || "")
}, s.createElement("path", { d: "M14.0049 2.00281C18.4232 2.00281 22.0049 5.58453 22.0049 10.0028C22.0049 13.2474 20.0733 16.0409 17.2973 17.296C16.0422 20.0718 13.249 22.0028 10.0049 22.0028C5.5866 22.0028 2.00488 18.4211 2.00488 14.0028C2.00488 10.7587 3.9359 7.96554 6.71122 6.71012C7.96681 3.93438 10.7603 2.00281 14.0049 2.00281ZM11.0049 9.00281H9.00488V10.0028C7.62417 10.0028 6.50488 11.1221 6.50488 12.5028C6.50488 13.8283 7.53642 14.9128 8.84051 14.9975L9.00488 15.0028H11.0049L11.0948 15.0109C11.328 15.0532 11.5049 15.2573 11.5049 15.5028C11.5049 15.7483 11.328 15.9524 11.0948 15.9948L11.0049 16.0028H7.00488V18.0028H9.00488V19.0028H11.0049V18.0028C12.3856 18.0028 13.5049 16.8835 13.5049 15.5028C13.5049 14.1773 12.4733 13.0928 11.1693 13.0081L11.0049 13.0028H9.00488L8.91501 12.9948C8.68176 12.9524 8.50488 12.7483 8.50488 12.5028C8.50488 12.2573 8.68176 12.0532 8.91501 12.0109L9.00488 12.0028H13.0049V10.0028H11.0049V9.00281ZM14.0049 4.00281C12.2214 4.00281 10.6196 4.78097 9.52064 6.01629C9.68133 6.00764 9.84254 6.00281 10.0049 6.00281C14.4232 6.00281 18.0049 9.58453 18.0049 14.0028C18.0049 14.1655 18 14.327 17.9905 14.4873C19.2265 13.3885 20.0049 11.7866 20.0049 10.0028C20.0049 6.6891 17.3186 4.00281 14.0049 4.00281Z" })), cs = ({ color: e = "currentColor", size: t = 24, className: n, ...r }) => s.createElement("svg", {
	viewBox: "0 0 24 24",
	xmlns: "http://www.w3.org/2000/svg",
	width: t,
	height: t,
	fill: e,
	...r,
	className: "remixicon " + (n || "")
}, s.createElement("path", { d: "M7.24264 17.9967H3V13.754L14.435 2.319C14.8256 1.92848 15.4587 1.92848 15.8492 2.319L18.6777 5.14743C19.0682 5.53795 19.0682 6.17112 18.6777 6.56164L7.24264 17.9967ZM3 19.9967H21V21.9967H3V19.9967Z" })), ls = ({ color: e = "currentColor", size: t = 24, className: n, ...r }) => s.createElement("svg", {
	viewBox: "0 0 24 24",
	xmlns: "http://www.w3.org/2000/svg",
	width: t,
	height: t,
	fill: e,
	...r,
	className: "remixicon " + (n || "")
}, s.createElement("path", { d: "M12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12C22 17.5228 17.5228 22 12 22ZM11 15V17H13V15H11ZM11 7V13H13V7H11Z" })), us = ({ color: e = "currentColor", size: t = 24, className: n, ...r }) => s.createElement("svg", {
	viewBox: "0 0 24 24",
	xmlns: "http://www.w3.org/2000/svg",
	width: t,
	height: t,
	fill: e,
	...r,
	className: "remixicon " + (n || "")
}, s.createElement("path", { d: "M10 6V8H5V19H16V14H18V20C18 20.5523 17.5523 21 17 21H4C3.44772 21 3 20.5523 3 20V7C3 6.44772 3.44772 6 4 6H10ZM21 3V12L17.206 8.207L11.2071 14.2071L9.79289 12.7929L15.792 6.793L12 3H21Z" })), ds = ({ color: e = "currentColor", size: t = 24, className: n, ...r }) => s.createElement("svg", {
	viewBox: "0 0 24 24",
	xmlns: "http://www.w3.org/2000/svg",
	width: t,
	height: t,
	fill: e,
	...r,
	className: "remixicon " + (n || "")
}, s.createElement("path", { d: "M6.9998 6V3C6.9998 2.44772 7.44752 2 7.9998 2H19.9998C20.5521 2 20.9998 2.44772 20.9998 3V17C20.9998 17.5523 20.5521 18 19.9998 18H16.9998V20.9991C16.9998 21.5519 16.5499 22 15.993 22H4.00666C3.45059 22 3 21.5554 3 20.9991L3.0026 7.00087C3.0027 6.44811 3.45264 6 4.00942 6H6.9998ZM8.9998 6H16.9998V16H18.9998V4H8.9998V6Z" })), fs = ({ color: e = "currentColor", size: t = 24, className: n, ...r }) => s.createElement("svg", {
	viewBox: "0 0 24 24",
	xmlns: "http://www.w3.org/2000/svg",
	width: t,
	height: t,
	fill: e,
	...r,
	className: "remixicon " + (n || "")
}, s.createElement("path", { d: "M21 15.2426V21.0082C21 21.556 20.5551 22 20.0066 22H3.9934C3.44476 22 3 21.5511 3 20.9925V9H9C9.55228 9 10 8.55228 10 8V2H20.0017C20.5531 2 21 2.45531 21 2.9918V6.75736L12.0012 15.7562L11.995 19.995L16.2414 20.0012L21 15.2426ZM21.7782 8.80761L23.1924 10.2218L15.4142 18L13.9979 17.9979L14 16.5858L21.7782 8.80761ZM3 7L8 2.00318V7H3Z" })), ps = ({ color: e = "currentColor", size: t = 24, className: n, ...r }) => s.createElement("svg", {
	viewBox: "0 0 24 24",
	xmlns: "http://www.w3.org/2000/svg",
	width: t,
	height: t,
	fill: e,
	...r,
	className: "remixicon " + (n || "")
}, s.createElement("path", { d: "M20.0049 13.0028V20.0028C20.0049 20.5551 19.5572 21.0028 19.0049 21.0028H5.00488C4.4526 21.0028 4.00488 20.5551 4.00488 20.0028V13.0028H20.0049ZM14.5049 2.00281C16.4379 2.00281 18.0049 3.56981 18.0049 5.50281C18.0049 6.04001 17.8839 6.54895 17.6676 7.00385L21.0049 7.00281C21.5572 7.00281 22.0049 7.45052 22.0049 8.00281V11.0028C22.0049 11.5551 21.5572 12.0028 21.0049 12.0028H3.00488C2.4526 12.0028 2.00488 11.5551 2.00488 11.0028V8.00281C2.00488 7.45052 2.4526 7.00281 3.00488 7.00281L6.34219 7.00385C6.12591 6.54895 6.00488 6.04001 6.00488 5.50281C6.00488 3.56981 7.57189 2.00281 9.50488 2.00281C10.4849 2.00281 11.3708 2.40557 12.0061 3.05459C12.639 2.40557 13.5249 2.00281 14.5049 2.00281ZM9.50488 4.00281C8.67646 4.00281 8.00488 4.67438 8.00488 5.50281C8.00488 6.2825 8.59977 6.92326 9.36042 6.99594L9.50488 7.00281H11.0049V5.50281C11.0049 4.72311 10.41 4.08236 9.64934 4.00967L9.50488 4.00281ZM14.5049 4.00281L14.3604 4.00967C13.6473 4.07782 13.0799 4.64524 13.0117 5.35835L13.0049 5.50281V7.00281H14.5049L14.6493 6.99594C15.41 6.92326 16.0049 6.2825 16.0049 5.50281C16.0049 4.72311 15.41 4.08236 14.6493 4.00967L14.5049 4.00281Z" })), ms = ({ color: e = "currentColor", size: t = 24, className: n, ...r }) => s.createElement("svg", {
	viewBox: "0 0 24 24",
	xmlns: "http://www.w3.org/2000/svg",
	width: t,
	height: t,
	fill: e,
	...r,
	className: "remixicon " + (n || "")
}, s.createElement("path", { d: "M15.0049 2.00281C17.214 2.00281 19.0049 3.79367 19.0049 6.00281C19.0049 6.73184 18.8098 7.41532 18.4691 8.00392L23.0049 8.00281V10.0028H21.0049V20.0028C21.0049 20.5551 20.5572 21.0028 20.0049 21.0028H4.00488C3.4526 21.0028 3.00488 20.5551 3.00488 20.0028V10.0028H1.00488V8.00281L5.54065 8.00392C5.19992 7.41532 5.00488 6.73184 5.00488 6.00281C5.00488 3.79367 6.79574 2.00281 9.00488 2.00281C10.2001 2.00281 11.2729 2.52702 12.0058 3.35807C12.7369 2.52702 13.8097 2.00281 15.0049 2.00281ZM13.0049 10.0028H11.0049V20.0028H13.0049V10.0028ZM9.00488 4.00281C7.90031 4.00281 7.00488 4.89824 7.00488 6.00281C7.00488 7.05717 7.82076 7.92097 8.85562 7.99732L9.00488 8.00281H11.0049V6.00281C11.0049 5.00116 10.2686 4.1715 9.30766 4.02558L9.15415 4.00829L9.00488 4.00281ZM15.0049 4.00281C13.9505 4.00281 13.0867 4.81869 13.0104 5.85355L13.0049 6.00281V8.00281H15.0049C16.0592 8.00281 16.923 7.18693 16.9994 6.15207L17.0049 6.00281C17.0049 4.89824 16.1095 4.00281 15.0049 4.00281Z" })), hs = ({ color: e = "currentColor", size: t = 24, className: n, ...r }) => s.createElement("svg", {
	viewBox: "0 0 24 24",
	xmlns: "http://www.w3.org/2000/svg",
	width: t,
	height: t,
	fill: e,
	...r,
	className: "remixicon " + (n || "")
}, s.createElement("path", { d: "M12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12C22 17.5228 17.5228 22 12 22ZM11 11V17H13V11H11ZM11 7V9H13V7H11Z" })), gs = ({ color: e = "currentColor", size: t = 24, className: n, ...r }) => s.createElement("svg", {
	viewBox: "0 0 24 24",
	xmlns: "http://www.w3.org/2000/svg",
	width: t,
	height: t,
	fill: e,
	...r,
	className: "remixicon " + (n || "")
}, s.createElement("path", { d: "M18.364 5.63604L16.9497 7.05025C15.683 5.7835 13.933 5 12 5C8.13401 5 5 8.13401 5 12C5 15.866 8.13401 19 12 19C15.866 19 19 15.866 19 12H21C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C14.4853 3 16.7353 4.00736 18.364 5.63604Z" })), _s = ({ color: e = "currentColor", size: t = 24, className: n, ...r }) => s.createElement("svg", {
	viewBox: "0 0 24 24",
	xmlns: "http://www.w3.org/2000/svg",
	width: t,
	height: t,
	fill: e,
	...r,
	className: "remixicon " + (n || "")
}, s.createElement("path", { d: "M12.0001 8.5L14.1161 13.5875L19.6085 14.0279L15.4239 17.6125L16.7023 22.9721L12.0001 20.1L7.29777 22.9721L8.57625 17.6125L4.3916 14.0279L9.88403 13.5875L12.0001 8.5ZM8.00005 2V11H6.00005V2H8.00005ZM18.0001 2V11H16.0001V2H18.0001ZM13.0001 2V7H11.0001V2H13.0001Z" })), ec = ({ color: e = "currentColor", size: t = 24, className: n, ...r }) => s.createElement("svg", {
	viewBox: "0 0 24 24",
	xmlns: "http://www.w3.org/2000/svg",
	width: t,
	height: t,
	fill: e,
	...r,
	className: "remixicon " + (n || "")
}, s.createElement("path", { d: "M12 19C12.8284 19 13.5 19.6716 13.5 20.5C13.5 21.3284 12.8284 22 12 22C11.1716 22 10.5 21.3284 10.5 20.5C10.5 19.6716 11.1716 19 12 19ZM12 2C15.3137 2 18 4.68629 18 8C18 10.1646 17.2474 11.2907 15.3259 12.9231C13.3986 14.5604 13 15.2969 13 17H11C11 14.526 11.787 13.3052 14.031 11.3989C15.5479 10.1102 16 9.43374 16 8C16 5.79086 14.2091 4 12 4C9.79086 4 8 5.79086 8 8V9H6V8C6 4.68629 8.68629 2 12 2Z" })), tc = ({ color: e = "currentColor", size: t = 24, className: n, ...r }) => s.createElement("svg", {
	viewBox: "0 0 24 24",
	xmlns: "http://www.w3.org/2000/svg",
	width: t,
	height: t,
	fill: e,
	...r,
	className: "remixicon " + (n || "")
}, s.createElement("path", { d: "M12.0049 2C17.5277 2 22.0049 6.47715 22.0049 12C22.0049 17.5228 17.5277 22 12.0049 22C9.57847 22 7.3539 21.1358 5.62216 19.6985L5.37815 19.4892L6.27949 17.5875C7.73229 19.0759 9.76067 20 12.0049 20C16.4232 20 20.0049 16.4183 20.0049 12C20.0049 7.58172 16.4232 4 12.0049 4C7.66997 4 4.14034 7.44784 4.00869 11.7508L4.00488 12H6.50488L3.79854 17.7161C2.66796 16.096 2.00488 14.1254 2.00488 12C2.00488 6.47715 6.48204 2 12.0049 2ZM13.0049 6V8H15.5049V10H10.0049C9.72874 10 9.50488 10.2239 9.50488 10.5C9.50488 10.7455 9.68176 10.9496 9.91501 10.9919L10.0049 11H14.0049C15.3856 11 16.5049 12.1193 16.5049 13.5C16.5049 14.8807 15.3856 16 14.0049 16H13.0049V18H11.0049V16H8.50488V14H14.0049C14.281 14 14.5049 13.7761 14.5049 13.5C14.5049 13.2545 14.328 13.0504 14.0948 13.0081L14.0049 13H10.0049C8.62417 13 7.50488 11.8807 7.50488 10.5C7.50488 9.11929 8.62417 8 10.0049 8H11.0049V6H13.0049Z" })), nc = ({ color: e = "currentColor", size: t = 24, className: n, ...r }) => s.createElement("svg", {
	viewBox: "0 0 24 24",
	xmlns: "http://www.w3.org/2000/svg",
	width: t,
	height: t,
	fill: e,
	...r,
	className: "remixicon " + (n || "")
}, s.createElement("path", { d: "M18.031 16.6168L22.3137 20.8995L20.8995 22.3137L16.6168 18.031C15.0769 19.263 13.124 20 11 20C6.032 20 2 15.968 2 11C2 6.032 6.032 2 11 2C15.968 2 20 6.032 20 11C20 13.124 19.263 15.0769 18.031 16.6168Z" })), rc = ({ color: e = "currentColor", size: t = 24, className: n, ...r }) => s.createElement("svg", {
	viewBox: "0 0 24 24",
	xmlns: "http://www.w3.org/2000/svg",
	width: t,
	height: t,
	fill: e,
	...r,
	className: "remixicon " + (n || "")
}, s.createElement("path", { d: "M19 11H5V13H19V11Z" })), ic = ({ color: e = "currentColor", size: t = 24, className: n, ...r }) => s.createElement("svg", {
	viewBox: "0 0 24 24",
	xmlns: "http://www.w3.org/2000/svg",
	width: t,
	height: t,
	fill: e,
	...r,
	className: "remixicon " + (n || "")
}, s.createElement("path", { d: "M22.0049 5.99979H15.0049C11.6912 5.99979 9.00488 8.68608 9.00488 11.9998C9.00488 15.3135 11.6912 17.9998 15.0049 17.9998H22.0049V19.9998C22.0049 20.5521 21.5572 20.9998 21.0049 20.9998H3.00488C2.4526 20.9998 2.00488 20.5521 2.00488 19.9998V3.99979C2.00488 3.4475 2.4526 2.99979 3.00488 2.99979H21.0049C21.5572 2.99979 22.0049 3.4475 22.0049 3.99979V5.99979ZM15.0049 7.99979H23.0049V15.9998H15.0049C12.7957 15.9998 11.0049 14.2089 11.0049 11.9998C11.0049 9.79065 12.7957 7.99979 15.0049 7.99979ZM15.0049 10.9998V12.9998H18.0049V10.9998H15.0049Z" })), ac = ({ color: e = "currentColor", size: t = 24, className: n, ...r }) => s.createElement("svg", {
	viewBox: "0 0 24 24",
	xmlns: "http://www.w3.org/2000/svg",
	width: t,
	height: t,
	fill: e,
	...r,
	className: "remixicon " + (n || "")
}, s.createElement("path", { d: "M10.007 2.10377C8.60544 1.65006 7.08181 2.28116 6.41156 3.59306L5.60578 5.17023C5.51004 5.35763 5.35763 5.51004 5.17023 5.60578L3.59306 6.41156C2.28116 7.08181 1.65006 8.60544 2.10377 10.007L2.64923 11.692C2.71404 11.8922 2.71404 12.1078 2.64923 12.308L2.10377 13.993C1.65006 15.3946 2.28116 16.9182 3.59306 17.5885L5.17023 18.3942C5.35763 18.49 5.51004 18.6424 5.60578 18.8298L6.41156 20.407C7.08181 21.7189 8.60544 22.35 10.007 21.8963L11.692 21.3508C11.8922 21.286 12.1078 21.286 12.308 21.3508L13.993 21.8963C15.3946 22.35 16.9182 21.7189 17.5885 20.407L18.3942 18.8298C18.49 18.6424 18.6424 18.49 18.8298 18.3942L20.407 17.5885C21.7189 16.9182 22.35 15.3946 21.8963 13.993L21.3508 12.308C21.286 12.1078 21.286 11.8922 21.3508 11.692L21.8963 10.007C22.35 8.60544 21.7189 7.08181 20.407 6.41156L18.8298 5.60578C18.6424 5.51004 18.49 5.35763 18.3942 5.17023L17.5885 3.59306C16.9182 2.28116 15.3946 1.65006 13.993 2.10377L12.308 2.64923C12.1078 2.71403 11.8922 2.71404 11.692 2.64923L10.007 2.10377ZM6.75977 11.7573L8.17399 10.343L11.0024 13.1715L16.6593 7.51465L18.0735 8.92886L11.0024 15.9999L6.75977 11.7573Z" })), oc = ({ color: e = "currentColor", size: t = 24, className: n, ...r }) => s.createElement("svg", {
	viewBox: "0 0 24 24",
	xmlns: "http://www.w3.org/2000/svg",
	width: t,
	height: t,
	fill: e,
	...r,
	className: "remixicon " + (n || "")
}, s.createElement("path", { d: "M10.5859 12L2.79297 4.20706L4.20718 2.79285L12.0001 10.5857L19.793 2.79285L21.2072 4.20706L13.4143 12L21.2072 19.7928L19.793 21.2071L12.0001 13.4142L4.20718 21.2071L2.79297 19.7928L10.5859 12Z" })), sc = ({ color: e = "currentColor", size: t = 24, className: n, ...r }) => s.createElement("svg", {
	viewBox: "0 0 24 24",
	xmlns: "http://www.w3.org/2000/svg",
	width: t,
	height: t,
	fill: e,
	...r,
	className: "remixicon " + (n || "")
}, s.createElement("path", { d: "M22 12C22 17.5228 17.5229 22 12 22C6.4772 22 2 17.5228 2 12C2 6.47715 6.4772 2 12 2V4C7.5817 4 4 7.58172 4 12C4 16.4183 7.5817 20 12 20C16.4183 20 20 16.4183 20 12C20 9.53614 18.8862 7.33243 17.1346 5.86492L15 8V2L21 2L18.5535 4.44656C20.6649 6.28002 22 8.9841 22 12Z" }));
// ../../node_modules/@floating-ui/utils/dist/floating-ui.utils.dom.mjs
function cc() {
	return typeof window < "u";
}
function lc(e) {
	return fc(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function uc(e) {
	var t;
	return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window;
}
function dc(e) {
	return ((fc(e) ? e.ownerDocument : e.document) || window.document)?.documentElement;
}
function fc(e) {
	return cc() ? e instanceof Node || e instanceof uc(e).Node : !1;
}
function q(e) {
	return cc() ? e instanceof Element || e instanceof uc(e).Element : !1;
}
function pc(e) {
	return cc() ? e instanceof HTMLElement || e instanceof uc(e).HTMLElement : !1;
}
function mc(e) {
	return !cc() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof uc(e).ShadowRoot;
}
function hc(e) {
	let { overflow: t, overflowX: n, overflowY: r, display: i } = cl(e);
	return /auto|scroll|overlay|hidden|clip/.test(t + r + n) && i !== "inline" && i !== "contents";
}
function gc(e) {
	return /^(table|td|th)$/.test(lc(e));
}
function _c(e) {
	try {
		if (e.matches(":popover-open")) return !0;
	} catch {}
	try {
		return e.matches(":modal");
	} catch {
		return !1;
	}
}
var el = /transform|translate|scale|rotate|perspective|filter/, tl = /paint|layout|strict|content/, nl = (e) => !!e && e !== "none", rl;
function il(e) {
	let t = q(e) ? cl(e) : e;
	return nl(t.transform) || nl(t.translate) || nl(t.scale) || nl(t.rotate) || nl(t.perspective) || !ol() && (nl(t.backdropFilter) || nl(t.filter)) || el.test(t.willChange || "") || tl.test(t.contain || "");
}
function al(e) {
	let t = ul(e);
	for (; pc(t) && !sl(t);) {
		if (il(t)) return t;
		if (_c(t)) return null;
		t = ul(t);
	}
	return null;
}
function ol() {
	return rl ??= typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none");
}
function sl(e) {
	return /^(html|body|#document)$/.test(lc(e));
}
function cl(e) {
	return uc(e).getComputedStyle(e);
}
function ll(e) {
	return q(e) ? {
		scrollLeft: e.scrollLeft,
		scrollTop: e.scrollTop
	} : {
		scrollLeft: e.scrollX,
		scrollTop: e.scrollY
	};
}
function ul(e) {
	if (lc(e) === "html") return e;
	let t = e.assignedSlot || e.parentNode || mc(e) && e.host || dc(e);
	return mc(t) ? t.host : t;
}
function dl(e) {
	let t = ul(e);
	return sl(t) ? (e.ownerDocument || e).body : pc(t) && hc(t) ? t : dl(t);
}
function fl(e, t, n) {
	t === void 0 && (t = []), n === void 0 && (n = !0);
	let r = dl(e), i = r === e.ownerDocument?.body, a = uc(r);
	if (i) {
		let e = pl(a);
		return t.concat(a, a.visualViewport || [], hc(r) ? r : [], e && n ? fl(e) : []);
	}
	return t.concat(r, fl(r, [], n));
}
function pl(e) {
	return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
// ../../node_modules/@base-ui/utils/safeReact.mjs
var ml = { ...o }, hl = ml.useInsertionEffect, gl = hl && hl !== ml.useLayoutEffect ? hl : (e) => e();
function J(e) {
	let t = V(_l).current;
	return t.next = e, gl(t.effect), t.trampoline;
}
function _l() {
	let e = {
		next: void 0,
		callback: eu,
		trampoline: (...t) => e.callback?.(...t),
		effect: () => {
			e.callback = e.next;
		}
	};
	return e;
}
function eu() {
	if (process.env.NODE_ENV !== "production") throw Error("Base UI: Cannot call an event handler while rendering.");
}
// ../../node_modules/@base-ui/utils/error.mjs
var tu = de("error", "Base UI"), Y = typeof document < "u" ? o.useLayoutEffect : () => {}, nu = /*#__PURE__*/ o.createContext(void 0);
process.env.NODE_ENV !== "production" && (nu.displayName = "CompositeRootContext");
function ru(e = !1) {
	let t = o.useContext(nu);
	if (t === void 0 && !e) throw Error(process.env.NODE_ENV === "production" ? ne(16) : "Base UI: CompositeRootContext is missing. Composite parts must be placed within <Composite.Root>.");
	return t;
}
// ../../node_modules/@base-ui/react/utils/useFocusableWhenDisabled.mjs
function iu(e) {
	let { focusableWhenDisabled: t, disabled: n, composite: r = !1, tabIndex: i = 0, isNativeButton: a } = e, s = r && t !== !1, c = r && t === !1;
	return { props: o.useMemo(() => {
		let e = { onKeyDown(e) {
			n && t && e.key !== "Tab" && e.preventDefault();
		} };
		return r || (e.tabIndex = i, !a && n && (e.tabIndex = t ? i : -1)), (a && (t || s) || !a && n) && (e["aria-disabled"] = n), a && (!t || c) && (e.disabled = n), e;
	}, [
		r,
		n,
		t,
		s,
		c,
		a,
		i
	]) };
}
// ../../node_modules/@base-ui/utils/owner.mjs
function au(e) {
	return e?.ownerDocument || document;
}
// ../../node_modules/@base-ui/react/utils/dispatchClickWithModifiers.mjs
function ou(e, t, { detail: n = 0 } = {}) {
	e.dispatchEvent(new (uc(e)).MouseEvent("click", {
		bubbles: !0,
		cancelable: !0,
		composed: !0,
		detail: n,
		shiftKey: t.shiftKey,
		ctrlKey: t.ctrlKey,
		altKey: t.altKey,
		metaKey: t.metaKey
	}));
}
// ../../node_modules/@base-ui/react/internals/use-button/useButton.mjs
function su(e = {}) {
	let { disabled: t = !1, focusableWhenDisabled: n, tabIndex: r = 0, native: i = !0, composite: a } = e, s = o.useRef(null), c = ru(!0), l = a ?? c !== void 0, { props: u } = iu({
		focusableWhenDisabled: n,
		disabled: t,
		composite: l,
		tabIndex: r,
		isNativeButton: i
	});
	process.env.NODE_ENV !== "production" && o.useEffect(() => {
		if (!s.current) return;
		let e = cu(s.current);
		i ? e || tu(`A component that acts as a button expected a native <button> because the \`nativeButton\` prop is true. Rendering a non-<button> removes native button semantics, which can impact forms and accessibility. Use a real <button> in the \`render\` prop, or set \`nativeButton\` to \`false\`.${ml.captureOwnerStack?.() || ""}`) : e && tu(`A component that acts as a button expected a non-<button> because the \`nativeButton\` prop is false. Rendering a <button> keeps native behavior while Base UI applies non-native attributes and handlers, which can add unintended extra attributes (such as \`role\` or \`aria-disabled\`). Use a non-<button> in the \`render\` prop, or set \`nativeButton\` to \`true\`.${ml.captureOwnerStack?.() || ""}`);
	}, [i]);
	let d = o.useCallback(() => {
		let e = s.current;
		cu(e) && l && t && u.disabled === void 0 && e.disabled && (e.disabled = !1);
	}, [
		t,
		u.disabled,
		l
	]);
	return Y(d, [d]), {
		getButtonProps: o.useCallback((e = {}) => {
			let { onClick: n, onMouseDown: r, onKeyUp: a, onKeyDown: o, onPointerDown: s, ...c } = e;
			return k({
				onClick(e) {
					t ? e.preventDefault() : n?.(e);
				},
				onMouseDown(e) {
					t || r?.(e);
				},
				onKeyDown(e) {
					if (t || (te(e), o?.(e), e.baseUIHandlerPrevented)) return;
					let n = e.target === e.currentTarget, r = e.currentTarget, a = cu(r), s = !i && pc(r) && r.tagName === "A" && !!r.href, c = n && (i ? a : !s), u = e.key === "Enter", d = e.key === " ", f = r.getAttribute("role"), p = f?.startsWith("menuitem") || f === "option" || f === "gridcell";
					if (n && l && d) {
						if (e.defaultPrevented && p) return;
						e.preventDefault(), (!i || a) && (e.preventBaseUIHandler(), ou(r, e));
					} else !c || i || !d && !u ? n && s && d && e.preventDefault() : e.defaultPrevented || (e.preventDefault(), u && (e.preventBaseUIHandler(), ou(r, e)));
				},
				onKeyUp(e) {
					t || (te(e), a?.(e), e.target === e.currentTarget && i && l && cu(e.currentTarget) && e.key === " " ? e.preventDefault() : e.baseUIHandlerPrevented || e.target !== e.currentTarget || i || l || e.defaultPrevented || e.key !== " " || (e.preventBaseUIHandler(), ou(e.currentTarget, e)));
				},
				onPointerDown(e) {
					t ? e.preventDefault() : s?.(e);
				}
			}, i ? { type: "button" } : { role: "button" }, u, c);
		}, [
			t,
			u,
			l,
			i
		]),
		buttonRef: J((e) => {
			s.current = e, d();
		})
	};
}
function cu(e) {
	return pc(e) && e.tagName === "BUTTON";
}
// ../../node_modules/@base-ui/react/button/Button.mjs
var lu = /*#__PURE__*/ o.forwardRef(function(e, t) {
	let { render: n, className: r, disabled: i = !1, focusableWhenDisabled: a = !1, nativeButton: o = !0, style: s, ...c } = e, { getButtonProps: l, buttonRef: u } = su({
		disabled: i,
		focusableWhenDisabled: a,
		native: o
	});
	return _e("button", e, {
		state: { disabled: i },
		ref: [t, u],
		props: [c, l]
	});
});
process.env.NODE_ENV !== "production" && (lu.displayName = "Button");
// ../ui-foundation/src/lib/adopted/NativeButton.tsx
var uu = d(function(e, t) {
	return /* @__PURE__ */ w(lu, {
		...e,
		nativeButton: !0,
		render: /* @__PURE__ */ w("button", {
			"data-pc-ui": "",
			ref: t
		})
	});
}), du = l(null);
function fu({ container: e, children: t }) {
	return /* @__PURE__ */ w(du.Provider, {
		value: e,
		children: t
	});
}
var pu = () => m(du), mu = typeof window > "u" ? g : v, hu = l(!0);
function gu() {
	return m(hu);
}
function _u({ visible: e, children: t, inherit: n = !0 }) {
	let r = gu();
	return /* @__PURE__ */ w(hu.Provider, {
		value: (!n || r) && e,
		children: t
	});
}
function ed(e, t) {
	let n = gu(), [r, i] = x(!1);
	return !n && e && !r && i(!0), !e && r && i(!1), mu(() => {
		r && e && t?.();
	}, [
		r,
		e,
		t
	]), e && n && !r;
}
// ../../node_modules/@base-ui/utils/fastHooks.mjs
var td = [], nd = void 0;
function rd(e) {
	let t = (t, n) => {
		let r = V(ad).current, i;
		try {
			nd = r;
			for (let e of td) e.before(r);
			i = e(t, n);
			for (let e of td) e.after(r);
			r.didInitialize = !0;
		} finally {
			nd = void 0;
		}
		return i;
	};
	return t.displayName = e.displayName || e.name, t;
}
function id(e) {
	return /*#__PURE__*/ o.forwardRef(rd(e));
}
function ad() {
	return { didInitialize: !1 };
}
// ../../node_modules/@base-ui/react/tooltip/root/TooltipRootContext.mjs
var od = /*#__PURE__*/ o.createContext(void 0);
process.env.NODE_ENV !== "production" && (od.displayName = "TooltipRootContext");
function sd(e) {
	let t = o.useContext(od);
	if (t === void 0 && !e) throw Error(process.env.NODE_ENV === "production" ? ne(72) : "Base UI: TooltipRootContext is missing. Tooltip parts must be placed within <Tooltip.Root>.");
	return t;
}
// ../../node_modules/@base-ui/utils/useOnMount.mjs
function cd(e) {
	o.useEffect(e, me);
}
// ../../node_modules/@base-ui/utils/useTimeout.mjs
var ld = 0, ud = class e {
	static create() {
		return new e();
	}
	currentId = ld;
	start(e, t) {
		this.clear(), this.currentId = setTimeout(() => {
			this.currentId = ld, t();
		}, e);
	}
	isStarted() {
		return this.currentId !== ld;
	}
	clear = () => {
		this.currentId !== ld && (clearTimeout(this.currentId), this.currentId = ld);
	};
	disposeEffect = () => this.clear;
};
function dd() {
	let e = V(ud.create).current;
	return cd(e.disposeEffect), e;
}
var { userAgent: fd, platform: pd, maxTouchPoints: md } = function() {
	if (typeof navigator > "u") return {
		userAgent: "",
		platform: "",
		maxTouchPoints: 0
	};
	if (process.env.NODE_ENV !== "production") {
		let e = navigator.userAgentData;
		if (e && Array.isArray(e.brands)) return {
			userAgent: e.brands.map(({ brand: e, version: t }) => `${e}/${t}`).join(" "),
			platform: e.platform ?? navigator.platform ?? "",
			maxTouchPoints: navigator.maxTouchPoints ?? 0
		};
	}
	return {
		userAgent: navigator.userAgent,
		platform: navigator.platform ?? "",
		maxTouchPoints: navigator.maxTouchPoints ?? 0
	};
}(), hd = fd.toLowerCase(), gd = pd.toLowerCase(), _d = /^i(os$|p)/.test(gd) || gd === "macintel" && md > 1, ef = "android", tf = gd === ef || hd.includes(ef), nf = !_d && gd.startsWith("mac");
gd.startsWith("win"), !tf && /^(linux|chrome os)/.test(gd);
var rf = nf || _d, af = typeof CSS < "u" && !!CSS.supports?.("-webkit-backdrop-filter:none"), of = !af && hd.includes("firefox");
!af && hd.includes("chrom");
// ../../node_modules/@base-ui/utils/platform/screen-reader.mjs
var sf = rf, cf = /jsdom|happydom/.test(hd);
// ../../node_modules/@base-ui/react/floating-ui-react/utils/event.mjs
function lf(e) {
	e.preventDefault(), e.stopPropagation();
}
function uf(e) {
	return e.pointerType === "" && e.isTrusted ? !0 : tf && e.pointerType ? e.type === "click" && e.buttons === 1 : e.detail === 0 && !e.pointerType;
}
function df(e) {
	return cf ? !1 : !tf && e.width === 0 && e.height === 0 || tf && e.width === 1 && e.height === 1 && e.pressure === 0 && e.detail === 0 && e.pointerType === "mouse" || e.width < 1 && e.height < 1 && e.pressure === 0 && e.detail === 0 && e.pointerType === "touch";
}
function ff(e, t) {
	let n = ["mouse", "pen"];
	return t || n.push("", void 0), n.includes(e);
}
function pf(e) {
	let t = e.type;
	return t === "click" || t === "mousedown" || t === "keydown" || t === "keyup";
}
// ../../node_modules/@base-ui/utils/shadowDom.mjs
function mf(e) {
	let t = e.activeElement;
	for (; t?.shadowRoot?.activeElement != null;) t = t.shadowRoot.activeElement;
	return t;
}
function X(e, t) {
	if (!e || !t) return !1;
	let n = t.getRootNode?.();
	if (e.contains(t)) return !0;
	if (n && mc(n)) {
		let n = t;
		for (; n;) {
			if (e === n) return !0;
			n = n.parentNode || n.host;
		}
	}
	return !1;
}
function hf(e) {
	return "composedPath" in e ? e.composedPath()[0] ?? e.target : e.target;
}
var gf = "input:not([type='hidden']):not([disabled]),[contenteditable]:not([contenteditable='false']),textarea:not([disabled])", _f = "ArrowLeft", ep = "ArrowRight", tp = "ArrowUp", np = "ArrowDown", rp = "data-starting-style", ip = "data-ending-style", ap = { [rp]: "" }, op = { [ip]: "" }, sp = { transitionStatus(e) {
	return e === "starting" ? ap : e === "ending" ? op : null;
} }, cp = "data-open", lp = "data-closed", up = rp, dp = ip, fp = "data-popup-open", pp = "data-pressed", mp = { [fp]: "" }, hp = {
	[fp]: "",
	[pp]: ""
}, gp = { [cp]: "" }, _p = { [lp]: "" }, em = { "data-anchor-hidden": "" }, tm = { open(e) {
	return e ? mp : null;
} }, nm = { open(e) {
	return e ? hp : null;
} }, rm = {
	open(e) {
		return e ? gp : _p;
	},
	anchorHidden(e) {
		return e ? em : null;
	}
}, im = {
	...rm,
	...sp
}, am = "data-trigger-disabled";
// ../../node_modules/@base-ui/react/floating-ui-react/utils/element.mjs
function om(e, t) {
	if (!q(e)) return !1;
	let n = e;
	if (t.hasElement(n)) return !n.hasAttribute(am);
	for (let [, e] of t.entries()) if (X(e, n)) return !e.hasAttribute(am);
	return !1;
}
function sm(e, t) {
	if (t == null) return !1;
	if ("composedPath" in e) return e.composedPath().includes(t);
	let n = e;
	return n.target != null && t.contains(n.target);
}
function cm(e) {
	return pc(e) && e.matches("input:not([type='hidden']):not([disabled]),[contenteditable]:not([contenteditable='false']),textarea:not([disabled])");
}
function lm(e) {
	return e?.closest(`button,a[href],[role="button"],select,[tabindex]:not([tabindex="-1"]),${gf}`) != null;
}
function um(e) {
	return e ? e.getAttribute("role") === "combobox" && cm(e) : !1;
}
function dm(e) {
	if (!e || cf) return !0;
	try {
		return e.matches(":focus-visible");
	} catch {
		return !0;
	}
}
function fm(e) {
	return e ? e.hasAttribute("data-base-ui-focusable") ? e : e.querySelector("[data-base-ui-focusable]") || e : null;
}
function pm(e, t, n) {
	let r = function(e, t) {
		return t != null && !ff(t) ? 0 : typeof e == "function" ? e() : e;
	}(e, n);
	return typeof r == "number" ? r : r?.[t];
}
function mm(e) {
	return typeof e == "function" ? e() : e;
}
function hm(e, t) {
	return t || e === "click" || e === "mousedown";
}
// ../../node_modules/@base-ui/react/internals/reason-parts.mjs
var gm = "none", _m = "trigger-press", eh = "trigger-hover", th = "trigger-focus", nh = "outside-press", rh = "item-press", ih = "close-press", ah = "chip-remove-press", oh = "input-change", sh = "input-clear", ch = "input-press", lh = "focus-out", uh = "escape-key", dh = "close-watcher", fh = "list-navigation", ph = "keyboard", mh = "pointer", hh = "cancel-open", gh = "sibling-open", _h = "disabled", eg = "missing", tg = "initial", ng = "imperative-action", rg = "swipe", ig = "window-resize";
// ../../node_modules/@base-ui/react/internals/createBaseUIEventDetails.mjs
function Z(e, t, n, r) {
	let i = !1, a = !1, o = r ?? H;
	return {
		reason: e,
		event: t ?? new Event("base-ui"),
		cancel() {
			i = !0;
		},
		allowPropagation() {
			a = !0;
		},
		get isCanceled() {
			return i;
		},
		get isPropagationAllowed() {
			return a;
		},
		trigger: n,
		...o
	};
}
function ag(e, t, n) {
	let r = n ?? H;
	return {
		reason: e,
		event: t ?? new Event("base-ui"),
		...r
	};
}
// ../../node_modules/@base-ui/react/floating-ui-react/components/FloatingDelayGroup.mjs
var og = /*#__PURE__*/ o.createContext({
	hasProvider: !1,
	timeoutMs: 0,
	delayRef: { current: 0 },
	initialDelayRef: { current: 0 },
	timeout: new ud(),
	currentIdRef: { current: null },
	currentContextRef: { current: null }
});
process.env.NODE_ENV !== "production" && (og.displayName = "FloatingDelayGroupContext");
function sg(e, t = { open: !1 }) {
	let { open: n } = t, r = "rootStore" in e ? e.rootStore : e, i = r.useState("floatingId"), { currentIdRef: a, delayRef: s, timeoutMs: c, initialDelayRef: l, currentContextRef: u, hasProvider: d, timeout: f } = o.useContext(og), [p, m] = o.useState(!1), h = o.useRef(n);
	return Y(() => {
		h.current = n;
	}, [n]), Y(() => {
		function e() {
			u.current?.setIsInstantPhase(!1), a.current = null, u.current = null, s.current = l.current, f.clear();
		}
		if (a.current && !n && a.current === i) {
			if (m(!1), c) {
				let t = i;
				return f.start(c, () => {
					r.select("open") || a.current && a.current !== t || e();
				}), () => {
					(h.current || a.current !== t) && f.clear();
				};
			}
			e();
		}
	}, [
		n,
		i,
		a,
		s,
		c,
		l,
		u,
		f,
		r
	]), Y(() => {
		if (!n) return;
		let e = u.current, t = a.current;
		f.clear(), u.current = {
			onOpenChange: r.setOpen,
			setIsInstantPhase: m
		}, a.current = i, s.current = {
			open: 0,
			close: pm(l.current, "close")
		}, t !== null && t !== i ? (m(!0), e?.setIsInstantPhase(!0), e?.onOpenChange(!1, Z(gm))) : (m(!1), e?.setIsInstantPhase(!1));
	}, [
		n,
		i,
		r,
		a,
		s,
		l,
		u,
		f
	]), Y(() => () => {
		if (a.current === i) {
			if (u.current = null, !h.current) return;
			a.current = null, function(e, t) {
				e.current = t.current;
			}(s, l), f.clear();
		}
	}, [
		u,
		a,
		s,
		i,
		l,
		f
	]), o.useMemo(() => ({
		activeIdRef: a,
		hasProvider: d,
		delayRef: s,
		isInstantPhase: p
	}), [
		a,
		d,
		s,
		p
	]);
}
// ../../node_modules/@base-ui/utils/addEventListener.mjs
function Q(e, t, n, r) {
	return e.addEventListener(t, n, r), () => {
		e.removeEventListener(t, n, r);
	};
}
// ../../node_modules/@base-ui/utils/mergeCleanups.mjs
function cg(...e) {
	return () => {
		for (let t = 0; t < e.length; t += 1) {
			let n = e[t];
			n && n();
		}
	};
}
// ../../node_modules/@base-ui/utils/useValueAsRef.mjs
function lg(e) {
	let t = V(ug, e).current;
	return t.next = e, Y(t.effect), t;
}
function ug(e) {
	let t = {
		current: e,
		next: e,
		effect: () => {
			t.current = t.next;
		}
	};
	return t;
}
// ../../node_modules/@base-ui/utils/useAnimationFrame.mjs
var dg = null, fg = globalThis.requestAnimationFrame, pg = new class {
	callbacks = [];
	callbacksCount = 0;
	nextId = 1;
	startId = 1;
	isScheduled = !1;
	tick = (e) => {
		this.isScheduled = !1;
		let t = this.callbacks, n = this.callbacksCount;
		if (this.callbacks = [], this.callbacksCount = 0, this.startId = this.nextId, n > 0) for (let n = 0; n < t.length; n += 1) t[n]?.(e);
	};
	request(e) {
		let t = this.nextId;
		this.nextId += 1, this.callbacks.push(e), this.callbacksCount += 1;
		let n = process.env.NODE_ENV !== "production" && fg !== requestAnimationFrame && (fg = requestAnimationFrame, !0);
		return (!this.isScheduled || n) && (requestAnimationFrame(this.tick), this.isScheduled = !0), t;
	}
	cancel(e) {
		let t = e - this.startId;
		t < 0 || t >= this.callbacks.length || this.callbacks[t] !== null && (this.callbacks[t] = null, --this.callbacksCount);
	}
}(), mg = class e {
	static create() {
		return new e();
	}
	static request(e) {
		return pg.request(e);
	}
	static cancel(e) {
		return pg.cancel(e);
	}
	currentId = dg;
	request(e) {
		this.cancel(), this.currentId = pg.request(() => {
			this.currentId = dg, e();
		});
	}
	cancel = () => {
		this.currentId !== dg && (pg.cancel(this.currentId), this.currentId = dg);
	};
	disposeEffect = () => this.cancel;
};
function hg() {
	let e = V(mg.create).current;
	return cd(e.disposeEffect), e;
}
// ../../node_modules/@base-ui/utils/visuallyHidden.mjs
var gg = {
	clipPath: "inset(50%)",
	overflow: "hidden",
	whiteSpace: "nowrap",
	border: 0,
	padding: 0,
	width: 1,
	height: 1,
	margin: -1
}, _g = {
	...gg,
	position: "fixed",
	top: 0,
	left: 0
}, e_ = {
	...gg,
	position: "absolute"
}, t_ = /*#__PURE__*/ o.forwardRef(function(e, t) {
	let [n, r] = o.useState();
	Y(() => {
		sf && af && r("button");
	}, []);
	let i = {
		tabIndex: 0,
		role: n
	};
	return /*#__PURE__*/ w("span", {
		...e,
		ref: t,
		style: _g,
		"aria-hidden": !n || void 0,
		...i,
		"data-base-ui-focus-guard": ""
	});
});
process.env.NODE_ENV !== "production" && (t_.displayName = "FocusGuard");
// ../../node_modules/@floating-ui/utils/dist/floating-ui.utils.mjs
var n_ = Math.min, r_ = Math.max, i_ = Math.round, a_ = Math.floor, o_ = (e) => ({
	x: e,
	y: e
}), s_ = {
	left: "right",
	right: "left",
	bottom: "top",
	top: "bottom"
};
function c_(e, t, n) {
	return r_(e, n_(t, n));
}
function l_(e, t) {
	return typeof e == "function" ? e(t) : e;
}
function u_(e) {
	return e.split("-")[0];
}
function d_(e) {
	return e.split("-")[1];
}
function f_(e) {
	return e === "x" ? "y" : "x";
}
function p_(e) {
	return e === "y" ? "height" : "width";
}
function m_(e) {
	let t = e[0];
	return t === "t" || t === "b" ? "y" : "x";
}
function h_(e) {
	return f_(m_(e));
}
function g_(e) {
	return e.includes("start") ? e.replace("start", "end") : e.replace("end", "start");
}
var __ = ["left", "right"], e1 = ["right", "left"], t1 = ["top", "bottom"], n1 = ["bottom", "top"];
function r1(e, t, n) {
	switch (e) {
		case "top":
		case "bottom": return n ? t ? e1 : __ : t ? __ : e1;
		case "left":
		case "right": return t ? t1 : n1;
		default: return [];
	}
}
function i1(e) {
	let t = u_(e);
	return s_[t] + e.slice(t.length);
}
function a1(e) {
	return typeof e == "number" ? {
		top: e,
		right: e,
		bottom: e,
		left: e
	} : {
		top: e.top ?? 0,
		right: e.right ?? 0,
		bottom: e.bottom ?? 0,
		left: e.left ?? 0
	};
}
function o1(e) {
	let { x: t, y: n, width: r, height: i } = e;
	return {
		width: r,
		height: i,
		top: n,
		left: t,
		right: t + r,
		bottom: n + i,
		x: t,
		y: n
	};
}
// ../../node_modules/@base-ui/react/floating-ui-react/utils/composite.mjs
function s1(e, t, n) {
	return Math.floor(e / t) !== n;
}
function c1(e, t) {
	return t < 0 || t >= e.length;
}
function l1(e, t) {
	return d1(e.current, { disabledIndices: t });
}
function u1(e, t) {
	return d1(e.current, {
		decrement: !0,
		startingIndex: e.current.length,
		disabledIndices: t
	});
}
function d1(e, { startingIndex: t = -1, decrement: n = !1, disabledIndices: r, amount: i = 1 } = {}) {
	let a = t;
	do
		a += n ? -i : i;
	while (a >= 0 && a <= e.length - 1 && p1(e, a, r));
	return a;
}
function f1(e, { event: t, orientation: n, loopFocus: r, onLoop: i, rtl: a, cols: o, disabledIndices: s, minIndex: c, maxIndex: l, prevIndex: u, stopEvent: d = !1 }) {
	let f = u, p;
	if (t.key === "ArrowUp" ? p = "up" : t.key === "ArrowDown" && (p = "down"), p) {
		let n = [], a = [], m = !1, h = 0;
		{
			let t = null, r = -1;
			e.forEach((e, i) => {
				if (e == null) return;
				h += 1;
				let o = e.closest("[role=\"row\"]");
				o && (m = !0), (o !== t || r === -1) && (t = o, r += 1, n[r] = []), n[r].push(i), a[i] = r;
			});
		}
		let g = !1, _ = 0;
		if (m) for (let e of n) {
			let t = e.length;
			t > _ && (_ = t), t !== o && (g = !0);
		}
		let v = g && h < e.length, y = _ || o, b = (o) => {
			if (!g || u === -1) return;
			let c = a[u];
			if (c == null) return;
			let l = n[c].indexOf(u), d = o === "up" ? -1 : 1;
			for (let o = c + d, f = 0; f < n.length; f += 1, o += d) {
				if (o < 0 || o >= n.length) {
					if (!r || v) return;
					if (o = o < 0 ? n.length - 1 : 0, i) {
						let e = Math.min(l, n[o].length - 1), r = i(t, u, n[o][e] ?? n[o][0]);
						o = a[r] ?? o;
					}
				}
				let c = n[o];
				for (let t = Math.min(l, c.length - 1); t >= 0; --t) {
					let n = c[t];
					if (!p1(e, n, s)) return n;
				}
			}
		}, x = (t) => {
			if (!v || u === -1) return;
			let n = u % y, i = t === "up" ? -y : y, a = l - l % y, o = a_(l / y) + 1;
			for (let t = u - n + i, c = 0; c < o; c += 1, t += i) {
				if (t < 0 || t > l) {
					if (!r) return;
					t = t < 0 ? a : 0;
				}
				let i = Math.min(t + y - 1, l);
				for (let r = Math.min(t + n, i); r >= t; --r) if (!p1(e, r, s)) return r;
			}
		};
		d && lf(t);
		let S = b(p) ?? x(p);
		if (S !== void 0) f = S;
		else if (u === -1) f = p === "up" ? l : c;
		else if (f = d1(e, {
			startingIndex: u,
			amount: y,
			decrement: p === "up",
			disabledIndices: s
		}), r) {
			if (p === "up" && (u - y < c || f < 0)) {
				let e = u % y, n = l % y, r = l - (n - e);
				f = n === e ? l : n > e ? r : r - y, i && (f = i(t, u, f));
			}
			p === "down" && u + y > l && (f = d1(e, {
				startingIndex: u % y - y,
				amount: y,
				disabledIndices: s
			}), i && (f = i(t, u, f)));
		}
		c1(e, f) && (f = u);
	}
	if (n === "both") {
		let n = a_(u / o);
		t.key === (a ? "ArrowLeft" : "ArrowRight") && (d && lf(t), u % o === o - 1 ? r && (f = d1(e, {
			startingIndex: u - u % o - 1,
			disabledIndices: s
		}), i && (f = i(t, u, f))) : (f = d1(e, {
			startingIndex: u,
			disabledIndices: s
		}), r && s1(f, o, n) && (f = d1(e, {
			startingIndex: u - u % o - 1,
			disabledIndices: s
		}), i && (f = i(t, u, f)))), s1(f, o, n) && (f = u)), t.key === (a ? "ArrowRight" : "ArrowLeft") && (d && lf(t), u % o === 0 ? r && (f = d1(e, {
			startingIndex: u + (o - u % o),
			decrement: !0,
			disabledIndices: s
		}), i && (f = i(t, u, f))) : (f = d1(e, {
			startingIndex: u,
			decrement: !0,
			disabledIndices: s
		}), r && s1(f, o, n) && (f = d1(e, {
			startingIndex: u + (o - u % o),
			decrement: !0,
			disabledIndices: s
		}), i && (f = i(t, u, f)))), s1(f, o, n) && (f = u));
		let c = a_(l / o) === n;
		c1(e, f) && (r && c ? (f = t.key === (a ? "ArrowRight" : "ArrowLeft") ? l : d1(e, {
			startingIndex: u - u % o - 1,
			disabledIndices: s
		}), i && (f = i(t, u, f))) : f = u);
	}
	return f;
}
function p1(e, t, n) {
	if (typeof n == "function" ? n(t) : n?.includes(t) ?? !1) return !0;
	let r = e[t];
	return r ? !m1(r) || r.matches(":disabled") ? !0 : !n && (r.hasAttribute("disabled") || r.getAttribute("aria-disabled") === "true") : !1;
}
function m1(e, t = e ? cl(e) : null) {
	return !e || !e.isConnected || !t || t.visibility === "hidden" || t.visibility === "collapse" ? !1 : typeof e.checkVisibility == "function" ? e.checkVisibility() : t.display !== "none" && t.display !== "contents";
}
// ../../node_modules/@base-ui/react/floating-ui-react/utils/tabbable.mjs
var h1 = "a[href],button,input,select,textarea,summary,details,iframe,object,embed,[tabindex],[contenteditable]:not([contenteditable=\"false\"]),audio[controls],video[controls]";
function g1(e) {
	let t = e.assignedSlot;
	if (t) return t;
	if (e.parentElement) return e.parentElement;
	let n = e.getRootNode();
	return mc(n) ? n.host : null;
}
function _1(e) {
	for (let t of Array.from(e.children)) if (lc(t) === "summary") return t;
	return null;
}
function e0(e, t) {
	let n = _1(t);
	return !!n && (e === n || X(n, e));
}
function t0(e) {
	let t = e ? lc(e) : "";
	return e != null && e.matches(h1) && (t !== "summary" || e.parentElement != null && lc(e.parentElement) === "details" && _1(e.parentElement) === e) && (t !== "details" || _1(e) == null) && (t !== "input" || e.type !== "hidden");
}
function n0(e) {
	if (!t0(e) || !e.isConnected || e.matches(":disabled")) return !1;
	for (let t = e; t; t = g1(t)) {
		let n = t !== e, r = lc(t) === "slot";
		if (t.hasAttribute("inert") || n && lc(t) === "details" && !t.open && !e0(e, t) || t.hasAttribute("hidden") || !r && !r0(t, n)) return !1;
	}
	return !0;
}
function r0(e, t) {
	let n = cl(e);
	return t ? n.display !== "none" : m1(e, n);
}
function i0(e) {
	let t = e.tabIndex;
	if (t < 0) {
		let t = lc(e);
		if (t === "details" || t === "audio" || t === "video" || pc(e) && e.isContentEditable) return 0;
	}
	return t;
}
function a0(e) {
	if (lc(e) !== "input") return null;
	let t = e;
	return t.type === "radio" && t.name !== "" ? t : null;
}
function o0(e, t) {
	let n = a0(e);
	if (!n) return !0;
	let r = t.find((e) => {
		let t = a0(e);
		return t?.name === n.name && t.form === n.form && t.checked;
	});
	return r ? r === n : t.find((e) => {
		let t = a0(e);
		return t?.name === n.name && t.form === n.form;
	}) === n;
}
function s0(e) {
	if (pc(e) && lc(e) === "slot") {
		let t = e.assignedElements({ flatten: !0 });
		if (t.length > 0) return t;
	}
	return pc(e) && e.shadowRoot ? Array.from(e.shadowRoot.children) : Array.from(e.children);
}
function c0(e, t) {
	s0(e).forEach((e) => {
		t0(e) && t.push(e), c0(e, t);
	});
}
function l0(e, t, n) {
	s0(e).forEach((e) => {
		pc(e) && e.matches(t) && n.push(e), l0(e, t, n);
	});
}
function u0(e) {
	return n0(e) && i0(e) >= 0;
}
function d0(e) {
	let t = [];
	return c0(e, t), t.filter(n0);
}
function f0(e) {
	let t = d0(e);
	return t.filter((e) => i0(e) >= 0 && o0(e, t));
}
function p0(e, t) {
	let n = f0(e), r = n.length;
	if (r === 0) return;
	let i = mf(au(e)), a = n.indexOf(i);
	return n[a === -1 ? t === 1 ? 0 : r - 1 : a + t];
}
function m0(e) {
	return p0(au(e).body, 1) || e;
}
function h0(e) {
	return p0(au(e).body, -1) || e;
}
function g0(e, t) {
	if (!e) return null;
	let n = f0(au(e).body), r = n.length;
	if (r === 0) return null;
	let i = n.indexOf(e);
	return i === -1 ? null : n[(i + t + r) % r];
}
function _0(e) {
	return g0(e, 1);
}
function ev(e) {
	return g0(e, -1);
}
function tv(e, t) {
	let n = t || e.currentTarget, r = e.relatedTarget;
	return !r || !X(n, r);
}
function nv(e) {
	let t = [];
	l0(e, "[data-tabindex]", t), t.forEach((e) => {
		let t = e.dataset.tabindex;
		delete e.dataset.tabindex, t ? e.setAttribute("tabindex", t) : e.removeAttribute("tabindex");
	});
}
// ../../node_modules/@base-ui/react/floating-ui-react/utils/nodes.mjs
function rv(e, t, n = !0) {
	return e.filter((e) => e.parentId === t).flatMap((t) => [...!n || t.context?.open ? [t] : [], ...rv(e, t.id, n)]);
}
function iv(e, t) {
	let n = [], r = e.find((e) => e.id === t)?.parentId;
	for (; r;) {
		let t = e.find((e) => e.id === r);
		r = t?.parentId, t && (n = n.concat(t));
	}
	return n;
}
// ../../node_modules/@base-ui/react/floating-ui-react/utils/createAttribute.mjs
function av(e) {
	return `data-base-ui-${e}`;
}
// ../../node_modules/@base-ui/utils/useId.mjs
var ov = 0;
function sv(e, t = "mui") {
	let [n, r] = o.useState(e), i = e || n;
	return o.useEffect(() => {
		n ?? (ov += 1, r(`${t}-${ov}`));
	}, [n, t]), i;
}
var cv = ml.useId;
function lv(e, t) {
	if (cv !== void 0) {
		let n = cv();
		return e ?? (t ? `${t}-${n}` : n);
	}
	return sv(e, t);
}
// ../../node_modules/@base-ui/react/internals/constants.mjs
var uv = { style: { transition: "none" } }, dv = "data-base-ui-click-trigger", fv = "[data-base-ui-swipe-ignore]", pv = "[data-swipe-ignore]", mv = { fallbackAxisSide: "none" }, hv = { fallbackAxisSide: "end" }, gv = {
	clipPath: "inset(50%)",
	position: "fixed",
	top: 0,
	left: 0
}, _v = /*#__PURE__*/ o.createContext(null);
process.env.NODE_ENV !== "production" && (_v.displayName = "PortalContext");
var ey = () => o.useContext(_v), ty = av("portal");
function ny(e = {}) {
	let { ref: t, container: n, componentProps: r = H, elementProps: i } = e, a = lv(), s = ey()?.portalNode, [c, l] = o.useState(null), [u, d] = o.useState(null), f = J((e) => {
		e !== null && d(e);
	}), p = o.useRef(null);
	Y(() => {
		if (n === null) {
			p.current && (p.current = null, d(null), l(null));
			return;
		}
		let e = (n && (fc(n) ? n : n.current)) ?? s ?? document.body;
		e == null ? p.current && (p.current = null, d(null), l(null)) : p.current !== e && (p.current = e, d(null), l(e));
	}, [n, s]);
	let m = _e("div", r, {
		ref: [t, f],
		props: [{
			id: a,
			[ty]: ""
		}, i]
	}), h = (e) => c && m ? E.createPortal(o.cloneElement(m, { children: e }), c) : null;
	return {
		node: u,
		nodeId: /*#__PURE__*/ o.isValidElement(m) ? m.props.id : void 0,
		subtree: h(null),
		renderSubtree: h
	};
}
var ry = /*#__PURE__*/ o.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, children: a, container: s, portalOwnerRole: c, ...l } = e, { node: u, nodeId: d, renderSubtree: f } = ny({
		container: s,
		ref: t,
		componentProps: e,
		elementProps: l
	}), p = o.useRef(null), m = o.useRef(null), h = o.useRef(null), g = o.useRef(null), [_, v] = o.useState(null), y = o.useRef(!1), b = _?.modal, x = _?.open, S = !!_ && !_.modal && _.open && !!u;
	o.useEffect(() => {
		if (!u || b) return;
		function e(e) {
			u && e.relatedTarget && tv(e) && (e.type === "focusin" ? y.current &&= (nv(u), !1) : (function(e) {
				f0(e).forEach((e) => {
					e.dataset.tabindex = e.getAttribute("tabindex") || "", e.setAttribute("tabindex", "-1");
				});
			}(u), y.current = !0));
		}
		return cg(Q(u, "focusin", e, !0), Q(u, "focusout", e, !0));
	}, [u, b]), Y(() => {
		u && x === !0 && y.current && (nv(u), y.current = !1);
	}, [x, u]);
	let C = o.useMemo(() => ({
		beforeOutsideRef: p,
		afterOutsideRef: m,
		beforeInsideRef: h,
		afterInsideRef: g,
		portalNode: u,
		setFocusManagerState: v
	}), [u]);
	return /*#__PURE__*/ T(o.Fragment, { children: [/*#__PURE__*/ T(_v.Provider, {
		value: C,
		children: [
			S && u && /*#__PURE__*/ w(t_, {
				"data-type": "outside",
				ref: p,
				onFocus: (e) => {
					tv(e, u) ? h.current?.focus() : h0(_ ? _.domReference : null)?.focus();
				}
			}),
			S && u && /*#__PURE__*/ w("span", {
				role: c,
				"aria-owns": d,
				style: gv
			}),
			f(u ? a : null),
			S && u && /*#__PURE__*/ w(t_, {
				"data-type": "outside",
				ref: m,
				onFocus: (e) => {
					tv(e, u) ? g.current?.focus() : (m0(_ ? _.domReference : null)?.focus(), _?.closeOnFocusOut && _?.onOpenChange(!1, Z("focus-out", e.nativeEvent)));
				}
			})
		]
	})] });
});
process.env.NODE_ENV !== "production" && (ry.displayName = "FloatingPortal");
// ../../node_modules/@base-ui/react/floating-ui-react/utils/createEventEmitter.mjs
function iy() {
	let e = /* @__PURE__ */ new Map();
	return {
		emit(t, n) {
			e.get(t)?.forEach((e) => e(n));
		},
		on(t, n) {
			e.has(t) || e.set(t, /* @__PURE__ */ new Set()), e.get(t).add(n);
		},
		off(t, n) {
			e.get(t)?.delete(n);
		}
	};
}
// ../../node_modules/@base-ui/react/floating-ui-react/components/FloatingTreeStore.mjs
var ay = class {
	nodesRef = { current: [] };
	events = iy();
	addNode(e) {
		this.nodesRef.current.push(e);
	}
	removeNode(e) {
		let t = this.nodesRef.current.findIndex((t) => t === e);
		t !== -1 && this.nodesRef.current.splice(t, 1);
	}
}, oy = /*#__PURE__*/ o.createContext(null);
process.env.NODE_ENV !== "production" && (oy.displayName = "FloatingNodeContext");
var sy = /*#__PURE__*/ o.createContext(null);
process.env.NODE_ENV !== "production" && (sy.displayName = "FloatingTreeContext");
var cy = () => o.useContext(oy)?.id || null, ly = (e) => {
	let t = o.useContext(sy);
	return e ?? t;
};
function uy(e) {
	let t = lv(), n = ly(e), r = cy();
	return Y(() => {
		if (!t) return;
		let e = {
			id: t,
			parentId: r
		};
		return n?.addNode(e), () => {
			n?.removeNode(e);
		};
	}, [
		n,
		t,
		r
	]), t;
}
function dy(e) {
	let { children: t, id: n } = e, r = cy();
	return /*#__PURE__*/ w(oy.Provider, {
		value: o.useMemo(() => ({
			id: n,
			parentId: r
		}), [n, r]),
		children: t
	});
}
function fy(e) {
	let { children: t, externalTree: n } = e, r = V(() => n ?? new ay()).current;
	return /*#__PURE__*/ w(sy.Provider, {
		value: r,
		children: t
	});
}
// ../../node_modules/@base-ui/react/utils/resolveRef.mjs
function py(e) {
	return e == null ? e : "current" in e ? e.current : e;
}
// ../../node_modules/@base-ui/react/floating-ui-react/hooks/useClientPoint.mjs
function my(e, t) {
	let n = null, r = null, i = !1;
	return {
		contextElement: e || void 0,
		getBoundingClientRect() {
			let a = e?.getBoundingClientRect() || {
				width: 0,
				height: 0,
				x: 0,
				y: 0
			}, o = t.axis === "x" || t.axis === "both", s = t.axis === "y" || t.axis === "both", c = ["mouseenter", "mousemove"].includes(t.dataRef.current.openEvent?.type || "") && t.pointerType !== "touch", l = a.width, u = a.height, d = a.x, f = a.y;
			return n == null && t.x && o && (n = a.x - t.x), r == null && t.y && s && (r = a.y - t.y), d -= n || 0, f -= r || 0, u = l = 0, !i || c ? (l = t.axis === "y" ? a.width : 0, u = t.axis === "x" ? a.height : 0, d = o && t.x != null ? t.x : d, f = s && t.y != null ? t.y : f) : i && !c && (u = t.axis === "x" ? a.height : u, l = t.axis === "y" ? a.width : l), i = !0, {
				width: l,
				height: u,
				x: d,
				y: f,
				top: f,
				right: d + l,
				bottom: f + u,
				left: d
			};
		}
	};
}
function hy(e) {
	return e != null && e.clientX != null;
}
function gy(e, t = {}) {
	let { enabled: n = !0, axis: r = "both" } = t, i = "rootStore" in e ? e.rootStore : e, a = i.useState("open"), s = i.useState("floatingElement"), c = i.useState("domReferenceElement"), l = i.context.dataRef, u = o.useRef(!1), d = o.useRef(null), [f, p] = o.useState(), [m, h] = o.useState([]), g = J((e) => {
		i.set("positionReference", e);
	}), _ = J((e, t, n) => {
		u.current || (!l.current.openEvent || hy(l.current.openEvent)) && i.set("positionReference", my(n ?? c, {
			x: e,
			y: t,
			axis: r,
			dataRef: l,
			pointerType: f
		}));
	}), v = J((e) => {
		a ? d.current || (_(e.clientX, e.clientY, e.currentTarget), h([])) : _(e.clientX, e.clientY, e.currentTarget);
	}), y = ff(f) ? s : a;
	o.useEffect(() => {
		if (!n) {
			g(c);
			return;
		}
		if (!y) return;
		function e() {
			d.current?.(), d.current = null;
		}
		let t = uc(s);
		return !l.current.openEvent || hy(l.current.openEvent) ? d.current = Q(t, "mousemove", function(t) {
			let n = hf(t);
			X(s, n) ? e() : _(t.clientX, t.clientY);
		}) : g(c), e;
	}, [
		y,
		n,
		s,
		l,
		c,
		i,
		_,
		g,
		m
	]), o.useEffect(() => () => {
		i.set("positionReference", null);
	}, [i]), o.useEffect(() => {
		n && !s && (u.current = !1);
	}, [n, s]), o.useEffect(() => {
		!n && a && (u.current = !0);
	}, [n, a]);
	let b = o.useMemo(() => {
		function e(e) {
			p(e.pointerType);
		}
		return {
			onPointerDown: e,
			onPointerEnter: e,
			onMouseMove: v,
			onMouseEnter: v
		};
	}, [v]);
	return o.useMemo(() => n ? {
		reference: b,
		trigger: b
	} : {}, [n, b]);
}
// ../../node_modules/@base-ui/react/floating-ui-react/hooks/useDismiss.mjs
function _y() {
	return !1;
}
function e2(e, t = {}) {
	var n;
	let { enabled: r = !0, escapeKey: i = !0, outsidePress: a = !0, outsidePressEvent: s = "sloppy", referencePress: c = _y, bubbles: l, externalTree: u } = t, d = "rootStore" in e ? e.rootStore : e, f = d.useState("open"), p = d.useState("floatingElement"), { dataRef: m, events: h } = d.context, g = ly(u), _ = J(typeof a == "function" ? a : () => !1), v = typeof a == "function" ? _ : a, y = v !== !1, b = J(() => s), { escapeKey: x, outsidePress: S } = (n = l, {
		escapeKey: typeof n == "boolean" ? n : n?.escapeKey ?? !1,
		outsidePress: typeof n == "boolean" ? n : n?.outsidePress ?? !0
	}), C = o.useRef(!1), w = o.useRef(!1), T = o.useRef(!1), E = o.useRef(!1), D = o.useRef(!1), O = o.useRef(""), k = o.useRef(null), A = dd(), j = dd(), M = J(() => {
		j.clear(), m.current.insideReactTree = !1;
	}), N = J((e) => {
		let t = m.current.floatingContext?.nodeId;
		return (g ? rv(g.nodesRef.current, t) : []).some((t) => t.context?.open && !t.context.dataRef.current[e]);
	}), P = J((e) => sm(e, d.select("floatingElement")) || sm(e, d.select("domReferenceElement"))), F = J((e) => {
		c() && d.setOpen(!1, Z(_m, e.nativeEvent));
	}), I = J((e) => {
		if (!f || !r || !i || e.key !== "Escape" || D.current || !x && N("__escapeKeyBubbles")) return;
		let t = Z(uh, function(e) {
			return "nativeEvent" in e;
		}(e) ? e.nativeEvent : e);
		d.setOpen(!1, t), t.isCanceled || e.preventDefault(), !x && !t.isPropagationAllowed && e.stopPropagation();
	}), L = J(() => {
		m.current.insideReactTree = !0, j.start(0, M);
	}), ee = J((e) => {
		if (!f || !r || e.button !== 0) return;
		let t = hf(e.nativeEvent);
		X(d.select("floatingElement"), t) && (C.current || (C.current = !0, w.current = !1));
	}), R = J((e) => {
		f && r && (e.defaultPrevented || e.nativeEvent.defaultPrevented) && C.current && (w.current = !0);
	});
	o.useEffect(() => {
		function e(e) {
			e.open || (E.current = !1);
		}
		return h.on("openchange", e), () => {
			h.off("openchange", e);
		};
	}, [h]), o.useEffect(() => {
		if (!f || !r) return f || (E.current = !1), M;
		m.current.__escapeKeyBubbles = x, m.current.__outsidePressBubbles = S;
		let e = new ud(), t = new ud(), n = au(p);
		function a() {
			T.current = !0, t.start(0, () => {
				T.current = !1;
			});
		}
		function o() {
			C.current = !1, w.current = !1;
		}
		function s() {
			let e = O.current, t = e === "pen" || !e ? "mouse" : e, n = b(), r = typeof n == "function" ? n() : n;
			return typeof r == "string" ? r : r[t];
		}
		function c(e) {
			let t = m.current.floatingContext?.nodeId, n = g && rv(g.nodesRef.current, t).some((t) => sm(e, t.context?.elements.floating));
			return P(e) || n;
		}
		function l(e) {
			if (function(e) {
				let t = s();
				return t === "intentional" && e.type !== "click" || t === "sloppy" && e.type === "click";
			}(e)) {
				e.type !== "click" && !P(e) && (t.clear(), T.current = !1), M();
				return;
			}
			if (m.current.insideReactTree) {
				M();
				return;
			}
			let n = hf(e), r = `[${av("inert")}]`, i = q(n) ? n.getRootNode() : null, a = Array.from((mc(i) ? i : au(d.select("floatingElement"))).querySelectorAll(r)), o = d.context.triggerElements;
			if (n && (o.hasElement(n) || o.hasMatchingElement((e) => X(e, n)))) return;
			let l = q(n) ? n : null;
			for (; l && !sl(l);) {
				let e = ul(l);
				if (sl(e) || !q(e)) break;
				l = e;
			}
			if (!(a.length && q(n) && !n.matches("html,body") && !X(n, d.select("floatingElement")) && a.every((e) => !X(l, e)))) {
				if (pc(n) && !("touches" in e)) {
					let t = sl(n), r = cl(n), i = /auto|scroll/, a = t || i.test(r.overflowX), o = t || i.test(r.overflowY), s = a && n.clientWidth > 0 && n.scrollWidth > n.clientWidth, c = o && n.clientHeight > 0 && n.scrollHeight > n.clientHeight, l = r.direction === "rtl", u = c && (l ? e.offsetX <= n.offsetWidth - n.clientWidth : e.offsetX > n.clientWidth), d = s && e.offsetY > n.clientHeight;
					if (u || d) return;
				}
				if (!c(e)) {
					if (s() === "intentional") {
						if (e.detail !== 0 && !uf(e) && !E.current) return;
						if (T.current) {
							t.clear(), T.current = !1;
							return;
						}
					}
					typeof v == "function" && !v(e) || N("__outsidePressBubbles") || (d.setOpen(!1, Z(nh, e)), M());
				}
			}
		}
		function u(e) {
			if (s() !== "sloppy" || !d.select("open") || !r || P(e)) return;
			let t = e.touches[0];
			t && (k.current = {
				startTime: Date.now(),
				startX: t.clientX,
				startY: t.clientY,
				dismissOnTouchEnd: !1,
				dismissOnMouseDown: !0
			}, A.start(1e3, () => {
				k.current && (k.current.dismissOnTouchEnd = !1, k.current.dismissOnMouseDown = !1);
			}));
		}
		function h(e, t) {
			let n = hf(e);
			if (!n) return;
			let r = Q(n, e.type, () => {
				t(e), r();
			});
		}
		function _(e) {
			A.clear(), e.type === "pointerdown" && (e.button === 0 && (E.current = !0), O.current = e.pointerType), (e.type !== "mousedown" || !k.current || k.current.dismissOnMouseDown) && h(e, (e) => {
				e.type === "pointerdown" ? function(e) {
					s() === "sloppy" && e.pointerType !== "touch" && d.select("open") && r && !P(e) && l(e);
				}(e) : l(e);
			});
		}
		function j(e) {
			if (e.type === "pointercancel" && (E.current = !1), !C.current) return;
			let n = w.current;
			o(), s() === "intentional" && (e.type === "pointercancel" ? n && a() : c(e) || (n ? a() : (typeof v != "function" || v(e)) && (t.clear(), T.current = !0, M())));
		}
		function F(e) {
			if (s() !== "sloppy" || !k.current || P(e)) return;
			let t = e.touches[0];
			if (!t) return;
			let n = Math.abs(t.clientX - k.current.startX), r = Math.abs(t.clientY - k.current.startY), i = Math.sqrt(n * n + r * r);
			i > 5 && (k.current.dismissOnTouchEnd = !0), i > 10 && (l(e), A.clear(), k.current = null);
		}
		function L(e) {
			s() === "sloppy" && k.current && !P(e) && (k.current.dismissOnTouchEnd && l(e), A.clear(), k.current = null);
		}
		let ee = cg(i && cg(Q(n, "keydown", I), Q(n, "compositionstart", function() {
			e.clear(), D.current = !0;
		}), Q(n, "compositionend", function() {
			e.start(af ? 5 : 0, () => {
				D.current = !1;
			});
		})), y && cg(Q(n, "click", _, !0), Q(n, "pointerdown", _, !0), Q(n, "pointerup", j, !0), Q(n, "pointercancel", j, !0), Q(n, "mousedown", _, !0), Q(n, "mouseup", j, !0), Q(n, "touchstart", function(e) {
			O.current = "touch", h(e, u);
		}, {
			capture: !0,
			passive: !0
		}), Q(n, "touchmove", function(e) {
			h(e, F);
		}, {
			capture: !0,
			passive: !0
		}), Q(n, "touchend", function(e) {
			h(e, L);
		}, {
			capture: !0,
			passive: !0
		})));
		return () => {
			ee(), e.clear(), t.clear(), o(), T.current = !1, M();
		};
	}, [
		m,
		p,
		i,
		y,
		v,
		f,
		r,
		x,
		S,
		I,
		M,
		b,
		N,
		P,
		g,
		d,
		A
	]);
	let te = o.useMemo(() => ({
		onKeyDown: I,
		onPointerDown: F,
		onClick: F
	}), [I, F]), z = o.useMemo(() => ({
		onKeyDown: I,
		onPointerDown: R,
		onMouseDown: R,
		onClickCapture: L,
		onMouseDownCapture(e) {
			L(), ee(e);
		},
		onPointerDownCapture(e) {
			L(), ee(e);
		},
		onMouseUpCapture: L,
		onTouchEndCapture: L,
		onTouchMoveCapture: L
	}), [
		I,
		L,
		ee,
		R
	]);
	return o.useMemo(() => r ? {
		reference: te,
		floating: z,
		trigger: te
	} : {}, [
		r,
		te,
		z
	]);
}
// ../../node_modules/@floating-ui/core/dist/floating-ui.core.mjs
function t2(e, t, n) {
	let { reference: r, floating: i } = e, a = m_(t), o = h_(t), s = p_(o), c = u_(t), l = a === "y", u = r.x + r.width / 2 - i.width / 2, d = r.y + r.height / 2 - i.height / 2, f = r[s] / 2 - i[s] / 2, p;
	switch (c) {
		case "top":
			p = {
				x: u,
				y: r.y - i.height
			};
			break;
		case "bottom":
			p = {
				x: u,
				y: r.y + r.height
			};
			break;
		case "right":
			p = {
				x: r.x + r.width,
				y: d
			};
			break;
		case "left":
			p = {
				x: r.x - i.width,
				y: d
			};
			break;
		default: p = {
			x: r.x,
			y: r.y
		};
	}
	let m = d_(t);
	return m && (p[o] += f * (m === "end" ? 1 : -1) * (n && l ? -1 : 1)), p;
}
async function n2(e, t) {
	t === void 0 && (t = {});
	let { x: n, y: r, platform: i, rects: a, elements: o, strategy: s } = e, { boundary: c = "clippingAncestors", rootBoundary: l = "viewport", elementContext: u = "floating", altBoundary: d = !1, padding: f = 0 } = l_(t, e), p = a1(f), m = o[d ? u === "floating" ? "reference" : "floating" : u], h = o1(await i.getClippingRect({
		element: await (i.isElement == null ? void 0 : i.isElement(m)) ?? !0 ? m : m.contextElement || await (i.getDocumentElement == null ? void 0 : i.getDocumentElement(o.floating)),
		boundary: c,
		rootBoundary: l,
		strategy: s
	})), g = u === "floating" ? {
		x: n,
		y: r,
		width: a.floating.width,
		height: a.floating.height
	} : a.reference, _ = await (i.getOffsetParent == null ? void 0 : i.getOffsetParent(o.floating)), v = await (i.isElement == null ? void 0 : i.isElement(_)) && await (i.getScale == null ? void 0 : i.getScale(_)) || {
		x: 1,
		y: 1
	}, y = o1(i.convertOffsetParentRelativeRectToViewportRelativeRect ? await i.convertOffsetParentRelativeRectToViewportRelativeRect({
		elements: o,
		rect: g,
		offsetParent: _,
		strategy: s
	}) : g);
	return {
		top: (h.top - y.top + p.top) / v.y,
		bottom: (y.bottom - h.bottom + p.bottom) / v.y,
		left: (h.left - y.left + p.left) / v.x,
		right: (y.right - h.right + p.right) / v.x
	};
}
var r2 = 50, i2 = async (e, t, n) => {
	let { placement: r = "bottom", strategy: i = "absolute", middleware: a = [], platform: o } = n, s = o.detectOverflow ? o : {
		...o,
		detectOverflow: n2
	}, c = await (o.isRTL == null ? void 0 : o.isRTL(t)), l = await o.getElementRects({
		reference: e,
		floating: t,
		strategy: i
	}), { x: u, y: d } = t2(l, r, c), f = r, p = 0, m = {};
	for (let n = 0; n < a.length; n++) {
		let h = a[n];
		if (!h) continue;
		let { name: g, fn: _ } = h, { x: v, y, data: b, reset: x } = await _({
			x: u,
			y: d,
			initialPlacement: r,
			placement: f,
			strategy: i,
			middlewareData: m,
			rects: l,
			platform: s,
			elements: {
				reference: e,
				floating: t
			}
		});
		u = v ?? u, d = y ?? d, m[g] = {
			...m[g],
			...b
		}, x && p < r2 && (p++, typeof x == "object" && (x.placement && (f = x.placement), x.rects && (l = x.rects === !0 ? await o.getElementRects({
			reference: e,
			floating: t,
			strategy: i
		}) : x.rects), {x: u, y: d} = t2(l, f, c)), n = -1);
	}
	return {
		x: u,
		y: d,
		placement: f,
		strategy: i,
		middlewareData: m
	};
}, a2 = function(e) {
	return e === void 0 && (e = {}), {
		name: "flip",
		options: e,
		async fn(t) {
			var n, r, i;
			let { placement: a, middlewareData: o, rects: s, initialPlacement: c, platform: l, elements: u } = t, { mainAxis: d = !0, crossAxis: f = !0, fallbackPlacements: p, fallbackStrategy: m = "bestFit", fallbackAxisSideDirection: h = "none", flipAlignment: g = !0, ..._ } = l_(e, t);
			if ((i = o.arrow) != null && i.alignmentOffset) return {};
			let v = u_(a), y = m_(c), b = u_(c) === c, x = await (l.isRTL == null ? void 0 : l.isRTL(u.floating)), S = p || (b || !g ? [i1(c)] : (n = c, r = i1(n), [
				g_(n),
				r,
				g_(r)
			])), C = h !== "none";
			!p && C && S.push(...function(e, t, n, r) {
				let i = d_(e), a = r1(u_(e), n === "start", r);
				return i && (a = a.map((e) => e + "-" + i), t && (a = a.concat(a.map(g_)))), a;
			}(c, g, h, x));
			let w = [c, ...S], T = await l.detectOverflow(t, _), E = [], D = o.flip?.overflows || [];
			if (d && E.push(T[v]), f) {
				let e = function(e, t, n) {
					n === void 0 && (n = !1);
					let r = d_(e), i = h_(e), a = p_(i), o = i === "x" ? r === (n ? "end" : "start") ? "right" : "left" : r === "start" ? "bottom" : "top";
					return t.reference[a] > t.floating[a] && (o = i1(o)), [o, i1(o)];
				}(a, s, x);
				E.push(T[e[0]], T[e[1]]);
			}
			if (D = [...D, {
				placement: a,
				overflows: E
			}], !E.every((e) => e <= 0)) {
				let e = (o.flip?.index || 0) + 1, t = w[e];
				if (t && (f !== "alignment" || y === m_(t) || D.every((e) => m_(e.placement) !== y || e.overflows[0] > 0))) return {
					data: {
						index: e,
						overflows: D
					},
					reset: { placement: t }
				};
				let n = D.filter((e) => e.overflows[0] <= 0).sort((e, t) => e.overflows[1] - t.overflows[1])[0]?.placement;
				if (!n) switch (m) {
					case "bestFit": {
						let e = D.filter((e) => {
							if (C) {
								let t = m_(e.placement);
								return t === y || t === "y";
							}
							return !0;
						}).map((e) => [e.placement, e.overflows.filter((e) => e > 0).reduce((e, t) => e + t, 0)]).sort((e, t) => e[1] - t[1])[0]?.[0];
						e && (n = e);
						break;
					}
					case "initialPlacement": n = c;
				}
				if (a !== n) return { reset: { placement: n } };
			}
			return {};
		}
	};
}, o2 = /*#__PURE__*/ new Set(["left", "top"]);
async function s2(e, t) {
	let { placement: n, platform: r, elements: i } = e, a = await (r.isRTL == null ? void 0 : r.isRTL(i.floating)), o = u_(n), s = d_(n), c = m_(n) === "y", l = o2.has(o) ? -1 : 1, u = a && c ? -1 : 1, d = l_(t, e), { mainAxis: f, crossAxis: p, alignmentAxis: m } = typeof d == "number" ? {
		mainAxis: d,
		crossAxis: 0,
		alignmentAxis: null
	} : {
		mainAxis: d.mainAxis || 0,
		crossAxis: d.crossAxis || 0,
		alignmentAxis: d.alignmentAxis
	};
	return s && typeof m == "number" && (p = s === "end" ? m * -1 : m), c ? {
		x: p * u,
		y: f * l
	} : {
		x: f * l,
		y: p * u
	};
}
var c2 = function(e) {
	return e === void 0 && (e = 0), {
		name: "offset",
		options: e,
		async fn(t) {
			var n;
			let { x: r, y: i, placement: a, middlewareData: o } = t, s = await s2(t, e);
			return a === o.offset?.placement && (n = o.arrow) != null && n.alignmentOffset ? {} : {
				x: r + s.x,
				y: i + s.y,
				data: {
					...s,
					placement: a
				}
			};
		}
	};
}, l2 = function(e) {
	return e === void 0 && (e = {}), {
		name: "shift",
		options: e,
		async fn(t) {
			let { x: n, y: r, placement: i, platform: a } = t, { mainAxis: o = !0, crossAxis: s = !1, limiter: c = { fn: (e) => {
				let { x: t, y: n } = e;
				return {
					x: t,
					y: n
				};
			} }, ...l } = l_(e, t), u = {
				x: n,
				y: r
			}, d = await a.detectOverflow(t, l), f = m_(i), p = f_(f), m = u[p], h = u[f], g = (e, t) => c_(t + d[e === "y" ? "top" : "left"], t, t - d[e === "y" ? "bottom" : "right"]);
			o && (m = g(p, m)), s && (h = g(f, h));
			let _ = c.fn({
				...t,
				[p]: m,
				[f]: h
			});
			return {
				..._,
				data: {
					x: _.x - n,
					y: _.y - r,
					enabled: {
						[p]: o,
						[f]: s
					}
				}
			};
		}
	};
}, u2 = function(e) {
	return e === void 0 && (e = {}), {
		options: e,
		fn(t) {
			let { x: n, y: r, placement: i, rects: a, middlewareData: o } = t, { offset: s = 0, mainAxis: c = !0, crossAxis: l = !0 } = l_(e, t), u = {
				x: n,
				y: r
			}, d = m_(i), f = f_(d), p = u[f], m = u[d], h = l_(s, t), g = typeof h == "number" ? {
				mainAxis: h,
				crossAxis: 0
			} : {
				mainAxis: h.mainAxis ?? 0,
				crossAxis: h.crossAxis ?? 0
			};
			if (c) {
				let e = f === "y" ? "height" : "width", t = a.reference[f] - a.floating[e] + g.mainAxis, n = a.reference[f] + a.reference[e] - g.mainAxis;
				p < t ? p = t : p > n && (p = n);
			}
			if (l) {
				let e = f === "y" ? "width" : "height", t = o2.has(u_(i)), n = a.reference[d] - a.floating[e] + (t && o.offset?.[d] || 0) + (t ? 0 : g.crossAxis), r = a.reference[d] + a.reference[e] + (t ? 0 : o.offset?.[d] || 0) - (t ? g.crossAxis : 0);
				m < n ? m = n : m > r && (m = r);
			}
			return {
				[f]: p,
				[d]: m
			};
		}
	};
}, d2 = function(e) {
	return e === void 0 && (e = {}), {
		name: "size",
		options: e,
		async fn(t) {
			let { placement: n, rects: r, platform: i, elements: a } = t, { apply: o = () => {}, ...s } = l_(e, t), c = await i.detectOverflow(t, s), l = u_(n), u = d_(n), d = m_(n) === "y", { width: f, height: p } = r.floating, m, h;
			l === "top" || l === "bottom" ? (m = l, h = u === (await (i.isRTL == null ? void 0 : i.isRTL(a.floating)) ? "start" : "end") ? "left" : "right") : (h = l, m = u === "end" ? "top" : "bottom");
			let g = p - c.top - c.bottom, _ = f - c.left - c.right, v = n_(p - c[m], g), y = n_(f - c[h], _), b = t.middlewareData.shift, x = !b, S = v, C = y;
			b != null && b.enabled.x && (C = _), b != null && b.enabled.y && (S = g), x && !u && (d ? C = f - 2 * r_(c.left, c.right) : S = p - 2 * r_(c.top, c.bottom)), await o({
				...t,
				availableWidth: C,
				availableHeight: S
			});
			let w = await i.getDimensions(a.floating);
			return f !== w.width || p !== w.height ? { reset: { rects: !0 } } : {};
		}
	};
};
// ../../node_modules/@floating-ui/dom/dist/floating-ui.dom.mjs
function f2(e) {
	let t = cl(e), n = parseFloat(t.width) || 0, r = parseFloat(t.height) || 0, i = pc(e), a = i ? e.offsetWidth : n, o = i ? e.offsetHeight : r, s = i_(n) !== a || i_(r) !== o;
	return s && (n = a, r = o), {
		width: n,
		height: r,
		$: s
	};
}
function p2(e) {
	return q(e) ? e : e.contextElement;
}
function m2(e) {
	let t = p2(e);
	if (!pc(t)) return o_(1);
	let n = t.getBoundingClientRect(), { width: r, height: i, $: a } = f2(t), o = (a ? i_(n.width) : n.width) / r, s = (a ? i_(n.height) : n.height) / i;
	return o && Number.isFinite(o) || (o = 1), s && Number.isFinite(s) || (s = 1), {
		x: o,
		y: s
	};
}
var h2 = /*#__PURE__*/ o_(0);
function g2(e) {
	let t = uc(e);
	return !ol() || !t.visualViewport ? h2 : {
		x: t.visualViewport.offsetLeft,
		y: t.visualViewport.offsetTop
	};
}
function _2(e, t, n, r) {
	t === void 0 && (t = !1), n === void 0 && (n = !1);
	let i = e.getBoundingClientRect(), a = p2(e), o = o_(1);
	t && (r ? q(r) && (o = m2(r)) : o = m2(e));
	let s = function(e, t, n) {
		return t === void 0 && (t = !1), !!n && t && n === uc(e);
	}(a, n, r) ? g2(a) : o_(0), c = (i.left + s.x) / o.x, l = (i.top + s.y) / o.y, u = i.width / o.x, d = i.height / o.y;
	if (a && r) {
		let e = uc(a), t = q(r) ? uc(r) : r, n = e, i = pl(n);
		for (; i && t !== n;) {
			let e = m2(i), t = i.getBoundingClientRect(), r = cl(i), a = t.left + (i.clientLeft + parseFloat(r.paddingLeft)) * e.x, o = t.top + (i.clientTop + parseFloat(r.paddingTop)) * e.y;
			c *= e.x, l *= e.y, u *= e.x, d *= e.y, c += a, l += o, n = uc(i), i = pl(n);
		}
	}
	return o1({
		width: u,
		height: d,
		x: c,
		y: l
	});
}
function e4(e, t) {
	let n = ll(e).scrollLeft;
	return t ? t.left + n : _2(dc(e)).left + n;
}
function t4(e, t) {
	let n = e.getBoundingClientRect();
	return {
		x: n.left + t.scrollLeft - e4(e, n),
		y: n.top + t.scrollTop
	};
}
function n4(e) {
	let t = ll(e), n = e.ownerDocument.body, r = r_(e.scrollWidth, e.clientWidth, n.scrollWidth, n.clientWidth), i = r_(e.scrollHeight, e.clientHeight, n.scrollHeight, n.clientHeight), a = -t.scrollLeft + e4(e), o = -t.scrollTop;
	return cl(n).direction === "rtl" && (a += r_(e.clientWidth, n.clientWidth) - r), {
		width: r,
		height: i,
		x: a,
		y: o
	};
}
var r4 = 25;
function i4(e, t, n) {
	n === void 0 && (n = "viewport");
	let r = n === "layoutViewport", i = uc(e), a = dc(e), o = i.visualViewport, s = a.clientWidth, c = a.clientHeight, l = 0, u = 0;
	if (o) {
		let e = !ol() || t === "fixed";
		r ? e || (l = -o.offsetLeft, u = -o.offsetTop) : (s = o.width, c = o.height, e && (l = o.offsetLeft, u = o.offsetTop));
	}
	if (e4(a) <= 0) {
		let e = a.ownerDocument, t = e.body, n = getComputedStyle(t), r = e.compatMode === "CSS1Compat" && parseFloat(n.marginLeft) + parseFloat(n.marginRight) || 0, i = Math.abs(a.clientWidth - t.clientWidth - r), o = getComputedStyle(a).scrollbarGutter === "stable both-edges" ? i / 2 : i;
		o <= r4 && (s -= o);
	}
	return {
		width: s,
		height: c,
		x: l,
		y: u
	};
}
function a4(e, t, n) {
	let r;
	if (t === "viewport" || t === "layoutViewport") r = i4(e, n, t);
	else if (t === "document") r = n4(dc(e));
	else if (q(t)) r = function(e, t) {
		let n = _2(e, !0, t === "fixed"), r = n.top + e.clientTop, i = n.left + e.clientLeft, a = m2(e);
		return {
			width: e.clientWidth * a.x,
			height: e.clientHeight * a.y,
			x: i * a.x,
			y: r * a.y
		};
	}(t, n);
	else {
		let n = g2(e);
		r = {
			x: t.x - n.x,
			y: t.y - n.y,
			width: t.width,
			height: t.height
		};
	}
	return o1(r);
}
function o4(e, t) {
	let n = t.get(e);
	if (n) return n;
	let r = fl(e, [], !1).filter((e) => q(e) && lc(e) !== "body"), i = null, a = cl(e).position === "fixed", o = a ? ul(e) : e;
	for (; q(o) && !sl(o);) {
		let e = cl(o), t = il(o), n = i ? i.position : a ? "fixed" : "";
		!t && (n === "fixed" || n === "absolute" && e.position === "static") ? r = r.filter((e) => e !== o) : i = e, o = ul(o);
	}
	return t.set(e, r), r;
}
function s4(e, t, n) {
	let r = pc(t), i = dc(t), a = n === "fixed", o = _2(e, !0, a, t), s = {
		scrollLeft: 0,
		scrollTop: 0
	}, c = o_(0);
	if ((r || !a) && ((lc(t) !== "body" || hc(i)) && (s = ll(t)), r)) {
		let e = _2(t, !0, a, t);
		c.x = e.x + t.clientLeft, c.y = e.y + t.clientTop;
	}
	!r && i && (c.x = e4(i));
	let l = i && !r && !a ? t4(i, s) : o_(0);
	return {
		x: o.left + s.scrollLeft - c.x - l.x,
		y: o.top + s.scrollTop - c.y - l.y,
		width: o.width,
		height: o.height
	};
}
function c4(e) {
	return cl(e).position === "static";
}
function l4(e, t) {
	if (!pc(e) || cl(e).position === "fixed") return null;
	if (t) return t(e);
	let n = e.offsetParent;
	return dc(e) === n && (n = n.ownerDocument.body), n;
}
function u4(e, t) {
	let n = uc(e);
	if (_c(e)) return n;
	if (!pc(e)) {
		let t = ul(e);
		for (; t && !sl(t);) {
			if (q(t) && !c4(t)) return t;
			t = ul(t);
		}
		return n;
	}
	let r = l4(e, t);
	for (; r && gc(r) && c4(r);) r = l4(r, t);
	return r && sl(r) && c4(r) && !il(r) ? n : r || al(e) || n;
}
var d4 = {
	convertOffsetParentRelativeRectToViewportRelativeRect: function(e) {
		let { elements: t, rect: n, offsetParent: r, strategy: i } = e, a = i === "fixed", o = dc(r), s = t ? _c(t.floating) : !1;
		if (r === o || s && a) return n;
		let c = {
			scrollLeft: 0,
			scrollTop: 0
		}, l = o_(1), u = o_(0), d = pc(r);
		if ((d || !a) && ((lc(r) !== "body" || hc(o)) && (c = ll(r)), d)) {
			let e = _2(r);
			l = m2(r), u.x = e.x + r.clientLeft, u.y = e.y + r.clientTop;
		}
		let f = o && !d && !a ? t4(o, c) : o_(0);
		return {
			width: n.width * l.x,
			height: n.height * l.y,
			x: n.x * l.x - c.scrollLeft * l.x + u.x + f.x,
			y: n.y * l.y - c.scrollTop * l.y + u.y + f.y
		};
	},
	getDocumentElement: dc,
	getClippingRect: function(e) {
		let { element: t, boundary: n, rootBoundary: r, strategy: i } = e, a = [...n === "clippingAncestors" ? _c(t) ? [] : o4(t, this._c) : [].concat(n), r], o = a4(t, a[0], i), s = o.top, c = o.right, l = o.bottom, u = o.left;
		for (let e = 1; e < a.length; e++) {
			let n = a4(t, a[e], i);
			s = r_(n.top, s), c = n_(n.right, c), l = n_(n.bottom, l), u = r_(n.left, u);
		}
		return {
			width: c - u,
			height: l - s,
			x: u,
			y: s
		};
	},
	getOffsetParent: u4,
	getElementRects: async function(e) {
		let t = this.getOffsetParent || u4, n = await (0, this.getDimensions)(e.floating);
		return {
			reference: s4(e.reference, await t(e.floating), e.strategy),
			floating: {
				x: 0,
				y: 0,
				width: n.width,
				height: n.height
			}
		};
	},
	getClientRects: function(e) {
		return e.getClientRects ? Array.from(e.getClientRects()) : [];
	},
	getDimensions: function(e) {
		let { width: t, height: n } = f2(e);
		return {
			width: t,
			height: n
		};
	},
	getScale: m2,
	isElement: q,
	isRTL: function(e) {
		return cl(e).direction === "rtl";
	}
};
function f4(e, t) {
	return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
}
function p4(e, t, n) {
	let r = null, i, a = dc(e);
	function o() {
		var e;
		clearTimeout(i), (e = r) == null || e.disconnect(), r = null;
	}
	function s(n, c) {
		n === void 0 && (n = !1), c === void 0 && (c = 1), o();
		let l = e.getBoundingClientRect(), { left: u, top: d, width: f, height: p } = l;
		if (n || t(), !f || !p) return;
		let m = a_(d), h = a_(a.clientWidth - (u + f)), g = a_(a.clientHeight - (d + p)), _ = a_(u), v = {
			rootMargin: -m + "px " + -h + "px " + -g + "px " + -_ + "px",
			threshold: r_(0, n_(1, c)) || 1
		}, y = !0;
		function b(t) {
			let n = t[0].intersectionRatio;
			if (!f4(l, e.getBoundingClientRect())) return s();
			if (n !== c) {
				if (!y) return s();
				n ? s(!1, n) : i = setTimeout(() => {
					s(!1, 1e-7);
				}, 1e3);
			}
			y = !1;
		}
		try {
			r = new IntersectionObserver(b, {
				...v,
				root: a.ownerDocument
			});
		} catch {
			r = new IntersectionObserver(b, v);
		}
		r.observe(e);
	}
	let c = uc(e), l = () => s(n);
	return c.addEventListener("resize", l), s(!0), () => {
		c.removeEventListener("resize", l), o();
	};
}
function m4(e, t, n, r) {
	r === void 0 && (r = {});
	let { ancestorScroll: i = !0, ancestorResize: a = !0, elementResize: o = typeof ResizeObserver == "function", layoutShift: s = typeof IntersectionObserver == "function", animationFrame: c = !1 } = r, l = p2(e), u = i || a ? [...l ? fl(l) : [], ...t ? fl(t) : []] : [];
	u.forEach((e) => {
		i && e.addEventListener("scroll", n), a && e.addEventListener("resize", n);
	});
	let d = l && s ? p4(l, n, a) : null, f = -1, p = null;
	o && (p = new ResizeObserver((e) => {
		let [r] = e;
		r && r.target === l && p && t && (p.unobserve(t), cancelAnimationFrame(f), f = requestAnimationFrame(() => {
			var e;
			(e = p) == null || e.observe(t);
		})), n();
	}), l && !c && p.observe(l), t && p.observe(t));
	let m, h = c ? _2(e) : null;
	c && g();
	function g() {
		let t = _2(e);
		h && !f4(h, t) && n(), h = t, m = requestAnimationFrame(g);
	}
	return n(), () => {
		var e;
		u.forEach((e) => {
			i && e.removeEventListener("scroll", n), a && e.removeEventListener("resize", n);
		}), d?.(), (e = p) == null || e.disconnect(), p = null, c && cancelAnimationFrame(m);
	};
}
var h4 = c2, g4 = l2, _4 = a2, e3 = d2, t3 = u2, n3 = (e, t, n) => {
	let r = /* @__PURE__ */ new Map(), i = n ?? {}, a = {
		...d4,
		...i.platform,
		_c: r
	};
	return i2(e, t, {
		...i,
		platform: a
	});
}, r3 = typeof document < "u" ? v : function() {};
function i3(e, t) {
	if (e === t) return !0;
	if (typeof e != typeof t) return !1;
	if (typeof e == "function" && e.toString() === t.toString()) return !0;
	let n, r, i;
	if (e && t && typeof e == "object") {
		if (Array.isArray(e)) {
			if ((n = e.length) !== t.length) return !1;
			for (r = n; r-- !== 0;) if (!i3(e[r], t[r])) return !1;
			return !0;
		}
		if (i = Object.keys(e), (n = i.length) !== Object.keys(t).length) return !1;
		for (r = n; r-- !== 0;) if (!{}.hasOwnProperty.call(t, i[r])) return !1;
		for (r = n; r-- !== 0;) {
			let n = i[r];
			if (!(n === "_owner" && e.$$typeof) && !i3(e[n], t[n])) return !1;
		}
		return !0;
	}
	return e !== e && t !== t;
}
function a3(e) {
	return typeof window > "u" ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function o3(e, t) {
	let n = a3(e);
	return Math.round(t * n) / n;
}
function s3(e) {
	let t = o.useRef(e);
	return r3(() => {
		t.current = e;
	}), t;
}
function c3(e) {
	e === void 0 && (e = {});
	let { placement: t = "bottom", strategy: n = "absolute", middleware: r = [], platform: i, elements: { reference: a, floating: s } = {}, transform: c = !0, whileElementsMounted: l, open: u } = e, [d, f] = o.useState({
		x: 0,
		y: 0,
		strategy: n,
		placement: t,
		middlewareData: {},
		isPositioned: !1
	}), [p, m] = o.useState(r);
	i3(p, r) || m(r);
	let [h, g] = o.useState(null), [_, v] = o.useState(null), y = o.useCallback((e) => {
		e !== C.current && (C.current = e, g(e));
	}, []), b = o.useCallback((e) => {
		e !== w.current && (w.current = e, v(e));
	}, []), x = a || h, S = s || _, C = o.useRef(null), w = o.useRef(null), T = o.useRef(d), D = l != null, O = s3(l), k = s3(i), A = s3(u), j = o.useCallback(() => {
		if (!C.current || !w.current) return;
		let e = {
			placement: t,
			strategy: n,
			middleware: p
		};
		k.current && (e.platform = k.current), n3(C.current, w.current, e).then((e) => {
			let t = {
				...e,
				isPositioned: A.current !== !1
			};
			M.current && !i3(T.current, t) && (T.current = t, E.flushSync(() => {
				f(t);
			}));
		});
	}, [
		p,
		t,
		n,
		k,
		A
	]);
	r3(() => {
		u === !1 && T.current.isPositioned && (T.current.isPositioned = !1, f((e) => ({
			...e,
			isPositioned: !1
		})));
	}, [u]);
	let M = o.useRef(!1);
	r3(() => (M.current = !0, () => {
		M.current = !1;
	}), []), r3(() => {
		if (x && (C.current = x), S && (w.current = S), x && S) {
			if (O.current) return O.current(x, S, j);
			j();
		}
	}, [
		x,
		S,
		j,
		O,
		D
	]);
	let N = o.useMemo(() => ({
		reference: C,
		floating: w,
		setReference: y,
		setFloating: b
	}), [y, b]), P = o.useMemo(() => ({
		reference: x,
		floating: S
	}), [x, S]), F = o.useMemo(() => {
		let e = {
			position: n,
			left: 0,
			top: 0
		};
		if (!P.floating) return e;
		let t = o3(P.floating, d.x), r = o3(P.floating, d.y);
		return c ? {
			...e,
			transform: "translate(" + t + "px, " + r + "px)",
			...a3(P.floating) >= 1.5 && { willChange: "transform" }
		} : {
			position: n,
			left: t,
			top: r
		};
	}, [
		n,
		c,
		P.floating,
		d.x,
		d.y
	]);
	return o.useMemo(() => ({
		...d,
		update: j,
		refs: N,
		elements: P,
		floatingStyles: F
	}), [
		d,
		j,
		N,
		P,
		F
	]);
}
var l3 = (e, t) => {
	let n = h4(e);
	return {
		name: n.name,
		fn: n.fn,
		options: [e, t]
	};
}, u3 = (e, t) => {
	let n = g4(e);
	return {
		name: n.name,
		fn: n.fn,
		options: [e, t]
	};
}, d3 = (e, t) => ({
	fn: t3(e).fn,
	options: [e, t]
}), f3 = (e, t) => {
	let n = _4(e);
	return {
		name: n.name,
		fn: n.fn,
		options: [e, t]
	};
}, p3 = (e, t) => {
	let n = e3(e);
	return {
		name: n.name,
		fn: n.fn,
		options: [e, t]
	};
}, m3 = Object.is;
function h3(e, t, n, r, i) {
	let a = b(null);
	a.current === null && (a.current = {
		hasValue: !1,
		value: null
	});
	let o = a.current, [s, c] = y(() => {
		let e = !1, a, s, c = (t) => {
			if (!e) {
				e = !0, a = t;
				let n = r(t);
				if (i && o.hasValue) {
					let e = o.value;
					if (i(e, n)) return s = e, e;
				}
				return s = n, n;
			}
			if (m3(a, t)) return s;
			let n = r(t);
			return i && i(s, n) ? (a = t, s) : (a = t, s = n, n);
		};
		return [() => c(t()), n ? () => c(n()) : void 0];
	}, [
		t,
		n,
		r,
		i,
		o
	]), l = C(e, s, c);
	return g(() => {
		o.hasValue = !0, o.value = l;
	}, [o, l]), h(l), l;
}
// ../../node_modules/@base-ui/utils/store/useStore.mjs
var g3 = ce(19) ? function(e, t, n, r, i) {
	let a = nd;
	if (!a) return function(e, t, n, r, i) {
		let a = o.useCallback(() => t(e.getSnapshot(), n, r, i), [
			e,
			t,
			n,
			r,
			i
		]);
		return S(e.subscribe, a, a);
	}(e, t, n, r, i);
	let s = a.syncIndex, c;
	return a.syncIndex += 1, a.didInitialize ? (c = a.syncHooks[s]).store === e && c.selector === t && Object.is(c.a1, n) && Object.is(c.a2, r) && Object.is(c.a3, i) || (c.store !== e && (a.didChangeStore = !0), c.store = e, c.selector = t, c.a1 = n, c.a2 = r, c.a3 = i, c.value = t(e.getSnapshot(), n, r, i)) : (c = {
		store: e,
		selector: t,
		a1: n,
		a2: r,
		a3: i,
		value: t(e.getSnapshot(), n, r, i)
	}, a.syncHooks.push(c)), c.value;
} : function(e, t, n, r, i) {
	return h3(e.subscribe, e.getSnapshot, e.getSnapshot, (e) => t(e, n, r, i));
};
function _3(e, t, n, r, i) {
	return g3(e, t, n, r, i);
}
td.push({
	before(e) {
		e.syncIndex = 0, e.didInitialize || (e.syncTick = 1, e.syncHooks = [], e.didChangeStore = !0, e.getSnapshot = () => {
			let t = !1;
			for (let n = 0; n < e.syncHooks.length; n += 1) {
				let r = e.syncHooks[n], i = r.selector(r.store.state, r.a1, r.a2, r.a3);
				Object.is(r.value, i) || (t = !0, r.value = i);
			}
			return t && (e.syncTick += 1), e.syncTick;
		});
	},
	after(e) {
		e.syncHooks.length > 0 && (e.didChangeStore && (e.didChangeStore = !1, e.subscribe = (t) => {
			let n = /* @__PURE__ */ new Set();
			for (let t of e.syncHooks) n.add(t.store);
			let r = [];
			for (let e of n) r.push(e.subscribe(t));
			return () => {
				for (let e of r) e();
			};
		}), S(e.subscribe, e.getSnapshot, e.getSnapshot));
	}
});
// ../../node_modules/@base-ui/utils/store/Store.mjs
var e6 = class {
	static create(e) {
		return new this(e);
	}
	constructor(e) {
		this.state = e, this.listeners = /* @__PURE__ */ new Set(), this.updateTick = 0;
	}
	subscribe = (e) => (this.listeners.add(e), () => {
		this.listeners.delete(e);
	});
	getSnapshot = () => this.state;
	setState(e) {
		if (this.state === e) return;
		this.state = e, this.updateTick += 1;
		let t = this.updateTick;
		for (let n of this.listeners) {
			if (t !== this.updateTick) return;
			n(e);
		}
	}
	update(e) {
		for (let t in e) if (!Object.is(this.state[t], e[t])) {
			this.setState({
				...this.state,
				...e
			});
			return;
		}
	}
	set(e, t) {
		Object.is(this.state[e], t) || this.setState({
			...this.state,
			[e]: t
		});
	}
	notifyAll() {
		let e = { ...this.state };
		this.setState(e);
	}
	use(e, t, n, r) {
		return _3(this, e, t, n, r);
	}
}, t6 = class extends e6 {
	constructor(e, t = {}, n) {
		super(e), this.context = t, this.selectors = n;
	}
	useSyncedValue(e, t) {
		o.useDebugValue(e);
		let n = this;
		Y(() => {
			n.state[e] !== t && n.set(e, t);
		}, [
			n,
			e,
			t
		]);
	}
	useSyncedValueWithCleanup(e, t) {
		let n = this;
		Y(() => (n.state[e] !== t && n.set(e, t), () => {
			n.set(e, void 0);
		}), [
			n,
			e,
			t
		]);
	}
	useSyncedValues(e) {
		let t = this;
		if (process.env.NODE_ENV !== "production") {
			o.useDebugValue(e, (e) => Object.keys(e));
			let t = o.useRef(Object.keys(e)).current, n = Object.keys(e);
			(t.length !== n.length || t.some((e, t) => e !== n[t])) && console.error("ReactStore.useSyncedValues expects the same prop keys on every render. Keys should be stable.");
		}
		Y(() => {
			t.update(e);
		}, [t, ...Object.values(e)]);
	}
	useControlledProp(e, t) {
		o.useDebugValue(e);
		let n = this, r = t !== void 0;
		if (Y(() => {
			r && !Object.is(n.state[e], t) && n.setState({
				...n.state,
				[e]: t
			});
		}, [
			n,
			e,
			t,
			r
		]), process.env.NODE_ENV !== "production") {
			let t = this.controlledValues ??= /* @__PURE__ */ new Map();
			t.has(e) || t.set(e, r);
			let n = t.get(e);
			n !== void 0 && n !== r && console.error(`A component is changing the ${r ? "" : "un"}controlled state of ${e.toString()} to be ${r ? "un" : ""}controlled. Elements should not switch from uncontrolled to controlled (or vice versa).`);
		}
	}
	select(e, t, n, r) {
		return (0, this.selectors[e])(this.state, t, n, r);
	}
	useState(e, t, n, r) {
		return o.useDebugValue(e), _3(this, this.selectors[e], t, n, r);
	}
	useContextCallback(e, t) {
		o.useDebugValue(e);
		let n = J(t ?? pe);
		this.context[e] = n;
	}
	useStateSetter(e) {
		let t = o.useRef(void 0);
		return t.current === void 0 && (t.current = (t) => {
			this.set(e, t);
		}), t.current;
	}
	observe(e, t) {
		let n;
		n = typeof e == "function" ? e : this.selectors[e];
		let r = n(this.state);
		return t(r, r, this), this.subscribe((e) => {
			let i = n(e);
			if (!Object.is(r, i)) {
				let e = r;
				r = i, t(i, e, this);
			}
		});
	}
}, n6 = {
	open: (e) => e.open,
	transitionStatus: (e) => e.transitionStatus,
	domReferenceElement: (e) => e.domReferenceElement,
	referenceElement: (e) => e.positionReference ?? e.referenceElement,
	floatingElement: (e) => e.floatingElement,
	floatingId: (e) => e.floatingId
}, r6 = class extends t6 {
	constructor(e) {
		let { syncOnly: t, nested: n, onOpenChange: r, triggerElements: i, ...a } = e;
		super({
			...a,
			positionReference: a.referenceElement,
			domReferenceElement: a.referenceElement
		}, {
			onOpenChange: r,
			dataRef: { current: {} },
			events: iy(),
			nested: n,
			triggerElements: i
		}, n6), this.syncOnly = t;
	}
	syncOpenEvent = (e, t) => {
		(!e || !this.state.open || t != null && pf(t)) && (this.context.dataRef.current.openEvent = e ? t : void 0);
	};
	dispatchOpenChange = (e, t) => {
		this.syncOpenEvent(e, t.event);
		let n = {
			open: e,
			reason: t.reason,
			nativeEvent: t.event,
			nested: this.context.nested,
			triggerElement: t.trigger
		};
		this.context.events.emit("openchange", n);
	};
	setOpen = (e, t) => {
		this.syncOnly || this.dispatchOpenChange(e, t), this.context.onOpenChange?.(e, t);
	};
};
// ../../node_modules/@base-ui/react/floating-ui-react/hooks/useSyncedFloatingRootContext.mjs
function i6(e) {
	let { popupStore: t, treatPopupAsFloatingElement: n = !1, floatingRootContext: r, floatingId: i, nested: a, onOpenChange: s } = e, c = t.useState("open"), l = t.useState("activeTriggerElement"), u = t.useState(n ? "popupElement" : "positionerElement"), d = t.context.triggerElements, f = s, p = o.useRef(null);
	r === void 0 && p.current === null && (p.current = new r6({
		open: c,
		transitionStatus: void 0,
		referenceElement: l,
		floatingElement: u,
		triggerElements: d,
		onOpenChange: f,
		floatingId: i,
		syncOnly: !0,
		nested: a
	}));
	let m = r ?? p.current;
	return t.useSyncedValue("floatingId", i), Y(() => {
		let e = {
			open: c,
			floatingId: i,
			referenceElement: l,
			floatingElement: u
		};
		q(l) && (e.domReferenceElement = l), m.state.positionReference === m.state.referenceElement && (e.positionReference = l), m.update(e);
	}, [
		c,
		i,
		l,
		u,
		m
	]), m.context.onOpenChange = f, m.context.nested = a, m;
}
// ../../node_modules/@base-ui/react/internals/useTransitionStatus.mjs
function a6(e, t = !1, n = !1, r = !1) {
	let [i, a] = o.useState(e && t ? "idle" : void 0), [s, c] = o.useState(e && !r);
	return e && !s && (c(!0), a("starting")), !e && s && i !== "ending" && !n && a("ending"), !e && !s && i === "ending" && a(void 0), Y(() => {
		if (!e && s && i !== "ending" && n) {
			let e = mg.request(() => {
				a("ending");
			});
			return () => {
				mg.cancel(e);
			};
		}
	}, [
		e,
		s,
		i,
		n
	]), Y(() => {
		if (!e || t) return;
		let n = mg.request(() => {
			a(void 0);
		});
		return () => {
			mg.cancel(n);
		};
	}, [t, e]), Y(() => {
		if (!e || !t) return;
		e && s && i !== "idle" && a("starting");
		let n = mg.request(() => {
			a("idle");
		});
		return () => {
			mg.cancel(n);
		};
	}, [
		t,
		e,
		s,
		i
	]), {
		mounted: s,
		setMounted: c,
		transitionStatus: i
	};
}
// ../../node_modules/@base-ui/react/internals/useAnimationsFinished.mjs
var o6 = null;
function s6(e) {
	if (!o6) {
		let e = [];
		o6 = e, queueMicrotask(() => {
			o6 = null, E.flushSync(() => {
				for (let t of e) t();
			});
		});
	}
	o6.push(e);
}
function c6(e, t = !1, n = !1) {
	let r = hg();
	return J((i, a = null) => {
		r.cancel();
		let o = py(e);
		if (o == null) return;
		let s = o, c = () => {
			n ? s6(() => {
				a?.aborted || i();
			}) : E.flushSync(i);
		};
		if (typeof s.getAnimations != "function" || globalThis.BASE_UI_ANIMATIONS_DISABLED) {
			i();
			return;
		}
		function l() {
			Promise.all(s.getAnimations().map((e) => e.finished)).then(() => {
				a?.aborted || c();
			}, () => {
				a?.aborted || (s.getAnimations().some((e) => e.pending || e.playState !== "finished") ? l() : c());
			});
		}
		if (t) {
			let e = rp;
			if (!s.hasAttribute(e)) {
				r.request(l);
				return;
			}
			let t = new MutationObserver(() => {
				s.hasAttribute(e) || (t.disconnect(), l());
			});
			t.observe(s, {
				attributes: !0,
				attributeFilter: [e]
			}), a?.addEventListener("abort", () => t.disconnect(), { once: !0 });
		} else r.request(l);
	});
}
// ../../node_modules/@base-ui/react/internals/useOpenChangeComplete.mjs
function l6(e) {
	let { enabled: t = !0, open: n, ref: r, batch: i = !1, onComplete: a } = e, s = J(a), c = c6(r, n, i);
	o.useEffect(() => {
		if (!t) return;
		let e = new AbortController();
		return c(s, e.signal), () => {
			e.abort();
		};
	}, [
		t,
		n,
		s,
		c
	]);
}
// ../../node_modules/@base-ui/react/utils/popups/popupStoreUtils.mjs
var u6 = {
	tabIndex: -1,
	"data-base-ui-focusable": ""
};
function d6(e) {
	return (t) => t !== "touch" || e.current;
}
function f6(e, t = !1) {
	let n = lv(), r = cy() != null, i = V(() => e(n, r)).current;
	return i6({
		popupStore: i,
		treatPopupAsFloatingElement: t,
		floatingRootContext: i.state.floatingRootContext,
		floatingId: n,
		nested: r,
		onOpenChange: i.setOpen
	}), i;
}
function p6({ handle: e, store: t }) {
	return Y(() => e.attachStore(t), [e, t]), null;
}
function m6(e) {
	let t = e.context.triggerElements.size;
	e.select("open") && e.state.triggerCount !== t && e.set("triggerCount", t);
}
function h6(e, t) {
	let n = o.useRef(null);
	return J((r) => {
		let i = n.current;
		if (i !== null) {
			if (i.element === r && i.store === t && i.id === e) return;
			n.current = null;
			let a = i.store;
			a.context.triggerElements.getById(i.id) === i.element && (a.context.triggerElements.delete(i.id), m6(a));
		}
		r !== null && e !== void 0 && (n.current = {
			store: t,
			id: e,
			element: r
		}, t.context.triggerElements.add(e, r), m6(t));
	});
}
function g6(e, t, n, r = !1) {
	let i = e.preventUnmountingOnClose;
	t ? i = !1 : r && (i = !0);
	let a = n?.id ?? null, o = e.activeTriggerId, s = e.activeTriggerElement;
	return (a || t) && (o = a, s = n ?? null), {
		open: t,
		preventUnmountingOnClose: i,
		activeTriggerId: o,
		activeTriggerElement: s
	};
}
function _6(e) {
	let t = !1;
	return e.preventUnmountOnClose = () => {
		t = !0;
	}, () => t;
}
function eb(e, t, n, r = {}) {
	let i = n.reason, a = i === eh, o = t && i === "trigger-focus", s = !t && (i === "trigger-press" || i === "escape-key"), c = _6(n);
	if (e.context.onOpenChange?.(t, n), n.isCanceled) return;
	r.onBeforeDispatch?.(), e.state.floatingRootContext.dispatchOpenChange(t, n);
	let l = () => {
		let i = g6(e.state, t, n.trigger, c()), l = {
			...r.extraState,
			...i
		};
		o ? l.instantType = "focus" : s ? l.instantType = "dismiss" : a && (l.instantType = void 0), e.update(l);
	};
	a ? E.flushSync(l) : l();
}
function tb(e, t, n, r) {
	let i = n.useState("isMountedByTrigger", e), a = h6(e, n), o = J((t) => {
		let i = n.select("open"), a = n.select("activeTriggerId");
		if (a === e) {
			let e = {
				activeTriggerElement: t,
				...i ? r : null
			};
			n.update(e);
		} else if (a == null && i) {
			let i = {
				activeTriggerId: e ?? null,
				activeTriggerElement: t,
				...r
			};
			n.update(i);
		}
	}), s = J((e) => {
		a(e), e && o(e);
	});
	return Y(() => (s(t.current), () => s(null)), [
		s,
		t,
		n,
		e
	]), Y(() => {
		if (i) {
			let e = {
				activeTriggerElement: t.current,
				...r
			};
			n.update(e);
		}
	}, [
		i,
		n,
		t,
		...Object.values(r)
	]), {
		registerTrigger: s,
		isMountedByThisTrigger: i
	};
}
function nb(e, t = {}) {
	let { closeOnActiveTriggerUnmount: n = !1 } = t, r = o.useRef(null), i = e.useState("open");
	Y(() => {
		if (!i) {
			r.current = null, e.state.triggerCount !== 0 && e.set("triggerCount", 0);
			return;
		}
		let t = e.context.triggerElements.size, a = {};
		e.state.triggerCount !== t && (a.triggerCount = t);
		let o = e.select("activeTriggerId"), s = null;
		if (o) {
			let t = e.context.triggerElements.getById(o);
			if (t) r.current = o, t !== e.state.activeTriggerElement && (a.activeTriggerElement = t);
			else {
				for (let [t, n] of e.context.triggerElements.entries()) if (n === e.state.activeTriggerElement) {
					a.activeTriggerId = t, a.activeTriggerElement = n, r.current = t;
					break;
				}
				a.activeTriggerId === void 0 && (r.current === o ? s = o : r.current = null);
			}
		} else r.current = null;
		if (!s && !o && t === 1) {
			let t = e.context.triggerElements.entries().next();
			if (!t.done) {
				let [e, n] = t.value;
				a.activeTriggerId = e, a.activeTriggerElement = n, r.current = e;
			}
		}
		(a.triggerCount !== void 0 || a.activeTriggerId !== void 0 || a.activeTriggerElement !== void 0) && e.update(a), s && n && queueMicrotask(() => {
			if (e.select("open") && e.select("activeTriggerId") === s && !e.context.triggerElements.getById(s)) {
				let t = Z(gm);
				e.setOpen(!1, t), t.isCanceled || e.update({
					activeTriggerId: null,
					activeTriggerElement: null
				});
			}
		});
	}, [
		i,
		e,
		e.useState("triggerCount"),
		e.useState("activeTriggerId"),
		e.useState("activeTriggerElement"),
		n
	]);
}
function rb(e, t, n, r) {
	let { mounted: i, setMounted: a, transitionStatus: o } = a6(e, !1, !1, r), s = t.useState("preventUnmountingOnClose"), c = !e && s;
	t.useSyncedValues({
		mounted: i,
		transitionStatus: o,
		preventUnmountingOnClose: c
	});
	let l = J(() => {
		a(!1), t.update({
			activeTriggerId: null,
			activeTriggerElement: null,
			mounted: !1,
			preventUnmountingOnClose: !1
		}), n?.(), t.context.onOpenChangeComplete?.(!1);
	});
	return l6({
		enabled: i && !e && !c,
		open: e,
		ref: t.context.popupRef,
		onComplete() {
			e || l();
		}
	}), {
		forceUnmount: l,
		transitionStatus: o
	};
}
function ib(e, t) {
	e.useSyncedValues(t), Y(() => () => {
		e.update({
			activeTriggerProps: H,
			inactiveTriggerProps: H,
			popupProps: H
		});
	}, [e]);
}
function ab(e, t) {
	Y(() => {
		!t && e.state.openMethod !== null && e.set("openMethod", null);
	}, [t, e]), Y(() => () => {
		e.state.openMethod !== null && e.set("openMethod", null);
	}, [e]);
}
// ../../node_modules/@base-ui/react/utils/popups/popupTriggerMap.mjs
var ob;
function sb(e) {
	ob ??= /* @__PURE__ */ new WeakMap();
	let t = ob.get(e);
	return t || (t = /* @__PURE__ */ new WeakMap(), ob.set(e, t)), t;
}
var cb = class {
	constructor() {
		this.idMap = /* @__PURE__ */ new Map();
	}
	add(e, t) {
		if (process.env.NODE_ENV !== "production") {
			let n = sb(this), r = n.get(t);
			if (r !== void 0 && r !== e) throw Error("Base UI: A trigger element cannot be registered under multiple IDs in PopupTriggerMap.");
			let i = this.idMap.get(e);
			i !== void 0 && i !== t && n.delete(i), n.set(t, e);
		}
		this.idMap.set(e, t);
	}
	delete(e) {
		if (process.env.NODE_ENV !== "production") {
			let t = this.idMap.get(e);
			t !== void 0 && ob?.get(this)?.delete(t);
		}
		this.idMap.delete(e);
	}
	hasElement(e) {
		for (let t of this.idMap.values()) if (t === e) return !0;
		return !1;
	}
	hasMatchingElement(e) {
		for (let t of this.idMap.values()) if (e(t)) return !0;
		return !1;
	}
	getById(e) {
		return this.idMap.get(e);
	}
	entries() {
		return this.idMap.entries();
	}
	elements() {
		return this.idMap.values();
	}
	get size() {
		return this.idMap.size;
	}
};
// ../../node_modules/@base-ui/react/utils/popups/store.mjs
function lb(e, t, n = !1) {
	return {
		open: !1,
		openProp: void 0,
		mounted: !1,
		transitionStatus: void 0,
		floatingRootContext: new r6({
			open: !1,
			transitionStatus: void 0,
			floatingElement: null,
			referenceElement: null,
			triggerElements: e,
			floatingId: t,
			syncOnly: !0,
			nested: n,
			onOpenChange: void 0
		}),
		floatingId: t,
		triggerCount: 0,
		preventUnmountingOnClose: !1,
		payload: void 0,
		activeTriggerId: null,
		activeTriggerElement: null,
		triggerIdProp: void 0,
		popupElement: null,
		positionerElement: null,
		activeTriggerProps: H,
		inactiveTriggerProps: H,
		popupProps: H
	};
}
var ub = (e) => e.triggerIdProp ?? e.activeTriggerId, db = (e) => e.openProp ?? e.open, fb = (e) => (e.popupElement?.id ?? e.floatingId) || void 0;
function pb(e, t) {
	return t !== void 0 && db(e) && ub(e) === t;
}
var mb = {
	open: db,
	mounted: (e) => e.mounted,
	transitionStatus: (e) => e.transitionStatus,
	floatingRootContext: (e) => e.floatingRootContext,
	triggerCount: (e) => e.triggerCount,
	preventUnmountingOnClose: (e) => e.preventUnmountingOnClose,
	payload: (e) => e.payload,
	activeTriggerId: ub,
	activeTriggerElement: (e) => e.mounted ? e.activeTriggerElement : null,
	popupId: fb,
	isTriggerActive: (e, t) => t !== void 0 && ub(e) === t,
	isOpenedByTrigger: (e, t) => pb(e, t),
	isMountedByTrigger: (e, t) => t !== void 0 && ub(e) === t && e.mounted,
	triggerProps: (e, t) => t ? e.activeTriggerProps : e.inactiveTriggerProps,
	triggerPopupId: (e, t) => function(e, t) {
		return pb(e, t) ? !0 : t !== void 0 && db(e) && ub(e) == null && e.triggerCount === 1;
	}(e, t) ? fb(e) : void 0,
	popupProps: (e) => e.popupProps,
	popupElement: (e) => e.popupElement,
	positionerElement: (e) => e.positionerElement
};
// ../../node_modules/@base-ui/react/utils/popups/usePopupHandleStore.mjs
function hb(e) {
	let t = o.useCallback((t) => e === void 0 ? pe : e.subscribeStore(t), [e]), n = o.useCallback(() => e === void 0 ? void 0 : e.store, [e]);
	return S(t, n, () => e?.serverStore);
}
// ../../node_modules/@base-ui/react/floating-ui-react/hooks/useFloating.mjs
function gb(e) {
	return _b(e, e.rootContext);
}
function _b(e, t) {
	let { nodeId: n, externalTree: r } = e, i = t.useState("referenceElement"), a = t.useState("floatingElement"), s = t.useState("domReferenceElement"), c = t.useState("open"), l = t.useState("floatingId"), [u, d] = o.useState(null), [f, p] = o.useState(void 0), [m, h] = o.useState(void 0), g = o.useRef(null), _ = ly(r), v = o.useMemo(() => ({
		reference: i,
		floating: a,
		domReference: s
	}), [
		i,
		a,
		s
	]), y = c3({
		...e,
		elements: {
			...v,
			...u && { reference: u }
		}
	}), b = q(f) ? f : null, x = m === void 0 ? t.state.floatingElement : m;
	t.useSyncedValue("referenceElement", f ?? null), t.useSyncedValue("domReferenceElement", f === void 0 ? s : b), t.useSyncedValue("floatingElement", x);
	let S = o.useCallback((e) => {
		let t = q(e) ? {
			getBoundingClientRect: () => e.getBoundingClientRect(),
			getClientRects: () => e.getClientRects(),
			contextElement: e
		} : e;
		d(t), y.refs.setReference(t);
	}, [y.refs]), C = o.useCallback((e) => {
		(q(e) || e === null) && (g.current = e, p(e)), (q(y.refs.reference.current) || y.refs.reference.current === null || e !== null && !q(e)) && y.refs.setReference(e);
	}, [y.refs, p]), w = o.useCallback((e) => {
		h(e), y.refs.setFloating(e);
	}, [y.refs]), T = o.useMemo(() => ({
		...y.refs,
		setReference: C,
		setFloating: w,
		setPositionReference: S,
		domReference: g
	}), [
		y.refs,
		C,
		w,
		S
	]), E = o.useMemo(() => ({
		...y.elements,
		domReference: s
	}), [y.elements, s]), D = o.useMemo(() => ({
		...y,
		dataRef: t.context.dataRef,
		open: c,
		onOpenChange: t.setOpen,
		events: t.context.events,
		floatingId: l,
		refs: T,
		elements: E,
		nodeId: n,
		rootStore: t
	}), [
		y,
		T,
		E,
		n,
		t,
		c,
		l
	]);
	return Y(() => {
		s && (g.current = s);
	}, [s]), Y(() => {
		t.context.dataRef.current.floatingContext = D;
		let e = _?.nodesRef.current.find((e) => e.id === n);
		e && (e.context = D);
	}), o.useMemo(() => ({
		...y,
		context: D,
		refs: T,
		elements: E,
		rootStore: t
	}), [
		y,
		T,
		E,
		D,
		t
	]);
}
// ../../node_modules/@base-ui/react/floating-ui-react/hooks/useFocus.mjs
var e8 = nf && af;
function t8(e, t = {}) {
	let { enabled: n = !0, delay: r } = t, i = "rootStore" in e ? e.rootStore : e, { events: a, dataRef: s } = i.context, c = o.useRef(!1), l = o.useRef(null), u = o.useRef(!0), d = dd();
	o.useEffect(() => {
		let e = i.select("domReferenceElement");
		if (!n) return;
		let t = uc(e);
		return cg(Q(t, "blur", function() {
			let e = i.select("domReferenceElement");
			!i.select("open") && pc(e) && e === mf(au(e)) && (c.current = !0, l.current = e);
		}), e8 && Q(t, "keydown", function() {
			u.current = !0;
		}, !0), e8 && Q(t, "pointerdown", function() {
			u.current = !1;
		}, !0));
	}, [i, n]), o.useEffect(() => {
		if (!n) return;
		function e(e) {
			if (e.reason === "trigger-press" || e.reason === "escape-key") {
				let e = i.select("domReferenceElement");
				q(e) && (l.current = e, c.current = !0);
			}
		}
		return a.on("openchange", e), () => {
			a.off("openchange", e);
		};
	}, [
		a,
		n,
		i
	]);
	let f = o.useMemo(() => {
		function e() {
			c.current = !1, l.current = null;
		}
		return {
			onMouseLeave() {
				e();
			},
			onFocus(t) {
				let n = t.currentTarget;
				if (c.current) {
					if (l.current === n) return;
					e();
				}
				let a = hf(t.nativeEvent);
				if (q(a)) {
					if (e8 && !t.relatedTarget) {
						if (!u.current && !cm(a)) return;
					} else if (!dm(a)) return;
				}
				let o = om(t.relatedTarget, i.context.triggerElements), { nativeEvent: s, currentTarget: f } = t, p = typeof r == "function" ? r() : r;
				i.select("open") && o || p === 0 || p === void 0 ? i.setOpen(!0, Z(th, s, f)) : d.start(p, () => {
					c.current || i.setOpen(!0, Z(th, s, f));
				});
			},
			onBlur(t) {
				e();
				let n = t.relatedTarget, r = t.nativeEvent, a = q(n) && n.hasAttribute(av("focus-guard")) && n.getAttribute("data-type") === "outside";
				d.start(0, () => {
					let e = i.select("domReferenceElement"), t = mf(au(e));
					!n && t === e || X(s.current.floatingContext?.refs.floating.current, t) || X(e, t) || a || om(n ?? t, i.context.triggerElements) || i.setOpen(!1, Z(th, r));
				});
			}
		};
	}, [
		s,
		r,
		i,
		d
	]);
	return o.useMemo(() => n ? {
		reference: f,
		trigger: f
	} : {}, [n, f]);
}
// ../../node_modules/@base-ui/react/floating-ui-react/hooks/useHoverInteractionSharedState.mjs
var n8 = class e {
	constructor() {
		this.pointerType = void 0, this.interactedInside = !1, this.handler = void 0, this.blockMouseMove = !0, this.performedPointerEventsMutation = !1, this.pointerEventsScopeElement = null, this.pointerEventsReferenceElement = null, this.pointerEventsFloatingElement = null, this.restTimeoutPending = !1, this.openChangeTimeout = new ud(), this.restTimeout = new ud(), this.handleCloseOptions = void 0;
	}
	static create() {
		return new e();
	}
	dispose = () => {
		this.openChangeTimeout.clear(), this.restTimeout.clear();
	};
	disposeEffect = () => this.dispose;
}, r8 = /* @__PURE__ */ new WeakMap();
function i8(e) {
	if (!e.performedPointerEventsMutation) return;
	let t = e.pointerEventsScopeElement;
	t && r8.get(t) === e && (e.pointerEventsScopeElement?.style.removeProperty("pointer-events"), e.pointerEventsReferenceElement?.style.removeProperty("pointer-events"), e.pointerEventsFloatingElement?.style.removeProperty("pointer-events"), r8.delete(t)), e.performedPointerEventsMutation = !1, e.pointerEventsScopeElement = null, e.pointerEventsReferenceElement = null, e.pointerEventsFloatingElement = null;
}
function a8(e, t) {
	let { scopeElement: n, referenceElement: r, floatingElement: i } = t, a = r8.get(n);
	a && a !== e && i8(a), i8(e), e.performedPointerEventsMutation = !0, e.pointerEventsScopeElement = n, e.pointerEventsReferenceElement = r, e.pointerEventsFloatingElement = i, r8.set(n, e), n.style.pointerEvents = "none", r.style.pointerEvents = "auto", i.style.pointerEvents = "auto";
}
function o8(e) {
	let t = e.context.dataRef.current, n = V(() => t.hoverInteractionState ?? n8.create()).current;
	return t.hoverInteractionState ||= n, cd(t.hoverInteractionState.disposeEffect), t.hoverInteractionState;
}
// ../../node_modules/@base-ui/react/floating-ui-react/hooks/useHoverFloatingInteraction.mjs
function s8(e, t = {}) {
	let { enabled: n = !0, closeDelay: r = 0, nodeId: i } = t, a = "rootStore" in e ? e.rootStore : e, s = a.useState("open"), c = a.useState("floatingElement"), l = a.useState("domReferenceElement"), { dataRef: u } = a.context, d = ly(), f = cy(), p = o8(a), m = dd(), h = J(() => hm(u.current.openEvent?.type, p.interactedInside)), g = J(() => {
		var e = u.current.openEvent?.type;
		return e?.includes("mouse") && e !== "mousedown";
	}), _ = J(() => {
		i8(p);
	});
	Y(() => {
		s || (p.pointerType = void 0, p.restTimeoutPending = !1, p.interactedInside = !1, _());
	}, [
		s,
		p,
		_
	]), o.useEffect(() => _, [_]), Y(() => {
		if (n && s && p.handleCloseOptions?.blockPointerEvents && g() && q(l) && c) {
			let e = l, t = c, n = au(c), r = d?.nodesRef.current.find((e) => e.id === f)?.context?.elements.floating;
			r && (r.style.pointerEvents = "");
			let i = p.pointerEventsScopeElement === t ? null : p.pointerEventsScopeElement, a = r === t ? null : r, o = p.handleCloseOptions?.getScope?.() ?? i ?? a ?? e.closest("[data-rootownerid]") ?? n.body;
			return a8(p, {
				scopeElement: o,
				referenceElement: e,
				floatingElement: t
			}), () => {
				_();
			};
		}
	}, [
		n,
		s,
		l,
		c,
		p,
		g,
		d,
		f,
		_
	]), o.useEffect(() => {
		if (!n) return;
		function e() {
			return !!(d && f && rv(d.nodesRef.current, f).length > 0);
		}
		function t(n) {
			d && f && !e() && m.start(0, () => {
				d.events.off("floating.closed", t), a.setOpen(!1, Z(eh, n)), d.events.emit("floating.closed", n);
			});
		}
		let o = c;
		return cg(o && Q(o, "mouseenter", function() {
			p.openChangeTimeout.clear(), m.clear(), d?.events.off("floating.closed", t), _();
		}), o && Q(o, "mouseleave", function(n) {
			if (e() && d) {
				d.events.on("floating.closed", t);
				return;
			}
			if (om(n.relatedTarget, a.context.triggerElements)) return;
			let o = u.current.floatingContext?.nodeId ?? i, s = n.relatedTarget;
			d && o && q(s) && rv(d.nodesRef.current, o, !1).some((e) => X(e.context?.elements.floating, s)) || (p.handler ? p.handler(n) : (_(), g() && !h() && function(e) {
				let t = pm(r, "close", p.pointerType), n = () => {
					a.setOpen(!1, Z(eh, e)), d?.events.emit("floating.closed", e);
				};
				t ? p.openChangeTimeout.start(t, n) : (p.openChangeTimeout.clear(), n());
			}(n)));
		}), o && Q(o, "pointerdown", function(e) {
			let t = hf(e);
			lm(t) ? p.interactedInside = t?.closest("[aria-haspopup]") != null : p.interactedInside = !1;
		}, !0), () => {
			d?.events.off("floating.closed", t);
		});
	}, [
		n,
		c,
		a,
		u,
		r,
		i,
		g,
		h,
		_,
		p,
		d,
		f,
		m
	]);
}
// ../../node_modules/@base-ui/react/floating-ui-react/hooks/useHoverReferenceInteraction.mjs
var c8 = { current: null };
function l8(e, t = {}) {
	let { enabled: n = !0, delay: r = 0, handleClose: i = null, mouseOnly: a = !1, restMs: s = 0, move: c = !0, triggerElementRef: l = c8, externalTree: u, isActiveTrigger: d = !0, getHandleCloseContext: f, isClosing: p, shouldOpen: m, guardStaleOpen: h = !1 } = t, g = "rootStore" in e ? e.rootStore : e, { dataRef: _, events: v } = g.context, y = ly(u), b = o8(g), x = o.useRef(!1), S = lg(i), C = lg(r), w = lg(s), T = lg(n), D = lg(m), O = lg(p), k = J(() => hm(_.current.openEvent?.type, b.interactedInside)), A = J(() => D.current?.() !== !1), j = J((e, t, n) => {
		let r = g.context.triggerElements;
		if (r.hasElement(t)) return !e || !X(e, t);
		if (!q(n)) return !1;
		let i = n;
		return r.hasMatchingElement((e) => X(e, i)) && (!e || !X(e, i));
	}), M = J(() => {
		b.handler &&= (au(g.select("domReferenceElement")).removeEventListener("mousemove", b.handler), void 0);
	}), N = J(() => {
		i8(b);
	});
	return d && (b.handleCloseOptions = i?.__options), o.useEffect(() => M, [M]), o.useEffect(() => {
		if (!n) return;
		function e(e) {
			e.open ? x.current = !1 : (x.current = e.reason === eh, M(), b.openChangeTimeout.clear(), b.restTimeout.clear(), b.blockMouseMove = !0, b.restTimeoutPending = !1);
		}
		return v.on("openchange", e), () => {
			v.off("openchange", e);
		};
	}, [
		n,
		v,
		b,
		M
	]), o.useEffect(() => {
		if (!n) return;
		function e(e, t = !0) {
			let n = pm(C.current, "close", b.pointerType);
			n ? b.openChangeTimeout.start(n, () => {
				g.setOpen(!1, Z(eh, e)), y?.events.emit("floating.closed", e);
			}) : t && (b.openChangeTimeout.clear(), g.setOpen(!1, Z(eh, e)), y?.events.emit("floating.closed", e));
		}
		let t = l.current ?? (d ? g.select("domReferenceElement") : null);
		if (!q(t)) return;
		function r(e) {
			if (b.openChangeTimeout.clear(), b.blockMouseMove = !1, a && !ff(b.pointerType)) return;
			let t = mm(w.current), n = pm(C.current, "open", b.pointerType), r = hf(e), i = e.currentTarget ?? null, o = g.select("domReferenceElement"), s = i;
			if (q(r) && !g.context.triggerElements.hasElement(r)) {
				for (let e of g.context.triggerElements.elements()) if (X(e, r)) {
					s = e;
					break;
				}
			}
			q(i) && q(o) && !g.context.triggerElements.hasElement(i) && X(i, o) && (s = o);
			let c = s != null && j(o, s, r), l = g.select("open"), u = O.current?.() ?? g.select("transitionStatus") === "ending", d = !l && u && x.current, f = !c && q(s) && q(o) && X(o, s) && d, p = t > 0 && !n, m = c && (l || d) || f, h = !l || c;
			m ? A() && g.setOpen(!0, Z(eh, e, s)) : p || (n ? b.openChangeTimeout.start(n, () => {
				h && A() && g.setOpen(!0, Z(eh, e, s));
			}) : h && A() && g.setOpen(!0, Z(eh, e, s)));
		}
		function i(t) {
			if (k()) {
				N();
				return;
			}
			M();
			let n = au(g.select("domReferenceElement"));
			b.restTimeout.clear(), b.restTimeoutPending = !1;
			let r = _.current.floatingContext ?? f?.();
			if (!om(t.relatedTarget, g.context.triggerElements)) {
				if (S.current && r) {
					g.select("open") || b.openChangeTimeout.clear();
					let i = l.current;
					b.handler = S.current({
						...r,
						tree: y,
						x: t.clientX,
						y: t.clientY,
						onClose() {
							N(), M(), T.current && !k() && i === g.select("domReferenceElement") && e(t, !0);
						}
					}), n.addEventListener("mousemove", b.handler), b.handler(t);
				} else b.pointerType === "touch" && X(g.select("floatingElement"), t.relatedTarget) || e(t);
			}
		}
		let o = h ? Q(t, "mouseout", function(e) {
			X(t, e.relatedTarget) || (b.openChangeTimeout.clear(), b.restTimeout.clear(), b.restTimeoutPending = !1);
		}) : void 0;
		return c ? cg(Q(t, "mousemove", r, { once: !0 }), Q(t, "mouseenter", r), Q(t, "mouseleave", i), o) : cg(Q(t, "mouseenter", r), Q(t, "mouseleave", i), o);
	}, [
		M,
		N,
		_,
		C,
		g,
		n,
		S,
		b,
		d,
		j,
		k,
		a,
		c,
		w,
		l,
		y,
		T,
		f,
		O,
		A,
		h
	]), o.useMemo(() => {
		if (!n) return;
		function e(e) {
			b.pointerType = e.pointerType;
		}
		return {
			onPointerDown: e,
			onPointerEnter: e,
			onMouseMove(e) {
				let { nativeEvent: t } = e, n = e.currentTarget, r = g.select("domReferenceElement"), i = g.select("open"), o = j(r, n, e.target);
				if (a && !ff(b.pointerType)) return;
				if (i && o && b.handleCloseOptions?.blockPointerEvents) {
					let e = g.select("floatingElement");
					if (e) {
						let t = b.handleCloseOptions?.getScope?.() ?? n.ownerDocument.body;
						a8(b, {
							scopeElement: t,
							referenceElement: n,
							floatingElement: e
						});
					}
				}
				let s = mm(w.current);
				if (i && !o || s === 0 || !o && b.restTimeoutPending && e.movementX ** 2 + e.movementY ** 2 < 2) return;
				b.restTimeout.clear();
				function c() {
					if (b.restTimeoutPending = !1, k()) return;
					let e = g.select("open");
					!b.blockMouseMove && (!e || o) && A() && g.setOpen(!0, Z(eh, t, n));
				}
				b.pointerType === "touch" ? E.flushSync(() => {
					c();
				}) : o && i ? c() : (b.restTimeoutPending = !0, b.restTimeout.start(s, c));
			}
		};
	}, [
		n,
		b,
		k,
		j,
		a,
		g,
		w,
		A
	]);
}
// ../../node_modules/@base-ui/react/floating-ui-react/safePolygon.mjs
var u8 = .1, d8 = u8 * u8, $ = .5;
function f8(e, t, n, r, i, a) {
	return r >= t != a >= t && e <= (i - n) * (t - r) / (a - r) + n;
}
function p8(e, t, n, r, i, a, o, s, c, l) {
	let u = !1;
	return f8(e, t, n, r, i, a) && (u = !u), f8(e, t, i, a, o, s) && (u = !u), f8(e, t, o, s, c, l) && (u = !u), f8(e, t, c, l, n, r) && (u = !u), u;
}
function m8(e, t, n, r, i, a) {
	return e >= Math.min(n, i) && e <= Math.max(n, i) && t >= Math.min(r, a) && t <= Math.max(r, a);
}
function h8(e = {}) {
	let { blockPointerEvents: t = !1 } = e, n = new ud(), r = ({ x: e, y: t, placement: r, elements: i, onClose: a, nodeId: o, tree: s }) => {
		let c = r?.split("-")[0], l = !1, u = null, d = null, f = typeof performance < "u" ? performance.now() : 0;
		function p(e, t) {
			let n = performance.now(), r = n - f;
			if (u === null || d === null || r === 0) return u = e, d = t, f = n, !1;
			let i = e - u, a = t - d, o = i * i + a * a, s = r * r * d8;
			return u = e, d = t, f = n, o < s;
		}
		return function(r) {
			n.clear();
			let u = i.domReference, d = i.floating;
			if (!u || !d || c == null || e == null || t == null) return;
			let { clientX: f, clientY: m } = r, h = hf(r), g = r.type === "mouseleave", _ = X(d, h), v = X(u, h);
			if (_ && (l = !0, !g)) return;
			if (v && (l = !1, !g)) {
				l = !0;
				return;
			}
			if (g && q(r.relatedTarget) && X(d, r.relatedTarget)) return;
			function y() {
				return !!(s && rv(s.nodesRef.current, o).length > 0);
			}
			function b() {
				y() || (n.clear(), a());
			}
			if (y()) return;
			let x = u.getBoundingClientRect(), S = d.getBoundingClientRect(), C = e > S.right - S.width / 2, w = t > S.bottom - S.height / 2, T = S.width > x.width, E = S.height > x.height, D = (T ? x : S).left, O = (T ? x : S).right, k = (E ? x : S).top, A = (E ? x : S).bottom;
			if (c === "top" && t >= x.bottom - 1 || c === "bottom" && t <= x.top + 1 || c === "left" && e >= x.right - 1 || c === "right" && e <= x.left + 1) {
				b();
				return;
			}
			let j = !1;
			switch (c) {
				case "top":
					j = m8(f, m, D, x.top + 1, O, S.bottom - 1);
					break;
				case "bottom":
					j = m8(f, m, D, S.top + 1, O, x.bottom - 1);
					break;
				case "left":
					j = m8(f, m, S.right - 1, A, x.left + 1, k);
					break;
				case "right": j = m8(f, m, x.right - 1, A, S.left + 1, k);
			}
			if (j) return;
			if (l && !function(e, t, n) {
				return e >= n.x && e <= n.x + n.width && t >= n.y && t <= n.y + n.height;
			}(f, m, x) || !g && p(f, m)) {
				b();
				return;
			}
			let M = !1;
			switch (c) {
				case "top": {
					let n = T ? $ / 2 : $ * 4, r = T || C ? e + n : e - n, i = T ? e - n : C ? e + n : e - n, a = t + $ + 1, o = C || T ? S.bottom - $ : S.top, s = C ? T ? S.bottom - $ : S.top : S.bottom - $;
					M = p8(f, m, r, a, i, a, S.left, o, S.right, s);
					break;
				}
				case "bottom": {
					let n = T ? $ / 2 : $ * 4, r = T || C ? e + n : e - n, i = T ? e - n : C ? e + n : e - n, a = t - $, o = C || T ? S.top + $ : S.bottom, s = C ? T ? S.top + $ : S.bottom : S.top + $;
					M = p8(f, m, r, a, i, a, S.left, o, S.right, s);
					break;
				}
				case "left": {
					let n = E ? $ / 2 : $ * 4, r = E || w ? t + n : t - n, i = E ? t - n : w ? t + n : t - n, a = e + $ + 1, o = w || E ? S.right - $ : S.left, s = w ? E ? S.right - $ : S.left : S.right - $;
					M = p8(f, m, o, S.top, s, S.bottom, a, r, a, i);
					break;
				}
				case "right": {
					let n = E ? $ / 2 : $ * 4, r = E || w ? t + n : t - n, i = E ? t - n : w ? t + n : t - n, a = e - $, o = w || E ? S.left + $ : S.right, s = w ? E ? S.left + $ : S.right : S.left + $;
					M = p8(f, m, a, r, a, i, o, S.top, s, S.bottom);
				}
			}
			M ? l || n.start(40, b) : b();
		};
	};
	return r.__options = {
		...e,
		blockPointerEvents: t
	}, r;
}
// ../../node_modules/@base-ui/react/tooltip/store/TooltipStore.mjs
var g8 = {
	...mb,
	disabled: (e) => e.disabled,
	instantType: (e) => e.instantType,
	isInstantPhase: (e) => e.isInstantPhase,
	trackCursorAxis: (e) => e.trackCursorAxis,
	disableHoverablePopup: (e) => e.disableHoverablePopup,
	lastOpenChangeReason: (e) => e.openChangeReason,
	closeOnClick: (e) => e.closeOnClick,
	closeDelay: (e) => e.closeDelay,
	adaptiveOrigin: (e) => e.adaptiveOrigin
}, _8 = class extends t6 {
	constructor(e, t, n) {
		let r = new cb();
		super(ex(e, r, t, n), tx(r), g8);
	}
	setOpen = (e, t) => {
		eb(this, e, t, { extraState: { openChangeReason: t.reason } });
	};
	cancelPendingOpen(e) {
		this.state.floatingRootContext.dispatchOpenChange(!1, Z(_m, e));
	}
};
function ex(e, t, n, r = !1) {
	return {
		...lb(t, n, r),
		disabled: !1,
		instantType: void 0,
		isInstantPhase: !1,
		trackCursorAxis: "none",
		disableHoverablePopup: !1,
		openChangeReason: null,
		closeOnClick: !0,
		closeDelay: 0,
		adaptiveOrigin: void 0,
		...e
	};
}
function tx(e) {
	return {
		popupRef: /*#__PURE__*/ o.createRef(),
		onOpenChange: void 0,
		onOpenChangeComplete: void 0,
		triggerElements: e
	};
}
// ../../node_modules/@base-ui/react/tooltip/root/TooltipRoot.mjs
var nx = rd(function(e) {
	let { disabled: t = !1, defaultOpen: n = !1, open: r, disableHoverablePopup: i = !1, trackCursorAxis: a = "none", actionsRef: s, onOpenChange: c, onOpenChangeComplete: l, handle: u, triggerId: d, defaultTriggerId: f = null, children: p } = e, m = f6((e, t) => new _8({
		open: n,
		openProp: r,
		activeTriggerId: f,
		triggerIdProp: d
	}, e, t));
	m.useControlledProp("openProp", r), m.useControlledProp("triggerIdProp", d), m.useContextCallback("onOpenChange", c), m.useContextCallback("onOpenChangeComplete", l);
	let h = m.useState("open"), g = !t && h, _ = m.useState("activeTriggerId"), v = m.useState("mounted"), y = m.useState("payload");
	m.useSyncedValues({
		trackCursorAxis: a,
		disableHoverablePopup: i,
		disabled: t
	}), nb(m, { closeOnActiveTriggerUnmount: !0 });
	let { forceUnmount: b, transitionStatus: x } = rb(g, m), S = m.useState("isInstantPhase"), C = m.useState("instantType"), E = m.useState("lastOpenChangeReason"), D = o.useRef(null);
	Y(() => {
		h && t && m.setOpen(!1, Z(_h));
	}, [
		h,
		t,
		m
	]), Y(() => {
		x === "ending" && E === "none" || x !== "ending" && S ? (C !== "delay" && (D.current = C), m.set("instantType", "delay")) : D.current !== null && (m.set("instantType", D.current), D.current = null);
	}, [
		x,
		S,
		E,
		C,
		m
	]), Y(() => {
		g && (_ ?? m.set("payload", void 0));
	}, [
		m,
		_,
		g
	]), o.useImperativeHandle(s, () => ({
		unmount: b,
		close: () => m.setOpen(!1, Z(ng))
	}), [b, m]);
	let O = g || v || !t && a !== "none";
	return /*#__PURE__*/ T(od.Provider, {
		value: m,
		children: [
			u && /*#__PURE__*/ w(p6, {
				handle: u,
				store: m
			}),
			O && /*#__PURE__*/ w(rx, {
				store: m,
				disabled: t,
				trackCursorAxis: a
			}),
			typeof p == "function" ? p({ payload: y }) : p
		]
	});
});
process.env.NODE_ENV !== "production" && (nx.displayName = "TooltipRoot");
function rx({ store: e, disabled: t, trackCursorAxis: n }) {
	let r = e.useState("floatingRootContext"), i = e2(r, {
		enabled: !t,
		referencePress: () => e.select("closeOnClick")
	}), a = gy(r, {
		enabled: !t && n !== "none",
		axis: n === "none" ? void 0 : n
	}), s = o.useMemo(() => k(a.reference, i.reference), [a.reference, i.reference]);
	return ib(e, {
		activeTriggerProps: s,
		inactiveTriggerProps: s,
		popupProps: i.floating ?? H
	}), null;
}
// ../../node_modules/@base-ui/react/internals/useBaseUiId.mjs
function ix(e) {
	return lv(e, "base-ui");
}
// ../../node_modules/@base-ui/react/tooltip/provider/TooltipProviderContext.mjs
var ax = /*#__PURE__*/ o.createContext(void 0);
process.env.NODE_ENV !== "production" && (ax.displayName = "TooltipProviderContext");
// ../../node_modules/@base-ui/react/tooltip/trigger/TooltipTrigger.mjs
var ox = "data-base-ui-tooltip-trigger";
function sx(e) {
	if ("composedPath" in e) {
		let t = e.composedPath();
		for (let e = 0; e < t.length; e += 1) {
			let n = t[e];
			if (q(n)) return n;
		}
	}
	let t = e.target;
	return q(t) ? t : null;
}
function cx(e) {
	let t = e;
	for (; t;) {
		let e = t.closest(`[${ox}]`);
		if (e) return e;
		let n = t.getRootNode();
		t = "host" in n && q(n.host) ? n.host : null;
	}
	return null;
}
var lx = id(function(e, t) {
	let { render: n, className: r, style: i, handle: a, payload: s, disabled: c, delay: l, closeOnClick: u = !0, closeDelay: d, id: f, ...p } = e, m = sd(!0), h = hb(a) ?? m;
	if (!h) throw Error(process.env.NODE_ENV === "production" ? ne(82) : "Base UI: <Tooltip.Trigger> must be either used within a <Tooltip.Root> component or provided with a handle.");
	let g = ix(f), _ = h.useState("isTriggerActive", g), v = h.useState("isOpenedByTrigger", g), y = h.useState("floatingRootContext"), b = o.useRef(null), x = d ?? 0, { registerTrigger: S, isMountedByThisTrigger: C } = tb(g, b, h, {
		payload: s,
		closeOnClick: u,
		closeDelay: x
	}), w = o.useContext(ax), { activeIdRef: T, delayRef: E, isInstantPhase: D, hasProvider: O } = sg(y, { open: v }), k = o8(y);
	h.useSyncedValue("isInstantPhase", D);
	let A = h.useState("disabled"), j = c ?? A, M = lg(j), N = h.useState("trackCursorAxis"), P = h.useState("disableHoverablePopup"), F = o.useRef(!1), I = dd(), L = o.useRef(void 0);
	function ee() {
		return O && T.current != null ? 0 : l ?? w ?? 600;
	}
	function R(e) {
		let t = b.current;
		if (!t || !e) return !1;
		let n = cx(e);
		return n !== null && n !== t && X(t, n);
	}
	let te = l8(y, {
		enabled: !j,
		mouseOnly: !0,
		move: !1,
		handleClose: !P && N !== "both" ? h8() : null,
		restMs: ee,
		delay() {
			return d == null && O ? { close: pm(E.current, "close") } : { close: x };
		},
		triggerElementRef: b,
		isActiveTrigger: _,
		isClosing: () => h.select("transitionStatus") === "ending",
		shouldOpen() {
			return !F.current;
		}
	}), z = t8(y, { enabled: !j }).reference, B = (e) => {
		let t = F.current, n = sx(e), r = function(e) {
			let t = R(e);
			return F.current = t, t && (k.openChangeTimeout.clear(), k.restTimeout.clear(), k.restTimeoutPending = !1, I.clear()), t;
		}(n), i = b.current, a = i && n && X(i, n);
		if (r && h.select("open") && h.select("lastOpenChangeReason") === "trigger-hover") h.setOpen(!1, Z(eh, e));
		else if (t && !r && a && !M.current && !h.select("open") && i && ff(L.current)) {
			let t = () => {
				F.current || M.current || h.select("open") || h.setOpen(!0, Z(eh, e, i));
			}, n = ee();
			n === 0 ? (I.clear(), t()) : I.start(n, t);
		}
	}, re = h.useState("triggerProps", C);
	return _e("button", e, {
		state: { open: v },
		ref: [
			t,
			S,
			b
		],
		props: [
			te,
			z,
			C || N !== "none" ? re : void 0,
			{
				onMouseOver(e) {
					B(e.nativeEvent);
				},
				onFocus(e) {
					R(sx(e.nativeEvent)) && e.preventBaseUIHandler();
				},
				onMouseLeave() {
					F.current = !1, I.clear(), L.current = void 0;
				},
				onPointerEnter(e) {
					L.current = e.pointerType;
				},
				onPointerDown(e) {
					L.current = e.pointerType, h.set("closeOnClick", u), u && !h.select("open") && h.cancelPendingOpen(e.nativeEvent);
				},
				onClick(e) {
					u && !h.select("open") && h.cancelPendingOpen(e.nativeEvent);
				},
				id: g,
				[am]: j ? "" : void 0,
				[ox]: j ? void 0 : ""
			},
			p
		],
		stateAttributesMapping: tm
	});
});
process.env.NODE_ENV !== "production" && (lx.displayName = "TooltipTrigger");
// ../../node_modules/@base-ui/react/tooltip/portal/TooltipPortalContext.mjs
var ux = /*#__PURE__*/ o.createContext(void 0);
process.env.NODE_ENV !== "production" && (ux.displayName = "TooltipPortalContext");
function dx() {
	let e = o.useContext(ux);
	if (e === void 0) throw Error(process.env.NODE_ENV === "production" ? ne(70) : "Base UI: <Tooltip.Portal> is missing.");
	return e;
}
// ../../node_modules/@base-ui/react/utils/FloatingPortalLite.mjs
var fx = /*#__PURE__*/ o.forwardRef(function(e, t) {
	let { children: n, container: r, className: i, render: a, style: o, ...s } = e, { node: c, renderSubtree: l } = ny({
		container: r,
		ref: t,
		componentProps: e,
		elementProps: s
	});
	return l(c ? n : null);
});
process.env.NODE_ENV !== "production" && (fx.displayName = "FloatingPortalLite");
// ../../node_modules/@base-ui/react/tooltip/portal/TooltipPortal.mjs
var px = /*#__PURE__*/ o.forwardRef(function(e, t) {
	let { keepMounted: n = !1, ...r } = e;
	return sd().useState("mounted") || n ? /*#__PURE__*/ w(ux.Provider, {
		value: n,
		children: /*#__PURE__*/ w(fx, {
			ref: t,
			...r
		})
	}) : null;
});
process.env.NODE_ENV !== "production" && (px.displayName = "TooltipPortal");
// ../../node_modules/@base-ui/react/tooltip/positioner/TooltipPositionerContext.mjs
var mx = /*#__PURE__*/ o.createContext(void 0);
process.env.NODE_ENV !== "production" && (mx.displayName = "TooltipPositionerContext");
function hx() {
	let e = o.useContext(mx);
	if (e === void 0) throw Error(process.env.NODE_ENV === "production" ? ne(71) : "Base UI: TooltipPositionerContext is missing. TooltipPositioner parts must be placed within <Tooltip.Positioner>.");
	return e;
}
// ../../node_modules/@base-ui/react/internals/direction-context/DirectionContext.mjs
var gx = /*#__PURE__*/ o.createContext(void 0);
process.env.NODE_ENV !== "production" && (gx.displayName = "DirectionContext");
function _x() {
	return o.useContext(gx)?.direction ?? "ltr";
}
// ../../node_modules/@base-ui/react/floating-ui-react/middleware/arrow.mjs
var e5 = (e) => ({
	name: "arrow",
	options: e,
	async fn(t) {
		let { x: n, y: r, placement: i, rects: a, platform: o, elements: s, middlewareData: c } = t, { element: l, padding: u = 0, offsetParent: d = "real" } = l_(e, t) || {};
		if (l == null) return {};
		let f = a1(u), p = {
			x: n,
			y: r
		}, m = h_(i), h = p_(m), g = await o.getDimensions(l), _ = m === "y", v = _ ? "top" : "left", y = _ ? "bottom" : "right", b = _ ? "clientHeight" : "clientWidth", x = a.reference[h] + a.reference[m] - p[m] - a.floating[h], S = p[m] - a.reference[m], C = d === "real" ? await o.getOffsetParent?.(l) : s.floating, w = s.floating[b] || a.floating[h];
		w && await o.isElement?.(C) || (w = s.floating[b] || a.floating[h]);
		let T = x / 2 - S / 2, E = w / 2 - g[h] / 2 - 1, D = Math.min(f[v], E), O = Math.min(f[y], E), k = D, A = w - g[h] - O, j = w / 2 - g[h] / 2 + T, M = c_(k, j, A), N = !c.arrow && d_(i) != null && j !== M && a.reference[h] / 2 - (j < k ? D : O) - g[h] / 2 < 0, P = N ? j < k ? j - k : j - A : 0;
		return {
			[m]: p[m] + P,
			data: {
				[m]: M,
				centerOffset: j - M - P,
				...N && { alignmentOffset: P }
			},
			reset: N
		};
	}
}), t5 = (e, t) => {
	let { name: n, fn: r } = e5(e);
	return {
		name: n,
		fn: r,
		options: [e, t]
	};
}, n5 = {
	name: "hide",
	async fn(e) {
		let { width: t, height: n, x: r, y: i } = e.rects.reference, a = t === 0 && n === 0 && r === 0 && i === 0, o = await e.platform.detectOverflow(e, { elementContext: "reference" });
		return { data: { referenceHidden: o.top - n >= 0 || o.right - t >= 0 || o.bottom - n >= 0 || o.left - t >= 0 || a } };
	}
}, r5 = {
	sideX: "left",
	sideY: "top"
}, i5 = "--anchor-width", a5 = "--anchor-height", o5 = "--transform-origin", s5 = "--available-width", c5 = "--available-height";
function l5(e, t, n) {
	let r = e === "inline-start" || e === "inline-end";
	return {
		top: "top",
		right: r ? n ? "inline-start" : "inline-end" : "right",
		bottom: "bottom",
		left: r ? n ? "inline-end" : "inline-start" : "left"
	}[t];
}
function u5(e, t, n) {
	let { rects: r, placement: i } = e;
	return {
		side: l5(t, u_(i), n),
		align: d_(i) || "center",
		anchor: {
			width: r.reference.width,
			height: r.reference.height
		},
		positioner: {
			width: r.floating.width,
			height: r.floating.height
		}
	};
}
function d5(e) {
	return f5(e, gb);
}
function f5(e, t) {
	let { anchor: n, positionMethod: r = "absolute", side: i = "bottom", sideOffset: a = 0, align: s = "center", alignOffset: c = 0, collisionBoundary: l, collisionPadding: u = 5, sticky: d = !1, arrowPadding: f = 5, disableAnchorTracking: p = !1, inline: m, keepMounted: h = !1, floatingRootContext: g, mounted: _, collisionAvoidance: v, shift: y, nodeId: b, adaptiveOrigin: x, lazyFlip: S = !1, externalTree: C } = e, [w, T] = o.useState(null);
	!_ && w !== null && T(null);
	let E = v.side || "flip", D = v.align || "flip", O = v.fallbackAxisSide || "end", k = y?.crossAxis ?? !1, A = y?.rootBoundary, j = typeof n == "function" ? n : void 0, M = J(j), N = j ? M : n, P = lg(n), F = lg(_), I = _x() === "rtl", L = w || {
		top: "top",
		right: "right",
		bottom: "bottom",
		left: "left",
		"inline-end": I ? "left" : "right",
		"inline-start": I ? "right" : "left"
	}[i], ee = s === "center" ? L : `${L}-${s}`, R = u;
	typeof R == "number" ? R = {
		top: R,
		right: R,
		bottom: R,
		left: R
	} : R &&= {
		top: R.top || 0,
		right: R.right || 0,
		bottom: R.bottom || 0,
		left: R.left || 0
	};
	let te = +(i === "bottom"), z = +(i === "top"), B = +(i === "right"), ne = +(i === "left"), re = {
		boundary: l === "clipping-ancestors" ? "clippingAncestors" : l,
		padding: R
	}, V = o.useRef(null), ie = lg(a), ae = lg(c), oe = typeof a == "function" ? 0 : a, se = typeof c == "function" ? 0 : c, ce = [];
	m && ce.push(m), ce.push(l3((e) => {
		let t = u5(e, i, I), n = typeof ie.current == "function" ? ie.current(t) : ie.current, r = typeof ae.current == "function" ? ae.current(t) : ae.current;
		return {
			mainAxis: n,
			crossAxis: r,
			alignmentAxis: r
		};
	}, [
		oe,
		se,
		I,
		i
	]));
	let le = D === "none" && E !== "shift", ue = !le && (d || k || E === "shift"), de = E === "none" ? null : f3({
		...re,
		padding: {
			top: R.top + 1 + te,
			right: R.right + 1 + ne,
			bottom: R.bottom + 1 + z,
			left: R.left + 1 + B
		},
		mainAxis: !k && E === "flip",
		crossAxis: D === "flip" && "alignment",
		fallbackAxisSideDirection: O
	}), fe = le ? null : u3({
		...re,
		rootBoundary: A,
		mainAxis: D !== "none",
		crossAxis: ue,
		limiter: d || k ? void 0 : d3((e) => {
			if (!V.current) return {};
			let { width: t, height: n } = V.current.getBoundingClientRect(), r = m_(u_(e.placement)), i = r === "y" ? t : n, a = r === "y" ? R.left + R.right : R.top + R.bottom;
			return { offset: i / 2 + a / 2 };
		})
	}, [
		re,
		d,
		k,
		A,
		R,
		D
	]);
	E === "shift" || D === "shift" || s === "center" ? ce.push(fe, de) : ce.push(de, fe), ce.push(p3({
		...re,
		apply({ elements: { floating: e }, availableWidth: t, availableHeight: n, rects: r }) {
			if (!F.current) return;
			let i = e.style;
			i.setProperty(s5, `${t}px`), i.setProperty(c5, `${n}px`);
			let a = uc(e).devicePixelRatio || 1, { x: o, y: s, width: c, height: l } = r.reference, u = (Math.round((o + c) * a) - Math.round(o * a)) / a, d = (Math.round((s + l) * a) - Math.round(s * a)) / a;
			i.setProperty(i5, `${u}px`), i.setProperty(a5, `${d}px`);
		}
	}), t5((e) => ({
		element: V.current || au(e.elements.floating).createElement("div"),
		padding: V.current ? f : 0,
		offsetParent: "floating"
	}), [f]), {
		name: "transformOrigin",
		fn(e) {
			let { elements: { floating: t }, middlewareData: n, placement: r, platform: o, rects: s, y: c } = e, l = u_(r), u = d_(r), d = m_(l) === "y", f = V.current, p = typeof a == "function" ? a(u5(e, i, I)) : a, m;
			m = !f && u && Math.abs(d ? n.shift?.x || 0 : n.shift?.y || 0) <= 1 ? u === "start" === (d && o.isRTL?.(t) === !0) ? "100%" : "0%" : `${(d ? n.arrow?.x || 0 : n.arrow?.y || 0) + (d ? f?.clientWidth || 0 : f?.clientHeight || 0) / 2}px`;
			let h = l === "top" || l === "left" ? `calc(100% + ${p}px)` : `${-p}px`;
			return ue && d && Math.abs(n.shift?.y || 0) > p && (h = `${s.reference.y + s.reference.height / 2 - c}px`), t.style.setProperty(o5, d ? `${m} ${h}` : `${h} ${m}`), {};
		}
	}, n5, x), Y(() => {
		!_ && g && g.update({
			referenceElement: null,
			floatingElement: null,
			domReferenceElement: null,
			positionReference: null
		});
	}, [_, g]);
	let pe = o.useMemo(() => ({
		ancestorScroll: !p,
		elementResize: !p && typeof ResizeObserver < "u",
		layoutShift: !p && typeof IntersectionObserver < "u"
	}), [p]), { refs: me, elements: H, x: he, y: ge, middlewareData: _e, update: et, placement: tt, context: nt, isPositioned: rt, floatingStyles: it } = t({
		rootContext: g,
		open: h ? _ : void 0,
		placement: ee,
		middleware: ce,
		strategy: r,
		whileElementsMounted: h ? void 0 : (...e) => m4(...e, pe),
		nodeId: b,
		externalTree: C
	}), { sideX: at, sideY: ot } = _e.adaptiveOrigin || r5, st = rt ? r : "fixed", ct = o.useMemo(() => {
		let e;
		return e = rt ? x ? {
			position: st,
			[at]: he,
			[ot]: ge
		} : {
			...it,
			position: st
		} : {
			position: st,
			top: 0,
			left: 0
		}, e[s5] = "100vw", e[c5] = "100vh", rt || (e.opacity = 0), e;
	}, [
		x,
		st,
		at,
		he,
		ot,
		ge,
		it,
		rt
	]), lt = o.useRef(null);
	Y(() => {
		if (!_) return;
		let e = P.current, t = typeof e == "function" ? e() : e, n = (p5(t) ? t.current : t) || null;
		n !== lt.current && (me.setPositionReference(n), lt.current = n);
	}, [
		_,
		me,
		N,
		P
	]), o.useEffect(() => {
		if (!_) return;
		let e = P.current;
		typeof e != "function" && p5(e) && e.current !== lt.current && (me.setPositionReference(e.current), lt.current = e.current);
	}, [
		_,
		me,
		N,
		P
	]), o.useEffect(() => {
		if (h && _ && H.reference && H.floating) return m4(H.reference, H.floating, et, pe);
	}, [
		h,
		_,
		H,
		et,
		pe
	]);
	let ut = u_(tt), dt = l5(i, ut, I), ft = d_(tt) || "center", pt = !!_e.hide?.referenceHidden;
	Y(() => {
		S && _ && rt && ut !== L && T(ut);
	}, [
		S,
		_,
		rt,
		ut,
		L
	]);
	let mt = o.useMemo(() => ({
		position: "absolute",
		top: _e.arrow?.y,
		left: _e.arrow?.x
	}), [_e.arrow]), ht = _e.arrow?.centerOffset !== 0;
	return o.useMemo(() => ({
		positionerStyles: ct,
		arrowStyles: mt,
		arrowRef: V,
		arrowUncentered: ht,
		side: dt,
		align: ft,
		physicalSide: ut,
		anchorHidden: pt,
		refs: me,
		context: nt,
		isPositioned: rt,
		update: et
	}), [
		ct,
		mt,
		V,
		ht,
		dt,
		ft,
		ut,
		pt,
		me,
		nt,
		rt,
		et
	]);
}
function p5(e) {
	return e != null && "current" in e;
}
// ../../node_modules/@base-ui/react/internals/getDisabledMountTransitionStyles.mjs
function m5(e) {
	return e === "starting" ? uv : H;
}
// ../../node_modules/@base-ui/react/utils/usePositioner.mjs
function h5(e, t, { styles: n, transitionStatus: r, props: i, refs: a, hidden: o, inert: s = !1 }) {
	let c = { ...n };
	return s && (c.pointerEvents = "none"), _e("div", e, {
		state: t,
		ref: a,
		props: [
			{
				role: "presentation",
				hidden: o,
				style: c
			},
			m5(r),
			i
		],
		stateAttributesMapping: rm
	});
}
// ../../node_modules/@base-ui/react/tooltip/positioner/TooltipPositioner.mjs
var g5 = /*#__PURE__*/ o.forwardRef(function(e, t) {
	let { render: n, className: r, anchor: i, positionMethod: a = "absolute", side: s = "top", align: c = "center", sideOffset: l = 0, alignOffset: u = 0, collisionBoundary: d = "clipping-ancestors", collisionPadding: f = 5, arrowPadding: p = 5, sticky: m = !1, disableAnchorTracking: h = !1, collisionAvoidance: g = hv, style: _, ...v } = e, y = sd(), b = dx(), x = y.useState("open"), S = y.useState("mounted"), C = y.useState("trackCursorAxis"), T = y.useState("disableHoverablePopup"), E = y.useState("floatingRootContext"), D = y.useState("instantType"), O = y.useState("transitionStatus"), k = d5({
		anchor: i,
		positionMethod: a,
		floatingRootContext: E,
		mounted: S,
		side: s,
		sideOffset: l,
		align: c,
		alignOffset: u,
		collisionBoundary: d,
		collisionPadding: f,
		sticky: m,
		arrowPadding: p,
		disableAnchorTracking: h,
		keepMounted: b,
		collisionAvoidance: g,
		adaptiveOrigin: y.useState("adaptiveOrigin")
	}), A = h5(e, o.useMemo(() => ({
		open: x,
		side: k.side,
		align: k.align,
		anchorHidden: k.anchorHidden,
		instant: C === "none" ? D : "tracking-cursor"
	}), [
		x,
		k.side,
		k.align,
		k.anchorHidden,
		C,
		D
	]), {
		styles: k.positionerStyles,
		transitionStatus: O,
		props: v,
		refs: [t, y.useStateSetter("positionerElement")],
		hidden: !S,
		inert: !x || C === "both" || T
	});
	return /*#__PURE__*/ w(mx.Provider, {
		value: k,
		children: A
	});
});
process.env.NODE_ENV !== "production" && (g5.displayName = "TooltipPositioner");
// ../../node_modules/@base-ui/react/tooltip/popup/TooltipPopup.mjs
var _5 = /*#__PURE__*/ o.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, ...a } = e, o = sd(), { side: s, align: c } = hx(), l = o.useState("open"), u = o.useState("instantType"), d = o.useState("transitionStatus"), f = o.useState("popupProps"), p = o.useState("floatingRootContext"), m = o.useState("disabled"), h = o.useState("closeDelay");
	l6({
		open: l,
		ref: o.context.popupRef,
		onComplete() {
			l && o.context.onOpenChangeComplete?.(!0);
		}
	}), s8(p, {
		enabled: !m,
		closeDelay: h
	});
	let g = o.useStateSetter("popupElement");
	return _e("div", e, {
		state: {
			open: l,
			side: s,
			align: c,
			instant: u,
			transitionStatus: d
		},
		ref: [
			t,
			o.context.popupRef,
			g
		],
		props: [
			u6,
			f,
			m5(d),
			a
		],
		stateAttributesMapping: im
	});
});
process.env.NODE_ENV !== "production" && (_5.displayName = "TooltipPopup");
// ../ui-foundation/src/lib/PortalContainerContext.tsx
var e7 = l(null);
function t7({ portalContainer: e, children: t }) {
	return /* @__PURE__ */ w(e7.Provider, {
		value: e,
		children: t
	});
}
function n7() {
	return m(e7);
}
// ../ui-foundation/src/lib/HoverTooltip.tsx
var r7 = 8, i7 = 12, a7 = 0, o7 = 0, s7 = "(any-hover: hover)", c7 = "pc:hover-tooltip-dismiss", l7 = () => {
	typeof document < "u" && document.dispatchEvent(new Event(c7));
}, u7 = (e) => {
	if (typeof e != "string") return;
	let t = e.trim();
	return t.length > 0 ? t : void 0;
}, d7;
function f7() {
	if (typeof window < "u" && typeof window.matchMedia == "function") return d7 ??= window.matchMedia(s7);
}
var p7 = /* @__PURE__ */ new Set(), m7 = null, h7 = () => {
	for (let e of p7) e();
};
function g7(e) {
	let t = f7();
	return t ? (p7.size || (typeof t.addEventListener == "function" ? t.addEventListener("change", h7) : (m7 = t.onchange, t.onchange = h7)), p7.add(e), () => {
		p7.delete(e), p7.size || (typeof t.removeEventListener == "function" ? t.removeEventListener("change", h7) : t.onchange === h7 && (t.onchange = m7), m7 = null, d7 = void 0);
	}) : () => void 0;
}
var _7 = () => f7()?.matches ?? !0, e9 = () => !0, t9 = (e, t) => {
	if (!e) return t;
	let n = new Set(e.split(/\s+/).filter(Boolean));
	return n.add(t), Array.from(n).join(" ");
};
function n9({ children: e, label: t, placement: n = "bottom", positionMode: r = "anchor", cursorPoint: i = null, offset: a = i7, disabled: o = !1, lockVisible: s = !1, portalContainer: l = null }) {
	let u = gu(), d = u7(t), m = C(g7, _7, e9), h = u && !o && !!d && m, S = _(), [E, D] = x(null), [O, k] = x("hidden"), A = O !== "hidden", j = O === "visible", [M, N] = x(null), P = b(null), F = b(!1), I = b(!1), L = b(null), ee = b(null), R = b(null), te = b(null), z = p(() => {
		te.current &&= (document.removeEventListener(c7, te.current), null);
	}, []), B = p(() => {
		L.current !== null && (window.clearTimeout(L.current), L.current = null);
	}, []), ne = p(() => {
		ee.current !== null && (window.clearTimeout(ee.current), ee.current = null);
	}, []), re = p(() => {
		R.current !== null && (window.cancelAnimationFrame(R.current), R.current = null);
	}, []), V = p(() => {
		typeof window < "u" && (z(), B(), ne(), re());
	}, [
		re,
		ne,
		B,
		z
	]), ie = p((e = 0) => {
		typeof window > "u" ? k("hidden") : (B(), re(), ne(), ee.current = window.setTimeout(() => {
			z(), k((e) => e === "hidden" ? "hidden" : "closing"), ee.current = null;
		}, e));
	}, [
		re,
		ne,
		B,
		z
	]), ae = p((e = 0) => {
		s || ie(e);
	}, [s, ie]), oe = p(({ respectLockVisible: e = !1 } = {}) => {
		e && s || (V(), F.current = !1, I.current = !1, k("hidden"), D(null), P.current = null, N(null));
	}, [V, s]), se = p((e = 0) => {
		h && (typeof window > "u" ? k("visible") : (ne(), B(), re(), te.current || (te.current = () => {
			F.current = !1, I.current = !1, ie();
		}, document.addEventListener(c7, te.current)), L.current = window.setTimeout(() => {
			k((e) => e === "visible" ? "visible" : "opening"), R.current = window.requestAnimationFrame(() => {
				k("visible"), R.current = null;
			}), L.current = null;
		}, e)));
	}, [
		re,
		ne,
		B,
		ie,
		h
	]);
	g(() => () => {
		V();
	}, [V]), g(() => {
		h || (V(), k("hidden"), D(null), F.current = !1, I.current = !1, N(null));
	}, [V, h]), v(() => {
		if (!j) return;
		let e = (e) => {
			e.key === "Escape" && oe({ respectLockVisible: !0 });
		};
		return document.addEventListener("keydown", e), () => {
			document.removeEventListener("keydown", e);
		};
	}, [oe, j]), g(() => {
		s ? (ne(), (A || j) && k("visible")) : j && (F.current || I.current || ie());
	}, [
		ne,
		A,
		j,
		s,
		ie
	]);
	let ce = pu(), le = n7(), ue = l ?? le, de = typeof document > "u" ? null : ue ?? ce ?? document.body, fe = y(() => {
		let e = i ?? M;
		if (r === "cursor" && e) return {
			contextElement: E ?? void 0,
			getBoundingClientRect: () => new DOMRect(e.x, e.y, 0, 0)
		};
	}, [
		E,
		M,
		i,
		r
	]);
	if (!f(e)) return e;
	let pe = e, me = pe.props, H = r === "cursor" && i === null, he = (e) => {
		if (me.onMouseEnter?.(e), !e.defaultPrevented) {
			if (F.current = !0, D(e.currentTarget), H) {
				let t = {
					x: e.clientX,
					y: e.clientY
				};
				P.current = t, N(t);
			}
			se(a7);
		}
	}, ge = (e) => {
		if (me.onMouseMove?.(e), !e.defaultPrevented) {
			if (F.current = !0, E || D(e.currentTarget), H) {
				let t = {
					x: e.clientX,
					y: e.clientY
				};
				P.current = t, N(t);
			}
			j || se(a7);
		}
	}, _e = (e) => {
		me.onMouseLeave?.(e), F.current = !1, I.current || ae(o7);
	}, et = (e) => {
		if (me.onFocus?.(e), e.defaultPrevented) return;
		let t = e.currentTarget;
		(typeof t.matches != "function" || t.matches(":focus-visible")) && (D(t), I.current = !0, P.current = null, N(null), se());
	}, tt = (e) => {
		me.onBlur?.(e), I.current = !1, ae();
	}, nt = j ? t9(me["aria-describedby"], S) : me["aria-describedby"], rt = c(pe, {
		onMouseEnter: he,
		onMouseMove: ge,
		onMouseLeave: _e,
		onFocus: et,
		onBlur: tt,
		"aria-describedby": nt
	});
	return /* @__PURE__ */ T(nx, {
		open: O === "visible" || O === "opening",
		onOpenChangeComplete: (e) => {
			e || O !== "closing" || (k("hidden"), D(null), P.current = null, N(null));
		},
		disabled: !h,
		disableHoverablePopup: !0,
		onOpenChange: (e, t) => {
			e ? se() : s ? t.cancel() : t.reason === "escape-key" ? oe() : ae(o7);
		},
		children: [/* @__PURE__ */ w(lx, {
			render: rt,
			disabled: !h,
			closeOnClick: !1,
			delay: a7,
			closeDelay: o7
		}), A && de && /* @__PURE__ */ w(px, {
			container: de,
			keepMounted: !0,
			children: /* @__PURE__ */ w(g5, {
				anchor: fe ?? E,
				positionMethod: "fixed",
				side: n,
				sideOffset: a,
				collisionBoundary: ue ?? [],
				collisionPadding: r7,
				className: "pointer-events-none z-[2200]",
				children: /* @__PURE__ */ w(_5, {
					id: S,
					role: "tooltip",
					"data-pc-ui": "",
					"data-placement": n,
					className: U("pc-popup-motion", "max-w-[min(var(--available-width),calc(100vw-16px))] whitespace-normal rounded-[var(--pc-radius-md)] px-3 py-1.5 text-sm leading-5 font-medium", "[background:var(--pc-resolved-theme-action-background)] text-[var(--pc-color-foreground-inverted)]"),
					children: d
				})
			})
		})]
	});
}
// ../ui-foundation/src/lib/icons/LoaderIcon.tsx
function r9({ className: e, ...t } = {}) {
	let n = t["data-slot"];
	return /* @__PURE__ */ w("span", {
		"data-pc-ui": "",
		...t,
		"aria-hidden": "true",
		"data-slot": typeof n == "string" ? n : "loader-icon",
		className: fa("inline-flex h-4 w-4 align-middle text-current", e),
		children: /* @__PURE__ */ w(gs, {
			focusable: "false",
			className: "h-full w-full motion-safe:animate-spin motion-reduce:animate-none"
		})
	});
}
// ../ui-foundation/src/lib/LoadingIndicator.tsx
var i9 = 220, a9 = {
	xs: "text-xs",
	sm: "text-sm",
	md: "text-base",
	lg: "text-lg",
	xl: "text-xl",
	fill: "text-base"
}, o9 = {
	xs: "h-3 w-3",
	sm: "h-4 w-4",
	md: "h-5 w-5",
	lg: "h-8 w-8",
	xl: "h-16 w-16",
	fill: "h-full w-full"
}, s9 = {
	current: "text-current",
	muted: "text-[var(--pc-color-foreground-muted,var(--pc-resolved-theme-foreground))]",
	accent: "text-[var(--pc-resolved-theme-action-background,var(--pc-resolved-theme-foreground))]",
	inverted: "text-[var(--pc-text-inverted-80,var(--pc-resolved-theme-surface))]"
};
function c9({ label: e, showLabel: t = !1, size: n = "sm", tone: r = "current", fadeInMs: i = i9, className: a, iconSlot: o, style: s, ...c }) {
	let l = !!e, u = Math.max(0, i), d = u > 0, f = d ? {
		...s,
		"--pc-loading-indicator-fade-in-ms": `${String(u)}ms`
	} : s;
	return /* @__PURE__ */ T("span", {
		"data-pc-ui": "",
		...c,
		"data-slot": "loading-indicator",
		role: l ? "status" : void 0,
		"aria-label": l ? e : void 0,
		"aria-live": l ? "polite" : void 0,
		"aria-hidden": l ? void 0 : "true",
		style: f,
		className: fa(U("inline-flex shrink-0 items-center justify-center gap-2 align-middle", a9[n], s9[r], d ? ["motion-safe:animate-[pc-loading-indicator-fade-in_var(--pc-loading-indicator-fade-in-ms)_ease-out_both]", "motion-reduce:animate-none"] : "opacity-100"), a),
		children: [/* @__PURE__ */ w(r9, {
			className: o9[n],
			"data-slot": o
		}), e ? /* @__PURE__ */ w("span", {
			"data-pc-ui": "",
			"data-slot": "loading-indicator-label",
			className: t ? void 0 : "sr-only",
			children: e
		}) : null]
	});
}
// ../ui-foundation/src/lib/colourContrast.ts
var l9 = ({ r: e, g: t, b: n }) => {
	let r = (e) => {
		let t = e / 255;
		return t <= .03928 ? t / 12.92 : ((t + .055) / 1.055) ** 2.4;
	}, i = r(e), a = r(t), o = r(n);
	return .2126 * i + .7152 * a + .0722 * o;
}, u9 = (e, t) => {
	let [, n, r] = a.from({
		space: i,
		coords: [
			e.r / 255,
			e.g / 255,
			e.b / 255
		]
	}), o = n ?? 0, s = (e) => {
		let t = (t) => i.from({
			space: a,
			coords: [
				e,
				t,
				r ?? 0
			]
		}).map((e) => (e ?? 0) * 255), n = t(o);
		if (n.some((e) => e < 0 || e > 255)) {
			let e = 0, r = o;
			n = t(e);
			for (let i = 0; i < 10; i++) {
				let i = (e + r) / 2, a = t(i);
				a.every((e) => e >= 0 && e <= 255) ? (e = i, n = a) : r = i;
			}
		}
		let [s, c, l] = n.map((e) => Math.min(255, Math.max(0, e)));
		return {
			r: s,
			g: c,
			b: l
		};
	}, c = 0, l = 1;
	for (let e = 0; e < 14; e++) {
		let e = (c + l) / 2;
		l9(s(e)) < t ? c = e : l = e;
	}
	return s(t >= l9(e) ? l : c);
}, d9 = (e, t, n, r) => {
	let i = l9(e), a = t.map(l9), o = (e, t) => (Math.max(e, t) + .05) / (Math.min(e, t) + .05);
	if (a.every((e) => o(i, e) >= n)) return e;
	let s = Math.min(...a), c = Math.max(...a), l = (c + .05) * n - .05, u = (s + .05) / n - .05, d = (s + .05) * n - .05, f = (c + .05) / n - .05, p = [
		r ? l : u,
		r ? u : l,
		d <= f ? Math.max(d, Math.min(f, i)) : NaN
	].find((e) => e >= 0 && e <= 1 && a.every((t) => o(e, t) >= n - 1e-5));
	if (p === void 0) {
		let e = (e) => Math.min(...a.map((t) => o(e, t)));
		p = [
			0,
			1,
			Math.sqrt((s + .05) * (c + .05)) - .05
		].reduce((t, n) => e(n) > e(t) ? n : t, +!!r);
	}
	return u9(e, p);
}, f9 = (e, t) => {
	if (typeof e.getPropertyValue == "function") {
		let n = e.getPropertyValue(t);
		if (typeof n == "string" && n.length > 0) return n;
	}
	let n = e[t];
	return typeof n == "string" ? n : "";
}, p9 = (e, t) => !e || e.a < .95 && !t?.allowTransparent || e.a <= .01 ? null : {
	r: e.r * 255,
	g: e.g * 255,
	b: e.b * 255,
	alpha: e.a
}, m9 = (t, n) => typeof t == "string" ? p9(e(t), n) : null, h9 = (e, t) => {
	let n = e.alpha + t.alpha * (1 - e.alpha);
	return n <= 0 ? {
		r: 0,
		g: 0,
		b: 0,
		alpha: 0
	} : {
		r: (e.r * e.alpha + t.r * t.alpha * (1 - e.alpha)) / n,
		g: (e.g * e.alpha + t.g * t.alpha * (1 - e.alpha)) / n,
		b: (e.b * e.alpha + t.b * t.alpha * (1 - e.alpha)) / n,
		alpha: n
	};
}, g9 = (e, t) => {
	if (!e) return null;
	if (e.alpha >= .999) return e;
	let n = t();
	return n ? h9(e, n) : e;
}, _9 = (e, t, n, r, i) => {
	if (typeof window > "u") return null;
	let a = e.ownerDocument, o = a.defaultView;
	if (!o) return null;
	let s = a.createElement("div");
	s.setAttribute("aria-hidden", "true"), s.style.position = "absolute", s.style.pointerEvents = "none", s.style.opacity = "0", s.style.inset = "0", s.style.backgroundColor = "transparent", i && (s.style.colorScheme = i), s.style.color = "inherit", s.style[n] = `var(${t})`, e.appendChild(s);
	let c = f9(o.getComputedStyle(s), n);
	return s.remove(), g9(m9(c, { allowTransparent: !0 }), () => r?.(e.parentElement) ?? null);
}, eS = (e) => {
	let t = e.match(/#[\da-f]{3,8}|(?:rgba?|hsla?|hwb|(?:ok)?lab|(?:ok)?lch|color)\([^)]*\)/gi);
	if (!t) return null;
	for (let e of t) {
		let t = m9(e);
		if (t) return t;
	}
	return null;
}, tS = (e) => {
	let t = e.assignedSlot ?? e.parentElement;
	if (t) return t;
	let n = e.getRootNode(), r = e.ownerDocument.defaultView;
	return r && n instanceof r.ShadowRoot && n.host instanceof r.HTMLElement ? n.host : null;
}, nS = (e, t = (e) => e.parentElement) => {
	if (typeof window > "u" || !e) return null;
	let n = e.ownerDocument.defaultView;
	if (!n) return null;
	let r = (e) => {
		if (!e) return null;
		let i = n.getComputedStyle(e), a = m9(f9(i, "backgroundColor"), { allowTransparent: !0 });
		if (a) return g9(a, () => r(t(e)));
		let o = f9(i, "backgroundImage");
		if (o && o !== "none") {
			let n = eS(o);
			if (n) return g9(n, () => r(t(e)));
		}
		return r(t(e));
	};
	return r(e);
}, rS = (t, n) => {
	if (typeof window > "u") return null;
	let r = t.ownerDocument.defaultView;
	if (!r) return null;
	let i = /* @__PURE__ */ new Set(), a = t;
	for (; a;) {
		let t = r.getComputedStyle(a), o = f9(t, n).trim();
		if (!o) {
			a = a.parentElement;
			continue;
		}
		let s = e(o), c = p9(s, { allowTransparent: !0 });
		if (c) {
			let e = a.parentElement;
			return g9(c, () => nS(e));
		}
		if (!s) {
			let e = o.startsWith("light-dark(transparent,") && f9(t, "color-scheme") === "light";
			if (!e || !i.has(o)) {
				let t = _9(a, n, "backgroundColor", nS);
				if (t) return t;
				e && i.add(o);
			}
		}
		a = a.parentElement;
	}
	return null;
}, iS = Math.sqrt(1.05 * .05) - .05, aS = (e) => e ? l9(e) < iS : !1, oS = (e, t, n) => {
	let r = _9(e, t, "backgroundColor", () => nS(e), n);
	if (r) return aS(r) ? "#ffffff" : "#000000";
}, sS = ({ r: e, g: t, b: n }) => `rgb(${[
	e,
	t,
	n
].map((e) => e.toFixed(2)).join(" ")})`, cS = "--pc-color-input-background, var(--pc-palette-input-background, var(--pc-resolved-theme-surface))", lS = (e, t, n) => {
	let r = e.parentElement, i = e.ownerDocument.defaultView;
	if (!r || !t || !i) return {};
	let a = nS(r), o = nS(e), s = i.getComputedStyle(t), c = e.ownerDocument.createElement("span");
	c.className = "pc-ui__field", c.setAttribute("aria-hidden", "true"), c.style.cssText = "display:none;color:inherit", r.append(c);
	try {
		let r = (r, l) => {
			if (e.style.getPropertyValue(`--pc-color-input-${r}`)) return;
			let u = `--_pc-explicit-input-${r}`;
			c.style.backgroundColor = `var(${l})`, c.style.borderColor = `var(--pc-color-input-${r}, var(--pc-color-input-border, var(--pc-color-border)))`;
			let d = i.getComputedStyle(c), f = s.getPropertyValue(u).trim(), p = d.getPropertyValue(u).trim();
			if (f && f !== p) return;
			let m = g9(m9(d.backgroundColor, { allowTransparent: !0 }), () => a) ?? a;
			if (!m) return;
			let h = g9(m9(d.borderTopColor, { allowTransparent: !0 }), () => m) ?? m, g = _9(t, l, "backgroundColor", () => o, n);
			if (!g) return;
			let [_, v] = [l9(h), l9(m)], y = (Math.max(_, v) + .05) / (Math.min(_, v) + .05);
			return sS(d9(g, [g], y, aS(g)));
		};
		return {
			border: r("border", cS),
			borderHover: r("border-hover", `--pc-color-input-background-hover, var(${cS})`)
		};
	} finally {
		c.remove();
	}
}, uS = (e, t, n, r) => {
	let i = nS(e);
	if (!i) return;
	let a = _9(e, "--pc-color-input-error-foreground", "color", () => i, t);
	if (!a) return;
	let o = n && _9(n, "--pc-color-input-invalid-background", "backgroundColor", () => i, t), s = [i];
	r.useDefaultHighlight && s.push(h9({
		r: 255,
		g: 255,
		b: 255,
		alpha: (1 - .96 * .99) * .8
	}, i));
	let c = o ? [...s, o] : s, l = t === "dark", u = l ? 1.05 / (Math.max(...s.map(l9)) + .05) : (Math.min(...s.map(l9)) + .05) / .05, d = d9(a, s, Math.min(4.58, Math.max(4.5, u)), l), f = d9(r.branded ? d : a, c, r.branded ? 3.05 : 3.2, l);
	return {
		text: sS(d),
		border: sS(f)
	};
}, dS = (t, n) => {
	let r = e(n);
	if (!r || r.a === 1) return null;
	let i = () => _9(t, "--pc-resolved-theme-background", "backgroundColor"), a = nS(tS(t), tS), o = a ? g9(a, i) : i();
	if (!o) return null;
	let s = p9(r, { allowTransparent: !0 });
	return aS(s ? h9(s, o) : o) ? "dark" : "default";
}, fS = (t) => {
	let n = e(t);
	return n?.a === 1 ? aS(p9(n)) ? "dark" : "default" : null;
}, pS = (e, t) => {
	if (!e) return "default";
	let n = t?.tokenName, r = () => n === null ? null : rS(e, n ?? "--pc-resolved-theme-surface");
	return aS(t?.preferRenderedSurface ? nS(e, tS) ?? r() : r() ?? nS(e)) ? "dark" : "default";
}, mS = l("outline");
mS.Provider;
function hS(e, t) {
	let n = m(mS);
	return n === "force-ghost" ? {
		variant: e,
		appearance: "ghost"
	} : n === "secondary" && t === "outline" ? {
		variant: "neutral",
		appearance: "solid"
	} : {
		variant: e,
		appearance: t
	};
}
// ../ui-foundation/src/lib/controlTokenPrimitives.ts
var gS = U("[--pc-resolved-control-state-text:initial]", "[--pc-resolved-control-state-text-default:var(--pc-resolved-theme-supporting-foreground,var(--pc-resolved-theme-foreground))]", "[--pc-color-control-background:var(--pc-color-button-background,var(--pc-resolved-theme-surface))]", "[--pc-color-control-foreground:var(--pc-internal-control-state-text,var(--pc-resolved-control-state-text,var(--pc-color-button-foreground,var(--pc-resolved-theme-foreground))))]", "[--pc-color-control-border:var(--pc-color-button-border,var(--pc-color-transparent,var(--pc-internal-cashier-transparent-fallback)))]", "[--pc-color-control-outline:var(--pc-color-button-outline,var(--pc-color-transparent,var(--pc-internal-cashier-transparent-fallback)))]", "[--pc-color-control-background-hover:var(--pc-color-button-background-hover,var(--pc-color-depth-2,var(--pc-palette-inset-background)))]", "[--pc-color-control-background-active:var(--pc-color-button-background-active,var(--pc-context-control-pressed,var(--pc-palette-strong-surface,var(--pc-color-depth-3,var(--pc-palette-strong-selection-background)))))]", "[--pc-color-control-background-disabled:var(--pc-color-button-background-disabled,initial)]", "[--pc-color-control-foreground-disabled:var(--pc-color-button-foreground-disabled,initial)]"), _S = U(gS, "[--pc-color-control-background:var(--pc-color-button-background,var(--pc-color-input-background,var(--pc-palette-input-background,var(--pc-resolved-theme-surface))))]", "[--pc-color-control-foreground:var(--pc-color-button-foreground,var(--pc-color-input-foreground,var(--pc-resolved-theme-foreground)))]"), eC = {
	"3xs": "text-[length:var(--pc-font-button-size,0.625rem)] leading-[var(--pc-font-button-line-height,0.75rem)] [--pc-resolved-button-gap:0.125rem] min-h-[var(--pc-size-button-height,1rem)] px-[var(--pc-space-button-padding-x,0.25rem)] py-[var(--pc-space-button-padding-y,0.0625rem)] [&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,0.625rem)]",
	"2xs": "text-[length:var(--pc-font-button-size,0.6875rem)] leading-[var(--pc-font-button-line-height,0.875rem)] [--pc-resolved-button-gap:0.125rem] min-h-[var(--pc-size-button-height,1.25rem)] px-[var(--pc-space-button-padding-x,0.375rem)] py-[var(--pc-space-button-padding-y,0.125rem)] [&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,0.75rem)]",
	xs: "text-[length:var(--pc-font-button-size,0.75rem)] leading-[var(--pc-font-button-line-height,1rem)] [--pc-resolved-button-gap:0.25rem] min-h-[var(--pc-size-button-height,1.5rem)] px-[var(--pc-space-button-padding-x,0.625rem)] py-[var(--pc-space-button-padding-y,0.1875rem)] [&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,0.75rem)]",
	sm: "text-[length:var(--pc-font-button-size,0.875rem)] leading-[var(--pc-font-button-line-height,1.25rem)] [--pc-resolved-button-gap:0.25rem] min-h-[var(--pc-size-button-height,2rem)] px-[var(--pc-space-button-padding-x,0.75rem)] py-[var(--pc-space-button-padding-y,0.3125rem)] [&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,1rem)]",
	md: "text-[length:var(--pc-font-button-size,0.875rem)] leading-[var(--pc-font-button-line-height,1.25rem)] [--pc-resolved-button-gap:0.375rem] min-h-[var(--pc-size-button-height,2.25rem)] px-[var(--pc-space-button-padding-x,0.75rem)] py-[var(--pc-space-button-padding-y,0.4375rem)] [&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,1rem)]",
	lg: "text-[length:var(--pc-font-button-size,0.875rem)] leading-[var(--pc-font-button-line-height,1.25rem)] [--pc-resolved-button-gap:0.375rem] min-h-[var(--pc-size-button-height,2.5rem)] px-[var(--pc-space-button-padding-x,1rem)] py-[var(--pc-space-button-padding-y,0.5625rem)] [&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,1rem)]",
	xl: "text-[length:var(--pc-font-button-size,1rem)] leading-[var(--pc-font-button-line-height,1.5rem)] [--pc-resolved-button-gap:0.5rem] min-h-[var(--pc-size-button-height,2.75rem)] px-[var(--pc-space-button-padding-x,1.25rem)] py-[var(--pc-space-button-padding-y,0.5625rem)] [&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,1.25rem)]"
}, tC = {
	"3xs": "text-[length:var(--pc-font-button-size,0.625rem)] leading-[var(--pc-font-button-line-height,0.75rem)] [--pc-resolved-button-gap:0.125rem] h-[var(--pc-size-button-height,1rem)] w-[var(--pc-size-button-width,1rem)] p-0 [&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,0.625rem)]",
	"2xs": "text-[length:var(--pc-font-button-size,0.6875rem)] leading-[var(--pc-font-button-line-height,0.875rem)] [--pc-resolved-button-gap:0.125rem] h-[var(--pc-size-button-height,1.25rem)] w-[var(--pc-size-button-width,1.25rem)] p-0 [&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,0.75rem)]",
	xs: "text-[length:var(--pc-font-button-size,0.75rem)] leading-[var(--pc-font-button-line-height,1rem)] [--pc-resolved-button-gap:0.25rem] h-[var(--pc-size-button-height,1.5rem)] w-[var(--pc-size-button-width,1.5rem)] p-0 [&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,0.75rem)]",
	sm: "text-[length:var(--pc-font-button-size,0.875rem)] leading-[var(--pc-font-button-line-height,1.25rem)] [--pc-resolved-button-gap:0.25rem] h-[var(--pc-size-button-height,2rem)] w-[var(--pc-size-button-width,2rem)] p-0 [&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,1rem)]",
	md: "text-[length:var(--pc-font-button-size,0.875rem)] leading-[var(--pc-font-button-line-height,1.25rem)] [--pc-resolved-button-gap:0.375rem] h-[var(--pc-size-button-height,2.25rem)] w-[var(--pc-size-button-width,2.25rem)] p-0 [&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,1rem)]",
	lg: "text-[length:var(--pc-font-button-size,0.875rem)] leading-[var(--pc-font-button-line-height,1.25rem)] [--pc-resolved-button-gap:0.375rem] h-[var(--pc-size-button-height,2.5rem)] w-[var(--pc-size-button-width,2.5rem)] p-0 [&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,1rem)]",
	xl: "text-[length:var(--pc-font-button-size,1rem)] leading-[var(--pc-font-button-line-height,1.5rem)] [--pc-resolved-button-gap:0.5rem] h-[var(--pc-size-button-height,2.75rem)] w-[var(--pc-size-button-width,2.75rem)] p-0 [&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,1.25rem)]"
}, nC = {
	"3xs": "text-[length:var(--pc-font-button-size,0.625rem)] leading-[var(--pc-font-button-line-height,0.75rem)] [--pc-resolved-button-gap:0.125rem] min-h-[var(--pc-size-button-height,1rem)] px-[var(--pc-space-button-padding-x,0.5rem)] py-[var(--pc-space-button-padding-y,0.0625rem)] [&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,0.625rem)]",
	"2xs": "text-[length:var(--pc-font-button-size,0.6875rem)] leading-[var(--pc-font-button-line-height,0.875rem)] [--pc-resolved-button-gap:0.125rem] min-h-[var(--pc-size-button-height,1.25rem)] px-[var(--pc-space-button-padding-x,0.5rem)] py-[var(--pc-space-button-padding-y,0.125rem)] [&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,0.75rem)]",
	xs: "text-[length:var(--pc-font-button-size,0.75rem)] leading-[var(--pc-font-button-line-height,1rem)] [--pc-resolved-button-gap:0.25rem] min-h-[var(--pc-size-button-height,1.5rem)] px-[var(--pc-space-button-padding-x,0.5rem)] py-[var(--pc-space-button-padding-y,0.1875rem)] [&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,0.75rem)]",
	sm: "text-[length:var(--pc-font-button-size,0.875rem)] leading-[var(--pc-font-button-line-height,1.25rem)] [--pc-resolved-button-gap:0.25rem] min-h-[var(--pc-size-button-height,2rem)] px-[var(--pc-space-button-padding-x,0.5rem)] py-[var(--pc-space-button-padding-y,0.3125rem)] [&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,1rem)]",
	md: "text-[length:var(--pc-font-button-size,0.875rem)] leading-[var(--pc-font-button-line-height,1.25rem)] [--pc-resolved-button-gap:0.375rem] min-h-[var(--pc-size-button-height,2.25rem)] px-[var(--pc-space-button-padding-x,0.5rem)] py-[var(--pc-space-button-padding-y,0.4375rem)] [&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,1rem)]",
	lg: "text-[length:var(--pc-font-button-size,0.875rem)] leading-[var(--pc-font-button-line-height,1.25rem)] [--pc-resolved-button-gap:0.375rem] min-h-[var(--pc-size-button-height,2.5rem)] px-[var(--pc-space-button-padding-x,0.5rem)] py-[var(--pc-space-button-padding-y,0.5625rem)] [&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,1rem)]",
	xl: "text-[length:var(--pc-font-button-size,1rem)] leading-[var(--pc-font-button-line-height,1.5rem)] [--pc-resolved-button-gap:0.5rem] min-h-[var(--pc-size-button-height,2.75rem)] px-[var(--pc-space-button-padding-x,0.5rem)] py-[var(--pc-space-button-padding-y,0.5625rem)] [&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,1.25rem)]"
}, rC = {
	xs: {
		"3xs": "@xs:text-[length:var(--pc-font-button-size,0.625rem)] @xs:leading-[var(--pc-font-button-line-height,0.75rem)] @xs:[--pc-resolved-button-gap:0.125rem] @xs:min-h-[var(--pc-size-button-height,1rem)] @xs:px-[var(--pc-space-button-padding-x,0.25rem)] @xs:py-[var(--pc-space-button-padding-y,0.0625rem)] @xs:[&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,0.625rem)]",
		"2xs": "@xs:text-[length:var(--pc-font-button-size,0.6875rem)] @xs:leading-[var(--pc-font-button-line-height,0.875rem)] @xs:[--pc-resolved-button-gap:0.125rem] @xs:min-h-[var(--pc-size-button-height,1.25rem)] @xs:px-[var(--pc-space-button-padding-x,0.375rem)] @xs:py-[var(--pc-space-button-padding-y,0.125rem)] @xs:[&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,0.75rem)]",
		xs: "@xs:text-[length:var(--pc-font-button-size,0.75rem)] @xs:leading-[var(--pc-font-button-line-height,1rem)] @xs:[--pc-resolved-button-gap:0.25rem] @xs:min-h-[var(--pc-size-button-height,1.5rem)] @xs:px-[var(--pc-space-button-padding-x,0.625rem)] @xs:py-[var(--pc-space-button-padding-y,0.1875rem)] @xs:[&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,0.75rem)]",
		sm: "@xs:text-[length:var(--pc-font-button-size,0.875rem)] @xs:leading-[var(--pc-font-button-line-height,1.25rem)] @xs:[--pc-resolved-button-gap:0.25rem] @xs:min-h-[var(--pc-size-button-height,2rem)] @xs:px-[var(--pc-space-button-padding-x,0.75rem)] @xs:py-[var(--pc-space-button-padding-y,0.3125rem)] @xs:[&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,1rem)]",
		md: "@xs:text-[length:var(--pc-font-button-size,0.875rem)] @xs:leading-[var(--pc-font-button-line-height,1.25rem)] @xs:[--pc-resolved-button-gap:0.375rem] @xs:min-h-[var(--pc-size-button-height,2.25rem)] @xs:px-[var(--pc-space-button-padding-x,0.75rem)] @xs:py-[var(--pc-space-button-padding-y,0.4375rem)] @xs:[&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,1rem)]",
		lg: "@xs:text-[length:var(--pc-font-button-size,0.875rem)] @xs:leading-[var(--pc-font-button-line-height,1.25rem)] @xs:[--pc-resolved-button-gap:0.375rem] @xs:min-h-[var(--pc-size-button-height,2.5rem)] @xs:px-[var(--pc-space-button-padding-x,1rem)] @xs:py-[var(--pc-space-button-padding-y,0.5625rem)] @xs:[&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,1rem)]",
		xl: "@xs:text-[length:var(--pc-font-button-size,1rem)] @xs:leading-[var(--pc-font-button-line-height,1.5rem)] @xs:[--pc-resolved-button-gap:0.5rem] @xs:min-h-[var(--pc-size-button-height,2.75rem)] @xs:px-[var(--pc-space-button-padding-x,1.25rem)] @xs:py-[var(--pc-space-button-padding-y,0.5625rem)] @xs:[&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,1.25rem)]"
	},
	sm: {
		"3xs": "@sm:text-[length:var(--pc-font-button-size,0.625rem)] @sm:leading-[var(--pc-font-button-line-height,0.75rem)] @sm:[--pc-resolved-button-gap:0.125rem] @sm:min-h-[var(--pc-size-button-height,1rem)] @sm:px-[var(--pc-space-button-padding-x,0.25rem)] @sm:py-[var(--pc-space-button-padding-y,0.0625rem)] @sm:[&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,0.625rem)]",
		"2xs": "@sm:text-[length:var(--pc-font-button-size,0.6875rem)] @sm:leading-[var(--pc-font-button-line-height,0.875rem)] @sm:[--pc-resolved-button-gap:0.125rem] @sm:min-h-[var(--pc-size-button-height,1.25rem)] @sm:px-[var(--pc-space-button-padding-x,0.375rem)] @sm:py-[var(--pc-space-button-padding-y,0.125rem)] @sm:[&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,0.75rem)]",
		xs: "@sm:text-[length:var(--pc-font-button-size,0.75rem)] @sm:leading-[var(--pc-font-button-line-height,1rem)] @sm:[--pc-resolved-button-gap:0.25rem] @sm:min-h-[var(--pc-size-button-height,1.5rem)] @sm:px-[var(--pc-space-button-padding-x,0.625rem)] @sm:py-[var(--pc-space-button-padding-y,0.1875rem)] @sm:[&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,0.75rem)]",
		sm: "@sm:text-[length:var(--pc-font-button-size,0.875rem)] @sm:leading-[var(--pc-font-button-line-height,1.25rem)] @sm:[--pc-resolved-button-gap:0.25rem] @sm:min-h-[var(--pc-size-button-height,2rem)] @sm:px-[var(--pc-space-button-padding-x,0.75rem)] @sm:py-[var(--pc-space-button-padding-y,0.3125rem)] @sm:[&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,1rem)]",
		md: "@sm:text-[length:var(--pc-font-button-size,0.875rem)] @sm:leading-[var(--pc-font-button-line-height,1.25rem)] @sm:[--pc-resolved-button-gap:0.375rem] @sm:min-h-[var(--pc-size-button-height,2.25rem)] @sm:px-[var(--pc-space-button-padding-x,0.75rem)] @sm:py-[var(--pc-space-button-padding-y,0.4375rem)] @sm:[&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,1rem)]",
		lg: "@sm:text-[length:var(--pc-font-button-size,0.875rem)] @sm:leading-[var(--pc-font-button-line-height,1.25rem)] @sm:[--pc-resolved-button-gap:0.375rem] @sm:min-h-[var(--pc-size-button-height,2.5rem)] @sm:px-[var(--pc-space-button-padding-x,1rem)] @sm:py-[var(--pc-space-button-padding-y,0.5625rem)] @sm:[&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,1rem)]",
		xl: "@sm:text-[length:var(--pc-font-button-size,1rem)] @sm:leading-[var(--pc-font-button-line-height,1.5rem)] @sm:[--pc-resolved-button-gap:0.5rem] @sm:min-h-[var(--pc-size-button-height,2.75rem)] @sm:px-[var(--pc-space-button-padding-x,1.25rem)] @sm:py-[var(--pc-space-button-padding-y,0.5625rem)] @sm:[&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,1.25rem)]"
	},
	md: {
		"3xs": "@md:text-[length:var(--pc-font-button-size,0.625rem)] @md:leading-[var(--pc-font-button-line-height,0.75rem)] @md:[--pc-resolved-button-gap:0.125rem] @md:min-h-[var(--pc-size-button-height,1rem)] @md:px-[var(--pc-space-button-padding-x,0.25rem)] @md:py-[var(--pc-space-button-padding-y,0.0625rem)] @md:[&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,0.625rem)]",
		"2xs": "@md:text-[length:var(--pc-font-button-size,0.6875rem)] @md:leading-[var(--pc-font-button-line-height,0.875rem)] @md:[--pc-resolved-button-gap:0.125rem] @md:min-h-[var(--pc-size-button-height,1.25rem)] @md:px-[var(--pc-space-button-padding-x,0.375rem)] @md:py-[var(--pc-space-button-padding-y,0.125rem)] @md:[&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,0.75rem)]",
		xs: "@md:text-[length:var(--pc-font-button-size,0.75rem)] @md:leading-[var(--pc-font-button-line-height,1rem)] @md:[--pc-resolved-button-gap:0.25rem] @md:min-h-[var(--pc-size-button-height,1.5rem)] @md:px-[var(--pc-space-button-padding-x,0.625rem)] @md:py-[var(--pc-space-button-padding-y,0.1875rem)] @md:[&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,0.75rem)]",
		sm: "@md:text-[length:var(--pc-font-button-size,0.875rem)] @md:leading-[var(--pc-font-button-line-height,1.25rem)] @md:[--pc-resolved-button-gap:0.25rem] @md:min-h-[var(--pc-size-button-height,2rem)] @md:px-[var(--pc-space-button-padding-x,0.75rem)] @md:py-[var(--pc-space-button-padding-y,0.3125rem)] @md:[&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,1rem)]",
		md: "@md:text-[length:var(--pc-font-button-size,0.875rem)] @md:leading-[var(--pc-font-button-line-height,1.25rem)] @md:[--pc-resolved-button-gap:0.375rem] @md:min-h-[var(--pc-size-button-height,2.25rem)] @md:px-[var(--pc-space-button-padding-x,0.75rem)] @md:py-[var(--pc-space-button-padding-y,0.4375rem)] @md:[&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,1rem)]",
		lg: "@md:text-[length:var(--pc-font-button-size,0.875rem)] @md:leading-[var(--pc-font-button-line-height,1.25rem)] @md:[--pc-resolved-button-gap:0.375rem] @md:min-h-[var(--pc-size-button-height,2.5rem)] @md:px-[var(--pc-space-button-padding-x,1rem)] @md:py-[var(--pc-space-button-padding-y,0.5625rem)] @md:[&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,1rem)]",
		xl: "@md:text-[length:var(--pc-font-button-size,1rem)] @md:leading-[var(--pc-font-button-line-height,1.5rem)] @md:[--pc-resolved-button-gap:0.5rem] @md:min-h-[var(--pc-size-button-height,2.75rem)] @md:px-[var(--pc-space-button-padding-x,1.25rem)] @md:py-[var(--pc-space-button-padding-y,0.5625rem)] @md:[&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,1.25rem)]"
	},
	lg: {
		"3xs": "@lg:text-[length:var(--pc-font-button-size,0.625rem)] @lg:leading-[var(--pc-font-button-line-height,0.75rem)] @lg:[--pc-resolved-button-gap:0.125rem] @lg:min-h-[var(--pc-size-button-height,1rem)] @lg:px-[var(--pc-space-button-padding-x,0.25rem)] @lg:py-[var(--pc-space-button-padding-y,0.0625rem)] @lg:[&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,0.625rem)]",
		"2xs": "@lg:text-[length:var(--pc-font-button-size,0.6875rem)] @lg:leading-[var(--pc-font-button-line-height,0.875rem)] @lg:[--pc-resolved-button-gap:0.125rem] @lg:min-h-[var(--pc-size-button-height,1.25rem)] @lg:px-[var(--pc-space-button-padding-x,0.375rem)] @lg:py-[var(--pc-space-button-padding-y,0.125rem)] @lg:[&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,0.75rem)]",
		xs: "@lg:text-[length:var(--pc-font-button-size,0.75rem)] @lg:leading-[var(--pc-font-button-line-height,1rem)] @lg:[--pc-resolved-button-gap:0.25rem] @lg:min-h-[var(--pc-size-button-height,1.5rem)] @lg:px-[var(--pc-space-button-padding-x,0.625rem)] @lg:py-[var(--pc-space-button-padding-y,0.1875rem)] @lg:[&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,0.75rem)]",
		sm: "@lg:text-[length:var(--pc-font-button-size,0.875rem)] @lg:leading-[var(--pc-font-button-line-height,1.25rem)] @lg:[--pc-resolved-button-gap:0.25rem] @lg:min-h-[var(--pc-size-button-height,2rem)] @lg:px-[var(--pc-space-button-padding-x,0.75rem)] @lg:py-[var(--pc-space-button-padding-y,0.3125rem)] @lg:[&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,1rem)]",
		md: "@lg:text-[length:var(--pc-font-button-size,0.875rem)] @lg:leading-[var(--pc-font-button-line-height,1.25rem)] @lg:[--pc-resolved-button-gap:0.375rem] @lg:min-h-[var(--pc-size-button-height,2.25rem)] @lg:px-[var(--pc-space-button-padding-x,0.75rem)] @lg:py-[var(--pc-space-button-padding-y,0.4375rem)] @lg:[&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,1rem)]",
		lg: "@lg:text-[length:var(--pc-font-button-size,0.875rem)] @lg:leading-[var(--pc-font-button-line-height,1.25rem)] @lg:[--pc-resolved-button-gap:0.375rem] @lg:min-h-[var(--pc-size-button-height,2.5rem)] @lg:px-[var(--pc-space-button-padding-x,1rem)] @lg:py-[var(--pc-space-button-padding-y,0.5625rem)] @lg:[&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,1rem)]",
		xl: "@lg:text-[length:var(--pc-font-button-size,1rem)] @lg:leading-[var(--pc-font-button-line-height,1.5rem)] @lg:[--pc-resolved-button-gap:0.5rem] @lg:min-h-[var(--pc-size-button-height,2.75rem)] @lg:px-[var(--pc-space-button-padding-x,1.25rem)] @lg:py-[var(--pc-space-button-padding-y,0.5625rem)] @lg:[&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,1.25rem)]"
	},
	xl: {
		"3xs": "@xl:text-[length:var(--pc-font-button-size,0.625rem)] @xl:leading-[var(--pc-font-button-line-height,0.75rem)] @xl:[--pc-resolved-button-gap:0.125rem] @xl:min-h-[var(--pc-size-button-height,1rem)] @xl:px-[var(--pc-space-button-padding-x,0.25rem)] @xl:py-[var(--pc-space-button-padding-y,0.0625rem)] @xl:[&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,0.625rem)]",
		"2xs": "@xl:text-[length:var(--pc-font-button-size,0.6875rem)] @xl:leading-[var(--pc-font-button-line-height,0.875rem)] @xl:[--pc-resolved-button-gap:0.125rem] @xl:min-h-[var(--pc-size-button-height,1.25rem)] @xl:px-[var(--pc-space-button-padding-x,0.375rem)] @xl:py-[var(--pc-space-button-padding-y,0.125rem)] @xl:[&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,0.75rem)]",
		xs: "@xl:text-[length:var(--pc-font-button-size,0.75rem)] @xl:leading-[var(--pc-font-button-line-height,1rem)] @xl:[--pc-resolved-button-gap:0.25rem] @xl:min-h-[var(--pc-size-button-height,1.5rem)] @xl:px-[var(--pc-space-button-padding-x,0.625rem)] @xl:py-[var(--pc-space-button-padding-y,0.1875rem)] @xl:[&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,0.75rem)]",
		sm: "@xl:text-[length:var(--pc-font-button-size,0.875rem)] @xl:leading-[var(--pc-font-button-line-height,1.25rem)] @xl:[--pc-resolved-button-gap:0.25rem] @xl:min-h-[var(--pc-size-button-height,2rem)] @xl:px-[var(--pc-space-button-padding-x,0.75rem)] @xl:py-[var(--pc-space-button-padding-y,0.3125rem)] @xl:[&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,1rem)]",
		md: "@xl:text-[length:var(--pc-font-button-size,0.875rem)] @xl:leading-[var(--pc-font-button-line-height,1.25rem)] @xl:[--pc-resolved-button-gap:0.375rem] @xl:min-h-[var(--pc-size-button-height,2.25rem)] @xl:px-[var(--pc-space-button-padding-x,0.75rem)] @xl:py-[var(--pc-space-button-padding-y,0.4375rem)] @xl:[&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,1rem)]",
		lg: "@xl:text-[length:var(--pc-font-button-size,0.875rem)] @xl:leading-[var(--pc-font-button-line-height,1.25rem)] @xl:[--pc-resolved-button-gap:0.375rem] @xl:min-h-[var(--pc-size-button-height,2.5rem)] @xl:px-[var(--pc-space-button-padding-x,1rem)] @xl:py-[var(--pc-space-button-padding-y,0.5625rem)] @xl:[&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,1rem)]",
		xl: "@xl:text-[length:var(--pc-font-button-size,1rem)] @xl:leading-[var(--pc-font-button-line-height,1.5rem)] @xl:[--pc-resolved-button-gap:0.5rem] @xl:min-h-[var(--pc-size-button-height,2.75rem)] @xl:px-[var(--pc-space-button-padding-x,1.25rem)] @xl:py-[var(--pc-space-button-padding-y,0.5625rem)] @xl:[&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,1.25rem)]"
	},
	"2xl": {
		"3xs": "@2xl:text-[length:var(--pc-font-button-size,0.625rem)] @2xl:leading-[var(--pc-font-button-line-height,0.75rem)] @2xl:[--pc-resolved-button-gap:0.125rem] @2xl:min-h-[var(--pc-size-button-height,1rem)] @2xl:px-[var(--pc-space-button-padding-x,0.25rem)] @2xl:py-[var(--pc-space-button-padding-y,0.0625rem)] @2xl:[&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,0.625rem)]",
		"2xs": "@2xl:text-[length:var(--pc-font-button-size,0.6875rem)] @2xl:leading-[var(--pc-font-button-line-height,0.875rem)] @2xl:[--pc-resolved-button-gap:0.125rem] @2xl:min-h-[var(--pc-size-button-height,1.25rem)] @2xl:px-[var(--pc-space-button-padding-x,0.375rem)] @2xl:py-[var(--pc-space-button-padding-y,0.125rem)] @2xl:[&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,0.75rem)]",
		xs: "@2xl:text-[length:var(--pc-font-button-size,0.75rem)] @2xl:leading-[var(--pc-font-button-line-height,1rem)] @2xl:[--pc-resolved-button-gap:0.25rem] @2xl:min-h-[var(--pc-size-button-height,1.5rem)] @2xl:px-[var(--pc-space-button-padding-x,0.625rem)] @2xl:py-[var(--pc-space-button-padding-y,0.1875rem)] @2xl:[&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,0.75rem)]",
		sm: "@2xl:text-[length:var(--pc-font-button-size,0.875rem)] @2xl:leading-[var(--pc-font-button-line-height,1.25rem)] @2xl:[--pc-resolved-button-gap:0.25rem] @2xl:min-h-[var(--pc-size-button-height,2rem)] @2xl:px-[var(--pc-space-button-padding-x,0.75rem)] @2xl:py-[var(--pc-space-button-padding-y,0.3125rem)] @2xl:[&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,1rem)]",
		md: "@2xl:text-[length:var(--pc-font-button-size,0.875rem)] @2xl:leading-[var(--pc-font-button-line-height,1.25rem)] @2xl:[--pc-resolved-button-gap:0.375rem] @2xl:min-h-[var(--pc-size-button-height,2.25rem)] @2xl:px-[var(--pc-space-button-padding-x,0.75rem)] @2xl:py-[var(--pc-space-button-padding-y,0.4375rem)] @2xl:[&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,1rem)]",
		lg: "@2xl:text-[length:var(--pc-font-button-size,0.875rem)] @2xl:leading-[var(--pc-font-button-line-height,1.25rem)] @2xl:[--pc-resolved-button-gap:0.375rem] @2xl:min-h-[var(--pc-size-button-height,2.5rem)] @2xl:px-[var(--pc-space-button-padding-x,1rem)] @2xl:py-[var(--pc-space-button-padding-y,0.5625rem)] @2xl:[&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,1rem)]",
		xl: "@2xl:text-[length:var(--pc-font-button-size,1rem)] @2xl:leading-[var(--pc-font-button-line-height,1.5rem)] @2xl:[--pc-resolved-button-gap:0.5rem] @2xl:min-h-[var(--pc-size-button-height,2.75rem)] @2xl:px-[var(--pc-space-button-padding-x,1.25rem)] @2xl:py-[var(--pc-space-button-padding-y,0.5625rem)] @2xl:[&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,1.25rem)]"
	}
}, iC = {
	xs: {
		"3xs": "@xs:text-[length:var(--pc-font-button-size,0.625rem)] @xs:leading-[var(--pc-font-button-line-height,0.75rem)] @xs:[--pc-resolved-button-gap:0.125rem] @xs:h-[var(--pc-size-button-height,1rem)] @xs:w-[var(--pc-size-button-width,1rem)] @xs:p-0 @xs:[&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,0.625rem)]",
		"2xs": "@xs:text-[length:var(--pc-font-button-size,0.6875rem)] @xs:leading-[var(--pc-font-button-line-height,0.875rem)] @xs:[--pc-resolved-button-gap:0.125rem] @xs:h-[var(--pc-size-button-height,1.25rem)] @xs:w-[var(--pc-size-button-width,1.25rem)] @xs:p-0 @xs:[&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,0.75rem)]",
		xs: "@xs:text-[length:var(--pc-font-button-size,0.75rem)] @xs:leading-[var(--pc-font-button-line-height,1rem)] @xs:[--pc-resolved-button-gap:0.25rem] @xs:h-[var(--pc-size-button-height,1.5rem)] @xs:w-[var(--pc-size-button-width,1.5rem)] @xs:p-0 @xs:[&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,0.75rem)]",
		sm: "@xs:text-[length:var(--pc-font-button-size,0.875rem)] @xs:leading-[var(--pc-font-button-line-height,1.25rem)] @xs:[--pc-resolved-button-gap:0.25rem] @xs:h-[var(--pc-size-button-height,2rem)] @xs:w-[var(--pc-size-button-width,2rem)] @xs:p-0 @xs:[&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,1rem)]",
		md: "@xs:text-[length:var(--pc-font-button-size,0.875rem)] @xs:leading-[var(--pc-font-button-line-height,1.25rem)] @xs:[--pc-resolved-button-gap:0.375rem] @xs:h-[var(--pc-size-button-height,2.25rem)] @xs:w-[var(--pc-size-button-width,2.25rem)] @xs:p-0 @xs:[&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,1rem)]",
		lg: "@xs:text-[length:var(--pc-font-button-size,0.875rem)] @xs:leading-[var(--pc-font-button-line-height,1.25rem)] @xs:[--pc-resolved-button-gap:0.375rem] @xs:h-[var(--pc-size-button-height,2.5rem)] @xs:w-[var(--pc-size-button-width,2.5rem)] @xs:p-0 @xs:[&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,1rem)]",
		xl: "@xs:text-[length:var(--pc-font-button-size,1rem)] @xs:leading-[var(--pc-font-button-line-height,1.5rem)] @xs:[--pc-resolved-button-gap:0.5rem] @xs:h-[var(--pc-size-button-height,2.75rem)] @xs:w-[var(--pc-size-button-width,2.75rem)] @xs:p-0 @xs:[&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,1.25rem)]"
	},
	sm: {
		"3xs": "@sm:text-[length:var(--pc-font-button-size,0.625rem)] @sm:leading-[var(--pc-font-button-line-height,0.75rem)] @sm:[--pc-resolved-button-gap:0.125rem] @sm:h-[var(--pc-size-button-height,1rem)] @sm:w-[var(--pc-size-button-width,1rem)] @sm:p-0 @sm:[&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,0.625rem)]",
		"2xs": "@sm:text-[length:var(--pc-font-button-size,0.6875rem)] @sm:leading-[var(--pc-font-button-line-height,0.875rem)] @sm:[--pc-resolved-button-gap:0.125rem] @sm:h-[var(--pc-size-button-height,1.25rem)] @sm:w-[var(--pc-size-button-width,1.25rem)] @sm:p-0 @sm:[&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,0.75rem)]",
		xs: "@sm:text-[length:var(--pc-font-button-size,0.75rem)] @sm:leading-[var(--pc-font-button-line-height,1rem)] @sm:[--pc-resolved-button-gap:0.25rem] @sm:h-[var(--pc-size-button-height,1.5rem)] @sm:w-[var(--pc-size-button-width,1.5rem)] @sm:p-0 @sm:[&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,0.75rem)]",
		sm: "@sm:text-[length:var(--pc-font-button-size,0.875rem)] @sm:leading-[var(--pc-font-button-line-height,1.25rem)] @sm:[--pc-resolved-button-gap:0.25rem] @sm:h-[var(--pc-size-button-height,2rem)] @sm:w-[var(--pc-size-button-width,2rem)] @sm:p-0 @sm:[&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,1rem)]",
		md: "@sm:text-[length:var(--pc-font-button-size,0.875rem)] @sm:leading-[var(--pc-font-button-line-height,1.25rem)] @sm:[--pc-resolved-button-gap:0.375rem] @sm:h-[var(--pc-size-button-height,2.25rem)] @sm:w-[var(--pc-size-button-width,2.25rem)] @sm:p-0 @sm:[&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,1rem)]",
		lg: "@sm:text-[length:var(--pc-font-button-size,0.875rem)] @sm:leading-[var(--pc-font-button-line-height,1.25rem)] @sm:[--pc-resolved-button-gap:0.375rem] @sm:h-[var(--pc-size-button-height,2.5rem)] @sm:w-[var(--pc-size-button-width,2.5rem)] @sm:p-0 @sm:[&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,1rem)]",
		xl: "@sm:text-[length:var(--pc-font-button-size,1rem)] @sm:leading-[var(--pc-font-button-line-height,1.5rem)] @sm:[--pc-resolved-button-gap:0.5rem] @sm:h-[var(--pc-size-button-height,2.75rem)] @sm:w-[var(--pc-size-button-width,2.75rem)] @sm:p-0 @sm:[&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,1.25rem)]"
	},
	md: {
		"3xs": "@md:text-[length:var(--pc-font-button-size,0.625rem)] @md:leading-[var(--pc-font-button-line-height,0.75rem)] @md:[--pc-resolved-button-gap:0.125rem] @md:h-[var(--pc-size-button-height,1rem)] @md:w-[var(--pc-size-button-width,1rem)] @md:p-0 @md:[&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,0.625rem)]",
		"2xs": "@md:text-[length:var(--pc-font-button-size,0.6875rem)] @md:leading-[var(--pc-font-button-line-height,0.875rem)] @md:[--pc-resolved-button-gap:0.125rem] @md:h-[var(--pc-size-button-height,1.25rem)] @md:w-[var(--pc-size-button-width,1.25rem)] @md:p-0 @md:[&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,0.75rem)]",
		xs: "@md:text-[length:var(--pc-font-button-size,0.75rem)] @md:leading-[var(--pc-font-button-line-height,1rem)] @md:[--pc-resolved-button-gap:0.25rem] @md:h-[var(--pc-size-button-height,1.5rem)] @md:w-[var(--pc-size-button-width,1.5rem)] @md:p-0 @md:[&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,0.75rem)]",
		sm: "@md:text-[length:var(--pc-font-button-size,0.875rem)] @md:leading-[var(--pc-font-button-line-height,1.25rem)] @md:[--pc-resolved-button-gap:0.25rem] @md:h-[var(--pc-size-button-height,2rem)] @md:w-[var(--pc-size-button-width,2rem)] @md:p-0 @md:[&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,1rem)]",
		md: "@md:text-[length:var(--pc-font-button-size,0.875rem)] @md:leading-[var(--pc-font-button-line-height,1.25rem)] @md:[--pc-resolved-button-gap:0.375rem] @md:h-[var(--pc-size-button-height,2.25rem)] @md:w-[var(--pc-size-button-width,2.25rem)] @md:p-0 @md:[&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,1rem)]",
		lg: "@md:text-[length:var(--pc-font-button-size,0.875rem)] @md:leading-[var(--pc-font-button-line-height,1.25rem)] @md:[--pc-resolved-button-gap:0.375rem] @md:h-[var(--pc-size-button-height,2.5rem)] @md:w-[var(--pc-size-button-width,2.5rem)] @md:p-0 @md:[&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,1rem)]",
		xl: "@md:text-[length:var(--pc-font-button-size,1rem)] @md:leading-[var(--pc-font-button-line-height,1.5rem)] @md:[--pc-resolved-button-gap:0.5rem] @md:h-[var(--pc-size-button-height,2.75rem)] @md:w-[var(--pc-size-button-width,2.75rem)] @md:p-0 @md:[&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,1.25rem)]"
	},
	lg: {
		"3xs": "@lg:text-[length:var(--pc-font-button-size,0.625rem)] @lg:leading-[var(--pc-font-button-line-height,0.75rem)] @lg:[--pc-resolved-button-gap:0.125rem] @lg:h-[var(--pc-size-button-height,1rem)] @lg:w-[var(--pc-size-button-width,1rem)] @lg:p-0 @lg:[&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,0.625rem)]",
		"2xs": "@lg:text-[length:var(--pc-font-button-size,0.6875rem)] @lg:leading-[var(--pc-font-button-line-height,0.875rem)] @lg:[--pc-resolved-button-gap:0.125rem] @lg:h-[var(--pc-size-button-height,1.25rem)] @lg:w-[var(--pc-size-button-width,1.25rem)] @lg:p-0 @lg:[&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,0.75rem)]",
		xs: "@lg:text-[length:var(--pc-font-button-size,0.75rem)] @lg:leading-[var(--pc-font-button-line-height,1rem)] @lg:[--pc-resolved-button-gap:0.25rem] @lg:h-[var(--pc-size-button-height,1.5rem)] @lg:w-[var(--pc-size-button-width,1.5rem)] @lg:p-0 @lg:[&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,0.75rem)]",
		sm: "@lg:text-[length:var(--pc-font-button-size,0.875rem)] @lg:leading-[var(--pc-font-button-line-height,1.25rem)] @lg:[--pc-resolved-button-gap:0.25rem] @lg:h-[var(--pc-size-button-height,2rem)] @lg:w-[var(--pc-size-button-width,2rem)] @lg:p-0 @lg:[&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,1rem)]",
		md: "@lg:text-[length:var(--pc-font-button-size,0.875rem)] @lg:leading-[var(--pc-font-button-line-height,1.25rem)] @lg:[--pc-resolved-button-gap:0.375rem] @lg:h-[var(--pc-size-button-height,2.25rem)] @lg:w-[var(--pc-size-button-width,2.25rem)] @lg:p-0 @lg:[&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,1rem)]",
		lg: "@lg:text-[length:var(--pc-font-button-size,0.875rem)] @lg:leading-[var(--pc-font-button-line-height,1.25rem)] @lg:[--pc-resolved-button-gap:0.375rem] @lg:h-[var(--pc-size-button-height,2.5rem)] @lg:w-[var(--pc-size-button-width,2.5rem)] @lg:p-0 @lg:[&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,1rem)]",
		xl: "@lg:text-[length:var(--pc-font-button-size,1rem)] @lg:leading-[var(--pc-font-button-line-height,1.5rem)] @lg:[--pc-resolved-button-gap:0.5rem] @lg:h-[var(--pc-size-button-height,2.75rem)] @lg:w-[var(--pc-size-button-width,2.75rem)] @lg:p-0 @lg:[&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,1.25rem)]"
	},
	xl: {
		"3xs": "@xl:text-[length:var(--pc-font-button-size,0.625rem)] @xl:leading-[var(--pc-font-button-line-height,0.75rem)] @xl:[--pc-resolved-button-gap:0.125rem] @xl:h-[var(--pc-size-button-height,1rem)] @xl:w-[var(--pc-size-button-width,1rem)] @xl:p-0 @xl:[&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,0.625rem)]",
		"2xs": "@xl:text-[length:var(--pc-font-button-size,0.6875rem)] @xl:leading-[var(--pc-font-button-line-height,0.875rem)] @xl:[--pc-resolved-button-gap:0.125rem] @xl:h-[var(--pc-size-button-height,1.25rem)] @xl:w-[var(--pc-size-button-width,1.25rem)] @xl:p-0 @xl:[&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,0.75rem)]",
		xs: "@xl:text-[length:var(--pc-font-button-size,0.75rem)] @xl:leading-[var(--pc-font-button-line-height,1rem)] @xl:[--pc-resolved-button-gap:0.25rem] @xl:h-[var(--pc-size-button-height,1.5rem)] @xl:w-[var(--pc-size-button-width,1.5rem)] @xl:p-0 @xl:[&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,0.75rem)]",
		sm: "@xl:text-[length:var(--pc-font-button-size,0.875rem)] @xl:leading-[var(--pc-font-button-line-height,1.25rem)] @xl:[--pc-resolved-button-gap:0.25rem] @xl:h-[var(--pc-size-button-height,2rem)] @xl:w-[var(--pc-size-button-width,2rem)] @xl:p-0 @xl:[&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,1rem)]",
		md: "@xl:text-[length:var(--pc-font-button-size,0.875rem)] @xl:leading-[var(--pc-font-button-line-height,1.25rem)] @xl:[--pc-resolved-button-gap:0.375rem] @xl:h-[var(--pc-size-button-height,2.25rem)] @xl:w-[var(--pc-size-button-width,2.25rem)] @xl:p-0 @xl:[&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,1rem)]",
		lg: "@xl:text-[length:var(--pc-font-button-size,0.875rem)] @xl:leading-[var(--pc-font-button-line-height,1.25rem)] @xl:[--pc-resolved-button-gap:0.375rem] @xl:h-[var(--pc-size-button-height,2.5rem)] @xl:w-[var(--pc-size-button-width,2.5rem)] @xl:p-0 @xl:[&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,1rem)]",
		xl: "@xl:text-[length:var(--pc-font-button-size,1rem)] @xl:leading-[var(--pc-font-button-line-height,1.5rem)] @xl:[--pc-resolved-button-gap:0.5rem] @xl:h-[var(--pc-size-button-height,2.75rem)] @xl:w-[var(--pc-size-button-width,2.75rem)] @xl:p-0 @xl:[&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,1.25rem)]"
	},
	"2xl": {
		"3xs": "@2xl:text-[length:var(--pc-font-button-size,0.625rem)] @2xl:leading-[var(--pc-font-button-line-height,0.75rem)] @2xl:[--pc-resolved-button-gap:0.125rem] @2xl:h-[var(--pc-size-button-height,1rem)] @2xl:w-[var(--pc-size-button-width,1rem)] @2xl:p-0 @2xl:[&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,0.625rem)]",
		"2xs": "@2xl:text-[length:var(--pc-font-button-size,0.6875rem)] @2xl:leading-[var(--pc-font-button-line-height,0.875rem)] @2xl:[--pc-resolved-button-gap:0.125rem] @2xl:h-[var(--pc-size-button-height,1.25rem)] @2xl:w-[var(--pc-size-button-width,1.25rem)] @2xl:p-0 @2xl:[&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,0.75rem)]",
		xs: "@2xl:text-[length:var(--pc-font-button-size,0.75rem)] @2xl:leading-[var(--pc-font-button-line-height,1rem)] @2xl:[--pc-resolved-button-gap:0.25rem] @2xl:h-[var(--pc-size-button-height,1.5rem)] @2xl:w-[var(--pc-size-button-width,1.5rem)] @2xl:p-0 @2xl:[&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,0.75rem)]",
		sm: "@2xl:text-[length:var(--pc-font-button-size,0.875rem)] @2xl:leading-[var(--pc-font-button-line-height,1.25rem)] @2xl:[--pc-resolved-button-gap:0.25rem] @2xl:h-[var(--pc-size-button-height,2rem)] @2xl:w-[var(--pc-size-button-width,2rem)] @2xl:p-0 @2xl:[&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,1rem)]",
		md: "@2xl:text-[length:var(--pc-font-button-size,0.875rem)] @2xl:leading-[var(--pc-font-button-line-height,1.25rem)] @2xl:[--pc-resolved-button-gap:0.375rem] @2xl:h-[var(--pc-size-button-height,2.25rem)] @2xl:w-[var(--pc-size-button-width,2.25rem)] @2xl:p-0 @2xl:[&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,1rem)]",
		lg: "@2xl:text-[length:var(--pc-font-button-size,0.875rem)] @2xl:leading-[var(--pc-font-button-line-height,1.25rem)] @2xl:[--pc-resolved-button-gap:0.375rem] @2xl:h-[var(--pc-size-button-height,2.5rem)] @2xl:w-[var(--pc-size-button-width,2.5rem)] @2xl:p-0 @2xl:[&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,1rem)]",
		xl: "@2xl:text-[length:var(--pc-font-button-size,1rem)] @2xl:leading-[var(--pc-font-button-line-height,1.5rem)] @2xl:[--pc-resolved-button-gap:0.5rem] @2xl:h-[var(--pc-size-button-height,2.75rem)] @2xl:w-[var(--pc-size-button-width,2.75rem)] @2xl:p-0 @2xl:[&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,1.25rem)]"
	}
}, aC = {
	"3xs": "min-h-[var(--pc-size-button-height,1rem)] min-w-[var(--pc-size-button-width,1rem)]",
	"2xs": "min-h-[var(--pc-size-button-height,1.25rem)] min-w-[var(--pc-size-button-width,1.25rem)]",
	xs: "min-h-[var(--pc-size-button-height,1.5rem)] min-w-[var(--pc-size-button-width,1.5rem)]",
	sm: "min-h-[var(--pc-size-button-height,2rem)] min-w-[var(--pc-size-button-width,2rem)]",
	md: "min-h-[var(--pc-size-button-height,2.25rem)] min-w-[var(--pc-size-button-width,2.25rem)]",
	lg: "min-h-[var(--pc-size-button-height,2.5rem)] min-w-[var(--pc-size-button-width,2.5rem)]",
	xl: "min-h-[var(--pc-size-button-height,2.75rem)] min-w-[var(--pc-size-button-width,2.75rem)]"
}, oC = (e) => e ? void 0 : "border-0 outline-0 shadow-none bg-transparent hover:bg-transparent active:bg-transparent enabled:hover:bg-transparent enabled:active:bg-transparent focus-visible:outline-solid focus-visible:outline-1 focus-visible:outline-[color:var(--pc-internal-button-focus-edge)] data-[focus-visible=true]:outline-solid data-[focus-visible=true]:outline-1 data-[focus-visible=true]:outline-[color:var(--pc-internal-button-focus-edge)] disabled:bg-transparent disabled:opacity-50 data-[disabled=true]:opacity-50 data-[touch-active=true]:bg-transparent data-[active=true]:bg-transparent", sC = eC, cC = U(U("relative inline-flex items-center justify-center whitespace-nowrap", "cursor-pointer transition-[background-color,color] duration-[var(--pc-motion-duration-control,100ms)] ease-[var(--pc-motion-ease-reveal)] motion-reduce:transition-none", "[--pc-internal-button-context-focus:var(--pc-context-control-focus,var(--pc-resolved-context-focus))]", "[--pc-internal-button-context-halo:color-mix(in_srgb,var(--pc-internal-button-context-focus)_var(--pc-opacity-input-focus-ring,30%),transparent)]", "[--pc-internal-button-focus-edge:var(--pc-internal-button-context-focus,var(--pc-color-input-focus-border,var(--pc-palette-input-focus-border)))]", "[--pc-internal-button-focus-halo:var(--pc-color-button-focus-ring,var(--pc-internal-button-context-halo,var(--pc-color-input-focus-ring)))]", "[--pc-internal-button-focus-size:var(--pc-size-button-focus-ring,3px)]", "focus-visible:[--pc-internal-control-focus-border:var(--pc-internal-button-focus-edge)]", "data-[focus-visible=true]:[--pc-internal-control-focus-border:var(--pc-internal-button-focus-edge)]", "focus-visible:transition-none focus-visible:outline-none focus-visible:ring-[length:var(--pc-internal-button-focus-size)] focus-visible:ring-[color:var(--pc-internal-button-focus-halo)] focus-visible:border-[color:var(--pc-internal-button-focus-edge)]", "forced-colors:focus-visible:outline-solid forced-colors:focus-visible:outline-2 forced-colors:focus-visible:outline-offset-2 forced-colors:focus-visible:outline-[CanvasText]", "data-[focus-visible=true]:transition-none data-[focus-visible=true]:outline-none data-[focus-visible=true]:ring-[length:var(--pc-internal-button-focus-size)] data-[focus-visible=true]:ring-[color:var(--pc-internal-button-focus-halo)] data-[focus-visible=true]:border-[color:var(--pc-internal-button-focus-edge)]", "forced-colors:data-[focus-visible=true]:outline-solid forced-colors:data-[focus-visible=true]:outline-2 forced-colors:data-[focus-visible=true]:outline-offset-2 forced-colors:data-[focus-visible=true]:outline-[CanvasText]", "aria-invalid:[--pc-internal-button-focus-edge:var(--pc-color-input-invalid-border,var(--pc-palette-input-invalid-border))] aria-invalid:border-[color:var(--pc-internal-button-focus-edge)]", "aria-invalid:[--pc-internal-button-focus-halo:var(--pc-color-input-invalid-focus-ring)] aria-invalid:[--pc-internal-button-focus-size:var(--pc-size-button-focus-ring,var(--pc-size-input-focus-ring,3px))]", "disabled:pointer-events-none disabled:cursor-not-allowed", "data-[disabled=true]:pointer-events-none data-[disabled=true]:cursor-not-allowed"), gS, "bg-clip-padding", "border border-[var(--pc-color-control-border,var(--pc-color-control-background,var(--pc-color-transparent,var(--pc-internal-cashier-transparent-fallback))))]", "outline outline-1 outline-[var(--pc-color-control-outline,var(--pc-color-transparent,var(--pc-internal-cashier-transparent-fallback)))]", "rounded-[var(--pc-radius-button,var(--pc-radius-2xl))] font-medium", "[font-family:var(--pc-font-button-family,inherit)] [font-weight:var(--pc-font-button-weight,500)]", "[letter-spacing:var(--pc-font-button-letter-spacing,normal)] [font-size-adjust:var(--pc-font-size-adjust,none)]"), lC = "w-full min-w-0 whitespace-normal [overflow-wrap:anywhere]", uC = fa(cC, "rounded-none focus-visible:z-10"), dC = U(uC, "rounded-s-[var(--pc-radius-button,var(--pc-radius-2xl))]"), fC = U(uC, "rounded-e-[var(--pc-radius-button,var(--pc-radius-2xl))] -ms-px"), pC = "pc-button-loading-overlay absolute inset-0 z-20 flex items-center justify-center", mC = (e) => oo(e), hC = (e) => so(e), gC = (e) => co(e), _C = (e, t = !1) => t ? tC[e] : eC[e], ew = (e, t = !1, n = "md") => t ? iC[n][e] : rC[n][e], tw = (e) => e ? "true" : void 0, nw = ({ disabled: e = !1, loading: t = !1 }) => e || t, rw = ({ loading: e, iconOnly: t = !1, alignment: n = "centre" }) => U("relative z-[1] inline-flex items-center", n === "start" && "justify-start text-start", n === "end" && "justify-end text-end", n === "centre" && "justify-center text-center", t ? "gap-1" : "gap-[var(--pc-space-button-gap,var(--pc-internal-button-gap,var(--pc-resolved-button-gap,0.375rem)))]", e ? "opacity-0" : "opacity-100"), iw = (e) => e === !0 ? "true" : void 0, aw = (e) => e === !0 || e === "true", ow = (e) => {
	if (aw(e)) return "true";
}, sw = (e) => r(e), cw = [
	"xs",
	"sm",
	"md",
	"lg",
	"xl",
	"2xl"
], lw = (e, t) => typeof e == "string" ? { base: e } : {
	...e,
	base: e.base ?? t
}, uw = (e, t) => lw(e, t), dw = (e, t) => e.split(/\s+/).filter(Boolean).map((e) => `@${t}:${e}`).join(" "), fw = (e, t) => [e[t.base], ...cw.map((n) => t[n] && dw(e[t[n]], n))].filter(Boolean).join(" "), pw = (e) => {
	if (typeof e != "string") return;
	let t = e.trim();
	return t.length > 0 ? t : void 0;
}, mw = (e) => sw(e);
function hw({ appearance: e }) {
	let t = b(null);
	return mu(() => {
		let r = t.current, i = r?.parentElement, a = i?.ownerDocument.defaultView;
		if (!r || !i || !a || e !== "solid" && e !== "muted") return;
		let o = "--pc-internal-spinner-composited-ink", s = () => {
			let e = a.getComputedStyle(i), t = e.getPropertyValue("--pc-color-control-foreground-disabled").trim() ? null : dS(i, e.backgroundColor);
			t ? r.style.setProperty(o, t === "dark" ? "white" : "black") : r.style.removeProperty(o);
		}, c = (e) => {
			e.target === i && e.propertyName === "background-color" && s();
		}, l = i.getRootNode(), u = l instanceof a.ShadowRoot && l.host instanceof a.HTMLElement ? l.host : null, d = n([i, u], s), f = typeof a.matchMedia == "function" ? a.matchMedia("(prefers-color-scheme: dark)") : null;
		return f?.addEventListener("change", s), i.addEventListener("transitionend", c), i.addEventListener("transitioncancel", c), s(), () => {
			d(), f?.removeEventListener("change", s), i.removeEventListener("transitionend", c), i.removeEventListener("transitioncancel", c), r.style.removeProperty(o);
		};
	}, [e]), /* @__PURE__ */ w("span", {
		"data-pc-ui": "",
		ref: t,
		className: pC,
		"aria-hidden": "true",
		children: /* @__PURE__ */ w(c9, {})
	});
}
var gw = d(function({ label: e, variant: n = "primary", appearance: r = "solid", size: i = "md", className: a, fullWidth: o = !1, alignment: s = "centre", chrome: c = !0, loading: l = !1, iconOnly: u = !1, showTooltip: d, tooltipLabel: f, tooltipPlacement: p = "bottom", leadingIcon: m, trailingIcon: h, edgeAlignedIcon: g = !1, toggled: _, type: v = "button", disabled: y, "aria-label": b, title: x, onClick: S, ...C }, E) {
	let D = nw({
		disabled: y === !0,
		loading: l
	}), { variant: O, appearance: k } = hS(n, r), A = mw(O), j = iw(_), M = ow(C["aria-expanded"]), N = aw(C["data-touch-active"]), P = C["data-active"], F = tw(aw(P) || j === "true" || M === "true" && P !== !1 && P !== "false"), I = tw(N), L = pw(f) ?? pw(b) ?? pw(e) ?? pw(x), ee = !(!h || !o || u || m), R = ee && s === "start", te = !!(m && g && o && !u && !h), z = te || ee, B = te && g === "below-sm", ne = B ? "sm:inline-flex sm:w-auto sm:grid-cols-none sm:justify-center sm:gap-2" : void 0, re = B && !h ? "sm:hidden" : void 0, V = (d ?? u) && u && !D && L !== void 0, ie = uw(i, "md"), ae = fa(cC, t("button"), mC(k), _C(ie.base, u), ...cw.map((e) => ie[e] && ew(ie[e], u, e)), o && !u && "w-full min-w-0 whitespace-normal [overflow-wrap:anywhere]", u && "aspect-square", s === "start" && "justify-start text-start", s === "end" && "justify-end text-end", oC(c), a), oe = u ? b ?? e : b, se = (e) => {
		l7(), S?.(e);
	}, ce = /* @__PURE__ */ T(uu, {
		ref: E,
		...C,
		type: v,
		disabled: D,
		"aria-busy": l ? !0 : C["aria-busy"],
		"aria-pressed": _ ?? C["aria-pressed"],
		"aria-label": oe,
		title: V ? void 0 : x,
		onClick: se,
		className: ae,
		"data-theme": A,
		"data-pc-appearance": k,
		"data-chrome": c ? void 0 : "plain",
		"data-loading": tw(l),
		"data-disabled": tw(D),
		"data-touch-active": I,
		"data-active": F,
		"data-toggled": j,
		"data-expanded": M,
		"data-icon-only": tw(u),
		children: [l && /* @__PURE__ */ w(hw, { appearance: k }), z ? /* @__PURE__ */ T("span", {
			"data-pc-ui": "",
			className: U("relative z-[1] grid w-full items-center", R ? "grid-cols-[minmax(0,1fr)_auto] gap-2" : "grid-cols-[1fr_auto_1fr]", ne, l ? "opacity-0" : "opacity-100"),
			children: [
				!R && /* @__PURE__ */ w("span", {
					"data-pc-ui": "",
					className: U("inline-flex items-center justify-self-start", B && "sm:justify-self-auto"),
					"aria-hidden": !m || void 0,
					children: m
				}),
				/* @__PURE__ */ w("span", {
					"data-pc-ui": "",
					"data-slot": "button-label",
					className: U(R ? "col-start-1 min-w-0 truncate" : "col-start-2", B && "sm:col-auto"),
					children: e
				}),
				/* @__PURE__ */ w("span", {
					"data-pc-ui": "",
					className: U("inline-flex items-center justify-self-end", R ? "col-start-2" : "col-start-3", re),
					"aria-hidden": !h || void 0,
					children: h
				})
			]
		}) : /* @__PURE__ */ T("span", {
			"data-pc-ui": "",
			className: rw({
				loading: l,
				iconOnly: u,
				alignment: s
			}),
			children: [
				m ? /* @__PURE__ */ w("span", {
					"data-pc-ui": "",
					className: "inline-flex items-center",
					children: m
				}) : null,
				u ? null : /* @__PURE__ */ w("span", {
					"data-pc-ui": "",
					"data-slot": "button-label",
					children: e
				}),
				h ? /* @__PURE__ */ w("span", {
					"data-pc-ui": "",
					className: "inline-flex items-center",
					children: h
				}) : null
			]
		})]
	});
	return V ? /* @__PURE__ */ w(n9, {
		label: L,
		placement: p,
		disabled: D,
		children: ce
	}) : ce;
});
gw.displayName = "Button";
// ../ui-foundation/src/lib/icons/CheckIcon.tsx
function _w({ className: e, strokeWidth: t = lo }) {
	return /* @__PURE__ */ w(ns, {
		"data-pc-ui": "",
		size: 16,
		"aria-hidden": "true",
		focusable: "false",
		className: e,
		strokeWidth: t
	});
}
// ../ui-foundation/src/lib/icons/CopyIcon.tsx
function eT({ className: e, strokeWidth: t = lo }) {
	return /* @__PURE__ */ w(ds, {
		"data-pc-ui": "",
		size: 16,
		"aria-hidden": "true",
		focusable: "false",
		className: e,
		strokeWidth: t
	});
}
// ../ui-foundation/src/lib/useCopyToClipboard.ts
var tT = (e) => {
	if (typeof document > "u") return !1;
	let t = document.activeElement, n = document.getSelection(), r = n ? Array.from({ length: n.rangeCount }, (e, t) => n.getRangeAt(t).cloneRange()) : [], i = t instanceof HTMLInputElement || t instanceof HTMLTextAreaElement ? {
		start: t.selectionStart,
		end: t.selectionEnd,
		direction: t.selectionDirection
	} : null, a = document.createElement("textarea");
	a.value = e, a.setAttribute("readonly", ""), a.style.position = "fixed", a.style.top = "0", a.style.left = "0", a.style.width = "1px", a.style.height = "1px", a.style.opacity = "0", document.body.appendChild(a), a.select(), a.setSelectionRange(0, e.length);
	try {
		return document.execCommand("copy");
	} catch {
		return !1;
	} finally {
		if (a.remove(), t instanceof HTMLElement && t.isConnected && (t.focus({ preventScroll: !0 }), i?.start != null && i.end != null && (t instanceof HTMLInputElement || t instanceof HTMLTextAreaElement) && t.setSelectionRange(i.start, i.end, i.direction ?? void 0)), n) {
			n.removeAllRanges();
			for (let e of r) n.addRange(e);
		}
	}
}, nT = ({ allowEmpty: e = !1, resetDelayMs: t = 1200, persistError: n = !1, allowLegacyFallback: r = !0, onCopied: i } = {}) => {
	let [a, o] = x({
		status: "idle",
		attempt: 0
	}), s = b(0), c = b(!0), l = b(i);
	g(() => {
		l.current = i;
	}, [i]), g(() => (c.current = !0, () => {
		c.current = !1, s.current += 1;
	}), []);
	let u = p((t) => {
		if (!t && !e) return;
		let n = ++s.current, i = () => c.current && s.current === n;
		o({
			status: "idle",
			attempt: n
		});
		let a = (e) => {
			i() && (o({
				status: e ? "copied" : "error",
				attempt: n
			}), e && l.current?.(t));
		}, u = () => {
			i() && a(r && tT(t));
		}, d;
		try {
			let e = typeof navigator > "u" ? null : navigator.clipboard;
			if (!e || typeof e.writeText != "function") {
				u();
				return;
			}
			d = e.writeText(t);
		} catch {
			u();
			return;
		}
		d.then(() => {
			a(!0);
		}, u);
	}, [e, r]);
	return g(() => {
		if (a.status === "idle" || a.status === "error" && n || typeof t != "number" || t <= 0) return;
		let e = window.setTimeout(() => {
			o((e) => e.attempt === a.attempt ? {
				...e,
				status: "idle"
			} : e);
		}, t);
		return () => {
			window.clearTimeout(e);
		};
	}, [
		n,
		t,
		a
	]), {
		status: a.status,
		copy: u
	};
};
export { u6 as $, ip as $n, us as $r, p1 as $t, oS as A, fa as Ai, mh as An, lu as Ar, fv as At, m5 as B, ne as Bi, cm as Bn, cl as Br, m0 as Bt, tw as C, os as Ci, ch as Cn, id as Cr, fy as Ct, hS as D, lo as Di, eg as Dn, mu as Dr, ay as Dt, _S as E, hs as Ei, fh as En, gu as Er, ly as Et, n9 as F, pe as Fi, _m as Fn, ru as Fr, lv as Ft, h8 as G, tm as Gn, q as Gr, u0 as Gt, gx as H, rm as Hn, fl as Hr, _0 as Ht, l7 as I, fe as Ii, ig as In, Y as Ir, av as It, t8 as J, lp as Jn, hc as Jr, f1 as Jt, l8 as K, fp as Kn, pc as Kr, f0 as Kt, t7 as L, ce as Li, fm as Ln, tu as Lr, iv as Lt, fS as M, ge as Mi, rg as Mn, ou as Mr, mv as Mt, c9 as N, me as Ni, th as Nn, au as Nr, pv as Nt, uS as O, no as Oi, gm as On, fu as Or, ry as Ot, r9 as P, H as Pi, eh as Pn, nu as Pr, hv as Pt, cb as Q, sp as Qn, uo as Qr, c1 as Qt, n7 as R, ie as Ri, lm as Rn, J as Rr, rv as Rt, nw as S, go as Si, sh as Sn, rd as Sr, dy as St, nC as T, ic as Ti, ph as Tn, ed as Tr, cy as Tt, _x as U, im as Un, ul as Ur, ev as Ut, d5 as V, k as Vi, dm as Vn, lc as Vr, h0 as Vt, ix as W, nm as Wn, uc as Wr, tv as Wt, lb as X, cp as Xn, fo as Xr, l1 as Xt, hb as Y, dp as Yn, mc as Yr, u1 as Yt, mb as Z, up as Zn, _s as Zr, m1 as Zt, _C as _, as as _i, uh as _n, _d as _r, h3 as _t, cw as a, fs as ai, mg as an, mf as ar, rb as at, gC as b, tc as bi, tg as bn, dd as br, e2 as bt, cC as c, ho as ci, cg as cn, ff as cr, ab as ct, sC as d, nc as di, ag as dn, lf as dr, l6 as dt, es as ei, o1 as en, rp as er, p6 as et, dC as f, po as fi, hh as fn, cf as fr, c6 as ft, rw as g, ac as gi, _h as gn, tf as gr, t6 as gt, oC as h, ns as hi, dh as hn, af as hr, r6 as ht, gw as i, is as ii, e_ as in, tp as ir, nb as it, pS as j, _e as ji, gh as jn, su as jr, dv as jt, lS as k, U as ki, nh as kn, pu as kr, ey as kt, lC as l, ps as li, Q as ln, uf as lr, tb as lt, mC as m, ls as mi, ih as mn, of as mr, i6 as mt, eT as n, sc as ni, t_ as nn, _f as nr, d6 as nt, fw as o, ms as oi, hg as on, X as or, ib as ot, fC as p, rc as pi, ah as pn, sf as pr, a6 as pt, s8 as q, pp as qn, sl as qr, d1 as qt, _w as r, ts as ri, _g as rn, ep as rr, g6 as rt, uw as s, _o as si, lg as sn, hf as sr, f6 as st, nT as t, ec as ti, i_ as tn, np as tr, _6 as tt, pC as u, ss as ui, Z as un, df as ur, h6 as ut, ew as v, oc as vi, lh as vn, nf as vr, S as vt, aC as w, cs as wi, rh as wn, _u as wr, uy as wt, sw as x, mo as xi, oh as xn, cd as xr, py as xt, hC as y, rs as yi, ng as yn, ud as yr, d4 as yt, h5 as z, V as zi, um as zn, ml as zr, d0 as zt };
