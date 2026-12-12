/* CASHIER_CORE_CRYPTO_SELECT=0 */
import { n as e } from "./rolldown-runtime-Cbv8sVBq.js";
import { CashierBonusesStyle as t, CashierComboViewPaymentTypesMode as n, CashierLayoutListType as r, CashierMethods as i, CashierSuggestAction as a, CashierSummaryActionType as o } from "./types/CashierConfig.js";
import { r as s, t as c } from "./defaults-CKeSILoW.js";
import { $ as l, A as u, At as d, C as f, D as p, E as m, Et as h, Ft as g, I as _, J as v, Mt as y, N as b, Nt as x, O as S, Ot as C, Q as w, T, X as E, Y as D, Z as O, _ as k, _t as A, a as j, at as M, c as N, ct as P, d as F, dt as I, et as L, g as R, gt as ee, h as z, ht as te, jt as B, k as ne, kt as re, lt as ie, m as ae, nt as oe, ot as se, p as ce, pt as le, q as ue, st as de, tt as fe, u as pe, ut as me, v as he, w as ge, x as _e } from "./purchase-BkVpFFS4.js";
import { $ as ve, $t as ye, A as be, B as xe, Bn as Se, Bt as Ce, D as we, E as Te, F as Ee, Ft as De, G as Oe, Gt as ke, H as Ae, Hn as je, I as Me, K as Ne, Kt as Pe, L as Fe, Lt as Ie, Mn as Le, N as Re, O as ze, Ot as Be, P as Ve, Q as He, Qt as Ue, R as We, Rt as Ge, T as Ke, Tt as qe, U as Je, Ut as Ye, Vn as Xe, W as Ze, Yt as Qe, Z as $e, Zt as et, _ as tt, _n as nt, a as rt, at as it, b as at, bt as ot, d as st, en as ct, et as lt, f as ut, g as dt, h as ft, i as pt, in as mt, it as ht, kt as gt, m as _t, n as vt, p as yt, q as bt, qt as xt, r as St, rn as Ct, t as wt, tn as Tt, tt as Et, u as Dt, v as Ot, vt as kt, w as At, x as jt, xt as Mt, y as Nt, z as Pt, zn as Ft, zt as It } from "./Select-CBMyQb8H.js";
import { a as Lt, c as Rt, d as zt, f as Bt, l as Vt, o as Ht, p as Ut, s as Wt, t as Gt, u as Kt } from "./Markdown-D4Y4sdW7.js";
import { T as qt, a as Jt, c as Yt, i as Xt, p as Zt, r as Qt, u as $t } from "./CircularProgress-CwBB5z3G.js";
import { $ as en, A as tn, At as nn, B as rn, C as an, E as on, Et as sn, Nt as cn, Q as ln, S as un, T as dn, Tt as fn, V as pn, W as mn, X as hn, Y as gn, _t as _n, b as vn, bt as yn, c as bn, ct as xn, et as Sn, ft as Cn, g as wn, gt as Tn, ht as En, it as Dn, j as On, jt as kn, nt as An, o as jn, rt as Mn, tt as Nn, ut as Pn, v as Fn, vt as In, x as Ln, y as Rn, yt as zn } from "./previewScope-rHyWauPo.js";
import { $t as Bn, Ai as V, Ar as Vn, Bi as Hn, C as Un, Cr as Wn, Di as Gn, E as Kn, Ei as qn, Et as Jn, Fi as Yn, Gn as Xn, Hi as Zn, Hn as Qn, I as $n, Jn as er, Li as tr, Mi as nr, Ni as rr, O as ir, Or as ar, P as or, Qt as sr, Rr as cr, S as lr, Sn as ur, Ti as dr, Un as fr, Vi as pr, Wn as mr, Wr as hr, Xr as gr, Zn as _r, Zr as vr, _ as yr, a as br, an as xr, b as Sr, bn as Cr, cr as wr, er as Tr, f as Er, g as Dr, h as Or, hi as kr, hr as Ar, i as jr, ji as H, jr as Mr, kr as Nr, kt as Pr, l as Fr, lr as Ir, m as Lr, n as Rr, p as zr, pt as Br, qr as Vr, r as Hr, v as Ur, w as Wr, wi as Gr, wr as Kr, x as qr, xn as Jr, z as Yr, zi as Xr } from "./icons-CUFfY5ub.js";
import { A as Zr, B as Qr, C as $r, D as ei, E as ti, F as ni, H as ri, I as ii, L as ai, M as oi, N as si, O as ci, P as li, R as ui, S as di, T as fi, U as pi, V as mi, _ as hi, a as gi, b as _i, c as vi, j as yi, k as bi, w as xi, x as Si, y as Ci, z as wi } from "./uiTheme-BN3EqKxM.js";
import { t as Ti } from "./Tag-C5mWhpuI.js";
import "./useCopyToClipboard-BW7NaYIf.js";
import { n as Ei, t as Di } from "./Input-CCPTsA6Q.js";
import "./uiTheme-z3nAXSef.js";
import "./cashierFormLayout-DiKexykG.js";
import * as U from "react";
import { Children as Oi, Component as ki, Fragment as Ai, Suspense as ji, cloneElement as Mi, createContext as Ni, forwardRef as Pi, isValidElement as Fi, lazy as Ii, memo as Li, startTransition as Ri, useCallback as W, useContext as G, useEffect as zi, useId as Bi, useImperativeHandle as Vi, useLayoutEffect as Hi, useMemo as K, useRef as q, useState as J, useSyncExternalStore as Ui } from "react";
import { Fragment as Wi, jsx as Y, jsxs as X } from "react/jsx-runtime";
import * as Gi from "react-dom";
import { createPortal as Ki } from "react-dom";
// src/utils/config.ts
var qi = (e, t) => Object.prototype.hasOwnProperty.call(e, t), Ji = "cashierConfig", Yi = [
	"onCheckoutUpdateRequested",
	"onCheckoutStateChanged",
	"onOfferSelectionChanged",
	"onNoPaymentRequired",
	"onInit",
	"onPaymentCreated",
	"onPaymentUpdated",
	"onPaymentFinished",
	"onPaymentSummary",
	"onPendingWithdrawalCancelled",
	"onBonusToppedUp",
	"onBonusSelected",
	"onBonusDeselected",
	"onPaymentTypeSelected",
	"onPaymentTypeDeselected",
	"onAccountDeleted",
	"onPaymentMethodChanged",
	"onPaymentFormChanged"
], Xi = [
	"merchantId",
	"userId",
	"sessionId",
	"apiUrl",
	"method",
	"currency",
	"debug",
	"fetchConfig",
	"gotoPaymentType",
	"uiPreselectedPaymentType",
	"user",
	"bonuses",
	"offers",
	"checkout",
	"selectedOfferId",
	"uiOffers",
	"uiOffersStyle",
	"uiOffersAvailable",
	"displayItems",
	"purchaseItems",
	"itemOptions",
	"actionLayout",
	"messages",
	"actions",
	"paymentContextId",
	"elementGroups",
	"elementIssues",
	"extraAttributes",
	"hostRiskContext",
	"returnUrl",
	"hostedFieldsUrl",
	"hostedFieldsFonts",
	"uiSelectorPrefix",
	...Yi
], Zi = /* @__PURE__ */ new Set([...Xi]), Qi = /* @__PURE__ */ new Set([...Object.keys(s), ...Yi]), $i = /* @__PURE__ */ new Set([
	"lockAmount",
	"uiPaymentMethodSwitcher",
	"uiUserBalance",
	"uiProgressBar",
	"uiInteractivePrompts",
	"uiCancelPendingPayout",
	"uiPaymentConfirmView",
	"uiFixedControls",
	"uiComboView",
	"uiComboView__PaymentTypePicker",
	"uiComboView__PaymentForm",
	"uiAmountView",
	"uiAmountView__PaymentTypePicker",
	"uiAmountView__PaymentForm",
	"uiCardBrand",
	"uiGroupCardInputs",
	"uiListSelectable",
	"uiShowFees",
	"uiAccountDelete",
	"uiBonuses",
	"uiBonusesAvailable",
	"hostedFieldsAutoFocusNextField"
]), ea = /* @__PURE__ */ new Set([
	"initialAmount",
	"locale",
	"uiSuggestAmounts"
]), ta = new Set(Object.values(r)), na = new Set(Object.values(n)), ra = new Set(Object.values(t)), ia = new Set(Object.values(a)), aa = (e) => {
	if (!e || typeof e != "object" || Array.isArray(e)) return !1;
	let t = Object.getPrototypeOf(e);
	return t === Object.prototype || t === null;
}, oa = (e) => {
	if (typeof e != "string") return !1;
	let [t = ""] = e.split(";", 1), n = t.trim().toLowerCase();
	return n === "application/json" || n.endsWith("+json");
}, sa = (e) => aa(e) ? Object.values(e).every((e) => typeof e == "string" || typeof e == "number" || typeof e == "boolean") : !1, ca = (e) => aa(e) ? Object.values(e).every((e) => typeof e == "string" || typeof e == "number") : !1, la = (e, t) => $i.has(e) ? typeof t == "boolean" : ea.has(e) ? typeof t == "string" : e === "uiListStyle" ? typeof t == "string" && ta.has(t) : e === "uiPaymentTypesSort" ? t === "accounts-first" || t === "as-provided" : e === "uiComboView__PaymentTypes" ? typeof t == "string" && na.has(t) : e === "uiBonusesStyle" ? typeof t == "string" && ra.has(t) : e === "uiSuggestAction" ? Array.isArray(t) && t.every((e) => typeof e == "string" && ia.has(e)) : e === "summaryActions" ? y(t) : e === "currencyFormatOptions" || e === "dateTimeFormatOptions" ? sa(t) : e === "uiTheme" ? ca(t) : e === "uiColorScheme" ? t === "calculated" || t === "light" || t === "dark" || t === "system" : !1, ua = (e, t) => {
	g.warn(e, "Cashier cashierConfig asset ignored:", t);
}, da = (e, t) => {
	t.length !== 0 && g.warn(e, "Cashier cashierConfig asset ignored keys:", t.join(", "));
}, fa = "Cashier remote config is unavailable.", pa = (e, t) => {
	if (!oa(e.contentType)) {
		ua(t, "contentType must be JSON");
		return;
	}
	if (!aa(e.content)) {
		ua(t, "content must be a plain object");
		return;
	}
	let n = {}, r = n, i = [];
	for (let [t, n] of Object.entries(e.content)) Qi.has(t) ? Zi.has(t) ? i.push(t) : la(t, n) ? r[t] = n : i.push(t) : i.push(t);
	return da(t, i), Object.keys(n).length > 0 ? n : void 0;
}, ma = (e, t) => {
	let n = e?.find((e) => e.name === Ji);
	if (!n) throw ua(t, "asset is missing"), Error(fa);
	let r = pa(n, t);
	if (!r) throw ua(t, "content does not contain accepted Cashier config keys"), Error(fa);
	return r;
}, ha = (e, t, n, r) => qi(e, t) ? !!e[t] : qi(e, n) ? !!e[n] : r, ga = (e) => typeof e == "string" && na.has(e), _a = (e) => typeof e == "string" && ra.has(e), va = (e) => _a(e.uiBonusesStyle) ? e.uiBonusesStyle : s.uiBonusesStyle, ya = (e, t) => e.includes(t) ? e : [...e, t], ba = (e, t) => e.filter((e) => e !== t), xa = (e) => typeof e == "string" && ia.has(e), Sa = (e) => {
	let t = Array.isArray(e.uiSuggestAction) ? e.uiSuggestAction.filter(xa) : [...s.uiSuggestAction];
	return qi(e, "uiCancelPendingPayout") ? e.uiCancelPendingPayout === !0 ? ya(t, a.ON_PENDING_PAYOUT_CANCEL) : ba(t, a.ON_PENDING_PAYOUT_CANCEL) : t;
}, Ca = (e) => e !== n.NONE, wa = (e, t) => {
	let r = e;
	return qi(r, "uiComboView__PaymentTypes") ? ga(r.uiComboView__PaymentTypes) ? r.uiComboView__PaymentTypes : t : qi(r, "uiComboView__PaymentTypePicker") ? r.uiComboView__PaymentTypePicker ? n.PICKER : n.NONE : qi(r, "uiAmountView__PaymentTypePicker") ? r.uiAmountView__PaymentTypePicker ? n.PICKER : n.NONE : t;
}, Ta = (e) => {
	let t = ha(e, "uiComboView", "uiAmountView", s.uiComboView), n = wa(e, s.uiComboView__PaymentTypes), r = Ca(n), i = ha(e, "uiComboView__PaymentForm", "uiAmountView__PaymentForm", s.uiComboView__PaymentForm), a = va(e), o = Sa(e);
	return {
		...s,
		...e,
		uiPaymentTypesSort: e.uiPaymentTypesSort === "as-provided" ? "as-provided" : s.uiPaymentTypesSort,
		uiBonusesStyle: a,
		uiSuggestAction: o,
		uiComboView: t,
		uiComboView__PaymentTypes: n,
		uiComboView__PaymentTypePicker: r,
		uiComboView__PaymentForm: i,
		uiAmountView: t,
		uiAmountView__PaymentTypePicker: r,
		uiAmountView__PaymentForm: i
	};
}, Ea = (e) => e === "fixed" || e === "percentage", Da = (e) => e === "add" || e === "deduct", Oa = (e) => e?.value === void 0 ? null : B(e.value), ka = (e) => Oa(e) !== null, Aa = (e) => e === "add" ? "" : e === "deduct" ? "-" : "", ja = (e) => {
	if (!e) return null;
	if (e.currencyCodeSuffix) return e;
	try {
		let { locale: t, ...n } = e.resolvedOptions();
		return new Intl.NumberFormat(t, { ...n });
	} catch {
		return null;
	}
}, Ma = (e, t, n) => {
	let r = n.feeCurrencyFormatter?.resolvedOptions().currency ?? n.feeCurrencyFormatter?.currencyCodeSuffix?.trim() ?? "EUR", i = Ba(e, Number.isFinite(Number(t)) && Number(t) >= 0 ? String(t) : "0", r);
	if (!i) return "";
	let a = `${e?.direction === "deduct" && i.feeAmount !== "0" ? "-" : ""}${i.feeAmount}`;
	return n.feeCurrencyFormatter ? n.feeCurrencyFormatter.format(a) : n.formatCurrencyValue(a) || a;
}, Na = (e, t, n) => {
	let r = Ma(e, t, n);
	return r ? {
		id: "fee",
		label: "field.fee.label",
		value: r
	} : null;
}, Pa = (e, t, n) => Ia(e, t, n, {
	id: "total-payout",
	label: "field.total_payout.label",
	includeAddedFee: !1,
	hideWhenUnchanged: !1
}), Fa = (e, t, n) => Ia(e, t, n, {
	id: "total",
	label: "field.total.label",
	includeAddedFee: !0,
	hideWhenUnchanged: !0,
	showWhenEmpty: !0
}), Ia = (e, t, n, r) => {
	if (!e || !Ea(e.feeType) || !Da(e.direction) || Oa(e) === null) return null;
	let i = Math.max(Number.isFinite(Number(t)) ? Number(t) : 0, 0);
	if (r.showWhenEmpty && i === 0) return {
		id: r.id,
		label: r.label,
		value: {
			value: 0,
			currency: n
		}
	};
	let a = Ba(e, typeof t == "string" ? t : String(i), n);
	if (!a) return null;
	let o = r.includeAddedFee ? a.chargedAmount : a.receivedAmount, s = Number(o);
	return r.hideWhenUnchanged && s === i && e.direction !== "deduct" ? null : {
		id: r.id,
		label: r.label,
		value: {
			value: o,
			currency: n
		}
	};
}, La = (e, t) => {
	let n = t.filter((e) => e !== null);
	if (n.length === 0) return e;
	let r = e.findIndex((e) => e.id === "remaining-balance");
	return r === -1 ? [...e, ...n] : [
		...e.slice(0, r),
		...n,
		...e.slice(r)
	];
}, Ra = (e, t) => Math.max(e, 0), za = (e, t) => Math.max(Number.isFinite(e) ? e : 0, 0), Ba = (e, t, n) => {
	if (!e || !Ea(e.feeType) || !Da(e.direction) || Oa(e) === null || !/^\d+(?:\.\d+)?(?:e[+-]?\d+)?$/i.test(t) || t.length > 8192) return null;
	let r;
	try {
		r = fe(t);
	} catch {
		return null;
	}
	if (r.coefficient < 0n) return null;
	let i = fe(String(e.value));
	i.coefficient = i.coefficient < 0n ? -i.coefficient : i.coefficient;
	let a = e.feeType === "percentage" ? L(r, {
		...i,
		scale: i.scale + 2
	}) : i, o = oe(a, O(n)), s = {
		...o,
		coefficient: -o.coefficient
	}, c = v(r, e.direction === "deduct" ? s : fe(0));
	return c.coefficient < 0n ? null : {
		feeAmount: w(o),
		chargedAmount: w(v(r, e.direction === "add" ? o : fe(0))),
		receivedAmount: w(c)
	};
}, Va = (e) => typeof e == "number" && Number.isFinite(e) ? e : null, Ha = (e, t) => {
	if (e !== i.PAYOUT || !t) return null;
	let n = Va(t.withdrawableBalance);
	return n === null ? null : Math.max(n, 0);
}, Ua = (e, t, n) => {
	let r = Ha(e, t);
	return r === null ? null : Ra(r, n);
}, Wa = (e, t) => za(e, t), Ga = /^\d*\.?\d*$/, Ka = (e, t) => {
	let n = t.trim().replace(/,/g, ".");
	return Ga.test(n) ? n : Ga.test(e.trim()) ? e : t;
}, qa = (e, t) => t ? A(e) ?? "" : e, Ja = (e, t, n) => Ua(e, t, n), Ya = (e) => {
	let t = le(e), n = I(t);
	if (!n) return null;
	let r = Number(n);
	return Number.isFinite(r) ? r : null;
}, Xa = (e, t, n) => {
	let r = ie(e, {
		min: t?.min ?? null,
		max: t?.max ?? null,
		maxBoundary: n?.maxBoundary !== null && n?.maxBoundary !== void 0 ? String(n.maxBoundary) : null
	});
	return {
		value: r.value === null ? null : Ya(r.value),
		min: r.min === null ? null : Ya(r.min),
		max: r.max === null ? null : Ya(r.max),
		isBelowMin: r.isBelowMin,
		isAboveMax: r.isAboveMax,
		isOutOfRange: r.isOutOfRange,
		isIncomplete: r.isIncomplete
	};
}, Za = { bodySerializer: (e) => JSON.stringify(e, (e, t) => typeof t == "bigint" ? t.toString() : t) };
Object.entries({
	$body_: "body",
	$headers_: "headers",
	$path_: "path",
	$query_: "query"
});
// ../api/src/payments/core/serverSentEvents.gen.ts
function Qa({ onRequest: e, onSseError: t, onSseEvent: n, responseTransformer: r, responseValidator: i, sseDefaultRetryDelay: a, sseMaxRetryAttempts: o, sseMaxRetryDelay: s, sseSleepFn: c, url: l, ...u }) {
	let d, f = c ?? ((e) => new Promise((t) => setTimeout(t, e)));
	return { stream: async function* () {
		let c = a ?? 3e3, p = 0, m = u.signal ?? new AbortController().signal;
		for (; !m.aborted;) {
			p++;
			let a = u.headers instanceof Headers ? u.headers : new Headers(u.headers);
			d !== void 0 && a.set("Last-Event-ID", d);
			try {
				let t = {
					redirect: "follow",
					...u,
					body: u.serializedBody,
					headers: a,
					signal: m
				}, o = new Request(l, t);
				e && (o = await e(l, t));
				let s = await (u.fetch ?? globalThis.fetch)(o);
				if (!s.ok) throw Error(`SSE failed: ${s.status} ${s.statusText}`);
				if (!s.body) throw Error("No body in SSE response");
				let f = s.body.pipeThrough(new TextDecoderStream()).getReader(), p = "", h = () => {
					try {
						f.cancel();
					} catch {}
				};
				m.addEventListener("abort", h);
				try {
					for (;;) {
						let { done: e, value: t } = await f.read();
						if (e) break;
						p += t, p = p.replace(/\r\n?/g, "\n");
						let a = p.split("\n\n");
						p = a.pop() ?? "";
						for (let e of a) {
							let t = e.split("\n"), a = [], o;
							for (let e of t) if (e.startsWith("data:")) a.push(e.replace(/^data:\s*/, ""));
							else if (e.startsWith("event:")) o = e.replace(/^event:\s*/, "");
							else if (e.startsWith("id:")) d = e.replace(/^id:\s*/, "");
							else if (e.startsWith("retry:")) {
								let t = Number.parseInt(e.replace(/^retry:\s*/, ""), 10);
								Number.isNaN(t) || (c = t);
							}
							let s, l = !1;
							if (a.length) {
								let e = a.join("\n");
								try {
									s = JSON.parse(e), l = !0;
								} catch {
									s = e;
								}
							}
							l && (i && await i(s), r && (s = await r(s))), n?.({
								data: s,
								event: o,
								id: d,
								retry: c
							}), a.length && (yield s);
						}
					}
				} finally {
					m.removeEventListener("abort", h), f.releaseLock();
				}
				break;
			} catch (e) {
				if (t?.(e), o !== void 0 && p >= o) break;
				let n = Math.min(c * 2 ** (p - 1), s ?? 3e4);
				await f(n);
			}
		}
	}() };
}
// ../api/src/payments/core/pathSerializer.gen.ts
var $a = (e) => {
	switch (e) {
		case "label": return ".";
		case "matrix": return ";";
		case "simple": return ",";
		default: return "&";
	}
}, eo = (e) => {
	switch (e) {
		case "form": return ",";
		case "pipeDelimited": return "|";
		case "spaceDelimited": return "%20";
		default: return ",";
	}
}, to = (e) => {
	switch (e) {
		case "label": return ".";
		case "matrix": return ";";
		case "simple": return ",";
		default: return "&";
	}
}, no = ({ allowReserved: e, explode: t, name: n, style: r, value: i }) => {
	if (!t) {
		let t = (e ? i : i.map((e) => encodeURIComponent(e))).join(eo(r));
		switch (r) {
			case "label": return `.${t}`;
			case "matrix": return `;${n}=${t}`;
			case "simple": return t;
			default: return `${n}=${t}`;
		}
	}
	let a = $a(r), o = i.map((t) => r === "label" || r === "simple" ? e ? t : encodeURIComponent(t) : ro({
		allowReserved: e,
		name: n,
		value: t
	})).join(a);
	return r === "label" || r === "matrix" ? a + o : o;
}, ro = ({ allowReserved: e, name: t, value: n }) => {
	if (n == null) return "";
	if (typeof n == "object") throw Error("Deeply-nested arrays/objects aren’t supported. Provide your own `querySerializer()` to handle these.");
	return `${t}=${e ? n : encodeURIComponent(n)}`;
}, io = ({ allowReserved: e, explode: t, name: n, style: r, value: i, valueOnly: a }) => {
	if (i instanceof Date) return a ? i.toISOString() : `${n}=${i.toISOString()}`;
	if (r !== "deepObject" && !t) {
		let t = [];
		Object.entries(i).forEach(([n, r]) => {
			t = [
				...t,
				n,
				e ? r : encodeURIComponent(r)
			];
		});
		let a = t.join(",");
		switch (r) {
			case "form": return `${n}=${a}`;
			case "label": return `.${a}`;
			case "matrix": return `;${n}=${a}`;
			default: return a;
		}
	}
	let o = to(r), s = Object.entries(i).map(([t, i]) => ro({
		allowReserved: e,
		name: r === "deepObject" ? `${n}[${t}]` : t,
		value: i
	})).join(o);
	return r === "label" || r === "matrix" ? o + s : s;
}, ao = /\{[^{}]+\}/g, oo = ({ path: e, url: t }) => {
	let n = t, r = t.match(ao);
	if (r) for (let t of r) {
		let r = !1, i = t.substring(1, t.length - 1), a = "simple";
		i.endsWith("*") && (r = !0, i = i.substring(0, i.length - 1)), i.startsWith(".") ? (i = i.substring(1), a = "label") : i.startsWith(";") && (i = i.substring(1), a = "matrix");
		let o = e[i];
		if (o == null) continue;
		if (Array.isArray(o)) {
			n = n.replace(t, no({
				explode: r,
				name: i,
				style: a,
				value: o
			}));
			continue;
		}
		if (typeof o == "object") {
			n = n.replace(t, io({
				explode: r,
				name: i,
				style: a,
				value: o,
				valueOnly: !0
			}));
			continue;
		}
		if (a === "matrix") {
			n = n.replace(t, `;${ro({
				name: i,
				value: o
			})}`);
			continue;
		}
		let s = encodeURIComponent(a === "label" ? `.${o}` : o);
		n = n.replace(t, s);
	}
	return n;
}, so = ({ baseUrl: e, path: t, query: n, querySerializer: r, url: i }) => {
	let a = i.startsWith("/") ? i : `/${i}`, o = (e ?? "") + a;
	t && (o = oo({
		path: t,
		url: o
	}));
	let s = n ? r(n) : "";
	return s.startsWith("?") && (s = s.substring(1)), s && (o += `?${s}`), o;
};
function co(e) {
	let t = e.body !== void 0;
	if (t && e.bodySerializer) return "serializedBody" in e ? e.serializedBody !== void 0 && e.serializedBody !== "" ? e.serializedBody : null : e.body === "" ? null : e.body;
	if (t) return e.body;
}
// ../api/src/payments/core/auth.gen.ts
var lo = async (e, t) => {
	let n = typeof t == "function" ? await t(e) : t;
	if (n) return e.scheme === "bearer" ? `Bearer ${n}` : e.scheme === "basic" ? `Basic ${btoa(n)}` : n;
}, uo = ({ parameters: e = {}, ...t } = {}) => (n) => {
	let r = [];
	if (n && typeof n == "object") for (let i in n) {
		let a = n[i];
		if (a == null) continue;
		let o = e[i] || t;
		if (Array.isArray(a)) {
			let e = no({
				allowReserved: o.allowReserved,
				explode: !0,
				name: i,
				style: "form",
				value: a,
				...o.array
			});
			e && r.push(e);
		} else if (typeof a == "object") {
			let e = io({
				allowReserved: o.allowReserved,
				explode: !0,
				name: i,
				style: "deepObject",
				value: a,
				...o.object
			});
			e && r.push(e);
		} else {
			let e = ro({
				allowReserved: o.allowReserved,
				name: i,
				value: a
			});
			e && r.push(e);
		}
	}
	return r.join("&");
}, fo = (e) => {
	if (!e) return "stream";
	let t = e.split(";")[0]?.trim();
	if (t) {
		if (t.startsWith("application/json") || t.endsWith("+json")) return "json";
		if (t === "multipart/form-data") return "formData";
		if ([
			"application/",
			"audio/",
			"image/",
			"video/"
		].some((e) => t.startsWith(e))) return "blob";
		if (t.startsWith("text/")) return "text";
	}
}, po = (e, t) => t ? !!(e.headers.has(t) || e.query?.[t] || e.headers.get("Cookie")?.includes(`${t}=`)) : !1;
async function mo(e) {
	for (let t of e.security ?? []) {
		if (po(e, t.name)) continue;
		let n = await lo(t, e.auth);
		if (!n) continue;
		let r = t.name ?? "Authorization";
		switch (t.in) {
			case "query":
				e.query ||= {}, e.query[r] = n;
				break;
			case "cookie":
				e.headers.append("Cookie", `${r}=${n}`);
				break;
			default: e.headers.set(r, n);
		}
	}
}
var ho = (e) => so({
	baseUrl: e.baseUrl,
	path: e.path,
	query: e.query,
	querySerializer: typeof e.querySerializer == "function" ? e.querySerializer : uo(e.querySerializer),
	url: e.url
}), go = (e, t) => {
	let n = {
		...e,
		...t
	};
	return n.baseUrl?.endsWith("/") && (n.baseUrl = n.baseUrl.substring(0, n.baseUrl.length - 1)), n.headers = vo(e.headers, t.headers), n;
}, _o = (e) => {
	let t = [];
	return e.forEach((e, n) => {
		t.push([n, e]);
	}), t;
}, vo = (...e) => {
	let t = new Headers();
	for (let n of e) {
		if (!n) continue;
		let e = n instanceof Headers ? _o(n) : Object.entries(n);
		for (let [n, r] of e) if (r === null) t.delete(n);
		else if (Array.isArray(r)) for (let e of r) t.append(n, e);
		else r !== void 0 && t.set(n, typeof r == "object" ? JSON.stringify(r) : r);
	}
	return t;
}, yo = class {
	fns = [];
	clear() {
		this.fns = [];
	}
	eject(e) {
		let t = this.getInterceptorIndex(e);
		this.fns[t] && (this.fns[t] = null);
	}
	exists(e) {
		let t = this.getInterceptorIndex(e);
		return !!this.fns[t];
	}
	getInterceptorIndex(e) {
		return typeof e == "number" ? this.fns[e] ? e : -1 : this.fns.indexOf(e);
	}
	update(e, t) {
		let n = this.getInterceptorIndex(e);
		return this.fns[n] ? (this.fns[n] = t, e) : !1;
	}
	use(e) {
		return this.fns.push(e), this.fns.length - 1;
	}
}, bo = () => ({
	error: new yo(),
	request: new yo(),
	response: new yo()
}), xo = uo({
	allowReserved: !1,
	array: {
		explode: !0,
		style: "form"
	},
	object: {
		explode: !0,
		style: "deepObject"
	}
}), So = { "Content-Type": "application/json" }, Co = (e = {}) => ({
	...Za,
	headers: So,
	parseAs: "auto",
	querySerializer: xo,
	...e
}), wo = (e = {}) => {
	let t = go(Co(), e), n = () => ({ ...t }), r = (e) => (t = go(t, e), n()), i = bo(), a = async (e) => {
		let n = {
			...t,
			...e,
			fetch: e.fetch ?? t.fetch ?? globalThis.fetch,
			headers: vo(t.headers, e.headers),
			serializedBody: void 0
		};
		n.security && await mo(n), n.requestValidator && await n.requestValidator(n), n.body !== void 0 && n.bodySerializer && (n.serializedBody = n.bodySerializer(n.body)), (n.body === void 0 || n.serializedBody === "") && n.headers.delete("Content-Type");
		let r = n;
		return {
			opts: r,
			url: ho(r)
		};
	}, o = async (e) => {
		let n = e.throwOnError ?? t.throwOnError, r = e.responseStyle ?? t.responseStyle, o, s;
		try {
			let { opts: t, url: n } = await a(e), r = {
				redirect: "follow",
				...t,
				body: co(t)
			};
			o = new Request(n, r);
			for (let e of i.request.fns) e && (o = await e(o, t));
			let c = t.fetch;
			s = await c(o);
			for (let e of i.response.fns) e && (s = await e(s, o, t));
			let l = {
				request: o,
				response: s
			};
			if (s.ok) {
				let e = (t.parseAs === "auto" ? fo(s.headers.get("Content-Type")) : t.parseAs) ?? "json";
				if (s.status === 204 || s.headers.get("Content-Length") === "0") {
					let n;
					switch (e) {
						case "arrayBuffer":
						case "blob":
						case "text":
							n = await s[e]();
							break;
						case "formData":
							n = new FormData();
							break;
						case "stream":
							n = s.body;
							break;
						default: n = {};
					}
					return t.responseStyle === "data" ? n : {
						data: n,
						...l
					};
				}
				let n;
				switch (e) {
					case "arrayBuffer":
					case "blob":
					case "formData":
					case "text":
						n = await s[e]();
						break;
					case "json": {
						let e = await s.text();
						n = e ? JSON.parse(e) : {};
						break;
					}
					case "stream": return t.responseStyle === "data" ? s.body : {
						data: s.body,
						...l
					};
				}
				return e === "json" && (t.responseValidator && await t.responseValidator(n), t.responseTransformer && (n = await t.responseTransformer(n))), t.responseStyle === "data" ? n : {
					data: n,
					...l
				};
			}
			let u = await s.text(), d;
			try {
				d = JSON.parse(u);
			} catch {}
			throw d ?? u;
		} catch (t) {
			let a = t;
			for (let t of i.error.fns) t && (a = await t(a, s, o, e));
			if (a ||= {}, n) throw a;
			return r === "data" ? void 0 : {
				error: a,
				request: o,
				response: s
			};
		}
	}, s = (e) => (t) => o({
		...t,
		method: e
	}), c = (e) => async (t) => {
		let { opts: n, url: r } = await a(t);
		return Qa({
			...n,
			body: n.body,
			method: e,
			onRequest: async (e, t) => {
				let r = new Request(e, t);
				for (let e of i.request.fns) e && (r = await e(r, n));
				return r;
			},
			serializedBody: co(n),
			url: r
		});
	};
	return {
		buildUrl: (e) => ho({
			...t,
			...e
		}),
		connect: s("CONNECT"),
		delete: s("DELETE"),
		get: s("GET"),
		getConfig: n,
		head: s("HEAD"),
		interceptors: i,
		options: s("OPTIONS"),
		patch: s("PATCH"),
		post: s("POST"),
		put: s("PUT"),
		request: o,
		setConfig: r,
		sse: {
			connect: c("CONNECT"),
			delete: c("DELETE"),
			get: c("GET"),
			head: c("HEAD"),
			options: c("OPTIONS"),
			patch: c("PATCH"),
			post: c("POST"),
			put: c("PUT"),
			trace: c("TRACE")
		},
		trace: s("TRACE")
	};
}, To = wo(Co({ baseUrl: "https://api.example.com" })), Eo = (e) => (e.lastSuccessful &&= new Date(e.lastSuccessful), e), Do = (e) => (e.paymentTypes &&= e.paymentTypes.map((e) => Eo(e)), e), Oo = async (e) => (e = Do(e), e), ko = async (e) => (e = Do(e), e), Ao = (e) => (e.createdAt = new Date(e.createdAt), e), jo = (e) => (e.payments = e.payments.map((e) => Ao(e)), e), Mo = async (e) => (e = jo(e), e), No = (e) => (e.client ?? To).get({
	responseTransformer: Oo,
	url: "/payment-types",
	...e
}), Po = (e) => (e.client ?? To).post({
	responseTransformer: ko,
	url: "/payment-types",
	...e,
	headers: {
		"Content-Type": "application/json",
		...e.headers
	}
}), Fo = (e) => (e.client ?? To).post({
	url: "/payment/{paymentType}/{method}",
	...e,
	headers: {
		"Content-Type": "application/json",
		...e.headers
	}
}), Io = (e) => (e.client ?? To).get({
	url: "/payment/status/{paymentId}",
	...e
}), Lo = (e) => (e.client ?? To).get({
	url: "/payment/summary/{paymentId}",
	...e
}), Ro = (e) => (e.client ?? To).get({
	responseTransformer: Mo,
	url: "/payment/history",
	...e
}), zo = (e) => (e.client ?? To).post({
	url: "/payment/{paymentId}/cancel",
	...e
}), Bo = (e) => (e.client ?? To).get({
	url: "/i18n",
	...e
}), Vo = (e) => (e.client ?? To).post({
	url: "/wallet-token",
	...e,
	headers: {
		"Content-Type": "application/json",
		...e.headers
	}
}), Ho = (e) => (e.client ?? To).post({
	url: "/account/delete",
	...e
}), Uo = (e) => typeof e == "string" ? e.length > 0 ? [e] : [] : e ?? [], Wo = (e, t) => {
	let n = "";
	for (let r of Uo(t)) {
		if (typeof r != "string" || r.length === 0) continue;
		n = r;
		let t = e[r];
		if (typeof t == "string" && t.length > 0) return t;
	}
	return n;
}, Go = ({ merchantId: e, locale: t }) => [
	"cashier",
	"i18n",
	e,
	t
], Ko = (e, t) => ({
	queryKey: Go(e),
	queryFn: ({ signal: n }) => qo(e, t, n),
	retry: !1,
	staleTime: 6e5,
	gcTime: 18e5
}), qo = async ({ merchantId: e, locale: t }, n, r) => {
	let { data: i, error: a } = await Bo({
		query: {
			merchantId: e,
			locale: t
		},
		cache: "no-store",
		throwOnError: !1,
		client: n,
		signal: r
	});
	return a ? {} : i?.texts ?? {};
}, Jo = Ni(null), Yo = () => G(Jo), Xo = class {
	constructor() {
		this.listeners = /* @__PURE__ */ new Set(), this.subscribe = this.subscribe.bind(this);
	}
	subscribe(e) {
		return this.listeners.add(e), this.onSubscribe(), () => {
			this.listeners.delete(e), this.onUnsubscribe();
		};
	}
	hasListeners() {
		return this.listeners.size > 0;
	}
	onSubscribe() {}
	onUnsubscribe() {}
}, Zo = new class extends Xo {
	#e;
	#t;
	#n;
	constructor() {
		super(), this.#n = (e) => {
			if (typeof window < "u" && window.addEventListener) {
				let t = () => e();
				return window.addEventListener("visibilitychange", t, !1), () => {
					window.removeEventListener("visibilitychange", t);
				};
			}
		};
	}
	onSubscribe() {
		this.#t || this.setEventListener(this.#n);
	}
	onUnsubscribe() {
		this.hasListeners() || (this.#t?.(), this.#t = void 0);
	}
	setEventListener(e) {
		this.#n = e, this.#t?.(), this.#t = e((e) => {
			typeof e == "boolean" ? this.setFocused(e) : this.onFocus();
		});
	}
	setFocused(e) {
		this.#e !== e && (this.#e = e, this.onFocus());
	}
	onFocus() {
		let e = this.isFocused();
		this.listeners.forEach((t) => {
			t(e);
		});
	}
	isFocused() {
		return typeof this.#e == "boolean" ? this.#e : globalThis.document?.visibilityState !== "hidden";
	}
}(), Qo = {
	setTimeout: (e, t) => setTimeout(e, t),
	clearTimeout: (e) => clearTimeout(e),
	setInterval: (e, t) => setInterval(e, t),
	clearInterval: (e) => clearInterval(e)
}, $o = new class {
	#e = Qo;
	#t = !1;
	setTimeoutProvider(e) {
		process.env.NODE_ENV !== "production" && this.#t && e !== this.#e && console.error("[timeoutManager]: Switching provider after calls to previous provider might result in unexpected behavior.", {
			previous: this.#e,
			provider: e
		}), this.#e = e, process.env.NODE_ENV !== "production" && (this.#t = !1);
	}
	setTimeout(e, t) {
		return process.env.NODE_ENV !== "production" && (this.#t = !0), this.#e.setTimeout(e, t);
	}
	clearTimeout(e) {
		this.#e.clearTimeout(e);
	}
	setInterval(e, t) {
		return process.env.NODE_ENV !== "production" && (this.#t = !0), this.#e.setInterval(e, t);
	}
	clearInterval(e) {
		this.#e.clearInterval(e);
	}
}();
function es(e) {
	setTimeout(e, 0);
}
// ../../node_modules/@tanstack/query-core/build/modern/utils.js
var ts = typeof window > "u" || "Deno" in globalThis;
function ns() {}
function rs(e, t) {
	return typeof e == "function" ? e(t) : e;
}
function is(e) {
	return typeof e == "number" && e >= 0 && e !== Infinity;
}
function as(e, t) {
	return Math.max(e + (t || 0) - Date.now(), 0);
}
function os(e, t) {
	return typeof e == "function" ? e(t) : e;
}
function ss(e, t) {
	let { type: n = "all", exact: r, fetchStatus: i, predicate: a, queryKey: o, stale: s } = e;
	if (o) {
		if (r) {
			if (t.queryHash !== ls(o, t.options)) return !1;
		} else if (!ds(t.queryKey, o)) return !1;
	}
	if (n !== "all") {
		let e = t.isActive();
		if (n === "active" && !e || n === "inactive" && e) return !1;
	}
	return !(typeof s == "boolean" && t.isStale() !== s || i && i !== t.state.fetchStatus || a && !a(t));
}
function cs(e, t) {
	let { exact: n, status: r, predicate: i, mutationKey: a } = e;
	if (a) {
		if (!t.options.mutationKey) return !1;
		if (n) {
			if (us(t.options.mutationKey) !== us(a)) return !1;
		} else if (!ds(t.options.mutationKey, a)) return !1;
	}
	return !(r && t.state.status !== r || i && !i(t));
}
function ls(e, t) {
	return (t?.queryKeyHashFn || us)(e);
}
function us(e) {
	return JSON.stringify(e, (e, t) => gs(t) ? Object.keys(t).sort().reduce((e, n) => (e[n] = t[n], e), {}) : t);
}
function ds(e, t) {
	if (e === t) return !0;
	if (typeof e != typeof t) return !1;
	if (e && t && typeof e == "object" && typeof t == "object") {
		if (Array.isArray(e) && Array.isArray(t)) {
			if (t.length > e.length) return !1;
			for (let n = 0; n < t.length; n++) if (!ds(e[n], t[n])) return !1;
			return !0;
		}
		let n = Object.keys(t);
		for (let r of n) if (!ds(e[r], t[r])) return !1;
		return !0;
	}
	return !1;
}
var fs = Object.prototype.hasOwnProperty;
function ps(e, t, n = 0) {
	if (e === t) return e;
	if (n > 500) return t;
	let r = hs(e) && hs(t);
	if (!r && !(gs(e) && gs(t))) return t;
	let i = (r ? e : Object.keys(e)).length, a = r ? t : Object.keys(t), o = a.length, s = r ? Array(o) : {}, c = 0;
	for (let l = 0; l < o; l++) {
		let o = r ? l : a[l], u = e[o], d = t[o];
		if (u === d) {
			s[o] = u, (r ? l < i : fs.call(e, o)) && c++;
			continue;
		}
		if (u === null || d === null || typeof u != "object" || typeof d != "object") {
			s[o] = d;
			continue;
		}
		let f = ps(u, d, n + 1);
		s[o] = f, f === u && c++;
	}
	return i === o && c === i ? e : s;
}
function ms(e, t) {
	if (!t || Object.keys(e).length !== Object.keys(t).length) return !1;
	for (let n of Object.keys(e)) if (!fs.call(t, n) || e[n] !== t[n]) return !1;
	return !0;
}
function hs(e) {
	return Array.isArray(e) && e.length === Object.keys(e).length;
}
function gs(e) {
	if (!_s(e)) return !1;
	let t = Object.getPrototypeOf(e), n = t?.constructor;
	if (n === void 0) return !0;
	if (typeof n != "function") return !1;
	let r = n.prototype;
	return !(!_s(r) || !r.hasOwnProperty("isPrototypeOf") || t !== Object.prototype);
}
function _s(e) {
	return Object.prototype.toString.call(e) === "[object Object]";
}
function vs(e) {
	return new Promise((t) => {
		$o.setTimeout(t, e);
	});
}
function ys(e, t, n) {
	if (typeof n.structuralSharing == "function") return n.structuralSharing(e, t);
	if (n.structuralSharing !== !1) {
		if (process.env.NODE_ENV !== "production") try {
			return ps(e, t);
		} catch (e) {
			throw console.error(`Structural sharing requires data to be JSON serializable. To fix this, turn off structuralSharing or return JSON-serializable data from your queryFn. [${n.queryHash}]: ${e}`), e;
		}
		return ps(e, t);
	}
	return t;
}
function bs(e) {
	return e;
}
function xs(e, t, n = 0) {
	let r = [...e, t];
	return n && r.length > n ? r.slice(-n) : r;
}
function Ss(e, t, n = 0) {
	let r = [t, ...e];
	return n && r.length > n ? r.slice(0, n) : r;
}
var Cs = Symbol();
function ws(e, t) {
	return process.env.NODE_ENV !== "production" && e.queryFn === Cs && console.error(`Attempted to invoke queryFn when set to skipToken. This is likely a configuration error. Query hash: '${e.queryHash}'`), !e.queryFn && t?.initialPromise ? () => t.initialPromise : !e.queryFn || e.queryFn === Cs ? () => Promise.reject(/* @__PURE__ */ Error(`Missing queryFn: '${e.queryHash}'`)) : e.queryFn;
}
function Ts(e, t) {
	return typeof e == "function" ? e(...t) : !!e;
}
var Es = Symbol();
function Ds(e, t, n, r) {
	let i = !1, a;
	return Object.defineProperties(e, {
		[Es]: { value: r },
		signal: {
			enumerable: !0,
			get: () => (a ??= t(), i || (i = !0, a.aborted ? n() : a.addEventListener("abort", n, { once: !0 })), a)
		}
	}), e;
}
// ../../node_modules/@tanstack/query-core/build/modern/environmentManager.js
var Os = () => ts, ks = () => Os();
// ../../node_modules/@tanstack/query-core/build/modern/infiniteQueryBehavior.js
function As(e) {
	return { onFetch: (t, n) => {
		let r = t.options, i = t.fetchOptions?.meta?.fetchMore?.direction, a = t.state.data?.pages || [], o = t.state.data?.pageParams || [], s = {
			pages: [],
			pageParams: []
		}, c = 0, l = async () => {
			let n = !1, l = t, u = (e) => {
				Ds(e, () => t.signal, () => n = !0, l[Es]);
			}, d = ws(t.options, t.fetchOptions), f = async (e, r, i) => {
				if (n) return Promise.reject(t.signal.reason);
				if (r == null && e.pages.length) return Promise.resolve(e);
				let a = (() => {
					let e = {
						client: t.client,
						queryKey: t.queryKey,
						pageParam: r,
						direction: i ? "backward" : "forward",
						meta: t.options.meta
					};
					return u(e), e;
				})(), o = await d(a), { maxPages: s } = t.options, c = i ? Ss : xs;
				return {
					pages: c(e.pages, o, s),
					pageParams: c(e.pageParams, r, s)
				};
			};
			if (i && a.length) {
				let e = i === "backward", t = e ? Ms : js, n = {
					pages: a,
					pageParams: o
				};
				s = await f(n, t(r, n), e);
			} else {
				let t = e ?? a.length;
				do {
					let e = c === 0 ? o[0] === void 0 ? r.initialPageParam : o[0] : js(r, s);
					if (c > 0 && e == null) break;
					s = await f(s, e), c++;
				} while (c < t);
			}
			return s;
		};
		t.fetchFn = t.options.persister ? () => t.options.persister?.(l, {
			client: t.client,
			queryKey: t.queryKey,
			meta: t.options.meta,
			signal: t.signal
		}, n) : l;
	} };
}
function js(e, { pages: t, pageParams: n }) {
	let r = t.length - 1;
	return t.length > 0 ? e.getNextPageParam(t[r], t, n[r], n) : void 0;
}
function Ms(e, { pages: t, pageParams: n }) {
	return t.length > 0 ? e.getPreviousPageParam?.(t[0], t, n[0], n) : void 0;
}
// ../../node_modules/@tanstack/query-core/build/modern/notifyManager.js
var Ns = es;
function Ps() {
	let e = [], t = 0, n = (e) => {
		e();
	}, r = (e) => {
		e();
	}, i = Ns, a = (r) => {
		t ? e.push(r) : i(() => {
			n(r);
		});
	}, o = () => {
		let t = e;
		e = [], t.length && i(() => {
			r(() => {
				t.forEach((e) => {
					n(e);
				});
			});
		});
	};
	return {
		batch: (e) => {
			let n;
			t++;
			try {
				n = e();
			} finally {
				t--, t || o();
			}
			return n;
		},
		batchCalls: (e) => (...t) => {
			a(() => {
				e(...t);
			});
		},
		schedule: a,
		setNotifyFunction: (e) => {
			n = e;
		},
		setBatchNotifyFunction: (e) => {
			r = e;
		},
		setScheduler: (e) => {
			i = e;
		}
	};
}
var Fs = Ps(), Is = class {
	#e;
	destroy() {
		this.clearGcTimeout();
	}
	scheduleGc() {
		this.clearGcTimeout(), is(this.gcTime) && (this.#e = $o.setTimeout(() => {
			this.optionalRemove();
		}, this.gcTime));
	}
	updateGcTime(e) {
		this.gcTime = Math.max(this.gcTime || 0, e ?? (ks() ? Infinity : 3e5));
	}
	clearGcTimeout() {
		this.#e !== void 0 && ($o.clearTimeout(this.#e), this.#e = void 0);
	}
}, Ls = new class extends Xo {
	#e = !0;
	#t;
	#n;
	constructor() {
		super(), this.#n = (e) => {
			if (typeof window < "u" && window.addEventListener) {
				let t = () => e(!0), n = () => e(!1);
				return window.addEventListener("online", t, !1), window.addEventListener("offline", n, !1), () => {
					window.removeEventListener("online", t), window.removeEventListener("offline", n);
				};
			}
		};
	}
	onSubscribe() {
		this.#t || this.setEventListener(this.#n);
	}
	onUnsubscribe() {
		this.hasListeners() || (this.#t?.(), this.#t = void 0);
	}
	setEventListener(e) {
		this.#n = e, this.#t?.(), this.#t = e(this.setOnline.bind(this));
	}
	setOnline(e) {
		this.#e !== e && (this.#e = e, this.listeners.forEach((t) => {
			t(e);
		}));
	}
	isOnline() {
		return this.#e;
	}
}();
// ../../node_modules/@tanstack/query-core/build/modern/retryer.js
function Rs(e) {
	return Math.min(1e3 * 2 ** e, 3e4);
}
function zs(e) {
	return (e ?? "online") !== "online" || Ls.isOnline();
}
var Bs = class extends Error {
	constructor(e) {
		super("CancelledError"), this.revert = e?.revert, this.silent = e?.silent;
	}
};
function Vs(e) {
	let t = !1, n = 0, r, i = "pending", a, o, s = new Promise((e, t) => {
		a = e, o = t;
	});
	s.catch(ns);
	let c = () => i !== "pending", l = (t) => {
		if (!c()) {
			let n = new Bs(t);
			h(n), e.onCancel?.(n);
		}
	}, u = () => {
		t = !0;
	}, d = () => {
		t = !1;
	}, f = () => Zo.isFocused() && (e.networkMode === "always" || Ls.isOnline()) && e.canRun(), p = () => zs(e.networkMode) && e.canRun(), m = (e) => {
		c() || (r?.(), i = "resolved", a(e));
	}, h = (e) => {
		c() || (r?.(), i = "rejected", o(e));
	}, g = (t) => new Promise((n) => {
		r = (e) => {
			(c() || t()) && n(e);
		}, e.onPause?.();
	}).then(() => {
		r = void 0, c() || e.onContinue?.();
	}), _ = () => {
		if (c()) return;
		let r, i = n === 0 ? e.initialPromise : void 0;
		try {
			r = i ?? e.fn();
		} catch (e) {
			r = Promise.reject(e);
		}
		Promise.resolve(r).then(m).catch((r) => {
			if (c()) return;
			let i = e.retry ?? (ks() ? 0 : 3), a = e.retryDelay ?? Rs, o = typeof a == "function" ? a(n, r) : a, s = i === !0 || typeof i == "number" && n < i || typeof i == "function" && i(n, r);
			t || !s ? h(r) : (n++, e.onFail?.(n, r), vs(o).then(() => c() || f() ? void 0 : g(f)).then(() => {
				t ? h(r) : _();
			}));
		});
	};
	return {
		promise: s,
		status: () => i,
		cancel: l,
		continue: () => (r?.(), s),
		cancelRetry: u,
		continueRetry: d,
		canStart: p,
		start: () => (p() ? _() : g(p).then(_), s)
	};
}
// ../../node_modules/@tanstack/query-core/build/modern/query.js
var Hs = class extends Is {
	#e;
	#t;
	#n;
	#r;
	#i;
	#a;
	#o;
	#s;
	#c;
	constructor(e) {
		super(), this.#c = !1, this.#s = e.defaultOptions, this.setOptions(e.options), this.observers = [], this.#i = e.client, this.#r = this.#i.getQueryCache(), this.queryKey = e.queryKey, this.queryHash = e.queryHash, this.#t = Gs(this.options), this.state = e.state ?? this.#t, this.scheduleGc();
	}
	get meta() {
		return this.options.meta;
	}
	get queryType() {
		return this.#e;
	}
	get promise() {
		return this.#a?.promise;
	}
	setOptions(e) {
		if (this.options = {
			...this.#s,
			...e
		}, e?._type && (this.#e = e._type), this.updateGcTime(this.options.gcTime), this.state && this.state.data === void 0) {
			let e = Gs(this.options);
			e.data !== void 0 && (this.setState(Ws(e.data, e.dataUpdatedAt)), this.#t = e);
		}
	}
	optionalRemove() {
		!this.observers.length && this.state.fetchStatus === "idle" && this.#r.remove(this);
	}
	setData(e, t) {
		let n = ys(this.state.data, e, this.options);
		return this.#l({
			data: n,
			type: "success",
			dataUpdatedAt: t?.updatedAt,
			manual: t?.manual
		}), n;
	}
	setState(e) {
		this.#l({
			type: "setState",
			state: e
		});
	}
	cancel(e) {
		let t = this.#a?.promise;
		return this.#a?.cancel(e), t ? t.then(ns).catch(ns) : Promise.resolve();
	}
	destroy() {
		super.destroy(), this.cancel({ silent: !0 });
	}
	get resetState() {
		return this.#t;
	}
	reset() {
		this.destroy(), this.setState(this.resetState);
	}
	isActive() {
		return this.observers.some((e) => os(e.options.enabled, this) !== !1);
	}
	isDisabled() {
		return this.getObserversCount() > 0 ? !this.isActive() : this.options.queryFn === Cs || !this.isFetched();
	}
	isFetched() {
		return this.state.dataUpdateCount + this.state.errorUpdateCount > 0;
	}
	isStatic() {
		return this.state.data !== void 0 && this.getObserversCount() > 0 && this.observers.some((e) => os(e.options.staleTime, this) === "static");
	}
	isStale() {
		return this.getObserversCount() > 0 ? this.observers.some((e) => e.getCurrentResult().isStale) : this.state.data === void 0 || this.state.isInvalidated;
	}
	isStaleByTime(e = 0) {
		return this.state.data === void 0 ? !0 : e === "static" ? !1 : this.state.isInvalidated ? !0 : !as(this.state.dataUpdatedAt, e);
	}
	onFocus() {
		this.observers.find((e) => e.shouldFetchOnWindowFocus())?.refetch({ cancelRefetch: !1 }), this.#a?.continue();
	}
	onOnline() {
		this.observers.find((e) => e.shouldFetchOnReconnect())?.refetch({ cancelRefetch: !1 }), this.#a?.continue();
	}
	addObserver(e) {
		this.observers.includes(e) || (this.observers.push(e), this.clearGcTimeout(), this.#r.notify({
			type: "observerAdded",
			query: this,
			observer: e
		}));
	}
	removeObserver(e) {
		let t = this.observers.indexOf(e);
		t !== -1 && (this.observers.splice(t, 1), this.observers.length || (this.#a && (this.#c || this.state.fetchStatus === "paused" && this.state.status === "pending" ? this.#a.cancel({ revert: !0 }) : this.#a.cancelRetry()), this.scheduleGc()), this.#r.notify({
			type: "observerRemoved",
			query: this,
			observer: e
		}));
	}
	getObserversCount() {
		return this.observers.length;
	}
	invalidate() {
		this.state.isInvalidated || this.#l({ type: "invalidate" });
	}
	async fetch(e, t) {
		if (this.state.fetchStatus !== "idle" && this.#a?.status() !== "rejected") {
			if (this.state.data !== void 0 && t?.cancelRefetch) this.cancel({ silent: !0 });
			else if (this.#a && this.#o) return this.#a.continueRetry(), this.#o;
		}
		if (e && this.setOptions(e), !this.options.queryFn) {
			let e = this.observers.find((e) => e.options.queryFn);
			e && this.setOptions(e.options);
		}
		process.env.NODE_ENV !== "production" && (Array.isArray(this.options.queryKey) || console.error("As of v4, queryKey needs to be an Array. If you are using a string like 'repoData', please change it to an Array, e.g. ['repoData']"));
		let n = new AbortController(), r = (e) => {
			Object.defineProperties(e, {
				[Es]: {
					value: n.signal,
					enumerable: !0
				},
				signal: {
					enumerable: !0,
					get: () => (this.#c = !0, n.signal)
				}
			});
		}, i = () => {
			let e = ws(this.options, t), n = (() => {
				let e = {
					client: this.#i,
					queryKey: this.queryKey,
					meta: this.meta
				};
				return r(e), e;
			})();
			return this.#c = !1, this.options.persister ? this.options.persister(e, n, this) : e(n);
		}, a = (() => {
			let e = {
				fetchOptions: t,
				options: this.options,
				queryKey: this.queryKey,
				client: this.#i,
				state: this.state,
				fetchFn: i
			};
			return r(e), e;
		})();
		(this.#e === "infinite" ? As(this.options.pages) : this.options.behavior)?.onFetch(a, this), this.#n = this.state, (this.state.fetchStatus === "idle" || this.state.fetchMeta !== a.fetchOptions?.meta) && this.#l({
			type: "fetch",
			meta: a.fetchOptions?.meta
		});
		let o = this.#a = Vs({
			initialPromise: t?.initialPromise,
			fn: a.fetchFn,
			onCancel: (e) => {
				e instanceof Bs && e.revert && this.setState({
					...this.#n,
					fetchStatus: "idle"
				}), n.abort();
			},
			onFail: (e, t) => {
				this.#l({
					type: "failed",
					failureCount: e,
					error: t
				});
			},
			onPause: () => {
				this.#l({ type: "pause" });
			},
			onContinue: () => {
				this.#l({ type: "continue" });
			},
			retry: a.options.retry,
			retryDelay: a.options.retryDelay,
			networkMode: a.options.networkMode,
			canRun: () => !0
		}), s = (async () => {
			try {
				let e = await o.promise;
				if (e === void 0) throw process.env.NODE_ENV !== "production" && console.error(`Query data cannot be undefined. Please make sure to return a value other than undefined from your query function. Affected query key: ${this.queryHash}`), Error(`${this.queryHash} data is undefined`);
				return this.setData(e), this.#r.config.onSuccess?.(e, this), this.#r.config.onSettled?.(e, this.state.error, this), e;
			} catch (e) {
				if (e instanceof Bs) {
					if (e.silent) {
						if (this.#a !== o && this.#o) return this.#o;
						throw e;
					}
					if (e.revert) {
						if (this.state.data === void 0) throw e;
						return this.state.data;
					}
				}
				throw this.#l({
					type: "error",
					error: e
				}), this.#r.config.onError?.(e, this), this.#r.config.onSettled?.(this.state.data, e, this), e;
			} finally {
				this.#a === o && (this.#a = void 0, this.#o = void 0), this.scheduleGc();
			}
		})();
		return this.#o = s, o.start(), s;
	}
	#l(e) {
		let t = (t) => {
			switch (e.type) {
				case "failed": return {
					...t,
					fetchFailureCount: e.failureCount,
					fetchFailureReason: e.error
				};
				case "pause": return {
					...t,
					fetchStatus: "paused"
				};
				case "continue": return {
					...t,
					fetchStatus: "fetching"
				};
				case "fetch": return {
					...t,
					...Us(t.data, this.options),
					fetchMeta: e.meta ?? null
				};
				case "success": {
					let n = {
						...t,
						...Ws(e.data, e.dataUpdatedAt),
						dataUpdateCount: t.dataUpdateCount + 1,
						...!e.manual && {
							fetchStatus: "idle",
							fetchFailureCount: 0,
							fetchFailureReason: null
						}
					};
					return this.#n = e.manual ? n : void 0, n;
				}
				case "error": {
					let n = e.error;
					return {
						...t,
						error: n,
						errorUpdateCount: t.errorUpdateCount + 1,
						errorUpdatedAt: Date.now(),
						fetchFailureCount: t.fetchFailureCount + 1,
						fetchFailureReason: n,
						fetchStatus: "idle",
						status: "error",
						isInvalidated: !0
					};
				}
				case "invalidate": return {
					...t,
					isInvalidated: !0
				};
				case "setState": return {
					...t,
					...e.state
				};
			}
		};
		this.state = t(this.state), Fs.batch(() => {
			this.observers.slice().forEach((e) => {
				e.onQueryUpdate();
			}), this.#r.notify({
				query: this,
				type: "updated",
				action: e
			});
		});
	}
};
function Us(e, t) {
	return {
		fetchFailureCount: 0,
		fetchFailureReason: null,
		fetchStatus: zs(t.networkMode) ? "fetching" : "paused",
		...e === void 0 && {
			error: null,
			status: "pending"
		}
	};
}
function Ws(e, t) {
	return {
		data: e,
		dataUpdatedAt: t ?? Date.now(),
		error: null,
		isInvalidated: !1,
		status: "success"
	};
}
function Gs(e) {
	let t = typeof e.initialData == "function" ? e.initialData() : e.initialData, n = t !== void 0, r = n ? typeof e.initialDataUpdatedAt == "function" ? e.initialDataUpdatedAt() : e.initialDataUpdatedAt : 0;
	return {
		data: t,
		dataUpdateCount: 0,
		dataUpdatedAt: n ? r ?? Date.now() : 0,
		error: null,
		errorUpdateCount: 0,
		errorUpdatedAt: 0,
		fetchFailureCount: 0,
		fetchFailureReason: null,
		fetchMeta: null,
		isInvalidated: !1,
		status: n ? "success" : "pending",
		fetchStatus: "idle"
	};
}
// ../../node_modules/@tanstack/query-core/build/modern/queryObserver.js
var Ks = class extends Xo {
	#e;
	#t = void 0;
	#n = void 0;
	#r = void 0;
	#i;
	#a;
	#o;
	#s;
	#c;
	#l;
	#u;
	#d;
	#f;
	#p = /* @__PURE__ */ new Set();
	constructor(e, t) {
		super(), this.options = t, this.#e = e, this.#o = null, this.bindMethods(), this.setOptions(t);
	}
	bindMethods() {
		this.refetch = this.refetch.bind(this);
	}
	onSubscribe() {
		this.listeners.size === 1 && (this.#t.addObserver(this), Js(this.#t, this.options) ? this.#m() : this.updateResult(), this.#y());
	}
	onUnsubscribe() {
		this.hasListeners() || this.destroy();
	}
	shouldFetchOnReconnect() {
		return Ys(this.#t, this.options, this.options.refetchOnReconnect);
	}
	shouldFetchOnWindowFocus() {
		return Ys(this.#t, this.options, this.options.refetchOnWindowFocus);
	}
	destroy() {
		this.listeners = /* @__PURE__ */ new Set(), this.#b(), this.#x(), this.#t.removeObserver(this);
	}
	setOptions(e) {
		let t = this.options, n = this.#t;
		if (this.options = this.#e.defaultQueryOptions(e), this.options.enabled !== void 0 && typeof this.options.enabled != "boolean" && typeof this.options.enabled != "function" && typeof os(this.options.enabled, this.#t) != "boolean") throw Error("Expected enabled to be a boolean or a callback that returns a boolean");
		this.#S(), this.#t.setOptions(this.options), t._defaulted && !ms(this.options, t) && this.#e.getQueryCache().notify({
			type: "observerOptionsUpdated",
			query: this.#t,
			observer: this
		});
		let r = this.hasListeners();
		r && Xs(this.#t, n, this.options, t) && this.#m(), this.updateResult(), r && (this.#t !== n || os(this.options.enabled, this.#t) !== os(t.enabled, this.#t) || os(this.options.staleTime, this.#t) !== os(t.staleTime, this.#t)) && this.#g();
		let i = this.#_();
		r && (this.#t !== n || os(this.options.enabled, this.#t) !== os(t.enabled, this.#t) || i !== this.#f) && this.#v(i);
	}
	getOptimisticResult(e) {
		let t = this.#e.getQueryCache().build(this.#e, e), n = this.createResult(t, e);
		return ms(this.getCurrentResult(), n) || (this.#r = n, this.#a = this.options, this.#i = this.#t.state), n;
	}
	getCurrentResult() {
		return this.#r;
	}
	trackResult(e, t) {
		return new Proxy(e, { get: (e, n) => (this.trackProp(n), t?.(n), Reflect.get(e, n)) });
	}
	trackProp(e) {
		this.#p.add(e);
	}
	getCurrentQuery() {
		return this.#t;
	}
	refetch({ ...e } = {}) {
		return this.fetch({ ...e });
	}
	fetchOptimistic(e) {
		let t = this.#e.defaultQueryOptions(e), n = this.#e.getQueryCache().build(this.#e, t), r = () => {}, i, a = new Promise((e) => {
			i = e, r = this.#e.getQueryCache().subscribe((i) => {
				i.type === "updated" && i.query.queryHash === n.queryHash && n.state.data !== void 0 && (r(), e(this.createResult(n, t)));
			});
		});
		return Promise.race([n.fetch(t).then(() => {
			let e = this.createResult(n, t);
			return i?.(e), e;
		}).finally(() => {
			r();
		}), a]);
	}
	fetch(e) {
		return this.#m({
			...e,
			cancelRefetch: e.cancelRefetch ?? !0
		}).then(() => (this.updateResult(), this.#r));
	}
	#m(e) {
		this.#S();
		let t = this.#t.fetch(this.options, e);
		return e?.throwOnError || (t = t.catch(ns)), t;
	}
	#h(e) {
		return !ks() && os(this.options.enabled, this.#t) !== !1 && is(e);
	}
	#g() {
		this.#b();
		let e = os(this.options.staleTime, this.#t);
		if (this.#r.isStale || !this.#h(e)) return;
		let t = as(this.#r.dataUpdatedAt, e) + 1;
		this.#u = $o.setTimeout(() => {
			this.#r.isStale || this.updateResult();
		}, t);
	}
	#_() {
		return os(this.options.refetchInterval, this.#t) ?? !1;
	}
	#v(e) {
		this.#x(), this.#f = e, this.#f !== 0 && this.#h(this.#f) && (this.#d = $o.setInterval(() => {
			(this.options.refetchIntervalInBackground || Zo.isFocused()) && this.#m();
		}, this.#f));
	}
	#y() {
		this.#g(), this.#v(this.#_());
	}
	#b() {
		this.#u !== void 0 && ($o.clearTimeout(this.#u), this.#u = void 0);
	}
	#x() {
		this.#d !== void 0 && ($o.clearInterval(this.#d), this.#d = void 0);
	}
	createResult(e, t) {
		let n = this.#t, r = this.options, i = this.#r, a = this.#i, o = this.#a, s = e === n ? this.#n : e.state, { state: c } = e, l = { ...c }, u = !1, d;
		if (t._optimisticResults) {
			let i = this.hasListeners(), a = !i && Js(e, t), o = i && Xs(e, n, t, r);
			(a || o) && (l = {
				...l,
				...Us(c.data, e.options)
			}), t._optimisticResults === "isRestoring" && (l.fetchStatus = "idle");
		}
		let { error: f, errorUpdatedAt: p, status: m } = l;
		d = l.data;
		let h = !1;
		if (t.placeholderData !== void 0 && d === void 0 && m === "pending") {
			let e;
			i?.isPlaceholderData && t.placeholderData === o?.placeholderData ? (e = i.data, h = !0) : e = typeof t.placeholderData == "function" ? t.placeholderData(this.#l?.state.data, this.#l) : t.placeholderData, e !== void 0 && (m = "success", d = ys(i?.data, e, t), u = !0);
		}
		if (t.select && d !== void 0 && !h) {
			if (i && d === a?.data && t.select === this.#s) d = this.#c;
			else try {
				this.#s = t.select, d = t.select(d), d = ys(i?.data, d, t), this.#c = d, this.#o = null;
			} catch (e) {
				this.#o = e;
			}
		} else d === void 0 && (this.#o = null);
		this.#o && (f = this.#o, d = this.#c, p = i?.error === f ? i.errorUpdatedAt : Date.now(), m = "error", u = !1);
		let g = l.fetchStatus === "fetching", _ = m === "pending", v = m === "error", y = _ && g, b = d !== void 0;
		return {
			status: m,
			fetchStatus: l.fetchStatus,
			isPending: _,
			isSuccess: m === "success",
			isError: v,
			isInitialLoading: y,
			isLoading: y,
			data: d,
			dataUpdatedAt: l.dataUpdatedAt,
			error: f,
			errorUpdatedAt: p,
			failureCount: l.fetchFailureCount,
			failureReason: l.fetchFailureReason,
			errorUpdateCount: l.errorUpdateCount,
			isFetched: e.isFetched(),
			isFetchedAfterMount: l.dataUpdateCount > s.dataUpdateCount || l.errorUpdateCount > s.errorUpdateCount,
			isFetching: g,
			isRefetching: g && !_,
			isLoadingError: v && !b,
			isPaused: l.fetchStatus === "paused",
			isPlaceholderData: u,
			isRefetchError: v && b,
			isStale: Zs(e, t),
			refetch: this.refetch,
			isEnabled: os(t.enabled, e) !== !1
		};
	}
	updateResult() {
		let e = this.#r, t = this.createResult(this.#t, this.options);
		if (this.#i = this.#t.state, this.#a = this.options, this.#i.data !== void 0 && (this.#l = this.#t), ms(t, e)) return;
		this.#r = t;
		let n = (() => {
			if (!e) return !0;
			let { notifyOnChangeProps: t } = this.options, n = typeof t == "function" ? t() : t;
			if (n === "all" || !n && !this.#p.size || this.options.throwOnError && this.#r.error !== e.error) return !0;
			for (let t of n ?? this.#p) if (this.#r[t] !== e[t]) return !0;
			return !1;
		})();
		Fs.batch(() => {
			n && this.listeners.forEach((e) => {
				e(this.#r);
			}), this.#e.getQueryCache().notify({
				query: this.#t,
				type: "observerResultsUpdated"
			});
		});
	}
	#S() {
		let e = this.#e.getQueryCache().build(this.#e, this.options);
		if (e === this.#t) return;
		let t = this.#t;
		this.#t = e, this.#n = e.state, this.hasListeners() && (t?.removeObserver(this), e.addObserver(this));
	}
	onQueryUpdate() {
		this.updateResult(), this.hasListeners() && this.#y();
	}
};
function qs(e, t) {
	return os(t.enabled, e) !== !1 && e.state.data === void 0 && (e.state.status !== "error" || os(t.retryOnMount, e) !== !1);
}
function Js(e, t) {
	return qs(e, t) || e.state.data !== void 0 && Ys(e, t, t.refetchOnMount);
}
function Ys(e, t, n) {
	if (os(t.enabled, e) !== !1 && os(t.staleTime, e) !== "static") {
		let r = os(n, e);
		return r === "always" || r !== !1 && Zs(e, t);
	}
	return !1;
}
function Xs(e, t, n, r) {
	return (e !== t || os(r.enabled, e) === !1) && (!n.suspense || e.state.status !== "error") && Zs(e, n);
}
function Zs(e, t) {
	return os(t.enabled, e) !== !1 && e.isStaleByTime(os(t.staleTime, e));
}
// ../../node_modules/@tanstack/query-core/build/modern/mutation.js
var Qs = class extends Is {
	#e;
	#t;
	#n;
	#r;
	constructor(e) {
		super(), this.#e = e.client, this.mutationId = e.mutationId, this.#n = e.mutationCache, this.#t = [], this.state = e.state || $s(), this.setOptions(e.options), this.scheduleGc();
	}
	setOptions(e) {
		this.options = e, this.updateGcTime(this.options.gcTime);
	}
	get meta() {
		return this.options.meta;
	}
	addObserver(e) {
		this.#t.includes(e) || (this.#t.push(e), this.clearGcTimeout(), this.#n.notify({
			type: "observerAdded",
			mutation: this,
			observer: e
		}));
	}
	removeObserver(e) {
		this.#t = this.#t.filter((t) => t !== e), this.scheduleGc(), this.#n.notify({
			type: "observerRemoved",
			mutation: this,
			observer: e
		});
	}
	optionalRemove() {
		this.#t.length || (this.state.status === "pending" ? this.scheduleGc() : this.#n.remove(this));
	}
	continue() {
		return this.#r?.continue() ?? (this.state.status === "pending" ? this.execute(this.state.variables) : Promise.resolve());
	}
	async execute(e) {
		let t = () => {
			this.#i({ type: "continue" });
		}, n = {
			client: this.#e,
			meta: this.options.meta,
			mutationKey: this.options.mutationKey
		}, r = this.#r = Vs({
			fn: () => this.options.mutationFn ? this.options.mutationFn(e, n) : Promise.reject(/* @__PURE__ */ Error("No mutationFn found")),
			onFail: (e, t) => {
				this.#i({
					type: "failed",
					failureCount: e,
					error: t
				});
			},
			onPause: () => {
				this.#i({ type: "pause" });
			},
			onContinue: t,
			retry: this.options.retry ?? 0,
			retryDelay: this.options.retryDelay,
			networkMode: this.options.networkMode,
			canRun: () => this.#n.canRun(this)
		}), i = this.state.status === "pending", a = !r.canStart();
		try {
			if (i) t();
			else {
				this.#i({
					type: "pending",
					variables: e,
					isPaused: a
				}), this.#n.config.onMutate && await this.#n.config.onMutate(e, this, n);
				let t = await this.options.onMutate?.(e, n);
				t !== this.state.context && this.#i({
					type: "pending",
					context: t,
					variables: e,
					isPaused: a
				});
			}
			this.state.isPaused && r.canStart() && t();
			let o = await r.start();
			return await this.#n.config.onSuccess?.(o, e, this.state.context, this, n), await this.options.onSuccess?.(o, e, this.state.context, n), await this.#n.config.onSettled?.(o, null, this.state.variables, this.state.context, this, n), await this.options.onSettled?.(o, null, e, this.state.context, n), this.#i({
				type: "success",
				data: o
			}), o;
		} catch (t) {
			try {
				await this.#n.config.onError?.(t, e, this.state.context, this, n);
			} catch (e) {
				Promise.reject(e);
			}
			try {
				await this.options.onError?.(t, e, this.state.context, n);
			} catch (e) {
				Promise.reject(e);
			}
			try {
				await this.#n.config.onSettled?.(void 0, t, this.state.variables, this.state.context, this, n);
			} catch (e) {
				Promise.reject(e);
			}
			try {
				await this.options.onSettled?.(void 0, t, e, this.state.context, n);
			} catch (e) {
				Promise.reject(e);
			}
			throw this.#i({
				type: "error",
				error: t
			}), t;
		} finally {
			this.#r === r && (this.#r = void 0), this.#n.runNext(this);
		}
	}
	#i(e) {
		let t = (t) => {
			switch (e.type) {
				case "failed": return {
					...t,
					failureCount: e.failureCount,
					failureReason: e.error
				};
				case "pause": return {
					...t,
					isPaused: !0
				};
				case "continue": return {
					...t,
					isPaused: !1
				};
				case "pending": return {
					...t,
					context: e.context,
					data: void 0,
					failureCount: 0,
					failureReason: null,
					error: null,
					isPaused: e.isPaused,
					status: "pending",
					variables: e.variables,
					submittedAt: Date.now()
				};
				case "success": return {
					...t,
					data: e.data,
					failureCount: 0,
					failureReason: null,
					error: null,
					status: "success",
					isPaused: !1
				};
				case "error": return {
					...t,
					data: void 0,
					error: e.error,
					failureCount: t.failureCount + 1,
					failureReason: e.error,
					isPaused: !1,
					status: "error"
				};
			}
		};
		this.state = t(this.state), Fs.batch(() => {
			this.#t.forEach((t) => {
				t.onMutationUpdate(e);
			}), this.#n.notify({
				mutation: this,
				type: "updated",
				action: e
			});
		});
	}
};
function $s() {
	return {
		context: void 0,
		data: void 0,
		error: null,
		failureCount: 0,
		failureReason: null,
		isPaused: !1,
		status: "idle",
		variables: void 0,
		submittedAt: 0
	};
}
// ../../node_modules/@tanstack/query-core/build/modern/mutationObserver.js
var ec = class extends Xo {
	#e;
	#t = void 0;
	#n;
	#r;
	constructor(e, t) {
		super(), this.#e = e, this.setOptions(t), this.bindMethods(), this.#i();
	}
	bindMethods() {
		this.mutate = this.mutate.bind(this), this.reset = this.reset.bind(this);
	}
	setOptions(e) {
		let t = this.options;
		this.options = this.#e.defaultMutationOptions(e), ms(this.options, t) || this.#e.getMutationCache().notify({
			type: "observerOptionsUpdated",
			mutation: this.#n,
			observer: this
		}), t?.mutationKey && this.options.mutationKey && us(t.mutationKey) !== us(this.options.mutationKey) ? this.reset() : this.#n?.state.status === "pending" && this.#n.setOptions(this.options);
	}
	onSubscribe() {
		this.listeners.size === 1 && this.#n && (this.#n.addObserver(this), this.#i());
	}
	onUnsubscribe() {
		this.hasListeners() || this.#n?.removeObserver(this);
	}
	onMutationUpdate(e) {
		this.#i(), this.#a(e);
	}
	getCurrentResult() {
		return this.#t;
	}
	reset() {
		this.#n?.removeObserver(this), this.#n = void 0, this.#i(), this.#a();
	}
	mutate(e, t) {
		return this.#r = t, this.#n?.removeObserver(this), this.#n = this.#e.getMutationCache().build(this.#e, this.options), this.#n.addObserver(this), this.#n.execute(e);
	}
	#i() {
		let e = this.#n?.state ?? $s();
		this.#t = {
			...e,
			isPending: e.status === "pending",
			isSuccess: e.status === "success",
			isError: e.status === "error",
			isIdle: e.status === "idle",
			mutate: this.mutate,
			reset: this.reset
		};
	}
	#a(e) {
		Fs.batch(() => {
			let t = this.#r;
			if (t && this.hasListeners()) {
				let n = this.#t.variables, r = this.#t.context, i = {
					client: this.#e,
					meta: this.options.meta,
					mutationKey: this.options.mutationKey
				};
				if (e?.type === "success") {
					try {
						t.onSuccess?.(e.data, n, r, i);
					} catch (e) {
						Promise.reject(e);
					}
					try {
						t.onSettled?.(e.data, null, n, r, i);
					} catch (e) {
						Promise.reject(e);
					}
				} else if (e?.type === "error") {
					try {
						t.onError?.(e.error, n, r, i);
					} catch (e) {
						Promise.reject(e);
					}
					try {
						t.onSettled?.(void 0, e.error, n, r, i);
					} catch (e) {
						Promise.reject(e);
					}
				}
			}
			this.listeners.forEach((e) => {
				e(this.#t);
			});
		});
	}
};
// ../../node_modules/@tanstack/query-core/build/modern/queriesObserver.js
function tc(e, t) {
	let n = new Set(t);
	return e.filter((e) => !n.has(e));
}
var nc = class extends Xo {
	#e;
	#t;
	#n;
	#r;
	#i;
	#a;
	#o;
	#s;
	#c;
	#l = [];
	constructor(e, t, n) {
		super(), this.#e = e, this.#r = n, this.#n = [], this.#i = [], this.#t = [], this.setQueries(t);
	}
	onSubscribe() {
		this.listeners.size === 1 && this.#i.forEach((e) => {
			e.subscribe((t) => {
				this.#m(e, t);
			});
		});
	}
	onUnsubscribe() {
		this.listeners.size || this.destroy();
	}
	destroy() {
		this.listeners = /* @__PURE__ */ new Set(), this.#i.forEach((e) => {
			e.destroy();
		});
	}
	setQueries(e, t) {
		if (this.#n = e, this.#r = t, process.env.NODE_ENV !== "production") {
			let t = e.map((e) => this.#e.defaultQueryOptions(e).queryHash);
			new Set(t).size !== t.length && console.warn("[QueriesObserver]: Duplicate Queries found. This might result in unexpected behavior.");
		}
		Fs.batch(() => {
			let e = this.#i, t = this.#p(this.#n);
			t.forEach((e) => e.observer.setOptions(e.defaultedQueryOptions));
			let n = t.map((e) => e.observer), r = n.map((e) => e.getCurrentResult()), i = e.length !== n.length, a = n.some((t, n) => t !== e[n]), o = i || a, s = o ? !0 : r.some((e, t) => {
				let n = this.#t[t];
				return !n || !ms(e, n);
			});
			(o || s) && (o && (this.#l = t, this.#i = n), this.#t = r, this.hasListeners() && (o && (tc(e, n).forEach((e) => {
				e.destroy();
			}), tc(n, e).forEach((e) => {
				e.subscribe((t) => {
					this.#m(e, t);
				});
			})), this.#h()));
		});
	}
	getCurrentResult() {
		return this.#t;
	}
	getQueries() {
		return this.#i.map((e) => e.getCurrentQuery());
	}
	getObservers() {
		return this.#i;
	}
	getOptimisticResult(e, t) {
		let n = this.#p(e), r = n.map((e) => e.observer.getOptimisticResult(e.defaultedQueryOptions)), i = n.map((e) => e.defaultedQueryOptions.queryHash);
		return [
			r,
			(e) => this.#d(e ?? r, t, i),
			() => this.#u(r, n)
		];
	}
	#u(e, t) {
		let n = /* @__PURE__ */ new Set();
		return t.map((r, i) => {
			let a = e[i];
			return r.defaultedQueryOptions.notifyOnChangeProps ? a : r.observer.trackResult(a, (e) => {
				n.has(e) || (n.add(e), t.forEach((t) => {
					t.observer.trackProp(e);
				}));
			});
		});
	}
	#d(e, t, n) {
		if (t) {
			let r = this.#c, i = n !== void 0 && r !== void 0 && (r.length !== n.length || n.some((e, t) => e !== r[t]));
			return (this.#t !== this.#s || i || t !== this.#o) && (this.#o = t, this.#s = this.#t, n !== void 0 && (this.#c = n), this.#a = ps(this.#a, t(e))), this.#a;
		}
		return e;
	}
	#f() {
		return !this.#r?.combine || this.#i.some((e, t) => e.options.suspense && this.#t[t]?.data === void 0);
	}
	#p(e) {
		let t = /* @__PURE__ */ new Map();
		this.#i.forEach((e) => {
			let n = e.options.queryHash;
			if (!n) return;
			let r = t.get(n);
			r ? r.push(e) : t.set(n, [e]);
		});
		let n = [];
		return e.forEach((e) => {
			let r = this.#e.defaultQueryOptions(e), i = t.get(r.queryHash)?.shift() ?? new Ks(this.#e, r);
			n.push({
				defaultedQueryOptions: r,
				observer: i
			});
		}), n;
	}
	#m(e, t) {
		let n = this.#i.indexOf(e);
		n !== -1 && (this.#t = this.#t.slice(), this.#t[n] = t, this.#h());
	}
	#h() {
		if (this.hasListeners()) {
			let e = this.#f(), t = this.#a, n = e ? t : this.#d(this.#u(this.#t, this.#l), this.#r?.combine);
			(e || t !== n) && Fs.batch(() => {
				this.listeners.forEach((e) => {
					e(this.#t);
				});
			});
		}
	}
}, rc = (e) => typeof e == "string" ? e.length ? [e] : [] : e ?? [], ic = (e) => e?.invalidMessageKeys ?? e?.invalidMessage, ac = "This field is required", oc = "Invalid value", sc = (e, t, n) => {
	let r = rc(e).filter((e) => typeof e == "string" && e.trim().length > 0);
	if (r.length === 0) return t;
	let i = n(r);
	return i.length > 0 ? i : t;
}, cc = (e, t) => {
	if (!e || e.length === 0) return [];
	let n = [];
	for (let r of e) {
		let e = r.pattern;
		if (typeof e == "string" && e.length !== 0) try {
			n.push({
				regex: new RegExp(e),
				message: sc(ic(r), oc, t)
			});
		} catch (t) {
			if (process.env.NODE_ENV !== "production") {
				let n = t instanceof Error ? t.message : String(t);
				console.warn("[Cashier] Invalid validation pattern \"%s\": %s", e, n);
			}
		}
	}
	return n;
}, lc = (e, t, n) => {
	if (!t) return;
	let r = !!t.required?.value, i = !!t.iban?.value, a = sc(ic(t.required), ac, n), o = sc(ic(t.iban), oc, n), s = cc(t.rules, n);
	if (!r && !i && s.length === 0) return;
	if (e == null) return r ? a : void 0;
	let c = null;
	if (typeof e == "string" ? c = e : (typeof e == "number" || typeof e == "boolean") && (c = String(e)), c === null || je(c).length === 0) return r ? a : void 0;
	if (Array.from(c).length > 512) return s[0]?.message ?? oc;
	let l = i ? ee(c) : c;
	for (let e of s) if (!e.regex.test(l)) return e.message;
	if (i && !te(c)) return o;
}, uc = (e) => e === void 0 ? "" : typeof e == "boolean" ? e ? "true" : "false" : e, dc = (e) => e === !0 || e === "true", fc = (e) => Object.entries(e).reduce((e, [t, n]) => (e[t] = uc(n), e), {}), pc = /* @__PURE__ */ new Set(["display", "qrcode"]), mc = "select", hc = (e) => e.type === mc ? e.options?.[0]?.value : void 0, gc = (e, t) => (e ?? []).reduce((e, n) => {
	let r = n.id;
	return !r || n.type && pc.has(n.type) || (e[r] = t[r] ?? n.defaultValue ?? hc(n) ?? ""), e;
}, {}), _c = (e) => e.length > 0 && e.every(({ type: e }) => e !== void 0 && pc.has(e)), vc = (e) => typeof e == "string" ? je(e).length > 0 : e === !0, yc = (e) => e ? typeof e == "string" ? A(e) !== null : Array.isArray(e) ? e.some(yc) : typeof e == "object" && Object.values(e).some(yc) : !1, bc = /* @__PURE__ */ new WeakMap(), xc = (e, t) => {
	process.env.NODE_ENV !== "production" && console.warn("[Cashier] Invalid field override guard pattern \"%s\": %s", e, t);
}, Sc = (e) => {
	let t = bc.get(e);
	if (t) return t;
	let n = Se(e, { onInvalidPattern: xc });
	return bc.set(e, n), n;
}, Cc = (e, t) => {
	let n = e.overrides;
	return !n || n.length === 0 ? e : Xe(e, Sc(n), t);
}, wc = (e, t) => (e ?? []).map((e) => Cc(e, t)), Tc = (e, t) => !e.id || e.hidden || !e.overrides?.length || e.type && pc.has(e.type) ? !1 : Cc(e, t).hidden === !0, Ec = (e, t) => (e ?? []).reduce((e, n) => (Tc(n, t) && n.id && e.add(n.id), e), /* @__PURE__ */ new Set()), Dc = (e, t, n) => {
	let r = /* @__PURE__ */ new Map();
	for (let { fieldId: t, value: i } of e) n.has(t) || r.set(t, i);
	for (let { fieldId: e, value: n } of t) r.set(e, n);
	return Array.from(r, ([e, t]) => ({
		fieldId: e,
		value: t
	}));
}, Oc = (e, t) => (e ?? []).reduce((e, n) => {
	let r = n.id;
	if (!r || !Tc(n, t)) return e;
	let i = n.defaultValue ?? "";
	return uc(t[r]) === i || e.push({
		fieldId: r,
		value: i
	}), e;
}, []), kc = (e, t) => (e ?? []).some((e) => {
	let n = e.id;
	return !n || !Cc(e, t).validation?.required?.value ? !1 : !vc(t[n]);
}), Ac = (e, t, n) => (e ?? []).reduce((e, r) => {
	let i = r.id;
	if (!i) return e;
	let a = lc(t[i], Cc(r, t).validation, n);
	return a && (e[i] = a), e;
}, {}), jc = (e, t) => {
	if (!e) return;
	let n = {};
	return e.required && (n.required = {
		value: e.required.value,
		invalidMessage: t(ic(e.required))
	}), e.rules && (n.rules = e.rules.map((e) => ({
		pattern: e.pattern,
		invalidMessage: t(ic(e))
	}))), e.luhn && (n.luhn = {
		value: e.luhn.value,
		invalidMessage: t(ic(e.luhn))
	}), e.iban && (n.iban = {
		value: e.iban.value,
		invalidMessage: t(ic(e.iban))
	}), e.expiryDate && (n.expiryDate = {
		value: e.expiryDate.value,
		...e.expiryDate.maxFutureYears === void 0 ? {} : { maxFutureYears: e.expiryDate.maxFutureYears },
		invalidMessage: t(ic(e.expiryDate))
	}), n;
}, Mc = (e, t) => {
	if (!e || e.length === 0) return;
	let n = e.reduce((e, n) => {
		let r = n.set?.rule, i = n.set?.required;
		return !r && !i || e.push({
			when: n.when,
			set: {
				...r ? { rule: {
					pattern: r.pattern,
					invalidMessage: t(ic(r))
				} } : {},
				...i ? { required: {
					value: i.value,
					invalidMessage: t(ic(i))
				} } : {}
			}
		}), e;
	}, []);
	return n.length > 0 ? n : void 0;
}, Nc = (e) => {
	if (e === void 0 || e.trim() === "") return null;
	let t = e.trim();
	return /^-?(?:\d+(?:\.\d+)?|\.\d+)$/.test(t) ? t.startsWith("-.") ? t.replace("-.", "-0.") : t.startsWith(".") ? `0${t}` : t : !1;
}, Pc = (e, t = {}) => {
	let n = typeof e == "string" ? e.trim() : "";
	if (!n) return {
		status: "empty",
		isValid: !1
	};
	if (/^(?:\d*\.)$/.test(n)) return {
		status: "incomplete",
		isValid: !1
	};
	if (/^-(?:\d+(?:\.\d+)?|\.\d+)$/.test(n)) return {
		status: "nonPositive",
		isValid: !1,
		amount: n
	};
	if (!/^(?:\d+(?:\.\d+)?|\.\d+)$/.test(n)) return {
		status: "invalid",
		isValid: !1
	};
	let r = n.startsWith(".") ? `0${n}` : n;
	if (P(r, "0") <= 0) return {
		status: "nonPositive",
		isValid: !1,
		amount: r
	};
	let i = t.field;
	if (i && Ac([{
		...i,
		id: "amount"
	}], {
		...t.values,
		amount: r
	}, () => "invalid").amount) return {
		status: "invalid",
		isValid: !1,
		amount: r
	};
	let a = Nc(t.limits?.min), o = Nc(t.limits?.max), s = Nc(t.maxBoundary == null ? void 0 : t.maxBoundary.toLocaleString("en-US", {
		useGrouping: !1,
		maximumFractionDigits: 20
	}));
	if (a === !1 || o === !1 || s === !1) return {
		status: "invalid",
		isValid: !1,
		amount: r
	};
	let c = s !== null && (o === null || P(s, o) < 0) ? "boundary" : "limit", l = [o, s].find((e) => e?.startsWith("-") && P(e.slice(1), "0") > 0);
	if (l) return {
		status: "aboveMax",
		isValid: !1,
		amount: r,
		min: a,
		max: l,
		maxSource: c
	};
	let u = ie(r, {
		min: a?.startsWith("-") ? null : a,
		max: o?.startsWith("-") ? "0" : o,
		maxBoundary: s?.startsWith("-") ? "0" : s
	}), d = {
		amount: r,
		min: u.min,
		max: u.max,
		...s === null ? {} : { maxSource: c }
	};
	return u.isBelowMin ? {
		...d,
		status: "belowMin",
		isValid: !1
	} : u.isAboveMax ? {
		...d,
		status: "aboveMax",
		isValid: !1
	} : {
		...d,
		status: "valid",
		isValid: !0
	};
}, Fc = (e) => {
	switch (e.status) {
		case "empty": return "error.amount_required";
		case "incomplete":
		case "invalid": return "error.amount_invalid";
		case "nonPositive": return "error.amount_must_be_positive";
		case "belowMin": return "error.amount_below_limit";
		case "aboveMax": return "error.amount_above_limit";
		case "gap": return e.ranges?.length === 0 ? "error.amount_no_supported_range" : "error.amount_unsupported_ranges";
		default: return;
	}
}, Ic = () => {
	let e = 0, t, n = Object.freeze({
		revision: 0,
		phase: "idle",
		active: !0
	}), r = /* @__PURE__ */ new Set(), i = (e, t = n.active) => {
		n = Object.freeze({
			...e,
			revision: n.revision + 1,
			active: t
		});
		for (let e of [...r]) try {
			let t = e();
			t && Promise.resolve(t).catch(() => void 0);
		} catch {}
	}, a = (e) => n.active && (n.phase === "creating" || n.phase === "acknowledged") && t?.attempt === e && !e.signal.aborted, o = (e, r = n.active) => {
		let a = t;
		t = void 0, i(e, r), a?.abort.abort();
	};
	return Object.freeze({
		getSnapshot: () => n,
		subscribe: (e) => n.phase === "destroyed" ? () => void 0 : (r.add(e), () => {
			r.delete(e);
		}),
		begin: (r = {}) => {
			if (!n.active || n.phase === "destroyed" || n.phase === "creating" || n.phase === "acknowledged" || n.phase === "unknown" && !r.allowUnknownRetry) throw Error("error.payment_processing_failed");
			let a = new AbortController(), o = Object.freeze({
				sequence: ++e,
				signal: a.signal
			});
			return t = {
				attempt: o,
				abort: a
			}, i({ phase: "creating" }), o;
		},
		accepts: a,
		confirm: (e, t) => {
			if (!a(e) || n.phase !== "creating") return !1;
			if (typeof t != "string" || !t.trim()) throw Error("error.payment_id_missing");
			return i({
				phase: "acknowledged",
				paymentId: t.trim()
			}), a(e);
		},
		fail: (e, r) => {
			a(e) && n.phase === "creating" && (t = void 0, i({ phase: r === "rejected" ? "idle" : "unknown" }));
		},
		cancel: () => {
			n.phase === "creating" && o({ phase: "unknown" });
		},
		acknowledge: () => {
			n.phase !== "destroyed" && n.phase !== "idle" && o({ phase: "idle" });
		},
		resetScope: () => {
			n.phase !== "destroyed" && o({ phase: "idle" });
		},
		activate: () => {
			n.phase !== "destroyed" && !n.active && i(n, !0);
		},
		deactivate: () => {
			n.phase !== "destroyed" && n.active && o(n.phase === "creating" ? { phase: "unknown" } : n, !1);
		},
		destroy: () => {
			n.phase !== "destroyed" && (o({ phase: "destroyed" }, !1), r.clear());
		}
	});
}, Lc = (e, t, n = "accounts-first") => {
	let r = /* @__PURE__ */ new Map();
	for (let t of e) {
		let e = r.get(t.sectionId) ?? [];
		e.push(t), r.set(t.sectionId, e);
	}
	let i = [.../* @__PURE__ */ new Set([...t.map((e) => e.id), ...e.flatMap((e) => e.sectionId === void 0 ? [] : [e.sectionId])])].filter((e) => r.has(e)), a = i.length > 0, o = [...i];
	r.has(void 0) && o.push(void 0);
	let s = new Map(t.map((e) => [e.id, e])), c = o.map((e) => {
		let t = r.get(e) ?? [], i = n === "as-provided" ? t : [
			...t.filter((e) => e.accountRef && !e.unavailableReason),
			...t.filter((e) => e.accountRef && e.unavailableReason),
			...t.filter((e) => !e.accountRef)
		];
		return {
			id: e === void 0 ? "unsectioned" : `section:${e}`,
			kind: e === void 0 ? "unsectioned" : "section",
			...e === void 0 ? {} : { sectionId: e },
			nameKey: e === void 0 ? "payment.sections.other" : s.get(e)?.nameKey || `payment_section.${e}`,
			paymentTypeIds: i.map((e) => e.id)
		};
	});
	return {
		paymentTypeIds: n === "as-provided" ? e.map((e) => e.id) : c.flatMap((e) => e.paymentTypeIds),
		groups: c,
		hasNamedSections: a
	};
}, Rc = (e) => {
	let t = 2166136261;
	for (let n = 0; n < e.length; n++) t = Math.imul(t ^ e.charCodeAt(n), 16777619);
	return (t >>> 0).toString(36);
}, zc = 0, Bc = () => {
	let e = (++zc).toString(36), t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Set(), i = 0;
	return {
		reconcile: (a) => {
			let o = a.map((e) => JSON.stringify([e.key, e.sectionId ?? null])), s = a.map((e) => e.variantKey ?? e.legacyId), c = o.map((e, t) => JSON.stringify([e, s[t]])), l = /* @__PURE__ */ new Map(), u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Map();
			for (let e = 0; e < a.length; e++) {
				let t = c[e];
				l.set(t, (l.get(t) ?? 0) + 1), u.set(o[e], (u.get(o[e]) ?? 0) + 1);
				let n = a[e].legacyId;
				d.set(n, (d.get(n) ?? 0) + 1);
			}
			let f = /* @__PURE__ */ new Map(), p = /* @__PURE__ */ new Map();
			for (let [e, n] of t) for (let t of n) {
				let i = JSON.stringify([e, t.variant]), a = f.get(i) ?? [];
				a.push(t.id), f.set(i, a), ((l.get(i) ?? 0) > 1 || n.length === 1 && (u.get(e) ?? 0) > 1 && !l.has(i)) && r.add(t.id);
			}
			let m = a.map((a, m) => {
				let h = o[m], g = c[m], _ = f.get(g), v = t.get(h), y;
				if (l.get(g) === 1 && _?.length === 1 ? y = _[0] : u.get(h) === 1 && v?.length === 1 && (y = v[0].id), !y) {
					let t = d.get(a.legacyId) === 1 ? a.legacyId : `${a.legacyId}_s_${Rc(g)}`;
					y = l.get(g) === 1 && !n.has(t) ? t : `${a.legacyId}_i_${e}_${(++i).toString(36)}`, n.add(y);
				}
				(l.get(g) ?? 0) > 1 && r.add(y);
				let b = p.get(h) ?? [];
				return b.push({
					id: y,
					variant: s[m]
				}), p.set(h, b), y;
			});
			return t = p, m;
		},
		isAmbiguous: (e) => r.has(e)
	};
}, Vc = "select", Hc = (e) => typeof e == "string" ? e : typeof e == "boolean" ? String(e) : "", Uc = (e, t) => !e || e.length === 0 || e.includes(t), Wc = (e, t) => {
	let n = e.dependsOn;
	if (!n) return { visible: !0 };
	let r = Hc(t[n]);
	if (e.type === Vc) {
		let n = (e.options ?? []).filter((e) => Uc(e.when, r));
		if (n.length === 0) return {
			visible: !1,
			options: n,
			forcedValue: ""
		};
		if (n.length === 1) return {
			visible: !1,
			options: n,
			forcedValue: n[0].value
		};
		let i = Hc(t[e.id ?? ""]);
		return {
			visible: !0,
			options: n,
			forcedValue: n.some((e) => e.value === i) ? void 0 : ""
		};
	}
	let i = (e.dependsOnValues ?? []).includes(r);
	return {
		visible: i,
		forcedValue: i ? void 0 : ""
	};
}, Gc = (e, t) => (e ?? []).reduce((e, n) => {
	let r = n.id;
	if (!r || !n.dependsOn) return e;
	let { forcedValue: i } = Wc(n, t);
	return i === void 0 || Hc(t[r]) === i || e.push({
		fieldId: r,
		value: i
	}), e;
}, []), Kc = (e, t) => (e ?? []).filter((e) => !e.dependsOn || Wc(e, t).visible), qc = (e) => typeof e == "string" ? e : typeof e == "boolean" ? String(e) : "", Jc = (e, t) => {
	let n = e.variantKeyFields, r = e.variants;
	if (!n?.length || !r?.length) return;
	let i = n.map((e) => qc(t[e]));
	if (!i.some((e) => e === "")) return r.find((e) => e.match.length === i.length && e.match.every((e, t) => e === i[t]));
}, Yc = (e, t) => {
	if (!e.variantKeyFields?.length) return e;
	let n = Jc(e, t);
	return {
		...e,
		defaultValue: n?.defaultValue ?? e.defaultValue,
		notification: n?.notification ?? e.notification
	};
}, Xc = (e, t) => (e ?? []).map((e) => Yc(e, t)), Zc = (e) => !(!e || e.type !== "googlepay" && !Object.hasOwn(e, "wallet")), Qc = Symbol("cashier.provider-action-boundary"), $c = (e, t) => {
	let n = rl({ redirect: t });
	return (n.kind === "invalid" || n.kind === "deferred") && Object.defineProperty(e, Qc, { value: n }), e;
}, el = (e) => {
	try {
		return JSON.parse(decodeURIComponent(e));
	} catch {
		return;
	}
}, tl = (e) => typeof e == "object" && !!e && !Array.isArray(e), nl = (e) => {
	if (typeof e != "string" || !e.trim()) return !1;
	try {
		let t = new URL(e);
		return ["http:", "https:"].includes(t.protocol) && !t.username && !t.password;
	} catch {
		return !1;
	}
}, rl = (e) => {
	if (!tl(e)) return { kind: "none" };
	if (e.redirect === void 0 || e.redirect === null) return e.form ? {
		kind: "deferred",
		capability: "provider-form"
	} : { kind: "none" };
	let t = e.redirect;
	if (!tl(t)) return { kind: "invalid" };
	let n = t[Qc];
	if (n) return n;
	let r = t.type ?? "iframe", i = t.method ?? "GET";
	if (typeof r != "string" || ![
		"iframe",
		"window",
		"hidden_iframe",
		"script"
	].includes(r) || typeof i != "string" || !["GET", "POST"].includes(i) || !nl(t.url) || t.actionId !== void 0 && (typeof t.actionId != "string" || !t.actionId.trim()) || t.scriptId !== void 0 && typeof t.scriptId != "string") return { kind: "invalid" };
	let a = typeof t.actionId == "string" ? { identity: JSON.stringify(["action", t.actionId]) } : {};
	if (r === "script" || t.scriptId) return {
		kind: "deferred",
		capability: "provider-script",
		...a
	};
	if (t.timeout !== void 0) return {
		kind: "deferred",
		capability: "timed-browser-action",
		...a
	};
	if (r === "hidden_iframe") return {
		kind: "deferred",
		capability: "hidden-iframe",
		...a
	};
	let o = typeof t.data == "string" ? el(t.data) : t.data ?? {};
	return !tl(o) || Object.values(o).some((e) => typeof e != "string") || t.userFlowDoneUrl !== void 0 && !nl(t.userFlowDoneUrl) ? { kind: "invalid" } : {
		kind: "redirect",
		presentation: r,
		method: i,
		url: t.url,
		data: Object.freeze({ ...o }),
		...typeof t.userFlowDoneUrl == "string" ? { userFlowDoneUrl: t.userFlowDoneUrl } : {},
		identity: t.actionId ? JSON.stringify(["action", t.actionId]) : JSON.stringify([
			"legacy",
			r,
			i,
			t.url,
			Object.keys(o).sort().map((e) => [e, o[e]])
		])
	};
}, il = Symbol.for("paycontrol.cashier.provider-window.v1"), al = () => {
	let e = globalThis, t = e[il];
	if (t) {
		if (typeof t != "object" || !("version" in t) || t.version !== 1 || !("closedOwners" in t) || !(t.closedOwners instanceof Set) || !("owner" in t) || t.owner !== null && typeof t.owner != "string" || !("handle" in t) || t.handle !== null && (typeof t.handle != "object" || !("close" in t.handle) || typeof t.handle.close != "function")) throw Error("Incompatible Cashier provider window broker");
		return t;
	}
	let n = {
		version: 1,
		handle: null,
		owner: null,
		closedOwners: /* @__PURE__ */ new Set()
	};
	return Object.defineProperty(e, il, { value: n }), n;
}, ol = (e) => typeof e == "string" ? e : void 0, sl = (e, t) => {
	if (e) {
		if (typeof e == "string") return e;
		try {
			return encodeURIComponent(JSON.stringify(e));
		} catch (e) {
			g.error(t, "[Cashier] Failed to encode redirect payload", e);
			return;
		}
	}
}, cl = (e) => e === "POST" ? "POST" : "GET", ll = (e) => typeof e == "string" ? e : "iframe", ul = (e, t) => {
	if (e) try {
		let t = JSON.parse(decodeURIComponent(e));
		return !t || typeof t != "object" || Array.isArray(t) ? void 0 : Object.entries(t).reduce((e, [t, n]) => (n == null || (e[t] = typeof n == "string" ? n : JSON.stringify(n)), e), {});
	} catch (e) {
		g.error(t, "[Cashier] Failed to decode redirect payload", e);
		return;
	}
}, dl = (e) => {
	let t = typeof e == "string" ? ul(e) : e;
	return t ? JSON.stringify(Object.keys(t).sort().map((e) => [e, t[e]])) : typeof e == "string" ? e : "";
}, fl = /* @__PURE__ */ e({
	PROVIDER_POPUP_BLOCKED_TOAST_ID: () => ml,
	PROVIDER_WINDOW_DETACHED_OPEN_GRACE_MS: () => 500,
	PROVIDER_WINDOW_FEATURES: () => "",
	PROVIDER_WINDOW_TARGET: () => pl,
	buildProviderWindowStepKey: () => Ol,
	canOpenProviderWindow: () => El,
	closeProviderWindowHandle: () => Tl,
	consumeProviderWindowClosure: () => wl,
	createProviderWindowScope: () => Ml,
	focusProviderWindow: () => yl,
	getProviderWindowHandle: () => Sl,
	getProviderWindowOwnership: () => Cl,
	isProviderWindowHandleUsable: () => vl,
	openOrReuseProviderWindow: () => jl,
	openProviderPopupWindow: () => bl,
	releaseProviderWindowOwnership: () => Dl,
	setProviderWindowHandle: () => _l,
	trackProviderWindowClose: () => xl
}), pl = "cashier-provider-window", ml = "cashier-provider-popup-blocked", hl = 500, gl = () => {
	let e = al();
	e.handle && !vl(e.handle) && (e.owner !== null && e.closedOwners.add(e.owner), e.handle = null, e.owner = null);
}, _l = (e, t) => {
	gl();
	let n = al();
	n.handle = e, n.owner = e ? t ?? null : null;
}, vl = (e) => {
	if (!e) return !1;
	try {
		return !e.closed;
	} catch {
		return !0;
	}
}, yl = (e) => {
	typeof e.focus == "function" && e.focus();
}, bl = ({ ownerWindow: e, url: t, target: n, features: r }) => {
	let i;
	try {
		i = e.open("about:blank", n, r);
	} catch {
		return null;
	}
	if (!vl(i)) return null;
	try {
		i.opener = null;
	} catch {
		try {
			i.close();
		} catch {}
		return null;
	}
	try {
		i.location.href = t;
	} catch {
		try {
			i.close();
		} catch {}
		return null;
	}
	return yl(i), i;
}, xl = ({ ownerWindow: e, popupWindow: t, onClosed: n, pollIntervalMs: r = hl }) => {
	let i = !0, a = null, o = () => {
		i && (i = !1, a !== null && (e.clearInterval(a), a = null), e.removeEventListener("focus", c));
	}, s = () => {
		try {
			return t.closed;
		} catch {
			return !1;
		}
	};
	function c() {
		i && s() && (o(), n());
	}
	return a = e.setInterval(c, r), e.addEventListener("focus", c), c(), o;
}, Sl = () => (gl(), al().handle), Cl = (e) => (gl(), al().handle ? al().owner === e ? "owned" : "foreign" : "none"), wl = (e) => (gl(), al().closedOwners.delete(e)), Tl = (e) => {
	let t = al();
	if (gl(), e === void 0 && t.closedOwners.clear(), t.handle && (e === void 0 || t.owner === null || t.owner === e)) try {
		t.handle.close();
	} finally {
		t.handle = null, t.owner = null;
	}
}, El = () => !(typeof window > "u" || typeof window.open != "function" || typeof navigator < "u" && navigator.userAgent.includes("jsdom")), Dl = (e) => {
	if (!e) return;
	gl();
	let t = al();
	t.owner === e && (t.handle = null, t.owner = null), t.closedOwners.delete(e);
}, Ol = ({ scopeId: e, paymentId: t, redirectType: n, redirectMethod: r, redirectUrl: i, redirectData: a, redirectScriptId: o }) => i ? [
	...e ? [e] : [],
	t ?? "",
	n ?? "",
	r ?? "",
	i,
	dl(a),
	o ?? ""
].join("|") : null, kl = () => typeof document > "u" ? !1 : document.visibilityState === "hidden" || typeof document.hasFocus == "function" && !document.hasFocus(), Al = async (e) => e?.aborted || typeof window > "u" ? !1 : kl() ? !0 : await new Promise((t) => {
	let n = !1, r = (r) => {
		n || (n = !0, window.clearTimeout(c), e?.removeEventListener("abort", i), window.removeEventListener("blur", a), window.removeEventListener("pagehide", o), document.removeEventListener("visibilitychange", s), t(r));
	}, i = () => {
		r(!1);
	}, a = () => {
		r(!0);
	}, o = () => {
		r(!0);
	}, s = () => {
		document.visibilityState === "hidden" && r(!0);
	}, c = window.setTimeout(() => {
		r(kl());
	}, 500);
	e?.addEventListener("abort", i, { once: !0 }), window.addEventListener("blur", a), window.addEventListener("pagehide", o), document.addEventListener("visibilitychange", s), kl() && r(!0);
}), jl = (e) => {
	let { source: t, signal: n, open: r, onReuse: i, onOpened: a, onBlocked: o, canReuse: s, canOpen: c, setHandle: l, allowManualDetachedOpen: u, onDetachedOpened: d } = e;
	if (n?.aborted) return Promise.resolve(null);
	let f = Sl, p = l ?? _l, m = f();
	if (m) {
		if (!s || s(m)) return p(m), i?.(m), yl(m), Promise.resolve(m);
		Tl();
	}
	if (!(c ?? El)()) return o(t), Promise.resolve(null);
	let h = null;
	try {
		h = r();
	} catch {
		return o(t), Promise.resolve(null);
	}
	return vl(h) ? (p(h), a?.(h), yl(h), Promise.resolve(h)) : u && t === "manual" ? Al(n).then((e) => n?.aborted ? null : e ? (d?.(), null) : (o(t), null)) : (o(t), Promise.resolve(null));
}, Ml = (e) => {
	let t = (t) => JSON.stringify([e, t]);
	return Object.freeze({
		instanceId: e,
		setProviderWindowHandle: (e, n) => {
			_l(e, n ? t(n) : null);
		},
		getProviderWindowOwnership: (e) => Cl(t(e)),
		transferProviderWindowOwnership: (e, n) => {
			gl();
			let r = al(), i = t(e);
			return !r.handle || r.owner !== i ? !1 : (r.owner = t(n), r.closedOwners.delete(i), !0);
		},
		consumeProviderWindowClosure: (e) => wl(t(e)),
		releaseProviderWindowOwnership: (e) => {
			e && Dl(t(e));
		},
		closeProviderWindowHandle: (e) => {
			if (e) {
				let n = t(e);
				Tl(n), al().closedOwners.delete(n);
			}
		}
	});
}, Nl = ({ callback: e, callbackName: t, debug: n, payload: r }) => {
	if (!e) return;
	let i = () => {
		g.warn(n, `[Cashier] ${t} callback failed.`);
	};
	try {
		let t = e(r);
		Promise.resolve(t).catch(i);
	} catch {
		i();
	}
}, Pl = "card", Fl = "••••", Il = "pt_", Ll = Symbol("cashier-payment-type-row-id"), Rl = /* @__PURE__ */ new WeakMap(), zl = (e) => {
	Rl.delete(e);
}, Bl = "account.unavailable", Vl = "account.unavailable.status_label", Hl = "account.unavailable.description", Ul = (e) => {
	if (e) {
		if (typeof e == "string") return { default: e };
		if (typeof e == "object" && !Array.isArray(e)) {
			let t = Object.entries(e).filter((e) => typeof e[1] == "string" && e[1].length > 0).map(([e, t]) => [e.trim().toLowerCase(), t]).filter(([e]) => e.length > 0);
			if (t.length === 0) return;
			let n = {};
			for (let [e, r] of t) n[e] || (n[e] = r);
			return n;
		}
	}
}, Wl = (e) => Ul(e.logo), Gl = (e) => {
	let t = e.replace(h, "");
	if (!t) return null;
	let n = t.slice(-4);
	return n.length > 0 ? n : null;
}, Kl = (e, t, n) => {
	let r = A(e);
	if (!r) return [];
	let i = `payment_type.${r}`, a = A(t);
	if (!a) return [i];
	let o = `${i}.${a}`, s = A(n);
	return s ? [
		`${o}.${s}`,
		o,
		i
	] : [o, i];
}, ql = (e) => {
	if (A(e.type)?.toLowerCase() !== Pl || !A(e.accountId)) return null;
	let t = A(e.name);
	if (!t) return null;
	let n = Gl(t);
	return n ? `${Fl}${n}` : null;
}, Jl = (e) => {
	let t = 2166136261, n = 522970236;
	for (let r = 0; r < e.length; r += 1) {
		let i = e.charCodeAt(r);
		t ^= i, t = Math.imul(t, 16777619), n ^= i, n = Math.imul(n, 2246822507);
	}
	return [t >>> 0, n >>> 0].map((e) => e.toString(36)).join("");
}, Yl = (e) => A(e) ?? "", Xl = (e) => {
	let t = e[Ll];
	if (t) return t;
	let n = [
		Yl(e.accountId),
		Yl(e.name),
		Yl(e.type),
		Yl(e.method),
		Yl(e.service)
	];
	return `${Il}${Jl(JSON.stringify(n))}`;
}, Zl = (e) => A(e?.unavailableReason) !== null, Ql = (e) => ({
	...structuredClone(e),
	[Ll]: Xl(e)
}), $l = (e, t) => {
	if (!t.accountId) return null;
	let n = Yl(t.type).toLowerCase(), r = Yl(t.method).toLowerCase(), i = Yl(t.service).toLowerCase(), a = e.filter((e) => !e.accountId && !Zl(e) && Yl(e.type).toLowerCase() === n && Yl(e.method).toLowerCase() === r && Yl(e.service).toLowerCase() === i), o = a.filter((e) => e.section === t.section);
	return o.length === 1 ? o[0] : a.length === 1 ? a[0] : null;
}, eu = (e) => e?.map((e) => ({
	...e,
	logo: Wl(e)
})) ?? [], tu = (e, t) => e.filter((e) => !Zc(e) || t === "payin" && e.method === "payin"), nu = async (e, t) => {
	let { extra: n, ...r } = e, { data: i, error: a } = n && Object.keys(n).length > 0 ? await Po({
		body: {
			...r,
			extra: n
		},
		cache: "no-store",
		throwOnError: !1,
		client: t.client,
		signal: t.signal
	}) : await No({
		query: r,
		cache: "no-store",
		throwOnError: !1,
		client: t.client,
		signal: t.signal
	});
	if (t.signal?.aborted || a || t.requireData && (!i || !Array.isArray(i.paymentTypes))) throw Error();
	let o = tu(eu(i?.paymentTypes), e.method), s = JSON.stringify([
		e.merchantId,
		e.method,
		e.userId,
		e.sessionId
	]), c = Rl.get(t.client) ?? /* @__PURE__ */ new Map(), l = c.get(s) ?? Bc();
	c.set(s, l), Rl.set(t.client, c);
	let u = l.reconcile(o.map((e) => ({
		key: JSON.stringify([
			e.accountId ?? "",
			e.type,
			e.method,
			e.service ?? ""
		]),
		variantKey: Yl(e.name),
		legacyId: Xl(e),
		sectionId: e.section || void 0
	})));
	return {
		paymentTypes: o.map((e, t) => ({
			...e,
			[Ll]: u[t]
		})),
		sections: i?.sections,
		collectors: i?.collectors,
		currency: i?.currency,
		pciTenantId: i?.pciTenantId,
		cashierConfig: t.fetchConfig ? ma(i?.assets, t.debug) : void 0
	};
}, ru = (e) => !e || typeof e != "string" ? null : A(e)?.toLowerCase() ?? null, iu = (e, t) => {
	let n = e[t];
	return typeof n == "string" ? ru(n) : null;
}, au = (e, t, n) => iu(e, t) === n, ou = (e) => {
	let t = e.split(".").map((e) => e.trim()).filter((e) => e.length > 0);
	return t[0] === "payment_type" ? t.slice(1) : t;
}, su = (e, t) => e.find((e) => t.every(([t, n]) => au(e, t, n))) ?? null, cu = (e, t) => {
	let n = ou(t);
	if (n.length === 1) {
		let [t] = n;
		return t ? su(e, [["type", t]]) ?? su(e, [["service", t]]) : null;
	}
	if (n.length === 2) {
		let [t, r] = n;
		return !t || !r ? null : su(e, [["type", t], ["method", r]]) ?? su(e, [["type", t], ["service", r]]) ?? su(e, [["service", t], ["method", r]]);
	}
	if (n.length === 3) {
		let [t, r, i] = n;
		return !t || !r || !i ? null : su(e, [
			["type", t],
			["service", r],
			["method", i]
		]) ?? su(e, [
			["type", t],
			["method", r],
			["service", i]
		]);
	}
	return null;
}, lu = (e, t) => {
	if (t?.trim().toLowerCase().startsWith(Il)) return e.find((e) => Xl(e) === t) ?? null;
	let n = ru(t);
	if (!n) return null;
	let r = e.find((e) => Xl(e) === n) ?? null;
	if (r) return r;
	let i = (t) => su(e, [[t, n]]);
	return i("accountId") ?? i("name") ?? cu(e, n);
}, uu = (e, t) => {
	let n = lu(e, t);
	return n && !Zl(n) ? n : null;
}, du = (e) => ({
	id: Xl(e),
	sectionId: e.section || void 0,
	accountRef: A(e.accountId) ?? void 0,
	unavailableReason: A(e.unavailableReason) ?? void 0
}), fu = (e, t, n = "accounts-first") => {
	let r = Lc(e.map(du), t ?? [], n), i = new Map(e.map((e) => [Xl(e), e]));
	return {
		paymentTypes: r.paymentTypeIds.flatMap((e) => {
			let t = i.get(e);
			return t ? [t] : [];
		}),
		groups: r.hasNamedSections ? r.groups : void 0
	};
}, pu = (e, t, n) => Rl.get(e)?.get(JSON.stringify([
	t.merchantId,
	t.method,
	t.userId,
	t.sessionId
]))?.isAmbiguous(n) ?? !1, mu = ({ merchantId: e, method: t, userId: n, sessionId: r, currency: i, fetchConfig: a, extraAttributes: o }) => [
	"payment-types",
	e,
	t,
	n,
	r,
	i,
	a,
	o
], hu = (e, t) => ({
	queryKey: mu(e),
	queryFn: ({ signal: n }) => nu({
		merchantId: e.merchantId,
		method: e.method,
		userId: e.userId,
		sessionId: e.sessionId,
		currency: e.currency,
		extra: e.extraAttributes
	}, {
		client: t,
		debug: e.debug,
		fetchConfig: e.fetchConfig,
		signal: n,
		requireData: e.requireData
	}),
	enabled: !!(e.merchantId && e.userId && e.sessionId),
	structuralSharing: !1,
	retry: !1,
	refetchOnMount: !1,
	retryOnMount: !1,
	staleTime: 3e5,
	gcTime: 18e5
}), gu = async (e, t, n) => await e.query({
	...hu(t, n),
	staleTime: "static"
}), _u = {}.hasOwnProperty;
function vu(e, t) {
	let n = t || {};
	function r(t, ...n) {
		let i = r.invalid, a = r.handlers;
		if (t && _u.call(t, e)) {
			let n = String(t[e]);
			i = _u.call(a, n) ? a[n] : r.unknown;
		}
		if (i) return i.call(this, t, ...n);
	}
	return r.handlers = n.handlers || {}, r.invalid = n.invalid, r.unknown = n.unknown, r;
}
// ../../node_modules/mdast-util-to-markdown/lib/configure.js
var yu = {}.hasOwnProperty;
function bu(e, t) {
	let n = -1, r;
	if (t.extensions) for (; ++n < t.extensions.length;) bu(e, t.extensions[n]);
	for (r in t) if (yu.call(t, r)) switch (r) {
		case "extensions": break;
		/* c8 ignore next 4 */
		case "unsafe":
			xu(e[r], t[r]);
			break;
		case "join":
			xu(e[r], t[r]);
			break;
		case "handlers":
			Su(e[r], t[r]);
			break;
		default: e.options[r] = t[r];
	}
	return e;
}
function xu(e, t) {
	t && e.push(...t);
}
function Su(e, t) {
	t && Object.assign(e, t);
}
// ../../node_modules/mdast-util-to-markdown/lib/join.js
var Cu = [wu];
function wu(e, t, n, r) {
	if (t.type === "code" && Vt(t, r) && (e.type === "list" || e.type === t.type && Vt(e, r))) return !1;
	if ("spread" in n && typeof n.spread == "boolean") return e.type === "paragraph" && (e.type === t.type || t.type === "definition" || t.type === "heading" && Wt(t, r)) ? void 0 : +!!n.spread;
}
// ../../node_modules/mdast-util-to-markdown/lib/unsafe.js
var Tu = [
	"autolink",
	"destinationLiteral",
	"destinationRaw",
	"reference",
	"titleQuote",
	"titleApostrophe"
], Eu = [
	{
		character: "	",
		after: "[\\r\\n]",
		inConstruct: "phrasing"
	},
	{
		character: "	",
		before: "[\\r\\n]",
		inConstruct: "phrasing"
	},
	{
		character: "	",
		inConstruct: ["codeFencedLangGraveAccent", "codeFencedLangTilde"]
	},
	{
		character: "\r",
		inConstruct: [
			"codeFencedLangGraveAccent",
			"codeFencedLangTilde",
			"codeFencedMetaGraveAccent",
			"codeFencedMetaTilde",
			"destinationLiteral",
			"headingAtx"
		]
	},
	{
		character: "\n",
		inConstruct: [
			"codeFencedLangGraveAccent",
			"codeFencedLangTilde",
			"codeFencedMetaGraveAccent",
			"codeFencedMetaTilde",
			"destinationLiteral",
			"headingAtx"
		]
	},
	{
		character: " ",
		after: "[\\r\\n]",
		inConstruct: "phrasing"
	},
	{
		character: " ",
		before: "[\\r\\n]",
		inConstruct: "phrasing"
	},
	{
		character: " ",
		inConstruct: ["codeFencedLangGraveAccent", "codeFencedLangTilde"]
	},
	{
		character: "!",
		after: "\\[",
		inConstruct: "phrasing",
		notInConstruct: Tu
	},
	{
		character: "\"",
		inConstruct: "titleQuote"
	},
	{
		atBreak: !0,
		character: "#"
	},
	{
		character: "#",
		inConstruct: "headingAtx",
		after: "(?:[\r\n]|$)"
	},
	{
		character: "&",
		after: "[#A-Za-z]",
		inConstruct: "phrasing"
	},
	{
		character: "'",
		inConstruct: "titleApostrophe"
	},
	{
		character: "(",
		inConstruct: "destinationRaw"
	},
	{
		before: "\\]",
		character: "(",
		inConstruct: "phrasing",
		notInConstruct: Tu
	},
	{
		atBreak: !0,
		before: "\\d+",
		character: ")"
	},
	{
		character: ")",
		inConstruct: "destinationRaw"
	},
	{
		atBreak: !0,
		character: "*",
		after: "(?:[ 	\r\n*])"
	},
	{
		character: "*",
		inConstruct: "phrasing",
		notInConstruct: Tu
	},
	{
		atBreak: !0,
		character: "+",
		after: "(?:[ 	\r\n])"
	},
	{
		atBreak: !0,
		character: "-",
		after: "(?:[ 	\r\n-])"
	},
	{
		atBreak: !0,
		before: "\\d+",
		character: ".",
		after: "(?:[ 	\r\n]|$)"
	},
	{
		atBreak: !0,
		character: "<",
		after: "[!/?A-Za-z]"
	},
	{
		character: "<",
		after: "[!/?A-Za-z]",
		inConstruct: "phrasing",
		notInConstruct: Tu
	},
	{
		character: "<",
		inConstruct: "destinationLiteral"
	},
	{
		atBreak: !0,
		character: "="
	},
	{
		atBreak: !0,
		character: ">"
	},
	{
		character: ">",
		inConstruct: "destinationLiteral"
	},
	{
		atBreak: !0,
		character: "["
	},
	{
		character: "[",
		inConstruct: "phrasing",
		notInConstruct: Tu
	},
	{
		character: "[",
		inConstruct: ["label", "reference"]
	},
	{
		character: "\\",
		after: "[\\r\\n]",
		inConstruct: "phrasing"
	},
	{
		character: "]",
		inConstruct: ["label", "reference"]
	},
	{
		atBreak: !0,
		character: "_"
	},
	{
		character: "_",
		inConstruct: "phrasing",
		notInConstruct: Tu
	},
	{
		atBreak: !0,
		character: "`"
	},
	{
		character: "`",
		inConstruct: ["codeFencedLangGraveAccent", "codeFencedMetaGraveAccent"]
	},
	{
		character: "`",
		inConstruct: "phrasing",
		notInConstruct: Tu
	},
	{
		atBreak: !0,
		character: "~"
	}
];
// ../../node_modules/mdast-util-to-markdown/lib/util/association.js
function Du(e) {
	return e.label || !e.identifier ? e.label || "" : Bt(e.identifier);
}
// ../../node_modules/mdast-util-to-markdown/lib/util/compile-pattern.js
function Ou(e) {
	if (!e._compiled) {
		let t = (e.atBreak ? "[\\r\\n][\\t ]*" : "") + (e.before ? "(?:" + e.before + ")" : "");
		e._compiled = RegExp((t ? "(" + t + ")" : "") + (/[|\\{}()[\]^$+*?.-]/.test(e.character) ? "\\" : "") + e.character + (e.after ? "(?:" + e.after + ")" : ""), "g");
	}
	return e._compiled;
}
// ../../node_modules/mdast-util-to-markdown/lib/util/container-phrasing.js
function ku(e, t, n) {
	let r = t.indexStack, i = e.children || [], a = [], o = -1, s = n.before, c;
	r.push(-1);
	let l = t.createTracker(n);
	for (; ++o < i.length;) {
		let u = i[o], d;
		if (r[r.length - 1] = o, o + 1 < i.length) {
			let n = t.handle.handlers[i[o + 1].type];
			n && n.peek && (n = n.peek), d = n ? n(i[o + 1], e, t, {
				before: "",
				after: "",
				...l.current()
			}).charAt(0) : "";
		} else d = n.after;
		a.length > 0 && (s === "\r" || s === "\n") && u.type === "html" && (a[a.length - 1] = a[a.length - 1].replace(/(\r?\n|\r)$/, " "), s = " ", l = t.createTracker(n), l.move(a.join("")));
		let f = t.handle(u, e, t, {
			...l.current(),
			after: d,
			before: s
		});
		c && c === f.slice(0, 1) && (f = Rt(c.charCodeAt(0)) + f.slice(1));
		let p = t.attentionEncodeSurroundingInfo;
		t.attentionEncodeSurroundingInfo = void 0, c = void 0, p && (a.length > 0 && p.before && s === a[a.length - 1].slice(-1) && (a[a.length - 1] = a[a.length - 1].slice(0, -1) + Rt(s.charCodeAt(0))), p.after && (c = d)), l.move(f), a.push(f), s = f.slice(-1);
	}
	return r.pop(), a.join("");
}
// ../../node_modules/mdast-util-to-markdown/lib/util/container-flow.js
function Au(e, t, n) {
	let r = t.indexStack, i = e.children || [], a = t.createTracker(n), o = [], s = -1;
	for (r.push(-1); ++s < i.length;) {
		let n = i[s];
		r[r.length - 1] = s, o.push(a.move(t.handle(n, e, t, {
			before: "\n",
			after: "\n",
			...a.current()
		}))), n.type !== "list" && (t.bulletLastUsed = void 0), s < i.length - 1 && o.push(a.move(ju(n, i[s + 1], e, t)));
	}
	return r.pop(), o.join("");
}
function ju(e, t, n, r) {
	let i = r.join.length;
	for (; i--;) {
		let a = r.join[i](e, t, n, r);
		if (a === !0 || a === 1) break;
		if (typeof a == "number") return "\n".repeat(1 + a);
		if (a === !1) return "\n\n<!---->\n\n";
	}
	return "\n\n";
}
// ../../node_modules/mdast-util-to-markdown/lib/util/indent-lines.js
var Mu = /\r?\n|\r/g;
function Nu(e, t) {
	let n = [], r = 0, i = 0, a;
	for (; a = Mu.exec(e);) o(e.slice(r, a.index)), n.push(a[0]), r = a.index + a[0].length, i++;
	return o(e.slice(r)), n.join("");
	function o(e) {
		n.push(t(e, i, !e));
	}
}
// ../../node_modules/mdast-util-to-markdown/lib/util/safe.js
function Pu(e, t, n) {
	let r = (n.before || "") + (t || "") + (n.after || ""), i = [], a = [], o = {}, s = -1;
	for (; ++s < e.unsafe.length;) {
		let t = e.unsafe[s];
		if (!Kt(e.stack, t)) continue;
		let n = e.compilePattern(t), a;
		for (; a = n.exec(r);) {
			let e = "before" in t || !!t.atBreak, n = "after" in t, r = a.index + (e ? a[1].length : 0);
			i.includes(r) ? (o[r].before && !e && (o[r].before = !1), o[r].after && !n && (o[r].after = !1)) : (i.push(r), o[r] = {
				before: e,
				after: n
			});
		}
	}
	i.sort(Fu);
	let c = n.before ? n.before.length : 0, l = r.length - (n.after ? n.after.length : 0);
	for (s = -1; ++s < i.length;) {
		let e = i[s];
		e < c || e >= l || e + 1 < l && i[s + 1] === e + 1 && o[e].after && !o[e + 1].before && !o[e + 1].after || i[s - 1] === e - 1 && o[e].before && !o[e - 1].before && !o[e - 1].after || (c !== e && a.push(Iu(r.slice(c, e), "\\")), c = e, /[!-/:-@[-`{-~]/.test(r.charAt(e)) && (!n.encode || !n.encode.includes(r.charAt(e))) ? a.push("\\") : (a.push(Rt(r.charCodeAt(e))), c++));
	}
	return a.push(Iu(r.slice(c, l), n.after)), a.join("");
}
function Fu(e, t) {
	return e - t;
}
function Iu(e, t) {
	let n = /\\(?=[!-/:-@[-`{-~])/g, r = [], i = [], a = e + t, o = -1, s = 0, c;
	for (; c = n.exec(a);) r.push(c.index);
	for (; ++o < r.length;) s !== r[o] && i.push(e.slice(s, r[o])), i.push("\\"), s = r[o];
	return i.push(e.slice(s)), i.join("");
}
// ../../node_modules/mdast-util-to-markdown/lib/util/track.js
function Lu(e) {
	/* c8 ignore next 5 */
	let t = e || {}, n = t.now || {}, r = t.lineShift || 0, i = n.line || 1, a = n.column || 1;
	return {
		move: c,
		current: o,
		shift: s
	};
	function o() {
		return {
			now: {
				line: i,
				column: a
			},
			lineShift: r
		};
	}
	function s(e) {
		r += e;
	}
	function c(e) {
		let t = e || "", n = t.split(/\r?\n|\r/g), o = n[n.length - 1];
		return i += n.length - 1, a = n.length === 1 ? a + o.length : 1 + o.length + r, t;
	}
}
// ../../node_modules/mdast-util-to-markdown/lib/index.js
function Ru(e, t) {
	let n = t || {}, r = {
		associationId: Du,
		containerPhrasing: Hu,
		containerFlow: Uu,
		createTracker: Lu,
		compilePattern: Ou,
		enter: a,
		handlers: { ...Ht },
		handle: void 0,
		indentLines: Nu,
		indexStack: [],
		join: [...Cu],
		options: {},
		safe: Wu,
		stack: [],
		unsafe: [...Eu]
	};
	bu(r, n), r.options.tightDefinitions && r.join.push(Vu), r.handle = vu("type", {
		invalid: zu,
		unknown: Bu,
		handlers: r.handlers
	});
	let i = r.handle(e, void 0, r, {
		before: "\n",
		after: "\n",
		now: {
			line: 1,
			column: 1
		},
		lineShift: 0
	});
	return i && i.charCodeAt(i.length - 1) !== 10 && i.charCodeAt(i.length - 1) !== 13 && (i += "\n"), i;
	function a(e) {
		return r.stack.push(e), t;
		function t() {
			r.stack.pop();
		}
	}
}
function zu(e) {
	throw Error("Cannot handle value `" + e + "`, expected node");
}
function Bu(e) {
	throw Error("Cannot handle unknown node `" + e.type + "`");
}
function Vu(e, t) {
	if (e.type === "definition" && e.type === t.type) return 0;
}
function Hu(e, t) {
	return ku(e, this, t);
}
function Uu(e, t) {
	return Au(e, this, t);
}
function Wu(e, t) {
	return Pu(this, e, t);
}
// ../../node_modules/remark-stringify/lib/index.js
function Gu(e) {
	let t = this;
	t.compiler = n;
	function n(n) {
		return Ru(n, {
			...t.data("settings"),
			...e,
			extensions: t.data("toMarkdownExtensions") || []
		});
	}
}
// src/utils/markdownPlaceholders.ts
var Ku = /\{([A-Za-z][A-Za-z0-9_]*)\}/g, qu = (e, t) => e.replace(Ku, (e, n) => {
	let r = Object.hasOwn(t, n) ? t[n] : void 0;
	return typeof r == "string" && r.length > 0 ? r : e;
}), Ju = (e, t) => {
	e.type === "text" && typeof e.value == "string" && (e.value = qu(e.value, t)), e.children?.forEach((e) => {
		Ju(e, t);
	});
}, Yu = (e) => () => (t) => {
	Ju(t, e);
}, Xu = Ut().use(zt).use(Lt).use(Gu, {
	resourceLink: !0,
	handlers: { text: (e, t, n, r) => n.safe(e.value, r).replace(/\r/g, "&#13;").replace(/\n/g, "&#10;") }
}), Zu = (e, t) => {
	let n = Xu.parse(e.value);
	return t && Yu(t)()(n), {
		...e,
		value: Xu.stringify(n).trimEnd()
	};
}, Qu = (e, t) => t ? {
	...e,
	value: qu(e.value, t)
} : e, $u = (e, t, n, r) => Object.fromEntries(Object.entries({
	...e,
	amount: t ?? "",
	currency: n
}).map(([e, t]) => [e, r === "rtl" && t ? `\u2068${t}\u2069` : t])), ed = (e = [], t, n = {}) => {
	let r = gc(e, {
		...n,
		amount: t
	});
	e.some((e) => e.id === "amount") && (r.amount = t);
	for (let t = 0; t <= e.length; t += 1) {
		let t = Dc(Gc(e, r), Oc(e, r), Ec(e, r)).filter((e) => e.fieldId !== "amount");
		if (t.length === 0) return {
			values: r,
			resolved: !0
		};
		r = { ...r };
		for (let e of t) r[e.fieldId] = e.value;
	}
	return {
		values: r,
		resolved: !1
	};
}, td = (e) => e.status === "aboveMax" && e.maxSource === "boundary" ? "error.insufficient_balance" : Fc(e), nd = (e, t, n = {}) => {
	if (Zl(e)) return {
		status: "unavailable",
		isValid: !1
	};
	let r = e.fields?.find((e) => e.id === "amount");
	if (!r) return {
		status: "amountless",
		isValid: !0
	};
	let a = Pc(t, {
		field: r,
		values: ed(e.fields, t, n.values).values,
		limits: e.limits,
		maxBoundary: Ja(n.method ?? i.PAYIN, n.user, e.fee)
	});
	return a.status === "belowMin" && a.maxSource === "boundary" && a.min && a.max && P(a.min, a.max) > 0 ? {
		...a,
		status: "aboveMax"
	} : a;
}, rd = (e, t, n, r) => {
	if (t.isValid) return;
	let i = Object.hasOwn(n, "amount") ? String(n.amount) : "", a = ed(e.fields, t.amount ?? i, n).values;
	return Ac(Xc(wc(e.fields ?? [], a), a).filter((e) => e.id === "amount"), a, r).amount;
}, id = (e, t) => e.min === null ? t.min === null ? 0 : -1 : t.min === null ? 1 : P(e.min, t.min), ad = (e) => {
	let t = [];
	for (let n of e.sort(id)) {
		let e = t.at(-1);
		!e || e.max !== null && n.min !== null && P(n.min, e.max) > 0 ? t.push({ ...n }) : e.max !== null && (n.max === null || P(n.max, e.max) > 0) && (e.max = n.max);
	}
	return t;
}, od = (e, t, n = {}) => {
	let r = e.filter((e) => !Zl(e)), a = r.filter((e) => e.fields?.some((e) => e.id === "amount")), o = a.length < r.length, s = a.map((e) => nd(e, t, n)).find((e) => e.isValid), c = {
		canProceed: !!s || o,
		hasAmountBearingMethods: a.length > 0,
		hasAmountlessMethods: o
	};
	if (!a.length) return {
		...c,
		assessment: o ? {
			status: "amountless",
			isValid: !0
		} : {
			status: "unavailable",
			isValid: !1
		}
	};
	if (s) return {
		...c,
		assessment: s
	};
	let l = Pc(t);
	if (!l.isValid) return {
		...c,
		assessment: l
	};
	let u = a.map((e) => Pc("1", {
		limits: e.limits,
		maxBoundary: Ja(n.method ?? i.PAYIN, n.user, e.fee)
	})), d = ad(u.flatMap((e) => {
		let t = e.min && P(e.min, "0") > 0 ? e.min : null, n = e.max ?? null;
		return e.status === "invalid" || n !== null && (n.startsWith("-") || P(n, "0") <= 0 || t !== null && P(t, n) > 0) ? [] : [{
			min: t,
			max: n
		}];
	})), f = d.at(0), p = d.at(-1)?.max;
	if (f?.min && l.amount && P(l.amount, f.min) < 0) return {
		...c,
		assessment: {
			...l,
			status: "belowMin",
			isValid: !1,
			min: f.min
		}
	};
	if (p && l.amount && P(l.amount, p) > 0) {
		let e = u.some((e) => e.max && P(e.max, p) === 0 && e.maxSource !== "boundary") ? "limit" : "boundary";
		return {
			...c,
			assessment: {
				...l,
				status: "aboveMax",
				isValid: !1,
				max: p,
				maxSource: e
			}
		};
	}
	if (!d.length && u.some((e) => e.maxSource === "boundary" && e.status !== "invalid")) return {
		...c,
		assessment: {
			...l,
			status: "aboveMax",
			isValid: !1,
			maxSource: "boundary"
		}
	};
	let m = l.amount ?? "", h = m && d.some((e) => (e.min === null || P(m, e.min) >= 0) && (e.max === null || P(m, e.max) <= 0));
	return {
		...c,
		assessment: {
			...l,
			status: h ? "invalid" : "gap",
			isValid: !1,
			ranges: d
		}
	};
}, sd = (e, t) => Object.entries(t).reduce((e, [t, n]) => e.split(`{${t}}`).join(n), e), cd = (e, t) => t(e) || e, ld = (e, t, n, r = {}) => {
	let i = td(e);
	if (!i) return;
	let a = e.status === "belowMin" ? e.min : e.max, o = e.ranges?.map((e) => e.min === null ? sd(t("amount.range_up_to"), { amount: cd(e.max ?? "0", n) }) : e.max === null ? sd(t("amount.range_from"), { amount: cd(e.min, n) }) : r.formatRange?.(e.min, e.max) || `${cd(e.min, n)}–${cd(e.max, n)}`) ?? [], s = o[0] ?? "";
	if (o.length > 1) try {
		s = new Intl.ListFormat(r.locale?.toString() ?? "en", {
			style: "long",
			type: "disjunction"
		}).format(o);
	} catch {
		s = new Intl.ListFormat("en", {
			style: "long",
			type: "disjunction"
		}).format(o);
	}
	return sd(t(i), {
		amount: a ? cd(a, n) : "",
		ranges: s
	});
}, ud = (e, t, n, r, i = {}) => {
	if (!e.isValid) return r || ld(e, t, n, i);
}, dd = (e) => e !== n.NONE, fd = (e) => e === n.PICKER, pd = (e) => e === r.ACCORDION || e === r.ACCORDION_COLLAPSIBLE, md = (e) => e === r.ACCORDION_COLLAPSIBLE, hd = ({ mode: e, paymentFormEnabled: t }) => {
	switch (e) {
		case n.ACCORDION: return t ? r.ACCORDION : r.LIST;
		case n.ACCORDION_COLLAPSIBLE: return t ? r.ACCORDION_COLLAPSIBLE : r.LIST;
		case n.GRID: return r.GRID;
		case n.LIST: return r.LIST;
		case n.NONE:
		case n.PICKER:
		default: return null;
	}
}, gd = (e) => pd(e) ? r.LIST : e, _d = (e) => e === t.PAGE, vd = (e) => e === t.PICKER_PAYMENT_FORM, yd = (e) => e === t.PICKER_PAYMENT_LIST, bd = (e) => (e.fields ?? []).some((e) => e.id === "amount"), xd = (e) => (e.fields ?? []).some((e) => !!e.id && e.id !== "amount") || Sd(e), Sd = (e) => (e.hfFields ?? []).length > 0, Cd = (e, t, n) => {
	if (!bd(e)) return "";
	let r = n?.amount;
	return typeof r == "string" ? r : t;
}, wd = (e, t) => xd(e) ? !0 : bd(e) && !me(t), Td = (e) => (e.notifications ?? []).length > 0, Ed = (e) => {
	if (!e || typeof e != "object") return null;
	let t = e;
	if (typeof t.currency != "string" || !t.currency.trim() || t.currency !== t.currency.trim() || ![
		"string",
		"number",
		"bigint"
	].includes(typeof t.value)) return null;
	let n = String(t.value);
	try {
		return fe(n), {
			value: n,
			currency: t.currency
		};
	} catch {
		return null;
	}
}, Dd = (e, t) => {
	let n = Ed(e), r = Ed(t);
	return !n || !r || n.currency.toUpperCase() !== r.currency.toUpperCase() ? !1 : E(fe(n.value), fe(r.value)) === 0;
}, Od = (e, t, n) => e.map(({ id: e, label: r, value: i }) => ({
	id: e,
	label: t(r && r.length > 0 ? r : e),
	value: n(i)
})), kd = (e, t) => e.find((e) => e.id === t)?.value, Ad = (e, t, n) => {
	if (!e) return null;
	let r = {
		...c,
		...n
	};
	try {
		return C({
			currency: e,
			locale: t,
			formatOptions: r,
			useCurrencyScale: !0
		});
	} catch {
		return null;
	}
}, jd = (e, t) => {
	if (!t) return "";
	let n = B(e);
	return n === null ? "" : t.format(typeof e == "string" && /^[+-]?\d+(?:\.\d+)?$/.test(e.trim()) ? e.trim() : n);
}, Md = ({ currency: e, currencyFormatter: t, locale: n, currencyFormatOptions: r } = {}) => {
	let i = /* @__PURE__ */ new Map();
	return e && t !== void 0 && i.set(e.toUpperCase(), t), (e) => {
		if (typeof e == "string") return e;
		let t = Ed(e);
		if (t) {
			let e = t.currency.toUpperCase();
			i.has(e) || i.set(e, Ad(t.currency, n, r));
			try {
				let n = i.get(e);
				if (n) return n.format(t.value);
			} catch {}
			return `${t.value} ${t.currency}`;
		}
		try {
			return JSON.stringify(e);
		} catch {
			return "";
		}
	};
}, Nd = (e, t, n, r) => {
	if (!(e instanceof Date) && typeof e != "string") return "";
	let i = de(e, { strict: !0 });
	if (!i) return "";
	if (t) try {
		return t.format(i);
	} catch {}
	return se(i, n, r);
}, Pd = (e, t, n, r, i) => {
	if (d(e)) return jd(e.value, t) || re(e, { locale: r });
	if (e instanceof Date) return Nd(e, n, r, i);
	if (typeof e == "string") return jd(e, t) || Nd(e, n, r, i) || e;
	if (typeof e == "boolean") return e ? "true" : "false";
	if (typeof e == "number" || typeof e == "bigint") return e.toString();
	if (typeof e == "symbol") return e.description || "";
	if (typeof e == "function") return e.name;
	let a = jd(e, t);
	if (a) return a;
	if (e == null) return "";
	if (typeof e == "object") try {
		return JSON.stringify(e);
	} catch {
		return "";
	}
	return "";
}, Fd = ({ creation: e, attempt: t, generation: n, purchaseAttempt: r, data: i, tracker: a, merchantOwnsProviderWindow: o = !1, committed: s, created: c }) => {
	let l = r?.getSnapshot().context?.paymentContextId;
	if (!(r && n !== void 0 ? r.created(n, i.paymentId) : e.confirm(t, i.paymentId)) || (s(), !e.accepts(t)) || (Nl({
		callback: c,
		callbackName: "onPaymentCreated",
		debug: void 0,
		payload: l
	}), !e.accepts(t))) throw Error("error.payment_processing_failed");
	let u = a.track(i.paymentId, {
		...i,
		paymentId: i.paymentId,
		status: "ongoing",
		paymentStatus: "ongoing"
	}, {
		createdLocally: !0,
		merchantOwnershipProved: !0,
		merchantOwnsProviderWindow: o
	});
	return u && !r && e.acknowledge(), u;
}, Id = (e, t) => {
	let n = _(t.locale);
	return (e ?? []).map((e) => {
		let r = $u(e.params, t.amount, t.currency, n.direction), i = (e) => Qu(t.resolveText(e), r), a = ue(e.pricing, e.unitPrice, t, e.quantity), o = a?.current.value ?? (e.unitPrice === void 0 ? void 0 : D(e.unitPrice, e.quantity, t.currency));
		return {
			id: e.id,
			scope: e.scope,
			title: i(e.title),
			...e.description === void 0 ? {} : { description: i(e.description) },
			...e.image === void 0 ? {} : { image: {
				src: e.image.src,
				alt: e.image.alt ? i(e.image.alt) : { value: "" }
			} },
			...e.quantity === void 0 ? {} : {
				quantity: e.quantity,
				quantityDisplay: new Intl.NumberFormat(t.locale).format(e.quantity)
			},
			...o === void 0 ? {} : { amount: {
				value: o,
				currency: t.currency,
				display: l(o, t.currency, t.locale, t.formatOptions)
			} },
			...a ? { pricing: a } : {},
			localisation: n
		};
	});
}, Ld = (e, t, n) => {
	let r = `{${t}}`;
	return e.includes(r) ? e.replace(r, n) : `${e} ${n}`;
}, Rd = {
	available: 0,
	close: 1,
	unavailable: 2
}, zd = (e) => e.map((e, t) => ({
	item: e,
	index: t
})).sort((e, t) => {
	let n = Rd[e.item.status] - Rd[t.item.status];
	return n === 0 ? e.index - t.index : n;
}).map(({ item: e }) => e), Bd = (e) => e.status === "available" || e.status === "close" && e.reasons.length > 0 && e.reasons.every((e) => e.type === "amount" && e.boundary === "min"), Vd = (e) => typeof e == "string" && e.trim().length > 0, Hd = (e) => typeof e == "string" ? e.trim().toLowerCase() : void 0, Ud = (e, t) => e == null || t != null && Hd(e) === Hd(t), Wd = (e, t) => Ud(t.method, e.method) && Ud(t.type, e.type) && Ud(t.service, e.service) && Ud(t.accountId, e.accountId), Gd = (e) => typeof e == "number" && Number.isFinite(e), Kd = (e, t = 0) => Gd(e) ? e : t, qd = (e) => Gd(e) ? e : void 0, Jd = (e) => {
	if (!Gd(e)) return;
	let t = e;
	return t >= 0 ? t : void 0;
}, Yd = (e) => {
	if (Gd(e)) return e > 0 ? e : void 0;
}, Xd = (e) => {
	let t = Yd(e.maxBonus);
	return t === void 0 ? null : {
		id: "legacy-max-bonus",
		type: "currency",
		value: {
			type: "percentage",
			value: Yd(e.maxBonusPercentage) ?? 100,
			maxValue: t
		}
	};
}, Zd = (e) => ({
	payinCount: Kd(e?.payinCount),
	daysSinceRegistration: Kd(e?.daysSinceRegistration),
	totalPayinAmount: Kd(e?.totalPayinAmount)
}), Qd = (e, t, n, r) => ({
	type: e,
	delta: t,
	boundary: n,
	limit: r
}), $d = (e) => "delta" in e ? Math.abs(e.delta) : 0, ef = (e) => "delta" in e, tf = (e, t, n, r, i) => {
	let a = [];
	if (t !== void 0 && e < t) {
		let n = t - e, o = Qd(i, n, "min", t);
		if (r !== void 0 && n <= r) a.push(o);
		else return {
			status: "fail",
			reasons: [o]
		};
	}
	if (n !== void 0 && e > n) {
		let t = e - n, o = Qd(i, t, "max", n);
		if (r !== void 0 && t <= r) a.push(o);
		else return {
			status: "fail",
			reasons: [o]
		};
	}
	return a.length > 0 ? {
		status: "close",
		reasons: a
	} : {
		status: "pass",
		reasons: []
	};
}, nf = (e, t, n) => {
	if (!Wd(e, t)) return {
		status: "mismatch",
		reasons: [{ type: "paymentTypeMismatch" }],
		score: 0
	};
	let r = tf(n.amount, qd(t.minAmount), qd(t.maxAmount), Jd(t.closeToAmount), "amount");
	if (r.status === "fail") return {
		status: "mismatch",
		reasons: r.reasons,
		score: 0
	};
	let i = tf(n.user.payinCount, qd(t.minPayinCount), qd(t.maxPayinCount), Jd(t.closeToPayinCount), "payinCount");
	if (i.status === "fail") return {
		status: "mismatch",
		reasons: i.reasons,
		score: 0
	};
	let a = tf(n.user.totalPayinAmount, qd(t.minTotalPayinAmount), qd(t.maxTotalPayinAmount), Jd(t.closeToTotalPayinAmount), "totalPayinAmount");
	if (a.status === "fail") return {
		status: "mismatch",
		reasons: a.reasons,
		score: 0
	};
	let o = tf(n.user.daysSinceRegistration, qd(t.minDaysSinceRegistration), qd(t.maxDaysSinceRegistration), Jd(t.closeToDaysSinceRegistration), "daysSinceRegistration");
	if (o.status === "fail") return {
		status: "mismatch",
		reasons: o.reasons,
		score: 0
	};
	let s = [
		...r.reasons,
		...i.reasons,
		...a.reasons,
		...o.reasons
	];
	return s.length > 0 ? {
		status: "close",
		reasons: s,
		score: s.reduce((e, t) => e + $d(t), 0)
	} : {
		status: "eligible",
		reasons: [],
		score: 0
	};
}, rf = (e) => e.method !== void 0 || e.type !== void 0 || e.service !== void 0 || e.accountId !== void 0, af = (e) => {
	let t = e.conditions?.include ?? [], n = e.conditions?.exclude ?? [];
	return [...t, ...n].some(rf);
}, of = (e, t) => {
	let n = e.conditions?.include ?? [], r = e.conditions?.exclude ?? [], i = n.length === 0 || n.some((e) => !rf(e) || Wd(t, e)), a = r.some((e) => rf(e) && Wd(t, e));
	return i && !a;
}, sf = (e, t) => {
	let n = /* @__PURE__ */ new Set(), r = [];
	for (let i of t) {
		if (!of(e, i)) continue;
		let t = Uo(i.nameKeys ?? i.name).filter(Vd);
		t.length !== 0 && (n.has(t[0]) || (n.add(t[0]), r.push([...t])));
	}
	return r;
}, cf = {
	name: "__bonus_preview__",
	type: "__bonus_preview__",
	typeId: 0,
	method: "__bonus_preview__"
}, lf = (e) => e.length === 0 ? null : e.reduce((e, t) => t.score < e.score ? t : e), uf = (e) => {
	let t = e.find((e) => e.reasons.some((e) => e.type !== "paymentTypeMismatch"));
	return t ? t.reasons : e[0]?.reasons ?? [{ type: "paymentTypeMismatch" }];
}, df = (e, t, n) => {
	let r = e.conditions, i = r?.include ?? [], a = r?.exclude ?? [], o = i.length > 0 ? i.map((e) => nf(t, e, n)) : [{
		status: "eligible",
		reasons: [],
		score: 0
	}];
	if (a.map((e) => nf(t, e, n)).some((e) => e.status === "eligible")) return {
		bonus: e,
		status: "unavailable",
		reasons: [{ type: "excluded" }]
	};
	if (o.some((e) => e.status === "eligible")) return {
		bonus: e,
		status: "available",
		reasons: []
	};
	let s = lf(o.filter((e) => e.status === "close"));
	return s ? {
		bonus: e,
		status: "close",
		reasons: s.reasons
	} : {
		bonus: e,
		status: "unavailable",
		reasons: uf(o)
	};
}, ff = (e) => Array.isArray(e) ? e.filter((e) => Vd(e.code) && Vd(e.title) && Vd(e.description)) : [], pf = (e) => Array.isArray(e) && e.length > 0, mf = (e, t, n) => {
	if (!t) return [];
	let r = {
		amount: Kd(n?.amount),
		user: Zd(n?.user)
	}, i = [];
	for (let n of e) {
		let e = n.conditions, a = e?.include ?? [], o = e?.exclude ?? [], s = a.length > 0 ? a.map((e) => nf(t, e, r)) : [{
			status: "eligible",
			reasons: [],
			score: 0
		}], c = s.find((e) => e.status === "eligible"), l = null, u = [];
		if (c) l = "available";
		else {
			let e = s.filter((e) => e.status === "close");
			if (e.length === 0) continue;
			let t = e.reduce((e, t) => t.score < e.score ? t : e);
			l = "close", u = t.reasons;
		}
		o.some((e) => nf(t, e, r).status === "eligible") || i.push({
			bonus: n,
			status: l,
			reasons: u
		});
	}
	return i;
}, hf = (e, t, n, r) => {
	let i = {
		amount: Kd(r?.amount),
		user: Zd(r?.user)
	};
	if (n) return e.map((e) => df(e, n, i));
	let a = t[0] ?? cf;
	return e.map((e) => af(e) ? {
		bonus: e,
		status: "unavailable",
		reasons: [{
			type: "paymentTypeRequired",
			paymentTypeNames: sf(e, t)
		}]
	} : df(e, a, i));
}, gf = (e, t, n) => mf(e, t, n).filter((e) => e.status === "available").map((e) => e.bonus), _f = ({ uiBonuses: e, selectedBonusCode: t, availableBonuses: n }) => {
	if (e && t) return n.some((e) => e.code === t) ? t : void 0;
}, vf = (e, t) => {
	let n = ((Array.isArray(e.awards) ? e.awards.find((e) => e.type === "currency" && e.value.type === "percentage" && Yd(e.value.value) !== void 0 && Yd(e.value.maxValue) !== void 0) : void 0) ?? Xd(e))?.value;
	if (!n || n.type !== "percentage" || Yd(n.value) === void 0 || Yd(n.maxValue) === void 0) return null;
	let r = Yd(n.maxValue);
	if (r === void 0) return null;
	let i = n.value, a = r / (i / 100), o = Yd(t), s = o === void 0 ? null : R(n, String(o), !1);
	return {
		maxBonus: r,
		maxBonusPercentage: i,
		estimatedBonus: s,
		fullClaimAmount: a,
		claimPercentage: s === null ? null : Math.min(100, Number(s) / r * 100)
	};
}, yf = "bonus.summary.money_applied", bf = (e, t) => {
	if (!e) return "";
	if (t.hasTranslation) return t.hasTranslation(e) ? t.translateKey?.(e) ?? e : e;
	let n = t.translateKey?.(e);
	return n && n !== e ? n : e;
}, xf = (e) => {
	let t = /* @__PURE__ */ new Set();
	return (Array.isArray(e) ? e : []).flatMap((e, n) => {
		let r = e?.value;
		if (!r) return [];
		let i = typeof e.id == "string" ? e.id.trim() : "", a = i && i.length <= 256 && !t.has(i) ? i : `legacy-award-${String(n)}`;
		for (; t.has(a);) a = `_${a}`;
		let o = {
			id: a,
			type: e.type,
			name: e.name,
			message: e.message,
			screens: e.screens,
			paymentStatuses: e.paymentStatuses,
			value: {
				type: r.type,
				value: r.value,
				rounding: r.rounding,
				...Number.isFinite(r.maxValue) ? { maxValue: r.maxValue } : {}
			}
		};
		return he([o]).length ? [] : (t.add(a), [o]);
	});
}, Sf = (e, t) => z(xf(e.awards), {
	amount: t.amount === null || t.amount === void 0 || typeof t.amount == "number" && !Number.isFinite(t.amount) ? void 0 : String(t.amount),
	locale: t.locale ?? "en",
	resolveText: (e) => bf(e, t),
	formatAmount: t.formatAmount ?? ((e) => e),
	formatItemValue: (e) => String(Number(Number(e).toFixed(4))),
	defaultMessage: yf,
	parameters: {
		bonusTitle: bf(e.title, t),
		bonusCode: e.code
	},
	source: {
		kind: "bonus",
		bonusCode: e.code
	}
}), Cf = (e, t) => Sf(e, t).filter((e) => ce(e.paymentStatuses, t.paymentStatus ?? void 0)), wf = (e, t, n) => {
	let r = e(t);
	return r === t ? n : r;
}, Tf = (e) => String(Math.round(Math.abs(e))), Ef = (e) => {
	let t = e.trim(), n = t.split(".").filter(Boolean);
	return (n[0] === "payment_type" ? n[1] ?? t : t).replace(/[_-]+/g, " ").replace(/\b\w/g, (e) => e.toLocaleUpperCase());
}, Df = (e, t) => (e ?? []).map((e) => {
	for (let n of e) {
		let e = t(n);
		if (e !== n) return e;
	}
	let n = e.at(-1);
	return n ? Ef(n) : "";
}).filter(Vd).join(", "), Of = (e, t, n) => {
	if (e.type === "paymentTypeRequired") {
		let n = Df(e.paymentTypeNames, t);
		if (n.length === 0) return "Only available for compatible payment types";
		let r = wf(t, "bonus.unavailable.payment_type_required", "Only available for {paymentTypes}");
		return Ld(r.includes("{paymentTypes}") ? r : "Only available for {paymentTypes}", "paymentTypes", n);
	}
	if (e.type === "paymentTypeMismatch") return wf(t, "bonus.unavailable.payment_type_mismatch", "Not available for this payment type");
	if (e.type === "excluded") return wf(t, "bonus.unavailable.excluded", "Not available for this payment type");
	if (!ef(e)) return "";
	if (e.boundary === "max") {
		let r = e.limit ?? e.delta;
		return e.type === "amount" || e.type === "totalPayinAmount" ? Ld(wf(t, `${e.type === "amount" ? "bonus.unavailable.amount" : "bonus.unavailable.total_payin_amount"}_max`, e.type === "totalPayinAmount" ? "Your total deposits exceed the limit of {amount}" : "Your current amount exceeds the limit of {amount}"), "amount", n(r) || String(r)) : e.type === "payinCount" ? Ld(wf(t, "bonus.unavailable.payin_count_max", "Your deposit count exceeds the limit of {count}"), "count", Tf(r)) : Ld(wf(t, "bonus.unavailable.registration_days_max", "Your account age exceeds the limit of {days} days"), "days", Tf(r));
	}
	return e.type === "amount" ? Ld(t("bonus.close_to_amount"), "amount", n(e.delta) || String(e.delta)) : e.type === "totalPayinAmount" ? Ld(t("bonus.close_to_total_payin_amount"), "amount", n(e.delta) || String(e.delta)) : e.type === "payinCount" ? Ld(t("bonus.close_to_payin_count"), "count", String(Math.round(Math.abs(e.delta)))) : Ld(t("bonus.close_to_registration_days"), "days", String(Math.round(Math.abs(e.delta))));
}, kf = (e) => {
	if (e == null || e === "") return;
	if (typeof e != "string") throw Error("error.payment_context_changed");
	let t = e.trim().replace(/,/g, ".");
	if (t === ".") return;
	if (/^\.\d+$/.test(t) && (t = `0${t}`), /^\d+\.$/.test(t) && (t = t.slice(0, -1)), !k(t)) throw Error("error.payment_context_changed");
	let [n, r = ""] = t.split("."), i = n.replace(/^0+(?=\d)/, ""), a = r.replace(/0+$/, "");
	return a ? `${i}.${a}` : i;
}, Af = ce, jf = [
	"combo",
	"paymentTypes",
	"bonusSelection",
	"paymentDetails",
	"paymentConfirmation"
], Mf = (e, t, n) => e.filter((e) => (e.screens === void 0 || e.screens.includes(t)) && (jf.includes(t) || Af(e.paymentStatuses, n, !0))), Nf = (e) => e.uiBonuses === !1 && e.offers === void 0 ? void 0 : ff(e.bonuses).find((t) => t.code === e.selectedBonusCode), Pf = ({ config: e, amount: t, resolveText: n, formatAmount: r, resolveTextKey: i }) => {
	if (f(e).length) throw Error("error.purchase_configuration_invalid");
	let a = String(e.locale), o = kf(t), s = z(e.purchaseItems, {
		amount: o,
		locale: a,
		resolveText: n,
		formatAmount: r
	}), c = Nf(e);
	c && s.push(...Sf(c, {
		amount: o,
		locale: a,
		translateKey: n,
		formatAmount: r
	}));
	let l = i ?? ((e) => ({ value: n(e) })), d = _(a).direction, p = (t) => $u(t, o === void 0 ? void 0 : r(o), e.currency, d), m = e.offers?.find((t) => t.id === e.selectedOfferId), h = ue(e.checkout?.pricing, o, {
		currency: e.currency,
		locale: a,
		resolveText: l,
		formatOptions: e.currencyFormatOptions
	}, 1, !0), g = e.offers !== void 0 || e.checkout?.pricing !== void 0 || e.displayItems?.some((e) => e.pricing !== void 0), v = e.displayItems?.some((e) => e.scope === "payment") ? 3 : 2;
	return structuredClone({
		...m ? { offer: {
			id: m.id,
			title: l(m.title),
			description: l(m.description),
			...m.submission ? { submission: m.submission } : {},
			...m.couponCode ? { couponCode: m.couponCode } : {}
		} } : {},
		...h ? { orderPricing: h } : {},
		schemaVersion: g ? 4 : v,
		...e.displayItems?.some((e) => e.scope === "payment") ? { displayItems: Id(e.displayItems.filter((e) => e.scope === "payment"), {
			locale: a,
			currency: e.currency,
			amount: o === void 0 ? void 0 : r(o),
			resolveText: l,
			formatOptions: e.currencyFormatOptions
		}) } : {},
		merchantId: e.merchantId,
		paymentContextId: e.paymentContextId,
		amount: o,
		currency: e.currency,
		locale: a,
		items: s,
		elements: N(e.elementGroups),
		messages: (e.messages ?? []).filter((e) => e.scope === "payment").map(u).map(({ params: e, text: t, ...n }) => ({
			...n,
			scope: "payment",
			text: Zu(l(t), p(e)),
			format: "markdown"
		})),
		actions: e.actions === void 0 ? void 0 : e.actions.filter((e) => e.scope === "payment").map(u).map(({ params: e, label: t, ...n }) => ({
			...n,
			scope: "payment",
			label: Qu(l(t), p(e))
		}))
	});
}, Ff = (e) => JSON.stringify(e, (e, t) => {
	if (t && typeof t == "object" && !Array.isArray(t)) {
		let e = t;
		return Object.fromEntries(Object.keys(e).sort().map((t) => [t, e[t]]));
	}
	return t;
}), If = (e) => _e(e).length ? void 0 : Ff(e), Lf = (e) => Ff((e ?? []).filter((e) => e.scope === "payment").map(Rf)), Rf = ({ tone: e, announcement: t, ...n }) => u(n), zf = (e) => Ff((e ?? []).filter((e) => e.scope === "payment").map(u)), Bf = (e) => {
	if (e.schemaVersion === 2 || e.schemaVersion === 3 || e.schemaVersion === 4) return structuredClone(e);
	let { awards: t, messages: n, schemaVersion: r, ...i } = e, a = [];
	return {
		...i,
		schemaVersion: 2,
		items: structuredClone(t),
		messages: n?.map(({ text: t, params: n, placement: r, actions: i, ...o }) => {
			for (let e of i?.items ?? []) e.action && a.push({
				id: `${o.id}:${e.id}`,
				scope: "payment",
				label: { value: e.label },
				action: structuredClone(e.action),
				screens: o.screens,
				paymentStatuses: e.paymentStatuses ?? o.paymentStatuses
			});
			return {
				...o,
				scope: "payment",
				legacyPlacement: r,
				text: Zu({ value: t }, Object.fromEntries(Object.entries(n ?? {}).map(([t, n]) => [t, _(e.locale).direction === "rtl" && n ? `\u2068${n}\u2069` : n]))),
				format: "markdown"
			};
		}),
		...a.length ? { actions: a } : {}
	};
}, Vf = (e) => Ff(e ?? null), Hf = (e, t) => {
	let n = ff(e).find((e) => e.code === t);
	if (!n) return Ff(null);
	let { logo: r, ...i } = n;
	return Ff(i);
}, Uf = (e) => {
	let t = {
		...s,
		...e
	};
	return Ff({
		amount: kf(t.initialAmount),
		currency: t.currency,
		merchantId: t.merchantId,
		userId: t.userId,
		apiUrl: t.apiUrl.replace(/\/+$/, ""),
		method: t.method,
		paymentType: t.gotoPaymentType,
		paymentContextId: t.paymentContextId,
		offers: t.offers,
		checkout: t.checkout,
		selectedOfferId: t.selectedOfferId,
		items: t.purchaseItems,
		displayItems: t.displayItems?.filter((e) => e.scope === "payment"),
		bonuses: t.bonuses,
		messages: Lf(t.messages),
		actions: zf(t.actions)
	});
}, Wf = (e, t, n) => Ff({
	identity: n,
	elements: N(e.elementGroups),
	amount: t.amount,
	currency: t.currency,
	paymentContextId: t.paymentContextId,
	offers: e.offers,
	checkout: e.checkout,
	selectedOfferId: e.selectedOfferId,
	items: e.purchaseItems,
	displayItems: e.displayItems?.filter((e) => e.scope === "payment"),
	selectedBonusCode: e.selectedBonusCode,
	bonus: Hf(e.bonuses, e.selectedBonusCode ?? null),
	resolvedOffer: t.offer,
	orderPricing: t.orderPricing,
	resolvedItems: t.items,
	resolvedDisplayItems: t.displayItems,
	messages: (e.messages ?? []).filter((e) => e.scope === "payment").map(Rf),
	resolvedMessages: t.messages?.map(({ tone: e, announcement: t, ...n }) => n),
	actions: zf(e.actions),
	resolvedActions: t.actions
}), Gf = (e, t, n) => {
	if (n !== void 0 && (typeof n != "string" || n.toUpperCase() !== e.currency.toUpperCase())) return !1;
	if (typeof t == "string") return k(t) && (e.amount === void 0 || P(e.amount, t) === 0);
	if (t == null) return !0;
	if (typeof t != "object" || Array.isArray(t)) return !1;
	let r = t;
	return typeof r.currency == "string" && r.currency.toUpperCase() !== e.currency.toUpperCase() ? !1 : r.value === void 0 ? !0 : typeof r.value != "string" || !k(r.value) ? !1 : e.amount === void 0 || P(e.amount, r.value) === 0;
}, Kf = (e, t) => JSON.stringify([e, t]), qf = (e, t, n) => {
	let r = e.filter((e) => e.available).flatMap((e) => {
		let t = e.action === "restart" ? "restart" : x(e.action);
		if (!t) return [];
		let r = S(e.presentation);
		return [{
			id: e.identity,
			contentId: e.id,
			chrome: r.appearance !== "plain",
			type: o.BUTTON,
			label: e.label.value,
			action: t,
			themeVariant: r.themeVariant ?? "neutral",
			appearance: r.appearance === "plain" ? "ghost" : r.appearance,
			size: r.size ?? (n === "summary" ? "xl" : "md")
		}];
	});
	return r.length ? {
		layout: t ?? (r.length > 2 ? "stack" : "row"),
		items: r
	} : null;
}, Jf = ({ config: e, attempt: t, screen: n, paymentStatus: r, paymentId: i, authoritativeAmount: a, authoritativeCurrency: o, previewAmount: s, additionalAwards: c, bonusPreviewOwned: l = n === "bonusSelection", translateKey: d, resolveTextKey: p, formatCurrencyValue: m, canRestartPurchase: h }) => {
	let g = f(e), v = n === "summary", y = t?.context, b = y && y.merchantId === e.merchantId && (t.contextOrigin === "captured" || t.authorityVerified) && (!v || "paymentId" in y && y.paymentId === i && (t.contextOrigin === "captured" || Gf(y, a, o))) ? y : void 0, x = e.lockAmount ? e.initialAmount : s ?? e.initialAmount;
	if (!b && !v && t?.phase !== "known" && t?.phase !== "unknown" && !g.length) try {
		b = Pf({
			config: e,
			amount: x,
			resolveText: d,
			resolveTextKey: p,
			formatAmount: m
		});
	} catch {}
	let C = _(String(e.locale)), w = _(b?.locale ?? String(e.locale)), T = (t) => $u(t, x ? m(x) : void 0, e.currency, C.direction), E = !f({ messages: e.messages }).length, D = !f({ actions: e.actions }).length, O = E ? (e.messages ?? []).filter((e) => e.scope === "global").map((e) => ({
		...u(e),
		presentation: ne(e)
	})).map(({ params: e, text: t, presentation: n, ...r }) => ({
		...r,
		presentation: n,
		text: Zu(p(t), T(e)),
		format: "markdown",
		localisation: C
	})) : [], k = (b?.messages ?? []).map((t) => ({
		...t,
		presentation: ne(E ? e.messages?.find((e) => e.scope === "payment" && e.id === t.id) ?? {} : {}),
		localisation: w
	})), A = [], M = 0;
	for (let t of E ? e.messages ?? [] : []) if (t.scope === "global") {
		let e = O.find((e) => e.id === t.id);
		e && A.push(e);
	} else {
		let e = k.at(M++);
		e && A.push(e);
	}
	A.push(...k.slice(M));
	let N = Mf(A, n, r).filter((e) => e.text.value.trim().length > 0).map(({ screens: e, paymentStatuses: t, ...n }) => n), P = D ? (e.actions ?? []).filter((e) => e.scope === "global").map((e) => ({
		...u(e),
		presentation: ne(e)
	})).map(({ params: e, label: t, presentation: n, ...r }) => ({
		...r,
		presentation: n,
		label: Qu(p(t), T(e)),
		localisation: C
	})) : [], F = (b?.actions ?? []).map((t) => ({
		...t,
		presentation: ne(D ? e.actions?.find((e) => e.scope === "payment" && e.id === t.id) ?? {} : {}),
		localisation: w
	})), I = [], L = 0;
	for (let t of D ? e.actions ?? [] : []) if (t.scope === "global") {
		let e = P.find((e) => e.id === t.id);
		e && I.push(e);
	} else {
		let e = F.at(L++);
		e && I.push(e);
	}
	I.push(...F.slice(L));
	let R = n === "summary" && h, ee = Mf(I, n, r).filter((e) => e.label.value.trim().length > 0 && (e.action !== "restart" || R)).map(({ screens: e, paymentStatuses: t, ...n }) => ({
		...n,
		identity: Kf(n.scope, n.id),
		available: !0
	})), z = b ? (b.items ?? []).filter((e) => !(l && !v && e.source?.kind === "bonus") && (e.screens === void 0 || e.screens.includes(n)) && (jf.includes(n) || Af(e.paymentStatuses, r, !1))).map(({ screens: e, paymentStatuses: t, ...n }) => ({
		...n,
		localisation: w
	})) : [], te = e.purchaseItems === void 0 && e.paymentContextId === void 0 && !e.messages?.some((e) => e.scope === "payment") && !e.actions?.some((e) => e.scope === "payment") && !e.displayItems?.some((e) => e.scope === "payment");
	!y && v && te && z.push(...(c ?? []).filter((e) => e.screens === void 0 || e.screens.includes(n)).map(({ screens: e, paymentStatuses: t, ...n }) => ({
		...n,
		localisation: C
	})));
	let B = g.length ? "error.purchase_configuration_invalid" : t?.error;
	return {
		purchase: b,
		elements: e.elementGroups === void 0 && b?.elements === void 0 ? void 0 : pe({
			groups: e.elementGroups ?? [],
			frozen: b ? b.elements ?? j(b) : void 0,
			messages: N,
			actions: ee,
			items: z,
			displayItems: [...b?.displayItems ?? [], ...Id(e.displayItems?.filter((e) => e.scope === "global"), {
				locale: String(e.locale),
				currency: e.currency,
				amount: x ? m(x) : void 0,
				resolveText: p,
				formatOptions: e.currencyFormatOptions
			})],
			screen: n,
			status: r
		}),
		configuredMessages: N,
		configuredActions: ee,
		itemOptions: S(e.itemOptions, !0),
		actionLayout: ["row", "stack"].includes(e.actionLayout ?? "") ? e.actionLayout : void 0,
		hasCanonicalActions: e.elementGroups === void 0 && b?.elements === void 0 && (e.actions !== void 0 || !!b?.actions?.length),
		paymentStatus: r,
		orderPricing: b?.orderPricing,
		selectedOffer: b?.offer,
		items: z,
		issues: g,
		purchaseError: B ? p(B) : void 0
	};
}, Yf = (e) => {
	if (!e) return;
	let t = e.toLowerCase();
	if (t === "ongoing") return "ongoing";
	if (t === "done") return "done";
}, Xf = /* @__PURE__ */ new Set(["ongoing"]), Zf = /* @__PURE__ */ new Set(["done"]), Qf = (e) => !!e && typeof e == "object" && !Array.isArray(e), $f = (e) => {
	if (typeof e == "string") return e;
	if (Qf(e)) return Object.entries(e).reduce((e, [t, n]) => (n == null || (e[t] = typeof n == "string" ? n : JSON.stringify(n)), e), {});
}, ep = (e) => {
	if (e === "POST") return "POST";
	if (e === "GET") return "GET";
}, tp = (e) => {
	if (!Qf(e)) return;
	let t;
	if (typeof e.url == "string" && e.url.length > 0 ? t = e.url : typeof e.redirectUrl == "string" && e.redirectUrl.length > 0 && (t = e.redirectUrl), !t) return;
	let n = ep(e.method ?? e.redirectMethod), r = ol(e.type ?? e.redirectType), i;
	typeof e.scriptId == "string" ? i = e.scriptId : typeof e.redirectScriptId == "string" && (i = e.redirectScriptId);
	let a;
	typeof e.userFlowDoneUrl == "string" ? a = e.userFlowDoneUrl : typeof e.redirectUserFlowDoneUrl == "string" && (a = e.redirectUserFlowDoneUrl);
	let o = e.data ?? e.redirectData;
	return $c({
		url: t,
		method: cl(n),
		data: $f(o),
		type: ll(r ?? "iframe"),
		scriptId: i,
		actionId: typeof e.actionId == "string" ? e.actionId : void 0,
		timeout: typeof e.actionId == "string" && e.actionId.length > 0 && Qf(e.timeout) && typeof e.timeout.durationMs == "number" && Number.isSafeInteger(e.timeout.durationMs) && e.timeout.durationMs > 0 && e.timeout.durationMs <= 2147483647 && typeof e.timeout.reportUrl == "string" && /^https?:\/\//.test(e.timeout.reportUrl) && typeof e.timeout.reportToken == "string" && e.timeout.reportToken.length > 0 && e.timeout.reportToken.length <= 2048 ? {
			durationMs: e.timeout.durationMs,
			reportUrl: e.timeout.reportUrl,
			reportToken: e.timeout.reportToken
		} : void 0,
		userFlowDoneUrl: a
	}, {
		...e,
		url: t,
		method: e.method ?? e.redirectMethod,
		type: e.type ?? e.redirectType,
		data: o,
		scriptId: e.scriptId ?? e.redirectScriptId,
		userFlowDoneUrl: e.userFlowDoneUrl ?? e.redirectUserFlowDoneUrl
	});
}, np = (e) => {
	if (!Qf(e)) return;
	let t = typeof e.actionUrl == "string" ? e.actionUrl : void 0, n = Array.isArray(e.fields) ? e.fields : void 0, r = n ? n.filter(Qf) : void 0;
	if (t && r) return {
		actionUrl: t,
		fields: r
	};
}, rp = (e, t) => {
	try {
		let t = JSON.parse(e);
		if (typeof t == "string") {
			let e = Yf(t);
			return e ? {
				status: e,
				fullSnapshot: !1
			} : null;
		}
		if (!Qf(t)) return null;
		let n = tp(t.redirect ?? t) ?? void 0, r = np(t.form), i = Yf(typeof t.status == "string" ? t.status : void 0), a = { fullSnapshot: !0 };
		return typeof t.paymentId == "string" && t.paymentId && (a.paymentId = t.paymentId), i && (a.status = i), n && (a.redirect = n), r && (a.form = r), a;
	} catch (e) {
		g.error(t, "[Cashier] Failed to parse payment status stream payload", e);
	}
	return null;
}, ip = (e) => {
	let t = Yf(e);
	return t ? Xf.has(t) : !1;
}, ap = (e) => {
	let t = Yf(e);
	return t ? Zf.has(t) : !1;
}, op = {
	"offer.saving.amount": "Save {amount}",
	"offer.saving.percentage": "Save {percentage}",
	"offer.saving.both": "Save {amount} ({percentage})",
	"offer.discount.amount": "{value} off",
	"offer.discount.percentage": "{value} off",
	"offer.choose": "Choose an offer",
	"offer.choose.description": "Select an offer for this payment.",
	"offer.not_selected": "No offer selected",
	"offer.selected.description": "Your selected offer is included with this payment.",
	"offer.none": "Continue without an offer",
	"offer.terms": "Offer terms",
	"checkout.unconfirmed": "Your order price needs confirmation before you can pay.",
	"checkout.expired": "Your order price has expired. Refresh it before paying.",
	"checkout.refresh": "Refresh order",
	"checkout.no_payment.title": "No payment required",
	"checkout.no_payment.description": "Your order total is zero. Return to the shop to complete your order.",
	"checkout.no_payment.action": "Return to shop",
	"bonus.awards.preview": "Bonus with this deposit",
	"award.quantity.item": "{value} {name}",
	"error.payment_context_changed": "Purchase details changed. Review them and press Pay again.",
	"error.payment_creation_uncertain": "We could not confirm whether your payment was created. Contact the merchant to recover the existing payment before trying again.",
	"error.purchase_configuration_invalid": "Checkout information is unavailable. Contact the merchant to correct the configuration."
}, sp = {
	de: {
		"offer.saving.amount": "{amount} sparen",
		"offer.saving.percentage": "{percentage} sparen",
		"offer.saving.both": "{amount} ({percentage}) sparen",
		"offer.discount.amount": "{value} Rabatt",
		"offer.discount.percentage": "{value} Rabatt",
		"offer.choose": "Angebot auswählen",
		"offer.choose.description": "Wählen Sie ein Angebot für diese Zahlung.",
		"offer.not_selected": "Kein Angebot ausgewählt",
		"offer.selected.description": "Ihr ausgewähltes Angebot ist in dieser Zahlung enthalten.",
		"offer.none": "Ohne Angebot fortfahren",
		"offer.terms": "Angebotsbedingungen",
		"checkout.unconfirmed": "Ihr Bestellpreis muss vor der Zahlung bestätigt werden.",
		"checkout.expired": "Ihr Bestellpreis ist abgelaufen. Aktualisieren Sie ihn vor der Zahlung.",
		"checkout.refresh": "Bestellung aktualisieren",
		"checkout.no_payment.title": "Keine Zahlung erforderlich",
		"checkout.no_payment.description": "Ihr Bestellbetrag ist null. Kehren Sie zum Shop zurück, um Ihre Bestellung abzuschliessen.",
		"checkout.no_payment.action": "Zurück zum Shop",
		"bonus.awards.preview": "Bonus für diese Einzahlung",
		"award.quantity.item": "{value} {name}",
		"error.payment_context_changed": "Die Kaufdetails haben sich geändert. Prüfen Sie sie und drücken Sie erneut auf Bezahlen.",
		"error.payment_creation_uncertain": "Wir konnten nicht bestätigen, ob Ihre Zahlung erstellt wurde. Kontaktieren Sie den Händler, um die bestehende Zahlung zu prüfen, bevor Sie es erneut versuchen.",
		"error.purchase_configuration_invalid": "Die Bestellinformationen sind nicht verfügbar. Kontaktieren Sie den Händler, um die Konfiguration zu korrigieren."
	},
	sv: {
		"offer.saving.amount": "Spara {amount}",
		"offer.saving.percentage": "Spara {percentage}",
		"offer.saving.both": "Spara {amount} ({percentage})",
		"offer.discount.amount": "{value} rabatt",
		"offer.discount.percentage": "{value} rabatt",
		"offer.choose": "Välj ett erbjudande",
		"offer.choose.description": "Välj ett erbjudande för den här betalningen.",
		"offer.not_selected": "Inget erbjudande valt",
		"offer.selected.description": "Ditt valda erbjudande ingår i den här betalningen.",
		"offer.none": "Fortsätt utan erbjudande",
		"offer.terms": "Erbjudandevillkor",
		"checkout.unconfirmed": "Orderpriset måste bekräftas innan du kan betala.",
		"checkout.expired": "Orderpriset har löpt ut. Uppdatera det innan du betalar.",
		"checkout.refresh": "Uppdatera order",
		"checkout.no_payment.title": "Ingen betalning krävs",
		"checkout.no_payment.description": "Ordersumman är noll. Gå tillbaka till butiken för att slutföra beställningen.",
		"checkout.no_payment.action": "Tillbaka till butiken",
		"bonus.awards.preview": "Bonus med den här insättningen",
		"award.quantity.item": "{value} {name}",
		"error.payment_context_changed": "Köpuppgifterna har ändrats. Kontrollera dem och tryck på Betala igen.",
		"error.payment_creation_uncertain": "Vi kunde inte bekräfta om din betalning skapades. Kontakta handlaren för att kontrollera den befintliga betalningen innan du försöker igen.",
		"error.purchase_configuration_invalid": "Orderinformationen är inte tillgänglig. Kontakta handlaren för att korrigera konfigurationen."
	},
	da: {
		"offer.saving.amount": "Spar {amount}",
		"offer.saving.percentage": "Spar {percentage}",
		"offer.saving.both": "Spar {amount} ({percentage})",
		"offer.discount.amount": "{value} rabat",
		"offer.discount.percentage": "{value} rabat",
		"offer.choose": "Vælg et tilbud",
		"offer.choose.description": "Vælg et tilbud til denne betaling.",
		"offer.not_selected": "Intet tilbud valgt",
		"offer.selected.description": "Dit valgte tilbud er inkluderet i denne betaling.",
		"offer.none": "Fortsæt uden tilbud",
		"offer.terms": "Tilbudsvilkår",
		"checkout.unconfirmed": "Din ordrepris skal bekræftes, før du kan betale.",
		"checkout.expired": "Din ordrepris er udløbet. Opdater den, før du betaler.",
		"checkout.refresh": "Opdater ordre",
		"checkout.no_payment.title": "Ingen betaling påkrævet",
		"checkout.no_payment.description": "Dit ordrebeløb er nul. Gå tilbage til butikken for at gennemføre din ordre.",
		"checkout.no_payment.action": "Tilbage til butikken",
		"bonus.awards.preview": "Bonus ved denne indbetaling",
		"award.quantity.item": "{value} {name}",
		"error.payment_context_changed": "Købsoplysningerne er ændret. Gennemgå dem, og tryk på Betal igen.",
		"error.payment_creation_uncertain": "Vi kunne ikke bekræfte, om din betaling blev oprettet. Kontakt forhandleren for at kontrollere den eksisterende betaling, før du prøver igen.",
		"error.purchase_configuration_invalid": "Ordreoplysningerne er ikke tilgængelige. Kontakt forhandleren for at rette konfigurationen."
	},
	nb: {
		"offer.saving.amount": "Spar {amount}",
		"offer.saving.percentage": "Spar {percentage}",
		"offer.saving.both": "Spar {amount} ({percentage})",
		"offer.discount.amount": "{value} rabatt",
		"offer.discount.percentage": "{value} rabatt",
		"offer.choose": "Velg et tilbud",
		"offer.choose.description": "Velg et tilbud for denne betalingen.",
		"offer.not_selected": "Ingen tilbud valgt",
		"offer.selected.description": "Det valgte tilbudet er inkludert i denne betalingen.",
		"offer.none": "Fortsett uten tilbud",
		"offer.terms": "Tilbudsvilkår",
		"checkout.unconfirmed": "Ordreprisen må bekreftes før du kan betale.",
		"checkout.expired": "Ordreprisen er utløpt. Oppdater den før du betaler.",
		"checkout.refresh": "Oppdater ordre",
		"checkout.no_payment.title": "Ingen betaling kreves",
		"checkout.no_payment.description": "Ordrebeløpet er null. Gå tilbake til butikken for å fullføre bestillingen.",
		"checkout.no_payment.action": "Tilbake til butikken",
		"bonus.awards.preview": "Bonus ved dette innskuddet",
		"award.quantity.item": "{value} {name}",
		"error.payment_context_changed": "Kjøpsopplysningene er endret. Kontroller dem og trykk på Betal igjen.",
		"error.payment_creation_uncertain": "Vi kunne ikke bekrefte om betalingen ble opprettet. Kontakt forhandleren for å kontrollere den eksisterende betalingen før du prøver igjen.",
		"error.purchase_configuration_invalid": "Ordreopplysningene er ikke tilgjengelige. Kontakt forhandleren for å rette konfigurasjonen."
	},
	fi: {
		"offer.saving.amount": "Säästä {amount}",
		"offer.saving.percentage": "Säästä {percentage}",
		"offer.saving.both": "Säästä {amount} ({percentage})",
		"offer.discount.amount": "{value} alennusta",
		"offer.discount.percentage": "{value} alennusta",
		"offer.choose": "Valitse tarjous",
		"offer.choose.description": "Valitse tarjous tätä maksua varten.",
		"offer.not_selected": "Tarjousta ei ole valittu",
		"offer.selected.description": "Valitsemasi tarjous sisältyy tähän maksuun.",
		"offer.none": "Jatka ilman tarjousta",
		"offer.terms": "Tarjouksen ehdot",
		"checkout.unconfirmed": "Tilauksesi hinta on vahvistettava ennen maksamista.",
		"checkout.expired": "Tilauksesi hinta on vanhentunut. Päivitä se ennen maksamista.",
		"checkout.refresh": "Päivitä tilaus",
		"checkout.no_payment.title": "Maksua ei tarvita",
		"checkout.no_payment.description": "Tilauksesi loppusumma on nolla. Palaa kauppaan viimeistelemään tilauksesi.",
		"checkout.no_payment.action": "Palaa kauppaan",
		"bonus.awards.preview": "Bonus tästä talletuksesta",
		"award.quantity.item": "{value} {name}",
		"error.payment_context_changed": "Ostotiedot ovat muuttuneet. Tarkista ne ja paina Maksa uudelleen.",
		"error.payment_creation_uncertain": "Emme voineet vahvistaa, luotiinko maksusi. Ota yhteyttä kauppiaaseen olemassa olevan maksun tarkistamiseksi ennen uutta yritystä.",
		"error.purchase_configuration_invalid": "Tilaustiedot eivät ole saatavilla. Ota yhteyttä kauppiaaseen asetusten korjaamiseksi."
	},
	es: {
		"offer.saving.amount": "Ahorra {amount}",
		"offer.saving.percentage": "Ahorra {percentage}",
		"offer.saving.both": "Ahorra {amount} ({percentage})",
		"offer.discount.amount": "{value} de descuento",
		"offer.discount.percentage": "{value} de descuento",
		"offer.choose": "Elige una oferta",
		"offer.choose.description": "Selecciona una oferta para este pago.",
		"offer.not_selected": "Ninguna oferta seleccionada",
		"offer.selected.description": "La oferta seleccionada está incluida en este pago.",
		"offer.none": "Continuar sin oferta",
		"offer.terms": "Condiciones de la oferta",
		"checkout.unconfirmed": "El precio de tu pedido debe confirmarse antes de pagar.",
		"checkout.expired": "El precio de tu pedido ha caducado. Actualízalo antes de pagar.",
		"checkout.refresh": "Actualizar pedido",
		"checkout.no_payment.title": "No se requiere pago",
		"checkout.no_payment.description": "El total de tu pedido es cero. Vuelve a la tienda para completar tu pedido.",
		"checkout.no_payment.action": "Volver a la tienda",
		"bonus.awards.preview": "Bono con este depósito",
		"award.quantity.item": "{value} {name}",
		"error.payment_context_changed": "Los detalles de la compra han cambiado. Revísalos y vuelve a pulsar Pagar.",
		"error.payment_creation_uncertain": "No hemos podido confirmar si se ha creado tu pago. Contacta con el comercio para comprobar el pago existente antes de intentarlo de nuevo.",
		"error.purchase_configuration_invalid": "La información del pedido no está disponible. Contacta con el comercio para corregir la configuración."
	},
	fr: {
		"offer.saving.amount": "Économisez {amount}",
		"offer.saving.percentage": "Économisez {percentage}",
		"offer.saving.both": "Économisez {amount} ({percentage})",
		"offer.discount.amount": "{value} de réduction",
		"offer.discount.percentage": "{value} de réduction",
		"offer.choose": "Choisir une offre",
		"offer.choose.description": "Sélectionnez une offre pour ce paiement.",
		"offer.not_selected": "Aucune offre sélectionnée",
		"offer.selected.description": "Votre offre sélectionnée est incluse dans ce paiement.",
		"offer.none": "Continuer sans offre",
		"offer.terms": "Conditions de l’offre",
		"checkout.unconfirmed": "Le prix de votre commande doit être confirmé avant de payer.",
		"checkout.expired": "Le prix de votre commande a expiré. Actualisez-le avant de payer.",
		"checkout.refresh": "Actualiser la commande",
		"checkout.no_payment.title": "Aucun paiement requis",
		"checkout.no_payment.description": "Le montant de votre commande est nul. Retournez à la boutique pour terminer votre commande.",
		"checkout.no_payment.action": "Retourner à la boutique",
		"bonus.awards.preview": "Bonus avec ce dépôt",
		"award.quantity.item": "{value} {name}",
		"error.payment_context_changed": "Les détails de l’achat ont changé. Vérifiez-les et appuyez à nouveau sur Payer.",
		"error.payment_creation_uncertain": "Nous n’avons pas pu confirmer si votre paiement a été créé. Contactez le commerçant pour vérifier le paiement existant avant de réessayer.",
		"error.purchase_configuration_invalid": "Les informations de commande sont indisponibles. Contactez le commerçant pour corriger la configuration."
	},
	it: {
		"offer.saving.amount": "Risparmia {amount}",
		"offer.saving.percentage": "Risparmia {percentage}",
		"offer.saving.both": "Risparmia {amount} ({percentage})",
		"offer.discount.amount": "{value} di sconto",
		"offer.discount.percentage": "{value} di sconto",
		"offer.choose": "Scegli un’offerta",
		"offer.choose.description": "Seleziona un’offerta per questo pagamento.",
		"offer.not_selected": "Nessuna offerta selezionata",
		"offer.selected.description": "L’offerta selezionata è inclusa in questo pagamento.",
		"offer.none": "Continua senza offerta",
		"offer.terms": "Condizioni dell’offerta",
		"checkout.unconfirmed": "Il prezzo dell’ordine deve essere confermato prima del pagamento.",
		"checkout.expired": "Il prezzo dell’ordine è scaduto. Aggiornalo prima del pagamento.",
		"checkout.refresh": "Aggiorna ordine",
		"checkout.no_payment.title": "Nessun pagamento richiesto",
		"checkout.no_payment.description": "Il totale dell’ordine è zero. Torna al negozio per completare l’ordine.",
		"checkout.no_payment.action": "Torna al negozio",
		"bonus.awards.preview": "Bonus con questo deposito",
		"award.quantity.item": "{value} {name}",
		"error.payment_context_changed": "I dettagli dell’acquisto sono cambiati. Controllali e premi di nuovo Paga.",
		"error.payment_creation_uncertain": "Non è stato possibile confermare se il pagamento è stato creato. Contatta il commerciante per verificare il pagamento esistente prima di riprovare.",
		"error.purchase_configuration_invalid": "Le informazioni sull’ordine non sono disponibili. Contatta il commerciante per correggere la configurazione."
	},
	pt: {
		"offer.saving.amount": "Poupe {amount}",
		"offer.saving.percentage": "Poupe {percentage}",
		"offer.saving.both": "Poupe {amount} ({percentage})",
		"offer.discount.amount": "{value} de desconto",
		"offer.discount.percentage": "{value} de desconto",
		"offer.choose": "Escolha uma oferta",
		"offer.choose.description": "Selecione uma oferta para este pagamento.",
		"offer.not_selected": "Nenhuma oferta selecionada",
		"offer.selected.description": "A oferta selecionada está incluída neste pagamento.",
		"offer.none": "Continuar sem oferta",
		"offer.terms": "Condições da oferta",
		"checkout.unconfirmed": "O preço da encomenda tem de ser confirmado antes de pagar.",
		"checkout.expired": "O preço da encomenda expirou. Atualize-o antes de pagar.",
		"checkout.refresh": "Atualizar encomenda",
		"checkout.no_payment.title": "Não é necessário pagar",
		"checkout.no_payment.description": "O total da encomenda é zero. Volte à loja para concluir a encomenda.",
		"checkout.no_payment.action": "Voltar à loja",
		"bonus.awards.preview": "Bônus com este depósito",
		"award.quantity.item": "{value} {name}",
		"error.payment_context_changed": "Os dados da compra foram alterados. Reveja-os e prima Pagar novamente.",
		"error.payment_creation_uncertain": "Não foi possível confirmar se o pagamento foi criado. Contacte o comerciante para verificar o pagamento existente antes de tentar novamente.",
		"error.purchase_configuration_invalid": "As informações da encomenda não estão disponíveis. Contacte o comerciante para corrigir a configuração."
	},
	pl: {
		"offer.saving.amount": "Oszczędź {amount}",
		"offer.saving.percentage": "Oszczędź {percentage}",
		"offer.saving.both": "Oszczędź {amount} ({percentage})",
		"offer.discount.amount": "{value} rabatu",
		"offer.discount.percentage": "{value} rabatu",
		"offer.choose": "Wybierz ofertę",
		"offer.choose.description": "Wybierz ofertę dla tej płatności.",
		"offer.not_selected": "Nie wybrano oferty",
		"offer.selected.description": "Wybrana oferta jest uwzględniona w tej płatności.",
		"offer.none": "Kontynuuj bez oferty",
		"offer.terms": "Warunki oferty",
		"checkout.unconfirmed": "Cena zamówienia musi zostać potwierdzona przed zapłatą.",
		"checkout.expired": "Cena zamówienia wygasła. Odśwież ją przed zapłatą.",
		"checkout.refresh": "Odśwież zamówienie",
		"checkout.no_payment.title": "Płatność nie jest wymagana",
		"checkout.no_payment.description": "Suma zamówienia wynosi zero. Wróć do sklepu, aby dokończyć zamówienie.",
		"checkout.no_payment.action": "Wróć do sklepu",
		"bonus.awards.preview": "Bonus do tej wpłaty",
		"award.quantity.item": "{value} {name}",
		"error.payment_context_changed": "Dane zakupu uległy zmianie. Sprawdź je i ponownie naciśnij Zapłać.",
		"error.payment_creation_uncertain": "Nie udało się potwierdzić, czy płatność została utworzona. Skontaktuj się ze sprzedawcą, aby sprawdzić istniejącą płatność przed ponowną próbą.",
		"error.purchase_configuration_invalid": "Informacje o zamówieniu są niedostępne. Skontaktuj się ze sprzedawcą, aby poprawić konfigurację."
	},
	nl: {
		"offer.saving.amount": "Bespaar {amount}",
		"offer.saving.percentage": "Bespaar {percentage}",
		"offer.saving.both": "Bespaar {amount} ({percentage})",
		"offer.discount.amount": "{value} korting",
		"offer.discount.percentage": "{value} korting",
		"offer.choose": "Kies een aanbieding",
		"offer.choose.description": "Selecteer een aanbieding voor deze betaling.",
		"offer.not_selected": "Geen aanbieding geselecteerd",
		"offer.selected.description": "Je geselecteerde aanbieding is inbegrepen bij deze betaling.",
		"offer.none": "Doorgaan zonder aanbieding",
		"offer.terms": "Voorwaarden van de aanbieding",
		"checkout.unconfirmed": "Je bestelprijs moet worden bevestigd voordat je kunt betalen.",
		"checkout.expired": "Je bestelprijs is verlopen. Vernieuw deze voordat je betaalt.",
		"checkout.refresh": "Bestelling vernieuwen",
		"checkout.no_payment.title": "Geen betaling nodig",
		"checkout.no_payment.description": "Je besteltotaal is nul. Ga terug naar de winkel om je bestelling af te ronden.",
		"checkout.no_payment.action": "Terug naar de winkel",
		"bonus.awards.preview": "Bonus bij deze storting",
		"award.quantity.item": "{value} {name}",
		"error.payment_context_changed": "De aankoopgegevens zijn gewijzigd. Controleer ze en druk opnieuw op Betalen.",
		"error.payment_creation_uncertain": "We konden niet bevestigen of je betaling is aangemaakt. Neem contact op met de verkoper om de bestaande betaling te controleren voordat je het opnieuw probeert.",
		"error.purchase_configuration_invalid": "De bestelinformatie is niet beschikbaar. Neem contact op met de verkoper om de configuratie te corrigeren."
	},
	ja: {
		"offer.saving.amount": "{amount}お得",
		"offer.saving.percentage": "{percentage}お得",
		"offer.saving.both": "{amount}（{percentage}）お得",
		"offer.discount.amount": "{value}割引",
		"offer.discount.percentage": "{value}割引",
		"offer.choose": "特典を選択",
		"offer.choose.description": "この支払いに適用する特典を選択してください。",
		"offer.not_selected": "特典は選択されていません",
		"offer.selected.description": "選択した特典はこの支払いに含まれています。",
		"offer.none": "特典なしで続行",
		"offer.terms": "特典の利用条件",
		"checkout.unconfirmed": "お支払いの前に注文価格の確認が必要です。",
		"checkout.expired": "注文価格の有効期限が切れました。お支払いの前に更新してください。",
		"checkout.refresh": "注文を更新",
		"checkout.no_payment.title": "支払いは不要です",
		"checkout.no_payment.description": "注文の合計金額はゼロです。ショップに戻って注文を完了してください。",
		"checkout.no_payment.action": "ショップに戻る",
		"bonus.awards.preview": "今回の入金でもらえるボーナス",
		"award.quantity.item": "{name} {value}",
		"error.payment_context_changed": "購入内容が変更されました。内容を確認して、もう一度「支払う」を押してください。",
		"error.payment_creation_uncertain": "支払いが作成されたか確認できませんでした。再試行する前に、加盟店に連絡して既存の支払いを確認してください。",
		"error.purchase_configuration_invalid": "注文情報を利用できません。加盟店に連絡して設定の修正を依頼してください。"
	}
}, cp = {
	"error.amount_required": "Enter an amount.",
	"error.amount_invalid": "Enter a valid decimal amount.",
	"error.amount_must_be_positive": "Enter an amount greater than zero.",
	"error.amount_below_limit": "Amount is below the limit of {amount}",
	"error.amount_above_limit": "Amount is above the limit of {amount}",
	"error.insufficient_balance": "Insufficient balance.",
	"error.amount_unsupported_ranges": "Amount must be {ranges}.",
	"error.amount_no_supported_range": "No supported amount is available. Contact the merchant for help.",
	"error.amount_amountless_alternative": "Change the amount or choose a payment method that does not require one.",
	"error.amount_locked_amountless_alternative": "Choose a payment method that does not require an amount.",
	"error.amount_locked_recovery": "Return to the merchant to change the amount and try again.",
	"amount.range_up_to": "Greater than zero and at most {amount}",
	"amount.range_from": "At least {amount}"
}, lp = {
	de: { "error.insufficient_balance": "Unzureichendes Guthaben." },
	sv: { "error.insufficient_balance": "Otillräckligt saldo." },
	da: { "error.insufficient_balance": "Utilstrækkelig saldo." },
	nb: { "error.insufficient_balance": "Utilstrekkelig saldo." },
	fi: { "error.insufficient_balance": "Saldo ei riitä." },
	es: { "error.insufficient_balance": "Saldo insuficiente." },
	fr: { "error.insufficient_balance": "Solde insuffisant." },
	it: { "error.insufficient_balance": "Saldo insufficiente." },
	pt: { "error.insufficient_balance": "Saldo insuficiente." },
	pl: { "error.insufficient_balance": "Niewystarczające środki." },
	nl: { "error.insufficient_balance": "Onvoldoende saldo." },
	ja: { "error.insufficient_balance": "残高が不足しています。" }
}, up = {
	"account.unavailable": "Unavailable",
	"account.unavailable.status_label": "Status",
	"account.unavailable.description": "This saved payment method is unavailable. Choose another payment method."
}, dp = {
	de: {
		"account.unavailable.status_label": "Status",
		"account.unavailable": "Nicht verfügbar",
		"account.unavailable.description": "Diese gespeicherte Zahlungsmethode ist nicht verfügbar. Wählen Sie eine andere Zahlungsmethode."
	},
	sv: {
		"account.unavailable.status_label": "Status",
		"account.unavailable": "Inte tillgänglig",
		"account.unavailable.description": "Den här sparade betalningsmetoden är inte tillgänglig. Välj en annan betalningsmetod."
	},
	da: {
		"account.unavailable.status_label": "Status",
		"account.unavailable": "Ikke tilgængelig",
		"account.unavailable.description": "Denne gemte betalingsmetode er ikke tilgængelig. Vælg en anden betalingsmetode."
	},
	nb: {
		"account.unavailable.status_label": "Status",
		"account.unavailable": "Ikke tilgjengelig",
		"account.unavailable.description": "Denne lagrede betalingsmåten er ikke tilgjengelig. Velg en annen betalingsmåte."
	},
	fi: {
		"account.unavailable.status_label": "Tila",
		"account.unavailable": "Ei käytettävissä",
		"account.unavailable.description": "Tämä tallennettu maksutapa ei ole käytettävissä. Valitse toinen maksutapa."
	},
	es: {
		"account.unavailable.status_label": "Estado",
		"account.unavailable": "No disponible",
		"account.unavailable.description": "Este método de pago guardado no está disponible. Elige otro método de pago."
	},
	fr: {
		"account.unavailable.status_label": "Statut",
		"account.unavailable": "Indisponible",
		"account.unavailable.description": "Ce moyen de paiement enregistré est indisponible. Choisissez un autre moyen de paiement."
	},
	it: {
		"account.unavailable.status_label": "Stato",
		"account.unavailable": "Non disponibile",
		"account.unavailable.description": "Questo metodo di pagamento salvato non è disponibile. Scegli un altro metodo di pagamento."
	},
	pt: {
		"account.unavailable.status_label": "Estado",
		"account.unavailable": "Indisponível",
		"account.unavailable.description": "Este método de pagamento guardado não está disponível. Escolha outro método de pagamento."
	},
	pl: {
		"account.unavailable.status_label": "Status",
		"account.unavailable": "Niedostępna",
		"account.unavailable.description": "Ta zapisana metoda płatności jest niedostępna. Wybierz inną metodę płatności."
	},
	nl: {
		"account.unavailable.status_label": "Status",
		"account.unavailable": "Niet beschikbaar",
		"account.unavailable.description": "Deze opgeslagen betaalmethode is niet beschikbaar. Kies een andere betaalmethode."
	},
	ja: {
		"account.unavailable.status_label": "状態",
		"account.unavailable": "利用不可",
		"account.unavailable.description": "この保存済みの支払い方法は利用できません。別の支払い方法を選択してください。"
	}
}, fp = {
	en: "We could not load payment methods",
	da: "Vi kunne ikke indlæse betalingsmetoderne",
	de: "Die Zahlungsmethoden konnten nicht geladen werden",
	es: "No pudimos cargar los métodos de pago",
	fi: "Maksutapoja ei voitu ladata",
	fr: "Impossible de charger les moyens de paiement",
	it: "Non è stato possibile caricare i metodi di pagamento",
	ja: "お支払い方法を読み込めませんでした",
	nb: "Vi kunne ikke laste inn betalingsmåtene",
	nl: "We konden de betaalmethoden niet laden",
	pl: "Nie udało się załadować metod płatności",
	pt: "Não foi possível carregar os métodos de pagamento",
	sv: "Det gick inte att läsa in betalningsmetoderna"
}, pp = {
	en: "Try again",
	da: "Prøv igen",
	de: "Erneut versuchen",
	es: "Volver a intentar",
	fi: "Yritä uudelleen",
	fr: "Réessayer",
	it: "Riprova",
	ja: "もう一度試す",
	nb: "Prøv igjen",
	nl: "Opnieuw proberen",
	pl: "Spróbuj ponownie",
	pt: "Tentar novamente",
	sv: "Försök igen"
}, mp = (e) => ({
	"error.payment_types_unavailable": fp[e] ?? fp.en,
	"cta.retry": pp[e] ?? pp.en
}), hp = (e, t = "en", n = !1, r = !0) => {
	let i = t.split(/[-_]/)[0].toLowerCase(), a = i === "no" ? "nb" : i, o = {
		"wallet.loading": "Checking wallet availability…",
		"wallet.unavailable": "This wallet is unavailable. Choose another payment method.",
		"wallet.blocked": "Check your payment details to continue.",
		"wallet.processing": "Payment in progress…",
		"wallet.approval_failed": "We could not confirm your wallet approval. Try again or choose another payment method.",
		"wallet.invalid_amount": "This wallet cannot pay the amount shown. Check the amount or choose another payment method.",
		...mp(a),
		...cp,
		...lp[a],
		...dp[a] ?? up,
		...sp[a] ?? op
	}, s = (t) => {
		if (typeof t != "string" || t.length === 0 || !r) return !1;
		let n = e[t];
		return typeof n == "string" && n.length > 0;
	}, c = (t) => {
		if (typeof t != "string" || t.length === 0) return "";
		if (n) return t;
		if (!r) return "";
		let i = e[t];
		if (typeof i == "string" && i.length > 0) return i;
		let a = o[t];
		return typeof a == "string" && a.length > 0 ? a : t;
	}, l = (t) => {
		let i = Uo(t);
		if (i.length === 0) return "";
		if (n) return i.find((e) => e.length > 0) ?? "";
		if (!r) return "";
		let a = i.find(s);
		return a ? e[a] : Wo(o, i);
	}, u = (t) => {
		let i = Uo(t).filter((e) => e.length > 0);
		if (i.length === 0 || !r) return { value: "" };
		if (n) {
			let e = i[0] ?? "";
			return e ? {
				key: e,
				value: e
			} : { value: "" };
		}
		for (let t of [e, o]) for (let e of i) {
			let n = t[e];
			if (typeof n == "string" && n.length > 0) return {
				key: e,
				value: n
			};
		}
		let a = i.at(-1) ?? "";
		return a ? {
			key: a,
			value: a
		} : { value: "" };
	};
	return {
		translations: e,
		translateKey: c,
		translateKeys: l,
		resolveTextKey: (e) => u(e),
		resolveTextKeys: u,
		hasTranslation: s,
		isTranslationVisible: r
	};
}, gp = class extends Error {
	rejected;
	constructor(e, t) {
		super(e), this.rejected = t;
	}
}, _p = /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i, vp = (e) => e && typeof e == "object" && "error" in e && typeof e.error == "string" ? { error: e.error } : e instanceof Error && e.message ? { error: e.message } : { error: "error.payment_processing_failed" }, yp = async ({ body: e, path: t, attempt: n, creation: r, client: i, walletApproved: a = !1 }) => {
	try {
		if (!r.accepts(n)) throw Error("error.payment_processing_failed");
		let o = await Fo({
			body: e,
			path: t,
			client: i,
			signal: n.signal,
			throwOnError: !1,
			...a ? { redirect: "error" } : {}
		}), { data: s } = o, c = o.error, l = o.response?.status, u = l !== void 0 && [
			400,
			403,
			409,
			413
		].includes(l) && !(a && l === 409);
		if (c || u || a && l !== void 0 && l >= 400) throw new gp(vp(c).error, u);
		if (typeof s?.paymentId != "string" || !s.paymentId.trim() || s.paymentId !== s.paymentId.trim() || a && !_p.test(s.paymentId)) throw Error("error.payment_id_missing");
		return a ? { paymentId: s.paymentId } : s;
	} catch (e) {
		let t = e instanceof gp && e.rejected;
		throw new gp(a ? t ? "error.payment_processing_failed" : "error.payment_creation_uncertain" : vp(e).error, t);
	}
}, bp = (e) => ({
	method: e.method,
	selectedPaymentType: e.gotoPaymentType,
	currency: e.currency,
	initialAmount: e.initialAmount,
	selectedBonusCode: null,
	paymentFormDraft: null,
	comboViewFormDraft: null,
	hasAppliedGotoPaymentType: !1,
	entryDecision: null
}), xp = bp(s), Sp = () => {
	throw Error("setCashierState must be used within a Cashier provider");
}, Cp = {
	...s,
	...xp,
	setCashierState: Sp
}, wp = Ni(Cp), Tp = Ni(null), Ep = () => G(Tp), Dp = {
	"cta.choose_bonus": "offer.choose",
	"cta.interactive_prompt.choose_bonus.title": "offer.choose",
	"bonus.interactive_prompt.no_bonus": "offer.none",
	"bonus.no_bonus_selected": "offer.not_selected"
}, Op = Object.keys(Dp), kp = {
	da: [
		"Vælg bonus",
		"Vil du indløse en bonus?",
		"Fortsæt uden bonus",
		"Ingen bonus valgt"
	],
	de: [
		"Bonus wählen",
		"Möchtest du einen Bonus einlösen?",
		"Ohne Bonus fortfahren",
		"Kein Bonus ausgewählt"
	],
	default: [
		"Choose bonus",
		"Would you like to claim a bonus?",
		"Continue without a bonus",
		"No bonus selected"
	],
	es: [
		"Elige un bono",
		"¿Te gustaría reclamar un bono?",
		"Continuar sin bono",
		"Ningún bono seleccionado"
	],
	fi: [
		"Valitse bonus",
		"Haluaisitko lunastaa bonuksen?",
		"Jatka ilman bonusta",
		"Ei bonusta valittuna"
	],
	fr: [
		"Choisir un bonus",
		"Souhaitez-vous profiter d'un bonus ?",
		"Continuer sans bonus",
		"Aucun bonus sélectionné"
	],
	it: [
		"Scegli il bonus",
		"Vuoi riscattare un bonus?",
		"Continua senza bonus",
		"Nessun bonus selezionato"
	],
	ja: [
		"ボーナスを選択",
		"ボーナスを受け取りますか？",
		"ボーナスなしで続ける",
		"ボーナスが選択されていません"
	],
	nb: [
		"Velg bonus",
		"Vil du hente en bonus?",
		"Fortsett uten bonus",
		"Ingen bonus valgt"
	],
	nl: [
		"Kies bonus",
		"Wil je een bonus claimen?",
		"Doorgaan zonder bonus",
		"Geen bonus geselecteerd"
	],
	pl: [
		"Wybierz bonus",
		"Chcesz odebrać bonus?",
		"Kontynuuj bez bonusu",
		"Nie wybrano bonusu"
	],
	pt: [
		"Escolher bônus",
		"Você gostaria de resgatar um bônus?",
		"Continuar sem bônus",
		"Nenhum bônus selecionado"
	],
	sv: [
		"Välj bonus",
		"Vill du hämta en bonus?",
		"Fortsätt utan bonus",
		"Ingen bonus vald"
	]
};
function Ap(e, t, n) {
	let r = Op.indexOf(t);
	if (r === -1 || n === void 0) return !1;
	let i = e.split(/[-_]/)[0].toLowerCase(), a = i === "no" ? "nb" : i;
	return n === kp.default[r] || n === kp[a]?.[r];
}
// src/context/i18n.tsx
var jp = Ni({
	translations: {},
	translateKey: (e) => typeof e == "string" ? e : "",
	translateKeys: (e) => Uo(e).filter((e) => e.length > 0).at(-1) ?? "",
	resolveTextKey: (e) => typeof e == "string" && e.length > 0 ? {
		key: e,
		value: e
	} : { value: "" },
	resolveTextKeys: (e) => {
		let t = Uo(e).filter((e) => e.length > 0).at(-1);
		return t ? {
			key: t,
			value: t
		} : { value: "" };
	},
	hasTranslation: () => !1,
	isTranslationVisible: !0
});
function Mp({ children: e, translations: t, locale: n = "en", debug: r, isTranslationVisible: i }) {
	let a = K(() => hp(t, n, r, i), [
		t,
		n,
		r,
		i
	]);
	return /* @__PURE__ */ Y(jp.Provider, {
		value: a,
		children: e
	});
}
var Np = {
	"cta.interactive_prompt.choose_bonus.desc": "offer.choose.description",
	"bonus.terms.title": "offer.terms",
	"bonus.selected.desc": "offer.selected.description"
}, Pp = () => {
	let e = G(jp), { offers: t, locale: n } = G(wp);
	return K(() => {
		if (t === void 0) return e;
		let r = (t) => Uo(t).flatMap((t) => {
			let r = Dp[t];
			if (r) {
				let i = e.translations[t];
				return Ap(String(n), t, i) ? [r] : [r, t];
			}
			let i = Np[t];
			return i ? [i, t] : [t];
		});
		return {
			...e,
			translateKey: (t) => e.translateKeys(r(t)),
			resolveTextKey: (t) => e.resolveTextKeys(r(t)),
			translateKeys: (t) => e.translateKeys(r(t)),
			resolveTextKeys: (t) => e.resolveTextKeys(r(t))
		};
	}, [
		n,
		t,
		e
	]);
}, Fp = () => {
	let { hasTranslation: e, isTranslationVisible: t } = G(jp);
	return {
		hasTranslation: e,
		isTranslationVisible: t
	};
}, Ip = 25 ** 7, Lp = Math.PI, Rp = 180 / Lp, zp = Lp / 180;
function Bp(e) {
	let t = e * e;
	return t * t * t * e;
}
function Vp(e, t, { kL: n = 1, kC: r = 1, kH: i = 1 } = {}) {
	[e, t] = ei([e, t]);
	let [a, o, s] = $r.from(e), c = Si.from($r, [
		a,
		o,
		s
	])[1], [l, u, d] = $r.from(t), f = Si.from($r, [
		l,
		u,
		d
	])[1];
	c < 0 && (c = 0), f < 0 && (f = 0);
	let p = Bp((c + f) / 2), m = .5 * (1 - Math.sqrt(p / (p + Ip))), h = (1 + m) * o, g = (1 + m) * u, _ = Math.sqrt(h ** 2 + s ** 2), v = Math.sqrt(g ** 2 + d ** 2), y = h === 0 && s === 0 ? 0 : Math.atan2(s, h), b = g === 0 && d === 0 ? 0 : Math.atan2(d, g);
	y < 0 && (y += 2 * Lp), b < 0 && (b += 2 * Lp), y *= Rp, b *= Rp;
	let x = l - a, S = v - _, C = b - y, w = y + b, T = Math.abs(C), E;
	_ * v === 0 ? E = 0 : T <= 180 ? E = C : C > 180 ? E = C - 360 : C < -180 ? E = C + 360 : bi.warn("the unthinkable has happened");
	let D = 2 * Math.sqrt(v * _) * Math.sin(E * zp / 2), O = (a + l) / 2, k = (_ + v) / 2, A = Bp(k), j;
	j = _ * v === 0 ? w : T <= 180 ? w / 2 : w < 360 ? (w + 360) / 2 : (w - 360) / 2;
	let M = (O - 50) ** 2, N = 1 + .015 * M / Math.sqrt(20 + M), P = 1 + .045 * k, F = 1;
	F -= .17 * Math.cos((j - 30) * zp), F += .24 * Math.cos(2 * j * zp), F += .32 * Math.cos((3 * j + 6) * zp), F -= .2 * Math.cos((4 * j - 63) * zp);
	let I = 1 + .015 * k * F, L = 30 * Math.exp(-1 * ((j - 275) / 25) ** 2), R = 2 * Math.sqrt(A / (A + Ip)), ee = -1 * Math.sin(2 * L * zp) * R, z = (x / (n * N)) ** 2;
	return z += (S / (r * P)) ** 2, z += (D / (i * I)) ** 2, z += ee * (S / (r * P)) * (D / (i * I)), Math.sqrt(z);
}
// ../../node_modules/colorjs.io/src/deltaE/deltaEOK.js
function Hp(e, t) {
	[e, t] = ei([e, t]);
	let [n, r, i] = _i.from(e), [a, o, s] = _i.from(t), c = n - a, l = r - o, u = i - s;
	return Math.sqrt(c ** 2 + l ** 2 + u ** 2);
}
// ../../node_modules/colorjs.io/src/inGamut.js
var Up = 75e-6;
function Wp(e, t, { epsilon: n = Up } = {}) {
	e = ei(e), t ||= e.space, t = ti.get(t);
	let r = e.coords;
	return t !== e.space && (r = t.from(e)), t.inGamut(r, { epsilon: n });
}
// ../../node_modules/colorjs.io/src/to.js
function Z(e, t, { inGamut: n } = {}) {
	e = ei(e), t = ti.get(t);
	let r = t.from(e), i = {
		space: t,
		coords: r,
		alpha: e.alpha
	};
	return n && (i = Ig(i, n === !0 ? void 0 : n)), i;
}
Z.returns = "color";
// ../../node_modules/colorjs.io/src/getAll.js
function Gp(e, t) {
	e = ei(e);
	let n = ti.get(t, t?.space), r = t?.precision, i;
	return i = !n || e.space.equals(n) ? e.coords.slice() : n.from(e), r === void 0 ? i : i.map((e) => Qr(e, r));
}
// ../../node_modules/colorjs.io/src/get.js
function Kp(e, t) {
	if (e = ei(e), t === "alpha") return e.alpha ?? 1;
	let { space: n, index: r } = ti.resolveCoord(t, e.space);
	return Gp(e, n)[r];
}
// ../../node_modules/colorjs.io/src/setAll.js
function qp(e, t, n, r) {
	return e = ei(e), Array.isArray(t) && ([t, n, r] = [
		e.space,
		t,
		n
	]), t = ti.get(t), e.coords = t === e.space ? n.slice() : t.to(e.space, n), r !== void 0 && (e.alpha = r), e;
}
qp.returns = "color";
// ../../node_modules/colorjs.io/src/set.js
function Jp(e, t, n) {
	if (e = ei(e), arguments.length === 2 && mi(arguments[1]) === "object") {
		let t = arguments[1];
		for (let n in t) Jp(e, n, t[n]);
	} else if (typeof n == "function" && (n = n(Kp(e, t))), t === "alpha") e.alpha = n;
	else {
		let { space: r, index: i } = ti.resolveCoord(t, e.space), a = Gp(e, r);
		a[i] = n, qp(e, r, a);
	}
	return e;
}
Jp.returns = "color";
// ../../node_modules/colorjs.io/src/clone.js
function Yp(e) {
	return {
		space: e.space,
		coords: e.coords.slice(),
		alpha: e.alpha
	};
}
// ../../node_modules/colorjs.io/src/distance.js
function Xp(e, t, n = "lab") {
	n = ti.get(n);
	let r = n.from(e), i = n.from(t);
	return Math.sqrt(r.reduce((e, t, n) => {
		let r = i[n];
		return ii(t) || ii(r) ? e : e + (r - t) ** 2;
	}, 0));
}
// ../../node_modules/colorjs.io/src/deltaE/deltaE76.js
function Zp(e, t) {
	return Xp(e, t, "lab");
}
// ../../node_modules/colorjs.io/src/deltaE/deltaECMC.js
var Qp = Math.PI / 180;
function $p(e, t, { l: n = 2, c: r = 1 } = {}) {
	[e, t] = ei([e, t]);
	let [i, a, o] = $r.from(e), [, s, c] = Si.from($r, [
		i,
		a,
		o
	]), [l, u, d] = $r.from(t), f = Si.from($r, [
		l,
		u,
		d
	])[1];
	s < 0 && (s = 0), f < 0 && (f = 0);
	let p = i - l, m = s - f, h = a - u, g = o - d, _ = h ** 2 + g ** 2 - m ** 2, v = .511;
	i >= 16 && (v = .040975 * i / (1 + .01765 * i));
	let y = .0638 * s / (1 + .0131 * s) + .638, b;
	ii(c) && (c = 0), b = c >= 164 && c <= 345 ? .56 + Math.abs(.2 * Math.cos((c + 168) * Qp)) : .36 + Math.abs(.4 * Math.cos((c + 35) * Qp));
	let x = s ** 4, S = Math.sqrt(x / (x + 1900)), C = y * (S * b + 1 - S), w = (p / (n * v)) ** 2;
	return w += (m / (r * y)) ** 2, w += _ / C ** 2, Math.sqrt(w);
}
// ../../node_modules/colorjs.io/src/spaces/xyz-abs-d65.js
var em = 203, tm = new ti({
	id: "xyz-abs-d65",
	cssId: "--xyz-abs-d65",
	name: "Absolute XYZ D65",
	coords: {
		x: {
			refRange: [0, 9504.7],
			name: "Xa"
		},
		y: {
			refRange: [0, 1e4],
			name: "Ya"
		},
		z: {
			refRange: [0, 10888.3],
			name: "Za"
		}
	},
	base: fi,
	fromBase(e) {
		return e.map((e) => e * em);
	},
	toBase(e) {
		return e.map((e) => e / em);
	}
}), nm = 1.15, rm = .66, im = 2610 / 2 ** 14, am = 2 ** 14 / 2610, om = 3424 / 4096, sm = 2413 / 128, cm = 2392 / 128, lm = 1.7 * 2523 / 32, um = 32 / (1.7 * 2523), dm = -.56, fm = 16295499532821565e-27, pm = {
	XYZtoCone: [
		[
			.41478972,
			.579999,
			.014648
		],
		[
			-.20151,
			1.120649,
			.0531008
		],
		[
			-.0166008,
			.2648,
			.6684799
		]
	],
	ConetoXYZ: [
		[
			1.9242264357876067,
			-1.0047923125953657,
			.037651404030618
		],
		[
			.35031676209499907,
			.7264811939316552,
			-.06538442294808501
		],
		[
			-.09098281098284752,
			-.3127282905230739,
			1.5227665613052603
		]
	],
	ConetoIab: [
		[
			.5,
			.5,
			0
		],
		[
			3.524,
			-4.066708,
			.542708
		],
		[
			.199076,
			1.096799,
			-1.295875
		]
	],
	IabtoCone: [
		[
			1,
			.13860504327153927,
			.05804731615611883
		],
		[
			1,
			-.1386050432715393,
			-.058047316156118904
		],
		[
			1,
			-.09601924202631895,
			-.811891896056039
		]
	]
}, mm = new ti({
	id: "jzazbz",
	name: "Jzazbz",
	coords: {
		jz: {
			refRange: [0, 1],
			name: "Jz"
		},
		az: { refRange: [-.21, .21] },
		bz: { refRange: [-.21, .21] }
	},
	base: tm,
	M: pm,
	fromBase(e) {
		let [t, n, r] = e, i = nm * t - .1499999999999999 * r, a = rm * n - -.33999999999999997 * t, o = pi([
			i,
			a,
			r
		], pm.XYZtoCone).map(function(e) {
			let t = om + sm * wi(e / 1e4, im), n = 1 + cm * wi(e / 1e4, im);
			return wi(t / n, lm);
		}), [s, c, l] = pi(o, pm.ConetoIab);
		return [
			.43999999999999995 * s / (1 + dm * s) - fm,
			c,
			l
		];
	},
	toBase(e) {
		let [t, n, r] = e, i = (t + fm) / (.43999999999999995 - dm * (t + fm)), a = pi([
			i,
			n,
			r
		], pm.IabtoCone).map(function(e) {
			let t = om - wi(e, um), n = cm * wi(e, um) - sm;
			return 1e4 * wi(t / n, am);
		}), [o, s, c] = pi(a, pm.ConetoXYZ), l = (o + .1499999999999999 * c) / nm;
		return [
			l,
			(s + -.33999999999999997 * l) / rm,
			c
		];
	},
	formats: { jzazbz: { coords: [
		"<percentage> | <number>",
		"<number> | <percentage>",
		"<number> | <percentage>"
	] } }
}), hm = new ti({
	id: "jzczhz",
	name: "JzCzHz",
	coords: {
		jz: {
			refRange: [0, 1],
			name: "Jz"
		},
		cz: {
			refRange: [0, .26],
			name: "Chroma"
		},
		hz: {
			refRange: [0, 360],
			type: "angle",
			name: "Hue"
		}
	},
	base: mm,
	fromBase: Si.fromBase,
	toBase: Si.toBase,
	formats: { jzczhz: { coords: [
		"<percentage> | <number>",
		"<number> | <percentage>",
		"<number> | <angle>"
	] } }
});
// ../../node_modules/colorjs.io/src/deltaE/deltaEJz.js
function gm(e, t) {
	[e, t] = ei([e, t]);
	let [n, r, i] = hm.from(e), [a, o, s] = hm.from(t), c = n - a, l = r - o;
	ii(i) && ii(s) ? (i = 0, s = 0) : ii(i) ? i = s : ii(s) && (s = i);
	let u = i - s, d = 2 * Math.sqrt(r * o) * Math.sin(u / 2 * (Math.PI / 180));
	return Math.sqrt(c ** 2 + l ** 2 + d ** 2);
}
// ../../node_modules/colorjs.io/src/spaces/ictcp.js
var _m = 3424 / 4096, vm = 2413 / 128, ym = 2392 / 128, bm = 2610 / 16384, xm = 2523 / 32, Sm = 16384 / 2610, Cm = 32 / 2523, wm = {
	XYZtoLMS: [
		[
			.3592832590121217,
			.6976051147779502,
			-.035891593232029
		],
		[
			-.1920808463704993,
			1.100476797037432,
			.0753748658519118
		],
		[
			.0070797844607479,
			.0748396662186362,
			.8433265453898765
		]
	],
	LMStoIPT: [
		[
			2048 / 4096,
			2048 / 4096,
			0
		],
		[
			6610 / 4096,
			-13613 / 4096,
			7003 / 4096
		],
		[
			17933 / 4096,
			-17390 / 4096,
			-543 / 4096
		]
	],
	IPTtoLMS: [
		[
			.9999999999999998,
			.0086090370379328,
			.111029625003026
		],
		[
			.9999999999999998,
			-.0086090370379328,
			-.1110296250030259
		],
		[
			.9999999999999998,
			.5600313357106791,
			-.3206271749873188
		]
	],
	LMStoXYZ: [
		[
			2.0701522183894223,
			-1.3263473389671563,
			.2066510476294053
		],
		[
			.3647385209748072,
			.6805660249472273,
			-.0453045459220347
		],
		[
			-.0497472075358123,
			-.0492609666966131,
			1.1880659249923042
		]
	]
}, Tm = new ti({
	id: "ictcp",
	name: "ICTCP",
	coords: {
		i: {
			refRange: [0, 1],
			name: "I"
		},
		ct: {
			refRange: [-.5, .5],
			name: "CT"
		},
		cp: {
			refRange: [-.5, .5],
			name: "CP"
		}
	},
	base: tm,
	M: wm,
	fromBase(e) {
		return Em(pi(e, wm.XYZtoLMS));
	},
	toBase(e) {
		let t = Dm(e);
		return pi(t, wm.LMStoXYZ);
	},
	formats: { ictcp: { coords: [
		"<percentage> | <number>",
		"<number> | <percentage>",
		"<number> | <percentage>"
	] } }
});
function Em(e) {
	let t = e.map(function(e) {
		return ((_m + vm * (e / 1e4) ** bm) / (1 + ym * (e / 1e4) ** bm)) ** xm;
	});
	return pi(t, wm.LMStoIPT);
}
function Dm(e) {
	return pi(e, wm.IPTtoLMS).map(function(e) {
		return 1e4 * (Math.max(e ** Cm - _m, 0) / (vm - ym * e ** Cm)) ** Sm;
	});
}
// ../../node_modules/colorjs.io/src/deltaE/deltaEITP.js
function Om(e, t) {
	[e, t] = ei([e, t]);
	let [n, r, i] = Tm.from(e), [a, o, s] = Tm.from(t);
	return 720 * Math.sqrt((n - a) ** 2 + .25 * (r - o) ** 2 + (i - s) ** 2);
}
// ../../node_modules/colorjs.io/src/deltaE/deltaEOK2.js
function km(e, t) {
	[e, t] = ei([e, t]);
	let [n, r, i] = _i.from(e), [a, o, s] = _i.from(t), c = n - a, l = 2 * (r - o), u = 2 * (i - s);
	return Math.sqrt(c ** 2 + l ** 2 + u ** 2);
}
// ../../node_modules/colorjs.io/src/spaces/cam16.js
var Am = Zr.D65, jm = .42, Mm = 1 / jm, Nm = 2 * Math.PI, Pm = {
	cat16: [
		[
			.401288,
			.650173,
			-.051461
		],
		[
			-.250268,
			1.204414,
			.045854
		],
		[
			-.002079,
			.048952,
			.953127
		]
	],
	cat16Inv: [
		[
			1.8620678550872327,
			-1.0112546305316843,
			.14918677544445175
		],
		[
			.38752654323613717,
			.6214474419314753,
			-.008973985167612518
		],
		[
			-.015841498849333856,
			-.03412293802851557,
			1.0499644368778496
		]
	],
	m1: [
		[
			460,
			451,
			288
		],
		[
			460,
			-891,
			-261
		],
		[
			460,
			-220,
			-6300
		]
	]
}, Fm = {
	dark: [
		.8,
		.525,
		.8
	],
	dim: [
		.9,
		.59,
		.9
	],
	average: [
		1,
		.69,
		1
	]
}, Im = {
	h: [
		20.14,
		90,
		164.25,
		237.53,
		380.14
	],
	e: [
		.8,
		.7,
		1,
		1.2,
		.8
	],
	H: [
		0,
		100,
		200,
		300,
		400
	]
}, Lm = 180 / Math.PI, Rm = Math.PI / 180;
function zm(e, t) {
	return e.map((e) => {
		let n = wi(t * Math.abs(e) * .01, jm);
		return 400 * si(n, e) / (n + 27.13);
	});
}
function Bm(e, t) {
	let n = 100 / t * 27.13 ** Mm;
	return e.map((e) => {
		let t = Math.abs(e);
		return si(n * wi(t / (400 - t), Mm), e);
	});
}
function Vm(e) {
	let t = di(e);
	t <= Im.h[0] && (t += 360);
	let n = yi(Im.h, t) - 1, [r, i] = Im.h.slice(n, n + 2), [a, o] = Im.e.slice(n, n + 2), s = Im.H[n], c = (t - r) / a;
	return s + 100 * c / (c + (i - t) / o);
}
function Hm(e) {
	let t = (e % 400 + 400) % 400, n = Math.floor(.01 * t);
	t %= 100;
	let [r, i] = Im.h.slice(n, n + 2), [a, o] = Im.e.slice(n, n + 2);
	return di((t * (o * r - a * i) - 100 * r * o) / (t * (o - a) - 100 * o));
}
function Um(e, t, n, r, i) {
	let a = {};
	a.discounting = i, a.refWhite = e, a.surround = r;
	let o = e.map((e) => e * 100);
	a.la = t, a.yb = n;
	let s = o[1], c = pi(o, Pm.cat16), l = Fm[a.surround], u = l[0];
	a.c = l[1], a.nc = l[2];
	let d = (1 / (5 * a.la + 1)) ** 4;
	a.fl = d * a.la + .1 * (1 - d) * (1 - d) * Math.cbrt(5 * a.la), a.flRoot = a.fl ** .25, a.n = a.yb / s, a.z = 1.48 + Math.sqrt(a.n), a.nbb = .725 * a.n ** -.2, a.ncb = a.nbb;
	let f = i ? 1 : Math.max(Math.min(u * (1 - 1 / 3.6 * Math.exp((-a.la - 42) / 92)), 1), 0);
	a.dRgb = c.map((e) => li(1, s / e, f)), a.dRgbInv = a.dRgb.map((e) => 1 / e);
	let p = zm(c.map((e, t) => e * a.dRgb[t]), a.fl);
	return a.aW = a.nbb * (2 * p[0] + p[1] + .05 * p[2]), a;
}
var Wm = Um(Am, 64 / Math.PI * .2, 20, "average", !1);
function Gm(e, t) {
	if (!(e.J !== void 0 ^ e.Q !== void 0)) throw Error("Conversion requires one and only one: 'J' or 'Q'");
	if (!(e.C !== void 0 ^ e.M !== void 0 ^ e.s !== void 0)) throw Error("Conversion requires one and only one: 'C', 'M' or 's'");
	if (!(e.h !== void 0 ^ e.H !== void 0)) throw Error("Conversion requires one and only one: 'h' or 'H'");
	if (e.J === 0 || e.Q === 0) return [
		0,
		0,
		0
	];
	let n = 0;
	n = e.h === void 0 ? Hm(e.H) * Rm : di(e.h) * Rm;
	let r = Math.cos(n), i = Math.sin(n), a = 0;
	e.J === void 0 ? e.Q !== void 0 && (a = .25 * t.c * e.Q / ((t.aW + 4) * t.flRoot)) : a = wi(e.J, 1 / 2) * .1;
	let o = 0;
	e.C === void 0 ? e.M === void 0 ? e.s !== void 0 && (o = 4e-4 * e.s ** 2 * (t.aW + 4) / t.c) : o = e.M / t.flRoot / a : o = e.C / a;
	let s = wi(o * (1.64 - .29 ** t.n) ** -.73, 10 / 9), c = .25 * (Math.cos(n + 2) + 3.8), l = t.aW * wi(a, 2 / t.c / t.z), u = 5e4 / 13 * t.nc * t.ncb * c, d = l / t.nbb, f = 23 * (d + .305) * ri(s, 23 * u + s * (11 * r + 108 * i)), p = f * r, m = f * i, h = Bm(pi([
		d,
		p,
		m
	], Pm.m1).map((e) => e * 1 / 1403), t.fl);
	return pi(h.map((e, n) => e * t.dRgbInv[n]), Pm.cat16Inv).map((e) => e / 100);
}
function Km(e, t) {
	let n = e.map((e) => e * 100), r = zm(pi(n, Pm.cat16).map((e, n) => e * t.dRgb[n]), t.fl), i = r[0] + (-12 * r[1] + r[2]) / 11, a = (r[0] + r[1] - 2 * r[2]) / 9, o = (Math.atan2(a, i) % Nm + Nm) % Nm, s = .25 * (Math.cos(o + 2) + 3.8), c = 5e4 / 13 * t.nc * t.ncb * ri(s * Math.sqrt(i ** 2 + a ** 2), r[0] + r[1] + 1.05 * r[2] + .305), l = wi(c, .9) * (1.64 - .29 ** t.n) ** .73, u = t.nbb * (2 * r[0] + r[1] + .05 * r[2]), d = wi(u / t.aW, .5 * t.c * t.z), f = 100 * wi(d, 2), p = 4 / t.c * d * (t.aW + 4) * t.flRoot, m = l * d, h = m * t.flRoot, g = di(o * Lm), _ = Vm(g);
	return {
		J: f,
		C: m,
		h: g,
		s: 50 * wi(t.c * l / (t.aW + 4), 1 / 2),
		Q: p,
		M: h,
		H: _
	};
}
new ti({
	id: "cam16-jmh",
	cssId: "--cam16-jmh",
	name: "CAM16-JMh",
	coords: {
		j: {
			refRange: [0, 100],
			name: "J"
		},
		m: {
			refRange: [0, 105],
			name: "Colorfulness"
		},
		h: {
			refRange: [0, 360],
			type: "angle",
			name: "Hue"
		}
	},
	base: fi,
	M: Pm,
	fromBase(e) {
		this.ε === void 0 && (this.ε = Object.values(this.coords)[1].refRange[1] / 1e5);
		let t = Km(e, Wm), n = Math.abs(t.M) < this.ε;
		return [
			t.J,
			n ? 0 : t.M,
			n ? null : t.h
		];
	},
	toBase(e) {
		return Gm({
			J: e[0],
			M: e[1],
			h: e[2]
		}, Wm);
	}
});
// ../../node_modules/colorjs.io/src/spaces/hct.js
var qm = Zr.D65, Jm = 216 / 24389, Ym = 24389 / 27;
function Xm(e) {
	return 116 * (e > Jm ? Math.cbrt(e) : (Ym * e + 16) / 116) - 16;
}
function Zm(e) {
	return e > 8 ? ((e + 16) / 116) ** 3 : e / Ym;
}
function Qm(e, t) {
	let [n, r, i] = e, a = [], o = 0;
	if (i === 0) return [
		0,
		0,
		0
	];
	let s = Zm(i);
	o = i > 0 ? .00379058511492914 * i ** 2 + .608983189401032 * i + .9155088574762233 : 9514440756550361e-21 * i ** 2 + .08693057439788597 * i - 21.928975842194614;
	let c = 0, l = Infinity, u = [
		0,
		0,
		0
	];
	for (; c <= 15;) {
		a = Gm({
			J: o,
			C: r,
			h: n
		}, t);
		let e = Math.abs(a[1] - s);
		if (e < l) {
			if (e <= 2e-12) return a;
			u = a, l = e;
		}
		o -= (a[1] - s) * o / (2 * a[1]), c += 1;
	}
	return u;
}
function $m(e, t) {
	let n = Xm(e[1]);
	if (n === 0) return [
		0,
		0,
		0
	];
	let r = Km(e, eh);
	return [
		di(r.h),
		r.C,
		n
	];
}
var eh = Um(qm, 200 / Math.PI * Zm(50), Zm(50) * 100, "average", !1), th = new ti({
	id: "hct",
	name: "HCT",
	coords: {
		h: {
			refRange: [0, 360],
			type: "angle",
			name: "Hue"
		},
		c: {
			refRange: [0, 145],
			name: "Colorfulness"
		},
		t: {
			refRange: [0, 100],
			name: "Tone"
		}
	},
	base: fi,
	fromBase(e) {
		this.ε === void 0 && (this.ε = Object.values(this.coords)[1].refRange[1] / 1e5);
		let t = $m(e, eh);
		return t[1] < this.ε && (t[1] = 0, t[0] = null), t;
	},
	toBase(e) {
		return Qm(e, eh);
	},
	formats: { color: {
		id: "--hct",
		coords: [
			"<number> | <angle>",
			"<percentage> | <number>",
			"<percentage> | <number>"
		]
	} }
}), nh = Math.PI / 180, rh = [
	1,
	.007,
	.0228
];
function ih(e) {
	e[1] < 0 && (e = th.fromBase(th.toBase(e)));
	let t = Math.log(Math.max(1 + rh[2] * e[1] * eh.flRoot, 1)) / rh[2], n = e[0] * nh, r = t * Math.cos(n), i = t * Math.sin(n);
	return [
		e[2],
		r,
		i
	];
}
function ah(e, t) {
	[e, t] = ei([e, t]);
	let [n, r, i] = ih(th.from(e)), [a, o, s] = ih(th.from(t));
	return Math.sqrt((n - a) ** 2 + (r - o) ** 2 + (i - s) ** 2);
}
// ../../node_modules/colorjs.io/src/spaces/helmlab.js
var { cos: Q, sin: $, sqrt: oh, atan2: sh, exp: ch, abs: lh, pow: uh, PI: dh } = Math, fh = [
	[
		1.000042977349746,
		20718877053183e-18,
		-4361018085669474e-20
	],
	[
		26946201090235744e-21,
		.9999906145080147,
		-14898828405401079e-21
	],
	[
		-7941753620756204e-21,
		12875204405137254e-21,
		.9997859822609763
	]
], ph = [
	[
		.9999570254019492,
		-2071874272730964e-20,
		4361733292468361e-20
	],
	[
		-2694517763358666e-20,
		1.000009385946497,
		1490098223546482e-20
	],
	[
		7943459292954202e-21,
		-1287824596735154e-20,
		1.000214063706999
	]
], mh = [
	[
		.7212986433113499,
		.45344826541531813,
		-.19288975751942616
	],
	[
		-.788211869495579,
		1.795241376757236,
		.0876172451181785
	],
	[
		-.0917700599912156,
		.45765588659459255,
		1.2922045513917677
	]
], hh = [
	[
		1.065107295808859,
		-.3150044075301121,
		.1803492381741039
	],
	[
		.4721107713837796,
		.4271995765962455,
		.04150680489380985
	],
	[
		-.09156391926309541,
		-.1736709363194979,
		.7719790382558294
	]
], gh = [
	.47229813098762524,
	.5149184096354483,
	.5113233386366979
], _h = [
	2.1173067060606283,
	1.9420552485353544,
	1.9557096741686448
], vh = {
	CAT_TO_HELM: fh,
	CAT_FROM_HELM: ph,
	M1: mh,
	M1_INV: hh,
	M2: [
		[
			-.26355622180094096,
			.4168322883703174,
			.4926763141656403
		],
		[
			1.8897570508777322,
			-3.1212232034205774,
			1.0421666921060384
		],
		[
			.3585108617962056,
			1.7694028193790368,
			-1.4120626067695372
		]
	],
	M2_INV: [
		[
			.9183897822815021,
			.5232051237088666,
			.7065804598090856
		],
		[
			1.0899090574433026,
			.07005324849041904,
			.4319776874787044
		],
		[
			1.598895729264209,
			.22061850068770233,
			.012506037355220951
		]
	]
}, yh = -.02833024015436984, bh = -.21131429516166544, xh = .2189784817615645, Sh = -.06871898981942523, Ch = .005506053349515315, wh = -.0641329861299175, Th = -.053592461436994296, Eh = -.00954137464208059, Dh = .2676231133101982, Oh = .8934892185255707, kh = .7173169828841472, Ah = .6915224124600773, jh = .48647127559605596, Mh = .9853124591201782, Nh = .5385456675962418, Ph = .12508858146241716, Fh = .6768950256217603, Ih = -.4963251525324449, Lh = -.09564696283240552, Rh = -.029053748937210654, zh = 1.3346761652952872, Bh = -.1698908144723919, Vh = -.195370576218515, Hh = .5330819227283227, Uh = .08863325582067766, Wh = .9365540137751136, Gh = .13789738139719568, Kh = .061650260197979936, qh = .0641970862504494, Jh = -.027401052793571013, Yh = -.09900209889026965, Xh = .059635520647228726, Zh = -.013586499967803128, Qh = .2253393118474472, $h = -1.5239477450767043, eg = -1.751157310240011, tg = -.43576378069144767, ng = 1.060094063845983, rg = .47931193034584496, ig = -.2622579649434462, ag = .13610794232685908, og = .1168702235362288, sg = -.01617739641422492, cg = .038145638815030566, lg = -28.2 * dh / 180, ug = Q(lg), dg = $(lg);
function fg(e) {
	return yh * Q(e) + bh * $(e) + xh * Q(2 * e) + Sh * $(2 * e) + Ch * Q(3 * e) + wh * $(3 * e) + Th * Q(4 * e) + Eh * $(4 * e);
}
function pg(e) {
	return .02833024015436984 * $(e) + bh * Q(e) + -2 * xh * $(2 * e) + 2 * Sh * Q(2 * e) + -3 * Ch * $(3 * e) + 3 * wh * Q(3 * e) + -4 * Th * $(4 * e) + 4 * Eh * Q(4 * e);
}
function mg(e) {
	return ch(Vh * Q(e) + Hh * $(e) + Uh * Q(2 * e) + Wh * $(2 * e) + Gh * Q(3 * e) + Kh * $(3 * e) + qh * Q(4 * e) + Jh * $(4 * e));
}
function hg(e) {
	let t = e - .5;
	return ch(oi(-30, $h * t + eg * t * t, 30));
}
function gg(e, t) {
	let n = tg * Q(e) + ng * $(e) + rg * Q(2 * e) + ig * $(2 * e);
	return ch(oi(-30, (t - .5) * n, 30));
}
function _g(e) {
	return ch(ag * Q(e) + og * $(e) + sg * Q(2 * e) + cg * $(2 * e));
}
function vg(e) {
	return 1 + Yh * Q(e) + Xh * $(e) + Zh * Q(2 * e) + Qh * $(2 * e);
}
function yg(e, t) {
	let n = e * (1 - e), r = e + Nh * n + Ph * n * (.5 - e) + Fh * n * n;
	return r += n * (Ih * Q(t) + Lh * $(t)), r;
}
function bg(e, t) {
	let n = Ih * Q(t) + Lh * $(t), r = e;
	for (let t = 0; t < 15; t++) {
		let t = r * (1 - r), i = 1 - 2 * r, a = r + (Nh + n) * t + Ph * t * (.5 - r) + Fh * t * t - e, o = 1 + (Nh + n) * i + Ph * (i * (.5 - r) - t) + Fh * 2 * t * i;
		lh(o) < 1e-10 && (o = 1), r -= a / o;
	}
	return r;
}
function xg(e, t) {
	let n = Rh + zh * Q(t) + Bh * $(t), r = e < 1 ? 1 - e : 0, i = n * e * r * r;
	return e * ch(oi(-30, i, 30));
}
function Sg(e, t) {
	let n = Rh + zh * Q(t) + Bh * $(t), r = e;
	for (let t = 0; t < 12; t++) {
		let t = r < 1 ? 1 - r : 0, i = n * r * t * t, a = ch(oi(-30, i, 30)), o = r * a - e, s = n * t * (1 - 3 * r), c = a * (1 + r * s);
		lh(c) < 1e-10 && (c = 1), r -= o / c;
	}
	return r;
}
var Cg = function(e) {
	let t = pi(e, vh.CAT_TO_HELM), [n, r, i] = pi(t, vh.M1), a = wi(n, gh[0]), o = wi(r, gh[1]), s = wi(i, gh[2]), [c, l, u] = pi([
		a,
		o,
		s
	], vh.M2), d = sh(u, l), f = oh(l * l + u * u), p = fg(d), m = d + p;
	l = f * Q(m), u = f * $(m);
	let h = Dh * uh(oh(l * l + u * u), oi(.01, Oh, 10)), g = sh(u, l), _ = 1 + kh * Q(g) + Ah * $(g) + jh * Q(2 * g) + Mh * $(2 * g);
	c += h * _, d = sh(u, l), c = yg(c, d), d = sh(u, l), c = xg(c, d), d = sh(u, l);
	let v = mg(d);
	l *= v, u *= v, d = sh(u, l), f = oh(l * l + u * u);
	let y = vg(d), b = f > 0 ? uh(f, y) : 0;
	l = b * Q(d), u = b * $(d);
	let x = hg(c);
	l *= x, u *= x, d = sh(u, l);
	let S = gg(d, c);
	l *= S, u *= S, d = sh(u, l), c *= _g(d);
	let C = l * ug - u * dg, w = l * dg + u * ug;
	return [
		c,
		C,
		w
	];
}, wg = function(e) {
	let [t, n, r] = e, i = n * ug + r * dg, a = -n * dg + r * ug;
	n = i, r = a;
	let o = sh(r, n);
	t /= _g(o), o = sh(r, n);
	let s = gg(o, t);
	n /= s, r /= s;
	let c = hg(t);
	n /= c, r /= c, o = sh(r, n);
	let l = oh(n * n + r * r), u = vg(o), d = l > 0 ? uh(l, 1 / u) : 0;
	n = d * Q(o), r = d * $(o), o = sh(r, n);
	let f = mg(o);
	n /= f, r /= f, o = sh(r, n), t = Sg(t, o), o = sh(r, n), t = bg(t, o);
	let p = Dh * uh(oh(n * n + r * r), oi(.01, Oh, 10)), m = sh(r, n), h = 1 + kh * Q(m) + Ah * $(m) + jh * Q(2 * m) + Mh * $(2 * m);
	t -= p * h;
	let g = sh(r, n);
	l = oh(n * n + r * r);
	let _ = g;
	for (let e = 0; e < 8; e++) {
		let e = _ + fg(_) - g, t = 1 + pg(_);
		lh(t) < 1e-10 && (t = 1), _ -= e / t;
	}
	n = l * Q(_), r = l * $(_);
	let [v, y, b] = pi([
		t,
		n,
		r
	], vh.M2_INV), x = wi(v, _h[0]), S = wi(y, _h[1]), C = wi(b, _h[2]), w = pi([
		x,
		S,
		C
	], vh.M1_INV);
	return pi(w, vh.CAT_FROM_HELM);
}, Tg = new ti({
	id: "helmlab-metric",
	name: "Helmlab MetricSpace",
	cssId: "--helmlab-metric",
	coords: {
		l: {
			refRange: [0, 1.6],
			name: "Lightness"
		},
		a: { refRange: [-1.5, 1.5] },
		b: { refRange: [-1.5, 1.5] }
	},
	white: "D65",
	base: fi,
	M: vh,
	fromBase(e) {
		return Cg(e);
	},
	toBase(e) {
		return wg(e);
	}
}), Eg = -.9155125151657894, Dg = 2.9268353744941558, Og = 3.966003089807536, kg = 1.9737081170404969, Ag = 52.473130649294724, jg = .47897301074925214;
function Mg(e, t) {
	[e, t] = ei([e, t]);
	let [n, r, i] = Tg.from(e), [a, o, s] = Tg.from(t), c = n - a, l = r - o, u = i - s, d = 1 + Eg * ((n + a) * .5 - .5) ** 2, f = 1 + Dg * ((Math.sqrt(r ** 2 + i ** 2) + Math.sqrt(o ** 2 + s ** 2)) * .5), p = (c ** 2 / d ** 2 + Og * (l ** 2 + u ** 2) / f ** 2) ** (kg / 2);
	return (p / (1 + Ag * p)) ** jg;
}
// ../../node_modules/colorjs.io/src/deltaE/index.js
var Ng = {
	deltaE76: Zp,
	deltaECMC: $p,
	deltaE2000: Vp,
	deltaEJz: gm,
	deltaEITP: Om,
	deltaEOK: Hp,
	deltaEOK2: km,
	deltaEHCT: ah,
	deltaEHelmlab: Mg
};
// ../../node_modules/colorjs.io/src/toGamut.js
function Pg(e) {
	return Math.max(parseFloat(`1e${(e ? Math.floor(Math.log10(Math.abs(e))) : 0) - 2}`), 1e-6);
}
var Fg = {
	hct: {
		method: "hct.c",
		jnd: 2,
		deltaEMethod: "hct",
		blackWhiteClamp: {}
	},
	"hct-tonal": {
		method: "hct.c",
		jnd: 0,
		deltaEMethod: "hct",
		blackWhiteClamp: {
			channel: "hct.t",
			min: 0,
			max: 100
		}
	}
};
function Ig(e, { method: t = bi.gamut_mapping, space: n = void 0, deltaEMethod: r = "", jnd: i = 2, blackWhiteClamp: a = void 0 } = {}) {
	if (e = ei(e), ai(arguments[1]) ? n = arguments[1] : n ||= e.space, n = ti.get(n), Wp(e, n, { epsilon: 0 })) return e;
	let o;
	if (t === "css") o = Rg(e, { space: n });
	else if (t === "raytrace") o = Bg(e, { space: n });
	else {
		if (t !== "clip") {
			Object.prototype.hasOwnProperty.call(Fg, t) && ({method: t, jnd: i, deltaEMethod: r, blackWhiteClamp: a} = Fg[t]);
			let s = Vp;
			if (r !== "") {
				for (let e in Ng) if ("deltae" + r.toLowerCase() === e.toLowerCase()) {
					s = Ng[e];
					break;
				}
			}
			i === 0 && (i = 1e-16);
			let c = Ig(Z(e, n), {
				method: "clip",
				space: n
			});
			if (s(e, c) > i) {
				if (a && Object.keys(a).length === 3) {
					let t = ti.resolveCoord(a.channel), n = Kp(Z(e, t.space), t.id);
					if (ii(n) && (n = 0), n >= a.max) return Z({
						space: "xyz-d65",
						coords: Zr.D65
					}, e.space);
					if (n <= a.min) return Z({
						space: "xyz-d65",
						coords: [
							0,
							0,
							0
						]
					}, e.space);
				}
				let r = ti.resolveCoord(t), c = r.space, l = r.id, u = Z(e, c);
				u.coords.forEach((e, t) => {
					ii(e) && (u.coords[t] = 0);
				});
				let d = (r.range || r.refRange)[0], f = Pg(i), p = d, m = Kp(u, l);
				for (; m - p > f;) {
					let e = Yp(u);
					e = Ig(e, {
						space: n,
						method: "clip"
					}), s(u, e) - i < f ? p = Kp(u, l) : m = Kp(u, l), Jp(u, l, (p + m) / 2);
				}
				o = Z(u, n);
			} else o = c;
		} else o = Z(e, n);
		if (t === "clip" || !Wp(o, n, { epsilon: 0 })) {
			let e = Object.values(n.coords).map((e) => e.range || []);
			o.coords = o.coords.map((t, n) => {
				let [r, i] = e[n];
				return r !== void 0 && (t = Math.max(r, t)), i !== void 0 && (t = Math.min(t, i)), t;
			});
		}
	}
	return n !== e.space && (o = Z(o, e.space)), e.coords = o.coords, e;
}
Ig.returns = "color";
var Lg = {
	WHITE: {
		space: _i,
		coords: [
			1,
			0,
			0
		],
		alpha: 1
	},
	BLACK: {
		space: _i,
		coords: [
			0,
			0,
			0
		],
		alpha: 1
	}
};
function Rg(e, { space: t } = {}) {
	let n = .02, r = 1e-4;
	if (e = ei(e), t ||= e.space, t = ti.get(t), t.isUnbounded) return Z(e, t);
	let i = Z(e, Ci), a = i.coords[0];
	if (a >= 1) {
		let n = Z(Lg.WHITE, t);
		return n.alpha = e.alpha, Z(n, t);
	}
	if (a <= 0) {
		let n = Z(Lg.BLACK, t);
		return n.alpha = e.alpha, Z(n, t);
	}
	if (Wp(i, t, { epsilon: 0 })) return Z(i, t);
	function o(e) {
		let n = Z(e, t), r = Object.values(t.coords);
		return n.coords = n.coords.map((e, t) => {
			if ("range" in r[t]) {
				let [n, i] = r[t].range;
				return oi(n, e, i);
			}
			return e;
		}), n;
	}
	let s = 0, c = i.coords[1], l = !0, u = Yp(i), d = o(u), f = Hp(d, u);
	if (f < n) return d;
	for (; c - s > r;) {
		let e = (s + c) / 2;
		if (u.coords[1] = e, l && Wp(u, t, { epsilon: 0 })) s = e;
		else if (d = o(u), f = Hp(d, u), f < n) {
			if (n - f < r) break;
			l = !1, s = e;
		} else c = e;
	}
	return d;
}
function zg(e, t, n = [
	0,
	0,
	0
], r = [
	1,
	1,
	1
]) {
	let i = Infinity, a = -Infinity, o = [];
	for (let s = 0; s < 3; s++) {
		let c = e[s], l = t[s] - c, u = n[s], d = r[s];
		if (o.push(l), Math.abs(l) > 1e-12) {
			let e = 1 / l, t = (u - c) * e, n = (d - c) * e;
			a = Math.max(Math.min(t, n), a), i = Math.min(Math.max(t, n), i);
		} else if (c < u || c > d) return [];
	}
	return a > i || i < 0 || (a < 0 && (a = i), !isFinite(a)) ? [] : [
		e[0] + o[0] * a,
		e[1] + o[1] * a,
		e[2] + o[2] * a
	];
}
function Bg(e, { space: t } = {}) {
	if (e = ei(e), t ||= e.space, t = ti.get(t), t.isUnbounded) return Z(e, t);
	let n = Z(e, Ci), [r, i, a] = n.coords;
	if (r >= 1) {
		let n = Z(Lg.WHITE, t);
		return n.alpha = e.alpha, Z(n, t);
	}
	if (r <= 0) {
		let n = Z(Lg.BLACK, t);
		return n.alpha = e.alpha, Z(n, t);
	}
	let o = t, s = t.rgbGamut;
	if (s !== void 0 && (t = s), !ni(t, xi)) throw Error("An RGB gamut is required");
	let [c, l] = Object.values(t.coords)[0].range, u = [
		l,
		l,
		l
	], d = t.linearGamut;
	d !== void 0 && (l = Z({
		space: t,
		coords: u,
		alpha: e.alpha
	}, d).coords[0], u = [
		l,
		l,
		l
	], t = d, c = Object.values(t.coords)[0].range[0]);
	let f = [
		c,
		c,
		c
	], p = Z(n, t);
	if (!p.coords.every((e) => c <= e && e <= l)) {
		let e = Z({
			space: Ci,
			coords: [
				r,
				0,
				a
			]
		}, t).coords, n = c + 1e-12, i = l - 1e-12, o = p.coords;
		for (let s = 0; s < 4; s++) {
			if (s) {
				let e = Z(p, Ci);
				e.coords[0] = r, e.coords[2] = a, p = Z(e, t);
			}
			let c = zg(e, p.coords, f, u);
			if (c.length === 0) {
				p.coords = [...o];
				break;
			}
			s && p.coords.every((e) => n < e && e < i) && (e = [...p.coords]), o = c, p.coords = [...c];
		}
	}
	p = Z(p, o);
	let m = Object.values(o.coords);
	return p.coords = p.coords.map((e, t) => {
		if ("range" in m[t]) {
			let [n, r] = m[t].range;
			return oi(n, e, r);
		}
		return e;
	}), p;
}
// ../../node_modules/colorjs.io/src/serialize.js
function Vg(e, t = {}) {
	let { precision: n = bi.precision, format: r, inGamut: i = !0, coords: a, alpha: o, commas: s } = t, c, l = ei(e), u = r, d = l.parseMeta;
	d && !r && (d.format.canSerialize() && (r = d.format, u = d.formatId), a ??= d.types, o ??= d.alphaType, s ??= d.commas), u && (r = l.space.getFormat(r) ?? ti.findFormat(u)), r || (r = l.space.getFormat("default") ?? ti.DEFAULT_FORMAT, u = r.name), r && r.space && r.space !== l.space && (l = Z(l, r.space));
	let f = l.coords.slice();
	if (i ||= r.toGamut, i && !Wp(l) && (f = Ig(Yp(l), i === !0 ? void 0 : i).coords), r.type === "custom") {
		if (r.serialize) c = r.serialize(f, l.alpha, t);
		else throw TypeError(`format ${u} can only be used to parse colors, not for serialization`);
	} else {
		let e = r.name || "color", t = r.serializeCoords(f, n, a);
		if (e === "color") {
			let e = r.id || r.ids?.[0] || l.space.cssId || l.space.id;
			t.unshift(e);
		}
		let i = l.alpha;
		o !== void 0 && typeof o != "object" && (o = typeof o == "string" ? { type: o } : { include: o });
		let u = o?.type ?? "<number>", d = o?.include === !0 || r.alpha === !0 || o?.include !== !1 && r.alpha !== !1 && i < 1, p = "";
		if (s ??= r.commas, d) {
			if (n !== null) {
				let e;
				u === "<percentage>" && (e = "%", i *= 100), i = ui(i, {
					precision: n,
					unit: e
				});
			}
			p = `${s ? "," : " /"} ${i}`;
		}
		c = `${e}(${t.join(s ? ", " : " ")}${p})`;
	}
	return c;
}
// ../ui-foundation/src/lib/composeAutofillPaint.ts
function Hg(e) {
	let t = null;
	for (let n of [...e].reverse()) {
		let e = hi(n);
		if (!e) return null;
		if (e.a === 0) continue;
		if (e.a === 1) {
			t = n;
			continue;
		}
		if (!t) return null;
		let r = Vg({
			...ci(n),
			alpha: 1
		}, { precision: 8 }), i = Number((e.a * 100).toPrecision(12));
		t = `color-mix(in srgb, ${r} ${String(i)}%, ${t})`;
	}
	return t;
}
// ../cashier-ui/src/cashierWidth.ts
var Ug = "mx-auto w-full max-w-[var(--pc-size-cashier-max-width,36rem)]", Wg = `pc-geometry ${Ug} ${Yt}`, Gg = "8px", Kg = "var(--pc-color-background, var(--pc-resolved-theme-background, var(--pc-resolved-theme-surface)))", qg = [
	"linear-gradient(",
	"to bottom,",
	`${Kg} 0%,`,
	`${Kg} 8%,`,
	`color-mix(in srgb, ${Kg} 92%, transparent) 16%,`,
	`color-mix(in srgb, ${Kg} 78%, transparent) 26%,`,
	`color-mix(in srgb, ${Kg} 40%, transparent) 42%,`,
	`color-mix(in srgb, ${Kg} 18%, transparent) 64%,`,
	`color-mix(in srgb, ${Kg} 6%, transparent) 84%,`,
	`color-mix(in srgb, ${Kg} 0%, transparent) 100%`,
	")"
].join(" "), Jg = {
	height: Gg,
	backgroundImage: [
		"linear-gradient(",
		"to bottom,",
		`color-mix(in srgb, ${Kg} 0%, transparent) 0%,`,
		`color-mix(in srgb, ${Kg} 6%, transparent) 16%,`,
		`color-mix(in srgb, ${Kg} 18%, transparent) 36%,`,
		`color-mix(in srgb, ${Kg} 40%, transparent) 58%,`,
		`color-mix(in srgb, ${Kg} 78%, transparent) 74%,`,
		`color-mix(in srgb, ${Kg} 92%, transparent) 84%,`,
		`${Kg} 92%,`,
		`${Kg} 100%`,
		")"
	].join(" "),
	backgroundRepeat: "no-repeat",
	backgroundSize: "100% 100%"
}, Yg = {
	height: Gg,
	backgroundImage: qg,
	backgroundRepeat: "no-repeat",
	backgroundSize: "100% 100%"
};
// ../cashier-ui/src/CashierLoadingView.tsx
function Xg(e) {
	return /* @__PURE__ */ Y(wn, {
		label: e.label,
		message: e.message,
		testId: e.testId,
		delayMs: e.delayMs,
		iconSlot: e.iconSlot,
		onVisibleChange: e.onVisibleChange,
		className: "pc-cashier__fullscreen-loader",
		indicatorSize: "lg",
		indicatorTone: "accent"
	});
}
// ../cashier-ui/src/StickyHeaderStack.tsx
var Zg = (e) => {
	let t = e.parentElement;
	for (; t;) {
		let e = window.getComputedStyle(t).overflowY;
		if (/(auto|scroll|overlay)/.test(e)) return t;
		t = t.parentElement;
	}
	return window;
}, Qg = (e) => e === window, $g = {
	height: 0,
	canStick: !1,
	stuck: !1
};
function e_(e) {
	let [t, n] = J(null), [r, i] = J(null), [a, o] = J($g);
	return Hi(() => {
		if (!e || !t || !r) return;
		let n = Zg(t), i = 0, a = !0, s = 0, c = () => {
			if (i = 0, a) {
				let e = r.getAttribute("data-stuck");
				r.removeAttribute("data-stuck"), s = r.getBoundingClientRect().height, e !== null && r.setAttribute("data-stuck", e), a = !1;
			}
			let e = Qg(n), c = e ? 0 : n.getBoundingClientRect().top + n.clientTop, l = e ? window.innerHeight : n.clientHeight, u = s > 0 && s < l, d = {
				height: s,
				canStick: u,
				stuck: u && t.getBoundingClientRect().top < c - 1
			};
			o((e) => e.height === d.height && e.canStick === d.canStick && e.stuck === d.stuck ? e : d);
		}, l = () => {
			i ||= requestAnimationFrame(c);
		}, u = () => {
			a = !0, l();
		};
		c(), n.addEventListener("scroll", l, { passive: !0 }), window.addEventListener("resize", u, { passive: !0 }), document.fonts?.addEventListener("loadingdone", u);
		let d = typeof ResizeObserver > "u" ? void 0 : new ResizeObserver(u);
		d?.observe(r), Qg(n) || d?.observe(n);
		let f = new MutationObserver(u);
		return f.observe(r, {
			childList: !0,
			characterData: !0,
			subtree: !0,
			attributes: !0,
			attributeFilter: ["class", "style"]
		}), () => {
			cancelAnimationFrame(i), n.removeEventListener("scroll", l), window.removeEventListener("resize", u), document.fonts?.removeEventListener("loadingdone", u), d?.disconnect(), f.disconnect();
		};
	}, [
		t,
		e,
		r
	]), {
		setAnchor: n,
		setHeader: i,
		...e ? a : $g
	};
}
function t_({ sticky: e = !1, className: t, children: n }) {
	let { setAnchor: r, setHeader: i, height: a, canStick: o, stuck: s } = e_(e);
	return n ? /* @__PURE__ */ X(Wi, { children: [/* @__PURE__ */ Y("div", {
		"data-pc-ui": "",
		ref: r,
		"aria-hidden": "true",
		className: "h-0 shrink-0"
	}), /* @__PURE__ */ Y("div", {
		"data-pc-ui": "",
		className: V("w-full shrink-0 pointer-events-none", o ? "sticky top-0 z-40" : "relative"),
		style: o ? { height: a } : void 0,
		children: /* @__PURE__ */ X("div", {
			"data-pc-ui": "",
			ref: i,
			"data-stuck": s ? "true" : void 0,
			"data-pc-scroll-obstruction": s ? "top" : void 0,
			className: V("relative group flex flex-col w-full pointer-events-auto bg-[var(--pc-color-background,var(--pc-resolved-theme-background,var(--pc-resolved-theme-surface)))]", t),
			children: [n, /* @__PURE__ */ Y("div", {
				"data-pc-ui": "",
				"aria-hidden": "true",
				"data-slot": "sticky-header-stack-fade",
				"data-pc-scroll-obstruction": s ? "top" : void 0,
				style: Yg,
				className: V("pointer-events-none absolute inset-x-0 top-full", !s && "hidden")
			})]
		})
	})] }) : null;
}
// ../cashier-ui/src/CashierScreenView.tsx
function n_({ id: e, className: t, contentId: n, contentClassName: r, header: i, stickyHeader: a = !1, fitted: o, fullHeight: s, constrainWidth: c = !0, children: l }) {
	let u = c ? Ug : void 0, d = i ? /* @__PURE__ */ Y("div", {
		"data-pc-ui": "",
		className: u,
		children: i
	}) : null;
	return /* @__PURE__ */ X("div", {
		"data-pc-ui": "",
		id: e,
		className: V([
			"flex flex-col",
			s && "min-h-0 flex-1",
			t
		]),
		children: [d && (a ? /* @__PURE__ */ Y(t_, {
			sticky: !0,
			children: d
		}) : d), /* @__PURE__ */ Y("div", {
			"data-pc-ui": "",
			id: n,
			className: V([
				"pc-geometry wrap-anywhere flex flex-col",
				u,
				s && "min-h-0 flex-1",
				a && !s && "pbe-[var(--pc-resolved-space-inset-spacious,1.5rem)]",
				!o && ["px-[var(--pc-resolved-space-inset-compact,0.5rem)] @sm:px-[var(--pc-resolved-space-inset,1rem)]", "rounded-[var(--pc-radius-lg)]"],
				r
			]),
			children: l
		})]
	});
}
// src/context/domHooks.tsx
var r_ = "pc-cashier", i_ = (e) => e.replace(/^-+|-+$/g, ""), a_ = (e, t = "item") => {
	let n = i_((typeof e == "string" ? e : "").toLowerCase().replace(/[^a-z0-9]+/g, "-"));
	return n.length > 0 ? n : t;
}, o_ = () => {
	let e = /* @__PURE__ */ new Map(), t = /* @__PURE__ */ new Set();
	return (n, r = "item") => {
		let i = a_(n, r), a = (e.get(i) ?? 0) + 1, o = a === 1 ? i : `${i}-${a.toString()}`;
		for (; t.has(o);) a += 1, o = `${i}-${a.toString()}`;
		return e.set(i, a), t.add(o), o;
	};
}, s_ = (e) => {
	let t = (e, t = "item") => a_(e, t), n = (n, r) => {
		let i = t(n, "slot"), a = r?.slug ? t(r.slug, r.fallbackSlug ?? "item") : null;
		return a ? `${e}-${i}-${a}` : `${e}-${i}`;
	}, r = (e, n) => {
		let r = `${r_}__${t(e, "slot")}`, i = n?.slug ? t(n.slug, n.fallbackSlug ?? "item") : null;
		return i ? `${r} ${r}--${i}` : r;
	};
	return {
		prefix: e,
		baseClass: r_,
		id: n,
		className: r,
		attrs: (e, n) => {
			let i = t(e, "slot"), a = n?.slug ? t(n.slug, n.fallbackSlug ?? "item") : null, o = n?.part ? t(n.part, n.fallbackPart ?? "part") : null;
			return {
				className: r(e, n),
				"data-pc-slot": i,
				...a ? { "data-pc-slug": a } : {},
				...o ? { "data-pc-part": o } : {}
			};
		},
		token: t
	};
}, c_ = s_(r_), l_ = Ni(c_), u_ = (e) => {
	if (!e) return null;
	let t = a_(e, "");
	return t.length > 0 ? t : null;
};
function d_({ prefix: e, children: t }) {
	let n = u_(e) ?? r_, r = K(() => s_(n), [n]);
	return /* @__PURE__ */ Y(l_.Provider, {
		value: r,
		children: t
	});
}
var f_ = () => G(l_);
new Intl.Segmenter(void 0, { granularity: "grapheme" });
// ../ui/src/lib/RecordFieldPrimitives.tsx
var p_ = {
	sm: "text-sm",
	xs: "text-xs"
};
V(p_.sm, "font-medium text-[var(--pc-resolved-theme-foreground)]"), V(p_.sm, "text-[var(--pc-resolved-theme-foreground)]", "break-words [overflow-wrap:anywhere]"), V("pc-pseudo-mono", p_.sm, "text-[var(--pc-resolved-theme-foreground)]", "break-words [overflow-wrap:anywhere]"), V("block min-w-0 max-w-full overflow-hidden text-ellipsis whitespace-nowrap"), Pi(function(e, t) {
	let n = e["aria-expanded"];
	return /* @__PURE__ */ Y(br, {
		...e,
		ref: t,
		appearance: "ghost",
		variant: "neutral",
		size: "sm",
		iconOnly: !0,
		"data-active": !1,
		leadingIcon: n === !0 || n === "true" ? /* @__PURE__ */ Y(Fe, {}) : /* @__PURE__ */ Y(Rr, { className: "rtl:rotate-180" })
	});
});
// ../../node_modules/@base-ui/react/field/control/FieldControl.mjs
var m_ = /*#__PURE__*/ U.forwardRef(function(e, t) {
	let { render: n, className: r, id: i, name: a, value: o, disabled: s = !1, onValueChange: c, defaultValue: l, autoFocus: u = !1, style: d, ...f } = e, { state: p, name: m, disabled: h, setTouched: g, setDirty: _, validityData: v, setFocused: y, setFilled: b, validationMode: x, validation: S } = ze(), { clearErrors: C, elementRef: w, submitCountRef: T } = Te(), E = h || s, D = m ?? a, O = {
		...p,
		disabled: E
	}, { labelId: k } = Ke(), A = At({ id: i }), [j] = Ft({
		controlled: o,
		default: l,
		name: "FieldControl",
		state: "value"
	}), M = o !== void 0, N = M ? j : void 0, P = N == null ? void 0 : String(N), F = Gn(() => S.inputRef.current?.value);
	we(S.inputRef, A, P, F, !E, a), qn(() => {
		let e = P ?? S.inputRef.current?.value;
		e !== void 0 && b(e !== "");
	}, [
		P,
		S.inputRef,
		b
	]), nt(P, () => {
		P !== void 0 && (C(D), _(P !== (v.initialValue ?? "")), S.change(P));
	});
	let I = U.useRef(null), L = mr();
	return qn(() => {
		u && I.current === Cr(Mr(I.current)) && y(!0);
	}, [u, y]), nr("input", e, {
		ref: [t, I],
		state: O,
		props: [
			{
				id: A,
				disabled: E,
				name: D,
				ref: S.inputRef,
				"aria-labelledby": k,
				autoFocus: u,
				...M ? { value: N } : { defaultValue: l },
				onChange(e) {
					let t = e.currentTarget.value, n = vr(kr, e.nativeEvent);
					c?.(t, n), M || (_(t !== (v.initialValue ?? "")), b(t !== ""), !e.nativeEvent.defaultPrevented && !n.isCanceled && (C(D), S.change(t)));
				},
				onFocus() {
					y(!0);
				},
				onBlur(e) {
					if (g(!0), y(!1), x === "onBlur") {
						let t = e.currentTarget.value;
						S.commit(t), M && queueMicrotask(() => {
							let e = S.inputRef.current?.value;
							e !== void 0 && e !== t && e !== (v.initialValue ?? "") && S.commit(e);
						});
					}
				},
				onKeyDown(e) {
					if (e.currentTarget.tagName === "INPUT" && e.key === "Enter") {
						g(!0);
						let t = e.currentTarget.value, n = e.currentTarget.form;
						if (n && n === w.current && !e.defaultPrevented) {
							let t = e.currentTarget, n = T.current;
							L.start(0, () => {
								T.current === n && S.commit(t.value);
							});
						} else S.commit(t);
					}
				}
			},
			f,
			(e) => S.getValidationProps(E, e)
		],
		stateAttributesMapping: be
	});
});
process.env.NODE_ENV !== "production" && (m_.displayName = "FieldControl");
// ../../node_modules/@base-ui/react/input/Input.mjs
var h_ = /*#__PURE__*/ U.forwardRef(function(e, t) {
	return /*#__PURE__*/ Y(m_, {
		ref: t,
		...e
	});
});
process.env.NODE_ENV !== "production" && (h_.displayName = "Input");
// ../ui-foundation/src/lib/adopted/input.tsx
var g_ = U.forwardRef(function({ className: e, type: t, ...n }, r) {
	return /* @__PURE__ */ Y(h_, {
		ref: r,
		type: t,
		"data-slot": "input",
		className: H("pc-chat-input bg-[var(--pc-color-input-background,var(--pc-palette-input-background))] border-[var(--pc-color-input-border,var(--pc-internal-input-border,var(--pc-resolved-input-border)))] focus-visible:border-[var(--pc-color-input-focus-border,var(--pc-palette-input-focus-border))] focus-visible:ring-[var(--pc-color-input-focus-ring)] aria-invalid:ring-[var(--pc-color-input-invalid-focus-ring)] aria-invalid:border-[var(--pc-color-destructive-surface)] dark:aria-invalid:border-[var(--pc-color-destructive-surface)]/50 rounded-[var(--pc-radius-input,var(--pc-radius-2xl))] border py-1 text-base file:text-sm file:font-medium focus-visible:ring-3 aria-invalid:ring-3 md:text-sm w-full min-w-0 outline-none file:inline-flex file:border-0 file:bg-transparent file:text-[var(--pc-resolved-theme-foreground)] placeholder:text-[var(--pc-color-foreground-muted)] disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 h-[var(--pc-size-input-height,2rem)] px-[var(--pc-space-input-padding-x,0.625rem)] transition-[color,box-shadow,background-color] file:h-6", e),
		...n
	});
});
// ../ui-foundation/src/lib/InputGroup.tsx
function __({ className: e, ...t }) {
	return /* @__PURE__ */ Y("div", {
		"data-pc-ui": "",
		"data-slot": "input-group",
		role: "group",
		className: H("group/input-group pc-ui__field pc-chat-input-group bg-[var(--pc-color-input-background,var(--pc-palette-input-background))] border-[var(--pc-color-input-border,var(--pc-internal-input-border,var(--pc-resolved-input-border)))] has-[[data-slot=input-group-control]:focus-visible]:border-[var(--pc-color-input-focus-border,var(--pc-palette-input-focus-border))] has-[[data-slot=input-group-control]:focus-visible]:ring-[var(--pc-color-input-focus-ring)] has-[[data-slot][aria-invalid=true]]:ring-[var(--pc-color-input-invalid-focus-ring)] has-[[data-slot][aria-invalid=true]]:border-[var(--pc-color-destructive-surface)] rounded-[var(--pc-radius-button)] has-[>[data-align=block-end]]:rounded-[var(--pc-radius-input)] has-[>[data-align=block-start]]:rounded-[var(--pc-radius-input)] has-[>textarea]:rounded-[var(--pc-radius-input-multiline)] border in-data-[slot=combobox-content]:focus-within:border-inherit in-data-[slot=combobox-content]:focus-within:ring-0 has-[[data-slot=input-group-control]:focus-visible]:ring-3 has-[[data-slot][aria-invalid=true]]:ring-3 has-[>[data-align=block-end]]:h-auto has-[>[data-align=block-end]]:flex-col has-[>[data-align=block-start]]:h-auto has-[>[data-align=block-start]]:flex-col has-[>[data-align=block-end]]:[&>input]:pt-3 has-[>[data-align=block-start]]:[&>input]:pb-3 has-[>[data-align=inline-end]]:[&>input]:pr-1.5 has-[>[data-align=inline-start]]:[&>input]:pl-1.5 relative flex w-full min-w-0 items-center outline-none has-[>textarea]:h-auto h-[var(--pc-size-input-height,2.25rem)] forced-colors:has-[[data-slot=input-group-control]:focus-visible]:outline-2 forced-colors:has-[[data-slot=input-group-control]:focus-visible]:outline-solid forced-colors:has-[[data-slot=input-group-control]:focus-visible]:outline-offset-2 forced-colors:has-[[data-slot=input-group-control]:focus-visible]:outline-[CanvasText]", Ue, Pe, e),
		...t
	});
}
var v_ = Qt("pc-chat-input-group-addon text-[var(--pc-color-foreground-muted)] **:data-[slot=kbd]:bg-[var(--pc-color-foreground-muted)]/10 h-auto gap-2 text-sm font-medium group-data-[disabled=true]/input-group:opacity-50 **:data-[slot=kbd]:rounded-[var(--pc-radius-input,var(--pc-radius-2xl))] **:data-[slot=kbd]:px-1.5 [&>svg:not([class*=size-])]:size-4 flex cursor-text items-center justify-center select-none py-2.5", {
	variants: { align: {
		"inline-start": "pc-chat-input-group-addon-align-inline-start order-first pl-3 has-[>button]:-ml-1 has-[>kbd]:-ml-1",
		"inline-end": "pc-chat-input-group-addon-align-inline-end order-last pr-3 has-[>button]:-mr-1 has-[>kbd]:-mr-1",
		"block-start": "pc-chat-input-group-addon-align-block-start order-first w-full justify-start px-3 pt-3 group-has-[>input]/input-group:pt-3.5 [.border-b]:pb-3.5",
		"block-end": "pc-chat-input-group-addon-align-block-end order-last w-full justify-start px-3 pb-3 group-has-[>input]/input-group:pb-3.5 [.border-t]:pt-3.5"
	} },
	defaultVariants: { align: "inline-start" }
});
function y_({ className: e, align: t = "inline-start", ...n }) {
	return /* @__PURE__ */ Y("div", {
		"data-pc-ui": "",
		role: "group",
		"data-slot": "input-group-addon",
		"data-align": t,
		className: H(v_({ align: t }), e),
		onClick: (e) => {
			e.target.closest("button") || e.currentTarget.parentElement?.querySelector("input, textarea")?.focus();
		},
		...n
	});
}
var b_ = U.forwardRef(function({ className: e, ...t }, n) {
	return /* @__PURE__ */ Y(g_, {
		ref: n,
		"data-slot": "input-group-control",
		className: H("pc-chat-input-group-input rounded-none border-0 bg-transparent shadow-none ring-0 focus-visible:ring-0 aria-invalid:ring-0 dark:bg-transparent flex-1", e),
		...t
	});
}), x_ = Pi(function({ label: e, placeholder: t, value: n, disabled: r, onChange: i, density: a = "compact", ...o }, s) {
	let c = Bi(), l = q(null), u = typeof e == "string" ? e : void 0, [d, f] = J(""), p = n === void 0 ? d : String(n ?? "");
	return /* @__PURE__ */ X(__, {
		className: a === "compact" ? "h-8" : void 0,
		"data-disabled": r || void 0,
		children: [
			e && u === void 0 && /* @__PURE__ */ Y("span", {
				"data-pc-ui": "",
				id: c,
				className: "sr-only",
				children: e
			}),
			/* @__PURE__ */ Y(b_, {
				...o,
				ref: (e) => {
					l.current = e, Et(s, e);
				},
				type: "search",
				"aria-label": u,
				"aria-labelledby": e && u === void 0 ? c : void 0,
				placeholder: t || u,
				value: p,
				onChange: (e) => {
					n === void 0 && f(e.currentTarget.value), i?.(e);
				},
				disabled: r,
				autoComplete: "off",
				spellCheck: !1,
				className: Ie
			}),
			/* @__PURE__ */ Y(y_, { children: /* @__PURE__ */ Y(Ei, { "aria-hidden": "true" }) }),
			p && !r && /* @__PURE__ */ Y(y_, {
				align: "inline-end",
				children: /* @__PURE__ */ Y(He, {
					label: u?.trim() ? `Clear ${u}` : "Clear",
					onClear: () => {
						ve(l.current);
					}
				})
			})
		]
	});
});
Li(function({ label: e = "Search", placeholder: t = "Search", appearance: n = "pane", onSearchChange: r }) {
	let [i, a] = J(""), [o, s] = J(!1);
	return zi(() => {
		if (o) return;
		let e = i.trim();
		if (!e) {
			r("");
			return;
		}
		let t = window.setTimeout(() => {
			Ri(() => {
				r(e);
			});
		}, 160);
		return () => {
			window.clearTimeout(t);
		};
	}, [
		i,
		o,
		r
	]), /* @__PURE__ */ Y("div", {
		"data-pc-ui": "",
		"data-slot": "pane-search",
		className: n === "pane" ? "shrink-0 border-b border-[var(--pc-color-border)] bg-[var(--pc-resolved-theme-surface)] p-[var(--pc-resolved-space-inset-compact,0.5rem)]" : void 0,
		children: /* @__PURE__ */ Y(x_, {
			density: "default",
			label: e,
			placeholder: t,
			value: i,
			onChange: (e) => {
				a(e.currentTarget.value);
			},
			onCompositionStart: () => {
				s(!0);
			},
			onCompositionEnd: (e) => {
				a(e.currentTarget.value), s(!1);
			},
			onKeyDown: (e) => {
				e.key === "Enter" && e.preventDefault();
			}
		})
	});
}), V("[background:var(--pc-color-outline-surface,transparent)]", "text-[var(--pc-resolved-theme-foreground)]");
// ../../node_modules/@base-ui/react/collapsible/root/stateAttributesMapping.mjs
var S_ = {
	...Tn,
	...hr
}, C_ = /*#__PURE__*/ U.forwardRef(function(e, t) {
	let { render: n, className: r, defaultOpen: i = !1, disabled: a = !1, onOpenChange: o, open: s, style: c, ...l } = e, u = Gn(o), d = yn({
		open: s,
		defaultOpen: i,
		onOpenChange: u,
		disabled: a
	}), f = U.useMemo(() => ({
		open: d.open,
		disabled: d.disabled,
		transitionStatus: d.transitionStatus
	}), [
		d.open,
		d.disabled,
		d.transitionStatus
	]), p = U.useMemo(() => ({
		...d,
		onOpenChange: u,
		state: f
	}), [
		d,
		u,
		f
	]), m = nr("div", e, {
		state: f,
		ref: t,
		props: l,
		stateAttributesMapping: S_
	});
	return /*#__PURE__*/ Y(In.Provider, {
		value: p,
		children: m
	});
});
process.env.NODE_ENV !== "production" && (C_.displayName = "CollapsibleRoot");
// ../../node_modules/@base-ui/react/collapsible/trigger/CollapsibleTrigger.mjs
var w_ = {
	..._n,
	...hr
}, T_ = /*#__PURE__*/ U.forwardRef(function(e, t) {
	let { panelId: n, open: r, handleTrigger: i, state: a, disabled: o } = zn(), { className: s, disabled: c = o, render: l, nativeButton: u = !0, style: d, ...f } = e, { getButtonProps: p, buttonRef: m } = Nr({
		disabled: c,
		focusableWhenDisabled: !0,
		native: u
	});
	return nr("button", e, {
		state: a,
		ref: [t, m],
		props: [
			{
				"aria-controls": r ? n : void 0,
				"aria-expanded": r,
				onClick: i
			},
			f,
			p
		],
		stateAttributesMapping: w_
	});
});
process.env.NODE_ENV !== "production" && (T_.displayName = "CollapsibleTrigger");
// ../../node_modules/@base-ui/react/collapsible/panel/CollapsiblePanelCssVars.mjs
var E_ = "--collapsible-panel-height", D_ = "--collapsible-panel-width", O_ = /*#__PURE__*/ U.forwardRef(function(e, t) {
	let { className: n, hiddenUntilFound: r, keepMounted: i, render: a, id: o, style: s, ...c } = e;
	/* istanbul ignore else -- `process.env.NODE_ENV` is a build-time constant under test */
	process.env.NODE_ENV !== "production" && U.useEffect(() => {
		r && i === !1 && tr("The `keepMounted={false}` prop on `Collapsible.Panel` is ignored when `hiddenUntilFound` is enabled, since the panel must remain mounted while closed.");
	}, [r, i]);
	let { defaultPanelId: l, mounted: u, onOpenChange: d, open: f, setMounted: p, setPanelIdState: m, setOpen: h, state: g, transitionStatus: _ } = zn(), v = r ?? !1, y = i ?? !1, b = o || void 0, x = b ?? l;
	qn(() => (m((e) => b ?? (e === null ? void 0 : e)), () => {
		m((e) => e === b ? null : e);
	}), [b, m]);
	let { height: S, props: C, ref: w, shouldPreventOpenAnimation: T, shouldRender: E, transitionStatus: D, width: O } = En({
		externalRef: t,
		hiddenUntilFound: v,
		id: x,
		keepMounted: y,
		mounted: u,
		onOpenChange: d,
		open: f,
		setMounted: p,
		setOpen: h,
		transitionStatus: _
	}), k = {
		...g,
		transitionStatus: D
	}, A = rr(s, k), j = nr("div", {
		...e,
		style: void 0
	}, {
		state: k,
		ref: w,
		props: [
			C,
			{ style: {
				[E_]: S === void 0 ? "auto" : `${S}px`,
				[D_]: O === void 0 ? "auto" : `${O}px`
			} },
			c,
			A ? { style: A } : void 0,
			T ? { style: { animationName: "none" } } : void 0
		],
		stateAttributesMapping: S_
	});
	return E ? j : null;
});
process.env.NODE_ENV !== "production" && (O_.displayName = "CollapsiblePanel");
// ../ui-foundation/src/lib/sidebar-menu.tsx
var k_ = {
	default: "pc-sidebar-menu-button-size-default h-9 text-sm",
	sm: "pc-sidebar-menu-button-size-sm h-8 text-xs",
	lg: "pc-sidebar-menu-button-size-lg h-14 text-sm"
}, A_ = V("bg-transparent text-[var(--pc-resolved-theme-foreground)]", "hover:[background:var(--pc-color-depth-2)] active:[background:var(--pc-color-depth-2)]", "focus-visible:ring-[var(--pc-color-input-focus-ring,var(--pc-color-border))]", "disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50"), j_ = Pi(function({ isActive: e = !1, size: t = "default", className: n, render: r, ...i }, a) {
	return cn({
		defaultTagName: "button",
		render: r,
		ref: a,
		props: {
			type: r ? void 0 : "button",
			"data-pc-ui": "",
			"data-slot": "sidebar-menu-button",
			"data-sidebar": "menu-button",
			"data-size": t,
			"data-active": e || void 0,
			className: H("pc-sidebar-menu-button peer/menu-button group/menu-button flex w-full min-w-0 items-center gap-2 overflow-hidden rounded-[var(--pc-radius-xl)] pe-3 py-2 text-start outline-hidden cursor-pointer focus-visible:ring-2 [&_svg]:size-4 [&_svg]:shrink-0", "ps-[calc(var(--pc-sidebar-row-inset,0.75rem)+var(--pc-sidebar-row-depth,0)*var(--pc-sidebar-indent-step,1.5rem))]", "data-active:[background:var(--pc-color-depth-2)] data-active:font-medium", A_, k_[t], n),
			...i
		}
	});
});
Pi(function({ showOnHover: e = !1, tooltipLabel: t, className: n, ...r }, i) {
	let a = /* @__PURE__ */ Y("button", {
		type: "button",
		ref: i,
		"data-pc-ui": "",
		"data-slot": "sidebar-menu-action",
		"data-sidebar": "menu-action",
		className: H("pc-sidebar-menu-action absolute top-1/2 -translate-y-1/2 end-1 flex aspect-square w-5 items-center justify-center rounded-[var(--pc-radius-xl)] p-0 outline-hidden cursor-pointer focus-visible:ring-2 [&>svg]:size-4 [&>svg]:shrink-0", "after:absolute after:-inset-2 md:after:hidden", "bg-transparent text-sidebar-foreground ring-sidebar-ring hover:bg-sidebar-accent hover:text-sidebar-accent-foreground peer-hover/menu-button:text-sidebar-accent-foreground", "disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50", e && "md:opacity-0 group-hover/menu-item:opacity-100 group-focus-within/menu-item:opacity-100 aria-expanded:opacity-100 [@media(hover:none)]:opacity-100", n),
		...r
	});
	return t ? /* @__PURE__ */ Y($n, {
		label: t,
		disabled: r.disabled,
		children: a
	}) : a;
}), Pi(function({ className: e, ...t }, n) {
	return /* @__PURE__ */ Y("ul", {
		"data-pc-ui": "",
		ref: n,
		"data-slot": "sidebar-menu-sub",
		"data-sidebar": "menu-sub",
		className: H("relative flex w-full min-w-0 flex-col gap-1", "before:pointer-events-none before:absolute before:inset-y-0 before:z-10", "before:inset-s-[calc(0.9375rem+var(--pc-sidebar-row-depth,0)*var(--pc-sidebar-indent-step,1.5625rem))]", "before:border-s before:border-[var(--pc-color-border)]", e),
		...t
	});
}), Pi(function(e, t) {
	return /* @__PURE__ */ Y("li", {
		"data-pc-ui": "",
		ref: t,
		"data-slot": "sidebar-menu-sub-item",
		"data-sidebar": "menu-sub-item",
		...e
	});
}), Pi(function(e, t) {
	return /* @__PURE__ */ Y(j_, {
		ref: t,
		"data-slot": "sidebar-menu-sub-button",
		"data-sidebar": "menu-sub-button",
		...e
	});
}), Ni(null);
// ../ui/src/lib/layout/useContainerWidth.ts
var M_ = Ni({});
M_.Provider;
var N_ = (e) => Oi.toArray(e).some((e) => Fi(e) && e.type === Ai ? N_(e.props.children) : !!e);
function P_({ title: e, level: t = 2, size: n = "rail", description: r, eyebrow: i, status: a, metadata: o, alignMediaWithTitle: s = !1, separateMetadata: c = !1, wrapMetadata: l = !1, alignInlineMediaWithHeading: u = !1, leadingVisual: d, navigation: f, actions: p, structuralActions: m, startActions: h, className: g }) {
	let { actions: _, hideTitle: v } = G(M_), y = {
		1: "h1",
		2: "h2",
		3: "h3",
		4: "h4",
		5: "h5",
		6: "h6"
	}[t], b = N_(o), x = s && l && b, S = !!(i || r || b), C = S ? "basis-48" : "basis-[min(8rem,50%)]", w = S ? "[overflow-wrap:anywhere]" : "truncate focus-within:overflow-visible", T = N_(a), E = !(v || !e && !d && !a), D = E && N_(d), O = x && D && u, k = D && /* @__PURE__ */ Y("div", {
		"data-pc-ui": "",
		"data-slot": "workspace-pane-leading-visual",
		className: V("flex shrink-0 items-center [&>svg]:shrink-0", n === "main" ? "min-h-8 [&>svg]:size-5" : "min-h-6"),
		children: d
	}), A = /* @__PURE__ */ X(Wi, { children: [i && /* @__PURE__ */ Y("div", {
		"data-pc-ui": "",
		children: i
	}), r && /* @__PURE__ */ Y("div", {
		"data-pc-ui": "",
		"data-pc-heading": "description",
		children: r
	})] }), j = (s ? b : S) && /* @__PURE__ */ X("div", {
		"data-pc-ui": "",
		"data-slot": "workspace-pane-details",
		className: V("flex min-w-0 flex-col gap-2 [overflow-wrap:anywhere] text-sm text-[var(--pc-resolved-theme-muted-foreground)]", s && !x && "col-start-[-2] col-end-[-1] self-start", x && "max-w-full"),
		children: [
			!s && A,
			b && c && /* @__PURE__ */ Y(kn, {
				"data-slot": "workspace-pane-metadata-separator",
				className: "h-px w-full shrink-0 bg-[var(--pc-color-border)]"
			}),
			b && /* @__PURE__ */ Y("div", {
				"data-pc-ui": "",
				"data-slot": "workspace-pane-metadata",
				className: "flex min-w-0 flex-wrap items-center gap-x-4 gap-y-2",
				children: o
			})
		]
	}), M = /* @__PURE__ */ X("div", {
		"data-pc-ui": "",
		"data-slot": "workspace-pane-heading-text",
		className: V("flex min-w-0 flex-col gap-1", x ? "max-w-full" : "flex-1"),
		children: [E && /* @__PURE__ */ X("div", {
			"data-pc-ui": "",
			className: "flex min-w-0 flex-wrap items-center gap-2",
			children: [e && /* @__PURE__ */ Y(y, {
				"data-pc-ui": "",
				"data-slot": "workspace-pane-title",
				"data-pc-heading": n === "main" ? "main" : "pane",
				className: V("min-w-0", !T && "flex-1", n === "main" ? "[overflow-wrap:anywhere]" : w),
				title: typeof e == "string" ? e : void 0,
				children: e
			}), T && /* @__PURE__ */ Y("div", {
				"data-pc-ui": "",
				"data-slot": "workspace-pane-status",
				className: "flex min-w-0 max-w-full flex-wrap items-center gap-1",
				children: a
			})]
		}), s ? A : j]
	}), N = N_(p) || N_(_), P = N_(m), F = N_(h), I = n === "main" ? "min-h-20 py-[var(--pc-resolved-space-inset-spacious,1rem)]" : "py-[var(--pc-resolved-space-inset,0.75rem)]";
	return !E && !N && !P && !F && !S && !N_(f) ? null : /* @__PURE__ */ X("div", {
		"data-pc-ui": "",
		"data-slot": "workspace-pane-header",
		"data-size": n,
		"data-leading-visual": D || void 0,
		className: H("min-w-0 shrink-0 border-[var(--pc-color-border)] bg-[var(--pc-resolved-theme-surface)]", n === "rail" ? "border-b" : "@container/pane-header border-0", g),
		children: [/* @__PURE__ */ X("div", {
			"data-pc-ui": "",
			"data-slot": "workspace-pane-title-row",
			className: V("flex min-w-0 px-[var(--_pc-workspace-title-inset,var(--pc-resolved-space-inset-spacious,1rem))]", m || h && !E && !S ? "flex-nowrap" : "flex-wrap", S ? "items-start gap-x-[var(--pc-resolved-space-inline-gap-spacious,0.75rem)]" : "items-center gap-x-[var(--pc-resolved-space-inline-gap,0.5rem)]", n === "main" ? "gap-y-[var(--pc-resolved-space-stack-gap,0.75rem)]" : "gap-y-0", I),
			children: [/* @__PURE__ */ X("div", {
				"data-pc-ui": "",
				className: V(m ? "flex min-w-0 flex-1 flex-wrap items-center gap-x-[var(--pc-resolved-space-inline-gap,0.5rem)] gap-y-3" : "contents"),
				children: [
					h && /* @__PURE__ */ Y("div", {
						"data-pc-ui": "",
						className: "flex min-w-0 flex-1 items-center gap-[var(--pc-resolved-space-inline-gap,0.5rem)]",
						children: h
					}),
					(E || S) && /* @__PURE__ */ X("div", {
						"data-pc-ui": "",
						"data-slot": "workspace-pane-heading-content",
						className: V("min-w-0 grow-[999]", s ? "grid items-center" : "flex items-start", s && (D && !O ? "grid-cols-[auto_minmax(0,1fr)]" : "grid-cols-1"), n === "main" ? "gap-[var(--pc-resolved-space-inline-gap-spacious,0.75rem)]" : "gap-[var(--pc-resolved-space-inline-gap,0.5rem)]", n === "main" ? "max-w-full basis-auto" : C, n === "main" && S && !P && "@max-[24rem]/pane-header:basis-full"),
						children: [!O && k, x ? /* @__PURE__ */ X("div", {
							"data-pc-ui": "",
							"data-slot": "workspace-pane-header-identity",
							className: "flex min-w-0 flex-wrap items-center gap-x-4 gap-y-3",
							children: [O ? /* @__PURE__ */ X("div", {
								"data-pc-ui": "",
								"data-slot": "workspace-pane-title-with-media",
								className: "flex min-w-0 items-center",
								children: [k, M]
							}) : M, j]
						}) : /* @__PURE__ */ X(Wi, { children: [M, s && j] })]
					}),
					N && /* @__PURE__ */ X("div", {
						"data-pc-ui": "",
						"data-slot": "workspace-pane-actions",
						className: V("pc-workspace-action-group justify-start gap-[var(--pc-resolved-space-inline-gap-compact,0.25rem)]", E || S ? "grow" : "shrink-0"),
						children: [p, _]
					})
				]
			}), m && /* @__PURE__ */ Y("div", {
				"data-pc-ui": "",
				"data-slot": "workspace-pane-structural-actions",
				className: "flex shrink-0 items-center gap-[var(--pc-resolved-space-inline-gap,0.5rem)] self-start",
				children: m
			})]
		}), f && /* @__PURE__ */ Y("div", {
			"data-pc-ui": "",
			"data-slot": "workspace-pane-navigation",
			className: "px-[var(--pc-resolved-space-inset-spacious,1rem)] pb-[var(--pc-resolved-space-inset,0.75rem)]",
			children: f
		})]
	});
}
Ni(null);
// ../ui-foundation/src/lib/ButtonGroup.tsx
var F_ = Pi(function({ orientation: e = "horizontal", className: t, ...n }, r) {
	return /* @__PURE__ */ Y("div", {
		"data-pc-ui": "",
		ref: r,
		role: "group",
		"data-slot": "button-group",
		"data-orientation": e,
		className: H("pc-button-group relative inline-flex w-fit items-stretch has-[>[data-slot=button-group]]:gap-2 *:focus-visible:relative *:focus-visible:z-10 [&>[data-slot=select-trigger]:not([class*=w-])]:w-fit [&>input]:flex-1", e === "horizontal" ? "[&>[data-slot]:has(~[data-slot])]:rounded-e-none [&>[data-slot]~[data-slot]]:rounded-s-none [&>[data-slot]~[data-slot]]:border-s-0" : "flex-col [&>[data-slot]:has(~[data-slot])]:rounded-b-none [&>[data-slot]~[data-slot]]:rounded-t-none [&>[data-slot]~[data-slot]]:border-t-0", t),
		...n
	});
}), I_ = {
	primary: "[--pc-color-control-foreground:var(--pc-color-button-foreground,var(--pc-resolved-theme-supporting-foreground,var(--pc-resolved-theme-foreground)))]",
	secondary: "[--pc-color-control-foreground:var(--pc-color-button-foreground,var(--pc-resolved-theme-supporting-foreground,var(--pc-resolved-theme-foreground)))]"
}, L_ = Pi(function({ options: e, primaryOption: t, primaryLabel: n, leadingIcon: r, trailingIcon: i, variant: a = "secondary", appearance: o = "solid", size: s = "md", fullWidth: c = !1, alignment: l = "centre", loading: u = !1, disabled: d = !1, primaryDisabled: f = !1, toggleDisabled: p = !1, alignMenu: m = "start", menuSide: h = "bottom", toggleLabel: g = "Show more actions", primaryOpensMenu: _ = !1 }, v) {
	let { variant: y, appearance: b } = ir(a, o), x = !!t, S = t?.label ?? n;
	if (!x && S == null) throw Error("SplitButton requires primaryLabel when no primaryOption is provided.");
	let [C, w] = J(!1), T = q(null), E = Bi(), D = `${E}-menu`, O = _ || !x, k = Un({
		disabled: d,
		loading: u
	}), A = k || p || e.length === 0, j = k || f || !O && t?.disabled === !0 || O && A, M = j && A, N = b !== "solid" && I_[y], P = C && !A, [F, I] = J(!1), [L, R] = J(!1);
	Vi(v, () => T.current ?? document.createElement("div")), zi(() => {
		if (!L) return;
		let e = () => {
			R(!1);
		};
		return window.addEventListener("pointerup", e), window.addEventListener("pointercancel", e), window.addEventListener("blur", e), () => {
			window.removeEventListener("pointerup", e), window.removeEventListener("pointercancel", e), window.removeEventListener("blur", e);
		};
	}, [L]);
	let ee = (e) => {
		let t = e.target;
		if (!(t instanceof Element)) return;
		let n = t.closest("button");
		n instanceof HTMLButtonElement && !n.disabled && e.button === 0 && R(!0);
	}, z = () => {
		A || w((e) => !e);
	};
	return /* @__PURE__ */ X(F_, {
		"aria-label": Ne(n ?? t?.label) ?? "Actions",
		"data-slot": "split-button",
		ref: T,
		className: V("relative inline-flex items-stretch", c && "w-full"),
		onMouseEnter: () => {
			I(!0);
		},
		onMouseLeave: () => {
			I(!1);
		},
		onPointerDown: ee,
		onPointerLeave: () => {
			R(!1);
		},
		onPointerCancel: () => {
			R(!1);
		},
		"data-theme": lr(y),
		"data-loading": Wr(u),
		"data-disabled": Wr(M),
		"data-open": Wr(P),
		children: [
			/* @__PURE__ */ X(Qn, {
				"data-pc-ui": "",
				"data-pc-appearance": b,
				type: "button",
				className: H(zr, gi("button"), N, Sr(b), qr(b), Or(b), Er[s], c && "flex-1", l === "start" && "justify-start text-start", l === "end" && "justify-end text-end"),
				"data-loading": Wr(u),
				"data-disabled": Wr(j),
				"data-split-hover": Wr(F && !j),
				"data-split-press": Wr(L && !j),
				"data-open": Wr(O && P),
				"data-active": O ? Wr(P) : void 0,
				"data-toggled": O ? Wr(P) : void 0,
				"data-expanded": O ? Wr(P) : void 0,
				onClick: (e) => {
					j ? e.preventDefault() : O ? (e.preventDefault(), z()) : t?.onSelect?.(e);
				},
				"aria-haspopup": O ? "menu" : void 0,
				"aria-expanded": O ? P : void 0,
				"aria-controls": O ? D : void 0,
				disabled: j,
				"aria-busy": u ? !0 : void 0,
				children: [u && /* @__PURE__ */ Y("span", {
					"data-pc-ui": "",
					className: "pc-button-loading-overlay absolute inset-0 z-20 flex items-center justify-center",
					"aria-hidden": "true",
					children: /* @__PURE__ */ Y(or, {})
				}), /* @__PURE__ */ X("span", {
					"data-pc-ui": "",
					className: yr({
						loading: u,
						alignment: l
					}),
					children: [
						r ? /* @__PURE__ */ Y("span", {
							"data-pc-ui": "",
							className: "inline-flex items-center",
							children: r
						}) : null,
						S,
						i ? /* @__PURE__ */ Y("span", {
							"data-pc-ui": "",
							className: "inline-flex items-center",
							children: i
						}) : null
					]
				})]
			}),
			/* @__PURE__ */ Y(Qn, {
				"data-pc-ui": "",
				"data-pc-appearance": b,
				"data-icon-only": "true",
				id: E,
				type: "button",
				disabled: A,
				"aria-expanded": P,
				"aria-haspopup": "menu",
				"aria-controls": D,
				"aria-label": g,
				className: H(Lr, gi("button"), N, Sr(b), qr(b), Or(b), Kn[s]),
				"data-disabled": Wr(A),
				"data-split-hover": Wr(F && !A),
				"data-split-press": Wr(L && !A),
				"data-open": Wr(P),
				"data-active": Wr(P),
				"data-toggled": Wr(P),
				"data-expanded": Wr(P),
				onClick: () => {
					A || z();
				},
				children: /* @__PURE__ */ X("span", {
					"data-pc-ui": "",
					className: V("inline-flex items-center justify-center", (h === "bottom" || h === "top") && xe({ isOpen: P }), "size-4"),
					children: [
						h === "right" && /* @__PURE__ */ Y(Rr, {}),
						h === "left" && /* @__PURE__ */ Y(Hr, {}),
						(h === "bottom" || h === "top") && /* @__PURE__ */ Y(Fe, {})
					]
				})
			}),
			/* @__PURE__ */ Y(pn, {
				id: D,
				options: e,
				isOpen: P,
				disabled: A,
				align: m,
				side: h,
				labelledBy: E,
				anchorRef: T,
				usePortal: !0,
				focusOnOpen: !0,
				onRequestClose: () => {
					w(!1);
				}
			})
		]
	});
});
L_.displayName = "SplitButton", V("z-[var(--pc-workspace-pane-surface-toolbar-z-index,10)] shrink-0", gi("panel"), "rounded-[var(--pc-radius-workspace-main,var(--pc-radius-3xl))]", "[background:var(--pc-color-panel-background,var(--pc-resolved-theme-surface))]", "p-0 text-sm text-[var(--pc-color-panel-foreground,var(--pc-resolved-theme-foreground))]"), V("z-[var(--pc-workspace-pane-surface-toolbar-z-index,10)] shrink-0"), V("sticky bottom-0 z-[var(--pc-workspace-pane-surface-toolbar-z-index,10)] shrink-0", "mx-[var(--pc-workspace-main-pane-padding-offset)] mb-[var(--pc-workspace-main-pane-padding-offset)]", "px-[var(--pc-workspace-main-pane-padding-resolved)]", "pt-[var(--pc-workspace-action-bar-clearance,var(--pc-resolved-space-stack-gap,0.75rem))] pb-[var(--pc-workspace-main-pane-padding-resolved)]", "[background:var(--pc-color-panel-background,var(--pc-resolved-theme-surface))]"), Ni(null);
var R_ = class {
	#e = {};
	addListener(e, t) {
		let n = this.#e[e];
		return n === void 0 ? this.#e[e] = [t] : n.includes(t) || n.push(t), () => {
			this.removeListener(e, t);
		};
	}
	emit(e, t) {
		let n = this.#e[e];
		if (n !== void 0) {
			if (n.length === 1) n[0].call(null, t);
			else {
				let e = !1, r = null, i = Array.from(n);
				for (let n = 0; n < i.length; n++) {
					let a = i[n];
					try {
						a.call(null, t);
					} catch (t) {
						r === null && (e = !0, r = t);
					}
				}
				if (e) throw r;
			}
		}
	}
	removeAllListeners() {
		this.#e = {};
	}
	removeListener(e, t) {
		let n = this.#e[e];
		if (n !== void 0) {
			let e = n.indexOf(t);
			e >= 0 && n.splice(e, 1);
		}
	}
};
new R_(), new R_(), Ni(null);
var z_ = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20108.75%2068.92'%3e%3cdefs%3e%3cclipPath%20id='clippath'%3e%3cpath%20d='M73.32,0h29.73c3.15,0,5.7,2.65,5.7,5.92v57.09c0,3.27-2.55,5.92-5.7,5.92h-29.73c-3.15,0-5.7-2.65-5.7-5.92V5.92c0-3.27,2.55-5.92,5.7-5.92Z'%20fill='none'%20/%3e%3c/clipPath%3e%3cclipPath%20id='clippath-1'%3e%3cpath%20d='M5.86,0h55.89c3.24,0,5.86,2.68,5.86,5.98v56.96c0,3.3-2.63,5.98-5.86,5.98H5.86c-3.24,0-5.86-2.68-5.86-5.98V5.98C0,2.68,2.63,0,5.86,0Z'%20fill='none'%20/%3e%3c/clipPath%3e%3c/defs%3e%3cg%20clip-path='url(%23clippath)'%3e%3cg%3e%3cpath%20d='M101.79,68.31V0h6.83v68.31h-6.83Z'%20fill='%23021715'%20/%3e%3cpath%20d='M94.95,68.31V0h5.69v68.31h-5.69Z'%20fill='%23021715'%20/%3e%3cpath%20d='M92.68,68.31h-3.99V0h3.99'%20fill='%23021715'%20/%3e%3cpath%20d='M81.29,68.31V0h2.85v68.31h-2.85Z'%20fill='%23021715'%20/%3e%3cpath%20d='M74.45,68.31V0h1.71v68.31h-1.71Z'%20fill='%23021715'%20/%3e%3c/g%3e%3c/g%3e%3cg%20clip-path='url(%23clippath-1)'%3e%3cg%3e%3cpath%20d='M60.18,68.31V0h7.36v68.31h-7.36Z'%20fill='%23021715'%20/%3e%3cpath%20d='M51.49,68.31V0h6.69v68.31h-6.69Z'%20fill='%23021715'%20/%3e%3cpath%20d='M43.46,68.31V0h5.35v68.31h-5.35Z'%20fill='%23021715'%20/%3e%3cpath%20d='M34.77,68.31V0h4.68v68.31h-4.68Z'%20fill='%23021715'%20/%3e%3cpath%20d='M26.08,68.31V0h3.34v68.31h-3.34Z'%20fill='%23021715'%20/%3e%3cpath%20d='M17.39,68.31V0h2.67v68.31h-2.67Z'%20fill='%23021715'%20/%3e%3cpath%20d='M8.69,68.31V0h2.01v68.31h-2.01Z'%20fill='%23021715'%20/%3e%3cpath%20d='M0,68.31V0h.67v68.31h-.67Z'%20fill='%23021715'%20/%3e%3c/g%3e%3c/g%3e%3c/svg%3e", B_ = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20108.75%2068.92'%3e%3cdefs%3e%3cclipPath%20id='clippath'%3e%3cpath%20d='M73.32,0h29.73c3.15,0,5.7,2.65,5.7,5.92v57.09c0,3.27-2.55,5.92-5.7,5.92h-29.73c-3.15,0-5.7-2.65-5.7-5.92V5.92c0-3.27,2.55-5.92,5.7-5.92Z'%20fill='none'%20/%3e%3c/clipPath%3e%3cclipPath%20id='clippath-1'%3e%3cpath%20d='M5.86,0h55.89c3.24,0,5.86,2.68,5.86,5.98v56.96c0,3.3-2.63,5.98-5.86,5.98H5.86c-3.24,0-5.86-2.68-5.86-5.98V5.98C0,2.68,2.63,0,5.86,0Z'%20fill='none'%20/%3e%3c/clipPath%3e%3c/defs%3e%3cg%20clip-path='url(%23clippath)'%3e%3cg%3e%3cpath%20d='M101.79,68.31V0h6.83v68.31h-6.83Z'%20fill='%23E0FF7B'%20/%3e%3cpath%20d='M94.95,68.31V0h5.69v68.31h-5.69Z'%20fill='%23E0FF7B'%20/%3e%3cpath%20d='M92.68,68.31h-3.99V0h3.99'%20fill='%23E0FF7B'%20/%3e%3cpath%20d='M81.29,68.31V0h2.85v68.31h-2.85Z'%20fill='%23E0FF7B'%20/%3e%3cpath%20d='M74.45,68.31V0h1.71v68.31h-1.71Z'%20fill='%23E0FF7B'%20/%3e%3c/g%3e%3c/g%3e%3cg%20clip-path='url(%23clippath-1)'%3e%3cg%3e%3cpath%20d='M60.18,68.31V0h7.36v68.31h-7.36Z'%20fill='%23E0FF7B'%20/%3e%3cpath%20d='M51.49,68.31V0h6.69v68.31h-6.69Z'%20fill='%23E0FF7B'%20/%3e%3cpath%20d='M43.46,68.31V0h5.35v68.31h-5.35Z'%20fill='%23E0FF7B'%20/%3e%3cpath%20d='M34.77,68.31V0h4.68v68.31h-4.68Z'%20fill='%23E0FF7B'%20/%3e%3cpath%20d='M26.08,68.31V0h3.34v68.31h-3.34Z'%20fill='%23E0FF7B'%20/%3e%3cpath%20d='M17.39,68.31V0h2.67v68.31h-2.67Z'%20fill='%23E0FF7B'%20/%3e%3cpath%20d='M8.69,68.31V0h2.01v68.31h-2.01Z'%20fill='%23E0FF7B'%20/%3e%3cpath%20d='M0,68.31V0h.67v68.31h-.67Z'%20fill='%23E0FF7B'%20/%3e%3c/g%3e%3c/g%3e%3c/svg%3e", V_ = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%20-17.57%20592.85%20104.51'%3e%3cdefs%3e%3cclipPath%20id='clippath'%3e%3cpath%20d='M73.32,0h29.73c3.15,0,5.7,2.65,5.7,5.92v57.09c0,3.27-2.55,5.92-5.7,5.92h-29.73c-3.15,0-5.7-2.65-5.7-5.92V5.92c0-3.27,2.55-5.92,5.7-5.92Z'%20fill='none'%20/%3e%3c/clipPath%3e%3cclipPath%20id='clippath-1'%3e%3cpath%20d='M5.86,0h55.89c3.24,0,5.86,2.68,5.86,5.98v56.96c0,3.3-2.63,5.98-5.86,5.98H5.86c-3.24,0-5.86-2.68-5.86-5.98V5.98C0,2.68,2.63,0,5.86,0Z'%20fill='none'%20/%3e%3c/clipPath%3e%3c/defs%3e%3cg%3e%3cpath%20d='M128.98,67.66V1.44h12.85v66.22h-12.85ZM140.03,47.48v-11.08h12.85c2.53,0,4.69-.51,6.47-1.53,1.78-1.02,3.15-2.43,4.12-4.23.96-1.8,1.45-3.84,1.45-6.13,0-2.4-.48-4.5-1.45-6.31-.97-1.8-2.34-3.2-4.12-4.19-1.78-.99-3.94-1.49-6.47-1.49h-12.85V1.44h11.77c5.55,0,10.27.9,14.17,2.7,3.89,1.8,6.86,4.37,8.92,7.7,2.05,3.33,3.08,7.31,3.08,11.94v1.44c0,4.5-1.03,8.44-3.08,11.8-2.05,3.36-5.02,5.95-8.92,7.75-3.89,1.8-8.62,2.7-14.17,2.7h-11.77Z'%20fill='%23021715'%20/%3e%3cpath%20d='M195.43,68.92c-3.56,0-6.67-.63-9.32-1.89-2.66-1.26-4.72-3.06-6.2-5.41-1.48-2.34-2.22-5.16-2.22-8.47,0-3.6.88-6.55,2.63-8.83,1.75-2.28,4.26-3.99,7.51-5.13,3.26-1.14,7.06-1.71,11.41-1.71h11.31v7.57h-11.5c-2.9,0-5.12.69-6.65,2.07-1.54,1.38-2.31,3.18-2.31,5.41s.77,4.02,2.31,5.41c1.54,1.38,3.76,2.07,6.65,2.07,1.75,0,3.36-.32,4.84-.94,1.48-.63,2.7-1.71,3.67-3.24.96-1.53,1.51-3.62,1.63-6.26l3.08,3.51c-.3,3.42-1.13,6.31-2.49,8.65s-3.23,4.13-5.61,5.36c-2.38,1.23-5.3,1.85-8.74,1.85ZM211.27,67.66v-14.5h-2.08v-16.13c0-2.76-.69-4.85-2.08-6.26-1.39-1.41-3.5-2.12-6.34-2.12-1.51,0-3.32.03-5.43.09-2.11.06-4.24.13-6.38.23-2.14.09-4.06.2-5.75.32v-10.63c1.39-.12,2.94-.24,4.66-.36,1.72-.12,3.51-.19,5.39-.23,1.87-.03,3.62-.05,5.25-.05,5.07,0,9.28.66,12.63,1.98,3.35,1.32,5.88,3.41,7.6,6.26,1.72,2.85,2.58,6.56,2.58,11.13v30.27h-10.05Z'%20fill='%23021715'%20/%3e%3cpath%20d='M238.82,66.58l-15.93-47.84h12.67l15.12,47.84h-11.86ZM227.78,86.94v-10.72h9.23c1.75,0,3.21-.23,4.39-.68s2.16-1.17,2.94-2.16c.78-.99,1.39-2.36,1.81-4.1l13.22-50.54h12.04l-14.57,53.24c-.97,3.66-2.32,6.59-4.07,8.78-1.75,2.19-4,3.77-6.74,4.73-2.75.96-6.14,1.44-10.18,1.44h-8.06ZM243.08,66.58v-9.91h10.5v9.91h-10.5Z'%20fill='%23021715'%20/%3e%3cpath%20d='M306.73,69.37c-6.03,0-11.18-1.04-15.43-3.11-4.25-2.07-7.72-4.8-10.41-8.2-2.69-3.39-4.66-7.06-5.93-10.99-1.27-3.93-1.9-7.76-1.9-11.49v-1.98c0-4.08.65-8.11,1.95-12.07,1.3-3.96,3.29-7.57,5.97-10.81,2.68-3.24,6.12-5.84,10.32-7.79,4.19-1.95,9.16-2.93,14.89-2.93s11.19,1.08,15.66,3.24c4.47,2.16,8.03,5.17,10.68,9.01,2.65,3.84,4.25,8.35,4.8,13.51h-13.03c-.42-3-1.46-5.52-3.12-7.57-1.66-2.04-3.77-3.6-6.34-4.68-2.57-1.08-5.45-1.62-8.64-1.62s-6.07.57-8.6,1.71c-2.53,1.14-4.65,2.73-6.34,4.77-1.69,2.04-2.97,4.45-3.85,7.21-.88,2.76-1.31,5.8-1.31,9.1s.44,6.25,1.31,9.01c.88,2.76,2.19,5.18,3.94,7.25,1.75,2.07,3.91,3.68,6.47,4.82,2.56,1.14,5.54,1.71,8.92,1.71,4.95,0,9.11-1.22,12.49-3.65,3.38-2.43,5.43-5.84,6.16-10.23h13.04c-.6,4.68-2.2,8.98-4.8,12.88-2.6,3.91-6.16,7.03-10.68,9.37-4.53,2.34-9.93,3.51-16.2,3.51Z'%20fill='%23021715'%20/%3e%3cpath%20d='M368.45,69.37c-4.35,0-8.18-.69-11.5-2.07-3.32-1.38-6.13-3.24-8.42-5.59-2.29-2.34-4.03-5.01-5.21-8.02-1.18-3-1.76-6.16-1.76-9.46v-1.89c0-3.36.6-6.56,1.81-9.59,1.21-3.03,2.97-5.73,5.3-8.11,2.32-2.37,5.16-4.23,8.51-5.59,3.35-1.35,7.11-2.03,11.27-2.03s7.9.68,11.22,2.03c3.32,1.35,6.14,3.21,8.46,5.59,2.32,2.37,4.09,5.08,5.3,8.11,1.21,3.03,1.81,6.23,1.81,9.59v1.89c0,3.3-.59,6.46-1.77,9.46-1.18,3-2.91,5.68-5.2,8.02-2.29,2.34-5.1,4.2-8.42,5.59-3.32,1.38-7.12,2.07-11.41,2.07ZM368.45,58.65c3.02,0,5.58-.68,7.69-2.03,2.11-1.35,3.73-3.18,4.84-5.5,1.12-2.31,1.68-4.94,1.68-7.88s-.57-5.58-1.72-7.93c-1.15-2.34-2.78-4.19-4.89-5.54-2.11-1.35-4.65-2.03-7.6-2.03s-5.51.68-7.65,2.03c-2.14,1.35-3.79,3.2-4.93,5.54-1.15,2.34-1.72,4.99-1.72,7.93s.56,5.57,1.68,7.88c1.12,2.31,2.73,4.14,4.84,5.5,2.11,1.35,4.71,2.03,7.79,2.03Z'%20fill='%23021715'%20/%3e%3cpath%20d='M401.66,67.66V18.74h9.96v20.99h-.9c0-4.98.66-9.14,1.99-12.48,1.33-3.33,3.3-5.84,5.93-7.52,2.63-1.68,5.9-2.52,9.82-2.52h.54c5.85,0,10.29,1.88,13.31,5.63,3.02,3.75,4.53,9.35,4.53,16.8v28.02h-12.58v-29.1c0-3-.88-5.43-2.63-7.3-1.75-1.86-4.1-2.79-7.06-2.79s-5.57.96-7.47,2.88c-1.9,1.92-2.85,4.45-2.85,7.57v28.74h-12.58Z'%20fill='%23021715'%20/%3e%3cpath%20d='M449.26,27.93v-9.19h34.76v9.19h-34.76ZM476.96,68.29c-4.59,0-8.34-.58-11.27-1.76-2.93-1.17-5.1-3.15-6.52-5.95-1.42-2.79-2.13-6.56-2.13-11.31V4.96h11.86l-.09,45.14c0,2.4.65,4.25,1.95,5.54,1.3,1.29,3.15,1.94,5.57,1.94h7.7v10.72h-7.06Z'%20fill='%23021715'%20/%3e%3cpath%20d='M490.01,67.66V18.74h9.96v20.72h-.27c0-6.97,1.51-12.27,4.53-15.9,3.02-3.63,7.45-5.45,13.31-5.45h1.81v10.9h-3.44c-4.23,0-7.5,1.14-9.82,3.42-2.32,2.28-3.49,5.56-3.49,9.82v25.41h-12.58Z'%20fill='%23021715'%20/%3e%3cpath%20d='M547.05,69.37c-4.35,0-8.18-.69-11.5-2.07-3.32-1.38-6.13-3.24-8.42-5.59-2.29-2.34-4.03-5.01-5.21-8.02-1.18-3-1.76-6.16-1.76-9.46v-1.89c0-3.36.6-6.56,1.81-9.59,1.21-3.03,2.97-5.73,5.3-8.11,2.32-2.37,5.16-4.23,8.51-5.59,3.35-1.35,7.11-2.03,11.27-2.03s7.9.68,11.22,2.03c3.32,1.35,6.14,3.21,8.46,5.59,2.32,2.37,4.09,5.08,5.3,8.11,1.21,3.03,1.81,6.23,1.81,9.59v1.89c0,3.3-.59,6.46-1.77,9.46-1.18,3-2.91,5.68-5.2,8.02-2.29,2.34-5.1,4.2-8.42,5.59-3.32,1.38-7.12,2.07-11.41,2.07ZM547.05,58.65c3.02,0,5.58-.68,7.69-2.03,2.11-1.35,3.73-3.18,4.84-5.5,1.12-2.31,1.68-4.94,1.68-7.88s-.57-5.58-1.72-7.93c-1.15-2.34-2.78-4.19-4.89-5.54-2.11-1.35-4.65-2.03-7.6-2.03s-5.51.68-7.65,2.03c-2.14,1.35-3.79,3.2-4.93,5.54-1.15,2.34-1.72,4.99-1.72,7.93s.56,5.57,1.68,7.88c1.12,2.31,2.73,4.14,4.84,5.5,2.11,1.35,4.71,2.03,7.79,2.03Z'%20fill='%23021715'%20/%3e%3cpath%20d='M574.11,11.26V1.89h18.74v9.37h-18.74ZM580.27,67.66V1.89h12.58v65.77h-12.58Z'%20fill='%23021715'%20/%3e%3c/g%3e%3cg%20clip-path='url(%23clippath)'%3e%3cg%3e%3cpath%20d='M101.79,68.31V0h6.83v68.31h-6.83Z'%20fill='%23021715'%20/%3e%3cpath%20d='M94.95,68.31V0h5.69v68.31h-5.69Z'%20fill='%23021715'%20/%3e%3cpath%20d='M92.68,68.31h-3.99V0h3.99'%20fill='%23021715'%20/%3e%3cpath%20d='M81.29,68.31V0h2.85v68.31h-2.85Z'%20fill='%23021715'%20/%3e%3cpath%20d='M74.45,68.31V0h1.71v68.31h-1.71Z'%20fill='%23021715'%20/%3e%3c/g%3e%3c/g%3e%3cg%20clip-path='url(%23clippath-1)'%3e%3cg%3e%3cpath%20d='M60.18,68.31V0h7.36v68.31h-7.36Z'%20fill='%23021715'%20/%3e%3cpath%20d='M51.49,68.31V0h6.69v68.31h-6.69Z'%20fill='%23021715'%20/%3e%3cpath%20d='M43.46,68.31V0h5.35v68.31h-5.35Z'%20fill='%23021715'%20/%3e%3cpath%20d='M34.77,68.31V0h4.68v68.31h-4.68Z'%20fill='%23021715'%20/%3e%3cpath%20d='M26.08,68.31V0h3.34v68.31h-3.34Z'%20fill='%23021715'%20/%3e%3cpath%20d='M17.39,68.31V0h2.67v68.31h-2.67Z'%20fill='%23021715'%20/%3e%3cpath%20d='M8.69,68.31V0h2.01v68.31h-2.01Z'%20fill='%23021715'%20/%3e%3cpath%20d='M0,68.31V0h.67v68.31h-.67Z'%20fill='%23021715'%20/%3e%3c/g%3e%3c/g%3e%3c/svg%3e", H_ = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%20-17.57%20592.85%20104.51'%3e%3cdefs%3e%3cclipPath%20id='clippath'%3e%3cpath%20d='M73.32,0h29.73c3.15,0,5.7,2.65,5.7,5.92v57.09c0,3.27-2.55,5.92-5.7,5.92h-29.73c-3.15,0-5.7-2.65-5.7-5.92V5.92c0-3.27,2.55-5.92,5.7-5.92Z'%20fill='none'%20/%3e%3c/clipPath%3e%3cclipPath%20id='clippath-1'%3e%3cpath%20d='M5.86,0h55.89c3.24,0,5.86,2.68,5.86,5.98v56.96c0,3.3-2.63,5.98-5.86,5.98H5.86c-3.24,0-5.86-2.68-5.86-5.98V5.98C0,2.68,2.63,0,5.86,0Z'%20fill='none'%20/%3e%3c/clipPath%3e%3c/defs%3e%3cg%3e%3cpath%20d='M128.98,67.66V1.44h12.85v66.22h-12.85ZM140.03,47.48v-11.08h12.85c2.53,0,4.69-.51,6.47-1.53,1.78-1.02,3.15-2.43,4.12-4.23.96-1.8,1.45-3.84,1.45-6.13,0-2.4-.48-4.5-1.45-6.31-.97-1.8-2.34-3.2-4.12-4.19-1.78-.99-3.94-1.49-6.47-1.49h-12.85V1.44h11.77c5.55,0,10.27.9,14.17,2.7,3.89,1.8,6.86,4.37,8.92,7.7,2.05,3.33,3.08,7.31,3.08,11.94v1.44c0,4.5-1.03,8.44-3.08,11.8-2.05,3.36-5.02,5.95-8.92,7.75-3.89,1.8-8.62,2.7-14.17,2.7h-11.77Z'%20fill='%23ffffff'%20/%3e%3cpath%20d='M195.43,68.92c-3.56,0-6.67-.63-9.32-1.89-2.66-1.26-4.72-3.06-6.2-5.41-1.48-2.34-2.22-5.16-2.22-8.47,0-3.6.88-6.55,2.63-8.83,1.75-2.28,4.26-3.99,7.51-5.13,3.26-1.14,7.06-1.71,11.41-1.71h11.31v7.57h-11.5c-2.9,0-5.12.69-6.65,2.07-1.54,1.38-2.31,3.18-2.31,5.41s.77,4.02,2.31,5.41c1.54,1.38,3.76,2.07,6.65,2.07,1.75,0,3.36-.32,4.84-.94,1.48-.63,2.7-1.71,3.67-3.24.96-1.53,1.51-3.62,1.63-6.26l3.08,3.51c-.3,3.42-1.13,6.31-2.49,8.65s-3.23,4.13-5.61,5.36c-2.38,1.23-5.3,1.85-8.74,1.85ZM211.27,67.66v-14.5h-2.08v-16.13c0-2.76-.69-4.85-2.08-6.26-1.39-1.41-3.5-2.12-6.34-2.12-1.51,0-3.32.03-5.43.09-2.11.06-4.24.13-6.38.23-2.14.09-4.06.2-5.75.32v-10.63c1.39-.12,2.94-.24,4.66-.36,1.72-.12,3.51-.19,5.39-.23,1.87-.03,3.62-.05,5.25-.05,5.07,0,9.28.66,12.63,1.98,3.35,1.32,5.88,3.41,7.6,6.26,1.72,2.85,2.58,6.56,2.58,11.13v30.27h-10.05Z'%20fill='%23ffffff'%20/%3e%3cpath%20d='M238.82,66.58l-15.93-47.84h12.67l15.12,47.84h-11.86ZM227.78,86.94v-10.72h9.23c1.75,0,3.21-.23,4.39-.68s2.16-1.17,2.94-2.16c.78-.99,1.39-2.36,1.81-4.1l13.22-50.54h12.04l-14.57,53.24c-.97,3.66-2.32,6.59-4.07,8.78-1.75,2.19-4,3.77-6.74,4.73-2.75.96-6.14,1.44-10.18,1.44h-8.06ZM243.08,66.58v-9.91h10.5v9.91h-10.5Z'%20fill='%23ffffff'%20/%3e%3cpath%20d='M306.73,69.37c-6.03,0-11.18-1.04-15.43-3.11-4.25-2.07-7.72-4.8-10.41-8.2-2.69-3.39-4.66-7.06-5.93-10.99-1.27-3.93-1.9-7.76-1.9-11.49v-1.98c0-4.08.65-8.11,1.95-12.07,1.3-3.96,3.29-7.57,5.97-10.81,2.68-3.24,6.12-5.84,10.32-7.79,4.19-1.95,9.16-2.93,14.89-2.93s11.19,1.08,15.66,3.24c4.47,2.16,8.03,5.17,10.68,9.01,2.65,3.84,4.25,8.35,4.8,13.51h-13.03c-.42-3-1.46-5.52-3.12-7.57-1.66-2.04-3.77-3.6-6.34-4.68-2.57-1.08-5.45-1.62-8.64-1.62s-6.07.57-8.6,1.71c-2.53,1.14-4.65,2.73-6.34,4.77-1.69,2.04-2.97,4.45-3.85,7.21-.88,2.76-1.31,5.8-1.31,9.1s.44,6.25,1.31,9.01c.88,2.76,2.19,5.18,3.94,7.25,1.75,2.07,3.91,3.68,6.47,4.82,2.56,1.14,5.54,1.71,8.92,1.71,4.95,0,9.11-1.22,12.49-3.65,3.38-2.43,5.43-5.84,6.16-10.23h13.04c-.6,4.68-2.2,8.98-4.8,12.88-2.6,3.91-6.16,7.03-10.68,9.37-4.53,2.34-9.93,3.51-16.2,3.51Z'%20fill='%23ffffff'%20/%3e%3cpath%20d='M368.45,69.37c-4.35,0-8.18-.69-11.5-2.07-3.32-1.38-6.13-3.24-8.42-5.59-2.29-2.34-4.03-5.01-5.21-8.02-1.18-3-1.76-6.16-1.76-9.46v-1.89c0-3.36.6-6.56,1.81-9.59,1.21-3.03,2.97-5.73,5.3-8.11,2.32-2.37,5.16-4.23,8.51-5.59,3.35-1.35,7.11-2.03,11.27-2.03s7.9.68,11.22,2.03c3.32,1.35,6.14,3.21,8.46,5.59,2.32,2.37,4.09,5.08,5.3,8.11,1.21,3.03,1.81,6.23,1.81,9.59v1.89c0,3.3-.59,6.46-1.77,9.46-1.18,3-2.91,5.68-5.2,8.02-2.29,2.34-5.1,4.2-8.42,5.59-3.32,1.38-7.12,2.07-11.41,2.07ZM368.45,58.65c3.02,0,5.58-.68,7.69-2.03,2.11-1.35,3.73-3.18,4.84-5.5,1.12-2.31,1.68-4.94,1.68-7.88s-.57-5.58-1.72-7.93c-1.15-2.34-2.78-4.19-4.89-5.54-2.11-1.35-4.65-2.03-7.6-2.03s-5.51.68-7.65,2.03c-2.14,1.35-3.79,3.2-4.93,5.54-1.15,2.34-1.72,4.99-1.72,7.93s.56,5.57,1.68,7.88c1.12,2.31,2.73,4.14,4.84,5.5,2.11,1.35,4.71,2.03,7.79,2.03Z'%20fill='%23ffffff'%20/%3e%3cpath%20d='M401.66,67.66V18.74h9.96v20.99h-.9c0-4.98.66-9.14,1.99-12.48,1.33-3.33,3.3-5.84,5.93-7.52,2.63-1.68,5.9-2.52,9.82-2.52h.54c5.85,0,10.29,1.88,13.31,5.63,3.02,3.75,4.53,9.35,4.53,16.8v28.02h-12.58v-29.1c0-3-.88-5.43-2.63-7.3-1.75-1.86-4.1-2.79-7.06-2.79s-5.57.96-7.47,2.88c-1.9,1.92-2.85,4.45-2.85,7.57v28.74h-12.58Z'%20fill='%23ffffff'%20/%3e%3cpath%20d='M449.26,27.93v-9.19h34.76v9.19h-34.76ZM476.96,68.29c-4.59,0-8.34-.58-11.27-1.76-2.93-1.17-5.1-3.15-6.52-5.95-1.42-2.79-2.13-6.56-2.13-11.31V4.96h11.86l-.09,45.14c0,2.4.65,4.25,1.95,5.54,1.3,1.29,3.15,1.94,5.57,1.94h7.7v10.72h-7.06Z'%20fill='%23ffffff'%20/%3e%3cpath%20d='M490.01,67.66V18.74h9.96v20.72h-.27c0-6.97,1.51-12.27,4.53-15.9,3.02-3.63,7.45-5.45,13.31-5.45h1.81v10.9h-3.44c-4.23,0-7.5,1.14-9.82,3.42-2.32,2.28-3.49,5.56-3.49,9.82v25.41h-12.58Z'%20fill='%23ffffff'%20/%3e%3cpath%20d='M547.05,69.37c-4.35,0-8.18-.69-11.5-2.07-3.32-1.38-6.13-3.24-8.42-5.59-2.29-2.34-4.03-5.01-5.21-8.02-1.18-3-1.76-6.16-1.76-9.46v-1.89c0-3.36.6-6.56,1.81-9.59,1.21-3.03,2.97-5.73,5.3-8.11,2.32-2.37,5.16-4.23,8.51-5.59,3.35-1.35,7.11-2.03,11.27-2.03s7.9.68,11.22,2.03c3.32,1.35,6.14,3.21,8.46,5.59,2.32,2.37,4.09,5.08,5.3,8.11,1.21,3.03,1.81,6.23,1.81,9.59v1.89c0,3.3-.59,6.46-1.77,9.46-1.18,3-2.91,5.68-5.2,8.02-2.29,2.34-5.1,4.2-8.42,5.59-3.32,1.38-7.12,2.07-11.41,2.07ZM547.05,58.65c3.02,0,5.58-.68,7.69-2.03,2.11-1.35,3.73-3.18,4.84-5.5,1.12-2.31,1.68-4.94,1.68-7.88s-.57-5.58-1.72-7.93c-1.15-2.34-2.78-4.19-4.89-5.54-2.11-1.35-4.65-2.03-7.6-2.03s-5.51.68-7.65,2.03c-2.14,1.35-3.79,3.2-4.93,5.54-1.15,2.34-1.72,4.99-1.72,7.93s.56,5.57,1.68,7.88c1.12,2.31,2.73,4.14,4.84,5.5,2.11,1.35,4.71,2.03,7.79,2.03Z'%20fill='%23ffffff'%20/%3e%3cpath%20d='M574.11,11.26V1.89h18.74v9.37h-18.74ZM580.27,67.66V1.89h12.58v65.77h-12.58Z'%20fill='%23ffffff'%20/%3e%3c/g%3e%3cg%20clip-path='url(%23clippath)'%3e%3cg%3e%3cpath%20d='M101.79,68.31V0h6.83v68.31h-6.83Z'%20fill='%23E0FF7B'%20/%3e%3cpath%20d='M94.95,68.31V0h5.69v68.31h-5.69Z'%20fill='%23E0FF7B'%20/%3e%3cpath%20d='M92.68,68.31h-3.99V0h3.99'%20fill='%23E0FF7B'%20/%3e%3cpath%20d='M81.29,68.31V0h2.85v68.31h-2.85Z'%20fill='%23E0FF7B'%20/%3e%3cpath%20d='M74.45,68.31V0h1.71v68.31h-1.71Z'%20fill='%23E0FF7B'%20/%3e%3c/g%3e%3c/g%3e%3cg%20clip-path='url(%23clippath-1)'%3e%3cg%3e%3cpath%20d='M60.18,68.31V0h7.36v68.31h-7.36Z'%20fill='%23E0FF7B'%20/%3e%3cpath%20d='M51.49,68.31V0h6.69v68.31h-6.69Z'%20fill='%23E0FF7B'%20/%3e%3cpath%20d='M43.46,68.31V0h5.35v68.31h-5.35Z'%20fill='%23E0FF7B'%20/%3e%3cpath%20d='M34.77,68.31V0h4.68v68.31h-4.68Z'%20fill='%23E0FF7B'%20/%3e%3cpath%20d='M26.08,68.31V0h3.34v68.31h-3.34Z'%20fill='%23E0FF7B'%20/%3e%3cpath%20d='M17.39,68.31V0h2.67v68.31h-2.67Z'%20fill='%23E0FF7B'%20/%3e%3cpath%20d='M8.69,68.31V0h2.01v68.31h-2.01Z'%20fill='%23E0FF7B'%20/%3e%3cpath%20d='M0,68.31V0h.67v68.31h-.67Z'%20fill='%23E0FF7B'%20/%3e%3c/g%3e%3c/g%3e%3c/svg%3e", U_ = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20144%20144'%3e%3crect%20width='144'%20height='144'%20rx='24'%20fill='%23021715'%20/%3e%3csvg%20viewBox='0%200%20108.75%2068.92'%20x='12'%20y='34'%20width='120'%20height='76'%3e%3cdefs%3e%3cclipPath%20id='clippath'%3e%3cpath%20d='M73.32,0h29.73c3.15,0,5.7,2.65,5.7,5.92v57.09c0,3.27-2.55,5.92-5.7,5.92h-29.73c-3.15,0-5.7-2.65-5.7-5.92V5.92c0-3.27,2.55-5.92,5.7-5.92Z'%20fill='none'%20/%3e%3c/clipPath%3e%3cclipPath%20id='clippath-1'%3e%3cpath%20d='M5.86,0h55.89c3.24,0,5.86,2.68,5.86,5.98v56.96c0,3.3-2.63,5.98-5.86,5.98H5.86c-3.24,0-5.86-2.68-5.86-5.98V5.98C0,2.68,2.63,0,5.86,0Z'%20fill='none'%20/%3e%3c/clipPath%3e%3c/defs%3e%3cg%20clip-path='url(%23clippath)'%3e%3cg%3e%3cpath%20d='M101.79,68.31V0h6.83v68.31h-6.83Z'%20fill='%23E0FF7B'%20/%3e%3cpath%20d='M94.95,68.31V0h5.69v68.31h-5.69Z'%20fill='%23E0FF7B'%20/%3e%3cpath%20d='M92.68,68.31h-3.99V0h3.99'%20fill='%23E0FF7B'%20/%3e%3cpath%20d='M81.29,68.31V0h2.85v68.31h-2.85Z'%20fill='%23E0FF7B'%20/%3e%3cpath%20d='M74.45,68.31V0h1.71v68.31h-1.71Z'%20fill='%23E0FF7B'%20/%3e%3c/g%3e%3c/g%3e%3cg%20clip-path='url(%23clippath-1)'%3e%3cg%3e%3cpath%20d='M60.18,68.31V0h7.36v68.31h-7.36Z'%20fill='%23E0FF7B'%20/%3e%3cpath%20d='M51.49,68.31V0h6.69v68.31h-6.69Z'%20fill='%23E0FF7B'%20/%3e%3cpath%20d='M43.46,68.31V0h5.35v68.31h-5.35Z'%20fill='%23E0FF7B'%20/%3e%3cpath%20d='M34.77,68.31V0h4.68v68.31h-4.68Z'%20fill='%23E0FF7B'%20/%3e%3cpath%20d='M26.08,68.31V0h3.34v68.31h-3.34Z'%20fill='%23E0FF7B'%20/%3e%3cpath%20d='M17.39,68.31V0h2.67v68.31h-2.67Z'%20fill='%23E0FF7B'%20/%3e%3cpath%20d='M8.69,68.31V0h2.01v68.31h-2.01Z'%20fill='%23E0FF7B'%20/%3e%3cpath%20d='M0,68.31V0h.67v68.31h-.67Z'%20fill='%23E0FF7B'%20/%3e%3c/g%3e%3c/g%3e%3c/svg%3e%3c/svg%3e", W_ = "data:image/svg+xml,%3c?xml%20version='1.0'%20encoding='UTF-8'?%3e%3csvg%20id='Layer_1'%20data-name='Layer%201'%20xmlns='http://www.w3.org/2000/svg'%20xmlns:xlink='http://www.w3.org/1999/xlink'%20viewBox='0%200%20592.85%2086.94'%3e%3cdefs%3e%3cstyle%3e%20.cls-1%20{%20fill:%20none;%20}%20.cls-2%20{%20clip-path:%20url(%23clippath-1);%20}%20.cls-3%20{%20fill:%20%23002019;%20}%20.cls-4%20{%20clip-path:%20url(%23clippath);%20}%20%3c/style%3e%3cclipPath%20id='clippath'%3e%3cpath%20class='cls-1'%20d='M73.32,0h29.73c3.15,0,5.7,2.65,5.7,5.92v57.09c0,3.27-2.55,5.92-5.7,5.92h-29.73c-3.15,0-5.7-2.65-5.7-5.92V5.92c0-3.27,2.55-5.92,5.7-5.92Z'/%3e%3c/clipPath%3e%3cclipPath%20id='clippath-1'%3e%3cpath%20class='cls-1'%20d='M5.86,0h55.89c3.24,0,5.86,2.68,5.86,5.98v56.96c0,3.3-2.63,5.98-5.86,5.98H5.86c-3.24,0-5.86-2.68-5.86-5.98V5.98C0,2.68,2.63,0,5.86,0Z'/%3e%3c/clipPath%3e%3c/defs%3e%3cg%3e%3cpath%20class='cls-3'%20d='M128.98,67.66V1.44h12.85v66.22h-12.85ZM140.03,47.48v-11.08h12.85c2.53,0,4.69-.51,6.47-1.53,1.78-1.02,3.15-2.43,4.12-4.23.96-1.8,1.45-3.84,1.45-6.13,0-2.4-.48-4.5-1.45-6.31-.97-1.8-2.34-3.2-4.12-4.19-1.78-.99-3.94-1.49-6.47-1.49h-12.85V1.44h11.77c5.55,0,10.27.9,14.17,2.7,3.89,1.8,6.86,4.37,8.92,7.7,2.05,3.33,3.08,7.31,3.08,11.94v1.44c0,4.5-1.03,8.44-3.08,11.8-2.05,3.36-5.02,5.95-8.92,7.75-3.89,1.8-8.62,2.7-14.17,2.7h-11.77Z'/%3e%3cpath%20class='cls-3'%20d='M195.43,68.92c-3.56,0-6.67-.63-9.32-1.89-2.66-1.26-4.72-3.06-6.2-5.41-1.48-2.34-2.22-5.16-2.22-8.47,0-3.6.88-6.55,2.63-8.83,1.75-2.28,4.26-3.99,7.51-5.13,3.26-1.14,7.06-1.71,11.41-1.71h11.31v7.57h-11.5c-2.9,0-5.12.69-6.65,2.07-1.54,1.38-2.31,3.18-2.31,5.41s.77,4.02,2.31,5.41c1.54,1.38,3.76,2.07,6.65,2.07,1.75,0,3.36-.32,4.84-.94,1.48-.63,2.7-1.71,3.67-3.24.96-1.53,1.51-3.62,1.63-6.26l3.08,3.51c-.3,3.42-1.13,6.31-2.49,8.65s-3.23,4.13-5.61,5.36c-2.38,1.23-5.3,1.85-8.74,1.85ZM211.27,67.66v-14.5h-2.08v-16.13c0-2.76-.69-4.85-2.08-6.26-1.39-1.41-3.5-2.12-6.34-2.12-1.51,0-3.32.03-5.43.09-2.11.06-4.24.13-6.38.23-2.14.09-4.06.2-5.75.32v-10.63c1.39-.12,2.94-.24,4.66-.36,1.72-.12,3.51-.19,5.39-.23,1.87-.03,3.62-.05,5.25-.05,5.07,0,9.28.66,12.63,1.98,3.35,1.32,5.88,3.41,7.6,6.26,1.72,2.85,2.58,6.56,2.58,11.13v30.27h-10.05Z'/%3e%3cpath%20class='cls-3'%20d='M238.82,66.58l-15.93-47.84h12.67l15.12,47.84h-11.86ZM227.78,86.94v-10.72h9.23c1.75,0,3.21-.23,4.39-.68s2.16-1.17,2.94-2.16c.78-.99,1.39-2.36,1.81-4.1l13.22-50.54h12.04l-14.57,53.24c-.97,3.66-2.32,6.59-4.07,8.78-1.75,2.19-4,3.77-6.74,4.73-2.75.96-6.14,1.44-10.18,1.44h-8.06ZM243.08,66.58v-9.91h10.5v9.91h-10.5Z'/%3e%3cpath%20class='cls-3'%20d='M306.73,69.37c-6.03,0-11.18-1.04-15.43-3.11-4.25-2.07-7.72-4.8-10.41-8.2-2.69-3.39-4.66-7.06-5.93-10.99-1.27-3.93-1.9-7.76-1.9-11.49v-1.98c0-4.08.65-8.11,1.95-12.07,1.3-3.96,3.29-7.57,5.97-10.81,2.68-3.24,6.12-5.84,10.32-7.79,4.19-1.95,9.16-2.93,14.89-2.93s11.19,1.08,15.66,3.24c4.47,2.16,8.03,5.17,10.68,9.01,2.65,3.84,4.25,8.35,4.8,13.51h-13.03c-.42-3-1.46-5.52-3.12-7.57-1.66-2.04-3.77-3.6-6.34-4.68-2.57-1.08-5.45-1.62-8.64-1.62s-6.07.57-8.6,1.71c-2.53,1.14-4.65,2.73-6.34,4.77-1.69,2.04-2.97,4.45-3.85,7.21-.88,2.76-1.31,5.8-1.31,9.1s.44,6.25,1.31,9.01c.88,2.76,2.19,5.18,3.94,7.25,1.75,2.07,3.91,3.68,6.47,4.82,2.56,1.14,5.54,1.71,8.92,1.71,4.95,0,9.11-1.22,12.49-3.65,3.38-2.43,5.43-5.84,6.16-10.23h13.04c-.6,4.68-2.2,8.98-4.8,12.88-2.6,3.91-6.16,7.03-10.68,9.37-4.53,2.34-9.93,3.51-16.2,3.51Z'/%3e%3cpath%20class='cls-3'%20d='M368.45,69.37c-4.35,0-8.18-.69-11.5-2.07-3.32-1.38-6.13-3.24-8.42-5.59-2.29-2.34-4.03-5.01-5.21-8.02-1.18-3-1.76-6.16-1.76-9.46v-1.89c0-3.36.6-6.56,1.81-9.59,1.21-3.03,2.97-5.73,5.3-8.11,2.32-2.37,5.16-4.23,8.51-5.59,3.35-1.35,7.11-2.03,11.27-2.03s7.9.68,11.22,2.03c3.32,1.35,6.14,3.21,8.46,5.59,2.32,2.37,4.09,5.08,5.3,8.11,1.21,3.03,1.81,6.23,1.81,9.59v1.89c0,3.3-.59,6.46-1.77,9.46-1.18,3-2.91,5.68-5.2,8.02-2.29,2.34-5.1,4.2-8.42,5.59-3.32,1.38-7.12,2.07-11.41,2.07ZM368.45,58.65c3.02,0,5.58-.68,7.69-2.03,2.11-1.35,3.73-3.18,4.84-5.5,1.12-2.31,1.68-4.94,1.68-7.88s-.57-5.58-1.72-7.93c-1.15-2.34-2.78-4.19-4.89-5.54-2.11-1.35-4.65-2.03-7.6-2.03s-5.51.68-7.65,2.03c-2.14,1.35-3.79,3.2-4.93,5.54-1.15,2.34-1.72,4.99-1.72,7.93s.56,5.57,1.68,7.88c1.12,2.31,2.73,4.14,4.84,5.5,2.11,1.35,4.71,2.03,7.79,2.03Z'/%3e%3cpath%20class='cls-3'%20d='M401.66,67.66V18.74h9.96v20.99h-.9c0-4.98.66-9.14,1.99-12.48,1.33-3.33,3.3-5.84,5.93-7.52,2.63-1.68,5.9-2.52,9.82-2.52h.54c5.85,0,10.29,1.88,13.31,5.63,3.02,3.75,4.53,9.35,4.53,16.8v28.02h-12.58v-29.1c0-3-.88-5.43-2.63-7.3-1.75-1.86-4.1-2.79-7.06-2.79s-5.57.96-7.47,2.88c-1.9,1.92-2.85,4.45-2.85,7.57v28.74h-12.58Z'/%3e%3cpath%20class='cls-3'%20d='M449.26,27.93v-9.19h34.76v9.19h-34.76ZM476.96,68.29c-4.59,0-8.34-.58-11.27-1.76-2.93-1.17-5.1-3.15-6.52-5.95-1.42-2.79-2.13-6.56-2.13-11.31V4.96h11.86l-.09,45.14c0,2.4.65,4.25,1.95,5.54,1.3,1.29,3.15,1.94,5.57,1.94h7.7v10.72h-7.06Z'/%3e%3cpath%20class='cls-3'%20d='M490.01,67.66V18.74h9.96v20.72h-.27c0-6.97,1.51-12.27,4.53-15.9,3.02-3.63,7.45-5.45,13.31-5.45h1.81v10.9h-3.44c-4.23,0-7.5,1.14-9.82,3.42-2.32,2.28-3.49,5.56-3.49,9.82v25.41h-12.58Z'/%3e%3cpath%20class='cls-3'%20d='M547.05,69.37c-4.35,0-8.18-.69-11.5-2.07-3.32-1.38-6.13-3.24-8.42-5.59-2.29-2.34-4.03-5.01-5.21-8.02-1.18-3-1.76-6.16-1.76-9.46v-1.89c0-3.36.6-6.56,1.81-9.59,1.21-3.03,2.97-5.73,5.3-8.11,2.32-2.37,5.16-4.23,8.51-5.59,3.35-1.35,7.11-2.03,11.27-2.03s7.9.68,11.22,2.03c3.32,1.35,6.14,3.21,8.46,5.59,2.32,2.37,4.09,5.08,5.3,8.11,1.21,3.03,1.81,6.23,1.81,9.59v1.89c0,3.3-.59,6.46-1.77,9.46-1.18,3-2.91,5.68-5.2,8.02-2.29,2.34-5.1,4.2-8.42,5.59-3.32,1.38-7.12,2.07-11.41,2.07ZM547.05,58.65c3.02,0,5.58-.68,7.69-2.03,2.11-1.35,3.73-3.18,4.84-5.5,1.12-2.31,1.68-4.94,1.68-7.88s-.57-5.58-1.72-7.93c-1.15-2.34-2.78-4.19-4.89-5.54-2.11-1.35-4.65-2.03-7.6-2.03s-5.51.68-7.65,2.03c-2.14,1.35-3.79,3.2-4.93,5.54-1.15,2.34-1.72,4.99-1.72,7.93s.56,5.57,1.68,7.88c1.12,2.31,2.73,4.14,4.84,5.5,2.11,1.35,4.71,2.03,7.79,2.03Z'/%3e%3cpath%20class='cls-3'%20d='M574.11,11.26V1.89h18.74v9.37h-18.74ZM580.27,67.66V1.89h12.58v65.77h-12.58Z'/%3e%3c/g%3e%3cg%20class='cls-4'%3e%3cg%3e%3cpath%20class='cls-3'%20d='M101.79,68.31V0h6.83v68.31h-6.83Z'/%3e%3cpath%20class='cls-3'%20d='M94.95,68.31V0h5.69v68.31h-5.69Z'/%3e%3cpath%20class='cls-3'%20d='M92.68,68.31h-3.99V0h3.99'/%3e%3cpath%20class='cls-3'%20d='M81.29,68.31V0h2.85v68.31h-2.85Z'/%3e%3cpath%20class='cls-3'%20d='M74.45,68.31V0h1.71v68.31h-1.71Z'/%3e%3c/g%3e%3c/g%3e%3cg%20class='cls-2'%3e%3cg%3e%3cpath%20class='cls-3'%20d='M60.18,68.31V0h7.36v68.31h-7.36Z'/%3e%3cpath%20class='cls-3'%20d='M51.49,68.31V0h6.69v68.31h-6.69Z'/%3e%3cpath%20class='cls-3'%20d='M43.46,68.31V0h5.35v68.31h-5.35Z'/%3e%3cpath%20class='cls-3'%20d='M34.77,68.31V0h4.68v68.31h-4.68Z'/%3e%3cpath%20class='cls-3'%20d='M26.08,68.31V0h3.34v68.31h-3.34Z'/%3e%3cpath%20class='cls-3'%20d='M17.39,68.31V0h2.67v68.31h-2.67Z'/%3e%3cpath%20class='cls-3'%20d='M8.69,68.31V0h2.01v68.31h-2.01Z'/%3e%3cpath%20class='cls-3'%20d='M0,68.31V0h.67v68.31h-.67Z'/%3e%3c/g%3e%3c/g%3e%3c/svg%3e", G_ = "data:image/svg+xml,%3c?xml%20version='1.0'%20encoding='UTF-8'?%3e%3csvg%20id='Layer_1'%20data-name='Layer%201'%20xmlns='http://www.w3.org/2000/svg'%20xmlns:xlink='http://www.w3.org/1999/xlink'%20viewBox='0%200%20592.85%2086.94'%3e%3cdefs%3e%3cstyle%3e%20.cls-1%20{%20fill:%20none;%20}%20.cls-2%20{%20clip-path:%20url(%23clippath-1);%20}%20.cls-3%20{%20fill:%20%23fafafa;%20}%20.cls-4%20{%20clip-path:%20url(%23clippath);%20}%20%3c/style%3e%3cclipPath%20id='clippath'%3e%3cpath%20class='cls-1'%20d='M73.32,0h29.73c3.15,0,5.7,2.65,5.7,5.92v57.09c0,3.27-2.55,5.92-5.7,5.92h-29.73c-3.15,0-5.7-2.65-5.7-5.92V5.92c0-3.27,2.55-5.92,5.7-5.92Z'/%3e%3c/clipPath%3e%3cclipPath%20id='clippath-1'%3e%3cpath%20class='cls-1'%20d='M5.86,0h55.89c3.24,0,5.86,2.68,5.86,5.98v56.96c0,3.3-2.63,5.98-5.86,5.98H5.86c-3.24,0-5.86-2.68-5.86-5.98V5.98C0,2.68,2.63,0,5.86,0Z'/%3e%3c/clipPath%3e%3c/defs%3e%3cg%3e%3cpath%20class='cls-3'%20d='M128.98,67.66V1.44h12.85v66.22h-12.85ZM140.03,47.48v-11.08h12.85c2.53,0,4.69-.51,6.47-1.53,1.78-1.02,3.15-2.43,4.12-4.23.96-1.8,1.45-3.84,1.45-6.13,0-2.4-.48-4.5-1.45-6.31-.97-1.8-2.34-3.2-4.12-4.19-1.78-.99-3.94-1.49-6.47-1.49h-12.85V1.44h11.77c5.55,0,10.27.9,14.17,2.7,3.89,1.8,6.86,4.37,8.92,7.7,2.05,3.33,3.08,7.31,3.08,11.94v1.44c0,4.5-1.03,8.44-3.08,11.8-2.05,3.36-5.02,5.95-8.92,7.75-3.89,1.8-8.62,2.7-14.17,2.7h-11.77Z'/%3e%3cpath%20class='cls-3'%20d='M195.43,68.92c-3.56,0-6.67-.63-9.32-1.89-2.66-1.26-4.72-3.06-6.2-5.41-1.48-2.34-2.22-5.16-2.22-8.47,0-3.6.88-6.55,2.63-8.83,1.75-2.28,4.26-3.99,7.51-5.13,3.26-1.14,7.06-1.71,11.41-1.71h11.31v7.57h-11.5c-2.9,0-5.12.69-6.65,2.07-1.54,1.38-2.31,3.18-2.31,5.41s.77,4.02,2.31,5.41c1.54,1.38,3.76,2.07,6.65,2.07,1.75,0,3.36-.32,4.84-.94,1.48-.63,2.7-1.71,3.67-3.24.96-1.53,1.51-3.62,1.63-6.26l3.08,3.51c-.3,3.42-1.13,6.31-2.49,8.65s-3.23,4.13-5.61,5.36c-2.38,1.23-5.3,1.85-8.74,1.85ZM211.27,67.66v-14.5h-2.08v-16.13c0-2.76-.69-4.85-2.08-6.26-1.39-1.41-3.5-2.12-6.34-2.12-1.51,0-3.32.03-5.43.09-2.11.06-4.24.13-6.38.23-2.14.09-4.06.2-5.75.32v-10.63c1.39-.12,2.94-.24,4.66-.36,1.72-.12,3.51-.19,5.39-.23,1.87-.03,3.62-.05,5.25-.05,5.07,0,9.28.66,12.63,1.98,3.35,1.32,5.88,3.41,7.6,6.26,1.72,2.85,2.58,6.56,2.58,11.13v30.27h-10.05Z'/%3e%3cpath%20class='cls-3'%20d='M238.82,66.58l-15.93-47.84h12.67l15.12,47.84h-11.86ZM227.78,86.94v-10.72h9.23c1.75,0,3.21-.23,4.39-.68s2.16-1.17,2.94-2.16c.78-.99,1.39-2.36,1.81-4.1l13.22-50.54h12.04l-14.57,53.24c-.97,3.66-2.32,6.59-4.07,8.78-1.75,2.19-4,3.77-6.74,4.73-2.75.96-6.14,1.44-10.18,1.44h-8.06ZM243.08,66.58v-9.91h10.5v9.91h-10.5Z'/%3e%3cpath%20class='cls-3'%20d='M306.73,69.37c-6.03,0-11.18-1.04-15.43-3.11-4.25-2.07-7.72-4.8-10.41-8.2-2.69-3.39-4.66-7.06-5.93-10.99-1.27-3.93-1.9-7.76-1.9-11.49v-1.98c0-4.08.65-8.11,1.95-12.07,1.3-3.96,3.29-7.57,5.97-10.81,2.68-3.24,6.12-5.84,10.32-7.79,4.19-1.95,9.16-2.93,14.89-2.93s11.19,1.08,15.66,3.24c4.47,2.16,8.03,5.17,10.68,9.01,2.65,3.84,4.25,8.35,4.8,13.51h-13.03c-.42-3-1.46-5.52-3.12-7.57-1.66-2.04-3.77-3.6-6.34-4.68-2.57-1.08-5.45-1.62-8.64-1.62s-6.07.57-8.6,1.71c-2.53,1.14-4.65,2.73-6.34,4.77-1.69,2.04-2.97,4.45-3.85,7.21-.88,2.76-1.31,5.8-1.31,9.1s.44,6.25,1.31,9.01c.88,2.76,2.19,5.18,3.94,7.25,1.75,2.07,3.91,3.68,6.47,4.82,2.56,1.14,5.54,1.71,8.92,1.71,4.95,0,9.11-1.22,12.49-3.65,3.38-2.43,5.43-5.84,6.16-10.23h13.04c-.6,4.68-2.2,8.98-4.8,12.88-2.6,3.91-6.16,7.03-10.68,9.37-4.53,2.34-9.93,3.51-16.2,3.51Z'/%3e%3cpath%20class='cls-3'%20d='M368.45,69.37c-4.35,0-8.18-.69-11.5-2.07-3.32-1.38-6.13-3.24-8.42-5.59-2.29-2.34-4.03-5.01-5.21-8.02-1.18-3-1.76-6.16-1.76-9.46v-1.89c0-3.36.6-6.56,1.81-9.59,1.21-3.03,2.97-5.73,5.3-8.11,2.32-2.37,5.16-4.23,8.51-5.59,3.35-1.35,7.11-2.03,11.27-2.03s7.9.68,11.22,2.03c3.32,1.35,6.14,3.21,8.46,5.59,2.32,2.37,4.09,5.08,5.3,8.11,1.21,3.03,1.81,6.23,1.81,9.59v1.89c0,3.3-.59,6.46-1.77,9.46-1.18,3-2.91,5.68-5.2,8.02-2.29,2.34-5.1,4.2-8.42,5.59-3.32,1.38-7.12,2.07-11.41,2.07ZM368.45,58.65c3.02,0,5.58-.68,7.69-2.03,2.11-1.35,3.73-3.18,4.84-5.5,1.12-2.31,1.68-4.94,1.68-7.88s-.57-5.58-1.72-7.93c-1.15-2.34-2.78-4.19-4.89-5.54-2.11-1.35-4.65-2.03-7.6-2.03s-5.51.68-7.65,2.03c-2.14,1.35-3.79,3.2-4.93,5.54-1.15,2.34-1.72,4.99-1.72,7.93s.56,5.57,1.68,7.88c1.12,2.31,2.73,4.14,4.84,5.5,2.11,1.35,4.71,2.03,7.79,2.03Z'/%3e%3cpath%20class='cls-3'%20d='M401.66,67.66V18.74h9.96v20.99h-.9c0-4.98.66-9.14,1.99-12.48,1.33-3.33,3.3-5.84,5.93-7.52,2.63-1.68,5.9-2.52,9.82-2.52h.54c5.85,0,10.29,1.88,13.31,5.63,3.02,3.75,4.53,9.35,4.53,16.8v28.02h-12.58v-29.1c0-3-.88-5.43-2.63-7.3-1.75-1.86-4.1-2.79-7.06-2.79s-5.57.96-7.47,2.88c-1.9,1.92-2.85,4.45-2.85,7.57v28.74h-12.58Z'/%3e%3cpath%20class='cls-3'%20d='M449.26,27.93v-9.19h34.76v9.19h-34.76ZM476.96,68.29c-4.59,0-8.34-.58-11.27-1.76-2.93-1.17-5.1-3.15-6.52-5.95-1.42-2.79-2.13-6.56-2.13-11.31V4.96h11.86l-.09,45.14c0,2.4.65,4.25,1.95,5.54,1.3,1.29,3.15,1.94,5.57,1.94h7.7v10.72h-7.06Z'/%3e%3cpath%20class='cls-3'%20d='M490.01,67.66V18.74h9.96v20.72h-.27c0-6.97,1.51-12.27,4.53-15.9,3.02-3.63,7.45-5.45,13.31-5.45h1.81v10.9h-3.44c-4.23,0-7.5,1.14-9.82,3.42-2.32,2.28-3.49,5.56-3.49,9.82v25.41h-12.58Z'/%3e%3cpath%20class='cls-3'%20d='M547.05,69.37c-4.35,0-8.18-.69-11.5-2.07-3.32-1.38-6.13-3.24-8.42-5.59-2.29-2.34-4.03-5.01-5.21-8.02-1.18-3-1.76-6.16-1.76-9.46v-1.89c0-3.36.6-6.56,1.81-9.59,1.21-3.03,2.97-5.73,5.3-8.11,2.32-2.37,5.16-4.23,8.51-5.59,3.35-1.35,7.11-2.03,11.27-2.03s7.9.68,11.22,2.03c3.32,1.35,6.14,3.21,8.46,5.59,2.32,2.37,4.09,5.08,5.3,8.11,1.21,3.03,1.81,6.23,1.81,9.59v1.89c0,3.3-.59,6.46-1.77,9.46-1.18,3-2.91,5.68-5.2,8.02-2.29,2.34-5.1,4.2-8.42,5.59-3.32,1.38-7.12,2.07-11.41,2.07ZM547.05,58.65c3.02,0,5.58-.68,7.69-2.03,2.11-1.35,3.73-3.18,4.84-5.5,1.12-2.31,1.68-4.94,1.68-7.88s-.57-5.58-1.72-7.93c-1.15-2.34-2.78-4.19-4.89-5.54-2.11-1.35-4.65-2.03-7.6-2.03s-5.51.68-7.65,2.03c-2.14,1.35-3.79,3.2-4.93,5.54-1.15,2.34-1.72,4.99-1.72,7.93s.56,5.57,1.68,7.88c1.12,2.31,2.73,4.14,4.84,5.5,2.11,1.35,4.71,2.03,7.79,2.03Z'/%3e%3cpath%20class='cls-3'%20d='M574.11,11.26V1.89h18.74v9.37h-18.74ZM580.27,67.66V1.89h12.58v65.77h-12.58Z'/%3e%3c/g%3e%3cg%20class='cls-4'%3e%3cg%3e%3cpath%20class='cls-3'%20d='M101.79,68.31V0h6.83v68.31h-6.83Z'/%3e%3cpath%20class='cls-3'%20d='M94.95,68.31V0h5.69v68.31h-5.69Z'/%3e%3cpath%20class='cls-3'%20d='M92.68,68.31h-3.99V0h3.99'/%3e%3cpath%20class='cls-3'%20d='M81.29,68.31V0h2.85v68.31h-2.85Z'/%3e%3cpath%20class='cls-3'%20d='M74.45,68.31V0h1.71v68.31h-1.71Z'/%3e%3c/g%3e%3c/g%3e%3cg%20class='cls-2'%3e%3cg%3e%3cpath%20class='cls-3'%20d='M60.18,68.31V0h7.36v68.31h-7.36Z'/%3e%3cpath%20class='cls-3'%20d='M51.49,68.31V0h6.69v68.31h-6.69Z'/%3e%3cpath%20class='cls-3'%20d='M43.46,68.31V0h5.35v68.31h-5.35Z'/%3e%3cpath%20class='cls-3'%20d='M34.77,68.31V0h4.68v68.31h-4.68Z'/%3e%3cpath%20class='cls-3'%20d='M26.08,68.31V0h3.34v68.31h-3.34Z'/%3e%3cpath%20class='cls-3'%20d='M17.39,68.31V0h2.67v68.31h-2.67Z'/%3e%3cpath%20class='cls-3'%20d='M8.69,68.31V0h2.01v68.31h-2.01Z'/%3e%3cpath%20class='cls-3'%20d='M0,68.31V0h.67v68.31h-.67Z'/%3e%3c/g%3e%3c/g%3e%3c/svg%3e", K_ = (e) => {
	if (typeof e == "string") return e;
	if (e instanceof URL) return e.toString();
	if (typeof e == "object" && "src" in e) {
		let t = e.src;
		if (typeof t == "string") return t;
	}
	return "/favicon.ico";
};
K_(z_), K_(U_), K_(W_), K_(G_), K_(B_), K_(V_), K_(H_);
// ../ui/src/lib/theme/useElementColourMode.ts
function q_(e) {
	let [t, n] = J("light");
	return Hi(() => {
		let t = e.current, r = t?.ownerDocument.defaultView;
		if (!t || !r) return;
		let i = typeof r.matchMedia == "function" ? r.matchMedia("(prefers-color-scheme: dark)") : void 0, a, o = () => {
			a = void 0;
			let e = r.getComputedStyle(t).colorScheme, o = e === "dark" || e.includes("dark") && !!i?.matches;
			n(o ? "dark" : "light");
		}, s = () => {
			a === void 0 && (a = r.requestAnimationFrame(o));
		}, c = new r.MutationObserver(s);
		for (let e = t; e; e = e.parentElement) c.observe(e, {
			attributes: !0,
			attributeFilter: [
				"class",
				"style",
				"data-theme",
				"data-pc-colour-mode"
			]
		});
		return i?.addEventListener("change", s), t.ownerDocument.addEventListener("load", s, !0), o(), () => {
			c.disconnect(), a !== void 0 && r.cancelAnimationFrame(a), i?.removeEventListener("change", s), t.ownerDocument.removeEventListener("load", s, !0);
		};
	}, [e]), t;
}
Ii(async () => ({ default: (await import("./PickerCalendar-CrpszhTe.js").then((e) => e.n)).PickerCalendar }));
// ../ui/src/lib/ControlInput.tsx
var J_ = /* @__PURE__ */ new Set([
	"xs",
	"sm",
	"md",
	"lg",
	"xl"
]), Y_ = (e) => typeof e == "string" && J_.has(e), X_ = V("rounded-[var(--pc-radius-input,var(--pc-radius-3xl))]", "cursor-text", "focus-within:[background-color:var(--pc-color-input-background,var(--pc-palette-input-background,var(--pc-resolved-theme-surface)))]", "focus-within:hover:[background-color:var(--pc-color-input-background-hover,var(--pc-color-input-background,var(--pc-palette-input-background,var(--pc-resolved-theme-surface))))]"), Z_ = {
	xl: "[--pc-size-input-height:3rem] [--pc-space-input-padding-x:1.25rem] [--pc-space-input-padding-y:0.625rem]",
	lg: "[--pc-size-input-height:2.625rem] [--pc-space-input-padding-x:1rem] [--pc-space-input-padding-y:0.5625rem]",
	md: "[--pc-size-input-height:2.25rem] [--pc-space-input-padding-x:0.875rem] [--pc-space-input-padding-y:0.5rem]",
	sm: "[--pc-size-input-height:2rem] [--pc-space-input-padding-x:0.75rem] [--pc-space-input-padding-y:0.3125rem]",
	xs: "[--pc-size-input-height:2rem] [--pc-space-input-padding-x:0.75rem] [--pc-space-input-padding-y:0.375rem]"
}, Q_ = V("font-normal text-[var(--pc-color-input-foreground,var(--pc-resolved-theme-foreground))]", "placeholder:text-[var(--pc-color-input-placeholder,var(--pc-color-foreground-muted))]", "disabled:cursor-not-allowed"), $_ = V("shrink-0 text-[var(--pc-color-input-icon,var(--pc-color-foreground-muted))]", "[&_svg]:h-4 [&_svg]:w-4"), ev = Pi(function({ appearance: e = "solid", size: t, variant: n, className: r, inputClassName: i, leadingAdornmentClassName: a, trailingAdornmentClassName: o, inputProps: s, ...c }, l) {
	let u = Y_(t) ? t : void 0, d = Y_(t) ? void 0 : t, f = {
		...s,
		"data-pc-appearance": e
	};
	return /* @__PURE__ */ Y(Di, {
		ref: l,
		...c,
		size: d,
		variant: n,
		className: H(X_, u && Z_[u], r),
		inputClassName: H(Q_, Mt.typography, i),
		leadingAdornmentClassName: H($_, a),
		trailingAdornmentClassName: H($_, o),
		inputProps: f
	});
});
ev.displayName = "ControlInput";
// ../ui/src/lib/codeEditorTypography.ts
var tv = "--pc-font-code-size", nv = "pc-code-editor-responsive [--pc-resolved-code-editor-font-size:13px] [--pc-resolved-code-editor-line-height:20px]", rv = (e) => ({
	"--pc-resolved-code-editor-font-size": `${e.fontSizePx.toString()}px`,
	"--pc-resolved-code-editor-line-height": `${e.lineHeightPx.toString()}px`
}), iv = (e, t, n) => {
	if (!e.trim()) return null;
	let r = document.createElement("span");
	r.style.position = "absolute", r.style.visibility = "hidden", r.style.pointerEvents = "none", r.style.fontSize = `var(${tv})`, t.append(r);
	let i = n.getComputedStyle(r).fontSize;
	r.remove();
	let a = Number.parseFloat(i);
	return Number.isFinite(a) ? a : null;
}, av = (e) => ({
	fontSizePx: ov(),
	lineHeightPx: 20
}), ov = () => {
	if (typeof document > "u") return 13;
	let e = document.defaultView;
	if (!e) return 13;
	let t = document.documentElement;
	return iv(e.getComputedStyle(t).getPropertyValue(tv), t, e) ?? 13;
}, sv = H(Ct, ye, ke, "border-[var(--pc-color-input-editor-border,var(--pc-color-input-border,var(--pc-color-border)))]"), cv = "pc-monaco-scoped", lv = [
	[
		"foreground",
		"202020",
		"e5e5e5"
	],
	[
		"background",
		"ffffff",
		"171717"
	],
	[
		"comment",
		"637269",
		"9aafa1"
	],
	[
		"keyword",
		"7e22ce",
		"d8b4fe"
	],
	[
		"string",
		"166534",
		"86efac"
	],
	[
		"number",
		"92400e",
		"fcd34d"
	],
	[
		"type",
		"075985",
		"7dd3fc"
	],
	[
		"regexp",
		"9f1239",
		"fda4af"
	],
	[
		"tag",
		"1d4ed8",
		"93c5fd"
	],
	[
		"attribute",
		"854d0e",
		"fde047"
	],
	[
		"delimiter",
		"525252",
		"a3a3a3"
	],
	[
		"invalid",
		"b91c1c",
		"fca5a5"
	]
];
function uv(e) {
	let t = lv.map((t) => t[e === "dark" ? 2 : 1]);
	return {
		encodedTokensColors: t,
		rules: [
			{
				token: "",
				foreground: t[0],
				background: t[1]
			},
			...lv.slice(2).map(([e], n) => ({
				token: e,
				foreground: t[n + 2]
			})),
			{
				token: "attribute.name",
				foreground: t[9]
			},
			{
				token: "attribute.value",
				foreground: t[4]
			},
			{
				token: "identifier",
				foreground: t[0]
			},
			{
				token: "annotation",
				foreground: t[6]
			}
		]
	};
}
var dv = /* @__PURE__ */ new WeakSet();
function fv(e) {
	dv.has(e) || (e.editor.defineTheme(cv, {
		base: "vs",
		inherit: !1,
		...uv("light"),
		colors: {
			"editor.background": "#00000000",
			"editor.foreground": "#202020",
			"editor.lineHighlightBorder": "#00000000",
			"editorGutter.background": "#00000000",
			"editorGutter.border": "#00000000",
			"editorWidget.border": "#d4d4d4",
			"editorError.foreground": "#dc2626",
			"editorWarning.foreground": "#b45309",
			"editorInfo.foreground": "#0284c7"
		}
	}), dv.add(e)), e.editor.setTheme(cv);
}
// ../ui/src/lib/monacoTheme.ts
var pv = "var(--pc-font-family-mono,var(--font-mono,ui-monospace)), ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, \"Liberation Mono\", \"Courier New\", monospace";
[
	nv,
	sv,
	"min-h-0 h-full w-full overflow-hidden"
].join(" ");
// ../ui/src/lib/monacoShared.ts
var mv = () => ({
	automaticLayout: !0,
	fontFamily: pv,
	fontSize: ov(),
	lineHeight: 20,
	lineNumbers: "on",
	lineNumbersMinChars: 3,
	lineDecorationsWidth: 0,
	renderLineHighlight: "all",
	scrollBeyondLastLine: !1,
	stickyScroll: { enabled: !1 },
	wordWrap: "on",
	tabSize: 2,
	insertSpaces: !0,
	detectIndentation: !1,
	padding: {
		top: 0,
		bottom: 0
	}
}), hv = (e, t, n, r) => ({
	...mv(),
	...e,
	readOnly: t,
	ariaLabel: n ?? e?.ariaLabel,
	placeholder: r ?? e?.placeholder,
	minimap: {
		...e?.minimap ?? {},
		enabled: !1
	}
}), gv = typeof window > "u" ? zi : Hi, _v = (e, t) => e.fontSizePx === t.fontSizePx && e.lineHeightPx === t.lineHeightPx;
function vv(e, t) {
	let n = e.ownerDocument.createElement("span");
	n.setAttribute("aria-hidden", "true"), Object.assign(n.style, {
		position: "absolute",
		visibility: "hidden",
		pointerEvents: "none",
		fontSize: `var(--pc-code-editor-font-size,var(--pc-font-code-size,${t.fontSizePx.toString()}px))`,
		lineHeight: `var(--pc-code-editor-line-height,${t.lineHeightPx.toString()}px)`
	}), e.append(n);
	let r = e.ownerDocument.defaultView?.getComputedStyle(n), i = Number.parseFloat(r?.fontSize ?? ""), a = Number.parseFloat(r?.lineHeight ?? "");
	return n.remove(), {
		fontSizePx: Number.isFinite(i) ? i : t.fontSizePx,
		lineHeightPx: Number.isFinite(a) ? a : t.lineHeightPx
	};
}
var yv = (e) => {
	let [t, n] = J(null);
	return gv(() => {
		n(e.current);
	}, [e]), bv(t);
}, bv = (e) => {
	let [t, n] = J(() => av(null));
	return gv(() => {
		if (!e) return;
		let t = null, r = (t) => {
			let r = vv(e, av(t));
			n((e) => _v(e, r) ? e : r);
		}, i = () => e.getBoundingClientRect().width;
		r(i());
		let a = () => {
			t !== null && window.cancelAnimationFrame(t), t = window.requestAnimationFrame(() => {
				t = null, r(i());
			});
		}, o = typeof ResizeObserver > "u" ? void 0 : new ResizeObserver(a);
		o?.observe(e);
		let s = new MutationObserver(a), c = [];
		for (let t = e; t; t = t.parentElement) c.push(t), s.observe(t, {
			attributes: !0,
			attributeFilter: ["class", "style"]
		}), t.addEventListener("pc-cashier-theme-refresh", a);
		return e.ownerDocument.addEventListener("load", a, !0), e.ownerDocument.fonts?.addEventListener("loadingdone", a), () => {
			t !== null && window.cancelAnimationFrame(t), o?.disconnect(), s.disconnect();
			for (let e of c) e.removeEventListener("pc-cashier-theme-refresh", a);
			e.ownerDocument.removeEventListener("load", a, !0), e.ownerDocument.fonts?.removeEventListener("loadingdone", a);
		};
	}, [e]), t;
};
// ../ui/src/lib/useCodeEditorCursorColours.ts
function xv(e) {
	Hi(() => {
		let t = e.current, n = t?.ownerDocument.defaultView;
		if (!t || !n) return;
		let r, i = "--pc-resolved-editor-cursor-text", a = "--pc-resolved-editor-cursor-background", o = () => {
			r = void 0;
			let e = t.ownerDocument.createElement("span");
			e.setAttribute("aria-hidden", "true"), Object.assign(e.style, {
				position: "absolute",
				visibility: "hidden",
				pointerEvents: "none",
				color: "var(--pc-color-input-foreground,var(--pc-resolved-theme-foreground))",
				backgroundColor: "var(--pc-color-input-background,var(--pc-resolved-theme-surface))"
			}), t.append(e);
			let o = n.getComputedStyle(e), s = o.color, c = [o.backgroundColor];
			for (let e = t; e; e = e.parentElement) c.push(n.getComputedStyle(e).backgroundColor);
			e.style.backgroundColor = "Canvas", c.push(n.getComputedStyle(e).backgroundColor), e.remove();
			let l = Hg(c);
			for (let [e, n] of [[i, s], [a, l]]) n && t.style.getPropertyValue(e) !== n && t.style.setProperty(e, n);
		}, s = () => {
			r === void 0 && (r = n.requestAnimationFrame(o));
		}, c = new n.MutationObserver(s), l = [];
		for (let e = t; e; e = e.parentElement) l.push(e), c.observe(e, {
			attributes: !0,
			attributeFilter: [
				"class",
				"style",
				"data-theme",
				"data-pc-colour-mode"
			]
		}), e.addEventListener("pc-cashier-theme-refresh", s);
		let u = (e) => e instanceof n.Element && e.matches("style,link[rel=\"stylesheet\"]"), d = new n.MutationObserver((e) => {
			e.some((e) => u(e.target) || e.target.parentElement?.matches("style") || Array.from(e.addedNodes).concat(Array.from(e.removedNodes)).some(u)) && s();
		}), f = {
			childList: !0,
			characterData: !0,
			subtree: !0,
			attributes: !0,
			attributeFilter: [
				"media",
				"href",
				"disabled"
			]
		};
		d.observe(t.ownerDocument.head, f);
		let p = t.closest("[data-pc-colour-mode],.pc-cashier__root");
		p && d.observe(p, f);
		let m = typeof n.ResizeObserver == "function" ? new n.ResizeObserver(s) : void 0;
		m?.observe(t);
		let h = typeof n.matchMedia == "function" ? n.matchMedia("(prefers-color-scheme: dark)") : void 0;
		return h?.addEventListener("change", s), n.addEventListener("resize", s), t.ownerDocument.addEventListener("load", s, !0), o(), () => {
			c.disconnect(), d.disconnect(), m?.disconnect(), r !== void 0 && n.cancelAnimationFrame(r), h?.removeEventListener("change", s), n.removeEventListener("resize", s), t.ownerDocument.removeEventListener("load", s, !0);
			for (let e of l) e.removeEventListener("pc-cashier-theme-refresh", s);
			t.style.removeProperty(i), t.style.removeProperty(a);
		};
	}, [e]);
}
// ../ui/src/lib/CodeInput.tsx
var Sv = Ii(async () => ({ default: (await import("./dist-DTV9m36U.js")).default }));
function Cv() {
	let [e, t] = J(!1);
	return zi(() => {
		let e = window.requestAnimationFrame(() => {
			t(!0);
		});
		return () => {
			window.cancelAnimationFrame(e);
		};
	}, []), e;
}
function wv({ value: e, onChange: t, language: n, theme: r, beforeMount: i, onMount: a, options: o, path: s, saveViewState: c, keepCurrentModel: l, height: u, width: d, loading: f }) {
	return Cv() ? /* @__PURE__ */ Y(ji, {
		fallback: f,
		children: /* @__PURE__ */ Y(Sv, {
			value: e,
			onChange: t,
			language: n,
			theme: r,
			beforeMount: i,
			onMount: a,
			options: o,
			path: s,
			saveViewState: c,
			keepCurrentModel: l,
			height: u,
			width: d,
			loading: f
		})
	}) : f;
}
bt(Ov);
var Tv = {
	container: `${ot.container} pc-code-input w-full min-w-0`,
	label: {
		base: `${It} ${Ge}`,
		disabled: "text-[var(--pc-color-depth-5)]"
	},
	wrapper: {
		base: [
			gt,
			ye,
			"relative flex w-full min-w-0 overflow-hidden",
			"border-[var(--pc-color-input-editor-border,var(--pc-color-input-border,var(--pc-color-border)))]",
			"focus-within:border-[var(--pc-color-input-focus-border,var(--pc-palette-input-focus-border,var(--pc-color-input-focus-ring,var(--pc-resolved-theme-foreground))))]",
			Ye
		].join(" "),
		disabled: "cursor-not-allowed opacity-70"
	},
	editorShell: [nv, "min-h-0 w-full overflow-hidden rounded-[inherit]"].join(" "),
	editorFrame: "relative h-full w-full",
	message: {
		error: Be.error,
		helper: Be.helper
	},
	fallback: "h-full w-full resize-none bg-transparent px-3 py-3 font-mono text-[length:var(--pc-code-editor-font-size,var(--pc-font-code-size))] leading-[var(--pc-code-editor-line-height,20px)] text-[var(--pc-resolved-theme-foreground)] outline-0"
}, Ev = (e) => e?.trim() || void 0, Dv = (e, t) => typeof t == "number" ? `${t.toString()}px` : typeof t == "string" && t.trim() ? t : `${Math.max((e ?? 6) * 20 + 28, 112).toString()}px`;
function Ov({ value: e, onChange: t, language: n, label: r, ariaLabel: i, "aria-label": a, "aria-required": o, "aria-labelledby": s, "aria-describedby": c, helperText: l, error: u, variant: d, containerClassName: f, className: p, editorClassName: m, labelClassName: h, messageClassName: g, helperClassName: _, errorClassName: v, disabled: y = !1, required: b, readOnly: x = !1, reserveMessageSpace: S = !0, id: C, name: w, placeholder: T, rows: E, height: D, modelPath: O, saveViewState: k = !0, keepCurrentModel: A = !1, options: j }) {
	let M = Bi(), [N, P] = J(!1), [F, I] = J(!1), L = C ?? M, R = `${L}-message`, ee = [c, u || l ? R : void 0].filter(Boolean).join(" ") || void 0, { dataTheme: z } = Pt({
		variant: d,
		hasError: !!u
	}), te = i ?? a ?? Ne(r) ?? "Code editor", B = o ?? b ?? j?.ariaRequired ?? !1, ne = K(() => Dv(E, D), [D, E]), re = q(null), ie = q(null);
	xv(re);
	let ae = q_(re), oe = yv(re), se = K(() => ({
		...j,
		ariaRequired: B,
		fontSize: j?.fontSize ?? oe.fontSizePx,
		lineHeight: j?.lineHeight ?? oe.lineHeightPx
	}), [
		j,
		B,
		oe.fontSizePx,
		oe.lineHeightPx
	]), ce = K(() => Ev(O), [O]), le = K(() => hv(se, x || y, te, T), [
		y,
		T,
		x,
		te,
		se
	]), ue = H(Tv.wrapper.base, y ? Tv.wrapper.disabled : void 0, p), de = H(Tv.editorShell, m), fe = K(() => ({
		height: ne,
		...rv(oe)
	}), [ne, oe]), pe = r ? /* @__PURE__ */ Y("div", {
		"data-pc-ui": "",
		className: H(Tv.label.base, y ? Tv.label.disabled : void 0, h),
		title: Ne(r),
		children: r
	}) : null, me = W((e) => {
		fv(e);
	}, []), he = W((e, t) => {
		fv(t), ie.current = e, P(!0);
	}, []), ge = W((e) => {
		let t = e.currentTarget, n = ie.current, r = (n?.getModel())?.getValue().replace(/\r\n?/gu, "\n");
		if (n && r === t.value) {
			let e = (e) => {
				let n = t.value.slice(0, e).split("\n");
				return {
					lineNumber: n.length,
					column: (n.at(-1)?.length ?? 0) + 1
				};
			}, r = e(t.selectionStart), i = e(t.selectionEnd), a = t.selectionDirection === "backward", o = a ? i : r, s = a ? r : i;
			n.setSelection({
				selectionStartLineNumber: o.lineNumber,
				selectionStartColumn: o.column,
				positionLineNumber: s.lineNumber,
				positionColumn: s.column
			});
		}
		I(!1);
	}, []), _e = W((e) => {
		e && y && I(!1);
	}, [y]), ve = N && !F, ye = W((e) => {
		e && (e.inert = !ve);
	}, [ve]), be = W((e) => {
		t?.(e ?? "");
	}, [t]);
	return /* @__PURE__ */ X(Je, {
		messageId: R,
		baseClassName: Tv.container,
		containerClassName: f,
		styles: Tv.message,
		error: u,
		helper: l,
		messageClassName: g,
		helperClassName: _,
		errorClassName: v,
		reserveSpace: S,
		dataTheme: z,
		children: [pe, /* @__PURE__ */ Y("div", {
			"data-pc-ui": "",
			className: ue,
			"data-slot": "code-input-shell",
			role: "group",
			"aria-label": s ? void 0 : te,
			"aria-labelledby": s,
			"aria-describedby": ee,
			children: /* @__PURE__ */ Y("div", {
				"data-pc-ui": "",
				ref: re,
				"data-pc-monaco-mode": ae,
				className: de,
				style: fe,
				children: /* @__PURE__ */ X("div", {
					"data-pc-ui": "",
					className: Tv.editorFrame,
					children: [!ve && /* @__PURE__ */ Y("textarea", {
						"data-pc-ui": "",
						ref: _e,
						id: L,
						"aria-label": s ? void 0 : te,
						"aria-labelledby": s,
						"aria-describedby": c,
						"aria-required": B,
						required: B,
						name: w,
						value: e,
						onChange: (e) => {
							be(e.currentTarget.value);
						},
						onFocus: () => {
							I(!0);
						},
						onBlur: ge,
						readOnly: x,
						disabled: y,
						spellCheck: !1,
						placeholder: T,
						className: Tv.fallback
					}), /* @__PURE__ */ Y("div", {
						"data-pc-ui": "",
						ref: ye,
						className: V("h-full w-full", !ve && "pointer-events-none invisible absolute inset-0"),
						"aria-hidden": !ve,
						children: /* @__PURE__ */ Y(wv, {
							value: e,
							onChange: be,
							language: n,
							theme: cv,
							beforeMount: me,
							onMount: he,
							options: le,
							path: ce,
							saveViewState: k,
							keepCurrentModel: A,
							height: "100%",
							width: "100%",
							loading: null
						})
					})]
				})
			})
		})]
	});
}
// ../ui-foundation/src/lib/multiSelection.ts
var kv = (e, t) => {
	let n = new Set(e), r = [];
	for (let e of t) n.has(e.value) && (r.push(e.value), n.delete(e.value));
	for (let t of e) n.has(t) && (r.push(t), n.delete(t));
	return r;
};
function Av(e, t) {
	return Array.from(/* @__PURE__ */ new Set([...e, ...t]));
}
// ../ui/src/lib/MultiSelect.tsx
var jv = {
	container: `${ot.container} w-full min-w-0`,
	control: {
		base: [
			"peer flex w-full min-w-0 flex-1 items-center overflow-hidden bg-transparent px-0 outline-0",
			Mt.typography,
			mt
		].join(" "),
		spacing: Mt.spacing.default,
		hiddenSpacing: Mt.spacing.hiddenDefault,
		compactSpacing: Mt.spacing.compact,
		compactHiddenSpacing: Mt.spacing.hiddenCompact,
		interactive: "cursor-pointer",
		disabled: "cursor-not-allowed pointer-events-none text-[var(--pc-color-input-disabled-foreground,var(--pc-color-foreground-muted))] opacity-70"
	},
	chips: {
		container: "flex min-h-[1.25rem] min-w-0 max-w-full flex-1 flex-wrap items-center gap-1.5 overflow-x-hidden",
		placeholder: "text-[var(--pc-color-input-placeholder,var(--pc-color-foreground-muted))]"
	},
	adornment: {
		base: kt.base,
		trailing: Ce,
		disabled: "text-[var(--pc-color-input-disabled-foreground,var(--pc-color-foreground-muted))]"
	},
	dropdown: {
		menu: "",
		menuAbove: "",
		menuBelow: "",
		content: "flex min-h-0 flex-col",
		list: "min-h-0 overflow-y-auto overscroll-y-contain px-1 py-1 [&_[role=option]]:my-0.5",
		optionRow: "group relative px-1 py-0.5 first:pt-1 last:pb-1",
		optionButton: "flex min-w-0 w-full items-center justify-between gap-3 rounded-[var(--pc-radius-xl)] px-3 py-2 text-left text-sm transition-colors hover:[background:var(--pc-resolved-theme-muted-background)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--pc-color-border)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--pc-resolved-theme-surface)]",
		optionLabelWrap: "min-w-0 flex-1",
		optionLabel: "block truncate text-sm text-[var(--pc-resolved-theme-foreground)]",
		optionDescription: "mt-0.5 block text-xs text-[var(--pc-color-foreground-muted)]",
		empty: "px-3 py-3 text-sm text-[var(--pc-color-foreground-muted)]"
	},
	message: {
		error: Be.error,
		helper: Be.helper
	}
}, Mv = (e) => {
	if (!Array.isArray(e)) return [];
	let t = /* @__PURE__ */ new Set();
	for (let n of e) {
		let e = "";
		typeof n == "string" ? e = n.trim() : (typeof n == "number" || typeof n == "boolean") && (e = String(n).trim()), e && t.add(e);
	}
	return [...t];
}, Nv = (e) => `Add "${e}"`, Pv = (e) => ({
	target: { name: e },
	currentTarget: { name: e }
}), Fv = (e, t) => ({
	target: {
		name: e,
		value: t
	},
	currentTarget: {
		name: e,
		value: t
	}
}), Iv = Pi(function({ options: e, variant: t, label: n, hideLabel: r, helperText: i, belowFieldContent: a, belowFieldContentInheritsTheme: o = !0, error: s, containerClassName: c, className: l, labelClassName: u, messageClassName: d, helperClassName: f, errorClassName: p, field: m, meta: h, form: g, innerRef: _, onChange: v, onBlur: y, validation: b, required: x, density: S = "default", reserveMessageSpace: C, id: w, name: T, value: E, defaultValue: D, placeholder: O = "Select one or more values", searchPlaceholder: k = "Search values", disabled: A = !1, emptyMessage: j = "No values available.", noMatchesMessage: M = "No values match your search.", creatable: N = !1, createOptionLabel: P = Nv, skeleton: F = !1 }, I) {
	let [L, R] = J(), ee = s ?? L, [z, te] = J(() => Mv(D)), [B, ne] = J(!1), [re, ie] = J(""), ae = W((e) => {
		v?.(e.currentTarget.value);
	}, [v]), oe = W(() => {
		y?.();
	}, [y]), { inputId: se, resolvedName: ce, handleChange: le, handleBlur: ue, resolvedValue: de, errorContent: fe, helperContent: pe, mergedRef: me } = it({
		forwardedRef: I,
		field: m,
		meta: h,
		form: g,
		innerRef: _,
		id: w,
		name: T,
		value: E,
		defaultValue: D,
		explicitError: ee,
		helperText: i,
		onChange: ae,
		onBlur: oe
	}), he = W((e) => {
		R(e);
	}, []), ge = W((e) => Array.isArray(e) ? e.join(",") : e, []), { onChange: _e, onBlur: ve, normalizedValidation: ye } = ht({
		value: de,
		required: x,
		validation: b,
		metaTouched: h?.touched,
		submitCount: g?.submitCount,
		resolvedName: ce,
		setFieldError: g?.setFieldError,
		handleChange: le,
		handleBlur: ue,
		setManagedError: he,
		getValueFromChangeEvent: (e) => e.currentTarget.value,
		normalizeValue: ge
	}), be = de !== void 0, xe = K(() => be ? Mv(de) : z, [
		z,
		be,
		de
	]), Se = K(() => kv(xe, e), [e, xe]), Ce = K(() => new Set(Se), [Se]), we = K(() => {
		let t = /* @__PURE__ */ new Map();
		return e.forEach((e) => {
			t.set(e.value, e);
		}), t;
	}, [e]), Te = K(() => Se.map((e) => {
		let t = we.get(e);
		return {
			value: e,
			label: t?.label ?? e,
			disabled: t?.disabled === !0
		};
	}), [we, Se]), De = St(re), Oe = K(() => vt(e, (e) => [
		e.label,
		e.value,
		e.description
	]), [e]), ke = K(() => {
		if (!De) return e;
		let t = pt(Oe, De);
		if (!N) return t;
		let n = re.trim(), r = e.some((e) => e.value.toLowerCase() === De || rt(e.label).trim().toLowerCase() === De), i = xe.some((e) => e.toLowerCase() === De);
		return !n || r || i ? t : [...t, {
			value: n,
			label: P(n)
		}];
	}, [
		N,
		P,
		De,
		e,
		Oe,
		re,
		xe
	]), je = K(() => e.filter((e) => !e.disabled).map((e) => e.value), [e]), Pe = K(() => ke.filter((e) => !e.disabled).map((e) => e.value), [ke]), Fe = Pe, Ie = jt(ke, Pe, e.length >= 200), Le = q(null), ze = q(null), Be = W((e) => {
		Le.current = e, me(e);
	}, [me]), He = W((e) => {
		ze.current = e;
	}, []), Ue = W((e) => {
		Be(e instanceof HTMLDivElement ? e : null);
	}, [Be]), Ge = se, Ke = `${Ge}-listbox`, qe = `${Ge}-label`, Ye = W(() => {
		ne(!1), ie("");
	}, []), Xe = W(() => {
		A || ne(!0);
	}, [A]), Ze = !F && !!fe, { dataTheme: et } = Pt({
		variant: t,
		hasError: Ze
	}), nt = W((t) => {
		let n = kv(Mv(t), e);
		be || te(n), _e(Fv(ce, n));
	}, [
		be,
		e,
		ce,
		_e
	]), ot = W((e) => {
		if (!e) return;
		let t = we.get(e);
		t?.disabled || (Ce.has(e) ? nt(Se.filter((t) => t !== e)) : (nt([...Se, e]), N && !t && ie("")));
	}, [
		N,
		nt,
		we,
		Ce,
		Se
	]), ct = W(() => {
		if (Se.length === 0) return;
		let e = Se.slice(0, -1);
		nt(e);
	}, [nt, Se]), lt = W(() => {
		Fe.length !== 0 && nt(Av(Se, Fe));
	}, [
		nt,
		Fe,
		Se
	]), mt = W(() => {
		nt([]);
	}, [nt]), gt = (e) => {
		A || e.nativeEvent.isComposing || ([
			"Enter",
			" ",
			"ArrowDown",
			"ArrowUp"
		].includes(e.key) && (e.preventDefault(), Xe()), e.key === "Backspace" && !B && Se.length > 0 && (e.preventDefault(), ct()));
	}, _t = (e) => {
		if (!at(e) && (e.key === "Backspace" && re.length === 0 && ct(), e.key === "Enter" && !e.currentTarget.getAttribute("aria-activedescendant"))) {
			e.preventDefault(), e.preventBaseUIHandler();
			let t = ke.find((e) => !e.disabled);
			t && ot(t.value);
		}
	}, bt = (e) => {
		let t = e.relatedTarget;
		t instanceof Node && ze.current?.contains(t) || t instanceof Element && t.closest(`[data-dropdown-menu-owner="${Ge}"]`) || (Ye(), ve(Pv(ce)));
	}, xt = n ?? ce ?? "", Ct = Ne(xt), { hideLabel: wt } = $e(), Tt = r ?? wt ?? !1, Et = !Tt && (typeof n != "string" || n.length !== 0), kt = S === "compact", At = B && !A, Mt = Ae({
		hideLabel: !0,
		isCompact: kt,
		withLabelDefaultClassName: jv.control.spacing,
		hiddenLabelDefaultClassName: jv.control.hiddenSpacing,
		withLabelCompactClassName: jv.control.compactSpacing,
		hiddenLabelCompactClassName: jv.control.compactHiddenSpacing
	}), Ft = Ee(Ze, u), It = Me({
		compact: kt,
		disabled: A,
		invalid: Ze,
		open: At,
		className: l
	}), Lt = H(jv.control.base, Te.length ? "absolute inset-0 z-10 h-full" : Mt, A ? jv.control.disabled : jv.control.interactive, Ze ? Qe : void 0), Rt = H(jv.chips.container, "pointer-events-none relative z-20 py-1"), zt = H(kt ? "[--_pc-input-message-size:12px] [--_pc-input-message-line-height:16px]" : void 0, d), Bt = Tt && typeof xt == "string" && xt.length > 0 ? xt : void 0, Vt = ye?.required?.value ?? x, Ht = (e) => {
		let t = e.target;
		t instanceof Node && ze.current?.contains(t) && !Le.current?.contains(t) && (A || (B ? Ye() : (Le.current?.focus({ preventScroll: !0 }), Xe())));
	}, Ut = H(jv.adornment.base, jv.adornment.trailing, A ? jv.adornment.disabled : void 0), Wt = pe !== void 0 || fe !== void 0, Gt = !Wt && C !== !1;
	if (F) {
		let e = Wt ? /* @__PURE__ */ Y(Re, {
			compact: kt,
			helper: pe,
			error: fe,
			reserveSpace: !1
		}) : void 0, t = kt ? "h-5" : "h-6";
		return /* @__PURE__ */ X(Je, {
			baseClassName: jv.container,
			containerClassName: c,
			dataTheme: et,
			styles: jv.message,
			messageClassName: zt,
			helperClassName: f,
			errorClassName: p,
			helper: e,
			reserveSpace: Gt,
			children: [Et && /* @__PURE__ */ Y("span", {
				"data-pc-ui": "",
				id: qe,
				className: Ft,
				title: Ct,
				children: xt
			}), /* @__PURE__ */ X("div", {
				"data-pc-ui": "",
				className: It,
				"data-skeleton": "true",
				"data-slot": "multiselect-skeleton-shell",
				children: [/* @__PURE__ */ Y("div", {
					"data-pc-ui": "",
					className: H(jv.control.base, kt ? "px-0" : void 0, Mt),
					children: /* @__PURE__ */ X("div", {
						"data-pc-ui": "",
						"data-theme": "neutral",
						className: Rt,
						children: [/* @__PURE__ */ Y(We, { className: H(t, "w-20 rounded-full") }), /* @__PURE__ */ Y(We, { className: H(t, "w-16 rounded-full") })]
					})
				}), /* @__PURE__ */ Y("div", {
					"data-pc-ui": "",
					className: Ut,
					children: /* @__PURE__ */ Y(We, { className: "h-4 w-4 rounded-full" })
				})]
			})]
		});
	}
	return /* @__PURE__ */ Y(tt, {
		multiple: !0,
		modal: !1,
		open: At,
		onOpenChange: (e, t) => {
			!e && t.reason === "item-press" ? t.cancel() : e ? Xe() : Ye();
		},
		value: Se,
		onValueChange: (e) => {
			let t = e.some((e) => !Ce.has(e) && !we.has(e));
			nt(e), N && t && ie("");
		},
		inputValue: re,
		onInputValueChange: (e, t) => {
			t.reason === "input-change" && ie(e);
		},
		items: je,
		filteredItems: Pe,
		virtualized: Ie.enabled,
		onItemHighlighted: Ie.onItemHighlighted,
		filter: null,
		autoHighlight: !0,
		disabled: A,
		children: /* @__PURE__ */ X(Je, {
			baseClassName: jv.container,
			containerClassName: c,
			belowFieldContent: a,
			belowFieldContentInheritsTheme: o,
			dataTheme: et,
			styles: jv.message,
			messageClassName: zt,
			helperClassName: f,
			errorClassName: p,
			messageId: `${se}-message`,
			error: fe,
			helper: pe,
			reserveSpace: C !== !1,
			children: [Et && /* @__PURE__ */ Y("span", {
				"data-pc-ui": "",
				id: qe,
				className: Ft,
				title: Ct,
				children: xt
			}), /* @__PURE__ */ X("div", {
				"data-pc-ui": "",
				ref: He,
				className: It,
				onBlurCapture: bt,
				onClick: Ht,
				"data-slot": "multiselect-shell",
				"data-disabled": A || void 0,
				children: [
					/* @__PURE__ */ X("div", {
						"data-pc-ui": "",
						className: "flex min-w-0 flex-1 flex-wrap items-center gap-1",
						children: [Te.length > 0 && /* @__PURE__ */ Y(yt, {
							className: Rt,
							children: Te.map((e) => {
								let t = rt(e.label).trim() || e.value;
								return /* @__PURE__ */ Y(ut, {
									disabled: A || e.disabled,
									removeLabel: `Remove ${t}`,
									children: t
								}, e.value);
							})
						}), /* @__PURE__ */ Y(Nt, {
							"data-pc-ui": "",
							render: /* @__PURE__ */ Y("div", { "data-pc-ui": "" }),
							nativeButton: !1,
							id: Ge,
							ref: Ue,
							role: "combobox",
							tabIndex: A ? -1 : 0,
							"aria-controls": `${Ke}-dialog`,
							"aria-expanded": At,
							"aria-haspopup": "dialog",
							"aria-describedby": fe || pe ? `${se}-message` : void 0,
							"aria-invalid": fe ? !0 : void 0,
							"aria-disabled": A ? !0 : void 0,
							"aria-label": Bt,
							"aria-labelledby": Et ? qe : void 0,
							"aria-required": Vt ? !0 : void 0,
							className: Lt,
							onKeyDown: gt,
							"data-name": ce,
							children: Te.length === 0 && /* @__PURE__ */ Y("span", {
								"data-pc-ui": "",
								"data-slot": "multiselect-placeholder",
								className: jv.chips.placeholder,
								children: O
							})
						})]
					}),
					/* @__PURE__ */ Y("div", {
						"data-pc-ui": "",
						className: Ut,
						children: /* @__PURE__ */ Y(Ve, { open: At })
					}),
					/* @__PURE__ */ Y(ft, {
						id: `${Ke}-dialog`,
						open: At,
						onClose: Ye,
						labelledBy: Et ? qe : void 0,
						ariaLabel: Bt,
						ownerId: Ge,
						anchorRef: ze,
						dialog: !0,
						children: /* @__PURE__ */ X("div", {
							"data-pc-ui": "",
							className: jv.dropdown.content,
							children: [
								/* @__PURE__ */ Y(Ot, {
									query: re,
									onKeyDown: _t,
									placeholder: k,
									ariaLabel: "Search options"
								}),
								/* @__PURE__ */ X(st, { children: [/* @__PURE__ */ Y(Dt, {
									onClick: lt,
									disabled: Fe.length === 0,
									label: De ? "Select all matching" : "Select all"
								}), /* @__PURE__ */ Y(Dt, {
									onClick: mt,
									disabled: Se.length === 0,
									label: "Deselect all"
								})] }),
								/* @__PURE__ */ Y(dt, {
									id: Ke,
									"aria-labelledby": Et ? qe : void 0,
									"aria-label": Bt,
									"aria-multiselectable": "true",
									className: jv.dropdown.list,
									options: ke,
									selected: (e) => Ce.has(e),
									empty: e.length === 0 ? j : M,
									choiceWindow: Ie
								})
							]
						})
					})
				]
			})]
		})
	});
});
Iv.displayName = "MultiSelect", bt(Iv);
// ../ui/src/lib/SearchSelect.tsx
var Lv = {
	container: `${ot.container} w-full min-w-0`,
	inner: qe,
	control: {
		base: [
			"peer flex w-full min-w-0 flex-1 items-center overflow-hidden bg-transparent px-0 outline-0",
			Mt.typography,
			mt,
			"cursor-pointer text-left"
		].join(" "),
		inputBase: De,
		spacing: Mt.spacing.select,
		hiddenSpacing: Mt.spacing.hiddenSelect,
		compactSpacing: Mt.spacing.selectCompact,
		compactHiddenSpacing: Mt.spacing.hiddenSelectCompact,
		disabled: "cursor-not-allowed pointer-events-none text-[var(--pc-color-input-disabled-foreground,var(--pc-color-foreground-muted))] opacity-70"
	},
	adornment: {
		base: kt.base,
		trailing: Ce,
		disabled: "text-[var(--pc-color-input-disabled-foreground,var(--pc-color-foreground-muted))]"
	},
	dropdown: {
		menu: "overflow-y-hidden",
		content: "flex min-h-0 flex-col",
		list: "min-h-0 overflow-y-auto overscroll-y-contain scroll-fade-y py-1",
		optionRow: "group relative px-1 py-0.5 first:pt-1 last:pb-1",
		optionButton: "flex min-w-0 w-full items-center justify-between gap-3 rounded-[var(--pc-radius-xl)] px-3 py-2 text-left text-sm transition-colors hover:[background:var(--pc-color-depth-1)] active:[background:var(--pc-color-depth-1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--pc-color-border)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--pc-resolved-theme-surface)] disabled:cursor-not-allowed disabled:opacity-60",
		optionLabelWrap: "min-w-0 flex-1",
		optionLabel: "block truncate text-sm text-[var(--pc-resolved-theme-foreground)]",
		optionDescription: "mt-0.5 block text-xs text-[var(--pc-color-foreground-muted)]",
		optionSelectedIcon: "shrink-0 text-[var(--pc-resolved-theme-foreground)]",
		empty: "px-3 py-3 text-sm text-[var(--pc-color-foreground-muted)]",
		footer: "shrink-0 border-t border-[var(--pc-color-border-weakest)] p-1",
		footerAction: "justify-start rounded-[var(--pc-radius-xl)]"
	},
	message: {
		error: Be.error,
		helper: Be.helper
	}
}, Rv = (e) => e?.trim() ?? "", zv = Pi(function({ options: e, value: t, onChange: n, onOpenChange: r, variant: i, label: a, hideLabel: o = !1, helperText: s, error: c, containerClassName: l, className: u, labelClassName: d, messageClassName: f, helperClassName: p, errorClassName: m, required: h = !1, density: g = "default", reserveMessageSpace: _ = !0, id: v, "aria-labelledby": y, "aria-describedby": b, "aria-invalid": x, name: S, placeholder: C = "Select a value", disabled: w = !1, emptyMessage: T = "No values are available.", noMatchesMessage: E = "No values match your search.", footerAction: D }, O) {
	let k = Bi(), A = v ?? k, j = `${A}-label`, M = y ?? (a ? j : void 0), N = `${A}-listbox`, P = q(null), F = q(null), I = q(!1), L = q(""), [R, ee] = J(!1), [z, te] = J(""), [B, ne] = J(!1), re = Rv(t), ie = St(B ? z : ""), ae = K(() => vt(e, (e) => [
		e.value,
		e.searchText,
		e.label,
		e.description
	]), [e]), oe = K(() => ie ? pt(ae, ie) : e, [
		ie,
		e,
		ae
	]), se = K(() => e.some((e) => e.value.trim().toLowerCase() === ie), [ie, e]), ce = z.trim(), le = ce.length > 0 && !se, ue = K(() => e.filter((e) => !e.disabled).map((e) => e.value), [e]), de = K(() => le ? [...oe, {
		value: ce,
		label: `Use "${ce}"`
	}] : oe, [
		oe,
		le,
		ce
	]), fe = K(() => de.filter((e) => !e.disabled).map((e) => e.value), [de]), pe = jt(de, fe, e.length >= 200), me = !!c || x === !0 || x === "true", { dataTheme: he } = Pt({
		variant: i,
		hasError: me
	}), ge = W((e) => {
		P.current = e, typeof O == "function" ? O(e) : O && (O.current = e);
	}, [O]), _e = W((e) => {
		F.current = e;
	}, []), ve = W((e) => {
		I.current !== e && (I.current = e, ee(e), r?.(e));
	}, [r]), ye = W(() => {
		I.current || (L.current = re), ve(!0);
	}, [re, ve]), be = W(() => {
		ve(!1), te(""), ne(!1);
	}, [ve]), xe = W((e) => {
		te(e), ne(!1), n?.(e), be();
	}, [be, n]), Se = W((e) => {
		at(e) || e.key !== "Enter" || le && ce && !e.currentTarget.getAttribute("aria-activedescendant") && (e.preventDefault(), xe(ce));
	}, [
		le,
		xe,
		ce
	]), Ce = W(() => {
		D && !D.disabled && (be(), D.onSelect());
	}, [be, D]), we = g === "compact", Te = Ae({
		hideLabel: !0,
		isCompact: we,
		withLabelDefaultClassName: Lv.control.spacing,
		hiddenLabelDefaultClassName: Lv.control.hiddenSpacing,
		withLabelCompactClassName: Lv.control.compactSpacing,
		hiddenLabelCompactClassName: Lv.control.compactHiddenSpacing
	}), De = Ee(me, d), Oe = Me({
		compact: we,
		disabled: w,
		invalid: me,
		open: R,
		className: u
	}), ke = H(Lv.control.inputBase, Te, w ? Lv.control.disabled : void 0), je = H(Lv.adornment.base, Lv.adornment.trailing, w ? Lv.adornment.disabled : void 0), Pe = ie ? E : T, Fe = !o && a ? /* @__PURE__ */ Y("span", {
		"data-pc-ui": "",
		id: j,
		className: De,
		title: Ne(a),
		children: a
	}) : null, Ie = /* @__PURE__ */ Y("span", {
		"data-pc-ui": "",
		"data-slot": "search-select-chevron",
		className: "inline-flex",
		children: /* @__PURE__ */ Y(Ve, {
			open: R,
			spinOnGroupFocus: !0
		})
	});
	return /* @__PURE__ */ X(tt, {
		inline: !0,
		modal: !1,
		open: R,
		onOpenChange: (e) => {
			e ? ye() : be();
		},
		value: re || null,
		onValueChange: (e) => {
			xe(e ?? "");
		},
		inputValue: B ? z : re,
		onInputValueChange: (e, t) => {
			t.reason === "input-change" && (ne(!0), te(e), n?.(e));
		},
		items: ue,
		filteredItems: fe,
		virtualized: pe.enabled,
		onItemHighlighted: pe.onItemHighlighted,
		filter: null,
		autoHighlight: !0,
		disabled: w,
		children: [/* @__PURE__ */ X(Je, {
			baseClassName: Lv.container,
			containerClassName: l,
			styles: Lv.message,
			messageId: `${A}-message`,
			error: c,
			helper: s,
			messageClassName: f,
			helperClassName: p,
			errorClassName: m,
			reserveSpace: _,
			dataTheme: he,
			children: [
				o && a ? /* @__PURE__ */ Y("span", {
					"data-pc-ui": "",
					id: j,
					className: "sr-only",
					children: a
				}) : null,
				!o && Fe,
				/* @__PURE__ */ Y(Ze, { children: /* @__PURE__ */ X("label", {
					"data-pc-ui": "",
					htmlFor: A,
					className: Oe,
					ref: _e,
					"data-slot": "search-select-shell",
					"data-disabled": w || void 0,
					children: [
						/* @__PURE__ */ Y("div", {
							"data-pc-ui": "",
							className: Lv.inner,
							children: /* @__PURE__ */ Y(_t, {
								"data-pc-ui": "",
								ref: ge,
								id: A,
								name: S,
								type: "text",
								autoComplete: "off",
								role: "combobox",
								"aria-expanded": R,
								"aria-controls": N,
								"aria-haspopup": "listbox",
								"aria-labelledby": M,
								"aria-describedby": [b, c || s ? `${A}-message` : void 0].filter(Boolean).join(" ") || void 0,
								"aria-invalid": me ? !0 : void 0,
								"aria-required": h,
								className: ke,
								disabled: w,
								value: R && B ? z : re,
								placeholder: C,
								onFocus: () => {
									ye();
								},
								onClick: () => {
									ye();
								},
								onKeyDown: Se
							})
						}),
						R && B && z && /* @__PURE__ */ Y(He, {
							label: typeof a == "string" && a ? `Clear search in ${a}` : "Clear search",
							onClear: () => {
								ne(!1), te(""), n?.(L.current), P.current?.focus({ preventScroll: !0 });
							}
						}),
						/* @__PURE__ */ Y("span", {
							"data-pc-ui": "",
							className: je,
							children: Ie
						})
					]
				}) })
			]
		}), /* @__PURE__ */ Y(ft, {
			anchorRef: F,
			open: R,
			onClose: be,
			labelledBy: a ? j : void 0,
			children: /* @__PURE__ */ X("div", {
				"data-pc-ui": "",
				className: Lv.dropdown.content,
				children: [/* @__PURE__ */ Y(dt, {
					id: N,
					"aria-labelledby": a ? j : void 0,
					className: Lv.dropdown.list,
					options: de,
					selected: (e) => e === re,
					empty: Pe,
					choiceWindow: pe
				}), D && /* @__PURE__ */ Y("div", {
					"data-pc-ui": "",
					"data-slot": "search-select-footer",
					className: Lv.dropdown.footer,
					children: /* @__PURE__ */ Y(br, {
						type: "button",
						variant: "neutral",
						appearance: "ghost",
						size: "sm",
						fullWidth: !0,
						className: Lv.dropdown.footerAction,
						label: D.label,
						leadingIcon: D.leadingIcon,
						disabled: D.disabled,
						onClick: Ce
					})
				})]
			})
		})]
	});
});
bt(zv), Oe(zv);
var Bv = Pi(function({ allowCustomValue: e, ...t }, n) {
	if (e) return /* @__PURE__ */ Y(zv, {
		...t,
		ref: n
	});
	let { options: r, value: i = "", onChange: a, footerAction: o, placeholder: s = "Select value", searchPlaceholder: c = "Search", ...l } = t, u = r.some((e) => e.value === i);
	return /* @__PURE__ */ X(wt, {
		...l,
		value: i,
		buttonRef: (e) => {
			Et(n, e);
		},
		searchable: !0,
		searchPlaceholder: c,
		popupAction: o,
		optionLabelByValue: Object.fromEntries(r.map((e) => [e.value, e.label])),
		optionDescriptionByValue: Object.fromEntries(r.map((e) => [e.value, e.description])),
		optionSearchTextByValue: Object.fromEntries(r.map((e) => [e.value, e.searchText])),
		onChange: (e) => {
			a?.(e.currentTarget.value);
		},
		children: [!u && /* @__PURE__ */ Y("option", {
			"data-pc-ui": "",
			value: i,
			hidden: !0,
			disabled: !0,
			children: i || s
		}), r.map((e) => /* @__PURE__ */ Y("option", {
			"data-pc-ui": "",
			value: e.value,
			disabled: e.disabled,
			children: rt(e.label)
		}, e.value))]
	});
});
Bv.displayName = "SearchSelect", bt(Bv), Oe(Bv);
// ../ui/src/lib/Checkbox.tsx
var Vv = (e, t) => [e, t].filter(Boolean).join(" ") || void 0, Hv = {
	container: `${ot.container} min-w-0`,
	row: "relative inline-flex max-w-full items-start gap-[var(--pc-space-input-gap,0.75rem)]",
	rowEnabled: "cursor-pointer",
	rowDisabled: "cursor-not-allowed opacity-50",
	input: "peer absolute start-0 top-0.5 z-10 m-0 h-[var(--pc-size-checkbox,1rem)] w-[var(--pc-size-checkbox,1rem)] cursor-[inherit] opacity-0",
	control: {
		base: [
			"relative mt-0.5 inline-flex h-[var(--pc-size-checkbox,1rem)] w-[var(--pc-size-checkbox,1rem)] shrink-0 items-center justify-center overflow-hidden border",
			"rounded-[var(--pc-radius-checkbox,calc(5px*var(--pc-radius-factor,1)))]",
			"[background:var(--pc-color-input-checkbox-background,transparent)]",
			"border-[var(--pc-color-input-checkbox-border,var(--pc-color-input-focus-border,var(--pc-palette-input-focus-border,var(--pc-color-border))))]",
			"peer-hover:not-peer-checked:not-peer-indeterminate:border-[var(--pc-color-input-checkbox-border-hover,var(--pc-color-input-checkbox-border,var(--pc-color-input-focus-border,var(--pc-palette-input-focus-border,var(--pc-color-border)))))]",
			ct,
			"peer-focus-visible:not-peer-checked:border-[var(--pc-color-input-focus-border,var(--pc-palette-input-focus-border))]",
			"peer-checked:border-[var(--pc-color-input-checkbox-background-checked,var(--pc-color-input-foreground,var(--pc-resolved-theme-foreground)))]",
			"peer-checked:[background:var(--pc-color-input-checkbox-background-checked,var(--pc-color-input-foreground,var(--pc-resolved-theme-foreground)))]",
			"peer-checked:[&_[data-slot=checkbox-check]]:opacity-100",
			"peer-indeterminate:border-[var(--pc-color-input-checkbox-background-checked,var(--pc-color-input-foreground,var(--pc-resolved-theme-foreground)))]",
			"peer-indeterminate:[background:var(--pc-color-input-checkbox-background-checked,var(--pc-color-input-foreground,var(--pc-resolved-theme-foreground)))]",
			"peer-disabled:border-[var(--pc-color-input-checkbox-border-disabled,var(--pc-color-input-checkbox-border,var(--pc-color-border)))]",
			"peer-disabled:[background:var(--pc-color-input-disabled-background,var(--pc-color-input-checkbox-background,transparent))]",
			"peer-disabled:text-[var(--pc-color-input-disabled-foreground,var(--pc-color-foreground-muted))]",
			"peer-checked:peer-disabled:border-[var(--pc-color-input-checkbox-border-checked-disabled,var(--pc-color-input-checkbox-background-checked,var(--pc-color-brand)))]",
			"peer-checked:peer-disabled:[background:var(--pc-color-input-checkbox-background-checked-disabled,var(--pc-color-input-checkbox-background-checked,var(--pc-color-input-foreground,var(--pc-resolved-theme-foreground))))]",
			"peer-indeterminate:peer-disabled:border-[var(--pc-color-input-checkbox-border-checked-disabled,var(--pc-color-input-checkbox-background-checked,var(--pc-color-brand)))]",
			"peer-indeterminate:peer-disabled:[background:var(--pc-color-input-checkbox-background-checked-disabled,var(--pc-color-input-checkbox-background-checked,var(--pc-color-input-foreground,var(--pc-resolved-theme-foreground))))]"
		].join(" "),
		invalid: [
			Tt,
			"peer-focus-visible:not-peer-checked:border-[var(--pc-color-input-invalid-border,var(--pc-palette-input-invalid-border))]",
			"border-[var(--pc-color-input-invalid-border,var(--pc-palette-input-invalid-border,var(--pc-color-input-checkbox-border,var(--pc-color-destructive-ink))))]",
			"peer-hover:not-peer-checked:border-[var(--pc-color-input-invalid-border,var(--pc-palette-input-invalid-border,var(--pc-color-input-checkbox-border,var(--pc-color-destructive-ink))))]"
		].join(" ")
	},
	check: "pointer-events-none inline-flex h-3.5 w-3.5 items-center justify-center text-[var(--pc-color-input-checkbox-icon,var(--pc-color-input-background,var(--pc-palette-input-background,var(--pc-resolved-theme-surface))))] opacity-0",
	checkIcon: "h-3.5 w-3.5",
	dash: "pointer-events-none h-0.5 w-2 rounded-full [background:var(--pc-color-input-checkbox-icon,var(--pc-color-input-background,var(--pc-palette-input-background,var(--pc-resolved-theme-surface))))]",
	textWrap: "min-w-0 flex-1",
	labelText: `block ${et} text-[var(--pc-color-input-label-foreground,var(--pc-resolved-theme-foreground))]`,
	labelTextInvalid: xt,
	required: "ml-1 text-[var(--pc-color-input-error-foreground,var(--pc-internal-cashier-field-error-fallback,var(--pc-resolved-theme-foreground)))]",
	message: {
		error: Be.error,
		helper: Be.helper
	}
}, Uv = /* @__PURE__ */ new Set([
	"belowFieldContent",
	"belowFieldContentInheritsTheme",
	"containerClassName",
	"controlClassName",
	"controlStyle",
	"error",
	"errorClassName",
	"helperClassName",
	"helperText",
	"hideLabel",
	"innerRef",
	"inputClassName",
	"label",
	"labelClassName",
	"messageClassName",
	"reserveMessageSpace",
	"skeleton",
	"validation",
	"variant"
]), Wv = (e) => e ? Object.fromEntries(Object.entries(e).filter(([e]) => !Uv.has(e))) : {}, Gv = Pi(function({ variant: e, label: t, hideLabel: n = !1, helperText: r, belowFieldContent: i, belowFieldContentInheritsTheme: a = !0, error: o, containerClassName: s, className: c, inputClassName: l, controlClassName: u, controlStyle: d, labelClassName: f, messageClassName: p, helperClassName: m, errorClassName: h, reserveMessageSpace: g = !1, indeterminate: _ = !1, innerRef: v, id: y, disabled: b, required: x, "aria-describedby": S, "aria-invalid": C, ...w }, T) {
	let E = Bi(), D = y ?? E, O = `${D}-message`, k = q(null), A = !!o || C === !0 || C === "true", j = !!(o || r || g), { dataTheme: M } = Pt({
		variant: e,
		hasError: A
	}), N = W((e) => {
		k.current = e, Et(T, e), Et(v, e);
	}, [T, v]);
	zi(() => {
		k.current && (k.current.indeterminate = _);
	}, [_]);
	let P = C ?? (A ? !0 : void 0), F = Vv(S, j ? O : void 0), I = !!t && !n, L = Wv(w);
	return /* @__PURE__ */ Y(Je, {
		baseClassName: Hv.container,
		containerClassName: s,
		belowFieldContent: i,
		belowFieldContentInheritsTheme: a,
		dataTheme: M,
		styles: Hv.message,
		error: o,
		helper: r,
		messageClassName: p,
		helperClassName: m,
		errorClassName: h,
		reserveSpace: g,
		messageId: O,
		children: /* @__PURE__ */ X("label", {
			"data-pc-ui": "",
			htmlFor: D,
			className: H(Hv.row, b ? Hv.rowDisabled : Hv.rowEnabled, c),
			children: [
				/* @__PURE__ */ Y("input", {
					"data-pc-ui": "",
					...L,
					ref: N,
					id: D,
					type: "checkbox",
					disabled: b,
					required: x,
					"aria-invalid": P,
					"aria-describedby": F,
					className: H(Hv.input, l)
				}),
				/* @__PURE__ */ Y("span", {
					"data-pc-ui": "",
					"aria-hidden": "true",
					"data-testid": "checkbox-control",
					"data-slot": "checkbox-control",
					className: H(Hv.control.base, A ? Hv.control.invalid : void 0, u),
					style: d,
					children: _ ? /* @__PURE__ */ Y("span", {
						"data-pc-ui": "",
						className: Hv.dash,
						"data-slot": "checkbox-indeterminate"
					}) : /* @__PURE__ */ Y("span", {
						"data-pc-ui": "",
						className: Hv.check,
						"data-slot": "checkbox-check",
						children: /* @__PURE__ */ Y(jr, {
							className: Hv.checkIcon,
							strokeWidth: 2
						})
					})
				}),
				t ? /* @__PURE__ */ Y("span", {
					"data-pc-ui": "",
					className: H(Hv.textWrap, n ? "sr-only" : void 0),
					children: /* @__PURE__ */ X("span", {
						"data-pc-ui": "",
						className: H(Hv.labelText, A ? Hv.labelTextInvalid : void 0, I ? void 0 : "sr-only", f),
						children: [t, x && I ? /* @__PURE__ */ Y("span", {
							"data-pc-ui": "",
							"aria-hidden": "true",
							className: Hv.required,
							children: "*"
						}) : null]
					})
				}) : null
			]
		})
	});
});
Gv.displayName = "Checkbox", bt(Gv);
// ../../node_modules/@base-ui/utils/getDefaultFormSubmitter.mjs
function Kv(e) {
	if (!e) return null;
	for (let t of e.elements) {
		let e = t.tagName;
		if (e === "BUTTON" || e === "INPUT") {
			let e = t;
			if (e.type === "submit") return e;
		}
	}
	return null;
}
// ../../node_modules/@base-ui/react/checkbox/root/CheckboxRootDataAttributes.mjs
var qv = "data-checked", Jv = "data-unchecked";
// ../../node_modules/@base-ui/react/checkbox/utils/getCheckboxStateAttributesMapping.mjs
function Yv(e) {
	return {
		checked(t) {
			return e.indeterminate ? {} : t ? { [qv]: "" } : { [Jv]: "" };
		},
		...be
	};
}
// ../../node_modules/@base-ui/react/checkbox-group/CheckboxGroupContext.mjs
var Xv = /*#__PURE__*/ U.createContext(void 0);
process.env.NODE_ENV !== "production" && (Xv.displayName = "CheckboxGroupContext");
function Zv() {
	return U.useContext(Xv);
}
// ../../node_modules/@base-ui/react/checkbox/root/CheckboxRootContext.mjs
var Qv = /*#__PURE__*/ U.createContext(void 0);
process.env.NODE_ENV !== "production" && (Qv.displayName = "CheckboxRootContext");
function $v() {
	let e = U.useContext(Qv);
	if (e === void 0) throw Error(process.env.NODE_ENV === "production" ? pr(14) : "Base UI: CheckboxRootContext is missing. Checkbox parts must be placed within <Checkbox.Root>.");
	return e;
}
// ../../node_modules/@base-ui/react/checkbox/root/CheckboxRoot.mjs
var ey = "data-parent", ty = /*#__PURE__*/ U.forwardRef(function(e, t) {
	let { checked: n, className: r, defaultChecked: i = !1, "aria-labelledby": a, disabled: o = !1, form: s, id: c, indeterminate: l = !1, inputRef: u, name: d, onCheckedChange: f, parent: p = !1, readOnly: m = !1, render: h, required: g = !1, uncheckedValue: _, value: v, nativeButton: y = !1, style: b, ...x } = e, { clearErrors: S } = Te(), { disabled: C, name: w, setDirty: T, setFilled: E, setFocused: D, setTouched: O, state: k, validationMode: A, validityData: j, validation: M } = ze(), N = On(), { labelId: P, registerControlId: F, getDescriptionProps: I } = Ke(), L = Zv(), R = L?.allValues === void 0 ? void 0 : L.parent, ee = R !== void 0, z = C || N.disabled || L?.disabled || o, te = w ?? d, B = v ?? te, ne = Gr(), re = L?.registerControlId !== F, ie = At({
		id: c || void 0,
		enabled: re
	}), ae = y ? ie : ne, oe = {};
	ee && (p ? oe = R.getParentProps() : B !== void 0 && (oe = R.getChildProps(B)));
	let { checked: se = n, indeterminate: ce = l, onCheckedChange: le, ...ue } = oe, de = L?.value, fe = U.useRef(null), { getButtonProps: pe, buttonRef: me } = Nr({
		disabled: z,
		native: y
	}), he = L?.validation ?? M, [ge, _e] = Ft({
		controlled: B !== void 0 && de !== void 0 && !p ? de.includes(B) : se,
		default: i,
		name: "Checkbox",
		state: "checked"
	}), ve = ee ? !!se : ge, ye = ee && ce || l;
	we(fe, ne, ge, void 0, !L && !z, d);
	let be = R?.registerChildId, xe = U.useRef(null), Se = he.registerInput, Ce = L ? B : void 0, Ee = U.useCallback((e) => Se(e, {
		controlRef: fe,
		value: Ce
	}), [Se, Ce]), De = Xr(u, xe, p ? void 0 : Ee), Oe = tn(a, P, xe, !y, ie);
	qn(() => {
		xe.current && (xe.current.indeterminate = ye), L || E(ge);
	}, [
		ge,
		ye,
		L,
		E
	]), nt(ge, () => {
		L || (S(te), T(ge !== j.initialValue), he.change(ge));
	});
	let ke = Zn({
		checked: ge,
		disabled: z,
		form: s,
		name: p ? void 0 : te,
		id: y ? void 0 : ie,
		required: g,
		ref: De,
		style: te ? Bn : sr,
		tabIndex: -1,
		type: "checkbox",
		"aria-hidden": !0,
		onChange(e) {
			if (e.nativeEvent.defaultPrevented) return;
			if (m) {
				e.preventDefault();
				return;
			}
			let t = e.currentTarget.checked, n = vr(kr, e.nativeEvent);
			if (f?.(t, n), !n.isCanceled && (le?.(t, n), !n.isCanceled && (_e(t), B !== void 0 && L !== void 0 && !p && !ee))) {
				let e = t ? [...L.value, B] : L.value.filter((e) => e !== B);
				L.setValue(e, n);
			}
		},
		onClick(e) {
			e.stopPropagation();
		},
		onFocus() {
			fe.current?.focus();
		}
	}, v === void 0 ? Yn : { value: (L ? ge && v : v) || "" }, I, (e) => he.getValidationProps(z, e));
	U.useEffect(() => {
		if (!R || B === void 0) return;
		let e = R.disabledStatesRef.current;
		return e.set(B, z), () => {
			e.delete(B);
		};
	}, [
		R,
		z,
		B
	]);
	let Ae = U.useMemo(() => ({
		...k,
		checked: ve,
		disabled: z,
		readOnly: m,
		required: g,
		indeterminate: ye
	}), [
		k,
		ve,
		z,
		m,
		g,
		ye
	]), je = Yv(Ae), Me = nr("span", e, {
		state: Ae,
		ref: [
			me,
			fe,
			t
		],
		props: [
			{
				id: ae,
				role: "checkbox",
				"aria-checked": ye ? "mixed" : ve,
				"aria-readonly": m || void 0,
				"aria-required": g || void 0,
				"aria-labelledby": Oe,
				[ey]: p ? "" : void 0,
				onFocus() {
					z || D(!0);
				},
				onBlur() {
					let e = xe.current;
					e && (O(!0), D(!1), A === "onBlur" && he.commit(L ? de : e.checked));
				},
				onKeyDown(e) {
					if (e.key !== "Enter" || (e.preventBaseUIHandler(), e.defaultPrevented)) return;
					let t = xe.current?.form ?? null, n = e.currentTarget, r = e.nativeEvent, i = e.preventDefault, a = r.preventDefault, o = !1;
					e.preventDefault = () => {
						o = !0, i.call(e);
					}, r.preventDefault = () => {
						o = !0, a.call(r);
					}, a.call(r), cr(n).queueMicrotask(() => {
						e.preventDefault = i, r.preventDefault = a, o || Kv(t)?.click();
					});
				},
				onClick(e) {
					if (m || z) return;
					e.preventDefault();
					let t = xe.current;
					t && Vn(t, e);
				}
			},
			x,
			ue,
			pe,
			I,
			(e) => he.getValidationProps(z, e)
		],
		stateAttributesMapping: je
	}), Ne = Me.props.id;
	return qn(() => {
		if (be && !p && B !== void 0 && Ne !== void 0) return be(B, Ne);
	}, [
		be,
		p,
		B,
		Ne
	]), /*#__PURE__*/ X(Qv.Provider, {
		value: Ae,
		children: [
			Me,
			!ge && !L && te && !p && _ !== void 0 && /*#__PURE__*/ Y("input", {
				type: "hidden",
				form: s,
				name: te,
				value: _,
				disabled: z
			}),
			/*#__PURE__*/ Y("input", {
				...ke,
				suppressHydrationWarning: !0
			})
		]
	});
});
process.env.NODE_ENV !== "production" && (ty.displayName = "CheckboxRoot");
// ../../node_modules/@base-ui/react/checkbox/indicator/CheckboxIndicator.mjs
var ny = /*#__PURE__*/ U.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, keepMounted: a = !1, ...o } = e, s = $v(), c = s.checked || s.indeterminate, { mounted: l, transitionStatus: u, setMounted: d } = Vr(c), f = U.useRef(null), p = {
		...s,
		transitionStatus: u
	};
	Kr({
		batch: !0,
		enabled: !c,
		open: c,
		ref: f,
		onComplete() {
			c || d(!1);
		}
	});
	let m = {
		...Yv(s),
		...hr
	}, h = a || l, g = nr("span", e, {
		ref: [t, f],
		state: p,
		stateAttributesMapping: m,
		props: o
	});
	return h ? g : null;
});
process.env.NODE_ENV !== "production" && (ny.displayName = "CheckboxIndicator"), Pi(function({ className: e, indeterminate: t, ...n }, r) {
	return /* @__PURE__ */ Y(ty, {
		...n,
		ref: r,
		"data-pc-ui": "",
		"data-slot": "checkbox",
		indeterminate: t,
		className: (t) => H("peer relative flex shrink-0 items-center justify-center border outline-none transition-shadow", "size-[var(--pc-size-checkbox,1rem)] rounded-[var(--pc-radius-checkbox,calc(5px*var(--pc-radius-factor,1)))]", "bg-[var(--pc-color-input-checkbox-background,transparent)] border-[var(--pc-color-input-checkbox-border,var(--pc-color-border))]", "data-checked:bg-[var(--pc-color-input-checkbox-background-checked,var(--pc-resolved-theme-action-background))] data-checked:border-[var(--pc-color-input-checkbox-background-checked,var(--pc-resolved-theme-action-background))]", "data-indeterminate:bg-[var(--pc-color-input-checkbox-background-checked,var(--pc-resolved-theme-action-background))] data-indeterminate:border-[var(--pc-color-input-checkbox-background-checked,var(--pc-resolved-theme-action-background))]", "text-[var(--pc-color-input-checkbox-icon,var(--pc-resolved-theme-action-foreground))]", "focus-visible:border-[var(--pc-color-input-focus-border,var(--pc-palette-input-focus-border,var(--pc-color-border)))] focus-visible:ring-[length:var(--pc-size-input-focus-ring,3px)] focus-visible:ring-[var(--pc-color-input-focus-ring)]", "aria-invalid:border-[var(--pc-color-input-invalid-border,var(--pc-palette-input-invalid-border,var(--pc-color-destructive-ink)))] aria-invalid:ring-[length:var(--pc-size-input-focus-ring,3px)] aria-invalid:ring-[var(--pc-color-input-invalid-focus-ring)] aria-invalid:data-checked:border-[var(--pc-color-input-checkbox-background-checked,var(--pc-resolved-theme-action-background))] aria-invalid:data-indeterminate:border-[var(--pc-color-input-checkbox-background-checked,var(--pc-resolved-theme-action-background))]", "after:absolute after:-inset-x-3 after:-inset-y-2 data-disabled:cursor-not-allowed data-disabled:opacity-50", "forced-colors:focus-visible:outline-solid forced-colors:focus-visible:outline-2 forced-colors:focus-visible:outline-[CanvasText]", gi("field"), typeof e == "function" ? e(t) : e),
		children: /* @__PURE__ */ Y(ny, {
			"data-pc-ui": "",
			"data-slot": "checkbox-indicator",
			className: "grid place-content-center text-current transition-none [&>svg]:size-3.5",
			children: t ? /* @__PURE__ */ Y(Ir, { strokeWidth: Xn }) : /* @__PURE__ */ Y(jr, {})
		})
	});
});
// ../ui/src/lib/RadioGroup.tsx
var ry = (e, t) => [e, t].filter(Boolean).join(" ") || void 0, iy = {
	container: `${ot.container} min-w-0`,
	groupLabel: `${It} ${Ge}`,
	groupLabelInvalid: xt,
	optionList: "grid min-w-0 gap-3",
	cardList: "grid-cols-[repeat(auto-fit,minmax(min(100%,10.5rem),1fr))] gap-2",
	cardOption: "min-h-11 items-center rounded-[var(--pc-radius-input,var(--pc-radius-2xl))] border border-[var(--pc-color-border)] px-2 py-2 gap-2 transition-colors duration-[var(--pc-motion-duration-control,100ms)] motion-reduce:transition-none hover:not-has-[:disabled]:bg-[var(--pc-color-input-background-hover,var(--pc-resolved-theme-surface))] has-[:checked]:border-[var(--pc-color-input-focus-border,var(--pc-resolved-theme-foreground))] has-[:checked]:bg-[var(--pc-color-input-background,var(--pc-resolved-theme-surface))] has-[[aria-invalid=true]]:border-[var(--pc-color-input-invalid-border,var(--pc-color-destructive-ink))] [&>[data-slot=radio-control]]:order-last [&>[data-slot=radio-control]]:mt-0",
	option: "relative inline-flex min-h-6 min-w-6 cursor-pointer items-start gap-[var(--pc-space-input-gap,0.625rem)]",
	optionDisabled: "cursor-not-allowed opacity-50",
	input: "peer sr-only start-0 top-0",
	control: [
		"relative mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full border transition-[background-color] duration-[var(--pc-motion-duration-control,100ms)] motion-reduce:transition-none",
		"[background:var(--pc-color-input-background,var(--pc-color-input-checkbox-background,var(--pc-resolved-theme-surface)))]",
		"border-[var(--pc-color-input-border,var(--pc-color-border))]",
		ct,
		"peer-focus-visible:border-[var(--pc-color-input-focus-border,var(--pc-palette-input-focus-border))]",
		"peer-checked:border-[var(--pc-color-input-checkbox-background-checked,var(--pc-color-input-foreground,var(--pc-resolved-theme-action-background)))]",
		"peer-checked:[background:var(--pc-color-input-checkbox-background-checked,var(--pc-color-input-foreground,var(--pc-resolved-theme-action-background)))]",
		"peer-checked:[&_[data-slot=radio-indicator]]:opacity-100",
		"peer-disabled:[background:var(--pc-color-input-disabled-background,var(--pc-color-input-checkbox-background,transparent))]",
		"peer-checked:peer-disabled:[background:var(--pc-color-input-disabled-background,var(--pc-color-input-checkbox-background-checked,var(--pc-resolved-theme-action-background)))]"
	].join(" "),
	controlInvalid: [
		Tt,
		"peer-focus-visible:border-[var(--pc-color-input-invalid-border,var(--pc-palette-input-invalid-border))]",
		"peer-checked:border-[var(--pc-color-input-invalid-border,var(--pc-palette-input-invalid-border,var(--pc-color-destructive-ink)))]",
		"border-[var(--pc-color-input-invalid-border,var(--pc-palette-input-invalid-border,var(--pc-color-input-border,var(--pc-color-destructive-ink))))]"
	].join(" "),
	dot: "pc-radio-indicator rounded-full bg-[var(--pc-color-input-checkbox-icon,var(--pc-resolved-theme-action-foreground))] opacity-0",
	textWrap: "min-w-0 flex-1",
	optionLabel: `block ${et} text-[var(--pc-color-input-foreground,var(--pc-resolved-theme-foreground))]`,
	optionDescription: H(Be.helper, "mt-0.5 [--_pc-input-message-size:12px] [--_pc-input-message-line-height:16px]"),
	message: {
		error: Be.error,
		helper: Be.helper
	}
}, ay = /* @__PURE__ */ new Set([
	"controlClassName",
	"description",
	"descriptionClassName",
	"invalid",
	"label",
	"labelClassName"
]), oy = (e) => e ? Object.fromEntries(Object.entries(e).filter(([e]) => !ay.has(e))) : {}, sy = Pi(function({ label: e, description: t, className: n, controlClassName: r, labelClassName: i, descriptionClassName: a, disabled: o, invalid: s = !1, id: c, ...l }, u) {
	let d = oy(l);
	return /* @__PURE__ */ X("label", {
		"data-pc-ui": "",
		htmlFor: c,
		className: H(iy.option, o ? iy.optionDisabled : void 0, n),
		children: [
			/* @__PURE__ */ Y("input", {
				"data-pc-ui": "",
				...d,
				ref: u,
				id: c,
				type: "radio",
				disabled: o,
				className: iy.input
			}),
			/* @__PURE__ */ Y("span", {
				"data-pc-ui": "",
				"aria-hidden": "true",
				"data-testid": `radio-control-${String(d.value)}`,
				"data-slot": "radio-control",
				className: H(iy.control, s ? iy.controlInvalid : void 0, r),
				children: /* @__PURE__ */ Y("span", {
					"data-pc-ui": "",
					"data-slot": "radio-indicator",
					className: iy.dot
				})
			}),
			/* @__PURE__ */ X("span", {
				"data-pc-ui": "",
				className: iy.textWrap,
				children: [/* @__PURE__ */ Y("span", {
					"data-pc-ui": "",
					className: H(iy.optionLabel, i),
					children: e
				}), t ? /* @__PURE__ */ Y("span", {
					"data-pc-ui": "",
					className: H(iy.optionDescription, a),
					children: t
				}) : null]
			})
		]
	});
});
sy.displayName = "Radio";
function cy({ appearance: e = "list", "aria-labelledby": t, "aria-describedby": n, options: r, name: i, value: a, defaultValue: o, onChange: s, variant: c, label: l, helperText: u, error: d, containerClassName: f, className: p, optionClassName: m, labelClassName: h, messageClassName: g, helperClassName: _, errorClassName: v, required: y, disabled: b, reserveMessageSpace: x = !1, id: S }) {
	let C = Bi(), w = S ?? C, T = `${w}-label`, E = `${w}-message`, D = !!d, O = !!(d || u || x), { dataTheme: k } = Pt({
		variant: c,
		hasError: D
	});
	return /* @__PURE__ */ X(Je, {
		baseClassName: iy.container,
		containerClassName: f,
		dataTheme: k,
		styles: iy.message,
		error: d,
		helper: u,
		messageClassName: g,
		helperClassName: _,
		errorClassName: v,
		reserveSpace: x,
		messageId: E,
		children: [l ? /* @__PURE__ */ Y("span", {
			"data-pc-ui": "",
			id: T,
			className: H(iy.groupLabel, D ? iy.groupLabelInvalid : void 0, h),
			children: l
		}) : null, /* @__PURE__ */ Y("div", {
			"data-pc-ui": "",
			id: w,
			role: "radiogroup",
			"aria-labelledby": ry(t, l ? T : void 0),
			"aria-describedby": ry(n, O ? E : void 0),
			"aria-invalid": D ? !0 : void 0,
			"aria-required": y ? !0 : void 0,
			className: H(iy.optionList, e === "card" && iy.cardList, p),
			children: r.map((t) => {
				let n = `${w}-${t.value}`, r = b || t.disabled;
				return /* @__PURE__ */ Y(sy, {
					id: n,
					name: i,
					value: t.value,
					label: t.label,
					description: t.description,
					checked: a === void 0 ? void 0 : a === t.value,
					defaultChecked: a === void 0 && o !== void 0 ? o === t.value : void 0,
					required: y,
					disabled: r,
					invalid: D,
					"aria-invalid": D || void 0,
					"aria-describedby": ry(void 0, O ? E : void 0),
					onChange: s,
					className: H(e === "card" && iy.cardOption, m)
				}, t.value);
			})
		})]
	});
}
bt(cy), Ii(() => import("./CashierThemePreviewRenderer-BImF0F35.js")), Ii(async () => ({ default: (await import("./CashierThemePreviewRenderer-BImF0F35.js")).CashierAmountPanel })), Ii(async () => ({ default: (await import("./CashierThemePreviewRenderer-BImF0F35.js")).CashierListGridItemPanel })), Ii(async () => ({ default: (await import("./CashierThemePreviewRenderer-BImF0F35.js")).CashierPaymentSummaryPanel })), Ii(async () => ({ default: (await import("./CashierThemePreviewRenderer-BImF0F35.js")).CashierStatusHeader })), V("[--_pc-workspace-content-inset-default:var(--pc-resolved-space-inset,0.75rem)] @md:[--_pc-workspace-content-inset-default:var(--pc-resolved-space-inset-spacious,1rem)]", "p-[var(--pc-space-workspace-padding,var(--_pc-workspace-content-inset-default))]"), Pi(function({ size: e = "md", selected: t = !1, variant: n, appearance: r = "ghost", chrome: i = !0, className: a, type: o = "button", ...s }, c) {
	let { variant: l, appearance: u } = ir(n, r);
	return /* @__PURE__ */ Y(j_, {
		ref: c,
		size: e === "md" ? "default" : e,
		isActive: t,
		type: o,
		"data-theme": lr(l),
		className: H(u === "ghost" ? "" : Or(u), Dr(i), t ? "transition-none" : "", a),
		"data-selected": t ? "true" : void 0,
		...s
	});
}), V("[--spacing:4px]"), V("rounded-[var(--pc-radius-panel,var(--pc-radius-3xl))]", "border border-[var(--pc-color-panel-border,var(--pc-color-border-weaker))]", "[--_pc-form-section-inset:var(--pc-resolved-space-inset-spacious,1rem)]", "p-[var(--_pc-form-section-inset)]"), V("[container-type:inline-size] [container-name:preference-panel_field-group]", "flex w-full flex-col");
var ly = V("relative flex w-full min-w-0 flex-col", "@xl/preference-panel:flex-row @xl/preference-panel:gap-x-[var(--pc-resolved-space-inline-gap-spacious,0.75rem)]");
V(ly, "gap-y-[var(--pc-resolved-space-stack-gap,0.75rem)] p-[var(--pc-resolved-space-inset-spacious,1rem)]"), V(ly, "gap-y-[var(--pc-resolved-space-stack-gap-compact,0.5rem)] px-0.5 py-0.5 -mx-0.5"), V("text-sm leading-5 text-[var(--pc-color-foreground-muted)]", "sr-only @xl/preference-panel:not-sr-only"), V("text-sm leading-5 text-[var(--pc-color-destructive-ink)]", "sr-only @xl/preference-panel:not-sr-only"), V("flex min-w-0 justify-between gap-3"), V("absolute right-3 top-3.5 flex shrink-0 items-center", "@xl/preference-panel:static"), Ni("outlined"), Ni("rows");
// ../ui/src/lib/StatusTag.tsx
var uy = {
	neutral: "neutral",
	success: "success",
	warning: "warning",
	danger: "danger",
	info: "info",
	unknown: "unknown",
	processing: "neutral"
}, dy = {
	neutral: "Status",
	success: "Success",
	warning: "Warning",
	danger: "Error",
	info: "Information",
	unknown: "Unknown",
	processing: "Processing"
}, fy = (e) => {
	if (typeof e == "string" || typeof e == "number") return String(e);
	if (Array.isArray(e)) {
		let t = e.map((e) => fy(e)).filter((e) => e !== null).join("");
		return t.length > 0 ? t : null;
	}
	return Fi(e) ? fy(e.props.children) : null;
}, py = (e, t) => {
	let n = fy(e)?.trim();
	if (n) return `${t}: ${n}`;
	if (typeof e == "string" || typeof e == "number") return `${t}: ${String(e)}`;
}, my = ({ tone: e }) => e === "success" ? /* @__PURE__ */ Y(jr, {}) : e === "danger" ? /* @__PURE__ */ Y(lt, {}) : e === "warning" || e === "info" ? /* @__PURE__ */ Y("svg", {
	"data-pc-ui": "",
	viewBox: "0 0 24 24",
	fill: "currentColor",
	children: /* @__PURE__ */ Y("path", {
		"data-pc-ui": "",
		d: e === "warning" ? "M11 4h2v11h-2zm0 14h2v2h-2z" : "M11 4h2v2h-2zm0 5h2v11h-2z"
	})
}) : e === "unknown" ? /* @__PURE__ */ Y(_r, {}) : e === "processing" ? /* @__PURE__ */ Y(or, {
	className: "h-full w-full",
	size: "fill"
}) : /* @__PURE__ */ Y(rn, {});
function hy({ tone: e, children: t, className: n, inheritColour: r = !1 }) {
	return /* @__PURE__ */ Y("span", {
		"aria-hidden": "true",
		"data-pc-ui": "",
		"data-slot": "status-tag-marker",
		"data-status": e,
		"data-semantic-tone": uy[e],
		className: H("inline-flex size-3.5 shrink-0 items-center justify-center [&>svg]:size-full", r ? "text-current" : "text-[var(--pc-resolved-context-foreground)]", n),
		children: t ?? /* @__PURE__ */ Y(my, { tone: e })
	});
}
function gy({ tone: e = "neutral", label: t, statusLabel: n = dy[e], size: r = "md", showMarker: i = !0, appearance: a = "solid", className: o, leadingIcon: s }) {
	return /* @__PURE__ */ X(Ti, {
		"aria-label": py(t, n),
		className: V("max-w-full gap-1.5 break-words [overflow-wrap:anywhere] leading-none", a === "outline" && "[background:transparent] border-[var(--pc-resolved-context-border,var(--pc-color-border))]", o),
		"data-slot": "status-tag",
		"data-status": e,
		"data-appearance": a,
		"data-semantic-tone": a === "outline" ? uy[e] : void 0,
		theme: a === "outline" ? "neutral" : uy[e],
		size: r,
		children: [i ? /* @__PURE__ */ Y(hy, {
			tone: e,
			inheritColour: a === "solid",
			children: s
		}) : null, /* @__PURE__ */ Y("span", {
			"data-pc-ui": "",
			"data-slot": "status-tag-label",
			children: t
		})]
	});
}
// ../ui/src/lib/useActionConfirmation.tsx
var _y = (e) => typeof e == "object" && !!e, vy = (e) => {
	for (let t of [
		"message",
		"error",
		"statusText",
		"title",
		"detail"
	]) {
		let n = e[t], r = A(n);
		if (r) return r;
	}
	let t = e.error;
	if (t && typeof t == "object" && typeof t.message == "string") {
		let e = A(t.message);
		if (e) return e;
	}
	if ("body" in e) {
		let t = e.body, n = A(t);
		if (n) return n;
		if (_y(t)) {
			let e = vy(t);
			if (e) return e;
		}
	}
	return null;
}, yy = (e) => {
	if (typeof e == "string") return A(e);
	if (e instanceof Error) return A(e.message);
	if (_y(e)) {
		let t = vy(e);
		if (t) return t;
	}
	return null;
};
function by(e = {}) {
	let [t, n] = J(null), [r, i] = J(null), [a, o] = J(!1), [s, c] = J(!1), l = Bi(), u = q(null), d = q(!1), f = q(0), p = q(!1), m = e.presentation ?? "modal", h = e.drawer, g = e.modal, _ = e.renderActions, v = m === "drawer", y = W(() => {
		f.current += 1, p.current = !1, d.current = !1, o(!1), i(null), c(!1);
	}, []), b = W(() => {
		p.current || y();
	}, [y]), x = W((e) => {
		!e && !d.current && n(null);
	}, []);
	zi(() => () => {
		f.current += 1;
	}, []);
	let S = W(async () => {
		if (!t || p.current) return;
		let e = f.current;
		p.current = !0, o(!0), i(null);
		try {
			if (await t.onConfirm(), f.current !== e) return;
			y();
		} catch (n) {
			if (f.current !== e) return;
			let r = t.errorMessage || yy(n) || "Unable to complete action.";
			i(r), o(!1);
		} finally {
			f.current === e && (p.current = !1);
		}
	}, [y, t]), C = W((e) => {
		p.current || (f.current += 1, p.current = !1, d.current = !0, n(e), i(null), o(!1), c(!0));
	}, []), w = K(() => {
		if (!t) return null;
		let e = A(t.confirmLabel) ?? "Confirm", n = t.confirmVariant ?? "neutral", i = (v ? h?.showCloseButton : g?.showCloseButton) ?? !1, o = A(t.cancelLabel) ?? (v ? h?.closeButtonLabel : null) ?? "Cancel", c = t.initialFocus === "cancel" && !i ? u : void 0, d = /* @__PURE__ */ X("div", {
			"data-pc-ui": "",
			className: "flex flex-col gap-4",
			children: [/* @__PURE__ */ Y("div", {
				"data-pc-ui": "",
				id: l,
				className: "text-sm text-[var(--pc-color-foreground-muted)]",
				children: t.description
			}), r ? /* @__PURE__ */ Y("p", {
				"data-pc-ui": "",
				role: "alert",
				className: "text-sm text-[var(--pc-color-destructive-ink)]",
				children: r
			}) : null]
		}), f = _, p = /* @__PURE__ */ X(Wi, { children: [!i && /* @__PURE__ */ Y(br, {
			ref: u,
			variant: "neutral",
			appearance: "outline",
			disabled: a,
			onClick: b,
			label: o
		}), f ? /* @__PURE__ */ Y(f, {
			confirmLabel: e,
			confirmVariant: n,
			isSubmitting: a,
			onConfirm: () => {
				S();
			}
		}) : /* @__PURE__ */ Y("div", {
			"data-pc-ui": "",
			className: "flex justify-end gap-2",
			children: /* @__PURE__ */ Y(br, {
				type: "button",
				variant: n,
				loading: a,
				onClick: () => {
					S();
				},
				label: e
			})
		})] }), m = h?.actionsPlacement ?? "footer", y = /* @__PURE__ */ X("div", {
			"data-pc-ui": "",
			className: "flex flex-col gap-4",
			children: [d, v && m === "content" ? p : null]
		});
		if (v) {
			let e;
			return m === "footer" && (e = h?.renderFooter ? h.renderFooter(p) : p), /* @__PURE__ */ Y(Fn, {
				isOpen: s,
				onClose: b,
				onOpenChangeComplete: x,
				side: h?.side,
				variant: h?.variant,
				title: t.title,
				headerActions: h?.headerActions,
				onBack: h?.onBack,
				backButtonLabel: h?.backButtonLabel,
				backButtonDisabled: h?.backButtonDisabled,
				portalContainer: h?.portalContainer,
				closeButtonLabel: h?.closeButtonLabel,
				closeOnOverlayClick: h?.closeOnOverlayClick,
				closeOnEscape: h?.closeOnEscape,
				showHeaderDivider: h?.showHeaderDivider,
				size: h?.size,
				fullSize: h?.fullSize,
				ariaLabel: h?.ariaLabel,
				ariaLabelledby: h?.ariaLabelledby,
				ariaDescribedby: h?.ariaDescribedby,
				showCloseButton: i,
				showSwipeHandle: h?.showSwipeHandle,
				initialFocusRef: c,
				footer: e,
				children: /* @__PURE__ */ Y("div", {
					"data-pc-ui": "",
					className: "px-5 pb-5 pt-2",
					children: y
				})
			});
		}
		return /* @__PURE__ */ Y(Rn, {
			isOpen: s,
			onClose: b,
			onOpenChangeComplete: x,
			title: t.title,
			description: t.description,
			notification: t.notification,
			size: g?.size,
			variant: g?.variant,
			portalContainer: g?.portalContainer,
			closeButtonLabel: g?.closeButtonLabel,
			showCloseButton: i,
			initialFocusRef: c,
			closeOnOverlayClick: g?.closeOnOverlayClick ?? !1,
			closeOnEscape: g?.closeOnEscape,
			footer: p,
			children: r ? /* @__PURE__ */ Y("p", {
				"data-pc-ui": "",
				role: "alert",
				className: "text-sm text-[var(--pc-color-destructive-ink)]",
				children: r
			}) : null
		});
	}, [
		l,
		r,
		b,
		x,
		S,
		a,
		t,
		_,
		s,
		h,
		v,
		g
	]);
	return {
		openActionConfirmation: C,
		actionConfirmationModal: /* @__PURE__ */ Y(vn, {
			descriptionId: l,
			busy: a,
			onOwnerInvalidated: y,
			children: w
		}),
		isActionConfirmationOpen: s,
		closeActionConfirmation: y
	};
}
// ../../node_modules/@base-ui/react/toast/provider/ToastProviderContext.mjs
var xy = /*#__PURE__*/ U.createContext(void 0);
process.env.NODE_ENV !== "production" && (xy.displayName = "ToastContext");
function Sy() {
	let e = U.useContext(xy);
	if (!e) throw Error(process.env.NODE_ENV === "production" ? pr(73) : "Base UI: useToastManager must be used within <Toast.Provider>.");
	return e;
}
// ../../node_modules/@base-ui/utils/generateId.mjs
var Cy = 0;
function wy(e) {
	return Cy += 1, `${e}-${Math.random().toString(36).slice(2, 6)}-${Cy}`;
}
// ../../node_modules/@base-ui/react/toast/utils/resolvePromiseOptions.mjs
function Ty(e, t) {
	if (typeof e == "string") return { description: e };
	if (typeof e == "function") {
		let n = e(t);
		return typeof n == "string" ? { description: n } : n;
	}
	return e;
}
// ../../node_modules/@base-ui/react/toast/store.mjs
function Ey(e) {
	let t = /* @__PURE__ */ new Map(), n = 0, r = 0;
	return e.forEach((e, i) => {
		let a = e.transitionStatus === "ending";
		t.set(e.id, {
			value: e,
			domIndex: i,
			visibleIndex: a ? -1 : n,
			offsetY: r
		}), r += e.height || 0, a || (n += 1);
	}), t;
}
function Dy(e, t) {
	let n = 0;
	return e.map((e) => {
		if (e.transitionStatus === "ending") return e;
		let r = n >= t;
		return n += 1, e.limited === r ? e : {
			...e,
			limited: r
		};
	});
}
var Oy = {
	toasts: (e) => e.toasts,
	isEmpty: (e) => e.toasts.length === 0,
	toast: (e, t) => e.toastMetadata.get(t)?.value,
	toastIndex: (e, t) => e.toastMetadata.get(t)?.domIndex ?? -1,
	toastOffsetY: (e, t) => e.toastMetadata.get(t)?.offsetY ?? 0,
	toastVisibleIndex: (e, t) => e.toastMetadata.get(t)?.visibleIndex ?? -1,
	focused: (e) => e.focused,
	expanded: (e) => e.hovering || e.focused,
	expandedOrOutOfFocus: (e) => e.hovering || e.focused || !e.isWindowFocused,
	prevFocusElement: (e) => e.prevFocusElement
}, ky = class extends Br {
	timers = /* @__PURE__ */ new Map();
	areTimersPaused = !1;
	constructor(e) {
		super({
			...e,
			toastMetadata: Ey(e.toasts)
		}, {}, Oy);
	}
	setViewport = (e) => {
		this.set("viewport", e);
	};
	syncProviderProps(e, t) {
		let n = this.state.limit !== t;
		if (this.state.timeout === e && !n) return;
		let r = {
			timeout: e,
			limit: t
		};
		if (n) {
			let e = Dy(this.state.toasts, t);
			r.toasts = e, r.toastMetadata = Ey(e);
		}
		this.update(r);
	}
	disposeEffect = () => () => {
		this.timers.forEach((e) => {
			e.timeout?.clear();
		}), this.timers.clear();
	};
	removeToast(e, t = !1) {
		let n = Oy.toastIndex(this.state, e);
		if (n === -1) return;
		let r = this.state.toasts[n];
		t || r?.onRemove?.();
		let i = [...this.state.toasts];
		i.splice(n, 1), this.setToasts(i);
	}
	addToast = (e) => {
		let { timeout: t, limit: n } = this.state, r = e.id || wy("toast");
		if (e.id) {
			let t = Oy.toast(this.state, e.id);
			if (t) {
				if (t.transitionStatus === "ending") this.removeToast(e.id, !0);
				else {
					let { id: t, transitionStatus: n, ...r } = e;
					return this.updateToastInternal(e.id, r, !0, !0), e.id;
				}
			}
		}
		let i = {
			...e,
			id: r,
			updateKey: 0,
			transitionStatus: "starting"
		}, a = [i, ...this.state.toasts];
		this.setToasts(Dy(a, n));
		let o = i.timeout ?? t;
		return i.type !== "loading" && o > 0 && this.scheduleTimer(r, o, () => this.closeToast(r)), Oy.expandedOrOutOfFocus(this.state) && this.pauseTimers(), r;
	};
	updateToast = (e, t) => {
		let n = Oy.toast(this.state, e);
		n && n.transitionStatus !== "ending" && this.updateToastInternal(e, typeof t == "function" ? t(n) : t, !1, !0);
	};
	updateToastInternal = (e, t, n = !1, r = !1) => {
		let { timeout: i, toasts: a } = this.state, o = Oy.toast(this.state, e);
		if (!o || o.transitionStatus === "ending") return;
		let s = {
			...o,
			...t,
			...r && { updateKey: o.updateKey + 1 }
		};
		this.setToasts(a.map((t) => t.id === e ? s : t));
		let c = s.timeout ?? i, l = o.timeout ?? i, u = Object.hasOwn(t, "timeout"), d = s.transitionStatus !== "ending" && s.type !== "loading" && c > 0, f = this.timers.has(e), p = l !== c, m = o.type === "loading";
		!d && f ? this.clearTimer(e) : d && (!f || p || u || m || n) && (this.clearTimer(e), this.scheduleTimer(e, c, () => this.closeToast(e)), Oy.expandedOrOutOfFocus(this.state) && this.pauseTimers());
	};
	closeToast = (e) => {
		let t = e === void 0, { limit: n, toasts: r } = this.state, i;
		if (t) i = r, this.clearTimers();
		else {
			let t = Oy.toast(this.state, e);
			if (!t) return;
			i = [t], this.clearTimer(e);
		}
		let a = Dy(r.map((n) => t || n.id === e ? {
			...n,
			transitionStatus: "ending",
			height: 0
		} : n), n);
		this.setToasts(a, !a.some((e) => e.transitionStatus !== "ending")), i.forEach((e) => {
			e.transitionStatus !== "ending" && e.onClose?.();
		}), this.handleFocusManagement(e);
	};
	promiseToast = (e, t) => {
		let n = Ty(t.loading), r = this.addToast({
			...n,
			type: "loading"
		}), i = e.then((e) => {
			let n = Ty(t.success, e);
			return this.updateToast(r, {
				...n,
				type: "success",
				timeout: n.timeout
			}), e;
		}).catch((e) => {
			let n = Ty(t.error, e);
			return this.updateToast(r, {
				...n,
				type: "error",
				timeout: n.timeout
			}), Promise.reject(e);
		});
		return {}.hasOwnProperty.call(t, "setPromise") && t.setPromise(i), i;
	};
	pauseTimers() {
		this.areTimersPaused || (this.areTimersPaused = !0, this.timers.forEach((e) => {
			e.timeout && (e.timeout.clear(), e.remaining = Math.max(e.remaining - (Date.now() - e.start), 0));
		}));
	}
	resumeTimers() {
		this.areTimersPaused && (this.areTimersPaused = !1, this.timers.forEach((e, t) => {
			e.remaining = e.remaining > 0 ? e.remaining : e.delay, e.timeout ??= fr.create(), e.timeout.start(e.remaining, () => {
				this.handleTimerFired(t), e.callback();
			}), e.start = Date.now();
		}));
	}
	restoreFocusToPrevElement() {
		this.state.prevFocusElement?.focus({ preventScroll: !0 });
	}
	handleDocumentPointerDown = (e) => {
		if (e.pointerType !== "touch") return;
		let t = ur(e);
		Jr(this.state.viewport, t) || (this.resumeTimers(), this.update({
			hovering: !1,
			focused: !1
		}));
	};
	scheduleTimer(e, t, n) {
		let r = Date.now(), i = Oy.expandedOrOutOfFocus(this.state) ? void 0 : fr.create();
		i?.start(t, () => {
			this.handleTimerFired(e), n();
		}), this.timers.set(e, {
			timeout: i,
			start: r,
			delay: t,
			remaining: t,
			callback: n
		});
	}
	clearTimers() {
		this.timers.forEach((e) => {
			e.timeout?.clear();
		}), this.timers.clear(), this.areTimersPaused = !1;
	}
	clearTimer(e) {
		this.timers.get(e)?.timeout?.clear(), this.timers.delete(e), this.resetPausedStateIfNoTimersRemain();
	}
	handleTimerFired(e) {
		this.timers.delete(e), this.resetPausedStateIfNoTimersRemain();
	}
	resetPausedStateIfNoTimersRemain() {
		this.timers.size === 0 && (this.areTimersPaused = !1);
	}
	setToasts(e, t = e.length === 0) {
		let n = {
			toasts: e,
			toastMetadata: Ey(e)
		};
		t && (n.hovering = !1, n.focused = !1), this.update(n);
	}
	handleFocusManagement(e) {
		let t = Cr(Mr(this.state.viewport));
		if (!this.state.viewport || !Jr(this.state.viewport, t) || !xr(t)) return;
		if (e === void 0) {
			this.restoreFocusToPrevElement();
			return;
		}
		let n = Oy.toasts(this.state), r = Oy.toastIndex(this.state, e), i = (e, t) => {
			for (let r = e; r >= 0 && r < n.length; r += t) if (n[r].transitionStatus !== "ending") return n[r];
			return null;
		}, a = i(r + 1, 1) ?? i(r - 1, -1);
		a ? a.ref?.current?.focus() : this.restoreFocusToPrevElement();
	}
}, Ay = function(e) {
	let { children: t, timeout: n = 5e3, limit: r = 3, toastManager: i } = e, a = Hn(() => new ky({
		timeout: n,
		limit: r,
		viewport: null,
		toasts: [],
		hovering: !1,
		focused: !1,
		isWindowFocused: !0,
		prevFocusElement: null
	})).current;
	return gr(a.disposeEffect), U.useEffect(function() {
		if (i) return i[" subscribe"](({ action: e, options: t }) => {
			let n = t.id;
			e === "promise" && t.promise ? a.promiseToast(t.promise, t) : e === "update" && n ? a.updateToast(n, t.updates) : e === "close" ? a.closeToast(n) : a.addToast(t);
		});
	}, [a, i]), /*#__PURE__*/ X(xy.Provider, {
		value: a,
		children: [/*#__PURE__*/ Y(jy, {
			store: a,
			timeout: n,
			limit: r
		}), t]
	});
};
process.env.NODE_ENV !== "production" && (Ay.displayName = "ToastProvider");
function jy(e) {
	let { store: t, timeout: n, limit: r } = e;
	return qn(() => {
		t.syncProviderProps(n, r);
	}, [
		t,
		n,
		r
	]), null;
}
// ../../node_modules/@base-ui/react/toast/root/ToastRootContext.mjs
var My = /*#__PURE__*/ U.createContext(void 0);
process.env.NODE_ENV !== "production" && (My.displayName = "ToastRootContext");
function Ny() {
	let e = U.useContext(My);
	if (!e) throw Error(process.env.NODE_ENV === "production" ? pr(66) : "Base UI: ToastRootContext is missing. Toast parts must be used within <Toast.Root>.");
	return e;
}
// ../../node_modules/@base-ui/react/toast/root/ToastRootCssVars.mjs
var Py = "--toast-index", Fy = "--toast-offset-y", Iy = "--toast-height", Ly = "--toast-swipe-movement-x", Ry = "--toast-swipe-movement-y", zy = "data-swipe-direction", By = {
	...hr,
	swipeDirection(e) {
		return e ? { [zy]: e } : null;
	}
}, Vy = 40, Hy = 10, Uy = .5, Wy = 1, Gy = `${Jn},${Pr}`, Ky = /*#__PURE__*/ U.forwardRef(function(e, t) {
	let { toast: n, render: r, className: i, swipeDirection: a = ["down", "right"], style: o, ...s } = e, c = n.positionerProps?.anchor !== void 0, l = [];
	c || (l = Array.isArray(a) ? a : [a]);
	let u = l.length > 0, d = Sy(), [f, p] = U.useState(void 0), [m, h] = U.useState(!1), [g, _] = U.useState(!1), [v, y] = U.useState({
		x: 0,
		y: 0
	}), [b, x] = U.useState({
		x: 0,
		y: 0,
		scale: 1
	}), [S, C] = U.useState(), [w, T] = U.useState(), [E, D] = U.useState(null), O = U.useRef(null), k = U.useRef(void 0), A = U.useRef({
		x: 0,
		y: 0
	}), j = U.useRef({
		x: 0,
		y: 0,
		scale: 1
	}), M = U.useRef(void 0), N = U.useRef(0), P = U.useRef(!1), F = U.useRef({
		x: 0,
		y: 0
	}), I = U.useRef(!1), L = U.useRef({
		x: 0,
		y: 0
	}), R = U.useRef(null), ee = U.useRef(null), z = d.useState("toastIndex", n.id), te = d.useState("toastVisibleIndex", n.id), B = d.useState("toastOffsetY", n.id), ne = d.useState("focused"), re = d.useState("expanded");
	Kr({
		open: n.transitionStatus !== "ending",
		ref: O,
		onComplete() {
			n.transitionStatus === "ending" && d.removeToast(n.id);
		}
	});
	let ie = Gn((e = !1) => {
		let t = O.current;
		if (!t) return;
		let r = t.style.height;
		t.style.height = "auto";
		let i = t.offsetHeight;
		t.style.height = r;
		function a() {
			d.updateToastInternal(n.id, {
				ref: O,
				height: i,
				transitionStatus: void 0
			});
		}
		e ? Gi.flushSync(a) : a();
	});
	qn(() => {
		let e = k.current;
		(n.transitionStatus === "starting" || e !== n.id) && (e !== void 0 && (p(void 0), x({
			x: 0,
			y: 0,
			scale: 1
		}), ae({
			x: 0,
			y: 0
		})), k.current = n.id, ie());
	}, [
		ie,
		n.id,
		n.transitionStatus
	]);
	function ae(e) {
		L.current = e, y(e);
	}
	qn(() => () => {
		ee.current?.abort();
	}, []);
	function oe(e, t) {
		let n = (e) => e > 0 ? e ** Uy : -(Math.abs(e) ** Uy), r = e > 0 && !l.includes("right") || e < 0 && !l.includes("left"), i = t > 0 && !l.includes("down") || t < 0 && !l.includes("up");
		return {
			x: r ? n(e) : e,
			y: i ? n(t) : t
		};
	}
	let se = Gn((e) => {
		if (e.pointerId !== R.current) return;
		R.current = null, ee.current?.abort(), ee.current = null, h(!1), _(!1), D(null);
		let t = j.current;
		if (e.type === "pointercancel" || P.current) {
			ae({
				x: t.x,
				y: t.y
			}), p(void 0);
			return;
		}
		let r = L.current, i = r.x - t.x, a = r.y - t.y, o;
		for (let e of l) if (Ln(e, i, a) > Vy) {
			o = e;
			break;
		}
		o ? (p(o), d.closeToast(n.id)) : (ae({
			x: t.x,
			y: t.y
		}), p(void 0));
	});
	function ce(e) {
		if (e.button !== 0 || (e.pointerType === "touch" && d.pauseTimers(), ur(e.nativeEvent)?.closest(`button,a,input,textarea,[role="button"],${Gy}`))) return;
		P.current = !1, M.current = void 0, N.current = 0, R.current = e.pointerId, A.current = {
			x: e.clientX,
			y: e.clientY
		}, F.current = A.current;
		let t = e.currentTarget, n = un(t);
		j.current = n, x(n), ae({
			x: n.x,
			y: n.y
		}), d.set("hovering", !0), h(!0), _(!1), D(null), I.current = !0, ee.current?.abort();
		let r = new AbortController();
		ee.current = r;
		let i = Mr(t);
		i.addEventListener("pointerup", se, { signal: r.signal }), i.addEventListener("pointercancel", se, { signal: r.signal }), t.setPointerCapture?.(e.pointerId);
	}
	function le(e) {
		if (e.pointerId !== R.current) return;
		e.preventDefault(), I.current &&= (A.current = {
			x: e.clientX,
			y: e.clientY
		}, !1);
		let { clientY: t, clientX: n, movementX: r, movementY: i } = e;
		(i < 0 && t > F.current.y || i > 0 && t < F.current.y) && (F.current = {
			x: F.current.x,
			y: t
		}), (r < 0 && n > F.current.x || r > 0 && n < F.current.x) && (F.current = {
			x: n,
			y: F.current.y
		});
		let a = n - A.current.x, o = t - A.current.y, s = t - F.current.y, c = n - F.current.x, u = E;
		if (!g && Math.sqrt(a * a + o * o) >= Wy) {
			_(!0);
			let e = l.includes("left") || l.includes("right"), t = l.includes("up") || l.includes("down");
			e && t && (u = Math.abs(a) > Math.abs(o) ? "horizontal" : "vertical", D(u));
		}
		let d;
		if (!M.current) u === "vertical" ? o > 0 ? d = "down" : o < 0 && (d = "up") : u === "horizontal" ? a > 0 ? d = "right" : a < 0 && (d = "left") : d = Math.abs(a) >= Math.abs(o) ? a > 0 ? "right" : "left" : o > 0 ? "down" : "up", d && l.includes(d) && (M.current = d, N.current = Ln(d, a, o), p(d));
		else {
			let e = M.current, t = Ln(e, c, s);
			t > Vy ? (P.current = !1, p(e)) : !(l.includes("left") && l.includes("right")) && !(l.includes("up") && l.includes("down")) && N.current - t >= Hy && (P.current = !0);
		}
		let f = oe(a, o), m = j.current.x, h = j.current.y, v = l.includes("left") || l.includes("right"), y = l.includes("up") || l.includes("down");
		u !== "vertical" && v && (m += f.x), u !== "horizontal" && y && (h += f.y), ae({
			x: m,
			y: h
		});
	}
	function ue(e) {
		if (e.key === "Escape") {
			if (!O.current || !Jr(O.current, Cr(Mr(O.current)))) return;
			d.closeToast(n.id);
		}
	}
	U.useEffect(() => {
		let e = O.current;
		if (!u || !e) return;
		function t(t) {
			R.current !== null && Jr(e, ur(t)) && t.preventDefault();
		}
		return ar(e, "touchmove", t, { passive: !1 });
	}, [u]);
	function de() {
		let e = v.x - b.x, t = v.y - b.y;
		return {
			transition: m ? "none" : void 0,
			transform: m ? `translateX(${v.x}px) translateY(${v.y}px) scale(${b.scale})` : void 0,
			[Ly]: `${e}px`,
			[Ry]: `${t}px`
		};
	}
	let fe = n.priority === "high", pe = {
		role: fe ? "alertdialog" : "dialog",
		tabIndex: 0,
		"aria-modal": !1,
		"aria-labelledby": S,
		"aria-describedby": w,
		"aria-hidden": fe && !ne ? !0 : void 0,
		onPointerDown: u ? ce : void 0,
		onPointerMove: u ? le : void 0,
		onPointerUp: u ? se : void 0,
		onPointerCancel: u ? se : void 0,
		onKeyDown: ue,
		inert: Le(n.limited),
		style: {
			...de(),
			[Py]: n.transitionStatus === "ending" ? z : te,
			[Fy]: `${B}px`,
			[Iy]: n.height ? `${n.height}px` : void 0
		}
	}, me = U.useMemo(() => ({
		toast: n,
		setTitleId: C,
		setDescriptionId: T,
		recalculateHeight: ie,
		visibleIndex: te,
		expanded: re
	}), [
		n,
		C,
		T,
		ie,
		te,
		re
	]), he = {
		transitionStatus: n.transitionStatus,
		expanded: re,
		limited: n.limited || !1,
		type: n.type,
		swiping: m,
		swipeDirection: f
	}, ge = nr("div", e, {
		ref: [t, O],
		state: he,
		stateAttributesMapping: By,
		props: [pe, s]
	});
	return /*#__PURE__*/ Y(My.Provider, {
		value: me,
		children: ge
	});
});
process.env.NODE_ENV !== "production" && (Ky.displayName = "ToastRoot");
// ../../node_modules/@base-ui/react/toast/content/ToastContent.mjs
var qy = /*#__PURE__*/ U.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, ...a } = e, { visibleIndex: o, expanded: s, recalculateHeight: c } = Ny(), l = U.useRef(null);
	return qn(() => {
		c();
		let e = l.current;
		if (!e || typeof ResizeObserver != "function" || typeof MutationObserver != "function") return;
		let t = new ResizeObserver(() => c(!0)), n = new MutationObserver(() => c(!0));
		return t.observe(e), n.observe(e, {
			childList: !0,
			subtree: !0,
			characterData: !0
		}), () => {
			t.disconnect(), n.disconnect();
		};
	}, [c]), nr("div", e, {
		ref: [t, l],
		state: {
			expanded: s,
			behind: o > 0
		},
		props: a
	});
});
process.env.NODE_ENV !== "production" && (qy.displayName = "ToastContent");
// ../../node_modules/@base-ui/react/toast/utils/isRenderableNode.mjs
function Jy(e) {
	return e == null || typeof e == "boolean" || e === "" ? !1 : !Array.isArray(e) || e.some(Jy);
}
function Yy(e) {
	return /*#__PURE__*/ U.isValidElement(e) && Jy(e.props.children);
}
// ../../node_modules/@base-ui/react/toast/utils/useToastLabelPart.mjs
function Xy(e, t, n) {
	let { toast: r, setTitleId: i, setDescriptionId: a } = Ny(), o = n === "title" ? i : a, s = t ?? (n === "title" ? r.title : r.description);
	return {
		id: dr(e),
		children: s,
		type: r.type,
		setId: o
	};
}
function Zy(e, t, n) {
	let r = Yy(e);
	return qn(() => {
		if (r) return n(t), () => {
			n((e) => e === t ? void 0 : e);
		};
	}, [
		r,
		t,
		n
	]), r ? e : null;
}
// ../../node_modules/@base-ui/react/toast/description/ToastDescription.mjs
var Qy = /*#__PURE__*/ U.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, id: a, children: o, ...s } = e, { id: c, children: l, type: u, setId: d } = Xy(a, o, "description");
	return Zy(nr("p", e, {
		ref: t,
		state: { type: u },
		props: {
			...s,
			id: c,
			children: l
		}
	}), c, d);
});
process.env.NODE_ENV !== "production" && (Qy.displayName = "ToastDescription");
// ../../node_modules/@base-ui/react/toast/title/ToastTitle.mjs
var $y = /*#__PURE__*/ U.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, id: a, children: o, ...s } = e, { id: c, children: l, type: u, setId: d } = Xy(a, o, "title");
	return Zy(nr("h2", e, {
		ref: t,
		state: { type: u },
		props: {
			...s,
			id: c,
			children: l
		}
	}), c, d);
});
process.env.NODE_ENV !== "production" && ($y.displayName = "ToastTitle");
// ../../node_modules/@base-ui/react/toast/useToastManager.mjs
function eb() {
	let e = Sy(), t = e.useState("toasts");
	return U.useMemo(() => ({
		toasts: t,
		add: e.addToast,
		close: e.closeToast,
		update: e.updateToast,
		promise: e.promiseToast
	}), [t, e]);
}
// ../ui/src/lib/toast/ToastProvider.tsx
var tb = 6e3, nb = () => typeof crypto < "u" && typeof crypto.randomUUID == "function" ? crypto.randomUUID() : Math.random().toString(36).slice(2), rb = Ni(null), ib = Ni(null);
function ab() {
	let e = G(ib);
	if (!e) throw Error("ToastViewport requires ToastProvider");
	return e;
}
function ob({ children: e }) {
	return /* @__PURE__ */ Y(Ay, {
		timeout: 0,
		limit: Infinity,
		children: /* @__PURE__ */ Y(sb, { children: e })
	});
}
function sb({ children: e }) {
	let { toasts: t, add: n, close: r } = eb(), [i, a] = J(/* @__PURE__ */ new Set()), [o, s] = J(0), c = q(/* @__PURE__ */ new Map()), l = W(() => (s((e) => e + 1), () => {
		s((e) => e - 1);
	}), []), u = K(() => t.filter((e) => e.transitionStatus !== "ending" && e.data).flatMap((e) => e.data ? [{
		...e.data,
		isPaused: i.has(e.id)
	}] : []).reverse(), [t, i]), d = W((e, t) => {
		a((n) => {
			if (n.has(e) === t) return n;
			let r = new Set(n);
			return t ? r.add(e) : r.delete(e), r;
		});
	}, []), f = W((e) => {
		let t = c.current.get(e);
		t && (typeof window < "u" && t.timeoutId !== null && window.clearTimeout(t.timeoutId), c.current.delete(e));
	}, []), p = W((e) => {
		r(e), d(e, !1);
	}, [r, d]), m = W((e, t) => {
		if (typeof window > "u") return;
		if (t <= 0) {
			f(e), p(e);
			return;
		}
		f(e);
		let n = window.setTimeout(() => {
			c.current.delete(e), p(e);
		}, t);
		c.current.set(e, {
			timeoutId: n,
			remaining: t,
			startedAt: Date.now()
		});
	}, [f, p]), h = W((e) => {
		f(e), p(e);
	}, [f, p]), g = W((e) => {
		let t = A(e.id) ?? nb(), r = e.variant ?? "default", i = e.persistent ?? !1, a = tb;
		return d(t, !1), n({
			id: t,
			timeout: 0,
			title: e.message,
			description: e.description,
			priority: "low",
			onClose: () => {
				f(t), d(t, !1);
			},
			data: {
				id: t,
				variant: r,
				message: e.message,
				description: e.description,
				action: e.action,
				isPaused: !1,
				category: i ? "persistent" : "transient",
				durationMs: a,
				createdAt: Date.now()
			}
		}), i ? f(t) : m(t, a), t;
	}, [
		n,
		f,
		d,
		m
	]), _ = W((e) => {
		let t = c.current.get(e);
		if (!t) d(e, !0);
		else {
			if (t.timeoutId !== null && typeof window < "u") {
				let n = Date.now() - t.startedAt, r = Math.max(t.remaining - n, 0);
				window.clearTimeout(t.timeoutId), c.current.set(e, {
					timeoutId: null,
					remaining: r,
					startedAt: Date.now()
				});
			}
			d(e, !0);
		}
	}, [d]), v = W((e) => {
		let t = c.current.get(e);
		t && t.timeoutId === null ? t.remaining <= 0 ? (c.current.delete(e), p(e)) : (typeof window > "u" || m(e, t.remaining), d(e, !1)) : d(e, !1);
	}, [
		p,
		d,
		m
	]), y = W(() => {
		typeof window < "u" && c.current.forEach((e, t) => {
			f(t);
		}), c.current.clear(), r(), a(/* @__PURE__ */ new Set());
	}, [f, r]), b = W((e) => {
		let t = c.current.get(e);
		if (!t) {
			let t = u.find((t) => t.id === e);
			return !t || t.category !== "transient" ? null : 0;
		}
		if (typeof window > "u" || t.timeoutId === null) return t.remaining;
		let n = Date.now() - t.startedAt;
		return Math.max(t.remaining - n, 0);
	}, [u]);
	zi(() => () => {
		typeof window < "u" && c.current.forEach((e, t) => {
			f(t);
		}), c.current.clear();
	}, [f]);
	let x = K(() => ({
		toasts: u,
		publish: g,
		dismiss: h,
		pause: _,
		resume: v,
		clear: y,
		getRemainingMs: b
	}), [
		y,
		h,
		b,
		_,
		g,
		v,
		u
	]), S = K(() => ({
		managedToasts: t,
		registerViewport: l
	}), [t, l]);
	return /* @__PURE__ */ Y(rb.Provider, {
		value: x,
		children: /* @__PURE__ */ X(ib.Provider, {
			value: S,
			children: [e, o === 0 && t.filter((e) => e.transitionStatus === "ending").map((e) => /* @__PURE__ */ Y(Ky, {
				toast: e,
				hidden: !0,
				"aria-hidden": !0,
				swipeDirection: []
			}, e.id))]
		})
	});
}
var cb = () => {
	let e = G(rb);
	if (!e) throw Error("useToastContext must be used within a ToastProvider");
	return e;
}, lb = (e) => e ? {
	id: e.id,
	variant: e.kind === "error" ? "danger" : e.kind,
	message: e.message,
	description: e.description
} : null;
// ../ui-foundation/src/lib/adopted/Toast.tsx
function ub({ className: e, ...t }) {
	return /* @__PURE__ */ Y(Ky, {
		"data-slot": "toast",
		className: H("pc-toast-motion group/toast pointer-events-auto relative w-full min-w-0 rounded-[var(--pc-radius-2xl)] border border-[var(--pc-color-border)] bg-[var(--pc-resolved-theme-supporting-background)] text-[var(--pc-resolved-theme-supporting-foreground)] shadow-lg outline-none focus-visible:ring-[3px] focus-visible:ring-[var(--pc-color-toast-focus-ring,var(--pc-color-ring,var(--pc-palette-focus-ring,LinkText)))]", e),
		...t
	});
}
function db({ className: e, ...t }) {
	return /* @__PURE__ */ Y(qy, {
		"data-slot": "toast-content",
		className: H("flex h-full min-w-0 items-center gap-3 p-4", e),
		...t
	});
}
function fb({ className: e, ...t }) {
	return /* @__PURE__ */ Y($y, {
		"data-slot": "toast-title",
		className: H("text-sm font-medium break-words", e),
		...t
	});
}
function pb({ className: e, ...t }) {
	return /* @__PURE__ */ Y(Qy, {
		"data-slot": "toast-description",
		className: H("text-sm text-[var(--pc-color-foreground-muted)] break-words", e),
		...t
	});
}
function mb({ variant: e }) {
	let t = {
		success: Ar,
		warning: er,
		danger: Tr,
		info: Wn
	}[e];
	return t ? /* @__PURE__ */ Y("span", {
		"data-pc-ui": "",
		"data-slot": "toast-icon",
		className: "shrink-0",
		children: /* @__PURE__ */ Y(t, {
			strokeWidth: Xn,
			"aria-hidden": "true",
			className: H("size-4", e === "danger" && "text-[var(--pc-color-destructive-ink)]")
		})
	}) : null;
}
// ../ui/src/lib/toast/ToastItem.tsx
function hb({ toast: e, managedToast: t, dismiss: n, pause: r, resume: i }) {
	let a = t.transitionStatus === "ending", o = q(!1), s = q(!1), c = e.category === "persistent", l = !!e.description, u = !!e.action;
	return /* @__PURE__ */ Y("div", {
		"data-pc-ui": "",
		className: "pointer-events-auto w-full min-w-0",
		children: /* @__PURE__ */ Y(ub, {
			toast: t,
			render: /* @__PURE__ */ Y("div", {
				"data-pc-ui": "",
				ref: (e) => {
					e?.toggleAttribute("inert", a);
				}
			}),
			"aria-hidden": a || void 0,
			"data-pc-ui": "",
			swipeDirection: [],
			role: c ? "alert" : "status",
			"aria-modal": void 0,
			"aria-live": c ? "assertive" : "polite",
			"data-variant": e.variant,
			"data-paused": e.isPaused || void 0,
			onPointerEnter: () => {
				o.current = !0, r(e.id);
			},
			onPointerLeave: () => {
				o.current = !1, s.current || i(e.id);
			},
			onFocusCapture: () => {
				s.current = !0, r(e.id);
			},
			onBlurCapture: (t) => {
				t.currentTarget.contains(t.relatedTarget) || (s.current = !1, o.current || i(e.id));
			},
			children: /* @__PURE__ */ X(db, { children: [
				/* @__PURE__ */ Y(mb, { variant: e.variant }),
				/* @__PURE__ */ X("div", {
					"data-pc-ui": "",
					className: "flex min-w-0 flex-1 flex-col gap-1",
					children: [
						/* @__PURE__ */ Y(fb, {
							render: /* @__PURE__ */ Y("p", { "data-pc-ui": "" }),
							children: e.message
						}),
						l && /* @__PURE__ */ Y(pb, {
							render: /* @__PURE__ */ Y("p", { "data-pc-ui": "" }),
							children: e.description
						}),
						u && /* @__PURE__ */ Y("div", {
							"data-pc-ui": "",
							className: "mt-2 flex min-w-0 items-center",
							children: /* @__PURE__ */ Y(br, {
								"data-slot": "toast-action",
								type: "button",
								size: "sm",
								variant: e.action?.variant ?? "neutral",
								appearance: e.action?.appearance ?? "outline",
								showTooltip: !1,
								onClick: () => {
									e.action?.onClick(), e.action?.dismissOnClick && n(e.id);
								},
								label: e.action?.label ?? "Run action"
							})
						})
					]
				}),
				/* @__PURE__ */ Y(br, {
					"data-slot": "toast-close",
					size: "sm",
					variant: "neutral",
					appearance: "ghost",
					className: "shrink-0 text-[var(--pc-color-foreground-muted)]",
					showTooltip: !1,
					onClick: () => {
						n(e.id);
					},
					iconOnly: !0,
					label: "Dismiss notification",
					leadingIcon: /* @__PURE__ */ Y(lt, {})
				})
			] })
		})
	});
}
// ../ui/src/lib/toast/layout.ts
var gb = {
	n: {
		anchorClassName: "top-6 left-1/2 -translate-x-1/2",
		alignItemsClassName: "items-center",
		stackDirectionClassName: "flex-col-reverse"
	},
	ne: {
		anchorClassName: "top-6 right-3 sm:right-6",
		alignItemsClassName: "items-end",
		stackDirectionClassName: "flex-col-reverse"
	},
	e: {
		anchorClassName: "top-1/2 right-3 sm:right-6 -translate-y-1/2",
		alignItemsClassName: "items-end",
		stackDirectionClassName: "flex-col"
	},
	se: {
		anchorClassName: "bottom-6 right-3 sm:right-6",
		alignItemsClassName: "items-end",
		stackDirectionClassName: "flex-col"
	},
	s: {
		anchorClassName: "bottom-6 left-1/2 -translate-x-1/2",
		alignItemsClassName: "items-center",
		stackDirectionClassName: "flex-col"
	},
	sw: {
		anchorClassName: "bottom-6 left-3 sm:left-6",
		alignItemsClassName: "items-start",
		stackDirectionClassName: "flex-col"
	},
	w: {
		anchorClassName: "top-1/2 left-3 sm:left-6 -translate-y-1/2",
		alignItemsClassName: "items-start",
		stackDirectionClassName: "flex-col"
	},
	nw: {
		anchorClassName: "top-6 left-3 sm:left-6",
		alignItemsClassName: "items-start",
		stackDirectionClassName: "flex-col-reverse"
	},
	c: {
		anchorClassName: "top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2",
		alignItemsClassName: "items-center",
		stackDirectionClassName: "flex-col"
	}
}, _b = (e) => gb[e];
// ../ui/src/lib/toast/ToastViewport.tsx
function vb({ orientation: e = "se", portalContainer: t }) {
	let { toasts: n, dismiss: r, pause: i, resume: a } = cb(), { managedToasts: o, registerViewport: s } = ab(), c = Yr(), l = t ?? c;
	zi(s, [s]);
	let u = typeof document > "u" ? null : l ?? document.body, d = _b(e), f = V("pointer-events-none z-[2147483647] flex w-[min(24rem,calc(100%-3rem))] max-w-[calc(100%-3rem)] gap-3", l ? "absolute" : "fixed", d.anchorClassName, d.alignItemsClassName, d.stackDirectionClassName);
	return !u || o.length === 0 ? null : Ki(/* @__PURE__ */ Y("div", {
		"data-pc-ui": "",
		className: f,
		"data-slot": "toast-viewport",
		children: [...o].reverse().map((e) => {
			let t = n.find((t) => t.id === e.id) ?? e.data;
			return t ? /* @__PURE__ */ Y(hb, {
				toast: t,
				managedToast: e,
				dismiss: r,
				pause: i,
				resume: a
			}, t.id) : /* @__PURE__ */ Y(Ky, {
				toast: e,
				hidden: !0,
				"aria-hidden": !0,
				swipeDirection: []
			}, e.id);
		})
	}), u);
}
// ../ui/src/lib/toast/useToast.ts
var yb = {
	default: "default",
	neutral: "neutral",
	secondary: "secondary",
	primary: "primary",
	success: "success",
	error: "danger",
	warning: "warning",
	info: "info"
}, bb = (e, t, n) => ({
	id: n?.id,
	variant: e,
	message: t,
	description: n?.description,
	action: n?.action,
	persistent: n?.persistent ?? !1
}), xb = (e) => {
	let t = Object.keys(yb), n = {};
	return t.forEach((t) => {
		let r = yb[t];
		n[t] = (t, n) => e(bb(r, t, n));
	}), n;
}, Sb = () => {
	let { publish: e, dismiss: t, pause: n, resume: r, clear: i, toasts: a } = cb();
	return {
		toast: K(() => ({
			push: (t) => e({
				...t,
				variant: t.variant ?? "default"
			}),
			...xb(e),
			fromStatus: (t, n) => {
				let r = lb(t);
				return r ? e({
					...r,
					id: n?.id ?? r.id,
					description: n?.description ?? r.description,
					persistent: n?.persistent ?? !1
				}) : null;
			}
		}), [e]),
		dismiss: t,
		pause: n,
		resume: r,
		clear: i,
		toasts: a
	};
};
// ../ui/src/lib/LinkButton.tsx
function Cb({ label: e, variant: t = "secondary", appearance: n = "solid", size: r = "md", fullWidth: i = !1, alignment: a = "centre", chrome: o = !0, render: s, leadingIcon: c, ...l }) {
	let { variant: u, appearance: d } = ir(t, n);
	return cn({
		defaultTagName: "a",
		render: s,
		props: {
			...l,
			"data-pc-ui": "",
			"data-theme": lr(u),
			"data-pc-appearance": d,
			className: H("pc-ui__button", Fr, Or(d), Ur(r), "whitespace-normal break-words text-center leading-tight [overflow-wrap:anywhere]", i && "w-full", a === "start" && "justify-start text-start", a === "end" && "justify-end text-end", Dr(o)),
			children: /* @__PURE__ */ X("span", {
				"data-pc-ui": "",
				className: yr({
					loading: !1,
					alignment: a
				}),
				children: [c, e]
			})
		}
	});
}
// ../ui/src/lib/theme/useColourMode.ts
var wb = () => typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-color-scheme: dark)").matches, Tb = () => !1;
function Eb(e = "light") {
	let t = W((t) => {
		if (e !== "system" || typeof window > "u" || typeof window.matchMedia != "function") return () => void 0;
		let n = window.matchMedia("(prefers-color-scheme: dark)");
		return n.addEventListener("change", t), () => {
			n.removeEventListener("change", t);
		};
	}, [e]), n = Ui(t, wb, Tb);
	return e === "system" ? n ? "dark" : "light" : e;
}
Pi(function({ title: e, description: t, actions: n, structuralActions: r, bodyHeader: i, notification: a, footer: o, size: s = "compact", headingLevel: c, mainHeaderComponent: l = P_, constrained: u = !1, contentFill: d = !1, contentScroll: f = "none", children: p, className: m, collapsible: h = !0, collapsed: g, defaultCollapsed: _ = !1, onCollapsedChange: v, bodyInset: y = "padded", insetSurface: b = "muted", frame: x = "flush", appearance: S = "solid", ...C }, w) {
	let T = e != null, E = h && T, D = Bi(), [O, k] = J(_), A = E && (g ?? O), j = q(null), M = q(null), N = T || t || n || r, P = E ? C_ : x === "card" ? ln : "div", F = E ? O_ : "div", I = x === "card" ? Mn : "div", L = x === "card" ? Sn : "div", R = c === 3 ? "h3" : "h2", ee = x === "card" ? Dn : R, z = c === 3 || c === void 0 && x === "flush" ? "compact" : "section", te = x === "card" ? Nn : "div", B = x === "card" ? An : "div", ne = W((e) => {
		k(e), v?.(e);
	}, [v]);
	zi(() => {
		let e = j.current;
		if (!e) return;
		let t = () => {
			A && ne(!1);
		};
		e.addEventListener("workspace-section-reveal", t);
		let n = (n) => {
			t(), A && (n.preventDefault(), requestAnimationFrame(() => {
				(e.closest("form") ?? e).querySelector(":invalid")?.focus();
			}));
		};
		e.addEventListener("invalid", n, !0);
		let r = e.closest("form"), i = () => {
			requestAnimationFrame(() => {
				let n = e.querySelector("[aria-invalid=\"true\"], :invalid");
				n && (t(), r?.querySelector("[aria-invalid=\"true\"], :invalid") === n && requestAnimationFrame(() => {
					n.focus();
				}));
			});
		};
		return r?.addEventListener("submit", i), () => {
			e.removeEventListener("workspace-section-reveal", t), e.removeEventListener("invalid", n, !0), r?.removeEventListener("submit", i);
		};
	}, [ne, A]);
	let re = E ? /* @__PURE__ */ Y(T_, {
		type: "button",
		"data-pc-ui": "",
		className: "group flex w-full min-w-0 items-center gap-2 text-left outline-none focus-visible:ring-2 focus-visible:ring-[var(--pc-color-input-focus-border,var(--pc-resolved-theme-foreground))]",
		children: /* @__PURE__ */ Y("span", {
			"data-pc-ui": "",
			className: "min-w-0 break-words",
			children: e
		})
	}) : e, ie = n && /* @__PURE__ */ Y("div", {
		"data-pc-ui": "",
		"data-slot": "workspace-section-actions",
		hidden: A,
		className: V("relative z-10 max-w-full min-w-0 flex-wrap items-center justify-start gap-2", !A && "flex"),
		children: n
	}), ae = (r || E) && /* @__PURE__ */ X("div", {
		"data-pc-ui": "",
		"data-slot": "workspace-section-controls",
		className: "relative z-10 flex shrink-0 items-center gap-2 self-start",
		children: [r, E && /* @__PURE__ */ Y(T_, {
			type: "button",
			"aria-describedby": D,
			"data-slot": "workspace-section-toggle",
			render: /* @__PURE__ */ Y(br, {
				label: A ? "Expand section" : "Collapse section",
				iconOnly: !0,
				showTooltip: !1,
				variant: "neutral",
				appearance: "outline",
				size: "sm",
				leadingIcon: /* @__PURE__ */ Y(wr, {
					"data-pc-ui": "",
					size: 16,
					"aria-hidden": "true",
					focusable: "false",
					className: xe({ isOpen: !A })
				})
			})
		})]
	}), oe = T && /* @__PURE__ */ Y(ee, {
		...x === "card" ? { as: R } : {},
		"data-pc-ui": "",
		id: D,
		"data-pc-heading": z,
		className: "m-0 min-w-0 [overflow-wrap:anywhere]",
		children: re
	}), se = t && (typeof t == "string" ? /* @__PURE__ */ Y(te, {
		"data-pc-ui": "",
		"data-pc-heading": "description",
		className: x === "flush" ? "mt-1" : void 0,
		children: t
	}) : /* @__PURE__ */ Y("div", {
		"data-pc-ui": "",
		"data-slot": x === "card" ? "card-description" : void 0,
		"data-pc-heading": "description",
		className: x === "flush" ? "mt-1" : void 0,
		children: t
	})), ce = (e) => {
		E && !M.current?.dragged && e.target instanceof Element && e.currentTarget.contains(e.target) && (e.target instanceof Element && e.target.closest("button, a, input, select, textarea, [contenteditable], [role=\"button\"], [data-slot=\"workspace-section-actions\"], [data-slot=\"workspace-section-controls\"]") || ne(!A));
	}, le = /* @__PURE__ */ Y(L, {
		"data-pc-ui": "",
		"data-slot": "workspace-section-body",
		className: V(an, d && "flex-1", f === "section" && "overflow-y-auto [overflow-x:clip] overscroll-y-contain scroll-fade-y", f === "external" && "flex flex-col overflow-hidden", {
			card: {
				flush: "min-w-0 px-0",
				padded: "pc-workspace-section-padded-body min-w-0"
			},
			flush: {
				flush: "min-w-0",
				padded: V("min-w-0 px-[var(--pc-resolved-space-inset-spacious,1rem)]", Cn)
			}
		}[x][y]),
		children: p
	}), ue = /* @__PURE__ */ X(Wi, { children: [i && /* @__PURE__ */ Y(L, {
		"data-slot": "workspace-section-body-header",
		className: V("min-w-0 shrink-0", x === "flush" ? "px-[var(--pc-resolved-space-inset-spacious,1rem)] pb-[var(--pc-resolved-space-inset-spacious,1rem)]" : "px-(--pc-resolved-card-spacing) pt-(--pc-resolved-card-spacing)"),
		children: i
	}), x === "card" && f === "none" && !d ? le : /* @__PURE__ */ Y(on, {
		className: d ? "min-h-0 flex-1" : void 0,
		scrollable: f === "section",
		children: le
	})] });
	return /* @__PURE__ */ X(P, {
		...C,
		...E ? {
			render: x === "card" ? /* @__PURE__ */ Y(ln, {
				size: "sm",
				appearance: S
			}) : void 0,
			open: !A,
			onOpenChange: (e) => {
				ne(!e);
			}
		} : {},
		ref: (e) => {
			j.current = e, typeof w == "function" ? w(e) : w && (w.current = e);
		},
		"data-pc-ui": "",
		role: C.role ?? "region",
		"aria-labelledby": C["aria-label"] || !T ? void 0 : D,
		"data-slot": "workspace-section",
		"data-section-frame": x,
		"data-section-size": s,
		"data-section-appearance": S,
		...x === "card" && !E ? {
			size: "sm",
			appearance: S
		} : {},
		"data-section-scroll": f,
		className: H("pc-workspace-section @container/workspace-section min-w-0", dn, u && "h-full overflow-hidden", x === "flush" && "text-[var(--pc-resolved-theme-foreground)]", x === "flush" && S === "solid" && "bg-[var(--pc-resolved-theme-surface)]", m),
		children: [(N || E) && /* @__PURE__ */ X(I, {
			"data-pc-ui": "",
			"data-slot": "workspace-section-header",
			onClickCapture: (e) => {
				e.detail > 0 && M.current?.dragged && (e.preventDefault(), e.stopPropagation());
			},
			onClick: ce,
			onPointerDown: (e) => {
				M.current = {
					x: e.clientX,
					y: e.clientY,
					dragged: !1
				};
			},
			onPointerMove: (e) => {
				let t = M.current;
				t && Math.hypot(e.clientX - t.x, e.clientY - t.y) > 5 && (t.dragged = !0);
			},
			onPointerCancel: () => {
				M.current = null;
			},
			className: H("relative shrink-0 min-w-0", x === "flush" && s === "compact" && [
				"gap-6 p-4 text-start text-sm font-medium",
				"flex gap-[var(--pc-resolved-space-inline-gap-spacious,0.75rem)]",
				t ? "items-start" : "items-center",
				ae && "gap-x-[var(--pc-resolved-space-inline-gap,0.5rem)]"
			], s === "main" && "p-0"),
			children: [
				s === "main" && /* @__PURE__ */ Y(l, {
					size: "main",
					level: c,
					title: /* @__PURE__ */ Y("span", {
						"data-pc-ui": "",
						id: D,
						children: re
					}),
					description: t,
					actions: ie,
					structuralActions: ae
				}),
				s === "compact" && x === "card" && /* @__PURE__ */ X(Wi, { children: [/* @__PURE__ */ X("div", {
					"data-pc-ui": "",
					className: "pc-workspace-section-header-flow",
					children: [(oe || se) && /* @__PURE__ */ X("div", {
						"data-pc-ui": "",
						className: "pc-workspace-section-heading",
						children: [oe, se]
					}), ie && /* @__PURE__ */ Y(en, {
						hidden: A,
						className: V("min-w-0 max-w-full flex-wrap items-center gap-[var(--pc-resolved-space-inline-gap,0.5rem)]", !A && "flex"),
						children: ie
					})]
				}), ae && /* @__PURE__ */ Y("div", {
					"data-pc-ui": "",
					"data-slot": "workspace-section-header-controls",
					children: ae
				})] }),
				s === "compact" && x === "flush" && /* @__PURE__ */ X(Wi, { children: [/* @__PURE__ */ X("div", {
					"data-pc-ui": "",
					className: "flex min-w-0 flex-1 flex-wrap items-center gap-[var(--pc-resolved-space-inline-gap-spacious,0.75rem)]",
					children: [/* @__PURE__ */ X("div", {
						"data-pc-ui": "",
						className: V("min-w-0 basis-32 grow-[999]", ae && "flex min-h-8 flex-col justify-center"),
						children: [oe, se]
					}), ie]
				}), ae] })
			]
		}), /* @__PURE__ */ X(F, {
			"data-pc-ui": "",
			"data-slot": "workspace-section-panel",
			...E ? {
				keepMounted: !0,
				inert: A
			} : {},
			className: V(dn, x === "card" || d ? "flex-1" : an, x === "card" && "gap-(--pc-resolved-card-content-gap)", E && "pc-workspace-disclosure"),
			children: [
				a && /* @__PURE__ */ Y("div", {
					"data-pc-ui": "",
					"data-slot": "workspace-section-notification",
					className: V("flex min-w-0 shrink-0 flex-col gap-[var(--pc-resolved-space-stack-gap-compact,0.5rem)]", x === "card" ? "mx-(--pc-resolved-card-spacing)" : "px-[var(--pc-resolved-space-inset-spacious,1rem)] pb-[var(--pc-resolved-space-inset-spacious,1rem)]"),
					children: a
				}),
				x === "card" ? /* @__PURE__ */ Y("div", {
					"data-pc-ui": "",
					"data-slot": "workspace-section-inset",
					"data-inset-surface": b,
					className: V("pc-workspace-section-inset flex-1", dn),
					children: ue
				}) : ue,
				o && /* @__PURE__ */ Y(B, {
					"data-slot": "workspace-section-footer",
					className: H(d ? "min-h-0 min-w-0 max-h-[50%] shrink-0 overflow-y-auto overscroll-y-contain" : "min-w-0 shrink-0", x === "flush" && y === "padded" && "px-[var(--pc-resolved-space-inset-spacious,1rem)] pb-[var(--pc-resolved-space-inset-spacious,1rem)]", x === "card" && "flex-wrap gap-[var(--pc-resolved-space-inline-gap,0.5rem)] empty:hidden"),
					children: o
				})
			]
		})]
	});
}), Pi(function({ label: e, children: t }, n) {
	return /* @__PURE__ */ Y("div", {
		"data-pc-ui": "",
		ref: n,
		"data-slot": "canvas-toolbar",
		role: "group",
		"aria-label": e,
		className: "relative flex min-w-0 max-w-full shrink-0 flex-wrap items-center gap-1",
		children: t
	});
});
// src/hooks/useCashierFormatters.ts
function Db(e, t, n, r) {
	return {
		currencyFormatter: K(() => Ad(e, t, n), [
			e,
			n,
			t
		]),
		dateTimeFormatter: K(() => {
			try {
				return M({
					locale: t,
					formatOptions: r
				});
			} catch {
				return null;
			}
		}, [r, t])
	};
}
// src/context/valueFormatter.tsx
var Ob = {
	currencyFormatter: null,
	formatCurrencyValue: () => "",
	formatDisplayValue: () => "",
	formatSummaryValue: Md()
}, kb = Ni(Ob);
function Ab({ children: e }) {
	let { currency: t, locale: n, currencyFormatOptions: r, dateTimeFormatOptions: i } = G(wp), { currencyFormatter: a, dateTimeFormatter: o } = Db(t, n, r, i), s = K(() => ({
		currencyFormatter: a,
		formatSummaryValue: Md({
			currency: t,
			currencyFormatter: a,
			locale: n,
			currencyFormatOptions: r
		}),
		formatCurrencyValue: (e) => jd(e, a),
		formatDisplayValue: (e) => Pd(e, a, o, n, i)
	}), [
		t,
		r,
		a,
		i,
		o,
		n
	]);
	return /* @__PURE__ */ Y(kb.Provider, {
		value: s,
		children: e
	});
}
var jb = () => G(kb), Mb = () => () => void 0, Nb = () => void 0, Pb = (e, { paymentStatus: t, paymentId: n, authoritativeAmount: r, authoritativeCurrency: i, previewAmount: a, additionalAwards: o, bonusPreviewOwned: s = e === "bonusSelection" } = {}) => {
	let c = G(wp), l = Ep(), u = l?.attempt, d = Ui(u?.subscribe ?? Mb, u?.getSnapshot ?? Nb, u?.getSnapshot ?? Nb), f = Ui(l?.subscribe ?? Mb, l?.getSnapshot ?? Nb, l?.getSnapshot ?? Nb), { translateKey: p, resolveTextKey: m } = Pp(), { formatCurrencyValue: h } = jb();
	return K(() => Jf({
		config: c,
		attempt: d,
		screen: e,
		paymentStatus: t,
		paymentId: n,
		authoritativeAmount: r,
		authoritativeCurrency: i,
		previewAmount: c.paymentFormDraft?.amount || c.comboViewFormDraft?.amount || a || void 0,
		additionalAwards: o,
		bonusPreviewOwned: s,
		translateKey: p,
		resolveTextKey: m,
		formatCurrencyValue: h,
		canRestartPurchase: f?.lifecycle !== "disposed" && (l?.canRestartPurchase() ?? !1)
	}), [
		c,
		d,
		e,
		t,
		n,
		r,
		i,
		a,
		o,
		s,
		p,
		m,
		h,
		l,
		f
	]);
};
// src/components/PriceComparison.tsx
function Fb({ price: e, showAdvertisedDiscount: t = !0 }) {
	return /* @__PURE__ */ X("span", {
		"data-pc-ui": "",
		className: "inline-flex max-w-full flex-col items-end gap-0.5 tabular-nums",
		"data-pc-price-comparison": !0,
		children: [
			/* @__PURE__ */ X("span", {
				"data-pc-ui": "",
				className: "inline-flex max-w-full flex-wrap items-baseline justify-end gap-x-2",
				children: [e.reference && /* @__PURE__ */ Y("del", {
					"data-pc-ui": "",
					className: "text-xs text-[var(--pc-color-destructive-ink)]",
					children: /* @__PURE__ */ Y("bdi", {
						"data-pc-ui": "",
						children: e.reference.display
					})
				}), /* @__PURE__ */ Y("bdi", {
					"data-pc-ui": "",
					"data-pc-current-price": !0,
					children: e.current.display
				})]
			}),
			!e.reference && e.savingLabel && /* @__PURE__ */ Y("span", {
				"data-pc-ui": "",
				className: "text-xs font-medium text-[var(--pc-color-success-foreground)]",
				"data-pc-saving": !0,
				dir: "auto",
				children: e.savingLabel.value
			}),
			t && e.advertisedLabel && /* @__PURE__ */ Y("span", {
				"data-pc-ui": "",
				className: "text-xs text-[var(--pc-color-foreground-muted)]",
				"data-pc-advertised-discount": !0,
				dir: "auto",
				children: e.advertisedLabel.value
			})
		]
	});
}
// src/components/SummaryRow.tsx
function Ib({ leading: e, title: t, description: n, trailing: r, meta: i, compact: a = !1, wrap: o = !1, alignment: s = "start", domSlug: c }) {
	let l = f_();
	return /* @__PURE__ */ Y(xn, {
		leading: e,
		compact: a,
		wrapTrailing: o,
		trailing: r && /* @__PURE__ */ Y("span", {
			"data-pc-ui": "",
			className: "text-xs @xs:text-sm @md:text-base",
			children: r
		}),
		children: /* @__PURE__ */ X(fn, {
			style: vi({ embedded: !0 }),
			children: [
				/* @__PURE__ */ Y(nn, {
					render: /* @__PURE__ */ Y("h3", { "data-pc-ui": "" }),
					className: V(c && l.className("payment-list-item-title", { slug: c }), "block w-full line-clamp-none", qt, o ? "break-words" : "truncate", s === "start" && "text-start", s === "centre" && "text-center", s === "end" && "text-end"),
					children: t
				}),
				n && /* @__PURE__ */ Y(sn, {
					render: /* @__PURE__ */ Y("p", { "data-pc-ui": "" }),
					className: V(c && l.className("payment-list-item-description", { slug: c }), "line-clamp-none", "text-[var(--pc-resolved-item-description)] group-hover:text-[var(--pc-resolved-item-text-hover)] group-active:text-[var(--pc-resolved-item-text-active)]", o && "break-words", s === "start" && "text-start", s === "centre" && "text-center", s === "end" && "text-end"),
					children: n
				}),
				i
			]
		})
	});
}
// src/components/PaymentTypeLogo.tsx
function Lb({ listStyle: e, ...t }) {
	return /* @__PURE__ */ Y(bn, {
		...t,
		listStyle: e === r.GRID ? "grid" : "list"
	});
}
// src/components/DisplayItemRow.tsx
function Rb({ item: e, presentation: t, embedded: n = !1, flush: i = !1 }) {
	let [a, o] = J(), s = e.image && a !== e.image.src ? e.image : void 0, c = t.size === "xs" || t.size === "sm";
	return /* @__PURE__ */ Y(gn, {
		as: "div",
		"data-pc-item": e.id,
		lang: e.localisation.locale,
		dir: e.localisation.direction,
		variant: t.themeVariant,
		inheritTheme: t.themeVariant === void 0,
		appearance: t.appearance === "plain" ? "ghost" : t.appearance,
		chrome: t.appearance !== void 0 && t.appearance !== "plain",
		spacing: "flush",
		size: t.size,
		className: V("w-full min-w-0", !i && "py-2.5", n && "rounded-none border-x-0", t.alignment === "centre" && "text-center", t.alignment === "end" && "text-end"),
		children: /* @__PURE__ */ Y(Ib, {
			compact: c,
			wrap: !0,
			alignment: t.alignment,
			title: /* @__PURE__ */ X(Wi, { children: [/* @__PURE__ */ Y("bdi", {
				"data-pc-ui": "",
				children: e.title.value
			}), e.quantityDisplay !== void 0 && /* @__PURE__ */ X("span", {
				"data-pc-ui": "",
				"data-pc-item-quantity": !0,
				className: "ms-2 text-xs text-[var(--pc-color-foreground-muted)]",
				children: ["×", /* @__PURE__ */ Y("bdi", {
					"data-pc-ui": "",
					children: e.quantityDisplay
				})]
			})] }),
			description: e.description?.value ? /* @__PURE__ */ Y("bdi", {
				"data-pc-ui": "",
				children: e.description.value
			}) : void 0,
			leading: s && /* @__PURE__ */ Y(Lb, {
				seed: e.id,
				listStyle: r.LIST,
				compact: c,
				balanceLogo: !1,
				content: /* @__PURE__ */ Y("img", {
					"data-pc-ui": "",
					src: s.src,
					alt: s.alt.value,
					loading: "lazy",
					decoding: "async",
					onError: () => {
						o(s.src);
					},
					className: V("block object-contain", mn({
						layout: "list",
						compact: c
					}))
				})
			}),
			trailing: e.amount && /* @__PURE__ */ Y("span", {
				"data-pc-ui": "",
				"data-pc-item-amount": !0,
				children: e.pricing ? /* @__PURE__ */ Y(Fb, { price: e.pricing }) : /* @__PURE__ */ Y("bdi", {
					"data-pc-ui": "",
					children: e.amount.display
				})
			})
		})
	});
}
// src/context/paymentFormObserver.tsx
var zb = (e) => ({
	...e,
	paymentType: { ...e.paymentType },
	values: { ...e.values },
	fields: Object.fromEntries(Object.entries(e.fields).map(([e, t]) => [e, { ...t }])),
	hostedFields: e.hostedFields ? { ...e.hostedFields } : null
}), Bb = (e) => e.status === "active" ? {
	status: "active",
	state: zb(e.state)
} : {
	status: "inactive",
	reason: "submitted",
	state: null
}, Vb = () => void 0, Hb = Ni({
	hasPendingInitialSurface: !1,
	revealInitialSurface: Vb,
	setSurfacePending: Vb,
	cancelSubmission: Vb,
	clearActive: Vb,
	completePendingSubmission: Vb,
	isSubscribed: !1,
	markSubmissionStarted: Vb,
	publishActive: Vb,
	publishInactive: Vb
});
function Ub({ children: e, debug: t, onPaymentFormChanged: n }) {
	let [r, i] = J(() => ({
		pending: /* @__PURE__ */ new Set(),
		ready: !1
	})), a = W((e, t) => {
		i((n) => {
			if (n.ready || n.pending.has(e) === t) return n;
			let r = new Set(n.pending);
			return t ? r.add(e) : r.delete(e), {
				pending: r,
				ready: !1
			};
		});
	}, []), o = W(() => {
		i((e) => e.ready || e.pending.size > 0 ? e : {
			...e,
			ready: !0
		});
	}, []), s = !!n, c = q(n), l = q(t), u = q(null), d = q(null), f = q(null), p = q(null);
	Hi(() => {
		c.current = n, l.current = t, s || (d.current = null);
	}, [
		t,
		s,
		n
	]);
	let m = W((e) => {
		let t = c.current;
		t && d.current !== e.signature && (d.current = e.signature, Nl({
			callback: t,
			callbackName: "onPaymentFormChanged",
			debug: l.current,
			payload: Bb(e.event)
		}));
	}, []), h = W((e) => {
		let t = {
			status: "inactive",
			reason: "submitted",
			state: null
		};
		return {
			event: t,
			signature: JSON.stringify(t),
			sourceId: e
		};
	}, []), g = W(() => {
		let e = f.current;
		if (!e) return;
		f.current = null, p.current = e;
		let t = h(e);
		u.current = t, m(t);
	}, [h, m]), _ = W((e, t) => {
		if (p.current === e) return;
		p.current = null, f.current && f.current !== e && g();
		let n = {
			status: "active",
			state: zb(t)
		}, r = {
			event: n,
			signature: JSON.stringify(n),
			sourceId: e
		};
		u.current = r, m(r);
	}, [g, m]), v = W((e) => {
		let t = f.current, n = u.current;
		if (t !== e && n?.event.status === "active" && n.sourceId !== e) return;
		t === e && (f.current = null), p.current = e;
		let r = h(e);
		u.current = r, m(r);
	}, [h, m]), y = W((e) => {
		f.current = e;
	}, []), b = W((e) => {
		f.current === e && (f.current = null);
	}, []), x = W((e) => {
		let t = u.current;
		t?.event.status === "active" && t.sourceId === e && (u.current = null), p.current === e && (p.current = null);
	}, []), S = K(() => ({
		hasPendingInitialSurface: !r.ready && r.pending.size > 0,
		revealInitialSurface: o,
		setSurfacePending: a,
		cancelSubmission: b,
		clearActive: x,
		completePendingSubmission: g,
		isSubscribed: s,
		markSubmissionStarted: y,
		publishActive: _,
		publishInactive: v
	}), [
		r,
		o,
		a,
		b,
		x,
		g,
		s,
		y,
		_,
		v
	]);
	return /* @__PURE__ */ Y(Hb.Provider, {
		value: S,
		children: e
	});
}
var Wb = () => G(Hb);
function Gb({ sourceId: e, state: t, resolveState: n }) {
	let { clearActive: r, isSubscribed: i, publishActive: a } = Wb(), o = n?.map, s = n?.values, c = q(null);
	return zi(() => {
		if (i && t) {
			let n = JSON.stringify([t, s]);
			if (c.current?.sourceId === e && c.current.signature === n && c.current.map === o) return;
			let r = o && s ? o(t, s) : t;
			r && (c.current = {
				sourceId: e,
				signature: n,
				map: o
			}, a(e, r));
		} else c.current = null;
	}, [
		i,
		a,
		e,
		t,
		o,
		s
	]), zi(() => {
		if (i) return () => {
			c.current = null, r(e);
		};
	}, [
		r,
		i,
		e
	]), null;
}
// src/components/ContentActions.tsx
function Kb({ action: e, onRestart: t, alignment: n }) {
	let r = {
		start: "text-start",
		centre: "text-center",
		end: "text-end"
	}[n ?? "centre"], i = {
		start: "justify-start text-start",
		centre: "justify-center text-center",
		end: "justify-end text-end"
	}[n ?? "centre"];
	return e.type === o.TEXT && !e.action && (e.chrome !== void 0 || e.appearance !== void 0 || e.size !== void 0) ? /* @__PURE__ */ Y(gn, {
		variant: e.themeVariant,
		appearance: e.appearance,
		size: e.size,
		chrome: e.chrome,
		children: /* @__PURE__ */ Y(hn, { children: /* @__PURE__ */ Y("span", {
			"data-pc-ui": "",
			className: V("block break-words font-medium", r),
			children: e.label
		}) })
	}) : e.type === o.TEXT ? e.action && e.action !== "restart" ? /* @__PURE__ */ Y("a", {
		"data-pc-ui": "",
		href: e.action.href,
		target: e.action.target,
		rel: e.action.rel,
		referrerPolicy: e.action.referrerPolicy,
		download: e.action.download,
		className: V("inline-flex min-h-10 w-full items-center break-words px-2 text-sm font-medium text-[var(--pc-color-foreground-muted)] underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2", i),
		children: e.label
	}) : /* @__PURE__ */ Y("span", {
		"data-pc-ui": "",
		className: V("inline-flex min-h-10 w-full items-center break-words px-2 text-sm font-medium text-[var(--pc-color-foreground-muted)]", i),
		children: e.label
	}) : e.action && e.action !== "restart" ? /* @__PURE__ */ Y(Cb, {
		href: e.action.href,
		target: e.action.target,
		rel: e.action.rel,
		referrerPolicy: e.action.referrerPolicy,
		download: e.action.download,
		label: e.label,
		variant: e.themeVariant,
		appearance: e.appearance,
		chrome: e.chrome,
		size: e.size ?? "xl",
		fullWidth: !0,
		alignment: n
	}) : /* @__PURE__ */ Y(br, {
		label: e.label,
		variant: e.themeVariant,
		appearance: e.appearance ?? "solid",
		size: e.size ?? "xl",
		fullWidth: !0,
		chrome: e.chrome,
		alignment: n,
		onClick: t,
		disabled: !t,
		className: "w-full whitespace-normal break-words leading-tight [overflow-wrap:anywhere]"
	});
}
function qb({ actions: e, onRestart: t, legacySummaryHooks: n = !1, localisations: r = {}, alignments: i = {} }) {
	let a = f_();
	return /* @__PURE__ */ Y("div", {
		"data-pc-ui": "",
		"data-pc-content-actions": !0,
		"data-layout": e.layout,
		className: V("grid w-full", e.layout === "stack" ? "grid-cols-1 gap-[var(--pc-resolved-space-stack-gap,0.75rem)]" : Jt),
		style: e.layout === "row" ? { gridTemplateColumns: `repeat(${String(e.items.length)}, minmax(0, 1fr))` } : void 0,
		children: e.items.map((e) => /* @__PURE__ */ Y("div", {
			"data-pc-ui": "",
			"data-summary-action-id": n ? e.id : void 0,
			"data-pc-action": e.contentId ?? e.id,
			lang: r[e.id]?.locale,
			dir: r[e.id]?.direction,
			"data-slot": n ? "summary-action" : void 0,
			className: V("flex min-w-0", i[e.id] === "start" && "justify-start", i[e.id] === "end" && "justify-end", (!i[e.id] || i[e.id] === "centre") && "justify-center", n && a.className("summary-action", { slug: e.id })),
			children: /* @__PURE__ */ Y(Kb, {
				action: e,
				onRestart: t,
				alignment: i[e.id]
			})
		}, e.id))
	});
}
// src/components/ContentMessage.tsx
function Jb({ content: e, appearance: t, variant: n, inheritTheme: r, inheritForeground: i, size: a, chrome: o, className: s, embedded: c = !1 }) {
	let l = !c && o && t !== "plain", u = t === "plain", d = /* @__PURE__ */ Y(Gt, {
		autolinkLiterals: !1,
		content: e,
		className: V(!c && (a ? "[&_:is(p,li)]:[font-size:inherit] [&_:is(p,li)]:[line-height:inherit]" : "[&_:is(p,li)]:text-[length:var(--pc-font-payment-notification-size,0.875rem)] [&_:is(p,li)]:leading-[var(--pc-font-payment-notification-line-height,1.25rem)]"), (l || i) && "[&_:is(p,li)]:text-inherit")
	});
	return l ? /* @__PURE__ */ Y(jn, {
		notification: { variant: r ? void 0 : n },
		appearance: t,
		size: a ?? "md",
		body: d,
		className: s
	}) : /* @__PURE__ */ Y(gn, {
		as: "div",
		size: a ?? "sm",
		variant: n,
		inheritTheme: r,
		appearance: u ? "ghost" : t,
		chrome: o,
		spacing: c || u ? "flush" : void 0,
		className: V(c && "rounded-none border-x-0", s),
		children: /* @__PURE__ */ Y(hn, {
			className: !c && u ? "pc-notification-inset" : void 0,
			children: d
		})
	});
}
// src/components/ContentRegions.tsx
var Yb = (e, t) => e.layout === "list" ? {
	...t,
	appearance: t.appearance === e.appearance ? void 0 : t.appearance,
	themeVariant: t.themeVariant === e.themeVariant ? void 0 : t.themeVariant
} : t, Xb = {
	info: "info",
	warning: "warning",
	positive: "success",
	negative: "danger"
};
function Zb({ placement: e, purchase: t, layout: n = "screen", phase: r, screen: a, onRestart: o, collectionMember: s = !1 }) {
	let c = f_(), { method: l } = G(wp), { translateKey: u } = Pp(), { hasPendingInitialSurface: d } = Wb(), f = t.configuredMessages.map((e) => ({
		message: e,
		style: S(e.presentation)
	})).filter(({ message: t, style: n }) => (n.placement ?? ("legacyPlacement" in t ? t.legacyPlacement : void 0) ?? "top") === e), p = t.itemOptions, h = e === (p.placement ?? "top") ? t.items : [], g = r === "preview" && jf.includes(a) && l === i.PAYIN && n !== "member" && Object.keys(p).length === 0 && h.length > 0 && h.every((e) => e.source?.kind === "bonus") ? u("bonus.awards.preview") : void 0, _ = t.configuredActions.map((e) => ({
		action: e,
		style: S(e.presentation)
	})).filter(({ style: t }) => n === "member" || (t.placement ?? "bottom") === e), v = qf(_.map((e) => e.action), t.actionLayout, a), y = e === "top" ? t.purchaseError : void 0;
	return a === "loading" || d || !f.length && !h.length && !v && !y ? null : /* @__PURE__ */ X("div", {
		"data-pc-ui": "",
		"data-pc-region": n === "member" ? void 0 : e,
		className: V("pc-geometry wrap-anywhere flex min-w-0 flex-col", $t, n === "screen" && (e === "top" ? "mbe-[var(--pc-resolved-space-stack-gap-spacious,1.25rem)]" : "mbs-[var(--pc-resolved-space-stack-gap-spacious,1.25rem)]")),
		children: [
			y && /* @__PURE__ */ Y("p", {
				"data-pc-ui": "",
				role: "status",
				"data-pc-purchase-error": !0,
				className: "text-sm text-[var(--pc-resolved-theme-foreground)]",
				children: y.value
			}),
			f.map(({ message: t, style: n }) => /* @__PURE__ */ Y("div", {
				"data-pc-ui": "",
				"data-pc-message": t.id,
				"data-pc-message-scope": t.scope,
				lang: t.localisation.locale,
				dir: t.localisation.direction,
				"aria-live": t.announcement,
				children: /* @__PURE__ */ Y(Jb, {
					embedded: s,
					inheritTheme: s && n.themeVariant === void 0 && !t.tone,
					inheritForeground: !!(n.size || t.tone),
					content: t.text.value,
					size: n.size,
					variant: n.themeVariant ?? (t.tone ? Xb[t.tone] : "neutral"),
					appearance: n.appearance,
					chrome: n.appearance === void 0 ? !!t.tone : n.appearance !== "plain",
					className: V(n.alignment === "start" && "text-start", n.alignment === "end" && "text-end", (n.alignment === "centre" || !n.alignment && e === "bottom") && "text-center")
				})
			}, `${t.scope}:${t.id}`)),
			h.length > 0 && /* @__PURE__ */ Y(Zt, {
				phase: r,
				embedded: s,
				layout: p.layout === "list" ? "stack" : p.layout,
				appearance: p.appearance,
				size: p.size,
				alignment: p.alignment,
				variant: p.themeVariant,
				preview: g ? {
					label: g,
					awards: h.map((e) => ({
						key: m(e),
						id: e.id,
						bonusCode: e.source?.kind === "bonus" ? e.source.bonusCode : void 0,
						text: ae(e, "preview", e.localisation.direction),
						localisation: e.localisation
					}))
				} : void 0,
				rootAttributes: r === "result" && h.some((e) => e.source?.kind === "bonus") ? {
					...c.attrs("bonus-summary-awards"),
					id: c.id("bonus-summary-awards"),
					"data-testid": "cashier-bonus-summary-awards"
				} : void 0,
				children: !g && h.map((e) => /* @__PURE__ */ Y(Pn, {
					"data-pc-award": e.id,
					"data-pc-award-source": e.source?.kind ?? "checkout",
					"data-pc-bonus-code": e.source?.kind === "bonus" ? e.source.bonusCode : void 0,
					...r === "result" && e.source?.kind === "bonus" ? c.attrs("bonus-summary-award", { slug: e.id }) : {},
					className: V("m-0 max-w-full break-words font-medium leading-snug", r === "result" && e.source?.kind === "bonus" && c.className("bonus-summary-award", { slug: e.id })),
					lang: e.localisation.locale,
					dir: e.localisation.direction,
					children: /* @__PURE__ */ Y("bdi", {
						"data-pc-ui": "",
						children: ae(e, r, e.localisation.direction)
					})
				}, m(e)))
			}),
			v && /* @__PURE__ */ Y(qb, {
				actions: v,
				onRestart: o,
				localisations: Object.fromEntries(_.map(({ action: e }) => [e.identity, e.localisation])),
				alignments: Object.fromEntries(_.map(({ action: e, style: t }) => [e.identity, t.alignment]))
			})
		]
	});
}
function Qb(e) {
	let { purchase: t, placement: n } = e, { hasPendingInitialSurface: r, revealInitialSurface: i } = Wb();
	if (zi(() => {
		e.screen !== "loading" && !r && i();
	}, [
		e.screen,
		r,
		i
	]), e.screen === "loading" || r) return null;
	if (t.elements === void 0) return /* @__PURE__ */ Y(Zb, {
		placement: e.placement,
		purchase: e.purchase,
		layout: e.layout,
		phase: e.phase,
		screen: e.screen,
		onRestart: e.onRestart
	});
	let a = t.elements.filter((e) => (e.presentation.placement ?? "top") === n), o = t.items.filter((e) => e.source?.kind === "bonus"), s = {
		...t,
		configuredMessages: [],
		configuredActions: [],
		items: o
	};
	return !a.length && !o.length && !(n === "top" && t.purchaseError) ? null : /* @__PURE__ */ X("div", {
		"data-pc-ui": "",
		"data-pc-region": n,
		"data-payment-summary-stack": n === "summary" ? "" : void 0,
		className: V("pc-geometry wrap-anywhere flex min-w-0 flex-col", n !== "summary" && "gap-[var(--pc-resolved-space-stack-gap,1rem)]", n !== "summary" && (e.layout ?? "screen") === "screen" && (n === "top" ? "mbe-[var(--pc-resolved-space-stack-gap,0.75rem)]" : "mbs-[var(--pc-resolved-space-stack-gap,0.75rem)]")),
		children: [/* @__PURE__ */ Y(Zb, {
			placement: e.placement,
			layout: "member",
			phase: e.phase,
			screen: e.screen,
			onRestart: e.onRestart,
			purchase: s
		}), a.map((r) => /* @__PURE__ */ Y(gn, {
			as: "div",
			inheritTheme: r.presentation.themeVariant === void 0,
			variant: r.presentation.themeVariant,
			appearance: r.presentation.appearance === "plain" ? "ghost" : r.presentation.appearance,
			chrome: r.presentation.layout === "list" && r.presentation.appearance !== void 0 && r.presentation.appearance !== "plain",
			size: r.presentation.size,
			spacing: "flush",
			"data-pc-element": r.id,
			"data-layout": r.presentation.layout ?? "stack",
			className: V("grid min-w-0", r.presentation.layout === "row" && "gap-[var(--pc-resolved-space-inline-gap,0.5rem)]", r.presentation.layout !== "row" && r.presentation.layout !== "list" && "gap-[var(--pc-resolved-space-stack-gap-compact,0.5rem)]", n === "summary" && "rounded-none", r.presentation.layout === "list" && n !== "summary" && ["gap-0 @md:gap-[var(--pc-resolved-space-stack-gap-compact,0.5rem)]", "[&_[role=listitem]+[role=listitem]]:border-t [&_[role=listitem]+[role=listitem]]:border-[var(--pc-color-payment-summary-divider,var(--pc-color-border))]"], r.presentation.layout !== "row" && "grid-cols-1"),
			style: r.presentation.layout === "row" ? { gridTemplateColumns: `repeat(${String(r.items.length)}, minmax(0, 1fr))` } : void 0,
			children: /* @__PURE__ */ Y("div", {
				"data-pc-ui": "",
				"data-payment-summary-stack": n === "summary" && r.presentation.layout === "list" ? "" : void 0,
				role: r.presentation.layout === "list" ? "list" : void 0,
				className: n === "summary" && r.presentation.layout === "list" ? "flex flex-col" : "contents",
				children: r.items.map((i) => /* @__PURE__ */ Y("div", {
					"data-pc-ui": "",
					role: r.presentation.layout === "list" ? "listitem" : void 0,
					children: i.kind === "item" ? /* @__PURE__ */ Y(Rb, {
						embedded: r.presentation.layout === "list",
						flush: n === "summary" && r.presentation.layout === "list",
						item: i,
						presentation: Yb(r.presentation, i.presentation)
					}) : /* @__PURE__ */ Y(Zb, {
						collectionMember: r.presentation.layout === "list",
						phase: e.phase,
						screen: e.screen,
						onRestart: e.onRestart,
						layout: "member",
						placement: "top",
						purchase: {
							...t,
							purchaseError: void 0,
							elements: void 0,
							configuredMessages: i.kind === "text" ? [i] : [],
							configuredActions: i.kind === "action" ? [i] : [],
							actionLayout: "stack",
							itemOptions: i.kind === "award" ? Yb(r.presentation, i.presentation) : {},
							items: i.kind === "award" ? [i] : []
						}
					})
				}, `${i.kind}:${i.id}`))
			})
		}, `${r.scope}:${r.id}`))]
	});
}
var $b = Ni({
	content: null,
	hasContent: !1
}), ex = Ni({
	presentation: void 0,
	report: () => void 0,
	isScreenQuarantined: () => !1,
	quarantineScreen: () => void 0
}), tx = Ni(!1), nx = Ni(void 0);
function rx({ children: e, locale: t }) {
	let n = K(() => _(t), [t]);
	return /* @__PURE__ */ Y(nx.Provider, {
		value: n,
		children: e
	});
}
var ix = Ni(void 0), ax = (e, t) => {
	let n = e.ownerDocument.activeElement;
	for (let r of Array.from(e.children)) r instanceof HTMLElement && r.dataset.pcPresentationScope !== "screen" && (t.has(r) || t.set(r, {
		ariaHidden: r.getAttribute("aria-hidden"),
		inert: r.getAttribute("inert"),
		visibility: r.style.visibility
	}), n instanceof HTMLElement && r.contains(n) && n.blur(), r.setAttribute("aria-hidden", "true"), r.setAttribute("inert", ""), r.style.visibility = "hidden");
	e.dataset.pcPresentationScreenActive = "true";
}, ox = (e, t) => {
	delete e.dataset.pcPresentationScreenActive;
	for (let [e, n] of t) n.ariaHidden === null ? e.removeAttribute("aria-hidden") : e.setAttribute("aria-hidden", n.ariaHidden), n.inert === null ? e.removeAttribute("inert") : e.setAttribute("inert", n.inert), e.style.visibility = n.visibility;
};
function sx({ children: e, rootNode: t }) {
	let n = q(/* @__PURE__ */ new Set()), [r, i] = J(() => /* @__PURE__ */ new Set()), a = W(() => {
		i(new Set(n.current));
	}, []), o = W((e) => (n.current.has(e) || (n.current.add(e), a()), () => {
		n.current.delete(e) && a();
	}), [a]), s = W((e) => r.has(e), [r]), c = r.size > 0;
	Hi(() => {
		if (!c || !t) return;
		let e = /* @__PURE__ */ new Map(), n = () => {
			ax(t, e);
		};
		n();
		let r = typeof MutationObserver > "u" ? void 0 : new MutationObserver(n);
		return r?.observe(t, { childList: !0 }), () => {
			r?.disconnect(), ox(t, e);
		};
	}, [c, t]);
	let l = K(() => ({
		active: c,
		rootNode: t,
		claim: o,
		isClaimed: s
	}), [
		o,
		c,
		s,
		t
	]);
	return /* @__PURE__ */ Y(ix.Provider, {
		value: l,
		children: e
	});
}
var cx = Ni(!1), lx = new Set(ge), ux = new Set(ge), dx = new Set(T), fx = /* @__PURE__ */ new Set([
	"elements",
	"screens",
	"slots",
	"options",
	"onError"
]), px = /* @__PURE__ */ new WeakMap(), mx = 0, hx = (e) => {
	let t = px.get(e);
	if (t !== void 0) return t;
	let n = ++mx;
	return px.set(e, n), n;
}, gx = (e, t) => {
	let n = e?.screens?.[t];
	return n ? {
		override: typeof n == "function" ? n : n.component,
		scope: typeof n == "function" ? "content" : n.scope ?? "content"
	} : null;
};
function _x(e) {
	if (!e || typeof e != "object" || Object.isFrozen(e)) return e;
	if (Array.isArray(e)) return e.forEach(_x), Object.freeze(e);
	let t = Object.getPrototypeOf(e);
	return t !== Object.prototype && t !== null ? e : (Object.values(e).forEach(_x), Object.freeze(e));
}
var vx = (e, t) => {
	try {
		e?.(yx(t));
	} catch {}
}, yx = (e) => {
	let t = e.surface.kind === "screen" ? Object.freeze({
		kind: "screen",
		id: e.surface.id,
		scope: e.surface.scope
	}) : Object.freeze({
		kind: "slot",
		id: e.surface.id
	});
	return Object.freeze({
		code: e.code,
		phase: e.phase,
		recoverable: e.recoverable,
		surface: t
	});
}, bx = (e) => typeof e == "object" && !!e && !Array.isArray(e), xx = {
	kind: "screen",
	id: "error",
	scope: "content"
}, Sx = (e) => {
	if (e === void 0) return { invalidSurfaces: [] };
	if (!bx(e)) return { invalidSurfaces: [xx] };
	if (Object.keys(e).some((e) => !fx.has(e))) return {
		presentation: typeof e.onError == "function" ? { onError: e.onError } : void 0,
		invalidSurfaces: [xx]
	};
	let t = [], n = !1, r = {}, i = e.screens;
	if (i !== void 0 && !bx(i)) n = !0, t.push(xx);
	else if (i) {
		for (let e of Object.keys(i)) ux.has(e) || (n = !0, t.push(xx));
		for (let e of ge) {
			let a = i[e];
			a !== void 0 && (typeof a == "function" || lx.has(e) && bx(a) && typeof a.component == "function" && (a.scope === void 0 || a.scope === "content" || a.scope === "screen") ? r[e] = a : (n = !0, t.push({
				kind: "screen",
				id: e,
				scope: "content"
			})));
		}
	}
	let a = {}, o = e.slots;
	if (o !== void 0 && !bx(o)) n = !0, t.push(xx);
	else if (o) {
		for (let e of Object.keys(o)) dx.has(e) || (n = !0, t.push(xx));
		for (let e of T) {
			let r = o[e];
			r !== void 0 && (typeof r == "function" ? a[e] = r : (n = !0, t.push({
				kind: "slot",
				id: e
			})));
		}
	}
	let s = e.options, c = s;
	c !== void 0 && !bx(c) ? (n = !0, s = void 0, t.push(xx)) : c !== void 0 && !p(c) ? (n = !0, s = bx(c.summary) ? { summary: c.summary } : void 0, t.push(xx)) : c?.summary !== void 0 && !bx(c.summary) && (n = !0, s = void 0, t.push({
		kind: "screen",
		id: "summary",
		scope: "content"
	}));
	let l = e.onError;
	return l !== void 0 && typeof l != "function" && (n = !0, l = void 0, t.push(xx)), {
		presentation: n ? {
			screens: Object.keys(r).length > 0 ? r : void 0,
			slots: Object.keys(a).length > 0 ? a : void 0,
			elements: e.elements,
			options: s,
			onError: l
		} : e,
		invalidSurfaces: t
	};
};
function Cx({ children: e, presentation: t }) {
	let n = K(() => Sx(t), [t]), r = n.presentation, i = q(void 0), [a, o] = J(() => ({
		presentation: r,
		registrations: []
	})), s = W((e, n, r) => {
		vx(t?.onError, {
			code: r,
			phase: n,
			recoverable: !0,
			surface: e
		});
	}, [t?.onError]);
	zi(() => {
		n.invalidSurfaces.length === 0 ? i.current = void 0 : i.current !== t && (i.current = t, n.invalidSurfaces.forEach((e) => {
			s(e, "validation", "invalid-presentation");
		}));
	}, [
		t,
		s,
		n
	]), a.presentation !== r && o({
		presentation: r,
		registrations: a.registrations.filter((e) => {
			let t = gx(r, e.id);
			return !!(t && t.override === e.override && t.scope === e.scope);
		})
	});
	let c = W((e, t, n) => a.registrations.some((r) => r.id === e && r.scope === t && r.override === n), [a.registrations]), l = W((e, t, n) => {
		o((i) => i.registrations.some((r) => r.id === e && r.scope === t && r.override === n) ? i : {
			presentation: r,
			registrations: [...i.registrations, {
				id: e,
				scope: t,
				override: n
			}]
		});
	}, [r]), u = K(() => ({
		presentation: r,
		report: s,
		isScreenQuarantined: c,
		quarantineScreen: l
	}), [
		r,
		c,
		l,
		s
	]);
	return /* @__PURE__ */ Y(ex.Provider, {
		value: u,
		children: e
	});
}
var wx = class extends ki {
	state = { failed: !1 };
	static getDerivedStateFromError() {
		return { failed: !0 };
	}
	componentDidCatch(e, t) {
		this.props.onError(e);
	}
	componentDidUpdate(e) {
		this.state.failed && e.resetKey !== this.props.resetKey && this.setState({ failed: !1 });
	}
	render() {
		return this.state.failed ? this.props.fallback : this.props.children;
	}
}, Tx = class extends Error {
	phase;
	code;
	constructor(e, t) {
		super("Cashier presentation override failed."), this.name = "CashierPresentationRuntimeFailure", this.phase = e, this.code = t;
	}
}, Ex = (e) => e instanceof Tx ? {
	phase: e.phase,
	code: e.code
} : {
	phase: "render",
	code: "override-failed"
}, Dx = (e) => {
	let t = [], n = (e) => {
		if (typeof e == "string" || typeof e == "number") {
			let n = String(e).trim();
			n.length > 0 && t.push(n);
		} else Array.isArray(e) ? e.forEach(n) : Fi(e) && n(e.props.children);
	};
	return n(e), t.length > 0 ? t.join(" ") : void 0;
}, Ox = () => {
	let e = G(nx), { locale: t } = G(wp), n = K(() => _(t), [t]);
	return e ?? n;
};
function kx({ actions: e, children: t, id: n, model: r }) {
	let i = G(cx), { presentation: a, report: o } = G(ex), s = Ox(), c = a?.slots?.[n];
	if (i || !c) return t;
	let l = _x(r), u = Object.freeze(e), d = {
		kind: "slot",
		id: n
	};
	return /* @__PURE__ */ Y(wx, {
		fallback: t,
		resetKey: c,
		onError: (e) => {
			let t = Ex(e);
			o(d, t.phase, t.code);
		},
		children: /* @__PURE__ */ Y(c, {
			model: l,
			actions: u,
			localisation: s
		})
	});
}
var Ax = (e) => {
	let [t, n] = J(null), r = q(null), i = q(e), a = e != null;
	return i.current = e, {
		ProtectedSurface: K(() => {
			if (a) return function() {
				let e = q(Symbol("cashier-protected-surface")), t = W((t) => {
					let i = e.current;
					t ? r.current && r.current !== i || (r.current = i, n(t)) : r.current === i && (r.current = null, n(null));
				}, []);
				return Hi(() => () => {
					r.current === e.current && (r.current = null, n(null));
				}, []), /* @__PURE__ */ Y("div", {
					"data-pc-ui": "",
					ref: t,
					"data-pc-protected-surface": "true",
					className: "contents"
				});
			};
		}, [a]),
		claimed: t !== null,
		portal: t ? Ki(/* @__PURE__ */ Y(cx.Provider, {
			value: !0,
			children: i.current
		}), t) : null
	};
};
function jx({ onRetry: e, onUseStandard: t }) {
	let { translateKey: n } = Pp(), r = q(null);
	return Hi(() => {
		r.current?.focus();
	}, []), /* @__PURE__ */ X("div", {
		"data-pc-ui": "",
		role: "alert",
		"data-testid": "cashier-presentation-screen-rescue",
		className: "flex min-h-full w-full flex-1 flex-col items-center justify-center gap-4 p-6 text-center",
		children: [/* @__PURE__ */ Y("h2", {
			"data-pc-ui": "",
			ref: r,
			tabIndex: -1,
			"data-pc-heading": "main",
			children: n("error.screen_override_failed")
		}), /* @__PURE__ */ X("div", {
			"data-pc-ui": "",
			className: "flex w-full max-w-sm flex-col gap-2 @sm:flex-row",
			children: [/* @__PURE__ */ Y("button", {
				"data-pc-ui": "",
				type: "button",
				className: "pc-ui__button min-h-12 flex-1 rounded-[var(--pc-radius-3xl)] bg-[var(--pc-color-surface-strong)] px-4 py-2 text-[var(--pc-resolved-theme-foreground)]",
				onClick: e,
				children: n("cta.retry")
			}), /* @__PURE__ */ Y("button", {
				"data-pc-ui": "",
				type: "button",
				className: "pc-ui__button min-h-12 flex-1 rounded-[var(--pc-radius-3xl)] bg-[var(--pc-resolved-theme-muted-background)] px-4 py-2 text-[var(--pc-resolved-theme-foreground)]",
				onClick: t,
				children: n("cta.use_standard_screen")
			})]
		})]
	});
}
var Mx = "[autofocus],input:not([disabled]),select:not([disabled]),textarea:not([disabled]),button:not([disabled]),a[href],[tabindex]:not([tabindex=\"-1\"])";
function Nx({ children: e }) {
	let t = q(null);
	return zi(() => {
		let e = t.current;
		if (!e) return;
		let n = !1;
		return queueMicrotask(() => {
			if (n) return;
			let t = e.querySelector(Mx);
			t && !t.closest("[inert], [aria-hidden=\"true\"]") ? t.focus() : e.focus();
		}), () => {
			n = !0;
		};
	}, []), /* @__PURE__ */ Y("div", {
		"data-pc-ui": "",
		ref: t,
		tabIndex: -1,
		"data-pc-presentation-standard-focus": "true",
		className: "contents",
		children: e
	});
}
function Px({ children: e, owner: t }) {
	let n = G(ix), r = n?.claim, i = n?.rootNode;
	return Hi(() => {
		if (r && i) return r(t);
	}, [
		r,
		t,
		i
	]), n ? n.rootNode ? Ki(/* @__PURE__ */ Y("div", {
		"data-pc-ui": "",
		"data-pc-presentation-scope": "screen",
		className: "pc-cashier__theme-host absolute inset-0 z-70 flex min-h-0 w-full flex-1 flex-col overflow-y-auto scroll-fade-y bg-[var(--pc-resolved-theme-surface)] [&>*]:w-full [&>*]:shrink-0 [&>[data-pc-presentation-renderer]>*]:w-full [&>[data-pc-presentation-renderer]>*]:shrink-0",
		children: e
	}), n.rootNode) : null : e;
}
function Fx({ actions: e, children: t, id: n, model: r, localisation: i, override: a, protectedSurface: o, renderFrame: s, renderStandardFrame: c, screenCanvasOwner: l, scope: u }) {
	let d = G(ix), { isScreenQuarantined: f, quarantineScreen: p, report: m } = G(ex), [h, g] = J(0), [_, v] = J(!1), y = _x(r), b = Object.freeze(e), x = hx(a);
	if (_ || f(n, u, a)) return u === "screen" && d?.isClaimed(l) ? null : c(/* @__PURE__ */ Y(Nx, { children: t }));
	let S = {
		kind: "screen",
		id: n,
		scope: u
	}, C = /* @__PURE__ */ X(Wi, { children: [/* @__PURE__ */ Y(wx, {
		fallback: /* @__PURE__ */ Y(jx, {
			onRetry: () => {
				g((e) => e + 1);
			},
			onUseStandard: () => {
				v(!0), p(n, u, a);
			}
		}),
		resetKey: `${String(h)}:${String(x)}`,
		onError: (e) => {
			let t = Ex(e);
			m(S, t.phase, t.code);
		},
		children: /* @__PURE__ */ Y(cx.Provider, {
			value: !0,
			children: /* @__PURE__ */ Y(a, {
				model: y,
				actions: b,
				localisation: i,
				ProtectedSurface: o.ProtectedSurface
			})
		})
	}), o.portal] });
	return u === "screen" ? /* @__PURE__ */ Y(Px, {
		owner: l,
		children: C
	}) : s(C);
}
function Ix({ actions: e, children: t, deferPresentationUpdates: n = !1, frame: r, id: i, model: a, overrideEnabled: o = !0, protectedContent: s, paymentStatus: c, paymentId: l, authoritativeAmount: u, authoritativeCurrency: d, additionalAwards: f, bonusPreviewOwned: p }) {
	let { presentation: m } = G(ex), h = G(ix), g = G(tx), _ = Ox(), v = q(Symbol("cashier-presentation-screen")), y = Ax(s), b = Pb(i, {
		paymentStatus: c,
		paymentId: l,
		authoritativeAmount: u,
		authoritativeCurrency: d,
		previewAmount: "amount" in a ? a.amount.value : void 0,
		additionalAwards: f,
		bonusPreviewOwned: p
	}), x = i === "summary" && "restart" in e && typeof e.restart == "function" ? () => {
		e.restart();
	} : void 0, S = r ?? ((e) => e), C = G($b), w = g ? C : {
		orderPricing: b.orderPricing,
		selectedOffer: i === "summary" ? b.selectedOffer : void 0,
		hasContent: !!b.elements?.some((e) => e.presentation.placement === "summary" && e.items.length),
		content: /* @__PURE__ */ Y(Qb, {
			placement: "summary",
			purchase: b,
			phase: i === "summary" ? "result" : "preview",
			screen: i,
			onRestart: x,
			layout: "member"
		})
	}, T = i === "processing" && !o, E = {
		hasSummaryContent: w.hasContent,
		top: g || T ? null : /* @__PURE__ */ Y(Qb, {
			placement: "top",
			purchase: b,
			phase: i === "summary" ? "result" : "preview",
			screen: i,
			onRestart: x
		}),
		bottom: g || T ? null : /* @__PURE__ */ Y(Qb, {
			placement: "bottom",
			purchase: b,
			phase: i === "summary" ? "result" : "preview",
			screen: i,
			onRestart: x
		})
	}, D = (e) => S(/* @__PURE__ */ X(Wi, { children: [
		E.top,
		e,
		E.bottom
	] })), O = typeof t == "function" ? t({
		hasSummaryContent: w.hasContent,
		top: g ? null : /* @__PURE__ */ Y(Qb, {
			placement: "top",
			purchase: b,
			phase: i === "summary" ? "result" : "preview",
			screen: i,
			onRestart: x,
			layout: "paymentStack"
		}),
		bottom: g ? null : /* @__PURE__ */ Y(Qb, {
			placement: "bottom",
			purchase: b,
			phase: i === "summary" ? "result" : "preview",
			screen: i,
			onRestart: x,
			layout: "paymentStack"
		}),
		hasContent: !g && !!(b.elements?.length || b.items.length || b.configuredMessages.length || b.configuredActions.length || b.purchaseError)
	}) : t, k = typeof t == "function" ? S : D, A = K(() => !b.elements?.length && !b.configuredMessages.length && !b.configuredActions.length && !b.items.length && !b.purchaseError && !b.issues.length ? a : {
		...a,
		elements: b.elements ?? F({
			messages: b.configuredMessages,
			actions: b.configuredActions,
			items: b.items,
			itemOptions: b.itemOptions,
			actionLayout: b.actionLayout
		}),
		...b.purchaseError ? { purchaseError: b.purchaseError } : {},
		...b.issues.length ? { configurationIssues: b.issues } : {}
	}, [a, b]), j = o ? m?.screens?.[i] : void 0, [M, N] = J(() => ({
		deferred: !1,
		entry: j,
		id: i
	})), P = n && M.id === i && M.entry === void 0 && j !== void 0, I = n && (y.claimed || P);
	(M.id !== i || M.deferred !== I || !I && M.entry !== j) && N({
		deferred: I,
		entry: M.id === i && I ? M.entry : j,
		id: i
	});
	let L = M.id === i && I ? M.entry : j;
	if (!L) return h?.isClaimed(v.current) ? null : /* @__PURE__ */ Y(tx.Provider, {
		value: !0,
		children: /* @__PURE__ */ Y($b.Provider, {
			value: w,
			children: k(O)
		})
	});
	let R = typeof L == "function" ? L : L.component, ee = "content";
	if (typeof L != "function" && lx.has(i) && (ee = L.scope ?? "content"), ee !== "screen" && h?.isClaimed(v.current)) return null;
	let z = hx(R);
	return /* @__PURE__ */ Y(tx.Provider, {
		value: !0,
		children: /* @__PURE__ */ Y($b.Provider, {
			value: w,
			children: /* @__PURE__ */ Y(Fx, {
				id: i,
				model: A,
				actions: e,
				localisation: _,
				override: R,
				protectedSurface: y,
				renderFrame: D,
				renderStandardFrame: k,
				screenCanvasOwner: v.current,
				scope: ee,
				children: O
			}, `${i}:${String(z)}:${ee}`)
		})
	});
}
var Lx = 0, Rx = {
	stale: "error.presentation_intent_stale",
	busy: "error.presentation_intent_busy",
	"invalid-input": "error.presentation_intent_invalid_input",
	"invalid-state": "error.presentation_intent_invalid_state",
	unsupported: "error.presentation_intent_unsupported",
	"protected-surface-not-ready": "error.presentation_intent_protected_surface_not_ready",
	disposed: "error.presentation_intent_disposed"
}, zx = class {
	activation = 0;
	actions = /* @__PURE__ */ new Map();
	disposed = !1;
	inFlight = /* @__PURE__ */ new Set();
	registrations = /* @__PURE__ */ new Map();
	resolveRejectionMessage = (e) => ({
		status: "rejected",
		reason: e,
		message: {
			key: Rx[e],
			value: Rx[e]
		}
	});
	revision;
	constructor(e) {
		this.revision = e;
	}
	activate() {
		this.activation += 1, this.disposed = !1;
	}
	commitRevision(e) {
		this.revision = e;
		let t = `${String(e)}:`;
		for (let e of this.actions.keys()) e.startsWith(t) || this.actions.delete(e);
		for (let e of this.registrations.keys()) e.startsWith(t) || this.registrations.delete(e);
	}
	dispose() {
		this.disposed = !0;
		let e = this.activation;
		queueMicrotask(() => {
			this.disposed && this.activation === e && (this.actions.clear(), this.inFlight.clear(), this.registrations.clear());
		});
	}
	finish(e) {
		this.inFlight.delete(e);
	}
	getAction(e) {
		return this.actions.get(e);
	}
	getRegistration(e) {
		return this.registrations.get(e);
	}
	getRejection(e, t) {
		if (this.disposed) return "disposed";
		if (this.revision !== e || !this.registrations.has(t)) return "stale";
	}
	isInFlight(e) {
		return this.inFlight.has(e);
	}
	register(e, t) {
		this.registrations.set(e, t);
	}
	reject(e) {
		return this.resolveRejectionMessage(e);
	}
	setRejectionMessageResolver(e) {
		this.resolveRejectionMessage = e;
	}
	setAction(e, t) {
		this.actions.set(e, t);
	}
	start(e) {
		this.inFlight.add(e);
	}
}, Bx = (e) => e !== null && (typeof e == "object" || typeof e == "function") && "then" in e && typeof e.then == "function", Vx = () => ({
	status: "accepted",
	intentId: `cashier-intent-${String(++Lx)}`
}), Hx = (e) => {
	let { presentation: t, report: n } = G(ex), { resolveTextKey: r } = Pp(), i = e.kind === "screen" ? t?.screens?.[e.id] : void 0, a = e.kind === "screen" ? i : t?.slots?.[e.id], o = K(() => e.kind === "slot" ? {
		kind: "slot",
		id: e.id
	} : {
		kind: "screen",
		id: e.id,
		scope: i && typeof i != "function" ? i.scope ?? "content" : "content"
	}, [
		i,
		e.id,
		e.kind
	]), s = o.kind === "screen" ? `screen:${o.id}:${o.scope}` : `slot:${o.id}`, [c, l] = J(() => ({
		registration: a,
		surfaceKey: s,
		value: 1
	})), u = c.surfaceKey !== s || c.registration !== a, d = u ? c.value + 1 : c.value;
	u && l({
		registration: a,
		surfaceKey: s,
		value: d
	});
	let [f] = J(() => new zx(d));
	f.setRejectionMessageResolver((e) => ({
		status: "rejected",
		reason: e,
		message: r(Rx[e])
	})), Hi(() => {
		f.commitRevision(d);
	}, [f, d]), Hi(() => (f.activate(), () => {
		f.dispose();
	}), [f]);
	let p = W((e, t, r = {}) => {
		let i = d, a = `${String(i)}:${e}`;
		f.register(a, {
			handler: t,
			options: r,
			report: n,
			surface: o
		});
		let s = f.getAction(a);
		if (s) return s;
		let c = (...e) => {
			let t = f.getRejection(i, a);
			if (t) return f.reject(t);
			let n = f.getRegistration(a);
			if (!n) return f.reject("stale");
			if (n.options.busy || f.isInFlight(a)) return f.reject("busy");
			if (n.options.validate && !n.options.validate(...e)) return f.reject("invalid-input");
			if (n.options.unavailableReason) return f.reject(n.options.unavailableReason);
			try {
				f.start(a);
				let t = n.handler(...e);
				return Bx(t) ? Promise.resolve(t).catch(() => {
					n.report(n.surface, "action", "action-failed");
				}).finally(() => {
					f.finish(a);
				}) : queueMicrotask(() => {
					f.finish(a);
				}), Vx();
			} catch {
				return f.finish(a), n.report(n.surface, "action", "action-failed"), f.reject("invalid-state");
			}
		};
		return f.setAction(a, c), c;
	}, [
		o,
		f,
		n,
		d
	]);
	return K(() => ({
		createAction: p,
		revision: d
	}), [p, d]);
}, Ux = Object.freeze({}), Wx = () => G(ex).presentation?.options, Gx = (e) => !!G(ex).presentation?.screens?.[e], Kx = () => G(ex).report, qx = Ni(null);
function Jx({ children: e, tracker: t }) {
	return /* @__PURE__ */ Y(qx.Provider, {
		value: t,
		children: e
	});
}
var Yx = () => {
	let e = G(qx);
	if (!e) throw Error("Payment lifecycle tracker is unavailable");
	return e;
}, Xx = U.createContext(null);
// ../../node_modules/@tanstack/react-router/dist/esm/useRouter.js
function Zx(e) {
	let t = U.useContext(Xx);
	return t || Qx(e), t;
}
function Qx(e) {
	process.env.NODE_ENV !== "production" && (e?.warn ?? !0) && console.warn("Warning: useRouter must be used inside a <RouterProvider> component!");
}
// ../../node_modules/@tanstack/react-router/dist/esm/useNavigate.js
function $x(e) {
	let t = Zx();
	return U.useCallback((n) => t.navigate({
		...n,
		from: n.from ?? e?.from
	}), [e?.from, t]);
}
// src/context/theme.tsx
var eS = Ni({ portalContainer: null }), tS = eS.Provider, nS = () => G(eS), rS = () => nS().portalContainer?.ownerDocument, iS = (e) => e?.parentElement?.parentElement ?? e?.parentElement ?? e ?? void 0, aS = () => {
	let { portalContainer: e } = nS();
	return iS(e);
}, oS = U.createContext(!1), sS = () => U.useContext(oS);
oS.Provider;
// ../../node_modules/@tanstack/react-query/build/modern/QueryClientProvider.js
var cS = U.createContext(void 0), lS = (e) => {
	let t = U.useContext(cS);
	if (e) return e;
	if (!t) throw Error("No QueryClient set, use QueryClientProvider to set one");
	return t;
}, uS = ({ client: e, children: t }) => (U.useEffect(() => (e.mount(), () => {
	e.unmount();
}), [e]), /* @__PURE__ */ Y(cS.Provider, {
	value: e,
	children: t
}));
// ../../node_modules/@tanstack/react-query/build/modern/QueryErrorResetBoundary.js
function dS() {
	let e = !1;
	return {
		clearReset: () => {
			e = !1;
		},
		reset: () => {
			e = !0;
		},
		isReset: () => e
	};
}
var fS = U.createContext(dS()), pS = () => U.useContext(fS), mS = (e, t, n) => {
	let r = n?.state.status === "error" && typeof e.throwOnError == "function" ? Ts(e.throwOnError, [n.state.error, n]) : e.throwOnError;
	(e.suspense || r) && (t.isReset() || (e.retryOnMount = !1));
}, hS = (e) => {
	U.useEffect(() => {
		e.clearReset();
	}, [e]);
}, gS = ({ result: e, errorResetBoundary: t, throwOnError: n, query: r, suspense: i }) => e.isError && !t.isReset() && !e.isFetching && r && (i && e.data === void 0 || Ts(n, [e.error, r])), _S = (e) => {
	if (e.suspense) {
		let t = 1e3, n = (e) => e === "static" ? e : Math.max(e ?? t, t), r = e.staleTime;
		e.staleTime = typeof r == "function" ? (...e) => n(r(...e)) : n(r), typeof e.gcTime == "number" && (e.gcTime = Math.max(e.gcTime, t));
	}
}, vS = (e, t) => e?.suspense && t.isPending, yS = (e, t, n) => t.fetchOptimistic(e).catch(() => {
	n.clearReset();
});
// ../../node_modules/@tanstack/react-query/build/modern/useQueries.js
function bS({ queries: e, ...t }, n) {
	let r = lS(n), i = sS(), a = pS(), o = t.subscribed !== !1, s = U.useMemo(() => e.map((e) => {
		let t = r.defaultQueryOptions(e);
		return t._optimisticResults = i ? "isRestoring" : o ? "optimistic" : void 0, t;
	}), [
		e,
		r,
		i,
		o
	]);
	s.forEach((e) => {
		_S(e);
		let t = r.getQueryCache().get(e.queryHash);
		mS(e, a, t);
	}), hS(a);
	let [c] = U.useState(() => new nc(r, s, t)), [l, u, d] = c.getOptimisticResult(s, t.combine);
	U.useEffect(() => {
		c.setQueries(s, t);
	}, [
		s,
		t,
		c
	]);
	let f = !i && o;
	U.useSyncExternalStore(U.useCallback((e) => f ? c.subscribe(Fs.batchCalls(e)) : ns, [c, f]), () => c.getCurrentResult(), () => c.getCurrentResult());
	let p = l.some((e, t) => vS(s[t], e)) ? l.flatMap((e, t) => {
		let n = s[t];
		return n && vS(n, e) ? yS(n, new Ks(r, n), a) : [];
	}) : [];
	if (p.length > 0) throw Promise.all(p);
	let m = l.find((e, t) => {
		let n = s[t];
		return n && gS({
			result: e,
			errorResetBoundary: a,
			throwOnError: n.throwOnError,
			query: r.getQueryCache().get(n.queryHash),
			suspense: n.suspense
		});
	});
	if (m) throw m.error;
	return u(d());
}
// ../../node_modules/@tanstack/react-query/build/modern/useBaseQuery.js
function xS(e, t, n) {
	if (process.env.NODE_ENV !== "production" && (typeof e != "object" || Array.isArray(e))) throw Error("Bad argument type. Starting with v5, only the \"Object\" form is allowed when calling query related functions. Please use the error stack to find the culprit call. More info here: https://tanstack.com/query/latest/docs/react/guides/migrating-to-v5#supports-a-single-signature-one-object");
	let r = sS(), i = pS(), a = lS(n), o = a.defaultQueryOptions(e), s = a.getQueryCache().get(o.queryHash);
	process.env.NODE_ENV !== "production" && (o.queryFn || console.error(`[${o.queryHash}]: No queryFn was passed as an option, and no default queryFn was found. The queryFn parameter is only optional when using a default queryFn. More info here: https://tanstack.com/query/latest/docs/framework/react/guides/default-query-function`));
	let c = e.subscribed !== !1;
	o._optimisticResults = r ? "isRestoring" : c ? "optimistic" : void 0, _S(o), mS(o, i, s), hS(i);
	let [l] = U.useState(() => new t(a, o)), u = l.getOptimisticResult(o);
	U.useEffect(() => {
		l.setOptions(o);
	}, [o, l]);
	let d = !r && c;
	if (U.useSyncExternalStore(U.useCallback((e) => {
		let t = d ? l.subscribe(Fs.batchCalls(e)) : ns;
		return l.updateResult(), t;
	}, [l, d]), () => l.getCurrentResult(), () => l.getCurrentResult()), vS(o, u)) throw yS(o, l, i);
	if (gS({
		result: u,
		errorResetBoundary: i,
		throwOnError: o.throwOnError,
		query: s,
		suspense: o.suspense
	})) throw u.error;
	return o.notifyOnChangeProps ? u : l.trackResult(u);
}
// ../../node_modules/@tanstack/react-query/build/modern/useQuery.js
function SS(e, t) {
	return xS(e, Ks, t);
}
// ../../node_modules/@tanstack/react-query/build/modern/queryOptions.js
function CS(e) {
	return e;
}
// ../../node_modules/@tanstack/react-query/build/modern/useMutation.js
function wS(e, t) {
	let n = lS(t), [r] = U.useState(() => new ec(n, e));
	U.useEffect(() => {
		r.setOptions(e);
	}, [r, e]);
	let i = U.useSyncExternalStore(U.useCallback((e) => r.subscribe(Fs.batchCalls(e)), [r]), () => r.getCurrentResult(), () => r.getCurrentResult()), a = U.useCallback((...e) => {
		r.mutate(e[0], e[1]).catch(ns);
	}, [r]);
	if (i.error && Ts(r.options.throwOnError, [i.error])) throw i.error;
	return {
		...i,
		mutate: a,
		mutateAsync: i.mutate
	};
}
// src/hooks/useProviderWindowScope.ts
var TS = () => {
	let e = Ep(), t = Ui(e?.subscribe ?? DS, e?.getBrowserAuthorityId ?? OS, OS), n = Ui(e?.subscribe ?? DS, e?.getBrowserActionId ?? OS, OS), r = e ? JSON.stringify([
		e.instanceId,
		t,
		n
	]) : "legacy";
	return K(() => e ? Ml(r) : {
		...fl,
		instanceId: r
	}, [e, r]);
}, ES = (e) => {
	let t = Ep(), n = Ui(t?.subscribe ?? DS, t?.getBrowserActionId ?? OS, OS), r = Bi().replace(/[^a-zA-Z0-9_-]/g, "");
	return `cashier-${t?.instanceId ?? "legacy"}-${e}-${n ?? r}-${r}`;
}, DS = () => () => void 0, OS = () => void 0, kS = (e) => {
	let t = q(null);
	return Hi(() => {
		let e = new AbortController();
		return t.current = e, () => {
			e.abort(), t.current === e && (t.current = null);
		};
	}, [e]), W(() => t.current?.signal ?? AbortSignal.abort(), []);
}, AS = () => {
	let { closeProviderWindowHandle: e, releaseProviderWindowOwnership: t } = TS(), { returnUrl: n } = G(wp), r = Yx(), i = !!A(n);
	return W((n) => {
		(n ? r.merchantOwnsProviderWindow(n) : i) ? t(n) : e(n);
	}, [
		i,
		r,
		e,
		t
	]);
}, jS = wo(), MS = Ni(jS);
function NS({ children: e, client: t }) {
	return /* @__PURE__ */ Y(MS.Provider, {
		value: t,
		children: e
	});
}
var PS = () => G(MS), FS = () => {}, IS = () => Promise.reject(/* @__PURE__ */ Error("error.payment_provider_unavailable")), LS = Ni({
	payment: void 0,
	paymentId: null,
	status: void 0,
	redirect: void 0,
	paymentStatusMessage: null,
	makePayment: IS,
	makeWalletPayment: IS,
	clearPaymentState: FS,
	setPaymentTracking: FS,
	isPaymentPending: !1,
	isPaymentFailed: !1,
	isPaymentSuccessful: !1,
	isTrackingFatal: !1,
	trackingPhase: "idle",
	refreshPaymentTracking: FS
}), RS = Ni(!1), zS = ({ children: e, locked: t }) => {
	let n = G(RS);
	return /* @__PURE__ */ Y(RS.Provider, {
		value: n || t,
		children: e
	});
}, BS = ({ children: e }) => {
	let t = PS(), n = Yx(), r = Ep(), i = Yo(), [a] = J(() => r?.creation ?? Ic()), o = r?.creation ?? a, s = Ui(o.subscribe, o.getSnapshot, o.getSnapshot), c = Ui(n.subscribe, n.getSnapshot, n.getSnapshot), { merchantId: l, userId: u, sessionId: d, debug: f, onPaymentCreated: p, onPaymentUpdated: m, onPaymentFinished: h } = G(wp);
	Hi(() => {
		if (!r) return a.resetScope(), a.activate(), a.deactivate;
	}, [
		r,
		a,
		t,
		l,
		u,
		d
	]);
	let g = AS(), [_, v] = J(null), y = q(null);
	Hi(() => {
		let e = n.configure({
			client: t,
			merchantId: l,
			userId: u,
			sessionId: d,
			debug: f,
			onPaymentUpdated: i?.onWebPaymentUpdated ?? m,
			onPaymentFinished: i?.onWebPaymentFinished ?? h
		});
		e.boundaryClearedPaymentId && g(e.boundaryClearedPaymentId);
	}, [
		i,
		t,
		g,
		f,
		l,
		h,
		m,
		d,
		n,
		u
	]);
	let b = W((e, t) => {
		e ? n.track(e, t) : n.clear();
	}, [n]), x = W((e) => {
		let t = e?.closeProviderWindow ?? !0, i = e?.resetCreateState ?? !0;
		t && g(n.getSnapshot().paymentId), n.clear(), v(null), i && (o.cancel(), r?.refreshProjection(), y.current?.());
	}, [
		g,
		o,
		r,
		n
	]), S = W((e, { attempt: t, attemptGeneration: i, merchantOwnsProviderWindow: a }) => {
		Fd({
			creation: o,
			attempt: t,
			generation: i,
			purchaseAttempt: r?.attempt,
			data: e,
			tracker: n,
			merchantOwnsProviderWindow: a,
			committed: () => {
				r?.refreshProjection(), v(null);
			},
			created: (t) => {
				Nl({
					callback: p,
					callbackName: "onPaymentCreated",
					debug: f,
					payload: {
						...e,
						...t ? { paymentContextId: t } : {}
					}
				});
			}
		});
	}, [
		o,
		f,
		r,
		p,
		n
	]), C = W((e, { attempt: t, attemptGeneration: n }) => {
		if (!o.accepts(t)) return;
		let i = e instanceof gp && e.rejected ? "rejected" : "unknown", a = r?.attempt.getSnapshot().context?.paymentContextId;
		if (r && n !== void 0) {
			r.creationFailed(n, i);
			let e = n + +(i === "rejected");
			if (!r.attempt.isCurrent(e)) return;
		} else o.fail(t, i);
		let s = vp(e);
		v(s.error), Nl({
			callback: p,
			callbackName: "onPaymentCreated",
			debug: f,
			payload: {
				...s,
				creationOutcome: i,
				...a ? { paymentContextId: a } : {}
			}
		});
	}, [
		o,
		f,
		r,
		p
	]), { mutateAsync: w, isPending: T, isError: E, reset: D } = wS({
		retry: !1,
		mutationFn: async ({ body: e, path: n, attempt: r }) => yp({
			body: e,
			path: n,
			attempt: r,
			creation: o,
			client: t
		}),
		onMutate: ({ attempt: e }) => {
			if (!o.accepts(e)) throw Error("error.payment_processing_failed");
			x({ resetCreateState: !1 });
		},
		onSuccess: S,
		onError: C
	}), O = W(async (e) => {
		if (e.path.paymentType === "googlepay") throw Error("error.payment_processing_failed");
		let t = r?.beginCreation(e.attemptGeneration), n = r && t !== void 0 ? r.attempt.getCreationAttempt(t) : o.begin({ allowUnknownRetry: !0 });
		return await w({
			...e,
			attempt: n,
			attemptGeneration: t,
			merchantOwnsProviderWindow: !!A(e.body.returnUrl)
		});
	}, [
		w,
		o,
		r
	]), k = W(async (e, n) => {
		if (!r || e.attemptGeneration === void 0 || e.path.method !== "payin") throw Error("error.payment_processing_failed");
		let i = r.beginCreation(e.attemptGeneration), a = r.attempt.getCreationAttempt(i), s = {
			...e,
			attempt: a,
			attemptGeneration: i,
			merchantOwnsProviderWindow: !!A(e.body.returnUrl)
		};
		D(), x({ resetCreateState: !1 });
		try {
			let e = await yp({
				body: {
					...s.body,
					input: {
						...s.body.input,
						...n
					}
				},
				path: s.path,
				attempt: a,
				creation: o,
				client: t,
				walletApproved: !0
			});
			return S(e, s), e;
		} catch (e) {
			throw C(e, s), e;
		}
	}, [
		t,
		x,
		o,
		r,
		C,
		S,
		D
	]);
	Hi(() => {
		y.current = D;
	}, [D]);
	let j = c.payment, M = c.paymentId, N = j?.status ?? Yf(j?.paymentStatus), P = N ? N.toLowerCase() : void 0, F = P === "done", I = E || !!_, L = c.phase === "fatal", R = !F && !I && !L && (T || s.phase === "creating" || ip(P) || c.phase === "tracking" || c.phase === "recovering"), ee = c.errorMessage ?? _ ?? null, z = W(() => {
		n.refresh("react-retry");
	}, [n]), te = K(() => ({
		payment: j,
		paymentId: M,
		status: N,
		redirect: j?.redirect,
		paymentStatusMessage: ee,
		makePayment: O,
		makeWalletPayment: k,
		clearPaymentState: x,
		setPaymentTracking: b,
		isPaymentPending: R,
		isPaymentFailed: I,
		isPaymentSuccessful: F,
		isTrackingFatal: L,
		trackingPhase: c.phase,
		refreshPaymentTracking: z
	}), [
		N,
		I,
		R,
		F,
		L,
		O,
		k,
		j,
		M,
		ee,
		z,
		x,
		b,
		c.phase
	]);
	return /* @__PURE__ */ Y(LS.Provider, {
		value: te,
		children: e
	});
}, VS = () => G(LS), HS = ({ paymentId: e }) => !!e, US = () => {
	let e = HS(VS()), t = G(RS), n = Ep();
	Ui(n?.subscribe ?? (() => () => void 0), n?.getSnapshot ?? (() => null), n?.getSnapshot ?? (() => null));
	let r = G(wp);
	return e || t || f(r).length > 0 || !!n?.isCreationBlocked();
};
// src/ui/I18nTextSlot.tsx
function WS({ children: e, className: t }) {
	let { isTranslationVisible: n } = Fp();
	return e == null ? null : /* @__PURE__ */ Y("span", {
		"data-pc-ui": "",
		className: V("transition-opacity duration-150", n ? "opacity-100" : "opacity-0", t),
		children: e
	});
}
// src/ui/CashierHeader.tsx
var GS = (e) => typeof e == "string" || typeof e == "number" ? /* @__PURE__ */ Y(WS, { children: e }) : e;
function KS({ title: e, subtitle: t, presentationTitle: n, presentationSubtitle: r, variant: i = "default", layout: a = "stacked", ...o }) {
	let s = Dx(e), c = Dx(t), l = n ?? (s ? b(s) : void 0), u = r ?? (c ? b(c) : void 0);
	return /* @__PURE__ */ Y(Xt, {
		...o,
		title: e && GS(e),
		subtitle: t && GS(t),
		subtitleAs: typeof t == "string" || typeof t == "number" ? "p" : "div",
		variant: i,
		layout: a,
		renderTitleBlock: (e) => /* @__PURE__ */ Y(kx, {
			id: "header",
			model: {
				...l ? { title: l } : {},
				...u ? { subtitle: u } : {},
				variant: i,
				layout: a,
				hasLeading: !!o.leading,
				hasTrailing: !!o.trailing
			},
			actions: Ux,
			children: e
		})
	});
}
// src/ui/SubContainer.tsx
function qS({ title: e, subtitle: t, header: n, ...r }) {
	let { resolveTextKey: i, translateKey: a } = Pp(), o = n ?? (e || t ? /* @__PURE__ */ Y(KS, {
		title: typeof e == "string" ? a(e) : e,
		subtitle: typeof t == "string" ? a(t) : t,
		presentationTitle: typeof e == "string" ? i(e) : void 0,
		presentationSubtitle: typeof t == "string" ? i(t) : void 0
	}) : null);
	return /* @__PURE__ */ Y(n_, {
		...r,
		header: o
	});
}
// src/presentation/StateScreen.tsx
function JS({ busy: e = !1, children: t, id: n, message: r, messageKey: i, paymentStatus: a, onGoBack: o, onRetry: s, overrideEnabled: c = !0, title: l, titleKey: u }) {
	let { resolveTextKey: d } = Pp(), { createAction: f, revision: p } = Hx(K(() => ({
		kind: "screen",
		id: n,
		scope: "content"
	}), [n])), m = K(() => ({
		retry: f("retry", () => s?.(), {
			busy: e,
			unavailableReason: s ? void 0 : "invalid-state"
		}),
		goBack: f("goBack", () => o?.(), {
			busy: e,
			unavailableReason: o ? void 0 : "invalid-state"
		})
	}), [
		e,
		f,
		o,
		s
	]), h = K(() => ({
		screen: n,
		revision: p,
		busy: e,
		title: u ? d(u) : b(l),
		...r ? { message: i ? d(i) : b(r) } : {},
		retryLabel: d("cta.retry"),
		backLabel: d("cta.back"),
		canRetry: !!s && !e,
		canGoBack: !!o && !e
	}), [
		e,
		n,
		r,
		i,
		o,
		s,
		d,
		p,
		l,
		u
	]);
	return /* @__PURE__ */ Y(Ix, {
		id: n,
		paymentStatus: a,
		model: h,
		actions: m,
		overrideEnabled: c,
		frame: Fi(t) && t.type === qS ? (e) => Mi(t, { children: e }) : (e) => /* @__PURE__ */ Y("div", {
			"data-pc-ui": "",
			className: "flex min-h-0 w-full flex-1 flex-col overflow-y-auto scroll-fade-y",
			children: e
		}),
		children: Fi(t) && t.type === qS ? t.props.children : t
	});
}
var YS = "animate-[pc-cashier-fullscreen-content-reveal_180ms_ease-out_both]", XS = () => typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches, ZS = () => {
	let [e, t] = J(XS);
	return zi(() => {
		if (typeof window > "u" || typeof window.matchMedia != "function") return;
		let e = window.matchMedia("(prefers-reduced-motion: reduce)"), n = () => {
			t(e.matches);
		};
		return e.addEventListener("change", n), () => {
			e.removeEventListener("change", n);
		};
	}, []), e;
};
function QS({ label: e = "Loading payment methods", labelKey: t, message: n, messageKey: r, testId: i = "cashier-fullscreen-loading", loaderSlot: a = "cashier-fullscreen-logo-loader", delayMs: o = 180, onVisibleChange: s, presentationScreen: c = "loading" }) {
	let [l, u] = J(!1), d = W((e) => {
		u(e), s?.(e);
	}, [s]);
	return /* @__PURE__ */ Y(JS, {
		id: c,
		title: e,
		titleKey: t,
		message: n,
		messageKey: r,
		busy: !0,
		overrideEnabled: l,
		children: /* @__PURE__ */ Y(Xg, {
			label: e,
			message: n,
			testId: i,
			delayMs: o,
			iconSlot: a,
			onVisibleChange: d
		})
	});
}
function $S({ label: e = "Loading payment methods", labelKey: t, message: n, messageKey: r, testId: i = "cashier-fullscreen-loading", loaderSlot: a = "cashier-fullscreen-logo-loader", delayMs: o = 180, onVisibleChange: s, presentationScreen: c = "loading" }) {
	let l = Gx(c);
	return c !== "processing" && !l ? /* @__PURE__ */ Y(Xg, {
		label: e,
		message: n,
		testId: i,
		delayMs: o,
		iconSlot: a,
		onVisibleChange: s
	}) : /* @__PURE__ */ Y(QS, {
		label: e,
		labelKey: t,
		message: n,
		messageKey: r,
		testId: i,
		loaderSlot: a,
		delayMs: o,
		onVisibleChange: s,
		presentationScreen: c
	});
}
function eC({ isLoading: e, concealed: t, children: n, loaderLabel: r, loaderLabelKey: i, loaderMessage: a, loaderMessageKey: o, loaderTestId: s, loaderSlot: c, loaderDelayMs: l }) {
	let [u, d] = J(0), f = ZS(), p = W((e) => {
		e && d((e) => e + 1);
	}, []);
	return e ? t ? null : /* @__PURE__ */ Y($S, {
		label: r,
		labelKey: i,
		message: a,
		messageKey: o,
		testId: s,
		loaderSlot: c,
		delayMs: l,
		onVisibleChange: p
	}) : /* @__PURE__ */ Y("div", {
		"data-pc-ui": "",
		"data-slot": "cashier-fullscreen-content-reveal",
		hidden: t || void 0,
		style: t ? { display: "none" } : void 0,
		className: V("pc-geometry pc-cashier__fullscreen-content-reveal flex min-h-full w-full flex-1 self-stretch flex-col", u > 0 && !f && YS),
		children: n
	}, u);
}
function tC({ isLoading: e, children: t, loaderLabel: n, loaderLabelKey: r, loaderTestId: i, loaderSlot: a }) {
	let o = q(null);
	return Hi(() => {
		let t = o.current;
		t && (e ? t.setAttribute("inert", "") : t.removeAttribute("inert"));
	}, [e]), /* @__PURE__ */ X("div", {
		"data-pc-ui": "",
		"data-testid": "cashier-fullscreen-loading-overlay",
		"data-state": e ? "loading" : "ready",
		"aria-busy": e || void 0,
		className: e ? "relative flex h-full min-h-0 w-full flex-1" : "contents",
		children: [/* @__PURE__ */ Y("div", {
			"data-pc-ui": "",
			ref: o,
			"data-testid": "cashier-fullscreen-loading-overlay-content",
			"aria-hidden": e || void 0,
			className: e ? "invisible flex h-full min-h-0 w-full flex-1 flex-col" : "contents",
			children: t
		}), e && /* @__PURE__ */ Y("div", {
			"data-pc-ui": "",
			className: V("absolute inset-0 z-50 flex", "bg-[var(--pc-resolved-theme-surface)]"),
			children: /* @__PURE__ */ Y($S, {
				label: n,
				labelKey: r,
				testId: i,
				loaderSlot: a,
				delayMs: 0
			})
		})]
	});
}
// src/utils/routes.ts
var nC = ({ uiComboView: e }) => e, rC = ({ uiComboView: e, lockAmount: t, method: n }) => nC({
	uiComboView: e,
	lockAmount: t
}) ? "/combo" : `/pts/${n}`, iC = (e) => e.uiComboView && e.lockAmount ? "/" : nC(e) ? "/combo" : e.gotoPaymentType ? e.uiBonuses && _d(e.uiBonusesStyle) && pf(e.bonuses) ? "/bonus" : `/pt/${encodeURIComponent(e.gotoPaymentType)}` : `/pts/${e.method}`, aC = 3e4, oC = 50, sC = "data-pc-provider-script-resource", cC = "data-pc-provider-script-resource-state", lC = /* @__PURE__ */ new WeakMap(), uC = (e, t) => {
	if (!e.isReady) return !1;
	try {
		return e.isReady(t);
	} catch {
		return !1;
	}
}, dC = (e, t) => Array.from(e.scripts).find((e) => e.src === t && e.getAttribute(cC) !== "failed"), fC = (e) => e.head, pC = ({ definition: e, doc: t, script: n, cache: r }) => {
	let i = n.src, a = dC(t, i), o = a ?? n, s = !a;
	s && (o.setAttribute(sC, ""), o.setAttribute(cC, "loading"));
	let c, l, u = { promise: new Promise((e, t) => {
		c = e, l = t;
	}) };
	r.set(i, u);
	let d = !1, f = () => {
		o.removeEventListener("load", h), o.removeEventListener("error", g), clearTimeout(_), v !== void 0 && clearInterval(v);
	}, p = () => {
		d || (d = !0, f(), o.setAttribute(cC, "loaded"), c?.());
	}, m = (t) => {
		d || (d = !0, f(), r.get(i) === u && r.delete(i), o.setAttribute(cC, "failed"), s && o.remove(), l?.(/* @__PURE__ */ Error(`Provider script ${e.id} ${t}`)));
	};
	function h() {
		p();
	}
	function g() {
		m("failed to load");
	}
	o.addEventListener("load", h), o.addEventListener("error", g);
	let _ = setTimeout(() => {
		m(`did not load within ${aC.toString()}ms`);
	}, aC), v = a && e.isReady ? setInterval(() => {
		uC(e, t) && p();
	}, oC) : void 0;
	return o.getAttribute(cC) === "loaded" || a && uC(e, t) ? p() : s && fC(t).appendChild(o), u;
}, mC = (e, t, n) => {
	let r = n.src;
	if (!r) return Promise.resolve();
	let i = lC.get(t) ?? /* @__PURE__ */ new Map();
	lC.has(t) || lC.set(t, i);
	let a = i.get(r);
	return a ? a.promise : pC({
		definition: e,
		doc: t,
		script: n,
		cache: i
	}).promise;
}, hC = "https://pay.google.com/gp/p/js/pay.js", gC = /* @__PURE__ */ new Set(/* @__PURE__ */ "en.ar.bg.ca.cs.da.de.el.es.et.fi.fr.hr.id.it.ja.ko.ms.nl.no.pl.pt.ru.sk.sl.sr.sv.th.tr.uk.vi.zh".split(".")), _C = /* @__PURE__ */ new Set(["PAN_ONLY", "CRYPTOGRAM_3DS"]), vC = /* @__PURE__ */ new Set([
	"AMEX",
	"DISCOVER",
	"INTERAC",
	"JCB",
	"MASTERCARD",
	"VISA"
]), yC = /^wt_[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i, bC = (e) => typeof e == "object" && !!e && !Array.isArray(e), xC = (e) => typeof e == "string" && e.length > 0 && e === e.trim(), SC = (e, t) => Array.isArray(e) && e.length > 0 && e.every((e) => typeof e == "string" && t.has(e)), CC = (e) => {
	if (!bC(e) || e.type !== "CARD") return null;
	let { parameters: t, tokenizationSpecification: n } = e;
	if (!bC(t) || !SC(t.allowedAuthMethods, _C) || !SC(t.allowedCardNetworks, vC) || t.billingAddressRequired !== !0 || !bC(t.billingAddressParameters) || t.billingAddressParameters.format !== "MIN" || !bC(n) || n.type !== "PAYMENT_GATEWAY" || !bC(n.parameters)) return null;
	let r = n.parameters, { gateway: i } = r;
	if (!xC(i)) return null;
	let a = Object.entries(r);
	return a.every((e) => xC(e[1])) ? (a.sort(([e], [t]) => e.localeCompare(t)), {
		type: "CARD",
		parameters: {
			allowedAuthMethods: [...t.allowedAuthMethods],
			allowedCardNetworks: [...t.allowedCardNetworks],
			billingAddressRequired: !0,
			billingAddressParameters: { format: "MIN" }
		},
		tokenizationSpecification: {
			type: "PAYMENT_GATEWAY",
			parameters: Object.fromEntries(a)
		}
	}) : null;
}, wC = (e) => {
	if (!bC(e) || e.type !== "googlepay" || e.tokenUrl !== "/wallet-token") return null;
	let { environment: t } = e;
	if (t !== "TEST" && t !== "PRODUCTION") return null;
	let n = e.paymentRequest;
	if (!bC(n) || n.apiVersion !== 2 || n.apiVersionMinor !== 0 || !Array.isArray(n.allowedPaymentMethods) || n.allowedPaymentMethods.length !== 1 || !bC(n.merchantInfo)) return null;
	let r = CC(n.allowedPaymentMethods[0]);
	if (!r) return null;
	let { merchantId: i, merchantName: a } = n.merchantInfo;
	if (i !== void 0 && !xC(i) || a !== void 0 && !xC(a) || t === "PRODUCTION" && i === void 0) return null;
	let o = n.transactionInfo;
	if (o !== void 0 && !bC(o)) return null;
	let s = o?.countryCode;
	if (s !== void 0 && (typeof s != "string" || !/^[A-Z]{2}$/.test(s))) return null;
	let c = {
		apiVersion: 2,
		apiVersionMinor: 0,
		allowedPaymentMethods: [r],
		merchantInfo: {
			...i === void 0 ? {} : { merchantId: i },
			...a === void 0 ? {} : { merchantName: a }
		},
		...s === void 0 ? {} : { transactionInfo: { countryCode: s } }
	};
	return {
		key: JSON.stringify({
			environment: t,
			paymentRequest: c
		}),
		environment: t,
		request: c
	};
}, TC = (e, t) => {
	if (!/^[A-Z]{3}$/.test(t) || t === "BTC") return null;
	let n = e.trim();
	if (n.length > 128 || !/^\d+(?:\.\d+)?$/.test(n)) return null;
	let r = fe(n);
	if (r.coefficient <= 0n) return null;
	let i = w(r), [a, o = ""] = i.split("."), s = Math.min(2, O(t));
	return a.length > 20 || o.length > s ? null : {
		amount: o.length === 1 ? `${i}0` : i,
		currency: t
	};
}, EC = (e) => e.defaultView?.google?.payments?.api?.PaymentsClient, DC = (e) => {
	let { permissionsPolicy: t, featurePolicy: n } = e;
	return !!e.defaultView?.isSecureContext && (t ?? n)?.allowsFeature("payment") !== !1;
}, OC = (e, t) => (n, { buttonType: r = "pay", colour: i, locale: a, radius: o, onClick: s }) => {
	let c = !0, l = a.split("-")[0].toLowerCase(), u = l === "nb" ? "no" : l, d = n.getRootNode();
	try {
		let a = gC.has(u) ? u : void 0, l = e.createButton({
			allowedPaymentMethods: structuredClone(t.allowedPaymentMethods),
			buttonColor: i,
			...a ? { buttonLocale: a } : {},
			...o === void 0 ? {} : { buttonRadius: o },
			buttonRootNode: d.nodeType === 11 && "host" in d ? d : n.ownerDocument,
			buttonSizeMode: "fill",
			buttonType: r,
			onClick: (e) => {
				c && s(e);
			}
		}), f = l.localName === "button" ? l : l.querySelector("button");
		if (!f) throw Error("Google Pay button is unavailable");
		return f.type = "button", n.appendChild(l), {
			button: f,
			dispose: () => {
				c = !1, l.remove();
			}
		};
	} catch {
		throw c = !1, Error("Google Pay button is unavailable");
	}
}, kC = (e, t) => {
	let n = e;
	return { handoff: async ({ client: e, merchantId: r, signal: i }) => {
		let a = n;
		if (n = void 0, !a || i.aborted) throw Error("Google Pay handoff failed");
		try {
			let n = (await Vo({
				client: e,
				body: {
					...t,
					merchantId: r,
					paymentType: "googlepay",
					data: a
				},
				signal: i,
				redirect: "error",
				responseStyle: "fields",
				throwOnError: !1
			})).data?.walletToken;
			if (typeof n == "string" && yC.test(n)) return { walletToken: n };
		} catch {}
		throw Error("Google Pay handoff failed");
	} };
}, AC = (e, t) => (n) => {
	try {
		let { transactionInfo: r, ...i } = structuredClone(t);
		return e.loadPaymentData({
			...i,
			transactionInfo: {
				...r,
				checkoutOption: "COMPLETE_IMMEDIATE_PURCHASE",
				currencyCode: n.currency,
				totalPrice: n.amount,
				totalPriceStatus: "FINAL"
			}
		}).then((e) => {
			if (!bC(e) || !bC(e.paymentMethodData) || !bC(e.paymentMethodData.tokenizationData) || e.paymentMethodData.tokenizationData.type !== "PAYMENT_GATEWAY" || !xC(e.paymentMethodData.tokenizationData.token)) throw Error("Google Pay approval failed");
			return kC(e, n);
		}, (e) => {
			if (bC(e) && e.statusCode === "CANCELED") return null;
			throw Error("Google Pay approval failed");
		});
	} catch {
		return Promise.reject(/* @__PURE__ */ Error("Google Pay approval failed"));
	}
}, jC = async (e, { environment: t, request: n }) => {
	if (!DC(e)) return null;
	try {
		let r = e.createElement("script");
		r.src = hC, r.async = !0, await mC({
			id: "Google Pay",
			isReady: (e) => !!EC(e)
		}, e, r);
		let i = EC(e);
		if (!i) throw Error("Google Pay SDK is unavailable");
		let a = new i({ environment: t }), { apiVersion: o, apiVersionMinor: s, allowedPaymentMethods: c } = n, l = await a.isReadyToPay({
			apiVersion: o,
			apiVersionMinor: s,
			allowedPaymentMethods: structuredClone(c)
		});
		if (!bC(l) || typeof l.result != "boolean") throw Error("Invalid Google Pay readiness response");
		return l.result ? {
			mountButton: OC(a, n),
			open: AC(a, n)
		} : null;
	} catch {
		throw Error("Google Pay readiness failed");
	}
}, MC = (e, t) => CS({
	queryKey: ["cashier-browser-wallet", t?.key],
	queryFn: () => e && t ? jC(e, t) : null,
	enabled: !!(e && t),
	retry: 1,
	retryOnMount: !1,
	refetchOnWindowFocus: !1,
	refetchOnReconnect: !1,
	staleTime: Infinity
}), NC = (e) => SS(MC(rS(), e)), PC = (e) => {
	let t = rS(), { descriptors: n, walletKeysByRow: r } = K(() => {
		let t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map();
		for (let r of e) {
			if (!Zc(r)) continue;
			let e = wC(r.wallet);
			n.set(r, e?.key), e && t.set(e.key, e);
		}
		return {
			descriptors: [...t.values()],
			walletKeysByRow: n
		};
	}, [e]), i = W((e) => ({
		readyWalletKeys: n.flatMap(({ key: t }, n) => e[n]?.data ? [t] : []),
		pendingWalletKeys: n.flatMap(({ key: t }, n) => e[n]?.isPending ? [t] : [])
	}), [n]), { readyWalletKeys: a, pendingWalletKeys: o } = bS({
		queries: n.map((e) => MC(t, e)),
		combine: i
	});
	return {
		selectablePaymentTypes: K(() => {
			if (r.size === 0) return e;
			let t = new Set(a);
			return e.filter((e) => {
				if (!r.has(e)) return !0;
				let n = r.get(e);
				return n !== void 0 && t.has(n);
			});
		}, [
			e,
			a,
			r
		]),
		pendingWalletPaymentTypes: K(() => {
			let t = new Set(o);
			return e.filter((e) => {
				let n = r.get(e);
				return n !== void 0 && t.has(n);
			});
		}, [
			e,
			o,
			r
		]),
		isWalletReadinessPending: o.length > 0
	};
}, FC = [
	"pan",
	"expiryDate",
	"csc"
];
function IC() {
	let e = PS(), t = Yo(), n = US(), { resolveTextKey: r } = Pp(), { merchantId: i, method: a, userId: o, sessionId: s, currency: c, fetchConfig: l, extraAttributes: u, debug: d, uiPaymentTypesSort: f, gotoPaymentType: p, selectedPaymentType: m, paymentTypeSelectionInvalidated: h, hasAppliedGotoPaymentType: g, setCashierState: _ } = G(wp), v = q(null), y = q(null), { data: b, isLoading: x, isError: S, refetch: C } = SS({
		...hu({
			merchantId: i,
			method: a,
			userId: o,
			sessionId: s,
			currency: c,
			fetchConfig: l,
			extraAttributes: u,
			debug: d
		}, e),
		...t ? { enabled: !1 } : {}
	}), w = n ? t?.readLockedPaymentTypes() ?? b : b, T = K(() => fu(tu(w?.paymentTypes ?? [], a), w?.sections, f), [
		a,
		w?.paymentTypes,
		w?.sections,
		f
	]), E = T.paymentTypes, { selectablePaymentTypes: D, pendingWalletPaymentTypes: O, isWalletReadinessPending: k } = PC(E), A = K(() => D.length === E.length ? T : fu(D, w?.sections, f), [
		E.length,
		T,
		w?.sections,
		D,
		f
	]), j = K(() => A.groups?.map(({ nameKey: e, ...t }) => ({
		...t,
		label: r(e)
	})), [A.groups, r]), M = b !== void 0, N = K(() => new Map(E.map((e) => {
		let t = e.fields?.filter(({ id: e }) => e && !FC.includes(e)), n = e.fields?.filter(({ id: e }) => e && FC.includes(e));
		return [e, {
			...e,
			fields: t,
			hfFields: n
		}];
	})), [E]), P = b?.currency, F = b?.pciTenantId;
	zi(() => {
		P && _((e) => e.currency === P ? e : {
			...e,
			currency: P
		});
	}, [P, _]), zi(() => {
		v.current !== a && (v.current = a, y.current = a);
	}, [a]), zi(() => {
		if (n || !m || !M) return;
		let t = a;
		if (!E.every((e) => e.method === t)) return;
		let r = lu(E, m);
		if (r && !Zl(r)) {
			let e = Xl(r);
			_((t) => t.selectedPaymentType === e ? t : {
				...t,
				selectedPaymentType: e
			});
		} else _((t) => t.selectedPaymentType === m ? {
			...t,
			selectedPaymentType: null,
			selectedBonusCode: null,
			paymentFormDraft: null,
			comboViewFormDraft: null,
			paymentTypeSelectionInvalidated: pu(e, {
				merchantId: i,
				method: a,
				userId: o,
				sessionId: s
			}, m)
		} : t);
	}, [
		M,
		e,
		i,
		o,
		s,
		n,
		a,
		E,
		m,
		_
	]), zi(() => {
		if (n || h || !y.current || y.current !== a || E.length === 0) return;
		let e = a;
		if (!E.every((t) => t.method === e)) return;
		if (m || !p || g) {
			y.current = null;
			return;
		}
		let t = lu(E, p);
		if (!t || Zl(t)) {
			y.current = null;
			return;
		}
		let r = Xl(t);
		_((e) => e.selectedPaymentType === r ? e : {
			...e,
			selectedPaymentType: r
		}), y.current = null;
	}, [
		p,
		h,
		n,
		g,
		a,
		E,
		m,
		_
	]);
	let I = W((e) => {
		let t = lu(E, e);
		return t ? N.get(t) ?? null : null;
	}, [N, E]);
	return {
		retryPaymentTypes: W(() => {
			t ? t.dispatch({
				type: "retry-bootstrap",
				instanceId: t.getSnapshot().instanceId
			}) : C({ cancelRefetch: !1 });
		}, [C, t]),
		collectors: w?.collectors,
		paymentTypesList: E,
		selectablePaymentTypesList: A.paymentTypes,
		paymentTypeGroups: j,
		getPaymentType: I,
		pciTenantId: F,
		isLoading: x,
		pendingWalletPaymentTypes: O,
		isWalletReadinessPending: k,
		isError: S,
		hasPaymentTypesResponse: M
	};
}
// src/hooks/useBonuses.ts
var LC = (e) => e ? [
	e.name,
	e.accountId,
	e.method,
	e.type,
	e.service ?? ""
].join("|") : "__none__", RC = (e) => [
	String(e.amount ?? ""),
	String(e.user?.payinCount ?? ""),
	String(e.user?.daysSinceRegistration ?? ""),
	String(e.user?.totalPayinAmount ?? "")
].join("|");
function zC() {
	let { bonuses: e, user: t, initialAmount: n, uiBonuses: r, offers: i, checkout: a } = G(wp), o = K(() => ff(r || i !== void 0 ? e : void 0), [
		e,
		r,
		i
	]), s = K(() => Ya(n), [n]), c = K(() => ({
		payinCount: t?.payinCount,
		daysSinceRegistration: t?.daysSinceRegistration,
		totalPayinAmount: t?.totalPayinAmount
	}), [
		t?.daysSinceRegistration,
		t?.payinCount,
		t?.totalPayinAmount
	]), l = W((e) => ({
		amount: i?.some((e) => e.pricing === "merchant") ? Ya(a?.eligibilityAmount ?? n) : e?.amount ?? s,
		user: e?.user ?? c
	}), [
		s,
		c,
		i,
		a?.eligibilityAmount,
		n
	]), u = q(/* @__PURE__ */ new Map());
	zi(() => {
		u.current = /* @__PURE__ */ new Map();
	}, [o, l]);
	let d = W((e, t) => {
		let n = l(t), r = [LC(e), RC(n)].join("::"), i = u.current.get(r);
		if (i) return i;
		let a = mf(o, e, n), s = {
			availability: a,
			availableBonuses: a.filter((e) => e.status === "available").map((e) => e.bonus)
		};
		return u.current.set(r, s), s;
	}, [o, l]), f = W((e, t) => d(e, t).availability, [d]), p = W((e, t) => d(e, t).availableBonuses, [d]);
	return {
		bonuses: o,
		getBonusAvailabilityForPaymentType: f,
		getBonusAvailabilityForPaymentTypes: W((e, t, n) => hf(o, e, t, l(n)), [o, l]),
		getAvailableBonusesForPaymentType: p,
		getBonusCountForPaymentType: W((e, t) => p(e, t).length, [p])
	};
}
// src/utils/cashierEntry.ts
var BC = (e, t) => {
	let n = e.fields ?? [], { values: r, resolved: i } = ed(n, t);
	return {
		values: r,
		resolved: i,
		editable: !i || wc(n, r).some((e) => !!e.id && e.id !== "amount" && !e.hidden && e.type !== "display" && e.type !== "qrcode" && Wc(e, r).visible)
	};
}, VC = ({ config: e, paymentTypes: t, hasAvailableBonus: n, hasComboOverride: r = !1, hasPendingPaymentTypes: i = !1, pendingWalletPaymentTypes: a = [] }) => {
	let o = {
		kind: "combo",
		route: "/combo"
	}, s = {
		kind: "selection",
		route: `/pts/${e.method}`
	};
	if (!e.uiComboView || !e.lockAmount || r) return o;
	let c = e.method;
	if (t.some((e) => e.method !== c)) return o;
	let l = t.filter((t) => nd(t, e.initialAmount, e).isValid), u = dd(e.uiComboView__PaymentTypes), d = e.gotoPaymentType ?? (e.uiListSelectable ? e.uiPreselectedPaymentType : null), f = d ? lu(t, d) : null;
	if (u && d && !f && !e.gotoPaymentType) {
		let t = lu(a, d);
		if (t?.method === c && nd(t, e.initialAmount, e).isValid) return {
			...o,
			pendingPreselectionId: Xl(t)
		};
	}
	if (d && (!f || !l.includes(f))) return e.gotoPaymentType ? {
		kind: "selection",
		route: `/pt/${encodeURIComponent(e.gotoPaymentType)}`
	} : s;
	let p = f ? {
		...o,
		paymentTypeId: Xl(f)
	} : o;
	if (u && (t.length > 1 || i)) return p;
	if (l.length === 0) return u ? o : s;
	let m = f ?? (l.length === 1 ? l[0] : null);
	if (!m) return u ? o : s;
	if (!u && !e.gotoPaymentType) return s;
	let h = hd({
		mode: e.uiComboView__PaymentTypes,
		paymentFormEnabled: e.uiComboView__PaymentForm
	}), g = fd(e.uiComboView__PaymentTypes), _ = u && e.uiComboView__PaymentForm && (g || pd(h)), v = BC(m, e.initialAmount), y = (m.fields ?? []).some((e) => [
		"pan",
		"expiryDate",
		"csc"
	].includes(e.id ?? "")) || (m.hfFields?.length ?? 0) > 0;
	if (_ && (y || v.editable || !v.resolved) || e.uiBonuses && !_d(e.uiBonusesStyle) && (g || yd(e.uiBonusesStyle) || _ && (m.fields?.some((e) => e.id !== "amount") || y)) && n(m)) return p;
	let b = Xl(m);
	return {
		kind: "selected",
		paymentTypeId: b,
		route: e.uiBonuses && _d(e.uiBonusesStyle) && n(m) ? "/bonus" : `/pt/${encodeURIComponent(b)}`
	};
}, HC = (e, t) => {
	let n = e ?? null;
	return n && t.some((e) => e.code === n) ? n : null;
}, UC = () => {
	let { selectedPaymentType: e, gotoPaymentType: t, hasAppliedGotoPaymentType: n, entryDecision: r, paymentTypeSelectionInvalidated: i, setCashierState: a } = G(wp), o = W((e, t = {}) => {
		a((n) => {
			let r = n.entryDecision;
			if (t.onlyIfPendingPreselection && (r?.pendingPreselectionId !== e || n.selectedPaymentType || n.paymentTypeSelectionInvalidated)) return n;
			let i = r?.pendingPreselectionId ? {
				...r,
				pendingPreselectionId: void 0
			} : r, a = t.availableBonuses === void 0 ? n.selectedBonusCode : HC(n.selectedBonusCode, t.availableBonuses);
			return n.selectedPaymentType === e ? n.selectedBonusCode === a && r === i ? n : {
				...n,
				entryDecision: i,
				selectedBonusCode: a
			} : {
				...n,
				entryDecision: i,
				selectedPaymentType: e,
				paymentTypeSelectionInvalidated: !1,
				selectedBonusCode: a,
				paymentFormDraft: null,
				comboViewFormDraft: null
			};
		});
	}, [a]);
	return {
		selectedPaymentType: e,
		selectPaymentType: o,
		clearPaymentSelection: W(() => {
			a((e) => e.selectedPaymentType === null && !e.selectedBonusCode ? e : {
				...e,
				selectedPaymentType: null,
				selectedBonusCode: null,
				paymentFormDraft: null,
				comboViewFormDraft: null
			});
		}, [a]),
		ensureDefaultSelection: W((a) => {
			if (e || i || r?.pendingPreselectionId) return;
			let s = t && !n ? uu(a, t) : null, c = null;
			if (s) c = Xl(s);
			else {
				let e = a.find((e) => !Zl(e));
				e && (c = Xl(e));
			}
			c && o(c);
		}, [
			r?.pendingPreselectionId,
			t,
			n,
			o,
			e,
			i
		])
	};
};
export { Qb as $, pl as $n, Xo as $r, Bd as $t, wS as A, ld as An, jc as Ar, gp as At, Yx as B, Vl as Bn, Ls as Br, qf as Bt, VS as C, ka as Ci, dd as Cn, gc as Cr, Mp as Ct, kS as D, Xi as Di, Cd as Dn, kc as Dr, Ep as Dt, AS as E, Yi as Ei, hd as En, vc as Er, Tp as Et, aS as F, mu as Fn, fc as Fr, sp as Ft, Ix as G, Zl as Gn, bs as Gr, Uf as Gt, Cx as H, ql as Hn, rs as Hr, kf as Ht, $x as I, hu as In, Ac as Ir, ap as It, yx as J, lu as Jn, ns as Jr, If as Jt, kx as K, fu as Kn, cs as Kr, Bf as Kt, Zx as L, gu as Ln, Qs as Lr, Yf as Lt, uS as M, td as Mn, Ec as Mr, yp as Mt, lS as N, rd as Nn, dc as Nr, hp as Nt, ES as O, Ta as Oi, od as On, _c as Or, wp as Ot, tS as P, Zu as Pn, uc as Pr, op as Pt, Gx as Q, ml as Qn, Zo as Qr, pf as Qt, Xx as R, Bl as Rn, Ks as Rr, rp as Rt, US as S, Pa as Si, fd as Sn, wc as Sr, Hg as St, PS as T, Aa as Ti, gd as Tn, yc as Tr, Pp as Tt, Tx as U, Kl as Un, us as Ur, Pf as Ut, rx as V, $l as Vn, Fs as Vr, Hf as Vt, sx as W, Xl as Wn, ls as Wr, Vf as Wt, Kx as X, du as Xn, os as Xr, gf as Xt, Hx as Y, Ql as Yn, ds as Yr, Of as Yt, Wx as Z, Nl as Zn, Cs as Zr, mf as Zt, qS as _, Ha as _i, pd as _n, Wc as _r, d_ as _t, IC as a, Ho as ai, Ld as an, xl as ar, Ib as at, zS as b, Na as bi, yd as bn, Fc as br, Jg as bt, TC as c, Lo as ci, Md as cn, cl as cr, Ab as ct, rC as d, Xa as di, kd as dn, dl as dr, Eb as dt, Jo as ei, ff as en, Ol as er, $b as et, iC as f, Ja as fi, Od as fn, rl as fr, Sb as ft, JS as g, Ua as gi, wd as gn, Kc as gr, gy as gt, tC as h, Wa as hi, Td as hn, Gc as hr, by as ht, zC as i, zo as ii, zd as in, bl as ir, Lb as it, SS as j, ud as jn, Dc as jr, vp as jt, TS as k, nd as kn, Mc as kr, bp as kt, mC as l, wo as li, jd as ln, ll as lr, jb as lt, eC as m, qa as mi, xd as mn, Xc as mr, ob as mt, UC as n, Ko as ni, Cf as nn, Ml as nr, Gb as nt, NC as o, Ro as oi, Fd as on, ul as or, Fb as ot, $S as p, Ya as pi, Dd as pn, Zc as pr, vb as pt, Ux as q, zl as qn, ss as qr, Wf as qt, VC as r, qo as ri, _f as rn, jl as rr, Wb as rt, wC as s, Io as si, Ad as sn, sl as sr, Pb as st, HC as t, Yo as ti, vf as tn, El as tr, Ub as tt, nC as u, Ka as ui, Pd as un, ol as ur, Db as ut, KS as v, ja as vi, _d as vn, Lc as vr, o_ as vt, NS as w, La as wi, bd as wn, Oc as wr, Fp as wt, BS as x, Fa as xi, md as xn, Pc as xr, Wg as xt, WS as y, Ma as yi, vd as yn, Ic as yr, f_ as yt, Jx as z, Hl as zn, Hs as zr, Jf as zt };
