/* CASHIER_CORE_CRYPTO_SELECT=0 */
import { $ as e, Q as t, Y as n, _t as r, at as i, ct as a, dt as o, ft as s, ht as c, lt as l, mt as u, ot as d, pt as f, ut as p } from "./PaymentTypeSelectionNotice-CVZyW8Za.js";
import { I as m, L as h } from "./usePaymentSelection-BACuRrvV.js";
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
			if (this.parentRoute = this.options.getParentRoute?.(), n) this._path = d;
			else if (!this.parentRoute) {
				if (process.env.NODE_ENV !== "production") throw Error("Invariant failed: Child Route instances must pass a 'getParentRoute: () => ParentRoute' option that returns a Route instance.");
				s();
			}
			let r = n ? d : t?.path;
			r && r !== "/" && (r = p(r));
			let i = t?.id || r, c = n ? d : a((this.parentRoute.id === "__root__" ? "" : this.parentRoute.id) + "/" + (i ?? ""));
			r === "__root__" && (r = "/");
			let l = c === "__root__" ? "/" : r === void 0 ? this.parentRoute.fullPath : a(this.parentRoute.fullPath + "/" + r);
			this._path = r, this._id = c, this._fullPath = l, this._to = o(l);
		}, this.addChildren = (e) => this._addFileChildren(e), this._addFileChildren = (e) => (Array.isArray(e) && (this.children = e), typeof e == "object" && e && (this.children = Object.values(e)), this), this._addFileTypes = () => this, this.updateLoader = (e) => (Object.assign(this.options, e), this), this.update = (e) => (Object.assign(this.options, e), this), this.lazy = (e) => (this.lazyFn = e, this), this.redirect = (e) => i({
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
	return n({
		from: e.from,
		strict: e.strict,
		structuralSharing: e.structuralSharing,
		select: (t) => e.select ? e.select(t.loaderData) : t.loaderData
	});
}
// ../../node_modules/@tanstack/react-router/dist/esm/useLoaderDeps.js
function C(e) {
	let { select: t, ...r } = e;
	return n({
		...r,
		select: (e) => t ? t(e.loaderDeps) : e.loaderDeps
	});
}
// ../../node_modules/@tanstack/react-router/dist/esm/useParams.js
function w(e) {
	return n({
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
	return n({
		from: e.from,
		strict: e.strict,
		shouldThrow: e.shouldThrow,
		structuralSharing: e.structuralSharing,
		select: (t) => e.select ? e.select(t.search) : t.search
	});
}
// ../../node_modules/@tanstack/react-router/dist/esm/useRouteContext.js
function E(e) {
	return n({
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
function k(e, t, n, r) {
	let i = l(e.pathname, r), a = l(t.pathname, r);
	return (n?.exact ? i !== a : !i.startsWith(a) || i.length !== a.length && i[a.length] !== "/") || (n?.includeSearch ?? !0) && !f(e.search, t.search, !n?.exact, n?.explicitUndefined) ? !1 : !n?.includeHash || e.hash === t.hash;
}
function A(n, r, i) {
	let a = h(), o = _.useRef(null), s = _.useCallback((e) => {
		if (o.current = e, typeof r == "function") return r(e);
		r && (r.current = e);
	}, [r]), { activeOptions: l, to: u, preload: d, preloadDelay: f, disabled: p, target: m, onClick: g, onBlur: v, onFocus: y, onMouseEnter: b, onMouseLeave: x, onTouchStart: S } = n, [C, w, T] = D(n.search, n.params, l), E = _.useContext(e), A = (a.stores._linkScopes ??= {})[E] ??= t(a, E), [j, M, N] = _.useMemo(() => {
		let e = function(e, t) {
			let n = typeof e == "string" && c(e);
			if (n) return t.has(n) ? e : (process.env.NODE_ENV !== "production" && console.warn(`Blocked Link with dangerous protocol: ${e}`), null);
		}(u, a.protocolAllowlist);
		if (e !== void 0) {
			let t = [e ?? void 0];
			return [n, () => t];
		}
		let t = { ...n }, r, i, o, s = () => {
			let e = A[0]();
			if (e !== r) {
				t._fromLocation = e;
				let n = a.buildLocation(t), o = R(n, a, p), s = p || o && !c(o) ? k(e, n, T, a.basepath) : void 0;
				i && i[0] === o && i[1] === s || (i = [o, s]), r = e;
			}
			return i;
		};
		return [
			t,
			s,
			T?.includeHash && (() => {
				let e = s();
				return e[1] ? o ??= [e[0], !1] : e;
			})
		];
	}, [
		a,
		A,
		n.from,
		n.hash,
		n.href,
		u,
		C,
		w,
		n.state,
		n.mask,
		n.unsafeRelative,
		T,
		p
	]), [z, B] = _.useSyncExternalStore(A[1], M, N || M), V = B === void 0 && z, H = p || z === void 0, U = _.useRef(!1), W = n.reloadDocument || V || H ? !1 : d ?? a.options.defaultPreload, G = f ?? a.options.defaultPreloadDelay ?? 0, K = _.useCallback((e) => {
		let t = e?.isIntersecting;
		t ?? W === "intent" ? G ? o.t ??= setTimeout(() => {
			o.t = void 0, O(a, j);
		}, G) : O(a, j) : t === !1 && I(o);
	}, [
		a,
		j,
		o,
		W,
		G
	]);
	_.useEffect(() => {
		if (!W) return;
		W === "render" && !U.current && (U.current = !0, O(a, j));
		let e = !0, t;
		return W === "viewport" && o.current && typeof IntersectionObserver == "function" && (t = new IntersectionObserver((t) => {
			e && K(t.pop());
		}, { rootMargin: "100px" })).observe(o.current), () => {
			e = !1, t?.disconnect(), I(o);
		};
	}, [
		a,
		j,
		W,
		K,
		o
	]);
	let q = P(n, i);
	if (q.ref = r ? s : o, V) return q.href = V, q;
	let J = (e) => {
		let t = m ?? e.currentTarget.getAttribute("target");
		H || e.metaKey || e.altKey || e.ctrlKey || e.shiftKey || e.defaultPrevented || t && t !== "_self" || e.button !== 0 || (e.preventDefault(), I(o), a.navigate({
			...n,
			_fromLocation: j._fromLocation
		}));
	}, Y = () => {
		W === "intent" && O(a, j);
	}, X = () => {
		W === "intent" && I(o);
	};
	return q.onClick = L(g, J), q.onBlur = L(v, X), q.onFocus = L(y, K), q.onMouseEnter = L(b, K), q.onMouseLeave = L(x, X), q.onTouchStart = L(S, Y), F(q, n, B, z, H, i);
}
var j = {}, M = { className: "active" }, N = /* @__PURE__ */ new Set([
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
function P(e, t) {
	let n = {};
	for (let r in e) N.has(r) || r === "type" && t !== void 0 || r === "disabled" && t === "a" || (n[r] = e[r]);
	return n;
}
function F(e, t, n, r, i, a) {
	let { activeProps: o, inactiveProps: s, className: c, style: l, target: d } = t, f = u(n ? o : s, {}) ?? (n ? M : j);
	Object.assign(e, f), e.href = r, a !== "a" && (e.disabled = i), e.target = d;
	let p = f.style;
	(l || p) && (e.style = l && p ? {
		...l,
		...p
	} : l || p);
	let m = f.className;
	return (c || m) && (e.className = c ? m ? `${c} ${m}` : c : m), i && (e.role = "link", e["aria-disabled"] = !0), n && (e["data-status"] = "active", e["aria-current"] = "page"), e;
}
var I = (e) => {
	clearTimeout(e.t), e.t = void 0;
}, L = (e, t) => e ? (n) => n.defaultPrevented || (e(n), n.defaultPrevented || t(n)) : t;
function R(e, t, n) {
	if (n) return;
	let i = e.maskedLocation ?? e, a = i.external ? i.publicHref : t.history.createHref(i.publicHref) || "/";
	if ((i.external || a !== i.publicHref) && r(a, t.protocolAllowlist)) process.env.NODE_ENV !== "production" && console.warn(`Blocked Link with dangerous protocol: ${a}`);
	else return a;
}
var z = _.memo(_.forwardRef((e, t) => {
	let n = e._asChild || "a", r = A(e, t, n), i = typeof e.children == "function" ? e.children({ isActive: r["data-status"] === "active" }) : e.children;
	return _.createElement(n, r, i);
}), function(e, t) {
	let n = 0;
	for (let r in t) if (n++, e[r] !== t[r] && (!N.has(r) || !f(e[r], t[r], !1, !0))) return !1;
	for (let t in e) n--;
	return n === 0;
}), B = class extends b {
	constructor(e) {
		super(e), this.useMatch = (e) => n({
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
		}), this.useNavigate = () => m({ from: this.fullPath }), this.Link = g.forwardRef((e, t) => /* @__PURE__ */ v(z, {
			ref: t,
			from: this.fullPath,
			...e
		}));
	}
}, V = class extends x {
	constructor(e) {
		super(e), this.useMatch = (e) => n({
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
		}), this.useNavigate = () => m({ from: this.fullPath }), this.Link = g.forwardRef((e, t) => /* @__PURE__ */ v(z, {
			ref: t,
			from: this.fullPath,
			...e
		}));
	}
};
function H(e) {
	return new V(e);
}
// ../../node_modules/@tanstack/react-router/dist/esm/fileRoute.js
function U(e) {
	return (e) => {
		let t = function(e) {
			return new B(e);
		}(e);
		return t.isRoot = !1, t;
	};
}
export { w as i, H as n, T as r, U as t };
