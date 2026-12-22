/* CASHIER_CORE_CRYPTO_SELECT=0 */
import { $ as e, A as t, B as n, Bt as r, Ct as i, E as a, G as o, H as s, I as c, J as l, Jt as u, K as d, M as f, N as p, O as m, P as h, Q as g, Qt as _, R as v, St as y, T as b, V as x, W as S, X as C, Xt as w, Y as T, Yt as E, Z as D, Zt as O, _n as k, _t as ee, a as A, an as j, at as M, c as te, ct as N, d as P, dn as F, dt as ne, en as I, et as L, f as re, fn as ie, ft as R, g as ae, gn as z, h as oe, hn as se, ht as ce, i as le, it as ue, j as de, k as fe, kt as pe, l as me, lt as he, m as ge, mn as _e, mt as et, n as tt, nt, ot as rt, p as it, pn as at, pt as ot, q as st, qt as ct, r as lt, rt as ut, st as dt, t as ft, tt as pt, u as B, ut as mt, v as ht, vn as gt, vt as _t, w as en, x as tn, y as nn, yn as rn, z as an } from "./CSPContext-jfok9xnc.js";
import { $r as on, Ai as V, An as sn, B as cn, Bi as ln, Bn as un, Ci as dn, Cn as fn, Ct as H, Dr as U, Dt as pn, Er as mn, Gr as hn, Hr as gn, Ht as _n, Ir as er, Jt as tr, Kt as nr, Li as rr, Lr as ir, Mi as ar, Ni as or, Oi as sr, On as W, Pi as cr, Pr as lr, Q as ur, Qr as dr, Qt as fr, R as pr, Ri as mr, Rr as hr, Si as gr, Sr as _r, Ti as G, Tn as K, Tr as ei, U as ti, Un as ni, V as q, Wn as ri, Xr as ii, Yr as J, Z as ai, Zr as oi, Zt as si, an as ci, bn as li, bt as ui, ci as di, di as fi, dt as pi, en as mi, fr as hi, ft as gi, gt as _i, hi as ea, ht as ta, i as Y, jn as na, ki as ra, kn as ia, kr as aa, li as oa, ni as sa, oi as ca, pi as la, qr as ua, r as da, si as fa, sn as pa, tn as ma, ui as ha, wi as X, xi as ga, xn as _a, z as eo, zi as to } from "./useCopyToClipboard-BWwe7RKP.js";
import * as Z from "react";
import { Fragment as no, createElement as ro, forwardRef as io, isValidElement as ao, useCallback as oo, useEffect as so, useId as co, useLayoutEffect as lo, useMemo as uo, useRef as fo, useState as po } from "react";
import { Fragment as mo, jsx as Q, jsxs as ho } from "react/jsx-runtime";
import * as go from "react-dom";
import { flushSync as _o } from "react-dom";
// ../../node_modules/@base-ui/react/floating-ui-react/hooks/useFloatingRootContext.mjs
function es(e) {
	let { open: t = !1, onOpenChange: n, elements: r = {} } = e, i = dn(), a = ui() != null;
	if (process.env.NODE_ENV !== "production") {
		let e = r.reference;
		e && !ir(e) && console.error("Cannot pass a virtual element to the `elements.reference` option,", "as it must be a real DOM element. Use `context.setPositionReference()`", "instead.");
	}
	let o = mr(() => new pi({
		open: t,
		transitionStatus: void 0,
		onOpenChange: n,
		referenceElement: r.reference ?? null,
		floatingElement: r.floating ?? null,
		triggerElements: new ai(),
		floatingId: i,
		syncOnly: !1,
		nested: a
	})).current;
	return X(() => {
		let e = {
			open: t,
			floatingId: i
		};
		r.reference !== void 0 && (e.referenceElement = r.reference, e.domReferenceElement = ir(r.reference) ? r.reference : null), r.floating !== void 0 && (e.floatingElement = r.floating), o.update(e);
	}, [
		t,
		i,
		r.reference,
		r.floating,
		o
	]), o.context.onOpenChange = n, o.context.nested = a, o;
}
// ../ui-foundation/src/lib/ChoiceFieldShell.tsx
function ts({ compact: e, disabled: t, invalid: n, open: r, grouped: a, ghost: o, className: s }) {
	let c = e ? et : ot;
	return o && !n && !a ? ra(mt, ue, c, "group min-h-8 min-w-0 max-w-full rounded-[var(--pc-radius-button)] border-0 bg-transparent", i, t ? "cursor-not-allowed opacity-50" : [
		"[--pc-internal-control-rest-surface:transparent]",
		"[--pc-internal-control-ink:var(--pc-color-input-foreground,var(--pc-resolved-theme-foreground))]",
		"[--pc-color-control-background-hover:var(--pc-color-button-background-hover,var(--pc-context-control-hover,var(--pc-resolved-control-hover-surface,var(--pc-palette-inset-background))))]",
		"[--pc-color-control-background-active:var(--pc-color-button-background-active,var(--pc-context-control-pressed,var(--pc-resolved-control-pressed-surface,var(--pc-palette-strong-selection-background))))]",
		"not-active:hover:bg-[var(--pc-color-control-background-hover)] active:bg-[var(--pc-color-control-background-active)]",
		"not-active:hover:[&_:is(button[role=combobox],select)]:text-[var(--pc-color-button-foreground-hover,var(--pc-color-button-foreground,var(--pc-resolved-control-hover-ink,var(--pc-internal-control-ink))))]",
		"active:[&_:is(button[role=combobox],select)]:text-[var(--pc-color-button-foreground-active,var(--pc-color-button-foreground,var(--pc-resolved-control-pressed-ink,var(--pc-internal-control-ink))))]"
	], s) : ra(mt, ue, "group min-w-0 max-w-full", a ? "min-h-full border-0 bg-transparent px-0 shadow-none" : [
		R,
		c,
		n ? dt : N,
		r && !t && !n && ["[box-shadow:0_0_0_var(--pc-size-input-focus-ring,3px)_var(--pc-color-input-focus-ring,var(--pc-color-input-focus-border,var(--pc-palette-input-focus-border,var(--pc-resolved-theme-foreground))))]", "border-[var(--pc-color-input-focus-border,var(--pc-palette-input-focus-border,var(--pc-color-input-focus-ring,var(--pc-resolved-theme-foreground))))]"]
	], s);
}
function ns(e, t) {
	return ra(ee, _t, e && "text-[var(--pc-color-input-error-foreground,var(--pc-internal-cashier-field-error-fallback,var(--pc-resolved-theme-foreground)))]", t);
}
function rs({ open: e, spinOnGroupFocus: t }) {
	return /* @__PURE__ */ Q("span", {
		"data-pc-ui": "",
		"data-slot": "choice-field-chevron",
		className: "inline-flex shrink-0",
		children: /* @__PURE__ */ Q(en, { className: m({
			isOpen: e,
			spinOnGroupFocus: t
		}) })
	});
}
// ../ui-foundation/src/lib/useScrollEdgeFade.ts
var is = 16, as = .82;
function os(e, t) {
	return e <= .5 ? 1 : 1 - as * Math.min(1, e / Math.min(t, is));
}
function ss(e, t, { headerRef: n, documentOffset: r = 0, enabled: i = !0, observeViewportChildren: a } = {}) {
	lo(() => {
		if (!i) return;
		let r = e.current, o = t.current, s = n?.current, c = r?.ownerDocument.defaultView;
		if (!r || !o || !c) return;
		let l = s && o.contains(s), u, d = "", f = () => {
			u = void 0;
			let e = r.clientHeight, t = Math.max(0, r.scrollHeight - e), n = Math.max(0, Math.min(r.scrollTop, t)), i = t - n, a = n, c = 0;
			if (s && e > 0) {
				let t = s.getBoundingClientRect();
				if (t.height > 0) {
					let n = r.getBoundingClientRect(), i = n.height / r.offsetHeight || 1, s = (t.bottom - n.top) / i;
					c = Math.max(0, Math.min(e, s - r.clientTop));
					let u = o.getBoundingClientRect().top, d = l ? t.top : t.bottom;
					a = Math.max(0, (d - u) / i);
				}
			}
			let f = os(a, a + i), p = os(i, t), m = t > 0 && e > c && (f < 1 || p < 1), h = m ? `${String(c)} ${String(f)} ${String(p)}` : "";
			h !== d && (d = h, r.toggleAttribute("data-scroll-edge-fade", m), m && (r.style.setProperty("--pc-scroll-edge-inset", `${String(c)}px`), r.style.setProperty("--pc-scroll-edge-leading", String(f)), r.style.setProperty("--pc-scroll-edge-trailing", String(p))));
		}, p = () => {
			u ??= c.requestAnimationFrame(f);
		};
		f(), r.addEventListener("scroll", p, { passive: !0 });
		let m = typeof ResizeObserver == "function" ? new ResizeObserver(p) : void 0;
		if (m?.observe(r), m?.observe(o), s && m?.observe(s), a && m) for (let e of Array.from(r.children)) e !== o && e !== s && m.observe(e);
		return m || c.addEventListener("resize", p), () => {
			r.removeEventListener("scroll", p), m?.disconnect(), m || c.removeEventListener("resize", p), u !== void 0 && c.cancelAnimationFrame(u), r.removeAttribute("data-scroll-edge-fade");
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
		r,
		i,
		a
	]);
}
// ../../node_modules/@base-ui/utils/useOnFirstRender.mjs
function cs(e) {
	let t = Z.useRef(!0);
	t.current && (t.current = !1, e());
}
// ../../node_modules/@base-ui/react/floating-ui-react/hooks/gridNavigation.mjs
function ls(e, t, n, r, i, a, o, s, c, l = 2) {
	let u = _n(n.current, {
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
	return nr(n.current, u) ? void 0 : u;
}
// ../../node_modules/@base-ui/react/combobox/root/ComboboxRootContext.mjs
var us = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (us.displayName = "ComboboxRootContext");
var ds = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (ds.displayName = "ComboboxFloatingContext");
var fs = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (fs.displayName = "ComboboxDerivedItemsContext");
var ps = /*#__PURE__*/ Z.createContext(!1);
process.env.NODE_ENV !== "production" && (ps.displayName = "ComboboxHasItemsContext");
var ms = /*#__PURE__*/ Z.createContext("");
process.env.NODE_ENV !== "production" && (ms.displayName = "ComboboxInputValueContext");
function hs() {
	let e = Z.useContext(us);
	if (!e) throw Error(process.env.NODE_ENV === "production" ? to(22) : "Base UI: ComboboxRootContext is missing. Combobox parts must be placed within <Combobox.Root>.");
	return e;
}
function gs() {
	let e = Z.useContext(ds);
	if (!e) throw Error(process.env.NODE_ENV === "production" ? to(23) : "Base UI: ComboboxFloatingContext is missing. Combobox parts must be placed within <Combobox.Root>.");
	return e;
}
function _s() {
	let e = Z.useContext(fs);
	if (!e) throw Error(process.env.NODE_ENV === "production" ? to(24) : "Base UI: ComboboxItemsContext is missing. Combobox parts must be placed within <Combobox.Root>.");
	return e;
}
function ec() {
	return Z.useContext(ms);
}
// ../../node_modules/@base-ui/utils/areArraysEqual.mjs
function tc(e, t, n = Object.is) {
	let { length: r } = e;
	if (r !== t.length) return !1;
	for (let i = 0; i < r; i += 1) if (!n(e[i], t[i])) return !1;
	return !0;
}
// ../../node_modules/@base-ui/react/internals/itemEquality.mjs
var nc = (e, t) => Object.is(e, t);
function rc(e, t, n) {
	return e == null || t == null ? Object.is(e, t) : n(e, t);
}
function ic(e, t, n) {
	return Array.isArray(e) && Array.isArray(t) ? !tc(e, t, (e, t) => rc(e, t, n)) : e !== t;
}
function ac(e, t, n) {
	return e ? e.some((e) => e !== void 0 && rc(t, e, n)) : !1;
}
function oc(e, t, n) {
	return e ? e.findIndex((e) => e !== void 0 && rc(e, t, n)) : -1;
}
function sc(e, t) {
	if (t !== nc) return (n) => ac(e, n, t);
	let n = new Set(e);
	return n.delete(void 0), (t) => n.has(t) && (t !== 0 || e.some((e) => Object.is(t, e)));
}
function cc(e, t, n, r) {
	let i = r && Array.isArray(t) ? e.findIndex(sc(t, n)) : oc(e, t, n);
	return i === -1 ? null : i;
}
function lc(e, t, n, r, i, a) {
	return ac(r, t, i) ? a != null && e > a && ac(r, n[a], i) ? a : e : e === a ? cc(n, r, i, !0) : a;
}
function uc(e, t, n) {
	return e.filter((e) => !rc(t, e, n));
}
function dc(e) {
	var t = e?.[0];
	return typeof t == "object" && !!t && Array.isArray(t.items);
}
function fc(e) {
	return dc(e) ? e.flatMap((e) => e.items) : e;
}
function pc(e) {
	if (!Array.isArray(e)) return e != null && "null" in e;
	let t = e;
	if (dc(t)) {
		for (let e of t) for (let t of e.items) if (t && t.value == null && t.label != null) return !0;
		return !1;
	}
	for (let e of t) if (e && e.value == null && e.label != null) return !0;
	return !1;
}
function mc(e, t) {
	if (t && e != null) return t(e) ?? "";
	if (e && typeof e == "object") {
		if ("label" in e && e.label != null) return String(e.label);
		if ("value" in e) return String(e.value);
	}
	return nn(e);
}
function hc(e, t) {
	return t && e != null ? t(e) ?? "" : e && typeof e == "object" && "value" in e && "label" in e ? nn(e.value) : nn(e);
}
// ../../node_modules/@base-ui/react/combobox/store.mjs
var gc = {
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
	hasNullItemLabel: (e, t) => t ? pc(e.items) : !1,
	open: (e) => e.open,
	mounted: (e) => e.mounted,
	forceMounted: (e) => e.forceMounted,
	inline: (e) => e.inline,
	activeIndex: (e) => e.activeIndex,
	selectedIndex: (e) => e.selectedIndex,
	isActive: (e, t) => e.activeIndex === t,
	isSelected: (e, t) => {
		let n = e.isItemEqualToValue, r = e.selectedValue;
		return Array.isArray(r) ? r.some((e) => rc(t, e, n)) : rc(t, r, n);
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
};
// ../../node_modules/@base-ui/react/combobox/root/utils/index.mjs
function _c(e) {
	return e == null ? void 0 : `${e}-popup`;
}
// ../../node_modules/@base-ui/utils/stringifyLocale.mjs
function el(e) {
	return Array.isArray(e) ? e.map((e) => el(e)).join(",") : e == null ? "" : String(e);
}
// ../../node_modules/@base-ui/react/internals/filter.mjs
var tl = /* @__PURE__ */ new Map(), nl = function(e = {}) {
	let t = {
		usage: "search",
		sensitivity: "base",
		ignorePunctuation: !0,
		...e
	}, n = `${el(e.locale)}|${JSON.stringify(t)}`, r = tl.get(n);
	if (r) return r;
	let i = new Intl.Collator(e.locale, t), a = {
		contains(e, t, n) {
			if (!t) return !0;
			let r = mc(e, n);
			for (let e = 0; e <= r.length - t.length; e += 1) if (i.compare(r.slice(e, e + t.length), t) === 0) return !0;
			return !1;
		},
		startsWith(e, t, n) {
			if (!t) return !0;
			let r = mc(e, n);
			return i.compare(r.slice(0, t.length), t) === 0;
		},
		endsWith(e, t, n) {
			if (!t) return !0;
			let r = mc(e, n), a = t.length;
			return r.length >= a && i.compare(r.slice(r.length - a), t) === 0;
		}
	};
	return tl.set(n, a), a;
}, rl = Symbol("none"), il = {
	value: rl,
	index: -1
};
// ../../node_modules/@base-ui/react/combobox/items/itemCollection.mjs
function al(e, t, n) {
	let r = e.get(t);
	if (r !== void 0 || n === nc) return r;
	for (let [r, i] of e) if (rc(r, t, n)) return i;
}
// ../../node_modules/@base-ui/react/combobox/root/AriaCombobox.mjs
function ol(e) {
	let { id: t, onOpenChangeComplete: n, defaultSelectedValue: r = null, selectedValue: i, onSelectedValueChange: a, defaultInputValue: o, inputValue: s, open: c, defaultOpen: l = !1, selectionMode: u, onItemHighlighted: d, name: f, form: p, disabled: m = !1, readOnly: h = !1, required: g = !1, inputRef: _, grid: v = !1, items: y, filteredItems: b, filter: x, filterQuery: S, openOnInputClick: C = !0, autoHighlight: T = !1, keepHighlight: E = !1, highlightItemOnHover: D = !0, loopFocus: k = !0, itemToStringLabel: ee, itemToStringValue: A, isItemEqualToValue: j = nc, virtualized: M = !1, inline: N = !1, fillInputOnItemPress: F = !0, modal: ne = !1, limit: I = -1, autoComplete: L = "list", formAutoComplete: ie, locale: R, submitOnItemClick: ae = !1 } = e, { clearErrors: z } = P(), { setDirty: ce, validityData: le, setFilled: ue, name: de, disabled: fe, setTouched: pe, setFocused: he, validationMode: ge, validation: et } = oe(), tt = ti(), nt = me({ id: t }), rt = nl({ locale: R }), it = Array.isArray(y) ? null : y;
	if (it && typeof it.label != "function") throw Error(process.env.NODE_ENV === "production" ? to(100) : "Base UI: the `items` prop received an object that is not a collection, so its items cannot be read. Pass an array of items, an array of groups with items, or the result of `createItems()`. See https://base-ui.com/react/components/combobox#createitems");
	let at = it ? it.data : y, ot = it?.value, st = ot ? void 0 : at, ct = Z.useMemo(() => {
		if (!b || !ot) return;
		let e = fc(b), t = e.map(ot), n;
		return {
			values: t,
			findItem(r, i) {
				if (!n) {
					n = /* @__PURE__ */ new Map();
					for (let r = 0; r < t.length; r += 1) n.has(t[r]) || n.set(t[r], e[r]);
				}
				return al(n, r, i);
			}
		};
	}, [b, ot]), lt = Z.useMemo(() => it ? (e) => it.label(e, j, (e) => {
		let t = ct?.findItem(e, j);
		return t == null ? mc(e, ee) : it.itemLabel(t);
	}) : ee, [
		it,
		ee,
		ct,
		j
	]), ut = Z.useMemo(() => it ? Object.assign((e) => it.itemLabel(e), { selected: (e) => mc(e, lt) }) : ee, [
		it,
		lt,
		ee
	]);
	function dt(e) {
		return mc(e, lt);
	}
	let [ft, pt] = Z.useState(!1), [B, mt] = Z.useState(null), ht = Z.useRef(B), gt = Z.useRef([]), _t = Z.useRef([]), en = Z.useRef(null), tn = Z.useRef(null), nn = Z.useRef(null), an = Z.useRef(null), on = Z.useRef(null), V = Z.useRef(!0), sn = Z.useRef(!1), cn = Z.useRef(null), un = Z.useRef(null), dn = Z.useRef(null), fn = Z.useRef(il), H = Z.useRef(null), U = Z.useRef([]), pn = Z.useRef(null), mn = fe || m, gn = de ?? f, _n = u === "multiple", er = u === "single", tr = s !== void 0 || o !== void 0, nr = at !== void 0, ir = b !== void 0, sr;
	sr = T === "always" ? "always" : T ? "input-change" : !1;
	let [W, dr] = rn({
		controlled: i,
		default: _n ? r ?? ar : r,
		name: "Combobox",
		state: "selectedValue"
	}), pr = Z.useMemo(() => x === null ? () => !0 : x === void 0 ? function(e, t) {
		return (n, r) => n != null && e.contains(n, r, t);
	}(rt, ut) : x, [
		x,
		rt,
		ut
	]), gr = mr(() => tr ? o ?? "" : er ? dt(W) : "").current, [K, ni] = rn({
		controlled: s,
		default: gr,
		name: "Combobox",
		state: "inputValue"
	}), [q, ri] = rn({
		controlled: c,
		default: l,
		name: "Combobox",
		state: "open"
	}), ai = dc(at), oi = !q && B !== null ? B : String(K).trim(), ci = er ? dt(W) : "", ui = er && !ft && oi !== "" && ci.length === oi.length && rt.contains(ci, oi), fi = ui ? "" : S ?? oi, pi = nr && ir && ui && (!it || it.hasValue(W, j)), mi = Z.useMemo(() => at ? fc(at) : ar, [at]), hi = Z.useMemo(() => {
		if (b && !pi) return b;
		if (!at) return ar;
		if (ai) {
			let e = at, t = [], n = 0;
			for (let r of e) {
				if (I > -1 && n >= I) break;
				let e = I > -1 ? I - n : 1e400, i = fi === "" ? r.items.slice(0, e) : [];
				if (fi !== "") for (let t of r.items) {
					if (i.length >= e) break;
					pr(t, fi, ut) && i.push(t);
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
		if (fi === "") return I > -1 ? mi.slice(0, I) : mi;
		let e = [];
		for (let t of mi) {
			if (I > -1 && e.length >= I) break;
			pr(t, fi, ut) && e.push(t);
		}
		return e;
	}, [
		b,
		pi,
		at,
		ai,
		fi,
		I,
		pr,
		ut,
		mi
	]), ta = Z.useMemo(() => {
		if (ct && hi === b) return ct.values;
		let e = fc(hi);
		return ot ? e.map((e) => ot(e)) : e;
	}, [
		hi,
		b,
		ct,
		ot
	]), Y = mr(() => {
		let e = null;
		return N && q && nr && u !== "none" && (e = cc(ta, W, j, _n)), new gi({
			id: nt,
			labelId: void 0,
			selectedValue: W,
			open: q,
			items: st,
			selectionMode: u,
			name: gn,
			form: p,
			disabled: mn,
			readOnly: h,
			required: g,
			grid: v,
			virtualized: M,
			openOnInputClick: C,
			itemToStringLabel: lt,
			isItemEqualToValue: j,
			modal: ne,
			autoHighlight: sr,
			submitOnItemClick: ae,
			hasInputValue: tr,
			mounted: !1,
			forceMounted: !1,
			transitionStatus: "idle",
			inline: N,
			activeIndex: null,
			selectedIndex: e,
			popupProps: {},
			listProps: {},
			inputProps: {},
			triggerProps: {},
			itemProps: or,
			positionerElement: null,
			listElement: null,
			popupId: void 0,
			triggerElement: null,
			inputElement: null,
			inputGroupElement: null,
			popupSide: null,
			openMethod: null,
			inputInsidePopup: !0,
			inputOwnsFormValue: u === "none"
		}, {
			onOpenChangeComplete: cr,
			setOpen: cr,
			setInputValue: cr,
			setSelectedValue: cr,
			setIndices: cr,
			handleSelection: cr,
			forceMount: cr,
			requestSubmit: cr,
			listRef: gt,
			labelsRef: _t,
			popupRef: en,
			emptyRef: on,
			inputRef: tn,
			startDismissRef: nn,
			endDismissRef: an,
			keyboardActiveRef: V,
			chipsContainerRef: cn,
			clearRef: un,
			valuesRef: U,
			pointerDownItemRef: pn,
			selectionEventRef: dn
		}, gc);
	}).current, na = u === "none" ? K : W, ra = Z.useMemo(() => u === "none" ? na : Array.isArray(W) ? W.map((e) => hc(e, A)) : hc(W, A), [
		na,
		A,
		u,
		W
	]), ia = G(d), aa = G(n), sa = Y.useState("activeIndex"), ua = Y.useState("selectedIndex"), da = Y.useState("positionerElement"), pa = Y.useState("listElement"), ma = Y.useState("triggerElement"), ga = Y.useState("inputElement"), eo = Y.useState("inputGroupElement"), no = Y.useState("inline"), ro = Y.useState("inputInsidePopup"), io = Y.useState("inputOwnsFormValue"), ao = er && !ro && K === ci, oo = ei(ma), { mounted: so, setMounted: co, transitionStatus: lo } = hn(q), { openMethod: uo, triggerProps: fo } = w(q), po = G(() => ra);
	re(ro ? oo : tn, nt, na, po, !mn, f);
	let mo = G(() => {
		at ? _t.current = ta.map(dt) : Y.set("forceMounted", !0);
	}), go = G((e, t, n) => {
		if (t === -1) {
			if (fn.current === il) return;
			fn.current = il;
		} else fn.current = {
			value: e,
			index: t
		};
		ia(e, ii(n, void 0, { index: t }));
	}), _o = G((e) => {
		let t = {};
		e.activeIndex !== void 0 && (t.activeIndex = e.activeIndex), e.selectedIndex !== void 0 && (t.selectedIndex = e.selectedIndex), Y.update(t);
		let n = e.activeIndex;
		if (n === void 0) return;
		let r = e.type || "none";
		n === null ? go(void 0, -1, r) : go(U.current[n], n, r);
	}), ts = G((t, n) => {
		if (e.onInputValueChange?.(t, n), !n.isCanceled) {
			if (sn.current = n.reason === fa, n.reason === "input-change") {
				q && B !== null && mt(null);
				let e = n.event, r = e.inputType;
				if (e.type === "compositionend" || r != null && r !== "" && r !== "insertReplacementText") {
					let e = t.trim() !== "";
					e && pt(!0), H.current = { hasQuery: e };
					let n = Y.state.listElement;
					if (!Y.state.virtualized && n) {
						let e = en.current;
						for (let t of lr(n.firstElementChild ?? n)) {
							if (!hr(t) || (e ? !li(e, t) : t.getAttribute("role") === "dialog")) break;
							if (te(t)) {
								t.scrollTop = 0;
								break;
							}
						}
					}
					e && sr && Y.state.activeIndex == null && (q || no) && Y.set("activeIndex", 0);
				}
			} else n.reason === "input-clear" && t === "" && Y.state.inputInsidePopup && (H.current = {
				hasQuery: !1,
				selection: !0
			});
			ni(t);
		}
	}), ns = G((e) => {
		let t = !e && ro && !no && K !== "" && (String(K).trim() === B || K === ci);
		!e && (t || K === "" || ao) && pt(!1), mt(null), t && ts("", J(fa));
	}), rs = G((t, n) => {
		if (q !== t && (n.reason === "escape-key" && nr && ta.length === 0 && !on.current && n.allowPropagation(), e.onOpenChange?.(t, n), !n.isCanceled && (t && B !== null && ns(n.reason === ca), !t && ft && (er ? (no || mt(oi), oi === "" && pt(!1)) : _n && (no || mt(oi), ro && _o({ activeIndex: null }), !ro || no) && ts("", J(fa, n.event, void 0, { isItemPress: n.reason === oa }))), ri(t), !t && ro && (n.reason === "focus-out" || n.reason === "outside-press") && (pe(!0), he(!1), ge === "onBlur")))) {
			let e = u === "none" ? K : W;
			et.commit(e);
		}
	}), is = G((e, t) => {
		a?.(e, t), t.isCanceled || (dr(e), (u === "none" && en.current && F || er && !Y.state.inputInsidePopup) && ts(dt(e), J(t.reason, t.event)));
	}), as = G((e, t) => {
		let n = _a(e), r = dn.current ?? e;
		dn.current = null;
		let i = J(oa, r), a = n?.closest("a")?.getAttribute("href");
		if (a) a.startsWith("#") && rs(!1, i);
		else if (_n) {
			let e = Array.isArray(W) ? W : [], n = ac(e, t, j), r = n ? uc(e, t, j) : [...e, t];
			if (is(r, i), i.isCanceled || !(tn.current && tn.current.value.trim() !== "")) return;
			if (Y.state.inputInsidePopup) {
				ts("", J(fa, i.event, void 0, { isItemPress: !0 }));
				let e = H.current;
				e && !n && (e.toggledValue = t);
			} else rs(!1, i);
		} else {
			if (is(t, i), i.isCanceled) return;
			rs(!1, i);
		}
	}), os = G(() => {
		let e = et.inputRef.current?.form ?? Y.state.inputElement?.form;
		e && typeof e.requestSubmit == "function" && e.requestSubmit();
	}), ss = G(() => {
		if (co(!1), aa?.(!1), pt(!1), mt(null), _o(u === "none" ? {
			activeIndex: null,
			selectedIndex: null
		} : { activeIndex: null }), _n && tn.current && tn.current.value !== "" && !sn.current && ts("", J(fa)), er) {
			if (Y.state.inputInsidePopup) tn.current && tn.current.value !== "" && ts("", J(fa));
			else {
				let e = dt(W);
				tn.current && tn.current.value !== e && ts(e, J(e === "" ? fa : la));
			}
		}
	}), hs = Z.useMemo(() => no && da ? { current: da.closest("[role=\"dialog\"]") } : en, [no, da]);
	_r({
		enabled: !e.actionsRef,
		open: q,
		ref: hs,
		onComplete() {
			q || ss();
		}
	}), Z.useImperativeHandle(e.actionsRef, () => ({ unmount: ss }), [ss]), X(function() {
		let e = ht.current !== null && B === null;
		if (ht.current = B, q && (!e || !nr) || (q || (pn.current = null), u === "none")) return;
		let t = nr ? ta : U.current;
		_o({ selectedIndex: cc(t, W, j, _n) });
	}, [
		q,
		B,
		W,
		u,
		_n,
		nr,
		ta,
		j,
		_o
	]), X(() => {
		at && (U.current = ta, gt.current.length = ta.length);
	}, [at, ta]), X(() => {
		let e = H.current;
		if (e) {
			let t = q || no || Y.state.positionerElement?.hidden === !1;
			if (e.hasQuery) sr && t && Y.set("activeIndex", 0), H.current = null;
			else if (String(K).trim() === "" && (H.current = null, t)) {
				let t = e.selection;
				sr === "always" && !t && Y.state.selectionMode === "none" && Y.set("activeIndex", 0), queueMicrotask(() => {
					if (!Y.state.open && !Y.state.inline || tn.current && tn.current.value.trim() !== "") return;
					let n = Y.state.selectedValue, r = Y.state.selectionMode === "multiple";
					if (r && Array.isArray(n) ? n.length > 0 : Y.state.selectionMode !== "none" && n != null) {
						let t = nr || ir ? ta : U.current, i = oc(t, e.toggledValue, Y.state.isItemEqualToValue);
						Y.set("activeIndex", i === -1 ? cc(t, n, Y.state.isItemEqualToValue, r) : i);
					} else t ? Y.set("activeIndex", null) : sr === "always" && Y.set("activeIndex", 0);
				});
			}
		}
		if (!q && !no) return;
		let t = nr || ir ? ta : U.current, n = Y.state.activeIndex;
		if (n == null) {
			if (sr === "always" && t.length > 0) {
				Y.set("activeIndex", 0);
				return;
			}
			go(void 0, -1, la);
			return;
		}
		if (n >= t.length) {
			go(void 0, -1, la), Y.set("activeIndex", null);
			return;
		}
		let r = t[n], i = fn.current.value, a = i !== rl && rc(r, i, Y.state.isItemEqualToValue);
		fn.current.index === n && a || go(r, n, la);
	}, [
		sa,
		sr,
		go,
		ir,
		nr,
		ta,
		no,
		q,
		Y,
		K
	]), X(() => {
		ue(u === "none" ? String(K) !== "" : _n ? Array.isArray(W) && W.length > 0 : W != null);
	}, [
		ue,
		u,
		K,
		W,
		_n
	]), Z.useEffect(() => {
		nr && sr && ta.length === 0 && _o({ activeIndex: null });
	}, [
		nr,
		sr,
		ta.length,
		_o
	]);
	let gs = !1;
	function _s() {
		!gs && K !== ci && (gs = !0, ts(ci, J(la)));
	}
	function ec() {
		er && !tr && !ro && !ft && _s();
	}
	O(oi, function() {
		q && oi !== "" && oi !== String(gr) && !ao && pt(!0);
	}), O(q, function() {
		q && B !== null && ns(!1);
	}), O(W, function() {
		u !== "none" && (z(gn), ce(ic(W, le.initialValue, j)), et.change(W), er && !tr && !ro && _s());
	}), O(ci, ec), O(at, ec), O(K, function() {
		u === "none" && (z(gn), ce(K !== le.initialValue), et.change(K));
	});
	let tc = es({
		open: no ? !0 : q,
		onOpenChange: rs,
		elements: {
			reference: ro ? ma : ga,
			floating: da
		}
	}), sc = v ? "grid" : "listbox", lc = q || no, pc = lc ? "true" : "false", _c = Z.useMemo(() => {
		let e = ga?.tagName === "INPUT", t = ga == null || e, n = t || lc, r = t ? {
			autoComplete: "off",
			spellCheck: "false",
			autoCorrect: "off",
			autoCapitalize: "none"
		} : {};
		return n && (r.role = "combobox", r["aria-expanded"] = pc, r["aria-haspopup"] = sc, r["aria-controls"] = lc ? pa?.id : void 0, r["aria-autocomplete"] = h ? "none" : L), {
			reference: r,
			floating: { role: "presentation" }
		};
	}, [
		ga,
		lc,
		pc,
		sc,
		pa?.id,
		L,
		h
	]), el = se(tc, {
		enabled: !mn && C,
		event: "mousedown-only",
		toggle: !1,
		touchOpenDelay: ro ? 0 : 100,
		reason: di
	}), tl = _i(tc, {
		enabled: !mn && !no,
		outsidePressEvent: {
			mouse: "sloppy",
			touch: "intentional"
		},
		bubbles: no ? !0 : void 0,
		outsidePress(e) {
			let t = _a(e);
			return !li(ma, t) && !li(un.current, t) && !li(cn.current, t) && !li(eo, t);
		}
	}), ol = _e(tc, {
		enabled: !mn,
		id: nt,
		listRef: gt,
		activeIndex: sa,
		selectedIndex: ua,
		virtual: !0,
		loopFocus: k,
		allowEscape: k && !sr,
		focusItemOnOpen: ft || u === "none" && !sr ? !1 : "auto",
		focusItemOnHover: D,
		resetOnPointerLeave: !E,
		orientation: v ? "horizontal" : void 0,
		rtl: tt === "rtl",
		disabledIndices: ar,
		grid: v ? ls : void 0,
		onNavigate(e, t) {
			(t || q) && lo !== "ending" && _o(t ? {
				activeIndex: e,
				type: V.current ? ha : ea
			} : { activeIndex: e });
		}
	}), sl = Z.useMemo(() => ln(ol.reference, { onKeyDown(e) {
		v && Y.state.activeIndex == null && (e.key === "ArrowLeft" || e.key === "ArrowRight") && e.preventBaseUIHandler();
	} }, tl.reference, el.reference, _c.reference), [
		ol.reference,
		tl.reference,
		el.reference,
		_c.reference,
		v,
		Y
	]), cl = Z.useMemo(() => ln(ur, tl.floating), [tl.floating]), ll = Z.useMemo(() => ln(ol.floating, _c.floating), [ol.floating, _c.floating]), ul = Z.useMemo(() => {
		let e = ol.item;
		return e ? {
			...e,
			onFocus: void 0
		} : or;
	}, [ol.item]);
	Y.useContextCallback("setOpen", rs), Y.useContextCallback("setInputValue", ts), Y.useContextCallback("setSelectedValue", is), Y.useContextCallback("setIndices", _o), Y.useContextCallback("handleSelection", as), Y.useContextCallback("forceMount", mo), Y.useContextCallback("requestSubmit", os), Y.useContextCallback("onOpenChangeComplete", n), cs(() => {
		Y.update({
			inline: N,
			popupProps: cl,
			listProps: ll,
			inputProps: sl,
			triggerProps: fo,
			itemProps: ul
		});
	});
	let dl = {
		id: nt,
		selectedValue: W,
		open: q,
		mounted: so,
		transitionStatus: lo,
		items: st,
		inline: N,
		popupProps: cl,
		listProps: ll,
		inputProps: sl,
		triggerProps: fo,
		itemProps: ul,
		openMethod: uo,
		selectionMode: u,
		name: gn,
		form: p,
		disabled: mn,
		readOnly: h,
		required: g,
		grid: v,
		virtualized: M,
		openOnInputClick: C,
		itemToStringLabel: lt,
		modal: ne,
		autoHighlight: sr,
		isItemEqualToValue: j,
		submitOnItemClick: ae,
		hasInputValue: tr
	};
	X(() => {
		Y.update({
			...dl,
			inputOwnsFormValue: u === "none" && (N || !Y.state.inputInsidePopup)
		});
	}, [Y, ...Object.values(dl)]);
	let fl = rr(_, et.inputRef), pl = Z.useMemo(() => ({
		query: oi,
		hasItems: nr,
		filteredItems: hi,
		flatFilteredValues: ta
	}), [
		oi,
		nr,
		hi,
		ta
	]), ml = Z.useMemo(() => Array.isArray(na) ? "" : hc(na, A), [na, A]), hl = _n && Array.isArray(W) && W.length > 0, gl = _n || u === "none" && io ? void 0 : gn, _l = Z.useMemo(() => !_n || !Array.isArray(W) || !gn ? null : W.map((e) => {
		let t = hc(e, A);
		return /*#__PURE__*/ Q("input", {
			type: "hidden",
			form: p,
			name: gn,
			value: t,
			disabled: mn
		}, t);
	}), [
		_n,
		W,
		p,
		gn,
		A,
		mn
	]), eu = /*#__PURE__*/ ho(Z.Fragment, { children: [
		e.children,
		/*#__PURE__*/ Q("input", {
			...et.getValidationProps(mn, {
				onFocus() {
					ro ? ma?.focus() : (tn.current || ma)?.focus();
				},
				onChange(e) {
					if (e.nativeEvent.defaultPrevented || mn || h) return;
					let t = e.currentTarget.value, n = t.toLowerCase(), r = J(la, e.nativeEvent), i = () => U.current.findIndex((e) => hc(e, A).toLowerCase() === n || dt(e).toLowerCase() === n);
					er && (mo(), at && i() === -1 && Y.set("forceMounted", !0)), queueMicrotask(function() {
						if (_n) return;
						if (u === "none") {
							ts(t, r);
							return;
						}
						let e = i();
						e === -1 && (e = U.current.findIndex((e, t) => {
							let r = _t.current[t];
							return r != null && r.toLowerCase() === n;
						}));
						let a = e === -1 ? void 0 : U.current[e];
						a != null && is?.(a, r);
					});
				}
			}),
			id: nt && gl == null ? `${nt}-hidden-input` : void 0,
			form: p,
			name: gl,
			autoComplete: ie,
			disabled: mn,
			required: g && !hl,
			readOnly: h,
			value: ml,
			ref: fl,
			style: gl ? fr : si,
			tabIndex: -1,
			"aria-hidden": !0,
			suppressHydrationWarning: !0
		}),
		_l
	] });
	return /*#__PURE__*/ Q(us.Provider, {
		value: Y,
		children: /*#__PURE__*/ Q(ds.Provider, {
			value: tc,
			children: /*#__PURE__*/ Q(ps.Provider, {
				value: nr,
				children: /*#__PURE__*/ Q(fs.Provider, {
					value: pl,
					children: /*#__PURE__*/ Q(ms.Provider, {
						value: K,
						children: eu
					})
				})
			})
		})
	});
}
// ../../node_modules/@base-ui/react/utils/resolveAriaLabelledBy.mjs
function sl(e, t) {
	return e ?? t;
}
var cl = "data-popup-side", ll = "data-list-empty", ul = {
	...pa,
	...ht,
	popupSide: (e) => e ? { [cl]: e } : null,
	listEmpty: (e) => e ? { [ll]: "" } : null
}, dl = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (dl.displayName = "ComboboxChipsContext");
function fl() {
	return Z.useContext(dl);
}
// ../../node_modules/@base-ui/react/combobox/positioner/ComboboxPositionerContext.mjs
var pl = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (pl.displayName = "ComboboxPositionerContext");
function ml(e) {
	let t = Z.useContext(pl);
	if (t === void 0 && !e) throw Error(process.env.NODE_ENV === "production" ? to(21) : "Base UI: <Combobox.Popup> and <Combobox.Arrow> must be used within the <Combobox.Positioner> component");
	return t;
}
// ../../node_modules/@base-ui/react/combobox/utils/ComboboxInternalDismissButton.mjs
var hl = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let n = hs(), { buttonRef: r, getButtonProps: i } = U({ native: !1 }), a = rr(t, r), o = i({ onClick: function(e) {
		n.context.setOpen(!1, J(on, e.nativeEvent, e.currentTarget));
	} });
	return /*#__PURE__*/ Q("span", {
		ref: a,
		...o,
		"aria-label": "Dismiss",
		tabIndex: void 0,
		style: fr
	});
});
process.env.NODE_ENV !== "production" && (hl.displayName = "ComboboxInternalDismissButton");
// ../../node_modules/@base-ui/react/combobox/utils/parts.mjs
function gl(e) {
	let t = e.useState("mounted"), n = e.useState("popupSide"), r = e.useState("positionerElement");
	return t && r ? n : null;
}
function _l() {
	return _s().filteredItems.length === 0;
}
function eu(e) {
	return e === "rtl" ? ["ArrowRight", "ArrowLeft"] : ["ArrowLeft", "ArrowRight"];
}
function tu(e, t) {
	let n = e >= t - 1 ? t - 2 : e;
	return n >= 0 ? n : void 0;
}
function nu(e, t, n) {
	let r = e.context.listRef.current[t];
	r && (e.context.selectionEventRef.current = n, r.click(), e.context.selectionEventRef.current = null);
}
// ../../node_modules/@base-ui/react/combobox/input/ComboboxInput.mjs
var ru = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: r, disabled: i = !1, id: a, style: o, ...s } = e, { state: c, disabled: l, setTouched: u, setFocused: d, validationMode: f, validation: p } = oe(), { labelId: m } = B(), h = fl(), g = !!ml(!0), _ = hs(), v = ec(), y = ti(), b = _.useState("required"), x = _.useState("disabled"), S = _.useState("readOnly"), C = _.useState("name"), w = _.useState("form"), T = _.useState("selectionMode"), E = _.useState("autoHighlight"), D = _.useState("inputProps"), O = _.useState("triggerProps"), k = _.useState("open"), ee = _.useState("mounted"), A = _.useState("selectedValue"), j = _.useState("id"), M = _.useState("inline"), te = _.useState("modal"), N = !!E, P = gl(_), F = l || x || i, ne = _l(), I = g || M, L = !I || te, re = gr(a ?? (I ? void 0 : j)), ie = g ? ae : c, [R, z] = Z.useState(null), se = Z.useRef(!1), ce = Z.useRef(null), le = Z.useRef(!1), ue = T === "none" && !g, de = G((e) => {
		let t = g || _.state.inline;
		t && !_.state.hasInputValue && _.context.setInputValue("", J(la)), _.update({
			inputElement: e,
			inputInsidePopup: t,
			inputOwnsFormValue: ue
		});
	}), fe = g ? s : p.getValidationProps(F, s);
	function pe() {
		_.context.setIndices({
			activeIndex: null,
			selectedIndex: null,
			type: _.context.keyboardActiveRef.current ? ha : ea
		});
	}
	function me() {
		_.context.keyboardActiveRef.current = !1;
	}
	let he = {
		...ie,
		open: k,
		disabled: F,
		readOnly: S,
		popupSide: P,
		listEmpty: ne
	};
	function _e(e) {
		if (!h) return;
		let t, { highlightedChipIndex: n } = h, r = h.chipsRef.current.length, [i, a] = eu(y);
		return n === void 0 ? (e.key === i && (e.currentTarget.selectionStart ?? 0) === 0 && A.length > 0 && (e.preventDefault(), t = r > 0 ? r - 1 : void 0), t) : (e.key === i ? (e.preventDefault(), t = n > 0 ? n - 1 : void 0) : e.key === a ? (e.preventDefault(), t = n < r - 1 ? n + 1 : void 0) : (e.key === "Backspace" || e.key === "Delete") && (e.preventDefault(), t = tu(n, A.length), pe()), t);
	}
	let et = V("input", e, {
		state: he,
		ref: [
			t,
			_.context.inputRef,
			de
		],
		props: [
			D,
			O,
			{
				value: R ?? v,
				"aria-readonly": S || void 0,
				"aria-required": b || void 0,
				"aria-labelledby": m,
				disabled: F,
				readOnly: S,
				required: T === "none" ? b : void 0,
				form: w,
				...ue && C && { name: C },
				id: re,
				onFocus() {
					if (d(!0), !M || !le.current) return;
					le.current = !1;
					let e = ce.current;
					e != null && Object.hasOwn(_.context.valuesRef.current, e) && _.context.setIndices({ activeIndex: e });
				},
				onBlur() {
					u(!0), d(!1);
					let e = _.state.activeIndex;
					if (M && e !== null && E !== "always" && (ce.current = e, le.current = !0, _.context.setIndices({ activeIndex: null })), f === "onBlur") {
						let e = T === "none" ? v : A;
						p.commit(e);
					}
				},
				onCompositionStart(e) {
					sn || (se.current = !0, z(e.currentTarget.value));
				},
				onCompositionEnd(e) {
					se.current = !1;
					let t = e.currentTarget.value;
					z(null), _.context.setInputValue(t, J(ca, e.nativeEvent));
				},
				onChange(e) {
					let t = e.nativeEvent, n = t.inputType, r = !n || n === "insertReplacementText", i = se.current || !r;
					function a(e) {
						!S && !F && e && i && (_.context.setOpen(!0, J(ca, t)), N || pe());
					}
					if (se.current) {
						let n = e.currentTarget.value;
						z(n), n === "" && !_.state.openOnInputClick && !_.state.inputInsidePopup && _.context.setOpen(!1, J(fa, t));
						let r = n.trim(), i = N && r !== "";
						a(r), k && _.state.activeIndex !== null && !i && pe();
						return;
					}
					let o = J(ca, t);
					if (_.context.setInputValue(e.currentTarget.value, o), o.isCanceled) return;
					let s = e.currentTarget.value === "", c = J(fa, t);
					s && !_.state.inputInsidePopup && (T === "single" && _.context.setSelectedValue(null, c), _.state.openOnInputClick || _.context.setOpen(!1, c)), a(e.currentTarget.value.trim()), k && _.state.activeIndex !== null && !N && pe();
				},
				onKeyDown(e) {
					if (e.ctrlKey || e.shiftKey || e.altKey || e.metaKey) return;
					if (_.context.keyboardActiveRef.current = !0, F || S) {
						S && e.key === "Enter" && k && _.state.activeIndex !== null && K(e);
						return;
					}
					let t = e.currentTarget, n = t.scrollWidth - t.clientWidth, r = y === "rtl";
					if (e.key === "Home") {
						K(e);
						let n = W && r ? t.value.length : 0;
						t.setSelectionRange(n, n), t.scrollLeft = 0;
						return;
					}
					if (e.key === "End") {
						K(e);
						let i = W && r ? 0 : t.value.length;
						t.setSelectionRange(i, i), t.scrollLeft = r ? -n : n;
						return;
					}
					if (!ee && e.key === "Escape") {
						let t = T === "multiple" && Array.isArray(A) ? A.length === 0 : A === null, n = J(sa, e.nativeEvent), r = T === "multiple" ? [] : null;
						_.context.setInputValue("", n), _.context.setSelectedValue(r, n), t || _.state.inline || n.isPropagationAllowed || e.stopPropagation();
						return;
					}
					if (h && e.key === "Backspace" && t.value === "" && h.highlightedChipIndex === void 0 && Array.isArray(A) && A.length > 0) {
						let t = h.chipsRef.current.length, n = t > 0 ? t - 1 : A.length - 1, r = A.filter((e, t) => t !== n);
						pe(), _.context.setSelectedValue(r, J(la, e.nativeEvent));
						return;
					}
					let i = h?.highlightedChipIndex !== void 0, a = _e(e);
					if (h?.setHighlightedChipIndex(a), a === void 0 ? i && _.context.inputRef.current?.focus() : h?.chipsRef.current[a]?.focus(), e.which !== 229 && e.key === "Enter" && k) {
						let t = _.state.activeIndex, n = e.nativeEvent;
						if (t === null) {
							if (M) return;
							_.context.setOpen(!1, J(la, n));
							return;
						}
						K(e), nu(_, t, n);
					}
				},
				onPointerMove: me,
				onPointerDown: me
			},
			fe
		],
		stateAttributesMapping: ul
	}), tt = g ? /*#__PURE__*/ Q(ge.Provider, {
		value: it,
		children: et
	}) : et;
	return /*#__PURE__*/ ho(Z.Fragment, { children: [k && L && /*#__PURE__*/ Q(hl, { ref: _.context.startDismissRef }), tt] });
});
process.env.NODE_ENV !== "production" && (ru.displayName = "ComboboxInput");
// ../../node_modules/@base-ui/react/combobox/utils/handleInputPress.mjs
function iu(e, t, n, r) {
	if (e.baseUIHandlerPrevented) return;
	let i = _a(e.nativeEvent), a = ir(i) ? i : null;
	(a === e.currentTarget || !r?.(a) && !ma(a)) && (e.preventDefault(), n || (t.context.inputRef.current?.focus(), t.state.openOnInputClick && t.context.setOpen(!0, J(di, e.nativeEvent))));
}
// ../../node_modules/@base-ui/react/combobox/trigger/ComboboxTrigger.mjs
var au = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: r, nativeButton: i = !0, disabled: a = !1, id: o, style: s, ...c } = e, { state: l, disabled: u, setTouched: d, setFocused: f, validationMode: p, validation: m } = oe(), { labelId: h } = B(), g = hs(), _ = g.useState("selectionMode"), v = g.useState("disabled"), y = g.useState("readOnly"), b = g.useState("required"), x = g.useState("positionerElement"), S = g.useState("listElement"), C = g.useState("popupId"), w = g.useState("triggerProps"), T = g.useState("inputInsidePopup"), D = g.useState("id"), O = g.useState("labelId"), k = g.useState("open"), ee = g.useState("selectedValue"), A = g.useState("activeIndex"), j = g.useState("selectedIndex"), M = g.useState("hasSelectedValue"), te = gs(), N = ec(), P = ni(), F = u || v || a, ne = _l(), I = gl(g);
	me({ id: T ? o : void 0 });
	let L = T ? o ?? D : o, re = sl(h, O), ie;
	k && T ? ie = C ?? _c(D) : k && (ie = S?.id);
	let R = Z.useRef("");
	function ae(e) {
		R.current = e.pointerType;
	}
	let { reference: z } = at(te, {
		enabled: !k && !y && !v && _ === "single",
		listRef: g.context.labelsRef,
		activeIndex: A,
		selectedIndex: j,
		onMatch(e) {
			let t = g.context.valuesRef.current[e];
			t !== void 0 && g.context.setSelectedValue(t, J(la));
		}
	}), { reference: ce } = se(te, {
		enabled: !v,
		event: "mousedown"
	}), { buttonRef: le, getButtonProps: ue } = U({
		native: i,
		disabled: F
	}), de = {
		...l,
		readOnly: y,
		open: k,
		disabled: F,
		popupSide: I,
		listEmpty: ne,
		placeholder: _ !== "none" && !M
	}, fe = G((e) => {
		g.set("triggerElement", e);
	});
	return V("button", e, {
		ref: [
			t,
			le,
			fe
		],
		state: de,
		props: [
			w,
			ce,
			z,
			{
				id: L,
				tabIndex: T ? 0 : -1,
				role: T ? "combobox" : void 0,
				"aria-expanded": k,
				"aria-haspopup": T ? "dialog" : "listbox",
				"aria-controls": ie,
				"aria-required": T && b || void 0,
				"aria-readonly": T && y || void 0,
				"aria-labelledby": re,
				onPointerDown: ae,
				onPointerEnter: ae,
				onFocus() {
					f(!0), F || P.start(0, g.context.forceMount);
				},
				onBlur(e) {
					if (!li(x, e.relatedTarget) && (d(!0), f(!1), p === "onBlur")) {
						let e = _ === "none" ? N : ee;
						m.commit(e);
					}
				},
				onMouseDown(e) {
					if (F || (T || te.set("domReferenceElement", e.currentTarget), g.context.forceMount(), R.current !== "touch" && (g.context.inputRef.current?.focus(), T || e.preventDefault()), k)) return;
					let t = aa(e.currentTarget);
					T && t.addEventListener("mouseup", function(e) {
						let t = g.state.triggerElement;
						if (!t) return;
						let n = _a(e), r = g.state.positionerElement, i = g.state.listElement;
						li(t, n) || li(r, n) || li(i, n) || E(e, t) || g.context.setOpen(!1, J(oi, e));
					}, { once: !0 });
				},
				onKeyDown(e) {
					(e.key === "ArrowDown" || e.key === "ArrowUp") && (K(e), g.context.setOpen(!0, J(fi, e.nativeEvent)), g.context.inputRef.current?.focus());
				}
			},
			m.getValidationProps(F, c),
			ue
		],
		stateAttributesMapping: ul
	});
});
process.env.NODE_ENV !== "production" && (au.displayName = "ComboboxTrigger");
// ../../node_modules/@base-ui/react/combobox/collection/GroupCollectionContext.mjs
var ou = /*#__PURE__*/ Z.createContext(null);
process.env.NODE_ENV !== "production" && (ou.displayName = "GroupCollectionContext");
// ../../node_modules/@base-ui/react/combobox/collection/ComboboxCollection.mjs
function su(e) {
	let { children: t } = e, { filteredItems: n } = _s(), r = Z.useContext(ou), i = r ? r.items : n;
	return /*#__PURE__*/ Q(Z.Fragment, { children: i.map(t) });
}
// ../../node_modules/@base-ui/react/combobox/list/ComboboxList.mjs
var cu = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	var n;
	let { render: r, className: i, style: a, children: o, ...s } = e, c = hs(), l = gs(), u = !!ml(!0), { filteredItems: d, hasItems: f } = _s(), p = c.useState("selectionMode"), m = c.useState("grid"), h = c.useState("readOnly"), g = c.useState("listProps"), _ = c.useState("virtualized"), v = c.useState("forceMounted"), y = p === "multiple", b = d.length === 0, x = G((e) => {
		c.set("positionerElement", e);
	}), S = G((e) => {
		c.set("listElement", e);
	}), C = Z.useMemo(() => typeof o == "function" ? n ||= /*#__PURE__*/ Q(su, { children: o }) : o, [o]), w = { empty: b }, T = l.useState("floatingId"), E = V("div", e, {
		state: w,
		ref: [
			t,
			S,
			u ? null : x
		],
		props: [
			g,
			{
				children: C,
				tabIndex: -1,
				id: T,
				role: m ? "grid" : "listbox",
				"aria-multiselectable": y ? "true" : void 0,
				"aria-readonly": !m && h ? !0 : void 0,
				onKeyDown(e) {
					if (!(c.state.disabled || c.state.readOnly) && e.key === "Enter") {
						let t = c.state.activeIndex;
						if (t == null) return;
						K(e), nu(c, t, e.nativeEvent);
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
	if (_) return E;
	let D = f && !v ? void 0 : c.context.labelsRef;
	return /*#__PURE__*/ Q(gt, {
		elementsRef: c.context.listRef,
		labelsRef: D,
		children: E
	});
});
process.env.NODE_ENV !== "production" && (cu.displayName = "ComboboxList");
// ../../node_modules/@base-ui/react/combobox/utils/useInitialLiveRegionTextMutation.mjs
var lu = "⁠";
function uu(e) {
	let t = e.ownerDocument.createTreeWalker(e, NodeFilter.SHOW_TEXT), n = null;
	for (; t.nextNode();) {
		let e = t.currentNode;
		e.nodeValue !== "" && (n = e);
	}
	return n;
}
function du() {
	let e = ni(), t = Z.useRef(null);
	return Z.useEffect(() => {
		if (na) return;
		let n = t.current;
		if (n == null) return;
		let r = uu(n);
		if (r == null) return;
		let i = r.data, a = `${i}${lu}`;
		return r.nodeValue = a, e.start(200, () => {
			r.nodeValue === a && (r.nodeValue = i);
		}), () => {
			e.clear(), r.nodeValue === a && (r.nodeValue = i);
		};
	}, [t, e]), t;
}
// ../../node_modules/@base-ui/react/combobox/portal/ComboboxPortalContext.mjs
var fu = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (fu.displayName = "ComboboxPortalContext");
function pu() {
	let e = Z.useContext(fu);
	if (e === void 0) throw Error(process.env.NODE_ENV === "production" ? to(20) : "Base UI: <Combobox.Portal> is missing.");
	return e;
}
// ../../node_modules/@base-ui/react/combobox/portal/ComboboxPortal.mjs
var mu = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { keepMounted: n = !1, ...r } = e, i = hs(), a = i.useState("mounted"), o = i.useState("forceMounted");
	return a || n || o ? /*#__PURE__*/ Q(fu.Provider, {
		value: n,
		children: /*#__PURE__*/ Q(H, {
			ref: t,
			...r
		})
	}) : null;
});
process.env.NODE_ENV !== "production" && (mu.displayName = "ComboboxPortal");
// ../../node_modules/@base-ui/react/combobox/positioner/ComboboxPositioner.mjs
var hu = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: r, anchor: i, positionMethod: a, side: o, align: s, sideOffset: c, alignOffset: l, collisionBoundary: u = "clipping-ancestors", collisionPadding: d, arrowPadding: f, sticky: p, disableAnchorTracking: m = !1, collisionAvoidance: h = pn, style: g, ...v } = e, y = hs(), b = gs(), x = pu(), S = y.useState("modal"), C = y.useState("open"), w = y.useState("mounted"), T = y.useState("openMethod"), E = y.useState("positionerElement"), D = y.useState("triggerElement"), O = y.useState("inputElement"), k = y.useState("inputGroupElement"), ee = y.useState("inputInsidePopup"), A = y.useState("transitionStatus"), j = _l(), M = q({
		anchor: i ?? (ee ? D : k ?? O),
		floatingRootContext: b,
		positionMethod: a,
		mounted: w,
		side: o,
		sideOffset: c,
		align: s,
		alignOffset: l,
		arrowPadding: f,
		collisionBoundary: u,
		collisionPadding: d,
		sticky: p,
		disableAnchorTracking: m,
		keepMounted: x,
		collisionAvoidance: h,
		lazyFlip: !0
	});
	_(C && S, T === "touch", E, D);
	let te = {
		open: C,
		side: M.side,
		align: M.align,
		anchorHidden: M.anchorHidden,
		empty: j
	};
	X(() => {
		y.set("popupSide", M.side);
	}, [y, M.side]);
	let N = G((e) => {
		y.set("positionerElement", e);
	}), P = eo(e, te, {
		styles: M.positionerStyles,
		transitionStatus: A,
		props: v,
		refs: [t, N],
		hidden: !w,
		inert: !C
	});
	return /*#__PURE__*/ ho(pl.Provider, {
		value: M,
		children: [w && S && /*#__PURE__*/ Q(I, {
			inert: ie(!C),
			cutout: k ?? O ?? D
		}), P]
	});
});
process.env.NODE_ENV !== "production" && (hu.displayName = "ComboboxPositioner");
// ../../node_modules/@base-ui/react/combobox/popup/ComboboxPopup.mjs
var gu = {
	...ci,
	...gn
}, _u = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, initialFocus: a, finalFocus: o, ...s } = e, c = hs(), l = ml(), u = gs(), d = c.useState("mounted"), f = c.useState("open"), p = c.useState("openMethod"), m = c.useState("popupProps"), h = c.useState("transitionStatus"), g = c.useState("inputInsidePopup"), _ = c.useState("inputElement"), v = c.useState("modal"), y = c.useState("id"), b = _l(), x = s.id ?? (g ? _c(y) : void 0);
	X(() => (c.set("popupId", c.context.popupRef.current?.id || x), () => {
		c.set("popupId", void 0);
	}), [c, x]), _r({
		open: f,
		ref: c.context.popupRef,
		onComplete() {
			f && c.context.onOpenChangeComplete(!0);
		}
	});
	let S = {
		open: f,
		side: l.side,
		align: l.align,
		anchorHidden: l.anchorHidden,
		transitionStatus: h,
		empty: b
	}, C = V("div", e, {
		state: S,
		ref: [t, c.context.popupRef],
		props: [
			m,
			{
				id: x,
				role: g ? "dialog" : "presentation",
				onFocus(e) {
					let t = _a(e.nativeEvent);
					p !== "touch" && (li(c.state.listElement, t) || t === e.currentTarget) && c.context.inputRef.current?.focus();
				}
			},
			cn(h),
			s
		],
		stateAttributesMapping: gu
	}), w = a === void 0 ? g ? (e) => e === "touch" ? c.context.popupRef.current : _ : !1 : a, T;
	T = o ?? (g ? void 0 : !1);
	let E = !g || v;
	return /*#__PURE__*/ Q(z, {
		context: u,
		disabled: !d,
		modal: E,
		openInteractionType: p,
		initialFocus: w,
		returnFocus: T,
		getInsideElements: () => [c.context.startDismissRef.current, c.context.endDismissRef.current],
		children: /*#__PURE__*/ ho(Z.Fragment, { children: [C, E && /*#__PURE__*/ Q(hl, { ref: c.context.endDismissRef })] })
	});
});
process.env.NODE_ENV !== "production" && (_u.displayName = "ComboboxPopup");
// ../../node_modules/@base-ui/react/combobox/item/ComboboxItemContext.mjs
var ed = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (ed.displayName = "ComboboxItemContext");
function td() {
	let e = Z.useContext(ed);
	if (!e) throw Error(process.env.NODE_ENV === "production" ? to(19) : "Base UI: ComboboxItemContext is missing. ComboboxItem parts must be placed within <Combobox.Item>.");
	return e;
}
// ../../node_modules/@base-ui/react/combobox/row/ComboboxRowContext.mjs
var nd = /*#__PURE__*/ Z.createContext(!1);
process.env.NODE_ENV !== "production" && (nd.displayName = "ComboboxRowContext");
// ../../node_modules/@base-ui/react/combobox/item/ComboboxItem.mjs
function rd(e) {
	let { componentProps: t, forwardedRef: n, virtualized: r, indexFromFilter: i } = e, { render: a, className: o, style: s, value: c = null, index: l, disabled: u = !1, nativeButton: d = !1, ...f } = t, p = Z.useRef(null), m = k({
		guess: !0,
		index: l,
		textRef: p
	}), h = hs(), g = Z.useContext(nd), _ = Z.useContext(ps), v = h.useState("selectionMode"), y = h.useState("disabled"), b = h.useState("readOnly"), x = h.useState("isItemEqualToValue"), S = y || u, C = v !== "none", w = l ?? i ?? m.index, T = w !== -1, E = h.useState("id"), D = h.useState("isActive", w), O = h.useState("isSelected", c), ee = h.useState("itemProps"), A = Z.useRef(null), j = E != null && T ? `${E}-${w}` : void 0, M = O && C;
	X(() => {
		if (!T || !r && l == null) return;
		let e = h.context.listRef.current;
		return e[w] = A.current, () => {
			delete e[w];
		};
	}, [
		T,
		r,
		w,
		l,
		h
	]), X(() => {
		if (!T || _) return;
		let e = h.context.valuesRef.current;
		return e[w] = c, () => {
			delete e[w];
		};
	}, [
		T,
		_,
		w,
		c,
		h
	]), X(() => {
		if (!T || _) return;
		let e = h.state.selectedValue, t = h.state.selectedIndex;
		h.state.selectionMode === "multiple" && Array.isArray(e) ? t = lc(w, c, h.context.valuesRef.current, e, x, t) : rc(c, e, x) && (t = w), h.set("selectedIndex", t);
	}, [
		T,
		_,
		h,
		w,
		c,
		x
	]);
	let { getButtonProps: te, buttonRef: N } = U({
		disabled: S,
		focusableWhenDisabled: !0,
		native: d,
		composite: !0
	}), P = {
		disabled: S,
		selected: M,
		highlighted: D
	};
	function F(e) {
		function t() {
			h.context.handleSelection(e, c);
		}
		h.state.submitOnItemClick ? (go.flushSync(t), h.context.requestSubmit()) : t();
	}
	let ne = {
		id: j,
		role: g ? "gridcell" : "option",
		"aria-selected": C ? M : void 0,
		tabIndex: void 0,
		onPointerDownCapture(e) {
			e.isPrimary && (h.context.pointerDownItemRef.current = e.currentTarget), e.preventDefault();
		},
		onMouseDown(e) {
			e.preventDefault();
		},
		onClick(e) {
			S || b || F(e.nativeEvent);
		},
		onMouseUp(e) {
			let t = h.context.pointerDownItemRef.current === e.currentTarget;
			h.context.pointerDownItemRef.current = null, S || b || e.button !== 0 || t || !D || F(e.nativeEvent);
		}
	}, I = V("div", t, {
		ref: [
			N,
			n,
			m.ref,
			A
		],
		state: P,
		props: [
			ee,
			ne,
			f,
			te
		]
	}), L = Z.useMemo(() => ({
		selected: M,
		textRef: p
	}), [M, p]);
	return /*#__PURE__*/ Q(ed.Provider, {
		value: L,
		children: I
	});
}
function id(e) {
	let { componentProps: t, forwardedRef: n } = e, r = hs().useState("isItemEqualToValue"), { flatFilteredValues: i } = _s(), a = oc(i, t.value ?? null, r);
	return /*#__PURE__*/ Q(rd, {
		componentProps: t,
		forwardedRef: n,
		virtualized: !0,
		indexFromFilter: a
	});
}
var ad = /*#__PURE__*/ Z.memo(/*#__PURE__*/ Z.forwardRef(function(e, t) {
	let n = hs().useState("virtualized");
	return n && e.index == null ? /*#__PURE__*/ Q(id, {
		componentProps: e,
		forwardedRef: t
	}) : /*#__PURE__*/ Q(rd, {
		componentProps: e,
		forwardedRef: t,
		virtualized: n,
		indexFromFilter: void 0
	});
}));
process.env.NODE_ENV !== "production" && (ad.displayName = "ComboboxItem");
// ../../node_modules/@base-ui/react/combobox/item-indicator/ComboboxItemIndicator.mjs
var od = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { selected: n } = td();
	return e.keepMounted || n ? /*#__PURE__*/ Q(sd, {
		...e,
		ref: t
	}) : null;
});
process.env.NODE_ENV !== "production" && (od.displayName = "ComboboxItemIndicator");
var sd = /*#__PURE__*/ Z.memo(/*#__PURE__*/ Z.forwardRef((e, t) => {
	let { render: n, className: r, style: i, keepMounted: a, ...o } = e, { selected: s } = td(), c = Z.useRef(null), { transitionStatus: l, setMounted: u } = hn(s), d = V("span", e, {
		ref: [t, c],
		state: {
			selected: s,
			transitionStatus: l
		},
		props: [{
			"aria-hidden": !0,
			children: "✔️"
		}, o],
		stateAttributesMapping: gn
	});
	return _r({
		batch: !0,
		enabled: !s,
		open: s,
		ref: c,
		onComplete() {
			s || u(!1);
		}
	}), d;
}));
process.env.NODE_ENV !== "production" && (sd.displayName = "Inner");
// ../../node_modules/@base-ui/react/combobox/chips/ComboboxChips.mjs
var cd = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, ...a } = e, o = hs(), s = o.useState("open"), c = o.useState("hasSelectionChips"), [l, u] = Z.useState(void 0);
	s && l !== void 0 && u(void 0);
	let d = Z.useRef([]), f = V("div", e, {
		ref: [t, o.context.chipsContainerRef],
		props: [
			c ? { role: "toolbar" } : or,
			{ onMouseDown(e) {
				iu(e, o, o.state.disabled);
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
	return /*#__PURE__*/ Q(dl.Provider, {
		value: p,
		children: /*#__PURE__*/ Q(gt, {
			elementsRef: d,
			children: f
		})
	});
});
process.env.NODE_ENV !== "production" && (cd.displayName = "ComboboxChips");
// ../../node_modules/@base-ui/react/combobox/chip/ComboboxChipContext.mjs
var ld = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (ld.displayName = "ComboboxChipContext");
function ud() {
	let e = Z.useContext(ld);
	if (!e) throw Error(process.env.NODE_ENV === "production" ? to(17) : "Base UI: ComboboxChipContext is missing. ComboboxChip parts must be placed within <Combobox.Chip>.");
	return e;
}
// ../../node_modules/@base-ui/react/combobox/chip/ComboboxChip.mjs
var dd = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, ...a } = e, o = hs(), { setHighlightedChipIndex: s, chipsRef: c } = fl(), l = ti(), u = o.useState("disabled"), d = o.useState("readOnly"), f = o.useState("selectedValue"), { ref: p, index: m } = k();
	function h(e) {
		let t = m, [n, r] = eu(l);
		return e.key === n ? (e.preventDefault(), t = m > 0 ? m - 1 : void 0) : e.key === r ? (e.preventDefault(), t = m < c.current.length - 1 ? m + 1 : void 0) : e.key === "Backspace" || e.key === "Delete" ? (t = tu(m, f.length), K(e), o.context.setIndices({
			activeIndex: null,
			selectedIndex: null,
			type: ha
		}), o.context.setSelectedValue(f.filter((e, t) => t !== m), J(la, e.nativeEvent))) : e.key === "Enter" || e.key === " " ? (K(e), t = void 0) : e.key === "ArrowDown" || e.key === "ArrowUp" ? (K(e), o.context.setOpen(!0, J(fi, e.nativeEvent)), t = void 0) : e.key.length !== 1 || e.ctrlKey || e.metaKey || e.altKey || (t = void 0), t;
	}
	let g = V("div", e, {
		ref: [t, p],
		state: { disabled: u },
		props: [{
			tabIndex: -1,
			"aria-disabled": u || void 0,
			"aria-readonly": d || void 0,
			onKeyDown(e) {
				if (u || d) return;
				let t = h(e);
				go.flushSync(() => {
					s(t);
				}), t === void 0 ? o.context.inputRef.current?.focus() : c.current[t]?.focus();
			}
		}, a]
	}), _ = Z.useMemo(() => ({ index: m }), [m]);
	return /*#__PURE__*/ Q(ld.Provider, {
		value: _,
		children: g
	});
});
process.env.NODE_ENV !== "production" && (dd.displayName = "ComboboxChip");
// ../../node_modules/@base-ui/react/combobox/chip-remove/ComboboxChipRemove.mjs
var fd = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: r, disabled: i = !1, nativeButton: a = !0, style: o, ...s } = e, c = hs(), { index: l } = ud(), u = c.useState("disabled"), d = c.useState("readOnly"), f = c.useState("selectedValue"), p = c.useState("isItemEqualToValue"), m = u || i, { buttonRef: h, getButtonProps: g } = U({
		native: a,
		disabled: m || d,
		focusableWhenDisabled: !0
	});
	function _(e) {
		let t = c.state.activeIndex;
		if (t == null) return;
		let n = oc(c.context.valuesRef.current, e, p);
		n !== -1 && t === n && c.context.setIndices({
			activeIndex: null,
			type: c.context.keyboardActiveRef.current ? ha : ea
		});
	}
	function v(e) {
		let t = J(dr, e.nativeEvent);
		return _(f[l]), c.context.setSelectedValue(f.filter((e, t) => t !== l), t), c.context.inputRef.current?.focus(), t;
	}
	return V("button", e, {
		ref: [t, h],
		state: { disabled: m },
		props: [
			{
				tabIndex: -1,
				onMouseDown(e) {
					e.preventDefault();
				},
				onClick(e) {
					v(e).isPropagationAllowed || e.stopPropagation();
				},
				onKeyDown(e) {
					e.key !== "Enter" && e.key !== " " || v(e).isPropagationAllowed || K(e);
				}
			},
			s,
			g
		]
	});
});
process.env.NODE_ENV !== "production" && (fd.displayName = "ComboboxChipRemove");
// ../../node_modules/@base-ui/react/combobox/empty/ComboboxEmpty.mjs
var pd = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, children: a, ...o } = e, { filteredItems: s } = _s(), c = hs(), l = du(), u = s.length === 0 ? a : null;
	return V("div", e, {
		ref: [
			t,
			c.context.emptyRef,
			l
		],
		props: [{
			children: u,
			role: "status",
			"aria-live": "polite",
			"aria-atomic": !0
		}, o]
	});
});
process.env.NODE_ENV !== "production" && (pd.displayName = "ComboboxEmpty");
// ../../node_modules/@tanstack/virtual-core/dist/esm/lazy-measurements.js
function md(e) {
	return typeof e == "object" ? e.key : e;
}
function hd(e, t) {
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
function gd(e, t, n) {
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
function _d(e, t) {
	if (e === void 0) throw Error(`Unexpected undefined${t ? `: ${t}` : ""}`);
	return e;
}
var ef = (e, t) => Math.abs(e - t) < 1.01, tf = (e, t, n) => {
	let r;
	return Object.assign(function(...i) {
		e.clearTimeout(r), r = e.setTimeout(() => t.apply(this, i), n);
	}, { cancel: () => {
		e.clearTimeout(r);
	} });
}, nf, rf = () => {
	if (nf !== void 0) return nf;
	if (typeof navigator > "u") return nf = !1;
	if (/iP(hone|od|ad)/.test(navigator.userAgent)) return nf = !0;
	let e = navigator.maxTouchPoints;
	return nf = navigator.platform === "MacIntel" && e !== void 0 && e > 0;
}, af = (e) => {
	let { offsetWidth: t, offsetHeight: n } = e;
	return {
		width: t,
		height: n
	};
}, of = (e) => e, sf = (e) => {
	let t = Math.max(e.startIndex - e.overscan, 0), n = Math.min(e.endIndex + e.overscan, e.count - 1) - t + 1, r = Array(n);
	for (let e = 0; e < n; e++) r[e] = t + e;
	return r;
}, cf = (e, t) => {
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
	if (i(af(n)), !r.ResizeObserver) return () => {};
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
			i(af(n));
		};
		e.options.useAnimationFrameWithResizeObserver ? requestAnimationFrame(r) : r();
	});
	return a.observe(n, { box: "border-box" }), () => {
		a.unobserve(n);
	};
}, lf = { passive: !0 }, uf = typeof window > "u" || "onscrollend" in window, df = (e, t, n) => {
	let r = e.scrollElement;
	if (!r) return;
	let i = e.targetWindow;
	if (!i) return;
	let a = e.options.useScrollendEvent && uf, o = 0, s = a ? null : tf(i, () => t(n(r), !1), e.options.isScrollingResetDelay), c = (e) => () => {
		o = n(r), s?.(), t(o, e);
	}, l = c(!0), u = c(!1);
	return r.addEventListener("scroll", l, lf), a && r.addEventListener("scrollend", u, lf), () => {
		r.removeEventListener("scroll", l), a && r.removeEventListener("scrollend", u), s?.cancel();
	};
}, ff = (e, t) => df(e, t, (t) => {
	let { horizontal: n, isRtl: r } = e.options;
	return n ? t.scrollLeft * (r && -1 || 1) : t.scrollTop;
}), pf = (e, t, n) => {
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
}, mf = (e, { adjustments: t = 0, behavior: n }, r) => {
	var i, a;
	(a = (i = r.scrollElement)?.scrollTo) == null || a.call(i, {
		[r.options.horizontal ? "left" : "top"]: e + t,
		behavior: n
	});
};
function hf(e, t, n, r) {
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
var gf = class {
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
				getItemKey: of,
				rangeExtractor: sf,
				onChange: () => {},
				measureElement: pf,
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
				let e = n.count, o = t.count, s = this.getMeasurements(), c = this._singleLaneMeasurements?.items ?? s, l = (e) => md(c[e]), u = e > 0 ? l(0) : null, d = e > 0 ? l(e - 1) : null;
				if (o !== e || e > 0 && o > 0 && (t.getItemKey(0) !== u || t.getItemKey(o - 1) !== d)) {
					a = !0;
					let c = e > 0 ? this.getVirtualItemForOffset(this.getScrollOffset()) ?? s[0] : null;
					c && (r = [c.key, this.getScrollOffset() - c.start]);
					let u = t.followOnAppend === !0 ? "auto" : t.followOnAppend || null;
					u && o > 0 && this.isAtEnd(n.scrollEndThreshold) && (e === 0 || t.getItemKey(o - 1) !== d) && (o > e || hf(e, o, l, t.getItemKey)) && (i = u);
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
		}, this.maybeNotify = gd(() => (this.calculateRange(), [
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
						this._iosTouching = !1, rf() && this.targetWindow != null && (this._iosJustTouchEnded = !0, this._iosTouchEndTimerId = this.targetWindow.setTimeout(() => {
							this._iosJustTouchEnded = !1, this._iosTouchEndTimerId = null, this._flushIosDeferredIfReady();
						}, 150));
					};
					e.addEventListener("touchstart", t, lf), e.addEventListener("touchend", n, lf), this.unsubs.push(() => {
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
				e !== null && !r && (rf() && (this.isScrolling || this._iosTouching || this._iosJustTouchEnded) ? i !== 0 && (this._iosDeferredAdjustment += i) : this.scrollState?.behavior === "smooth" && !ef(this.getScrollOffset() - i, this.scrollState.lastTargetOffset) || this._scrollToOffset(this.getScrollOffset(), {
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
		}, this.rafId = null, this.getSize = () => this.options.enabled ? (this.scrollRect = this.scrollRect ?? this.options.initialRect, this.scrollRect[this.options.horizontal ? "width" : "height"]) : (this.scrollRect = null, 0), this.getScrollOffset = () => this.options.enabled ? (this.scrollOffset = this.scrollOffset ?? (typeof this.options.initialOffset == "function" ? this.options.initialOffset() : this.options.initialOffset), this.scrollOffset) : (this.scrollOffset = null, 0), this.getMeasurementOptions = gd(() => [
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
		}), { key: !1 }), this.isIndexInRange = (e) => e >= 0 && e < this.options.count, this.getMeasurements = gd(() => [this.getMeasurementOptions(), this.itemSizeCacheVersion], ({ count: e, paddingStart: t, scrollMargin: n, getItemKey: r, enabled: i, lanes: a, laneAssignmentMode: o, gap: s }, c) => {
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
				let d = hd(o, a);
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
		}), this.calculateRange = gd(() => [
			this.getMeasurements(),
			this.getSize(),
			this.getScrollOffset(),
			this.options.lanes
		], (e, t, n, r) => e.length === 0 || t === 0 ? (this.range = null, null) : (this.range = tp(e, t, n, r, r === 1 && this._singleLaneMeasurements !== null ? this._singleLaneMeasurements.flat : null), this.range), {
			key: process.env.NODE_ENV !== "production" && "calculateRange",
			debug: () => this.options.debug
		}), this.getVirtualIndexes = gd(() => {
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
		}, this.getVirtualItems = gd(() => [this.getVirtualIndexes(), this.getMeasurements()], (e, t) => {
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
			return _d(t[_f(0, t.length - 1, r ? (e) => n[e * 2] : (e) => _d(t[e]).start, e)]);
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
		if (process.env.NODE_ENV !== "production" && this.options.debug && console.info("correction", e), rf() && (this.isScrolling || this._iosTouching || this._iosJustTouchEnded)) return this._iosDeferredAdjustment += e, !1;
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
		if (!n && ef(t, this.getScrollOffset())) {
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
}, _f = (e, t, n, r) => {
	for (; e <= t;) {
		let i = (e + t) / 2 | 0, a = n(i);
		if (a < r) e = i + 1;
		else if (a > r) t = i - 1;
		else return i;
	}
	return e > 0 ? e - 1 : 0;
};
function ep(e, t, n) {
	let r = 0;
	for (; r <= t;) {
		let i = (r + t) / 2 | 0, a = e[i * 2];
		if (a < n) r = i + 1;
		else if (a > n) t = i - 1;
		else return i;
	}
	return r > 0 ? r - 1 : 0;
}
function tp(e, t, n, r, i) {
	let a = e.length - 1;
	if (e.length <= r) return {
		startIndex: 0,
		endIndex: a
	};
	if (r === 1 && i !== null) {
		let e = ep(i, a, n), r = e, o = n + t;
		for (; r < a && i[r * 2] + i[r * 2 + 1] < o;) r++;
		return {
			startIndex: e,
			endIndex: r
		};
	}
	let o = _f(0, a, (t) => e[t].start, n), s = o;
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
var np = typeof document < "u" ? Z.useLayoutEffect : Z.useEffect;
function rp({ useFlushSync: e = !0, directDomUpdates: t = !1, directDomUpdatesMode: n = "transform", ...r }) {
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
				(u = !n || n.isScrolling !== t.isScrolling || n.startIndex !== e?.startIndex || n.endIndex !== e?.endIndex) && (l.prevRange = e ? {
					startIndex: e.startIndex,
					endIndex: e.endIndex,
					isScrolling: t.isScrolling
				} : null);
			}
			u && (e && n && !o.current ? _o(i) : i()), (s = r.onChange) == null || s.call(r, t, n);
		}
	}, [u] = Z.useState(() => {
		let e = new gf(l), t = e.measureElement;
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
	return u.setOptions(l), np(() => u._didMount(), []), np(() => (s(u), u._willUpdate())), np(() => {
		c(u);
	}), u;
}
// ../ui-foundation/src/lib/adopted/UntrappedChoicePopup.tsx
function ip({ open: e, onClose: t, anchorRef: n, children: i }) {
	let a = un(), o = pr(), s = fo(null), [c, u] = po(null), d = oo(() => n.current, [n]), { side: f, resolveAnchor: p } = ct({
		open: e,
		anchor: d,
		popup: c,
		boundary: o,
		lockPlacement: !0,
		fitContent: !0
	}), m = r({
		open: e,
		onClose: t,
		anchorRef: n,
		popup: s,
		container: o
	}), h = oo((e) => {
		s.current = e, u(e);
	}, []);
	return so(() => {
		if (!e) return;
		let r = n.current?.ownerDocument ?? document, i = (e) => {
			let r = e.target;
			!(r instanceof Node) || n.current?.contains(r) || s.current?.contains(r) || t();
		};
		return r.addEventListener("pointerdown", i, !0), r.addEventListener("focusin", i, !0), () => {
			r.removeEventListener("pointerdown", i, !0), r.removeEventListener("focusin", i, !0);
		};
	}, [
		n,
		t,
		e
	]), /* @__PURE__ */ Q(C, {
		open: e,
		modal: !1,
		onOpenChange: (e) => {
			e || t();
		},
		children: /* @__PURE__ */ Q(T, {
			"data-pc-ui": "",
			container: o ?? a ?? void 0,
			children: /* @__PURE__ */ Q(l, {
				"data-pc-ui": "",
				anchor: p,
				side: f,
				align: "start",
				sideOffset: 8,
				collisionPadding: 12,
				collisionAvoidance: {
					side: "none",
					align: "shift",
					fallbackAxisSide: "none"
				},
				collisionBoundary: o ?? "clipping-ancestors",
				positionMethod: o ? "absolute" : "fixed",
				className: "z-[2200] isolate",
				children: /* @__PURE__ */ Q(st, {
					"data-pc-ui": "",
					role: "presentation",
					initialFocus: !1,
					finalFocus: !1,
					ref: h,
					onPointerDownCapture: m,
					onMouseDownCapture: m,
					onTouchStartCapture: m,
					onKeyDownCapture: m,
					className: ra(L, g, "flex min-h-0 flex-col overflow-y-hidden"),
					children: i
				})
			})
		})
	});
}
// ../ui-foundation/src/lib/adopted/ChoiceList.tsx
var ap = function(e) {
	let { multiple: t = !1, defaultValue: n, value: r, onValueChange: i, autoComplete: a, ...o } = e;
	return /*#__PURE__*/ Q(ol, {
		...o,
		selectionMode: t ? "multiple" : "single",
		selectedValue: r,
		defaultSelectedValue: n,
		onSelectedValueChange: i,
		formAutoComplete: a
	});
}, op = ru, sp = cu, cp = au, lp = cd;
function up({ children: e, removeLabel: t, disabled: n }) {
	return /* @__PURE__ */ ho(dd, {
		"data-pc-ui": "",
		"data-slot": "combobox-chip",
		className: "flex h-[1.375rem] w-fit min-w-0 max-w-full items-center justify-center gap-1 rounded-[var(--pc-radius-3xl)] [background:var(--pc-multiselect-chip-background,var(--pc-color-depth-3,var(--pc-color-selection)))] ps-2 pe-0 text-xs font-medium text-[var(--pc-color-input-foreground,var(--pc-resolved-theme-foreground))] whitespace-nowrap",
		children: [/* @__PURE__ */ Q("span", {
			"data-pc-ui": "",
			className: "min-w-0 overflow-hidden text-ellipsis",
			children: e
		}), /* @__PURE__ */ Q(fd, {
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
			children: /* @__PURE__ */ Q(hi, {
				strokeWidth: ri,
				"aria-hidden": "true",
				className: "pointer-events-none size-3"
			})
		})]
	});
}
function dp(e) {
	return e.nativeEvent.isComposing ? (e.preventBaseUIHandler(), !0) : !1;
}
function fp(e) {
	return e.dialog ? ro(pp, e) : /* @__PURE__ */ Q(ip, {
		open: e.open,
		onClose: e.onClose,
		anchorRef: e.anchorRef,
		children: e.children
	});
}
function pp({ open: e, onClose: t, anchorRef: n, id: i, labelledBy: a, ariaLabel: o, ownerId: s, children: c }) {
	let l = un(), u = pr(), d = fo(null), [f, p] = po(null), m = oo(() => n.current, [n]), { side: h, resolveAnchor: _ } = ct({
		open: e,
		anchor: m,
		popup: f,
		boundary: u,
		lockPlacement: !0,
		fitContent: !0
	}), v = r({
		open: e,
		onClose: t,
		anchorRef: n,
		popup: d,
		container: u
	}), y = oo((e) => {
		d.current = e, p(e);
	}, []);
	return /* @__PURE__ */ Q(mu, {
		"data-pc-ui": "",
		container: u ?? l ?? void 0,
		children: /* @__PURE__ */ Q(hu, {
			"data-pc-ui": "",
			anchor: _,
			side: h,
			collisionAvoidance: {
				side: "none",
				align: "shift",
				fallbackAxisSide: "none"
			},
			align: "start",
			sideOffset: 8,
			collisionPadding: 12,
			collisionBoundary: u ?? "clipping-ancestors",
			positionMethod: u ? "absolute" : "fixed",
			className: "z-[2200] isolate",
			children: /* @__PURE__ */ Q(_u, {
				"data-pc-ui": "",
				"data-pc-control-ramp": "",
				ref: y,
				id: i,
				role: "dialog",
				"aria-labelledby": a,
				"aria-label": o,
				"data-dropdown-menu-owner": s ?? a,
				onPointerDownCapture: v,
				onMouseDownCapture: v,
				onTouchStartCapture: v,
				onKeyDownCapture: v,
				className: ra(L, g, "flex min-h-0 flex-col overflow-y-hidden"),
				children: c
			})
		})
	});
}
var mp = io(function({ placeholder: t, ariaLabel: r, onKeyDown: i, query: a }, o) {
	let c = fo(null);
	return /* @__PURE__ */ ho("div", {
		"data-pc-ui": "",
		className: "flex shrink-0 items-center gap-1 border-b border-[var(--pc-color-border-weakest)] px-1 py-2",
		children: [/* @__PURE__ */ Q(ru, {
			"data-pc-ui": "",
			ref: (e) => {
				c.current = e, s(o, e);
			},
			autoComplete: "off",
			className: e,
			placeholder: t,
			"aria-label": r,
			onKeyDown: i
		}), a && /* @__PURE__ */ Q(an, {
			label: `Clear ${r}`,
			onClear: () => {
				n(c.current);
			}
		})]
	});
});
function hp({ children: e }) {
	return /* @__PURE__ */ Q("div", {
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
function gp({ label: e, onClick: t, disabled: n }) {
	return /* @__PURE__ */ Q("button", {
		"data-pc-ui": "",
		type: "button",
		"data-pc-control-ramp": "",
		className: pt,
		disabled: n,
		onClick: t,
		children: /* @__PURE__ */ Q(D, { label: e })
	});
}
function _p({ value: e, label: t, description: n, disabled: r, selected: i = !1, leading: a, trailing: o, index: s, showIndicator: c = !1 }) {
	let l = co(), u = n ? `${l}-label` : void 0, d = n ? `${l}-description` : void 0, f = /* @__PURE__ */ Q(D, {
		leading: a,
		label: t,
		description: n,
		labelId: u,
		descriptionId: d,
		trailing: o ?? (c && /* @__PURE__ */ Q("span", {
			"data-pc-ui": "",
			"aria-hidden": "true",
			className: "flex size-4 shrink-0 items-center justify-center",
			children: r ? i && /* @__PURE__ */ Q(da, {}) : /* @__PURE__ */ Q(od, { children: /* @__PURE__ */ Q(da, {}) })
		}))
	});
	return r ? /* @__PURE__ */ Q("div", {
		"data-pc-ui": "",
		className: nt,
		children: /* @__PURE__ */ Q("div", {
			"data-pc-ui": "",
			role: "option",
			"data-pc-control-ramp": "",
			"aria-labelledby": u,
			"aria-describedby": d,
			"aria-disabled": "true",
			"aria-selected": i,
			"data-disabled": "true",
			"data-selected": i ? "true" : void 0,
			className: sr(pt, "cursor-not-allowed opacity-60"),
			children: f
		})
	}) : /* @__PURE__ */ Q("div", {
		"data-pc-ui": "",
		className: nt,
		children: /* @__PURE__ */ Q(ad, {
			"data-pc-ui": "",
			"data-pc-control-ramp": "",
			"aria-labelledby": u,
			"aria-describedby": d,
			value: e,
			index: s,
			"data-selected": i ? "true" : void 0,
			disabled: r,
			className: sr(pt, "data-[disabled]:cursor-not-allowed data-[disabled]:opacity-60"),
			children: f
		})
	});
}
function em(e, t, n) {
	let r = fo(null), [i, a] = po(null), o = oo((e) => {
		r.current = e, a(e);
	}, []), [s, c] = po(), l = s === void 0 ? -1 : e.findIndex((e) => e.value === s), u = function(e) {
		return rp({
			observeElementRect: cf,
			observeElementOffset: ff,
			scrollToFn: mf,
			...e
		});
	}({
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
			let t = sf(e);
			return l < 0 || t.includes(l) ? t : [...t, l].sort((e, t) => e - t);
		}
	}), d = (t, { reason: r }) => {
		if (!n || (c(t), t === void 0 || r === "pointer")) return;
		let i = e.findIndex((e) => e.value === t);
		i < 0 || queueMicrotask(() => {
			u.scrollToIndex(i, { align: "auto" });
		});
	}, f = uo(() => new Map(n ? t.map((e, t) => [e, t]) : []), [n, t]);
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
function tm({ options: e, selected: t, empty: n, choiceWindow: r, className: i, ...a }) {
	let { listRef: o, attachList: s, rows: c, totalSize: l, measureElement: u, enabled: d, indexes: f } = r, p = fo(null), m = e.length > 0, h = ra("min-h-0 overflow-y-auto overscroll-y-contain py-1", i);
	ss(o, p);
	let g = (e) => /* @__PURE__ */ Q(_p, {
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
	return /* @__PURE__ */ ho(mo, { children: [/* @__PURE__ */ Q(pd, {
		"data-pc-ui": "",
		className: m ? void 0 : h,
		children: !m && /* @__PURE__ */ Q("div", {
			"data-pc-ui": "",
			className: "px-3 py-3 text-sm text-[var(--pc-color-dropdown-muted-foreground)]",
			children: n
		})
	}), /* @__PURE__ */ Q(sp, {
		...a,
		"data-pc-ui": "",
		ref: s,
		className: m ? h : void 0,
		children: /* @__PURE__ */ Q("div", {
			"data-pc-ui": "",
			ref: p,
			role: "presentation",
			className: "relative",
			style: d && m ? { height: l } : void 0,
			children: d ? c.map((t) => {
				let n = e.at(t.index);
				return n ? /* @__PURE__ */ Q("div", {
					"data-pc-ui": "",
					role: "presentation",
					ref: u,
					"data-index": t.index,
					className: "absolute inset-x-0 top-0",
					style: { transform: `translateY(${String(t.start)}px)` },
					children: g(n)
				}, t.key) : null;
			}) : e.map(g)
		})
	})] });
}
// ../../node_modules/@base-ui/react/select/root/SelectRootContext.mjs
var nm = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (nm.displayName = "SelectRootContext");
var rm = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (rm.displayName = "SelectRootPropsContext");
var im = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (im.displayName = "SelectFloatingContext");
function am() {
	let e = Z.useContext(nm);
	if (e === void 0) throw Error(process.env.NODE_ENV === "production" ? to(60) : "Base UI: SelectRootContext is missing. Select parts must be placed within <Select.Root>.");
	return e;
}
function om() {
	let e = Z.useContext(rm);
	if (e === void 0) throw Error(process.env.NODE_ENV === "production" ? to(101) : "Base UI: SelectRootPropsContext is missing. Select parts must be placed within <Select.Root>.");
	return e;
}
function sm() {
	let e = Z.useContext(im);
	if (e === void 0) throw Error(process.env.NODE_ENV === "production" ? to(61) : "Base UI: SelectFloatingContext is missing. Select parts must be placed within <Select.Root>.");
	return e;
}
// ../../node_modules/@base-ui/react/select/store.mjs
var cm = {
	id: (e) => e.id,
	labelId: (e) => e.labelId,
	modal: (e) => e.modal,
	items: (e) => e.items,
	itemToStringLabel: (e) => e.itemToStringLabel,
	isItemEqualToValue: (e) => e.isItemEqualToValue,
	value: (e) => e.value,
	hasSelectedValue: (e) => {
		let { value: t, multiple: n, itemToStringValue: r } = e;
		return t == null ? !1 : n && Array.isArray(t) ? t.length > 0 : hc(t, r) !== "";
	},
	hasNullItemLabel: (e, t) => t ? pc(e.items) : !1,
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
		return e.multiple ? Array.isArray(r) && r.some((e) => rc(t, e, n)) : rc(t, r, n);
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
}, lm = "data-popup-side", um = 400, dm = {
	...pa,
	...ht,
	popupSide: (e) => e ? { [lm]: e } : null,
	value: () => null
}, fm = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: r, id: i, disabled: a = !1, nativeButton: o = !0, style: s, ...c } = e, { setTouched: l, setFocused: u, validationMode: d, validation: f, state: p, disabled: m } = oe(), { labelId: h } = B(), g = am(), { readOnly: _, required: v, disabled: y } = om(), b = m || y || a, x = g.useState("open"), S = g.useState("mounted"), C = g.useState("value"), w = g.useState("triggerProps"), T = g.useState("positionerElement"), D = g.useState("listElement"), O = g.useState("popupSide"), k = g.useState("id"), ee = g.useState("labelId"), A = g.useState("hasSelectedValue"), j = S && T ? O : null, M = i ?? k, te = sl(h, ee);
	me({ id: i });
	let N = ei(T), P = Z.useRef(null), { getButtonProps: F, buttonRef: ne } = U({
		disabled: b,
		native: o
	}), I = g.useStateSetter("triggerElement"), L = ni(), re = ni(), ie = ni();
	Z.useEffect(() => {
		if (x) return ie.start(um, () => {
			g.context.selectionRef.current.allowUnselectedMouseUp = !0, g.context.selectionRef.current.allowSelectedMouseUp = !0;
		}), () => {
			ie.clear();
		};
		g.context.selectionRef.current = {
			allowSelectedMouseUp: !1,
			allowUnselectedMouseUp: !1,
			dragY: 0
		}, re.clear();
	}, [
		x,
		g,
		re,
		ie
	]);
	let R = ln(w, {
		id: M,
		role: "combobox",
		"aria-expanded": x,
		"aria-haspopup": "listbox",
		"aria-controls": x ? D?.id ?? mi(T)?.id : void 0,
		"aria-labelledby": te,
		"aria-readonly": _ || void 0,
		"aria-required": v || void 0,
		tabIndex: b ? -1 : 0,
		onFocus(e) {
			u(!0), x && g.context.alignItemWithTriggerActiveRef.current && g.context.setOpen(!1, J(la, e.nativeEvent)), L.start(0, () => {
				g.set("forceMount", !0);
			});
		},
		onBlur(e) {
			li(T, e.relatedTarget) || (l(!0), u(!1), d === "onBlur" && f.commit(C));
		},
		onMouseDown(e) {
			if (x) return;
			let t = aa(e.currentTarget);
			function n(e) {
				if (!P.current) return;
				let t = e.target;
				li(P.current, t) || li(N.current, t) || E(e, P.current) || g.context.setOpen(!1, J(oi, e));
			}
			re.start(0, () => {
				t.addEventListener("mouseup", n, { once: !0 });
			});
		}
	}, c, F), ae = f.getValidationProps(b, R);
	ae.role = "combobox";
	let z = {
		...p,
		open: x,
		disabled: b,
		value: C,
		readOnly: _,
		popupSide: j,
		placeholder: !A
	};
	return V("button", e, {
		ref: [
			t,
			P,
			ne,
			I
		],
		state: z,
		stateAttributesMapping: dm,
		props: ae
	});
});
process.env.NODE_ENV !== "production" && (fm.displayName = "SelectTrigger");
// ../../node_modules/@base-ui/react/select/portal/SelectPortal.mjs
var pm = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let n = am(), r = n.useState("mounted"), i = n.useState("forceMount");
	return r || i ? /*#__PURE__*/ Q(H, {
		ref: t,
		...e
	}) : null;
});
process.env.NODE_ENV !== "production" && (pm.displayName = "SelectPortal");
// ../../node_modules/@base-ui/react/select/positioner/SelectPositionerContext.mjs
var mm = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (mm.displayName = "SelectPositionerContext");
function hm() {
	let e = Z.useContext(mm);
	if (!e) throw Error(process.env.NODE_ENV === "production" ? to(59) : "Base UI: SelectPositionerContext is missing. SelectPositioner parts must be placed within <Select.Positioner>.");
	return e;
}
// ../../node_modules/@base-ui/react/select/popup/utils.mjs
function gm(e, t) {
	e && Object.assign(e.style, t);
}
var _m = {
	position: "relative",
	maxHeight: "100%",
	overflowX: "hidden",
	overflowY: "auto"
}, eh = { position: "fixed" }, th = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { anchor: n, className: r, render: i, positionMethod: a, side: o, align: s, sideOffset: c, alignOffset: l, collisionBoundary: u = "clipping-ancestors", collisionPadding: d, arrowPadding: f, sticky: p, disableAnchorTracking: m, alignItemWithTrigger: h = !0, collisionAvoidance: g = pn, style: v, ...y } = e, b = am(), x = sm(), S = b.useState("open"), C = b.useState("mounted"), w = b.useState("modal"), T = b.useState("value"), E = b.useState("openMethod"), D = b.useState("positionerElement"), O = b.useState("triggerElement"), k = b.useState("isItemEqualToValue"), ee = b.useState("transitionStatus"), A = Z.useRef(null), j = Z.useRef(null), [M, te] = Z.useState(h), N = C && M && E !== "touch";
	!C && M !== h && te(h), Z.useImperativeHandle(b.context.alignItemWithTriggerActiveRef, () => N), _((N || w) && S, E === "touch", D, O);
	let P = q({
		anchor: n,
		floatingRootContext: x,
		positionMethod: a,
		mounted: C,
		side: o,
		sideOffset: c,
		align: s,
		alignOffset: l,
		arrowPadding: f,
		collisionBoundary: u,
		collisionPadding: d,
		sticky: p,
		disableAnchorTracking: m ?? N,
		collisionAvoidance: g,
		keepMounted: !0
	}), F = N ? "none" : P.side, ne = N ? eh : P.positionerStyles, L = {
		open: S,
		side: F,
		align: P.align,
		anchorHidden: P.anchorHidden
	};
	X(() => {
		b.set("popupSide", P.side);
	}, [b, P.side]);
	let re = b.useStateSetter("positionerElement"), R = eo(e, L, {
		styles: ne,
		transitionStatus: ee,
		props: y,
		refs: [t, re],
		hidden: !C,
		inert: !S
	}), ae = Z.useRef(0), z = G((e) => {
		if (b.context.valuesRef.current.length === 0) return;
		let t = ae.current;
		ae.current = e.size;
		let n = J(la);
		if (t !== 0 && !b.state.multiple && T !== null && oc(b.context.valuesRef.current, T, k) === -1) {
			let e = b.context.initialValueRef.current, t = e != null && oc(b.context.valuesRef.current, e, k) !== -1 ? e : null;
			b.context.setValue(t, n), t === null && (b.set("selectedIndex", null), b.context.selectedItemTextRef.current = null);
		}
		if (t !== 0 && b.state.multiple && Array.isArray(T)) {
			let e = T.filter((e) => oc(b.context.valuesRef.current, e, k) !== -1);
			e.length !== T.length && (b.context.setValue(e, n), e.length === 0 && (b.set("selectedIndex", null), b.context.selectedItemTextRef.current = null));
		}
		if (S && N) {
			b.update({
				scrollUpArrowVisible: !1,
				scrollDownArrowVisible: !1
			});
			let e = { height: "" };
			gm(D, e), gm(b.context.popupRef.current, e);
		}
	}), oe = Z.useMemo(() => ({
		...P,
		side: F,
		alignItemWithTriggerActive: N,
		setControlledAlignItemWithTrigger: te,
		scrollUpArrowRef: A,
		scrollDownArrowRef: j
	}), [
		P,
		F,
		N,
		te
	]);
	return /*#__PURE__*/ Q(gt, {
		elementsRef: b.context.listRef,
		labelsRef: b.context.labelsRef,
		onMapChange: z,
		children: /*#__PURE__*/ ho(mm.Provider, {
			value: oe,
			children: [C && w && /*#__PURE__*/ Q(I, {
				inert: ie(!S),
				cutout: O
			}), R]
		})
	});
});
process.env.NODE_ENV !== "production" && (th.displayName = "SelectPositioner");
// ../../node_modules/@base-ui/react/select/positioner/SelectPositionerCssVars.mjs
var nh = "--transform-origin", rh = {
	...ci,
	...gn
}, ih = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, finalFocus: a, ...o } = e, s = am(), { multiple: c, readOnly: l, highlightItemOnHover: u } = om(), d = sm(), { side: f, align: p, alignItemWithTriggerActive: m, isPositioned: h, setControlledAlignItemWithTrigger: g } = hm(), _ = F(!0) != null, v = ti(), { nonce: y, disableStyleElements: b } = ft(), x = s.useState("id"), S = s.useState("open"), C = s.useState("openMethod"), w = s.useState("mounted"), T = s.useState("popupProps"), E = s.useState("transitionStatus"), D = s.useState("triggerElement"), O = s.useState("positionerElement"), k = s.useState("listElement"), ee = Z.useRef(!1), M = Z.useRef(!1), te = Z.useRef({}), N = ua(), P = G((e) => {
		if (!O || !s.context.popupRef.current || !M.current) return;
		let t = O.style.top === "0px", n = O.style.bottom === "0px";
		if (ee.current || !m || !t && !n) {
			s.context.handleScrollArrowVisibility(e);
			return;
		}
		let r = sh(O), i = ch(O.getBoundingClientRect().height, "y", r), a = aa(O), o = er(O), c = o.getComputedStyle(O), l = parseFloat(c.marginTop), u = parseFloat(c.marginBottom), d = ah(o.getComputedStyle(s.context.popupRef.current)), f = Math.min(a.documentElement.clientHeight - l - u, d), p = e.scrollTop, h = oh(e), g = null, _ = (e) => {
			O.style.height = `${e}px`;
		}, v = t ? h - p : p, y = Math.min(i + v, f);
		if (v <= 1) {
			let n = A(v, 0, f - i);
			n > 0 && _(i + n), e.scrollTop = t ? h : 0, f - (i + n) <= 1 && (ee.current = !0), s.context.handleScrollArrowVisibility(e);
			return;
		}
		f - y > 1 ? g = t ? 1e400 : 0 : n && p < h && (g = p - (v - (i + v - f)));
		let b = Math.ceil(y);
		if (b !== 0 && _(b), g != null) {
			let t = A(g, 0, oh(e));
			Math.abs(e.scrollTop - t) > 1 && (e.scrollTop = t);
		}
		b >= f - 1 && (ee.current = !0), s.context.handleScrollArrowVisibility(e);
	});
	Z.useImperativeHandle(s.context.scrollHandlerRef, () => P, [P]), _r({
		open: S,
		ref: s.context.popupRef,
		onComplete() {
			S && s.context.onOpenChangeComplete(!0);
		}
	});
	let ne = {
		open: S,
		transitionStatus: E,
		side: f,
		align: p
	};
	X(() => {
		O && s.context.popupRef.current && !Object.keys(te.current).length && (te.current = {
			top: O.style.top || "0",
			left: O.style.left || "0",
			right: O.style.right,
			height: O.style.height,
			bottom: O.style.bottom,
			minHeight: O.style.minHeight,
			maxHeight: O.style.maxHeight,
			marginTop: O.style.marginTop,
			marginBottom: O.style.marginBottom
		});
	}, [s, O]), X(() => {
		S || m || (M.current = !1, ee.current = !1, gm(O, te.current));
	}, [
		S,
		m,
		O
	]), X(() => {
		let e = s.context.popupRef.current;
		if (!S || !D || !O || !e || m && !h || s.state.transitionStatus === "ending") return;
		if (M.current = !0, e.style.removeProperty(nh), !m) {
			N.request(() => s.context.handleScrollArrowVisibility(k || e));
			return;
		}
		let t = dh(e);
		try {
			let t = s.context.selectedItemTextRef.current;
			t?.isConnected || (t = !s.select("hasSelectedValue") && s.context.firstItemTextRef.current?.isConnected ? s.context.firstItemTextRef.current : null);
			let n = s.context.valueRef.current, r = er(O), i = r.getComputedStyle(O), a = r.getComputedStyle(e), o = aa(D), c = sh(D), l = lh(D.getBoundingClientRect(), c), d = lh(O.getBoundingClientRect(), c), f = l.height, p = k || e, m = p.scrollHeight, h = parseFloat(a.borderBottomWidth), _ = parseFloat(i.marginTop) || 10, y = parseFloat(i.marginBottom) || 10, b = parseFloat(i.minHeight) || 100, x = ah(a), S = o.documentElement.clientHeight - _ - y, C = o.documentElement.clientWidth, w = S - l.bottom + f, T, E = v === "rtl" ? l.right - d.width : l.left, j = 0;
			if (t && n) {
				let e = lh(n.getBoundingClientRect(), c);
				T = lh(t.getBoundingClientRect(), c), E = d.left + (v === "rtl" ? e.right - T.right : e.left - T.left);
				let r = e.top - l.top + e.height / 2;
				j = T.top - d.top + T.height / 2 - r;
			}
			let M = w + j + y + h, N = Math.min(S, M), P = S - _ - y, F = M - N, ne = C - 5;
			O.style.left = `${A(E, 5, ne - d.width)}px`, O.style.height = `${N}px`, O.style.maxHeight = "none", O.style.marginTop = `${_}px`, O.style.marginBottom = `${y}px`, e.style.height = "100%";
			let I = oh(p), L = F >= I - 1;
			L && (N = Math.min(S, d.height) - (F - I));
			let re = l.top < 20 || l.bottom > S - 20 || Math.ceil(N) + 1 < Math.min(m, b), ie = (r.visualViewport?.scale ?? 1) !== 1 && ia;
			if (re || ie) {
				gm(O, te.current), g(!1);
				return;
			}
			let R = Math.max(b, N);
			if (L) {
				let e = Math.max(0, S - M);
				O.style.top = d.height >= P ? "0" : `${e}px`, O.style.height = `${N}px`, p.scrollTop = oh(p);
			} else O.style.bottom = "0", p.scrollTop = F;
			if (T) {
				let t = d.top, n = d.height, r = T.top + T.height / 2, i = A(n > 0 ? (r - t) / n * 100 : 50, 0, 100);
				e.style.setProperty(nh, `50% ${i}%`);
			}
			(R === S || N >= x) && (ee.current = !0), s.context.handleScrollArrowVisibility(p), u && s.state.selectedIndex === null && s.state.activeIndex === null && s.context.listRef.current[0] != null && s.set("activeIndex", 0);
		} finally {
			t();
		}
	}, [
		s,
		S,
		O,
		D,
		m,
		g,
		N,
		k,
		u,
		v,
		h
	]), Z.useEffect(() => {
		if (!m || !O || !S) return;
		let e = er(O);
		return mn(e, "resize", function(e) {
			s.context.setOpen(!1, J(ga, e));
		});
	}, [
		s,
		m,
		O,
		S
	]);
	let I = {
		...k ? { role: "presentation" } : {
			role: "listbox",
			"aria-multiselectable": c || void 0,
			"aria-readonly": l || void 0,
			id: `${x}-list`
		},
		onKeyDown(e) {
			_ && j.has(e.key) && e.stopPropagation();
		},
		onScroll(e) {
			k || P(e.currentTarget);
		},
		...m && { style: k ? { height: "100%" } : _m },
		className: !k && m ? tt.className : void 0
	}, L = V("div", e, {
		ref: [t, s.context.popupRef],
		state: ne,
		stateAttributesMapping: rh,
		props: [
			T,
			I,
			cn(E),
			o
		]
	});
	return /*#__PURE__*/ ho(Z.Fragment, { children: [!b && tt.getElement(y), /*#__PURE__*/ Q(z, {
		context: d,
		modal: !1,
		disabled: !w,
		openInteractionType: C,
		returnFocus: a,
		restoreFocus: !0,
		children: L
	})] });
});
process.env.NODE_ENV !== "production" && (ih.displayName = "SelectPopup");
function ah(e) {
	let t = e.maxHeight;
	return t.endsWith("px") && parseFloat(t) || 1e400;
}
function oh(e) {
	return lt(e.scrollHeight, e.clientHeight);
}
function sh(e) {
	return ta.getScale(e);
}
function ch(e, t, n) {
	return e / n[t];
}
function lh(e, t) {
	return tr({
		x: ch(e.x, "x", t),
		y: ch(e.y, "y", t),
		width: ch(e.width, "x", t),
		height: ch(e.height, "y", t)
	});
}
var uh = [
	["transform", "none"],
	["scale", "1"],
	["translate", "0 0"]
];
function dh(e) {
	let { style: t } = e, n = {};
	for (let [e, r] of uh) n[e] = t.getPropertyValue(e), t.setProperty(e, r, "important");
	return () => {
		for (let [e] of uh) {
			let r = n[e];
			r ? t.setProperty(e, r) : t.removeProperty(e);
		}
	};
}
// ../../node_modules/@base-ui/react/select/list/SelectList.mjs
var fh = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, ...a } = e, o = am(), { multiple: s, readOnly: c } = om(), { alignItemWithTriggerActive: l } = hm(), u = o.useState("hasScrollArrows"), d = o.useState("openMethod"), f = {
		id: `${o.useState("id")}-list`,
		role: "listbox",
		"aria-multiselectable": s || void 0,
		"aria-readonly": c || void 0,
		onScroll(e) {
			o.context.scrollHandlerRef.current?.(e.currentTarget);
		},
		...l && { style: _m },
		className: u && d !== "touch" ? tt.className : void 0
	}, p = o.useStateSetter("listElement");
	return V("div", e, {
		ref: [t, p],
		props: [f, a]
	});
});
process.env.NODE_ENV !== "production" && (fh.displayName = "SelectList");
// ../../node_modules/@base-ui/react/select/item/SelectItemContext.mjs
var ph = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (ph.displayName = "SelectItemContext");
function mh() {
	let e = Z.useContext(ph);
	if (!e) throw Error(process.env.NODE_ENV === "production" ? to(57) : "Base UI: SelectItemContext is missing. SelectItem parts must be placed within <Select.Item>.");
	return e;
}
// ../../node_modules/@base-ui/react/select/item/SelectItem.mjs
var hh = /*#__PURE__*/ Z.memo(/*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, value: a = null, label: o, disabled: s = !1, nativeButton: c = !1, ...l } = e, u = Z.useRef(null), d = k({
		guess: !0,
		label: o,
		textRef: u
	}), f = am(), { itemProps: p, multiple: m, disabled: h, readOnly: g } = om(), _ = h || s, v = f.useState("isActive", d.index), y = f.useState("open"), b = f.useState("isSelected", a), x = f.useState("isSelectedByFocus", d.index), S = f.useState("isItemEqualToValue"), C = d.index, w = Z.useRef(null);
	X(() => {
		let e = f.context.valuesRef.current;
		return e[C] = a, () => {
			delete e[C];
		};
	}, [
		C,
		a,
		f
	]), X(() => {
		let e = f.state.value, t = f.state.selectedIndex, n = t, r;
		m && Array.isArray(e) ? (n = lc(C, a, f.context.valuesRef.current, e, S, t), r = n === C, C === t && !r && (f.context.selectedItemTextRef.current = null)) : (r = e !== void 0 && rc(a, e, S)) && (n = C), f.set("selectedIndex", n), r && u.current && (f.context.selectedItemTextRef.current = u.current);
	}, [
		C,
		m,
		S,
		f,
		a
	]);
	let T = Z.useRef("mouse"), E = Z.useRef(!1), { getButtonProps: D, buttonRef: O } = U({
		disabled: _,
		focusableWhenDisabled: !0,
		native: c,
		composite: !0
	}), ee = {
		disabled: _,
		selected: b,
		highlighted: v
	};
	function A(e) {
		if (h || g) return;
		let t = f.state.value;
		if (m) {
			let n = Array.isArray(t) ? t : [], r = b ? uc(n, a, S) : [...n, a];
			f.context.setValue(r, J(oa, e));
		} else f.context.setValue(a, J(oa, e)), f.context.setOpen(!1, J(oa, e));
	}
	function j() {
		f.context.selectionRef.current.dragY = 0;
	}
	let M = {
		role: "option",
		"aria-selected": b,
		tabIndex: y && v ? 0 : -1,
		onKeyDown(e) {
			f.set("activeIndex", C), e.key === " " && f.context.typingRef.current && e.preventDefault();
		},
		onClick(e) {
			let t = T.current !== "touch", n = e.nativeEvent.pointerType, r = t && fn(e.nativeEvent) && (n !== void 0 || v), i = t && !r && !E.current;
			E.current = !1, _ || i || A(e.nativeEvent);
		},
		onPointerEnter(e) {
			T.current = e.pointerType;
		},
		onPointerMove(e) {
			if (e.pointerType === "mouse" && e.buttons === 1) {
				let t = f.context.selectionRef.current;
				t.dragY += e.movementY, t.dragY ** 2 >= 64 && (t.allowUnselectedMouseUp = !0);
			}
		},
		onPointerDown(e) {
			T.current = e.pointerType, E.current = !0, j();
		},
		onMouseUp() {
			if (j(), _ || T.current === "touch" || E.current) return;
			let e = !f.context.selectionRef.current.allowSelectedMouseUp && b, t = !f.context.selectionRef.current.allowUnselectedMouseUp && !b;
			e || t || (E.current = !0, w.current?.click(), E.current = !1);
		}
	}, te = V("div", e, {
		ref: [
			O,
			t,
			d.ref,
			w
		],
		state: ee,
		props: [
			p,
			M,
			l,
			D
		]
	}), N = Z.useMemo(() => ({
		selected: b,
		index: C,
		textRef: u,
		selectedByFocus: x
	}), [
		b,
		C,
		u,
		x
	]);
	return /*#__PURE__*/ Q(ph.Provider, {
		value: N,
		children: te
	});
}));
process.env.NODE_ENV !== "production" && (hh.displayName = "SelectItem");
// ../../node_modules/@base-ui/react/select/item-text/SelectItemText.mjs
var gh = /*#__PURE__*/ Z.memo(/*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { index: n, textRef: r, selectedByFocus: i } = mh(), a = am(), { render: o, className: s, style: c, ...l } = e, u = Z.useCallback((e) => {
		e && (n === 0 && (a.context.firstItemTextRef.current = e), i && (a.context.selectedItemTextRef.current = e));
	}, [
		a,
		n,
		i
	]);
	return V("div", e, {
		ref: [
			u,
			t,
			r
		],
		props: l
	});
}));
process.env.NODE_ENV !== "production" && (gh.displayName = "SelectItemText");
// ../ui-foundation/src/lib/adopted/PlainSelect.tsx
var _h = function(e) {
	let { id: t, value: n, defaultValue: r = null, onValueChange: i, open: a, defaultOpen: o = !1, onOpenChange: s, name: c, form: l, autoComplete: d, disabled: f = !1, readOnly: p = !1, required: m = !1, modal: h = !0, actionsRef: g, inputRef: _, onOpenChangeComplete: v, items: y, multiple: b = !1, itemToStringLabel: x, itemToStringValue: S, isItemEqualToValue: C = nc, highlightItemOnHover: T = !0, children: E } = e, { clearErrors: D } = P(), { setDirty: k, setTouched: ee, setFocused: A, validityData: j, setFilled: M, name: te, disabled: N, validation: F, validationMode: ne } = oe(), I = me({ id: t }), L = N || f, ie = te ?? c, [R, ae] = rn({
		controlled: n,
		default: b ? r ?? ar : r,
		name: "Select",
		state: "value"
	}), [z, ce] = rn({
		controlled: a,
		default: o,
		name: "Select",
		state: "open"
	}), ue = Z.useRef([]), de = Z.useRef([]), fe = Z.useRef(null), pe = Z.useRef(null), he = Z.useRef(0), ge = Z.useRef(null), et = Z.useRef([]), tt = Z.useRef(!1), nt = Z.useRef(null), rt = Z.useRef(null), it = Z.useRef({
		allowSelectedMouseUp: !1,
		allowUnselectedMouseUp: !1,
		dragY: 0
	}), ot = Z.useRef(!1), st = Z.useRef(R), { mounted: ct, setMounted: ut, transitionStatus: dt } = hn(z), { openMethod: ft, triggerProps: pt } = w(z), B = mr(() => new gi({
		id: I,
		labelId: void 0,
		modal: h,
		multiple: b,
		itemToStringLabel: x,
		itemToStringValue: S,
		isItemEqualToValue: C,
		value: R,
		open: z,
		mounted: ct,
		transitionStatus: dt,
		items: y,
		forceMount: !1,
		openMethod: null,
		activeIndex: null,
		selectedIndex: null,
		popupProps: or,
		triggerProps: or,
		triggerElement: null,
		positionerElement: null,
		listElement: null,
		popupSide: null,
		scrollUpArrowVisible: !1,
		scrollDownArrowVisible: !1,
		hasScrollArrows: !1
	}, {
		setValue: cr,
		setOpen: cr,
		handleScrollArrowVisibility: cr,
		onOpenChangeComplete: cr,
		listRef: ue,
		popupRef: fe,
		scrollHandlerRef: pe,
		scrollArrowsMountedCountRef: he,
		valueRef: ge,
		valuesRef: et,
		labelsRef: de,
		typingRef: tt,
		selectionRef: it,
		firstItemTextRef: nt,
		selectedItemTextRef: rt,
		alignItemWithTriggerActiveRef: ot,
		initialValueRef: st
	}, cm)).current, mt = B.useState("activeIndex"), ht = B.useState("selectedIndex"), gt = B.useState("triggerElement"), _t = B.useState("positionerElement"), en = function(e) {
		let [t, n] = Z.useState({
			current: e,
			previous: null
		});
		return Object.is(e, t.current) || n({
			current: e,
			previous: t.current
		}), t.previous;
	}(ft), tn = ft ?? en, nn = Z.useMemo(() => b ? "" : hc(R, S), [
		b,
		R,
		S
	]), an = Z.useMemo(() => b && Array.isArray(R) ? R.map((e) => hc(e, S)) : hc(R, S), [
		b,
		R,
		S
	]), on = ei(gt), V = G(() => an);
	re(on, I, R, V, !L, c);
	let sn = b ? Array.isArray(R) && R.length > 0 : R != null && nn !== "";
	X(() => {
		M(sn);
	}, [sn, M]), X(function() {
		let e = cc(et.current, R, C, b);
		e === null && (rt.current = null), z || B.set("selectedIndex", e);
	}, [
		b,
		z,
		R,
		C,
		B
	]), O(R, () => {
		D(ie), k(ic(R, j.initialValue, C)), F.change(R);
	});
	let cn = G((e, t) => {
		s?.(e, t), t.isCanceled || (ce(e), e || t.reason !== "focus-out" && t.reason !== "outside-press" || (ee(!0), A(!1), ne === "onBlur" && F.commit(R)));
	}), un = G(() => {
		ut(!1), B.update({
			activeIndex: null,
			openMethod: null,
			scrollUpArrowVisible: !1,
			scrollDownArrowVisible: !1
		}), v?.(!1);
	});
	_r({
		enabled: !g,
		open: z,
		ref: fe,
		onComplete() {
			z || un();
		}
	}), Z.useImperativeHandle(g, () => ({ unmount: un }), [un]);
	let dn = G((e, t) => {
		i?.(e, t), t.isCanceled || ae(e);
	}), fn = G((e) => {
		let t = lt(e.scrollHeight, e.clientHeight), n = le(e.scrollTop, t), r = n > 0, i = n < t;
		B.set("scrollUpArrowVisible", r), B.set("scrollDownArrowVisible", i);
	}), H = es({
		open: z,
		onOpenChange: cn,
		elements: {
			reference: gt,
			floating: _t
		}
	}), U = se(H, {
		enabled: !L,
		event: "mousedown"
	}), pn = _i(H), mn = _e(H, {
		enabled: !L,
		listRef: ue,
		activeIndex: mt,
		selectedIndex: ht,
		disabledIndices: ar,
		onNavigate(e) {
			(e !== null || z) && B.set("activeIndex", e);
		},
		focusItemOnHover: T
	}), gn = at(H, {
		enabled: !L && (z || !p && !b),
		listRef: de,
		activeIndex: mt,
		selectedIndex: ht,
		disabledIndices: (e) => u(ue.current[e]),
		onMatch(e) {
			z ? B.set("activeIndex", e) : dn(et.current[e], J(la));
		},
		onTyping(e) {
			tt.current = e;
		}
	}), _n = Z.useMemo(() => ln(gn.reference, mn.reference, pn.reference, U.reference, pt), [
		U.reference,
		gn.reference,
		mn.reference,
		pn.reference,
		pt
	]), er = Z.useMemo(() => ln(ur, gn.floating, mn.floating, pn.floating), [
		gn.floating,
		mn.floating,
		pn.floating
	]), tr = mn.item ?? or;
	B.useContextCallback("setValue", dn), B.useContextCallback("setOpen", cn), B.useContextCallback("handleScrollArrowVisibility", fn), B.useContextCallback("onOpenChangeComplete", v), cs(() => {
		B.update({
			popupProps: er,
			triggerProps: _n
		});
	}), B.useSyncedValues({
		id: I,
		modal: h,
		multiple: b,
		value: R,
		open: z,
		mounted: ct,
		transitionStatus: dt,
		popupProps: er,
		triggerProps: _n,
		items: y,
		itemToStringLabel: x,
		itemToStringValue: S,
		isItemEqualToValue: C,
		openMethod: tn
	});
	let nr = Z.useMemo(() => ({
		disabled: L,
		readOnly: p,
		required: m,
		multiple: b,
		highlightItemOnHover: T,
		itemProps: tr
	}), [
		L,
		p,
		m,
		b,
		T,
		tr
	]), ir = rr(_, F.inputRef), sr = b ? void 0 : ie, W = Z.useMemo(() => !b || !Array.isArray(R) || !ie ? null : R.map((e) => {
		let t = hc(e, S);
		return /*#__PURE__*/ Q("input", {
			type: "hidden",
			form: l,
			name: ie,
			value: t,
			disabled: L
		}, t);
	}), [
		b,
		R,
		l,
		ie,
		S,
		L
	]);
	return /*#__PURE__*/ ho(nm.Provider, {
		value: B,
		children: [
			/*#__PURE__*/ Q(rm.Provider, {
				value: nr,
				children: /*#__PURE__*/ Q(im.Provider, {
					value: H,
					children: E
				})
			}),
			/*#__PURE__*/ Q("input", {
				...F.getValidationProps(L, {
					onFocus() {
						B.state.triggerElement?.focus({ focusVisible: !0 });
					},
					onChange(e) {
						if (e.nativeEvent.defaultPrevented || L || p) return;
						let t = e.currentTarget.value, n = J(la, e.nativeEvent);
						B.set("forceMount", !0), queueMicrotask(function() {
							if (b) return;
							let e = t.toLowerCase(), r = et.current.findIndex((t) => hc(t, S).toLowerCase() === e || mc(t, x).toLowerCase() === e);
							r === -1 && (r = et.current.findIndex((t, n) => {
								let r = de.current[n];
								return r != null && r.toLowerCase() === e;
							}));
							let i = et.current[r];
							i != null && dn(i, n);
						});
					}
				}),
				id: I && sr == null ? `${I}-hidden-input` : void 0,
				form: l,
				name: sr,
				autoComplete: d,
				value: nn,
				disabled: L,
				required: m && !(b && sn),
				readOnly: p,
				ref: ir,
				style: ie ? fr : si,
				tabIndex: -1,
				"aria-hidden": !0,
				suppressHydrationWarning: !0
			}),
			W
		]
	});
}, eg = fm;
function tg({ open: e, onClose: t, anchorRef: n, id: i, labelledBy: a, ariaLabel: o, children: s }) {
	let c = pr(), l = un(), u = fo(null), [d, f] = po(null), p = oo(() => n.current, [n]), { side: m, resolveAnchor: h } = ct({
		open: e,
		anchor: p,
		popup: d,
		boundary: c,
		lockPlacement: !0
	}), _ = r({
		open: e,
		onClose: t,
		anchorRef: n,
		popup: u,
		container: c
	}), v = oo((e) => {
		u.current = e, f(e);
	}, []);
	return /* @__PURE__ */ Q(pm, {
		"data-pc-ui": "",
		container: c ?? l ?? void 0,
		children: /* @__PURE__ */ Q(th, {
			"data-pc-ui": "",
			anchor: h,
			side: m,
			sideOffset: 8,
			align: "start",
			alignItemWithTrigger: !1,
			collisionPadding: 12,
			collisionBoundary: c ?? "clipping-ancestors",
			positionMethod: c ? "absolute" : "fixed",
			className: "z-[2200] isolate",
			children: /* @__PURE__ */ Q(ih, {
				id: `${i}-popup`,
				"data-pc-ui": "",
				"data-pc-control-ramp": "",
				ref: v,
				onPointerDownCapture: _,
				onMouseDownCapture: _,
				className: sr(L, g),
				children: /* @__PURE__ */ Q(fh, {
					id: i,
					"aria-labelledby": a,
					"aria-label": o,
					className: "overflow-y-auto scroll-fade-y py-1",
					children: s
				})
			})
		})
	});
}
function ng({ value: e, label: t, disabled: n, leading: r, trailing: i, description: a }) {
	let o = co(), s = a ? `${o}-label` : void 0, c = a ? `${o}-description` : void 0;
	return /* @__PURE__ */ Q("div", {
		"data-pc-ui": "",
		className: nt,
		children: /* @__PURE__ */ Q(hh, {
			"data-pc-ui": "",
			"data-pc-control-ramp": "",
			value: e,
			"aria-labelledby": s,
			"aria-describedby": c,
			disabled: n,
			className: sr(pt, "data-[disabled]:cursor-not-allowed data-[disabled]:opacity-60"),
			children: /* @__PURE__ */ Q(D, {
				leading: r,
				label: /* @__PURE__ */ Q(gh, { children: t }),
				trailing: i,
				description: a,
				labelId: s,
				descriptionId: c
			})
		})
	});
}
// ../ui-foundation/src/lib/selectSearchUtils.ts
var rg = (e) => typeof e == "string" || typeof e == "number" ? String(e) : Array.isArray(e) ? e.map((e) => rg(e)).join(" ") : ao(e) ? rg(e.props.children ?? "") : "", ig = (e) => e.trim().toLowerCase(), ag = (e, t) => e.map((e) => ({
	option: e,
	text: ig(t(e).map(rg).filter(Boolean).join(" "))
})), og = (e, t) => e.filter((e) => !t || e.text.includes(t)).map((e) => e.option), sg = (e, t) => typeof e == "string" && e.length > 0 ? `Search ${e}` : t, cg = 8, lg = /* @__PURE__ */ new Set(/* @__PURE__ */ "belowFieldContent.belowFieldContentClassName.belowFieldContentInheritsTheme.containerClassName.density.error.errorClassName.field.form.helperClassName.helperText.hideLabel.innerRef.label.labelClassName.messageClassName.meta.optionLeadingIconByValue.optionDescriptionByValue.reserveMessageSpace.renderSelectedLabel.searchPlaceholder.noMatchesMessage.emptyMessage.optionSearchTextByValue.optionLabelByValue.buttonRef.onOpenChange.popupAction.searchThreshold.searchable.selectClassName.skeleton.validation.validationMode.variant".split(".")), ug = (e) => e ? Object.fromEntries(Object.entries(e).filter(([e]) => !lg.has(e))) : {}, $ = {
	container: M.container,
	layout: {
		labelOffset: "left-0",
		compactLabelOffset: "left-0",
		selectSpacing: rt.spacing.select,
		hiddenSelectSpacing: rt.spacing.hiddenSelect,
		selectSpacingCompact: rt.spacing.selectCompact,
		hiddenSelectSpacingCompact: rt.spacing.hiddenSelectCompact
	},
	control: {
		base: [
			ce,
			"flex items-center text-left",
			"cursor-pointer",
			y
		].join(" "),
		disabled: "cursor-not-allowed",
		display: "block min-w-0 flex-1 overflow-hidden text-ellipsis whitespace-nowrap"
	},
	nativeSelect: {
		base: [
			ce,
			"appearance-none cursor-pointer",
			y
		].join(" "),
		multiple: "appearance-auto cursor-default min-h-32",
		option: "[&>option]:bg-[var(--pc-resolved-theme-surface)] [&>option]:text-[var(--pc-resolved-theme-foreground)]",
		hidden: "sr-only"
	},
	adornment: {
		base: ut.base,
		disabled: "text-[var(--pc-color-input-disabled-foreground,var(--pc-color-input-icon,var(--pc-color-foreground-muted)))]"
	},
	dropdown: {
		content: "flex flex-col",
		list: "min-h-0 overflow-y-auto overscroll-y-contain py-1",
		empty: "px-3 py-3 text-sm text-[var(--pc-color-foreground-muted)]",
		optionSelectedIcon: "shrink-0 text-[var(--pc-resolved-theme-foreground)]"
	},
	message: {
		error: ne.error,
		helper: ne.helper
	},
	inner: `${he} min-w-0`
}, dg = (e) => typeof e == "string" || typeof e == "number" || typeof e == "boolean" ? String(e) : null, fg = (e) => {
	if (e == null) return [];
	if (Array.isArray(e)) return e.map(dg).filter((e) => e !== null).filter((e) => e.length > 0);
	let t = dg(e);
	return t === null || t.length === 0 ? [] : [t];
}, pg = (e) => {
	if (e == null) return;
	if (Array.isArray(e)) {
		let [t] = e;
		if (t === void 0) return;
		let n = dg(t);
		return n === null ? void 0 : n;
	}
	let t = dg(e);
	return t === null ? void 0 : t;
}, mg = (e) => {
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
		if (typeof e == "number" || !ao(e)) {
			n = !1;
			return;
		}
		if (e.type === no) {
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
			value: dg(i.value) ?? "",
			label: i.children ?? "",
			disabled: !!i.disabled,
			hidden: !!i.hidden
		});
	};
	return r(e), {
		options: t,
		supportsCustomSingle: n
	};
}, hg = (e) => ({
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
}), gg = (e) => ({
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
}), _g = io(function({ variant: e, label: n, hideLabel: r, helperText: i, belowFieldContent: l, belowFieldContentClassName: u, belowFieldContentInheritsTheme: f = !0, error: m, containerClassName: h, className: g, selectClassName: _, labelClassName: y, messageClassName: C, helperClassName: w, errorClassName: T, field: E, meta: D, form: O, innerRef: k, onChange: ee, onBlur: A, validation: j, validationMode: M = "internal", required: te, id: N, name: P, value: F, defaultValue: ne, leadingAdornment: I, clearable: L = !1, clearLabel: re = "Clear", clearValue: ie = "", trailingAdornment: R, leadingAdornmentClassName: ae, trailingAdornmentClassName: z, children: oe, density: se = "default", appearance: ce = "field", reserveMessageSpace: le, skeleton: ue = !1, searchable: me = "auto", searchThreshold: he = cg, searchPlaceholder: ge = "Search options", noMatchesMessage: _e = "No options match your search.", emptyMessage: et = "No options are available.", optionSearchTextByValue: tt, optionLabelByValue: nt, buttonRef: rt, onOpenChange: it, popupAction: at, optionLeadingIconByValue: ot, optionDescriptionByValue: st, renderSelectedLabel: ct, ...lt }, ut) {
	let dt = typeof O == "string" ? void 0 : O, ft = typeof O == "string" ? O : void 0, [pt, B] = po(), { inputId: mt, resolvedName: ht, handleChange: gt, handleBlur: _t, errorContent: en, helperContent: nn, sharedProps: rn, mergedRef: an, resolvedValue: on } = o({
		forwardedRef: ut,
		field: E,
		meta: D,
		form: dt,
		innerRef: k,
		id: N,
		name: P,
		value: F,
		defaultValue: ne,
		explicitError: m ?? pt,
		helperText: i,
		onChange: ee,
		onBlur: A
	}), { isGrouped: V, reserveChildMessageSpace: sn, suppressChildMessages: cn } = c(), ln = V && cn, un = en, dn = ln ? void 0 : en, fn = ln ? void 0 : nn, H = !!lt.multiple, U = !ue && (!!un || lt["aria-invalid"] === !0 || lt["aria-invalid"] === "true"), { dataTheme: pn } = a({
		variant: e,
		hasError: U
	}), mn = oo((e) => {
		B(e);
	}, []), hn = Object.prototype.hasOwnProperty.call(rn, "value"), gn = Object.prototype.hasOwnProperty.call(rn, "defaultValue"), _n = hn ? rn.value : void 0, er = gn ? rn.defaultValue : ne, { options: tr, supportsCustomSingle: nr } = uo(() => mg(oe), [oe]), rr = mt, ir = `${rr}-label`, ar = `${rr}-listbox`, or = `${rr}-native`, sr = uo(() => pg(_n), [_n]), W = uo(() => pg(er), [er]), cr = uo(() => fg(er), [er]), lr = uo(() => fg(_n), [_n]), ur = tr[0]?.value ?? "", dr = hn ? sr ?? ur : W ?? ur, [fr, pr] = po(() => hn ? lr : cr), [mr, hr] = po(() => dr), [gr, _r] = po(!1), [G, K] = po(""), ei = fo(/* @__PURE__ */ new Map());
	so(() => {
		let e = ei.current;
		return () => {
			for (let t of e.keys()) window.cancelAnimationFrame(t);
			e.clear();
		};
	}, []);
	let ti = hn ? sr ?? ur : mr, ni = lr;
	hn || (ni = H ? fr : fg(ti));
	let q = oo((e) => e.currentTarget.multiple ? Array.from(e.currentTarget.selectedOptions).map((e) => e.value) : e.currentTarget.value, []), ri = oo((e) => H && Array.isArray(e) ? e.join(",") : e, [H]), ii;
	ii = H ? hn ? on : fr : ti;
	let { onChange: J, onBlur: ai, normalizedValidation: oi, prepareValidationReset: si } = S({
		value: ii,
		required: M !== "external" && te,
		validation: M === "external" ? void 0 : j,
		validationMode: M === "external" ? "external" : "local",
		metaTouched: D?.touched,
		submitCount: dt?.submitCount,
		resolvedName: ht,
		setFieldError: dt?.setFieldError,
		handleChange: gt,
		handleBlur: _t,
		setManagedError: mn,
		getValueFromChangeEvent: q,
		getValueFromBlurEvent: q,
		normalizeValue: ri
	}), ci = fo(null), li = fo(null), ui = fo(null), di = oo((e) => {
		ci.current = e, an(e);
	}, [an]), fi = oo((e) => {
		ui.current = e, s(rt, e);
	}, [rt]), pi = H || typeof lt.size == "number" && lt.size > 1 || !nr, mi = fo({
		hasValueProp: hn,
		isMultiple: H,
		currentSelection: ni,
		currentSingleValue: ti,
		prepareValidationReset: si
	});
	lo(() => {
		mi.current = {
			hasValueProp: hn,
			isMultiple: H,
			currentSelection: ni,
			currentSingleValue: ti,
			prepareValidationReset: si
		};
	}, [
		ni,
		ti,
		hn,
		H,
		si
	]), so(() => {
		let e = ci.current, t = e?.form;
		if (!e || !t) return;
		let n, r = (t) => {
			for (let e of ei.current.values()) e.push(t);
			clearTimeout(n);
			let r = mi.current.prepareValidationReset();
			n = setTimeout(() => {
				if (t.defaultPrevented) return;
				let n = mi.current;
				if (n.hasValueProp) for (let t of Array.from(e.options)) t.selected = n.isMultiple ? n.currentSelection.includes(t.value) : t.value === n.currentSingleValue;
				else pr(Array.from(e.selectedOptions, (e) => e.value)), hr(e.value);
				K(""), _r(!1), r();
			}, 0);
		};
		return t.addEventListener("reset", r), () => {
			clearTimeout(n), t.removeEventListener("reset", r);
		};
	}, [
		ft,
		pi,
		ue
	]);
	let hi = fo(!1);
	so(() => {
		hi.current !== gr && (hi.current = gr, it?.(gr));
	}, [gr, it]);
	let gi = Math.max(0, he), _i = !pi && (me === !0 || !!at || me !== !1 && tr.length >= gi), ea = _i ? ig(G) : "", ta = uo(() => tr.flatMap((e, t) => e.hidden ? [] : [{
		option: e,
		index: t
	}]), [tr]), na = uo(() => ag(ta, ({ option: e }) => [
		e.value,
		e.label,
		st?.[e.value],
		tt?.[e.value]
	]), [
		ta,
		st,
		tt
	]), ia = uo(() => ea ? og(na, ea) : ta, [
		ta,
		ea,
		na
	]), aa = oo(() => {
		let e = ci.current;
		if (!e) return;
		let t = e;
		if (t.focus?.(), !e.multiple) {
			try {
				t.showPicker?.();
				return;
			} catch {}
			t.click?.();
		}
	}, []), { hideLabel: oa } = v(), sa = n ?? ht ?? "", ca = p(sa), la = r ?? (V ? !0 : oa) ?? !1, ua = le ?? (V && !sn ? !1 : void 0), fa = !la && (typeof n != "string" || n.length !== 0), pa = se === "compact", ma = (() => {
		let e = lt["aria-label"] ?? rn["aria-label"];
		return typeof e == "string" ? e : void 0;
	})(), ha = (() => {
		let e = lt["aria-labelledby"] ?? rn["aria-labelledby"];
		return typeof e == "string" && e.trim().length > 0 ? e.trim() : void 0;
	})(), X = la && typeof sa == "string" && sa.length > 0 && ha === void 0 ? ma ?? sa : ma, ga = tr.find((e) => e.value === ti) ?? (tr.length > 0 ? tr[0] : null), _a = ga === null ? "" : nt?.[ga.value] ?? ga.label, eo = ga === null ? null : ot?.[ga.value], to = p(_a), Z = !!ga?.hidden && !ti, no = uo(() => tr.filter((e) => !e.disabled).map((e) => e.value), [tr]), ro = uo(() => ia.filter((e) => !e.option.disabled).map((e) => e.option.value), [ia]), io = uo(() => ia.map(({ option: e }) => ({
		...e,
		label: nt?.[e.value] ?? e.label,
		leading: ot?.[e.value],
		description: st?.[e.value]
	})), [
		st,
		nt,
		ot,
		ia
	]), ao = em(io, ro, _i && tr.length >= 200), co = () => {
		_r(!1), K("");
	}, go = () => {
		gr || pi || lt.disabled || (K(""), _r(!0));
	}, _o = (e) => {
		if (e.disabled) return;
		let t = ci.current;
		t && (hn || hr(e.value), d(t, e.value), J(hg(t)), _r(!1), ui.current?.focus());
	}, es = (e) => {
		if (e.target instanceof Element && e.target.closest("[data-slot=select-clear-button]") || lt.disabled) return;
		if (pi) {
			let t = ci.current;
			if (!t) return;
			let n = e.target;
			if (n && t.contains(n)) return;
			e.preventDefault(), aa();
			return;
		}
		let t = ui.current;
		if (!t) return;
		let n = e.target;
		n && t.contains(n) || (e.preventDefault(), t.focus(), gr || go());
	}, is = oo((e) => {
		let t = e.currentTarget.multiple ? Array.from(e.currentTarget.selectedOptions).map((e) => e.value) : [e.currentTarget.value];
		hn || (pr(t), e.currentTarget.multiple || hr(e.currentTarget.value)), J(e);
	}, [hn, J]), as = (e) => {
		if (dp(e) || e.key !== "Enter" || e.currentTarget.getAttribute("aria-activedescendant")) return;
		e.preventDefault(), e.preventBaseUIHandler();
		let t = ia.find((e) => !e.option.disabled)?.option;
		t && _o(t);
	}, os = () => {
		let e = [], t = window.requestAnimationFrame(() => {
			ei.current.delete(t);
			let n = li.current?.ownerDocument ?? (typeof document == "object" ? document : null), r = n?.activeElement ?? null, i = n?.getElementById(_i ? `${ar}-dialog` : `${ar}-popup`) ?? null;
			if (r instanceof Node && (li.current?.contains(r) || i?.contains(r))) return;
			co();
			let a = ci.current;
			if (!a) return;
			let o = gg(a);
			e.some((e) => !e.defaultPrevented) ? _t(o) : ai(o);
		});
		ei.current.set(t, e);
	}, ss = ra(pa ? "[--_pc-input-message-size:12px] [--_pc-input-message-line-height:16px]" : void 0, C), cs = !!lt.disabled, ls = ns(U, y), us = fe({
		hideLabel: !0,
		isCompact: pa,
		withLabelDefaultClassName: $.layout.selectSpacing,
		hiddenLabelDefaultClassName: $.layout.hiddenSelectSpacing,
		withLabelCompactClassName: $.layout.selectSpacingCompact,
		hiddenLabelCompactClassName: $.layout.hiddenSelectSpacingCompact
	}), ds = ra($.control.base, "min-h-0", us, cs ? $.control.disabled : void 0, U ? pe : void 0, _), fs = ra($.nativeSelect.base, "min-h-0", us, H && $.nativeSelect.multiple, $.nativeSelect.option, U ? pe : void 0, _), ps = ts({
		compact: pa,
		disabled: cs,
		invalid: U,
		open: gr && !pi,
		grouped: V,
		ghost: ce === "ghost",
		className: ra("cursor-pointer", g)
	}), ms = ra($.adornment.base, cs ? $.adornment.disabled : void 0, ae), hs = R ?? (H ? null : /* @__PURE__ */ Q(rs, { open: !pi && gr })), gs = L && !cs && !ue && !H && ti !== ie ? /* @__PURE__ */ Q(Y, {
		type: "button",
		variant: "neutral",
		appearance: "ghost",
		size: "xs",
		iconOnly: !0,
		label: re,
		"aria-label": `${re} ${p(n) ?? "selection"}`,
		leadingIcon: /* @__PURE__ */ Q(x, {}),
		"data-slot": "select-clear-button",
		onClick: (e) => {
			e.stopPropagation();
			let t = ci.current;
			t && (hn || hr(ie), d(t, ie), J(hg(t)), _r(!1), (ui.current ?? t).focus({ preventScroll: !0 }));
		}
	}) : null, _s = gs || hs ? /* @__PURE__ */ ho(mo, { children: [gs, hs] }) : null, ec = ra($.adornment.base, "text-[var(--pc-color-input-icon,var(--pc-color-foreground-muted))]", cs ? $.adornment.disabled : void 0, z), tc = fn !== void 0 || dn !== void 0, nc = !tc && le !== !1;
	if (ue) {
		let e = tc ? /* @__PURE__ */ Q(tn, {
			compact: pa,
			helper: fn,
			error: dn,
			reserveSpace: !1
		}) : void 0;
		return /* @__PURE__ */ ho(t, {
			baseClassName: $.container,
			containerClassName: h,
			dataTheme: pn,
			styles: $.message,
			messageClassName: ss,
			helperClassName: w,
			errorClassName: T,
			helper: e,
			reserveSpace: V ? ua !== !1 : nc,
			children: [fa && /* @__PURE__ */ Q("label", {
				"data-pc-ui": "",
				id: ir,
				htmlFor: rr,
				className: ls,
				title: ca,
				children: sa
			}), /* @__PURE__ */ Q(de, { children: /* @__PURE__ */ ho("div", {
				"data-pc-ui": "",
				className: ps,
				"data-disabled": cs ? "true" : void 0,
				"data-skeleton": "true",
				"data-slot": V ? "field-group-control" : "select-skeleton-shell",
				children: [
					I && /* @__PURE__ */ Q("div", {
						"data-pc-ui": "",
						className: ms,
						children: /* @__PURE__ */ Q(b, { className: "h-4 w-4 rounded-full" })
					}),
					/* @__PURE__ */ Q("div", {
						"data-pc-ui": "",
						className: $.inner,
						children: /* @__PURE__ */ Q("div", {
							"data-pc-ui": "",
							"aria-hidden": "true",
							className: ra(ds, "flex items-center text-transparent select-none"),
							children: /* @__PURE__ */ Q(b, { className: "h-3.5 w-3/5 rounded-full" })
						})
					}),
					_s && /* @__PURE__ */ Q("div", {
						"data-pc-ui": "",
						className: ec,
						children: /* @__PURE__ */ Q(b, { className: "h-4 w-4 rounded-full" })
					})
				]
			}) })]
		});
	}
	let rc = oi?.required?.value ?? te, ic = ug(lt), ac = {
		...ic,
		...rn,
		form: ft,
		id: rr,
		ref: di,
		className: fs
	}, oc = `${mt}-message`, sc = [ic["aria-describedby"], dn || fn ? oc : void 0].filter(Boolean).join(" ") || void 0;
	ac["aria-describedby"] = sc, X === void 0 ? ha === void 0 ? fa && (ac["aria-labelledby"] = ir) : ac["aria-labelledby"] = ha : ac["aria-label"] = X, ac.onChange = is, ac.onBlur = ai, rc && (ac.required = !0, ac["aria-required"] = !0), U && (ac["aria-invalid"] = !0), H ? hn ? ac.value = ni : ac.defaultValue = cr : hn ? ac.value = ti : ac.defaultValue = W;
	let cc = {
		...ic,
		id: or,
		form: ft,
		name: ht,
		className: $.nativeSelect.hidden,
		tabIndex: -1,
		disabled: cs,
		required: rc,
		...hn ? { value: ti } : { defaultValue: W },
		onChange: is
	};
	cc["aria-hidden"] = !0;
	let lc = (() => {
		if (X === void 0) return ha ?? (fa ? ir : void 0);
	})(), uc = !_i && (ia.length > 0 ? ia.map(({ option: e, index: t }) => {
		let n = e.value === ti;
		return /* @__PURE__ */ Q(ng, {
			value: e.value,
			disabled: e.disabled,
			label: nt?.[e.value] ?? e.label,
			leading: ot?.[e.value],
			description: st?.[e.value],
			trailing: n && /* @__PURE__ */ Q("span", {
				"data-pc-ui": "",
				className: $.dropdown.optionSelectedIcon,
				children: /* @__PURE__ */ Q(da, {})
			})
		}, `${e.value}-${String(t)}`);
	}) : /* @__PURE__ */ Q("div", {
		"data-pc-ui": "",
		className: $.dropdown.empty,
		children: "No options are available."
	})), dc = _i ? cp : eg, fc = /* @__PURE__ */ ho(mo, { children: [
		/* @__PURE__ */ ho(t, {
			baseClassName: $.container,
			containerClassName: h,
			belowFieldContent: l,
			belowFieldContentClassName: u,
			belowFieldContentInheritsTheme: f,
			dataTheme: pn,
			styles: $.message,
			messageClassName: ss,
			helperClassName: w,
			errorClassName: T,
			messageId: oc,
			error: dn,
			helper: fn,
			reserveSpace: ua !== !1,
			children: [fa && /* @__PURE__ */ Q("label", {
				"data-pc-ui": "",
				id: ir,
				htmlFor: rr,
				className: ls,
				title: ca,
				children: sa
			}), /* @__PURE__ */ Q(de, { children: /* @__PURE__ */ ho("div", {
				"data-pc-ui": "",
				ref: li,
				className: ps,
				"data-disabled": cs ? "true" : void 0,
				onMouseDown: es,
				"data-slot": V ? "field-group-control" : "select-shell",
				"data-pc-appearance": ce === "ghost" && !U && !V ? ce : void 0,
				children: [
					I && /* @__PURE__ */ Q("div", {
						"data-pc-ui": "",
						className: ms,
						children: I
					}),
					/* @__PURE__ */ Q("div", {
						"data-pc-ui": "",
						className: $.inner,
						children: pi ? /* @__PURE__ */ Q("select", {
							"data-pc-ui": "",
							...ac,
							children: oe
						}) : /* @__PURE__ */ ho(mo, { children: [/* @__PURE__ */ Q("select", {
							"data-pc-ui": "",
							ref: di,
							...cc,
							children: oe
						}), /* @__PURE__ */ ho(dc, {
							"data-pc-ui": "",
							id: rr,
							ref: fi,
							type: "button",
							role: "combobox",
							"aria-expanded": gr,
							"aria-controls": _i ? `${ar}-dialog` : ar,
							"aria-haspopup": _i ? "dialog" : "listbox",
							"aria-describedby": sc,
							"aria-invalid": U ? !0 : void 0,
							"aria-required": rc ? !0 : void 0,
							"aria-label": X,
							"aria-labelledby": lc,
							disabled: cs,
							autoFocus: lt.autoFocus,
							className: ds,
							onBlur: os,
							children: [eo && /* @__PURE__ */ Q("span", {
								"data-pc-ui": "",
								"aria-hidden": "true",
								className: "mr-2 flex shrink-0 items-center",
								children: eo
							}), /* @__PURE__ */ Q("span", {
								"data-pc-ui": "",
								"data-slot": Z ? "select-placeholder" : "select-value",
								className: ra($.control.display, Z && "text-[var(--pc-color-input-placeholder,var(--pc-color-foreground-muted))]"),
								title: to,
								children: ga && ct ? ct(ga.value, _a) : _a
							})]
						})] })
					}),
					_s && /* @__PURE__ */ Q("div", {
						"data-pc-ui": "",
						className: ec,
						children: _s
					})
				]
			}) })]
		}),
		!pi && _i && /* @__PURE__ */ Q(fp, {
			id: `${ar}-dialog`,
			anchorRef: li,
			open: gr,
			onClose: co,
			dialog: !0,
			labelledBy: fa ? ir : void 0,
			ariaLabel: X,
			children: /* @__PURE__ */ ho("div", {
				"data-pc-ui": "",
				className: "flex min-h-0 flex-col",
				children: [
					/* @__PURE__ */ Q(mp, {
						query: G,
						onKeyDown: as,
						placeholder: ge,
						ariaLabel: sg(sa, "Search options")
					}),
					/* @__PURE__ */ Q(tm, {
						id: ar,
						"aria-labelledby": fa ? ir : void 0,
						"aria-label": X,
						className: $.dropdown.list,
						options: io,
						selected: (e) => e === ti,
						empty: ea ? _e : et,
						choiceWindow: ao
					}),
					at && /* @__PURE__ */ Q("div", {
						"data-pc-ui": "",
						"data-slot": "select-popup-action",
						className: "shrink-0 border-t border-[var(--pc-color-border)] p-1",
						children: /* @__PURE__ */ Q(Y, {
							variant: "neutral",
							appearance: "ghost",
							size: "sm",
							fullWidth: !0,
							alignment: "start",
							label: at.label,
							leadingIcon: at.leadingIcon,
							disabled: at.disabled,
							onClick: () => {
								co(), ui.current?.focus({ preventScroll: !0 }), at.onSelect();
							}
						})
					})
				]
			})
		}),
		!pi && !_i && /* @__PURE__ */ Q(tg, {
			id: ar,
			labelledBy: fa ? ir : void 0,
			ariaLabel: X,
			anchorRef: li,
			open: gr,
			onClose: co,
			children: /* @__PURE__ */ Q("div", {
				"data-pc-ui": "",
				className: $.dropdown.content,
				children: uc
			})
		})
	] });
	return !_i && !pi ? /* @__PURE__ */ Q(_h, {
		value: ti,
		open: gr,
		modal: !1,
		disabled: cs,
		onOpenChange: (e) => {
			e ? go() : co();
		},
		onValueChange: (e) => {
			let t = tr.find((t) => t.value === e);
			t && _o(t);
		},
		children: fc
	}) : /* @__PURE__ */ Q(ap, {
		modal: !1,
		open: gr,
		onOpenChange: (e) => {
			e ? go() : co();
		},
		value: ti,
		onValueChange: (e) => {
			let t = tr.find((t) => t.value === e);
			t && _o(t);
		},
		inputValue: G,
		onInputValueChange: (e, t) => {
			t.reason === "input-change" && K(e);
		},
		items: no,
		filteredItems: ro,
		virtualized: ao.enabled,
		onItemHighlighted: ao.onItemHighlighted,
		filter: null,
		autoHighlight: !0,
		disabled: pi || cs,
		children: fc
	});
});
_g.displayName = "Select", h(_g), f(_g);
export { em as _, rg as a, ts as b, up as c, fp as d, tm as f, dp as g, cp as h, og as i, lp as l, mp as m, ag as n, gp as o, ap as p, ig as r, hp as s, _g as t, op as u, rs as v, ns as y };
