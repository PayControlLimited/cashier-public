/* CASHIER_CORE_CRYPTO_SELECT=0 */
import { CashierLayoutListType as e, CashierMethods as t } from "./types/CashierConfig.js";
import "./defaults-CKeSILoW.js";
import { B as n, Dt as r, Ft as i, H as a, N as o, P as s, St as c, Tt as l, _t as u, bt as d, ct as f, dt as p, ft as m, mt as h, pt as g, rt as _, xt as v, yt as y } from "./purchase-BkVpFFS4.js";
import { $t as b, An as x, Ar as S, Bn as C, C as w, Ci as T, Cr as E, Dn as D, Dr as ee, Dt as te, E as ne, Er as re, F as ie, Fn as O, Fr as ae, Gn as k, Hn as A, Ht as j, I as M, Ir as oe, It as se, Jn as ce, K as N, L as P, Mr as F, N as le, Nn as ue, Nr as I, Ot as de, Pn as fe, Pr as L, Qt as R, Rn as pe, S as me, Sr as he, St as z, T as ge, Ti as _e, Tn as ve, Tr as ye, Tt as be, Ut as xe, Wn as Se, Yt as Ce, _i as we, _n as Te, _r as Ee, a as De, ai as Oe, an as ke, at as Ae, bn as je, bt as Me, c as Ne, di as Pe, et as Fe, fn as Ie, gi as Le, gr as Re, gt as B, hi as ze, hr as Be, ht as Ve, i as He, in as Ue, it as We, jn as Ge, jr as Ke, kn as qe, kr as Je, ln as Ye, lt as Xe, mr as Ze, n as Qe, nt as $e, o as et, ot as tt, pi as nt, pn as rt, pr as it, q as at, qt as ot, rn as st, rt as ct, s as lt, sn as ut, ti as dt, tn as ft, ui as pt, vi as V, vn as mt, vt as ht, wn as gt, wr as _t, xr as vt, xt as H, y as yt, yi as bt, yn as xt, yt as St } from "./usePaymentSelection-Ds52vgSr.js";
import { R as Ct, et as wt, t as Tt } from "./Select-CBMyQb8H.js";
import { t as Et } from "./Markdown-D4Y4sdW7.js";
import { a as Dt, d as Ot, f as U, g as kt, h as At, s as jt } from "./CircularProgress-CwBB5z3G.js";
import { D as Mt, F as Nt, G as Pt, I as Ft, K as It, L as Lt, Ot as Rt, St as zt, W as Bt, Y as Vt, a as Ht, d as Ut, f as Wt, h as Gt, l as Kt, m as qt, o as Jt, p as Yt, q as Xt, xt as Zt, z as Qt } from "./previewScope-rHyWauPo.js";
import { Ai as W, Gn as $t, M as G, S as en, Sr as tn, a as nn, ji as rn, mt as an, t as on, zn as sn } from "./icons-CUFfY5ub.js";
import { c as cn, h as ln, p as un } from "./uiTheme-BN3EqKxM.js";
import { C as dn, E as fn, S as pn, T as mn, _ as hn, a as gn, b as _n, c as vn, d as yn, f as bn, g as xn, h as Sn, l as Cn, m as wn, n as Tn, o as En, p as Dn, r as On, s as kn, t as An, u as jn, w as Mn, x as Nn, y as Pn } from "./PaymentAccordionView-BeMVco8i.js";
import { t as Fn } from "./Input-CCPTsA6Q.js";
import { a as In, c as Ln, d as Rn, i as zn, l as Bn, r as Vn, s as Hn, t as Un, u as Wn } from "./formik-D1rqZXEE.js";
import * as Gn from "react";
import { createContext as Kn, createElement as qn, startTransition as Jn, useCallback as K, useContext as Yn, useEffect as q, useId as Xn, useLayoutEffect as J, useMemo as Y, useReducer as Zn, useRef as X, useState as Z, useSyncExternalStore as Qn } from "react";
import { Fragment as $n, jsx as Q, jsxs as $ } from "react/jsx-runtime";
// ../cashier-core/src/fields/paymentFieldReconciliation.ts
var er = (e, t) => Ke(Be(Ze(he(e, t), t), t), _t(e, t), F(e, t)), tr = (e, t) => {
	let n = t;
	for (let t = 0; t <= e.length; t++) {
		let t = er(e, n);
		if (!t.length) return n;
		n = {
			...n,
			...Object.fromEntries(t.map((e) => [e.fieldId, e.value]))
		};
	}
	throw Error("Cyclic field reconciliation");
}, nr = /* @__PURE__ */ new Set([
	"text",
	"email",
	"tel",
	"number",
	"password",
	"select",
	"checkbox",
	"display",
	"qrcode"
]), rr = /* @__PURE__ */ new Set([
	"pan",
	"expiryDate",
	"csc",
	"token",
	"securityCode"
]), ir = (e) => e?.method === "payin" && e.type === "crypto" && e.service === "select" && !it(e) && (!("hfFields" in e) || e.hfFields === void 0 || Array.isArray(e.hfFields) && e.hfFields.length === 0) && (e.fields ?? []).every((e) => nr.has(e.type ?? "text") && (!e.id || !rr.has(e.id))), ar = (e) => {
	try {
		fetch(e, {
			method: "POST",
			mode: "no-cors",
			keepalive: !0
		}).catch(() => void 0);
	} catch {}
}, or = ({ renderMode: e, hideAmountField: t = !1, lockAmount: n = !1, fields: r }) => e !== "form" || t || n ? !1 : (r ?? []).some((e) => e.id === "amount"), sr = ({ values: e, amountValueOverride: t, initialAmount: n, shouldHideAmountField: r, hasAmountField: i, lockAmount: a = !1 }) => {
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
}, cr = (e, t, n, r) => {
	if (e.some((e) => !/^\d+(?:\.\d+)?$/.test(e))) return null;
	let i = Math.max(...e.map((e) => e.split(".")[1]?.replace(/0+$/, "").length ?? 0)), a = ut(t, n, r);
	return i <= (a?.resolvedOptions().maximumFractionDigits ?? 2) ? a : i > 20 ? null : ut(t, n, {
		...r,
		maximumFractionDigits: i
	});
}, lr = (e, t, n, r) => {
	let i = e.trim(), a = cr([i], t, n, r);
	return Ye(i, a) || `${i} ${t}`.trim();
}, ur = (e, t, n, r, i) => {
	let a = cr([e, t], n, r, i);
	if (e === t) return lr(e, n, r, i);
	if (a instanceof Intl.NumberFormat && typeof a.formatRangeToParts == "function") {
		let n = a.formatRangeToParts(e, t);
		if (n.some((e) => e.source === "startRange") && n.some((e) => e.source === "endRange")) return n.map((e) => e.value).join("");
	}
	return `${lr(e, n, r, i)}–${lr(t, n, r, i)}`;
}, dr = [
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
], fr = (e) => typeof e == "number" && Number.isFinite(e) && e > 0 ? String(Math.trunc(e)) : void 0, pr = (e) => {
	if (!e) return [];
	let t = [], n = /* @__PURE__ */ new Set();
	for (let r of e) {
		let e = r.trim();
		e && !n.has(e) && (n.add(e), t.push(e));
	}
	return t;
}, mr = () => {
	if (typeof navigator > "u") return;
	let { language: e } = navigator;
	return e?.trim() || pr(Array.isArray(navigator.languages) ? navigator.languages : [])[0];
}, hr = () => {
	if (typeof navigator > "u") return;
	let e = pr(Array.isArray(navigator.languages) ? navigator.languages : []);
	if (e.length > 0) return e;
	let { language: t } = navigator, n = t?.trim();
	return n ? [n] : void 0;
}, gr = (e) => typeof e == "number" && Number.isFinite(e) ? String(Math.trunc(e)) : void 0, _r = (e, t) => dr.find(({ width: n, height: r }) => e >= n && t >= r)?.code ?? "05", vr = () => {
	if (typeof window > "u" || typeof navigator > "u") return;
	let { screen: e, innerWidth: t, innerHeight: n } = window, r = t || e.width || 0, i = n || e.height || 0, a = fr(e.colorDepth), o = gr(e.height), s = gr(e.width), c = hr(), l = mr(), u = String((/* @__PURE__ */ new Date()).getTimezoneOffset()), d = {
		browserJavascriptEnabled: !0,
		challengeWindowSize: _r(r, i)
	};
	a && (d.browserColorDepth = a), c?.length && (d.browserAcceptLanguage = c), d.browserJavaEnabled = !1, l && (d.browserLanguage = l), o && (d.browserScreenHeight = o), s && (d.browserScreenWidth = s), u && (d.browserTZ = u);
	let f = navigator.userAgent || void 0;
	return f && (d.browserUserAgent = f), d;
}, yr = () => {
	if (typeof window < "u" && Object.hasOwn(window, "nSureSDK")) try {
		let e = window.nSureSDK?.getDeviceId?.();
		return e instanceof Promise && e.catch(() => void 0), typeof e == "string" && e.trim() !== "" ? e : void 0;
	} catch {
		return;
	}
}, br = 2048, xr = 256, Sr = 65536, Cr = "coinflowDeviceId", wr = new TextEncoder(), Tr = (e) => typeof e == "string" && /^[a-zA-Z0-9_-]{1,128}(?![\s\S])/.test(e) && e !== "prototype" && !Object.hasOwn(Object.prototype, e), Er = /* @__PURE__ */ new Set([
	"pan",
	"expiryDate",
	"csc",
	"securityCode",
	"token",
	"transactionToken",
	"walletToken"
]), Dr = (e, t) => {
	if (Tr(t) && e && typeof e == "object" && !Array.isArray(e)) return Object.getOwnPropertyDescriptor(e, t)?.value;
}, Or = (e, t) => {
	if (typeof e != "string" || e.length > br * 2 || !e.trim()) return !1;
	let n = 0;
	for (let r of e) {
		if (n += 1, n > br) return !1;
		if (t === Cr) {
			let e = r.charCodeAt(0);
			if (e < 32 && e !== 9 || e === 127) return !1;
		}
	}
	return !0;
}, kr = /* @__PURE__ */ RegExp("^(\\d{4})-(\\d{2})-(\\d{2})T(\\d{2}):(\\d{2}):(\\d{2})(?:\\.\\d+)?(?:Z|[+-]\\d{2}:\\d{2})$"), Ar = (e) => {
	if (typeof e != "string" || e.length > 64 || e.trim() !== e) return !1;
	let t = kr.exec(e);
	if (!t) return !1;
	let [, n, r, i, a, o, s] = t.map(Number), c = new Date(Date.UTC(n, r - 1, i));
	return c.getUTCFullYear() === n && c.getUTCMonth() === r - 1 && c.getUTCDate() === i && a < 24 && o < 60 && s < 60 && Date.parse(e) > Date.now();
}, jr = (e, { input: t, hostContext: n }, r) => {
	if (n) {
		try {
			let r = Dr(e, n.key);
			if (r === void 0) return;
			let i = Dr(r, n.valueField);
			if (Or(i, t) && (n.expiresAtField === void 0 || Ar(Dr(r, n.expiresAtField)))) return i;
		} catch {}
		i.warn(r, "[Cashier] Ignored unusable merchant browser risk context");
	}
}, Mr = ({ id: e, input: t, collect: n }) => {
	if (e === "coinflow" && t === Cr && n?.global === "nSureSDK" && n.method === "getDeviceId" && (n.await === !1 || n.await === void 0) && n.path === void 0) {
		let e = yr();
		if (Or(e, t)) return e;
	}
}, Nr = {
	id: "coinflow",
	appliesTo: [{
		type: "card",
		method: "payin"
	}],
	input: Cr,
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
}, Pr = (e, { type: t, method: n, collectors: r, hostRiskContext: a, transportInput: o, debug: s }) => {
	if (!t || !n) return e;
	let c = t.toLowerCase(), l = n.toLowerCase(), u = (Array.isArray(r) ? r : []).filter((e) => Array.isArray(e?.appliesTo) && e.appliesTo.some((e) => e?.type === c && e.method === l));
	if (c === "card" && l === "payin" && !u.some((e) => e.id === Nr.id || e.input === Cr) && u.push(Nr), !u.length) return e;
	let d = e.input;
	if (d !== void 0 && (!d || typeof d != "object" || Array.isArray(d))) return e;
	let f = {
		...e.input,
		...o
	}, p = Object.entries(f), m = xr - p.length;
	if (m <= 0) return e;
	let h = Sr;
	for (let [t, n] of p) if (typeof n != "string" || (h -= wr.encode(t).byteLength + wr.encode(n).byteLength, h <= 0)) return e;
	let g = {}, _ = /* @__PURE__ */ new Set();
	for (let e of u) {
		let t = e.input;
		if (!Tr(t) || Er.has(t) || Object.hasOwn(f, t) || _.has(t)) continue;
		_.add(t);
		let n = wr.encode(t).byteLength;
		if (n >= h) continue;
		let r = jr(a, e, s) ?? Mr(e);
		if (r === void 0) {
			e !== Nr && e.collect && i.warn(s, "[Cashier] Browser risk collector produced no usable signal");
			continue;
		}
		let o = n + wr.encode(r).byteLength;
		if (!(o > h) && (g[t] = r, h -= o, --m, m === 0 || h === 0)) break;
	}
	return Object.keys(g).length ? {
		...e,
		input: {
			...e.input,
			...g
		}
	} : e;
}, Fr = (e, t) => e?.toLowerCase() === "card" && t?.toLowerCase() === "payin", Ir = (e, t) => {
	if (Fr(e, t)) return vr();
}, Lr = (e, t) => {
	if (e) try {
		return JSON.parse(e);
	} catch (e) {
		i.error(t, "[Cashier] Failed to parse override payload", e);
		return;
	}
}, Rr = async (e, t, n) => {
	if (!n) return e;
	let r = await t(I(e.saveAccount));
	return {
		...e,
		...r
	};
}, zr = async (e, t, n) => {
	let { amount: r, merchantRequestId: i, ...a } = e;
	return Vr(e, await Rr(a, t, n));
}, Br = (e) => {
	let { amount: t, merchantRequestId: n, ...r } = e;
	return Vr(e, r);
}, Vr = (e, t) => {
	let { amount: n, merchantRequestId: r } = e, i = { ...t };
	return Object.prototype.hasOwnProperty.call(e, "amount") && (i.amount = n), Object.prototype.hasOwnProperty.call(e, "merchantRequestId") && (i.merchantRequestId = r), i;
}, Hr = (e) => {
	let { values: t, merchantId: n, userId: r, sessionId: i, accountId: a, currency: o, service: s, bonusCode: c, locales: l, extra: d, returnUrl: f, method: p, type: m, debug: h, overrideRaw: g, hasAmountField: _ } = e, { amount: v, merchantRequestId: y, ...b } = t, x = {
		merchantId: n,
		userId: r,
		sessionId: i,
		..._ ? { amount: L(v) } : {},
		accountId: a,
		currency: o,
		service: u(s) ?? void 0,
		input: ae(b)
	}, S = u(c);
	S && (x.bonusCode = S), l?.length && (x.locales = l), d && Object.keys(d).length > 0 && (x.extra = d);
	let C = u(f);
	C && (x.returnUrl = C);
	let w = u(y);
	w && (x.merchantRequestId = w);
	let T = Ir(m, p);
	T && (x.threeds = T);
	let E = Lr(g, h);
	if (E && Object.assign(x, E), _) {
		let e = vt(L(x.amount));
		if (!e.isValid) throw Error("error.presentation_intent_invalid_input");
		x.amount = e.amount;
	} else delete x.amount;
	return x;
};
// ../ui-foundation/src/lib/icons/ChoosePaymentTypeIcon.tsx
function Ur({ className: e, strokeWidth: t = $t }) {
	return /* @__PURE__ */ Q(tn, {
		"data-pc-ui": "",
		size: 20,
		"aria-hidden": "true",
		focusable: "false",
		className: e,
		strokeWidth: t
	});
}
// ../cashier-ui/src/PaymentSelectionList.tsx
function Wr({ children: e, id: t, className: n, rootAttributes: r, contentClassName: i, contentAttributes: a, contentStyle: o, listStyle: s, compact: c, stacked: l = !1, inDrawer: u = !1 }) {
	let d = l || c || s !== "grid";
	return /* @__PURE__ */ Q("div", {
		"data-pc-ui": "",
		...r,
		id: t,
		className: W("pc-geometry", r?.className, n),
		children: /* @__PURE__ */ Q(Rt, {
			...a,
			role: "presentation",
			className: W(u ? "gap-y-[var(--pc-resolved-space-stack-gap,1rem)]" : "gap-y-[var(--pc-resolved-space-stack-gap-compact,0.5rem)]", d ? "grid grid-cols-1" : "grid grid-cols-2 gap-x-[var(--pc-resolved-space-inline-gap,1rem)] @xl:grid-cols-3 @3xl:grid-cols-4", a?.className, i),
			style: o,
			children: e
		})
	});
}
// ../cashier-ui/src/useSelectionPickerPosition.ts
function Gr({ anchor: e, surface: t, boundary: n, enabled: r, reserveInlineSpace: i }) {
	sn(() => {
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
var Kr = "max-h-[min(31rem,var(--drawer-content-max-height))]", qr = "pc-enter-tray-item";
function Jr({ domScope: e, title: t, triggerLabel: n, closeButtonLabel: r, canOpen: i, shouldRender: a, triggerContent: o, children: s, animationStyle: c, animateTrigger: l = !0, actionContent: u, delegateTriggerInteraction: d = !1, isSheetOpen: f, isAdaptiveFloating: p, isAlwaysFloating: m, floatingEnabled: h, floatingPortalTarget: g, drawerPortalContainer: _, isDrawerOpen: v, showOverlay: y, panelId: b, handleClose: x, togglePicker: S, setInlineTriggerNode: C, setFloatingContainer: w, setOverlayContainer: T, triggers: E }) {
	let [D, ee] = Z(null), [te, ne] = Z(null), re = K((e) => {
		ee(e), C(e);
	}, [C]), ie = K((e) => {
		ne(e), w(e);
	}, [w]), O = h && !!g, ae = m && e === "payment-type-picker";
	if (Gr({
		anchor: D,
		surface: te,
		boundary: g,
		enabled: a && O,
		reserveInlineSpace: p
	}), !a) return null;
	let k = {
		close: x,
		isOpen: f,
		panelId: b,
		toggle: S
	}, A = (t) => {
		let { id: r, className: a } = E[t], s = e === "payment-type-picker" || e === "bonus-picker" ? e : void 0, u = s ? cn({ scope: s })["--pc-resolved-item-radius"] : "var(--pc-radius-3xl)";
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
			className: W(a, l && qr, "relative isolate w-full text-start", "transition-colors duration-200", !d && "group", i && !d && "cursor-pointer"),
			onClick: !d && i ? (e) => {
				zt(e, () => {
					e.currentTarget.querySelector(":scope > [data-item-activation]")?.focus({ preventScroll: !0 }), S();
				});
			} : void 0,
			children: [!d && /* @__PURE__ */ Q(Zt, {
				label: n,
				expanded: f,
				controls: b,
				disabled: !i,
				onSelect: S
			}), o(k)]
		});
	}, j = /* @__PURE__ */ Q(pn, {
		isOpen: v,
		onClose: x,
		portalContainer: _,
		overlayClassName: "flex flex-col justify-end",
		contentClassName: W("w-full min-h-0 rounded-t-[var(--pc-radius-2xl)]", Kr),
		title: t,
		closeButtonLabel: r,
		contentRef: T,
		children: s(k)
	});
	return /* @__PURE__ */ $($n, { children: [
		/* @__PURE__ */ Q("div", {
			"data-pc-ui": "",
			ref: re,
			"data-selection-picker-floating": O ? e : void 0,
			"data-payment-type-picker-floating": O && e === "payment-type-picker" ? "true" : void 0,
			className: W("relative mt-0 w-full", O && "z-10"),
			"aria-hidden": y || void 0,
			inert: y || void 0,
			children: /* @__PURE__ */ $("div", {
				"data-pc-ui": "",
				ref: ie,
				"data-slot": O ? `${e}-floating-surface` : void 0,
				"data-pc-scroll-obstruction": O ? "bottom" : void 0,
				className: W("relative w-full", O && "bg-[var(--pc-color-background,var(--pc-resolved-theme-background,var(--pc-resolved-theme-surface)))]", O && !ae && "pbe-[var(--pc-resolved-space-inset,1rem)]"),
				children: [/* @__PURE__ */ Q("div", {
					"data-pc-ui": "",
					"aria-hidden": "true",
					hidden: !O,
					"data-slot": `${e}-floating-fade`,
					"data-pc-bottom-edge-fade": "",
					"data-pc-scroll-obstruction": O ? "bottom" : void 0,
					style: Me,
					className: "pointer-events-none absolute inset-x-0 bottom-full"
				}), /* @__PURE__ */ Q("div", {
					"data-pc-ui": "",
					"data-slot": O ? `${e}-floating-content` : void 0,
					className: O ? H : void 0,
					children: A(O ? "floating" : "inline")
				})]
			})
		}),
		j,
		u
	] });
}
var Yr = {
	form: "quick-payment-form-surface",
	"field-panel": "quick-payment-form-field-panel"
};
function Xr({ children: e, active: t = !0, kind: n, chrome: r = "contained", spacing: i = "default", fieldEdgeSpacing: a = "default", entranceClassName: o, rootAttributes: s = {} }) {
	let c = s["data-slot"] ?? Yr[n], l = t ? s : {}, u = W("pc-geometry pc-ui__payment-form-surface w-full min-w-0", l.className);
	return n === "form" && r === "plain" ? /* @__PURE__ */ Q("div", {
		"data-pc-ui": "",
		"data-slot": t ? c : void 0,
		"data-form-surface": n,
		"data-chrome": r,
		"data-pc-slot": l["data-pc-slot"],
		"data-pc-slug": l["data-pc-slug"],
		"data-pc-part": l["data-pc-part"],
		className: t ? W(u, "overflow-visible") : "contents",
		children: e
	}) : /* @__PURE__ */ Q(Vt, {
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
		className: W(t ? u : "!contents", t && r === "contained" && "[--pc-internal-amount-panel-inset:var(--pc-panel-edge-inset)]", t && r === "plain" && "overflow-visible", n === "form" && "mt-0", o),
		children: e
	});
}
// ../cashier-ui/src/hostedFieldLayout.ts
var Zr = "pan", Qr = "expiryDate", $r = "csc", ei = (e) => e === $r || e === Qr, ti = (e) => typeof e.id == "string" && e.id.trim().length > 0, ni = (e) => {
	let t = (e.type ?? "text").trim().toLowerCase(), n = (e.options ?? []).length > 0;
	return t === "switcher" ? "switcher" : t === "checkbox" ? "toggle" : t === "select" || n ? "select" : "input";
}, ri = (e, t, n) => e === Zr || !ei(e) ? "col-span-2" : t === n ? "col-span-1" : "col-span-2", ii = (e, t, n) => e === Zr || !ei(e) ? 2 : t === n ? 1 : 2, ai = (e) => {
	let t = (e ?? []).filter(ti);
	if (t.length === 0) return 0;
	let n = t.some((e) => e.id === $r), r = t.some((e) => e.id === Qr), i = 0, a = 0;
	for (let e of t) {
		let t = ii(e.id, n, r);
		a + t > 2 && (i += 1, a = 0), a += t, a === 2 && (i += 1, a = 0);
	}
	return a > 0 && (i += 1), i;
}, oi = "relative z-10 grid min-w-0 grid-cols-2 items-start gap-x-2 gap-y-1 p-1", si = "relative z-10 grid min-w-0 grid-cols-2 items-start gap-x-2 gap-y-1 p-[var(--pc-size-input-focus-ring,3px)]", ci = "flex min-h-[calc(var(--pc-size-input-height,2.25rem)-2px)] py-[var(--pc-space-input-padding-y,0.5rem)] w-full min-w-0 items-center", li = "w-0 shrink-0 overflow-hidden text-[length:var(--pc-font-size-input,var(--pc-internal-cashier-input-size-fallback,16px))] leading-[var(--pc-font-line-height-input,20px)]", ui = "[&:first-child]:flex-[1.7_1_10rem] [&:not(:first-child)]:flex-[0.7_1_4.25rem]", di = "h-3.5 rounded-full translate-y-0.5", fi = "box-border flex h-full w-full min-w-0 flex-col overflow-hidden [&_[data-slot=skeleton]]:[background:color-mix(in_srgb,var(--pc-color-input-foreground,var(--pc-color-input-text,var(--pc-resolved-theme-foreground,CanvasText)))_32%,var(--pc-color-input-background,var(--pc-palette-input-background,transparent)))]", pi = "\xA0", mi = () => void 0, hi = (e) => e.label?.trim() || e.id, gi = (e) => e.map((e) => e.id).join("-"), _i = (e) => Array.isArray(e), vi = (e) => Array.isArray(e), yi = (e) => {
	if (_i(e)) {
		let t = e.filter(ti);
		return t.length > 0 ? t : null;
	}
	return ti(e) ? e : null;
}, bi = (e) => (e.options ?? []).map((t, n) => ({
	value: t.value || `${e.id}-${String(n)}`,
	label: t.label || t.value || `Option ${String(n + 1)}`
})), xi = (e, t, n) => {
	let r = ni(e), i = n.state === "error", a;
	i && (a = n.showErrorMessage ? n.errorMessage : pi);
	let o = n.showErrorMessage ? "truncate whitespace-nowrap" : "invisible whitespace-nowrap";
	if (r === "select") return /* @__PURE__ */ Q(Tt, {
		skeleton: !i,
		error: a,
		errorClassName: o,
		label: t,
		reserveMessageSpace: e.reserveMessageSpace === !0,
		children: bi(e).map((e) => /* @__PURE__ */ Q("option", {
			"data-pc-ui": "",
			value: e.value,
			children: e.label
		}, e.value))
	});
	if (r === "switcher") {
		let n = bi(e);
		return /* @__PURE__ */ Q(Mt, {
			skeleton: !i,
			ariaLabel: t,
			value: n[0]?.value ?? e.id,
			onChange: mi,
			options: n.length > 0 ? n : [{
				value: e.id,
				label: t
			}]
		});
	}
	return r === "toggle" ? /* @__PURE__ */ Q(Lt, {
		skeleton: !i,
		error: a,
		errorClassName: o,
		label: t,
		reserveMessageSpace: e.reserveMessageSpace === !0
	}) : /* @__PURE__ */ Q(Fn, {
		skeleton: !i,
		error: a,
		errorClassName: o,
		label: t,
		placeholder: e.placeholder,
		reserveMessageSpace: e.reserveMessageSpace === !0
	});
}, Si = (e, t) => {
	let n = hi(e), r = ri(e.id, t.hasCscField, t.hasExpiryField);
	return /* @__PURE__ */ Q("div", {
		"data-pc-ui": "",
		"data-slot": "hosted-fields-layout-skeleton-item",
		"data-field-id": e.id,
		className: W("flex w-full min-w-0 flex-col whitespace-nowrap overflow-hidden", r),
		children: xi(e, n, t)
	}, e.id);
}, Ci = (e) => {
	switch (e.id) {
		case "expiryDate": return "w-3/5";
		case "csc": return "w-1/2";
		default: return "w-4/5";
	}
}, wi = (e) => /* @__PURE__ */ $("div", {
	"data-pc-ui": "",
	"data-slot": "hosted-fields-grouped-skeleton-control",
	"data-field-id": e.id,
	className: ci,
	children: [/* @__PURE__ */ Q("span", {
		"data-pc-ui": "",
		className: li,
		"aria-hidden": !0,
		children: "​"
	}), /* @__PURE__ */ Q(Ct, { className: W(di, Ci(e)) })]
}, e.id), Ti = (e, t) => /* @__PURE__ */ Q(Fn, {
	error: t ?? pi,
	label: hi(e),
	placeholder: e.placeholder
}, e.id);
function Ei({ fields: e, className: t, state: n = "loading", errorMessage: r }) {
	let i = n === "error", a = e.map(yi).filter((e) => e !== null), o = a.flatMap((e) => vi(e) ? e : [e]), s = a.some((e) => vi(e) && e.length > 1), c = o.some((e) => e.id === "csc"), l = o.some((e) => e.id === "expiryDate"), u = i ? o[0]?.id : void 0;
	return /* @__PURE__ */ Q("div", {
		"data-pc-ui": "",
		"aria-hidden": !i || void 0,
		"aria-label": i ? r : void 0,
		"data-slot": "hosted-fields-layout-skeleton",
		"data-state": n,
		role: i ? "alert" : void 0,
		className: W(fi, t),
		children: /* @__PURE__ */ Q("div", {
			"data-pc-ui": "",
			"aria-hidden": i ? !0 : void 0,
			inert: i ? !0 : void 0,
			className: s ? si : oi,
			children: a.map((e) => {
				if (vi(e)) {
					let t = e[0];
					if (e.length === 1) return Si(t, {
						state: n,
						hasCscField: c,
						hasExpiryField: l,
						errorMessage: t.id === u ? r : void 0,
						showErrorMessage: t.id === u
					});
					let a = hi(t), o = gi(e);
					return /* @__PURE__ */ Q("div", {
						"data-pc-ui": "",
						"data-slot": "hosted-fields-layout-skeleton-item",
						"data-field-group-id": o,
						className: "col-span-2 flex w-full min-w-0 flex-col overflow-hidden whitespace-nowrap",
						children: /* @__PURE__ */ Q(Qt, {
							error: t.id === u ? r : void 0,
							errorClassName: "truncate whitespace-nowrap",
							label: a,
							itemClassName: ui,
							reserveMessageSpace: !0,
							children: i ? e.map((e) => Ti(e, r)) : e.map(wi)
						})
					}, o);
				}
				return Si(e, {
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
var Di = "sticky left-0 right-0 top-0 z-20 flex-shrink-0 w-full", Oi = "relative z-20 w-full", ki = "sticky bottom-0 z-40 h-0 overflow-visible", Ai = "-translate-y-full", ji = (e) => W("grid", Dt, e === "top" && "justify-center @lg:justify-start"), Mi = (e) => e === "top" ? "pc-geometry" : W("pc-geometry pbs-[var(--pc-internal-navigation-rail-start-inset,var(--pc-resolved-space-inset-compact,0.5rem))]", jt), Ni = (e) => H, Pi = (e, t) => ({ gridTemplateColumns: "repeat(" + t.toString() + ", minmax(0, 1fr))" }), Fi = (e) => "flex w-full justify-center";
function Ii({ placement: e, items: t, showFade: n = !0, reserveSpace: r = !0, attributes: i = Dn }) {
	let a = t.length, o = X(null), [s, c] = Z(0);
	J(() => {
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
	let l = Pi(e, a), u = Fi(e), d = ji(e), f = e === "top" ? Di : Oi, p = Mi(e), m = Ni(e), h = i("navigation-rail-wrapper"), g = i("navigation-rail-inner");
	if (a === 0) return null;
	let _ = i(`navigation-rail-grid-${e}`), v = /* @__PURE__ */ Q("div", {
		"data-pc-ui": "",
		id: i(`navigation-rail-grid-${e}`).id,
		..._,
		className: W(_.className, d),
		style: l,
		children: t.map((e) => {
			let t = e.key, n = e.slug, r = i("navigation-item", { slug: n });
			return /* @__PURE__ */ Q("div", {
				"data-pc-ui": "",
				id: i("navigation-item", { slug: n }).id,
				...r,
				className: W(r.className, u),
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
			className: W(t.className, f),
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
				className: ki,
				children: /* @__PURE__ */ $("div", {
					"data-pc-ui": "",
					ref: o,
					"data-slot": "navigation-rail-bottom-surface",
					"data-pc-scroll-obstruction": "bottom",
					className: W("pointer-events-none relative w-full bg-[var(--pc-color-background,var(--pc-resolved-theme-background,var(--pc-resolved-theme-surface)))]", "in-[[role=alertdialog]]:bg-transparent", n && "before:absolute before:inset-x-0 before:-top-px before:h-px before:bg-inherit", Ai),
					children: [n && /* @__PURE__ */ Q("div", {
						"data-pc-ui": "",
						"aria-hidden": "true",
						"data-slot": "navigation-rail-bottom-fade",
						"data-pc-bottom-edge-fade": "",
						"data-pc-scroll-obstruction": "bottom",
						style: Me,
						className: "pointer-events-none absolute inset-x-0 bottom-full"
					}), /* @__PURE__ */ Q("div", {
						"data-pc-ui": "",
						className: "pointer-events-auto",
						children: /* @__PURE__ */ Q("div", {
							"data-pc-ui": "",
							...h,
							className: W(h.className, p),
							children: /* @__PURE__ */ Q("div", {
								"data-pc-ui": "",
								...g,
								className: W(g.className, m),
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
		className: W(y.className, f),
		children: /* @__PURE__ */ Q("div", {
			"data-pc-ui": "",
			...h,
			className: W(h.className, p),
			children: /* @__PURE__ */ Q("div", {
				"data-pc-ui": "",
				...g,
				className: W(g.className, m),
				children: v
			})
		})
	});
}
// ../cashier-ui/src/AdaptiveControlsInlineView.tsx
function Li({ domScope: e, items: t, enabled: n, fallbackActive: r, adaptive: i = !0, containerRef: a, rootAttributes: o }) {
	return !n || !t.length ? null : /* @__PURE__ */ $("div", {
		"data-pc-ui": "",
		...o,
		ref: a,
		"data-slot": `${e}-adaptive-controls-inline`,
		"data-adaptive-stuck": r || void 0,
		"data-pc-scroll-obstruction": r ? "bottom" : void 0,
		className: W(o?.className, "pc-geometry relative mbs-[var(--pc-resolved-space-stack-gap,0.75rem)] w-full", i && "sticky bottom-4 z-40 bg-[var(--pc-color-background,var(--pc-resolved-theme-background,var(--pc-resolved-theme-surface)))]"),
		children: [i && r && /* @__PURE__ */ Q("div", {
			"data-pc-ui": "",
			"aria-hidden": "true",
			"data-slot": "adaptive-controls-fade",
			className: "pointer-events-none absolute inset-x-0 bottom-full",
			style: Me
		}), /* @__PURE__ */ Q("div", {
			"data-pc-ui": "",
			"data-slot": `${e}-adaptive-controls-grid`,
			className: W("grid", Dt),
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
var Ri = /* @__PURE__ */ new Set([
	"auto",
	"scroll",
	"overlay"
]), zi = (e) => {
	let t = window.getComputedStyle(e);
	return Ri.has(t.overflowY) || Ri.has(t.overflow);
}, Bi = (e, t) => {
	let n = e.parentElement;
	for (; n && n !== t;) {
		if (zi(n)) return n;
		n = n.parentElement;
	}
	return t;
}, Vi = (e) => e ? e.getBoundingClientRect() : {
	top: 0,
	right: window.innerWidth,
	bottom: window.innerHeight,
	left: 0
}, Hi = (e) => {
	let t = window.getComputedStyle(e);
	return t.display !== "none" && t.visibility !== "hidden" && Number(t.opacity) !== 0;
}, Ui = (e, t) => {
	let n = Vi(e), r = t.ownerDocument, i = Array.from(r.querySelectorAll("[data-pc-scroll-obstruction=\"bottom\"]")), a = null;
	return i.forEach((e) => {
		if (e === t || e.contains(t) || t.contains(e) || !Hi(e)) return;
		let r = e.getBoundingClientRect(), i = r.left < n.right && r.right > n.left, o = r.top < n.bottom && r.bottom > n.top;
		r.height <= 0 || r.width <= 0 || !i || !o || (a = a === null ? r.top : Math.min(a, r.top));
	}), a;
}, Wi = (e, t, n = 0) => {
	let r = e.getBoundingClientRect(), i = Vi(t), a = Ui(t, e), o = a === null ? i.bottom : Math.min(i.bottom, a), s = Math.max(i.top, o - n);
	return r.top >= i.top && r.left >= i.left && r.bottom <= s && r.right <= i.right;
}, Gi = (e) => Math.max(0, e.scrollHeight - e.clientHeight), Ki = (e, t) => {
	let n = /* @__PURE__ */ new Set([e, t]), r = e.parentElement;
	for (; r && r !== t;) n.add(r), r = r.parentElement;
	return Array.from(n);
}, qi = (e, t) => {
	let n = e.getBoundingClientRect(), r = Vi(t);
	return n.width > 0 && n.height > 0 && r.right > r.left && r.bottom > r.top;
}, Ji = (e, t, n = 0, r = !0) => !Wi(e, t, n + (r ? Gi(e) : 0)), Yi = (e, t, n, r, i) => {
	let a = Ji(t, n, r, i);
	return qi(t, n) ? a : !e.isIntersecting || e.intersectionRatio < 1 || a;
}, Xi = ({ contentNode: e, enabled: t, target: n, bottomMarginPx: r = 0, measureContentOverflow: i = !0, onFallbackActiveChange: a }) => {
	let [o, s] = Z(!1), c = X(!0), l = X(null), u = X(a), d = n !== null, f = n && e ? Bi(n, e) : null, p = t && d && f !== null, m = p && typeof IntersectionObserver > "u", h = p && qi(n, f) ? Ji(n, f, r, i) : null, g = m || p && (h ?? o);
	J(() => {
		u.current = a;
	}, [a]), J(() => {
		l.current !== g && (l.current = g, u.current?.(g));
	}, [g]), q(() => (c.current = !0, () => {
		c.current = !1;
	}), []);
	let _ = K(() => {
		if (!p || m || !c.current || !qi(n, f)) return;
		let e = Ji(n, f, r, i);
		s((t) => t === e ? t : e);
	}, [
		f,
		r,
		p,
		m,
		i,
		n
	]);
	return J(() => {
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
	]), q(() => {
		if (!p || m) return;
		let e = new IntersectionObserver(([e]) => {
			s(Yi(e, n, f, r, i));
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
	]), q(() => {
		if (!p || m) return;
		window.addEventListener("resize", _), f.addEventListener("scroll", _, { passive: !0 });
		let e = typeof ResizeObserver > "u" ? null : new ResizeObserver(_);
		return Ki(n, f).forEach((t) => {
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
function Zi({ content: e }) {
	return e ? /* @__PURE__ */ Q(Et, {
		content: e,
		className: "text-[var(--pc-color-foreground-muted)]"
	}) : null;
}
// src/components/PaymentNotificationSection.tsx
var Qi = (e) => ({
	info: "info",
	warning: "warning",
	positive: "success",
	negative: "danger"
})[e], $i = (e) => e?.orientation === "top", ea = "mbe-[var(--pc-resolved-space-stack-gap-compact,0.5rem)] flex flex-col gap-[var(--pc-resolved-space-stack-gap-compact,0.5rem)]", ta = "mbs-[var(--pc-resolved-space-stack-gap,0.75rem)] flex flex-col gap-[var(--pc-resolved-space-stack-gap-compact,0.5rem)]";
function na({ notification: e, resolvedContent: t, role: n, translateKeys: r, tone: i = "status" }) {
	let a = St(), o = u(t ?? r(e.keys ?? e.key));
	if (!o) return null;
	let s = i === "status" ? Qi(e.type) : void 0, c = t ?? fe({ value: o }, e.params).value;
	return /* @__PURE__ */ Q(Ht, {
		message: c,
		variant: s,
		role: n,
		rootAttributes: a.attrs("payment-notification-section", { slug: e.type })
	});
}
// ../ui/src/lib/layout/stickyBoundary.ts
var ra = /* @__PURE__ */ new Set([
	"auto",
	"overlay",
	"scroll"
]), ia = (e) => ra.has(e.overflowY) || ra.has(e.overflow), aa = (e) => {
	let t = e.parentElement;
	for (; t;) {
		if (ia(window.getComputedStyle(t))) return t;
		t = t.parentElement;
	}
	return null;
};
// ../ui/src/lib/theme/resolveColourModeValue.ts
function oa(e, t, n) {
	if (!e.includes("light-dark(") && !(n && /\b(?:Canvas(?:Text)?|currentColor)\b/i.test(e))) return e;
	let r = Gt(e, { context: "value" });
	return Yt(r, { leave(e) {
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
			value: a.map((e) => qt(e)).join(" ")
		});
	} }), qt(r);
}
// src/components/PaymentSummaryDetails.tsx
function sa({ summaryFields: e, amountDisplay: t, children: n, merchantElements: r = !1, onlyMerchantElements: i = !1, presentationSlot: a = !1, ...o }) {
	let s = Yn(Fe), { hasPendingInitialSurface: c } = ct(), l = r && s.hasContent && !c, u = St(), { resolveTextKey: d } = be(), { formatSummaryValue: f } = Xe(), p = Ie(e, d, f).map((e) => e.id === "amount" && t !== void 0 ? {
		...e,
		value: t
	} : e), m = p.map(({ id: n, label: r, value: i }, a) => {
		let o = n === "amount" && s.orderPricing && (t === void 0 || t === s.orderPricing.current.display) && rt(e[a].value, s.orderPricing.current) ? s.orderPricing : void 0;
		return {
			id: n,
			label: r.value,
			value: o ? /* @__PURE__ */ Q(tt, {
				price: o,
				showAdvertisedDiscount: !1
			}) : i
		};
	});
	return i && !l ? null : /* @__PURE__ */ $(bn, {
		...o,
		summaryFields: m,
		attributes: u.attrs,
		renderDetails: a ? (e) => /* @__PURE__ */ Q(N, {
			id: "summaryDetails",
			model: { fields: p },
			actions: at,
			children: e
		}) : void 0,
		children: [
			n,
			s.selectedOffer && /* @__PURE__ */ Q("div", {
				"data-pc-ui": "",
				"data-pc-selected-offer": s.selectedOffer.id,
				children: /* @__PURE__ */ Q(Ae, {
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
function ca(e) {
	return e[e.length - 1];
}
function la(e, t) {
	return typeof e == "function" ? e(t) : e;
}
var ua = Object.prototype.hasOwnProperty;
function da(e) {
	for (let t in e) if (ua.call(e, t)) return !0;
	return !1;
}
var fa = () => Object.create(null), pa = (e, t) => ma(e, t, !0);
function ma(e, t, n, r = 0) {
	if (e === t) return e;
	if (r++ > 500) return t;
	let i = Array.isArray(e) && Array.isArray(t);
	if (!i && !(ha(e) && ha(t))) return t;
	let a = Object.keys(e), o = a.length, s = Object.keys(t), c = s.length;
	if (i ? o !== e.length || c !== t.length || o && ca(a) !== `${o - 1}` || c && ca(s) !== `${c - 1}` : o !== Object.getOwnPropertyNames(e).length || c !== Object.getOwnPropertyNames(t).length || Object.getOwnPropertySymbols(t).length) return t;
	let l = 0, u, d, f;
	if (i) {
		for (; l < c && (f = l, d = e[f], u = t[f], u = d === u ? d : typeof d == "object" ? ma(d, u, n, r) : u, u === d); l++);
		if (l === c && o === c) return e;
	} else {
		let i = o === c, p = !0;
		for (; l < c; l++) {
			f = s[l], d = e[f];
			let o = t[f];
			u = d === o ? d : typeof d == "object" ? ma(d, o, n, r) : o, i &&= u === d && (a[l] === f || ua.call(e, f)), p &&= Object.is(u, o), a[l] = u;
		}
		if (i) return Object.getOwnPropertySymbols(e).length ? t : e;
		if (p) return t;
	}
	let p = i ? s.fill(0) : n ? fa() : {};
	for (let o = 0; o < c; o++) f = i ? o : s[o], i ? (d = e[f], o > l && (u = t[f], u = d === u ? d : typeof d == "object" ? ma(d, u, n, r) : u), p[f] = o < l ? d : u) : p[f] = a[o];
	return p;
}
function ha(e) {
	return !e || typeof e != "object" ? !1 : (Object.getPrototypeOf(e)?.constructor ?? Object) === Object;
}
function ga(e, t, n, r) {
	if (e === t) return !0;
	if (Array.isArray(e) && Array.isArray(t)) {
		if (e.length !== t.length) return !1;
		for (let i = 0, a = e.length; i < a; i++) {
			let a = e[i], o = t[i];
			if (a !== o && !ga(a, o, n, r)) return !1;
		}
		return !0;
	}
	if (ha(e) && ha(t)) {
		if (n) {
			for (let i in t) if ((r || t[i] !== void 0) && !ga(e[i], t[i], n, r)) return !1;
			return !0;
		}
		let i = 0;
		if (r) i = Object.keys(e).length;
		else for (let t in e) e[t] !== void 0 && i++;
		for (let a in t) if ((r || t[a] !== void 0) && (i-- === 0 || !ga(e[a], t[a], n, r))) return !1;
		return i === 0;
	}
	return !1;
}
function _a(e) {
	return typeof e?.message == "string" ? e.message.startsWith("Failed to fetch dynamically imported module") || e.message.startsWith("error loading dynamically imported module") || e.message.startsWith("Importing a module script failed") : !1;
}
function va(e, t) {
	for (let n = e.length - 1; n >= 0; n--) {
		let r = e[n];
		if (t(r)) return r;
	}
}
var ya = /[\x00-\x1f\x7f"<>`{}]/g;
function ba(e) {
	return e.replace(ya, (e) => "%" + e.charCodeAt(0).toString(16).toUpperCase().padStart(2, "0"));
}
function xa(e) {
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
	return ba(t);
}
var Sa = [
	"http:",
	"https:",
	"mailto:",
	"tel:"
];
function Ca(e) {
	if (e[0] !== "/" && e.includes(":")) return /^[\x00-\x20]*([a-z][a-z\d+.\t\n\r-]*:)/i.exec(e)?.[1]?.replace(/[\t\n\r]/g, "").toLowerCase();
}
var wa = /^[\x00-\x20]*[\\/][\t\n\r]*[\\/]/;
function Ta(e, t) {
	if (!e) return !1;
	if (wa.test(e)) return !0;
	let n = Ca(e);
	return n ? !t.has(n) : !1;
}
function Ea(e) {
	if (!e) return e;
	let t = e;
	if (/[%\\\x00-\x1f\x7f]/.test(e)) {
		let n = /%25|%5C/gi, r = 0, i;
		for (t = ""; (i = n.exec(e)) !== null;) t += xa(e.slice(r, i.index)) + i[0], r = n.lastIndex;
		t += xa(r ? e.slice(r) : e);
	}
	return t;
}
function Da(e) {
	return /[\s\u0080-\uFFFF]/.test(e) ? e.replace(/\s|[^\u0000-\u007F]/gu, encodeURIComponent) : e;
}
function Oa(e, t) {
	if (e === t) return !0;
	if (e.length !== t.length) return !1;
	for (let n = 0; n < e.length; n++) if (e[n] !== t[n]) return !1;
	return !0;
}
// ../../node_modules/@tanstack/router-core/dist/esm/invariant.js
function ka() {
	throw Error("Invariant failed");
}
// ../../node_modules/@tanstack/router-core/dist/esm/path.js
function Aa(e) {
	return e.replace(/\/{2,}/g, "/");
}
function ja(e) {
	return e === "/" ? e : e.replace(/^\/+/, "");
}
function Ma(e) {
	let t = e.length;
	return t > 1 && e[t - 1] === "/" ? e.replace(/\/+$/, "") : e;
}
function Na(e) {
	return Ma(ja(e));
}
function Pa(e, t) {
	return e?.endsWith("/") && e !== "/" && e !== `${t}/` ? e.slice(0, -1) : e;
}
function Fa(e, t, n = "never", r) {
	if (t.includes("//") && (t = Aa(t)), t.startsWith("/")) return t.length === 1 || n === "preserve" ? t : n === "always" ? t.endsWith("/") ? t : `${t}/` : t.endsWith("/") ? t.slice(0, -1) : t;
	let i = t === ".", a;
	if (r) {
		a = i ? e : e + "\0" + t;
		let n = r.get(a);
		if (n) return n;
	}
	let o;
	if (i) o = e.split("/");
	else {
		for (e.includes("//") && (e = Aa(e)), o = e.split("/"); o.length > 1 && ca(o) === "";) o.pop();
		let n = t.split("/");
		for (let e = 0, t = n.length; e < t; e++) {
			let r = n[e];
			r === "" ? e ? e === t - 1 && o.push(r) : o = [r] : r === ".." ? o.length > 1 ? o.pop() : o = [""] : r === "." || o.push(r);
		}
	}
	o.length > 1 && (ca(o) === "" ? n === "never" && o.pop() : n === "always" && o.push(""));
	let s = o.join("/"), c = (i ? Aa(s) : s) || "/";
	return a && r && r.set(a, c), c;
}
function Ia(e) {
	let t = new Map(e.map((e) => [encodeURIComponent(e), e])), n = new RegExp([...t.keys()].join("|").replace(/[.*()]/g, "\\$&"), "g");
	return (e) => e.replace(n, (e) => t.get(e) ?? e);
}
function La(e) {
	return e == null || e === "";
}
function Ra(e, t, n) {
	if (typeof t != "string") return "" + (t ?? void 0);
	let r = e === "_splat";
	if (r && (!t || /^[a-zA-Z0-9\-._~!/]*$/.test(t))) return t;
	let i = encodeURIComponent(t);
	return r && (i = i.replaceAll("%2F", "/")), n ? n(i) : i;
}
function za(e, t, n, r, i) {
	let a = e.endsWith("/") ? "/" : "", o = "";
	for (let e of t) {
		if (typeof e == "string") {
			o += e;
			continue;
		}
		let [t, s, c, l] = e, u = t === 2, d = u && l !== void 0 ? l + a : l, f = n[s];
		if (t !== 3 || f != null) {
			if (i && (i[s] = f, u && (i["*"] = f)), u && La(f)) {
				if (c === "/" && !d) continue;
				f = "";
			}
			o += c + Ra(s, f, r) + (d || "");
		}
	}
	return o + a || "/";
}
// ../../node_modules/@tanstack/router-core/dist/esm/not-found.js
function Ba(e) {
	return e?.isNotFound === !0;
}
// ../../node_modules/@tanstack/router-core/dist/esm/scroll-restoration.js
function Va() {
	try {
		return sessionStorage;
	} catch {
		return;
	}
}
var Ha = "tsr-scroll-restoration-v1_3", Ua = Va();
function Wa() {
	try {
		return JSON.parse(Ua?.getItem("tsr-scroll-restoration-v1_3") || "{}");
	} catch {
		return {};
	}
}
var Ga = /* @__PURE__ */ Wa(), Ka = "data-scroll-restoration-id", qa = (e) => e.state.__TSR_key || e.href;
function Ja(e) {
	let t = e.getAttribute(Ka);
	if (t) return `[${Ka}="${t}"]`;
	let n = "", r = e, i;
	for (; i = r.parentNode;) {
		let e = 1, t = r;
		for (; t = t.previousElementSibling;) e++;
		let a = `${r.localName}:nth-child(${e})`;
		n = n ? `${a} > ${n}` : a, r = i;
	}
	return n;
}
var Ya = !1, Xa = "window";
function Za(e) {
	try {
		return typeof e == "function" ? e() : document.querySelector(e);
	} catch {}
}
function Qa(e) {
	let t = /* @__PURE__ */ new Set();
	for (let n of e) {
		if (n === Xa) continue;
		let e = Za(n);
		e && t.add(e);
	}
	return t;
}
function $a(e, t) {
	let n = t ?? e.options.scrollRestoration, r = e._scroll;
	n && (r.e = !0);
	let i = e.options.getScrollRestorationKey || qa, a = /* @__PURE__ */ new Set(), o = (e) => {
		let t = Ga[e] ||= {};
		for (let e of a) e === document ? t[Xa] = {
			scrollX,
			scrollY
		} : e.isConnected && (t[Ja(e)] = {
			scrollX: e.scrollLeft,
			scrollY: e.scrollTop
		});
	};
	n && !r.s && (r.s = !0, Ya = !1, history.scrollRestoration = "manual", document.addEventListener("scroll", (e) => {
		Ya || a.add(e.target);
	}, !0), e.subscribe("onBeforeLoad", (e) => {
		e.fromLocation && o(i(e.fromLocation)), a.clear();
	}), addEventListener("pagehide", () => {
		history.scrollRestoration = "auto", o(i(e.stores.resolvedLocation.get() ?? e.stores.location.get()));
		try {
			Ua?.setItem(Ha, JSON.stringify(Ga));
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
			let e = Ga[d];
			if (e) {
				let t = Ga[u];
				for (let n in e) {
					if (n === Xa) {
						if (s) continue;
					} else {
						let e = Za(n);
						if (!e || s && o && (l ??= Qa(o), l.has(e))) continue;
					}
					t ||= Ga[u] = {}, t[n] ??= e[n];
				}
			}
		}
		Ya = !0;
		try {
			let e = t.toLocation.hash, i = t.toLocation.state.__hashScrollIntoViewOptions ?? !0, a = !1;
			if (s) {
				!e && o && (l ??= Qa(o));
				let t = e && i && c, s = r.e ? Ga[u] : void 0;
				if (s) for (let e in s) {
					let { scrollX: r, scrollY: i } = s[e];
					if (e === Xa) {
						if (t) continue;
						scrollTo({
							top: i,
							left: r,
							behavior: n
						}), a = !0;
					} else {
						let t = Za(e);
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
			Ya = !1;
		}
	}));
}
// ../../node_modules/@tanstack/router-core/dist/esm/qss.js
function eo(e, t = String) {
	let n;
	for (let r in e) {
		let i = e[r];
		i !== void 0 && (n ||= new URLSearchParams()).set(r, t(i));
	}
	return n ? n.toString() : "";
}
function to(e) {
	return e ? e === "false" ? !1 : e === "true" ? !0 : e * 0 == 0 && +e + "" === e ? +e : e : "";
}
function no(e) {
	let t = new URLSearchParams(e), n = Object.create(null);
	for (let [e, r] of t.entries()) {
		let t = n[e];
		t == null ? n[e] = to(r) : Array.isArray(t) ? t.push(to(r)) : n[e] = [t, to(r)];
	}
	return n;
}
// ../../node_modules/@tanstack/router-core/dist/esm/searchParams.js
var ro = /^(?:\s|["[{\d-]|fa|nu|tr)/, io = oo(JSON.parse), ao = so(JSON.stringify, JSON.parse);
function oo(e) {
	let t = e === JSON.parse;
	return (n) => {
		n[0] === "?" && (n = n.slice(1));
		let r = no(n);
		for (let n in r) {
			let i = r[n];
			if (typeof i == "string") {
				if (t && !ro.test(i)) continue;
				try {
					r[n] = e(i);
				} catch {}
			}
		}
		return r;
	};
}
function so(e, t) {
	let n = t === JSON.parse;
	function r(r) {
		if (r && typeof r == "object") try {
			return e(r);
		} catch {}
		else if (t && typeof r == "string") {
			if (n && !ro.test(r)) return r;
			try {
				return t(r), e(r);
			} catch {}
		}
		return r;
	}
	return (e) => {
		let t = eo(e, r);
		return t ? `?${t}` : "";
	};
}
// ../../node_modules/@tanstack/router-core/dist/esm/root.js
var co = "__root__";
// ../../node_modules/@tanstack/router-core/dist/esm/redirect.js
function lo(e) {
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
function uo(e) {
	return e instanceof Response && !!e.options;
}
// ../../node_modules/@tanstack/router-core/dist/esm/sieve-cache.js
function fo(e) {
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
var po = 4, mo = 5;
function ho(e) {
	let t = e.names;
	if (t) return t;
	let n = [];
	for (let t of e) typeof t != "string" && n.push(t[1]);
	return e.names = n;
}
function go(e, t, n) {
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
function _o(e, t, n, r, i, a) {
	let o = n, s = t.fullPath ?? t.from, c = t.options, l = s.length, u = s.endsWith("/") ? l - 1 : l, d = c?.caseSensitive ?? e, f = c?.params?.parse ?? c?.parseParams, p, m = a ? n - 1 : 0;
	if (!r || s.includes("$")) {
		p = a?.slice() ?? [];
		let e = ca(p);
		e && typeof e != "string" && e[0] === 2 && (p[p.length - 1] = [
			e[0],
			e[1],
			e[2],
			e[3] === void 0 ? void 0 : e[3] + s.substring(n - (s[n - 2] === "/" ? 2 : 1), u)
		], m = l);
	}
	for (; o < l;) {
		let e = o, t = s.indexOf("/", e), n = t === -1 ? l : t, a = go(s, e, n);
		o = n + 1;
		let c;
		if (typeof a == "string") {
			if (!r) continue;
			let e = a, t;
			d ? t = r.static ??= /* @__PURE__ */ new Map() : (e = a.toLowerCase(), t = r.staticInsensitive ??= /* @__PURE__ */ new Map());
			let n = t.get(e);
			if (n) c = n;
			else {
				let n = yo(r);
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
				let e = yo(r, t, _, h, g);
				c = e, v.push(e), v.length === 2 && i?.push(v);
			}
		}
		r = c;
	}
	p && m < u && p.push(s.slice(m, u));
	let h = p?.slice();
	if (!r) return h;
	if (f && t.children && !t.isRoot && t.id && t.id.charCodeAt(t.id.lastIndexOf("/") + 1) === 95) {
		let e = yo(r, mo);
		(r.pathless ??= []).push(e), r = e;
	}
	let g = (t.path || !t.children) && !t.isRoot;
	if (g && u < l) {
		let e = yo(r, po);
		r.index = e, r = e;
	}
	return r.parse = f ?? null, r.priority = c?.params?.priority ?? 0, r.route || (r.data = h, g && (r.route = t)), [
		r,
		o,
		h
	];
}
function vo(e, t) {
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
function yo(e, t = 0, n, r, i) {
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
function bo(e, t) {
	let n = yo(), r = [];
	function i(e, t, n, a) {
		let [o, s, c] = _o(!1, e, t, n, r, a);
		if (e.children) for (let t of e.children) i(t, s, o, c);
	}
	for (let t of e) i(t, 1, n);
	for (let e of r) e.sort(vo);
	t.masksTree = n, t.flatCache = fo(1e3);
}
function xo(e, t) {
	e ||= "/";
	let n = t.flatCache.get(e);
	if (n !== void 0) return n;
	let r = To(e, t.masksTree);
	return t.flatCache.set(e, r), r;
}
function So(e, t, n, r, i) {
	e ||= "/", r ||= "/";
	let a = t ? `case\0${e}` : e, o = i.singleCache.get(a);
	return o || (o = yo(), _o(t, { from: e }, 1, o), i.singleCache.set(a, o)), To(r, o, n);
}
function Co(e, t, n = !1) {
	let r = n ? e : `nofuzz\0${e}`, i = t.matchCache.get(r);
	if (i !== void 0) return i;
	e ||= "/";
	let a;
	try {
		a = To(e, t.segmentTree, n);
	} catch (e) {
		if (e instanceof URIError) a = null;
		else throw e;
	}
	return a && (a.branch = Do(a.route)), t.matchCache.set(r, a), a;
}
function wo(e, t = !1) {
	let n = yo(), r = [], i = {}, a = {}, o = 0;
	function s(e, n, c, l) {
		if (e.init(o), e.id in i) {
			if (process.env.NODE_ENV !== "production") throw Error(`Invariant failed: Duplicate routes found with id: ${String(e.id)}`);
			ka();
		}
		if (i[e.id] = e, o !== 0 && e.path) {
			let t = Ma(e.fullPath);
			(!a[t] || e.fullPath.endsWith("/")) && (a[t] = e);
		}
		o++;
		let [u, d, f] = _o(t, e, n, c, r, l);
		if (e._interpolation = f, e.children) for (let t of e.children) s(t, d, u, f);
	}
	s(e, 1, n);
	for (let e of r) e.sort(vo);
	return {
		processedTree: {
			segmentTree: n,
			singleCache: fo(1e3),
			matchCache: fo(1e3),
			flatCache: null,
			masksTree: null
		},
		routesById: i,
		routesByPath: a
	};
}
function To(e, t, n = !1) {
	let r = e.split("/"), i = ko(e, r, t, n);
	if (!i) return null;
	let [a] = Eo(e, r, i);
	return {
		route: i.node.route,
		rawParams: a
	};
}
function Eo(e, t, n) {
	let r = Oo(n.node), i = n.node.data && ho(n.node.data), a = Object.create(null), o = n.extract?.part ?? 0, s = n.extract?.node ?? 0, c = n.extract?.path ?? 0, l = n.extract?.param ?? 0;
	for (; s < r.length; o++, s++, c++) {
		let u = r[s];
		if (u.kind === po) break;
		if (u.kind === mo) {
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
function Do(e) {
	let t = [e];
	for (; e.parentRoute;) e = e.parentRoute, t.push(e);
	return t.reverse(), t;
}
function Oo(e) {
	let t = Array(e.depth + 1);
	do
		t[e.depth] = e, e = e.parent;
	while (e);
	return t;
}
function ko(e, t, n, r) {
	if (e === "/" && n.index) return {
		node: n.index,
		skipped: 0
	};
	let i = !ca(t), a = i && e !== "/", o = t.length - +!!i, s = [{
		node: n,
		index: 1,
		skipped: 0,
		statics: 0,
		dynamics: 0,
		optionals: 0
	}], c = null, l = null;
	for (; s.length;) {
		let n = s.pop(), { node: i, index: u, skipped: d, statics: f, dynamics: p, optionals: m } = n, { extract: h, rawParams: g } = n;
		if (i.kind === 2 && i.route && !No(l, n)) continue;
		if (i.parse) {
			if (!Mo(e, t, n)) continue;
			g = n.rawParams, h = n.extract;
		}
		r && i.route && i.kind !== po && No(c, n) && (c = n);
		let _ = u === o;
		if (_ && (i.route && (!a || i.kind === po || i.kind === 2) && No(l, n) && (l = n), !i.optional && !i.wildcard && !i.index && !i.pathless)) continue;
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
			if (i.index.parse && (Mo(e, t, n) || (r = !1)), r) {
				if (!p && !m && !d && jo(f, o)) return n;
				No(l, n) && (l = n);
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
					optionals: m + Ao(o, u),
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
				dynamics: p + Ao(o, u),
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
				statics: f + Ao(o, u),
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
				statics: f + Ao(o, u),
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
function Ao(e, t) {
	return 2 ** (e - t - 1);
}
function jo(e, t) {
	return e === 2 ** (t - 1) - 1;
}
function Mo(e, t, n) {
	let r, i;
	try {
		[r, i] = Eo(e, t, n);
	} catch {
		return null;
	}
	if (n.rawParams = r, n.extract = i, !n.node.parse) return !0;
	try {
		if (n.node.parse(r) === !1) return null;
	} catch {}
	return !0;
}
function No(e, t) {
	return !e || t.statics > e.statics || t.statics === e.statics && (t.dynamics > e.dynamics || t.dynamics === e.dynamics && (t.optionals > e.optionals || t.optionals === e.optionals && ((t.node.kind === po) > (e.node.kind === po) || t.node.kind === po == (e.node.kind === po) && t.node.depth > e.node.depth)));
}
// ../../node_modules/@tanstack/router-core/dist/esm/rewrite.js
function Po(e, t, n) {
	let r = Na(e), i = `/${r}`, a = t ? i : i.toLowerCase(), o = `${a}/`, s = {
		input: ({ url: e }) => {
			let n = t ? e.pathname : e.pathname.toLowerCase();
			return n === a ? e.pathname = "/" : n.startsWith(o) && (e.pathname = e.pathname.slice(i.length)), e;
		},
		output: ({ url: e }) => (e.pathname = Aa(`/${r}${e.pathname}`), e)
	};
	return n ? {
		input: ({ url: e }) => Fo(n, s.input({ url: e })),
		output: ({ url: e }) => s.output({ url: Io(n, e) })
	} : s;
}
function Fo(e, t) {
	let n = e?.input?.({ url: t });
	if (n) {
		if (typeof n == "string") return new URL(n);
		if (n instanceof URL) return n;
	}
	return t;
}
function Io(e, t) {
	let n = e?.output?.({ url: t });
	if (n) {
		if (typeof n == "string") return new URL(n);
		if (n instanceof URL) return n;
	}
	return t;
}
// ../../node_modules/@tanstack/router-core/dist/esm/stores.js
function Lo(e) {
	let t = e;
	return {
		get() {
			return t;
		},
		set(e) {
			t = la(e, t);
		}
	};
}
function Ro(e) {
	return { get() {
		return e();
	} };
}
function zo(e, t) {
	let { createMutableStore: n, createReadonlyStore: r, batch: i } = t, a = /* @__PURE__ */ new Map(), o = n("idle"), s = n(e), c = n(void 0), l = n([]), u = r(() => l.get().map((e) => a.get(e).get())), d = r(() => ({
		status: o.get(),
		isLoading: o.get() === "pending",
		matches: u.get(),
		location: s.get(),
		resolvedLocation: c.get()
	}));
	function f(e) {
		let t = a.get(e);
		return t || (t = n(void 0), a.set(e, t)), t;
	}
	let p = {
		status: o,
		location: s,
		resolvedLocation: c,
		ids: l,
		matches: u,
		byRoute: a,
		__store: d,
		getMatchStore: f,
		setMatches: m
	};
	function m(e) {
		let t = l.get(), n = e.map((e) => e.routeId);
		i(() => {
			Oa(t, n) || l.set(n);
			for (let e of t) n.includes(e) || a.get(e).set(() => void 0);
			for (let t of e) {
				let e = f(t.routeId);
				e.get() !== t && e.set(t);
			}
		});
	}
	return p;
}
// ../../node_modules/@tanstack/history/dist/esm/index.js
var Bo = "__TSR_index", Vo = "popstate", Ho = "beforeunload", Uo = /^[\x00-\x20]*(?:[\\/][\t\n\r]*){2,}/;
function Wo(e) {
	let t = Uo.exec(e);
	return t ? "/" + e.slice(t[0].length) : e;
}
function Go(e) {
	return /[\x00-\x1f\x7f]/.test(e) && (e = e.replace(/[\x00-\x1f\x7f]/g, (e) => "	\n\r".includes(e) ? "" : encodeURIComponent(e))), Wo(e);
}
function Ko(e) {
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
			let r = Xo(n.path, n.state);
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
			let s = t.state[Bo];
			i = qo(s + 1, i), a({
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
			let s = t.state[Bo];
			i = qo(s, i), a({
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
		canGoBack: () => t.state[Bo] !== 0,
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
function qo(e, t) {
	let n = Zo();
	return {
		...t,
		key: n,
		__TSR_key: n,
		[Bo]: e
	};
}
function Jo(e) {
	let t = e?.window ?? (typeof document < "u" ? window : void 0), n = t.history.pushState, r = t.history.replaceState, i = [], a = () => i, o = (e) => i = e, s = (t) => Go(e?.createHref ? e.createHref(t) : t), c = e?.parseLocation ?? (() => Xo(`${t.location.pathname}${t.location.search}${t.location.hash}`, t.history.state));
	if (!t.history.state?.__TSR_key && !t.history.state?.key) {
		let e = Zo();
		t.history.replaceState({
			[Bo]: 0,
			key: e,
			__TSR_key: e
		}, "");
	}
	let l = c(), u, d = !1, f = !1, p = !1, m = !1, h = () => l, g, _ = () => {
		g && (S._ignoreSubscribers = !0, (g[2] ? t.history.pushState : t.history.replaceState)(g[1], "", g[0]), S._ignoreSubscribers = !1, g = void 0, u = void 0);
	}, v = (t, n, r) => {
		let i = e?.createHref ? s(n) : void 0, a = !!g;
		a || (u = l), l = Xo(n, r), g = [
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
		let e = c(), n = e.state[Bo] - l.state[Bo], r = n === 1, i = n === -1, o = !r && !i || d;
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
	}, S = Ko({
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
			t.history.pushState = n, t.history.replaceState = r, t.removeEventListener(Ho, x, { capture: !0 }), t.removeEventListener(Vo, b);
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
	}, t.addEventListener(Ho, x, { capture: !0 }), t.addEventListener(Vo, b), t.history.pushState = function(...e) {
		let r = n.apply(t.history, e);
		return S._ignoreSubscribers || y("PUSH"), r;
	}, t.history.replaceState = function(...e) {
		let n = r.apply(t.history, e);
		return S._ignoreSubscribers || y("REPLACE"), n;
	}, S;
}
function Yo(e = { initialEntries: ["/"] }) {
	let t = e.initialEntries, n = e.initialIndex ? Math.min(Math.max(e.initialIndex, 0), t.length - 1) : t.length - 1, r = t.map((e, t) => qo(t, void 0)), i = () => Xo(t[n], r[n]), a = [];
	return Ko({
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
		createHref: Go,
		getBlockers: () => a,
		setBlockers: (e) => a = e
	});
}
function Xo(e, t) {
	let n = Go(e), r = n.indexOf("#"), i = n.indexOf("?");
	if (!t) {
		let e = Zo();
		t = {
			[Bo]: 0,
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
function Zo() {
	return (Math.random() + 1).toString(36).slice(7);
}
// ../../node_modules/@tanstack/router-core/dist/esm/router.js
function Qo(e, t) {
	return e.protocol !== "http:" && e.protocol !== "https:" || e.origin !== t || !!e.username || !!e.password;
}
function $o(e) {
	return e.pathname + e.search + e.hash;
}
function es(e) {
	return e.options.loader || e.options.beforeLoad || e.lazyFn || e.options.component?.preload || e.options.pendingComponent?.preload;
}
function ts(e, t) {
	return {
		fromLocation: t,
		toLocation: e,
		pathChanged: t?.pathname !== e.pathname,
		hrefChanged: t?.href !== e.href,
		hashChanged: t?.hash !== e.hash
	};
}
function ns({ key: e, __TSR_key: t, __TSR_index: n, __hashScrollIntoViewOptions: r, ...i }) {
	return i;
}
function rs(e) {
	return e.findIndex((e) => e.status === "error" || e.status === "notFound" || e._notFound) + 1;
}
function is(e, t, n, r, i, a) {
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
var as = class {
	constructor(e, t) {
		this.tempLocationKey = `${Math.round(Math.random() * 1e7)}`, this._scroll = { n: !0 }, this.subscribers = /* @__PURE__ */ new Set(), this._cache = /* @__PURE__ */ new Map(), this._committed = [], this.startTransition = async (e) => (e(), !1), this.update = (e) => {
			process.env.NODE_ENV !== "production" && e.notFoundRoute && console.warn("The notFoundRoute API is deprecated and will be removed in the next major version. See https://tanstack.com/router/v1/docs/framework/react/guide/not-found-errors#migrating-from-notfoundroute for more info.");
			let t = this.options;
			this.options = {
				...t,
				...e
			}, this.isServer = this.options.isServer ?? !1 ?? typeof document > "u", this.staticLocations = /* @__PURE__ */ new WeakMap(), this.protocolAllowlist = new Set(this.options.protocolAllowlist), (!this.history || this.options.history && this.options.history !== this.history) && (this.history = this.options.history ? this.options.history : Jo()), this.origin = this.options.origin, this.origin ||= window?.origin && window.origin !== "null" ? window.origin : "http://localhost";
			let n = this.options.basepath ?? "/", r = this.options.rewrite, i = this.basepath !== n || t?.rewrite !== r || t?.caseSensitive !== this.options.caseSensitive;
			if (i && (this.basepath = n, this.rewrite = n !== "/" && Na(n) ? Po(n, this.options.caseSensitive, r) : r), this.history && this.updateLatestLocation(), this.options.routeTree !== this.routeTree) {
				this.routeTree = this.options.routeTree;
				let e;
				process.env.NODE_ENV, e = this.buildRouteTree(), process.env.NODE_ENV, this.setRoutes(e);
			}
			if (this.stores) i && this.stores.location.set(this.latestLocation);
			else if (this.latestLocation) {
				let e = this.getStoreConfig(this);
				this.batch = e.batch, this.stores = zo(this.latestLocation, e), $a(this);
			}
		}, this.updateLatestLocation = () => {
			this.latestLocation = this.parseLocation(this.history.location, this.latestLocation);
		}, this.buildRouteTree = () => {
			let e = wo(this.routeTree, this.options.caseSensitive);
			return this.options.routeMasks && bo(this.options.routeMasks, e.processedTree), {
				...e,
				resolvePathCache: fo(1e3)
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
						pathname: Ea(e),
						external: !1,
						searchStr: o,
						search: pa(t?.search, i),
						hash: Ea(r.slice(1)),
						state: ma(t?.state, a)
					};
				}
				let o = Fo(this.rewrite, new URL(i, this.origin)), s = this.options.parseSearch(o.search), c = this.options.stringifySearch(s);
				return o.search = c, {
					href: o.href.replace(o.origin, ""),
					publicHref: i,
					pathname: Ea(Wo(o.pathname)),
					external: !!this.rewrite && Qo(o, this.origin),
					searchStr: c,
					search: pa(t?.search, s),
					hash: Ea(o.hash.slice(1)),
					state: ma(t?.state, a)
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
			let t = Object.create(null), n = Co(Ma(e), this.processedTree, !0);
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
					let e = Xo(n.href, {});
					n = {
						...n,
						to: Fo(this.rewrite, new URL(e.pathname, this.origin)).pathname,
						search: this.options.parseSearch(e.search),
						hash: e.hash.slice(1)
					};
				}
				let r = e._fromLocation || this._pendingLocation || this.latestLocation, i, a = () => (t = !0, r), o = () => i ??= this.matchRoutesLightweight(a());
				if (process.env.NODE_ENV !== "production" && n.from && n._isNavigate) {
					let [e] = this.getMatchedRoutes(n.from), [t, r] = o(), i = va(t, (e) => us(e.fullPath, n.from)), a = va(e, (e) => us(e.fullPath, r));
					!i && !a && console.warn(`Could not find match for from: ${n.from}`);
				}
				let s = n.to ? `${n.to}` : ".", c = Fa(s[0] === "/" ? "" : n.unsafeRelative === "path" ? a().pathname : n.from ?? o()[1], s, this.options.trailingSlash, this.resolvePathCache), l = this.routesByPath[Ma(c)], u = c.includes("$"), d;
				if (l) d = l._branch ??= Do(l);
				else if (u) d = [];
				else {
					let [e, t, n] = this.getMatchedRoutes(c);
					d = e, this.options.notFoundRoute && (!n || n.path !== "/" && t["**"]) && (d = [...d, this.options.notFoundRoute]);
				}
				let f = u ? l?._interpolation ?? _o(!1, { fullPath: c }, 0) : void 0, p;
				for (let e of d) {
					let t = e.options.params?.stringify ?? e.options.stringifyParams;
					if (t) {
						let e = o()[3];
						if (p ??= fs(n.params, e), !da(p)) break;
						p === e && (p = Object.assign(fa(), p));
						try {
							Object.assign(p, t(p));
						} catch {}
					}
				}
				p ??= fs(n.params, ps(n.params, f) ? o()[3] : ms);
				let m = e.leaveParams ? c : Wo(Ea(f ? za(c, f, p, this.pathParamsDecoder) : c));
				if (process.env.NODE_ENV !== "production" && l && !e.leaveParams) try {
					let e = this.getMatchedRoutes(m)[2];
					e?.id !== l.id && console.warn(`Generated path "${m}" for route "${l.id}" matched route "${e?.id}" instead. This can happen when multiple route templates resolve to the same URL. Use the route template that matches the intended route, or adjust params.stringify if it changed the target path.`);
				} catch {}
				let h = hs(d, e._includeValidateSearch), g = () => {
					let t = o()[2];
					if (e._includeValidateSearch && this.options.search?.strict) {
						let e = {};
						d.forEach((n) => {
							if (n.options.validateSearch) try {
								Object.assign(e, ds(n.options.validateSearch, {
									...e,
									...t
								}));
							} catch {}
						}), t = e;
					}
					return t;
				}, _ = h.length ? gs(h, g(), n) : n.search === !0 ? g() : typeof n.search == "function" ? n.search(g()) : n.search || ms, v = this.options.stringifySearch(_), y = n.hash === !0 ? a().hash : typeof n.hash == "function" ? n.hash(a().hash) : n.hash || void 0, b = y ? `#${y}` : "", x = n.state ? n.state === !0 ? a().state : typeof n.state == "function" ? n.state(a().state) : n.state : ms, S = `${m}${v}${b}`, C, w, T = !1;
				if (this.rewrite) {
					let e = new URL(S, this.origin), t = e.origin, n = Io(this.rewrite, e);
					C = $o(e), Qo(n, t) ? (w = n.href, T = !0) : w = Wo($o(n));
				} else C = Da(S), w = C;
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
				let t = xo(r.pathname, this.processedTree);
				if (t) {
					let i = Object.assign(fa(), t.rawParams), { from: a, params: o, ...s } = t.route, c = fs(o, i);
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
			if (r.external) return os(this, r.publicHref, {
				replace: n.replace,
				ignoreBlocker: t
			});
			let i, a = Ma(this.latestLocation.href) === Ma(n.href) && ga(ns(n.state), ns(this.latestLocation.state)), o = this._commitPromise, s, c = new Promise((e) => {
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
				}, (o.unmaskOnReload ?? this.options.unmaskOnReload ?? !1) && (o.state.__tempKey = this.tempLocationKey)), o.state = {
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
			let a = n ? Ca(n) : void 0;
			if (a || t) {
				if (e !== void 0 || !n) {
					let t = this.buildLocation({
						to: e,
						...i
					}), a = t.maskedLocation ?? t;
					n ??= a.publicHref, r ??= a.publicHref;
				}
				let t = !a && r ? r : n;
				return os(this, t, i);
			}
			return this.buildAndCommitLocation({
				...i,
				href: n,
				to: e,
				_isNavigate: !0
			});
		}, this.load = async (e) => {
			this.updateLatestLocation(), e?.action && (this._scroll.h = e.action.type === "PUSH" || e.action.type === "REPLACE"), await uc(this, e);
		}, this.startViewTransition = (e) => {
			let t = this.shouldViewTransition ?? this.options.defaultViewTransition;
			if (this.shouldViewTransition = void 0, t && typeof document.startViewTransition == "function") {
				let n;
				if (typeof t == "object" && window.CSS?.supports?.("selector(:active-view-transition-type(a))")) {
					let r = this.latestLocation, i = this.stores.resolvedLocation.get(), a = typeof t.types == "function" ? t.types(ts(r, i)) : t.types;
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
						...(e?.forcePending || t.status === "error" || t.status === "notFound") && es(n) ? {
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
			let t = e.options, n = e.headers.get("Location") || t.href;
			if (!n) {
				let e = this.buildLocation(t);
				n = (e.maskedLocation ?? e).publicHref || "/";
			}
			let r;
			if (wa.test(n) || (r = Ca(n)) && !this.protocolAllowlist.has(r)) throw Error(process.env.NODE_ENV === "production" ? "Redirect blocked: unsafe protocol" : `Redirect blocked: unsafe protocol in href "${n}". Allowed protocols: ${Array.from(this.protocolAllowlist).join(", ")}.`);
			if (r === "http:" || r === "https:") {
				let e = new URL(n);
				e.pathname.startsWith("//") ? n = e.href : Qo(e, this.origin) || (n = $o(e), r = void 0);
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
		}, this.loadRouteChunk = Ss, this.preloadRoute = (e) => fc(this, e), this.matchRoute = (e, t) => {
			let n = {
				...e,
				to: e.to ? Fa(e.from || "", e.to, this.options.trailingSlash, this.resolvePathCache) : void 0,
				params: e.params || {},
				leaveParams: !0
			}, r = this.buildLocation(n), i = this.stores.status.get() === "pending";
			if (t?.pending && !i) return !1;
			let a = t?.pending ?? !i ? this.latestLocation : this.stores.resolvedLocation.get() || this.stores.location.get(), o = So(r.pathname, t?.caseSensitive ?? !1, t?.fuzzy ?? !1, a.pathname, this.processedTree);
			return !o || e.params && !ga(o.rawParams, e.params, !0) ? !1 : t?.includeSearch ?? !0 ? ga(a.search, r.search, !0) ? o.rawParams : !1 : o.rawParams;
		}, this.getStoreConfig = t, e.pathParamsAllowedCharacters?.length && (this.pathParamsDecoder = Ia(e.pathParamsAllowedCharacters)), this.update({
			defaultPreloadDelay: 50,
			defaultPendingMs: 1e3,
			defaultPendingMinMs: 500,
			context: void 0,
			...e,
			caseSensitive: e.caseSensitive ?? !1,
			notFoundMode: e.notFoundMode ?? "fuzzy",
			stringifySearch: e.stringifySearch ?? ao,
			parseSearch: e.parseSearch ?? io,
			protocolAllowlist: e.protocolAllowlist ?? Sa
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
		t && (t.init(99999999999), this.routesById[t.id] !== t && (t._interpolation = _o(!1, t, 0)), this.routesById[t.id] = t);
	}
	matchRoutesInternal(e, t) {
		let [n, r, i] = this.getMatchedRoutes(e.pathname), a = n, o = !1;
		(i ? i.path !== "/" && r["**"] : Ma(e.pathname)) && (this.options.notFoundRoute ? a = [...a, this.options.notFoundRoute] : o = !0);
		let s = o ? _s(this.options.notFoundMode, a) : void 0, c = Array(a.length), l = this._committed, u = (e, t) => {
			let n = l[t];
			return n?.routeId === e.id ? n : e === this.options.notFoundRoute ? l.find((t) => t.routeId === e.id) : void 0;
		}, d;
		for (let n = 0; n < a.length; n++) {
			let i = a[n], o = c[n - 1], l, f, p;
			{
				let n = o?.search ?? e.search, r = o?._strictSearch ?? void 0;
				try {
					let e = ds(i.options.validateSearch, { ...n }) ?? void 0;
					l = {
						...n,
						...e
					}, f = {
						...r,
						...e
					};
				} catch (e) {
					let r = e;
					if (e instanceof ss || (r = new ss(e.message, { cause: e })), t?.throwOnError) throw r;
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
			let g = fa(), _ = i._interpolation ? za(i.fullPath, i._interpolation, r, this.pathParamsDecoder, g) : i.fullPath, v = i.id + _ + h, y = u(i, n), b = process.env.NODE_ENV !== "production" && t?._rematerialize ? void 0 : this._cache.get(v) ?? (y?.id === v ? y : void 0);
			d = b?._strictParams ?? Object.assign(g, d);
			let x;
			if (!b) try {
				vs(i, d);
			} catch (e) {
				if (x = Ba(e) || uo(e) ? e : new cs(e.message, { cause: e }), t?.throwOnError) throw x;
			}
			let S = y ? "stay" : "enter", C;
			if (b) C = {
				...b,
				cause: S,
				search: pa(y ? y.search : b.search, l),
				_strictSearch: f,
				searchError: p
			};
			else {
				let e = es(i) ? "pending" : "success";
				C = {
					id: v,
					ssr: i.options.ssr,
					index: n,
					routeId: i.id,
					params: y?.params ?? d,
					_strictParams: d,
					pathname: _,
					updatedAt: Date.now(),
					search: y ? pa(y.search, l) : l,
					_strictSearch: f,
					searchError: p,
					status: e,
					isFetching: !1,
					error: void 0,
					paramsError: x,
					context: {},
					abortController: t?._controller ?? new AbortController(),
					cause: S,
					loaderDeps: y ? ma(y.loaderDeps, m) : m,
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
			n.params = n.cause === "stay" ? pa(n.params, d) : d, t?._controller && (n.context = {});
		}
		return c;
	}
	matchRoutesLightweight(e) {
		let t = ca(this.stores.ids.get()), n = t ? this.stores.byRoute.get(t).get() : void 0, r = n?.id, i = this.lightweightCache.get(e);
		if (i && i[0] === r) return i[1];
		let [a, o] = this.getMatchedRoutes(e.pathname), s = ca(a), c = { ...e.search };
		for (let e of a) try {
			Object.assign(c, ds(e.options.validateSearch, c));
		} catch {}
		let l = n && n.routeId === s.id && n.pathname === e.pathname, u;
		if (l) u = n.params;
		else {
			let e = o;
			for (let t of a) try {
				vs(t, e);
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
async function os(e, t, { replace: n, ignoreBlocker: r }) {
	if (Ta(t, e.protocolAllowlist)) process.env.NODE_ENV !== "production" && console.warn(`Blocked navigation to dangerous protocol: ${t}`);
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
process.env.NODE_ENV !== "production" && (as.prototype._replaceRouteChunk = ys, as.prototype._refreshRoute = async function() {
	this._serverResult = void 0, this.updateLatestLocation(), await dc(this);
});
var ss = class extends Error {}, cs = class extends Error {}, ls = (e) => e.endsWith("/") && e.length > 1 ? e.slice(0, -1) : e;
function us(e, t) {
	return ls(e) === ls(t);
}
function ds(e, t) {
	if (e == null) return {};
	if ("~standard" in e) {
		let n = e["~standard"].validate(t);
		if (n instanceof Promise) throw new ss("Async validation not supported");
		if (n.issues) throw new ss(JSON.stringify(n.issues, void 0, 2), { cause: n });
		return n.value;
	}
	return "parse" in e ? e.parse(t) : typeof e == "function" ? e(t) : {};
}
function fs(e, t) {
	if (e === void 0 || e === !0) return t;
	let n = Object.create(null);
	return e === !1 || e === null ? n : typeof e == "function" ? (Object.assign(n, t), Object.assign(n, e(n))) : Object.assign(n, t, e);
}
function ps(e, t) {
	return typeof e == "function" ? !0 : !t || e === !1 || e === null ? !1 : e === void 0 || e === !0 || t.some((t) => typeof t != "string" && !ua.call(e, t[1]));
}
var ms = Object.freeze({});
function hs(e, t) {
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
				let e = ds(a, r);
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
function gs(e, t, n) {
	let r = (t, i, a) => {
		if (t >= e.length) {
			if (!n.search) return {};
			if (n.search === !0) return i;
			let e = la(n.search, i);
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
function _s(e, t) {
	if (e !== "root") {
		let e;
		for (let n = t.length - 1; n >= 0; n--) {
			let r = t[n];
			if (r.options.notFoundComponent) return r.id;
			e ||= r.children && r.id;
		}
		if (e) return e;
	}
	return co;
}
function vs(e, t) {
	let n = e.options.params?.parse ?? e.options.parseParams;
	n && Object.assign(t, n(t));
}
// ../../node_modules/@tanstack/router-core/dist/esm/load-client.js
function ys(e, t) {
	e.lazyFn = t ?? e.lazyFn, e._lazy = void 0;
}
function bs(e, t) {
	return e.options[t]?.preload?.();
}
function xs(e, t) {
	let n = bs(e, "component"), r = bs(e, "pendingComponent");
	return t && (r ? r = r.then(t) : t()), n && r ? Promise.all([n, r]).then(() => {}) : n ?? r;
}
function Ss(e, t, n) {
	let r = () => t === !1 ? void 0 : t ? bs(e, t) : xs(e, n), i = e._lazy;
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
function Cs(e) {
	let t = e.findIndex((e) => e.status !== "success" || e._notFound) + 1;
	return t && t < e.length ? e.slice(0, t) : e;
}
function ws(e, t, n) {
	let r = e._tx;
	return t && r?.[2] === n && !r[3].some((e) => e.routeId === t);
}
var Ts = 0, Es = 1, Ds = 2, Os = 3, ks = [4];
function As(e) {
	return typeof e[0] == "number";
}
function js(e, t) {
	return t.aborted ? Promise.race([Promise.reject(t), e]) : new Promise((n, r) => {
		let i = () => r(t);
		t.addEventListener("abort", i, { once: !0 }), Promise.resolve(e).then(n, r).then(() => t.removeEventListener("abort", i));
	});
}
function Ms(e, t) {
	return e.routesById[t.routeId];
}
function Ns(e, t, n) {
	return uo(e) ? [Os, e] : Ba(e) ? (e.routeId ||= n, [Ds, e]) : t ? (typeof e?.then == "function" && (e = Error("A Promise was thrown", { cause: e })), [Es, e]) : [Ts, e];
}
function Ps(e, t) {
	let n = Ns(t, !0, e.id);
	if (n[0] !== Es) return n;
	try {
		e.options.onError?.(n[1]);
	} catch (t) {
		n = Ns(t, !0, e.id);
	}
	return n;
}
function Fs(e, t, n, r, i) {
	return i[0].signal.aborted ? ks : Zs(e, t, n, Ps(n, r), i);
}
async function Is(e, t, n, r, i, a) {
	let [o, s] = t, c = n[0].signal, l = !!n[3];
	for (let i = n[6] ?? 0; i < r; i++) {
		let r = s[i], u = Ms(e, r);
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
			return Rs(e, r), [i, Fs(e, t, u, a, n)];
		}
		if (c.aborted) return [i, ks];
		let p = r.paramsError ?? r.searchError;
		if (p !== void 0) return Rs(e, r), [i, Fs(e, t, u, p, n)];
		let m = u.options.beforeLoad;
		if (!m) continue;
		let h = r.status;
		i >= a && (r.status = "pending", n[7]?.());
		try {
			Vs(e, r, "beforeLoad", n[0]);
			let a = m({
				...f,
				search: r.search,
				context: r.context,
				...e.options.additionalContext
			}), o = await (typeof a?.then == "function" ? js(a, c) : a);
			if (c.aborted) return [i, ks];
			let s = Zs(e, t, u, Ns(o, !1, u.id), n);
			if (s[0] !== Ts) return Rs(e, r), [i, s];
			r.context = {
				...r.context,
				...o
			};
		} catch (a) {
			return Rs(e, r), [i, Fs(e, t, u, a, n)];
		} finally {
			r.status = h, Vs(e, r, !1, n[0]);
		}
	}
	i();
}
function Ls(e, t, n) {
	if (!(!n || --n[2])) {
		if (e._flights?.get(t.id) === n) {
			let n = e._tx;
			if (n && !n[0].signal.aborted && !n[3].includes(t) && n[3].some((e) => e.id === t.id) && n[3].some((e) => e.isFetching === "beforeLoad")) return;
			e._flights.delete(t.id);
		}
		return n[1];
	}
}
function Rs(e, t) {
	let n = t._flight;
	t._flight = void 0, Ls(e, t, n)?.abort();
}
function zs(e, t, n, r) {
	let i = [];
	for (let a of t) if (!n?.includes(a)) {
		let t = a._flight;
		if (a._flight = void 0, r && t?.[2] === 1 && e._flights?.get(a.id) === t && n?.some((e) => e.id === a.id)) t[2] = 0;
		else {
			let n = Ls(e, a, t);
			n && i.push(n);
		}
	}
	for (let e of i) e.abort();
}
function Bs(e) {
	for (let t of e) {
		let e = t._flight;
		e && e[2]++;
	}
}
function Vs(e, t, n, r) {
	if (t.isFetching = n, r && e._tx?.[0] !== r) return;
	let i = e.stores.byRoute.get(t.routeId), a = i?.get();
	a?.id === t.id && i.set({
		...a,
		isFetching: n
	});
}
function Hs(e, t, n, r, i, a, o) {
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
async function Us(e, t, n, r, i, a, o) {
	let s = o[0], c = s.signal;
	if (c.aborted) return ks;
	if (!i) return [Ts, void 0];
	let l = n._flight;
	Vs(e, n, "loader", s);
	try {
		if (!l) {
			let s = new AbortController();
			l = [
				Promise.resolve().then(() => i(Hs(e, t, n, r, s, a, !!o[3]))).then((e) => Ns(e, !1, r.id), (e) => Ns(e, !0, r.id)).then((t) => (t[0] !== Ts && e._flights?.get(n.id) === l && (e._flights.delete(n.id), l[2] || s.abort()), t[0] === Es && l[2] ? Ps(r, t[1]) : t)),
				s,
				1
			], (e._flights ??= /* @__PURE__ */ new Map()).set(n.id, l);
		}
		return n._flight = l, n.abortController = l[1], Zs(e, t, r, await js(l[0], c), o);
	} catch (t) {
		if (t !== c || !c.aborted) throw t;
		return Rs(e, n), ks;
	} finally {
		Vs(e, n, !1, s);
	}
}
function Ws(e, t, n) {
	t[0] !== Os && (e.status = "success", e.error = void 0, t[0] === Ts ? (e.loaderData = t[1], e.invalid = !1, e.updatedAt = Date.now(), e.preload = n) : e.invalid = !0);
}
function Gs(e, t, n) {
	let r = e._cache.get(t.id);
	if (r !== n || e._committed.some((e) => e.id === t.id && e._flight === t._flight)) return;
	let i = {
		...t,
		_notFound: void 0,
		context: {}
	};
	i._flight && i._flight[2]++, e._cache.set(t.id, i), r && Rs(e, r);
}
function Ks(e, t) {
	return t[0] === Es || t[0] === Ds ? {
		...e,
		status: t[0] === Es ? "error" : "notFound",
		error: t[1],
		_flight: void 0
	} : e;
}
function qs(e, t, n, r, i, a, o) {
	let s = t[1][n], c = Ms(e, s), l = !!a[3], u = e._cache.get(s.id), d, f = !1, p;
	try {
		if (s.status === "success" && (d = c.options.shouldReload, typeof d == "function" && (d = d(Hs(e, t, s, c, a[0], i, l))), a[0].signal.aborted && (p = ks)), !p) {
			if (s.status !== "success") f = !0;
			else {
				let t = l || s.preload ? c.options.preloadStaleTime ?? e.options.defaultPreloadStaleTime ?? 3e4 : c.options.staleTime ?? e.options.defaultStaleTime ?? 0;
				f = !!(s.invalid || d || d === void 0 && Date.now() - s.updatedAt >= t && (a[5] || s.cause === "enter" || a[2].some((e) => e.routeId === s.routeId && e.id !== s.id)));
			}
		}
	} catch (n) {
		s.invalid = !0, Rs(e, s), p = Fs(e, t, c, n, a);
	}
	let m = c.options.loader, h = typeof m == "function", g = h ? m : m?.handler, _ = !l || c.options.preload !== !1, v = _ && m && !(process.env.NODE_ENV !== "production" && e._tx?.[6]) ? e._flights?.get(s.id) : void 0;
	v === s._flight || p ? v = void 0 : v && !f && !l && d === void 0 ? f = !0 : f || (v = void 0);
	let y = !(!m || !f || s.status !== "success" || l || a[4] || ((h ? void 0 : m.staleReloadMode) ?? e.options.defaultStaleReloadMode) === "blocking"), b = f && _, x = b && !y && (s.status !== "success" || !!m), S = n >= o ? a[7] : void 0, C = c.lazyFn && c._lazy !== !0 ? S : void 0;
	if (b && !m && (s.invalid = !1, s.updatedAt = Date.now()), v && v[2]++, x) {
		let t = s._flight;
		s._flight = v, Ls(e, s, t)?.abort(), n >= o && (s.status = "pending"), S?.();
	}
	b || (s.isFetching = !1);
	let w = !p && x ? Us(e, t, s, c, g, i, a).then((t) => (Ws(s, t, l), t[0] === Ts && (m && !a[0].signal.aborted && Gs(e, s, u), n >= o && (s.status = "pending")), t)) : Promise.resolve(p ?? [Ts, s.loaderData]), T = (async () => {
		try {
			let e = Ss(c, void 0, C);
			e && await js(e, a[0].signal);
		} catch (r) {
			if (!t[1].some((e, t) => t <= n && (e.status === "error" || e.status === "notFound" || e._notFound))) return [n, Fs(e, t, c, r, a)];
		}
		let r = await w;
		x && r[0] === Ts && s.status === "pending" && !a[0].signal.aborted && (s.status = "success", S?.());
	})();
	if (r.push([
		n,
		w,
		T
	]), !y) return w.then((e) => Ks(s, e));
	let E = {
		...s,
		status: "pending",
		preload: !1,
		_flight: v
	};
	s.invalid = !1, s.isFetching = "loader";
	let D = Us(e, t, E, c, g, i, a).then((e) => (s.isFetching = !1, Ws(E, e, !1), e));
	return (t[2] ??= []).push([
		n,
		D,
		T,
		E
	]), D.then((e) => Ks(E, e));
}
async function Js(e, t, n, r, i = 0) {
	let a = n?.[1][1], o = a?.routeId ? t.findIndex((e) => e.routeId === a.routeId) : n?.[0] ?? t.length - 1;
	o < 0 && (o = 0);
	for (let n = o; n >= 0; n--) {
		let i = Ms(e, t[n]);
		try {
			let e = Ss(i, !1);
			e && await js(e, r);
		} catch (e) {
			if (e === r && r.aborted) throw e;
		}
		if (i.options.notFoundComponent) return n;
	}
	return a?.routeId ? o : i;
}
function Ys(e, t) {
	t[2] &&= (zs(e, t[2].map((e) => e[3])), void 0);
}
async function Xs(e, t, n, r) {
	let i;
	try {
		await Promise.all(e.map((e) => e[1].then(async (t) => {
			let a = e[0];
			if (!(r && a >= await r)) {
				if (t[0] >= Os) throw [a, t];
				!i && t[0] !== Ts && (i = [a, t], await Promise.all((n ?? []).map((e) => {
					if (!(e[0] <= a)) return e[1].then((t) => {
						if (t[0] === Os) throw [e[0], t];
					});
				})));
			}
		})));
	} catch (e) {
		return e;
	}
	return t ?? i;
}
function Zs(e, t, n, r, i, a) {
	for (; r[0] === Os;) {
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
				return t.options = { ...s }, t.headers.set("Location", a.publicHref), e.resolveRedirect(t), i[3] ? [Os, t] : [
					Os,
					t,
					a
				];
			}
			return [
				Os,
				o,
				n
			];
		} catch (e) {
			r = a ? [Es, e] : Ps(n, e), a = !0;
		}
	}
	return r;
}
async function Qs(e, t, n, r, i, a) {
	let o = t[1], s = await i, c = !1, l = o.findIndex((e) => e._notFound), u = (t) => t[1][0] === Ds ? Js(e, o, t, r.signal) : t[0], d = l < 0 ? o.length : l;
	if ((s?.[1][0] ?? 0) >= Os) d = 0;
	else if (s) {
		d = s[2] ??= await u(s);
		for (let e of n) {
			if (e[0] >= d) break;
			let t = await e[1];
			if (t[0] !== Ts && t[0] < Os && !("loaderData" in o[e[0]])) {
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
	if ((s?.[1][0] ?? 0) >= Os) {
		let n = s[1];
		if (n[0] !== Os || n[1].options.reloadDocument || n[2]) return Ys(e, t), n;
		c = !0, s = [0, [Es, /* @__PURE__ */ Error("Too many redirects")]];
	}
	let f = s ? s[2] ?? await u(s) : l;
	if (f >= 0) {
		let i = s?.[1], l = i?.[0], u = o[f], d = i?.[1], p = () => {
			i && (u._notFound = void 0, l === Es ? u.status = "error" : (d.routeId = u.routeId, u.routeId === e.routeTree.id ? (u.status = "success", u._notFound = !0) : u.status = "notFound"), u.error = d, u.isFetching = !1);
		};
		p(), i || a?.();
		let m = Ms(e, u);
		try {
			await js(i ? Promise.resolve().then(() => Ss(m, l === Es ? "errorComponent" : "notFoundComponent")) : Promise.all([Ss(m), Ss(m, "notFoundComponent")]), r.signal);
		} catch (n) {
			if (n === r.signal && r.signal.aborted) return Ys(e, t), ks;
		}
		i ? c && (r.abort(), await Promise.all([
			...n.map((e) => e[1]),
			...n.map((e) => e[2]),
			...(t[2] ?? []).map((e) => e[1])
		]), Ys(e, t), zs(e, o), p()) : u.status = "success";
	}
	return t;
}
async function $s(e, t, n, r = 0, i = t[1].length) {
	let a = t[1];
	for (let t = r; t < i; t++) {
		let r = a[t], i = Ms(e, r).options;
		if (i.head || i.scripts) try {
			let t = {
				ssr: e.options.ssr,
				matches: a,
				match: r,
				params: r.params,
				loaderData: r.loaderData
			}, [o, s] = await js(Promise.all([i.head?.(t), i.scripts?.(t)]), n);
			r.meta = o?.meta, r.links = o?.links, r.headScripts = o?.scripts, r.styles = o?.styles, r.scripts = s;
		} catch (e) {
			if (e === n && n.aborted) break;
			console.error(e);
		}
		if (r.status !== "success" || r._notFound) break;
	}
	return t;
}
async function ec(e, t, n, r) {
	let i = [t, n], a = r[0].signal, o;
	try {
		let t = e.stores.matches.get(), s = n.findIndex((e) => e._notFound);
		if (e.options.notFoundMode !== "root" && s >= 0) {
			let t = await Js(e, n, void 0, a, s);
			n[s]._notFound = void 0, n[t]._notFound = !0, s = t;
		}
		let c = s < 0 ? n.length : s + 1, l = 0;
		for (; l < c && l !== s;) {
			let e = n[l], i = r[2][l], a = t[l];
			if (i?.id !== e.id || i.status !== "success" || e.preload || a?.id !== e.id || a.status !== "success" || (l++, i._notFound || a._notFound)) break;
		}
		let u = [], d = r[6] ?? 0, f = d ? Promise.resolve(n[d - 1]) : void 0, p = () => {
			for (let t = d; t < c && !a.aborted; t++) f = qs(e, i, t, u, f, r, l);
		}, m = await Is(e, i, r, c, p, l);
		if (m) {
			if (r[4] = !0, c = m[0], m[1][0] === Ds) {
				let t = await Js(e, n, m, a);
				m[2] = t, c = Math.min(c, t + 1);
			} else m[1][0] >= Os && (c = 0);
			p();
		}
		if (!a.aborted && !r[3]) {
			let t = [];
			for (let [n, r] of e._flights ?? []) r[2] || (e._flights.delete(n), t.push(r[1]));
			for (let e of t) e.abort();
		}
		let h = Qs(e, i, u, r[0], Xs(u, m, i[2]), r[7]);
		i[2]?.length && (i[3] = Xs(i[2], void 0, void 0, h.then((e) => As(e) ? 0 : Cs(n).length, () => 0))), o = await h;
	} catch (t) {
		if (Ys(e, i), t === a && a.aborted) return ks;
		throw t;
	}
	return As(o) ? o : $s(e, o, a, r[6] === n.length ? r[6] : 0);
}
function tc(e, t) {
	if (e._tx !== t) return;
	let n = t[3], r = e.stores.matches.get(), i = e._pending;
	for (let a = 0; a < n.length; a++) {
		let o = n[a], s = o.status === "success" && !o._notFound, c = r[a]?.id === o.id && r[a]?.status === "pending";
		if (s && !c) continue;
		let l = Ms(e, o), u = s || o.invalid ? 0 : l.options.pendingMs ?? e.options.defaultPendingMs, d = l.options.pendingComponent ?? e.options.defaultPendingComponent;
		if (!d || typeof u != "number" || u === Infinity) {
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
				i[3] = setTimeout(() => tc(e, t), n);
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
function nc(e, t) {
	let n = e._pending;
	e._tx !== t && e._tx?.[3].some((e) => e.id === n?.[1]) || (clearTimeout(n?.[3]), e._pending = void 0);
}
async function rc(e, t) {
	let n = e._pending;
	if (!n) return;
	clearTimeout(n[3]);
	let r = n[2] - Date.now();
	if (!n[4] || r <= 0 || !Cs(t[3]).some((e) => e.id === n[1])) return;
	let i;
	try {
		await js(new Promise((e) => {
			i = setTimeout(e, r);
		}), t[0].signal);
	} catch {}
	clearTimeout(i);
}
function ic(e, t) {
	e._committed = t, e.stores.setMatches(t);
}
function ac(e, t, n, r) {
	let i = e._committed, a = e._lifecycleEnd, o = e._cache;
	for (let e of n) e.preload = !1, r && (e._assetEnd = void 0);
	let s = Cs(n).length, c = /* @__PURE__ */ new Map();
	if (process.env.NODE_ENV === "production" || !t[6]) {
		let t = Date.now(), r = /* @__PURE__ */ new Set();
		for (let e = 0; e < n.length; e++) {
			let t = n[e];
			(e < s || t.status === "success") && r.add(t.id);
		}
		for (let n of [...i, ...o.values()]) {
			if (n.status !== "success" || r.has(n.id)) continue;
			let i = Ms(e, n);
			!i.options.loader || t - n.updatedAt >= (n.preload ? i.options.preloadGcTime ?? e.options.defaultPreloadGcTime ?? 3e5 : i.options.gcTime ?? e.options.defaultGcTime ?? 3e5) || c.set(n.id, o.get(n.id) === n ? n : {
				...n,
				_flight: void 0,
				isFetching: !1,
				context: {}
			});
		}
	}
	t[3] = [], e._cache = c;
	let l = e._lifecycleEnd = rs(n);
	if (ic(e, n), zs(e, [...o.values(), ...i].filter((e) => e._flight && c.get(e.id) !== e), n), process.env.NODE_ENV !== "production") {
		let n = t[6]?.[0];
		n && e._handoff === n && n[1]();
	}
	is(e, i, n, a, l, t);
}
async function oc(e, t) {
	let n = e._tx;
	for (; n && n !== t;) t = n, await n[5], n = e._tx;
}
function sc(e, t, n) {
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
async function cc(e, t, n, r, i) {
	let a = n.map((e) => ({ ...e }));
	Bs(a);
	for (let t of r) Rs(e, a[t[0]]), a[t[0]] = t[3];
	let o = [t[2], a], s;
	try {
		s = await Qs(e, o, r, t[0], i);
	} catch (t) {
		throw zs(e, a), t;
	}
	if (As(s)) zs(e, a), s[0] === Os && e._tx === t && e._committed === n && await sc(e, t, s);
	else if (await $s(e, s, t[0].signal), e._tx !== t || e._committed !== n) zs(e, a);
	else {
		for (let t of a) {
			let n = e._cache.get(t.id);
			n?._flight && n._flight === t._flight && (e._cache.delete(t.id), Rs(e, n));
		}
		ic(e, a), zs(e, n, a);
	}
}
async function lc(e, t, n, r, i, a) {
	let o = await ec(e, t[2], t[3], [
		t[0],
		t[1],
		e._committed,
		void 0,
		i,
		n,
		a,
		r
	]);
	if (As(o)) {
		let n = o[0] === Os && e._tx === t;
		if ((!n || o[1].options.reloadDocument) && nc(e, t), zs(e, t[3]), t[3] = [], !n) return;
		if (e._tx !== t) {
			nc(e, t);
			return;
		}
		process.env.NODE_ENV !== "production" && t[6] && (e._refreshNextLoad = !0), await sc(e, t, o);
		return;
	}
	let s = o[1];
	if (e._tx === t && await rc(e, t), e._tx !== t) {
		nc(e, t), zs(e, s), Ys(e, o);
		return;
	}
	let c = t[2], l = ts(c, e.stores.resolvedLocation.get()), u = o[2];
	await e.startViewTransition(async () => {
		if (e._tx === t && await rc(e, t), e._tx !== t) {
			nc(e, t), zs(e, s), Ys(e, o);
			return;
		}
		let n = await e.startTransition(() => {
			nc(e, t), ac(e, t, s, a), e._tx === t && (e.emit({
				type: "onLoad",
				...l
			}), e._tx === t && e.emit({
				type: "onBeforeRouteMount",
				...l
			}));
		}, s);
		process.env.NODE_ENV !== "production" && t[6] && (t[6] = void 0), e._tx === t ? (u?.length && cc(e, t, s, u, o[3]).catch(console.error), e.batch(() => {
			e.stores.resolvedLocation.set(c), e.stores.status.set("idle"), e._tx === t && e.emit({
				type: "onResolved",
				...l
			}), n && e._tx === t && e.emit({
				type: "onRendered",
				...l
			});
		}), e._tx === t && (e._commitPromise?.resolve(), e._commitPromise = void 0)) : Ys(e, o);
	});
}
async function uc(e, t) {
	let n = !1;
	process.env.NODE_ENV !== "production" && (n = !!e._refreshNextLoad || !!e._tx?.[6]);
	let r = e._tx, i = e.stores.resolvedLocation.get(), a = i ?? e.stores.location.get(), o = e.latestLocation, s = e._pendingLocation, c = s?.href === o.href ? s._redirects ?? 0 : 0, l = e._handoff, u = n ? void 0 : l?.[0](), d = new AbortController(), f = e._preflight;
	if (e._preflight = d, !n && !u && l?.[1](), f?.abort(), !d.signal.aborted) {
		let t = ts(o, i);
		e.emit({
			type: "onBeforeNavigate",
			...t
		}), d.signal.aborted || e.emit({
			type: "onBeforeLoad",
			...t
		});
	}
	if (d.signal.aborted) {
		await oc(e, r);
		return;
	}
	let p = a.href === o.href, m = d, h = process.env.NODE_ENV !== "production" && n ? e.matchRoutes(o, {
		_controller: d,
		_rematerialize: !0
	}) : e.matchRoutes(o, { _controller: d });
	Bs(h);
	let g = u ? l[1](h) : void 0;
	if (g ? m = u : u?.abort(), d.signal.aborted) {
		zs(e, h), await oc(e, r);
		return;
	}
	e._preflight = void 0;
	let _, v = () => lc(e, b, p, () => tc(e, b), t?.sync, g), y = t?.sync ? new Promise((e) => _ = e) : Promise.resolve().then(v), b = [
		m,
		c,
		o,
		h,
		Date.now(),
		y.then(() => oc(e, b))
	];
	if (process.env.NODE_ENV !== "production" && n && (b[6] = [l], e._refreshNextLoad = void 0), e._tx = b, r) {
		for (let t of e.stores.matches.get()) {
			if (e._tx !== b) break;
			t.isFetching && Vs(e, t, !1);
		}
		r[0].abort(), zs(e, r[3], b[3], !0);
	}
	e._tx === b ? (e.batch(() => {
		e.stores.status.set("pending"), e.stores.location.set(o);
	}), (g || !e._committed.length && h[0]?.status !== "success" && !h.some((e) => e._notFound)) && tc(e, b), _?.(v()), await b[5]) : (zs(e, b[3]), b[3] = [], _?.(), await oc(e, b));
}
async function dc(e) {
	let t = e._tx;
	t && !t[6] && e.stores.status.get() === "pending" && (await t[5], e._tx !== t && await oc(e, t)), e._flights?.clear(), e.clearCache(), e._refreshNextLoad = !0, await uc(e, { sync: !0 });
}
async function fc(e, t) {
	if (process.env.NODE_ENV !== "production" && (e._refreshNextLoad || e._tx?.[6])) return;
	let n = e.buildLocation(t);
	for (let t = 0;; t++) {
		let r = e._committed, i = new AbortController(), a, o, s;
		try {
			try {
				a = e.matchRoutes(n, { _controller: i }), Bs(a), o = (e._preloads ??= /* @__PURE__ */ new Map()).set(i, a), s = await ec(e, n, a, [
					i,
					t,
					r,
					!0
				]);
			} finally {
				o && (o = o.delete(i), zs(e, a)), i.abort();
			}
			if (!As(s)) return s[1];
			if (!o || s.length < 3 || process.env.NODE_ENV !== "production" && (e._refreshNextLoad || e._tx?.[6])) return;
			n = s[2];
		} catch (e) {
			Ba(e) || console.error(e);
			return;
		}
	}
}
// ../../node_modules/@tanstack/react-router/dist/esm/matchContext.js
function pc(e, t) {
	let n = e.stores.location, r = /* @__PURE__ */ new Set(), i, a, o = (n) => {
		ws(e, t, n) || (i = n, r.forEach((e) => e()));
	};
	return [() => i ?? n.get(), (e) => (r.size || (i = n.get(), a = n.subscribe(o).unsubscribe), r.add(e), () => {
		r.delete(e), r.size || (a(), i = void 0);
	})];
}
var mc = Gn.createContext(void 0), hc = Gn.createContext(void 0);
// ../../node_modules/@tanstack/react-store/dist/useSelector.js
function gc(e, t) {
	return e === t;
}
function _c(e, t = (e) => e, n) {
	let r = n?.compare ?? gc, i = K((t) => {
		let { unsubscribe: n } = e.subscribe(t);
		return n;
	}, [e]), a = K(() => e.get(), [e]);
	return an(i, a, a, t, r);
}
// ../../node_modules/@tanstack/react-router/dist/esm/useMatch.js
var vc = {};
function yc(e, t) {
	let n = Gn.useRef();
	return (r) => {
		let i = e?.select ? e.select(r) : r;
		return e?.structuralSharing ?? t.options.defaultStructuralSharing ? n.current = ma(n.current, i) : i;
	};
}
function bc(e) {
	let t = P(), n = Gn.useContext(e.from ? hc : mc), r = e.from ?? n, i = t.stores.getMatchStore(r), a = yc(e, t), o = _c(i, (e) => e ? a(e) : vc);
	if (o !== vc) return o;
	if (e.shouldThrow ?? !0) {
		if (process.env.NODE_ENV !== "production") throw Error(`Invariant failed: Could not find ${e.from ? `an active match from "${e.from}"` : "a nearest match!"}`);
		ka();
	}
}
// src/components/NavigationShellRail.tsx
function xc({ items: e, placement: t, showFade: n, reserveSpace: r }) {
	let i = St(), a = ht();
	return /* @__PURE__ */ Q(Ii, {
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
var Sc = () => ({
	top: {},
	bottom: {}
}), Cc = "default", wc = (e) => !!e, Tc = (e) => Object.values(e).filter(wc), Ec = (e) => Tc(e).sort((e, t) => e.order - t.order).flatMap((e) => e.items), Dc = (e) => {
	let t = Tc(e);
	return t.length === 0 || t.some((e) => e.reserveSpace === !0) ? !0 : t.some((e) => e.reserveSpace === "compact") ? "compact" : !1;
}, Oc = (e, t) => e.length === t.length && e.every((e, n) => e === t[n]), kc = (e, t) => Object.hasOwn(e, t) ? Object.fromEntries(Object.entries(e).filter(([e]) => e !== t)) : null, Ac = Kn(void 0), jc = Kn(void 0), Mc = Kn(void 0);
function Nc({ scrollContainerRef: e, children: t, beforeTopRail: n, themeStyles: r }) {
	let [i, a] = Z(() => Sc()), o = X(0), [s, c] = Z(null), [l, u] = Z(null), [d, f] = Z(null), [p, m] = Z(null), [h, g] = Z(0), [_, v] = Z(!1), y = K((e) => {
		c(e);
	}, []), b = K((e) => {
		f(e), e || g(0);
	}, []), x = Y(() => ({
		top: Ec(i.top),
		bottom: Ec(i.bottom)
	}), [i]), S = Y(() => ({
		top: Dc(i.top),
		bottom: Dc(i.bottom)
	}), [i]);
	q(() => {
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
	let C = K((e, t, n) => {
		let r = n?.reserveSpace ?? !0, i = n?.source ?? Cc;
		a((n) => {
			let a = n[e], s = a[i];
			if (t.length === 0) {
				let t = kc(a, i);
				return t ? {
					...n,
					[e]: t
				} : n;
			}
			return s && Oc(s.items, t) && s.reserveSpace === r ? n : {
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
	}, []), w = K((e, t) => {
		e ? a((n) => {
			if (t?.source) {
				let r = kc(n[e], t.source);
				return r ? {
					...n,
					[e]: r
				} : n;
			}
			return Object.keys(n[e]).length === 0 ? n : {
				...n,
				[e]: {}
			};
		}) : (a(Sc()), c(null));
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
	return /* @__PURE__ */ Q(jc.Provider, {
		value: E,
		children: /* @__PURE__ */ Q(Mc.Provider, {
			value: d,
			children: /* @__PURE__ */ Q(Ac.Provider, {
				value: T,
				children: /* @__PURE__ */ Q(Rc, {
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
function Pc() {
	let e = Yn(Ac);
	if (!e) throw Error("useNavigationShell must be used within a NavigationShellProvider");
	return e;
}
function Fc() {
	let e = Yn(jc);
	if (!e) throw Error("useNavigationItems must be used within a NavigationShellProvider");
	return e;
}
function Ic() {
	let e = Yn(Mc);
	if (e === void 0) throw Error("useNavigationShellContentNode must be used within a NavigationShellProvider");
	return e;
}
function Lc(e, t, n = !0, r) {
	let { setItems: i, clearItems: a } = Fc(), o = Xn(), s = r?.source ?? o, c = r?.reserveSpace ?? !0;
	J(() => {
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
	]), J(() => () => {
		a(e, { source: s });
	}, [
		a,
		e,
		s
	]);
}
function Rc({ itemsByPlacement: e, reserveSpaceByPlacement: t, overlay: n, onShellNodeChange: r, onContentNodeChange: i, onBottomDockNodeChange: a, contentInset: o, bottomRailFadeSuppressed: s, beforeTopRail: c, themeStyles: l, children: u }) {
	let d = St(), f = 16 + Math.max(o, 0), p = o > 0 && !s ? { paddingBottom: o } : void 0, m = e.bottom.length > 0 && !s, h = d.attrs("navigation-shell"), g = d.attrs("navigation-main"), _ = d.attrs("navigation-content"), v = d.attrs("navigation-overlay"), y = d.attrs("navigation-overlay-content");
	return /* @__PURE__ */ $("div", {
		"data-pc-ui": "",
		ref: r,
		id: d.id("navigation-shell"),
		...h,
		"data-pc-bottom-rail-fade": m ? "true" : void 0,
		className: W(h.className, "relative flex h-full min-h-0 w-full flex-col overflow-hidden"),
		style: l,
		children: [
			c,
			/* @__PURE__ */ Q(xc, {
				placement: "top",
				items: e.top
			}),
			/* @__PURE__ */ $("div", {
				"data-pc-ui": "",
				id: d.id("navigation-main"),
				...g,
				className: W(g.className, "relative flex min-h-0 flex-1 flex-col [transform:translateZ(0)]"),
				children: [/* @__PURE__ */ Q("div", {
					"data-pc-ui": "",
					ref: i,
					id: d.id("navigation-content"),
					..._,
					className: W(_.className, "relative flex min-h-0 flex-1 flex-col overflow-hidden"),
					style: p,
					children: u
				}), n && /* @__PURE__ */ Q("div", {
					"data-pc-ui": "",
					id: d.id("navigation-overlay"),
					...v,
					className: W(v.className, "pointer-events-none absolute inset-0 z-60"),
					children: /* @__PURE__ */ Q("div", {
						"data-pc-ui": "",
						...y,
						className: W(y.className, "pointer-events-auto absolute right-4"),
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
				}), /* @__PURE__ */ Q(xc, {
					placement: "bottom",
					items: e.bottom,
					showFade: !s,
					reserveSpace: t.bottom
				})]
			})
		]
	});
}
var zc = {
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
}, Bc = JSON.stringify({
	sessionId: "session_example",
	amount: "91038501",
	accountId: "",
	input: {
		holderName: "X'Æon-Júliën Þørnßon-Smith Jr.",
		expiryDate: "0825",
		transactionToken: "12a2ab5daf8ab37b0d6724b23ff8765f"
	},
	userId: "kalle_kula"
}), Vc = Kn(void 0), Hc = () => void 0, Uc = {
	overridePayload: "",
	setOverridePayload: Hc,
	resetOverridePayload: Hc,
	isLocked: !1,
	setLocked: Hc
}, Wc = (() => {
	let e = !1;
	return () => {
		process.env.NODE_ENV !== "production" && (e ||= (console.warn("useOverridePayload was accessed outside an OverridePayloadProvider. Falling back to a no-op implementation."), !0));
	};
})();
function Gc({ children: e }) {
	let [t, n] = Z(""), [r, i] = Z(!1), a = K(() => {
		n("");
	}, []), o = K((e) => {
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
	return /* @__PURE__ */ Q(Vc.Provider, {
		value: s,
		children: e
	});
}
function Kc() {
	return Yn(Vc) || (Wc(), Uc);
}
// src/context/paymentFormReset.tsx
var qc = Kn(void 0);
function Jc({ children: e }) {
	let t = X(null), n = X(!1), [r, i] = Z(!1), a = K((e) => {
		let r = !!e;
		(t.current !== e || n.current !== r) && (t.current = e, n.current !== r && (n.current = r, i(r)));
	}, []), o = K(() => {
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
	return /* @__PURE__ */ Q(qc.Provider, {
		value: s,
		children: e
	});
}
function Yc() {
	let e = Yn(qc);
	if (!e) throw Error("usePaymentFormReset must be used within a PaymentFormResetProvider");
	return e;
}
// src/components/CashierDrawer.tsx
function Xc({ portalContainer: e, closeButtonLabel: t, ...n }) {
	let { translateKey: r } = be(), i = ie();
	return /* @__PURE__ */ Q(pn, {
		...n,
		portalContainer: e ?? i,
		closeButtonLabel: t ?? r("cta.close")
	});
}
// src/context/summaryState.tsx
var Zc = Object.freeze({
	getAccess: () => null,
	setAccess: () => void 0,
	clearAccess: () => void 0,
	getProgress: () => null,
	setProgress: () => void 0,
	clearProgress: () => void 0,
	hasProviderStep: () => !1
}), Qc = Kn(Zc);
function $c({ children: e, state: t }) {
	return /* @__PURE__ */ Q(Qc.Provider, {
		value: t,
		children: e
	});
}
var el = () => Yn(Qc), tl = () => {
	let e = dt(), t = M(), n = le(), r = el(), i = ne(), { clearPaymentState: a, payment: o, status: s } = w(), { merchantId: c, method: l, userId: u, sessionId: d, currency: f, fetchConfig: p, extraAttributes: m, selectedBonusCode: h, setCashierState: g } = Yn(de);
	return K((_) => {
		let v = _?.paymentId ?? void 0, y = _?.merchantId ?? void 0, b = _?.replace ?? !1, x = _?.reachedSummaryViaProvider ?? !1, S = o, C = _?.userFlowDoneUrl ?? (S?.paymentId === v ? S?.redirect?.userFlowDoneUrl : void 0);
		if (v && C && !se(s) && ar(C), !v || !y) {
			a(), c && u && d && n.invalidateQueries({ queryKey: O({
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
}, nl = ["method"], rl = (e, t, n, r) => (r?.plainTokens ?? nl).includes(e) ? t : qn("strong", {
	key: `template-value-${e}-${String(n)}`,
	className: "font-semibold text-[color:inherit]"
}, t), il = (e, t, n) => {
	let r = [e];
	return Object.entries(t).forEach(([e, t], i) => {
		let a = `{${e}}`, o = r.some((e) => typeof e == "string" && e.includes(a)), s = [];
		r.forEach((r, o) => {
			if (typeof r != "string" || !r.includes(a)) {
				s.push(r);
				return;
			}
			let c = r.split(a);
			c.forEach((r, a) => {
				r && s.push(r), a < c.length - 1 && s.push(rl(e, t, i + o + a, n));
			});
		}), r = s, o || (r = [
			...r,
			" ",
			rl(e, t, i, n)
		]);
	}), r;
}, al = (e, t, n) => {
	let r = [e];
	return Object.entries(t).forEach(([e, t], i) => {
		t.length !== 0 && (r = r.flatMap((r, a) => {
			if (typeof r != "string" || !r.includes(t)) return [r];
			let o = r.split(t);
			return o.flatMap((r, s) => {
				let c = [];
				return r && c.push(r), s < o.length - 1 && c.push(rl(e, t, i + a + s, n)), c;
			});
		}));
	}), r;
}, ol = ".pc-cashier__root", sl = Kn(null);
function cl({ children: e, rootRef: t }) {
	return /* @__PURE__ */ Q(sl.Provider, {
		value: t,
		children: e
	});
}
var ll = () => Yn(sl), ul = /* @__PURE__ */ new Set(["Backspace"]), dl = (e) => {
	let t = e.querySelectorAll(ol);
	return t.length === 1 ? t[0] : null;
}, fl = (e) => e instanceof Node ? e.ownerDocument : typeof document > "u" ? null : document, pl = (e, t) => (typeof e.composedPath == "function" ? e.composedPath() : []).includes(t) ? !0 : e.target instanceof Node && t.contains(e.target), ml = (e, t, n) => {
	if (n?.current) return n.current;
	let r = t?.current?.closest(".pc-cashier__root") ?? null;
	if (r) return r;
	let i = fl(e.target);
	return i ? dl(i) : null;
}, hl = (e, t, n) => {
	let r = ml(e, t, n);
	return !r || pl(e, r);
}, gl = (e) => (t) => {
	let { key: n } = t;
	return ul.has(n) ? !0 : e === "numeric" ? c.test(n) : e === "decimal" ? n === "." || n === "," || c.test(n) : e === "alphanumeric" ? y.test(n) : e === "alphabetic" ? d.test(n) : n.length === 1;
}, _l = (e, t) => e instanceof HTMLElement && !!(t?.current && e === t.current || e.isContentEditable || e instanceof HTMLInputElement || e instanceof HTMLTextAreaElement || e instanceof HTMLSelectElement), vl = ({ inputRef: e, onType: t, shouldHandleKey: n, isEventTargetInteractive: r, inputType: i = "text", onBack: a, backKey: o }) => {
	let s = e !== void 0 && t !== void 0, c = o ?? "Escape", l = ll(), u = Y(() => {
		if (s) return n || gl(i);
	}, [
		s,
		i,
		n
	]);
	q(() => {
		if (!s && !a) return;
		let n = (n) => {
			if (!hl(n, e, l)) return;
			let i = e?.current ?? null, o = r ? r(n.target) : _l(n.target, e);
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
}, yl = 24, bl = (e) => Xi({
	...e,
	contentNode: Ic()
});
function xl({ domScope: e, items: t, enabled: n = !0, adaptive: r = !0, onFallbackActiveChange: i }) {
	let a = St(), [o, s] = Z(null), c = n && t.length > 0, l = bl({
		enabled: c && r,
		target: o,
		bottomMarginPx: yl,
		onFallbackActiveChange: i
	});
	return /* @__PURE__ */ Q(Li, {
		domScope: e,
		items: t,
		enabled: c,
		adaptive: r,
		fallbackActive: l,
		containerRef: s,
		rootAttributes: a.attrs("adaptive-controls-inline", { slug: e })
	});
}
function Sl({ domScope: e, items: t, fixed: n, enabled: r = !0, onFallbackActiveChange: i }) {
	let a = r && t.length > 0;
	return Lc("bottom", t, a && n, { reserveSpace: !0 }), n ? null : /* @__PURE__ */ Q(xl, {
		domScope: e,
		items: t,
		enabled: a,
		onFallbackActiveChange: i
	});
}
// src/hooks/useBonusSelection.ts
var Cl = () => {
	let e = te()?.checkout, { selectedBonusCode: t, setCashierState: n, offers: r, selectedOfferId: i, selectOffer: a, checkoutState: o, uiBonuses: s, uiBonusesStyle: c, uiComboView: l, uiListSelectable: u, uiListStyle: d } = Yn(de), f = r === void 0 && s && !l && u && !Te(d) && xt(c), p = K((e, t = "explicit") => {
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
	]), m = K(() => {
		p(null, "invalidated");
	}, [p]), h = K((t) => {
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
}, wl = (e, t) => {
	if (!e) return {
		min: "",
		max: ""
	};
	let n = (e) => e === void 0 ? "" : t(e) || e;
	return {
		min: n(e.min),
		max: n(e.max)
	};
}, Tl = (e, t, n) => {
	if (!e || !T(e)) return "";
	let r = _e(e.direction), i = e.value || "", a = t(i) || i;
	if (e.feeType === "percentage") {
		let e = `${i}%`;
		return r ? `${r}${e}` : e;
	}
	let o = bt(e, 0, {
		feeCurrencyFormatter: n,
		formatCurrencyValue: t
	});
	return r && o ? o : r ? o || `${r}${a}` : a;
}, El = ({ min: e, max: t }) => e && t ? `${e} - ${t}` : e || t || "";
function Dl({ limits: e, fee: t, extraItems: n = [], rowGap: r = "tight", align: i = "center", truncate: a = !1, className: o }) {
	let { uiShowFees: s } = Yn(de), { translateKey: c } = be(), { currencyFormatter: l, formatCurrencyValue: u, formatDisplayValue: d } = Xe(), f = d ?? (() => ""), p = u ?? d, m = V(l ?? null), h = wl(e, f), g = Tl(t, p ?? f, m), _ = El(h), v = c("field.fee.label"), y = s && g ? `${g} ${v}` : "", b = [
		_ ? {
			id: "limits",
			value: _
		} : null,
		y ? {
			id: "fee",
			value: y
		} : null,
		...n
	].filter((e) => !!e);
	return /* @__PURE__ */ Q(yn, {
		items: b,
		rowGap: r,
		align: i,
		truncate: a,
		className: o
	});
}
function Ol({ limits: e, fee: t, extraItems: n, align: r = "left", rowGap: i, truncate: a, className: o }) {
	return /* @__PURE__ */ Q(Dl, {
		limits: e,
		fee: t,
		extraItems: n,
		align: r,
		rowGap: i,
		truncate: a,
		className: W("text-xs @sm:text-sm text-[var(--pc-color-foreground-muted)]", o)
	});
}
// src/ui/PaymentTypeListItem.tsx
function kl({ name: t, nameKeys: n, selectionId: r, presentationPaymentType: i, domSlug: a, logo: c, logoContent: l, logoContentPresentation: u = "mark", logoCompact: d, logoSurface: f = "paymentTypeLogo", limits: p, fee: m, onSelect: h, listStyle: g, compact: _, variant: v = "neutral", appearance: y = "solid", shape: b = "default", showMeta: x = !1, title: S, description: C, descriptionPresentation: w = "description", meta: T, metaPlacement: E = "content", isSelected: D = !1, showSelectedIndicator: ee = !0, bonusLabel: te = null, badges: ne, hasAvailableBonuses: re, interactive: ie = !0, includeDataTheme: O = !0, hoverMode: ae = "self", themeSlot: k, isDisabled: A = !1, isUnavailable: j = !1, balanceLogo: oe = !0, density: se = "default", embedded: ce = !1, embeddedSurfacePosition: P = "middle", actions: F, actionsAlignment: le = "item", interactiveSurface: ue = "item", section: I, actionStopsPropagation: fe = !0, ariaLabel: L, ariaExpanded: pe, ariaControls: me, className: he, animationClassName: z, animationStyle: ge, infoDrawer: _e }) {
	let ve = St(), ye = M(), { resolveTextKey: xe, resolveTextKeys: Se, translateKey: Ce, translateKeys: we } = be(), { formatCurrencyValue: Te } = Xe(), { uiListStyle: Ee, bonuses: De, uiBonuses: Oe, uiBonusesStyle: ke, uiBonusesAvailable: Ae, uiShowFees: je, currency: Me } = Yn(de), { selectPaymentType: Ne } = Qe(), [Pe, Fe] = Z(!1), Ie = ie && !A, Le = S === void 0 ? we(n ?? t) : Ce(S), Re = C ? Ce(C) : null, ze = Ce("aria.logo"), Be = g ?? Ee, Ve = Be === e.GRID, He = d ?? !!_, Ue = ve.token(a ?? t, "item"), Ge = r ?? t, Ke = i ? s({
		paymentType: i,
		id: Ge,
		label: S === void 0 ? Se(n ?? t) : o(Le),
		description: C ? xe(C) : void 0,
		currency: Me,
		formatMoney: Te,
		minimumLabel: xe("field.limits.min.label"),
		maximumLabel: xe("field.limits.max.label"),
		selected: D,
		disabled: A,
		unavailable: j
	}) : null, qe = K(() => {
		Ie && (h ? h(Ge) : (Ne(Ge), Oe && mt(ke) && (re ?? R(De)) ? ye({ to: "/bonus" }) : ye({
			to: "/pt/$id",
			params: { id: Ge }
		})));
	}, [
		De,
		re,
		Ie,
		ye,
		h,
		Ge,
		Ne,
		Oe,
		ke
	]), Je = K((e) => {
		e.stopPropagation(), Fe(!0);
	}, []), Ye = K(() => {
		Fe(!1);
	}, []), Ze = Ae ? te : null, $e = x || te ? /* @__PURE__ */ Q(Ol, {
		limits: p,
		fee: m,
		align: Ve ? "center" : "left",
		rowGap: Ve ? void 0 : "normal",
		extraItems: Ze && !Ve ? [{
			id: "bonus",
			value: Ze
		}] : void 0
	}) : null, et = !!(x && (p?.min || p?.max || je && m?.value)), tt = _e ? {
		label: Ce(_e.ariaLabelKey ?? _e.titleKey),
		title: /* @__PURE__ */ Q(yt, { children: Ce(_e.titleKey) }),
		icon: _e.icon ?? /* @__PURE__ */ Q(on, {})
	} : null, nt = tt ? /* @__PURE__ */ Q(nn, {
		size: "sm",
		variant: "neutral",
		appearance: "ghost",
		"aria-label": tt.label,
		onClick: Je,
		onKeyDown: (e) => {
			e.stopPropagation();
		},
		iconOnly: !0,
		label: tt.label,
		leadingIcon: tt.icon
	}) : null, rt = tt ? /* @__PURE__ */ Q(Xc, {
		isOpen: Pe,
		onClose: Ye,
		title: tt.title,
		children: /* @__PURE__ */ Q("div", {
			"data-pc-ui": "",
			className: "px-[var(--pc-resolved-space-inset-spacious,1rem)] pbs-[var(--pc-resolved-space-inset-compact,0.5rem)] pbe-[var(--pc-resolved-space-inset-spacious,1.5rem)]",
			children: _e?.content
		})
	}) : null, it = Ve ? "grid" : "list", ot = [Le, ze].filter((e) => typeof e == "string" && e.length > 0).join(" "), st = ve.attrs("payment-type-logo", { slug: Ue }), ct = ve.attrs("payment-type-logo-content", { slug: Ue }), lt = u === "inline-control", ut = l ? /* @__PURE__ */ Q("div", {
		"data-pc-ui": "",
		id: ve.id("payment-type-logo", { slug: Ue }),
		...st,
		className: W(st.className, lt ? "flex shrink-0 items-center justify-center" : [Kt(f, it), Pt({
			layout: it,
			compact: He
		})]),
		children: /* @__PURE__ */ Q("span", {
			"data-pc-ui": "",
			...ct,
			className: W(ct.className, "flex items-center justify-center", !lt && Bt({
				layout: it,
				compact: He
			})),
			children: l
		})
	}) : /* @__PURE__ */ Q(We, {
		id: ve.id("payment-type-logo", { slug: Ue }),
		logo: c,
		alt: ot,
		seed: t,
		rootAttributes: st,
		contentClassName: ct.className,
		surface: f,
		listStyle: Be,
		compact: He,
		balanceLogo: oe
	});
	return /* @__PURE__ */ $($n, { children: [/* @__PURE__ */ Q(Mn, {
		compact: _,
		variant: v,
		appearance: y,
		shape: b,
		descriptionPresentation: w,
		meta: T,
		metaPlacement: E,
		isSelected: D,
		showSelectedIndicator: ee,
		badges: ne?.map(({ status: e, ...t }) => ({
			...t,
			content: e && /* @__PURE__ */ Q(B, {
				label: t.label,
				tone: e.tone,
				statusLabel: e.statusLabel,
				showMarker: e.showMarker,
				size: "sm"
			})
		})),
		interactive: ie,
		includeDataTheme: O,
		hoverMode: ae,
		themeSlot: k,
		isDisabled: A,
		isUnavailable: j,
		density: se,
		embedded: ce,
		embeddedSurfacePosition: P,
		actions: F,
		actionsAlignment: le,
		interactiveSurface: ue,
		section: I,
		actionStopsPropagation: fe,
		ariaLabel: L ?? Le,
		ariaExpanded: pe,
		ariaControls: me,
		className: he,
		animationClassName: z,
		animationStyle: ge,
		isGrid: Ve,
		titleContent: /* @__PURE__ */ Q(yt, { children: Le }),
		hasNameSlot: (S ?? t).trim().length > 0,
		descriptionContent: /* @__PURE__ */ Q(yt, { children: Re }),
		hasDescriptionSlot: typeof C == "string" && C.trim().length > 0,
		bonusLabel: Ze,
		limitMeta: $e,
		hasVisibleLimitMeta: et,
		logoNode: ut,
		infoAction: nt,
		hasInfoAction: !!_e,
		onSelect: qe,
		hooks: Object.fromEntries(dn.map((e) => [e, {
			...ve.attrs(e, { slug: Ue }),
			id: ve.id(e, { slug: Ue })
		}])),
		renderPrimaryContent: Ke ? (e) => /* @__PURE__ */ Q(N, {
			id: "paymentTypeItem",
			model: Ke,
			actions: at,
			children: e
		}) : void 0
	}), rt] });
}
// src/ui/SelectableListLayout.tsx
var Al = {
	"bonus-list": "bonus-picker",
	"payment-types-list": "payment-type-picker"
}, jl = { staggerMode: "compressed-tail" };
function Ml({ surface: t, listStyle: n, itemCount: r, children: i, animateItems: a = !1, compact: o, domScope: s, inDrawer: c = !1, itemAppearance: l, itemVariant: u = "neutral", stacked: d = !1, themeSlot: f }) {
	let p = St(), m = s ? { slug: p.token(s, "list") } : void 0, h = c ? e.LIST : n;
	return /* @__PURE__ */ Q(Wr, {
		id: m ? p.id(t, m) : void 0,
		rootAttributes: p.attrs(t, m),
		className: "w-full",
		contentAttributes: p.attrs(`${t}-content`, m),
		contentClassName: a ? xn : void 0,
		contentStyle: a ? Nn(jl) : void 0,
		listStyle: h === e.GRID ? "grid" : "list",
		compact: o,
		stacked: d || c,
		inDrawer: c,
		children: i((e) => ({
			listStyle: h,
			compact: o,
			variant: u,
			appearance: l ?? (c ? "outline" : "solid"),
			themeSlot: f ?? (c ? Al[t] : void 0),
			animationClassName: a ? Sn : void 0,
			animationStyle: a ? _n(e, r, "forward", jl) : void 0
		}))
	});
}
// src/ui/BonusTerms.tsx
function Nl({ termsKey: e }) {
	let { translateKey: t } = be(), n = t(e);
	return /* @__PURE__ */ Q(Zi, { content: n });
}
// src/ui/BonusCloseNotice.tsx
function Pl({ reasons: e, align: t = "left", tone: n = "hint" }) {
	let { translateKey: r } = be(), { formatCurrencyValue: i } = Xe(), a = Y(() => e.map((e, t) => ({
		key: `${e.type}-${"delta" in e ? String(e.delta) : String(t)}`,
		label: Ce(e, r, i)
	})), [
		i,
		e,
		r
	]);
	return /* @__PURE__ */ Q(En, {
		items: a,
		tone: n,
		align: t
	});
}
// src/ui/BonusesList.tsx
var Fl = "bonus.terms.title", Il = "__cashier_bonus_skip__", Ll = "skip";
function Rl({ bonuses: t, selectedBonusCode: n, onSelect: r, onSkip: i, selectable: a = !0, showSkipOption: o = !1, isSkipSelected: s = !1, listStyle: c, inDrawer: l, domScope: u, closeReasonPlacement: d = "meta", ...f }) {
	let { uiListStyle: p, checkoutState: m } = Yn(de), { translateKey: h } = be(), { formatCurrencyValue: g } = Xe(), _ = ve(c ?? p), v = !l && _ === e.GRID, y = [...o && t.some(({ status: e }) => e === "available") ? [{ type: "skip" }] : [], ...t.map((e) => ({
		type: "bonus",
		availability: e
	}))];
	return /* @__PURE__ */ Q(Ml, {
		...f,
		surface: "bonus-list",
		listStyle: _,
		domScope: u,
		inDrawer: l,
		itemCount: y.length,
		children: (e) => y.map((t, o) => {
			if (t.type === "skip") return /* @__PURE__ */ Q(kl, {
				domSlug: Ll,
				name: Il,
				title: "",
				description: "bonus.interactive_prompt.no_bonus",
				logoContent: /* @__PURE__ */ Q(wt, { className: "h-full w-full" }),
				logoSurface: "bonusLogo",
				onSelect: i ? () => {
					i();
				} : void 0,
				isSelected: a && s,
				interactive: !!i,
				...e(o)
			}, Il);
			let { bonus: c, status: l, reasons: u } = t.availability, f = l !== "available", p = v && f ? u.map((e, t) => ({
				id: `bonus-reason-${c.code}-${String(t)}`,
				label: Ce(e, h, g),
				variant: l === "close" ? "success" : "neutral"
			})).filter((e) => !!e.label) : [], _ = !v && f && (l === "close" || d === "meta") ? /* @__PURE__ */ Q(Pl, {
				reasons: u,
				tone: l === "close" ? "hint" : "neutral"
			}) : null, y = !v && f && l !== "close" && d === "info" ? /* @__PURE__ */ Q(Pl, {
				reasons: u,
				tone: "neutral"
			}) : null, b = c.termsAndConditions, x = _ ? /* @__PURE__ */ Q("div", {
				"data-pc-ui": "",
				className: "flex flex-col gap-1",
				children: _
			}) : null, S = b || y ? {
				titleKey: Fl,
				content: /* @__PURE__ */ $("div", {
					"data-pc-ui": "",
					className: "flex flex-col gap-3",
					children: [y, b && /* @__PURE__ */ Q(Nl, { termsKey: b })]
				})
			} : void 0;
			return /* @__PURE__ */ Q(kl, {
				domSlug: c.code,
				name: c.code,
				title: c.title,
				description: c.description,
				logo: c.logo,
				logoSurface: "bonusLogo",
				onSelect: f ? void 0 : r,
				isSelected: a && (m?.phase === "pending" ? m.requestedOfferId : n) === c.code,
				interactive: !f,
				isUnavailable: f,
				meta: x,
				badges: p.length > 0 ? p : void 0,
				infoDrawer: S,
				...e(o)
			}, c.code);
		})
	});
}
// src/utils/interactivePrompt.tsx
function zl(e, t, n) {
	if (!t) return;
	let r = e(t);
	if (r && r !== t) return Object.entries(n ?? {}).reduce((e, [t, n]) => ke(e, t, n), r);
}
function Bl(e, t, n, r) {
	return zl(e, t, r) ?? n;
}
function Vl(e, t, n, r) {
	if (!t) return n;
	let i = e(t);
	return !i || i === t ? n : r ? il(i, r) : i;
}
var Hl = (e) => /* @__PURE__ */ Q(Ur, { className: e }), Ul = ({ translateKey: e }) => ({
	legacyTitle: e("cta.choose_payment_type"),
	titleKey: "cta.interactive_prompt.choose_payment_type.title",
	bodyKey: "cta.interactive_prompt.choose_payment_type.desc",
	icon: Hl()
}), Wl = ({ translateKey: e }) => ({
	legacyTitle: e("payment.enter_details"),
	titleKey: "payment.interactive_prompt.enter_details",
	bodyKey: "interactive_prompt.payment_details.form.body",
	icon: /* @__PURE__ */ Q(At, {})
}), Gl = ({ translateKey: e }) => ({
	legacyTitle: e("payment.info_details"),
	titleKey: "payment.interactive_prompt.info_details",
	bodyKey: "interactive_prompt.payment_details.info.body",
	icon: /* @__PURE__ */ Q(on, {})
}), Kl = (e) => e.toFixed(2).replace(/\.?0+$/, "");
// src/components/InteractivePromptHeader.tsx
function ql({ content: e, forceVisible: t = !1, messageId: n, className: r, inSurfaceStack: i = !1 }) {
	let { uiInteractivePrompts: a, uiPaymentMethodSwitcher: o, uiUserBalance: s, debug: c } = Yn(de), { translateKey: l } = be(), u = Y(() => (e?.actions ?? []).flatMap((e) => {
		let t = c && e.labelKey ? e.labelKey : Bl(l, e.labelKey, e.legacyLabel);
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
	let d = Bl(l, e.titleKey, e.legacyTitle, e.titleValues) ?? e.legacyTitle, f = c && e.titleKey ? e.titleKey : d;
	e.preferLegacyTitle && e.legacyTitle && (d = e.legacyTitle, f = e.legacyTitle), c && e.titleKey && (d = e.titleKey, f = e.titleKey);
	let p = c && e.bodyKey ? e.bodyKey : Vl(l, e.bodyKey, e.legacyBody, e.bodyValues) ?? e.legacyBody;
	e.preferLegacyBody && e.legacyBody && (p = e.bodyValues ? al(e.legacyBody, e.bodyValues) : e.legacyBody);
	let m = !i && !o && !s, h = e.tone ?? "neutral", g = h === "neutral" || h === "default" ? "secondary-tinted" : void 0;
	return /* @__PURE__ */ Q(Jt, {
		className: W(m && "pbs-[var(--pc-resolved-space-stack-gap-compact,0.5rem)]", r),
		title: f,
		titleText: d,
		messageId: n,
		body: p,
		meta: e.meta,
		icon: e.icon,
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
// src/utils/bonusInteraction.ts
var Jl = .001, Yl = ({ amount: e, fullClaimAmount: t, claimPercentage: n }) => typeof e == "number" && typeof t == "number" ? e >= t - Jl : typeof n == "number" && n >= 99.999, Xl = (e) => typeof e != "number" || !Number.isFinite(e) ? "0" : String(Math.min(99, Math.round(e))), Zl = (e, t) => {
	let n = Object.keys(e), r = Object.keys(t);
	return n.length === r.length && n.every((n) => e[n] === t[n]);
}, Ql = (e, t, n = (e, t) => e === t) => !!e && e?.paymentTypeName === t.paymentTypeName && e.method === t.method && n(e.amount, t.amount), $l = (e, t) => e === t ? !0 : !e || !t ? !1 : e.paymentTypeName === t.paymentTypeName && e.method === t.method && e.amount === t.amount && e.hasHostedFields === t.hasHostedFields && Zl(e.values, t.values), eu = (e, t, n) => Ql(e, t) ? {
	...e,
	amount: n,
	values: {
		...e.values,
		amount: n
	}
} : e, tu = ({ runtime: e }) => {
	let t = Qn(e.ordinaryForm.subscribe, e.ordinaryForm.getSnapshot, e.ordinaryForm.getSnapshot), n = Qn(e.subscribe, e.getSnapshot, e.getSnapshot), { values: r, setValues: i } = Bn();
	return J(() => {
		if (!["paymentDetails", "paymentConfirmation"].includes(n.presentation.screen)) return;
		let e = t.values;
		(Object.keys(r).length !== Object.keys(e).length || Object.entries(e).some(([e, t]) => r[e] !== t)) && i({ ...e }, !1);
	}, [
		t.values,
		n.presentation.screen,
		r,
		i
	]), null;
}, nu = {
	before: "top",
	after: "bottom"
}, ru = (e, t) => e.screen !== "paymentDetails" && e.screen !== "paymentConfirmation" ? t : [...e.fields, ...e.resultFields].map((e) => {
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
			orientation: e.description.placement ? nu[e.description.placement] : n?.notification?.orientation
		} } : {}
	};
}), iu = (e) => {
	let { payment: t, paymentStatusMessage: n, makePayment: r, makeWalletPayment: i, isPaymentFailed: a, isPaymentPending: o, isPaymentSuccessful: s } = w(), c = tl();
	return {
		makePayment: K((t, n) => r({
			body: t,
			path: e,
			attemptGeneration: n
		}), [r, e]),
		makeWalletPayment: K((t, n, r) => i({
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
}, au = "pc-cashier-theme-refresh";
function ou(e, t) {
	let [n, r] = Z(0);
	return q(() => {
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
		f?.addEventListener(au, s);
		let p = n.ownerDocument.fonts;
		p?.addEventListener("loadingdone", s), p?.ready.then(s);
		let m = (e) => {
			e.target instanceof i.HTMLLinkElement && e.target.rel === "stylesheet" && s();
		};
		return n.ownerDocument.addEventListener("load", m, !0), () => {
			o = !0, u.disconnect(), a && i.cancelAnimationFrame(a), f?.removeEventListener(au, s), p?.removeEventListener("loadingdone", s), n.ownerDocument.removeEventListener("load", m, !0);
		};
	}, [t, e]), n;
}
// src/components/BrowserWalletControl.tsx
function su({ descriptor: e, locale: t, disabled: n, loading: r, blockedMessageKey: i, size: a = "md", onApprove: o }) {
	let { translateKey: s } = be(), c = X(null), l = X(!1), u = n || r, d = X({
		onApprove: o,
		disabled: u
	}), { data: f, isError: p } = et(e), [m, h] = Z(null), [g, _] = Z(null), [v, y] = Z(), [b, x] = Z(0), S = ou(c, !!e);
	J(() => {
		d.current = {
			onApprove: o,
			disabled: u
		};
	}, [u, o]), J(() => {
		let t = c.current, n = t?.ownerDocument.defaultView;
		if (!t || !n || !e) return;
		let r = n.requestAnimationFrame(() => {
			let e = G(t, { tokenName: null });
			_(e === "dark" ? "white" : "black");
		});
		return () => {
			n.cancelAnimationFrame(r);
		};
	}, [e, S]), J(() => {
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
	]), J(() => {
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
		className: W("relative w-full min-w-0", a === "xl" ? "h-[var(--pc-size-button-height,2.75rem)]" : "h-[var(--pc-size-button-height,2.25rem)]"),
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
				children: /* @__PURE__ */ Q(nn, {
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
var cu = async (e, t, n, r) => {
	r();
	let i = await e.open(t);
	if (!i) return null;
	r();
	let a = await i.handoff(n);
	return r(), a;
};
// src/components/PaymentFieldBinding.tsx
function lu({ kind: e, name: t, options: n = [], validation: r, validationMode: i = "local", onChange: a, error: o, formattingAdapter: s, ...c }) {
	let { value: l, control: u } = Un({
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
	if (e === "toggle") return /* @__PURE__ */ Q(Rn, {
		kind: "toggle",
		control: {
			...d,
			checked: !!l
		}
	});
	let f = typeof l == "number" || typeof l == "string" ? l : "";
	return e === "select" ? /* @__PURE__ */ Q(Rn, {
		kind: "select",
		control: {
			...d,
			value: f
		},
		options: n
	}) : /* @__PURE__ */ Q(Rn, {
		kind: "input",
		control: {
			...d,
			value: f,
			formattingAdapter: s
		}
	});
}
// src/components/PaymentFieldList.tsx
var uu = "amount", du = (e, t, n) => {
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
}, fu = ({ isAmountField: e, isCheckboxField: t, isInputField: n, isLastRenderableField: r, reserveInputMessageSpace: i, reserveCheckboxMessageSpace: a, reserveLastCheckboxMessageSpace: o, reserveLastAmountMessageSpace: s }) => e ? r && s : t ? r ? o : a : n && i, pu = ({ fields: e, validationMode: t = "local", amountValidationMode: n = t, textMode: r = "keys", translateKey: i, translateKeys: a, disabled: o = !1, amountError: s, amountFieldId: c = uu, renderBelowFieldContent: l, belowFieldContentClassName: u = Nt, belowFieldContentInheritsTheme: d = !0, renderBeforeField: f, renderAfterField: p, renderAfterFieldRow: m, renderAmountAndDetails: g, animateRows: _ = !1, animationStartIndex: v = 0, animationTotalCount: y, animationDirection: b = "forward", reserveInputMessageSpace: x = !1, reserveCheckboxMessageSpace: C = !1, reserveLastCheckboxMessageSpace: w = !1, reserveLastAmountMessageSpace: T = !1, addFirstFieldTopPadding: E = !0, addLastFieldBottomPadding: D = !0, allowReservedLastFieldBottomPadding: ee = !1, reserveTrailingActionClearance: te = !1, submitUnrenderedFields: ne = !1 }) => {
	let re = r === "resolved" ? (e) => e ?? "" : i, ie = r === "resolved" ? (e) => typeof e == "string" ? e : e?.[0] ?? "" : a, O = St(), { setFieldValue: ae, setValues: k, values: A } = Bn(), j = ht(), M = Ze(he(e, A), A), oe = er(e, A), se = oe.map((e) => `${e.fieldId}=${e.value}`).join("");
	q(() => {
		oe.length !== 0 && k((e) => ({
			...e,
			...Object.fromEntries(oe.map(({ fieldId: e, value: t }) => [e, t]))
		}), !1);
	}, [se]);
	let ce = (e) => !!e.id && !e.hidden && Ee(e, A).visible, N = M.findIndex(ce), P = M.reduce((e, t, n) => ce(t) ? n : e, -1);
	return /* @__PURE__ */ Q($n, { children: ((e) => {
		if (!g) return e;
		let t = M.findIndex((e) => e.id === c && ce(e));
		return g(e[t] ?? null, e.filter((e, n) => e !== null && n !== t));
	})(M.map((e, r) => {
		let g = e.id;
		if (!g) return null;
		let k = () => !ne || !Object.hasOwn(A, g) ? null : /* @__PURE__ */ Q("input", {
			"data-pc-ui": "",
			type: "hidden",
			name: g,
			value: L(A[g]),
			"data-payment-field-unrendered": g
		}, g);
		if (e.hidden) return k();
		let M = Ee(e, A);
		if (!M.visible) return k();
		let oe = j(g, "field"), se = O.id("payment-field", { slug: oe }), ce = r === N, F = r === P, le = m?.(g, { isLastRenderableField: F }), ue = e.labelKeys ?? e.label ?? g, I = ie(ue), de = t === "external" ? e.validation : S(e.validation, a), fe = e.type, R = fe === "checkbox", pe = fe === "select", me = fe === "display", he = fe === "qrcode", z = g === c, ge = !R && !pe && !me && !he && !z, _e = g === "iban" || !!de?.iban?.value, ve = !R && _e ? h : void 0, ye = e.placeholder ? re(e.placeholder) : void 0, be = pe ? A[g] : void 0, xe = pe ? du(M.options ?? e.options, re, typeof be == "string" && be !== "" ? void 0 : ye ?? "") : null, Se = z ? s : void 0, Ce = f?.(g), we = l?.(g), Te = !!le, De = fu({
			isAmountField: z,
			isCheckboxField: R,
			isInputField: ge,
			isLastRenderableField: F,
			reserveInputMessageSpace: x,
			reserveCheckboxMessageSpace: C,
			reserveLastCheckboxMessageSpace: w,
			reserveLastAmountMessageSpace: T
		}) && !(z && Te), Oe = D && F && (!De || ee) && !(z && we) && !Te, ke = te && F && !Te, Ae;
		(ke || Oe) && (Ae = ke ? "pb-4" : "pb-3");
		let je = E && ce ? "pt-3" : void 0, Me = pe ? "select" : "input", Ne = z ? "text" : fe ?? "text", Pe;
		Pe = me ? /* @__PURE__ */ Q(Rn, {
			kind: "display",
			fieldId: g,
			label: I,
			value: e.defaultValue ?? "",
			copyLabel: i("cta.copy"),
			copiedLabel: i("cta.copied"),
			copyErrorLabel: a(["error.copy_failed", "error.unknown"])
		}) : he ? /* @__PURE__ */ Q(Rn, {
			kind: "qrcode",
			copyLabel: i("cta.copy"),
			copiedLabel: i("cta.copied"),
			copyErrorLabel: a(["error.copy_failed", "error.unknown"]),
			fieldId: g,
			label: I,
			value: e.defaultValue ?? ""
		}) : /* @__PURE__ */ Q(lu, {
			kind: R ? "toggle" : Me,
			label: I,
			id: se,
			name: g,
			validation: de,
			validationMode: z ? n : t,
			error: Se,
			disabled: o,
			belowFieldContent: we,
			belowFieldContentClassName: z && we ? "mt-[var(--pc-internal-amount-panel-inset,0.75rem)]" : u,
			belowFieldContentInheritsTheme: d,
			formattingAdapter: ve,
			placeholder: ye,
			reserveMessageSpace: De,
			type: R || pe ? void 0 : Ne,
			inputMode: z ? "numeric" : void 0,
			pattern: z ? "[0-9]*" : void 0,
			options: xe ?? void 0,
			onChange: z ? (e) => {
				let t = A[g], r = pt(typeof t == "string" ? t : "", e.currentTarget.value);
				ae(g, r, n === "external");
			} : void 0
		});
		let Fe = O.attrs("payment-field-row", { slug: oe }), Ie = _ ? Pn({
			index: v + r,
			total: y,
			direction: b
		}) : void 0;
		return /* @__PURE__ */ Q(Wn, {
			fieldId: g,
			attributes: {
				...Fe,
				id: O.id("payment-field-row", { slug: oe }),
				className: [
					Fe.className,
					"flex flex-col w-full",
					je,
					Ae,
					_ ? wn : void 0
				].filter(Boolean).join(" "),
				style: Ie
			},
			before: Ce,
			after: p?.(g, { isLastRenderableField: F }),
			afterRow: le,
			afterRowAttributes: {
				className: ["flex min-w-0 w-full flex-col", _ ? wn : void 0].filter(Boolean).join(" "),
				style: Ie
			},
			children: Pe
		}, g);
	})) });
};
// src/components/AmountErrorAlert.tsx
function mu({ message: e, id: t }) {
	return /* @__PURE__ */ Q(ql, {
		forceVisible: !0,
		inSurfaceStack: !0,
		messageId: t,
		content: {
			legacyTitle: e,
			preferLegacyTitle: !0,
			tone: "danger",
			icon: /* @__PURE__ */ Q(kt, {})
		}
	});
}
// src/components/SuggestedAmountButtons.tsx
function hu({ suggestions: e, activeSuggestion: t, formatLabel: n, amountLimits: r, isSuggestionSupported: i, disabled: a = !1, ...o }) {
	let s = St(), c = ht();
	return /* @__PURE__ */ Q(jn, {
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
				disabled: a || !(i ? i(e) : vt(e, { limits: r }).isValid)
			};
		})
	});
}
// src/lib/hostedFields.ts
var gu = /* @__PURE__ */ function(e) {
	return e.INIT = "INIT", e.TOKENIZE = "TOKENIZE", e.LAYOUT = "HF_LAYOUT", e.FORM_DATA = "HF_FORM_DATA", e.FORM_STATE = "HF_FORM_STATE", e.CARD_BRAND = "HF_CARD_BRAND", e.AUTO_FOCUS_NEXT = "HF_AUTO_FOCUS_NEXT", e.CAPABILITIES = "HF_CAPABILITIES", e.READY = "HF_READY", e.ERROR = "HF_ERROR", e.RESET = "RESET", e;
}({}), _u = 5, vu = (e) => ({
	groupedCardInputs: e?.groupedCardInputs === !0,
	fieldOverrides: e?.fieldOverrides === !0,
	expiryDateValidation: e?.expiryDateValidation === !0,
	...e?.themeCss === void 0 ? {} : { themeCss: e.themeCss }
}), yu = "hosted_fields.title", bu = Object.freeze(["allow-scripts", "allow-same-origin"]), xu = "error.hosted_fields_error_received", Su = 5e3, Cu = 250, wu = 3e4, Tu = 20, Eu = 120, Du = Object.freeze({
	border: "0",
	width: "100%",
	height: "100%",
	display: "block",
	backgroundColor: "transparent",
	colorScheme: "normal"
}), Ou = "hf-merchant-fonts", ku = "--hf-font-family", Au = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Helvetica Neue', sans-serif", ju = (e) => {
	if (!e || typeof e != "object") return !1;
	let t = e;
	return !(typeof t.type != "string" || !Object.values(gu).includes(t.type));
}, Mu = (e) => {
	let t = e.document ?? (typeof document < "u" ? document : void 0);
	if (!t) throw Error("createHostedFieldsIframe requires a Document instance.");
	let n = t.createElement("iframe");
	n.title = u(e.title) ?? "hosted_fields.title", e.ariaLabel && n.setAttribute("aria-label", e.ariaLabel), n.name = e.name ?? "cashier-hosted-fields", e.className && (n.className = e.className);
	let r = bu.join(" ");
	r && n.setAttribute("sandbox", r);
	let i = u(e.allow);
	i && n.setAttribute("allow", i), e.referrerPolicy && (n.referrerPolicy = e.referrerPolicy), n.setAttribute("src", e.src), n.setAttribute("loading", "eager");
	let a = {
		...Du,
		...e.styles ?? {}
	};
	if (Object.assign(n.style, a), n.setAttribute("frameborder", "0"), e.attributes) for (let [t, r] of Object.entries(e.attributes)) r != null && n.setAttribute(t, String(r));
	return n;
}, Nu = (e, t, n) => {
	let r = n ?? e.getAttribute("src") ?? e.src, i = u(r) ?? "";
	if (i.length === 0) throw Error("Hosted fields iframe requires a target origin. Set controller.targetOrigin or iframe src.");
	if (i === "*") throw Error("Hosted fields target origin cannot be a wildcard (*).");
	let a;
	try {
		a = new URL(i, t.location.href);
	} catch {
		throw Error(`Invalid hosted fields target origin: ${i}`);
	}
	if (!a.protocol || a.origin === "null") throw Error(`Hosted fields target origin must resolve to a valid origin. Received: ${i}`);
	return a.origin;
}, Pu = (e) => {
	let { container: t, iframe: n } = e, r = n.document ?? t.ownerDocument, i = Mu({
		...n,
		document: r
	}), a = r.defaultView ?? void 0, o = i.getAttribute("src") ?? n.src;
	i.removeAttribute("src");
	let s = Fu({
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
}, Fu = (e) => {
	let { iframe: t } = e, n = e.win ?? (typeof window < "u" ? window : void 0);
	if (!n) throw Error("Hosted fields controller requires a Window instance.");
	let r = Nu(t, n, e.targetOrigin), i = {}, a = !1, o = !1, s = !1, c = !1, l = 0, d = null, f = null, p = {}, m = null, h = null, g = null, _ = null, v = 0, y = !1, b = !1, x = !1, S = null, C = (e) => {
		S &&= (n.clearTimeout(S.timeoutId), e && S.reject(e), null);
	}, w = (e) => {
		if (a) return;
		let n = t.contentWindow;
		n && n.postMessage(e, r);
	}, T = (e) => {
		if (!o && !e?.force || !m || M()?.URL === "about:blank") return;
		let { fields: t, debugMode: n, fonts: r, uiTheme: i, css: a, autoFocusNextField: s, pciTenantId: c, uiGroupCardInputs: l } = m, u = {
			type: "INIT",
			protocolVersion: m.protocolVersion ?? _u,
			debugMode: !!n,
			fields: t ?? void 0,
			autoFocusNextField: s,
			fonts: r ?? void 0,
			theme: i ?? void 0,
			css: p.themeCss === !0 ? a ?? void 0 : void 0,
			tenantId: c,
			...l === void 0 ? {} : { uiGroupCardInputs: l }
		}, d = JSON.stringify(u);
		(e?.bypassSignature || g !== d) && (g = d, w(u), p.themeCss !== !0 && typeof i?.["--hf-font-family"] == "string" && w({
			type: "INIT",
			protocolVersion: u.protocolVersion,
			theme: i
		}));
	}, E = () => {
		_ &&= (n.clearTimeout(_), null), v = 0;
	}, D = () => {
		if (a || !m || d || b) return;
		b = !0;
		let t = l;
		e.onStartupStalled?.(() => !a && t === l && m !== null && d === null);
	}, ee = () => {
		l += 1, E(), C(/* @__PURE__ */ Error("Hosted fields document reloaded before response.")), o = !1, s = !1, g = null, d = null, f = null, p = {}, x = !1, b = !1, i.onLoading?.("navigation");
	}, te = () => {
		let e = t.getAttribute("src");
		if (y || !t.isConnected || M()?.URL !== "about:blank" || !e) return !1;
		try {
			if (new URL(e, n.location.href).origin !== r) return !1;
		} catch {
			return !1;
		}
		return y = !0, ee(), c = !1, t.setAttribute("src", e), ne(), !0;
	}, ne = () => {
		if (!m || d || _) return;
		v = s ? Tu : Eu;
		let e = () => {
			if (_ = null, !m || d) v = 0;
			else if (v <= 0) {
				if (te()) return;
				x ? _ = n.setTimeout(() => {
					_ = null, D();
				}, wu) : D();
			} else T({
				force: !0,
				bypassSignature: !0
			}), --v, _ = n.setTimeout(e, Cu);
		};
		_ = n.setTimeout(e, Cu);
	}, re = () => {
		o || (o = !0, i.onReady?.());
	}, ie = () => {
		s || (s = !0, v = Tu);
	}, O = () => {
		ie(), re(), g = null, T({ force: !0 }), ne();
	}, ae = () => {
		M()?.URL !== "about:blank" && (c && ee(), c = !0, ie(), d || (g = null), T({ force: !0 }), ne());
	}, k = (e) => {
		if (!S) return;
		if (!e) {
			C(/* @__PURE__ */ Error("No form data received from hosted fields iframe."));
			return;
		}
		let { resolve: t } = S;
		C(), t(e);
	}, A = (e) => {
		if (!S) {
			d || D();
			return;
		}
		let t = u(e.message) ?? xu;
		C(Error(t));
	}, j = (e) => {
		let t = p.themeCss === !0;
		p = vu(e.capabilities), i.onCapabilities?.(p, e), !t && p.themeCss === !0 && g !== null && m?.css && T({ force: !0 });
	}, M = () => {
		try {
			let e = t.contentWindow?.document;
			return e?.URL, e ?? null;
		} catch {
			return null;
		}
	}, oe = (e) => {
		let t = M();
		t && Ku(e.fonts, { document: t }), i.onInit?.(e.fonts, e);
	}, se = (e) => {
		if (e.source !== t.contentWindow || e.origin !== r || !ju(e.data)) return;
		let n = e.data;
		x = !0, n.type === "INIT" && oe(n), n.type === "HF_READY" && O(), n.type === "HF_CAPABILITIES" && j(n), n.type === "HF_LAYOUT" && n.layout && Number.isFinite(n.layout.containerHeight) && n.layout.containerHeight > 0 && (E(), re(), d = n.layout, i.onLayout?.(n.layout, n)), n.type === "HF_FORM_DATA" && k(n.formData), n.type === "HF_FORM_STATE" && (f = n.formState ?? null), n.type === "HF_ERROR" && A(n), i.onMessage?.(n);
	};
	return n.addEventListener("message", se), t.addEventListener("load", ae), {
		configure: (e) => {
			if (a) return;
			let t = e ? {
				debugMode: e.debugMode,
				fields: e.fields ?? null,
				fonts: e.fonts ?? null,
				uiTheme: e.uiTheme ?? null,
				css: e.css ?? null,
				protocolVersion: e.protocolVersion,
				pciTenantId: e.pciTenantId,
				autoFocusNextField: e.autoFocusNextField,
				uiGroupCardInputs: e.uiGroupCardInputs
			} : null, n = JSON.stringify(t);
			if (n === h) return;
			let r = (e) => JSON.stringify(e, (e, t) => e === "groupLabel" ? void 0 : t), c = d !== null && r(m?.fields) === r(t?.fields) && m?.pciTenantId === t?.pciTenantId && m?.protocolVersion === t?.protocolVersion;
			if (l += 1, h = n, m = t, b = !1, E(), g = null, !c) {
				let e = d !== null;
				d = null, e && (o = !1, i.onLoading?.("configuration"));
			}
			m && (T({ force: s && !o }), ne());
		},
		tokenize: (e) => {
			if (a) return Promise.reject(/* @__PURE__ */ Error("Hosted fields controller destroyed before response."));
			if (!o) return Promise.reject(/* @__PURE__ */ Error("Hosted fields iframe is not ready."));
			if (S) return Promise.reject(/* @__PURE__ */ Error("Hosted fields tokenization already pending."));
			if (!t.contentWindow) return Promise.reject(/* @__PURE__ */ Error("Hosted fields iframe window unavailable."));
			let r = e?.timeoutMs ?? Su;
			return new Promise((t, i) => {
				S = {
					resolve: t,
					reject: i,
					timeoutId: n.setTimeout(() => {
						S = null, i(/* @__PURE__ */ Error("No response from hosted fields iframe."));
					}, r)
				}, w({
					type: "TOKENIZE",
					saveAccount: e?.saveAccount
				});
			});
		},
		destroy: () => {
			a || (a = !0, o = !1, C(/* @__PURE__ */ Error("Hosted fields controller destroyed before response.")), n.removeEventListener("message", se), t.removeEventListener("load", ae), E(), i = {}, m = null, d = null, f = null);
		},
		setCallbacks: (e) => {
			a || (i = e ?? {});
		},
		isReady: () => o,
		getLastLayout: () => d,
		getLastFormState: () => f,
		getCapabilities: () => p,
		reset: () => {
			f = null, w({ type: "RESET" });
		}
	};
}, Iu = /* @__PURE__ */ new Set([
	"woff2",
	"woff",
	"truetype",
	"opentype"
]), Lu = /* @__PURE__ */ new Set([
	"auto",
	"block",
	"swap",
	"fallback",
	"optional"
]), Ru = (e) => {
	let t = e.split(r)[0]?.toLowerCase() ?? "";
	if (t.endsWith(".woff2")) return "woff2";
	if (t.endsWith(".woff")) return "woff";
	if (t.endsWith(".ttf") || t.endsWith(".ttc")) return "truetype";
	if (t.endsWith(".otf")) return "opentype";
	if (t.startsWith("data:font/woff2")) return "woff2";
	if (t.startsWith("data:font/woff")) return "woff";
	if (t.startsWith("data:font/ttf") || t.startsWith("data:font/truetype")) return "truetype";
	if (t.startsWith("data:font/otf") || t.startsWith("data:font/opentype")) return "opentype";
}, zu = (e) => {
	if (!e) return null;
	let t = u(e);
	return t && (l.test(t) || v.test(t)) ? t : null;
}, Bu = (e) => {
	if (e) return Iu.has(e) ? e : void 0;
}, Vu = (e) => e && Lu.has(e) ? e : "swap", Hu = (e) => {
	if (!e || e.length === 0) return [];
	let t = [];
	for (let n of e) {
		let e = u(n.family) ?? "";
		if (!e) continue;
		let r = [];
		for (let e of n.sources) {
			let t = zu(e.url);
			if (!t) continue;
			let n = Bu(e.format) ?? Ru(t);
			r.push({
				url: t,
				format: n,
				weight: e.weight,
				style: e.style === "italic" ? "italic" : "normal",
				display: Vu(e.display)
			});
		}
		r.length !== 0 && t.push({
			family: e,
			sources: r
		});
	}
	return t;
}, Uu = (e) => {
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
}, Wu = (e) => {
	let t = e.getElementById(Ou);
	t?.parentNode && t.parentNode.removeChild(t);
}, Gu = (e, t) => {
	let n = e.documentElement;
	if (t.length === 0) {
		n.style.setProperty(ku, Au);
		return;
	}
	let r = [Array.from(new Set(t.map((e) => e.family))).map((e) => JSON.stringify(e)).join(", "), Au].join(", ");
	n.style.setProperty(ku, r);
}, Ku = (e, t) => {
	let n = null;
	if (t?.document) n = t.document;
	else {
		let e = globalThis.document;
		e && (n = e);
	}
	if (!n) return;
	Wu(n);
	let r = Hu(e);
	if (Gu(n, r), r.length === 0) return;
	let i = n.getElementsByTagName("head").item(0);
	if (!i) return;
	let a = Uu(r);
	if (!a) return;
	let o = n.createElement("style");
	o.id = Ou, o.append(n.createTextNode(a)), i.appendChild(o);
}, qu = "--hf-font-family", Ju = {
	background: "background",
	text: "foreground",
	placeholder: "placeholder",
	"label-text": "label-foreground"
}, Yu = new Set(Object.values(Ju).map((e) => `--pc-color-input-${e}`)), Xu = [
	"invalid-background",
	"invalid-background-hover",
	"invalid-border",
	"invalid-focus-ring",
	"invalid-foreground",
	"invalid-placeholder"
], Zu = new Set(Xu.map((e) => `--pc-color-input-${e}`)), Qu = ["border", "border-hover"], $u = new Set(Qu.map((e) => `--pc-color-input-${e}`)), ed = ["danger-error-foreground", "error-foreground"], td = new Set(ed.map((e) => `--pc-color-input-${e}`)), nd = /* @__PURE__ */ new Set([
	...Yu,
	...td,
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
]), rd = (e) => {
	let t = e?.closest(".pc-ui__credit-card-panel"), n = e?.ownerDocument.defaultView;
	if (!e || !t?.dataset.pcInputContext || !n) return;
	let r = new Set(t.dataset.pcInputContext.split(" ")), { theme: i } = t.dataset, a = !!(i && i !== "neutral" && i !== "brandless-card"), o = n.getComputedStyle(t), s = n.getComputedStyle(e), c = {
		overrides: {},
		defaults: {},
		...a ? { branded: !0 } : {}
	};
	for (let [e, t] of Object.entries(Ju)) {
		if (!r.has(e)) continue;
		let n = `--pc-color-input-${t}`, i = s.getPropertyValue(n).trim();
		if (!i || i.includes("var(--pc-color-credit-card-panel-")) continue;
		let a = o.getPropertyValue(`--pc-color-credit-card-panel-input-${t}`).trim() ? c.overrides : c.defaults;
		a[n] = i;
	}
	let l = (e) => !!s.getPropertyValue(`--_pc-explicit-input-${e}`).trim(), u = r.has("error-override"), d = u || r.has("error-contrast"), f = [
		...ed.filter((e) => d || l(e)),
		...r.has("background") ? [
			"background-hover",
			"background-active",
			"disabled-background",
			"readonly-background"
		] : [],
		...a ? [...Qu, ...Xu] : [],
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
		let r = td.has(t), i = r || a && Zu.has(t), d = r && u || i && l(e), f = a && $u.has(t) && (o.getPropertyValue(`--pc-resolved-card-input-${e}`).trim() || l(e) || s.getPropertyValue(`--_pc-explicit-card-input-${e}`).trim()), p = d || f ? c.overrides : c.defaults;
		p[t] = n;
	}
	return c;
}, id = (e) => {
	if (typeof e == "string") return e.trim() || void 0;
}, ad = (e) => {
	if (!e) return;
	let t = e;
	return id(t.fontFamily) ?? id(t[qu]) ?? id(t["hf-font-family"]);
}, od = /* @__PURE__ */ new Set([
	"--pc-color-input-error-foreground",
	"--pc-color-input-helper-foreground",
	"--pc-color-input-label-foreground",
	"--pc-color-input-invalid-background",
	"--pc-color-input-invalid-background-hover",
	"--pc-color-input-invalid-border",
	"--pc-color-input-invalid-focus-ring",
	"--pc-opacity-input-invalid-background"
]), sd = (e, t) => {
	if (!e) return {};
	let n = {};
	for (let [r, i] of Object.entries(e)) {
		if (!r.startsWith("--pc-") && !r.startsWith("--hf-") || /^--pc-(?:css|internal|palette|resolved)-/.test(r) || t && od.has(r) || t?.branded && Zu.has(r)) continue;
		if (typeof i == "number") {
			n[r] = i;
			continue;
		}
		if (typeof i != "string") continue;
		let e = i.trim();
		e && (n[r] = e);
	}
	return n;
}, cd = (e) => e.startsWith("--pc-") || e.startsWith("--hf-") ? e : e.startsWith("pc-") || e.startsWith("hf-") ? `--${e}` : null, ld = (e) => typeof e == "number" || typeof e == "string" && e.trim().length > 0, ud = (e, t, n) => {
	let r = {}, i = {}, a = ad(t);
	if (t) for (let [e, n] of Object.entries(t)) {
		let t = cd(e);
		t && ld(n) && (i[t] = n);
	}
	let o = t;
	if (o?.variables) for (let [e, t] of Object.entries(o.variables)) {
		let n = cd(e);
		n && ld(t) && (i[n] = t);
	}
	let s = un(i);
	Object.assign(r, i, s), Object.assign(r, sd(e?.(), n));
	for (let [e, t] of Object.entries(n?.defaults ?? {})) {
		let i = n?.branded && Zu.has(e), a = n?.branded && $u.has(e) && !(e in r);
		(nd.has(e) || i || a) && !(e in s) && ld(t) && (r[e] = t);
	}
	for (let [e, t] of Object.entries(n?.overrides ?? {})) {
		let i = n?.branded && Zu.has(e), a = n?.branded && $u.has(e);
		(Yu.has(e) || td.has(e) || i || a) && ld(t) && (r[e] = t);
	}
	let c = r["--pc-color-input-invalid-border"];
	return n?.branded && c && !r["--pc-color-input-danger-border"] && (r["--pc-color-input-danger-border"] = c), a && !(qu in r) && (r[qu] = a), ln(r);
}, dd = ".pc-hosted-fields__root";
function fd({ snapshot: e, theme: t, cssText: n, sourceScopeSelector: r, cardContext: i }) {
	let a = Object.fromEntries(Object.entries(ud(e, t, i)).sort(([e], [t]) => e.localeCompare(t))), o = Object.fromEntries([
		"--pc-autofill-surface",
		"--pc-color-input-autofill-background",
		"--pc-color-input-autofill-foreground"
	].flatMap((e) => {
		let t = a[e];
		return typeof t == "string" ? [[e, t]] : [];
	})), s = {
		...t,
		...o
	}, c = Ut(s, {
		scopeSelector: dd,
		cssUrlText: n
	}), l = a["--hf-font-family"];
	return typeof l == "string" && (a["--hf-font-family"] = Wt(l, n ?? "", r, dd)), {
		uiTheme: Object.keys(a).length > 0 ? a : void 0,
		css: [`${dd}{color-scheme:var(--pc-color-scheme,light)}`, c.cssText].join("\n")
	};
}
// src/lib/themeSnapshot.ts
var pd = (e, t) => {
	let n = e.ownerDocument.createElement("span");
	n.style.cssText = "position:absolute;visibility:hidden;pointer-events:none", e.appendChild(n);
	try {
		let e = [
			"var(--pc-autofill-surface,var(--pc-color-input-autofill-background))",
			"var(--pc-internal-autofill-backing,var(--pc-resolved-autofill-backing,transparent))",
			"var(--pc-resolved-theme-surface,Canvas)",
			"Canvas"
		].map((e) => (n.style.backgroundColor = e, t.getComputedStyle(n).backgroundColor));
		return z(e);
	} finally {
		n.remove();
	}
}, md = (e, t) => {
	if (e) for (let n = 0; n < e.length; n += 1) {
		let r = e.item(n);
		(r.startsWith("--pc-") && !/^--pc-(?:css|internal|palette|resolved)-/.test(r) || r.startsWith("--hf-")) && t.add(r);
	}
}, hd = (e, t) => {
	"style" in e && md(e.style, t), "cssRules" in e && gd(e.cssRules, t);
}, gd = (e, t) => {
	if (e) for (let n of Array.from(e)) hd(n, t);
}, _d = (e, t) => {
	for (let n of Array.from(e.styleSheets)) try {
		gd(n.cssRules, t);
	} catch {}
}, vd = (e) => {
	let t = e?.ownerDocument.defaultView;
	if (!e || !t) return;
	let n = t.getComputedStyle(e), r = /* @__PURE__ */ new Set();
	md(n, r);
	let i = e;
	for (; i;) {
		"style" in i && md(i.style, r);
		let e = i.getRootNode();
		i = i.parentElement ?? ("host" in e ? e.host : null);
	}
	_d(e.ownerDocument, r);
	let { colorScheme: a } = n, o = (a === "light" || a === "dark") && !!e.closest(".pc-ui__credit-card-panel[data-pc-card-control-tone]"), s = { "--pc-color-scheme": a === "dark" ? "dark" : "light" };
	for (let e of r) {
		if (e === "--pc-color-scheme" && o) continue;
		let t = u(n.getPropertyValue(e));
		t && (s[e] = t);
	}
	let c = n.getPropertyValue("--pc-palette-input-background").trim();
	!s["--pc-color-input-background"] && c && (s["--pc-color-input-background"] = c);
	let l;
	if (Object.values(s).some((e) => /\bCanvas(?:Text)?\b/i.test(e)) || /\bcurrentcolor\b/i.test(s["--pc-color-input-autofill-foreground"] ?? "")) {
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
		n ? r = f : e.startsWith("--pc-color-") && (r = d), s[e] = oa(t, s["--pc-color-scheme"] === "dark" ? "dark" : "light", r);
	}
	if (!s["--hf-font-family"] || s["--hf-font-family"] === "inherit") {
		let e = s["--pc-font-input-family"];
		s["--hf-font-family"] = e && e !== "inherit" ? e : n.fontFamily;
	}
	if (s["--pc-color-input-autofill-background"] || s["--pc-autofill-surface"]) {
		let n = pd(e, t);
		n && (s["--pc-autofill-surface"] = n, s["--pc-color-input-autofill-background"] = n);
	}
	return s;
}, yd = "/logos/payment-types/", bd = "/assets/payment-type-logos/", xd = /^\/releases\/[^/]+\//u, Sd = /^([a-z\d-]+?)(?:-compact)?(?:-dark)?(?:\.[a-f\d]{64})?\.svg$/iu, Cd = (e, t) => {
	if (!e) return !1;
	let n = typeof e == "string" ? [e] : Object.values(e);
	return n.length > 0 && n.every((e) => {
		try {
			let { pathname: n } = new URL(e, "https://localhost"), r = n.slice(0, n.lastIndexOf("/") + 1), i = r.replace(xd, "/"), a = r === yd || i === bd, o = n.slice(r.length), s = Sd.exec(o)?.[1];
			return a && s?.toLowerCase() === t;
		} catch {
			return !1;
		}
	});
}, wd = (e) => Cd(e, "card"), Td = (e, t) => !!(t && Cd(e, t)), Ed = (e) => e.replace(/\/+$/, ""), Dd = (e, t, n) => {
	let r = t?.trim();
	if (r) try {
		let t = new URL(r);
		return !t.pathname.endsWith(bd) && !t.pathname.endsWith(yd) ? void 0 : (t.pathname = `${yd}${n === "dark" ? `${e}-dark.svg` : `${e}.svg`}`, t.search = "", t.hash = "", t.toString());
	} catch {
		return;
	}
}, Od = (e, t) => {
	if (!e) return;
	let n = t?.trim(), r = n ? {
		default: Dd(e, n, "default") ?? `${Ed(n)}/${e}.svg`,
		dark: Dd(e, n, "dark") ?? `${Ed(n)}/${e}-dark.svg`
	} : void 0;
	return {
		brand: e,
		theme: In(e),
		logo: r
	};
};
// src/components/PaymentFormSurface.tsx
function kd({ animateEntrance: e = !1, layoutSlot: t, ...n }) {
	let r = St(), i = Yr[n.kind];
	return /* @__PURE__ */ Q(Xr, {
		...n,
		rootAttributes: {
			...r.attrs(i),
			"data-slot": t
		},
		entranceClassName: e ? hn : void 0
	});
}
// src/components/hostedFieldsExitFocus.ts
var Ad = /* @__PURE__ */ new Set([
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
]), jd = (e) => typeof CSS < "u" && typeof CSS.escape == "function" ? CSS.escape(e) : e.replace(/["\\]/g, "\\$&"), Md = (e) => {
	let t = e?.id;
	return typeof t == "string" && t.length > 0 ? t : null;
}, Nd = ({ cardLayoutDetailsField: e, cardLayoutFooterField: t, fieldsAfterHosted: n = [] }) => Md(e) || Md(t) || Md(n[0]), Pd = (e) => e instanceof HTMLTextAreaElement ? !e.disabled && !e.readOnly : e instanceof HTMLInputElement && !e.disabled && !e.readOnly && !Ad.has(e.type.toLowerCase()), Fd = (e, t = document) => {
	if (!e) return !1;
	let n = jd(e), r = t.querySelector(`[name="${n}"]`);
	return Pd(r) ? (r.focus(), t.activeElement === r) : !1;
}, Id = /* @__PURE__ */ new Set(["display", "qrcode"]), Ld = (e) => ({
	name: e.name,
	type: e.type,
	typeId: e.typeId,
	method: e.method,
	...e.accountId ? { accountId: e.accountId } : {},
	...e.service ? { service: e.service } : {}
}), Rd = (e, t) => !!e.id && !e.hidden && Ee(e, t).visible, zd = (e, t) => Id.has(e.type ?? "") ? e.defaultValue ?? "" : t[e.id ?? ""] ?? "", Bd = ({ errors: e, field: t, initialValues: n, value: r }) => {
	let i = t.id ?? "", a = Id.has(t.type ?? ""), o = !!t.validation?.required?.value, s = a || !ye(e[i]);
	return {
		type: t.type ?? "text",
		readOnly: a,
		required: o,
		dirty: !a && r !== n[i],
		valid: s,
		complete: a || s && (!o || re(r))
	};
}, Vd = ({ amount: e, bonusCode: t, canSubmit: n, complete: r, currency: i, dirty: a, errors: o, fields: s, hostedFields: c, initialValues: l, method: u, paymentType: d, submitting: f, valid: p, values: m }) => {
	if (Be(s, m).length > 0) return null;
	let h = {}, g = {};
	for (let e of s) {
		let t = e.id;
		if (!t || !Rd(e, m)) continue;
		let n = zd(e, m);
		h[t] = n, g[t] = Bd({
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
		paymentType: Ld(d),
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
}, Hd = 200, Ud = 2, Wd = 50, Gd = 1, Kd = [], qd = /* @__PURE__ */ new WeakMap(), Jd = (e) => e ? e.isComplete === void 0 ? e.dirty === void 0 ? !!e.isValid : !!(e.isValid && e.dirty) : e.isComplete : !1, Yd = async (e) => {
	if (!e.current) return !0;
	let t = await e.current.validateForm();
	return !ye(t);
}, Xd = (e, t) => t.reduce((t, n) => {
	let r = n.id;
	return !r || !Object.prototype.hasOwnProperty.call(e, r) || (t[r] = e[r]), t;
}, {}), Zd = [], Qd = vu(), $d = "pan", ef = "expiryDate", tf = "csc", nf = "amount", rf = (e) => (e ?? []).some((e) => e.id === nf), af = (e, t) => {
	let n = [...e ?? Kd];
	return t ? n.filter((e) => e.id !== nf) : n;
}, of = "field.card.pan.luhn_invalid", sf = "field.card.label", cf = rn(Ft, "gap-y-[var(--pc-resolved-space-stack-gap-compact,0.5rem)]"), lf = "mt-1", uf = "mbs-[var(--pc-resolved-space-stack-gap,1rem)]", df = "mt-0", ff = "pointer-events-none absolute right-0 flex justify-end", pf = "calc(var(--pc-size-input-height,2.25rem) + var(--pc-space-input-label-gap,0.25rem) + var(--pc-space-input-label-gap,0.25rem) + 2.5rem + 2px + var(--pc-size-input-focus-ring,3px) + var(--pc-size-input-focus-ring,3px))", mf = /* @__PURE__ */ new Set([
	$d,
	ef,
	tf
]), hf = (e) => typeof e.id == "string" && mf.has(e.id), gf = (e) => (e ?? []).filter(hf).length > 1, _f = (e) => e?.type === "checkbox", vf = (e) => e?.luhn ? e : {
	...e ?? {},
	luhn: {
		value: !0,
		invalidMessage: of,
		invalidMessageKeys: [of]
	}
}, yf = (e, t, n, r = {}) => {
	let i = n(e.labelKeys ?? e.label), a = e.placeholder ? t(e.placeholder) : void 0, o = e.id === $d ? vf(e.validation) : e.validation, { overrides: s, ...c } = e, l = r.includeOverrides ? Je(s, n) : void 0, u = S(o, n), d = e.id === ef && !r.includeExpiryDateValidation && u?.expiryDate ? (() => {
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
}, bf = (e, t) => {
	if (!gf(e)) return [...e];
	let n = e.filter(hf).map((e, n) => n === 0 ? {
		...e,
		label: t,
		ariaLabel: e.label
	} : e), r = !1;
	return e.reduce((e, t) => hf(t) ? (r ||= (e.push(n), !0), e) : (e.push(t), e), []);
}, xf = "Secure card fields are temporarily unavailable", Sf = "We couldn't verify your card details.", Cf = /* @__PURE__ */ new Set([
	"error.hosted_fields_not_ready",
	"Hosted fields iframe is not ready.",
	"Hosted fields iframe window unavailable.",
	"Hosted fields controller destroyed before response."
]), wf = /* @__PURE__ */ new Set([
	"error.hosted_fields_error_received",
	"Hosted fields tokenization already pending.",
	"No response from hosted fields iframe.",
	"No form data received from hosted fields iframe."
]), Tf = (e, t, n) => n(u(e) ?? u(t)), Ef = (e) => {
	let t = u(e);
	return !t || wf.has(t) ? Sf : Cf.has(t) ? xf : t;
}, Df = (e) => {
	let t = zc.generate[e];
	return [{
		value: t ? t() : zc.valid[e],
		label: "Valid"
	}, {
		value: zc.invalid[e],
		label: "Invalid"
	}].filter(({ value: e }) => e === void 0 ? !1 : typeof e != "string" || e.length > 0).map(({ value: e, label: t }) => ({
		value: e,
		label: t
	}));
}, Of = (e) => Df(e).length > 0, kf = (e, t) => {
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
}, Af = (e) => {
	if (e.length === 0) return;
	let t = typeof window < "u" ? window.location.href : void 0;
	for (let n of e) {
		let e = n.logo;
		if (e) {
			if (typeof e == "string") {
				let n = kf(e, t);
				if (n) return n;
			} else if (!(typeof e != "object" || Array.isArray(e))) for (let n of Object.values(e)) {
				if (typeof n != "string") continue;
				let e = kf(n, t);
				if (e) return e;
			}
		}
	}
}, jf = {
	field: 86,
	gap: 4,
	padding: 8,
	min: 160
}, Mf = [
	"var(--pc-size-input-height,2.25rem)",
	"2px",
	"2.5rem",
	"var(--pc-space-input-label-gap,0.25rem)",
	"var(--pc-space-input-label-gap,0.25rem)"
], Nf = (e) => {
	let t = Math.max(1, e), n = Array.from({ length: t }, () => Mf).flat();
	for (let e = 1; e < t; e += 1) n.push(`${String(jf.gap)}px`);
	return n.push(`${String(jf.padding)}px`), `calc(${n.join(" + ")})`;
}, Pf = (e) => {
	let t = Math.max(1, e);
	if (t === 1) return pf;
	let n = Array.from({ length: t }, () => Mf).flat();
	for (let e = 1; e < t; e += 1) n.push(`${String(jf.gap)}px`);
	return n.push("var(--pc-size-input-focus-ring,3px)", "var(--pc-size-input-focus-ring,3px)"), `calc(${n.join(" + ")})`;
}, Ff = 80, If = 150, Lf = "saveAccount", Rf = "card", zf = /* @__PURE__ */ new Set([
	"holderName",
	"accountHolder",
	"cardholderName"
]), Bf = "brandless", Vf = /* @__PURE__ */ new Set([
	"--pc-size-input-focus-ring",
	"--pc-size-input-height",
	"--pc-space-input-label-gap"
]);
function Hf({ id: e, onActionsChange: r, onPromptStateChange: i, onPreparedValues: o, onValuesChange: s, renderMode: c = "form", hideAmountField: l = !1, presentedAmountError: d, showWalletErrorInParent: h = !1, amountValueOverride: v, renderAfterAmountField: y, standaloneAmountLayout: b, valueOverrides: S, requireDirtyBeforeSubmit: C = !0, comboViewLayout: w = !1, comboViewSurfaceChrome: T = "contained", formSurfaceChrome: D = "plain", fieldPanelMode: ne = "auto", reserveTrailingActionSpace: ie = !1, animateEntrance: O = !0, observePublicState: ae = !0, onPaymentSubmitted: k }) {
	let A = St(), M = Yn(de), se = n(M), ce = te(), N = ce?.attempt, { debug: P, method: F, initialAmount: le, lockAmount: I, currency: fe, locale: L, merchantId: R, userId: pe, user: me, hostedFieldsUrl: he, sessionId: z, hostedFieldsFonts: _e, hostedFieldsAutoFocusNextField: ve, uiGroupCardInputs: Ce, uiTheme: we, uiThemeCssText: Te, uiCardBrand: Ee, uiSuggestAmounts: Oe, uiComboView: ke, uiBonuses: Ae, extraAttributes: je, hostRiskContext: Me, returnUrl: Pe, selectedBonusCode: Fe, setCashierState: Ie } = Yn(de), Le = he || "https://hf.pvault.net", { translateKey: B, translateKeys: ze, resolveTextKey: Be } = be(), { formatCurrencyValue: Ve, formatDisplayValue: Ue } = Xe(), We = K((e) => lr(e, fe, L, M.currencyFormatOptions), [
		fe,
		L,
		M.currencyFormatOptions
	]), Ke = Y(() => u(_(L)), [L]), Je = Y(() => Ke ? [Ke] : void 0, [Ke]), Ye = Y(() => B(yu), [B]), { collectors: Qe, getPaymentType: et, paymentTypesList: tt, pciTenantId: rt } = De(), { getAvailableBonusesForPaymentType: at } = He(), ut = Y(() => Af(tt), [tt]), ft = we ? "neutral" : void 0, pt = dt(), V = et(e), mt = ge(), ht = it(V), gt = K((e) => ht && N ? N.subscribe(e) : () => void 0, [N, ht]), _t = Qn(gt, () => ht && !!N?.isBlocked(), () => !1), vt = Y(() => F === t.PAYIN && V?.method === "payin" ? lt(V.wallet) : null, [
		F,
		V?.method,
		V?.wallet
	]), H = pt && ir(V) ? pt : null, yt = Qn(H?.subscribe ?? (() => () => void 0), H?.getSnapshot ?? (() => null), H?.getSnapshot ?? (() => null)), bt = !!o, xt = H && V ? Se(V) : V, Ct = Y(() => ({
		sharedRuntime: pt,
		selectionBinding: xt,
		preparesFollowingStep: bt
	}), [
		pt,
		xt,
		bt
	]), wt = K(() => {
		if (!pt || !xt) return;
		let e = typeof xt == "string" ? xt : Se(xt);
		if (H) {
			let t = qd.get(pt);
			if (!t?.delete(Ct) || (t.size || qd.delete(pt), [...t.values()].includes(e))) return;
		}
		if (!pt.ownsSelection(e)) return;
		let t = pt.getSnapshot();
		t.phase === "collecting" && !(bt && t.presentation.screen === "paymentConfirmation") && pt.dispatch({
			type: "go-back",
			instanceId: t.instanceId
		});
	}, [
		pt,
		H,
		xt,
		Ct,
		bt
	]);
	J(() => {
		if (!pt || !xt) return;
		let e = typeof xt == "string" ? xt : Se(xt);
		if (H) {
			let t = qd.get(pt);
			t || (t = /* @__PURE__ */ new Map(), qd.set(pt, t)), t.set(Ct, e);
		}
		let t = pt.getSnapshot();
		return t.phase === "collecting" && !pt.ownsSelection(e) && pt.dispatch({
			type: "select-payment-type",
			instanceId: t.instanceId,
			id: e
		}), H ? void 0 : wt;
	}, [
		pt,
		H,
		xt,
		Ct,
		wt
	]), q(() => {
		if (H && xt) return wt;
	}, [
		H,
		xt,
		wt
	]);
	let Tt = K((e) => {
		if (H) for (let [t, n] of Object.entries(e)) {
			if (H.ordinaryForm.getSnapshot().values[t] === n) continue;
			let e = H.getSnapshot();
			H.dispatch({
				type: "set-field",
				instanceId: e.instanceId,
				presentationRevision: e.revision,
				id: t,
				value: n
			});
		}
	}, [H]), Et = K((e) => H && V ? H.mapFormObserver(e) : e, [H, V]), Dt = `payment-form:${e}`, { isSubscribed: Ot, setSurfacePending: U, publishInactive: kt } = ct(), { fields: At, hfFields: jt, name: Mt, type: Nt, method: Pt, accountId: It, logo: Lt, service: Rt, limits: zt } = V ?? {}, Bt = yt ? ru(yt.presentation, At) : At ?? Kd, Vt = new Map(yt && (yt.presentation.screen === "paymentDetails" || yt.presentation.screen === "paymentConfirmation") ? [...yt.presentation.fields, ...yt.presentation.resultFields].map((e) => [e.id, e.description?.value]) : []), Ht = l || I, Ut = Bt ?? Kd, Wt = af(Ut, Ht), Gt = rf(At), Kt = or({
		renderMode: c,
		hideAmountField: l,
		lockAmount: I,
		fields: Wt
	}), qt = Y(() => m(Oe), [Oe]), Jt = K((e) => Ue(e) || e, [Ue]), Yt = (e) => new Map(Ze(Ut, e).flatMap((e) => e.id && e.notification ? [[e.id, e.notification]] : [])), Zt = jt?.flatMap((e) => e.id && e.notification ? [{
		fieldId: e.id,
		notification: e.notification
	}] : []) ?? [], Qt = Zt.filter(({ notification: e }) => $i(e)), $t = Zt.filter(({ notification: e }) => !$i(e)), G = !!(jt && jt.length > 0), en = jt?.some((e) => typeof e.id == "string" && mf.has(e.id)) ?? !1, tn = G && en && Nt?.toLowerCase() === Rf, an = tn && Ee, on = tn && Ce && gf(jt), sn = w && T === "plain", cn = I && w && !sn ? "compact" : void 0, ln = ne !== "none", un = w && sn && !ln, dn = tn, { fieldsBeforeHosted: fn, cardLayoutDetailsField: pn, cardLayoutFooterField: mn, fieldsAfterHosted: hn } = Y(() => {
		let e = af(Bt, Ht);
		if (!G) return {
			fieldsBeforeHosted: e,
			cardLayoutDetailsField: null,
			cardLayoutFooterField: null,
			fieldsAfterHosted: []
		};
		let t = [], n = null, r = null, i = [];
		for (let a of e) if (a.id === Lf) {
			if (dn && !r) {
				r = a;
				continue;
			}
			i.push(a);
		} else tn && !n && typeof a.id == "string" && zf.has(a.id) ? n = a : t.push(a);
		return {
			fieldsBeforeHosted: t,
			cardLayoutDetailsField: n,
			cardLayoutFooterField: r,
			fieldsAfterHosted: i
		};
	}, [
		Bt,
		Ht,
		dn,
		tn,
		G
	]), gn = Y(() => Nd({
		cardLayoutDetailsField: pn,
		cardLayoutFooterField: mn,
		fieldsAfterHosted: hn
	}), [
		pn,
		mn,
		hn
	]), _n = Y(() => {
		let e = ai(jt);
		if (e === 0) return jf.min;
		let t = e * jf.field + Math.max(e - 1, 0) * jf.gap + jf.padding;
		return tn ? t : Math.max(t, jf.min);
	}, [jt, tn]), [vn, yn] = Z(null), [bn, xn] = Z(null), [Sn, Cn] = Z("pending"), [wn, Tn] = Z("pending"), [En, Dn] = Z(null), [On, kn] = Z(null), [An, jn] = Z({
		formId: e,
		brand: void 0
	}), Mn = X(null), Nn = An.formId === e ? An.brand : void 0, [Fn, In] = Z(!1), Rn = Sn === "ready", Bn = Xn();
	J(() => (U(Bn, ae && G && !Rn && En === null), () => {
		U(Bn, !1);
	}), [
		U,
		Bn,
		ae,
		G,
		Rn,
		En
	]);
	let Un = En === null ? null : Tf(En, xf, B), Wn = wn === "grouped" || wn === "pending" && on, Gn = G ? vn === null ? bn === null ? G && on && Wn ? Pf(1 + ai(jt?.filter((e) => !hf(e)))) : tn ? Nf(ai(jt)) : _n : bn : vn : null, Kn = Y(() => jt ? JSON.stringify(jt) : null, [jt]), [qn, er] = Z({
		node: null,
		version: 0
	}), [tr, nr] = Z(0), rr = X({
		scope: "",
		attempts: 0
	}), ar = [
		e,
		Le,
		Kn,
		G ? "visible" : "hidden",
		qn.version
	].join("|"), cr = `${ar}|${String(tr)}`, ur = [cr, "capabilities"].join("|"), [dr, fr] = Zn((e, t) => t, {
		scopeKey: ur,
		capabilities: Qd,
		received: !1
	}), pr = dr.scopeKey === ur, mr = pr ? dr.capabilities : Qd, hr = pr && dr.received, gr = G && Sn !== "ready" && En === null, _r = G && Sn !== "ready" && En === null, vr = Sn, yr = on, br = X(mr), xr = X(hr), Sr = Y(() => Object.fromEntries(Object.entries(ud(void 0, we)).filter(([e]) => Vf.has(e))), [we]), Cr = mr.fieldOverrides === !0, wr = mr.expiryDateValidation === !0, Tr = Y(() => {
		if (jt) return jt.map((e) => yf(e, B, ze, {
			reserveMessageSpace: tn,
			includeOverrides: Cr,
			includeExpiryDateValidation: wr
		}));
	}, [
		jt,
		tn,
		Cr,
		wr,
		B,
		ze
	]), Er = Y(() => {
		if (!Tr) return;
		if (!yr) return Tr;
		let e = B(sf);
		return Tr.map((t) => t.id === $d ? {
			...t,
			groupLabel: e
		} : t);
	}, [
		Tr,
		yr,
		B
	]), Dr = Y(() => JSON.stringify({
		fields: Er ?? null,
		fonts: _e ?? null,
		geometryTheme: Sr,
		css: Te ?? null,
		uiGroupCardInputs: yr
	}), [
		Er,
		_e,
		Sr,
		yr,
		Te
	]), Or = K((e) => on && e.groupedCardInputs ? "grouped" : "flat", [on]), kr = Y(() => Tr ? Wn ? bf(Tr, B(sf)) : Tr : Zd, [
		Tr,
		Wn,
		B
	]), Ar = X(null), jr = X(null), Mr = ou(jr, G), Nr = K((e) => {
		jr.current = e, er((t) => t.node === e ? t : {
			node: e,
			version: t.version + 1
		});
	}, []), Fr = X(null), Ir = X(null), Lr = X(Ye), Rr = X(null), Vr = X(null), Ur = X(wn), Wr = X(Sn), Gr = X(!1), Kr = X(null), qr = X(null), Jr = X(null), Yr = X(null), Xr = K(() => vd(jr.current), []), Zr = Y(() => Od(Nn, ut), [Nn, ut]), Qr = Nt?.toLowerCase() === Rf && !!It, $r = Y(() => Qr ? zn(Mt) : void 0, [Qr, Mt]), ei = Y(() => Od($r, ut), [ut, $r]), ti = Nn ? Zr : ei, ni = Qr && !Nn ? Lt : void 0, ri = ti?.logo, ii = !!(ni || ri), oi = an, si = oi ? ti?.theme ?? "neutral" : Vn, ci = ti?.brand ?? Bf, li = X(null), [ui, di] = Z(!1), { makePayment: fi, makeWalletPayment: pi, finishPayment: mi, paymentStatusMessage: hi, isPaymentPending: gi, isPaymentSuccessful: _i, isPaymentFailed: vi } = iu({
		paymentType: Nt ?? "",
		method: Pt ?? ""
	}), yi = gi || _i || ui && !vi, { overridePayload: bi, resetOverridePayload: xi, setLocked: Si } = Kc(), { registerReset: Ci } = Yc(), [wi, Ti] = Z(!1), [Di, Oi] = Z(null), ki = X(null);
	J(() => () => {
		ki.current?.abort(), ki.current = null;
	}, []), q(() => {
		Si(yi);
	}, [yi, Si]), q(() => () => {
		xi(), Si(!1);
	}, [xi, Si]), q(() => {
		Lr.current = Ye;
		let e = Ir.current?.iframe;
		e && Ye && (e.title = Ye);
	}, [Ye]);
	let Ai = K((e) => {
		let t = e?.preserveHeight ?? !1;
		yn((e) => t ? e : null), Dn(null);
	}, []), ji = K(() => {
		Vr.current?.(), Vr.current = null;
	}, []), Mi = K(() => {
		ji(), Gr.current = !1, Kr.current = null, Wr.current = "pending", Ur.current = "pending", Cn("pending"), Tn("pending");
	}, [ji]), Ni = K(() => {
		ji();
		let e = Rr.current?.isReady() ?? !1, t = "pending";
		xr.current ? t = Or(br.current) : e && (t = "flat"), Gr.current = e, Kr.current = null, Wr.current = "pending", Ur.current = t, Cn("pending"), Tn(t), Dn(null);
	}, [ji, Or]);
	J(() => {
		let e = Yr.current;
		e !== Dr && (Yr.current = Dr, e !== null && G && Ni());
	}, [
		Dr,
		Ni,
		G
	]);
	let Pi = K(() => {
		Wr.current !== "ready" && (ji(), Wr.current = "ready", Cn("ready"), Dn(null));
	}, [ji]), Fi = K(() => {
		if (Wr.current === "ready") return;
		let e = Kr.current;
		if (!Gr.current || !e || Ur.current === "pending" || e.containerHeight <= 0) return;
		ji();
		let t = e.containerHeight, n = Jr.current, r = Ud, i = null, a = !1, o = null, s = null, c = null, l = jr.current?.ownerDocument.defaultView, u = () => {
			if (a) return;
			let e = Kr.current;
			if (!(Gr.current && Ur.current !== "pending" && e?.containerHeight === t && Jr.current === n)) return;
			let o = jr.current, s = o?.getBoundingClientRect().height ?? 0, c = Number.parseFloat(o?.style.height ?? ""), l = s > 0 ? s : c, u = typeof o?.getAnimations == "function" && o.getAnimations().some((e) => e.playState === "running"), f = Number.isFinite(l) && l > 0 && i !== null && Math.abs(l - i) <= Gd;
			i = l, r = f && !u ? r - 1 : Ud, r > 0 ? d() : (Vr.current = null, Pi());
		}, d = () => {
			let e = !1, t = () => {
				e || a || (e = !0, o !== null && l?.cancelAnimationFrame && (l.cancelAnimationFrame(o), o = null), s !== null && (clearTimeout(s), s = null), u());
			};
			s = setTimeout(t, Wd), l?.requestAnimationFrame && (o = l.requestAnimationFrame(t));
		};
		Vr.current = () => {
			a = !0, o !== null && l?.cancelAnimationFrame && l.cancelAnimationFrame(o), s !== null && clearTimeout(s), c !== null && clearTimeout(c);
		}, c = setTimeout(d, Hd);
	}, [ji, Pi]), Ii = K(() => {
		Ur.current === "pending" && (ji(), Ur.current = "flat", Tn("flat")), Gr.current = !0, Fi();
	}, [ji, Fi]), Li = K(({ containerHeight: e }) => {
		let t = Math.ceil(e);
		t <= 0 || (rr.current.attempts = 0, Kr.current?.containerHeight === t ? Vr.current || Fi() : (Kr.current = { containerHeight: t }, yn((e) => e === t ? e : t), Fi()));
	}, [Fi]);
	q(() => {
		Wr.current = Sn;
	}, [Sn]), q(() => {
		Ur.current = wn;
	}, [wn]), q(() => {
		br.current = mr, xr.current = hr;
	}, [hr, mr]), q(() => ji, [ji]), J(() => {
		if (!G) return;
		let e = Fr.current;
		if (!e) return;
		let t = () => {
			let t = Math.ceil(e.getBoundingClientRect().height);
			t <= 0 || xn((e) => e === t ? e : t);
		};
		if (t(), typeof ResizeObserver > "u") return;
		let n = new ResizeObserver(() => {
			t();
		});
		return n.observe(e), () => {
			n.disconnect();
		};
	}, [kr, G]);
	let Ri = K(() => {
		Ai({ preserveHeight: !0 });
	}, [Ai]), zi = K(() => {
		let e = Mn.current;
		e !== null && (clearTimeout(e), Mn.current = null);
	}, []), Bi = K((t, n = 0) => {
		zi();
		let r = () => {
			jn((n) => n.formId === e && n.brand === t ? n : {
				formId: e,
				brand: t
			});
		};
		n === 0 ? r() : Mn.current = setTimeout(() => {
			Mn.current = null, r();
		}, n);
	}, [zi, e]);
	q(() => zi, [zi, e]);
	let Vi = K(() => {
		Ai({ preserveHeight: !0 }), kn(null), Bi(void 0), Rr.current?.reset();
	}, [Ai, Bi]), Hi = K(() => {
		yi || Fn || (di(!1), Vi(), li.current?.resetForm(), mi(), xi());
	}, [
		mi,
		yi,
		Fn,
		Vi,
		xi
	]), Ui = X(null);
	q(() => {
		Ui.current = Hi;
	}, [Hi]);
	let Wi = K(() => {
		Ui.current?.();
	}, []), Gi = X(!1);
	q(() => {
		if (!P) Gi.current &&= (Ci(null), !1);
		else if (!Gi.current) return Ci(Wi), Gi.current = !0, () => {
			Gi.current &&= (Ci(null), !1);
		};
	}, [
		P,
		Ci,
		Wi
	]);
	let Ki = K((e) => {
		if (e.type === gu.CARD_BRAND) {
			let t = e.cardBrand === void 0 ? If : Ff;
			Bi(e.cardBrand, t);
		} else if (e.type === gu.FORM_STATE) kn(e.formState ?? null);
		else if (e.type === gu.AUTO_FOCUS_NEXT) {
			if (!ve || !gn) return;
			let e = jr.current?.ownerDocument ?? (typeof document < "u" ? document : null), t = e?.defaultView ?? (typeof window < "u" ? window : null);
			if (!e) return;
			let n = Ir.current?.iframe;
			if (!n || e.activeElement !== n) return;
			let r = () => {
				Ir.current?.iframe === n && n.isConnected && e.activeElement === n && Fd(gn, e);
			};
			if (t && typeof t.requestAnimationFrame == "function") {
				t.requestAnimationFrame(r);
				return;
			}
			setTimeout(r, 0);
		}
	}, [
		ve,
		gn,
		Bi
	]);
	q(() => {
		if (!G) return;
		let e = qn.node;
		if (!e) return;
		let t = e.ownerDocument.defaultView ?? (typeof window < "u" ? window : void 0), n = qr.current, r = cr;
		if (Ir.current && n !== null && n === r) return;
		Jn(() => {
			Mi(), Ai(), kn(null), Bi(void 0);
		}), Ir.current?.destroy(), Ir.current = null, Rr.current = null, qr.current = r, Jr.current = null;
		let i = (() => {
			let e;
			if (t ? e = t.location.href : typeof window < "u" && (e = window.location.href), e) try {
				return new URL(Le, e).origin;
			} catch {
				return;
			}
		})();
		rr.current.scope !== ar && (rr.current = {
			scope: ar,
			attempts: 0
		});
		let a = null, o = Pu({
			container: e,
			iframe: {
				src: Le,
				title: Lr.current,
				attributes: { scrolling: "no" },
				styles: {
					minHeight: tn ? "100%" : `${String(jf.min)}px`,
					overflow: "hidden"
				}
			},
			controller: {
				...i ? { targetOrigin: i } : {},
				onStartupStalled: (e) => {
					a !== null && clearTimeout(a);
					let t = rr.current.attempts, n = Math.min(1e3 * 2 ** Math.min(t, 5), 3e4);
					a = setTimeout(() => {
						a = null, Ir.current === o && e() && (rr.current.attempts += 1, nr((e) => e + 1));
					}, n);
				}
			}
		});
		return Ir.current = o, Rr.current = o.controller, typeof o.iframe.addEventListener == "function" && o.iframe.addEventListener("pointerdown", Ri), () => {
			a !== null && clearTimeout(a), typeof o.iframe.removeEventListener == "function" && o.iframe.removeEventListener("pointerdown", Ri), o.destroy(), Ir.current === o && (Ir.current = null, Rr.current = null), Mi(), Ai(), kn(null), Bi(void 0), qr.current = null, Jr.current = null;
		};
	}, [
		Ri,
		Ai,
		Le,
		ar,
		cr,
		qn.node,
		Mi,
		tn,
		G,
		Bi
	]), q(() => {
		if (!G) return;
		let e = Rr.current;
		if (!e) return;
		let t = !1, n = (e) => {
			if (t) return;
			let n = vu(e);
			if (xr.current && br.current.groupedCardInputs === n.groupedCardInputs && br.current.fieldOverrides === n.fieldOverrides && br.current.expiryDateValidation === n.expiryDateValidation) return;
			br.current = n, xr.current = !0, fr({
				scopeKey: ur,
				capabilities: n,
				received: !0
			});
			let r = Or(n);
			Ur.current !== r && (ji(), Wr.current === "ready" && (Wr.current = "pending", Cn("pending")), Ur.current = r, Tn(r), Fi());
		};
		e.setCallbacks({
			onLoading: (e) => {
				t || (Ai({ preserveHeight: !0 }), kn(null), e === "navigation" ? (Bi(void 0), Mi(), br.current = Qd, xr.current = !1, fr({
					scopeKey: ur,
					capabilities: Qd,
					received: !1
				})) : Ni());
			},
			onReady: Ii,
			onLayout: Li,
			onCapabilities: n,
			onMessage: Ki
		});
		let r = e.getCapabilities();
		r.groupedCardInputs !== void 0 && queueMicrotask(() => {
			n(r);
		});
		let i = e.getLastLayout();
		i && Li(i);
		let a = e.getLastFormState();
		return a && kn(a), e.isReady() && Ii(), () => {
			t = !0, e.setCallbacks(null);
		};
	}, [
		Ii,
		Li,
		Ki,
		ji,
		Fi,
		Or,
		Kn,
		ur,
		Le,
		Mi,
		Ni,
		Ai,
		G,
		Bi
	]), q(() => {
		if (!G) return;
		let e = () => {
			let e = Rr.current;
			if (!e) return;
			let t = jr.current?.closest("[data-pc-instance]")?.getAttribute("data-pc-instance"), { uiTheme: n, css: r } = fd({
				snapshot: Xr,
				theme: we,
				cssText: Te,
				cardContext: rd(jr.current),
				sourceScopeSelector: t ? `[data-pc-instance=${JSON.stringify(t)}]` : ".pc-cashier__root"
			}), i = {
				debugMode: P,
				fields: Er ?? void 0,
				fonts: _e,
				uiTheme: n,
				css: r || void 0,
				autoFocusNextField: ve,
				pciTenantId: rt,
				uiGroupCardInputs: yr
			}, a = JSON.stringify({
				...i,
				fields: i.fields ?? null,
				fonts: i.fonts ?? null,
				uiTheme: i.uiTheme ?? null,
				css: i.css ?? null,
				pciTenantId: i.pciTenantId ?? null,
				uiGroupCardInputs: i.uiGroupCardInputs
			});
			if (Jr.current === a) return;
			ji(), Wr.current !== "ready" && (Kr.current = null), Jr.current = a, e.configure(i);
			let o = e.getLastLayout();
			o && Li(o);
		}, t = jr.current?.closest(".pc-ui__credit-card-panel"), n = t?.ownerDocument.defaultView;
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
		}), Jr.current === null ? e() : i(), () => {
			a.disconnect(), r?.();
		};
	}, [
		ji,
		si,
		Li,
		P,
		_e,
		ve,
		Le,
		Mr,
		Er,
		cr,
		rt,
		Xr,
		yr,
		G,
		we,
		Te
	]);
	let qi = Y(() => {
		let e = E(Bt, { amount: le });
		return Object.entries(S ?? {}).forEach(([t, n]) => {
			n !== void 0 && (e[t] = n);
		}), !I && Gt ? e : sr({
			values: e,
			amountValueOverride: v,
			initialAmount: le,
			lockAmount: I,
			shouldHideAmountField: Ht,
			hasAmountField: Gt
		});
	}, [
		Bt,
		le,
		S,
		v,
		I,
		Ht,
		Gt
	]), Ji = K((e) => {
		let t = Rr.current;
		if (!t) return Promise.reject(/* @__PURE__ */ Error("error.hosted_fields_not_ready"));
		Dn(null), In(!0);
		try {
			let n = t.tokenize({ saveAccount: e });
			return Promise.resolve(n).catch((e) => {
				let t = e instanceof Error ? e : Error(String(e)), n = Ef(t.message);
				throw Dn(n), t;
			}).finally(() => {
				In(!1);
			});
		} catch (e) {
			In(!1);
			let t = e instanceof Error ? e : Error(String(e)), n = Ef(t.message);
			return Dn(t.message === "error.payment_context_changed" ? null : n), Promise.reject(t);
		}
	}, []), Yi = X(null);
	J(() => {
		if (Yi.current = (t) => {
			let n = sr({
				values: t ?? li.current?.values ?? qi,
				amountValueOverride: v,
				initialAmount: le,
				shouldHideAmountField: Ht,
				hasAmountField: Gt,
				lockAmount: I
			}), r = typeof n.amount == "number" ? String(n.amount) : n.amount, i = xe({
				config: M,
				amount: typeof r == "string" ? r : void 0,
				resolveText: (e) => B(e),
				resolveTextKey: Be,
				formatAmount: (e) => Ve(e)
			});
			return {
				capture: i,
				requestId: u(n.merchantRequestId) ?? void 0,
				riskContext: {
					collectors: Qe,
					hostRiskContext: Me,
					debug: P
				},
				material: ot(M, i, JSON.stringify([
					R,
					pe,
					Pt,
					e,
					It,
					Rt,
					Fe,
					u(n.merchantRequestId),
					...ht ? [[
						F,
						z,
						fe,
						vt?.key,
						n,
						Pe,
						je,
						P ? bi : void 0
					]] : []
				]))
			};
		}, !H && N?.getSnapshot().phase === "preparing") try {
			N.observeMaterial(Yi.current().material);
		} catch {
			N.observeMaterial("invalid");
		}
	});
	let Xi = X(void 0);
	q(() => () => {
		let e = Xi.current;
		e !== void 0 && N?.abandonPreparation(e, "error.payment_context_changed");
	}, [N]);
	let Zi = X(0);
	J(() => (Zi.current += 1, () => {
		Zi.current += 1;
	}), []);
	let Qi = X(0);
	q(() => () => {
		Qi.current += 1;
	}, []);
	let ra = K(async () => {
		let e = Zi.current, t = li.current;
		if (!H || !V || !t) return !1;
		let n = sr({
			values: t.values,
			amountValueOverride: v,
			initialAmount: le,
			shouldHideAmountField: Ht,
			hasAmountField: Gt,
			lockAmount: I
		}), r = qe(V, typeof n.amount == "string" ? n.amount : "", {
			method: F,
			user: me,
			values: n
		});
		if (!r.isValid) {
			let e = ue(V, r, n, ze);
			return t.setFieldError("amount", e || x(r, B, We) || B("error.presentation_intent_invalid_input")), !1;
		}
		if (o) {
			Tt(n);
			let e = H.ordinaryForm.getSnapshot().errors;
			return t.setErrors({ ...e }), Object.keys(e).length || !H.prepareOrdinary() ? !1 : (o({
				values: Br({ ...H.ordinaryForm.getSnapshot().values }),
				hasHostedFields: !1
			}), !0);
		}
		Tt(n);
		let i = H.getSnapshot(), a = H.dispatch({
			type: "submit",
			instanceId: i.instanceId,
			presentationRevision: i.revision
		});
		if (a.status !== "accepted" || a.submission !== "creation-admitted") return t.setErrors({ ...H.ordinaryForm.getSnapshot().errors }), !1;
		await H.submitted();
		let s = H.getSnapshot().recovery.kind === "known";
		return Zi.current === e && (t.setErrors({ ...H.ordinaryForm.getSnapshot().errors }), s || Dn(H.submissionError() ?? null), s && (k?.(), ae && kt(Dt))), s;
	}, [
		H,
		V,
		Tt,
		F,
		me,
		B,
		ze,
		We,
		v,
		le,
		Ht,
		Gt,
		I,
		o,
		k,
		ae,
		kt,
		Dt
	]), ia = K(async (e) => {
		if (se && !ce?.checkout.canPay()) return;
		if (H) return ra();
		if (!o && (ht || N?.isBlocked())) return;
		let t;
		try {
			if (!o && N && Yi.current) {
				let e = Yi.current();
				t = N.beginPreparation(e.capture, e.material), Xi.current = t;
			}
			return await e();
		} catch (e) {
			Dn(e instanceof Error ? e.message : "error.payment_processing_failed");
			return;
		} finally {
			t !== void 0 && N?.abandonPreparation(t, N.getSnapshot().invalidated ? "error.payment_context_changed" : void 0), Xi.current === t && (Xi.current = void 0);
		}
	}, [
		N,
		ce,
		o,
		se,
		H,
		ra,
		ht
	]), aa = K((e, t, n) => {
		let r = typeof t.amount == "string" ? nt(t.amount) : null, i = Fe ? at(e, r === null ? void 0 : { amount: r }) : [], o = st({
			uiBonuses: Ae,
			selectedBonusCode: Fe,
			availableBonuses: i
		});
		if (M.offers !== void 0 && M.selectedOfferId && !i.some((e) => e.code === M.selectedOfferId)) throw Error("error.payment_context_changed");
		return Hr({
			values: t,
			hasAmountField: Gt,
			merchantId: R,
			userId: pe,
			sessionId: z,
			accountId: It,
			currency: fe,
			service: Rt,
			bonusCode: M.offers === void 0 ? o : a(M.offers, M.selectedOfferId),
			locales: Je,
			extra: je,
			returnUrl: Pe,
			method: Pt,
			type: Nt,
			debug: P,
			overrideRaw: n
		});
	}, [
		It,
		fe,
		P,
		je,
		at,
		Je,
		R,
		Pt,
		Gt,
		M.offers,
		M.selectedOfferId,
		Pe,
		Fe,
		Rt,
		z,
		Nt,
		Ae,
		pe
	]), oa = K(async (e, t) => {
		if (ht && !o || se && !ce?.checkout.canPay()) return;
		if (H) {
			try {
				await ra();
			} finally {
				t.setSubmitting(!1);
			}
			return;
		}
		let n = Xi.current, r = Qi.current, i = P ? bi : void 0;
		try {
			if (n === void 0 && !o && N && Yi.current) {
				let t = Yi.current(e);
				n = N.beginPreparation(t.capture, t.material), Xi.current = n;
			}
			if (!await Yd(li)) return;
			let a = sr({
				values: e,
				amountValueOverride: v,
				initialAmount: le,
				shouldHideAmountField: Ht,
				hasAmountField: Gt,
				lockAmount: I
			});
			if (!V) return;
			let s = qe(V, typeof a.amount == "string" ? a.amount : "", {
				method: F,
				user: me,
				values: a
			});
			if (!s.isValid) {
				let e = ue(V, s, a, ze);
				t.setFieldError("amount", e || x(s, B, We));
				return;
			}
			let c = await zr(a, Ji, Rr.current);
			if (r !== Qi.current) return;
			if (o) {
				o({
					values: c,
					hasHostedFields: G
				});
				return;
			}
			let l = Yi.current?.();
			n !== void 0 && l && N?.verifyPreparation(n, l.material);
			let d = Pr(aa(V, c, i), {
				type: V.type,
				method: V.method,
				...l?.riskContext
			});
			if (r !== Qi.current) return;
			if (n !== void 0 && Yi.current) {
				let e = Yi.current();
				N?.verifyPreparation(n, e.material);
				let t = j(d.amount);
				if (t === void 0 != (e.capture.amount === void 0) || t !== void 0 && e.capture.amount !== void 0 && f(t, e.capture.amount) !== 0 || d.currency !== e.capture.currency || d.merchantId !== e.capture.merchantId || d.userId !== pe || d.accountId !== It || d.service !== (u(Rt) ?? void 0) || d.merchantRequestId !== e.requestId) throw Error("error.payment_context_changed");
			}
			di(!0);
			try {
				if (n === void 0 ? await fi(d) : await fi(d, n), n !== void 0 && !N?.acceptsCreation(n)) return;
				k?.(), ae && kt(Dt);
			} catch {} finally {
				di(!1);
			}
		} catch (e) {
			di(!1);
			let t = e instanceof Error ? e : Error(String(e)), r = Ef(t.message);
			n !== void 0 && N?.abandonPreparation(n, t.message === "error.payment_context_changed" ? t.message : void 0), Dn(t.message === "error.payment_context_changed" ? null : r);
		} finally {
			n !== void 0 && N?.abandonPreparation(n), Xi.current === n && (Xi.current = void 0), t.setSubmitting(!1);
		}
	}, [
		H,
		ra,
		N,
		ce,
		se,
		aa,
		pe,
		It,
		Rt,
		P,
		fi,
		le,
		v,
		Ji,
		o,
		k,
		ae,
		V,
		F,
		me,
		We,
		B,
		ze,
		Gt,
		I,
		Ht,
		G,
		bi,
		Dt,
		kt,
		ht
	]), sa = K((e) => {
		let t = sr({
			values: e,
			amountValueOverride: v,
			initialAmount: le,
			shouldHideAmountField: Ht,
			hasAmountField: Gt,
			lockAmount: I
		});
		H && V && Tt(t);
		let n = af(Bt, Ht && !I);
		c === "confirm" && (n = I ? (Bt ?? []).filter((e) => e.id === "amount") : []);
		let r = H && V ? { ...H.ordinaryForm.getSnapshot().errors } : oe(Re(n, t).filter((e) => e.id !== "amount"), t, ze);
		if (V) {
			let e = qe(V, typeof t.amount == "string" ? t.amount : "", {
				method: F,
				user: me,
				values: t
			});
			if (!e.isValid) {
				let n = ue(V, e, t, ze);
				r.amount = r.amount || n || x(e, B, We) || B("error.presentation_intent_invalid_input");
			}
		}
		return r;
	}, [
		H,
		V,
		Tt,
		v,
		Bt,
		le,
		I,
		Gt,
		c,
		Ht,
		ze,
		B,
		We,
		F,
		me
	]), ca = X(null), la = K((e, t) => {
		ca.current?.(e, t);
	}, []);
	J(() => {
		ca.current = async (e, n) => {
			let r = li.current;
			if (!r || !N || !V || !R || !z || F !== t.PAYIN || V.method !== "payin" || o || G || yi || N.isBlocked() || vt?.key !== n.key || se && !ce.checkout.canPay()) return;
			let i, a, s = !1;
			try {
				let t = Yi.current?.(r.values), n = sa(r.values);
				if (!t || ye(n)) {
					r.setErrors(n);
					return;
				}
				let o = Ne(t.capture.amount ?? "", fe);
				if (!o) {
					Oi("wallet.invalid_amount");
					return;
				}
				let c = sr({
					values: r.values,
					amountValueOverride: v,
					initialAmount: le,
					shouldHideAmountField: Ht,
					hasAmountField: Gt,
					lockAmount: I
				});
				if (P && bi) throw Error("error.payment_context_changed");
				let l = aa(V, {
					...c,
					amount: o.amount
				});
				if (l.accountId || l.input?.walletToken !== void 0 || l.input?.transactionToken !== void 0) throw Error("error.payment_context_changed");
				let u = N.beginPreparation(t.capture, t.material);
				i = u, Xi.current = u;
				let d = new AbortController();
				a = d, ki.current = d;
				let f = () => {
					let e = Yi.current?.();
					if (!e || d.signal.aborted || se && !ce.checkout.canPay()) throw Error("error.payment_context_changed");
					N.verifyPreparation(u, e.material);
				};
				Oi(null), Ti(!0);
				let p = await cu(e, o, {
					client: mt,
					merchantId: R,
					signal: d.signal
				}, f);
				if (!p) return;
				f();
				let m = Pr({
					...l,
					...o
				}, {
					type: V.type,
					method: V.method,
					...Yi.current?.().riskContext,
					transportInput: p
				});
				if (f(), s = !0, await pi(m, u, p), !N.acceptsCreation(u)) return;
				k?.(), ae && kt(Dt);
			} catch (e) {
				if (!s && !a?.signal.aborted) {
					let t = e instanceof Error && e.message === "error.payment_context_changed";
					Oi(t ? "error.payment_context_changed" : "wallet.approval_failed");
				}
			} finally {
				i !== void 0 && N.abandonPreparation(i), Xi.current === i && (Xi.current = void 0), a && ki.current === a && (ki.current = null, Ti(!1));
			}
		};
	});
	let ua = (vi ? Tf(hi, "error.unknown", B) : null) || Un;
	return V ? /* @__PURE__ */ Q(Ln, {
		initialValues: qi,
		onSubmit: oa,
		validate: sa,
		innerRef: li,
		onReset: () => {
			if (!H) return;
			let e = H.getSnapshot();
			H.dispatch({
				type: "select-payment-type",
				instanceId: e.instanceId,
				id: Se(V)
			});
		},
		validateOnMount: !0,
		children: ({ values: t, errors: n, initialValues: l, submitForm: u, validateForm: f, setFieldValue: m, setFieldTouched: _, isValid: S, dirty: T }) => {
			let E = (e, t) => {
				if (_(e, !0, !1), m(e, t, !0), typeof window > "u" || typeof document > "u") return;
				let n = () => {
					let t = typeof CSS < "u" && typeof CSS.escape == "function" ? CSS.escape(e) : e.replace(/"/g, "\\\""), n = document.querySelector(`[name="${t}"]`);
					n ? n.focus() : document.getElementById(A.id("payment-field", { slug: e }))?.focus();
				}, r = typeof window.requestAnimationFrame == "function" ? window.requestAnimationFrame.bind(window) : null;
				r ? r(n) : setTimeout(n, 0);
			}, te = typeof t.amount == "string" ? t.amount : "", ne = I ? le : v ?? (Ht && Gt ? le : void 0), k = ne ?? te, j = sr({
				values: t,
				amountValueOverride: v,
				initialAmount: le,
				shouldHideAmountField: Ht,
				hasAmountField: Gt,
				lockAmount: I
			}), oe = qe(V, k, {
				method: F,
				user: me,
				values: j
			}), ce = ue(V, oe, j, ze), de = ce || x(oe, B, We), L = !oe.isValid, R = oe.status === "empty" || oe.status === "incomplete" ? void 0 : de, pe = I ? Ge(oe, B, We, ce) : void 0, he = Object.values(l).some(re), z = C && c !== "confirm" && !he && (G || Re(Wt, j).some((e) => !e.hidden && e.type !== "display" && e.type !== "qrcode")), ge = ye(n), _e = ee(c === "confirm" ? [] : Re(Wt, j), j), ve = c === "confirm" || !G || Jd(On), be = T || G && Jd(On), xe = !S || ge || L || _e || !ve || !be && z, Se = ht && !o, Ce = Se && !L && !!k && !Ne(k, fe), we = Se && (Di || Ce) ? B(Di ?? "wallet.invalid_amount") : void 0, Te = se && M.checkoutState?.phase !== "confirmed", Ee = Te || yi || Fn || wi || Se && _t || Ce || xe, De = !xe, Oe = (!vi || S) && Nt !== "info", Ae = !r, je = Ae && Oe, Me = B("payment.submit"), Pe = B("cta.reset"), Le = yi || Fn || wi, Be = yi || Fn || wi, Ve = Be || _t, He = Te ? "checkout.unconfirmed" : void 0, Ue = G ? {
				ready: Rn && En === null,
				dirty: !!On?.dirty,
				valid: !!On?.isValid && En === null,
				complete: !!On?.isComplete && En === null,
				error: En !== null
			} : null, Je = S && !ge && !L && !_e && (!Ue || Ue.valid), Ye = Je && ve, Xe = Ot && ae && c === "form", Ze = Xe ? Vd({
				amount: k,
				bonusCode: M.offers === void 0 ? Fe : a(M.offers, M.selectedOfferId) ?? null,
				canSubmit: Oe && !Ee && !Se,
				complete: Ye,
				currency: fe,
				dirty: T || !!Ue?.dirty,
				errors: n,
				fields: Wt,
				hostedFields: Ue,
				initialValues: l,
				method: F,
				paymentType: V,
				submitting: Be,
				valid: Je,
				values: j
			}) : null, Qe = c !== "confirm", et = Qe && G, tt = (ie || je) && !et && hn.length === 0, nt = (ie || je) && hn.length > 0, rt = et && Qt.length > 0, it = et && $t.length > 0, at = p(k) || k || void 0, ot = !I && !ke && Qe && qt.length > 0 && !!Wt.find((e) => e.id === nf), st = Ae && Oe ? 1 : 0, ct = fn.length + +!!rt + +!!et + +!!it + hn.length + st, lt = fn.length, dt = lt + +!!rt, pt = dt + +!!et, mt = pt + +!!it, gt = mt + hn.length, yt = (e) => ot && e === nf ? /* @__PURE__ */ Q(hu, {
				suggestions: qt,
				activeSuggestion: at,
				onSelect: (e) => {
					m(nf, g(e), !0);
				},
				formatLabel: Jt,
				amountLimits: zt,
				size: "xs"
			}) : null, bt = Yt(t), xt = (e) => {
				let t = bt.get(e);
				return $i(t) ? /* @__PURE__ */ Q("div", {
					"data-pc-ui": "",
					className: ea,
					children: /* @__PURE__ */ Q(na, {
						notification: t,
						resolvedContent: Vt.get(e),
						translateKeys: ze
					})
				}) : null;
			}, St = (e, { isLastRenderableField: t }) => {
				let n = bt.get(e), r = n && !$i(n) ? n : null, i = P && Of(e);
				return !r && !i ? null : /* @__PURE__ */ $("div", {
					"data-pc-ui": "",
					className: ta,
					children: [r && /* @__PURE__ */ Q(na, {
						notification: r,
						resolvedContent: Vt.get(e),
						translateKeys: ze
					}), i && /* @__PURE__ */ $("div", {
						"data-pc-ui": "",
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ Q("span", {
							"data-pc-ui": "",
							className: "text-sm font-medium",
							children: "Debug"
						}), Df(e).map(({ value: t, label: n }) => /* @__PURE__ */ Q(nn, {
							variant: "neutral",
							size: "sm",
							disabled: yi,
							onClick: () => {
								E(e, t);
							},
							label: n
						}, `${e}_${n}`))]
					})]
				});
			}, Ct = (e) => e !== nf || !y ? null : /* @__PURE__ */ Q("div", {
				"data-pc-ui": "",
				"data-slot": "payment-form-after-amount",
				className: "flex min-w-0 flex-col gap-2",
				children: y
			}), wt = et && an, Tt = Er?.length === 1 && Er[0]?.id === tf, U = et && tn && !wt, kt = w && tn && !sn, At = !w && (fn.length > 0 || hn.length > 0), jt = U, Mt = ln && At && et && D === "contained", Pt = ln && At && !et && D === "contained", It = ln && sn, Lt = ln && w && !sn, Rt = kt && Lt, Bt = Lt || It || Mt || Pt, en = !(!b || w || Ht || !ln || D !== "contained"), on = U && Rt, dn = (!et || on) && (en || !ot), gn = U && !w && ln && D === "contained", _n = U && !gn && !on ? cf : Ft, vn = (e) => !1, yn = (e) => /* @__PURE__ */ Q(kd, {
				kind: "field-panel",
				spacing: cn,
				fieldEdgeSpacing: dn ? "balanced" : "default",
				children: e
			}), bn = (e) => yn(/* @__PURE__ */ Q("div", {
				"data-pc-ui": "",
				className: _n,
				children: e
			})), xn = (e, t) => /* @__PURE__ */ $($n, { children: [
				e && /* @__PURE__ */ Q(kd, {
					kind: "field-panel",
					layoutSlot: "payment-form-amount-surface",
					fieldEdgeSpacing: ot ? "default" : "balanced",
					children: e
				}),
				b?.afterAmount,
				t.length > 0 && bn(t)
			] }), Sn = wt ? {
				marginInline: Wn ? "calc(var(--pc-size-input-focus-ring, 3px) * -1)" : -4,
				...Wn ? { marginBlock: "calc(var(--pc-size-input-focus-ring, 3px) * -1)" } : {}
			} : void 0, Cn = {
				margin: -4,
				width: "calc(100% + 8px)"
			}, wn = {
				marginInline: -4,
				width: "calc(100% + 8px)"
			}, Tn = U ? wn : Cn;
			wt && (Tn = Gn === null ? void 0 : { height: Gn }), !wt && Gn !== null && (Tn = {
				...U ? wn : Cn,
				height: U || typeof Gn != "number" ? Gn : Gn + 8
			});
			let Dn;
			wt || (Dn = U ? { insetInline: -4 } : { inset: -4 });
			let kn = /* @__PURE__ */ $("div", {
				"data-pc-ui": "",
				"data-theme": wt ? void 0 : ft,
				className: W(A.className("hosted-fields-frame"), "relative", wt ? "overflow-hidden rounded-[var(--pc-radius-lg)] bg-transparent" : "overflow-visible bg-transparent"),
				style: { ...Sn },
				children: [/* @__PURE__ */ Q("div", {
					ref: Nr,
					"data-pc-ui": "",
					"aria-hidden": !Rn || void 0,
					"data-slot": "hosted-fields-target",
					"data-state": Rn ? "ready" : "loading",
					inert: !Rn || void 0,
					className: W(A.className("hosted-fields-target"), "w-full overflow-hidden", !Rn && "pointer-events-none", O && Rn && "duration-180 ease-out", O && Rn && (wt ? "transition-[height,opacity]" : "transition-opacity"), Rn ? "opacity-100" : "opacity-0"),
					style: Tn
				}), G && /* @__PURE__ */ Q("div", {
					"data-pc-ui": "",
					"aria-hidden": "true",
					"data-testid": "cashier-hosted-fields-skeleton",
					"data-slot": "hosted-fields-skeleton-layer",
					"data-state": vr,
					className: W(A.className("hosted-fields-skeleton"), "pointer-events-none absolute inset-0 z-10 overflow-hidden", O && "transition-opacity duration-180 ease-out", gr ? "opacity-100" : "opacity-0"),
					style: Dn,
					children: /* @__PURE__ */ Q(Ei, {
						fields: kr,
						className: "h-full"
					})
				})]
			}), An = !!(mn && _f(mn)), jn = oi && ii ? /* @__PURE__ */ Q(Uf, {
				brand: ti?.brand,
				logo: ni,
				fallbackLogo: ri
			}) : null, Mn = !!(mn && An), Nn = Mn ? mn : null, In = !!(Nn && jn), Ln = wt && !!Nn, zn = Ln, Bn = [...pn ? [pn] : []], Vn = Ln ? Bn : [...Bn, ...Nn ? [Nn] : []], Un = tn, Kn = uf;
			wt && (Kn = Wn ? df : lf);
			let qn = Bn.length > 0 ? /* @__PURE__ */ Q(pu, {
				validationMode: H ? "external" : "local",
				amountValidationMode: "external",
				textMode: H ? "resolved" : "keys",
				fields: Bn,
				translateKey: B,
				translateKeys: ze,
				disabled: yi,
				amountError: R,
				renderBelowFieldContent: yt,
				belowFieldContentInheritsTheme: !1,
				renderBeforeField: xt,
				renderAfterField: St,
				renderAfterFieldRow: Ct,
				reserveInputMessageSpace: Un,
				reserveCheckboxMessageSpace: Un,
				reserveLastCheckboxMessageSpace: Un,
				reserveLastAmountMessageSpace: Un,
				addFirstFieldTopPadding: !1,
				addLastFieldBottomPadding: !1
			}) : null, Jn = Nn ? /* @__PURE__ */ Q("div", {
				"data-pc-ui": "",
				"data-slot": "cashier-card-shell-inline-footer-row",
				className: W("w-full min-w-0", zn ? "pr-16" : void 0),
				children: /* @__PURE__ */ Q(pu, {
					validationMode: H ? "external" : "local",
					amountValidationMode: "external",
					textMode: H ? "resolved" : "keys",
					fields: [Nn],
					translateKey: B,
					translateKeys: ze,
					disabled: yi,
					amountError: R,
					renderBelowFieldContent: yt,
					belowFieldContentInheritsTheme: !1,
					renderBeforeField: xt,
					renderAfterField: St,
					renderAfterFieldRow: Ct,
					reserveInputMessageSpace: Un,
					reserveCheckboxMessageSpace: Un,
					reserveLastCheckboxMessageSpace: Un,
					reserveLastAmountMessageSpace: Un,
					addFirstFieldTopPadding: !1,
					addLastFieldBottomPadding: !1
				})
			}) : null, K;
			Ln ? K = /* @__PURE__ */ $("div", {
				"data-pc-ui": "",
				"data-slot": "cashier-card-shell-details-stack",
				className: "relative flex w-full min-w-0 flex-col gap-1",
				children: [
					qn,
					Jn,
					zn && /* @__PURE__ */ Q("div", {
						"data-pc-ui": "",
						"data-slot": "cashier-card-shell-inline-brand",
						className: W(ff, kt ? "bottom-0" : "bottom-[calc(var(--pc-panel-edge-inset,0px)+var(--pc-panel-extra-inset,0px))]"),
						"aria-hidden": !In,
						children: In ? jn : null
					})
				]
			}) : Vn.length > 0 && (K = /* @__PURE__ */ Q(pu, {
				validationMode: H ? "external" : "local",
				amountValidationMode: "external",
				textMode: H ? "resolved" : "keys",
				fields: Vn,
				translateKey: B,
				translateKeys: ze,
				disabled: yi,
				amountError: R,
				renderBelowFieldContent: yt,
				belowFieldContentInheritsTheme: !1,
				renderBeforeField: xt,
				renderAfterField: St,
				renderAfterFieldRow: Ct,
				reserveInputMessageSpace: Un,
				reserveCheckboxMessageSpace: Un,
				reserveLastCheckboxMessageSpace: Un,
				reserveLastAmountMessageSpace: Un,
				addFirstFieldTopPadding: !1,
				addLastFieldBottomPadding: !1
			}));
			let Yn = K, q = mn && !Mn ? /* @__PURE__ */ Q("div", {
				"data-pc-ui": "",
				className: "min-w-0 flex-1",
				children: /* @__PURE__ */ Q(pu, {
					validationMode: H ? "external" : "local",
					amountValidationMode: "external",
					textMode: H ? "resolved" : "keys",
					fields: [mn],
					translateKey: B,
					translateKeys: ze,
					disabled: yi,
					amountError: R,
					renderBelowFieldContent: yt,
					belowFieldContentInheritsTheme: !1,
					renderBeforeField: xt,
					renderAfterField: St,
					renderAfterFieldRow: Ct,
					reserveInputMessageSpace: Un,
					reserveCheckboxMessageSpace: Un,
					reserveLastCheckboxMessageSpace: Un,
					reserveLastAmountMessageSpace: Un,
					addFirstFieldTopPadding: !1,
					addLastFieldBottomPadding: !1
				})
			}) : null, Xn = In ? null : jn, J = oi && !Nn && !!(ut || ii), Y = q || Xn ? /* @__PURE__ */ $("div", {
				"data-pc-ui": "",
				"data-slot": "cashier-card-shell-footer-row",
				className: W("flex min-w-0 items-end w-full gap-[var(--pc-resolved-space-inline-gap,1rem)] pb-1.5", q ? "justify-between" : "justify-end px-0.5"),
				children: [q, Xn]
			}) : void 0, Zn = wt && !(kt && wt) && (!!q || Y == null && !J), X = kn;
			tn && (X = /* @__PURE__ */ Q(kd, {
				kind: "field-panel",
				active: gn,
				spacing: cn,
				children: /* @__PURE__ */ Q(Xt, {
					presentation: wt ? "card" : "fields",
					securityCodeOnly: Tt,
					dataTheme: si,
					brandMotionKey: ci,
					className: wt ? A.className("hosted-fields-card-shell") : cf,
					rootAttributes: { "data-slot": U ? "cashier-unbranded-card-fields" : void 0 },
					cardFields: kn,
					details: Yn,
					detailsClassName: wt ? Kn : "mt-0",
					footer: Y,
					footerClassName: "w-full",
					reserveFooterSpace: J,
					hasReservedTrailingMessageSpace: Zn
				})
			}));
			let Z = fn.length > 0 || en ? /* @__PURE__ */ Q("div", {
				"data-pc-ui": "",
				className: "contents",
				children: /* @__PURE__ */ Q(pu, {
					validationMode: H ? "external" : "local",
					amountValidationMode: "external",
					textMode: H ? "resolved" : "keys",
					fields: fn,
					translateKey: B,
					translateKeys: ze,
					disabled: yi,
					amountError: R,
					renderBelowFieldContent: yt,
					belowFieldContentInheritsTheme: !1,
					renderBeforeField: xt,
					renderAfterField: St,
					renderAfterFieldRow: Ct,
					renderAmountAndDetails: en ? xn : void 0,
					animateRows: O,
					animationStartIndex: 0,
					animationTotalCount: ct,
					animationDirection: "reverse",
					reserveCheckboxMessageSpace: !1,
					reserveLastCheckboxMessageSpace: !U && jt,
					reserveLastAmountMessageSpace: !1,
					addFirstFieldTopPadding: !U && (!Bt && !un || vn(fn)),
					addLastFieldBottomPadding: !U && !Bt && !un && !tt,
					reserveTrailingActionClearance: tt
				})
			}) : null, Qn = U || Mt ? "relative mbe-0 w-full" : kt ? "relative mbe-[var(--pc-resolved-space-stack-gap-compact,0.5rem)] @md:mbe-[var(--pc-resolved-space-stack-gap,1rem)] w-full" : "relative mbe-[var(--pc-resolved-space-stack-gap-compact,0.5rem)] w-full", er = w && U && kt && fn.length === 0 && hn.length === 0 && Zt.length === 0, tr = Rt && (!!Z || hn.length > 0), nr = et ? /* @__PURE__ */ $(kd, {
				kind: tr ? "field-panel" : "form",
				chrome: Rt ? "contained" : "plain",
				active: Rt ? on : er,
				spacing: cn,
				fieldEdgeSpacing: on && dn ? "balanced" : "default",
				children: [_r && /* @__PURE__ */ Q("span", {
					"data-pc-ui": "",
					className: "sr-only",
					role: "status",
					"aria-live": "polite",
					"data-slot": "hosted-fields-loading-status",
					children: B("loading.hosted_fields")
				}), /* @__PURE__ */ $("div", {
					"data-pc-ui": "",
					id: A.id("hosted-fields-container"),
					ref: Ar,
					"aria-busy": _r ? !0 : void 0,
					className: W(A.className("hosted-fields-container"), Qn, O && "pc-enter-rise-item"),
					"data-motion": O ? void 0 : "static",
					"data-testid": "cashier-hosted-fields-container",
					style: O ? Pn({
						index: dt,
						total: ct,
						direction: "reverse"
					}) : void 0,
					children: [X, /* @__PURE__ */ Q("div", {
						"data-pc-ui": "",
						"aria-hidden": "true",
						className: "pointer-events-none invisible absolute inset-x-0 top-0 -z-10 overflow-hidden",
						children: /* @__PURE__ */ Q("div", {
							"data-pc-ui": "",
							ref: Fr,
							className: "w-full min-w-0",
							children: /* @__PURE__ */ Q(Ei, { fields: kr })
						})
					})]
				})]
			}) : null, rr = (e, t) => e.length > 0 ? /* @__PURE__ */ Q("div", {
				"data-pc-ui": "",
				className: W(A.className("hosted-fields-notifications"), "@xl:col-span-2", t.placement === "top" ? ea : [ta, "mbe-[var(--pc-resolved-space-stack-gap-spacious,1.25rem)]"], O && "pc-enter-rise-item"),
				style: O ? Pn({
					index: t.animationIndex,
					total: ct,
					direction: "reverse"
				}) : void 0,
				children: e.map(({ fieldId: e, notification: t }) => /* @__PURE__ */ Q(na, {
					notification: t,
					resolvedContent: Vt.get(e),
					translateKeys: ze
				}, `${e}-${t.key}-${t.type}`))
			}) : null, ir = rt ? rr(Qt, {
				placement: "top",
				animationIndex: lt
			}) : null, ar = it ? rr($t, {
				placement: "bottom",
				animationIndex: pt
			}) : null, or = hn.length > 0 ? /* @__PURE__ */ Q("div", {
				"data-pc-ui": "",
				className: "contents",
				children: /* @__PURE__ */ Q(pu, {
					validationMode: H ? "external" : "local",
					amountValidationMode: "external",
					textMode: H ? "resolved" : "keys",
					fields: hn,
					translateKey: B,
					translateKeys: ze,
					disabled: yi,
					amountError: R,
					renderBelowFieldContent: yt,
					belowFieldContentInheritsTheme: !1,
					renderBeforeField: xt,
					renderAfterField: St,
					renderAfterFieldRow: Ct,
					animateRows: O,
					animationStartIndex: mt,
					animationTotalCount: ct,
					animationDirection: "reverse",
					reserveCheckboxMessageSpace: !1,
					reserveLastCheckboxMessageSpace: !U && jt,
					reserveLastAmountMessageSpace: !1,
					addFirstFieldTopPadding: !U && (!Bt && !un || vn(hn)),
					addLastFieldBottomPadding: !U && !Bt && !un && !nt,
					reserveTrailingActionClearance: !U && nt
				})
			}) : null, cr = w && (!!Z || !!or || !kt && (!!nr || !!ir || !!ar)), lr = /* @__PURE__ */ $($n, { children: [
				Z,
				!kt && ir,
				!kt && nr,
				!kt && ar,
				or
			] }), ur = /* @__PURE__ */ Q("div", {
				"data-pc-ui": "",
				"data-slot": "quick-payment-form-grid",
				className: rn(_n, sn && "overflow-visible gap-y-[var(--pc-space-panel-gap,var(--pc-resolved-space-stack-gap-spacious,1.25rem))]", sn && U ? "pbs-[var(--pc-resolved-space-inset,1rem)]" : sn || kt ? "pt-0" : wt ? "pbs-[var(--pc-resolved-space-inset-compact,0.5rem)]" : "pt-0"),
				children: lr
			}), dr = It ? yn(ur) : ur, fr = /* @__PURE__ */ $($n, { children: [
				kt && ir,
				kt && nr,
				kt && ar,
				cr && /* @__PURE__ */ Q(kd, {
					kind: "form",
					spacing: cn,
					chrome: sn ? "plain" : "contained",
					fieldEdgeSpacing: dn ? "balanced" : "default",
					animateEntrance: O,
					children: dr
				})
			] }), pr = /* @__PURE__ */ $($n, { children: [
				!en && Mt && Z ? bn(Z) : Z,
				ir,
				nr,
				ar,
				Mt && or ? bn(or) : or
			] }), mr = !en && Pt ? bn(pr) : pr, hr = A.attrs("payment-form", { slug: e }), yr = rn(hr.className, w ? "contents" : [
				_n,
				(en || Mt) && "gap-[var(--pc-resolved-space-stack-gap,1rem)]",
				O && "pc-enter-rise",
				"pt-0"
			]), br = w ? fr : mr;
			return /* @__PURE__ */ $($n, { children: [
				H && /* @__PURE__ */ Q(tu, { runtime: H }),
				Xe && /* @__PURE__ */ Q($e, {
					sourceId: Dt,
					state: Ze,
					resolveState: H ? {
						map: Et,
						values: j
					} : void 0
				}),
				!H && /* @__PURE__ */ Q(Jf, {
					attempt: N,
					values: t,
					readMaterial: Yi
				}),
				/* @__PURE__ */ Q(Wf, {
					enabled: Kt,
					externalAmountValue: ne,
					hasAmountField: Gt,
					amountValue: k,
					sharedAmount: le,
					setFieldValue: m,
					validateForm: f,
					setCashierState: Ie
				}),
				s && /* @__PURE__ */ Q(Gf, {
					onValuesChange: s,
					values: j,
					fields: Ut,
					hasHostedFields: G
				}),
				i && /* @__PURE__ */ Q(qf, {
					onPromptStateChange: i,
					isComplete: De,
					errorMessage: ua,
					walletErrorMessage: h ? we : void 0
				}),
				r && /* @__PURE__ */ Q(Kf, {
					onActionsChange: r,
					submitLabel: Me,
					resetLabel: Pe,
					submitDisabled: Ee,
					submitVisible: Oe,
					submitLoading: Be,
					resetDisabled: Le,
					resetVisible: P,
					submitForm: () => ia(u),
					usesWalletControl: Se,
					walletDescriptor: G ? null : vt,
					walletLocale: Ke ?? "",
					walletLoading: Ve,
					walletBlockedMessageKey: He,
					onWalletApprove: la,
					onReset: Hi
				}),
				pe && pe !== d && /* @__PURE__ */ Q(mu, { message: pe }),
				!h && we && /* @__PURE__ */ Q(mu, { message: we }),
				Qe && /* @__PURE__ */ Q(Hn, {
					id: A.id("payment-form", { slug: e }),
					className: yr,
					"data-pc-slot": hr["data-pc-slot"],
					"data-pc-slug": hr["data-pc-slug"],
					"data-pc-part": hr["data-pc-part"],
					noValidate: !0,
					onSubmit: (e) => {
						e.preventDefault(), e.stopPropagation(), ia(u);
					},
					children: br
				}),
				Ae && Oe && /* @__PURE__ */ Q("div", {
					"data-pc-ui": "",
					className: O ? "pc-enter-rise-item" : void 0,
					style: O ? Pn({
						index: gt,
						total: ct,
						direction: "reverse"
					}) : void 0,
					children: Se ? /* @__PURE__ */ Q(su, {
						descriptor: G ? null : vt,
						locale: Ke ?? "",
						disabled: Ee,
						loading: Ve,
						blockedMessageKey: He,
						onApprove: la
					}) : /* @__PURE__ */ Q(nn, {
						variant: "primary",
						disabled: Ee,
						loading: Be,
						onClick: () => {
							ia(u);
						},
						label: Me
					})
				})
			] });
		}
	}) : null;
}
function Uf({ brand: e, logo: t, fallbackLogo: n }) {
	let [r, i] = Z(null), [a, o] = Z({
		key: "",
		values: []
	}), s = ou(Y(() => ({ current: r }), [r]), !!r), [c, l] = Z("default");
	J(() => {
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
	].join("|"), d = a.key === u ? a.values : [], f = wd(t) || Td(t, e), p = It(t, c, !1), m = It(n, c, !1), h = (f ? [...m, ...p] : [...p, ...m]).find((e) => !d.includes(e));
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
			className: W("block h-5 w-12 shrink-0 object-contain object-right", "pc-cashier-card-brand-fade"),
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
function Wf({ enabled: e, externalAmountValue: t, hasAmountField: n, amountValue: r, sharedAmount: i, setFieldValue: a, validateForm: o, setCashierState: s }) {
	let c = X(r), l = X(i), u = X(i), d = X({
		externalAmountValue: t,
		hasAmountField: n
	});
	return q(() => {
		let e = d.current;
		(e.externalAmountValue !== t || e.hasAmountField !== n) && (d.current = {
			externalAmountValue: t,
			hasAmountField: n
		}, o());
	}, [
		t,
		n,
		o
	]), q(() => {
		let t = r !== c.current, n = i !== l.current;
		c.current = r, l.current = i, e && (n && !t && r !== i ? (c.current = i, u.current = i, a(nf, i, !0)) : !t && n ? u.current = i : r !== u.current && (u.current = r, s((e) => e.initialAmount === r ? e : {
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
function Gf({ onValuesChange: e, values: t, fields: n, hasHostedFields: r }) {
	return q(() => {
		e({
			values: Xd(t, n),
			hasHostedFields: r
		});
	}, [
		n,
		r,
		e,
		t
	]), null;
}
function Kf({ onActionsChange: e, submitLabel: t, resetLabel: n, submitDisabled: r, submitVisible: i, submitLoading: a, resetDisabled: o, resetVisible: s, submitForm: c, usesWalletControl: l, walletDescriptor: u, walletLocale: d, walletLoading: f, walletBlockedMessageKey: p, onWalletApprove: m, onReset: h }) {
	let g = X(c), _ = X(h);
	q(() => {
		g.current = c;
	}, [c]), q(() => {
		_.current = h;
	}, [h]);
	let v = K(() => g.current(), []), y = K(() => {
		_.current();
	}, []), b = Y(() => ({
		submit: {
			label: t,
			disabled: r,
			visible: i,
			loading: a,
			onClick: v,
			walletControl: l && m ? /* @__PURE__ */ Q(su, {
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
	return q(() => {
		e && e(b);
	}, [b, e]), q(() => () => {
		e?.(null);
	}, [e]), null;
}
function qf({ onPromptStateChange: e, isComplete: t, errorMessage: n, walletErrorMessage: r }) {
	return q(() => (e({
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
function Jf({ attempt: e, values: t, readMaterial: n }) {
	return J(() => {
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
function Yf({ paymentType: e, selectionId: t, amountValue: n, valueOverrides: r, hideAmountField: i = !1, presentedAmountError: a, showWalletErrorInParent: o, renderAfterAmountField: s, surfaceChrome: c = "contained", fieldPanelMode: l = "auto", onActionsChange: u, onPromptStateChange: d, onPreparedValues: f, onValuesChange: p, submitMode: m = "prepare", reserveTrailingActionSpace: h = !1, animateEntrance: g = !0, observePublicState: _ = !0, onPaymentSubmitted: v }) {
	let { translateKeys: y } = be(), b = t ?? Se(e), x = gt(e), S = D(e, n), C = x && i, w = K((e) => {
		d(b, e);
	}, [d, b]), T = K((t) => {
		f(e, t);
	}, [f, e]), E = K((t) => {
		p(e, t);
	}, [p, e]), ee = e.notifications ?? [], te = ee.filter((e) => e.orientation === "top"), ne = ee.filter((e) => e.orientation !== "top");
	return /* @__PURE__ */ $($n, { children: [
		te.length > 0 && /* @__PURE__ */ Q("div", {
			"data-pc-ui": "",
			className: "mb-2 flex flex-col gap-2",
			children: te.map((e, t) => /* @__PURE__ */ Q(na, {
				notification: e,
				translateKeys: y
			}, `${e.key}-${e.type}-${String(t)}`))
		}),
		/* @__PURE__ */ Q(Hf, {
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
		ne.length > 0 && /* @__PURE__ */ Q("div", {
			"data-pc-ui": "",
			className: "mt-3 mb-2 flex flex-col gap-2",
			children: ne.map((e, t) => /* @__PURE__ */ Q(na, {
				notification: e,
				translateKeys: y
			}, `${e.key}-${e.type}-${String(t)}`))
		})
	] });
}
// src/components/AccordionSummaryFooter.tsx
function Xf({ summaryFields: e, amountDisplay: t, rowVariants: n, merchantElements: r }) {
	return e.length === 0 && !r ? null : /* @__PURE__ */ Q(sa, {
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
function Zf({ group: e, first: t, scope: n }) {
	let r = St().attrs("payment-types-section-heading", { slug: `${n ?? "methods"}-${e.id}` });
	return /* @__PURE__ */ Q("h3", {
		"data-pc-ui": "",
		...r,
		"data-pc-heading": "section",
		"data-pc-heading-source": "payment-section-heading",
		"data-section-kind": e.kind,
		"data-section-id": e.sectionId,
		"data-i18n-key": e.label.key,
		className: W(r.className, "col-span-full min-w-0 whitespace-normal break-words", "[text-align:var(--pc-text-align-payment-section-heading,start)]", "text-[var(--pc-color-payment-section-heading-foreground,var(--pc-resolved-theme-foreground))]"),
		style: {
			...Ot,
			marginBlockStart: t ? 0 : U
		},
		children: /* @__PURE__ */ Q(yt, { children: e.label.value })
	});
}
var Qf = (e, t, n) => {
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
		return t ? [/* @__PURE__ */ Q(Zf, {
			group: t.group,
			first: t.first,
			scope: n
		}, `heading:${t.group.id}`), e] : [e];
	});
};
// src/components/BonusCountBadge.tsx
function $f({ count: e, domSlug: t }) {
	let n = St();
	return /* @__PURE__ */ Q(gn, {
		count: e,
		attributes: (e) => ({
			className: n.className(e, t ? { slug: t } : void 0),
			id: t ? n.id(e, { slug: t }) : void 0
		})
	});
}
// src/ui/PaymentTypesList.tsx
function ep({ paymentTypes: e, paymentTypeGroups: t, onSelect: n, listStyle: r, inDrawer: i, showMeta: a = !1, selectable: o = !1, selectedPaymentType: s, renderActions: c, isPaymentTypeDisabled: l, interactionLocked: u = !1, preserveDisabledSelection: d = !1, includeItemDataTheme: f = !0, domScope: p, bonusEvaluationContext: m, ...h }) {
	let { translateKey: g } = be(), { getBonusCountForPaymentType: _ } = He(), { uiListStyle: v } = Yn(de), y = r ?? v, b = Y(() => ce(e, s), [e, s]), x = Y(() => e.map((e) => {
		let t = Se(e), n = typeof m == "function" ? m(e) : m, r = _(e, n);
		return {
			paymentTypeKey: t,
			paymentType: e,
			count: r,
			label: r > 0 ? /* @__PURE__ */ Q($f, {
				count: r,
				domSlug: t
			}) : null
		};
	}), [
		m,
		_,
		e
	]);
	return /* @__PURE__ */ Q(Ml, {
		...h,
		surface: "payment-types-list",
		listStyle: y,
		domScope: p,
		inDrawer: i,
		itemCount: x.length,
		children: (e) => Qf(x.map(({ paymentTypeKey: t, paymentType: r, count: i, label: s }, p) => {
			let { name: m, nameKeys: h, logo: _, limits: v, fee: y } = r, x = t, S = k(r), w = !!l?.(r), T = S || w, E = u || w && !S, D = o && b === r && (!T || d), ee = c?.(r), te = A(r);
			return /* @__PURE__ */ Q(kl, {
				selectionId: t,
				domSlug: x,
				name: m,
				presentationPaymentType: r,
				nameKeys: h,
				logo: _,
				limits: v,
				fee: y,
				showMeta: a,
				title: te ?? void 0,
				badges: S ? [{
					id: "unavailable",
					label: g(pe),
					status: {
						tone: "neutral",
						showMarker: !1,
						statusLabel: g(C)
					}
				}] : void 0,
				bonusLabel: s,
				hasAvailableBonuses: i > 0,
				onSelect: n,
				interactive: !S,
				isSelected: D,
				isDisabled: E,
				isUnavailable: S,
				includeDataTheme: f,
				actions: ee,
				...e(p)
			}, t);
		}), t, p)
	});
}
// src/hooks/useCashierActionConfirmation.tsx
var tp = ({ isConfirmDisabled: e = !1 } = {}) => {
	let { translateKey: t } = be(), n = ie();
	return Ve({
		presentation: "drawer",
		renderActions: ({ confirmLabel: t, confirmVariant: n, isSubmitting: r, onConfirm: i }) => /* @__PURE__ */ Q(nn, {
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
			renderFooter: (e) => /* @__PURE__ */ Q(xc, {
				placement: "bottom",
				items: [e],
				showFade: !1
			})
		}
	});
}, np = () => {
	let e = ge(), t = me(), n = X(t);
	q(() => {
		n.current = t;
	}, [t]);
	let r = le(), { translateKey: i } = be(), { uiAccountDelete: a, merchantId: o, userId: s, sessionId: c, method: l, currency: u, fetchConfig: d, extraAttributes: f, onAccountDeleted: p } = Yn(de), { selectedPaymentType: m, clearPaymentSelection: h } = Qe(), { openActionConfirmation: g, actionConfirmationModal: _ } = tp({ isConfirmDisabled: t });
	return {
		requestAccountDelete: K((_) => {
			if (!a || t) return;
			let v = _.accountId;
			if (!v) return;
			let y = i(_.name), b = i("account.delete.title"), x = i("account.delete.description"), S = i("cta.delete"), C = i("account.delete.error");
			g({
				title: b,
				description: ke(x, "name", y),
				confirmLabel: S,
				confirmVariant: "danger",
				errorMessage: C,
				onConfirm: async () => {
					if (!n.current) {
						if (!o || !s || !c) throw Error("Missing required account context.");
						await Oe({
							client: e,
							query: {
								merchantId: o,
								userId: s,
								sessionId: c,
								accountId: v
							},
							parseAs: "text"
						}), (m === Se(_) || m === _.name || m === v) && h(), p && p(_), await r.invalidateQueries({ queryKey: O({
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
function rp({ primaryContainer: e, overlayContainer: t, useOverlay: n = !1, bottomGap: r = 16, enabled: i = !0 }) {
	let { contentNode: a, setContentInset: o } = Pc();
	q(() => {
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
var ip = ({ isOpen: e, canShow: t, useOverlayInset: n = !1, contentBottomGap: r = 16, reserveContentInset: i = !0 }) => {
	let { contentNode: a } = Pc(), o = a?.parentElement ?? a ?? null, [s, c] = Z(null), [l, u] = Z(null);
	return rp({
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
}, ap = 12;
function op({ domScope: e, title: t, triggerLabel: n, canOpen: r, shouldRender: i, triggerContent: a, children: o, animationStyle: s, animateTrigger: c = !0, floating: l = !1, actionContent: u, delegateTriggerInteraction: d = !1 }) {
	let f = St(), { translateKey: p } = be(), m = ie(), { items: h, setBottomRailFadeSuppressed: g } = Pc(), [_, v] = Z({
		canOpen: r,
		isOpen: !1
	});
	_.canOpen !== r && v({
		canOpen: r,
		isOpen: !1
	});
	let { isOpen: y } = _, [b, x] = Z(null), S = K(() => {
		v((e) => ({
			...e,
			isOpen: !1
		}));
	}, []), C = K(() => {
		r && v((e) => ({
			canOpen: r,
			isOpen: e.canOpen !== r || !e.isOpen
		}));
	}, [r]), w = y && r, T = l === "adaptive", E = l === !0, D = T && h.bottom.length > 0, ee = bl({
		enabled: T && i,
		target: b,
		measureContentOverflow: !1
	}), te = E || T && ee && !D, { floatingPortalTarget: ne, showOverlay: re, setFloatingContainer: O, setOverlayContainer: ae } = ip({
		isOpen: w,
		canShow: r && te,
		contentBottomGap: ap,
		reserveContentInset: te
	}), k = te ? w && (re || !ne) : w, A = !!(te && ne), j = `${e}-list`, M = f.id(j), oe = f.attrs(j);
	q(() => {
		if (A) return g(!0), () => {
			g(!1);
		};
	}, [g, A]);
	let se = (t) => T ? `${e}-trigger-${t}` : `${e}-trigger`;
	return /* @__PURE__ */ Q(Jr, {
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
		floatingPortalTarget: ne,
		drawerPortalContainer: m,
		isDrawerOpen: k,
		showOverlay: re,
		panelId: M,
		handleClose: S,
		togglePicker: C,
		setInlineTriggerNode: x,
		setFloatingContainer: O,
		setOverlayContainer: ae,
		triggers: {
			inline: {
				id: f.id(se("inline")),
				className: f.className(se("inline"))
			},
			floating: {
				id: f.id(se("floating")),
				className: f.className(se("floating"))
			}
		},
		children: (e) => /* @__PURE__ */ Q("div", {
			"data-pc-ui": "",
			...oe,
			id: M,
			className: W(oe.className, "max-h-full overflow-y-auto scroll-fade-y px-[var(--pc-resolved-space-inset,1rem)] pbs-0 pbe-[var(--pc-resolved-space-inset,1rem)] pc-scrollbar-hidden"),
			children: o(e)
		})
	});
}
// src/components/SelectionPickerTriggerListItem.tsx
function sp({ label: e, onClick: t, disabled: n }) {
	return /* @__PURE__ */ Q("div", {
		"data-pc-ui": "",
		className: "flex items-center gap-1.5",
		children: /* @__PURE__ */ Q(nn, {
			variant: "neutral",
			appearance: "ghost",
			size: "sm",
			iconOnly: !0,
			showTooltip: !1,
			"aria-label": e,
			disabled: n,
			onClick: t,
			leadingIcon: /* @__PURE__ */ Q(mn, {}),
			label: e
		})
	});
}
function cp({ placement: t, compact: n = t !== "payment-list", embedded: r = !1, ...i }) {
	return /* @__PURE__ */ Q(kl, {
		...i,
		listStyle: e.LIST,
		compact: n,
		variant: "default",
		appearance: "solid",
		shape: "default",
		balanceLogo: !1,
		density: t === "payment-list" ? "default" : "compact",
		embedded: r
	});
}
// src/components/BonusPicker.tsx
var lp = [], up = (e) => {
	let t = (e.conditions?.include ?? []).map((e) => e.minAmount).filter((e) => typeof e == "number" && Number.isFinite(e));
	return t.length === 0 ? 0 : Math.max(0, Math.min(...t));
};
function dp({ paymentType: e, paymentTypes: n = lp, amount: r, placement: i = "payment-form", onTopUpAccepted: a }) {
	let o = me(), s = St(), { translateKey: c } = be(), { formatCurrencyValue: l } = Xe(), { uiBonuses: u, offers: d, checkoutState: f, uiBonusesStyle: p, initialAmount: m, method: h, locale: g, selectedBonusCode: _, onBonusSelected: v, onBonusDeselected: y, onBonusToppedUp: x, lockAmount: S, setCashierState: C } = Yn(de), { getBonusAvailabilityForPaymentType: w, getBonusAvailabilityForPaymentTypes: T } = He(), { selectedBonusCode: E, selectBonusCode: D, ensureDefaultSelection: ee } = Cl(), [te, ne] = Z(!1), [re, ie] = Z(null), [O, ae] = Z(null), k = Y(() => nt(r ?? m), [r, m]), A = Y(() => i === "payment-list" ? T(n, e, { amount: k }) : w(e, { amount: k }), [
		k,
		w,
		T,
		e,
		n,
		i
	]), j = Y(() => Ue(A), [A]), M = Y(() => j.filter((e) => e.status === "available").map((e) => e.bonus), [j]), oe = Y(() => j.filter(b).map((e) => e.bonus), [j]), se = M.length, ce = se > 0, N = Y(() => E ? j.find((e) => b(e) && e.bonus.code === E) ?? null : null, [E, j]), P = N?.bonus ?? null, F = d !== void 0 && f?.phase === "pending", le = F ? oe.find((e) => e.code === f.requestedOfferId) : void 0, ue = F ? le : P, I = N?.status === "available", fe = N?.status === "close", L = Y(() => P && I ? ft(P, k) : null, [
		k,
		I,
		P
	]), R = L?.fullClaimAmount ?? null, pe = R === null ? null : Kl(R), he = e ? Se(e) : null, z = P && R !== null ? [
		he ?? "",
		P.code,
		String(R)
	].join(":") : null, ge = !!(!S && P && L && k !== null && R !== null && R > k && !Yl({
		amount: k,
		fullClaimAmount: L.fullClaimAmount,
		claimPercentage: L.claimPercentage
	}) && !Pe(pe ?? "", e?.limits).isOutOfRange), _e = ge && re !== z, ve = c(h === t.PAYOUT ? "cta.payout" : "cta.payin").toLocaleLowerCase(g);
	J(() => {
		e && (_ && P || (_ && !P ? ee(oe) : te || ee(oe)));
	}, [
		_,
		ee,
		te,
		e,
		oe,
		P
	]);
	let ye = K((e, t) => {
		if (o) return;
		let n = M.find((t) => t.code === e);
		n && (E === e || (ie(null), ae(null), ne(!0), D(e), v?.(n)), t());
	}, [
		M,
		o,
		v,
		D,
		E
	]), xe = K((e) => {
		o || (P && y?.(P), ie(null), ae(null), ne(!0), D(null), e?.());
	}, [
		o,
		y,
		D,
		P
	]), Ce = K(() => {
		if (o || S || !pe || !P || R === null || k === null || !z) return;
		ne(!0), ie(null), ae(z), C((e) => {
			let t = he ? {
				paymentTypeName: he,
				method: h,
				amount: e.initialAmount
			} : null;
			return {
				...e,
				initialAmount: pe,
				paymentFormDraft: t ? eu(e.paymentFormDraft, t, pe) : e.paymentFormDraft,
				comboViewFormDraft: t ? eu(e.comboViewFormDraft, t, pe) : e.comboViewFormDraft
			};
		});
		let e = {
			bonus: P,
			previousAmount: k,
			nextAmount: R,
			addedAmount: R - k,
			fullClaimAmount: R
		};
		x?.(e), a?.(e);
	}, [
		k,
		o,
		S,
		h,
		x,
		a,
		P,
		he,
		C,
		z,
		R,
		pe
	]), we = K(() => {
		!o && z && (ne(!0), ie(z), ae(null));
	}, [o, z]), Te = i === "payment-list" ? je(p) : xt(p), Ee = i === "payment-list";
	if (!u || !Te || !Ee && !e || !Ee && j.length === 0) return null;
	let De = c("cta.choose_bonus"), Oe = j.length > 0 && !o, ke = L?.claimPercentage, Ae = typeof ke == "number" && Number.isFinite(ke) ? ke : null, Me = Ae !== null, Ne = !!(P && L && Yl({
		amount: k,
		fullClaimAmount: L.fullClaimAmount,
		claimPercentage: Ae
	})), Fe = k === null ? null : l(k), Ie = P && L ? {
		min: l(up(P)),
		max: l(L.fullClaimAmount)
	} : void 0, Le = !!(P && Fe && !L), Re = Ne && O === z, B = Ne || Le, ze = P && Me && (!Ne || Re) && Ae !== null ? /* @__PURE__ */ Q(kn, {
		percentage: Ae,
		success: Re,
		rangeLabels: Ie,
		label: `Bonus claim progress ${String(Math.round(Ae))} percent`
	}) : null, Be = !P || d !== void 0 || fe ? null : ge && L && k !== null ? il(c("bonus.top_up.desc"), {
		amount: l(L.fullClaimAmount - k),
		targetAmount: l(L.fullClaimAmount)
	}) : Fe ? il(c("bonus.selected.desc"), {
		amount: Fe,
		method: ve
	}) : null, Ve = fe ? /* @__PURE__ */ Q(Pl, {
		reasons: N.reasons,
		tone: "hint"
	}) : null, We = _e ? /* @__PURE__ */ Q(vn, {
		disabled: o,
		rejectLabel: c("cta.deny_topup"),
		acceptLabel: c("cta.confirm_topup"),
		onReject: we,
		onAccept: Ce
	}) : null, Ge = Ve || Be || ze ? /* @__PURE__ */ Q(Cn, {
		notice: Ve,
		message: Be ? /* @__PURE__ */ Q(yt, { children: Be }) : null,
		progress: ze,
		actions: We,
		success: B,
		attributes: s.attrs
	}) : null, Ke = P?.termsAndConditions ? {
		titleKey: "bonus.terms.title",
		content: /* @__PURE__ */ Q("div", {
			"data-pc-ui": "",
			className: "flex flex-col gap-3",
			children: /* @__PURE__ */ Q(Nl, { termsKey: P.termsAndConditions })
		})
	} : void 0, qe = (e) => ce ? /* @__PURE__ */ Q(nn, {
		variant: "primary",
		appearance: "solid",
		size: "sm",
		disabled: o,
		onClick: e,
		leadingIcon: /* @__PURE__ */ Q(fn, {}),
		label: String(se)
	}) : /* @__PURE__ */ Q(fn, { className: "h-full w-full" }), Je = i === "payment-list";
	return /* @__PURE__ */ Q(op, {
		domScope: "bonus-picker",
		title: /* @__PURE__ */ Q(yt, { children: De }),
		triggerLabel: De,
		canOpen: Oe,
		shouldRender: !0,
		animateTrigger: !1,
		triggerContent: ({ isOpen: e, panelId: t, toggle: n }) => /* @__PURE__ */ Q("div", {
			"data-pc-ui": "",
			className: "w-full",
			"aria-busy": F || void 0,
			"data-pc-checkout-state": F ? "pending" : void 0,
			children: /* @__PURE__ */ Q(cp, {
				domSlug: ue?.code ?? "choose-bonus",
				name: ue?.code ?? "cta.choose_bonus",
				title: ue ? ue.title : "",
				description: ue ? ue.description : "bonus.no_bonus_selected",
				descriptionPresentation: ue ? void 0 : "list-label",
				logo: ue?.logo,
				logoSurface: "bonusLogo",
				placement: i,
				logoCompact: !Je,
				logoContentPresentation: ue || !ce ? void 0 : "inline-control",
				logoContent: ue ? void 0 : qe(n),
				showMeta: !0,
				interactive: Oe,
				isDisabled: o,
				isUnavailable: fe,
				interactiveSurface: "content",
				hoverMode: Oe ? "self" : "none",
				themeSlot: "bonus-picker",
				onSelect: n,
				ariaLabel: De,
				ariaExpanded: e,
				ariaControls: t,
				section: !F && Ge ? {
					border: !0,
					width: "full",
					content: Ge
				} : void 0,
				actions: Oe ? /* @__PURE__ */ Q(sp, {
					label: De,
					onClick: n
				}) : void 0,
				actionStopsPropagation: !0,
				infoDrawer: F ? void 0 : Ke
			})
		}),
		delegateTriggerInteraction: !0,
		children: ({ close: e }) => /* @__PURE__ */ Q(Rl, {
			bonuses: j,
			selectedBonusCode: E,
			onSelect: (t) => {
				ye(t, e);
			},
			onSkip: () => {
				xe(e);
			},
			selectable: !1,
			showSkipOption: !0,
			isSkipSelected: E === null,
			inDrawer: !0,
			domScope: "picker",
			closeReasonPlacement: i === "payment-list" ? "meta" : "info"
		})
	});
}
// src/utils/scrollIntoView.ts
var fp = "[data-pc-scroll-obstruction=\"top\"]", pp = "[data-pc-scroll-obstruction=\"bottom\"]", mp = "[data-pc-scroll-obstruction-extent=\"true\"],[data-slot=\"interactive-prompt-tail\"]", hp = 4, gp = 8, _p = 64, vp = 150, yp = 96, bp = 128, xp = 180, Sp = 320, Cp = 2, wp = 3, Tp = 1, Ep = 520, Dp = .5, Op = /* @__PURE__ */ new WeakMap(), kp = /* @__PURE__ */ new WeakSet(), Ap = (e) => typeof window < "u" && e === window, jp = (e) => {
	if (Ap(e)) return {
		top: 0,
		bottom: window.innerHeight
	};
	let t = e.getBoundingClientRect();
	return {
		top: t.top,
		bottom: t.bottom
	};
}, Mp = (e) => Ap(e) ? window.scrollY || document.documentElement.scrollTop || document.body.scrollTop || 0 : e.scrollTop, Np = (e) => {
	if (Ap(e)) {
		let e = document.documentElement, t = document.body;
		return Math.max(0, Math.max(e.scrollHeight, t.scrollHeight) - window.innerHeight);
	}
	return Math.max(0, e.scrollHeight - e.clientHeight);
}, Pp = (e) => Ap(e) ? document.documentElement : e, Fp = (e) => {
	let t = Pp(e), n = Op.get(t);
	n?.cleanupManualScrollListeners?.(), n?.element && kp.delete(n.element), Op.delete(t);
}, Ip = (e) => {
	let t = Pp(e), n = Op.get(t);
	n && (n.frameId !== void 0 && window.cancelAnimationFrame(n.frameId), n.timeoutId !== void 0 && window.clearTimeout(n.timeoutId), Fp(e));
}, Lp = () => typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches, Rp = (e) => {
	let t = window.getComputedStyle(e);
	return t.display !== "none" && t.visibility !== "hidden" && t.opacity !== "0";
}, zp = (e) => {
	let t = e.getBoundingClientRect(), n = t.top, r = t.right, i = t.bottom, a = t.left, o = Array.from(e.querySelectorAll(mp));
	for (let e of o) {
		if (!Rp(e)) continue;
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
}, Bp = (e) => {
	let t = e.getBoundingClientRect();
	return {
		top: t.top,
		bottom: t.bottom,
		height: t.height,
		scrollHeight: e.scrollHeight
	};
}, Vp = (e, t) => {
	if (!e) return !1;
	let n = Math.abs(e.top - t.top) <= Tp, r = Math.abs(e.bottom - t.bottom) <= Tp, i = Math.abs(e.height - t.height) <= Tp, a = Math.abs(e.scrollHeight - t.scrollHeight) <= Tp;
	return n && r && i && a;
}, Hp = (e, t, n, r) => Rp(e) ? t.height > 0 && t.width > 0 && t.bottom > n && t.top < r : !1, Up = (e) => {
	let t = jp(e), n = t.top, r = Array.from(document.querySelectorAll(fp)).map((e) => ({
		element: e,
		rect: zp(e)
	})).filter(({ element: e, rect: n }) => Hp(e, n, t.top, t.bottom));
	for (let { rect: e } of r) n = Math.max(n, e.bottom);
	return n + hp;
}, Wp = (e) => {
	let t = jp(e), n = t.bottom, r = Array.from(document.querySelectorAll(pp)).map((e) => ({
		element: e,
		rect: zp(e)
	})).filter(({ element: e, rect: n }) => Hp(e, n, t.top, t.bottom));
	for (let { rect: e } of r) n = Math.min(n, e.top);
	return n - hp;
}, Gp = (e, t = "start", n = {}) => {
	let r = aa(e) ?? window, i = Up(r), a = Wp(r), o = e.getBoundingClientRect(), s = Mp(r), c = Math.max(o.height, e.scrollHeight), l = o.top + c, u = s + o.top - i, d = s + l - a, f = (e.previousElementSibling instanceof HTMLElement ? e.previousElementSibling : null)?.getBoundingClientRect(), p = n.revealPreviousCollapsedHeader ?? !0, m = (() => {
		if (t === "start") return u;
		if (t === "nearest-fit") {
			let e = a - i;
			return c > e ? Math.abs(o.top - i) <= gp ? null : Math.abs(o.top - i) > gp ? u : null : o.top < i ? u : l > a ? d : null;
		}
		if (t === "accordion-fit") {
			let t = a - i;
			return p && !kp.has(e) && f && f.height > 0 && f.height <= bp && f.top < i && o.top >= i ? s + f.top - i : c > t ? o.top >= i && o.top <= i + yp ? null : u : o.top < i ? u : l > a ? d : (o.top >= i && (o.top, i + yp), null);
		}
		return Math.abs(o.top - i) > gp || l > a ? u : null;
	})();
	return m === null ? null : {
		container: r,
		top: Math.max(0, Math.round(m))
	};
}, Kp = (e, t, n = "auto") => {
	let r = Mp(e);
	Math.abs(t - r) <= Dp || (Ap(e) ? window.scrollTo({
		top: t,
		left: window.scrollX,
		behavior: n
	}) : typeof e.scrollTo == "function" ? e.scrollTo({
		top: t,
		left: e.scrollLeft,
		behavior: n
	}) : e.scrollTop = t);
}, qp = (e, t) => Ap(e) ? Math.max(0, t) : Math.min(Math.max(0, t), Np(e)), Jp = (e, t) => {
	if (Mp(t) <= Dp) return null;
	let n = e.getBoundingClientRect(), r = Up(t), i = Wp(t);
	return n.top < r || n.bottom > i ? null : { top: n.top };
}, Yp = (e, t, n) => {
	if (!n) return;
	let r = t.getBoundingClientRect(), i = Mp(e) + r.top - n.top;
	Kp(e, qp(e, Math.round(i)), "auto");
}, Xp = (e, t, n) => {
	if (typeof window.requestAnimationFrame != "function") {
		t(Date.now());
		return;
	}
	let r = Pp(e), i = Op.get(r), a = {
		frameId: window.requestAnimationFrame(t),
		element: n,
		cleanupManualScrollListeners: i?.cleanupManualScrollListeners
	};
	Op.set(r, a);
}, Zp = (e, t, n, r = !0) => {
	let i = Ap(e) ? window : e, a = Ap(e) ? document : e.ownerDocument, o = !0, s = () => {
		o && t();
	}, c = () => {
		o && n() && t();
	}, l = { passive: !0 };
	return i.addEventListener("wheel", s, l), i.addEventListener("touchmove", s, l), r && i.addEventListener("scroll", c, l), a.addEventListener("keydown", s), () => {
		o = !1, i.removeEventListener("wheel", s), i.removeEventListener("touchmove", s), r && i.removeEventListener("scroll", c), a.removeEventListener("keydown", s);
	};
}, Qp = (e) => {
	if (typeof window > "u") return;
	let t = aa(e) ?? window, n = null, r = 0, i = 0, a = null, o = Jp(e, t), s = !1;
	Ip(t);
	let c = Zp(t, () => {
		Ip(t);
	}, () => !0, !1);
	if (typeof window.requestAnimationFrame != "function") {
		c();
		let t = Gp(e, "nearest-fit");
		t && Kp(t.container, t.top, Lp() ? "auto" : "smooth");
		return;
	}
	let l = (u) => {
		if (!e.isConnected) {
			Fp(t);
			return;
		}
		if (n ??= u, !(u - n >= vp)) {
			Yp(t, e, o), Xp(t, l, e);
			return;
		}
		r += 1;
		let d = Bp(e);
		i = Vp(a, d) ? i + 1 : 1, a = d;
		let f = r >= Cp && i >= wp;
		if (!o && !s && u - n >= xp && Mp(t) > Dp) {
			let n = e.getBoundingClientRect().top > Up(t) + 192 ? Gp(e, "nearest-fit") : null;
			n && (s = !0, Kp(n.container, qp(n.container, n.top), Lp() ? "auto" : "smooth"));
		}
		if (Lp()) {
			if (f) {
				let r = Gp(e, "accordion-fit");
				if (r) {
					Fp(t), Kp(r.container, qp(r.container, r.top), "auto");
					return;
				}
				if (u - n >= Sp) {
					Fp(t);
					return;
				}
			}
			Xp(t, l, e);
		} else {
			if (f) {
				let r = Gp(e, "accordion-fit");
				if (r) {
					let n = qp(r.container, r.top);
					c(), Kp(r.container, n, "smooth");
					let i = Zp(t, () => {
						Ip(t);
					}, () => !1, !1), a = window.setTimeout(() => {
						if (!e.isConnected) {
							Fp(t);
							return;
						}
						let n = Gp(e, "accordion-fit");
						n && Kp(n.container, qp(n.container, n.top), "auto"), Fp(t);
					}, Ep);
					Op.set(Pp(t), {
						element: e,
						timeoutId: a,
						cleanupManualScrollListeners: i
					});
					return;
				}
				if (u - n >= Sp) {
					Fp(t);
					return;
				}
			}
			Xp(t, l, e);
		}
	};
	kp.add(e), Op.set(Pp(t), {
		element: e,
		cleanupManualScrollListeners: c
	}), Xp(t, l, e);
};
function $p(e) {
	typeof window < "u" && Qp(e);
}
function em(e) {
	if (typeof window > "u" || !e.isConnected || kp.has(e)) return !1;
	let t = Gp(e, "nearest-fit");
	return t ? Math.abs(t.top - Mp(t.container)) > _p : !1;
}
// src/ui/PaymentTypesAccordion.tsx
function tm({ paymentTypes: t, paymentTypeGroups: n, selectedPaymentType: r, onSelect: i, renderPanel: a, renderFooter: o, hasPanel: s, hasPanelBody: c, collapsible: l = !1, showMeta: u = !1, compact: d = !1, renderActions: f, isPaymentTypeDisabled: p, interactionLocked: m = !1, preserveDisabledSelection: h = !1, itemVariant: g = "neutral", itemAppearance: _ = "solid", includeItemDataTheme: v = !0, hoverMode: y = "group", domScope: b, animateItems: x = !1, bonusEvaluationContext: S }) {
	let w = St(), { translateKey: T, translateKeys: E } = be(), { getBonusCountForPaymentType: D } = He(), ee = b ? w.token(b, "accordion") : null, te = ee ? w.id("payment-types-accordion", { slug: ee }) : void 0, ne = w.attrs("payment-types-accordion", ee ? { slug: ee } : void 0), re = w.attrs("payment-types-accordion-content", ee ? { slug: ee } : void 0), ie = Y(() => ce(t, r ?? null), [t, r]), O = { staggerMode: "compressed-tail" }, ae = Y(() => t.map((e) => {
		let t = Se(e), n = typeof S == "function" ? S(e) : S, r = D(e, n);
		return {
			paymentTypeKey: t,
			paymentType: e,
			count: r,
			label: r > 0 ? /* @__PURE__ */ Q($f, {
				count: r,
				domSlug: t
			}) : null
		};
	}), [
		S,
		D,
		t
	]);
	return /* @__PURE__ */ Q(Tn, {
		id: te,
		rootAttributes: ne,
		contentAttributes: re,
		animate: x,
		children: Qf(ae.map(({ paymentTypeKey: t, paymentType: n, count: r, label: b }, S) => {
			let { name: D, nameKeys: ee, logo: te, limits: ne, fee: re } = n, j = t, M = w.token(j, "accordion-item"), oe = w.id("payment-types-accordion-header", { slug: M }), se = w.id("payment-types-accordion-panel", { slug: M }), ce = k(n), N = !!p?.(n), P = ce || N, F = m || N && !ce, le = P || m, ue = ie === n && (!P || h), I = s?.(n) ?? !0, de = ue && !P && I, fe = A(n), L = f?.(n), R = de ? o?.(n) : null, me = c?.(n) ?? !0, he = v ? en(g) : void 0, z = w.attrs("payment-types-accordion-item", { slug: M }), ge = x ? _n(S, ae.length, "forward", O) : void 0, _e = (e) => e.closest("[data-pc-slot=\"payment-types-accordion-item\"]"), ve = (e) => {
				let t = _e(e);
				t && $p(t);
			}, ye = (e) => {
				if (le) return;
				i?.(t);
				let n = _e(e), r = !!(de && n && em(n));
				(!de || r) && ve(e);
			}, be = l && I && !le ? /* @__PURE__ */ Q(On, {
				label: `${de ? "Collapse" : "Expand"} ${fe ?? E(ee ?? D)}`,
				expanded: de,
				panelId: se,
				onToggle: ye
			}) : null, xe = be ? /* @__PURE__ */ $($n, { children: [L, be] }) : L;
			return /* @__PURE__ */ Q(An, {
				attributes: z,
				theme: he,
				selected: ue,
				expanded: de,
				expandable: I,
				unavailable: ce,
				disabled: F,
				headerId: oe,
				panelId: se,
				label: fe ?? E(ee ?? D),
				hoverMode: y,
				animate: x,
				style: ge,
				onToggle: ye,
				header: /* @__PURE__ */ Q(kl, {
					selectionId: t,
					domSlug: j,
					name: D,
					presentationPaymentType: n,
					nameKeys: ee,
					logo: te,
					limits: ne,
					fee: re,
					listStyle: e.LIST,
					compact: d,
					showMeta: u,
					title: fe ?? void 0,
					badges: ce ? [{
						id: "unavailable",
						label: T(pe),
						status: {
							tone: "neutral",
							showMarker: !1,
							statusLabel: T(C)
						}
					}] : void 0,
					bonusLabel: b,
					hasAvailableBonuses: r > 0,
					isSelected: ue,
					showSelectedIndicator: !1,
					isDisabled: F,
					isUnavailable: ce,
					interactive: !1,
					hoverMode: de ? "none" : y,
					themeSlot: "payment-types-accordion-header",
					includeDataTheme: !1,
					actions: xe,
					variant: g,
					appearance: _
				}),
				bodyVisible: me,
				body: de ? a(n) : void 0,
				footer: R
			}, t);
		}), n, b)
	});
}
// src/utils/amountSelection.ts
var nm = (e, t) => !e.isValid && (t || e.status !== "empty" && e.status !== "incomplete"), rm = (e, t, n, r) => {
	let i = x(e, t, n, r);
	if (i) return r.hasAmountlessAlternative ? `${/[.!?。！？؟]$/u.test(i) ? i : `${i}.`} ${t(r.lockAmount ? "error.amount_locked_amountless_alternative" : "error.amount_amountless_alternative")}` : r.lockAmount ? Ge(e, t, n, void 0, r) : i;
}, im = (e) => typeof e == "number" && Number.isFinite(e) ? e : null, am = (e, n, r, i = {}) => {
	if (e !== t.PAYOUT || !r) return [];
	let a = im(r.balance), o = we(e, r), s = Le(e, r, i.fee);
	if (a === null || o === null || s === null) return [];
	let c = Math.max(a - o, 0), l = [];
	if ((i.includeBalanceRows ?? !0) && l.push({
		id: "withdrawable-balance",
		label: "field.withdrawable.label",
		value: {
			value: s,
			currency: n
		}
	}, {
		id: "locked-balance",
		label: "field.locked.label",
		value: {
			value: c,
			currency: n
		}
	}), i.includeRemainingBalance) {
		let e = nt(i.amount ?? "") ?? 0;
		l.push({
			id: "remaining-balance",
			label: "field.remaining_balance.label",
			value: {
				value: Math.max(o - ze(e, i.fee), 0),
				currency: n
			}
		});
	}
	return l;
}, om = ({ uiPaymentConfirmView: e, hasPendingStep: t, hasVisibleInlineContent: n, hasConfirmOnlyContent: r }) => !e && !t && (n || !r) ? {
	action: "submit",
	submitMode: "submit",
	buttonLabel: "pay"
} : {
	action: "confirm",
	submitMode: "prepare",
	buttonLabel: "continue"
};
// src/ui/PaymentTypeSelectionNotice.tsx
function sm() {
	let { paymentTypeSelectionInvalidated: e } = Yn(de), { translateKey: t } = be();
	return e ? /* @__PURE__ */ Q("p", {
		"data-pc-ui": "",
		role: "status",
		className: "p-3 text-sm",
		"data-i18n-key": "payment.selection_changed",
		children: /* @__PURE__ */ Q(yt, { children: t("payment.selection_changed") })
	}) : null;
}
export { Nc as $, Hl as A, na as At, xl as B, ar as Bt, $l as C, Ca as Ct, Yl as D, sa as Dt, Xl as E, _a as Et, Nl as F, Pr as Ft, $c as G, cl as H, nr as Ht, kl as I, lr as It, Jc as J, el as K, Ol as L, ur as Lt, Gl as M, Wr as Mt, Kl as N, Hr as Nt, ql as O, ea as Ot, Rl as P, Br as Pt, Bc as Q, Cl as R, or as Rt, au as S, la as St, eu as T, Ta as Tt, il as U, rr as Ut, vl as V, ir as Vt, tl as W, tr as Wt, Gc as X, Yc as Y, Kc as Z, Hf as _, Pa as _t, nm as a, _c as at, mu as b, ka as bt, sp as c, as as ct, np as d, Lo as dt, Lc as et, tp as f, Ro as ft, Yf as g, Aa as gt, Xf as h, Ba as ht, rm as i, yc as it, Wl as j, $i as jt, Ul as k, ta as kt, cp as l, ts as lt, $f as m, co as mt, om as n, Ic as nt, tm as o, pc as ot, ep as p, lo as pt, Xc as q, am as r, bc as rt, dp as s, mc as st, sm as t, Pc as tt, op as u, Yo as ut, Vd as v, ja as vt, Ql as w, da as wt, pu as x, ga as xt, hu as y, Ma as yt, Sl as z, sr as zt };
