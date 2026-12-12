/* CASHIER_CORE_CRYPTO_SELECT=0 */
import { _ as e, a as t, g as n, i as r, v as i, y as a } from "./uiTheme-BN3EqKxM.js";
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
// ../../node_modules/@base-ui/utils/formatErrorMessage.mjs
function ne(e, t) {
	return function(n, ...r) {
		let i = new URL(e);
		return i.searchParams.set("code", n.toString()), r.forEach((e) => i.searchParams.append("args[]", e)), `${t} error #${n}; visit ${i} for the full message.`;
	};
}
var re = ne("https://base-ui.com/production-error", "Base UI"), V = {};
function H(e, t) {
	let n = o.useRef(V);
	return n.current === V && (n.current = e(t)), n;
}
// ../../node_modules/@base-ui/utils/useMergedRefs.mjs
function ie(e, t, n, r) {
	let i = H(oe).current;
	return se(i, e, t, n, r) && le(i, [
		e,
		t,
		n,
		r
	]), i.callback;
}
function ae(e) {
	let t = H(oe).current;
	return ce(t, e) && le(t, e), t.callback;
}
function oe() {
	return {
		callback: null,
		cleanup: null,
		refs: []
	};
}
function se(e, t, n, r, i) {
	return e.refs[0] !== t || e.refs[1] !== n || e.refs[2] !== r || e.refs[3] !== i;
}
function ce(e, t) {
	return e.refs.length !== t.length || e.refs.some((e, n) => e !== t[n]);
}
function le(e, t) {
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
var ue = parseInt(o.version, 10);
function de(e) {
	return ue >= e;
}
// ../../node_modules/@base-ui/utils/getReactElementRef.mjs
function fe(e) {
	if (!/*#__PURE__*/ o.isValidElement(e)) return null;
	let t = e, n = t.props;
	return (de(19) ? n?.ref : t.ref) ?? null;
}
// ../../node_modules/@base-ui/utils/createLogOnce.mjs
var pe;
process.env.NODE_ENV !== "production" && (pe = /* @__PURE__ */ new Set());
function me(e, t) {
	return function(...n) {
		if (process.env.NODE_ENV !== "production") {
			let r = n.join(" "), i = t ? `${t}: ${r}` : r, a = `${e}:${i}`;
			pe.has(a) || (pe.add(a), e === "warn" ? console.warn(i) : console.error(i));
		}
	};
}
// ../../node_modules/@base-ui/utils/warn.mjs
var he = me("warn", "Base UI");
// ../../node_modules/@base-ui/utils/empty.mjs
function ge() {}
var _e = Object.freeze([]), ve = Object.freeze({});
// ../../node_modules/@base-ui/react/internals/getStateAttributesProps.mjs
function ye(e, t) {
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
// ../../node_modules/@base-ui/react/utils/resolveClassName.mjs
function be(e, t) {
	return typeof e == "function" ? e(t) : e;
}
// ../../node_modules/@base-ui/react/utils/resolveStyle.mjs
function xe(e, t) {
	return typeof e == "function" ? e(t) : e;
}
// ../../node_modules/@base-ui/react/internals/useRenderElement.mjs
function Se(e, t, n = {}) {
	let r = t.render;
	n.enabled !== !1 && (r = Oe(r));
	let i = Ce(t, n, r);
	if (n.enabled === !1) return null;
	let a = n.state ?? ve;
	return ke(e, r, i, a);
}
function Ce(e, t, n) {
	let { className: r, style: i } = e, { state: a = ve, ref: o, props: s, stateAttributesMapping: c, enabled: l = !0 } = t, u = l ? be(r, a) : void 0, d = l ? xe(i, a) : void 0, f = l ? ye(a, c) : ve, p = l && s ? we(s) : void 0, m = l ? D(f, p) ?? {} : ve;
	return typeof document < "u" && (l ? m.ref = Array.isArray(o) ? ae([
		m.ref,
		fe(n),
		...o
	]) : ie(m.ref, fe(n), o) : ie(null, null)), l ? (u !== void 0 && (m.className = z(m.className, u)), d !== void 0 && (m.style = D(m.style, d)), m) : ve;
}
function we(e) {
	return Array.isArray(e) ? A(e) : k(void 0, e);
}
var Te = Symbol.for("react.lazy"), Ee = /^[A-Z][A-Za-z0-9$]*$/, De = /[a-z]/;
function Oe(e) {
	if (e?.$$typeof !== Te) return e;
	let t = o.Children.toArray(e)[0];
	return /*#__PURE__*/ o.isValidElement(t) ? t : e;
}
function ke(e, t, n, r) {
	if (t) {
		if (typeof t == "function") return process.env.NODE_ENV !== "production" && Ae(t), t(n, r);
		let e = k(n, t.props);
		if (e.ref = n.ref, process.env.NODE_ENV !== "production" && !/*#__PURE__*/ o.isValidElement(t)) throw Error("Base UI: The `render` prop was provided an invalid React element as `React.isValidElement(render)` is `false`.\nA valid React element must be provided to the `render` prop because it is cloned with props to replace the default element.\nhttps://base-ui.com/r/invalid-render-prop");
		return /*#__PURE__*/ o.cloneElement(t, e);
	}
	if (e && typeof e == "string") return je(e, n);
	throw Error(process.env.NODE_ENV === "production" ? re(8) : "Base UI: Render element or function are not defined.");
}
function Ae(e) {
	let t = e.name;
	t.length !== 0 && Ee.test(t) && De.test(t) && he(`The \`render\` prop received a function named \`${t}\` that starts with an uppercase letter.`, "This usually means a React component was passed directly as `render={Component}`.", "Base UI calls `render` as a plain function, which can break the Rules of Hooks during reconciliation.", "If this is an intentional render callback, rename it to start with a lowercase letter.", "Use `render={<Component />}` or `render={(props) => <Component {...props} />}` instead.", "https://base-ui.com/r/invalid-render-prop");
}
function je(e, t) {
	return e === "button" ? /*#__PURE__*/ u("button", {
		type: "button",
		...t,
		key: t.key
	}) : e === "img" ? /*#__PURE__*/ u("img", {
		alt: "",
		...t,
		key: t.key
	}) : /*#__PURE__*/ o.createElement(e, t);
}
// ../../node_modules/tailwind-merge/dist/bundle-mjs.mjs
var Me = (e, t) => {
	let n = Array(e.length + t.length);
	for (let t = 0; t < e.length; t++) n[t] = e[t];
	for (let r = 0; r < t.length; r++) n[e.length + r] = t[r];
	return n;
}, Ne = (e, t) => ({
	classGroupId: e,
	validator: t
}), Pe = (e = /* @__PURE__ */ new Map(), t = null, n) => ({
	nextPart: e,
	validators: t,
	classGroupId: n
}), Fe = "-", Ie = [], Le = "arbitrary..", Re = (e) => {
	let t = Ve(e), { conflictingClassGroups: n, conflictingClassGroupModifiers: r } = e;
	return {
		getClassGroupId: (e) => {
			if (e.startsWith("[") && e.endsWith("]")) return Be(e);
			let n = e.split(Fe);
			return ze(n, +(n[0] === "" && n.length > 1), t);
		},
		getConflictingClassGroupIds: (e, t) => {
			if (t) {
				let t = r[e], i = n[e];
				return t ? i ? Me(i, t) : t : i || Ie;
			}
			return n[e] || Ie;
		}
	};
}, ze = (e, t, n) => {
	if (e.length - t === 0) return n.classGroupId;
	let r = e[t], i = n.nextPart.get(r);
	if (i) {
		let n = ze(e, t + 1, i);
		if (n) return n;
	}
	let a = n.validators;
	if (a === null) return;
	let o = t === 0 ? e.join(Fe) : e.slice(t).join(Fe), s = a.length;
	for (let e = 0; e < s; e++) {
		let t = a[e];
		if (t.validator(o)) return t.classGroupId;
	}
}, Be = (e) => e.slice(1, -1).indexOf(":") === -1 ? void 0 : (() => {
	let t = e.slice(1, -1), n = t.indexOf(":"), r = t.slice(0, n);
	return r ? Le + r : void 0;
})(), Ve = (e) => {
	let { theme: t, classGroups: n } = e;
	return He(n, t);
}, He = (e, t) => {
	let n = Pe();
	for (let r in e) {
		let i = e[r];
		Ue(i, n, r, t);
	}
	return n;
}, Ue = (e, t, n, r) => {
	let i = e.length;
	for (let a = 0; a < i; a++) {
		let i = e[a];
		We(i, t, n, r);
	}
}, We = (e, t, n, r) => {
	typeof e == "string" ? Ge(e, t, n) : typeof e == "function" ? Ke(e, t, n, r) : qe(e, t, n, r);
}, Ge = (e, t, n) => {
	let r = e === "" ? t : Je(t, e);
	r.classGroupId = n;
}, Ke = (e, t, n, r) => {
	Ye(e) ? Ue(e(r), t, n, r) : (t.validators === null && (t.validators = []), t.validators.push(Ne(n, e)));
}, qe = (e, t, n, r) => {
	let i = Object.entries(e), a = i.length;
	for (let e = 0; e < a; e++) {
		let [a, o] = i[e];
		Ue(o, Je(t, a), n, r);
	}
}, Je = (e, t) => {
	let n = e, r = t.split(Fe), i = r.length;
	for (let e = 0; e < i; e++) {
		let t = r[e], i = n.nextPart.get(t);
		i || (i = Pe(), n.nextPart.set(t, i)), n = i;
	}
	return n;
}, Ye = (e) => "isThemeGetter" in e && e.isThemeGetter === !0, Xe = (e) => {
	if (e < 1) return {
		get: () => void 0,
		set: () => {}
	};
	let t = 0, n = Object.create(null), r = Object.create(null), i = (i, a) => {
		n[i] = a, t++, t > e && (t = 0, r = n, n = Object.create(null));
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
}, Ze = "!", Qe = ":", $e = [], et = (e, t, n, r, i) => ({
	modifiers: e,
	hasImportantModifier: t,
	baseClassName: n,
	maybePostfixModifierPosition: r,
	isExternal: i
}), tt = (e) => {
	let { prefix: t, experimentalParseClassName: n } = e, r = (e) => {
		let t = [], n = 0, r = 0, i = 0, a, o = e.length;
		for (let s = 0; s < o; s++) {
			let o = e[s];
			if (n === 0 && r === 0) {
				if (o === Qe) {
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
		s.endsWith(Ze) ? (c = s.slice(0, -1), l = !0) : s.startsWith(Ze) && (c = s.slice(1), l = !0);
		let u = a && a > i ? a - i : void 0;
		return et(t, l, c, u);
	};
	if (t) {
		let e = t + Qe, n = r;
		r = (t) => t.startsWith(e) ? n(t.slice(e.length)) : et($e, !1, t, void 0, !0);
	}
	if (n) {
		let e = r;
		r = (t) => n({
			className: t,
			parseClassName: e
		});
	}
	return r;
}, nt = (e) => {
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
}, rt = (e) => ({
	cache: Xe(e.cacheSize),
	parseClassName: tt(e),
	sortModifiers: nt(e),
	postfixLookupClassGroupIds: it(e),
	...Re(e)
}), it = (e) => {
	let t = Object.create(null), n = e.postfixLookupClassGroups;
	if (n) for (let e = 0; e < n.length; e++) t[n[e]] = !0;
	return t;
}, at = /\s+/, ot = (e, t) => {
	let { parseClassName: n, getClassGroupId: r, getConflictingClassGroupIds: i, sortModifiers: a, postfixLookupClassGroupIds: o } = t, s = [], c = e.trim().split(at), l = "";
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
			if (!h || (g = r(p), !g)) {
				l = t + (l.length > 0 ? " " + l : l);
				continue;
			}
			h = !1;
		}
		let _ = d.length === 0 ? "" : d.length === 1 ? d[0] : a(d).join(":"), v = f ? _ + Ze : _, y = v + g;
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
	for (; t < e.length;) (n = e[t++]) && (r = st(n)) && (i && (i += " "), i += r);
	return i;
}, st = (e) => {
	if (typeof e == "string") return e;
	let t, n = "";
	for (let r = 0; r < e.length; r++) e[r] && (t = st(e[r])) && (n && (n += " "), n += t);
	return n;
}, ct = (e, ...t) => {
	let n, r, i, a, o = (o) => (n = rt(t.reduce((e, t) => t(e), e())), r = n.cache.get, i = n.cache.set, a = s, s(o)), s = (e) => {
		let t = r(e);
		if (t) return t;
		let a = ot(e, n);
		return i(e, a), a;
	};
	return a = o, (...e) => a(U(...e));
}, lt = [], ut = (e) => {
	let t = (t) => t[e] || lt;
	return t.isThemeGetter = !0, t;
}, dt = /^\[(?:(\w[\w-]*):)?(.+)\]$/i, ft = /^\((?:(\w[\w-]*):)?(.+)\)$/i, pt = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/, mt = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, ht = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/, gt = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/, _t = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, vt = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, yt = (e) => pt.test(e), W = (e) => !!e && !Number.isNaN(Number(e)), bt = (e) => !!e && Number.isInteger(Number(e)), xt = (e) => e.endsWith("%") && W(e.slice(0, -1)), St = (e) => mt.test(e), Ct = () => !0, wt = (e) => ht.test(e) && !gt.test(e), Tt = () => !1, Et = (e) => _t.test(e), Dt = (e) => vt.test(e), Ot = (e) => !G(e) && !K(e), kt = (e) => e.startsWith("@container") && (e[10] === "/" && e[11] !== void 0 || e[11] === "s" && e[16] !== void 0 && e.startsWith("-size/", 10) || e[11] === "n" && e[18] !== void 0 && e.startsWith("-normal/", 10)), At = (e) => Gt(e, Yt, Tt), G = (e) => dt.test(e), jt = (e) => Gt(e, Xt, wt), Mt = (e) => Gt(e, Zt, W), Nt = (e) => Gt(e, $t, Ct), Pt = (e) => Gt(e, Qt, Tt), Ft = (e) => Gt(e, qt, Tt), It = (e) => Gt(e, Jt, Dt), Lt = (e) => Gt(e, en, Et), K = (e) => ft.test(e), Rt = (e) => Kt(e, Xt), zt = (e) => Kt(e, Qt), Bt = (e) => Kt(e, qt), Vt = (e) => Kt(e, Yt), Ht = (e) => Kt(e, Jt), Ut = (e) => Kt(e, en, !0), Wt = (e) => Kt(e, $t, !0), Gt = (e, t, n) => {
	let r = dt.exec(e);
	return r ? r[1] ? t(r[1]) : n(r[2]) : !1;
}, Kt = (e, t, n = !1) => {
	let r = ft.exec(e);
	return r ? r[1] ? t(r[1]) : n : !1;
}, qt = (e) => e === "position" || e === "percentage", Jt = (e) => e === "image" || e === "url", Yt = (e) => e === "length" || e === "size" || e === "bg-size", Xt = (e) => e === "length", Zt = (e) => e === "number", Qt = (e) => e === "family-name", $t = (e) => e === "number" || e === "weight", en = (e) => e === "shadow", tn = /*#__PURE__*/ ct(() => {
	let e = ut("color"), t = ut("font"), n = ut("text"), r = ut("font-weight"), i = ut("tracking"), a = ut("leading"), o = ut("breakpoint"), s = ut("container"), c = ut("spacing"), l = ut("radius"), u = ut("shadow"), d = ut("inset-shadow"), f = ut("text-shadow"), p = ut("drop-shadow"), m = ut("blur"), h = ut("perspective"), g = ut("aspect"), _ = ut("ease"), v = ut("animate"), y = () => [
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
		yt,
		"full",
		"auto",
		...w()
	], E = () => [
		bt,
		"none",
		"subgrid",
		K,
		G
	], D = () => [
		"auto",
		{ span: [
			"full",
			bt,
			K,
			G
		] },
		bt,
		K,
		G
	], O = () => [
		bt,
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
		yt,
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
		yt,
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
		yt,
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
		Bt,
		Ft,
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
		Vt,
		At,
		{ size: [K, G] }
	], te = () => [
		xt,
		Rt,
		jt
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
		Rt,
		jt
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
		xt,
		Bt,
		Ft
	], H = () => [
		"",
		"none",
		m,
		K,
		G
	], ie = () => [
		"none",
		W,
		K,
		G
	], ae = () => [
		"none",
		W,
		K,
		G
	], oe = () => [
		W,
		K,
		G
	], se = () => [
		yt,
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
			blur: [St],
			breakpoint: [St],
			color: [Ct],
			container: [St],
			"drop-shadow": [St],
			ease: [
				"in",
				"out",
				"in-out"
			],
			font: [Ot],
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
			"inset-shadow": [St],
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
			radius: [St],
			shadow: [St],
			spacing: ["px", W],
			text: [St],
			"text-shadow": [St],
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
				yt,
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
			"container-named": [kt],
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
				bt,
				"auto",
				K,
				G
			] }],
			basis: [{ basis: [
				yt,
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
				yt,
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
				bt,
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
				Rt,
				jt
			] }],
			"font-smoothing": ["antialiased", "subpixel-antialiased"],
			"font-style": ["italic", "not-italic"],
			"font-weight": [{ font: [
				r,
				Wt,
				Nt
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
				xt,
				G
			] }],
			"font-family": [{ font: [
				zt,
				Pt,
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
				Mt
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
				jt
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
				bt,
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
						bt,
						K,
						G
					],
					radial: [
						"",
						K,
						G
					],
					conic: [
						bt,
						K,
						G
					]
				},
				Ht,
				It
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
				Rt,
				jt
			] }],
			"outline-color": [{ outline: I() }],
			shadow: [{ shadow: [
				"",
				"none",
				u,
				Ut,
				Lt
			] }],
			"shadow-color": [{ shadow: I() }],
			"inset-shadow": [{ "inset-shadow": [
				"none",
				d,
				Ut,
				Lt
			] }],
			"inset-shadow-color": [{ "inset-shadow": I() }],
			"ring-w": [{ ring: B() }],
			"ring-w-inset": ["ring-inset"],
			"ring-color": [{ ring: I() }],
			"ring-offset-w": [{ "ring-offset": [W, jt] }],
			"ring-offset-color": [{ "ring-offset": I() }],
			"inset-ring-w": [{ "inset-ring": B() }],
			"inset-ring-color": [{ "inset-ring": I() }],
			"text-shadow": [{ "text-shadow": [
				"none",
				f,
				Ut,
				Lt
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
			blur: [{ blur: H() }],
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
				Ut,
				Lt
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
			"backdrop-blur": [{ "backdrop-blur": H() }],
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
			rotate: [{ rotate: ie() }],
			"rotate-x": [{ "rotate-x": ie() }],
			"rotate-y": [{ "rotate-y": ie() }],
			"rotate-z": [{ "rotate-z": ie() }],
			scale: [{ scale: ae() }],
			"scale-x": [{ "scale-x": ae() }],
			"scale-y": [{ "scale-y": ae() }],
			"scale-z": [{ "scale-z": ae() }],
			"scale-3d": ["scale-3d"],
			skew: [{ skew: oe() }],
			"skew-x": [{ "skew-x": oe() }],
			"skew-y": [{ "skew-y": oe() }],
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
			translate: [{ translate: se() }],
			"translate-x": [{ "translate-x": se() }],
			"translate-y": [{ "translate-y": se() }],
			"translate-z": [{ "translate-z": se() }],
			"translate-none": ["translate-none"],
			zoom: [{ zoom: [
				bt,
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
				Rt,
				jt,
				Mt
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
}), nn = me("error", "Base UI"), rn = { ...o }, an = rn.useInsertionEffect, on = an && an !== rn.useLayoutEffect ? an : (e) => e();
function q(e) {
	let t = H(sn).current;
	return t.next = e, on(t.effect), t.trampoline;
}
function sn() {
	let e = {
		next: void 0,
		callback: cn,
		trampoline: (...t) => e.callback?.(...t),
		effect: () => {
			e.callback = e.next;
		}
	};
	return e;
}
function cn() {
	if (process.env.NODE_ENV !== "production") throw Error("Base UI: Cannot call an event handler while rendering.");
}
var J = typeof document < "u" ? o.useLayoutEffect : () => {}, ln = 0;
function un(e, t = "mui") {
	let [n, r] = o.useState(e), i = e || n;
	return o.useEffect(() => {
		n ?? (ln += 1, r(`${t}-${ln}`));
	}, [n, t]), i;
}
var dn = rn.useId;
function fn(e, t) {
	if (dn !== void 0) {
		let n = dn();
		return e ?? (t ? `${t}-${n}` : n);
	}
	return un(e, t);
}
// ../../node_modules/@base-ui/react/internals/useBaseUiId.mjs
function pn(e) {
	return fn(e, "base-ui");
}
// ../../node_modules/@base-ui/react/internals/reason-parts.mjs
var mn = "none", hn = "trigger-press", gn = "trigger-hover", _n = "trigger-focus", vn = "outside-press", yn = "item-press", bn = "close-press", xn = "chip-remove-press", Sn = "input-change", Cn = "input-clear", wn = "input-press", Tn = "focus-out", En = "escape-key", Dn = "close-watcher", On = "list-navigation", kn = "keyboard", An = "pointer", jn = "cancel-open", Mn = "sibling-open", Nn = "disabled", Pn = "missing", Fn = "initial", In = "imperative-action", Ln = "swipe", Rn = "window-resize";
// ../../node_modules/@base-ui/react/internals/createBaseUIEventDetails.mjs
function Y(e, t, n, r) {
	let i = !1, a = !1, o = r ?? ve;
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
function zn(e, t, n) {
	let r = n ?? ve;
	return {
		reason: e,
		event: t ?? new Event("base-ui"),
		...r
	};
}
// ../../node_modules/@base-ui/utils/useOnMount.mjs
function Bn(e) {
	o.useEffect(e, _e);
}
// ../../node_modules/@base-ui/utils/useAnimationFrame.mjs
var Vn = null, Hn = globalThis.requestAnimationFrame, Un = new class {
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
		let n = process.env.NODE_ENV !== "production" && Hn !== requestAnimationFrame && (Hn = requestAnimationFrame, !0);
		return (!this.isScheduled || n) && (requestAnimationFrame(this.tick), this.isScheduled = !0), t;
	}
	cancel(e) {
		let t = e - this.startId;
		t < 0 || t >= this.callbacks.length || this.callbacks[t] !== null && (this.callbacks[t] = null, --this.callbacksCount);
	}
}(), Wn = class e {
	static create() {
		return new e();
	}
	static request(e) {
		return Un.request(e);
	}
	static cancel(e) {
		return Un.cancel(e);
	}
	currentId = Vn;
	request(e) {
		this.cancel(), this.currentId = Un.request(() => {
			this.currentId = Vn, e();
		});
	}
	cancel = () => {
		this.currentId !== Vn && (Un.cancel(this.currentId), this.currentId = Vn);
	};
	disposeEffect = () => this.cancel;
};
function Gn() {
	let e = H(Wn.create).current;
	return Bn(e.disposeEffect), e;
}
// ../../node_modules/@base-ui/react/internals/useTransitionStatus.mjs
function Kn(e, t = !1, n = !1, r = !1) {
	let [i, a] = o.useState(e && t ? "idle" : void 0), [s, c] = o.useState(e && !r);
	return e && !s && (c(!0), a("starting")), !e && s && i !== "ending" && !n && a("ending"), !e && !s && i === "ending" && a(void 0), J(() => {
		if (!e && s && i !== "ending" && n) {
			let e = Wn.request(() => {
				a("ending");
			});
			return () => {
				Wn.cancel(e);
			};
		}
	}, [
		e,
		s,
		i,
		n
	]), J(() => {
		if (!e || t) return;
		let n = Wn.request(() => {
			a(void 0);
		});
		return () => {
			Wn.cancel(n);
		};
	}, [t, e]), J(() => {
		if (!e || !t) return;
		e && s && i !== "idle" && a("starting");
		let n = Wn.request(() => {
			a("idle");
		});
		return () => {
			Wn.cancel(n);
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
// ../../node_modules/@base-ui/react/internals/TransitionStatusDataAttributes.mjs
var qn = "data-starting-style", Jn = "data-ending-style", Yn = { [qn]: "" }, Xn = { [Jn]: "" }, Zn = { transitionStatus(e) {
	return e === "starting" ? Yn : e === "ending" ? Xn : null;
} };
// ../../node_modules/@floating-ui/utils/dist/floating-ui.utils.dom.mjs
function Qn() {
	return typeof window < "u";
}
function $n(e) {
	return nr(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function er(e) {
	var t;
	return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window;
}
function tr(e) {
	return ((nr(e) ? e.ownerDocument : e.document) || window.document)?.documentElement;
}
function nr(e) {
	return Qn() ? e instanceof Node || e instanceof er(e).Node : !1;
}
function X(e) {
	return Qn() ? e instanceof Element || e instanceof er(e).Element : !1;
}
function rr(e) {
	return Qn() ? e instanceof HTMLElement || e instanceof er(e).HTMLElement : !1;
}
function ir(e) {
	return !Qn() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof er(e).ShadowRoot;
}
function ar(e) {
	let { overflow: t, overflowX: n, overflowY: r, display: i } = gr(e);
	return /auto|scroll|overlay|hidden|clip/.test(t + r + n) && i !== "inline" && i !== "contents";
}
function or(e) {
	return /^(table|td|th)$/.test($n(e));
}
function sr(e) {
	try {
		if (e.matches(":popover-open")) return !0;
	} catch {}
	try {
		return e.matches(":modal");
	} catch {
		return !1;
	}
}
var cr = /transform|translate|scale|rotate|perspective|filter/, lr = /paint|layout|strict|content/, ur = (e) => !!e && e !== "none", dr;
function fr(e) {
	let t = X(e) ? gr(e) : e;
	return ur(t.transform) || ur(t.translate) || ur(t.scale) || ur(t.rotate) || ur(t.perspective) || !mr() && (ur(t.backdropFilter) || ur(t.filter)) || cr.test(t.willChange || "") || lr.test(t.contain || "");
}
function pr(e) {
	let t = vr(e);
	for (; rr(t) && !hr(t);) {
		if (fr(t)) return t;
		if (sr(t)) return null;
		t = vr(t);
	}
	return null;
}
function mr() {
	return dr ??= typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none"), dr;
}
function hr(e) {
	return /^(html|body|#document)$/.test($n(e));
}
function gr(e) {
	return er(e).getComputedStyle(e);
}
function _r(e) {
	return X(e) ? {
		scrollLeft: e.scrollLeft,
		scrollTop: e.scrollTop
	} : {
		scrollLeft: e.scrollX,
		scrollTop: e.scrollY
	};
}
function vr(e) {
	if ($n(e) === "html") return e;
	let t = e.assignedSlot || e.parentNode || ir(e) && e.host || tr(e);
	return ir(t) ? t.host : t;
}
function yr(e) {
	let t = vr(e);
	return hr(t) ? (e.ownerDocument || e).body : rr(t) && ar(t) ? t : yr(t);
}
function br(e, t, n) {
	t === void 0 && (t = []), n === void 0 && (n = !0);
	let r = yr(e), i = r === e.ownerDocument?.body, a = er(r);
	if (i) {
		let e = xr(a);
		return t.concat(a, a.visualViewport || [], ar(r) ? r : [], e && n ? br(e) : []);
	}
	return t.concat(r, br(r, [], n));
}
function xr(e) {
	return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
// ../../node_modules/@base-ui/react/internals/composite/root/CompositeRootContext.mjs
var Sr = /*#__PURE__*/ o.createContext(void 0);
process.env.NODE_ENV !== "production" && (Sr.displayName = "CompositeRootContext");
function Cr(e = !1) {
	let t = o.useContext(Sr);
	if (t === void 0 && !e) throw Error(process.env.NODE_ENV === "production" ? re(16) : "Base UI: CompositeRootContext is missing. Composite parts must be placed within <Composite.Root>.");
	return t;
}
// ../../node_modules/@base-ui/react/utils/useFocusableWhenDisabled.mjs
function wr(e) {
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
function Tr(e) {
	return e?.ownerDocument || document;
}
// ../../node_modules/@base-ui/react/utils/dispatchClickWithModifiers.mjs
function Er(e, t, { detail: n = 0 } = {}) {
	e.dispatchEvent(new (er(e)).MouseEvent("click", {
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
function Dr(e = {}) {
	let { disabled: t = !1, focusableWhenDisabled: n, tabIndex: r = 0, native: i = !0, composite: a } = e, s = o.useRef(null), c = Cr(!0), l = a ?? c !== void 0, { props: u } = wr({
		focusableWhenDisabled: n,
		disabled: t,
		composite: l,
		tabIndex: r,
		isNativeButton: i
	});
	process.env.NODE_ENV !== "production" && o.useEffect(() => {
		if (!s.current) return;
		let e = Or(s.current);
		i ? e || nn(`A component that acts as a button expected a native <button> because the \`nativeButton\` prop is true. Rendering a non-<button> removes native button semantics, which can impact forms and accessibility. Use a real <button> in the \`render\` prop, or set \`nativeButton\` to \`false\`.${rn.captureOwnerStack?.() || ""}`) : e && nn(`A component that acts as a button expected a non-<button> because the \`nativeButton\` prop is false. Rendering a <button> keeps native behavior while Base UI applies non-native attributes and handlers, which can add unintended extra attributes (such as \`role\` or \`aria-disabled\`). Use a non-<button> in the \`render\` prop, or set \`nativeButton\` to \`true\`.${rn.captureOwnerStack?.() || ""}`);
	}, [i]);
	let d = o.useCallback(() => {
		let e = s.current;
		Or(e) && l && t && u.disabled === void 0 && e.disabled && (e.disabled = !1);
	}, [
		t,
		u.disabled,
		l
	]);
	return J(d, [d]), {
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
					let n = e.target === e.currentTarget, r = e.currentTarget, a = Or(r), s = !i && kr(r), c = n && (i ? a : !s), u = e.key === "Enter", d = e.key === " ", f = r.getAttribute("role"), p = f?.startsWith("menuitem") || f === "option" || f === "gridcell";
					if (n && l && d) {
						if (e.defaultPrevented && p) return;
						e.preventDefault(), (!i || a) && (e.preventBaseUIHandler(), Er(r, e));
					} else !c || i || !d && !u ? n && s && d && e.preventDefault() : e.defaultPrevented || (e.preventDefault(), u && (e.preventBaseUIHandler(), Er(r, e)));
				},
				onKeyUp(e) {
					t || (te(e), a?.(e), e.target === e.currentTarget && i && l && Or(e.currentTarget) && e.key === " " ? e.preventDefault() : e.baseUIHandlerPrevented || e.target !== e.currentTarget || i || l || e.defaultPrevented || e.key !== " " || (e.preventBaseUIHandler(), Er(e.currentTarget, e)));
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
		buttonRef: q((e) => {
			s.current = e, d();
		})
	};
}
function Or(e) {
	return rr(e) && e.tagName === "BUTTON";
}
function kr(e) {
	return rr(e) && e.tagName === "A" && !!e.href;
}
// ../../node_modules/@base-ui/utils/addEventListener.mjs
function Z(e, t, n, r) {
	return e.addEventListener(t, n, r), () => {
		e.removeEventListener(t, n, r);
	};
}
// ../../node_modules/@base-ui/utils/useValueAsRef.mjs
function Ar(e) {
	let t = H(jr, e).current;
	return t.next = e, J(t.effect), t;
}
function jr(e) {
	let t = {
		current: e,
		next: e,
		effect: () => {
			t.current = t.next;
		}
	};
	return t;
}
// ../../node_modules/@base-ui/react/utils/resolveRef.mjs
function Mr(e) {
	return e == null ? e : "current" in e ? e.current : e;
}
// ../../node_modules/@base-ui/react/internals/useAnimationsFinished.mjs
var Nr = null;
function Pr(e) {
	if (!Nr) {
		let e = [];
		Nr = e, queueMicrotask(() => {
			Nr = null, E.flushSync(() => {
				for (let t of e) t();
			});
		});
	}
	Nr.push(e);
}
function Fr(e, t = !1, n = !1) {
	let r = Gn();
	return q((i, a = null) => {
		r.cancel();
		let o = Mr(e);
		if (o == null) return;
		let s = o, c = () => {
			n ? Pr(() => {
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
			let e = qn;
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
function Ir(e) {
	let { enabled: t = !0, open: n, ref: r, batch: i = !1, onComplete: a } = e, s = q(a), c = Fr(r, n, i);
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
// ../../node_modules/@remixicon/react/index.mjs
var Lr = ({ color: e = "currentColor", size: t = 24, className: n, ...r }) => s.createElement("svg", {
	viewBox: "0 0 24 24",
	xmlns: "http://www.w3.org/2000/svg",
	width: t,
	height: t,
	fill: e,
	...r,
	className: "remixicon " + (n || "")
}, s.createElement("path", { d: "M11 11V5H13V11H19V13H13V19H11V13H5V11H11Z" })), Rr = ({ color: e = "currentColor", size: t = 24, className: n, ...r }) => s.createElement("svg", {
	viewBox: "0 0 24 24",
	xmlns: "http://www.w3.org/2000/svg",
	width: t,
	height: t,
	fill: e,
	...r,
	className: "remixicon " + (n || "")
}, s.createElement("path", { d: "M12.8659 3.00017L22.3922 19.5002C22.6684 19.9785 22.5045 20.5901 22.0262 20.8662C21.8742 20.954 21.7017 21.0002 21.5262 21.0002H2.47363C1.92135 21.0002 1.47363 20.5525 1.47363 20.0002C1.47363 19.8246 1.51984 19.6522 1.60761 19.5002L11.1339 3.00017C11.41 2.52187 12.0216 2.358 12.4999 2.63414C12.6519 2.72191 12.7782 2.84815 12.8659 3.00017ZM10.9999 16.0002V18.0002H12.9999V16.0002H10.9999ZM10.9999 9.00017V14.0002H12.9999V9.00017H10.9999Z" })), zr = ({ color: e = "currentColor", size: t = 24, className: n, ...r }) => s.createElement("svg", {
	viewBox: "0 0 24 24",
	xmlns: "http://www.w3.org/2000/svg",
	width: t,
	height: t,
	fill: e,
	...r,
	className: "remixicon " + (n || "")
}, s.createElement("path", { d: "M12 16L6 10H18L12 16Z" })), Br = ({ color: e = "currentColor", size: t = 24, className: n, ...r }) => s.createElement("svg", {
	viewBox: "0 0 24 24",
	xmlns: "http://www.w3.org/2000/svg",
	width: t,
	height: t,
	fill: e,
	...r,
	className: "remixicon " + (n || "")
}, s.createElement("path", { d: "M11.9999 13.1714L16.9497 8.22168L18.3639 9.63589L11.9999 15.9999L5.63599 9.63589L7.0502 8.22168L11.9999 13.1714Z" })), Vr = ({ color: e = "currentColor", size: t = 24, className: n, ...r }) => s.createElement("svg", {
	viewBox: "0 0 24 24",
	xmlns: "http://www.w3.org/2000/svg",
	width: t,
	height: t,
	fill: e,
	...r,
	className: "remixicon " + (n || "")
}, s.createElement("path", { d: "M16 16V12L21 17L16 22V18H4V16H16ZM8 2V5.999L20 6V8H8V12L3 7L8 2Z" })), Hr = ({ color: e = "currentColor", size: t = 24, className: n, ...r }) => s.createElement("svg", {
	viewBox: "0 0 24 24",
	xmlns: "http://www.w3.org/2000/svg",
	width: t,
	height: t,
	fill: e,
	...r,
	className: "remixicon " + (n || "")
}, s.createElement("path", { d: "M8 12L14 6V18L8 12Z" })), Ur = ({ color: e = "currentColor", size: t = 24, className: n, ...r }) => s.createElement("svg", {
	viewBox: "0 0 24 24",
	xmlns: "http://www.w3.org/2000/svg",
	width: t,
	height: t,
	fill: e,
	...r,
	className: "remixicon " + (n || "")
}, s.createElement("path", { d: "M16 12L10 18V6L16 12Z" })), Wr = ({ color: e = "currentColor", size: t = 24, className: n, ...r }) => s.createElement("svg", {
	viewBox: "0 0 24 24",
	xmlns: "http://www.w3.org/2000/svg",
	width: t,
	height: t,
	fill: e,
	...r,
	className: "remixicon " + (n || "")
}, s.createElement("path", { d: "M11.9999 10.8284L7.0502 15.7782L5.63599 14.364L11.9999 8L18.3639 14.364L16.9497 15.7782L11.9999 10.8284Z" })), Gr = ({ color: e = "currentColor", size: t = 24, className: n, ...r }) => s.createElement("svg", {
	viewBox: "0 0 24 24",
	xmlns: "http://www.w3.org/2000/svg",
	width: t,
	height: t,
	fill: e,
	...r,
	className: "remixicon " + (n || "")
}, s.createElement("path", { d: "M6.05636 8.30049C6.11995 8.19854 6.18609 8.09835 6.25469 8H17.7453C17.8139 8.09835 17.88 8.19854 17.9436 8.30049L19.9641 7.13397L20.9641 8.86602L18.7512 10.1436C18.9134 10.7348 19 11.3573 19 12V13H22V15H19C19 15.9534 18.8094 16.8623 18.4642 17.6907L20.9641 19.134L19.9641 20.866L17.4383 19.4077C16.3533 20.7447 14.7853 21.6737 13 21.9291V14H11V21.9291C9.21467 21.6737 7.64665 20.7447 6.56171 19.4077L4.0359 20.866L3.0359 19.134L5.5358 17.6907C5.19061 16.8623 5 15.9534 5 15H2V13H5V12C5 11.3573 5.08661 10.7348 5.2488 10.1436L3.0359 8.86602L4.0359 7.13397L6.05636 8.30049ZM8 6C8 3.79086 9.79086 2 12 2C14.2091 2 16 3.79086 16 6H8Z" })), Kr = ({ color: e = "currentColor", size: t = 24, className: n, ...r }) => s.createElement("svg", {
	viewBox: "0 0 24 24",
	xmlns: "http://www.w3.org/2000/svg",
	width: t,
	height: t,
	fill: e,
	...r,
	className: "remixicon " + (n || "")
}, s.createElement("path", { d: "M9 1V3H15V1H17V3H21C21.5523 3 22 3.44772 22 4V20C22 20.5523 21.5523 21 21 21H3C2.44772 21 2 20.5523 2 20V4C2 3.44772 2.44772 3 3 3H7V1H9ZM20 11H4V19H20V11ZM7 5H4V9H20V5H17V7H15V5H9V7H7V5Z" })), qr = ({ color: e = "currentColor", size: t = 24, className: n, ...r }) => s.createElement("svg", {
	viewBox: "0 0 24 24",
	xmlns: "http://www.w3.org/2000/svg",
	width: t,
	height: t,
	fill: e,
	...r,
	className: "remixicon " + (n || "")
}, s.createElement("path", { d: "M9.9997 15.1709L19.1921 5.97852L20.6063 7.39273L9.9997 17.9993L3.63574 11.6354L5.04996 10.2212L9.9997 15.1709Z" })), Jr = ({ color: e = "currentColor", size: t = 24, className: n, ...r }) => s.createElement("svg", {
	viewBox: "0 0 24 24",
	xmlns: "http://www.w3.org/2000/svg",
	width: t,
	height: t,
	fill: e,
	...r,
	className: "remixicon " + (n || "")
}, s.createElement("path", { d: "M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22ZM17.4571 9.45711L11 15.9142L6.79289 11.7071L8.20711 10.2929L11 13.0858L16.0429 8.04289L17.4571 9.45711Z" })), Yr = ({ color: e = "currentColor", size: t = 24, className: n, ...r }) => s.createElement("svg", {
	viewBox: "0 0 24 24",
	xmlns: "http://www.w3.org/2000/svg",
	width: t,
	height: t,
	fill: e,
	...r,
	className: "remixicon " + (n || "")
}, s.createElement("path", { d: "M12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12C22 17.5228 17.5228 22 12 22ZM12 10.5858L9.17157 7.75736L7.75736 9.17157L10.5858 12L7.75736 14.8284L9.17157 16.2426L12 13.4142L14.8284 16.2426L16.2426 14.8284L13.4142 12L16.2426 9.17157L14.8284 7.75736L12 10.5858Z" })), Xr = ({ color: e = "currentColor", size: t = 24, className: n, ...r }) => s.createElement("svg", {
	viewBox: "0 0 24 24",
	xmlns: "http://www.w3.org/2000/svg",
	width: t,
	height: t,
	fill: e,
	...r,
	className: "remixicon " + (n || "")
}, s.createElement("path", { d: "M11.9997 10.5865L16.9495 5.63672L18.3637 7.05093L13.4139 12.0007L18.3637 16.9504L16.9495 18.3646L11.9997 13.4149L7.04996 18.3646L5.63574 16.9504L10.5855 12.0007L5.63574 7.05093L7.04996 5.63672L11.9997 10.5865Z" })), Zr = ({ color: e = "currentColor", size: t = 24, className: n, ...r }) => s.createElement("svg", {
	viewBox: "0 0 24 24",
	xmlns: "http://www.w3.org/2000/svg",
	width: t,
	height: t,
	fill: e,
	...r,
	className: "remixicon " + (n || "")
}, s.createElement("path", { d: "M23.0049 12.0028V14.0028C23.0049 17.3165 18.08 20.0028 12.0049 20.0028C6.03824 20.0028 1.18114 17.4116 1.00957 14.1797L1.00488 14.0028V12.0028C1.00488 15.3165 5.92975 18.0028 12.0049 18.0028C18.08 18.0028 23.0049 15.3165 23.0049 12.0028ZM12.0049 4.00281C18.08 4.00281 23.0049 6.6891 23.0049 10.0028C23.0049 13.3165 18.08 16.0028 12.0049 16.0028C5.92975 16.0028 1.00488 13.3165 1.00488 10.0028C1.00488 6.6891 5.92975 4.00281 12.0049 4.00281Z" })), Qr = ({ color: e = "currentColor", size: t = 24, className: n, ...r }) => s.createElement("svg", {
	viewBox: "0 0 24 24",
	xmlns: "http://www.w3.org/2000/svg",
	width: t,
	height: t,
	fill: e,
	...r,
	className: "remixicon " + (n || "")
}, s.createElement("path", { d: "M14.0049 2.00281C18.4232 2.00281 22.0049 5.58453 22.0049 10.0028C22.0049 13.2474 20.0733 16.0409 17.2973 17.296C16.0422 20.0718 13.249 22.0028 10.0049 22.0028C5.5866 22.0028 2.00488 18.4211 2.00488 14.0028C2.00488 10.7587 3.9359 7.96554 6.71122 6.71012C7.96681 3.93438 10.7603 2.00281 14.0049 2.00281ZM11.0049 9.00281H9.00488V10.0028C7.62417 10.0028 6.50488 11.1221 6.50488 12.5028C6.50488 13.8283 7.53642 14.9128 8.84051 14.9975L9.00488 15.0028H11.0049L11.0948 15.0109C11.328 15.0532 11.5049 15.2573 11.5049 15.5028C11.5049 15.7483 11.328 15.9524 11.0948 15.9948L11.0049 16.0028H7.00488V18.0028H9.00488V19.0028H11.0049V18.0028C12.3856 18.0028 13.5049 16.8835 13.5049 15.5028C13.5049 14.1773 12.4733 13.0928 11.1693 13.0081L11.0049 13.0028H9.00488L8.91501 12.9948C8.68176 12.9524 8.50488 12.7483 8.50488 12.5028C8.50488 12.2573 8.68176 12.0532 8.91501 12.0109L9.00488 12.0028H13.0049V10.0028H11.0049V9.00281ZM14.0049 4.00281C12.2214 4.00281 10.6196 4.78097 9.52064 6.01629C9.68133 6.00764 9.84254 6.00281 10.0049 6.00281C14.4232 6.00281 18.0049 9.58453 18.0049 14.0028C18.0049 14.1655 18 14.327 17.9905 14.4873C19.2265 13.3885 20.0049 11.7866 20.0049 10.0028C20.0049 6.6891 17.3186 4.00281 14.0049 4.00281Z" })), $r = ({ color: e = "currentColor", size: t = 24, className: n, ...r }) => s.createElement("svg", {
	viewBox: "0 0 24 24",
	xmlns: "http://www.w3.org/2000/svg",
	width: t,
	height: t,
	fill: e,
	...r,
	className: "remixicon " + (n || "")
}, s.createElement("path", { d: "M7.24264 17.9967H3V13.754L14.435 2.319C14.8256 1.92848 15.4587 1.92848 15.8492 2.319L18.6777 5.14743C19.0682 5.53795 19.0682 6.17112 18.6777 6.56164L7.24264 17.9967ZM3 19.9967H21V21.9967H3V19.9967Z" })), ei = ({ color: e = "currentColor", size: t = 24, className: n, ...r }) => s.createElement("svg", {
	viewBox: "0 0 24 24",
	xmlns: "http://www.w3.org/2000/svg",
	width: t,
	height: t,
	fill: e,
	...r,
	className: "remixicon " + (n || "")
}, s.createElement("path", { d: "M12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12C22 17.5228 17.5228 22 12 22ZM11 15V17H13V15H11ZM11 7V13H13V7H11Z" })), ti = ({ color: e = "currentColor", size: t = 24, className: n, ...r }) => s.createElement("svg", {
	viewBox: "0 0 24 24",
	xmlns: "http://www.w3.org/2000/svg",
	width: t,
	height: t,
	fill: e,
	...r,
	className: "remixicon " + (n || "")
}, s.createElement("path", { d: "M10 6V8H5V19H16V14H18V20C18 20.5523 17.5523 21 17 21H4C3.44772 21 3 20.5523 3 20V7C3 6.44772 3.44772 6 4 6H10ZM21 3V12L17.206 8.207L11.2071 14.2071L9.79289 12.7929L15.792 6.793L12 3H21Z" })), ni = ({ color: e = "currentColor", size: t = 24, className: n, ...r }) => s.createElement("svg", {
	viewBox: "0 0 24 24",
	xmlns: "http://www.w3.org/2000/svg",
	width: t,
	height: t,
	fill: e,
	...r,
	className: "remixicon " + (n || "")
}, s.createElement("path", { d: "M6.9998 6V3C6.9998 2.44772 7.44752 2 7.9998 2H19.9998C20.5521 2 20.9998 2.44772 20.9998 3V17C20.9998 17.5523 20.5521 18 19.9998 18H16.9998V20.9991C16.9998 21.5519 16.5499 22 15.993 22H4.00666C3.45059 22 3 21.5554 3 20.9991L3.0026 7.00087C3.0027 6.44811 3.45264 6 4.00942 6H6.9998ZM8.9998 6H16.9998V16H18.9998V4H8.9998V6Z" })), ri = ({ color: e = "currentColor", size: t = 24, className: n, ...r }) => s.createElement("svg", {
	viewBox: "0 0 24 24",
	xmlns: "http://www.w3.org/2000/svg",
	width: t,
	height: t,
	fill: e,
	...r,
	className: "remixicon " + (n || "")
}, s.createElement("path", { d: "M21 15.2426V21.0082C21 21.556 20.5551 22 20.0066 22H3.9934C3.44476 22 3 21.5511 3 20.9925V9H9C9.55228 9 10 8.55228 10 8V2H20.0017C20.5531 2 21 2.45531 21 2.9918V6.75736L12.0012 15.7562L11.995 19.995L16.2414 20.0012L21 15.2426ZM21.7782 8.80761L23.1924 10.2218L15.4142 18L13.9979 17.9979L14 16.5858L21.7782 8.80761ZM3 7L8 2.00318V7H3Z" })), ii = ({ color: e = "currentColor", size: t = 24, className: n, ...r }) => s.createElement("svg", {
	viewBox: "0 0 24 24",
	xmlns: "http://www.w3.org/2000/svg",
	width: t,
	height: t,
	fill: e,
	...r,
	className: "remixicon " + (n || "")
}, s.createElement("path", { d: "M20.0049 13.0028V20.0028C20.0049 20.5551 19.5572 21.0028 19.0049 21.0028H5.00488C4.4526 21.0028 4.00488 20.5551 4.00488 20.0028V13.0028H20.0049ZM14.5049 2.00281C16.4379 2.00281 18.0049 3.56981 18.0049 5.50281C18.0049 6.04001 17.8839 6.54895 17.6676 7.00385L21.0049 7.00281C21.5572 7.00281 22.0049 7.45052 22.0049 8.00281V11.0028C22.0049 11.5551 21.5572 12.0028 21.0049 12.0028H3.00488C2.4526 12.0028 2.00488 11.5551 2.00488 11.0028V8.00281C2.00488 7.45052 2.4526 7.00281 3.00488 7.00281L6.34219 7.00385C6.12591 6.54895 6.00488 6.04001 6.00488 5.50281C6.00488 3.56981 7.57189 2.00281 9.50488 2.00281C10.4849 2.00281 11.3708 2.40557 12.0061 3.05459C12.639 2.40557 13.5249 2.00281 14.5049 2.00281ZM9.50488 4.00281C8.67646 4.00281 8.00488 4.67438 8.00488 5.50281C8.00488 6.2825 8.59977 6.92326 9.36042 6.99594L9.50488 7.00281H11.0049V5.50281C11.0049 4.72311 10.41 4.08236 9.64934 4.00967L9.50488 4.00281ZM14.5049 4.00281L14.3604 4.00967C13.6473 4.07782 13.0799 4.64524 13.0117 5.35835L13.0049 5.50281V7.00281H14.5049L14.6493 6.99594C15.41 6.92326 16.0049 6.2825 16.0049 5.50281C16.0049 4.72311 15.41 4.08236 14.6493 4.00967L14.5049 4.00281Z" })), ai = ({ color: e = "currentColor", size: t = 24, className: n, ...r }) => s.createElement("svg", {
	viewBox: "0 0 24 24",
	xmlns: "http://www.w3.org/2000/svg",
	width: t,
	height: t,
	fill: e,
	...r,
	className: "remixicon " + (n || "")
}, s.createElement("path", { d: "M15.0049 2.00281C17.214 2.00281 19.0049 3.79367 19.0049 6.00281C19.0049 6.73184 18.8098 7.41532 18.4691 8.00392L23.0049 8.00281V10.0028H21.0049V20.0028C21.0049 20.5551 20.5572 21.0028 20.0049 21.0028H4.00488C3.4526 21.0028 3.00488 20.5551 3.00488 20.0028V10.0028H1.00488V8.00281L5.54065 8.00392C5.19992 7.41532 5.00488 6.73184 5.00488 6.00281C5.00488 3.79367 6.79574 2.00281 9.00488 2.00281C10.2001 2.00281 11.2729 2.52702 12.0058 3.35807C12.7369 2.52702 13.8097 2.00281 15.0049 2.00281ZM13.0049 10.0028H11.0049V20.0028H13.0049V10.0028ZM9.00488 4.00281C7.90031 4.00281 7.00488 4.89824 7.00488 6.00281C7.00488 7.05717 7.82076 7.92097 8.85562 7.99732L9.00488 8.00281H11.0049V6.00281C11.0049 5.00116 10.2686 4.1715 9.30766 4.02558L9.15415 4.00829L9.00488 4.00281ZM15.0049 4.00281C13.9505 4.00281 13.0867 4.81869 13.0104 5.85355L13.0049 6.00281V8.00281H15.0049C16.0592 8.00281 16.923 7.18693 16.9994 6.15207L17.0049 6.00281C17.0049 4.89824 16.1095 4.00281 15.0049 4.00281Z" })), oi = ({ color: e = "currentColor", size: t = 24, className: n, ...r }) => s.createElement("svg", {
	viewBox: "0 0 24 24",
	xmlns: "http://www.w3.org/2000/svg",
	width: t,
	height: t,
	fill: e,
	...r,
	className: "remixicon " + (n || "")
}, s.createElement("path", { d: "M12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12C22 17.5228 17.5228 22 12 22ZM11 11V17H13V11H11ZM11 7V9H13V7H11Z" })), si = ({ color: e = "currentColor", size: t = 24, className: n, ...r }) => s.createElement("svg", {
	viewBox: "0 0 24 24",
	xmlns: "http://www.w3.org/2000/svg",
	width: t,
	height: t,
	fill: e,
	...r,
	className: "remixicon " + (n || "")
}, s.createElement("path", { d: "M18.364 5.63604L16.9497 7.05025C15.683 5.7835 13.933 5 12 5C8.13401 5 5 8.13401 5 12C5 15.866 8.13401 19 12 19C15.866 19 19 15.866 19 12H21C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C14.4853 3 16.7353 4.00736 18.364 5.63604Z" })), ci = ({ color: e = "currentColor", size: t = 24, className: n, ...r }) => s.createElement("svg", {
	viewBox: "0 0 24 24",
	xmlns: "http://www.w3.org/2000/svg",
	width: t,
	height: t,
	fill: e,
	...r,
	className: "remixicon " + (n || "")
}, s.createElement("path", { d: "M12.0001 8.5L14.1161 13.5875L19.6085 14.0279L15.4239 17.6125L16.7023 22.9721L12.0001 20.1L7.29777 22.9721L8.57625 17.6125L4.3916 14.0279L9.88403 13.5875L12.0001 8.5ZM8.00005 2V11H6.00005V2H8.00005ZM18.0001 2V11H16.0001V2H18.0001ZM13.0001 2V7H11.0001V2H13.0001Z" })), li = ({ color: e = "currentColor", size: t = 24, className: n, ...r }) => s.createElement("svg", {
	viewBox: "0 0 24 24",
	xmlns: "http://www.w3.org/2000/svg",
	width: t,
	height: t,
	fill: e,
	...r,
	className: "remixicon " + (n || "")
}, s.createElement("path", { d: "M12 19C12.8284 19 13.5 19.6716 13.5 20.5C13.5 21.3284 12.8284 22 12 22C11.1716 22 10.5 21.3284 10.5 20.5C10.5 19.6716 11.1716 19 12 19ZM12 2C15.3137 2 18 4.68629 18 8C18 10.1646 17.2474 11.2907 15.3259 12.9231C13.3986 14.5604 13 15.2969 13 17H11C11 14.526 11.787 13.3052 14.031 11.3989C15.5479 10.1102 16 9.43374 16 8C16 5.79086 14.2091 4 12 4C9.79086 4 8 5.79086 8 8V9H6V8C6 4.68629 8.68629 2 12 2Z" })), ui = ({ color: e = "currentColor", size: t = 24, className: n, ...r }) => s.createElement("svg", {
	viewBox: "0 0 24 24",
	xmlns: "http://www.w3.org/2000/svg",
	width: t,
	height: t,
	fill: e,
	...r,
	className: "remixicon " + (n || "")
}, s.createElement("path", { d: "M12.0049 2C17.5277 2 22.0049 6.47715 22.0049 12C22.0049 17.5228 17.5277 22 12.0049 22C9.57847 22 7.3539 21.1358 5.62216 19.6985L5.37815 19.4892L6.27949 17.5875C7.73229 19.0759 9.76067 20 12.0049 20C16.4232 20 20.0049 16.4183 20.0049 12C20.0049 7.58172 16.4232 4 12.0049 4C7.66997 4 4.14034 7.44784 4.00869 11.7508L4.00488 12H6.50488L3.79854 17.7161C2.66796 16.096 2.00488 14.1254 2.00488 12C2.00488 6.47715 6.48204 2 12.0049 2ZM13.0049 6V8H15.5049V10H10.0049C9.72874 10 9.50488 10.2239 9.50488 10.5C9.50488 10.7455 9.68176 10.9496 9.91501 10.9919L10.0049 11H14.0049C15.3856 11 16.5049 12.1193 16.5049 13.5C16.5049 14.8807 15.3856 16 14.0049 16H13.0049V18H11.0049V16H8.50488V14H14.0049C14.281 14 14.5049 13.7761 14.5049 13.5C14.5049 13.2545 14.328 13.0504 14.0948 13.0081L14.0049 13H10.0049C8.62417 13 7.50488 11.8807 7.50488 10.5C7.50488 9.11929 8.62417 8 10.0049 8H11.0049V6H13.0049Z" })), di = ({ color: e = "currentColor", size: t = 24, className: n, ...r }) => s.createElement("svg", {
	viewBox: "0 0 24 24",
	xmlns: "http://www.w3.org/2000/svg",
	width: t,
	height: t,
	fill: e,
	...r,
	className: "remixicon " + (n || "")
}, s.createElement("path", { d: "M18.031 16.6168L22.3137 20.8995L20.8995 22.3137L16.6168 18.031C15.0769 19.263 13.124 20 11 20C6.032 20 2 15.968 2 11C2 6.032 6.032 2 11 2C15.968 2 20 6.032 20 11C20 13.124 19.263 15.0769 18.031 16.6168Z" })), fi = ({ color: e = "currentColor", size: t = 24, className: n, ...r }) => s.createElement("svg", {
	viewBox: "0 0 24 24",
	xmlns: "http://www.w3.org/2000/svg",
	width: t,
	height: t,
	fill: e,
	...r,
	className: "remixicon " + (n || "")
}, s.createElement("path", { d: "M19 11H5V13H19V11Z" })), pi = ({ color: e = "currentColor", size: t = 24, className: n, ...r }) => s.createElement("svg", {
	viewBox: "0 0 24 24",
	xmlns: "http://www.w3.org/2000/svg",
	width: t,
	height: t,
	fill: e,
	...r,
	className: "remixicon " + (n || "")
}, s.createElement("path", { d: "M22.0049 5.99979H15.0049C11.6912 5.99979 9.00488 8.68608 9.00488 11.9998C9.00488 15.3135 11.6912 17.9998 15.0049 17.9998H22.0049V19.9998C22.0049 20.5521 21.5572 20.9998 21.0049 20.9998H3.00488C2.4526 20.9998 2.00488 20.5521 2.00488 19.9998V3.99979C2.00488 3.4475 2.4526 2.99979 3.00488 2.99979H21.0049C21.5572 2.99979 22.0049 3.4475 22.0049 3.99979V5.99979ZM15.0049 7.99979H23.0049V15.9998H15.0049C12.7957 15.9998 11.0049 14.2089 11.0049 11.9998C11.0049 9.79065 12.7957 7.99979 15.0049 7.99979ZM15.0049 10.9998V12.9998H18.0049V10.9998H15.0049Z" })), mi = ({ color: e = "currentColor", size: t = 24, className: n, ...r }) => s.createElement("svg", {
	viewBox: "0 0 24 24",
	xmlns: "http://www.w3.org/2000/svg",
	width: t,
	height: t,
	fill: e,
	...r,
	className: "remixicon " + (n || "")
}, s.createElement("path", { d: "M10.007 2.10377C8.60544 1.65006 7.08181 2.28116 6.41156 3.59306L5.60578 5.17023C5.51004 5.35763 5.35763 5.51004 5.17023 5.60578L3.59306 6.41156C2.28116 7.08181 1.65006 8.60544 2.10377 10.007L2.64923 11.692C2.71404 11.8922 2.71404 12.1078 2.64923 12.308L2.10377 13.993C1.65006 15.3946 2.28116 16.9182 3.59306 17.5885L5.17023 18.3942C5.35763 18.49 5.51004 18.6424 5.60578 18.8298L6.41156 20.407C7.08181 21.7189 8.60544 22.35 10.007 21.8963L11.692 21.3508C11.8922 21.286 12.1078 21.286 12.308 21.3508L13.993 21.8963C15.3946 22.35 16.9182 21.7189 17.5885 20.407L18.3942 18.8298C18.49 18.6424 18.6424 18.49 18.8298 18.3942L20.407 17.5885C21.7189 16.9182 22.35 15.3946 21.8963 13.993L21.3508 12.308C21.286 12.1078 21.286 11.8922 21.3508 11.692L21.8963 10.007C22.35 8.60544 21.7189 7.08181 20.407 6.41156L18.8298 5.60578C18.6424 5.51004 18.49 5.35763 18.3942 5.17023L17.5885 3.59306C16.9182 2.28116 15.3946 1.65006 13.993 2.10377L12.308 2.64923C12.1078 2.71403 11.8922 2.71404 11.692 2.64923L10.007 2.10377ZM6.75977 11.7573L8.17399 10.343L11.0024 13.1715L16.6593 7.51465L18.0735 8.92886L11.0024 15.9999L6.75977 11.7573Z" })), hi = ({ color: e = "currentColor", size: t = 24, className: n, ...r }) => s.createElement("svg", {
	viewBox: "0 0 24 24",
	xmlns: "http://www.w3.org/2000/svg",
	width: t,
	height: t,
	fill: e,
	...r,
	className: "remixicon " + (n || "")
}, s.createElement("path", { d: "M10.5859 12L2.79297 4.20706L4.20718 2.79285L12.0001 10.5857L19.793 2.79285L21.2072 4.20706L13.4143 12L21.2072 19.7928L19.793 21.2071L12.0001 13.4142L4.20718 21.2071L2.79297 19.7928L10.5859 12Z" })), gi = ({ color: e = "currentColor", size: t = 24, className: n, ...r }) => s.createElement("svg", {
	viewBox: "0 0 24 24",
	xmlns: "http://www.w3.org/2000/svg",
	width: t,
	height: t,
	fill: e,
	...r,
	className: "remixicon " + (n || "")
}, s.createElement("path", { d: "M22 12C22 17.5228 17.5229 22 12 22C6.4772 22 2 17.5228 2 12C2 6.47715 6.4772 2 12 2V4C7.5817 4 4 7.58172 4 12C4 16.4183 7.5817 20 12 20C16.4183 20 20 16.4183 20 12C20 9.53614 18.8862 7.33243 17.1346 5.86492L15 8V2L21 2L18.5535 4.44656C20.6649 6.28002 22 8.9841 22 12Z" })), _i = 1.5, vi = 0, yi = class e {
	static create() {
		return new e();
	}
	currentId = vi;
	start(e, t) {
		this.clear(), this.currentId = setTimeout(() => {
			this.currentId = vi, t();
		}, e);
	}
	isStarted() {
		return this.currentId !== vi;
	}
	clear = () => {
		this.currentId !== vi && (clearTimeout(this.currentId), this.currentId = vi);
	};
	disposeEffect = () => this.clear;
};
function bi() {
	let e = H(yi.create).current;
	return Bn(e.disposeEffect), e;
}
// ../../node_modules/@base-ui/react/button/Button.mjs
var xi = /*#__PURE__*/ o.forwardRef(function(e, t) {
	let { render: n, className: r, disabled: i = !1, focusableWhenDisabled: a = !1, nativeButton: o = !0, style: s, ...c } = e, { getButtonProps: l, buttonRef: u } = Dr({
		disabled: i,
		focusableWhenDisabled: a,
		native: o
	});
	return Se("button", e, {
		state: { disabled: i },
		ref: [t, u],
		props: [c, l]
	});
});
process.env.NODE_ENV !== "production" && (xi.displayName = "Button");
// ../ui-foundation/src/lib/adopted/NativeButton.tsx
var Si = d(function(e, t) {
	return /* @__PURE__ */ w(xi, {
		...e,
		nativeButton: !0,
		render: /* @__PURE__ */ w("button", {
			"data-pc-ui": "",
			ref: t
		})
	});
}), Ci = l(null);
function wi({ container: e, children: t }) {
	return /* @__PURE__ */ w(Ci.Provider, {
		value: e,
		children: t
	});
}
var Ti = () => m(Ci), Ei = typeof window > "u" ? g : v, Di = l(!0);
function Oi() {
	return m(Di);
}
function ki({ visible: e, children: t, inherit: n = !0 }) {
	let r = Oi();
	return /* @__PURE__ */ w(Di.Provider, {
		value: (!n || r) && e,
		children: t
	});
}
function Ai(e, t) {
	let n = Oi(), [r, i] = x(!1);
	return !n && e && !r && i(!0), !e && r && i(!1), Ei(() => {
		r && e && t?.();
	}, [
		r,
		e,
		t
	]), e && n && !r;
}
// ../../node_modules/@base-ui/utils/fastHooks.mjs
var ji = [], Mi = void 0;
function Ni() {
	return Mi;
}
function Pi(e) {
	ji.push(e);
}
function Fi(e) {
	let t = (t, n) => {
		let r = H(Li).current, i;
		try {
			Mi = r;
			for (let e of ji) e.before(r);
			i = e(t, n);
			for (let e of ji) e.after(r);
			r.didInitialize = !0;
		} finally {
			Mi = void 0;
		}
		return i;
	};
	return t.displayName = e.displayName || e.name, t;
}
function Ii(e) {
	return /*#__PURE__*/ o.forwardRef(Fi(e));
}
function Li() {
	return { didInitialize: !1 };
}
// ../../node_modules/@base-ui/react/tooltip/root/TooltipRootContext.mjs
var Ri = /*#__PURE__*/ o.createContext(void 0);
process.env.NODE_ENV !== "production" && (Ri.displayName = "TooltipRootContext");
function zi(e) {
	let t = o.useContext(Ri);
	if (t === void 0 && !e) throw Error(process.env.NODE_ENV === "production" ? re(72) : "Base UI: TooltipRootContext is missing. Tooltip parts must be placed within <Tooltip.Root>.");
	return t;
}
// ../../node_modules/@base-ui/utils/platform/shared.mjs
function Bi() {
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
}
var { userAgent: Vi, platform: Hi, maxTouchPoints: Ui } = Bi(), Wi = Vi.toLowerCase(), Gi = Hi.toLowerCase(), Ki = /^i(os$|p)/.test(Gi) || Gi === "macintel" && Ui > 1, qi = "android", Ji = Gi === qi || Wi.includes(qi), Yi = !Ki && Gi.startsWith("mac");
Gi.startsWith("win"), !Ji && /^(linux|chrome os)/.test(Gi);
var Xi = Yi || Ki, Zi = typeof CSS < "u" && !!CSS.supports?.("-webkit-backdrop-filter:none"), Qi = !Zi && Wi.includes("firefox");
!Zi && Wi.includes("chrom");
// ../../node_modules/@base-ui/utils/platform/screen-reader.mjs
var $i = Xi, ea = /jsdom|happydom/.test(Wi);
// ../../node_modules/@base-ui/react/floating-ui-react/utils/event.mjs
function ta(e) {
	e.preventDefault(), e.stopPropagation();
}
function na(e) {
	return "nativeEvent" in e;
}
function ra(e) {
	return e.pointerType === "" && e.isTrusted ? !0 : Ji && e.pointerType ? e.type === "click" && e.buttons === 1 : e.detail === 0 && !e.pointerType;
}
function ia(e) {
	return ea ? !1 : !Ji && e.width === 0 && e.height === 0 || Ji && e.width === 1 && e.height === 1 && e.pressure === 0 && e.detail === 0 && e.pointerType === "mouse" || e.width < 1 && e.height < 1 && e.pressure === 0 && e.detail === 0 && e.pointerType === "touch";
}
function aa(e, t) {
	let n = ["mouse", "pen"];
	return t || n.push("", void 0), n.includes(e);
}
function oa(e) {
	let t = e.type;
	return t === "click" || t === "mousedown" || t === "keydown" || t === "keyup";
}
// ../../node_modules/@base-ui/utils/shadowDom.mjs
function sa(e) {
	let t = e.activeElement;
	for (; t?.shadowRoot?.activeElement != null;) t = t.shadowRoot.activeElement;
	return t;
}
function Q(e, t) {
	if (!e || !t) return !1;
	let n = t.getRootNode?.();
	if (e.contains(t)) return !0;
	if (n && ir(n)) {
		let n = t;
		for (; n;) {
			if (e === n) return !0;
			n = n.parentNode || n.host;
		}
	}
	return !1;
}
function ca(e) {
	return "composedPath" in e ? e.composedPath()[0] ?? e.target : e.target;
}
// ../../node_modules/@base-ui/react/floating-ui-react/utils/constants.mjs
var la = "data-base-ui-focusable", ua = "input:not([type='hidden']):not([disabled]),[contenteditable]:not([contenteditable='false']),textarea:not([disabled])", da = "ArrowLeft", fa = "ArrowRight", pa = "ArrowUp", ma = "ArrowDown", ha = "data-open", ga = "data-closed", _a = qn, va = Jn, ya = "data-anchor-hidden", ba = "data-popup-open", xa = "data-pressed", Sa = { [ba]: "" }, Ca = {
	[ba]: "",
	[xa]: ""
}, wa = { [ha]: "" }, Ta = { [ga]: "" }, Ea = { [ya]: "" }, Da = { open(e) {
	return e ? Sa : null;
} }, Oa = { open(e) {
	return e ? Ca : null;
} }, ka = {
	open(e) {
		return e ? wa : Ta;
	},
	anchorHidden(e) {
		return e ? Ea : null;
	}
}, Aa = {
	...ka,
	...Zn
}, ja = "data-trigger-disabled";
// ../../node_modules/@base-ui/react/floating-ui-react/utils/element.mjs
function Ma(e, t) {
	if (!X(e)) return !1;
	let n = e;
	if (t.hasElement(n)) return !n.hasAttribute(ja);
	for (let [, e] of t.entries()) if (Q(e, n)) return !e.hasAttribute(ja);
	return !1;
}
function Na(e, t) {
	if (t == null) return !1;
	if ("composedPath" in e) return e.composedPath().includes(t);
	let n = e;
	return n.target != null && t.contains(n.target);
}
function Pa(e) {
	return e.matches("html,body");
}
function Fa(e) {
	return rr(e) && e.matches("input:not([type='hidden']):not([disabled]),[contenteditable]:not([contenteditable='false']),textarea:not([disabled])");
}
function Ia(e) {
	return e?.closest(`button,a[href],[role="button"],select,[tabindex]:not([tabindex="-1"]),${ua}`) != null;
}
function La(e) {
	return e ? e.getAttribute("role") === "combobox" && Fa(e) : !1;
}
function Ra(e) {
	if (!e || ea) return !0;
	try {
		return e.matches(":focus-visible");
	} catch {
		return !0;
	}
}
function za(e) {
	return e ? e.hasAttribute("data-base-ui-focusable") ? e : e.querySelector("[data-base-ui-focusable]") || e : null;
}
// ../../node_modules/@base-ui/react/floating-ui-react/hooks/useHoverShared.mjs
function Ba(e, t) {
	return t != null && !aa(t) ? 0 : typeof e == "function" ? e() : e;
}
function Va(e, t, n) {
	let r = Ba(e, n);
	return typeof r == "number" ? r : r?.[t];
}
function Ha(e) {
	return typeof e == "function" ? e() : e;
}
function Ua(e, t) {
	return t || e === "click" || e === "mousedown";
}
function Wa(e) {
	return e?.includes("mouse") && e !== "mousedown";
}
// ../../node_modules/@base-ui/react/floating-ui-react/components/FloatingDelayGroup.mjs
var Ga = /*#__PURE__*/ o.createContext({
	hasProvider: !1,
	timeoutMs: 0,
	delayRef: { current: 0 },
	initialDelayRef: { current: 0 },
	timeout: new yi(),
	currentIdRef: { current: null },
	currentContextRef: { current: null }
});
process.env.NODE_ENV !== "production" && (Ga.displayName = "FloatingDelayGroupContext");
function Ka(e, t) {
	e.current = t.current;
}
function qa(e, t = { open: !1 }) {
	let { open: n } = t, r = "rootStore" in e ? e.rootStore : e, i = r.useState("floatingId"), { currentIdRef: a, delayRef: s, timeoutMs: c, initialDelayRef: l, currentContextRef: u, hasProvider: d, timeout: f } = o.useContext(Ga), [p, m] = o.useState(!1), h = o.useRef(n);
	return J(() => {
		h.current = n;
	}, [n]), J(() => {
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
	]), J(() => {
		if (!n) return;
		let e = u.current, t = a.current;
		f.clear(), u.current = {
			onOpenChange: r.setOpen,
			setIsInstantPhase: m
		}, a.current = i, s.current = {
			open: 0,
			close: Va(l.current, "close")
		}, t !== null && t !== i ? (m(!0), e?.setIsInstantPhase(!0), e?.onOpenChange(!1, Y(mn))) : (m(!1), e?.setIsInstantPhase(!1));
	}, [
		n,
		i,
		r,
		a,
		s,
		l,
		u,
		f
	]), J(() => () => {
		if (a.current === i) {
			if (u.current = null, !h.current) return;
			a.current = null, Ka(s, l), f.clear();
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
// ../../node_modules/@base-ui/utils/mergeCleanups.mjs
function Ja(...e) {
	return () => {
		for (let t = 0; t < e.length; t += 1) {
			let n = e[t];
			n && n();
		}
	};
}
// ../../node_modules/@base-ui/utils/visuallyHidden.mjs
var Ya = {
	clipPath: "inset(50%)",
	overflow: "hidden",
	whiteSpace: "nowrap",
	border: 0,
	padding: 0,
	width: 1,
	height: 1,
	margin: -1
}, Xa = {
	...Ya,
	position: "fixed",
	top: 0,
	left: 0
}, Za = {
	...Ya,
	position: "absolute"
}, Qa = /*#__PURE__*/ o.forwardRef(function(e, t) {
	let [n, r] = o.useState();
	J(() => {
		$i && Zi && r("button");
	}, []);
	let i = {
		tabIndex: 0,
		role: n
	};
	return /*#__PURE__*/ w("span", {
		...e,
		ref: t,
		style: Xa,
		"aria-hidden": !n || void 0,
		...i,
		"data-base-ui-focus-guard": ""
	});
});
process.env.NODE_ENV !== "production" && (Qa.displayName = "FocusGuard");
// ../../node_modules/@floating-ui/utils/dist/floating-ui.utils.mjs
var $a = Math.min, eo = Math.max, to = Math.round, no = Math.floor, ro = (e) => ({
	x: e,
	y: e
}), io = {
	left: "right",
	right: "left",
	bottom: "top",
	top: "bottom"
};
function ao(e, t, n) {
	return eo(e, $a(t, n));
}
function oo(e, t) {
	return typeof e == "function" ? e(t) : e;
}
function so(e) {
	return e.split("-")[0];
}
function co(e) {
	return e.split("-")[1];
}
function lo(e) {
	return e === "x" ? "y" : "x";
}
function uo(e) {
	return e === "y" ? "height" : "width";
}
function fo(e) {
	let t = e[0];
	return t === "t" || t === "b" ? "y" : "x";
}
function po(e) {
	return lo(fo(e));
}
function mo(e, t, n) {
	n === void 0 && (n = !1);
	let r = co(e), i = po(e), a = uo(i), o = i === "x" ? r === (n ? "end" : "start") ? "right" : "left" : r === "start" ? "bottom" : "top";
	return t.reference[a] > t.floating[a] && (o = Co(o)), [o, Co(o)];
}
function ho(e) {
	let t = Co(e);
	return [
		go(e),
		t,
		go(t)
	];
}
function go(e) {
	return e.includes("start") ? e.replace("start", "end") : e.replace("end", "start");
}
var _o = ["left", "right"], vo = ["right", "left"], yo = ["top", "bottom"], bo = ["bottom", "top"];
function xo(e, t, n) {
	switch (e) {
		case "top":
		case "bottom": return n ? t ? vo : _o : t ? _o : vo;
		case "left":
		case "right": return t ? yo : bo;
		default: return [];
	}
}
function So(e, t, n, r) {
	let i = co(e), a = xo(so(e), n === "start", r);
	return i && (a = a.map((e) => e + "-" + i), t && (a = a.concat(a.map(go)))), a;
}
function Co(e) {
	let t = so(e);
	return io[t] + e.slice(t.length);
}
function wo(e) {
	return {
		top: e.top ?? 0,
		right: e.right ?? 0,
		bottom: e.bottom ?? 0,
		left: e.left ?? 0
	};
}
function To(e) {
	return typeof e == "number" ? {
		top: e,
		right: e,
		bottom: e,
		left: e
	} : wo(e);
}
function Eo(e) {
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
function Do(e, t, n) {
	return Math.floor(e / t) !== n;
}
function Oo(e, t) {
	return t < 0 || t >= e.length;
}
function ko(e, t) {
	return jo(e.current, { disabledIndices: t });
}
function Ao(e, t) {
	return jo(e.current, {
		decrement: !0,
		startingIndex: e.current.length,
		disabledIndices: t
	});
}
function jo(e, { startingIndex: t = -1, decrement: n = !1, disabledIndices: r, amount: i = 1 } = {}) {
	let a = t;
	do
		a += n ? -i : i;
	while (a >= 0 && a <= e.length - 1 && No(e, a, r));
	return a;
}
function Mo(e, { event: t, orientation: n, loopFocus: r, onLoop: i, rtl: a, cols: o, disabledIndices: s, minIndex: c, maxIndex: l, prevIndex: u, stopEvent: d = !1 }) {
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
					if (!No(e, n, s)) return n;
				}
			}
		}, x = (t) => {
			if (!v || u === -1) return;
			let n = u % y, i = t === "up" ? -y : y, a = l - l % y, o = no(l / y) + 1;
			for (let t = u - n + i, c = 0; c < o; c += 1, t += i) {
				if (t < 0 || t > l) {
					if (!r) return;
					t = t < 0 ? a : 0;
				}
				let i = Math.min(t + y - 1, l);
				for (let r = Math.min(t + n, i); r >= t; --r) if (!No(e, r, s)) return r;
			}
		};
		d && ta(t);
		let S = b(p) ?? x(p);
		if (S !== void 0) f = S;
		else if (u === -1) f = p === "up" ? l : c;
		else if (f = jo(e, {
			startingIndex: u,
			amount: y,
			decrement: p === "up",
			disabledIndices: s
		}), r) {
			if (p === "up" && (u - y < c || f < 0)) {
				let e = u % y, n = l % y, r = l - (n - e);
				f = n === e ? l : n > e ? r : r - y, i && (f = i(t, u, f));
			}
			p === "down" && u + y > l && (f = jo(e, {
				startingIndex: u % y - y,
				amount: y,
				disabledIndices: s
			}), i && (f = i(t, u, f)));
		}
		Oo(e, f) && (f = u);
	}
	if (n === "both") {
		let n = no(u / o);
		t.key === (a ? "ArrowLeft" : "ArrowRight") && (d && ta(t), u % o === o - 1 ? r && (f = jo(e, {
			startingIndex: u - u % o - 1,
			disabledIndices: s
		}), i && (f = i(t, u, f))) : (f = jo(e, {
			startingIndex: u,
			disabledIndices: s
		}), r && Do(f, o, n) && (f = jo(e, {
			startingIndex: u - u % o - 1,
			disabledIndices: s
		}), i && (f = i(t, u, f)))), Do(f, o, n) && (f = u)), t.key === (a ? "ArrowRight" : "ArrowLeft") && (d && ta(t), u % o === 0 ? r && (f = jo(e, {
			startingIndex: u + (o - u % o),
			decrement: !0,
			disabledIndices: s
		}), i && (f = i(t, u, f))) : (f = jo(e, {
			startingIndex: u,
			decrement: !0,
			disabledIndices: s
		}), r && Do(f, o, n) && (f = jo(e, {
			startingIndex: u + (o - u % o),
			decrement: !0,
			disabledIndices: s
		}), i && (f = i(t, u, f)))), Do(f, o, n) && (f = u));
		let c = no(l / o) === n;
		Oo(e, f) && (r && c ? (f = t.key === (a ? "ArrowRight" : "ArrowLeft") ? l : jo(e, {
			startingIndex: u - u % o - 1,
			disabledIndices: s
		}), i && (f = i(t, u, f))) : f = u);
	}
	return f;
}
function No(e, t, n) {
	if (typeof n == "function" ? n(t) : n?.includes(t) ?? !1) return !0;
	let r = e[t];
	return r ? !Fo(r) || r.matches(":disabled") ? !0 : !n && (r.hasAttribute("disabled") || r.getAttribute("aria-disabled") === "true") : !1;
}
function Po(e) {
	return e.visibility === "hidden" || e.visibility === "collapse";
}
function Fo(e, t = e ? gr(e) : null) {
	return !e || !e.isConnected || !t || Po(t) ? !1 : typeof e.checkVisibility == "function" ? e.checkVisibility() : t.display !== "none" && t.display !== "contents";
}
// ../../node_modules/@base-ui/react/floating-ui-react/utils/tabbable.mjs
var Io = "a[href],button,input,select,textarea,summary,details,iframe,object,embed,[tabindex],[contenteditable]:not([contenteditable=\"false\"]),audio[controls],video[controls]";
function Lo(e) {
	let t = e.assignedSlot;
	if (t) return t;
	if (e.parentElement) return e.parentElement;
	let n = e.getRootNode();
	return ir(n) ? n.host : null;
}
function Ro(e) {
	for (let t of Array.from(e.children)) if ($n(t) === "summary") return t;
	return null;
}
function zo(e, t) {
	let n = Ro(t);
	return !!n && (e === n || Q(n, e));
}
function Bo(e) {
	let t = e ? $n(e) : "";
	return e != null && e.matches(Io) && (t !== "summary" || e.parentElement != null && $n(e.parentElement) === "details" && Ro(e.parentElement) === e) && (t !== "details" || Ro(e) == null) && (t !== "input" || e.type !== "hidden");
}
function Vo(e) {
	if (!Bo(e) || !e.isConnected || e.matches(":disabled")) return !1;
	for (let t = e; t; t = Lo(t)) {
		let n = t !== e, r = $n(t) === "slot";
		if (t.hasAttribute("inert") || n && $n(t) === "details" && !t.open && !zo(e, t) || t.hasAttribute("hidden") || !r && !Ho(t, n)) return !1;
	}
	return !0;
}
function Ho(e, t) {
	let n = gr(e);
	return t ? n.display !== "none" : Fo(e, n);
}
function Uo(e) {
	let t = e.tabIndex;
	if (t < 0) {
		let t = $n(e);
		if (t === "details" || t === "audio" || t === "video" || rr(e) && e.isContentEditable) return 0;
	}
	return t;
}
function Wo(e) {
	if ($n(e) !== "input") return null;
	let t = e;
	return t.type === "radio" && t.name !== "" ? t : null;
}
function Go(e, t) {
	let n = Wo(e);
	if (!n) return !0;
	let r = t.find((e) => {
		let t = Wo(e);
		return t?.name === n.name && t.form === n.form && t.checked;
	});
	return r ? r === n : t.find((e) => {
		let t = Wo(e);
		return t?.name === n.name && t.form === n.form;
	}) === n;
}
function Ko(e) {
	if (rr(e) && $n(e) === "slot") {
		let t = e.assignedElements({ flatten: !0 });
		if (t.length > 0) return t;
	}
	return rr(e) && e.shadowRoot ? Array.from(e.shadowRoot.children) : Array.from(e.children);
}
function qo(e, t) {
	Ko(e).forEach((e) => {
		Bo(e) && t.push(e), qo(e, t);
	});
}
function Jo(e, t, n) {
	Ko(e).forEach((e) => {
		rr(e) && e.matches(t) && n.push(e), Jo(e, t, n);
	});
}
function Yo(e) {
	return Vo(e) && Uo(e) >= 0;
}
function Xo(e) {
	let t = [];
	return qo(e, t), t.filter(Vo);
}
function Zo(e) {
	let t = Xo(e);
	return t.filter((e) => Uo(e) >= 0 && Go(e, t));
}
function Qo(e, t) {
	let n = Zo(e), r = n.length;
	if (r === 0) return;
	let i = sa(Tr(e)), a = n.indexOf(i);
	return n[a === -1 ? t === 1 ? 0 : r - 1 : a + t];
}
function $o(e) {
	return Qo(Tr(e).body, 1) || e;
}
function es(e) {
	return Qo(Tr(e).body, -1) || e;
}
function ts(e, t) {
	if (!e) return null;
	let n = Zo(Tr(e).body), r = n.length;
	if (r === 0) return null;
	let i = n.indexOf(e);
	return i === -1 ? null : n[(i + t + r) % r];
}
function ns(e) {
	return ts(e, 1);
}
function rs(e) {
	return ts(e, -1);
}
function is(e, t) {
	let n = t || e.currentTarget, r = e.relatedTarget;
	return !r || !Q(n, r);
}
function as(e) {
	Zo(e).forEach((e) => {
		e.dataset.tabindex = e.getAttribute("tabindex") || "", e.setAttribute("tabindex", "-1");
	});
}
function os(e) {
	let t = [];
	Jo(e, "[data-tabindex]", t), t.forEach((e) => {
		let t = e.dataset.tabindex;
		delete e.dataset.tabindex, t ? e.setAttribute("tabindex", t) : e.removeAttribute("tabindex");
	});
}
// ../../node_modules/@base-ui/react/floating-ui-react/utils/nodes.mjs
function ss(e, t, n = !0) {
	return e.filter((e) => e.parentId === t).flatMap((t) => [...!n || t.context?.open ? [t] : [], ...ss(e, t.id, n)]);
}
function cs(e, t) {
	let n = [], r = e.find((e) => e.id === t)?.parentId;
	for (; r;) {
		let t = e.find((e) => e.id === r);
		r = t?.parentId, t && (n = n.concat(t));
	}
	return n;
}
// ../../node_modules/@base-ui/react/floating-ui-react/utils/createAttribute.mjs
function ls(e) {
	return `data-base-ui-${e}`;
}
// ../../node_modules/@base-ui/react/internals/constants.mjs
var us = { style: { transition: "none" } }, ds = "data-base-ui-click-trigger", fs = "data-base-ui-swipe-ignore", ps = "data-swipe-ignore", ms = `[${fs}]`, hs = `[${ps}]`, gs = { fallbackAxisSide: "none" }, _s = { fallbackAxisSide: "end" }, vs = {
	clipPath: "inset(50%)",
	position: "fixed",
	top: 0,
	left: 0
}, ys = /*#__PURE__*/ o.createContext(null);
process.env.NODE_ENV !== "production" && (ys.displayName = "PortalContext");
var bs = () => o.useContext(ys), xs = ls("portal");
function Ss(e = {}) {
	let { ref: t, container: n, componentProps: r = ve, elementProps: i } = e, a = fn(), s = bs()?.portalNode, [c, l] = o.useState(null), [u, d] = o.useState(null), f = q((e) => {
		e !== null && d(e);
	}), p = o.useRef(null);
	J(() => {
		if (n === null) {
			p.current && (p.current = null, d(null), l(null));
			return;
		}
		let e = (n && (nr(n) ? n : n.current)) ?? s ?? document.body;
		e == null ? p.current && (p.current = null, d(null), l(null)) : p.current !== e && (p.current = e, d(null), l(e));
	}, [n, s]);
	let m = Se("div", r, {
		ref: [t, f],
		props: [{
			id: a,
			[xs]: ""
		}, i]
	}), h = (e) => c && m ? E.createPortal(o.cloneElement(m, { children: e }), c) : null;
	return {
		node: u,
		nodeId: /*#__PURE__*/ o.isValidElement(m) ? m.props.id : void 0,
		subtree: h(null),
		renderSubtree: h
	};
}
var Cs = /*#__PURE__*/ o.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, children: a, container: s, portalOwnerRole: c, ...l } = e, { node: u, nodeId: d, renderSubtree: f } = Ss({
		container: s,
		ref: t,
		componentProps: e,
		elementProps: l
	}), p = o.useRef(null), m = o.useRef(null), h = o.useRef(null), g = o.useRef(null), [_, v] = o.useState(null), y = o.useRef(!1), b = _?.modal, x = _?.open, S = !!_ && !_.modal && _.open && !!u;
	o.useEffect(() => {
		if (!u || b) return;
		function e(e) {
			u && e.relatedTarget && is(e) && (e.type === "focusin" ? y.current &&= (os(u), !1) : (as(u), y.current = !0));
		}
		return Ja(Z(u, "focusin", e, !0), Z(u, "focusout", e, !0));
	}, [u, b]), J(() => {
		u && x === !0 && y.current && (os(u), y.current = !1);
	}, [x, u]);
	let C = o.useMemo(() => ({
		beforeOutsideRef: p,
		afterOutsideRef: m,
		beforeInsideRef: h,
		afterInsideRef: g,
		portalNode: u,
		setFocusManagerState: v
	}), [u]);
	return /*#__PURE__*/ T(o.Fragment, { children: [/*#__PURE__*/ T(ys.Provider, {
		value: C,
		children: [
			S && u && /*#__PURE__*/ w(Qa, {
				"data-type": "outside",
				ref: p,
				onFocus: (e) => {
					is(e, u) ? h.current?.focus() : es(_ ? _.domReference : null)?.focus();
				}
			}),
			S && u && /*#__PURE__*/ w("span", {
				role: c,
				"aria-owns": d,
				style: vs
			}),
			f(u ? a : null),
			S && u && /*#__PURE__*/ w(Qa, {
				"data-type": "outside",
				ref: m,
				onFocus: (e) => {
					is(e, u) ? g.current?.focus() : ($o(_ ? _.domReference : null)?.focus(), _?.closeOnFocusOut && _?.onOpenChange(!1, Y("focus-out", e.nativeEvent)));
				}
			})
		]
	})] });
});
process.env.NODE_ENV !== "production" && (Cs.displayName = "FloatingPortal");
// ../../node_modules/@base-ui/react/floating-ui-react/utils/createEventEmitter.mjs
function ws() {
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
var Ts = class {
	nodesRef = { current: [] };
	events = ws();
	addNode(e) {
		this.nodesRef.current.push(e);
	}
	removeNode(e) {
		let t = this.nodesRef.current.findIndex((t) => t === e);
		t !== -1 && this.nodesRef.current.splice(t, 1);
	}
}, Es = /*#__PURE__*/ o.createContext(null);
process.env.NODE_ENV !== "production" && (Es.displayName = "FloatingNodeContext");
var Ds = /*#__PURE__*/ o.createContext(null);
process.env.NODE_ENV !== "production" && (Ds.displayName = "FloatingTreeContext");
var Os = () => o.useContext(Es)?.id || null, ks = (e) => {
	let t = o.useContext(Ds);
	return e ?? t;
};
function As(e) {
	let t = fn(), n = ks(e), r = Os();
	return J(() => {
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
function js(e) {
	let { children: t, id: n } = e, r = Os();
	return /*#__PURE__*/ w(Es.Provider, {
		value: o.useMemo(() => ({
			id: n,
			parentId: r
		}), [n, r]),
		children: t
	});
}
function Ms(e) {
	let { children: t, externalTree: n } = e, r = H(() => n ?? new Ts()).current;
	return /*#__PURE__*/ w(Ds.Provider, {
		value: r,
		children: t
	});
}
// ../../node_modules/@base-ui/react/floating-ui-react/hooks/useClientPoint.mjs
function Ns(e, t) {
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
			return n == null && t.x && o && (n = a.x - t.x), r == null && t.y && s && (r = a.y - t.y), d -= n || 0, f -= r || 0, l = 0, u = 0, !i || c ? (l = t.axis === "y" ? a.width : 0, u = t.axis === "x" ? a.height : 0, d = o && t.x != null ? t.x : d, f = s && t.y != null ? t.y : f) : i && !c && (u = t.axis === "x" ? a.height : u, l = t.axis === "y" ? a.width : l), i = !0, {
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
function Ps(e) {
	return e != null && e.clientX != null;
}
function Fs(e, t = {}) {
	let { enabled: n = !0, axis: r = "both" } = t, i = "rootStore" in e ? e.rootStore : e, a = i.useState("open"), s = i.useState("floatingElement"), c = i.useState("domReferenceElement"), l = i.context.dataRef, u = o.useRef(!1), d = o.useRef(null), [f, p] = o.useState(), [m, h] = o.useState([]), g = q((e) => {
		i.set("positionReference", e);
	}), _ = q((e, t, n) => {
		u.current || (!l.current.openEvent || Ps(l.current.openEvent)) && i.set("positionReference", Ns(n ?? c, {
			x: e,
			y: t,
			axis: r,
			dataRef: l,
			pointerType: f
		}));
	}), v = q((e) => {
		a ? d.current || (_(e.clientX, e.clientY, e.currentTarget), h([])) : _(e.clientX, e.clientY, e.currentTarget);
	}), y = aa(f) ? s : a;
	o.useEffect(() => {
		if (!n) {
			g(c);
			return;
		}
		if (!y) return;
		function e() {
			d.current?.(), d.current = null;
		}
		let t = er(s);
		function r(t) {
			let n = ca(t);
			Q(s, n) ? e() : _(t.clientX, t.clientY);
		}
		return !l.current.openEvent || Ps(l.current.openEvent) ? d.current = Z(t, "mousemove", r) : g(c), e;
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
function Is() {
	return !1;
}
function Ls(e) {
	return {
		escapeKey: typeof e == "boolean" ? e : e?.escapeKey ?? !1,
		outsidePress: typeof e == "boolean" ? e : e?.outsidePress ?? !0
	};
}
function Rs(e, t = {}) {
	let { enabled: n = !0, escapeKey: r = !0, outsidePress: i = !0, outsidePressEvent: a = "sloppy", referencePress: s = Is, bubbles: c, externalTree: l } = t, u = "rootStore" in e ? e.rootStore : e, d = u.useState("open"), f = u.useState("floatingElement"), { dataRef: p, events: m } = u.context, h = ks(l), g = q(typeof i == "function" ? i : () => !1), _ = typeof i == "function" ? g : i, v = _ !== !1, y = q(() => a), { escapeKey: b, outsidePress: x } = Ls(c), S = o.useRef(!1), C = o.useRef(!1), w = o.useRef(!1), T = o.useRef(!1), E = o.useRef(!1), D = o.useRef(""), O = o.useRef(null), k = bi(), A = bi(), j = q(() => {
		A.clear(), p.current.insideReactTree = !1;
	}), M = q((e) => {
		let t = p.current.floatingContext?.nodeId;
		return (h ? ss(h.nodesRef.current, t) : []).some((t) => t.context?.open && !t.context.dataRef.current[e]);
	}), N = q((e) => Na(e, u.select("floatingElement")) || Na(e, u.select("domReferenceElement"))), P = q((e) => {
		s() && u.setOpen(!1, Y(hn, e.nativeEvent));
	}), F = q((e) => {
		if (!d || !n || !r || e.key !== "Escape" || E.current || !b && M("__escapeKeyBubbles")) return;
		let t = Y(En, na(e) ? e.nativeEvent : e);
		u.setOpen(!1, t), t.isCanceled || e.preventDefault(), !b && !t.isPropagationAllowed && e.stopPropagation();
	}), I = q(() => {
		p.current.insideReactTree = !0, A.start(0, j);
	}), L = q((e) => {
		if (!d || !n || e.button !== 0) return;
		let t = ca(e.nativeEvent);
		Q(u.select("floatingElement"), t) && (S.current || (S.current = !0, C.current = !1));
	}), ee = q((e) => {
		d && n && (e.defaultPrevented || e.nativeEvent.defaultPrevented) && S.current && (C.current = !0);
	});
	o.useEffect(() => {
		function e(e) {
			e.open || (T.current = !1);
		}
		return m.on("openchange", e), () => {
			m.off("openchange", e);
		};
	}, [m]), o.useEffect(() => {
		if (!d || !n) return d || (T.current = !1), j;
		p.current.__escapeKeyBubbles = b, p.current.__outsidePressBubbles = x;
		let e = new yi(), t = new yi(), i = Tr(f);
		function a() {
			e.clear(), E.current = !0;
		}
		function o() {
			e.start(Zi ? 5 : 0, () => {
				E.current = !1;
			});
		}
		function s() {
			w.current = !0, t.start(0, () => {
				w.current = !1;
			});
		}
		function c() {
			S.current = !1, C.current = !1;
		}
		function l() {
			let e = D.current, t = e === "pen" || !e ? "mouse" : e, n = y(), r = typeof n == "function" ? n() : n;
			return typeof r == "string" ? r : r[t];
		}
		function m(e) {
			let t = l();
			return t === "intentional" && e.type !== "click" || t === "sloppy" && e.type === "click";
		}
		function g(e) {
			let t = p.current.floatingContext?.nodeId, n = h && ss(h.nodesRef.current, t).some((t) => Na(e, t.context?.elements.floating));
			return N(e) || n;
		}
		function A(e) {
			if (m(e)) {
				e.type !== "click" && !N(e) && (t.clear(), w.current = !1), j();
				return;
			}
			if (p.current.insideReactTree) {
				j();
				return;
			}
			let n = ca(e), r = `[${ls("inert")}]`, i = X(n) ? n.getRootNode() : null, a = Array.from((ir(i) ? i : Tr(u.select("floatingElement"))).querySelectorAll(r)), o = u.context.triggerElements;
			if (n && (o.hasElement(n) || o.hasMatchingElement((e) => Q(e, n)))) return;
			let s = X(n) ? n : null;
			for (; s && !hr(s);) {
				let e = vr(s);
				if (hr(e) || !X(e)) break;
				s = e;
			}
			if (!(a.length && X(n) && !Pa(n) && !Q(n, u.select("floatingElement")) && a.every((e) => !Q(s, e)))) {
				if (rr(n) && !("touches" in e)) {
					let t = hr(n), r = gr(n), i = /auto|scroll/, a = t || i.test(r.overflowX), o = t || i.test(r.overflowY), s = a && n.clientWidth > 0 && n.scrollWidth > n.clientWidth, c = o && n.clientHeight > 0 && n.scrollHeight > n.clientHeight, l = r.direction === "rtl", u = c && (l ? e.offsetX <= n.offsetWidth - n.clientWidth : e.offsetX > n.clientWidth), d = s && e.offsetY > n.clientHeight;
					if (u || d) return;
				}
				if (!g(e)) {
					if (l() === "intentional") {
						if (e.detail !== 0 && !ra(e) && !T.current) return;
						if (w.current) {
							t.clear(), w.current = !1;
							return;
						}
					}
					typeof _ == "function" && !_(e) || M("__outsidePressBubbles") || (u.setOpen(!1, Y(vn, e)), j());
				}
			}
		}
		function P(e) {
			l() === "sloppy" && e.pointerType !== "touch" && u.select("open") && n && !N(e) && A(e);
		}
		function I(e) {
			if (l() !== "sloppy" || !u.select("open") || !n || N(e)) return;
			let t = e.touches[0];
			t && (O.current = {
				startTime: Date.now(),
				startX: t.clientX,
				startY: t.clientY,
				dismissOnTouchEnd: !1,
				dismissOnMouseDown: !0
			}, k.start(1e3, () => {
				O.current && (O.current.dismissOnTouchEnd = !1, O.current.dismissOnMouseDown = !1);
			}));
		}
		function L(e, t) {
			let n = ca(e);
			if (!n) return;
			let r = Z(n, e.type, () => {
				t(e), r();
			});
		}
		function ee(e) {
			D.current = "touch", L(e, I);
		}
		function R(e) {
			k.clear(), e.type === "pointerdown" && (e.button === 0 && (T.current = !0), D.current = e.pointerType), (e.type !== "mousedown" || !O.current || O.current.dismissOnMouseDown) && L(e, (e) => {
				e.type === "pointerdown" ? P(e) : A(e);
			});
		}
		function te(e) {
			if (e.type === "pointercancel" && (T.current = !1), !S.current) return;
			let n = C.current;
			c(), l() === "intentional" && (e.type === "pointercancel" ? n && s() : g(e) || (n ? s() : (typeof _ != "function" || _(e)) && (t.clear(), w.current = !0, j())));
		}
		function z(e) {
			if (l() !== "sloppy" || !O.current || N(e)) return;
			let t = e.touches[0];
			if (!t) return;
			let n = Math.abs(t.clientX - O.current.startX), r = Math.abs(t.clientY - O.current.startY), i = Math.sqrt(n * n + r * r);
			i > 5 && (O.current.dismissOnTouchEnd = !0), i > 10 && (A(e), k.clear(), O.current = null);
		}
		function B(e) {
			L(e, z);
		}
		function ne(e) {
			l() === "sloppy" && O.current && !N(e) && (O.current.dismissOnTouchEnd && A(e), k.clear(), O.current = null);
		}
		function re(e) {
			L(e, ne);
		}
		let V = Ja(r && Ja(Z(i, "keydown", F), Z(i, "compositionstart", a), Z(i, "compositionend", o)), v && Ja(Z(i, "click", R, !0), Z(i, "pointerdown", R, !0), Z(i, "pointerup", te, !0), Z(i, "pointercancel", te, !0), Z(i, "mousedown", R, !0), Z(i, "mouseup", te, !0), Z(i, "touchstart", ee, {
			capture: !0,
			passive: !0
		}), Z(i, "touchmove", B, {
			capture: !0,
			passive: !0
		}), Z(i, "touchend", re, {
			capture: !0,
			passive: !0
		})));
		return () => {
			V(), e.clear(), t.clear(), c(), w.current = !1, j();
		};
	}, [
		p,
		f,
		r,
		v,
		_,
		d,
		n,
		b,
		x,
		F,
		j,
		y,
		M,
		N,
		h,
		u,
		k
	]);
	let R = o.useMemo(() => ({
		onKeyDown: F,
		onPointerDown: P,
		onClick: P
	}), [F, P]), te = o.useMemo(() => ({
		onKeyDown: F,
		onPointerDown: ee,
		onMouseDown: ee,
		onClickCapture: I,
		onMouseDownCapture(e) {
			I(), L(e);
		},
		onPointerDownCapture(e) {
			I(), L(e);
		},
		onMouseUpCapture: I,
		onTouchEndCapture: I,
		onTouchMoveCapture: I
	}), [
		F,
		I,
		L,
		ee
	]);
	return o.useMemo(() => n ? {
		reference: R,
		floating: te,
		trigger: R
	} : {}, [
		n,
		R,
		te
	]);
}
// ../../node_modules/@floating-ui/core/dist/floating-ui.core.mjs
function zs(e, t, n) {
	let { reference: r, floating: i } = e, a = fo(t), o = po(t), s = uo(o), c = so(t), l = a === "y", u = r.x + r.width / 2 - i.width / 2, d = r.y + r.height / 2 - i.height / 2, f = r[s] / 2 - i[s] / 2, p;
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
	let m = co(t);
	return m && (p[o] += f * (m === "end" ? 1 : -1) * (n && l ? -1 : 1)), p;
}
async function Bs(e, t) {
	t === void 0 && (t = {});
	let { x: n, y: r, platform: i, rects: a, elements: o, strategy: s } = e, { boundary: c = "clippingAncestors", rootBoundary: l = "viewport", elementContext: u = "floating", altBoundary: d = !1, padding: f = 0 } = oo(t, e), p = To(f), m = o[d ? u === "floating" ? "reference" : "floating" : u], h = Eo(await i.getClippingRect({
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
	}, y = Eo(i.convertOffsetParentRelativeRectToViewportRelativeRect ? await i.convertOffsetParentRelativeRectToViewportRelativeRect({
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
var Vs = 50, Hs = async (e, t, n) => {
	let { placement: r = "bottom", strategy: i = "absolute", middleware: a = [], platform: o } = n, s = o.detectOverflow ? o : {
		...o,
		detectOverflow: Bs
	}, c = await (o.isRTL == null ? void 0 : o.isRTL(t)), l = await o.getElementRects({
		reference: e,
		floating: t,
		strategy: i
	}), { x: u, y: d } = zs(l, r, c), f = r, p = 0, m = {};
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
		}, x && p < Vs && (p++, typeof x == "object" && (x.placement && (f = x.placement), x.rects && (l = x.rects === !0 ? await o.getElementRects({
			reference: e,
			floating: t,
			strategy: i
		}) : x.rects), {x: u, y: d} = zs(l, f, c)), n = -1);
	}
	return {
		x: u,
		y: d,
		placement: f,
		strategy: i,
		middlewareData: m
	};
}, Us = function(e) {
	return e === void 0 && (e = {}), {
		name: "flip",
		options: e,
		async fn(t) {
			var n;
			let { placement: r, middlewareData: i, rects: a, initialPlacement: o, platform: s, elements: c } = t, { mainAxis: l = !0, crossAxis: u = !0, fallbackPlacements: d, fallbackStrategy: f = "bestFit", fallbackAxisSideDirection: p = "none", flipAlignment: m = !0, ...h } = oo(e, t);
			if ((n = i.arrow) != null && n.alignmentOffset) return {};
			let g = so(r), _ = fo(o), v = so(o) === o, y = await (s.isRTL == null ? void 0 : s.isRTL(c.floating)), b = d || (v || !m ? [Co(o)] : ho(o)), x = p !== "none";
			!d && x && b.push(...So(o, m, p, y));
			let S = [o, ...b], C = await s.detectOverflow(t, h), w = [], T = i.flip?.overflows || [];
			if (l && w.push(C[g]), u) {
				let e = mo(r, a, y);
				w.push(C[e[0]], C[e[1]]);
			}
			if (T = [...T, {
				placement: r,
				overflows: w
			}], !w.every((e) => e <= 0)) {
				let e = (i.flip?.index || 0) + 1, t = S[e];
				if (t && (u !== "alignment" || _ === fo(t) || T.every((e) => fo(e.placement) !== _ || e.overflows[0] > 0))) return {
					data: {
						index: e,
						overflows: T
					},
					reset: { placement: t }
				};
				let n = T.filter((e) => e.overflows[0] <= 0).sort((e, t) => e.overflows[1] - t.overflows[1])[0]?.placement;
				if (!n) switch (f) {
					case "bestFit": {
						let e = T.filter((e) => {
							if (x) {
								let t = fo(e.placement);
								return t === _ || t === "y";
							}
							return !0;
						}).map((e) => [e.placement, e.overflows.filter((e) => e > 0).reduce((e, t) => e + t, 0)]).sort((e, t) => e[1] - t[1])[0]?.[0];
						e && (n = e);
						break;
					}
					case "initialPlacement": n = o;
				}
				if (r !== n) return { reset: { placement: n } };
			}
			return {};
		}
	};
}, Ws = /*#__PURE__*/ new Set(["left", "top"]);
async function Gs(e, t) {
	let { placement: n, platform: r, elements: i } = e, a = await (r.isRTL == null ? void 0 : r.isRTL(i.floating)), o = so(n), s = co(n), c = fo(n) === "y", l = Ws.has(o) ? -1 : 1, u = a && c ? -1 : 1, d = oo(t, e), { mainAxis: f, crossAxis: p, alignmentAxis: m } = typeof d == "number" ? {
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
var Ks = function(e) {
	return e === void 0 && (e = 0), {
		name: "offset",
		options: e,
		async fn(t) {
			var n;
			let { x: r, y: i, placement: a, middlewareData: o } = t, s = await Gs(t, e);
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
}, qs = function(e) {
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
			} }, ...l } = oo(e, t), u = {
				x: n,
				y: r
			}, d = await a.detectOverflow(t, l), f = fo(i), p = lo(f), m = u[p], h = u[f], g = (e, t) => ao(t + d[e === "y" ? "top" : "left"], t, t - d[e === "y" ? "bottom" : "right"]);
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
}, Js = function(e) {
	return e === void 0 && (e = {}), {
		options: e,
		fn(t) {
			let { x: n, y: r, placement: i, rects: a, middlewareData: o } = t, { offset: s = 0, mainAxis: c = !0, crossAxis: l = !0 } = oo(e, t), u = {
				x: n,
				y: r
			}, d = fo(i), f = lo(d), p = u[f], m = u[d], h = oo(s, t), g = typeof h == "number" ? {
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
				let e = f === "y" ? "width" : "height", t = Ws.has(so(i)), n = a.reference[d] - a.floating[e] + (t && o.offset?.[d] || 0) + (t ? 0 : g.crossAxis), r = a.reference[d] + a.reference[e] + (t ? 0 : o.offset?.[d] || 0) - (t ? g.crossAxis : 0);
				m < n ? m = n : m > r && (m = r);
			}
			return {
				[f]: p,
				[d]: m
			};
		}
	};
}, Ys = function(e) {
	return e === void 0 && (e = {}), {
		name: "size",
		options: e,
		async fn(t) {
			let { placement: n, rects: r, platform: i, elements: a } = t, { apply: o = () => {}, ...s } = oo(e, t), c = await i.detectOverflow(t, s), l = so(n), u = co(n), d = fo(n) === "y", { width: f, height: p } = r.floating, m, h;
			l === "top" || l === "bottom" ? (m = l, h = u === (await (i.isRTL == null ? void 0 : i.isRTL(a.floating)) ? "start" : "end") ? "left" : "right") : (h = l, m = u === "end" ? "top" : "bottom");
			let g = p - c.top - c.bottom, _ = f - c.left - c.right, v = $a(p - c[m], g), y = $a(f - c[h], _), b = t.middlewareData.shift, x = !b, S = v, C = y;
			b != null && b.enabled.x && (C = _), b != null && b.enabled.y && (S = g), x && !u && (d ? C = f - 2 * eo(c.left, c.right) : S = p - 2 * eo(c.top, c.bottom)), await o({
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
function Xs(e) {
	let t = gr(e), n = parseFloat(t.width) || 0, r = parseFloat(t.height) || 0, i = rr(e), a = i ? e.offsetWidth : n, o = i ? e.offsetHeight : r, s = to(n) !== a || to(r) !== o;
	return s && (n = a, r = o), {
		width: n,
		height: r,
		$: s
	};
}
function Zs(e) {
	return X(e) ? e : e.contextElement;
}
function Qs(e) {
	let t = Zs(e);
	if (!rr(t)) return ro(1);
	let n = t.getBoundingClientRect(), { width: r, height: i, $: a } = Xs(t), o = (a ? to(n.width) : n.width) / r, s = (a ? to(n.height) : n.height) / i;
	return o && Number.isFinite(o) || (o = 1), s && Number.isFinite(s) || (s = 1), {
		x: o,
		y: s
	};
}
var $s = /*#__PURE__*/ ro(0);
function ec(e) {
	let t = er(e);
	return !mr() || !t.visualViewport ? $s : {
		x: t.visualViewport.offsetLeft,
		y: t.visualViewport.offsetTop
	};
}
function tc(e, t, n) {
	return t === void 0 && (t = !1), !!n && t && n === er(e);
}
function nc(e, t, n, r) {
	t === void 0 && (t = !1), n === void 0 && (n = !1);
	let i = e.getBoundingClientRect(), a = Zs(e), o = ro(1);
	t && (r ? X(r) && (o = Qs(r)) : o = Qs(e));
	let s = tc(a, n, r) ? ec(a) : ro(0), c = (i.left + s.x) / o.x, l = (i.top + s.y) / o.y, u = i.width / o.x, d = i.height / o.y;
	if (a && r) {
		let e = er(a), t = X(r) ? er(r) : r, n = e, i = xr(n);
		for (; i && t !== n;) {
			let e = Qs(i), t = i.getBoundingClientRect(), r = gr(i), a = t.left + (i.clientLeft + parseFloat(r.paddingLeft)) * e.x, o = t.top + (i.clientTop + parseFloat(r.paddingTop)) * e.y;
			c *= e.x, l *= e.y, u *= e.x, d *= e.y, c += a, l += o, n = er(i), i = xr(n);
		}
	}
	return Eo({
		width: u,
		height: d,
		x: c,
		y: l
	});
}
function rc(e, t) {
	let n = _r(e).scrollLeft;
	return t ? t.left + n : nc(tr(e)).left + n;
}
function ic(e, t) {
	let n = e.getBoundingClientRect();
	return {
		x: n.left + t.scrollLeft - rc(e, n),
		y: n.top + t.scrollTop
	};
}
function ac(e) {
	let { elements: t, rect: n, offsetParent: r, strategy: i } = e, a = i === "fixed", o = tr(r), s = t ? sr(t.floating) : !1;
	if (r === o || s && a) return n;
	let c = {
		scrollLeft: 0,
		scrollTop: 0
	}, l = ro(1), u = ro(0), d = rr(r);
	if ((d || !a) && (($n(r) !== "body" || ar(o)) && (c = _r(r)), d)) {
		let e = nc(r);
		l = Qs(r), u.x = e.x + r.clientLeft, u.y = e.y + r.clientTop;
	}
	let f = o && !d && !a ? ic(o, c) : ro(0);
	return {
		width: n.width * l.x,
		height: n.height * l.y,
		x: n.x * l.x - c.scrollLeft * l.x + u.x + f.x,
		y: n.y * l.y - c.scrollTop * l.y + u.y + f.y
	};
}
function oc(e) {
	return e.getClientRects ? Array.from(e.getClientRects()) : [];
}
function sc(e) {
	let t = _r(e), n = e.ownerDocument.body, r = eo(e.scrollWidth, e.clientWidth, n.scrollWidth, n.clientWidth), i = eo(e.scrollHeight, e.clientHeight, n.scrollHeight, n.clientHeight), a = -t.scrollLeft + rc(e), o = -t.scrollTop;
	return gr(n).direction === "rtl" && (a += eo(e.clientWidth, n.clientWidth) - r), {
		width: r,
		height: i,
		x: a,
		y: o
	};
}
var cc = 25;
function lc(e, t, n) {
	n === void 0 && (n = "viewport");
	let r = n === "layoutViewport", i = er(e), a = tr(e), o = i.visualViewport, s = a.clientWidth, c = a.clientHeight, l = 0, u = 0;
	if (o) {
		let e = !mr() || t === "fixed";
		r ? e || (l = -o.offsetLeft, u = -o.offsetTop) : (s = o.width, c = o.height, e && (l = o.offsetLeft, u = o.offsetTop));
	}
	if (rc(a) <= 0) {
		let e = a.ownerDocument, t = e.body, n = getComputedStyle(t), r = e.compatMode === "CSS1Compat" && parseFloat(n.marginLeft) + parseFloat(n.marginRight) || 0, i = Math.abs(a.clientWidth - t.clientWidth - r), o = getComputedStyle(a).scrollbarGutter === "stable both-edges" ? i / 2 : i;
		o <= cc && (s -= o);
	}
	return {
		width: s,
		height: c,
		x: l,
		y: u
	};
}
function uc(e, t) {
	let n = nc(e, !0, t === "fixed"), r = n.top + e.clientTop, i = n.left + e.clientLeft, a = Qs(e);
	return {
		width: e.clientWidth * a.x,
		height: e.clientHeight * a.y,
		x: i * a.x,
		y: r * a.y
	};
}
function dc(e, t, n) {
	let r;
	if (t === "viewport" || t === "layoutViewport") r = lc(e, n, t);
	else if (t === "document") r = sc(tr(e));
	else if (X(t)) r = uc(t, n);
	else {
		let n = ec(e);
		r = {
			x: t.x - n.x,
			y: t.y - n.y,
			width: t.width,
			height: t.height
		};
	}
	return Eo(r);
}
function fc(e, t) {
	let n = t.get(e);
	if (n) return n;
	let r = br(e, [], !1).filter((e) => X(e) && $n(e) !== "body"), i = null, a = gr(e).position === "fixed", o = a ? vr(e) : e;
	for (; X(o) && !hr(o);) {
		let e = gr(o), t = fr(o), n = i ? i.position : a ? "fixed" : "";
		!t && (n === "fixed" || n === "absolute" && e.position === "static") ? r = r.filter((e) => e !== o) : i = e, o = vr(o);
	}
	return t.set(e, r), r;
}
function pc(e) {
	let { element: t, boundary: n, rootBoundary: r, strategy: i } = e, a = [...n === "clippingAncestors" ? sr(t) ? [] : fc(t, this._c) : [].concat(n), r], o = dc(t, a[0], i), s = o.top, c = o.right, l = o.bottom, u = o.left;
	for (let e = 1; e < a.length; e++) {
		let n = dc(t, a[e], i);
		s = eo(n.top, s), c = $a(n.right, c), l = $a(n.bottom, l), u = eo(n.left, u);
	}
	return {
		width: c - u,
		height: l - s,
		x: u,
		y: s
	};
}
function mc(e) {
	let { width: t, height: n } = Xs(e);
	return {
		width: t,
		height: n
	};
}
function hc(e, t, n) {
	let r = rr(t), i = tr(t), a = n === "fixed", o = nc(e, !0, a, t), s = {
		scrollLeft: 0,
		scrollTop: 0
	}, c = ro(0);
	if ((r || !a) && (($n(t) !== "body" || ar(i)) && (s = _r(t)), r)) {
		let e = nc(t, !0, a, t);
		c.x = e.x + t.clientLeft, c.y = e.y + t.clientTop;
	}
	!r && i && (c.x = rc(i));
	let l = i && !r && !a ? ic(i, s) : ro(0);
	return {
		x: o.left + s.scrollLeft - c.x - l.x,
		y: o.top + s.scrollTop - c.y - l.y,
		width: o.width,
		height: o.height
	};
}
function gc(e) {
	return gr(e).position === "static";
}
function _c(e, t) {
	if (!rr(e) || gr(e).position === "fixed") return null;
	if (t) return t(e);
	let n = e.offsetParent;
	return tr(e) === n && (n = n.ownerDocument.body), n;
}
function vc(e, t) {
	let n = er(e);
	if (sr(e)) return n;
	if (!rr(e)) {
		let t = vr(e);
		for (; t && !hr(t);) {
			if (X(t) && !gc(t)) return t;
			t = vr(t);
		}
		return n;
	}
	let r = _c(e, t);
	for (; r && or(r) && gc(r);) r = _c(r, t);
	return r && hr(r) && gc(r) && !fr(r) ? n : r || pr(e) || n;
}
var yc = async function(e) {
	let t = this.getOffsetParent || vc, n = this.getDimensions, r = await n(e.floating);
	return {
		reference: hc(e.reference, await t(e.floating), e.strategy),
		floating: {
			x: 0,
			y: 0,
			width: r.width,
			height: r.height
		}
	};
};
function bc(e) {
	return gr(e).direction === "rtl";
}
var xc = {
	convertOffsetParentRelativeRectToViewportRelativeRect: ac,
	getDocumentElement: tr,
	getClippingRect: pc,
	getOffsetParent: vc,
	getElementRects: yc,
	getClientRects: oc,
	getDimensions: mc,
	getScale: Qs,
	isElement: X,
	isRTL: bc
};
function Sc(e, t) {
	return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
}
function Cc(e, t, n) {
	let r = null, i, a = tr(e);
	function o() {
		var e;
		clearTimeout(i), (e = r) == null || e.disconnect(), r = null;
	}
	function s(n, c) {
		n === void 0 && (n = !1), c === void 0 && (c = 1), o();
		let l = e.getBoundingClientRect(), { left: u, top: d, width: f, height: p } = l;
		if (n || t(), !f || !p) return;
		let m = no(d), h = no(a.clientWidth - (u + f)), g = no(a.clientHeight - (d + p)), _ = no(u), v = {
			rootMargin: -m + "px " + -h + "px " + -g + "px " + -_ + "px",
			threshold: eo(0, $a(1, c)) || 1
		}, y = !0;
		function b(t) {
			let n = t[0].intersectionRatio;
			if (!Sc(l, e.getBoundingClientRect())) return s();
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
	let c = er(e), l = () => s(n);
	return c.addEventListener("resize", l), s(!0), () => {
		c.removeEventListener("resize", l), o();
	};
}
function wc(e, t, n, r) {
	r === void 0 && (r = {});
	let { ancestorScroll: i = !0, ancestorResize: a = !0, elementResize: o = typeof ResizeObserver == "function", layoutShift: s = typeof IntersectionObserver == "function", animationFrame: c = !1 } = r, l = Zs(e), u = i || a ? [...l ? br(l) : [], ...t ? br(t) : []] : [];
	u.forEach((e) => {
		i && e.addEventListener("scroll", n), a && e.addEventListener("resize", n);
	});
	let d = l && s ? Cc(l, n, a) : null, f = -1, p = null;
	o && (p = new ResizeObserver((e) => {
		let [r] = e;
		r && r.target === l && p && t && (p.unobserve(t), cancelAnimationFrame(f), f = requestAnimationFrame(() => {
			var e;
			(e = p) == null || e.observe(t);
		})), n();
	}), l && !c && p.observe(l), t && p.observe(t));
	let m, h = c ? nc(e) : null;
	c && g();
	function g() {
		let t = nc(e);
		h && !Sc(h, t) && n(), h = t, m = requestAnimationFrame(g);
	}
	return n(), () => {
		var e;
		u.forEach((e) => {
			i && e.removeEventListener("scroll", n), a && e.removeEventListener("resize", n);
		}), d?.(), (e = p) == null || e.disconnect(), p = null, c && cancelAnimationFrame(m);
	};
}
var Tc = Ks, Ec = qs, Dc = Us, Oc = Ys, kc = Js, Ac = (e, t, n) => {
	let r = /* @__PURE__ */ new Map(), i = n ?? {}, a = {
		...xc,
		...i.platform,
		_c: r
	};
	return Hs(e, t, {
		...i,
		platform: a
	});
}, jc = typeof document < "u" ? v : function() {};
function Mc(e, t) {
	if (e === t) return !0;
	if (typeof e != typeof t) return !1;
	if (typeof e == "function" && e.toString() === t.toString()) return !0;
	let n, r, i;
	if (e && t && typeof e == "object") {
		if (Array.isArray(e)) {
			if (n = e.length, n !== t.length) return !1;
			for (r = n; r-- !== 0;) if (!Mc(e[r], t[r])) return !1;
			return !0;
		}
		if (i = Object.keys(e), n = i.length, n !== Object.keys(t).length) return !1;
		for (r = n; r-- !== 0;) if (!{}.hasOwnProperty.call(t, i[r])) return !1;
		for (r = n; r-- !== 0;) {
			let n = i[r];
			if (!(n === "_owner" && e.$$typeof) && !Mc(e[n], t[n])) return !1;
		}
		return !0;
	}
	return e !== e && t !== t;
}
function Nc(e) {
	return typeof window > "u" ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function Pc(e, t) {
	let n = Nc(e);
	return Math.round(t * n) / n;
}
function Fc(e) {
	let t = o.useRef(e);
	return jc(() => {
		t.current = e;
	}), t;
}
function Ic(e) {
	e === void 0 && (e = {});
	let { placement: t = "bottom", strategy: n = "absolute", middleware: r = [], platform: i, elements: { reference: a, floating: s } = {}, transform: c = !0, whileElementsMounted: l, open: u } = e, [d, f] = o.useState({
		x: 0,
		y: 0,
		strategy: n,
		placement: t,
		middlewareData: {},
		isPositioned: !1
	}), [p, m] = o.useState(r);
	Mc(p, r) || m(r);
	let [h, g] = o.useState(null), [_, v] = o.useState(null), y = o.useCallback((e) => {
		e !== C.current && (C.current = e, g(e));
	}, []), b = o.useCallback((e) => {
		e !== w.current && (w.current = e, v(e));
	}, []), x = a || h, S = s || _, C = o.useRef(null), w = o.useRef(null), T = o.useRef(d), D = l != null, O = Fc(l), k = Fc(i), A = Fc(u), j = o.useCallback(() => {
		if (!C.current || !w.current) return;
		let e = {
			placement: t,
			strategy: n,
			middleware: p
		};
		k.current && (e.platform = k.current), Ac(C.current, w.current, e).then((e) => {
			let t = {
				...e,
				isPositioned: A.current !== !1
			};
			M.current && !Mc(T.current, t) && (T.current = t, E.flushSync(() => {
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
	jc(() => {
		u === !1 && T.current.isPositioned && (T.current.isPositioned = !1, f((e) => ({
			...e,
			isPositioned: !1
		})));
	}, [u]);
	let M = o.useRef(!1);
	jc(() => (M.current = !0, () => {
		M.current = !1;
	}), []), jc(() => {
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
		let t = Pc(P.floating, d.x), r = Pc(P.floating, d.y);
		return c ? {
			...e,
			transform: "translate(" + t + "px, " + r + "px)",
			...Nc(P.floating) >= 1.5 && { willChange: "transform" }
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
var Lc = (e, t) => {
	let n = Tc(e);
	return {
		name: n.name,
		fn: n.fn,
		options: [e, t]
	};
}, Rc = (e, t) => {
	let n = Ec(e);
	return {
		name: n.name,
		fn: n.fn,
		options: [e, t]
	};
}, zc = (e, t) => ({
	fn: kc(e).fn,
	options: [e, t]
}), Bc = (e, t) => {
	let n = Dc(e);
	return {
		name: n.name,
		fn: n.fn,
		options: [e, t]
	};
}, Vc = (e, t) => {
	let n = Oc(e);
	return {
		name: n.name,
		fn: n.fn,
		options: [e, t]
	};
}, Hc = Object.is;
function Uc(e, t, n, r, i) {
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
			if (Hc(a, t)) return s;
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
	]), l = S(e, s, c);
	return g(() => {
		o.hasValue = !0, o.value = l;
	}, [o, l]), h(l), l;
}
// ../../node_modules/@base-ui/utils/store/useStore.mjs
var Wc = de(19) ? qc : Jc;
function Gc(e, t, n, r, i) {
	return Wc(e, t, n, r, i);
}
function Kc(e, t, n, r, i) {
	let a = o.useCallback(() => t(e.getSnapshot(), n, r, i), [
		e,
		t,
		n,
		r,
		i
	]);
	return C(e.subscribe, a, a);
}
Pi({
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
		}), C(e.subscribe, e.getSnapshot, e.getSnapshot));
	}
});
function qc(e, t, n, r, i) {
	let a = Ni();
	if (!a) return Kc(e, t, n, r, i);
	let o = a.syncIndex;
	a.syncIndex += 1;
	let s;
	return a.didInitialize ? (s = a.syncHooks[o], s.store === e && s.selector === t && Object.is(s.a1, n) && Object.is(s.a2, r) && Object.is(s.a3, i) || (s.store !== e && (a.didChangeStore = !0), s.store = e, s.selector = t, s.a1 = n, s.a2 = r, s.a3 = i, s.value = t(e.getSnapshot(), n, r, i))) : (s = {
		store: e,
		selector: t,
		a1: n,
		a2: r,
		a3: i,
		value: t(e.getSnapshot(), n, r, i)
	}, a.syncHooks.push(s)), s.value;
}
function Jc(e, t, n, r, i) {
	return Uc(e.subscribe, e.getSnapshot, e.getSnapshot, (e) => t(e, n, r, i));
}
// ../../node_modules/@base-ui/utils/store/Store.mjs
var Yc = class {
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
		return Gc(this, e, t, n, r);
	}
}, Xc = class extends Yc {
	constructor(e, t = {}, n) {
		super(e), this.context = t, this.selectors = n;
	}
	useSyncedValue(e, t) {
		o.useDebugValue(e);
		let n = this;
		J(() => {
			n.state[e] !== t && n.set(e, t);
		}, [
			n,
			e,
			t
		]);
	}
	useSyncedValueWithCleanup(e, t) {
		let n = this;
		J(() => (n.state[e] !== t && n.set(e, t), () => {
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
		J(() => {
			t.update(e);
		}, [t, ...Object.values(e)]);
	}
	useControlledProp(e, t) {
		o.useDebugValue(e);
		let n = this, r = t !== void 0;
		if (J(() => {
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
		let i = this.selectors[e];
		return i(this.state, t, n, r);
	}
	useState(e, t, n, r) {
		return o.useDebugValue(e), Gc(this, this.selectors[e], t, n, r);
	}
	useContextCallback(e, t) {
		o.useDebugValue(e);
		let n = q(t ?? ge);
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
}, Zc = {
	open: (e) => e.open,
	transitionStatus: (e) => e.transitionStatus,
	domReferenceElement: (e) => e.domReferenceElement,
	referenceElement: (e) => e.positionReference ?? e.referenceElement,
	floatingElement: (e) => e.floatingElement,
	floatingId: (e) => e.floatingId
}, Qc = class extends Xc {
	constructor(e) {
		let { syncOnly: t, nested: n, onOpenChange: r, triggerElements: i, ...a } = e;
		super({
			...a,
			positionReference: a.referenceElement,
			domReferenceElement: a.referenceElement
		}, {
			onOpenChange: r,
			dataRef: { current: {} },
			events: ws(),
			nested: n,
			triggerElements: i
		}, Zc), this.syncOnly = t;
	}
	syncOpenEvent = (e, t) => {
		(!e || !this.state.open || t != null && oa(t)) && (this.context.dataRef.current.openEvent = e ? t : void 0);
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
function $c(e) {
	let { popupStore: t, treatPopupAsFloatingElement: n = !1, floatingRootContext: r, floatingId: i, nested: a, onOpenChange: s } = e, c = t.useState("open"), l = t.useState("activeTriggerElement"), u = t.useState(n ? "popupElement" : "positionerElement"), d = t.context.triggerElements, f = s, p = o.useRef(null);
	r === void 0 && p.current === null && (p.current = new Qc({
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
	return t.useSyncedValue("floatingId", i), J(() => {
		let e = {
			open: c,
			floatingId: i,
			referenceElement: l,
			floatingElement: u
		};
		X(l) && (e.domReferenceElement = l), m.state.positionReference === m.state.referenceElement && (e.positionReference = l), m.update(e);
	}, [
		c,
		i,
		l,
		u,
		m
	]), m.context.onOpenChange = f, m.context.nested = a, m;
}
// ../../node_modules/@base-ui/react/utils/popups/popupStoreUtils.mjs
var el = {
	tabIndex: -1,
	[la]: ""
};
function tl(e) {
	return (t) => t !== "touch" || e.current;
}
function nl(e, t = !1) {
	let n = fn(), r = Os() != null, i = H(() => e(n, r)).current;
	return $c({
		popupStore: i,
		treatPopupAsFloatingElement: t,
		floatingRootContext: i.state.floatingRootContext,
		floatingId: n,
		nested: r,
		onOpenChange: i.setOpen
	}), i;
}
function rl({ handle: e, store: t }) {
	return J(() => e.attachStore(t), [e, t]), null;
}
function il(e) {
	let t = e.context.triggerElements.size;
	e.select("open") && e.state.triggerCount !== t && e.set("triggerCount", t);
}
function al(e, t) {
	let n = o.useRef(null);
	return q((r) => {
		let i = n.current;
		if (i !== null) {
			if (i.element === r && i.store === t && i.id === e) return;
			n.current = null;
			let a = i.store;
			a.context.triggerElements.getById(i.id) === i.element && (a.context.triggerElements.delete(i.id), il(a));
		}
		r !== null && e !== void 0 && (n.current = {
			store: t,
			id: e,
			element: r
		}, t.context.triggerElements.add(e, r), il(t));
	});
}
function ol(e, t, n, r = !1) {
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
function sl(e) {
	let t = !1;
	return e.preventUnmountOnClose = () => {
		t = !0;
	}, () => t;
}
function cl(e, t, n, r = {}) {
	let i = n.reason, a = i === gn, o = t && i === "trigger-focus", s = !t && (i === "trigger-press" || i === "escape-key"), c = sl(n);
	if (e.context.onOpenChange?.(t, n), n.isCanceled) return;
	r.onBeforeDispatch?.(), e.state.floatingRootContext.dispatchOpenChange(t, n);
	let l = () => {
		let i = ol(e.state, t, n.trigger, c()), l = {
			...r.extraState,
			...i
		};
		o ? l.instantType = "focus" : s ? l.instantType = "dismiss" : a && (l.instantType = void 0), e.update(l);
	};
	a ? E.flushSync(l) : l();
}
function ll(e, t, n, r) {
	let i = n.useState("isMountedByTrigger", e), a = al(e, n), o = q((t) => {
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
	}), s = q((e) => {
		a(e), e && o(e);
	});
	return J(() => (s(t.current), () => s(null)), [
		s,
		t,
		n,
		e
	]), J(() => {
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
function ul(e, t = {}) {
	let { closeOnActiveTriggerUnmount: n = !1 } = t, r = o.useRef(null), i = e.useState("open");
	J(() => {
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
				let t = Y(mn);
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
function dl(e, t, n, r) {
	let { mounted: i, setMounted: a, transitionStatus: o } = Kn(e, !1, !1, r), s = t.useState("preventUnmountingOnClose"), c = !e && s;
	t.useSyncedValues({
		mounted: i,
		transitionStatus: o,
		preventUnmountingOnClose: c
	});
	let l = q(() => {
		a(!1), t.update({
			activeTriggerId: null,
			activeTriggerElement: null,
			mounted: !1,
			preventUnmountingOnClose: !1
		}), n?.(), t.context.onOpenChangeComplete?.(!1);
	});
	return Ir({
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
function fl(e, t) {
	e.useSyncedValues(t), J(() => () => {
		e.update({
			activeTriggerProps: ve,
			inactiveTriggerProps: ve,
			popupProps: ve
		});
	}, [e]);
}
function pl(e, t) {
	J(() => {
		!t && e.state.openMethod !== null && e.set("openMethod", null);
	}, [t, e]), J(() => () => {
		e.state.openMethod !== null && e.set("openMethod", null);
	}, [e]);
}
// ../../node_modules/@base-ui/react/utils/popups/popupTriggerMap.mjs
var ml;
function hl(e) {
	ml ??= /* @__PURE__ */ new WeakMap();
	let t = ml.get(e);
	return t || (t = /* @__PURE__ */ new WeakMap(), ml.set(e, t)), t;
}
var gl = class {
	constructor() {
		this.idMap = /* @__PURE__ */ new Map();
	}
	add(e, t) {
		if (process.env.NODE_ENV !== "production") {
			let n = hl(this), r = n.get(t);
			if (r !== void 0 && r !== e) throw Error("Base UI: A trigger element cannot be registered under multiple IDs in PopupTriggerMap.");
			let i = this.idMap.get(e);
			i !== void 0 && i !== t && n.delete(i), n.set(t, e);
		}
		this.idMap.set(e, t);
	}
	delete(e) {
		if (process.env.NODE_ENV !== "production") {
			let t = this.idMap.get(e);
			t !== void 0 && ml?.get(this)?.delete(t);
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
function _l(e, t, n = !1) {
	return {
		open: !1,
		openProp: void 0,
		mounted: !1,
		transitionStatus: void 0,
		floatingRootContext: new Qc({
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
		activeTriggerProps: ve,
		inactiveTriggerProps: ve,
		popupProps: ve
	};
}
var vl = (e) => e.triggerIdProp ?? e.activeTriggerId, yl = (e) => e.openProp ?? e.open, bl = (e) => (e.popupElement?.id ?? e.floatingId) || void 0;
function xl(e, t) {
	return t !== void 0 && yl(e) && vl(e) === t;
}
function Sl(e, t) {
	return xl(e, t) ? !0 : t !== void 0 && yl(e) && vl(e) == null && e.triggerCount === 1;
}
var Cl = {
	open: yl,
	mounted: (e) => e.mounted,
	transitionStatus: (e) => e.transitionStatus,
	floatingRootContext: (e) => e.floatingRootContext,
	triggerCount: (e) => e.triggerCount,
	preventUnmountingOnClose: (e) => e.preventUnmountingOnClose,
	payload: (e) => e.payload,
	activeTriggerId: vl,
	activeTriggerElement: (e) => e.mounted ? e.activeTriggerElement : null,
	popupId: bl,
	isTriggerActive: (e, t) => t !== void 0 && vl(e) === t,
	isOpenedByTrigger: (e, t) => xl(e, t),
	isMountedByTrigger: (e, t) => t !== void 0 && vl(e) === t && e.mounted,
	triggerProps: (e, t) => t ? e.activeTriggerProps : e.inactiveTriggerProps,
	triggerPopupId: (e, t) => Sl(e, t) ? bl(e) : void 0,
	popupProps: (e) => e.popupProps,
	popupElement: (e) => e.popupElement,
	positionerElement: (e) => e.positionerElement
};
// ../../node_modules/@base-ui/react/utils/popups/usePopupHandleStore.mjs
function wl(e) {
	let t = o.useCallback((t) => e === void 0 ? ge : e.subscribeStore(t), [e]), n = o.useCallback(() => e === void 0 ? void 0 : e.store, [e]);
	return C(t, n, () => e?.serverStore);
}
// ../../node_modules/@base-ui/react/floating-ui-react/hooks/useFloating.mjs
function Tl(e) {
	return El(e, e.rootContext);
}
function El(e, t) {
	let { nodeId: n, externalTree: r } = e, i = t.useState("referenceElement"), a = t.useState("floatingElement"), s = t.useState("domReferenceElement"), c = t.useState("open"), l = t.useState("floatingId"), [u, d] = o.useState(null), [f, p] = o.useState(void 0), [m, h] = o.useState(void 0), g = o.useRef(null), _ = ks(r), v = o.useMemo(() => ({
		reference: i,
		floating: a,
		domReference: s
	}), [
		i,
		a,
		s
	]), y = Ic({
		...e,
		elements: {
			...v,
			...u && { reference: u }
		}
	}), b = X(f) ? f : null, x = m === void 0 ? t.state.floatingElement : m;
	t.useSyncedValue("referenceElement", f ?? null), t.useSyncedValue("domReferenceElement", f === void 0 ? s : b), t.useSyncedValue("floatingElement", x);
	let S = o.useCallback((e) => {
		let t = X(e) ? {
			getBoundingClientRect: () => e.getBoundingClientRect(),
			getClientRects: () => e.getClientRects(),
			contextElement: e
		} : e;
		d(t), y.refs.setReference(t);
	}, [y.refs]), C = o.useCallback((e) => {
		(X(e) || e === null) && (g.current = e, p(e)), (X(y.refs.reference.current) || y.refs.reference.current === null || e !== null && !X(e)) && y.refs.setReference(e);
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
	return J(() => {
		s && (g.current = s);
	}, [s]), J(() => {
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
var Dl = Yi && Zi;
function Ol(e, t = {}) {
	let { enabled: n = !0, delay: r } = t, i = "rootStore" in e ? e.rootStore : e, { events: a, dataRef: s } = i.context, c = o.useRef(!1), l = o.useRef(null), u = o.useRef(!0), d = bi();
	o.useEffect(() => {
		let e = i.select("domReferenceElement");
		if (!n) return;
		let t = er(e);
		function r() {
			let e = i.select("domReferenceElement");
			!i.select("open") && rr(e) && e === sa(Tr(e)) && (c.current = !0, l.current = e);
		}
		function a() {
			u.current = !0;
		}
		function o() {
			u.current = !1;
		}
		return Ja(Z(t, "blur", r), Dl && Z(t, "keydown", a, !0), Dl && Z(t, "pointerdown", o, !0));
	}, [i, n]), o.useEffect(() => {
		if (!n) return;
		function e(e) {
			if (e.reason === "trigger-press" || e.reason === "escape-key") {
				let e = i.select("domReferenceElement");
				X(e) && (l.current = e, c.current = !0);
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
				let a = ca(t.nativeEvent);
				if (X(a)) {
					if (Dl && !t.relatedTarget) {
						if (!u.current && !Fa(a)) return;
					} else if (!Ra(a)) return;
				}
				let o = Ma(t.relatedTarget, i.context.triggerElements), { nativeEvent: s, currentTarget: f } = t, p = typeof r == "function" ? r() : r;
				i.select("open") && o || p === 0 || p === void 0 ? i.setOpen(!0, Y(_n, s, f)) : d.start(p, () => {
					c.current || i.setOpen(!0, Y(_n, s, f));
				});
			},
			onBlur(t) {
				e();
				let n = t.relatedTarget, r = t.nativeEvent, a = X(n) && n.hasAttribute(ls("focus-guard")) && n.getAttribute("data-type") === "outside";
				d.start(0, () => {
					let e = i.select("domReferenceElement"), t = sa(Tr(e));
					!n && t === e || Q(s.current.floatingContext?.refs.floating.current, t) || Q(e, t) || a || Ma(n ?? t, i.context.triggerElements) || i.setOpen(!1, Y(_n, r));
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
var kl = class e {
	constructor() {
		this.pointerType = void 0, this.interactedInside = !1, this.handler = void 0, this.blockMouseMove = !0, this.performedPointerEventsMutation = !1, this.pointerEventsScopeElement = null, this.pointerEventsReferenceElement = null, this.pointerEventsFloatingElement = null, this.restTimeoutPending = !1, this.openChangeTimeout = new yi(), this.restTimeout = new yi(), this.handleCloseOptions = void 0;
	}
	static create() {
		return new e();
	}
	dispose = () => {
		this.openChangeTimeout.clear(), this.restTimeout.clear();
	};
	disposeEffect = () => this.dispose;
}, Al = /* @__PURE__ */ new WeakMap();
function jl(e) {
	if (!e.performedPointerEventsMutation) return;
	let t = e.pointerEventsScopeElement;
	t && Al.get(t) === e && (e.pointerEventsScopeElement?.style.removeProperty("pointer-events"), e.pointerEventsReferenceElement?.style.removeProperty("pointer-events"), e.pointerEventsFloatingElement?.style.removeProperty("pointer-events"), Al.delete(t)), e.performedPointerEventsMutation = !1, e.pointerEventsScopeElement = null, e.pointerEventsReferenceElement = null, e.pointerEventsFloatingElement = null;
}
function Ml(e, t) {
	let { scopeElement: n, referenceElement: r, floatingElement: i } = t, a = Al.get(n);
	a && a !== e && jl(a), jl(e), e.performedPointerEventsMutation = !0, e.pointerEventsScopeElement = n, e.pointerEventsReferenceElement = r, e.pointerEventsFloatingElement = i, Al.set(n, e), n.style.pointerEvents = "none", r.style.pointerEvents = "auto", i.style.pointerEvents = "auto";
}
function Nl(e) {
	let t = e.context.dataRef.current, n = H(() => t.hoverInteractionState ?? kl.create()).current;
	return t.hoverInteractionState ||= n, Bn(t.hoverInteractionState.disposeEffect), t.hoverInteractionState;
}
// ../../node_modules/@base-ui/react/floating-ui-react/hooks/useHoverFloatingInteraction.mjs
function Pl(e, t = {}) {
	let { enabled: n = !0, closeDelay: r = 0, nodeId: i } = t, a = "rootStore" in e ? e.rootStore : e, s = a.useState("open"), c = a.useState("floatingElement"), l = a.useState("domReferenceElement"), { dataRef: u } = a.context, d = ks(), f = Os(), p = Nl(a), m = bi(), h = q(() => Ua(u.current.openEvent?.type, p.interactedInside)), g = q(() => Wa(u.current.openEvent?.type)), _ = q(() => {
		jl(p);
	});
	J(() => {
		s || (p.pointerType = void 0, p.restTimeoutPending = !1, p.interactedInside = !1, _());
	}, [
		s,
		p,
		_
	]), o.useEffect(() => _, [_]), J(() => {
		if (n && s && p.handleCloseOptions?.blockPointerEvents && g() && X(l) && c) {
			let e = l, t = c, n = Tr(c), r = d?.nodesRef.current.find((e) => e.id === f)?.context?.elements.floating;
			r && (r.style.pointerEvents = "");
			let i = p.pointerEventsScopeElement === t ? null : p.pointerEventsScopeElement, a = r === t ? null : r, o = p.handleCloseOptions?.getScope?.() ?? i ?? a ?? e.closest("[data-rootownerid]") ?? n.body;
			return Ml(p, {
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
			return !!(d && f && ss(d.nodesRef.current, f).length > 0);
		}
		function t(e) {
			let t = Va(r, "close", p.pointerType), n = () => {
				a.setOpen(!1, Y(gn, e)), d?.events.emit("floating.closed", e);
			};
			t ? p.openChangeTimeout.start(t, n) : (p.openChangeTimeout.clear(), n());
		}
		function o(e) {
			let t = ca(e);
			Ia(t) ? p.interactedInside = t?.closest("[aria-haspopup]") != null : p.interactedInside = !1;
		}
		function s() {
			p.openChangeTimeout.clear(), m.clear(), d?.events.off("floating.closed", v), _();
		}
		function l(n) {
			if (e() && d) {
				d.events.on("floating.closed", v);
				return;
			}
			if (Ma(n.relatedTarget, a.context.triggerElements)) return;
			let r = u.current.floatingContext?.nodeId ?? i, o = n.relatedTarget;
			d && r && X(o) && ss(d.nodesRef.current, r, !1).some((e) => Q(e.context?.elements.floating, o)) || (p.handler ? p.handler(n) : (_(), g() && !h() && t(n)));
		}
		function v(t) {
			d && f && !e() && m.start(0, () => {
				d.events.off("floating.closed", v), a.setOpen(!1, Y(gn, t)), d.events.emit("floating.closed", t);
			});
		}
		let y = c;
		return Ja(y && Z(y, "mouseenter", s), y && Z(y, "mouseleave", l), y && Z(y, "pointerdown", o, !0), () => {
			d?.events.off("floating.closed", v);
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
var Fl = { current: null };
function Il(e, t = {}) {
	let { enabled: n = !0, delay: r = 0, handleClose: i = null, mouseOnly: a = !1, restMs: s = 0, move: c = !0, triggerElementRef: l = Fl, externalTree: u, isActiveTrigger: d = !0, getHandleCloseContext: f, isClosing: p, shouldOpen: m, guardStaleOpen: h = !1 } = t, g = "rootStore" in e ? e.rootStore : e, { dataRef: _, events: v } = g.context, y = ks(u), b = Nl(g), x = o.useRef(!1), S = Ar(i), C = Ar(r), w = Ar(s), T = Ar(n), D = Ar(m), O = Ar(p), k = q(() => Ua(_.current.openEvent?.type, b.interactedInside)), A = q(() => D.current?.() !== !1), j = q((e, t, n) => {
		let r = g.context.triggerElements;
		if (r.hasElement(t)) return !e || !Q(e, t);
		if (!X(n)) return !1;
		let i = n;
		return r.hasMatchingElement((e) => Q(e, i)) && (!e || !Q(e, i));
	}), M = q(() => {
		b.handler &&= (Tr(g.select("domReferenceElement")).removeEventListener("mousemove", b.handler), void 0);
	}), N = q(() => {
		jl(b);
	});
	return d && (b.handleCloseOptions = i?.__options), o.useEffect(() => M, [M]), o.useEffect(() => {
		if (!n) return;
		function e(e) {
			e.open ? x.current = !1 : (x.current = e.reason === gn, M(), b.openChangeTimeout.clear(), b.restTimeout.clear(), b.blockMouseMove = !0, b.restTimeoutPending = !1);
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
			let n = Va(C.current, "close", b.pointerType);
			n ? b.openChangeTimeout.start(n, () => {
				g.setOpen(!1, Y(gn, e)), y?.events.emit("floating.closed", e);
			}) : t && (b.openChangeTimeout.clear(), g.setOpen(!1, Y(gn, e)), y?.events.emit("floating.closed", e));
		}
		let t = l.current ?? (d ? g.select("domReferenceElement") : null);
		if (!X(t)) return;
		function r(e) {
			if (b.openChangeTimeout.clear(), b.blockMouseMove = !1, a && !aa(b.pointerType)) return;
			let t = Ha(w.current), n = Va(C.current, "open", b.pointerType), r = ca(e), i = e.currentTarget ?? null, o = g.select("domReferenceElement"), s = i;
			if (X(r) && !g.context.triggerElements.hasElement(r)) {
				for (let e of g.context.triggerElements.elements()) if (Q(e, r)) {
					s = e;
					break;
				}
			}
			X(i) && X(o) && !g.context.triggerElements.hasElement(i) && Q(i, o) && (s = o);
			let c = s != null && j(o, s, r), l = g.select("open"), u = O.current?.() ?? g.select("transitionStatus") === "ending", d = !l && u && x.current, f = !c && X(s) && X(o) && Q(o, s) && d, p = t > 0 && !n, m = c && (l || d) || f, h = !l || c;
			m ? A() && g.setOpen(!0, Y(gn, e, s)) : p || (n ? b.openChangeTimeout.start(n, () => {
				h && A() && g.setOpen(!0, Y(gn, e, s));
			}) : h && A() && g.setOpen(!0, Y(gn, e, s)));
		}
		function i(t) {
			if (k()) {
				N();
				return;
			}
			M();
			let n = Tr(g.select("domReferenceElement"));
			b.restTimeout.clear(), b.restTimeoutPending = !1;
			let r = _.current.floatingContext ?? f?.();
			if (!Ma(t.relatedTarget, g.context.triggerElements)) {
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
				} else b.pointerType === "touch" && Q(g.select("floatingElement"), t.relatedTarget) || e(t);
			}
		}
		function o(e) {
			Q(t, e.relatedTarget) || (b.openChangeTimeout.clear(), b.restTimeout.clear(), b.restTimeoutPending = !1);
		}
		let s = h ? Z(t, "mouseout", o) : void 0;
		return c ? Ja(Z(t, "mousemove", r, { once: !0 }), Z(t, "mouseenter", r), Z(t, "mouseleave", i), s) : Ja(Z(t, "mouseenter", r), Z(t, "mouseleave", i), s);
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
				if (a && !aa(b.pointerType)) return;
				if (i && o && b.handleCloseOptions?.blockPointerEvents) {
					let e = g.select("floatingElement");
					if (e) {
						let t = b.handleCloseOptions?.getScope?.() ?? n.ownerDocument.body;
						Ml(b, {
							scopeElement: t,
							referenceElement: n,
							floatingElement: e
						});
					}
				}
				let s = Ha(w.current);
				if (i && !o || s === 0 || !o && b.restTimeoutPending && e.movementX ** 2 + e.movementY ** 2 < 2) return;
				b.restTimeout.clear();
				function c() {
					if (b.restTimeoutPending = !1, k()) return;
					let e = g.select("open");
					!b.blockMouseMove && (!e || o) && A() && g.setOpen(!0, Y(gn, t, n));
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
var Ll = .1, Rl = Ll * Ll, $ = .5;
function zl(e, t, n, r, i, a) {
	return r >= t != a >= t && e <= (i - n) * (t - r) / (a - r) + n;
}
function Bl(e, t, n, r, i, a, o, s, c, l) {
	let u = !1;
	return zl(e, t, n, r, i, a) && (u = !u), zl(e, t, i, a, o, s) && (u = !u), zl(e, t, o, s, c, l) && (u = !u), zl(e, t, c, l, n, r) && (u = !u), u;
}
function Vl(e, t, n) {
	return e >= n.x && e <= n.x + n.width && t >= n.y && t <= n.y + n.height;
}
function Hl(e, t, n, r, i, a) {
	return e >= Math.min(n, i) && e <= Math.max(n, i) && t >= Math.min(r, a) && t <= Math.max(r, a);
}
function Ul(e = {}) {
	let { blockPointerEvents: t = !1 } = e, n = new yi(), r = ({ x: e, y: t, placement: r, elements: i, onClose: a, nodeId: o, tree: s }) => {
		let c = r?.split("-")[0], l = !1, u = null, d = null, f = typeof performance < "u" ? performance.now() : 0;
		function p(e, t) {
			let n = performance.now(), r = n - f;
			if (u === null || d === null || r === 0) return u = e, d = t, f = n, !1;
			let i = e - u, a = t - d, o = i * i + a * a, s = r * r * Rl;
			return u = e, d = t, f = n, o < s;
		}
		function m() {
			n.clear(), a();
		}
		return function(r) {
			n.clear();
			let a = i.domReference, u = i.floating;
			if (!a || !u || c == null || e == null || t == null) return;
			let { clientX: d, clientY: f } = r, h = ca(r), g = r.type === "mouseleave", _ = Q(u, h), v = Q(a, h);
			if (_ && (l = !0, !g)) return;
			if (v && (l = !1, !g)) {
				l = !0;
				return;
			}
			if (g && X(r.relatedTarget) && Q(u, r.relatedTarget)) return;
			function y() {
				return !!(s && ss(s.nodesRef.current, o).length > 0);
			}
			function b() {
				y() || m();
			}
			if (y()) return;
			let x = a.getBoundingClientRect(), S = u.getBoundingClientRect(), C = e > S.right - S.width / 2, w = t > S.bottom - S.height / 2, T = S.width > x.width, E = S.height > x.height, D = (T ? x : S).left, O = (T ? x : S).right, k = (E ? x : S).top, A = (E ? x : S).bottom;
			if (c === "top" && t >= x.bottom - 1 || c === "bottom" && t <= x.top + 1 || c === "left" && e >= x.right - 1 || c === "right" && e <= x.left + 1) {
				b();
				return;
			}
			let j = !1;
			switch (c) {
				case "top":
					j = Hl(d, f, D, x.top + 1, O, S.bottom - 1);
					break;
				case "bottom":
					j = Hl(d, f, D, S.top + 1, O, x.bottom - 1);
					break;
				case "left":
					j = Hl(d, f, S.right - 1, A, x.left + 1, k);
					break;
				case "right": j = Hl(d, f, x.right - 1, A, S.left + 1, k);
			}
			if (j) return;
			if (l && !Vl(d, f, x) || !g && p(d, f)) {
				b();
				return;
			}
			let M = !1;
			switch (c) {
				case "top": {
					let n = T ? $ / 2 : $ * 4, r = T || C ? e + n : e - n, i = T ? e - n : C ? e + n : e - n, a = t + $ + 1, o = C || T ? S.bottom - $ : S.top, s = C ? T ? S.bottom - $ : S.top : S.bottom - $;
					M = Bl(d, f, r, a, i, a, S.left, o, S.right, s);
					break;
				}
				case "bottom": {
					let n = T ? $ / 2 : $ * 4, r = T || C ? e + n : e - n, i = T ? e - n : C ? e + n : e - n, a = t - $, o = C || T ? S.top + $ : S.bottom, s = C ? T ? S.top + $ : S.bottom : S.top + $;
					M = Bl(d, f, r, a, i, a, S.left, o, S.right, s);
					break;
				}
				case "left": {
					let n = E ? $ / 2 : $ * 4, r = E || w ? t + n : t - n, i = E ? t - n : w ? t + n : t - n, a = e + $ + 1, o = w || E ? S.right - $ : S.left, s = w ? E ? S.right - $ : S.left : S.right - $;
					M = Bl(d, f, o, S.top, s, S.bottom, a, r, a, i);
					break;
				}
				case "right": {
					let n = E ? $ / 2 : $ * 4, r = E || w ? t + n : t - n, i = E ? t - n : w ? t + n : t - n, a = e - $, o = w || E ? S.left + $ : S.right, s = w ? E ? S.left + $ : S.right : S.left + $;
					M = Bl(d, f, a, r, a, i, o, S.top, s, S.bottom);
					break;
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
var Wl = {
	...Cl,
	disabled: (e) => e.disabled,
	instantType: (e) => e.instantType,
	isInstantPhase: (e) => e.isInstantPhase,
	trackCursorAxis: (e) => e.trackCursorAxis,
	disableHoverablePopup: (e) => e.disableHoverablePopup,
	lastOpenChangeReason: (e) => e.openChangeReason,
	closeOnClick: (e) => e.closeOnClick,
	closeDelay: (e) => e.closeDelay,
	adaptiveOrigin: (e) => e.adaptiveOrigin
}, Gl = class extends Xc {
	constructor(e, t, n) {
		let r = new gl();
		super(Kl(e, r, t, n), ql(r), Wl);
	}
	setOpen = (e, t) => {
		cl(this, e, t, { extraState: { openChangeReason: t.reason } });
	};
	cancelPendingOpen(e) {
		this.state.floatingRootContext.dispatchOpenChange(!1, Y(hn, e));
	}
};
function Kl(e, t, n, r = !1) {
	return {
		..._l(t, n, r),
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
function ql(e) {
	return {
		popupRef: /*#__PURE__*/ o.createRef(),
		onOpenChange: void 0,
		onOpenChangeComplete: void 0,
		triggerElements: e
	};
}
// ../../node_modules/@base-ui/react/tooltip/root/TooltipRoot.mjs
var Jl = Fi(function(e) {
	let { disabled: t = !1, defaultOpen: n = !1, open: r, disableHoverablePopup: i = !1, trackCursorAxis: a = "none", actionsRef: s, onOpenChange: c, onOpenChangeComplete: l, handle: u, triggerId: d, defaultTriggerId: f = null, children: p } = e, m = nl((e, t) => new Gl({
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
	}), ul(m, { closeOnActiveTriggerUnmount: !0 });
	let { forceUnmount: b, transitionStatus: x } = dl(g, m), S = m.useState("isInstantPhase"), C = m.useState("instantType"), E = m.useState("lastOpenChangeReason"), D = o.useRef(null);
	J(() => {
		h && t && m.setOpen(!1, Y(Nn));
	}, [
		h,
		t,
		m
	]), J(() => {
		x === "ending" && E === "none" || x !== "ending" && S ? (C !== "delay" && (D.current = C), m.set("instantType", "delay")) : D.current !== null && (m.set("instantType", D.current), D.current = null);
	}, [
		x,
		S,
		E,
		C,
		m
	]), J(() => {
		g && (_ ?? m.set("payload", void 0));
	}, [
		m,
		_,
		g
	]), o.useImperativeHandle(s, () => ({
		unmount: b,
		close: () => m.setOpen(!1, Y(In))
	}), [b, m]);
	let O = g || v || !t && a !== "none";
	return /*#__PURE__*/ T(Ri.Provider, {
		value: m,
		children: [
			u && /*#__PURE__*/ w(rl, {
				handle: u,
				store: m
			}),
			O && /*#__PURE__*/ w(Yl, {
				store: m,
				disabled: t,
				trackCursorAxis: a
			}),
			typeof p == "function" ? p({ payload: y }) : p
		]
	});
});
process.env.NODE_ENV !== "production" && (Jl.displayName = "TooltipRoot");
function Yl({ store: e, disabled: t, trackCursorAxis: n }) {
	let r = e.useState("floatingRootContext"), i = Rs(r, {
		enabled: !t,
		referencePress: () => e.select("closeOnClick")
	}), a = Fs(r, {
		enabled: !t && n !== "none",
		axis: n === "none" ? void 0 : n
	}), s = o.useMemo(() => k(a.reference, i.reference), [a.reference, i.reference]);
	return fl(e, {
		activeTriggerProps: s,
		inactiveTriggerProps: s,
		popupProps: i.floating ?? ve
	}), null;
}
// ../../node_modules/@base-ui/react/tooltip/provider/TooltipProviderContext.mjs
var Xl = /*#__PURE__*/ o.createContext(void 0);
process.env.NODE_ENV !== "production" && (Xl.displayName = "TooltipProviderContext");
function Zl() {
	return o.useContext(Xl);
}
// ../../node_modules/@base-ui/react/tooltip/trigger/TooltipTrigger.mjs
var Ql = "data-base-ui-tooltip-trigger";
function $l(e) {
	if ("composedPath" in e) {
		let t = e.composedPath();
		for (let e = 0; e < t.length; e += 1) {
			let n = t[e];
			if (X(n)) return n;
		}
	}
	let t = e.target;
	return X(t) ? t : null;
}
function eu(e) {
	let t = e;
	for (; t;) {
		let e = t.closest(`[${Ql}]`);
		if (e) return e;
		let n = t.getRootNode();
		t = "host" in n && X(n.host) ? n.host : null;
	}
	return null;
}
var tu = Ii(function(e, t) {
	let { render: n, className: r, style: i, handle: a, payload: s, disabled: c, delay: l, closeOnClick: u = !0, closeDelay: d, id: f, ...p } = e, m = zi(!0), h = wl(a) ?? m;
	if (!h) throw Error(process.env.NODE_ENV === "production" ? re(82) : "Base UI: <Tooltip.Trigger> must be either used within a <Tooltip.Root> component or provided with a handle.");
	let g = pn(f), _ = h.useState("isTriggerActive", g), v = h.useState("isOpenedByTrigger", g), y = h.useState("floatingRootContext"), b = o.useRef(null), x = d ?? 0, { registerTrigger: S, isMountedByThisTrigger: C } = ll(g, b, h, {
		payload: s,
		closeOnClick: u,
		closeDelay: x
	}), w = Zl(), { activeIdRef: T, delayRef: E, isInstantPhase: D, hasProvider: O } = qa(y, { open: v }), k = Nl(y);
	h.useSyncedValue("isInstantPhase", D);
	let A = h.useState("disabled"), j = c ?? A, M = Ar(j), N = h.useState("trackCursorAxis"), P = h.useState("disableHoverablePopup"), F = o.useRef(!1), I = bi(), L = o.useRef(void 0);
	function ee() {
		return O && T.current != null ? 0 : l ?? w ?? 600;
	}
	function R(e) {
		let t = b.current;
		if (!t || !e) return !1;
		let n = eu(e);
		return n !== null && n !== t && Q(t, n);
	}
	function te(e) {
		let t = R(e);
		return F.current = t, t && (k.openChangeTimeout.clear(), k.restTimeout.clear(), k.restTimeoutPending = !1, I.clear()), t;
	}
	let z = Il(y, {
		enabled: !j,
		mouseOnly: !0,
		move: !1,
		handleClose: !P && N !== "both" ? Ul() : null,
		restMs: ee,
		delay() {
			return d == null && O ? { close: Va(E.current, "close") } : { close: x };
		},
		triggerElementRef: b,
		isActiveTrigger: _,
		isClosing: () => h.select("transitionStatus") === "ending",
		shouldOpen() {
			return !F.current;
		}
	}), B = Ol(y, { enabled: !j }).reference, ne = (e) => {
		let t = F.current, n = $l(e), r = te(n), i = b.current, a = i && n && Q(i, n);
		if (r && h.select("open") && h.select("lastOpenChangeReason") === "trigger-hover") h.setOpen(!1, Y(gn, e));
		else if (t && !r && a && !M.current && !h.select("open") && i && aa(L.current)) {
			let t = () => {
				F.current || M.current || h.select("open") || h.setOpen(!0, Y(gn, e, i));
			}, n = ee();
			n === 0 ? (I.clear(), t()) : I.start(n, t);
		}
	}, V = h.useState("triggerProps", C);
	return Se("button", e, {
		state: { open: v },
		ref: [
			t,
			S,
			b
		],
		props: [
			z,
			B,
			C || N !== "none" ? V : void 0,
			{
				onMouseOver(e) {
					ne(e.nativeEvent);
				},
				onFocus(e) {
					R($l(e.nativeEvent)) && e.preventBaseUIHandler();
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
				[ja]: j ? "" : void 0,
				[Ql]: j ? void 0 : ""
			},
			p
		],
		stateAttributesMapping: Da
	});
});
process.env.NODE_ENV !== "production" && (tu.displayName = "TooltipTrigger");
// ../../node_modules/@base-ui/react/tooltip/portal/TooltipPortalContext.mjs
var nu = /*#__PURE__*/ o.createContext(void 0);
process.env.NODE_ENV !== "production" && (nu.displayName = "TooltipPortalContext");
function ru() {
	let e = o.useContext(nu);
	if (e === void 0) throw Error(process.env.NODE_ENV === "production" ? re(70) : "Base UI: <Tooltip.Portal> is missing.");
	return e;
}
// ../../node_modules/@base-ui/react/utils/FloatingPortalLite.mjs
var iu = /*#__PURE__*/ o.forwardRef(function(e, t) {
	let { children: n, container: r, className: i, render: a, style: o, ...s } = e, { node: c, renderSubtree: l } = Ss({
		container: r,
		ref: t,
		componentProps: e,
		elementProps: s
	});
	return l(c ? n : null);
});
process.env.NODE_ENV !== "production" && (iu.displayName = "FloatingPortalLite");
// ../../node_modules/@base-ui/react/tooltip/portal/TooltipPortal.mjs
var au = /*#__PURE__*/ o.forwardRef(function(e, t) {
	let { keepMounted: n = !1, ...r } = e;
	return zi().useState("mounted") || n ? /*#__PURE__*/ w(nu.Provider, {
		value: n,
		children: /*#__PURE__*/ w(iu, {
			ref: t,
			...r
		})
	}) : null;
});
process.env.NODE_ENV !== "production" && (au.displayName = "TooltipPortal");
// ../../node_modules/@base-ui/react/tooltip/positioner/TooltipPositionerContext.mjs
var ou = /*#__PURE__*/ o.createContext(void 0);
process.env.NODE_ENV !== "production" && (ou.displayName = "TooltipPositionerContext");
function su() {
	let e = o.useContext(ou);
	if (e === void 0) throw Error(process.env.NODE_ENV === "production" ? re(71) : "Base UI: TooltipPositionerContext is missing. TooltipPositioner parts must be placed within <Tooltip.Positioner>.");
	return e;
}
// ../../node_modules/@base-ui/react/internals/direction-context/DirectionContext.mjs
var cu = /*#__PURE__*/ o.createContext(void 0);
process.env.NODE_ENV !== "production" && (cu.displayName = "DirectionContext");
function lu() {
	return o.useContext(cu)?.direction ?? "ltr";
}
// ../../node_modules/@base-ui/react/floating-ui-react/middleware/arrow.mjs
var uu = (e) => ({
	name: "arrow",
	options: e,
	async fn(t) {
		let { x: n, y: r, placement: i, rects: a, platform: o, elements: s, middlewareData: c } = t, { element: l, padding: u = 0, offsetParent: d = "real" } = oo(e, t) || {};
		if (l == null) return {};
		let f = To(u), p = {
			x: n,
			y: r
		}, m = po(i), h = uo(m), g = await o.getDimensions(l), _ = m === "y", v = _ ? "top" : "left", y = _ ? "bottom" : "right", b = _ ? "clientHeight" : "clientWidth", x = a.reference[h] + a.reference[m] - p[m] - a.floating[h], S = p[m] - a.reference[m], C = d === "real" ? await o.getOffsetParent?.(l) : s.floating, w = s.floating[b] || a.floating[h];
		w && await o.isElement?.(C) || (w = s.floating[b] || a.floating[h]);
		let T = x / 2 - S / 2, E = w / 2 - g[h] / 2 - 1, D = Math.min(f[v], E), O = Math.min(f[y], E), k = D, A = w - g[h] - O, j = w / 2 - g[h] / 2 + T, M = ao(k, j, A), N = !c.arrow && co(i) != null && j !== M && a.reference[h] / 2 - (j < k ? D : O) - g[h] / 2 < 0, P = N ? j < k ? j - k : j - A : 0;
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
}), du = (e, t) => {
	let { name: n, fn: r } = uu(e);
	return {
		name: n,
		fn: r,
		options: [e, t]
	};
}, fu = {
	name: "hide",
	async fn(e) {
		let { width: t, height: n, x: r, y: i } = e.rects.reference, a = t === 0 && n === 0 && r === 0 && i === 0, o = await e.platform.detectOverflow(e, { elementContext: "reference" });
		return { data: { referenceHidden: o.top - n >= 0 || o.right - t >= 0 || o.bottom - n >= 0 || o.left - t >= 0 || a } };
	}
}, pu = {
	sideX: "left",
	sideY: "top"
}, mu = "--available-width", hu = "--available-height", gu = "--anchor-width", _u = "--anchor-height", vu = "--transform-origin", yu = mu, bu = hu;
function xu(e, t, n) {
	let r = e === "inline-start" || e === "inline-end";
	return {
		top: "top",
		right: r ? n ? "inline-start" : "inline-end" : "right",
		bottom: "bottom",
		left: r ? n ? "inline-end" : "inline-start" : "left"
	}[t];
}
function Su(e, t, n) {
	let { rects: r, placement: i } = e;
	return {
		side: xu(t, so(i), n),
		align: co(i) || "center",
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
function Cu(e) {
	return wu(e, Tl);
}
function wu(e, t) {
	let { anchor: n, positionMethod: r = "absolute", side: i = "bottom", sideOffset: a = 0, align: s = "center", alignOffset: c = 0, collisionBoundary: l, collisionPadding: u = 5, sticky: d = !1, arrowPadding: f = 5, disableAnchorTracking: p = !1, inline: m, keepMounted: h = !1, floatingRootContext: g, mounted: _, collisionAvoidance: v, shift: y, nodeId: b, adaptiveOrigin: x, lazyFlip: S = !1, externalTree: C } = e, [w, T] = o.useState(null);
	!_ && w !== null && T(null);
	let E = v.side || "flip", D = v.align || "flip", O = v.fallbackAxisSide || "end", k = y?.crossAxis ?? !1, A = y?.rootBoundary, j = typeof n == "function" ? n : void 0, M = q(j), N = j ? M : n, P = Ar(n), F = Ar(_), I = lu() === "rtl", L = w || {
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
	}, V = o.useRef(null), H = Ar(a), ie = Ar(c), ae = typeof a == "function" ? 0 : a, oe = typeof c == "function" ? 0 : c, se = [];
	m && se.push(m), se.push(Lc((e) => {
		let t = Su(e, i, I), n = typeof H.current == "function" ? H.current(t) : H.current, r = typeof ie.current == "function" ? ie.current(t) : ie.current;
		return {
			mainAxis: n,
			crossAxis: r,
			alignmentAxis: r
		};
	}, [
		ae,
		oe,
		I,
		i
	]));
	let ce = D === "none" && E !== "shift", le = !ce && (d || k || E === "shift"), ue = E === "none" ? null : Bc({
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
	}), de = ce ? null : Rc({
		...re,
		rootBoundary: A,
		mainAxis: D !== "none",
		crossAxis: le,
		limiter: d || k ? void 0 : zc((e) => {
			if (!V.current) return {};
			let { width: t, height: n } = V.current.getBoundingClientRect(), r = fo(so(e.placement)), i = r === "y" ? t : n, a = r === "y" ? R.left + R.right : R.top + R.bottom;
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
	E === "shift" || D === "shift" || s === "center" ? se.push(de, ue) : se.push(ue, de), se.push(Vc({
		...re,
		apply({ elements: { floating: e }, availableWidth: t, availableHeight: n, rects: r }) {
			if (!F.current) return;
			let i = e.style;
			i.setProperty(yu, `${t}px`), i.setProperty(bu, `${n}px`);
			let a = er(e).devicePixelRatio || 1, { x: o, y: s, width: c, height: l } = r.reference, u = (Math.round((o + c) * a) - Math.round(o * a)) / a, d = (Math.round((s + l) * a) - Math.round(s * a)) / a;
			i.setProperty(gu, `${u}px`), i.setProperty(_u, `${d}px`);
		}
	}), du((e) => ({
		element: V.current || Tr(e.elements.floating).createElement("div"),
		padding: V.current ? f : 0,
		offsetParent: "floating"
	}), [f]), {
		name: "transformOrigin",
		fn(e) {
			let { elements: { floating: t }, middlewareData: n, placement: r, platform: o, rects: s, y: c } = e, l = so(r), u = co(r), d = fo(l) === "y", f = V.current, p = typeof a == "function" ? a(Su(e, i, I)) : a, m;
			m = !f && u && Math.abs(d ? n.shift?.x || 0 : n.shift?.y || 0) <= 1 ? u === "start" === (d && o.isRTL?.(t) === !0) ? "100%" : "0%" : `${(d ? n.arrow?.x || 0 : n.arrow?.y || 0) + (d ? f?.clientWidth || 0 : f?.clientHeight || 0) / 2}px`;
			let h = l === "top" || l === "left" ? `calc(100% + ${p}px)` : `${-p}px`;
			return le && d && Math.abs(n.shift?.y || 0) > p && (h = `${s.reference.y + s.reference.height / 2 - c}px`), t.style.setProperty(vu, d ? `${m} ${h}` : `${h} ${m}`), {};
		}
	}, fu, x), J(() => {
		!_ && g && g.update({
			referenceElement: null,
			floatingElement: null,
			domReferenceElement: null,
			positionReference: null
		});
	}, [_, g]);
	let fe = o.useMemo(() => ({
		ancestorScroll: !p,
		elementResize: !p && typeof ResizeObserver < "u",
		layoutShift: !p && typeof IntersectionObserver < "u"
	}), [p]), { refs: pe, elements: me, x: he, y: ge, middlewareData: _e, update: ve, placement: ye, context: be, isPositioned: xe, floatingStyles: Se } = t({
		rootContext: g,
		open: h ? _ : void 0,
		placement: ee,
		middleware: se,
		strategy: r,
		whileElementsMounted: h ? void 0 : (...e) => wc(...e, fe),
		nodeId: b,
		externalTree: C
	}), { sideX: Ce, sideY: we } = _e.adaptiveOrigin || pu, Te = xe ? r : "fixed", Ee = o.useMemo(() => {
		let e;
		return e = xe ? x ? {
			position: Te,
			[Ce]: he,
			[we]: ge
		} : {
			...Se,
			position: Te
		} : {
			position: Te,
			top: 0,
			left: 0
		}, e[yu] = "100vw", e[bu] = "100vh", xe || (e.opacity = 0), e;
	}, [
		x,
		Te,
		Ce,
		he,
		we,
		ge,
		Se,
		xe
	]), De = o.useRef(null);
	J(() => {
		if (!_) return;
		let e = P.current, t = typeof e == "function" ? e() : e, n = (Tu(t) ? t.current : t) || null;
		n !== De.current && (pe.setPositionReference(n), De.current = n);
	}, [
		_,
		pe,
		N,
		P
	]), o.useEffect(() => {
		if (!_) return;
		let e = P.current;
		typeof e != "function" && Tu(e) && e.current !== De.current && (pe.setPositionReference(e.current), De.current = e.current);
	}, [
		_,
		pe,
		N,
		P
	]), o.useEffect(() => {
		if (h && _ && me.reference && me.floating) return wc(me.reference, me.floating, ve, fe);
	}, [
		h,
		_,
		me,
		ve,
		fe
	]);
	let Oe = so(ye), ke = xu(i, Oe, I), Ae = co(ye) || "center", je = !!_e.hide?.referenceHidden;
	J(() => {
		S && _ && xe && Oe !== L && T(Oe);
	}, [
		S,
		_,
		xe,
		Oe,
		L
	]);
	let Me = o.useMemo(() => ({
		position: "absolute",
		top: _e.arrow?.y,
		left: _e.arrow?.x
	}), [_e.arrow]), Ne = _e.arrow?.centerOffset !== 0;
	return o.useMemo(() => ({
		positionerStyles: Ee,
		arrowStyles: Me,
		arrowRef: V,
		arrowUncentered: Ne,
		side: ke,
		align: Ae,
		physicalSide: Oe,
		anchorHidden: je,
		refs: pe,
		context: be,
		isPositioned: xe,
		update: ve
	}), [
		Ee,
		Me,
		V,
		Ne,
		ke,
		Ae,
		Oe,
		je,
		pe,
		be,
		xe,
		ve
	]);
}
function Tu(e) {
	return e != null && "current" in e;
}
// ../../node_modules/@base-ui/react/internals/getDisabledMountTransitionStyles.mjs
function Eu(e) {
	return e === "starting" ? us : ve;
}
// ../../node_modules/@base-ui/react/utils/usePositioner.mjs
function Du(e, t, { styles: n, transitionStatus: r, props: i, refs: a, hidden: o, inert: s = !1 }) {
	let c = { ...n };
	return s && (c.pointerEvents = "none"), Se("div", e, {
		state: t,
		ref: a,
		props: [
			{
				role: "presentation",
				hidden: o,
				style: c
			},
			Eu(r),
			i
		],
		stateAttributesMapping: ka
	});
}
// ../../node_modules/@base-ui/react/tooltip/positioner/TooltipPositioner.mjs
var Ou = /*#__PURE__*/ o.forwardRef(function(e, t) {
	let { render: n, className: r, anchor: i, positionMethod: a = "absolute", side: s = "top", align: c = "center", sideOffset: l = 0, alignOffset: u = 0, collisionBoundary: d = "clipping-ancestors", collisionPadding: f = 5, arrowPadding: p = 5, sticky: m = !1, disableAnchorTracking: h = !1, collisionAvoidance: g = _s, style: _, ...v } = e, y = zi(), b = ru(), x = y.useState("open"), S = y.useState("mounted"), C = y.useState("trackCursorAxis"), T = y.useState("disableHoverablePopup"), E = y.useState("floatingRootContext"), D = y.useState("instantType"), O = y.useState("transitionStatus"), k = Cu({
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
	}), A = Du(e, o.useMemo(() => ({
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
	return /*#__PURE__*/ w(ou.Provider, {
		value: k,
		children: A
	});
});
process.env.NODE_ENV !== "production" && (Ou.displayName = "TooltipPositioner");
// ../../node_modules/@base-ui/react/tooltip/popup/TooltipPopup.mjs
var ku = /*#__PURE__*/ o.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, ...a } = e, o = zi(), { side: s, align: c } = su(), l = o.useState("open"), u = o.useState("instantType"), d = o.useState("transitionStatus"), f = o.useState("popupProps"), p = o.useState("floatingRootContext"), m = o.useState("disabled"), h = o.useState("closeDelay");
	Ir({
		open: l,
		ref: o.context.popupRef,
		onComplete() {
			l && o.context.onOpenChangeComplete?.(!0);
		}
	}), Pl(p, {
		enabled: !m,
		closeDelay: h
	});
	let g = o.useStateSetter("popupElement");
	return Se("div", e, {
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
			el,
			f,
			Eu(d),
			a
		],
		stateAttributesMapping: Aa
	});
});
process.env.NODE_ENV !== "production" && (ku.displayName = "TooltipPopup");
// ../ui-foundation/src/lib/PortalContainerContext.tsx
var Au = l(null);
function ju({ portalContainer: e, children: t }) {
	return /* @__PURE__ */ w(Au.Provider, {
		value: e,
		children: t
	});
}
function Mu() {
	return m(Au);
}
// ../ui-foundation/src/lib/HoverTooltip.tsx
var Nu = 8, Pu = 12, Fu = 0, Iu = 0, Lu = "(any-hover: hover)", Ru = "pc:hover-tooltip-dismiss", zu = () => {
	typeof document < "u" && document.dispatchEvent(new Event(Ru));
}, Bu = (e) => {
	if (typeof e != "string") return;
	let t = e.trim();
	return t.length > 0 ? t : void 0;
}, Vu = () => typeof window > "u" || typeof window.matchMedia != "function" || window.matchMedia(Lu).matches, Hu = (e, t) => {
	if (!e) return t;
	let n = new Set(e.split(/\s+/).filter(Boolean));
	return n.add(t), Array.from(n).join(" ");
};
function Uu({ children: e, label: t, placement: n = "bottom", positionMode: r = "anchor", cursorPoint: i = null, offset: a = Pu, disabled: o = !1, lockVisible: s = !1, portalContainer: l = null }) {
	let u = Oi(), d = Bu(t), [m, h] = x(Vu), S = u && !o && !!d && m, C = _(), [E, D] = x(null), [O, k] = x("hidden"), A = O !== "hidden", j = O === "visible", [M, N] = x(null), P = b(null), F = b(!1), I = b(!1), L = b(null), ee = b(null), R = b(null);
	g(() => {
		if (typeof window > "u" || typeof window.matchMedia != "function") return;
		let e = window.matchMedia(Lu), t = () => {
			h(e.matches);
		};
		if (t(), typeof e.addEventListener == "function") return e.addEventListener("change", t), () => {
			e.removeEventListener("change", t);
		};
		let n = e.onchange;
		return e.onchange = t, () => {
			e.onchange === t && (e.onchange = n);
		};
	}, []);
	let te = p(() => {
		L.current !== null && (window.clearTimeout(L.current), L.current = null);
	}, []), z = p(() => {
		ee.current !== null && (window.clearTimeout(ee.current), ee.current = null);
	}, []), B = p(() => {
		R.current !== null && (window.cancelAnimationFrame(R.current), R.current = null);
	}, []), ne = p(() => {
		typeof window < "u" && (te(), z(), B());
	}, [
		B,
		z,
		te
	]), re = p((e = 0) => {
		typeof window > "u" ? k("hidden") : (te(), B(), z(), ee.current = window.setTimeout(() => {
			k((e) => e === "hidden" ? "hidden" : "closing"), ee.current = null;
		}, e));
	}, [
		B,
		z,
		te
	]), V = p((e = 0) => {
		s || re(e);
	}, [s, re]), H = p(({ respectLockVisible: e = !1 } = {}) => {
		e && s || (ne(), F.current = !1, I.current = !1, k("hidden"), D(null), P.current = null, N(null));
	}, [ne, s]), ie = p((e = 0) => {
		S && (typeof window > "u" ? k("visible") : (z(), te(), B(), L.current = window.setTimeout(() => {
			k((e) => e === "visible" ? "visible" : "opening"), R.current = window.requestAnimationFrame(() => {
				k("visible"), R.current = null;
			}), L.current = null;
		}, e)));
	}, [
		B,
		z,
		te,
		S
	]);
	g(() => () => {
		ne();
	}, [ne]), g(() => {
		S || (ne(), k("hidden"), D(null), F.current = !1, I.current = !1, N(null));
	}, [ne, S]), v(() => {
		if (!j) return;
		let e = (e) => {
			e.key === "Escape" && H({ respectLockVisible: !0 });
		};
		return document.addEventListener("keydown", e), () => {
			document.removeEventListener("keydown", e);
		};
	}, [H, j]), g(() => {
		s ? (z(), (A || j) && k("visible")) : j && (F.current || I.current || re());
	}, [
		z,
		A,
		j,
		s,
		re
	]), g(() => {
		if (typeof document > "u") return;
		let e = () => {
			F.current = !1, I.current = !1, re();
		};
		return document.addEventListener(Ru, e), () => {
			document.removeEventListener(Ru, e);
		};
	}, [re]);
	let ae = Ti(), oe = Mu(), se = l ?? oe, ce = typeof document > "u" ? null : se ?? ae ?? document.body, le = y(() => {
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
	let ue = e, de = ue.props, fe = r === "cursor" && i === null, pe = (e) => {
		if (de.onMouseEnter?.(e), !e.defaultPrevented) {
			if (F.current = !0, D(e.currentTarget), fe) {
				let t = {
					x: e.clientX,
					y: e.clientY
				};
				P.current = t, N(t);
			}
			ie(Fu);
		}
	}, me = (e) => {
		if (de.onMouseMove?.(e), !e.defaultPrevented) {
			if (F.current = !0, E || D(e.currentTarget), fe) {
				let t = {
					x: e.clientX,
					y: e.clientY
				};
				P.current = t, N(t);
			}
			j || ie(Fu);
		}
	}, he = (e) => {
		de.onMouseLeave?.(e), F.current = !1, I.current || V(Iu);
	}, ge = (e) => {
		if (de.onFocus?.(e), e.defaultPrevented) return;
		let t = e.currentTarget;
		(typeof t.matches != "function" || t.matches(":focus-visible")) && (D(t), I.current = !0, P.current = null, N(null), ie());
	}, _e = (e) => {
		de.onBlur?.(e), I.current = !1, V();
	}, ve = j ? Hu(de["aria-describedby"], C) : de["aria-describedby"], ye = c(ue, {
		onMouseEnter: pe,
		onMouseMove: me,
		onMouseLeave: he,
		onFocus: ge,
		onBlur: _e,
		"aria-describedby": ve
	});
	return /* @__PURE__ */ T(Jl, {
		open: O === "visible" || O === "opening",
		onOpenChangeComplete: (e) => {
			e || O !== "closing" || (k("hidden"), D(null), P.current = null, N(null));
		},
		disabled: !S,
		disableHoverablePopup: !0,
		onOpenChange: (e, t) => {
			e ? ie() : s ? t.cancel() : t.reason === "escape-key" ? H() : V(Iu);
		},
		children: [/* @__PURE__ */ w(tu, {
			render: ye,
			disabled: !S,
			closeOnClick: !1,
			delay: Fu,
			closeDelay: Iu
		}), A && ce && /* @__PURE__ */ w(au, {
			container: ce,
			keepMounted: !0,
			children: /* @__PURE__ */ w(Ou, {
				anchor: le ?? E,
				positionMethod: "fixed",
				side: n,
				sideOffset: a,
				collisionBoundary: se ?? [],
				collisionPadding: Nu,
				className: "pointer-events-none z-[2200]",
				children: /* @__PURE__ */ w(ku, {
					id: C,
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
function Wu({ className: e, ...t } = {}) {
	let n = t["data-slot"];
	return /* @__PURE__ */ w("span", {
		"data-pc-ui": "",
		...t,
		"aria-hidden": "true",
		"data-slot": typeof n == "string" ? n : "loader-icon",
		className: tn("inline-flex h-4 w-4 align-middle text-current", e),
		children: /* @__PURE__ */ w(si, {
			focusable: "false",
			className: "h-full w-full motion-safe:animate-spin motion-reduce:animate-none"
		})
	});
}
// ../ui-foundation/src/lib/LoadingIndicator.tsx
var Gu = 220, Ku = {
	xs: "text-xs",
	sm: "text-sm",
	md: "text-base",
	lg: "text-lg",
	xl: "text-xl",
	fill: "text-base"
}, qu = {
	xs: "h-3 w-3",
	sm: "h-4 w-4",
	md: "h-5 w-5",
	lg: "h-8 w-8",
	xl: "h-16 w-16",
	fill: "h-full w-full"
}, Ju = {
	current: "text-current",
	muted: "text-[var(--pc-color-foreground-muted,var(--pc-resolved-theme-foreground))]",
	accent: "text-[var(--pc-resolved-theme-action-background,var(--pc-resolved-theme-foreground))]",
	inverted: "text-[var(--pc-text-inverted-80,var(--pc-resolved-theme-surface))]"
};
function Yu({ label: e, showLabel: t = !1, size: n = "sm", tone: r = "current", fadeInMs: i = Gu, className: a, iconSlot: o, style: s, ...c }) {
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
		className: tn(U("inline-flex shrink-0 items-center justify-center gap-2 align-middle", Ku[n], Ju[r], d ? ["motion-safe:animate-[pc-loading-indicator-fade-in_var(--pc-loading-indicator-fade-in-ms)_ease-out_both]", "motion-reduce:animate-none"] : "opacity-100"), a),
		children: [/* @__PURE__ */ w(Wu, {
			className: qu[n],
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
var Xu = ({ r: e, g: t, b: n }) => {
	let r = (e) => {
		let t = e / 255;
		return t <= .03928 ? t / 12.92 : ((t + .055) / 1.055) ** 2.4;
	}, i = r(e), a = r(t), o = r(n);
	return .2126 * i + .7152 * a + .0722 * o;
}, Zu = (e, t) => {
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
		Xu(s(e)) < t ? c = e : l = e;
	}
	return s(t >= Xu(e) ? l : c);
}, Qu = (e, t, n, r) => {
	let i = Xu(e), a = t.map(Xu), o = (e, t) => (Math.max(e, t) + .05) / (Math.min(e, t) + .05);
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
	return Zu(e, p);
}, $u = (e, t) => {
	if (typeof e.getPropertyValue == "function") {
		let n = e.getPropertyValue(t);
		if (typeof n == "string" && n.length > 0) return n;
	}
	let n = e[t];
	return typeof n == "string" ? n : "";
}, ed = (e, t) => !e || e.a < .95 && !t?.allowTransparent || e.a <= .01 ? null : {
	r: e.r * 255,
	g: e.g * 255,
	b: e.b * 255,
	alpha: e.a
}, td = (t, n) => typeof t == "string" ? ed(e(t), n) : null, nd = (e, t) => {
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
}, rd = (e, t) => {
	if (!e) return null;
	if (e.alpha >= .999) return e;
	let n = t();
	return n ? nd(e, n) : e;
}, id = (e, t, n, r, i) => {
	if (typeof window > "u") return null;
	let a = e.ownerDocument, o = a.defaultView;
	if (!o) return null;
	let s = a.createElement("div");
	s.setAttribute("aria-hidden", "true"), s.style.position = "absolute", s.style.pointerEvents = "none", s.style.opacity = "0", s.style.inset = "0", s.style.backgroundColor = "transparent", i && (s.style.colorScheme = i), s.style.color = "inherit", s.style[n] = `var(${t})`, e.appendChild(s);
	let c = $u(o.getComputedStyle(s), n);
	return s.remove(), rd(td(c, { allowTransparent: !0 }), () => r?.(e.parentElement) ?? null);
}, ad = (e) => {
	let t = e.match(/#[\da-f]{3,8}|(?:rgba?|hsla?|hwb|(?:ok)?lab|(?:ok)?lch|color)\([^)]*\)/gi);
	if (!t) return null;
	for (let e of t) {
		let t = td(e);
		if (t) return t;
	}
	return null;
}, od = (e) => {
	let t = e.assignedSlot ?? e.parentElement;
	if (t) return t;
	let n = e.getRootNode(), r = e.ownerDocument.defaultView;
	return r && n instanceof r.ShadowRoot && n.host instanceof r.HTMLElement ? n.host : null;
}, sd = (e, t = (e) => e.parentElement) => {
	if (typeof window > "u" || !e) return null;
	let n = e.ownerDocument.defaultView;
	if (!n) return null;
	let r = (e) => {
		if (!e) return null;
		let i = n.getComputedStyle(e), a = td($u(i, "backgroundColor"), { allowTransparent: !0 });
		if (a) return rd(a, () => r(t(e)));
		let o = $u(i, "backgroundImage");
		if (o && o !== "none") {
			let n = ad(o);
			if (n) return rd(n, () => r(t(e)));
		}
		return r(t(e));
	};
	return r(e);
}, cd = (t, n) => {
	if (typeof window > "u") return null;
	let r = t.ownerDocument.defaultView;
	if (!r) return null;
	let i = t;
	for (; i;) {
		let t = $u(r.getComputedStyle(i), n).trim();
		if (!t) {
			i = i.parentElement;
			continue;
		}
		let a = e(t), o = ed(a, { allowTransparent: !0 });
		if (o) {
			let e = i.parentElement;
			return rd(o, () => sd(e));
		}
		if (!a) {
			let e = id(i, n, "backgroundColor", sd);
			if (e) return e;
		}
		i = i.parentElement;
	}
	return null;
}, ld = Math.sqrt(1.05 * .05) - .05, ud = (e) => e ? Xu(e) < ld : !1, dd = (e, t, n) => {
	let r = id(e, t, "backgroundColor", () => sd(e), n);
	if (r) return ud(r) ? "#ffffff" : "#000000";
}, fd = ({ r: e, g: t, b: n }) => `rgb(${[
	e,
	t,
	n
].map((e) => e.toFixed(2)).join(" ")})`, pd = "--pc-color-input-background, var(--pc-palette-input-background, var(--pc-resolved-theme-surface))", md = (e, t, n) => {
	let r = e.parentElement, i = e.ownerDocument.defaultView;
	if (!r || !t || !i) return {};
	let a = sd(r), o = sd(e), s = i.getComputedStyle(t), c = e.ownerDocument.createElement("span");
	c.className = "pc-ui__field", c.setAttribute("aria-hidden", "true"), c.style.cssText = "display:none;color:inherit", r.append(c);
	try {
		let r = (r, l) => {
			if (e.style.getPropertyValue(`--pc-color-input-${r}`)) return;
			let u = `--_pc-explicit-input-${r}`;
			c.style.backgroundColor = `var(${l})`, c.style.borderColor = `var(--pc-color-input-${r}, var(--pc-color-input-border, var(--pc-color-border)))`;
			let d = i.getComputedStyle(c), f = s.getPropertyValue(u).trim(), p = d.getPropertyValue(u).trim();
			if (f && f !== p) return;
			let m = rd(td(d.backgroundColor, { allowTransparent: !0 }), () => a) ?? a;
			if (!m) return;
			let h = rd(td(d.borderTopColor, { allowTransparent: !0 }), () => m) ?? m, g = id(t, l, "backgroundColor", () => o, n);
			if (!g) return;
			let [_, v] = [Xu(h), Xu(m)], y = (Math.max(_, v) + .05) / (Math.min(_, v) + .05);
			return fd(Qu(g, [g], y, ud(g)));
		};
		return {
			border: r("border", pd),
			borderHover: r("border-hover", `--pc-color-input-background-hover, var(${pd})`)
		};
	} finally {
		c.remove();
	}
}, hd = (e, t, n, r) => {
	let i = sd(e);
	if (!i) return;
	let a = id(e, "--pc-color-input-error-foreground", "color", () => i, t);
	if (!a) return;
	let o = n && id(n, "--pc-color-input-invalid-background", "backgroundColor", () => i, t), s = [i];
	r.useDefaultHighlight && s.push(nd({
		r: 255,
		g: 255,
		b: 255,
		alpha: (1 - .96 * .99) * .8
	}, i));
	let c = o ? [...s, o] : s, l = t === "dark", u = l ? 1.05 / (Math.max(...s.map(Xu)) + .05) : (Math.min(...s.map(Xu)) + .05) / .05, d = Qu(a, s, Math.min(4.58, Math.max(4.5, u)), l), f = Qu(r.branded ? d : a, c, r.branded ? 3.05 : 3.2, l);
	return {
		text: fd(d),
		border: fd(f)
	};
}, gd = (t, n) => {
	let r = e(n);
	if (!r || r.a === 1) return null;
	let i = () => id(t, "--pc-resolved-theme-background", "backgroundColor"), a = sd(od(t), od), o = a ? rd(a, i) : i();
	if (!o) return null;
	let s = ed(r, { allowTransparent: !0 });
	return ud(s ? nd(s, o) : o) ? "dark" : "default";
}, _d = (t) => {
	let n = e(t);
	return n?.a === 1 ? ud(ed(n)) ? "dark" : "default" : null;
}, vd = (e, t) => {
	if (!e) return "default";
	let n = t?.tokenName, r = () => n === null ? null : cd(e, n ?? "--pc-resolved-theme-surface");
	return ud(t?.preferRenderedSurface ? sd(e, od) ?? r() : r() ?? sd(e)) ? "dark" : "default";
}, yd = l("outline");
yd.Provider;
function bd(e, t) {
	let n = m(yd);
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
// ../ui-foundation/src/lib/controlColourPrimitives.ts
var xd = U("not-disabled:active:bg-[var(--pc-color-control-background-active,var(--pc-color-surface-strongest))]", "not-disabled:active:text-[var(--pc-color-control-foreground-active,var(--pc-color-control-foreground,var(--pc-resolved-theme-foreground)))]", "not-disabled:active:[--pc-resolved-control-state-text:var(--pc-color-button-foreground-active,var(--pc-color-button-foreground,var(--pc-internal-control-state-text-default,var(--pc-resolved-control-state-text-default,var(--pc-resolved-theme-supporting-foreground,var(--pc-resolved-theme-foreground))))))]", "data-[touch-active=true]:bg-[var(--pc-color-control-background-active,var(--pc-color-surface-strongest))]", "data-[touch-active=true]:text-[var(--pc-color-control-foreground-active,var(--pc-color-control-foreground,var(--pc-resolved-theme-foreground)))]", "data-[touch-active=true]:[--pc-resolved-control-state-text:var(--pc-color-button-foreground-active,var(--pc-color-button-foreground,var(--pc-internal-control-state-text-default,var(--pc-resolved-control-state-text-default,var(--pc-resolved-theme-supporting-foreground,var(--pc-resolved-theme-foreground))))))]"), Sd = U("data-[active=true]:bg-[var(--pc-color-control-background-active,var(--pc-color-surface-strongest))]", "data-[active=true]:text-[var(--pc-color-control-foreground-active,var(--pc-color-control-foreground,var(--pc-resolved-theme-foreground)))]", "data-[active=true]:[--pc-resolved-control-state-text:var(--pc-color-button-foreground-active,var(--pc-color-button-foreground,var(--pc-internal-control-state-text-default,var(--pc-resolved-control-state-text-default,var(--pc-resolved-theme-supporting-foreground,var(--pc-resolved-theme-foreground))))))]");
U("group-hover:bg-[var(--pc-color-control-background-hover,var(--pc-resolved-theme-muted-background))]", "group-focus-visible:bg-[var(--pc-color-control-background-hover,var(--pc-resolved-theme-muted-background))]");
var Cd = U("not-disabled:hover:bg-[var(--pc-color-control-background-hover,var(--pc-resolved-theme-muted-background))]", "not-disabled:hover:text-[var(--pc-color-control-foreground-hover,var(--pc-color-control-foreground,var(--pc-resolved-theme-foreground)))]", "not-disabled:hover:[--pc-resolved-control-state-text:var(--pc-color-button-foreground-hover,var(--pc-color-button-foreground,var(--pc-internal-control-state-text-default,var(--pc-resolved-control-state-text-default,var(--pc-resolved-theme-supporting-foreground,var(--pc-resolved-theme-foreground))))))]"), wd = "[&:where(:not([data-theme]),[data-theme=primary],[data-theme=secondary],[data-theme=neutral])]:[--pc-color-control-foreground-hover:var(--pc-color-button-foreground-hover,var(--pc-color-button-foreground,var(--pc-context-control-foreground,var(--pc-color-accent-foreground,var(--pc-color-control-foreground,var(--pc-resolved-theme-foreground))))))]", Td = U("not-disabled:hover:border-[var(--pc-internal-control-focus-border,var(--pc-color-button-border,var(--pc-color-transparent,var(--pc-internal-cashier-transparent-fallback))))]", U("not-disabled:active:border-[var(--pc-internal-control-focus-border,var(--pc-color-button-border,var(--pc-color-transparent,var(--pc-internal-cashier-transparent-fallback))))]", "data-[touch-active=true]:border-[var(--pc-internal-control-focus-border,var(--pc-color-button-border,var(--pc-color-transparent,var(--pc-internal-cashier-transparent-fallback))))]"), "data-[active=true]:border-[var(--pc-internal-control-focus-border,var(--pc-color-button-border,var(--pc-color-transparent,var(--pc-internal-cashier-transparent-fallback))))]", "disabled:border-[var(--pc-color-button-border,var(--pc-color-transparent,var(--pc-internal-cashier-transparent-fallback)))]"), Ed = U("[--pc-resolved-control-unfilled-text:var(--pc-resolved-context-tinted-foreground,var(--pc-resolved-theme-foreground))]", "[--pc-color-control-foreground:var(--pc-internal-control-state-text,var(--pc-resolved-control-state-text,var(--pc-color-button-foreground,var(--pc-resolved-control-state-text-default))))]", "[--pc-resolved-control-state-text-default:var(--pc-internal-control-unfilled-text,var(--pc-context-control-foreground,var(--pc-resolved-control-unfilled-text)))]"), Dd = {
	solid: U("[--pc-color-control-background:var(--pc-color-button-background,var(--pc-context-control-background,var(--pc-resolved-context-background,var(--pc-resolved-theme-surface))))]", "[--pc-resolved-control-state-text-default:var(--pc-context-control-foreground,var(--pc-resolved-context-foreground,var(--pc-resolved-theme-foreground)))]", "data-[theme=danger]:[--pc-color-control-background:var(--pc-color-button-background,var(--pc-color-destructive))]", "data-[theme=danger]:[--pc-resolved-control-state-text-default:var(--pc-color-destructive-foreground)]", "[--pc-color-control-foreground:var(--pc-internal-control-state-text,var(--pc-resolved-control-state-text,var(--pc-color-button-foreground,var(--pc-resolved-control-state-text-default))))]", "[--pc-color-control-background-hover:var(--pc-color-button-background-hover,var(--pc-context-control-hover,var(--pc-resolved-context-control-hover)))]", "data-[theme=neutral]:[--pc-color-control-background-hover:var(--pc-color-button-background-hover,var(--pc-context-control-hover,var(--pc-internal-neutral-control-hover,var(--pc-color-accent,color-mix(in_oklch,var(--pc-color-control-background),var(--pc-color-control-foreground)_5%)))))]", "[--pc-color-control-background-active:var(--pc-color-button-background-active,var(--pc-context-control-pressed,var(--pc-resolved-context-control-pressed)))]", "bg-[var(--pc-color-control-background,var(--pc-resolved-theme-surface))]", "text-[var(--pc-color-control-foreground,var(--pc-resolved-theme-foreground))]", Cd, xd, Sd, Td, "disabled:[--pc-resolved-control-disabled-fill:var(--pc-color-control-background-disabled,var(--pc-context-control-disabled,var(--pc-resolved-context-control-disabled)))]", "disabled:bg-[var(--pc-resolved-control-disabled-fill)]", "disabled:text-[var(--pc-color-control-foreground-disabled,var(--pc-color-control-foreground,var(--pc-color-foreground-muted)))]"),
	ghost: U(Ed, "[&:is([data-theme=success],[data-theme=warning],[data-theme=info],[data-theme=danger])]:[--pc-color-control-background-hover:var(--pc-color-button-background-hover,var(--pc-context-control-hover,var(--pc-resolved-context-tinted-hover)))]", "[&:is([data-theme=success],[data-theme=warning],[data-theme=info],[data-theme=danger])]:[--pc-color-control-background-active:var(--pc-color-button-background-active,var(--pc-context-control-pressed,var(--pc-resolved-context-tinted-pressed)))]", "[--pc-color-control-border:var(--pc-color-button-border,var(--pc-color-transparent,var(--pc-internal-cashier-transparent-fallback)))]", "bg-transparent text-[var(--pc-color-control-foreground,var(--pc-resolved-theme-foreground))]", "[--pc-color-control-background-hover:var(--pc-color-button-background-hover,var(--pc-context-control-hover,var(--pc-color-accent,var(--pc-color-depth-2))))]", wd, Cd, xd, Sd, "disabled:bg-[var(--pc-color-control-background-disabled,transparent)]", "disabled:opacity-50 data-[disabled=true]:opacity-50"),
	outline: U(Ed, "[&:is([data-theme=success],[data-theme=warning],[data-theme=info],[data-theme=danger])]:[--pc-color-control-background-hover:var(--pc-color-button-background-hover,var(--pc-context-control-hover,var(--pc-resolved-context-tinted-hover)))]", "[&:is([data-theme=success],[data-theme=warning],[data-theme=info],[data-theme=danger])]:[--pc-color-control-background-active:var(--pc-color-button-background-active,var(--pc-context-control-pressed,var(--pc-resolved-context-tinted-pressed)))]", "[--pc-color-control-border:var(--pc-color-button-border,var(--pc-resolved-context-surface-border,var(--pc-palette-outline-button-border,var(--pc-color-border))))]", "border border-[var(--pc-color-control-border,var(--pc-color-control-background,var(--pc-color-transparent,var(--pc-internal-cashier-transparent-fallback))))]", "[--pc-color-control-background-hover:var(--pc-color-button-background-hover,var(--pc-context-control-hover,var(--pc-color-accent,var(--pc-resolved-theme-muted-background))))]", wd, "bg-[var(--pc-color-outline-surface,light-dark(var(--pc-color-background,var(--pc-resolved-theme-background,var(--pc-resolved-theme-surface))),transparent))]", "text-[var(--pc-color-control-foreground,var(--pc-resolved-theme-foreground))]", Cd, xd, Sd, "disabled:bg-[var(--pc-color-control-background-disabled,var(--pc-color-outline-surface,light-dark(var(--pc-color-background,var(--pc-resolved-theme-background,var(--pc-resolved-theme-surface))),transparent)))]", "disabled:opacity-50 data-[disabled=true]:opacity-50"),
	muted: U(Ed, "[&:is([data-theme=primary],[data-theme=secondary],[data-theme=success],[data-theme=warning],[data-theme=info],[data-theme=danger])]:[--pc-color-control-background-hover:var(--pc-color-button-background-hover,var(--pc-resolved-context-tinted-hover))]", "[&:is([data-theme=primary],[data-theme=secondary],[data-theme=success],[data-theme=warning],[data-theme=info],[data-theme=danger])]:[--pc-color-control-background-active:var(--pc-color-button-background-active,var(--pc-resolved-context-tinted-pressed))]", "[--pc-color-control-background-muted:var(--pc-color-button-background,var(--pc-context-control-background,var(--pc-resolved-context-tinted,var(--pc-color-depth-2))))]", "[--pc-color-control-background-hover:var(--pc-color-button-background-hover,var(--pc-context-control-hover,var(--pc-color-accent,var(--pc-color-depth-3))))]", wd, "[--pc-color-control-background-active:var(--pc-color-button-background-active,var(--pc-context-control-pressed,var(--pc-color-depth-4)))]", "[--pc-color-control-border:var(--pc-color-button-border,var(--pc-color-transparent,var(--pc-internal-cashier-transparent-fallback)))]", "bg-[var(--pc-color-control-background-muted,var(--pc-color-surface-weakest))]", "text-[var(--pc-color-control-foreground,var(--pc-resolved-theme-foreground))]", Cd, xd, Sd, Td, "disabled:[--pc-resolved-control-disabled-fill:var(--pc-color-control-background-disabled,var(--pc-context-control-disabled,var(--pc-resolved-context-muted-control-disabled)))]", "disabled:bg-[var(--pc-resolved-control-disabled-fill)]", "disabled:text-[var(--pc-color-control-foreground-disabled,var(--pc-color-control-foreground,var(--pc-color-foreground-muted)))]")
}, Od = {
	solid: U("data-[split-hover=true]:bg-[var(--pc-color-control-background-hover,var(--pc-resolved-theme-muted-background))]", "data-[split-hover=true]:text-[var(--pc-color-control-foreground-hover,var(--pc-color-control-foreground,var(--pc-resolved-theme-foreground)))]", "data-[split-hover=true]:[--pc-resolved-control-state-text:var(--pc-color-button-foreground-hover,var(--pc-color-button-foreground,var(--pc-internal-control-state-text-default,var(--pc-resolved-control-state-text-default,var(--pc-resolved-theme-supporting-foreground,var(--pc-resolved-theme-foreground))))))]"),
	ghost: U("data-[split-hover=true]:bg-[var(--pc-color-control-background-hover,var(--pc-resolved-theme-muted-background))]", "data-[split-hover=true]:text-[var(--pc-color-control-foreground-hover,var(--pc-color-control-foreground,var(--pc-resolved-theme-foreground)))]", "data-[split-hover=true]:[--pc-resolved-control-state-text:var(--pc-color-button-foreground-hover,var(--pc-color-button-foreground,var(--pc-internal-control-state-text-default,var(--pc-resolved-control-state-text-default,var(--pc-resolved-theme-supporting-foreground,var(--pc-resolved-theme-foreground))))))]"),
	outline: U("data-[split-hover=true]:bg-[var(--pc-color-control-background-hover,var(--pc-resolved-theme-muted-background))]", "data-[split-hover=true]:text-[var(--pc-color-control-foreground-hover,var(--pc-color-control-foreground,var(--pc-resolved-theme-foreground)))]", "data-[split-hover=true]:[--pc-resolved-control-state-text:var(--pc-color-button-foreground-hover,var(--pc-color-button-foreground,var(--pc-internal-control-state-text-default,var(--pc-resolved-control-state-text-default,var(--pc-resolved-theme-supporting-foreground,var(--pc-resolved-theme-foreground))))))]"),
	muted: U("data-[split-hover=true]:bg-[var(--pc-color-control-background-hover,var(--pc-resolved-theme-muted-background))]", "data-[split-hover=true]:text-[var(--pc-color-control-foreground-hover,var(--pc-color-control-foreground,var(--pc-resolved-theme-foreground)))]", "data-[split-hover=true]:[--pc-resolved-control-state-text:var(--pc-color-button-foreground-hover,var(--pc-color-button-foreground,var(--pc-internal-control-state-text-default,var(--pc-resolved-control-state-text-default,var(--pc-resolved-theme-supporting-foreground,var(--pc-resolved-theme-foreground))))))]")
}, kd = {
	solid: U("data-[split-press=true]:bg-[var(--pc-color-control-background-active,var(--pc-color-surface-strongest))]", "data-[split-press=true]:text-[var(--pc-color-control-foreground-active,var(--pc-color-control-foreground,var(--pc-resolved-theme-foreground)))]", "data-[split-press=true]:[--pc-resolved-control-state-text:var(--pc-color-button-foreground-active,var(--pc-color-button-foreground,var(--pc-internal-control-state-text-default,var(--pc-resolved-control-state-text-default,var(--pc-resolved-theme-supporting-foreground,var(--pc-resolved-theme-foreground))))))]"),
	ghost: U("data-[split-press=true]:bg-[var(--pc-color-control-background-active,var(--pc-color-surface-strongest))]", "data-[split-press=true]:text-[var(--pc-color-control-foreground-active,var(--pc-color-control-foreground,var(--pc-resolved-theme-foreground)))]", "data-[split-press=true]:[--pc-resolved-control-state-text:var(--pc-color-button-foreground-active,var(--pc-color-button-foreground,var(--pc-internal-control-state-text-default,var(--pc-resolved-control-state-text-default,var(--pc-resolved-theme-supporting-foreground,var(--pc-resolved-theme-foreground))))))]"),
	outline: U("data-[split-press=true]:bg-[var(--pc-color-control-background-active,var(--pc-color-surface-strongest))]", "data-[split-press=true]:text-[var(--pc-color-control-foreground-active,var(--pc-color-control-foreground,var(--pc-resolved-theme-foreground)))]", "data-[split-press=true]:[--pc-resolved-control-state-text:var(--pc-color-button-foreground-active,var(--pc-color-button-foreground,var(--pc-internal-control-state-text-default,var(--pc-resolved-control-state-text-default,var(--pc-resolved-theme-supporting-foreground,var(--pc-resolved-theme-foreground))))))]"),
	muted: U("data-[split-press=true]:bg-[var(--pc-color-control-background-active,var(--pc-color-surface-strongest))]", "data-[split-press=true]:text-[var(--pc-color-control-foreground-active,var(--pc-color-control-foreground,var(--pc-resolved-theme-foreground)))]", "data-[split-press=true]:[--pc-resolved-control-state-text:var(--pc-color-button-foreground-active,var(--pc-color-button-foreground,var(--pc-internal-control-state-text-default,var(--pc-resolved-control-state-text-default,var(--pc-resolved-theme-supporting-foreground,var(--pc-resolved-theme-foreground))))))]")
}, Ad = (e) => Dd[e], jd = (e) => Od[e], Md = (e) => kd[e], Nd = U("[--pc-resolved-control-state-text:initial]", "[--pc-resolved-control-state-text-default:var(--pc-resolved-theme-supporting-foreground,var(--pc-resolved-theme-foreground))]", "[--pc-color-control-background:var(--pc-color-button-background,var(--pc-resolved-theme-surface))]", "[--pc-color-control-foreground:var(--pc-internal-control-state-text,var(--pc-resolved-control-state-text,var(--pc-color-button-foreground,var(--pc-resolved-theme-foreground))))]", "[--pc-color-control-border:var(--pc-color-button-border,var(--pc-color-transparent,var(--pc-internal-cashier-transparent-fallback)))]", "[--pc-color-control-outline:var(--pc-color-button-outline,var(--pc-color-transparent,var(--pc-internal-cashier-transparent-fallback)))]", "[--pc-color-control-background-hover:var(--pc-color-button-background-hover,var(--pc-color-depth-2))]", "[--pc-color-control-background-active:var(--pc-color-button-background-active,var(--pc-context-control-pressed,var(--pc-palette-strong-surface,var(--pc-color-depth-3))))]", "[--pc-color-control-background-disabled:var(--pc-color-button-background-disabled,initial)]", "[--pc-color-control-foreground-disabled:var(--pc-color-button-foreground-disabled,initial)]"), Pd = U(Nd, "[--pc-color-control-background:var(--pc-color-button-background,var(--pc-color-input-background,var(--pc-palette-input-background,var(--pc-resolved-theme-surface))))]", "[--pc-color-control-foreground:var(--pc-color-button-foreground,var(--pc-color-input-foreground,var(--pc-resolved-theme-foreground)))]"), Fd = {
	"3xs": "text-[length:var(--pc-font-button-size,0.625rem)] leading-[var(--pc-font-button-line-height,0.75rem)] [--pc-resolved-button-gap:0.125rem] min-h-[var(--pc-size-button-height,1rem)] px-[var(--pc-space-button-padding-x,0.25rem)] py-[var(--pc-space-button-padding-y,0.0625rem)] [&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,0.625rem)]",
	"2xs": "text-[length:var(--pc-font-button-size,0.6875rem)] leading-[var(--pc-font-button-line-height,0.875rem)] [--pc-resolved-button-gap:0.125rem] min-h-[var(--pc-size-button-height,1.25rem)] px-[var(--pc-space-button-padding-x,0.375rem)] py-[var(--pc-space-button-padding-y,0.125rem)] [&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,0.75rem)]",
	xs: "text-[length:var(--pc-font-button-size,0.75rem)] leading-[var(--pc-font-button-line-height,1rem)] [--pc-resolved-button-gap:0.25rem] min-h-[var(--pc-size-button-height,1.5rem)] px-[var(--pc-space-button-padding-x,0.625rem)] py-[var(--pc-space-button-padding-y,0.1875rem)] [&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,0.75rem)]",
	sm: "text-[length:var(--pc-font-button-size,0.875rem)] leading-[var(--pc-font-button-line-height,1.25rem)] [--pc-resolved-button-gap:0.25rem] min-h-[var(--pc-size-button-height,2rem)] px-[var(--pc-space-button-padding-x,0.75rem)] py-[var(--pc-space-button-padding-y,0.3125rem)] [&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,1rem)]",
	md: "text-[length:var(--pc-font-button-size,0.875rem)] leading-[var(--pc-font-button-line-height,1.25rem)] [--pc-resolved-button-gap:0.375rem] min-h-[var(--pc-size-button-height,2.25rem)] px-[var(--pc-space-button-padding-x,0.75rem)] py-[var(--pc-space-button-padding-y,0.4375rem)] [&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,1rem)]",
	lg: "text-[length:var(--pc-font-button-size,0.875rem)] leading-[var(--pc-font-button-line-height,1.25rem)] [--pc-resolved-button-gap:0.375rem] min-h-[var(--pc-size-button-height,2.5rem)] px-[var(--pc-space-button-padding-x,1rem)] py-[var(--pc-space-button-padding-y,0.5625rem)] [&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,1rem)]",
	xl: "text-[length:var(--pc-font-button-size,1rem)] leading-[var(--pc-font-button-line-height,1.5rem)] [--pc-resolved-button-gap:0.5rem] min-h-[var(--pc-size-button-height,2.75rem)] px-[var(--pc-space-button-padding-x,1.25rem)] py-[var(--pc-space-button-padding-y,0.5625rem)] [&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,1.25rem)]"
}, Id = {
	"3xs": "text-[length:var(--pc-font-button-size,0.625rem)] leading-[var(--pc-font-button-line-height,0.75rem)] [--pc-resolved-button-gap:0.125rem] h-[var(--pc-size-button-height,1rem)] w-[var(--pc-size-button-width,1rem)] p-0 [&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,0.625rem)]",
	"2xs": "text-[length:var(--pc-font-button-size,0.6875rem)] leading-[var(--pc-font-button-line-height,0.875rem)] [--pc-resolved-button-gap:0.125rem] h-[var(--pc-size-button-height,1.25rem)] w-[var(--pc-size-button-width,1.25rem)] p-0 [&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,0.75rem)]",
	xs: "text-[length:var(--pc-font-button-size,0.75rem)] leading-[var(--pc-font-button-line-height,1rem)] [--pc-resolved-button-gap:0.25rem] h-[var(--pc-size-button-height,1.5rem)] w-[var(--pc-size-button-width,1.5rem)] p-0 [&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,0.75rem)]",
	sm: "text-[length:var(--pc-font-button-size,0.875rem)] leading-[var(--pc-font-button-line-height,1.25rem)] [--pc-resolved-button-gap:0.25rem] h-[var(--pc-size-button-height,2rem)] w-[var(--pc-size-button-width,2rem)] p-0 [&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,1rem)]",
	md: "text-[length:var(--pc-font-button-size,0.875rem)] leading-[var(--pc-font-button-line-height,1.25rem)] [--pc-resolved-button-gap:0.375rem] h-[var(--pc-size-button-height,2.25rem)] w-[var(--pc-size-button-width,2.25rem)] p-0 [&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,1rem)]",
	lg: "text-[length:var(--pc-font-button-size,0.875rem)] leading-[var(--pc-font-button-line-height,1.25rem)] [--pc-resolved-button-gap:0.375rem] h-[var(--pc-size-button-height,2.5rem)] w-[var(--pc-size-button-width,2.5rem)] p-0 [&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,1rem)]",
	xl: "text-[length:var(--pc-font-button-size,1rem)] leading-[var(--pc-font-button-line-height,1.5rem)] [--pc-resolved-button-gap:0.5rem] h-[var(--pc-size-button-height,2.75rem)] w-[var(--pc-size-button-width,2.75rem)] p-0 [&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,1.25rem)]"
}, Ld = {
	"3xs": "text-[length:var(--pc-font-button-size,0.625rem)] leading-[var(--pc-font-button-line-height,0.75rem)] [--pc-resolved-button-gap:0.125rem] min-h-[var(--pc-size-button-height,1rem)] px-[var(--pc-space-button-padding-x,0.5rem)] py-[var(--pc-space-button-padding-y,0.0625rem)] [&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,0.625rem)]",
	"2xs": "text-[length:var(--pc-font-button-size,0.6875rem)] leading-[var(--pc-font-button-line-height,0.875rem)] [--pc-resolved-button-gap:0.125rem] min-h-[var(--pc-size-button-height,1.25rem)] px-[var(--pc-space-button-padding-x,0.5rem)] py-[var(--pc-space-button-padding-y,0.125rem)] [&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,0.75rem)]",
	xs: "text-[length:var(--pc-font-button-size,0.75rem)] leading-[var(--pc-font-button-line-height,1rem)] [--pc-resolved-button-gap:0.25rem] min-h-[var(--pc-size-button-height,1.5rem)] px-[var(--pc-space-button-padding-x,0.5rem)] py-[var(--pc-space-button-padding-y,0.1875rem)] [&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,0.75rem)]",
	sm: "text-[length:var(--pc-font-button-size,0.875rem)] leading-[var(--pc-font-button-line-height,1.25rem)] [--pc-resolved-button-gap:0.25rem] min-h-[var(--pc-size-button-height,2rem)] px-[var(--pc-space-button-padding-x,0.5rem)] py-[var(--pc-space-button-padding-y,0.3125rem)] [&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,1rem)]",
	md: "text-[length:var(--pc-font-button-size,0.875rem)] leading-[var(--pc-font-button-line-height,1.25rem)] [--pc-resolved-button-gap:0.375rem] min-h-[var(--pc-size-button-height,2.25rem)] px-[var(--pc-space-button-padding-x,0.5rem)] py-[var(--pc-space-button-padding-y,0.4375rem)] [&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,1rem)]",
	lg: "text-[length:var(--pc-font-button-size,0.875rem)] leading-[var(--pc-font-button-line-height,1.25rem)] [--pc-resolved-button-gap:0.375rem] min-h-[var(--pc-size-button-height,2.5rem)] px-[var(--pc-space-button-padding-x,0.5rem)] py-[var(--pc-space-button-padding-y,0.5625rem)] [&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,1rem)]",
	xl: "text-[length:var(--pc-font-button-size,1rem)] leading-[var(--pc-font-button-line-height,1.5rem)] [--pc-resolved-button-gap:0.5rem] min-h-[var(--pc-size-button-height,2.75rem)] px-[var(--pc-space-button-padding-x,0.5rem)] py-[var(--pc-space-button-padding-y,0.5625rem)] [&_svg:not([class*='size-'])]:size-[var(--pc-size-button-icon,1.25rem)]"
}, Rd = {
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
}, zd = {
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
}, Bd = {
	"3xs": "min-h-[var(--pc-size-button-height,1rem)] min-w-[var(--pc-size-button-width,1rem)]",
	"2xs": "min-h-[var(--pc-size-button-height,1.25rem)] min-w-[var(--pc-size-button-width,1.25rem)]",
	xs: "min-h-[var(--pc-size-button-height,1.5rem)] min-w-[var(--pc-size-button-width,1.5rem)]",
	sm: "min-h-[var(--pc-size-button-height,2rem)] min-w-[var(--pc-size-button-width,2rem)]",
	md: "min-h-[var(--pc-size-button-height,2.25rem)] min-w-[var(--pc-size-button-width,2.25rem)]",
	lg: "min-h-[var(--pc-size-button-height,2.5rem)] min-w-[var(--pc-size-button-width,2.5rem)]",
	xl: "min-h-[var(--pc-size-button-height,2.75rem)] min-w-[var(--pc-size-button-width,2.75rem)]"
}, Vd = (e) => e ? void 0 : "border-0 outline-0 shadow-none bg-transparent hover:bg-transparent active:bg-transparent enabled:hover:bg-transparent enabled:active:bg-transparent focus-visible:outline-solid focus-visible:outline-1 focus-visible:outline-[color:var(--pc-internal-button-focus-edge)] data-[focus-visible=true]:outline-solid data-[focus-visible=true]:outline-1 data-[focus-visible=true]:outline-[color:var(--pc-internal-button-focus-edge)] disabled:bg-transparent disabled:opacity-50 data-[disabled=true]:opacity-50 data-[touch-active=true]:bg-transparent data-[active=true]:bg-transparent", Hd = Fd, Ud = U(U("relative inline-flex items-center justify-center whitespace-nowrap", "cursor-pointer transition-[background-color,color] duration-[var(--pc-motion-duration-control,100ms)] ease-[var(--pc-motion-ease-reveal)] motion-reduce:transition-none", "[--pc-internal-button-context-focus:var(--pc-context-control-focus,var(--pc-resolved-context-focus))]", "[--pc-internal-button-context-halo:color-mix(in_srgb,var(--pc-internal-button-context-focus)_var(--pc-opacity-input-focus-ring,30%),transparent)]", "[--pc-internal-button-focus-edge:var(--pc-internal-button-context-focus,var(--pc-color-input-focus-border,var(--pc-palette-input-focus-border)))]", "[--pc-internal-button-focus-halo:var(--pc-color-button-focus-ring,var(--pc-internal-button-context-halo,var(--pc-color-input-focus-ring)))]", "[--pc-internal-button-focus-size:var(--pc-size-button-focus-ring,3px)]", "focus-visible:[--pc-internal-control-focus-border:var(--pc-internal-button-focus-edge)]", "data-[focus-visible=true]:[--pc-internal-control-focus-border:var(--pc-internal-button-focus-edge)]", "focus-visible:transition-none focus-visible:outline-none focus-visible:ring-[length:var(--pc-internal-button-focus-size)] focus-visible:ring-[color:var(--pc-internal-button-focus-halo)] focus-visible:border-[color:var(--pc-internal-button-focus-edge)]", "forced-colors:focus-visible:outline-solid forced-colors:focus-visible:outline-2 forced-colors:focus-visible:outline-offset-2 forced-colors:focus-visible:outline-[CanvasText]", "data-[focus-visible=true]:transition-none data-[focus-visible=true]:outline-none data-[focus-visible=true]:ring-[length:var(--pc-internal-button-focus-size)] data-[focus-visible=true]:ring-[color:var(--pc-internal-button-focus-halo)] data-[focus-visible=true]:border-[color:var(--pc-internal-button-focus-edge)]", "forced-colors:data-[focus-visible=true]:outline-solid forced-colors:data-[focus-visible=true]:outline-2 forced-colors:data-[focus-visible=true]:outline-offset-2 forced-colors:data-[focus-visible=true]:outline-[CanvasText]", "aria-invalid:[--pc-internal-button-focus-edge:var(--pc-color-input-invalid-border,var(--pc-palette-input-invalid-border))] aria-invalid:border-[color:var(--pc-internal-button-focus-edge)]", "aria-invalid:[--pc-internal-button-focus-halo:var(--pc-color-input-invalid-focus-ring)] aria-invalid:[--pc-internal-button-focus-size:var(--pc-size-button-focus-ring,var(--pc-size-input-focus-ring,3px))]", "disabled:pointer-events-none disabled:cursor-not-allowed", "data-[disabled=true]:pointer-events-none data-[disabled=true]:cursor-not-allowed"), Nd, "bg-clip-padding", "border border-[var(--pc-color-control-border,var(--pc-color-control-background,var(--pc-color-transparent,var(--pc-internal-cashier-transparent-fallback))))]", "outline outline-1 outline-[var(--pc-color-control-outline,var(--pc-color-transparent,var(--pc-internal-cashier-transparent-fallback)))]", "rounded-[var(--pc-radius-button,var(--pc-radius-2xl))] font-medium", "[font-family:var(--pc-font-button-family,inherit)] [font-weight:var(--pc-font-button-weight,500)]", "[letter-spacing:var(--pc-font-button-letter-spacing,normal)] [font-size-adjust:var(--pc-font-size-adjust,none)]"), Wd = "w-full min-w-0 whitespace-normal [overflow-wrap:anywhere]", Gd = tn(Ud, "rounded-none focus-visible:z-10"), Kd = U(Gd, "rounded-s-[var(--pc-radius-button,var(--pc-radius-2xl))]"), qd = U(Gd, "rounded-e-[var(--pc-radius-button,var(--pc-radius-2xl))] -ms-px"), Jd = "pc-button-loading-overlay absolute inset-0 z-20 flex items-center justify-center", Yd = (e) => Ad(e), Xd = (e) => jd(e), Zd = (e) => Md(e), Qd = (e, t = !1) => t ? Id[e] : Fd[e], $d = (e, t = !1, n = "md") => t ? zd[n][e] : Rd[n][e], ef = (e) => e ? "true" : void 0, tf = ({ disabled: e = !1, loading: t = !1 }) => e || t, nf = ({ loading: e, iconOnly: t = !1, alignment: n = "centre" }) => U("relative z-[1] inline-flex items-center", n === "start" && "justify-start text-start", n === "end" && "justify-end text-end", n === "centre" && "justify-center text-center", t ? "gap-1" : "gap-[var(--pc-space-button-gap,var(--pc-internal-button-gap,var(--pc-resolved-button-gap,0.375rem)))]", e ? "opacity-0" : "opacity-100"), rf = (e) => e === !0 ? "true" : void 0, af = (e) => e === !0 || e === "true", of = (e) => {
	if (af(e)) return "true";
}, sf = (e) => r(e), cf = [
	"xs",
	"sm",
	"md",
	"lg",
	"xl",
	"2xl"
], lf = (e, t) => typeof e == "string" ? { base: e } : {
	...e,
	base: e.base ?? t
}, uf = (e, t) => lf(e, t), df = (e, t) => e.split(/\s+/).filter(Boolean).map((e) => `@${t}:${e}`).join(" "), ff = (e, t) => [e[t.base], ...cf.map((n) => t[n] && df(e[t[n]], n))].filter(Boolean).join(" "), pf = (e) => {
	if (typeof e != "string") return;
	let t = e.trim();
	return t.length > 0 ? t : void 0;
}, mf = (e) => sf(e);
function hf({ appearance: e }) {
	let t = b(null);
	return Ei(() => {
		let r = t.current, i = r?.parentElement, a = i?.ownerDocument.defaultView;
		if (!r || !i || !a || e !== "solid" && e !== "muted") return;
		let o = "--pc-internal-spinner-composited-ink", s = () => {
			let e = a.getComputedStyle(i), t = e.getPropertyValue("--pc-color-control-foreground-disabled").trim() ? null : gd(i, e.backgroundColor);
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
		className: Jd,
		"aria-hidden": "true",
		children: /* @__PURE__ */ w(Yu, {})
	});
}
var gf = d(function({ label: e, variant: n = "primary", appearance: r = "solid", size: i = "md", className: a, fullWidth: o = !1, alignment: s = "centre", chrome: c = !0, loading: l = !1, iconOnly: u = !1, showTooltip: d, tooltipLabel: f, tooltipPlacement: p = "bottom", leadingIcon: m, trailingIcon: h, edgeAlignedIcon: g = !1, toggled: _, type: v = "button", disabled: y, "aria-label": b, title: x, onClick: S, ...C }, E) {
	let D = tf({
		disabled: y === !0,
		loading: l
	}), { variant: O, appearance: k } = bd(n, r), A = mf(O), j = rf(_), M = of(C["aria-expanded"]), N = af(C["data-touch-active"]), P = C["data-active"], F = ef(af(P) || j === "true" || M === "true" && P !== !1 && P !== "false"), I = ef(N), L = pf(f) ?? pf(b) ?? pf(e) ?? pf(x), ee = !(!h || !o || u || m), R = ee && s === "start", te = !!(m && g && o && !u && !h), z = te || ee, B = te && g === "below-sm", ne = B ? "sm:inline-flex sm:w-auto sm:grid-cols-none sm:justify-center sm:gap-2" : void 0, re = B && !h ? "sm:hidden" : void 0, V = (d ?? u) && u && !D && L !== void 0, H = uf(i, "md"), ie = tn(Ud, t("button"), Yd(k), Qd(H.base, u), ...cf.map((e) => H[e] && $d(H[e], u, e)), o && !u && "w-full min-w-0 whitespace-normal [overflow-wrap:anywhere]", u && "aspect-square", s === "start" && "justify-start text-start", s === "end" && "justify-end text-end", Vd(c), a), ae = u ? b ?? e : b, oe = (e) => {
		zu(), S?.(e);
	}, se = /* @__PURE__ */ T(Si, {
		ref: E,
		...C,
		type: v,
		disabled: D,
		"aria-busy": l ? !0 : C["aria-busy"],
		"aria-pressed": _ ?? C["aria-pressed"],
		"aria-label": ae,
		title: V ? void 0 : x,
		onClick: oe,
		className: ie,
		"data-theme": A,
		"data-pc-appearance": k,
		"data-chrome": c ? void 0 : "plain",
		"data-loading": ef(l),
		"data-disabled": ef(D),
		"data-touch-active": I,
		"data-active": F,
		"data-toggled": j,
		"data-expanded": M,
		"data-icon-only": ef(u),
		children: [l && /* @__PURE__ */ w(hf, { appearance: k }), z ? /* @__PURE__ */ T("span", {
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
			className: nf({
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
	return V ? /* @__PURE__ */ w(Uu, {
		label: L,
		placement: p,
		disabled: D,
		children: se
	}) : se;
});
gf.displayName = "Button";
// ../ui-foundation/src/lib/icons/CheckIcon.tsx
function _f({ className: e, strokeWidth: t = _i }) {
	return /* @__PURE__ */ w(qr, {
		"data-pc-ui": "",
		size: 16,
		"aria-hidden": "true",
		focusable: "false",
		className: e,
		strokeWidth: t
	});
}
// ../ui-foundation/src/lib/icons/ChevronLeftIcon.tsx
function vf({ className: e, strokeWidth: t = _i }) {
	return /* @__PURE__ */ w(Hr, {
		"data-pc-ui": "",
		size: 16,
		"aria-hidden": "true",
		focusable: "false",
		className: e,
		strokeWidth: t
	});
}
// ../ui-foundation/src/lib/icons/ChevronRightIcon.tsx
function yf({ className: e, strokeWidth: t = _i }) {
	return /* @__PURE__ */ w(Ur, {
		"data-pc-ui": "",
		size: 16,
		"aria-hidden": "true",
		focusable: "false",
		className: e,
		strokeWidth: t
	});
}
// ../ui-foundation/src/lib/icons/InfoIcon.tsx
function bf({ className: e, strokeWidth: t = _i }) {
	return /* @__PURE__ */ w(oi, {
		"data-pc-ui": "",
		size: 24,
		"aria-hidden": "true",
		focusable: "false",
		className: e,
		strokeWidth: t
	});
}
export { el as $, Kr as $n, jn as $r, Za as $t, md as A, U as Ai, Zi as An, Er as Ar, _s as At, Du as B, H as Bi, wi as Bn, rr as Br, Yo as Bt, tf as C, Rn as Ci, aa as Cn, oi as Cr, Ts as Ct, Pd as D, q as Di, ea as Dn, Ar as Dr, ds as Dt, Ld as E, J as Ei, ta as En, Mr as Er, ms as Et, Wu as F, ve as Fi, Ii as Fn, $n as Fr, $o as Ft, Ul as G, _i as Gn, Jn as Gr, ko as Gt, Cu as H, k as Hi, xi as Hn, ar as Hr, jo as Ht, Uu as I, ge as Ii, ki as In, br as Ir, es as It, Ol as J, Rr as Jn, Wn as Jr, No as Jt, Il as K, zr as Kn, qn as Kr, Fo as Kt, zu as L, he as Li, Ai as Ln, vr as Lr, ns as Lt, vd as M, Se as Mi, Ki as Mn, Sr as Mr, cs as Mt, _d as N, xe as Ni, Yi as Nn, Cr as Nr, ss as Nt, bd as O, rn as Oi, $i as On, Z as Or, gs as Ot, Yu as P, _e as Pi, Fi as Pn, gr as Pr, Xo as Pt, gl as Q, gi as Qn, zn as Qr, Xa as Qt, ju as R, de as Ri, Oi as Rn, er as Rr, rs as Rt, sf as S, hn as Si, ca as Sn, pi as Sr, ks as St, Bd as T, fn as Ti, ia as Tn, Fr as Tr, bs as Tt, cu as U, yi as Un, ir as Ur, Mo as Ut, Eu as V, re as Vi, Ti as Vn, hr as Vr, Zo as Vt, lu as W, bi as Wn, Zn as Wr, Ao as Wt, _l as X, Gr as Xn, Bn as Xr, to as Xt, wl as Y, ti as Yn, Gn as Yr, Eo as Yt, Cl as Z, li as Zn, Y as Zr, Qa as Zt, nf as _, An as _i, da as _n, Vr as _r, Rs as _t, gf as a, Tn as ai, Ra as an, Qr as ar, dl as at, Xd as b, _n as bi, sa as bn, $r as br, As as bt, uf as c, Sn as ci, Oa as cn, Br as cr, pl as ct, Jd as d, yn as di, xa as dn, qr as dr, $c as dt, xn as ei, Ja as en, Yr as er, rl as et, Hd as f, kn as fi, ga as fn, mi as fr, Qc as ft, Vd as g, vn as gi, ma as gn, ui as gr, xc as gt, Yd as h, mn as hi, _a as hn, Jr as hr, C as ht, _f as i, En as ii, Fa as in, ii as ir, ul as it, dd as j, tn as ji, Ji as jn, Tr as jr, ls as jt, hd as k, nn as ki, Qi as kn, Dr as kr, hs as kt, Ud as l, Cn as li, Da as ln, fi as lr, ll as lt, qd as m, Pn as mi, ha as mn, hi as mr, Uc as mt, yf as n, Dn as ni, Ia as nn, ai as nr, tl as nt, cf as o, In as oi, ka as on, Lr as or, fl as ot, Kd as p, On as pi, va as pn, Xr as pr, Xc as pt, Pl as q, ci as qn, Kn as qr, Oo as qt, vf as r, Nn as ri, La as rn, Wr as rr, ol as rt, ff as s, Fn as si, Aa as sn, di as sr, nl as st, bf as t, bn as ti, za as tn, ri as tr, sl as tt, Wd as u, wn as ui, ba as un, ei as ur, al as ut, Qd as v, Mn as vi, fa as vn, Ur as vr, js as vt, ef as w, pn as wi, ra as wn, Ir as wr, Cs as wt, Zd as x, gn as xi, Q as xn, ni as xr, Os as xt, $d as y, Ln as yi, pa as yn, Zr as yr, Ms as yt, Mu as z, ie as zi, Ei as zn, X as zr, is as zt };
