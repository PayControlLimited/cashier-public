/* CASHIER_CORE_CRYPTO_SELECT=0 */
import { n as e, t } from "./rolldown-runtime-Cbv8sVBq.js";
import { Ct as n, wt as r } from "./purchase-BkVpFFS4.js";
import { $ as i, A as a, An as o, C as s, Cn as c, D as l, Dn as u, E as d, Fn as f, Gt as p, In as m, J as h, K as g, L as _, Ln as v, M as y, Mn as b, N as x, Nn as S, O as C, On as w, Ot as T, Pn as E, Pt as D, Q as O, R as k, Rn as A, Rt as j, S as M, Sn as N, T as P, Tn as F, U as I, V as L, Wt as R, X as z, Xt as ee, Z as B, _n as V, an as H, at as U, bn as te, bt as W, c as G, cn as ne, ct as re, dn as K, dt as q, et as ie, fn as ae, ft as oe, gn as se, gt as J, hn as ce, ht as le, it as ue, j as de, jn as fe, k as pe, kn as me, l as he, ln as ge, lt as _e, mn as ve, mt as ye, o as be, on as xe, ot as Se, pn as Ce, pt as we, q as Te, qt as Ee, rn as De, rt as Oe, s as ke, sn as Ae, st as je, tt as Me, un as Ne, ut as Pe, vn as Fe, w as Ie, wn as Le, xn as Re, yn as ze, z as Be, zn as Ve, zt as He } from "./Select-CBMyQb8H.js";
import { $ as Ue, $r as We, $t as Ge, A as Ke, Ai as Y, An as qe, Ar as Je, At as Ye, B as Xe, Bi as Ze, Bn as Qe, Br as $e, Ct as et, D as tt, Di as nt, Dr as rt, Ei as it, Et as at, Fi as ot, Fn as st, Ft as ct, G as lt, Gn as ut, Gr as dt, Gt as ft, H as pt, Hi as mt, Ht as ht, I as gt, Ii as _t, In as vt, J as yt, Jr as bt, Jt as xt, K as St, Kr as Ct, L as wt, Li as Tt, Ln as Et, Lr as Dt, Lt as Ot, M as kt, Mi as At, Mr as jt, N as Mt, Ni as Nt, Nn as Pt, Nr as Ft, O as It, Oi as Lt, On as Rt, Or as zt, Ot as Bt, P as Vt, Pi as Ht, Pn as Ut, Q as Wt, Qt as Gt, Rn as Kt, Rr as qt, Rt as Jt, S as Yt, Si as Xt, Sn as Zt, St as Qt, T as $t, Ti as en, Tr as tn, U as nn, V as rn, Vi as an, Vn as on, Vr as sn, W as cn, Wn as ln, Wr as un, Wt as dn, X as fn, Y as pn, Yr as mn, Z as hn, Zr as gn, Zt as _n, _t as vn, a as yn, ai as bn, at as xn, bn as Sn, bt as Cn, c as wn, cn as Tn, cr as En, ct as Dn, di as On, dr as kn, dt as An, et as jn, h as Mn, hi as Nn, i as Pn, it as Fn, j as In, ji as X, jn as Ln, jr as Rn, k as zn, ki as Bn, kr as Vn, l as Hn, ln as Un, lr as Wn, lt as Gn, ni as Kn, nt as qn, o as Jn, oi as Yn, on as Xn, or as Zn, ot as Qn, pt as $n, q as er, qr as tr, qt as nr, r as rr, rr as ir, rt as ar, s as or, sn as sr, st as cr, tt as lr, ut as ur, v as dr, vi as fr, vr as pr, vt as mr, w as hr, wi as gr, wr as _r, wt as vr, xn as yr, xt as br, y as xr, yi as Sr, yt as Cr, z as wr, zi as Tr, zn as Er, zr as Dr, zt as Or } from "./icons-CUFfY5ub.js";
import { a as kr, d as Ar, f as jr, g as Mr, l as Nr, m as Pr, n as Fr, o as Ir, p as Lr, r as Rr, s as zr, t as Br, u as Vr } from "./uiTheme-BN3EqKxM.js";
import { n as Hr } from "./Tag-C5mWhpuI.js";
import { n as Ur, t as Wr } from "./useCopyToClipboard-BW7NaYIf.js";
import { t as Gr } from "./Input-CCPTsA6Q.js";
import * as Z from "react";
import { Children as Kr, Fragment as qr, Suspense as Jr, cloneElement as Yr, createContext as Xr, createElement as Zr, forwardRef as Qr, isValidElement as $r, lazy as ei, useCallback as ti, useContext as ni, useEffect as ri, useId as ii, useLayoutEffect as ai, useMemo as oi, useRef as si, useState as ci, useSyncExternalStore as li, version as ui } from "react";
import { Fragment as di, jsx as Q, jsxs as $ } from "react/jsx-runtime";
import * as fi from "react-dom";
import { flushSync as pi } from "react-dom";
// ../ui-foundation/src/lib/adopted/nativeInert.ts
function mi(e) {
	return Number.parseInt(ui, 10) < 19 ? e ? "true" : void 0 : e;
}
// ../../node_modules/@base-ui/react/use-render/useRender.mjs
function hi(e) {
	return At(e.defaultTagName ?? "div", e, e);
}
// ../../node_modules/clsx/dist/clsx.mjs
function gi(e) {
	var t, n, r = "";
	if (typeof e == "string" || typeof e == "number") r += e;
	else if (typeof e == "object") {
		if (Array.isArray(e)) {
			var i = e.length;
			for (t = 0; t < i; t++) e[t] && (n = gi(e[t])) && (r && (r += " "), r += n);
		} else for (n in e) e[n] && (r && (r += " "), r += n);
	}
	return r;
}
function _i() {
	for (var e, t, n = 0, r = "", i = arguments.length; n < i; n++) (e = arguments[n]) && (t = gi(e)) && (r && (r += " "), r += t);
	return r;
}
// ../../node_modules/class-variance-authority/dist/index.mjs
var vi = (e) => typeof e == "boolean" ? `${e}` : e === 0 ? "0" : e, yi = _i, bi = (e, t) => (n) => {
	if (t?.variants == null) return yi(e, n?.class, n?.className);
	let { variants: r, defaultVariants: i } = t, a = Object.keys(r).map((e) => {
		let t = n?.[e], a = i?.[e];
		if (t === null) return null;
		let o = vi(t) || vi(a);
		return r[e][o];
	}), o = n && Object.entries(n).reduce((e, t) => {
		let [n, r] = t;
		return r === void 0 || (e[n] = r), e;
	}, {});
	return yi(e, a, t?.compoundVariants?.reduce((e, t) => {
		let { class: n, className: r, ...a } = t;
		return Object.entries(a).every((e) => {
			let [t, n] = e;
			return Array.isArray(n) ? n.includes({
				...i,
				...o
			}[t]) : {
				...i,
				...o
			}[t] === n;
		}) ? [
			...e,
			n,
			r
		] : e;
	}, []), n?.class, n?.className);
}, xi = bi("h-5 gap-1 rounded-[var(--pc-radius-tag,var(--pc-radius-3xl))] border border-transparent px-2 py-0.5 text-xs font-medium transition-[background-color,color] duration-[var(--pc-motion-duration-control,100ms)] motion-reduce:transition-none has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&>svg]:size-3! group/badge inline-flex w-fit shrink-0 items-center justify-center overflow-hidden whitespace-nowrap focus-visible:border-[var(--pc-color-input-focus-ring)] focus-visible:ring-[3px] focus-visible:ring-[var(--pc-color-input-focus-ring)] aria-invalid:border-[var(--pc-color-destructive,var(--pc-color-destructive-ink))] aria-invalid:ring-[var(--pc-color-input-invalid-focus-ring)] [&>svg]:pointer-events-none", {
	variants: { variant: {
		default: "bg-[var(--pc-color-primary,var(--pc-resolved-theme-action-background))] text-[var(--pc-color-primary-foreground,var(--pc-resolved-theme-action-foreground))] [a]:hover:bg-[color-mix(in_srgb,var(--pc-color-primary,var(--pc-resolved-theme-action-background))_80%,transparent)]",
		secondary: "bg-[var(--pc-color-secondary,var(--pc-resolved-theme-supporting-background))] text-[var(--pc-color-secondary-foreground,var(--pc-resolved-theme-supporting-foreground))] [a]:hover:bg-[color-mix(in_srgb,var(--pc-color-secondary,var(--pc-resolved-theme-supporting-background))_80%,transparent)]",
		destructive: "bg-[var(--pc-resolved-context-background)] [a]:hover:bg-[var(--pc-resolved-context-hover)] focus-visible:ring-[var(--pc-resolved-context-focus)] text-[var(--pc-resolved-context-foreground)]",
		outline: "border-[color-mix(in_srgb,var(--pc-color-border),var(--pc-resolved-theme-foreground)_45%)] text-[var(--pc-resolved-theme-foreground)] [a]:hover:bg-[var(--pc-resolved-theme-muted-background)] [a]:hover:text-[var(--pc-color-muted-foreground,var(--pc-color-foreground-muted))]",
		ghost: "hover:bg-[var(--pc-resolved-theme-muted-background)] hover:text-[var(--pc-color-muted-foreground,var(--pc-color-foreground-muted))] dark:hover:bg-[color-mix(in_srgb,var(--pc-resolved-theme-muted-background)_50%,transparent)]",
		link: "text-[var(--pc-color-primary,var(--pc-resolved-theme-action-background))] underline-offset-4 hover:underline"
	} },
	defaultVariants: { variant: "default" }
});
function Si({ className: e, variant: t = "default", render: n, ...r }) {
	return hi({
		defaultTagName: "span",
		props: mt({
			"data-pc-ui": "",
			"data-semantic-tone": t === "destructive" ? "danger" : void 0,
			className: X(xi({ variant: t }), e)
		}, r),
		render: n,
		state: {
			slot: "badge",
			variant: t
		}
	});
}
// ../../node_modules/@base-ui/react/separator/Separator.mjs
var Ci = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { className: n, render: r, orientation: i = "horizontal", style: a, ...o } = e;
	return At("div", e, {
		state: { orientation: i },
		ref: t,
		props: [{
			role: "separator",
			"aria-orientation": i
		}, o]
	});
});
process.env.NODE_ENV !== "production" && (Ci.displayName = "Separator");
// ../ui-foundation/src/lib/adopted/ItemParts.tsx
var wi = bi("[&:is(a[href],button:enabled):not([aria-disabled=true])]:cursor-pointer [a]:hover:bg-[var(--pc-resolved-theme-muted-background)] rounded-[var(--pc-radius-2xl)] border text-sm group/item flex w-full min-w-0 flex-wrap items-center transition-colors duration-100 outline-none focus-visible:border-[var(--pc-color-input-focus-ring)] focus-visible:ring-[3px] focus-visible:ring-[var(--pc-color-input-focus-ring)] [a]:transition-colors", {
	variants: {
		variant: {
			default: "border-transparent",
			outline: "border-[var(--pc-color-border)]",
			muted: "bg-[var(--pc-resolved-item-muted-background,color-mix(in_srgb,var(--pc-resolved-theme-muted-background)_50%,transparent))] border-transparent"
		},
		size: {
			default: "gap-3.5 px-4 py-3.5",
			sm: "gap-3.5 px-3.5 py-3",
			xs: "gap-2.5 px-3 py-2.5 in-data-[slot=dropdown-menu-content]:p-0"
		}
	},
	defaultVariants: {
		variant: "default",
		size: "default"
	}
});
function Ti({ className: e, variant: t = "default", size: n = "default", render: r, ...i }) {
	return hi({
		defaultTagName: "div",
		render: r,
		props: mt({
			"data-pc-ui": "",
			className: X(wi({
				variant: t,
				size: n
			}), e)
		}, i),
		state: {
			slot: "item",
			variant: t,
			size: n
		}
	});
}
function Ei(e, t, { className: n, render: r, ...i }) {
	return hi({
		defaultTagName: "div",
		render: r,
		props: mt({
			"data-pc-ui": "",
			className: X(t, n)
		}, i),
		state: { slot: e }
	});
}
function Di({ className: e, ...t }) {
	return /* @__PURE__ */ Q("div", {
		"data-pc-ui": "",
		role: "list",
		"data-slot": "item-group",
		className: X("gap-4 has-data-[size=sm]:gap-2.5 has-data-[size=xs]:gap-2 group/item-group flex w-full flex-col", e),
		...t
	});
}
var Oi = bi("gap-2 group-has-data-[slot=item-description]/item:translate-y-0.5 group-has-data-[slot=item-description]/item:self-start flex shrink-0 items-center justify-center [&_svg]:pointer-events-none", {
	variants: { variant: {
		default: "bg-transparent",
		icon: "[&_svg:not([class*=size-])]:size-4",
		image: "size-10 overflow-hidden rounded-[var(--pc-radius-xl)] group-data-[size=sm]/item:size-8 group-data-[size=xs]/item:size-6 group-data-[size=xs]/item:rounded-[var(--pc-radius-lg)] [&_img]:size-full [&_img]:object-cover"
	} },
	defaultVariants: { variant: "default" }
});
function ki({ variant: e = "default", className: t, ...n }) {
	return Ei("item-media", Oi({ variant: e }), {
		"data-variant": e,
		className: t,
		...n
	});
}
function Ai(e) {
	return Ei("item-content", "gap-1 group-data-[size=xs]/item:gap-0.5 flex min-w-0 flex-1 flex-col [&+[data-slot=item-content]]:flex-none", e);
}
function ji(e) {
	return Ei("item-title", "gap-2 text-sm leading-snug font-medium underline-offset-4 line-clamp-1 flex w-fit min-w-0 items-center", e);
}
function Mi(e) {
	return Ei("item-description", "text-[var(--pc-color-foreground-muted)] text-start text-sm line-clamp-2 font-normal [&>a]:underline [&>a]:underline-offset-4 [&>a:hover]:text-[var(--pc-color-brand)]", e);
}
function Ni(e) {
	return Ei("item-actions", "gap-2 flex items-center", e);
}
function Pi(e) {
	return Ei("item-header", "gap-2 flex basis-full items-center justify-between", e);
}
function Fi(e) {
	return Ei("item-footer", "gap-2 flex basis-full items-center justify-between", e);
}
// ../ui-foundation/src/lib/ItemInteraction.tsx
var Ii = [
	"button",
	"a[href]",
	"input",
	"select",
	"textarea",
	"summary",
	"[contenteditable]:not([contenteditable=\"false\"])",
	...[
		"button",
		"link",
		"checkbox",
		"switch",
		"radio",
		"combobox",
		"slider",
		"spinbutton",
		"textbox",
		"treeitem",
		"menuitem",
		"menuitemcheckbox",
		"menuitemradio",
		"option"
	].map((e) => `[role="${e}"]`)
].join(",");
function Li(e, t) {
	if (e.defaultPrevented) return;
	let n = e.target;
	if (n instanceof Element) {
		if (n.closest(Ii)) return;
		let e = n.closest("label");
		if (e instanceof HTMLLabelElement && e.control) return;
	}
	let r = e.currentTarget.ownerDocument.getSelection();
	r && !r.isCollapsed && e.currentTarget.contains(r.anchorNode) || e.currentTarget.querySelector(":scope > button[data-item-activation]")?.matches(":disabled") || t();
}
var Ri = Qr(function({ label: e, labelledBy: t, expanded: n, controls: r, disabled: i, className: a, onSelect: o, onClick: s, ...c }, l) {
	return /* @__PURE__ */ Q("button", {
		...c,
		ref: l,
		type: "button",
		"data-pc-ui": "",
		"data-item-activation": "",
		"data-slot": c["data-slot"] ?? "selection-surface-control",
		"data-pc-part": c["data-pc-part"] ?? "selection-control",
		"aria-label": e ?? c["aria-label"],
		"aria-labelledby": e ? void 0 : t ?? c["aria-labelledby"],
		"aria-expanded": n ?? c["aria-expanded"],
		"aria-controls": r ?? c["aria-controls"],
		"aria-disabled": i ?? c["aria-disabled"],
		disabled: i,
		className: X("absolute inset-0 -z-[1] h-full w-full cursor-inherit rounded-[inherit] border-0 bg-transparent p-0 focus-visible:outline-solid focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--pc-color-ring,var(--pc-color-input-focus-border,var(--pc-resolved-theme-foreground)))]", a),
		onClick: (e) => {
			s?.(e), e.defaultPrevented || (e.stopPropagation(), o?.(e));
		}
	});
}), zi = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (zi.displayName = "AccordionRootContext");
function Bi() {
	let e = Z.useContext(zi);
	if (e === void 0) throw Error(process.env.NODE_ENV === "production" ? an(10) : "Base UI: AccordionRootContext is missing. Accordion parts must be placed within <Accordion.Root>.");
	return e;
}
// ../../node_modules/@base-ui/react/accordion/root/AccordionRoot.mjs
var Vi = { value: () => null }, Hi = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: r, disabled: i = !1, hiddenUntilFound: a, keepMounted: o, loopFocus: s, onValueChange: c, multiple: l = !1, orientation: u = "vertical", value: d, defaultValue: f, style: p, ...m } = e, h = f ?? Ht;
	/* istanbul ignore else -- `process.env.NODE_ENV` is a build-time constant under test */
	process.env.NODE_ENV !== "production" && Z.useEffect(() => {
		a && o === !1 && Tt("The `keepMounted={false}` prop on `Accordion.Root` is ignored when `hiddenUntilFound` is enabled, since panels must remain mounted while closed.");
	}, [a, o]);
	let g = Z.useRef([]), [_, v] = Ve({
		controlled: d,
		default: h,
		name: "Accordion",
		state: "value"
	}), y = nt((e, t, n) => {
		if (!l) {
			let t = _[0] === e ? [] : [e];
			if (c?.(t, n), n.isCanceled) return;
			v(t);
		} else if (t) {
			let t = _.slice();
			if (t.push(e), c?.(t, n), n.isCanceled) return;
			v(t);
		} else {
			let t = _.filter((t) => t !== e);
			if (c?.(t, n), n.isCanceled) return;
			v(t);
		}
	}), b = Z.useMemo(() => ({
		value: _,
		disabled: i,
		orientation: u
	}), [
		_,
		i,
		u
	]), x = Z.useMemo(() => ({
		disabled: i,
		handleValueChange: y,
		hiddenUntilFound: a ?? !1,
		keepMounted: o ?? !1,
		state: b,
		value: _
	}), [
		i,
		y,
		a,
		o,
		b,
		_
	]), S = At("div", e, {
		state: b,
		ref: t,
		props: m,
		stateAttributesMapping: Vi
	});
	return /*#__PURE__*/ Q(zi.Provider, {
		value: x,
		children: /*#__PURE__*/ Q(A, {
			elementsRef: g,
			children: S
		})
	});
});
process.env.NODE_ENV !== "production" && (Hi.displayName = "AccordionRoot");
// ../../node_modules/@base-ui/react/collapsible/root/useCollapsibleRoot.mjs
function Ui(e) {
	let { open: t, defaultOpen: n = !1, onOpenChange: r, disabled: i } = e, [a, o] = Ve({
		controlled: t,
		default: n,
		name: "Collapsible",
		state: "open"
	}), { mounted: s, setMounted: c, transitionStatus: l } = tr(a, !0, !0), u = gr(), [d, f] = Z.useState(), p = d === null ? void 0 : d ?? u, m = nt((e) => {
		let t = !a, n = gn(Xt, e.nativeEvent);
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
var Wi = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (Wi.displayName = "CollapsibleRootContext");
function Gi() {
	let e = Z.useContext(Wi);
	if (e === void 0) throw Error(process.env.NODE_ENV === "production" ? an(15) : "Base UI: CollapsibleRootContext is missing. Collapsible parts must be placed within <Collapsible.Root>.");
	return e;
}
// ../../node_modules/@base-ui/react/accordion/item/AccordionItemContext.mjs
var Ki = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (Ki.displayName = "AccordionItemContext");
function qi() {
	let e = Z.useContext(Ki);
	if (e === void 0) throw Error(process.env.NODE_ENV === "production" ? an(9) : "Base UI: AccordionItemContext is missing. Accordion parts must be placed within <Accordion.Item>.");
	return e;
}
// ../../node_modules/@base-ui/react/collapsible/panel/CollapsiblePanelDataAttributes.mjs
var Ji = "data-open", Yi = "data-closed", Xi = Ct, Zi = "data-panel-open", Qi = { [Ji]: "" }, $i = { [Yi]: "" }, ea = { open(e) {
	return e ? { [Zi]: "" } : null;
} }, ta = { open(e) {
	return e ? Qi : $i;
} }, na = "data-index", ra = {
	...ta,
	index: (e) => ({ [na]: String(e) }),
	...un,
	value: () => null
}, ia = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { className: n, disabled: r = !1, onOpenChange: i, render: a, value: o, style: s, ...c } = e, { ref: l, index: u } = v(), d = Tr(t, l), { disabled: f, handleValueChange: p, state: m, value: h } = Bi(), g = gr(), _ = o ?? g, y = r || f, b = h.indexOf(_) !== -1, x = nt((e, t) => {
		i?.(e, t), t.isCanceled || p(_, e, t);
	}), S = Ui({
		open: b,
		onOpenChange: x,
		disabled: y
	}), C = Z.useMemo(() => ({
		open: S.open,
		disabled: S.disabled,
		transitionStatus: S.transitionStatus
	}), [
		S.open,
		S.disabled,
		S.transitionStatus
	]), w = Z.useMemo(() => ({
		...S,
		onOpenChange: x,
		state: C
	}), [
		S,
		C,
		x
	]), T = Z.useMemo(() => ({
		...m,
		hidden: !b && !S.mounted,
		index: u,
		disabled: y,
		open: b
	}), [
		S.mounted,
		y,
		u,
		b,
		m
	]), E = gr(), [D, O] = Z.useState(), k = D === null ? void 0 : D ?? E, A = Z.useMemo(() => ({
		defaultTriggerId: E,
		open: b,
		state: T,
		setTriggerId: O,
		triggerId: k
	}), [
		E,
		b,
		T,
		O,
		k
	]), j = At("div", e, {
		state: T,
		ref: d,
		props: c,
		stateAttributesMapping: ra
	});
	return /*#__PURE__*/ Q(Wi.Provider, {
		value: w,
		children: /*#__PURE__*/ Q(Ki.Provider, {
			value: A,
			children: j
		})
	});
});
process.env.NODE_ENV !== "production" && (ia.displayName = "AccordionItem");
// ../../node_modules/@base-ui/react/accordion/header/AccordionHeader.mjs
var aa = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, ...a } = e, { state: o } = qi();
	return At("h3", e, {
		state: o,
		ref: t,
		props: a,
		stateAttributesMapping: ra
	});
});
process.env.NODE_ENV !== "production" && (aa.displayName = "AccordionHeader");
// ../../node_modules/@base-ui/react/accordion/trigger/AccordionTrigger.mjs
var oa = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { disabled: n, className: r, id: i, render: a, nativeButton: o = !0, style: s, ...c } = e, { panelId: l, open: u, handleTrigger: d, disabled: f } = Gi(), { getButtonProps: p, buttonRef: m } = Vn({
		disabled: n || f,
		focusableWhenDisabled: !0,
		native: o
	}), { defaultTriggerId: h, state: g, setTriggerId: _ } = qi(), v = i || void 0, y = v ?? h;
	return it(() => (_((e) => v ?? (e === null ? void 0 : e)), () => {
		_((e) => e === v ? null : e);
	}), [v, _]), At("button", e, {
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
		stateAttributesMapping: ea
	});
});
process.env.NODE_ENV !== "production" && (oa.displayName = "AccordionTrigger");
// ../../node_modules/@base-ui/react/collapsible/panel/useCollapsiblePanel.mjs
var sa = {
	height: void 0,
	width: void 0
};
function ca(e) {
	let { externalRef: t, hiddenUntilFound: n, id: r, keepMounted: i, mounted: a, onOpenChange: o, open: s, setMounted: c, setOpen: l, transitionStatus: u } = e, d = Z.useRef(null), f = Z.useRef(null), [p, m] = Z.useState(sa), h = Z.useRef(sa), g = Z.useRef(!1), _ = Z.useRef(s), v = Z.useRef(!1), [y, b] = Z.useState(!1), x = Z.useRef(null), S = Tr(t, d), C = rt(s), w = tn(d), T = !s && !a, E = y ? "idle" : u, D = s && (_.current || v.current), O = !s && a && f.current === "css-animation" && p.height === void 0 && p.width === void 0 ? h.current : p, k = n && T && f.current !== "css-animation", A = nt((e, t = !0) => {
		t && (h.current = e), m(e);
	}), j = nt(() => {
		x.current?.(), x.current = null;
	}), M = nt((e) => {
		j(), x.current = () => {
			x.current = null, e();
		};
	}), N = nt(() => {
		s && a && f.current === "css-animation" && (v.current = !0);
	});
	it(() => {
		y && u !== "starting" && b(!1);
	}, [y, u]), Z.useEffect(() => () => {
		N(), j();
	}, [N, j]), it(() => {
		let e = d.current;
		if (!e) return;
		!s && x.current && j();
		let t = ua(e, D);
		if (f.current = t, s && u === "idle" && _.current && t === "css-animation") {
			h.current = la(e);
			return;
		}
		if (s && u === "starting") {
			let n = g.current;
			if (g.current = !1, t === "none") {
				A(la(e)), b(!0);
				return;
			}
			if (t === "css-transition") {
				let t = pa(e);
				if (A(la(e)), !n) return t;
				let r = fa(e, "transition-duration", "0s");
				return M(r), b(!0), t;
			}
			A(la(e));
			let r = fa(e, "animation-name", "none");
			if (!n) {
				r();
				return;
			}
			let i = fa(e, "animation-duration", "0s");
			r(), M(i), b(!0);
			return;
		}
		if (!s && a && (u === "idle" || u === "starting")) {
			if (_.current = !1, v.current = !1, t === "none") {
				A(sa, !1), c(!1);
				return;
			}
			A(la(e));
			return;
		}
		if (u !== "ending") return;
		if (t === "none") {
			c(!1);
			return;
		}
		let n = la(e);
		n.height > 0 || n.width > 0 ? (A(n), t === "css-animation" && fa(e, "animation-name", "none")()) : c(!1);
	}, [
		a,
		s,
		j,
		A,
		c,
		M,
		D,
		u
	]), _r({
		enabled: s && a && E === "idle",
		open: !0,
		ref: d,
		onComplete() {
			s && A(sa, !1);
		}
	}), Z.useEffect(() => {
		if (s || !a || E !== "ending" || !d.current) return;
		let e = new AbortController(), t = -1;
		function n() {
			C.current || (c(!1), A(sa, !1));
		}
		return t = bt.request(() => {
			w(n, e.signal);
		}), () => {
			bt.cancel(t), e.abort();
		};
	}, [
		C,
		a,
		s,
		E,
		w,
		A,
		c
	]), it(() => {
		let e = d.current;
		e && n && T && e.setAttribute("hidden", "until-found");
	}, [T, n]), Z.useEffect(function() {
		let e = d.current;
		if (!e) return;
		function t(e) {
			let t = gn(Nn, e);
			o(!0, t), t.isCanceled || (g.current = !0, l(!0));
		}
		return zt(e, "beforematch", t);
	}, [o, l]);
	let P = i || n || a || s;
	return {
		height: O.height,
		props: {
			...k ? { [Xi]: "" } : void 0,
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
function la(e) {
	return {
		height: e.scrollHeight,
		width: e.scrollWidth
	};
}
function ua(e, t) {
	let n = qt(e).getComputedStyle(e), r = (n.animationName.split(",").map((e) => e.trim()).some((e) => e !== "" && e !== "none") || t) && da(n.animationDuration), i = da(n.transitionDuration);
	return r && i ? 
	/* istanbul ignore else -- `process.env.NODE_ENV` is a build-time constant under test */
	(process.env.NODE_ENV !== "production" && Tt("CSS transitions and CSS animations both detected on Collapsible or Accordion panel.", "Only one of either animation type should be used."), "css-transition") : i ? "css-transition" : r ? "css-animation" : "none";
}
function da(e) {
	return e.split(",").map((e) => e.trim()).some((e) => e !== "" && Number.parseFloat(e) > 0);
}
function fa(e, t, n) {
	let r = e.style.getPropertyValue(t), i = e.style.getPropertyPriority(t);
	return e.style.setProperty(t, n), () => {
		r === "" ? e.style.removeProperty(t) : e.style.setProperty(t, r, i);
	};
}
function pa(e) {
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
	let r = bt.request(n);
	return () => {
		bt.cancel(r), n();
	};
}
// ../../node_modules/@base-ui/react/accordion/panel/AccordionPanelCssVars.mjs
var ma = "--accordion-panel-height", ha = "--accordion-panel-width", ga = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { className: n, hiddenUntilFound: r, keepMounted: i, id: a, render: o, style: s, ...c } = e, { hiddenUntilFound: l, keepMounted: u } = Bi(), { defaultPanelId: d, mounted: f, onOpenChange: p, open: m, setMounted: h, setOpen: g, setPanelIdState: _, transitionStatus: v } = Gi(), y = r ?? l, b = i ?? u, x = a || void 0, S = a ?? d;
	process.env.NODE_ENV !== "production" && Z.useEffect(() => {
		i === !1 && y && Tt("The `keepMounted={false}` prop on an `Accordion.Panel` is ignored when `hiddenUntilFound` is enabled on the panel or root, since the panel must remain mounted while closed.");
	}, [y, i]), it(() => (_((e) => x ?? (e === null ? void 0 : e)), () => {
		_((e) => e === x ? null : e);
	}), [x, _]);
	let { height: C, props: w, ref: T, shouldPreventOpenAnimation: E, shouldRender: D, transitionStatus: O, width: k } = ca({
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
	}), { state: A, triggerId: j } = qi(), M = {
		...A,
		transitionStatus: O
	}, N = Nt(s, M), P = At("div", {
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
					[ma]: C === void 0 ? "auto" : `${C}px`,
					[ha]: k === void 0 ? "auto" : `${k}px`
				}
			},
			c,
			N ? { style: N } : void 0,
			E ? { style: { animationName: "none" } } : void 0
		],
		stateAttributesMapping: ra
	});
	return D ? P : null;
});
process.env.NODE_ENV !== "production" && (ga.displayName = "AccordionPanel");
// ../ui-foundation/src/lib/adopted/AccordionParts.ts
var _a = "gap-6 p-4 text-start text-sm font-medium", va = "pt-0 pb-4";
function ya({ className: e, ...t }) {
	return Zr(Hi, {
		"data-slot": "accordion",
		"data-pc-ui": "",
		...t,
		className: (t) => X("overflow-hidden rounded-[var(--pc-radius-2xl)] border border-[var(--pc-color-border)] flex w-full flex-col", typeof e == "function" ? e(t) : e)
	});
}
function ba({ className: e, ...t }) {
	return Zr(ia, {
		"data-slot": "accordion-item",
		"data-pc-ui": "",
		...t,
		className: (t) => X("bg-[var(--pc-color-accordion-item-background,var(--pc-color-panel-background,transparent))] data-open:bg-[var(--pc-color-accordion-item-background,var(--pc-color-panel-background,color-mix(in_srgb,var(--pc-resolved-theme-muted-background)_50%,transparent)))] not-last:border-b border-[var(--pc-color-panel-border,var(--pc-color-border))]", typeof e == "function" ? e(t) : e)
	});
}
function xa({ className: e, ...t }) {
	return Zr(aa, {
		"data-pc-ui": "",
		...t,
		className: (t) => X("flex", typeof e == "function" ? e(t) : e)
	});
}
function Sa({ className: e, children: t, showChevron: n = !0, ...r }) {
	let i = {
		"data-slot": "accordion-trigger",
		"data-pc-ui": ""
	}, a = {
		"aria-hidden": !0,
		"data-slot": "accordion-trigger-icon",
		"data-pc-ui": ""
	};
	return Zr(oa, {
		...i,
		...r,
		className: (t) => X("**:data-[slot=accordion-trigger-icon]:text-[var(--pc-color-foreground-muted)] hover:underline **:data-[slot=accordion-trigger-icon]:ms-auto **:data-[slot=accordion-trigger-icon]:size-4 group/accordion-trigger relative flex flex-1 items-start justify-between border border-transparent transition-colors duration-[var(--pc-motion-duration-control,100ms)] motion-reduce:transition-none outline-none aria-disabled:pointer-events-none aria-disabled:opacity-50", _a, typeof e == "function" ? e(t) : e),
		children: Zr(qr, null, t, n && Zr(En, {
			strokeWidth: 1.5,
			...a,
			className: "pointer-events-none shrink-0 group-aria-expanded/accordion-trigger:hidden"
		}), n && Zr(ir, {
			strokeWidth: 1.5,
			...a,
			className: "pointer-events-none hidden shrink-0 group-aria-expanded/accordion-trigger:inline"
		}))
	});
}
function Ca({ className: e, ...t }) {
	return Zr(ga, {
		"data-slot": "accordion-content",
		"data-pc-ui": "",
		...t,
		className: (t) => X("px-4 text-sm overflow-hidden data-[starting-style]:h-0 data-[ending-style]:h-0 h-[var(--accordion-panel-height)] transition-[height] duration-[var(--pc-motion-duration-disclosure,160ms)] ease-[var(--pc-motion-ease-reveal)] motion-reduce:transition-none", typeof e == "function" ? e(t) : e)
	});
}
var wa = {
	Root: ya,
	Item: ba,
	Header: xa,
	Trigger: Sa,
	Panel: Ca
}, Ta = (e) => ({
	variant: e.variant ?? "neutral",
	appearance: e.appearance === "plain" ? "ghost" : e.appearance,
	chrome: e.appearance !== "plain",
	size: e.size ?? "md",
	alignment: e.alignment ?? "start",
	layout: e.layout ?? "row"
});
function Ea({ children: e, attributes: t, layout: n = "row", alignment: r = "start" }) {
	return /* @__PURE__ */ Q("ul", {
		"data-pc-ui": "",
		...t,
		"data-layout": n,
		className: Y("flex min-w-0 gap-x-6 gap-y-2 font-medium", n === "stack" ? "flex-col" : "flex-wrap", r === "centre" && "justify-center text-center", r === "end" && "justify-end text-end", r === "start" && "text-start"),
		children: e
	});
}
function Da({ children: e, className: t, ...n }) {
	return /* @__PURE__ */ Q(Ti, {
		render: /* @__PURE__ */ Q("li", {
			"data-pc-ui": "",
			...n
		}),
		className: X("m-0 w-auto max-w-full gap-0 break-words border-0 p-0 text-inherit font-medium leading-snug", t),
		children: e
	});
}
// ../ui-foundation/src/lib/ContentRow.tsx
function Oa({ leading: e, children: t, trailing: n, compact: r = !1, baseline: i = !1, wrapTrailing: a = !1 }) {
	let o = (e) => e != null && e !== !1;
	return /* @__PURE__ */ $(Ti, {
		"data-pc-summary-row-layout": !0,
		className: Y("flex-nowrap gap-y-0 border-0 p-0", i ? "items-baseline" : "items-center", r ? "gap-x-2" : "gap-x-3"),
		children: [
			o(e) && /* @__PURE__ */ Q(ki, { children: e }),
			/* @__PURE__ */ Q("div", {
				"data-pc-ui": "",
				className: "min-w-0 flex-1",
				children: t
			}),
			o(n) && /* @__PURE__ */ Q(Ni, {
				className: Y("shrink-0 text-end tabular-nums", a === !0 && "max-w-[45%] break-words", a === "narrow" && "max-w-[60%] break-words @sm:max-w-none"),
				children: n
			})
		]
	});
}
// ../ui-foundation/src/lib/SegmentedBadge.tsx
var ka = Qr(function({ className: e, ...t }, n) {
	return /* @__PURE__ */ Q("span", {
		...t,
		ref: n,
		"data-pc-ui": "",
		"data-slot": "segmented-badge-segment",
		className: X("relative inline-flex min-w-0 items-center gap-1 px-2 py-0.5 empty:hidden [overflow-wrap:anywhere] [&_svg]:pointer-events-none [&_svg]:shrink-0", e)
	});
});
function Aa({ segments: e, className: t, ...n }) {
	let r = Kr.toArray(e).filter((e) => e !== "");
	return r.length ? /* @__PURE__ */ Q(Si, {
		...n,
		"data-segmented-badge": "",
		className: X("h-auto min-h-5 max-w-full min-w-0 shrink gap-0 p-0 whitespace-normal", "[&>[data-slot=segmented-badge-segment]:not(:empty)~[data-slot=segmented-badge-segment]:not(:empty)]:before:absolute", "[&>[data-slot=segmented-badge-segment]:not(:empty)~[data-slot=segmented-badge-segment]:not(:empty)]:before:start-0", "[&>[data-slot=segmented-badge-segment]:not(:empty)~[data-slot=segmented-badge-segment]:not(:empty)]:before:top-1/2", "[&>[data-slot=segmented-badge-segment]:not(:empty)~[data-slot=segmented-badge-segment]:not(:empty)]:before:-translate-y-1/2", "[&>[data-slot=segmented-badge-segment]:not(:empty)~[data-slot=segmented-badge-segment]:not(:empty)]:before:h-3", "[&>[data-slot=segmented-badge-segment]:not(:empty)~[data-slot=segmented-badge-segment]:not(:empty)]:before:border-s", "[&>[data-slot=segmented-badge-segment]:not(:empty)~[data-slot=segmented-badge-segment]:not(:empty)]:before:border-[var(--pc-color-border)]", "[&>[data-slot=segmented-badge-segment]:not(:empty)~[data-slot=segmented-badge-segment]:not(:empty)]:before:content-[\"\"]", t),
		children: r.map((e, t) => $r(e) && e.type === ka ? e : /* @__PURE__ */ Q(ka, { children: e }, $r(e) ? e.key ?? t : t))
	}) : null;
}
// ../../node_modules/@base-ui/react/avatar/root/AvatarRootContext.mjs
var ja = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (ja.displayName = "AvatarRootContext");
function Ma() {
	let e = Z.useContext(ja);
	if (e === void 0) throw Error(process.env.NODE_ENV === "production" ? an(13) : "Base UI: AvatarRootContext is missing. Avatar parts must be placed within <Avatar.Root>.");
	return e;
}
// ../../node_modules/@base-ui/react/avatar/root/stateAttributesMapping.mjs
var Na = { imageLoadingStatus: () => null }, Pa = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { className: n, render: r, style: i, ...a } = e, [o, s] = Z.useState("idle"), c = { imageLoadingStatus: o }, l = Z.useMemo(() => ({
		imageLoadingStatus: o,
		setImageLoadingStatus: s
	}), [o, s]), u = At("span", e, {
		state: c,
		ref: t,
		props: a,
		stateAttributesMapping: Na
	});
	return /*#__PURE__*/ Q(ja.Provider, {
		value: l,
		children: u
	});
});
process.env.NODE_ENV !== "production" && (Pa.displayName = "AvatarRoot");
// ../../node_modules/@base-ui/react/avatar/image/useImageLoadingStatus.mjs
function Fa(e, { referrerPolicy: t, crossOrigin: n, sizes: r, srcSet: i }, a) {
	let o = Z.useState("idle"), s = o[1];
	return it(() => {
		if (!a) return _t;
		if (!e && !i) return s("error"), _t;
		let o = !0, c = new window.Image(), l = (e) => () => {
			o && s(e);
		};
		return s("loading"), c.onload = l("loaded"), c.onerror = l("error"), t && (c.referrerPolicy = t), c.crossOrigin = n ?? null, r && (c.sizes = r), i && (c.srcset = i), e && (c.src = e), c.complete && s(c.naturalWidth > 0 ? "loaded" : "error"), () => {
			o = !1;
		};
	}, [
		a,
		e,
		i,
		r,
		n,
		t,
		s
	]), o;
}
// ../../node_modules/@base-ui/react/avatar/image/AvatarImage.mjs
var Ia = {
	...Na,
	...un
}, La = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { className: n, render: r, onLoadingStatusChange: i, keepMounted: a = !1, style: o, sizes: s, srcSet: c, src: l, ...u } = e, { setImageLoadingStatus: d } = Ma(), [f, p] = Fa(l, e, !a), m = f === "loaded", { mounted: h, transitionStatus: g, setMounted: _ } = tr(m), v = Z.useRef(null), y = Z.useRef(!0);
	it(() => {
		if (!a) return;
		let e = y.current;
		y.current = !1;
		let t = v.current;
		if (!t) return;
		if (!t.complete) {
			p("loading");
			return;
		}
		let n = t.naturalWidth > 0 ? "loaded" : "error";
		p(n), n === "loaded" && e && _(!0);
	}, [
		a,
		l,
		c,
		s,
		u.crossOrigin,
		u.referrerPolicy,
		r,
		p,
		_
	]);
	let b = a ? {
		"data-loading": f === "loading" ? "" : void 0,
		"data-error": f === "error" ? "" : void 0,
		"aria-hidden": f !== "loaded" || void 0,
		onLoad() {
			p("loaded");
		},
		onError() {
			p("error");
		}
	} : void 0, x = nt((e) => {
		i?.(e), d(e);
	});
	it(() => {
		f !== "idle" && x(f);
	}, [f, x]), it(() => () => d("idle"), [d]), _r({
		enabled: !m,
		open: m,
		ref: v,
		onComplete() {
			m || _(!1);
		}
	});
	let S = {
		imageLoadingStatus: f,
		transitionStatus: a && g === "ending" ? void 0 : g
	}, C = a || h, w = {};
	s !== void 0 && (w.sizes = s), c !== void 0 && (w.srcSet = c), l !== void 0 && (w.src = l);
	let T = At("img", e, {
		state: S,
		ref: [t, v],
		props: [
			b,
			u,
			w
		],
		stateAttributesMapping: Ia,
		enabled: C
	});
	return C ? T : null;
});
process.env.NODE_ENV !== "production" && (La.displayName = "AvatarImage");
// ../../node_modules/@base-ui/react/avatar/fallback/AvatarFallback.mjs
var Ra = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { className: n, render: r, delay: i = 0, style: a, ...o } = e, { imageLoadingStatus: s } = Ma(), [c, l] = Z.useState(i === 0), u = ln();
	return Z.useEffect(() => (i > 0 ? u.start(i, () => l(!0)) : l(!0), u.clear), [u, i]), At("span", e, {
		state: { imageLoadingStatus: s },
		ref: t,
		props: o,
		stateAttributesMapping: Na,
		enabled: s !== "loaded" && (i === 0 || c)
	});
});
process.env.NODE_ENV !== "production" && (Ra.displayName = "AvatarFallback"), Qr(function({ size: e = "default", shape: t = "circle", "data-slot": n = "avatar", ...r }, i) {
	return /* @__PURE__ */ Q(Pa, {
		...r,
		ref: i,
		"data-pc-ui": "",
		"data-slot": n,
		className: Y("relative inline-flex shrink-0 select-none overflow-hidden align-middle", t === "circle" ? "rounded-full" : "rounded-[var(--pc-radius-md)]", e === "compact" && "size-6 text-xs", e === "large" && "size-12 text-lg", e === "default" && "size-8 text-sm")
	});
}), Qr(function(e, t) {
	return /* @__PURE__ */ Q(La, {
		...e,
		ref: t,
		"data-pc-ui": "",
		"data-slot": "avatar-image",
		className: "aspect-square size-full object-cover"
	});
}), Qr(function(e, t) {
	return /* @__PURE__ */ Q(Ra, {
		...e,
		ref: t,
		"data-pc-ui": "",
		"data-slot": "avatar-fallback",
		className: "flex size-full items-center justify-center rounded-[inherit] [background:color-mix(in_srgb,var(--pc-resolved-theme-surface)_96%,var(--pc-resolved-theme-foreground))] font-medium text-[var(--pc-resolved-theme-foreground)]"
	});
});
// ../../node_modules/@base-ui/react/direction-provider/DirectionProvider.mjs
var za = function(e) {
	let { direction: t = "ltr" } = e, n = Z.useMemo(() => ({ direction: t }), [t]);
	return /*#__PURE__*/ Q(nn.Provider, {
		value: n,
		children: e.children
	});
};
process.env.NODE_ENV !== "production" && (za.displayName = "DirectionProvider");
// ../ui-foundation/src/lib/card-layout.tsx
var Ba = "[background:var(--pc-color-card,var(--pc-color-muted,var(--pc-color-workspace-panel-background,var(--pc-resolved-theme-muted-background,var(--pc-resolved-theme-surface)))))] [--pc-resolved-autofill-backing:var(--pc-color-card,var(--pc-color-muted,var(--pc-color-workspace-panel-background,var(--pc-resolved-theme-muted-background,var(--pc-resolved-theme-surface)))))]", Va = {
	neutral: "[background:var(--pc-color-card,var(--pc-color-muted,var(--pc-color-workspace-panel-background,var(--pc-resolved-theme-muted-background,var(--pc-resolved-theme-supporting-background)))))] [--pc-resolved-autofill-backing:var(--pc-color-card,var(--pc-color-muted,var(--pc-color-workspace-panel-background,var(--pc-resolved-theme-muted-background,var(--pc-resolved-theme-supporting-background)))))]",
	neutralDarker: "[background:var(--pc-color-card,var(--pc-color-depth-2))] [--pc-resolved-autofill-backing:var(--pc-color-card,var(--pc-color-depth-2))]",
	neutralDarkest: "[background:var(--pc-color-card,var(--pc-color-depth-3))] [--pc-resolved-autofill-backing:var(--pc-color-card,var(--pc-color-depth-3))]",
	surface: "[background:var(--pc-color-card,var(--pc-resolved-theme-surface))] [--pc-resolved-autofill-backing:var(--pc-color-card,var(--pc-resolved-theme-surface))]",
	secondary: "[background:var(--pc-color-card,var(--pc-color-secondary,var(--pc-resolved-theme-secondary-background,var(--pc-resolved-theme-supporting-background))))] [--pc-resolved-autofill-backing:var(--pc-color-card,var(--pc-color-secondary,var(--pc-resolved-theme-secondary-background,var(--pc-resolved-theme-supporting-background))))]",
	primary: "[background:var(--pc-color-card,var(--pc-color-primary,var(--pc-resolved-theme-action-background)))] [--pc-resolved-autofill-backing:var(--pc-color-card,var(--pc-color-primary,var(--pc-resolved-theme-action-background)))]",
	secondaryInverted: "[background:var(--pc-color-card,var(--pc-resolved-theme-action-background))] [--pc-resolved-autofill-backing:var(--pc-color-card,var(--pc-resolved-theme-action-background))]",
	secondaryPrimary: "[background:var(--pc-color-card,var(--pc-resolved-theme-action-background))] [--pc-resolved-autofill-backing:var(--pc-color-card,var(--pc-resolved-theme-action-background))]"
}, Ha = {
	neutral: "text-[var(--pc-color-card-foreground,var(--pc-resolved-theme-foreground))]",
	neutralDarker: "text-[var(--pc-color-card-foreground,var(--pc-resolved-theme-foreground))]",
	neutralDarkest: "text-[var(--pc-color-card-foreground,var(--pc-resolved-theme-foreground))]",
	surface: "text-[var(--pc-color-card-foreground,var(--pc-resolved-theme-foreground))]",
	secondary: "text-[var(--pc-color-card-foreground,var(--pc-color-secondary-foreground,var(--pc-resolved-theme-secondary-foreground,var(--pc-resolved-theme-supporting-foreground))))]",
	primary: "text-[var(--pc-color-card-foreground,var(--pc-color-primary-foreground,var(--pc-resolved-theme-action-foreground)))]",
	secondaryInverted: "text-[var(--pc-color-card-foreground,var(--pc-color-foreground-inverted))]",
	secondaryPrimary: "text-[var(--pc-color-card-foreground,var(--pc-color-brand))]"
}, Ua = {
	solid: Y("outline outline-1 outline-[color:var(--pc-color-card-border,transparent)]", "shadow-[var(--pc-shadow-card,none)]"),
	ghost: "bg-transparent",
	outline: Y("border border-[var(--pc-color-card-border,var(--pc-resolved-context-surface-border,var(--pc-color-border)))]", "[background:var(--pc-color-card,var(--pc-color-outline-surface,transparent))] [--pc-resolved-autofill-backing:var(--pc-color-card,var(--pc-color-outline-surface,transparent))]"),
	muted: "[background:var(--pc-color-card-background-muted,var(--pc-color-muted,var(--pc-resolved-theme-muted-background,var(--pc-color-surface-weakest))))] [--pc-resolved-autofill-backing:var(--pc-color-card-background-muted,var(--pc-color-muted,var(--pc-resolved-theme-muted-background,var(--pc-color-surface-weakest))))]"
}, Wa = {
	flush: "p-0",
	compact: "p-[var(--pc-space-card-padding,var(--pc-resolved-space-inset,0.75rem))]",
	default: "p-[var(--pc-space-card-padding,var(--pc-resolved-space-inset-spacious,1rem))]",
	md: "p-[var(--pc-space-card-padding,var(--pc-resolved-space-inset-spacious,1rem))]",
	lg: "p-[var(--pc-space-card-padding,var(--pc-resolved-space-inset-spacious,1rem))]"
}, Ga = Y("focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--pc-color-card-focus-ring,var(--pc-resolved-theme-foreground))]", "forced-colors:focus-visible:outline-solid forced-colors:focus-visible:outline-2 forced-colors:focus-visible:outline-offset-2 forced-colors:focus-visible:outline-[CanvasText]", "hover:[background:var(--pc-color-card-background-hover,var(--pc-color-depth-4))]", "hover:[--pc-resolved-autofill-backing:var(--pc-color-card-background-hover,var(--pc-color-depth-4))]", "group-hover:[background:var(--pc-color-card-background-hover,var(--pc-color-depth-4))]", "group-hover:[--pc-resolved-autofill-backing:var(--pc-color-card-background-hover,var(--pc-color-depth-4))]", "group-focus-visible:[background:var(--pc-color-card-background-hover,var(--pc-color-depth-4))]", "group-focus-visible:[--pc-resolved-autofill-backing:var(--pc-color-card-background-hover,var(--pc-color-depth-4))]", "cursor-pointer"), Ka = Qr(function({ children: e, variant: t, size: n = "default", appearance: r = "solid", interactive: i = !1, href: a, as: o = "div", target: s, rel: c, ariaLabel: l, ariaDescribedBy: u, ariaLabelledBy: d, overflow: f, layout: p = "slots", className: m, ...h }, g) {
	let _ = p === "slots", v = f ?? (_ || n === "flush" ? "hidden" : void 0), y = X("rounded-[var(--pc-radius-card,var(--pc-radius-3xl))]", "font-[family-name:var(--pc-font-card-family,inherit)] text-[length:var(--pc-font-card-size,0.875rem)] leading-[var(--pc-font-card-line-height,1.25rem)] tracking-[var(--pc-font-card-letter-spacing,normal)] font-[number:var(--pc-font-card-weight,400)]", kr("card"), _ ? [
		"pc-card group/card flex min-w-0 flex-col gap-(--pc-resolved-card-content-gap) py-(--pc-resolved-card-spacing)",
		"[--pc-resolved-card-spacing:var(--pc-space-card-padding,var(--pc-resolved-space-inset-spacious,1rem))] data-[size=sm]:[--pc-resolved-card-spacing:var(--pc-space-card-padding,var(--pc-resolved-space-inset,0.75rem))]",
		"[--pc-resolved-card-content-gap:var(--pc-space-card-padding,var(--pc-resolved-space-stack-gap-spacious,1.25rem))] data-[size=sm]:[--pc-resolved-card-content-gap:var(--pc-space-card-padding,var(--pc-resolved-space-stack-gap,0.75rem))]"
	] : Y("block transition-colors duration-[var(--pc-motion-duration-control,100ms)] focus-visible:transition-none ease-[var(--pc-motion-ease-reveal)] motion-reduce:transition-none", Wa[n === "sm" ? "compact" : n]), Ha[t ?? "surface"], r === "solid" && (t ? Va[t] : Ba), Ua[r], v === "hidden" && "overflow-hidden", v === "visible" && "overflow-visible", (i || !!a) && Ga, m), b = {
		"data-pc-ui": "",
		..._ && {
			"data-slot": "card",
			"data-size": n
		},
		"data-pc-appearance": _ ? void 0 : r,
		"aria-label": l,
		"aria-describedby": u,
		"aria-labelledby": d,
		className: y,
		...h
	};
	return a ? /* @__PURE__ */ Q("a", {
		"data-pc-ui": "",
		...b,
		href: a,
		target: s,
		rel: c,
		children: e
	}) : /* @__PURE__ */ Q(o, {
		...b,
		ref: g,
		children: e
	});
});
function qa({ className: e, ...t }) {
	return /* @__PURE__ */ Q("div", {
		"data-pc-ui": "",
		"data-slot": "card-header",
		className: X("group/card-header @container/card-header grid auto-rows-min items-start gap-[var(--pc-resolved-space-stack-gap-compact,0.5rem)] rounded-t-[var(--pc-radius-card)] px-(--pc-resolved-card-spacing) [.border-b]:pb-(--pc-resolved-card-spacing) has-data-[slot=card-action]:grid-cols-[1fr_auto] has-data-[slot=card-description]:grid-rows-[auto_auto]", e),
		...t
	});
}
function Ja({ as: e = "h2", className: t, children: n, ...r }) {
	return /* @__PURE__ */ Q(e, {
		"data-slot": "card-title",
		"data-pc-heading": "section",
		className: X("min-w-0 [overflow-wrap:anywhere]", t),
		...r,
		children: n
	});
}
function Ya({ className: e, ...t }) {
	return /* @__PURE__ */ Q("p", {
		"data-pc-ui": "",
		"data-slot": "card-description",
		"data-pc-heading": "description",
		className: e,
		...t
	});
}
function Xa({ className: e, ...t }) {
	return /* @__PURE__ */ Q("div", {
		"data-pc-ui": "",
		"data-slot": "card-action",
		className: X("col-start-2 row-span-2 row-start-1 self-start justify-self-end", e),
		...t
	});
}
function Za({ className: e, ...t }) {
	return /* @__PURE__ */ Q("div", {
		"data-pc-ui": "",
		"data-slot": "card-content",
		className: X("min-w-0 px-(--pc-resolved-card-spacing)", e),
		...t
	});
}
function Qa({ className: e, ...t }) {
	return /* @__PURE__ */ Q("div", {
		"data-pc-ui": "",
		"data-slot": "card-footer",
		className: X("flex items-center rounded-b-[var(--pc-radius-card)] px-(--pc-resolved-card-spacing) [.border-t]:pt-(--pc-resolved-card-spacing)", e),
		...t
	});
}
// ../ui-foundation/src/lib/Card.tsx
function $a({ variant: e = "neutral", ...t }) {
	return /* @__PURE__ */ Q(Ka, {
		...t,
		variant: e,
		layout: "surface"
	});
}
// ../ui-foundation/src/lib/Panel.tsx
var eo = {
	xl: {
		gapDefaultClassName: "[--pc-internal-panel-gap-default:var(--pc-resolved-space-stack-gap-spacious,1.25rem)]",
		paddingDefaultClassName: "[--pc-internal-panel-padding-default:var(--pc-resolved-space-inset-spacious,1rem)]",
		compactPaddingDefaultClassName: "[--pc-internal-panel-padding-default:var(--pc-resolved-space-inset,0.75rem)]",
		extraInsetClassName: "[--pc-panel-extra-inset:var(--pc-space-panel-padding,var(--pc-resolved-space-inset-spacious,1rem))]",
		roundingClassName: "rounded-[var(--pc-radius-panel,var(--pc-radius-3xl))]",
		fontClassName: "text-[length:var(--pc-font-panel-size,1rem)]"
	},
	lg: {
		gapDefaultClassName: "[--pc-internal-panel-gap-default:var(--pc-resolved-space-stack-gap-spacious,1.25rem)]",
		paddingDefaultClassName: "[--pc-internal-panel-padding-default:var(--pc-resolved-space-inset-spacious,1rem)]",
		compactPaddingDefaultClassName: "[--pc-internal-panel-padding-default:var(--pc-resolved-space-inset,0.75rem)]",
		extraInsetClassName: "[--pc-panel-extra-inset:var(--pc-space-panel-padding,var(--pc-resolved-space-inset-spacious,1rem))]",
		roundingClassName: "rounded-[var(--pc-radius-panel,var(--pc-radius-3xl))]",
		fontClassName: "text-[length:var(--pc-font-panel-size,0.875rem)]"
	},
	md: {
		gapDefaultClassName: "[--pc-internal-panel-gap-default:var(--pc-resolved-space-stack-gap-spacious,1.25rem)]",
		paddingDefaultClassName: "[--pc-internal-panel-padding-default:var(--pc-resolved-space-inset-spacious,1rem)]",
		compactPaddingDefaultClassName: "[--pc-internal-panel-padding-default:var(--pc-resolved-space-inset,0.75rem)]",
		extraInsetClassName: "[--pc-panel-extra-inset:var(--pc-space-panel-padding,var(--pc-resolved-space-inset-spacious,1rem))]",
		roundingClassName: "rounded-[var(--pc-radius-panel,var(--pc-radius-3xl))]",
		fontClassName: "text-[length:var(--pc-font-panel-size,0.875rem)]"
	},
	sm: {
		gapDefaultClassName: "[--pc-internal-panel-gap-default:var(--pc-resolved-space-stack-gap,0.75rem)]",
		paddingDefaultClassName: "[--pc-internal-panel-padding-default:var(--pc-resolved-space-inset-spacious,1rem)]",
		compactPaddingDefaultClassName: "[--pc-internal-panel-padding-default:var(--pc-resolved-space-inset,0.75rem)]",
		extraInsetClassName: "[--pc-panel-extra-inset:var(--pc-space-panel-padding,var(--pc-resolved-space-inset-spacious,1rem))]",
		roundingClassName: "rounded-[var(--pc-radius-panel,var(--pc-radius-3xl))]",
		fontClassName: "text-[length:var(--pc-font-panel-size,0.875rem)]"
	},
	xs: {
		gapDefaultClassName: "[--pc-internal-panel-gap-default:var(--pc-resolved-space-stack-gap-compact,0.5rem)]",
		paddingDefaultClassName: "[--pc-internal-panel-padding-default:var(--pc-resolved-space-inset,0.75rem)]",
		compactPaddingDefaultClassName: "[--pc-internal-panel-padding-default:var(--pc-resolved-space-inset-compact,0.5rem)]",
		extraInsetClassName: "[--pc-panel-extra-inset:var(--pc-space-panel-padding,var(--pc-resolved-space-inset,0.75rem))]",
		roundingClassName: "rounded-[var(--pc-radius-panel,var(--pc-radius-3xl))]",
		fontClassName: "text-[length:var(--pc-font-panel-size,0.75rem)]"
	}
}, to = (e) => eo[e].fontClassName, no = {
	solid: Y("border border-[var(--pc-color-panel-border,var(--pc-resolved-context-surface-border,var(--pc-color-border)))]", "[--pc-resolved-panel-surface:initial] data-[theme=neutral]:[--pc-resolved-panel-surface:var(--pc-color-card,var(--pc-color-muted,var(--pc-resolved-theme-muted-background,var(--pc-resolved-theme-surface))))] [background:var(--pc-color-panel-background,var(--pc-resolved-panel-surface,var(--pc-resolved-theme-surface)))] [--pc-resolved-autofill-backing:var(--pc-color-panel-background,var(--pc-resolved-panel-surface,var(--pc-resolved-theme-surface)))]", "text-[var(--pc-color-panel-foreground,var(--pc-resolved-theme-foreground))] data-[theme=neutral]:text-[var(--pc-color-panel-foreground,var(--pc-color-card-foreground,var(--pc-resolved-theme-foreground)))]"),
	ghost: Y("border border-[var(--pc-color-panel-border,var(--pc-color-transparent,var(--pc-internal-cashier-transparent-fallback)))]", "bg-transparent", "text-[var(--pc-color-panel-foreground,var(--pc-resolved-theme-foreground))]"),
	outline: Y("border border-[var(--pc-color-panel-border,var(--pc-resolved-context-surface-border,var(--pc-color-border)))]", "[background:var(--pc-color-panel-background,var(--pc-color-outline-surface,transparent))] [--pc-resolved-autofill-backing:var(--pc-color-panel-background,var(--pc-color-outline-surface,transparent))]", "text-[var(--pc-color-panel-foreground,var(--pc-resolved-theme-foreground))]"),
	muted: Y("border border-[var(--pc-color-panel-border,var(--pc-color-transparent,var(--pc-internal-cashier-transparent-fallback)))]", "[background:var(--pc-color-panel-background-muted,var(--pc-internal-panel-muted-fill,var(--pc-resolved-context-muted-surface,var(--pc-color-muted,var(--pc-resolved-theme-muted-background,var(--pc-color-surface-weakest))))))]", "[--pc-resolved-autofill-backing:var(--pc-color-panel-background-muted,var(--pc-internal-panel-muted-fill,var(--pc-resolved-context-muted-surface,var(--pc-color-muted,var(--pc-resolved-theme-muted-background,var(--pc-color-surface-weakest))))))]", "text-[var(--pc-color-panel-foreground,var(--pc-resolved-theme-foreground))]")
}, ro = "calc(var(--pc-panel-edge-inset, 0px) + var(--pc-panel-extra-inset, 0px))", io = (e) => {
	if (!e) return null;
	let t = {
		blockStart: !1,
		blockEnd: !1,
		inlineStart: !1,
		inlineEnd: !1
	};
	return (Array.isArray(e) ? e : [e]).forEach((e) => {
		(e === "all" || e === "block" || e === "block-start") && (t.blockStart = !0), (e === "all" || e === "block" || e === "block-end") && (t.blockEnd = !0), (e === "all" || e === "inline" || e === "inline-start") && (t.inlineStart = !0), (e === "all" || e === "inline" || e === "inline-end") && (t.inlineEnd = !0);
	}), {
		...t.blockStart ? { paddingBlockStart: ro } : {},
		...t.blockEnd ? { paddingBlockEnd: ro } : {},
		...t.inlineStart ? { paddingInlineStart: ro } : {},
		...t.inlineEnd ? { paddingInlineEnd: ro } : {}
	};
};
function ao({ children: e, size: t = "md", spacing: n = "default", inset: r, insetSize: i, fill: a = !1, fillMode: o = "full", grow: s = !1, scroll: c = !1, rounded: l = !1, variant: u, appearance: d = "solid", chrome: f = !0, dataTheme: p, inheritTheme: m = !1, as: h = "section", id: g, role: _, ariaLabel: v, ariaDescribedBy: y, ariaLabelledBy: b, className: x, style: S, ...C }) {
	let w;
	w = m ? void 0 : p === void 0 ? Yt(u) ?? "neutral" : p ?? void 0;
	let T = eo[t], E = io(r), D = E ? {
		...E,
		...S
	} : S, O = n === "flush" ? Y("gap-0 p-0", "[--pc-panel-edge-inset:0px]", "[--pc-panel-edge-offset:0px]") : Y(T.gapDefaultClassName, n === "compact" ? T.compactPaddingDefaultClassName : T.paddingDefaultClassName, "gap-[var(--pc-space-panel-gap,var(--pc-internal-panel-gap-default))]", "[--pc-resolved-panel-padding:var(--pc-space-panel-padding,var(--pc-internal-panel-padding-default))]", "p-(--pc-resolved-panel-padding)", "[--pc-panel-edge-inset:var(--pc-resolved-panel-padding)]", "[--pc-panel-edge-offset:calc(-1*var(--pc-resolved-panel-padding))]"), k = (() => {
		if (a) return o === "max" ? Y("max-h-full w-full min-h-0 min-w-0", s && "flex-1", !c && "overflow-hidden") : Y("h-full w-full min-h-0 min-w-0", s && "flex-1");
	})(), A = c ? "overflow-y-auto scroll-fade-y [scrollbar-gutter:stable]" : void 0, j = l ? "rounded-[var(--pc-radius-workspace-main,var(--pc-radius-3xl))]" : T.roundingClassName, M = X("flex flex-col", kr("panel"), O, r && eo[i ?? t].extraInsetClassName, k, A, f ? j : "rounded-none", T.fontClassName, "font-[family-name:var(--pc-font-panel-family,inherit)] leading-[var(--pc-font-panel-line-height,1.25rem)] tracking-[var(--pc-font-panel-letter-spacing,normal)] font-[number:var(--pc-font-panel-weight,400)]", f && no[d], x);
	return Q(h === "article" ? "article" : h === "div" ? "div" : "section", {
		"data-pc-ui": "",
		"data-theme": w,
		"data-pc-appearance": d,
		className: M,
		id: g,
		role: _,
		style: D,
		"aria-label": v,
		"aria-describedby": y,
		"aria-labelledby": b,
		...C,
		children: e
	});
}
function oo({ children: e, fill: t = !1, className: n, dataPcPart: r, ...i }) {
	let a = i["data-pc-part"];
	return /* @__PURE__ */ Q("div", {
		"data-pc-ui": "",
		...i,
		"data-pc-part": r ?? a,
		className: Y("w-full min-w-0", t && "flex flex-1 min-h-0 flex-col", n),
		children: e
	});
}
// ../ui-foundation/src/lib/useLogoTone.ts
var so = /* @__PURE__ */ new WeakMap(), co = (e, t, n) => {
	let r = so.get(e);
	if (!r) {
		let n = /* @__PURE__ */ new Set(), i = (e) => e instanceof t.Element && e.matches("style,link[rel=\"stylesheet\"]"), a = (e) => i(e) || e instanceof t.Element && !!e.querySelector("style,link[rel=\"stylesheet\"]"), o = new t.MutationObserver((e) => {
			if (e.some((e) => i(e.target) || e.target.parentElement?.matches("style") || Array.from(e.addedNodes).some(a) || Array.from(e.removedNodes).some(a))) for (let e of n) e();
		});
		o.observe(e, {
			childList: !0,
			characterData: !0,
			subtree: !0,
			attributes: !0,
			attributeFilter: [
				"media",
				"href",
				"disabled"
			]
		}), r = {
			callbacks: n,
			observer: o
		}, so.set(e, r);
	}
	let { callbacks: i, observer: a } = r;
	return i.add(n), () => {
		i.delete(n), i.size > 0 || (a.disconnect(), so.delete(e));
	};
};
function lo(e, t, n, r, { preferRenderedSurface: i = !1 } = {}) {
	let a = si(null), [o, s] = ci(null);
	return Er(() => {
		let r = e?.ownerDocument.defaultView;
		if (!e || !r || t) return;
		let o = e.ownerDocument, c = null, l = !1, u = () => {
			if (l) return;
			let t = kt(e, {
				tokenName: n,
				preferRenderedSurface: i
			});
			a.current = e, s((n) => n?.host === e && n.tone === t ? n : {
				host: e,
				tone: t
			});
		}, d = () => {
			l || c !== null || (c = r.requestAnimationFrame(() => {
				c = null, u();
			}));
		}, f = () => {
			let t = new r.MutationObserver(d), n = [];
			for (let r = e; r; r = r.parentElement) n.push(r), t.observe(r, { attributes: !0 }), r.addEventListener("pc-cashier-theme-refresh", d);
			let i = co(o.head, r, d), a = e.closest("[data-pc-colour-mode],.pc-cashier__root") ?? n.filter((e) => e.hasAttribute("data-pc-ui")).pop(), s = a && co(a, r, d), c = (e) => {
				e.target instanceof r.HTMLLinkElement && e.target.rel === "stylesheet" && d();
			}, l = typeof r.ResizeObserver == "function" ? new r.ResizeObserver(d) : null;
			for (let e of n) l?.observe(e);
			let f = typeof r.matchMedia == "function" ? r.matchMedia("(prefers-color-scheme: dark)") : null;
			return f?.addEventListener("change", d), r.addEventListener("resize", d), o.addEventListener("load", c, !0), u(), () => {
				t.disconnect(), i(), s?.(), l?.disconnect(), f?.removeEventListener("change", d), r.removeEventListener("resize", d), o.removeEventListener("load", c, !0);
				for (let e of n) e.removeEventListener("pc-cashier-theme-refresh", d);
			};
		}, p;
		return i && a.current !== e && e.closest(".pc-ui__drawer") ? c = r.requestAnimationFrame(() => {
			c = r.requestAnimationFrame(() => {
				c = null, l || (p = f());
			});
		}) : p = f(), () => {
			l = !0, c !== null && r.cancelAnimationFrame(c), p?.();
		};
	}, [
		e,
		t,
		i,
		r,
		n
	]), t || (o && o.host === e ? o.tone : null);
}
// ../ui-foundation/src/lib/CreditCardLayout.tsx
var uo = "brandless-card", fo = (e) => {
	let t = (e) => Array.from({ length: e.length }, (t, n) => e.item(n)).some((e) => e === "--pc-color-panel-background" || e.startsWith("--pc-color-credit-card-panel-") && (e === "--pc-color-credit-card-panel-background" || e.endsWith("-foreground") || e.endsWith("-text") || e.includes("-input-"))), n = e;
	for (; n;) {
		if (t(n.style)) return !0;
		n = n.parentElement;
	}
	let r = (e) => "style" in e && t(e.style) ? !0 : "cssRules" in e && Array.from(e.cssRules).some(r);
	for (let t of Array.from(e.ownerDocument.styleSheets)) try {
		if (Array.from(t.cssRules).some(r)) return !0;
	} catch {
		return !0;
	}
	return !1;
}, po = { slots: "" }, mo = (e, t, n) => {
	if (!e || !n && !t && !fo(e)) return po;
	let r = e.ownerDocument.defaultView;
	if (!r) return po;
	let i = r.getComputedStyle(e), a = (e) => !!i.getPropertyValue(`--pc-color-credit-card-panel-${e}`).trim(), o = a("background") || !!i.getPropertyValue("--pc-color-panel-background").trim(), s = n || o, c = e.parentElement, l = c ? r.getComputedStyle(c).colorScheme : "", u = s || t && l !== "dark", d = t ? "dark" : "light", f = a("input-foreground") || !!i.getPropertyValue("--_pc-explicit-input-foreground").trim(), p = a("input-background") ? "--pc-color-credit-card-panel-input-background" : "--_pc-explicit-input-background", m = u && !f && i.getPropertyValue(p).trim() ? In(e, p, d) : void 0, h = i.getPropertyValue("--_pc-explicit-input-error-foreground").trim() || i.getPropertyValue("--pc-color-input-danger-error-foreground").trim(), g = e.querySelector("[data-slot=\"hosted-fields-target\"]") ?? e.querySelector("[data-slot=\"credit-card-layout-card-fields-content\"]"), _ = n ? Ke(e, g, d) : void 0, v = u && !h ? zn(e, d, g, {
		branded: n,
		useDefaultHighlight: n && !i.getPropertyValue("--pc-background-credit-card-panel-highlight").trim() && !i.getPropertyValue("--pc-opacity-credit-card-panel-highlight").trim()
	}) : void 0;
	return {
		slots: [
			o && "local-surface",
			v && "error-contrast",
			u && h && "error-override",
			(u || a("input-background")) && "background",
			(u || a("input-foreground")) && "text",
			(u || a("input-placeholder") || a("input-foreground")) && "placeholder",
			(u || a("input-label-foreground") || a("foreground")) && "label-text"
		].filter(Boolean).join(" "),
		inputInk: m,
		..._,
		errorText: v?.text ?? (h || void 0),
		errorBorder: v?.border
	};
}, ho = (e, t, n) => {
	let r = po;
	return {
		getSnapshot: () => r,
		subscribe: (i) => {
			let a = () => {
				let a = mo(e, t, n);
				(a.slots !== r.slots || a.inputInk !== r.inputInk || a.border !== r.border || a.borderHover !== r.borderHover || a.errorText !== r.errorText || a.errorBorder !== r.errorBorder) && (r = a, i());
			}, o = Mr([e], a);
			return a(), o;
		}
	};
};
function go({ presentation: e = "card", securityCodeOnly: t = !1, cardFields: n, details: r, footer: i, reserveFooterSpace: a = !1, hasReservedTrailingMessageSpace: o = !1, dataTheme: s = uo, brandMotionKey: c, insetSize: l, className: u, cardFieldsClassName: d, detailsClassName: f, footerClassName: p, rootAttributes: m }) {
	let { className: h, ...g } = m ?? {}, _ = e === "card", v = Object.fromEntries(Object.entries(g.style ?? {}).filter(([e]) => e.startsWith("--pc-color-input-")).map(([e, t]) => [`--_pc-explicit-input-${e.slice(17)}`, t])), y = a || i != null, b = _ && s !== "neutral" && s !== uo, x = _ && t && (b || a), S = x && y, [C, w] = ci(null), T = si(null);
	Er(() => {
		let e = T.current, t = C?.ownerDocument.defaultView;
		if (!_ || !C || !t || !e?.animate) return;
		let n = () => {
			let { backgroundColor: e, backgroundImage: n } = t.getComputedStyle(C);
			return {
				theme: C.getAttribute("data-theme"),
				colour: e,
				tone: n === "none" ? Mt(e) : null
			};
		}, r = t.matchMedia("(prefers-reduced-motion: reduce)"), i = n(), a, o = Mr([C], () => {
			let o = n(), { theme: s, colour: c, tone: l } = i;
			if (i = o, s === o.theme && c === o.colour && l === o.tone) return;
			let u = a && (a.playState === "running" || a.playState === "paused") ? t.getComputedStyle(e).backgroundColor : c;
			if (a?.cancel(), a = void 0, r.matches || s === o.theme || !l || !o.tone || u === o.colour) return;
			let d = Mt(u) === o.tone ? u : `color-mix(in oklab, ${o.colour} 88%, ${u})`;
			a = e.animate([{ backgroundColor: d }, { backgroundColor: o.colour }], {
				duration: 220,
				easing: "ease-in-out"
			});
		}), s = () => {
			r.matches && a?.cancel();
		};
		return r.addEventListener("change", s), () => {
			o(), r.removeEventListener("change", s), a?.cancel();
		};
	}, [_, C]);
	let E = _ ? C : null, D = lo(C, void 0, void 0, s, { preferRenderedSurface: !0 }), O = D === "dark" ? "dark" : "light", k = _ && O === "dark", A = oi(() => ho(E, k, b), [
		E,
		k,
		b
	]), j = li(A.subscribe, A.getSnapshot, () => po), M = ti((e) => {
		w(e?.parentElement ?? null);
	}, []), N = { colorScheme: _ ? O : void 0 }, P = o ? ["block-start", "inline"] : "all", F = {
		"--pc-resolved-credit-card-text": D === "dark" ? "#ffffff" : "#000000",
		"--pc-internal-card-input-ink": j.inputInk,
		"--pc-resolved-card-input-border": j.border,
		"--pc-resolved-card-input-border-hover": j.borderHover,
		"--pc-resolved-card-error-text": j.errorText,
		"--pc-resolved-card-error-border": j.errorBorder,
		...g.style,
		...v
	};
	return /* @__PURE__ */ $(ao, {
		as: "div",
		...g,
		"data-pc-ui": "",
		style: F,
		size: "xl",
		"data-slot": g["data-slot"] ?? (_ ? "credit-card-layout" : void 0),
		"data-pc-card-control-tone": _ ? O : void 0,
		"data-pc-input-context": j.slots || void 0,
		dataTheme: _ ? s : "neutral",
		chrome: !1,
		spacing: "flush",
		inset: _ ? P : void 0,
		insetSize: _ ? l : void 0,
		className: X(_ ? [
			"relative isolate flex w-full min-w-0 flex-col overflow-hidden rounded-[var(--pc-radius-credit-card-panel,var(--pc-radius-panel,var(--pc-radius-3xl)))] border border-[var(--pc-color-credit-card-panel-border,var(--pc-color-panel-border,var(--pc-card-border-default,var(--pc-resolved-context-surface-border,var(--pc-color-border)))))] bg-[var(--pc-resolved-credit-card-background)] text-[var(--pc-resolved-card-input-text)]",
			t ? "min-h-[var(--pc-internal-saved-card-min-height,0px)]" : "min-h-44 md:min-h-48",
			x && "[--pc-internal-saved-card-min-height:12.5rem] @min-[32rem]:[--pc-internal-saved-card-min-height:14rem]",
			kr("creditCardPanel"),
			"shadow-none",
			"[--pc-resolved-credit-card-background:var(--pc-color-credit-card-panel-background,var(--pc-color-panel-background,var(--pc-card-background-default,var(--pc-resolved-theme-surface))))]",
			b ? "[--pc-card-border-default:var(--pc-resolved-card-network-border,var(--pc-color-border-weakest))]" : "[--pc-card-background-default:var(--pc-color-card,var(--pc-color-muted,var(--pc-resolved-theme-muted-background,var(--pc-resolved-theme-surface))))]",
			"[--pc-resolved-autofill-backing:var(--pc-resolved-credit-card-background)]"
		].filter(Boolean).join(" ") : "relative w-full min-w-0", h, u),
		children: [
			_ && /* @__PURE__ */ Q("div", {
				"data-pc-ui": "",
				ref: T,
				"aria-hidden": "true",
				"data-slot": "credit-card-layout-brand-colour-transition",
				className: "pointer-events-none absolute inset-0 z-0"
			}),
			/* @__PURE__ */ Q("div", {
				"data-pc-ui": "",
				ref: M,
				"aria-hidden": "true",
				"data-slot": "credit-card-layout-ambient-glow",
				style: {
					backgroundImage: "var(--pc-background-credit-card-panel-highlight,radial-gradient(128% 102% at 12% 0%,rgb(255 255 255 / 4%),transparent 44%),linear-gradient(136deg,rgb(255 255 255 / 1%),transparent 48%))",
					opacity: b ? "var(--pc-opacity-credit-card-panel-highlight,0.8)" : 0
				},
				className: "pointer-events-none absolute inset-0 z-0 transition-opacity duration-[220ms] ease-in-out motion-reduce:transition-none"
			}),
			/* @__PURE__ */ Q("div", {
				"data-pc-ui": "",
				"aria-hidden": "true",
				"data-slot": "credit-card-layout-spotlight-inner",
				className: "pointer-events-none absolute inset-0 z-0 hidden"
			}),
			/* @__PURE__ */ Q("div", {
				"data-pc-ui": "",
				"aria-hidden": "true",
				"data-slot": "credit-card-layout-brand-sheen",
				className: X("pointer-events-none absolute -inset-x-1 inset-y-0 z-0 hidden", b && "pc-card-brand-sheen-enter")
			}, `sheen:${c ?? s}`),
			/* @__PURE__ */ Q("div", {
				"data-pc-ui": "",
				style: N,
				"data-slot": "credit-card-layout-card-fields",
				className: X(_ ? "relative z-10 w-full min-w-0" : "contents", S && r == null && "grow", d),
				children: /* @__PURE__ */ Q("div", {
					"data-pc-ui": "",
					"data-slot": "credit-card-layout-card-fields-content",
					className: _ ? "w-full min-w-0" : "contents",
					children: n
				})
			}),
			r != null && /* @__PURE__ */ Q("div", {
				"data-pc-ui": "",
				style: N,
				"data-slot": "credit-card-layout-details",
				className: X(_ ? "relative z-10 mt-3 w-full min-w-0" : "contents", S && "grow", f),
				children: /* @__PURE__ */ Q("div", {
					"data-pc-ui": "",
					"data-slot": "credit-card-layout-details-content",
					className: _ ? "w-full min-w-0" : "contents",
					children: r
				})
			}),
			y && /* @__PURE__ */ Q("div", {
				"data-pc-ui": "",
				style: N,
				"data-slot": "credit-card-layout-footer",
				"aria-hidden": i == null || void 0,
				className: X("relative z-10 mt-4 flex min-h-8 flex-wrap items-center justify-end gap-2", i == null && "invisible", p),
				children: i
			})
		]
	});
}
// ../ui-foundation/src/lib/useElementOverflow.ts
var _o = ({ axis: e, element: t }) => {
	let n = Math.ceil(t.scrollWidth) > Math.ceil(t.clientWidth), r = Math.ceil(t.scrollHeight) > Math.ceil(t.clientHeight);
	switch (e) {
		case "horizontal": return n;
		case "vertical": return r;
		default: return n || r;
	}
};
function vo({ enabled: e = !0, axis: t = "both" } = {}) {
	let [n, r] = ci(null), i = si(null), [a, o] = ci(!1), s = si(!1), c = ti((n = i.current) => {
		let r = e && n ? _o({
			axis: t,
			element: n
		}) : !1;
		return s.current !== r && (s.current = r, o(r)), r;
	}, [t, e]), l = ti((e) => {
		i.current = e, r(e), c(e);
	}, [c]);
	return ri(() => {
		if (!e || !n || typeof window > "u") return;
		let t = () => {
			c(n);
		};
		return window.addEventListener("resize", t), () => {
			window.removeEventListener("resize", t);
		};
	}, [
		n,
		e,
		c
	]), ri(() => {
		if (!e || !n || typeof ResizeObserver != "function") return;
		let t = new ResizeObserver(() => {
			c(n);
		});
		return t.observe(n), () => {
			t.disconnect();
		};
	}, [
		n,
		e,
		c
	]), {
		element: n,
		isOverflowed: a,
		registerElement: l,
		syncOverflow: c
	};
}
// ../ui-foundation/src/lib/Toolbar.tsx
var yo = {
	xl: {
		gap: "gap-4",
		columnGap: "gap-1.5",
		headlineRowGap: "gap-3",
		inlineActionsOffset: "ml-1",
		leadingVisualGap: "gap-4",
		leadingVisualClassName: "self-center h-16 w-16",
		actionsGap: "gap-2",
		secondaryActionsGap: "gap-2",
		headlineClassName: "text-[length:var(--pc-font-toolbar-heading-size,1.875rem)] [font-family:var(--pc-font-toolbar-family,inherit)] [font-weight:var(--pc-font-toolbar-heading-weight,500)] leading-[var(--pc-font-toolbar-heading-line-height,1.4)] tracking-[var(--pc-font-toolbar-heading-letter-spacing,-0.02em)] text-[var(--pc-color-toolbar-foreground,var(--pc-resolved-theme-foreground))]",
		subheaderClassName: "text-base leading-tight text-[var(--pc-color-toolbar-muted-foreground,var(--pc-color-foreground-muted))]",
		padding: {
			top: "pt-4",
			right: "pr-6",
			bottom: "pb-4",
			left: "pl-6"
		}
	},
	lg: {
		gap: "gap-3",
		columnGap: "gap-1",
		headlineRowGap: "gap-2",
		inlineActionsOffset: "ml-1",
		leadingVisualGap: "gap-3",
		leadingVisualClassName: "self-center h-14 w-14",
		actionsGap: "gap-2",
		secondaryActionsGap: "gap-2",
		headlineClassName: "text-[length:var(--pc-font-toolbar-heading-size,1.5rem)] [font-family:var(--pc-font-toolbar-family,inherit)] [font-weight:var(--pc-font-toolbar-heading-weight,500)] leading-[var(--pc-font-toolbar-heading-line-height,1.4)] tracking-[var(--pc-font-toolbar-heading-letter-spacing,-0.02em)] text-[var(--pc-color-toolbar-foreground,var(--pc-resolved-theme-foreground))]",
		subheaderClassName: "text-sm leading-tight text-[var(--pc-color-toolbar-muted-foreground,var(--pc-color-foreground-muted))]",
		padding: {
			top: "pt-3",
			right: "pr-4",
			bottom: "pb-3",
			left: "pl-4"
		}
	},
	md: {
		gap: "gap-2",
		columnGap: "gap-0.5",
		headlineRowGap: "gap-2",
		inlineActionsOffset: "ml-1",
		leadingVisualGap: "gap-3",
		leadingVisualClassName: "self-center h-12 w-12",
		actionsGap: "gap-2",
		secondaryActionsGap: "gap-2",
		headlineClassName: "text-[length:var(--pc-font-toolbar-heading-size,1rem)] [font-family:var(--pc-font-toolbar-family,inherit)] [font-weight:var(--pc-font-toolbar-heading-weight,500)] leading-[var(--pc-font-toolbar-heading-line-height,1.4)] tracking-[var(--pc-font-toolbar-heading-letter-spacing,-0.02em)] text-[var(--pc-color-toolbar-foreground,var(--pc-resolved-theme-foreground))]",
		subheaderClassName: "text-sm leading-tight text-[var(--pc-color-toolbar-muted-foreground,var(--pc-color-foreground-muted))]",
		padding: {
			top: "pt-3",
			right: "pr-4",
			bottom: "pb-3",
			left: "pl-4"
		}
	},
	sm: {
		gap: "gap-2",
		columnGap: "gap-[0.1875rem]",
		headlineRowGap: "gap-1.5",
		inlineActionsOffset: "ml-1",
		leadingVisualGap: "gap-3",
		leadingVisualClassName: "self-center h-10 w-10",
		actionsGap: "gap-1.5",
		secondaryActionsGap: "gap-1.5",
		headlineClassName: "text-[length:var(--pc-font-toolbar-heading-size,0.875rem)] [font-family:var(--pc-font-toolbar-family,inherit)] [font-weight:var(--pc-font-toolbar-heading-weight,500)] leading-[var(--pc-font-toolbar-heading-line-height,1.4)] tracking-[var(--pc-font-toolbar-heading-letter-spacing,-0.02em)] text-[var(--pc-color-toolbar-foreground,var(--pc-resolved-theme-foreground))]",
		subheaderClassName: "text-sm leading-tight text-[var(--pc-color-toolbar-muted-foreground,var(--pc-color-foreground-muted))]",
		padding: {
			top: "pt-2.5",
			right: "pr-2.5",
			bottom: "pb-2.5",
			left: "pl-2.5"
		}
	},
	xs: {
		gap: "gap-1.5",
		columnGap: "gap-0",
		headlineRowGap: "gap-1",
		inlineActionsOffset: "ml-1",
		leadingVisualGap: "gap-3",
		leadingVisualClassName: "self-center h-9 w-9",
		actionsGap: "gap-1",
		secondaryActionsGap: "gap-1",
		headlineClassName: "text-[length:var(--pc-font-toolbar-heading-size,0.875rem)] [font-family:var(--pc-font-toolbar-family,inherit)] [font-weight:var(--pc-font-toolbar-heading-weight,500)] leading-[var(--pc-font-toolbar-heading-line-height,1.4)] tracking-[var(--pc-font-toolbar-heading-letter-spacing,-0.02em)] text-[var(--pc-color-toolbar-foreground,var(--pc-resolved-theme-foreground))]",
		subheaderClassName: "text-xs leading-tight text-[var(--pc-color-toolbar-muted-foreground,var(--pc-color-foreground-muted))]",
		padding: {
			top: "pt-2",
			right: "pr-2.5",
			bottom: "pb-2",
			left: "pl-2.5"
		}
	}
}, bo = {
	solid: "bg-[var(--pc-color-toolbar-background,var(--pc-resolved-theme-surface))] text-[var(--pc-color-toolbar-foreground,var(--pc-resolved-theme-foreground))]",
	ghost: "bg-transparent text-[var(--pc-color-toolbar-foreground,var(--pc-resolved-theme-foreground))]",
	outline: Y("border border-[var(--pc-color-toolbar-border,var(--pc-color-border))]", "bg-[var(--pc-color-toolbar-background,var(--pc-color-outline-surface,transparent))]", "text-[var(--pc-color-toolbar-foreground,var(--pc-resolved-theme-foreground))]"),
	muted: "bg-[var(--pc-color-toolbar-background-muted,var(--pc-color-surface-weakest))] text-[var(--pc-color-toolbar-foreground,var(--pc-resolved-theme-foreground))]"
}, xo = "border-b border-[var(--pc-color-toolbar-border,var(--pc-color-border))]", So = {
	n: { top: !0 },
	ne: {
		top: !0,
		right: !0
	},
	e: { right: !0 },
	se: {
		right: !0,
		bottom: !0
	},
	s: { bottom: !0 },
	sw: {
		bottom: !0,
		left: !0
	},
	w: { left: !0 },
	nw: {
		top: !0,
		left: !0
	},
	c: {}
}, Co = {
	top: !1,
	right: !1,
	bottom: !1,
	left: !1
}, wo = (e) => Array.isArray(e), To = (e) => e === !0 ? {
	top: !0,
	right: !0,
	bottom: !0,
	left: !0
} : !wo(e) || e.length === 0 ? Co : e.reduce((e, t) => {
	let n = So[t];
	return {
		top: e.top || !!n.top,
		right: e.right || !!n.right,
		bottom: e.bottom || !!n.bottom,
		left: e.left || !!n.left
	};
}, Co), Eo = (e, t) => {
	let n = To(t);
	return Y(n.top ? "pt-0" : e.padding.top, n.right ? "pr-0" : e.padding.right, n.bottom ? "pb-0" : e.padding.bottom, n.left ? "pl-0" : e.padding.left);
}, Do = (e) => {
	let t = 0, n = (e) => {
		let r = Kr.toArray(e);
		return r.length !== 0 && r.every((e) => {
			if (typeof e == "boolean") return !0;
			if (typeof e == "string" || typeof e == "number") return String(e).trim().length === 0;
			if (!$r(e)) return !1;
			let r = e.props;
			return r.iconOnly === !0 || r["data-icon-only"] === !0 || r["data-icon-only"] === "true" ? (t += 1, !0) : "children" in r && n(r.children);
		});
	};
	return n(e) && t > 0 ? t : null;
};
function Oo({ className: e, container: t = !0, leadingClassName: n, leadingVisual: r, leadingVisualClassName: i, leadingContentClassName: a, headline: o, headlineId: s, headlineClassName: c, headlineRowClassName: l, subheader: u, subheaderId: d, subheaderClassName: f, startActions: p, actions: m, actionsClassName: h, secondaryActions: g, secondaryActionsClassName: _, secondaryActionsPlacement: v = "default", inlineActionsClassName: y, size: b = "lg", variant: x = "default", appearance: S = "ghost", flush: C = !1, divider: w = !1, as: T = "header", actionsAlign: E = "centre", actionsLayout: D = "adaptive", wrapActions: O = !1, headlineTooltip: k }) {
	let A = yo[b], j = Yt(x), M = k?.showWhenOverflowed === !0, { isOverflowed: N, registerElement: P, syncOverflow: F } = vo({
		enabled: M,
		axis: "horizontal"
	}), I = ti((e) => {
		F(e.currentTarget);
	}, [F]), L = ti((e) => {
		F(e.currentTarget);
	}, [F]), R = ti((e) => {
		F(e.currentTarget);
	}, [F]), z = oi(() => {
		if (!o) return null;
		let e = X(A.headlineClassName, "inline-block max-w-full align-top", M && "truncate", c);
		return /* @__PURE__ */ Q("h2", {
			"data-pc-ui": "",
			id: s,
			ref: P,
			className: e,
			onMouseEnter: I,
			onMouseMove: L,
			onFocus: R,
			children: o
		});
	}, [
		R,
		I,
		L,
		o,
		c,
		s,
		P,
		M,
		A.headlineClassName
	]), ee = oi(() => {
		if (u == null) return null;
		let e = X(A.subheaderClassName, f);
		return Q(typeof u == "string" || typeof u == "number" ? "p" : "div", {
			"data-pc-ui": "",
			id: d,
			className: e,
			children: u
		});
	}, [
		A.subheaderClassName,
		u,
		f,
		d
	]), B = k?.label ?? (typeof o == "string" || typeof o == "number" ? String(o) : void 0), V = !!(k && z), H = !B || M && !N, U = V && z ? /* @__PURE__ */ Q(gt, {
		label: B,
		placement: k?.placement,
		positionMode: k?.positionMode,
		offset: k?.offset,
		disabled: H,
		children: z
	}) : z, te = !!z, W = !!ee, G = !!r, ne = !!p, re = Do(m), K = b === "xs" && te && re !== null && re > 1, q = te || ne, ie = !!g, ae = ie && v === "top", oe = !!m, se = q || W || ie && !ae, J = G || se, ce;
	J && (ce = E === "centre" ? "self-center" : "self-start");
	let le = ie ? /* @__PURE__ */ Q("div", {
		"data-pc-ui": "",
		"data-slot": "toolbar-secondary-actions",
		className: X("flex min-w-0 flex-wrap items-center", A.secondaryActionsGap, _),
		children: g
	}) : null, ue = J ? /* @__PURE__ */ $("div", {
		"data-pc-ui": "",
		"data-slot": "toolbar-leading",
		className: X("min-w-0 flex", oe && D === "adaptive" && !K && "flex-1 basis-32", G ? "items-stretch" : "flex-col", G ? A.leadingVisualGap : A.columnGap, n),
		children: [G ? /* @__PURE__ */ Q("div", {
			"data-pc-ui": "",
			"data-slot": "toolbar-leading-visual",
			className: X("flex shrink-0 items-center justify-center overflow-hidden rounded-[var(--pc-radius-lg)]", "text-[var(--pc-color-toolbar-foreground,var(--pc-resolved-theme-foreground))]", "[&_img]:h-full [&_img]:w-full [&_img]:object-contain", "[&_svg]:h-full [&_svg]:w-full", A.leadingVisualClassName, i),
			children: r
		}) : null, se ? /* @__PURE__ */ $("div", {
			"data-pc-ui": "",
			"data-slot": "toolbar-leading-content",
			className: X("min-w-0 flex flex-1 flex-col", G && "justify-center", A.columnGap, a),
			children: [
				q ? /* @__PURE__ */ $("div", {
					"data-pc-ui": "",
					"data-slot": "toolbar-headline-row",
					className: X("flex min-w-0 items-center", "flex-wrap", A.headlineRowGap, l),
					children: [te ? /* @__PURE__ */ Q("div", {
						"data-pc-ui": "",
						"data-slot": "toolbar-headline-content",
						className: Y("max-w-full min-w-0", !ne && !K && "flex-1"),
						children: U
					}) : null, p]
				}) : null,
				W ? /* @__PURE__ */ Q("div", {
					"data-pc-ui": "",
					"data-slot": "toolbar-subheader",
					className: "min-w-0",
					children: ee
				}) : null,
				ie && !ae ? le : null
			]
		}) : null]
	}) : null, de = oe ? /* @__PURE__ */ Q("div", {
		"data-pc-ui": "",
		"data-slot": K ? "toolbar-inline-actions" : "toolbar-actions",
		className: X("flex min-w-0 max-w-full flex-wrap items-center justify-self-end overflow-visible", D === "adaptive" && !K && "ms-auto", O && "ms-0 justify-self-start @lg:justify-self-end", A.actionsGap, ce, K && A.inlineActionsOffset, K && "justify-self-start", h, K && y),
		children: m
	}) : null, fe = J ? "contents" : "flex justify-end";
	if (J && oe) {
		let e = "grid grid-cols-[minmax(0,1fr)_fit-content(100%)] gap-2";
		O ? e = "grid grid-cols-1 @lg:grid-cols-[minmax(0,1fr)_fit-content(100%)] gap-2" : K ? e = "grid grid-cols-[auto_minmax(0,1fr)] gap-2" : D === "adaptive" && (e = "flex flex-wrap gap-x-4 gap-y-3"), fe = Y(e, E === "centre" ? "items-center" : "items-start");
	}
	let pe = /* @__PURE__ */ $("div", {
		"data-pc-ui": "",
		"data-slot": "toolbar-layout",
		className: fe,
		children: [ue, de]
	});
	return /* @__PURE__ */ $(T, {
		"data-pc-ui": "",
		"data-slot": "toolbar",
		"data-theme": j,
		className: X((t || O) && "@container", "min-w-0", "flex flex-col", kr("toolbar"), "text-[var(--pc-color-toolbar-foreground,var(--pc-resolved-theme-foreground))]", bo[S], A.gap, Eo(A, C), w && xo, e),
		children: [ae ? le : null, pe]
	});
}
// ../ui-foundation/src/lib/RandomShape.tsx
var ko = [
	{
		render: ({ fill: e }) => /* @__PURE__ */ Q("circle", {
			"data-pc-ui": "",
			cx: "50",
			cy: "50",
			r: "32",
			fill: e
		}),
		minCoordinate: 18,
		maxCoordinate: 82
	},
	{
		render: ({ fill: e }) => /* @__PURE__ */ Q("rect", {
			"data-pc-ui": "",
			x: "22",
			y: "22",
			width: "56",
			height: "56",
			fill: e
		}),
		minCoordinate: 22,
		maxCoordinate: 78
	},
	{
		render: ({ fill: e }) => /* @__PURE__ */ Q("rect", {
			"data-pc-ui": "",
			x: "20",
			y: "20",
			width: "60",
			height: "60",
			rx: "12",
			fill: e
		}),
		minCoordinate: 20,
		maxCoordinate: 80
	},
	{
		render: ({ fill: e }) => /* @__PURE__ */ Q("polygon", {
			"data-pc-ui": "",
			points: "50,18 82,82 18,82",
			fill: e
		}),
		minCoordinate: 18,
		maxCoordinate: 82
	},
	{
		render: ({ fill: e }) => /* @__PURE__ */ Q("polygon", {
			"data-pc-ui": "",
			points: "50,12 86,50 50,88 14,50",
			fill: e
		}),
		minCoordinate: 12,
		maxCoordinate: 88
	},
	{
		render: ({ fill: e }) => /* @__PURE__ */ Q("polygon", {
			"data-pc-ui": "",
			points: "50,12 82,30 82,70 50,88 18,70 18,30",
			fill: e
		}),
		minCoordinate: 12,
		maxCoordinate: 88
	}
], Ao = {
	compact: "h-6 w-6",
	default: "h-8 w-8",
	large: "h-12 w-12"
}, jo = {
	compact: "text-xs",
	default: "text-lg",
	large: "text-2xl"
}, Mo = (e) => {
	let t = 0;
	for (let n = 0; n < e.length; n += 1) t = t * 31 + e.charCodeAt(n) | 0;
	return Math.abs(t);
}, No = (e) => {
	let t = e?.trim() ?? "";
	return t ? t.slice(0, 2).toUpperCase() : "";
}, Po = (e, { minCoordinate: t, maxCoordinate: n }) => {
	let r = Math.min(48 / (n - 50), 48 / (50 - t));
	return Math.min(e, r);
};
function Fo({ seed: e, ariaLabel: t, scale: n = 1, size: r, initials: i, tone: a = "secondary" }) {
	let o = ko[Mo(e) % ko.length], s = o.render, c = n > 0 ? Po(n, o) : 1, l = c === 1 ? void 0 : `translate(50 50) scale(${String(c)}) translate(-50 -50)`, u = !t, d = No(i), f = d.length > 0, p = r ? Ao[r] : "h-full w-full", m = r ? jo[r] : "text-base", h = "var(--pc-resolved-theme-foreground)";
	a === "primary" && (h = "var(--pc-color-brand)"), a === "surface" && (h = "var(--pc-resolved-theme-surface)");
	let g = "text-[var(--pc-resolved-theme-surface)]";
	a === "primary" && (g = "text-[var(--pc-resolved-theme-action-background)]"), a === "surface" && (g = "text-[var(--pc-resolved-theme-foreground)]");
	let _ = Y("relative flex items-center justify-center", g, p);
	return /* @__PURE__ */ $("div", {
		"data-pc-ui": "",
		className: _,
		"aria-hidden": u || void 0,
		children: [/* @__PURE__ */ Q("svg", {
			"data-pc-ui": "",
			viewBox: "0 0 100 100",
			className: "h-full w-full block",
			role: u ? void 0 : "img",
			"aria-label": u ? void 0 : t,
			"aria-hidden": u,
			focusable: "false",
			children: /* @__PURE__ */ Q("g", {
				"data-pc-ui": "",
				transform: l,
				children: /* @__PURE__ */ Q(s, { fill: h })
			})
		}), f && /* @__PURE__ */ Q("span", {
			"data-pc-ui": "",
			className: Y("absolute inset-0 flex items-center justify-center", "font-normal uppercase", m),
			"aria-hidden": "true",
			children: d
		})]
	});
}
// ../ui-foundation/src/lib/LogoMark.tsx
var Io = .64, Lo = 1, Ro = .85, zo = .84, Bo = 1, Vo = Lo / Io, Ho = Ro / Io, Uo = zo / Io, Wo = Bo / Io, Go = 1.25, Ko = 1.6, qo = 1.12, Jo = 1.18, Yo = .6, Xo = .45, Zo = 1.12, Qo = 1.18, $o = 1.22, es = 1.28, ts = ["compact-default", "compact-dark"], ns = {
	full: "h-[var(--pc-size-logo-mark-surface-image,var(--pc-size-logo-mark-image,100%))] w-[var(--pc-size-logo-mark-surface-image,var(--pc-size-logo-mark-image,100%))]",
	contained: "h-[var(--pc-size-logo-mark-surface-image,var(--pc-size-logo-mark-image,85%))] w-[var(--pc-size-logo-mark-surface-image,var(--pc-size-logo-mark-image,85%))]"
}, rs = {
	grid: "h-[var(--pc-size-logo-mark-surface-height,var(--pc-size-logo-mark-height,42%))] w-[var(--pc-size-logo-mark-surface-width,var(--pc-size-logo-mark-width,100%))] max-w-[var(--pc-size-logo-mark-surface-max-width,var(--pc-size-logo-mark-max-width,55%))] @md:h-[var(--pc-size-logo-mark-surface-height,var(--pc-size-logo-mark-height,45%))]",
	inline: "h-[var(--pc-size-logo-mark-surface-height,var(--pc-size-logo-mark-height,2rem))] w-[var(--pc-size-logo-mark-surface-width,var(--pc-size-logo-mark-width,2rem))] flex-shrink-0",
	inlineCompact: "h-[var(--pc-size-logo-mark-surface-height,var(--pc-size-logo-mark-height,1.25rem))] w-[var(--pc-size-logo-mark-surface-width,var(--pc-size-logo-mark-width,1.25rem))] flex-shrink-0",
	compact: "h-[var(--pc-size-logo-mark-surface-height,var(--pc-size-logo-mark-height,2.5rem))] w-[var(--pc-size-logo-mark-surface-width,var(--pc-size-logo-mark-width,2.5rem))] flex-shrink-0",
	list: "h-[var(--pc-size-logo-mark-surface-height,var(--pc-size-logo-mark-height,2.25rem))] w-[var(--pc-size-logo-mark-surface-width,var(--pc-size-logo-mark-width,2.25rem))] @sm:h-[var(--pc-size-logo-mark-surface-height,var(--pc-size-logo-mark-height,3rem))] @sm:w-[var(--pc-size-logo-mark-surface-width,var(--pc-size-logo-mark-width,3rem))] @xl:h-[var(--pc-size-logo-mark-surface-height,var(--pc-size-logo-mark-height,4rem))] @xl:w-[var(--pc-size-logo-mark-surface-width,var(--pc-size-logo-mark-width,4rem))] @3xl:h-[var(--pc-size-logo-mark-surface-height,var(--pc-size-logo-mark-height,4rem))] @3xl:w-[var(--pc-size-logo-mark-surface-width,var(--pc-size-logo-mark-width,4rem))] flex-shrink-0",
	stuck: "group-data-[stuck=true]:h-[var(--pc-size-logo-mark-surface-height,var(--pc-size-logo-mark-height,1.25rem))] group-data-[stuck=true]:w-[var(--pc-size-logo-mark-surface-width,var(--pc-size-logo-mark-width,1.25rem))] @md:group-data-[stuck=true]:h-[var(--pc-size-logo-mark-surface-height,var(--pc-size-logo-mark-height,2rem))] @md:group-data-[stuck=true]:w-[var(--pc-size-logo-mark-surface-width,var(--pc-size-logo-mark-width,2rem))]"
}, is = (e, t, n) => {
	if (!e) return [];
	if (typeof e == "string") return [e];
	let r = e, i = t === "dark" ? "dark" : "default", a = t === "dark" ? "default" : "dark", o = (n ? [
		t === "dark" ? "compact-dark" : "compact-default",
		t === "dark" ? "compact-default" : "compact-dark",
		i,
		a
	] : [i, a]).map((e) => r[e]).filter((e) => !!e), s = Object.entries(r).filter((e) => typeof e[1] == "string" && e[1].length > 0).filter(([e]) => n || !ts.includes(e)).map(([, e]) => e), c = [...o, ...s], l = /* @__PURE__ */ new Set();
	return c.filter((e) => !l.has(e) && (l.add(e), !0));
}, as = ({ layout: e = "list", compact: t = !1, stuck: n = !1 } = {}) => n || e === "inline" ? ns.full : ns.contained, os = ({ layout: e = "list", compact: t = !1, stuck: n = !1 } = {}) => {
	let r = e === "grid" ? rs.grid : e === "inline" ? t ? rs.inlineCompact : rs.inline : t ? rs.compact : rs.list;
	return Y("flex items-center justify-center", "[background:var(--pc-color-logo-mark-surface-background,var(--pc-color-logo-mark-background,transparent))]", "text-[var(--pc-color-logo-mark-surface-foreground,var(--pc-color-logo-mark-foreground,var(--pc-resolved-theme-foreground)))]", "rounded-[var(--pc-radius-logo-mark-surface,var(--pc-radius-logo-mark,var(--pc-radius-lg)))]", "ring-inset ring-[length:var(--pc-size-logo-mark-surface-border-width,var(--pc-size-logo-mark-border-width,1px))] ring-[var(--pc-color-logo-mark-surface-border,var(--pc-color-logo-mark-border,transparent))]", r, n && rs.stuck);
};
function ss({ as: e = "div", id: t, logo: n, alt: r, seed: i, className: a, contentClassName: o, rootAttributes: s, tone: c, layout: l = "list", compact: u = !1, balanceLogo: d = !0, stuck: f = !1, stablePresentation: p = !1, content: m }) {
	let [h, g] = ci(null), _ = lo(h, typeof n == "object" && n && m == null ? c : c ?? "default", void 0, void 0, { preferRenderedSurface: !0 }), v = l === "grid", y = d && !p && !v && !f, b = as({
		layout: l,
		compact: u,
		stuck: f
	}), x = f ? Wo : u ? Vo : v ? Ho : Uo, S = os({
		layout: l,
		compact: u,
		stuck: f
	}), C = typeof n == "object" && !!n && _ === null, w = oi(() => C ? [] : is(n, _ ?? "default", u), [
		u,
		n,
		C,
		_
	]), T = oi(() => JSON.stringify(w), [w]), [E, D] = ci({
		key: "",
		values: []
	}), O = oi(() => {
		let e = E.key === T ? E.values : [];
		return w.find((t) => !e.includes(t));
	}, [
		T,
		E,
		w
	]), [k, A] = ci(null), j = ti((e) => {
		if (!y) return 1;
		let { naturalWidth: t, naturalHeight: n } = e;
		if (!t || !n) return 1;
		let r = n / t;
		return r >= Ko ? Jo : r >= Go ? qo : r <= Xo ? u ? es : Qo : r <= Yo ? u ? $o : Zo : 1;
	}, [u, y]), M = O ? [
		O,
		y ? "balanced" : "static",
		u ? "compact" : "regular"
	].join("-") : "logo-fallback", N = k === M ? "opacity-[var(--pc-opacity-logo-mark-surface-image,var(--pc-opacity-logo-mark-image,1))]" : "opacity-0", P = ti((e) => {
		let t = j(e);
		e.style.transform = t === 1 ? "" : `scale(${String(t)})`, A(M);
	}, [j, M]), F = ti((e) => {
		e && e.complete && e.naturalWidth !== 0 && P(e);
	}, [P]), I = ti((e) => {
		P(e.currentTarget);
	}, [P]), L = ti((e) => {
		let t = e.currentTarget, n = t.getAttribute("src") || t.currentSrc || t.src;
		n && (A(null), D((e) => {
			let t = T, r = e.key === t ? e.values : [], i = O ?? n;
			return r.includes(i) ? e : {
				key: t,
				values: [...r, i]
			};
		}));
	}, [T, O]), R = m;
	return R ??= O ? /* @__PURE__ */ Q("img", {
		"data-pc-ui": "",
		ref: F,
		src: O,
		alt: r ?? "",
		"data-slot": "logo-mark-image",
		className: Y("block object-contain origin-center", b, o, "transition-opacity duration-[var(--pc-motion-duration-feedback,120ms)] ease-out motion-reduce:transition-none", N),
		loading: p ? "eager" : "lazy",
		decoding: "async",
		onLoad: I,
		onError: L
	}, M) : C ? /* @__PURE__ */ Q("span", {
		"data-pc-ui": "",
		"aria-hidden": "true",
		"data-slot": "logo-mark-placeholder",
		className: Y(b, o)
	}) : /* @__PURE__ */ Q("span", {
		"data-pc-ui": "",
		className: Y(b, o),
		children: /* @__PURE__ */ Q(Fo, {
			seed: i,
			ariaLabel: r,
			scale: x
		})
	}), /* @__PURE__ */ Q(e, {
		...s,
		id: t,
		ref: g,
		"data-pc-ui": "",
		"data-slot": "logo-mark",
		className: Y(kr("logoMark"), S, s?.className, a),
		children: R
	});
}
// ../../node_modules/@base-ui/react/menu/positioner/MenuPositionerContext.mjs
var cs = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (cs.displayName = "MenuPositionerContext");
function ls(e) {
	let t = Z.useContext(cs);
	if (t === void 0 && !e) throw Error(process.env.NODE_ENV === "production" ? an(33) : "Base UI: MenuPositionerContext is missing. MenuPositioner parts must be placed within <Menu.Positioner>.");
	return t;
}
// ../../node_modules/@base-ui/react/menu/root/MenuRootContext.mjs
var us = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (us.displayName = "MenuRootContext");
function ds(e) {
	let t = Z.useContext(us);
	if (t === void 0 && !e) throw Error(process.env.NODE_ENV === "production" ? an(36) : "Base UI: MenuRootContext is missing. Menu parts must be placed within <Menu.Root>.");
	return t;
}
// ../../node_modules/@base-ui/react/context-menu/root/ContextMenuRootContext.mjs
var fs = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (fs.displayName = "ContextMenuRootContext");
function ps(e = !0) {
	let t = Z.useContext(fs);
	if (t === void 0 && !e) throw Error(process.env.NODE_ENV === "production" ? an(25) : "Base UI: ContextMenuRootContext is missing. ContextMenu parts must be placed within <ContextMenu.Root>.");
	return t;
}
// ../../node_modules/@base-ui/react/menu/checkbox-item/MenuCheckboxItemContext.mjs
var ms = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (ms.displayName = "MenuCheckboxItemContext");
function hs() {
	let e = Z.useContext(ms);
	if (e === void 0) throw Error(process.env.NODE_ENV === "production" ? an(30) : "Base UI: MenuCheckboxItemContext is missing. MenuCheckboxItem parts must be placed within <Menu.CheckboxItem>.");
	return e;
}
// ../../node_modules/@base-ui/react/menu/item/useMenuItemCommonProps.mjs
function gs(e) {
	let { closeOnClick: t, highlighted: n, id: r, nodeId: i, store: a, typingRef: o, itemRef: s, itemMetadata: c } = e, { events: l } = a.useState("floatingTreeRoot"), u = a.useState("open"), d = ps(!0), f = d !== void 0;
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
				reason: On
			});
		},
		onMouseUp(e) {
			if (d) {
				let t = d.initialCursorPointRef.current;
				if (d.initialCursorPointRef.current = null, f && t && Math.abs(e.clientX - t.x) <= 1 && Math.abs(e.clientY - t.y) <= 1 || f && !Pt && e.button === 2) return;
			}
			s.current && a.context.allowMouseUpTriggerRef.current && (!f || e.button === 2) && c.type === "regular-item" && Je(s.current, e, { detail: 1 });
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
var _s = { type: "regular-item" };
function vs(e) {
	let { closeOnClick: t, disabled: n, highlighted: r, id: i, store: a, typingRef: o = a.context.typingRef, nativeButton: s, itemMetadata: c, nodeId: l } = e, u = Z.useRef(null), { getButtonProps: d, buttonRef: f } = Vn({
		disabled: n,
		focusableWhenDisabled: !0,
		native: s,
		composite: !0
	}), p = gs({
		closeOnClick: t,
		highlighted: r,
		id: i,
		nodeId: l,
		store: a,
		typingRef: o,
		itemRef: u,
		itemMetadata: c
	}), m = Z.useCallback((e) => mt(p, { onMouseEnter() {
		c.type === "submenu-trigger" && c.setActive();
	} }, e, d), [
		p,
		d,
		c
	]), h = Tr(u, f);
	return Z.useMemo(() => ({
		getItemProps: m,
		itemRef: h
	}), [m, h]);
}
// ../../node_modules/@base-ui/react/menu/checkbox-item/MenuCheckboxItemDataAttributes.mjs
var ys = "data-checked", bs = "data-unchecked", xs = {
	checked(e) {
		return e ? { [ys]: "" } : { [bs]: "" };
	},
	...un
}, Ss = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: r, id: i, label: a, nativeButton: o = !1, disabled: s = !1, closeOnClick: c = !1, checked: l, defaultChecked: u, onCheckedChange: d, style: f, ...p } = e, m = v({
		guess: !0,
		label: a
	}), h = ls(!0), g = gr(i), { store: _ } = ds(), y = _.useState("disabled"), b = s || y, x = _.useState("isActive", m.index), S = _.useState("itemProps"), [C, w] = Ve({
		controlled: l,
		default: u ?? !1,
		name: "MenuCheckboxItem",
		state: "checked"
	}), { getItemProps: T, itemRef: E } = vs({
		closeOnClick: c,
		disabled: b,
		highlighted: x,
		id: g,
		store: _,
		nativeButton: o,
		nodeId: h?.context.nodeId,
		itemMetadata: _s
	}), D = Z.useMemo(() => ({
		disabled: b,
		highlighted: x,
		checked: C
	}), [
		b,
		x,
		C
	]);
	function O(e) {
		let t = gn(On, e.nativeEvent, void 0, { preventUnmountOnClose: _t });
		d?.(!C, t), t.isCanceled || w((e) => !e);
	}
	let k = At("div", e, {
		state: D,
		stateAttributesMapping: xs,
		props: [
			S,
			{
				role: "menuitemcheckbox",
				"aria-checked": C,
				onClick: O
			},
			p,
			T
		],
		ref: [
			E,
			t,
			m.ref
		]
	});
	return /*#__PURE__*/ Q(ms.Provider, {
		value: D,
		children: k
	});
});
process.env.NODE_ENV !== "production" && (Ss.displayName = "MenuCheckboxItem");
// ../../node_modules/@base-ui/react/menu/checkbox-item-indicator/MenuCheckboxItemIndicator.mjs
var Cs = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, keepMounted: a = !1, ...o } = e, s = hs(), c = Z.useRef(null), { transitionStatus: l, mounted: u, setMounted: d } = tr(s.checked);
	_r({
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
	return At("span", e, {
		state: f,
		ref: [t, c],
		stateAttributesMapping: xs,
		props: {
			"aria-hidden": !0,
			...o
		},
		enabled: a || u
	});
});
process.env.NODE_ENV !== "production" && (Cs.displayName = "MenuCheckboxItemIndicator");
// ../../node_modules/@base-ui/react/menu/group/MenuGroupContext.mjs
var ws = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (ws.displayName = "MenuGroupContext");
// ../../node_modules/@base-ui/react/menu/item/MenuItem.mjs
var Ts = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: r, id: i, label: a, nativeButton: o = !1, disabled: s = !1, closeOnClick: c = !0, style: l, ...u } = e, d = v({
		guess: !0,
		label: a
	}), f = ls(!0), p = gr(i), { store: m } = ds(), h = m.useState("disabled"), g = s || h, _ = m.useState("isActive", d.index), y = m.useState("itemProps"), { getItemProps: b, itemRef: x } = vs({
		closeOnClick: c,
		disabled: g,
		highlighted: _,
		id: p,
		store: m,
		nativeButton: o,
		nodeId: f?.context.nodeId,
		itemMetadata: _s
	});
	return At("div", e, {
		state: {
			disabled: g,
			highlighted: _
		},
		props: [
			y,
			u,
			b
		],
		ref: [
			x,
			t,
			d.ref
		]
	});
});
process.env.NODE_ENV !== "production" && (Ts.displayName = "MenuItem");
// ../../node_modules/@base-ui/react/menu/popup/MenuPopup.mjs
var Es = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, finalFocus: a, ...o } = e, { store: s } = ds(), { side: c, align: l } = ls(), u = fe(!0) != null, d = s.useState("open"), f = s.useState("transitionStatus"), p = s.useState("popupProps"), h = s.useState("mounted"), g = s.useState("instantType"), _ = s.useState("activeTriggerElement"), v = s.useState("parent"), y = s.useState("lastOpenChangeReason"), b = s.useState("rootId"), x = s.useState("floatingRootContext"), S = s.useState("floatingTreeRoot"), C = s.useState("closeDelay"), w = s.useState("hoverEnabled"), T = s.useState("disabled"), E = s.useState("openMethod"), D = v.type === "context-menu";
	_r({
		open: d,
		ref: s.context.popupRef,
		onComplete() {
			d && s.context.onOpenChangeComplete?.(!0);
		}
	}), Z.useEffect(() => {
		function e(e) {
			s.setOpen(!1, gn(e.reason, e.domEvent));
		}
		return S.events.on("close", e), () => {
			S.events.off("close", e);
		};
	}, [S.events, s]), er(x, {
		enabled: w && !T && !D && v.type !== "menubar",
		closeDelay: C
	});
	let O = s.useStateSetter("popupElement"), k = {
		transitionStatus: f,
		side: c,
		align: l,
		open: d,
		nested: v.type === "menu",
		instant: g
	}, A = At("div", e, {
		state: k,
		ref: [
			t,
			s.context.popupRef,
			O
		],
		stateAttributesMapping: sr,
		props: [
			p,
			{ onKeyDown(e) {
				u && F.has(e.key) && e.stopPropagation();
			} },
			rn(f),
			o,
			{ "data-rootownerid": b }
		]
	}), j = v.type === void 0 || D;
	return (_ || v.type === "menubar" && y !== "outside-press") && (j = !0), /*#__PURE__*/ Q(m, {
		context: x,
		openInteractionType: E,
		modal: D,
		disabled: !h,
		returnFocus: a === void 0 ? j : a,
		initialFocus: v.type !== "menu",
		restoreFocus: !0,
		externalTree: v.type === "menubar" ? void 0 : S,
		previousFocusableElement: _,
		nextFocusableElement: v.type === void 0 ? s.context.triggerFocusTargetRef : void 0,
		beforeContentFocusGuardRef: v.type === void 0 ? s.context.beforeContentFocusGuardRef : void 0,
		children: A
	});
});
process.env.NODE_ENV !== "production" && (Es.displayName = "MenuPopup");
// ../../node_modules/@base-ui/react/menu/portal/MenuPortalContext.mjs
var Ds = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (Ds.displayName = "MenuPortalContext");
function Os() {
	let e = Z.useContext(Ds);
	if (e === void 0) throw Error(process.env.NODE_ENV === "production" ? an(32) : "Base UI: <Menu.Portal> is missing.");
	return e;
}
// ../../node_modules/@base-ui/react/menu/portal/MenuPortal.mjs
var ks = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { keepMounted: n = !1, ...r } = e, { store: i, parent: a } = ds();
	if (!(i.useState("mounted") || n)) return null;
	let o = a.type === "menu" || a.type === "menubar" ? "group" : void 0;
	return /*#__PURE__*/ Q(Ds.Provider, {
		value: n,
		children: /*#__PURE__*/ Q(vr, {
			ref: t,
			...r,
			portalOwnerRole: o
		})
	});
});
process.env.NODE_ENV !== "production" && (ks.displayName = "MenuPortal");
// ../../node_modules/@base-ui/react/menu/positioner/MenuPositioner.mjs
var As = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { anchor: n, positionMethod: r = "absolute", className: i, render: a, side: o, align: s, sideOffset: c = 0, alignOffset: l = 0, collisionBoundary: u = "clipping-ancestors", collisionPadding: d = 5, arrowPadding: f = 5, sticky: p = !1, disableAnchorTracking: m = !1, collisionAvoidance: h = Bt, style: g, ..._ } = e, { store: v } = ds(), y = Os(), x = ps(!0), S = v.useState("parent"), C = v.useState("floatingRootContext"), w = v.useState("floatingTreeRoot"), T = v.useState("mounted"), E = v.useState("open"), D = v.useState("modal"), O = v.useState("openMethod"), k = v.useState("activeTriggerElement"), j = v.useState("transitionStatus"), M = v.useState("positionerElement"), N = v.useState("instantType"), P = v.useState("adaptiveOrigin"), F = v.useState("lastOpenChangeReason"), I = v.useState("floatingNodeId"), L = v.useState("floatingParentNodeId"), R = C.useState("domReferenceElement"), z = Z.useRef(null), ee = tn(M), B = n, V = c, H = l, U = s, W = h;
	S.type === "context-menu" && (B = n ?? S.context?.anchor, U ??= "start", !o && U !== "center" && (H = e.alignOffset ?? 2, V = e.sideOffset ?? -5));
	let G = o, ne = U;
	S.type === "menu" ? (G ??= "inline-end", ne ??= "start", W = e.collisionAvoidance ?? Ye) : S.type === "menubar" && (G ??= S.context.orientation === "vertical" ? "inline-end" : "bottom", ne ??= "start");
	let re = S.type === "context-menu", K = pt({
		anchor: B,
		floatingRootContext: C,
		positionMethod: x ? "fixed" : r,
		mounted: T,
		side: G,
		sideOffset: V,
		align: ne,
		alignOffset: H,
		arrowPadding: re ? 0 : f,
		collisionBoundary: u,
		collisionPadding: d,
		sticky: p,
		nodeId: I,
		keepMounted: y,
		disableAnchorTracking: m,
		collisionAvoidance: W,
		shift: re ? {
			crossAxis: !("side" in W && W.side === "flip"),
			rootBoundary: "layoutViewport"
		} : void 0,
		externalTree: w,
		adaptiveOrigin: P
	});
	Z.useEffect(() => {
		function e(e) {
			e.open && (e.parentNodeId === I && v.set("hoverEnabled", !1), e.nodeId !== I && e.parentNodeId === v.select("floatingParentNodeId") && v.setOpen(!1, gn(fr)));
		}
		return w.events.on("menuopenchange", e), () => {
			w.events.off("menuopenchange", e);
		};
	}, [
		v,
		w.events,
		I
	]), Z.useEffect(() => {
		if (v.select("floatingParentNodeId") == null) return;
		function e(e) {
			if (e.open || e.nodeId !== v.select("floatingParentNodeId")) return;
			let t = e.reason ?? "sibling-open";
			v.setOpen(!1, gn(t));
		}
		return w.events.on("menuopenchange", e), () => {
			w.events.off("menuopenchange", e);
		};
	}, [w.events, v]);
	let q = ln();
	Z.useEffect(() => {
		E || q.clear();
	}, [E, q]), Z.useEffect(() => {
		function e(e) {
			if (E && e.nodeId === v.select("floatingParentNodeId")) {
				if (e.target && k && k !== e.target) {
					let e = v.select("closeDelay");
					e > 0 ? q.isStarted() || q.start(e, () => {
						v.setOpen(!1, gn(fr));
					}) : v.setOpen(!1, gn(fr));
				} else q.clear();
			}
		}
		return w.events.on("itemhover", e), () => {
			w.events.off("itemhover", e);
		};
	}, [
		w.events,
		E,
		k,
		v,
		q
	]), Z.useEffect(() => {
		let e = {
			open: E,
			nodeId: I,
			parentNodeId: L,
			reason: v.select("lastOpenChangeReason")
		};
		w.events.emit("menuopenchange", e);
	}, [
		w.events,
		E,
		v,
		I,
		L
	]), it(() => {
		let e = R, t = z.current;
		if (e && (z.current = e), t && e && e !== t) {
			v.set("instantType", void 0);
			let e = new AbortController();
			return ee(() => {
				v.set("instantType", "trigger-change");
			}, e.signal), () => {
				e.abort();
			};
		}
	}, [
		R,
		ee,
		v
	]);
	let ie = {
		open: E,
		side: K.side,
		align: K.align,
		anchorHidden: K.anchorHidden,
		nested: S.type === "menu",
		instant: N
	}, ae = S.type === "menubar" && S.context.modal;
	Fe(E && (ae || D && F !== "trigger-hover"), O === "touch", M, k);
	let oe = Xe(e, ie, {
		styles: K.positionerStyles,
		transitionStatus: j,
		props: _,
		refs: [t, v.useStateSetter("positionerElement")],
		hidden: !T,
		inert: !E
	}), se = T && S.type !== "menu" && (S.type !== "menubar" && D && F !== "trigger-hover" || S.type === "menubar" && S.context.modal), J = null;
	return S.type === "menubar" ? J = S.context.contentElement : S.type === void 0 && (J = k), /*#__PURE__*/ $(cs.Provider, {
		value: K,
		children: [se && /*#__PURE__*/ Q(te, {
			ref: S.type === "context-menu" || S.type === "nested-context-menu" ? S.context.internalBackdropRef : null,
			inert: b(!E),
			cutout: J
		}), /*#__PURE__*/ Q(mr, {
			id: I,
			children: /*#__PURE__*/ Q(A, {
				elementsRef: v.context.itemDomElements,
				labelsRef: v.context.itemLabels,
				children: oe
			})
		})]
	});
});
process.env.NODE_ENV !== "production" && (As.displayName = "MenuPositioner");
// ../../node_modules/@base-ui/react/menu/radio-group/MenuRadioGroupContext.mjs
var js = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (js.displayName = "MenuRadioGroupContext");
function Ms() {
	let e = Z.useContext(js);
	if (e === void 0) throw Error(process.env.NODE_ENV === "production" ? an(34) : "Base UI: MenuRadioGroupContext is missing. MenuRadioGroup parts must be placed within <Menu.RadioGroup>.");
	return e;
}
// ../../node_modules/@base-ui/react/menu/radio-group/MenuRadioGroup.mjs
var Ns = /*#__PURE__*/ Z.memo(/*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: r, value: i, defaultValue: a, onValueChange: o, disabled: s = !1, style: c, "aria-labelledby": l, ...u } = e, [d, f] = Z.useState(void 0), [p, m] = Ve({
		controlled: i,
		default: a,
		name: "MenuRadioGroup"
	}), h = nt((e, t) => {
		o?.(e, t), t.isCanceled || m(e);
	}), g = At("div", e, {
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
	return /*#__PURE__*/ Q(ws.Provider, {
		value: f,
		children: /*#__PURE__*/ Q(js.Provider, {
			value: _,
			children: g
		})
	});
}));
process.env.NODE_ENV !== "production" && (Ns.displayName = "MenuRadioGroup");
// ../../node_modules/@base-ui/react/menu/radio-item/MenuRadioItemContext.mjs
var Ps = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (Ps.displayName = "MenuRadioItemContext");
function Fs() {
	let e = Z.useContext(Ps);
	if (e === void 0) throw Error(process.env.NODE_ENV === "production" ? an(35) : "Base UI: MenuRadioItemContext is missing. MenuRadioItem parts must be placed within <Menu.RadioItem>.");
	return e;
}
// ../../node_modules/@base-ui/react/menu/radio-item/MenuRadioItem.mjs
var Is = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: r, id: i, label: a, nativeButton: o = !1, disabled: s = !1, closeOnClick: c = !1, value: l, style: u, ...d } = e, f = v({
		guess: !0,
		label: a
	}), p = ls(!0), m = gr(i), { store: h } = ds(), g = h.useState("isActive", f.index), _ = h.useState("itemProps"), { value: y, setValue: b, disabled: x } = Ms(), S = h.useState("disabled"), C = s || x || S, w = y === l, { getItemProps: T, itemRef: E } = vs({
		closeOnClick: c,
		disabled: C,
		highlighted: g,
		id: m,
		store: h,
		nativeButton: o,
		nodeId: p?.context.nodeId,
		itemMetadata: _s
	}), D = Z.useMemo(() => ({
		disabled: C,
		highlighted: g,
		checked: w
	}), [
		C,
		g,
		w
	]);
	function O(e) {
		let t = gn(On, e.nativeEvent, void 0, { preventUnmountOnClose: _t });
		b(l, t);
	}
	let k = At("div", e, {
		state: D,
		stateAttributesMapping: xs,
		props: [
			_,
			{
				role: "menuitemradio",
				"aria-checked": w,
				onClick: O
			},
			d,
			T
		],
		ref: [
			E,
			t,
			f.ref
		]
	});
	return /*#__PURE__*/ Q(Ps.Provider, {
		value: D,
		children: k
	});
});
process.env.NODE_ENV !== "production" && (Is.displayName = "MenuRadioItem");
// ../../node_modules/@base-ui/react/menu/radio-item-indicator/MenuRadioItemIndicator.mjs
var Ls = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, keepMounted: a = !1, ...o } = e, s = Fs(), c = Z.useRef(null), { transitionStatus: l, mounted: u, setMounted: d } = tr(s.checked);
	_r({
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
	return At("span", e, {
		state: f,
		stateAttributesMapping: xs,
		ref: [t, c],
		props: {
			"aria-hidden": !0,
			...o
		},
		enabled: a || u
	});
});
process.env.NODE_ENV !== "production" && (Ls.displayName = "MenuRadioItemIndicator");
// ../../node_modules/@base-ui/react/menubar/MenubarContext.mjs
var Rs = /*#__PURE__*/ Z.createContext(null);
process.env.NODE_ENV !== "production" && (Rs.displayName = "MenubarContext");
function zs(e) {
	let t = Z.useContext(Rs);
	if (t === null && !e) throw Error(process.env.NODE_ENV === "production" ? an(5) : "Base UI: MenubarContext is missing. Menubar parts must be placed within <Menubar>.");
	return t;
}
// ../../node_modules/@base-ui/react/menu/store/MenuStore.mjs
var Bs = {
	...hn,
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
}, Vs = class extends $n {
	constructor(e, t, n = !1) {
		let r = new Wt(), i = Us(r, t, n, e);
		super(i, Hs(r), Bs), this.unsubscribeParentListener = this.observe("parent", (e) => {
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
function Hs(e) {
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
function Us(e, t, n = !1, r) {
	return {
		...fn(e, t, n),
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
		floatingTreeRoot: new et(),
		floatingNodeId: void 0,
		floatingParentNodeId: null,
		itemProps: ot,
		keyboardEventRelay: void 0,
		closeDelay: 0,
		adaptiveOrigin: void 0,
		...r
	};
}
// ../../node_modules/@base-ui/react/menu/submenu-root/MenuSubmenuRootContext.mjs
var Ws = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (Ws.displayName = "MenuSubmenuRootContext");
function Gs() {
	return Z.useContext(Ws);
}
// ../../node_modules/@base-ui/react/menu/root/MenuRoot.mjs
var Ks = Ut(function(e) {
	let { children: t, open: n, onOpenChange: r, onOpenChangeComplete: i, defaultOpen: a = !1, disabled: o = !1, modal: s, loopFocus: c = !0, orientation: l = "vertical", actionsRef: u, closeParentOnEsc: d = !1, handle: f, triggerId: p, defaultTriggerId: m = null, highlightItemOnHover: h = !0 } = e, g = ps(!0), _ = ds(!0), v = zs(!0), y = Gs(), b = Z.useMemo(() => y && _ ? {
		type: "menu",
		store: _.store
	} : v ? {
		type: "menubar",
		context: v
	} : g && !_ ? {
		type: "context-menu",
		context: g
	} : { type: void 0 }, [
		g,
		_,
		v,
		y
	]), x = en(), C = en(), w = br(), T = b.type === "menu" ? b.store : void 0, D = (n ?? a) && T?.state.transitionStatus === "starting", O = Ze(() => D ? T?.state.instantType : void 0).current, k = qs({
		open: a,
		openProp: n,
		activeTriggerId: m,
		triggerIdProp: p,
		parent: b,
		disabled: o,
		highlightItemOnHover: h,
		modal: b.type === void 0 ? s : void 0,
		rootId: x,
		instantType: O
	}, C, w != null);
	k.useControlledProp("openProp", n), k.useControlledProp("triggerIdProp", p), k.useContextCallback("onOpenChangeComplete", i);
	let A = k.useState("floatingTreeRoot"), j = Cn(A), M = k.useState("open"), N = k.useState("activeTriggerElement"), P = k.useState("positionerElement"), F = k.useState("hoverEnabled"), I = k.useState("disabled"), L = k.useState("lastOpenChangeReason"), R = k.useState("parent"), z = k.useState("activeIndex"), ee = k.useState("payload"), B = k.useState("floatingParentNodeId"), V = Z.useRef(null), H = Z.useRef(R.type !== "context-menu"), U = ln(), te = Z.useRef(!0), W = ln(), G = B != null;
	process.env.NODE_ENV !== "production" && R.type !== void 0 && s !== void 0 && console.warn("Base UI: The `modal` prop is not supported on nested menus. It will be ignored.");
	let { openMethod: ne, triggerProps: re } = se(M);
	k.useSyncedValues({
		disabled: o,
		highlightItemOnHover: h,
		modal: R.type === void 0 ? s : void 0,
		openMethod: ne,
		rootId: x
	}), Fn(k);
	let { forceUnmount: K, transitionStatus: q } = xn(M, k, () => {
		k.set("allowMouseEnter", !1);
	}, D), ie = tn(k.context.popupRef);
	Z.useEffect(() => {
		if (O === void 0) return;
		let e = () => {
			k.state.instantType === O && k.set("instantType", void 0);
		};
		if (!M) {
			e();
			return;
		}
		if (q !== void 0) return;
		if (k.context.popupRef.current == null) {
			e();
			return;
		}
		let t = new AbortController();
		return ie(e, t.signal), () => {
			t.abort();
		};
	}, [
		O,
		M,
		q,
		ie,
		k
	]), it(() => {
		g && !_ ? k.update({
			parent: {
				type: "context-menu",
				context: g
			},
			floatingNodeId: j,
			floatingParentNodeId: w
		}) : _ && k.update({
			floatingNodeId: j,
			floatingParentNodeId: w
		});
	}, [
		g,
		_,
		j,
		w,
		k
	]), Z.useEffect(() => {
		M || (V.current = null), R.type === "context-menu" && (M ? U.start(500, () => {
			H.current = !0;
		}) : (U.clear(), H.current = !1));
	}, [
		U,
		M,
		R.type
	]), it(() => {
		!M && !F && k.set("hoverEnabled", !0);
	}, [
		M,
		F,
		k
	]);
	let ae = nt((e, t) => {
		let n = t.reason;
		if (!e && !k.select("open") || M === e && t.trigger === N && L === n) return;
		let i = lr(t);
		if (!e && t.trigger == null && (t.trigger = N ?? void 0), r?.(e, t), t.isCanceled) return;
		k.state.floatingRootContext.dispatchOpenChange(e, t);
		let a = t.event;
		if (e === !1 && a?.type === "click" && a.pointerType === "touch" && !te.current) return;
		e && n === "trigger-focus" ? (te.current = !1, W.start(300, () => {
			te.current = !0;
		})) : (te.current = !0, W.clear());
		let o = (n === "trigger-press" || n === "item-press") && a.detail === 0, s = !e && (n === "escape-key" || n == null);
		V.current = t.event;
		let c = ar(k.state, e, t.trigger, i());
		c.openChangeReason = n, c.instantType = R.type === "menubar" && (n === "trigger-focus" || n === "focus-out" || n === "trigger-hover" || n === "list-navigation" || n === "sibling-open") ? "group" : o || s ? o ? "click" : "dismiss" : void 0, k.update(c);
	}), oe = An({
		popupStore: k,
		floatingRootContext: k.state.floatingRootContext,
		floatingId: C,
		nested: w != null,
		onOpenChange: ae
	}), J = oe.context.events;
	it(() => {
		let e = ({ open: e, eventDetails: t }) => ae(e, t);
		return J.on("setOpen", e), () => {
			J?.off("setOpen", e);
		};
	}, [J, ae]);
	let ce = Z.useCallback(() => {
		k.setOpen(!1, gn(Yn));
	}, [k]);
	Z.useImperativeHandle(u, () => ({
		unmount: K,
		close: ce
	}), [K, ce]);
	let le;
	R.type === "context-menu" && (le = R.context), Z.useImperativeHandle(le?.positionerRef, () => P, [P]), Z.useImperativeHandle(le?.actionsRef, () => ({ setOpen: ae }), [ae]);
	let ue = vn(oe, {
		enabled: !I,
		bubbles: { escapeKey: d && R.type === "menu" },
		outsidePress() {
			return R.type !== "context-menu" || V.current?.type === "contextmenu" || H.current;
		},
		externalTree: G ? A : void 0
	}), de = cn(), fe = Z.useCallback((e) => {
		k.select("activeIndex") !== e && k.set("activeIndex", e);
	}, [k]), pe = E(oe, {
		enabled: !I,
		listRef: k.context.itemDomElements,
		activeIndex: z,
		nested: R.type !== void 0,
		loopFocus: c,
		orientation: l,
		parentOrientation: R.type === "menubar" ? R.context.orientation : void 0,
		rtl: de === "rtl",
		disabledIndices: Ht,
		onNavigate: fe,
		openOnArrowKeyDown: R.type !== "context-menu",
		externalTree: G ? A : void 0,
		focusItemOnHover: h
	}), me = Z.useCallback((e) => {
		k.context.typingRef.current = e;
	}, [k]), he = S(oe, {
		enabled: !I,
		listRef: k.context.itemLabels,
		elementsRef: k.context.itemDomElements,
		activeIndex: z,
		resetMs: 500,
		onMatch: (e) => {
			M && e !== z && k.set("activeIndex", e);
		},
		onTyping: me
	}), ge = Z.useMemo(() => {
		let e = mt(he.reference, pe.reference, ue.reference, { onMouseMove() {
			k.set("allowMouseEnter", !0);
		} }, re);
		return e["aria-haspopup"] = "menu", e["aria-expanded"] = M, e;
	}, [
		k,
		he.reference,
		pe.reference,
		ue.reference,
		re,
		M
	]), _e = Z.useMemo(() => {
		let e = mt(pe.trigger, ue.trigger, re);
		return e["aria-haspopup"] = "menu", e["aria-expanded"] = !1, e;
	}, [
		pe.trigger,
		ue.trigger,
		re
	]);
	Ze(() => (k.update({ inactiveTriggerProps: _e }), null));
	let ve = Z.useMemo(() => mt(Ue, {
		id: C,
		role: "menu",
		"aria-orientation": l === "horizontal" ? "horizontal" : void 0,
		"aria-labelledby": N?.id,
		onMouseMove() {
			k.set("allowMouseEnter", !0), R.type === "menu" && k.set("hoverEnabled", !1);
		},
		onClick() {
			k.select("hoverEnabled") && k.set("hoverEnabled", !1);
		},
		onKeyDown(e) {
			let t = k.select("keyboardEventRelay");
			t && !e.isPropagationStopped() && t(e);
		}
	}, he.floating, pe.floating, ue.floating), [
		N,
		C,
		l,
		R.type,
		k,
		he.floating,
		pe.floating,
		ue.floating
	]), ye = pe.item ?? ot;
	Qn(k, {
		floatingRootContext: oe,
		activeTriggerProps: ge,
		inactiveTriggerProps: _e,
		popupProps: ve,
		itemProps: ye
	});
	let be = Z.useMemo(() => ({
		store: k,
		parent: b
	}), [k, b]), xe = /*#__PURE__*/ $(us.Provider, {
		value: be,
		children: [f && /*#__PURE__*/ Q(jn, {
			handle: f,
			store: k
		}), typeof t == "function" ? t({ payload: ee }) : t]
	});
	return R.type === void 0 || R.type === "context-menu" ? /*#__PURE__*/ Q(Cr, {
		externalTree: A,
		children: xe
	}) : xe;
});
process.env.NODE_ENV !== "production" && (Ks.displayName = "MenuRoot");
function qs(e, t, n) {
	return Ze(() => new Vs(e, t, n)).current;
}
// ../../node_modules/@base-ui/react/menu/submenu-root/MenuSubmenuRoot.mjs
function Js(e) {
	let t = ds().store, n = Z.useMemo(() => ({ parentMenu: t }), [t]);
	return /*#__PURE__*/ Q(Ws.Provider, {
		value: n,
		children: /*#__PURE__*/ Q(Ks, { ...e })
	});
}
// ../../node_modules/@base-ui/react/internals/composite/item/useCompositeItem.mjs
function Ys(e = {}) {
	let { highlightItemOnHover: t, highlightedIndex: n, onHighlightedIndexChange: r } = Ft(), { ref: i, index: a } = v(e), o = n === a, s = Z.useRef(null), c = Tr(i, s);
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
function Xs(e) {
	let { render: t, className: n, style: r, state: i = ot, props: a = Ht, refs: o = Ht, metadata: s, stateAttributesMapping: c, tag: l = "div", ...u } = e, { compositeProps: d, compositeRef: f } = Ys({ metadata: s });
	return At(l, e, {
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
function Zs(e) {
	if ($e(e) && e.hasAttribute("data-rootownerid")) return e.getAttribute("data-rootownerid");
	if (!sn(e)) return Zs(Dt(e));
}
// ../../node_modules/@base-ui/react/utils/popups/useTriggerFocusGuards.mjs
function Qs(e, t) {
	let n = Z.useRef(null);
	function r(t) {
		fi.flushSync(() => {
			e.setOpen(!1, gn(bn, t.nativeEvent, t.currentTarget));
		}), Jt(n.current)?.focus();
	}
	function i(n) {
		let r = e.select("positionerElement");
		if (r && Or(n, r)) e.context.beforeContentFocusGuardRef.current?.focus();
		else {
			fi.flushSync(() => {
				e.setOpen(!1, gn(bn, n.nativeEvent, n.currentTarget));
			});
			let i = Ot(e.context.triggerFocusTargetRef.current || t.current);
			for (; i !== null && yr(r, i);) {
				let e = i;
				if (i = ct(i), i === e) break;
			}
			i?.focus();
		}
	}
	return {
		preFocusGuardRef: n,
		handlePreFocusGuardFocus: r,
		handleFocusTargetFocus: i
	};
}
// ../../node_modules/@base-ui/react/utils/useMixedToggleClickHandler.mjs
function $s(e) {
	let { enabled: t = !0, mouseDownAction: n, open: r } = e, i = Z.useRef(!1);
	return Z.useMemo(() => t ? {
		onMouseDown: (e) => {
			(n === "open" && !r || n === "close" && r) && (i.current = !0, Rn(e.currentTarget).addEventListener("click", () => {
				i.current = !1;
			}, { once: !0 }));
		},
		onClick: (e) => {
			i.current && (i.current = !1, e.preventBaseUIHandler());
		}
	} : ot, [
		t,
		n,
		r
	]);
}
// ../../node_modules/@base-ui/react/menu/trigger/MenuTrigger.mjs
var ec = st(function(e, t) {
	let { render: n, className: r, style: i, disabled: a = !1, nativeButton: o = !0, id: s, openOnHover: c, delay: l = 100, closeDelay: u = 0, handle: d, payload: p, ...m } = e, h = ds(!0), g = pn(d) ?? h?.store;
	if (!g) throw Error(process.env.NODE_ENV === "production" ? an(85) : "Base UI: <Menu.Trigger> must be either used within a <Menu.Root> component or provided with a handle.");
	let _ = gr(s), v = g.useState("isTriggerActive", _), y = g.useState("floatingRootContext"), b = g.useState("isOpenedByTrigger", _), x = g.useState("triggerPopupId", _), S = Z.useRef(null), C = nc(), w = Ft(!0), T = Qt(), E = Z.useMemo(() => T ?? new et(), [T]), D = Cn(E), O = br(), { registerTrigger: k, isMountedByThisTrigger: A } = Gn(_, S, g, {
		payload: p,
		closeDelay: u,
		parent: C,
		floatingTreeRoot: E,
		floatingNodeId: D,
		floatingParentNodeId: O,
		keyboardEventRelay: w?.relayKeyboardEvent
	}), j = C.type === "menubar", M = g.useState("disabled"), N = a || M || j && C.context.disabled, { getButtonProps: P, buttonRef: F } = Vn({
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
	let I = Z.useRef(null), L = ln(), R = nt((e) => {
		if (!I.current) return;
		L.clear(), g.context.allowMouseUpTriggerRef.current = !1;
		let t = e.target;
		yr(I.current, t) || yr(g.select("positionerElement"), t) || t === I.current || t != null && Zs(t) === g.select("rootId") || ce(e, I.current) || E.events.emit("close", {
			domEvent: e,
			reason: We
		});
	});
	Z.useEffect(() => {
		b && g.select("lastOpenChangeReason") === "trigger-hover" && Rn(I.current).addEventListener("mouseup", R, { once: !0 });
	}, [
		b,
		R,
		g
	]);
	let z = j && C.context.hasSubmenuOpen, ee = St(y, {
		enabled: (c ?? z) && !N && (!j || z && !A),
		handleClose: lt({ blockPointerEvents: !j }),
		mouseOnly: !0,
		move: !1,
		restMs: C.type === void 0 ? l : void 0,
		delay: { close: u },
		triggerElementRef: S,
		externalTree: E,
		isActiveTrigger: v,
		isClosing: () => g.select("transitionStatus") === "ending"
	}), B = tc(b, g.select("lastOpenChangeReason")), V = f(y, {
		enabled: !N,
		event: b && j ? "click" : "mousedown",
		toggle: !0,
		ignoreMouse: !1,
		stickIfOpen: C.type === void 0 && B
	}), H = yt(y, { enabled: !N && z }), U = $s({
		open: b,
		enabled: j,
		mouseDownAction: "open"
	}), te = Z.useMemo(() => mt(H.reference, V.reference), [H.reference, V.reference]), W = g.useState("triggerProps", A), { preFocusGuardRef: G, handlePreFocusGuardFocus: ne, handleFocusTargetFocus: re } = Qs(g, S), K = {
		disabled: N,
		open: b
	}, q = [
		I,
		t,
		F,
		k,
		S
	], ie = [
		te,
		ee ?? ot,
		W,
		{
			"aria-haspopup": "menu",
			"aria-controls": x,
			id: _,
			onMouseDown: (e) => {
				g.select("open") || (L.start(200, () => {
					g.context.allowMouseUpTriggerRef.current = !0;
				}), Rn(e.currentTarget).addEventListener("mouseup", R, { once: !0 }));
			}
		},
		j ? { role: "menuitem" } : {},
		U,
		m,
		P
	], ae = At("button", e, {
		enabled: !j,
		stateAttributesMapping: Tn,
		state: K,
		ref: q,
		props: ie
	});
	return j ? /*#__PURE__*/ Q(Xs, {
		tag: "button",
		render: n,
		className: r,
		style: i,
		state: K,
		refs: q,
		props: ie,
		stateAttributesMapping: Tn
	}) : b ? /*#__PURE__*/ $(Z.Fragment, { children: [
		/*#__PURE__*/ Q(_n, {
			ref: G,
			onFocus: ne
		}, `${_}-pre-focus-guard`),
		/*#__PURE__*/ Q(Z.Fragment, { children: ae }, _),
		/*#__PURE__*/ Q(_n, {
			ref: g.context.triggerFocusTargetRef,
			onFocus: re
		}, `${_}-post-focus-guard`)
	] }) : /*#__PURE__*/ Q(Z.Fragment, { children: ae }, _);
});
process.env.NODE_ENV !== "production" && (ec.displayName = "MenuTrigger");
function tc(e, t) {
	let n = ln(), [r, i] = Z.useState(!1);
	return it(() => {
		e && t === "trigger-hover" ? (i(!0), n.start(500, () => {
			i(!1);
		})) : e || (n.clear(), i(!1));
	}, [
		e,
		t,
		n
	]), r;
}
function nc() {
	let e = zs(!0);
	return Z.useMemo(() => e ? {
		type: "menubar",
		context: e
	} : { type: void 0 }, [e]);
}
// ../../node_modules/@base-ui/react/menu/submenu-trigger/MenuSubmenuTrigger.mjs
var rc = { "aria-expanded": void 0 }, ic = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, label: a, id: o, nativeButton: s = !1, openOnHover: c = !0, delay: l = 100, closeDelay: u = 0, disabled: d = !1, ...p } = e, m = Gs();
	if (!m?.parentMenu) throw Error(process.env.NODE_ENV === "production" ? an(37) : "Base UI: <Menu.SubmenuTrigger> must be placed in <Menu.SubmenuRoot>.");
	let h = v({
		guess: !0,
		label: a
	}), g = ls(), { store: _ } = ds(), y = gr(o), b = _.useState("open"), x = _.useState("floatingRootContext"), S = _.useState("floatingTreeRoot"), C = _.useState("triggerPopupId", y), w = ur(y, _), T = nt((e) => {
		w(e), e !== null && _.select("open") && _.select("activeTriggerId") == null && _.update({
			activeTriggerId: y ?? null,
			activeTriggerElement: e,
			closeDelay: u
		});
	}), E = Z.useRef(null), D = Z.useCallback((e) => {
		E.current = e, _.set("activeTriggerElement", e);
	}, [_]);
	it(() => (T(E.current), () => T(null)), [
		T,
		y,
		_
	]), _.useSyncedValue("closeDelay", u);
	let O = m.parentMenu, k = _.useState("disabled"), A = O.useState("disabled"), j = d || k || A;
	process.env.NODE_ENV !== "production" && Z.useEffect(() => {
		let e = E.current;
		if (e && ve(e) && !j) {
			let e = Lt.captureOwnerStack?.() || "";
			Tt(`A disabled element was detected on <Menu.SubmenuTrigger>. To properly disable the trigger, use the \`disabled\` prop on the component instead of setting it on the rendered element.${e}`);
		}
	});
	let M = O.useState("itemProps"), N = O.useState("isActive", h.index), P = Z.useMemo(() => ({
		type: "submenu-trigger",
		setActive() {
			O.select("highlightItemOnHover") && O.set("activeIndex", h.index);
		}
	}), [O, h.index]), { getItemProps: F, itemRef: I } = vs({
		closeOnClick: !1,
		disabled: j,
		highlighted: N,
		id: y,
		store: _,
		typingRef: O.context.typingRef,
		nativeButton: s,
		itemMetadata: P,
		nodeId: g?.context.nodeId
	}), L = _.useState("hoverEnabled"), R = St(x, {
		enabled: L && c && !j,
		handleClose: lt({ blockPointerEvents: !0 }),
		mouseOnly: !0,
		move: !0,
		restMs: l,
		delay: {
			open: l,
			close: u
		},
		shouldOpen: l > 0 ? () => O.select("allowMouseEnter") : void 0,
		triggerElementRef: E,
		externalTree: S,
		isClosing: () => _.select("transitionStatus") === "ending",
		guardStaleOpen: !0
	}), z = f(x, {
		enabled: !j,
		event: "mousedown",
		toggle: !c,
		ignoreMouse: c,
		stickIfOpen: !1
	}).reference ?? ot, ee = _.useState("triggerProps", !0);
	delete ee.id;
	let B = {
		disabled: j,
		highlighted: N,
		open: b
	}, V = _.useState("openMethod"), H = _.useState("lastOpenChangeReason") === "list-navigation" || V === "keyboard";
	return At("div", e, {
		state: B,
		stateAttributesMapping: Un,
		props: [
			z,
			R,
			ee,
			M,
			b && H && Rt ? rc : void 0,
			{
				"aria-controls": C,
				tabIndex: b || N ? 0 : -1,
				onBlur() {
					N && O.set("activeIndex", null);
				}
			},
			p,
			F
		],
		ref: [
			t,
			h.ref,
			I,
			T,
			D
		]
	});
});
process.env.NODE_ENV !== "production" && (ic.displayName = "MenuSubmenuTrigger");
// ../ui-foundation/src/lib/adopted/ActionMenu.tsx
function ac({ options: e, disabled: t, container: n, owner: r, selectionMode: i }) {
	return e.map((e, a) => {
		let o = /* @__PURE__ */ $(di, { children: [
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
		] }), s = {
			disabled: t || e.disabled,
			className: "pc-action-menu-item",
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
		}, c = i === "single" && e.selected !== void 0 ? /* @__PURE__ */ $(Is, {
			disabled: s.disabled,
			className: s.className,
			"data-variant": e.theme,
			"data-theme": e.theme,
			"data-selected": e.selected ? "true" : void 0,
			nativeButton: !0,
			render: s.render,
			value: e.id ?? String(a),
			closeOnClick: e.closeOnSelect ?? !0,
			children: [/* @__PURE__ */ Q("span", {
				"data-pc-ui": "",
				className: "pc-action-menu-check",
				children: /* @__PURE__ */ Q(Ls, { children: /* @__PURE__ */ Q(kn, {
					strokeWidth: ut,
					size: 16,
					"aria-hidden": "true"
				}) })
			}), o]
		}) : e.selected === void 0 ? /* @__PURE__ */ Q(Ts, {
			...s,
			closeOnClick: e.closeOnSelect ?? !0,
			children: o
		}) : /* @__PURE__ */ $(Ss, {
			...s,
			checked: e.selected,
			closeOnClick: e.closeOnSelect ?? !0,
			children: [/* @__PURE__ */ Q("span", {
				"data-pc-ui": "",
				className: "pc-action-menu-check",
				children: /* @__PURE__ */ Q(Cs, { children: /* @__PURE__ */ Q(kn, {
					strokeWidth: ut,
					size: 16,
					"aria-hidden": "true"
				}) })
			}), o]
		}), l = (e) => {
			let a = /* @__PURE__ */ Q(ac, {
				options: e,
				disabled: t,
				container: n,
				owner: r,
				selectionMode: i
			});
			return i === "single" ? /* @__PURE__ */ Q(Ns, {
				value: e.find((e) => e.selected)?.id ?? "",
				children: a
			}) : a;
		};
		return /* @__PURE__ */ $(qr, { children: [
			a > 0 && e.separatorBefore && /* @__PURE__ */ Q(Ci, {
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
				children: [e.renderSubmenu || e.children?.length ? /* @__PURE__ */ $(Js, { children: [/* @__PURE__ */ $(ic, {
					...s,
					children: [o, /* @__PURE__ */ Q(pr, {
						"data-pc-ui": "",
						strokeWidth: ut,
						"aria-hidden": "true",
						className: "pc-action-menu-chevron"
					})]
				}), /* @__PURE__ */ Q(ks, {
					container: n ?? void 0,
					children: /* @__PURE__ */ Q(As, {
						"data-pc-ui": "",
						className: "pc-action-menu-positioner",
						sideOffset: 4,
						alignOffset: -4,
						collisionBoundary: n ?? "clipping-ancestors",
						collisionPadding: 8,
						children: /* @__PURE__ */ Q(Es, {
							"data-pc-ui": "",
							"data-pc-menu-owner": r,
							className: "pc-action-menu pc-popup-motion pc-inverted-menu",
							"aria-label": typeof e.label == "string" ? e.label : void 0,
							children: e.renderSubmenu ? e.renderSubmenu(l) : l(e.children ?? [])
						})
					})
				})] }) : c, e.trailingAction && /* @__PURE__ */ Q(Ts, {
					className: "pc-action-menu-item pc-action-menu-trailing-action",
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
		] }, e.id ?? a);
	});
}
function oc({ id: e, options: t = [], header: n, selectionMode: r, trigger: i, onOpenChange: a, isOpen: o, disabled: s, align: c = "start", widthMode: l = "content", lockPlacementWhileOpen: u, labelledBy: d, className: f, anchorRef: p, usePortal: m = !1, portalContainer: h, focusOnOpen: g = !1, onRequestClose: _, theme: v, side: y }) {
	let b = on(), x = wr(), S = h ?? x, C = si(null), w = ti((e) => {
		C.current = e;
	}, []), T = si(null), [E, D] = ci(null), O = ti((e) => {
		T.current = e, D(e?.parentElement ?? null);
	}, []), k = si(null), A = si(null), j = ii(), M = si(!1), N = si(!1);
	ri(() => {
		M.current = !1, o || (N.current = !1);
	}, [o]);
	let [P, F] = ci(null), I = ti(() => {
		M.current || (M.current = !0, a?.(!1), _?.());
	}, [a, _]), L = Et(o, I) && t.length > 0, R = xe({
		open: L,
		onClose: _,
		anchorRef: p,
		popup: k,
		container: S,
		usePortal: m,
		menuOwner: j
	}), z = ti(() => p?.current ?? C.current ?? T.current?.parentElement ?? null, [p]), { side: ee, resolveAnchor: B } = Ce({
		open: L && u === !0,
		anchor: z,
		popup: P,
		boundary: m ? S : null,
		lockPlacement: u
	}), V = ti((e) => {
		k.current = e, F(e);
	}, []);
	return ri(() => {
		if (!L) return;
		let e = z()?.ownerDocument, t = z(), n = e?.activeElement;
		n instanceof HTMLElement && t?.contains(n) && n.matches("button,[role=button]") ? A.current = n : t?.matches("button,[role=button]") ? A.current = t : A.current = t?.querySelector("button[aria-haspopup]") ?? (n instanceof HTMLElement ? n : null);
	}, [
		L,
		g,
		z
	]), /* @__PURE__ */ $(Ks, {
		open: L,
		modal: !1,
		onOpenChange: (e, t) => {
			(i || t.reason !== "sibling-open") && (e ? a?.(!0) : t.reason === "outside-press" && t.event.target instanceof Node && z()?.contains(t.event.target) || I());
		},
		children: [
			i && /* @__PURE__ */ Q(ec, {
				ref: w,
				render: i
			}),
			/* @__PURE__ */ Q("span", {
				"data-pc-ui": "",
				ref: O,
				style: { display: "contents" }
			}),
			/* @__PURE__ */ Q(ks, {
				container: m ? S ?? b ?? void 0 : T,
				children: /* @__PURE__ */ Q(As, {
					"data-pc-ui": "",
					anchor: u ? B : z,
					side: y ?? (u ? ee : "bottom"),
					align: c,
					sideOffset: 4,
					collisionPadding: 8,
					collisionBoundary: S ?? "clipping-ancestors",
					collisionAvoidance: !u || y ? {
						side: "flip",
						align: "shift",
						fallbackAxisSide: "end"
					} : {
						side: "none",
						align: "shift",
						fallbackAxisSide: "none"
					},
					positionMethod: m && !S ? "fixed" : "absolute",
					className: "pc-action-menu-positioner",
					children: /* @__PURE__ */ $(Es, {
						"data-pc-ui": "",
						ref: V,
						id: e,
						"aria-labelledby": d,
						"data-dropdown-menu-owner": d,
						"data-pc-menu-owner": j,
						"data-theme": v,
						onFocus: (e) => {
							g && !N.current && (N.current = !0, e.target === e.currentTarget && e.currentTarget.querySelector("[role^=\"menuitem\"]:not([data-disabled])")?.focus());
						},
						finalFocus: () => {
							let e = k.current, t = e?.ownerDocument.activeElement;
							if (t instanceof HTMLElement && t !== e?.ownerDocument.body && t !== A.current && !e?.contains(t)) return !1;
							let n = A.current;
							return n?.isConnected && !n.closest("[hidden], [inert]") ? n : !1;
						},
						onPointerDownCapture: R,
						onKeyDownCapture: R,
						className: X("pc-action-menu pc-popup-motion pc-inverted-menu", l === "anchor" ? "w-[var(--anchor-width)]" : "min-w-[min(max(12rem,var(--anchor-width)),var(--available-width))]", f),
						children: [n && /* @__PURE__ */ $(di, { children: [/* @__PURE__ */ Q("div", {
							"data-pc-ui": "",
							className: "pc-action-menu-heading",
							children: n
						}), /* @__PURE__ */ Q(Ci, {
							"data-pc-ui": "",
							className: "pc-action-menu-separator"
						})] }), r === "single" ? /* @__PURE__ */ Q(Ns, {
							value: t.find((e) => e.selected)?.id ?? "",
							children: /* @__PURE__ */ Q(ac, {
								options: t,
								disabled: s,
								container: S ?? (m ? b : E),
								owner: j,
								selectionMode: "single"
							})
						}) : /* @__PURE__ */ Q(ac, {
							options: t,
							disabled: s,
							container: S ?? (m ? b : E),
							owner: j
						})]
					})
				})
			})
		]
	});
}
// ../ui-foundation/src/lib/DropdownListItem.tsx
var sc = Y("absolute end-1 top-1/2 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-[var(--pc-radius-lg)]", "cursor-pointer text-[var(--pc-color-foreground-muted)]", "hover:[background:var(--pc-color-dropdown-item-action-background-hover,var(--pc-color-dropdown-item-background-hover,var(--pc-color-depth-2)))] hover:text-[var(--pc-resolved-theme-foreground)]", "active:[background:var(--pc-color-dropdown-item-action-background-active,var(--pc-color-dropdown-item-background-active,var(--pc-color-depth-2)))] active:text-[var(--pc-resolved-theme-foreground)]", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--pc-resolved-theme-foreground)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--pc-resolved-theme-surface)]", "forced-colors:focus-visible:outline-solid forced-colors:focus-visible:outline-2 forced-colors:focus-visible:outline-offset-2 forced-colors:focus-visible:outline-[CanvasText]", "disabled:cursor-not-allowed disabled:text-[var(--pc-color-foreground-muted)]"), cc = Qr(function({ wrapperAs: e = "div", wrapperId: t, wrapperRole: n, wrapperAriaSelected: r, wrapperAriaDisabled: i, label: a, description: o, leading: s, trailing: c, selected: l = !1, highlighted: u = !1, disabled: d = !1, suppressDisabledCursor: f = !1, theme: p, role: m, ariaSelected: h, onClick: g, onMouseEnter: _, trailingAction: v }, y) {
	let b = e, x = Yt(p), S = Yt(v?.theme ?? p), C = X(le, v ? "pe-10" : void 0, !l && u ? "[background:var(--pc-color-dropdown-item-background-hover,var(--pc-color-depth-2))]" : void 0, f ? "disabled:cursor-default" : void 0);
	return Zr(b, {
		"data-pc-ui": "",
		id: t,
		role: n,
		"aria-selected": r,
		"aria-disabled": i,
		className: J
	}, /* @__PURE__ */ $(di, { children: [/* @__PURE__ */ Q("button", {
		"data-pc-ui": "",
		ref: y,
		type: "button",
		role: m,
		"aria-selected": h,
		disabled: d,
		"data-theme": x,
		"data-selected": l ? "true" : void 0,
		"data-disabled": d ? "true" : void 0,
		className: C,
		onClick: g,
		onMouseEnter: _,
		children: /* @__PURE__ */ Q(oe, {
			leading: s,
			label: a,
			description: o,
			trailing: c
		})
	}), v ? /* @__PURE__ */ Q("button", {
		"data-pc-ui": "",
		type: "button",
		role: v.role,
		"aria-label": v.ariaLabel,
		disabled: d || v.disabled,
		"data-theme": S,
		"data-disabled": d || v.disabled ? "true" : void 0,
		className: sc,
		onClick: v.onClick,
		children: /* @__PURE__ */ Q("span", {
			"data-pc-ui": "",
			className: "flex h-4 w-4 items-center justify-center",
			children: v.icon
		})
	}) : null] }));
});
// ../ui-foundation/src/lib/adopted/AnchoredOverlay.tsx
function lc({ open: e, onClose: t, anchorRef: n, portalContainer: r, usePortal: i = !1, align: a, side: o, widthMode: s, lockPlacementWhileOpen: c, id: l, role: u, labelledBy: d, initialFocus: f = !1, theme: p, className: m, onKeyDown: h, children: g }) {
	let _ = Kt(), v = e && _;
	ri(() => {
		e && !_ && t?.();
	}, [
		e,
		_,
		t
	]);
	let y = on(), b = wr(), x = r ?? b, S = si(null), C = si(null), [w, T] = ci(null), E = xe({
		open: v,
		onClose: t,
		anchorRef: n,
		popup: C,
		container: x,
		usePortal: i
	}), D = ti(() => n?.current ?? S.current?.parentElement, [n]), { side: O, resolveAnchor: k } = Ce({
		open: v,
		anchor: D,
		popup: w,
		boundary: i ? x : null,
		lockPlacement: c
	}), A = ti((e) => {
		C.current = e, T(e);
	}, []), j = /* @__PURE__ */ Q(_e, {
		"data-pc-ui": "",
		anchor: k,
		side: o ?? O,
		collisionAvoidance: o ? {
			side: "flip",
			align: "shift",
			fallbackAxisSide: "end"
		} : {
			side: "none",
			align: "shift",
			fallbackAxisSide: "none"
		},
		align: a,
		sideOffset: 8,
		collisionPadding: 12,
		collisionBoundary: x ?? "clipping-ancestors",
		positionMethod: i && !x ? "fixed" : "absolute",
		className: "z-[2200] isolate",
		children: /* @__PURE__ */ Q(re, {
			"data-pc-ui": "",
			ref: A,
			id: l,
			role: u,
			"aria-labelledby": d,
			"data-dropdown-menu-owner": d,
			"data-theme": p,
			initialFocus: f,
			finalFocus: !0,
			onKeyDown: h,
			onPointerDownCapture: E,
			onMouseDownCapture: E,
			onTouchStartCapture: E,
			onKeyDownCapture: E,
			className: X("max-h-[var(--available-height)] max-w-[var(--available-width)]", s === "anchor" ? "w-[var(--anchor-width)] min-w-0" : "min-w-[min(max(12rem,var(--anchor-width)),var(--available-width))]", m),
			children: g
		})
	});
	return /* @__PURE__ */ $(q, {
		open: v,
		modal: !1,
		onOpenChange: (e, r) => {
			if (e) return;
			let i = r.event.target;
			r.reason === "outside-press" && i instanceof Node && n?.current?.contains(i) || t?.();
		},
		children: [/* @__PURE__ */ Q("span", {
			"data-pc-ui": "",
			ref: S,
			style: { display: "contents" }
		}), /* @__PURE__ */ Q(Pe, {
			"data-pc-ui": "",
			container: i ? x ?? y ?? void 0 : S,
			children: j
		})]
	});
}
// ../ui-foundation/src/lib/DropdownMenu.tsx
function uc(e) {
	return e.renderContent === void 0 && (e.menuRole ?? "menu") === "menu" ? /* @__PURE__ */ Q(oc, { ...e }) : /* @__PURE__ */ Q(dc, { ...e });
}
function dc({ id: e, options: t = [], renderContent: n, isOpen: r, theme: i, disabled: a = !1, align: o = "start", side: s, widthMode: c = "content", lockPlacementWhileOpen: l = !1, menuRole: u = "menu", labelledBy: d, className: f, anchorRef: p, usePortal: m = !1, portalContainer: h = null, focusOnOpen: g = !1, onRequestClose: _ }) {
	let v = si([]), y = n !== void 0, b = si({
		value: "",
		time: 0
	}), x = si(null), S = si(void 0);
	ri(() => () => {
		S.current !== void 0 && cancelAnimationFrame(S.current);
	}, []);
	let C = ti(() => v.current.flatMap((e) => e?.parentElement ? Array.from(e.parentElement.querySelectorAll("button")).filter((e) => !e.disabled) : []), []);
	ri(() => {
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
	return /* @__PURE__ */ Q(lc, {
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
		theme: Yt(i),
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
		className: X(ye, f),
		children: w ?? t.map((e, t) => {
			let n = e.trailingAction, r = e.id ?? String(t);
			return /* @__PURE__ */ Q(cc, {
				ref: (e) => {
					v.current[t] = e;
				},
				wrapperRole: "none",
				label: e.label,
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
// ../ui-foundation/src/lib/DropdownSearchInput.tsx
var fc = Qr(function({ value: e, onChange: t, onKeyDown: n, placeholder: r, ariaLabel: a, disabled: o = !1 }, s) {
	let c = si(null);
	return /* @__PURE__ */ $("div", {
		"data-pc-ui": "",
		className: "flex items-center gap-1 border-b border-[var(--pc-color-border-weakest)] px-1 py-2",
		children: [/* @__PURE__ */ Q("input", {
			"data-pc-ui": "",
			ref: (e) => {
				c.current = e, Me(s, e);
			},
			type: "text",
			autoComplete: "off",
			value: e,
			onChange: (e) => {
				t(e.currentTarget.value);
			},
			onKeyDown: n,
			className: we,
			placeholder: r,
			"aria-label": a,
			disabled: o
		}), e && !o && /* @__PURE__ */ Q(O, {
			label: `Clear ${a}`,
			onClear: () => {
				i(c.current);
			}
		})]
	});
});
fc.displayName = "DropdownSearchInput";
// ../ui-foundation/src/lib/icons/MinusIcon.tsx
function pc({ className: e, strokeWidth: t = ut }) {
	return /* @__PURE__ */ Q(Wn, {
		"data-pc-ui": "",
		size: 20,
		"aria-hidden": "true",
		focusable: "false",
		className: e,
		strokeWidth: t
	});
}
// ../ui-foundation/src/lib/icons/PlusIcon.tsx
function mc({ className: e, strokeWidth: t = ut }) {
	return /* @__PURE__ */ Q(Zn, {
		"data-pc-ui": "",
		size: 20,
		"aria-hidden": "true",
		focusable: "false",
		className: e,
		strokeWidth: t
	});
}
// ../ui-foundation/src/lib/FieldGroup.tsx
var hc = {
	error: T.error,
	helper: T.helper,
	darkErrorTone: W.message.darkErrorTone,
	darkHelperTone: W.message.darkHelperTone
}, gc = (e) => e != null && typeof e != "boolean", _c = "input:not([disabled]):not([type=\"hidden\"]),textarea:not([disabled]),select:not([disabled]),button:not([disabled]),[tabindex]:not([tabindex=\"-1\"]),[contenteditable=\"true\"]", vc = (e) => e ? Array.from(e.querySelectorAll(_c)).filter((e) => e.getAttribute("aria-disabled") !== "true") : [], yc = ({ clientX: e, clientY: t }, n) => {
	let r = Math.min(Math.max(e, n.left), n.right), i = Math.min(Math.max(t, n.top), n.bottom), a = e - r, o = t - i;
	return a * a + o * o;
}, bc = (e, t) => e.reduce((e, n) => {
	let r = yc(t, n.getBoundingClientRect());
	return r < e.distance ? {
		control: n,
		distance: r
	} : e;
}, {
	control: void 0,
	distance: Infinity
}).control, xc = ({ label: e, children: t, helperText: n, error: r, disabled: i = !1, readOnly: a = !1, required: o = !1, hideChildLabels: s = !0, reserveMessageSpace: c = !0, reserveChildMessageSpace: l = !1, suppressChildMessages: u = !0, className: d, shellClassName: f, itemClassName: m, labelClassName: g, messageClassName: _, helperClassName: v, errorClassName: y, id: b, dataTheme: x }) => {
	let S = ii(), C = b ?? S, w = `${C}-label`, T = `${C}-message`, E = si(null), D = !!r, O = Kr.toArray(t).filter(gc), k = ti(() => {
		if (i) return;
		let e = vc(E.current).at(0);
		e && e.focus();
	}, [i]), A = ti((e) => {
		if (i || e.button !== 0 || (e.target instanceof Element ? e.target : null)?.closest(_c)) return;
		let t = bc(vc(e.currentTarget), {
			clientX: e.clientX,
			clientY: e.clientY
		});
		t && (e.preventDefault(), t.focus());
	}, [i]), M = X(De, D ? R : p, "flex w-full min-w-0 items-stretch px-[var(--pc-space-input-padding-x,0.875rem)]", i ? "opacity-60" : void 0, f), N = X(j, He, D ? Ee : void 0, g), P = /* @__PURE__ */ Q("div", {
		"data-pc-ui": "",
		"aria-describedby": r || n ? T : void 0,
		"aria-disabled": i || void 0,
		"aria-labelledby": w,
		className: M,
		"data-disabled": hr(i),
		"data-invalid": hr(D),
		"data-readonly": hr(a),
		"data-slot": "field-group-shell",
		onMouseDown: A,
		ref: E,
		role: "group",
		children: /* @__PURE__ */ Q(z, {
			hideLabel: s,
			children: /* @__PURE__ */ Q(h, {
				reserveChildMessageSpace: l,
				suppressChildMessages: u,
				children: O.map((e, t) => /* @__PURE__ */ Q("div", {
					"data-pc-ui": "",
					className: X("flex min-w-0 flex-1 items-stretch", t > 0 ? "ms-[var(--pc-space-input-group-gap,0.5rem)] [box-shadow:inset_1px_0_var(--pc-color-input-divider,transparent)] rtl:[box-shadow:inset_-1px_0_var(--pc-color-input-divider,transparent)]" : void 0, m),
					"data-slot": "field-group-item",
					children: e
				}, t))
			})
		})
	});
	return /* @__PURE__ */ Q("div", {
		"data-pc-ui": "",
		className: X("flex flex-col", d),
		"data-slot": "field-group",
		"data-theme": x,
		children: /* @__PURE__ */ $(I, {
			baseClassName: "flex flex-col",
			dataTheme: x,
			error: r,
			helper: n,
			messageClassName: _,
			helperClassName: v,
			errorClassName: y,
			messageId: T,
			reserveSpace: c,
			styles: hc,
			children: [/* @__PURE__ */ Q("span", {
				"data-pc-ui": "",
				className: N,
				"data-required": hr(o),
				"data-slot": "field-group-label",
				id: w,
				onClick: k,
				children: e
			}), P]
		})
	});
};
Te(xc);
// ../ui-foundation/src/lib/QrCodeField.tsx
var Sc = ei(async () => ({ default: (await import("./esm-DBNGIbhh.js")).QRCodeSVG })), Cc = {
	container: `${W.container} w-full min-w-0`,
	label: `${He} ${j}`,
	wrapper: "flex w-full min-w-0 flex-col items-center gap-3 rounded-[var(--pc-radius-2xl)] border border-[var(--pc-color-border-weakest)] p-4",
	qrCode: "block h-auto max-w-full shrink-0",
	message: {
		error: T.error,
		helper: T.helper,
		darkErrorTone: W.message.darkErrorTone,
		darkHelperTone: W.message.darkHelperTone
	}
};
function wc({ value: e, label: t, hideLabel: n = !1, ariaLabel: r, helperText: i, belowFieldContent: a, belowFieldContentInheritsTheme: o = !0, error: s, variant: c, containerClassName: l, className: u, labelClassName: d, messageClassName: f, helperClassName: p, errorClassName: m, reserveMessageSpace: h = !0, size: _ = 192, level: v = "M", marginSize: y = 2, copyable: b = !0, copyLabel: x = "Copy", copiedLabel: S = "Copied", copyErrorLabel: C = "Could not copy", "aria-describedby": w, bgColor: T, fgColor: E, minVersion: D, boostLevel: O, imageSettings: k }) {
	let A = ii(), j = `${A}-label`, M = `${A}-message`, N = `${A}-value`, { status: P, copy: F } = Wr(), L = Array.isArray(e) ? e.join("") : e, R = g(t), z = !!t && !n, { dataTheme: ee } = Be({
		variant: c,
		hasError: !!s
	}), B = r ?? R ?? "QR code", V = [
		w,
		s || i ? M : null,
		N
	].filter(Boolean).join(" "), H = z ? /* @__PURE__ */ Q("div", {
		"data-pc-ui": "",
		id: j,
		className: X(Cc.label, d),
		title: R,
		children: t
	}) : null;
	return /* @__PURE__ */ $(I, {
		baseClassName: Cc.container,
		containerClassName: l,
		belowFieldContent: a,
		belowFieldContentInheritsTheme: o,
		dataTheme: ee,
		styles: Cc.message,
		error: s,
		helper: i,
		messageClassName: f,
		helperClassName: p,
		errorClassName: m,
		reserveSpace: h,
		messageId: M,
		children: [H, /* @__PURE__ */ $("div", {
			"data-pc-ui": "",
			"data-slot": "qr-code-field",
			className: X(Cc.wrapper, u),
			children: [
				/* @__PURE__ */ Q(Jr, {
					fallback: /* @__PURE__ */ Q("div", {
						"data-pc-ui": "",
						role: "status",
						"aria-label": "Loading QR code",
						"aria-busy": "true",
						style: {
							width: _,
							maxWidth: "100%",
							aspectRatio: "1"
						}
					}),
					children: /* @__PURE__ */ Q(Sc, {
						value: e,
						size: _,
						level: v,
						marginSize: y,
						bgColor: T,
						fgColor: E,
						minVersion: D,
						boostLevel: O,
						imageSettings: k,
						role: "img",
						"aria-label": z ? void 0 : B,
						"aria-labelledby": z ? j : void 0,
						"aria-describedby": V,
						className: Cc.qrCode
					})
				}),
				/* @__PURE__ */ Q("span", {
					"data-pc-ui": "",
					id: N,
					className: "sr-only",
					children: L
				}),
				b && /* @__PURE__ */ $(di, { children: [/* @__PURE__ */ $("span", {
					"data-pc-ui": "",
					role: "status",
					"aria-live": "polite",
					className: "sr-only",
					children: [P === "copied" && S, P === "error" && C]
				}), /* @__PURE__ */ Q(yn, {
					type: "button",
					appearance: "outline",
					variant: "neutral",
					size: "sm",
					label: P === "copied" ? S : x,
					"aria-label": `${x} ${B}`,
					disabled: !L,
					onClick: () => {
						F(L);
					},
					leadingIcon: {
						copied: /* @__PURE__ */ Q(Pn, {}),
						error: /* @__PURE__ */ Q(Hr, {}),
						idle: /* @__PURE__ */ Q(Ur, {})
					}[P]
				})] })
			]
		})]
	});
}
Te(wc);
// ../ui-foundation/src/lib/numberInputStepping.ts
var Tc = (e) => {
	if (typeof e != "string" && typeof e != "number") return;
	let t = String(e).trim();
	if (!t || !Number.isFinite(Number(t))) return;
	let n = /^([+-]?)(\d*)(?:\.(\d*))?(?:e([+-]?\d+))?$/i.exec(t);
	if (!n || !(n[2] || n[3])) return;
	let r = Number(n[4] ?? 0);
	if (Math.abs(r) > 324) return;
	let i = (n[3]?.length ?? 0) - r, a = BigInt(`${n[1] === "-" ? "-" : ""}${n[2] ?? ""}${n[3] ?? ""}`);
	return i < 0 ? {
		coefficient: a * 10n ** BigInt(-i),
		scale: 0
	} : {
		coefficient: a,
		scale: i
	};
}, Ec = (e, t) => e.coefficient * 10n ** BigInt(t - e.scale);
function Dc({ currentString: e, direction: t, min: n, max: r, step: i }) {
	let a = Tc(e);
	if (!a && e.trim()) return;
	let o = Tc(n), s = Tc(r), c = Tc(i), l = c && c.coefficient > 0n ? c : {
		coefficient: 1n,
		scale: 0
	}, u = Math.max(a?.scale ?? 0, o?.scale ?? 0, s?.scale ?? 0, l.scale), d = Ec(l, u), f = o ? Ec(o, u) : void 0, p = s ? Ec(s, u) : void 0, m = a ? Ec(a, u) + BigInt(t) * d : BigInt(t) * d;
	!a && t === 1 && f !== void 0 && (m = f), !a && t === -1 && p !== void 0 && (m = p), f !== void 0 && m < f && (m = f), p !== void 0 && m > p && (m = p);
	let h = m < 0n ? "-" : "", g = (m < 0n ? -m : m).toString().padStart(u + 1, "0"), _ = u === 0 ? `${h}${g}` : `${h}${g.slice(0, -u)}.${g.slice(-u)}`.replace(/\.?0+$/, "");
	return _ === e ? void 0 : _;
}
function Oc(e, t, n) {
	let r = Tc(e), i = Tc(t);
	if (!r || !i) return !1;
	let a = Math.max(r.scale, i.scale);
	return n === -1 ? Ec(r, a) <= Ec(i, a) : Ec(r, a) >= Ec(i, a);
}
// ../ui-foundation/src/lib/NumberInput.tsx
var kc = {
	stepperGroup: "flex shrink-0 items-center gap-0 self-stretch border-s border-[var(--pc-color-border)]",
	input: { base: D },
	mozAppearance: "textfield"
}, Ac = /* @__PURE__ */ new Set(/* @__PURE__ */ "belowFieldContent.belowFieldContentClassName.belowFieldContentInheritsTheme.copyButtonProps.copiedLabel.copyErrorLabel.copyLabel.clearable.clearLabel.copyValue.containerClassName.density.error.errorClassName.field.form.formattingAdapter.helperClassName.helperText.hideLabel.innerRef.inputClassName.inputProps.label.labelClassName.leadingAdornmentClassName.messageClassName.meta.reserveMessageSpace.skeleton.trailingAdornmentClassName.validation.validationMode.variant".split(".")), jc = (e) => e ? Object.fromEntries(Object.entries(e).filter(([e]) => !Ac.has(e))) : {}, Mc = Qr(function({ inputMode: e, innerRef: t, style: n, className: r, reserveMessageSpace: i, density: a = "default", skeleton: o = !1, ...s }, c) {
	let { label: l, hideLabel: u, helperText: d, belowFieldContent: f, belowFieldContentClassName: p, belowFieldContentInheritsTheme: m, error: h, variant: g, containerClassName: _, inputClassName: v, labelClassName: y, messageClassName: b, helperClassName: x, errorClassName: S, leadingAdornmentClassName: C, trailingAdornmentClassName: w, clearable: T, clearLabel: E, copyValue: D, copyLabel: O, copiedLabel: A, copyErrorLabel: j, copyButtonProps: M, field: N, meta: P, form: F, onChange: I, onBlur: L, onFocus: R, onKeyDown: z, id: ee, name: B, value: V, defaultValue: H, formattingAdapter: U, validation: te, validationMode: W, required: G, inputProps: ne, ...re } = s, K = {
		...jc(ne),
		...jc(re)
	}, q = si(null), ie = K.min, ae = K.max, oe = K.step, [se, J] = ci(V ?? H), ce = si(void 0), le = si(!1), ue = ti(() => {
		clearTimeout(ce.current), ce.current = void 0;
	}, []);
	ri(() => {
		let e = q.current, t = e?.form, n = !0, r, i = () => {
			ue(), clearTimeout(r), r = setTimeout(() => {
				n && e && J(U?.parseUserInput(e.value) ?? e.value);
			});
		};
		return t?.addEventListener("reset", i), window.addEventListener("blur", ue), window.addEventListener("pointerup", ue), window.addEventListener("pointercancel", ue), () => {
			n = !1, clearTimeout(r), ue(), t?.removeEventListener("reset", i), window.removeEventListener("blur", ue), window.removeEventListener("pointerup", ue), window.removeEventListener("pointercancel", ue);
		};
	}, [U, ue]);
	let de = ti((e) => {
		q.current = e, Me(c, e), Me(t, e);
	}, [c, t]), fe = N?.value ?? V ?? se, pe = !!K.disabled, me = !!K.readOnly, he = pe || me || Oc(fe, ie, -1), ge = pe || me || Oc(fe, ae, 1);
	ri(() => {
		ue();
	}, [
		pe,
		me,
		o,
		ue
	]);
	let _e = (e) => {
		let t = q.current;
		if (!t) return;
		let n = t;
		if (n.disabled || n.readOnly) return;
		let r = Dc({
			currentString: U?.parseUserInput(n.value) ?? n.value,
			direction: e,
			min: ie,
			max: ae,
			step: oe
		});
		if (r !== void 0) {
			je(t, U?.formatDisplayValue(r) ?? r), Se(t);
			try {
				n.focus({ preventScroll: !0 });
			} catch {
				n.focus();
			}
			return !0;
		}
	}, ve = si(_e);
	ri(() => {
		ve.current = _e;
	});
	let ye = (e) => (t) => {
		if (t.button !== 0 || t.currentTarget.disabled || (t.preventDefault(), ue(), le.current = !0, typeof t.currentTarget.setPointerCapture == "function" && t.currentTarget.setPointerCapture(t.pointerId), !ve.current(e))) return;
		let n = () => {
			ve.current(e) && (ce.current = setTimeout(n, 60));
		};
		ce.current = setTimeout(n, 500);
	}, be = (e) => (t) => {
		t.preventDefault(), t.stopPropagation(), le.current && t.detail !== 0 || _e(e), le.current = !1;
	}, xe = (e) => {
		(z ?? ne?.onKeyDown)?.(e), e.defaultPrevented || e.nativeEvent.isComposing || e.altKey || e.ctrlKey || e.metaKey || (e.key === "ArrowUp" || e.key === "ArrowDown") && (e.preventDefault(), _e(e.key === "ArrowUp" ? 1 : -1));
	}, Ce = (e) => {
		J(e.currentTarget.value), I?.(e);
	}, we = kc.stepperGroup, Te = X(kc.input.base, v), Ee = o ? /* @__PURE__ */ Q(k, {
		"data-slot": "number-input-skeleton-stepper",
		className: X("rounded-full", "h-6 w-6")
	}) : /* @__PURE__ */ Q(yn, {
		type: "button",
		variant: "neutral",
		appearance: "ghost",
		className: "h-auto w-[var(--pc-size-button-height,1.5rem)] self-stretch rounded-none focus-visible:ring-inset",
		size: "xs",
		iconOnly: !0,
		showTooltip: !1,
		label: "Decrease value",
		"aria-label": "Decrease value",
		leadingIcon: /* @__PURE__ */ Q(pc, {}),
		onClick: be(-1),
		onPointerDown: ye(-1),
		onLostPointerCapture: ue,
		disabled: he
	}), De = o ? /* @__PURE__ */ Q(k, {
		"data-slot": "number-input-skeleton-stepper",
		className: X("rounded-full", "h-6 w-6")
	}) : /* @__PURE__ */ Q(yn, {
		type: "button",
		variant: "neutral",
		appearance: "ghost",
		className: "h-auto w-[var(--pc-size-button-height,1.5rem)] self-stretch rounded-none focus-visible:ring-inset",
		size: "xs",
		iconOnly: !0,
		showTooltip: !1,
		label: "Increase value",
		"aria-label": "Increase value",
		leadingIcon: /* @__PURE__ */ Q(mc, {}),
		onClick: be(1),
		onPointerDown: ye(1),
		onLostPointerCapture: ue,
		disabled: ge
	});
	return /* @__PURE__ */ Q(Gr, {
		ref: de,
		label: l,
		hideLabel: u,
		variant: g,
		helperText: d,
		belowFieldContent: f,
		belowFieldContentClassName: p,
		belowFieldContentInheritsTheme: m,
		error: h,
		containerClassName: _,
		labelClassName: y,
		messageClassName: b,
		helperClassName: x,
		errorClassName: S,
		leadingAdornmentClassName: C,
		clearable: T,
		clearLabel: E,
		copyValue: D,
		copyLabel: O,
		copiedLabel: A,
		copyErrorLabel: j,
		copyButtonProps: M,
		field: N,
		meta: P,
		form: F,
		onChange: Ce,
		onKeyDown: xe,
		onBlur: L,
		onFocus: R,
		id: ee,
		name: B,
		value: V,
		defaultValue: H,
		formattingAdapter: U,
		validation: te,
		validationMode: W,
		required: G,
		inputProps: K,
		type: "text",
		inputMode: e ?? "decimal",
		trailingAdornment: /* @__PURE__ */ $(di, { children: [Ee, De] }),
		trailingAdornmentClassName: X(we, w),
		inputClassName: Te,
		className: X("gap-0 pe-0 items-stretch", r),
		density: a,
		skeleton: o,
		style: {
			...n,
			MozAppearance: kc.mozAppearance
		},
		reserveMessageSpace: i
	});
});
Mc.displayName = "NumberInput", Te(Mc);
// ../ui-foundation/src/lib/SwitchTrack.tsx
var Nc = Y("group-has-[:focus-visible]/switch:ring-[length:var(--pc-size-input-focus-ring,3px)]", "forced-colors:group-has-[:focus-visible]/switch:outline forced-colors:group-has-[:focus-visible]/switch:outline-2", "forced-colors:group-has-[:focus-visible]/switch:outline-offset-2", "forced-colors:group-has-[:focus-visible]/switch:outline-[CanvasText]"), Pc = {
	focusRing: {
		disabled: "group-has-[:focus-visible]/switch:ring-[color:var(--pc-color-input-disabled-focus-ring,color-mix(in_srgb,var(--pc-color-depth-2)_16%,transparent))]",
		error: "ring-[length:var(--pc-size-input-focus-ring,3px)] ring-[color:var(--pc-color-input-invalid-focus-ring)] group-has-[:focus-visible]/switch:ring-[color:var(--pc-color-input-invalid-focus-ring)]",
		default: "group-has-[:focus-visible]/switch:ring-[color:var(--pc-color-input-focus-ring,var(--pc-color-input-focus-border,var(--pc-palette-input-focus-border,var(--pc-resolved-theme-foreground))))]"
	},
	track: {
		base: "relative inline-flex h-[var(--pc-size-toggle-track-height,var(--_pc-toggle-default-height))] w-[var(--_pc-toggle-width)] shrink-0 items-center overflow-hidden rounded-[var(--pc-radius-toggle,var(--pc-radius-full))] border-[length:var(--_pc-toggle-border-width)] [background:var(--_pc-toggle-background)] px-0 [--_pc-switch-direction:1] rtl:[--_pc-switch-direction:-1] transition-colors duration-[var(--pc-motion-duration-control,100ms)] motion-reduce:transition-none ease-[var(--pc-motion-ease-reveal)] [contain:paint]",
		frame: {
			default: "border-[color:var(--_pc-toggle-border)] group-has-[:focus-visible]/switch:border-[var(--pc-color-input-focus-border,var(--_pc-toggle-border))]",
			error: "border-[var(--pc-color-input-invalid-border,light-dark(var(--_pc-toggle-border),var(--pc-palette-input-invalid-border)))] group-has-[:focus-visible]/switch:border-[var(--pc-color-input-invalid-border,light-dark(var(--_pc-toggle-border),var(--pc-palette-input-invalid-border)))]"
		},
		disabled: "border-[color:var(--pc-color-toggle-border-disabled,color-mix(in_oklab,var(--_pc-toggle-background),var(--_pc-toggle-thumb)_38%))] [background:var(--pc-color-toggle-background-disabled,color-mix(in_oklab,var(--_pc-toggle-background),var(--pc-resolved-autofill-backing,var(--pc-resolved-theme-surface))_25%))]",
		unchecked: "hover:[background:var(--pc-color-toggle-background-hover,var(--_pc-toggle-background))]"
	},
	thumb: {
		base: "pointer-events-none inline-block h-[var(--pc-size-toggle-thumb,var(--_pc-toggle-default-thumb-height))] w-[var(--_pc-toggle-thumb-width)] rounded-[var(--pc-radius-toggle-thumb,var(--pc-radius-full))] [background:var(--_pc-toggle-thumb)] outline outline-1 -outline-offset-1 shadow-sm outline-[color:var(--pc-color-toggle-thumb-outline,transparent)] transition-[translate,background-color] duration-[var(--pc-motion-duration-control,100ms)] motion-reduce:transition-none ease-[var(--pc-motion-ease-reveal)] transform [will-change:translate,background-color]",
		checked: "translate-x-[var(--_pc-toggle-travel)]",
		unchecked: "translate-x-0"
	},
	checkedIcon: {
		base: "pointer-events-none absolute inset-y-0 start-0.5 inline-flex w-[var(--pc-size-toggle-icon,0.5rem)] items-center justify-center transition-[opacity,color] duration-[var(--pc-motion-duration-control,100ms)] motion-reduce:transition-none [&_svg]:block [&_svg]:h-[var(--pc-size-toggle-icon,0.625rem)] [&_svg]:w-[var(--pc-size-toggle-icon,0.625rem)]",
		compact: "w-[var(--pc-size-toggle-icon,0.375rem)] [&_svg]:h-[var(--pc-size-toggle-icon,0.5rem)] [&_svg]:w-[var(--pc-size-toggle-icon,0.5rem)]",
		visible: "opacity-100",
		hidden: "opacity-0",
		enabled: "text-[var(--pc-color-toggle-icon-checked,var(--_pc-toggle-thumb))]",
		disabled: "text-[var(--pc-color-foreground-muted)]"
	}
};
function Fc({ checked: e, disabled: t, invalid: n, compact: r, checkedIcon: i, skeleton: a, className: o, adopted: s }) {
	let c = t ? "disabled" : "default", l = Pc.focusRing[n ? "error" : c], u = Pc.track.frame[n ? "error" : "default"], d = X(Pc.track.base, !a && [
		u,
		Nc,
		l
	], !e && !t && Pc.track.unchecked, e ? "[--_pc-toggle-background:var(--pc-color-toggle-background-checked,var(--_pc-toggle-default-checked-fill))] [--_pc-toggle-border:var(--pc-color-toggle-border-checked,var(--pc-color-toggle-background-checked,var(--_pc-toggle-default-checked-fill)))]" : "[--_pc-toggle-background:var(--pc-color-toggle-background,var(--_pc-toggle-default-fill))] [--_pc-toggle-border:var(--_pc-toggle-default-border)]", t ? Pc.track.disabled : void 0, o), f = X(Pc.thumb.base, e ? Pc.thumb.checked : Pc.thumb.unchecked, t ? "[background:var(--pc-color-toggle-thumb-disabled,var(--_pc-toggle-thumb))]" : void 0);
	return /* @__PURE__ */ $("span", {
		"data-pc-ui": "",
		"aria-hidden": "true",
		"data-slot": s ? "switch-track" : "toggle-track",
		"data-size": r ? "compact" : "default",
		"data-checked": e ? "" : void 0,
		className: d,
		children: [i && /* @__PURE__ */ Q("span", {
			"data-pc-ui": "",
			"data-slot": "checked-icon",
			className: Y(Pc.checkedIcon.base, r && Pc.checkedIcon.compact, t ? Pc.checkedIcon.disabled : Pc.checkedIcon.enabled, e ? Pc.checkedIcon.visible : Pc.checkedIcon.hidden),
			children: i
		}), /* @__PURE__ */ Q("span", {
			"data-pc-ui": "",
			"data-slot": s ? "switch-thumb" : "thumb",
			className: f,
			children: a && /* @__PURE__ */ Q(k, { className: "h-full w-full rounded-[inherit] [background:var(--pc-color-depth-4)]" })
		})]
	});
}
// ../ui-foundation/src/lib/Toggle.tsx
var Ic = {
	container: W.container,
	input: "peer sr-only start-0 top-0",
	labelWrapper: {
		base: `group/switch relative flex flex-col ${ee}`,
		disabled: "cursor-not-allowed",
		enabled: "cursor-pointer"
	},
	labelText: {
		base: H,
		error: Ee,
		disabled: "text-[var(--pc-color-input-label-foreground,var(--pc-color-foreground-muted))]",
		default: "text-[var(--pc-color-input-label-foreground,var(--pc-resolved-theme-foreground))]"
	},
	message: {
		error: T.error,
		helper: T.helper
	},
	srOnly: "sr-only"
}, Lc = /* @__PURE__ */ new Set([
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
]), Rc = (e) => e ? Object.fromEntries(Object.entries(e).filter(([e]) => !Lc.has(e))) : {}, zc = Qr(function({ variant: e, label: t, hideLabel: n, helperText: r, belowFieldContent: i, belowFieldContentClassName: a, belowFieldContentInheritsTheme: o = !0, error: s, density: c = "default", containerClassName: l, className: u, inputClassName: d, labelClassName: f, messageClassName: p, helperClassName: m, errorClassName: h, reserveMessageSpace: _, field: v, meta: b, form: S, innerRef: C, validation: w, validationMode: T = "internal", onChange: E, onBlur: D, required: O, checkedIcon: k, skeleton: A = !1, id: j, name: M, value: N, defaultValue: P, checked: F, defaultChecked: L, disabled: R, ...z }, ee) {
	let [V, H] = ci(), te = s ?? V, W = F ?? N, G = L ?? P, ne = c === "compact", re = X(ne ? "[--_pc-input-message-size:12px] [--_pc-input-message-line-height:16px]" : void 0, p), { inputId: K, resolvedName: q, handleChange: ie, handleBlur: ae, errorContent: oe, helperContent: se, mergedRef: J, sharedProps: ce, resolvedValue: le } = U({
		forwardedRef: ee,
		field: v,
		meta: b,
		form: S,
		innerRef: C,
		id: j,
		name: M,
		value: W,
		defaultValue: G,
		explicitError: te,
		helperText: r,
		onChange: E,
		onBlur: D
	}), de = !A && (!!oe || z["aria-invalid"] === !0 || z["aria-invalid"] === "true"), { dataTheme: fe } = Be({
		variant: e,
		hasError: de
	}), pe = oi(() => Oe(le ?? W), [le, W]), me = oi(() => Oe(G), [G]), [he, ge] = ci(me ?? !1), _e = typeof pe == "boolean", ve = pe ?? he, ye = ti((e) => !!e.currentTarget?.checked, []);
	ri(() => {
		if (!S?.setFieldValue || !q) return;
		let e = Oe(le);
		typeof e == "boolean" && e !== le && S.setFieldValue(q, e, !1);
	}, [
		S,
		q,
		le
	]);
	let be = ti((e) => {
		H(e);
	}, [H]), { onChange: xe, onBlur: Se, prepareValidationReset: Ce, normalizedValidation: we } = ue({
		value: ve,
		required: T !== "external" && O,
		validation: T === "external" ? void 0 : w,
		validationMode: T === "external" ? "external" : "local",
		metaTouched: b?.touched,
		submitCount: S?.submitCount,
		resolvedName: q,
		setFieldError: S?.setFieldError,
		handleChange: ie,
		handleBlur: ae,
		setManagedError: be,
		getValueFromChangeEvent: ye,
		getValueFromBlurEvent: ye
	}), Te = {
		...Rc(z),
		...ce
	}, Ee = `${K}-message`;
	Te["aria-describedby"] = [Te["aria-describedby"], oe || se ? Ee : void 0].filter(Boolean).join(" ") || void 0, oe && (Te["aria-invalid"] = !0), delete Te.value, delete Te.defaultValue;
	let De = typeof N == "string" ? N : "true";
	Te.type = "checkbox", Te.role = "switch", Te.value = De, Te.disabled = R, typeof pe == "boolean" ? Te.checked = pe : typeof me == "boolean" && (Te.defaultChecked = me), Te.onBlur = Se, (we?.required?.value ?? O) && (Te.required = !0, Te["aria-required"] = !0);
	let { hideLabel: ke } = B(), Ae = t ?? q ?? "", je = g(Ae), Me = n ?? ke ?? !1;
	Me && typeof Ae == "string" && Ae.length > 0 && Te["aria-label"] === void 0 && Te["aria-labelledby"] === void 0 && (Te["aria-label"] = Ae);
	let Ne = X(Ic.input, d), Pe = si(null), Fe = si(void 0), Ie = ti((e) => {
		clearTimeout(Fe.current);
		let t = e ? Ce() : void 0;
		Fe.current = setTimeout(() => {
			let n = Pe.current;
			n && (ge(n.checked), e && !e.defaultPrevented && t?.());
		}, 0);
	}, [Ce, ge]), Le = ti((e) => {
		_e || ge(e.currentTarget.checked), xe(e), !_e && e.defaultPrevented && Ie();
	}, [
		_e,
		ge,
		Ie,
		xe
	]);
	ri(() => {
		let e = Pe.current;
		if (!e || _e) return;
		ge(e.checked);
		let t = e.form, n = (e) => {
			Ie(e);
		};
		return t?.addEventListener("reset", n), () => {
			clearTimeout(Fe.current), t?.removeEventListener("reset", n);
		};
	}, [
		K,
		_e,
		me,
		A,
		Ie
	]);
	let Re = ti((e) => {
		Pe.current = e, J(e);
	}, [J]);
	Te.className = Ne, Te.onChange = Le, Te.ref = Re, Te.id = K;
	let ze = R === !0, Ve = ti((e) => {
		if (ze || e.button !== 0) return;
		e.preventDefault();
		let t = Pe.current;
		if (t) try {
			t.focus({ preventScroll: !0 });
		} catch {
			t.focus();
		}
	}, [ze]), He = !Me && (typeof Ae != "string" || Ae.length !== 0), Ue = oe ? Ic.labelText.error : ze ? Ic.labelText.disabled : Ic.labelText.default, We = X(Ic.labelText.base, Ue, f), Ge = oi(() => k === !0 ? /* @__PURE__ */ Q(Pn, { strokeWidth: 2.2 }) : k, [k]), Ke = se !== void 0 || oe !== void 0, Y = !Ke && _ !== !1;
	if (A) {
		let e = Ke ? /* @__PURE__ */ Q(x, {
			compact: ne,
			helper: se,
			error: oe,
			reserveSpace: !1
		}) : void 0;
		return /* @__PURE__ */ Q(I, {
			baseClassName: Ic.container,
			containerClassName: l,
			dataTheme: fe,
			styles: Ic.message,
			messageClassName: re,
			helperClassName: m,
			errorClassName: h,
			helper: e,
			reserveSpace: Y,
			children: /* @__PURE__ */ $("div", {
				"data-pc-ui": "",
				className: X(Ic.labelWrapper.base, ne ? "gap-1" : void 0),
				"data-skeleton": "true",
				"data-slot": "toggle-skeleton-shell",
				children: [/* @__PURE__ */ Q(y, {
					showLabel: He,
					labelClassName: We,
					compact: ne
				}), /* @__PURE__ */ Q(Fc, {
					skeleton: !0,
					compact: ne,
					className: u
				})]
			})
		});
	}
	return /* @__PURE__ */ Q(I, {
		baseClassName: Ic.container,
		containerClassName: l,
		belowFieldContent: i,
		belowFieldContentClassName: a,
		belowFieldContentInheritsTheme: o,
		dataTheme: fe,
		styles: Ic.message,
		messageClassName: re,
		helperClassName: m,
		errorClassName: h,
		messageId: Ee,
		error: oe,
		helper: se,
		reserveSpace: _ !== !1,
		children: /* @__PURE__ */ $("label", {
			"data-pc-ui": "",
			htmlFor: K,
			onMouseDown: Ve,
			className: X(Ic.labelWrapper.base, ne ? "gap-1" : void 0, ze ? Ic.labelWrapper.disabled : Ic.labelWrapper.enabled),
			children: [
				/* @__PURE__ */ Q("input", {
					"data-pc-ui": "",
					...Te
				}),
				He ? /* @__PURE__ */ Q("span", {
					"data-pc-ui": "",
					className: We,
					title: je,
					children: Ae
				}) : typeof Ae == "string" && Ae.length > 0 && /* @__PURE__ */ Q("span", {
					"data-pc-ui": "",
					className: X(Ic.srOnly, f),
					children: Ae
				}),
				/* @__PURE__ */ Q(Fc, {
					checked: ve,
					disabled: ze,
					invalid: de,
					compact: ne,
					checkedIcon: Ge,
					className: u
				})
			]
		})
	});
});
zc.displayName = "Toggle", Te(zc);
// ../ui-foundation/src/lib/cashierFormLayout.ts
var Bc = "grid grid-cols-1 items-start gap-x-[var(--pc-resolved-space-inline-gap,0.5rem)] gap-y-[var(--pc-resolved-space-stack-gap,0.75rem)]", Vc = "mbs-[var(--pc-resolved-space-stack-gap,0.75rem)]", Hc = "data-composite-item-active";
// ../../node_modules/@base-ui/react/internals/composite/root/useCompositeRoot.mjs
function Uc(e) {
	let { loopFocus: t = !0, orientation: n = "both", grid: r, onLoop: i, direction: a, highlightedIndex: s, onHighlightedIndexChange: l, rootRef: u, enableHomeAndEndKeys: d = !1, stopEventPropagation: f, disabledIndices: p, modifierKeys: m = Ht } = e, [h, g] = Z.useState(0), _ = r != null, v = Z.useRef(null), y = Tr(v, u), b = Z.useRef([]), x = Z.useRef(!1), S = Z.useRef(null), C = s ?? h, w = nt((e, t = !1) => {
		if (S.current = b.current[e] ?? null, (l ?? g)(e), t) {
			let t = b.current[e];
			o(v.current, t, a, n);
		}
	}), T = nt((e) => {
		if (e.size === 0) return;
		if (x.current) {
			let e = b.current, t = e.indexOf(S.current);
			if (t === -1) {
				let t = e[C];
				!t || xt(e, C, p) ? w(Wc(e, p)) : S.current = t;
			} else t !== C && w(t);
			return;
		}
		x.current = !0;
		let t = Array.from(e.keys()), r = t.find((e) => e?.hasAttribute("data-composite-item-active")) ?? null, i = r ? e.get(r)?.index ?? -1 : -1;
		if (i !== -1) w(i);
		else if (xt(t, C, p)) {
			let e = ht(t, { disabledIndices: p });
			nr(t, e) || w(e);
		}
		o(v.current, r, a, n);
	});
	it(() => {
		if (p == null || s != null || !x.current) return;
		let e = b.current;
		if (xt(e, C, p)) {
			let t = ht(e, { disabledIndices: p });
			nr(e, t) || w(t);
		}
	}, [
		p,
		s,
		C,
		b,
		w
	]);
	let E = nt((e, t, n) => i ? i(e, t, n, b) : n), D = nt((e) => {
		let o = e.key === "Home" || e.key === "End";
		if (!F.has(e.key) || !d && o || Gc(e, m) || !v.current) return;
		let s = a === "rtl", l = s ? N : c, u = s ? c : N, h = n === "vertical" ? Re : l, g = n === "vertical" ? Le : u, y = Zt(e.nativeEvent);
		if (y != null && me(y) && !ve(y)) {
			let t = y.selectionStart, n = y.selectionEnd, r = y.value;
			if (t == null || e.shiftKey || t !== n || e.key !== g && t < r.length || e.key !== h && t > 0) return;
		}
		let x = C, S = ft(b, p), T = dn(b, p);
		r != null && (x = r({
			disabledIndices: p,
			elementsRef: b,
			event: e,
			highlightedIndex: C,
			loopFocus: t,
			maxIndex: T,
			minIndex: S,
			onLoop: E,
			orientation: n,
			rtl: s
		}));
		let D = n !== "vertical" && e.key === l || n !== "horizontal" && e.key === "ArrowDown", O = n !== "vertical" && e.key === u || n !== "horizontal" && e.key === "ArrowUp";
		d && (e.key === "Home" ? x = S : e.key === "End" && (x = T)), x === C && (D || O) && (t && x === T && D ? (x = S, i && (x = i(e, C, x, b))) : t && x === S && O ? (x = T, i && (x = i(e, C, x, b))) : x = ht(b.current, {
			startingIndex: x,
			decrement: O,
			disabledIndices: p
		})), x !== C && !nr(b.current, x) && (f && e.stopPropagation(), (_ || o || D || O) && e.preventDefault(), w(x, !0), queueMicrotask(() => {
			b.current[x]?.focus();
		}));
	});
	return {
		props: {
			ref: y,
			onFocus(e) {
				let t = v.current, n = Zt(e.nativeEvent);
				t && n != null && me(n) && n.setSelectionRange(0, n.value.length);
			},
			onKeyDown: D
		},
		highlightedIndex: C,
		onHighlightedIndexChange: w,
		elementsRef: b,
		onMapChange: T,
		relayKeyboardEvent: D
	};
}
function Wc(e, t) {
	let n = -1;
	for (let r = 0; r < e.length; r += 1) {
		let i = e[r];
		if (i && !xt(e, r, t)) {
			if (i.hasAttribute("data-composite-item-active")) return r;
			n === -1 && (n = r);
		}
	}
	return Math.max(n, 0);
}
function Gc(e, t) {
	for (let n of u) if (!t.includes(n) && e.getModifierState(n)) return !0;
	return !1;
}
// ../../node_modules/@base-ui/react/internals/composite/root/CompositeRoot.mjs
function Kc(e) {
	let { render: t, className: n, style: r, refs: i = Ht, props: a = Ht, state: o = ot, stateAttributesMapping: s, highlightedIndex: c, onHighlightedIndexChange: l, orientation: u, grid: d, loopFocus: f, onLoop: p, enableHomeAndEndKeys: m, onMapChange: h, stopEventPropagation: g = !0, rootRef: _, disabledIndices: v, modifierKeys: y, highlightItemOnHover: b = !1, tag: x = "div", ...S } = e, { props: C, highlightedIndex: w, onHighlightedIndexChange: T, elementsRef: E, onMapChange: D, relayKeyboardEvent: O } = Uc({
		grid: d,
		loopFocus: f,
		onLoop: p,
		orientation: u,
		highlightedIndex: c,
		onHighlightedIndexChange: l,
		rootRef: _,
		stopEventPropagation: g,
		enableHomeAndEndKeys: m,
		direction: cn(),
		disabledIndices: v,
		modifierKeys: y
	}), k = At(x, e, {
		state: o,
		ref: i,
		props: [
			C,
			...a,
			S
		],
		stateAttributesMapping: s
	}), j = Z.useMemo(() => ({
		highlightedIndex: w,
		onHighlightedIndexChange: T,
		highlightItemOnHover: b,
		relayKeyboardEvent: O
	}), [
		w,
		T,
		b,
		O
	]);
	return /*#__PURE__*/ Q(jt.Provider, {
		value: j,
		children: /*#__PURE__*/ Q(A, {
			elementsRef: E,
			onMapChange: (e) => {
				h?.(e), D(e);
			},
			children: k
		})
	});
}
Object.keys(pe);
function qc(e, t) {
	return e.matches(":disabled") ? !1 : !t || e.form === t || e.form === null && !e.hasAttribute("form");
}
// ../../node_modules/@base-ui/react/fieldset/root/FieldsetRootContext.mjs
var Jc = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (Jc.displayName = "FieldsetRootContext");
function Yc(e = !1) {
	let t = Z.useContext(Jc);
	if (!t && !e) throw Error(process.env.NODE_ENV === "production" ? an(86) : "Base UI: FieldsetRootContext is missing. Fieldset parts must be placed within <Fieldset.Root>.");
	return t;
}
// ../../node_modules/@base-ui/react/radio-group/RadioGroupContext.mjs
var Xc = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (Xc.displayName = "RadioGroupContext");
function Zc() {
	return Z.useContext(Xc);
}
// ../../node_modules/@base-ui/react/radio-group/RadioGroup.mjs
var Qc = [w], $c = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: r, disabled: i, readOnly: o, required: s, onValueChange: c, value: u, defaultValue: f, form: p, name: m, inputRef: h, id: g, style: _, ...v } = e, { setTouched: y, setFocused: b, validationMode: x, name: S, disabled: w, state: T, validation: E, setDirty: D, setFilled: O, validityData: k } = C(), { labelId: A } = P(), { clearErrors: j, elementRef: M } = d(), N = Yc(!0), F = w || i, I = S ?? m, L = gr(g), [R, z] = Ve({
		controlled: u,
		default: f,
		name: "RadioGroup",
		state: "value"
	}), [ee, B] = Z.useState(!1), H = nt((e, t) => {
		c?.(e, t), t.isCanceled || z(e);
	}), U = E.getInputControl, te = Z.useMemo(() => ({ get current() {
		return U();
	} }), [U]), W = Z.useRef(null), G = Z.useRef(null);
	function ne(e) {
		let t;
		return h && (typeof h == "function" ? t = h(e) : h.current = e), W.current = e, t;
	}
	let re = nt((e) => {
		if (!e || e.disabled) return;
		G.current ||= e;
		let t = W.current, n = e.checked || t == null || t.disabled ? ne(e) : void 0;
		return () => {
			G.current === e && (G.current = null), W.current === e ? n ? (n(), W.current = null) : ne(null) : n?.();
		};
	}), K = nt(() => {
		let e = M.current;
		if (!e) return R ?? null;
		for (let t of E.registeredInputs.keys()) if (t.checked && qc(t, e)) return R ?? null;
		return null;
	});
	l(te, L, R ?? null, K, !F, m), V(R, () => {
		j(I), D(R !== k.initialValue), O(R != null), E.change(R);
		let e = G.current;
		R == null && e && !e.disabled && ne(e);
	});
	let q = A ?? N?.legendId, ie = {
		...T,
		disabled: F ?? !1,
		required: s ?? !1,
		readOnly: o ?? !1
	}, ae = Z.useMemo(() => ({
		checkedValue: R,
		disabled: F,
		form: p,
		validation: E,
		name: I,
		readOnly: o,
		registerInputRef: re,
		required: s,
		setCheckedValue: H,
		setTouched: B,
		touched: ee
	}), [
		R,
		F,
		p,
		E,
		I,
		o,
		re,
		s,
		H,
		B,
		ee
	]), oe = {
		id: g,
		role: "radiogroup",
		"aria-required": s || void 0,
		"aria-disabled": F || void 0,
		"aria-readonly": o || void 0,
		"aria-labelledby": q,
		onFocus() {
			b(!0);
		},
		onBlur(e) {
			yr(e.currentTarget, e.relatedTarget) || (y(!0), b(!1), x === "onBlur" && E.commit(R));
		},
		onKeyDownCapture(e) {
			e.key.startsWith("Arrow") && (B(!0), b(!0));
		}
	};
	return /*#__PURE__*/ Q(Xc.Provider, {
		value: ae,
		children: /*#__PURE__*/ Q(Kc, {
			render: n,
			className: r,
			style: _,
			state: ie,
			props: [
				oe,
				v,
				(e) => E.getValidationProps(F ?? !1, e)
			],
			refs: [t],
			stateAttributesMapping: a,
			enableHomeAndEndKeys: !1,
			modifierKeys: Qc
		})
	});
});
process.env.NODE_ENV !== "production" && ($c.displayName = "RadioGroup");
// ../../node_modules/@base-ui/react/radio/root/RadioRootDataAttributes.mjs
var el = "data-checked", tl = "data-unchecked", nl = {
	checked(e) {
		return e ? { [el]: "" } : { [tl]: "" };
	},
	...un,
	...a
}, rl = /*#__PURE__*/ Z.createContext({ disabled: !1 });
process.env.NODE_ENV !== "production" && (rl.displayName = "FieldItemContext");
function il() {
	return Z.useContext(rl);
}
// ../../node_modules/@base-ui/react/internals/labelable-provider/useAriaLabelledBy.mjs
function al(e, t, n, r = !0, i) {
	let [a, o] = Z.useState(), s = gr(i ? `${i}-label` : void 0), c = e ?? t ?? a;
	return it(() => {
		let i = e || t || !r ? void 0 : ol(n.current, s);
		a !== i && o(i);
	}), c;
}
function ol(e, t) {
	let n = sl(e);
	if (n) return !n.id && t && (n.id = t), n.id || void 0;
}
function sl(e) {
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
var cl = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (cl.displayName = "RadioRootContext");
// ../../node_modules/@base-ui/react/radio/root/RadioRoot.mjs
var ll = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: r, disabled: i = !1, readOnly: a = !1, required: o = !1, "aria-labelledby": s, value: c, inputRef: l, nativeButton: u = !1, id: d, style: f, ...p } = e, m = Zc(), { disabled: h, readOnly: g, required: _, form: v, checkedValue: y, touched: b = !1, validation: x, name: S, setCheckedValue: w = _t, setTouched: T = _t, registerInputRef: E = _t } = m ?? {}, { setTouched: D, setFilled: O, state: k, disabled: A } = C(), j = il(), { labelId: M, getDescriptionProps: N } = P(), F = A || j.disabled || h || i, I = g || a, L = _ || o, R = v, z = m ? y === c : c === "", ee = Z.useRef(null), B = Z.useRef(null), V = x?.registerInput, H = Z.useCallback((e) => V?.(e, {
		controlRef: ee,
		value: void 0
	}), [V]), U = Tr(l, B, E, H);
	it(() => {
		B.current?.checked && O(!0);
	}, [O]), it(() => {
		B.current && E(F && z ? null : B.current);
	}, [
		z,
		F,
		E
	]);
	let te = gr(), W = Ie({ id: d }), G = u ? void 0 : W, ne = {
		role: "radio",
		"aria-checked": z,
		"aria-labelledby": al(s, M, B, !u, G),
		[Hc]: z ? "" : void 0,
		id: u ? W : te,
		onKeyDown(e) {
			e.key === "Enter" && e.preventDefault();
		},
		onClick(e) {
			if (e.defaultPrevented || F || I) return;
			e.preventDefault();
			let t = B.current;
			t && Je(t, e);
		},
		onFocus(e) {
			e.defaultPrevented || F || I || !b || (B.current?.click(), T(!1));
		}
	}, { getButtonProps: re, buttonRef: K } = Vn({
		disabled: F,
		native: u,
		composite: !1
	}), q = {
		type: "radio",
		ref: U,
		form: R,
		id: G,
		name: S,
		tabIndex: -1,
		style: S ? Ge : Gt,
		"aria-hidden": !0,
		...c === void 0 ? ot : { value: de(c) },
		disabled: F,
		checked: z,
		required: L,
		readOnly: I,
		onChange(e) {
			if (e.nativeEvent.defaultPrevented || F || I || c === void 0) return;
			let t = gn(Nn, e.nativeEvent);
			w(c, t), t.isCanceled || D(!0);
		},
		onClick(e) {
			e.stopPropagation();
		},
		onFocus() {
			ee.current?.focus();
		}
	}, ie = Z.useMemo(() => ({
		...k,
		required: L,
		disabled: F,
		readOnly: I,
		checked: z
	}), [
		k,
		F,
		I,
		z,
		L
	]), ae = ie, oe = m !== void 0, se = [
		t,
		ee,
		K
	], J = [
		ne,
		p,
		re,
		N,
		x ? (e) => x.getValidationProps(F, e) : ot
	], ce = At("span", e, {
		enabled: !oe,
		state: ie,
		ref: se,
		props: J,
		stateAttributesMapping: nl
	});
	return /*#__PURE__*/ $(cl.Provider, {
		value: ae,
		children: [oe ? /*#__PURE__*/ Q(Xs, {
			tag: "span",
			render: n,
			className: r,
			style: f,
			state: ie,
			refs: se,
			props: J,
			stateAttributesMapping: nl
		}) : ce, /*#__PURE__*/ Q("input", {
			...q,
			suppressHydrationWarning: !0
		})]
	});
});
process.env.NODE_ENV !== "production" && (ll.displayName = "RadioRoot");
// ../ui-foundation/src/lib/adopted/useElementDirection.ts
var ul = /* @__PURE__ */ new WeakMap();
function dl(e, t) {
	let n = ul.get(e);
	n || (n = /* @__PURE__ */ new Set(), ul.set(e, n), queueMicrotask(() => {
		let t = ul.get(e);
		ul.delete(e);
		let n = [...t ?? []].flatMap((e) => e() ?? []);
		n.length && pi(() => {
			n.forEach((e) => {
				e();
			});
		});
	})), n.add(t);
}
function fl(e) {
	let [t, n] = ci("ltr"), r = si("ltr");
	return Er(() => {
		let t = e && "current" in e ? e.current : e, i = t?.ownerDocument.defaultView;
		if (!t || !i) return;
		let a = !0, o = () => {
			if (!a) return;
			let e = i.getComputedStyle(t).direction, o = t.closest("[dir]")?.getAttribute("dir"), s = (e || o) === "rtl" ? "rtl" : "ltr";
			if (s !== r.current) return () => {
				a && (r.current = s, n(s));
			};
		}, s = () => {
			dl(t.ownerDocument, o);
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
			a = !1, ul.get(t.ownerDocument)?.delete(o), l.disconnect(), t.ownerDocument.removeEventListener("load", c, !0);
		};
	}, [e]), t;
}
// ../ui-foundation/src/lib/useSlidingIndicator.ts
function pl({ activeKey: e, dependencies: t = [] }) {
	let n = si(null), r = si(/* @__PURE__ */ new Map()), i = si(null), [a, o] = ci({
		left: 0,
		top: 0,
		width: 0,
		height: 0,
		ready: !1
	}), s = ti((e) => {
		n.current = e;
	}, []), c = ti(() => {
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
	}, [e]), l = ti((e) => (t) => {
		let n = r.current.get(e);
		i.current && n && n !== t && i.current.unobserve(n), r.current.set(e, t), i.current && t && i.current.observe(t);
	}, []);
	return ai(() => {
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
var ml = 2, hl = 8, gl = 120, _l = "relative inline-block min-w-0 max-w-full align-top", vl = Y("relative inline-flex max-w-full items-center rounded-[var(--pc-radius-full)]", "border border-[var(--pc-color-switcher-border,var(--pc-color-border-weaker))] bg-transparent p-1", "flex-nowrap"), yl = vl, bl = Y("overflow-x-auto scroll-fade-x overflow-y-hidden", "[scrollbar-width:thin] [scrollbar-color:var(--pc-color-depth-3)_transparent]", "[&::-webkit-scrollbar]:h-[6px]", "[&::-webkit-scrollbar-track]:bg-transparent", "[&::-webkit-scrollbar-thumb]:bg-[var(--pc-color-depth-3)]", "[&::-webkit-scrollbar-thumb]:rounded-[var(--pc-radius-full)]"), xl = Y(vl, "overflow-hidden"), Sl = Y(vl, "pointer-events-none fixed left-[-9999px] top-[-9999px] z-[-1] w-max max-w-none overflow-visible opacity-0"), Cl = {
	default: "md",
	compact: "sm"
}, wl = {
	"2xs": "gap-0.5",
	xs: "gap-0.5",
	sm: "gap-1",
	md: "gap-1",
	lg: "gap-1",
	xl: "gap-1"
}, Tl = {
	"2xs": Y("h-4 w-4 p-0 text-[0.6875rem]", "[&_svg]:h-2.5 [&_svg]:w-2.5"),
	xs: Y("h-5 w-5 p-0.5 text-xs", "[&_svg]:h-3 [&_svg]:w-3"),
	sm: Y("h-6 w-6 p-0.5 text-sm", "[&_svg]:h-3.5 [&_svg]:w-3.5"),
	md: Y("h-7 w-7 p-1 text-sm", "[&_svg]:h-4 [&_svg]:w-4"),
	lg: Y("h-8 w-8 p-1 text-base", "[&_svg]:h-[18px] [&_svg]:w-[18px]"),
	xl: Y("h-9 w-9 p-1.5 text-lg", "[&_svg]:h-5 [&_svg]:w-5")
}, El = {
	"2xs": "h-2.5 w-2.5",
	xs: "h-3 w-3",
	sm: "h-3.5 w-3.5",
	md: "h-4 w-4",
	lg: "h-[18px] w-[18px]",
	xl: "h-5 w-5"
}, Dl = {
	"2xs": "h-2.5 w-2.5",
	xs: "h-3 w-3",
	sm: "h-3.5 w-3.5",
	md: "h-4 w-4",
	lg: "h-[18px] w-[18px]",
	xl: "h-5 w-5"
}, Ol = {
	"2xs": "h-5 w-5 p-0 text-[0.6875rem]",
	xs: "h-5 w-5 p-0 text-xs",
	sm: "h-7 w-7 p-0 text-sm",
	md: "h-8 w-8 p-0 text-base",
	lg: "h-9 w-9 p-0 text-base",
	xl: "h-10 w-10 p-0 text-lg"
}, kl = $t, Al = (e, t = !1) => Y(dr(e.base, t), ...Jn.map((n) => e[n] && xr(e[n], t, n))), jl = Y("relative z-10 inline-flex items-center justify-center rounded-[var(--pc-radius-full)] font-medium transition-colors whitespace-nowrap leading-none cursor-pointer disabled:cursor-not-allowed [font-variant-numeric:tabular-nums]", "focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--pc-color-border)] focus-visible:ring-offset-[var(--pc-resolved-theme-surface)]", "focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-[var(--pc-color-input-focus-ring)]", "forced-colors:focus-visible:outline-[CanvasText]"), Ml = (e) => {
	e.target instanceof Element && e.target.closest("[role=\"radio\"]") || e.preventBaseUIHandler();
}, Nl = "relative z-10 inline-flex min-w-0 cursor-pointer items-center gap-0.5 rounded-[var(--pc-radius-full)] pr-1.5", Pl = "text-[var(--pc-resolved-theme-foreground)]", Fl = "text-[var(--pc-color-foreground-muted)] hover:[background:var(--pc-color-border-weakest)]", Il = "[background:var(--pc-color-switcher-indicator,var(--pc-resolved-theme-action-background))] data-[theme=secondary]:[background:var(--pc-color-switcher-indicator,var(--pc-resolved-theme-surface))]", Ll = (e) => typeof e == "string" || typeof e == "number", Rl = (e) => Ll(e) ? String(e) : Array.isArray(e) ? e.map((e) => Rl(e)).join(" ") : "", zl = (e, t) => e === "danger" ? Y(t ? "text-inherit" : "text-[var(--pc-resolved-context-foreground)]", "hover:[background:var(--pc-resolved-context-tinted-hover)] hover:text-[var(--pc-resolved-context-foreground)]") : Y(t ? "text-inherit" : "text-[var(--pc-color-foreground-muted)]", "hover:[background:var(--pc-resolved-theme-surface)]"), Bl = ({ hostNode: e, probeExpandedWidth: t }) => {
	let n = Math.ceil(e.clientWidth), r = Math.ceil(e.parentElement?.clientWidth ?? 0);
	return t ? Math.max(n, r) : n > 0 && r > 0 ? Math.min(n, r) : r > 0 ? r : n;
};
function Vl({ options: e, value: t, onChange: n, variant: r = "default", size: i, disabled: a = !1, allowReselect: o = !1, className: s, optionClassName: c, activeOptionClassName: l, inactiveOptionClassName: u, ariaLabel: d, navigation: f, overflowBehaviour: p = "dropdown", overflowMode: m = "auto", skeleton: h = !1 }) {
	let g = wn(i ?? Cl[r], Cl[r]), v = Yt("secondary"), [y, b] = ci(!1), [x, S] = ci(!1), [C, w] = ci(() => p !== "dropdown" || m !== "auto"), [T, E] = ci(!1), D = si(null), O = fl(D), A = si(null), j = si(null), M = si(null), N = si(null), P = si(null), F = si(null), I = si(!1), R = si(p !== "dropdown" || m !== "auto"), { setContainerNode: z, registerOption: ee, indicator: B } = pl({
		activeKey: t,
		dependencies: [
			e,
			g,
			!!f
		]
	});
	ri(() => {
		I.current = x;
	}, [x]), ri(() => {
		R.current = C;
	}, [C]);
	let V = ti(() => {
		P.current !== null && (window.clearTimeout(P.current), P.current = null);
	}, []), H = ti((e, t = {}) => {
		let { immediate: n = !1 } = t, r = () => {
			F.current = null, S((t) => t === e ? t : (t && !e && E(!1), e)), w(!0);
		};
		n || !R.current ? (V(), r()) : e === I.current ? (F.current = null, V()) : (F.current = e, V(), P.current = window.setTimeout(() => {
			P.current = null, F.current !== null && r();
		}, gl));
	}, [V]);
	ri(() => () => {
		V();
	}, [V]);
	let U = ti((e) => {
		D.current = e;
	}, []), te = ti((e) => {
		j.current = e, M.current = null, z(e);
	}, [z]), W = ti((e) => {
		j.current = e, M.current = e, z(null);
	}, [z]), G = ti(() => {
		if (p === "scroll" || m === "full") {
			V(), F.current = null, E(!1), S(!1), w(!0);
			return;
		}
		if (m === "collapsed") {
			V(), F.current = null, S(!0), w(!0);
			return;
		}
		let e = D.current, t = N.current;
		if (!e || !t) return;
		let n = Math.ceil(t.scrollWidth), r = I.current, i = Bl({
			hostNode: e,
			probeExpandedWidth: r
		});
		if (i <= 0 || n <= 0) return;
		let a = r ? n > i - hl : n > i + ml;
		H(a);
	}, [
		H,
		V,
		p,
		m
	]), ne = x;
	m === "collapsed" ? ne = !0 : m === "full" && (ne = !1);
	let re = p === "dropdown" && ne;
	ai(() => {
		let e = A.current, t = D.current;
		if (!e || e.isConnected || !t) return;
		let n = !1;
		return queueMicrotask(() => {
			if (n || !t.isConnected || A.current !== e) return;
			let r = t.ownerDocument;
			r.activeElement && r.activeElement !== r.body || (re ? t.querySelector("[data-switcher-mode=\"collapsed\"] button[aria-haspopup=\"menu\"]:not(:disabled)") : t.querySelector("[role=\"radio\"][aria-checked=\"true\"]:not(:disabled)") ?? t.querySelector("[role=\"radio\"]:not(:disabled)"))?.focus({ preventScroll: !0 });
		}), () => {
			n = !0;
		};
	}, [re]);
	let K = p === "dropdown" && m === "auto" && !C;
	ri(() => {
		if (!a) return;
		let e = requestAnimationFrame(() => {
			E(!1);
		});
		return () => {
			cancelAnimationFrame(e);
		};
	}, [a]), ai(() => {
		if (p === "scroll") return;
		let e = null, t = () => {
			e !== null && cancelAnimationFrame(e), e = requestAnimationFrame(() => {
				e = null, a && E(!1), G();
			});
		};
		t();
		let n = typeof ResizeObserver == "function" ? new ResizeObserver(() => {
			t();
		}) : null;
		if (n) {
			let e = /* @__PURE__ */ new Set(), t = (t) => {
				t && !e.has(t) && (e.add(t), n.observe(t));
			}, r = D.current;
			t(r), t(j.current), t(N.current), t(r?.parentElement ?? null), t(r?.parentElement?.parentElement ?? null);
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
		G
	]);
	let q = re && !a && T, ie = X(Pl, l), ae = X(Fl, u), oe = X("pointer-events-none absolute rounded-[var(--pc-radius-full)]", Il, y ? "transition-[top,left,width,height] duration-[var(--pc-motion-duration-disclosure,160ms)] ease-[var(--pc-motion-ease-reveal)]" : "transition-none"), se = f?.canGoPrevious ?? !0, J = f?.canGoNext ?? !0, ce = X(jl, Al(g, !0), "z-20 shrink-0 disabled:opacity-50", ae, f?.buttonClassName), le = oi(() => e.find((e) => e.value === t) ?? null, [e, t]), ue = oi(() => le ? Ll(le.label) ? le.label : le.ariaLabel ?? le.label : null, [le]), de = Y("inline-flex shrink-0 items-center justify-center text-current", or(El, g), "[&>svg]:h-full [&>svg]:w-full"), fe = (e, t) => t ? /* @__PURE__ */ $(di, { children: [/* @__PURE__ */ Q("span", {
		"data-pc-ui": "",
		className: de,
		children: t
	}), e] }) : e, pe = oi(() => e.map((e) => {
		let r = e.value === t, i = e.disabled === !0, s = r && !o, c = e.trailingAction, l = Ll(e.label) ? e.label : e.ariaLabel ?? e.label;
		return {
			id: e.value,
			label: l,
			icon: e.leadingIcon,
			theme: r ? "neutral" : void 0,
			selected: r,
			disabled: i || s,
			suppressDisabledCursor: s && !i,
			onSelect: () => {
				a || i || s || (y || b(!0), n(e.value));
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
		y,
		n,
		e,
		t
	]), me = X(_l, tt, !h && K && "invisible pointer-events-none", a ? "opacity-60 pointer-events-none" : "", s), he = X(yl, p === "scroll" ? bl : "overflow-hidden", or(wl, g)), ge = X(xl, or(wl, g)), _e = X(Sl, or(wl, g)), ve = X(jl, Al(g), c, ie, Il, "z-20 min-w-0 flex-1 justify-start gap-2 px-3"), ye = X(jl, or(Ol, g), ae, "z-20 shrink-0"), be = ii(), xe = `${be}-menu`, Se = (t) => {
		a || e.length === 0 || (t.currentTarget.focus({ preventScroll: !0 }), E(!0));
	}, Ce = (t) => {
		a || e.length === 0 || (t.currentTarget.focus({ preventScroll: !0 }), E((e) => !e));
	}, we = /* @__PURE__ */ $("div", {
		"data-pc-ui": "",
		"aria-hidden": !0,
		ref: N,
		className: _e,
		"data-switcher-measurement": "true",
		children: [
			f && /* @__PURE__ */ Q("button", {
				"data-pc-ui": "",
				type: "button",
				tabIndex: -1,
				disabled: a || !se,
				className: ce,
				children: f.previousIcon ?? "<"
			}),
			e.map(({ value: e, label: n, leadingIcon: r, disabled: i, trailingAction: o }) => {
				let s = e === t, l = !!o, u = s ? ie : ae, d = l ? u : void 0, f = l ? void 0 : u, p = X(jl, Al(g), or(kl, g), c, r ? "gap-2" : void 0, l ? "min-w-0 flex-auto bg-transparent pr-0.5" : void 0, f, i ? "opacity-50 cursor-not-allowed" : ""), m = X(Nl, d, i ? "opacity-50" : void 0), h = X(jl, or(Tl, g), "shrink-0 rounded-[inherit] bg-transparent", zl(o?.theme, s), o?.disabled ? "opacity-50 cursor-not-allowed" : void 0);
				return o ? /* @__PURE__ */ $("div", {
					"data-pc-ui": "",
					className: m,
					"data-theme": s ? v : void 0,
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
				disabled: a || !J,
				className: ce,
				children: f.nextIcon ?? ">"
			})
		]
	});
	if (h) {
		let t = X(jl, Al(g), or(kl, g), c, "cursor-default"), n = X(jl, Al(g, !0), f?.buttonClassName, "cursor-default");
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
						children: /* @__PURE__ */ Q(k, { className: "h-4 w-4 rounded-full" })
					}),
					e.map(({ value: e, label: n }) => {
						let r = Rl(n).trim().length;
						return /* @__PURE__ */ Q("div", {
							"data-pc-ui": "",
							className: t,
							children: /* @__PURE__ */ Q(k, {
								className: "h-3 rounded-full",
								style: { width: `${String(Math.max(4, Math.min(r, 14)))}ch` }
							})
						}, e);
					}),
					f && /* @__PURE__ */ Q("div", {
						"data-pc-ui": "",
						className: n,
						children: /* @__PURE__ */ Q(k, { className: "h-4 w-4 rounded-full" })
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
			e.target instanceof HTMLElement && (A.current = e.target);
		},
		onBlurCapture: (e) => {
			if (e.currentTarget.contains(e.relatedTarget)) return;
			if (e.relatedTarget) {
				A.current = null;
				return;
			}
			let t = e.target;
			queueMicrotask(() => {
				A.current === t && t.isConnected && t.ownerDocument.activeElement !== t && (A.current = null);
			});
		},
		children: [re ? /* @__PURE__ */ $("div", {
			"data-pc-ui": "",
			role: "group",
			"aria-label": d,
			className: ge,
			ref: W,
			"data-switcher-mode": "collapsed",
			children: [
				f && /* @__PURE__ */ Q("button", {
					"data-pc-ui": "",
					type: "button",
					"aria-label": f.previousAriaLabel ?? "Previous",
					disabled: a || !se,
					className: ce,
					onClick: () => {
						!a && se && (y || b(!0), f.onPrevious());
					},
					children: f.previousIcon ?? "<"
				}),
				/* @__PURE__ */ Q("button", {
					"data-pc-ui": "",
					id: be,
					type: "button",
					"aria-haspopup": "menu",
					"aria-expanded": q,
					"aria-controls": xe,
					"aria-label": d,
					disabled: a || e.length === 0,
					className: ve,
					"data-theme": v,
					onClick: Se,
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
					"aria-controls": xe,
					disabled: a || e.length === 0,
					className: ye,
					onClick: Ce,
					children: /* @__PURE__ */ Q("span", {
						"data-pc-ui": "",
						className: X(L({ isOpen: q }), or(Dl, g), "inline-flex items-center justify-center [&>svg]:h-full [&>svg]:w-full"),
						children: /* @__PURE__ */ Q(_, {})
					})
				}),
				f && /* @__PURE__ */ Q("button", {
					"data-pc-ui": "",
					type: "button",
					"aria-label": f.nextAriaLabel ?? "Next",
					disabled: a || !J,
					className: ce,
					onClick: () => {
						!a && J && (y || b(!0), f.onNext());
					},
					children: f.nextIcon ?? ">"
				}),
				/* @__PURE__ */ Q(uc, {
					id: xe,
					options: pe,
					selectionMode: "single",
					isOpen: q,
					align: "start",
					widthMode: "content",
					usePortal: !0,
					anchorRef: M,
					labelledBy: be,
					onRequestClose: () => {
						E(!1);
					}
				})
			]
		}) : /* @__PURE__ */ Q(za, {
			direction: O,
			children: /* @__PURE__ */ $($c, {
				"data-pc-ui": "",
				value: t,
				disabled: a,
				onValueChange: (e) => {
					b(!0), n(e);
				},
				onKeyDownCapture: Ml,
				onKeyDown: Ml,
				"aria-label": d,
				className: he,
				ref: te,
				"data-switcher-mode": "full",
				children: [
					B.ready && /* @__PURE__ */ Q("div", {
						"data-pc-ui": "",
						"aria-hidden": !0,
						className: oe,
						"data-theme": v,
						style: {
							top: B.top,
							left: B.left,
							width: B.width,
							height: B.height
						}
					}),
					f && /* @__PURE__ */ Q("button", {
						"data-pc-ui": "",
						type: "button",
						"aria-label": f.previousAriaLabel ?? "Previous",
						disabled: a || !se,
						className: ce,
						onClick: () => {
							!a && se && (y || b(!0), f.onPrevious());
						},
						children: f.previousIcon ?? "<"
					}),
					e.map(({ value: e, label: r, leadingIcon: i, disabled: s, ariaLabel: l, trailingAction: u }) => {
						let d = e === t, f = d ? v : void 0, p = !!u, m = d ? ie : ae, h = p ? m : void 0, _ = p ? void 0 : m, x = X(jl, Al(g), or(kl, g), c, i ? "gap-2" : void 0, p ? "min-w-0 flex-auto bg-transparent pr-0.5" : void 0, _, s ? "opacity-50 cursor-not-allowed" : ""), S = X(Nl, h, a || s ? "opacity-50 cursor-not-allowed" : void 0), C = X(jl, or(Tl, g), "shrink-0 rounded-[inherit] bg-transparent", zl(u?.theme, d), u?.disabled ? "opacity-50 cursor-not-allowed" : void 0), w = () => {
							d && !o || a || s || (y || b(!0), n(e));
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
							ref: ee(e),
							className: S,
							"data-theme": f,
							onClick: (e) => {
								e.target instanceof Element && !e.target.closest("button") && e.currentTarget.querySelector("[role=\"radio\"]")?.click();
							},
							children: [/* @__PURE__ */ Q(ll, {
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
						}, e) : /* @__PURE__ */ Q(ll, {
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
								ref: ee(e),
								...T,
								children: fe(r, i)
							})
						}, e);
					}),
					f && /* @__PURE__ */ Q("button", {
						"data-pc-ui": "",
						type: "button",
						"aria-label": f.nextAriaLabel ?? "Next",
						disabled: a || !J,
						className: ce,
						onClick: () => {
							!a && J && (y || b(!0), f.onNext());
						},
						children: f.nextIcon ?? ">"
					})
				]
			})
		}), we]
	});
}
// ../ui-foundation/src/lib/NavigationList.tsx
var Hl = Y("outline-none focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-0", "focus-visible:outline-[var(--pc-color-button-focus-ring,var(--pc-resolved-theme-foreground))]", "focus-visible:ring-[3px] focus-visible:ring-[var(--pc-color-depth-2)]");
Y("relative min-w-0 flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-1.5 text-sm font-medium leading-5 whitespace-nowrap transition-colors cursor-pointer disabled:cursor-not-allowed disabled:text-[var(--pc-color-foreground-muted)]", Hl), Y("relative inline-flex min-h-8 min-w-0 w-full items-center justify-between gap-3 rounded-[var(--pc-radius-lg)] px-2 py-1.5 text-start text-sm font-medium leading-5 transition-colors cursor-pointer disabled:cursor-not-allowed disabled:opacity-60", Hl), Qr(function({ className: e, size: t = "default", compact: n = !1, ...r }, i) {
	return /* @__PURE__ */ Q("button", {
		"data-pc-ui": "",
		ref: i,
		type: "button",
		"data-slot": "sidebar-menu-button",
		"data-sidebar": "menu-button",
		"data-size": t,
		"data-compact": n,
		className: X("flex w-full min-w-0 items-center gap-2 overflow-hidden rounded-[var(--pc-radius-md)] p-2 text-left text-sm text-[var(--pc-resolved-theme-foreground)] transition-colors motion-reduce:transition-none", "hover:bg-[var(--pc-color-depth-2)] aria-expanded:bg-[var(--pc-color-depth-2)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--pc-resolved-theme-foreground)] disabled:pointer-events-none disabled:opacity-50", n ? "size-8 justify-center p-0" : t === "lg" ? "h-12" : "h-8", e),
		...r
	});
});
// ../../node_modules/@base-ui/react/scroll-area/root/ScrollAreaRootContext.mjs
var Ul = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (Ul.displayName = "ScrollAreaRootContext");
function Wl() {
	let e = Z.useContext(Ul);
	if (e === void 0) throw Error(process.env.NODE_ENV === "production" ? an(53) : "Base UI: ScrollAreaRootContext is missing. ScrollArea parts must be placed within <ScrollArea.Root>.");
	return e;
}
// ../../node_modules/@base-ui/react/scroll-area/utils/getOffset.mjs
function Gl(e, t, n) {
	if (!e) return 0;
	let r = getComputedStyle(e), i = `${t}${n === "x" ? "Inline" : "Block"}`, a = parseFloat(r[`${i}Start`]);
	return n === "x" && t === "margin" ? a * 2 : a + parseFloat(r[`${i}End`]);
}
// ../../node_modules/@base-ui/react/scroll-area/root/ScrollAreaRootDataAttributes.mjs
var Kl = "data-has-overflow-x", ql = "data-has-overflow-y", Jl = "data-overflow-x-start", Yl = "data-overflow-x-end", Xl = "data-overflow-y-start", Zl = "data-overflow-y-end", Ql = (e) => (t) => t ? { [e]: "" } : null, $l = {
	hasOverflowX: Ql(Kl),
	hasOverflowY: Ql(ql),
	overflowXStart: Ql(Jl),
	overflowXEnd: Ql(Yl),
	overflowYStart: Ql(Xl),
	overflowYEnd: Ql(Zl),
	cornerHidden: () => null
}, eu = "--scroll-area-corner-height", tu = "--scroll-area-corner-width", nu = "data-orientation", ru = {
	x: 0,
	y: 0
}, iu = {
	width: 0,
	height: 0
}, au = {
	xStart: !1,
	xEnd: !1,
	yStart: !1,
	yEnd: !1
}, ou = {
	x: !0,
	y: !0,
	corner: !0
}, su = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: r, overflowEdgeThreshold: i, style: a, ...o } = e, { xStart: s, xEnd: c, yStart: l, yEnd: u } = cu(i), d = gr(), f = ln(), p = ln(), { nonce: m, disableStyleElements: h } = be(), [g, _] = Z.useState(!1), [v, y] = Z.useState(!1), [b, x] = Z.useState(!1), [S, C] = Z.useState(!1), [w, T] = Z.useState(!1), [E, D] = Z.useState(iu), [O, k] = Z.useState(iu), [A, j] = Z.useState(au), [M, N] = Z.useState(ou), P = Z.useRef(null), F = Z.useRef(null), I = Z.useRef(null), L = Z.useRef(null), R = Z.useRef(null), z = Z.useRef(null), ee = Z.useRef(null), B = Z.useRef(null), V = Z.useRef(0), H = Z.useRef(0), U = Z.useRef(0), te = Z.useRef(0), W = Z.useRef("vertical"), G = Z.useRef(ru), ne = Z.useRef(null);
	function re(e) {
		let t = e ? x : y, n = e ? f : p;
		t(!0), n.start(500, () => {
			t(!1);
		});
	}
	let K = nt((e) => {
		let t = e.x - G.current.x, n = e.y - G.current.y;
		G.current = e, n !== 0 && re(!0), t !== 0 && re(!1);
	}), q = nt(() => {
		let e = F.current;
		e && ne.current === null && (ne.current = e.style.scrollSnapType, e.style.scrollSnapType = "none");
	}), ie = nt((e) => {
		if (e.button !== 0 || B.current !== null && (W.current === "vertical" ? R.current : z.current)?.hasPointerCapture(B.current)) return;
		B.current = e.pointerId, V.current = e.clientY, H.current = e.clientX, W.current = e.currentTarget.getAttribute(nu);
		let t = F.current;
		t && (U.current = t.scrollTop, te.current = t.scrollLeft, q()), (W.current === "vertical" ? R.current : z.current)?.setPointerCapture(e.pointerId);
	}), ae = nt((e) => {
		if (e.pointerId !== B.current) return;
		B.current = null, (W.current === "vertical" ? x : y)(!1), ne.current !== null && (F.current && (F.current.style.scrollSnapType = ne.current), ne.current = null);
		let t = W.current === "vertical" ? R.current : z.current;
		t?.hasPointerCapture(e.pointerId) && t.releasePointerCapture(e.pointerId);
	}), oe = nt((e) => {
		if (e.pointerId !== B.current) return;
		if (e.buttons % 2 == 0) {
			ae(e);
			return;
		}
		let t = F.current;
		if (!t) return;
		let n = W.current === "vertical", r = n ? R.current : z.current, i = n ? I.current : L.current;
		if (!r || !i) return;
		let a = n ? "y" : "x", o = Gl(i, "padding", a), s = Gl(r, "margin", a), c = n ? r.offsetHeight : r.offsetWidth, l = (n ? i.offsetHeight : i.offsetWidth) - c - o - s, u = n ? e.clientY - V.current : e.clientX - H.current, d = l <= 0 ? 0 : u / l, f = n ? t.scrollHeight : t.scrollWidth, p = n ? t.clientHeight : t.clientWidth, m = (n ? U.current : te.current) + d * (f - p);
		n ? t.scrollTop = m : t.scrollLeft = m, e.preventDefault(), re(n);
	});
	function se(e) {
		C(e.pointerType === "touch");
	}
	function J(e) {
		if (se(e), e.pointerType !== "touch") {
			let t = yr(P.current, e.target);
			_(t);
		}
	}
	let ce = Z.useMemo(() => ({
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
	]), le = {
		role: "presentation",
		onPointerEnter: J,
		onPointerMove: J,
		onPointerDown: se,
		onPointerLeave() {
			_(!1);
		},
		style: {
			position: "relative",
			[eu]: `${E.height}px`,
			[tu]: `${E.width}px`
		}
	}, ue = At("div", e, {
		state: ce,
		ref: [t, P],
		props: [le, o],
		stateAttributesMapping: $l
	}), de = Z.useMemo(() => ({
		handlePointerDown: ie,
		handlePointerMove: oe,
		handlePointerUp: ae,
		handleScroll: K,
		disableViewportSnap: q,
		cornerSize: E,
		setCornerSize: D,
		thumbSize: O,
		setThumbSize: k,
		hasMeasuredScrollbar: w,
		setHasMeasuredScrollbar: T,
		touchModality: S,
		cornerRef: ee,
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
		viewportState: ce,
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
		K,
		q,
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
		ce,
		s,
		c,
		l,
		u
	]);
	return /*#__PURE__*/ $(Ul.Provider, {
		value: de,
		children: [!h && ke.getElement(m), ue]
	});
});
process.env.NODE_ENV !== "production" && (su.displayName = "ScrollAreaRoot");
function cu(e) {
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
var lu = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (lu.displayName = "ScrollAreaViewportContext");
function uu() {
	let e = Z.useContext(lu);
	if (e === void 0) throw Error(process.env.NODE_ENV === "production" ? an(55) : "Base UI: ScrollAreaViewportContext missing. ScrollAreaViewport parts must be placed within <ScrollArea.Viewport>.");
	return e;
}
// ../../node_modules/@base-ui/react/scroll-area/viewport/ScrollAreaViewportCssVars.mjs
var du = "--scroll-area-overflow-x-start", fu = "--scroll-area-overflow-x-end", pu = "--scroll-area-overflow-y-start", mu = "--scroll-area-overflow-y-end", hu = "--scroll-area-thumb-height", gu = "--scroll-area-thumb-width", _u = [
	du,
	fu,
	pu,
	mu
], vu = !1;
function yu() {
	vu || qe || (typeof CSS < "u" && "registerProperty" in CSS && _u.forEach((e) => {
		try {
			CSS.registerProperty({
				name: e,
				syntax: "<length>",
				inherits: !1,
				initialValue: "0px"
			});
		} catch {}
	}), vu = !0);
}
var bu = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, ...a } = e, { viewportRef: o, scrollbarYRef: s, scrollbarXRef: c, thumbYRef: l, thumbXRef: u, cornerRef: d, cornerSize: f, setCornerSize: p, setThumbSize: m, rootId: h, setHiddenState: g, hiddenState: _, setHasMeasuredScrollbar: v, handleScroll: y, touchModality: b, setHovering: x, setOverflowEdges: S, overflowEdgeThreshold: C, viewportState: w } = Wl(), T = cn(), E = Z.useRef(!0), D = Z.useRef([
		NaN,
		NaN,
		NaN,
		NaN
	]), O = ln(), k = ln(), A = nt(() => {
		let e = o.current, t = s.current, n = c.current, r = l.current, i = u.current, a = d.current;
		if (!e) return;
		let h = e.scrollHeight, _ = e.scrollWidth, y = e.clientHeight, b = e.clientWidth, x = e.scrollTop, w = e.scrollLeft, E = D.current, O = Number.isNaN(E[0]);
		if (E[0] = y, E[1] = h, E[2] = b, E[3] = _, O && v(!0), h === 0 || _ === 0) return;
		let k = xu(e), A = k.y, j = k.x, M = b / _, N = y / h, P = Math.max(0, _ - b), F = Math.max(0, h - y), I = 0, L = 0;
		j || (I = G(T === "rtl" ? -w : w, P), L = P - I);
		let R = A ? 0 : G(x, F), z = A ? 0 : F - R, ee = j ? 0 : b, B = A ? 0 : y, V = 0, H = 0;
		!j && !A && (V = t?.offsetWidth || 0, H = n?.offsetHeight || 0);
		let U = f.width === 0 && f.height === 0, te = U ? V : 0, W = U ? H : 0, ne = Gl(n, "padding", "x"), re = Gl(t, "padding", "y"), K = Gl(i, "margin", "x"), q = Gl(r, "margin", "y"), ie = ee - ne - K, ae = B - re - q, oe = n ? Math.min(n.offsetWidth - te, ie) : ie, se = t ? Math.min(t.offsetHeight - W, ae) : ae, J = Math.max(16, oe * M), ce = Math.max(16, se * N);
		if (m((e) => Su(e, {
			width: J,
			height: ce
		})), t && r) {
			let e = Cu(r, hu, x, F, h, ce, t.offsetHeight - ce - re - q);
			r.style.transform = `translate3d(0,${e}px,0)`;
		}
		if (n && i) {
			let e = n.offsetWidth - J - ne - K, t = Cu(i, gu, T === "rtl" ? -w : w, P, _, J, e);
			i.style.transform = `translate3d(${T === "rtl" ? -t : t}px,0,0)`;
		}
		let le = [
			I,
			L,
			R,
			z
		];
		_u.forEach((t, n) => {
			e.style.setProperty(t, `${le[n]}px`);
		}), a && p((e) => Su(e, {
			width: V,
			height: H
		})), g((e) => Su(e, k));
		let ue = {
			xStart: !j && I > C.xStart,
			xEnd: !j && L > C.xEnd,
			yStart: !A && R > C.yStart,
			yEnd: !A && z > C.yEnd
		};
		S((e) => Su(e, ue));
	});
	it(() => {
		yu();
	}, []), it(() => {
		queueMicrotask(A);
	}, [
		A,
		_,
		T,
		C.xStart,
		C.xEnd,
		C.yStart,
		C.yEnd
	]), it(() => {
		o.current?.matches(":hover") && x(!0);
	}, [o, x]), it(() => {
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
		className: ke.className,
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
	}, N = At("div", e, {
		ref: [t, o],
		state: w,
		props: [M, a],
		stateAttributesMapping: $l
	}), P = Z.useMemo(() => ({ computeThumbPosition: A }), [A]);
	return /*#__PURE__*/ Q(lu.Provider, {
		value: P,
		children: N
	});
});
process.env.NODE_ENV !== "production" && (bu.displayName = "ScrollAreaViewport");
function xu(e) {
	let t = e.clientHeight >= e.scrollHeight, n = e.clientWidth >= e.scrollWidth;
	return {
		y: t,
		x: n,
		corner: t || n
	};
}
function Su(e, t) {
	for (let n in t) if (e[n] !== t[n]) return t;
	return e;
}
function Cu(e, t, n, r, i, a, o) {
	let s = he(n, 0, r), c = n - s, l = Math.max(16, a * i / (i + Math.abs(c)));
	return e.style.setProperty(t, c ? `${l}px` : ""), (r ? s / r * o : 0) + (c > 0 ? a - l : 0);
}
// ../../node_modules/@base-ui/react/scroll-area/scrollbar/ScrollAreaScrollbarContext.mjs
var wu = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (wu.displayName = "ScrollAreaScrollbarContext");
function Tu() {
	let e = Z.useContext(wu);
	if (e === void 0) throw Error(process.env.NODE_ENV === "production" ? an(54) : "Base UI: ScrollAreaScrollbarContext is missing. ScrollAreaScrollbar parts must be placed within <ScrollArea.Scrollbar>.");
	return e;
}
// ../../node_modules/@base-ui/react/scroll-area/scrollbar/ScrollAreaScrollbar.mjs
var Eu = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: r, orientation: i = "vertical", keepMounted: a = !1, style: o, ...s } = e, { hovering: c, scrollingX: l, scrollingY: u, hiddenState: d, scrollbarYRef: f, scrollbarXRef: p, viewportRef: m, thumbYRef: h, thumbXRef: g, handlePointerDown: _, handlePointerUp: v, handleScroll: y, disableViewportSnap: b, rootId: x, thumbSize: S, hasMeasuredScrollbar: C, viewportState: w } = Wl(), T = i === "vertical", E = {
		...w,
		hovering: c,
		scrolling: T ? u : l,
		orientation: i
	}, D = cn(), O = !C && !a, k = T ? d.y : d.x, A = a || !k;
	Z.useEffect(() => {
		if (!A) return;
		let e = m.current, t = T ? f.current : p.current;
		if (!t) return;
		function n(t) {
			if (!e || t.ctrlKey) return;
			let n = !T, r = n ? "scrollLeft" : "scrollTop", i = n ? t.deltaX : t.deltaY;
			if (i === 0) return;
			let a = n ? e.scrollWidth - e.clientWidth : e.scrollHeight - e.clientHeight, o = n && D === "rtl" ? -a : 0, s = n && D === "rtl" ? 0 : a, c = e[r];
			c <= o && i < 0 || c >= s && i > 0 || (t.preventDefault(), e[r] = Math.min(s, Math.max(o, c + i)), y({
				x: e.scrollLeft,
				y: e.scrollTop
			}));
		}
		return zt(t, "wheel", n, { passive: !1 });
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
			let t = Zt(e.nativeEvent), n = T ? h.current : g.current;
			if (n && yr(n, t)) return;
			let r = m.current;
			if (!r) return;
			let i = T ? f.current : p.current;
			if (!n || !i) return;
			let a = T ? "y" : "x", o = Gl(n, "margin", a), s = Gl(i, "padding", a), c = T ? n.offsetHeight : n.offsetWidth, l = i.getBoundingClientRect(), u = T ? e.clientY - l.top - c / 2 - s + o / 2 : e.clientX - l.left - c / 2 - s + o / 2, d = T ? r.scrollHeight : r.scrollWidth, v = T ? r.clientHeight : r.clientWidth, x = (T ? i.offsetHeight : i.offsetWidth) - c - s - o;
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
				bottom: `var(${eu})`,
				insetInlineEnd: 0,
				[hu]: `${S.height}px`
			} : {
				insetInlineStart: 0,
				insetInlineEnd: `var(${tu})`,
				bottom: 0,
				[gu]: `${S.width}px`
			}
		}
	}, M = At("div", e, {
		ref: [t, T ? f : p],
		state: E,
		props: [j, s],
		stateAttributesMapping: $l
	});
	return A ? /*#__PURE__*/ Q(wu.Provider, {
		value: i,
		children: M
	}) : null;
});
process.env.NODE_ENV !== "production" && (Eu.displayName = "ScrollAreaScrollbar");
// ../../node_modules/@base-ui/react/scroll-area/content/ScrollAreaContent.mjs
var Du = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, ...a } = e, { computeThumbPosition: o } = uu(), { hasMeasuredScrollbar: s, viewportState: c } = Wl(), l = Z.useRef(null), u = Z.useRef(s);
	return it(() => {
		if (typeof ResizeObserver > "u") return;
		let e = !1, t = new ResizeObserver(() => {
			!e && (e = !0, !u.current) || o();
		});
		return l.current && t.observe(l.current), () => {
			t.disconnect();
		};
	}, [o]), At("div", e, {
		ref: [t, l],
		state: c,
		stateAttributesMapping: $l,
		props: [{
			role: "presentation",
			style: { minWidth: "fit-content" }
		}, a]
	});
});
process.env.NODE_ENV !== "production" && (Du.displayName = "ScrollAreaContent");
// ../../node_modules/@base-ui/react/scroll-area/thumb/ScrollAreaThumb.mjs
var Ou = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, ...a } = e, { thumbYRef: o, thumbXRef: s, handlePointerDown: c, handlePointerMove: l, handlePointerUp: u, scrollingX: d, scrollingY: f, hasMeasuredScrollbar: p } = Wl(), m = Tu(), h = m === "vertical";
	return At("div", e, {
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
process.env.NODE_ENV !== "production" && (Ou.displayName = "ScrollAreaThumb");
// ../../node_modules/@base-ui/react/scroll-area/corner/ScrollAreaCorner.mjs
var ku = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, ...a } = e, { cornerRef: o, cornerSize: s, hiddenState: c } = Wl(), l = At("div", e, {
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
process.env.NODE_ENV !== "production" && (ku.displayName = "ScrollAreaCorner");
// ../ui-foundation/src/lib/ScrollArea.tsx
var Au = Xr(!1);
function ju({ orientation: e }) {
	return /* @__PURE__ */ Q(Eu, {
		"data-slot": "scroll-area-scrollbar",
		orientation: e,
		className: Y("z-30 flex touch-none select-none p-px opacity-0 transition-opacity motion-reduce:transition-none", "data-[hovering]:opacity-100 data-[scrolling]:opacity-100 group-focus-within/scroll-area:opacity-100", e === "vertical" ? "w-2" : "h-2 flex-col"),
		children: /* @__PURE__ */ Q(Ou, {
			"data-slot": "scroll-area-thumb",
			className: "relative flex-1 rounded-[var(--pc-radius-sm,0px)] bg-[var(--pc-color-foreground,var(--pc-resolved-theme-foreground))] forced-colors:bg-[CanvasText]"
		})
	});
}
function Mu({ children: e, className: t, style: n, orientation: r = "vertical", scrollable: i = !0, viewportFill: a = !0, observeContent: o = !1 }) {
	if (!ni(Au)) return e;
	let s = e.props.role ?? (e.type === "nav" ? "navigation" : void 0) ?? (e.type === "ul" || e.type === "ol" ? "list" : void 0), c = o ? Yr(e, {}, /* @__PURE__ */ Q(Du, {
		style: { minWidth: 0 },
		children: e.props.children
	})) : e;
	return /* @__PURE__ */ $(su, {
		"data-slot": "scroll-area",
		hidden: e.props.hidden,
		className: Y("pc-scroll-area group/scroll-area relative flex min-h-0 min-w-0 flex-col", t),
		style: n,
		children: [
			/* @__PURE__ */ Q(bu, {
				role: s,
				"data-pc-scroll-area-viewport": "",
				className: Y("pc-scroll-area-viewport min-h-0 min-w-0 max-h-[inherit] rounded-[inherit] outline-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--pc-color-input-focus-ring)]", a ? "h-full flex-1" : "h-auto flex-[0_1_auto]"),
				style: {
					overflowX: i && r !== "vertical" ? "auto" : "hidden",
					overflowY: i && r !== "horizontal" ? "auto" : "hidden"
				},
				render: c
			}),
			i && r !== "horizontal" && /* @__PURE__ */ Q(ju, { orientation: "vertical" }),
			i && r !== "vertical" && /* @__PURE__ */ Q(ju, { orientation: "horizontal" }),
			/* @__PURE__ */ Q(ku, {})
		]
	});
}
// ../ui-foundation/src/lib/layout/contentFooterLayout.ts
var Nu = "flex max-h-full min-h-0 min-w-0 flex-col", Pu = "min-h-0 min-w-0 flex-[0_1_auto]", Fu = "min-h-0 min-w-0 max-h-[50%] shrink-0 overflow-y-auto overscroll-y-contain";
Y("z-10 shrink-0 border-t border-[var(--pc-color-border)] bg-[var(--pc-resolved-theme-surface)]", "px-[var(--pc-space-workspace-action-rail-inline-inset,var(--pc-resolved-space-inset-spacious,1rem))]", "py-[var(--pc-space-workspace-action-rail-block-inset,var(--pc-resolved-space-inset,0.75rem))]");
var Iu = Y("flex shrink-0 flex-wrap items-center justify-end", "gap-[var(--pc-resolved-space-inline-gap,0.5rem)]");
// ../ui-foundation/src/lib/dialogDismissal.ts
function Lu(e, t, n, r = !1) {
	let [i, a] = ci(!1);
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
function Ru({ visible: e, keepLayout: t = !1, resetScrollOnReveal: n = !1, children: r, style: i, onScrollCapture: a, ...o }) {
	let s = Kt() && e, c = si(/* @__PURE__ */ new Map());
	return Er(() => {
		if (s) for (let [e, [t, n]] of c.current) e.isConnected ? (e.scrollTop = t, e.scrollLeft = n) : c.current.delete(e);
	}, [s]), /* @__PURE__ */ Q(vt, {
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
var zu = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (zu.displayName = "DialogRootContext");
function Bu(e) {
	let t = Z.useContext(zu);
	if (!e && t === void 0) throw Error(process.env.NODE_ENV === "production" ? an(27) : "Base UI: DialogRootContext is missing. Dialog parts must be placed within <Dialog.Root>.");
	return t;
}
// ../../node_modules/@base-ui/react/dialog/backdrop/DialogBackdrop.mjs
var Vu = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, forceRender: a = !1, ...o } = e, s = Bu(), c = s.useState("open"), l = s.useState("nested"), u = s.useState("mounted"), d = {
		open: c,
		transitionStatus: s.useState("transitionStatus")
	};
	return At("div", e, {
		state: d,
		ref: [s.context.backdropRef, t],
		stateAttributesMapping: sr,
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
process.env.NODE_ENV !== "production" && (Vu.displayName = "DialogBackdrop");
// ../../node_modules/@base-ui/react/dialog/description/DialogDescription.mjs
var Hu = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, id: a, ...o } = e, s = Bu(), c = gr(a);
	return s.useSyncedValueWithCleanup("descriptionElementId", c), At("p", e, {
		ref: t,
		props: [{ id: c }, o]
	});
});
process.env.NODE_ENV !== "production" && (Hu.displayName = "DialogDescription");
// ../../node_modules/@base-ui/react/dialog/portal/DialogPortalContext.mjs
var Uu = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (Uu.displayName = "DialogPortalContext");
function Wu() {
	let e = Z.useContext(Uu);
	if (e === void 0) throw Error(process.env.NODE_ENV === "production" ? an(26) : "Base UI: <Dialog.Portal> is missing.");
	return e;
}
// ../../node_modules/@base-ui/react/dialog/popup/DialogPopupCssVars.mjs
var Gu = "--nested-dialogs", Ku = "data-nested-dialog-open", qu = {
	...Xn,
	...un,
	nestedDialogOpen(e) {
		return e ? { [Ku]: "" } : null;
	}
}, Ju = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, finalFocus: a, initialFocus: o, ...s } = e, c = Bu(), l = c.useState("descriptionElementId"), u = c.useState("disablePointerDismissal"), d = c.useState("floatingRootContext"), f = c.useState("popupProps"), p = c.useState("modal"), h = c.useState("mounted"), g = c.useState("nested"), _ = c.useState("nestedOpenDialogCount"), v = c.useState("open"), y = c.useState("openMethod"), b = c.useState("titleElementId"), x = c.useState("transitionStatus"), S = c.useState("role"), C = d.useState("floatingId");
	Wu(), _r({
		open: v,
		ref: c.context.popupRef,
		onComplete() {
			v && c.context.onOpenChangeComplete?.(!0);
		}
	});
	let w = o === void 0 ? qn(c.context.popupRef) : o, T = _ > 0, E = c.useStateSetter("popupElement"), D = At("div", e, {
		state: {
			open: v,
			nested: g,
			transitionStatus: x,
			nestedDialogOpen: T
		},
		props: [
			f,
			{
				id: C,
				"aria-labelledby": b,
				"aria-describedby": l,
				role: S,
				...Ue,
				hidden: !h,
				onKeyDown(e) {
					F.has(e.key) && e.stopPropagation();
				},
				style: { [Gu]: _ }
			},
			s
		],
		ref: [
			t,
			c.context.popupRef,
			E
		],
		stateAttributesMapping: qu
	});
	return /*#__PURE__*/ Q(m, {
		context: d,
		openInteractionType: y,
		disabled: !h,
		closeOnFocusOut: !u,
		initialFocus: w,
		returnFocus: a,
		modal: p !== !1,
		restoreFocus: "popup",
		children: D
	});
});
process.env.NODE_ENV !== "production" && (Ju.displayName = "DialogPopup");
// ../../node_modules/@base-ui/react/dialog/portal/DialogPortal.mjs
var Yu = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { keepMounted: n = !1, ...r } = e, i = Bu(), a = i.useState("mounted"), o = i.useState("modal"), s = i.useState("open");
	return a || n ? /*#__PURE__*/ Q(Uu.Provider, {
		value: n,
		children: /*#__PURE__*/ $(vr, {
			ref: t,
			...r,
			children: [a && o === !0 && /*#__PURE__*/ Q(te, {
				ref: i.context.internalBackdropRef,
				inert: b(!s)
			}), e.children]
		})
	}) : null;
});
process.env.NODE_ENV !== "production" && (Yu.displayName = "DialogPortal");
// ../../node_modules/@base-ui/react/dialog/root/useDialogRoot.mjs
function Xu({ store: e, parentContext: t, isDrawer: n }) {
	let r = e.useState("open"), i = e.useState("disablePointerDismissal"), a = e.useState("modal"), o = e.useState("popupElement"), s = e.useState("floatingRootContext"), [c, l] = Z.useState(0), [u, d] = Z.useState(0), f = c === 0, p = vn(s, {
		outsidePressEvent() {
			return e.context.internalBackdropRef.current || e.context.backdropRef.current ? "intentional" : {
				mouse: a === "trap-focus" ? "sloppy" : "intentional",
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
			let n = Zt(t);
			if (f && !i) {
				if (a) {
					let t = e.context.internalBackdropRef.current, r = e.context.backdropRef.current;
					return t || r ? t === n || r === n || yr(n, o) && !n?.hasAttribute("data-base-ui-portal") : !0;
				}
				return !0;
			}
			return !1;
		},
		escapeKey: f
	});
	return ze(r && a === !0, o), e.useContextCallback("onNestedDialogOpen", (e, t) => {
		l(e), d(t);
	}), it(() => (t?.onNestedDialogOpen && (r ? t.onNestedDialogOpen(c + 1, u + +!!n) : t.onNestedDialogOpen(0, 0)), () => {
		t?.onNestedDialogOpen && r && t.onNestedDialogOpen(0, 0);
	}), [
		n,
		r,
		c,
		u,
		t
	]), Qn(e, {
		activeTriggerProps: p.reference,
		inactiveTriggerProps: p.trigger,
		popupProps: p.floating,
		nestedOpenDialogCount: c,
		nestedOpenDrawerCount: u
	}), null;
}
// ../../node_modules/@base-ui/react/dialog/store/DialogStore.mjs
var Zu = {
	...hn,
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
}, Qu = class extends $n {
	constructor(e, t, n) {
		let r = new Wt(), i = $u(e, r, t, n);
		super(i, ed(r), Zu);
	}
	setOpen = (e, t) => {
		t.preventUnmountOnClose = () => {
			this.set("preventUnmountingOnClose", !0);
		}, !e && t.trigger == null && this.state.activeTriggerId != null && (t.trigger = this.state.activeTriggerElement ?? void 0), this.context.onOpenChange?.(e, t), t.isCanceled || (this.state.floatingRootContext.dispatchOpenChange(e, t), this.update(ar(this.state, e, t.trigger)));
	};
};
function $u(e, t, n, r = !1) {
	return {
		...fn(t, n, r),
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
function ed(e) {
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
function td(e, t) {
	let { children: n, open: r, defaultOpen: i = !1, onOpenChange: a, onOpenChangeComplete: o, disablePointerDismissal: s = !1, modal: c = !0, actionsRef: l, handle: u, triggerId: d, defaultTriggerId: f = null } = t, p = e === "drawer", m = e === "alert-dialog", h = m ? !0 : c, g = m || s, _ = m ? "alertdialog" : "dialog", v = Bu(!0), y = {
		modal: h,
		disablePointerDismissal: g,
		nested: v != null,
		role: _
	}, b = cr((e, t) => new Qu({
		open: i,
		openProp: r,
		activeTriggerId: f,
		triggerIdProp: d,
		...y
	}, e, t), !0);
	b.useControlledProp("openProp", r), b.useControlledProp("triggerIdProp", d), b.useSyncedValues(y), b.useContextCallback("onOpenChange", a), b.useContextCallback("onOpenChangeComplete", o);
	let x = b.useState("open"), S = b.useState("mounted"), C = b.useState("payload");
	Dn(b, x), Fn(b);
	let { forceUnmount: w } = xn(x, b);
	Z.useImperativeHandle(l, () => ({
		unmount: w,
		close: () => b.setOpen(!1, gn(Yn))
	}), [w, b]);
	let T = x || S;
	return /*#__PURE__*/ $(zu.Provider, {
		value: b,
		children: [
			u && /*#__PURE__*/ Q(jn, {
				handle: u,
				store: b
			}),
			T && /*#__PURE__*/ Q(Xu, {
				store: b,
				parentContext: v?.context,
				isDrawer: p
			}),
			typeof n == "function" ? n({ payload: C }) : n
		]
	});
}
// ../../node_modules/@base-ui/react/dialog/root/DialogRoot.mjs
var nd = Ut(function(e) {
	return td("dialog", e);
});
process.env.NODE_ENV !== "production" && (nd.displayName = "DialogRoot");
// ../../node_modules/@base-ui/react/dialog/viewport/DialogViewport.mjs
var rd = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, children: a, ...o } = e, s = Wu(), c = Bu(), l = c.useState("open"), u = c.useState("nested"), d = c.useState("transitionStatus"), f = c.useState("nestedOpenDialogCount"), p = c.useState("mounted"), m = c.useStateSetter("viewportElement");
	return At("div", e, {
		enabled: s || p,
		state: {
			open: l,
			nested: u,
			transitionStatus: d,
			nestedDialogOpen: f > 0
		},
		ref: [t, m],
		stateAttributesMapping: qu,
		props: [{
			role: "presentation",
			hidden: !p,
			style: { pointerEvents: l ? void 0 : "none" },
			children: a
		}, o]
	});
});
process.env.NODE_ENV !== "production" && (rd.displayName = "DialogViewport");
// ../../node_modules/@base-ui/react/dialog/title/DialogTitle.mjs
var id = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, id: a, ...o } = e, s = Bu(), c = gr(a);
	return s.useSyncedValueWithCleanup("titleElementId", c), At("h2", e, {
		ref: t,
		props: [{ id: c }, o]
	});
});
process.env.NODE_ENV !== "production" && (id.displayName = "DialogTitle");
// ../../node_modules/@base-ui/react/alert-dialog/root/AlertDialogRoot.mjs
function ad(e) {
	return td("alert-dialog", e);
}
// ../../node_modules/@base-ui/react/drawer/popup/DrawerPopupCssVars.mjs
var od = "--nested-drawers", sd = "--drawer-height", cd = "--drawer-frontmost-height", ld = "--drawer-swipe-movement-x", ud = "--drawer-swipe-movement-y", dd = "--drawer-snap-point-offset", fd = "--drawer-swipe-strength", pd = "--drawer-swipe-progress", md = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, forceRender: a = !1, ...o } = e, s = Bu(), c = s.useState("open"), l = s.useState("nested"), u = s.useState("mounted"), d = {
		open: c,
		transitionStatus: s.useState("transitionStatus")
	};
	return At("div", e, {
		state: d,
		ref: [s.context.backdropRef, t],
		stateAttributesMapping: sr,
		props: [{
			role: "presentation",
			hidden: !u,
			style: {
				pointerEvents: c ? void 0 : "none",
				userSelect: "none",
				WebkitUserSelect: "none",
				[pd]: "0",
				[fd]: "1"
			}
		}, o],
		enabled: a || !l
	});
});
process.env.NODE_ENV !== "production" && (md.displayName = "DrawerBackdrop");
// ../../node_modules/@base-ui/react/drawer/content/drawerContentAttribute.mjs
var hd = "data-drawer-content", gd = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, ...a } = e;
	return Bu(), At("div", e, {
		ref: t,
		props: [{ [hd]: "" }, a]
	});
});
process.env.NODE_ENV !== "production" && (gd.displayName = "DrawerContent");
// ../../node_modules/@base-ui/react/drawer/description/DrawerDescription.mjs
var _d = Hu, vd = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (vd.displayName = "DrawerProviderContext");
function yd() {
	return Z.useContext(vd);
}
var bd = "data-expanded", xd = "data-nested-drawer-open", Sd = "data-nested-drawer-swiping", Cd = "data-swipe-dismiss", wd = "data-swipe-direction", Td = "data-swiping", Ed = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (Ed.displayName = "DrawerRootContext");
function Dd(e) {
	let t = Z.useContext(Ed);
	if (e !== !0 && t === void 0) throw Error(process.env.NODE_ENV === "production" ? an(90) : "Base UI: DrawerRootContext is missing. Drawer parts must be placed within <Drawer.Root>.");
	return t;
}
// ../../node_modules/@base-ui/react/drawer/root/useDrawerSnapPoints.mjs
function Od(e, t) {
	let n = e + t;
	return n >= 0 ? t : -Math.sqrt(-n) - e;
}
function kd(e, t, n) {
	if (!Number.isFinite(t) || t <= 0) return null;
	if (typeof e == "number") return Number.isFinite(e) ? e <= 1 ? he(e, 0, 1) * t : e : null;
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
function Ad(e, t) {
	let n = -1, r = Infinity;
	for (let i = 0; i < e.length; i += 1) {
		let a = Math.abs(e[i] - t);
		a < r && (r = a, n = i);
	}
	return n;
}
function jd() {
	let e = Bu(), { snapPoints: t, activeSnapPoint: n, setActiveSnapPoint: r, popupHeight: i } = Dd(), a = e.useState("viewportElement"), [o, s] = Z.useState(0), [c, l] = Z.useState(16), u = nt(() => {
		let e = Rn(a).documentElement;
		s(a ? a.offsetHeight : e.clientHeight);
		let t = parseFloat(getComputedStyle(e).fontSize);
		Number.isFinite(t) && l(t);
	});
	it(() => {
		if (u(), !a || typeof ResizeObserver != "function") return;
		let e = new ResizeObserver(u);
		return e.observe(a), () => {
			e.disconnect();
		};
	}, [u, a]);
	let d = Z.useMemo(() => {
		if (!t || t.length === 0 || o <= 0 || i <= 0) return [];
		let e = Math.min(i, o), n = t.map((t) => {
			let n = kd(t, o, c);
			if (n === null) return null;
			let r = he(n, 0, e);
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
			let t = Math.min(i, o), r = kd(n, o, c);
			if (r === null) return;
			let a = he(r, 0, t);
			return d[Ad(d.map((e) => e.height), a)];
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
var Md = /*#__PURE__*/ Z.createContext(null);
process.env.NODE_ENV !== "production" && (Md.displayName = "DrawerViewportContext");
function Nd() {
	return Z.useContext(Md);
}
// ../../node_modules/@base-ui/react/drawer/popup/DrawerPopup.mjs
var Pd = !1;
function Fd() {
	Pd ||= (typeof CSS < "u" && "registerProperty" in CSS && ([
		ld,
		ud,
		dd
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
		name: pd,
		initialValue: "0"
	}, {
		name: fd,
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
var Id = {
	...sr,
	expanded(e) {
		return e ? { [bd]: "" } : null;
	},
	nestedDrawerOpen(e) {
		return e ? { [xd]: "" } : null;
	},
	nestedDrawerSwiping(e) {
		return e ? { [Sd]: "" } : null;
	},
	swipeDirection(e) {
		return { [wd]: e };
	},
	swiping(e) {
		return e ? { [Td]: "" } : null;
	}
}, Ld = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, finalFocus: a, initialFocus: o, ...s } = e, c = Bu(), l = c.context.popupRef, { swipeDirection: u, frontmostHeight: d, hasNestedDrawer: f, nestedSwiping: p, nestedSwipeProgressStore: h, onPopupHeightChange: g, notifyParentFrontmostHeight: _, notifyParentHasNestedDrawer: v } = Dd(), y = c.useState("descriptionElementId"), b = c.useState("disablePointerDismissal"), x = c.useState("floatingRootContext"), S = c.useState("popupProps"), C = c.useState("modal"), w = c.useState("mounted"), T = c.useState("nested"), E = c.useState("nestedOpenDrawerCount"), D = c.useState("transitionStatus"), O = c.useState("open"), k = c.useState("openMethod"), A = c.useState("titleElementId"), j = c.useState("role"), M = x.useState("floatingId"), N = s.id ?? M, P = Nd();
	Wu();
	let { snapPoints: I, activeSnapPoint: L, activeSnapPointOffset: R } = jd(), z = E > 0, ee = P?.swiping ?? !1, B = P?.swipeStrength ?? null, [V, H] = Z.useState(0), U = Z.useRef(0);
	/* istanbul ignore else -- process.env.NODE_ENV is a build-time constant. */
	process.env.NODE_ENV !== "production" && Z.useEffect(() => {
		if (P) return;
		let e = Lt.captureOwnerStack?.() || "";
		Bn(`<Drawer.Popup> expected to be rendered within <Drawer.Viewport>. Omitting the viewport disables drawer swipe handling and touch scroll locking. Wrap <Drawer.Popup> in <Drawer.Viewport>.${e}`);
	}, [P]);
	let te = nt(() => {
		let e = l.current;
		if (!e) return;
		let t = e.offsetHeight;
		if (U.current > 0 && d > U.current && t > U.current) return;
		if (U.current > 0 && f) {
			let e = U.current;
			H(e), g(e);
			return;
		}
		let n = t;
		n !== U.current && (U.current = n, H(n), g(n));
	});
	it(() => {
		if (!w) {
			U.current = 0, H(0), g(0);
			return;
		}
		let e = l.current;
		if (!e || (Fd(), te(), typeof ResizeObserver != "function")) return;
		let t = new ResizeObserver(te);
		return t.observe(e), () => {
			t.disconnect();
		};
	}, [
		te,
		w,
		z,
		g,
		l
	]), it(() => {
		let e = () => {
			let e = l.current;
			if (!e) return;
			let t = h.getSnapshot();
			t > 0 ? e.style.setProperty(pd, `${t}`) : e.style.setProperty(pd, "0");
		};
		e();
		let t = h.subscribe(e), n = l.current;
		return () => {
			t(), n && n.style.setProperty(pd, "0");
		};
	}, [h, l]), it(() => {
		if (O) return _?.(d), () => {
			_?.(0);
		};
	}, [
		d,
		O,
		_
	]), it(() => {
		if (v) return v(O || D === "ending"), () => {
			v(!1);
		};
	}, [
		v,
		O,
		D
	]), _r({
		open: O,
		ref: l,
		onComplete() {
			O && c.context.onOpenChangeComplete?.(!0);
		}
	});
	let W = o === void 0 ? l : o, G = c.useStateSetter("popupElement"), ne = {
		open: O,
		nested: T,
		transitionStatus: D,
		expanded: L === 1,
		nestedDrawerOpen: z,
		nestedDrawerSwiping: p,
		swipeDirection: u,
		swiping: ee
	}, re;
	V && (f || D === "ending") && (re = `${V}px`);
	let K = I && I.length > 0 && (u === "down" || u === "up"), q = null;
	K && R !== null && (q = u === "up" ? -R : R);
	let ie = P ? P.getDragStyles() : ot;
	if (K && u === "down") {
		let e = R ?? 0, t = Number.parseFloat(String(ie[ud]));
		ie = ee && Number.isFinite(t) ? {
			...ie,
			transform: void 0,
			[ud]: `${Od(e, t)}px`
		} : {
			...ie,
			transform: void 0
		};
	}
	let ae = At("div", e, {
		state: ne,
		props: [
			S,
			{
				id: N,
				"aria-labelledby": A,
				"aria-describedby": y,
				role: j,
				...Ue,
				hidden: !w,
				onKeyDown(e) {
					F.has(e.key) && e.stopPropagation();
				},
				style: {
					...ie,
					[pd]: "0",
					[od]: E,
					[sd]: re,
					[dd]: typeof q == "number" ? `${q}px` : "0px",
					[cd]: d ? `${d}px` : void 0,
					[fd]: typeof B == "number" && Number.isFinite(B) && B > 0 ? `${B}` : "1"
				}
			},
			s
		],
		ref: [
			t,
			l,
			G
		],
		stateAttributesMapping: Id
	});
	return /*#__PURE__*/ Q(m, {
		context: x,
		openInteractionType: k,
		disabled: !w,
		closeOnFocusOut: !b,
		initialFocus: W,
		returnFocus: a,
		modal: C !== !1,
		restoreFocus: "popup",
		children: ae
	});
});
process.env.NODE_ENV !== "production" && (Ld.displayName = "DrawerPopup");
// ../../node_modules/@base-ui/react/drawer/portal/DrawerPortal.mjs
var Rd = Yu, zd, Bd;
function Vd(e) {
	let { children: t, open: n, defaultOpen: r = !1, onOpenChange: i, onOpenChangeComplete: a, disablePointerDismissal: o = !1, modal: s = !0, actionsRef: c, handle: l, triggerId: u, defaultTriggerId: d = null, swipeDirection: f = "down", snapToSequentialPoints: p = !1, snapPoints: m, snapPoint: h, defaultSnapPoint: g, onSnapPointChange: _ } = e, v = Dd(!0), y = v?.onNestedSwipeProgressChange, b = v?.onNestedFrontmostHeightChange, x = v?.onNestedSwipingChange, S = v?.onNestedDrawerPresenceChange, [C, w] = Z.useState(0), [T, E] = Z.useState(0), [D, O] = Z.useState(!1), [k, A] = Z.useState(!1), [j] = Z.useState(Hd), M = g === void 0 ? m?.[0] ?? null : g, N = h !== void 0, [P, F] = Ve({
		controlled: h,
		default: M,
		name: "Drawer",
		state: "snapPoint"
	}), I = Z.useRef(!1), L = Z.useRef(!1), R = nt((e, t) => {
		let n = t ?? gn("none");
		_?.(e, n), n.isCanceled || F(e);
	}), z = Z.useMemo(() => N || !m || m.length === 0 ? P : P === null || !m.some((e) => Object.is(e, P)) ? M : P, [
		P,
		N,
		M,
		m
	]), ee = nt((e) => {
		w(e), !I.current && e > 0 && E(e);
	}), B = nt((e) => {
		e > 0 ? (I.current = !0, E(e)) : (I.current = !1, C > 0 && E(C));
	}), V = nt((e) => {
		O(e);
	}), H = nt((e) => {
		j.set(e), y?.(e);
	}), U = nt((e) => {
		A(e), x?.(e);
	}), te = nt((e, t) => {
		i?.(e, t), t.isCanceled || !e && m && m.length > 0 && R(M, gn(t.reason, t.event, t.trigger));
	}), W = Z.useMemo(() => ({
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
		onNestedDrawerPresenceChange: V,
		onPopupHeightChange: ee,
		onNestedFrontmostHeightChange: B,
		onNestedSwipingChange: U,
		onNestedSwipeProgressChange: H,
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
		V,
		B,
		H,
		U,
		ee,
		C,
		R,
		m,
		p,
		L,
		f
	]), G = td("drawer", {
		open: n,
		defaultOpen: r,
		onOpenChange: te,
		onOpenChangeComplete: a,
		disablePointerDismissal: o,
		modal: s,
		actionsRef: c,
		handle: l,
		triggerId: u,
		defaultTriggerId: d,
		children: typeof t == "function" ? (e) => /*#__PURE__*/ $(Z.Fragment, { children: [zd ||= /*#__PURE__*/ Q(Ud, {}), t(e)] }) : /*#__PURE__*/ $(Z.Fragment, { children: [Bd ||= /*#__PURE__*/ Q(Ud, {}), t] })
	});
	return /*#__PURE__*/ Q(Ed.Provider, {
		value: W,
		children: G
	});
}
function Hd() {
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
function Ud() {
	let e = yd(), t = Bu(!1), n = e?.setDrawerOpen, r = e?.removeDrawer, i = t.useState("open"), a = t.useState("nestedOpenDialogCount"), o = t.useState("popupElement"), s = a === 0;
	return it(() => {
		if (r) return () => {
			r(t);
		};
	}, [r, t]), it(() => {
		n?.(t, i);
	}, [
		i,
		n,
		t
	]), Z.useEffect(() => {
		if (!i || !s || !Ln) return;
		let e = qt(o).CloseWatcher;
		if (!e) return;
		function n(e) {
			t.select("open") && t.setOpen(!1, gn(Kn, e));
		}
		let r = new e(), a = zt(r, "close", n);
		return () => {
			a(), r.destroy();
		};
	}, [
		t,
		s,
		i,
		o
	]), null;
}
// ../../node_modules/@base-ui/react/utils/getElementAtPoint.mjs
function Wd(e, t, n) {
	return typeof e?.elementFromPoint == "function" ? e.elementFromPoint(t, n) : null;
}
// ../../node_modules/@base-ui/react/utils/getElementTransform.mjs
function Gd(e, t) {
	let n = (t ?? qt(e).getComputedStyle(e)).transform, r = 0, i = 0, a = 1;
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
var Kd = 40, qd = 10, Jd = 1, Yd = 50, Xd = 16, Zd = 80, Qd = "button,a,input,select,textarea,label,[role=\"button\"]";
function $d(e, t, n) {
	switch (e) {
		case "up": return -n;
		case "down": return n;
		case "left": return -t;
		case "right": return t;
		default: return 0;
	}
}
function ef(e) {
	return Number.isFinite(e) && e > 0 ? e : null;
}
function tf(e, t) {
	return `translate3d(${e.x}px,${e.y}px,0) scale(${t})`;
}
function nf(e) {
	return e % 2 == 1;
}
function rf(e, t, n) {
	let r = e[n];
	if (typeof r == "function") try {
		r.call(e, t);
	} catch (e) {
		if (e && typeof e == "object" && "name" in e && e.name === "NotFoundError") return;
		throw e;
	}
}
function af(e) {
	let { enabled: t, directions: n, elementRef: r, movementCssVars: i, canStart: a, ignoreSelectorWhenTouch: o = !0, ignoreScrollableAncestors: c = !1, swipeThreshold: l, onDismiss: u, onProgress: d, onCancel: f, onSwipeStart: p, onRelease: m, onSwipingChange: h, trackDrag: g = !0 } = e, _ = Qd, v = n.length === 1 ? n[0] : void 0, y = Math.max(0, typeof l == "number" ? l : Kd), b = n.includes("left"), x = n.includes("right"), S = n.includes("up"), C = n.includes("down"), w = b || x, T = S || C, E = Z.useMemo(() => {
		let e = [];
		return T && e.push("vertical"), w && e.push("horizontal"), e;
	}, [w, T]), [D, O] = Z.useState(void 0), [k, A] = Z.useState(!1), [j, N] = Z.useState(!1), P = Z.useRef({
		x: 0,
		y: 0
	}), F = Z.useRef({
		x: 0,
		y: 0
	}), I = Z.useRef(null), L = Z.useRef({
		x: 0,
		y: 0,
		scale: 1
	}), R = Z.useRef(void 0), z = Z.useRef(0), ee = Z.useRef(!1), B = Z.useRef({
		x: 0,
		y: 0
	}), V = Z.useRef(null), H = Z.useRef(!1), U = Z.useRef(!1), te = Z.useRef(null), W = Z.useRef(!1), G = Z.useRef(!1), ne = Z.useRef({
		width: 0,
		height: 0
	}), re = Z.useRef(0), K = Z.useRef(y), q = Z.useRef(null), ie = Z.useRef(null), ae = Z.useRef(null), oe = Z.useRef({
		x: 0,
		y: 0
	}), se = Z.useRef(null), J = Z.useRef(!1), ce = Z.useRef(null), le = nt((e) => {
		J.current !== e && (J.current = e, A(e), h?.(e));
	});
	function ue(e) {
		if (!e) return;
		let t = r.current, n = q.current;
		if (!t || !n) return;
		let i = n({
			element: t,
			direction: e
		});
		K.current = Math.max(0, i);
	}
	let de = nt((e, t) => {
		let n = Number.isFinite(e) ? he(e, 0, 1) : 0, r = n !== re.current, i = !1;
		if (t) {
			let e = se.current;
			i = !e || e.deltaX !== t.deltaX || e.deltaY !== t.deltaY || e.direction !== t.direction;
		}
		(r || i) && (re.current = n, t ? se.current = t : r && (se.current = null), d?.(n, t));
	}), fe = nt((e) => {
		let t = r.current;
		if (!g || !t) {
			e || (ce.current = null);
			return;
		}
		let n = t.style, a = ce.current;
		e ? (a || (ce.current = [n.transition, n.transform]), n.transition = "none") : a && ([n.transition, n.transform] = a, ce.current = null);
		let o = F.current, s = L.current, c = o.x - s.x, l = o.y - s.y;
		e && (n.transform = tf(o, s.scale)), n.setProperty(i.x, `${c}px`), n.setProperty(i.y, `${l}px`);
	});
	function pe(e, t) {
		if (t === null) return;
		let n = ae.current;
		if (n && t > n.time) {
			let r = Math.max(t - n.time, Xd);
			oe.current = {
				x: (e.x - n.x) / r,
				y: (e.y - n.y) / r
			};
		}
		ae.current = {
			x: e.x,
			y: e.y,
			time: t
		};
	}
	let me = Z.useCallback(() => {
		O(void 0), le(!1), N(!1), de(0), K.current = y, q.current = null, P.current = {
			x: 0,
			y: 0
		}, F.current = {
			x: 0,
			y: 0
		}, L.current = {
			x: 0,
			y: 0,
			scale: 1
		}, R.current = void 0, z.current = 0, ee.current = !1, B.current = {
			x: 0,
			y: 0
		}, V.current = null, H.current = !1, I.current = null, U.current = !1, te.current = null, W.current = !1, G.current = !1, ne.current = {
			width: 0,
			height: 0
		}, ie.current = null, ae.current = null, oe.current = {
			x: 0,
			y: 0
		}, se.current = null, fe(!1);
	}, [
		le,
		y,
		fe,
		de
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
	function ve(e, t) {
		let n = r.current?.getRootNode();
		return Wd(n, e.x, e.y) ?? Zt(t);
	}
	function ye(e, t) {
		let n = (n) => {
			let r = M(e, t, n), i = Rn(r);
			return r === i.body || r === i.documentElement ? null : r;
		};
		return w && !T ? n("horizontal") : T && !w ? n("vertical") : n("vertical") ?? n("horizontal");
	}
	function be(e, t, n) {
		W.current = !1;
		let i = _e(e), a = ve(t, e.nativeEvent), u = Rn(r.current).body, d = i && u ? ye(a, u) : null, f = n?.ignoreScrollableTarget ?? !1;
		if (d && !f || (W.current = !!(d && f), a && a.closest(_) && (!i || o))) return !1;
		let m = r.current;
		if (c && m && a && E.length > 0 && !(n?.ignoreScrollableAncestors ?? !1) && s(a, m, E)) return !1;
		if (ee.current = !1, R.current = void 0, z.current = 0, P.current = t, ie.current = ef(e.timeStamp), B.current = t, I.current = t, K.current = y, q.current = typeof l == "function" ? l : null, m) {
			ne.current = {
				width: m.offsetWidth,
				height: m.offsetHeight
			}, ue(v);
			let t = Gd(m);
			L.current = t, F.current = {
				x: t.x,
				y: t.y
			}, pe({
				x: t.x,
				y: t.y
			}, ie.current), "touches" in e || rf(m, e.pointerId, "setPointerCapture");
		}
		return p?.(e.nativeEvent), le(!0), V.current = null, H.current = !0, de(0), fe(!0), !0;
	}
	function xe() {
		Se(), W.current = !1, I.current = null;
	}
	function Se() {
		U.current = !1, te.current = null;
	}
	function Ce(e) {
		if (xe(), !J.current) return;
		le(!1), V.current = null;
		let t = L.current;
		F.current = {
			x: t.x,
			y: t.y
		}, O(void 0), G.current = !1, fe(!1);
		let n = r.current;
		n && rf(n, e.pointerId, "releasePointerCapture"), de(0, {
			deltaX: 0,
			deltaY: 0,
			direction: void 0
		}), f?.(e.nativeEvent);
	}
	function we(e, t) {
		let n = (e) => Math.sign(e) * Math.abs(e) ** .5, r = (e, t, r) => !t && e < 0 || !r && e > 0 ? n(e) : e;
		return {
			x: w ? r(e, b, x) : n(e),
			y: T ? r(t, S, C) : n(t)
		};
	}
	function Te(e, t, n) {
		let r = (e, t, n, r, i) => e > 0 && t <= 0 && r || e < 0 && t >= Math.max(0, n) && i, i = Math.abs(t), a = Math.abs(n);
		return T && n !== 0 && (!w || a >= i) ? r(n, e.scrollTop, e.scrollHeight - e.clientHeight, C, S) : w && t !== 0 && (!T || i > a) ? r(t, e.scrollLeft, e.scrollWidth - e.clientWidth, x, b) : null;
	}
	let Ee = nt((e) => {
		if (!t || e.defaultPrevented || e.nativeEvent.defaultPrevented || !("touches" in e) && e.button !== 0) return;
		let n = ge(e);
		n && (U.current = !0, te.current = n, W.current = !1, G.current = !("touches" in e), (!a || a(n, {
			nativeEvent: e.nativeEvent,
			direction: v
		})) && be(e, n) && Se());
	});
	function De(e, n, r) {
		if (!t || !J.current) return;
		let i = Zt(e.nativeEvent);
		if (_e(e) && !W.current) {
			let t = e.currentTarget;
			if (ye(i, t)) return;
		}
		if ("touches" in e || e.preventDefault(), H.current && (H.current = !1, g)) {
			P.current = n;
			let t = ef(e.timeStamp);
			t !== null && (ie.current = t);
		}
		let a = n.x, o = n.y, s = r.x, c = r.y;
		(c < 0 && o > B.current.y || c > 0 && o < B.current.y) && (B.current = {
			x: B.current.x,
			y: o
		}), (s < 0 && a > B.current.x || s > 0 && a < B.current.x) && (B.current = {
			x: a,
			y: B.current.y
		});
		let l = a - P.current.x, u = o - P.current.y, d = o - B.current.y, f = a - B.current.x, p = V.current;
		p === null && w && T && Math.sqrt(l * l + u * u) >= Jd && (p = Math.abs(l) > Math.abs(u) ? "horizontal" : "vertical", V.current = p);
		let m;
		if (!R.current) p === "vertical" ? u > 0 ? m = "down" : u < 0 && (m = "up") : p === "horizontal" ? l > 0 ? m = "right" : l < 0 && (m = "left") : m = Math.abs(l) >= Math.abs(u) ? l > 0 ? "right" : "left" : u > 0 ? "down" : "up", m && (m === "left" && b || m === "right" && x || m === "up" && S || m === "down" && C) && (R.current = m, z.current = $d(m, l, u), O(m), ue(m));
		else {
			let e = R.current, t = $d(e, f, d);
			t > K.current ? (ee.current = !1, O(e)) : !(b && x) && !(S && C) && z.current - t >= qd && (ee.current = !0);
		}
		let h = we(l, u), _ = L.current.x, y = L.current.y;
		p === "horizontal" ? w && (_ += h.x) : (p === "vertical" || w && (_ += h.x), T && (y += h.y));
		let E = F.current, D = _ !== E.x || y !== E.y;
		F.current = {
			x: _,
			y
		}, D && fe(!0), pe({
			x: _,
			y
		}, ef(e.timeStamp));
		let k = _ - L.current.x, A = y - L.current.y, j = {
			deltaX: k,
			deltaY: A,
			direction: R.current
		}, M = 0, N = v ?? R.current;
		if (N) {
			let e = N === "left" || N === "right" ? ne.current.width : ne.current.height, t = L.current.scale || 1, n = $d(N, k, A);
			e > 0 && t > 0 && n > 0 && (M = n / (e * t));
		}
		de(M, j);
	}
	let Oe = nt((e) => {
		if (!t) return;
		let i = F.current, a = L.current, o = i.x - a.x, s = i.y - a.y, c = {
			deltaX: o,
			deltaY: s,
			direction: R.current
		};
		if (!J.current) {
			xe(), de(0, c);
			return;
		}
		le(!1), V.current = null, xe(), G.current = !1;
		let l = r.current;
		l && ("touches" in e || rf(l, e.pointerId, "releasePointerCapture"));
		let d = o, f = s, p = ie.current, h = ef(e.timeStamp), g = p !== null && h !== null && h > p ? h - p : 0, _ = g > 0 ? Math.max(g, Yd) : 0, y = _ > 0 ? d / _ : 0, b = _ > 0 ? f / _ : 0, x = oe.current.x, S = oe.current.y, C = ae.current;
		if (C && h !== null && h >= C.time) {
			let e = h - C.time;
			if (e <= Zd) {
				let t = Math.max(e, Xd), n = i.x - C.x, r = i.y - C.y, a = n / t, o = r / t;
				a !== 0 && (x = a), o !== 0 && (S = o);
			} else x = 0, S = 0;
		}
		let w = m?.({
			event: e.nativeEvent,
			direction: R.current,
			deltaX: d,
			deltaY: f,
			velocityX: y,
			velocityY: b,
			releaseVelocityX: x,
			releaseVelocityY: S
		}), T = typeof w == "boolean";
		if (ee.current && !T) {
			F.current = {
				x: a.x,
				y: a.y
			}, O(void 0), fe(!1), de(0, c);
			return;
		}
		let E = !1, D;
		if (T) E = w, D = R.current ?? v;
		else for (let e of n) if ($d(e, d, f) > K.current) {
			E = !0, D = e;
			break;
		}
		E && D ? (O(D), N(!0), fe(!1), u?.(e.nativeEvent, { direction: D })) : (F.current = {
			x: a.x,
			y: a.y
		}, O(void 0), fe(!1), de(0, c));
	}), ke = nt((e) => {
		let t = ge(e);
		if (!t) return;
		let n = !1;
		if (!("touches" in e)) {
			let t = nf(e.buttons);
			if (t && (G.current = !0), e.buttons !== 0 && !t) {
				Ce(e);
				return;
			}
			if (e.buttons === 0 && G.current) {
				if (!J.current) {
					Oe(e);
					return;
				}
				n = !0;
			}
		}
		if (!k && U.current) {
			if (!_e(e) && (e.defaultPrevented || e.nativeEvent.defaultPrevented)) {
				xe();
				return;
			}
			if (!a || a(t, {
				nativeEvent: e.nativeEvent,
				direction: v
			})) {
				let n = te.current, i = !1;
				if (_e(e)) {
					let a = r.current;
					if (n && a) {
						let r = ve(t, e.nativeEvent), o = Rn(a).body, s = o ? ye(r, o) : null;
						if (s && (yr(a, s) || yr(s, a))) {
							let e = Te(s, t.x - n.x, t.y - n.y);
							if (e === !1) return;
							e === !0 && (i = !0);
						}
					}
				}
				be(e, t, {
					ignoreScrollableTarget: i,
					ignoreScrollableAncestors: i
				}) && (n && i ? (Se(), P.current = n, B.current = n, I.current = n, H.current = !1) : (Se(), W.current = !1));
			}
		}
		let i = I.current, o = i === null ? {
			x: 0,
			y: 0
		} : {
			x: t.x - i.x,
			y: t.y - i.y
		};
		I.current = t, De(e, t, o), n && !("touches" in e) && Oe(e);
	}), Ae = nt((e, t) => {
		ke({
			touches: e.touches,
			currentTarget: t,
			nativeEvent: e,
			defaultPrevented: e.defaultPrevented,
			timeStamp: e.timeStamp
		});
	}), je = Z.useCallback(() => {
		let e = J.current, t = F.current, n = L.current, r = t.x - n.x, a = t.y - n.y;
		return !e && r === 0 && a === 0 && !j ? {
			[i.x]: "0px",
			[i.y]: "0px"
		} : {
			transition: e ? "none" : void 0,
			transform: e ? tf(t, n.scale) : void 0,
			[i.x]: `${r}px`,
			[i.y]: `${a}px`
		};
	}, [j, i]);
	return {
		swiping: k,
		swipeDirection: D,
		dragDismissed: j,
		getPointerProps: Z.useCallback(() => t ? {
			onPointerDown: Ee,
			onPointerMove: ke,
			onPointerUp: Oe,
			onPointerCancel: Oe
		} : {}, [
			t,
			Oe,
			ke,
			Ee
		]),
		getTouchProps: Z.useCallback(() => t ? {
			onTouchStart: Ee,
			onTouchMove: ke,
			onTouchEnd: Oe,
			onTouchCancel: Oe
		} : {}, [
			t,
			Oe,
			ke,
			Ee
		]),
		moveNative: Ae,
		getDragStyles: je,
		reset: me
	};
}
// ../../node_modules/@base-ui/react/drawer/title/DrawerTitle.mjs
var of = id, sf = "data-nested-dialog-open", cf = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (cf.displayName = "DrawerVirtualKeyboardContext");
function lf() {
	return Z.useContext(cf);
}
// ../../node_modules/@base-ui/react/drawer/viewport/DrawerViewport.mjs
var uf = 10, df = .5, ff = .5, pf = 300, mf = 4, hf = .2, gf = 4, _f = 80, vf = 360, yf = .1, bf = 6, xf = 2, Sf = `[${hd}]`, Cf = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, children: a, ...o } = e, s = Bu(), c = s.context.popupRef, l = s.context.backdropRef, { swipeDirection: u, notifyParentSwipingChange: d, notifyParentSwipeProgressChange: f, frontmostHeight: p, snapToSequentialPoints: m, swipeAreaActiveRef: h } = Dd(), g = yd(), { snapPoints: _, resolvedSnapPoints: v, activeSnapPoint: y, activeSnapPointOffset: b, setActiveSnapPoint: x, popupHeight: S } = jd(), C = s.useState("open"), w = s.useState("mounted"), T = s.useState("nested"), E = s.useState("nestedOpenDrawerCount"), D = s.useState("viewportElement"), O = s.useState("popupElement"), k = g?.visualStateStore, A = E > 0, j = u === "left" || u === "right" ? "horizontal" : "vertical", N = j === "vertical", P = N ? "horizontal" : "vertical", [F, I] = Z.useState(null), L = Z.useRef(void 0), R = Z.useRef(null), z = mn(), ee = Z.useRef(!1), B = Z.useRef(!1), V = Z.useRef(""), H = Z.useRef(!1), U = Z.useRef(!1), te = Z.useRef(null), W = lf(), G = Z.useMemo(() => {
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
	]), ne = Z.useMemo(() => !G || b === null ? null : he((b - G.minOffset) / G.range, 0, 1), [b, G]), re = Z.useMemo(() => _ && _.length > 0 && (u === "down" || u === "up") ? u === "down" ? ["down", "up"] : ["up", "down"] : [u], [_, u]), K = nt((e) => {
		c.current?.toggleAttribute(Cd, e), l.current?.toggleAttribute(Cd, e);
	}), q = nt(() => {
		K(!1), c.current?.removeAttribute(dt), I(null);
	}), ie = nt(() => {
		B.current && (B.current = !1, d?.(!1));
	}), ae = nt((e, t, n) => {
		let r = C && !T && t, i = r ? e : 0, a = C && t ? e : 0;
		n && f && (f(a), a <= 0 && ie()), k?.set({
			swipeProgress: i,
			frontmostHeight: i > 0 ? p : 0
		});
		let o = l.current;
		if (!o) return;
		let s = r && i > 0;
		o.style.setProperty(pd, s ? `${i}` : "0"), s && p > 0 ? o.style.setProperty(sd, `${p}px`) : o.style.removeProperty(sd);
	});
	function oe(e, t, n, r, i, a, o, s) {
		let c = Df(e, t);
		if (c <= 0) return null;
		let l = ((t === "down" || t === "up") && _ && _.length > 0 ? b ?? 0 : 0) + $d(t, n, r), u = Math.max(0, c - l);
		if (u <= 0) return null;
		let d = $d(t, o, s), f = Math.abs(d) > 0 ? d : $d(t, i, a);
		if (f <= hf) return null;
		let p = he(f, hf, gf);
		return yf + (he(u / p, _f, vf) - _f) / 280 * .9;
	}
	function se(e) {
		if (B.current || !e) return;
		let t = $d(e.direction ?? u, e.deltaX, e.deltaY);
		Math.abs(t) < uf || (B.current = !0, d?.(!0));
	}
	let J = af({
		enabled: w && !A,
		directions: re,
		elementRef: s.context.popupRef,
		ignoreSelectorWhenTouch: !1,
		ignoreScrollableAncestors: !0,
		movementCssVars: {
			x: ld,
			y: ud
		},
		onSwipeStart(e) {
			if ("touches" in e || e.pointerType === "touch") return;
			let t = c.current, n = Rn(t).getSelection?.();
			if (!n || n.isCollapsed) return;
			let r = Dr(n.anchorNode) ? n.anchorNode : n.anchorNode?.parentElement, i = Dr(n.focusNode) ? n.focusNode : n.focusNode?.parentElement;
			(yr(t, r) || yr(t, i)) && n.removeAllRanges();
		},
		onSwipingChange(e) {
			ee.current = e, wf(s.context.backdropRef.current, e), !e && !f && ie();
		},
		swipeThreshold({ element: e, direction: t }) {
			return Of(e, t);
		},
		canStart(e, t) {
			let n = s.context.popupRef.current;
			if (!n) return !1;
			let r = n.ownerDocument, i = Wd(n.getRootNode(), e.x, e.y);
			if (!i || !yr(n, i)) return !1;
			let a = t.nativeEvent;
			return !(("touches" in a || a.pointerType === "touch") && Mf(r, n));
		},
		onProgress(e, t) {
			let n = ee.current;
			n && se(t);
			let r = !!(_ && _.length > 0);
			if (n && u === "down" && r && t) {
				let e = s.context.popupRef.current;
				e && (e.style.removeProperty("transform"), e.style.setProperty(ud, `${Od(b ?? 0, t.deltaY)}px`));
			}
			let i = e;
			if (G && S > 0) {
				let e = b ?? G.minOffset;
				n && t && Number.isFinite(t.deltaY) ? i = ((e) => he((e - G.minOffset) / G.range, 0, 1))(he(e + t.deltaY, 0, S)) : ne !== null && (i = ne);
			}
			n || (f?.(0), ie()), ae(i, !0, n);
		},
		onRelease({ event: e, deltaX: t, deltaY: n, direction: r, velocityX: i, velocityY: a, releaseVelocityX: o, releaseVelocityY: c }) {
			let l = s.context.popupRef.current;
			if (!l) {
				q();
				return;
			}
			let d = l;
			function f(e) {
				ie(), K(!0), d.style.removeProperty("transition"), d.setAttribute(dt, ""), fi.flushSync(() => {
					I(oe(d, e, t, n, i, a, o, c));
				});
			}
			if (!_ || _.length === 0) {
				if (!r) {
					q();
					return;
				}
				let e = $d(r, t, n);
				if (e <= 0) return q(), !1;
				if ($d(r, i, a) >= df) return f(r), !0;
				let o = e > Of(d, r);
				return o ? f(r) : q(), o;
			}
			if (u !== "down" && u !== "up") {
				q();
				return;
			}
			if (!S) return q(), !1;
			if (v.length === 0) {
				q();
				return;
			}
			let p = u === "down" ? n : -n, h = Math.sign(p), g = u === "down" ? c : -c, C = u === "down" ? a : -a, w = g;
			if (h !== 0 && Math.abs(p) >= uf) {
				let e = Math.sign(w);
				e !== 0 && e !== h && (w = C);
			}
			let T = b ?? 0, E = he(T + p, 0, S), D = Math.abs(w) >= ff ? he(w, -4, mf) * pf : 0, O = m ? E : he(E + D, 0, S), k = gn(Sr, e), A = () => (ae(0, !0, !0), q(), !1), j = (e) => (x(e.value, k), A()), M = (e) => r ? (x(null, k), k.isCanceled ? A() : (L.current = y, f(u), !0)) : j(e);
			if (m) {
				let e = [...v].sort((e, t) => e.offset - t.offset), t = e.map((e) => e.offset), n = Ad(t, T), r = e[Ad(t, O)], i = Math.sign(w), a = h !== 0 && i !== 0 && i === h && Math.abs(w) >= ff, o = O;
				if (a) {
					let t = he(n + h, 0, e.length - 1);
					if (t !== n) {
						let n = e[t];
						(h > 0 ? O < n.offset : O > n.offset) && (r = n, o = n.offset);
					} else if (h > 0) return M(r);
				}
				return Math.abs(o - S) < Math.abs(o - r.offset) ? M(r) : j(r);
			}
			let N = v[Ad(v.map((e) => e.offset), O)];
			return w >= df && p > 0 || Math.abs(O - S) < Math.abs(O - N.offset) ? M(N) : j(N);
		},
		onDismiss(e) {
			k?.set({
				swipeProgress: 0,
				frontmostHeight: 0
			});
			let t = s.context.backdropRef.current;
			t && (t.style.setProperty(pd, "0"), t.style.removeProperty(sd));
			let n = gn(Sr, e);
			if (s.setOpen(!1, n), n.isCanceled) {
				let t = L.current;
				t !== void 0 && x(t, gn(Sr, e)), L.current = void 0, R.current?.(), q();
			} else if (s.select("open")) {
				let t = e;
				z.request(() => {
					if (s.select("open")) {
						let e = L.current;
						e !== void 0 && x(e, gn(Sr, t)), L.current = void 0, q(), R.current?.();
					} else L.current = void 0;
				});
			} else L.current = void 0, K(!0);
		}
	}), ce = J.getPointerProps(), le = J.getTouchProps(), { moveNative: ue, reset: de } = J;
	R.current = de, Z.useEffect(() => {
		let e = D ?? O;
		if (!e) return;
		let t = e, n = Rn(t);
		function r(e, r, i) {
			let a = N ? i.clientY - r.lastY : i.clientX - r.lastX;
			if (e.touches.length === 2 || Mf(n, t) || !C || !w || A || If(r, e, i, N)) return;
			let o = r.scrollTarget;
			if (!o || o === n.documentElement || o === n.body) e.cancelable && e.preventDefault(), e.stopPropagation(), ue(e, t);
			else if (!Lf(o, j)) e.cancelable && e.preventDefault(), e.stopPropagation();
			else {
				if (a !== 0) {
					let t = Bf(o, j, u, a);
					r.allowSwipe ? e.cancelable && e.preventDefault() : e.cancelable && t ? (r.allowSwipe = !0, e.preventDefault()) : r.allowSwipe = !1;
				}
				r.allowSwipe === !0 && (e.stopPropagation(), ue(e, t));
			}
		}
		function i(e) {
			if (W?.onTouchMove(e), U.current) return;
			let t = te.current, n = e.touches[0];
			n && t && (r(e, t, n), Ff(t, n));
		}
		return zt(n, "touchmove", i, {
			passive: !1,
			capture: !0
		});
	}, [
		w,
		A,
		C,
		O,
		N,
		j,
		u,
		ue,
		D,
		W
	]), it(() => {
		G && !J.swiping && ae(!C || T ? 0 : ne ?? 0, !0, !1);
	}, [
		ae,
		p,
		T,
		f,
		C,
		ne,
		G,
		J.swiping,
		s,
		k
	]), it(() => {
		if (f) return C || f(0), () => {
			f(0);
		};
	}, [f, C]), it(() => {
		C && (h.current || de(), q());
	}, [
		q,
		C,
		de,
		h
	]), it(() => {
		let e = l.current;
		return () => {
			k?.set({
				swipeProgress: 0,
				frontmostHeight: 0
			}), wf(e, !1);
			let t = l.current;
			t !== e && wf(t, !1), ie();
		};
	}, [
		l,
		ie,
		k
	]);
	let fe = Z.useMemo(() => ({
		swiping: J.swiping,
		getDragStyles: J.getDragStyles,
		swipeStrength: F ?? null,
		setSwipeDismissed: K
	}), [
		K,
		J.getDragStyles,
		J.swiping,
		F
	]);
	function pe(e) {
		U.current = e, te.current = null;
	}
	function me() {
		pe(!1), V.current = "", H.current = !1;
	}
	function ge(e) {
		return V.current = "", e.pointerType !== "touch";
	}
	return /*#__PURE__*/ Q(rd, {
		ref: t,
		className: r,
		style: i,
		render: n,
		...mt(o, {
			onPointerDown(e) {
				if (V.current = e.pointerType, H.current = e.pointerType === "pen", !C || !w || A) return;
				let t = Wd(e.currentTarget.getRootNode(), e.clientX, e.clientY);
				Tf(t) || Ef(t) || e.pointerType !== "touch" && ce.onPointerDown?.(e);
			},
			onPointerMove(e) {
				e.pointerType !== "touch" && ce.onPointerMove?.(e);
			},
			onPointerUp(e) {
				ge(e) && ce.onPointerUp?.(e);
			},
			onPointerCancel(e) {
				ge(e) && ce.onPointerCancel?.(e);
			},
			onTouchStart(e) {
				if (V.current === "pen" && H.current) {
					H.current = !1, pe(!1);
					return;
				}
				if (!C || !w || A) {
					pe(!1);
					return;
				}
				let t = e.touches[0];
				if (!t) return;
				if (Pf(e)) {
					pe(!1);
					return;
				}
				let n = e.currentTarget, r = Wd(n.getRootNode(), t.clientX, t.clientY), i = Zt(e.nativeEvent), a = Dr(i) ? i : n;
				if (!yr(n, a) || (W?.onTouchStart(e), Tf(r))) {
					pe(!0);
					return;
				}
				U.current = !1;
				let o = M(a, n, j), s = M(a, n, P) != null, c = null;
				o && (c = zf(o, j, u) ? null : !1), te.current = {
					startX: t.clientX,
					startY: t.clientY,
					lastX: t.clientX,
					lastY: t.clientY,
					scrollTarget: o,
					hasCrossAxisScrollableContent: s,
					allowSwipe: c,
					preserveNativeCrossAxisScroll: !1,
					drawerAxisAttributed: !1
				}, le.onTouchStart?.(e);
			},
			onTouchEnd(e) {
				W?.onTouchEnd(e), me(), le.onTouchEnd?.(e);
			},
			onTouchCancel(e) {
				W?.onTouchCancel(), me(), le.onTouchCancel?.(e);
			},
			[sf]: void 0
		}),
		children: /*#__PURE__*/ Q(Md.Provider, {
			value: fe,
			children: a
		})
	});
});
process.env.NODE_ENV !== "production" && (Cf.displayName = "DrawerViewport");
function wf(e, t) {
	e?.toggleAttribute(Td, t);
}
function Tf(e) {
	return !!e?.closest(at);
}
function Ef(e) {
	return !!e?.closest(Sf);
}
function Df(e, t) {
	return t === "left" || t === "right" ? e.offsetWidth : e.offsetHeight;
}
function Of(e, t) {
	return Math.max(Df(e, t) * .5, uf);
}
function kf(e, t) {
	return e instanceof t.HTMLInputElement && e.type === "range";
}
function Af(e) {
	return e.tagName === "INPUT" || e.tagName === "TEXTAREA";
}
function jf(e, t) {
	let n = Dr(e.anchorNode) ? e.anchorNode : e.anchorNode?.parentElement, r = Dr(e.focusNode) ? e.focusNode : e.focusNode?.parentElement;
	return e.containsNode(t, !0) || yr(t, n) || yr(t, r);
}
function Mf(e, t) {
	let n = Sn(e);
	if (n && yr(t, n) && Af(n)) {
		let { selectionStart: e, selectionEnd: t } = n;
		if (e != null && t != null && e < t) return !0;
	}
	let r = e.getSelection?.();
	return !r || r.isCollapsed ? !1 : jf(r, t);
}
function Nf(e, t) {
	return e.composedPath().some((e) => kf(e, t));
}
function Pf(e) {
	return Nf(e.nativeEvent, qt(e.currentTarget));
}
function Ff(e, t) {
	e.lastX = t.clientX, e.lastY = t.clientY;
}
function If(e, t, n, r) {
	if (e.preserveNativeCrossAxisScroll) return !0;
	if (e.drawerAxisAttributed || e.allowSwipe === !0 || !e.hasCrossAxisScrollableContent) return !1;
	if (!t.cancelable) return e.preserveNativeCrossAxisScroll = !0, !0;
	let i = r ? n.clientY - e.startY : n.clientX - e.startX, a = r ? n.clientX - e.startX : n.clientY - e.startY, o = Math.abs(i), s = Math.abs(a);
	return s >= bf && s > o + xf ? (e.preserveNativeCrossAxisScroll = !0, !0) : o >= bf ? (e.drawerAxisAttributed = !0, !1) : !0;
}
function Lf(e, t) {
	return Rf(e, t).max > 0;
}
function Rf(e, t) {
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
function zf(e, t, n) {
	let r = Vf(n, t), { offset: i, max: a } = Rf(e, t);
	return r ? i <= 0 : i >= a;
}
function Bf(e, t, n, r) {
	return (Vf(n, t) ? r > 0 : r < 0) && zf(e, t, n);
}
function Vf(e, t) {
	return t === "vertical" ? e === "down" : e === "right";
}
// ../ui-foundation/src/lib/adopted/ControlledDialogRoot.tsx
var Hf = Xr(null), Uf = () => ni(Hf);
function Wf({ descriptionId: e, busy: t, onOwnerInvalidated: n, children: r }) {
	let i = oi(() => ({
		role: "alertdialog",
		descriptionId: e,
		busy: t,
		onOwnerInvalidated: n
	}), [
		e,
		t,
		n
	]);
	return /* @__PURE__ */ Q(Hf.Provider, {
		value: i,
		children: r
	});
}
function Gf({ open: e, alert: t = !1, drawerSide: n, onClose: r, onOpenChangeComplete: i, instanceId: a, priority: o, trapFocus: s, portalContainer: c, closeOnOverlayClick: l, closeOnEscape: u = !0, children: d }) {
	let f = Uf()?.busy === !0, p = Ne(a, o, c ?? null);
	ri(() => {
		if (e && p && !c && !s) return ge();
	}, [
		p,
		e,
		c,
		s
	]);
	let m = t ? ad : nd;
	n && (m = Vd);
	let h = n ? { swipeDirection: {
		top: "up",
		bottom: "down",
		left: "left",
		right: "right"
	}[n] } : {};
	return /* @__PURE__ */ Q(m, {
		...h,
		open: e,
		onOpenChangeComplete: i,
		modal: s && !c && p,
		disablePointerDismissal: f || !l || !r,
		onOpenChange: (e, t) => {
			if (e || f || !r || !ne(a, t.event.target)) t.cancel();
			else if (t.reason === "focus-out" || t.reason === "escape-key" && (!u || c)) t.cancel();
			else {
				if (t.reason === "outside-press" && c) {
					let e = t.event.target;
					if (!(e instanceof Node) || !c.contains(e)) {
						t.cancel();
						return;
					}
				}
				r();
			}
		},
		children: /* @__PURE__ */ Q(Hf.Provider, {
			value: null,
			children: d
		})
	});
}
// ../ui-foundation/src/lib/Modal.tsx
var Kf = {
	sm: "max-w-sm",
	md: "max-w-md",
	lg: "max-w-2xl",
	xl: "max-w-4xl",
	full: "max-w-[min(96vw,80rem)]"
};
function qf({ isOpen: e, onClose: t, onOpenChangeComplete: n, unsavedChanges: r = !1, discardConfirmation: i, bodyLayout: a = "scroll", title: o, description: s, notification: c, tabs: l, children: u, stickyContent: d, footer: f, size: p = "md", variant: m, forceMaxHeight: h = !1, overlayClassName: g, contentClassName: _, headerClassName: v, bodyClassName: y, stickyContentClassName: b, footerClassName: x, titleClassName: S, descriptionClassName: C, closeButtonClassName: w, closeButtonLabel: T = "Close modal", showCloseButton: E = !0, closeOnOverlayClick: D = !0, closeOnEscape: O = !0, trapFocus: k = !0, restoreFocus: A = !0, initialFocusRef: j, portalContainer: M, animationMode: N = "preload-first-open" }) {
	let P = Uf(), F = Et(e, P?.onOwnerInvalidated ?? t), I = Lu(F, r, t, P?.busy), L = I.requestClose, R = ii(), z = ii(), ee = ii(), B = si(null), V = si(null), [H, U] = ci(0);
	ai(() => {
		F && wt();
	}, [F]), ai(() => {
		if (!F || !l || l.panels) return;
		let e = V.current;
		if (!e) return;
		let t = () => {
			U((t) => Math.max(t, e.scrollHeight));
		};
		t();
		let n = typeof ResizeObserver > "u" ? null : new ResizeObserver(t);
		return n?.observe(e), () => n?.disconnect();
	}, [
		F,
		l,
		u
	]);
	let te = wr(), W = M ?? te, G = on()?.closest("[popover=\"manual\"]"), re = W ?? G ?? (typeof document > "u" ? void 0 : document.body), [q, oe] = ci(null), [se, J] = ci(F);
	F && !se && J(!0);
	let ce = ti((e) => {
		e || J(!1), n?.(e);
	}, [n]), le = a === "workspace" ? "div" : Mu, ue = !(!P || W || D), de = Ju, fe = id, pe = Hu;
	return ae({
		containerRef: B,
		isOpen: F,
		instanceId: R,
		priority: Ae.modal,
		scope: W
	}), K({
		closeOnEscape: O,
		containerRef: B,
		instanceId: R,
		isOpen: F && !!W,
		onClose: L,
		trapFocus: k && !!W
	}), /* @__PURE__ */ $(Qe, {
		container: q,
		children: [/* @__PURE__ */ Q(Gf, {
			open: F,
			onClose: L,
			onOpenChangeComplete: ce,
			instanceId: R,
			priority: Ae.modal,
			trapFocus: k,
			portalContainer: W,
			closeOnOverlayClick: D,
			closeOnEscape: O,
			alert: ue,
			children: (F || se) && /* @__PURE__ */ $(Yu, {
				ref: oe,
				container: re,
				keepMounted: !0,
				"data-pc-ui": "",
				"aria-hidden": !F,
				inert: mi(!F),
				className: X("inset-0 z-[2000] flex items-center justify-center", "[--pc-dialog-viewport-inset:var(--pc-resolved-space-inset-spacious,1rem)] p-[var(--pc-dialog-viewport-inset)]", W ? "absolute" : "fixed", a === "workspace" && "[container-type:size] [container-name:pc-dialog]", g),
				children: [/* @__PURE__ */ Q(Vu, {
					forceRender: !0,
					"data-pc-motion": N === "standard" ? "none" : void 0,
					"data-slot": P ? "alert-dialog-overlay" : "dialog-overlay",
					className: "absolute inset-0 bg-[var(--pc-color-backdrop)] pc-dialog-backdrop-motion"
				}), /* @__PURE__ */ $(de, {
					ref: B,
					"data-pc-motion": N === "standard" ? "none" : void 0,
					finalFocus: A,
					initialFocus: () => ne(R) ? j?.current ?? (!P || B.current) : !1,
					"data-pc-ui": "",
					"data-slot": P ? "alert-dialog-content" : "dialog-content",
					"data-size": P ? "default" : void 0,
					"data-theme": Yt(m),
					role: P?.role ?? "dialog",
					"aria-busy": P?.busy || void 0,
					tabIndex: -1,
					"aria-labelledby": o ? z : void 0,
					"aria-describedby": [P?.descriptionId ?? (s ? ee : void 0)].filter(Boolean).join(" ") || void 0,
					className: X("pc-dialog-content relative z-10 flex min-h-0 min-w-0 w-full max-h-[calc(100dvh_-_2*var(--pc-dialog-viewport-inset))] flex-col gap-[var(--pc-resolved-space-stack-gap-spacious,1.25rem)] overflow-hidden rounded-[var(--pc-radius-modal,var(--pc-radius-3xl))] p-[var(--_pc-dialog-padding)] text-sm shadow-xl ring-1 ring-[var(--pc-color-modal-border,color-mix(in_srgb,var(--pc-resolved-theme-foreground)_5%,transparent))] dark:ring-[var(--pc-color-modal-border,color-mix(in_srgb,var(--pc-resolved-theme-foreground)_10%,transparent))] outline-none pc-dialog-motion", "[--_pc-dialog-padding:var(--pc-resolved-space-inset-spacious,1rem)]", "bg-[var(--pc-color-modal-background,var(--pc-resolved-theme-surface))] text-[var(--pc-color-modal-foreground,var(--pc-resolved-theme-foreground))]", Kf[p], a === "workspace" && [
						"min-h-[min(22rem,100cqh)]",
						"[@container_pc-dialog_(max-height:30rem)]:gap-[var(--pc-resolved-space-stack-gap,0.75rem)]",
						"[@container_pc-dialog_(max-height:30rem)]:[--_pc-dialog-padding:var(--pc-resolved-space-inset,0.75rem)]"
					], W && "max-h-full", h && (W ? "h-full" : "h-[calc(100dvh_-_2*var(--pc-dialog-viewport-inset))]"), N === "standard" && "transition-none", kr("modal"), _),
					children: [
						E && t && /* @__PURE__ */ Q("div", {
							"data-pc-ui": "",
							className: X("absolute end-4 top-4 z-10", w),
							children: /* @__PURE__ */ Q(yn, {
								variant: "neutral",
								appearance: "ghost",
								size: "sm",
								showTooltip: !1,
								iconOnly: !0,
								label: T,
								"aria-label": T,
								onClick: L,
								disabled: P?.busy,
								"data-slot": "dialog-close",
								leadingIcon: /* @__PURE__ */ Q(ie, {})
							})
						}),
						(o || s) && /* @__PURE__ */ $("header", {
							"data-pc-ui": "",
							"data-slot": P ? "alert-dialog-header" : "dialog-header",
							className: X("flex shrink-0 flex-col", P ? "gap-[var(--pc-resolved-space-stack-gap-compact,0.5rem)] text-start" : "gap-1.5", E && "pe-8", v),
							children: [o && /* @__PURE__ */ Q(fe, {
								id: z,
								"data-slot": P ? "alert-dialog-title" : "dialog-title",
								"data-pc-heading": "dialog",
								className: X("[overflow-wrap:anywhere]", S),
								children: o
							}), s && /* @__PURE__ */ Q(pe, {
								render: /* @__PURE__ */ Q("div", { "data-pc-ui": "" }),
								id: P?.descriptionId ?? ee,
								"data-slot": P ? "alert-dialog-description" : "dialog-description",
								"data-pc-heading": "description",
								className: X("text-[var(--pc-color-modal-muted-foreground,var(--pc-color-foreground-muted))]", C),
								children: s
							})]
						}),
						l && /* @__PURE__ */ Q(Vl, {
							options: l.options,
							value: l.value,
							onChange: l.onChange,
							ariaLabel: l.ariaLabel,
							disabled: l.disabled
						}),
						d && /* @__PURE__ */ Q("div", {
							"data-pc-ui": "",
							"data-slot": "sticky-content",
							className: X("shrink-0", b),
							children: d
						}),
						(u || l || c) && /* @__PURE__ */ Q(le, {
							className: X("flex min-h-0 shrink flex-1 flex-col overflow-hidden", a === "workspace" && ["[--_pc-workspace-title-inset:min(var(--pc-resolved-space-inset-spacious,1rem),var(--_pc-dialog-padding))]", "-mx-[var(--_pc-workspace-title-inset)]"], a === "scroll" && "-m-1 [&>[data-pc-scroll-area-viewport]]:m-0"),
							style: H ? { flexBasis: H } : void 0,
							children: /* @__PURE__ */ $("div", {
								"data-pc-ui": "",
								ref: (e) => {
									V.current = e, e && l && !l.panels && U((t) => Math.max(t, e.scrollHeight));
								},
								style: H ? { flexBasis: H } : void 0,
								"data-slot": "dialog-body",
								className: X("-m-1 min-h-0 min-w-0 overflow-y-auto scroll-fade-y overscroll-contain p-1", h && "flex-1", a === "workspace" && [
									"m-0 flex flex-1 flex-col overflow-hidden p-0",
									"[--pc-color-workspace-main-background:transparent]",
									"[--pc-color-panel-background:transparent]"
								], y),
								children: [c && /* @__PURE__ */ $("div", {
									"data-pc-ui": "",
									role: c.variant === "danger" ? "alert" : "status",
									"data-theme": Yt(c.variant),
									className: "mb-4 text-sm data-[theme=danger]:flex data-[theme=danger]:items-start data-[theme=danger]:gap-2 data-[theme=danger]:rounded-[var(--pc-radius-2xl)] data-[theme=danger]:px-3 data-[theme=danger]:py-2 data-[theme=danger]:[background:var(--pc-resolved-theme-surface)] data-[theme=danger]:text-[var(--pc-resolved-theme-foreground)]",
									children: [c.variant === "danger" && /* @__PURE__ */ Q(Hr, {
										"aria-hidden": "true",
										className: "mt-0.5 size-4 shrink-0"
									}), c.message]
								}), l?.panels ? /* @__PURE__ */ Q("div", {
									"data-pc-ui": "",
									"data-slot": "modal-tab-panels",
									className: "grid min-w-0 grid-cols-1 items-start",
									children: l.options.map((e) => {
										let t = l.panels?.[e.value];
										if (t === void 0) return null;
										let n = e.value === l.value;
										return /* @__PURE__ */ Q(Ru, {
											visible: n,
											keepLayout: !0,
											role: "tabpanel",
											"data-active": String(n),
											className: X("col-start-1 row-start-1 min-w-0", !n && "invisible pointer-events-none"),
											children: t
										}, e.value);
									})
								}) : u]
							})
						}),
						f && /* @__PURE__ */ Q("footer", {
							"data-pc-ui": "",
							"data-slot": P ? "alert-dialog-footer" : "dialog-footer",
							className: X(Iu, x),
							children: f
						})
					]
				})]
			})
		}), /* @__PURE__ */ Q(Jf, {
			isOpen: I.confirmationOpen,
			onKeepEditing: I.keepEditing,
			onDiscard: I.discard,
			portalContainer: W,
			copy: i
		})]
	});
}
function Jf({ isOpen: e, onKeepEditing: t, onDiscard: n, portalContainer: r, copy: i }) {
	let a = ii(), [o, s] = ci(e);
	return e && !o && s(!0), o ? /* @__PURE__ */ Q(Wf, {
		descriptionId: a,
		busy: !1,
		children: /* @__PURE__ */ Q(qf, {
			isOpen: e,
			onOpenChangeComplete: (e) => {
				e || s(!1);
			},
			title: i?.title ?? "Discard unsaved changes?",
			description: i?.description ?? "Your changes in this dialog have not been saved.",
			onClose: t,
			portalContainer: r,
			showCloseButton: !1,
			size: "sm",
			footer: /* @__PURE__ */ $(di, { children: [/* @__PURE__ */ Q(yn, {
				label: i?.keepEditingLabel ?? "Keep editing",
				variant: "neutral",
				appearance: "outline",
				onClick: t
			}), /* @__PURE__ */ Q(yn, {
				label: i?.discardLabel ?? "Discard changes",
				variant: "danger",
				onClick: n
			})] })
		})
	}) : null;
}
// ../ui-foundation/src/lib/drawerRecipes.ts
var Yf = "group/drawer-popup pointer-events-auto absolute z-50 m-(--drawer-inset,0px) flex h-(--drawer-content-height) max-h-(--drawer-content-max-height,none) min-h-0 w-(--drawer-content-width,auto) flex-col outline-none select-none [interpolate-size:allow-keywords] data-nested-drawer-open:overflow-hidden data-nested-drawer-open:brightness-95 after:pointer-events-none after:absolute after:bg-(--drawer-bleed-background,var(--pc-resolved-theme-surface)) data-[swipe-axis=x]:after:inset-y-0 data-[swipe-axis=x]:after:w-(--bleed) data-[swipe-axis=y]:after:inset-x-0 data-[swipe-axis=y]:after:h-(--bleed) data-[swipe-direction=down]:after:top-full data-[swipe-direction=left]:after:right-full data-[swipe-direction=right]:after:left-full data-[swipe-direction=up]:after:bottom-full [--drawer-content-height:var(--drawer-height,auto)] data-[swipe-axis=y]:[--drawer-content-max-height:calc(100%-1rem)] [--bleed:3rem] [--peek:1rem] [--stack-height:var(--drawer-frontmost-height,var(--drawer-height,0px))] [--stack-peek-offset:max(0px,calc((var(--nested-drawers)-var(--stack-progress))*var(--peek)))] [--stack-progress:clamp(0,var(--drawer-swipe-progress),1)] [--stack-scale-base:max(0,calc(1-(var(--nested-drawers)*var(--stack-step))))] [--stack-scale:clamp(0,calc(var(--stack-scale-base)+(var(--stack-step)*var(--stack-progress))),1)] [--stack-shrink:calc(1-var(--stack-scale))] [--stack-step:0.05] data-[swipe-axis=y]:inset-x-0 data-[swipe-axis=y]:data-nested-drawer-open:h-(--stack-height) data-[swipe-axis=x]:inset-y-0 data-[swipe-axis=x]:flex-row data-[swipe-direction=down]:bottom-0 data-[swipe-direction=down]:origin-bottom data-[swipe-direction=down]:[--closed-transform:translate3d(0,calc(100%+var(--drawer-inset,0px)+2px),0)] data-[swipe-direction=down]:[--translate-y:calc(var(--drawer-snap-point-offset,0px)+var(--drawer-swipe-movement-y)-var(--stack-peek-offset)-(var(--stack-shrink)*var(--stack-height)))] data-[swipe-direction=up]:top-0 data-[swipe-direction=up]:origin-top data-[swipe-direction=up]:[--closed-transform:translate3d(0,calc(-100%-var(--drawer-inset,0px)-2px),0)] data-[swipe-direction=up]:[--translate-y:calc(var(--drawer-snap-point-offset,0px)+var(--drawer-swipe-movement-y)+var(--stack-peek-offset)+(var(--stack-shrink)*var(--stack-height)))] data-[swipe-direction=left]:left-0 data-[swipe-direction=left]:origin-left data-[swipe-direction=left]:[--closed-transform:translate3d(calc(-100%-var(--drawer-inset,0px)-2px),0,0)] data-[swipe-direction=left]:[--translate-x:calc(var(--drawer-swipe-movement-x)+var(--stack-peek-offset)+(var(--stack-shrink)*100%))] data-[swipe-direction=right]:right-0 data-[swipe-direction=right]:origin-right data-[swipe-direction=right]:[--closed-transform:translate3d(calc(100%+var(--drawer-inset,0px)+2px),0,0)] data-[swipe-direction=right]:[--translate-x:calc(var(--drawer-swipe-movement-x)-var(--stack-peek-offset)-(var(--stack-shrink)*100%))] pc-drawer-popup bg-[var(--pc-resolved-theme-surface)] text-[var(--pc-resolved-theme-foreground)] rounded-[var(--pc-radius-drawer,var(--pc-radius-3xl))] border border-[var(--pc-color-border)] text-sm shadow-xl [--drawer-bleed-background:transparent] [--drawer-inset:0.5rem] [--drawer-stacked-shadow:0_-20px_25px_-5px_rgb(0_0_0/0.1),0_-8px_10px_-6px_rgb(0_0_0/0.1)] data-[swipe-direction=down]:data-nested-drawer-open:shadow-(--drawer-stacked-shadow) motion-reduce:transition-none", Xf = "absolute inset-0 bg-[var(--pc-color-backdrop)] data-ending-style:opacity-0 data-starting-style:opacity-0 motion-reduce:transition-none", Zf = "flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden overscroll-contain rounded-[inherit] transition-opacity duration-[var(--pc-motion-duration-content,160ms)] motion-reduce:transition-none select-text group-data-nested-drawer-open/drawer-popup:opacity-0 group-data-nested-drawer-swiping/drawer-popup:opacity-100 group-data-swiping/drawer-popup:select-none motion-reduce:transition-none", Qf = "preload-always", $f = "px-[var(--pc-resolved-space-inset-spacious,1rem)] py-[var(--pc-resolved-space-inset-spacious,1rem)] bg-[color:color-mix(in oklab,var(--pc-resolved-theme-surface) 90%, rgba(0,0,0,0))]", ep = "px-[var(--pc-resolved-space-inset-spacious,1rem)] py-[var(--pc-resolved-space-inset,0.75rem)] bg-[color:color-mix(in oklab,var(--pc-resolved-theme-surface) 96%, rgba(0,0,0,0))]", tp = "inset-0 z-[1050] flex h-full w-full overflow-clip", np = "shrink-0 bg-inherit p-[var(--pc-resolved-space-inset-spacious,1rem)]", rp = "border-b border-[var(--pc-color-border)]", ip = "text-[var(--pc-color-drawer-foreground,var(--pc-resolved-theme-foreground))] break-words", ap = "text-[var(--pc-color-drawer-muted-foreground,var(--pc-color-foreground-muted))] break-words", op = "min-h-0 w-full min-w-0 flex-1 overflow-y-auto scroll-fade-y overflow-x-hidden [scrollbar-width:thin] [scrollbar-color:var(--pc-color-depth-3)_transparent] [&::-webkit-scrollbar]:w-[6px] [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-[var(--pc-color-depth-3)] [&::-webkit-scrollbar-thumb]:rounded-[var(--pc-radius-full)]", sp = X($f, "bg-inherit"), cp = X(ep, "bg-inherit"), lp = {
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
}, up = () => () => void 0, dp = () => typeof document > "u" ? null : document.body, fp = () => null, pp = 0;
function mp({ isOpen: e, onClose: t, onOpenChangeComplete: n, unsavedChanges: r = !1, discardConfirmation: i, side: a = "right", size: o, title: s, description: c, headerActions: l, variant: u, onBack: d, backButtonLabel: f = "Back", backButtonDisabled: p = !1, children: m, portalContainer: h, overlayClassName: g, contentClassName: _, bodyClassName: v, closeOnOverlayClick: y = !0, closeOnEscape: b = !0, trapFocus: x = !0, restoreFocus: S = !0, initialFocusRef: C, ariaLabel: w, ariaLabelledby: T, ariaDescribedby: E, contentRef: D, fullSize: O = !1, rootClassName: k, showCloseButton: A = !0, showSwipeHandle: j = !1, closeButtonDisabled: M = !1, closeButtonClassName: N, closeButtonLabel: P, stickyContent: F, stickyContentClassName: I, footer: L, showHeaderDivider: R = !1, keepMounted: z = !1, animationMode: ee = Qf }) {
	let B = Uf(), V = Et(e, B?.onOwnerInvalidated ?? t), H = Lu(V, r, t, B?.busy), U = H.requestClose, [te, W] = ci(V), [G, re] = ci(V);
	V && !te && W(!0), V && !G && re(!0);
	let q = ti((e) => {
		e || W(!1), n?.(e);
	}, [n]), oe = si(null), se = si(null), J = si(null), ce = O ? "full" : o ?? "md";
	J.current === null && (J.current = `pc-drawer-${String(++pp)}`);
	let le = J.current, ue = oi(() => ({ size: lp[a][ce] }), [ce, a]), de = on(), fe = wr(), pe = h ?? fe, me = li(up, dp, fp);
	ai(() => {
		V && wt();
	}, [V]), ae({
		containerRef: oe,
		isOpen: V,
		instanceId: le,
		priority: Ae.drawer,
		scope: pe
	}), K({
		closeOnEscape: b,
		containerRef: oe,
		instanceId: le,
		isOpen: V && !!pe,
		onClose: U,
		trapFocus: x && !!pe
	});
	let he = ti((e) => {
		oe.current = e, D?.(e);
	}, [D]);
	ai(() => {
		let e = oe.current;
		e?.toggleAttribute("inert", !V);
		let t = pe?.ownerDocument;
		if (!S || !t) {
			se.current = null;
			return;
		}
		let n = t.activeElement;
		if (V) {
			!se.current && n instanceof HTMLElement && n !== t.body && !e?.contains(n) && (se.current = n);
			return;
		}
		let r = se.current;
		se.current = null, r?.isConnected && (n === t.body || e?.contains(n)) && r.focus({ preventScroll: !0 });
	}, [
		V,
		pe,
		S
	]);
	let ge = ti(() => {
		V && y && t && ne(le) && U?.();
	}, [
		V,
		y,
		t,
		U,
		le
	]), _e = ti((e) => {
		e.stopPropagation();
	}, []), ve = oi(() => X(pe ? `absolute ${tp}` : `fixed ${tp}`, g), [g, pe]), ye = X(Yf, "pc-sheet-motion", ee === "standard" && "transition-none", ue.size, kr("drawer"), "bg-[var(--pc-color-drawer-background,var(--pc-resolved-theme-surface))] text-[var(--pc-color-drawer-foreground,var(--pc-resolved-theme-foreground))]", _, "max-w-[calc(100%-1rem)]"), be = oi(() => P ?? w ?? "Close drawer", [w, P]), xe = Yt(u), Se = ii(), Ce = ii(), we = T || (s ? Se : void 0), Te = E || (c ? Ce : void 0), Ee = we ? void 0 : w, De = pe ?? de ?? me;
	if (!De) return null;
	let Oe = !!d, ke = !!(s || c || l || Oe || A && t), je = !!(j && a === "bottom" && U), Me = ke && /* @__PURE__ */ Q("header", {
		"data-pc-ui": "",
		className: X(np, je && "py-[var(--pc-space-4,1rem)]", R && rp),
		children: /* @__PURE__ */ $("div", {
			"data-pc-ui": "",
			className: "flex items-center justify-between gap-[var(--pc-resolved-space-inline-gap-spacious,0.75rem)]",
			children: [/* @__PURE__ */ $("div", {
				"data-pc-ui": "",
				className: "min-w-0 flex-1 space-y-1.5",
				children: [s && /* @__PURE__ */ Q(of, {
					id: we,
					"data-slot": "drawer-title",
					"data-pc-heading": "pane",
					className: ip,
					children: s
				}), c && /* @__PURE__ */ Q(_d, {
					id: Te,
					"data-slot": "drawer-description",
					"data-pc-heading": "description",
					className: ap,
					children: c
				})]
			}), /* @__PURE__ */ $("div", {
				"data-pc-ui": "",
				"data-base-ui-swipe-ignore": je || void 0,
				className: "flex shrink-0 items-center gap-[var(--pc-resolved-space-inline-gap,0.5rem)]",
				children: [
					Oe && d && /* @__PURE__ */ Q(yn, {
						variant: "neutral",
						appearance: "ghost",
						size: "sm",
						label: f,
						onClick: d,
						disabled: p,
						iconOnly: !0,
						leadingIcon: /* @__PURE__ */ Q(rr, {})
					}),
					l,
					A && t && /* @__PURE__ */ Q("span", {
						"data-pc-ui": "",
						className: X("flex shrink-0", N),
						children: /* @__PURE__ */ Q(yn, {
							variant: "neutral",
							appearance: "ghost",
							size: "sm",
							showTooltip: !1,
							"data-slot": "drawer-close",
							label: be,
							onClick: U,
							disabled: M || B?.busy,
							iconOnly: !0,
							leadingIcon: /* @__PURE__ */ Q(ie, {})
						})
					})
				]
			})]
		})
	});
	return /* @__PURE__ */ $(di, { children: [/* @__PURE__ */ Q(Gf, {
		drawerSide: a,
		open: V,
		onOpenChangeComplete: q,
		onClose: U,
		instanceId: le,
		priority: Ae.drawer,
		trapFocus: x,
		portalContainer: pe,
		closeOnOverlayClick: y,
		closeOnEscape: b,
		children: /* @__PURE__ */ $(Rd, {
			container: De,
			keepMounted: z && G,
			hidden: !V && !te,
			"data-pc-ui": "",
			onClick: _e,
			className: X(ve, k, !V && !te && "hidden", V || te ? "pointer-events-auto" : "pointer-events-none"),
			role: "presentation",
			"aria-hidden": !V,
			children: [/* @__PURE__ */ Q(md, {
				render: /* @__PURE__ */ Q("button", {
					"data-pc-ui": "",
					type: "button"
				}),
				forceRender: !0,
				"data-pc-ui": "",
				"data-pc-motion": ee === "standard" ? "none" : void 0,
				className: X(Xf, "pc-sheet-backdrop-motion", ee === "standard" && "transition-none"),
				"aria-label": be,
				"data-slot": "drawer-backdrop",
				onPointerDown: (e) => {
					e.preventDefault();
				},
				tabIndex: -1,
				"aria-hidden": "true",
				onClick: (e) => {
					e.stopPropagation(), ge();
				}
			}), /* @__PURE__ */ Q(Cf, {
				className: "pointer-events-none absolute inset-0 overflow-clip",
				children: /* @__PURE__ */ $(Ld, {
					ref: he,
					"data-pc-motion": ee === "standard" ? "none" : void 0,
					onClick: _e,
					onKeyDown: (e) => {
						e.defaultPrevented && e.preventBaseUIHandler();
					},
					initialFocus: () => ne(le) ? C?.current ?? (!B || oe.current) : !1,
					finalFocus: S,
					"data-pc-ui": "",
					role: B?.role ?? "dialog",
					"aria-busy": B?.busy || void 0,
					"aria-labelledby": we,
					"aria-describedby": [Te, B?.descriptionId].filter(Boolean).join(" ") || void 0,
					"aria-label": Ee,
					tabIndex: -1,
					"data-theme": xe,
					"data-side": a,
					"data-swipe-axis": a === "left" || a === "right" ? "x" : "y",
					className: X("pointer-events-auto", ye),
					children: [je && /* @__PURE__ */ $("div", {
						"data-pc-ui": "",
						"data-slot": "drawer-masthead",
						"data-disabled": B?.busy || void 0,
						"data-base-ui-swipe-ignore": B?.busy || void 0,
						children: [/* @__PURE__ */ Q("div", {
							"aria-hidden": "true",
							"data-pc-ui": "",
							"data-slot": "drawer-swipe-handle",
							children: /* @__PURE__ */ Q("span", { "data-pc-ui": "" })
						}), Me]
					}), /* @__PURE__ */ $(gd, {
						"data-drawer-internals": "",
						className: X(Zf),
						children: [
							!je && Me,
							F ? /* @__PURE__ */ Q("div", {
								"data-pc-ui": "",
								className: X("flex-shrink-0", cp, I),
								"data-slot": "sticky-content",
								children: F
							}) : null,
							/* @__PURE__ */ Q(Mu, {
								className: "flex-1",
								children: /* @__PURE__ */ Q("div", {
									"data-pc-ui": "",
									className: X(op, v),
									children: m
								})
							}),
							L ? /* @__PURE__ */ Q("div", {
								"data-pc-ui": "",
								className: X(Iu, sp),
								children: L
							}) : null
						]
					})]
				})
			})]
		})
	}), /* @__PURE__ */ Q(Jf, {
		isOpen: H.confirmationOpen,
		onKeepEditing: H.keepEditing,
		onDiscard: H.discard,
		portalContainer: pe,
		copy: i
	})] });
}
// ../ui-foundation/src/lib/LinearProgress.tsx
var hp = {
	xl: "h-4",
	lg: "h-3.5",
	md: "h-3",
	sm: "h-2",
	xs: "h-1.5"
}, gp = {
	neutral: Y("[--pc-linear-progress-surface:var(--pc-resolved-theme-supporting-background)]", "[--pc-linear-progress-text:var(--pc-resolved-theme-supporting-foreground)]"),
	secondary: Y("[--pc-linear-progress-surface:var(--pc-color-secondary,var(--pc-resolved-theme-secondary-background,var(--pc-resolved-theme-supporting-background)))]", "[--pc-linear-progress-text:var(--pc-color-secondary-foreground,var(--pc-resolved-theme-secondary-foreground,var(--pc-resolved-theme-supporting-foreground)))]"),
	primary: Y("[--pc-linear-progress-surface:var(--pc-color-primary,var(--pc-resolved-theme-action-background))]", "[--pc-linear-progress-text:var(--pc-color-primary-foreground,var(--pc-resolved-theme-action-foreground))]"),
	success: Y("[--pc-linear-progress-surface:var(--pc-color-success-accent,var(--pc-internal-cashier-success-accent-fallback))]", "[--pc-linear-progress-text:var(--pc-color-success-accent-foreground,var(--pc-internal-cashier-success-accent-foreground-fallback))]"),
	danger: Y("[--pc-linear-progress-surface:var(--pc-color-destructive)]", "[--pc-linear-progress-text:var(--pc-color-destructive-foreground)]"),
	warning: Y("[--pc-linear-progress-surface:var(--pc-color-warning-accent)]", "[--pc-linear-progress-text:var(--pc-color-warning-accent-foreground)]"),
	info: Y("[--pc-linear-progress-surface:var(--pc-color-info-accent)]", "[--pc-linear-progress-text:var(--pc-color-info-accent-foreground)]")
}, _p = (e, t, n) => Math.min(Math.max(e, t), n), vp = (e) => Number.isFinite(e) ? Math.max(Math.trunc(e ?? 1), 1) : 1, yp = (e, t) => Number.isFinite(e) ? _p(Math.trunc(e ?? 0), 0, Math.max(t - 1, 0)) : 0, bp = ({ stepCount: e = 1, currentStepIndex: t = 0, showInitialFill: n = !1 }) => {
	let r = vp(e), i = yp(t, r);
	return r <= 1 ? 100 : _p(n ? (i + 1) / r * 100 : i / (r - 1) * 100, 0, 100);
};
function xp({ mode: e = "determinate", size: t = "md", variant: n = "default", trackTone: r = "neutral", inheritTheme: i = !1, stepCount: a = 1, currentStepIndex: o = 0, showInitialFill: s = !1, showPercentageLabel: c = !1, rangeLabelsColour: l = "muted", rangeLabels: u, id: d, ariaLabel: f, ariaLabelledBy: p, ariaDescribedBy: m }) {
	let h = i ? void 0 : Yt(n), g = h ? gp[h] : void 0, _ = "[background:var(--pc-color-progress-bar-fill,var(--pc-linear-progress-surface,var(--pc-resolved-theme-surface)))]", v = r === "depth" ? "[background:var(--pc-color-progress-bar-track,color-mix(in_srgb,var(--pc-resolved-theme-supporting-background)_85%,var(--pc-resolved-theme-supporting-foreground)))]" : "[background:var(--pc-color-progress-bar-track,var(--pc-resolved-theme-supporting-background))]", y = e === "indeterminate", b = y ? void 0 : bp({
		stepCount: a,
		currentStepIndex: o,
		showInitialFill: s
	}), x = b === void 0 ? void 0 : `${b.toFixed(2)}%`, S = !y && b !== void 0 && b <= 0, C = b !== void 0 && b > 0 && b < 100, w = b === void 0 ? void 0 : Math.round(b), T = c && !y && w !== void 0 && w < 100, E = u !== void 0 && !y && b !== void 0, D = T ? `${String(w)}%` : null, O = T ? D ?? void 0 : void 0;
	return /* @__PURE__ */ $("div", {
		"data-pc-ui": "",
		id: d,
		role: "progressbar",
		"data-slot": "linear-progress",
		"data-mode": e,
		"data-size": t,
		"data-track-tone": r,
		"aria-label": f,
		"aria-labelledby": p,
		"aria-describedby": m,
		"aria-valuemin": y ? void 0 : 0,
		"aria-valuemax": y ? void 0 : 100,
		"aria-valuenow": b === void 0 ? void 0 : Math.round(b),
		className: "block w-full overflow-visible",
		children: [/* @__PURE__ */ $("div", {
			"data-pc-ui": "",
			"data-slot": "linear-progress-bar",
			"data-pc-variant": h,
			className: Y(kr("progressBar"), "relative block w-full overflow-visible", g),
			children: [/* @__PURE__ */ Q("div", {
				"data-pc-ui": "",
				"data-slot": "linear-progress-track",
				className: Y("relative w-full overflow-hidden rounded-[var(--pc-radius-full)]", "[box-shadow:inset_0_0_0_1px_var(--pc-color-progress-bar-border,var(--pc-linear-progress-border,transparent))]", S ? "[background:transparent]" : v, hp[t]),
				children: /* @__PURE__ */ Q("span", {
					"data-pc-ui": "",
					"aria-hidden": "true",
					"data-slot": "linear-progress-fill",
					"data-mode": e,
					className: X(Y("block h-full", _, "will-change-[transform,width]", C ? "rounded-r-[var(--pc-radius-full)]" : void 0), y ? Y("absolute inset-y-0 left-0 w-[36%]", "rounded-[var(--pc-radius-full)]", "motion-safe:animate-[pc-linear-progress-indeterminate_1.4s_ease-in-out_infinite] motion-reduce:animate-none") : "transition-[width] duration-[var(--pc-motion-duration-content,160ms)] ease-[var(--pc-motion-ease-reveal)]"),
					style: x ? { width: x } : void 0
				})
			}), T && /* @__PURE__ */ Q("span", {
				"data-pc-ui": "",
				"aria-hidden": "true",
				"data-slot": "linear-progress-percentage-label",
				className: Y("pointer-events-none absolute top-1/2 z-[1]", "-translate-x-1/2 -translate-y-1/2", "rounded-[var(--pc-radius-full)] px-1 py-px", "whitespace-nowrap text-[0.625rem] font-medium leading-none", _, "text-[var(--pc-color-progress-bar-foreground,var(--pc-linear-progress-text,var(--pc-resolved-theme-foreground)))]", "transition-[left] duration-[var(--pc-motion-duration-content,160ms)] ease-[var(--pc-motion-ease-reveal)]"),
				style: { left: O },
				children: D
			})]
		}), E && /* @__PURE__ */ $("div", {
			"data-pc-ui": "",
			"aria-hidden": "true",
			"data-slot": "linear-progress-range-labels",
			className: Y("mt-1.5 flex w-full justify-between gap-2", "text-xs font-normal leading-none", l === "inherit" ? "text-current" : "text-[var(--pc-color-foreground-muted)]"),
			children: [/* @__PURE__ */ Q("span", {
				"data-pc-ui": "",
				children: u.min
			}), /* @__PURE__ */ Q("span", {
				"data-pc-ui": "",
				children: u.max
			})]
		})]
	});
}
// ../ui-foundation/src/lib/FullscreenLoader.tsx
function Sp({ label: e = "Loading", message: t, testId: n, delayMs: r = 180, fadeInMs: i = 160, indicatorSize: a = "sm", indicatorTone: o = "current", iconSlot: s, className: c, onVisibleChange: l, style: u, ...d }) {
	let f = Math.max(0, r), p = Math.max(0, i), m = f > 0, h = p > 0, [g, _] = ci(!1), v = !m || g, y = t ?? e, b = o === "inverted" ? "text-[var(--pc-text-inverted-80,var(--pc-resolved-theme-surface))]" : "text-[var(--pc-color-foreground-muted,var(--pc-resolved-theme-foreground))]", x = h ? {
		...u,
		"--pc-fullscreen-loader-fade-in-ms": `${String(p)}ms`
	} : u;
	return ri(() => {
		if (!m) return;
		let e = window.setTimeout(() => {
			_(!0);
		}, f);
		return () => {
			window.clearTimeout(e);
		};
	}, [f, m]), ri(() => {
		l?.(v);
	}, [v, l]), v ? /* @__PURE__ */ $("div", {
		"data-pc-ui": "",
		...d,
		"data-slot": "fullscreen-loader",
		"data-testid": n,
		role: "status",
		"aria-label": y,
		"aria-live": "polite",
		style: x,
		className: X(Y("flex h-full min-h-full w-full min-w-0 flex-1", "flex-col items-center justify-center gap-4 px-6 py-7", "text-[var(--pc-resolved-theme-foreground)]", h ? "pc-fullscreen-loader-enter" : "opacity-100"), c),
		children: [/* @__PURE__ */ Q(Vt, {
			size: a,
			tone: o,
			iconSlot: s,
			fadeInMs: 0
		}), t ? /* @__PURE__ */ Q("span", {
			"data-pc-ui": "",
			"data-slot": "fullscreen-loader-message",
			className: Y("text-center text-sm font-medium leading-5", b),
			children: t
		}) : /* @__PURE__ */ Q("span", {
			"data-pc-ui": "",
			className: "sr-only",
			children: y
		})]
	}) : null;
}
// ../ui-foundation/src/lib/cashierThemeVariables.ts
var Cp = "--hf-font-family", wp = (e) => e.startsWith("--") ? e : `--${e}`, Tp = (e) => typeof e == "string" && e.trim() || null, Ep = (e) => typeof e == "number" || typeof e == "string" && e.trim().length > 0, Dp = (e) => {
	let t = e.trim(), i = n.exec(t);
	if (i) {
		let e = i[1];
		return {
			red: parseInt(e.slice(0, 2), 16),
			green: parseInt(e.slice(2, 4), 16),
			blue: parseInt(e.slice(4, 6), 16)
		};
	}
	let a = r.exec(t);
	if (!a) return null;
	let [o, s, c] = a[1].split("").map((e) => parseInt(`${e}${e}`, 16));
	return {
		red: o,
		green: s,
		blue: c
	};
}, Op = ({ red: e, green: t, blue: n }) => {
	let r = (e) => {
		let t = e / 255;
		return t <= .03928 ? t / 12.92 : ((t + .055) / 1.055) ** 2.4;
	}, i = r(e), a = r(t), o = r(n);
	return .2126 * i + .7152 * a + .0722 * o;
}, kp = (e, t) => {
	let n = Math.max(e, t), r = Math.min(e, t);
	return (n + .05) / (r + .05);
}, Ap = (e) => {
	let t = Dp(e);
	if (!t) return null;
	let n = Op(t);
	return kp(n, 0) >= kp(1, n) ? "#000000" : "#ffffff";
}, jp = (e, t = {}) => {
	if (!e) return {};
	let n = {}, r = Object.entries(e);
	for (let [e, i] of r) {
		let r = e.trim();
		if (r && r !== "themeTokenVersion" && (typeof i == "string" || typeof i == "number")) {
			if (r === "fontFamily") {
				let e = Tp(i);
				e && (n.fontFamily = e, t.includeHostedFieldsFontFamily && (n[Cp] = e));
			} else if (typeof i == "string") {
				let e = i.trim();
				if (!e) continue;
				n[wp(r)] = e;
			} else n[wp(r)] = i;
		}
	}
	return !Ep(n.fontFamily) && Tp(n["--pc-font-family"] ?? "") && (n.fontFamily = "var(--pc-font-family)"), n;
};
function Mp(e, t) {
	if (Ep(e["--pc-color-text"]) && !Ep(e["--pc-color-neutral-text"]) && (e["--pc-color-neutral-text"] = t === "reference" ? "var(--pc-resolved-theme-foreground)" : e["--pc-color-text"]), Ep(e["--pc-color-secondary"]) && !Ep(e["--pc-color-secondary-lighter"]) && (e["--pc-color-secondary-lighter"] = zr["--pc-color-secondary-lighter"]), Ep(e["--pc-color-secondary"]) && !Ep(e["--pc-color-secondary-lightest"]) && (e["--pc-color-secondary-lightest"] = zr["--pc-color-secondary-lightest"]), !Ep(e["--pc-color-accent-text"])) {
		let t = e["--pc-color-secondary-text"];
		if (typeof t == "string") e["--pc-color-accent-text"] = t;
		else {
			let t = e["--pc-color-accent"] ?? e["--pc-color-secondary"];
			if (typeof t == "string") {
				let n = Ap(t);
				n && (e["--pc-color-accent-text"] = n);
			}
		}
	}
}
// ../../node_modules/css-tree/lib/utils/List.js
var Np = null, Pp = class e {
	static createItem(e) {
		return {
			prev: null,
			next: null,
			data: e
		};
	}
	constructor() {
		this.head = null, this.tail = null, this.cursor = null;
	}
	createItem(t) {
		return e.createItem(t);
	}
	allocateCursor(e, t) {
		let n;
		return Np === null ? n = {
			prev: e,
			next: t,
			cursor: this.cursor
		} : (n = Np, Np = Np.cursor, n.prev = e, n.next = t, n.cursor = this.cursor), this.cursor = n, n;
	}
	releaseCursor() {
		let { cursor: e } = this;
		this.cursor = e.cursor, e.prev = null, e.next = null, e.cursor = Np, Np = e;
	}
	updateCursors(e, t, n, r) {
		let { cursor: i } = this;
		for (; i !== null;) i.prev === e && (i.prev = t), i.next === n && (i.next = r), i = i.cursor;
	}
	*[Symbol.iterator]() {
		for (let e = this.head; e !== null; e = e.next) yield e.data;
	}
	get size() {
		let e = 0;
		for (let t = this.head; t !== null; t = t.next) e++;
		return e;
	}
	get isEmpty() {
		return this.head === null;
	}
	get first() {
		return this.head && this.head.data;
	}
	get last() {
		return this.tail && this.tail.data;
	}
	fromArray(t) {
		let n = null;
		this.head = null;
		for (let r of t) {
			let t = e.createItem(r);
			n === null ? this.head = t : n.next = t, t.prev = n, n = t;
		}
		return this.tail = n, this;
	}
	toArray() {
		return [...this];
	}
	toJSON() {
		return [...this];
	}
	forEach(e, t = this) {
		let n = this.allocateCursor(null, this.head);
		for (; n.next !== null;) {
			let r = n.next;
			n.next = r.next, e.call(t, r.data, r, this);
		}
		this.releaseCursor();
	}
	forEachRight(e, t = this) {
		let n = this.allocateCursor(this.tail, null);
		for (; n.prev !== null;) {
			let r = n.prev;
			n.prev = r.prev, e.call(t, r.data, r, this);
		}
		this.releaseCursor();
	}
	reduce(e, t, n = this) {
		let r = this.allocateCursor(null, this.head), i = t, a;
		for (; r.next !== null;) a = r.next, r.next = a.next, i = e.call(n, i, a.data, a, this);
		return this.releaseCursor(), i;
	}
	reduceRight(e, t, n = this) {
		let r = this.allocateCursor(this.tail, null), i = t, a;
		for (; r.prev !== null;) a = r.prev, r.prev = a.prev, i = e.call(n, i, a.data, a, this);
		return this.releaseCursor(), i;
	}
	some(e, t = this) {
		for (let n = this.head; n !== null; n = n.next) if (e.call(t, n.data, n, this)) return !0;
		return !1;
	}
	map(t, n = this) {
		let r = new e();
		for (let e = this.head; e !== null; e = e.next) r.appendData(t.call(n, e.data, e, this));
		return r;
	}
	filter(t, n = this) {
		let r = new e();
		for (let e = this.head; e !== null; e = e.next) t.call(n, e.data, e, this) && r.appendData(e.data);
		return r;
	}
	nextUntil(e, t, n = this) {
		if (e === null) return;
		let r = this.allocateCursor(null, e);
		for (; r.next !== null;) {
			let e = r.next;
			if (r.next = e.next, t.call(n, e.data, e, this)) break;
		}
		this.releaseCursor();
	}
	prevUntil(e, t, n = this) {
		if (e === null) return;
		let r = this.allocateCursor(e, null);
		for (; r.prev !== null;) {
			let e = r.prev;
			if (r.prev = e.prev, t.call(n, e.data, e, this)) break;
		}
		this.releaseCursor();
	}
	clear() {
		this.head = null, this.tail = null;
	}
	copy() {
		let t = new e();
		for (let e of this) t.appendData(e);
		return t;
	}
	prepend(e) {
		return this.updateCursors(null, e, this.head, e), this.head === null ? this.tail = e : (this.head.prev = e, e.next = this.head), this.head = e, this;
	}
	prependData(t) {
		return this.prepend(e.createItem(t));
	}
	append(e) {
		return this.insert(e);
	}
	appendData(t) {
		return this.insert(e.createItem(t));
	}
	insert(e, t = null) {
		if (t !== null) {
			if (this.updateCursors(t.prev, e, t, e), t.prev === null) {
				if (this.head !== t) throw Error("before doesn't belong to list");
				this.head = e, t.prev = e, e.next = t, this.updateCursors(null, e);
			} else t.prev.next = e, e.prev = t.prev, t.prev = e, e.next = t;
		} else this.updateCursors(this.tail, e, null, e), this.tail === null ? this.head = e : (this.tail.next = e, e.prev = this.tail), this.tail = e;
		return this;
	}
	insertData(t, n) {
		return this.insert(e.createItem(t), n);
	}
	remove(e) {
		if (this.updateCursors(e, e.prev, e, e.next), e.prev !== null) e.prev.next = e.next;
		else {
			if (this.head !== e) throw Error("item doesn't belong to list");
			this.head = e.next;
		}
		if (e.next !== null) e.next.prev = e.prev;
		else {
			if (this.tail !== e) throw Error("item doesn't belong to list");
			this.tail = e.prev;
		}
		return e.prev = null, e.next = null, e;
	}
	push(t) {
		this.insert(e.createItem(t));
	}
	pop() {
		return this.tail === null ? null : this.remove(this.tail);
	}
	unshift(t) {
		this.prepend(e.createItem(t));
	}
	shift() {
		return this.head === null ? null : this.remove(this.head);
	}
	prependList(e) {
		return this.insertList(e, this.head);
	}
	appendList(e) {
		return this.insertList(e);
	}
	insertList(e, t) {
		return e.head === null || (t == null ? (this.updateCursors(this.tail, e.tail, null, e.head), this.tail === null ? this.head = e.head : (this.tail.next = e.head, e.head.prev = this.tail), this.tail = e.tail) : (this.updateCursors(t.prev, e.tail, t, e.head), t.prev === null ? this.head = e.head : (t.prev.next = e.head, e.head.prev = t.prev), t.prev = e.tail, e.tail.next = t), e.head = null, e.tail = null), this;
	}
	replace(e, t) {
		"head" in t ? this.insertList(t, e) : this.insert(t, e), this.remove(e);
	}
};
// ../../node_modules/css-tree/lib/utils/create-custom-error.js
function Fp(e, t) {
	let n = Object.create(SyntaxError.prototype), r = /* @__PURE__ */ Error();
	return Object.assign(n, {
		name: e,
		message: t,
		get stack() {
			return (r.stack || "").replace(/^(.+\n){1,3}/, `${e}: ${t}\n`);
		}
	});
}
// ../../node_modules/css-tree/lib/parser/SyntaxError.js
var Ip = 100, Lp = 60, Rp = "    ";
function zp({ source: e, line: t, column: n, baseLine: r, baseColumn: i }, a) {
	function o(e, t) {
		return s.slice(e, t).map((t, n) => String(e + n + 1).padStart(u) + " |" + t).join("\n");
	}
	let s = ("\n".repeat(Math.max(r - 1, 0)) + " ".repeat(Math.max(i - 1, 0)) + e).split(/\r\n?|\n|\f/), c = Math.max(1, t - a) - 1, l = Math.min(t + a, s.length + 1), u = Math.max(4, String(l).length) + 1, d = 0;
	n += 3 * (s[t - 1].substr(0, n - 1).match(/\t/g) || []).length, n > Ip && (d = n - Lp + 3, n = 58);
	for (let e = c; e <= l; e++) e >= 0 && e < s.length && (s[e] = s[e].replace(/\t/g, Rp), s[e] = (d > 0 && s[e].length > d ? "…" : "") + s[e].substr(d, 98) + (s[e].length > d + Ip - 1 ? "…" : ""));
	return [
		o(c, t),
		Array(n + u + 2).join("-") + "^",
		o(t, l)
	].filter(Boolean).join("\n").replace(/^(\s+\d+\s+\|\n)+/, "").replace(/\n(\s+\d+\s+\|)+$/, "");
}
function Bp(e, t, n, r, i, a = 1, o = 1) {
	return Object.assign(Fp("SyntaxError", e), {
		source: t,
		offset: n,
		line: r,
		column: i,
		sourceFragment(e) {
			return zp({
				source: t,
				line: r,
				column: i,
				baseLine: a,
				baseColumn: o
			}, isNaN(e) ? 0 : e);
		},
		get formattedMessage() {
			return `Parse error: ${e}\n` + zp({
				source: t,
				line: r,
				column: i,
				baseLine: a,
				baseColumn: o
			}, 2);
		}
	});
}
// ../../node_modules/css-tree/lib/tokenizer/char-code-definitions.js
var Vp = 0;
function Hp(e) {
	return e >= 48 && e <= 57;
}
function Up(e) {
	return Hp(e) || e >= 65 && e <= 70 || e >= 97 && e <= 102;
}
function Wp(e) {
	return e >= 65 && e <= 90;
}
function Gp(e) {
	return e >= 97 && e <= 122;
}
function Kp(e) {
	return Wp(e) || Gp(e);
}
function qp(e) {
	return e >= 128;
}
function Jp(e) {
	return Kp(e) || qp(e) || e === 95;
}
function Yp(e) {
	return Jp(e) || Hp(e) || e === 45;
}
function Xp(e) {
	return e >= 0 && e <= 8 || e === 11 || e >= 14 && e <= 31 || e === 127;
}
function Zp(e) {
	return e === 10 || e === 13 || e === 12;
}
function Qp(e) {
	return Zp(e) || e === 32 || e === 9;
}
function $p(e, t) {
	return !(e !== 92 || Zp(t) || t === Vp);
}
function em(e, t, n) {
	return e === 45 ? Jp(t) || t === 45 || $p(t, n) : Jp(e) ? !0 : e === 92 && $p(e, t);
}
function tm(e, t, n) {
	return e === 43 || e === 45 ? Hp(t) ? 2 : t === 46 && Hp(n) ? 3 : 0 : e === 46 ? Hp(t) ? 2 : 0 : +!!Hp(e);
}
function nm(e) {
	return +(e === 65279 || e === 65534);
}
var rm = Array(128);
for (let e = 0; e < rm.length; e++) rm[e] = Qp(e) && 130 || Hp(e) && 131 || Jp(e) && 132 || Xp(e) && 133 || e || 128;
function im(e) {
	return e < 128 ? rm[e] : 132;
}
// ../../node_modules/css-tree/lib/tokenizer/utils.js
function am(e, t) {
	return t < e.length ? e.charCodeAt(t) : 0;
}
function om(e, t, n) {
	return n === 13 && am(e, t + 1) === 10 ? 2 : 1;
}
function sm(e, t, n) {
	let r = e.charCodeAt(t);
	return Wp(r) && (r |= 32), r === n;
}
function cm(e, t, n, r) {
	if (n - t !== r.length || t < 0 || n > e.length) return !1;
	for (let i = t; i < n; i++) {
		let n = r.charCodeAt(i - t), a = e.charCodeAt(i);
		if (Wp(a) && (a |= 32), a !== n) return !1;
	}
	return !0;
}
function lm(e, t) {
	for (; t >= 0 && Qp(e.charCodeAt(t)); t--);
	return t + 1;
}
function um(e, t) {
	for (; t < e.length && Qp(e.charCodeAt(t)); t++);
	return t;
}
function dm(e, t) {
	for (; t < e.length && Hp(e.charCodeAt(t)); t++);
	return t;
}
function fm(e, t) {
	if (t += 2, Up(am(e, t - 1))) {
		for (let n = Math.min(e.length, t + 5); t < n && Up(am(e, t)); t++);
		let n = am(e, t);
		Qp(n) && (t += om(e, t, n));
	}
	return t;
}
function pm(e, t) {
	for (; t < e.length; t++) {
		let n = e.charCodeAt(t);
		if (!Yp(n)) {
			if ($p(n, am(e, t + 1))) t = fm(e, t) - 1;
			else break;
		}
	}
	return t;
}
function mm(e, t) {
	let n = e.charCodeAt(t);
	if ((n === 43 || n === 45) && (n = e.charCodeAt(t += 1)), Hp(n) && (t = dm(e, t + 1), n = e.charCodeAt(t)), n === 46 && Hp(e.charCodeAt(t + 1)) && (t += 2, t = dm(e, t)), sm(e, t, 101)) {
		let r = 0;
		n = e.charCodeAt(t + 1), (n === 45 || n === 43) && (r = 1, n = e.charCodeAt(t + 2)), Hp(n) && (t = dm(e, t + 1 + r + 1));
	}
	return t;
}
function hm(e, t) {
	for (; t < e.length; t++) {
		let n = e.charCodeAt(t);
		if (n === 41) {
			t++;
			break;
		}
		$p(n, am(e, t + 1)) && (t = fm(e, t));
	}
	return t;
}
function gm(e) {
	if (e.length === 1 && !Up(e.charCodeAt(0))) return e[0];
	let t = parseInt(e, 16);
	return (t === 0 || t >= 55296 && t <= 57343 || t > 1114111) && (t = 65533), String.fromCodePoint(t);
}
// ../../node_modules/css-tree/lib/tokenizer/names.js
var _m = /* @__PURE__ */ "EOF-token.ident-token.function-token.at-keyword-token.hash-token.string-token.bad-string-token.url-token.bad-url-token.delim-token.number-token.percentage-token.dimension-token.whitespace-token.CDO-token.CDC-token.colon-token.semicolon-token.comma-token.[-token.]-token.(-token.)-token.{-token.}-token.comment-token".split("."), vm = 16384;
function ym(e = null, t) {
	return e === null || e.length < t ? new Uint32Array(Math.max(t + 1024, vm)) : e;
}
// ../../node_modules/css-tree/lib/tokenizer/OffsetToLocation.js
var bm = 10, xm = 12, Sm = 13;
function Cm(e) {
	let t = e.source, n = t.length, r = t.length > 0 ? nm(t.charCodeAt(0)) : 0, i = ym(e.lines, n), a = ym(e.columns, n), o = e.startLine, s = e.startColumn;
	for (let e = r; e < n; e++) {
		let r = t.charCodeAt(e);
		i[e] = o, a[e] = s++, (r === bm || r === Sm || r === xm) && (r === Sm && e + 1 < n && t.charCodeAt(e + 1) === bm && (e++, i[e] = o, a[e] = s), o++, s = 1);
	}
	i[n] = o, a[n] = s, e.lines = i, e.columns = a, e.computed = !0;
}
var wm = class {
	constructor(e, t, n, r) {
		this.setSource(e, t, n, r), this.lines = null, this.columns = null;
	}
	setSource(e = "", t = 0, n = 1, r = 1) {
		this.source = e, this.startOffset = t, this.startLine = n, this.startColumn = r, this.computed = !1;
	}
	getLocation(e, t) {
		return this.computed || Cm(this), {
			source: t,
			offset: this.startOffset + e,
			line: this.lines[e],
			column: this.columns[e]
		};
	}
	getLocationRange(e, t, n) {
		return this.computed || Cm(this), {
			source: n,
			start: {
				offset: this.startOffset + e,
				line: this.lines[e],
				column: this.columns[e]
			},
			end: {
				offset: this.startOffset + t,
				line: this.lines[t],
				column: this.columns[t]
			}
		};
	}
}, Tm = 16777215, Em = 24, Dm = 1, Om = 2, km = /* @__PURE__ */ new Uint8Array(32);
km[2] = 22, km[21] = 22, km[19] = 20, km[23] = 24;
var Am = /* @__PURE__ */ new Uint8Array(32);
Am[2] = Dm, Am[21] = Dm, Am[19] = Dm, Am[23] = Dm, Am[22] = Om, Am[20] = Om, Am[24] = Om;
function jm(e, t, n) {
	return e < t ? t : e > n ? n : e;
}
var Mm = class {
	constructor(e, t) {
		this.setSource(e, t);
	}
	reset() {
		this.eof = !1, this.tokenIndex = -1, this.tokenType = 0, this.tokenStart = this.firstCharOffset, this.tokenEnd = this.firstCharOffset;
	}
	setSource(e = "", t = () => {}) {
		e = String(e || "");
		let n = e.length, r = ym(this.offsetAndType, e.length + 1), i = ym(this.balance, e.length + 1), a = 0, o = -1, s = 0, c = e.length;
		this.offsetAndType = null, this.balance = null, i.fill(0), t(e, (e, t, n) => {
			let l = a++;
			if (r[l] = e << Em | n, o === -1 && (o = t), i[l] = c, e === s) {
				let e = i[c];
				i[c] = l, c = e, s = km[r[e] >> Em];
			} else this.isBlockOpenerTokenType(e) && (c = l, s = km[e]);
		}), r[a] = 0 << Em | n, i[a] = a;
		for (let e = 0; e < a; e++) {
			let t = i[e];
			if (t <= e) {
				let n = i[t];
				n !== e && (i[e] = n);
			} else t > a && (i[e] = a);
		}
		this.source = e, this.firstCharOffset = o === -1 ? 0 : o, this.tokenCount = a, this.offsetAndType = r, this.balance = i, this.reset(), this.next();
	}
	lookupType(e) {
		return e += this.tokenIndex, e < this.tokenCount ? this.offsetAndType[e] >> Em : 0;
	}
	lookupTypeNonSC(e) {
		for (let t = this.tokenIndex; t < this.tokenCount; t++) {
			let n = this.offsetAndType[t] >> Em;
			if (n !== 13 && n !== 25 && e-- === 0) return n;
		}
		return 0;
	}
	lookupOffset(e) {
		return e += this.tokenIndex, e < this.tokenCount ? this.offsetAndType[e - 1] & Tm : this.source.length;
	}
	lookupOffsetNonSC(e) {
		for (let t = this.tokenIndex; t < this.tokenCount; t++) {
			let n = this.offsetAndType[t] >> Em;
			if (n !== 13 && n !== 25 && e-- === 0) return t - this.tokenIndex;
		}
		return 0;
	}
	lookupValue(e, t) {
		return e += this.tokenIndex, e < this.tokenCount && cm(this.source, this.offsetAndType[e - 1] & Tm, this.offsetAndType[e] & Tm, t);
	}
	getTokenStart(e) {
		return e === this.tokenIndex ? this.tokenStart : e > 0 ? e < this.tokenCount ? this.offsetAndType[e - 1] & Tm : this.offsetAndType[this.tokenCount] & Tm : this.firstCharOffset;
	}
	getTokenEnd(e) {
		return e === this.tokenIndex ? this.tokenEnd : this.offsetAndType[jm(e, 0, this.tokenCount)] & Tm;
	}
	getTokenType(e) {
		return e === this.tokenIndex ? this.tokenType : this.offsetAndType[jm(e, 0, this.tokenCount)] >> Em;
	}
	substrToCursor(e) {
		return this.source.substring(e, this.tokenStart);
	}
	isBlockOpenerTokenType(e) {
		return Am[e] === Dm;
	}
	isBlockCloserTokenType(e) {
		return Am[e] === Om;
	}
	getBlockTokenPairIndex(e) {
		let t = this.getTokenType(e);
		if (Am[t] === 1) {
			let n = this.balance[e], r = this.getTokenType(n);
			return km[t] === r ? n : -1;
		}
		if (Am[t] === 2) {
			let n = this.balance[e];
			return km[this.getTokenType(n)] === t ? n : -1;
		}
		return -1;
	}
	isBalanceEdge(e) {
		return this.balance[this.tokenIndex] < e;
	}
	isDelim(e, t) {
		return t ? this.lookupType(t) === 9 && this.source.charCodeAt(this.lookupOffset(t)) === e : this.tokenType === 9 && this.source.charCodeAt(this.tokenStart) === e;
	}
	skip(e) {
		let t = this.tokenIndex + e;
		t < this.tokenCount ? (this.tokenIndex = t, this.tokenStart = this.offsetAndType[t - 1] & Tm, t = this.offsetAndType[t], this.tokenType = t >> Em, this.tokenEnd = t & Tm) : (this.tokenIndex = this.tokenCount, this.next());
	}
	next() {
		let e = this.tokenIndex + 1;
		e < this.tokenCount ? (this.tokenIndex = e, this.tokenStart = this.tokenEnd, e = this.offsetAndType[e], this.tokenType = e >> Em, this.tokenEnd = e & Tm) : (this.eof = !0, this.tokenIndex = this.tokenCount, this.tokenType = 0, this.tokenStart = this.tokenEnd = this.source.length);
	}
	skipSC() {
		for (; this.tokenType === 13 || this.tokenType === 25;) this.next();
	}
	skipUntilBalanced(e, t) {
		let n = e, r = 0, i = 0;
		loop: for (; n < this.tokenCount; n++) {
			if (r = this.balance[n], r < e) break loop;
			switch (i = n > 0 ? this.offsetAndType[n - 1] & Tm : this.firstCharOffset, t(this.source.charCodeAt(i))) {
				case 1: break loop;
				case 2:
					n++;
					break loop;
				default: this.isBlockOpenerTokenType(this.offsetAndType[n] >> Em) && (n = r);
			}
		}
		this.skip(n - this.tokenIndex);
	}
	forEachToken(e) {
		for (let t = 0, n = this.firstCharOffset; t < this.tokenCount; t++) {
			let r = n, i = this.offsetAndType[t], a = i & Tm, o = i >> Em;
			n = a, e(o, r, a, t);
		}
	}
	dump() {
		let e = Array(this.tokenCount);
		return this.forEachToken((t, n, r, i) => {
			e[i] = {
				idx: i,
				type: _m[t],
				chunk: this.source.substring(n, r),
				balance: this.balance[i]
			};
		}), e;
	}
};
// ../../node_modules/css-tree/lib/tokenizer/index.js
function Nm(e, t) {
	function n(t) {
		return t < s ? e.charCodeAt(t) : 0;
	}
	function r() {
		l = mm(e, l), em(n(l), n(l + 1), n(l + 2)) ? (u = 12, l = pm(e, l)) : n(l) === 37 ? (u = 11, l++) : u = 10;
	}
	function i() {
		let t = l;
		if (l = pm(e, l), cm(e, t, l, "url") && n(l) === 40) {
			if (l = um(e, l + 1), n(l) === 34 || n(l) === 39) {
				u = 2, l = t + 4;
				return;
			}
			o();
		} else n(l) === 40 ? (u = 2, l++) : u = 1;
	}
	function a(t) {
		for (t ||= n(l++), u = 5; l < e.length; l++) {
			let r = e.charCodeAt(l);
			switch (im(r)) {
				case t:
					l++;
					return;
				case 130:
					if (Zp(r)) {
						l += om(e, l, r), u = 6;
						return;
					}
					break;
				case 92:
					if (l === e.length - 1) break;
					let i = n(l + 1);
					Zp(i) ? l += om(e, l + 1, i) : $p(r, i) && (l = fm(e, l) - 1);
			}
		}
	}
	function o() {
		for (u = 7, l = um(e, l); l < e.length; l++) {
			let t = e.charCodeAt(l);
			switch (im(t)) {
				case 41:
					l++;
					return;
				case 130:
					if (l = um(e, l), n(l) === 41 || l >= e.length) {
						l < e.length && l++;
						return;
					}
					l = hm(e, l), u = 8;
					return;
				case 34:
				case 39:
				case 40:
				case 133:
					l = hm(e, l), u = 8;
					return;
				case 92:
					if ($p(t, n(l + 1))) {
						l = fm(e, l) - 1;
						break;
					}
					l = hm(e, l), u = 8;
					return;
			}
		}
	}
	e = String(e || "");
	let s = e.length, c = nm(n(0)), l = c, u;
	for (; l < s;) {
		let o = e.charCodeAt(l);
		switch (im(o)) {
			case 130:
				u = 13, l = um(e, l + 1);
				break;
			case 34:
				a();
				break;
			case 35:
				Yp(n(l + 1)) || $p(n(l + 1), n(l + 2)) ? (u = 4, l = pm(e, l + 1)) : (u = 9, l++);
				break;
			case 39:
				a();
				break;
			case 40:
				u = 21, l++;
				break;
			case 41:
				u = 22, l++;
				break;
			case 43:
				tm(o, n(l + 1), n(l + 2)) ? r() : (u = 9, l++);
				break;
			case 44:
				u = 18, l++;
				break;
			case 45:
				tm(o, n(l + 1), n(l + 2)) ? r() : n(l + 1) === 45 && n(l + 2) === 62 ? (u = 15, l += 3) : em(o, n(l + 1), n(l + 2)) ? i() : (u = 9, l++);
				break;
			case 46:
				tm(o, n(l + 1), n(l + 2)) ? r() : (u = 9, l++);
				break;
			case 47:
				n(l + 1) === 42 ? (u = 25, l = e.indexOf("*/", l + 2), l = l === -1 ? e.length : l + 2) : (u = 9, l++);
				break;
			case 58:
				u = 16, l++;
				break;
			case 59:
				u = 17, l++;
				break;
			case 60:
				n(l + 1) === 33 && n(l + 2) === 45 && n(l + 3) === 45 ? (u = 14, l += 4) : (u = 9, l++);
				break;
			case 64:
				em(n(l + 1), n(l + 2), n(l + 3)) ? (u = 3, l = pm(e, l + 1)) : (u = 9, l++);
				break;
			case 91:
				u = 19, l++;
				break;
			case 92:
				$p(o, n(l + 1)) ? i() : (u = 9, l++);
				break;
			case 93:
				u = 20, l++;
				break;
			case 123:
				u = 23, l++;
				break;
			case 125:
				u = 24, l++;
				break;
			case 131:
				r();
				break;
			case 132:
				i();
				break;
			default: u = 9, l++;
		}
		t(u, c, c = l);
	}
}
// ../../node_modules/css-tree/lib/parser/sequence.js
function Pm(e) {
	let t = this.createList(), n = !1, r = { recognizer: e };
	for (; !this.eof;) {
		switch (this.tokenType) {
			case 25:
				this.next();
				continue;
			case 13:
				n = !0, this.next();
				continue;
		}
		let i = e.getNode.call(this, r);
		if (i === void 0) break;
		n &&= (e.onWhiteSpace && e.onWhiteSpace.call(this, i, t, r), !1), t.push(i);
	}
	return n && e.onWhiteSpace && e.onWhiteSpace.call(this, null, t, r), t;
}
// ../../node_modules/css-tree/lib/parser/create.js
var Fm = () => {}, Im = 33, Lm = 35, Rm = 59, zm = 123, Bm = 0, Vm = {
	createList() {
		return [];
	},
	createSingleNodeList(e) {
		return [e];
	},
	getFirstListNode(e) {
		return e && e[0] || null;
	},
	getLastListNode(e) {
		return e && e.length > 0 ? e[e.length - 1] : null;
	}
}, Hm = {
	createList() {
		return new Pp();
	},
	createSingleNodeList(e) {
		return new Pp().appendData(e);
	},
	getFirstListNode(e) {
		return e && e.first;
	},
	getLastListNode(e) {
		return e && e.last;
	}
};
function Um(e) {
	return function() {
		return this[e]();
	};
}
function Wm(e) {
	let t = Object.create(null);
	for (let n of Object.keys(e)) {
		let r = e[n], i = r.parse || r;
		i && (t[n] = i);
	}
	return t;
}
function Gm(e) {
	let t = {
		context: Object.create(null),
		features: Object.assign(Object.create(null), e.features),
		scope: Object.assign(Object.create(null), e.scope),
		atrule: Wm(e.atrule),
		pseudo: Wm(e.pseudo),
		node: Wm(e.node)
	};
	for (let [n, r] of Object.entries(e.parseContext)) switch (typeof r) {
		case "function":
			t.context[n] = r;
			break;
		case "string": t.context[n] = Um(r);
	}
	return {
		config: t,
		...t,
		...t.node
	};
}
function Km(e) {
	let t = "", n = "<unknown>", r = !1, i = Fm, a = !1, o = new wm(), s = Object.assign(new Mm(), Gm(e || {}), {
		parseAtrulePrelude: !0,
		parseRulePrelude: !0,
		parseValue: !0,
		parseCustomProperty: !1,
		readSequence: Pm,
		consumeUntilBalanceEnd: () => 0,
		consumeUntilLeftCurlyBracket(e) {
			return +(e === zm);
		},
		consumeUntilLeftCurlyBracketOrSemicolon(e) {
			return +(e === zm || e === Rm);
		},
		consumeUntilExclamationMarkOrSemicolon(e) {
			return +(e === Im || e === Rm);
		},
		consumeUntilSemicolonIncluded(e) {
			return e === Rm ? 2 : 0;
		},
		createList: Fm,
		createSingleNodeList: Fm,
		getFirstListNode: Fm,
		getLastListNode: Fm,
		parseWithFallback(e, t) {
			let n = this.tokenIndex;
			try {
				return e.call(this);
			} catch (e) {
				if (a) throw e;
				this.skip(n - this.tokenIndex);
				let r = t.call(this);
				return a = !0, i(e, r), a = !1, r;
			}
		},
		lookupNonWSType(e) {
			let t;
			do
				if (t = this.lookupType(e++), t !== 13 && t !== 25) return t;
			while (t !== Bm);
			return Bm;
		},
		charCodeAt(e) {
			return e >= 0 && e < t.length ? t.charCodeAt(e) : 0;
		},
		substring(e, n) {
			return t.substring(e, n);
		},
		substrToCursor(e) {
			return this.source.substring(e, this.tokenStart);
		},
		cmpChar(e, n) {
			return sm(t, e, n);
		},
		cmpStr(e, n, r) {
			return cm(t, e, n, r);
		},
		consume(e) {
			let t = this.tokenStart;
			return this.eat(e), this.substrToCursor(t);
		},
		consumeFunctionName() {
			let e = t.substring(this.tokenStart, this.tokenEnd - 1);
			return this.eat(2), e;
		},
		consumeNumber(e) {
			let n = t.substring(this.tokenStart, mm(t, this.tokenStart));
			return this.eat(e), n;
		},
		eat(e) {
			if (this.tokenType !== e) {
				let t = _m[e].slice(0, -6).replace(/-/g, " ").replace(/^./, (e) => e.toUpperCase()), n = `${/[[\](){}]/.test(t) ? `"${t}"` : t} is expected`, r = this.tokenStart;
				switch (e) {
					case 1:
						this.tokenType === 2 || this.tokenType === 7 ? (r = this.tokenEnd - 1, n = "Identifier is expected but function found") : n = "Identifier is expected";
						break;
					case 4:
						this.isDelim(Lm) && (this.next(), r++, n = "Name is expected");
						break;
					case 11: this.tokenType === 10 && (r = this.tokenEnd, n = "Percent sign is expected");
				}
				this.error(n, r);
			}
			this.next();
		},
		eatIdent(e) {
			(this.tokenType !== 1 || this.lookupValue(0, e) === !1) && this.error(`Identifier "${e}" is expected`), this.next();
		},
		eatDelim(e) {
			this.isDelim(e) || this.error(`Delim "${String.fromCharCode(e)}" is expected`), this.next();
		},
		getLocation(e, t) {
			return r ? o.getLocationRange(e, t, n) : null;
		},
		getLocationFromList(e) {
			if (r) {
				let t = this.getFirstListNode(e), r = this.getLastListNode(e);
				return o.getLocationRange(t === null ? this.tokenStart : t.loc.start.offset - o.startOffset, r === null ? this.tokenStart : r.loc.end.offset - o.startOffset, n);
			}
			return null;
		},
		error(e, n) {
			let r = n !== void 0 && n < t.length ? o.getLocation(n) : this.eof ? o.getLocation(lm(t, t.length - 1)) : o.getLocation(this.tokenStart);
			throw new Bp(e || "Unexpected input", t, r.offset, r.line, r.column, o.startLine, o.startColumn);
		}
	}), c = () => ({
		filename: n,
		source: t,
		tokenCount: s.tokenCount,
		getTokenType: (e) => s.getTokenType(e),
		getTokenTypeName: (e) => _m[s.getTokenType(e)],
		getTokenStart: (e) => s.getTokenStart(e),
		getTokenEnd: (e) => s.getTokenEnd(e),
		getTokenValue: (e) => s.source.substring(s.getTokenStart(e), s.getTokenEnd(e)),
		substring: (e, t) => s.source.substring(e, t),
		balance: s.balance.subarray(0, s.tokenCount + 1),
		isBlockOpenerTokenType: s.isBlockOpenerTokenType,
		isBlockCloserTokenType: s.isBlockCloserTokenType,
		getBlockTokenPairIndex: (e) => s.getBlockTokenPairIndex(e),
		getLocation: (e) => o.getLocation(e, n),
		getRangeLocation: (e, t) => o.getLocationRange(e, t, n)
	});
	return Object.assign(function(e, l) {
		t = e, l ||= {}, s.setSource(t, Nm), o.setSource(t, l.offset, l.line, l.column), n = l.filename || "<unknown>", r = !!l.positions, i = typeof l.onParseError == "function" ? l.onParseError : Fm, a = !1, s.parseAtrulePrelude = "parseAtrulePrelude" in l ? !!l.parseAtrulePrelude : !0, s.parseRulePrelude = "parseRulePrelude" in l ? !!l.parseRulePrelude : !0, s.parseValue = "parseValue" in l ? !!l.parseValue : !0, s.parseCustomProperty = "parseCustomProperty" in l && !!l.parseCustomProperty;
		let { context: u = "default", list: d = !0, onComment: f, onToken: p } = l;
		if (!(u in s.context)) throw Error("Unknown context `" + u + "`");
		Object.assign(s, d ? Hm : Vm), Array.isArray(p) ? s.forEachToken((e, t, n) => {
			p.push({
				type: e,
				start: t,
				end: n
			});
		}) : typeof p == "function" && s.forEachToken(p.bind(c())), typeof f == "function" && s.forEachToken((e, n, r) => {
			if (e === 25) {
				let e = s.getLocation(n, r), i = cm(t, r - 2, r, "*/") ? t.slice(n + 2, r - 2) : t.slice(n + 2, r);
				f(i, e);
			}
		});
		let m = s.context[u].call(s, l);
		return s.eof || s.error(), m;
	}, {
		SyntaxError: Bp,
		config: s.config
	});
}
// ../../node_modules/css-tree/lib/syntax/scope/default.js
var qm = 35, Jm = 42, Ym = 43, Xm = 45, Zm = 47, Qm = 117;
function $m(e) {
	switch (this.tokenType) {
		case 4: return this.Hash();
		case 18: return this.Operator();
		case 21: return this.Parentheses(this.readSequence, e.recognizer);
		case 19: return this.Brackets(this.readSequence, e.recognizer);
		case 5: return this.String();
		case 12: return this.Dimension();
		case 11: return this.Percentage();
		case 10: return this.Number();
		case 2: return this.cmpStr(this.tokenStart, this.tokenEnd, "url(") ? this.Url() : this.Function(this.readSequence, e.recognizer);
		case 7: return this.Url();
		case 1: return this.cmpChar(this.tokenStart, Qm) && this.cmpChar(this.tokenStart + 1, Ym) ? this.UnicodeRange() : this.Identifier();
		case 9: {
			let e = this.charCodeAt(this.tokenStart);
			if (e === Zm || e === Jm || e === Ym || e === Xm) return this.Operator();
			e === qm && this.error("Hex or identifier is expected", this.tokenStart + 1);
			break;
		}
	}
}
// ../../node_modules/css-tree/lib/syntax/scope/atrulePrelude.js
var eh = { getNode: $m }, th = 35, nh = 38, rh = 42, ih = 43, ah = 47, oh = 46, sh = 62, ch = 124, lh = 126;
function uh(e, t) {
	t.last !== null && t.last.type !== "Combinator" && e !== null && e.type !== "Combinator" && t.push({
		type: "Combinator",
		loc: null,
		name: " "
	});
}
function dh() {
	switch (this.tokenType) {
		case 19: return this.AttributeSelector();
		case 4: return this.IdSelector();
		case 16: return this.lookupType(1) === 16 ? this.PseudoElementSelector() : this.PseudoClassSelector();
		case 1: return this.TypeSelector();
		case 10:
		case 11: return this.Percentage();
		case 12:
			this.charCodeAt(this.tokenStart) === oh && this.error("Identifier is expected", this.tokenStart + 1);
			break;
		case 9: switch (this.charCodeAt(this.tokenStart)) {
			case ih:
			case sh:
			case lh:
			case ah: return this.Combinator();
			case oh: return this.ClassSelector();
			case rh:
			case ch: return this.TypeSelector();
			case th: return this.IdSelector();
			case nh: return this.NestingSelector();
		}
	}
}
var fh = {
	onWhiteSpace: uh,
	getNode: dh
};
// ../../node_modules/css-tree/lib/syntax/function/expression.js
function ph() {
	return this.createSingleNodeList(this.Raw(null, !1));
}
// ../../node_modules/css-tree/lib/syntax/function/var.js
function mh() {
	let e = this.createList();
	if (this.skipSC(), e.push(this.Identifier()), this.skipSC(), this.tokenType === 18) {
		e.push(this.Operator());
		let t = this.tokenIndex, n = this.parseCustomProperty ? this.Value(null) : this.Raw(this.consumeUntilExclamationMarkOrSemicolon, !1);
		if (n.type === "Value" && n.children.isEmpty) {
			for (let e = t - this.tokenIndex; e <= 0; e++) if (this.lookupType(e) === 13) {
				n.children.appendData({
					type: "WhiteSpace",
					loc: null,
					value: " "
				});
				break;
			}
		}
		e.push(n);
	}
	return e;
}
// ../../node_modules/css-tree/lib/syntax/scope/value.js
function hh(e) {
	return e !== null && e.type === "Operator" && (e.value[e.value.length - 1] === "-" || e.value[e.value.length - 1] === "+");
}
var gh = {
	getNode: $m,
	onWhiteSpace(e, t) {
		hh(e) && (e.value = " " + e.value), hh(t.last) && (t.last.value += " ");
	},
	expression: ph,
	var: mh
}, _h = /* @__PURE__ */ e({
	AtrulePrelude: () => eh,
	Selector: () => fh,
	Value: () => gh
}), vh = /* @__PURE__ */ new Set([
	"none",
	"and",
	"not",
	"or"
]), yh = { parse: {
	prelude() {
		let e = this.createList();
		if (this.tokenType === 1) {
			let t = this.substring(this.tokenStart, this.tokenEnd);
			vh.has(t.toLowerCase()) || e.push(this.Identifier());
		}
		return e.push(this.Condition("container")), e;
	},
	block(e = !1) {
		return this.Block(e);
	}
} }, bh = { parse: {
	prelude: null,
	block() {
		return this.Block(!0);
	}
} };
// ../../node_modules/css-tree/lib/syntax/atrule/import.js
function xh(e, t) {
	return this.parseWithFallback(() => {
		try {
			return e.call(this);
		} finally {
			this.skipSC(), this.lookupNonWSType(0) !== 22 && this.error();
		}
	}, t || (() => this.Raw(null, !0)));
}
var Sh = {
	layer() {
		this.skipSC();
		let e = this.createList(), t = xh.call(this, this.Layer);
		return (t.type !== "Raw" || t.value !== "") && e.push(t), e;
	},
	supports() {
		this.skipSC();
		let e = this.createList(), t = xh.call(this, this.Declaration, () => xh.call(this, () => this.Condition("supports")));
		return (t.type !== "Raw" || t.value !== "") && e.push(t), e;
	}
}, Ch = {
	container: yh,
	"font-face": bh,
	import: { parse: {
		prelude() {
			let e = this.createList();
			switch (this.tokenType) {
				case 5:
					e.push(this.String());
					break;
				case 7:
				case 2:
					e.push(this.Url());
					break;
				default: this.error("String or url() is expected");
			}
			return this.skipSC(), this.tokenType === 1 && this.cmpStr(this.tokenStart, this.tokenEnd, "layer") ? e.push(this.Identifier()) : this.tokenType === 2 && this.cmpStr(this.tokenStart, this.tokenEnd, "layer(") && e.push(this.Function(null, Sh)), this.skipSC(), this.tokenType === 2 && this.cmpStr(this.tokenStart, this.tokenEnd, "supports(") && e.push(this.Function(null, Sh)), (this.lookupNonWSType(0) === 1 || this.lookupNonWSType(0) === 21) && e.push(this.MediaQueryList()), e;
		},
		block: null
	} },
	layer: { parse: {
		prelude() {
			return this.createSingleNodeList(this.LayerList());
		},
		block() {
			return this.Block(!1);
		}
	} },
	media: { parse: {
		prelude() {
			return this.createSingleNodeList(this.MediaQueryList());
		},
		block(e = !1) {
			return this.Block(e);
		}
	} },
	nest: { parse: {
		prelude() {
			return this.createSingleNodeList(this.SelectorList());
		},
		block() {
			return this.Block(!0);
		}
	} },
	page: { parse: {
		prelude() {
			return this.createSingleNodeList(this.SelectorList());
		},
		block() {
			return this.Block(!0);
		}
	} },
	scope: { parse: {
		prelude() {
			return this.createSingleNodeList(this.Scope());
		},
		block(e = !1) {
			return this.Block(e);
		}
	} },
	"starting-style": { parse: {
		prelude: null,
		block(e = !1) {
			return this.Block(e);
		}
	} },
	supports: { parse: {
		prelude() {
			return this.createSingleNodeList(this.Condition("supports"));
		},
		block(e = !1) {
			return this.Block(e);
		}
	} }
};
// ../../node_modules/css-tree/lib/syntax/pseudo/lang.js
function wh() {
	let e = this.createList();
	this.skipSC();
	loop: for (; !this.eof;) {
		switch (this.tokenType) {
			case 1:
				e.push(this.Identifier());
				break;
			case 5:
				e.push(this.String());
				break;
			case 18:
				e.push(this.Operator());
				break;
			case 22: break loop;
			default: this.error("Identifier, string or comma is expected");
		}
		this.skipSC();
	}
	return e;
}
// ../../node_modules/css-tree/lib/syntax/pseudo/index.js
var Th = { parse() {
	return this.createSingleNodeList(this.SelectorList());
} }, Eh = { parse() {
	return this.createSingleNodeList(this.Selector());
} }, Dh = { parse() {
	return this.createSingleNodeList(this.Identifier());
} }, Oh = { parse: wh }, kh = { parse() {
	return this.createSingleNodeList(this.Nth());
} }, Ah = {
	dir: Dh,
	has: Th,
	lang: Oh,
	matches: Th,
	is: Th,
	"-moz-any": Th,
	"-webkit-any": Th,
	where: Th,
	not: Th,
	"nth-child": kh,
	"nth-last-child": kh,
	"nth-last-of-type": kh,
	"nth-of-type": kh,
	slotted: Eh,
	host: Eh,
	"host-context": Eh
}, jh = /* @__PURE__ */ e({
	generate: () => Wh,
	name: () => Vh,
	parse: () => Uh,
	structure: () => Hh
}), Mh = 43, Nh = 45, Ph = 110, Fh = !0, Ih = !1;
function Lh(e, t) {
	let n = this.tokenStart + e, r = this.charCodeAt(n);
	for ((r === Mh || r === Nh) && (t && this.error("Number sign is not allowed"), n++); n < this.tokenEnd; n++) Hp(this.charCodeAt(n)) || this.error("Integer is expected", n);
}
function Rh(e) {
	return Lh.call(this, 0, e);
}
function zh(e, t) {
	if (!this.cmpChar(this.tokenStart + e, t)) {
		let n = "";
		switch (t) {
			case Ph:
				n = "N is expected";
				break;
			case Nh: n = "HyphenMinus is expected";
		}
		this.error(n, this.tokenStart + e);
	}
}
function Bh() {
	let e = 0, t = 0, n = this.tokenType;
	for (; n === 13 || n === 25;) n = this.lookupType(++e);
	if (n !== 10) {
		if (this.isDelim(Mh, e) || this.isDelim(Nh, e)) {
			t = this.isDelim(Mh, e) ? Mh : Nh;
			do
				n = this.lookupType(++e);
			while (n === 13 || n === 25);
			n !== 10 && (this.skip(e), Rh.call(this, Fh));
		} else return null;
	}
	return e > 0 && this.skip(e), t === 0 && (n = this.charCodeAt(this.tokenStart), n !== Mh && n !== Nh && this.error("Number sign is expected")), Rh.call(this, t !== 0), t === Nh ? "-" + this.consume(10) : this.consume(10);
}
var Vh = "AnPlusB", Hh = {
	a: [String, null],
	b: [String, null]
};
function Uh() {
	let e = this.tokenStart, t = null, n = null;
	if (this.tokenType === 10) Rh.call(this, Ih), n = this.consume(10);
	else if (this.tokenType === 1 && this.cmpChar(this.tokenStart, Nh)) switch (t = "-1", zh.call(this, 1, Ph), this.tokenEnd - this.tokenStart) {
		case 2:
			this.next(), n = Bh.call(this);
			break;
		case 3:
			zh.call(this, 2, Nh), this.next(), this.skipSC(), Rh.call(this, Fh), n = "-" + this.consume(10);
			break;
		default: zh.call(this, 2, Nh), Lh.call(this, 3, Fh), this.next(), n = this.substrToCursor(e + 2);
	}
	else if (this.tokenType === 1 || this.isDelim(Mh) && this.lookupType(1) === 1) {
		let r = 0;
		switch (t = "1", this.isDelim(Mh) && (r = 1, this.next()), zh.call(this, 0, Ph), this.tokenEnd - this.tokenStart) {
			case 1:
				this.next(), n = Bh.call(this);
				break;
			case 2:
				zh.call(this, 1, Nh), this.next(), this.skipSC(), Rh.call(this, Fh), n = "-" + this.consume(10);
				break;
			default: zh.call(this, 1, Nh), Lh.call(this, 2, Fh), this.next(), n = this.substrToCursor(e + r + 1);
		}
	} else if (this.tokenType === 12) {
		let r = this.charCodeAt(this.tokenStart), i = r === Mh || r === Nh, a = this.tokenStart + i;
		for (; a < this.tokenEnd && Hp(this.charCodeAt(a)); a++);
		a === this.tokenStart + i && this.error("Integer is expected", this.tokenStart + i), zh.call(this, a - this.tokenStart, Ph), t = this.substring(e, a), a + 1 === this.tokenEnd ? (this.next(), n = Bh.call(this)) : (zh.call(this, a - this.tokenStart + 1, Nh), a + 2 === this.tokenEnd ? (this.next(), this.skipSC(), Rh.call(this, Fh), n = "-" + this.consume(10)) : (Lh.call(this, a - this.tokenStart + 2, Fh), this.next(), n = this.substrToCursor(a + 1)));
	} else this.error();
	return t !== null && t.charCodeAt(0) === Mh && (t = t.substr(1)), n !== null && n.charCodeAt(0) === Mh && (n = n.substr(1)), {
		type: "AnPlusB",
		loc: this.getLocation(e, this.tokenStart),
		a: t,
		b: n
	};
}
function Wh(e) {
	if (e.a) {
		let t = e.a === "+1" && "n" || e.a === "1" && "n" || e.a === "-1" && "-n" || e.a + "n";
		if (e.b) {
			let n = e.b[0] === "-" || e.b[0] === "+" ? e.b : "+" + e.b;
			this.tokenize(t + n);
		} else this.tokenize(t);
	} else this.tokenize(e.b);
}
// ../../node_modules/css-tree/lib/syntax/node/Atrule.js
var Gh = /* @__PURE__ */ e({
	generate: () => Qh,
	name: () => Jh,
	parse: () => Zh,
	structure: () => Xh,
	walkContext: () => Yh
});
function Kh() {
	return this.Raw(this.consumeUntilLeftCurlyBracketOrSemicolon, !0);
}
function qh() {
	for (let e = 1, t; t = this.lookupType(e); e++) {
		if (t === 24) return !0;
		if (t === 23 || t === 3) return !1;
	}
	return !1;
}
var Jh = "Atrule", Yh = "atrule", Xh = {
	name: String,
	prelude: [
		"AtrulePrelude",
		"Raw",
		null
	],
	block: ["Block", null]
};
function Zh(e = !1) {
	let t = this.tokenStart, n, r, i = null, a = null;
	switch (this.eat(3), n = this.substrToCursor(t + 1), r = n.toLowerCase(), this.skipSC(), this.eof === !1 && this.tokenType !== 23 && this.tokenType !== 17 && (i = this.parseAtrulePrelude ? this.parseWithFallback(this.AtrulePrelude.bind(this, n, e), Kh) : Kh.call(this, this.tokenIndex), this.skipSC()), this.tokenType) {
		case 17:
			this.next();
			break;
		case 23: a = hasOwnProperty.call(this.atrule, r) && typeof this.atrule[r].block == "function" ? this.atrule[r].block.call(this, e) : this.Block(qh.call(this));
	}
	return {
		type: "Atrule",
		loc: this.getLocation(t, this.tokenStart),
		name: n,
		prelude: i,
		block: a
	};
}
function Qh(e) {
	this.token(3, "@" + e.name), e.prelude !== null && this.node(e.prelude), e.block ? this.node(e.block) : this.token(17, ";");
}
// ../../node_modules/css-tree/lib/syntax/node/AtrulePrelude.js
var $h = /* @__PURE__ */ e({
	generate: () => ig,
	name: () => eg,
	parse: () => rg,
	structure: () => ng,
	walkContext: () => tg
}), eg = "AtrulePrelude", tg = "atrulePrelude", ng = { children: [[]] };
function rg(e) {
	let t = null;
	return e !== null && (e = e.toLowerCase()), this.skipSC(), t = hasOwnProperty.call(this.atrule, e) && typeof this.atrule[e].prelude == "function" ? this.atrule[e].prelude.call(this) : this.readSequence(this.scope.AtrulePrelude), this.skipSC(), this.eof !== !0 && this.tokenType !== 23 && this.tokenType !== 17 && this.error("Semicolon or block is expected"), {
		type: "AtrulePrelude",
		loc: this.getLocationFromList(t),
		children: t
	};
}
function ig(e) {
	this.children(e);
}
// ../../node_modules/css-tree/lib/syntax/node/AttributeSelector.js
var ag = /* @__PURE__ */ e({
	generate: () => _g,
	name: () => mg,
	parse: () => gg,
	structure: () => hg
}), og = 36, sg = 42, cg = 61, lg = 94, ug = 124, dg = 126;
function fg() {
	this.eof && this.error("Unexpected end of input");
	let e = this.tokenStart, t = !1;
	return this.isDelim(sg) ? (t = !0, this.next()) : this.isDelim(ug) || this.eat(1), this.isDelim(ug) ? this.charCodeAt(this.tokenStart + 1) === cg ? t && this.error("Identifier is expected", this.tokenEnd) : (this.next(), this.eat(1)) : t && this.error("Vertical line is expected"), {
		type: "Identifier",
		loc: this.getLocation(e, this.tokenStart),
		name: this.substrToCursor(e)
	};
}
function pg() {
	let e = this.tokenStart, t = this.charCodeAt(e);
	return t !== cg && t !== dg && t !== lg && t !== og && t !== sg && t !== ug && this.error("Attribute selector (=, ~=, ^=, $=, *=, |=) is expected"), this.next(), t !== cg && (this.isDelim(cg) || this.error("Equal sign is expected"), this.next()), this.substrToCursor(e);
}
var mg = "AttributeSelector", hg = {
	name: "Identifier",
	matcher: [String, null],
	value: [
		"String",
		"Identifier",
		null
	],
	flags: [String, null]
};
function gg() {
	let e = this.tokenStart, t, n = null, r = null, i = null;
	return this.eat(19), this.skipSC(), t = fg.call(this), this.skipSC(), this.tokenType !== 20 && (this.tokenType !== 1 && (n = pg.call(this), this.skipSC(), r = this.tokenType === 5 ? this.String() : this.Identifier(), this.skipSC()), this.tokenType === 1 && (i = this.consume(1), this.skipSC())), this.eat(20), {
		type: "AttributeSelector",
		loc: this.getLocation(e, this.tokenStart),
		name: t,
		matcher: n,
		value: r,
		flags: i
	};
}
function _g(e) {
	this.token(9, "["), this.node(e.name), e.matcher !== null && (this.tokenize(e.matcher), this.node(e.value)), e.flags !== null && this.token(1, e.flags), this.token(9, "]");
}
// ../../node_modules/css-tree/lib/syntax/node/Block.js
var vg = /* @__PURE__ */ e({
	generate: () => Og,
	name: () => wg,
	parse: () => Dg,
	structure: () => Eg,
	walkContext: () => Tg
}), yg = 38;
function bg() {
	return this.Raw(null, !0);
}
function xg() {
	return this.parseWithFallback(this.Rule, bg);
}
function Sg() {
	return this.Raw(this.consumeUntilSemicolonIncluded, !0);
}
function Cg() {
	if (this.tokenType === 17) return Sg.call(this, this.tokenIndex);
	let e = this.parseWithFallback(this.Declaration, Sg);
	return this.tokenType === 17 && this.next(), e;
}
var wg = "Block", Tg = "block", Eg = { children: [[
	"Atrule",
	"Rule",
	"Declaration"
]] };
function Dg(e) {
	let t = e ? Cg : xg, n = this.tokenStart, r = this.createList();
	this.eat(23);
	scan: for (; !this.eof;) switch (this.tokenType) {
		case 24: break scan;
		case 13:
		case 25:
			this.next();
			break;
		case 3:
			r.push(this.parseWithFallback(this.Atrule.bind(this, e), bg));
			break;
		default: e && this.isDelim(yg) ? r.push(xg.call(this)) : r.push(t.call(this));
	}
	return this.eof || this.eat(24), {
		type: "Block",
		loc: this.getLocation(n, this.tokenStart),
		children: r
	};
}
function Og(e) {
	this.token(23, "{"), this.children(e, (e) => {
		e.type === "Declaration" && this.token(17, ";");
	}), this.token(24, "}");
}
// ../../node_modules/css-tree/lib/syntax/node/Brackets.js
var kg = /* @__PURE__ */ e({
	generate: () => Ng,
	name: () => Ag,
	parse: () => Mg,
	structure: () => jg
}), Ag = "Brackets", jg = { children: [[]] };
function Mg(e, t) {
	let n = this.tokenStart, r = null;
	return this.eat(19), r = e.call(this, t), this.eof || this.eat(20), {
		type: "Brackets",
		loc: this.getLocation(n, this.tokenStart),
		children: r
	};
}
function Ng(e) {
	this.token(9, "["), this.children(e), this.token(9, "]");
}
// ../../node_modules/css-tree/lib/syntax/node/CDC.js
var Pg = /* @__PURE__ */ e({
	generate: () => Lg,
	name: () => "CDC",
	parse: () => Ig,
	structure: () => Fg
}), Fg = [];
function Ig() {
	let e = this.tokenStart;
	return this.eat(15), {
		type: "CDC",
		loc: this.getLocation(e, this.tokenStart)
	};
}
function Lg() {
	this.token(15, "-->");
}
// ../../node_modules/css-tree/lib/syntax/node/CDO.js
var Rg = /* @__PURE__ */ e({
	generate: () => Vg,
	name: () => "CDO",
	parse: () => Bg,
	structure: () => zg
}), zg = [];
function Bg() {
	let e = this.tokenStart;
	return this.eat(14), {
		type: "CDO",
		loc: this.getLocation(e, this.tokenStart)
	};
}
function Vg() {
	this.token(14, "<!--");
}
// ../../node_modules/css-tree/lib/syntax/node/ClassSelector.js
var Hg = /* @__PURE__ */ e({
	generate: () => qg,
	name: () => Wg,
	parse: () => Kg,
	structure: () => Gg
}), Ug = 46, Wg = "ClassSelector", Gg = { name: String };
function Kg() {
	return this.eatDelim(Ug), {
		type: "ClassSelector",
		loc: this.getLocation(this.tokenStart - 1, this.tokenEnd),
		name: this.consume(1)
	};
}
function qg(e) {
	this.token(9, "."), this.token(1, e.name);
}
// ../../node_modules/css-tree/lib/syntax/node/Combinator.js
var Jg = /* @__PURE__ */ e({
	generate: () => n_,
	name: () => $g,
	parse: () => t_,
	structure: () => e_
}), Yg = 43, Xg = 47, Zg = 62, Qg = 126, $g = "Combinator", e_ = { name: String };
function t_() {
	let e = this.tokenStart, t;
	switch (this.tokenType) {
		case 13:
			t = " ";
			break;
		case 9:
			switch (this.charCodeAt(this.tokenStart)) {
				case Zg:
				case Yg:
				case Qg:
					this.next();
					break;
				case Xg:
					this.next(), this.eatIdent("deep"), this.eatDelim(Xg);
					break;
				default: this.error("Combinator is expected");
			}
			t = this.substrToCursor(e);
	}
	return {
		type: "Combinator",
		loc: this.getLocation(e, this.tokenStart),
		name: t
	};
}
function n_(e) {
	this.tokenize(e.name);
}
// ../../node_modules/css-tree/lib/syntax/node/Comment.js
var r_ = /* @__PURE__ */ e({
	generate: () => l_,
	name: () => o_,
	parse: () => c_,
	structure: () => s_
}), i_ = 42, a_ = 47, o_ = "Comment", s_ = { value: String };
function c_() {
	let e = this.tokenStart, t = this.tokenEnd;
	return this.eat(25), t - e + 2 >= 2 && this.charCodeAt(t - 2) === i_ && this.charCodeAt(t - 1) === a_ && (t -= 2), {
		type: "Comment",
		loc: this.getLocation(e, this.tokenStart),
		value: this.substring(e + 2, t)
	};
}
function l_(e) {
	this.token(25, "/*" + e.value + "*/");
}
// ../../node_modules/css-tree/lib/syntax/node/Condition.js
var u_ = /* @__PURE__ */ e({
	generate: () => __,
	name: () => f_,
	parse: () => g_,
	structure: () => p_
}), d_ = /* @__PURE__ */ new Set([
	16,
	22,
	0
]), f_ = "Condition", p_ = {
	kind: String,
	children: [[
		"Identifier",
		"Feature",
		"FeatureFunction",
		"FeatureRange",
		"SupportsDeclaration"
	]]
};
function m_(e) {
	return this.lookupTypeNonSC(1) === 1 && d_.has(this.lookupTypeNonSC(2)) ? this.Feature(e) : this.FeatureRange(e);
}
var h_ = {
	media: m_,
	container: m_,
	supports() {
		return this.SupportsDeclaration();
	}
};
function g_(e = "media") {
	let t = this.createList();
	scan: for (; !this.eof;) switch (this.tokenType) {
		case 25:
		case 13:
			this.next();
			continue;
		case 1:
			t.push(this.Identifier());
			break;
		case 21: {
			let n = this.parseWithFallback(() => h_[e].call(this, e), () => null);
			n ||= this.parseWithFallback(() => {
				this.eat(21);
				let t = this.Condition(e);
				return this.eat(22), t;
			}, () => this.GeneralEnclosed(e)), t.push(n);
			break;
		}
		case 2: {
			let n = this.parseWithFallback(() => this.FeatureFunction(e), () => null);
			n ||= this.GeneralEnclosed(e), t.push(n);
			break;
		}
		default: break scan;
	}
	return t.isEmpty && this.error("Condition is expected"), {
		type: "Condition",
		loc: this.getLocationFromList(t),
		kind: e,
		children: t
	};
}
function __(e) {
	e.children.forEach((e) => {
		e.type === "Condition" ? (this.token(21, "("), this.node(e), this.token(22, ")")) : this.node(e);
	});
}
// ../../node_modules/css-tree/lib/utils/names.js
var v_ = 45;
function y_(e, t) {
	return t ||= 0, e.length - t >= 2 && e.charCodeAt(t) === v_ && e.charCodeAt(t + 1) === v_;
}
// ../../node_modules/css-tree/lib/syntax/node/Declaration.js
var b_ = /* @__PURE__ */ e({
	generate: () => F_,
	name: () => j_,
	parse: () => P_,
	structure: () => N_,
	walkContext: () => M_
}), x_ = 33, S_ = 35, C_ = 36, w_ = 38, T_ = 42, E_ = 43, D_ = 47;
function O_() {
	return this.Raw(this.consumeUntilExclamationMarkOrSemicolon, !0);
}
function k_() {
	return this.Raw(this.consumeUntilExclamationMarkOrSemicolon, !1);
}
function A_() {
	let e = this.tokenIndex, t = this.Value();
	return t.type !== "Raw" && this.eof === !1 && this.tokenType !== 17 && this.isDelim(x_) === !1 && this.isBalanceEdge(e) === !1 && this.error(), t;
}
var j_ = "Declaration", M_ = "declaration", N_ = {
	important: [Boolean, String],
	property: String,
	value: ["Value", "Raw"]
};
function P_() {
	let e = this.tokenStart, t = this.tokenIndex, n = I_.call(this), r = y_(n), i = r ? this.parseCustomProperty : this.parseValue, a = r ? k_ : O_, o = !1, s;
	this.skipSC(), this.eat(16);
	let c = this.tokenIndex;
	if (r || this.skipSC(), s = i ? this.parseWithFallback(A_, a) : a.call(this, this.tokenIndex), r && s.type === "Value" && s.children.isEmpty) {
		for (let e = c - this.tokenIndex; e <= 0; e++) if (this.lookupType(e) === 13) {
			s.children.appendData({
				type: "WhiteSpace",
				loc: null,
				value: " "
			});
			break;
		}
	}
	return this.isDelim(x_) && (o = L_.call(this), this.skipSC()), this.eof === !1 && this.tokenType !== 17 && this.isBalanceEdge(t) === !1 && this.error(), {
		type: "Declaration",
		loc: this.getLocation(e, this.tokenStart),
		important: o,
		property: n,
		value: s
	};
}
function F_(e) {
	this.token(1, e.property), this.token(16, ":"), this.node(e.value), e.important && (this.token(9, "!"), this.token(1, e.important === !0 ? "important" : e.important));
}
function I_() {
	let e = this.tokenStart;
	if (this.tokenType === 9) switch (this.charCodeAt(this.tokenStart)) {
		case T_:
		case C_:
		case E_:
		case S_:
		case w_:
			this.next();
			break;
		case D_: this.next(), this.isDelim(D_) && this.next();
	}
	return this.tokenType === 4 ? this.eat(4) : this.eat(1), this.substrToCursor(e);
}
function L_() {
	this.eat(9), this.skipSC();
	let e = this.consume(1);
	return e === "important" || e;
}
// ../../node_modules/css-tree/lib/syntax/node/DeclarationList.js
var R_ = /* @__PURE__ */ e({
	generate: () => W_,
	name: () => V_,
	parse: () => U_,
	structure: () => H_
}), z_ = 38;
function B_() {
	return this.Raw(this.consumeUntilSemicolonIncluded, !0);
}
var V_ = "DeclarationList", H_ = { children: [[
	"Declaration",
	"Atrule",
	"Rule"
]] };
function U_() {
	let e = this.createList();
	scan: for (; !this.eof;) switch (this.tokenType) {
		case 13:
		case 25:
		case 17:
			this.next();
			break;
		case 3:
			e.push(this.parseWithFallback(this.Atrule.bind(this, !0), B_));
			break;
		default: this.isDelim(z_) ? e.push(this.parseWithFallback(this.Rule, B_)) : e.push(this.parseWithFallback(this.Declaration, B_));
	}
	return {
		type: "DeclarationList",
		loc: this.getLocationFromList(e),
		children: e
	};
}
function W_(e) {
	this.children(e, (e) => {
		e.type === "Declaration" && this.token(17, ";");
	});
}
// ../../node_modules/css-tree/lib/syntax/node/Dimension.js
var G_ = /* @__PURE__ */ e({
	generate: () => Y_,
	name: () => K_,
	parse: () => J_,
	structure: () => q_
}), K_ = "Dimension", q_ = {
	value: String,
	unit: String
};
function J_() {
	let e = this.tokenStart, t = this.consumeNumber(12);
	return {
		type: "Dimension",
		loc: this.getLocation(e, this.tokenStart),
		value: t,
		unit: this.substring(e + t.length, this.tokenStart)
	};
}
function Y_(e) {
	this.token(12, e.value + e.unit);
}
// ../../node_modules/css-tree/lib/syntax/node/Feature.js
var X_ = /* @__PURE__ */ e({
	generate: () => tv,
	name: () => Q_,
	parse: () => ev,
	structure: () => $_
}), Z_ = 47, Q_ = "Feature", $_ = {
	kind: String,
	name: String,
	value: [
		"Identifier",
		"Number",
		"Dimension",
		"Ratio",
		"Function",
		null
	]
};
function ev(e) {
	let t = this.tokenStart, n, r = null;
	if (this.eat(21), this.skipSC(), n = this.consume(1), this.skipSC(), this.tokenType !== 22) {
		switch (this.eat(16), this.skipSC(), this.tokenType) {
			case 10:
				r = this.lookupNonWSType(1) === 9 ? this.Ratio() : this.Number();
				break;
			case 12:
				r = this.Dimension();
				break;
			case 1:
				r = this.Identifier();
				break;
			case 2:
				r = this.parseWithFallback(() => {
					let e = this.Function(this.readSequence, this.scope.Value);
					return this.skipSC(), this.isDelim(Z_) && this.error(), e;
				}, () => this.Ratio());
				break;
			default: this.error("Number, dimension, ratio or identifier is expected");
		}
		this.skipSC();
	}
	return this.eof || this.eat(22), {
		type: "Feature",
		loc: this.getLocation(t, this.tokenStart),
		kind: e,
		name: n,
		value: r
	};
}
function tv(e) {
	this.token(21, "("), this.token(1, e.name), e.value !== null && (this.token(16, ":"), this.node(e.value)), this.token(22, ")");
}
// ../../node_modules/css-tree/lib/syntax/node/FeatureFunction.js
var nv = /* @__PURE__ */ e({
	generate: () => sv,
	name: () => rv,
	parse: () => ov,
	structure: () => iv
}), rv = "FeatureFunction", iv = {
	kind: String,
	feature: String,
	value: ["Declaration", "Selector"]
};
function av(e, t) {
	let n = (this.features[e] || {})[t];
	return typeof n != "function" && this.error(`Unknown feature ${t}()`), n;
}
function ov(e = "unknown") {
	let t = this.tokenStart, n = this.consumeFunctionName(), r = av.call(this, e, n.toLowerCase());
	this.skipSC();
	let i = this.parseWithFallback(() => {
		let e = this.tokenIndex, t = r.call(this);
		return this.eof === !1 && this.isBalanceEdge(e) === !1 && this.error(), t;
	}, () => this.Raw(null, !1));
	return this.eof || this.eat(22), {
		type: "FeatureFunction",
		loc: this.getLocation(t, this.tokenStart),
		kind: e,
		feature: n,
		value: i
	};
}
function sv(e) {
	this.token(2, e.feature + "("), this.node(e.value), this.token(22, ")");
}
// ../../node_modules/css-tree/lib/syntax/node/FeatureRange.js
var cv = /* @__PURE__ */ e({
	generate: () => vv,
	name: () => pv,
	parse: () => _v,
	structure: () => mv
}), lv = 47, uv = 60, dv = 61, fv = 62, pv = "FeatureRange", mv = {
	kind: String,
	left: [
		"Identifier",
		"Number",
		"Dimension",
		"Ratio",
		"Function"
	],
	leftComparison: String,
	middle: [
		"Identifier",
		"Number",
		"Dimension",
		"Ratio",
		"Function"
	],
	rightComparison: [String, null],
	right: [
		"Identifier",
		"Number",
		"Dimension",
		"Ratio",
		"Function",
		null
	]
};
function hv() {
	switch (this.skipSC(), this.tokenType) {
		case 10: return this.isDelim(lv, this.lookupOffsetNonSC(1)) ? this.Ratio() : this.Number();
		case 12: return this.Dimension();
		case 1: return this.Identifier();
		case 2: return this.parseWithFallback(() => {
			let e = this.Function(this.readSequence, this.scope.Value);
			return this.skipSC(), this.isDelim(lv) && this.error(), e;
		}, () => this.Ratio());
		default: this.error("Number, dimension, ratio or identifier is expected");
	}
}
function gv(e) {
	if (this.skipSC(), this.isDelim(uv) || this.isDelim(fv)) {
		let e = this.source[this.tokenStart];
		return this.next(), this.isDelim(dv) ? (this.next(), e + "=") : e;
	}
	if (this.isDelim(dv)) return "=";
	this.error(`Expected ${e ? "\":\", " : ""}"<", ">", "=" or ")"`);
}
function _v(e = "unknown") {
	let t = this.tokenStart;
	this.skipSC(), this.eat(21);
	let n = hv.call(this), r = gv.call(this, n.type === "Identifier"), i = hv.call(this), a = null, o = null;
	return this.lookupNonWSType(0) !== 22 && (a = gv.call(this), o = hv.call(this)), this.skipSC(), this.eat(22), {
		type: "FeatureRange",
		loc: this.getLocation(t, this.tokenStart),
		kind: e,
		left: n,
		leftComparison: r,
		middle: i,
		rightComparison: a,
		right: o
	};
}
function vv(e) {
	this.token(21, "("), this.node(e.left), this.tokenize(e.leftComparison), this.node(e.middle), e.right && (this.tokenize(e.rightComparison), this.node(e.right)), this.token(22, ")");
}
// ../../node_modules/css-tree/lib/syntax/node/Function.js
var yv = /* @__PURE__ */ e({
	generate: () => wv,
	name: () => bv,
	parse: () => Cv,
	structure: () => Sv,
	walkContext: () => xv
}), bv = "Function", xv = "function", Sv = {
	name: String,
	children: [[]]
};
function Cv(e, t) {
	let n = this.tokenStart, r = this.consumeFunctionName(), i = r.toLowerCase(), a;
	return a = t.hasOwnProperty(i) ? t[i].call(this, t) : e.call(this, t), this.eof || this.eat(22), {
		type: "Function",
		loc: this.getLocation(n, this.tokenStart),
		name: r,
		children: a
	};
}
function wv(e) {
	this.token(2, e.name + "("), this.children(e), this.token(22, ")");
}
// ../../node_modules/css-tree/lib/syntax/node/GeneralEnclosed.js
var Tv = /* @__PURE__ */ e({
	generate: () => kv,
	name: () => Ev,
	parse: () => Ov,
	structure: () => Dv
}), Ev = "GeneralEnclosed", Dv = {
	kind: String,
	function: [String, null],
	children: [[]]
};
function Ov(e) {
	let t = this.tokenStart, n = null;
	this.tokenType === 2 ? n = this.consumeFunctionName() : this.eat(21);
	let r = this.parseWithFallback(() => {
		let e = this.tokenIndex, t = this.readSequence(this.scope.Value);
		return this.eof === !1 && this.isBalanceEdge(e) === !1 && this.error(), t;
	}, () => this.createSingleNodeList(this.Raw(null, !1)));
	return this.eof || this.eat(22), {
		type: "GeneralEnclosed",
		loc: this.getLocation(t, this.tokenStart),
		kind: e,
		function: n,
		children: r
	};
}
function kv(e) {
	e.function ? this.token(2, e.function + "(") : this.token(21, "("), this.children(e), this.token(22, ")");
}
// ../../node_modules/css-tree/lib/syntax/node/Hash.js
var Av = /* @__PURE__ */ e({
	generate: () => Pv,
	name: () => jv,
	parse: () => Nv,
	structure: () => Mv,
	xxx: () => "XXX"
}), jv = "Hash", Mv = { value: String };
function Nv() {
	let e = this.tokenStart;
	return this.eat(4), {
		type: "Hash",
		loc: this.getLocation(e, this.tokenStart),
		value: this.substrToCursor(e + 1)
	};
}
function Pv(e) {
	this.token(4, "#" + e.value);
}
// ../../node_modules/css-tree/lib/syntax/node/Identifier.js
var Fv = /* @__PURE__ */ e({
	generate: () => zv,
	name: () => Iv,
	parse: () => Rv,
	structure: () => Lv
}), Iv = "Identifier", Lv = { name: String };
function Rv() {
	return {
		type: "Identifier",
		loc: this.getLocation(this.tokenStart, this.tokenEnd),
		name: this.consume(1)
	};
}
function zv(e) {
	this.token(1, e.name);
}
// ../../node_modules/css-tree/lib/syntax/node/IdSelector.js
var Bv = /* @__PURE__ */ e({
	generate: () => Wv,
	name: () => Vv,
	parse: () => Uv,
	structure: () => Hv
}), Vv = "IdSelector", Hv = { name: String };
function Uv() {
	let e = this.tokenStart;
	return this.eat(4), {
		type: "IdSelector",
		loc: this.getLocation(e, this.tokenStart),
		name: this.substrToCursor(e + 1)
	};
}
function Wv(e) {
	this.token(9, "#" + e.name);
}
// ../../node_modules/css-tree/lib/syntax/node/Layer.js
var Gv = /* @__PURE__ */ e({
	generate: () => Xv,
	name: () => qv,
	parse: () => Yv,
	structure: () => Jv
}), Kv = 46, qv = "Layer", Jv = { name: String };
function Yv() {
	let e = this.tokenStart, t = this.consume(1);
	for (; this.isDelim(Kv);) this.eat(9), t += "." + this.consume(1);
	return {
		type: "Layer",
		loc: this.getLocation(e, this.tokenStart),
		name: t
	};
}
function Xv(e) {
	this.tokenize(e.name);
}
// ../../node_modules/css-tree/lib/syntax/node/LayerList.js
var Zv = /* @__PURE__ */ e({
	generate: () => ty,
	name: () => Qv,
	parse: () => ey,
	structure: () => $v
}), Qv = "LayerList", $v = { children: [["Layer"]] };
function ey() {
	let e = this.createList();
	for (this.skipSC(); !this.eof && (e.push(this.Layer()), this.lookupTypeNonSC(0) === 18);) this.skipSC(), this.next(), this.skipSC();
	return {
		type: "LayerList",
		loc: this.getLocationFromList(e),
		children: e
	};
}
function ty(e) {
	this.children(e, () => this.token(18, ","));
}
// ../../node_modules/css-tree/lib/syntax/node/MediaQuery.js
var ny = /* @__PURE__ */ e({
	generate: () => oy,
	name: () => ry,
	parse: () => ay,
	structure: () => iy
}), ry = "MediaQuery", iy = {
	modifier: [String, null],
	mediaType: [String, null],
	condition: ["Condition", null]
};
function ay() {
	let e = this.tokenStart, t = null, n = null, r = null;
	if (this.skipSC(), this.tokenType === 1 && this.lookupTypeNonSC(1) !== 21) {
		let e = this.consume(1), i = e.toLowerCase();
		switch (i === "not" || i === "only" ? (this.skipSC(), t = i, n = this.consume(1)) : n = e, this.lookupTypeNonSC(0)) {
			case 1:
				this.skipSC(), this.eatIdent("and"), r = this.Condition("media");
				break;
			case 23:
			case 17:
			case 18:
			case 0: break;
			default: this.error("Identifier or parenthesis is expected");
		}
	} else switch (this.tokenType) {
		case 1:
		case 21:
		case 2:
			r = this.Condition("media");
			break;
		case 23:
		case 17:
		case 0: break;
		default: this.error("Identifier or parenthesis is expected");
	}
	return {
		type: "MediaQuery",
		loc: this.getLocation(e, this.tokenStart),
		modifier: t,
		mediaType: n,
		condition: r
	};
}
function oy(e) {
	e.mediaType ? (e.modifier && this.token(1, e.modifier), this.token(1, e.mediaType), e.condition && (this.token(1, "and"), this.node(e.condition))) : e.condition && this.node(e.condition);
}
// ../../node_modules/css-tree/lib/syntax/node/MediaQueryList.js
var sy = /* @__PURE__ */ e({
	generate: () => dy,
	name: () => cy,
	parse: () => uy,
	structure: () => ly
}), cy = "MediaQueryList", ly = { children: [["MediaQuery"]] };
function uy() {
	let e = this.createList();
	for (this.skipSC(); !this.eof && (e.push(this.MediaQuery()), this.tokenType === 18);) this.next();
	return {
		type: "MediaQueryList",
		loc: this.getLocationFromList(e),
		children: e
	};
}
function dy(e) {
	this.children(e, () => this.token(18, ","));
}
// ../../node_modules/css-tree/lib/syntax/node/NestingSelector.js
var fy = /* @__PURE__ */ e({
	generate: () => _y,
	name: () => my,
	parse: () => gy,
	structure: () => hy
}), py = 38, my = "NestingSelector", hy = {};
function gy() {
	let e = this.tokenStart;
	return this.eatDelim(py), {
		type: "NestingSelector",
		loc: this.getLocation(e, this.tokenStart)
	};
}
function _y() {
	this.token(9, "&");
}
// ../../node_modules/css-tree/lib/syntax/node/Nth.js
var vy = /* @__PURE__ */ e({
	generate: () => xy,
	name: () => "Nth",
	parse: () => by,
	structure: () => yy
}), yy = {
	nth: ["AnPlusB", "Identifier"],
	selector: ["SelectorList", null]
};
function by() {
	this.skipSC();
	let e = this.tokenStart, t = e, n = null, r;
	return r = this.lookupValue(0, "odd") || this.lookupValue(0, "even") ? this.Identifier() : this.AnPlusB(), t = this.tokenStart, this.skipSC(), this.lookupValue(0, "of") && (this.next(), n = this.SelectorList(), t = this.tokenStart), {
		type: "Nth",
		loc: this.getLocation(e, t),
		nth: r,
		selector: n
	};
}
function xy(e) {
	this.node(e.nth), e.selector !== null && (this.token(1, "of"), this.node(e.selector));
}
// ../../node_modules/css-tree/lib/syntax/node/Number.js
var Sy = /* @__PURE__ */ e({
	generate: () => Ey,
	name: () => Cy,
	parse: () => Ty,
	structure: () => wy
}), Cy = "Number", wy = { value: String };
function Ty() {
	return {
		type: "Number",
		loc: this.getLocation(this.tokenStart, this.tokenEnd),
		value: this.consume(10)
	};
}
function Ey(e) {
	this.token(10, e.value);
}
// ../../node_modules/css-tree/lib/syntax/node/Operator.js
var Dy = /* @__PURE__ */ e({
	generate: () => jy,
	name: () => Oy,
	parse: () => Ay,
	structure: () => ky
}), Oy = "Operator", ky = { value: String };
function Ay() {
	let e = this.tokenStart;
	return this.next(), {
		type: "Operator",
		loc: this.getLocation(e, this.tokenStart),
		value: this.substrToCursor(e)
	};
}
function jy(e) {
	this.tokenize(e.value);
}
// ../../node_modules/css-tree/lib/syntax/node/Parentheses.js
var My = /* @__PURE__ */ e({
	generate: () => Iy,
	name: () => Ny,
	parse: () => Fy,
	structure: () => Py
}), Ny = "Parentheses", Py = { children: [[]] };
function Fy(e, t) {
	let n = this.tokenStart, r = null;
	return this.eat(21), r = e.call(this, t), this.eof || this.eat(22), {
		type: "Parentheses",
		loc: this.getLocation(n, this.tokenStart),
		children: r
	};
}
function Iy(e) {
	this.token(21, "("), this.children(e), this.token(22, ")");
}
// ../../node_modules/css-tree/lib/syntax/node/Percentage.js
var Ly = /* @__PURE__ */ e({
	generate: () => Vy,
	name: () => Ry,
	parse: () => By,
	structure: () => zy
}), Ry = "Percentage", zy = { value: String };
function By() {
	return {
		type: "Percentage",
		loc: this.getLocation(this.tokenStart, this.tokenEnd),
		value: this.consumeNumber(11)
	};
}
function Vy(e) {
	this.token(11, e.value + "%");
}
// ../../node_modules/css-tree/lib/syntax/node/PseudoClassSelector.js
var Hy = /* @__PURE__ */ e({
	generate: () => qy,
	name: () => Uy,
	parse: () => Ky,
	structure: () => Gy,
	walkContext: () => Wy
}), Uy = "PseudoClassSelector", Wy = "function", Gy = {
	name: String,
	children: [["Raw"], null]
};
function Ky() {
	let e = this.tokenStart, t = null, n, r;
	return this.eat(16), this.tokenType === 2 ? (n = this.consumeFunctionName(), r = n.toLowerCase(), this.lookupNonWSType(0) == 22 ? t = this.createList() : hasOwnProperty.call(this.pseudo, r) ? (this.skipSC(), t = this.pseudo[r].call(this), this.skipSC()) : (t = this.createList(), t.push(this.Raw(null, !1))), this.eat(22)) : n = this.consume(1), {
		type: "PseudoClassSelector",
		loc: this.getLocation(e, this.tokenStart),
		name: n,
		children: t
	};
}
function qy(e) {
	this.token(16, ":"), e.children === null ? this.token(1, e.name) : (this.token(2, e.name + "("), this.children(e), this.token(22, ")"));
}
// ../../node_modules/css-tree/lib/syntax/node/PseudoElementSelector.js
var Jy = /* @__PURE__ */ e({
	generate: () => $y,
	name: () => Yy,
	parse: () => Qy,
	structure: () => Zy,
	walkContext: () => Xy
}), Yy = "PseudoElementSelector", Xy = "function", Zy = {
	name: String,
	children: [["Raw"], null]
};
function Qy() {
	let e = this.tokenStart, t = null, n, r;
	return this.eat(16), this.eat(16), this.tokenType === 2 ? (n = this.consumeFunctionName(), r = n.toLowerCase(), this.lookupNonWSType(0) == 22 ? t = this.createList() : hasOwnProperty.call(this.pseudo, r) ? (this.skipSC(), t = this.pseudo[r].call(this), this.skipSC()) : (t = this.createList(), t.push(this.Raw(null, !1))), this.eat(22)) : n = this.consume(1), {
		type: "PseudoElementSelector",
		loc: this.getLocation(e, this.tokenStart),
		name: n,
		children: t
	};
}
function $y(e) {
	this.token(16, ":"), this.token(16, ":"), e.children === null ? this.token(1, e.name) : (this.token(2, e.name + "("), this.children(e), this.token(22, ")"));
}
// ../../node_modules/css-tree/lib/syntax/node/Ratio.js
var eb = /* @__PURE__ */ e({
	generate: () => ob,
	name: () => rb,
	parse: () => ab,
	structure: () => ib
}), tb = 47;
function nb() {
	switch (this.skipSC(), this.tokenType) {
		case 10: return this.Number();
		case 2: return this.Function(this.readSequence, this.scope.Value);
		default: this.error("Number of function is expected");
	}
}
var rb = "Ratio", ib = {
	left: ["Number", "Function"],
	right: [
		"Number",
		"Function",
		null
	]
};
function ab() {
	let e = this.tokenStart, t = nb.call(this), n = null;
	return this.skipSC(), this.isDelim(tb) && (this.eatDelim(tb), n = nb.call(this)), {
		type: "Ratio",
		loc: this.getLocation(e, this.tokenStart),
		left: t,
		right: n
	};
}
function ob(e) {
	this.node(e.left), this.token(9, "/"), e.right ? this.node(e.right) : this.node(10, 1);
}
// ../../node_modules/css-tree/lib/syntax/node/Raw.js
var sb = /* @__PURE__ */ e({
	generate: () => db,
	name: () => "Raw",
	parse: () => ub,
	structure: () => lb
});
function cb() {
	return this.tokenIndex > 0 && this.lookupType(-1) === 13 ? this.tokenIndex > 1 ? this.getTokenStart(this.tokenIndex - 1) : this.firstCharOffset : this.tokenStart;
}
var lb = { value: String };
function ub(e, t) {
	let n = this.getTokenStart(this.tokenIndex), r;
	return this.skipUntilBalanced(this.tokenIndex, e || this.consumeUntilBalanceEnd), r = t && this.tokenStart > n ? cb.call(this) : this.tokenStart, {
		type: "Raw",
		loc: this.getLocation(n, r),
		value: this.substring(n, r)
	};
}
function db(e) {
	this.tokenize(e.value);
}
// ../../node_modules/css-tree/lib/syntax/node/Rule.js
var fb = /* @__PURE__ */ e({
	generate: () => yb,
	name: () => hb,
	parse: () => vb,
	structure: () => _b,
	walkContext: () => gb
});
function pb() {
	return this.Raw(this.consumeUntilLeftCurlyBracket, !0);
}
function mb() {
	let e = this.SelectorList();
	return e.type !== "Raw" && this.eof === !1 && this.tokenType !== 23 && this.error(), e;
}
var hb = "Rule", gb = "rule", _b = {
	prelude: ["SelectorList", "Raw"],
	block: ["Block"]
};
function vb() {
	let e = this.tokenIndex, t = this.tokenStart, n, r;
	return n = this.parseRulePrelude ? this.parseWithFallback(mb, pb) : pb.call(this, e), r = this.Block(!0), {
		type: "Rule",
		loc: this.getLocation(t, this.tokenStart),
		prelude: n,
		block: r
	};
}
function yb(e) {
	this.node(e.prelude), this.node(e.block);
}
// ../../node_modules/css-tree/lib/syntax/node/Scope.js
var bb = /* @__PURE__ */ e({
	generate: () => wb,
	name: () => xb,
	parse: () => Cb,
	structure: () => Sb
}), xb = "Scope", Sb = {
	root: [
		"SelectorList",
		"Raw",
		null
	],
	limit: [
		"SelectorList",
		"Raw",
		null
	]
};
function Cb() {
	let e = null, t = null;
	this.skipSC();
	let n = this.tokenStart;
	return this.tokenType === 21 && (this.next(), this.skipSC(), e = this.parseWithFallback(this.SelectorList, () => this.Raw(!1, !0)), this.skipSC(), this.eat(22)), this.lookupNonWSType(0) === 1 && (this.skipSC(), this.eatIdent("to"), this.skipSC(), this.eat(21), this.skipSC(), t = this.parseWithFallback(this.SelectorList, () => this.Raw(!1, !0)), this.skipSC(), this.eat(22)), {
		type: "Scope",
		loc: this.getLocation(n, this.tokenStart),
		root: e,
		limit: t
	};
}
function wb(e) {
	e.root && (this.token(21, "("), this.node(e.root), this.token(22, ")")), e.limit && (this.token(1, "to"), this.token(21, "("), this.node(e.limit), this.token(22, ")"));
}
// ../../node_modules/css-tree/lib/syntax/node/Selector.js
var Tb = /* @__PURE__ */ e({
	generate: () => kb,
	name: () => Eb,
	parse: () => Ob,
	structure: () => Db
}), Eb = "Selector", Db = { children: [[
	"TypeSelector",
	"IdSelector",
	"ClassSelector",
	"AttributeSelector",
	"PseudoClassSelector",
	"PseudoElementSelector",
	"Combinator"
]] };
function Ob() {
	let e = this.readSequence(this.scope.Selector);
	return this.getFirstListNode(e) === null && this.error("Selector is expected"), {
		type: "Selector",
		loc: this.getLocationFromList(e),
		children: e
	};
}
function kb(e) {
	this.children(e);
}
// ../../node_modules/css-tree/lib/syntax/node/SelectorList.js
var Ab = /* @__PURE__ */ e({
	generate: () => Fb,
	name: () => jb,
	parse: () => Pb,
	structure: () => Nb,
	walkContext: () => Mb
}), jb = "SelectorList", Mb = "selector", Nb = { children: [["Selector", "Raw"]] };
function Pb() {
	let e = this.createList();
	for (; !this.eof && (e.push(this.Selector()), this.tokenType === 18);) this.next();
	return {
		type: "SelectorList",
		loc: this.getLocationFromList(e),
		children: e
	};
}
function Fb(e) {
	this.children(e, () => this.token(18, ","));
}
// ../../node_modules/css-tree/lib/utils/string.js
var Ib = 92, Lb = 34, Rb = 39;
function zb(e) {
	let t = e.length, n = e.charCodeAt(0), r = +(n === Lb || n === Rb), i = r === 1 && t > 1 && e.charCodeAt(t - 1) === n ? t - 2 : t - 1, a = "";
	for (let n = r; n <= i; n++) {
		let r = e.charCodeAt(n);
		if (r === Ib) {
			if (n === i) {
				n !== t - 1 && (a = e.substr(n + 1));
				break;
			}
			if (r = e.charCodeAt(++n), $p(Ib, r)) {
				let t = n - 1, r = fm(e, t);
				n = r - 1, a += gm(e.substring(t + 1, r));
			} else r === 13 && e.charCodeAt(n + 1) === 10 && n++;
		} else a += e[n];
	}
	return a;
}
function Bb(e, t) {
	let n = t ? "'" : "\"", r = t ? Rb : Lb, i = "", a = !1;
	for (let t = 0; t < e.length; t++) {
		let n = e.charCodeAt(t);
		n === 0 ? i += "�" : n <= 31 || n === 127 ? (i += "\\" + n.toString(16), a = !0) : n === r || n === Ib ? (i += "\\" + e.charAt(t), a = !1) : (a && (Up(n) || Qp(n)) && (i += " "), i += e.charAt(t), a = !1);
	}
	return n + i + n;
}
// ../../node_modules/css-tree/lib/syntax/node/String.js
var Vb = /* @__PURE__ */ e({
	generate: () => Gb,
	name: () => Hb,
	parse: () => Wb,
	structure: () => Ub
}), Hb = "String", Ub = { value: String };
function Wb() {
	return {
		type: "String",
		loc: this.getLocation(this.tokenStart, this.tokenEnd),
		value: zb(this.consume(5))
	};
}
function Gb(e) {
	this.token(5, Bb(e.value));
}
// ../../node_modules/css-tree/lib/syntax/node/StyleSheet.js
var Kb = /* @__PURE__ */ e({
	generate: () => $b,
	name: () => Yb,
	parse: () => Qb,
	structure: () => Zb,
	walkContext: () => Xb
}), qb = 33;
function Jb() {
	return this.Raw(null, !1);
}
var Yb = "StyleSheet", Xb = "stylesheet", Zb = { children: [[
	"Comment",
	"CDO",
	"CDC",
	"Atrule",
	"Rule",
	"Raw"
]] };
function Qb() {
	let e = this.tokenStart, t = this.createList(), n;
	scan: for (; !this.eof;) {
		switch (this.tokenType) {
			case 13:
				this.next();
				continue;
			case 25:
				if (this.charCodeAt(this.tokenStart + 2) !== qb) {
					this.next();
					continue;
				}
				n = this.Comment();
				break;
			case 14:
				n = this.CDO();
				break;
			case 15:
				n = this.CDC();
				break;
			case 3:
				n = this.parseWithFallback(this.Atrule, Jb);
				break;
			default: n = this.parseWithFallback(this.Rule, Jb);
		}
		t.push(n);
	}
	return {
		type: "StyleSheet",
		loc: this.getLocation(e, this.tokenStart),
		children: t
	};
}
function $b(e) {
	this.children(e);
}
// ../../node_modules/css-tree/lib/syntax/node/SupportsDeclaration.js
var ex = /* @__PURE__ */ e({
	generate: () => ix,
	name: () => tx,
	parse: () => rx,
	structure: () => nx
}), tx = "SupportsDeclaration", nx = { declaration: "Declaration" };
function rx() {
	let e = this.tokenStart;
	this.eat(21), this.skipSC();
	let t = this.Declaration();
	return this.eof || this.eat(22), {
		type: "SupportsDeclaration",
		loc: this.getLocation(e, this.tokenStart),
		declaration: t
	};
}
function ix(e) {
	this.token(21, "("), this.node(e.declaration), this.token(22, ")");
}
// ../../node_modules/css-tree/lib/syntax/node/TypeSelector.js
var ax = /* @__PURE__ */ e({
	generate: () => fx,
	name: () => lx,
	parse: () => dx,
	structure: () => ux
}), ox = 42, sx = 124;
function cx() {
	this.tokenType !== 1 && this.isDelim(ox) === !1 && this.error("Identifier or asterisk is expected"), this.next();
}
var lx = "TypeSelector", ux = { name: String };
function dx() {
	let e = this.tokenStart;
	return this.isDelim(sx) ? (this.next(), cx.call(this)) : (cx.call(this), this.isDelim(sx) && (this.next(), cx.call(this))), {
		type: "TypeSelector",
		loc: this.getLocation(e, this.tokenStart),
		name: this.substrToCursor(e)
	};
}
function fx(e) {
	this.tokenize(e.name);
}
// ../../node_modules/css-tree/lib/syntax/node/UnicodeRange.js
var px = /* @__PURE__ */ e({
	generate: () => wx,
	name: () => xx,
	parse: () => Cx,
	structure: () => Sx
}), mx = 43, hx = 45, gx = 63;
function _x(e, t) {
	let n = 0;
	for (let r = this.tokenStart + e; r < this.tokenEnd; r++) {
		let i = this.charCodeAt(r);
		if (i === hx && t && n !== 0) return _x.call(this, e + n + 1, !1), -1;
		Up(i) || this.error(t && n !== 0 ? "Hyphen minus" + (n < 6 ? " or hex digit" : "") + " is expected" : n < 6 ? "Hex digit is expected" : "Unexpected input", r), ++n > 6 && this.error("Too many hex digits", r);
	}
	return this.next(), n;
}
function vx(e) {
	let t = 0;
	for (; this.isDelim(gx);) ++t > e && this.error("Too many question marks"), this.next();
}
function yx(e) {
	this.charCodeAt(this.tokenStart) !== e && this.error((e === mx ? "Plus sign" : "Hyphen minus") + " is expected");
}
function bx() {
	let e = 0;
	switch (this.tokenType) {
		case 10:
			if (e = _x.call(this, 1, !0), this.isDelim(gx)) {
				vx.call(this, 6 - e);
				break;
			}
			if (this.tokenType === 12 || this.tokenType === 10) {
				yx.call(this, hx), _x.call(this, 1, !1);
				break;
			}
			break;
		case 12:
			e = _x.call(this, 1, !0), e > 0 && vx.call(this, 6 - e);
			break;
		default:
			if (this.eatDelim(mx), this.tokenType === 1) {
				e = _x.call(this, 0, !0), e > 0 && vx.call(this, 6 - e);
				break;
			}
			if (this.isDelim(gx)) {
				this.next(), vx.call(this, 5);
				break;
			}
			this.error("Hex digit or question mark is expected");
	}
}
var xx = "UnicodeRange", Sx = { value: String };
function Cx() {
	let e = this.tokenStart;
	return this.eatIdent("u"), bx.call(this), {
		type: "UnicodeRange",
		loc: this.getLocation(e, this.tokenStart),
		value: this.substrToCursor(e)
	};
}
function wx(e) {
	this.tokenize(e.value);
}
// ../../node_modules/css-tree/lib/utils/url.js
var Tx = 32, Ex = 92, Dx = 34, Ox = 39, kx = 40, Ax = 41;
function jx(e) {
	let t = e.length, n = 4, r = e.charCodeAt(t - 1) === Ax ? t - 2 : t - 1, i = "";
	for (; n < r && Qp(e.charCodeAt(n));) n++;
	for (; n < r && Qp(e.charCodeAt(r));) r--;
	for (let a = n; a <= r; a++) {
		let n = e.charCodeAt(a);
		if (n === Ex) {
			if (a === r) {
				a !== t - 1 && (i = e.substr(a + 1));
				break;
			}
			if (n = e.charCodeAt(++a), $p(Ex, n)) {
				let t = a - 1, n = fm(e, t);
				a = n - 1, i += gm(e.substring(t + 1, n));
			} else n === 13 && e.charCodeAt(a + 1) === 10 && a++;
		} else i += e[a];
	}
	return i;
}
function Mx(e) {
	let t = "", n = !1;
	for (let r = 0; r < e.length; r++) {
		let i = e.charCodeAt(r);
		i === 0 ? t += "�" : i <= 31 || i === 127 ? (t += "\\" + i.toString(16), n = !0) : i === Tx || i === Ex || i === Dx || i === Ox || i === kx || i === Ax ? (t += "\\" + e.charAt(r), n = !1) : (n && Up(i) && (t += " "), t += e.charAt(r), n = !1);
	}
	return "url(" + t + ")";
}
// ../../node_modules/css-tree/lib/syntax/node/Url.js
var Nx = /* @__PURE__ */ e({
	generate: () => Ix,
	name: () => "Url",
	parse: () => Fx,
	structure: () => Px
}), Px = { value: String };
function Fx() {
	let e = this.tokenStart, t;
	switch (this.tokenType) {
		case 7:
			t = jx(this.consume(7));
			break;
		case 2:
			this.cmpStr(this.tokenStart, this.tokenEnd, "url(") || this.error("Function name must be `url`"), this.eat(2), this.skipSC(), t = zb(this.consume(5)), this.skipSC(), this.eof || this.eat(22);
			break;
		default: this.error("Url or Function is expected");
	}
	return {
		type: "Url",
		loc: this.getLocation(e, this.tokenStart),
		value: t
	};
}
function Ix(e) {
	this.token(7, Mx(e.value));
}
// ../../node_modules/css-tree/lib/syntax/node/Value.js
var Lx = /* @__PURE__ */ e({
	generate: () => Vx,
	name: () => Rx,
	parse: () => Bx,
	structure: () => zx
}), Rx = "Value", zx = { children: [[]] };
function Bx() {
	let e = this.tokenStart, t = this.readSequence(this.scope.Value);
	return {
		type: "Value",
		loc: this.getLocation(e, this.tokenStart),
		children: t
	};
}
function Vx(e) {
	this.children(e);
}
// ../../node_modules/css-tree/lib/syntax/node/WhiteSpace.js
var Hx = /* @__PURE__ */ e({
	generate: () => qx,
	name: () => Wx,
	parse: () => Kx,
	structure: () => Gx
}), Ux = Object.freeze({
	type: "WhiteSpace",
	loc: null,
	value: " "
}), Wx = "WhiteSpace", Gx = { value: String };
function Kx() {
	return this.eat(13), Ux;
}
function qx(e) {
	this.token(13, e.value);
}
// ../../node_modules/css-tree/lib/parser/index.js
var Jx = Km({
	parseContext: {
		default: "StyleSheet",
		stylesheet: "StyleSheet",
		atrule: "Atrule",
		atrulePrelude(e) {
			return this.AtrulePrelude(e.atrule ? String(e.atrule) : null);
		},
		mediaQueryList: "MediaQueryList",
		mediaQuery: "MediaQuery",
		condition(e) {
			return this.Condition(e.kind);
		},
		rule: "Rule",
		selectorList: "SelectorList",
		selector: "Selector",
		block() {
			return this.Block(!0);
		},
		declarationList: "DeclarationList",
		declaration: "Declaration",
		value: "Value"
	},
	features: {
		supports: { selector() {
			return this.Selector();
		} },
		container: { style() {
			return this.Declaration();
		} }
	},
	scope: _h,
	atrule: Ch,
	pseudo: Ah,
	node: /* @__PURE__ */ e({
		AnPlusB: () => Uh,
		Atrule: () => Zh,
		AtrulePrelude: () => rg,
		AttributeSelector: () => gg,
		Block: () => Dg,
		Brackets: () => Mg,
		CDC: () => Ig,
		CDO: () => Bg,
		ClassSelector: () => Kg,
		Combinator: () => t_,
		Comment: () => c_,
		Condition: () => g_,
		Declaration: () => P_,
		DeclarationList: () => U_,
		Dimension: () => J_,
		Feature: () => ev,
		FeatureFunction: () => ov,
		FeatureRange: () => _v,
		Function: () => Cv,
		GeneralEnclosed: () => Ov,
		Hash: () => Nv,
		IdSelector: () => Uv,
		Identifier: () => Rv,
		Layer: () => Yv,
		LayerList: () => ey,
		MediaQuery: () => ay,
		MediaQueryList: () => uy,
		NestingSelector: () => gy,
		Nth: () => by,
		Number: () => Ty,
		Operator: () => Ay,
		Parentheses: () => Fy,
		Percentage: () => By,
		PseudoClassSelector: () => Ky,
		PseudoElementSelector: () => Qy,
		Ratio: () => ab,
		Raw: () => ub,
		Rule: () => vb,
		Scope: () => Cb,
		Selector: () => Ob,
		SelectorList: () => Pb,
		String: () => Wb,
		StyleSheet: () => Qb,
		SupportsDeclaration: () => rx,
		TypeSelector: () => dx,
		UnicodeRange: () => Cx,
		Url: () => Fx,
		Value: () => Bx,
		WhiteSpace: () => Kx
	})
}), Yx = /* @__PURE__ */ t(((e) => {
	var t = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/".split("");
	e.encode = function(e) {
		if (0 <= e && e < t.length) return t[e];
		throw TypeError("Must be between 0 and 63: " + e);
	}, e.decode = function(e) {
		var t = 65, n = 90, r = 97, i = 122, a = 48;
		return t <= e && e <= n ? e - t : r <= e && e <= i ? e - r + 26 : a <= e && e <= 57 ? e - a + 52 : e == 43 ? 62 : e == 47 ? 63 : -1;
	};
})), Xx = /* @__PURE__ */ t(((e) => {
	var t = Yx(), n = 5, r = 1 << n, i = r - 1, a = r;
	function o(e) {
		return e < 0 ? (-e << 1) + 1 : (e << 1) + 0;
	}
	function s(e) {
		var t = (e & 1) == 1, n = e >> 1;
		return t ? -n : n;
	}
	e.encode = function(e) {
		var r = "", s, c = o(e);
		do
			s = c & i, c >>>= n, c > 0 && (s |= a), r += t.encode(s);
		while (c > 0);
		return r;
	}, e.decode = function(e, r, o) {
		var c = e.length, l = 0, u = 0, d, f;
		do {
			if (r >= c) throw Error("Expected more digits in base 64 VLQ value.");
			if (f = t.decode(e.charCodeAt(r++)), f === -1) throw Error("Invalid base64 digit: " + e.charAt(r - 1));
			d = !!(f & a), f &= i, l += f << u, u += n;
		} while (d);
		o.value = s(l), o.rest = r;
	};
})), Zx = /* @__PURE__ */ t(((e) => {
	function t(e, t, n) {
		if (t in e) return e[t];
		if (arguments.length === 3) return n;
		throw Error("\"" + t + "\" is a required argument.");
	}
	e.getArg = t;
	var n = /^(?:([\w+\-.]+):)?\/\/(?:(\w+:\w+)@)?([\w.-]*)(?::(\d+))?(.*)$/, r = /^data:.+\,.+$/;
	function i(e) {
		var t = e.match(n);
		return t ? {
			scheme: t[1],
			auth: t[2],
			host: t[3],
			port: t[4],
			path: t[5]
		} : null;
	}
	e.urlParse = i;
	function a(e) {
		var t = "";
		return e.scheme && (t += e.scheme + ":"), t += "//", e.auth && (t += e.auth + "@"), e.host && (t += e.host), e.port && (t += ":" + e.port), e.path && (t += e.path), t;
	}
	e.urlGenerate = a;
	var o = 32;
	function s(e) {
		var t = [];
		return function(n) {
			for (var r = 0; r < t.length; r++) if (t[r].input === n) {
				var i = t[0];
				return t[0] = t[r], t[r] = i, t[0].result;
			}
			var a = e(n);
			return t.unshift({
				input: n,
				result: a
			}), t.length > o && t.pop(), a;
		};
	}
	var c = s(function(t) {
		var n = t, r = i(t);
		if (r) {
			if (!r.path) return t;
			n = r.path;
		}
		for (var o = e.isAbsolute(n), s = [], c = 0, l = 0;;) {
			if (c = l, l = n.indexOf("/", c), l === -1) {
				s.push(n.slice(c));
				break;
			}
			for (s.push(n.slice(c, l)); l < n.length && n[l] === "/";) l++;
		}
		for (var u, d = 0, l = s.length - 1; l >= 0; l--) u = s[l], u === "." ? s.splice(l, 1) : u === ".." ? d++ : d > 0 && (u === "" ? (s.splice(l + 1, d), d = 0) : (s.splice(l, 2), d--));
		return n = s.join("/"), n === "" && (n = o ? "/" : "."), r ? (r.path = n, a(r)) : n;
	});
	e.normalize = c;
	function l(e, t) {
		e === "" && (e = "."), t === "" && (t = ".");
		var n = i(t), o = i(e);
		if (o && (e = o.path || "/"), n && !n.scheme) return o && (n.scheme = o.scheme), a(n);
		if (n || t.match(r)) return t;
		if (o && !o.host && !o.path) return o.host = t, a(o);
		var s = t.charAt(0) === "/" ? t : c(e.replace(/\/+$/, "") + "/" + t);
		return o ? (o.path = s, a(o)) : s;
	}
	e.join = l, e.isAbsolute = function(e) {
		return e.charAt(0) === "/" || n.test(e);
	};
	function u(e, t) {
		e === "" && (e = "."), e = e.replace(/\/$/, "");
		for (var n = 0; t.indexOf(e + "/") !== 0;) {
			var r = e.lastIndexOf("/");
			if (r < 0 || (e = e.slice(0, r), e.match(/^([^\/]+:\/)?\/*$/))) return t;
			++n;
		}
		return Array(n + 1).join("../") + t.substr(e.length + 1);
	}
	e.relative = u;
	var d = function() {
		return !("__proto__" in Object.create(null));
	}();
	function f(e) {
		return e;
	}
	function p(e) {
		return h(e) ? "$" + e : e;
	}
	e.toSetString = d ? f : p;
	function m(e) {
		return h(e) ? e.slice(1) : e;
	}
	e.fromSetString = d ? f : m;
	function h(e) {
		if (!e) return !1;
		var t = e.length;
		if (t < 9 || e.charCodeAt(t - 1) !== 95 || e.charCodeAt(t - 2) !== 95 || e.charCodeAt(t - 3) !== 111 || e.charCodeAt(t - 4) !== 116 || e.charCodeAt(t - 5) !== 111 || e.charCodeAt(t - 6) !== 114 || e.charCodeAt(t - 7) !== 112 || e.charCodeAt(t - 8) !== 95 || e.charCodeAt(t - 9) !== 95) return !1;
		for (var n = t - 10; n >= 0; n--) if (e.charCodeAt(n) !== 36) return !1;
		return !0;
	}
	function g(e, t, n) {
		var r = b(e.source, t.source);
		return r !== 0 || (r = e.originalLine - t.originalLine, r !== 0) || (r = e.originalColumn - t.originalColumn, r !== 0 || n) || (r = e.generatedColumn - t.generatedColumn, r !== 0) || (r = e.generatedLine - t.generatedLine, r !== 0) ? r : b(e.name, t.name);
	}
	e.compareByOriginalPositions = g;
	function _(e, t, n) {
		var r = e.originalLine - t.originalLine;
		return r !== 0 || (r = e.originalColumn - t.originalColumn, r !== 0 || n) || (r = e.generatedColumn - t.generatedColumn, r !== 0) || (r = e.generatedLine - t.generatedLine, r !== 0) ? r : b(e.name, t.name);
	}
	e.compareByOriginalPositionsNoSource = _;
	function v(e, t, n) {
		var r = e.generatedLine - t.generatedLine;
		return r !== 0 || (r = e.generatedColumn - t.generatedColumn, r !== 0 || n) || (r = b(e.source, t.source), r !== 0) || (r = e.originalLine - t.originalLine, r !== 0) || (r = e.originalColumn - t.originalColumn, r !== 0) ? r : b(e.name, t.name);
	}
	e.compareByGeneratedPositionsDeflated = v;
	function y(e, t, n) {
		var r = e.generatedColumn - t.generatedColumn;
		return r !== 0 || n || (r = b(e.source, t.source), r !== 0) || (r = e.originalLine - t.originalLine, r !== 0) || (r = e.originalColumn - t.originalColumn, r !== 0) ? r : b(e.name, t.name);
	}
	e.compareByGeneratedPositionsDeflatedNoLine = y;
	function b(e, t) {
		return e === t ? 0 : e === null ? 1 : t === null ? -1 : e > t ? 1 : -1;
	}
	function x(e, t) {
		var n = e.generatedLine - t.generatedLine;
		return n !== 0 || (n = e.generatedColumn - t.generatedColumn, n !== 0) || (n = b(e.source, t.source), n !== 0) || (n = e.originalLine - t.originalLine, n !== 0) || (n = e.originalColumn - t.originalColumn, n !== 0) ? n : b(e.name, t.name);
	}
	e.compareByGeneratedPositionsInflated = x;
	function S(e) {
		return JSON.parse(e.replace(/^\)]}'[^\n]*\n/, ""));
	}
	e.parseSourceMapInput = S;
	function C(e, t, n) {
		if (t ||= "", e && (e[e.length - 1] !== "/" && t[0] !== "/" && (e += "/"), t = e + t), n) {
			var r = i(n);
			if (!r) throw Error("sourceMapURL could not be parsed");
			if (r.path) {
				var o = r.path.lastIndexOf("/");
				o >= 0 && (r.path = r.path.substring(0, o + 1));
			}
			t = l(a(r), t);
		}
		return c(t);
	}
	e.computeSourceURL = C;
})), Qx = /* @__PURE__ */ t(((e) => {
	var t = Zx(), n = Object.prototype.hasOwnProperty, r = typeof Map < "u";
	function i() {
		this._array = [], this._set = r ? /* @__PURE__ */ new Map() : Object.create(null);
	}
	i.fromArray = function(e, t) {
		for (var n = new i(), r = 0, a = e.length; r < a; r++) n.add(e[r], t);
		return n;
	}, i.prototype.size = function() {
		return r ? this._set.size : Object.getOwnPropertyNames(this._set).length;
	}, i.prototype.add = function(e, i) {
		var a = r ? e : t.toSetString(e), o = r ? this.has(e) : n.call(this._set, a), s = this._array.length;
		(!o || i) && this._array.push(e), o || (r ? this._set.set(e, s) : this._set[a] = s);
	}, i.prototype.has = function(e) {
		if (r) return this._set.has(e);
		var i = t.toSetString(e);
		return n.call(this._set, i);
	}, i.prototype.indexOf = function(e) {
		if (r) {
			var i = this._set.get(e);
			if (i >= 0) return i;
		} else {
			var a = t.toSetString(e);
			if (n.call(this._set, a)) return this._set[a];
		}
		throw Error("\"" + e + "\" is not in the set.");
	}, i.prototype.at = function(e) {
		if (e >= 0 && e < this._array.length) return this._array[e];
		throw Error("No element indexed by " + e);
	}, i.prototype.toArray = function() {
		return this._array.slice();
	}, e.ArraySet = i;
})), $x = /* @__PURE__ */ t(((e) => {
	var t = Zx();
	function n(e, n) {
		var r = e.generatedLine, i = n.generatedLine, a = e.generatedColumn, o = n.generatedColumn;
		return i > r || i == r && o >= a || t.compareByGeneratedPositionsInflated(e, n) <= 0;
	}
	function r() {
		this._array = [], this._sorted = !0, this._last = {
			generatedLine: -1,
			generatedColumn: 0
		};
	}
	r.prototype.unsortedForEach = function(e, t) {
		this._array.forEach(e, t);
	}, r.prototype.add = function(e) {
		n(this._last, e) ? (this._last = e, this._array.push(e)) : (this._sorted = !1, this._array.push(e));
	}, r.prototype.toArray = function() {
		return this._sorted ||= (this._array.sort(t.compareByGeneratedPositionsInflated), !0), this._array;
	}, e.MappingList = r;
})), eS = (/* @__PURE__ */ t(((e) => {
	var t = Xx(), n = Zx(), r = Qx().ArraySet, i = $x().MappingList;
	function a(e) {
		e ||= {}, this._file = n.getArg(e, "file", null), this._sourceRoot = n.getArg(e, "sourceRoot", null), this._skipValidation = n.getArg(e, "skipValidation", !1), this._ignoreInvalidMapping = n.getArg(e, "ignoreInvalidMapping", !1), this._sources = new r(), this._names = new r(), this._mappings = new i(), this._sourcesContents = null;
	}
	a.prototype._version = 3, a.fromSourceMap = function(e, t) {
		var r = e.sourceRoot, i = new a(Object.assign(t || {}, {
			file: e.file,
			sourceRoot: r
		}));
		return e.eachMapping(function(e) {
			var t = { generated: {
				line: e.generatedLine,
				column: e.generatedColumn
			} };
			e.source != null && (t.source = e.source, r != null && (t.source = n.relative(r, t.source)), t.original = {
				line: e.originalLine,
				column: e.originalColumn
			}, e.name != null && (t.name = e.name)), i.addMapping(t);
		}), e.sources.forEach(function(t) {
			var a = t;
			r !== null && (a = n.relative(r, t)), i._sources.has(a) || i._sources.add(a);
			var o = e.sourceContentFor(t);
			o != null && i.setSourceContent(t, o);
		}), i;
	}, a.prototype.addMapping = function(e) {
		var t = n.getArg(e, "generated"), r = n.getArg(e, "original", null), i = n.getArg(e, "source", null), a = n.getArg(e, "name", null);
		(this._skipValidation || this._validateMapping(t, r, i, a) !== !1) && (i != null && (i = String(i), this._sources.has(i) || this._sources.add(i)), a != null && (a = String(a), this._names.has(a) || this._names.add(a)), this._mappings.add({
			generatedLine: t.line,
			generatedColumn: t.column,
			originalLine: r != null && r.line,
			originalColumn: r != null && r.column,
			source: i,
			name: a
		}));
	}, a.prototype.setSourceContent = function(e, t) {
		var r = e;
		this._sourceRoot != null && (r = n.relative(this._sourceRoot, r)), t == null ? this._sourcesContents && (delete this._sourcesContents[n.toSetString(r)], Object.keys(this._sourcesContents).length === 0 && (this._sourcesContents = null)) : (this._sourcesContents ||= Object.create(null), this._sourcesContents[n.toSetString(r)] = t);
	}, a.prototype.applySourceMap = function(e, t, i) {
		var a = t;
		if (t == null) {
			if (e.file == null) throw Error("SourceMapGenerator.prototype.applySourceMap requires either an explicit source file, or the source map's \"file\" property. Both were omitted.");
			a = e.file;
		}
		var o = this._sourceRoot;
		o != null && (a = n.relative(o, a));
		var s = new r(), c = new r();
		this._mappings.unsortedForEach(function(t) {
			if (t.source === a && t.originalLine != null) {
				var r = e.originalPositionFor({
					line: t.originalLine,
					column: t.originalColumn
				});
				r.source != null && (t.source = r.source, i != null && (t.source = n.join(i, t.source)), o != null && (t.source = n.relative(o, t.source)), t.originalLine = r.line, t.originalColumn = r.column, r.name != null && (t.name = r.name));
			}
			var l = t.source;
			l != null && !s.has(l) && s.add(l);
			var u = t.name;
			u != null && !c.has(u) && c.add(u);
		}, this), this._sources = s, this._names = c, e.sources.forEach(function(t) {
			var r = e.sourceContentFor(t);
			r != null && (i != null && (t = n.join(i, t)), o != null && (t = n.relative(o, t)), this.setSourceContent(t, r));
		}, this);
	}, a.prototype._validateMapping = function(e, t, n, r) {
		if (t && typeof t.line != "number" && typeof t.column != "number") {
			var i = "original.line and original.column are not numbers -- you probably meant to omit the original mapping entirely and only map the generated position. If so, pass null for the original mapping instead of an object with empty or null values.";
			if (this._ignoreInvalidMapping) return typeof console < "u" && console.warn && console.warn(i), !1;
			throw Error(i);
		}
		if (!(e && "line" in e && "column" in e && e.line > 0 && e.column >= 0 && !t && !n && !r) && !(e && "line" in e && "column" in e && t && "line" in t && "column" in t && e.line > 0 && e.column >= 0 && t.line > 0 && t.column >= 0 && n)) {
			var i = "Invalid mapping: " + JSON.stringify({
				generated: e,
				source: n,
				original: t,
				name: r
			});
			if (this._ignoreInvalidMapping) return typeof console < "u" && console.warn && console.warn(i), !1;
			throw Error(i);
		}
	}, a.prototype._serializeMappings = function() {
		for (var e = 0, r = 1, i = 0, a = 0, o = 0, s = 0, c = "", l, u, d, f, p = this._mappings.toArray(), m = 0, h = p.length; m < h; m++) {
			if (u = p[m], l = "", u.generatedLine !== r) {
				e = 0;
				var g = u.generatedLine - r;
				l += g === 1 ? ";" : ";".repeat(g), r = u.generatedLine;
			} else if (m > 0) {
				if (!n.compareByGeneratedPositionsInflated(u, p[m - 1])) continue;
				l += ",";
			}
			l += t.encode(u.generatedColumn - e), e = u.generatedColumn, u.source != null && (f = this._sources.indexOf(u.source), l += t.encode(f - s), s = f, l += t.encode(u.originalLine - 1 - a), a = u.originalLine - 1, l += t.encode(u.originalColumn - i), i = u.originalColumn, u.name != null && (d = this._names.indexOf(u.name), l += t.encode(d - o), o = d)), c += l;
		}
		return c;
	}, a.prototype._generateSourcesContent = function(e, t) {
		return e.map(function(e) {
			if (!this._sourcesContents) return null;
			t != null && (e = n.relative(t, e));
			var r = n.toSetString(e);
			return Object.prototype.hasOwnProperty.call(this._sourcesContents, r) ? this._sourcesContents[r] : null;
		}, this);
	}, a.prototype.toJSON = function() {
		var e = {
			version: this._version,
			sources: this._sources.toArray(),
			names: this._names.toArray(),
			mappings: this._serializeMappings()
		};
		return this._file != null && (e.file = this._file), this._sourceRoot != null && (e.sourceRoot = this._sourceRoot), this._sourcesContents && (e.sourcesContent = this._generateSourcesContent(e.sources, e.sourceRoot)), e;
	}, a.prototype.toString = function() {
		return JSON.stringify(this.toJSON());
	}, e.SourceMapGenerator = a;
})))(), tS = /* @__PURE__ */ new Set([
	"Atrule",
	"Selector",
	"Declaration"
]);
function nS(e) {
	let t = new eS.SourceMapGenerator(), n = {
		line: 1,
		column: 0
	}, r = {
		line: 0,
		column: 0
	}, i = {
		line: 1,
		column: 0
	}, a = { generated: i }, o = 1, s = 0, c = !1, l = e.node;
	e.node = function(e) {
		if (e.loc && e.loc.start && tS.has(e.type)) {
			let l = e.loc.start.line, u = e.loc.start.column - 1;
			(r.line !== l || r.column !== u) && (r.line = l, r.column = u, n.line = o, n.column = s, c && (c = !1, (n.line !== i.line || n.column !== i.column) && t.addMapping(a)), c = !0, t.addMapping({
				source: e.loc.source,
				original: r,
				generated: n
			}));
		}
		l.call(this, e), c && tS.has(e.type) && (i.line = o, i.column = s);
	};
	let u = e.emit;
	e.emit = function(e, t, n) {
		for (let t = 0; t < e.length; t++) e.charCodeAt(t) === 10 ? (o++, s = 0) : s++;
		u(e, t, n);
	};
	let d = e.result;
	return e.result = function() {
		return c && t.addMapping(a), {
			css: d(),
			map: t
		};
	}, e;
}
// ../../node_modules/css-tree/lib/generator/token-before.js
var rS = /* @__PURE__ */ e({
	safe: () => dS,
	spec: () => uS
}), iS = 43, aS = 45, oS = (e, t) => (e === 9 && (e = t), typeof e == "string" && (e = Math.min(e.charCodeAt(0), 128) << 6), e << 1), sS = [
	[1, 1],
	[1, 2],
	[1, 7],
	[1, 8],
	[1, "-"],
	[1, 10],
	[1, 11],
	[1, 12],
	[1, 15],
	[1, 21],
	[3, 1],
	[3, 2],
	[3, 7],
	[3, 8],
	[3, "-"],
	[3, 10],
	[3, 11],
	[3, 12],
	[3, 15],
	[4, 1],
	[4, 2],
	[4, 7],
	[4, 8],
	[4, "-"],
	[4, 10],
	[4, 11],
	[4, 12],
	[4, 15],
	[12, 1],
	[12, 2],
	[12, 7],
	[12, 8],
	[12, "-"],
	[12, 10],
	[12, 11],
	[12, 12],
	[12, 15],
	["#", 1],
	["#", 2],
	["#", 7],
	["#", 8],
	["#", "-"],
	["#", 10],
	["#", 11],
	["#", 12],
	["#", 15],
	["-", 1],
	["-", 2],
	["-", 7],
	["-", 8],
	["-", "-"],
	["-", 10],
	["-", 11],
	["-", 12],
	["-", 15],
	[10, 1],
	[10, 2],
	[10, 7],
	[10, 8],
	[10, 10],
	[10, 11],
	[10, 12],
	[10, "%"],
	[10, 15],
	["@", 1],
	["@", 2],
	["@", 7],
	["@", 8],
	["@", "-"],
	["@", 15],
	[".", 10],
	[".", 11],
	[".", 12],
	["+", 10],
	["+", 11],
	["+", 12],
	["/", "*"]
], cS = sS.concat([
	[1, 4],
	[12, 4],
	[4, 4],
	[3, 21],
	[3, 5],
	[3, 16],
	[11, 11],
	[11, 12],
	[11, 2],
	[11, "-"],
	[22, 1],
	[22, 2],
	[22, 11],
	[22, 12],
	[22, 4],
	[22, "-"]
]);
function lS(e) {
	let t = new Set(e.map(([e, t]) => oS(e) << 16 | oS(t)));
	return function(e, n, r) {
		let i = oS(n, r), a = r.charCodeAt(0);
		return i | (a === aS && n !== 1 && n !== 2 && n !== 15 || a === iS ? t.has((e & 65534) << 16 | a << 7) : t.has((e & 65534) << 16 | i));
	};
}
var uS = lS(sS), dS = lS(cS), fS = 92;
function pS(e, t) {
	if (typeof t == "function") {
		let n = null;
		e.children.forEach((e) => {
			n !== null && t.call(this, n), this.node(e), n = e;
		});
	} else e.children.forEach(this.node, this);
}
function mS(e) {
	let t = /* @__PURE__ */ new Map();
	for (let [n, r] of Object.entries(e.node)) typeof (r.generate || r) == "function" && t.set(n, r.generate || r);
	return function(e, n) {
		let r = "", i = 0, a = {
			node(e) {
				if (t.has(e.type)) t.get(e.type).call(o, e);
				else throw Error("Unknown node type: " + e.type);
			},
			tokenBefore: dS,
			token(e, t, n) {
				i = this.tokenBefore(i, e, t), !n && i & 1 && this.emit(" ", 13, !0), this.emit(t, e, !1), e === 9 && t.charCodeAt(0) === fS && this.emit("\n", 13, !0);
			},
			emit(e) {
				r += e;
			},
			result() {
				return r;
			}
		};
		n && (typeof n.decorator == "function" && (a = n.decorator(a)), n.sourceMap && (a = nS(a)), n.mode in rS && (a.tokenBefore = rS[n.mode]));
		let o = {
			node: (e) => a.node(e),
			children: pS,
			token: (e, t) => a.token(e, t),
			tokenize: (e) => Nm(e, (t, n, r) => {
				a.token(t, e.slice(n, r), n !== 0);
			})
		};
		return a.node(e), a.result();
	};
}
// ../../node_modules/css-tree/lib/generator/index.js
var hS = mS({ node: /* @__PURE__ */ e({
	AnPlusB: () => Wh,
	Atrule: () => Qh,
	AtrulePrelude: () => ig,
	AttributeSelector: () => _g,
	Block: () => Og,
	Brackets: () => Ng,
	CDC: () => Lg,
	CDO: () => Vg,
	ClassSelector: () => qg,
	Combinator: () => n_,
	Comment: () => l_,
	Condition: () => __,
	Declaration: () => F_,
	DeclarationList: () => W_,
	Dimension: () => Y_,
	Feature: () => tv,
	FeatureFunction: () => sv,
	FeatureRange: () => vv,
	Function: () => wv,
	GeneralEnclosed: () => kv,
	Hash: () => Pv,
	IdSelector: () => Wv,
	Identifier: () => zv,
	Layer: () => Xv,
	LayerList: () => ty,
	MediaQuery: () => oy,
	MediaQueryList: () => dy,
	NestingSelector: () => _y,
	Nth: () => xy,
	Number: () => Ey,
	Operator: () => jy,
	Parentheses: () => Iy,
	Percentage: () => Vy,
	PseudoClassSelector: () => qy,
	PseudoElementSelector: () => $y,
	Ratio: () => ob,
	Raw: () => db,
	Rule: () => yb,
	Scope: () => wb,
	Selector: () => kb,
	SelectorList: () => Fb,
	String: () => Gb,
	StyleSheet: () => $b,
	SupportsDeclaration: () => ix,
	TypeSelector: () => fx,
	UnicodeRange: () => wx,
	Url: () => Ix,
	Value: () => Vx,
	WhiteSpace: () => qx
}) }), { hasOwnProperty: gS } = Object.prototype, _S = function() {};
function vS(e) {
	return typeof e == "function" ? e : _S;
}
function yS(e, t) {
	return function(n, r, i) {
		n.type === t && e.call(this, n, r, i);
	};
}
function bS(e, t) {
	let n = t.structure, r = [];
	for (let e in n) {
		if (gS.call(n, e) === !1) continue;
		let t = n[e], i = {
			name: e,
			type: !1,
			nullable: !1
		};
		Array.isArray(t) || (t = [t]);
		for (let e of t) e === null ? i.nullable = !0 : typeof e == "string" ? i.type = "node" : Array.isArray(e) && (i.type = "list");
		i.type && r.push(i);
	}
	return r.length ? {
		context: t.walkContext,
		fields: r
	} : null;
}
function xS(e) {
	let t = {};
	for (let n in e.node) if (gS.call(e.node, n)) {
		let r = e.node[n];
		if (!r.structure) throw Error("Missed `structure` field in `" + n + "` node type definition");
		t[n] = bS(n, r);
	}
	return t;
}
function SS(e, t) {
	let n = e.fields.slice(), r = e.context, i = typeof r == "string";
	return t && n.reverse(), function(e, a, o, s) {
		let c;
		i && (c = a[r], a[r] = e);
		for (let r of n) {
			let n = e[r.name];
			if (!r.nullable || n) {
				if (r.type === "list") {
					if (t ? n.reduceRight(s, !1) : n.reduce(s, !1)) return !0;
				} else if (o(n)) return !0;
			}
		}
		i && (a[r] = c);
	};
}
function CS({ StyleSheet: e, Atrule: t, Rule: n, Block: r, DeclarationList: i }) {
	return {
		Atrule: {
			StyleSheet: e,
			Atrule: t,
			Rule: n,
			Block: r
		},
		Rule: {
			StyleSheet: e,
			Atrule: t,
			Rule: n,
			Block: r
		},
		Declaration: {
			StyleSheet: e,
			Atrule: t,
			Rule: n,
			Block: r,
			DeclarationList: i
		}
	};
}
function wS(e) {
	let t = xS(e), n = {}, r = {}, i = Symbol("break-walk"), a = Symbol("skip-node");
	for (let e in t) gS.call(t, e) && t[e] !== null && (n[e] = SS(t[e], !1), r[e] = SS(t[e], !0));
	let o = CS(n), s = CS(r), c = function(e, c) {
		function l(e, t, n) {
			let r = u.call(m, e, t, n);
			return r === i || r !== a && !!(f.hasOwnProperty(e.type) && f[e.type](e, m, l, p) || d.call(m, e, t, n) === i);
		}
		let u = _S, d = _S, f = n, p = (e, t, n, r) => e || l(t, n, r), m = {
			break: i,
			skip: a,
			root: e,
			stylesheet: null,
			atrule: null,
			atrulePrelude: null,
			rule: null,
			selector: null,
			block: null,
			declaration: null,
			function: null
		};
		if (typeof c == "function") u = c;
		else if (c && (u = vS(c.enter), d = vS(c.leave), c.reverse && (f = r), c.visit)) {
			if (o.hasOwnProperty(c.visit)) f = c.reverse ? s[c.visit] : o[c.visit];
			else if (!t.hasOwnProperty(c.visit)) throw Error("Bad value `" + c.visit + "` for `visit` option (should be: " + Object.keys(t).sort().join(", ") + ")");
			u = yS(u, c.visit), d = yS(d, c.visit);
		}
		if (u === _S && d === _S) throw Error("Neither `enter` nor `leave` walker handler is set or both aren't a function");
		l(e);
	};
	return c.break = i, c.skip = a, c.find = function(e, t) {
		let n = null;
		return c(e, function(e, r, a) {
			if (t.call(this, e, r, a)) return n = e, i;
		}), n;
	}, c.findLast = function(e, t) {
		let n = null;
		return c(e, {
			reverse: !0,
			enter(e, r, a) {
				if (t.call(this, e, r, a)) return n = e, i;
			}
		}), n;
	}, c.findAll = function(e, t) {
		let n = [];
		return c(e, function(e, r, i) {
			t.call(this, e, r, i) && n.push(e);
		}), n;
	}, c;
}
// ../../node_modules/css-tree/lib/walker/index.js
var TS = wS({ node: /* @__PURE__ */ e({
	AnPlusB: () => jh,
	Atrule: () => Gh,
	AtrulePrelude: () => $h,
	AttributeSelector: () => ag,
	Block: () => vg,
	Brackets: () => kg,
	CDC: () => Pg,
	CDO: () => Rg,
	ClassSelector: () => Hg,
	Combinator: () => Jg,
	Comment: () => r_,
	Condition: () => u_,
	Declaration: () => b_,
	DeclarationList: () => R_,
	Dimension: () => G_,
	Feature: () => X_,
	FeatureFunction: () => nv,
	FeatureRange: () => cv,
	Function: () => yv,
	GeneralEnclosed: () => Tv,
	Hash: () => Av,
	IdSelector: () => Bv,
	Identifier: () => Fv,
	Layer: () => Gv,
	LayerList: () => Zv,
	MediaQuery: () => ny,
	MediaQueryList: () => sy,
	NestingSelector: () => fy,
	Nth: () => vy,
	Number: () => Sy,
	Operator: () => Dy,
	Parentheses: () => My,
	Percentage: () => Ly,
	PseudoClassSelector: () => Hy,
	PseudoElementSelector: () => Jy,
	Ratio: () => eb,
	Raw: () => sb,
	Rule: () => fb,
	Scope: () => bb,
	Selector: () => Tb,
	SelectorList: () => Ab,
	String: () => Vb,
	StyleSheet: () => Kb,
	SupportsDeclaration: () => ex,
	TypeSelector: () => ax,
	UnicodeRange: () => px,
	Url: () => Nx,
	Value: () => Lx,
	WhiteSpace: () => Hx
}) }), ES = /* @__PURE__ */ RegExp("--(?:pc-color-|pc-radius-base|background|foreground|card|popover|primary|secondary|muted|accent|destructive|border|input|ring|sidebar|chart-[1-5]|radius)[-a-z0-9]*\\s*:");
function DS(e, t, n = "document", r = 1) {
	if (!e.trim() || t === ":root" && !ES.test(e) && !e.includes("var(--pc-color-")) return {
		cssText: e,
		fontFamilies: /* @__PURE__ */ new Map()
	};
	let i = Jx(e, { parseCustomProperty: !1 }), a = {};
	r === 1 && TS(i, {
		visit: "Declaration",
		enter(e) {
			if (!Nr(e.property)) return;
			let t = hS(e.value).trim();
			t && (a[e.property] = t);
		}
	});
	let o = r === 2 ? 2 : Ar(a);
	if (TS(i, {
		visit: "Rule",
		enter(e) {
			let t = {}, r = {};
			if (e.block.children.forEach((e) => {
				e.type === "Declaration" && (!r[e.property] || e.important) && (t[e.property] = hS(e.value), r[e.property] = !!e.important);
			}), !Object.keys(t).some(Nr)) return;
			let i = Lr(r, o);
			Object.hasOwn(i, "--pc-color-muted") || i[Object.hasOwn(i, "--pc-color-surface-weaker") ? "--pc-color-surface-weaker" : "--pc-color-neutral"] && (i["--pc-color-muted"] = !0);
			for (let [e, t] of Object.entries(jr)) i[e] && !Object.hasOwn(i, t) && (i[t] = !0);
			let a = Ir(t, n, o);
			o === 1 && e.block.children.forEach((e, t, n) => {
				e.type === "Declaration" && Object.hasOwn(Vr, e.property) && n.remove(t);
			});
			for (let [n, r] of Object.entries(a)) {
				if (!(o === 1 && Object.hasOwn(Vr, n)) && t[n] === r) continue;
				let a = /^var\((--[a-z0-9-]+)\)$/.exec(String(r))?.[1], s = i[n] || a && i[a], c = Jx(`${n}:${String(r)}${s ? "!important" : ""}`, { context: "declaration" });
				c.type === "Declaration" && e.block.children.appendData(c);
			}
		}
	}), TS(i, {
		visit: "Declaration",
		enter(e) {
			let t = hS(e.value), n = t.replace(/var\(\s*(--[\w-]+)/g, (e, t) => Object.hasOwn(Pr, t) ? `var(${Pr[t]}` : e);
			if (n === t) return;
			let r = Jx(`${e.property}:${n}`, { context: "declaration" });
			r.type === "Declaration" && (e.value = r.value);
		}
	}), t === ":root") return {
		cssText: hS(i),
		fontFamilies: /* @__PURE__ */ new Map()
	};
	let s = `:where(${t})`, c = t.replace(/[^a-zA-Z0-9_-]/g, ""), l = /* @__PURE__ */ new Map(), u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Set(), f = /* @__PURE__ */ new Set(), p = /* @__PURE__ */ new Map(), m = (e, t) => {
		TS(Jx(e, { context: "value" }), (e) => {
			if (e.type !== "Function" || e.name !== "var") return;
			let n = e.children.first;
			n?.type === "Identifier" && t.add(n.name);
		});
	}, h = (e) => /^(?:font|font-family)$/.test(e) || /^(?:--pc-.*font.*family|--hf-font-family)$/.test(e), g = (e) => /^(?:-webkit-)?animation(?:-name)?$/.test(e);
	TS(i, {
		visit: "Declaration",
		enter(e) {
			let t = hS(e.value);
			if (e.property.startsWith("--")) {
				let n = p.get(e.property) ?? [];
				n.push(t), p.set(e.property, n);
			}
			h(e.property) && m(t, d), g(e.property) && m(t, f);
		}
	});
	for (let e of [d, f]) for (let t of e) for (let n of p.get(t) ?? []) m(n, e);
	TS(i, {
		visit: "Atrule",
		enter(e) {
			if (/^(?:-webkit-)?keyframes$/i.test(e.name) && e.prelude) {
				let t = hS(e.prelude), n = `pc-${c}-${t}`;
				l.set(t, n);
				let r = Jx(n, {
					context: "atrulePrelude",
					atrule: e.name
				});
				r.type === "AtrulePrelude" && (e.prelude = r);
			}
			e.name === "font-face" && e.block && e.block.children.forEach((e) => {
				if (e.type !== "Declaration" || e.property !== "font-family") return;
				let t = hS(e.value).replace(/^["']|["']$/g, ""), n = `pc-${c}-${t}`;
				u.set(t, n);
				let r = Jx(JSON.stringify(n), { context: "value" });
				r.type === "Value" && (e.value = r);
			});
		}
	});
	let _ = (e) => (TS(e, (e) => {
		if (!(e.type === "PseudoClassSelector" && e.name === "root" || e.type === "TypeSelector" && /^(?:html|body)$/i.test(e.name) || e.type === "ClassSelector" && ["pc-cashier", "pc-cashier__root"].includes(e.name))) return;
		let n = Jx(t, { context: "selector" });
		n.type === "Selector" && n.children.first && Object.assign(e, n.children.first);
	}), hS(e));
	return TS(i, {
		visit: "Rule",
		enter(e) {
			if (this.atrule && /keyframes$/i.test(this.atrule.name) || this.rule || e.prelude.type !== "SelectorList") return;
			let t = Jx(e.prelude.children.toArray().flatMap((e) => {
				let t = "";
				if (e.type === "Selector") {
					let n = !1;
					e.children.forEach((e, r, i) => {
						e.type === "PseudoElementSelector" && (n = !0), n && (t += hS(e), i.remove(r));
					});
				}
				let n = _(e);
				if (n === ".dark") {
					let e = "[data-pc-colour-mode=\"dark\"]";
					return [`${s}:is(.dark,${e})${t}`, `:is(.dark,${e}) ${s}:not([data-pc-colour-mode="light"])${t}`];
				}
				return [`${s}:is(${n || "*"})${t}`, `${s} :is(${n || "*"})${t}`];
			}).join(","), { context: "selectorList" });
			t.type === "SelectorList" && (e.prelude = t);
		}
	}), TS(i, {
		visit: "Declaration",
		enter(e) {
			let t;
			(g(e.property) || f.has(e.property)) && (t = l);
			let n = h(e.property) || d.has(e.property);
			if (n && (t = u), !t?.size) return;
			if (n) {
				let n = Jx(OS(hS(e.value), t), { context: "value" });
				n.type === "Value" && (e.value = n);
				return;
			}
			let r = t, i = e.value.type === "Raw" ? Jx(e.value.value, { context: "value" }) : e.value;
			TS(i, (e) => {
				e.type === "Identifier" && (e.name = r.get(e.name) ?? e.name), e.type === "String" && (e.value = r.get(e.value) ?? e.value);
			}), i.type === "Value" && (e.value = i);
		}
	}), {
		cssText: hS(i),
		fontFamilies: u
	};
}
function OS(e, t) {
	if (!t.size) return e;
	let n = Jx(e, { context: "value" });
	if (n.type !== "Value") return e;
	let r = new Map(Array.from(t, ([e, t]) => [e.toLowerCase(), t]));
	return n.children.forEach((e, t, n) => {
		if (e.type === "String") {
			e.value = r.get(e.value.toLowerCase()) ?? e.value;
			return;
		}
		if (e.type !== "Identifier") return;
		let i = e.name, a = t.next, o = t, s = r.get(i.toLowerCase());
		for (; a?.data.type === "Identifier";) {
			i += ` ${a.data.name}`;
			let e = r.get(i.toLowerCase());
			e && (s = e, o = a), a = a.next;
		}
		if (s) {
			for (; t.next && o !== t;) {
				let e = t.next;
				if (n.remove(e), e === o) break;
			}
			Object.assign(e, {
				type: "String",
				value: s
			});
		}
	}), hS(n);
}
function kS(e, t, n, r) {
	if (!t.trim()) return e;
	let { fontFamilies: i } = DS(t, r), a = new Map(i), o = n.replace(/[^a-zA-Z0-9_-]/g, "");
	for (let [e, t] of i) a.set(`pc-${o}-${e}`, t);
	return OS(e, a);
}
// ../ui-foundation/src/lib/theme/serialiseBrandCss.ts
var AS = ":root", jS = /@import\b/iu, MS = /url\(\s*(['"]?)(.*?)\1\s*\)/giu, NS = /url\(/iu, PS = /\\/u, FS = /[{}<>]|\/\*|\*\/|@/u, IS = /[{}<>]|\/\*|\*\//u, LS = /^-?[_a-zA-Z][-_a-zA-Z0-9]*$/, RS = /^--[-_a-zA-Z0-9]+$/, zS = (e) => RS.test(e) || LS.test(e), BS = (e) => e.replace(/[A-Z]/g, (e) => `-${e.toLowerCase()}`), VS = (e) => {
	if (jS.test(e)) throw Error("brand.css rejects @import rules.");
}, HS = (e) => {
	MS.lastIndex = 0;
	for (let t of e.matchAll(MS)) {
		let e = t[2].trim();
		if (e.length > 0 && !e.startsWith("data:") && !e.startsWith("#")) throw Error("brand.css rejects external url(...) fetches.");
	}
	if (MS.lastIndex = 0, NS.test(e.replace(MS, ""))) throw Error("brand.css rejects external url(...) fetches.");
}, US = (e, t) => {
	if (PS.test(e)) throw Error(`brand.css rejects CSS escape sequences in ${t}.`);
}, WS = (e) => {
	if (FS.test(e)) throw Error("brand.css rejects selector keys containing block delimiters, HTML characters, comments, or at-rules.");
}, GS = (e) => {
	if (IS.test(e)) throw Error("brand.css rejects declaration values containing block delimiters, HTML characters, or comments.");
}, KS = (e, t, n = !0, r = !1) => {
	if (US(e, "declaration names"), !zS(e)) return null;
	let i = String(t).trim();
	if (!i) return null;
	VS(i), US(i, "declaration values"), HS(i), GS(i);
	let a = BS(e), o = `${a}:${i};`;
	if (!n || !a.startsWith("--pc-color-input-")) return o;
	let s = a.slice(17), c = `${o}--_pc-explicit-input-${s}:${i};`;
	return r && (s === "border" || s === "border-hover") ? `${c}--_pc-explicit-card-input-${s}:${i};` : c;
}, qS = (e, t) => {
	let n = e.trim();
	return VS(n), US(n, "selector keys"), HS(n), WS(n), n ? n.includes("&") ? n.replaceAll("&", t) : `:where(${t}) ${n}` : "";
}, JS = (e) => {
	let t = [], n = 0, r = 0, i = 0, a = null;
	for (let o = 0; o < e.length; o += 1) {
		let s = e[o], c = o > 0 ? e[o - 1] : "";
		a ? s === a && c !== "\\" && (a = null) : s === "\"" || s === "'" ? a = s : s === "[" ? r += 1 : s === "]" ? r = Math.max(0, r - 1) : s === "(" ? i += 1 : s === ")" ? i = Math.max(0, i - 1) : s === "," && r === 0 && i === 0 && (t.push(e.slice(n, o)), n = o + 1);
	}
	return t.push(e.slice(n)), t;
}, YS = (e, t) => JS(e).map((e) => qS(e, t)).filter(Boolean).join(","), XS = (e, t = {}) => {
	if (!e) return "";
	let n = t.scopeSelector ?? AS;
	WS(n);
	let r = [], i = t.themeTokenVersion === 2 || Object.values(e).some((e) => e && Ar(e) === 2) ? 2 : 1;
	for (let [a, o] of Object.entries(e)) {
		let e = YS(a, n);
		if (!e || !o) continue;
		let s = Object.fromEntries(Object.entries(o).filter((e) => typeof e[1] == "string" || typeof e[1] == "number")), c = Object.keys(s).some(Nr) ? Ir(s, t.scope, i) : s, l = Object.entries(c).map(([e, t]) => KS(e, t, Object.hasOwn(s, e) || Object.hasOwn(s, "--pc-color-input"), Object.hasOwn(s, e))).filter((e) => e !== null).join("");
		l && r.push(`${e}{${l}}`);
	}
	return r.join("\n");
}, ZS = ":root", QS = {
	...Object.fromEntries(Object.entries(Br).map(([e, t]) => [t.replace(/^pc-ui__/u, ""), t]).filter(([e]) => e !== "field")),
	input: Br.field,
	toggle: Br.field
}, $S = Object.keys(QS).sort((e, t) => t.length - e.length), eC = Fr.filter((e) => e !== "default"), tC = [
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
], nC = [...eC, ...tC], rC = RegExp(`^--pc-(color|space|size|radius|shadow|font|motion|opacity|z)-(${$S.join("|")})-(${nC.join("|")})-([a-z0-9]+(?:-[a-z0-9]+)*)\$`, "u"), iC = RegExp(`^--pc-(?:color|space|size|radius|shadow|font|motion|opacity|z)-(${$S.join("|")})(?:-[a-z0-9]+(?:-[a-z0-9]+)*)?\$`, "u"), aC = {
	"--pc-font-line-height-input": Br.field,
	"--pc-font-size-input": Br.field,
	"--pc-size-checkbox": Br.field
}, oC = (e) => typeof e == "string" ? e.trim() : "", sC = (e, t, n) => {
	let r = [`:where(${e}) .${t}[data-theme="${n}"]`, `:where(${e}) [data-theme="${n}"] .${t}:not([data-theme])`];
	return t === Br.field ? r.join(",") : [
		...r,
		`:where(${e}) .${t}[data-pc-variant="${n}"]`,
		`:where(${e}) [data-pc-variant="${n}"] .${t}:not([data-pc-variant])`
	].join(",");
}, cC = (e, t, n, r) => e === "color" && t === "input" && n === "danger" && r === "border" ? "--pc-color-input-invalid-border" : e === "color" && t === "input" && n === "danger" && r === "focus-ring" ? "--pc-color-input-invalid-focus-ring" : `--pc-${e}-${t}-${r}`, lC = (e, t = {}) => {
	let n = t.scopeSelector ?? ZS, r = /* @__PURE__ */ new Map();
	for (let t of Object.keys(e)) {
		let e = rC.exec(t);
		if (!e) continue;
		let [, i, a, o, s] = e, c = QS[a];
		if (!c) continue;
		let l = sC(n, c, o), u = cC(i, a, o, s), d = [`${u}:var(${t});`];
		i === "color" && a === "input" && d.push(`--_pc-explicit-input-${u.slice(17)}:var(${t});`), i === "color" && a === "panel" && s === "foreground" && d.push(`--pc-resolved-theme-foreground:var(${t});`, `--pc-color-foreground-muted:color-mix(in srgb,var(${t}) 75%,transparent 25%);`);
		let f = r.get(l) ?? [];
		f.push(...d), r.set(l, f);
	}
	return Array.from(r.entries()).map(([e, t]) => `${e}{${t.join("")}}`).join("\n");
}, uC = (e, t = {}) => {
	let n = t.scopeSelector ?? ZS, r = /* @__PURE__ */ new Map(), i = {};
	for (let [t, a] of Object.entries(e)) {
		if (typeof a != "string" && typeof a != "number" || rC.test(t)) continue;
		let e = iC.exec(t)?.[1], o = aC[t] ?? (e ? QS[e] : void 0);
		if (!o) continue;
		let s = KS(t, a, !1);
		if (!s) continue;
		t.startsWith("--pc-color-input-") && (i[`--_pc-explicit-input-${t.slice(17)}`] = String(a).trim());
		let c = `:where(${n}) .${o}`, l = r.get(c) ?? [];
		l.push(s), r.set(c, l);
	}
	let a = Object.entries(i).map(([e, t]) => `${e}:${t};`).join("");
	return {
		cssText: [...a ? [`:where(${n}){${a}}`] : [], ...Array.from(r.entries()).map(([e, t]) => `${e}{${t.join("")}}`)].join("\n"),
		inputOverrides: i
	};
}, dC = (e, t = {}) => {
	let n = {
		...jp(Rr(e ?? void 0), t),
		...jp(e, t)
	}, r = Ar({
		...n,
		themeTokenVersion: e?.themeTokenVersion
	});
	r === 1 && Mp(n, t.neutralTextFallback);
	let i = Ir(n, t.scope, r), a = DS(oC(t.cssUrlText), t.scopeSelector ?? ZS, t.scope, r), o = a.cssText;
	for (let e of Object.keys(i)) {
		let t = i[e];
		typeof t == "string" && /font.?family|^--pc-font-.*-family$/i.test(e) && Object.assign(i, { [e]: OS(t, a.fontFamilies) });
	}
	let s = Lr(n, r), { cssText: c, inputOverrides: l } = uC(Object.fromEntries(Object.keys(s).map((e) => [e, i[e]])), { scopeSelector: t.scopeSelector });
	return t.includeInlineInputOverrides && Object.assign(i, l), {
		variables: i,
		cssText: [
			o,
			c,
			lC(i, { scopeSelector: t.scopeSelector }),
			XS(e?.css, {
				scopeSelector: t.scopeSelector,
				scope: t.scope,
				themeTokenVersion: r
			})
		].filter(Boolean).join("\n"),
		brand: e ?? null
	};
}, fC = dC, pC = Qr(function({ label: e, variant: t = "primary", appearance: n = "solid", size: r = "md", fullWidth: i, className: a, ...o }, s) {
	let { variant: c, appearance: l } = It(t, n), u = wn(r, "md");
	return /* @__PURE__ */ Q("a", {
		"data-pc-ui": "",
		...o,
		ref: s,
		"data-theme": Yt(c),
		"data-pc-appearance": l,
		className: X(Hn, kr("button"), Mn(l), dr(u.base), ...Jn.map((e) => u[e] && xr(u[e], !1, e)), i && "w-full min-w-0 whitespace-normal [overflow-wrap:anywhere]", a),
		children: /* @__PURE__ */ Q("span", {
			"data-pc-ui": "",
			className: "relative z-[1] inline-flex items-center justify-center",
			children: e
		})
	});
}), mC = {
	xs: "[--pc-internal-prompt-inline-inset:var(--pc-resolved-space-inset-compact,0.5rem)] [--pc-internal-prompt-block-inset:var(--pc-internal-prompt-inline-inset)]",
	sm: "[--pc-internal-prompt-inline-inset:var(--pc-resolved-space-inset,0.75rem)] [--pc-internal-prompt-block-inset:var(--pc-resolved-space-inset-compact,0.5rem)]",
	md: "[--pc-internal-prompt-inline-inset:var(--pc-resolved-space-inset,0.75rem)] [--pc-internal-prompt-block-inset:var(--pc-internal-prompt-inline-inset)]",
	lg: "[--pc-internal-prompt-inline-inset:var(--pc-resolved-space-inset-spacious,1rem)] [--pc-internal-prompt-block-inset:var(--pc-resolved-space-inset,0.75rem)]",
	xl: "[--pc-internal-prompt-inline-inset:var(--pc-resolved-space-inset-spacious,1.25rem)] [--pc-internal-prompt-block-inset:var(--pc-internal-prompt-inline-inset)]"
}, hC = {
	xl: "lg",
	lg: "md",
	md: "sm",
	sm: "xs",
	xs: "xs"
}, gC = {
	xl: "text-lg",
	lg: "text-sm",
	md: "text-sm",
	sm: "text-sm",
	xs: "text-xs"
}, _C = {
	solid: "[background:var(--pc-color-interactive-prompt-background,var(--pc-internal-prompt-panel-background,var(--pc-resolved-theme-surface)))]",
	outline: "[background:var(--pc-color-interactive-prompt-background,var(--pc-internal-prompt-panel-background,var(--pc-resolved-theme-surface)))]",
	muted: "[background:var(--pc-color-interactive-prompt-background,var(--pc-internal-prompt-panel-background,var(--pc-resolved-context-muted-surface,var(--pc-color-depth-1))))]",
	ghost: "[background:var(--pc-color-interactive-prompt-background,transparent)]"
}, vC = {
	solid: "border-[var(--pc-color-interactive-prompt-border,var(--pc-internal-prompt-panel-border,var(--pc-resolved-context-surface-border,var(--pc-color-border-weakest))))]",
	outline: "border-[var(--pc-color-interactive-prompt-border,var(--pc-internal-prompt-panel-border,var(--pc-resolved-context-surface-border,var(--pc-color-border))))]",
	muted: "border-[var(--pc-color-interactive-prompt-border,var(--pc-internal-prompt-panel-border,transparent))]",
	ghost: "border-[var(--pc-color-interactive-prompt-border,var(--pc-internal-prompt-panel-border,transparent))]"
}, yC = "text-[var(--pc-color-interactive-prompt-foreground,var(--pc-internal-prompt-panel-foreground,var(--pc-resolved-theme-foreground)))]", bC = "text-[var(--pc-color-interactive-prompt-muted-foreground,var(--pc-resolved-context-tinted-foreground,var(--pc-color-foreground-muted)))]", xC = "border-[var(--pc-color-interactive-prompt-border,var(--pc-internal-prompt-panel-border,var(--pc-resolved-context-surface-border,var(--pc-color-border))))]", SC = Y("pc-ui__panel", "[--pc-internal-prompt-panel-background:var(--pc-color-panel-background)]", "data-[pc-appearance=muted]:[--pc-internal-prompt-panel-background:var(--pc-color-panel-background-muted,var(--pc-color-panel-background,var(--pc-resolved-context-muted-surface)))]", "[--pc-internal-prompt-panel-border:var(--pc-color-panel-border)]", "[--pc-internal-prompt-panel-foreground:var(--pc-color-panel-foreground)]", "font-[family-name:var(--pc-font-panel-family,inherit)] tracking-[var(--pc-font-panel-letter-spacing,normal)] font-[number:var(--pc-font-panel-weight,400)]"), CC = "M32 31C23 36 13 44 5 48Q2.5 50 5 52C13 56 23 64 32 69", wC = "leading-[var(--pc-font-panel-line-height,1.25rem)]";
function TC({ className: e, title: t, titleText: n, messageId: r, body: i, meta: a, icon: o, graphicSize: s = "sm", iconSlotClassName: c, trailingVisual: l, footer: u, actions: d = [], actionsOffsetClassName: f, compact: p = !1, tone: m = "neutral", colourContext: h, appearance: g = "solid", size: _ = "lg", notification: v }) {
	let y = ii(), b = p ? hC[_] : _, x = Array.from((typeof t == "string" ? t : n ?? "").trim()).length > 16 ? hC[b] : b, S = d.length > 0, C = !!o, w = C && s === "lg", T = v?.variant ?? (m === "default" ? "neutral" : m), E = m === "primary" || m === "secondary" ? `${m}-tinted` : T, D = h ?? E, O = m === "danger" ? "alert" : "status", k = !v && m === "danger" ? "text-[var(--pc-color-interactive-prompt-foreground,var(--pc-color-destructive-ink))]" : yC, A = m === "danger" ? "text-[var(--pc-color-interactive-prompt-muted-foreground,var(--pc-color-destructive-ink))]" : bC, j = v ? "pc-notification-inset" : Y("px-[var(--pc-internal-prompt-inline-inset)] py-[var(--pc-internal-prompt-block-inset)]", mC[b]);
	return /* @__PURE__ */ Q("div", {
		"data-pc-ui": "",
		"data-interactive-prompt": v ? void 0 : "true",
		"data-theme": v ? void 0 : D,
		"data-compact": p ? "true" : void 0,
		className: X("@container/interactive-prompt w-full min-w-0 max-w-full", e),
		children: /* @__PURE__ */ $("section", {
			"data-pc-ui": "",
			"data-slot": v ? "notification-shell" : "interactive-prompt-shell",
			"data-pc-variant": T,
			"aria-labelledby": t ? `${y}-title` : void 0,
			className: Y("relative", kr("interactivePrompt")),
			children: [!v && g !== "ghost" && /* @__PURE__ */ $("svg", {
				"data-pc-ui": "",
				"data-slot": "interactive-prompt-tail",
				"aria-hidden": "true",
				viewBox: "0 0 32 100",
				preserveAspectRatio: "none",
				className: "pointer-events-none absolute -start-2 top-1/2 z-[2] hidden h-6 w-2 -translate-y-1/2 overflow-visible text-[var(--pc-color-interactive-prompt-background,var(--pc-resolved-theme-surface))] rtl:scale-x-[-1]",
				children: [
					/* @__PURE__ */ Q("path", {
						"data-pc-ui": "",
						"data-slot": "interactive-prompt-tail-fill",
						fill: "currentColor",
						d: `${CC}Z`
					}),
					/* @__PURE__ */ Q("path", {
						"data-pc-ui": "",
						"data-slot": "interactive-prompt-tail-seam-fill",
						fill: "currentColor",
						d: "M30 29H35V71H30Z"
					}),
					/* @__PURE__ */ Q("path", {
						"data-pc-ui": "",
						"data-slot": "interactive-prompt-tail-border",
						fill: "none",
						stroke: "var(--pc-color-interactive-prompt-border,currentColor)",
						strokeWidth: "2",
						strokeLinecap: "butt",
						strokeLinejoin: "round",
						d: CC
					})
				]
			}), /* @__PURE__ */ Q($a, {
				"data-slot": v ? "notification-card" : "interactive-prompt-card",
				"data-theme": v?.variant,
				variant: "surface",
				appearance: g,
				size: "flush",
				className: X("relative w-full min-w-0 max-w-full rounded-[var(--pc-radius-panel,var(--pc-radius-3xl))] border text-sm", v ? SC : "text-start", "outline outline-1 outline-offset-0 outline-[var(--pc-color-interactive-prompt-outline,transparent)]", _C[g], v && g === "muted" ? xC : vC[g], k),
				children: /* @__PURE__ */ $("div", {
					"data-pc-ui": "",
					"data-graphic-layout": w ? "list" : void 0,
					className: X("w-full min-w-0 max-w-full", w ? Y(wi({ size: "sm" }), "grid grid-cols-[var(--pc-internal-prompt-media-width)_minmax(0,1fr)] gap-y-3 border-0", "[--pc-internal-prompt-media-width:var(--pc-size-logo-mark-surface-width,var(--pc-size-logo-mark-width,2.25rem))]", "[--pc-internal-prompt-media-height:var(--pc-size-logo-mark-surface-height,var(--pc-size-logo-mark-height,2.25rem))]") : j, k),
					children: [/* @__PURE__ */ Q("div", {
						"data-pc-ui": "",
						id: r,
						role: v ? void 0 : O,
						"aria-atomic": !v || void 0,
						className: w ? "col-span-full min-w-0 [column-gap:inherit]" : void 0,
						children: /* @__PURE__ */ Q(Oo, {
							as: "div",
							container: !1,
							flush: !0,
							size: "sm",
							appearance: "ghost",
							className: Y("[--pc-color-toolbar-foreground:var(--pc-color-interactive-prompt-foreground,var(--pc-resolved-theme-foreground))] [--pc-color-toolbar-muted-foreground:var(--pc-color-interactive-prompt-muted-foreground,var(--pc-resolved-context-tinted-foreground,var(--pc-color-foreground-muted)))]", w && "gap-x-[inherit] [&>[data-slot=toolbar-layout]]:gap-x-[inherit]"),
							leadingClassName: w ? "items-center gap-x-[inherit]" : "gap-2.5 items-start",
							leadingVisual: o,
							leadingVisualClassName: X(w ? Y("h-[var(--pc-internal-prompt-media-height)] w-[var(--pc-internal-prompt-media-width)]", "[&>img]:h-[var(--pc-size-logo-mark-surface-image,85%)] [&>img]:w-[var(--pc-size-logo-mark-surface-image,85%)]", "[&>svg]:h-[var(--pc-size-logo-mark-surface-image,85%)] [&>svg]:w-[var(--pc-size-logo-mark-surface-image,85%)]") : "mt-0.5 h-4 w-4 self-start", k, c),
							leadingContentClassName: "gap-0.5",
							headline: t,
							headlineId: `${y}-title`,
							headlineClassName: X(gC[x], "font-medium leading-5 tracking-normal break-words text-pretty", k),
							subheader: i,
							subheaderClassName: Y("break-words text-pretty", v ? Y(to(b), wC, k) : Y("max-w-[60ch] text-sm leading-6", A)),
							secondaryActions: a ? /* @__PURE__ */ Q("div", {
								"data-pc-ui": "",
								className: "flex min-w-0 flex-wrap items-center gap-2 [&_a]:underline [&_a]:underline-offset-2",
								children: a
							}) : void 0,
							actions: l,
							actionsAlign: "start"
						})
					}), (S || u) && /* @__PURE__ */ $("div", {
						"data-pc-ui": "",
						"data-slot": "interactive-prompt-actions",
						className: X("min-w-0", w ? "col-start-2" : "mt-3", C && !w && "ms-6.5", C && f),
						children: [u && /* @__PURE__ */ Q("div", {
							"data-pc-ui": "",
							"data-slot": "interactive-prompt-footer",
							className: S ? "pb-3" : void 0,
							children: u
						}), S && /* @__PURE__ */ Q("div", {
							"data-pc-ui": "",
							"data-context-controls": "",
							className: "flex min-w-0 flex-wrap items-center gap-2",
							children: d.map((e) => /* @__PURE__ */ Q(yn, {
								type: "button",
								label: e.label,
								onClick: e.onClick,
								disabled: e.disabled,
								variant: e.variant ?? "default",
								"data-context-control": !e.variant || e.variant === "default" || e.variant === "neutral" || e.variant === "secondary" ? "" : void 0,
								appearance: e.appearance,
								size: "xs",
								leadingIcon: e.leadingIcon,
								trailingIcon: e.trailingIcon
							}, e.id))
						})]
					})]
				})
			})]
		})
	});
}
Xr("default"), Xr({
	variant: "outline",
	spacing: 0
});
// ../cashier-ui/src/PaymentTypeLogo.tsx
var EC = (e) => e === "grid" ? "grid" : "list", DC = {
	paymentTypeLogo: "[--pc-color-logo-mark-surface-background:var(--pc-color-payment-type-logo-background,var(--pc-color-logo-mark-background,transparent))] [--pc-color-logo-mark-surface-foreground:var(--pc-color-payment-type-logo-foreground,var(--pc-color-logo-mark-foreground,var(--pc-resolved-theme-foreground)))] [--pc-color-logo-mark-surface-border:var(--pc-color-payment-type-logo-border,var(--pc-color-logo-mark-border,transparent))] [--pc-opacity-logo-mark-surface-image:var(--pc-opacity-payment-type-logo-image,var(--pc-opacity-logo-mark-image,1))] [--pc-size-logo-mark-surface-image:var(--pc-size-payment-type-logo-image,var(--pc-size-logo-mark-image,85%))] [--pc-radius-logo-mark-surface:var(--pc-radius-payment-type-logo,var(--pc-radius-logo-mark,var(--pc-radius-lg)))] [--pc-size-logo-mark-surface-border-width:var(--pc-size-payment-type-logo-border-width,var(--pc-size-logo-mark-border-width,1px))]",
	bonusLogo: "[--pc-color-logo-mark-surface-background:var(--pc-color-bonus-logo-background,var(--pc-color-logo-mark-background,transparent))] [--pc-color-logo-mark-surface-foreground:var(--pc-color-bonus-logo-foreground,var(--pc-color-logo-mark-foreground,var(--pc-resolved-theme-foreground)))] [--pc-color-logo-mark-surface-border:var(--pc-color-bonus-logo-border,var(--pc-color-logo-mark-border,transparent))] [--pc-opacity-logo-mark-surface-image:var(--pc-opacity-bonus-logo-image,var(--pc-opacity-logo-mark-image,1))] [--pc-size-logo-mark-surface-image:var(--pc-size-bonus-logo-image,var(--pc-size-logo-mark-image,85%))] [--pc-radius-logo-mark-surface:var(--pc-radius-bonus-logo,var(--pc-radius-logo-mark,var(--pc-radius-lg)))] [--pc-size-logo-mark-surface-border-width:var(--pc-size-bonus-logo-border-width,var(--pc-size-logo-mark-border-width,1px))]"
}, OC = {
	paymentTypeLogo: {
		list: "[--pc-size-logo-mark-surface-width:var(--pc-size-payment-type-logo-width,var(--pc-size-logo-mark-width,2.25rem))] [--pc-size-logo-mark-surface-height:var(--pc-size-payment-type-logo-height,var(--pc-size-logo-mark-height,2.25rem))]",
		grid: "[--pc-size-logo-mark-surface-width:var(--pc-size-payment-type-logo-width,var(--pc-size-logo-mark-width,100%))] [--pc-size-logo-mark-surface-height:var(--pc-size-payment-type-logo-height,var(--pc-size-logo-mark-height,42%))]"
	},
	bonusLogo: {
		list: "[--pc-size-logo-mark-surface-width:var(--pc-size-bonus-logo-width,var(--pc-size-logo-mark-width,2.25rem))] [--pc-size-logo-mark-surface-height:var(--pc-size-bonus-logo-height,var(--pc-size-logo-mark-height,2.25rem))]",
		grid: "[--pc-size-logo-mark-surface-width:var(--pc-size-bonus-logo-width,var(--pc-size-logo-mark-width,100%))] [--pc-size-logo-mark-surface-height:var(--pc-size-bonus-logo-height,var(--pc-size-logo-mark-height,42%))]"
	}
}, kC = (e = "paymentTypeLogo", t = "list") => [DC[e], OC[e][t]].join(" ");
function AC({ id: e, logo: t, alt: n, seed: r, className: i, contentClassName: a, rootAttributes: o, surface: s = "paymentTypeLogo", tone: c, listStyle: l, compact: u = !1, balanceLogo: d = !0, stuck: f = !1, content: p }) {
	let m = EC(l);
	return /* @__PURE__ */ Q(ss, {
		id: e,
		logo: t,
		alt: n,
		seed: r,
		className: [
			kr(s),
			kC(s, m),
			i
		].filter(Boolean).join(" "),
		contentClassName: a,
		rootAttributes: o,
		tone: c,
		layout: m,
		compact: u,
		balanceLogo: d,
		stuck: f,
		stablePresentation: !0,
		content: p
	});
}
// ../cashier-ui/src/InteractivePromptView.tsx
var jC = {
	dismiss: "secondary",
	accept: "primary"
};
function MC({ className: e, graphicSize: t, notification: n, ...r }) {
	let i = t ?? (n && !r.actions?.length ? "sm" : "lg");
	return /* @__PURE__ */ Q(TC, {
		...r,
		notification: n,
		graphicSize: i,
		className: Y(i === "lg" && !!r.icon && kC(), e)
	});
}
// ../cashier-ui/src/PaymentNotificationView.tsx
var NC = ei(() => import("./markdown-Gk2CLRkm.js").then((e) => e.t)), PC = "[&_:is(p,li)]:text-[length:var(--pc-font-payment-notification-size,0.875rem)] [&_:is(p,li)]:leading-[var(--pc-font-payment-notification-line-height,1.25rem)]";
function FC({ message: e, remarkPlugins: t, variant: n, role: r, icon: i, graphicSize: a, rootAttributes: o }) {
	return /* @__PURE__ */ Q("div", {
		"data-pc-ui": "",
		...o,
		role: r,
		children: /* @__PURE__ */ Q(MC, {
			notification: { variant: n },
			size: "md",
			icon: i,
			graphicSize: a,
			body: /* @__PURE__ */ Q(Jr, {
				fallback: /* @__PURE__ */ Q("p", {
					"data-pc-ui": "",
					"data-slot": "payment-notification-loading",
					"aria-busy": "true",
					children: e
				}),
				children: /* @__PURE__ */ Q(NC, {
					autolinkLiterals: !1,
					content: e,
					remarkPlugins: t,
					className: `${PC} [&_:is(p,li)]:text-inherit`
				})
			})
		})
	});
}
// ../ui/src/lib/cashierLivePreviewTheme.ts
var IC = "pc-ui__cashier-live-preview", LC = `.${IC}`, RC = (e, t = {}) => {
	let { variables: n, cssText: r } = dC(e, {
		scopeSelector: t.scopeSelector ?? LC,
		cssUrlText: t.cssUrlText,
		includeInlineInputOverrides: !0,
		scope: "cashier",
		neutralTextFallback: "reference"
	});
	return {
		variables: n,
		cssText: r
	};
};
// ../ui/src/lib/previewScope.ts
function zC() {
	let e = `preview-${ii().replace(/[^a-zA-Z0-9_-]/g, "")}`, [t, n] = ci(null);
	return {
		id: e,
		container: t,
		setContainer: n,
		scopeSelector: `[data-pc-preview-instance="${e}"]`
	};
}
export { Xa as $, al as A, ji as At, pc as B, Pu as C, Ti as Ct, Vl as D, Fi as Dt, Mu as E, Mi as Et, Vc as F, os as G, Ys as H, Bc as I, lo as J, is as K, zc as L, $c as M, Si as Mt, Kc as N, hi as Nt, fl as O, Di as Ot, Hc as P, mi as Pt, Ka as Q, wc as R, Gd as S, Li as St, Nu as T, Ai as Tt, ss as U, uc as V, as as W, oo as X, ao as Y, $a as Z, xp as _, ea as _t, FC as a, za as at, Wf as b, Ui as bt, AC as c, Oa as ct, fC as d, Ta as dt, Za as et, kS as f, va as ft, Sp as g, ta as gt, Jx as h, ca as ht, PC as i, Ja as it, il as j, Ci as jt, ll as k, Pi as kt, kC as l, Ea as lt, hS as m, wa as mt, IC as n, Qa as nt, MC as o, Aa as ot, TS as p, _a as pt, go as q, RC as r, qa as rt, jC as s, ka as st, zC as t, Ya as tt, pC as u, Da as ut, mp as v, Wi as vt, Fu as w, Ni as wt, $d as x, Ri as xt, qf as y, Gi as yt, xc as z };
