/* CASHIER_CORE_CRYPTO_SELECT=0 */
import { Ct as e, St as t, Tt as n, _t as r, bt as i, gt as a, mt as o, ot as s, pt as c, rt as l, st as u, vt as d, xt as f, yt as p } from "./PaymentTypeSelectionNotice-CXqYxKRX.js";
import { I as m, L as h } from "./usePaymentSelection-B2vRHDrX.js";
import g, * as _ from "react";
import { jsx as v } from "react/jsx-runtime";
// ../../node_modules/@tanstack/router-core/dist/esm/link.js
var y = "Error preloading route! ☝️", b = class {
	get to() {
		return this._to;
	}
	get id() {
		return this._id;
	}
	get path() {
		return this._path;
	}
	get fullPath() {
		return this._fullPath;
	}
	constructor(e) {
		if (this.init = (e) => {
			this.originalIndex = e, this._branch = void 0;
			let t = this.options, n = !t?.path && !t?.id;
			if (this.parentRoute = this.options.getParentRoute?.(), n) this._path = o;
			else if (!this.parentRoute) {
				if (process.env.NODE_ENV !== "production") throw Error("Invariant failed: Child Route instances must pass a 'getParentRoute: () => ParentRoute' option that returns a Route instance.");
				i();
			}
			let r = n ? o : t?.path;
			r && r !== "/" && (r = d(r));
			let s = t?.id || r, c = n ? o : a((this.parentRoute.id === "__root__" ? "" : this.parentRoute.id) + "/" + (s ?? ""));
			r === "__root__" && (r = "/");
			let l = c === "__root__" ? "/" : r === void 0 ? this.parentRoute.fullPath : a(this.parentRoute.fullPath + "/" + r);
			this._path = r, this._id = c, this._fullPath = l, this._to = p(l);
		}, this.addChildren = (e) => this._addFileChildren(e), this._addFileChildren = (e) => (Array.isArray(e) && (this.children = e), typeof e == "object" && e && (this.children = Object.values(e)), this), this._addFileTypes = () => this, this.updateLoader = (e) => (Object.assign(this.options, e), this), this.update = (e) => (Object.assign(this.options, e), this), this.lazy = (e) => (this.lazyFn = e, this), this.redirect = (e) => c({
			from: this.fullPath,
			...e
		}), this.options = e || {}, this.isRoot = !e?.getParentRoute, e?.id && e?.path) throw Error("Route cannot have both an 'id' and a 'path' option.");
	}
}, x = class extends b {
	constructor(e) {
		super(e);
	}
};
// ../../node_modules/@tanstack/react-router/dist/esm/useLoaderData.js
function S(e) {
	return l({
		from: e.from,
		strict: e.strict,
		structuralSharing: e.structuralSharing,
		select: (t) => e.select ? e.select(t.loaderData) : t.loaderData
	});
}
// ../../node_modules/@tanstack/react-router/dist/esm/useLoaderDeps.js
function C(e) {
	let { select: t, ...n } = e;
	return l({
		...n,
		select: (e) => t ? t(e.loaderDeps) : e.loaderDeps
	});
}
// ../../node_modules/@tanstack/react-router/dist/esm/useParams.js
function w(e) {
	return l({
		from: e.from,
		shouldThrow: e.shouldThrow,
		structuralSharing: e.structuralSharing,
		strict: e.strict,
		select: (t) => {
			let n = e.strict === !1 ? t.params : t._strictParams;
			return e.select ? e.select(n) : n;
		}
	});
}
// ../../node_modules/@tanstack/react-router/dist/esm/useSearch.js
function T(e) {
	return l({
		from: e.from,
		strict: e.strict,
		shouldThrow: e.shouldThrow,
		structuralSharing: e.structuralSharing,
		select: (t) => e.select ? e.select(t.search) : t.search
	});
}
// ../../node_modules/@tanstack/react-router/dist/esm/useRouteContext.js
function E(e) {
	return l({
		...e,
		select: (t) => e.select ? e.select(t.context) : t.context
	});
}
// ../../node_modules/@tanstack/react-router/dist/esm/link.js
function D(...e) {
	let t = _.useRef(e), n = t.current;
	return e.forEach((e, t) => {
		f(n[t], e, !1, !0) || (n[t] = e);
	}), t.current;
}
function O(e, t) {
	e.preloadRoute(t).catch((e) => {
		console.warn(e), console.warn(y);
	});
}
function k(t, n) {
	let r = typeof t == "string" && e(t);
	if (r) return n.has(r) ? t : (process.env.NODE_ENV !== "production" && console.warn(`Blocked Link with dangerous protocol: ${t}`), null);
}
function A(e, t, n, i) {
	let a = r(e.pathname, i), o = r(t.pathname, i);
	return (n?.exact ? a !== o : !a.startsWith(o) || a.length !== o.length && a[o.length] !== "/") || (n?.includeSearch ?? !0) && !f(e.search, t.search, !n?.exact, n?.explicitUndefined) ? !1 : !n?.includeHash || e.hash === t.hash;
}
function j(t, n, r) {
	let i = h(), a = _.useRef(null), o = _.useCallback((e) => {
		if (a.current = e, typeof n == "function") return n(e);
		n && (n.current = e);
	}, [n]), { activeOptions: c, to: l, preload: d, preloadDelay: f, disabled: p, target: m, onClick: g, onBlur: v, onFocus: y, onMouseEnter: b, onMouseLeave: x, onTouchStart: S } = t, [C, w, T] = D(t.search, t.params, c), E = _.useContext(u), j = (i.stores._linkScopes ??= {})[E] ??= s(i, E), [M, N, P] = _.useMemo(() => {
		let n = k(l, i.protocolAllowlist);
		if (n !== void 0) {
			let e = [n ?? void 0];
			return [t, () => e];
		}
		let r = { ...t }, a, o, s, c = () => {
			let t = j[0]();
			if (t !== a) {
				r._fromLocation = t;
				let n = i.buildLocation(r), s = z(n, i, p), c = p || s && !e(s) ? A(t, n, T, i.basepath) : void 0;
				o && o[0] === s && o[1] === c || (o = [s, c]), a = t;
			}
			return o;
		};
		return [
			r,
			c,
			T?.includeHash && (() => {
				let e = c();
				return e[1] ? s ??= [e[0], !1] : e;
			})
		];
	}, [
		i,
		j,
		t.from,
		t.hash,
		t.href,
		l,
		C,
		w,
		t.state,
		t.mask,
		t.unsafeRelative,
		T,
		p
	]), [B, V] = _.useSyncExternalStore(j[1], N, P || N), H = V === void 0 && B, U = p || B === void 0, W = _.useRef(!1), G = t.reloadDocument || H || U ? !1 : d ?? i.options.defaultPreload, K = f ?? i.options.defaultPreloadDelay ?? 0, q = _.useCallback((e) => {
		let t = e?.isIntersecting;
		t ?? G === "intent" ? K ? a.t ??= setTimeout(() => {
			a.t = void 0, O(i, M);
		}, K) : O(i, M) : t === !1 && L(a);
	}, [
		i,
		M,
		a,
		G,
		K
	]);
	_.useEffect(() => {
		if (!G) return;
		G === "render" && !W.current && (W.current = !0, O(i, M));
		let e = !0, t;
		return G === "viewport" && a.current && typeof IntersectionObserver == "function" && (t = new IntersectionObserver((t) => {
			e && q(t.pop());
		}, { rootMargin: "100px" }), t.observe(a.current)), () => {
			e = !1, t?.disconnect(), L(a);
		};
	}, [
		i,
		M,
		G,
		q,
		a
	]);
	let J = F(t, r);
	if (J.ref = n ? o : a, H) return J.href = H, J;
	let Y = (e) => {
		let n = m ?? e.currentTarget.getAttribute("target");
		U || e.metaKey || e.altKey || e.ctrlKey || e.shiftKey || e.defaultPrevented || n && n !== "_self" || e.button !== 0 || (e.preventDefault(), L(a), i.navigate({
			...t,
			_fromLocation: M._fromLocation
		}));
	}, X = () => {
		G === "intent" && O(i, M);
	}, Z = () => {
		G === "intent" && L(a);
	};
	return J.onClick = R(g, Y), J.onBlur = R(v, Z), J.onFocus = R(y, q), J.onMouseEnter = R(b, q), J.onMouseLeave = R(x, Z), J.onTouchStart = R(S, X), I(J, t, V, B, U, r);
}
var M = {}, N = { className: "active" }, P = /* @__PURE__ */ new Set([
	"to",
	"params",
	"search",
	"hash",
	"state",
	"mask",
	"from",
	"unsafeRelative",
	"reloadDocument",
	"preload",
	"preloadDelay",
	"preloadIntentProximity",
	"hashScrollIntoView",
	"replace",
	"startTransition",
	"resetScroll",
	"viewTransition",
	"ignoreBlocker",
	"activeProps",
	"inactiveProps",
	"activeOptions",
	"_asChild"
]);
function F(e, t) {
	let n = {};
	for (let r in e) P.has(r) || r === "type" && t !== void 0 || r === "disabled" && t === "a" || (n[r] = e[r]);
	return n;
}
function I(e, n, r, i, a, o) {
	let { activeProps: s, inactiveProps: c, className: l, style: u, target: d } = n, f = t(r ? s : c, {}) ?? (r ? N : M);
	Object.assign(e, f), e.href = i, o !== "a" && (e.disabled = a), e.target = d;
	let p = f.style;
	(u || p) && (e.style = u && p ? {
		...u,
		...p
	} : u || p);
	let m = f.className;
	return (l || m) && (e.className = l ? m ? `${l} ${m}` : l : m), a && (e.role = "link", e["aria-disabled"] = !0), r && (e["data-status"] = "active", e["aria-current"] = "page"), e;
}
var L = (e) => {
	clearTimeout(e.t), e.t = void 0;
}, R = (e, t) => e ? (n) => n.defaultPrevented || (e(n), n.defaultPrevented || t(n)) : t;
function z(e, t, r) {
	if (r) return;
	let i = e.maskedLocation ?? e, a = i.external ? i.publicHref : t.history.createHref(i.publicHref) || "/";
	if ((i.external || a !== i.publicHref) && n(a, t.protocolAllowlist)) process.env.NODE_ENV !== "production" && console.warn(`Blocked Link with dangerous protocol: ${a}`);
	else return a;
}
var B = _.memo(_.forwardRef((e, t) => {
	let n = e._asChild || "a", r = j(e, t, n), i = typeof e.children == "function" ? e.children({ isActive: r["data-status"] === "active" }) : e.children;
	return _.createElement(n, r, i);
}), V);
function V(e, t) {
	let n = 0;
	for (let r in t) if (n++, e[r] !== t[r] && (!P.has(r) || !f(e[r], t[r], !1, !0))) return !1;
	for (let t in e) n--;
	return n === 0;
}
// ../../node_modules/@tanstack/react-router/dist/esm/route.js
var H = class extends b {
	constructor(e) {
		super(e), this.useMatch = (e) => l({
			...e,
			from: this.id
		}), this.useRouteContext = (e) => E({
			...e,
			from: this.id
		}), this.useSearch = (e) => T({
			...e,
			from: this.id
		}), this.useParams = (e) => w({
			...e,
			from: this.id
		}), this.useLoaderDeps = (e) => C({
			...e,
			from: this.id
		}), this.useLoaderData = (e) => S({
			...e,
			from: this.id
		}), this.useNavigate = () => m({ from: this.fullPath }), this.Link = g.forwardRef((e, t) => /* @__PURE__ */ v(B, {
			ref: t,
			from: this.fullPath,
			...e
		}));
	}
};
function U(e) {
	return new H(e);
}
var W = class extends x {
	constructor(e) {
		super(e), this.useMatch = (e) => l({
			...e,
			from: this.id
		}), this.useRouteContext = (e) => E({
			...e,
			from: this.id
		}), this.useSearch = (e) => T({
			...e,
			from: this.id
		}), this.useParams = (e) => w({
			...e,
			from: this.id
		}), this.useLoaderDeps = (e) => C({
			...e,
			from: this.id
		}), this.useLoaderData = (e) => S({
			...e,
			from: this.id
		}), this.useNavigate = () => m({ from: this.fullPath }), this.Link = g.forwardRef((e, t) => /* @__PURE__ */ v(B, {
			ref: t,
			from: this.fullPath,
			...e
		}));
	}
};
function G(e) {
	return new W(e);
}
// ../../node_modules/@tanstack/react-router/dist/esm/fileRoute.js
function K(e) {
	return (e) => {
		let t = U(e);
		return t.isRoot = !1, t;
	};
}
export { w as i, G as n, T as r, K as t };
