/* CASHIER_CORE_CRYPTO_SELECT=0 */
import { $ as e, At as t, Dt as n, Ft as r, G as i, H as a, It as o, L as s, Lt as c, N as l, Nt as u, Ot as d, P as f, R as p, Rt as m, Ut as h, Vt as g, W as _, kt as v, q as y, tt as b, vt as x, wt as S, yt as C } from "./purchase-i0xtX9tk.js";
import { CashierLayoutListType as w, CashierMethods as T } from "./types/CashierConfig.js";
import "./defaults-Dz0nBIDQ.js";
import { $r as E, $t as D, An as ee, Ar as te, At as O, C as ne, Cn as re, Cr as ie, Dr as k, Dt as A, E as j, En as M, Er as N, F as P, Fn as F, Gn as ae, I, In as L, It as oe, K as R, Kn as z, Kt as se, L as ce, Lt as le, Mn as ue, Mr as de, N as fe, On as pe, Or as me, Ot as B, Pn as he, Pt as ge, S as _e, Sr as ve, T as ye, Tr as be, Tt as xe, Un as Se, Vn as Ce, Vt as we, Xr as Te, Yn as Ee, Zt as et, _n as tt, _r as nt, _t as rt, a as it, ai as at, an as ot, at as st, br as ct, c as lt, cn as ut, dn as dt, dr as ft, en as pt, et as mt, fr as ht, gi as V, gn as gt, gt as _t, hi as vt, hr as yt, ht as bt, i as xt, ii as St, it as Ct, jr as wt, jt as Tt, kn as Et, kr as en, kt as tn, ln as nn, lt as rn, mr as an, mt as on, n as sn, nt as cn, o as ln, oi as un, on as dn, ot as H, pr as fn, q as pn, qt as mn, rn as hn, rt as gn, s as _n, sn as vn, tn as yn, un as U, vn as bn, vr as xn, vt as Sn, wn as Cn, wt as wn, xr as Tn, y as W, yn as En, yr as er, zn as tr } from "./usePaymentSelection-BACuRrvV.js";
import { En as nr, Ft as rr, Gt as ir, Ht as ar, It as or, Tt as sr, Ut as cr, _t as lr, an as ur, ct as dr, in as fr, rt as pr, sn as mr, tn as hr } from "./scrollable-DjWVZ4ir.js";
import { t as gr } from "./Markdown-xvcx2D7k.js";
import { T as _r, Y as vr, a as yr, d as br, f as xr, g as Sr, s as Cr } from "./CircularProgress-BJWBFhh_.js";
import { Ai as wr, C as Tr, Dr as Er, _t as ei, i as ti, j as G, ki as K, x as ni } from "./useCopyToClipboard-DPzertaA.js";
import { O as ri, d as ii, i as ai, l as oi, p as si, r as ci, s as li, u as ui } from "./previewScope-CcxctrpR.js";
import { C as di, D as fi, E as pi, O as mi, S as hi, _ as gi, a as _i, b as vi, c as yi, d as bi, f as xi, g as Si, h as Ci, k as wi, l as Ti, m as Ei, n as ea, o as ta, p as na, r as ra, s as ia, t as aa, u as oa, w as sa, x as ca, y as la } from "./PaymentAccordionView-DPOXDEhv.js";
import { t as ua } from "./Select-TolCNDqJ.js";
import { c as da, h as fa, p as pa } from "./uiTheme-BvYnAb1f.js";
import { t as ma } from "./Input-CggXt1nW.js";
import { a as ha, c as ga, d as _a, f as va, i as ya, l as ba, m as xa, p as Sa, r as Ca, s as wa, t as Ta, u as Ea } from "./formik-DTwTMXEj.js";
import { a as eo, i as to, n as no, o as ro, r as io, s as ao } from "./brandTheme-B18gfmGG.js";
import * as oo from "react";
import { Children as so, createContext as co, startTransition as lo, useCallback as q, useContext as uo, useEffect as J, useId as fo, useLayoutEffect as po, useMemo as Y, useReducer as mo, useRef as X, useState as Z, useSyncExternalStore as ho } from "react";
import { Fragment as go, jsx as Q, jsxs as $ } from "react/jsx-runtime";
// ../cashier-core/src/fields/paymentFieldReconciliation.ts
var _o = (e, t) => k(fn(ht(xn(e, t), t), t), ct(e, t), me(e, t)), vo = /* @__PURE__ */ new Set([
	"text",
	"email",
	"tel",
	"number",
	"password",
	"select",
	"checkbox",
	"display",
	"qrcode"
]), yo = /* @__PURE__ */ new Set([
	"pan",
	"expiryDate",
	"csc",
	"token",
	"securityCode"
]), bo = (e) => e?.method === "payin" && e.type === "crypto" && e.service === "select" && !ft(e) && (!("hfFields" in e) || e.hfFields === void 0 || Array.isArray(e.hfFields) && e.hfFields.length === 0) && (e.fields ?? []).every((e) => vo.has(e.type ?? "text") && (!e.id || !yo.has(e.id))), xo = (e) => {
	try {
		fetch(e, {
			method: "POST",
			mode: "no-cors",
			keepalive: !0
		}).catch(() => void 0);
	} catch {}
}, So = ({ renderMode: e, hideAmountField: t = !1, lockAmount: n = !1, fields: r }) => e !== "form" || t || n ? !1 : (r ?? []).some((e) => e.id === "amount"), Co = ({ values: e, amountValueOverride: t, initialAmount: n, shouldHideAmountField: r, hasAmountField: i, lockAmount: a = !1 }) => {
	if (!i) {
		if (!Object.hasOwn(e, "amount")) return e;
		let { amount: t, ...n } = e;
		return n;
	}
	let o = a ? n : t ?? (r ? n : void 0);
	return o === void 0 || e.amount === o ? e : {
		...e,
		amount: o
	};
}, wo = [
	{
		code: "04",
		width: 600,
		height: 400
	},
	{
		code: "03",
		width: 500,
		height: 600
	},
	{
		code: "02",
		width: 390,
		height: 400
	},
	{
		code: "01",
		width: 250,
		height: 400
	}
], To = (e) => typeof e == "number" && Number.isFinite(e) && e > 0 ? String(Math.trunc(e)) : void 0, Eo = (e) => {
	if (!e) return [];
	let t = [], n = /* @__PURE__ */ new Set();
	for (let r of e) {
		let e = r.trim();
		e && !n.has(e) && (n.add(e), t.push(e));
	}
	return t;
}, es = () => {
	if (typeof navigator > "u") return;
	let { language: e } = navigator;
	return e?.trim() || Eo(Array.isArray(navigator.languages) ? navigator.languages : [])[0];
}, ts = () => {
	if (typeof navigator > "u") return;
	let e = Eo(Array.isArray(navigator.languages) ? navigator.languages : []);
	if (e.length > 0) return e;
	let { language: t } = navigator, n = t?.trim();
	return n ? [n] : void 0;
}, ns = (e) => typeof e == "number" && Number.isFinite(e) ? String(Math.trunc(e)) : void 0, rs = (e, t) => wo.find(({ width: n, height: r }) => e >= n && t >= r)?.code ?? "05", is = () => {
	if (typeof window > "u" || typeof navigator > "u") return;
	let { screen: e, innerWidth: t, innerHeight: n } = window, r = t || e.width || 0, i = n || e.height || 0, a = To(e.colorDepth), o = ns(e.height), s = ns(e.width), c = ts(), l = es(), u = String((/* @__PURE__ */ new Date()).getTimezoneOffset()), d = {
		browserJavascriptEnabled: !0,
		challengeWindowSize: rs(r, i)
	};
	a && (d.browserColorDepth = a), c?.length && (d.browserAcceptLanguage = c), d.browserJavaEnabled = !1, l && (d.browserLanguage = l), o && (d.browserScreenHeight = o), s && (d.browserScreenWidth = s), u && (d.browserTZ = u);
	let f = navigator.userAgent || void 0;
	return f && (d.browserUserAgent = f), d;
}, as = () => {
	if (typeof window < "u" && Object.hasOwn(window, "nSureSDK")) try {
		let e = window.nSureSDK?.getDeviceId?.();
		return e instanceof Promise && e.catch(() => void 0), typeof e == "string" && e.trim() !== "" ? e : void 0;
	} catch {}
}, os = 2048, ss = 256, cs = 65536, ls = "coinflowDeviceId", us = new TextEncoder(), ds = (e) => typeof e == "string" && /^[a-zA-Z0-9_-]{1,128}(?![\s\S])/.test(e) && e !== "prototype" && !Object.hasOwn(Object.prototype, e), fs = /* @__PURE__ */ new Set([
	"pan",
	"expiryDate",
	"csc",
	"securityCode",
	"token",
	"transactionToken",
	"walletToken"
]), ps = (e, t) => {
	if (ds(t) && e && typeof e == "object" && !Array.isArray(e)) return Object.getOwnPropertyDescriptor(e, t)?.value;
}, ms = (e, t) => {
	if (typeof e != "string" || e.length > os * 2 || !e.trim()) return !1;
	let n = 0;
	for (let r of e) {
		if ((n += 1) > os) return !1;
		if (t === ls) {
			let e = r.charCodeAt(0);
			if (e < 32 && e !== 9 || e === 127) return !1;
		}
	}
	return !0;
}, hs = /* @__PURE__ */ RegExp("^(\\d{4})-(\\d{2})-(\\d{2})T(\\d{2}):(\\d{2}):(\\d{2})(?:\\.\\d+)?(?:Z|[+-]\\d{2}:\\d{2})$"), gs = (e) => {
	if (typeof e != "string" || e.length > 64 || e.trim() !== e) return !1;
	let t = hs.exec(e);
	if (!t) return !1;
	let [, n, r, i, a, o, s] = t.map(Number), c = new Date(Date.UTC(n, r - 1, i));
	return c.getUTCFullYear() === n && c.getUTCMonth() === r - 1 && c.getUTCDate() === i && a < 24 && o < 60 && s < 60 && Date.parse(e) > Date.now();
}, _s = (e, { input: t, hostContext: n }, r) => {
	if (n) {
		try {
			let r = ps(e, n.key);
			if (r === void 0) return;
			let i = ps(r, n.valueField);
			if (ms(i, t) && (n.expiresAtField === void 0 || gs(ps(r, n.expiresAtField)))) return i;
		} catch {}
		x.warn(r, "[Cashier] Ignored unusable merchant browser risk context");
	}
}, vs = ({ id: e, input: t, collect: n }) => {
	if (e === "coinflow" && t === ls && n?.global === "nSureSDK" && n.method === "getDeviceId" && (n.await === !1 || n.await === void 0) && n.path === void 0) {
		let e = as();
		if (ms(e, t)) return e;
	}
}, ys = {
	id: "coinflow",
	appliesTo: [{
		type: "card",
		method: "payin"
	}],
	input: ls,
	hostContext: {
		key: "coinflow",
		valueField: "deviceId",
		expiresAtField: "expiresAt"
	},
	collect: {
		global: "nSureSDK",
		method: "getDeviceId"
	},
	timeoutMs: 1e3
}, bs = (e, { type: t, method: n, collectors: r, hostRiskContext: i, transportInput: a, debug: o }) => {
	if (!t || !n) return e;
	let s = t.toLowerCase(), c = n.toLowerCase(), l = (Array.isArray(r) ? r : []).filter((e) => Array.isArray(e?.appliesTo) && e.appliesTo.some((e) => e?.type === s && e.method === c));
	if (s === "card" && c === "payin" && !l.some((e) => e.id === ys.id || e.input === ls) && l.push(ys), !l.length) return e;
	let u = e.input;
	if (u !== void 0 && (!u || typeof u != "object" || Array.isArray(u))) return e;
	let d = {
		...e.input,
		...a
	}, f = Object.entries(d), p = ss - f.length;
	if (p <= 0) return e;
	let m = cs;
	for (let [t, n] of f) if (typeof n != "string" || (m -= us.encode(t).byteLength + us.encode(n).byteLength) <= 0) return e;
	let h = {}, g = /* @__PURE__ */ new Set();
	for (let e of l) {
		let t = e.input;
		if (!ds(t) || fs.has(t) || Object.hasOwn(d, t) || g.has(t)) continue;
		g.add(t);
		let n = us.encode(t).byteLength;
		if (n >= m) continue;
		let r = _s(i, e, o) ?? vs(e);
		if (r === void 0) {
			e !== ys && e.collect && x.warn(o, "[Cashier] Browser risk collector produced no usable signal");
			continue;
		}
		let a = n + us.encode(r).byteLength;
		if (!(a > m) && (h[t] = r, m -= a, --p === 0 || m === 0)) break;
	}
	return Object.keys(h).length ? {
		...e,
		input: {
			...e.input,
			...h
		}
	} : e;
}, xs = (e, t) => e?.toLowerCase() === "card" && t?.toLowerCase() === "payin", Ss = (e, t) => {
	if (xs(e, t)) return is();
}, Cs = (e, t) => {
	if (e) try {
		return JSON.parse(e);
	} catch (e) {
		x.error(t, "[Cashier] Failed to parse override payload", e);
	}
}, ws = async (e, t, n) => {
	if (!n) return e;
	let r = await t(en(e.saveAccount));
	return {
		...e,
		...r
	};
}, Ts = async (e, t, n) => {
	let { amount: r, merchantRequestId: i, ...a } = e;
	return ec(e, await ws(a, t, n));
}, Es = (e) => {
	let { amount: t, merchantRequestId: n, ...r } = e;
	return ec(e, r);
}, ec = (e, t) => {
	let { amount: n, merchantRequestId: r } = e, i = { ...t };
	return Object.prototype.hasOwnProperty.call(e, "amount") && (i.amount = n), Object.prototype.hasOwnProperty.call(e, "merchantRequestId") && (i.merchantRequestId = r), i;
}, tc = (e) => {
	let { values: t, merchantId: n, userId: r, sessionId: i, accountId: a, currency: o, service: s, bonusCode: c, locales: l, extra: d, returnUrl: f, method: p, type: m, debug: h, overrideRaw: g, hasAmountField: _ } = e, { amount: v, merchantRequestId: y, ...b } = t, x = {
		merchantId: n,
		userId: r,
		sessionId: i,
		..._ ? { amount: te(v) } : {},
		accountId: a,
		currency: o,
		service: u(s) ?? void 0,
		input: wt(b)
	}, S = u(c);
	S && (x.bonusCode = S), l?.length && (x.locales = l), d && Object.keys(d).length > 0 && (x.extra = d);
	let C = u(f);
	C && (x.returnUrl = C);
	let w = u(y);
	w && (x.merchantRequestId = w);
	let T = Ss(m, p);
	T && (x.threeds = T);
	let E = Cs(g, h);
	if (E && Object.assign(x, E), _) {
		let e = nt(te(x.amount));
		if (!e.isValid) throw Error("error.presentation_intent_invalid_input");
		x.amount = e.amount;
	} else delete x.amount;
	return x;
}, nc = {
	error: sr.error,
	helper: sr.helper,
	darkErrorTone: lr.message.darkErrorTone,
	darkHelperTone: lr.message.darkHelperTone
}, rc = (e) => e != null && typeof e != "boolean", ic = "input:not([disabled]):not([type=\"hidden\"]),textarea:not([disabled]),select:not([disabled]),button:not([disabled]),[tabindex]:not([tabindex=\"-1\"]),[contenteditable=\"true\"]", ac = (e) => e ? Array.from(e.querySelectorAll(ic)).filter((e) => e.getAttribute("aria-disabled") !== "true") : [], oc = ({ clientX: e, clientY: t }, n) => {
	let r = Math.min(Math.max(e, n.left), n.right), i = Math.min(Math.max(t, n.top), n.bottom), a = e - r, o = t - i;
	return a * a + o * o;
}, sc = (e, t) => e.reduce((e, n) => {
	let r = oc(t, n.getBoundingClientRect());
	return r < e.distance ? {
		control: n,
		distance: r
	} : e;
}, {
	control: void 0,
	distance: 1e400
}).control, cc = ({ label: e, children: t, helperText: n, error: r, disabled: i = !1, readOnly: a = !1, required: o = !1, hideChildLabels: s = !0, reserveMessageSpace: c = !0, reserveChildMessageSpace: l = !1, suppressChildMessages: u = !0, className: d, shellClassName: f, itemClassName: p, labelClassName: m, messageClassName: h, helperClassName: g, errorClassName: _, id: v, dataTheme: y }) => {
	let b = fo(), x = v ?? b, S = `${x}-label`, C = `${x}-message`, w = X(null), T = !!r, E = so.toArray(t).filter(rc), D = q(() => {
		if (i) return;
		let e = ac(w.current).at(0);
		e && e.focus();
	}, [i]), ee = q((e) => {
		if (i || e.button !== 0 || (e.target instanceof Element ? e.target : null)?.closest(ic)) return;
		let t = sc(ac(e.currentTarget), {
			clientX: e.clientX,
			clientY: e.clientY
		});
		t && (e.preventDefault(), t.focus());
	}, [i]), te = wr(hr, T ? ar : cr, "flex w-full min-w-0 items-stretch px-[var(--pc-space-input-padding-x,0.875rem)]", i ? "opacity-60" : void 0, f), O = wr(rr, or, T ? ir : void 0, m), ne = /* @__PURE__ */ Q("div", {
		"data-pc-ui": "",
		"aria-describedby": r || n ? C : void 0,
		"aria-disabled": i || void 0,
		"aria-labelledby": S,
		className: te,
		"data-disabled": Tr(i),
		"data-invalid": Tr(T),
		"data-readonly": Tr(a),
		"data-slot": "field-group-shell",
		onMouseDown: ee,
		ref: w,
		role: "group",
		children: /* @__PURE__ */ Q(mr, {
			hideLabel: s,
			children: /* @__PURE__ */ Q(ur, {
				reserveChildMessageSpace: l,
				suppressChildMessages: u,
				children: E.map((e, t) => /* @__PURE__ */ Q("div", {
					"data-pc-ui": "",
					className: wr("flex min-w-0 flex-1 items-stretch", t > 0 ? "ms-[var(--pc-space-input-group-gap,0.5rem)] [box-shadow:inset_1px_0_var(--pc-color-input-divider,transparent)] rtl:[box-shadow:inset_-1px_0_var(--pc-color-input-divider,transparent)]" : void 0, p),
					"data-slot": "field-group-item",
					children: e
				}, t))
			})
		})
	});
	return /* @__PURE__ */ Q("div", {
		"data-pc-ui": "",
		className: wr("flex flex-col", d),
		"data-slot": "field-group",
		"data-theme": y,
		children: /* @__PURE__ */ $(dr, {
			baseClassName: "flex flex-col",
			dataTheme: y,
			error: r,
			helper: n,
			messageClassName: h,
			helperClassName: g,
			errorClassName: _,
			messageId: C,
			reserveSpace: c,
			styles: nc,
			children: [/* @__PURE__ */ Q("span", {
				"data-pc-ui": "",
				className: O,
				"data-required": Tr(o),
				"data-slot": "field-group-label",
				id: S,
				onClick: D,
				children: e
			}), ne]
		})
	});
};
fr(cc);
// ../cashier-ui/src/PaymentSelectionList.tsx
function lc({ children: e, id: t, className: n, rootAttributes: r, contentClassName: i, contentAttributes: a, contentStyle: o, listStyle: s, compact: c, stacked: l = !1, inDrawer: u = !1 }) {
	let d = l || c || s !== "grid";
	return /* @__PURE__ */ Q("div", {
		"data-pc-ui": "",
		...r,
		id: t,
		className: K("pc-geometry", r?.className, n),
		children: /* @__PURE__ */ Q(ri, {
			...a,
			role: "presentation",
			className: K(u ? "gap-y-[var(--pc-resolved-space-stack-gap,1rem)]" : "gap-y-[var(--pc-resolved-space-stack-gap-compact,0.5rem)]", d ? "grid grid-cols-1" : "grid grid-cols-2 gap-x-[var(--pc-resolved-space-inline-gap,1rem)] @xl:grid-cols-3 @3xl:grid-cols-4", a?.className, i),
			style: o,
			children: e
		})
	});
}
// ../cashier-ui/src/useSelectionPickerPosition.ts
function uc({ anchor: e, surface: t, boundary: n, enabled: r, reserveInlineSpace: i }) {
	Er(() => {
		if (!e || !t || !n || !r) return;
		let a = e.ownerDocument, o = a.defaultView;
		if (!o) return;
		let s = "fonts" in a ? a.fonts : void 0, c = () => {
			let e = n.getBoundingClientRect();
			if (!e.width || !e.height) return;
			let r = t.parentElement;
			for (; r;) {
				let e = o.getComputedStyle(r);
				if (e.transform && e.transform !== "none" || e.perspective && e.perspective !== "none" || e.filter && e.filter !== "none" || /paint|layout|strict|content/.test(e.contain) || e.containerType && e.containerType !== "normal" || /transform|perspective|filter/.test(e.willChange)) break;
				r = r.parentElement;
			}
			let i = r?.getBoundingClientRect(), a = i && r?.offsetWidth ? i.width / r.offsetWidth : 1, s = i && r?.offsetHeight ? i.height / r.offsetHeight : 1;
			t.style.setProperty("position", "fixed"), t.style.setProperty("width", `${String(e.width / a)}px`), t.style.setProperty("left", `${String((e.left - (i?.left ?? 0)) / a - (r?.clientLeft ?? 0))}px`), t.style.setProperty("top", `${String((e.bottom - (i?.top ?? 0)) / s - (r?.clientTop ?? 0) - t.offsetHeight)}px`);
		}, l = null, u = () => {
			l === null && (l = o.requestAnimationFrame(() => {
				l = null, c();
			}));
		}, d = typeof ResizeObserver > "u" ? null : new ResizeObserver(u), f = e;
		for (; f && (d?.observe(f), f !== n);) f = f.parentElement;
		if (d?.observe(t), d?.observe(n), i) {
			let n = o.getComputedStyle(t).paddingBottom, r = parseFloat(n) || 0, i = Math.max(0, t.offsetHeight - r);
			e.style.setProperty("min-height", `${String(i)}px`);
		}
		return c(), a.addEventListener("scroll", c, !0), a.addEventListener("animationend", u, !0), o.addEventListener("resize", u), o.visualViewport?.addEventListener("resize", u), o.visualViewport?.addEventListener("scroll", c), s?.addEventListener("loadingdone", u), () => {
			l !== null && o.cancelAnimationFrame(l), d?.disconnect(), a.removeEventListener("scroll", c, !0), a.removeEventListener("animationend", u, !0), o.removeEventListener("resize", u), o.visualViewport?.removeEventListener("resize", u), o.visualViewport?.removeEventListener("scroll", c), s?.removeEventListener("loadingdone", u), i && e.style.removeProperty("min-height");
			for (let e of [
				"position",
				"width",
				"left",
				"top"
			]) t.style.removeProperty(e);
		};
	}, [
		e,
		n,
		r,
		i,
		t
	]);
}
// ../cashier-ui/src/SelectionPickerView.tsx
var dc = "max-h-[min(31rem,var(--drawer-content-max-height))]", fc = "pc-enter-tray-item";
function pc({ domScope: e, title: t, triggerLabel: n, closeButtonLabel: r, canOpen: i, shouldRender: a, triggerContent: o, children: s, animationStyle: c, animateTrigger: l = !0, actionContent: u, delegateTriggerInteraction: d = !1, isSheetOpen: f, isAdaptiveFloating: p, isAlwaysFloating: m, floatingEnabled: h, floatingPortalTarget: g, drawerPortalContainer: _, isDrawerOpen: v, showOverlay: y, panelId: b, handleClose: x, togglePicker: S, setInlineTriggerNode: C, setFloatingContainer: w, setOverlayContainer: T, triggers: E }) {
	let [D, ee] = Z(null), [te, ne] = Z(null), re = q((e) => {
		ee(e), C(e);
	}, [C]), ie = q((e) => {
		ne(e), w(e);
	}, [w]), k = h && !!g, A = m && e === "payment-type-picker";
	if (uc({
		anchor: D,
		surface: te,
		boundary: g,
		enabled: a && k,
		reserveInlineSpace: p
	}), !a) return null;
	let j = {
		close: x,
		isOpen: f,
		panelId: b,
		toggle: S
	}, M = (t) => {
		let { id: r, className: a } = E[t], s = e === "payment-type-picker" || e === "bonus-picker" ? e : void 0, u = s ? da({ scope: s })["--pc-resolved-item-radius"] : "var(--pc-radius-3xl)";
		return /* @__PURE__ */ $("div", {
			"data-pc-ui": "",
			id: r,
			"data-pc-interactive": d ? void 0 : "true",
			"data-pc-expanded": d ? void 0 : f,
			"aria-disabled": d ? void 0 : !i,
			"data-theme": "neutral",
			style: {
				...l ? c : void 0,
				borderRadius: u
			},
			className: K(a, l && fc, "relative isolate w-full text-start", "transition-colors duration-200", !d && "group", i && !d && "cursor-pointer"),
			onClick: !d && i ? (e) => {
				fi(e, () => {
					e.currentTarget.querySelector(":scope > [data-item-activation]")?.focus({ preventScroll: !0 }), S();
				});
			} : void 0,
			children: [!d && /* @__PURE__ */ Q(pi, {
				label: n,
				expanded: f,
				controls: b,
				disabled: !i,
				onSelect: S
			}), o(j)]
		});
	}, N = /* @__PURE__ */ Q(hi, {
		isOpen: v,
		onClose: x,
		portalContainer: _,
		overlayClassName: "flex flex-col justify-end",
		contentClassName: K("w-full min-h-0 rounded-t-[var(--pc-radius-2xl)]", dc),
		title: t,
		closeButtonLabel: r,
		contentRef: T,
		children: s(j)
	});
	return /* @__PURE__ */ $(go, { children: [
		/* @__PURE__ */ Q("div", {
			"data-pc-ui": "",
			ref: re,
			"data-selection-picker-floating": k ? e : void 0,
			"data-payment-type-picker-floating": k && e === "payment-type-picker" ? "true" : void 0,
			className: K("relative mt-0 w-full", k && "z-10"),
			"aria-hidden": y || void 0,
			inert: y || void 0,
			children: /* @__PURE__ */ $("div", {
				"data-pc-ui": "",
				ref: ie,
				"data-slot": k ? `${e}-floating-surface` : void 0,
				"data-pc-scroll-obstruction": k ? "bottom" : void 0,
				className: K("relative w-full", k && "bg-[var(--pc-color-background,var(--pc-resolved-theme-background,var(--pc-resolved-theme-surface)))]", k && !A && "pbe-[var(--pc-resolved-space-inset,1rem)]"),
				children: [/* @__PURE__ */ Q("div", {
					"data-pc-ui": "",
					"aria-hidden": "true",
					hidden: !k,
					"data-slot": `${e}-floating-fade`,
					"data-pc-bottom-edge-fade": "",
					"data-pc-scroll-obstruction": k ? "bottom" : void 0,
					style: tn,
					className: "pointer-events-none absolute inset-x-0 bottom-full"
				}), /* @__PURE__ */ Q("div", {
					"data-pc-ui": "",
					"data-slot": k ? `${e}-floating-content` : void 0,
					className: k ? O : void 0,
					children: M(k ? "floating" : "inline")
				})]
			})
		}),
		N,
		u
	] });
}
var mc = {
	form: "quick-payment-form-surface",
	"field-panel": "quick-payment-form-field-panel"
};
function hc({ children: e, active: t = !0, kind: n, chrome: r = "contained", spacing: i = "default", fieldEdgeSpacing: a = "default", entranceClassName: o, rootAttributes: s = {} }) {
	let c = s["data-slot"] ?? mc[n], l = t ? s : {}, u = K("pc-geometry pc-ui__payment-form-surface w-full min-w-0", l.className);
	return n === "form" && r === "plain" ? /* @__PURE__ */ Q("div", {
		"data-pc-ui": "",
		"data-slot": t ? c : void 0,
		"data-form-surface": n,
		"data-chrome": r,
		"data-pc-slot": l["data-pc-slot"],
		"data-pc-slug": l["data-pc-slug"],
		"data-pc-part": l["data-pc-part"],
		className: t ? K(u, "overflow-visible") : "contents",
		children: e
	}) : /* @__PURE__ */ Q(si, {
		as: "div",
		"data-pc-ui": "",
		size: "lg",
		"data-slot": t ? c : void 0,
		"data-form-surface": n,
		"data-chrome": r,
		"data-pc-slot": l["data-pc-slot"],
		"data-pc-slug": l["data-pc-slug"],
		"data-pc-part": l["data-pc-part"],
		dataTheme: t && r === "contained" ? "neutral" : void 0,
		inheritTheme: !t || r === "plain",
		chrome: t && r === "contained",
		spacing: !t || r === "plain" ? "flush" : i,
		inset: t && a === "balanced" ? "block-end" : void 0,
		insetSize: t && a === "balanced" ? "xs" : void 0,
		className: K(t ? u : "!contents", t && r === "contained" && "[--pc-internal-amount-panel-inset:var(--pc-panel-edge-inset)]", t && r === "plain" && "overflow-visible", n === "form" && "mt-0", o),
		children: e
	});
}
// ../cashier-ui/src/hostedFieldLayout.ts
var gc = "pan", _c = "expiryDate", vc = "csc", yc = (e) => e === vc || e === _c, bc = (e) => typeof e.id == "string" && e.id.trim().length > 0, xc = (e) => {
	let t = (e.type ?? "text").trim().toLowerCase(), n = (e.options ?? []).length > 0;
	return t === "switcher" ? "switcher" : t === "checkbox" ? "toggle" : t === "select" || n ? "select" : "input";
}, Sc = (e, t, n) => e === gc || !yc(e) ? "col-span-2" : t === n ? "col-span-1" : "col-span-2", Cc = (e, t, n) => e === gc || !yc(e) ? 2 : t === n ? 1 : 2, wc = (e) => {
	let t = (e ?? []).filter(bc);
	if (t.length === 0) return 0;
	let n = t.some((e) => e.id === vc), r = t.some((e) => e.id === _c), i = 0, a = 0;
	for (let e of t) {
		let t = Cc(e.id, n, r);
		a + t > 2 && (i += 1, a = 0), (a += t) === 2 && (i += 1, a = 0);
	}
	return a > 0 && (i += 1), i;
}, Tc = "relative z-10 grid min-w-0 grid-cols-2 items-start gap-x-2 gap-y-1 p-1", Ec = "relative z-10 grid min-w-0 grid-cols-2 items-start gap-x-2 gap-y-1 p-[var(--pc-size-input-focus-ring,3px)]", el = "flex min-h-[calc(var(--pc-size-input-height,2.25rem)-2px)] py-[var(--pc-space-input-padding-y,0.5rem)] w-full min-w-0 items-center", tl = "w-0 shrink-0 overflow-hidden text-[length:var(--pc-font-size-input,var(--pc-internal-cashier-input-size-fallback,16px))] leading-[var(--pc-font-line-height-input,20px)]", nl = "[&:first-child]:flex-[1.7_1_10rem] [&:not(:first-child)]:flex-[0.7_1_4.25rem]", rl = "h-3.5 rounded-full translate-y-0.5", il = "box-border flex h-full w-full min-w-0 flex-col overflow-hidden [&_[data-slot=skeleton]]:[background:color-mix(in_srgb,var(--pc-color-input-foreground,var(--pc-color-input-text,var(--pc-resolved-theme-foreground,CanvasText)))_32%,var(--pc-color-input-background,var(--pc-palette-input-background,transparent)))]", al = "\xA0", ol = () => void 0, sl = (e) => e.label?.trim() || e.id, cl = (e) => e.map((e) => e.id).join("-"), ll = (e) => Array.isArray(e), ul = (e) => Array.isArray(e), dl = (e) => {
	if (ll(e)) {
		let t = e.filter(bc);
		return t.length > 0 ? t : null;
	}
	return bc(e) ? e : null;
}, fl = (e) => (e.options ?? []).map((t, n) => ({
	value: t.value || `${e.id}-${String(n)}`,
	label: t.label || t.value || `Option ${String(n + 1)}`
})), pl = (e, t, n) => {
	let r = xc(e), i = n.state === "error", a;
	i && (a = n.showErrorMessage ? n.errorMessage : al);
	let o = n.showErrorMessage ? "truncate whitespace-nowrap" : "invisible whitespace-nowrap";
	if (r === "select") return /* @__PURE__ */ Q(ua, {
		skeleton: !i,
		error: a,
		errorClassName: o,
		label: t,
		reserveMessageSpace: e.reserveMessageSpace === !0,
		children: fl(e).map((e) => /* @__PURE__ */ Q("option", {
			"data-pc-ui": "",
			value: e.value,
			children: e.label
		}, e.value))
	});
	if (r === "switcher") {
		let n = fl(e);
		return /* @__PURE__ */ Q(_r, {
			skeleton: !i,
			ariaLabel: t,
			value: n[0]?.value ?? e.id,
			onChange: ol,
			options: n.length > 0 ? n : [{
				value: e.id,
				label: t
			}]
		});
	}
	return r === "toggle" ? /* @__PURE__ */ Q(ao, {
		skeleton: !i,
		error: a,
		errorClassName: o,
		label: t,
		reserveMessageSpace: e.reserveMessageSpace === !0
	}) : /* @__PURE__ */ Q(ma, {
		skeleton: !i,
		error: a,
		errorClassName: o,
		label: t,
		placeholder: e.placeholder,
		reserveMessageSpace: e.reserveMessageSpace === !0
	});
}, ml = (e, t) => {
	let n = sl(e), r = Sc(e.id, t.hasCscField, t.hasExpiryField);
	return /* @__PURE__ */ Q("div", {
		"data-pc-ui": "",
		"data-slot": "hosted-fields-layout-skeleton-item",
		"data-field-id": e.id,
		className: K("flex w-full min-w-0 flex-col whitespace-nowrap overflow-hidden", r),
		children: pl(e, n, t)
	}, e.id);
}, hl = (e) => {
	switch (e.id) {
		case "expiryDate": return "w-3/5";
		case "csc": return "w-1/2";
		default: return "w-4/5";
	}
}, gl = (e) => /* @__PURE__ */ $("div", {
	"data-pc-ui": "",
	"data-slot": "hosted-fields-grouped-skeleton-control",
	"data-field-id": e.id,
	className: el,
	children: [/* @__PURE__ */ Q("span", {
		"data-pc-ui": "",
		className: tl,
		"aria-hidden": !0,
		children: "​"
	}), /* @__PURE__ */ Q(pr, { className: K(rl, hl(e)) })]
}, e.id), _l = (e, t) => /* @__PURE__ */ Q(ma, {
	error: t ?? al,
	label: sl(e),
	placeholder: e.placeholder
}, e.id);
function vl({ fields: e, className: t, state: n = "loading", errorMessage: r }) {
	let i = n === "error", a = e.map(dl).filter((e) => e !== null), o = a.flatMap((e) => ul(e) ? e : [e]), s = a.some((e) => ul(e) && e.length > 1), c = o.some((e) => e.id === "csc"), l = o.some((e) => e.id === "expiryDate"), u = i ? o[0]?.id : void 0;
	return /* @__PURE__ */ Q("div", {
		"data-pc-ui": "",
		"aria-hidden": !i || void 0,
		"aria-label": i ? r : void 0,
		"data-slot": "hosted-fields-layout-skeleton",
		"data-state": n,
		role: i ? "alert" : void 0,
		className: K(il, t),
		children: /* @__PURE__ */ Q("div", {
			"data-pc-ui": "",
			"aria-hidden": i ? !0 : void 0,
			inert: i ? !0 : void 0,
			className: s ? Ec : Tc,
			children: a.map((e) => {
				if (ul(e)) {
					let t = e[0];
					if (e.length === 1) return ml(t, {
						state: n,
						hasCscField: c,
						hasExpiryField: l,
						errorMessage: t.id === u ? r : void 0,
						showErrorMessage: t.id === u
					});
					let a = sl(t), o = cl(e);
					return /* @__PURE__ */ Q("div", {
						"data-pc-ui": "",
						"data-slot": "hosted-fields-layout-skeleton-item",
						"data-field-group-id": o,
						className: "col-span-2 flex w-full min-w-0 flex-col overflow-hidden whitespace-nowrap",
						children: /* @__PURE__ */ Q(cc, {
							error: t.id === u ? r : void 0,
							errorClassName: "truncate whitespace-nowrap",
							label: a,
							itemClassName: nl,
							reserveMessageSpace: !0,
							children: i ? e.map((e) => _l(e, r)) : e.map(gl)
						})
					}, o);
				}
				return ml(e, {
					state: n,
					hasCscField: c,
					hasExpiryField: l,
					errorMessage: e.id === u ? r : void 0,
					showErrorMessage: e.id === u
				});
			})
		})
	});
}
// ../cashier-ui/src/NavigationRailView.tsx
var yl = "sticky left-0 right-0 top-0 z-20 flex-shrink-0 w-full", bl = "relative z-20 w-full", xl = "sticky bottom-0 z-40 h-0 overflow-visible", Sl = "-translate-y-full", Cl = (e) => K("grid", yr, e === "top" && "justify-center @lg:justify-start"), wl = (e) => e === "top" ? "pc-geometry" : K("pc-geometry pbs-[var(--pc-internal-navigation-rail-start-inset,var(--pc-resolved-space-inset-compact,0.5rem))]", Cr), Tl = (e) => O, El = (e, t) => ({ gridTemplateColumns: "repeat(" + t.toString() + ", minmax(0, 1fr))" }), eu = (e) => "flex w-full justify-center";
function tu({ placement: e, items: t, showFade: n = !0, reserveSpace: r = !0, attributes: i = na }) {
	let a = t.length, o = X(null), [s, c] = Z(0);
	po(() => {
		let t = o.current;
		if (e !== "bottom" || !t) return;
		let n = () => {
			c(t.getBoundingClientRect().height);
		};
		n();
		let r = typeof ResizeObserver > "u" ? null : new ResizeObserver(n);
		return r?.observe(t), window.addEventListener("resize", n), () => {
			r?.disconnect(), window.removeEventListener("resize", n);
		};
	}, [e, t.length]);
	let l = El(e, a), u = eu(e), d = Cl(e), f = e === "top" ? yl : bl, p = wl(e), m = Tl(e), h = i("navigation-rail-wrapper"), g = i("navigation-rail-inner");
	if (a === 0) return null;
	let _ = i(`navigation-rail-grid-${e}`), v = /* @__PURE__ */ Q("div", {
		"data-pc-ui": "",
		id: i(`navigation-rail-grid-${e}`).id,
		..._,
		className: K(_.className, d),
		style: l,
		children: t.map((e) => {
			let t = e.key, n = e.slug, r = i("navigation-item", { slug: n });
			return /* @__PURE__ */ Q("div", {
				"data-pc-ui": "",
				id: i("navigation-item", { slug: n }).id,
				...r,
				className: K(r.className, u),
				children: e.content
			}, t);
		})
	});
	if (e === "bottom") {
		let t = i(`navigation-rail-${e}`), a = r === "compact", c = a || r === !0;
		return /* @__PURE__ */ $("div", {
			"data-pc-ui": "",
			id: i(`navigation-rail-${e}`).id,
			...t,
			className: K(t.className, f),
			children: [c && /* @__PURE__ */ Q("div", {
				"data-pc-ui": "",
				"aria-hidden": "true",
				inert: !0,
				"data-slot": "navigation-rail-bottom-spacer",
				"data-reserve-space": a ? "compact" : "full",
				className: "invisible pointer-events-none w-full",
				style: { height: s }
			}), /* @__PURE__ */ Q("div", {
				"data-pc-ui": "",
				className: xl,
				children: /* @__PURE__ */ $("div", {
					"data-pc-ui": "",
					ref: o,
					"data-slot": "navigation-rail-bottom-surface",
					"data-pc-scroll-obstruction": "bottom",
					className: K("pointer-events-none relative w-full bg-[var(--pc-color-background,var(--pc-resolved-theme-background,var(--pc-resolved-theme-surface)))]", "in-[[role=alertdialog]]:bg-transparent", n && "before:absolute before:inset-x-0 before:-top-px before:h-px before:bg-inherit", Sl),
					children: [n && /* @__PURE__ */ Q("div", {
						"data-pc-ui": "",
						"aria-hidden": "true",
						"data-slot": "navigation-rail-bottom-fade",
						"data-pc-bottom-edge-fade": "",
						"data-pc-scroll-obstruction": "bottom",
						style: tn,
						className: "pointer-events-none absolute inset-x-0 bottom-full"
					}), /* @__PURE__ */ Q("div", {
						"data-pc-ui": "",
						className: "pointer-events-auto",
						children: /* @__PURE__ */ Q("div", {
							"data-pc-ui": "",
							...h,
							className: K(h.className, p),
							children: /* @__PURE__ */ Q("div", {
								"data-pc-ui": "",
								...g,
								className: K(g.className, m),
								children: v
							})
						})
					})]
				})
			})]
		});
	}
	let y = i(`navigation-rail-${e}`);
	return /* @__PURE__ */ Q("div", {
		"data-pc-ui": "",
		id: i(`navigation-rail-${e}`).id,
		...y,
		"data-pc-scroll-obstruction": "top",
		className: K(y.className, f),
		children: /* @__PURE__ */ Q("div", {
			"data-pc-ui": "",
			...h,
			className: K(h.className, p),
			children: /* @__PURE__ */ Q("div", {
				"data-pc-ui": "",
				...g,
				className: K(g.className, m),
				children: v
			})
		})
	});
}
// ../cashier-ui/src/AdaptiveControlsInlineView.tsx
function nu({ domScope: e, items: t, enabled: n, fallbackActive: r, adaptive: i = !0, containerRef: a, rootAttributes: o }) {
	return !n || !t.length ? null : /* @__PURE__ */ $("div", {
		"data-pc-ui": "",
		...o,
		ref: a,
		"data-slot": `${e}-adaptive-controls-inline`,
		"data-adaptive-stuck": r || void 0,
		"data-pc-scroll-obstruction": r ? "bottom" : void 0,
		className: K(o?.className, "pc-geometry relative mbs-[var(--pc-resolved-space-stack-gap,0.75rem)] w-full", i && "sticky bottom-4 z-40 bg-[var(--pc-color-background,var(--pc-resolved-theme-background,var(--pc-resolved-theme-surface)))]"),
		children: [i && r && /* @__PURE__ */ Q("div", {
			"data-pc-ui": "",
			"aria-hidden": "true",
			"data-slot": "adaptive-controls-fade",
			className: "pointer-events-none absolute inset-x-0 bottom-full",
			style: tn
		}), /* @__PURE__ */ Q("div", {
			"data-pc-ui": "",
			"data-slot": `${e}-adaptive-controls-grid`,
			className: K("grid", yr),
			style: { gridTemplateColumns: `repeat(${String(t.length)}, minmax(0, 1fr))` },
			children: t.map((t, n) => /* @__PURE__ */ Q("div", {
				"data-pc-ui": "",
				"data-slot": `${e}-adaptive-control`,
				className: "flex w-full justify-center",
				children: t
			}, `${e}-adaptive-control-${String(n)}`))
		})]
	});
}
// ../cashier-ui/src/useAdaptiveVisibilityFallback.ts
var ru = /* @__PURE__ */ new Set([
	"auto",
	"scroll",
	"overlay"
]), iu = (e) => {
	let t = window.getComputedStyle(e);
	return ru.has(t.overflowY) || ru.has(t.overflow);
}, au = (e, t) => {
	let n = e.parentElement;
	for (; n && n !== t;) {
		if (iu(n)) return n;
		n = n.parentElement;
	}
	return t;
}, ou = (e) => e ? e.getBoundingClientRect() : {
	top: 0,
	right: window.innerWidth,
	bottom: window.innerHeight,
	left: 0
}, su = (e) => {
	let t = window.getComputedStyle(e);
	return t.display !== "none" && t.visibility !== "hidden" && Number(t.opacity) !== 0;
}, cu = (e, t) => {
	let n = ou(e), r = t.ownerDocument, i = Array.from(r.querySelectorAll("[data-pc-scroll-obstruction=\"bottom\"]")), a = null;
	return i.forEach((e) => {
		if (e === t || e.contains(t) || t.contains(e) || !su(e)) return;
		let r = e.getBoundingClientRect(), i = r.left < n.right && r.right > n.left, o = r.top < n.bottom && r.bottom > n.top;
		r.height <= 0 || r.width <= 0 || !i || !o || (a = a === null ? r.top : Math.min(a, r.top));
	}), a;
}, lu = (e, t, n = 0) => {
	let r = e.getBoundingClientRect(), i = ou(t), a = cu(t, e), o = a === null ? i.bottom : Math.min(i.bottom, a), s = Math.max(i.top, o - n);
	return r.top >= i.top && r.left >= i.left && r.bottom <= s && r.right <= i.right;
}, uu = (e) => Math.max(0, e.scrollHeight - e.clientHeight), du = (e, t) => {
	let n = /* @__PURE__ */ new Set([e, t]), r = e.parentElement;
	for (; r && r !== t;) n.add(r), r = r.parentElement;
	return Array.from(n);
}, fu = (e, t) => {
	let n = e.getBoundingClientRect(), r = ou(t);
	return n.width > 0 && n.height > 0 && r.right > r.left && r.bottom > r.top;
}, pu = (e, t, n = 0, r = !0) => !lu(e, t, n + (r ? uu(e) : 0)), mu = (e, t, n, r, i) => {
	let a = pu(t, n, r, i);
	return fu(t, n) ? a : !e.isIntersecting || e.intersectionRatio < 1 || a;
}, hu = ({ contentNode: e, enabled: t, target: n, bottomMarginPx: r = 0, measureContentOverflow: i = !0, onFallbackActiveChange: a }) => {
	let [o, s] = Z(!1), c = X(!0), l = X(null), u = X(a), d = n !== null, f = n && e ? au(n, e) : null, p = t && d && f !== null, m = p && typeof IntersectionObserver > "u", h = p && fu(n, f) ? pu(n, f, r, i) : null, g = m || p && (h ?? o);
	po(() => {
		u.current = a;
	}, [a]), po(() => {
		l.current !== g && (l.current = g, u.current?.(g));
	}, [g]), J(() => (c.current = !0, () => {
		c.current = !1;
	}), []);
	let _ = q(() => {
		if (!p || m || !c.current || !fu(n, f)) return;
		let e = pu(n, f, r, i);
		s((t) => t === e ? t : e);
	}, [
		f,
		r,
		p,
		m,
		i,
		n
	]);
	return po(() => {
		if (!p || m) return;
		let e = [], t = () => {
			let t = window.requestAnimationFrame(() => {
				_();
			});
			e.push(t);
		};
		t();
		let n = window.requestAnimationFrame(t);
		return e.push(n), () => {
			e.forEach((e) => {
				window.cancelAnimationFrame(e);
			});
		};
	}, [
		p,
		m,
		_
	]), J(() => {
		if (!p || m) return;
		let e = new IntersectionObserver(([e]) => {
			s(mu(e, n, f, r, i));
		}, {
			root: f,
			rootMargin: `0px 0px -${r.toString()}px 0px`,
			threshold: [1]
		});
		return e.observe(n), () => {
			e.disconnect();
		};
	}, [
		f,
		r,
		p,
		m,
		i,
		n
	]), J(() => {
		if (!p || m) return;
		window.addEventListener("resize", _), f.addEventListener("scroll", _, { passive: !0 });
		let e = typeof ResizeObserver > "u" ? null : new ResizeObserver(_);
		return du(n, f).forEach((t) => {
			e?.observe(t);
		}), () => {
			window.removeEventListener("resize", _), f.removeEventListener("scroll", _), e?.disconnect();
		};
	}, [
		f,
		p,
		m,
		n,
		_
	]), g;
};
// ../cashier-ui/src/BonusTermsView.tsx
function gu({ content: e }) {
	return e ? /* @__PURE__ */ Q(gr, {
		content: e,
		className: "text-[var(--pc-color-foreground-muted)]"
	}) : null;
}
// src/components/PaymentNotificationSection.tsx
var _u = (e) => ({
	info: "info",
	warning: "warning",
	positive: "success",
	negative: "danger"
})[e], vu = (e) => e?.orientation === "top", yu = "mbe-[var(--pc-resolved-space-stack-gap-compact,0.5rem)] flex flex-col gap-[var(--pc-resolved-space-stack-gap-compact,0.5rem)]", bu = "mbs-[var(--pc-resolved-space-stack-gap,0.75rem)] flex flex-col gap-[var(--pc-resolved-space-stack-gap-compact,0.5rem)]";
function xu({ notification: e, resolvedContent: t, role: n, translateKeys: r, tone: i = "status" }) {
	let a = B(), o = u(t ?? r(e.keys ?? e.key));
	if (!o) return null;
	let s = i === "status" ? _u(e.type) : void 0, c = t ?? F({ value: o }, e.params).value;
	return /* @__PURE__ */ Q(ci, {
		message: c,
		variant: s,
		role: n,
		rootAttributes: a.attrs("payment-notification-section", { slug: e.type })
	});
}
// ../ui/src/lib/layout/stickyBoundary.ts
var Su = /* @__PURE__ */ new Set([
	"auto",
	"overlay",
	"scroll"
]), Cu = (e) => Su.has(e.overflowY) || Su.has(e.overflow), wu = (e) => {
	let t = e.parentElement;
	for (; t;) {
		if (Cu(window.getComputedStyle(t))) return t;
		t = t.parentElement;
	}
	return null;
};
// ../ui/src/lib/theme/resolveColourModeValue.ts
function Tu(e, t, n) {
	if (!e.includes("light-dark(") && !(n && /\b(?:Canvas(?:Text)?|currentColor)\b/i.test(e))) return e;
	let r = ro(e, { context: "value" });
	return to(r, { leave(e) {
		if (e.type === "Identifier" && n?.[e.name.toLowerCase()]) {
			Object.assign(e, {
				type: "Raw",
				value: n[e.name.toLowerCase()]
			});
			return;
		}
		if (e.type !== "Function" || e.name !== "light-dark") return;
		let r = e.children.toArray(), i = r.findIndex((e) => e.type === "Operator" && e.value === ",");
		if (i < 0) return;
		let a = t === "dark" ? r.slice(i + 1) : r.slice(0, i);
		Object.assign(e, {
			type: "Raw",
			value: a.map((e) => eo(e)).join(" ")
		});
	} }), eo(r);
}
// src/components/PaymentSummaryDetails.tsx
function Eu({ summaryFields: e, amountDisplay: t, children: n, merchantElements: r = !1, onlyMerchantElements: i = !1, presentationSlot: a = !1, ...o }) {
	let s = uo(mt), { hasPendingInitialSurface: c } = gn(), l = r && s.hasContent && !c, u = B(), { resolveTextKey: d } = ge(), { formatSummaryValue: f } = rn(), p = vt(e, d, f).map((e) => e.id === "amount" && t !== void 0 ? {
		...e,
		value: t
	} : e), m = p.map(({ id: n, label: r, value: i }, a) => {
		let o = n === "amount" && s.orderPricing && (t === void 0 || t === s.orderPricing.current.display) && V(e[a].value, s.orderPricing.current) ? s.orderPricing : void 0;
		return {
			id: n,
			label: r.value,
			value: o ? /* @__PURE__ */ Q(H, {
				price: o,
				showAdvertisedDiscount: !1
			}) : i
		};
	});
	return i && !l ? null : /* @__PURE__ */ $(xi, {
		...o,
		summaryFields: m,
		attributes: u.attrs,
		renderDetails: a ? (e) => /* @__PURE__ */ Q(R, {
			id: "summaryDetails",
			model: { fields: p },
			actions: pn,
			children: e
		}) : void 0,
		children: [
			n,
			s.selectedOffer && /* @__PURE__ */ Q("div", {
				"data-pc-ui": "",
				"data-pc-selected-offer": s.selectedOffer.id,
				children: /* @__PURE__ */ Q(st, {
					title: s.selectedOffer.title.value,
					description: s.selectedOffer.description.value,
					wrap: !0
				})
			}),
			l && s.content
		]
	});
}
// ../../node_modules/@tanstack/router-core/dist/esm/utils.js
function ed(e) {
	return e[e.length - 1];
}
function td(e, t) {
	return typeof e == "function" ? e(t) : e;
}
var nd = Object.prototype.hasOwnProperty;
function rd(e) {
	for (let t in e) if (nd.call(e, t)) return !0;
	return !1;
}
var id = () => Object.create(null), ad = (e, t) => od(e, t, !0);
function od(e, t, n, r = 0) {
	if (e === t) return e;
	if (r++ > 500) return t;
	let i = Array.isArray(e) && Array.isArray(t);
	if (!i && !(sd(e) && sd(t))) return t;
	let a = Object.keys(e), o = a.length, s = Object.keys(t), c = s.length;
	if (i ? o !== e.length || c !== t.length || o && ed(a) !== `${o - 1}` || c && ed(s) !== `${c - 1}` : o !== Object.getOwnPropertyNames(e).length || c !== Object.getOwnPropertyNames(t).length || Object.getOwnPropertySymbols(t).length) return t;
	let l = 0, u, d, f;
	if (i) {
		for (; l < c && (f = l, d = e[f], u = t[f], (u = d === u ? d : typeof d == "object" ? od(d, u, n, r) : u) === d); l++);
		if (l === c && o === c) return e;
	} else {
		let i = o === c, p = !0;
		for (; l < c; l++) {
			f = s[l], d = e[f];
			let o = t[f];
			u = d === o ? d : typeof d == "object" ? od(d, o, n, r) : o, i &&= u === d && (a[l] === f || nd.call(e, f)), p &&= Object.is(u, o), a[l] = u;
		}
		if (i) return Object.getOwnPropertySymbols(e).length ? t : e;
		if (p) return t;
	}
	let p = i ? s.fill(0) : n ? id() : {};
	for (let o = 0; o < c; o++) f = i ? o : s[o], i ? (d = e[f], o > l && (u = t[f], u = d === u ? d : typeof d == "object" ? od(d, u, n, r) : u), p[f] = o < l ? d : u) : p[f] = a[o];
	return p;
}
function sd(e) {
	return !e || typeof e != "object" ? !1 : (Object.getPrototypeOf(e)?.constructor ?? Object) === Object;
}
function cd(e, t, n, r) {
	if (e === t) return !0;
	if (Array.isArray(e) && Array.isArray(t)) {
		if (e.length !== t.length) return !1;
		for (let i = 0, a = e.length; i < a; i++) {
			let a = e[i], o = t[i];
			if (a !== o && !cd(a, o, n, r)) return !1;
		}
		return !0;
	}
	if (sd(e) && sd(t)) {
		if (n) {
			for (let i in t) if ((r || t[i] !== void 0) && !cd(e[i], t[i], n, r)) return !1;
			return !0;
		}
		let i = 0;
		if (r) i = Object.keys(e).length;
		else for (let t in e) e[t] !== void 0 && i++;
		for (let a in t) if ((r || t[a] !== void 0) && (i-- === 0 || !cd(e[a], t[a], n, r))) return !1;
		return i === 0;
	}
	return !1;
}
function ld(e) {
	return typeof e?.message == "string" ? e.message.startsWith("Failed to fetch dynamically imported module") || e.message.startsWith("error loading dynamically imported module") || e.message.startsWith("Importing a module script failed") : !1;
}
function ud(e, t) {
	for (let n = e.length - 1; n >= 0; n--) {
		let r = e[n];
		if (t(r)) return r;
	}
}
var dd = /[\x00-\x1f\x7f"<>`{}]/g;
function fd(e) {
	let t;
	try {
		t = decodeURI(e);
	} catch {
		t = e.replaceAll(/%[0-9A-F]{2}/gi, (e) => {
			try {
				return decodeURI(e);
			} catch {
				return e;
			}
		});
	}
	return t.replace(dd, (e) => "%" + e.charCodeAt(0).toString(16).toUpperCase().padStart(2, "0"));
}
var pd = [
	"http:",
	"https:",
	"mailto:",
	"tel:"
];
function md(e) {
	if (e[0] !== "/" && e.includes(":")) return /^[\x00-\x20]*([a-z][a-z\d+.\t\n\r-]*:)/i.exec(e)?.[1]?.replace(/[\t\n\r]/g, "").toLowerCase();
}
var hd = /^[\x00-\x20]*[\\/][\t\n\r]*[\\/]/;
function gd(e, t) {
	if (!e) return !1;
	if (hd.test(e)) return !0;
	let n = md(e);
	return n ? !t.has(n) : !1;
}
function _d(e) {
	if (!e) return e;
	let t = e;
	if (/[%\\\x00-\x1f\x7f]/.test(e)) {
		let n = /%25|%5C/gi, r = 0, i;
		for (t = ""; (i = n.exec(e)) !== null;) t += fd(e.slice(r, i.index)) + i[0], r = n.lastIndex;
		t += fd(r ? e.slice(r) : e);
	}
	return t;
}
function vd(e) {
	return /[\s\u0080-\uFFFF]/.test(e) ? e.replace(/\s|[^\u0000-\u007F]/gu, encodeURIComponent) : e;
}
function yd(e, t) {
	if (e === t) return !0;
	if (e.length !== t.length) return !1;
	for (let n = 0; n < e.length; n++) if (e[n] !== t[n]) return !1;
	return !0;
}
// ../../node_modules/@tanstack/router-core/dist/esm/invariant.js
function bd() {
	throw Error("Invariant failed");
}
// ../../node_modules/@tanstack/router-core/dist/esm/path.js
function xd(e) {
	return e.replace(/\/{2,}/g, "/");
}
function Sd(e) {
	return e === "/" ? e : e.replace(/^\/+/, "");
}
function Cd(e) {
	let t = e.length;
	return t > 1 && e[t - 1] === "/" ? e.replace(/\/+$/, "") : e;
}
function wd(e) {
	return Cd(Sd(e));
}
function Td(e, t) {
	return e?.endsWith("/") && e !== "/" && e !== `${t}/` ? e.slice(0, -1) : e;
}
function Ed(e, t, n = "never", r) {
	if (t.includes("//") && (t = xd(t)), t.startsWith("/")) return t.length === 1 || n === "preserve" ? t : n === "always" ? t.endsWith("/") ? t : `${t}/` : t.endsWith("/") ? t.slice(0, -1) : t;
	let i = t === ".", a, o;
	if (r) {
		a = i ? e : e + "\0" + t;
		let n = r.get(a);
		if (n) return n;
	}
	if (i) o = e.split("/");
	else {
		for (e.includes("//") && (e = xd(e)), o = e.split("/"); o.length > 1 && ed(o) === "";) o.pop();
		let n = t.split("/");
		for (let e = 0, t = n.length; e < t; e++) {
			let r = n[e];
			r === "" ? e ? e === t - 1 && o.push(r) : o = [r] : r === ".." ? o.length > 1 ? o.pop() : o = [""] : r === "." || o.push(r);
		}
	}
	o.length > 1 && (ed(o) === "" ? n === "never" && o.pop() : n === "always" && o.push(""));
	let s = o.join("/"), c = (i ? xd(s) : s) || "/";
	return a && r && r.set(a, c), c;
}
function ef(e) {
	let t = new Map(e.map((e) => [encodeURIComponent(e), e])), n = new RegExp([...t.keys()].join("|").replace(/[.*()]/g, "\\$&"), "g");
	return (e) => e.replace(n, (e) => t.get(e) ?? e);
}
function tf(e) {
	return e == null || e === "";
}
function nf(e, t, n) {
	if (typeof t != "string") return "" + (t ?? void 0);
	let r = e === "_splat";
	if (r && (!t || /^[a-zA-Z0-9\-._~!/]*$/.test(t))) return t;
	let i = encodeURIComponent(t);
	return r && (i = i.replaceAll("%2F", "/")), n ? n(i) : i;
}
function rf(e, t, n, r, i) {
	let a = e.endsWith("/") ? "/" : "", o = "";
	for (let e of t) {
		if (typeof e == "string") {
			o += e;
			continue;
		}
		let [t, s, c, l] = e, u = t === 2, d = u && l !== void 0 ? l + a : l, f = n[s];
		if (t !== 3 || f != null) {
			if (i && (i[s] = f, u && (i["*"] = f)), u && tf(f)) {
				if (c === "/" && !d) continue;
				f = "";
			}
			o += c + nf(s, f, r) + (d || "");
		}
	}
	return o + a || "/";
}
// ../../node_modules/@tanstack/router-core/dist/esm/not-found.js
function af(e) {
	return e?.isNotFound === !0;
}
var of = "tsr-scroll-restoration-v1_3", sf = function() {
	try {
		return sessionStorage;
	} catch {}
}(), cf = /* @__PURE__ */ function() {
	try {
		return JSON.parse(sf?.getItem("tsr-scroll-restoration-v1_3") || "{}");
	} catch {
		return {};
	}
}(), lf = "data-scroll-restoration-id", uf = (e) => e.state.__TSR_key || e.href;
function df(e) {
	let t = e.getAttribute(lf);
	if (t) return `[${lf}="${t}"]`;
	let n = "", r = e, i;
	for (; i = r.parentNode;) {
		let e = 1, t = r;
		for (; t = t.previousElementSibling;) e++;
		let a = `${r.localName}:nth-child(${e})`;
		n = n ? `${a} > ${n}` : a, r = i;
	}
	return n;
}
var ff = !1, pf = "window";
function mf(e) {
	try {
		return typeof e == "function" ? e() : document.querySelector(e);
	} catch {}
}
function hf(e) {
	let t = /* @__PURE__ */ new Set();
	for (let n of e) {
		if (n === pf) continue;
		let e = mf(n);
		e && t.add(e);
	}
	return t;
}
function gf(e, t) {
	let n = t ?? e.options.scrollRestoration, r = e._scroll;
	n && (r.e = !0);
	let i = e.options.getScrollRestorationKey || uf, a = /* @__PURE__ */ new Set(), o = (e) => {
		let t = cf[e] ||= {};
		for (let e of a) e === document ? t[pf] = {
			scrollX,
			scrollY
		} : e.isConnected && (t[df(e)] = {
			scrollX: e.scrollLeft,
			scrollY: e.scrollTop
		});
	};
	n && !r.s && (r.s = !0, ff = !1, history.scrollRestoration = "manual", document.addEventListener("scroll", (e) => {
		ff || a.add(e.target);
	}, !0), e.subscribe("onBeforeLoad", (e) => {
		e.fromLocation && o(i(e.fromLocation)), a.clear();
	}), addEventListener("pagehide", () => {
		history.scrollRestoration = "auto", o(i(e.stores.resolvedLocation.get() ?? e.stores.location.get()));
		try {
			sf?.setItem(of, JSON.stringify(cf));
		} catch {
			process.env.NODE_ENV !== "production" && console.warn("[ts-router] Could not persist scroll restoration state to sessionStorage.");
		}
	}), addEventListener("pageshow", (e) => {
		e.persisted && (history.scrollRestoration = "manual");
	})), r.r || (r.r = !0, e.subscribe("onRendered", (t) => {
		let n = e.options.scrollRestorationBehavior, o = e.options.scrollToTopSelectors, s = r.n, c = r.h, l;
		if (a.clear(), r.n = !0, r.h = !1, typeof e.options.scrollRestoration == "function" && !e.options.scrollRestoration({ location: e.latestLocation })) return;
		let u = i(t.toLocation), d = t.fromLocation && i(t.fromLocation);
		if (r.e && d && d !== u) {
			let e = cf[d];
			if (e) {
				let t = cf[u];
				for (let n in e) {
					if (n === pf) {
						if (s) continue;
					} else {
						let e = mf(n);
						if (!e || s && o && (l ??= hf(o)).has(e)) continue;
					}
					t ||= cf[u] = {}, t[n] ??= e[n];
				}
			}
		}
		ff = !0;
		try {
			let e = t.toLocation.hash, i = t.toLocation.state.__hashScrollIntoViewOptions ?? !0, a = !1;
			if (s) {
				!e && o && (l ??= hf(o));
				let t = e && i && c, s = r.e ? cf[u] : void 0;
				if (s) for (let e in s) {
					let { scrollX: r, scrollY: i } = s[e];
					if (e === pf) {
						if (t) continue;
						scrollTo({
							top: i,
							left: r,
							behavior: n
						}), a = !0;
					} else {
						let t = mf(e);
						t && (t.scrollLeft = r, t.scrollTop = i, l?.delete(t));
					}
				}
				if (!e) {
					let e = {
						top: 0,
						left: 0,
						behavior: n
					};
					if (a || scrollTo(e), l) for (let t of l) t.scrollTo(e);
				}
			}
			!a && e && i && document.getElementById(e)?.scrollIntoView(i);
		} finally {
			ff = !1;
		}
	}));
}
// ../../node_modules/@tanstack/router-core/dist/esm/qss.js
function _f(e, t = String) {
	let n;
	for (let r in e) {
		let i = e[r];
		i !== void 0 && (n ||= new URLSearchParams()).set(r, t(i));
	}
	return n ? n.toString() : "";
}
function vf(e) {
	return e ? e === "false" ? !1 : e === "true" ? !0 : e * 0 == 0 && +e + "" === e ? +e : e : "";
}
function yf(e) {
	let t = new URLSearchParams(e), n = Object.create(null);
	for (let [e, r] of t.entries()) {
		let t = n[e];
		t == null ? n[e] = vf(r) : Array.isArray(t) ? t.push(vf(r)) : n[e] = [t, vf(r)];
	}
	return n;
}
// ../../node_modules/@tanstack/router-core/dist/esm/searchParams.js
var bf = /^(?:\s|["[{\d-]|fa|nu|tr)/, xf = function(e) {
	let t = e === JSON.parse;
	return (n) => {
		n[0] === "?" && (n = n.slice(1));
		let r = yf(n);
		for (let n in r) {
			let i = r[n];
			if (typeof i == "string") {
				if (t && !bf.test(i)) continue;
				try {
					r[n] = e(i);
				} catch {}
			}
		}
		return r;
	};
}(JSON.parse), Sf = function(e, t) {
	let n = t === JSON.parse;
	function r(r) {
		if (r && typeof r == "object") try {
			return e(r);
		} catch {}
		else if (t && typeof r == "string") {
			if (n && !bf.test(r)) return r;
			try {
				return t(r), e(r);
			} catch {}
		}
		return r;
	}
	return (e) => {
		let t = _f(e, r);
		return t ? `?${t}` : "";
	};
}(JSON.stringify, JSON.parse), Cf = "__root__";
// ../../node_modules/@tanstack/router-core/dist/esm/redirect.js
function wf(e) {
	e.statusCode = e.statusCode || e.code || 307;
	let t = new Headers(e.headers);
	e.href && t.get("Location") === null && t.set("Location", e.href);
	let n = new Response(null, {
		status: e.statusCode,
		headers: t
	});
	if (n.options = e, e.throw) throw n;
	return n;
}
function Tf(e) {
	return e instanceof Response && !!e.options;
}
// ../../node_modules/@tanstack/router-core/dist/esm/sieve-cache.js
function Ef(e) {
	let t = /* @__PURE__ */ new Map(), n, r;
	return {
		get(e) {
			let n = t.get(e);
			if (n) return n.visited = !0, n.value;
		},
		set(i, a) {
			let o = t.get(i);
			if (o) {
				o.value = a;
				return;
			}
			if (t.size >= e) {
				let e = n?.next().value;
				for (; !e || e.visited;) e ? e.visited = !1 : n = t.values(), e = n.next().value;
				e === r && (n = void 0), t.delete(e.key);
			}
			let s = {
				key: i,
				value: a,
				visited: !1
			};
			r = s, t.set(i, s);
		},
		clear() {
			t.clear(), n = void 0, r = void 0;
		}
	};
}
// ../../node_modules/@tanstack/router-core/dist/esm/new-process-route-tree.js
var ep = 4, tp = 5;
function np(e) {
	let t = e.names;
	if (t) return t;
	let n = [];
	for (let t of e) typeof t != "string" && n.push(t[1]);
	return e.names = n;
}
function rp(e, t, n) {
	let r = e.slice(t, n);
	if (r.charCodeAt(0) === 36) return r.length === 1 ? [
		2,
		"_splat",
		"",
		void 0
	] : [
		1,
		r.slice(1),
		"",
		""
	];
	let i = r.indexOf("{");
	if (i >= 0) {
		let a = r.indexOf("}", i), o = r.charCodeAt(i + 1) === 45, s = i + (o ? 3 : 2);
		if (a >= 0 && r.charCodeAt(s - 1) === 36 && (!o || s < a)) {
			let c = r.slice(s, a);
			return [
				o ? 3 : c ? 1 : 2,
				c || "_splat",
				r.slice(0, i),
				e.slice(t + a + 1, c ? n : e.length)
			];
		}
	}
	return r;
}
function ip(e, t, n, r, i, a) {
	let o = n, s = t.fullPath ?? t.from, c = t.options, l = s.length, u = s.endsWith("/") ? l - 1 : l, d = c?.caseSensitive ?? e, f = c?.params?.parse ?? c?.parseParams, p, m = a ? n - 1 : 0;
	if (!r || s.includes("$")) {
		p = a?.slice() ?? [];
		let e = ed(p);
		e && typeof e != "string" && e[0] === 2 && (p[p.length - 1] = [
			e[0],
			e[1],
			e[2],
			e[3] === void 0 ? void 0 : e[3] + s.substring(n - (s[n - 2] === "/" ? 2 : 1), u)
		], m = l);
	}
	for (; o < l;) {
		let e = o, t = s.indexOf("/", e), n = t === -1 ? l : t, a = rp(s, e, n), c;
		if (o = n + 1, typeof a == "string") {
			if (!r) continue;
			let e = a, t;
			d ? t = r.static ??= /* @__PURE__ */ new Map() : (e = a.toLowerCase(), t = r.staticInsensitive ??= /* @__PURE__ */ new Map());
			let n = t.get(e);
			if (n) c = n;
			else {
				let n = op(r);
				c = n, t.set(e, n);
			}
		} else {
			let t = a[0], h = a[2], g = a[3] ?? "";
			if (t === 2 && (n = l, o = n + 1), p && m < n && (m < e - 1 && p.push(s.slice(m, e - 1)), a[2] = "/" + h, t === 2 && a[3] !== void 0 && u < l && (a[3] = g.slice(0, -1)), p.push(a), m = n), !r) continue;
			let _ = d && !!(h || g);
			d || (h = h.toLowerCase(), g = g.toLowerCase());
			let v = t === 1 ? r.dynamic ??= [] : t === 3 ? r.optional ??= [] : r.wildcard ??= [], y = t !== 2 && !f && v.find((e) => !e.parse && e.caseSensitive === _ && e.prefix === h && e.suffix === g);
			if (y) c = y;
			else {
				let e = op(r, t, _, h, g);
				c = e, v.push(e), v.length === 2 && i?.push(v);
			}
		}
		r = c;
	}
	p && m < u && p.push(s.slice(m, u));
	let h = p?.slice();
	if (!r) return h;
	if (f && t.children && !t.isRoot && t.id && t.id.charCodeAt(t.id.lastIndexOf("/") + 1) === 95) {
		let e = op(r, tp);
		(r.pathless ??= []).push(e), r = e;
	}
	let g = (t.path || !t.children) && !t.isRoot;
	if (g && u < l) {
		let e = op(r, ep);
		r.index = e, r = e;
	}
	return r.parse = f ?? null, r.priority = c?.params?.priority ?? 0, r.route || (r.data = h, g && (r.route = t)), [
		r,
		o,
		h
	];
}
function ap(e, t) {
	if (e.parse && !t.parse) return -1;
	if (!e.parse && t.parse) return 1;
	if (e.parse && t.parse && (e.priority || t.priority)) return t.priority - e.priority;
	if (e.prefix && t.prefix && e.prefix !== t.prefix) {
		if (e.prefix.startsWith(t.prefix)) return -1;
		if (t.prefix.startsWith(e.prefix)) return 1;
	}
	if (e.suffix && t.suffix && e.suffix !== t.suffix) {
		if (e.suffix.endsWith(t.suffix)) return -1;
		if (t.suffix.endsWith(e.suffix)) return 1;
	}
	return e.prefix && !t.prefix ? -1 : !e.prefix && t.prefix ? 1 : e.suffix && !t.suffix ? -1 : !e.suffix && t.suffix ? 1 : e.caseSensitive && !t.caseSensitive ? -1 : !e.caseSensitive && t.caseSensitive ? 1 : 0;
}
function op(e, t = 0, n, r, i) {
	return {
		kind: t,
		depth: e ? e.depth + 1 : 0,
		pathless: null,
		index: null,
		static: null,
		staticInsensitive: null,
		dynamic: null,
		optional: null,
		wildcard: null,
		route: null,
		data: void 0,
		parent: e,
		parse: null,
		priority: 0,
		caseSensitive: n,
		prefix: r,
		suffix: i
	};
}
function sp(e, t) {
	let n = op(), r = [];
	function i(e, t, n, a) {
		let [o, s, c] = ip(!1, e, t, n, r, a);
		if (e.children) for (let t of e.children) i(t, s, o, c);
	}
	for (let t of e) i(t, 1, n);
	for (let e of r) e.sort(ap);
	t.masksTree = n, t.flatCache = Ef(1e3);
}
function cp(e, t) {
	e ||= "/";
	let n = t.flatCache.get(e);
	if (n !== void 0) return n;
	let r = fp(e, t.masksTree);
	return t.flatCache.set(e, r), r;
}
function lp(e, t, n, r, i) {
	e ||= "/", r ||= "/";
	let a = t ? `case ${e}` : e, o = i.singleCache.get(a);
	return o || (o = op(), ip(t, { from: e }, 1, o), i.singleCache.set(a, o)), fp(r, o, n);
}
function up(e, t, n = !1) {
	let r = n ? e : `nofuzz ${e}`, i = t.matchCache.get(r), a;
	if (i !== void 0) return i;
	e ||= "/";
	try {
		a = fp(e, t.segmentTree, n);
	} catch (e) {
		if (e instanceof URIError) a = null;
		else throw e;
	}
	return a && (a.branch = mp(a.route)), t.matchCache.set(r, a), a;
}
function dp(e, t = !1) {
	let n = op(), r = [], i = {}, a = {}, o = 0;
	function s(e, n, c, l) {
		if (e.init(o), e.id in i) {
			if (process.env.NODE_ENV !== "production") throw Error(`Invariant failed: Duplicate routes found with id: ${String(e.id)}`);
			bd();
		}
		if (i[e.id] = e, o !== 0 && e.path) {
			let t = Cd(e.fullPath);
			(!a[t] || e.fullPath.endsWith("/")) && (a[t] = e);
		}
		o++;
		let [u, d, f] = ip(t, e, n, c, r, l);
		if (e._interpolation = f, e.children) for (let t of e.children) s(t, d, u, f);
	}
	s(e, 1, n);
	for (let e of r) e.sort(ap);
	return {
		processedTree: {
			segmentTree: n,
			singleCache: Ef(1e3),
			matchCache: Ef(1e3),
			flatCache: null,
			masksTree: null
		},
		routesById: i,
		routesByPath: a
	};
}
function fp(e, t, n = !1) {
	let r = e.split("/"), i = gp(e, r, t, n);
	if (!i) return null;
	let [a] = pp(e, r, i);
	return {
		route: i.node.route,
		rawParams: a
	};
}
function pp(e, t, n) {
	let r = hp(n.node), i = n.node.data && np(n.node.data), a = Object.create(null), o = n.extract?.part ?? 0, s = n.extract?.node ?? 0, c = n.extract?.path ?? 0, l = n.extract?.param ?? 0;
	for (; s < r.length; o++, s++, c++) {
		let u = r[s];
		if (u.kind === ep) break;
		if (u.kind === tp) {
			o--, c--;
			continue;
		}
		let d = t[o], f = c;
		if (d && (c += d.length), u.kind === 1 || u.kind === 3) {
			let e = i[l++];
			if (u.kind === 3 && n.skipped & 1 << s) {
				o--, c = f - 1;
				continue;
			}
			let t = u.suffix || u.prefix ? d.substring(u.prefix.length, d.length - u.suffix.length) : d;
			(t || u.kind === 1) && (a[e] = decodeURIComponent(t));
		} else if (u.kind === 2) {
			let t = u, n = e.substring(f + t.prefix.length, e.length - t.suffix.length), r = decodeURIComponent(n);
			a["*"] = r, a._splat = r;
			break;
		}
	}
	return n.rawParams && Object.assign(a, n.rawParams), [a, {
		part: o,
		node: s,
		path: c,
		param: l
	}];
}
function mp(e) {
	let t = [e];
	for (; e.parentRoute;) e = e.parentRoute, t.push(e);
	return t.reverse(), t;
}
function hp(e) {
	let t = Array(e.depth + 1);
	do
		t[e.depth] = e, e = e.parent;
	while (e);
	return t;
}
function gp(e, t, n, r) {
	if (e === "/" && n.index) return {
		node: n.index,
		skipped: 0
	};
	let i = !ed(t), a = i && e !== "/", o = t.length - +!!i, s = [{
		node: n,
		index: 1,
		skipped: 0,
		statics: 0,
		dynamics: 0,
		optionals: 0
	}], c = null, l = null;
	for (; s.length;) {
		let n = s.pop(), { node: i, index: u, skipped: d, statics: f, dynamics: p, optionals: m } = n, { extract: h, rawParams: g } = n;
		if (i.kind === 2 && i.route && !bp(l, n)) continue;
		if (i.parse) {
			if (!yp(e, t, n)) continue;
			g = n.rawParams, h = n.extract;
		}
		r && i.route && i.kind !== ep && bp(c, n) && (c = n);
		let _ = u === o;
		if (_ && (i.route && (!a || i.kind === ep || i.kind === 2) && bp(l, n) && (l = n), !i.optional && !i.wildcard && !i.index && !i.pathless)) continue;
		let v = _ ? void 0 : t[u], y;
		if (_ && i.index) {
			let n = {
				node: i.index,
				index: u,
				skipped: d,
				statics: f,
				dynamics: p,
				optionals: m,
				extract: h,
				rawParams: g
			}, r = !0;
			if (i.index.parse && (yp(e, t, n) || (r = !1)), r) {
				if (!p && !m && !d && vp(f, o)) return n;
				bp(l, n) && (l = n);
			}
		}
		if (i.wildcard) for (let e = i.wildcard.length - 1; e >= 0; e--) {
			let n = i.wildcard[e], { prefix: r, suffix: a } = n;
			if (!r || !_ && (n.caseSensitive ? v : y ??= v.toLowerCase()).startsWith(r)) {
				if (a) {
					if (_) continue;
					let e = t.slice(u).join("/"), i = e.slice(-a.length);
					if ((n.caseSensitive ? i : i.toLowerCase()) !== a || e.length - a.length < r.length) continue;
				}
				s.push({
					node: n,
					index: o,
					skipped: d,
					statics: f,
					dynamics: p,
					optionals: m,
					extract: h,
					rawParams: g
				});
			}
		}
		if (i.optional) {
			let e = d | 1 << i.depth + 1;
			for (let t = i.optional.length - 1; t >= 0; t--) {
				let n = i.optional[t];
				s.push({
					node: n,
					index: u,
					skipped: e,
					statics: f,
					dynamics: p,
					optionals: m,
					extract: h,
					rawParams: g
				});
			}
			if (!_) for (let e = i.optional.length - 1; e >= 0; e--) {
				let t = i.optional[e], { prefix: n, suffix: r } = t;
				if (n || r) {
					let e = t.caseSensitive ? v : y ??= v.toLowerCase();
					if (n && !e.startsWith(n) || r && e.indexOf(r, e.length - r.length) < n.length) continue;
				}
				s.push({
					node: t,
					index: u + 1,
					skipped: d,
					statics: f,
					dynamics: p,
					optionals: m + _p(o, u),
					extract: h,
					rawParams: g
				});
			}
		}
		if (!_ && i.dynamic && v) for (let e = i.dynamic.length - 1; e >= 0; e--) {
			let t = i.dynamic[e], { prefix: n, suffix: r } = t;
			if (n || r) {
				let e = t.caseSensitive ? v : y ??= v.toLowerCase();
				if (n && !e.startsWith(n) || r && e.indexOf(r, e.length - r.length) < n.length) continue;
			}
			s.push({
				node: t,
				index: u + 1,
				skipped: d,
				statics: f,
				dynamics: p + _p(o, u),
				optionals: m,
				extract: h,
				rawParams: g
			});
		}
		if (!_ && i.staticInsensitive) {
			let e = i.staticInsensitive.get(y ??= v.toLowerCase());
			e && s.push({
				node: e,
				index: u + 1,
				skipped: d,
				statics: f + _p(o, u),
				dynamics: p,
				optionals: m,
				extract: h,
				rawParams: g
			});
		}
		if (!_ && i.static) {
			let e = i.static.get(v);
			e && s.push({
				node: e,
				index: u + 1,
				skipped: d,
				statics: f + _p(o, u),
				dynamics: p,
				optionals: m,
				extract: h,
				rawParams: g
			});
		}
		if (i.pathless) for (let e = i.pathless.length - 1; e >= 0; e--) {
			let t = i.pathless[e];
			s.push({
				node: t,
				index: u,
				skipped: d,
				statics: f,
				dynamics: p,
				optionals: m,
				extract: h,
				rawParams: g
			});
		}
	}
	if (l) return l;
	if (r && c) {
		let n = c.index;
		for (let e = 0; e < c.index; e++) n += t[e].length;
		let r = n === e.length ? "/" : e.slice(n);
		return c.rawParams ??= Object.create(null), c.rawParams["**"] = decodeURIComponent(r), c;
	}
	return null;
}
function _p(e, t) {
	return 2 ** (e - t - 1);
}
function vp(e, t) {
	return e === 2 ** (t - 1) - 1;
}
function yp(e, t, n) {
	let r, i;
	try {
		[r, i] = pp(e, t, n);
	} catch {
		return null;
	}
	if (n.rawParams = r, n.extract = i, !n.node.parse) return !0;
	try {
		if (n.node.parse(r) === !1) return null;
	} catch {}
	return !0;
}
function bp(e, t) {
	return !e || t.statics > e.statics || t.statics === e.statics && (t.dynamics > e.dynamics || t.dynamics === e.dynamics && (t.optionals > e.optionals || t.optionals === e.optionals && ((t.node.kind === ep) > (e.node.kind === ep) || t.node.kind === ep == (e.node.kind === ep) && t.node.depth > e.node.depth)));
}
// ../../node_modules/@tanstack/router-core/dist/esm/rewrite.js
function xp(e, t, n) {
	let r = wd(e), i = `/${r}`, a = t ? i : i.toLowerCase(), o = `${a}/`, s = {
		input: ({ url: e }) => {
			let n = t ? e.pathname : e.pathname.toLowerCase();
			return n === a ? e.pathname = "/" : n.startsWith(o) && (e.pathname = e.pathname.slice(i.length)), e;
		},
		output: ({ url: e }) => (e.pathname = xd(`/${r}${e.pathname}`), e)
	};
	return n ? {
		input: ({ url: e }) => Sp(n, s.input({ url: e })),
		output: ({ url: e }) => s.output({ url: Cp(n, e) })
	} : s;
}
function Sp(e, t) {
	let n = e?.input?.({ url: t });
	if (n) {
		if (typeof n == "string") return new URL(n);
		if (n instanceof URL) return n;
	}
	return t;
}
function Cp(e, t) {
	let n = e?.output?.({ url: t });
	if (n) {
		if (typeof n == "string") return new URL(n);
		if (n instanceof URL) return n;
	}
	return t;
}
// ../../node_modules/@tanstack/router-core/dist/esm/stores.js
function wp(e) {
	let t = e;
	return {
		get() {
			return t;
		},
		set(e) {
			t = td(e, t);
		}
	};
}
function Tp(e) {
	return { get() {
		return e();
	} };
}
function Ep(e, t) {
	let { createMutableStore: n, createReadonlyStore: r, batch: i } = t, a = /* @__PURE__ */ new Map(), o = n("idle"), s = n(e), c = n(void 0), l = n([]), u = r(() => l.get().map((e) => a.get(e).get()));
	function d(e) {
		let t = a.get(e);
		return t || (t = n(void 0), a.set(e, t)), t;
	}
	return {
		status: o,
		location: s,
		resolvedLocation: c,
		ids: l,
		matches: u,
		byRoute: a,
		__store: r(() => ({
			status: o.get(),
			isLoading: o.get() === "pending",
			matches: u.get(),
			location: s.get(),
			resolvedLocation: c.get()
		})),
		getMatchStore: d,
		setMatches: function(e) {
			let t = l.get(), n = e.map((e) => e.routeId);
			i(() => {
				yd(t, n) || l.set(n);
				for (let e of t) n.includes(e) || a.get(e).set(() => void 0);
				for (let t of e) {
					let e = d(t.routeId);
					e.get() !== t && e.set(t);
				}
			});
		}
	};
}
// ../../node_modules/@tanstack/history/dist/esm/index.js
var em = "__TSR_index", tm = "popstate", nm = "beforeunload", rm = /^[\x00-\x20]*(?:[\\/][\t\n\r]*){2,}/;
function im(e) {
	let t = rm.exec(e);
	return t ? "/" + e.slice(t[0].length) : e;
}
function am(e) {
	return /[\x00-\x1f\x7f]/.test(e) && (e = e.replace(/[\x00-\x1f\x7f]/g, (e) => "	\n\r".includes(e) ? "" : encodeURIComponent(e))), im(e);
}
function om(e) {
	let t = e.getLocation(), n = /* @__PURE__ */ new Set(), r = (r) => {
		t = e.getLocation(), n.forEach((e) => e({
			location: t,
			action: r
		}));
	}, i = (n) => {
		e.notifyOnIndexChange ?? !0 ? r(n) : t = e.getLocation();
	}, a = async (n) => {
		let r = n.navigateOpts?.ignoreBlocker ? void 0 : e.getBlockers?.();
		if (typeof document < "u" && r?.length && (n.type === "PUSH" || n.type === "REPLACE")) for (let i of r) {
			let r = um(n.path, n.state);
			if (await i.blockerFn({
				currentLocation: t,
				nextLocation: r,
				action: n.type
			})) {
				e.onBlocked?.();
				return;
			}
		}
		n.task();
	};
	return {
		get location() {
			return t;
		},
		get length() {
			return e.getLength();
		},
		subscribers: n,
		subscribe: (e) => (n.add(e), () => {
			n.delete(e);
		}),
		push: (n, i, o) => {
			i = sm(t.state[em] + 1, i), a({
				task: () => {
					e.pushState(n, i), r({ type: "PUSH" });
				},
				navigateOpts: o,
				type: "PUSH",
				path: n,
				state: i
			});
		},
		replace: (n, i, o) => {
			i = sm(t.state[em], i), a({
				task: () => {
					e.replaceState(n, i), r({ type: "REPLACE" });
				},
				navigateOpts: o,
				type: "REPLACE",
				path: n,
				state: i
			});
		},
		go: (t, n) => {
			a({
				task: () => {
					e.go(t, n?.ignoreBlocker ?? !1), i({
						type: "GO",
						index: t
					});
				},
				navigateOpts: n,
				type: "GO"
			});
		},
		back: (t) => {
			a({
				task: () => {
					e.back(t?.ignoreBlocker ?? !1), i({ type: "BACK" });
				},
				navigateOpts: t,
				type: "BACK"
			});
		},
		forward: (t) => {
			a({
				task: () => {
					e.forward(t?.ignoreBlocker ?? !1), i({ type: "FORWARD" });
				},
				navigateOpts: t,
				type: "FORWARD"
			});
		},
		canGoBack: () => t.state[em] !== 0,
		createHref: (t) => e.createHref(t),
		block: (t) => {
			if (!e.setBlockers) return () => {};
			let n = e.getBlockers?.() ?? [];
			return e.setBlockers([...n, t]), () => {
				let n = e.getBlockers?.() ?? [];
				e.setBlockers?.(n.filter((e) => e !== t));
			};
		},
		flush: () => e.flush?.(),
		destroy: () => e.destroy?.(),
		notify: r,
		_getBlockers: () => e.getBlockers?.() ?? []
	};
}
function sm(e, t) {
	let n = dm();
	return {
		...t,
		key: n,
		__TSR_key: n,
		[em]: e
	};
}
function cm(e) {
	let t = e?.window ?? (typeof document < "u" ? window : void 0), n = t.history.pushState, r = t.history.replaceState, i = [], a = () => i, o = (e) => i = e, s = (t) => am(e?.createHref ? e.createHref(t) : t), c = e?.parseLocation ?? (() => um(`${t.location.pathname}${t.location.search}${t.location.hash}`, t.history.state));
	if (!t.history.state?.__TSR_key && !t.history.state?.key) {
		let e = dm();
		t.history.replaceState({
			[em]: 0,
			key: e,
			__TSR_key: e
		}, "");
	}
	let l = c(), u, d = !1, f = !1, p = !1, m = !1, h = () => l, g, _ = () => {
		g && (S._ignoreSubscribers = !0, (g[2] ? t.history.pushState : t.history.replaceState)(g[1], "", g[0]), S._ignoreSubscribers = !1, g = void 0, u = void 0);
	}, v = (t, n, r) => {
		let i = e?.createHref ? s(n) : void 0, a = !!g;
		a || (u = l), l = um(n, r), g = [
			i ?? l.href,
			r,
			g?.[2] || t
		], a || queueMicrotask(() => _());
	}, y = (e) => {
		l = c(), S.notify({ type: e });
	}, b = async () => {
		if (m = !1, f) {
			f = !1;
			return;
		}
		let e = c(), n = e.state[em] - l.state[em], r = n === 1, i = n === -1, o = !r && !i || d;
		d = !1;
		let s = o ? "GO" : i ? "BACK" : "FORWARD", u = o ? {
			type: "GO",
			index: n
		} : { type: i ? "BACK" : "FORWARD" };
		if (p) p = !1;
		else {
			let r = a();
			if (typeof document < "u" && r.length) {
				for (let i of r) if (await i.blockerFn({
					currentLocation: l,
					nextLocation: e,
					action: s
				})) {
					f = !0, t.history.go(-n), S.notify(u);
					return;
				}
			}
		}
		l = c(), S.notify(u);
	}, x = (e) => {
		if (m) {
			m = !1;
			return;
		}
		let t = !1, n = a();
		if (typeof document < "u" && n.length) for (let e of n) {
			let n = e.enableBeforeUnload ?? !0;
			if (n === !0 || typeof n == "function" && n() === !0) {
				t = !0;
				break;
			}
		}
		if (t) return e.preventDefault(), e.returnValue = "";
	}, S = om({
		getLocation: h,
		getLength: () => t.history.length,
		pushState: (e, t) => v(!0, e, t),
		replaceState: (e, t) => v(!1, e, t),
		back: (e) => (e && (p = !0, m = !0), t.history.back()),
		forward: (e) => {
			e && (p = !0, m = !0), t.history.forward();
		},
		go: (e, n) => {
			d = !0, n && (p = !0, m = !0), t.history.go(e);
		},
		createHref: s,
		flush: _,
		destroy: () => {
			t.history.pushState = n, t.history.replaceState = r, t.removeEventListener(nm, x, { capture: !0 }), t.removeEventListener(tm, b);
		},
		onBlocked: () => {
			u && l !== u && (l = u);
		},
		getBlockers: a,
		setBlockers: o,
		notifyOnIndexChange: !1
	});
	return S._ignoreNextBeforeUnload = (e) => {
		m = !1;
		try {
			e = new URL(e, t.document.baseURI).href, m = /^https?:/.test(e) && (!e.includes("#") || e.split("#")[0] !== t.location.href.split("#")[0]);
		} catch {}
	}, t.addEventListener(nm, x, { capture: !0 }), t.addEventListener(tm, b), t.history.pushState = function(...e) {
		let r = n.apply(t.history, e);
		return S._ignoreSubscribers || y("PUSH"), r;
	}, t.history.replaceState = function(...e) {
		let n = r.apply(t.history, e);
		return S._ignoreSubscribers || y("REPLACE"), n;
	}, S;
}
function lm(e = { initialEntries: ["/"] }) {
	let t = e.initialEntries, n = e.initialIndex ? Math.min(Math.max(e.initialIndex, 0), t.length - 1) : t.length - 1, r = t.map((e, t) => sm(t, void 0)), i = () => um(t[n], r[n]), a = [];
	return om({
		getLocation: i,
		getLength: () => t.length,
		pushState: (e, i) => {
			n = n < t.length - 1 ? n + 1 : t.length, r[n] = i, t[n] = e, n < t.length - 1 && (t.length = n + 1, r.length = n + 1);
		},
		replaceState: (e, i) => {
			r[n] = i, t[n] = e;
		},
		back: () => {
			n = Math.max(n - 1, 0);
		},
		forward: () => {
			n = Math.min(n + 1, t.length - 1);
		},
		go: (e) => {
			n = Math.min(Math.max(n + e, 0), t.length - 1);
		},
		createHref: am,
		getBlockers: () => a,
		setBlockers: (e) => a = e
	});
}
function um(e, t) {
	let n = am(e), r = n.indexOf("#"), i = n.indexOf("?");
	if (!t) {
		let e = dm();
		t = {
			[em]: 0,
			key: e,
			__TSR_key: e
		};
	}
	return {
		href: n,
		pathname: n.slice(0, r > -1 ? i > -1 ? Math.min(r, i) : r : i > -1 ? i : n.length),
		hash: r > -1 ? n.slice(r) : "",
		search: i > -1 ? n.slice(i, r === -1 ? void 0 : r) : "",
		state: t
	};
}
function dm() {
	return (Math.random() + 1).toString(36).slice(7);
}
// ../../node_modules/@tanstack/router-core/dist/esm/router.js
function fm(e, t) {
	return e.protocol !== "http:" && e.protocol !== "https:" || e.origin !== t || !!e.username || !!e.password;
}
function pm(e) {
	return e.pathname + e.search + e.hash;
}
function mm(e) {
	return e.options.loader || e.options.beforeLoad || e.lazyFn || e.options.component?.preload || e.options.pendingComponent?.preload;
}
function hm(e, t) {
	return {
		fromLocation: t,
		toLocation: e,
		pathChanged: t?.pathname !== e.pathname,
		hrefChanged: t?.href !== e.href,
		hashChanged: t?.hash !== e.hash
	};
}
function gm({ key: e, __TSR_key: t, __TSR_index: n, __hashScrollIntoViewOptions: r, ...i }) {
	return i;
}
function _m(e, t, n, r, i, a) {
	r && (t = t.slice(0, r)), i && (n = n.slice(0, i));
	for (let r of t) {
		if (a && e._tx !== a) return;
		n.some((e) => e.routeId === r.routeId) || e.routesById[r.routeId].options.onLeave?.(r);
	}
	for (let r of n) {
		if (a && e._tx !== a) return;
		e.routesById[r.routeId].options[t.some((e) => e.routeId === r.routeId) ? "onStay" : "onEnter"]?.(r);
	}
}
var vm = class {
	constructor(e, t) {
		this.tempLocationKey = `${Math.round(Math.random() * 1e7)}`, this._scroll = { n: !0 }, this.subscribers = /* @__PURE__ */ new Set(), this._cache = /* @__PURE__ */ new Map(), this._committed = [], this.startTransition = async (e) => (e(), !1), this.update = (e) => {
			process.env.NODE_ENV !== "production" && e.notFoundRoute && console.warn("The notFoundRoute API is deprecated and will be removed in the next major version. See https://tanstack.com/router/v1/docs/framework/react/guide/not-found-errors#migrating-from-notfoundroute for more info.");
			let t = this.options;
			this.options = {
				...t,
				...e
			}, this.isServer = this.options.isServer ?? !1 ?? typeof document > "u", this.staticLocations = /* @__PURE__ */ new WeakMap(), this.protocolAllowlist = new Set(this.options.protocolAllowlist), (!this.history || this.options.history && this.options.history !== this.history) && (this.history = this.options.history ? this.options.history : cm()), this.origin = this.options.origin, this.origin ||= window?.origin && window.origin !== "null" ? window.origin : "http://localhost";
			let n = this.options.basepath ?? "/", r = this.options.rewrite, i = this.basepath !== n || t?.rewrite !== r || t?.caseSensitive !== this.options.caseSensitive;
			if (i && (this.basepath = n, this.rewrite = n !== "/" && wd(n) ? xp(n, this.options.caseSensitive, r) : r), this.history && this.updateLatestLocation(), this.options.routeTree !== this.routeTree) {
				this.routeTree = this.options.routeTree;
				let e;
				process.env.NODE_ENV, e = this.buildRouteTree(), process.env.NODE_ENV, this.setRoutes(e);
			}
			if (this.stores) i && this.stores.location.set(this.latestLocation);
			else if (this.latestLocation) {
				let e = this.getStoreConfig(this);
				this.batch = e.batch, this.stores = Ep(this.latestLocation, e), gf(this);
			}
		}, this.updateLatestLocation = () => {
			this.latestLocation = this.parseLocation(this.history.location, this.latestLocation);
		}, this.buildRouteTree = () => {
			let e = dp(this.routeTree, this.options.caseSensitive);
			return this.options.routeMasks && sp(this.options.routeMasks, e.processedTree), {
				...e,
				resolvePathCache: Ef(1e3)
			};
		}, this.subscribe = (e, t) => {
			let n = {
				eventType: e,
				fn: t
			};
			return this.subscribers.add(n), () => {
				this.subscribers.delete(n);
			};
		}, this.emit = (e) => {
			for (let t of this.subscribers) if (t.eventType === e.type) try {
				t.fn(e);
			} catch (e) {
				console.error(e);
			}
		}, this.parseLocation = (e, t) => {
			let n = ({ pathname: e, search: n, hash: r, href: i }, a) => {
				if (!this.rewrite && !/[ \x00-\x1f\x7f\u0080-\uffff]/.test(e)) {
					let i = this.options.parseSearch(n), o = this.options.stringifySearch(i);
					return {
						href: e + o + r,
						publicHref: e + o + r,
						pathname: _d(e),
						external: !1,
						searchStr: o,
						search: ad(t?.search, i),
						hash: _d(r.slice(1)),
						state: od(t?.state, a)
					};
				}
				let o = Sp(this.rewrite, new URL(i, this.origin)), s = this.options.parseSearch(o.search), c = this.options.stringifySearch(s);
				return o.search = c, {
					href: o.href.replace(o.origin, ""),
					publicHref: i,
					pathname: _d(im(o.pathname)),
					external: !!this.rewrite && fm(o, this.origin),
					searchStr: c,
					search: ad(t?.search, s),
					hash: _d(o.hash.slice(1)),
					state: od(t?.state, a)
				};
			}, r = n(e, e.state), { __tempLocation: i, __tempKey: a } = r.state;
			if (i && (!a || a === this.tempLocationKey)) {
				let e = n(i, {
					...i.state,
					__tempLocation: void 0,
					key: r.state.key,
					__TSR_key: r.state.__TSR_key
				});
				return e.maskedLocation = r, e;
			}
			return r;
		}, this.matchRoutes = (e, t, n) => typeof e == "string" ? this.matchRoutesInternal({
			pathname: e,
			search: t
		}, n) : this.matchRoutesInternal(e, t), this.getMatchedRoutes = (e) => {
			let t = Object.create(null), n = up(Cd(e), this.processedTree, !0);
			return n && Object.assign(t, n.rawParams), [
				n?.branch || [this.routesById.__root__],
				t,
				n?.route
			];
		}, this.buildLocation = (e) => {
			{
				let t = this.staticLocations.get(e);
				if (t) return t;
			}
			let t = !1, n = (n = {}) => {
				if (n.href) {
					let e = um(n.href, {});
					n = {
						...n,
						to: Sp(this.rewrite, new URL(e.pathname, this.origin)).pathname,
						search: this.options.parseSearch(e.search),
						hash: e.hash.slice(1)
					};
				}
				let r = e._fromLocation || this._pendingLocation || this.latestLocation, i, a = () => (t = !0, r), o = () => i ??= this.matchRoutesLightweight(a());
				if (process.env.NODE_ENV !== "production" && n.from && n._isNavigate) {
					let [e] = this.getMatchedRoutes(n.from), [t, r] = o(), i = ud(t, (e) => Cm(e.fullPath, n.from)), a = ud(e, (e) => Cm(e.fullPath, r));
					!i && !a && console.warn(`Could not find match for from: ${n.from}`);
				}
				let s = n.to ? `${n.to}` : ".", c = Ed(s[0] === "/" ? "" : n.unsafeRelative === "path" ? a().pathname : n.from ?? o()[1], s, this.options.trailingSlash, this.resolvePathCache), l = this.routesByPath[Cd(c)], u = c.includes("$"), d;
				if (l) d = l._branch ??= mp(l);
				else if (u) d = [];
				else {
					let [e, t, n] = this.getMatchedRoutes(c);
					d = e, this.options.notFoundRoute && (!n || n.path !== "/" && t["**"]) && (d = [...d, this.options.notFoundRoute]);
				}
				let f = u ? l?._interpolation ?? ip(!1, { fullPath: c }, 0) : void 0, p;
				for (let e of d) {
					let t = e.options.params?.stringify ?? e.options.stringifyParams;
					if (t) {
						let e = o()[3];
						if (p ??= Tm(n.params, e), !rd(p)) break;
						p === e && (p = Object.assign(id(), p));
						try {
							Object.assign(p, t(p));
						} catch {}
					}
				}
				p ??= Tm(n.params, Em(n.params, f) ? o()[3] : eh);
				let m = e.leaveParams ? c : im(_d(f ? rf(c, f, p, this.pathParamsDecoder) : c));
				if (process.env.NODE_ENV !== "production" && l && !e.leaveParams) try {
					let e = this.getMatchedRoutes(m)[2];
					e?.id !== l.id && console.warn(`Generated path "${m}" for route "${l.id}" matched route "${e?.id}" instead. This can happen when multiple route templates resolve to the same URL. Use the route template that matches the intended route, or adjust params.stringify if it changed the target path.`);
				} catch {}
				let h = th(d, e._includeValidateSearch), g = () => {
					let t = o()[2];
					if (e._includeValidateSearch && this.options.search?.strict) {
						let e = {};
						d.forEach((n) => {
							if (n.options.validateSearch) try {
								Object.assign(e, wm(n.options.validateSearch, {
									...e,
									...t
								}));
							} catch {}
						}), t = e;
					}
					return t;
				}, _ = h.length ? nh(h, g(), n) : n.search === !0 ? g() : typeof n.search == "function" ? n.search(g()) : n.search || eh, v = this.options.stringifySearch(_), y = n.hash === !0 ? a().hash : typeof n.hash == "function" ? n.hash(a().hash) : n.hash || void 0, b = y ? `#${y}` : "", x = n.state ? n.state === !0 ? a().state : typeof n.state == "function" ? n.state(a().state) : n.state : eh, S = `${m}${v}${b}`, C, w, T = !1;
				if (this.rewrite) {
					let e = new URL(S, this.origin), t = e.origin, n = Cp(this.rewrite, e);
					C = pm(e), fm(n, t) ? (w = n.href, T = !0) : w = im(pm(n));
				} else w = C = vd(S);
				return {
					publicHref: w,
					href: C,
					pathname: m,
					search: _,
					searchStr: v,
					state: x,
					hash: y ?? "",
					external: T,
					unmaskOnReload: n.unmaskOnReload
				};
			}, r = n(e);
			if (e.mask) r.maskedLocation = n({
				from: e.from,
				...e.mask
			});
			else if (this.options.routeMasks) {
				let t = cp(r.pathname, this.processedTree);
				if (t) {
					let i = Object.assign(id(), t.rawParams), { from: a, params: o, ...s } = t.route, c = Tm(o, i);
					r.maskedLocation = n({
						from: e.from,
						...s,
						params: c
					});
				}
			}
			return !t && e._fromLocation && this.staticLocations.set(e, r), r;
		}, this.commitLocation = async ({ viewTransition: e, ignoreBlocker: t, ...n }) => {
			let r = n.maskedLocation ?? n;
			if (r.external) return ym(this, r.publicHref, {
				replace: n.replace,
				ignoreBlocker: t
			});
			let i, a = Cd(this.latestLocation.href) === Cd(n.href) && cd(gm(n.state), gm(this.latestLocation.state)), o = this._commitPromise, s, c = new Promise((e) => {
				s = e;
			});
			if (c.resolve = () => {
				s(), o?.resolve();
			}, this._commitPromise = c, a) this.load();
			else {
				let { maskedLocation: r, hashScrollIntoView: a, ...o } = n;
				r && (o = {
					...r,
					state: {
						...r.state,
						__tempKey: void 0,
						__tempLocation: {
							...o,
							search: o.searchStr,
							state: {
								...o.state,
								__tempKey: void 0,
								__tempLocation: void 0,
								__TSR_key: void 0,
								key: void 0
							}
						}
					}
				}, o.unmaskOnReload ?? this.options.unmaskOnReload ?? !1) && (o.state.__tempKey = this.tempLocationKey), o.state = {
					...o.state,
					__hashScrollIntoViewOptions: a ?? this.options.defaultHashScrollIntoView ?? !0
				}, this.shouldViewTransition = e, i = n.replace ? "REPLACE" : "PUSH", this.history[i === "REPLACE" ? "replace" : "push"](o.publicHref, o.state, { ignoreBlocker: t }), this.history.subscribers.size || this.load({ action: { type: i } });
			}
			return this._scroll.n = n.resetScroll ?? !0, this._commitPromise;
		}, this.buildAndCommitLocation = ({ replace: e, resetScroll: t, hashScrollIntoView: n, viewTransition: r, ignoreBlocker: i, ...a } = {}) => {
			let o = this.buildLocation({
				...a,
				_includeValidateSearch: !0
			});
			this._pendingLocation = o;
			let s = this.commitLocation({
				...o,
				viewTransition: r,
				replace: e,
				resetScroll: t,
				hashScrollIntoView: n,
				ignoreBlocker: i
			});
			return queueMicrotask(() => {
				this._pendingLocation === o && (this._pendingLocation = void 0);
			}), s;
		}, this.navigate = async ({ to: e, reloadDocument: t, href: n, publicHref: r, ...i }) => {
			let a = n ? md(n) : void 0;
			if (a || t) {
				if (e !== void 0 || !n) {
					let t = this.buildLocation({
						to: e,
						...i
					}), a = t.maskedLocation ?? t;
					n ??= a.publicHref, r ??= a.publicHref;
				}
				let t = !a && r ? r : n;
				return ym(this, t, i);
			}
			return this.buildAndCommitLocation({
				...i,
				href: n,
				to: e,
				_isNavigate: !0
			});
		}, this.load = async (e) => {
			this.updateLatestLocation(), e?.action && (this._scroll.h = e.action.type === "PUSH" || e.action.type === "REPLACE"), await bg(this, e);
		}, this.startViewTransition = (e) => {
			let t = this.shouldViewTransition ?? this.options.defaultViewTransition;
			if (this.shouldViewTransition = void 0, t && typeof document.startViewTransition == "function") {
				let n;
				if (typeof t == "object" && window.CSS?.supports?.("selector(:active-view-transition-type(a))")) {
					let r = this.latestLocation, i = this.stores.resolvedLocation.get(), a = typeof t.types == "function" ? t.types(hm(r, i)) : t.types;
					if (a === !1) return e();
					n = {
						update: e,
						types: a
					};
				} else n = e;
				return document.startViewTransition(n).updateCallbackDone;
			}
			return e();
		}, this.invalidate = (e) => {
			let t = this._committed, n = e?.filter, r = this._preloads, i = /* @__PURE__ */ new Set(), a = (e) => {
				(!n || n(e)) && i.add(e.id);
			};
			t.forEach(a), this._cache.forEach(a), r?.forEach((e) => e.forEach(a)), this._tx?.[3].forEach(a);
			let o = [];
			for (let [e, t] of r ?? []) t.some((e) => i.has(e.id)) && (r.delete(e), o.push(e));
			let s = (t) => {
				if (i.has(t.id)) {
					let n = this.routesById[t.routeId], r = {
						...t,
						invalid: !0,
						...(e?.forcePending || t.status === "error" || t.status === "notFound") && mm(n) ? {
							status: "pending",
							error: void 0
						} : void 0
					};
					return t._flight = void 0, r;
				}
				return t;
			};
			this._committed = t.map(s);
			for (let [t, n] of this._cache) i.has(t) && (n.invalid = !0, e?.forcePending && (n.status = "pending"));
			for (let e of i) {
				let t = this._flights?.get(e);
				this._flights?.delete(e), t && !t[2] && o.push(t[1]);
			}
			for (let e of o) e.abort();
			return this.shouldViewTransition = !1, this.load({ sync: e?.sync });
		}, this.resolveRedirect = (e) => {
			let t = e.options, n = e.headers.get("Location") || t.href, r;
			if (!n) {
				let e = this.buildLocation(t);
				n = (e.maskedLocation ?? e).publicHref || "/";
			}
			if (hd.test(n) || (r = md(n)) && !this.protocolAllowlist.has(r)) throw Error(process.env.NODE_ENV === "production" ? "Redirect blocked: unsafe protocol" : `Redirect blocked: unsafe protocol in href "${n}". Allowed protocols: ${Array.from(this.protocolAllowlist).join(", ")}.`);
			if (r === "http:" || r === "https:") {
				let e = new URL(n);
				e.pathname.startsWith("//") ? n = e.href : fm(e, this.origin) || (n = pm(e), r = void 0);
			}
			return r && (t.reloadDocument = !0), t.href = n, e.headers.set("Location", n), e;
		}, this.clearCache = (e) => {
			let t = this._cache, n = this._preloads, r = e?.filter, i = [], a = [];
			for (let [e, n] of t) (!r || r(n)) && (a.push(e), i.push(n));
			let o = [];
			for (let [e, t] of n ?? []) (!r || t.some(r)) && (o.push(e), i.push(...t));
			for (let e of a) t.delete(e);
			for (let e of o) n.delete(e);
			for (let e of i) {
				let t = e._flight;
				e._flight = void 0, t && !--t[2] && (this._flights?.get(e.id) === t && this._flights.delete(e.id), o.push(t[1]));
			}
			for (let e of o) e.abort();
		}, this.loadRouteChunk = oh, this.preloadRoute = (e) => Sg(this, e), this.matchRoute = (e, t) => {
			let n = {
				...e,
				to: e.to ? Ed(e.from || "", e.to, this.options.trailingSlash, this.resolvePathCache) : void 0,
				params: e.params || {},
				leaveParams: !0
			}, r = this.buildLocation(n), i = this.stores.status.get() === "pending";
			if (t?.pending && !i) return !1;
			let a = t?.pending ?? !i ? this.latestLocation : this.stores.resolvedLocation.get() || this.stores.location.get(), o = lp(r.pathname, t?.caseSensitive ?? !1, t?.fuzzy ?? !1, a.pathname, this.processedTree);
			return !o || e.params && !cd(o.rawParams, e.params, !0) ? !1 : t?.includeSearch ?? !0 ? cd(a.search, r.search, !0) ? o.rawParams : !1 : o.rawParams;
		}, this.getStoreConfig = t, e.pathParamsAllowedCharacters?.length && (this.pathParamsDecoder = ef(e.pathParamsAllowedCharacters)), this.update({
			defaultPreloadDelay: 50,
			defaultPendingMs: 1e3,
			defaultPendingMinMs: 500,
			context: void 0,
			...e,
			caseSensitive: e.caseSensitive ?? !1,
			notFoundMode: e.notFoundMode ?? "fuzzy",
			stringifySearch: e.stringifySearch ?? Sf,
			parseSearch: e.parseSearch ?? xf,
			protocolAllowlist: e.protocolAllowlist ?? pd
		}), self.__TSR_ROUTER__ = this;
	}
	isShell() {
		return !!this.options.isShell;
	}
	get state() {
		return this.stores.__store.get();
	}
	setRoutes(e) {
		Object.assign(this, e), this.lightweightCache = /* @__PURE__ */ new WeakMap(), this.staticLocations = /* @__PURE__ */ new WeakMap();
		let t = this.options.notFoundRoute;
		t && (t.init(99999999999), this.routesById[t.id] !== t && (t._interpolation = ip(!1, t, 0)), this.routesById[t.id] = t);
	}
	matchRoutesInternal(e, t) {
		let [n, r, i] = this.getMatchedRoutes(e.pathname), a = n, o = !1;
		(i ? i.path !== "/" && r["**"] : Cd(e.pathname)) && (this.options.notFoundRoute ? a = [...a, this.options.notFoundRoute] : o = !0);
		let s = o ? rh(this.options.notFoundMode, a) : void 0, c = Array(a.length), l = this._committed, u = (e, t) => {
			let n = l[t];
			return n?.routeId === e.id ? n : e === this.options.notFoundRoute ? l.find((t) => t.routeId === e.id) : void 0;
		}, d;
		for (let n = 0; n < a.length; n++) {
			let i = a[n], o = c[n - 1], l, f, p;
			{
				let n = o?.search ?? e.search, r = o?._strictSearch ?? void 0;
				try {
					let e = wm(i.options.validateSearch, { ...n }) ?? void 0;
					l = {
						...n,
						...e
					}, f = {
						...r,
						...e
					};
				} catch (e) {
					let r = e;
					if (e instanceof bm || (r = new bm(e.message, { cause: e })), t?.throwOnError) throw r;
					l = n, f = {}, p = r;
				}
			}
			let m = "", h = "";
			try {
				m = i.options.loaderDeps?.({ search: l }) ?? "", h = m && JSON.stringify(m) || "";
			} catch (e) {
				if (t?.throwOnError) throw e;
				p ??= e;
			}
			let g = id(), _ = i._interpolation ? rf(i.fullPath, i._interpolation, r, this.pathParamsDecoder, g) : i.fullPath, v = i.id + _ + h, y = u(i, n), b = process.env.NODE_ENV !== "production" && t?._rematerialize ? void 0 : this._cache.get(v) ?? (y?.id === v ? y : void 0), x;
			if (d = b?._strictParams ?? Object.assign(g, d), !b) try {
				ih(i, d);
			} catch (e) {
				if (x = af(e) || Tf(e) ? e : new xm(e.message, { cause: e }), t?.throwOnError) throw x;
			}
			let S = y ? "stay" : "enter", C;
			if (b) C = {
				...b,
				cause: S,
				search: ad(y ? y.search : b.search, l),
				_strictSearch: f,
				searchError: p
			};
			else {
				let e = mm(i) ? "pending" : "success";
				C = {
					id: v,
					ssr: i.options.ssr,
					index: n,
					routeId: i.id,
					params: y?.params ?? d,
					_strictParams: d,
					pathname: _,
					updatedAt: Date.now(),
					search: y ? ad(y.search, l) : l,
					_strictSearch: f,
					searchError: p,
					status: e,
					isFetching: !1,
					error: void 0,
					paramsError: x,
					context: {},
					abortController: t?._controller ?? new AbortController(),
					cause: S,
					loaderDeps: y ? od(y.loaderDeps, m) : m,
					invalid: !1,
					preload: !1,
					staticData: i.options.staticData || {},
					fullPath: i.fullPath
				};
			}
			let w = s === i.id;
			C._notFound && !w && (C.error = void 0), C._notFound = w, c[n] = C;
		}
		for (let e = 0; e < c.length; e++) {
			let n = c[e];
			n.params = n.cause === "stay" ? ad(n.params, d) : d, t?._controller && (n.context = {});
		}
		return c;
	}
	matchRoutesLightweight(e) {
		let t = ed(this.stores.ids.get()), n = t ? this.stores.byRoute.get(t).get() : void 0, r = n?.id, i = this.lightweightCache.get(e);
		if (i && i[0] === r) return i[1];
		let [a, o] = this.getMatchedRoutes(e.pathname), s = ed(a), c = { ...e.search };
		for (let e of a) try {
			Object.assign(c, wm(e.options.validateSearch, c));
		} catch {}
		let l = n && n.routeId === s.id && n.pathname === e.pathname, u;
		if (l) u = n.params;
		else {
			let e = o;
			for (let t of a) try {
				ih(t, e);
			} catch {}
			u = e;
		}
		let d = [
			a,
			s.fullPath,
			c,
			u
		];
		return this.lightweightCache.set(e, [r, d]), d;
	}
};
async function ym(e, t, { replace: n, ignoreBlocker: r }) {
	if (gd(t, e.protocolAllowlist)) process.env.NODE_ENV !== "production" && console.warn(`Blocked navigation to dangerous protocol: ${t}`);
	else {
		if (!r) {
			let t = e.history._getBlockers();
			for (let r of t) if (r?.blockerFn && await r.blockerFn({
				currentLocation: e.history.location,
				nextLocation: e.history.location,
				action: n ? "REPLACE" : "PUSH"
			})) return;
		}
		e.history._ignoreNextBeforeUnload?.(t), n ? window.location.replace(t) : window.location.href = t;
	}
}
process.env.NODE_ENV !== "production" && (vm.prototype._replaceRouteChunk = function(e, t) {
	e.lazyFn = t ?? e.lazyFn, e._lazy = void 0;
}, vm.prototype._refreshRoute = async function() {
	this._serverResult = void 0, this.updateLatestLocation(), await xg(this);
});
var bm = class extends Error {}, xm = class extends Error {}, Sm = (e) => e.endsWith("/") && e.length > 1 ? e.slice(0, -1) : e;
function Cm(e, t) {
	return Sm(e) === Sm(t);
}
function wm(e, t) {
	if (e == null) return {};
	if ("~standard" in e) {
		let n = e["~standard"].validate(t);
		if (n instanceof Promise) throw new bm("Async validation not supported");
		if (n.issues) throw new bm(JSON.stringify(n.issues, void 0, 2), { cause: n });
		return n.value;
	}
	return "parse" in e ? e.parse(t) : typeof e == "function" ? e(t) : {};
}
function Tm(e, t) {
	if (e === void 0 || e === !0) return t;
	let n = Object.create(null);
	return e === !1 || e === null ? n : typeof e == "function" ? (Object.assign(n, t), Object.assign(n, e(n))) : Object.assign(n, t, e);
}
function Em(e, t) {
	return typeof e == "function" ? !0 : !t || e === !1 || e === null ? !1 : e === void 0 || e === !0 || t.some((t) => typeof t != "string" && !nd.call(e, t[1]));
}
var eh = Object.freeze({});
function th(e, t) {
	let n = [];
	for (let r = 0; r < e.length; r++) {
		let i = e[r].options;
		"search" in i ? i.search?.middlewares && n.push(...i.search.middlewares) : (i.preSearchFilters || i.postSearchFilters) && n.push(({ search: e, next: t }) => {
			let n = t(i.preSearchFilters ? i.preSearchFilters.reduce((e, t) => t(e), e) : e);
			return i.postSearchFilters ? i.postSearchFilters.reduce((e, t) => t(e), n) : n;
		});
		let a = i.validateSearch;
		t && a && n.push(({ search: e, next: t, meta: n }) => {
			let r = t(e);
			try {
				let e = wm(a, r);
				if (n && e) for (let t in e) t in r || (n.defaulted ||= /* @__PURE__ */ new Map()).set(t, e[t]);
				return {
					...r,
					...e
				};
			} catch {}
			return r;
		});
	}
	return n;
}
function nh(e, t, n) {
	let r = (t, i, a) => {
		if (t >= e.length) {
			if (!n.search) return {};
			if (n.search === !0) return i;
			let e = td(n.search, i);
			return a && (a.explicit = e), e;
		}
		return e[t]({
			search: i,
			next: (e, n) => {
				if (n) {
					let n = a || {};
					return {
						search: r(t + 1, e, n),
						meta: n
					};
				}
				return r(t + 1, e, a);
			},
			meta: a
		});
	};
	return r(0, t);
}
function rh(e, t) {
	if (e !== "root") {
		let e;
		for (let n = t.length - 1; n >= 0; n--) {
			let r = t[n];
			if (r.options.notFoundComponent) return r.id;
			e ||= r.children && r.id;
		}
		if (e) return e;
	}
	return Cf;
}
function ih(e, t) {
	let n = e.options.params?.parse ?? e.options.parseParams;
	n && Object.assign(t, n(t));
}
function ah(e, t) {
	return e.options[t]?.preload?.();
}
function oh(e, t, n) {
	let r = () => t === !1 ? void 0 : t ? ah(e, t) : function(e, t) {
		let n = ah(e, "component"), r = ah(e, "pendingComponent");
		return t && (r ? r = r.then(t) : t()), n && r ? Promise.all([n, r]).then(() => {}) : n ?? r;
	}(e, n), i = e._lazy;
	if (i) return i === !0 ? r() : i.then(r);
	if (!e.lazyFn) return r();
	let a = e.lazyFn().then((t) => {
		if (process.env.NODE_ENV === "production" || e._lazy === a) {
			let { id: n, ...r } = t.options;
			Object.assign(e.options, r), e._lazy = !0;
		}
	}, (t) => {
		throw (process.env.NODE_ENV === "production" || e._lazy === a) && (e._lazy = void 0), t;
	});
	return e._lazy = a, a.then(r);
}
function sh(e) {
	let t = e.findIndex((e) => e.status !== "success" || e._notFound) + 1;
	return t && t < e.length ? e.slice(0, t) : e;
}
var ch = 0, lh = 1, uh = 2, dh = 3, fh = [4];
function ph(e) {
	return typeof e[0] == "number";
}
function mh(e, t) {
	return t.aborted ? Promise.race([Promise.reject(t), e]) : new Promise((n, r) => {
		let i = () => r(t);
		t.addEventListener("abort", i, { once: !0 }), Promise.resolve(e).then(n, r).then(() => t.removeEventListener("abort", i));
	});
}
function hh(e, t) {
	return e.routesById[t.routeId];
}
function gh(e, t, n) {
	return Tf(e) ? [dh, e] : af(e) ? (e.routeId ||= n, [uh, e]) : t ? (typeof e?.then == "function" && (e = Error("A Promise was thrown", { cause: e })), [lh, e]) : [ch, e];
}
function _h(e, t) {
	let n = gh(t, !0, e.id);
	if (n[0] !== lh) return n;
	try {
		e.options.onError?.(n[1]);
	} catch (t) {
		n = gh(t, !0, e.id);
	}
	return n;
}
function vh(e, t, n, r, i) {
	return i[0].signal.aborted ? fh : sg(e, t, n, _h(n, r), i);
}
async function yh(e, t, n, r, i, a) {
	let [o, s] = t, c = n[0].signal, l = !!n[3];
	for (let i = n[6] ?? 0; i < r; i++) {
		let r = s[i], u = hh(e, r);
		r.abortController = n[0];
		let d = s[i - 1]?.context ?? e.options.context ?? {}, f = {
			params: r.params,
			location: o,
			navigate: (t) => e.navigate({
				...t,
				_fromLocation: o
			}),
			buildLocation: e.buildLocation,
			cause: l ? "preload" : r.cause,
			abortController: n[0],
			preload: l,
			matches: s,
			routeId: u.id
		};
		try {
			let e = r._ctx ||= u.options.context ? u.options.context({
				...f,
				deps: r.loaderDeps,
				context: d
			}) || {} : void 0;
			r.context = {
				...d,
				...e
			};
		} catch (a) {
			return xh(e, r), [i, vh(e, t, u, a, n)];
		}
		if (c.aborted) return [i, fh];
		let p = r.paramsError ?? r.searchError;
		if (p !== void 0) return xh(e, r), [i, vh(e, t, u, p, n)];
		let m = u.options.beforeLoad;
		if (!m) continue;
		let h = r.status;
		i >= a && (r.status = "pending", n[7]?.());
		try {
			wh(e, r, "beforeLoad", n[0]);
			let a = m({
				...f,
				search: r.search,
				context: r.context,
				...e.options.additionalContext
			}), o = await (typeof a?.then == "function" ? mh(a, c) : a);
			if (c.aborted) return [i, fh];
			let s = sg(e, t, u, gh(o, !1, u.id), n);
			if (s[0] !== ch) return xh(e, r), [i, s];
			r.context = {
				...r.context,
				...o
			};
		} catch (a) {
			return xh(e, r), [i, vh(e, t, u, a, n)];
		} finally {
			r.status = h, wh(e, r, !1, n[0]);
		}
	}
	i();
}
function bh(e, t, n) {
	if (!(!n || --n[2])) {
		if (e._flights?.get(t.id) === n) {
			let n = e._tx;
			if (n && !n[0].signal.aborted && !n[3].includes(t) && n[3].some((e) => e.id === t.id) && n[3].some((e) => e.isFetching === "beforeLoad")) return;
			e._flights.delete(t.id);
		}
		return n[1];
	}
}
function xh(e, t) {
	let n = t._flight;
	t._flight = void 0, bh(e, t, n)?.abort();
}
function Sh(e, t, n, r) {
	let i = [];
	for (let a of t) if (!n?.includes(a)) {
		let t = a._flight;
		if (a._flight = void 0, r && t?.[2] === 1 && e._flights?.get(a.id) === t && n?.some((e) => e.id === a.id)) t[2] = 0;
		else {
			let n = bh(e, a, t);
			n && i.push(n);
		}
	}
	for (let e of i) e.abort();
}
function Ch(e) {
	for (let t of e) {
		let e = t._flight;
		e && e[2]++;
	}
}
function wh(e, t, n, r) {
	if (t.isFetching = n, r && e._tx?.[0] !== r) return;
	let i = e.stores.byRoute.get(t.routeId), a = i?.get();
	a?.id === t.id && i.set({
		...a,
		isFetching: n
	});
}
function Th(e, t, n, r, i, a, o) {
	let s = t[0];
	return {
		params: n.params,
		location: s,
		navigate: (t) => e.navigate({
			...t,
			_fromLocation: s
		}),
		cause: o ? "preload" : n.cause,
		abortController: i,
		preload: o,
		deps: n.loaderDeps,
		parentMatchPromise: a,
		context: n.context,
		route: r,
		...e.options.additionalContext
	};
}
async function Eh(e, t, n, r, i, a, o) {
	let s = o[0], c = s.signal;
	if (c.aborted) return fh;
	if (!i) return [ch, void 0];
	let l = n._flight;
	wh(e, n, "loader", s);
	try {
		if (!l) {
			let s = new AbortController();
			l = [
				Promise.resolve().then(() => i(Th(e, t, n, r, s, a, !!o[3]))).then((e) => gh(e, !1, r.id), (e) => gh(e, !0, r.id)).then((t) => (t[0] !== ch && e._flights?.get(n.id) === l && (e._flights.delete(n.id), l[2] || s.abort()), t[0] === lh && l[2] ? _h(r, t[1]) : t)),
				s,
				1
			], (e._flights ??= /* @__PURE__ */ new Map()).set(n.id, l);
		}
		return n._flight = l, n.abortController = l[1], sg(e, t, r, await mh(l[0], c), o);
	} catch (t) {
		if (t !== c || !c.aborted) throw t;
		return xh(e, n), fh;
	} finally {
		wh(e, n, !1, s);
	}
}
function eg(e, t, n) {
	t[0] !== dh && (e.status = "success", e.error = void 0, t[0] === ch ? (e.loaderData = t[1], e.invalid = !1, e.updatedAt = Date.now(), e.preload = n) : e.invalid = !0);
}
function tg(e, t, n) {
	let r = e._cache.get(t.id);
	if (r !== n || e._committed.some((e) => e.id === t.id && e._flight === t._flight)) return;
	let i = {
		...t,
		_notFound: void 0,
		context: {}
	};
	i._flight && i._flight[2]++, e._cache.set(t.id, i), r && xh(e, r);
}
function ng(e, t) {
	return t[0] === lh || t[0] === uh ? {
		...e,
		status: t[0] === lh ? "error" : "notFound",
		error: t[1],
		_flight: void 0
	} : e;
}
function rg(e, t, n, r, i, a, o) {
	let s = t[1][n], c = hh(e, s), l = !!a[3], u = e._cache.get(s.id), d, f = !1, p;
	try {
		if (s.status === "success" && (typeof (d = c.options.shouldReload) == "function" && (d = d(Th(e, t, s, c, a[0], i, l))), a[0].signal.aborted && (p = fh)), !p) {
			if (s.status !== "success") f = !0;
			else {
				let t = l || s.preload ? c.options.preloadStaleTime ?? e.options.defaultPreloadStaleTime ?? 3e4 : c.options.staleTime ?? e.options.defaultStaleTime ?? 0;
				f = !!(s.invalid || d || d === void 0 && Date.now() - s.updatedAt >= t && (a[5] || s.cause === "enter" || a[2].some((e) => e.routeId === s.routeId && e.id !== s.id)));
			}
		}
	} catch (n) {
		s.invalid = !0, xh(e, s), p = vh(e, t, c, n, a);
	}
	let m = c.options.loader, h = typeof m == "function", g = h ? m : m?.handler, _ = !l || c.options.preload !== !1, v = _ && m && !(process.env.NODE_ENV !== "production" && e._tx?.[6]) ? e._flights?.get(s.id) : void 0;
	v === s._flight || p ? v = void 0 : v && !f && !l && d === void 0 ? f = !0 : f || (v = void 0);
	let y = !(!m || !f || s.status !== "success" || l || a[4] || ((h ? void 0 : m.staleReloadMode) ?? e.options.defaultStaleReloadMode) === "blocking"), b = f && _, x = b && !y && (s.status !== "success" || !!m), S = n >= o ? a[7] : void 0, C = c.lazyFn && c._lazy !== !0 ? S : void 0;
	if (b && !m && (s.invalid = !1, s.updatedAt = Date.now()), v && v[2]++, x) {
		let t = s._flight;
		s._flight = v, bh(e, s, t)?.abort(), n >= o && (s.status = "pending"), S?.();
	}
	b || (s.isFetching = !1);
	let w = !p && x ? Eh(e, t, s, c, g, i, a).then((t) => (eg(s, t, l), t[0] === ch && (m && !a[0].signal.aborted && tg(e, s, u), n >= o && (s.status = "pending")), t)) : Promise.resolve(p ?? [ch, s.loaderData]), T = (async () => {
		try {
			let e = oh(c, void 0, C);
			e && await mh(e, a[0].signal);
		} catch (r) {
			if (!t[1].some((e, t) => t <= n && (e.status === "error" || e.status === "notFound" || e._notFound))) return [n, vh(e, t, c, r, a)];
		}
		let r = await w;
		x && r[0] === ch && s.status === "pending" && !a[0].signal.aborted && (s.status = "success", S?.());
	})();
	if (r.push([
		n,
		w,
		T
	]), !y) return w.then((e) => ng(s, e));
	let E = {
		...s,
		status: "pending",
		preload: !1,
		_flight: v
	};
	s.invalid = !1, s.isFetching = "loader";
	let D = Eh(e, t, E, c, g, i, a).then((e) => (s.isFetching = !1, eg(E, e, !1), e));
	return (t[2] ??= []).push([
		n,
		D,
		T,
		E
	]), D.then((e) => ng(E, e));
}
async function ig(e, t, n, r, i = 0) {
	let a = n?.[1][1], o = a?.routeId ? t.findIndex((e) => e.routeId === a.routeId) : n?.[0] ?? t.length - 1;
	o < 0 && (o = 0);
	for (let n = o; n >= 0; n--) {
		let i = hh(e, t[n]);
		try {
			let e = oh(i, !1);
			e && await mh(e, r);
		} catch (e) {
			if (e === r && r.aborted) throw e;
		}
		if (i.options.notFoundComponent) return n;
	}
	return a?.routeId ? o : i;
}
function ag(e, t) {
	t[2] &&= (Sh(e, t[2].map((e) => e[3])), void 0);
}
async function og(e, t, n, r) {
	let i;
	try {
		await Promise.all(e.map((e) => e[1].then(async (t) => {
			let a = e[0];
			if (!(r && a >= await r)) {
				if (t[0] >= dh) throw [a, t];
				!i && t[0] !== ch && (i = [a, t], await Promise.all((n ?? []).map((e) => {
					if (!(e[0] <= a)) return e[1].then((t) => {
						if (t[0] === dh) throw [e[0], t];
					});
				})));
			}
		})));
	} catch (e) {
		return e;
	}
	return t ?? i;
}
function sg(e, t, n, r, i, a) {
	for (; r[0] === dh;) {
		let o = r[1], s = o.options;
		try {
			if ((s.href || o.headers.has("Location")) && (e.resolveRedirect(o), s.reloadDocument) || (s.reloadDocument ? i[3] : i[1] >= 20)) return r;
			let n = e.buildLocation({
				...s,
				_fromLocation: t[0],
				_includeValidateSearch: !0
			}), a = n.maskedLocation ?? n;
			if (a.external) {
				let t = o.clone();
				return t.options = { ...s }, t.headers.set("Location", a.publicHref), e.resolveRedirect(t), i[3] ? [dh, t] : [
					dh,
					t,
					a
				];
			}
			return [
				dh,
				o,
				n
			];
		} catch (e) {
			r = a ? [lh, e] : _h(n, e), a = !0;
		}
	}
	return r;
}
async function cg(e, t, n, r, i, a) {
	let o = t[1], s = await i, c = !1, l = o.findIndex((e) => e._notFound), u = (t) => t[1][0] === uh ? ig(e, o, t, r.signal) : t[0], d = l < 0 ? o.length : l;
	if ((s?.[1][0] ?? 0) >= dh) d = 0;
	else if (s) {
		d = s[2] ??= await u(s);
		for (let e of n) {
			if (e[0] >= d) break;
			let t = await e[1];
			if (t[0] !== ch && t[0] < dh && !("loaderData" in o[e[0]])) {
				s = [e[0], t], d = s[2] = await u(s);
				break;
			}
		}
	}
	for (let e of n) {
		if (e[0] >= d) break;
		let t = await e[2];
		if (t) {
			s = t;
			break;
		}
	}
	if ((s?.[1][0] ?? 0) >= dh) {
		let n = s[1];
		if (n[0] !== dh || n[1].options.reloadDocument || n[2]) return ag(e, t), n;
		c = !0, s = [0, [lh, /* @__PURE__ */ Error("Too many redirects")]];
	}
	let f = s ? s[2] ?? await u(s) : l;
	if (f >= 0) {
		let i = s?.[1], l = i?.[0], u = o[f], d = i?.[1], p = () => {
			i && (u._notFound = void 0, l === lh ? u.status = "error" : (d.routeId = u.routeId, u.routeId === e.routeTree.id ? (u.status = "success", u._notFound = !0) : u.status = "notFound"), u.error = d, u.isFetching = !1);
		};
		p(), i || a?.();
		let m = hh(e, u);
		try {
			await mh(i ? Promise.resolve().then(() => oh(m, l === lh ? "errorComponent" : "notFoundComponent")) : Promise.all([oh(m), oh(m, "notFoundComponent")]), r.signal);
		} catch (n) {
			if (n === r.signal && r.signal.aborted) return ag(e, t), fh;
		}
		i ? c && (r.abort(), await Promise.all([
			...n.map((e) => e[1]),
			...n.map((e) => e[2]),
			...(t[2] ?? []).map((e) => e[1])
		]), ag(e, t), Sh(e, o), p()) : u.status = "success";
	}
	return t;
}
async function lg(e, t, n, r = 0, i = t[1].length) {
	let a = t[1];
	for (let t = r; t < i; t++) {
		let r = a[t], i = hh(e, r).options;
		if (i.head || i.scripts) try {
			let t = {
				ssr: e.options.ssr,
				matches: a,
				match: r,
				params: r.params,
				loaderData: r.loaderData
			}, [o, s] = await mh(Promise.all([i.head?.(t), i.scripts?.(t)]), n);
			r.meta = o?.meta, r.links = o?.links, r.headScripts = o?.scripts, r.styles = o?.styles, r.scripts = s;
		} catch (e) {
			if (e === n && n.aborted) break;
			console.error(e);
		}
		if (r.status !== "success" || r._notFound) break;
	}
	return t;
}
async function ug(e, t, n, r) {
	let i = [t, n], a = r[0].signal, o;
	try {
		let t = e.stores.matches.get(), s = n.findIndex((e) => e._notFound);
		if (e.options.notFoundMode !== "root" && s >= 0) {
			let t = await ig(e, n, void 0, a, s);
			n[s]._notFound = void 0, n[t]._notFound = !0, s = t;
		}
		let c = s < 0 ? n.length : s + 1, l = 0;
		for (; l < c && l !== s;) {
			let e = n[l], i = r[2][l], a = t[l];
			if (i?.id !== e.id || i.status !== "success" || e.preload || a?.id !== e.id || a.status !== "success" || (l++, i._notFound || a._notFound)) break;
		}
		let u = [], d = r[6] ?? 0, f = d ? Promise.resolve(n[d - 1]) : void 0, p = () => {
			for (let t = d; t < c && !a.aborted; t++) f = rg(e, i, t, u, f, r, l);
		}, m = await yh(e, i, r, c, p, l);
		if (m) {
			if (r[4] = !0, c = m[0], m[1][0] === uh) {
				let t = await ig(e, n, m, a);
				m[2] = t, c = Math.min(c, t + 1);
			} else m[1][0] >= dh && (c = 0);
			p();
		}
		if (!a.aborted && !r[3]) {
			let t = [];
			for (let [n, r] of e._flights ?? []) r[2] || (e._flights.delete(n), t.push(r[1]));
			for (let e of t) e.abort();
		}
		let h = cg(e, i, u, r[0], og(u, m, i[2]), r[7]);
		i[2]?.length && (i[3] = og(i[2], void 0, void 0, h.then((e) => ph(e) ? 0 : sh(n).length, () => 0))), o = await h;
	} catch (t) {
		if (ag(e, i), t === a && a.aborted) return fh;
		throw t;
	}
	return ph(o) ? o : lg(e, o, a, r[6] === n.length ? r[6] : 0);
}
function dg(e, t) {
	if (e._tx !== t) return;
	let n = t[3], r = e.stores.matches.get(), i = e._pending;
	for (let a = 0; a < n.length; a++) {
		let o = n[a], s = o.status === "success" && !o._notFound, c = r[a]?.id === o.id && r[a]?.status === "pending";
		if (s && !c) continue;
		let l = hh(e, o), u = s || o.invalid ? 0 : l.options.pendingMs ?? e.options.defaultPendingMs, d = l.options.pendingComponent ?? e.options.defaultPendingComponent;
		if (!d || typeof u != "number" || u === 1e400) {
			i && (i[0] = t, i[2] = 0, i[4] = !0);
			return;
		}
		let f = l.options.pendingMinMs ?? e.options.defaultPendingMinMs ?? 0, p = !1;
		if (i?.[1] === o.id ? (p = i[0] !== t, i[0] = t) : (clearTimeout(i?.[3]), e._pending = i = void 0), i || (e._pending = i = [
			t,
			o.id,
			c ? Date.now() + f : t[4] + u,
			void 0,
			c || void 0,
			d
		]), i[4] && !p && i[5] === d) return;
		if (i[5] = d, !i[4]) {
			clearTimeout(i[3]);
			let n = i[2] - Date.now();
			if (n > 0) {
				i[3] = setTimeout(() => dg(e, t), n);
				return;
			}
			i[2] = 0;
		}
		let m = n.map((e) => ({
			...e,
			_flight: void 0
		}));
		m[a].status = "pending";
		let h = i[4] = e.startTransition(() => e.stores.setMatches(m), m).then((t) => (t && e._pending === i && i[4] === h && !i[2] && (i[2] = Date.now() + f), t));
		return;
	}
}
function fg(e, t) {
	let n = e._pending;
	e._tx !== t && e._tx?.[3].some((e) => e.id === n?.[1]) || (clearTimeout(n?.[3]), e._pending = void 0);
}
async function pg(e, t) {
	let n = e._pending;
	if (!n) return;
	clearTimeout(n[3]);
	let r = n[2] - Date.now();
	if (!n[4] || r <= 0 || !sh(t[3]).some((e) => e.id === n[1])) return;
	let i;
	try {
		await mh(new Promise((e) => {
			i = setTimeout(e, r);
		}), t[0].signal);
	} catch {}
	clearTimeout(i);
}
function mg(e, t) {
	e._committed = t, e.stores.setMatches(t);
}
function hg(e, t, n, r) {
	let i = e._committed, a = e._lifecycleEnd, o = e._cache;
	for (let e of n) e.preload = !1, r && (e._assetEnd = void 0);
	let s = sh(n).length, c = /* @__PURE__ */ new Map();
	if (process.env.NODE_ENV === "production" || !t[6]) {
		let t = Date.now(), r = /* @__PURE__ */ new Set();
		for (let e = 0; e < n.length; e++) {
			let t = n[e];
			(e < s || t.status === "success") && r.add(t.id);
		}
		for (let n of [...i, ...o.values()]) {
			if (n.status !== "success" || r.has(n.id)) continue;
			let i = hh(e, n);
			!i.options.loader || t - n.updatedAt >= (n.preload ? i.options.preloadGcTime ?? e.options.defaultPreloadGcTime ?? 3e5 : i.options.gcTime ?? e.options.defaultGcTime ?? 3e5) || c.set(n.id, o.get(n.id) === n ? n : {
				...n,
				_flight: void 0,
				isFetching: !1,
				context: {}
			});
		}
	}
	t[3] = [], e._cache = c;
	let l = e._lifecycleEnd = n.findIndex((e) => e.status === "error" || e.status === "notFound" || e._notFound) + 1;
	if (mg(e, n), Sh(e, [...o.values(), ...i].filter((e) => e._flight && c.get(e.id) !== e), n), process.env.NODE_ENV !== "production") {
		let n = t[6]?.[0];
		n && e._handoff === n && n[1]();
	}
	_m(e, i, n, a, l, t);
}
async function gg(e, t) {
	let n = e._tx;
	for (; n && n !== t;) t = n, await n[5], n = e._tx;
}
function _g(e, t, n) {
	let r = n[1].options, i = n[2];
	if (!i) return e.navigate({
		...r,
		replace: !0,
		ignoreBlocker: !0
	});
	if (r.reloadDocument) return e.navigate({
		href: (i.maskedLocation ?? i).publicHref,
		reloadDocument: !0,
		replace: !0,
		ignoreBlocker: !0
	});
	i._redirects = t[1] + 1, e._pendingLocation = i;
	let a = e.commitLocation({
		...i,
		viewTransition: r.viewTransition,
		replace: !0,
		resetScroll: r.resetScroll,
		hashScrollIntoView: r.hashScrollIntoView,
		ignoreBlocker: !0
	});
	return queueMicrotask(() => {
		e._pendingLocation === i && (e._pendingLocation = void 0);
	}), a;
}
async function vg(e, t, n, r, i) {
	let a = n.map((e) => ({ ...e }));
	Ch(a);
	for (let t of r) xh(e, a[t[0]]), a[t[0]] = t[3];
	let o = [t[2], a], s;
	try {
		s = await cg(e, o, r, t[0], i);
	} catch (t) {
		throw Sh(e, a), t;
	}
	if (ph(s)) Sh(e, a), s[0] === dh && e._tx === t && e._committed === n && await _g(e, t, s);
	else if (await lg(e, s, t[0].signal), e._tx !== t || e._committed !== n) Sh(e, a);
	else {
		for (let t of a) {
			let n = e._cache.get(t.id);
			n?._flight && n._flight === t._flight && (e._cache.delete(t.id), xh(e, n));
		}
		mg(e, a), Sh(e, n, a);
	}
}
async function yg(e, t, n, r, i, a) {
	let o = await ug(e, t[2], t[3], [
		t[0],
		t[1],
		e._committed,
		void 0,
		i,
		n,
		a,
		r
	]);
	if (ph(o)) {
		let n = o[0] === dh && e._tx === t;
		if ((!n || o[1].options.reloadDocument) && fg(e, t), Sh(e, t[3]), t[3] = [], !n) return;
		if (e._tx !== t) {
			fg(e, t);
			return;
		}
		process.env.NODE_ENV !== "production" && t[6] && (e._refreshNextLoad = !0), await _g(e, t, o);
		return;
	}
	let s = o[1];
	if (e._tx === t && await pg(e, t), e._tx !== t) {
		fg(e, t), Sh(e, s), ag(e, o);
		return;
	}
	let c = t[2], l = hm(c, e.stores.resolvedLocation.get()), u = o[2];
	await e.startViewTransition(async () => {
		if (e._tx === t && await pg(e, t), e._tx !== t) {
			fg(e, t), Sh(e, s), ag(e, o);
			return;
		}
		let n = await e.startTransition(() => {
			fg(e, t), hg(e, t, s, a), e._tx === t && (e.emit({
				type: "onLoad",
				...l
			}), e._tx === t && e.emit({
				type: "onBeforeRouteMount",
				...l
			}));
		}, s);
		process.env.NODE_ENV !== "production" && t[6] && (t[6] = void 0), e._tx === t ? (u?.length && vg(e, t, s, u, o[3]).catch(console.error), e.batch(() => {
			e.stores.resolvedLocation.set(c), e.stores.status.set("idle"), e._tx === t && e.emit({
				type: "onResolved",
				...l
			}), n && e._tx === t && e.emit({
				type: "onRendered",
				...l
			});
		}), e._tx === t && (e._commitPromise?.resolve(), e._commitPromise = void 0)) : ag(e, o);
	});
}
async function bg(e, t) {
	let n = !1;
	process.env.NODE_ENV !== "production" && (n = !!e._refreshNextLoad || !!e._tx?.[6]);
	let r = e._tx, i = e.stores.resolvedLocation.get(), a = i ?? e.stores.location.get(), o = e.latestLocation, s = e._pendingLocation, c = s?.href === o.href ? s._redirects ?? 0 : 0, l = e._handoff, u = n ? void 0 : l?.[0](), d = new AbortController(), f = e._preflight;
	if (e._preflight = d, !n && !u && l?.[1](), f?.abort(), !d.signal.aborted) {
		let t = hm(o, i);
		e.emit({
			type: "onBeforeNavigate",
			...t
		}), d.signal.aborted || e.emit({
			type: "onBeforeLoad",
			...t
		});
	}
	if (d.signal.aborted) {
		await gg(e, r);
		return;
	}
	let p = a.href === o.href, m = d, h = process.env.NODE_ENV !== "production" && n ? e.matchRoutes(o, {
		_controller: d,
		_rematerialize: !0
	}) : e.matchRoutes(o, { _controller: d });
	Ch(h);
	let g = u ? l[1](h) : void 0;
	if (g ? m = u : u?.abort(), d.signal.aborted) {
		Sh(e, h), await gg(e, r);
		return;
	}
	e._preflight = void 0;
	let _, v = () => yg(e, b, p, () => dg(e, b), t?.sync, g), y = t?.sync ? new Promise((e) => _ = e) : Promise.resolve().then(v), b = [
		m,
		c,
		o,
		h,
		Date.now(),
		y.then(() => gg(e, b))
	];
	if (process.env.NODE_ENV !== "production" && n && (b[6] = [l], e._refreshNextLoad = void 0), e._tx = b, r) {
		for (let t of e.stores.matches.get()) {
			if (e._tx !== b) break;
			t.isFetching && wh(e, t, !1);
		}
		r[0].abort(), Sh(e, r[3], b[3], !0);
	}
	e._tx === b ? (e.batch(() => {
		e.stores.status.set("pending"), e.stores.location.set(o);
	}), (g || !e._committed.length && h[0]?.status !== "success" && !h.some((e) => e._notFound)) && dg(e, b), _?.(v()), await b[5]) : (Sh(e, b[3]), b[3] = [], _?.(), await gg(e, b));
}
async function xg(e) {
	let t = e._tx;
	t && !t[6] && e.stores.status.get() === "pending" && (await t[5], e._tx !== t && await gg(e, t)), e._flights?.clear(), e.clearCache(), e._refreshNextLoad = !0, await bg(e, { sync: !0 });
}
async function Sg(e, t) {
	if (process.env.NODE_ENV !== "production" && (e._refreshNextLoad || e._tx?.[6])) return;
	let n = e.buildLocation(t);
	for (let t = 0;; t++) {
		let r = e._committed, i = new AbortController(), a, o, s;
		try {
			try {
				a = e.matchRoutes(n, { _controller: i }), Ch(a), o = (e._preloads ??= /* @__PURE__ */ new Map()).set(i, a), s = await ug(e, n, a, [
					i,
					t,
					r,
					!0
				]);
			} finally {
				o && (o = o.delete(i), Sh(e, a)), i.abort();
			}
			if (!ph(s)) return s[1];
			if (!o || s.length < 3 || process.env.NODE_ENV !== "production" && (e._refreshNextLoad || e._tx?.[6])) return;
			n = s[2];
		} catch (e) {
			af(e) || console.error(e);
			return;
		}
	}
}
// ../../node_modules/@tanstack/react-router/dist/esm/matchContext.js
function Cg(e, t) {
	let n = e.stores.location, r = /* @__PURE__ */ new Set(), i, a, o = (n) => {
		(function(e, t, n) {
			let r = e._tx;
			return t && r?.[2] === n && !r[3].some((e) => e.routeId === t);
		})(e, t, n) || (i = n, r.forEach((e) => e()));
	};
	return [() => i ?? n.get(), (e) => (r.size || (i = n.get(), a = n.subscribe(o).unsubscribe), r.add(e), () => {
		r.delete(e), r.size || (a(), i = void 0);
	})];
}
var wg = oo.createContext(void 0), Tg = oo.createContext(void 0);
// ../../node_modules/@tanstack/react-store/dist/useSelector.js
function Eg(e, t) {
	return e === t;
}
function e_(e, t = (e) => e, n) {
	let r = n?.compare ?? Eg, i = q((t) => {
		let { unsubscribe: n } = e.subscribe(t);
		return n;
	}, [e]), a = q(() => e.get(), [e]);
	return ei(i, a, a, t, r);
}
// ../../node_modules/@tanstack/react-router/dist/esm/useMatch.js
var t_ = {};
function n_(e, t) {
	let n = oo.useRef();
	return (r) => {
		let i = e?.select ? e.select(r) : r;
		return e?.structuralSharing ?? t.options.defaultStructuralSharing ? n.current = od(n.current, i) : i;
	};
}
function r_(e) {
	let t = ce(), n = oo.useContext(e.from ? Tg : wg), r = e.from ?? n, i = t.stores.getMatchStore(r), a = n_(e, t), o = e_(i, (e) => e ? a(e) : t_);
	if (o !== t_) return o;
	if (e.shouldThrow ?? !0) {
		if (process.env.NODE_ENV !== "production") throw Error(`Invariant failed: Could not find ${e.from ? `an active match from "${e.from}"` : "a nearest match!"}`);
		bd();
	}
}
// src/components/NavigationShellRail.tsx
function i_({ items: e, placement: t, showFade: n, reserveSpace: r }) {
	let i = B(), a = A();
	return /* @__PURE__ */ Q(tu, {
		showFade: n,
		reserveSpace: r,
		placement: t,
		items: e.map((e, n) => {
			let r = `navigation-shell-item-${t}-${String(n)}`;
			return {
				key: r,
				slug: a(r, "action"),
				content: e
			};
		}),
		attributes: (e, t) => ({
			...i.attrs(e, t),
			...e === "navigation-rail-wrapper" || e === "navigation-rail-inner" ? {} : { id: i.id(e, t) }
		})
	});
}
// src/context/navigationShell.tsx
var a_ = () => ({
	top: {},
	bottom: {}
}), o_ = "default", s_ = (e) => !!e, c_ = (e) => Object.values(e).filter(s_), l_ = (e) => c_(e).sort((e, t) => e.order - t.order).flatMap((e) => e.items), u_ = (e) => {
	let t = c_(e);
	return t.length === 0 || t.some((e) => e.reserveSpace === !0) ? !0 : t.some((e) => e.reserveSpace === "compact") ? "compact" : !1;
}, d_ = (e, t) => e.length === t.length && e.every((e, n) => e === t[n]), f_ = (e, t) => Object.hasOwn(e, t) ? Object.fromEntries(Object.entries(e).filter(([e]) => e !== t)) : null, p_ = co(void 0), m_ = co(void 0), h_ = co(void 0);
function g_({ scrollContainerRef: e, children: t, beforeTopRail: n, themeStyles: r }) {
	let [i, a] = Z(() => a_()), o = X(0), [s, c] = Z(null), [l, u] = Z(null), [d, f] = Z(null), [p, m] = Z(null), [h, g] = Z(0), [_, v] = Z(!1), y = q((e) => {
		c(e);
	}, []), b = q((e) => {
		f(e), e || g(0);
	}, []), x = Y(() => ({
		top: l_(i.top),
		bottom: l_(i.bottom)
	}), [i]), S = Y(() => ({
		top: u_(i.top),
		bottom: u_(i.bottom)
	}), [i]);
	po(() => {
		if (!l || !p) return;
		let e = () => {
			l.toggleAttribute("data-pc-docked-picker", !!p.childElementCount);
		};
		e();
		let t = new MutationObserver(e);
		return t.observe(p, { childList: !0 }), () => {
			t.disconnect(), l.removeAttribute("data-pc-docked-picker");
		};
	}, [p, l]), J(() => {
		if (!e) return;
		let t = l?.querySelector(":scope > [data-slot=\"navigation-bottom-dock\"]");
		if (!t) return;
		let n = (t) => {
			if (!t.cancelable || t.defaultPrevented || t.ctrlKey || t.metaKey || t.shiftKey) return;
			let n = e.current;
			if (!n) return;
			let { deltaMode: r, deltaX: i, deltaY: a } = t;
			if (Math.abs(a) <= Math.abs(i)) return;
			let o = 1;
			if (r === WheelEvent.DOM_DELTA_LINE) {
				let { lineHeight: e } = getComputedStyle(n);
				o = Number.parseFloat(e) || 16;
			}
			r === WheelEvent.DOM_DELTA_PAGE && (o = n.clientHeight);
			let s = n.scrollTop;
			n.scrollBy({
				top: a * o,
				behavior: "instant"
			}), n.scrollTop !== s && t.preventDefault();
		};
		return t.addEventListener("wheel", n, { passive: !1 }), () => {
			t.removeEventListener("wheel", n);
		};
	}, [e, l]);
	let C = q((e, t, n) => {
		let r = n?.reserveSpace ?? !0, i = n?.source ?? o_;
		a((n) => {
			let a = n[e], s = a[i];
			if (t.length === 0) {
				let t = f_(a, i);
				return t ? {
					...n,
					[e]: t
				} : n;
			}
			return s && d_(s.items, t) && s.reserveSpace === r ? n : {
				...n,
				[e]: {
					...a,
					[i]: {
						items: t,
						reserveSpace: r,
						order: s?.order ?? o.current++
					}
				}
			};
		});
	}, []), w = q((e, t) => {
		e ? a((n) => {
			if (t?.source) {
				let r = f_(n[e], t.source);
				return r ? {
					...n,
					[e]: r
				} : n;
			}
			return Object.keys(n[e]).length === 0 ? n : {
				...n,
				[e]: {}
			};
		}) : (a(a_()), c(null));
	}, []), T = Y(() => ({
		items: x,
		setItems: C,
		clearItems: w,
		registerOverlay: y,
		shellNode: l,
		contentNode: d,
		bottomDockNode: p,
		contentInset: h,
		setContentInset: g,
		setBottomRailFadeSuppressed: v
	}), [
		x,
		p,
		w,
		d,
		h,
		y,
		l,
		C
	]), E = Y(() => ({
		setItems: C,
		clearItems: w
	}), [w, C]);
	return /* @__PURE__ */ Q(m_.Provider, {
		value: E,
		children: /* @__PURE__ */ Q(h_.Provider, {
			value: d,
			children: /* @__PURE__ */ Q(p_.Provider, {
				value: T,
				children: /* @__PURE__ */ Q(x_, {
					itemsByPlacement: x,
					reserveSpaceByPlacement: S,
					overlay: s,
					onShellNodeChange: u,
					onContentNodeChange: b,
					onBottomDockNodeChange: m,
					contentInset: h,
					bottomRailFadeSuppressed: _,
					beforeTopRail: n,
					themeStyles: r,
					children: t
				})
			})
		})
	});
}
function __() {
	let e = uo(p_);
	if (!e) throw Error("useNavigationShell must be used within a NavigationShellProvider");
	return e;
}
function v_() {
	let e = uo(m_);
	if (!e) throw Error("useNavigationItems must be used within a NavigationShellProvider");
	return e;
}
function y_() {
	let e = uo(h_);
	if (e === void 0) throw Error("useNavigationShellContentNode must be used within a NavigationShellProvider");
	return e;
}
function b_(e, t, n = !0, r) {
	let { setItems: i, clearItems: a } = v_(), o = fo(), s = r?.source ?? o, c = r?.reserveSpace ?? !0;
	po(() => {
		n ? t.length === 0 ? a(e, { source: s }) : i(e, t, {
			reserveSpace: c,
			source: s
		}) : a(e, { source: s });
	}, [
		a,
		n,
		t,
		e,
		c,
		i,
		s
	]), po(() => () => {
		a(e, { source: s });
	}, [
		a,
		e,
		s
	]);
}
function x_({ itemsByPlacement: e, reserveSpaceByPlacement: t, overlay: n, onShellNodeChange: r, onContentNodeChange: i, onBottomDockNodeChange: a, contentInset: o, bottomRailFadeSuppressed: s, beforeTopRail: c, themeStyles: l, children: u }) {
	let d = B(), f = 16 + Math.max(o, 0), p = o > 0 && !s ? { paddingBottom: o } : void 0, m = e.bottom.length > 0 && !s, h = d.attrs("navigation-shell"), g = d.attrs("navigation-main"), _ = d.attrs("navigation-content"), v = d.attrs("navigation-overlay"), y = d.attrs("navigation-overlay-content");
	return /* @__PURE__ */ $("div", {
		"data-pc-ui": "",
		ref: r,
		id: d.id("navigation-shell"),
		...h,
		"data-pc-bottom-rail-fade": m ? "true" : void 0,
		className: K(h.className, "relative flex h-full min-h-0 w-full flex-col overflow-hidden"),
		style: l,
		children: [
			c,
			/* @__PURE__ */ Q(i_, {
				placement: "top",
				items: e.top
			}),
			/* @__PURE__ */ $("div", {
				"data-pc-ui": "",
				id: d.id("navigation-main"),
				...g,
				className: K(g.className, "relative flex min-h-0 flex-1 flex-col [transform:translateZ(0)]"),
				children: [/* @__PURE__ */ Q("div", {
					"data-pc-ui": "",
					ref: i,
					id: d.id("navigation-content"),
					..._,
					className: K(_.className, "relative flex min-h-0 flex-1 flex-col overflow-hidden"),
					style: p,
					children: u
				}), n && /* @__PURE__ */ Q("div", {
					"data-pc-ui": "",
					id: d.id("navigation-overlay"),
					...v,
					className: K(v.className, "pointer-events-none absolute inset-0 z-60"),
					children: /* @__PURE__ */ Q("div", {
						"data-pc-ui": "",
						...y,
						className: K(y.className, "pointer-events-auto absolute right-4"),
						style: { bottom: f },
						children: n
					})
				})]
			}),
			/* @__PURE__ */ $("div", {
				"data-pc-ui": "",
				"data-slot": "navigation-bottom-dock",
				className: "pc-geometry relative z-20 shrink-0",
				children: [/* @__PURE__ */ Q("div", {
					"data-pc-ui": "",
					ref: a,
					"data-slot": "navigation-bottom-dock-content",
					className: "empty:hidden"
				}), /* @__PURE__ */ Q(i_, {
					placement: "bottom",
					items: e.bottom,
					showFade: !s,
					reserveSpace: t.bottom
				})]
			})
		]
	});
}
var S_ = {
	valid: {
		holderName: "X’Æon-Júliën Þørnßon-Smith Jr.",
		accountHolder: "X’Æon-Júliën Þørnßon-Smith Jr.",
		bic: "DEUTDEFF500",
		iban: "GB29NWBK60161331926819",
		bankName: "Zürcher Kredït-Bänké 2.0"
	},
	invalid: {
		amount: "123abc",
		holderName: "",
		accountHolder: "",
		bic: "DEUTDEFFF00",
		iban: "GB99BANK123456",
		bankName: "Bank#123!"
	},
	generate: { amount: () => {
		let e = Math.floor(Math.random() * 5) + 2, t = 10 ** (e - 1), n = 10 ** e - 1, r = Math.floor(Math.random() * (n - t + 1)) + t, i = Math.random() < .7, a = r.toString();
		if (!i) return a;
		let o = Math.random() < .5 ? 2 : 1, s = 10 ** o;
		return `${a}.${Math.floor(Math.random() * s).toString().padStart(o, "0")}`;
	} }
}, C_ = JSON.stringify({
	sessionId: "session_example",
	amount: "91038501",
	accountId: "",
	input: {
		holderName: "X'Æon-Júliën Þørnßon-Smith Jr.",
		expiryDate: "0825",
		transactionToken: "12a2ab5daf8ab37b0d6724b23ff8765f"
	},
	userId: "kalle_kula"
}), w_ = co(void 0), T_ = () => void 0, E_ = {
	overridePayload: "",
	setOverridePayload: T_,
	resetOverridePayload: T_,
	isLocked: !1,
	setLocked: T_
}, e1 = (() => {
	let e = !1;
	return () => {
		process.env.NODE_ENV !== "production" && (e ||= (console.warn("useOverridePayload was accessed outside an OverridePayloadProvider. Falling back to a no-op implementation."), !0));
	};
})();
function t1({ children: e }) {
	let [t, n] = Z(""), [r, i] = Z(!1), a = q(() => {
		n("");
	}, []), o = q((e) => {
		i(e);
	}, []), s = Y(() => ({
		overridePayload: t,
		setOverridePayload: n,
		resetOverridePayload: a,
		isLocked: r,
		setLocked: o
	}), [
		t,
		r,
		a,
		o,
		n
	]);
	return /* @__PURE__ */ Q(w_.Provider, {
		value: s,
		children: e
	});
}
function n1() {
	return uo(w_) || (e1(), E_);
}
// src/context/paymentFormReset.tsx
var r1 = co(void 0);
function i1({ children: e }) {
	let t = X(null), n = X(!1), [r, i] = Z(!1), a = q((e) => {
		let r = !!e;
		(t.current !== e || n.current !== r) && (t.current = e, n.current !== r && (n.current = r, i(r)));
	}, []), o = q(() => {
		t.current?.();
	}, []), s = Y(() => ({
		reset: o,
		registerReset: a,
		hasResetHandler: r
	}), [
		r,
		a,
		o
	]);
	return /* @__PURE__ */ Q(r1.Provider, {
		value: s,
		children: e
	});
}
function a1() {
	let e = uo(r1);
	if (!e) throw Error("usePaymentFormReset must be used within a PaymentFormResetProvider");
	return e;
}
// src/components/CashierDrawer.tsx
function o1({ portalContainer: e, closeButtonLabel: t, ...n }) {
	let { translateKey: r } = ge(), i = P();
	return /* @__PURE__ */ Q(hi, {
		...n,
		portalContainer: e ?? i,
		closeButtonLabel: t ?? r("cta.close")
	});
}
// src/context/summaryState.tsx
var s1 = Object.freeze({
	getAccess: () => null,
	setAccess: () => void 0,
	clearAccess: () => void 0,
	getProgress: () => null,
	setProgress: () => void 0,
	clearProgress: () => void 0,
	hasProviderStep: () => !1
}), c1 = co(s1);
function l1({ children: e, state: t }) {
	return /* @__PURE__ */ Q(c1.Provider, {
		value: t,
		children: e
	});
}
var u1 = () => uo(c1), d1 = () => {
	let e = Te(), t = I(), n = fe(), r = u1(), i = j(), { clearPaymentState: a, payment: o, status: s } = ne(), { merchantId: c, method: l, userId: u, sessionId: d, currency: f, fetchConfig: p, extraAttributes: m, selectedBonusCode: h, setCashierState: g } = uo(le);
	return q((_) => {
		let v = _?.paymentId ?? void 0, y = _?.merchantId ?? void 0, b = _?.replace ?? !1, x = _?.reachedSummaryViaProvider ?? !1, S = o, C = _?.userFlowDoneUrl ?? (S?.paymentId === v ? S?.redirect?.userFlowDoneUrl : void 0);
		if (v && C && !we(s) && xo(C), !v || !y) {
			a(), c && u && d && n.invalidateQueries({ queryKey: L({
				merchantId: c,
				method: l,
				userId: u,
				sessionId: d,
				currency: f,
				fetchConfig: p,
				extraAttributes: m
			}) }), r.clearProgress(), g((e) => !e.selectedBonusCode && !e.paymentFormDraft && !e.comboViewFormDraft ? e : {
				...e,
				selectedBonusCode: null,
				paymentFormDraft: null,
				comboViewFormDraft: null
			});
			return;
		}
		e?.finishWebFlow(v), r.setAccess({
			paymentId: v,
			merchantId: y,
			selectedBonusCode: h ?? null
		}), r.setProgress({
			paymentId: v,
			reachedSummaryViaProvider: x
		}), i(v);
		let w = {
			to: "/summary/$id",
			params: { id: v },
			search: { merchantId: y },
			...b ? { replace: b } : {}
		};
		t(w);
	}, [
		a,
		i,
		e,
		f,
		m,
		p,
		c,
		l,
		t,
		o,
		n,
		h,
		d,
		g,
		s,
		r,
		u
	]);
}, f1 = ".pc-cashier__root", p1 = co(null);
function m1({ children: e, rootRef: t }) {
	return /* @__PURE__ */ Q(p1.Provider, {
		value: t,
		children: e
	});
}
var h1 = () => uo(p1), g1 = /* @__PURE__ */ new Set(["Backspace"]), _1 = (e) => {
	let t = e.querySelectorAll(f1);
	return t.length === 1 ? t[0] : null;
}, v1 = (e) => e instanceof Node ? e.ownerDocument : typeof document > "u" ? null : document, y1 = (e, t) => (typeof e.composedPath == "function" ? e.composedPath() : []).includes(t) ? !0 : e.target instanceof Node && t.contains(e.target), b1 = (e, t, n) => {
	if (n?.current) return n.current;
	let r = t?.current?.closest(".pc-cashier__root") ?? null;
	if (r) return r;
	let i = v1(e.target);
	return i ? _1(i) : null;
}, x1 = (e, t, n) => {
	let r = b1(e, t, n);
	return !r || y1(e, r);
}, S1 = (e) => (t) => {
	let { key: n } = t;
	return g1.has(n) ? !0 : e === "numeric" ? m.test(n) : e === "decimal" ? n === "." || n === "," || m.test(n) : e === "alphanumeric" ? r.test(n) : e === "alphabetic" ? o.test(n) : n.length === 1;
}, C1 = (e, t) => e instanceof HTMLElement && !!(t?.current && e === t.current || e.isContentEditable || e instanceof HTMLInputElement || e instanceof HTMLTextAreaElement || e instanceof HTMLSelectElement), w1 = ({ inputRef: e, onType: t, shouldHandleKey: n, isEventTargetInteractive: r, inputType: i = "text", onBack: a, backKey: o }) => {
	let s = e !== void 0 && t !== void 0, c = o ?? "Escape", l = h1(), u = Y(() => {
		if (s) return n || S1(i);
	}, [
		s,
		i,
		n
	]);
	J(() => {
		if (!s && !a) return;
		let n = (n) => {
			if (!x1(n, e, l)) return;
			let i = e?.current ?? null, o = r ? r(n.target) : C1(n.target, e);
			if (n.key === "Escape" && i && document.activeElement === i) n.preventDefault(), i.blur();
			else if (n.key === c) {
				if (o) return;
				a && (n.preventDefault(), a());
			} else s && i && u && (n.defaultPrevented || n.metaKey || n.ctrlKey || n.altKey || u(n) && (o || (n.preventDefault(), i.focus(), t(n))));
		};
		return window.addEventListener("keydown", n, { capture: !0 }), () => {
			window.removeEventListener("keydown", n, { capture: !0 });
		};
	}, [
		s,
		e,
		l,
		r,
		u,
		a,
		t,
		c
	]);
}, T1 = 24, E1 = (e) => hu({
	...e,
	contentNode: y_()
});
function e0({ domScope: e, items: t, enabled: n = !0, adaptive: r = !0, onFallbackActiveChange: i }) {
	let a = B(), [o, s] = Z(null), c = n && t.length > 0, l = E1({
		enabled: c && r,
		target: o,
		bottomMarginPx: T1,
		onFallbackActiveChange: i
	});
	return /* @__PURE__ */ Q(nu, {
		domScope: e,
		items: t,
		enabled: c,
		adaptive: r,
		fallbackActive: l,
		containerRef: s,
		rootAttributes: a.attrs("adaptive-controls-inline", { slug: e })
	});
}
function t0({ domScope: e, items: t, fixed: n, enabled: r = !0, onFallbackActiveChange: i }) {
	let a = r && t.length > 0;
	return b_("bottom", t, a && n, { reserveSpace: !0 }), n ? null : /* @__PURE__ */ Q(e0, {
		domScope: e,
		items: t,
		enabled: a,
		onFallbackActiveChange: i
	});
}
// src/hooks/useBonusSelection.ts
var n0 = () => {
	let e = oe()?.checkout, { selectedBonusCode: t, setCashierState: n, offers: r, selectedOfferId: i, selectOffer: a, checkoutState: o, uiBonuses: s, uiBonusesStyle: c, uiComboView: l, uiListSelectable: u, uiListStyle: d } = uo(le), f = r === void 0 && s && !l && u && !gt(d) && bn(c), p = q((e, t = "explicit") => {
		r === void 0 ? n((n) => {
			let r = f && e === null && t === "explicit" ? n.selectedPaymentType ?? void 0 : void 0;
			return (n.selectedBonusCode ?? null) === e && n.skippedBonusPaymentTypeId === r ? n : {
				...n,
				selectedBonusCode: e,
				skippedBonusPaymentTypeId: r
			};
		}) : a?.(e);
	}, [
		f,
		n,
		r,
		a
	]), m = q(() => {
		p(null, "invalidated");
	}, [p]), h = q((t) => {
		if (r !== void 0) {
			if (i || o?.phase !== "confirmed") return;
			let n = t.find((e) => e.preselected);
			n && e?.ensureDefault(n.code, (e) => a?.(e));
		} else n((e) => {
			let n = e.selectedBonusCode ?? null, { skippedBonusPaymentTypeId: r, selectedPaymentType: i } = e;
			if (!n && f && r === i || n && t.some((e) => e.code === n)) return e;
			let a = t.find((e) => e.preselected)?.code ?? null;
			return n === a ? e : {
				...e,
				selectedBonusCode: a
			};
		});
	}, [
		n,
		f,
		r,
		i,
		a,
		o,
		e
	]);
	return {
		selectedBonusCode: t ?? null,
		appliesLegacyDefaultOnPaymentList: f,
		selectBonusCode: p,
		clearBonusSelection: m,
		ensureDefaultSelection: h
	};
}, r0 = (e, t) => {
	if (!e) return {
		min: "",
		max: ""
	};
	let n = (e) => e === void 0 ? "" : t(e) || e;
	return {
		min: n(e.min),
		max: n(e.max)
	};
}, i0 = (e, t, n) => {
	if (!e || !i(e)) return "";
	let r = y(e.direction), a = e.value || "", o = t(a) || a;
	if (e.feeType === "percentage") {
		let e = `${a}%`;
		return r ? `${r}${e}` : e;
	}
	let s = p(e, 0, {
		feeCurrencyFormatter: n,
		formatCurrencyValue: t
	});
	return r && s ? s : r ? s || `${r}${o}` : o;
}, a0 = ({ min: e, max: t }) => e && t ? `${e} - ${t}` : e || t || "";
function o0({ limits: e, fee: t, extraItems: n = [], rowGap: r = "tight", align: i = "center", truncate: a = !1, className: o }) {
	let { uiShowFees: c } = uo(le), { translateKey: l } = ge(), { currencyFormatter: u, formatCurrencyValue: d, formatDisplayValue: f } = rn(), p = f ?? (() => ""), m = d ?? f, h = s(u ?? null), g = r0(e, p), _ = i0(t, m ?? p, h), v = a0(g), y = l("field.fee.label"), b = c && _ ? `${_} ${y}` : "", x = [
		v ? {
			id: "limits",
			value: v
		} : null,
		b ? {
			id: "fee",
			value: b
		} : null,
		...n
	].filter((e) => !!e);
	return /* @__PURE__ */ Q(bi, {
		items: x,
		rowGap: r,
		align: i,
		truncate: a,
		className: o
	});
}
function s0({ limits: e, fee: t, extraItems: n, align: r = "left", rowGap: i, truncate: a, className: o }) {
	return /* @__PURE__ */ Q(o0, {
		limits: e,
		fee: t,
		extraItems: n,
		align: r,
		rowGap: i,
		truncate: a,
		className: K("text-xs @sm:text-sm text-[var(--pc-color-foreground-muted)]", o)
	});
}
// src/ui/PaymentTypeListItem.tsx
function c0({ name: e, nameKeys: t, selectionId: n, presentationPaymentType: r, domSlug: i, logo: o, logoContent: s, logoContentPresentation: c = "mark", logoCompact: u, logoSurface: d = "paymentTypeLogo", limits: p, fee: m, onSelect: h, listStyle: g, compact: _, variant: v = "neutral", appearance: y = "solid", shape: b = "default", showMeta: x = !1, title: S, description: C, descriptionPresentation: T = "description", meta: E, metaPlacement: D = "content", isSelected: ee = !1, showSelectedIndicator: te = !0, bonusLabel: O = null, badges: ne, hasAvailableBonuses: re, interactive: ie = !0, includeDataTheme: k = !0, hoverMode: A = "self", themeSlot: j, isDisabled: M = !1, isUnavailable: N = !1, balanceLogo: P = !0, density: F = "default", embedded: ae = !1, embeddedSurfacePosition: L = "middle", actions: oe, actionsAlignment: z = "item", interactiveSurface: se = "item", section: ce, actionStopsPropagation: ue = !0, ariaLabel: de, ariaExpanded: fe, ariaControls: pe, className: me, animationClassName: he, animationStyle: _e, infoDrawer: ve }) {
	let ye = B(), be = I(), { resolveTextKey: Se, resolveTextKeys: Ce, translateKey: we, translateKeys: Te } = ge(), { formatCurrencyValue: Ee } = rn(), { uiListStyle: et, bonuses: nt, uiBonuses: rt, uiBonusesStyle: it, uiBonusesAvailable: at, uiShowFees: ot, method: st, currency: ct } = uo(le), lt = a(st, {
		limits: p,
		adjustments: r?.adjustments
	}, ct), { selectPaymentType: ut } = sn(), [dt, ft] = Z(!1), mt = ie && !M, ht = S === void 0 ? Te(t ?? e) : we(S), V = C ? we(C) : null, gt = we("aria.logo"), _t = g ?? et, vt = _t === w.GRID, yt = u ?? !!_, bt = ye.token(i ?? e, "item"), xt = n ?? e, St = r ? f({
		paymentType: r,
		id: xt,
		label: S === void 0 ? Ce(t ?? e) : l(ht),
		description: C ? Se(C) : void 0,
		method: st,
		currency: ct,
		formatMoney: Ee,
		minimumLabel: Se("field.limits.min.label"),
		maximumLabel: Se("field.limits.max.label"),
		selected: ee,
		disabled: M,
		unavailable: N
	}) : null, wt = q(() => {
		mt && (h ? h(xt) : (ut(xt), rt && tt(it) && (re ?? pt(nt)) ? be({ to: "/bonus" }) : be({
			to: "/pt/$id",
			params: { id: xt }
		})));
	}, [
		nt,
		re,
		mt,
		be,
		h,
		xt,
		ut,
		rt,
		it
	]), Tt = q((e) => {
		e.stopPropagation(), ft(!0);
	}, []), Et = q(() => {
		ft(!1);
	}, []), en = at ? O : null, tn = x || O ? /* @__PURE__ */ Q(s0, {
		limits: lt,
		fee: m,
		align: vt ? "center" : "left",
		rowGap: vt ? void 0 : "normal",
		extraItems: en && !vt ? [{
			id: "bonus",
			value: en
		}] : void 0
	}) : null, nn = !!(x && (p?.min || p?.max || ot && m?.value)), an = ve ? {
		label: we(ve.ariaLabelKey ?? ve.titleKey),
		title: /* @__PURE__ */ Q(W, { children: we(ve.titleKey) }),
		icon: ve.icon ?? /* @__PURE__ */ Q(vr, {})
	} : null, on = an ? /* @__PURE__ */ Q(ti, {
		size: "sm",
		variant: "neutral",
		appearance: "ghost",
		"aria-label": an.label,
		onClick: Tt,
		onKeyDown: (e) => {
			e.stopPropagation();
		},
		iconOnly: !0,
		label: an.label,
		leadingIcon: an.icon
	}) : null, cn = an ? /* @__PURE__ */ Q(o1, {
		isOpen: dt,
		onClose: Et,
		title: an.title,
		children: /* @__PURE__ */ Q("div", {
			"data-pc-ui": "",
			className: "pbs-[var(--pc-resolved-space-inset-compact,0.5rem)]",
			children: ve?.content
		})
	}) : null, ln = vt ? "grid" : "list", un = [ht, gt].filter((e) => typeof e == "string" && e.length > 0).join(" "), dn = ye.attrs("payment-type-logo", { slug: bt }), H = ye.attrs("payment-type-logo-content", { slug: bt }), fn = c === "inline-control", mn = s ? /* @__PURE__ */ Q("div", {
		"data-pc-ui": "",
		id: ye.id("payment-type-logo", { slug: bt }),
		...dn,
		className: K(dn.className, fn ? "flex shrink-0 items-center justify-center" : [li(d, ln), ui({
			layout: ln,
			compact: yt
		})]),
		children: /* @__PURE__ */ Q("span", {
			"data-pc-ui": "",
			...H,
			className: K(H.className, "flex items-center justify-center", !fn && oi({
				layout: ln,
				compact: yt
			})),
			children: s
		})
	}) : /* @__PURE__ */ Q(Ct, {
		id: ye.id("payment-type-logo", { slug: bt }),
		logo: o,
		alt: un,
		seed: e,
		rootAttributes: dn,
		contentClassName: H.className,
		surface: d,
		listStyle: _t,
		compact: yt,
		balanceLogo: P
	});
	return /* @__PURE__ */ $(go, { children: [/* @__PURE__ */ Q(sa, {
		compact: _,
		variant: v,
		appearance: y,
		shape: b,
		descriptionPresentation: T,
		meta: E,
		metaPlacement: D,
		isSelected: ee,
		showSelectedIndicator: te,
		badges: ne?.map(({ status: e, ...t }) => ({
			...t,
			content: e && /* @__PURE__ */ Q(xe, {
				label: t.label,
				tone: e.tone,
				statusLabel: e.statusLabel,
				showMarker: e.showMarker,
				size: "sm"
			})
		})),
		interactive: ie,
		includeDataTheme: k,
		hoverMode: A,
		themeSlot: j,
		isDisabled: M,
		isUnavailable: N,
		density: F,
		embedded: ae,
		embeddedSurfacePosition: L,
		actions: oe,
		actionsAlignment: z,
		interactiveSurface: se,
		section: ce,
		actionStopsPropagation: ue,
		ariaLabel: de ?? ht,
		ariaExpanded: fe,
		ariaControls: pe,
		className: me,
		animationClassName: he,
		animationStyle: _e,
		isGrid: vt,
		titleContent: /* @__PURE__ */ Q(W, { children: ht }),
		hasNameSlot: (S ?? e).trim().length > 0,
		descriptionContent: /* @__PURE__ */ Q(W, { children: V }),
		hasDescriptionSlot: typeof C == "string" && C.trim().length > 0,
		bonusLabel: en,
		limitMeta: tn,
		hasVisibleLimitMeta: nn,
		logoNode: mn,
		infoAction: on,
		hasInfoAction: !!ve,
		onSelect: wt,
		hooks: Object.fromEntries(di.map((e) => [e, {
			...ye.attrs(e, { slug: bt }),
			id: ye.id(e, { slug: bt })
		}])),
		renderPrimaryContent: St ? (e) => /* @__PURE__ */ Q(R, {
			id: "paymentTypeItem",
			model: St,
			actions: pn,
			children: e
		}) : void 0
	}), cn] });
}
// src/ui/SelectableListLayout.tsx
var l0 = {
	"bonus-list": "bonus-picker",
	"payment-types-list": "payment-type-picker"
}, u0 = { staggerMode: "compressed-tail" };
function d0({ surface: e, listStyle: t, itemCount: n, children: r, animateItems: i = !1, compact: a, domScope: o, inDrawer: s = !1, itemAppearance: c, itemVariant: l = "neutral", stacked: u = !1, themeSlot: d }) {
	let f = B(), p = o ? { slug: f.token(o, "list") } : void 0, m = s ? w.LIST : t;
	return /* @__PURE__ */ Q(lc, {
		id: p ? f.id(e, p) : void 0,
		rootAttributes: f.attrs(e, p),
		className: "w-full",
		contentAttributes: f.attrs(`${e}-content`, p),
		contentClassName: i ? Si : void 0,
		contentStyle: i ? ca(u0) : void 0,
		listStyle: m === w.GRID ? "grid" : "list",
		compact: a,
		stacked: u || s,
		inDrawer: s,
		children: r((t) => ({
			listStyle: m,
			compact: a,
			variant: l,
			appearance: c ?? (s ? "outline" : "solid"),
			themeSlot: d ?? (s ? l0[e] : void 0),
			animationClassName: i ? Ci : void 0,
			animationStyle: i ? vi(t, n, "forward", u0) : void 0
		}))
	});
}
// src/ui/BonusTerms.tsx
function f0({ termsKey: e }) {
	let { translateKey: t } = ge(), n = t(e);
	return /* @__PURE__ */ Q(gu, { content: n });
}
// src/ui/BonusCloseNotice.tsx
function p0({ reasons: e, align: t = "left", tone: n = "hint" }) {
	let { translateKey: r } = ge(), { formatCurrencyValue: i } = rn(), a = Y(() => e.map((e, t) => ({
		key: `${e.type}-${"delta" in e ? String(e.delta) : String(t)}`,
		label: D(e, r, i)
	})), [
		i,
		e,
		r
	]);
	return /* @__PURE__ */ Q(ta, {
		items: a,
		tone: n,
		align: t
	});
}
// src/ui/BonusesList.tsx
var m0 = "bonus.terms.title", h0 = "__cashier_bonus_skip__", g0 = "skip";
function _0({ bonuses: e, selectedBonusCode: t, onSelect: n, onSkip: r, selectable: i = !0, showSkipOption: a = !1, isSkipSelected: o = !1, listStyle: s, inDrawer: c, domScope: l, closeReasonPlacement: u = "meta", ...d }) {
	let { uiListStyle: f, checkoutState: p } = uo(le), { translateKey: m } = ge(), { formatCurrencyValue: h } = rn(), g = Cn(s ?? f), _ = !c && g === w.GRID, v = [...a && e.some(({ status: e }) => e === "available") ? [{ type: "skip" }] : [], ...e.map((e) => ({
		type: "bonus",
		availability: e
	}))];
	return /* @__PURE__ */ Q(d0, {
		...d,
		surface: "bonus-list",
		listStyle: g,
		domScope: l,
		inDrawer: c,
		itemCount: v.length,
		children: (e) => v.map((a, s) => {
			if (a.type === "skip") return /* @__PURE__ */ Q(c0, {
				domSlug: g0,
				name: h0,
				title: "",
				description: "bonus.interactive_prompt.no_bonus",
				logoContent: /* @__PURE__ */ Q(nr, { className: "h-full w-full" }),
				logoSurface: "bonusLogo",
				onSelect: r ? () => {
					r();
				} : void 0,
				isSelected: i && o,
				interactive: !!r,
				...e(s)
			}, h0);
			let { bonus: c, status: l, reasons: d } = a.availability, f = l !== "available", g = _ && f ? d.map((e, t) => ({
				id: `bonus-reason-${c.code}-${String(t)}`,
				label: D(e, m, h),
				variant: l === "close" ? "success" : "neutral"
			})).filter((e) => !!e.label) : [], v = !_ && f && (l === "close" || u === "meta") ? /* @__PURE__ */ Q(p0, {
				reasons: d,
				tone: l === "close" ? "hint" : "neutral"
			}) : null, y = !_ && f && l !== "close" && u === "info" ? /* @__PURE__ */ Q(p0, {
				reasons: d,
				tone: "neutral"
			}) : null, b = c.termsAndConditions, x = v ? /* @__PURE__ */ Q("div", {
				"data-pc-ui": "",
				className: "flex flex-col gap-1",
				children: v
			}) : null, S = b || y ? {
				titleKey: m0,
				content: /* @__PURE__ */ $("div", {
					"data-pc-ui": "",
					className: "flex flex-col gap-3",
					children: [y, b && /* @__PURE__ */ Q(f0, { termsKey: b })]
				})
			} : void 0;
			return /* @__PURE__ */ Q(c0, {
				domSlug: c.code,
				name: c.code,
				title: c.title,
				description: c.description,
				logo: c.logo,
				logoSurface: "bonusLogo",
				onSelect: f ? void 0 : n,
				isSelected: i && (p?.phase === "pending" ? p.requestedOfferId : t) === c.code,
				interactive: !f,
				isUnavailable: f,
				meta: x,
				badges: g.length > 0 ? g : void 0,
				infoDrawer: S,
				...e(s)
			}, c.code);
		})
	});
}
// src/components/InteractivePromptHeader.tsx
function v0({ content: e, forceVisible: t = !1, messageId: n, className: r, inSurfaceStack: i = !1 }) {
	let { uiInteractivePrompts: a, uiPaymentMethodSwitcher: o, uiUserBalance: s, debug: c } = uo(le), { translateKey: l } = ge(), u = Y(() => (e?.actions ?? []).flatMap((e) => {
		let t = c && e.labelKey ? e.labelKey : _t(l, e.labelKey, e.legacyLabel);
		return t ? [{
			id: e.id,
			label: t,
			onClick: e.onClick,
			disabled: e.disabled,
			variant: e.variant,
			appearance: e.appearance,
			leadingIcon: e.leadingIcon,
			trailingIcon: e.trailingIcon
		}] : [];
	}), [
		e?.actions,
		c,
		l
	]);
	if (!a && !t || !e) return null;
	let d = _t(l, e.titleKey, e.legacyTitle, e.titleValues) ?? e.legacyTitle, f = c && e.titleKey ? e.titleKey : d;
	e.preferLegacyTitle && e.legacyTitle && (d = e.legacyTitle, f = e.legacyTitle), c && e.titleKey && (d = e.titleKey, f = e.titleKey);
	let p = c && e.bodyKey ? e.bodyKey : bt(l, e.bodyKey, e.legacyBody, e.bodyValues) ?? e.legacyBody;
	e.preferLegacyBody && e.legacyBody && (p = e.bodyValues ? rt(e.legacyBody, e.bodyValues) : e.legacyBody);
	let m = !i && !o && !s, h = e.tone ?? "neutral", g = h === "neutral" || h === "default" ? "secondary-tinted" : void 0;
	return /* @__PURE__ */ Q(ai, {
		className: K(m && "pbs-[var(--pc-resolved-space-stack-gap-compact,0.5rem)]", r),
		title: f,
		titleText: d,
		messageId: n,
		body: p,
		meta: e.meta,
		icon: e.icon,
		graphicSize: e.graphicSize,
		iconSlotClassName: e.iconSlotClassName,
		trailingVisual: e.trailingVisual,
		footer: e.footer,
		actions: u,
		actionsOffsetClassName: e.actionsOffsetClassName,
		tone: e.tone,
		colourContext: e.colourContext ?? g,
		appearance: e.appearance ?? (e.tone === "danger" ? "outline" : "solid"),
		size: e.size ?? "md",
		compact: e.compact
	});
}
// src/utils/paymentFormDraft.ts
var y0 = (e, t) => {
	let n = Object.keys(e), r = Object.keys(t);
	return n.length === r.length && n.every((n) => e[n] === t[n]);
}, b0 = (e, t, n = (e, t) => e === t) => !!e && e?.paymentTypeName === t.paymentTypeName && e.method === t.method && n(e.amount, t.amount), x0 = (e, t) => e === t ? !0 : !e || !t ? !1 : e.paymentTypeName === t.paymentTypeName && e.method === t.method && e.amount === t.amount && e.hasHostedFields === t.hasHostedFields && y0(e.values, t.values), S0 = (e, t, n) => b0(e, t) ? {
	...e,
	amount: n,
	values: {
		...e.values,
		amount: n
	}
} : e, C0 = ({ runtime: e }) => {
	let t = ho(e.ordinaryForm.subscribe, e.ordinaryForm.getSnapshot, e.ordinaryForm.getSnapshot), n = ho(e.subscribe, e.getSnapshot, e.getSnapshot), { values: r, setValues: i } = ba();
	return po(() => {
		if (!["paymentDetails", "paymentConfirmation"].includes(n.presentation.screen)) return;
		let e = t.values;
		(Object.keys(r).length !== Object.keys(e).length || Object.entries(e).some(([e, t]) => r[e] !== t)) && i({ ...e }, !1);
	}, [
		t.values,
		n.presentation.screen,
		r,
		i
	]), null;
}, w0 = {
	before: "top",
	after: "bottom"
}, T0 = (e, t) => e.screen !== "paymentDetails" && e.screen !== "paymentConfirmation" ? t : [...e.fields, ...e.resultFields].map((e) => {
	let n = t?.find((t) => t.id === e.id);
	return {
		id: e.id,
		type: e.kind === "text" ? e.inputType : e.kind,
		label: e.label.value,
		labelKeys: [e.label.value],
		validation: { required: { value: e.required } },
		...e.placeholder ? { placeholder: e.placeholder.value } : {},
		...e.options ? { options: e.options.map((e) => ({
			value: e.value,
			label: e.label.value
		})) } : {},
		...["display", "qrcode"].includes(e.kind) ? { defaultValue: String(e.value) } : {},
		...e.description ? { notification: {
			key: e.description.value,
			keys: [e.description.value],
			type: e.description.tone ?? n?.notification?.type ?? "info",
			orientation: e.description.placement ? w0[e.description.placement] : n?.notification?.orientation
		} } : {}
	};
}), E0 = (e) => {
	let { payment: t, paymentStatusMessage: n, makePayment: r, makeWalletPayment: i, isPaymentFailed: a, isPaymentPending: o, isPaymentSuccessful: s } = ne(), c = d1();
	return {
		makePayment: q((t, n) => r({
			body: t,
			path: e,
			attemptGeneration: n
		}), [r, e]),
		makeWalletPayment: q((t, n, r) => i({
			body: t,
			path: e,
			attemptGeneration: n
		}, r), [i, e]),
		finishPayment: c,
		paymentResponse: t,
		paymentStatusMessage: n,
		isPaymentSuccessful: s,
		isPaymentFailed: a,
		isPaymentPending: o
	};
}, ev = "pc-cashier-theme-refresh";
function tv(e, t) {
	let [n, r] = Z(0);
	return J(() => {
		let n = e.current, i = n?.ownerDocument.defaultView;
		if (!t || !n || !i) return;
		let a = 0, o = !1, s = () => {
			o || a || (a = i.requestAnimationFrame(() => {
				a = 0, o || r((e) => e + 1);
			}));
		}, c = n.ownerDocument.createElement("div"), l = (e) => {
			c.style.cssText = e ?? "";
			for (let e of [
				"transform",
				"translate",
				"rotate",
				"scale",
				"opacity",
				"will-change"
			]) c.style.removeProperty(e);
			return c.style.cssText;
		}, u = new i.MutationObserver((e) => {
			e.some((e) => e.attributeName !== "style" || l(e.oldValue) !== l(e.target.getAttribute("style"))) && s();
		}), d = n;
		for (; d;) u.observe(d, {
			attributes: !0,
			attributeOldValue: !0,
			attributeFilter: [
				"class",
				"style",
				"data-theme",
				"data-pc-colour-mode",
				"data-pc-card-control-tone",
				"data-pc-input-context"
			]
		}), d = d.parentElement;
		let f = n.closest(".pc-cashier__root");
		f?.addEventListener(ev, s);
		let p = n.ownerDocument.fonts;
		p?.addEventListener("loadingdone", s), p?.ready.then(s);
		let m = (e) => {
			e.target instanceof i.HTMLLinkElement && e.target.rel === "stylesheet" && s();
		};
		return n.ownerDocument.addEventListener("load", m, !0), () => {
			o = !0, u.disconnect(), a && i.cancelAnimationFrame(a), f?.removeEventListener(ev, s), p?.removeEventListener("loadingdone", s), n.ownerDocument.removeEventListener("load", m, !0);
		};
	}, [t, e]), n;
}
// src/components/BrowserWalletControl.tsx
function nv({ descriptor: e, locale: t, disabled: n, loading: r, blockedMessageKey: i, size: a = "md", onApprove: o }) {
	let { translateKey: s } = ge(), c = X(null), l = X(!1), u = n || r, d = X({
		onApprove: o,
		disabled: u
	}), { data: f, isError: p } = ln(e), [m, h] = Z(null), [g, _] = Z(null), [v, y] = Z(), [b, x] = Z(0), S = tv(c, !!e);
	po(() => {
		d.current = {
			onApprove: o,
			disabled: u
		};
	}, [u, o]), po(() => {
		let t = c.current, n = t?.ownerDocument.defaultView;
		if (!t || !n || !e) return;
		let r = n.requestAnimationFrame(() => {
			let e = G(t, { tokenName: null });
			_(e === "dark" ? "white" : "black");
		});
		return () => {
			n.cancelAnimationFrame(r);
		};
	}, [e, S]), po(() => {
		let t = c.current, n = t?.ownerDocument.defaultView;
		if (!t || !n || !e) return;
		let r = () => {
			let { clientWidth: e, clientHeight: r } = t;
			y(e < 160 ? null : e >= 240 ? "pay" : "checkout");
			let i = n.getComputedStyle(t).borderTopLeftRadius, a = Number.parseFloat(i) || 0, o = i.endsWith("%") ? r * a / 100 : a;
			x(Math.max(0, Math.min(o, r / 2)));
		};
		r();
		let i = n.ResizeObserver, a = i ? new i(r) : null;
		return a?.observe(t), () => a?.disconnect();
	}, [
		e,
		S,
		a
	]), po(() => {
		let n = c.current;
		if (u || !f || !n || !e || !v || !g) return;
		let r = n.getRootNode(), i = n.ownerDocument, a = !0, o = (e) => {
			queueMicrotask(() => {
				a && h(e);
			});
		}, s;
		try {
			s = f.mountButton(n, {
				colour: g,
				locale: t,
				buttonType: v,
				radius: b,
				onClick: (t) => {
					t.preventDefault(), t.stopPropagation(), t.isTrusted && a && !d.current.disabled && (l.current = r.activeElement === s.button, d.current.onApprove(f, e));
				}
			});
		} catch {
			return o(f), () => {
				a = !1;
			};
		}
		return l.current && i.activeElement === i.body && s.button.focus({ preventScroll: !0 }), l.current = !1, o(null), () => {
			a = !1, l.current ||= r.activeElement === s.button, s.dispose();
		};
	}, [
		v,
		g,
		e,
		u,
		t,
		b,
		f
	]);
	let C = !e || v === null || f === null || p || f && m === f, w = null;
	r ? w = "wallet.processing" : C ? w = "wallet.unavailable" : n ? w = i ?? "wallet.blocked" : f !== void 0 && g && v !== void 0 || (w = "wallet.loading");
	let T = s(w), E = w === "wallet.loading", D = r || E;
	return /* @__PURE__ */ $("div", {
		"data-pc-ui": "",
		className: K("relative w-full min-w-0", a === "xl" ? "h-[var(--pc-size-button-height,2.75rem)]" : "h-[var(--pc-size-button-height,2.25rem)]"),
		"data-slot": "browser-wallet-action",
		children: [
			/* @__PURE__ */ Q("div", {
				"data-pc-ui": "",
				ref: c,
				className: "size-full rounded-[var(--pc-radius-button,var(--pc-radius-2xl))]"
			}),
			D && /* @__PURE__ */ Q("div", {
				"data-pc-ui": "",
				className: "absolute inset-0",
				"data-slot": E ? "browser-wallet-placeholder" : void 0,
				children: /* @__PURE__ */ Q(ti, {
					size: a,
					fullWidth: !0,
					loading: !0,
					className: "h-full",
					label: T
				})
			}),
			/* @__PURE__ */ Q("p", {
				"data-pc-ui": "",
				role: "status",
				className: D ? "sr-only" : "pointer-events-none absolute inset-0 grid place-items-center px-2 text-center text-xs",
				children: T
			})
		]
	});
}
// src/utils/collectWalletApproval.ts
var rv = async (e, t, n, r) => {
	r();
	let i = await e.open(t);
	if (!i) return null;
	r();
	let a = await i.handoff(n);
	return r(), a;
};
// src/components/PaymentFieldBinding.tsx
function iv({ kind: e, name: t, options: n = [], validation: r, validationMode: i = "local", onChange: a, error: o, formattingAdapter: s, ...c }) {
	let { value: l, control: u } = Ta({
		name: t,
		kind: e,
		validation: r,
		onChange: a,
		error: o,
		validationMode: i === "external" ? "external" : "local",
		id: c.id,
		required: c.required
	}), d = {
		...c,
		...u
	};
	if (e === "toggle") return /* @__PURE__ */ Q(_a, {
		kind: "toggle",
		control: {
			...d,
			checked: !!l
		}
	});
	let f = typeof l == "number" || typeof l == "string" ? l : "";
	return e === "select" ? /* @__PURE__ */ Q(_a, {
		kind: "select",
		control: {
			...d,
			value: f
		},
		options: n
	}) : /* @__PURE__ */ Q(_a, {
		kind: "input",
		control: {
			...d,
			value: f,
			formattingAdapter: s
		}
	});
}
// src/components/PaymentFieldList.tsx
var av = "amount", ov = (e, t, n) => {
	let r = e ?? [], i = n !== void 0 && !r.some((e) => e.value === "") ? [{
		value: "",
		label: n
	}] : [];
	for (let e of r) {
		let n = t(e.label || e.value);
		(n || e.value) && i.push({
			value: e.value,
			label: n || e.value
		});
	}
	return i;
}, sv = ({ isAmountField: e, isCheckboxField: t, isInputField: n, isLastRenderableField: r, reserveInputMessageSpace: i, reserveCheckboxMessageSpace: a, reserveLastCheckboxMessageSpace: o, reserveLastAmountMessageSpace: s }) => e ? r && s : t ? r ? o : a : n && i, cv = ({ fields: e, validationMode: n = "local", amountValidationMode: r = n, textMode: i = "keys", translateKey: a, translateKeys: o, disabled: s = !1, amountError: c, amountFieldId: l = av, renderBelowFieldContent: u, belowFieldContentClassName: d = va, belowFieldContentInheritsTheme: f = !0, renderBeforeField: p, renderAfterField: m, renderAfterFieldRow: h, renderAmountAndDetails: g, animateRows: _ = !1, animationStartIndex: v = 0, animationTotalCount: y, animationDirection: b = "forward", reserveInputMessageSpace: x = !1, reserveCheckboxMessageSpace: S = !1, reserveLastCheckboxMessageSpace: C = !1, reserveLastAmountMessageSpace: w = !1, addFirstFieldTopPadding: T = !0, addLastFieldBottomPadding: E = !0, allowReservedLastFieldBottomPadding: D = !1, reserveTrailingActionClearance: ee = !1, submitUnrenderedFields: O = !1 }) => {
	let ne = i === "resolved" ? (e) => e ?? "" : a, re = i === "resolved" ? (e) => typeof e == "string" ? e : e?.[0] ?? "" : o, ie = B(), { setFieldValue: k, setValues: j, values: M } = ba(), P = A(), F = ht(xn(e, M), M), ae = _o(e, M), I = ae.map((e) => `${e.fieldId}=${e.value}`).join("");
	J(() => {
		ae.length !== 0 && j((e) => ({
			...e,
			...Object.fromEntries(ae.map(({ fieldId: e, value: t }) => [e, t]))
		}), !1);
	}, [I]);
	let L = (e) => !!e.id && !e.hidden && yt(e, M).visible, oe = F.findIndex(L), R = F.reduce((e, t, n) => L(t) ? n : e, -1);
	return /* @__PURE__ */ Q(go, { children: ((e) => {
		if (!g) return e;
		let t = F.findIndex((e) => e.id === l && L(e));
		return g(e[t] ?? null, e.filter((e, n) => e !== null && n !== t));
	})(F.map((e, i) => {
		let g = e.id;
		if (!g) return null;
		let A = () => !O || !Object.hasOwn(M, g) ? null : /* @__PURE__ */ Q("input", {
			"data-pc-ui": "",
			type: "hidden",
			name: g,
			value: te(M[g]),
			"data-payment-field-unrendered": g
		}, g);
		if (e.hidden) return A();
		let j = yt(e, M);
		if (!j.visible) return A();
		let F = P(g, "field"), ae = ie.id("payment-field", { slug: F }), I = i === oe, L = i === R, z = h?.(g, { isLastRenderableField: L }), se = e.labelKeys ?? e.label ?? g, ce = re(se), le = n === "external" ? e.validation : N(e.validation, o), ue = e.type, de = ue === "checkbox", fe = ue === "select", pe = ue === "display", me = ue === "qrcode", B = g === l, he = !de && !fe && !pe && !me && !B, ge = g === "iban" || !!le?.iban?.value, _e = !de && ge ? t : void 0, ve = e.placeholder ? ne(e.placeholder) : void 0, ye = fe ? M[g] : void 0, be = fe ? ov(j.options ?? e.options, ne, typeof ye == "string" && ye !== "" ? void 0 : ve ?? "") : null, xe = B ? c : void 0, Se = p?.(g), Ce = u?.(g), we = !!z, Te = sv({
			isAmountField: B,
			isCheckboxField: de,
			isInputField: he,
			isLastRenderableField: L,
			reserveInputMessageSpace: x,
			reserveCheckboxMessageSpace: S,
			reserveLastCheckboxMessageSpace: C,
			reserveLastAmountMessageSpace: w
		}) && !(B && we), Ee = E && L && (!Te || D) && !(B && Ce) && !we, et = ee && L && !we, tt;
		(et || Ee) && (tt = et ? "pb-4" : "pb-3");
		let nt = T && I ? "pt-3" : void 0, rt = fe ? "select" : "input", it = B ? "text" : ue ?? "text", at;
		at = pe ? /* @__PURE__ */ Q(_a, {
			kind: "display",
			fieldId: g,
			label: ce,
			value: e.defaultValue ?? "",
			copyLabel: a("cta.copy"),
			copiedLabel: a("cta.copied"),
			copyErrorLabel: o(["error.copy_failed", "error.unknown"])
		}) : me ? /* @__PURE__ */ Q(_a, {
			kind: "qrcode",
			copyLabel: a("cta.copy"),
			copiedLabel: a("cta.copied"),
			copyErrorLabel: o(["error.copy_failed", "error.unknown"]),
			fieldId: g,
			label: ce,
			value: e.defaultValue ?? ""
		}) : /* @__PURE__ */ Q(iv, {
			kind: de ? "toggle" : rt,
			label: ce,
			id: ae,
			name: g,
			validation: le,
			validationMode: B ? r : n,
			error: xe,
			disabled: s,
			belowFieldContent: Ce,
			belowFieldContentClassName: B && Ce ? "mt-[var(--pc-internal-amount-panel-inset,0.75rem)]" : d,
			belowFieldContentInheritsTheme: f,
			formattingAdapter: _e,
			placeholder: ve,
			reserveMessageSpace: Te,
			type: de || fe ? void 0 : it,
			inputMode: B ? "numeric" : void 0,
			pattern: B ? "[0-9]*" : void 0,
			options: be ?? void 0,
			onChange: B ? (e) => {
				let t = M[g], n = St(typeof t == "string" ? t : "", e.currentTarget.value);
				k(g, n, r === "external");
			} : void 0
		});
		let ot = ie.attrs("payment-field-row", { slug: F }), st = _ ? la({
			index: v + i,
			total: y,
			direction: b
		}) : void 0;
		return /* @__PURE__ */ Q(Ea, {
			fieldId: g,
			attributes: {
				...ot,
				id: ie.id("payment-field-row", { slug: F }),
				className: [
					ot.className,
					"flex flex-col w-full",
					nt,
					tt,
					_ ? Ei : void 0
				].filter(Boolean).join(" "),
				style: st
			},
			before: Se,
			after: m?.(g, { isLastRenderableField: L }),
			afterRow: z,
			afterRowAttributes: {
				className: ["flex min-w-0 w-full flex-col", _ ? Ei : void 0].filter(Boolean).join(" "),
				style: st
			},
			children: at
		}, g);
	})) });
};
// src/components/AmountErrorAlert.tsx
function lv({ message: e, id: t }) {
	return /* @__PURE__ */ Q(v0, {
		forceVisible: !0,
		inSurfaceStack: !0,
		messageId: t,
		content: {
			legacyTitle: e,
			preferLegacyTitle: !0,
			tone: "danger",
			icon: /* @__PURE__ */ Q(Sr, {})
		}
	});
}
// src/components/SuggestedAmountButtons.tsx
function uv({ suggestions: e, activeSuggestion: t, formatLabel: n, amountLimits: r, isSuggestionSupported: i, disabled: a = !1, ...o }) {
	let s = B(), c = A();
	return /* @__PURE__ */ Q(oa, {
		...o,
		rootAttributes: {
			id: s.id("amount-suggestions"),
			className: s.className("amount-suggestions")
		},
		items: e.map((e) => {
			let o = c(e);
			return {
				id: o,
				domId: s.id("amount-suggestion", { slug: o }),
				value: e,
				label: n?.(e) ?? e,
				selected: e === t,
				disabled: a || !(i ? i(e) : nt(e, { limits: r }).isValid)
			};
		})
	});
}
// src/lib/compactHostedFieldsTheme.ts
function dv(e, t) {
	let n = t.defaultView;
	if (!n) return e;
	let r = t.createElement("span");
	r.hidden = !0;
	let i = r.attachShadow({ mode: "closed" }), a = /* @__PURE__ */ new Map(), o = e["--pc-color-scheme"] === "dark" ? "dark" : "light";
	for (let n of Object.values(e)) {
		if (typeof n != "string" || a.has(n) || !/\b(?:color|color-mix|light-dark|oklch|oklab)\(/i.test(n) || /\b(?:var\(|env\(|attr\(|currentColor\b)/i.test(n)) continue;
		let e = t.createElement("span");
		e.style.color = n, e.style.color && (e.style.setProperty("forced-color-adjust", "none"), e.style.colorScheme = o, a.set(n, e), i.appendChild(e));
	}
	if (!a.size) return e;
	let s = /* @__PURE__ */ new Map();
	t.body.appendChild(r);
	try {
		for (let [e, t] of a) {
			let r = n.getComputedStyle(t).color;
			r && r.length < e.length && s.set(e, r);
		}
	} finally {
		r.remove();
	}
	return Object.fromEntries(Object.entries(e).map(([e, t]) => [e, typeof t == "string" ? s.get(t) ?? t : t]));
}
// src/lib/hostedFields.ts
var fv = /* @__PURE__ */ function(e) {
	return e.INIT = "INIT", e.TOKENIZE = "TOKENIZE", e.LAYOUT = "HF_LAYOUT", e.FORM_DATA = "HF_FORM_DATA", e.FORM_STATE = "HF_FORM_STATE", e.CARD_BRAND = "HF_CARD_BRAND", e.AUTO_FOCUS_NEXT = "HF_AUTO_FOCUS_NEXT", e.CAPABILITIES = "HF_CAPABILITIES", e.READY = "HF_READY", e.ERROR = "HF_ERROR", e.RESET = "RESET", e;
}({}), pv = 5, mv = (e) => ({
	groupedCardInputs: e?.groupedCardInputs === !0,
	fieldOverrides: e?.fieldOverrides === !0,
	expiryDateValidation: e?.expiryDateValidation === !0,
	...e?.themeCss === void 0 ? {} : { themeCss: e.themeCss }
}), hv = "hosted_fields.title", gv = Object.freeze(["allow-scripts", "allow-same-origin"]), _v = "error.hosted_fields_error_received", vv = 5e3, yv = 65536, bv = 250, xv = 3e4, Sv = 20, Cv = 120, wv = Object.freeze({
	border: "0",
	width: "100%",
	height: "100%",
	display: "block",
	backgroundColor: "transparent",
	colorScheme: "normal"
}), Tv = "hf-merchant-fonts", Ev = "--hf-font-family", ey = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Helvetica Neue', sans-serif", ty = (e) => {
	if (!e || typeof e != "object") return !1;
	let t = e;
	return !(typeof t.type != "string" || !Object.values(fv).includes(t.type));
}, ny = (e) => {
	let t = e.document ?? (typeof document < "u" ? document : void 0);
	if (!t) throw Error("createHostedFieldsIframe requires a Document instance.");
	let n = t.createElement("iframe");
	n.title = u(e.title) ?? "hosted_fields.title", e.ariaLabel && n.setAttribute("aria-label", e.ariaLabel), n.name = e.name ?? "cashier-hosted-fields", e.className && (n.className = e.className);
	let r = gv.join(" ");
	r && n.setAttribute("sandbox", r);
	let i = u(e.allow);
	i && n.setAttribute("allow", i), e.referrerPolicy && (n.referrerPolicy = e.referrerPolicy), n.setAttribute("src", e.src), n.setAttribute("loading", "eager");
	let a = e.styles ?? {}, o = {
		...wv,
		...a
	};
	if (Object.assign(n.style, o), n.setAttribute("frameborder", "0"), e.attributes) for (let [t, r] of Object.entries(e.attributes)) r != null && n.setAttribute(t, String(r));
	return n;
}, ry = (e, t, n) => {
	let r = n ?? e.getAttribute("src") ?? e.src, i = u(r) ?? "", a;
	if (i.length === 0) throw Error("Hosted fields iframe requires a target origin. Set controller.targetOrigin or iframe src.");
	if (i === "*") throw Error("Hosted fields target origin cannot be a wildcard (*).");
	try {
		a = new URL(i, t.location.href);
	} catch {
		throw Error(`Invalid hosted fields target origin: ${i}`);
	}
	if (!a.protocol || a.origin === "null") throw Error(`Hosted fields target origin must resolve to a valid origin. Received: ${i}`);
	return a.origin;
}, iy = (e) => {
	let { container: t, iframe: n } = e, r = n.document ?? t.ownerDocument, i = ny({
		...n,
		document: r
	}), a = r.defaultView ?? void 0, o = i.getAttribute("src") ?? n.src;
	i.removeAttribute("src");
	let s = oy({
		iframe: i,
		targetOrigin: e.controller?.targetOrigin ?? o,
		win: e.controller?.win ?? a,
		onStartupStalled: e.controller?.onStartupStalled
	});
	t.firstChild && t.replaceChildren(), t.appendChild(i), i.setAttribute("src", o);
	let c = !1;
	return {
		iframe: i,
		controller: s,
		destroy: () => {
			c || (c = !0, s.destroy(), i.parentNode === t && t.removeChild(i));
		}
	};
};
function ay(e, t) {
	let n = {
		type: "INIT",
		protocolVersion: e.protocolVersion ?? pv,
		debugMode: !!e.debugMode,
		fields: e.fields ?? void 0,
		autoFocusNextField: e.autoFocusNextField,
		theme: e.uiTheme ?? void 0,
		tenantId: e.pciTenantId,
		...e.uiGroupCardInputs === void 0 ? {} : { uiGroupCardInputs: e.uiGroupCardInputs }
	};
	return JSON.stringify(n).length > yv && (!n.theme || (n.theme = dv(n.theme, t), JSON.stringify(n).length > yv)) ? null : {
		...n,
		fonts: e.fonts ?? void 0,
		css: e.css ?? void 0
	};
}
var oy = (e) => {
	let { iframe: t } = e, n = e.win ?? (typeof window < "u" ? window : void 0);
	if (!n) throw Error("Hosted fields controller requires a Window instance.");
	let r = ry(t, n, e.targetOrigin), i = {}, a = !1, o = !1, s = !1, c = !1, l = 0, d = null, f = null, p = {}, m = null, h = null, g = null, _ = !1, v = null, y = null, b = 0, x = !1, S = !1, C = !1, w = null, T = (e) => {
		w &&= (n.clearTimeout(w.timeoutId), e && w.reject(e), null);
	}, E = (e) => {
		if (a) return;
		let n = t.contentWindow;
		n && n.postMessage(e, r);
	}, D = (e) => {
		if (!o && !e?.force || !m || F()?.URL === "about:blank") return;
		let t = {
			...m,
			css: p.themeCss === !0 ? m.css : void 0
		}, n = JSON.stringify(t);
		(e?.bypassSignature || g !== n) && (g = n, E(t), p.themeCss !== !0 && typeof t.theme?.["--hf-font-family"] == "string" && E({
			type: "INIT",
			protocolVersion: t.protocolVersion,
			theme: t.theme
		}));
	}, ee = () => {
		y &&= (n.clearTimeout(y), null), b = 0;
	}, te = () => {
		if (a || !m || d || S) return;
		S = !0;
		let t = l;
		e.onStartupStalled?.(() => !a && t === l && m !== null && d === null);
	}, O = () => {
		l += 1, ee(), T(/* @__PURE__ */ Error("Hosted fields document reloaded before response.")), o = !1, s = !1, g = null, d = null, f = null, p = {}, _ && (v = null), C = !1, S = !1, i.onLoading?.("navigation");
	}, ne = () => {
		let e = t.getAttribute("src");
		if (x || !t.isConnected || F()?.URL !== "about:blank" || !e) return !1;
		try {
			if (new URL(e, n.location.href).origin !== r) return !1;
		} catch {
			return !1;
		}
		return x = !0, O(), c = !1, t.setAttribute("src", e), re(), !0;
	}, re = () => {
		if (!m || d || y) return;
		b = s ? Sv : Cv;
		let e = () => {
			if (y = null, !m || d) b = 0;
			else if (b <= 0) {
				if (ne()) return;
				C ? y = n.setTimeout(() => {
					y = null, te();
				}, xv) : te();
			} else D({
				force: !0,
				bypassSignature: !0
			}), --b, y = n.setTimeout(e, bv);
		};
		y = n.setTimeout(e, bv);
	}, ie = () => {
		o || (o = !0, i.onReady?.());
	}, k = () => {
		s || (s = !0, b = Sv);
	}, A = () => {
		k(), ie(), g = null, D({ force: !0 }), re();
	}, j = () => {
		F()?.URL !== "about:blank" && (c && (O(), _ && i.onConfigurationError?.()), c = !0, k(), d || (g = null), D({ force: !0 }), re());
	}, M = (e) => {
		if (!w) return;
		if (!e) {
			T(/* @__PURE__ */ Error("No form data received from hosted fields iframe."));
			return;
		}
		let { resolve: t } = w;
		T(), t(e);
	}, N = (e) => {
		if (!w) {
			d || te();
			return;
		}
		let t = u(e.message) ?? _v;
		T(Error(t));
	}, P = (e) => {
		let t = p.themeCss === !0;
		p = mv(e.capabilities), i.onCapabilities?.(p, e), !t && p.themeCss === !0 && g !== null && m?.css && D({ force: !0 });
	}, F = () => {
		try {
			let e = t.contentWindow?.document;
			return e && Reflect.get(e, "URL"), e ?? null;
		} catch {
			return null;
		}
	}, ae = (e) => {
		let t = F();
		t && _y(e.fonts, { document: t }), i.onInit?.(e.fonts, e);
	}, I = (e) => {
		if (e.source !== t.contentWindow || e.origin !== r || !ty(e.data)) return;
		let n = e.data;
		_ ? (n.type === "HF_CAPABILITIES" && P(n), n.type === "HF_READY" && k(), v && n.type === "HF_FORM_STATE" && (f = n.formState ?? null), w && n.type === "HF_FORM_DATA" && M(n.formData), w && n.type === "HF_ERROR" && N(n)) : (C = !0, n.type === "INIT" && ae(n), n.type === "HF_READY" && A(), n.type === "HF_CAPABILITIES" && P(n), n.type === "HF_LAYOUT" && n.layout && Number.isFinite(n.layout.containerHeight) && n.layout.containerHeight > 0 && (ee(), ie(), d = n.layout, i.onLayout?.(n.layout, n)), n.type === "HF_FORM_DATA" && M(n.formData), n.type === "HF_FORM_STATE" && (f = n.formState ?? null), n.type === "HF_ERROR" && N(n), i.onMessage?.(n));
	};
	return n.addEventListener("message", I), t.addEventListener("load", j), {
		configure: (e) => {
			if (a) return;
			let n = e ? {
				debugMode: e.debugMode,
				fields: e.fields ?? null,
				fonts: e.fonts ?? null,
				uiTheme: e.uiTheme ?? null,
				css: e.css ?? null,
				protocolVersion: e.protocolVersion,
				pciTenantId: e.pciTenantId,
				autoFocusNextField: e.autoFocusNextField,
				uiGroupCardInputs: e.uiGroupCardInputs
			} : null, r = JSON.stringify(n);
			if (r === h) return;
			let c = n ? ay(n, t.ownerDocument) : null;
			l += 1;
			let u = _;
			if (_ = n !== null && !c, h = r, m = c, S = !1, ee(), g = null, _) {
				o = !1, d = null, i.onConfigurationError?.();
				return;
			}
			let p = c && JSON.stringify({
				fields: c.fields,
				tenantId: c.tenantId,
				protocolVersion: c.protocolVersion
			}, (e, t) => e === "groupLabel" ? void 0 : t), y = p !== null && p === v;
			if (v = p, y || (f = null), !y || !d) {
				let e = d !== null;
				d = null, (e || u) && (o = !1, i.onLoading?.("configuration"));
			}
			m && (D({ force: s && !o }), re());
		},
		tokenize: (e) => {
			if (a) return Promise.reject(/* @__PURE__ */ Error("Hosted fields controller destroyed before response."));
			if (!o) return Promise.reject(/* @__PURE__ */ Error("Hosted fields iframe is not ready."));
			if (w) return Promise.reject(/* @__PURE__ */ Error("Hosted fields tokenization already pending."));
			if (!t.contentWindow) return Promise.reject(/* @__PURE__ */ Error("Hosted fields iframe window unavailable."));
			let r = e?.timeoutMs ?? vv;
			return new Promise((t, i) => {
				w = {
					resolve: t,
					reject: i,
					timeoutId: n.setTimeout(() => {
						w = null, i(/* @__PURE__ */ Error("No response from hosted fields iframe."));
					}, r)
				}, E({
					type: "TOKENIZE",
					saveAccount: e?.saveAccount
				});
			});
		},
		destroy: () => {
			a || (a = !0, o = !1, T(/* @__PURE__ */ Error("Hosted fields controller destroyed before response.")), n.removeEventListener("message", I), t.removeEventListener("load", j), ee(), i = {}, m = null, d = null, f = null);
		},
		setCallbacks: (e) => {
			a || (i = e ?? {});
		},
		isReady: () => o,
		getLastLayout: () => d,
		getLastFormState: () => _ ? null : f,
		getCapabilities: () => p,
		reset: () => {
			f = null, E({ type: "RESET" }), _ && (v = null, i.onConfigurationError?.());
		}
	};
}, sy = /* @__PURE__ */ new Set([
	"woff2",
	"woff",
	"truetype",
	"opentype"
]), cy = /* @__PURE__ */ new Set([
	"auto",
	"block",
	"swap",
	"fallback",
	"optional"
]), ly = (e) => {
	let t = e.split(h)[0]?.toLowerCase() ?? "";
	if (t.endsWith(".woff2")) return "woff2";
	if (t.endsWith(".woff")) return "woff";
	if (t.endsWith(".ttf") || t.endsWith(".ttc")) return "truetype";
	if (t.endsWith(".otf")) return "opentype";
	if (t.startsWith("data:font/woff2")) return "woff2";
	if (t.startsWith("data:font/woff")) return "woff";
	if (t.startsWith("data:font/ttf") || t.startsWith("data:font/truetype")) return "truetype";
	if (t.startsWith("data:font/otf") || t.startsWith("data:font/opentype")) return "opentype";
}, uy = (e) => {
	if (!e) return null;
	let t = u(e);
	return t && (g.test(t) || c.test(t)) ? t : null;
}, dy = (e) => {
	if (e) return sy.has(e) ? e : void 0;
}, fy = (e) => e && cy.has(e) ? e : "swap", py = (e) => {
	if (!e || e.length === 0) return [];
	let t = [];
	for (let n of e) {
		let e = u(n.family) ?? "";
		if (!e) continue;
		let r = [];
		for (let e of n.sources) {
			let t = uy(e.url);
			if (!t) continue;
			let n = dy(e.format) ?? ly(t);
			r.push({
				url: t,
				format: n,
				weight: e.weight,
				style: e.style === "italic" ? "italic" : "normal",
				display: fy(e.display)
			});
		}
		r.length !== 0 && t.push({
			family: e,
			sources: r
		});
	}
	return t;
}, my = (e) => {
	if (e.length === 0) return "";
	let t = [];
	for (let n of e) {
		let e = /* @__PURE__ */ new Map();
		for (let t of n.sources) {
			let n = t.weight ?? "normal", r = t.style, i = t.display, a = `${String(n)}__${r}__${i}`, o = e.get(a);
			o ? o.push(t) : e.set(a, [t]);
		}
		for (let [r, i] of e.entries()) {
			let [e, a, o] = r.split("__"), s = i.map(({ url: e, format: t }) => {
				let n = t ? ` format('${t}')` : "";
				return `url(${JSON.stringify(e)})${n}`;
			}).join(", ");
			t.push([
				"@font-face {",
				`  font-family: ${JSON.stringify(n.family)};`,
				`  font-style: ${a};`,
				`  font-weight: ${e};`,
				`  font-display: ${o};`,
				`  src: ${s};`,
				"}"
			].join("\n"));
		}
	}
	return t.join("\n");
}, hy = (e) => {
	let t = e.getElementById(Tv);
	t?.parentNode && t.parentNode.removeChild(t);
}, gy = (e, t) => {
	let n = e.documentElement;
	if (t.length === 0) {
		n.style.setProperty(Ev, ey);
		return;
	}
	let r = [Array.from(new Set(t.map((e) => e.family))).map((e) => JSON.stringify(e)).join(", "), ey].join(", ");
	n.style.setProperty(Ev, r);
}, _y = (e, t) => {
	let n = null;
	if (t?.document) n = t.document;
	else {
		let e = globalThis.document;
		e && (n = e);
	}
	if (!n) return;
	hy(n);
	let r = py(e);
	if (gy(n, r), r.length === 0) return;
	let i = n.getElementsByTagName("head").item(0);
	if (!i) return;
	let a = my(r);
	if (!a) return;
	let o = n.createElement("style");
	o.id = Tv, o.append(n.createTextNode(a)), i.appendChild(o);
}, vy = "--hf-font-family", yy = {
	background: "background",
	text: "foreground",
	placeholder: "placeholder",
	"label-text": "label-foreground"
}, by = new Set(Object.values(yy).map((e) => `--pc-color-input-${e}`)), xy = [
	"invalid-background",
	"invalid-background-hover",
	"invalid-border",
	"invalid-focus-ring",
	"invalid-foreground",
	"invalid-placeholder"
], Sy = new Set(xy.map((e) => `--pc-color-input-${e}`)), Cy = ["border", "border-hover"], wy = new Set(Cy.map((e) => `--pc-color-input-${e}`)), Ty = ["danger-error-foreground", "error-foreground"], Ey = new Set(Ty.map((e) => `--pc-color-input-${e}`)), e2 = /* @__PURE__ */ new Set([
	...by,
	...Ey,
	"--pc-color-input-background-hover",
	"--pc-color-input-background-active",
	"--pc-color-input-focus-border",
	"--pc-color-input-focus-ring",
	"--pc-color-input-disabled-background",
	"--pc-color-input-disabled-foreground",
	"--pc-color-input-readonly-background",
	"--pc-color-input-readonly-foreground",
	"--pc-color-input-autofill-foreground",
	"--pc-color-input-invalid-placeholder"
]), t2 = (e) => {
	let t = e?.closest(".pc-ui__credit-card-panel"), n = e?.ownerDocument.defaultView;
	if (!e || !t?.dataset.pcInputContext || !n) return;
	let r = new Set(t.dataset.pcInputContext.split(" ")), { theme: i } = t.dataset, a = !!(i && i !== "neutral" && i !== "brandless-card"), o = n.getComputedStyle(t), s = n.getComputedStyle(e), c = {
		overrides: {},
		defaults: {},
		...a ? { branded: !0 } : {}
	};
	for (let [e, t] of Object.entries(yy)) {
		if (!r.has(e)) continue;
		let n = `--pc-color-input-${t}`, i = s.getPropertyValue(n).trim();
		if (!i || i.includes("var(--pc-color-credit-card-panel-")) continue;
		let a = o.getPropertyValue(`--pc-color-credit-card-panel-input-${t}`).trim() ? c.overrides : c.defaults;
		a[n] = i;
	}
	let l = (e) => !!s.getPropertyValue(`--_pc-explicit-input-${e}`).trim(), u = r.has("error-override"), d = u || r.has("error-contrast"), f = [
		...Ty.filter((e) => d || l(e)),
		...r.has("background") ? [
			"background-hover",
			"background-active",
			"disabled-background",
			"readonly-background"
		] : [],
		...a ? [...Cy, ...xy] : [],
		...!a && r.has("placeholder") ? ["invalid-placeholder"] : [],
		...r.has("text") ? [
			"focus-border",
			"focus-ring",
			"disabled-foreground",
			"readonly-foreground",
			"autofill-foreground"
		] : []
	];
	for (let e of f) {
		let t = `--pc-color-input-${e}`, n = s.getPropertyValue(t).trim();
		if (!n || n.includes("var(--pc-color-credit-card-panel-")) continue;
		let r = Ey.has(t), i = r || a && Sy.has(t), d = r && u || i && l(e), f = a && wy.has(t) && (o.getPropertyValue(`--pc-resolved-card-input-${e}`).trim() || l(e) || s.getPropertyValue(`--_pc-explicit-card-input-${e}`).trim()), p = d || f ? c.overrides : c.defaults;
		p[t] = n;
	}
	return c;
}, n2 = (e) => {
	if (typeof e == "string") return e.trim() || void 0;
}, r2 = (e) => {
	if (!e) return;
	let t = e;
	return n2(t.fontFamily) ?? n2(t[vy]) ?? n2(t["hf-font-family"]);
}, i2 = /* @__PURE__ */ new Set([
	"--pc-color-input-error-foreground",
	"--pc-color-input-helper-foreground",
	"--pc-color-input-label-foreground",
	"--pc-color-input-invalid-background",
	"--pc-color-input-invalid-background-hover",
	"--pc-color-input-invalid-border",
	"--pc-color-input-invalid-focus-ring",
	"--pc-opacity-input-invalid-background"
]), a2 = (e, t) => {
	if (!e) return {};
	let n = {};
	for (let [r, i] of Object.entries(e)) {
		if (!r.startsWith("--pc-") && !r.startsWith("--hf-") || /^--pc-(?:css|internal|palette|resolved)-/.test(r) || t && i2.has(r) || t?.branded && Sy.has(r)) continue;
		if (typeof i == "number") {
			n[r] = i;
			continue;
		}
		if (typeof i != "string") continue;
		let e = i.trim();
		e && (n[r] = e);
	}
	return n;
}, o2 = (e) => e.startsWith("--pc-") || e.startsWith("--hf-") ? e : e.startsWith("pc-") || e.startsWith("hf-") ? `--${e}` : null, s2 = (e) => typeof e == "number" || typeof e == "string" && e.trim().length > 0, c2 = (e, t, n) => {
	let r = {}, i = {}, a = r2(t);
	if (t) for (let [e, n] of Object.entries(t)) {
		let t = o2(e);
		t && s2(n) && (i[t] = n);
	}
	let o = t;
	if (o?.variables) for (let [e, t] of Object.entries(o.variables)) {
		let n = o2(e);
		n && s2(t) && (i[n] = t);
	}
	let s = pa(i);
	Object.assign(r, i, s), Object.assign(r, a2(e?.(), n));
	for (let [e, t] of Object.entries(n?.defaults ?? {})) {
		let i = n?.branded && Sy.has(e), a = n?.branded && wy.has(e) && !(e in r);
		(e2.has(e) || i || a) && !(e in s) && s2(t) && (r[e] = t);
	}
	for (let [e, t] of Object.entries(n?.overrides ?? {})) {
		let i = n?.branded && Sy.has(e), a = n?.branded && wy.has(e);
		(by.has(e) || Ey.has(e) || i || a) && s2(t) && (r[e] = t);
	}
	let c = r["--pc-color-input-invalid-border"];
	return n?.branded && c && !r["--pc-color-input-danger-border"] && (r["--pc-color-input-danger-border"] = c), a && !(vy in r) && (r[vy] = a), fa(r);
}, l2 = ".pc-hosted-fields__root";
function u2({ snapshot: e, theme: t, cssText: n, sourceScopeSelector: r, cardContext: i }) {
	let a = Object.fromEntries(Object.entries(c2(e, t, i)).sort(([e], [t]) => e.localeCompare(t))), o = Object.fromEntries([
		"--pc-autofill-surface",
		"--pc-color-input-autofill-background",
		"--pc-color-input-autofill-foreground"
	].flatMap((e) => {
		let t = a[e];
		return typeof t == "string" ? [[e, t]] : [];
	})), s = {
		...t,
		...o
	}, c = no(s, {
		scopeSelector: l2,
		cssUrlText: n
	}), l = a["--hf-font-family"];
	return typeof l == "string" && (a["--hf-font-family"] = io(l, n ?? "", r, l2)), {
		uiTheme: Object.keys(a).length > 0 ? a : void 0,
		css: [`${l2}{color-scheme:var(--pc-color-scheme,light)}`, c.cssText].join("\n")
	};
}
// src/lib/themeSnapshot.ts
var d2 = (e, t) => {
	let n = e.ownerDocument.createElement("span");
	n.style.cssText = "position:absolute;visibility:hidden;pointer-events:none", e.appendChild(n);
	try {
		let e = [
			"var(--pc-autofill-surface,var(--pc-color-input-autofill-background))",
			"var(--pc-internal-autofill-backing,var(--pc-resolved-autofill-backing,transparent))",
			"var(--pc-resolved-theme-surface,Canvas)",
			"Canvas"
		].map((e) => (n.style.backgroundColor = e, t.getComputedStyle(n).backgroundColor));
		return Tt(e);
	} finally {
		n.remove();
	}
}, f2 = (e, t) => {
	if (e) for (let n = 0; n < e.length; n += 1) {
		let r = e.item(n);
		(r.startsWith("--pc-") && !/^--pc-(?:css|internal|palette|resolved)-/.test(r) || r.startsWith("--hf-")) && t.add(r);
	}
}, p2 = (e, t) => {
	"style" in e && f2(e.style, t), "cssRules" in e && m2(e.cssRules, t);
}, m2 = (e, t) => {
	if (e) for (let n of Array.from(e)) p2(n, t);
}, h2 = (e, t) => {
	for (let n of Array.from(e.styleSheets)) try {
		m2(n.cssRules, t);
	} catch {}
}, g2 = (e) => {
	let t = e?.ownerDocument.defaultView;
	if (!e || !t) return;
	let n = t.getComputedStyle(e), r = /* @__PURE__ */ new Set();
	f2(n, r);
	let i = e;
	for (; i;) {
		"style" in i && f2(i.style, r);
		let e = i.getRootNode();
		i = i.parentElement ?? ("host" in e ? e.host : null);
	}
	h2(e.ownerDocument, r);
	let { colorScheme: a } = n, o = (a === "light" || a === "dark") && !!e.closest(".pc-ui__credit-card-panel[data-pc-card-control-tone]"), s = { "--pc-color-scheme": a === "dark" ? "dark" : "light" };
	for (let e of r) {
		if (e === "--pc-color-scheme" && o) continue;
		let t = u(n.getPropertyValue(e));
		t && (s[e] = t);
	}
	let c = n.getPropertyValue("--pc-palette-input-background").trim(), l;
	if (!s["--pc-color-input-background"] && c && (s["--pc-color-input-background"] = c), Object.values(s).some((e) => /\bCanvas(?:Text)?\b/i.test(e)) || /\bcurrentcolor\b/i.test(s["--pc-color-input-autofill-foreground"] ?? "")) {
		let n = e.ownerDocument.createElement("span");
		n.style.cssText = "position:absolute;visibility:hidden;pointer-events:none;color:CanvasText;background-color:Canvas", e.appendChild(n);
		let r = t.getComputedStyle(n);
		l = {
			canvas: r.backgroundColor,
			canvastext: r.color
		}, n.remove();
	}
	let d = n.color ? {
		...l,
		currentcolor: n.color
	} : l, f = l ? {
		...l,
		currentcolor: l.canvastext
	} : void 0;
	for (let [e, t] of Object.entries(s)) {
		let n = e === "--pc-color-input-autofill-foreground", r = l;
		n ? r = f : e.startsWith("--pc-color-") && (r = d), s[e] = Tu(t, s["--pc-color-scheme"] === "dark" ? "dark" : "light", r);
	}
	if (!s["--hf-font-family"] || s["--hf-font-family"] === "inherit") {
		let e = s["--pc-font-input-family"];
		s["--hf-font-family"] = e && e !== "inherit" ? e : n.fontFamily;
	}
	if (s["--pc-color-input-autofill-background"] || s["--pc-autofill-surface"]) {
		let n = d2(e, t);
		n && (s["--pc-autofill-surface"] = n, s["--pc-color-input-autofill-background"] = n);
	}
	return s;
}, _2 = "/logos/payment-types/", v2 = "/assets/payment-type-logos/", y2 = /^\/releases\/[^/]+\//u, b2 = /^([a-z\d-]+?)(?:-compact)?(?:-dark)?(?:\.[a-f\d]{64})?\.svg$/iu, x2 = (e, t) => {
	if (!e) return !1;
	let n = typeof e == "string" ? [e] : Object.values(e);
	return n.length > 0 && n.every((e) => {
		try {
			let { pathname: n } = new URL(e, "https://localhost"), r = n.slice(0, n.lastIndexOf("/") + 1), i = r.replace(y2, "/"), a = r === _2 || i === v2, o = n.slice(r.length), s = b2.exec(o)?.[1];
			return a && s?.toLowerCase() === t;
		} catch {
			return !1;
		}
	});
}, S2 = (e) => x2(e, "card"), C2 = (e, t) => !!(t && x2(e, t)), w2 = (e) => e.replace(/\/+$/, ""), T2 = (e, t, n) => {
	let r = t?.trim();
	if (r) try {
		let t = new URL(r);
		return !t.pathname.endsWith(v2) && !t.pathname.endsWith(_2) ? void 0 : (t.pathname = `${_2}${n === "dark" ? `${e}-dark.svg` : `${e}.svg`}`, t.search = "", t.hash = "", t.toString());
	} catch {}
}, E2 = (e, t) => {
	if (!e) return;
	let n = t?.trim(), r = n ? {
		default: T2(e, n, "default") ?? `${w2(n)}/${e}.svg`,
		dark: T2(e, n, "dark") ?? `${w2(n)}/${e}-dark.svg`
	} : void 0;
	return {
		brand: e,
		theme: ha(e),
		logo: r
	};
};
// src/components/PaymentFormSurface.tsx
function e4({ animateEntrance: e = !1, layoutSlot: t, ...n }) {
	let r = B(), i = mc[n.kind];
	return /* @__PURE__ */ Q(hc, {
		...n,
		rootAttributes: {
			...r.attrs(i),
			"data-slot": t
		},
		entranceClassName: e ? gi : void 0
	});
}
// src/components/hostedFieldsExitFocus.ts
var t4 = /* @__PURE__ */ new Set([
	"button",
	"checkbox",
	"color",
	"file",
	"hidden",
	"image",
	"radio",
	"range",
	"reset",
	"submit"
]), n4 = (e) => typeof CSS < "u" && typeof CSS.escape == "function" ? CSS.escape(e) : e.replace(/["\\]/g, "\\$&"), r4 = (e) => {
	let t = e?.id;
	return typeof t == "string" && t.length > 0 ? t : null;
}, i4 = ({ cardLayoutDetailsField: e, cardLayoutFooterField: t, fieldsAfterHosted: n = [] }) => r4(e) || r4(t) || r4(n[0]), a4 = (e) => e instanceof HTMLTextAreaElement ? !e.disabled && !e.readOnly : e instanceof HTMLInputElement && !e.disabled && !e.readOnly && !t4.has(e.type.toLowerCase()), o4 = (e, t = document) => {
	if (!e) return !1;
	let n = n4(e), r = t.querySelector(`[name="${n}"]`);
	return a4(r) ? (r.focus(), t.activeElement === r) : !1;
}, s4 = /* @__PURE__ */ new Set(["display", "qrcode"]), c4 = (e) => ({
	name: e.name,
	type: e.type,
	typeId: e.typeId,
	method: e.method,
	...e.accountId ? { accountId: e.accountId } : {},
	...e.service ? { service: e.service } : {}
}), l4 = (e, t) => !!e.id && !e.hidden && yt(e, t).visible, u4 = (e, t) => s4.has(e.type ?? "") ? e.defaultValue ?? "" : t[e.id ?? ""] ?? "", d4 = ({ errors: e, field: t, initialValues: n, value: r }) => {
	let i = t.id ?? "", a = s4.has(t.type ?? ""), o = !!t.validation?.required?.value, s = a || !Tn(e[i]);
	return {
		type: t.type ?? "text",
		readOnly: a,
		required: o,
		dirty: !a && r !== n[i],
		valid: s,
		complete: a || s && (!o || ve(r))
	};
}, f4 = ({ amount: e, bonusCode: t, canSubmit: n, complete: r, currency: i, dirty: a, errors: o, fields: s, hostedFields: c, initialValues: l, method: u, paymentType: d, submitting: f, valid: p, values: m }) => {
	if (fn(s, m).length > 0) return null;
	let h = {}, g = {};
	for (let e of s) {
		let t = e.id;
		if (!t || !l4(e, m)) continue;
		let n = u4(e, m);
		h[t] = n, g[t] = d4({
			errors: o,
			field: e,
			initialValues: l,
			value: n
		});
	}
	return {
		amount: e,
		currency: i,
		method: u,
		paymentType: c4(d),
		bonusCode: t,
		values: h,
		fields: g,
		hostedFields: c ? { ...c } : null,
		dirty: a,
		valid: p,
		complete: r,
		submitting: f,
		canSubmit: n
	};
}, p4 = 200, m4 = 2, h4 = 50, g4 = 1, _4 = [], v4 = /* @__PURE__ */ new WeakMap(), y4 = (e) => e ? e.isComplete === void 0 ? e.dirty === void 0 ? !!e.isValid : !!(e.isValid && e.dirty) : e.isComplete : !1, b4 = async (e) => {
	if (!e.current) return !0;
	let t = await e.current.validateForm();
	return !Tn(t);
}, x4 = (e, t) => t.reduce((t, n) => {
	let r = n.id;
	return !r || !Object.prototype.hasOwnProperty.call(e, r) || (t[r] = e[r]), t;
}, {}), S4 = [], C4 = mv(), w4 = "pan", T4 = "expiryDate", E4 = "csc", e3 = "amount", t3 = (e) => (e ?? []).some((e) => e.id === e3), n3 = (e, t) => {
	let n = [...e ?? _4];
	return t ? n.filter((e) => e.id !== e3) : n;
}, r3 = "field.card.pan.luhn_invalid", i3 = "field.card.label", a3 = wr(Sa, "gap-y-[var(--pc-resolved-space-stack-gap-compact,0.5rem)]"), o3 = "mt-1", s3 = "mbs-[var(--pc-resolved-space-stack-gap,1rem)]", c3 = "mt-0", l3 = "pointer-events-none absolute right-0 flex justify-end", u3 = "calc(var(--pc-size-input-height,2.25rem) + var(--pc-space-input-label-gap,0.25rem) + var(--pc-space-input-label-gap,0.25rem) + 2.5rem + 2px + var(--pc-size-input-focus-ring,3px) + var(--pc-size-input-focus-ring,3px))", d3 = /* @__PURE__ */ new Set([
	w4,
	T4,
	E4
]), f3 = (e) => typeof e.id == "string" && d3.has(e.id), p3 = (e) => (e ?? []).filter(f3).length > 1, m3 = (e) => e?.type === "checkbox", h3 = (e) => e?.luhn ? e : {
	...e ?? {},
	luhn: {
		value: !0,
		invalidMessage: r3,
		invalidMessageKeys: [r3]
	}
}, g3 = (e, t, n, r = {}) => {
	let i = n(e.labelKeys ?? e.label), a = e.placeholder ? t(e.placeholder) : void 0, o = e.id === w4 ? h3(e.validation) : e.validation, { overrides: s, ...c } = e, l = r.includeOverrides ? be(s, n) : void 0, u = N(o, n), d = e.id === T4 && !r.includeExpiryDateValidation && u?.expiryDate ? (() => {
		let { expiryDate: e, ...t } = u;
		return Object.keys(t).length > 0 ? t : void 0;
	})() : u;
	return {
		...c,
		label: i,
		...a ? { placeholder: a } : {},
		reserveMessageSpace: r.reserveMessageSpace ?? !1,
		validation: d,
		...l ? { overrides: l } : {}
	};
}, _3 = (e, t) => {
	if (!p3(e)) return [...e];
	let n = e.filter(f3).map((e, n) => n === 0 ? {
		...e,
		label: t,
		ariaLabel: e.label
	} : e), r = !1;
	return e.reduce((e, t) => f3(t) ? (r ||= (e.push(n), !0), e) : (e.push(t), e), []);
}, v3 = "Secure card fields are temporarily unavailable", y3 = "We couldn't verify your card details.", b3 = /* @__PURE__ */ new Set([
	"error.hosted_fields_not_ready",
	"Hosted fields iframe is not ready.",
	"Hosted fields iframe window unavailable.",
	"Hosted fields controller destroyed before response."
]), x3 = /* @__PURE__ */ new Set([
	"error.hosted_fields_error_received",
	"Hosted fields tokenization already pending.",
	"No response from hosted fields iframe.",
	"No form data received from hosted fields iframe."
]), S3 = (e, t, n) => n(u(e) ?? u(t)), C3 = (e) => {
	let t = u(e);
	return !t || x3.has(t) ? y3 : b3.has(t) ? v3 : t;
}, w3 = (e) => {
	let t = S_.generate[e];
	return [{
		value: t ? t() : S_.valid[e],
		label: "Valid"
	}, {
		value: S_.invalid[e],
		label: "Invalid"
	}].filter(({ value: e }) => e === void 0 ? !1 : typeof e != "string" || e.length > 0).map(({ value: e, label: t }) => ({
		value: e,
		label: t
	}));
}, T3 = (e) => w3(e).length > 0, E3 = (e, t) => {
	let n = u(e);
	if (!n) return null;
	try {
		let e = t ? new URL(n, t) : new URL(n);
		if (e.protocol !== "http:" && e.protocol !== "https:" || e.origin === "null") return null;
		let r = e.pathname || "/", i = r.lastIndexOf("/");
		return e.pathname = i >= 0 ? r.slice(0, i + 1) : "/", e.search = "", e.hash = "", e.toString();
	} catch {
		return null;
	}
}, e6 = (e) => {
	if (e.length === 0) return;
	let t = typeof window < "u" ? window.location.href : void 0;
	for (let n of e) {
		let e = n.logo;
		if (e) {
			if (typeof e == "string") {
				let n = E3(e, t);
				if (n) return n;
			} else if (!(typeof e != "object" || Array.isArray(e))) for (let n of Object.values(e)) {
				if (typeof n != "string") continue;
				let e = E3(n, t);
				if (e) return e;
			}
		}
	}
}, t6 = {
	field: 86,
	gap: 4,
	padding: 8,
	min: 160
}, n6 = [
	"var(--pc-size-input-height,2.25rem)",
	"2px",
	"2.5rem",
	"var(--pc-space-input-label-gap,0.25rem)",
	"var(--pc-space-input-label-gap,0.25rem)"
], r6 = (e) => {
	let t = Math.max(1, e), n = Array.from({ length: t }, () => n6).flat();
	for (let e = 1; e < t; e += 1) n.push(`${String(t6.gap)}px`);
	return n.push(`${String(t6.padding)}px`), `calc(${n.join(" + ")})`;
}, i6 = (e) => {
	let t = Math.max(1, e);
	if (t === 1) return u3;
	let n = Array.from({ length: t }, () => n6).flat();
	for (let e = 1; e < t; e += 1) n.push(`${String(t6.gap)}px`);
	return n.push("var(--pc-size-input-focus-ring,3px)", "var(--pc-size-input-focus-ring,3px)"), `calc(${n.join(" + ")})`;
}, a6 = 80, o6 = 150, s6 = "saveAccount", c6 = "card", l6 = /* @__PURE__ */ new Set([
	"holderName",
	"accountHolder",
	"cardholderName"
]), u6 = "brandless", d6 = /* @__PURE__ */ new Set([
	"--pc-size-input-focus-ring",
	"--pc-size-input-height",
	"--pc-space-input-label-gap"
]);
function f6({ id: t, onActionsChange: r, onPromptStateChange: i, onPreparedValues: o, onValuesChange: s, renderMode: c = "form", hideAmountField: l = !1, presentedAmountError: f, showWalletErrorInParent: p = !1, amountValueOverride: m, renderAfterAmountField: h, standaloneAmountLayout: g, valueOverrides: _, requireDirtyBeforeSubmit: y = !0, comboViewLayout: x = !1, comboViewSurfaceChrome: w = "contained", formSurfaceChrome: E = "plain", fieldPanelMode: D = "auto", reserveTrailingActionSpace: te = !1, animateEntrance: O = !0, observePublicState: ne = !0, onPaymentSubmitted: re }) {
	let k = B(), A = uo(le), j = e(A), M = oe(), N = M?.attempt, { debug: P, method: F, initialAmount: I, lockAmount: L, currency: R, locale: z, merchantId: ce, userId: fe, user: me, hostedFieldsUrl: he, sessionId: _e, hostedFieldsFonts: be, hostedFieldsAutoFocusNextField: xe, uiGroupCardInputs: Se, uiTheme: Ce, uiThemeCssText: we, uiCardBrand: Ee, uiSuggestAmounts: tt, uiComboView: nt, uiBonuses: rt, extraAttributes: at, hostRiskContext: st, returnUrl: ct, selectedBonusCode: ut, setCashierState: pt } = uo(le), mt = he || "https://hf.pvault.net", { translateKey: V, translateKeys: gt, resolveTextKey: _t } = ge(), { formatCurrencyValue: vt, formatDisplayValue: yt } = rn(), bt = q((e) => dt(e, R, z, A.currencyFormatOptions), [
		R,
		z,
		A.currencyFormatOptions
	]), St = Y(() => u(C(z)), [z]), Ct = Y(() => St ? [St] : void 0, [St]), wt = Y(() => V(hv), [V]), { collectors: Tt, getPaymentType: en, paymentTypesList: tn, pciTenantId: nn } = it(), { getAvailableBonusesForPaymentType: on } = xt(), sn = Y(() => e6(tn), [tn]), ln = Ce ? "neutral" : void 0, dn = Te(), H = en(t), fn = ye(), pn = ft(H), hn = q((e) => pn && N ? N.subscribe(e) : () => void 0, [N, pn]), vn = ho(hn, () => pn && !!N?.isBlocked(), () => !1), yn = Y(() => F === T.PAYIN && H?.method === "payin" ? _n(H.wallet) : null, [
		F,
		H?.method,
		H?.wallet
	]), U = dn && bo(H) ? dn : null, bn = ho(U?.subscribe ?? (() => () => void 0), U?.getSnapshot ?? (() => null), U?.getSnapshot ?? (() => null)), xn = !!o, Sn = U && H ? ae(H) : H, Cn = Y(() => ({
		sharedRuntime: dn,
		selectionBinding: Sn,
		preparesFollowingStep: xn
	}), [
		dn,
		Sn,
		xn
	]), wn = q(() => {
		if (!dn || !Sn) return;
		let e = typeof Sn == "string" ? Sn : ae(Sn);
		if (U) {
			let t = v4.get(dn);
			if (!t?.delete(Cn) || (t.size || v4.delete(dn), [...t.values()].includes(e))) return;
		}
		if (!dn.ownsSelection(e)) return;
		let t = dn.getSnapshot();
		t.phase === "collecting" && !(xn && t.presentation.screen === "paymentConfirmation") && dn.dispatch({
			type: "go-back",
			instanceId: t.instanceId
		});
	}, [
		dn,
		U,
		Sn,
		Cn,
		xn
	]);
	po(() => {
		if (!dn || !Sn) return;
		let e = typeof Sn == "string" ? Sn : ae(Sn);
		if (U) {
			let t = v4.get(dn);
			t || (t = /* @__PURE__ */ new Map(), v4.set(dn, t)), t.set(Cn, e);
		}
		let t = dn.getSnapshot();
		return t.phase === "collecting" && !dn.ownsSelection(e) && dn.dispatch({
			type: "select-payment-type",
			instanceId: t.instanceId,
			id: e
		}), U ? void 0 : wn;
	}, [
		dn,
		U,
		Sn,
		Cn,
		wn
	]), J(() => {
		if (U && Sn) return wn;
	}, [
		U,
		Sn,
		wn
	]);
	let W = q((e) => {
		if (U) for (let [t, n] of Object.entries(e)) {
			if (U.ordinaryForm.getSnapshot().values[t] === n) continue;
			let e = U.getSnapshot();
			U.dispatch({
				type: "set-field",
				instanceId: e.instanceId,
				presentationRevision: e.revision,
				id: t,
				value: n
			});
		}
	}, [U]), En = q((e) => U && H ? U.mapFormObserver(e) : e, [U, H]), tr = `payment-form:${t}`, { isSubscribed: nr, setSurfacePending: rr, publishInactive: ir } = gn(), { fields: ar, hfFields: or, name: sr, type: cr, method: lr, accountId: ur, logo: dr, service: fr } = H ?? {}, pr = a(F, H, R), mr = bn ? T0(bn.presentation, ar) : ar ?? _4, hr = new Map(bn && (bn.presentation.screen === "paymentDetails" || bn.presentation.screen === "paymentConfirmation") ? [...bn.presentation.fields, ...bn.presentation.resultFields].map((e) => [e.id, e.description?.value]) : []), gr = l || L, _r = mr ?? _4, vr = n3(_r, gr), yr = t3(ar), br = So({
		renderMode: c,
		hideAmountField: l,
		lockAmount: L,
		fields: vr
	}), xr = Y(() => d(tt), [tt]), Sr = q((e) => yt(e) || e, [yt]), Cr = (e) => new Map(ht(_r, e).flatMap((e) => e.id && e.notification ? [[e.id, e.notification]] : [])), Tr = or?.flatMap((e) => e.id && e.notification ? [{
		fieldId: e.id,
		notification: e.notification
	}] : []) ?? [], Er = Tr.filter(({ notification: e }) => vu(e)), ei = Tr.filter(({ notification: e }) => !vu(e)), G = !!(or && or.length > 0), ni = or?.some((e) => typeof e.id == "string" && d3.has(e.id)) ?? !1, ri = G && ni && cr?.toLowerCase() === c6, ii = ri && Ee, ai = ri && Se && p3(or), oi = x && w === "plain", si = L && x && !oi ? "compact" : void 0, ci = D !== "none", li = x && oi && !ci, ui = ri, { fieldsBeforeHosted: di, cardLayoutDetailsField: fi, cardLayoutFooterField: pi, fieldsAfterHosted: mi } = Y(() => {
		let e = n3(mr, gr);
		if (!G) return {
			fieldsBeforeHosted: e,
			cardLayoutDetailsField: null,
			cardLayoutFooterField: null,
			fieldsAfterHosted: []
		};
		let t = [], n = null, r = null, i = [];
		for (let a of e) if (a.id === s6) {
			if (ui && !r) {
				r = a;
				continue;
			}
			i.push(a);
		} else ri && !n && typeof a.id == "string" && l6.has(a.id) ? n = a : t.push(a);
		return {
			fieldsBeforeHosted: t,
			cardLayoutDetailsField: n,
			cardLayoutFooterField: r,
			fieldsAfterHosted: i
		};
	}, [
		mr,
		gr,
		ui,
		ri,
		G
	]), hi = Y(() => i4({
		cardLayoutDetailsField: fi,
		cardLayoutFooterField: pi,
		fieldsAfterHosted: mi
	}), [
		fi,
		pi,
		mi
	]), gi = Y(() => {
		let e = wc(or);
		if (e === 0) return t6.min;
		let t = e * t6.field + Math.max(e - 1, 0) * t6.gap + t6.padding;
		return ri ? t : Math.max(t, t6.min);
	}, [or, ri]), [_i, vi] = Z(null), [yi, bi] = Z(null), [xi, Si] = Z("pending"), [Ci, wi] = Z("pending"), [Ti, Ei] = Z(null), [ea, ta] = Z(null), [na, ra] = Z({
		formId: t,
		brand: void 0
	}), ia = X(null), aa = na.formId === t ? na.brand : void 0, [oa, sa] = Z(!1), ca = xi === "ready", ua = fo();
	po(() => (rr(ua, ne && G && !ca && Ti === null), () => {
		rr(ua, !1);
	}), [
		rr,
		ua,
		ne,
		G,
		ca,
		Ti
	]);
	let da = Ti === null ? null : S3(Ti, v3, V), fa = Ci === "grouped" || Ci === "pending" && ai, pa = G ? _i === null ? yi === null ? G && ai && fa ? i6(1 + wc(or?.filter((e) => !f3(e)))) : ri ? r6(wc(or)) : gi : yi : _i : null, ma = Y(() => or ? JSON.stringify(or) : null, [or]), [ha, _a] = Z({
		node: null,
		version: 0
	}), [va, ba] = Z(0), Ta = X({
		scope: "",
		attempts: 0
	}), Ea = [
		t,
		mt,
		ma,
		G ? "visible" : "hidden",
		ha.version
	].join("|"), eo = `${Ea}|${String(va)}`, to = [eo, "capabilities"].join("|"), [no, ro] = mo((e, t) => t, {
		scopeKey: to,
		capabilities: C4,
		received: !1
	}), io = no.scopeKey === to, ao = io ? no.capabilities : C4, oo = io && no.received, so = G && xi !== "ready" && Ti === null, co = G && xi !== "ready" && Ti === null, _o = xi, vo = ai, yo = X(ao), xo = X(oo), wo = Y(() => Object.fromEntries(Object.entries(c2(void 0, Ce)).filter(([e]) => d6.has(e))), [Ce]), To = ao.fieldOverrides === !0, Eo = ao.expiryDateValidation === !0, es = Y(() => {
		if (or) return or.map((e) => g3(e, V, gt, {
			reserveMessageSpace: ri,
			includeOverrides: To,
			includeExpiryDateValidation: Eo
		}));
	}, [
		or,
		ri,
		To,
		Eo,
		V,
		gt
	]), ts = Y(() => {
		if (!es) return;
		if (!vo) return es;
		let e = V(i3);
		return es.map((t) => t.id === w4 ? {
			...t,
			groupLabel: e
		} : t);
	}, [
		es,
		vo,
		V
	]), ns = Y(() => JSON.stringify({
		fields: ts ?? null,
		fonts: be ?? null,
		geometryTheme: wo,
		css: we ?? null,
		uiGroupCardInputs: vo
	}), [
		ts,
		be,
		wo,
		vo,
		we
	]), rs = q((e) => ai && e.groupedCardInputs ? "grouped" : "flat", [ai]), is = Y(() => es ? fa ? _3(es, V(i3)) : es : S4, [
		es,
		fa,
		V
	]), as = X(null), os = X(null), ss = tv(os, G), cs = q((e) => {
		os.current = e, _a((t) => t.node === e ? t : {
			node: e,
			version: t.version + 1
		});
	}, []), ls = X(null), us = X(null), ds = X(wt), fs = X(null), ps = X(null), ms = X(Ci), hs = X(xi), gs = X(!1), _s = X(null), vs = X(null), ys = X(null), xs = X(null), Ss = q(() => g2(os.current), []), Cs = Y(() => E2(aa, sn), [aa, sn]), ws = cr?.toLowerCase() === c6 && !!ur, ec = Y(() => ws ? ya(sr) : void 0, [ws, sr]), nc = Y(() => E2(ec, sn), [sn, ec]), rc = aa ? Cs : nc, ic = ws && !aa ? dr : void 0, ac = rc?.logo, oc = !!(ic || ac), sc = ii, cc = sc ? rc?.theme ?? "neutral" : Ca, lc = rc?.brand ?? u6, uc = X(null), [dc, fc] = Z(!1), { makePayment: pc, makeWalletPayment: mc, finishPayment: hc, paymentStatusMessage: gc, isPaymentPending: _c, isPaymentSuccessful: vc, isPaymentFailed: yc } = E0({
		paymentType: cr ?? "",
		method: lr ?? ""
	}), bc = _c || vc || dc && !yc, { overridePayload: xc, resetOverridePayload: Sc, setLocked: Cc } = n1(), { registerReset: Tc } = a1(), [Ec, el] = Z(!1), [tl, nl] = Z(null), rl = X(null);
	po(() => () => {
		rl.current?.abort(), rl.current = null;
	}, []), J(() => {
		Cc(bc);
	}, [bc, Cc]), J(() => () => {
		Sc(), Cc(!1);
	}, [Sc, Cc]), J(() => {
		ds.current = wt;
		let e = us.current?.iframe;
		e && wt && (e.title = wt);
	}, [wt]);
	let il = q((e) => {
		let t = e?.preserveHeight ?? !1;
		vi((e) => t ? e : null), Ei(null);
	}, []), al = q(() => {
		ps.current?.(), ps.current = null;
	}, []), ol = q(() => {
		al(), gs.current = !1, _s.current = null, hs.current = "pending", ms.current = "pending", Si("pending"), wi("pending");
	}, [al]), sl = q(() => {
		al();
		let e = fs.current?.isReady() ?? !1, t = "pending";
		xo.current ? t = rs(yo.current) : e && (t = "flat"), gs.current = e, _s.current = null, hs.current = "pending", ms.current = t, Si("pending"), wi(t), Ei(null);
	}, [al, rs]);
	po(() => {
		let e = xs.current;
		e !== ns && (xs.current = ns, e !== null && G && sl());
	}, [
		ns,
		sl,
		G
	]);
	let cl = q(() => {
		hs.current !== "ready" && (al(), hs.current = "ready", Si("ready"), Ei(null));
	}, [al]), ll = q(() => {
		if (hs.current === "ready") return;
		let e = _s.current;
		if (!gs.current || !e || ms.current === "pending" || e.containerHeight <= 0) return;
		al();
		let t = e.containerHeight, n = ys.current, r = m4, i = null, a = !1, o = null, s = null, c = null, l = os.current?.ownerDocument.defaultView, u = () => {
			if (a) return;
			let e = _s.current;
			if (!(gs.current && ms.current !== "pending" && e?.containerHeight === t && ys.current === n)) return;
			let o = os.current, s = o?.getBoundingClientRect().height ?? 0, c = Number.parseFloat(o?.style.height ?? ""), l = s > 0 ? s : c, u = typeof o?.getAnimations == "function" && o.getAnimations().some((e) => e.playState === "running"), f = Number.isFinite(l) && l > 0 && i !== null && Math.abs(l - i) <= g4;
			i = l, (r = f && !u ? r - 1 : m4) > 0 ? d() : (ps.current = null, cl());
		}, d = () => {
			let e = !1, t = () => {
				e || a || (e = !0, o !== null && l?.cancelAnimationFrame && (l.cancelAnimationFrame(o), o = null), s !== null && (clearTimeout(s), s = null), u());
			};
			s = setTimeout(t, h4), l?.requestAnimationFrame && (o = l.requestAnimationFrame(t));
		};
		ps.current = () => {
			a = !0, o !== null && l?.cancelAnimationFrame && l.cancelAnimationFrame(o), s !== null && clearTimeout(s), c !== null && clearTimeout(c);
		}, c = setTimeout(d, p4);
	}, [al, cl]), ul = q(() => {
		ms.current === "pending" && (al(), ms.current = "flat", wi("flat")), gs.current = !0, ll();
	}, [al, ll]), dl = q(({ containerHeight: e }) => {
		let t = Math.ceil(e);
		t <= 0 || (Ta.current.attempts = 0, _s.current?.containerHeight === t ? ps.current || ll() : (_s.current = { containerHeight: t }, vi((e) => e === t ? e : t), ll()));
	}, [ll]);
	J(() => {
		hs.current = xi;
	}, [xi]), J(() => {
		ms.current = Ci;
	}, [Ci]), J(() => {
		yo.current = ao, xo.current = oo;
	}, [oo, ao]), J(() => al, [al]), po(() => {
		if (!G) return;
		let e = ls.current;
		if (!e) return;
		let t = () => {
			let t = Math.ceil(e.getBoundingClientRect().height);
			t <= 0 || bi((e) => e === t ? e : t);
		};
		if (t(), typeof ResizeObserver > "u") return;
		let n = new ResizeObserver(() => {
			t();
		});
		return n.observe(e), () => {
			n.disconnect();
		};
	}, [is, G]);
	let fl = q(() => {
		il({ preserveHeight: !0 });
	}, [il]), pl = q(() => {
		let e = ia.current;
		e !== null && (clearTimeout(e), ia.current = null);
	}, []), ml = q((e, n = 0) => {
		pl();
		let r = () => {
			ra((n) => n.formId === t && n.brand === e ? n : {
				formId: t,
				brand: e
			});
		};
		n === 0 ? r() : ia.current = setTimeout(() => {
			ia.current = null, r();
		}, n);
	}, [pl, t]);
	J(() => pl, [pl, t]);
	let hl = q(() => {
		il({ preserveHeight: !0 }), ta(null), ml(void 0), fs.current?.reset();
	}, [il, ml]), gl = q(() => {
		bc || oa || (fc(!1), hl(), uc.current?.resetForm(), hc(), Sc());
	}, [
		hc,
		bc,
		oa,
		hl,
		Sc
	]), _l = X(null);
	J(() => {
		_l.current = gl;
	}, [gl]);
	let yl = q(() => {
		_l.current?.();
	}, []), bl = X(!1);
	J(() => {
		if (!P) bl.current &&= (Tc(null), !1);
		else if (!bl.current) return Tc(yl), bl.current = !0, () => {
			bl.current &&= (Tc(null), !1);
		};
	}, [
		P,
		Tc,
		yl
	]);
	let xl = q((e) => {
		if (e.type === fv.CARD_BRAND) {
			let t = e.cardBrand === void 0 ? o6 : a6;
			ml(e.cardBrand, t);
		} else if (e.type === fv.FORM_STATE) ta(e.formState ?? null);
		else if (e.type === fv.AUTO_FOCUS_NEXT) {
			if (!xe || !hi) return;
			let e = os.current?.ownerDocument ?? (typeof document < "u" ? document : null), t = e?.defaultView ?? (typeof window < "u" ? window : null);
			if (!e) return;
			let n = us.current?.iframe;
			if (!n || e.activeElement !== n) return;
			let r = () => {
				us.current?.iframe === n && n.isConnected && e.activeElement === n && o4(hi, e);
			};
			if (t && typeof t.requestAnimationFrame == "function") {
				t.requestAnimationFrame(r);
				return;
			}
			setTimeout(r, 0);
		}
	}, [
		xe,
		hi,
		ml
	]);
	J(() => {
		if (!G) return;
		let e = ha.node;
		if (!e) return;
		let t = e.ownerDocument.defaultView ?? (typeof window < "u" ? window : void 0), n = vs.current, r = eo;
		if (us.current && n !== null && n === r) return;
		lo(() => {
			ol(), il(), ta(null), ml(void 0);
		}), us.current?.destroy(), us.current = null, fs.current = null, vs.current = r, ys.current = null;
		let i = (() => {
			let e;
			if (t ? e = t.location.href : typeof window < "u" && (e = window.location.href), e) try {
				return new URL(mt, e).origin;
			} catch {}
		})();
		Ta.current.scope !== Ea && (Ta.current = {
			scope: Ea,
			attempts: 0
		});
		let a = null, o = iy({
			container: e,
			iframe: {
				src: mt,
				title: ds.current,
				attributes: { scrolling: "no" },
				styles: {
					minHeight: ri ? "100%" : `${String(t6.min)}px`,
					overflow: "hidden"
				}
			},
			controller: {
				...i ? { targetOrigin: i } : {},
				onStartupStalled: (e) => {
					a !== null && clearTimeout(a);
					let t = Ta.current.attempts, n = Math.min(1e3 * 2 ** Math.min(t, 5), 3e4);
					a = setTimeout(() => {
						a = null, us.current === o && e() && (Ta.current.attempts += 1, ba((e) => e + 1));
					}, n);
				}
			}
		});
		return us.current = o, fs.current = o.controller, typeof o.iframe.addEventListener == "function" && o.iframe.addEventListener("pointerdown", fl), () => {
			a !== null && clearTimeout(a), typeof o.iframe.removeEventListener == "function" && o.iframe.removeEventListener("pointerdown", fl), o.destroy(), us.current === o && (us.current = null, fs.current = null), ol(), il(), ta(null), ml(void 0), vs.current = null, ys.current = null;
		};
	}, [
		fl,
		il,
		mt,
		Ea,
		eo,
		ha.node,
		ol,
		ri,
		G,
		ml
	]), J(() => {
		if (!G) return;
		let e = fs.current;
		if (!e) return;
		let t = !1, n = (e) => {
			if (t) return;
			let n = mv(e);
			if (xo.current && yo.current.groupedCardInputs === n.groupedCardInputs && yo.current.fieldOverrides === n.fieldOverrides && yo.current.expiryDateValidation === n.expiryDateValidation) return;
			yo.current = n, xo.current = !0, ro({
				scopeKey: to,
				capabilities: n,
				received: !0
			});
			let r = rs(n);
			ms.current !== r && (al(), hs.current === "ready" && (hs.current = "pending", Si("pending")), ms.current = r, wi(r), ll());
		};
		e.setCallbacks({
			onConfigurationError: () => {
				t || (ol(), ta(null), Ei(v3));
			},
			onLoading: (n) => {
				t || (il({ preserveHeight: !0 }), ta(e.getLastFormState()), n === "navigation" ? (ml(void 0), ol(), yo.current = C4, xo.current = !1, ro({
					scopeKey: to,
					capabilities: C4,
					received: !1
				})) : sl());
			},
			onReady: ul,
			onLayout: dl,
			onCapabilities: n,
			onMessage: xl
		});
		let r = e.getCapabilities();
		r.groupedCardInputs !== void 0 && queueMicrotask(() => {
			n(r);
		});
		let i = e.getLastLayout();
		i && dl(i);
		let a = e.getLastFormState();
		return a && ta(a), e.isReady() && ul(), () => {
			t = !0, e.setCallbacks(null);
		};
	}, [
		ul,
		dl,
		xl,
		al,
		ll,
		rs,
		ma,
		to,
		mt,
		ol,
		sl,
		il,
		G,
		ml
	]), J(() => {
		if (!G) return;
		let e = () => {
			let e = fs.current;
			if (!e) return;
			let t = os.current?.closest("[data-pc-instance]")?.getAttribute("data-pc-instance"), { uiTheme: n, css: r } = u2({
				snapshot: Ss,
				theme: Ce,
				cssText: we,
				cardContext: t2(os.current),
				sourceScopeSelector: t ? `[data-pc-instance=${JSON.stringify(t)}]` : ".pc-cashier__root"
			}), i = {
				debugMode: P,
				fields: ts ?? void 0,
				fonts: be,
				uiTheme: n,
				css: r || void 0,
				autoFocusNextField: xe,
				pciTenantId: nn,
				uiGroupCardInputs: vo
			}, a = JSON.stringify({
				...i,
				fields: i.fields ?? null,
				fonts: i.fonts ?? null,
				uiTheme: i.uiTheme ?? null,
				css: i.css ?? null,
				pciTenantId: i.pciTenantId ?? null,
				uiGroupCardInputs: i.uiGroupCardInputs
			});
			if (ys.current === a) return;
			al(), hs.current !== "ready" && (_s.current = null), ys.current = a, e.configure(i);
			let o = e.getLastLayout();
			o && dl(o);
		}, t = os.current?.closest(".pc-ui__credit-card-panel"), n = t?.ownerDocument.defaultView;
		if (!t || !n || typeof MutationObserver > "u") {
			e();
			return;
		}
		let r, i = () => {
			if (r) return;
			let t = () => {
				r?.(), r = void 0, e();
			}, i = n.requestAnimationFrame(t), a = n.setTimeout(t, 50);
			r = () => {
				n.cancelAnimationFrame(i), n.clearTimeout(a);
			};
		}, a = new MutationObserver(i);
		return a.observe(t, {
			attributes: !0,
			attributeFilter: [
				"data-pc-input-context",
				"data-pc-card-control-tone",
				"style"
			]
		}), ys.current === null ? e() : i(), () => {
			a.disconnect(), r?.();
		};
	}, [
		al,
		cc,
		dl,
		P,
		be,
		xe,
		mt,
		ss,
		ts,
		eo,
		nn,
		Ss,
		vo,
		G,
		Ce,
		we
	]);
	let Sl = Y(() => {
		let e = er(mr, { amount: I });
		return Object.entries(_ ?? {}).forEach(([t, n]) => {
			n !== void 0 && (e[t] = n);
		}), !L && yr ? e : Co({
			values: e,
			amountValueOverride: m,
			initialAmount: I,
			lockAmount: L,
			shouldHideAmountField: gr,
			hasAmountField: yr
		});
	}, [
		mr,
		I,
		_,
		m,
		L,
		gr,
		yr
	]), Cl = q((e) => {
		let t = fs.current;
		if (!t) return Promise.reject(/* @__PURE__ */ Error("error.hosted_fields_not_ready"));
		Ei(null), sa(!0);
		try {
			let n = t.tokenize({ saveAccount: e });
			return Promise.resolve(n).catch((e) => {
				let t = e instanceof Error ? e : Error(String(e)), n = C3(t.message);
				throw Ei(n), t;
			}).finally(() => {
				sa(!1);
			});
		} catch (e) {
			sa(!1);
			let t = e instanceof Error ? e : Error(String(e)), n = C3(t.message);
			return Ei(t.message === "error.payment_context_changed" ? null : n), Promise.reject(t);
		}
	}, []), wl = X(null);
	po(() => {
		if (wl.current = (e) => {
			let n = Co({
				values: e ?? uc.current?.values ?? Sl,
				amountValueOverride: m,
				initialAmount: I,
				shouldHideAmountField: gr,
				hasAmountField: yr,
				lockAmount: L
			}), r = typeof n.amount == "number" ? String(n.amount) : n.amount, i = mn({
				config: A,
				amount: typeof r == "string" ? r : void 0,
				resolveText: (e) => V(e),
				resolveTextKey: _t,
				formatAmount: (e) => vt(e)
			});
			return {
				capture: i,
				requestId: u(n.merchantRequestId) ?? void 0,
				riskContext: {
					collectors: Tt,
					hostRiskContext: st,
					debug: P
				},
				material: et(A, i, JSON.stringify([
					ce,
					fe,
					lr,
					t,
					ur,
					fr,
					ut,
					u(n.merchantRequestId),
					...pn ? [[
						F,
						_e,
						R,
						yn?.key,
						n,
						ct,
						at,
						P ? xc : void 0
					]] : []
				]))
			};
		}, !U && N?.getSnapshot().phase === "preparing") try {
			N.observeMaterial(wl.current().material);
		} catch {
			N.observeMaterial("invalid");
		}
	});
	let Tl = X(void 0);
	J(() => () => {
		let e = Tl.current;
		e !== void 0 && N?.abandonPreparation(e, "error.payment_context_changed");
	}, [N]);
	let El = X(0);
	po(() => (El.current += 1, () => {
		El.current += 1;
	}), []);
	let eu = X(0);
	J(() => () => {
		eu.current += 1;
	}, []);
	let tu = q(async () => {
		let e = El.current, t = uc.current;
		if (!U || !H || !t) return !1;
		let n = Co({
			values: t.values,
			amountValueOverride: m,
			initialAmount: I,
			shouldHideAmountField: gr,
			hasAmountField: yr,
			lockAmount: L
		}), r = pe(H, typeof n.amount == "string" ? n.amount : "", {
			method: F,
			currency: R,
			user: me,
			values: n
		});
		if (!r.isValid) {
			let e = ue(H, r, n, gt);
			return t.setFieldError("amount", e || Et(r, V, bt) || V("error.presentation_intent_invalid_input")), !1;
		}
		if (o) {
			W(n);
			let e = U.ordinaryForm.getSnapshot().errors;
			return t.setErrors({ ...e }), Object.keys(e).length || !U.prepareOrdinary() ? !1 : (o({
				values: Es({ ...U.ordinaryForm.getSnapshot().values }),
				hasHostedFields: !1
			}), !0);
		}
		W(n);
		let i = U.getSnapshot(), a = U.dispatch({
			type: "submit",
			instanceId: i.instanceId,
			presentationRevision: i.revision
		});
		if (a.status !== "accepted" || a.submission !== "creation-admitted") return t.setErrors({ ...U.ordinaryForm.getSnapshot().errors }), !1;
		await U.submitted();
		let s = U.getSnapshot().recovery.kind === "known";
		return El.current === e && (t.setErrors({ ...U.ordinaryForm.getSnapshot().errors }), s || Ei(U.submissionError() ?? null), s && (re?.(), ne && ir(tr))), s;
	}, [
		U,
		H,
		W,
		F,
		me,
		V,
		gt,
		bt,
		m,
		I,
		gr,
		yr,
		L,
		o,
		re,
		ne,
		ir,
		tr
	]), nu = q(async (e) => {
		if (j && !M?.checkout.canPay()) return;
		if (U) return tu();
		if (!o && (pn || N?.isBlocked())) return;
		let t;
		try {
			if (!o && N && wl.current) {
				let e = wl.current();
				t = N.beginPreparation(e.capture, e.material), Tl.current = t;
			}
			return await e();
		} catch (e) {
			Ei(e instanceof Error ? e.message : "error.payment_processing_failed");
			return;
		} finally {
			t !== void 0 && N?.abandonPreparation(t, N.getSnapshot().invalidated ? "error.payment_context_changed" : void 0), Tl.current === t && (Tl.current = void 0);
		}
	}, [
		N,
		M,
		o,
		j,
		U,
		tu,
		pn
	]), ru = q((e, t, n) => {
		let r = typeof t.amount == "string" ? un(t.amount) : null, i = ut ? on(e, r === null ? void 0 : { amount: r }) : [], a = ot({
			uiBonuses: rt,
			selectedBonusCode: ut,
			availableBonuses: i
		});
		if (A.offers !== void 0 && A.selectedOfferId && !i.some((e) => e.code === A.selectedOfferId)) throw Error("error.payment_context_changed");
		return tc({
			values: t,
			hasAmountField: yr,
			merchantId: ce,
			userId: fe,
			sessionId: _e,
			accountId: ur,
			currency: R,
			service: fr,
			bonusCode: A.offers === void 0 ? a : b(A.offers, A.selectedOfferId),
			locales: Ct,
			extra: at,
			returnUrl: ct,
			method: lr,
			type: cr,
			debug: P,
			overrideRaw: n
		});
	}, [
		ur,
		R,
		P,
		at,
		on,
		Ct,
		ce,
		lr,
		yr,
		A.offers,
		A.selectedOfferId,
		ct,
		ut,
		fr,
		_e,
		cr,
		rt,
		fe
	]), iu = q(async (e, t) => {
		if (pn && !o || j && !M?.checkout.canPay()) return;
		if (U) {
			try {
				await tu();
			} finally {
				t.setSubmitting(!1);
			}
			return;
		}
		let n = Tl.current, r = eu.current, i = P ? xc : void 0;
		try {
			if (n === void 0 && !o && N && wl.current) {
				let t = wl.current(e);
				n = N.beginPreparation(t.capture, t.material), Tl.current = n;
			}
			if (!await b4(uc)) return;
			let a = Co({
				values: e,
				amountValueOverride: m,
				initialAmount: I,
				shouldHideAmountField: gr,
				hasAmountField: yr,
				lockAmount: L
			});
			if (!H) return;
			let s = pe(H, typeof a.amount == "string" ? a.amount : "", {
				method: F,
				currency: R,
				user: me,
				values: a
			});
			if (!s.isValid) {
				let e = ue(H, s, a, gt);
				t.setFieldError("amount", e || Et(s, V, bt));
				return;
			}
			let c = await Ts(a, Cl, fs.current);
			if (r !== eu.current) return;
			if (o) {
				o({
					values: c,
					hasHostedFields: G
				});
				return;
			}
			let l = wl.current?.();
			n !== void 0 && l && N?.verifyPreparation(n, l.material);
			let d = bs(ru(H, c, i), {
				type: H.type,
				method: H.method,
				...l?.riskContext
			});
			if (r !== eu.current) return;
			if (n !== void 0 && wl.current) {
				let e = wl.current();
				N?.verifyPreparation(n, e.material);
				let t = se(d.amount);
				if (t === void 0 != (e.capture.amount === void 0) || t !== void 0 && e.capture.amount !== void 0 && S(t, e.capture.amount) !== 0 || d.currency !== e.capture.currency || d.merchantId !== e.capture.merchantId || d.userId !== fe || d.accountId !== ur || d.service !== (u(fr) ?? void 0) || d.merchantRequestId !== e.requestId) throw Error("error.payment_context_changed");
			}
			fc(!0);
			try {
				if (n === void 0 ? await pc(d) : await pc(d, n), n !== void 0 && !N?.acceptsCreation(n)) return;
				re?.(), ne && ir(tr);
			} catch {} finally {
				fc(!1);
			}
		} catch (e) {
			fc(!1);
			let t = e instanceof Error ? e : Error(String(e)), r = C3(t.message);
			n !== void 0 && N?.abandonPreparation(n, t.message === "error.payment_context_changed" ? t.message : void 0), Ei(t.message === "error.payment_context_changed" ? null : r);
		} finally {
			n !== void 0 && N?.abandonPreparation(n), Tl.current === n && (Tl.current = void 0), t.setSubmitting(!1);
		}
	}, [
		U,
		tu,
		N,
		M,
		j,
		ru,
		fe,
		ur,
		fr,
		P,
		pc,
		I,
		m,
		Cl,
		o,
		re,
		ne,
		H,
		F,
		me,
		bt,
		V,
		gt,
		yr,
		L,
		gr,
		G,
		xc,
		tr,
		ir,
		pn
	]), au = q((e) => {
		let t = Co({
			values: e,
			amountValueOverride: m,
			initialAmount: I,
			shouldHideAmountField: gr,
			hasAmountField: yr,
			lockAmount: L
		});
		U && H && W(t);
		let n = n3(mr, gr && !L);
		c === "confirm" && (n = L ? (mr ?? []).filter((e) => e.id === "amount") : []);
		let r = U && H ? { ...U.ordinaryForm.getSnapshot().errors } : de(an(n, t).filter((e) => e.id !== "amount"), t, gt);
		if (H) {
			let e = pe(H, typeof t.amount == "string" ? t.amount : "", {
				method: F,
				currency: R,
				user: me,
				values: t
			});
			if (!e.isValid) {
				let n = ue(H, e, t, gt);
				r.amount = r.amount || n || Et(e, V, bt) || V("error.presentation_intent_invalid_input");
			}
		}
		return r;
	}, [
		U,
		H,
		W,
		m,
		mr,
		I,
		L,
		yr,
		c,
		gr,
		gt,
		V,
		bt,
		F,
		me
	]), ou = X(null), su = q((e, t) => {
		ou.current?.(e, t);
	}, []);
	po(() => {
		ou.current = async (e, t) => {
			let n = uc.current;
			if (!n || !N || !H || !ce || !_e || F !== T.PAYIN || H.method !== "payin" || o || G || bc || N.isBlocked() || yn?.key !== t.key || j && !M.checkout.canPay()) return;
			let r, i, a = !1;
			try {
				let t = wl.current?.(n.values), o = au(n.values);
				if (!t || Tn(o)) {
					n.setErrors(o);
					return;
				}
				let s = lt(t.capture.amount ?? "", R);
				if (!s) {
					nl("wallet.invalid_amount");
					return;
				}
				let c = Co({
					values: n.values,
					amountValueOverride: m,
					initialAmount: I,
					shouldHideAmountField: gr,
					hasAmountField: yr,
					lockAmount: L
				});
				if (P && xc) throw Error("error.payment_context_changed");
				let l = ru(H, {
					...c,
					amount: s.amount
				});
				if (l.accountId || l.input?.walletToken !== void 0 || l.input?.transactionToken !== void 0) throw Error("error.payment_context_changed");
				let u = N.beginPreparation(t.capture, t.material);
				r = u, Tl.current = u;
				let d = new AbortController();
				i = d, rl.current = d;
				let f = () => {
					let e = wl.current?.();
					if (!e || d.signal.aborted || j && !M.checkout.canPay()) throw Error("error.payment_context_changed");
					N.verifyPreparation(u, e.material);
				};
				nl(null), el(!0);
				let p = await rv(e, s, {
					client: fn,
					merchantId: ce,
					signal: d.signal
				}, f);
				if (!p) return;
				f();
				let h = bs({
					...l,
					...s
				}, {
					type: H.type,
					method: H.method,
					...wl.current?.().riskContext,
					transportInput: p
				});
				if (f(), a = !0, await mc(h, u, p), !N.acceptsCreation(u)) return;
				re?.(), ne && ir(tr);
			} catch (e) {
				if (!a && !i?.signal.aborted) {
					let t = e instanceof Error && e.message === "error.payment_context_changed";
					nl(t ? "error.payment_context_changed" : "wallet.approval_failed");
				}
			} finally {
				r !== void 0 && N.abandonPreparation(r), Tl.current === r && (Tl.current = void 0), i && rl.current === i && (rl.current = null, el(!1));
			}
		};
	});
	let cu = (yc ? S3(gc, "error.unknown", V) : null) || da;
	return H ? /* @__PURE__ */ Q(ga, {
		initialValues: Sl,
		onSubmit: iu,
		validate: au,
		innerRef: uc,
		onReset: () => {
			if (!U) return;
			let e = U.getSnapshot();
			U.dispatch({
				type: "select-payment-type",
				instanceId: e.instanceId,
				id: ae(H)
			});
		},
		validateOnMount: !0,
		children: ({ values: e, errors: a, initialValues: l, submitForm: u, validateForm: d, setFieldValue: _, setFieldTouched: S, isValid: C, dirty: w }) => {
			let T = (e, t) => {
				if (S(e, !0, !1), _(e, t, !0), typeof window > "u" || typeof document > "u") return;
				let n = () => {
					let t = typeof CSS < "u" && typeof CSS.escape == "function" ? CSS.escape(e) : e.replace(/"/g, "\\\""), n = document.querySelector(`[name="${t}"]`);
					n ? n.focus() : document.getElementById(k.id("payment-field", { slug: e }))?.focus();
				}, r = typeof window.requestAnimationFrame == "function" ? window.requestAnimationFrame.bind(window) : null;
				r ? r(n) : setTimeout(n, 0);
			}, D = typeof e.amount == "string" ? e.amount : "", re = L ? I : m ?? (gr && yr ? I : void 0), M = re ?? D, ae = Co({
				values: e,
				amountValueOverride: m,
				initialAmount: I,
				shouldHideAmountField: gr,
				hasAmountField: yr,
				lockAmount: L
			}), oe = pe(H, M, {
				method: F,
				currency: R,
				user: me,
				values: ae
			}), z = ue(H, oe, ae, gt), se = z || Et(oe, V, bt), ce = !oe.isValid, le = oe.status === "empty" || oe.status === "incomplete" ? void 0 : se, de = L ? ee(oe, V, bt, z) : void 0, fe = Object.values(l).some(ve), B = y && c !== "confirm" && !fe && (G || an(vr, ae).some((e) => !e.hidden && e.type !== "display" && e.type !== "qrcode")), he = Tn(a), ge = ie(c === "confirm" ? [] : an(vr, ae), ae), _e = c === "confirm" || !G || y4(ea), ye = w || G && y4(ea), be = !C || he || ce || ge || !_e || !ye && B, xe = pn && !o, Se = xe && !ce && !!M && !lt(M, R), Ce = xe && (tl || Se) ? V(tl ?? "wallet.invalid_amount") : void 0, we = j && A.checkoutState?.phase !== "confirmed", Te = we || bc || oa || Ec || xe && vn || Se || be, Ee = !be, et = (!yc || C) && cr !== "info", tt = !r, rt = tt && et, it = V("payment.submit"), at = V("cta.reset"), ot = bc || oa || Ec, st = bc || oa || Ec, ct = st || vn, dt = we ? "checkout.unconfirmed" : void 0, ft = G ? {
				ready: ca && Ti === null,
				dirty: !!ea?.dirty,
				valid: !!ea?.isValid && Ti === null,
				complete: !!ea?.isComplete && Ti === null,
				error: Ti !== null
			} : null, mt = C && !he && !ce && !ge && (!ft || ft.valid), ht = mt && _e, _t = nr && ne && c === "form", vt = _t ? f4({
				amount: M,
				bonusCode: A.offers === void 0 ? ut : b(A.offers, A.selectedOfferId) ?? null,
				canSubmit: et && !Te && !xe,
				complete: ht,
				currency: R,
				dirty: w || !!ft?.dirty,
				errors: a,
				fields: vr,
				hostedFields: ft,
				initialValues: l,
				method: F,
				paymentType: H,
				submitting: st,
				valid: mt,
				values: ae
			}) : null, yt = c !== "confirm", xt = yt && G, Ct = (te || rt) && !xt && mi.length === 0, wt = (te || rt) && mi.length > 0, Tt = xt && Er.length > 0, en = xt && ei.length > 0, tn = n(M) || M || void 0, nn = !L && !nt && yt && xr.length > 0 && !!vr.find((e) => e.id === e3), rn = tt && et ? 1 : 0, on = di.length + +!!Tt + +!!xt + +!!en + mi.length + rn, un = di.length, dn = un + +!!Tt, fn = dn + +!!xt, mn = fn + +!!en, hn = mn + mi.length, gn = (e) => nn && e === e3 ? /* @__PURE__ */ Q(uv, {
				suggestions: xr,
				activeSuggestion: tn,
				onSelect: (e) => {
					_(e3, v(e), !0);
				},
				formatLabel: Sr,
				amountLimits: pr,
				size: "xs"
			}) : null, _n = Cr(e), bn = (e) => {
				let t = _n.get(e);
				return vu(t) ? /* @__PURE__ */ Q("div", {
					"data-pc-ui": "",
					className: yu,
					children: /* @__PURE__ */ Q(xu, {
						notification: t,
						resolvedContent: hr.get(e),
						translateKeys: gt
					})
				}) : null;
			}, xn = (e, { isLastRenderableField: t }) => {
				let n = _n.get(e), r = n && !vu(n) ? n : null, i = P && T3(e);
				return !r && !i ? null : /* @__PURE__ */ $("div", {
					"data-pc-ui": "",
					className: bu,
					children: [r && /* @__PURE__ */ Q(xu, {
						notification: r,
						resolvedContent: hr.get(e),
						translateKeys: gt
					}), i && /* @__PURE__ */ $("div", {
						"data-pc-ui": "",
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ Q("span", {
							"data-pc-ui": "",
							className: "text-sm font-medium",
							children: "Debug"
						}), w3(e).map(({ value: t, label: n }) => /* @__PURE__ */ Q(ti, {
							variant: "neutral",
							size: "sm",
							disabled: bc,
							onClick: () => {
								T(e, t);
							},
							label: n
						}, `${e}_${n}`))]
					})]
				});
			}, Sn = (e) => e !== e3 || !h ? null : /* @__PURE__ */ Q("div", {
				"data-pc-ui": "",
				"data-slot": "payment-form-after-amount",
				className: "flex min-w-0 flex-col gap-2",
				children: h
			}), Cn = xt && ii, wn = ts?.length === 1 && ts[0]?.id === E4, W = xt && ri && !Cn, er = x && ri && !oi, rr = !x && (di.length > 0 || mi.length > 0), ir = W, ar = ci && rr && xt && E === "contained", or = ci && rr && !xt && E === "contained", sr = ci && oi, lr = ci && x && !oi, ur = er && lr, dr = lr || sr || ar || or, fr = !(!g || x || gr || !ci || E !== "contained"), mr = W && ur, ni = (!xt || mr) && (fr || !nn), ai = W && !x && ci && E === "contained", ui = W && !ai && !mr ? a3 : Sa, hi = (e) => !1, gi = (e) => /* @__PURE__ */ Q(e4, {
				kind: "field-panel",
				spacing: si,
				fieldEdgeSpacing: ni ? "balanced" : "default",
				children: e
			}), _i = (e) => gi(/* @__PURE__ */ Q("div", {
				"data-pc-ui": "",
				className: ui,
				children: e
			})), vi = (e, t) => /* @__PURE__ */ $(go, { children: [
				e && /* @__PURE__ */ Q(e4, {
					kind: "field-panel",
					layoutSlot: "payment-form-amount-surface",
					fieldEdgeSpacing: nn ? "default" : "balanced",
					children: e
				}),
				g?.afterAmount,
				t.length > 0 && _i(t)
			] }), yi = Cn ? {
				marginInline: fa ? "calc(var(--pc-size-input-focus-ring, 3px) * -1)" : -4,
				...fa ? { marginBlock: "calc(var(--pc-size-input-focus-ring, 3px) * -1)" } : {}
			} : void 0, bi = {
				margin: -4,
				width: "calc(100% + 8px)"
			}, xi = {
				marginInline: -4,
				width: "calc(100% + 8px)"
			}, Si = W ? xi : bi, Ci;
			Cn && (Si = pa === null ? void 0 : { height: pa }), !Cn && pa !== null && (Si = {
				...W ? xi : bi,
				height: W || typeof pa != "number" ? pa : pa + 8
			}), Cn || (Ci = W ? { insetInline: -4 } : { inset: -4 });
			let wi = /* @__PURE__ */ $("div", {
				"data-pc-ui": "",
				"data-theme": Cn ? void 0 : ln,
				className: K(k.className("hosted-fields-frame"), "relative", Cn ? "overflow-hidden rounded-[var(--pc-radius-lg)] bg-transparent" : "overflow-visible bg-transparent"),
				style: { ...yi },
				children: [/* @__PURE__ */ Q("div", {
					ref: cs,
					"data-pc-ui": "",
					"aria-hidden": !ca || void 0,
					"data-slot": "hosted-fields-target",
					"data-state": ca ? "ready" : "loading",
					inert: !ca || void 0,
					className: K(k.className("hosted-fields-target"), "w-full overflow-hidden", !ca && "pointer-events-none", O && ca && "duration-180 ease-out", O && ca && (Cn ? "transition-[height,opacity]" : "transition-opacity"), ca ? "opacity-100" : "opacity-0"),
					style: Si
				}), G && /* @__PURE__ */ Q("div", {
					"data-pc-ui": "",
					"aria-hidden": "true",
					"data-testid": "cashier-hosted-fields-skeleton",
					"data-slot": "hosted-fields-skeleton-layer",
					"data-state": _o,
					className: K(k.className("hosted-fields-skeleton"), "pointer-events-none absolute inset-0 z-10 overflow-hidden", O && "transition-opacity duration-180 ease-out", so ? "opacity-100" : "opacity-0"),
					style: Ci,
					children: /* @__PURE__ */ Q(vl, {
						fields: is,
						className: "h-full"
					})
				})]
			}), Ei = !!(pi && m3(pi)), ta = sc && oc ? /* @__PURE__ */ Q(p6, {
				brand: rc?.brand,
				logo: ic,
				fallbackLogo: ac
			}) : null, na = !!(pi && Ei), ra = na ? pi : null, ia = !!(ra && ta), aa = Cn && !!ra, sa = aa, ua = [...fi ? [fi] : []], da = aa ? ua : [...ua, ...ra ? [ra] : []], ma = ri, ha = s3;
			Cn && (ha = fa ? c3 : o3);
			let ga = ua.length > 0 ? /* @__PURE__ */ Q(cv, {
				validationMode: U ? "external" : "local",
				amountValidationMode: "external",
				textMode: U ? "resolved" : "keys",
				fields: ua,
				translateKey: V,
				translateKeys: gt,
				disabled: bc,
				amountError: le,
				renderBelowFieldContent: gn,
				belowFieldContentInheritsTheme: !1,
				renderBeforeField: bn,
				renderAfterField: xn,
				renderAfterFieldRow: Sn,
				reserveInputMessageSpace: ma,
				reserveCheckboxMessageSpace: ma,
				reserveLastCheckboxMessageSpace: ma,
				reserveLastAmountMessageSpace: ma,
				addFirstFieldTopPadding: !1,
				addLastFieldBottomPadding: !1
			}) : null, _a = ra ? /* @__PURE__ */ Q("div", {
				"data-pc-ui": "",
				"data-slot": "cashier-card-shell-inline-footer-row",
				className: K("w-full min-w-0", sa ? "pr-16" : void 0),
				children: /* @__PURE__ */ Q(cv, {
					validationMode: U ? "external" : "local",
					amountValidationMode: "external",
					textMode: U ? "resolved" : "keys",
					fields: [ra],
					translateKey: V,
					translateKeys: gt,
					disabled: bc,
					amountError: le,
					renderBelowFieldContent: gn,
					belowFieldContentInheritsTheme: !1,
					renderBeforeField: bn,
					renderAfterField: xn,
					renderAfterFieldRow: Sn,
					reserveInputMessageSpace: ma,
					reserveCheckboxMessageSpace: ma,
					reserveLastCheckboxMessageSpace: ma,
					reserveLastAmountMessageSpace: ma,
					addFirstFieldTopPadding: !1,
					addLastFieldBottomPadding: !1
				})
			}) : null, va;
			aa ? va = /* @__PURE__ */ $("div", {
				"data-pc-ui": "",
				"data-slot": "cashier-card-shell-details-stack",
				className: "relative flex w-full min-w-0 flex-col gap-1",
				children: [
					ga,
					_a,
					sa && /* @__PURE__ */ Q("div", {
						"data-pc-ui": "",
						"data-slot": "cashier-card-shell-inline-brand",
						className: K(l3, er ? "bottom-0" : "bottom-[calc(var(--pc-panel-edge-inset,0px)+var(--pc-panel-extra-inset,0px))]"),
						"aria-hidden": !ia,
						children: ia ? ta : null
					})
				]
			}) : da.length > 0 && (va = /* @__PURE__ */ Q(cv, {
				validationMode: U ? "external" : "local",
				amountValidationMode: "external",
				textMode: U ? "resolved" : "keys",
				fields: da,
				translateKey: V,
				translateKeys: gt,
				disabled: bc,
				amountError: le,
				renderBelowFieldContent: gn,
				belowFieldContentInheritsTheme: !1,
				renderBeforeField: bn,
				renderAfterField: xn,
				renderAfterFieldRow: Sn,
				reserveInputMessageSpace: ma,
				reserveCheckboxMessageSpace: ma,
				reserveLastCheckboxMessageSpace: ma,
				reserveLastAmountMessageSpace: ma,
				addFirstFieldTopPadding: !1,
				addLastFieldBottomPadding: !1
			}));
			let ya = va, ba = pi && !na ? /* @__PURE__ */ Q("div", {
				"data-pc-ui": "",
				className: "min-w-0 flex-1",
				children: /* @__PURE__ */ Q(cv, {
					validationMode: U ? "external" : "local",
					amountValidationMode: "external",
					textMode: U ? "resolved" : "keys",
					fields: [pi],
					translateKey: V,
					translateKeys: gt,
					disabled: bc,
					amountError: le,
					renderBelowFieldContent: gn,
					belowFieldContentInheritsTheme: !1,
					renderBeforeField: bn,
					renderAfterField: xn,
					renderAfterFieldRow: Sn,
					reserveInputMessageSpace: ma,
					reserveCheckboxMessageSpace: ma,
					reserveLastCheckboxMessageSpace: ma,
					reserveLastAmountMessageSpace: ma,
					addFirstFieldTopPadding: !1,
					addLastFieldBottomPadding: !1
				})
			}) : null, Ca = ia ? null : ta, Ta = sc && !ra && !!(sn || oc), Ea = ba || Ca ? /* @__PURE__ */ $("div", {
				"data-pc-ui": "",
				"data-slot": "cashier-card-shell-footer-row",
				className: K("flex min-w-0 items-end w-full gap-[var(--pc-resolved-space-inline-gap,1rem)] pb-1.5", ba ? "justify-between" : "justify-end px-0.5"),
				children: [ba, Ca]
			}) : void 0, eo = Cn && !(er && Cn) && (!!ba || Ea == null && !Ta), to = wi;
			ri && (to = /* @__PURE__ */ Q(e4, {
				kind: "field-panel",
				active: ai,
				spacing: si,
				children: /* @__PURE__ */ Q(xa, {
					presentation: Cn ? "card" : "fields",
					securityCodeOnly: wn,
					dataTheme: cc,
					brandMotionKey: lc,
					className: Cn ? k.className("hosted-fields-card-shell") : a3,
					rootAttributes: { "data-slot": W ? "cashier-unbranded-card-fields" : void 0 },
					cardFields: wi,
					details: ya,
					detailsClassName: Cn ? ha : "mt-0",
					footer: Ea,
					footerClassName: "w-full",
					reserveFooterSpace: Ta,
					hasReservedTrailingMessageSpace: eo
				})
			}));
			let no = di.length > 0 || fr ? /* @__PURE__ */ Q("div", {
				"data-pc-ui": "",
				className: "contents",
				children: /* @__PURE__ */ Q(cv, {
					validationMode: U ? "external" : "local",
					amountValidationMode: "external",
					textMode: U ? "resolved" : "keys",
					fields: di,
					translateKey: V,
					translateKeys: gt,
					disabled: bc,
					amountError: le,
					renderBelowFieldContent: gn,
					belowFieldContentInheritsTheme: !1,
					renderBeforeField: bn,
					renderAfterField: xn,
					renderAfterFieldRow: Sn,
					renderAmountAndDetails: fr ? vi : void 0,
					animateRows: O,
					animationStartIndex: 0,
					animationTotalCount: on,
					animationDirection: "reverse",
					reserveCheckboxMessageSpace: !1,
					reserveLastCheckboxMessageSpace: !W && ir,
					reserveLastAmountMessageSpace: !1,
					addFirstFieldTopPadding: !W && (!dr && !li || hi(di)),
					addLastFieldBottomPadding: !W && !dr && !li && !Ct,
					reserveTrailingActionClearance: Ct
				})
			}) : null, ro = W || ar ? "relative mbe-0 w-full" : er ? "relative mbe-[var(--pc-resolved-space-stack-gap-compact,0.5rem)] @md:mbe-[var(--pc-resolved-space-stack-gap,1rem)] w-full" : "relative mbe-[var(--pc-resolved-space-stack-gap-compact,0.5rem)] w-full", io = x && W && er && di.length === 0 && mi.length === 0 && Tr.length === 0, ao = ur && (!!no || mi.length > 0), oo = xt ? /* @__PURE__ */ $(e4, {
				kind: ao ? "field-panel" : "form",
				chrome: ur ? "contained" : "plain",
				active: ur ? mr : io,
				spacing: si,
				fieldEdgeSpacing: mr && ni ? "balanced" : "default",
				children: [co && /* @__PURE__ */ Q("span", {
					"data-pc-ui": "",
					className: "sr-only",
					role: "status",
					"aria-live": "polite",
					"data-slot": "hosted-fields-loading-status",
					children: V("loading.hosted_fields")
				}), /* @__PURE__ */ $("div", {
					"data-pc-ui": "",
					id: k.id("hosted-fields-container"),
					ref: as,
					"aria-busy": co ? !0 : void 0,
					className: K(k.className("hosted-fields-container"), ro, O && "pc-enter-rise-item"),
					"data-motion": O ? void 0 : "static",
					"data-testid": "cashier-hosted-fields-container",
					style: O ? la({
						index: dn,
						total: on,
						direction: "reverse"
					}) : void 0,
					children: [to, /* @__PURE__ */ Q("div", {
						"data-pc-ui": "",
						"aria-hidden": "true",
						className: "pointer-events-none invisible absolute inset-x-0 top-0 -z-10 overflow-hidden",
						children: /* @__PURE__ */ Q("div", {
							"data-pc-ui": "",
							ref: ls,
							className: "w-full min-w-0",
							children: /* @__PURE__ */ Q(vl, { fields: is })
						})
					})]
				})]
			}) : null, lo = (e, t) => e.length > 0 ? /* @__PURE__ */ Q("div", {
				"data-pc-ui": "",
				className: K(k.className("hosted-fields-notifications"), "@xl:col-span-2", t.placement === "top" ? yu : [bu, "mbe-[var(--pc-resolved-space-stack-gap-spacious,1.25rem)]"], O && "pc-enter-rise-item"),
				style: O ? la({
					index: t.animationIndex,
					total: on,
					direction: "reverse"
				}) : void 0,
				children: e.map(({ fieldId: e, notification: t }) => /* @__PURE__ */ Q(xu, {
					notification: t,
					resolvedContent: hr.get(e),
					translateKeys: gt
				}, `${e}-${t.key}-${t.type}`))
			}) : null, q = Tt ? lo(Er, {
				placement: "top",
				animationIndex: un
			}) : null, uo = en ? lo(ei, {
				placement: "bottom",
				animationIndex: fn
			}) : null, J = mi.length > 0 ? /* @__PURE__ */ Q("div", {
				"data-pc-ui": "",
				className: "contents",
				children: /* @__PURE__ */ Q(cv, {
					validationMode: U ? "external" : "local",
					amountValidationMode: "external",
					textMode: U ? "resolved" : "keys",
					fields: mi,
					translateKey: V,
					translateKeys: gt,
					disabled: bc,
					amountError: le,
					renderBelowFieldContent: gn,
					belowFieldContentInheritsTheme: !1,
					renderBeforeField: bn,
					renderAfterField: xn,
					renderAfterFieldRow: Sn,
					animateRows: O,
					animationStartIndex: mn,
					animationTotalCount: on,
					animationDirection: "reverse",
					reserveCheckboxMessageSpace: !1,
					reserveLastCheckboxMessageSpace: !W && ir,
					reserveLastAmountMessageSpace: !1,
					addFirstFieldTopPadding: !W && (!dr && !li || hi(mi)),
					addLastFieldBottomPadding: !W && !dr && !li && !wt,
					reserveTrailingActionClearance: !W && wt
				})
			}) : null, fo = x && (!!no || !!J || !er && (!!oo || !!q || !!uo)), po = /* @__PURE__ */ $(go, { children: [
				no,
				!er && q,
				!er && oo,
				!er && uo,
				J
			] }), Y = /* @__PURE__ */ Q("div", {
				"data-pc-ui": "",
				"data-slot": "quick-payment-form-grid",
				className: wr(ui, oi && "overflow-visible gap-y-[var(--pc-space-panel-gap,var(--pc-resolved-space-stack-gap-spacious,1.25rem))]", oi && W ? "pbs-[var(--pc-resolved-space-inset,1rem)]" : oi || er ? "pt-0" : Cn ? "pbs-[var(--pc-resolved-space-inset-compact,0.5rem)]" : "pt-0"),
				children: po
			}), mo = sr ? gi(Y) : Y, X = /* @__PURE__ */ $(go, { children: [
				er && q,
				er && oo,
				er && uo,
				fo && /* @__PURE__ */ Q(e4, {
					kind: "form",
					spacing: si,
					chrome: oi ? "plain" : "contained",
					fieldEdgeSpacing: ni ? "balanced" : "default",
					animateEntrance: O,
					children: mo
				})
			] }), Z = /* @__PURE__ */ $(go, { children: [
				!fr && ar && no ? _i(no) : no,
				q,
				oo,
				uo,
				ar && J ? _i(J) : J
			] }), ho = !fr && or ? _i(Z) : Z, vo = k.attrs("payment-form", { slug: t }), yo = wr(vo.className, x ? "contents" : [
				ui,
				(fr || ar) && "gap-[var(--pc-resolved-space-stack-gap,1rem)]",
				O && "pc-enter-rise",
				"pt-0"
			]), bo = x ? X : ho;
			return /* @__PURE__ */ $(go, { children: [
				U && /* @__PURE__ */ Q(C0, { runtime: U }),
				_t && /* @__PURE__ */ Q(cn, {
					sourceId: tr,
					state: vt,
					resolveState: U ? {
						map: En,
						values: ae
					} : void 0
				}),
				!U && /* @__PURE__ */ Q(v6, {
					attempt: N,
					values: e,
					readMaterial: wl
				}),
				/* @__PURE__ */ Q(m6, {
					enabled: br,
					externalAmountValue: re,
					hasAmountField: yr,
					amountValue: M,
					sharedAmount: I,
					setFieldValue: _,
					validateForm: d,
					setCashierState: pt
				}),
				s && /* @__PURE__ */ Q(h6, {
					onValuesChange: s,
					values: ae,
					fields: _r,
					hasHostedFields: G
				}),
				i && /* @__PURE__ */ Q(_6, {
					onPromptStateChange: i,
					isComplete: Ee,
					errorMessage: cu,
					walletErrorMessage: p ? Ce : void 0
				}),
				r && /* @__PURE__ */ Q(g6, {
					onActionsChange: r,
					submitLabel: it,
					resetLabel: at,
					submitDisabled: Te,
					submitVisible: et,
					submitLoading: st,
					resetDisabled: ot,
					resetVisible: P,
					submitForm: () => nu(u),
					usesWalletControl: xe,
					walletDescriptor: G ? null : yn,
					walletLocale: St ?? "",
					walletLoading: ct,
					walletBlockedMessageKey: dt,
					onWalletApprove: su,
					onReset: gl
				}),
				de && de !== f && /* @__PURE__ */ Q(lv, { message: de }),
				!p && Ce && /* @__PURE__ */ Q(lv, { message: Ce }),
				yt && /* @__PURE__ */ Q(wa, {
					id: k.id("payment-form", { slug: t }),
					className: yo,
					"data-pc-ui": "",
					"data-pc-slot": vo["data-pc-slot"],
					"data-pc-slug": vo["data-pc-slug"],
					"data-pc-part": vo["data-pc-part"],
					noValidate: !0,
					onSubmit: (e) => {
						e.preventDefault(), e.stopPropagation(), nu(u);
					},
					children: bo
				}),
				tt && et && /* @__PURE__ */ Q("div", {
					"data-pc-ui": "",
					className: O ? "pc-enter-rise-item" : void 0,
					style: O ? la({
						index: hn,
						total: on,
						direction: "reverse"
					}) : void 0,
					children: xe ? /* @__PURE__ */ Q(nv, {
						descriptor: G ? null : yn,
						locale: St ?? "",
						disabled: Te,
						loading: ct,
						blockedMessageKey: dt,
						onApprove: su
					}) : /* @__PURE__ */ Q(ti, {
						variant: "primary",
						disabled: Te,
						loading: st,
						onClick: () => {
							nu(u);
						},
						label: it
					})
				})
			] });
		}
	}) : null;
}
function p6({ brand: e, logo: t, fallbackLogo: n }) {
	let [r, i] = Z(null), [a, o] = Z({
		key: "",
		values: []
	}), s = tv(Y(() => ({ current: r }), [r]), !!r), [c, l] = Z("default");
	po(() => {
		let e = r?.ownerDocument.defaultView;
		if (!e) return;
		let t = e.requestAnimationFrame(() => {
			let e = r.closest("[data-pc-card-control-tone]")?.getAttribute("data-pc-card-control-tone");
			l(e ? e === "dark" ? "dark" : "default" : G(r, { tokenName: null }));
		});
		return () => {
			e.cancelAnimationFrame(t);
		};
	}, [r, s]);
	let u = [
		e ?? "",
		c,
		JSON.stringify([t, n])
	].join("|"), d = a.key === u ? a.values : [], f = S2(t) || C2(t, e), p = ii(t, c, !1), m = ii(n, c, !1), h = (f ? [...m, ...p] : [...p, ...m]).find((e) => !d.includes(e));
	return /* @__PURE__ */ Q("div", {
		"data-pc-ui": "",
		ref: i,
		"data-slot": "cashier-card-brand-footer",
		className: "flex h-6 w-14 shrink-0 items-center justify-end overflow-hidden pr-0.5",
		children: h && /* @__PURE__ */ Q("img", {
			"data-pc-ui": "",
			src: h,
			alt: "",
			"aria-hidden": "true",
			className: K("block h-5 w-12 shrink-0 object-contain object-right", "pc-cashier-card-brand-fade"),
			onError: () => {
				o((e) => {
					let t = e.key === u ? e.values : [];
					return t.includes(h) ? e.key === u ? e : {
						key: u,
						values: t
					} : {
						key: u,
						values: [...t, h]
					};
				});
			}
		}, h)
	});
}
function m6({ enabled: e, externalAmountValue: t, hasAmountField: n, amountValue: r, sharedAmount: i, setFieldValue: a, validateForm: o, setCashierState: s }) {
	let c = X(r), l = X(i), u = X(i), d = X({
		externalAmountValue: t,
		hasAmountField: n
	});
	return J(() => {
		let e = d.current;
		(e.externalAmountValue !== t || e.hasAmountField !== n) && (d.current = {
			externalAmountValue: t,
			hasAmountField: n
		}, o());
	}, [
		t,
		n,
		o
	]), J(() => {
		let t = r !== c.current, n = i !== l.current;
		c.current = r, l.current = i, e && (n && !t && r !== i ? (c.current = i, u.current = i, a(e3, i, !0)) : !t && n ? u.current = i : r !== u.current && (u.current = r, s((e) => e.initialAmount === r ? e : {
			...e,
			initialAmount: r
		})));
	}, [
		r,
		e,
		s,
		a,
		i
	]), null;
}
function h6({ onValuesChange: e, values: t, fields: n, hasHostedFields: r }) {
	return J(() => {
		e({
			values: x4(t, n),
			hasHostedFields: r
		});
	}, [
		n,
		r,
		e,
		t
	]), null;
}
function g6({ onActionsChange: e, submitLabel: t, resetLabel: n, submitDisabled: r, submitVisible: i, submitLoading: a, resetDisabled: o, resetVisible: s, submitForm: c, usesWalletControl: l, walletDescriptor: u, walletLocale: d, walletLoading: f, walletBlockedMessageKey: p, onWalletApprove: m, onReset: h }) {
	let g = X(c), _ = X(h);
	J(() => {
		g.current = c;
	}, [c]), J(() => {
		_.current = h;
	}, [h]);
	let v = q(() => g.current(), []), y = q(() => {
		_.current();
	}, []), b = Y(() => ({
		submit: {
			label: t,
			disabled: r,
			visible: i,
			loading: a,
			onClick: v,
			walletControl: l && m ? /* @__PURE__ */ Q(nv, {
				descriptor: u ?? null,
				locale: d ?? "",
				disabled: r,
				loading: f,
				blockedMessageKey: p,
				onApprove: m
			}) : void 0
		},
		reset: {
			label: n,
			disabled: o,
			visible: s,
			onClick: y
		}
	}), [
		y,
		v,
		o,
		n,
		s,
		r,
		a,
		t,
		i,
		l,
		u,
		d,
		f,
		p,
		m
	]);
	return J(() => {
		e && e(b);
	}, [b, e]), J(() => () => {
		e?.(null);
	}, [e]), null;
}
function _6({ onPromptStateChange: e, isComplete: t, errorMessage: n, walletErrorMessage: r }) {
	return J(() => (e({
		isComplete: t,
		errorMessage: n,
		...r ? { walletErrorMessage: r } : {}
	}), () => {
		e({
			isComplete: !1,
			errorMessage: null
		});
	}), [
		n,
		t,
		e,
		r
	]), null;
}
function v6({ attempt: e, values: t, readMaterial: n }) {
	return po(() => {
		if (e?.getSnapshot().phase === "preparing" && n.current) try {
			e.observeMaterial(n.current(t).material);
		} catch {
			e.observeMaterial("invalid");
		}
	}, [
		e,
		n,
		t
	]), null;
}
// src/components/PaymentTypeInlineForm.tsx
function y6({ paymentType: e, selectionId: t, amountValue: n, valueOverrides: r, hideAmountField: i = !1, presentedAmountError: a, showWalletErrorInParent: o, renderAfterAmountField: s, surfaceChrome: c = "contained", fieldPanelMode: l = "auto", onActionsChange: u, onPromptStateChange: d, onPreparedValues: f, onValuesChange: p, submitMode: m = "prepare", reserveTrailingActionSpace: h = !1, animateEntrance: g = !0, observePublicState: _ = !0, onPaymentSubmitted: v }) {
	let { translateKeys: y } = ge(), b = t ?? ae(e), x = re(e), S = M(e, n), C = x && i, w = q((e) => {
		d(b, e);
	}, [d, b]), T = q((t) => {
		f(e, t);
	}, [f, e]), E = q((t) => {
		p(e, t);
	}, [p, e]), D = e.notifications ?? [], ee = D.filter((e) => e.orientation === "top"), te = D.filter((e) => e.orientation !== "top");
	return /* @__PURE__ */ $(go, { children: [
		ee.length > 0 && /* @__PURE__ */ Q("div", {
			"data-pc-ui": "",
			className: "mb-2 flex flex-col gap-2",
			children: ee.map((e, t) => /* @__PURE__ */ Q(xu, {
				notification: e,
				translateKeys: y
			}, `${e.key}-${e.type}-${String(t)}`))
		}),
		/* @__PURE__ */ Q(f6, {
			id: b,
			onActionsChange: u,
			onPromptStateChange: w,
			onPreparedValues: m === "prepare" ? T : void 0,
			onValuesChange: E,
			hideAmountField: C,
			presentedAmountError: a,
			showWalletErrorInParent: o,
			amountValueOverride: C ? S : void 0,
			renderAfterAmountField: s,
			valueOverrides: r,
			requireDirtyBeforeSubmit: !1,
			comboViewLayout: !0,
			comboViewSurfaceChrome: c,
			fieldPanelMode: l,
			reserveTrailingActionSpace: h,
			animateEntrance: g,
			observePublicState: _,
			onPaymentSubmitted: v
		}),
		te.length > 0 && /* @__PURE__ */ Q("div", {
			"data-pc-ui": "",
			className: "mt-3 mb-2 flex flex-col gap-2",
			children: te.map((e, t) => /* @__PURE__ */ Q(xu, {
				notification: e,
				translateKeys: y
			}, `${e.key}-${e.type}-${String(t)}`))
		})
	] });
}
// src/components/AccordionSummaryFooter.tsx
function b6({ summaryFields: e, amountDisplay: t, rowVariants: n, merchantElements: r }) {
	return e.length === 0 && !r ? null : /* @__PURE__ */ Q(Eu, {
		summaryFields: e,
		amountDisplay: t,
		merchantElements: r,
		onlyMerchantElements: e.length === 0,
		rowVariants: n,
		variant: null,
		surfaceChrome: "plain",
		className: "[--pc-internal-payment-summary-row-padding-default:calc(var(--pc-internal-payment-summary-inset)/2)]",
		animateEntrance: !1
	});
}
// src/ui/paymentTypeSectionHeadings.tsx
function x6({ group: e, first: t, scope: n }) {
	let r = B().attrs("payment-types-section-heading", { slug: `${n ?? "methods"}-${e.id}` });
	return /* @__PURE__ */ Q("h3", {
		"data-pc-ui": "",
		...r,
		"data-pc-heading": "section",
		"data-pc-heading-source": "payment-section-heading",
		"data-section-kind": e.kind,
		"data-section-id": e.sectionId,
		"data-i18n-key": e.label.key,
		className: K(r.className, "col-span-full min-w-0 whitespace-normal break-words", "[text-align:var(--pc-text-align-payment-section-heading,start)]", "text-[var(--pc-color-payment-section-heading-foreground,var(--pc-resolved-theme-foreground))]"),
		style: {
			...br,
			marginBlockStart: t ? 0 : xr
		},
		children: /* @__PURE__ */ Q(W, { children: e.label.value })
	});
}
var S6 = (e, t, n) => {
	if (!t?.length) return e;
	let r = new Map(t.flatMap((e, t) => {
		let n = e.paymentTypeIds[0];
		return n ? [[n, {
			group: e,
			first: t === 0
		}]] : [];
	}));
	return e.flatMap((e) => {
		let t = r.get(String(e.key));
		return t ? [/* @__PURE__ */ Q(x6, {
			group: t.group,
			first: t.first,
			scope: n
		}, `heading:${t.group.id}`), e] : [e];
	});
};
// src/components/BonusCountBadge.tsx
function C6({ count: e, domSlug: t }) {
	let n = B();
	return /* @__PURE__ */ Q(_i, {
		count: e,
		attributes: (e) => ({
			className: n.className(e, t ? { slug: t } : void 0),
			id: t ? n.id(e, { slug: t }) : void 0
		})
	});
}
// src/ui/PaymentTypesList.tsx
function w6({ paymentTypes: e, paymentTypeGroups: t, onSelect: n, listStyle: r, inDrawer: i, showMeta: a = !1, selectable: o = !1, selectedPaymentType: s, renderActions: c, isPaymentTypeDisabled: l, interactionLocked: u = !1, preserveDisabledSelection: d = !1, includeItemDataTheme: f = !0, domScope: p, bonusEvaluationContext: m, ...h }) {
	let { translateKey: g } = ge(), { getBonusCountForPaymentType: _ } = xt(), { uiListStyle: v } = uo(le), y = r ?? v, b = Y(() => Ee(e, s), [e, s]), x = Y(() => e.map((e) => {
		let t = ae(e), n = typeof m == "function" ? m(e) : m, r = _(e, n);
		return {
			paymentTypeKey: t,
			paymentType: e,
			count: r,
			label: r > 0 ? /* @__PURE__ */ Q(C6, {
				count: r,
				domSlug: t
			}) : null
		};
	}), [
		m,
		_,
		e
	]);
	return /* @__PURE__ */ Q(d0, {
		...h,
		surface: "payment-types-list",
		listStyle: y,
		domScope: p,
		inDrawer: i,
		itemCount: x.length,
		children: (e) => S6(x.map(({ paymentTypeKey: t, paymentType: r, count: i, label: s }, p) => {
			let { name: m, nameKeys: h, logo: _, limits: v, fee: y } = r, x = t, S = z(r), C = !!l?.(r), w = S || C, T = u || C && !S, E = o && b === r && (!w || d), D = c?.(r), ee = Se(r);
			return /* @__PURE__ */ Q(c0, {
				selectionId: t,
				domSlug: x,
				name: m,
				presentationPaymentType: r,
				nameKeys: h,
				logo: _,
				limits: v,
				fee: y,
				showMeta: a,
				title: ee ?? void 0,
				badges: S ? [{
					id: "unavailable",
					label: g(tr),
					status: {
						tone: "neutral",
						showMarker: !1,
						statusLabel: g(Ce)
					}
				}] : void 0,
				bonusLabel: s,
				hasAvailableBonuses: i > 0,
				onSelect: n,
				interactive: !S,
				isSelected: E,
				isDisabled: T,
				isUnavailable: S,
				includeDataTheme: f,
				actions: D,
				...e(p)
			}, t);
		}), t, p)
	});
}
// src/hooks/useCashierActionConfirmation.tsx
var T6 = ({ isConfirmDisabled: e = !1 } = {}) => {
	let { translateKey: t } = ge(), n = P();
	return wn({
		presentation: "drawer",
		renderActions: ({ confirmLabel: t, confirmVariant: n, isSubmitting: r, onConfirm: i }) => /* @__PURE__ */ Q(ti, {
			type: "button",
			variant: n,
			size: "xl",
			fullWidth: !0,
			disabled: e,
			loading: r,
			onClick: i,
			label: t
		}),
		drawer: {
			side: "bottom",
			showCloseButton: !0,
			showSwipeHandle: !0,
			closeButtonLabel: t("cta.close"),
			portalContainer: n,
			actionsPlacement: "footer",
			renderFooter: (e) => /* @__PURE__ */ Q(i_, {
				placement: "bottom",
				items: [e],
				showFade: !1
			})
		}
	});
}, E6 = () => {
	let e = ye(), t = _e(), n = X(t);
	J(() => {
		n.current = t;
	}, [t]);
	let r = fe(), { translateKey: i } = ge(), { uiAccountDelete: a, merchantId: o, userId: s, sessionId: c, method: l, currency: u, fetchConfig: d, extraAttributes: f, onAccountDeleted: p } = uo(le), { selectedPaymentType: m, clearPaymentSelection: h } = sn(), { openActionConfirmation: g, actionConfirmationModal: _ } = T6({ isConfirmDisabled: t });
	return {
		requestAccountDelete: q((_) => {
			if (!a || t) return;
			let v = _.accountId;
			if (!v) return;
			let y = i(_.name), b = i("account.delete.title"), x = i("account.delete.description"), S = i("cta.delete"), C = i("account.delete.error");
			g({
				title: b,
				description: U(x, "name", y),
				confirmLabel: S,
				confirmVariant: "danger",
				errorMessage: C,
				onConfirm: async () => {
					if (!n.current) {
						if (!o || !s || !c) throw Error("Missing required account context.");
						await E({
							client: e,
							query: {
								merchantId: o,
								userId: s,
								sessionId: c,
								accountId: v
							},
							parseAs: "text"
						}), (m === ae(_) || m === _.name || m === v) && h(), p && p(_), await r.invalidateQueries({ queryKey: L({
							merchantId: o,
							method: l,
							userId: s,
							sessionId: c,
							currency: u,
							fetchConfig: d,
							extraAttributes: f
						}) });
					}
				}
			});
		}, [
			a,
			e,
			t,
			i,
			g,
			o,
			s,
			c,
			m,
			h,
			p,
			r,
			l,
			u,
			d,
			f
		]),
		actionConfirmationModal: _
	};
};
// src/hooks/useContentInset.ts
function eb({ primaryContainer: e, overlayContainer: t, useOverlay: n = !1, bottomGap: r = 16, enabled: i = !0 }) {
	let { contentNode: a, setContentInset: o } = __();
	J(() => {
		if (!i) return;
		if (!a || !e && !t) {
			o(0);
			return;
		}
		let s = n && t ? t : e;
		if (!s) {
			o(0);
			return;
		}
		let c = () => {
			let e = s.getBoundingClientRect().height, t = Math.max(Math.ceil(e + r), 0);
			o(t);
		};
		c();
		let l = null;
		typeof ResizeObserver < "u" && (l = new ResizeObserver(() => {
			c();
		}), e && l.observe(e), t && l.observe(t));
		let u = () => {
			c();
		};
		return typeof window < "u" && window.addEventListener("resize", u), () => {
			l?.disconnect(), typeof window < "u" && window.removeEventListener("resize", u), o(0);
		};
	}, [
		a,
		i,
		r,
		t,
		e,
		o,
		n
	]);
}
// src/hooks/useFloatingSheet.ts
var tb = ({ isOpen: e, canShow: t, useOverlayInset: n = !1, contentBottomGap: r = 16, reserveContentInset: i = !0 }) => {
	let { contentNode: a } = __(), o = a?.parentElement ?? a ?? null, [s, c] = Z(null), [l, u] = Z(null);
	return eb({
		primaryContainer: s,
		overlayContainer: l,
		useOverlay: n,
		bottomGap: r,
		enabled: i
	}), {
		floatingPortalTarget: o,
		showOverlay: !!(e && t && o),
		setFloatingContainer: c,
		setOverlayContainer: u
	};
}, nb = 12;
function rb({ domScope: e, title: t, triggerLabel: n, canOpen: r, shouldRender: i, triggerContent: a, children: o, animationStyle: s, animateTrigger: c = !0, floating: l = !1, actionContent: u, delegateTriggerInteraction: d = !1 }) {
	let f = B(), { translateKey: p } = ge(), m = P(), { items: h, setBottomRailFadeSuppressed: g } = __(), [_, v] = Z({
		canOpen: r,
		isOpen: !1
	});
	_.canOpen !== r && v({
		canOpen: r,
		isOpen: !1
	});
	let { isOpen: y } = _, [b, x] = Z(null), S = q(() => {
		v((e) => ({
			...e,
			isOpen: !1
		}));
	}, []), C = q(() => {
		r && v((e) => ({
			canOpen: r,
			isOpen: e.canOpen !== r || !e.isOpen
		}));
	}, [r]), w = y && r, T = l === "adaptive", E = l === !0, D = T && h.bottom.length > 0, ee = E1({
		enabled: T && i,
		target: b,
		measureContentOverflow: !1
	}), te = E || T && ee && !D, { floatingPortalTarget: O, showOverlay: ne, setFloatingContainer: re, setOverlayContainer: ie } = tb({
		isOpen: w,
		canShow: r && te,
		contentBottomGap: nb,
		reserveContentInset: te
	}), k = te ? w && (ne || !O) : w, A = !!(te && O), j = `${e}-list`, M = f.id(j), N = f.attrs(j);
	J(() => {
		if (A) return g(!0), () => {
			g(!1);
		};
	}, [g, A]);
	let F = (t) => T ? `${e}-trigger-${t}` : `${e}-trigger`;
	return /* @__PURE__ */ Q(pc, {
		domScope: e,
		title: t,
		triggerLabel: n,
		closeButtonLabel: p("cta.close"),
		canOpen: r,
		shouldRender: i,
		triggerContent: a,
		animationStyle: s,
		animateTrigger: c,
		actionContent: u,
		delegateTriggerInteraction: d,
		isSheetOpen: w,
		isAdaptiveFloating: T,
		isAlwaysFloating: E,
		floatingEnabled: te,
		floatingPortalTarget: O,
		drawerPortalContainer: m,
		isDrawerOpen: k,
		showOverlay: ne,
		panelId: M,
		handleClose: S,
		togglePicker: C,
		setInlineTriggerNode: x,
		setFloatingContainer: re,
		setOverlayContainer: ie,
		triggers: {
			inline: {
				id: f.id(F("inline")),
				className: f.className(F("inline"))
			},
			floating: {
				id: f.id(F("floating")),
				className: f.className(F("floating"))
			}
		},
		children: (e) => /* @__PURE__ */ Q("div", {
			"data-pc-ui": "",
			...N,
			id: M,
			children: o(e)
		})
	});
}
// src/components/SelectionPickerTriggerListItem.tsx
function ib({ label: e, onClick: t, disabled: n }) {
	return /* @__PURE__ */ Q("div", {
		"data-pc-ui": "",
		className: "flex items-center gap-1.5",
		children: /* @__PURE__ */ Q(ti, {
			variant: "neutral",
			appearance: "ghost",
			size: "sm",
			iconOnly: !0,
			showTooltip: !1,
			"aria-label": e,
			disabled: n,
			onClick: t,
			leadingIcon: /* @__PURE__ */ Q(mi, {}),
			label: e
		})
	});
}
function ab({ placement: e, compact: t = e !== "payment-list", embedded: n = !1, ...r }) {
	return /* @__PURE__ */ Q(c0, {
		...r,
		listStyle: w.LIST,
		compact: t,
		variant: "default",
		appearance: "solid",
		shape: "default",
		balanceLogo: !1,
		density: e === "payment-list" ? "default" : "compact",
		embedded: n
	});
}
// src/components/BonusPicker.tsx
var ob = [], sb = (e) => {
	let t = (e.conditions?.include ?? []).map((e) => e.minAmount).filter((e) => typeof e == "number" && Number.isFinite(e));
	return t.length === 0 ? 0 : Math.max(0, Math.min(...t));
};
function cb({ paymentType: e, paymentTypes: t = ob, amount: n, placement: r = "payment-form", onTopUpAccepted: i }) {
	let o = _e(), s = B(), { translateKey: c } = ge(), { formatExactAmount: l } = rn(), { uiBonuses: u, offers: d, checkoutState: f, uiBonusesStyle: p, initialAmount: m, method: h, currency: g, locale: _, selectedBonusCode: v, onBonusSelected: y, onBonusDeselected: b, onBonusToppedUp: x, lockAmount: S, setCashierState: C } = uo(le), { getBonusAvailabilityForPaymentType: w, getBonusAvailabilityForPaymentTypes: E } = xt(), { selectedBonusCode: D, selectBonusCode: ee, ensureDefaultSelection: te } = n0(), [O, ne] = Z(!1), [re, ie] = Z(null), [k, A] = Z(null), j = Y(() => un(n ?? m), [n, m]), M = q((n) => r === "payment-list" ? E(t, e, { amount: n }) : w(e, { amount: n }), [
		w,
		E,
		e,
		t,
		r
	]), N = Y(() => M(j), [j, M]), P = Y(() => dn(N), [N]), F = Y(() => P.filter((e) => e.status === "available").map((e) => e.bonus), [P]), I = Y(() => P.filter(yn).map((e) => e.bonus), [P]), L = F.length, oe = L > 0, R = Y(() => D ? P.find((e) => yn(e) && e.bonus.code === D) ?? null : null, [D, P]), z = R?.bonus ?? null, se = d !== void 0 && f?.phase === "pending", ce = se ? I.find((e) => e.code === f.requestedOfferId) : void 0, ue = se ? ce : z, de = R?.status === "available", fe = R?.status === "close", pe = Y(() => z && de ? hn(z, g, j) : null, [
		j,
		g,
		de,
		z
	]), me = pe?.fullClaimAmount ?? null, he = me === null ? null : on(me), ve = e ? ae(e) : null, ye = z && me !== null ? [
		ve ?? "",
		z.code,
		String(me)
	].join(":") : null, be = !!(!S && z && pe && j !== null && me !== null && me > j && !ut({
		amount: j,
		fullClaimAmount: pe.fullClaimAmount,
		claimPercentage: pe.claimPercentage
	}) && !at(he ?? "", a(h, e, g)).isOutOfRange && M(me).some((e) => e.status === "available" && e.bonus.code === z.code)), xe = be && re !== ye, Se = c(h === T.PAYOUT ? "cta.payout" : "cta.payin").toLocaleLowerCase(_);
	po(() => {
		e && (v && z || (v && !z ? te(I) : O || te(I)));
	}, [
		v,
		te,
		O,
		e,
		I,
		z
	]);
	let Ce = q((e, t) => {
		if (o) return;
		let n = F.find((t) => t.code === e);
		n && (D === e || (ie(null), A(null), ne(!0), ee(e), y?.(n)), t());
	}, [
		F,
		o,
		y,
		ee,
		D
	]), we = q((e) => {
		o || (z && b?.(z), ie(null), A(null), ne(!0), ee(null), e?.());
	}, [
		o,
		b,
		ee,
		z
	]), Te = q(() => {
		if (o || S || !he || !z || me === null || j === null || !ye) return;
		ne(!0), ie(null), A(ye), C((e) => {
			let t = ve ? {
				paymentTypeName: ve,
				method: h,
				amount: e.initialAmount
			} : null;
			return {
				...e,
				initialAmount: he,
				paymentFormDraft: t ? S0(e.paymentFormDraft, t, he) : e.paymentFormDraft,
				comboViewFormDraft: t ? S0(e.comboViewFormDraft, t, he) : e.comboViewFormDraft
			};
		});
		let e = {
			bonus: z,
			previousAmount: j,
			nextAmount: me,
			addedAmount: nn(me, j),
			fullClaimAmount: me
		};
		x?.(e), i?.(e);
	}, [
		j,
		o,
		S,
		h,
		x,
		i,
		z,
		ve,
		C,
		ye,
		me,
		he
	]), Ee = q(() => {
		!o && ye && (ne(!0), ie(ye), A(null));
	}, [o, ye]), et = r === "payment-list" ? En(p) : bn(p), tt = r === "payment-list";
	if (!u || !et || !tt && !e || !tt && P.length === 0) return null;
	let nt = c("cta.choose_bonus"), rt = P.length > 0 && !o, it = pe?.claimPercentage, ot = typeof it == "number" && Number.isFinite(it) ? it : null, st = ot !== null, ct = !!(z && pe && ut({
		amount: j,
		fullClaimAmount: pe.fullClaimAmount,
		claimPercentage: ot
	})), lt = j === null ? null : l(j), dt = z && pe ? {
		min: l(sb(z)),
		max: l(pe.fullClaimAmount)
	} : void 0, ft = !!(z && lt && !pe), pt = ct && k === ye, mt = ct || ft, ht = z && st && (!ct || pt) && ot !== null ? /* @__PURE__ */ Q(ia, {
		percentage: ot,
		success: pt,
		rangeLabels: dt,
		label: `Bonus claim progress ${String(Math.round(ot))} percent`
	}) : null, V = !z || d !== void 0 || fe ? null : be && pe && j !== null ? Sn(c("bonus.top_up.desc"), {
		amount: l(nn(pe.fullClaimAmount, j)),
		targetAmount: l(pe.fullClaimAmount)
	}) : pe && !ct ? Sn(c("bonus.top_up.title"), { claimPercentage: vn(pe.claimPercentage) }) : lt ? Sn(c("bonus.selected.desc"), {
		amount: lt,
		method: Se
	}) : null, gt = fe ? /* @__PURE__ */ Q(p0, {
		reasons: R.reasons,
		tone: "hint"
	}) : null, _t = xe ? /* @__PURE__ */ Q(yi, {
		disabled: o,
		rejectLabel: c("cta.deny_topup"),
		acceptLabel: c("cta.confirm_topup"),
		onReject: Ee,
		onAccept: Te
	}) : null, vt = gt || V || ht ? /* @__PURE__ */ Q(Ti, {
		notice: gt,
		message: V ? /* @__PURE__ */ Q(W, { children: V }) : null,
		progress: ht,
		actions: _t,
		success: mt,
		attributes: s.attrs
	}) : null, yt = z?.termsAndConditions ? {
		titleKey: "bonus.terms.title",
		content: /* @__PURE__ */ Q("div", {
			"data-pc-ui": "",
			className: "flex flex-col gap-3",
			children: /* @__PURE__ */ Q(f0, { termsKey: z.termsAndConditions })
		})
	} : void 0, bt = (e) => oe ? /* @__PURE__ */ Q(ti, {
		variant: "primary",
		appearance: "solid",
		size: "sm",
		disabled: o,
		onClick: e,
		leadingIcon: /* @__PURE__ */ Q(wi, {}),
		label: String(L)
	}) : /* @__PURE__ */ Q(wi, { className: "h-full w-full" }), St = r === "payment-list";
	return /* @__PURE__ */ Q(rb, {
		domScope: "bonus-picker",
		title: /* @__PURE__ */ Q(W, { children: nt }),
		triggerLabel: nt,
		canOpen: rt,
		shouldRender: !0,
		animateTrigger: !1,
		triggerContent: ({ isOpen: e, panelId: t, toggle: n }) => /* @__PURE__ */ Q("div", {
			"data-pc-ui": "",
			className: "w-full",
			"aria-busy": se || void 0,
			"data-pc-checkout-state": se ? "pending" : void 0,
			children: /* @__PURE__ */ Q(ab, {
				domSlug: ue?.code ?? "choose-bonus",
				name: ue?.code ?? "cta.choose_bonus",
				title: ue ? ue.title : "",
				description: ue ? ue.description : "bonus.no_bonus_selected",
				descriptionPresentation: ue ? void 0 : "list-label",
				logo: ue?.logo,
				logoSurface: "bonusLogo",
				placement: r,
				logoCompact: !St,
				logoContentPresentation: ue || !oe ? void 0 : "inline-control",
				logoContent: ue ? void 0 : bt(n),
				showMeta: !0,
				interactive: rt,
				isDisabled: o,
				isUnavailable: fe,
				interactiveSurface: "content",
				hoverMode: rt ? "self" : "none",
				themeSlot: "bonus-picker",
				onSelect: n,
				ariaLabel: nt,
				ariaExpanded: e,
				ariaControls: t,
				section: !se && vt ? {
					border: !0,
					width: "full",
					content: vt
				} : void 0,
				actions: rt ? /* @__PURE__ */ Q(ib, {
					label: nt,
					onClick: n
				}) : void 0,
				actionStopsPropagation: !0,
				infoDrawer: se ? void 0 : yt
			})
		}),
		delegateTriggerInteraction: !0,
		children: ({ close: e }) => /* @__PURE__ */ Q(_0, {
			bonuses: P,
			selectedBonusCode: D,
			onSelect: (t) => {
				Ce(t, e);
			},
			onSkip: () => {
				we(e);
			},
			selectable: !1,
			showSkipOption: !0,
			isSkipSelected: D === null,
			inDrawer: !0,
			domScope: "picker",
			closeReasonPlacement: r === "payment-list" ? "meta" : "info"
		})
	});
}
// src/utils/scrollIntoView.ts
var lb = "[data-pc-scroll-obstruction=\"top\"]", ub = "[data-pc-scroll-obstruction=\"bottom\"]", db = "[data-pc-scroll-obstruction-extent=\"true\"],[data-slot=\"interactive-prompt-tail\"]", fb = 4, pb = 8, mb = 64, hb = 150, gb = 96, _b = 128, vb = 180, yb = 320, bb = 2, xb = 3, Sb = 1, Cb = 520, wb = .5, Tb = /* @__PURE__ */ new WeakMap(), Eb = /* @__PURE__ */ new WeakSet(), e8 = (e) => typeof window < "u" && e === window, t8 = (e) => {
	if (e8(e)) return {
		top: 0,
		bottom: window.innerHeight
	};
	let t = e.getBoundingClientRect();
	return {
		top: t.top,
		bottom: t.bottom
	};
}, n8 = (e) => e8(e) ? window.scrollY || document.documentElement.scrollTop || document.body.scrollTop || 0 : e.scrollTop, r8 = (e) => {
	if (e8(e)) {
		let e = document.documentElement, t = document.body;
		return Math.max(0, Math.max(e.scrollHeight, t.scrollHeight) - window.innerHeight);
	}
	return Math.max(0, e.scrollHeight - e.clientHeight);
}, i8 = (e) => e8(e) ? document.documentElement : e, a8 = (e) => {
	let t = i8(e), n = Tb.get(t);
	n?.cleanupManualScrollListeners?.(), n?.element && Eb.delete(n.element), Tb.delete(t);
}, o8 = (e) => {
	let t = i8(e), n = Tb.get(t);
	n && (n.frameId !== void 0 && window.cancelAnimationFrame(n.frameId), n.timeoutId !== void 0 && window.clearTimeout(n.timeoutId), a8(e));
}, s8 = () => typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches, c8 = (e) => {
	let t = window.getComputedStyle(e);
	return t.display !== "none" && t.visibility !== "hidden" && t.opacity !== "0";
}, l8 = (e) => {
	let t = e.getBoundingClientRect(), n = t.top, r = t.right, i = t.bottom, a = t.left, o = Array.from(e.querySelectorAll(db));
	for (let e of o) {
		if (!c8(e)) continue;
		let t = e.getBoundingClientRect();
		t.height <= 0 || t.width <= 0 || (n = Math.min(n, t.top), r = Math.max(r, t.right), i = Math.max(i, t.bottom), a = Math.min(a, t.left));
	}
	return {
		top: n,
		right: r,
		bottom: i,
		left: a,
		width: Math.max(0, r - a),
		height: Math.max(0, i - n)
	};
}, u8 = (e) => {
	let t = e.getBoundingClientRect();
	return {
		top: t.top,
		bottom: t.bottom,
		height: t.height,
		scrollHeight: e.scrollHeight
	};
}, d8 = (e, t) => {
	if (!e) return !1;
	let n = Math.abs(e.top - t.top) <= Sb, r = Math.abs(e.bottom - t.bottom) <= Sb, i = Math.abs(e.height - t.height) <= Sb, a = Math.abs(e.scrollHeight - t.scrollHeight) <= Sb;
	return n && r && i && a;
}, f8 = (e, t, n, r) => c8(e) ? t.height > 0 && t.width > 0 && t.bottom > n && t.top < r : !1, p8 = (e) => {
	let t = t8(e), n = t.top, r = Array.from(document.querySelectorAll(lb)).map((e) => ({
		element: e,
		rect: l8(e)
	})).filter(({ element: e, rect: n }) => f8(e, n, t.top, t.bottom));
	for (let { rect: e } of r) n = Math.max(n, e.bottom);
	return n + fb;
}, m8 = (e) => {
	let t = t8(e), n = t.bottom, r = Array.from(document.querySelectorAll(ub)).map((e) => ({
		element: e,
		rect: l8(e)
	})).filter(({ element: e, rect: n }) => f8(e, n, t.top, t.bottom));
	for (let { rect: e } of r) n = Math.min(n, e.top);
	return n - fb;
}, h8 = (e, t = "start", n = {}) => {
	let r = wu(e) ?? window, i = p8(r), a = m8(r), o = e.getBoundingClientRect(), s = n8(r), c = Math.max(o.height, e.scrollHeight), l = o.top + c, u = s + o.top - i, d = s + l - a, f = (e.previousElementSibling instanceof HTMLElement ? e.previousElementSibling : null)?.getBoundingClientRect(), p = n.revealPreviousCollapsedHeader ?? !0, m = (() => {
		if (t === "start") return u;
		if (t === "nearest-fit") {
			let e = a - i;
			return c > e ? Math.abs(o.top - i) <= pb ? null : Math.abs(o.top - i) > pb ? u : null : o.top < i ? u : l > a ? d : null;
		}
		if (t === "accordion-fit") {
			let t = a - i;
			return p && !Eb.has(e) && f && f.height > 0 && f.height <= _b && f.top < i && o.top >= i ? s + f.top - i : c > t ? o.top >= i && o.top <= i + gb ? null : u : o.top < i ? u : l > a ? d : (o.top >= i && (o.top, i + gb), null);
		}
		return Math.abs(o.top - i) > pb || l > a ? u : null;
	})();
	return m === null ? null : {
		container: r,
		top: Math.max(0, Math.round(m))
	};
}, g8 = (e, t, n = "auto") => {
	let r = n8(e);
	Math.abs(t - r) <= wb || (e8(e) ? window.scrollTo({
		top: t,
		left: window.scrollX,
		behavior: n
	}) : typeof e.scrollTo == "function" ? e.scrollTo({
		top: t,
		left: e.scrollLeft,
		behavior: n
	}) : e.scrollTop = t);
}, _8 = (e, t) => e8(e) ? Math.max(0, t) : Math.min(Math.max(0, t), r8(e)), v8 = (e, t) => {
	if (n8(t) <= wb) return null;
	let n = e.getBoundingClientRect(), r = p8(t), i = m8(t);
	return n.top < r || n.bottom > i ? null : { top: n.top };
}, y8 = (e, t, n) => {
	if (!n) return;
	let r = t.getBoundingClientRect(), i = n8(e) + r.top - n.top;
	g8(e, _8(e, Math.round(i)), "auto");
}, b8 = (e, t, n) => {
	if (typeof window.requestAnimationFrame != "function") {
		t(Date.now());
		return;
	}
	let r = i8(e), i = Tb.get(r), a = {
		frameId: window.requestAnimationFrame(t),
		element: n,
		cleanupManualScrollListeners: i?.cleanupManualScrollListeners
	};
	Tb.set(r, a);
}, x8 = (e, t, n, r = !0) => {
	let i = e8(e) ? window : e, a = e8(e) ? document : e.ownerDocument, o = !0, s = () => {
		o && t();
	}, c = () => {
		o && n() && t();
	}, l = { passive: !0 };
	return i.addEventListener("wheel", s, l), i.addEventListener("touchmove", s, l), r && i.addEventListener("scroll", c, l), a.addEventListener("keydown", s), () => {
		o = !1, i.removeEventListener("wheel", s), i.removeEventListener("touchmove", s), r && i.removeEventListener("scroll", c), a.removeEventListener("keydown", s);
	};
}, S8 = (e) => {
	if (typeof window > "u") return;
	let t = wu(e) ?? window, n = null, r = 0, i = 0, a = null, o = v8(e, t), s = !1;
	o8(t);
	let c = x8(t, () => {
		o8(t);
	}, () => !0, !1);
	if (typeof window.requestAnimationFrame != "function") {
		c();
		let t = h8(e, "nearest-fit");
		t && g8(t.container, t.top, s8() ? "auto" : "smooth");
		return;
	}
	let l = (u) => {
		if (!e.isConnected) {
			a8(t);
			return;
		}
		if (n ??= u, !(u - n >= hb)) {
			y8(t, e, o), b8(t, l, e);
			return;
		}
		r += 1;
		let d = u8(e);
		i = d8(a, d) ? i + 1 : 1, a = d;
		let f = r >= bb && i >= xb;
		if (!o && !s && u - n >= vb && n8(t) > wb) {
			let n = e.getBoundingClientRect().top > p8(t) + 192 ? h8(e, "nearest-fit") : null;
			n && (s = !0, g8(n.container, _8(n.container, n.top), s8() ? "auto" : "smooth"));
		}
		if (s8()) {
			if (f) {
				let r = h8(e, "accordion-fit");
				if (r) {
					a8(t), g8(r.container, _8(r.container, r.top), "auto");
					return;
				}
				if (u - n >= yb) {
					a8(t);
					return;
				}
			}
			b8(t, l, e);
		} else {
			if (f) {
				let r = h8(e, "accordion-fit");
				if (r) {
					let n = _8(r.container, r.top);
					c(), g8(r.container, n, "smooth");
					let i = x8(t, () => {
						o8(t);
					}, () => !1, !1), a = window.setTimeout(() => {
						if (!e.isConnected) {
							a8(t);
							return;
						}
						let n = h8(e, "accordion-fit");
						n && g8(n.container, _8(n.container, n.top), "auto"), a8(t);
					}, Cb);
					Tb.set(i8(t), {
						element: e,
						timeoutId: a,
						cleanupManualScrollListeners: i
					});
					return;
				}
				if (u - n >= yb) {
					a8(t);
					return;
				}
			}
			b8(t, l, e);
		}
	};
	Eb.add(e), Tb.set(i8(t), {
		element: e,
		cleanupManualScrollListeners: c
	}), b8(t, l, e);
};
function C8(e) {
	if (typeof window > "u" || !e.isConnected || Eb.has(e)) return !1;
	let t = h8(e, "nearest-fit");
	return t ? Math.abs(t.top - n8(t.container)) > mb : !1;
}
// src/ui/PaymentTypesAccordion.tsx
function w8({ paymentTypes: e, paymentTypeGroups: t, selectedPaymentType: n, onSelect: r, renderPanel: i, renderFooter: a, hasPanel: o, hasPanelBody: s, collapsible: c = !1, showMeta: l = !1, compact: u = !1, renderActions: d, isPaymentTypeDisabled: f, interactionLocked: p = !1, preserveDisabledSelection: m = !1, itemVariant: h = "neutral", itemAppearance: g = "solid", includeItemDataTheme: _ = !0, hoverMode: v = "group", domScope: y, animateItems: b = !1, bonusEvaluationContext: x }) {
	let S = B(), { translateKey: C, translateKeys: T } = ge(), { getBonusCountForPaymentType: E } = xt(), D = y ? S.token(y, "accordion") : null, ee = D ? S.id("payment-types-accordion", { slug: D }) : void 0, te = S.attrs("payment-types-accordion", D ? { slug: D } : void 0), O = S.attrs("payment-types-accordion-content", D ? { slug: D } : void 0), ne = Y(() => Ee(e, n ?? null), [e, n]), re = { staggerMode: "compressed-tail" }, ie = Y(() => e.map((e) => {
		let t = ae(e), n = typeof x == "function" ? x(e) : x, r = E(e, n);
		return {
			paymentTypeKey: t,
			paymentType: e,
			count: r,
			label: r > 0 ? /* @__PURE__ */ Q(C6, {
				count: r,
				domSlug: t
			}) : null
		};
	}), [
		x,
		E,
		e
	]);
	return /* @__PURE__ */ Q(ea, {
		id: ee,
		rootAttributes: te,
		contentAttributes: O,
		animate: b,
		children: S6(ie.map(({ paymentTypeKey: e, paymentType: t, count: n, label: y }, x) => {
			let { name: E, nameKeys: D, logo: ee, limits: te, fee: O } = t, k = e, A = S.token(k, "accordion-item"), j = S.id("payment-types-accordion-header", { slug: A }), M = S.id("payment-types-accordion-panel", { slug: A }), N = z(t), P = !!f?.(t), F = N || P, ae = p || P && !N, I = F || p, L = ne === t && (!F || m), oe = o?.(t) ?? !0, R = L && !F && oe, se = Se(t), ce = d?.(t), le = R ? a?.(t) : null, ue = s?.(t) ?? !0, de = _ ? ni(h) : void 0, fe = S.attrs("payment-types-accordion-item", { slug: A }), pe = b ? vi(x, ie.length, "forward", re) : void 0, me = (e) => e.closest("[data-pc-slot=\"payment-types-accordion-item\"]"), B = (e) => {
				let t = me(e);
				t && function(e) {
					typeof window < "u" && S8(e);
				}(t);
			}, he = (t) => {
				if (I) return;
				r?.(e);
				let n = me(t), i = !!(R && n && C8(n));
				(!R || i) && B(t);
			}, ge = c && oe && !I ? /* @__PURE__ */ Q(ra, {
				label: `${R ? "Collapse" : "Expand"} ${se ?? T(D ?? E)}`,
				expanded: R,
				panelId: M,
				onToggle: he
			}) : null, _e = ge ? /* @__PURE__ */ $(go, { children: [ce, ge] }) : ce;
			return /* @__PURE__ */ Q(aa, {
				attributes: fe,
				theme: de,
				selected: L,
				expanded: R,
				expandable: oe,
				unavailable: N,
				disabled: ae,
				headerId: j,
				panelId: M,
				label: se ?? T(D ?? E),
				hoverMode: v,
				animate: b,
				style: pe,
				onToggle: he,
				header: /* @__PURE__ */ Q(c0, {
					selectionId: e,
					domSlug: k,
					name: E,
					presentationPaymentType: t,
					nameKeys: D,
					logo: ee,
					limits: te,
					fee: O,
					listStyle: w.LIST,
					compact: u,
					showMeta: l,
					title: se ?? void 0,
					badges: N ? [{
						id: "unavailable",
						label: C(tr),
						status: {
							tone: "neutral",
							showMarker: !1,
							statusLabel: C(Ce)
						}
					}] : void 0,
					bonusLabel: y,
					hasAvailableBonuses: n > 0,
					isSelected: L,
					showSelectedIndicator: !1,
					isDisabled: ae,
					isUnavailable: N,
					interactive: !1,
					hoverMode: R ? "none" : v,
					themeSlot: "payment-types-accordion-header",
					includeDataTheme: !1,
					actions: _e,
					variant: h,
					appearance: g
				}),
				bodyVisible: ue,
				body: R ? i(t) : void 0,
				footer: le
			}, e);
		}), t, y)
	});
}
// src/utils/amountSelection.ts
var T8 = (e, t) => !e.isValid && (t || e.status !== "empty" && e.status !== "incomplete"), E8 = (e, t, n, r) => {
	let i = Et(e, t, n, r);
	if (i) return r.hasAmountlessAlternative ? `${/[.!?。！？؟]$/u.test(i) ? i : `${i}.`} ${t(r.lockAmount ? "error.amount_locked_amountless_alternative" : "error.amount_amountless_alternative")}` : r.lockAmount ? ee(e, t, n, void 0, r) : i;
}, ex = (e) => typeof e == "number" && Number.isFinite(e) ? e : null, tx = (e, t, n, r = {}) => {
	if (e !== T.PAYOUT || !n) return [];
	let i = ex(n.balance), a = he(e, n);
	if (i === null || a === null) return [];
	let o = Math.max(i - a, 0), s = [];
	if ((r.includeBalanceRows ?? !0) && s.push({
		id: "withdrawable-balance",
		label: "field.withdrawable.label",
		value: {
			value: a,
			currency: t
		}
	}, {
		id: "locked-balance",
		label: "field.locked.label",
		value: {
			value: o,
			currency: t
		}
	}), r.includeRemainingBalance) {
		let e = un(r.amount ?? "") ?? 0;
		s.push({
			id: "remaining-balance",
			label: "field.remaining_balance.label",
			value: {
				value: Math.max(a - _(e, r.adjustments, t), 0),
				currency: t
			}
		});
	}
	return s;
}, nx = ({ uiPaymentConfirmView: e, hasPendingStep: t, hasVisibleInlineContent: n, hasConfirmOnlyContent: r }) => !e && !t && (n || !r) ? {
	action: "submit",
	submitMode: "submit",
	buttonLabel: "pay"
} : {
	action: "confirm",
	submitMode: "prepare",
	buttonLabel: "continue"
};
// src/ui/PaymentTypeSelectionNotice.tsx
function rx() {
	let { paymentTypeSelectionInvalidated: e } = uo(le), { translateKey: t } = ge();
	return e ? /* @__PURE__ */ Q("p", {
		"data-pc-ui": "",
		role: "status",
		className: "p-3 text-sm",
		"data-i18n-key": "payment.selection_changed",
		children: /* @__PURE__ */ Q(W, { children: t("payment.selection_changed") })
	}) : null;
}
export { wg as $, s0 as A, i1 as B, x0 as C, vu as Ct, _0 as D, v0 as E, m1 as F, g_ as G, t1 as H, d1 as I, y_ as J, b_ as K, l1 as L, t0 as M, e0 as N, f0 as O, w1 as P, Cg as Q, u1 as R, ev as S, xu as St, S0 as T, So as Tt, n1 as U, a1 as V, C_ as W, n_ as X, r_ as Y, e_ as Z, f6 as _, gd as _t, T8 as a, wf as at, lv as b, yu as bt, ib as c, xd as ct, E6 as d, Cd as dt, vm as et, T6 as f, bd as ft, y6 as g, rd as gt, b6 as h, md as ht, E8 as i, Tp as it, n0 as j, c0 as k, ab as l, Td as lt, C6 as m, td as mt, nx as n, lm as nt, w8 as o, Cf as ot, w6 as p, cd as pt, __ as q, tx as r, wp as rt, cb as s, af as st, rx as t, hm as tt, rb as u, Sd as ut, f4 as v, ld as vt, b0 as w, lc as wt, cv as x, bu as xt, uv as y, Eu as yt, o1 as z };
