/* CASHIER_CORE_CRYPTO_SELECT=0 */
import { r as e, t } from "./rolldown-runtime-Cbv8sVBq.js";
import { at as n, it as r, rt as i, t as a } from "./Select-Cel82Azj.js";
import { L as o, R as s } from "./previewScope-DbvfD39K.js";
import { t as c } from "./Input-BzloC0kS.js";
import { Children as l, Component as u, Fragment as d, createContext as f, createElement as p, forwardRef as m, useCallback as h, useContext as g, useEffect as _, useImperativeHandle as v, useLayoutEffect as y, useMemo as b, useRef as x, useState as ee } from "react";
import { jsx as S, jsxs as te } from "react/jsx-runtime";
// ../cashier-ui/src/PaymentFieldView.tsx
function C(e) {
	switch (e.kind) {
		case "input": return /* @__PURE__ */ S(c, {
			...e.control,
			validationMode: "external"
		});
		case "select": return /* @__PURE__ */ S(a, {
			...e.control,
			validationMode: "external",
			children: e.options.map((e, t) => /* @__PURE__ */ S("option", {
				"data-pc-ui": "",
				value: e.value,
				disabled: e.disabled,
				children: e.label
			}, `${e.value}-${String(t)}`))
		});
		case "toggle": return /* @__PURE__ */ S(o, {
			...e.control,
			validationMode: "external"
		});
		case "display": return /* @__PURE__ */ S("div", {
			"data-pc-ui": "",
			"data-payment-field-display": e.fieldId,
			children: /* @__PURE__ */ S(c, {
				label: e.label,
				value: e.value,
				readOnly: !0,
				copyValue: e.value,
				copyLabel: e.copyLabel,
				copiedLabel: e.copiedLabel,
				copyErrorLabel: e.copyErrorLabel,
				copyButtonProps: { "data-payment-field-display-copy": e.fieldId },
				"data-payment-field-display-value": e.fieldId,
				inputClassName: "font-mono"
			})
		});
		case "qrcode": return e.value ? /* @__PURE__ */ S("div", {
			"data-pc-ui": "",
			"data-payment-field-qrcode": e.fieldId,
			children: /* @__PURE__ */ S(s, {
				copyLabel: e.copyLabel,
				copiedLabel: e.copiedLabel,
				copyErrorLabel: e.copyErrorLabel,
				label: e.label,
				value: e.value,
				hideLabel: !0,
				reserveMessageSpace: !1
			})
		}) : null;
	}
}
function w({ fieldId: e, attributes: t, before: n, children: r, after: i, afterRow: a, afterRowAttributes: o }) {
	return /* @__PURE__ */ te(d, { children: [/* @__PURE__ */ te("div", {
		"data-pc-ui": "",
		...t,
		"data-payment-field-row": e,
		children: [
			n,
			r,
			i
		]
	}), a && /* @__PURE__ */ S("div", {
		"data-pc-ui": "",
		...o,
		children: a
	})] });
}
// ../../node_modules/formik/node_modules/deepmerge/dist/es.js
var T = function(e) {
	return ne(e) && !re(e);
};
function ne(e) {
	return !!e && typeof e == "object";
}
function re(e) {
	var t = Object.prototype.toString.call(e);
	return t === "[object RegExp]" || t === "[object Date]" || ae(e);
}
var ie = typeof Symbol == "function" && Symbol.for ? Symbol.for("react.element") : 60103;
function ae(e) {
	return e.$$typeof === ie;
}
function oe(e) {
	return Array.isArray(e) ? [] : {};
}
function E(e, t) {
	return t.clone !== !1 && t.isMergeableObject(e) ? O(oe(e), e, t) : e;
}
function D(e, t, n) {
	return e.concat(t).map(function(e) {
		return E(e, n);
	});
}
function se(e, t, n) {
	var r = {};
	return n.isMergeableObject(e) && Object.keys(e).forEach(function(t) {
		r[t] = E(e[t], n);
	}), Object.keys(t).forEach(function(i) {
		r[i] = !n.isMergeableObject(t[i]) || !e[i] ? E(t[i], n) : O(e[i], t[i], n);
	}), r;
}
function O(e, t, n) {
	n ||= {}, n.arrayMerge = n.arrayMerge || D, n.isMergeableObject = n.isMergeableObject || T;
	var r = Array.isArray(t);
	return r === Array.isArray(e) ? r ? n.arrayMerge(e, t, n) : se(e, t, n) : E(t, n);
}
O.all = function(e, t) {
	if (!Array.isArray(e)) throw Error("first argument should be an array");
	return e.reduce(function(e, n) {
		return O(e, n, t);
	}, {});
};
var ce = O, le = typeof global == "object" && global && global.Object === Object && global, ue = typeof self == "object" && self && self.Object === Object && self, k = le || ue || Function("return this")(), A = k.Symbol, j = Object.prototype, M = j.hasOwnProperty, de = j.toString, N = A ? A.toStringTag : void 0;
function P(e) {
	var t = M.call(e, N), n = e[N];
	try {
		e[N] = void 0;
		var r = !0;
	} catch {}
	var i = de.call(e);
	return r && (t ? e[N] = n : delete e[N]), i;
}
// ../../node_modules/lodash-es/_objectToString.js
var fe = Object.prototype.toString;
function pe(e) {
	return fe.call(e);
}
// ../../node_modules/lodash-es/_baseGetTag.js
var me = "[object Null]", he = "[object Undefined]", ge = A ? A.toStringTag : void 0;
function F(e) {
	return e == null ? e === void 0 ? he : me : ge && ge in Object(e) ? P(e) : pe(e);
}
// ../../node_modules/lodash-es/_overArg.js
function _e(e, t) {
	return function(n) {
		return e(t(n));
	};
}
// ../../node_modules/lodash-es/_getPrototype.js
var ve = _e(Object.getPrototypeOf, Object);
// ../../node_modules/lodash-es/isObjectLike.js
function I(e) {
	return typeof e == "object" && !!e;
}
// ../../node_modules/lodash-es/isPlainObject.js
var ye = "[object Object]", be = Function.prototype, xe = Object.prototype, Se = be.toString, Ce = xe.hasOwnProperty, we = Se.call(Object);
function Te(e) {
	if (!I(e) || F(e) != ye) return !1;
	var t = ve(e);
	if (t === null) return !0;
	var n = Ce.call(t, "constructor") && t.constructor;
	return typeof n == "function" && n instanceof n && Se.call(n) == we;
}
// ../../node_modules/lodash-es/_listCacheClear.js
function Ee() {
	this.__data__ = [], this.size = 0;
}
// ../../node_modules/lodash-es/eq.js
function De(e, t) {
	return e === t || e !== e && t !== t;
}
// ../../node_modules/lodash-es/_assocIndexOf.js
function Oe(e, t) {
	for (var n = e.length; n--;) if (De(e[n][0], t)) return n;
	return -1;
}
// ../../node_modules/lodash-es/_listCacheDelete.js
var ke = Array.prototype.splice;
function Ae(e) {
	var t = this.__data__, n = Oe(t, e);
	return n < 0 ? !1 : (n == t.length - 1 ? t.pop() : ke.call(t, n, 1), --this.size, !0);
}
// ../../node_modules/lodash-es/_listCacheGet.js
function je(e) {
	var t = this.__data__, n = Oe(t, e);
	return n < 0 ? void 0 : t[n][1];
}
// ../../node_modules/lodash-es/_listCacheHas.js
function Me(e) {
	return Oe(this.__data__, e) > -1;
}
// ../../node_modules/lodash-es/_listCacheSet.js
function Ne(e, t) {
	var n = this.__data__, r = Oe(n, e);
	return r < 0 ? (++this.size, n.push([e, t])) : n[r][1] = t, this;
}
// ../../node_modules/lodash-es/_ListCache.js
function L(e) {
	var t = -1, n = e == null ? 0 : e.length;
	for (this.clear(); ++t < n;) {
		var r = e[t];
		this.set(r[0], r[1]);
	}
}
L.prototype.clear = Ee, L.prototype.delete = Ae, L.prototype.get = je, L.prototype.has = Me, L.prototype.set = Ne;
// ../../node_modules/lodash-es/_stackClear.js
function Pe() {
	this.__data__ = new L(), this.size = 0;
}
// ../../node_modules/lodash-es/_stackDelete.js
function Fe(e) {
	var t = this.__data__, n = t.delete(e);
	return this.size = t.size, n;
}
// ../../node_modules/lodash-es/_stackGet.js
function Ie(e) {
	return this.__data__.get(e);
}
// ../../node_modules/lodash-es/_stackHas.js
function Le(e) {
	return this.__data__.has(e);
}
// ../../node_modules/lodash-es/isObject.js
function Re(e) {
	var t = typeof e;
	return e != null && (t == "object" || t == "function");
}
// ../../node_modules/lodash-es/isFunction.js
var ze = "[object AsyncFunction]", Be = "[object Function]", Ve = "[object GeneratorFunction]", He = "[object Proxy]";
function Ue(e) {
	if (!Re(e)) return !1;
	var t = F(e);
	return t == Be || t == Ve || t == ze || t == He;
}
// ../../node_modules/lodash-es/_coreJsData.js
var We = k["__core-js_shared__"], Ge = function() {
	var e = /[^.]+$/.exec(We && We.keys && We.keys.IE_PROTO || "");
	return e ? "Symbol(src)_1." + e : "";
}();
function Ke(e) {
	return !!Ge && Ge in e;
}
// ../../node_modules/lodash-es/_toSource.js
var qe = Function.prototype.toString;
function R(e) {
	if (e != null) {
		try {
			return qe.call(e);
		} catch {}
		try {
			return e + "";
		} catch {}
	}
	return "";
}
// ../../node_modules/lodash-es/_baseIsNative.js
var Je = /[\\^$.*+?()[\]{}|]/g, Ye = /^\[object .+?Constructor\]$/, Xe = Function.prototype, Ze = Object.prototype, Qe = Xe.toString, $e = Ze.hasOwnProperty, et = RegExp("^" + Qe.call($e).replace(Je, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$");
function tt(e) {
	return !Re(e) || Ke(e) ? !1 : (Ue(e) ? et : Ye).test(R(e));
}
// ../../node_modules/lodash-es/_getValue.js
function nt(e, t) {
	return e?.[t];
}
// ../../node_modules/lodash-es/_getNative.js
function z(e, t) {
	var n = nt(e, t);
	return tt(n) ? n : void 0;
}
// ../../node_modules/lodash-es/_Map.js
var rt = z(k, "Map"), it = z(Object, "create");
// ../../node_modules/lodash-es/_hashClear.js
function at() {
	this.__data__ = it ? it(null) : {}, this.size = 0;
}
// ../../node_modules/lodash-es/_hashDelete.js
function ot(e) {
	var t = this.has(e) && delete this.__data__[e];
	return this.size -= +!!t, t;
}
// ../../node_modules/lodash-es/_hashGet.js
var st = "__lodash_hash_undefined__", ct = Object.prototype.hasOwnProperty;
function lt(e) {
	var t = this.__data__;
	if (it) {
		var n = t[e];
		return n === st ? void 0 : n;
	}
	return ct.call(t, e) ? t[e] : void 0;
}
// ../../node_modules/lodash-es/_hashHas.js
var ut = Object.prototype.hasOwnProperty;
function dt(e) {
	var t = this.__data__;
	return it ? t[e] !== void 0 : ut.call(t, e);
}
// ../../node_modules/lodash-es/_hashSet.js
var ft = "__lodash_hash_undefined__";
function pt(e, t) {
	var n = this.__data__;
	return this.size += +!this.has(e), n[e] = it && t === void 0 ? ft : t, this;
}
// ../../node_modules/lodash-es/_Hash.js
function B(e) {
	var t = -1, n = e == null ? 0 : e.length;
	for (this.clear(); ++t < n;) {
		var r = e[t];
		this.set(r[0], r[1]);
	}
}
B.prototype.clear = at, B.prototype.delete = ot, B.prototype.get = lt, B.prototype.has = dt, B.prototype.set = pt;
// ../../node_modules/lodash-es/_mapCacheClear.js
function mt() {
	this.size = 0, this.__data__ = {
		hash: new B(),
		map: new (rt || L)(),
		string: new B()
	};
}
// ../../node_modules/lodash-es/_isKeyable.js
function ht(e) {
	var t = typeof e;
	return t == "string" || t == "number" || t == "symbol" || t == "boolean" ? e !== "__proto__" : e === null;
}
// ../../node_modules/lodash-es/_getMapData.js
function gt(e, t) {
	var n = e.__data__;
	return ht(t) ? n[typeof t == "string" ? "string" : "hash"] : n.map;
}
// ../../node_modules/lodash-es/_mapCacheDelete.js
function _t(e) {
	var t = gt(this, e).delete(e);
	return this.size -= +!!t, t;
}
// ../../node_modules/lodash-es/_mapCacheGet.js
function vt(e) {
	return gt(this, e).get(e);
}
// ../../node_modules/lodash-es/_mapCacheHas.js
function yt(e) {
	return gt(this, e).has(e);
}
// ../../node_modules/lodash-es/_mapCacheSet.js
function bt(e, t) {
	var n = gt(this, e), r = n.size;
	return n.set(e, t), this.size += n.size == r ? 0 : 1, this;
}
// ../../node_modules/lodash-es/_MapCache.js
function V(e) {
	var t = -1, n = e == null ? 0 : e.length;
	for (this.clear(); ++t < n;) {
		var r = e[t];
		this.set(r[0], r[1]);
	}
}
V.prototype.clear = mt, V.prototype.delete = _t, V.prototype.get = vt, V.prototype.has = yt, V.prototype.set = bt;
// ../../node_modules/lodash-es/_stackSet.js
var xt = 200;
function St(e, t) {
	var n = this.__data__;
	if (n instanceof L) {
		var r = n.__data__;
		if (!rt || r.length < xt - 1) return r.push([e, t]), this.size = ++n.size, this;
		n = this.__data__ = new V(r);
	}
	return n.set(e, t), this.size = n.size, this;
}
// ../../node_modules/lodash-es/_Stack.js
function Ct(e) {
	var t = this.__data__ = new L(e);
	this.size = t.size;
}
Ct.prototype.clear = Pe, Ct.prototype.delete = Fe, Ct.prototype.get = Ie, Ct.prototype.has = Le, Ct.prototype.set = St;
// ../../node_modules/lodash-es/_arrayEach.js
function wt(e, t) {
	for (var n = -1, r = e == null ? 0 : e.length; ++n < r && t(e[n], n, e) !== !1;);
	return e;
}
// ../../node_modules/lodash-es/_defineProperty.js
var Tt = function() {
	try {
		var e = z(Object, "defineProperty");
		return e({}, "", {}), e;
	} catch {}
}();
// ../../node_modules/lodash-es/_baseAssignValue.js
function Et(e, t, n) {
	t == "__proto__" && Tt ? Tt(e, t, {
		configurable: !0,
		enumerable: !0,
		value: n,
		writable: !0
	}) : e[t] = n;
}
// ../../node_modules/lodash-es/_assignValue.js
var Dt = Object.prototype.hasOwnProperty;
function Ot(e, t, n) {
	var r = e[t];
	(!(Dt.call(e, t) && De(r, n)) || n === void 0 && !(t in e)) && Et(e, t, n);
}
// ../../node_modules/lodash-es/_copyObject.js
function kt(e, t, n, r) {
	var i = !n;
	n ||= {};
	for (var a = -1, o = t.length; ++a < o;) {
		var s = t[a], c = r ? r(n[s], e[s], s, n, e) : void 0;
		c === void 0 && (c = e[s]), i ? Et(n, s, c) : Ot(n, s, c);
	}
	return n;
}
// ../../node_modules/lodash-es/_baseTimes.js
function At(e, t) {
	for (var n = -1, r = Array(e); ++n < e;) r[n] = t(n);
	return r;
}
// ../../node_modules/lodash-es/_baseIsArguments.js
var jt = "[object Arguments]";
function Mt(e) {
	return I(e) && F(e) == jt;
}
// ../../node_modules/lodash-es/isArguments.js
var Nt = Object.prototype, Pt = Nt.hasOwnProperty, Ft = Nt.propertyIsEnumerable, It = Mt(function() {
	return arguments;
}()) ? Mt : function(e) {
	return I(e) && Pt.call(e, "callee") && !Ft.call(e, "callee");
}, Lt = Array.isArray;
// ../../node_modules/lodash-es/stubFalse.js
function Rt() {
	return !1;
}
// ../../node_modules/lodash-es/isBuffer.js
var zt = typeof exports == "object" && exports && !exports.nodeType && exports, Bt = zt && typeof module == "object" && module && !module.nodeType && module, Vt = Bt && Bt.exports === zt ? k.Buffer : void 0, Ht = (Vt ? Vt.isBuffer : void 0) || Rt, Ut = 9007199254740991, Wt = /^(?:0|[1-9]\d*)$/;
function Gt(e, t) {
	var n = typeof e;
	return t ??= Ut, !!t && (n == "number" || n != "symbol" && Wt.test(e)) && e > -1 && e % 1 == 0 && e < t;
}
// ../../node_modules/lodash-es/isLength.js
var Kt = 9007199254740991;
function qt(e) {
	return typeof e == "number" && e > -1 && e % 1 == 0 && e <= Kt;
}
// ../../node_modules/lodash-es/_baseIsTypedArray.js
var Jt = "[object Arguments]", Yt = "[object Array]", Xt = "[object Boolean]", Zt = "[object Date]", Qt = "[object Error]", $t = "[object Function]", en = "[object Map]", tn = "[object Number]", nn = "[object Object]", rn = "[object RegExp]", an = "[object Set]", on = "[object String]", sn = "[object WeakMap]", cn = "[object ArrayBuffer]", ln = "[object DataView]", un = "[object Float32Array]", dn = "[object Float64Array]", fn = "[object Int8Array]", pn = "[object Int16Array]", mn = "[object Int32Array]", hn = "[object Uint8Array]", gn = "[object Uint8ClampedArray]", _n = "[object Uint16Array]", vn = "[object Uint32Array]", H = {};
H[un] = H[dn] = H[fn] = H[pn] = H[mn] = H[hn] = H[gn] = H[_n] = H[vn] = !0, H[Jt] = H[Yt] = H[cn] = H[Xt] = H[ln] = H[Zt] = H[Qt] = H[$t] = H[en] = H[tn] = H[nn] = H[rn] = H[an] = H[on] = H[sn] = !1;
function yn(e) {
	return I(e) && qt(e.length) && !!H[F(e)];
}
// ../../node_modules/lodash-es/isTypedArray.js
var bn = yn, xn = Object.prototype.hasOwnProperty;
function Sn(e, t) {
	var n = Lt(e), r = !n && It(e), i = !n && !r && Ht(e), a = !n && !r && !i && bn(e), o = n || r || i || a, s = o ? At(e.length, String) : [], c = s.length;
	for (var l in e) (t || xn.call(e, l)) && !(o && (l == "length" || i && (l == "offset" || l == "parent") || a && (l == "buffer" || l == "byteLength" || l == "byteOffset") || Gt(l, c))) && s.push(l);
	return s;
}
// ../../node_modules/lodash-es/_isPrototype.js
var Cn = Object.prototype;
function wn(e) {
	var t = e && e.constructor;
	return e === (typeof t == "function" && t.prototype || Cn);
}
// ../../node_modules/lodash-es/_nativeKeys.js
var Tn = _e(Object.keys, Object), En = Object.prototype.hasOwnProperty;
function Dn(e) {
	if (!wn(e)) return Tn(e);
	var t = [];
	for (var n in Object(e)) En.call(e, n) && n != "constructor" && t.push(n);
	return t;
}
// ../../node_modules/lodash-es/isArrayLike.js
function On(e) {
	return e != null && qt(e.length) && !Ue(e);
}
// ../../node_modules/lodash-es/keys.js
function kn(e) {
	return On(e) ? Sn(e) : Dn(e);
}
// ../../node_modules/lodash-es/_baseAssign.js
function An(e, t) {
	return e && kt(t, kn(t), e);
}
// ../../node_modules/lodash-es/_nativeKeysIn.js
function jn(e) {
	var t = [];
	if (e != null) for (var n in Object(e)) t.push(n);
	return t;
}
// ../../node_modules/lodash-es/_baseKeysIn.js
var Mn = Object.prototype.hasOwnProperty;
function Nn(e) {
	if (!Re(e)) return jn(e);
	var t = wn(e), n = [];
	for (var r in e) (r != "constructor" || !t && Mn.call(e, r)) && n.push(r);
	return n;
}
// ../../node_modules/lodash-es/keysIn.js
function Pn(e) {
	return On(e) ? Sn(e, !0) : Nn(e);
}
// ../../node_modules/lodash-es/_baseAssignIn.js
function Fn(e, t) {
	return e && kt(t, Pn(t), e);
}
// ../../node_modules/lodash-es/_cloneBuffer.js
var In = typeof exports == "object" && exports && !exports.nodeType && exports, Ln = In && typeof module == "object" && module && !module.nodeType && module, Rn = Ln && Ln.exports === In ? k.Buffer : void 0, zn = Rn ? Rn.allocUnsafe : void 0;
function Bn(e, t) {
	if (t) return e.slice();
	var n = e.length, r = zn ? zn(n) : new e.constructor(n);
	return e.copy(r), r;
}
// ../../node_modules/lodash-es/_copyArray.js
function Vn(e, t) {
	var n = -1, r = e.length;
	for (t ||= Array(r); ++n < r;) t[n] = e[n];
	return t;
}
// ../../node_modules/lodash-es/_arrayFilter.js
function Hn(e, t) {
	for (var n = -1, r = e == null ? 0 : e.length, i = 0, a = []; ++n < r;) {
		var o = e[n];
		t(o, n, e) && (a[i++] = o);
	}
	return a;
}
// ../../node_modules/lodash-es/stubArray.js
function Un() {
	return [];
}
// ../../node_modules/lodash-es/_getSymbols.js
var Wn = Object.prototype.propertyIsEnumerable, Gn = Object.getOwnPropertySymbols, Kn = Gn ? function(e) {
	return e == null ? [] : (e = Object(e), Hn(Gn(e), function(t) {
		return Wn.call(e, t);
	}));
} : Un;
// ../../node_modules/lodash-es/_copySymbols.js
function qn(e, t) {
	return kt(e, Kn(e), t);
}
// ../../node_modules/lodash-es/_arrayPush.js
function Jn(e, t) {
	for (var n = -1, r = t.length, i = e.length; ++n < r;) e[i + n] = t[n];
	return e;
}
// ../../node_modules/lodash-es/_getSymbolsIn.js
var Yn = Object.getOwnPropertySymbols ? function(e) {
	for (var t = []; e;) Jn(t, Kn(e)), e = ve(e);
	return t;
} : Un;
// ../../node_modules/lodash-es/_copySymbolsIn.js
function Xn(e, t) {
	return kt(e, Yn(e), t);
}
// ../../node_modules/lodash-es/_baseGetAllKeys.js
function Zn(e, t, n) {
	var r = t(e);
	return Lt(e) ? r : Jn(r, n(e));
}
// ../../node_modules/lodash-es/_getAllKeys.js
function Qn(e) {
	return Zn(e, kn, Kn);
}
// ../../node_modules/lodash-es/_getAllKeysIn.js
function $n(e) {
	return Zn(e, Pn, Yn);
}
// ../../node_modules/lodash-es/_DataView.js
var er = z(k, "DataView"), tr = z(k, "Promise"), nr = z(k, "Set"), rr = z(k, "WeakMap"), ir = "[object Map]", ar = "[object Object]", or = "[object Promise]", sr = "[object Set]", cr = "[object WeakMap]", lr = "[object DataView]", ur = R(er), dr = R(rt), fr = R(tr), pr = R(nr), mr = R(rr), U = F;
(er && U(new er(/* @__PURE__ */ new ArrayBuffer(1))) != lr || rt && U(new rt()) != ir || tr && U(tr.resolve()) != or || nr && U(new nr()) != sr || rr && U(new rr()) != cr) && (U = function(e) {
	var t = F(e), n = t == ar ? e.constructor : void 0, r = n ? R(n) : "";
	if (r) switch (r) {
		case ur: return lr;
		case dr: return ir;
		case fr: return or;
		case pr: return sr;
		case mr: return cr;
	}
	return t;
});
var hr = U, gr = Object.prototype.hasOwnProperty;
function _r(e) {
	var t = e.length, n = new e.constructor(t);
	return t && typeof e[0] == "string" && gr.call(e, "index") && (n.index = e.index, n.input = e.input), n;
}
// ../../node_modules/lodash-es/_Uint8Array.js
var vr = k.Uint8Array;
// ../../node_modules/lodash-es/_cloneArrayBuffer.js
function yr(e) {
	var t = new e.constructor(e.byteLength);
	return new vr(t).set(new vr(e)), t;
}
// ../../node_modules/lodash-es/_cloneDataView.js
function br(e, t) {
	var n = t ? yr(e.buffer) : e.buffer;
	return new e.constructor(n, e.byteOffset, e.byteLength);
}
// ../../node_modules/lodash-es/_cloneRegExp.js
var xr = /\w*$/;
function Sr(e) {
	var t = new e.constructor(e.source, xr.exec(e));
	return t.lastIndex = e.lastIndex, t;
}
// ../../node_modules/lodash-es/_cloneSymbol.js
var Cr = A ? A.prototype : void 0, wr = Cr ? Cr.valueOf : void 0;
function Tr(e) {
	return wr ? Object(wr.call(e)) : {};
}
// ../../node_modules/lodash-es/_cloneTypedArray.js
function Er(e, t) {
	var n = t ? yr(e.buffer) : e.buffer;
	return new e.constructor(n, e.byteOffset, e.length);
}
// ../../node_modules/lodash-es/_initCloneByTag.js
var Dr = "[object Boolean]", Or = "[object Date]", kr = "[object Map]", Ar = "[object Number]", jr = "[object RegExp]", Mr = "[object Set]", Nr = "[object String]", Pr = "[object Symbol]", Fr = "[object ArrayBuffer]", Ir = "[object DataView]", Lr = "[object Float32Array]", Rr = "[object Float64Array]", zr = "[object Int8Array]", Br = "[object Int16Array]", Vr = "[object Int32Array]", Hr = "[object Uint8Array]", Ur = "[object Uint8ClampedArray]", Wr = "[object Uint16Array]", Gr = "[object Uint32Array]";
function Kr(e, t, n) {
	var r = e.constructor;
	switch (t) {
		case Fr: return yr(e);
		case Dr:
		case Or: return new r(+e);
		case Ir: return br(e, n);
		case Lr:
		case Rr:
		case zr:
		case Br:
		case Vr:
		case Hr:
		case Ur:
		case Wr:
		case Gr: return Er(e, n);
		case kr: return new r();
		case Ar:
		case Nr: return new r(e);
		case jr: return Sr(e);
		case Mr: return new r();
		case Pr: return Tr(e);
	}
}
// ../../node_modules/lodash-es/_baseCreate.js
var qr = Object.create, Jr = function() {
	function e() {}
	return function(t) {
		if (!Re(t)) return {};
		if (qr) return qr(t);
		e.prototype = t;
		var n = new e();
		return e.prototype = void 0, n;
	};
}();
// ../../node_modules/lodash-es/_initCloneObject.js
function Yr(e) {
	return typeof e.constructor == "function" && !wn(e) ? Jr(ve(e)) : {};
}
// ../../node_modules/lodash-es/_baseIsMap.js
var Xr = "[object Map]";
function Zr(e) {
	return I(e) && hr(e) == Xr;
}
// ../../node_modules/lodash-es/isMap.js
var Qr = Zr, $r = "[object Set]";
function ei(e) {
	return I(e) && hr(e) == $r;
}
// ../../node_modules/lodash-es/isSet.js
var ti = ei, ni = 1, ri = 2, ii = 4, ai = "[object Arguments]", oi = "[object Array]", si = "[object Boolean]", ci = "[object Date]", li = "[object Error]", ui = "[object Function]", di = "[object GeneratorFunction]", fi = "[object Map]", pi = "[object Number]", mi = "[object Object]", hi = "[object RegExp]", gi = "[object Set]", _i = "[object String]", vi = "[object Symbol]", yi = "[object WeakMap]", bi = "[object ArrayBuffer]", xi = "[object DataView]", Si = "[object Float32Array]", Ci = "[object Float64Array]", wi = "[object Int8Array]", Ti = "[object Int16Array]", Ei = "[object Int32Array]", Di = "[object Uint8Array]", Oi = "[object Uint8ClampedArray]", ki = "[object Uint16Array]", Ai = "[object Uint32Array]", W = {};
W[ai] = W[oi] = W[bi] = W[xi] = W[si] = W[ci] = W[Si] = W[Ci] = W[wi] = W[Ti] = W[Ei] = W[fi] = W[pi] = W[mi] = W[hi] = W[gi] = W[_i] = W[vi] = W[Di] = W[Oi] = W[ki] = W[Ai] = !0, W[li] = W[ui] = W[yi] = !1;
function ji(e, t, n, r, i, a) {
	var o, s = t & ni, c = t & ri, l = t & ii;
	if (n && (o = i ? n(e, r, i, a) : n(e)), o !== void 0) return o;
	if (!Re(e)) return e;
	var u = Lt(e);
	if (u) {
		if (o = _r(e), !s) return Vn(e, o);
	} else {
		var d = hr(e), f = d == ui || d == di;
		if (Ht(e)) return Bn(e, s);
		if (d == mi || d == ai || f && !i) {
			if (o = c || f ? {} : Yr(e), !s) return c ? Xn(e, Fn(o, e)) : qn(e, An(o, e));
		} else {
			if (!W[d]) return i ? e : {};
			o = Kr(e, d, s);
		}
	}
	a ||= new Ct();
	var p = a.get(e);
	if (p) return p;
	a.set(e, o), ti(e) ? e.forEach(function(r) {
		o.add(ji(r, t, n, r, e, a));
	}) : Qr(e) && e.forEach(function(r, i) {
		o.set(i, ji(r, t, n, i, e, a));
	});
	var m = u ? void 0 : (l ? c ? $n : Qn : c ? Pn : kn)(e);
	return wt(m || e, function(r, i) {
		m && (i = r, r = e[i]), Ot(o, i, ji(r, t, n, i, e, a));
	}), o;
}
// ../../node_modules/lodash-es/cloneDeep.js
var Mi = 1, Ni = 4;
function Pi(e) {
	return ji(e, Mi | Ni);
}
// ../../node_modules/tiny-warning/dist/tiny-warning.esm.js
var G = /* @__PURE__ */ e((/* @__PURE__ */ t(((e, t) => {
	var n = Array.isArray, r = Object.keys, i = Object.prototype.hasOwnProperty, a = typeof Element < "u";
	function o(e, t) {
		if (e === t) return !0;
		if (e && t && typeof e == "object" && typeof t == "object") {
			var s = n(e), c = n(t), l, u, d;
			if (s && c) {
				if (u = e.length, u != t.length) return !1;
				for (l = u; l-- !== 0;) if (!o(e[l], t[l])) return !1;
				return !0;
			}
			if (s != c) return !1;
			var f = e instanceof Date, p = t instanceof Date;
			if (f != p) return !1;
			if (f && p) return e.getTime() == t.getTime();
			var m = e instanceof RegExp, h = t instanceof RegExp;
			if (m != h) return !1;
			if (m && h) return e.toString() == t.toString();
			var g = r(e);
			if (u = g.length, u !== r(t).length) return !1;
			for (l = u; l-- !== 0;) if (!i.call(t, g[l])) return !1;
			if (a && e instanceof Element && t instanceof Element) return e === t;
			for (l = u; l-- !== 0;) if (d = g[l], !(d === "_owner" && e.$$typeof) && !o(e[d], t[d])) return !1;
			return !0;
		}
		return e !== e && t !== t;
	}
	t.exports = function(e, t) {
		try {
			return o(e, t);
		} catch (e) {
			if (e.message && e.message.match(/stack|recursion/i) || e.number === -2146828260) return console.warn("Warning: react-fast-compare does not handle circular references.", e.name, e.message), !1;
			throw e;
		}
	};
})))()), Fi = process.env.NODE_ENV === "production";
function K(e, t) {
	if (!Fi) {
		if (e) return;
		var n = "Warning: " + t;
		typeof console < "u" && console.warn(n);
		try {
			throw Error(n);
		} catch {}
	}
}
// ../../node_modules/lodash-es/clone.js
var Ii = 4;
function Li(e) {
	return ji(e, Ii);
}
// ../../node_modules/lodash-es/_arrayMap.js
function Ri(e, t) {
	for (var n = -1, r = e == null ? 0 : e.length, i = Array(r); ++n < r;) i[n] = t(e[n], n, e);
	return i;
}
// ../../node_modules/lodash-es/isSymbol.js
var zi = "[object Symbol]";
function Bi(e) {
	return typeof e == "symbol" || I(e) && F(e) == zi;
}
// ../../node_modules/lodash-es/memoize.js
var Vi = "Expected a function";
function Hi(e, t) {
	if (typeof e != "function" || t != null && typeof t != "function") throw TypeError(Vi);
	var n = function() {
		var r = arguments, i = t ? t.apply(this, r) : r[0], a = n.cache;
		if (a.has(i)) return a.get(i);
		var o = e.apply(this, r);
		return n.cache = a.set(i, o) || a, o;
	};
	return n.cache = new (Hi.Cache || V)(), n;
}
Hi.Cache = V;
// ../../node_modules/lodash-es/_memoizeCapped.js
var Ui = 500;
function Wi(e) {
	var t = Hi(e, function(e) {
		return n.size === Ui && n.clear(), e;
	}), n = t.cache;
	return t;
}
// ../../node_modules/lodash-es/_stringToPath.js
var Gi = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g, Ki = /\\(\\)?/g, qi = Wi(function(e) {
	var t = [];
	return e.charCodeAt(0) === 46 && t.push(""), e.replace(Gi, function(e, n, r, i) {
		t.push(r ? i.replace(Ki, "$1") : n || e);
	}), t;
}), Ji = 1 / 0;
function Yi(e) {
	if (typeof e == "string" || Bi(e)) return e;
	var t = e + "";
	return t == "0" && 1 / e == -Ji ? "-0" : t;
}
// ../../node_modules/lodash-es/_baseToString.js
var Xi = 1 / 0, Zi = A ? A.prototype : void 0, Qi = Zi ? Zi.toString : void 0;
function $i(e) {
	if (typeof e == "string") return e;
	if (Lt(e)) return Ri(e, $i) + "";
	if (Bi(e)) return Qi ? Qi.call(e) : "";
	var t = e + "";
	return t == "0" && 1 / e == -Xi ? "-0" : t;
}
// ../../node_modules/lodash-es/toString.js
function ea(e) {
	return e == null ? "" : $i(e);
}
// ../../node_modules/lodash-es/toPath.js
function ta(e) {
	return Lt(e) ? Ri(e, Yi) : Bi(e) ? [e] : Vn(qi(ea(e)));
}
// ../../node_modules/hoist-non-react-statics/node_modules/react-is/cjs/react-is.production.min.js
var na = /* @__PURE__ */ t(((e) => {
	var t = typeof Symbol == "function" && Symbol.for, n = t ? Symbol.for("react.element") : 60103, r = t ? Symbol.for("react.portal") : 60106, i = t ? Symbol.for("react.fragment") : 60107, a = t ? Symbol.for("react.strict_mode") : 60108, o = t ? Symbol.for("react.profiler") : 60114, s = t ? Symbol.for("react.provider") : 60109, c = t ? Symbol.for("react.context") : 60110, l = t ? Symbol.for("react.async_mode") : 60111, u = t ? Symbol.for("react.concurrent_mode") : 60111, d = t ? Symbol.for("react.forward_ref") : 60112, f = t ? Symbol.for("react.suspense") : 60113, p = t ? Symbol.for("react.suspense_list") : 60120, m = t ? Symbol.for("react.memo") : 60115, h = t ? Symbol.for("react.lazy") : 60116, g = t ? Symbol.for("react.block") : 60121, _ = t ? Symbol.for("react.fundamental") : 60117, v = t ? Symbol.for("react.responder") : 60118, y = t ? Symbol.for("react.scope") : 60119;
	function b(e) {
		if (typeof e == "object" && e) {
			var t = e.$$typeof;
			switch (t) {
				case n: switch (e = e.type, e) {
					case l:
					case u:
					case i:
					case o:
					case a:
					case f: return e;
					default: switch (e &&= e.$$typeof, e) {
						case c:
						case d:
						case h:
						case m:
						case s: return e;
						default: return t;
					}
				}
				case r: return t;
			}
		}
	}
	function x(e) {
		return b(e) === u;
	}
	e.AsyncMode = l, e.ConcurrentMode = u, e.ContextConsumer = c, e.ContextProvider = s, e.Element = n, e.ForwardRef = d, e.Fragment = i, e.Lazy = h, e.Memo = m, e.Portal = r, e.Profiler = o, e.StrictMode = a, e.Suspense = f, e.isAsyncMode = function(e) {
		return x(e) || b(e) === l;
	}, e.isConcurrentMode = x, e.isContextConsumer = function(e) {
		return b(e) === c;
	}, e.isContextProvider = function(e) {
		return b(e) === s;
	}, e.isElement = function(e) {
		return typeof e == "object" && !!e && e.$$typeof === n;
	}, e.isForwardRef = function(e) {
		return b(e) === d;
	}, e.isFragment = function(e) {
		return b(e) === i;
	}, e.isLazy = function(e) {
		return b(e) === h;
	}, e.isMemo = function(e) {
		return b(e) === m;
	}, e.isPortal = function(e) {
		return b(e) === r;
	}, e.isProfiler = function(e) {
		return b(e) === o;
	}, e.isStrictMode = function(e) {
		return b(e) === a;
	}, e.isSuspense = function(e) {
		return b(e) === f;
	}, e.isValidElementType = function(e) {
		return typeof e == "string" || typeof e == "function" || e === i || e === u || e === o || e === a || e === f || e === p || typeof e == "object" && !!e && (e.$$typeof === h || e.$$typeof === m || e.$$typeof === s || e.$$typeof === c || e.$$typeof === d || e.$$typeof === _ || e.$$typeof === v || e.$$typeof === y || e.$$typeof === g);
	}, e.typeOf = b;
})), ra = /* @__PURE__ */ t(((e) => {
	process.env.NODE_ENV !== "production" && (function() {
		var t = typeof Symbol == "function" && Symbol.for, n = t ? Symbol.for("react.element") : 60103, r = t ? Symbol.for("react.portal") : 60106, i = t ? Symbol.for("react.fragment") : 60107, a = t ? Symbol.for("react.strict_mode") : 60108, o = t ? Symbol.for("react.profiler") : 60114, s = t ? Symbol.for("react.provider") : 60109, c = t ? Symbol.for("react.context") : 60110, l = t ? Symbol.for("react.async_mode") : 60111, u = t ? Symbol.for("react.concurrent_mode") : 60111, d = t ? Symbol.for("react.forward_ref") : 60112, f = t ? Symbol.for("react.suspense") : 60113, p = t ? Symbol.for("react.suspense_list") : 60120, m = t ? Symbol.for("react.memo") : 60115, h = t ? Symbol.for("react.lazy") : 60116, g = t ? Symbol.for("react.block") : 60121, _ = t ? Symbol.for("react.fundamental") : 60117, v = t ? Symbol.for("react.responder") : 60118, y = t ? Symbol.for("react.scope") : 60119;
		function b(e) {
			return typeof e == "string" || typeof e == "function" || e === i || e === u || e === o || e === a || e === f || e === p || typeof e == "object" && !!e && (e.$$typeof === h || e.$$typeof === m || e.$$typeof === s || e.$$typeof === c || e.$$typeof === d || e.$$typeof === _ || e.$$typeof === v || e.$$typeof === y || e.$$typeof === g);
		}
		function x(e) {
			if (typeof e == "object" && e) {
				var t = e.$$typeof;
				switch (t) {
					case n:
						var p = e.type;
						switch (p) {
							case l:
							case u:
							case i:
							case o:
							case a:
							case f: return p;
							default:
								var g = p && p.$$typeof;
								switch (g) {
									case c:
									case d:
									case h:
									case m:
									case s: return g;
									default: return t;
								}
						}
					case r: return t;
				}
			}
		}
		var ee = l, S = u, te = c, C = s, w = n, T = d, ne = i, re = h, ie = m, ae = r, oe = o, E = a, D = f, se = !1;
		function O(e) {
			return se || (se = !0, console.warn("The ReactIs.isAsyncMode() alias has been deprecated, and will be removed in React 17+. Update your code to use ReactIs.isConcurrentMode() instead. It has the exact same API.")), ce(e) || x(e) === l;
		}
		function ce(e) {
			return x(e) === u;
		}
		function le(e) {
			return x(e) === c;
		}
		function ue(e) {
			return x(e) === s;
		}
		function k(e) {
			return typeof e == "object" && !!e && e.$$typeof === n;
		}
		function A(e) {
			return x(e) === d;
		}
		function j(e) {
			return x(e) === i;
		}
		function M(e) {
			return x(e) === h;
		}
		function de(e) {
			return x(e) === m;
		}
		function N(e) {
			return x(e) === r;
		}
		function P(e) {
			return x(e) === o;
		}
		function fe(e) {
			return x(e) === a;
		}
		function pe(e) {
			return x(e) === f;
		}
		e.AsyncMode = ee, e.ConcurrentMode = S, e.ContextConsumer = te, e.ContextProvider = C, e.Element = w, e.ForwardRef = T, e.Fragment = ne, e.Lazy = re, e.Memo = ie, e.Portal = ae, e.Profiler = oe, e.StrictMode = E, e.Suspense = D, e.isAsyncMode = O, e.isConcurrentMode = ce, e.isContextConsumer = le, e.isContextProvider = ue, e.isElement = k, e.isForwardRef = A, e.isFragment = j, e.isLazy = M, e.isMemo = de, e.isPortal = N, e.isProfiler = P, e.isStrictMode = fe, e.isSuspense = pe, e.isValidElementType = b, e.typeOf = x;
	})();
})), ia = /* @__PURE__ */ t(((e, t) => {
	t.exports = process.env.NODE_ENV === "production" ? na() : ra();
}));
(/* @__PURE__ */ t(((e, t) => {
	var n = ia(), r = {
		childContextTypes: !0,
		contextType: !0,
		contextTypes: !0,
		defaultProps: !0,
		displayName: !0,
		getDefaultProps: !0,
		getDerivedStateFromError: !0,
		getDerivedStateFromProps: !0,
		mixins: !0,
		propTypes: !0,
		type: !0
	}, i = {
		name: !0,
		length: !0,
		prototype: !0,
		caller: !0,
		callee: !0,
		arguments: !0,
		arity: !0
	}, a = {
		$$typeof: !0,
		render: !0,
		defaultProps: !0,
		displayName: !0,
		propTypes: !0
	}, o = {
		$$typeof: !0,
		compare: !0,
		defaultProps: !0,
		displayName: !0,
		propTypes: !0,
		type: !0
	}, s = {};
	s[n.ForwardRef] = a, s[n.Memo] = o;
	function c(e) {
		return n.isMemo(e) ? o : s[e.$$typeof] || r;
	}
	var l = Object.defineProperty, u = Object.getOwnPropertyNames, d = Object.getOwnPropertySymbols, f = Object.getOwnPropertyDescriptor, p = Object.getPrototypeOf, m = Object.prototype;
	function h(e, t, n) {
		if (typeof t != "string") {
			if (m) {
				var r = p(t);
				r && r !== m && h(e, r, n);
			}
			var a = u(t);
			d && (a = a.concat(d(t)));
			for (var o = c(e), s = c(t), g = 0; g < a.length; ++g) {
				var _ = a[g];
				if (!i[_] && !(n && n[_]) && !(s && s[_]) && !(o && o[_])) {
					var v = f(t, _);
					try {
						l(e, _, v);
					} catch {}
				}
			}
		}
		return e;
	}
	t.exports = h;
})))();
function q() {
	return q = Object.assign || function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, q.apply(this, arguments);
}
function aa(e, t) {
	e.prototype = Object.create(t.prototype), e.prototype.constructor = e, e.__proto__ = t;
}
function oa(e, t) {
	if (e == null) return {};
	for (var n = {}, r = Object.keys(e), i, a = 0; a < r.length; a++) i = r[a], t.indexOf(i) >= 0 || (n[i] = e[i]);
	return n;
}
function sa(e) {
	if (e === void 0) throw ReferenceError("this hasn't been initialised - super() hasn't been called");
	return e;
}
var ca = /*#__PURE__*/ f(void 0);
ca.displayName = "FormikContext";
var la = ca.Provider;
ca.Consumer;
function ua() {
	var e = g(ca);
	return !e && (process.env.NODE_ENV === "production" ? K(!1) : K(!1, "Formik context is undefined, please verify you are calling useFormikContext() as child of a <Formik> component.")), e;
}
var da = function(e) {
	return Array.isArray(e) && e.length === 0;
}, J = function(e) {
	return typeof e == "function";
}, fa = function(e) {
	return typeof e == "object" && !!e;
}, pa = function(e) {
	return String(Math.floor(Number(e))) === e;
}, ma = function(e) {
	return Object.prototype.toString.call(e) === "[object String]";
}, ha = function(e) {
	return l.count(e) === 0;
}, ga = function(e) {
	return fa(e) && J(e.then);
};
function _a(e) {
	if (e ||= typeof document < "u" ? document : void 0, e === void 0) return null;
	try {
		return e.activeElement || e.body;
	} catch {
		return e.body;
	}
}
function Y(e, t, n, r) {
	r === void 0 && (r = 0);
	for (var i = ta(t); e && r < i.length;) e = e[i[r++]];
	return r !== i.length && !e || e === void 0 ? n : e;
}
function X(e, t, n) {
	for (var r = Li(e), i = r, a = 0, o = ta(t); a < o.length - 1; a++) {
		var s = o[a], c = Y(e, o.slice(0, a + 1));
		if (c && (fa(c) || Array.isArray(c))) i = i[s] = Li(c);
		else {
			var l = o[a + 1];
			i = i[s] = pa(l) && Number(l) >= 0 ? [] : {};
		}
	}
	return (a === 0 ? e : i)[o[a]] === n ? e : (n === void 0 ? delete i[o[a]] : i[o[a]] = n, a === 0 && n === void 0 && delete r[o[a]], r);
}
function va(e, t, n, r) {
	n === void 0 && (n = /* @__PURE__ */ new WeakMap()), r === void 0 && (r = {});
	for (var i = 0, a = Object.keys(e); i < a.length; i++) {
		var o = a[i], s = e[o];
		fa(s) ? n.get(s) || (n.set(s, !0), r[o] = Array.isArray(s) ? [] : {}, va(s, t, n, r[o])) : r[o] = t;
	}
	return r;
}
function ya(e, t) {
	switch (t.type) {
		case "SET_VALUES": return q({}, e, { values: t.payload });
		case "SET_TOUCHED": return q({}, e, { touched: t.payload });
		case "SET_ERRORS": return (0, G.default)(e.errors, t.payload) ? e : q({}, e, { errors: t.payload });
		case "SET_STATUS": return q({}, e, { status: t.payload });
		case "SET_ISSUBMITTING": return q({}, e, { isSubmitting: t.payload });
		case "SET_ISVALIDATING": return q({}, e, { isValidating: t.payload });
		case "SET_FIELD_VALUE": return q({}, e, { values: X(e.values, t.payload.field, t.payload.value) });
		case "SET_FIELD_TOUCHED": return q({}, e, { touched: X(e.touched, t.payload.field, t.payload.value) });
		case "SET_FIELD_ERROR": return q({}, e, { errors: X(e.errors, t.payload.field, t.payload.value) });
		case "RESET_FORM": return q({}, e, t.payload);
		case "SET_FORMIK_STATE": return t.payload(e);
		case "SUBMIT_ATTEMPT": return q({}, e, {
			touched: va(e.values, !0),
			isSubmitting: !0,
			submitCount: e.submitCount + 1
		});
		case "SUBMIT_FAILURE": return q({}, e, { isSubmitting: !1 });
		case "SUBMIT_SUCCESS": return q({}, e, { isSubmitting: !1 });
		default: return e;
	}
}
var Z = {}, ba = {};
function xa(e) {
	var t = e.validateOnChange, n = t === void 0 || t, r = e.validateOnBlur, i = r === void 0 || r, a = e.validateOnMount, o = a !== void 0 && a, s = e.isInitialValid, c = e.enableReinitialize, l = c !== void 0 && c, u = e.onSubmit, d = oa(e, [
		"validateOnChange",
		"validateOnBlur",
		"validateOnMount",
		"isInitialValid",
		"enableReinitialize",
		"onSubmit"
	]), f = q({
		validateOnChange: n,
		validateOnBlur: i,
		validateOnMount: o,
		onSubmit: u
	}, d), p = x(f.initialValues), m = x(f.initialErrors || Z), g = x(f.initialTouched || ba), v = x(f.initialStatus), y = x(!1), S = x({});
	process.env.NODE_ENV !== "production" && _(function() {
		s !== void 0 && (process.env.NODE_ENV === "production" ? K(!1) : K(!1, "isInitialValid has been deprecated and will be removed in future versions of Formik. Please use initialErrors or validateOnMount instead."));
	}, []), _(function() {
		return y.current = !0, function() {
			y.current = !1;
		};
	}, []);
	var te = ee(0)[1], C = x({
		values: Pi(f.initialValues),
		errors: Pi(f.initialErrors) || Z,
		touched: Pi(f.initialTouched) || ba,
		status: Pi(f.initialStatus),
		isSubmitting: !1,
		isValidating: !1,
		submitCount: 0
	}), w = C.current, T = h(function(e) {
		var t = C.current;
		C.current = ya(t, e), t !== C.current && te(function(e) {
			return e + 1;
		});
	}, []), ne = h(function(e, t) {
		return new Promise(function(n, r) {
			var i = f.validate(e, t);
			i == null ? n(Z) : ga(i) ? i.then(function(e) {
				n(e || Z);
			}, function(e) {
				process.env.NODE_ENV !== "production" && console.warn("Warning: An unhandled error was caught during validation in <Formik validate />", e), r(e);
			}) : n(i);
		});
	}, [f.validate]), re = h(function(e, t) {
		var n = f.validationSchema, r = J(n) ? n(t) : n, i = t && r.validateAt ? r.validateAt(t, e) : Ta(e, r);
		return new Promise(function(e, t) {
			i.then(function() {
				e(Z);
			}, function(n) {
				n.name === "ValidationError" ? e(wa(n)) : (process.env.NODE_ENV !== "production" && console.warn("Warning: An unhandled error was caught during validation in <Formik validationSchema />", n), t(n));
			});
		});
	}, [f.validationSchema]), ie = h(function(e, t) {
		return new Promise(function(n) {
			return n(S.current[e].validate(t));
		});
	}, []), ae = h(function(e) {
		var t = Object.keys(S.current).filter(function(e) {
			return J(S.current[e].validate);
		}), n = t.length > 0 ? t.map(function(t) {
			return ie(t, Y(e, t));
		}) : [Promise.resolve("DO_NOT_DELETE_YOU_WILL_BE_FIRED")];
		return Promise.all(n).then(function(e) {
			return e.reduce(function(e, n, r) {
				return n === "DO_NOT_DELETE_YOU_WILL_BE_FIRED" || n && (e = X(e, t[r], n)), e;
			}, {});
		});
	}, [ie]), oe = h(function(e) {
		return Promise.all([
			ae(e),
			f.validationSchema ? re(e) : {},
			f.validate ? ne(e) : {}
		]).then(function(e) {
			var t = e[0], n = e[1], r = e[2];
			return ce.all([
				t,
				n,
				r
			], { arrayMerge: Da });
		});
	}, [
		f.validate,
		f.validationSchema,
		ae,
		ne,
		re
	]), E = Q(function(e) {
		return e === void 0 && (e = w.values), T({
			type: "SET_ISVALIDATING",
			payload: !0
		}), oe(e).then(function(e) {
			return y.current && (T({
				type: "SET_ISVALIDATING",
				payload: !1
			}), T({
				type: "SET_ERRORS",
				payload: e
			})), e;
		});
	});
	_(function() {
		o && y.current === !0 && (0, G.default)(p.current, f.initialValues) && E(p.current);
	}, [o, E]);
	var D = h(function(e) {
		var t = e && e.values ? e.values : p.current, n = e && e.errors ? e.errors : m.current ? m.current : f.initialErrors || {}, r = e && e.touched ? e.touched : g.current ? g.current : f.initialTouched || {}, i = e && e.status ? e.status : v.current ? v.current : f.initialStatus;
		p.current = t, m.current = n, g.current = r, v.current = i;
		var a = function() {
			T({
				type: "RESET_FORM",
				payload: {
					isSubmitting: !!e && !!e.isSubmitting,
					errors: n,
					touched: r,
					status: i,
					values: t,
					isValidating: !!e && !!e.isValidating,
					submitCount: e && e.submitCount && typeof e.submitCount == "number" ? e.submitCount : 0
				}
			});
		};
		if (f.onReset) {
			var o = f.onReset(w.values, ve);
			ga(o) ? o.then(a) : a();
		} else a();
	}, [
		f.initialErrors,
		f.initialStatus,
		f.initialTouched,
		f.onReset
	]);
	_(function() {
		y.current === !0 && !(0, G.default)(p.current, f.initialValues) && l && (p.current = f.initialValues, D(), o && E(p.current));
	}, [
		l,
		f.initialValues,
		D,
		o,
		E
	]), _(function() {
		l && y.current === !0 && !(0, G.default)(m.current, f.initialErrors) && (m.current = f.initialErrors || Z, T({
			type: "SET_ERRORS",
			payload: f.initialErrors || Z
		}));
	}, [l, f.initialErrors]), _(function() {
		l && y.current === !0 && !(0, G.default)(g.current, f.initialTouched) && (g.current = f.initialTouched || ba, T({
			type: "SET_TOUCHED",
			payload: f.initialTouched || ba
		}));
	}, [l, f.initialTouched]), _(function() {
		l && y.current === !0 && !(0, G.default)(v.current, f.initialStatus) && (v.current = f.initialStatus, T({
			type: "SET_STATUS",
			payload: f.initialStatus
		}));
	}, [
		l,
		f.initialStatus,
		f.initialTouched
	]);
	var se = Q(function(e) {
		if (S.current[e] && J(S.current[e].validate)) {
			var t = Y(w.values, e), n = S.current[e].validate(t);
			return ga(n) ? (T({
				type: "SET_ISVALIDATING",
				payload: !0
			}), n.then(function(e) {
				return e;
			}).then(function(t) {
				T({
					type: "SET_FIELD_ERROR",
					payload: {
						field: e,
						value: t
					}
				}), T({
					type: "SET_ISVALIDATING",
					payload: !1
				});
			})) : (T({
				type: "SET_FIELD_ERROR",
				payload: {
					field: e,
					value: n
				}
			}), Promise.resolve(n));
		}
		return f.validationSchema ? (T({
			type: "SET_ISVALIDATING",
			payload: !0
		}), re(w.values, e).then(function(e) {
			return e;
		}).then(function(t) {
			T({
				type: "SET_FIELD_ERROR",
				payload: {
					field: e,
					value: Y(t, e)
				}
			}), T({
				type: "SET_ISVALIDATING",
				payload: !1
			});
		})) : Promise.resolve();
	}), O = h(function(e, t) {
		var n = t.validate;
		S.current[e] = { validate: n };
	}, []), le = h(function(e) {
		delete S.current[e];
	}, []), ue = Q(function(e, t) {
		return T({
			type: "SET_TOUCHED",
			payload: e
		}), (t === void 0 ? i : t) ? E(w.values) : Promise.resolve();
	}), k = h(function(e) {
		T({
			type: "SET_ERRORS",
			payload: e
		});
	}, []), A = Q(function(e, t) {
		var r = J(e) ? e(w.values) : e;
		return T({
			type: "SET_VALUES",
			payload: r
		}), (t === void 0 ? n : t) ? E(r) : Promise.resolve();
	}), j = h(function(e, t) {
		T({
			type: "SET_FIELD_ERROR",
			payload: {
				field: e,
				value: t
			}
		});
	}, []), M = Q(function(e, t, r) {
		return T({
			type: "SET_FIELD_VALUE",
			payload: {
				field: e,
				value: t
			}
		}), (r === void 0 ? n : r) ? E(X(w.values, e, t)) : Promise.resolve();
	}), de = h(function(e, t) {
		var n = t, r = e, i;
		if (!ma(e)) {
			e.persist && e.persist();
			var a = e.target ? e.target : e.currentTarget, o = a.type, s = a.name, c = a.id, l = a.value, u = a.checked, d = a.outerHTML, f = a.options, p = a.multiple;
			n = t || s || c, !n && process.env.NODE_ENV !== "production" && Ca({
				htmlContent: d,
				documentationAnchorLink: "handlechange-e-reactchangeeventany--void",
				handlerName: "handleChange"
			}), r = /number|range/.test(o) ? (i = parseFloat(l), isNaN(i) ? "" : i) : /checkbox/.test(o) ? ka(Y(w.values, n), u, l) : f && p ? Oa(f) : l;
		}
		n && M(n, r);
	}, [M, w.values]), N = Q(function(e) {
		if (ma(e)) return function(t) {
			return de(t, e);
		};
		de(e);
	}), P = Q(function(e, t, n) {
		return t === void 0 && (t = !0), T({
			type: "SET_FIELD_TOUCHED",
			payload: {
				field: e,
				value: t
			}
		}), (n === void 0 ? i : n) ? E(w.values) : Promise.resolve();
	}), fe = h(function(e, t) {
		e.persist && e.persist();
		var n = e.target, r = n.name, i = n.id, a = n.outerHTML, o = t || r || i;
		!o && process.env.NODE_ENV !== "production" && Ca({
			htmlContent: a,
			documentationAnchorLink: "handleblur-e-any--void",
			handlerName: "handleBlur"
		}), P(o, !0);
	}, [P]), pe = Q(function(e) {
		if (ma(e)) return function(t) {
			return fe(t, e);
		};
		fe(e);
	}), me = h(function(e) {
		J(e) ? T({
			type: "SET_FORMIK_STATE",
			payload: e
		}) : T({
			type: "SET_FORMIK_STATE",
			payload: function() {
				return e;
			}
		});
	}, []), he = h(function(e) {
		T({
			type: "SET_STATUS",
			payload: e
		});
	}, []), ge = h(function(e) {
		T({
			type: "SET_ISSUBMITTING",
			payload: e
		});
	}, []), F = Q(function() {
		return T({ type: "SUBMIT_ATTEMPT" }), E().then(function(e) {
			var t = e instanceof Error;
			if (!t && Object.keys(e).length === 0) {
				var n;
				try {
					if (n = I(), n === void 0) return;
				} catch (e) {
					throw e;
				}
				return Promise.resolve(n).then(function(e) {
					return y.current && T({ type: "SUBMIT_SUCCESS" }), e;
				}).catch(function(e) {
					if (y.current) throw T({ type: "SUBMIT_FAILURE" }), e;
				});
			}
			if (y.current && (T({ type: "SUBMIT_FAILURE" }), t)) throw e;
		});
	}), _e = Q(function(e) {
		if (e && e.preventDefault && J(e.preventDefault) && e.preventDefault(), e && e.stopPropagation && J(e.stopPropagation) && e.stopPropagation(), process.env.NODE_ENV !== "production" && typeof document < "u") {
			var t = _a();
			t !== null && t instanceof HTMLButtonElement && !(t.attributes && t.attributes.getNamedItem("type")) && (process.env.NODE_ENV === "production" ? K(!1) : K(!1, "You submitted a Formik form using a button with an unspecified `type` attribute.  Most browsers default button elements to `type=\"submit\"`. If this is not a submit button, please add `type=\"button\"`."));
		}
		F().catch(function(e) {
			console.warn("Warning: An unhandled error was caught from submitForm()", e);
		});
	}), ve = {
		resetForm: D,
		validateForm: E,
		validateField: se,
		setErrors: k,
		setFieldError: j,
		setFieldTouched: P,
		setFieldValue: M,
		setStatus: he,
		setSubmitting: ge,
		setTouched: ue,
		setValues: A,
		setFormikState: me,
		submitForm: F
	}, I = Q(function() {
		return u(w.values, ve);
	}), ye = Q(function(e) {
		e && e.preventDefault && J(e.preventDefault) && e.preventDefault(), e && e.stopPropagation && J(e.stopPropagation) && e.stopPropagation(), D();
	}), be = h(function(e) {
		return {
			value: Y(w.values, e),
			error: Y(w.errors, e),
			touched: !!Y(w.touched, e),
			initialValue: Y(p.current, e),
			initialTouched: !!Y(g.current, e),
			initialError: Y(m.current, e)
		};
	}, [
		w.errors,
		w.touched,
		w.values
	]), xe = h(function(e) {
		return {
			setValue: function(t, n) {
				return M(e, t, n);
			},
			setTouched: function(t, n) {
				return P(e, t, n);
			},
			setError: function(t) {
				return j(e, t);
			}
		};
	}, [
		M,
		P,
		j
	]), Se = h(function(e) {
		var t = fa(e), n = t ? e.name : e, r = Y(w.values, n), i = {
			name: n,
			value: r,
			onChange: N,
			onBlur: pe
		};
		if (t) {
			var a = e.type, o = e.value, s = e.as, c = e.multiple;
			a === "checkbox" ? o === void 0 ? i.checked = !!r : (i.checked = !!(Array.isArray(r) && ~r.indexOf(o)), i.value = o) : a === "radio" ? (i.checked = r === o, i.value = o) : s === "select" && c && (i.value = i.value || [], i.multiple = !0);
		}
		return i;
	}, [
		pe,
		N,
		w.values
	]), Ce = b(function() {
		return !(0, G.default)(p.current, w.values);
	}, [p.current, w.values]), we = b(function() {
		return s === void 0 || Ce ? w.errors && Object.keys(w.errors).length === 0 : s !== !1 && J(s) ? s(f) : s;
	}, [
		s,
		Ce,
		w.errors,
		f
	]);
	return q({}, w, {
		initialValues: p.current,
		initialErrors: m.current,
		initialTouched: g.current,
		initialStatus: v.current,
		handleBlur: pe,
		handleChange: N,
		handleReset: ye,
		handleSubmit: _e,
		resetForm: D,
		setErrors: k,
		setFormikState: me,
		setFieldTouched: P,
		setFieldValue: M,
		setFieldError: j,
		setStatus: he,
		setSubmitting: ge,
		setTouched: ue,
		setValues: A,
		submitForm: F,
		validateForm: E,
		validateField: se,
		isValid: we,
		dirty: Ce,
		unregisterField: le,
		registerField: O,
		getFieldProps: Se,
		getFieldMeta: be,
		getFieldHelpers: xe,
		validateOnBlur: i,
		validateOnChange: n,
		validateOnMount: o
	});
}
function Sa(e) {
	var t = xa(e), n = e.component, r = e.children, i = e.render, a = e.innerRef;
	return v(a, function() {
		return t;
	}), process.env.NODE_ENV !== "production" && _(function() {
		e.render && (process.env.NODE_ENV === "production" ? K(!1) : K(!1, "<Formik render> has been deprecated and will be removed in future versions of Formik. Please use a child callback function instead. To get rid of this warning, replace <Formik render={(props) => ...} /> with <Formik>{(props) => ...}</Formik>"));
	}, []), p(la, { value: t }, n ? p(n, t) : i ? i(t) : r ? J(r) ? r(t) : ha(r) ? null : l.only(r) : null);
}
function Ca(e) {
	var t = e.htmlContent, n = e.documentationAnchorLink, r = e.handlerName;
	console.warn("Warning: Formik called `" + r + "`, but you forgot to pass an `id` or `name` attribute to your input:\n    " + t + "\n    Formik cannot determine which value to update. For more info see https://formik.org/docs/api/formik#" + n + "\n  ");
}
function wa(e) {
	var t = {};
	if (e.inner) {
		if (e.inner.length === 0) return X(t, e.path, e.message);
		for (var n = e.inner, r = Array.isArray(n), i = 0, n = r ? n : n[Symbol.iterator]();;) {
			var a;
			if (r) {
				if (i >= n.length) break;
				a = n[i++];
			} else {
				if (i = n.next(), i.done) break;
				a = i.value;
			}
			var o = a;
			Y(t, o.path) || (t = X(t, o.path, o.message));
		}
	}
	return t;
}
function Ta(e, t, n, r) {
	n === void 0 && (n = !1);
	var i = Ea(e);
	return t[n ? "validateSync" : "validate"](i, {
		abortEarly: !1,
		context: r || i
	});
}
function Ea(e) {
	var t = Array.isArray(e) ? [] : {};
	for (var n in e) if (Object.prototype.hasOwnProperty.call(e, n)) {
		var r = String(n);
		t[r] = Array.isArray(e[r]) === !0 ? e[r].map(function(e) {
			return Array.isArray(e) === !0 || Te(e) ? Ea(e) : e === "" ? void 0 : e;
		}) : Te(e[r]) ? Ea(e[r]) : e[r] === "" ? void 0 : e[r];
	}
	return t;
}
function Da(e, t, n) {
	var r = e.slice();
	return t.forEach(function(t, i) {
		r[i] === void 0 ? r[i] = n.clone !== !1 && n.isMergeableObject(t) ? ce(Array.isArray(t) ? [] : {}, t, n) : t : n.isMergeableObject(t) ? r[i] = ce(e[i], t, n) : e.indexOf(t) === -1 && r.push(t);
	}), r;
}
function Oa(e) {
	return Array.from(e).filter(function(e) {
		return e.selected;
	}).map(function(e) {
		return e.value;
	});
}
function ka(e, t, n) {
	if (typeof e == "boolean") return !!t;
	var r = [], i = !1, a = -1;
	if (Array.isArray(e)) r = e, a = e.indexOf(n), i = a >= 0;
	else if (!n || n == "true" || n == "false") return !!t;
	return t && n && !i ? r.concat(n) : i ? r.slice(0, a).concat(r.slice(a + 1)) : r;
}
var Aa = typeof window < "u" && window.document !== void 0 && window.document.createElement !== void 0 ? y : _;
function Q(e) {
	var t = x(e);
	return Aa(function() {
		t.current = e;
	}), h(function() {
		var e = [...arguments];
		return t.current.apply(void 0, e);
	}, []);
}
function ja(e) {
	var t = ua(), n = t.getFieldProps, r = t.getFieldMeta, i = t.getFieldHelpers, a = t.registerField, o = t.unregisterField, s = fa(e) ? e : { name: e }, c = s.name, l = s.validate;
	_(function() {
		return c && a(c, { validate: l }), function() {
			c && o(c);
		};
	}, [
		a,
		o,
		c,
		l
	]), process.env.NODE_ENV !== "production" && !t && (process.env.NODE_ENV === "production" ? K(!1) : K(!1, "useField() / <Field /> must be used underneath a <Formik> component or withFormik() higher order component")), !c && (process.env.NODE_ENV === "production" ? K(!1) : K(!1, "Invalid field name. Either pass `useField` a string or an object containing a `name` key."));
	var u = b(function() {
		return i(c);
	}, [i, c]);
	return [
		n(s),
		r(c),
		u
	];
}
var Ma = /*#__PURE__*/ m(function(e, t) {
	var n = e.action, r = oa(e, ["action"]), i = n ?? "#", a = ua(), o = a.handleReset, s = a.handleSubmit;
	return p("form", q({
		onSubmit: s,
		ref: t,
		onReset: o,
		action: i
	}, r));
});
Ma.displayName = "Form";
var Na = function(e, t, n) {
	var r = $(e), i = r[t];
	return r.splice(t, 1), r.splice(n, 0, i), r;
}, Pa = function(e, t, n) {
	var r = $(e), i = r[t];
	return r[t] = r[n], r[n] = i, r;
}, Fa = function(e, t, n) {
	var r = $(e);
	return r.splice(t, 0, n), r;
}, Ia = function(e, t, n) {
	var r = $(e);
	return r[t] = n, r;
}, $ = function(e) {
	if (!e) return [];
	if (Array.isArray(e)) return [].concat(e);
	var t = Object.keys(e).map(function(e) {
		return parseInt(e);
	}).reduce(function(e, t) {
		return t > e ? t : e;
	}, 0);
	return Array.from(q({}, e, { length: t + 1 }));
}, La = function(e, t) {
	var n = typeof e == "function" ? e : t;
	return function(e) {
		return Array.isArray(e) || fa(e) ? n($(e)) : e;
	};
}, Ra = /*#__PURE__*/ function(e) {
	aa(t, e);
	function t(t) {
		var n = e.call(this, t) || this;
		return n.updateArrayField = function(e, t, r) {
			var i = n.props, a = i.name, o = i.formik.setFormikState;
			o(function(n) {
				var i = La(r, e), o = La(t, e), s = X(n.values, a, e(Y(n.values, a))), c = r ? i(Y(n.errors, a)) : void 0, l = t ? o(Y(n.touched, a)) : void 0;
				return da(c) && (c = void 0), da(l) && (l = void 0), q({}, n, {
					values: s,
					errors: r ? X(n.errors, a, c) : n.errors,
					touched: t ? X(n.touched, a, l) : n.touched
				});
			});
		}, n.push = function(e) {
			return n.updateArrayField(function(t) {
				return [].concat($(t), [Pi(e)]);
			}, !1, !1);
		}, n.handlePush = function(e) {
			return function() {
				return n.push(e);
			};
		}, n.swap = function(e, t) {
			return n.updateArrayField(function(n) {
				return Pa(n, e, t);
			}, !0, !0);
		}, n.handleSwap = function(e, t) {
			return function() {
				return n.swap(e, t);
			};
		}, n.move = function(e, t) {
			return n.updateArrayField(function(n) {
				return Na(n, e, t);
			}, !0, !0);
		}, n.handleMove = function(e, t) {
			return function() {
				return n.move(e, t);
			};
		}, n.insert = function(e, t) {
			return n.updateArrayField(function(n) {
				return Fa(n, e, t);
			}, function(t) {
				return Fa(t, e, null);
			}, function(t) {
				return Fa(t, e, null);
			});
		}, n.handleInsert = function(e, t) {
			return function() {
				return n.insert(e, t);
			};
		}, n.replace = function(e, t) {
			return n.updateArrayField(function(n) {
				return Ia(n, e, t);
			}, !1, !1);
		}, n.handleReplace = function(e, t) {
			return function() {
				return n.replace(e, t);
			};
		}, n.unshift = function(e) {
			var t = -1;
			return n.updateArrayField(function(n) {
				var r = n ? [e].concat(n) : [e];
				return t = r.length, r;
			}, function(e) {
				return e ? [null].concat(e) : [null];
			}, function(e) {
				return e ? [null].concat(e) : [null];
			}), t;
		}, n.handleUnshift = function(e) {
			return function() {
				return n.unshift(e);
			};
		}, n.handleRemove = function(e) {
			return function() {
				return n.remove(e);
			};
		}, n.handlePop = function() {
			return function() {
				return n.pop();
			};
		}, n.remove = n.remove.bind(sa(n)), n.pop = n.pop.bind(sa(n)), n;
	}
	var n = t.prototype;
	return n.componentDidUpdate = function(e) {
		this.props.validateOnChange && this.props.formik.validateOnChange && !(0, G.default)(Y(e.formik.values, e.name), Y(this.props.formik.values, this.props.name)) && this.props.formik.validateForm(this.props.formik.values);
	}, n.remove = function(e) {
		var t;
		return this.updateArrayField(function(n) {
			var r = n ? $(n) : [];
			return t ||= r[e], J(r.splice) && r.splice(e, 1), J(r.every) && r.every(function(e) {
				return e === void 0;
			}) ? [] : r;
		}, !0, !0), t;
	}, n.pop = function() {
		var e;
		return this.updateArrayField(function(t) {
			var n = t.slice();
			return e ||= n && n.pop && n.pop(), n;
		}, !0, !0), e;
	}, n.render = function() {
		var e = {
			push: this.push,
			pop: this.pop,
			swap: this.swap,
			move: this.move,
			insert: this.insert,
			replace: this.replace,
			unshift: this.unshift,
			remove: this.remove,
			handlePush: this.handlePush,
			handlePop: this.handlePop,
			handleSwap: this.handleSwap,
			handleMove: this.handleMove,
			handleInsert: this.handleInsert,
			handleReplace: this.handleReplace,
			handleUnshift: this.handleUnshift,
			handleRemove: this.handleRemove
		}, t = this.props, n = t.component, r = t.render, i = t.children, a = t.name, o = t.formik, s = oa(o, ["validate", "validationSchema"]), c = q({}, e, {
			form: s,
			name: a
		});
		return n ? p(n, c) : r ? r(c) : i ? typeof i == "function" ? i(c) : ha(i) ? null : l.only(i) : null;
	}, t;
}(u);
Ra.defaultProps = { validateOnChange: !0 };
// ../../node_modules/credit-card-type/dist/lib/card-types.js
var za = /* @__PURE__ */ t(((e, t) => {
	t.exports = {
		visa: {
			niceType: "Visa",
			type: "visa",
			patterns: [4],
			gaps: [
				4,
				8,
				12
			],
			lengths: [
				16,
				18,
				19
			],
			code: {
				name: "CVV",
				size: 3
			}
		},
		mastercard: {
			niceType: "Mastercard",
			type: "mastercard",
			patterns: [
				[51, 55],
				[2221, 2229],
				[223, 229],
				[23, 26],
				[270, 271],
				2720
			],
			gaps: [
				4,
				8,
				12
			],
			lengths: [16],
			code: {
				name: "CVC",
				size: 3
			}
		},
		"american-express": {
			niceType: "American Express",
			type: "american-express",
			patterns: [34, 37],
			gaps: [4, 10],
			lengths: [15],
			code: {
				name: "CID",
				size: 4
			}
		},
		"diners-club": {
			niceType: "Diners Club",
			type: "diners-club",
			patterns: [
				[300, 305],
				36,
				38,
				39
			],
			gaps: [4, 10],
			lengths: [
				14,
				16,
				19
			],
			code: {
				name: "CVV",
				size: 3
			}
		},
		discover: {
			niceType: "Discover",
			type: "discover",
			patterns: [
				6011,
				[644, 649],
				65
			],
			gaps: [
				4,
				8,
				12
			],
			lengths: [16, 19],
			code: {
				name: "CID",
				size: 3
			}
		},
		jcb: {
			niceType: "JCB",
			type: "jcb",
			patterns: [
				2131,
				1800,
				[3528, 3589]
			],
			gaps: [
				4,
				8,
				12
			],
			lengths: [
				16,
				17,
				18,
				19
			],
			code: {
				name: "CVV",
				size: 3
			}
		},
		unionpay: {
			niceType: "UnionPay",
			type: "unionpay",
			patterns: [
				620,
				[62100, 62182],
				[62184, 62187],
				[62185, 62197],
				[62200, 62205],
				[622010, 622999],
				622018,
				[62207, 62209],
				[623, 626],
				6270,
				6272,
				6276,
				[627700, 627779],
				[627781, 627799],
				[6282, 6289],
				6291,
				6292,
				810,
				[8110, 8131],
				[8132, 8151],
				[8152, 8163],
				[8164, 8171]
			],
			gaps: [
				4,
				8,
				12
			],
			lengths: [
				14,
				15,
				16,
				17,
				18,
				19
			],
			code: {
				name: "CVN",
				size: 3
			}
		},
		maestro: {
			niceType: "Maestro",
			type: "maestro",
			patterns: [
				493698,
				[5e5, 504174],
				[504176, 506698],
				[506779, 508999],
				[56, 59],
				63,
				67,
				6
			],
			gaps: [
				4,
				8,
				12
			],
			lengths: [
				12,
				13,
				14,
				15,
				16,
				17,
				18,
				19
			],
			code: {
				name: "CVC",
				size: 3
			}
		},
		elo: {
			niceType: "Elo",
			type: "elo",
			patterns: [
				401178,
				401179,
				438935,
				457631,
				457632,
				431274,
				451416,
				457393,
				504175,
				[506699, 506778],
				[509e3, 509999],
				627780,
				636297,
				636368,
				[650031, 650033],
				[650035, 650051],
				[650405, 650439],
				[650485, 650538],
				[650541, 650598],
				[650700, 650718],
				[650720, 650727],
				[650901, 650978],
				[651652, 651679],
				[655e3, 655019],
				[655021, 655058]
			],
			gaps: [
				4,
				8,
				12
			],
			lengths: [16],
			code: {
				name: "CVE",
				size: 3
			}
		},
		mir: {
			niceType: "Mir",
			type: "mir",
			patterns: [[2200, 2204]],
			gaps: [
				4,
				8,
				12
			],
			lengths: [
				16,
				17,
				18,
				19
			],
			code: {
				name: "CVP2",
				size: 3
			}
		},
		hiper: {
			niceType: "Hiper",
			type: "hiper",
			patterns: [
				637095,
				63737423,
				63743358,
				637568,
				637599,
				637609,
				637612
			],
			gaps: [
				4,
				8,
				12
			],
			lengths: [16],
			code: {
				name: "CVC",
				size: 3
			}
		},
		hipercard: {
			niceType: "Hipercard",
			type: "hipercard",
			patterns: [606282],
			gaps: [
				4,
				8,
				12
			],
			lengths: [16],
			code: {
				name: "CVC",
				size: 3
			}
		},
		verve: {
			niceType: "Verve",
			type: "verve",
			patterns: [
				[506099, 506127],
				506129,
				[506133, 506150],
				[506158, 506163],
				506166,
				506168,
				506170,
				506173,
				[506176, 506180],
				506184,
				[506187, 506188],
				506191,
				506195,
				506197,
				507865,
				507866,
				[507868, 507877],
				[507880, 507888],
				507900,
				507941
			],
			gaps: [
				4,
				8,
				12
			],
			lengths: [
				16,
				18,
				19
			],
			code: {
				name: "CVV",
				size: 3
			}
		}
	};
})), Ba = /* @__PURE__ */ t(((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e.clone = void 0;
	function t(e) {
		return e ? JSON.parse(JSON.stringify(e)) : null;
	}
	e.clone = t;
})), Va = /* @__PURE__ */ t(((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e.matches = void 0;
	function t(e, t, n) {
		var r = String(t).length, i = e.substr(0, r), a = parseInt(i, 10);
		return t = parseInt(String(t).substr(0, i.length), 10), n = parseInt(String(n).substr(0, i.length), 10), a >= t && a <= n;
	}
	function n(e, t) {
		return t = String(t), t.substring(0, e.length) === e.substring(0, t.length);
	}
	function r(e, r) {
		return Array.isArray(r) ? t(e, r[0], r[1]) : n(e, r);
	}
	e.matches = r;
})), Ha = /* @__PURE__ */ t(((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e.addMatchingCardsToResults = void 0;
	var t = Ba(), n = Va();
	function r(e, r, i) {
		for (var a = 0, o; a < r.patterns.length; a++) {
			var s = r.patterns[a];
			if ((0, n.matches)(e, s)) {
				var c = (0, t.clone)(r);
				o = Array.isArray(s) ? String(s[0]).length : String(s).length, e.length >= o && (c.matchStrength = o), i.push(c);
				break;
			}
		}
	}
	e.addMatchingCardsToResults = r;
})), Ua = /* @__PURE__ */ t(((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e.isValidInputType = void 0;
	function t(e) {
		return typeof e == "string" || e instanceof String;
	}
	e.isValidInputType = t;
})), Wa = /* @__PURE__ */ t(((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e.findBestMatch = void 0;
	function t(e) {
		var t = e.filter(function(e) {
			return e.matchStrength;
		}).length;
		return t > 0 && t === e.length;
	}
	function n(e) {
		return t(e) ? e.reduce(function(e, t) {
			return !e || Number(e.matchStrength) < Number(t.matchStrength) ? t : e;
		}) : null;
	}
	e.findBestMatch = n;
})), Ga = /* @__PURE__ */ t(((e, t, n) => {
	var r = n && n.__assign || function() {
		return r = Object.assign || function(e) {
			for (var t, n = 1, r = arguments.length; n < r; n++) for (var i in t = arguments[n], t) Object.prototype.hasOwnProperty.call(t, i) && (e[i] = t[i]);
			return e;
		}, r.apply(this, arguments);
	}, i = za(), a = Ha(), o = Ua(), s = Wa(), c = Ba(), l = {}, u = {
		VISA: "visa",
		MASTERCARD: "mastercard",
		AMERICAN_EXPRESS: "american-express",
		DINERS_CLUB: "diners-club",
		DISCOVER: "discover",
		JCB: "jcb",
		UNIONPAY: "unionpay",
		VERVE: "verve",
		MAESTRO: "maestro",
		ELO: "elo",
		MIR: "mir",
		HIPER: "hiper",
		HIPERCARD: "hipercard"
	}, d = [
		u.VISA,
		u.MASTERCARD,
		u.AMERICAN_EXPRESS,
		u.DINERS_CLUB,
		u.DISCOVER,
		u.JCB,
		u.UNIONPAY,
		u.VERVE,
		u.MAESTRO,
		u.ELO,
		u.MIR,
		u.HIPER,
		u.HIPERCARD
	], f = (0, c.clone)(d);
	function p(e) {
		return l[e] || i[e];
	}
	function m() {
		return f.map(function(e) {
			return (0, c.clone)(p(e));
		});
	}
	function h(e, t) {
		t === void 0 && (t = !1);
		var n = f.indexOf(e);
		if (!t && n === -1) throw Error("\"" + e + "\" is not a supported card type.");
		return n;
	}
	function g(e) {
		var t = [];
		if (!(0, o.isValidInputType)(e)) return t;
		if (e.length === 0) return m();
		f.forEach(function(n) {
			var r = p(n);
			(0, a.addMatchingCardsToResults)(e, r, t);
		});
		var n = (0, s.findBestMatch)(t);
		return n ? [n] : t;
	}
	g.getTypeInfo = function(e) {
		return (0, c.clone)(p(e));
	}, g.removeCard = function(e) {
		var t = h(e);
		f.splice(t, 1);
	}, g.addCard = function(e) {
		var t = h(e.type, !0);
		l[e.type] = e, t === -1 && f.push(e.type);
	}, g.updateCard = function(e, t) {
		var n = l[e] || i[e];
		if (!n) throw Error(`"${e}" is not a recognized type. Use \`addCard\` instead.'`);
		if (t.type && n.type !== t.type) throw Error("Cannot overwrite type parameter.");
		var a = (0, c.clone)(n);
		a = r(r({}, a), t), l[a.type] = a;
	}, g.changeOrder = function(e, t) {
		var n = h(e);
		f.splice(n, 1), f.splice(t, 0, e);
	}, g.resetModifications = function() {
		f = (0, c.clone)(d), l = {};
	}, g.types = u, t.exports = g;
})), Ka = /* @__PURE__ */ e(Ga(), 1), qa = "neutral", Ja = /* @__PURE__ */ new Set([
	"american-express",
	"diners-club",
	"discover",
	"elo",
	"hiper",
	"hipercard",
	"jcb",
	"maestro",
	"mastercard",
	"mir",
	"unionpay",
	"verve",
	"visa"
]), Ya = (e) => {
	if (e) return Ja.has(e) ? e : void 0;
}, Xa = (e) => {
	let t = e?.trim();
	if (!t) return;
	let n = (0, Ka.default)(t);
	if (n.length === 0) return;
	let r = n[0];
	return (r.matchStrength ?? 0) <= 0 ? void 0 : Ya(typeof r.type == "string" ? r.type : void 0);
};
// ../ui-foundation/src/formik.ts
function Za({ name: e, kind: t, validation: a, validationMode: o = "local", onChange: s, error: c, id: l, required: u }) {
	let [d] = ja(e), f = ua(), [p, m] = ee(), g = t === "toggle", v = d.value, y = g ? i(v) ?? !1 : typeof v == "boolean" ? String(v) : v, { setFieldValue: b, setFieldError: x } = f;
	_(() => {
		let t = g ? i(v) : typeof v == "boolean" ? String(v) : void 0;
		t !== void 0 && t !== v && b(e, t, !1);
	}, [
		g,
		e,
		v,
		b
	]);
	let S = n({
		forwardedRef: null,
		field: d,
		form: {
			errors: f.errors,
			touched: f.touched,
			submitCount: f.submitCount
		},
		name: e,
		id: l,
		explicitError: c ?? p,
		onChange: s
	}), te = h((e) => {
		let t = e.currentTarget;
		return t instanceof HTMLInputElement && t.type === "checkbox" ? t.checked : t.value;
	}, []), C = h((e) => !g && typeof e == "boolean" ? String(e) : e, [g]), w = r({
		value: y,
		required: u,
		validation: a,
		validationMode: o,
		submitCount: f.submitCount,
		resolvedName: e,
		setFieldError: x,
		handleChange: S.handleChange,
		handleBlur: S.handleBlur,
		setManagedError: m,
		getValueFromChangeEvent: te,
		normalizeValue: C
	});
	return {
		value: y,
		control: {
			id: S.inputId,
			name: e,
			error: S.errorContent,
			required: w.normalizedValidation?.required?.value ?? u,
			onChange: w.onChange,
			onBlur: w.onBlur
		}
	};
}
export { Ya as a, Sa as c, C as d, Xa as i, ua as l, Ja as n, Ga as o, qa as r, Ma as s, Za as t, w as u };
