/* CASHIER_CORE_CRYPTO_SELECT=0 */
import { n as e } from "./rolldown-runtime-BiPK9o59.js";
import { A as t, C as n, Ct as r, D as i, Dt as a, E as o, Et as s, Gt as c, H as l, Ht as u, I as d, Jt as f, Kt as p, Mt as m, N as h, Nt as g, O as _, St as v, T as y, Tt as b, U as x, Xt as S, Y as C, Yt as w, _ as T, a as E, c as D, ct as O, d as ee, dt as k, ft as A, g as j, gt as M, h as N, ht as P, jt as F, k as I, kt as L, lt as te, m as R, mt as ne, ot as z, p as re, pt as B, qt as ie, st as ae, u as oe, ut as se, v as ce, vt as le, w as ue, wt as V, x as de, xt as fe } from "./purchase-B-WxXpO3.js";
import { CashierBonusesStyle as pe, CashierComboViewPaymentTypesMode as me, CashierLayoutListType as he, CashierMethods as ge, CashierSuggestAction as _e, CashierSummaryActionType as ve } from "./types/CashierConfig.js";
import { n as ye } from "./defaults-CAfMnreQ.js";
import { A as be, B as xe, C as Se, Ct as Ce, D as we, Dt as Te, E as Ee, Et as et, Ft as tt, G as nt, H as rt, Lt as it, M as at, Mt as ot, N as st, Nt as ct, P as lt, Pt as ut, R as dt, Rt as ft, S as pt, Sn as mt, T as ht, Tt as gt, V as _t, W as vt, Zt as yt, _t as bt, at as xt, bn as St, bt as Ct, d as wt, dt as Tt, f as Et, fn as en, ft as tn, gt as nn, h as rn, ht as an, j as on, jt as sn, k as cn, kt as ln, l as un, lt as dn, ot as fn, rt as pn, u as mn, v as hn, vt as gn, w as _n, x as vn, xn as yn, yn as bn, z as xn } from "./CSPContext-jfok9xnc.js";
import { a as Sn, c as Cn, d as wn, f as Tn, l as En, m as er, o as tr, p as nr, s as rr, t as ir, u as ar } from "./Markdown-DV5eQtyd.js";
import { C as or, D as sr, G as cr, H as lr, J as ur, K as dr, L as fr, M as pr, N as mr, O as hr, R as gr, S as _r, T as vr, V as yr, X as br, Y as xr, Z as Sr, a as Cr, b as wr, c as Tr, h as Er, i as ei, it as ti, p as ni, q as ri, r as ii, u as ai, w as oi, x as si } from "./CircularProgress-DVCsKxVh.js";
import { $n as ci, Ai as li, Bi as ui, C as di, Ci as fi, D as pi, Dr as mi, Er as hi, F as gi, Fi as _i, Gr as vi, Hn as yi, Hr as bi, Ir as xi, Jr as Si, Li as Ci, N as wi, Ni as Ti, Oi as H, Or as Ei, Ot as ea, Qt as ta, R as na, Ri as ra, S as ia, Si as aa, Sr as oa, T as sa, Ti as ca, Tt as la, Un as ua, Vn as da, Wn as fa, Xn as pa, Yr as ma, Zt as ha, _ as ga, b as _a, bn as va, br as ya, c as ba, cr as xa, d as Sa, f as Ca, ft as wa, g as Ta, h as Ea, i as eo, in as to, ji as no, ki as U, kr as ro, m as io, mr as ao, p as oo, pi as so, qn as co, r as lo, sr as uo, wi as fo, x as po, xn as mo, xr as ho, y as go, yn as _o, zi as vo } from "./useCopyToClipboard-BWwe7RKP.js";
import { A as yo, C as bo, E as xo, N as So, S as Co, T as wo, _ as To, b as Eo, g as es, i as ts, j as ns, l as rs, m as is, o as as, p as os, v as ss, w as cs, x as ls, y as us } from "./previewScope-BxjzohO3.js";
import { _ as ds, a as fs, b as ps, c as ms, d as hs, f as gs, g as _s, h as vs, i as ys, l as bs, m as xs, n as Ss, o as Cs, p as ws, r as Ts, s as Es, t as ec, u as tc, v as nc, y as rc } from "./Select-C7VRFbz6.js";
import { A as ic, B as ac, C as oc, D as sc, E as cc, F as lc, H as uc, I as dc, L as fc, M as pc, N as mc, O as hc, P as gc, R as _c, S as vc, T as yc, U as bc, V as xc, _ as Sc, a as Cc, b as wc, c as Tc, j as Ec, k as el, w as tl, x as nl, y as rl, z as il } from "./uiTheme-DR0kLFuk.js";
import { t as al } from "./ChevronLeftIcon-Beu6EeMy.js";
import { t as ol } from "./ChevronRightIcon-BaeblDKu.js";
import * as W from "react";
import { Children as sl, Component as cl, Fragment as ll, Suspense as ul, cloneElement as dl, createContext as fl, createElement as pl, forwardRef as ml, isValidElement as hl, lazy as gl, memo as _l, startTransition as vl, useCallback as G, useContext as K, useEffect as yl, useId as bl, useImperativeHandle as xl, useLayoutEffect as Sl, useMemo as q, useRef as J, useState as Y, useSyncExternalStore as Cl } from "react";
import { Fragment as wl, jsx as X, jsxs as Z } from "react/jsx-runtime";
import * as Tl from "react-dom";
import { createPortal as El } from "react-dom";
// src/utils/paymentSummaryFields.ts
var eu = (e) => {
	if (!e || typeof e != "object") return null;
	let t = e;
	if (typeof t.currency != "string" || !t.currency.trim() || t.currency !== t.currency.trim() || ![
		"string",
		"number",
		"bigint"
	].includes(typeof t.value)) return null;
	let n = String(t.value);
	try {
		return B(n), {
			value: n,
			currency: t.currency
		};
	} catch {
		return null;
	}
}, tu = (e, t) => {
	let n = eu(e), r = eu(t);
	return !n || !r || n.currency.toUpperCase() !== r.currency.toUpperCase() ? !1 : O(B(n.value), B(r.value)) === 0;
}, nu = (e, t, n) => e.map(({ id: e, label: r, value: i }) => ({
	id: e,
	label: t(r && r.length > 0 ? r : e),
	value: n(i)
})), ru = (e, t) => e.find((e) => e.id === t)?.value, iu = (e, t, n) => {
	if (!e) return null;
	try {
		return c({
			currency: e,
			locale: t,
			formatOptions: n
		});
	} catch {
		return null;
	}
}, au = (e) => typeof e == "string" && f(e.toUpperCase()), ou = (e, t) => (e?.currency === void 0 || au(e.currency)) && iu(t, void 0, e) !== null, su = (e, t) => {
	if (!t) return "";
	let n = S(e);
	return n === null ? "" : t.format(typeof e == "string" && /^[+-]?\d+(?:\.\d+)?$/.test(e.trim()) ? e.trim() : n);
}, cu = ({ currency: e, currencyFormatter: t, locale: n, currencyFormatOptions: r } = {}) => {
	let i = /* @__PURE__ */ new Map();
	return e && t !== void 0 && i.set(e.toUpperCase(), t), (e) => {
		if (typeof e == "string") return e;
		let t = eu(e);
		if (t) {
			let e = t.currency.toUpperCase();
			i.has(e) || i.set(e, iu(t.currency, n, r));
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
}, lu = (e, t, n, i) => {
	if (!(e instanceof Date) && typeof e != "string") return "";
	let a = r(e, { strict: !0 });
	if (!a) return "";
	if (t) try {
		return t.format(a);
	} catch {}
	return v(a, n, i);
}, uu = (e, t, n, r, i) => {
	if (w(e)) return su(e.value, t) || p(e, { locale: r });
	if (e instanceof Date) return lu(e, n, r, i);
	if (typeof e == "string") return su(e, t) || lu(e, n, r, i) || e;
	if (typeof e == "boolean") return e ? "true" : "false";
	if (typeof e == "number" || typeof e == "bigint") return e.toString();
	if (typeof e == "symbol") return e.description || "";
	if (typeof e == "function") return e.name;
	let a = su(e, t);
	if (a) return a;
	if (e == null) return "";
	if (typeof e == "object") try {
		return JSON.stringify(e);
	} catch {}
	return "";
}, du = (e, t) => Object.prototype.hasOwnProperty.call(e, t), fu = "cashierConfig", pu = [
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
], mu = [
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
	...pu
], hu = /* @__PURE__ */ new Set([...mu]), gu = /* @__PURE__ */ new Set([...Object.keys(ye), ...pu]), _u = /* @__PURE__ */ new Set([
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
]), vu = /* @__PURE__ */ new Set([
	"initialAmount",
	"locale",
	"uiSuggestAmounts"
]), yu = new Set(Object.values(he)), bu = new Set(Object.values(me)), xu = new Set(Object.values(pe)), Su = new Set(Object.values(_e)), Cu = (e) => {
	if (!e || typeof e != "object" || Array.isArray(e)) return !1;
	let t = Object.getPrototypeOf(e);
	return t === Object.prototype || t === null;
}, wu = (e) => {
	if (typeof e != "string") return !1;
	let [t = ""] = e.split(";", 1), n = t.trim().toLowerCase();
	return n === "application/json" || n.endsWith("+json");
}, Tu = (e) => Cu(e) ? Object.values(e).every((e) => typeof e == "string" || typeof e == "number" || typeof e == "boolean") : !1, Eu = (e) => Cu(e) ? Object.values(e).every((e) => typeof e == "string" || typeof e == "number") : !1, ed = (e, t, n) => _u.has(e) ? typeof t == "boolean" : vu.has(e) ? typeof t == "string" : e === "uiListStyle" ? typeof t == "string" && yu.has(t) : e === "uiPaymentTypesSort" ? t === "accounts-first" || t === "as-provided" : e === "uiComboView__PaymentTypes" ? typeof t == "string" && bu.has(t) : e === "uiBonusesStyle" ? typeof t == "string" && xu.has(t) : e === "uiSuggestAction" ? Array.isArray(t) && t.every((e) => typeof e == "string" && Su.has(e)) : e === "summaryActions" ? P(t) : e === "currencyFormatOptions" ? Tu(t) && ou(t, n) : e === "dateTimeFormatOptions" ? Tu(t) : e === "uiTheme" ? Eu(t) : e === "uiColorScheme" ? t === "calculated" || t === "light" || t === "dark" || t === "system" : !1, td = (e, t) => {
	le.warn(e, "Cashier cashierConfig asset ignored:", t);
}, nd = (e, t) => {
	t.length !== 0 && le.warn(e, "Cashier cashierConfig asset ignored keys:", t.join(", "));
}, rd = "Cashier remote config is unavailable.", id = (e, t, n = ye.currency) => {
	if (!wu(e.contentType)) {
		td(t, "contentType must be JSON");
		return;
	}
	if (!Cu(e.content)) {
		td(t, "content must be a plain object");
		return;
	}
	let r = {}, i = r, a = [];
	for (let [t, r] of Object.entries(e.content)) gu.has(t) ? hu.has(t) ? a.push(t) : ed(t, r, n) ? i[t] = r : a.push(t) : a.push(t);
	return nd(t, a), Object.keys(r).length > 0 ? r : void 0;
}, ad = (e, t, n) => {
	let r = e?.find((e) => e.name === fu);
	if (!r) throw td(t, "asset is missing"), Error(rd);
	let i = id(r, t, n);
	if (!i) throw td(t, "content does not contain accepted Cashier config keys"), Error(rd);
	return i;
}, od = (e, t, n, r) => du(e, t) ? !!e[t] : du(e, n) ? !!e[n] : r, sd = (e) => typeof e == "string" && bu.has(e), cd = (e) => typeof e == "string" && xu.has(e), ld = (e) => cd(e.uiBonusesStyle) ? e.uiBonusesStyle : ye.uiBonusesStyle, ud = (e, t) => e.includes(t) ? e : [...e, t], dd = (e, t) => e.filter((e) => e !== t), fd = (e) => typeof e == "string" && Su.has(e), pd = (e) => {
	let t = Array.isArray(e.uiSuggestAction) ? e.uiSuggestAction.filter(fd) : [...ye.uiSuggestAction];
	return du(e, "uiCancelPendingPayout") ? e.uiCancelPendingPayout === !0 ? ud(t, _e.ON_PENDING_PAYOUT_CANCEL) : dd(t, _e.ON_PENDING_PAYOUT_CANCEL) : t;
}, md = (e) => e !== me.NONE, hd = (e, t) => {
	let n = e;
	return du(n, "uiComboView__PaymentTypes") ? sd(n.uiComboView__PaymentTypes) ? n.uiComboView__PaymentTypes : t : du(n, "uiComboView__PaymentTypePicker") ? n.uiComboView__PaymentTypePicker ? me.PICKER : me.NONE : du(n, "uiAmountView__PaymentTypePicker") ? n.uiAmountView__PaymentTypePicker ? me.PICKER : me.NONE : t;
}, gd = (e) => {
	let t = od(e, "uiComboView", "uiAmountView", ye.uiComboView), n = hd(e, ye.uiComboView__PaymentTypes), r = md(n), i = od(e, "uiComboView__PaymentForm", "uiAmountView__PaymentForm", ye.uiComboView__PaymentForm), a = ld(e), o = pd(e);
	return {
		...ye,
		...e,
		uiPaymentTypesSort: e.uiPaymentTypesSort === "as-provided" ? "as-provided" : ye.uiPaymentTypesSort,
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
}, _d = /^\d*\.?\d*$/, vd = (e, t) => {
	let n = t.trim().replace(/,/g, ".");
	return _d.test(n) ? n : _d.test(e.trim()) ? e : t;
}, yd = (e, t) => t ? g(e) ?? "" : e, bd = (e) => {
	let t = L(e), n = a(t);
	if (!n) return null;
	let r = Number(n);
	return Number.isFinite(r) ? r : null;
}, xd = (e, t, n) => {
	let r = b(e, {
		min: t?.min ?? null,
		max: t?.max ?? null,
		maxBoundary: n?.maxBoundary !== null && n?.maxBoundary !== void 0 ? String(n.maxBoundary) : null
	});
	return {
		value: r.value === null ? null : bd(r.value),
		min: r.min === null ? null : bd(r.min),
		max: r.max === null ? null : bd(r.max),
		isBelowMin: r.isBelowMin,
		isAboveMax: r.isAboveMax,
		isOutOfRange: r.isOutOfRange,
		isIncomplete: r.isIncomplete
	};
}, Sd = { bodySerializer: (e) => JSON.stringify(e, (e, t) => typeof t == "bigint" ? t.toString() : t) };
Object.entries({
	$body_: "body",
	$headers_: "headers",
	$path_: "path",
	$query_: "query"
});
// ../api/src/payments/core/serverSentEvents.gen.ts
function Cd({ onRequest: e, onSseError: t, onSseEvent: n, responseTransformer: r, responseValidator: i, sseDefaultRetryDelay: a, sseMaxRetryAttempts: o, sseMaxRetryDelay: s, sseSleepFn: c, url: l, ...u }) {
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
var wd = (e) => {
	switch (e) {
		case "label": return ".";
		case "matrix": return ";";
		case "simple": return ",";
		default: return "&";
	}
}, Td = (e) => {
	switch (e) {
		case "form": return ",";
		case "pipeDelimited": return "|";
		case "spaceDelimited": return "%20";
		default: return ",";
	}
}, Ed = (e) => {
	switch (e) {
		case "label": return ".";
		case "matrix": return ";";
		case "simple": return ",";
		default: return "&";
	}
}, ef = ({ allowReserved: e, explode: t, name: n, style: r, value: i }) => {
	if (!t) {
		let t = (e ? i : i.map((e) => encodeURIComponent(e))).join(Td(r));
		switch (r) {
			case "label": return `.${t}`;
			case "matrix": return `;${n}=${t}`;
			case "simple": return t;
			default: return `${n}=${t}`;
		}
	}
	let a = wd(r), o = i.map((t) => r === "label" || r === "simple" ? e ? t : encodeURIComponent(t) : tf({
		allowReserved: e,
		name: n,
		value: t
	})).join(a);
	return r === "label" || r === "matrix" ? a + o : o;
}, tf = ({ allowReserved: e, name: t, value: n }) => {
	if (n == null) return "";
	if (typeof n == "object") throw Error("Deeply-nested arrays/objects aren’t supported. Provide your own `querySerializer()` to handle these.");
	return `${t}=${e ? n : encodeURIComponent(n)}`;
}, nf = ({ allowReserved: e, explode: t, name: n, style: r, value: i, valueOnly: a }) => {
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
	let o = Ed(r), s = Object.entries(i).map(([t, i]) => tf({
		allowReserved: e,
		name: r === "deepObject" ? `${n}[${t}]` : t,
		value: i
	})).join(o);
	return r === "label" || r === "matrix" ? o + s : s;
}, rf = /\{[^{}]+\}/g, af = ({ path: e, url: t }) => {
	let n = t, r = t.match(rf);
	if (r) for (let t of r) {
		let r = !1, i = t.substring(1, t.length - 1), a = "simple";
		i.endsWith("*") && (r = !0, i = i.substring(0, i.length - 1)), i.startsWith(".") ? (i = i.substring(1), a = "label") : i.startsWith(";") && (i = i.substring(1), a = "matrix");
		let o = e[i];
		if (o == null) continue;
		if (Array.isArray(o)) {
			n = n.replace(t, ef({
				explode: r,
				name: i,
				style: a,
				value: o
			}));
			continue;
		}
		if (typeof o == "object") {
			n = n.replace(t, nf({
				explode: r,
				name: i,
				style: a,
				value: o,
				valueOnly: !0
			}));
			continue;
		}
		if (a === "matrix") {
			n = n.replace(t, `;${tf({
				name: i,
				value: o
			})}`);
			continue;
		}
		let s = encodeURIComponent(a === "label" ? `.${o}` : o);
		n = n.replace(t, s);
	}
	return n;
}, of = ({ baseUrl: e, path: t, query: n, querySerializer: r, url: i }) => {
	let a = i.startsWith("/") ? i : `/${i}`, o = (e ?? "") + a;
	t && (o = af({
		path: t,
		url: o
	}));
	let s = n ? r(n) : "";
	return s.startsWith("?") && (s = s.substring(1)), s && (o += `?${s}`), o;
};
function sf(e) {
	let t = e.body !== void 0;
	if (t && e.bodySerializer) return "serializedBody" in e ? e.serializedBody !== void 0 && e.serializedBody !== "" ? e.serializedBody : null : e.body === "" ? null : e.body;
	if (t) return e.body;
}
// ../api/src/payments/core/auth.gen.ts
var cf = async (e, t) => {
	let n = typeof t == "function" ? await t(e) : t;
	if (n) return e.scheme === "bearer" ? `Bearer ${n}` : e.scheme === "basic" ? `Basic ${btoa(n)}` : n;
}, lf = ({ parameters: e = {}, ...t } = {}) => (n) => {
	let r = [];
	if (n && typeof n == "object") for (let i in n) {
		let a = n[i];
		if (a == null) continue;
		let o = e[i] || t;
		if (Array.isArray(a)) {
			let e = ef({
				allowReserved: o.allowReserved,
				explode: !0,
				name: i,
				style: "form",
				value: a,
				...o.array
			});
			e && r.push(e);
		} else if (typeof a == "object") {
			let e = nf({
				allowReserved: o.allowReserved,
				explode: !0,
				name: i,
				style: "deepObject",
				value: a,
				...o.object
			});
			e && r.push(e);
		} else {
			let e = tf({
				allowReserved: o.allowReserved,
				name: i,
				value: a
			});
			e && r.push(e);
		}
	}
	return r.join("&");
}, uf = (e) => {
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
}, df = (e, t) => t ? !!(e.headers.has(t) || e.query?.[t] || e.headers.get("Cookie")?.includes(`${t}=`)) : !1;
async function ff(e) {
	for (let t of e.security ?? []) {
		if (df(e, t.name)) continue;
		let n = await cf(t, e.auth);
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
var pf = (e) => of({
	baseUrl: e.baseUrl,
	path: e.path,
	query: e.query,
	querySerializer: typeof e.querySerializer == "function" ? e.querySerializer : lf(e.querySerializer),
	url: e.url
}), mf = (e, t) => {
	let n = {
		...e,
		...t
	};
	return n.baseUrl?.endsWith("/") && (n.baseUrl = n.baseUrl.substring(0, n.baseUrl.length - 1)), n.headers = gf(e.headers, t.headers), n;
}, hf = (e) => {
	let t = [];
	return e.forEach((e, n) => {
		t.push([n, e]);
	}), t;
}, gf = (...e) => {
	let t = new Headers();
	for (let n of e) {
		if (!n) continue;
		let e = n instanceof Headers ? hf(n) : Object.entries(n);
		for (let [n, r] of e) if (r === null) t.delete(n);
		else if (Array.isArray(r)) for (let e of r) t.append(n, e);
		else r !== void 0 && t.set(n, typeof r == "object" ? JSON.stringify(r) : r);
	}
	return t;
}, _f = class {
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
}, vf = () => ({
	error: new _f(),
	request: new _f(),
	response: new _f()
}), yf = lf({
	allowReserved: !1,
	array: {
		explode: !0,
		style: "form"
	},
	object: {
		explode: !0,
		style: "deepObject"
	}
}), bf = { "Content-Type": "application/json" }, xf = (e = {}) => ({
	...Sd,
	headers: bf,
	parseAs: "auto",
	querySerializer: yf,
	...e
}), Sf = (e = {}) => {
	let t = mf(xf(), e), n = () => ({ ...t }), r = (e) => (t = mf(t, e), n()), i = vf(), a = async (e) => {
		let n = {
			...t,
			...e,
			fetch: e.fetch ?? t.fetch ?? globalThis.fetch,
			headers: gf(t.headers, e.headers),
			serializedBody: void 0
		};
		n.security && await ff(n), n.requestValidator && await n.requestValidator(n), n.body !== void 0 && n.bodySerializer && (n.serializedBody = n.bodySerializer(n.body)), (n.body === void 0 || n.serializedBody === "") && n.headers.delete("Content-Type");
		let r = n;
		return {
			opts: r,
			url: pf(r)
		};
	}, o = async (e) => {
		let n = e.throwOnError ?? t.throwOnError, r = e.responseStyle ?? t.responseStyle, o, s;
		try {
			let { opts: t, url: n } = await a(e), r = {
				redirect: "follow",
				...t,
				body: sf(t)
			};
			o = new Request(n, r);
			for (let e of i.request.fns) e && (o = await e(o, t));
			s = await (0, t.fetch)(o);
			for (let e of i.response.fns) e && (s = await e(s, o, t));
			let c = {
				request: o,
				response: s
			};
			if (s.ok) {
				let e = (t.parseAs === "auto" ? uf(s.headers.get("Content-Type")) : t.parseAs) ?? "json", n;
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
						...c
					};
				}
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
						...c
					};
				}
				return e === "json" && (t.responseValidator && await t.responseValidator(n), t.responseTransformer && (n = await t.responseTransformer(n))), t.responseStyle === "data" ? n : {
					data: n,
					...c
				};
			}
			let l = await s.text(), u;
			try {
				u = JSON.parse(l);
			} catch {}
			throw u ?? l;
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
		return Cd({
			...n,
			body: n.body,
			method: e,
			onRequest: async (e, t) => {
				let r = new Request(e, t);
				for (let e of i.request.fns) e && (r = await e(r, n));
				return r;
			},
			serializedBody: sf(n),
			url: r
		});
	};
	return {
		buildUrl: (e) => pf({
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
}, Cf = Sf(xf({ baseUrl: "https://api.example.com" })), wf = (e) => (e.lastSuccessful &&= new Date(e.lastSuccessful), e), Tf = (e) => (e.paymentTypes &&= e.paymentTypes.map((e) => wf(e)), e), Ef = async (e) => e = Tf(e), ep = async (e) => e = Tf(e), tp = (e) => (e.createdAt = new Date(e.createdAt), e), np = (e) => (e.payments = e.payments.map((e) => tp(e)), e), rp = async (e) => e = np(e), ip = (e) => (e.client ?? Cf).get({
	responseTransformer: Ef,
	url: "/payment-types",
	...e
}), ap = (e) => (e.client ?? Cf).post({
	responseTransformer: ep,
	url: "/payment-types",
	...e,
	headers: {
		"Content-Type": "application/json",
		...e.headers
	}
}), op = (e) => (e.client ?? Cf).post({
	url: "/payment/{paymentType}/{method}",
	...e,
	headers: {
		"Content-Type": "application/json",
		...e.headers
	}
}), sp = (e) => (e.client ?? Cf).get({
	url: "/payment/status/{paymentId}",
	...e
}), cp = (e) => (e.client ?? Cf).get({
	url: "/payment/summary/{paymentId}",
	...e
}), lp = (e) => (e.client ?? Cf).get({
	responseTransformer: rp,
	url: "/payment/history",
	...e
}), up = (e) => (e.client ?? Cf).post({
	url: "/payment/{paymentId}/cancel",
	...e
}), dp = (e) => (e.client ?? Cf).get({
	url: "/i18n",
	...e
}), fp = (e) => (e.client ?? Cf).post({
	url: "/wallet-token",
	...e,
	headers: {
		"Content-Type": "application/json",
		...e.headers
	}
}), pp = (e) => (e.client ?? Cf).post({
	url: "/account/delete",
	...e
}), mp = (e) => typeof e == "string" ? e.length > 0 ? [e] : [] : e ?? [], hp = (e, t) => {
	let n = "";
	for (let r of mp(t)) {
		if (typeof r != "string" || r.length === 0) continue;
		n = r;
		let t = e[r];
		if (typeof t == "string" && t.length > 0) return t;
	}
	return n;
}, gp = ({ merchantId: e, locale: t }) => [
	"cashier",
	"i18n",
	e,
	t
], _p = (e, t) => ({
	queryKey: gp(e),
	queryFn: ({ signal: n }) => vp(e, t, n),
	retry: !1,
	staleTime: 6e5,
	gcTime: 18e5
}), vp = async ({ merchantId: e, locale: t }, n, r) => {
	let { data: i, error: a } = await dp({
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
}, yp = fl(null), bp = () => K(yp), xp = class {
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
}, Sp = new class extends xp {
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
}(), Cp = {
	setTimeout: (e, t) => setTimeout(e, t),
	clearTimeout: (e) => clearTimeout(e),
	setInterval: (e, t) => setInterval(e, t),
	clearInterval: (e) => clearInterval(e)
}, wp = new class {
	#e = Cp;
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
}(), Tp = typeof window > "u" || "Deno" in globalThis;
function Ep() {}
function em(e, t) {
	return typeof e == "function" ? e(t) : e;
}
function tm(e) {
	return typeof e == "number" && e >= 0 && e !== 1e400;
}
function nm(e, t) {
	return Math.max(e + (t || 0) - Date.now(), 0);
}
function rm(e, t) {
	return typeof e == "function" ? e(t) : e;
}
function im(e, t) {
	let { type: n = "all", exact: r, fetchStatus: i, predicate: a, queryKey: o, stale: s } = e;
	if (o) {
		if (r) {
			if (t.queryHash !== om(o, t.options)) return !1;
		} else if (!cm(t.queryKey, o)) return !1;
	}
	if (n !== "all") {
		let e = t.isActive();
		if (n === "active" && !e || n === "inactive" && e) return !1;
	}
	return !(typeof s == "boolean" && t.isStale() !== s || i && i !== t.state.fetchStatus || a && !a(t));
}
function am(e, t) {
	let { exact: n, status: r, predicate: i, mutationKey: a } = e;
	if (a) {
		if (!t.options.mutationKey) return !1;
		if (n) {
			if (sm(t.options.mutationKey) !== sm(a)) return !1;
		} else if (!cm(t.options.mutationKey, a)) return !1;
	}
	return !(r && t.state.status !== r || i && !i(t));
}
function om(e, t) {
	return (t?.queryKeyHashFn || sm)(e);
}
function sm(e) {
	return JSON.stringify(e, (e, t) => pm(t) ? Object.keys(t).sort().reduce((e, n) => (e[n] = t[n], e), {}) : t);
}
function cm(e, t) {
	if (e === t) return !0;
	if (typeof e != typeof t) return !1;
	if (e && t && typeof e == "object" && typeof t == "object") {
		if (Array.isArray(e) && Array.isArray(t)) {
			if (t.length > e.length) return !1;
			for (let n = 0; n < t.length; n++) if (!cm(e[n], t[n])) return !1;
			return !0;
		}
		let n = Object.keys(t);
		for (let r of n) if (!cm(e[r], t[r])) return !1;
		return !0;
	}
	return !1;
}
var lm = Object.prototype.hasOwnProperty;
function um(e, t, n = 0) {
	if (e === t) return e;
	if (n > 500) return t;
	let r = fm(e) && fm(t);
	if (!r && !(pm(e) && pm(t))) return t;
	let i = (r ? e : Object.keys(e)).length, a = r ? t : Object.keys(t), o = a.length, s = r ? Array(o) : {}, c = 0;
	for (let l = 0; l < o; l++) {
		let o = r ? l : a[l], u = e[o], d = t[o];
		if (u === d) {
			s[o] = u, (r ? l < i : lm.call(e, o)) && c++;
			continue;
		}
		if (u === null || d === null || typeof u != "object" || typeof d != "object") {
			s[o] = d;
			continue;
		}
		let f = um(u, d, n + 1);
		s[o] = f, f === u && c++;
	}
	return i === o && c === i ? e : s;
}
function dm(e, t) {
	if (!t || Object.keys(e).length !== Object.keys(t).length) return !1;
	for (let n of Object.keys(e)) if (!lm.call(t, n) || e[n] !== t[n]) return !1;
	return !0;
}
function fm(e) {
	return Array.isArray(e) && e.length === Object.keys(e).length;
}
function pm(e) {
	if (!mm(e)) return !1;
	let t = Object.getPrototypeOf(e), n = t?.constructor;
	if (n === void 0) return !0;
	if (typeof n != "function") return !1;
	let r = n.prototype;
	return !(!mm(r) || !r.hasOwnProperty("isPrototypeOf") || t !== Object.prototype);
}
function mm(e) {
	return Object.prototype.toString.call(e) === "[object Object]";
}
function hm(e, t, n) {
	if (typeof n.structuralSharing == "function") return n.structuralSharing(e, t);
	if (n.structuralSharing !== !1) {
		if (process.env.NODE_ENV !== "production") try {
			return um(e, t);
		} catch (e) {
			throw console.error(`Structural sharing requires data to be JSON serializable. To fix this, turn off structuralSharing or return JSON-serializable data from your queryFn. [${n.queryHash}]: ${e}`), e;
		}
		return um(e, t);
	}
	return t;
}
function gm(e) {
	return e;
}
function _m(e, t, n = 0) {
	let r = [...e, t];
	return n && r.length > n ? r.slice(-n) : r;
}
function vm(e, t, n = 0) {
	let r = [t, ...e];
	return n && r.length > n ? r.slice(0, n) : r;
}
var ym = Symbol();
function bm(e, t) {
	return process.env.NODE_ENV !== "production" && e.queryFn === ym && console.error(`Attempted to invoke queryFn when set to skipToken. This is likely a configuration error. Query hash: '${e.queryHash}'`), !e.queryFn && t?.initialPromise ? () => t.initialPromise : !e.queryFn || e.queryFn === ym ? () => Promise.reject(/* @__PURE__ */ Error(`Missing queryFn: '${e.queryHash}'`)) : e.queryFn;
}
function xm(e, t) {
	return typeof e == "function" ? e(...t) : !!e;
}
var Sm = Symbol();
function Cm(e, t, n, r) {
	let i = !1, a;
	return Object.defineProperties(e, {
		[Sm]: { value: r },
		signal: {
			enumerable: !0,
			get: () => (a ??= t(), i || (i = !0, a.aborted ? n() : a.addEventListener("abort", n, { once: !0 })), a)
		}
	}), e;
}
// ../../node_modules/@tanstack/query-core/build/modern/environmentManager.js
var wm = () => Tp, Tm = () => wm();
// ../../node_modules/@tanstack/query-core/build/modern/infiniteQueryBehavior.js
function Em(e) {
	return { onFetch: (t, n) => {
		let r = t.options, i = t.fetchOptions?.meta?.fetchMore?.direction, a = t.state.data?.pages || [], o = t.state.data?.pageParams || [], s = {
			pages: [],
			pageParams: []
		}, c = 0, l = async () => {
			let n = !1, l = t, u = (e) => {
				Cm(e, () => t.signal, () => n = !0, l[Sm]);
			}, d = bm(t.options, t.fetchOptions), f = async (e, r, i) => {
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
				})(), o = await d(a), { maxPages: s } = t.options, c = i ? vm : _m;
				return {
					pages: c(e.pages, o, s),
					pageParams: c(e.pageParams, r, s)
				};
			};
			if (i && a.length) {
				let e = i === "backward", t = e ? th : eh, n = {
					pages: a,
					pageParams: o
				};
				s = await f(n, t(r, n), e);
			} else {
				let t = e ?? a.length;
				do {
					let e = c === 0 ? o[0] === void 0 ? r.initialPageParam : o[0] : eh(r, s);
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
function eh(e, { pages: t, pageParams: n }) {
	let r = t.length - 1;
	return t.length > 0 ? e.getNextPageParam(t[r], t, n[r], n) : void 0;
}
function th(e, { pages: t, pageParams: n }) {
	return t.length > 0 ? e.getPreviousPageParam?.(t[0], t, n[0], n) : void 0;
}
// ../../node_modules/@tanstack/query-core/build/modern/notifyManager.js
var nh = function(e) {
	setTimeout(e, 0);
}, rh = function() {
	let e = [], t = 0, n = (e) => {
		e();
	}, r = (e) => {
		e();
	}, i = nh, a = (r) => {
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
				--t || o();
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
}(), ih = class {
	#e;
	destroy() {
		this.clearGcTimeout();
	}
	scheduleGc() {
		this.clearGcTimeout(), tm(this.gcTime) && (this.#e = wp.setTimeout(() => {
			this.optionalRemove();
		}, this.gcTime));
	}
	updateGcTime(e) {
		this.gcTime = Math.max(this.gcTime || 0, e ?? (Tm() ? 1e400 : 3e5));
	}
	clearGcTimeout() {
		this.#e !== void 0 && (wp.clearTimeout(this.#e), this.#e = void 0);
	}
}, ah = new class extends xp {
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
function oh(e) {
	return Math.min(1e3 * 2 ** e, 3e4);
}
function sh(e) {
	return (e ?? "online") !== "online" || ah.isOnline();
}
var ch = class extends Error {
	constructor(e) {
		super("CancelledError"), this.revert = e?.revert, this.silent = e?.silent;
	}
};
function lh(e) {
	let t = !1, n = 0, r, i = "pending", a, o, s = new Promise((e, t) => {
		a = e, o = t;
	});
	s.catch(Ep);
	let c = () => i !== "pending", l = (t) => {
		if (!c()) {
			let n = new ch(t);
			h(n), e.onCancel?.(n);
		}
	}, u = () => {
		t = !0;
	}, d = () => {
		t = !1;
	}, f = () => Sp.isFocused() && (e.networkMode === "always" || ah.isOnline()) && e.canRun(), p = () => sh(e.networkMode) && e.canRun(), m = (e) => {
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
			let i = e.retry ?? (Tm() ? 0 : 3), a = e.retryDelay ?? oh, o = typeof a == "function" ? a(n, r) : a, s = i === !0 || typeof i == "number" && n < i || typeof i == "function" && i(n, r);
			t || !s ? h(r) : (n++, e.onFail?.(n, r), function(e) {
				return new Promise((t) => {
					wp.setTimeout(t, e);
				});
			}(o).then(() => c() || f() ? void 0 : g(f)).then(() => {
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
var uh = class extends ih {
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
		super(), this.#c = !1, this.#s = e.defaultOptions, this.setOptions(e.options), this.observers = [], this.#i = e.client, this.#r = this.#i.getQueryCache(), this.queryKey = e.queryKey, this.queryHash = e.queryHash, this.#t = ph(this.options), this.state = e.state ?? this.#t, this.scheduleGc();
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
			let e = ph(this.options);
			e.data !== void 0 && (this.setState(fh(e.data, e.dataUpdatedAt)), this.#t = e);
		}
	}
	optionalRemove() {
		!this.observers.length && this.state.fetchStatus === "idle" && this.#r.remove(this);
	}
	setData(e, t) {
		let n = hm(this.state.data, e, this.options);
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
		return this.#a?.cancel(e), t ? t.then(Ep).catch(Ep) : Promise.resolve();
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
		return this.observers.some((e) => rm(e.options.enabled, this) !== !1);
	}
	isDisabled() {
		return this.getObserversCount() > 0 ? !this.isActive() : this.options.queryFn === ym || !this.isFetched();
	}
	isFetched() {
		return this.state.dataUpdateCount + this.state.errorUpdateCount > 0;
	}
	isStatic() {
		return this.state.data !== void 0 && this.getObserversCount() > 0 && this.observers.some((e) => rm(e.options.staleTime, this) === "static");
	}
	isStale() {
		return this.getObserversCount() > 0 ? this.observers.some((e) => e.getCurrentResult().isStale) : this.state.data === void 0 || this.state.isInvalidated;
	}
	isStaleByTime(e = 0) {
		return this.state.data === void 0 ? !0 : e === "static" ? !1 : this.state.isInvalidated ? !0 : !nm(this.state.dataUpdatedAt, e);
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
				[Sm]: {
					value: n.signal,
					enumerable: !0
				},
				signal: {
					enumerable: !0,
					get: () => (this.#c = !0, n.signal)
				}
			});
		}, i = () => {
			let e = bm(this.options, t), n = (() => {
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
		(this.#e === "infinite" ? Em(this.options.pages) : this.options.behavior)?.onFetch(a, this), this.#n = this.state, (this.state.fetchStatus === "idle" || this.state.fetchMeta !== a.fetchOptions?.meta) && this.#l({
			type: "fetch",
			meta: a.fetchOptions?.meta
		});
		let o = this.#a = lh({
			initialPromise: t?.initialPromise,
			fn: a.fetchFn,
			onCancel: (e) => {
				e instanceof ch && e.revert && this.setState({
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
				if (e instanceof ch) {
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
					...dh(t.data, this.options),
					fetchMeta: e.meta ?? null
				};
				case "success": {
					let n = {
						...t,
						...fh(e.data, e.dataUpdatedAt),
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
		this.state = t(this.state), rh.batch(() => {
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
function dh(e, t) {
	return {
		fetchFailureCount: 0,
		fetchFailureReason: null,
		fetchStatus: sh(t.networkMode) ? "fetching" : "paused",
		...e === void 0 && {
			error: null,
			status: "pending"
		}
	};
}
function fh(e, t) {
	return {
		data: e,
		dataUpdatedAt: t ?? Date.now(),
		error: null,
		isInvalidated: !1,
		status: "success"
	};
}
function ph(e) {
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
var mh = class extends xp {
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
		this.listeners.size === 1 && (this.#t.addObserver(this), hh(this.#t, this.options) ? this.#m() : this.updateResult(), this.#y());
	}
	onUnsubscribe() {
		this.hasListeners() || this.destroy();
	}
	shouldFetchOnReconnect() {
		return gh(this.#t, this.options, this.options.refetchOnReconnect);
	}
	shouldFetchOnWindowFocus() {
		return gh(this.#t, this.options, this.options.refetchOnWindowFocus);
	}
	destroy() {
		this.listeners = /* @__PURE__ */ new Set(), this.#b(), this.#x(), this.#t.removeObserver(this);
	}
	setOptions(e) {
		let t = this.options, n = this.#t;
		if (this.options = this.#e.defaultQueryOptions(e), this.options.enabled !== void 0 && typeof this.options.enabled != "boolean" && typeof this.options.enabled != "function" && typeof rm(this.options.enabled, this.#t) != "boolean") throw Error("Expected enabled to be a boolean or a callback that returns a boolean");
		this.#S(), this.#t.setOptions(this.options), t._defaulted && !dm(this.options, t) && this.#e.getQueryCache().notify({
			type: "observerOptionsUpdated",
			query: this.#t,
			observer: this
		});
		let r = this.hasListeners();
		r && _h(this.#t, n, this.options, t) && this.#m(), this.updateResult(), r && (this.#t !== n || rm(this.options.enabled, this.#t) !== rm(t.enabled, this.#t) || rm(this.options.staleTime, this.#t) !== rm(t.staleTime, this.#t)) && this.#g();
		let i = this.#_();
		r && (this.#t !== n || rm(this.options.enabled, this.#t) !== rm(t.enabled, this.#t) || i !== this.#f) && this.#v(i);
	}
	getOptimisticResult(e) {
		let t = this.#e.getQueryCache().build(this.#e, e), n = this.createResult(t, e);
		return dm(this.getCurrentResult(), n) || (this.#r = n, this.#a = this.options, this.#i = this.#t.state), n;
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
		return e?.throwOnError || (t = t.catch(Ep)), t;
	}
	#h(e) {
		return !Tm() && rm(this.options.enabled, this.#t) !== !1 && tm(e);
	}
	#g() {
		this.#b();
		let e = rm(this.options.staleTime, this.#t);
		if (this.#r.isStale || !this.#h(e)) return;
		let t = nm(this.#r.dataUpdatedAt, e) + 1;
		this.#u = wp.setTimeout(() => {
			this.#r.isStale || this.updateResult();
		}, t);
	}
	#_() {
		return rm(this.options.refetchInterval, this.#t) ?? !1;
	}
	#v(e) {
		this.#x(), this.#f = e, this.#f !== 0 && this.#h(this.#f) && (this.#d = wp.setInterval(() => {
			(this.options.refetchIntervalInBackground || Sp.isFocused()) && this.#m();
		}, this.#f));
	}
	#y() {
		this.#g(), this.#v(this.#_());
	}
	#b() {
		this.#u !== void 0 && (wp.clearTimeout(this.#u), this.#u = void 0);
	}
	#x() {
		this.#d !== void 0 && (wp.clearInterval(this.#d), this.#d = void 0);
	}
	createResult(e, t) {
		let n = this.#t, r = this.options, i = this.#r, a = this.#i, o = this.#a, s = e === n ? this.#n : e.state, { state: c } = e, l = { ...c }, u = !1, d;
		if (t._optimisticResults) {
			let i = this.hasListeners(), a = !i && hh(e, t), o = i && _h(e, n, t, r);
			(a || o) && (l = {
				...l,
				...dh(c.data, e.options)
			}), t._optimisticResults === "isRestoring" && (l.fetchStatus = "idle");
		}
		let { error: f, errorUpdatedAt: p, status: m } = l;
		d = l.data;
		let h = !1;
		if (t.placeholderData !== void 0 && d === void 0 && m === "pending") {
			let e;
			i?.isPlaceholderData && t.placeholderData === o?.placeholderData ? (e = i.data, h = !0) : e = typeof t.placeholderData == "function" ? t.placeholderData(this.#l?.state.data, this.#l) : t.placeholderData, e !== void 0 && (m = "success", d = hm(i?.data, e, t), u = !0);
		}
		if (t.select && d !== void 0 && !h) {
			if (i && d === a?.data && t.select === this.#s) d = this.#c;
			else try {
				this.#s = t.select, d = t.select(d), d = hm(i?.data, d, t), this.#c = d, this.#o = null;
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
			isStale: vh(e, t),
			refetch: this.refetch,
			isEnabled: rm(t.enabled, e) !== !1
		};
	}
	updateResult() {
		let e = this.#r, t = this.createResult(this.#t, this.options);
		if (this.#i = this.#t.state, this.#a = this.options, this.#i.data !== void 0 && (this.#l = this.#t), dm(t, e)) return;
		this.#r = t;
		let n = (() => {
			if (!e) return !0;
			let { notifyOnChangeProps: t } = this.options, n = typeof t == "function" ? t() : t;
			if (n === "all" || !n && !this.#p.size || this.options.throwOnError && this.#r.error !== e.error) return !0;
			for (let t of n ?? this.#p) if (this.#r[t] !== e[t]) return !0;
			return !1;
		})();
		rh.batch(() => {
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
function hh(e, t) {
	return function(e, t) {
		return rm(t.enabled, e) !== !1 && e.state.data === void 0 && (e.state.status !== "error" || rm(t.retryOnMount, e) !== !1);
	}(e, t) || e.state.data !== void 0 && gh(e, t, t.refetchOnMount);
}
function gh(e, t, n) {
	if (rm(t.enabled, e) !== !1 && rm(t.staleTime, e) !== "static") {
		let r = rm(n, e);
		return r === "always" || r !== !1 && vh(e, t);
	}
	return !1;
}
function _h(e, t, n, r) {
	return (e !== t || rm(r.enabled, e) === !1) && (!n.suspense || e.state.status !== "error") && vh(e, n);
}
function vh(e, t) {
	return rm(t.enabled, e) !== !1 && e.isStaleByTime(rm(t.staleTime, e));
}
// ../../node_modules/@tanstack/query-core/build/modern/mutation.js
var yh = class extends ih {
	#e;
	#t;
	#n;
	#r;
	constructor(e) {
		super(), this.#e = e.client, this.mutationId = e.mutationId, this.#n = e.mutationCache, this.#t = [], this.state = e.state || bh(), this.setOptions(e.options), this.scheduleGc();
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
		}, r = this.#r = lh({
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
		this.state = t(this.state), rh.batch(() => {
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
function bh() {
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
var xh = class extends xp {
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
		this.options = this.#e.defaultMutationOptions(e), dm(this.options, t) || this.#e.getMutationCache().notify({
			type: "observerOptionsUpdated",
			mutation: this.#n,
			observer: this
		}), t?.mutationKey && this.options.mutationKey && sm(t.mutationKey) !== sm(this.options.mutationKey) ? this.reset() : this.#n?.state.status === "pending" && this.#n.setOptions(this.options);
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
		let e = this.#n?.state ?? bh();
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
		rh.batch(() => {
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
function Sh(e, t) {
	let n = new Set(t);
	return e.filter((e) => !n.has(e));
}
var Ch = class extends xp {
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
		rh.batch(() => {
			let e = this.#i, t = this.#p(this.#n);
			t.forEach((e) => e.observer.setOptions(e.defaultedQueryOptions));
			let n = t.map((e) => e.observer), r = n.map((e) => e.getCurrentResult()), i = e.length !== n.length, a = n.some((t, n) => t !== e[n]), o = i || a, s = o ? !0 : r.some((e, t) => {
				let n = this.#t[t];
				return !n || !dm(e, n);
			});
			(o || s) && (o && (this.#l = t, this.#i = n), this.#t = r, this.hasListeners() && (o && (Sh(e, n).forEach((e) => {
				e.destroy();
			}), Sh(n, e).forEach((e) => {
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
			return (this.#t !== this.#s || i || t !== this.#o) && (this.#o = t, this.#s = this.#t, n !== void 0 && (this.#c = n), this.#a = um(this.#a, t(e))), this.#a;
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
			let r = this.#e.defaultQueryOptions(e), i = t.get(r.queryHash)?.shift() ?? new mh(this.#e, r);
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
			(e || t !== n) && rh.batch(() => {
				this.listeners.forEach((e) => {
					e(this.#t);
				});
			});
		}
	}
}, wh = (e) => typeof e == "string" ? e.length ? [e] : [] : e ?? [], Th = (e) => e?.invalidMessageKeys ?? e?.invalidMessage, Eh = "This field is required", eg = "Invalid value", tg = (e, t, n) => {
	let r = wh(e).filter((e) => typeof e == "string" && e.trim().length > 0);
	if (r.length === 0) return t;
	let i = n(r);
	return i.length > 0 ? i : t;
}, ng = (e, t) => {
	if (!e || e.length === 0) return [];
	let n = [];
	for (let r of e) {
		let e = r.pattern;
		if (typeof e == "string" && e.length !== 0) try {
			n.push({
				regex: new RegExp(e),
				message: tg(Th(r), eg, t)
			});
		} catch (t) {
			if (process.env.NODE_ENV !== "production") {
				let n = t instanceof Error ? t.message : String(t);
				console.warn("[Cashier] Invalid validation pattern \"%s\": %s", e, n);
			}
		}
	}
	return n;
}, rg = (e, t, n) => {
	if (!t) return;
	let r = !!t.required?.value, i = !!t.iban?.value, a = tg(Th(t.required), Eh, n), o = tg(Th(t.iban), eg, n), s = ng(t.rules, n);
	if (!r && !i && s.length === 0) return;
	if (e == null) return r ? a : void 0;
	let c = null;
	if (typeof e == "string" ? c = e : (typeof e == "number" || typeof e == "boolean") && (c = String(e)), c === null || mt(c).length === 0) return r ? a : void 0;
	if (Array.from(c).length > 512) return s[0]?.message ?? eg;
	let l = i ? m(c) : c;
	for (let e of s) if (!e.regex.test(l)) return e.message;
	if (i && !F(c)) return o;
}, ig = (e) => e === void 0 ? "" : typeof e == "boolean" ? e ? "true" : "false" : e, ag = (e) => e === !0 || e === "true", og = (e) => Object.entries(e).reduce((e, [t, n]) => (e[t] = ig(n), e), {}), sg = /* @__PURE__ */ new Set(["display", "qrcode"]), cg = "select", lg = (e) => e.type === cg ? e.options?.[0]?.value : void 0, ug = (e, t) => (e ?? []).reduce((e, n) => {
	let r = n.id;
	return !r || n.type && sg.has(n.type) || (e[r] = t[r] ?? n.defaultValue ?? lg(n) ?? ""), e;
}, {}), dg = (e) => e.length > 0 && e.every(({ type: e }) => e !== void 0 && sg.has(e)), fg = (e) => typeof e == "string" ? mt(e).length > 0 : e === !0, pg = (e) => e ? typeof e == "string" ? g(e) !== null : Array.isArray(e) ? e.some(pg) : typeof e == "object" && Object.values(e).some(pg) : !1, mg = /* @__PURE__ */ new WeakMap(), hg = (e, t) => {
	process.env.NODE_ENV !== "production" && console.warn("[Cashier] Invalid field override guard pattern \"%s\": %s", e, t);
}, gg = (e) => {
	let t = mg.get(e);
	if (t) return t;
	let n = St(e, { onInvalidPattern: hg });
	return mg.set(e, n), n;
}, _g = (e, t) => {
	let n = e.overrides;
	return !n || n.length === 0 ? e : yn(e, gg(n), t);
}, vg = (e, t) => (e ?? []).map((e) => _g(e, t)), yg = (e, t) => !e.id || e.hidden || !e.overrides?.length || e.type && sg.has(e.type) ? !1 : _g(e, t).hidden === !0, bg = (e, t) => (e ?? []).reduce((e, n) => (yg(n, t) && n.id && e.add(n.id), e), /* @__PURE__ */ new Set()), xg = (e, t, n) => {
	let r = /* @__PURE__ */ new Map();
	for (let { fieldId: t, value: i } of e) n.has(t) || r.set(t, i);
	for (let { fieldId: e, value: n } of t) r.set(e, n);
	return Array.from(r, ([e, t]) => ({
		fieldId: e,
		value: t
	}));
}, Sg = (e, t) => (e ?? []).reduce((e, n) => {
	let r = n.id;
	if (!r || !yg(n, t)) return e;
	let i = n.defaultValue ?? "";
	return ig(t[r]) === i || e.push({
		fieldId: r,
		value: i
	}), e;
}, []), Cg = (e, t) => (e ?? []).some((e) => {
	let n = e.id;
	return !n || !_g(e, t).validation?.required?.value ? !1 : !fg(t[n]);
}), wg = (e, t, n) => (e ?? []).reduce((e, r) => {
	let i = r.id;
	if (!i) return e;
	let a = rg(t[i], _g(r, t).validation, n);
	return a && (e[i] = a), e;
}, {}), Tg = (e, t) => {
	if (!e) return;
	let n = {};
	return e.required && (n.required = {
		value: e.required.value,
		invalidMessage: t(Th(e.required))
	}), e.rules && (n.rules = e.rules.map((e) => ({
		pattern: e.pattern,
		invalidMessage: t(Th(e))
	}))), e.luhn && (n.luhn = {
		value: e.luhn.value,
		invalidMessage: t(Th(e.luhn))
	}), e.iban && (n.iban = {
		value: e.iban.value,
		invalidMessage: t(Th(e.iban))
	}), e.expiryDate && (n.expiryDate = {
		value: e.expiryDate.value,
		...e.expiryDate.maxFutureYears === void 0 ? {} : { maxFutureYears: e.expiryDate.maxFutureYears },
		invalidMessage: t(Th(e.expiryDate))
	}), n;
}, Eg = (e, t) => {
	if (!e || e.length === 0) return;
	let n = e.reduce((e, n) => {
		let r = n.set?.rule, i = n.set?.required;
		return !r && !i || e.push({
			when: n.when,
			set: {
				...r ? { rule: {
					pattern: r.pattern,
					invalidMessage: t(Th(r))
				} } : {},
				...i ? { required: {
					value: i.value,
					invalidMessage: t(Th(i))
				} } : {}
			}
		}), e;
	}, []);
	return n.length > 0 ? n : void 0;
}, e_ = (e) => {
	if (e === void 0 || e.trim() === "") return null;
	let t = e.trim();
	return /^-?(?:\d+(?:\.\d+)?|\.\d+)$/.test(t) ? t.startsWith("-.") ? t.replace("-.", "-0.") : t.startsWith(".") ? `0${t}` : t : !1;
}, t_ = (e, t = {}) => {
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
	if (V(r, "0") <= 0) return {
		status: "nonPositive",
		isValid: !1,
		amount: r
	};
	let i = t.field;
	if (i && wg([{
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
	let a = e_(t.limits?.min), o = e_(t.limits?.max), s = e_(t.maxBoundary == null ? void 0 : t.maxBoundary.toLocaleString("en-US", {
		useGrouping: !1,
		maximumFractionDigits: 20
	}));
	if (a === !1 || o === !1 || s === !1) return {
		status: "invalid",
		isValid: !1,
		amount: r
	};
	let c = s !== null && (o === null || V(s, o) < 0) ? "boundary" : "limit", l = [o, s].find((e) => e?.startsWith("-") && V(e.slice(1), "0") > 0);
	if (l) return {
		status: "aboveMax",
		isValid: !1,
		amount: r,
		min: a,
		max: l,
		maxSource: c
	};
	let u = b(r, {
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
}, n_ = (e) => {
	switch (e.status) {
		case "empty": return "error.amount_required";
		case "incomplete":
		case "invalid": return "error.amount_invalid";
		case "nonPositive": return "error.amount_must_be_positive";
		case "belowMin": return "error.amount_below_limit";
		case "aboveMax": return "error.amount_above_limit";
		case "gap": return e.ranges?.length === 0 ? "error.amount_no_supported_range" : "error.amount_unsupported_ranges";
	}
}, r_ = () => {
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
}, i_ = (e, t, n = "accounts-first") => {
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
}, a_ = (e) => {
	let t = 0x811c9dc5;
	for (let n = 0; n < e.length; n++) t = Math.imul(t ^ e.charCodeAt(n), 16777619);
	return (t >>> 0).toString(36);
}, o_ = 0, s_ = () => {
	let e = (++o_).toString(36), t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Set(), i = 0;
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
					let t = d.get(a.legacyId) === 1 ? a.legacyId : `${a.legacyId}_s_${a_(g)}`;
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
}, c_ = "select", l_ = (e) => typeof e == "string" ? e : typeof e == "boolean" ? String(e) : "", u_ = (e, t) => !e || e.length === 0 || e.includes(t), d_ = (e, t) => {
	let n = e.dependsOn;
	if (!n) return { visible: !0 };
	let r = l_(t[n]);
	if (e.type === c_) {
		let n = (e.options ?? []).filter((e) => u_(e.when, r));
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
		let i = l_(t[e.id ?? ""]);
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
}, f_ = (e, t) => (e ?? []).reduce((e, n) => {
	let r = n.id;
	if (!r || !n.dependsOn) return e;
	let { forcedValue: i } = d_(n, t);
	return i === void 0 || l_(t[r]) === i || e.push({
		fieldId: r,
		value: i
	}), e;
}, []), p_ = (e, t) => (e ?? []).filter((e) => !e.dependsOn || d_(e, t).visible), m_ = (e) => typeof e == "string" ? e : typeof e == "boolean" ? String(e) : "", h_ = (e, t) => {
	let n = e.variantKeyFields, r = e.variants;
	if (!n?.length || !r?.length) return;
	let i = n.map((e) => m_(t[e]));
	if (!i.some((e) => e === "")) return r.find((e) => e.match.length === i.length && e.match.every((e, t) => e === i[t]));
}, g_ = (e, t) => {
	if (!e.variantKeyFields?.length) return e;
	let n = h_(e, t);
	return {
		...e,
		defaultValue: n?.defaultValue ?? e.defaultValue,
		notification: n?.notification ?? e.notification
	};
}, __ = (e, t) => (e ?? []).map((e) => g_(e, t)), v_ = (e) => !(!e || e.type !== "googlepay" && !Object.hasOwn(e, "wallet")), y_ = Symbol("cashier.provider-action-boundary"), b_ = (e, t) => {
	let n = w_({ redirect: t });
	return (n.kind === "invalid" || n.kind === "deferred") && Object.defineProperty(e, y_, { value: n }), e;
}, x_ = (e) => {
	try {
		return JSON.parse(decodeURIComponent(e));
	} catch {}
}, S_ = (e) => typeof e == "object" && !!e && !Array.isArray(e), C_ = (e) => {
	if (typeof e != "string" || !e.trim()) return !1;
	try {
		let t = new URL(e);
		return ["http:", "https:"].includes(t.protocol) && !t.username && !t.password;
	} catch {
		return !1;
	}
}, w_ = (e) => {
	if (!S_(e)) return { kind: "none" };
	if (e.redirect === void 0 || e.redirect === null) return e.form ? {
		kind: "deferred",
		capability: "provider-form"
	} : { kind: "none" };
	let t = e.redirect;
	if (!S_(t)) return { kind: "invalid" };
	let n = t[y_];
	if (n) return n;
	let r = t.type ?? "iframe", i = t.method ?? "GET";
	if (typeof r != "string" || ![
		"iframe",
		"window",
		"hidden_iframe",
		"script"
	].includes(r) || typeof i != "string" || !["GET", "POST"].includes(i) || !C_(t.url) || t.actionId !== void 0 && (typeof t.actionId != "string" || !t.actionId.trim()) || t.scriptId !== void 0 && typeof t.scriptId != "string") return { kind: "invalid" };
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
	let o = typeof t.data == "string" ? x_(t.data) : t.data ?? {};
	return !S_(o) || Object.values(o).some((e) => typeof e != "string") || t.userFlowDoneUrl !== void 0 && !C_(t.userFlowDoneUrl) ? { kind: "invalid" } : {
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
}, T_ = Symbol.for("paycontrol.cashier.provider-window.v1"), E_ = () => {
	let e = globalThis, t = e[T_];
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
	return Object.defineProperty(e, T_, { value: n }), n;
}, e1 = (e) => typeof e == "string" ? e : void 0, t1 = (e, t) => {
	if (e) {
		if (typeof e == "string") return e;
		try {
			return encodeURIComponent(JSON.stringify(e));
		} catch (e) {
			le.error(t, "[Cashier] Failed to encode redirect payload", e);
		}
	}
}, n1 = (e) => e === "POST" ? "POST" : "GET", r1 = (e) => typeof e == "string" ? e : "iframe", i1 = (e, t) => {
	if (e) try {
		let t = JSON.parse(decodeURIComponent(e));
		return !t || typeof t != "object" || Array.isArray(t) ? void 0 : Object.entries(t).reduce((e, [t, n]) => (n == null || (e[t] = typeof n == "string" ? n : JSON.stringify(n)), e), {});
	} catch (e) {
		le.error(t, "[Cashier] Failed to decode redirect payload", e);
	}
}, a1 = (e) => {
	let t = typeof e == "string" ? i1(e) : e;
	return t ? JSON.stringify(Object.keys(t).sort().map((e) => [e, t[e]])) : typeof e == "string" ? e : "";
}, o1 = /* @__PURE__ */ e({
	PROVIDER_POPUP_BLOCKED_TOAST_ID: () => c1,
	PROVIDER_WINDOW_DETACHED_OPEN_GRACE_MS: () => 500,
	PROVIDER_WINDOW_FEATURES: () => "",
	PROVIDER_WINDOW_TARGET: () => s1,
	buildProviderWindowStepKey: () => S1,
	canOpenProviderWindow: () => b1,
	closeProviderWindowHandle: () => y1,
	consumeProviderWindowClosure: () => v1,
	createProviderWindowScope: () => E1,
	focusProviderWindow: () => p1,
	getProviderWindowHandle: () => g1,
	getProviderWindowOwnership: () => _1,
	isProviderWindowHandleUsable: () => f1,
	openOrReuseProviderWindow: () => T1,
	openProviderPopupWindow: () => m1,
	releaseProviderWindowOwnership: () => x1,
	setProviderWindowHandle: () => d1,
	trackProviderWindowClose: () => h1
}), s1 = "cashier-provider-window", c1 = "cashier-provider-popup-blocked", l1 = 500, u1 = () => {
	let e = E_();
	e.handle && !f1(e.handle) && (e.owner !== null && e.closedOwners.add(e.owner), e.handle = null, e.owner = null);
}, d1 = (e, t) => {
	u1();
	let n = E_();
	n.handle = e, n.owner = e ? t ?? null : null;
}, f1 = (e) => {
	if (!e) return !1;
	try {
		return !e.closed;
	} catch {
		return !0;
	}
}, p1 = (e) => {
	typeof e.focus == "function" && e.focus();
}, m1 = ({ ownerWindow: e, url: t, target: n, features: r }) => {
	let i;
	try {
		i = e.open("about:blank", n, r);
	} catch {
		return null;
	}
	if (!f1(i)) return null;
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
	return p1(i), i;
}, h1 = ({ ownerWindow: e, popupWindow: t, onClosed: n, pollIntervalMs: r = l1 }) => {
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
}, g1 = () => (u1(), E_().handle), _1 = (e) => (u1(), E_().handle ? E_().owner === e ? "owned" : "foreign" : "none"), v1 = (e) => (u1(), E_().closedOwners.delete(e)), y1 = (e) => {
	let t = E_();
	if (u1(), e === void 0 && t.closedOwners.clear(), t.handle && (e === void 0 || t.owner === null || t.owner === e)) try {
		t.handle.close();
	} finally {
		t.handle = null, t.owner = null;
	}
}, b1 = () => !(typeof window > "u" || typeof window.open != "function" || typeof navigator < "u" && navigator.userAgent.includes("jsdom")), x1 = (e) => {
	if (!e) return;
	u1();
	let t = E_();
	t.owner === e && (t.handle = null, t.owner = null), t.closedOwners.delete(e);
}, S1 = ({ scopeId: e, paymentId: t, redirectType: n, redirectMethod: r, redirectUrl: i, redirectData: a, redirectScriptId: o }) => i ? [
	...e ? [e] : [],
	t ?? "",
	n ?? "",
	r ?? "",
	i,
	a1(a),
	o ?? ""
].join("|") : null, C1 = () => typeof document > "u" ? !1 : document.visibilityState === "hidden" || typeof document.hasFocus == "function" && !document.hasFocus(), w1 = async (e) => e?.aborted || typeof window > "u" ? !1 : C1() ? !0 : await new Promise((t) => {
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
		r(C1());
	}, 500);
	e?.addEventListener("abort", i, { once: !0 }), window.addEventListener("blur", a), window.addEventListener("pagehide", o), document.addEventListener("visibilitychange", s), C1() && r(!0);
}), T1 = (e) => {
	let { source: t, signal: n, open: r, onReuse: i, onOpened: a, onBlocked: o, canReuse: s, canOpen: c, setHandle: l, allowManualDetachedOpen: u, onDetachedOpened: d } = e;
	if (n?.aborted) return Promise.resolve(null);
	let f = g1, p = l ?? d1, m = f();
	if (m) {
		if (!s || s(m)) return p(m), i?.(m), p1(m), Promise.resolve(m);
		y1();
	}
	if (!(c ?? b1)()) return o(t), Promise.resolve(null);
	let h = null;
	try {
		h = r();
	} catch {
		return o(t), Promise.resolve(null);
	}
	return f1(h) ? (p(h), a?.(h), p1(h), Promise.resolve(h)) : u && t === "manual" ? w1(n).then((e) => n?.aborted ? null : e ? (d?.(), null) : (o(t), null)) : (o(t), Promise.resolve(null));
}, E1 = (e) => {
	let t = (t) => JSON.stringify([e, t]);
	return Object.freeze({
		instanceId: e,
		setProviderWindowHandle: (e, n) => {
			d1(e, n ? t(n) : null);
		},
		getProviderWindowOwnership: (e) => _1(t(e)),
		transferProviderWindowOwnership: (e, n) => {
			u1();
			let r = E_(), i = t(e);
			return !r.handle || r.owner !== i ? !1 : (r.owner = t(n), r.closedOwners.delete(i), !0);
		},
		consumeProviderWindowClosure: (e) => v1(t(e)),
		releaseProviderWindowOwnership: (e) => {
			e && x1(t(e));
		},
		closeProviderWindowHandle: (e) => {
			if (e) {
				let n = t(e);
				y1(n), E_().closedOwners.delete(n);
			}
		}
	});
}, e0 = ({ callback: e, callbackName: t, debug: n, payload: r }) => {
	if (!e) return;
	let i = () => {
		le.warn(n, `[Cashier] ${t} callback failed.`);
	};
	try {
		let t = e(r);
		Promise.resolve(t).catch(i);
	} catch {
		i();
	}
}, t0 = "card", n0 = "••••", r0 = "pt_", i0 = Symbol("cashier-payment-type-row-id"), a0 = /* @__PURE__ */ new WeakMap(), o0 = (e) => {
	a0.delete(e);
}, s0 = "account.unavailable", c0 = "account.unavailable.status_label", l0 = "account.unavailable.description", u0 = (e) => {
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
}, d0 = (e) => u0(e.logo), f0 = (e) => {
	let t = e.replace(u, "");
	if (!t) return null;
	let n = t.slice(-4);
	return n.length > 0 ? n : null;
}, p0 = (e, t, n) => {
	let r = g(e);
	if (!r) return [];
	let i = `payment_type.${r}`, a = g(t);
	if (!a) return [i];
	let o = `${i}.${a}`, s = g(n);
	return s ? [
		`${o}.${s}`,
		o,
		i
	] : [o, i];
}, m0 = (e) => {
	if (g(e.type)?.toLowerCase() !== t0 || !g(e.accountId)) return null;
	let t = g(e.name);
	if (!t) return null;
	let n = f0(t);
	return n ? `${n0}${n}` : null;
}, h0 = (e) => {
	let t = 0x811c9dc5, n = 522970236;
	for (let r = 0; r < e.length; r += 1) {
		let i = e.charCodeAt(r);
		t ^= i, t = Math.imul(t, 16777619), n ^= i, n = Math.imul(n, 0x85ebca6b);
	}
	return [t >>> 0, n >>> 0].map((e) => e.toString(36)).join("");
}, g0 = (e) => g(e) ?? "", _0 = (e) => {
	let t = e[i0];
	if (t) return t;
	let n = [
		g0(e.accountId),
		g0(e.name),
		g0(e.type),
		g0(e.method),
		g0(e.service)
	];
	return `${r0}${h0(JSON.stringify(n))}`;
}, v0 = (e) => g(e?.unavailableReason) !== null, y0 = (e, t) => {
	if (!t.accountId) return null;
	let n = g0(t.type).toLowerCase(), r = g0(t.method).toLowerCase(), i = g0(t.service).toLowerCase(), a = e.filter((e) => !e.accountId && !v0(e) && g0(e.type).toLowerCase() === n && g0(e.method).toLowerCase() === r && g0(e.service).toLowerCase() === i), o = a.filter((e) => e.section === t.section);
	return o.length === 1 ? o[0] : a.length === 1 ? a[0] : null;
}, b0 = (e) => e?.map((e) => ({
	...e,
	logo: d0(e)
})) ?? [], x0 = (e, t) => e.filter((e) => !v_(e) || t === "payin" && e.method === "payin"), S0 = async (e, t) => {
	let { extra: n, ...r } = e;
	if ([r.currency, t.currencyFormatOptions?.currency].some((e) => e && !au(e))) throw Error("Unsupported currency");
	let { data: i, error: a } = n && Object.keys(n).length > 0 ? await ap({
		body: {
			...r,
			extra: n
		},
		cache: "no-store",
		throwOnError: !1,
		client: t.client,
		signal: t.signal
	}) : await ip({
		query: r,
		cache: "no-store",
		throwOnError: !1,
		client: t.client,
		signal: t.signal
	});
	if (t.signal?.aborted || a || t.requireData && (!i || !Array.isArray(i.paymentTypes))) throw Error();
	let o = [i?.currency, r.currency].find(Boolean) ?? ye.currency;
	if (!ou(t.currencyFormatOptions, o)) throw Error("Unusable currency format");
	let s = x0(b0(i?.paymentTypes), e.method), c = JSON.stringify([
		e.merchantId,
		e.method,
		e.userId,
		e.sessionId
	]), l = a0.get(t.client) ?? /* @__PURE__ */ new Map(), u = l.get(c) ?? s_();
	l.set(c, u), a0.set(t.client, l);
	let d = u.reconcile(s.map((e) => ({
		key: JSON.stringify([
			e.accountId ?? "",
			e.type,
			e.method,
			e.service ?? ""
		]),
		variantKey: g0(e.name),
		legacyId: _0(e),
		sectionId: e.section || void 0
	})));
	return {
		paymentTypes: s.map((e, t) => ({
			...e,
			[i0]: d[t]
		})),
		sections: i?.sections,
		collectors: i?.collectors,
		currency: i?.currency,
		pciTenantId: i?.pciTenantId,
		cashierConfig: t.fetchConfig ? ad(i?.assets, t.debug, o) : void 0
	};
}, C0 = (e) => !e || typeof e != "string" ? null : g(e)?.toLowerCase() ?? null, w0 = (e, t) => {
	let n = e[t];
	return typeof n == "string" ? C0(n) : null;
}, T0 = (e, t, n) => w0(e, t) === n, E0 = (e) => {
	let t = e.split(".").map((e) => e.trim()).filter((e) => e.length > 0);
	return t[0] === "payment_type" ? t.slice(1) : t;
}, ev = (e, t) => e.find((e) => t.every(([t, n]) => T0(e, t, n))) ?? null, tv = (e, t) => {
	let n = E0(t);
	if (n.length === 1) {
		let [t] = n;
		return t ? ev(e, [["type", t]]) ?? ev(e, [["service", t]]) : null;
	}
	if (n.length === 2) {
		let [t, r] = n;
		return !t || !r ? null : ev(e, [["type", t], ["method", r]]) ?? ev(e, [["type", t], ["service", r]]) ?? ev(e, [["service", t], ["method", r]]);
	}
	if (n.length === 3) {
		let [t, r, i] = n;
		return !t || !r || !i ? null : ev(e, [
			["type", t],
			["service", r],
			["method", i]
		]) ?? ev(e, [
			["type", t],
			["method", r],
			["service", i]
		]);
	}
	return null;
}, nv = (e, t) => {
	if (t?.trim().toLowerCase().startsWith(r0)) return e.find((e) => _0(e) === t) ?? null;
	let n = C0(t);
	if (!n) return null;
	let r = e.find((e) => _0(e) === n) ?? null;
	if (r) return r;
	let i = (t) => ev(e, [[t, n]]);
	return i("accountId") ?? i("name") ?? tv(e, n);
}, rv = (e, t) => {
	let n = nv(e, t);
	return n && !v0(n) ? n : null;
}, iv = (e) => ({
	id: _0(e),
	sectionId: e.section || void 0,
	accountRef: g(e.accountId) ?? void 0,
	unavailableReason: g(e.unavailableReason) ?? void 0
}), av = (e, t, n = "accounts-first") => {
	let r = i_(e.map(iv), t ?? [], n), i = new Map(e.map((e) => [_0(e), e]));
	return {
		paymentTypes: r.paymentTypeIds.flatMap((e) => {
			let t = i.get(e);
			return t ? [t] : [];
		}),
		groups: r.hasNamedSections ? r.groups : void 0
	};
}, ov = (e, t, n) => a0.get(e)?.get(JSON.stringify([
	t.merchantId,
	t.method,
	t.userId,
	t.sessionId
]))?.isAmbiguous(n) ?? !1, sv = ({ merchantId: e, method: t, userId: n, sessionId: r, currency: i, fetchConfig: a, extraAttributes: o }) => [
	"payment-types",
	e,
	t,
	n,
	r,
	i,
	a,
	o
], cv = (e, t) => ({
	queryKey: sv(e),
	queryFn: ({ signal: n }) => S0({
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
		requireData: e.requireData,
		currencyFormatOptions: e.currencyFormatOptions
	}),
	enabled: !!(e.merchantId && e.userId && e.sessionId),
	structuralSharing: !1,
	retry: !1,
	refetchOnMount: !1,
	retryOnMount: !1,
	staleTime: 3e5,
	gcTime: 18e5
}), lv = async (e, t, n) => await e.query({
	...cv(t, n),
	staleTime: "static"
}), uv = {}.hasOwnProperty;
function dv(e, t) {
	let n = t || {};
	function r(t, ...n) {
		let i = r.invalid, a = r.handlers;
		if (t && uv.call(t, e)) {
			let n = String(t[e]);
			i = uv.call(a, n) ? a[n] : r.unknown;
		}
		if (i) return i.call(this, t, ...n);
	}
	return r.handlers = n.handlers || {}, r.invalid = n.invalid, r.unknown = n.unknown, r;
}
// ../../node_modules/mdast-util-to-markdown/lib/configure.js
var fv = {}.hasOwnProperty;
function pv(e, t) {
	let n = -1, r;
	if (t.extensions) for (; ++n < t.extensions.length;) pv(e, t.extensions[n]);
	for (r in t) if (fv.call(t, r)) switch (r) {
		case "extensions": break;
		/* c8 ignore next 4 */
		case "unsafe":
		case "join":
			mv(e[r], t[r]);
			break;
		case "handlers":
			hv(e[r], t[r]);
			break;
		default: e.options[r] = t[r];
	}
	return e;
}
function mv(e, t) {
	t && e.push(...t);
}
function hv(e, t) {
	t && Object.assign(e, t);
}
// ../../node_modules/mdast-util-to-markdown/lib/join.js
var gv = [function(e, t, n, r) {
	if (t.type === "code" && ar(t, r) && (e.type === "list" || e.type === t.type && ar(e, r))) return !1;
	if ("spread" in n && typeof n.spread == "boolean") return e.type === "paragraph" && (e.type === t.type || t.type === "definition" || t.type === "heading" && Cn(t, r)) ? void 0 : +!!n.spread;
}], _v = [
	"autolink",
	"destinationLiteral",
	"destinationRaw",
	"reference",
	"titleQuote",
	"titleApostrophe"
], vv = [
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
		notInConstruct: _v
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
		notInConstruct: _v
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
		notInConstruct: _v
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
		notInConstruct: _v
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
		notInConstruct: _v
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
		notInConstruct: _v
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
		notInConstruct: _v
	},
	{
		atBreak: !0,
		character: "~"
	}
];
// ../../node_modules/mdast-util-to-markdown/lib/util/association.js
function yv(e) {
	return e.label || !e.identifier ? e.label || "" : nr(e.identifier);
}
// ../../node_modules/mdast-util-to-markdown/lib/util/compile-pattern.js
function bv(e) {
	if (!e._compiled) {
		let t = (e.atBreak ? "[\\r\\n][\\t ]*" : "") + (e.before ? "(?:" + e.before + ")" : "");
		e._compiled = RegExp((t ? "(" + t + ")" : "") + (/[|\\{}()[\]^$+*?.-]/.test(e.character) ? "\\" : "") + e.character + (e.after ? "(?:" + e.after + ")" : ""), "g");
	}
	return e._compiled;
}
// ../../node_modules/mdast-util-to-markdown/lib/util/container-phrasing.js
function xv(e, t, n) {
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
		a.length > 0 && (s === "\r" || s === "\n") && u.type === "html" && (a[a.length - 1] = a[a.length - 1].replace(/(\r?\n|\r)$/, " "), s = " ", (l = t.createTracker(n)).move(a.join("")));
		let f = t.handle(u, e, t, {
			...l.current(),
			after: d,
			before: s
		});
		c && c === f.slice(0, 1) && (f = En(c.charCodeAt(0)) + f.slice(1));
		let p = t.attentionEncodeSurroundingInfo;
		t.attentionEncodeSurroundingInfo = void 0, c = void 0, p && (a.length > 0 && p.before && s === a[a.length - 1].slice(-1) && (a[a.length - 1] = a[a.length - 1].slice(0, -1) + En(s.charCodeAt(0))), p.after && (c = d)), l.move(f), a.push(f), s = f.slice(-1);
	}
	return r.pop(), a.join("");
}
// ../../node_modules/mdast-util-to-markdown/lib/util/container-flow.js
function Sv(e, t, n) {
	let r = t.indexStack, i = e.children || [], a = t.createTracker(n), o = [], s = -1;
	for (r.push(-1); ++s < i.length;) {
		let n = i[s];
		r[r.length - 1] = s, o.push(a.move(t.handle(n, e, t, {
			before: "\n",
			after: "\n",
			...a.current()
		}))), n.type !== "list" && (t.bulletLastUsed = void 0), s < i.length - 1 && o.push(a.move(Cv(n, i[s + 1], e, t)));
	}
	return r.pop(), o.join("");
}
function Cv(e, t, n, r) {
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
var wv = /\r?\n|\r/g;
function Tv(e, t) {
	let n = [], r = 0, i = 0, a;
	for (; a = wv.exec(e);) o(e.slice(r, a.index)), n.push(a[0]), r = a.index + a[0].length, i++;
	return o(e.slice(r)), n.join("");
	function o(e) {
		n.push(t(e, i, !e));
	}
}
// ../../node_modules/mdast-util-to-markdown/lib/util/safe.js
function Ev(e, t, n) {
	let r = (n.before || "") + (t || "") + (n.after || ""), i = [], a = [], o = {}, s = -1;
	for (; ++s < e.unsafe.length;) {
		let t = e.unsafe[s];
		if (!wn(e.stack, t)) continue;
		let n = e.compilePattern(t), a;
		for (; a = n.exec(r);) {
			let e = "before" in t || !!t.atBreak, n = "after" in t, r = a.index + (e ? a[1].length : 0);
			i.includes(r) ? (o[r].before && !e && (o[r].before = !1), o[r].after && !n && (o[r].after = !1)) : (i.push(r), o[r] = {
				before: e,
				after: n
			});
		}
	}
	i.sort(ey);
	let c = n.before ? n.before.length : 0, l = r.length - (n.after ? n.after.length : 0);
	for (s = -1; ++s < i.length;) {
		let e = i[s];
		e < c || e >= l || e + 1 < l && i[s + 1] === e + 1 && o[e].after && !o[e + 1].before && !o[e + 1].after || i[s - 1] === e - 1 && o[e].before && !o[e - 1].before && !o[e - 1].after || (c !== e && a.push(ty(r.slice(c, e), "\\")), c = e, /[!-/:-@[-`{-~]/.test(r.charAt(e)) && (!n.encode || !n.encode.includes(r.charAt(e))) ? a.push("\\") : (a.push(En(r.charCodeAt(e))), c++));
	}
	return a.push(ty(r.slice(c, l), n.after)), a.join("");
}
function ey(e, t) {
	return e - t;
}
function ty(e, t) {
	let n = /\\(?=[!-/:-@[-`{-~])/g, r = [], i = [], a = e + t, o = -1, s = 0, c;
	for (; c = n.exec(a);) r.push(c.index);
	for (; ++o < r.length;) s !== r[o] && i.push(e.slice(s, r[o])), i.push("\\"), s = r[o];
	return i.push(e.slice(s)), i.join("");
}
// ../../node_modules/mdast-util-to-markdown/lib/util/track.js
function ny(e) {
	/* c8 ignore next 5 */
	let t = e || {}, n = t.now || {}, r = t.lineShift || 0, i = n.line || 1, a = n.column || 1;
	return {
		move: function(e) {
			let t = e || "", n = t.split(/\r?\n|\r/g), o = n[n.length - 1];
			return i += n.length - 1, a = n.length === 1 ? a + o.length : 1 + o.length + r, t;
		},
		current: function() {
			return {
				now: {
					line: i,
					column: a
				},
				lineShift: r
			};
		},
		shift: function(e) {
			r += e;
		}
	};
}
// ../../node_modules/mdast-util-to-markdown/lib/index.js
function ry(e, t) {
	let n = t || {}, r = {
		associationId: yv,
		containerPhrasing: sy,
		containerFlow: cy,
		createTracker: ny,
		compilePattern: bv,
		enter: function(e) {
			return r.stack.push(e), function() {
				r.stack.pop();
			};
		},
		handlers: { ...rr },
		handle: void 0,
		indentLines: Tv,
		indexStack: [],
		join: [...gv],
		options: {},
		safe: ly,
		stack: [],
		unsafe: [...vv]
	};
	pv(r, n), r.options.tightDefinitions && r.join.push(oy), r.handle = dv("type", {
		invalid: iy,
		unknown: ay,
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
}
function iy(e) {
	throw Error("Cannot handle value `" + e + "`, expected node");
}
function ay(e) {
	throw Error("Cannot handle unknown node `" + e.type + "`");
}
function oy(e, t) {
	if (e.type === "definition" && e.type === t.type) return 0;
}
function sy(e, t) {
	return xv(e, this, t);
}
function cy(e, t) {
	return Sv(e, this, t);
}
function ly(e, t) {
	return Ev(this, e, t);
}
// src/utils/markdownPlaceholders.ts
var uy = /\{([A-Za-z][A-Za-z0-9_]*)\}/g, dy = (e, t) => e.replace(uy, (e, n) => {
	let r = Object.hasOwn(t, n) ? t[n] : void 0;
	return typeof r == "string" && r.length > 0 ? r : e;
}), fy = (e, t) => {
	e.type === "text" && typeof e.value == "string" && (e.value = dy(e.value, t)), e.children?.forEach((e) => {
		fy(e, t);
	});
}, py = (e) => () => (t) => {
	fy(t, e);
}, my = er().use(Tn).use(tr).use(
	// ../../node_modules/remark-stringify/lib/index.js
	function(e) {
		let t = this;
		t.compiler = function(n) {
			return ry(n, {
				...t.data("settings"),
				...e,
				extensions: t.data("toMarkdownExtensions") || []
			});
		};
	},
	{
		resourceLink: !0,
		handlers: { text: (e, t, n, r) => n.safe(e.value, r).replace(/\r/g, "&#13;").replace(/\n/g, "&#10;") }
	}
), hy = (e, t) => {
	let n = my.parse(e.value);
	return t && py(t)()(n), {
		...e,
		value: my.stringify(n).trimEnd()
	};
}, gy = (e, t) => t ? {
	...e,
	value: dy(e.value, t)
} : e, _y = (e, t, n, r) => Object.fromEntries(Object.entries({
	...e,
	amount: t ?? "",
	currency: n
}).map(([e, t]) => [e, r === "rtl" && t ? `⁨${t}⁩` : t])), vy = (e = [], t, n = {}) => {
	let r = ug(e, {
		...n,
		amount: t
	});
	e.some((e) => e.id === "amount") && (r.amount = t);
	for (let t = 0; t <= e.length; t += 1) {
		let t = xg(f_(e, r), Sg(e, r), bg(e, r)).filter((e) => e.fieldId !== "amount");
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
}, yy = (e) => typeof e == "number" && Number.isFinite(e) ? e : null, by = (e, t) => {
	if (!C(e) || !t) return null;
	let n = yy(t.withdrawableBalance);
	return n === null ? null : Math.max(n, 0);
}, xy = (e, t, n, r) => {
	let i = by(e, t);
	return i === null ? null : x(i, n, r);
}, Sy = (e) => e.status === "aboveMax" && e.maxSource === "boundary" ? "error.insufficient_balance" : n_(e), Cy = (e, { method: t = ge.PAYIN, user: n, currency: r = "" }) => ({
	limits: l(t, e, r),
	maxBoundary: xy(t, n, e.adjustments, r)
}), wy = (e, t, n = {}) => {
	if (v0(e)) return {
		status: "unavailable",
		isValid: !1
	};
	let r = e.fields?.find((e) => e.id === "amount");
	if (!r) return {
		status: "amountless",
		isValid: !0
	};
	let i = t_(t, {
		field: r,
		values: vy(e.fields, t, n.values).values,
		...Cy(e, n)
	});
	return i.status === "belowMin" && i.maxSource === "boundary" && i.min && i.max && V(i.min, i.max) > 0 ? {
		...i,
		status: "aboveMax"
	} : i;
}, Ty = (e, t, n, r) => {
	if (t.isValid) return;
	let i = Object.hasOwn(n, "amount") ? String(n.amount) : "", a = vy(e.fields, t.amount ?? i, n).values;
	return wg(__(vg(e.fields ?? [], a), a).filter((e) => e.id === "amount"), a, r).amount;
}, Ey = (e, t) => e.min === null ? t.min === null ? 0 : -1 : t.min === null ? 1 : V(e.min, t.min), e2 = (e) => {
	let t = [];
	for (let n of e.sort(Ey)) {
		let e = t.at(-1);
		!e || e.max !== null && n.min !== null && V(n.min, e.max) > 0 ? t.push({ ...n }) : e.max !== null && (n.max === null || V(n.max, e.max) > 0) && (e.max = n.max);
	}
	return t;
}, t2 = (e, t, n = {}) => {
	let r = e.filter((e) => !v0(e)), i = r.filter((e) => e.fields?.some((e) => e.id === "amount")), a = i.length < r.length, o = i.map((e) => wy(e, t, n)).find((e) => e.isValid), s = {
		canProceed: !!o || a,
		hasAmountBearingMethods: i.length > 0,
		hasAmountlessMethods: a
	};
	if (!i.length) return {
		...s,
		assessment: a ? {
			status: "amountless",
			isValid: !0
		} : {
			status: "unavailable",
			isValid: !1
		}
	};
	if (o) return {
		...s,
		assessment: o
	};
	let c = t_(t);
	if (!c.isValid) return {
		...s,
		assessment: c
	};
	let l = i.map((e) => t_("1", Cy(e, n))), u = e2(l.flatMap((e) => {
		let t = e.min && V(e.min, "0") > 0 ? e.min : null, n = e.max ?? null;
		return e.status === "invalid" || n !== null && (n.startsWith("-") || V(n, "0") <= 0 || t !== null && V(t, n) > 0) ? [] : [{
			min: t,
			max: n
		}];
	})), d = u.at(0), f = u.at(-1)?.max;
	if (d?.min && c.amount && V(c.amount, d.min) < 0) return {
		...s,
		assessment: {
			...c,
			status: "belowMin",
			isValid: !1,
			min: d.min
		}
	};
	if (f && c.amount && V(c.amount, f) > 0) {
		let e = l.some((e) => e.max && V(e.max, f) === 0 && e.maxSource !== "boundary") ? "limit" : "boundary";
		return {
			...s,
			assessment: {
				...c,
				status: "aboveMax",
				isValid: !1,
				max: f,
				maxSource: e
			}
		};
	}
	if (!u.length && l.some((e) => e.maxSource === "boundary" && e.status !== "invalid")) return {
		...s,
		assessment: {
			...c,
			status: "aboveMax",
			isValid: !1,
			maxSource: "boundary"
		}
	};
	let p = c.amount ?? "", m = p && u.some((e) => (e.min === null || V(p, e.min) >= 0) && (e.max === null || V(p, e.max) <= 0));
	return {
		...s,
		assessment: {
			...c,
			status: m ? "invalid" : "gap",
			isValid: !1,
			ranges: u
		}
	};
}, n2 = (e, t) => Object.entries(t).reduce((e, [t, n]) => e.split(`{${t}}`).join(n), e), r2 = (e, t) => t(e) || e, i2 = (e, t, n, r = {}) => {
	let i = Sy(e);
	if (!i) return;
	let a = e.status === "belowMin" ? e.min : e.max, o = e.ranges?.map((e) => e.min === null ? n2(t("amount.range_up_to"), { amount: r2(e.max ?? "0", n) }) : e.max === null ? n2(t("amount.range_from"), { amount: r2(e.min, n) }) : r.formatRange?.(e.min, e.max) || `${r2(e.min, n)}–${r2(e.max, n)}`) ?? [], s = o[0] ?? "";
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
	return n2(t(i), {
		amount: a ? r2(a, n) : "",
		ranges: s
	});
}, a2 = (e, t, n, r, i = {}) => {
	if (!e.isValid) return r || i2(e, t, n, i);
}, o2 = (e) => e !== me.NONE, s2 = (e) => e === me.PICKER, c2 = (e) => e === he.ACCORDION || e === he.ACCORDION_COLLAPSIBLE, l2 = (e) => e === he.ACCORDION_COLLAPSIBLE, u2 = ({ mode: e, paymentFormEnabled: t }) => {
	switch (e) {
		case me.ACCORDION: return t ? he.ACCORDION : he.LIST;
		case me.ACCORDION_COLLAPSIBLE: return t ? he.ACCORDION_COLLAPSIBLE : he.LIST;
		case me.GRID: return he.GRID;
		case me.LIST: return he.LIST;
		case me.NONE:
		case me.PICKER:
		default: return null;
	}
}, d2 = (e) => c2(e) ? he.LIST : e, f2 = (e) => e === pe.PAGE, p2 = (e) => e === pe.PICKER_PAYMENT_FORM, m2 = (e) => e === pe.PICKER_PAYMENT_LIST, h2 = (e) => (e.fields ?? []).some((e) => e.id === "amount"), g2 = (e) => (e.fields ?? []).some((e) => !!e.id && e.id !== "amount") || _2(e), _2 = (e) => (e.hfFields ?? []).length > 0, v2 = (e, t, n) => {
	if (!h2(e)) return "";
	let r = n?.amount;
	return typeof r == "string" ? r : t;
}, y2 = (e, t) => g2(e) ? !0 : h2(e) && !s(t), b2 = (e) => (e.notifications ?? []).length > 0, x2 = {
	notation: "standard",
	minimumSignificantDigits: void 0,
	maximumSignificantDigits: void 0,
	roundingIncrement: void 0,
	roundingPriority: void 0
}, S2 = (e, t, n, r) => {
	if (e.some((e) => !/^\d+(?:\.\d+)?$/.test(e))) return null;
	let i = Math.max(...e.map((e) => e.split(".")[1]?.replace(/0+$/, "").length ?? 0)), a = {
		...r,
		...x2
	}, o = iu(t, n, a);
	return i <= (o?.resolvedOptions().maximumFractionDigits ?? 2) ? o : i > 20 ? null : iu(t, n, {
		...a,
		maximumFractionDigits: i
	});
}, C2 = (e, t, n, r) => {
	let i = e.trim();
	return su(i, S2([i], t, n, r)) || `${i} ${t}`.trim();
}, w2 = (e, t, n, r, i) => {
	let a = S2([e, t], n, r, i);
	if (e === t) return C2(e, n, r, i);
	if (a instanceof Intl.NumberFormat && typeof a.formatRangeToParts == "function") {
		let n = a.formatRangeToParts(e, t);
		if (n.some((e) => e.source === "startRange") && n.some((e) => e.source === "endRange")) return n.map((e) => e.value).join("");
	}
	return `${C2(e, n, r, i)}–${C2(t, n, r, i)}`;
}, T2 = ({ creation: e, attempt: t, generation: n, purchaseAttempt: r, data: i, tracker: a, merchantOwnsProviderWindow: o = !1, committed: s, created: c }) => {
	let l = r?.getSnapshot().context?.paymentContextId;
	if (!(r && n !== void 0 ? r.created(n, i.paymentId) : e.confirm(t, i.paymentId)) || (s(), !e.accepts(t)) || (e0({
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
}, E2 = (e, t) => {
	let n = d(t.locale);
	return (e ?? []).map((e) => {
		let r = _y(e.params, t.amount, t.currency, n.direction), i = (e) => gy(t.resolveText(e), r), a = z(e.pricing, e.unitPrice, t, e.quantity), o = a?.current.value ?? (e.unitPrice === void 0 ? void 0 : ae(e.unitPrice, e.quantity, t.currency));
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
				display: A(o, t.currency, t.locale, t.formatOptions)
			} },
			...a ? { pricing: a } : {},
			localisation: n
		};
	});
}, e4 = (e, t, n) => {
	let r = `{${t}}`;
	return e.includes(r) ? e.replace(r, n) : `${e} ${n}`;
}, t4 = (e, t) => Number(se(ne(B(e), B(t)))), n4 = ({ amount: e, fullClaimAmount: t, claimPercentage: n }) => typeof e == "number" && typeof t == "number" ? e >= t : typeof n == "number" && n >= 100, r4 = (e) => typeof e != "number" || !Number.isFinite(e) ? "0" : String(Math.min(99, Math.round(e))), i4 = {
	available: 0,
	close: 1,
	unavailable: 2
}, a4 = (e) => e.map((e, t) => ({
	item: e,
	index: t
})).sort((e, t) => {
	let n = i4[e.item.status] - i4[t.item.status];
	return n === 0 ? e.index - t.index : n;
}).map(({ item: e }) => e), o4 = (e) => e.status === "available" || e.status === "close" && e.reasons.length > 0 && e.reasons.every((e) => e.type === "amount" && e.boundary === "min"), s4 = (e) => typeof e == "string" && e.trim().length > 0, c4 = (e) => typeof e == "string" ? e.trim().toLowerCase() : void 0, l4 = (e, t) => e == null || t != null && c4(e) === c4(t), u4 = (e, t) => l4(t.method, e.method) && l4(t.type, e.type) && l4(t.service, e.service) && l4(t.accountId, e.accountId), d4 = (e) => typeof e == "number" && Number.isFinite(e), f4 = (e, t = 0) => d4(e) ? e : t, p4 = (e) => d4(e) ? e : void 0, m4 = (e) => {
	if (!d4(e)) return;
	let t = e;
	return t >= 0 ? t : void 0;
}, h4 = (e) => {
	if (d4(e)) return e > 0 ? e : void 0;
}, g4 = (e) => {
	let t = h4(e.maxBonus);
	return t === void 0 ? null : {
		id: "legacy-max-bonus",
		type: "currency",
		value: {
			type: "percentage",
			value: h4(e.maxBonusPercentage) ?? 100,
			maxValue: t
		}
	};
}, _4 = (e) => ({
	payinCount: f4(e?.payinCount),
	daysSinceRegistration: f4(e?.daysSinceRegistration),
	totalPayinAmount: f4(e?.totalPayinAmount)
}), v4 = (e, t, n, r) => ({
	type: e,
	delta: t,
	boundary: n,
	limit: r
}), y4 = (e) => "delta" in e ? Math.abs(e.delta) : 0, b4 = (e) => "delta" in e, x4 = (e, t, n, r, i) => {
	let a = [];
	if (t !== void 0 && e < t) {
		let n = t4(t, e), o = v4(i, n, "min", t);
		if (r !== void 0 && n <= r) a.push(o);
		else return {
			status: "fail",
			reasons: [o]
		};
	}
	if (n !== void 0 && e > n) {
		let t = t4(e, n), o = v4(i, t, "max", n);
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
}, S4 = (e, t, n) => {
	if (!u4(e, t)) return {
		status: "mismatch",
		reasons: [{ type: "paymentTypeMismatch" }],
		score: 0
	};
	let r = x4(n.amount, p4(t.minAmount), p4(t.maxAmount), m4(t.closeToAmount), "amount");
	if (r.status === "fail") return {
		status: "mismatch",
		reasons: r.reasons,
		score: 0
	};
	let i = x4(n.user.payinCount, p4(t.minPayinCount), p4(t.maxPayinCount), m4(t.closeToPayinCount), "payinCount");
	if (i.status === "fail") return {
		status: "mismatch",
		reasons: i.reasons,
		score: 0
	};
	let a = x4(n.user.totalPayinAmount, p4(t.minTotalPayinAmount), p4(t.maxTotalPayinAmount), m4(t.closeToTotalPayinAmount), "totalPayinAmount");
	if (a.status === "fail") return {
		status: "mismatch",
		reasons: a.reasons,
		score: 0
	};
	let o = x4(n.user.daysSinceRegistration, p4(t.minDaysSinceRegistration), p4(t.maxDaysSinceRegistration), m4(t.closeToDaysSinceRegistration), "daysSinceRegistration");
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
		score: s.reduce((e, t) => e + y4(t), 0)
	} : {
		status: "eligible",
		reasons: [],
		score: 0
	};
}, C4 = (e) => e.method !== void 0 || e.type !== void 0 || e.service !== void 0 || e.accountId !== void 0, w4 = (e) => {
	let t = e.conditions?.include ?? [], n = e.conditions?.exclude ?? [];
	return [...t, ...n].some(C4);
}, T4 = (e, t) => {
	let n = e.conditions?.include ?? [], r = e.conditions?.exclude ?? [], i = n.length === 0 || n.some((e) => !C4(e) || u4(t, e)), a = r.some((e) => C4(e) && u4(t, e));
	return i && !a;
}, E4 = (e, t) => {
	let n = /* @__PURE__ */ new Set(), r = [];
	for (let i of t) {
		if (!T4(e, i)) continue;
		let t = mp(i.nameKeys ?? i.name).filter(s4);
		t.length !== 0 && (n.has(t[0]) || (n.add(t[0]), r.push([...t])));
	}
	return r;
}, e3 = {
	name: "__bonus_preview__",
	type: "__bonus_preview__",
	typeId: 0,
	method: "__bonus_preview__"
}, t3 = (e) => e.length === 0 ? null : e.reduce((e, t) => t.score < e.score ? t : e), n3 = (e) => {
	let t = e.find((e) => e.reasons.some((e) => e.type !== "paymentTypeMismatch"));
	return t ? t.reasons : e[0]?.reasons ?? [{ type: "paymentTypeMismatch" }];
}, r3 = (e, t, n) => {
	let r = e.conditions, i = r?.include ?? [], a = r?.exclude ?? [], o = i.length > 0 ? i.map((e) => S4(t, e, n)) : [{
		status: "eligible",
		reasons: [],
		score: 0
	}];
	if (a.map((e) => S4(t, e, n)).some((e) => e.status === "eligible")) return {
		bonus: e,
		status: "unavailable",
		reasons: [{ type: "excluded" }]
	};
	if (o.some((e) => e.status === "eligible")) return {
		bonus: e,
		status: "available",
		reasons: []
	};
	let s = t3(o.filter((e) => e.status === "close"));
	return s ? {
		bonus: e,
		status: "close",
		reasons: s.reasons
	} : {
		bonus: e,
		status: "unavailable",
		reasons: n3(o)
	};
}, i3 = (e) => Array.isArray(e) ? e.filter((e) => s4(e.code) && s4(e.title) && s4(e.description)) : [], a3 = (e) => Array.isArray(e) && e.length > 0, o3 = (e, t, n) => {
	if (!t) return [];
	let r = {
		amount: f4(n?.amount),
		user: _4(n?.user)
	}, i = [];
	for (let n of e) {
		let e = n.conditions, a = e?.include ?? [], o = e?.exclude ?? [], s = a.length > 0 ? a.map((e) => S4(t, e, r)) : [{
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
		o.some((e) => S4(t, e, r).status === "eligible") || i.push({
			bonus: n,
			status: l,
			reasons: u
		});
	}
	return i;
}, s3 = (e, t, n, r) => {
	let i = {
		amount: f4(r?.amount),
		user: _4(r?.user)
	};
	if (n) return e.map((e) => r3(e, n, i));
	let a = t[0] ?? e3;
	return e.map((e) => w4(e) ? {
		bonus: e,
		status: "unavailable",
		reasons: [{
			type: "paymentTypeRequired",
			paymentTypeNames: E4(e, t)
		}]
	} : r3(e, a, i));
}, c3 = ({ uiBonuses: e, selectedBonusCode: t, availableBonuses: n }) => {
	if (e && t) return n.some((e) => e.code === t) ? t : void 0;
}, l3 = (e) => {
	let t = ((Array.isArray(e.awards) ? e.awards.find((e) => e.type === "currency" && e.value.type === "percentage" && h4(e.value.value) !== void 0 && h4(e.value.maxValue) !== void 0) : void 0) ?? g4(e))?.value;
	if (!t || t.type !== "percentage" || h4(t.value) === void 0 || h4(t.maxValue) === void 0) return null;
	let n = h4(t.maxValue);
	return n === void 0 ? null : {
		awardValue: t,
		maxBonus: n
	};
}, u3 = (e, t, n) => {
	let r = l3(e);
	if (!r) return null;
	let { awardValue: i, maxBonus: a } = r, o = i.value, s = B(a), c = Number(se(k({
		...s,
		coefficient: s.coefficient * 100n
	}, B(o), te(t)))), l = h4(n), u = l === void 0 ? null : j(i, String(l), !1);
	return {
		maxBonus: a,
		maxBonusPercentage: o,
		estimatedBonus: u,
		fullClaimAmount: c,
		claimPercentage: u === null ? null : Math.min(100, Number(u) / a * 100)
	};
}, d3 = "bonus.summary.money_applied", f3 = (e, t) => {
	if (!e) return "";
	if (t.hasTranslation) return t.hasTranslation(e) ? t.translateKey?.(e) ?? e : e;
	let n = t.translateKey?.(e);
	return n && n !== e ? n : e;
}, p3 = (e) => {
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
		return ce([o]).length ? [] : (t.add(a), [o]);
	});
}, m3 = (e, t) => N(p3(e.awards), {
	amount: t.amount === null || t.amount === void 0 || typeof t.amount == "number" && !Number.isFinite(t.amount) ? void 0 : String(t.amount),
	locale: t.locale ?? "en",
	resolveText: (e) => f3(e, t),
	formatAmount: t.formatAmount ?? ((e) => e),
	formatItemValue: (e) => String(Number(Number(e).toFixed(4))),
	defaultMessage: d3,
	parameters: {
		bonusTitle: f3(e.title, t),
		bonusCode: e.code
	},
	source: {
		kind: "bonus",
		bonusCode: e.code
	}
}), h3 = (e, t) => m3(e, t).filter((e) => re(e.paymentStatuses, t.paymentStatus ?? void 0)), g3 = (e, t, n) => {
	let r = e(t);
	return r === t ? n : r;
}, _3 = (e) => String(Math.round(Math.abs(e))), v3 = (e) => {
	let t = e.trim(), n = t.split(".").filter(Boolean);
	return (n[0] === "payment_type" ? n[1] ?? t : t).replace(/[_-]+/g, " ").replace(/\b\w/g, (e) => e.toLocaleUpperCase());
}, y3 = (e, t) => (e ?? []).map((e) => {
	for (let n of e) {
		let e = t(n);
		if (e !== n) return e;
	}
	let n = e.at(-1);
	return n ? v3(n) : "";
}).filter(s4).join(", "), b3 = (e, t, n) => {
	if (e.type === "paymentTypeRequired") {
		let n = y3(e.paymentTypeNames, t);
		if (n.length === 0) return "Only available for compatible payment types";
		let r = g3(t, "bonus.unavailable.payment_type_required", "Only available for {paymentTypes}");
		return e4(r.includes("{paymentTypes}") ? r : "Only available for {paymentTypes}", "paymentTypes", n);
	}
	if (e.type === "paymentTypeMismatch") return g3(t, "bonus.unavailable.payment_type_mismatch", "Not available for this payment type");
	if (e.type === "excluded") return g3(t, "bonus.unavailable.excluded", "Not available for this payment type");
	if (!b4(e)) return "";
	if (e.boundary === "max") {
		let r = e.limit ?? e.delta;
		return e.type === "amount" || e.type === "totalPayinAmount" ? e4(g3(t, `${e.type === "amount" ? "bonus.unavailable.amount" : "bonus.unavailable.total_payin_amount"}_max`, e.type === "totalPayinAmount" ? "Your total deposits exceed the limit of {amount}" : "Your current amount exceeds the limit of {amount}"), "amount", n(r) || String(r)) : e.type === "payinCount" ? e4(g3(t, "bonus.unavailable.payin_count_max", "Your deposit count exceeds the limit of {count}"), "count", _3(r)) : e4(g3(t, "bonus.unavailable.registration_days_max", "Your account age exceeds the limit of {days} days"), "days", _3(r));
	}
	return e.type === "amount" ? e4(t("bonus.close_to_amount"), "amount", n(e.delta) || String(e.delta)) : e.type === "totalPayinAmount" ? e4(t("bonus.close_to_total_payin_amount"), "amount", n(e.delta) || String(e.delta)) : e.type === "payinCount" ? e4(t("bonus.close_to_payin_count"), "count", String(Math.round(Math.abs(e.delta)))) : e4(t("bonus.close_to_registration_days"), "days", String(Math.round(Math.abs(e.delta))));
}, x3 = (e) => {
	if (e == null || e === "") return;
	if (typeof e != "string") throw Error("error.payment_context_changed");
	let t = e.trim().replace(/,/g, ".");
	if (t === ".") return;
	if (/^\.\d+$/.test(t) && (t = `0${t}`), /^\d+\.$/.test(t) && (t = t.slice(0, -1)), !T(t)) throw Error("error.payment_context_changed");
	let [n, r = ""] = t.split("."), i = n.replace(/^0+(?=\d)/, ""), a = r.replace(/0+$/, "");
	return a ? `${i}.${a}` : i;
}, S3 = re, C3 = [
	"combo",
	"paymentTypes",
	"bonusSelection",
	"paymentDetails",
	"paymentConfirmation"
], w3 = (e, t, n) => e.filter((e) => (e.screens === void 0 || e.screens.includes(t)) && (C3.includes(t) || S3(e.paymentStatuses, n, !0))), T3 = (e) => e.uiBonuses === !1 && e.offers === void 0 ? void 0 : i3(e.bonuses).find((t) => t.code === e.selectedBonusCode), E3 = ({ config: e, amount: r, resolveText: i, formatAmount: a, resolveTextKey: o }) => {
	if (n(e).length) throw Error("error.purchase_configuration_invalid");
	let s = String(e.locale), c = x3(r), l = N(e.purchaseItems, {
		amount: c,
		locale: s,
		resolveText: i,
		formatAmount: a
	}), u = T3(e);
	u && l.push(...m3(u, {
		amount: c,
		locale: s,
		translateKey: i,
		formatAmount: a
	}));
	let f = o ?? ((e) => ({ value: i(e) })), p = d(s).direction, m = (t) => _y(t, c === void 0 ? void 0 : a(c), e.currency, p), h = e.offers?.find((t) => t.id === e.selectedOfferId), g = z(e.checkout?.pricing, c, {
		currency: e.currency,
		locale: s,
		resolveText: f,
		formatOptions: e.currencyFormatOptions
	}, 1, !0), _ = e.offers !== void 0 || e.checkout?.pricing !== void 0 || e.displayItems?.some((e) => e.pricing !== void 0), v = e.displayItems?.some((e) => e.scope === "payment") ? 3 : 2;
	return structuredClone({
		...h ? { offer: {
			id: h.id,
			title: f(h.title),
			description: f(h.description),
			...h.submission ? { submission: h.submission } : {},
			...h.couponCode ? { couponCode: h.couponCode } : {}
		} } : {},
		...g ? { orderPricing: g } : {},
		schemaVersion: _ ? 4 : v,
		...e.displayItems?.some((e) => e.scope === "payment") ? { displayItems: E2(e.displayItems.filter((e) => e.scope === "payment"), {
			locale: s,
			currency: e.currency,
			amount: c === void 0 ? void 0 : a(c),
			resolveText: f,
			formatOptions: e.currencyFormatOptions
		}) } : {},
		merchantId: e.merchantId,
		paymentContextId: e.paymentContextId,
		amount: c,
		currency: e.currency,
		locale: s,
		items: l,
		elements: D(e.elementGroups),
		messages: (e.messages ?? []).filter((e) => e.scope === "payment").map(t).map(({ params: e, text: t, ...n }) => ({
			...n,
			scope: "payment",
			text: hy(f(t), m(e)),
			format: "markdown"
		})),
		actions: e.actions === void 0 ? void 0 : e.actions.filter((e) => e.scope === "payment").map(t).map(({ params: e, label: t, ...n }) => ({
			...n,
			scope: "payment",
			label: gy(f(t), m(e))
		}))
	});
}, e6 = (e) => JSON.stringify(e, (e, t) => {
	if (t && typeof t == "object" && !Array.isArray(t)) {
		let e = t;
		return Object.fromEntries(Object.keys(e).sort().map((t) => [t, e[t]]));
	}
	return t;
}), t6 = (e) => de(e).length ? void 0 : e6(e), n6 = (e) => e6((e ?? []).filter((e) => e.scope === "payment").map(r6)), r6 = ({ tone: e, announcement: n, ...r }) => t(r), i6 = (e) => e6((e ?? []).filter((e) => e.scope === "payment").map(t)), a6 = (e) => {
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
				text: hy({ value: t }, Object.fromEntries(Object.entries(n ?? {}).map(([t, n]) => [t, d(e.locale).direction === "rtl" && n ? `⁨${n}⁩` : n]))),
				format: "markdown"
			};
		}),
		...a.length ? { actions: a } : {}
	};
}, o6 = (e) => e6(e ?? null), s6 = (e, t) => {
	let n = i3(e).find((e) => e.code === t);
	if (!n) return e6(null);
	let { logo: r, ...i } = n;
	return e6(i);
}, c6 = (e) => {
	let t = {
		...ye,
		...e
	};
	return e6({
		amount: x3(t.initialAmount),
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
		messages: n6(t.messages),
		actions: i6(t.actions)
	});
}, l6 = (e, t, n) => e6({
	identity: n,
	elements: D(e.elementGroups),
	amount: t.amount,
	currency: t.currency,
	paymentContextId: t.paymentContextId,
	offers: e.offers,
	checkout: e.checkout,
	selectedOfferId: e.selectedOfferId,
	items: e.purchaseItems,
	displayItems: e.displayItems?.filter((e) => e.scope === "payment"),
	selectedBonusCode: e.selectedBonusCode,
	bonus: s6(e.bonuses, e.selectedBonusCode ?? null),
	resolvedOffer: t.offer,
	orderPricing: t.orderPricing,
	resolvedItems: t.items,
	resolvedDisplayItems: t.displayItems,
	messages: (e.messages ?? []).filter((e) => e.scope === "payment").map(r6),
	resolvedMessages: t.messages?.map(({ tone: e, announcement: t, ...n }) => n),
	actions: i6(e.actions),
	resolvedActions: t.actions
}), u6 = (e, t, n) => {
	if (n !== void 0 && (typeof n != "string" || n.toUpperCase() !== e.currency.toUpperCase())) return !1;
	if (typeof t == "string") return T(t) && (e.amount === void 0 || V(e.amount, t) === 0);
	if (t == null) return !0;
	if (typeof t != "object" || Array.isArray(t)) return !1;
	let r = t;
	return typeof r.currency == "string" && r.currency.toUpperCase() !== e.currency.toUpperCase() ? !1 : r.value === void 0 ? !0 : typeof r.value != "string" || !T(r.value) ? !1 : e.amount === void 0 || V(e.amount, r.value) === 0;
}, d6 = (e, t) => JSON.stringify([e, t]), f6 = (e, t, n) => {
	let r = e.filter((e) => e.available).flatMap((e) => {
		let t = e.action === "restart" ? "restart" : M(e.action);
		if (!t) return [];
		let r = _(e.presentation);
		return [{
			id: e.identity,
			contentId: e.id,
			chrome: r.appearance !== "plain",
			type: ve.BUTTON,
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
}, p6 = ({ config: e, attempt: r, screen: i, paymentStatus: a, paymentId: o, authoritativeAmount: s, authoritativeCurrency: c, previewAmount: l, additionalAwards: u, bonusPreviewOwned: f = i === "bonusSelection", translateKey: p, resolveTextKey: m, formatCurrencyValue: h, canRestartPurchase: g }) => {
	let v = n(e), y = i === "summary", b = r?.context, x = b && b.merchantId === e.merchantId && (r.contextOrigin === "captured" || r.authorityVerified) && (!y || "paymentId" in b && b.paymentId === o && (r.contextOrigin === "captured" || u6(b, s, c))) ? b : void 0, S = e.lockAmount ? e.initialAmount : l ?? e.initialAmount;
	if (!x && !y && r?.phase !== "known" && r?.phase !== "unknown" && !v.length) try {
		x = E3({
			config: e,
			amount: S,
			resolveText: p,
			resolveTextKey: m,
			formatAmount: h
		});
	} catch {}
	let C = d(String(e.locale)), w = d(x?.locale ?? String(e.locale)), T = (t) => _y(t, S ? h(S) : void 0, e.currency, C.direction), D = !n({ messages: e.messages }).length, O = !n({ actions: e.actions }).length, ee = D ? (e.messages ?? []).filter((e) => e.scope === "global").map((e) => ({
		...t(e),
		presentation: I(e)
	})).map(({ params: e, text: t, presentation: n, ...r }) => ({
		...r,
		presentation: n,
		text: hy(m(t), T(e)),
		format: "markdown",
		localisation: C
	})) : [], k = (x?.messages ?? []).map((t) => ({
		...t,
		presentation: I(D ? e.messages?.find((e) => e.scope === "payment" && e.id === t.id) ?? {} : {}),
		localisation: w
	})), A = [], j = 0;
	for (let t of D ? e.messages ?? [] : []) if (t.scope === "global") {
		let e = ee.find((e) => e.id === t.id);
		e && A.push(e);
	} else {
		let e = k.at(j++);
		e && A.push(e);
	}
	A.push(...k.slice(j));
	let M = w3(A, i, a).filter((e) => e.text.value.trim().length > 0).map(({ screens: e, paymentStatuses: t, ...n }) => n), N = O ? (e.actions ?? []).filter((e) => e.scope === "global").map((e) => ({
		...t(e),
		presentation: I(e)
	})).map(({ params: e, label: t, presentation: n, ...r }) => ({
		...r,
		presentation: n,
		label: gy(m(t), T(e)),
		localisation: C
	})) : [], P = (x?.actions ?? []).map((t) => ({
		...t,
		presentation: I(O ? e.actions?.find((e) => e.scope === "payment" && e.id === t.id) ?? {} : {}),
		localisation: w
	})), F = [], L = 0;
	for (let t of O ? e.actions ?? [] : []) if (t.scope === "global") {
		let e = N.find((e) => e.id === t.id);
		e && F.push(e);
	} else {
		let e = P.at(L++);
		e && F.push(e);
	}
	F.push(...P.slice(L));
	let te = i === "summary" && g, R = w3(F, i, a).filter((e) => e.label.value.trim().length > 0 && (e.action !== "restart" || te)).map(({ screens: e, paymentStatuses: t, ...n }) => ({
		...n,
		identity: d6(n.scope, n.id),
		available: !0
	})), ne = x ? (x.items ?? []).filter((e) => !(f && !y && e.source?.kind === "bonus") && (e.screens === void 0 || e.screens.includes(i)) && (C3.includes(i) || S3(e.paymentStatuses, a, !1))).map(({ screens: e, paymentStatuses: t, ...n }) => ({
		...n,
		localisation: w
	})) : [], z = e.purchaseItems === void 0 && e.paymentContextId === void 0 && !e.messages?.some((e) => e.scope === "payment") && !e.actions?.some((e) => e.scope === "payment") && !e.displayItems?.some((e) => e.scope === "payment");
	!b && y && z && ne.push(...(u ?? []).filter((e) => e.screens === void 0 || e.screens.includes(i)).map(({ screens: e, paymentStatuses: t, ...n }) => ({
		...n,
		localisation: C
	})));
	let re = v.length ? "error.purchase_configuration_invalid" : r?.error;
	return {
		purchase: x,
		elements: e.elementGroups === void 0 && x?.elements === void 0 ? void 0 : oe({
			groups: e.elementGroups ?? [],
			frozen: x ? x.elements ?? E(x) : void 0,
			messages: M,
			actions: R,
			items: ne,
			displayItems: [...x?.displayItems ?? [], ...E2(e.displayItems?.filter((e) => e.scope === "global"), {
				locale: String(e.locale),
				currency: e.currency,
				amount: S ? h(S) : void 0,
				resolveText: m,
				formatOptions: e.currencyFormatOptions
			})],
			screen: i,
			status: a
		}),
		configuredMessages: M,
		configuredActions: R,
		itemOptions: _(e.itemOptions, !0),
		actionLayout: ["row", "stack"].includes(e.actionLayout ?? "") ? e.actionLayout : void 0,
		hasCanonicalActions: e.elementGroups === void 0 && x?.elements === void 0 && (e.actions !== void 0 || !!x?.actions?.length),
		paymentStatus: a,
		orderPricing: x?.orderPricing,
		selectedOffer: x?.offer,
		items: ne,
		issues: v,
		purchaseError: re ? m(re) : void 0
	};
}, m6 = (e) => {
	if (!e) return;
	let t = e.toLowerCase();
	if (t === "ongoing") return "ongoing";
	if (t === "done") return "done";
}, h6 = /* @__PURE__ */ new Set(["ongoing"]), g6 = /* @__PURE__ */ new Set(["done"]), _6 = (e) => !!e && typeof e == "object" && !Array.isArray(e), v6 = (e) => {
	if (typeof e == "string") return e;
	if (_6(e)) return Object.entries(e).reduce((e, [t, n]) => (n == null || (e[t] = typeof n == "string" ? n : JSON.stringify(n)), e), {});
}, y6 = (e) => {
	if (e === "POST") return "POST";
	if (e === "GET") return "GET";
}, b6 = (e) => {
	if (!_6(e)) return;
	let t;
	if (typeof e.url == "string" && e.url.length > 0 ? t = e.url : typeof e.redirectUrl == "string" && e.redirectUrl.length > 0 && (t = e.redirectUrl), !t) return;
	let n = y6(e.method ?? e.redirectMethod), r = e1(e.type ?? e.redirectType), i, a;
	typeof e.scriptId == "string" ? i = e.scriptId : typeof e.redirectScriptId == "string" && (i = e.redirectScriptId), typeof e.userFlowDoneUrl == "string" ? a = e.userFlowDoneUrl : typeof e.redirectUserFlowDoneUrl == "string" && (a = e.redirectUserFlowDoneUrl);
	let o = e.data ?? e.redirectData;
	return b_({
		url: t,
		method: n1(n),
		data: v6(o),
		type: r1(r ?? "iframe"),
		scriptId: i,
		actionId: typeof e.actionId == "string" ? e.actionId : void 0,
		timeout: typeof e.actionId == "string" && e.actionId.length > 0 && _6(e.timeout) && typeof e.timeout.durationMs == "number" && Number.isSafeInteger(e.timeout.durationMs) && e.timeout.durationMs > 0 && e.timeout.durationMs <= 0x7fffffff && typeof e.timeout.reportUrl == "string" && /^https?:\/\//.test(e.timeout.reportUrl) && typeof e.timeout.reportToken == "string" && e.timeout.reportToken.length > 0 && e.timeout.reportToken.length <= 2048 ? {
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
}, x6 = (e) => {
	if (!_6(e)) return;
	let t = typeof e.actionUrl == "string" ? e.actionUrl : void 0, n = Array.isArray(e.fields) ? e.fields : void 0, r = n ? n.filter(_6) : void 0;
	if (t && r) return {
		actionUrl: t,
		fields: r
	};
}, S6 = (e, t) => {
	try {
		let t = JSON.parse(e);
		if (typeof t == "string") {
			let e = m6(t);
			return e ? {
				status: e,
				fullSnapshot: !1
			} : null;
		}
		if (!_6(t)) return null;
		let n = b6(t.redirect ?? t) ?? void 0, r = x6(t.form), i = m6(typeof t.status == "string" ? t.status : void 0), a = { fullSnapshot: !0 };
		return typeof t.paymentId == "string" && t.paymentId && (a.paymentId = t.paymentId), i && (a.status = i), n && (a.redirect = n), r && (a.form = r), a;
	} catch (e) {
		le.error(t, "[Cashier] Failed to parse payment status stream payload", e);
	}
	return null;
}, C6 = (e) => {
	let t = m6(e);
	return t ? h6.has(t) : !1;
}, w6 = (e) => {
	let t = m6(e);
	return t ? g6.has(t) : !1;
}, T6 = {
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
}, E6 = {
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
}, eb = {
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
}, tb = {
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
}, nb = {
	"account.unavailable": "Unavailable",
	"account.unavailable.status_label": "Status",
	"account.unavailable.description": "This saved payment method is unavailable. Choose another payment method."
}, rb = {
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
}, ib = {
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
}, ab = {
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
}, ob = (e) => ({
	"error.payment_types_unavailable": ib[e] ?? ib.en,
	"cta.retry": ab[e] ?? ab.en
}), sb = (e, t = "en", n = !1, r = !0) => {
	let i = t.split(/[-_]/)[0].toLowerCase(), a = i === "no" ? "nb" : i, o = {
		"wallet.loading": "Checking wallet availability…",
		"wallet.unavailable": "This wallet is unavailable. Choose another payment method.",
		"wallet.blocked": "Check your payment details to continue.",
		"wallet.processing": "Payment in progress…",
		"wallet.approval_failed": "We could not confirm your wallet approval. Try again or choose another payment method.",
		"wallet.invalid_amount": "This wallet cannot pay the amount shown. Check the amount or choose another payment method.",
		...ob(a),
		...eb,
		...tb[a],
		...rb[a] ?? nb,
		...E6[a] ?? T6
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
		let i = mp(t);
		if (i.length === 0) return "";
		if (n) return i.find((e) => e.length > 0) ?? "";
		if (!r) return "";
		let a = i.find(s);
		return a ? e[a] : hp(o, i);
	}, u = (t) => {
		let i = mp(t).filter((e) => e.length > 0);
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
}, cb = class extends Error {
	rejected;
	constructor(e, t) {
		super(e), this.rejected = t;
	}
}, lb = /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i, ub = (e) => e && typeof e == "object" && "error" in e && typeof e.error == "string" ? { error: e.error } : e instanceof Error && e.message ? { error: e.message } : { error: "error.payment_processing_failed" }, db = async ({ body: e, path: t, attempt: n, creation: r, client: i, walletApproved: a = !1 }) => {
	try {
		if (!r.accepts(n)) throw Error("error.payment_processing_failed");
		let o = await op({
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
		if (c || u || a && l !== void 0 && l >= 400) throw new cb(ub(c).error, u);
		if (typeof s?.paymentId != "string" || !s.paymentId.trim() || s.paymentId !== s.paymentId.trim() || a && !lb.test(s.paymentId)) throw Error("error.payment_id_missing");
		return a ? { paymentId: s.paymentId } : s;
	} catch (e) {
		let t = e instanceof cb && e.rejected;
		throw new cb(a ? t ? "error.payment_processing_failed" : "error.payment_creation_uncertain" : ub(e).error, t);
	}
}, fb = (e) => ({
	method: e.method,
	selectedPaymentType: e.gotoPaymentType,
	currency: e.currency,
	initialAmount: e.initialAmount,
	selectedBonusCode: null,
	paymentFormDraft: null,
	comboViewFormDraft: null,
	hasAppliedGotoPaymentType: !1,
	entryDecision: null
}), pb = fb(ye), mb = () => {
	throw Error("setCashierState must be used within a Cashier provider");
}, hb = {
	...ye,
	...pb,
	setCashierState: mb
}, gb = fl(hb), _b = fl(null), vb = () => K(_b), yb = {
	"cta.choose_bonus": "offer.choose",
	"cta.interactive_prompt.choose_bonus.title": "offer.choose",
	"bonus.interactive_prompt.no_bonus": "offer.none",
	"bonus.no_bonus_selected": "offer.not_selected"
}, bb = Object.keys(yb), xb = {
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
function Sb(e, t, n) {
	let r = bb.indexOf(t);
	if (r === -1 || n === void 0) return !1;
	let i = e.split(/[-_]/)[0].toLowerCase(), a = i === "no" ? "nb" : i;
	return n === xb.default[r] || n === xb[a]?.[r];
}
// src/context/i18n.tsx
var Cb = fl({
	translations: {},
	translateKey: (e) => typeof e == "string" ? e : "",
	translateKeys: (e) => mp(e).filter((e) => e.length > 0).at(-1) ?? "",
	resolveTextKey: (e) => typeof e == "string" && e.length > 0 ? {
		key: e,
		value: e
	} : { value: "" },
	resolveTextKeys: (e) => {
		let t = mp(e).filter((e) => e.length > 0).at(-1);
		return t ? {
			key: t,
			value: t
		} : { value: "" };
	},
	hasTranslation: () => !1,
	isTranslationVisible: !0
});
function wb({ children: e, translations: t, locale: n = "en", debug: r, isTranslationVisible: i }) {
	let a = q(() => sb(t, n, r, i), [
		t,
		n,
		r,
		i
	]);
	return /* @__PURE__ */ X(Cb.Provider, {
		value: a,
		children: e
	});
}
var Tb = {
	"cta.interactive_prompt.choose_bonus.desc": "offer.choose.description",
	"bonus.terms.title": "offer.terms",
	"bonus.selected.desc": "offer.selected.description"
}, Eb = () => {
	let e = K(Cb), { offers: t, locale: n } = K(gb);
	return q(() => {
		if (t === void 0) return e;
		let r = (t) => mp(t).flatMap((t) => {
			let r = yb[t];
			if (r) {
				let i = e.translations[t];
				return Sb(String(n), t, i) ? [r] : [r, t];
			}
			let i = Tb[t];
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
}, e8 = () => {
	let { hasTranslation: e, isTranslationVisible: t } = K(Cb);
	return {
		hasTranslation: e,
		isTranslationVisible: t
	};
};
// ../ui-foundation/src/lib/ContentRow.tsx
function t8({ leading: e, children: t, trailing: n, compact: r = !1, baseline: i = !1, wrapTrailing: a = !1 }) {
	let o = (e) => e != null && e !== !1;
	return /* @__PURE__ */ Z(bo, {
		"data-pc-summary-row-layout": !0,
		className: H("flex-nowrap gap-y-0 border-0 p-0", i ? "items-baseline" : "items-center", r ? "gap-x-2" : "gap-x-3"),
		children: [
			o(e) && /* @__PURE__ */ X(yo, { children: e }),
			/* @__PURE__ */ X("div", {
				"data-pc-ui": "",
				className: "min-w-0 flex-1",
				children: t
			}),
			o(n) && /* @__PURE__ */ X(cs, {
				className: H("shrink-0 text-end tabular-nums", a === !0 && "max-w-[45%] break-words", a === "narrow" && "max-w-[60%] break-words @sm:max-w-none"),
				children: n
			})
		]
	});
}
// ../../node_modules/colorjs.io/src/deltaE/deltaE2000.js
var n8 = 25 ** 7, r8 = Math.PI, i8 = 180 / r8, a8 = r8 / 180;
function o8(e) {
	let t = e * e;
	return t * t * t * e;
}
function s8(e, t, { kL: n = 1, kC: r = 1, kH: i = 1 } = {}) {
	[e, t] = sc([e, t]);
	let [a, o, s] = oc.from(e), c = nl.from(oc, [
		a,
		o,
		s
	])[1], [l, u, d] = oc.from(t), f = nl.from(oc, [
		l,
		u,
		d
	])[1];
	c < 0 && (c = 0), f < 0 && (f = 0);
	let p = o8((c + f) / 2), m = .5 * (1 - Math.sqrt(p / (p + n8))), h = (1 + m) * o, g = (1 + m) * u, _ = Math.sqrt(h ** 2 + s ** 2), v = Math.sqrt(g ** 2 + d ** 2), y = h === 0 && s === 0 ? 0 : Math.atan2(s, h), b = g === 0 && d === 0 ? 0 : Math.atan2(d, g);
	y < 0 && (y += 2 * r8), b < 0 && (b += 2 * r8), y *= i8, b *= i8;
	let x = l - a, S = v - _, C = b - y, w = y + b, T = Math.abs(C), E;
	_ * v === 0 ? E = 0 : T <= 180 ? E = C : C > 180 ? E = C - 360 : C < -180 ? E = C + 360 : el.warn("the unthinkable has happened");
	let D = 2 * Math.sqrt(v * _) * Math.sin(E * a8 / 2), O = (a + l) / 2, ee = (_ + v) / 2, k = o8(ee), A;
	A = _ * v === 0 ? w : T <= 180 ? w / 2 : w < 360 ? (w + 360) / 2 : (w - 360) / 2;
	let j = (O - 50) ** 2, M = 1 + .015 * j / Math.sqrt(20 + j), N = 1 + .045 * ee, P = 1;
	P -= .17 * Math.cos((A - 30) * a8), P += .24 * Math.cos(2 * A * a8), P += .32 * Math.cos((3 * A + 6) * a8), P -= .2 * Math.cos((4 * A - 63) * a8);
	let F = 1 + .015 * ee * P, I = 30 * Math.exp(-1 * ((A - 275) / 25) ** 2), L = 2 * Math.sqrt(k / (k + n8)), te = -1 * Math.sin(2 * I * a8) * L, R = (x / (n * M)) ** 2;
	return R += (S / (r * N)) ** 2, R += (D / (i * F)) ** 2, R += te * (S / (r * N)) * (D / (i * F)), Math.sqrt(R);
}
// ../../node_modules/colorjs.io/src/deltaE/deltaEOK.js
function c8(e, t) {
	[e, t] = sc([e, t]);
	let [n, r, i] = wc.from(e), [a, o, s] = wc.from(t), c = n - a, l = r - o, u = i - s;
	return Math.sqrt(c ** 2 + l ** 2 + u ** 2);
}
// ../../node_modules/colorjs.io/src/inGamut.js
var l8 = 75e-6;
function u8(e, t, { epsilon: n = l8 } = {}) {
	e = sc(e), t ||= e.space, t = cc.get(t);
	let r = e.coords;
	return t !== e.space && (r = t.from(e)), t.inGamut(r, { epsilon: n });
}
// ../../node_modules/colorjs.io/src/to.js
function d8(e, t, { inGamut: n } = {}) {
	e = sc(e), t = cc.get(t);
	let r = t.from(e), i = {
		space: t,
		coords: r,
		alpha: e.alpha
	};
	return n && (i = _S(i, n === !0 ? void 0 : n)), i;
}
d8.returns = "color";
// ../../node_modules/colorjs.io/src/getAll.js
function f8(e, t) {
	e = sc(e);
	let n = cc.get(t, t?.space), r = t?.precision, i;
	return i = !n || e.space.equals(n) ? e.coords.slice() : n.from(e), r === void 0 ? i : i.map((e) => ac(e, r));
}
// ../../node_modules/colorjs.io/src/get.js
function p8(e, t) {
	if (e = sc(e), t === "alpha") return e.alpha ?? 1;
	let { space: n, index: r } = cc.resolveCoord(t, e.space);
	return f8(e, n)[r];
}
// ../../node_modules/colorjs.io/src/setAll.js
function m8(e, t, n, r) {
	return e = sc(e), Array.isArray(t) && ([t, n, r] = [
		e.space,
		t,
		n
	]), t = cc.get(t), e.coords = t === e.space ? n.slice() : t.to(e.space, n), r !== void 0 && (e.alpha = r), e;
}
m8.returns = "color";
// ../../node_modules/colorjs.io/src/set.js
function h8(e, t, n) {
	if (e = sc(e), arguments.length === 2 && xc(arguments[1]) === "object") {
		let t = arguments[1];
		for (let n in t) h8(e, n, t[n]);
	} else if (typeof n == "function" && (n = n(p8(e, t))), t === "alpha") e.alpha = n;
	else {
		let { space: r, index: i } = cc.resolveCoord(t, e.space), a = f8(e, r);
		a[i] = n, m8(e, r, a);
	}
	return e;
}
h8.returns = "color";
// ../../node_modules/colorjs.io/src/clone.js
function g8(e) {
	return {
		space: e.space,
		coords: e.coords.slice(),
		alpha: e.alpha
	};
}
// ../../node_modules/colorjs.io/src/distance.js
function _8(e, t, n = "lab") {
	n = cc.get(n);
	let r = n.from(e), i = n.from(t);
	return Math.sqrt(r.reduce((e, t, n) => {
		let r = i[n];
		return dc(t) || dc(r) ? e : e + (r - t) ** 2;
	}, 0));
}
// ../../node_modules/colorjs.io/src/deltaE/deltaECMC.js
var v8 = Math.PI / 180, y8 = 203, b8 = new cc({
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
	base: yc,
	fromBase(e) {
		return e.map((e) => e * y8);
	},
	toBase(e) {
		return e.map((e) => e / y8);
	}
}), x8 = 1.15, S8 = .66, C8 = 2610 / 2 ** 14, w8 = 2 ** 14 / 2610, T8 = .8359375, E8 = 2413 / 128, ex = 18.6875, tx = 1.7 * 2523 / 32, nx = 32 / (1.7 * 2523), rx = -.56, ix = 16295499532821565e-27, ax = {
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
}, ox = new cc({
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
	base: b8,
	M: ax,
	fromBase(e) {
		let [t, n, r] = e, i = x8 * t - .1499999999999999 * r, a = S8 * n - -.33999999999999997 * t, o = bc([
			i,
			a,
			r
		], ax.XYZtoCone).map(function(e) {
			let t = T8 + E8 * il(e / 1e4, C8), n = 1 + ex * il(e / 1e4, C8);
			return il(t / n, tx);
		}), [s, c, l] = bc(o, ax.ConetoIab);
		return [
			.43999999999999995 * s / (1 + rx * s) - ix,
			c,
			l
		];
	},
	toBase(e) {
		let [t, n, r] = e, i = (t + ix) / (.43999999999999995 - rx * (t + ix)), a = bc([
			i,
			n,
			r
		], ax.IabtoCone).map(function(e) {
			let t = T8 - il(e, nx), n = ex * il(e, nx) - E8;
			return 1e4 * il(t / n, w8);
		}), [o, s, c] = bc(a, ax.ConetoXYZ), l = (o + .1499999999999999 * c) / x8;
		return [
			l,
			(s + -.33999999999999997 * l) / S8,
			c
		];
	},
	formats: { jzazbz: { coords: [
		"<percentage> | <number>",
		"<number> | <percentage>",
		"<number> | <percentage>"
	] } }
}), sx = new cc({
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
	base: ox,
	fromBase: nl.fromBase,
	toBase: nl.toBase,
	formats: { jzczhz: { coords: [
		"<percentage> | <number>",
		"<number> | <percentage>",
		"<number> | <angle>"
	] } }
}), cx = .8359375, lx = 2413 / 128, ux = 18.6875, dx = 2610 / 16384, fx = 2523 / 32, px = 16384 / 2610, mx = 32 / 2523, hx = {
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
			.5,
			.5,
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
}, gx = new cc({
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
	base: b8,
	M: hx,
	fromBase(e) {
		return function(e) {
			let t = e.map(function(e) {
				return ((cx + lx * (e / 1e4) ** dx) / (1 + ux * (e / 1e4) ** dx)) ** fx;
			});
			return bc(t, hx.LMStoIPT);
		}(bc(e, hx.XYZtoLMS));
	},
	toBase(e) {
		let t = function(e) {
			return bc(e, hx.IPTtoLMS).map(function(e) {
				return 1e4 * (Math.max(e ** mx - cx, 0) / (lx - ux * e ** mx)) ** px;
			});
		}(e);
		return bc(t, hx.LMStoXYZ);
	},
	formats: { ictcp: { coords: [
		"<percentage> | <number>",
		"<number> | <percentage>",
		"<number> | <percentage>"
	] } }
}), _x = ic.D65, vx = .42, yx = 1 / vx, bx = 2 * Math.PI, xx = {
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
}, Sx = {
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
}, Cx = {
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
}, wx = 180 / Math.PI, Tx = Math.PI / 180;
function Ex(e, t) {
	return e.map((e) => {
		let n = il(t * Math.abs(e) * .01, vx);
		return 400 * mc(n, e) / (n + 27.13);
	});
}
function e5(e, t) {
	let n = 100 / t * 27.13 ** yx;
	return e.map((e) => {
		let t = Math.abs(e);
		return mc(n * il(t / (400 - t), yx), e);
	});
}
function t5(e) {
	let t = vc(e);
	t <= Cx.h[0] && (t += 360);
	let n = Ec(Cx.h, t) - 1, [r, i] = Cx.h.slice(n, n + 2), [a, o] = Cx.e.slice(n, n + 2), s = Cx.H[n], c = (t - r) / a;
	return s + 100 * c / (c + (i - t) / o);
}
function n5(e) {
	let t = (e % 400 + 400) % 400, n = Math.floor(.01 * t);
	t %= 100;
	let [r, i] = Cx.h.slice(n, n + 2), [a, o] = Cx.e.slice(n, n + 2);
	return vc((t * (o * r - a * i) - 100 * r * o) / (t * (o - a) - 100 * o));
}
function r5(e, t, n, r, i) {
	let a = {};
	a.discounting = i, a.refWhite = e, a.surround = r;
	let o = e.map((e) => e * 100);
	a.la = t, a.yb = n;
	let s = o[1], c = bc(o, xx.cat16), l = Sx[a.surround], u = l[0];
	a.c = l[1], a.nc = l[2];
	let d = (1 / (5 * a.la + 1)) ** 4;
	a.fl = d * a.la + .1 * (1 - d) * (1 - d) * Math.cbrt(5 * a.la), a.flRoot = a.fl ** .25, a.n = a.yb / s, a.z = 1.48 + Math.sqrt(a.n), a.nbb = .725 * a.n ** -.2, a.ncb = a.nbb;
	let f = i ? 1 : Math.max(Math.min(u * (1 - 1 / 3.6 * Math.exp((-a.la - 42) / 92)), 1), 0);
	a.dRgb = c.map((e) => gc(1, s / e, f)), a.dRgbInv = a.dRgb.map((e) => 1 / e);
	let p = Ex(c.map((e, t) => e * a.dRgb[t]), a.fl);
	return a.aW = a.nbb * (2 * p[0] + p[1] + .05 * p[2]), a;
}
var i5 = r5(_x, 64 / Math.PI * .2, 20, "average", !1);
function a5(e, t) {
	if (!(e.J !== void 0 ^ e.Q !== void 0)) throw Error("Conversion requires one and only one: 'J' or 'Q'");
	if (!(e.C !== void 0 ^ e.M !== void 0 ^ e.s !== void 0)) throw Error("Conversion requires one and only one: 'C', 'M' or 's'");
	if (!(e.h !== void 0 ^ e.H !== void 0)) throw Error("Conversion requires one and only one: 'h' or 'H'");
	if (e.J === 0 || e.Q === 0) return [
		0,
		0,
		0
	];
	let n = 0;
	n = e.h === void 0 ? n5(e.H) * Tx : vc(e.h) * Tx;
	let r = Math.cos(n), i = Math.sin(n), a = 0;
	e.J === void 0 ? e.Q !== void 0 && (a = .25 * t.c * e.Q / ((t.aW + 4) * t.flRoot)) : a = il(e.J, .5) * .1;
	let o = 0;
	e.C === void 0 ? e.M === void 0 ? e.s !== void 0 && (o = 4e-4 * e.s ** 2 * (t.aW + 4) / t.c) : o = e.M / t.flRoot / a : o = e.C / a;
	let s = il(o * (1.64 - .29 ** t.n) ** -.73, 10 / 9), c = .25 * (Math.cos(n + 2) + 3.8), l = t.aW * il(a, 2 / t.c / t.z), u = 5e4 / 13 * t.nc * t.ncb * c, d = l / t.nbb, f = 23 * (d + .305) * uc(s, 23 * u + s * (11 * r + 108 * i)), p = f * r, m = f * i, h = e5(bc([
		d,
		p,
		m
	], xx.m1).map((e) => e / 1403), t.fl);
	return bc(h.map((e, n) => e * t.dRgbInv[n]), xx.cat16Inv).map((e) => e / 100);
}
function o5(e, t) {
	let n = e.map((e) => e * 100), r = Ex(bc(n, xx.cat16).map((e, n) => e * t.dRgb[n]), t.fl), i = r[0] + (-12 * r[1] + r[2]) / 11, a = (r[0] + r[1] - 2 * r[2]) / 9, o = (Math.atan2(a, i) % bx + bx) % bx, s = .25 * (Math.cos(o + 2) + 3.8), c = 5e4 / 13 * t.nc * t.ncb * uc(s * Math.sqrt(i ** 2 + a ** 2), r[0] + r[1] + 1.05 * r[2] + .305), l = il(c, .9) * (1.64 - .29 ** t.n) ** .73, u = t.nbb * (2 * r[0] + r[1] + .05 * r[2]), d = il(u / t.aW, .5 * t.c * t.z), f = 100 * il(d, 2), p = 4 / t.c * d * (t.aW + 4) * t.flRoot, m = l * d, h = m * t.flRoot, g = vc(o * wx), _ = t5(g);
	return {
		J: f,
		C: m,
		h: g,
		s: 50 * il(t.c * l / (t.aW + 4), .5),
		Q: p,
		M: h,
		H: _
	};
}
new cc({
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
	base: yc,
	M: xx,
	fromBase(e) {
		this.ε === void 0 && (this.ε = Object.values(this.coords)[1].refRange[1] / 1e5);
		let t = o5(e, i5), n = Math.abs(t.M) < this.ε;
		return [
			t.J,
			n ? 0 : t.M,
			n ? null : t.h
		];
	},
	toBase(e) {
		return a5({
			J: e[0],
			M: e[1],
			h: e[2]
		}, i5);
	}
});
// ../../node_modules/colorjs.io/src/spaces/hct.js
var s5 = ic.D65, c5 = 216 / 24389, l5 = 24389 / 27;
function u5(e) {
	return e > 8 ? ((e + 16) / 116) ** 3 : e / l5;
}
function d5(e, t) {
	let [n, r, i] = e, a = [], o = 0;
	if (i === 0) return [
		0,
		0,
		0
	];
	let s = u5(i);
	o = i > 0 ? .00379058511492914 * i ** 2 + .608983189401032 * i + .9155088574762233 : 9514440756550361e-21 * i ** 2 + .08693057439788597 * i - 21.928975842194614;
	let c = 0, l = 1e400, u = [
		0,
		0,
		0
	];
	for (; c <= 15;) {
		a = a5({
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
function f5(e, t) {
	var n = e[1];
	let r = 116 * (n > c5 ? Math.cbrt(n) : (l5 * n + 16) / 116) - 16;
	if (r === 0) return [
		0,
		0,
		0
	];
	let i = o5(e, p5);
	return [
		vc(i.h),
		i.C,
		r
	];
}
var p5 = r5(s5, 200 / Math.PI * u5(50), u5(50) * 100, "average", !1), m5 = new cc({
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
	base: yc,
	fromBase(e) {
		this.ε === void 0 && (this.ε = Object.values(this.coords)[1].refRange[1] / 1e5);
		let t = f5(e, p5);
		return t[1] < this.ε && (t[1] = 0, t[0] = null), t;
	},
	toBase(e) {
		return d5(e, p5);
	},
	formats: { color: {
		id: "--hct",
		coords: [
			"<number> | <angle>",
			"<percentage> | <number>",
			"<percentage> | <number>"
		]
	} }
}), h5 = Math.PI / 180, g5 = [
	1,
	.007,
	.0228
];
function _5(e) {
	e[1] < 0 && (e = m5.fromBase(m5.toBase(e)));
	let t = Math.log(Math.max(1 + g5[2] * e[1] * p5.flRoot, 1)) / g5[2], n = e[0] * h5, r = t * Math.cos(n), i = t * Math.sin(n);
	return [
		e[2],
		r,
		i
	];
}
// ../../node_modules/colorjs.io/src/spaces/helmlab.js
var { cos: Q, sin: $, sqrt: v5, atan2: y5, exp: b5, abs: x5, pow: S5, PI: C5 } = Math, w5 = [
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
], T5 = [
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
], E5 = [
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
], e7 = [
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
], t7 = [
	.47229813098762524,
	.5149184096354483,
	.5113233386366979
], n7 = [
	2.1173067060606283,
	1.9420552485353544,
	1.9557096741686448
], r7 = {
	CAT_TO_HELM: w5,
	CAT_FROM_HELM: T5,
	M1: E5,
	M1_INV: e7,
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
}, i7 = -.02833024015436984, a7 = -.21131429516166544, o7 = .2189784817615645, s7 = -.06871898981942523, c7 = .005506053349515315, l7 = -.0641329861299175, u7 = -.053592461436994296, d7 = -.00954137464208059, f7 = .2676231133101982, p7 = .8934892185255707, m7 = .7173169828841472, h7 = .6915224124600773, g7 = .48647127559605596, _7 = .9853124591201782, v7 = .5385456675962418, y7 = .12508858146241716, b7 = .6768950256217603, x7 = -.4963251525324449, S7 = -.09564696283240552, C7 = -.029053748937210654, w7 = 1.3346761652952872, T7 = -.1698908144723919, E7 = -.195370576218515, e9 = .5330819227283227, t9 = .08863325582067766, n9 = .9365540137751136, r9 = .13789738139719568, i9 = .061650260197979936, a9 = .0641970862504494, o9 = -.027401052793571013, s9 = -.09900209889026965, c9 = .059635520647228726, l9 = -.013586499967803128, u9 = .2253393118474472, d9 = -1.5239477450767043, f9 = -1.751157310240011, p9 = -.43576378069144767, m9 = 1.060094063845983, h9 = .47931193034584496, g9 = -.2622579649434462, _9 = .13610794232685908, v9 = .1168702235362288, y9 = -.01617739641422492, b9 = .038145638815030566, x9 = -28.2 * C5 / 180, S9 = Q(x9), C9 = $(x9);
function w9(e) {
	return i7 * Q(e) + a7 * $(e) + o7 * Q(2 * e) + s7 * $(2 * e) + c7 * Q(3 * e) + l7 * $(3 * e) + u7 * Q(4 * e) + d7 * $(4 * e);
}
function T9(e) {
	return .02833024015436984 * $(e) + a7 * Q(e) + -2 * o7 * $(2 * e) + 2 * s7 * Q(2 * e) + -3 * c7 * $(3 * e) + 3 * l7 * Q(3 * e) + -4 * u7 * $(4 * e) + 4 * d7 * Q(4 * e);
}
function E9(e) {
	return b5(E7 * Q(e) + e9 * $(e) + t9 * Q(2 * e) + n9 * $(2 * e) + r9 * Q(3 * e) + i9 * $(3 * e) + a9 * Q(4 * e) + o9 * $(4 * e));
}
function eS(e) {
	let t = e - .5;
	return b5(pc(-30, d9 * t + f9 * t * t, 30));
}
function tS(e, t) {
	let n = p9 * Q(e) + m9 * $(e) + h9 * Q(2 * e) + g9 * $(2 * e);
	return b5(pc(-30, (t - .5) * n, 30));
}
function nS(e) {
	return b5(_9 * Q(e) + v9 * $(e) + y9 * Q(2 * e) + b9 * $(2 * e));
}
function rS(e) {
	return 1 + s9 * Q(e) + c9 * $(e) + l9 * Q(2 * e) + u9 * $(2 * e);
}
function iS(e, t) {
	let n = x7 * Q(t) + S7 * $(t), r = e;
	for (let t = 0; t < 15; t++) {
		let t = r * (1 - r), i = 1 - 2 * r, a = r + (v7 + n) * t + y7 * t * (.5 - r) + b7 * t * t - e, o = 1 + (v7 + n) * i + y7 * (i * (.5 - r) - t) + b7 * 2 * t * i;
		x5(o) < 1e-10 && (o = 1), r -= a / o;
	}
	return r;
}
function aS(e, t) {
	let n = C7 + w7 * Q(t) + T7 * $(t), r = e;
	for (let t = 0; t < 12; t++) {
		let t = r < 1 ? 1 - r : 0, i = n * r * t * t, a = b5(pc(-30, i, 30)), o = r * a - e, s = n * t * (1 - 3 * r), c = a * (1 + r * s);
		x5(c) < 1e-10 && (c = 1), r -= o / c;
	}
	return r;
}
var oS = function(e) {
	let t = bc(e, r7.CAT_TO_HELM), [n, r, i] = bc(t, r7.M1), a = il(n, t7[0]), o = il(r, t7[1]), s = il(i, t7[2]), [c, l, u] = bc([
		a,
		o,
		s
	], r7.M2), d = y5(u, l), f = v5(l * l + u * u), p = w9(d), m = d + p;
	l = f * Q(m), u = f * $(m);
	let h = f7 * S5(v5(l * l + u * u), pc(.01, p7, 10)), g = y5(u, l), _ = 1 + m7 * Q(g) + h7 * $(g) + g7 * Q(2 * g) + _7 * $(2 * g);
	c += h * _, d = y5(u, l), c = function(e, t) {
		let n = e * (1 - e), r = e + v7 * n + y7 * n * (.5 - e) + b7 * n * n;
		return r += n * (x7 * Q(t) + S7 * $(t));
	}(c, d), d = y5(u, l), c = function(e, t) {
		let n = C7 + w7 * Q(t) + T7 * $(t), r = e < 1 ? 1 - e : 0, i = n * e * r * r;
		return e * b5(pc(-30, i, 30));
	}(c, d), d = y5(u, l);
	let v = E9(d);
	l *= v, u *= v, d = y5(u, l), f = v5(l * l + u * u);
	let y = rS(d), b = f > 0 ? S5(f, y) : 0;
	l = b * Q(d), u = b * $(d);
	let x = eS(c);
	l *= x, u *= x, d = y5(u, l);
	let S = tS(d, c);
	l *= S, u *= S, d = y5(u, l), c *= nS(d);
	let C = l * S9 - u * C9, w = l * C9 + u * S9;
	return [
		c,
		C,
		w
	];
}, sS = function(e) {
	let [t, n, r] = e, i = n * S9 + r * C9, a = -n * C9 + r * S9;
	n = i, r = a;
	let o = y5(r, n);
	t /= nS(o), o = y5(r, n);
	let s = tS(o, t);
	n /= s, r /= s;
	let c = eS(t);
	n /= c, r /= c, o = y5(r, n);
	let l = v5(n * n + r * r), u = rS(o), d = l > 0 ? S5(l, 1 / u) : 0;
	n = d * Q(o), r = d * $(o), o = y5(r, n);
	let f = E9(o);
	n /= f, r /= f, o = y5(r, n), t = aS(t, o), o = y5(r, n), t = iS(t, o);
	let p = f7 * S5(v5(n * n + r * r), pc(.01, p7, 10)), m = y5(r, n), h = 1 + m7 * Q(m) + h7 * $(m) + g7 * Q(2 * m) + _7 * $(2 * m);
	t -= p * h;
	let g = y5(r, n);
	l = v5(n * n + r * r);
	let _ = g;
	for (let e = 0; e < 8; e++) {
		let e = _ + w9(_) - g, t = 1 + T9(_);
		x5(t) < 1e-10 && (t = 1), _ -= e / t;
	}
	n = l * Q(_), r = l * $(_);
	let [v, y, b] = bc([
		t,
		n,
		r
	], r7.M2_INV), x = il(v, n7[0]), S = il(y, n7[1]), C = il(b, n7[2]), w = bc([
		x,
		S,
		C
	], r7.M1_INV);
	return bc(w, r7.CAT_FROM_HELM);
}, cS = new cc({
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
	base: yc,
	M: r7,
	fromBase(e) {
		return oS(e);
	},
	toBase(e) {
		return sS(e);
	}
}), lS = -.9155125151657894, uS = 2.9268353744941558, dS = 3.966003089807536, fS = 1.9737081170404969, pS = 52.473130649294724, mS = .47897301074925214, hS = {
	deltaE76: 
	// ../../node_modules/colorjs.io/src/deltaE/deltaE76.js
	function(e, t) {
		return _8(e, t, "lab");
	},
	deltaECMC: function(e, t, { l: n = 2, c: r = 1 } = {}) {
		[e, t] = sc([e, t]);
		let [i, a, o] = oc.from(e), [, s, c] = nl.from(oc, [
			i,
			a,
			o
		]), [l, u, d] = oc.from(t), f = nl.from(oc, [
			l,
			u,
			d
		])[1];
		s < 0 && (s = 0), f < 0 && (f = 0);
		let p = i - l, m = s - f, h = a - u, g = o - d, _ = h ** 2 + g ** 2 - m ** 2, v = .511;
		i >= 16 && (v = .040975 * i / (1 + .01765 * i));
		let y = .0638 * s / (1 + .0131 * s) + .638, b;
		dc(c) && (c = 0), b = c >= 164 && c <= 345 ? .56 + Math.abs(.2 * Math.cos((c + 168) * v8)) : .36 + Math.abs(.4 * Math.cos((c + 35) * v8));
		let x = s ** 4, S = Math.sqrt(x / (x + 1900)), C = y * (S * b + 1 - S), w = (p / (n * v)) ** 2;
		return w += (m / (r * y)) ** 2, w += _ / C ** 2, Math.sqrt(w);
	},
	deltaE2000: s8,
	deltaEJz: 
	// ../../node_modules/colorjs.io/src/deltaE/deltaEJz.js
	function(e, t) {
		[e, t] = sc([e, t]);
		let [n, r, i] = sx.from(e), [a, o, s] = sx.from(t), c = n - a, l = r - o;
		dc(i) && dc(s) ? s = i = 0 : dc(i) ? i = s : dc(s) && (s = i);
		let u = i - s, d = 2 * Math.sqrt(r * o) * Math.sin(u / 2 * (Math.PI / 180));
		return Math.sqrt(c ** 2 + l ** 2 + d ** 2);
	},
	deltaEITP: 
	// ../../node_modules/colorjs.io/src/deltaE/deltaEITP.js
	function(e, t) {
		[e, t] = sc([e, t]);
		let [n, r, i] = gx.from(e), [a, o, s] = gx.from(t);
		return 720 * Math.sqrt((n - a) ** 2 + .25 * (r - o) ** 2 + (i - s) ** 2);
	},
	deltaEOK: c8,
	deltaEOK2: 
	// ../../node_modules/colorjs.io/src/deltaE/deltaEOK2.js
	function(e, t) {
		[e, t] = sc([e, t]);
		let [n, r, i] = wc.from(e), [a, o, s] = wc.from(t), c = n - a, l = 2 * (r - o), u = 2 * (i - s);
		return Math.sqrt(c ** 2 + l ** 2 + u ** 2);
	},
	deltaEHCT: function(e, t) {
		[e, t] = sc([e, t]);
		let [n, r, i] = _5(m5.from(e)), [a, o, s] = _5(m5.from(t));
		return Math.sqrt((n - a) ** 2 + (r - o) ** 2 + (i - s) ** 2);
	},
	deltaEHelmlab: function(e, t) {
		[e, t] = sc([e, t]);
		let [n, r, i] = cS.from(e), [a, o, s] = cS.from(t), c = n - a, l = r - o, u = i - s, d = 1 + lS * ((n + a) * .5 - .5) ** 2, f = 1 + uS * ((Math.sqrt(r ** 2 + i ** 2) + Math.sqrt(o ** 2 + s ** 2)) * .5), p = (c ** 2 / d ** 2 + dS * (l ** 2 + u ** 2) / f ** 2) ** (fS / 2);
		return (p / (1 + pS * p)) ** mS;
	}
}, gS = {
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
function _S(e, { method: t = el.gamut_mapping, space: n = void 0, deltaEMethod: r = "", jnd: i = 2, blackWhiteClamp: a = void 0 } = {}) {
	if (e = sc(e), fc(arguments[1]) ? n = arguments[1] : n ||= e.space, n = cc.get(n), u8(e, n, { epsilon: 0 })) return e;
	let o;
	if (t === "css") o = yS(e, { space: n });
	else if (t === "raytrace") o = xS(e, { space: n });
	else {
		if (t !== "clip") {
			Object.prototype.hasOwnProperty.call(gS, t) && ({method: t, jnd: i, deltaEMethod: r, blackWhiteClamp: a} = gS[t]);
			let s = s8;
			if (r !== "") {
				for (let e in hS) if ("deltae" + r.toLowerCase() === e.toLowerCase()) {
					s = hS[e];
					break;
				}
			}
			i === 0 && (i = 1e-16);
			let c = _S(d8(e, n), {
				method: "clip",
				space: n
			});
			if (s(e, c) > i) {
				if (a && Object.keys(a).length === 3) {
					let t = cc.resolveCoord(a.channel), n = p8(d8(e, t.space), t.id);
					if (dc(n) && (n = 0), n >= a.max) return d8({
						space: "xyz-d65",
						coords: ic.D65
					}, e.space);
					if (n <= a.min) return d8({
						space: "xyz-d65",
						coords: [
							0,
							0,
							0
						]
					}, e.space);
				}
				let r = cc.resolveCoord(t), c = r.space, l = r.id, u = d8(e, c);
				u.coords.forEach((e, t) => {
					dc(e) && (u.coords[t] = 0);
				});
				let d = (r.range || r.refRange)[0], f = function(e) {
					return Math.max(parseFloat(`1e${(e ? Math.floor(Math.log10(Math.abs(e))) : 0) - 2}`), 1e-6);
				}(i), p = d, m = p8(u, l);
				for (; m - p > f;) {
					let e = g8(u);
					e = _S(e, {
						space: n,
						method: "clip"
					}), s(u, e) - i < f ? p = p8(u, l) : m = p8(u, l), h8(u, l, (p + m) / 2);
				}
				o = d8(u, n);
			} else o = c;
		} else o = d8(e, n);
		if (t === "clip" || !u8(o, n, { epsilon: 0 })) {
			let e = Object.values(n.coords).map((e) => e.range || []);
			o.coords = o.coords.map((t, n) => {
				let [r, i] = e[n];
				return r !== void 0 && (t = Math.max(r, t)), i !== void 0 && (t = Math.min(t, i)), t;
			});
		}
	}
	return n !== e.space && (o = d8(o, e.space)), e.coords = o.coords, e;
}
_S.returns = "color";
var vS = {
	WHITE: {
		space: wc,
		coords: [
			1,
			0,
			0
		],
		alpha: 1
	},
	BLACK: {
		space: wc,
		coords: [
			0,
			0,
			0
		],
		alpha: 1
	}
};
function yS(e, { space: t } = {}) {
	let n = .02, r = 1e-4;
	if (e = sc(e), t ||= e.space, (t = cc.get(t)).isUnbounded) return d8(e, t);
	let i = d8(e, rl), a = i.coords[0];
	if (a >= 1) {
		let n = d8(vS.WHITE, t);
		return n.alpha = e.alpha, d8(n, t);
	}
	if (a <= 0) {
		let n = d8(vS.BLACK, t);
		return n.alpha = e.alpha, d8(n, t);
	}
	if (u8(i, t, { epsilon: 0 })) return d8(i, t);
	function o(e) {
		let n = d8(e, t), r = Object.values(t.coords);
		return n.coords = n.coords.map((e, t) => {
			if ("range" in r[t]) {
				let [n, i] = r[t].range;
				return pc(n, e, i);
			}
			return e;
		}), n;
	}
	let s = 0, c = i.coords[1], l = !0, u = g8(i), d = o(u), f = c8(d, u);
	if (f < n) return d;
	for (; c - s > r;) {
		let e = (s + c) / 2;
		if (u.coords[1] = e, l && u8(u, t, { epsilon: 0 })) s = e;
		else if (d = o(u), (f = c8(d, u)) < n) {
			if (n - f < r) break;
			l = !1, s = e;
		} else c = e;
	}
	return d;
}
function bS(e, t, n = [
	0,
	0,
	0
], r = [
	1,
	1,
	1
]) {
	let i = 1e400, a = -1e400, o = [];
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
function xS(e, { space: t } = {}) {
	if (e = sc(e), t ||= e.space, (t = cc.get(t)).isUnbounded) return d8(e, t);
	let n = d8(e, rl), [r, i, a] = n.coords;
	if (r >= 1) {
		let n = d8(vS.WHITE, t);
		return n.alpha = e.alpha, d8(n, t);
	}
	if (r <= 0) {
		let n = d8(vS.BLACK, t);
		return n.alpha = e.alpha, d8(n, t);
	}
	let o = t, s = t.rgbGamut;
	if (s !== void 0 && (t = s), !lc(t, tl)) throw Error("An RGB gamut is required");
	let [c, l] = Object.values(t.coords)[0].range, u = [
		l,
		l,
		l
	], d = t.linearGamut;
	d !== void 0 && (l = d8({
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
	], p = d8(n, t);
	if (!p.coords.every((e) => c <= e && e <= l)) {
		let e = d8({
			space: rl,
			coords: [
				r,
				0,
				a
			]
		}, t).coords, n = c + 1e-12, i = l - 1e-12, o = p.coords;
		for (let s = 0; s < 4; s++) {
			if (s) {
				let e = d8(p, rl);
				e.coords[0] = r, e.coords[2] = a, p = d8(e, t);
			}
			let c = bS(e, p.coords, f, u);
			if (c.length === 0) {
				p.coords = [...o];
				break;
			}
			s && p.coords.every((e) => n < e && e < i) && (e = [...p.coords]), o = c, p.coords = [...c];
		}
	}
	p = d8(p, o);
	let m = Object.values(o.coords);
	return p.coords = p.coords.map((e, t) => {
		if ("range" in m[t]) {
			let [n, r] = m[t].range;
			return pc(n, e, r);
		}
		return e;
	}), p;
}
// ../../node_modules/colorjs.io/src/serialize.js
function SS(e, t = {}) {
	let { precision: n = el.precision, format: r, inGamut: i = !0, coords: a, alpha: o, commas: s } = t, c, l = sc(e), u = r, d = l.parseMeta;
	d && !r && (d.format.canSerialize() && (r = d.format, u = d.formatId), a ??= d.types, o ??= d.alphaType, s ??= d.commas), u && (r = l.space.getFormat(r) ?? cc.findFormat(u)), r || (r = l.space.getFormat("default") ?? cc.DEFAULT_FORMAT, u = r.name), r && r.space && r.space !== l.space && (l = d8(l, r.space));
	let f = l.coords.slice();
	if ((i ||= r.toGamut) && !u8(l) && (f = _S(g8(l), i === !0 ? void 0 : i).coords), r.type === "custom") {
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
				u === "<percentage>" && (e = "%", i *= 100), i = _c(i, {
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
// ../ui-foundation/src/lib/icons/ChoosePaymentTypeIcon.tsx
function CS({ className: e, strokeWidth: t = fa }) {
	return /* @__PURE__ */ X(ya, {
		"data-pc-ui": "",
		size: 20,
		"aria-hidden": "true",
		focusable: "false",
		className: e,
		strokeWidth: t
	});
}
// ../ui-foundation/src/lib/icons/MinusIcon.tsx
function wS({ className: e, strokeWidth: t = fa }) {
	return /* @__PURE__ */ X(xa, {
		"data-pc-ui": "",
		size: 20,
		"aria-hidden": "true",
		focusable: "false",
		className: e,
		strokeWidth: t
	});
}
// ../ui-foundation/src/lib/FullscreenLoader.tsx
function TS({ label: e = "Loading", message: t, testId: n, delayMs: r = 180, fadeInMs: i = 160, indicatorSize: a = "sm", indicatorTone: o = "current", iconSlot: s, className: c, onVisibleChange: l, style: u, ...d }) {
	let f = Math.max(0, r), p = Math.max(0, i), m = f > 0, h = p > 0, [g, _] = Y(!1), v = !m || g, y = t ?? e, b = o === "inverted" ? "text-[var(--pc-text-inverted-80,var(--pc-resolved-theme-surface))]" : "text-[var(--pc-color-foreground-muted,var(--pc-resolved-theme-foreground))]", x = h ? {
		...u,
		"--pc-fullscreen-loader-fade-in-ms": `${String(p)}ms`
	} : u;
	return yl(() => {
		if (!m) return;
		let e = window.setTimeout(() => {
			_(!0);
		}, f);
		return () => {
			window.clearTimeout(e);
		};
	}, [f, m]), yl(() => {
		l?.(v);
	}, [v, l]), v ? /* @__PURE__ */ Z("div", {
		"data-pc-ui": "",
		...d,
		"data-slot": "fullscreen-loader",
		"data-testid": n,
		role: "status",
		"aria-label": y,
		"aria-live": "polite",
		style: x,
		className: U(H("flex h-full min-h-full w-full min-w-0 flex-1", "flex-col items-center justify-center gap-4 px-6 py-7", "text-[var(--pc-resolved-theme-foreground)]", h ? "pc-fullscreen-loader-enter" : "opacity-100"), c),
		children: [/* @__PURE__ */ X(wi, {
			size: a,
			tone: o,
			iconSlot: s,
			fadeInMs: 0
		}), t ? /* @__PURE__ */ X("span", {
			"data-pc-ui": "",
			"data-slot": "fullscreen-loader-message",
			className: H("text-center text-sm font-medium leading-5", b),
			children: t
		}) : /* @__PURE__ */ X("span", {
			"data-pc-ui": "",
			className: "sr-only",
			children: y
		})]
	}) : null;
}
// ../ui-foundation/src/lib/composeAutofillPaint.ts
function ES(e) {
	let t = null;
	for (let n of [...e].reverse()) {
		let e = Sc(n);
		if (!e) return null;
		if (e.a === 0) continue;
		if (e.a === 1) {
			t = n;
			continue;
		}
		if (!t) return null;
		let r = SS({
			...hc(n),
			alpha: 1
		}, { precision: 8 }), i = Number((e.a * 100).toPrecision(12));
		t = `color-mix(in srgb, ${r} ${String(i)}%, ${t})`;
	}
	return t;
}
// ../cashier-ui/src/cashierWidth.ts
var eC = "mx-auto w-full max-w-[var(--pc-size-cashier-max-width,36rem)]", tC = `pc-geometry ${eC} ${Tr}`, nC = "var(--pc-color-background, var(--pc-resolved-theme-background, var(--pc-resolved-theme-surface)))", rC = [
	"linear-gradient(",
	"to bottom,",
	`${nC} 0%,`,
	`${nC} 8%,`,
	`color-mix(in srgb, ${nC} 92%, transparent) 16%,`,
	`color-mix(in srgb, ${nC} 78%, transparent) 26%,`,
	`color-mix(in srgb, ${nC} 40%, transparent) 42%,`,
	`color-mix(in srgb, ${nC} 18%, transparent) 64%,`,
	`color-mix(in srgb, ${nC} 6%, transparent) 84%,`,
	`color-mix(in srgb, ${nC} 0%, transparent) 100%`,
	")"
].join(" "), iC = {
	height: "8px",
	backgroundImage: [
		"linear-gradient(",
		"to bottom,",
		`color-mix(in srgb, ${nC} 0%, transparent) 0%,`,
		`color-mix(in srgb, ${nC} 6%, transparent) 16%,`,
		`color-mix(in srgb, ${nC} 18%, transparent) 36%,`,
		`color-mix(in srgb, ${nC} 40%, transparent) 58%,`,
		`color-mix(in srgb, ${nC} 78%, transparent) 74%,`,
		`color-mix(in srgb, ${nC} 92%, transparent) 84%,`,
		`${nC} 92%,`,
		`${nC} 100%`,
		")"
	].join(" "),
	backgroundRepeat: "no-repeat",
	backgroundSize: "100% 100%"
}, aC = {
	height: "8px",
	backgroundImage: rC,
	backgroundRepeat: "no-repeat",
	backgroundSize: "100% 100%"
};
// ../cashier-ui/src/CashierLoadingView.tsx
function oC(e) {
	return /* @__PURE__ */ X(TS, {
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
var sC = (e) => {
	let t = e.parentElement;
	for (; t;) {
		let e = window.getComputedStyle(t).overflowY;
		if (/(auto|scroll|overlay)/.test(e)) return t;
		t = t.parentElement;
	}
	return window;
}, cC = (e) => e === window, lC = {
	height: 0,
	canStick: !1,
	stuck: !1
};
function uC(e) {
	let [t, n] = Y(null), [r, i] = Y(null), [a, o] = Y(lC);
	return Sl(() => {
		if (!e || !t || !r) return;
		let n = sC(t), i = 0, a = !0, s = 0, c = () => {
			if (i = 0, a) {
				let e = r.getAttribute("data-stuck");
				r.removeAttribute("data-stuck"), s = r.getBoundingClientRect().height, e !== null && r.setAttribute("data-stuck", e), a = !1;
			}
			let e = cC(n), c = e ? 0 : n.getBoundingClientRect().top + n.clientTop, l = e ? window.innerHeight : n.clientHeight, u = s > 0 && s < l, d = {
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
		d?.observe(r), cC(n) || d?.observe(n);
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
		...e ? a : lC
	};
}
function dC({ sticky: e = !1, className: t, children: n }) {
	let { setAnchor: r, setHeader: i, height: a, canStick: o, stuck: s } = uC(e);
	return n ? /* @__PURE__ */ Z(wl, { children: [/* @__PURE__ */ X("div", {
		"data-pc-ui": "",
		ref: r,
		"aria-hidden": "true",
		className: "h-0 shrink-0"
	}), /* @__PURE__ */ X("div", {
		"data-pc-ui": "",
		className: H("w-full shrink-0 pointer-events-none", o ? "sticky top-0 z-40" : "relative"),
		style: o ? { height: a } : void 0,
		children: /* @__PURE__ */ Z("div", {
			"data-pc-ui": "",
			ref: i,
			"data-stuck": s ? "true" : void 0,
			"data-pc-scroll-obstruction": s ? "top" : void 0,
			className: H("relative group flex flex-col w-full pointer-events-auto bg-[var(--pc-color-background,var(--pc-resolved-theme-background,var(--pc-resolved-theme-surface)))]", t),
			children: [n, /* @__PURE__ */ X("div", {
				"data-pc-ui": "",
				"aria-hidden": "true",
				"data-slot": "sticky-header-stack-fade",
				"data-pc-scroll-obstruction": s ? "top" : void 0,
				style: aC,
				className: H("pointer-events-none absolute inset-x-0 top-full", !s && "hidden")
			})]
		})
	})] }) : null;
}
// ../cashier-ui/src/CashierScreenView.tsx
function fC({ id: e, className: t, contentId: n, contentClassName: r, header: i, stickyHeader: a = !1, fitted: o, fullHeight: s, constrainWidth: c = !0, children: l }) {
	let u = c ? eC : void 0, d = i ? /* @__PURE__ */ X("div", {
		"data-pc-ui": "",
		className: u,
		children: i
	}) : null;
	return /* @__PURE__ */ Z("div", {
		"data-pc-ui": "",
		id: e,
		className: H([
			"flex flex-col",
			s && "min-h-0 flex-1",
			t
		]),
		children: [d && (a ? /* @__PURE__ */ X(dC, {
			sticky: !0,
			children: d
		}) : d), /* @__PURE__ */ X("div", {
			"data-pc-ui": "",
			id: n,
			className: H([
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
var pC = "pc-cashier", mC = (e) => e.replace(/^-+|-+$/g, ""), hC = (e, t = "item") => {
	let n = mC((typeof e == "string" ? e : "").toLowerCase().replace(/[^a-z0-9]+/g, "-"));
	return n.length > 0 ? n : t;
}, gC = () => {
	let e = /* @__PURE__ */ new Map(), t = /* @__PURE__ */ new Set();
	return (n, r = "item") => {
		let i = hC(n, r), a = (e.get(i) ?? 0) + 1, o = a === 1 ? i : `${i}-${a.toString()}`;
		for (; t.has(o);) a += 1, o = `${i}-${a.toString()}`;
		return e.set(i, a), t.add(o), o;
	};
}, _C = (e) => {
	let t = (e, t = "item") => hC(e, t), n = (n, r) => {
		let i = t(n, "slot"), a = r?.slug ? t(r.slug, r.fallbackSlug ?? "item") : null;
		return a ? `${e}-${i}-${a}` : `${e}-${i}`;
	}, r = (e, n) => {
		let r = `${pC}__${t(e, "slot")}`, i = n?.slug ? t(n.slug, n.fallbackSlug ?? "item") : null;
		return i ? `${r} ${r}--${i}` : r;
	};
	return {
		prefix: e,
		baseClass: pC,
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
}, vC = _C(pC), yC = fl(vC), bC = (e) => {
	if (!e) return null;
	let t = hC(e, "");
	return t.length > 0 ? t : null;
};
function xC({ prefix: e, children: t }) {
	let n = bC(e) ?? pC, r = q(() => _C(n), [n]);
	return /* @__PURE__ */ X(yC.Provider, {
		value: r,
		children: t
	});
}
var SC = () => K(yC);
new Intl.Segmenter(void 0, { granularity: "grapheme" });
// ../ui/src/lib/RecordFieldPrimitives.tsx
var CC = {
	sm: "text-sm",
	xs: "text-xs"
};
H(CC.sm, "font-medium text-[var(--pc-resolved-theme-foreground)]"), H(CC.sm, "text-[var(--pc-resolved-theme-foreground)]", "break-words [overflow-wrap:anywhere]"), H("pc-pseudo-mono", CC.sm, "text-[var(--pc-resolved-theme-foreground)]", "break-words [overflow-wrap:anywhere]"), H("block min-w-0 max-w-full overflow-hidden text-ellipsis whitespace-nowrap"), ml(function(e, t) {
	let n = e["aria-expanded"];
	return /* @__PURE__ */ X(eo, {
		...e,
		ref: t,
		appearance: "ghost",
		variant: "neutral",
		size: "sm",
		iconOnly: !0,
		"data-active": !1,
		leadingIcon: n === !0 || n === "true" ? /* @__PURE__ */ X(_n, {}) : /* @__PURE__ */ X(ol, { className: "rtl:rotate-180" })
	});
});
// ../../node_modules/@base-ui/react/field/control/FieldControl.mjs
var wC = /*#__PURE__*/ W.forwardRef(function(e, t) {
	let { render: n, className: r, id: i, name: a, value: o, disabled: s = !1, onValueChange: c, defaultValue: l, autoFocus: u = !1, style: d, ...f } = e, { state: p, name: m, disabled: h, setTouched: g, setDirty: _, validityData: v, setFocused: y, setFilled: b, validationMode: x, validation: S } = rn(), { clearErrors: C, elementRef: w, submitCountRef: T } = wt(), E = h || s, D = m ?? a, O = {
		...p,
		disabled: E
	}, { labelId: ee } = mn(), k = un({ id: i }), [A] = bn({
		controlled: o,
		default: l,
		name: "FieldControl",
		state: "value"
	}), j = o !== void 0, M = j ? A : void 0, N = M == null ? void 0 : String(M), P = ca(() => S.inputRef.current?.value);
	Et(S.inputRef, k, N, P, !E, a), fo(() => {
		let e = N ?? S.inputRef.current?.value;
		e !== void 0 && b(e !== "");
	}, [
		N,
		S.inputRef,
		b
	]), yt(N, () => {
		N !== void 0 && (C(D), _(N !== (v.initialValue ?? "")), S.change(N));
	});
	let F = W.useRef(null), I = ua();
	return fo(() => {
		u && F.current === _o(ro(F.current)) && y(!0);
	}, [u, y]), li("input", e, {
		ref: [t, F],
		state: O,
		props: [
			{
				id: k,
				disabled: E,
				name: D,
				ref: S.inputRef,
				"aria-labelledby": ee,
				autoFocus: u,
				...j ? { value: M } : { defaultValue: l },
				onChange(e) {
					let t = e.currentTarget.value, n = ma(so, e.nativeEvent);
					c?.(t, n), j || (_(t !== (v.initialValue ?? "")), b(t !== ""), !e.nativeEvent.defaultPrevented && !n.isCanceled && (C(D), S.change(t)));
				},
				onFocus() {
					y(!0);
				},
				onBlur(e) {
					if (g(!0), y(!1), x === "onBlur") {
						let t = e.currentTarget.value;
						S.commit(t), j && queueMicrotask(() => {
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
							I.start(0, () => {
								T.current === n && S.commit(t.value);
							});
						} else S.commit(t);
					}
				}
			},
			f,
			(e) => S.getValidationProps(E, e)
		],
		stateAttributesMapping: hn
	});
});
process.env.NODE_ENV !== "production" && (wC.displayName = "FieldControl");
// ../../node_modules/@base-ui/react/input/Input.mjs
var TC = /*#__PURE__*/ W.forwardRef(function(e, t) {
	return /*#__PURE__*/ X(wC, {
		ref: t,
		...e
	});
});
process.env.NODE_ENV !== "production" && (TC.displayName = "Input");
// ../ui-foundation/src/lib/adopted/input.tsx
var EC = W.forwardRef(function({ className: e, type: t, ...n }, r) {
	return /* @__PURE__ */ X(TC, {
		ref: r,
		type: t,
		"data-slot": "input",
		className: U("pc-chat-input bg-[var(--pc-color-input-background,var(--pc-palette-input-background))] border-[var(--pc-color-input-border,var(--pc-internal-input-border,var(--pc-resolved-input-border)))] focus-visible:border-[var(--pc-color-input-focus-border,var(--pc-palette-input-focus-border))] focus-visible:ring-[var(--pc-color-input-focus-ring)] aria-invalid:ring-[var(--pc-color-input-invalid-focus-ring)] aria-invalid:border-[var(--pc-color-destructive-surface)] dark:aria-invalid:border-[var(--pc-color-destructive-surface)]/50 rounded-[var(--pc-radius-input,var(--pc-radius-2xl))] border py-1 text-base file:text-sm file:font-medium focus-visible:ring-3 aria-invalid:ring-3 md:text-sm w-full min-w-0 outline-none file:inline-flex file:border-0 file:bg-transparent file:text-[var(--pc-resolved-theme-foreground)] placeholder:text-[var(--pc-color-foreground-muted)] disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 h-[var(--pc-size-input-height,2rem)] px-[var(--pc-space-input-padding-x,0.625rem)] transition-[color,box-shadow,background-color] file:h-6", e),
		...n
	});
});
// ../ui-foundation/src/lib/InputGroup.tsx
function ew({ className: e, ...t }) {
	return /* @__PURE__ */ X("div", {
		"data-pc-ui": "",
		"data-slot": "input-group",
		role: "group",
		className: U("group/input-group pc-ui__field pc-chat-input-group bg-[var(--pc-color-input-background,var(--pc-palette-input-background))] border-[var(--pc-color-input-border,var(--pc-internal-input-border,var(--pc-resolved-input-border)))] has-[[data-slot=input-group-control]:focus-visible]:border-[var(--pc-color-input-focus-border,var(--pc-palette-input-focus-border))] has-[[data-slot=input-group-control]:focus-visible]:ring-[var(--pc-color-input-focus-ring)] has-[[data-slot][aria-invalid=true]]:ring-[var(--pc-color-input-invalid-focus-ring)] has-[[data-slot][aria-invalid=true]]:border-[var(--pc-color-destructive-surface)] rounded-[var(--pc-radius-button)] has-[>[data-align=block-end]]:rounded-[var(--pc-radius-input)] has-[>[data-align=block-start]]:rounded-[var(--pc-radius-input)] has-[>textarea]:rounded-[var(--pc-radius-input-multiline)] border in-data-[slot=combobox-content]:focus-within:border-inherit in-data-[slot=combobox-content]:focus-within:ring-0 has-[[data-slot=input-group-control]:focus-visible]:ring-3 has-[[data-slot][aria-invalid=true]]:ring-3 has-[>[data-align=block-end]]:h-auto has-[>[data-align=block-end]]:flex-col has-[>[data-align=block-start]]:h-auto has-[>[data-align=block-start]]:flex-col has-[>[data-align=block-end]]:[&>input]:pt-3 has-[>[data-align=block-start]]:[&>input]:pb-3 has-[>[data-align=inline-end]]:[&>input]:pr-1.5 has-[>[data-align=inline-start]]:[&>input]:pl-1.5 relative flex w-full min-w-0 items-center outline-none has-[>textarea]:h-auto h-[var(--pc-size-input-height,2.25rem)] forced-colors:has-[[data-slot=input-group-control]:focus-visible]:outline-2 forced-colors:has-[[data-slot=input-group-control]:focus-visible]:outline-solid forced-colors:has-[[data-slot=input-group-control]:focus-visible]:outline-offset-2 forced-colors:has-[[data-slot=input-group-control]:focus-visible]:outline-[CanvasText]", ot, et, e),
		...t
	});
}
var tw = ii("pc-chat-input-group-addon text-[var(--pc-color-foreground-muted)] **:data-[slot=kbd]:bg-[var(--pc-color-foreground-muted)]/10 h-auto gap-2 text-sm font-medium group-data-[disabled=true]/input-group:opacity-50 **:data-[slot=kbd]:rounded-[var(--pc-radius-input,var(--pc-radius-2xl))] **:data-[slot=kbd]:px-1.5 [&>svg:not([class*=size-])]:size-4 flex cursor-text items-center justify-center select-none py-2.5", {
	variants: { align: {
		"inline-start": "pc-chat-input-group-addon-align-inline-start order-first pl-3 has-[>button]:-ml-1 has-[>kbd]:-ml-1",
		"inline-end": "pc-chat-input-group-addon-align-inline-end order-last pr-3 has-[>button]:-mr-1 has-[>kbd]:-mr-1",
		"block-start": "pc-chat-input-group-addon-align-block-start order-first w-full justify-start px-3 pt-3 group-has-[>input]/input-group:pt-3.5 [.border-b]:pb-3.5",
		"block-end": "pc-chat-input-group-addon-align-block-end order-last w-full justify-start px-3 pb-3 group-has-[>input]/input-group:pb-3.5 [.border-t]:pt-3.5"
	} },
	defaultVariants: { align: "inline-start" }
});
function nw({ className: e, align: t = "inline-start", ...n }) {
	return /* @__PURE__ */ X("div", {
		"data-pc-ui": "",
		role: "group",
		"data-slot": "input-group-addon",
		"data-align": t,
		className: U(tw({ align: t }), e),
		onClick: (e) => {
			e.target.closest("button") || e.currentTarget.parentElement?.querySelector("input, textarea")?.focus();
		},
		...n
	});
}
var rw = W.forwardRef(function({ className: e, ...t }, n) {
	return /* @__PURE__ */ X(EC, {
		ref: n,
		"data-slot": "input-group-control",
		className: U("pc-chat-input-group-input rounded-none border-0 bg-transparent shadow-none ring-0 focus-visible:ring-0 aria-invalid:ring-0 dark:bg-transparent flex-1", e),
		...t
	});
}), iw = ml(function({ label: e, placeholder: t, value: n, disabled: r, onChange: i, density: a = "compact", ...o }, s) {
	let c = bl(), l = J(null), u = typeof e == "string" ? e : void 0, [d, f] = Y(""), p = n === void 0 ? d : String(n ?? "");
	return /* @__PURE__ */ Z(ew, {
		className: a === "compact" ? "h-8" : void 0,
		"data-disabled": r || void 0,
		children: [
			e && u === void 0 && /* @__PURE__ */ X("span", {
				"data-pc-ui": "",
				id: c,
				className: "sr-only",
				children: e
			}),
			/* @__PURE__ */ X(rw, {
				...o,
				ref: (e) => {
					l.current = e, rt(s, e);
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
				className: nn
			}),
			/* @__PURE__ */ X(nw, { children: /* @__PURE__ */ X(Se, { "aria-hidden": "true" }) }),
			p && !r && /* @__PURE__ */ X(nw, {
				align: "inline-end",
				children: /* @__PURE__ */ X(xn, {
					label: u?.trim() ? `Clear ${u}` : "Clear",
					onClear: () => {
						xe(l.current);
					}
				})
			})
		]
	});
});
_l(function({ label: e = "Search", placeholder: t = "Search", appearance: n = "pane", onSearchChange: r }) {
	let [i, a] = Y(""), [o, s] = Y(!1);
	return yl(() => {
		if (o) return;
		let e = i.trim();
		if (!e) {
			r("");
			return;
		}
		let t = window.setTimeout(() => {
			vl(() => {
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
	]), /* @__PURE__ */ X("div", {
		"data-pc-ui": "",
		"data-slot": "pane-search",
		className: n === "pane" ? "shrink-0 border-b border-[var(--pc-color-border)] bg-[var(--pc-resolved-theme-surface)] p-[var(--pc-resolved-space-inset-compact,0.5rem)]" : void 0,
		children: /* @__PURE__ */ X(iw, {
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
});
// ../../node_modules/@base-ui/react/collapsible/root/stateAttributesMapping.mjs
var aw = {
	...dr,
	...bi
}, ow = /*#__PURE__*/ W.forwardRef(function(e, t) {
	let { render: n, className: r, defaultOpen: i = !1, disabled: a = !1, onOpenChange: o, open: s, style: c, ...l } = e, u = ca(o), d = br({
		open: s,
		defaultOpen: i,
		onOpenChange: u,
		disabled: a
	}), f = W.useMemo(() => ({
		open: d.open,
		disabled: d.disabled,
		transitionStatus: d.transitionStatus
	}), [
		d.open,
		d.disabled,
		d.transitionStatus
	]), p = W.useMemo(() => ({
		...d,
		onOpenChange: u,
		state: f
	}), [
		d,
		u,
		f
	]), m = li("div", e, {
		state: f,
		ref: t,
		props: l,
		stateAttributesMapping: aw
	});
	return /*#__PURE__*/ X(ur.Provider, {
		value: p,
		children: m
	});
});
process.env.NODE_ENV !== "production" && (ow.displayName = "CollapsibleRoot");
// ../../node_modules/@base-ui/react/collapsible/trigger/CollapsibleTrigger.mjs
var sw = {
	...ri,
	...bi
}, cw = /*#__PURE__*/ W.forwardRef(function(e, t) {
	let { panelId: n, open: r, handleTrigger: i, state: a, disabled: o } = xr(), { className: s, disabled: c = o, render: l, nativeButton: u = !0, style: d, ...f } = e, { getButtonProps: p, buttonRef: m } = mi({
		disabled: c,
		focusableWhenDisabled: !0,
		native: u
	});
	return li("button", e, {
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
		stateAttributesMapping: sw
	});
});
process.env.NODE_ENV !== "production" && (cw.displayName = "CollapsibleTrigger");
// ../../node_modules/@base-ui/react/collapsible/panel/CollapsiblePanelCssVars.mjs
var lw = "--collapsible-panel-height", uw = "--collapsible-panel-width", dw = /*#__PURE__*/ W.forwardRef(function(e, t) {
	let { className: n, hiddenUntilFound: r, keepMounted: i, render: a, id: o, style: s, ...c } = e;
	/* istanbul ignore else -- `process.env.NODE_ENV` is a build-time constant under test */
	process.env.NODE_ENV !== "production" && W.useEffect(() => {
		r && i === !1 && _i("The `keepMounted={false}` prop on `Collapsible.Panel` is ignored when `hiddenUntilFound` is enabled, since the panel must remain mounted while closed.");
	}, [r, i]);
	let { defaultPanelId: l, mounted: u, onOpenChange: d, open: f, setMounted: p, setPanelIdState: m, setOpen: h, state: g, transitionStatus: _ } = xr(), v = r ?? !1, y = i ?? !1, b = o || void 0, x = b ?? l;
	fo(() => (m((e) => b ?? (e === null ? void 0 : e)), () => {
		m((e) => e === b ? null : e);
	}), [b, m]);
	let { height: S, props: C, ref: w, shouldPreventOpenAnimation: T, shouldRender: E, transitionStatus: D, width: O } = cr({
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
	}), ee = {
		...g,
		transitionStatus: D
	}, k = no(s, ee), A = li("div", {
		...e,
		style: void 0
	}, {
		state: ee,
		ref: w,
		props: [
			C,
			{ style: {
				[lw]: S === void 0 ? "auto" : `${S}px`,
				[uw]: O === void 0 ? "auto" : `${O}px`
			} },
			c,
			k ? { style: k } : void 0,
			T ? { style: { animationName: "none" } } : void 0
		],
		stateAttributesMapping: aw
	});
	return E ? A : null;
});
process.env.NODE_ENV !== "production" && (dw.displayName = "CollapsiblePanel");
// ../ui-foundation/src/lib/sidebar-menu.tsx
var fw = {
	default: "pc-sidebar-menu-button-size-default h-9 text-sm",
	sm: "pc-sidebar-menu-button-size-sm h-8 text-xs",
	lg: "pc-sidebar-menu-button-size-lg h-14 text-sm"
}, pw = H("bg-transparent text-[var(--pc-resolved-theme-foreground)]", "[--pc-internal-sidebar-row-hover:var(--pc-color-depth-2,var(--pc-color-sidebar-accent,var(--pc-palette-navigation-hover-background)))]", "[--pc-internal-sidebar-row-pressed:var(--pc-color-depth-2,var(--pc-palette-strong-selection-background))]", "hover:not-data-active:[background:var(--pc-internal-sidebar-row-hover)] active:[background:var(--pc-internal-sidebar-row-pressed)]", "focus-visible:ring-[var(--pc-color-input-focus-ring,var(--pc-color-border))]", "disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50"), mw = H("text-[var(--pc-resolved-sidebar-muted-foreground,var(--pc-color-foreground-muted))]", "enabled:hover:[--pc-internal-sidebar-muted-backing:var(--pc-internal-sidebar-row-hover)]", "enabled:active:[--pc-internal-sidebar-muted-backing:var(--pc-internal-sidebar-row-pressed)]", "data-[touch-active=true]:[--pc-internal-sidebar-muted-backing:var(--pc-internal-sidebar-row-pressed)]"), hw = ml(function({ isActive: e = !1, muted: t = !1, size: n = "default", className: r, render: i, ...a }, o) {
	let s = t && !e;
	return So({
		defaultTagName: "button",
		render: i,
		ref: o,
		props: {
			type: i ? void 0 : "button",
			"data-pc-ui": "",
			"data-slot": "sidebar-menu-button",
			"data-sidebar": "menu-button",
			"data-size": n,
			"data-active": e || void 0,
			"data-sidebar-muted": s || void 0,
			className: U("pc-sidebar-menu-button peer/menu-button group/menu-button flex w-full min-w-0 items-center gap-2 overflow-hidden rounded-[var(--pc-radius-xl)] pe-3 py-2 text-start outline-hidden cursor-pointer focus-visible:ring-2 [&_svg]:size-4 [&_svg]:shrink-0", "ps-[calc(var(--pc-sidebar-row-inset,0.75rem)+var(--pc-sidebar-row-depth,0)*var(--pc-sidebar-indent-step,1.5rem))]", "data-active:[background:var(--pc-resolved-navigation-row-selected-background,var(--pc-color-depth-2,var(--pc-color-selection)))] data-active:font-medium", pw, s && mw, fw[n], r),
			...a
		}
	});
});
ml(function({ showOnHover: e = !1, tooltipLabel: t, className: n, ...r }, i) {
	let a = /* @__PURE__ */ X("button", {
		type: "button",
		ref: i,
		"data-pc-ui": "",
		"data-slot": "sidebar-menu-action",
		"data-sidebar": "menu-action",
		className: U("pc-sidebar-menu-action absolute top-1/2 -translate-y-1/2 end-1 flex aspect-square w-5 items-center justify-center rounded-[var(--pc-radius-xl)] p-0 outline-hidden cursor-pointer focus-visible:ring-2 [&>svg]:size-4 [&>svg]:shrink-0", "after:absolute after:-inset-2 md:after:hidden", "bg-transparent text-sidebar-foreground ring-sidebar-ring hover:bg-sidebar-accent hover:text-sidebar-accent-foreground peer-hover/menu-button:text-sidebar-accent-foreground", "disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50", e && "md:opacity-0 group-hover/menu-item:opacity-100 group-focus-within/menu-item:opacity-100 aria-expanded:opacity-100 [@media(hover:none)]:opacity-100", n),
		...r
	});
	return t ? /* @__PURE__ */ X(gi, {
		label: t,
		disabled: r.disabled,
		children: a
	}) : a;
}), ml(function({ className: e, ...t }, n) {
	return /* @__PURE__ */ X("ul", {
		"data-pc-ui": "",
		ref: n,
		"data-slot": "sidebar-menu-sub",
		"data-sidebar": "menu-sub",
		className: U("relative flex w-full min-w-0 flex-col gap-1", "before:pointer-events-none before:absolute before:inset-y-0 before:z-10", "before:inset-s-[calc(0.9375rem+var(--pc-sidebar-row-depth,0)*var(--pc-sidebar-indent-step,1.5625rem))]", "before:border-s before:border-[var(--pc-color-border)]", e),
		...t
	});
}), ml(function(e, t) {
	return /* @__PURE__ */ X("li", {
		"data-pc-ui": "",
		ref: t,
		"data-slot": "sidebar-menu-sub-item",
		"data-sidebar": "menu-sub-item",
		...e
	});
}), ml(function(e, t) {
	return /* @__PURE__ */ X(hw, {
		ref: t,
		"data-slot": "sidebar-menu-sub-button",
		"data-sidebar": "menu-sub-button",
		...e
	});
}), fl(null);
// ../ui/src/lib/layout/useContainerWidth.ts
var gw = fl({});
gw.Provider;
var _w = (e) => sl.toArray(e).some((e) => typeof e == "string" ? e.trim().length > 0 : hl(e) && e.type === ll ? _w(e.props.children) : !0);
function vw({ title: e, level: t = 2, size: n = "rail", description: r, eyebrow: i, status: a, metadata: o, alignMediaWithTitle: s = !1, separateMetadata: c = !1, wrapMetadata: l = !1, alignInlineMediaWithHeading: u = !1, leadingVisual: d, navigation: f, actions: p, structuralActions: m, startActions: h, className: g }) {
	let { actions: _, hideTitle: v } = K(gw), y = {
		1: "h1",
		2: "h2",
		3: "h3",
		4: "h4",
		5: "h5",
		6: "h6"
	}[t], b = n === "main", x = _w(o), S = s && l && x, C = !!(i || r || x), w = C ? "basis-48" : "basis-[min(8rem,50%)]", T = C ? "[overflow-wrap:anywhere]" : "truncate focus-within:overflow-visible", E = _w(a), D = !(v || !e && !d && !a), O = D && _w(d), ee = S && O && u, k = O && /* @__PURE__ */ X("div", {
		"data-pc-ui": "",
		"data-slot": "workspace-pane-leading-visual",
		className: H("flex shrink-0 items-center [&>svg]:shrink-0", n === "main" ? "min-h-8 [&>svg]:size-5" : "min-h-6"),
		children: d
	}), A = /* @__PURE__ */ Z(wl, { children: [i && /* @__PURE__ */ X("div", {
		"data-pc-ui": "",
		children: i
	}), r && /* @__PURE__ */ X("div", {
		"data-pc-ui": "",
		"data-pc-heading": "description",
		children: r
	})] }), j = (s ? x : C) && /* @__PURE__ */ Z("div", {
		"data-pc-ui": "",
		"data-slot": "workspace-pane-details",
		className: H("flex min-w-0 flex-col [overflow-wrap:anywhere] text-sm text-[var(--pc-resolved-theme-muted-foreground)]", b ? "gap-[var(--pc-resolved-space-stack-gap-compact,0.5rem)]" : "gap-2", s && !S && "col-start-[-2] col-end-[-1] self-start", S && "max-w-full"),
		children: [
			!s && A,
			x && c && /* @__PURE__ */ X(Sr, {
				"data-slot": "workspace-pane-metadata-separator",
				className: "h-px w-full shrink-0 bg-[var(--pc-color-border)]"
			}),
			x && /* @__PURE__ */ X("div", {
				"data-pc-ui": "",
				"data-slot": "workspace-pane-metadata",
				className: H("flex min-w-0 flex-wrap items-center", b ? "gap-x-[calc(2*var(--pc-resolved-space-inline-gap,0.5rem))] gap-y-[var(--pc-resolved-space-stack-gap-compact,0.5rem)]" : "gap-x-4 gap-y-2"),
				children: o
			})
		]
	}), M = /* @__PURE__ */ Z("div", {
		"data-pc-ui": "",
		"data-slot": "workspace-pane-heading-text",
		className: H("flex min-w-0 flex-col", b ? "gap-[calc(var(--pc-resolved-space-stack-gap-compact,0.5rem)/2)]" : "gap-1", S ? "max-w-full" : "flex-1"),
		children: [D && /* @__PURE__ */ Z("div", {
			"data-pc-ui": "",
			className: H("flex min-w-0 flex-wrap items-center", b ? "gap-x-[var(--pc-resolved-space-inline-gap,0.5rem)] gap-y-[var(--pc-resolved-space-stack-gap-compact,0.5rem)]" : "gap-2"),
			children: [e && /* @__PURE__ */ X(y, {
				"data-pc-ui": "",
				"data-slot": "workspace-pane-title",
				"data-pc-heading": n === "main" ? "main" : "pane",
				className: H("min-w-0", !E && "flex-1", n === "main" ? "[overflow-wrap:anywhere]" : T),
				title: typeof e == "string" ? e : void 0,
				children: e
			}), E && /* @__PURE__ */ X("div", {
				"data-pc-ui": "",
				"data-slot": "workspace-pane-status",
				className: H("flex min-w-0 max-w-full flex-wrap items-center", b ? "gap-[var(--pc-resolved-space-inline-gap-compact,0.25rem)]" : "gap-1"),
				children: a
			})]
		}), s ? A : j]
	}), N = _w(p) || _w(_), P = _w(m), F = _w(h), I = n === "main" ? "min-h-20 py-[var(--pc-resolved-space-inset-spacious,1rem)]" : "py-[var(--pc-resolved-space-inset,0.75rem)]";
	return !D && !N && !P && !F && !C && !_w(f) ? null : /* @__PURE__ */ Z("div", {
		"data-pc-ui": "",
		"data-slot": "workspace-pane-header",
		"data-size": n,
		"data-leading-visual": O || void 0,
		className: U("min-w-0 shrink-0 border-[var(--pc-color-border)] bg-[var(--pc-resolved-theme-surface)]", n === "rail" ? "border-b" : "@container/pane-header border-0", g),
		children: [/* @__PURE__ */ Z("div", {
			"data-pc-ui": "",
			"data-slot": "workspace-pane-title-row",
			className: H("flex min-w-0 px-[var(--_pc-workspace-title-inset,var(--pc-resolved-space-inset-spacious,1rem))]", b && "pc-display-geometry", m || h && !D && !C ? "flex-nowrap" : "flex-wrap", C ? "items-start gap-x-[var(--pc-resolved-space-inline-gap-spacious,0.75rem)]" : "items-center gap-x-[var(--pc-resolved-space-inline-gap,0.5rem)]", n === "main" ? "gap-y-[var(--pc-resolved-space-stack-gap,0.75rem)]" : "gap-y-0", I),
			children: [/* @__PURE__ */ Z("div", {
				"data-pc-ui": "",
				className: H(m ? H("flex min-w-0 flex-1 flex-wrap items-center gap-x-[var(--pc-resolved-space-inline-gap,0.5rem)]", b ? "gap-y-[var(--pc-resolved-space-stack-gap,0.75rem)]" : "gap-y-3") : "contents"),
				children: [
					h && /* @__PURE__ */ X("div", {
						"data-pc-ui": "",
						className: "flex min-w-0 flex-1 items-center gap-[var(--pc-resolved-space-inline-gap,0.5rem)]",
						children: h
					}),
					(D || C) && /* @__PURE__ */ Z("div", {
						"data-pc-ui": "",
						"data-slot": "workspace-pane-heading-content",
						className: H("min-w-0 grow-[999]", s ? "grid items-center" : "flex items-start", s && (O && !ee ? "grid-cols-[auto_minmax(0,1fr)]" : "grid-cols-1"), n === "main" ? "gap-[var(--pc-resolved-space-inline-gap-spacious,0.75rem)]" : "gap-[var(--pc-resolved-space-inline-gap,0.5rem)]", n === "main" ? "max-w-full basis-auto" : w, n === "main" && C && !P && "@max-[24rem]/pane-header:basis-full"),
						children: [!ee && k, S ? /* @__PURE__ */ Z("div", {
							"data-pc-ui": "",
							"data-slot": "workspace-pane-header-identity",
							className: H("flex min-w-0 flex-wrap items-center", b ? "gap-x-[calc(2*var(--pc-resolved-space-inline-gap,0.5rem))] gap-y-[var(--pc-resolved-space-stack-gap,0.75rem)]" : "gap-x-4 gap-y-3"),
							children: [ee ? /* @__PURE__ */ Z("div", {
								"data-pc-ui": "",
								"data-slot": "workspace-pane-title-with-media",
								className: "flex min-w-0 items-center",
								children: [k, M]
							}) : M, j]
						}) : /* @__PURE__ */ Z(wl, { children: [M, s && j] })]
					}),
					N && /* @__PURE__ */ Z("div", {
						"data-pc-ui": "",
						"data-slot": "workspace-pane-actions",
						className: H("pc-workspace-action-group justify-start gap-[var(--pc-resolved-space-inline-gap-compact,0.25rem)]", D || C ? "grow" : "shrink-0"),
						children: [p, _]
					})
				]
			}), m && /* @__PURE__ */ X("div", {
				"data-pc-ui": "",
				"data-slot": "workspace-pane-structural-actions",
				className: "flex shrink-0 items-center gap-[var(--pc-resolved-space-inline-gap,0.5rem)] self-start",
				children: m
			})]
		}), f && /* @__PURE__ */ X("div", {
			"data-pc-ui": "",
			"data-slot": "workspace-pane-navigation",
			className: H("px-[var(--pc-resolved-space-inset-spacious,1rem)] pb-[var(--pc-resolved-space-inset,0.75rem)]", b && "pc-display-geometry"),
			children: f
		})]
	});
}
fl(null);
// ../ui-foundation/src/lib/ButtonGroup.tsx
var yw = ml(function({ orientation: e = "horizontal", className: t, ...n }, r) {
	return /* @__PURE__ */ X("div", {
		"data-pc-ui": "",
		ref: r,
		role: "group",
		"data-slot": "button-group",
		"data-orientation": e,
		className: U("pc-button-group relative inline-flex w-fit items-stretch has-[>[data-slot=button-group]]:gap-2 *:focus-visible:relative *:focus-visible:z-10 [&>[data-slot=select-trigger]:not([class*=w-])]:w-fit [&>input]:flex-1", e === "horizontal" ? "[&>[data-slot]:has(~[data-slot])]:rounded-e-none [&>[data-slot]~[data-slot]]:rounded-s-none [&>[data-slot]~[data-slot]]:border-s-0" : "flex-col [&>[data-slot]:has(~[data-slot])]:rounded-b-none [&>[data-slot]~[data-slot]]:rounded-t-none [&>[data-slot]~[data-slot]]:border-t-0", t),
		...n
	});
}), bw = {
	primary: "[--pc-color-control-foreground:var(--pc-color-button-foreground,var(--pc-resolved-theme-supporting-foreground,var(--pc-resolved-theme-foreground)))]",
	secondary: "[--pc-color-control-foreground:var(--pc-color-button-foreground,var(--pc-resolved-theme-supporting-foreground,var(--pc-resolved-theme-foreground)))]"
}, xw = ml(function({ options: e, primaryOption: t, primaryLabel: n, leadingIcon: r, trailingIcon: i, variant: a = "secondary", appearance: o = "solid", size: s = "md", fullWidth: c = !1, alignment: l = "centre", loading: u = !1, disabled: d = !1, primaryDisabled: f = !1, toggleDisabled: p = !1, alignMenu: m = "start", menuSide: h = "bottom", toggleLabel: g = "Show more actions", primaryOpensMenu: _ = !1 }, v) {
	let { variant: y, appearance: b } = pi(a, o), x = !!t, S = t?.label ?? n;
	if (!x && S == null) throw Error("SplitButton requires primaryLabel when no primaryOption is provided.");
	let [C, w] = Y(!1), T = J(null), E = bl(), D = `${E}-menu`, O = _ || !x, ee = ia({
		disabled: d,
		loading: u
	}), k = ee || p || e.length === 0, A = ee || f || !O && t?.disabled === !0 || O && k, j = A && k, M = b !== "solid" && bw[y], N = C && !k, [P, F] = Y(!1), [I, L] = Y(!1);
	xl(v, () => T.current ?? document.createElement("div")), yl(() => {
		if (!I) return;
		let e = () => {
			L(!1);
		};
		return window.addEventListener("pointerup", e), window.addEventListener("pointercancel", e), window.addEventListener("blur", e), () => {
			window.removeEventListener("pointerup", e), window.removeEventListener("pointercancel", e), window.removeEventListener("blur", e);
		};
	}, [I]);
	let te = (e) => {
		let t = e.target;
		if (!(t instanceof Element)) return;
		let n = t.closest("button");
		n instanceof HTMLButtonElement && !n.disabled && e.button === 0 && L(!0);
	}, R = () => {
		k || w((e) => !e);
	};
	return /* @__PURE__ */ Z(yw, {
		"aria-label": st(n ?? t?.label) ?? "Actions",
		"data-slot": "split-button",
		ref: T,
		className: H("relative inline-flex items-stretch", c && "w-full"),
		onMouseEnter: () => {
			F(!0);
		},
		onMouseLeave: () => {
			F(!1);
		},
		onPointerDown: te,
		onPointerLeave: () => {
			L(!1);
		},
		onPointerCancel: () => {
			L(!1);
		},
		"data-theme": po(y),
		"data-loading": di(u),
		"data-disabled": di(j),
		"data-open": di(N),
		children: [
			/* @__PURE__ */ Z(da, {
				"data-pc-ui": "",
				"data-pc-appearance": b,
				type: "button",
				className: U(Ca, Cc("button"), M, go(b), _a(b), io(b), Sa[s], c && "flex-1", l === "start" && "justify-start text-start", l === "end" && "justify-end text-end"),
				"data-loading": di(u),
				"data-disabled": di(A),
				"data-split-hover": di(P && !A),
				"data-split-press": di(I && !A),
				"data-open": di(O && N),
				"data-active": O ? di(N) : void 0,
				"data-toggled": O ? di(N) : void 0,
				"data-expanded": O ? di(N) : void 0,
				onClick: (e) => {
					A ? e.preventDefault() : O ? (e.preventDefault(), R()) : t?.onSelect?.(e);
				},
				"aria-haspopup": O ? "menu" : void 0,
				"aria-expanded": O ? N : void 0,
				"aria-controls": O ? D : void 0,
				disabled: A,
				"aria-busy": u ? !0 : void 0,
				children: [u && /* @__PURE__ */ X("span", {
					"data-pc-ui": "",
					className: "pc-button-loading-overlay absolute inset-0 z-20 flex items-center justify-center",
					"aria-hidden": "true",
					children: /* @__PURE__ */ X(wi, {})
				}), /* @__PURE__ */ Z("span", {
					"data-pc-ui": "",
					className: Ta({
						loading: u,
						alignment: l
					}),
					children: [
						r ? /* @__PURE__ */ X("span", {
							"data-pc-ui": "",
							className: "inline-flex items-center",
							children: r
						}) : null,
						S,
						i ? /* @__PURE__ */ X("span", {
							"data-pc-ui": "",
							className: "inline-flex items-center",
							children: i
						}) : null
					]
				})]
			}),
			/* @__PURE__ */ X(da, {
				"data-pc-ui": "",
				"data-pc-appearance": b,
				"data-icon-only": "true",
				id: E,
				type: "button",
				disabled: k,
				"aria-expanded": N,
				"aria-haspopup": "menu",
				"aria-controls": D,
				"aria-label": g,
				className: U(oo, Cc("button"), M, go(b), _a(b), io(b), sa[s]),
				"data-disabled": di(k),
				"data-split-hover": di(P && !k),
				"data-split-press": di(I && !k),
				"data-open": di(N),
				"data-active": di(N),
				"data-toggled": di(N),
				"data-expanded": di(N),
				onClick: () => {
					k || R();
				},
				children: /* @__PURE__ */ Z("span", {
					"data-pc-ui": "",
					className: H("inline-flex items-center justify-center", (h === "bottom" || h === "top") && we({ isOpen: N }), "size-4"),
					children: [
						h === "right" && /* @__PURE__ */ X(ol, {}),
						h === "left" && /* @__PURE__ */ X(al, {}),
						(h === "bottom" || h === "top") && /* @__PURE__ */ X(_n, {})
					]
				})
			}),
			/* @__PURE__ */ X(gr, {
				id: D,
				options: e,
				isOpen: N,
				disabled: k,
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
xw.displayName = "SplitButton", H("z-[var(--pc-workspace-pane-surface-toolbar-z-index,10)] shrink-0", Cc("panel"), "rounded-[var(--pc-radius-workspace-main,var(--pc-radius-3xl))]", "[background:var(--pc-color-panel-background,var(--pc-resolved-theme-surface))]", "p-0 text-sm text-[var(--pc-color-panel-foreground,var(--pc-resolved-theme-foreground))]"), H("z-[var(--pc-workspace-pane-surface-toolbar-z-index,10)] shrink-0"), H("sticky bottom-0 z-[var(--pc-workspace-pane-surface-toolbar-z-index,10)] shrink-0", "mx-[var(--pc-workspace-main-pane-padding-offset)] mb-[var(--pc-workspace-main-pane-padding-offset)]", "px-[var(--pc-workspace-main-pane-padding-resolved)]", "pt-[var(--pc-workspace-action-bar-clearance,var(--pc-resolved-space-stack-gap,0.75rem))] pb-[var(--pc-workspace-main-pane-padding-resolved)]", "[background:var(--pc-color-panel-background,var(--pc-resolved-theme-surface))]"), fl(null);
var Sw = class {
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
new Sw(), new Sw(), fl(null);
// ../ui/src/logo.ts
var Cw = (e) => {
	if (typeof e == "string") return e;
	if (e instanceof URL) return e.toString();
	if (typeof e == "object" && "src" in e) {
		let t = e.src;
		if (typeof t == "string") return t;
	}
	return "/favicon.ico";
};
Cw("data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20108.75%2068.92'%3e%3cdefs%3e%3cclipPath%20id='clippath'%3e%3cpath%20d='M73.32,0h29.73c3.15,0,5.7,2.65,5.7,5.92v57.09c0,3.27-2.55,5.92-5.7,5.92h-29.73c-3.15,0-5.7-2.65-5.7-5.92V5.92c0-3.27,2.55-5.92,5.7-5.92Z'%20fill='none'%20/%3e%3c/clipPath%3e%3cclipPath%20id='clippath-1'%3e%3cpath%20d='M5.86,0h55.89c3.24,0,5.86,2.68,5.86,5.98v56.96c0,3.3-2.63,5.98-5.86,5.98H5.86c-3.24,0-5.86-2.68-5.86-5.98V5.98C0,2.68,2.63,0,5.86,0Z'%20fill='none'%20/%3e%3c/clipPath%3e%3c/defs%3e%3cg%20clip-path='url(%23clippath)'%3e%3cg%3e%3cpath%20d='M101.79,68.31V0h6.83v68.31h-6.83Z'%20fill='%23021715'%20/%3e%3cpath%20d='M94.95,68.31V0h5.69v68.31h-5.69Z'%20fill='%23021715'%20/%3e%3cpath%20d='M92.68,68.31h-3.99V0h3.99'%20fill='%23021715'%20/%3e%3cpath%20d='M81.29,68.31V0h2.85v68.31h-2.85Z'%20fill='%23021715'%20/%3e%3cpath%20d='M74.45,68.31V0h1.71v68.31h-1.71Z'%20fill='%23021715'%20/%3e%3c/g%3e%3c/g%3e%3cg%20clip-path='url(%23clippath-1)'%3e%3cg%3e%3cpath%20d='M60.18,68.31V0h7.36v68.31h-7.36Z'%20fill='%23021715'%20/%3e%3cpath%20d='M51.49,68.31V0h6.69v68.31h-6.69Z'%20fill='%23021715'%20/%3e%3cpath%20d='M43.46,68.31V0h5.35v68.31h-5.35Z'%20fill='%23021715'%20/%3e%3cpath%20d='M34.77,68.31V0h4.68v68.31h-4.68Z'%20fill='%23021715'%20/%3e%3cpath%20d='M26.08,68.31V0h3.34v68.31h-3.34Z'%20fill='%23021715'%20/%3e%3cpath%20d='M17.39,68.31V0h2.67v68.31h-2.67Z'%20fill='%23021715'%20/%3e%3cpath%20d='M8.69,68.31V0h2.01v68.31h-2.01Z'%20fill='%23021715'%20/%3e%3cpath%20d='M0,68.31V0h.67v68.31h-.67Z'%20fill='%23021715'%20/%3e%3c/g%3e%3c/g%3e%3c/svg%3e"), Cw("data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20144%20144'%3e%3crect%20width='144'%20height='144'%20rx='24'%20fill='%23021715'%20/%3e%3csvg%20viewBox='0%200%20108.75%2068.92'%20x='12'%20y='34'%20width='120'%20height='76'%3e%3cdefs%3e%3cclipPath%20id='clippath'%3e%3cpath%20d='M73.32,0h29.73c3.15,0,5.7,2.65,5.7,5.92v57.09c0,3.27-2.55,5.92-5.7,5.92h-29.73c-3.15,0-5.7-2.65-5.7-5.92V5.92c0-3.27,2.55-5.92,5.7-5.92Z'%20fill='none'%20/%3e%3c/clipPath%3e%3cclipPath%20id='clippath-1'%3e%3cpath%20d='M5.86,0h55.89c3.24,0,5.86,2.68,5.86,5.98v56.96c0,3.3-2.63,5.98-5.86,5.98H5.86c-3.24,0-5.86-2.68-5.86-5.98V5.98C0,2.68,2.63,0,5.86,0Z'%20fill='none'%20/%3e%3c/clipPath%3e%3c/defs%3e%3cg%20clip-path='url(%23clippath)'%3e%3cg%3e%3cpath%20d='M101.79,68.31V0h6.83v68.31h-6.83Z'%20fill='%23E0FF7B'%20/%3e%3cpath%20d='M94.95,68.31V0h5.69v68.31h-5.69Z'%20fill='%23E0FF7B'%20/%3e%3cpath%20d='M92.68,68.31h-3.99V0h3.99'%20fill='%23E0FF7B'%20/%3e%3cpath%20d='M81.29,68.31V0h2.85v68.31h-2.85Z'%20fill='%23E0FF7B'%20/%3e%3cpath%20d='M74.45,68.31V0h1.71v68.31h-1.71Z'%20fill='%23E0FF7B'%20/%3e%3c/g%3e%3c/g%3e%3cg%20clip-path='url(%23clippath-1)'%3e%3cg%3e%3cpath%20d='M60.18,68.31V0h7.36v68.31h-7.36Z'%20fill='%23E0FF7B'%20/%3e%3cpath%20d='M51.49,68.31V0h6.69v68.31h-6.69Z'%20fill='%23E0FF7B'%20/%3e%3cpath%20d='M43.46,68.31V0h5.35v68.31h-5.35Z'%20fill='%23E0FF7B'%20/%3e%3cpath%20d='M34.77,68.31V0h4.68v68.31h-4.68Z'%20fill='%23E0FF7B'%20/%3e%3cpath%20d='M26.08,68.31V0h3.34v68.31h-3.34Z'%20fill='%23E0FF7B'%20/%3e%3cpath%20d='M17.39,68.31V0h2.67v68.31h-2.67Z'%20fill='%23E0FF7B'%20/%3e%3cpath%20d='M8.69,68.31V0h2.01v68.31h-2.01Z'%20fill='%23E0FF7B'%20/%3e%3cpath%20d='M0,68.31V0h.67v68.31h-.67Z'%20fill='%23E0FF7B'%20/%3e%3c/g%3e%3c/g%3e%3c/svg%3e%3c/svg%3e"), Cw("data:image/svg+xml,%3c?xml%20version='1.0'%20encoding='UTF-8'?%3e%3csvg%20id='Layer_1'%20data-name='Layer%201'%20xmlns='http://www.w3.org/2000/svg'%20xmlns:xlink='http://www.w3.org/1999/xlink'%20viewBox='0%200%20592.85%2086.94'%3e%3cdefs%3e%3cstyle%3e%20.cls-1%20{%20fill:%20none;%20}%20.cls-2%20{%20clip-path:%20url(%23clippath-1);%20}%20.cls-3%20{%20fill:%20%23002019;%20}%20.cls-4%20{%20clip-path:%20url(%23clippath);%20}%20%3c/style%3e%3cclipPath%20id='clippath'%3e%3cpath%20class='cls-1'%20d='M73.32,0h29.73c3.15,0,5.7,2.65,5.7,5.92v57.09c0,3.27-2.55,5.92-5.7,5.92h-29.73c-3.15,0-5.7-2.65-5.7-5.92V5.92c0-3.27,2.55-5.92,5.7-5.92Z'/%3e%3c/clipPath%3e%3cclipPath%20id='clippath-1'%3e%3cpath%20class='cls-1'%20d='M5.86,0h55.89c3.24,0,5.86,2.68,5.86,5.98v56.96c0,3.3-2.63,5.98-5.86,5.98H5.86c-3.24,0-5.86-2.68-5.86-5.98V5.98C0,2.68,2.63,0,5.86,0Z'/%3e%3c/clipPath%3e%3c/defs%3e%3cg%3e%3cpath%20class='cls-3'%20d='M128.98,67.66V1.44h12.85v66.22h-12.85ZM140.03,47.48v-11.08h12.85c2.53,0,4.69-.51,6.47-1.53,1.78-1.02,3.15-2.43,4.12-4.23.96-1.8,1.45-3.84,1.45-6.13,0-2.4-.48-4.5-1.45-6.31-.97-1.8-2.34-3.2-4.12-4.19-1.78-.99-3.94-1.49-6.47-1.49h-12.85V1.44h11.77c5.55,0,10.27.9,14.17,2.7,3.89,1.8,6.86,4.37,8.92,7.7,2.05,3.33,3.08,7.31,3.08,11.94v1.44c0,4.5-1.03,8.44-3.08,11.8-2.05,3.36-5.02,5.95-8.92,7.75-3.89,1.8-8.62,2.7-14.17,2.7h-11.77Z'/%3e%3cpath%20class='cls-3'%20d='M195.43,68.92c-3.56,0-6.67-.63-9.32-1.89-2.66-1.26-4.72-3.06-6.2-5.41-1.48-2.34-2.22-5.16-2.22-8.47,0-3.6.88-6.55,2.63-8.83,1.75-2.28,4.26-3.99,7.51-5.13,3.26-1.14,7.06-1.71,11.41-1.71h11.31v7.57h-11.5c-2.9,0-5.12.69-6.65,2.07-1.54,1.38-2.31,3.18-2.31,5.41s.77,4.02,2.31,5.41c1.54,1.38,3.76,2.07,6.65,2.07,1.75,0,3.36-.32,4.84-.94,1.48-.63,2.7-1.71,3.67-3.24.96-1.53,1.51-3.62,1.63-6.26l3.08,3.51c-.3,3.42-1.13,6.31-2.49,8.65s-3.23,4.13-5.61,5.36c-2.38,1.23-5.3,1.85-8.74,1.85ZM211.27,67.66v-14.5h-2.08v-16.13c0-2.76-.69-4.85-2.08-6.26-1.39-1.41-3.5-2.12-6.34-2.12-1.51,0-3.32.03-5.43.09-2.11.06-4.24.13-6.38.23-2.14.09-4.06.2-5.75.32v-10.63c1.39-.12,2.94-.24,4.66-.36,1.72-.12,3.51-.19,5.39-.23,1.87-.03,3.62-.05,5.25-.05,5.07,0,9.28.66,12.63,1.98,3.35,1.32,5.88,3.41,7.6,6.26,1.72,2.85,2.58,6.56,2.58,11.13v30.27h-10.05Z'/%3e%3cpath%20class='cls-3'%20d='M238.82,66.58l-15.93-47.84h12.67l15.12,47.84h-11.86ZM227.78,86.94v-10.72h9.23c1.75,0,3.21-.23,4.39-.68s2.16-1.17,2.94-2.16c.78-.99,1.39-2.36,1.81-4.1l13.22-50.54h12.04l-14.57,53.24c-.97,3.66-2.32,6.59-4.07,8.78-1.75,2.19-4,3.77-6.74,4.73-2.75.96-6.14,1.44-10.18,1.44h-8.06ZM243.08,66.58v-9.91h10.5v9.91h-10.5Z'/%3e%3cpath%20class='cls-3'%20d='M306.73,69.37c-6.03,0-11.18-1.04-15.43-3.11-4.25-2.07-7.72-4.8-10.41-8.2-2.69-3.39-4.66-7.06-5.93-10.99-1.27-3.93-1.9-7.76-1.9-11.49v-1.98c0-4.08.65-8.11,1.95-12.07,1.3-3.96,3.29-7.57,5.97-10.81,2.68-3.24,6.12-5.84,10.32-7.79,4.19-1.95,9.16-2.93,14.89-2.93s11.19,1.08,15.66,3.24c4.47,2.16,8.03,5.17,10.68,9.01,2.65,3.84,4.25,8.35,4.8,13.51h-13.03c-.42-3-1.46-5.52-3.12-7.57-1.66-2.04-3.77-3.6-6.34-4.68-2.57-1.08-5.45-1.62-8.64-1.62s-6.07.57-8.6,1.71c-2.53,1.14-4.65,2.73-6.34,4.77-1.69,2.04-2.97,4.45-3.85,7.21-.88,2.76-1.31,5.8-1.31,9.1s.44,6.25,1.31,9.01c.88,2.76,2.19,5.18,3.94,7.25,1.75,2.07,3.91,3.68,6.47,4.82,2.56,1.14,5.54,1.71,8.92,1.71,4.95,0,9.11-1.22,12.49-3.65,3.38-2.43,5.43-5.84,6.16-10.23h13.04c-.6,4.68-2.2,8.98-4.8,12.88-2.6,3.91-6.16,7.03-10.68,9.37-4.53,2.34-9.93,3.51-16.2,3.51Z'/%3e%3cpath%20class='cls-3'%20d='M368.45,69.37c-4.35,0-8.18-.69-11.5-2.07-3.32-1.38-6.13-3.24-8.42-5.59-2.29-2.34-4.03-5.01-5.21-8.02-1.18-3-1.76-6.16-1.76-9.46v-1.89c0-3.36.6-6.56,1.81-9.59,1.21-3.03,2.97-5.73,5.3-8.11,2.32-2.37,5.16-4.23,8.51-5.59,3.35-1.35,7.11-2.03,11.27-2.03s7.9.68,11.22,2.03c3.32,1.35,6.14,3.21,8.46,5.59,2.32,2.37,4.09,5.08,5.3,8.11,1.21,3.03,1.81,6.23,1.81,9.59v1.89c0,3.3-.59,6.46-1.77,9.46-1.18,3-2.91,5.68-5.2,8.02-2.29,2.34-5.1,4.2-8.42,5.59-3.32,1.38-7.12,2.07-11.41,2.07ZM368.45,58.65c3.02,0,5.58-.68,7.69-2.03,2.11-1.35,3.73-3.18,4.84-5.5,1.12-2.31,1.68-4.94,1.68-7.88s-.57-5.58-1.72-7.93c-1.15-2.34-2.78-4.19-4.89-5.54-2.11-1.35-4.65-2.03-7.6-2.03s-5.51.68-7.65,2.03c-2.14,1.35-3.79,3.2-4.93,5.54-1.15,2.34-1.72,4.99-1.72,7.93s.56,5.57,1.68,7.88c1.12,2.31,2.73,4.14,4.84,5.5,2.11,1.35,4.71,2.03,7.79,2.03Z'/%3e%3cpath%20class='cls-3'%20d='M401.66,67.66V18.74h9.96v20.99h-.9c0-4.98.66-9.14,1.99-12.48,1.33-3.33,3.3-5.84,5.93-7.52,2.63-1.68,5.9-2.52,9.82-2.52h.54c5.85,0,10.29,1.88,13.31,5.63,3.02,3.75,4.53,9.35,4.53,16.8v28.02h-12.58v-29.1c0-3-.88-5.43-2.63-7.3-1.75-1.86-4.1-2.79-7.06-2.79s-5.57.96-7.47,2.88c-1.9,1.92-2.85,4.45-2.85,7.57v28.74h-12.58Z'/%3e%3cpath%20class='cls-3'%20d='M449.26,27.93v-9.19h34.76v9.19h-34.76ZM476.96,68.29c-4.59,0-8.34-.58-11.27-1.76-2.93-1.17-5.1-3.15-6.52-5.95-1.42-2.79-2.13-6.56-2.13-11.31V4.96h11.86l-.09,45.14c0,2.4.65,4.25,1.95,5.54,1.3,1.29,3.15,1.94,5.57,1.94h7.7v10.72h-7.06Z'/%3e%3cpath%20class='cls-3'%20d='M490.01,67.66V18.74h9.96v20.72h-.27c0-6.97,1.51-12.27,4.53-15.9,3.02-3.63,7.45-5.45,13.31-5.45h1.81v10.9h-3.44c-4.23,0-7.5,1.14-9.82,3.42-2.32,2.28-3.49,5.56-3.49,9.82v25.41h-12.58Z'/%3e%3cpath%20class='cls-3'%20d='M547.05,69.37c-4.35,0-8.18-.69-11.5-2.07-3.32-1.38-6.13-3.24-8.42-5.59-2.29-2.34-4.03-5.01-5.21-8.02-1.18-3-1.76-6.16-1.76-9.46v-1.89c0-3.36.6-6.56,1.81-9.59,1.21-3.03,2.97-5.73,5.3-8.11,2.32-2.37,5.16-4.23,8.51-5.59,3.35-1.35,7.11-2.03,11.27-2.03s7.9.68,11.22,2.03c3.32,1.35,6.14,3.21,8.46,5.59,2.32,2.37,4.09,5.08,5.3,8.11,1.21,3.03,1.81,6.23,1.81,9.59v1.89c0,3.3-.59,6.46-1.77,9.46-1.18,3-2.91,5.68-5.2,8.02-2.29,2.34-5.1,4.2-8.42,5.59-3.32,1.38-7.12,2.07-11.41,2.07ZM547.05,58.65c3.02,0,5.58-.68,7.69-2.03,2.11-1.35,3.73-3.18,4.84-5.5,1.12-2.31,1.68-4.94,1.68-7.88s-.57-5.58-1.72-7.93c-1.15-2.34-2.78-4.19-4.89-5.54-2.11-1.35-4.65-2.03-7.6-2.03s-5.51.68-7.65,2.03c-2.14,1.35-3.79,3.2-4.93,5.54-1.15,2.34-1.72,4.99-1.72,7.93s.56,5.57,1.68,7.88c1.12,2.31,2.73,4.14,4.84,5.5,2.11,1.35,4.71,2.03,7.79,2.03Z'/%3e%3cpath%20class='cls-3'%20d='M574.11,11.26V1.89h18.74v9.37h-18.74ZM580.27,67.66V1.89h12.58v65.77h-12.58Z'/%3e%3c/g%3e%3cg%20class='cls-4'%3e%3cg%3e%3cpath%20class='cls-3'%20d='M101.79,68.31V0h6.83v68.31h-6.83Z'/%3e%3cpath%20class='cls-3'%20d='M94.95,68.31V0h5.69v68.31h-5.69Z'/%3e%3cpath%20class='cls-3'%20d='M92.68,68.31h-3.99V0h3.99'/%3e%3cpath%20class='cls-3'%20d='M81.29,68.31V0h2.85v68.31h-2.85Z'/%3e%3cpath%20class='cls-3'%20d='M74.45,68.31V0h1.71v68.31h-1.71Z'/%3e%3c/g%3e%3c/g%3e%3cg%20class='cls-2'%3e%3cg%3e%3cpath%20class='cls-3'%20d='M60.18,68.31V0h7.36v68.31h-7.36Z'/%3e%3cpath%20class='cls-3'%20d='M51.49,68.31V0h6.69v68.31h-6.69Z'/%3e%3cpath%20class='cls-3'%20d='M43.46,68.31V0h5.35v68.31h-5.35Z'/%3e%3cpath%20class='cls-3'%20d='M34.77,68.31V0h4.68v68.31h-4.68Z'/%3e%3cpath%20class='cls-3'%20d='M26.08,68.31V0h3.34v68.31h-3.34Z'/%3e%3cpath%20class='cls-3'%20d='M17.39,68.31V0h2.67v68.31h-2.67Z'/%3e%3cpath%20class='cls-3'%20d='M8.69,68.31V0h2.01v68.31h-2.01Z'/%3e%3cpath%20class='cls-3'%20d='M0,68.31V0h.67v68.31h-.67Z'/%3e%3c/g%3e%3c/g%3e%3c/svg%3e"), Cw("data:image/svg+xml,%3c?xml%20version='1.0'%20encoding='UTF-8'?%3e%3csvg%20id='Layer_1'%20data-name='Layer%201'%20xmlns='http://www.w3.org/2000/svg'%20xmlns:xlink='http://www.w3.org/1999/xlink'%20viewBox='0%200%20592.85%2086.94'%3e%3cdefs%3e%3cstyle%3e%20.cls-1%20{%20fill:%20none;%20}%20.cls-2%20{%20clip-path:%20url(%23clippath-1);%20}%20.cls-3%20{%20fill:%20%23fafafa;%20}%20.cls-4%20{%20clip-path:%20url(%23clippath);%20}%20%3c/style%3e%3cclipPath%20id='clippath'%3e%3cpath%20class='cls-1'%20d='M73.32,0h29.73c3.15,0,5.7,2.65,5.7,5.92v57.09c0,3.27-2.55,5.92-5.7,5.92h-29.73c-3.15,0-5.7-2.65-5.7-5.92V5.92c0-3.27,2.55-5.92,5.7-5.92Z'/%3e%3c/clipPath%3e%3cclipPath%20id='clippath-1'%3e%3cpath%20class='cls-1'%20d='M5.86,0h55.89c3.24,0,5.86,2.68,5.86,5.98v56.96c0,3.3-2.63,5.98-5.86,5.98H5.86c-3.24,0-5.86-2.68-5.86-5.98V5.98C0,2.68,2.63,0,5.86,0Z'/%3e%3c/clipPath%3e%3c/defs%3e%3cg%3e%3cpath%20class='cls-3'%20d='M128.98,67.66V1.44h12.85v66.22h-12.85ZM140.03,47.48v-11.08h12.85c2.53,0,4.69-.51,6.47-1.53,1.78-1.02,3.15-2.43,4.12-4.23.96-1.8,1.45-3.84,1.45-6.13,0-2.4-.48-4.5-1.45-6.31-.97-1.8-2.34-3.2-4.12-4.19-1.78-.99-3.94-1.49-6.47-1.49h-12.85V1.44h11.77c5.55,0,10.27.9,14.17,2.7,3.89,1.8,6.86,4.37,8.92,7.7,2.05,3.33,3.08,7.31,3.08,11.94v1.44c0,4.5-1.03,8.44-3.08,11.8-2.05,3.36-5.02,5.95-8.92,7.75-3.89,1.8-8.62,2.7-14.17,2.7h-11.77Z'/%3e%3cpath%20class='cls-3'%20d='M195.43,68.92c-3.56,0-6.67-.63-9.32-1.89-2.66-1.26-4.72-3.06-6.2-5.41-1.48-2.34-2.22-5.16-2.22-8.47,0-3.6.88-6.55,2.63-8.83,1.75-2.28,4.26-3.99,7.51-5.13,3.26-1.14,7.06-1.71,11.41-1.71h11.31v7.57h-11.5c-2.9,0-5.12.69-6.65,2.07-1.54,1.38-2.31,3.18-2.31,5.41s.77,4.02,2.31,5.41c1.54,1.38,3.76,2.07,6.65,2.07,1.75,0,3.36-.32,4.84-.94,1.48-.63,2.7-1.71,3.67-3.24.96-1.53,1.51-3.62,1.63-6.26l3.08,3.51c-.3,3.42-1.13,6.31-2.49,8.65s-3.23,4.13-5.61,5.36c-2.38,1.23-5.3,1.85-8.74,1.85ZM211.27,67.66v-14.5h-2.08v-16.13c0-2.76-.69-4.85-2.08-6.26-1.39-1.41-3.5-2.12-6.34-2.12-1.51,0-3.32.03-5.43.09-2.11.06-4.24.13-6.38.23-2.14.09-4.06.2-5.75.32v-10.63c1.39-.12,2.94-.24,4.66-.36,1.72-.12,3.51-.19,5.39-.23,1.87-.03,3.62-.05,5.25-.05,5.07,0,9.28.66,12.63,1.98,3.35,1.32,5.88,3.41,7.6,6.26,1.72,2.85,2.58,6.56,2.58,11.13v30.27h-10.05Z'/%3e%3cpath%20class='cls-3'%20d='M238.82,66.58l-15.93-47.84h12.67l15.12,47.84h-11.86ZM227.78,86.94v-10.72h9.23c1.75,0,3.21-.23,4.39-.68s2.16-1.17,2.94-2.16c.78-.99,1.39-2.36,1.81-4.1l13.22-50.54h12.04l-14.57,53.24c-.97,3.66-2.32,6.59-4.07,8.78-1.75,2.19-4,3.77-6.74,4.73-2.75.96-6.14,1.44-10.18,1.44h-8.06ZM243.08,66.58v-9.91h10.5v9.91h-10.5Z'/%3e%3cpath%20class='cls-3'%20d='M306.73,69.37c-6.03,0-11.18-1.04-15.43-3.11-4.25-2.07-7.72-4.8-10.41-8.2-2.69-3.39-4.66-7.06-5.93-10.99-1.27-3.93-1.9-7.76-1.9-11.49v-1.98c0-4.08.65-8.11,1.95-12.07,1.3-3.96,3.29-7.57,5.97-10.81,2.68-3.24,6.12-5.84,10.32-7.79,4.19-1.95,9.16-2.93,14.89-2.93s11.19,1.08,15.66,3.24c4.47,2.16,8.03,5.17,10.68,9.01,2.65,3.84,4.25,8.35,4.8,13.51h-13.03c-.42-3-1.46-5.52-3.12-7.57-1.66-2.04-3.77-3.6-6.34-4.68-2.57-1.08-5.45-1.62-8.64-1.62s-6.07.57-8.6,1.71c-2.53,1.14-4.65,2.73-6.34,4.77-1.69,2.04-2.97,4.45-3.85,7.21-.88,2.76-1.31,5.8-1.31,9.1s.44,6.25,1.31,9.01c.88,2.76,2.19,5.18,3.94,7.25,1.75,2.07,3.91,3.68,6.47,4.82,2.56,1.14,5.54,1.71,8.92,1.71,4.95,0,9.11-1.22,12.49-3.65,3.38-2.43,5.43-5.84,6.16-10.23h13.04c-.6,4.68-2.2,8.98-4.8,12.88-2.6,3.91-6.16,7.03-10.68,9.37-4.53,2.34-9.93,3.51-16.2,3.51Z'/%3e%3cpath%20class='cls-3'%20d='M368.45,69.37c-4.35,0-8.18-.69-11.5-2.07-3.32-1.38-6.13-3.24-8.42-5.59-2.29-2.34-4.03-5.01-5.21-8.02-1.18-3-1.76-6.16-1.76-9.46v-1.89c0-3.36.6-6.56,1.81-9.59,1.21-3.03,2.97-5.73,5.3-8.11,2.32-2.37,5.16-4.23,8.51-5.59,3.35-1.35,7.11-2.03,11.27-2.03s7.9.68,11.22,2.03c3.32,1.35,6.14,3.21,8.46,5.59,2.32,2.37,4.09,5.08,5.3,8.11,1.21,3.03,1.81,6.23,1.81,9.59v1.89c0,3.3-.59,6.46-1.77,9.46-1.18,3-2.91,5.68-5.2,8.02-2.29,2.34-5.1,4.2-8.42,5.59-3.32,1.38-7.12,2.07-11.41,2.07ZM368.45,58.65c3.02,0,5.58-.68,7.69-2.03,2.11-1.35,3.73-3.18,4.84-5.5,1.12-2.31,1.68-4.94,1.68-7.88s-.57-5.58-1.72-7.93c-1.15-2.34-2.78-4.19-4.89-5.54-2.11-1.35-4.65-2.03-7.6-2.03s-5.51.68-7.65,2.03c-2.14,1.35-3.79,3.2-4.93,5.54-1.15,2.34-1.72,4.99-1.72,7.93s.56,5.57,1.68,7.88c1.12,2.31,2.73,4.14,4.84,5.5,2.11,1.35,4.71,2.03,7.79,2.03Z'/%3e%3cpath%20class='cls-3'%20d='M401.66,67.66V18.74h9.96v20.99h-.9c0-4.98.66-9.14,1.99-12.48,1.33-3.33,3.3-5.84,5.93-7.52,2.63-1.68,5.9-2.52,9.82-2.52h.54c5.85,0,10.29,1.88,13.31,5.63,3.02,3.75,4.53,9.35,4.53,16.8v28.02h-12.58v-29.1c0-3-.88-5.43-2.63-7.3-1.75-1.86-4.1-2.79-7.06-2.79s-5.57.96-7.47,2.88c-1.9,1.92-2.85,4.45-2.85,7.57v28.74h-12.58Z'/%3e%3cpath%20class='cls-3'%20d='M449.26,27.93v-9.19h34.76v9.19h-34.76ZM476.96,68.29c-4.59,0-8.34-.58-11.27-1.76-2.93-1.17-5.1-3.15-6.52-5.95-1.42-2.79-2.13-6.56-2.13-11.31V4.96h11.86l-.09,45.14c0,2.4.65,4.25,1.95,5.54,1.3,1.29,3.15,1.94,5.57,1.94h7.7v10.72h-7.06Z'/%3e%3cpath%20class='cls-3'%20d='M490.01,67.66V18.74h9.96v20.72h-.27c0-6.97,1.51-12.27,4.53-15.9,3.02-3.63,7.45-5.45,13.31-5.45h1.81v10.9h-3.44c-4.23,0-7.5,1.14-9.82,3.42-2.32,2.28-3.49,5.56-3.49,9.82v25.41h-12.58Z'/%3e%3cpath%20class='cls-3'%20d='M547.05,69.37c-4.35,0-8.18-.69-11.5-2.07-3.32-1.38-6.13-3.24-8.42-5.59-2.29-2.34-4.03-5.01-5.21-8.02-1.18-3-1.76-6.16-1.76-9.46v-1.89c0-3.36.6-6.56,1.81-9.59,1.21-3.03,2.97-5.73,5.3-8.11,2.32-2.37,5.16-4.23,8.51-5.59,3.35-1.35,7.11-2.03,11.27-2.03s7.9.68,11.22,2.03c3.32,1.35,6.14,3.21,8.46,5.59,2.32,2.37,4.09,5.08,5.3,8.11,1.21,3.03,1.81,6.23,1.81,9.59v1.89c0,3.3-.59,6.46-1.77,9.46-1.18,3-2.91,5.68-5.2,8.02-2.29,2.34-5.1,4.2-8.42,5.59-3.32,1.38-7.12,2.07-11.41,2.07ZM547.05,58.65c3.02,0,5.58-.68,7.69-2.03,2.11-1.35,3.73-3.18,4.84-5.5,1.12-2.31,1.68-4.94,1.68-7.88s-.57-5.58-1.72-7.93c-1.15-2.34-2.78-4.19-4.89-5.54-2.11-1.35-4.65-2.03-7.6-2.03s-5.51.68-7.65,2.03c-2.14,1.35-3.79,3.2-4.93,5.54-1.15,2.34-1.72,4.99-1.72,7.93s.56,5.57,1.68,7.88c1.12,2.31,2.73,4.14,4.84,5.5,2.11,1.35,4.71,2.03,7.79,2.03Z'/%3e%3cpath%20class='cls-3'%20d='M574.11,11.26V1.89h18.74v9.37h-18.74ZM580.27,67.66V1.89h12.58v65.77h-12.58Z'/%3e%3c/g%3e%3cg%20class='cls-4'%3e%3cg%3e%3cpath%20class='cls-3'%20d='M101.79,68.31V0h6.83v68.31h-6.83Z'/%3e%3cpath%20class='cls-3'%20d='M94.95,68.31V0h5.69v68.31h-5.69Z'/%3e%3cpath%20class='cls-3'%20d='M92.68,68.31h-3.99V0h3.99'/%3e%3cpath%20class='cls-3'%20d='M81.29,68.31V0h2.85v68.31h-2.85Z'/%3e%3cpath%20class='cls-3'%20d='M74.45,68.31V0h1.71v68.31h-1.71Z'/%3e%3c/g%3e%3c/g%3e%3cg%20class='cls-2'%3e%3cg%3e%3cpath%20class='cls-3'%20d='M60.18,68.31V0h7.36v68.31h-7.36Z'/%3e%3cpath%20class='cls-3'%20d='M51.49,68.31V0h6.69v68.31h-6.69Z'/%3e%3cpath%20class='cls-3'%20d='M43.46,68.31V0h5.35v68.31h-5.35Z'/%3e%3cpath%20class='cls-3'%20d='M34.77,68.31V0h4.68v68.31h-4.68Z'/%3e%3cpath%20class='cls-3'%20d='M26.08,68.31V0h3.34v68.31h-3.34Z'/%3e%3cpath%20class='cls-3'%20d='M17.39,68.31V0h2.67v68.31h-2.67Z'/%3e%3cpath%20class='cls-3'%20d='M8.69,68.31V0h2.01v68.31h-2.01Z'/%3e%3cpath%20class='cls-3'%20d='M0,68.31V0h.67v68.31h-.67Z'/%3e%3c/g%3e%3c/g%3e%3c/svg%3e"), Cw("data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20108.75%2068.92'%3e%3cdefs%3e%3cclipPath%20id='clippath'%3e%3cpath%20d='M73.32,0h29.73c3.15,0,5.7,2.65,5.7,5.92v57.09c0,3.27-2.55,5.92-5.7,5.92h-29.73c-3.15,0-5.7-2.65-5.7-5.92V5.92c0-3.27,2.55-5.92,5.7-5.92Z'%20fill='none'%20/%3e%3c/clipPath%3e%3cclipPath%20id='clippath-1'%3e%3cpath%20d='M5.86,0h55.89c3.24,0,5.86,2.68,5.86,5.98v56.96c0,3.3-2.63,5.98-5.86,5.98H5.86c-3.24,0-5.86-2.68-5.86-5.98V5.98C0,2.68,2.63,0,5.86,0Z'%20fill='none'%20/%3e%3c/clipPath%3e%3c/defs%3e%3cg%20clip-path='url(%23clippath)'%3e%3cg%3e%3cpath%20d='M101.79,68.31V0h6.83v68.31h-6.83Z'%20fill='%23E0FF7B'%20/%3e%3cpath%20d='M94.95,68.31V0h5.69v68.31h-5.69Z'%20fill='%23E0FF7B'%20/%3e%3cpath%20d='M92.68,68.31h-3.99V0h3.99'%20fill='%23E0FF7B'%20/%3e%3cpath%20d='M81.29,68.31V0h2.85v68.31h-2.85Z'%20fill='%23E0FF7B'%20/%3e%3cpath%20d='M74.45,68.31V0h1.71v68.31h-1.71Z'%20fill='%23E0FF7B'%20/%3e%3c/g%3e%3c/g%3e%3cg%20clip-path='url(%23clippath-1)'%3e%3cg%3e%3cpath%20d='M60.18,68.31V0h7.36v68.31h-7.36Z'%20fill='%23E0FF7B'%20/%3e%3cpath%20d='M51.49,68.31V0h6.69v68.31h-6.69Z'%20fill='%23E0FF7B'%20/%3e%3cpath%20d='M43.46,68.31V0h5.35v68.31h-5.35Z'%20fill='%23E0FF7B'%20/%3e%3cpath%20d='M34.77,68.31V0h4.68v68.31h-4.68Z'%20fill='%23E0FF7B'%20/%3e%3cpath%20d='M26.08,68.31V0h3.34v68.31h-3.34Z'%20fill='%23E0FF7B'%20/%3e%3cpath%20d='M17.39,68.31V0h2.67v68.31h-2.67Z'%20fill='%23E0FF7B'%20/%3e%3cpath%20d='M8.69,68.31V0h2.01v68.31h-2.01Z'%20fill='%23E0FF7B'%20/%3e%3cpath%20d='M0,68.31V0h.67v68.31h-.67Z'%20fill='%23E0FF7B'%20/%3e%3c/g%3e%3c/g%3e%3c/svg%3e"), Cw("data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%20-17.57%20592.85%20104.51'%3e%3cdefs%3e%3cclipPath%20id='clippath'%3e%3cpath%20d='M73.32,0h29.73c3.15,0,5.7,2.65,5.7,5.92v57.09c0,3.27-2.55,5.92-5.7,5.92h-29.73c-3.15,0-5.7-2.65-5.7-5.92V5.92c0-3.27,2.55-5.92,5.7-5.92Z'%20fill='none'%20/%3e%3c/clipPath%3e%3cclipPath%20id='clippath-1'%3e%3cpath%20d='M5.86,0h55.89c3.24,0,5.86,2.68,5.86,5.98v56.96c0,3.3-2.63,5.98-5.86,5.98H5.86c-3.24,0-5.86-2.68-5.86-5.98V5.98C0,2.68,2.63,0,5.86,0Z'%20fill='none'%20/%3e%3c/clipPath%3e%3c/defs%3e%3cg%3e%3cpath%20d='M128.98,67.66V1.44h12.85v66.22h-12.85ZM140.03,47.48v-11.08h12.85c2.53,0,4.69-.51,6.47-1.53,1.78-1.02,3.15-2.43,4.12-4.23.96-1.8,1.45-3.84,1.45-6.13,0-2.4-.48-4.5-1.45-6.31-.97-1.8-2.34-3.2-4.12-4.19-1.78-.99-3.94-1.49-6.47-1.49h-12.85V1.44h11.77c5.55,0,10.27.9,14.17,2.7,3.89,1.8,6.86,4.37,8.92,7.7,2.05,3.33,3.08,7.31,3.08,11.94v1.44c0,4.5-1.03,8.44-3.08,11.8-2.05,3.36-5.02,5.95-8.92,7.75-3.89,1.8-8.62,2.7-14.17,2.7h-11.77Z'%20fill='%23021715'%20/%3e%3cpath%20d='M195.43,68.92c-3.56,0-6.67-.63-9.32-1.89-2.66-1.26-4.72-3.06-6.2-5.41-1.48-2.34-2.22-5.16-2.22-8.47,0-3.6.88-6.55,2.63-8.83,1.75-2.28,4.26-3.99,7.51-5.13,3.26-1.14,7.06-1.71,11.41-1.71h11.31v7.57h-11.5c-2.9,0-5.12.69-6.65,2.07-1.54,1.38-2.31,3.18-2.31,5.41s.77,4.02,2.31,5.41c1.54,1.38,3.76,2.07,6.65,2.07,1.75,0,3.36-.32,4.84-.94,1.48-.63,2.7-1.71,3.67-3.24.96-1.53,1.51-3.62,1.63-6.26l3.08,3.51c-.3,3.42-1.13,6.31-2.49,8.65s-3.23,4.13-5.61,5.36c-2.38,1.23-5.3,1.85-8.74,1.85ZM211.27,67.66v-14.5h-2.08v-16.13c0-2.76-.69-4.85-2.08-6.26-1.39-1.41-3.5-2.12-6.34-2.12-1.51,0-3.32.03-5.43.09-2.11.06-4.24.13-6.38.23-2.14.09-4.06.2-5.75.32v-10.63c1.39-.12,2.94-.24,4.66-.36,1.72-.12,3.51-.19,5.39-.23,1.87-.03,3.62-.05,5.25-.05,5.07,0,9.28.66,12.63,1.98,3.35,1.32,5.88,3.41,7.6,6.26,1.72,2.85,2.58,6.56,2.58,11.13v30.27h-10.05Z'%20fill='%23021715'%20/%3e%3cpath%20d='M238.82,66.58l-15.93-47.84h12.67l15.12,47.84h-11.86ZM227.78,86.94v-10.72h9.23c1.75,0,3.21-.23,4.39-.68s2.16-1.17,2.94-2.16c.78-.99,1.39-2.36,1.81-4.1l13.22-50.54h12.04l-14.57,53.24c-.97,3.66-2.32,6.59-4.07,8.78-1.75,2.19-4,3.77-6.74,4.73-2.75.96-6.14,1.44-10.18,1.44h-8.06ZM243.08,66.58v-9.91h10.5v9.91h-10.5Z'%20fill='%23021715'%20/%3e%3cpath%20d='M306.73,69.37c-6.03,0-11.18-1.04-15.43-3.11-4.25-2.07-7.72-4.8-10.41-8.2-2.69-3.39-4.66-7.06-5.93-10.99-1.27-3.93-1.9-7.76-1.9-11.49v-1.98c0-4.08.65-8.11,1.95-12.07,1.3-3.96,3.29-7.57,5.97-10.81,2.68-3.24,6.12-5.84,10.32-7.79,4.19-1.95,9.16-2.93,14.89-2.93s11.19,1.08,15.66,3.24c4.47,2.16,8.03,5.17,10.68,9.01,2.65,3.84,4.25,8.35,4.8,13.51h-13.03c-.42-3-1.46-5.52-3.12-7.57-1.66-2.04-3.77-3.6-6.34-4.68-2.57-1.08-5.45-1.62-8.64-1.62s-6.07.57-8.6,1.71c-2.53,1.14-4.65,2.73-6.34,4.77-1.69,2.04-2.97,4.45-3.85,7.21-.88,2.76-1.31,5.8-1.31,9.1s.44,6.25,1.31,9.01c.88,2.76,2.19,5.18,3.94,7.25,1.75,2.07,3.91,3.68,6.47,4.82,2.56,1.14,5.54,1.71,8.92,1.71,4.95,0,9.11-1.22,12.49-3.65,3.38-2.43,5.43-5.84,6.16-10.23h13.04c-.6,4.68-2.2,8.98-4.8,12.88-2.6,3.91-6.16,7.03-10.68,9.37-4.53,2.34-9.93,3.51-16.2,3.51Z'%20fill='%23021715'%20/%3e%3cpath%20d='M368.45,69.37c-4.35,0-8.18-.69-11.5-2.07-3.32-1.38-6.13-3.24-8.42-5.59-2.29-2.34-4.03-5.01-5.21-8.02-1.18-3-1.76-6.16-1.76-9.46v-1.89c0-3.36.6-6.56,1.81-9.59,1.21-3.03,2.97-5.73,5.3-8.11,2.32-2.37,5.16-4.23,8.51-5.59,3.35-1.35,7.11-2.03,11.27-2.03s7.9.68,11.22,2.03c3.32,1.35,6.14,3.21,8.46,5.59,2.32,2.37,4.09,5.08,5.3,8.11,1.21,3.03,1.81,6.23,1.81,9.59v1.89c0,3.3-.59,6.46-1.77,9.46-1.18,3-2.91,5.68-5.2,8.02-2.29,2.34-5.1,4.2-8.42,5.59-3.32,1.38-7.12,2.07-11.41,2.07ZM368.45,58.65c3.02,0,5.58-.68,7.69-2.03,2.11-1.35,3.73-3.18,4.84-5.5,1.12-2.31,1.68-4.94,1.68-7.88s-.57-5.58-1.72-7.93c-1.15-2.34-2.78-4.19-4.89-5.54-2.11-1.35-4.65-2.03-7.6-2.03s-5.51.68-7.65,2.03c-2.14,1.35-3.79,3.2-4.93,5.54-1.15,2.34-1.72,4.99-1.72,7.93s.56,5.57,1.68,7.88c1.12,2.31,2.73,4.14,4.84,5.5,2.11,1.35,4.71,2.03,7.79,2.03Z'%20fill='%23021715'%20/%3e%3cpath%20d='M401.66,67.66V18.74h9.96v20.99h-.9c0-4.98.66-9.14,1.99-12.48,1.33-3.33,3.3-5.84,5.93-7.52,2.63-1.68,5.9-2.52,9.82-2.52h.54c5.85,0,10.29,1.88,13.31,5.63,3.02,3.75,4.53,9.35,4.53,16.8v28.02h-12.58v-29.1c0-3-.88-5.43-2.63-7.3-1.75-1.86-4.1-2.79-7.06-2.79s-5.57.96-7.47,2.88c-1.9,1.92-2.85,4.45-2.85,7.57v28.74h-12.58Z'%20fill='%23021715'%20/%3e%3cpath%20d='M449.26,27.93v-9.19h34.76v9.19h-34.76ZM476.96,68.29c-4.59,0-8.34-.58-11.27-1.76-2.93-1.17-5.1-3.15-6.52-5.95-1.42-2.79-2.13-6.56-2.13-11.31V4.96h11.86l-.09,45.14c0,2.4.65,4.25,1.95,5.54,1.3,1.29,3.15,1.94,5.57,1.94h7.7v10.72h-7.06Z'%20fill='%23021715'%20/%3e%3cpath%20d='M490.01,67.66V18.74h9.96v20.72h-.27c0-6.97,1.51-12.27,4.53-15.9,3.02-3.63,7.45-5.45,13.31-5.45h1.81v10.9h-3.44c-4.23,0-7.5,1.14-9.82,3.42-2.32,2.28-3.49,5.56-3.49,9.82v25.41h-12.58Z'%20fill='%23021715'%20/%3e%3cpath%20d='M547.05,69.37c-4.35,0-8.18-.69-11.5-2.07-3.32-1.38-6.13-3.24-8.42-5.59-2.29-2.34-4.03-5.01-5.21-8.02-1.18-3-1.76-6.16-1.76-9.46v-1.89c0-3.36.6-6.56,1.81-9.59,1.21-3.03,2.97-5.73,5.3-8.11,2.32-2.37,5.16-4.23,8.51-5.59,3.35-1.35,7.11-2.03,11.27-2.03s7.9.68,11.22,2.03c3.32,1.35,6.14,3.21,8.46,5.59,2.32,2.37,4.09,5.08,5.3,8.11,1.21,3.03,1.81,6.23,1.81,9.59v1.89c0,3.3-.59,6.46-1.77,9.46-1.18,3-2.91,5.68-5.2,8.02-2.29,2.34-5.1,4.2-8.42,5.59-3.32,1.38-7.12,2.07-11.41,2.07ZM547.05,58.65c3.02,0,5.58-.68,7.69-2.03,2.11-1.35,3.73-3.18,4.84-5.5,1.12-2.31,1.68-4.94,1.68-7.88s-.57-5.58-1.72-7.93c-1.15-2.34-2.78-4.19-4.89-5.54-2.11-1.35-4.65-2.03-7.6-2.03s-5.51.68-7.65,2.03c-2.14,1.35-3.79,3.2-4.93,5.54-1.15,2.34-1.72,4.99-1.72,7.93s.56,5.57,1.68,7.88c1.12,2.31,2.73,4.14,4.84,5.5,2.11,1.35,4.71,2.03,7.79,2.03Z'%20fill='%23021715'%20/%3e%3cpath%20d='M574.11,11.26V1.89h18.74v9.37h-18.74ZM580.27,67.66V1.89h12.58v65.77h-12.58Z'%20fill='%23021715'%20/%3e%3c/g%3e%3cg%20clip-path='url(%23clippath)'%3e%3cg%3e%3cpath%20d='M101.79,68.31V0h6.83v68.31h-6.83Z'%20fill='%23021715'%20/%3e%3cpath%20d='M94.95,68.31V0h5.69v68.31h-5.69Z'%20fill='%23021715'%20/%3e%3cpath%20d='M92.68,68.31h-3.99V0h3.99'%20fill='%23021715'%20/%3e%3cpath%20d='M81.29,68.31V0h2.85v68.31h-2.85Z'%20fill='%23021715'%20/%3e%3cpath%20d='M74.45,68.31V0h1.71v68.31h-1.71Z'%20fill='%23021715'%20/%3e%3c/g%3e%3c/g%3e%3cg%20clip-path='url(%23clippath-1)'%3e%3cg%3e%3cpath%20d='M60.18,68.31V0h7.36v68.31h-7.36Z'%20fill='%23021715'%20/%3e%3cpath%20d='M51.49,68.31V0h6.69v68.31h-6.69Z'%20fill='%23021715'%20/%3e%3cpath%20d='M43.46,68.31V0h5.35v68.31h-5.35Z'%20fill='%23021715'%20/%3e%3cpath%20d='M34.77,68.31V0h4.68v68.31h-4.68Z'%20fill='%23021715'%20/%3e%3cpath%20d='M26.08,68.31V0h3.34v68.31h-3.34Z'%20fill='%23021715'%20/%3e%3cpath%20d='M17.39,68.31V0h2.67v68.31h-2.67Z'%20fill='%23021715'%20/%3e%3cpath%20d='M8.69,68.31V0h2.01v68.31h-2.01Z'%20fill='%23021715'%20/%3e%3cpath%20d='M0,68.31V0h.67v68.31h-.67Z'%20fill='%23021715'%20/%3e%3c/g%3e%3c/g%3e%3c/svg%3e"), Cw("data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%20-17.57%20592.85%20104.51'%3e%3cdefs%3e%3cclipPath%20id='clippath'%3e%3cpath%20d='M73.32,0h29.73c3.15,0,5.7,2.65,5.7,5.92v57.09c0,3.27-2.55,5.92-5.7,5.92h-29.73c-3.15,0-5.7-2.65-5.7-5.92V5.92c0-3.27,2.55-5.92,5.7-5.92Z'%20fill='none'%20/%3e%3c/clipPath%3e%3cclipPath%20id='clippath-1'%3e%3cpath%20d='M5.86,0h55.89c3.24,0,5.86,2.68,5.86,5.98v56.96c0,3.3-2.63,5.98-5.86,5.98H5.86c-3.24,0-5.86-2.68-5.86-5.98V5.98C0,2.68,2.63,0,5.86,0Z'%20fill='none'%20/%3e%3c/clipPath%3e%3c/defs%3e%3cg%3e%3cpath%20d='M128.98,67.66V1.44h12.85v66.22h-12.85ZM140.03,47.48v-11.08h12.85c2.53,0,4.69-.51,6.47-1.53,1.78-1.02,3.15-2.43,4.12-4.23.96-1.8,1.45-3.84,1.45-6.13,0-2.4-.48-4.5-1.45-6.31-.97-1.8-2.34-3.2-4.12-4.19-1.78-.99-3.94-1.49-6.47-1.49h-12.85V1.44h11.77c5.55,0,10.27.9,14.17,2.7,3.89,1.8,6.86,4.37,8.92,7.7,2.05,3.33,3.08,7.31,3.08,11.94v1.44c0,4.5-1.03,8.44-3.08,11.8-2.05,3.36-5.02,5.95-8.92,7.75-3.89,1.8-8.62,2.7-14.17,2.7h-11.77Z'%20fill='%23ffffff'%20/%3e%3cpath%20d='M195.43,68.92c-3.56,0-6.67-.63-9.32-1.89-2.66-1.26-4.72-3.06-6.2-5.41-1.48-2.34-2.22-5.16-2.22-8.47,0-3.6.88-6.55,2.63-8.83,1.75-2.28,4.26-3.99,7.51-5.13,3.26-1.14,7.06-1.71,11.41-1.71h11.31v7.57h-11.5c-2.9,0-5.12.69-6.65,2.07-1.54,1.38-2.31,3.18-2.31,5.41s.77,4.02,2.31,5.41c1.54,1.38,3.76,2.07,6.65,2.07,1.75,0,3.36-.32,4.84-.94,1.48-.63,2.7-1.71,3.67-3.24.96-1.53,1.51-3.62,1.63-6.26l3.08,3.51c-.3,3.42-1.13,6.31-2.49,8.65s-3.23,4.13-5.61,5.36c-2.38,1.23-5.3,1.85-8.74,1.85ZM211.27,67.66v-14.5h-2.08v-16.13c0-2.76-.69-4.85-2.08-6.26-1.39-1.41-3.5-2.12-6.34-2.12-1.51,0-3.32.03-5.43.09-2.11.06-4.24.13-6.38.23-2.14.09-4.06.2-5.75.32v-10.63c1.39-.12,2.94-.24,4.66-.36,1.72-.12,3.51-.19,5.39-.23,1.87-.03,3.62-.05,5.25-.05,5.07,0,9.28.66,12.63,1.98,3.35,1.32,5.88,3.41,7.6,6.26,1.72,2.85,2.58,6.56,2.58,11.13v30.27h-10.05Z'%20fill='%23ffffff'%20/%3e%3cpath%20d='M238.82,66.58l-15.93-47.84h12.67l15.12,47.84h-11.86ZM227.78,86.94v-10.72h9.23c1.75,0,3.21-.23,4.39-.68s2.16-1.17,2.94-2.16c.78-.99,1.39-2.36,1.81-4.1l13.22-50.54h12.04l-14.57,53.24c-.97,3.66-2.32,6.59-4.07,8.78-1.75,2.19-4,3.77-6.74,4.73-2.75.96-6.14,1.44-10.18,1.44h-8.06ZM243.08,66.58v-9.91h10.5v9.91h-10.5Z'%20fill='%23ffffff'%20/%3e%3cpath%20d='M306.73,69.37c-6.03,0-11.18-1.04-15.43-3.11-4.25-2.07-7.72-4.8-10.41-8.2-2.69-3.39-4.66-7.06-5.93-10.99-1.27-3.93-1.9-7.76-1.9-11.49v-1.98c0-4.08.65-8.11,1.95-12.07,1.3-3.96,3.29-7.57,5.97-10.81,2.68-3.24,6.12-5.84,10.32-7.79,4.19-1.95,9.16-2.93,14.89-2.93s11.19,1.08,15.66,3.24c4.47,2.16,8.03,5.17,10.68,9.01,2.65,3.84,4.25,8.35,4.8,13.51h-13.03c-.42-3-1.46-5.52-3.12-7.57-1.66-2.04-3.77-3.6-6.34-4.68-2.57-1.08-5.45-1.62-8.64-1.62s-6.07.57-8.6,1.71c-2.53,1.14-4.65,2.73-6.34,4.77-1.69,2.04-2.97,4.45-3.85,7.21-.88,2.76-1.31,5.8-1.31,9.1s.44,6.25,1.31,9.01c.88,2.76,2.19,5.18,3.94,7.25,1.75,2.07,3.91,3.68,6.47,4.82,2.56,1.14,5.54,1.71,8.92,1.71,4.95,0,9.11-1.22,12.49-3.65,3.38-2.43,5.43-5.84,6.16-10.23h13.04c-.6,4.68-2.2,8.98-4.8,12.88-2.6,3.91-6.16,7.03-10.68,9.37-4.53,2.34-9.93,3.51-16.2,3.51Z'%20fill='%23ffffff'%20/%3e%3cpath%20d='M368.45,69.37c-4.35,0-8.18-.69-11.5-2.07-3.32-1.38-6.13-3.24-8.42-5.59-2.29-2.34-4.03-5.01-5.21-8.02-1.18-3-1.76-6.16-1.76-9.46v-1.89c0-3.36.6-6.56,1.81-9.59,1.21-3.03,2.97-5.73,5.3-8.11,2.32-2.37,5.16-4.23,8.51-5.59,3.35-1.35,7.11-2.03,11.27-2.03s7.9.68,11.22,2.03c3.32,1.35,6.14,3.21,8.46,5.59,2.32,2.37,4.09,5.08,5.3,8.11,1.21,3.03,1.81,6.23,1.81,9.59v1.89c0,3.3-.59,6.46-1.77,9.46-1.18,3-2.91,5.68-5.2,8.02-2.29,2.34-5.1,4.2-8.42,5.59-3.32,1.38-7.12,2.07-11.41,2.07ZM368.45,58.65c3.02,0,5.58-.68,7.69-2.03,2.11-1.35,3.73-3.18,4.84-5.5,1.12-2.31,1.68-4.94,1.68-7.88s-.57-5.58-1.72-7.93c-1.15-2.34-2.78-4.19-4.89-5.54-2.11-1.35-4.65-2.03-7.6-2.03s-5.51.68-7.65,2.03c-2.14,1.35-3.79,3.2-4.93,5.54-1.15,2.34-1.72,4.99-1.72,7.93s.56,5.57,1.68,7.88c1.12,2.31,2.73,4.14,4.84,5.5,2.11,1.35,4.71,2.03,7.79,2.03Z'%20fill='%23ffffff'%20/%3e%3cpath%20d='M401.66,67.66V18.74h9.96v20.99h-.9c0-4.98.66-9.14,1.99-12.48,1.33-3.33,3.3-5.84,5.93-7.52,2.63-1.68,5.9-2.52,9.82-2.52h.54c5.85,0,10.29,1.88,13.31,5.63,3.02,3.75,4.53,9.35,4.53,16.8v28.02h-12.58v-29.1c0-3-.88-5.43-2.63-7.3-1.75-1.86-4.1-2.79-7.06-2.79s-5.57.96-7.47,2.88c-1.9,1.92-2.85,4.45-2.85,7.57v28.74h-12.58Z'%20fill='%23ffffff'%20/%3e%3cpath%20d='M449.26,27.93v-9.19h34.76v9.19h-34.76ZM476.96,68.29c-4.59,0-8.34-.58-11.27-1.76-2.93-1.17-5.1-3.15-6.52-5.95-1.42-2.79-2.13-6.56-2.13-11.31V4.96h11.86l-.09,45.14c0,2.4.65,4.25,1.95,5.54,1.3,1.29,3.15,1.94,5.57,1.94h7.7v10.72h-7.06Z'%20fill='%23ffffff'%20/%3e%3cpath%20d='M490.01,67.66V18.74h9.96v20.72h-.27c0-6.97,1.51-12.27,4.53-15.9,3.02-3.63,7.45-5.45,13.31-5.45h1.81v10.9h-3.44c-4.23,0-7.5,1.14-9.82,3.42-2.32,2.28-3.49,5.56-3.49,9.82v25.41h-12.58Z'%20fill='%23ffffff'%20/%3e%3cpath%20d='M547.05,69.37c-4.35,0-8.18-.69-11.5-2.07-3.32-1.38-6.13-3.24-8.42-5.59-2.29-2.34-4.03-5.01-5.21-8.02-1.18-3-1.76-6.16-1.76-9.46v-1.89c0-3.36.6-6.56,1.81-9.59,1.21-3.03,2.97-5.73,5.3-8.11,2.32-2.37,5.16-4.23,8.51-5.59,3.35-1.35,7.11-2.03,11.27-2.03s7.9.68,11.22,2.03c3.32,1.35,6.14,3.21,8.46,5.59,2.32,2.37,4.09,5.08,5.3,8.11,1.21,3.03,1.81,6.23,1.81,9.59v1.89c0,3.3-.59,6.46-1.77,9.46-1.18,3-2.91,5.68-5.2,8.02-2.29,2.34-5.1,4.2-8.42,5.59-3.32,1.38-7.12,2.07-11.41,2.07ZM547.05,58.65c3.02,0,5.58-.68,7.69-2.03,2.11-1.35,3.73-3.18,4.84-5.5,1.12-2.31,1.68-4.94,1.68-7.88s-.57-5.58-1.72-7.93c-1.15-2.34-2.78-4.19-4.89-5.54-2.11-1.35-4.65-2.03-7.6-2.03s-5.51.68-7.65,2.03c-2.14,1.35-3.79,3.2-4.93,5.54-1.15,2.34-1.72,4.99-1.72,7.93s.56,5.57,1.68,7.88c1.12,2.31,2.73,4.14,4.84,5.5,2.11,1.35,4.71,2.03,7.79,2.03Z'%20fill='%23ffffff'%20/%3e%3cpath%20d='M574.11,11.26V1.89h18.74v9.37h-18.74ZM580.27,67.66V1.89h12.58v65.77h-12.58Z'%20fill='%23ffffff'%20/%3e%3c/g%3e%3cg%20clip-path='url(%23clippath)'%3e%3cg%3e%3cpath%20d='M101.79,68.31V0h6.83v68.31h-6.83Z'%20fill='%23E0FF7B'%20/%3e%3cpath%20d='M94.95,68.31V0h5.69v68.31h-5.69Z'%20fill='%23E0FF7B'%20/%3e%3cpath%20d='M92.68,68.31h-3.99V0h3.99'%20fill='%23E0FF7B'%20/%3e%3cpath%20d='M81.29,68.31V0h2.85v68.31h-2.85Z'%20fill='%23E0FF7B'%20/%3e%3cpath%20d='M74.45,68.31V0h1.71v68.31h-1.71Z'%20fill='%23E0FF7B'%20/%3e%3c/g%3e%3c/g%3e%3cg%20clip-path='url(%23clippath-1)'%3e%3cg%3e%3cpath%20d='M60.18,68.31V0h7.36v68.31h-7.36Z'%20fill='%23E0FF7B'%20/%3e%3cpath%20d='M51.49,68.31V0h6.69v68.31h-6.69Z'%20fill='%23E0FF7B'%20/%3e%3cpath%20d='M43.46,68.31V0h5.35v68.31h-5.35Z'%20fill='%23E0FF7B'%20/%3e%3cpath%20d='M34.77,68.31V0h4.68v68.31h-4.68Z'%20fill='%23E0FF7B'%20/%3e%3cpath%20d='M26.08,68.31V0h3.34v68.31h-3.34Z'%20fill='%23E0FF7B'%20/%3e%3cpath%20d='M17.39,68.31V0h2.67v68.31h-2.67Z'%20fill='%23E0FF7B'%20/%3e%3cpath%20d='M8.69,68.31V0h2.01v68.31h-2.01Z'%20fill='%23E0FF7B'%20/%3e%3cpath%20d='M0,68.31V0h.67v68.31h-.67Z'%20fill='%23E0FF7B'%20/%3e%3c/g%3e%3c/g%3e%3c/svg%3e");
// ../ui/src/lib/theme/useElementColourMode.ts
function ww(e) {
	let [t, n] = Y("light");
	return Sl(() => {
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
// ../ui/src/lib/ControlInput.tsx
var Tw = /* @__PURE__ */ new Set([
	"xs",
	"sm",
	"md",
	"lg",
	"xl"
]), Ew = (e) => typeof e == "string" && Tw.has(e), eT = H("rounded-[var(--pc-radius-input,var(--pc-radius-3xl))]", "cursor-text", "focus-within:[background-color:var(--pc-color-input-background,var(--pc-palette-input-background,var(--pc-resolved-theme-surface)))]", "focus-within:hover:[background-color:var(--pc-color-input-background-hover,var(--pc-color-input-background,var(--pc-palette-input-background,var(--pc-resolved-theme-surface))))]"), tT = {
	xl: "[--pc-size-input-height:3rem] [--pc-space-input-padding-x:1.25rem] [--pc-space-input-padding-y:0.625rem]",
	lg: "[--pc-size-input-height:2.625rem] [--pc-space-input-padding-x:1rem] [--pc-space-input-padding-y:0.5625rem]",
	md: "[--pc-size-input-height:2.25rem] [--pc-space-input-padding-x:0.875rem] [--pc-space-input-padding-y:0.5rem]",
	sm: "[--pc-size-input-height:2rem] [--pc-space-input-padding-x:0.75rem] [--pc-space-input-padding-y:0.3125rem]",
	xs: "[--pc-size-input-height:2rem] [--pc-space-input-padding-x:0.75rem] [--pc-space-input-padding-y:0.375rem]"
}, nT = H("font-normal text-[var(--pc-color-input-foreground,var(--pc-resolved-theme-foreground))]", "placeholder:text-[var(--pc-color-input-placeholder,var(--pc-color-foreground-muted))]", "disabled:cursor-not-allowed"), rT = H("shrink-0 text-[var(--pc-color-input-icon,var(--pc-color-foreground-muted))]", "[&_svg]:h-4 [&_svg]:w-4"), iT = ml(function({ appearance: e = "solid", size: t, variant: n, className: r, inputClassName: i, leadingAdornmentClassName: a, trailingAdornmentClassName: o, inputProps: s, ...c }, l) {
	let u = Ew(t) ? t : void 0, d = Ew(t) ? void 0 : t, f = {
		...s,
		"data-pc-appearance": e
	};
	return /* @__PURE__ */ X(pt, {
		ref: l,
		...c,
		size: d,
		variant: n,
		className: U(eT, u && tT[u], r),
		inputClassName: U(nT, fn.typography, i),
		leadingAdornmentClassName: U(rT, a),
		trailingAdornmentClassName: U(rT, o),
		inputProps: f
	});
});
iT.displayName = "ControlInput";
// ../ui/src/lib/codeEditorTypography.ts
var aT = "--pc-font-code-size", oT = "pc-code-editor-responsive [--pc-resolved-code-editor-font-size:13px] [--pc-resolved-code-editor-line-height:20px]", sT = (e) => ({
	"--pc-resolved-code-editor-font-size": `${e.fontSizePx.toString()}px`,
	"--pc-resolved-code-editor-line-height": `${e.lineHeightPx.toString()}px`
}), cT = (e, t, n) => {
	let r = e.trim();
	if (!r) return null;
	if (/^(?:\d+|\d*\.\d+)px$/i.test(r)) return Number.parseFloat(r);
	let i = document.createElement("span");
	i.style.position = "absolute", i.style.visibility = "hidden", i.style.pointerEvents = "none", i.style.fontSize = `var(${aT})`, t.append(i);
	let a = n.getComputedStyle(i).fontSize;
	i.remove();
	let o = Number.parseFloat(a);
	return Number.isFinite(o) ? o : null;
}, lT = (e) => ({
	fontSizePx: uT(),
	lineHeightPx: 20
}), uT = () => {
	if (typeof document > "u") return 13;
	let e = document.defaultView;
	if (!e) return 13;
	let t = document.documentElement;
	return cT(e.getComputedStyle(t).getPropertyValue(aT), t, e) ?? 13;
}, dT = U(it, ct, gt, "border-[var(--pc-color-input-editor-border,var(--pc-color-input-border,var(--pc-color-border)))]"), fT = "pc-monaco-scoped", pT = [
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
function mT(e) {
	let t = pT.map((t) => t[e === "dark" ? 2 : 1]);
	return {
		encodedTokensColors: t,
		rules: [
			{
				token: "",
				foreground: t[0],
				background: t[1]
			},
			...pT.slice(2).map(([e], n) => ({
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
var hT = /* @__PURE__ */ new WeakSet();
function gT(e) {
	hT.has(e) || (e.editor.defineTheme(fT, {
		base: "vs",
		inherit: !1,
		...mT("light"),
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
	}), hT.add(e)), e.editor.setTheme(fT);
}
// ../ui/src/lib/monacoTheme.ts
var _T = "var(--pc-font-family-mono,var(--font-mono,ui-monospace)), ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, \"Liberation Mono\", \"Courier New\", monospace";
[
	oT,
	dT,
	"min-h-0 h-full w-full overflow-hidden"
].join(" ");
// ../ui/src/lib/monacoShared.ts
var vT = () => ({
	automaticLayout: !0,
	fontFamily: _T,
	fontSize: uT(),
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
}), yT = (e, t, n, r) => ({
	...vT(),
	...e,
	readOnly: t,
	ariaLabel: n ?? e?.ariaLabel,
	placeholder: r ?? e?.placeholder,
	minimap: {
		...e?.minimap ?? {},
		enabled: !1
	}
}), bT = typeof window > "u" ? yl : Sl, xT = (e, t) => e.fontSizePx === t.fontSizePx && e.lineHeightPx === t.lineHeightPx;
function ST(e, t) {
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
var CT = (e) => {
	let [t, n] = Y(null);
	return bT(() => {
		n(e.current);
	}, [e]), wT(t);
}, wT = (e) => {
	let [t, n] = Y(() => lT(null));
	return bT(() => {
		if (!e) return;
		let t = null, r = (t) => {
			let r = ST(e, lT(t));
			n((e) => xT(e, r) ? e : r);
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
function TT(e) {
	Sl(() => {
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
			let l = ES(c);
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
var ET = gl(async () => ({ default: (await import("./dist-Ba4LEHaO.js")).default }));
function eE() {
	let [e, t] = Y(!1);
	return yl(() => {
		let e = window.requestAnimationFrame(() => {
			t(!0);
		});
		return () => {
			window.cancelAnimationFrame(e);
		};
	}, []), e;
}
function tE({ value: e, onChange: t, language: n, theme: r, beforeMount: i, onMount: a, options: o, path: s, saveViewState: c, keepCurrentModel: l, height: u, width: d, loading: f }) {
	return eE() ? /* @__PURE__ */ X(ul, {
		fallback: f,
		children: /* @__PURE__ */ X(ET, {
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
lt(function({ value: e, onChange: t, language: n, label: r, ariaLabel: i, "aria-label": a, "aria-required": o, "aria-labelledby": s, "aria-describedby": c, helperText: l, error: u, variant: d, containerClassName: f, className: p, editorClassName: m, labelClassName: h, messageClassName: g, helperClassName: _, errorClassName: v, disabled: y = !1, required: b, readOnly: x = !1, reserveMessageSpace: S = !0, id: C, name: w, placeholder: T, rows: E, height: D, modelPath: O, saveViewState: ee = !0, keepCurrentModel: k = !1, options: A }) {
	let j = bl(), [M, N] = Y(!1), [P, F] = Y(!1), I = C ?? j, L = `${I}-message`, te = [c, u || l ? L : void 0].filter(Boolean).join(" ") || void 0, { dataTheme: R } = Ee({
		variant: d,
		hasError: !!u
	}), ne = i ?? a ?? st(r) ?? "Code editor", z = o ?? b ?? A?.ariaRequired ?? !1, re = q(() => iE(E, D), [D, E]), B = J(null), ie = J(null);
	TT(B);
	let ae = ww(B), oe = CT(B), se = q(() => ({
		...A,
		ariaRequired: z,
		fontSize: A?.fontSize ?? oe.fontSizePx,
		lineHeight: A?.lineHeight ?? oe.lineHeightPx
	}), [
		A,
		z,
		oe.fontSizePx,
		oe.lineHeightPx
	]), ce = q(() => rE(O), [O]), le = q(() => yT(se, x || y, ne, T), [
		y,
		T,
		x,
		ne,
		se
	]), ue = U(nE.wrapper.base, y ? nE.wrapper.disabled : void 0, p), V = U(nE.editorShell, m), de = q(() => ({
		height: re,
		...sT(oe)
	}), [re, oe]), fe = r ? /* @__PURE__ */ X("div", {
		"data-pc-ui": "",
		className: U(nE.label.base, y ? nE.label.disabled : void 0, h),
		title: st(r),
		children: r
	}) : null, pe = G((e) => {
		gT(e);
	}, []), me = G((e, t) => {
		gT(t), ie.current = e, N(!0);
	}, []), he = G((e) => {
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
		F(!1);
	}, []), ge = G((e) => {
		e && y && F(!1);
	}, [y]), _e = M && !P, ve = G((e) => {
		e && (e.inert = !_e);
	}, [_e]), ye = G((e) => {
		t?.(e ?? "");
	}, [t]);
	return /* @__PURE__ */ Z(be, {
		messageId: L,
		baseClassName: nE.container,
		containerClassName: f,
		styles: nE.message,
		error: u,
		helper: l,
		messageClassName: g,
		helperClassName: _,
		errorClassName: v,
		reserveSpace: S,
		dataTheme: R,
		children: [fe, /* @__PURE__ */ X("div", {
			"data-pc-ui": "",
			className: ue,
			"data-slot": "code-input-shell",
			role: "group",
			"aria-label": s ? void 0 : ne,
			"aria-labelledby": s,
			"aria-describedby": te,
			children: /* @__PURE__ */ X("div", {
				"data-pc-ui": "",
				ref: B,
				"data-pc-monaco-mode": ae,
				className: V,
				style: de,
				children: /* @__PURE__ */ Z("div", {
					"data-pc-ui": "",
					className: nE.editorFrame,
					children: [!_e && /* @__PURE__ */ X("textarea", {
						"data-pc-ui": "",
						ref: ge,
						id: I,
						"aria-label": s ? void 0 : ne,
						"aria-labelledby": s,
						"aria-describedby": c,
						"aria-required": z,
						required: z,
						name: w,
						value: e,
						onChange: (e) => {
							ye(e.currentTarget.value);
						},
						onFocus: () => {
							F(!0);
						},
						onBlur: he,
						readOnly: x,
						disabled: y,
						spellCheck: !1,
						placeholder: T,
						className: nE.fallback
					}), /* @__PURE__ */ X("div", {
						"data-pc-ui": "",
						ref: ve,
						className: H("h-full w-full", !_e && "pointer-events-none invisible absolute inset-0"),
						"aria-hidden": !_e,
						children: /* @__PURE__ */ X(tE, {
							value: e,
							onChange: ye,
							language: n,
							theme: fT,
							beforeMount: pe,
							onMount: me,
							options: le,
							path: ce,
							saveViewState: ee,
							keepCurrentModel: k,
							height: "100%",
							width: "100%",
							loading: null
						})
					})]
				})
			})
		})]
	});
});
var nE = {
	container: `${xt.container} pc-code-input w-full min-w-0`,
	label: {
		base: `${gn} ${bt}`,
		disabled: "text-[var(--pc-color-input-disabled-foreground,var(--pc-resolved-theme-muted-foreground))]"
	},
	wrapper: {
		base: [
			tn,
			ct,
			"relative flex w-full min-w-0 overflow-hidden",
			"border-[var(--pc-color-input-editor-border,var(--pc-color-input-border,var(--pc-color-border)))]",
			"focus-within:border-[var(--pc-color-input-focus-border,var(--pc-palette-input-focus-border,var(--pc-color-input-focus-ring,var(--pc-resolved-theme-foreground))))]",
			Ce
		].join(" "),
		disabled: "cursor-not-allowed opacity-70"
	},
	editorShell: [oT, "min-h-0 w-full overflow-hidden rounded-[inherit]"].join(" "),
	editorFrame: "relative h-full w-full",
	message: {
		error: Tt.error,
		helper: Tt.helper
	},
	fallback: "h-full w-full resize-none bg-transparent px-3 py-3 font-mono text-[length:var(--pc-code-editor-font-size,var(--pc-font-code-size))] leading-[var(--pc-code-editor-line-height,20px)] text-[var(--pc-resolved-theme-foreground)] outline-0"
}, rE = (e) => e?.trim() || void 0, iE = (e, t) => typeof t == "number" ? `${t.toString()}px` : typeof t == "string" && t.trim() ? t : `${Math.max((e ?? 6) * 20 + 28, 112).toString()}px`, aE = (e, t) => {
	let n = new Set(e), r = [];
	for (let e of t) n.has(e.value) && (r.push(e.value), n.delete(e.value));
	for (let t of e) n.has(t) && (r.push(t), n.delete(t));
	return r;
}, oE = {
	container: `${xt.container} w-full min-w-0`,
	control: {
		base: [
			"peer flex w-full min-w-0 flex-1 items-center overflow-hidden bg-transparent px-0 outline-0",
			fn.typography,
			ft
		].join(" "),
		spacing: fn.spacing.default,
		hiddenSpacing: fn.spacing.hiddenDefault,
		compactSpacing: fn.spacing.compact,
		compactHiddenSpacing: fn.spacing.hiddenCompact,
		interactive: "cursor-pointer",
		disabled: "cursor-not-allowed pointer-events-none text-[var(--pc-color-input-disabled-foreground,var(--pc-color-foreground-muted))] opacity-70"
	},
	chips: {
		container: "flex min-h-[1.25rem] min-w-0 max-w-full flex-1 flex-wrap items-center gap-1.5 overflow-x-hidden",
		placeholder: "text-[var(--pc-color-input-placeholder,var(--pc-color-foreground-muted))]"
	},
	adornment: {
		base: pn.base,
		trailing: Ct,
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
		error: Tt.error,
		helper: Tt.helper
	}
}, sE = (e) => {
	if (!Array.isArray(e)) return [];
	let t = /* @__PURE__ */ new Set();
	for (let n of e) {
		let e = "";
		typeof n == "string" ? e = n.trim() : (typeof n == "number" || typeof n == "boolean") && (e = String(n).trim()), e && t.add(e);
	}
	return [...t];
}, cE = (e) => `Add "${e}"`, lE = (e) => ({
	target: { name: e },
	currentTarget: { name: e }
}), uE = (e, t) => ({
	target: {
		name: e,
		value: t
	},
	currentTarget: {
		name: e,
		value: t
	}
}), dE = ml(function({ options: e, variant: t, label: n, hideLabel: r, helperText: i, belowFieldContent: a, belowFieldContentInheritsTheme: o = !0, error: s, containerClassName: c, className: l, labelClassName: u, messageClassName: d, helperClassName: f, errorClassName: p, field: m, meta: h, form: g, innerRef: _, onChange: v, onBlur: y, validation: b, required: x, density: S = "default", reserveMessageSpace: C, id: w, name: T, value: E, defaultValue: D, placeholder: O = "Select one or more values", searchPlaceholder: ee = "Search values", disabled: k = !1, emptyMessage: A = "No values available.", noMatchesMessage: j = "No values match your search.", creatable: M = !1, createOptionLabel: N = cE, skeleton: P = !1 }, F) {
	let [I, L] = Y(), te = s ?? I, [R, ne] = Y(() => sE(D)), [z, re] = Y(!1), [B, ie] = Y(""), ae = G((e) => {
		v?.(e.currentTarget.value);
	}, [v]), oe = G(() => {
		y?.();
	}, [y]), { inputId: se, resolvedName: ce, handleChange: le, handleBlur: ue, resolvedValue: V, errorContent: de, helperContent: fe, mergedRef: pe } = nt({
		forwardedRef: F,
		field: m,
		meta: h,
		form: g,
		innerRef: _,
		id: w,
		name: T,
		value: E,
		defaultValue: D,
		explicitError: te,
		helperText: i,
		onChange: ae,
		onBlur: oe
	}), me = G((e) => {
		L(e);
	}, []), he = G((e) => Array.isArray(e) ? e.join(",") : e, []), { onChange: ge, onBlur: _e, normalizedValidation: ve } = vt({
		value: V,
		required: x,
		validation: b,
		metaTouched: h?.touched,
		submitCount: g?.submitCount,
		resolvedName: ce,
		setFieldError: g?.setFieldError,
		handleChange: le,
		handleBlur: ue,
		setManagedError: me,
		getValueFromChangeEvent: (e) => e.currentTarget.value,
		normalizeValue: he
	}), ye = V !== void 0, xe = q(() => ye ? sE(V) : R, [
		R,
		ye,
		V
	]), Se = q(() => aE(xe, e), [e, xe]), Ce = q(() => new Set(Se), [Se]), we = q(() => {
		let t = /* @__PURE__ */ new Map();
		return e.forEach((e) => {
			t.set(e.value, e);
		}), t;
	}, [e]), Te = q(() => Se.map((e) => {
		let t = we.get(e);
		return {
			value: e,
			label: t?.label ?? e,
			disabled: t?.disabled === !0
		};
	}), [we, Se]), et = Ts(B), tt = q(() => Ss(e, (e) => [
		e.label,
		e.value,
		e.description
	]), [e]), rt = q(() => {
		if (!et) return e;
		let t = ys(tt, et);
		if (!M) return t;
		let n = B.trim(), r = e.some((e) => e.value.toLowerCase() === et || fs(e.label).trim().toLowerCase() === et), i = xe.some((e) => e.toLowerCase() === et);
		return !n || r || i ? t : [...t, {
			value: n,
			label: N(n)
		}];
	}, [
		M,
		N,
		et,
		e,
		tt,
		B,
		xe
	]), it = q(() => e.filter((e) => !e.disabled).map((e) => e.value), [e]), at = q(() => rt.filter((e) => !e.disabled).map((e) => e.value), [rt]), ot = at, ct = ds(rt, at, e.length >= 200), lt = J(null), ut = J(null), ft = G((e) => {
		lt.current = e, pe(e);
	}, [pe]), pt = G((e) => {
		ut.current = e;
	}, []), mt = G((e) => {
		ft(e instanceof HTMLDivElement ? e : null);
	}, [ft]), gt = se, _t = `${gt}-listbox`, yt = `${gt}-label`, bt = G(() => {
		re(!1), ie("");
	}, []), xt = G(() => {
		k || re(!0);
	}, [k]), St = !P && !!de, { dataTheme: Ct } = Ee({
		variant: t,
		hasError: St
	}), wt = G((t) => {
		let n = aE(sE(t), e);
		ye || ne(n), ge(uE(ce, n));
	}, [
		ye,
		e,
		ce,
		ge
	]), Tt = G((e) => {
		if (!e) return;
		let t = we.get(e);
		t?.disabled || (Ce.has(e) ? wt(Se.filter((t) => t !== e)) : (wt([...Se, e]), M && !t && ie("")));
	}, [
		M,
		wt,
		we,
		Ce,
		Se
	]), Et = G(() => {
		if (Se.length === 0) return;
		let e = Se.slice(0, -1);
		wt(e);
	}, [wt, Se]), en = G(() => {
		ot.length !== 0 && wt(function(e, t) {
			return Array.from(/* @__PURE__ */ new Set([...e, ...t]));
		}(Se, ot));
	}, [
		wt,
		ot,
		Se
	]), tn = G(() => {
		wt([]);
	}, [wt]), nn = (e) => {
		k || e.nativeEvent.isComposing || ([
			"Enter",
			" ",
			"ArrowDown",
			"ArrowUp"
		].includes(e.key) && (e.preventDefault(), xt()), e.key === "Backspace" && !z && Se.length > 0 && (e.preventDefault(), Et()));
	}, rn = (e) => {
		if (!_s(e) && (e.key === "Backspace" && B.length === 0 && Et(), e.key === "Enter" && !e.currentTarget.getAttribute("aria-activedescendant"))) {
			e.preventDefault(), e.preventBaseUIHandler();
			let t = rt.find((e) => !e.disabled);
			t && Tt(t.value);
		}
	}, an = (e) => {
		let t = e.relatedTarget;
		t instanceof Node && ut.current?.contains(t) || t instanceof Element && t.closest(`[data-dropdown-menu-owner="${gt}"]`) || (bt(), _e(lE(ce)));
	}, on = n ?? ce ?? "", sn = st(on), { hideLabel: un } = dt(), dn = r ?? un ?? !1, fn = !dn && (typeof n != "string" || n.length !== 0), pn = S === "compact", mn = z && !k, hn = cn({
		hideLabel: !0,
		isCompact: pn,
		withLabelDefaultClassName: oE.control.spacing,
		hiddenLabelDefaultClassName: oE.control.hiddenSpacing,
		withLabelCompactClassName: oE.control.compactSpacing,
		hiddenLabelCompactClassName: oE.control.compactHiddenSpacing
	}), gn = rc(St, u), _n = ps({
		compact: pn,
		disabled: k,
		invalid: St,
		open: mn,
		className: l
	}), yn = U(oE.control.base, Te.length ? "absolute inset-0 z-10 h-full" : hn, k ? oE.control.disabled : oE.control.interactive, St ? ln : void 0), bn = U(oE.chips.container, "pointer-events-none relative z-20 py-1"), xn = U(pn ? "[--_pc-input-message-size:12px] [--_pc-input-message-line-height:16px]" : void 0, d), Sn = dn && typeof on == "string" && on.length > 0 ? on : void 0, Cn = ve?.required?.value ?? x, wn = (e) => {
		let t = e.target;
		t instanceof Node && ut.current?.contains(t) && !lt.current?.contains(t) && (k || (z ? bt() : (lt.current?.focus({ preventScroll: !0 }), xt())));
	}, Tn = U(oE.adornment.base, oE.adornment.trailing, k ? oE.adornment.disabled : void 0), En = fe !== void 0 || de !== void 0, er = !En && C !== !1;
	if (P) {
		let e = En ? /* @__PURE__ */ X(vn, {
			compact: pn,
			helper: fe,
			error: de,
			reserveSpace: !1
		}) : void 0, t = pn ? "h-5" : "h-6";
		return /* @__PURE__ */ Z(be, {
			baseClassName: oE.container,
			containerClassName: c,
			dataTheme: Ct,
			styles: oE.message,
			messageClassName: xn,
			helperClassName: f,
			errorClassName: p,
			helper: e,
			reserveSpace: er,
			children: [fn && /* @__PURE__ */ X("span", {
				"data-pc-ui": "",
				id: yt,
				className: gn,
				title: sn,
				children: on
			}), /* @__PURE__ */ Z("div", {
				"data-pc-ui": "",
				className: _n,
				"data-skeleton": "true",
				"data-slot": "multiselect-skeleton-shell",
				children: [/* @__PURE__ */ X("div", {
					"data-pc-ui": "",
					className: U(oE.control.base, pn ? "px-0" : void 0, hn),
					children: /* @__PURE__ */ Z("div", {
						"data-pc-ui": "",
						"data-theme": "neutral",
						className: bn,
						children: [/* @__PURE__ */ X(ht, { className: U(t, "w-20 rounded-full") }), /* @__PURE__ */ X(ht, { className: U(t, "w-16 rounded-full") })]
					})
				}), /* @__PURE__ */ X("div", {
					"data-pc-ui": "",
					className: Tn,
					children: /* @__PURE__ */ X(ht, { className: "h-4 w-4 rounded-full" })
				})]
			})]
		});
	}
	return /* @__PURE__ */ X(ws, {
		multiple: !0,
		modal: !1,
		open: mn,
		onOpenChange: (e, t) => {
			!e && t.reason === "item-press" ? t.cancel() : e ? xt() : bt();
		},
		value: Se,
		onValueChange: (e) => {
			let t = e.some((e) => !Ce.has(e) && !we.has(e));
			wt(e), M && t && ie("");
		},
		inputValue: B,
		onInputValueChange: (e, t) => {
			t.reason === "input-change" && ie(e);
		},
		items: it,
		filteredItems: at,
		virtualized: ct.enabled,
		onItemHighlighted: ct.onItemHighlighted,
		filter: null,
		autoHighlight: !0,
		disabled: k,
		children: /* @__PURE__ */ Z(be, {
			baseClassName: oE.container,
			containerClassName: c,
			belowFieldContent: a,
			belowFieldContentInheritsTheme: o,
			dataTheme: Ct,
			styles: oE.message,
			messageClassName: xn,
			helperClassName: f,
			errorClassName: p,
			messageId: `${se}-message`,
			error: de,
			helper: fe,
			reserveSpace: C !== !1,
			children: [fn && /* @__PURE__ */ X("span", {
				"data-pc-ui": "",
				id: yt,
				className: gn,
				title: sn,
				children: on
			}), /* @__PURE__ */ Z("div", {
				"data-pc-ui": "",
				ref: pt,
				className: _n,
				onBlurCapture: an,
				onClick: wn,
				"data-slot": "multiselect-shell",
				"data-disabled": k || void 0,
				children: [
					/* @__PURE__ */ Z("div", {
						"data-pc-ui": "",
						className: "flex min-w-0 flex-1 flex-wrap items-center gap-1",
						children: [Te.length > 0 && /* @__PURE__ */ X(bs, {
							className: bn,
							children: Te.map((e) => {
								let t = fs(e.label).trim() || e.value;
								return /* @__PURE__ */ X(ms, {
									disabled: k || e.disabled,
									removeLabel: `Remove ${t}`,
									children: t
								}, e.value);
							})
						}), /* @__PURE__ */ X(vs, {
							"data-pc-ui": "",
							render: /* @__PURE__ */ X("div", { "data-pc-ui": "" }),
							nativeButton: !1,
							id: gt,
							ref: mt,
							role: "combobox",
							tabIndex: k ? -1 : 0,
							"aria-controls": `${_t}-dialog`,
							"aria-expanded": mn,
							"aria-haspopup": "dialog",
							"aria-describedby": de || fe ? `${se}-message` : void 0,
							"aria-invalid": de ? !0 : void 0,
							"aria-disabled": k ? !0 : void 0,
							"aria-label": Sn,
							"aria-labelledby": fn ? yt : void 0,
							"aria-required": Cn ? !0 : void 0,
							className: yn,
							onKeyDown: nn,
							"data-name": ce,
							children: Te.length === 0 && /* @__PURE__ */ X("span", {
								"data-pc-ui": "",
								"data-slot": "multiselect-placeholder",
								className: oE.chips.placeholder,
								children: O
							})
						})]
					}),
					/* @__PURE__ */ X("div", {
						"data-pc-ui": "",
						className: Tn,
						children: /* @__PURE__ */ X(nc, { open: mn })
					}),
					/* @__PURE__ */ X(hs, {
						id: `${_t}-dialog`,
						open: mn,
						onClose: bt,
						labelledBy: fn ? yt : void 0,
						ariaLabel: Sn,
						ownerId: gt,
						anchorRef: ut,
						dialog: !0,
						children: /* @__PURE__ */ Z("div", {
							"data-pc-ui": "",
							className: oE.dropdown.content,
							children: [
								/* @__PURE__ */ X(xs, {
									query: B,
									onKeyDown: rn,
									placeholder: ee,
									ariaLabel: "Search options"
								}),
								/* @__PURE__ */ Z(Es, { children: [/* @__PURE__ */ X(Cs, {
									onClick: en,
									disabled: ot.length === 0,
									label: et ? "Select all matching" : "Select all"
								}), /* @__PURE__ */ X(Cs, {
									onClick: tn,
									disabled: Se.length === 0,
									label: "Deselect all"
								})] }),
								/* @__PURE__ */ X(gs, {
									id: _t,
									"aria-labelledby": fn ? yt : void 0,
									"aria-label": Sn,
									"aria-multiselectable": "true",
									className: oE.dropdown.list,
									options: rt,
									selected: (e) => Ce.has(e),
									empty: e.length === 0 ? A : j,
									choiceWindow: ct
								})
							]
						})
					})
				]
			})]
		})
	});
});
dE.displayName = "MultiSelect", lt(dE);
// ../ui/src/lib/SearchSelect.tsx
var fE = {
	container: `${xt.container} w-full min-w-0`,
	inner: dn,
	control: {
		base: [
			"peer flex w-full min-w-0 flex-1 items-center overflow-hidden bg-transparent px-0 outline-0",
			fn.typography,
			ft,
			"cursor-pointer text-left"
		].join(" "),
		inputBase: an,
		spacing: fn.spacing.select,
		hiddenSpacing: fn.spacing.hiddenSelect,
		compactSpacing: fn.spacing.selectCompact,
		compactHiddenSpacing: fn.spacing.hiddenSelectCompact,
		disabled: "cursor-not-allowed pointer-events-none text-[var(--pc-color-input-disabled-foreground,var(--pc-color-foreground-muted))] opacity-70"
	},
	adornment: {
		base: pn.base,
		trailing: Ct,
		disabled: "text-[var(--pc-color-input-disabled-foreground,var(--pc-color-foreground-muted))]"
	},
	dropdown: {
		menu: "overflow-y-hidden",
		content: "flex min-h-0 flex-col",
		list: "min-h-0 overflow-y-auto overscroll-y-contain scroll-fade-y py-1",
		optionRow: "group relative px-1 py-0.5 first:pt-1 last:pb-1",
		optionButton: "flex min-w-0 w-full items-center justify-between gap-3 rounded-[var(--pc-radius-xl)] px-3 py-2 text-left text-sm transition-colors hover:[background:var(--pc-color-dropdown-item-background-hover)] active:[background:var(--pc-color-dropdown-item-background-active)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--pc-color-border)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--pc-resolved-theme-surface)] disabled:cursor-not-allowed disabled:opacity-60",
		optionLabelWrap: "min-w-0 flex-1",
		optionLabel: "block truncate text-sm text-[var(--pc-resolved-theme-foreground)]",
		optionDescription: "mt-0.5 block text-xs text-[var(--pc-color-foreground-muted)]",
		optionSelectedIcon: "shrink-0 text-[var(--pc-resolved-theme-foreground)]",
		empty: "px-3 py-3 text-sm text-[var(--pc-color-foreground-muted)]",
		footer: "shrink-0 border-t border-[var(--pc-color-border-weakest)] p-1",
		footerAction: "justify-start rounded-[var(--pc-radius-xl)]"
	},
	message: {
		error: Tt.error,
		helper: Tt.helper
	}
}, pE = (e) => e?.trim() ?? "", mE = ml(function({ options: e, value: t, onChange: n, onOpenChange: r, variant: i, label: a, hideLabel: o = !1, helperText: s, error: c, containerClassName: l, className: u, labelClassName: d, messageClassName: f, helperClassName: p, errorClassName: m, required: h = !1, density: g = "default", reserveMessageSpace: _ = !0, id: v, "aria-labelledby": y, "aria-describedby": b, "aria-invalid": x, name: S, placeholder: C = "Select a value", disabled: w = !1, emptyMessage: T = "No values are available.", noMatchesMessage: E = "No values match your search.", footerAction: D }, O) {
	let ee = bl(), k = v ?? ee, A = `${k}-label`, j = y ?? (a ? A : void 0), M = `${k}-listbox`, N = J(null), P = J(null), F = J(!1), I = J(""), [L, te] = Y(!1), [R, ne] = Y(""), [z, re] = Y(!1), B = pE(t), ie = Ts(z ? R : ""), ae = q(() => Ss(e, (e) => [
		e.value,
		e.searchText,
		e.label,
		e.description
	]), [e]), oe = q(() => ie ? ys(ae, ie) : e, [
		ie,
		e,
		ae
	]), se = q(() => e.some((e) => e.value.trim().toLowerCase() === ie), [ie, e]), ce = R.trim(), le = ce.length > 0 && !se, ue = q(() => e.filter((e) => !e.disabled).map((e) => e.value), [e]), V = q(() => le ? [...oe, {
		value: ce,
		label: `Use "${ce}"`
	}] : oe, [
		oe,
		le,
		ce
	]), de = q(() => V.filter((e) => !e.disabled).map((e) => e.value), [V]), fe = ds(V, de, e.length >= 200), pe = !!c || x === !0 || x === "true", { dataTheme: me } = Ee({
		variant: i,
		hasError: pe
	}), he = G((e) => {
		N.current = e, typeof O == "function" ? O(e) : O && (O.current = e);
	}, [O]), ge = G((e) => {
		P.current = e;
	}, []), _e = G((e) => {
		F.current !== e && (F.current = e, te(e), r?.(e));
	}, [r]), ve = G(() => {
		F.current || (I.current = B), _e(!0);
	}, [B, _e]), ye = G(() => {
		_e(!1), ne(""), re(!1);
	}, [_e]), xe = G((e) => {
		ne(e), re(!1), n?.(e), ye();
	}, [ye, n]), Se = G((e) => {
		_s(e) || e.key !== "Enter" || le && ce && !e.currentTarget.getAttribute("aria-activedescendant") && (e.preventDefault(), xe(ce));
	}, [
		le,
		xe,
		ce
	]), Ce = G(() => {
		D && !D.disabled && (ye(), D.onSelect());
	}, [ye, D]), we = g === "compact", Te = cn({
		hideLabel: !0,
		isCompact: we,
		withLabelDefaultClassName: fE.control.spacing,
		hiddenLabelDefaultClassName: fE.control.hiddenSpacing,
		withLabelCompactClassName: fE.control.compactSpacing,
		hiddenLabelCompactClassName: fE.control.compactHiddenSpacing
	}), et = rc(pe, d), tt = ps({
		compact: we,
		disabled: w,
		invalid: pe,
		open: L,
		className: u
	}), nt = U(fE.control.inputBase, Te, w ? fE.control.disabled : void 0), rt = U(fE.adornment.base, fE.adornment.trailing, w ? fE.adornment.disabled : void 0), it = ie ? E : T, at = !o && a ? /* @__PURE__ */ X("span", {
		"data-pc-ui": "",
		id: A,
		className: et,
		title: st(a),
		children: a
	}) : null, ot = /* @__PURE__ */ X("span", {
		"data-pc-ui": "",
		"data-slot": "search-select-chevron",
		className: "inline-flex",
		children: /* @__PURE__ */ X(nc, {
			open: L,
			spinOnGroupFocus: !0
		})
	});
	return /* @__PURE__ */ Z(ws, {
		inline: !0,
		modal: !1,
		open: L,
		onOpenChange: (e) => {
			e ? ve() : ye();
		},
		value: B || null,
		onValueChange: (e) => {
			xe(e ?? "");
		},
		inputValue: z ? R : B,
		onInputValueChange: (e, t) => {
			t.reason === "input-change" && (re(!0), ne(e), n?.(e));
		},
		items: ue,
		filteredItems: de,
		virtualized: fe.enabled,
		onItemHighlighted: fe.onItemHighlighted,
		filter: null,
		autoHighlight: !0,
		disabled: w,
		children: [/* @__PURE__ */ Z(be, {
			baseClassName: fE.container,
			containerClassName: l,
			styles: fE.message,
			messageId: `${k}-message`,
			error: c,
			helper: s,
			messageClassName: f,
			helperClassName: p,
			errorClassName: m,
			reserveSpace: _,
			dataTheme: me,
			children: [
				o && a ? /* @__PURE__ */ X("span", {
					"data-pc-ui": "",
					id: A,
					className: "sr-only",
					children: a
				}) : null,
				!o && at,
				/* @__PURE__ */ X(on, { children: /* @__PURE__ */ Z("label", {
					"data-pc-ui": "",
					htmlFor: k,
					className: tt,
					ref: ge,
					"data-slot": "search-select-shell",
					"data-disabled": w || void 0,
					children: [
						/* @__PURE__ */ X("div", {
							"data-pc-ui": "",
							className: fE.inner,
							children: /* @__PURE__ */ X(tc, {
								"data-pc-ui": "",
								ref: he,
								id: k,
								name: S,
								type: "text",
								autoComplete: "off",
								role: "combobox",
								"aria-expanded": L,
								"aria-controls": M,
								"aria-haspopup": "listbox",
								"aria-labelledby": j,
								"aria-describedby": [b, c || s ? `${k}-message` : void 0].filter(Boolean).join(" ") || void 0,
								"aria-invalid": pe ? !0 : void 0,
								"aria-required": h,
								className: nt,
								disabled: w,
								value: L && z ? R : B,
								placeholder: C,
								onFocus: () => {
									ve();
								},
								onClick: () => {
									ve();
								},
								onKeyDown: Se
							})
						}),
						L && z && R && /* @__PURE__ */ X(xn, {
							label: typeof a == "string" && a ? `Clear search in ${a}` : "Clear search",
							onClear: () => {
								re(!1), ne(""), n?.(I.current), N.current?.focus({ preventScroll: !0 });
							}
						}),
						/* @__PURE__ */ X("span", {
							"data-pc-ui": "",
							className: rt,
							children: ot
						})
					]
				}) })
			]
		}), /* @__PURE__ */ X(hs, {
			anchorRef: P,
			open: L,
			onClose: ye,
			labelledBy: a ? A : void 0,
			children: /* @__PURE__ */ Z("div", {
				"data-pc-ui": "",
				className: fE.dropdown.content,
				children: [/* @__PURE__ */ X(gs, {
					id: M,
					"aria-labelledby": a ? A : void 0,
					className: fE.dropdown.list,
					options: V,
					selected: (e) => e === B,
					empty: it,
					choiceWindow: fe
				}), D && /* @__PURE__ */ X("div", {
					"data-pc-ui": "",
					"data-slot": "search-select-footer",
					className: fE.dropdown.footer,
					children: /* @__PURE__ */ X(eo, {
						type: "button",
						variant: "neutral",
						appearance: "ghost",
						size: "sm",
						fullWidth: !0,
						className: fE.dropdown.footerAction,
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
lt(mE), at(mE);
var hE = ml(function({ allowCustomValue: e, ...t }, n) {
	if (e) return /* @__PURE__ */ X(mE, {
		...t,
		ref: n
	});
	let { options: r, value: i = "", onChange: a, footerAction: o, placeholder: s = "Select value", searchPlaceholder: c = "Search", ...l } = t, u = r.some((e) => e.value === i);
	return /* @__PURE__ */ Z(ec, {
		...l,
		value: i,
		buttonRef: (e) => {
			rt(n, e);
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
		children: [!u && /* @__PURE__ */ X("option", {
			"data-pc-ui": "",
			value: i,
			hidden: !0,
			disabled: !0,
			children: i || s
		}), r.map((e) => /* @__PURE__ */ X("option", {
			"data-pc-ui": "",
			value: e.value,
			disabled: e.disabled,
			children: fs(e.label)
		}, e.value))]
	});
});
hE.displayName = "SearchSelect", lt(hE), at(hE);
// ../ui/src/lib/Checkbox.tsx
var gE = (e, t) => [e, t].filter(Boolean).join(" ") || void 0, _E = {
	container: `${xt.container} min-w-0`,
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
			ut,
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
			tt,
			"peer-focus-visible:not-peer-checked:border-[var(--pc-color-input-invalid-border,var(--pc-palette-input-invalid-border))]",
			"border-[var(--pc-color-input-invalid-border,var(--pc-palette-input-invalid-border,var(--pc-color-input-checkbox-border,var(--pc-color-destructive-ink))))]",
			"peer-hover:not-peer-checked:border-[var(--pc-color-input-invalid-border,var(--pc-palette-input-invalid-border,var(--pc-color-input-checkbox-border,var(--pc-color-destructive-ink))))]"
		].join(" ")
	},
	check: "pointer-events-none inline-flex h-3.5 w-3.5 items-center justify-center text-[var(--pc-color-input-checkbox-icon,var(--pc-color-input-background,var(--pc-palette-input-background,var(--pc-resolved-theme-surface))))] opacity-0",
	checkIcon: "h-3.5 w-3.5",
	dash: "pointer-events-none h-0.5 w-2 rounded-full [background:var(--pc-color-input-checkbox-icon,var(--pc-color-input-background,var(--pc-palette-input-background,var(--pc-resolved-theme-surface))))]",
	textWrap: "min-w-0 flex-1",
	labelText: `block ${sn} text-[var(--pc-color-input-label-foreground,var(--pc-resolved-theme-foreground))]`,
	labelTextInvalid: Te,
	required: "ml-1 text-[var(--pc-color-input-error-foreground,var(--pc-internal-cashier-field-error-fallback,var(--pc-resolved-theme-foreground)))]",
	message: {
		error: Tt.error,
		helper: Tt.helper
	}
}, vE = /* @__PURE__ */ new Set([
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
]), yE = (e) => e ? Object.fromEntries(Object.entries(e).filter(([e]) => !vE.has(e))) : {}, bE = ml(function({ variant: e, label: t, hideLabel: n = !1, helperText: r, belowFieldContent: i, belowFieldContentInheritsTheme: a = !0, error: o, containerClassName: s, className: c, inputClassName: l, controlClassName: u, controlStyle: d, labelClassName: f, messageClassName: p, helperClassName: m, errorClassName: h, reserveMessageSpace: g = !1, indeterminate: _ = !1, innerRef: v, id: y, disabled: b, required: x, "aria-describedby": S, "aria-invalid": C, ...w }, T) {
	let E = bl(), D = y ?? E, O = `${D}-message`, ee = J(null), k = !!o || C === !0 || C === "true", A = !!(o || r || g), { dataTheme: j } = Ee({
		variant: e,
		hasError: k
	}), M = G((e) => {
		ee.current = e, rt(T, e), rt(v, e);
	}, [T, v]);
	yl(() => {
		ee.current && (ee.current.indeterminate = _);
	}, [_]);
	let N = C ?? (k ? !0 : void 0), P = gE(S, A ? O : void 0), F = !!t && !n, I = yE(w);
	return /* @__PURE__ */ X(be, {
		baseClassName: _E.container,
		containerClassName: s,
		belowFieldContent: i,
		belowFieldContentInheritsTheme: a,
		dataTheme: j,
		styles: _E.message,
		error: o,
		helper: r,
		messageClassName: p,
		helperClassName: m,
		errorClassName: h,
		reserveSpace: g,
		messageId: O,
		children: /* @__PURE__ */ Z("label", {
			"data-pc-ui": "",
			htmlFor: D,
			className: U(_E.row, b ? _E.rowDisabled : _E.rowEnabled, c),
			children: [
				/* @__PURE__ */ X("input", {
					"data-pc-ui": "",
					...I,
					ref: M,
					id: D,
					type: "checkbox",
					disabled: b,
					required: x,
					"aria-invalid": N,
					"aria-describedby": P,
					className: U(_E.input, l)
				}),
				/* @__PURE__ */ X("span", {
					"data-pc-ui": "",
					"aria-hidden": "true",
					"data-testid": "checkbox-control",
					"data-slot": "checkbox-control",
					className: U(_E.control.base, k ? _E.control.invalid : void 0, u),
					style: d,
					children: _ ? /* @__PURE__ */ X("span", {
						"data-pc-ui": "",
						className: _E.dash,
						"data-slot": "checkbox-indeterminate"
					}) : /* @__PURE__ */ X("span", {
						"data-pc-ui": "",
						className: _E.check,
						"data-slot": "checkbox-check",
						children: /* @__PURE__ */ X(lo, {
							className: _E.checkIcon,
							strokeWidth: 2
						})
					})
				}),
				t ? /* @__PURE__ */ X("span", {
					"data-pc-ui": "",
					className: U(_E.textWrap, n ? "sr-only" : void 0),
					children: /* @__PURE__ */ Z("span", {
						"data-pc-ui": "",
						className: U(_E.labelText, k ? _E.labelTextInvalid : void 0, F ? void 0 : "sr-only", f),
						children: [t, x && F ? /* @__PURE__ */ X("span", {
							"data-pc-ui": "",
							"aria-hidden": "true",
							className: _E.required,
							children: "*"
						}) : null]
					})
				}) : null
			]
		})
	});
});
bE.displayName = "Checkbox", lt(bE);
// ../../node_modules/@base-ui/utils/getDefaultFormSubmitter.mjs
function xE(e) {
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
var SE = "data-checked", CE = "data-unchecked";
// ../../node_modules/@base-ui/react/checkbox/utils/getCheckboxStateAttributesMapping.mjs
function wE(e) {
	return {
		checked(t) {
			return e.indeterminate ? {} : t ? { [SE]: "" } : { [CE]: "" };
		},
		...hn
	};
}
// ../../node_modules/@base-ui/react/checkbox-group/CheckboxGroupContext.mjs
var TE = /*#__PURE__*/ W.createContext(void 0);
process.env.NODE_ENV !== "production" && (TE.displayName = "CheckboxGroupContext");
// ../../node_modules/@base-ui/react/checkbox/root/CheckboxRootContext.mjs
var EE = /*#__PURE__*/ W.createContext(void 0);
process.env.NODE_ENV !== "production" && (EE.displayName = "CheckboxRootContext");
function eD() {
	let e = W.useContext(EE);
	if (e === void 0) throw Error(process.env.NODE_ENV === "production" ? vo(14) : "Base UI: CheckboxRootContext is missing. Checkbox parts must be placed within <Checkbox.Root>.");
	return e;
}
// ../../node_modules/@base-ui/react/checkbox/root/CheckboxRoot.mjs
var tD = "data-parent", nD = /*#__PURE__*/ W.forwardRef(function(e, t) {
	let { checked: n, className: r, defaultChecked: i = !1, "aria-labelledby": a, disabled: o = !1, form: s, id: c, indeterminate: l = !1, inputRef: u, name: d, onCheckedChange: f, parent: p = !1, readOnly: m = !1, render: h, required: g = !1, uncheckedValue: _, value: v, nativeButton: y = !1, style: b, ...x } = e, { clearErrors: S } = wt(), { disabled: C, name: w, setDirty: T, setFilled: E, setFocused: D, setTouched: O, state: ee, validationMode: k, validityData: A, validation: j } = rn(), M = mr(), { labelId: N, registerControlId: P, getDescriptionProps: F } = mn(), I = W.useContext(TE), L = I?.allValues === void 0 ? void 0 : I.parent, te = L !== void 0, R = C || M.disabled || I?.disabled || o, ne = w ?? d, z = v ?? ne, re = aa(), B = I?.registerControlId !== P, ie = un({
		id: c || void 0,
		enabled: B
	}), ae = y ? ie : re, oe = {};
	te && (p ? oe = L.getParentProps() : z !== void 0 && (oe = L.getChildProps(z)));
	let { checked: se = n, indeterminate: ce = l, onCheckedChange: le, ...ue } = oe, V = I?.value, de = W.useRef(null), { getButtonProps: fe, buttonRef: pe } = mi({
		disabled: R,
		native: y
	}), me = I?.validation ?? j, [he, ge] = bn({
		controlled: z !== void 0 && V !== void 0 && !p ? V.includes(z) : se,
		default: i,
		name: "Checkbox",
		state: "checked"
	}), _e = te ? !!se : he, ve = te && ce || l;
	Et(de, re, he, void 0, !I && !R, d);
	let ye = L?.registerChildId, be = W.useRef(null), xe = me.registerInput, Se = I ? z : void 0, Ce = W.useCallback((e) => xe(e, {
		controlRef: de,
		value: Se
	}), [xe, Se]), we = Ci(u, be, p ? void 0 : Ce), Te = pr(a, N, be, !y, ie);
	fo(() => {
		be.current && (be.current.indeterminate = ve), I || E(he);
	}, [
		he,
		ve,
		I,
		E
	]), yt(he, () => {
		I || (S(ne), T(he !== A.initialValue), me.change(he));
	});
	let Ee = ui({
		checked: he,
		disabled: R,
		form: s,
		name: p ? void 0 : ne,
		id: y ? void 0 : ie,
		required: g,
		ref: we,
		style: ne ? ta : ha,
		tabIndex: -1,
		type: "checkbox",
		"aria-hidden": !0,
		onChange(e) {
			if (e.nativeEvent.defaultPrevented) return;
			if (m) {
				e.preventDefault();
				return;
			}
			let t = e.currentTarget.checked, n = ma(so, e.nativeEvent);
			if (f?.(t, n), !n.isCanceled && (le?.(t, n), !n.isCanceled && (ge(t), z !== void 0 && I !== void 0 && !p && !te))) {
				let e = t ? [...I.value, z] : I.value.filter((e) => e !== z);
				I.setValue(e, n);
			}
		},
		onClick(e) {
			e.stopPropagation();
		},
		onFocus() {
			de.current?.focus();
		}
	}, v === void 0 ? Ti : { value: (I ? he && v : v) || "" }, F, (e) => me.getValidationProps(R, e));
	W.useEffect(() => {
		if (!L || z === void 0) return;
		let e = L.disabledStatesRef.current;
		return e.set(z, R), () => {
			e.delete(z);
		};
	}, [
		L,
		R,
		z
	]);
	let et = W.useMemo(() => ({
		...ee,
		checked: _e,
		disabled: R,
		readOnly: m,
		required: g,
		indeterminate: ve
	}), [
		ee,
		_e,
		R,
		m,
		g,
		ve
	]), tt = wE(et), nt = li("span", e, {
		state: et,
		ref: [
			pe,
			de,
			t
		],
		props: [
			{
				id: ae,
				role: "checkbox",
				"aria-checked": ve ? "mixed" : _e,
				"aria-readonly": m || void 0,
				"aria-required": g || void 0,
				"aria-labelledby": Te,
				[tD]: p ? "" : void 0,
				onFocus() {
					R || D(!0);
				},
				onBlur() {
					let e = be.current;
					e && (O(!0), D(!1), k === "onBlur" && me.commit(I ? V : e.checked));
				},
				onKeyDown(e) {
					if (e.key !== "Enter" || (e.preventBaseUIHandler(), e.defaultPrevented)) return;
					let t = be.current?.form ?? null, n = e.currentTarget, r = e.nativeEvent, i = e.preventDefault, a = r.preventDefault, o = !1;
					e.preventDefault = () => {
						o = !0, i.call(e);
					}, r.preventDefault = () => {
						o = !0, a.call(r);
					}, a.call(r), xi(n).queueMicrotask(() => {
						e.preventDefault = i, r.preventDefault = a, o || xE(t)?.click();
					});
				},
				onClick(e) {
					if (m || R) return;
					e.preventDefault();
					let t = be.current;
					t && Ei(t, e);
				}
			},
			x,
			ue,
			fe,
			F,
			(e) => me.getValidationProps(R, e)
		],
		stateAttributesMapping: tt
	}), rt = nt.props.id;
	return fo(() => {
		if (ye && !p && z !== void 0 && rt !== void 0) return ye(z, rt);
	}, [
		ye,
		p,
		z,
		rt
	]), /*#__PURE__*/ Z(EE.Provider, {
		value: et,
		children: [
			nt,
			!he && !I && ne && !p && _ !== void 0 && /*#__PURE__*/ X("input", {
				type: "hidden",
				form: s,
				name: ne,
				value: _,
				disabled: R
			}),
			/*#__PURE__*/ X("input", {
				...Ee,
				suppressHydrationWarning: !0
			})
		]
	});
});
process.env.NODE_ENV !== "production" && (nD.displayName = "CheckboxRoot");
// ../../node_modules/@base-ui/react/checkbox/indicator/CheckboxIndicator.mjs
var rD = /*#__PURE__*/ W.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, keepMounted: a = !1, ...o } = e, s = eD(), c = s.checked || s.indeterminate, { mounted: l, transitionStatus: u, setMounted: d } = vi(c), f = W.useRef(null), p = {
		...s,
		transitionStatus: u
	};
	oa({
		batch: !0,
		enabled: !c,
		open: c,
		ref: f,
		onComplete() {
			c || d(!1);
		}
	});
	let m = {
		...wE(s),
		...bi
	}, h = a || l, g = li("span", e, {
		ref: [t, f],
		state: p,
		stateAttributesMapping: m,
		props: o
	});
	return h ? g : null;
});
process.env.NODE_ENV !== "production" && (rD.displayName = "CheckboxIndicator"), ml(function({ className: e, indeterminate: t, ...n }, r) {
	return /* @__PURE__ */ X(nD, {
		...n,
		ref: r,
		"data-pc-ui": "",
		"data-slot": "checkbox",
		indeterminate: t,
		className: (t) => U("peer relative flex shrink-0 items-center justify-center border outline-none transition-shadow", "size-[var(--pc-size-checkbox,1rem)] rounded-[var(--pc-radius-checkbox,calc(5px*var(--pc-radius-factor,1)))]", "bg-[var(--pc-color-input-checkbox-background,transparent)] border-[var(--pc-color-input-checkbox-border,var(--pc-color-border))]", "data-checked:bg-[var(--pc-color-input-checkbox-background-checked,var(--pc-resolved-theme-action-background))] data-checked:border-[var(--pc-color-input-checkbox-background-checked,var(--pc-resolved-theme-action-background))]", "data-indeterminate:bg-[var(--pc-color-input-checkbox-background-checked,var(--pc-resolved-theme-action-background))] data-indeterminate:border-[var(--pc-color-input-checkbox-background-checked,var(--pc-resolved-theme-action-background))]", "text-[var(--pc-color-input-checkbox-icon,var(--pc-resolved-theme-action-foreground))]", "focus-visible:border-[var(--pc-color-input-focus-border,var(--pc-palette-input-focus-border,var(--pc-color-border)))] focus-visible:ring-[length:var(--pc-size-input-focus-ring,3px)] focus-visible:ring-[var(--pc-color-input-focus-ring)]", "aria-invalid:border-[var(--pc-color-input-invalid-border,var(--pc-palette-input-invalid-border,var(--pc-color-destructive-ink)))] aria-invalid:ring-[length:var(--pc-size-input-focus-ring,3px)] aria-invalid:ring-[var(--pc-color-input-invalid-focus-ring)] aria-invalid:data-checked:border-[var(--pc-color-input-checkbox-background-checked,var(--pc-resolved-theme-action-background))] aria-invalid:data-indeterminate:border-[var(--pc-color-input-checkbox-background-checked,var(--pc-resolved-theme-action-background))]", "after:absolute after:-inset-x-3 after:-inset-y-2 data-disabled:cursor-not-allowed data-disabled:opacity-50", "forced-colors:focus-visible:outline-solid forced-colors:focus-visible:outline-2 forced-colors:focus-visible:outline-[CanvasText]", Cc("field"), typeof e == "function" ? e(t) : e),
		children: /* @__PURE__ */ X(rD, {
			"data-pc-ui": "",
			"data-slot": "checkbox-indicator",
			className: "grid place-content-center text-current transition-none [&>svg]:size-3.5",
			children: t ? /* @__PURE__ */ X(xa, { strokeWidth: fa }) : /* @__PURE__ */ X(lo, {})
		})
	});
});
// ../ui/src/lib/RadioGroup.tsx
var iD = (e, t) => [e, t].filter(Boolean).join(" ") || void 0, aD = {
	container: `${xt.container} min-w-0`,
	groupLabel: `${gn} ${bt}`,
	groupLabelInvalid: Te,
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
		ut,
		"peer-focus-visible:border-[var(--pc-color-input-focus-border,var(--pc-palette-input-focus-border))]",
		"peer-checked:border-[var(--pc-color-input-checkbox-background-checked,var(--pc-color-input-foreground,var(--pc-resolved-theme-action-background)))]",
		"peer-checked:[background:var(--pc-color-input-checkbox-background-checked,var(--pc-color-input-foreground,var(--pc-resolved-theme-action-background)))]",
		"peer-checked:[&_[data-slot=radio-indicator]]:opacity-100",
		"peer-disabled:[background:var(--pc-color-input-disabled-background,var(--pc-color-input-checkbox-background,transparent))]",
		"peer-checked:peer-disabled:[background:var(--pc-color-input-disabled-background,var(--pc-color-input-checkbox-background-checked,var(--pc-resolved-theme-action-background)))]"
	].join(" "),
	controlInvalid: [
		tt,
		"peer-focus-visible:border-[var(--pc-color-input-invalid-border,var(--pc-palette-input-invalid-border))]",
		"peer-checked:border-[var(--pc-color-input-invalid-border,var(--pc-palette-input-invalid-border,var(--pc-color-destructive-ink)))]",
		"border-[var(--pc-color-input-invalid-border,var(--pc-palette-input-invalid-border,var(--pc-color-input-border,var(--pc-color-destructive-ink))))]"
	].join(" "),
	dot: "pc-radio-indicator rounded-full bg-[var(--pc-color-input-checkbox-icon,var(--pc-resolved-theme-action-foreground))] opacity-0",
	textWrap: "min-w-0 flex-1",
	optionLabel: `block ${sn} text-[var(--pc-color-input-foreground,var(--pc-resolved-theme-foreground))]`,
	optionDescription: U(Tt.helper, "mt-0.5 [--_pc-input-message-size:12px] [--_pc-input-message-line-height:16px]"),
	message: {
		error: Tt.error,
		helper: Tt.helper
	}
}, oD = /* @__PURE__ */ new Set([
	"controlClassName",
	"description",
	"descriptionClassName",
	"invalid",
	"label",
	"labelClassName"
]), sD = (e) => e ? Object.fromEntries(Object.entries(e).filter(([e]) => !oD.has(e))) : {}, cD = ml(function({ label: e, description: t, className: n, controlClassName: r, labelClassName: i, descriptionClassName: a, disabled: o, invalid: s = !1, id: c, ...l }, u) {
	let d = sD(l);
	return /* @__PURE__ */ Z("label", {
		"data-pc-ui": "",
		htmlFor: c,
		className: U(aD.option, o ? aD.optionDisabled : void 0, n),
		children: [
			/* @__PURE__ */ X("input", {
				"data-pc-ui": "",
				...d,
				ref: u,
				id: c,
				type: "radio",
				disabled: o,
				className: aD.input
			}),
			/* @__PURE__ */ X("span", {
				"data-pc-ui": "",
				"aria-hidden": "true",
				"data-testid": `radio-control-${String(d.value)}`,
				"data-slot": "radio-control",
				className: U(aD.control, s ? aD.controlInvalid : void 0, r),
				children: /* @__PURE__ */ X("span", {
					"data-pc-ui": "",
					"data-slot": "radio-indicator",
					className: aD.dot
				})
			}),
			/* @__PURE__ */ Z("span", {
				"data-pc-ui": "",
				className: aD.textWrap,
				children: [/* @__PURE__ */ X("span", {
					"data-pc-ui": "",
					className: U(aD.optionLabel, i),
					children: e
				}), t ? /* @__PURE__ */ X("span", {
					"data-pc-ui": "",
					className: U(aD.optionDescription, a),
					children: t
				}) : null]
			})
		]
	});
});
cD.displayName = "Radio", lt(function({ appearance: e = "list", "aria-labelledby": t, "aria-describedby": n, options: r, name: i, value: a, defaultValue: o, onChange: s, variant: c, label: l, helperText: u, error: d, containerClassName: f, className: p, optionClassName: m, labelClassName: h, messageClassName: g, helperClassName: _, errorClassName: v, required: y, disabled: b, reserveMessageSpace: x = !1, id: S }) {
	let C = bl(), w = S ?? C, T = `${w}-label`, E = `${w}-message`, D = !!d, O = !!(d || u || x), { dataTheme: ee } = Ee({
		variant: c,
		hasError: D
	});
	return /* @__PURE__ */ Z(be, {
		baseClassName: aD.container,
		containerClassName: f,
		dataTheme: ee,
		styles: aD.message,
		error: d,
		helper: u,
		messageClassName: g,
		helperClassName: _,
		errorClassName: v,
		reserveSpace: x,
		messageId: E,
		children: [l ? /* @__PURE__ */ X("span", {
			"data-pc-ui": "",
			id: T,
			className: U(aD.groupLabel, D ? aD.groupLabelInvalid : void 0, h),
			children: l
		}) : null, /* @__PURE__ */ X("div", {
			"data-pc-ui": "",
			id: w,
			role: "radiogroup",
			"aria-labelledby": iD(t, l ? T : void 0),
			"aria-describedby": iD(n, O ? E : void 0),
			"aria-invalid": D ? !0 : void 0,
			"aria-required": y ? !0 : void 0,
			className: U(aD.optionList, e === "card" && aD.cardList, p),
			children: r.map((t) => {
				let n = `${w}-${t.value}`, r = b || t.disabled;
				return /* @__PURE__ */ X(cD, {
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
					"aria-describedby": iD(void 0, O ? E : void 0),
					onChange: s,
					className: U(e === "card" && aD.cardOption, m)
				}, t.value);
			})
		})]
	});
}), gl(() => import("./CashierThemePreviewRenderer-DCBgYD3t.js")), gl(async () => ({ default: (await import("./CashierThemePreviewRenderer-DCBgYD3t.js")).CashierAmountPanel })), gl(async () => ({ default: (await import("./CashierThemePreviewRenderer-DCBgYD3t.js")).CashierListGridItemPanel })), gl(async () => ({ default: (await import("./CashierThemePreviewRenderer-DCBgYD3t.js")).CashierPaymentSummaryPanel })), gl(async () => ({ default: (await import("./CashierThemePreviewRenderer-DCBgYD3t.js")).CashierStatusHeader })), H("[--_pc-workspace-content-inset-default:var(--pc-resolved-space-inset,0.75rem)] @md:[--_pc-workspace-content-inset-default:var(--pc-resolved-space-inset-spacious,1rem)]", "p-[var(--pc-space-workspace-padding,var(--_pc-workspace-content-inset-default))]"), ml(function({ size: e = "md", selected: t = !1, variant: n, appearance: r = "ghost", chrome: i = !0, className: a, type: o = "button", ...s }, c) {
	let { variant: l, appearance: u } = pi(n, r);
	return /* @__PURE__ */ X(hw, {
		ref: c,
		size: e === "md" ? "default" : e,
		isActive: t,
		type: o,
		"data-theme": po(l),
		className: U(u === "ghost" ? "" : io(u), Ea(i), t ? "transition-none" : "", a),
		"data-selected": t ? "true" : void 0,
		...s
	});
}), H("[--spacing:4px]"), H("rounded-[var(--pc-radius-panel,var(--pc-radius-3xl))]", "border border-[var(--pc-color-panel-border,var(--pc-color-border-weaker))]", "[--_pc-form-section-inset:var(--pc-resolved-space-inset-spacious,1rem)]", "p-[var(--_pc-form-section-inset)]"), H("[container-type:inline-size] [container-name:preference-panel_field-group]", "flex w-full flex-col");
var lD = H("relative flex w-full min-w-0 flex-col", "@xl/preference-panel:flex-row @xl/preference-panel:gap-x-[var(--pc-resolved-space-inline-gap-spacious,0.75rem)]");
H(lD, "gap-y-[var(--pc-resolved-space-stack-gap,0.75rem)] p-[var(--pc-resolved-space-inset-spacious,1rem)]"), H(lD, "gap-y-[var(--pc-resolved-space-stack-gap-compact,0.5rem)] px-0.5 py-0.5 -mx-0.5"), H("text-sm leading-5 text-[var(--pc-color-foreground-muted)]", "sr-only @xl/preference-panel:not-sr-only"), H("text-sm leading-5 text-[var(--pc-color-destructive-ink)]", "sr-only @xl/preference-panel:not-sr-only"), H("flex min-w-0 justify-between gap-3"), H("absolute right-3 top-3.5 flex shrink-0 items-center", "@xl/preference-panel:static"), fl("outlined"), fl("rows"), fl(!1);
// ../ui/src/lib/StatusTag.tsx
var uD = {
	neutral: "neutral",
	success: "success",
	warning: "warning",
	danger: "danger",
	info: "info",
	unknown: "unknown",
	processing: "neutral"
}, dD = {
	neutral: "Status",
	success: "Success",
	warning: "Warning",
	danger: "Error",
	info: "Information",
	unknown: "Unknown",
	processing: "Processing"
}, fD = (e) => {
	if (typeof e == "string" || typeof e == "number") return String(e);
	if (Array.isArray(e)) {
		let t = e.map((e) => fD(e)).filter((e) => e !== null).join("");
		return t.length > 0 ? t : null;
	}
	return hl(e) ? fD(e.props.children) : null;
}, pD = (e, t) => {
	let n = fD(e)?.trim();
	if (n) return `${t}: ${n}`;
	if (typeof e == "string" || typeof e == "number") return `${t}: ${String(e)}`;
}, mD = ({ tone: e }) => e === "success" ? /* @__PURE__ */ X(lo, {}) : e === "danger" ? /* @__PURE__ */ X(_t, {}) : e === "warning" || e === "info" ? /* @__PURE__ */ X("svg", {
	"data-pc-ui": "",
	viewBox: "0 0 24 24",
	fill: "currentColor",
	children: /* @__PURE__ */ X("path", {
		"data-pc-ui": "",
		d: e === "warning" ? "M11 4h2v11h-2zm0 14h2v2h-2z" : "M11 4h2v2h-2zm0 5h2v11h-2z"
	})
}) : e === "unknown" ? /* @__PURE__ */ X(pa, {}) : e === "processing" ? /* @__PURE__ */ X(wi, {
	className: "h-full w-full",
	size: "fill"
}) : /* @__PURE__ */ X(wS, {});
function hD({ tone: e, children: t, className: n, inheritColour: r = !1 }) {
	return /* @__PURE__ */ X("span", {
		"aria-hidden": "true",
		"data-pc-ui": "",
		"data-slot": "status-tag-marker",
		"data-status": e,
		"data-semantic-tone": uD[e],
		className: U("inline-flex size-3.5 shrink-0 items-center justify-center [&>svg]:size-full", r ? "text-current" : "text-[var(--pc-resolved-semantic-ink,var(--pc-resolved-context-foreground))]", n),
		children: t ?? /* @__PURE__ */ X(mD, { tone: e })
	});
}
function gD({ tone: e = "neutral", label: t, statusLabel: n = dD[e], size: r = "md", showMarker: i = !0, appearance: a = "solid", className: o, leadingIcon: s }) {
	return /* @__PURE__ */ Z(Sn, {
		"aria-label": pD(t, n),
		className: H("max-w-full gap-1.5 break-words [overflow-wrap:anywhere] leading-none", "text-[var(--pc-resolved-semantic-ink,var(--pc-resolved-theme-foreground))]", a === "outline" && "[background:transparent] border-[var(--pc-resolved-context-border,var(--pc-color-border))]", o),
		"data-slot": "status-tag",
		"data-status": e,
		"data-appearance": a,
		"data-semantic-tone": a === "outline" ? uD[e] : void 0,
		theme: a === "outline" ? "neutral" : uD[e],
		size: r,
		children: [i ? /* @__PURE__ */ X(hD, {
			tone: e,
			inheritColour: !0,
			children: s
		}) : null, /* @__PURE__ */ X("span", {
			"data-pc-ui": "",
			"data-slot": "status-tag-label",
			children: t
		})]
	});
}
// ../ui/src/lib/useActionConfirmation.tsx
var _D = (e) => typeof e == "object" && !!e, vD = (e) => {
	for (let t of [
		"message",
		"error",
		"statusText",
		"title",
		"detail"
	]) {
		let n = e[t], r = g(n);
		if (r) return r;
	}
	let t = e.error;
	if (t && typeof t == "object" && typeof t.message == "string") {
		let e = g(t.message);
		if (e) return e;
	}
	if ("body" in e) {
		let t = e.body, n = g(t);
		if (n) return n;
		if (_D(t)) {
			let e = vD(t);
			if (e) return e;
		}
	}
	return null;
}, yD = (e) => {
	if (typeof e == "string") return g(e);
	if (e instanceof Error) return g(e.message);
	if (_D(e)) {
		let t = vD(e);
		if (t) return t;
	}
	return null;
};
function bD(e = {}) {
	let [t, n] = Y(null), [r, i] = Y(null), [a, o] = Y(!1), [s, c] = Y(!1), l = bl(), u = J(null), d = J(!1), f = J(0), p = J(!1), m = e.presentation ?? "modal", h = e.drawer, _ = e.modal, v = e.renderActions, y = m === "drawer", b = G(() => {
		f.current += 1, p.current = !1, d.current = !1, o(!1), i(null), c(!1);
	}, []), x = G(() => {
		p.current || b();
	}, [b]), S = G((e) => {
		!e && !d.current && n(null);
	}, []);
	yl(() => () => {
		f.current += 1;
	}, []);
	let C = G(async () => {
		if (!t || p.current) return;
		let e = f.current;
		p.current = !0, o(!0), i(null);
		try {
			if (await t.onConfirm(), f.current !== e) return;
			b();
		} catch (n) {
			if (f.current !== e) return;
			let r = t.errorMessage || yD(n) || "Unable to complete action.";
			i(r), o(!1);
		} finally {
			f.current === e && (p.current = !1);
		}
	}, [b, t]), w = G((e) => {
		p.current || (f.current += 1, p.current = !1, d.current = !0, n(e), i(null), o(!1), c(!0));
	}, []), T = q(() => {
		if (!t) return null;
		let e = g(t.confirmLabel) ?? "Confirm", n = t.confirmVariant ?? "neutral", i = (y ? h?.showCloseButton : _?.showCloseButton) ?? !1, o = g(t.cancelLabel) ?? (y ? h?.closeButtonLabel : null) ?? "Cancel", c = t.initialFocus === "cancel" && !i ? u : void 0, d = /* @__PURE__ */ Z("div", {
			"data-pc-ui": "",
			className: "flex flex-col gap-4",
			children: [/* @__PURE__ */ X("div", {
				"data-pc-ui": "",
				id: l,
				className: "text-sm text-[var(--pc-color-foreground-muted)]",
				children: t.description
			}), r ? /* @__PURE__ */ X("p", {
				"data-pc-ui": "",
				role: "alert",
				className: "text-sm text-[var(--pc-color-destructive-ink)]",
				children: r
			}) : null]
		}), f = v, p = /* @__PURE__ */ Z(wl, { children: [!i && /* @__PURE__ */ X(eo, {
			ref: u,
			variant: "neutral",
			appearance: "outline",
			disabled: a,
			onClick: x,
			label: o
		}), f ? /* @__PURE__ */ X(f, {
			confirmLabel: e,
			confirmVariant: n,
			isSubmitting: a,
			onConfirm: () => {
				C();
			}
		}) : /* @__PURE__ */ X("div", {
			"data-pc-ui": "",
			className: "flex justify-end gap-2",
			children: /* @__PURE__ */ X(eo, {
				type: "button",
				variant: n,
				loading: a,
				onClick: () => {
					C();
				},
				label: e
			})
		})] }), m = h?.actionsPlacement ?? "footer", b = /* @__PURE__ */ Z("div", {
			"data-pc-ui": "",
			className: "flex flex-col gap-4",
			children: [d, y && m === "content" ? p : null]
		});
		if (y) {
			let e;
			return m === "footer" && (e = h?.renderFooter ? h.renderFooter(p) : p), /* @__PURE__ */ X(wr, {
				isOpen: s,
				onClose: x,
				onOpenChangeComplete: S,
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
				children: /* @__PURE__ */ X("div", {
					"data-pc-ui": "",
					className: "px-5 pb-5 pt-2",
					children: b
				})
			});
		}
		return /* @__PURE__ */ X(si, {
			isOpen: s,
			onClose: x,
			onOpenChangeComplete: S,
			title: t.title,
			description: t.description,
			notification: t.notification,
			size: _?.size,
			variant: _?.variant,
			portalContainer: _?.portalContainer,
			closeButtonLabel: _?.closeButtonLabel,
			showCloseButton: i,
			initialFocusRef: c,
			closeOnOverlayClick: _?.closeOnOverlayClick ?? !1,
			closeOnEscape: _?.closeOnEscape,
			footer: p,
			children: r ? /* @__PURE__ */ X("p", {
				"data-pc-ui": "",
				role: "alert",
				className: "text-sm text-[var(--pc-color-destructive-ink)]",
				children: r
			}) : null
		});
	}, [
		l,
		r,
		x,
		S,
		C,
		a,
		t,
		v,
		s,
		h,
		y,
		_
	]);
	return {
		openActionConfirmation: w,
		actionConfirmationModal: /* @__PURE__ */ X(_r, {
			descriptionId: l,
			busy: a,
			onOwnerInvalidated: b,
			children: T
		}),
		isActionConfirmationOpen: s,
		closeActionConfirmation: b
	};
}
// ../../node_modules/@base-ui/react/toast/provider/ToastProviderContext.mjs
var xD = /*#__PURE__*/ W.createContext(void 0);
process.env.NODE_ENV !== "production" && (xD.displayName = "ToastContext");
function SD() {
	let e = W.useContext(xD);
	if (!e) throw Error(process.env.NODE_ENV === "production" ? vo(73) : "Base UI: useToastManager must be used within <Toast.Provider>.");
	return e;
}
// ../../node_modules/@base-ui/utils/generateId.mjs
var CD = 0;
function wD(e) {
	return CD += 1, `${e}-${Math.random().toString(36).slice(2, 6)}-${CD}`;
}
// ../../node_modules/@base-ui/react/toast/utils/resolvePromiseOptions.mjs
function TD(e, t) {
	if (typeof e == "string") return { description: e };
	if (typeof e == "function") {
		let n = e(t);
		return typeof n == "string" ? { description: n } : n;
	}
	return e;
}
// ../../node_modules/@base-ui/react/toast/store.mjs
function ED(e) {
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
function eO(e, t) {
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
var tO = {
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
}, nO = class extends wa {
	timers = /* @__PURE__ */ new Map();
	areTimersPaused = !1;
	constructor(e) {
		super({
			...e,
			toastMetadata: ED(e.toasts)
		}, {}, tO);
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
			let e = eO(this.state.toasts, t);
			r.toasts = e, r.toastMetadata = ED(e);
		}
		this.update(r);
	}
	disposeEffect = () => () => {
		this.timers.forEach((e) => {
			e.timeout?.clear();
		}), this.timers.clear();
	};
	removeToast(e, t = !1) {
		let n = tO.toastIndex(this.state, e);
		if (n === -1) return;
		let r = this.state.toasts[n];
		t || r?.onRemove?.();
		let i = [...this.state.toasts];
		i.splice(n, 1), this.setToasts(i);
	}
	addToast = (e) => {
		let { timeout: t, limit: n } = this.state, r = e.id || wD("toast");
		if (e.id) {
			let t = tO.toast(this.state, e.id);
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
		this.setToasts(eO(a, n));
		let o = i.timeout ?? t;
		return i.type !== "loading" && o > 0 && this.scheduleTimer(r, o, () => this.closeToast(r)), tO.expandedOrOutOfFocus(this.state) && this.pauseTimers(), r;
	};
	updateToast = (e, t) => {
		let n = tO.toast(this.state, e);
		n && n.transitionStatus !== "ending" && this.updateToastInternal(e, typeof t == "function" ? t(n) : t, !1, !0);
	};
	updateToastInternal = (e, t, n = !1, r = !1) => {
		let { timeout: i, toasts: a } = this.state, o = tO.toast(this.state, e);
		if (!o || o.transitionStatus === "ending") return;
		let s = {
			...o,
			...t,
			...r && { updateKey: o.updateKey + 1 }
		};
		this.setToasts(a.map((t) => t.id === e ? s : t));
		let c = s.timeout ?? i, l = o.timeout ?? i, u = Object.hasOwn(t, "timeout"), d = s.transitionStatus !== "ending" && s.type !== "loading" && c > 0, f = this.timers.has(e), p = l !== c, m = o.type === "loading";
		!d && f ? this.clearTimer(e) : d && (!f || p || u || m || n) && (this.clearTimer(e), this.scheduleTimer(e, c, () => this.closeToast(e)), tO.expandedOrOutOfFocus(this.state) && this.pauseTimers());
	};
	closeToast = (e) => {
		let t = e === void 0, { limit: n, toasts: r } = this.state, i;
		if (t) i = r, this.clearTimers();
		else {
			let t = tO.toast(this.state, e);
			if (!t) return;
			i = [t], this.clearTimer(e);
		}
		let a = eO(r.map((n) => t || n.id === e ? {
			...n,
			transitionStatus: "ending",
			height: 0
		} : n), n);
		this.setToasts(a, !a.some((e) => e.transitionStatus !== "ending")), i.forEach((e) => {
			e.transitionStatus !== "ending" && e.onClose?.();
		}), this.handleFocusManagement(e);
	};
	promiseToast = (e, t) => {
		let n = TD(t.loading), r = this.addToast({
			...n,
			type: "loading"
		}), i = e.then((e) => {
			let n = TD(t.success, e);
			return this.updateToast(r, {
				...n,
				type: "success",
				timeout: n.timeout
			}), e;
		}).catch((e) => {
			let n = TD(t.error, e);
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
			e.remaining = e.remaining > 0 ? e.remaining : e.delay, e.timeout ??= yi.create(), e.timeout.start(e.remaining, () => {
				this.handleTimerFired(t), e.callback();
			}), e.start = Date.now();
		}));
	}
	restoreFocusToPrevElement() {
		this.state.prevFocusElement?.focus({ preventScroll: !0 });
	}
	handleDocumentPointerDown = (e) => {
		if (e.pointerType !== "touch") return;
		let t = mo(e);
		va(this.state.viewport, t) || (this.resumeTimers(), this.update({
			hovering: !1,
			focused: !1
		}));
	};
	scheduleTimer(e, t, n) {
		let r = Date.now(), i = tO.expandedOrOutOfFocus(this.state) ? void 0 : yi.create();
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
			toastMetadata: ED(e)
		};
		t && (n.hovering = !1, n.focused = !1), this.update(n);
	}
	handleFocusManagement(e) {
		let t = _o(ro(this.state.viewport));
		if (!this.state.viewport || !va(this.state.viewport, t) || !to(t)) return;
		if (e === void 0) {
			this.restoreFocusToPrevElement();
			return;
		}
		let n = tO.toasts(this.state), r = tO.toastIndex(this.state, e), i = (e, t) => {
			for (let r = e; r >= 0 && r < n.length; r += t) if (n[r].transitionStatus !== "ending") return n[r];
			return null;
		}, a = i(r + 1, 1) ?? i(r - 1, -1);
		a ? a.ref?.current?.focus() : this.restoreFocusToPrevElement();
	}
}, rO = function(e) {
	let { children: t, timeout: n = 5e3, limit: r = 3, toastManager: i } = e, a = ra(() => new nO({
		timeout: n,
		limit: r,
		viewport: null,
		toasts: [],
		hovering: !1,
		focused: !1,
		isWindowFocused: !0,
		prevFocusElement: null
	})).current;
	return Si(a.disposeEffect), W.useEffect(function() {
		if (i) return i[" subscribe"](({ action: e, options: t }) => {
			let n = t.id;
			e === "promise" && t.promise ? a.promiseToast(t.promise, t) : e === "update" && n ? a.updateToast(n, t.updates) : e === "close" ? a.closeToast(n) : a.addToast(t);
		});
	}, [a, i]), /*#__PURE__*/ Z(xD.Provider, {
		value: a,
		children: [/*#__PURE__*/ X(iO, {
			store: a,
			timeout: n,
			limit: r
		}), t]
	});
};
process.env.NODE_ENV !== "production" && (rO.displayName = "ToastProvider");
function iO(e) {
	let { store: t, timeout: n, limit: r } = e;
	return fo(() => {
		t.syncProviderProps(n, r);
	}, [
		t,
		n,
		r
	]), null;
}
// ../../node_modules/@base-ui/react/toast/root/ToastRootContext.mjs
var aO = /*#__PURE__*/ W.createContext(void 0);
process.env.NODE_ENV !== "production" && (aO.displayName = "ToastRootContext");
function oO() {
	let e = W.useContext(aO);
	if (!e) throw Error(process.env.NODE_ENV === "production" ? vo(66) : "Base UI: ToastRootContext is missing. Toast parts must be used within <Toast.Root>.");
	return e;
}
// ../../node_modules/@base-ui/react/toast/root/ToastRootCssVars.mjs
var sO = "--toast-index", cO = "--toast-offset-y", lO = "--toast-height", uO = "--toast-swipe-movement-x", dO = "--toast-swipe-movement-y", fO = "data-swipe-direction", pO = {
	...bi,
	swipeDirection(e) {
		return e ? { [fO]: e } : null;
	}
}, mO = 40, hO = 10, gO = .5, _O = 1, vO = `${la},${ea}`, yO = /*#__PURE__*/ W.forwardRef(function(e, t) {
	let { toast: n, render: r, className: i, swipeDirection: a = ["down", "right"], style: o, ...s } = e, c = n.positionerProps?.anchor !== void 0, l = [];
	c || (l = Array.isArray(a) ? a : [a]);
	let u = l.length > 0, d = SD(), [f, p] = W.useState(void 0), [m, h] = W.useState(!1), [g, _] = W.useState(!1), [v, y] = W.useState({
		x: 0,
		y: 0
	}), [b, x] = W.useState({
		x: 0,
		y: 0,
		scale: 1
	}), [S, C] = W.useState(), [w, T] = W.useState(), [E, D] = W.useState(null), O = W.useRef(null), ee = W.useRef(void 0), k = W.useRef({
		x: 0,
		y: 0
	}), A = W.useRef({
		x: 0,
		y: 0,
		scale: 1
	}), j = W.useRef(void 0), M = W.useRef(0), N = W.useRef(!1), P = W.useRef({
		x: 0,
		y: 0
	}), F = W.useRef(!1), I = W.useRef({
		x: 0,
		y: 0
	}), L = W.useRef(null), te = W.useRef(null), R = d.useState("toastIndex", n.id), ne = d.useState("toastVisibleIndex", n.id), z = d.useState("toastOffsetY", n.id), re = d.useState("focused"), B = d.useState("expanded");
	oa({
		open: n.transitionStatus !== "ending",
		ref: O,
		onComplete() {
			n.transitionStatus === "ending" && d.removeToast(n.id);
		}
	});
	let ie = ca((e = !1) => {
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
		e ? Tl.flushSync(a) : a();
	});
	fo(() => {
		let e = ee.current;
		(n.transitionStatus === "starting" || e !== n.id) && (e !== void 0 && (p(void 0), x({
			x: 0,
			y: 0,
			scale: 1
		}), ae({
			x: 0,
			y: 0
		})), ee.current = n.id, ie());
	}, [
		ie,
		n.id,
		n.transitionStatus
	]);
	function ae(e) {
		I.current = e, y(e);
	}
	fo(() => () => {
		te.current?.abort();
	}, []);
	function oe(e, t) {
		let n = (e) => e > 0 ? e ** gO : -(Math.abs(e) ** gO), r = e > 0 && !l.includes("right") || e < 0 && !l.includes("left"), i = t > 0 && !l.includes("down") || t < 0 && !l.includes("up");
		return {
			x: r ? n(e) : e,
			y: i ? n(t) : t
		};
	}
	let se = ca((e) => {
		if (e.pointerId !== L.current) return;
		L.current = null, te.current?.abort(), te.current = null, h(!1), _(!1), D(null);
		let t = A.current;
		if (e.type === "pointercancel" || N.current) {
			ae({
				x: t.x,
				y: t.y
			}), p(void 0);
			return;
		}
		let r = I.current, i = r.x - t.x, a = r.y - t.y, o;
		for (let e of l) if (or(e, i, a) > mO) {
			o = e;
			break;
		}
		o ? (p(o), d.closeToast(n.id)) : (ae({
			x: t.x,
			y: t.y
		}), p(void 0));
	});
	W.useEffect(() => {
		let e = O.current;
		if (u && e) return hi(e, "touchmove", function(t) {
			L.current !== null && va(e, mo(t)) && t.preventDefault();
		}, { passive: !1 });
	}, [u]);
	let ce = n.priority === "high", le = {
		role: ce ? "alertdialog" : "dialog",
		tabIndex: 0,
		"aria-modal": !1,
		"aria-labelledby": S,
		"aria-describedby": w,
		"aria-hidden": ce && !re ? !0 : void 0,
		onPointerDown: u ? function(e) {
			if (e.button !== 0 || (e.pointerType === "touch" && d.pauseTimers(), mo(e.nativeEvent)?.closest(`button,a,input,textarea,[role="button"],${vO}`))) return;
			N.current = !1, j.current = void 0, M.current = 0, L.current = e.pointerId, k.current = {
				x: e.clientX,
				y: e.clientY
			}, P.current = k.current;
			let t = e.currentTarget, n = oi(t);
			A.current = n, x(n), ae({
				x: n.x,
				y: n.y
			}), d.set("hovering", !0), h(!0), _(!1), D(null), F.current = !0, te.current?.abort();
			let r = new AbortController();
			te.current = r;
			let i = ro(t);
			i.addEventListener("pointerup", se, { signal: r.signal }), i.addEventListener("pointercancel", se, { signal: r.signal }), t.setPointerCapture?.(e.pointerId);
		} : void 0,
		onPointerMove: u ? function(e) {
			if (e.pointerId !== L.current) return;
			e.preventDefault(), F.current &&= (k.current = {
				x: e.clientX,
				y: e.clientY
			}, !1);
			let { clientY: t, clientX: n, movementX: r, movementY: i } = e;
			(i < 0 && t > P.current.y || i > 0 && t < P.current.y) && (P.current = {
				x: P.current.x,
				y: t
			}), (r < 0 && n > P.current.x || r > 0 && n < P.current.x) && (P.current = {
				x: n,
				y: P.current.y
			});
			let a = n - k.current.x, o = t - k.current.y, s = t - P.current.y, c = n - P.current.x, u = E, d;
			if (!g && Math.sqrt(a * a + o * o) >= _O) {
				_(!0);
				let e = l.includes("left") || l.includes("right"), t = l.includes("up") || l.includes("down");
				e && t && (u = Math.abs(a) > Math.abs(o) ? "horizontal" : "vertical", D(u));
			}
			if (!j.current) u === "vertical" ? o > 0 ? d = "down" : o < 0 && (d = "up") : u === "horizontal" ? a > 0 ? d = "right" : a < 0 && (d = "left") : d = Math.abs(a) >= Math.abs(o) ? a > 0 ? "right" : "left" : o > 0 ? "down" : "up", d && l.includes(d) && (j.current = d, M.current = or(d, a, o), p(d));
			else {
				let e = j.current, t = or(e, c, s);
				t > mO ? (N.current = !1, p(e)) : !(l.includes("left") && l.includes("right")) && !(l.includes("up") && l.includes("down")) && M.current - t >= hO && (N.current = !0);
			}
			let f = oe(a, o), m = A.current.x, h = A.current.y, v = l.includes("left") || l.includes("right"), y = l.includes("up") || l.includes("down");
			u !== "vertical" && v && (m += f.x), u !== "horizontal" && y && (h += f.y), ae({
				x: m,
				y: h
			});
		} : void 0,
		onPointerUp: u ? se : void 0,
		onPointerCancel: u ? se : void 0,
		onKeyDown: function(e) {
			if (e.key === "Escape") {
				if (!O.current || !va(O.current, _o(ro(O.current)))) return;
				d.closeToast(n.id);
			}
		},
		inert: en(n.limited),
		style: {
			...function() {
				let e = v.x - b.x, t = v.y - b.y;
				return {
					transition: m ? "none" : void 0,
					transform: m ? `translateX(${v.x}px) translateY(${v.y}px) scale(${b.scale})` : void 0,
					[uO]: `${e}px`,
					[dO]: `${t}px`
				};
			}(),
			[sO]: n.transitionStatus === "ending" ? R : ne,
			[cO]: `${z}px`,
			[lO]: n.height ? `${n.height}px` : void 0
		}
	}, ue = W.useMemo(() => ({
		toast: n,
		setTitleId: C,
		setDescriptionId: T,
		recalculateHeight: ie,
		visibleIndex: ne,
		expanded: B
	}), [
		n,
		C,
		T,
		ie,
		ne,
		B
	]), V = {
		transitionStatus: n.transitionStatus,
		expanded: B,
		limited: n.limited || !1,
		type: n.type,
		swiping: m,
		swipeDirection: f
	}, de = li("div", e, {
		ref: [t, O],
		state: V,
		stateAttributesMapping: pO,
		props: [le, s]
	});
	return /*#__PURE__*/ X(aO.Provider, {
		value: ue,
		children: de
	});
});
process.env.NODE_ENV !== "production" && (yO.displayName = "ToastRoot");
// ../../node_modules/@base-ui/react/toast/content/ToastContent.mjs
var bO = /*#__PURE__*/ W.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, ...a } = e, { visibleIndex: o, expanded: s, recalculateHeight: c } = oO(), l = W.useRef(null);
	return fo(() => {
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
	}, [c]), li("div", e, {
		ref: [t, l],
		state: {
			expanded: s,
			behind: o > 0
		},
		props: a
	});
});
process.env.NODE_ENV !== "production" && (bO.displayName = "ToastContent");
// ../../node_modules/@base-ui/react/toast/utils/isRenderableNode.mjs
function xO(e) {
	return e == null || typeof e == "boolean" || e === "" ? !1 : !Array.isArray(e) || e.some(xO);
}
// ../../node_modules/@base-ui/react/toast/utils/useToastLabelPart.mjs
function SO(e, t, n) {
	let { toast: r, setTitleId: i, setDescriptionId: a } = oO(), o = n === "title" ? i : a, s = t ?? (n === "title" ? r.title : r.description);
	return {
		id: fi(e),
		children: s,
		type: r.type,
		setId: o
	};
}
function CO(e, t, n) {
	let r = /*#__PURE__*/ W.isValidElement(e) && xO(e.props.children);
	return fo(() => {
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
var wO = /*#__PURE__*/ W.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, id: a, children: o, ...s } = e, { id: c, children: l, type: u, setId: d } = SO(a, o, "description");
	return CO(li("p", e, {
		ref: t,
		state: { type: u },
		props: {
			...s,
			id: c,
			children: l
		}
	}), c, d);
});
process.env.NODE_ENV !== "production" && (wO.displayName = "ToastDescription");
// ../../node_modules/@base-ui/react/toast/title/ToastTitle.mjs
var TO = /*#__PURE__*/ W.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, id: a, children: o, ...s } = e, { id: c, children: l, type: u, setId: d } = SO(a, o, "title");
	return CO(li("h2", e, {
		ref: t,
		state: { type: u },
		props: {
			...s,
			id: c,
			children: l
		}
	}), c, d);
});
process.env.NODE_ENV !== "production" && (TO.displayName = "ToastTitle");
// ../ui/src/lib/toast/ToastProvider.tsx
var EO = 6e3, ek = () => typeof crypto < "u" && typeof crypto.randomUUID == "function" ? crypto.randomUUID() : Math.random().toString(36).slice(2), tk = fl(null), nk = fl(null);
function rk() {
	let e = K(nk);
	if (!e) throw Error("ToastViewport requires ToastProvider");
	return e;
}
function ik({ children: e }) {
	return /* @__PURE__ */ X(rO, {
		timeout: 0,
		limit: 1e400,
		children: /* @__PURE__ */ X(ak, { children: e })
	});
}
function ak({ children: e }) {
	let { toasts: t, add: n, close: r } = function() {
		let e = SD(), t = e.useState("toasts");
		return W.useMemo(() => ({
			toasts: t,
			add: e.addToast,
			close: e.closeToast,
			update: e.updateToast,
			promise: e.promiseToast
		}), [t, e]);
	}(), [i, a] = Y(/* @__PURE__ */ new Set()), [o, s] = Y(0), c = J(/* @__PURE__ */ new Map()), l = G(() => (s((e) => e + 1), () => {
		s((e) => e - 1);
	}), []), u = q(() => t.filter((e) => e.transitionStatus !== "ending" && e.data).flatMap((e) => e.data ? [{
		...e.data,
		isPaused: i.has(e.id)
	}] : []).reverse(), [t, i]), d = G((e, t) => {
		a((n) => {
			if (n.has(e) === t) return n;
			let r = new Set(n);
			return t ? r.add(e) : r.delete(e), r;
		});
	}, []), f = G((e) => {
		let t = c.current.get(e);
		t && (typeof window < "u" && t.timeoutId !== null && window.clearTimeout(t.timeoutId), c.current.delete(e));
	}, []), p = G((e) => {
		r(e), d(e, !1);
	}, [r, d]), m = G((e, t) => {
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
	}, [f, p]), h = G((e) => {
		f(e), p(e);
	}, [f, p]), _ = G((e) => {
		let t = g(e.id) ?? ek(), r = e.variant ?? "default", i = e.persistent ?? !1, a = EO;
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
	]), v = G((e) => {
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
	}, [d]), y = G((e) => {
		let t = c.current.get(e);
		t && t.timeoutId === null ? t.remaining <= 0 ? (c.current.delete(e), p(e)) : (typeof window > "u" || m(e, t.remaining), d(e, !1)) : d(e, !1);
	}, [
		p,
		d,
		m
	]), b = G(() => {
		typeof window < "u" && c.current.forEach((e, t) => {
			f(t);
		}), c.current.clear(), r(), a(/* @__PURE__ */ new Set());
	}, [f, r]), x = G((e) => {
		let t = c.current.get(e);
		if (!t) {
			let t = u.find((t) => t.id === e);
			return !t || t.category !== "transient" ? null : 0;
		}
		if (typeof window > "u" || t.timeoutId === null) return t.remaining;
		let n = Date.now() - t.startedAt;
		return Math.max(t.remaining - n, 0);
	}, [u]);
	yl(() => () => {
		typeof window < "u" && c.current.forEach((e, t) => {
			f(t);
		}), c.current.clear();
	}, [f]);
	let S = q(() => ({
		toasts: u,
		publish: _,
		dismiss: h,
		pause: v,
		resume: y,
		clear: b,
		getRemainingMs: x
	}), [
		b,
		h,
		x,
		v,
		_,
		y,
		u
	]), C = q(() => ({
		managedToasts: t,
		registerViewport: l
	}), [t, l]);
	return /* @__PURE__ */ X(tk.Provider, {
		value: S,
		children: /* @__PURE__ */ Z(nk.Provider, {
			value: C,
			children: [e, o === 0 && t.filter((e) => e.transitionStatus === "ending").map((e) => /* @__PURE__ */ X(yO, {
				toast: e,
				hidden: !0,
				"aria-hidden": !0,
				swipeDirection: []
			}, e.id))]
		})
	});
}
var ok = () => {
	let e = K(tk);
	if (!e) throw Error("useToastContext must be used within a ToastProvider");
	return e;
}, sk = (e) => e ? {
	id: e.id,
	variant: e.kind === "error" ? "danger" : e.kind,
	message: e.message,
	description: e.description
} : null;
// ../ui-foundation/src/lib/adopted/Toast.tsx
function ck({ className: e, ...t }) {
	return /* @__PURE__ */ X(yO, {
		"data-slot": "toast",
		className: U("pc-toast-motion group/toast pointer-events-auto relative w-full min-w-0 rounded-[var(--pc-radius-2xl)] border border-[var(--pc-color-border)] bg-[var(--pc-resolved-theme-supporting-background)] text-[var(--pc-resolved-theme-supporting-foreground)] shadow-lg outline-none focus-visible:ring-[3px] focus-visible:ring-[var(--pc-color-toast-focus-ring,var(--pc-color-ring,var(--pc-palette-focus-ring,LinkText)))]", e),
		...t
	});
}
function lk({ className: e, ...t }) {
	return /* @__PURE__ */ X(bO, {
		"data-slot": "toast-content",
		className: U("flex h-full min-w-0 items-center gap-3 p-4", e),
		...t
	});
}
function uk({ className: e, ...t }) {
	return /* @__PURE__ */ X(TO, {
		"data-slot": "toast-title",
		className: U("text-sm font-medium break-words", e),
		...t
	});
}
function dk({ className: e, ...t }) {
	return /* @__PURE__ */ X(wO, {
		"data-slot": "toast-description",
		className: U("text-sm text-[var(--pc-color-foreground-muted)] break-words", e),
		...t
	});
}
function fk({ variant: e }) {
	let t = {
		success: ao,
		warning: co,
		danger: ci,
		info: ho
	}[e];
	return t ? /* @__PURE__ */ X("span", {
		"data-pc-ui": "",
		"data-slot": "toast-icon",
		className: "shrink-0",
		children: /* @__PURE__ */ X(t, {
			strokeWidth: fa,
			"aria-hidden": "true",
			className: U("size-4", e === "danger" && "text-[var(--pc-color-destructive-ink)]")
		})
	}) : null;
}
// ../ui/src/lib/toast/ToastItem.tsx
function pk({ toast: e, managedToast: t, dismiss: n, pause: r, resume: i }) {
	let a = t.transitionStatus === "ending", o = J(!1), s = J(!1), c = e.category === "persistent", l = !!e.description, u = !!e.action;
	return /* @__PURE__ */ X("div", {
		"data-pc-ui": "",
		className: "pointer-events-auto w-full min-w-0",
		children: /* @__PURE__ */ X(ck, {
			toast: t,
			render: /* @__PURE__ */ X("div", {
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
			children: /* @__PURE__ */ Z(lk, { children: [
				/* @__PURE__ */ X(fk, { variant: e.variant }),
				/* @__PURE__ */ Z("div", {
					"data-pc-ui": "",
					className: "flex min-w-0 flex-1 flex-col gap-1",
					children: [
						/* @__PURE__ */ X(uk, {
							render: /* @__PURE__ */ X("p", { "data-pc-ui": "" }),
							children: e.message
						}),
						l && /* @__PURE__ */ X(dk, {
							render: /* @__PURE__ */ X("p", { "data-pc-ui": "" }),
							children: e.description
						}),
						u && /* @__PURE__ */ X("div", {
							"data-pc-ui": "",
							className: "mt-2 flex min-w-0 items-center",
							children: /* @__PURE__ */ X(eo, {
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
				/* @__PURE__ */ X(eo, {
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
					leadingIcon: /* @__PURE__ */ X(_t, {})
				})
			] })
		})
	});
}
// ../ui/src/lib/toast/layout.ts
var mk = {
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
}, hk = (e) => mk[e];
// ../ui/src/lib/toast/ToastViewport.tsx
function gk({ orientation: e = "se", portalContainer: t }) {
	let { toasts: n, dismiss: r, pause: i, resume: a } = ok(), { managedToasts: o, registerViewport: s } = rk(), c = na(), l = t ?? c;
	yl(s, [s]);
	let u = typeof document > "u" ? null : l ?? document.body, d = hk(e), f = H("pointer-events-none z-[2147483647] flex w-[min(24rem,calc(100%-3rem))] max-w-[calc(100%-3rem)] gap-3", l ? "absolute" : "fixed", d.anchorClassName, d.alignItemsClassName, d.stackDirectionClassName);
	return !u || o.length === 0 ? null : El(/* @__PURE__ */ X("div", {
		"data-pc-ui": "",
		className: f,
		"data-slot": "toast-viewport",
		children: [...o].reverse().map((e) => {
			let t = n.find((t) => t.id === e.id) ?? e.data;
			return t ? /* @__PURE__ */ X(pk, {
				toast: t,
				managedToast: e,
				dismiss: r,
				pause: i,
				resume: a
			}, t.id) : /* @__PURE__ */ X(yO, {
				toast: e,
				hidden: !0,
				"aria-hidden": !0,
				swipeDirection: []
			}, e.id);
		})
	}), u);
}
// ../ui/src/lib/toast/useToast.ts
var _k = {
	default: "default",
	neutral: "neutral",
	secondary: "secondary",
	primary: "primary",
	success: "success",
	error: "danger",
	warning: "warning",
	info: "info"
}, vk = (e, t, n) => ({
	id: n?.id,
	variant: e,
	message: t,
	description: n?.description,
	action: n?.action,
	persistent: n?.persistent ?? !1
}), yk = (e) => {
	let t = Object.keys(_k), n = {};
	return t.forEach((t) => {
		let r = _k[t];
		n[t] = (t, n) => e(vk(r, t, n));
	}), n;
}, bk = () => {
	let { publish: e, dismiss: t, pause: n, resume: r, clear: i, toasts: a } = ok();
	return {
		toast: q(() => ({
			push: (t) => e({
				...t,
				variant: t.variant ?? "default"
			}),
			...yk(e),
			fromStatus: (t, n) => {
				let r = sk(t);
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
function xk({ label: e, variant: t = "secondary", appearance: n = "solid", size: r = "md", fullWidth: i = !1, alignment: a = "centre", chrome: o = !0, render: s, leadingIcon: c, ...l }) {
	let { variant: u, appearance: d } = pi(t, n);
	return So({
		defaultTagName: "a",
		render: s,
		props: {
			...l,
			"data-pc-ui": "",
			"data-theme": po(u),
			"data-pc-appearance": d,
			className: U("pc-ui__button", ba, io(d), ga(r), "whitespace-normal break-words text-center leading-tight [overflow-wrap:anywhere]", i && "w-full", a === "start" && "justify-start text-start", a === "end" && "justify-end text-end", Ea(o)),
			children: /* @__PURE__ */ Z("span", {
				"data-pc-ui": "",
				className: Ta({
					loading: !1,
					alignment: a
				}),
				children: [c, e]
			})
		}
	});
}
// ../ui/src/lib/theme/useColourMode.ts
var Sk = () => typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-color-scheme: dark)").matches, Ck = () => !1;
function wk(e = "light") {
	let t = G((t) => {
		if (e !== "system" || typeof window > "u" || typeof window.matchMedia != "function") return () => void 0;
		let n = window.matchMedia("(prefers-color-scheme: dark)");
		return n.addEventListener("change", t), () => {
			n.removeEventListener("change", t);
		};
	}, [e]), n = Cl(t, Sk, Ck);
	return e === "system" ? n ? "dark" : "light" : e;
}
// ../ui/src/lib/useWorkspaceSectionReveal.ts
var Tk = "workspace-section-reveal";
function Ek(e, t, n) {
	yl(() => {
		let r = e.current;
		if (!r) return;
		let i = () => {
			t && n(!1);
		};
		r.addEventListener(Tk, i);
		let a = (e) => {
			i(), t && (e.preventDefault(), requestAnimationFrame(() => {
				(r.closest("form") ?? r).querySelector(":invalid")?.focus();
			}));
		};
		r.addEventListener("invalid", a, !0);
		let o = r.closest("form"), s = () => {
			requestAnimationFrame(() => {
				let e = r.querySelector("[aria-invalid=\"true\"], :invalid");
				e && (i(), o?.querySelector("[aria-invalid=\"true\"], :invalid") === e && requestAnimationFrame(() => {
					e.focus();
				}));
			});
		};
		return o?.addEventListener("submit", s), () => {
			r.removeEventListener(Tk, i), r.removeEventListener("invalid", a, !0), o?.removeEventListener("submit", s);
		};
	}, [
		n,
		t,
		e
	]);
}
ml(function({ title: e, description: t, actions: n, structuralActions: r, bodyHeader: i, notification: a, footer: o, size: s = "compact", headingLevel: c, mainHeaderComponent: l = vw, constrained: u = !1, contentFill: d = !1, contentScroll: f = "none", children: p, className: m, collapsible: h = !0, collapsed: g, defaultCollapsed: _ = !1, onCollapsedChange: v, bodyInset: y = "padded", insetSurface: b = "muted", insetLoadingLabel: x, frame: S = "flush", appearance: C = "solid", ...w }, T) {
	let E = _w(e), D = _w(t), O = _w(n), ee = _w(r), k = h && E, A = bl(), [j, M] = Y(_), N = k && (g ?? j), P = J(null), F = J(null), I = E || D || O || ee, L = k ? ow : S === "card" ? es : "div", te = k ? dw : "div", R = S === "card" ? ls : "div", ne = S === "card" ? ss : "div", z = c === 3 ? "h3" : "h2", re = S === "card" ? Co : z, B = c === 3 || c === void 0 && S === "flush" ? "compact" : "section", ie = S === "card" ? us : "div", ae = S === "card" ? Eo : "div", oe = G((e) => {
		M(e), v?.(e);
	}, [v]);
	Ek(P, N, oe);
	let se = k ? /* @__PURE__ */ X(cw, {
		type: "button",
		"data-pc-ui": "",
		className: "group flex w-full min-w-0 items-center gap-2 text-left outline-none focus-visible:ring-2 focus-visible:ring-[var(--pc-color-input-focus-border,var(--pc-resolved-theme-foreground))]",
		children: /* @__PURE__ */ X("span", {
			"data-pc-ui": "",
			className: "min-w-0 break-words",
			children: e
		})
	}) : e, ce = O && /* @__PURE__ */ X("div", {
		"data-pc-ui": "",
		"data-slot": "workspace-section-actions",
		hidden: N,
		className: H("relative z-10 max-w-full min-w-0 flex-wrap items-center justify-start gap-2", !N && "flex"),
		children: n
	}), le = (ee || k) && /* @__PURE__ */ Z("div", {
		"data-pc-ui": "",
		"data-slot": "workspace-section-controls",
		className: "relative z-10 flex shrink-0 items-center gap-2 self-start",
		children: [ee && r, k && /* @__PURE__ */ X(cw, {
			type: "button",
			"aria-describedby": A,
			"data-slot": "workspace-section-toggle",
			render: /* @__PURE__ */ X(eo, {
				label: N ? "Expand section" : "Collapse section",
				iconOnly: !0,
				showTooltip: !1,
				variant: "neutral",
				appearance: "outline",
				size: "sm",
				leadingIcon: /* @__PURE__ */ X(uo, {
					"data-pc-ui": "",
					size: 16,
					"aria-hidden": "true",
					focusable: "false",
					className: we({ isOpen: !N })
				})
			})
		})]
	}), ue = E && /* @__PURE__ */ X(re, {
		...S === "card" ? { as: z } : {},
		"data-pc-ui": "",
		id: A,
		"data-pc-heading": B,
		className: "m-0 min-w-0 [overflow-wrap:anywhere]",
		children: se
	}), V = D && (typeof t == "string" ? /* @__PURE__ */ X(ie, {
		"data-pc-ui": "",
		"data-pc-heading": "description",
		className: S === "flush" ? "mt-1" : void 0,
		children: t
	}) : /* @__PURE__ */ X("div", {
		"data-pc-ui": "",
		"data-slot": S === "card" ? "card-description" : void 0,
		"data-pc-heading": "description",
		className: S === "flush" ? "mt-1" : void 0,
		children: t
	})), de = (e) => {
		k && !F.current?.dragged && e.target instanceof Element && e.currentTarget.contains(e.target) && (e.target instanceof Element && e.target.closest("button, a, input, select, textarea, [contenteditable], [role=\"button\"], [data-slot=\"workspace-section-actions\"], [data-slot=\"workspace-section-controls\"]") || oe(!N));
	}, fe = /* @__PURE__ */ X(ne, {
		"data-pc-ui": "",
		"data-slot": "workspace-section-body",
		className: H(vr, d && "flex-1", f === "section" && "overflow-y-auto [overflow-x:clip] overscroll-y-contain scroll-fade-y", f === "external" && "flex flex-col overflow-hidden", {
			card: {
				flush: "min-w-0 px-0",
				padded: "pc-workspace-section-padded-body min-w-0"
			},
			flush: {
				flush: "min-w-0",
				padded: H("min-w-0 px-[var(--pc-resolved-space-inset-spacious,1rem)]", lr)
			}
		}[S][y]),
		children: p
	}), pe = /* @__PURE__ */ Z(wl, { children: [i && /* @__PURE__ */ X(ne, {
		"data-slot": "workspace-section-body-header",
		className: H("min-w-0 shrink-0", S === "flush" ? "px-[var(--pc-resolved-space-inset-spacious,1rem)] pb-[var(--pc-resolved-space-inset-spacious,1rem)]" : "px-(--pc-resolved-card-spacing) pt-(--pc-resolved-card-spacing)"),
		children: i
	}), S === "card" && f === "none" && !d ? fe : /* @__PURE__ */ X(hr, {
		className: d ? "min-h-0 flex-1" : void 0,
		scrollable: f === "section",
		children: fe
	})] }), me = H("pc-workspace-section-inset flex-1", sr), he = x ? /* @__PURE__ */ Z(wl, { children: [/* @__PURE__ */ X("span", {
		"data-pc-ui": "",
		role: "status",
		className: "sr-only",
		children: x
	}), /* @__PURE__ */ X(ht, {
		"data-slot": "workspace-section-inset",
		"data-inset-loading": "",
		className: me
	})] }) : /* @__PURE__ */ X("div", {
		"data-pc-ui": "",
		"data-slot": "workspace-section-inset",
		"data-inset-surface": b,
		className: me,
		children: pe
	});
	return /* @__PURE__ */ Z(L, {
		...w,
		...k ? {
			render: S === "card" ? /* @__PURE__ */ X(es, {
				size: "sm",
				appearance: C
			}) : void 0,
			open: !N,
			onOpenChange: (e) => {
				oe(!e);
			}
		} : {},
		ref: (e) => {
			P.current = e, typeof T == "function" ? T(e) : T && (T.current = e);
		},
		"data-pc-ui": "",
		role: w.role ?? "region",
		"aria-labelledby": w["aria-label"] || !E ? void 0 : A,
		"data-slot": "workspace-section",
		"data-section-frame": S,
		"data-section-size": s,
		"data-section-appearance": C,
		...S === "card" && !k ? {
			size: "sm",
			appearance: C
		} : {},
		"data-section-scroll": f,
		className: U("pc-workspace-section @container/workspace-section min-w-0", sr, u && "h-full overflow-hidden", S === "flush" && "text-[var(--pc-resolved-theme-foreground)]", S === "flush" && C === "solid" && "bg-[var(--pc-resolved-theme-surface)]", m),
		children: [I && /* @__PURE__ */ Z(R, {
			"data-pc-ui": "",
			"data-slot": "workspace-section-header",
			onClickCapture: (e) => {
				e.detail > 0 && F.current?.dragged && (e.preventDefault(), e.stopPropagation());
			},
			onClick: de,
			onPointerDown: (e) => {
				F.current = {
					x: e.clientX,
					y: e.clientY,
					dragged: !1
				};
			},
			onPointerMove: (e) => {
				let t = F.current;
				t && Math.hypot(e.clientX - t.x, e.clientY - t.y) > 5 && (t.dragged = !0);
			},
			onPointerCancel: () => {
				F.current = null;
			},
			className: U("relative shrink-0 min-w-0", S === "flush" && s === "compact" && [
				"gap-6 p-4 text-start text-sm font-medium",
				"flex gap-[var(--pc-resolved-space-inline-gap-spacious,0.75rem)]",
				D ? "items-start" : "items-center",
				le && "gap-x-[var(--pc-resolved-space-inline-gap,0.5rem)]"
			], s === "main" && "p-0"),
			children: [
				s === "main" && /* @__PURE__ */ X(l, {
					size: "main",
					level: c,
					title: E ? /* @__PURE__ */ X("span", {
						"data-pc-ui": "",
						id: A,
						children: se
					}) : void 0,
					description: D ? t : void 0,
					actions: ce,
					structuralActions: le
				}),
				s === "compact" && S === "card" && /* @__PURE__ */ Z(wl, { children: [/* @__PURE__ */ Z("div", {
					"data-pc-ui": "",
					className: "pc-workspace-section-header-flow",
					children: [(ue || V) && /* @__PURE__ */ Z("div", {
						"data-pc-ui": "",
						className: "pc-workspace-section-heading",
						children: [ue, V]
					}), ce && /* @__PURE__ */ X(To, {
						hidden: N,
						className: H("min-w-0 max-w-full flex-wrap items-center gap-[var(--pc-resolved-space-inline-gap,0.5rem)]", !N && "flex"),
						children: ce
					})]
				}), le && /* @__PURE__ */ X("div", {
					"data-pc-ui": "",
					"data-slot": "workspace-section-header-controls",
					children: le
				})] }),
				s === "compact" && S === "flush" && /* @__PURE__ */ Z(wl, { children: [/* @__PURE__ */ Z("div", {
					"data-pc-ui": "",
					className: "flex min-w-0 flex-1 flex-wrap items-center gap-[var(--pc-resolved-space-inline-gap-spacious,0.75rem)]",
					children: [/* @__PURE__ */ Z("div", {
						"data-pc-ui": "",
						className: H("min-w-0 basis-32 grow-[999]", le && "flex min-h-8 flex-col justify-center"),
						children: [ue, V]
					}), ce]
				}), le] })
			]
		}), /* @__PURE__ */ Z(te, {
			"data-pc-ui": "",
			"data-slot": "workspace-section-panel",
			...k ? {
				keepMounted: !0,
				inert: N
			} : {},
			className: H(sr, S === "card" || d ? "flex-1" : vr, S === "card" && "gap-(--pc-resolved-card-content-gap)", k && "pc-workspace-disclosure"),
			children: [
				a && /* @__PURE__ */ X("div", {
					"data-pc-ui": "",
					"data-slot": "workspace-section-notification",
					className: H("flex min-w-0 shrink-0 flex-col gap-[var(--pc-resolved-space-stack-gap-compact,0.5rem)]", S === "card" ? "mx-(--pc-resolved-card-spacing)" : "px-[var(--pc-resolved-space-inset-spacious,1rem)] pb-[var(--pc-resolved-space-inset-spacious,1rem)]"),
					children: a
				}),
				S === "card" ? he : pe,
				o && /* @__PURE__ */ X(ae, {
					"data-slot": "workspace-section-footer",
					className: U(d ? "min-h-0 min-w-0 max-h-[50%] shrink-0 overflow-y-auto overscroll-y-contain" : "min-w-0 shrink-0", S === "flush" && y === "padded" && "px-[var(--pc-resolved-space-inset-spacious,1rem)] pb-[var(--pc-resolved-space-inset-spacious,1rem)]", S === "card" && "flex-wrap gap-[var(--pc-resolved-space-inline-gap,0.5rem)] empty:hidden"),
					children: o
				})
			]
		})]
	});
}), ml(function({ label: e, children: t }, n) {
	return /* @__PURE__ */ X("div", {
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
function eA(e, t, n, r) {
	return {
		currencyFormatter: q(() => iu(e, t, n), [
			e,
			n,
			t
		]),
		dateTimeFormatter: q(() => {
			try {
				return fe({
					locale: t,
					formatOptions: r
				});
			} catch {
				return null;
			}
		}, [r, t])
	};
}
// src/utils/formatTemplate.ts
var tA = ["method"], nA = (e, t, n, r) => (r?.plainTokens ?? tA).includes(e) ? t : pl("strong", {
	key: `template-value-${e}-${String(n)}`,
	className: "font-semibold text-[color:inherit]"
}, t), rA = (e, t, n) => {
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
				r && s.push(r), a < c.length - 1 && s.push(nA(e, t, i + o + a, n));
			});
		}), r = s, o || (r = [
			...r,
			" ",
			nA(e, t, i, n)
		]);
	}), r;
}, iA = (e, t, n) => {
	let r = [e];
	return Object.entries(t).forEach(([e, t], i) => {
		t.length !== 0 && (r = r.flatMap((r, a) => {
			if (typeof r != "string" || !r.includes(t)) return [r];
			let o = r.split(t);
			return o.flatMap((r, s) => {
				let c = [];
				return r && c.push(r), s < o.length - 1 && c.push(nA(e, t, i + a + s, n)), c;
			});
		}));
	}), r;
};
// src/utils/interactivePrompt.tsx
function aA(e, t, n) {
	if (!t) return;
	let r = e(t);
	if (r && r !== t) return Object.entries(n ?? {}).reduce((e, [t, n]) => e4(e, t, n), r);
}
function oA(e, t, n, r) {
	return aA(e, t, r) ?? n;
}
function sA(e, t, n, r) {
	if (!t) return n;
	let i = e(t);
	return !i || i === t ? n : r ? rA(i, r) : i;
}
var cA = (e) => /* @__PURE__ */ X(CS, { className: e }), lA = ({ translateKey: e }) => ({
	legacyTitle: e("cta.choose_payment_type"),
	titleKey: "cta.interactive_prompt.choose_payment_type.title",
	bodyKey: "cta.interactive_prompt.choose_payment_type.desc",
	icon: cA()
}), uA = ({ translateKey: e }) => ({
	legacyTitle: e("payment.enter_details"),
	titleKey: "payment.interactive_prompt.enter_details",
	bodyKey: "interactive_prompt.payment_details.form.body",
	icon: /* @__PURE__ */ X(Er, {})
}), dA = ({ translateKey: e }) => ({
	legacyTitle: e("payment.info_details"),
	titleKey: "payment.interactive_prompt.info_details",
	bodyKey: "interactive_prompt.payment_details.info.body",
	icon: /* @__PURE__ */ X(fr, {})
}), fA = (e) => se(B(e)), pA = {
	currencyFormatter: null,
	formatCurrencyValue: () => "",
	formatExactAmount: () => "",
	formatDisplayValue: () => "",
	formatSummaryValue: cu()
}, mA = fl(pA);
function hA({ children: e }) {
	let { currency: t, locale: n, currencyFormatOptions: r, dateTimeFormatOptions: i } = K(gb), { currencyFormatter: a, dateTimeFormatter: o } = eA(t, n, r, i), s = q(() => ({
		currencyFormatter: a,
		formatSummaryValue: cu({
			currency: t,
			currencyFormatter: a,
			locale: n,
			currencyFormatOptions: r
		}),
		formatCurrencyValue: (e) => su(e, a),
		formatExactAmount: (e) => C2(fA(e), t, n, r),
		formatDisplayValue: (e) => uu(e, a, o, n, i)
	}), [
		t,
		r,
		a,
		i,
		o,
		n
	]);
	return /* @__PURE__ */ X(mA.Provider, {
		value: s,
		children: e
	});
}
var gA = () => K(mA), _A = () => () => void 0, vA = () => void 0, yA = (e, { paymentStatus: t, paymentId: n, authoritativeAmount: r, authoritativeCurrency: i, previewAmount: a, additionalAwards: o, bonusPreviewOwned: s = e === "bonusSelection" } = {}) => {
	let c = K(gb), l = vb(), u = l?.attempt, d = Cl(u?.subscribe ?? _A, u?.getSnapshot ?? vA, u?.getSnapshot ?? vA), f = Cl(l?.subscribe ?? _A, l?.getSnapshot ?? vA, l?.getSnapshot ?? vA), { translateKey: p, resolveTextKey: m } = Eb(), { formatCurrencyValue: h } = gA();
	return q(() => p6({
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
function bA({ price: e, showAdvertisedDiscount: t = !0 }) {
	return /* @__PURE__ */ Z("span", {
		"data-pc-ui": "",
		className: "inline-flex max-w-full flex-col items-end gap-0.5 tabular-nums",
		"data-pc-price-comparison": !0,
		children: [
			/* @__PURE__ */ Z("span", {
				"data-pc-ui": "",
				className: "inline-flex max-w-full flex-wrap items-baseline justify-end gap-x-2",
				children: [e.reference && /* @__PURE__ */ X("del", {
					"data-pc-ui": "",
					className: "text-xs text-[var(--pc-color-destructive-ink)]",
					children: /* @__PURE__ */ X("bdi", {
						"data-pc-ui": "",
						children: e.reference.display
					})
				}), /* @__PURE__ */ X("bdi", {
					"data-pc-ui": "",
					"data-pc-current-price": !0,
					children: e.current.display
				})]
			}),
			!e.reference && e.savingLabel && /* @__PURE__ */ X("span", {
				"data-pc-ui": "",
				className: "text-xs font-medium text-[var(--pc-color-success-foreground)]",
				"data-pc-saving": !0,
				dir: "auto",
				children: e.savingLabel.value
			}),
			t && e.advertisedLabel && /* @__PURE__ */ X("span", {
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
function xA({ leading: e, title: t, description: n, trailing: r, meta: i, compact: a = !1, wrap: o = !1, alignment: s = "start", domSlug: c }) {
	let l = SC();
	return /* @__PURE__ */ X(t8, {
		leading: e,
		compact: a,
		wrapTrailing: o,
		trailing: r && /* @__PURE__ */ X("span", {
			"data-pc-ui": "",
			className: "text-xs @xs:text-sm @md:text-base",
			children: r
		}),
		children: /* @__PURE__ */ Z(wo, {
			style: Tc({ embedded: !0 }),
			children: [
				/* @__PURE__ */ X(ns, {
					render: /* @__PURE__ */ X("h3", { "data-pc-ui": "" }),
					className: H(c && l.className("payment-list-item-title", { slug: c }), "block w-full line-clamp-none", ti, o ? "break-words" : "truncate", s === "start" && "text-start", s === "centre" && "text-center", s === "end" && "text-end"),
					children: t
				}),
				n && /* @__PURE__ */ X(xo, {
					render: /* @__PURE__ */ X("p", { "data-pc-ui": "" }),
					className: H(c && l.className("payment-list-item-description", { slug: c }), "line-clamp-none", "text-[var(--pc-resolved-item-description)] group-hover:text-[var(--pc-resolved-item-text-hover)] group-active:text-[var(--pc-resolved-item-text-active)]", o && "break-words", s === "start" && "text-start", s === "centre" && "text-center", s === "end" && "text-end"),
					children: n
				}),
				i
			]
		})
	});
}
// src/components/PaymentTypeLogo.tsx
function SA({ listStyle: e, ...t }) {
	return /* @__PURE__ */ X(as, {
		...t,
		listStyle: e === he.GRID ? "grid" : "list"
	});
}
// src/components/DisplayItemRow.tsx
function CA({ item: e, presentation: t, embedded: n = !1, flush: r = !1 }) {
	let [i, a] = Y(), o = e.image && i !== e.image.src ? e.image : void 0, s = t.size === "xs" || t.size === "sm";
	return /* @__PURE__ */ X(os, {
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
		className: H("w-full min-w-0", !r && "py-2.5", n && "rounded-none border-x-0", t.alignment === "centre" && "text-center", t.alignment === "end" && "text-end"),
		children: /* @__PURE__ */ X(xA, {
			compact: s,
			wrap: !0,
			alignment: t.alignment,
			title: /* @__PURE__ */ Z(wl, { children: [/* @__PURE__ */ X("bdi", {
				"data-pc-ui": "",
				children: e.title.value
			}), e.quantityDisplay !== void 0 && /* @__PURE__ */ Z("span", {
				"data-pc-ui": "",
				"data-pc-item-quantity": !0,
				className: "ms-2 text-xs text-[var(--pc-color-foreground-muted)]",
				children: ["×", /* @__PURE__ */ X("bdi", {
					"data-pc-ui": "",
					children: e.quantityDisplay
				})]
			})] }),
			description: e.description?.value ? /* @__PURE__ */ X("bdi", {
				"data-pc-ui": "",
				children: e.description.value
			}) : void 0,
			leading: o && /* @__PURE__ */ X(SA, {
				seed: e.id,
				listStyle: he.LIST,
				compact: s,
				balanceLogo: !1,
				content: /* @__PURE__ */ X("img", {
					"data-pc-ui": "",
					src: o.src,
					alt: o.alt.value,
					loading: "lazy",
					decoding: "async",
					onError: () => {
						a(o.src);
					},
					className: H("block object-contain", rs({
						layout: "list",
						compact: s
					}))
				})
			}),
			trailing: e.amount && /* @__PURE__ */ X("span", {
				"data-pc-ui": "",
				"data-pc-item-amount": !0,
				children: e.pricing ? /* @__PURE__ */ X(bA, { price: e.pricing }) : /* @__PURE__ */ X("bdi", {
					"data-pc-ui": "",
					children: e.amount.display
				})
			})
		})
	});
}
// src/context/paymentFormObserver.tsx
var wA = (e) => ({
	...e,
	paymentType: { ...e.paymentType },
	values: { ...e.values },
	fields: Object.fromEntries(Object.entries(e.fields).map(([e, t]) => [e, { ...t }])),
	hostedFields: e.hostedFields ? { ...e.hostedFields } : null
}), TA = (e) => e.status === "active" ? {
	status: "active",
	state: wA(e.state)
} : {
	status: "inactive",
	reason: "submitted",
	state: null
}, EA = () => void 0, ej = fl({
	hasPendingInitialSurface: !1,
	revealInitialSurface: EA,
	setSurfacePending: EA,
	cancelSubmission: EA,
	clearActive: EA,
	completePendingSubmission: EA,
	isSubscribed: !1,
	markSubmissionStarted: EA,
	publishActive: EA,
	publishInactive: EA
});
function tj({ children: e, debug: t, onPaymentFormChanged: n }) {
	let [r, i] = Y(() => ({
		pending: /* @__PURE__ */ new Set(),
		ready: !1
	})), a = G((e, t) => {
		i((n) => {
			if (n.ready || n.pending.has(e) === t) return n;
			let r = new Set(n.pending);
			return t ? r.add(e) : r.delete(e), {
				pending: r,
				ready: !1
			};
		});
	}, []), o = G(() => {
		i((e) => e.ready || e.pending.size > 0 ? e : {
			...e,
			ready: !0
		});
	}, []), s = !!n, c = J(n), l = J(t), u = J(null), d = J(null), f = J(null), p = J(null);
	Sl(() => {
		c.current = n, l.current = t, s || (d.current = null);
	}, [
		t,
		s,
		n
	]);
	let m = G((e) => {
		let t = c.current;
		t && d.current !== e.signature && (d.current = e.signature, e0({
			callback: t,
			callbackName: "onPaymentFormChanged",
			debug: l.current,
			payload: TA(e.event)
		}));
	}, []), h = G((e) => {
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
	}, []), g = G(() => {
		let e = f.current;
		if (!e) return;
		f.current = null, p.current = e;
		let t = h(e);
		u.current = t, m(t);
	}, [h, m]), _ = G((e, t) => {
		if (p.current === e) return;
		p.current = null, f.current && f.current !== e && g();
		let n = {
			status: "active",
			state: wA(t)
		}, r = {
			event: n,
			signature: JSON.stringify(n),
			sourceId: e
		};
		u.current = r, m(r);
	}, [g, m]), v = G((e) => {
		let t = f.current, n = u.current;
		if (t !== e && n?.event.status === "active" && n.sourceId !== e) return;
		t === e && (f.current = null), p.current = e;
		let r = h(e);
		u.current = r, m(r);
	}, [h, m]), y = G((e) => {
		f.current = e;
	}, []), b = G((e) => {
		f.current === e && (f.current = null);
	}, []), x = G((e) => {
		let t = u.current;
		t?.event.status === "active" && t.sourceId === e && (u.current = null), p.current === e && (p.current = null);
	}, []), S = q(() => ({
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
	return /* @__PURE__ */ X(ej.Provider, {
		value: S,
		children: e
	});
}
var nj = () => K(ej);
function rj({ sourceId: e, state: t, resolveState: n }) {
	let { clearActive: r, isSubscribed: i, publishActive: a } = nj(), o = n?.map, s = n?.values, c = J(null);
	return yl(() => {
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
	]), yl(() => {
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
function ij({ action: e, onRestart: t, alignment: n }) {
	let r = {
		start: "text-start",
		centre: "text-center",
		end: "text-end"
	}[n ?? "centre"], i = {
		start: "justify-start text-start",
		centre: "justify-center text-center",
		end: "justify-end text-end"
	}[n ?? "centre"];
	return e.type === ve.TEXT && !e.action && (e.chrome !== void 0 || e.appearance !== void 0 || e.size !== void 0) ? /* @__PURE__ */ X(os, {
		variant: e.themeVariant,
		appearance: e.appearance,
		size: e.size,
		chrome: e.chrome,
		children: /* @__PURE__ */ X(is, { children: /* @__PURE__ */ X("span", {
			"data-pc-ui": "",
			className: H("block break-words font-medium", r),
			children: e.label
		}) })
	}) : e.type === ve.TEXT ? e.action && e.action !== "restart" ? /* @__PURE__ */ X("a", {
		"data-pc-ui": "",
		href: e.action.href,
		target: e.action.target,
		rel: e.action.rel,
		referrerPolicy: e.action.referrerPolicy,
		download: e.action.download,
		className: H("inline-flex min-h-10 w-full items-center break-words px-2 text-sm font-medium text-[var(--pc-color-foreground-muted)] underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2", i),
		children: e.label
	}) : /* @__PURE__ */ X("span", {
		"data-pc-ui": "",
		className: H("inline-flex min-h-10 w-full items-center break-words px-2 text-sm font-medium text-[var(--pc-color-foreground-muted)]", i),
		children: e.label
	}) : e.action && e.action !== "restart" ? /* @__PURE__ */ X(xk, {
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
	}) : /* @__PURE__ */ X(eo, {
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
function aj({ actions: e, onRestart: t, legacySummaryHooks: n = !1, localisations: r = {}, alignments: i = {} }) {
	let a = SC();
	return /* @__PURE__ */ X("div", {
		"data-pc-ui": "",
		"data-pc-content-actions": !0,
		"data-layout": e.layout,
		className: H("grid w-full", e.layout === "stack" ? "grid-cols-1 gap-[var(--pc-resolved-space-stack-gap,0.75rem)]" : Cr),
		style: e.layout === "row" ? { gridTemplateColumns: `repeat(${String(e.items.length)}, minmax(0, 1fr))` } : void 0,
		children: e.items.map((e) => /* @__PURE__ */ X("div", {
			"data-pc-ui": "",
			"data-summary-action-id": n ? e.id : void 0,
			"data-pc-action": e.contentId ?? e.id,
			lang: r[e.id]?.locale,
			dir: r[e.id]?.direction,
			"data-slot": n ? "summary-action" : void 0,
			className: H("flex min-w-0", i[e.id] === "start" && "justify-start", i[e.id] === "end" && "justify-end", (!i[e.id] || i[e.id] === "centre") && "justify-center", n && a.className("summary-action", { slug: e.id })),
			children: /* @__PURE__ */ X(ij, {
				action: e,
				onRestart: t,
				alignment: i[e.id]
			})
		}, e.id))
	});
}
// src/components/ContentMessage.tsx
function oj({ content: e, appearance: t, variant: n, inheritTheme: r, inheritForeground: i, size: a, chrome: o, className: s, embedded: c = !1 }) {
	let l = !c && o && t !== "plain", u = t === "plain", d = /* @__PURE__ */ X(ir, {
		autolinkLiterals: !1,
		content: e,
		className: H(!c && (a ? "[&_:is(p,li)]:[font-size:inherit] [&_:is(p,li)]:[line-height:inherit]" : "[&_:is(p,li)]:text-[length:var(--pc-font-payment-notification-size,0.875rem)] [&_:is(p,li)]:leading-[var(--pc-font-payment-notification-line-height,1.25rem)]"), (l || i) && "[&_:is(p,li)]:text-inherit")
	});
	return l ? /* @__PURE__ */ X(ts, {
		notification: { variant: r ? void 0 : n },
		appearance: t,
		size: a ?? "md",
		body: d,
		className: s
	}) : /* @__PURE__ */ X(os, {
		as: "div",
		size: a ?? "sm",
		variant: n,
		inheritTheme: r,
		appearance: u ? "ghost" : t,
		chrome: o,
		spacing: c || u ? "flush" : void 0,
		className: H(c && "rounded-none border-x-0", s),
		children: /* @__PURE__ */ X(is, {
			className: !c && u ? "pc-notification-inset" : void 0,
			children: d
		})
	});
}
// src/components/ContentRegions.tsx
var sj = (e, t) => e.layout === "list" ? {
	...t,
	appearance: t.appearance === e.appearance ? void 0 : t.appearance,
	themeVariant: t.themeVariant === e.themeVariant ? void 0 : t.themeVariant
} : t, cj = {
	info: "info",
	warning: "warning",
	positive: "success",
	negative: "danger"
};
function lj({ placement: e, purchase: t, layout: n = "screen", phase: r, screen: i, onRestart: a, collectionMember: s = !1 }) {
	let c = SC(), { method: l } = K(gb), { translateKey: u } = Eb(), { hasPendingInitialSurface: d } = nj(), f = t.configuredMessages.map((e) => ({
		message: e,
		style: _(e.presentation)
	})).filter(({ message: t, style: n }) => (n.placement ?? ("legacyPlacement" in t ? t.legacyPlacement : void 0) ?? "top") === e), p = t.itemOptions, m = e === (p.placement ?? "top") ? t.items : [], h = r === "preview" && C3.includes(i) && l === ge.PAYIN && n !== "member" && Object.keys(p).length === 0 && m.length > 0 && m.every((e) => e.source?.kind === "bonus") ? u("bonus.awards.preview") : void 0, g = t.configuredActions.map((e) => ({
		action: e,
		style: _(e.presentation)
	})).filter(({ style: t }) => n === "member" || (t.placement ?? "bottom") === e), v = f6(g.map((e) => e.action), t.actionLayout, i), y = e === "top" ? t.purchaseError : void 0;
	return i === "loading" || d || !f.length && !m.length && !v && !y ? null : /* @__PURE__ */ Z("div", {
		"data-pc-ui": "",
		"data-pc-region": n === "member" ? void 0 : e,
		className: H("pc-geometry wrap-anywhere flex min-w-0 flex-col", ai, n === "screen" && (e === "top" ? "mbe-[var(--pc-resolved-space-stack-gap-spacious,1.25rem)]" : "mbs-[var(--pc-resolved-space-stack-gap-spacious,1.25rem)]")),
		children: [
			y && /* @__PURE__ */ X("p", {
				"data-pc-ui": "",
				role: "status",
				"data-pc-purchase-error": !0,
				className: "text-sm text-[var(--pc-resolved-theme-foreground)]",
				children: y.value
			}),
			f.map(({ message: t, style: n }) => /* @__PURE__ */ X("div", {
				"data-pc-ui": "",
				"data-pc-message": t.id,
				"data-pc-message-scope": t.scope,
				lang: t.localisation.locale,
				dir: t.localisation.direction,
				"aria-live": t.announcement,
				children: /* @__PURE__ */ X(oj, {
					embedded: s,
					inheritTheme: s && n.themeVariant === void 0 && !t.tone,
					inheritForeground: !!(n.size || t.tone),
					content: t.text.value,
					size: n.size,
					variant: n.themeVariant ?? (t.tone ? cj[t.tone] : "neutral"),
					appearance: n.appearance,
					chrome: n.appearance === void 0 ? !!t.tone : n.appearance !== "plain",
					className: H(n.alignment === "start" && "text-start", n.alignment === "end" && "text-end", (n.alignment === "centre" || !n.alignment && e === "bottom") && "text-center")
				})
			}, `${t.scope}:${t.id}`)),
			m.length > 0 && /* @__PURE__ */ X(ni, {
				phase: r,
				embedded: s,
				layout: p.layout === "list" ? "stack" : p.layout,
				appearance: p.appearance,
				size: p.size,
				alignment: p.alignment,
				variant: p.themeVariant,
				preview: h ? {
					label: h,
					awards: m.map((e) => ({
						key: o(e),
						id: e.id,
						bonusCode: e.source?.kind === "bonus" ? e.source.bonusCode : void 0,
						text: R(e, "preview", e.localisation.direction),
						localisation: e.localisation
					}))
				} : void 0,
				rootAttributes: r === "result" && m.some((e) => e.source?.kind === "bonus") ? {
					...c.attrs("bonus-summary-awards"),
					id: c.id("bonus-summary-awards"),
					"data-testid": "cashier-bonus-summary-awards"
				} : void 0,
				children: !h && m.map((e) => /* @__PURE__ */ X(yr, {
					"data-pc-award": e.id,
					"data-pc-award-source": e.source?.kind ?? "checkout",
					"data-pc-bonus-code": e.source?.kind === "bonus" ? e.source.bonusCode : void 0,
					...r === "result" && e.source?.kind === "bonus" ? c.attrs("bonus-summary-award", { slug: e.id }) : {},
					className: H("m-0 max-w-full break-words font-medium leading-snug", r === "result" && e.source?.kind === "bonus" && c.className("bonus-summary-award", { slug: e.id })),
					lang: e.localisation.locale,
					dir: e.localisation.direction,
					children: /* @__PURE__ */ X("bdi", {
						"data-pc-ui": "",
						children: R(e, r, e.localisation.direction)
					})
				}, o(e)))
			}),
			v && /* @__PURE__ */ X(aj, {
				actions: v,
				onRestart: a,
				localisations: Object.fromEntries(g.map(({ action: e }) => [e.identity, e.localisation])),
				alignments: Object.fromEntries(g.map(({ action: e, style: t }) => [e.identity, t.alignment]))
			})
		]
	});
}
function uj(e) {
	let { purchase: t, placement: n } = e, { hasPendingInitialSurface: r, revealInitialSurface: i } = nj();
	if (yl(() => {
		e.screen !== "loading" && !r && i();
	}, [
		e.screen,
		r,
		i
	]), e.screen === "loading" || r) return null;
	if (t.elements === void 0) return /* @__PURE__ */ X(lj, {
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
	return !a.length && !o.length && !(n === "top" && t.purchaseError) ? null : /* @__PURE__ */ Z("div", {
		"data-pc-ui": "",
		"data-pc-region": n,
		"data-payment-summary-stack": n === "summary" ? "" : void 0,
		className: H("pc-geometry wrap-anywhere flex min-w-0 flex-col", n !== "summary" && "gap-[var(--pc-resolved-space-stack-gap,1rem)]", n !== "summary" && (e.layout ?? "screen") === "screen" && (n === "top" ? "mbe-[var(--pc-resolved-space-stack-gap,0.75rem)]" : "mbs-[var(--pc-resolved-space-stack-gap,0.75rem)]")),
		children: [/* @__PURE__ */ X(lj, {
			placement: e.placement,
			layout: "member",
			phase: e.phase,
			screen: e.screen,
			onRestart: e.onRestart,
			purchase: s
		}), a.map((r) => /* @__PURE__ */ X(os, {
			as: "div",
			inheritTheme: r.presentation.themeVariant === void 0,
			variant: r.presentation.themeVariant,
			appearance: r.presentation.appearance === "plain" ? "ghost" : r.presentation.appearance,
			chrome: r.presentation.layout === "list" && r.presentation.appearance !== void 0 && r.presentation.appearance !== "plain",
			size: r.presentation.size,
			spacing: "flush",
			"data-pc-element": r.id,
			"data-layout": r.presentation.layout ?? "stack",
			className: H("grid min-w-0", r.presentation.layout === "row" && "gap-[var(--pc-resolved-space-inline-gap,0.5rem)]", r.presentation.layout !== "row" && r.presentation.layout !== "list" && "gap-[var(--pc-resolved-space-stack-gap-compact,0.5rem)]", n === "summary" && "rounded-none", r.presentation.layout === "list" && n !== "summary" && ["gap-0 @md:gap-[var(--pc-resolved-space-stack-gap-compact,0.5rem)]", "[&_[role=listitem]+[role=listitem]]:border-t [&_[role=listitem]+[role=listitem]]:border-[var(--pc-color-payment-summary-divider,var(--pc-color-border))]"], r.presentation.layout !== "row" && "grid-cols-1"),
			style: r.presentation.layout === "row" ? { gridTemplateColumns: `repeat(${String(r.items.length)}, minmax(0, 1fr))` } : void 0,
			children: /* @__PURE__ */ X("div", {
				"data-pc-ui": "",
				"data-payment-summary-stack": n === "summary" && r.presentation.layout === "list" ? "" : void 0,
				role: r.presentation.layout === "list" ? "list" : void 0,
				className: n === "summary" && r.presentation.layout === "list" ? "flex flex-col" : "contents",
				children: r.items.map((i) => /* @__PURE__ */ X("div", {
					"data-pc-ui": "",
					role: r.presentation.layout === "list" ? "listitem" : void 0,
					children: i.kind === "item" ? /* @__PURE__ */ X(CA, {
						embedded: r.presentation.layout === "list",
						flush: n === "summary" && r.presentation.layout === "list",
						item: i,
						presentation: sj(r.presentation, i.presentation)
					}) : /* @__PURE__ */ X(lj, {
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
							itemOptions: i.kind === "award" ? sj(r.presentation, i.presentation) : {},
							items: i.kind === "award" ? [i] : []
						}
					})
				}, `${i.kind}:${i.id}`))
			})
		}, `${r.scope}:${r.id}`))]
	});
}
var dj = fl({
	content: null,
	hasContent: !1
}), fj = fl({
	presentation: void 0,
	report: () => void 0,
	isScreenQuarantined: () => !1,
	quarantineScreen: () => void 0
}), pj = fl(!1), mj = fl(void 0);
function hj({ children: e, locale: t }) {
	let n = q(() => d(t), [t]);
	return /* @__PURE__ */ X(mj.Provider, {
		value: n,
		children: e
	});
}
var gj = fl(void 0), _j = (e, t) => {
	let n = e.ownerDocument.activeElement;
	for (let r of Array.from(e.children)) r instanceof HTMLElement && r.dataset.pcPresentationScope !== "screen" && (t.has(r) || t.set(r, {
		ariaHidden: r.getAttribute("aria-hidden"),
		inert: r.getAttribute("inert"),
		visibility: r.style.visibility
	}), n instanceof HTMLElement && r.contains(n) && n.blur(), r.setAttribute("aria-hidden", "true"), r.setAttribute("inert", ""), r.style.visibility = "hidden");
	e.dataset.pcPresentationScreenActive = "true";
}, vj = (e, t) => {
	delete e.dataset.pcPresentationScreenActive;
	for (let [e, n] of t) n.ariaHidden === null ? e.removeAttribute("aria-hidden") : e.setAttribute("aria-hidden", n.ariaHidden), n.inert === null ? e.removeAttribute("inert") : e.setAttribute("inert", n.inert), e.style.visibility = n.visibility;
};
function yj({ children: e, rootNode: t }) {
	let n = J(/* @__PURE__ */ new Set()), [r, i] = Y(() => /* @__PURE__ */ new Set()), a = G(() => {
		i(new Set(n.current));
	}, []), o = G((e) => (n.current.has(e) || (n.current.add(e), a()), () => {
		n.current.delete(e) && a();
	}), [a]), s = G((e) => r.has(e), [r]), c = r.size > 0;
	Sl(() => {
		if (!c || !t) return;
		let e = /* @__PURE__ */ new Map(), n = () => {
			_j(t, e);
		};
		n();
		let r = typeof MutationObserver > "u" ? void 0 : new MutationObserver(n);
		return r?.observe(t, { childList: !0 }), () => {
			r?.disconnect(), vj(t, e);
		};
	}, [c, t]);
	let l = q(() => ({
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
	return /* @__PURE__ */ X(gj.Provider, {
		value: l,
		children: e
	});
}
var bj = fl(!1), xj = new Set(ue), Sj = new Set(ue), Cj = new Set(y), wj = /* @__PURE__ */ new Set([
	"elements",
	"screens",
	"slots",
	"options",
	"onError"
]), Tj = /* @__PURE__ */ new WeakMap(), Ej = 0, eM = (e) => {
	let t = Tj.get(e);
	if (t !== void 0) return t;
	let n = ++Ej;
	return Tj.set(e, n), n;
}, tM = (e, t) => {
	let n = e?.screens?.[t];
	return n ? {
		override: typeof n == "function" ? n : n.component,
		scope: typeof n == "function" ? "content" : n.scope ?? "content"
	} : null;
};
function nM(e) {
	if (!e || typeof e != "object" || Object.isFrozen(e)) return e;
	if (Array.isArray(e)) return e.forEach(nM), Object.freeze(e);
	let t = Object.getPrototypeOf(e);
	return t !== Object.prototype && t !== null ? e : (Object.values(e).forEach(nM), Object.freeze(e));
}
var rM = (e, t) => {
	try {
		e?.(iM(t));
	} catch {}
}, iM = (e) => {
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
}, aM = (e) => typeof e == "object" && !!e && !Array.isArray(e), oM = {
	kind: "screen",
	id: "error",
	scope: "content"
}, sM = (e) => {
	if (e === void 0) return { invalidSurfaces: [] };
	if (!aM(e)) return { invalidSurfaces: [oM] };
	if (Object.keys(e).some((e) => !wj.has(e))) return {
		presentation: typeof e.onError == "function" ? { onError: e.onError } : void 0,
		invalidSurfaces: [oM]
	};
	let t = [], n = !1, r = {}, a = e.screens;
	if (a !== void 0 && !aM(a)) n = !0, t.push(oM);
	else if (a) {
		for (let e of Object.keys(a)) Sj.has(e) || (n = !0, t.push(oM));
		for (let e of ue) {
			let i = a[e];
			i !== void 0 && (typeof i == "function" || xj.has(e) && aM(i) && typeof i.component == "function" && (i.scope === void 0 || i.scope === "content" || i.scope === "screen") ? r[e] = i : (n = !0, t.push({
				kind: "screen",
				id: e,
				scope: "content"
			})));
		}
	}
	let o = {}, s = e.slots;
	if (s !== void 0 && !aM(s)) n = !0, t.push(oM);
	else if (s) {
		for (let e of Object.keys(s)) Cj.has(e) || (n = !0, t.push(oM));
		for (let e of y) {
			let r = s[e];
			r !== void 0 && (typeof r == "function" ? o[e] = r : (n = !0, t.push({
				kind: "slot",
				id: e
			})));
		}
	}
	let c = e.options, l = c;
	l !== void 0 && !aM(l) ? (n = !0, c = void 0, t.push(oM)) : l !== void 0 && !i(l) ? (n = !0, c = aM(l.summary) ? { summary: l.summary } : void 0, t.push(oM)) : l?.summary !== void 0 && !aM(l.summary) && (n = !0, c = void 0, t.push({
		kind: "screen",
		id: "summary",
		scope: "content"
	}));
	let u = e.onError;
	return u !== void 0 && typeof u != "function" && (n = !0, u = void 0, t.push(oM)), {
		presentation: n ? {
			screens: Object.keys(r).length > 0 ? r : void 0,
			slots: Object.keys(o).length > 0 ? o : void 0,
			elements: e.elements,
			options: c,
			onError: u
		} : e,
		invalidSurfaces: t
	};
};
function cM({ children: e, presentation: t }) {
	let n = q(() => sM(t), [t]), r = n.presentation, i = J(void 0), [a, o] = Y(() => ({
		presentation: r,
		registrations: []
	})), s = G((e, n, r) => {
		rM(t?.onError, {
			code: r,
			phase: n,
			recoverable: !0,
			surface: e
		});
	}, [t?.onError]);
	yl(() => {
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
			let t = tM(r, e.id);
			return !!(t && t.override === e.override && t.scope === e.scope);
		})
	});
	let c = G((e, t, n) => a.registrations.some((r) => r.id === e && r.scope === t && r.override === n), [a.registrations]), l = G((e, t, n) => {
		o((i) => i.registrations.some((r) => r.id === e && r.scope === t && r.override === n) ? i : {
			presentation: r,
			registrations: [...i.registrations, {
				id: e,
				scope: t,
				override: n
			}]
		});
	}, [r]), u = q(() => ({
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
	return /* @__PURE__ */ X(fj.Provider, {
		value: u,
		children: e
	});
}
var lM = class extends cl {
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
}, uM = class extends Error {
	phase;
	code;
	constructor(e, t) {
		super("Cashier presentation override failed."), this.name = "CashierPresentationRuntimeFailure", this.phase = e, this.code = t;
	}
}, dM = (e) => e instanceof uM ? {
	phase: e.phase,
	code: e.code
} : {
	phase: "render",
	code: "override-failed"
}, fM = (e) => {
	let t = [], n = (e) => {
		if (typeof e == "string" || typeof e == "number") {
			let n = String(e).trim();
			n.length > 0 && t.push(n);
		} else Array.isArray(e) ? e.forEach(n) : hl(e) && n(e.props.children);
	};
	return n(e), t.length > 0 ? t.join(" ") : void 0;
}, pM = () => {
	let e = K(mj), { locale: t } = K(gb), n = q(() => d(t), [t]);
	return e ?? n;
};
function mM({ actions: e, children: t, id: n, model: r }) {
	let i = K(bj), { presentation: a, report: o } = K(fj), s = pM(), c = a?.slots?.[n];
	if (i || !c) return t;
	let l = nM(r), u = Object.freeze(e), d = {
		kind: "slot",
		id: n
	};
	return /* @__PURE__ */ X(lM, {
		fallback: t,
		resetKey: c,
		onError: (e) => {
			let t = dM(e);
			o(d, t.phase, t.code);
		},
		children: /* @__PURE__ */ X(c, {
			model: l,
			actions: u,
			localisation: s
		})
	});
}
var hM = (e) => {
	let [t, n] = Y(null), r = J(null), i = J(e), a = e != null;
	return i.current = e, {
		ProtectedSurface: q(() => {
			if (a) return function() {
				let e = J(Symbol("cashier-protected-surface")), t = G((t) => {
					let i = e.current;
					t ? r.current && r.current !== i || (r.current = i, n(t)) : r.current === i && (r.current = null, n(null));
				}, []);
				return Sl(() => () => {
					r.current === e.current && (r.current = null, n(null));
				}, []), /* @__PURE__ */ X("div", {
					"data-pc-ui": "",
					ref: t,
					"data-pc-protected-surface": "true",
					className: "contents"
				});
			};
		}, [a]),
		claimed: t !== null,
		portal: t ? El(/* @__PURE__ */ X(bj.Provider, {
			value: !0,
			children: i.current
		}), t) : null
	};
};
function gM({ onRetry: e, onUseStandard: t }) {
	let { translateKey: n } = Eb(), r = J(null);
	return Sl(() => {
		r.current?.focus();
	}, []), /* @__PURE__ */ Z("div", {
		"data-pc-ui": "",
		role: "alert",
		"data-testid": "cashier-presentation-screen-rescue",
		className: "flex min-h-full w-full flex-1 flex-col items-center justify-center gap-4 p-6 text-center",
		children: [/* @__PURE__ */ X("h2", {
			"data-pc-ui": "",
			ref: r,
			tabIndex: -1,
			"data-pc-heading": "main",
			children: n("error.screen_override_failed")
		}), /* @__PURE__ */ Z("div", {
			"data-pc-ui": "",
			className: "flex w-full max-w-sm flex-col gap-2 @sm:flex-row",
			children: [/* @__PURE__ */ X("button", {
				"data-pc-ui": "",
				type: "button",
				className: "pc-ui__button min-h-12 flex-1 rounded-[var(--pc-radius-3xl)] bg-[var(--pc-color-surface-strong)] px-4 py-2 text-[var(--pc-resolved-theme-foreground)]",
				onClick: e,
				children: n("cta.retry")
			}), /* @__PURE__ */ X("button", {
				"data-pc-ui": "",
				type: "button",
				className: "pc-ui__button min-h-12 flex-1 rounded-[var(--pc-radius-3xl)] bg-[var(--pc-resolved-theme-muted-background)] px-4 py-2 text-[var(--pc-resolved-theme-foreground)]",
				onClick: t,
				children: n("cta.use_standard_screen")
			})]
		})]
	});
}
var _M = "[autofocus],input:not([disabled]),select:not([disabled]),textarea:not([disabled]),button:not([disabled]),a[href],[tabindex]:not([tabindex=\"-1\"])";
function vM({ children: e }) {
	let t = J(null);
	return yl(() => {
		let e = t.current;
		if (!e) return;
		let n = !1;
		return queueMicrotask(() => {
			if (n) return;
			let t = e.querySelector(_M);
			t && !t.closest("[inert], [aria-hidden=\"true\"]") ? t.focus() : e.focus();
		}), () => {
			n = !0;
		};
	}, []), /* @__PURE__ */ X("div", {
		"data-pc-ui": "",
		ref: t,
		tabIndex: -1,
		"data-pc-presentation-standard-focus": "true",
		className: "contents",
		children: e
	});
}
function yM({ children: e, owner: t }) {
	let n = K(gj), r = n?.claim, i = n?.rootNode;
	return Sl(() => {
		if (r && i) return r(t);
	}, [
		r,
		t,
		i
	]), n ? n.rootNode ? El(/* @__PURE__ */ X("div", {
		"data-pc-ui": "",
		"data-pc-presentation-scope": "screen",
		className: "pc-cashier__theme-host absolute inset-0 z-70 flex min-h-0 w-full flex-1 flex-col overflow-y-auto scroll-fade-y bg-[var(--pc-resolved-theme-surface)] [&>*]:w-full [&>*]:shrink-0 [&>[data-pc-presentation-renderer]>*]:w-full [&>[data-pc-presentation-renderer]>*]:shrink-0",
		children: e
	}), n.rootNode) : null : e;
}
function bM({ actions: e, children: t, id: n, model: r, localisation: i, override: a, protectedSurface: o, renderFrame: s, renderStandardFrame: c, screenCanvasOwner: l, scope: u }) {
	let d = K(gj), { isScreenQuarantined: f, quarantineScreen: p, report: m } = K(fj), [h, g] = Y(0), [_, v] = Y(!1), y = nM(r), b = Object.freeze(e), x = eM(a);
	if (_ || f(n, u, a)) return u === "screen" && d?.isClaimed(l) ? null : c(/* @__PURE__ */ X(vM, { children: t }));
	let S = {
		kind: "screen",
		id: n,
		scope: u
	}, C = /* @__PURE__ */ Z(wl, { children: [/* @__PURE__ */ X(lM, {
		fallback: /* @__PURE__ */ X(gM, {
			onRetry: () => {
				g((e) => e + 1);
			},
			onUseStandard: () => {
				v(!0), p(n, u, a);
			}
		}),
		resetKey: `${String(h)}:${String(x)}`,
		onError: (e) => {
			let t = dM(e);
			m(S, t.phase, t.code);
		},
		children: /* @__PURE__ */ X(bj.Provider, {
			value: !0,
			children: /* @__PURE__ */ X(a, {
				model: y,
				actions: b,
				localisation: i,
				ProtectedSurface: o.ProtectedSurface
			})
		})
	}), o.portal] });
	return u === "screen" ? /* @__PURE__ */ X(yM, {
		owner: l,
		children: C
	}) : s(C);
}
function xM({ actions: e, children: t, deferPresentationUpdates: n = !1, frame: r, id: i, model: a, overrideEnabled: o = !0, protectedContent: s, paymentStatus: c, paymentId: l, authoritativeAmount: u, authoritativeCurrency: d, additionalAwards: f, bonusPreviewOwned: p }) {
	let { presentation: m } = K(fj), h = K(gj), g = K(pj), _ = pM(), v = J(Symbol("cashier-presentation-screen")), y = hM(s), b = yA(i, {
		paymentStatus: c,
		paymentId: l,
		authoritativeAmount: u,
		authoritativeCurrency: d,
		previewAmount: "amount" in a ? a.amount.value : void 0,
		additionalAwards: f,
		bonusPreviewOwned: p
	}), x = i === "summary" && "restart" in e && typeof e.restart == "function" ? () => {
		e.restart();
	} : void 0, S = r ?? ((e) => e), C = K(dj), w = g ? C : {
		orderPricing: b.orderPricing,
		selectedOffer: i === "summary" ? b.selectedOffer : void 0,
		hasContent: !!b.elements?.some((e) => e.presentation.placement === "summary" && e.items.length),
		content: /* @__PURE__ */ X(uj, {
			placement: "summary",
			purchase: b,
			phase: i === "summary" ? "result" : "preview",
			screen: i,
			onRestart: x,
			layout: "member"
		})
	}, T = i === "processing" && !o, E = {
		hasSummaryContent: w.hasContent,
		top: g || T ? null : /* @__PURE__ */ X(uj, {
			placement: "top",
			purchase: b,
			phase: i === "summary" ? "result" : "preview",
			screen: i,
			onRestart: x
		}),
		bottom: g || T ? null : /* @__PURE__ */ X(uj, {
			placement: "bottom",
			purchase: b,
			phase: i === "summary" ? "result" : "preview",
			screen: i,
			onRestart: x
		})
	}, D = (e) => S(/* @__PURE__ */ Z(wl, { children: [
		E.top,
		e,
		E.bottom
	] })), O = typeof t == "function" ? t({
		hasSummaryContent: w.hasContent,
		top: g ? null : /* @__PURE__ */ X(uj, {
			placement: "top",
			purchase: b,
			phase: i === "summary" ? "result" : "preview",
			screen: i,
			onRestart: x,
			layout: "paymentStack"
		}),
		bottom: g ? null : /* @__PURE__ */ X(uj, {
			placement: "bottom",
			purchase: b,
			phase: i === "summary" ? "result" : "preview",
			screen: i,
			onRestart: x,
			layout: "paymentStack"
		}),
		hasContent: !g && !!(b.elements?.length || b.items.length || b.configuredMessages.length || b.configuredActions.length || b.purchaseError)
	}) : t, k = typeof t == "function" ? S : D, A = q(() => !b.elements?.length && !b.configuredMessages.length && !b.configuredActions.length && !b.items.length && !b.purchaseError && !b.issues.length ? a : {
		...a,
		elements: b.elements ?? ee({
			messages: b.configuredMessages,
			actions: b.configuredActions,
			items: b.items,
			itemOptions: b.itemOptions,
			actionLayout: b.actionLayout
		}),
		...b.purchaseError ? { purchaseError: b.purchaseError } : {},
		...b.issues.length ? { configurationIssues: b.issues } : {}
	}, [a, b]), j = o ? m?.screens?.[i] : void 0, [M, N] = Y(() => ({
		deferred: !1,
		entry: j,
		id: i
	})), P = n && M.id === i && M.entry === void 0 && j !== void 0, F = n && (y.claimed || P);
	(M.id !== i || M.deferred !== F || !F && M.entry !== j) && N({
		deferred: F,
		entry: M.id === i && F ? M.entry : j,
		id: i
	});
	let I = M.id === i && F ? M.entry : j;
	if (!I) return h?.isClaimed(v.current) ? null : /* @__PURE__ */ X(pj.Provider, {
		value: !0,
		children: /* @__PURE__ */ X(dj.Provider, {
			value: w,
			children: k(O)
		})
	});
	let L = typeof I == "function" ? I : I.component, te = "content";
	if (typeof I != "function" && xj.has(i) && (te = I.scope ?? "content"), te !== "screen" && h?.isClaimed(v.current)) return null;
	let R = eM(L);
	return /* @__PURE__ */ X(pj.Provider, {
		value: !0,
		children: /* @__PURE__ */ X(dj.Provider, {
			value: w,
			children: /* @__PURE__ */ X(bM, {
				id: i,
				model: A,
				actions: e,
				localisation: _,
				override: L,
				protectedSurface: y,
				renderFrame: D,
				renderStandardFrame: k,
				screenCanvasOwner: v.current,
				scope: te,
				children: O
			}, `${i}:${String(R)}:${te}`)
		})
	});
}
var SM = 0, CM = {
	stale: "error.presentation_intent_stale",
	busy: "error.presentation_intent_busy",
	"invalid-input": "error.presentation_intent_invalid_input",
	"invalid-state": "error.presentation_intent_invalid_state",
	unsupported: "error.presentation_intent_unsupported",
	"protected-surface-not-ready": "error.presentation_intent_protected_surface_not_ready",
	disposed: "error.presentation_intent_disposed"
}, wM = class {
	activation = 0;
	actions = /* @__PURE__ */ new Map();
	disposed = !1;
	inFlight = /* @__PURE__ */ new Set();
	registrations = /* @__PURE__ */ new Map();
	resolveRejectionMessage = (e) => ({
		status: "rejected",
		reason: e,
		message: {
			key: CM[e],
			value: CM[e]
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
}, TM = (e) => e !== null && (typeof e == "object" || typeof e == "function") && "then" in e && typeof e.then == "function", EM = () => ({
	status: "accepted",
	intentId: `cashier-intent-${String(++SM)}`
}), eN = (e) => {
	let { presentation: t, report: n } = K(fj), { resolveTextKey: r } = Eb(), i = e.kind === "screen" ? t?.screens?.[e.id] : void 0, a = e.kind === "screen" ? i : t?.slots?.[e.id], o = q(() => e.kind === "slot" ? {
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
	]), s = o.kind === "screen" ? `screen:${o.id}:${o.scope}` : `slot:${o.id}`, [c, l] = Y(() => ({
		registration: a,
		surfaceKey: s,
		value: 1
	})), u = c.surfaceKey !== s || c.registration !== a, d = u ? c.value + 1 : c.value;
	u && l({
		registration: a,
		surfaceKey: s,
		value: d
	});
	let [f] = Y(() => new wM(d));
	f.setRejectionMessageResolver((e) => ({
		status: "rejected",
		reason: e,
		message: r(CM[e])
	})), Sl(() => {
		f.commitRevision(d);
	}, [f, d]), Sl(() => (f.activate(), () => {
		f.dispose();
	}), [f]);
	let p = G((e, t, r = {}) => {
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
				return TM(t) ? Promise.resolve(t).catch(() => {
					n.report(n.surface, "action", "action-failed");
				}).finally(() => {
					f.finish(a);
				}) : queueMicrotask(() => {
					f.finish(a);
				}), EM();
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
	return q(() => ({
		createAction: p,
		revision: d
	}), [p, d]);
}, tN = Object.freeze({}), nN = () => K(fj).presentation?.options, rN = (e) => !!K(fj).presentation?.screens?.[e], iN = () => K(fj).report, aN = fl(null);
function oN({ children: e, tracker: t }) {
	return /* @__PURE__ */ X(aN.Provider, {
		value: t,
		children: e
	});
}
var sN = () => {
	let e = K(aN);
	if (!e) throw Error("Payment lifecycle tracker is unavailable");
	return e;
}, cN = W.createContext(null);
// ../../node_modules/@tanstack/react-router/dist/esm/useRouter.js
function lN(e) {
	let t = W.useContext(cN);
	return t || function(e) {
		process.env.NODE_ENV !== "production" && (e?.warn ?? !0) && console.warn("Warning: useRouter must be used inside a <RouterProvider> component!");
	}(e), t;
}
// ../../node_modules/@tanstack/react-router/dist/esm/useNavigate.js
function uN(e) {
	let t = lN();
	return W.useCallback((n) => t.navigate({
		...n,
		from: n.from ?? e?.from
	}), [e?.from, t]);
}
// src/context/theme.tsx
var dN = fl({ portalContainer: null }), fN = dN.Provider, pN = () => K(dN), mN = () => pN().portalContainer?.ownerDocument, hN = (e) => e?.parentElement?.parentElement ?? e?.parentElement ?? e ?? void 0, gN = () => {
	let { portalContainer: e } = pN();
	return hN(e);
}, _N = W.createContext(!1), vN = () => W.useContext(_N);
_N.Provider;
// ../../node_modules/@tanstack/react-query/build/modern/QueryClientProvider.js
var yN = W.createContext(void 0), bN = (e) => {
	let t = W.useContext(yN);
	if (e) return e;
	if (!t) throw Error("No QueryClient set, use QueryClientProvider to set one");
	return t;
}, xN = ({ client: e, children: t }) => (W.useEffect(() => (e.mount(), () => {
	e.unmount();
}), [e]), /* @__PURE__ */ X(yN.Provider, {
	value: e,
	children: t
})), SN = W.createContext(function() {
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
}()), CN = () => W.useContext(SN), wN = (e, t, n) => {
	let r = n?.state.status === "error" && typeof e.throwOnError == "function" ? xm(e.throwOnError, [n.state.error, n]) : e.throwOnError;
	(e.suspense || r) && (t.isReset() || (e.retryOnMount = !1));
}, TN = (e) => {
	W.useEffect(() => {
		e.clearReset();
	}, [e]);
}, EN = ({ result: e, errorResetBoundary: t, throwOnError: n, query: r, suspense: i }) => e.isError && !t.isReset() && !e.isFetching && r && (i && e.data === void 0 || xm(n, [e.error, r])), eP = (e) => {
	if (e.suspense) {
		let t = 1e3, n = (e) => e === "static" ? e : Math.max(e ?? t, t), r = e.staleTime;
		e.staleTime = typeof r == "function" ? (...e) => n(r(...e)) : n(r), typeof e.gcTime == "number" && (e.gcTime = Math.max(e.gcTime, t));
	}
}, tP = (e, t) => e?.suspense && t.isPending, nP = (e, t, n) => t.fetchOptimistic(e).catch(() => {
	n.clearReset();
});
// ../../node_modules/@tanstack/react-query/build/modern/useQueries.js
function rP({ queries: e, ...t }, n) {
	let r = bN(n), i = vN(), a = CN(), o = t.subscribed !== !1, s = W.useMemo(() => e.map((e) => {
		let t = r.defaultQueryOptions(e);
		return t._optimisticResults = i ? "isRestoring" : o ? "optimistic" : void 0, t;
	}), [
		e,
		r,
		i,
		o
	]);
	s.forEach((e) => {
		eP(e);
		let t = r.getQueryCache().get(e.queryHash);
		wN(e, a, t);
	}), TN(a);
	let [c] = W.useState(() => new Ch(r, s, t)), [l, u, d] = c.getOptimisticResult(s, t.combine);
	W.useEffect(() => {
		c.setQueries(s, t);
	}, [
		s,
		t,
		c
	]);
	let f = !i && o;
	W.useSyncExternalStore(W.useCallback((e) => f ? c.subscribe(rh.batchCalls(e)) : Ep, [c, f]), () => c.getCurrentResult(), () => c.getCurrentResult());
	let p = l.some((e, t) => tP(s[t], e)) ? l.flatMap((e, t) => {
		let n = s[t];
		return n && tP(n, e) ? nP(n, new mh(r, n), a) : [];
	}) : [];
	if (p.length > 0) throw Promise.all(p);
	let m = l.find((e, t) => {
		let n = s[t];
		return n && EN({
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
function iP(e, t, n) {
	if (process.env.NODE_ENV !== "production" && (typeof e != "object" || Array.isArray(e))) throw Error("Bad argument type. Starting with v5, only the \"Object\" form is allowed when calling query related functions. Please use the error stack to find the culprit call. More info here: https://tanstack.com/query/latest/docs/react/guides/migrating-to-v5#supports-a-single-signature-one-object");
	let r = vN(), i = CN(), a = bN(n), o = a.defaultQueryOptions(e), s = a.getQueryCache().get(o.queryHash);
	process.env.NODE_ENV !== "production" && (o.queryFn || console.error(`[${o.queryHash}]: No queryFn was passed as an option, and no default queryFn was found. The queryFn parameter is only optional when using a default queryFn. More info here: https://tanstack.com/query/latest/docs/framework/react/guides/default-query-function`));
	let c = e.subscribed !== !1;
	o._optimisticResults = r ? "isRestoring" : c ? "optimistic" : void 0, eP(o), wN(o, i, s), TN(i);
	let [l] = W.useState(() => new t(a, o)), u = l.getOptimisticResult(o);
	W.useEffect(() => {
		l.setOptions(o);
	}, [o, l]);
	let d = !r && c;
	if (W.useSyncExternalStore(W.useCallback((e) => {
		let t = d ? l.subscribe(rh.batchCalls(e)) : Ep;
		return l.updateResult(), t;
	}, [l, d]), () => l.getCurrentResult(), () => l.getCurrentResult()), tP(o, u)) throw nP(o, l, i);
	if (EN({
		result: u,
		errorResetBoundary: i,
		throwOnError: o.throwOnError,
		query: s,
		suspense: o.suspense
	})) throw u.error;
	return o.notifyOnChangeProps ? u : l.trackResult(u);
}
// ../../node_modules/@tanstack/react-query/build/modern/useQuery.js
function aP(e, t) {
	return iP(e, mh, t);
}
// ../../node_modules/@tanstack/react-query/build/modern/useMutation.js
function oP(e, t) {
	let n = bN(t), [r] = W.useState(() => new xh(n, e));
	W.useEffect(() => {
		r.setOptions(e);
	}, [r, e]);
	let i = W.useSyncExternalStore(W.useCallback((e) => r.subscribe(rh.batchCalls(e)), [r]), () => r.getCurrentResult(), () => r.getCurrentResult()), a = W.useCallback((...e) => {
		r.mutate(e[0], e[1]).catch(Ep);
	}, [r]);
	if (i.error && xm(r.options.throwOnError, [i.error])) throw i.error;
	return {
		...i,
		mutate: a,
		mutateAsync: i.mutate
	};
}
// src/hooks/useProviderWindowScope.ts
var sP = () => {
	let e = vb(), t = Cl(e?.subscribe ?? lP, e?.getBrowserAuthorityId ?? uP, uP), n = Cl(e?.subscribe ?? lP, e?.getBrowserActionId ?? uP, uP), r = e ? JSON.stringify([
		e.instanceId,
		t,
		n
	]) : "legacy";
	return q(() => e ? E1(r) : {
		...o1,
		instanceId: r
	}, [e, r]);
}, cP = (e) => {
	let t = vb(), n = Cl(t?.subscribe ?? lP, t?.getBrowserActionId ?? uP, uP), r = bl().replace(/[^a-zA-Z0-9_-]/g, "");
	return `cashier-${t?.instanceId ?? "legacy"}-${e}-${n ?? r}-${r}`;
}, lP = () => () => void 0, uP = () => void 0, dP = (e) => {
	let t = J(null);
	return Sl(() => {
		let e = new AbortController();
		return t.current = e, () => {
			e.abort(), t.current === e && (t.current = null);
		};
	}, [e]), G(() => t.current?.signal ?? AbortSignal.abort(), []);
}, fP = () => {
	let { closeProviderWindowHandle: e, releaseProviderWindowOwnership: t } = sP(), { returnUrl: n } = K(gb), r = sN(), i = !!g(n);
	return G((n) => {
		(n ? r.merchantOwnsProviderWindow(n) : i) ? t(n) : e(n);
	}, [
		i,
		r,
		e,
		t
	]);
}, pP = Sf(), mP = fl(pP);
function hP({ children: e, client: t }) {
	return /* @__PURE__ */ X(mP.Provider, {
		value: t,
		children: e
	});
}
var gP = () => K(mP), _P = () => {}, vP = () => Promise.reject(/* @__PURE__ */ Error("error.payment_provider_unavailable")), yP = fl({
	payment: void 0,
	paymentId: null,
	status: void 0,
	redirect: void 0,
	paymentStatusMessage: null,
	makePayment: vP,
	makeWalletPayment: vP,
	clearPaymentState: _P,
	setPaymentTracking: _P,
	isPaymentPending: !1,
	isPaymentFailed: !1,
	isPaymentSuccessful: !1,
	isTrackingFatal: !1,
	trackingPhase: "idle",
	refreshPaymentTracking: _P
}), bP = fl(!1), xP = ({ children: e, locked: t }) => {
	let n = K(bP);
	return /* @__PURE__ */ X(bP.Provider, {
		value: n || t,
		children: e
	});
}, SP = ({ children: e }) => {
	let t = gP(), n = sN(), r = vb(), i = bp(), [a] = Y(() => r?.creation ?? r_()), o = r?.creation ?? a, s = Cl(o.subscribe, o.getSnapshot, o.getSnapshot), c = Cl(n.subscribe, n.getSnapshot, n.getSnapshot), { merchantId: l, userId: u, sessionId: d, debug: f, onPaymentCreated: p, onPaymentUpdated: m, onPaymentFinished: h } = K(gb);
	Sl(() => {
		if (!r) return a.resetScope(), a.activate(), a.deactivate;
	}, [
		r,
		a,
		t,
		l,
		u,
		d
	]);
	let _ = fP(), [v, y] = Y(null), b = J(null);
	Sl(() => {
		let e = n.configure({
			client: t,
			merchantId: l,
			userId: u,
			sessionId: d,
			debug: f,
			onPaymentUpdated: i?.onWebPaymentUpdated ?? m,
			onPaymentFinished: i?.onWebPaymentFinished ?? h
		});
		e.boundaryClearedPaymentId && _(e.boundaryClearedPaymentId);
	}, [
		i,
		t,
		_,
		f,
		l,
		h,
		m,
		d,
		n,
		u
	]);
	let x = G((e, t) => {
		e ? n.track(e, t) : n.clear();
	}, [n]), S = G((e) => {
		let t = e?.closeProviderWindow ?? !0, i = e?.resetCreateState ?? !0;
		t && _(n.getSnapshot().paymentId), n.clear(), y(null), i && (o.cancel(), r?.refreshProjection(), b.current?.());
	}, [
		_,
		o,
		r,
		n
	]), C = G((e, { attempt: t, attemptGeneration: i, merchantOwnsProviderWindow: a }) => {
		T2({
			creation: o,
			attempt: t,
			generation: i,
			purchaseAttempt: r?.attempt,
			data: e,
			tracker: n,
			merchantOwnsProviderWindow: a,
			committed: () => {
				r?.refreshProjection(), y(null);
			},
			created: (t) => {
				e0({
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
	]), w = G((e, { attempt: t, attemptGeneration: n }) => {
		if (!o.accepts(t)) return;
		let i = e instanceof cb && e.rejected ? "rejected" : "unknown", a = r?.attempt.getSnapshot().context?.paymentContextId;
		if (r && n !== void 0) {
			r.creationFailed(n, i);
			let e = n + +(i === "rejected");
			if (!r.attempt.isCurrent(e)) return;
		} else o.fail(t, i);
		let s = ub(e);
		y(s.error), e0({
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
	]), { mutateAsync: T, isPending: E, isError: D, reset: O } = oP({
		retry: !1,
		mutationFn: async ({ body: e, path: n, attempt: r }) => db({
			body: e,
			path: n,
			attempt: r,
			creation: o,
			client: t
		}),
		onMutate: ({ attempt: e }) => {
			if (!o.accepts(e)) throw Error("error.payment_processing_failed");
			S({ resetCreateState: !1 });
		},
		onSuccess: C,
		onError: w
	}), ee = G(async (e) => {
		if (e.path.paymentType === "googlepay") throw Error("error.payment_processing_failed");
		let t = r?.beginCreation(e.attemptGeneration), n = r && t !== void 0 ? r.attempt.getCreationAttempt(t) : o.begin({ allowUnknownRetry: !0 });
		return await T({
			...e,
			attempt: n,
			attemptGeneration: t,
			merchantOwnsProviderWindow: !!g(e.body.returnUrl)
		});
	}, [
		T,
		o,
		r
	]), k = G(async (e, n) => {
		if (!r || e.attemptGeneration === void 0 || e.path.method !== "payin") throw Error("error.payment_processing_failed");
		let i = r.beginCreation(e.attemptGeneration), a = r.attempt.getCreationAttempt(i), s = {
			...e,
			attempt: a,
			attemptGeneration: i,
			merchantOwnsProviderWindow: !!g(e.body.returnUrl)
		};
		O(), S({ resetCreateState: !1 });
		try {
			let e = await db({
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
			return C(e, s), e;
		} catch (e) {
			throw w(e, s), e;
		}
	}, [
		t,
		S,
		o,
		r,
		w,
		C,
		O
	]);
	Sl(() => {
		b.current = O;
	}, [O]);
	let A = c.payment, j = c.paymentId, M = A?.status ?? m6(A?.paymentStatus), N = M ? M.toLowerCase() : void 0, P = N === "done", F = D || !!v, I = c.phase === "fatal", L = !P && !F && !I && (E || s.phase === "creating" || C6(N) || c.phase === "tracking" || c.phase === "recovering"), te = c.errorMessage ?? v ?? null, R = G(() => {
		n.refresh("react-retry");
	}, [n]), ne = q(() => ({
		payment: A,
		paymentId: j,
		status: M,
		redirect: A?.redirect,
		paymentStatusMessage: te,
		makePayment: ee,
		makeWalletPayment: k,
		clearPaymentState: S,
		setPaymentTracking: x,
		isPaymentPending: L,
		isPaymentFailed: F,
		isPaymentSuccessful: P,
		isTrackingFatal: I,
		trackingPhase: c.phase,
		refreshPaymentTracking: R
	}), [
		M,
		F,
		L,
		P,
		I,
		ee,
		k,
		A,
		j,
		te,
		R,
		S,
		x,
		c.phase
	]);
	return /* @__PURE__ */ X(yP.Provider, {
		value: ne,
		children: e
	});
}, CP = () => K(yP), wP = ({ paymentId: e }) => !!e, TP = () => {
	let e = wP(CP()), t = K(bP), r = vb();
	Cl(r?.subscribe ?? (() => () => void 0), r?.getSnapshot ?? (() => null), r?.getSnapshot ?? (() => null));
	let i = K(gb);
	return e || t || n(i).length > 0 || !!r?.isCreationBlocked();
};
// src/ui/I18nTextSlot.tsx
function EP({ children: e, className: t }) {
	let { isTranslationVisible: n } = e8();
	return e == null ? null : /* @__PURE__ */ X("span", {
		"data-pc-ui": "",
		className: H("transition-opacity duration-150", n ? "opacity-100" : "opacity-0", t),
		children: e
	});
}
// src/ui/CashierHeader.tsx
var eF = (e) => typeof e == "string" || typeof e == "number" ? /* @__PURE__ */ X(EP, { children: e }) : e;
function tF({ title: e, subtitle: t, presentationTitle: n, presentationSubtitle: r, variant: i = "default", layout: a = "stacked", ...o }) {
	let s = fM(e), c = fM(t), l = n ?? (s ? h(s) : void 0), u = r ?? (c ? h(c) : void 0);
	return /* @__PURE__ */ X(ei, {
		...o,
		title: e && eF(e),
		subtitle: t && eF(t),
		subtitleAs: typeof t == "string" || typeof t == "number" ? "p" : "div",
		variant: i,
		layout: a,
		renderTitleBlock: (e) => /* @__PURE__ */ X(mM, {
			id: "header",
			model: {
				...l ? { title: l } : {},
				...u ? { subtitle: u } : {},
				variant: i,
				layout: a,
				hasLeading: !!o.leading,
				hasTrailing: !!o.trailing
			},
			actions: tN,
			children: e
		})
	});
}
// src/ui/SubContainer.tsx
function nF({ title: e, subtitle: t, header: n, ...r }) {
	let { resolveTextKey: i, translateKey: a } = Eb(), o = n ?? (e || t ? /* @__PURE__ */ X(tF, {
		title: typeof e == "string" ? a(e) : e,
		subtitle: typeof t == "string" ? a(t) : t,
		presentationTitle: typeof e == "string" ? i(e) : void 0,
		presentationSubtitle: typeof t == "string" ? i(t) : void 0
	}) : null);
	return /* @__PURE__ */ X(fC, {
		...r,
		header: o
	});
}
// src/presentation/StateScreen.tsx
function rF({ busy: e = !1, children: t, id: n, message: r, messageKey: i, paymentStatus: a, onGoBack: o, onRetry: s, overrideEnabled: c = !0, title: l, titleKey: u }) {
	let { resolveTextKey: d } = Eb(), { createAction: f, revision: p } = eN(q(() => ({
		kind: "screen",
		id: n,
		scope: "content"
	}), [n])), m = q(() => ({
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
	]), g = q(() => ({
		screen: n,
		revision: p,
		busy: e,
		title: u ? d(u) : h(l),
		...r ? { message: i ? d(i) : h(r) } : {},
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
	return /* @__PURE__ */ X(xM, {
		id: n,
		paymentStatus: a,
		model: g,
		actions: m,
		overrideEnabled: c,
		frame: hl(t) && t.type === nF ? (e) => dl(t, { children: e }) : (e) => /* @__PURE__ */ X("div", {
			"data-pc-ui": "",
			className: "flex min-h-0 w-full flex-1 flex-col overflow-y-auto scroll-fade-y",
			children: e
		}),
		children: hl(t) && t.type === nF ? t.props.children : t
	});
}
var iF = "animate-[pc-cashier-fullscreen-content-reveal_180ms_ease-out_both]", aF = () => typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches, oF = () => {
	let [e, t] = Y(aF);
	return yl(() => {
		if (typeof window > "u" || typeof window.matchMedia != "function") return;
		let e = window.matchMedia("(prefers-reduced-motion: reduce)"), n = () => {
			t(e.matches);
		};
		return e.addEventListener("change", n), () => {
			e.removeEventListener("change", n);
		};
	}, []), e;
};
function sF({ label: e = "Loading payment methods", labelKey: t, message: n, messageKey: r, testId: i = "cashier-fullscreen-loading", loaderSlot: a = "cashier-fullscreen-logo-loader", delayMs: o = 180, onVisibleChange: s, presentationScreen: c = "loading" }) {
	let [l, u] = Y(!1), d = G((e) => {
		u(e), s?.(e);
	}, [s]);
	return /* @__PURE__ */ X(rF, {
		id: c,
		title: e,
		titleKey: t,
		message: n,
		messageKey: r,
		busy: !0,
		overrideEnabled: l,
		children: /* @__PURE__ */ X(oC, {
			label: e,
			message: n,
			testId: i,
			delayMs: o,
			iconSlot: a,
			onVisibleChange: d
		})
	});
}
function cF({ label: e = "Loading payment methods", labelKey: t, message: n, messageKey: r, testId: i = "cashier-fullscreen-loading", loaderSlot: a = "cashier-fullscreen-logo-loader", delayMs: o = 180, onVisibleChange: s, presentationScreen: c = "loading" }) {
	let l = rN(c);
	return c !== "processing" && !l ? /* @__PURE__ */ X(oC, {
		label: e,
		message: n,
		testId: i,
		delayMs: o,
		iconSlot: a,
		onVisibleChange: s
	}) : /* @__PURE__ */ X(sF, {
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
function lF({ isLoading: e, concealed: t, children: n, loaderLabel: r, loaderLabelKey: i, loaderMessage: a, loaderMessageKey: o, loaderTestId: s, loaderSlot: c, loaderDelayMs: l }) {
	let [u, d] = Y(0), f = oF(), p = G((e) => {
		e && d((e) => e + 1);
	}, []);
	return e ? t ? null : /* @__PURE__ */ X(cF, {
		label: r,
		labelKey: i,
		message: a,
		messageKey: o,
		testId: s,
		loaderSlot: c,
		delayMs: l,
		onVisibleChange: p
	}) : /* @__PURE__ */ X("div", {
		"data-pc-ui": "",
		"data-slot": "cashier-fullscreen-content-reveal",
		hidden: t || void 0,
		style: t ? { display: "none" } : void 0,
		className: H("pc-geometry pc-cashier__fullscreen-content-reveal flex min-h-full w-full flex-1 self-stretch flex-col", u > 0 && !f && iF),
		children: n
	}, u);
}
function uF({ isLoading: e, children: t, loaderLabel: n, loaderLabelKey: r, loaderTestId: i, loaderSlot: a }) {
	let o = J(null);
	return Sl(() => {
		let t = o.current;
		t && (e ? t.setAttribute("inert", "") : t.removeAttribute("inert"));
	}, [e]), /* @__PURE__ */ Z("div", {
		"data-pc-ui": "",
		"data-testid": "cashier-fullscreen-loading-overlay",
		"data-state": e ? "loading" : "ready",
		"aria-busy": e || void 0,
		className: e ? "relative flex h-full min-h-0 w-full flex-1" : "contents",
		children: [/* @__PURE__ */ X("div", {
			"data-pc-ui": "",
			ref: o,
			"data-testid": "cashier-fullscreen-loading-overlay-content",
			"aria-hidden": e || void 0,
			className: e ? "invisible flex h-full min-h-0 w-full flex-1 flex-col" : "contents",
			children: t
		}), e && /* @__PURE__ */ X("div", {
			"data-pc-ui": "",
			className: H("absolute inset-0 z-50 flex", "bg-[var(--pc-resolved-theme-surface)]"),
			children: /* @__PURE__ */ X(cF, {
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
var dF = ({ uiComboView: e }) => e, fF = ({ uiComboView: e, lockAmount: t, method: n }) => dF({
	uiComboView: e,
	lockAmount: t
}) ? "/combo" : `/pts/${n}`, pF = (e) => e.uiComboView && e.lockAmount ? "/" : dF(e) ? "/combo" : e.gotoPaymentType ? e.uiBonuses && f2(e.uiBonusesStyle) && a3(e.bonuses) ? "/bonus" : `/pt/${encodeURIComponent(e.gotoPaymentType)}` : `/pts/${e.method}`, mF = 3e4, hF = 50, gF = "data-pc-provider-script-resource", _F = "data-pc-provider-script-resource-state", vF = /* @__PURE__ */ new WeakMap(), yF = (e, t) => {
	if (!e.isReady) return !1;
	try {
		return e.isReady(t);
	} catch {
		return !1;
	}
}, bF = (e, t) => Array.from(e.scripts).find((e) => e.src === t && e.getAttribute(_F) !== "failed"), xF = (e) => e.head, SF = ({ definition: e, doc: t, script: n, cache: r }) => {
	let i = n.src, a = bF(t, i), o = a ?? n, s = !a;
	s && (o.setAttribute(gF, ""), o.setAttribute(_F, "loading"));
	let c, l, u = { promise: new Promise((e, t) => {
		c = e, l = t;
	}) };
	r.set(i, u);
	let d = !1, f = () => {
		o.removeEventListener("load", h), o.removeEventListener("error", g), clearTimeout(_), v !== void 0 && clearInterval(v);
	}, p = () => {
		d || (d = !0, f(), o.setAttribute(_F, "loaded"), c?.());
	}, m = (t) => {
		d || (d = !0, f(), r.get(i) === u && r.delete(i), o.setAttribute(_F, "failed"), s && o.remove(), l?.(/* @__PURE__ */ Error(`Provider script ${e.id} ${t}`)));
	};
	function h() {
		p();
	}
	function g() {
		m("failed to load");
	}
	o.addEventListener("load", h), o.addEventListener("error", g);
	let _ = setTimeout(() => {
		m(`did not load within ${mF.toString()}ms`);
	}, mF), v = a && e.isReady ? setInterval(() => {
		yF(e, t) && p();
	}, hF) : void 0;
	return o.getAttribute(_F) === "loaded" || a && yF(e, t) ? p() : s && xF(t).appendChild(o), u;
}, CF = (e, t, n) => {
	let r = n.src;
	if (!r) return Promise.resolve();
	let i = vF.get(t) ?? /* @__PURE__ */ new Map();
	vF.has(t) || vF.set(t, i);
	let a = i.get(r);
	return a ? a.promise : SF({
		definition: e,
		doc: t,
		script: n,
		cache: i
	}).promise;
}, wF = "https://pay.google.com/gp/p/js/pay.js", TF = /* @__PURE__ */ new Set(/* @__PURE__ */ "en.ar.bg.ca.cs.da.de.el.es.et.fi.fr.hr.id.it.ja.ko.ms.nl.no.pl.pt.ru.sk.sl.sr.sv.th.tr.uk.vi.zh".split(".")), EF = /* @__PURE__ */ new Set(["PAN_ONLY", "CRYPTOGRAM_3DS"]), eI = /* @__PURE__ */ new Set([
	"AMEX",
	"DISCOVER",
	"INTERAC",
	"JCB",
	"MASTERCARD",
	"VISA"
]), tI = /^wt_[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i, nI = (e) => typeof e == "object" && !!e && !Array.isArray(e), rI = (e) => typeof e == "string" && e.length > 0 && e === e.trim(), iI = (e, t) => Array.isArray(e) && e.length > 0 && e.every((e) => typeof e == "string" && t.has(e)), aI = (e) => {
	if (!nI(e) || e.type !== "CARD") return null;
	let { parameters: t, tokenizationSpecification: n } = e;
	if (!nI(t) || !iI(t.allowedAuthMethods, EF) || !iI(t.allowedCardNetworks, eI) || t.billingAddressRequired !== !0 || !nI(t.billingAddressParameters) || t.billingAddressParameters.format !== "MIN" || !nI(n) || n.type !== "PAYMENT_GATEWAY" || !nI(n.parameters)) return null;
	let r = n.parameters, { gateway: i } = r;
	if (!rI(i)) return null;
	let a = Object.entries(r);
	return a.every((e) => rI(e[1])) ? (a.sort(([e], [t]) => e.localeCompare(t)), {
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
}, oI = (e) => {
	if (!nI(e) || e.type !== "googlepay" || e.tokenUrl !== "/wallet-token") return null;
	let { environment: t } = e;
	if (t !== "TEST" && t !== "PRODUCTION") return null;
	let n = e.paymentRequest;
	if (!nI(n) || n.apiVersion !== 2 || n.apiVersionMinor !== 0 || !Array.isArray(n.allowedPaymentMethods) || n.allowedPaymentMethods.length !== 1 || !nI(n.merchantInfo)) return null;
	let r = aI(n.allowedPaymentMethods[0]);
	if (!r) return null;
	let { merchantId: i, merchantName: a } = n.merchantInfo;
	if (i !== void 0 && !rI(i) || a !== void 0 && !rI(a) || t === "PRODUCTION" && i === void 0) return null;
	let o = n.transactionInfo;
	if (o !== void 0 && !nI(o)) return null;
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
}, sI = (e, t) => {
	if (!/^[A-Z]{3}$/.test(t) || ie(t)) return null;
	let n = e.trim();
	if (n.length > 128 || !/^\d+(?:\.\d+)?$/.test(n)) return null;
	let r = B(n);
	if (r.coefficient <= 0n) return null;
	let i = se(r), [a, o = ""] = i.split("."), s = Math.min(2, te(t));
	return a.length > 20 || o.length > s ? null : {
		amount: o.length === 1 ? `${i}0` : i,
		currency: t
	};
}, cI = (e) => e.defaultView?.google?.payments?.api?.PaymentsClient, lI = (e) => {
	let { permissionsPolicy: t, featurePolicy: n } = e;
	return !!e.defaultView?.isSecureContext && (t ?? n)?.allowsFeature("payment") !== !1;
}, uI = (e, t) => (n, { buttonType: r = "pay", colour: i, locale: a, radius: o, onClick: s }) => {
	let c = !0, l = a.split("-")[0].toLowerCase(), u = l === "nb" ? "no" : l, d = n.getRootNode();
	try {
		let a = TF.has(u) ? u : void 0, l = e.createButton({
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
}, dI = (e, t) => {
	let n = e;
	return { handoff: async ({ client: e, merchantId: r, signal: i }) => {
		let a = n;
		if (n = void 0, !a || i.aborted) throw Error("Google Pay handoff failed");
		try {
			let n = (await fp({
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
			if (typeof n == "string" && tI.test(n)) return { walletToken: n };
		} catch {}
		throw Error("Google Pay handoff failed");
	} };
}, fI = (e, t) => (n) => {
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
			if (!nI(e) || !nI(e.paymentMethodData) || !nI(e.paymentMethodData.tokenizationData) || e.paymentMethodData.tokenizationData.type !== "PAYMENT_GATEWAY" || !rI(e.paymentMethodData.tokenizationData.token)) throw Error("Google Pay approval failed");
			return dI(e, n);
		}, (e) => {
			if (nI(e) && e.statusCode === "CANCELED") return null;
			throw Error("Google Pay approval failed");
		});
	} catch {
		return Promise.reject(/* @__PURE__ */ Error("Google Pay approval failed"));
	}
}, pI = async (e, { environment: t, request: n }) => {
	if (!lI(e)) return null;
	try {
		let r = e.createElement("script");
		r.src = wF, r.async = !0, await CF({
			id: "Google Pay",
			isReady: (e) => !!cI(e)
		}, e, r);
		let i = cI(e);
		if (!i) throw Error("Google Pay SDK is unavailable");
		let a = new i({ environment: t }), { apiVersion: o, apiVersionMinor: s, allowedPaymentMethods: c } = n, l = await a.isReadyToPay({
			apiVersion: o,
			apiVersionMinor: s,
			allowedPaymentMethods: structuredClone(c)
		});
		if (!nI(l) || typeof l.result != "boolean") throw Error("Invalid Google Pay readiness response");
		return l.result ? {
			mountButton: uI(a, n),
			open: fI(a, n)
		} : null;
	} catch {
		throw Error("Google Pay readiness failed");
	}
}, mI = (e, t) => ({
	queryKey: ["cashier-browser-wallet", t?.key],
	queryFn: () => e && t ? pI(e, t) : null,
	enabled: !!(e && t),
	retry: 1,
	retryOnMount: !1,
	refetchOnWindowFocus: !1,
	refetchOnReconnect: !1,
	staleTime: 1e400
}), hI = (e) => aP(mI(mN(), e)), gI = (e) => {
	let t = mN(), { descriptors: n, walletKeysByRow: r } = q(() => {
		let t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map();
		for (let r of e) {
			if (!v_(r)) continue;
			let e = oI(r.wallet);
			n.set(r, e?.key), e && t.set(e.key, e);
		}
		return {
			descriptors: [...t.values()],
			walletKeysByRow: n
		};
	}, [e]), i = G((e) => ({
		readyWalletKeys: n.flatMap(({ key: t }, n) => e[n]?.data ? [t] : []),
		pendingWalletKeys: n.flatMap(({ key: t }, n) => e[n]?.isPending ? [t] : [])
	}), [n]), { readyWalletKeys: a, pendingWalletKeys: o } = rP({
		queries: n.map((e) => mI(t, e)),
		combine: i
	});
	return {
		selectablePaymentTypes: q(() => {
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
		pendingWalletPaymentTypes: q(() => {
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
}, _I = [
	"pan",
	"expiryDate",
	"csc"
];
function vI() {
	let e = gP(), t = bp(), n = TP(), { resolveTextKey: r } = Eb(), { merchantId: i, method: a, userId: o, sessionId: s, currency: c, fetchConfig: l, extraAttributes: u, debug: d, currencyFormatOptions: f, uiPaymentTypesSort: p, gotoPaymentType: m, selectedPaymentType: h, paymentTypeSelectionInvalidated: g, hasAppliedGotoPaymentType: _, setCashierState: v } = K(gb), y = J(null), b = J(null), { data: x, isLoading: S, isError: C, refetch: w } = aP({
		...cv({
			merchantId: i,
			method: a,
			userId: o,
			sessionId: s,
			currency: c,
			fetchConfig: l,
			extraAttributes: u,
			debug: d,
			currencyFormatOptions: f
		}, e),
		...t ? { enabled: !1 } : {}
	}), T = n ? t?.readLockedPaymentTypes() ?? x : x, E = q(() => av(x0(T?.paymentTypes ?? [], a), T?.sections, p), [
		a,
		T?.paymentTypes,
		T?.sections,
		p
	]), D = E.paymentTypes, { selectablePaymentTypes: O, pendingWalletPaymentTypes: ee, isWalletReadinessPending: k } = gI(D), A = q(() => O.length === D.length ? E : av(O, T?.sections, p), [
		D.length,
		E,
		T?.sections,
		O,
		p
	]), j = q(() => A.groups?.map(({ nameKey: e, ...t }) => ({
		...t,
		label: r(e)
	})), [A.groups, r]), M = x !== void 0, N = q(() => new Map(D.map((e) => {
		let t = e.fields?.filter(({ id: e }) => e && !_I.includes(e)), n = e.fields?.filter(({ id: e }) => e && _I.includes(e));
		return [e, {
			...e,
			fields: t,
			hfFields: n
		}];
	})), [D]), P = x?.currency, F = x?.pciTenantId;
	yl(() => {
		P && v((e) => e.currency === P ? e : {
			...e,
			currency: P
		});
	}, [P, v]), yl(() => {
		y.current !== a && (y.current = a, b.current = a);
	}, [a]), yl(() => {
		if (n || !h || !M) return;
		let t = a;
		if (!D.every((e) => e.method === t)) return;
		let r = nv(D, h);
		if (r && !v0(r)) {
			let e = _0(r);
			v((t) => t.selectedPaymentType === e ? t : {
				...t,
				selectedPaymentType: e
			});
		} else v((t) => t.selectedPaymentType === h ? {
			...t,
			selectedPaymentType: null,
			selectedBonusCode: null,
			paymentFormDraft: null,
			comboViewFormDraft: null,
			paymentTypeSelectionInvalidated: ov(e, {
				merchantId: i,
				method: a,
				userId: o,
				sessionId: s
			}, h)
		} : t);
	}, [
		M,
		e,
		i,
		o,
		s,
		n,
		a,
		D,
		h,
		v
	]), yl(() => {
		if (n || g || !b.current || b.current !== a || D.length === 0) return;
		let e = a;
		if (!D.every((t) => t.method === e)) return;
		if (h || !m || _) {
			b.current = null;
			return;
		}
		let t = nv(D, m);
		if (!t || v0(t)) {
			b.current = null;
			return;
		}
		let r = _0(t);
		v((e) => e.selectedPaymentType === r ? e : {
			...e,
			selectedPaymentType: r
		}), b.current = null;
	}, [
		m,
		g,
		n,
		_,
		a,
		D,
		h,
		v
	]);
	let I = G((e) => {
		let t = nv(D, e);
		return t ? N.get(t) ?? null : null;
	}, [N, D]);
	return {
		retryPaymentTypes: G(() => {
			t ? t.dispatch({
				type: "retry-bootstrap",
				instanceId: t.getSnapshot().instanceId
			}) : w({ cancelRefetch: !1 });
		}, [w, t]),
		collectors: T?.collectors,
		paymentTypesList: D,
		selectablePaymentTypesList: A.paymentTypes,
		paymentTypeGroups: j,
		getPaymentType: I,
		pciTenantId: F,
		isLoading: S,
		pendingWalletPaymentTypes: ee,
		isWalletReadinessPending: k,
		isError: C,
		hasPaymentTypesResponse: M
	};
}
// src/hooks/useBonuses.ts
var yI = (e) => e ? [
	e.name,
	e.accountId,
	e.method,
	e.type,
	e.service ?? ""
].join("|") : "__none__", bI = (e) => [
	String(e.amount ?? ""),
	String(e.user?.payinCount ?? ""),
	String(e.user?.daysSinceRegistration ?? ""),
	String(e.user?.totalPayinAmount ?? "")
].join("|");
function xI() {
	let { bonuses: e, user: t, initialAmount: n, uiBonuses: r, offers: i, checkout: a } = K(gb), o = q(() => i3(r || i !== void 0 ? e : void 0), [
		e,
		r,
		i
	]), s = q(() => bd(n), [n]), c = q(() => ({
		payinCount: t?.payinCount,
		daysSinceRegistration: t?.daysSinceRegistration,
		totalPayinAmount: t?.totalPayinAmount
	}), [
		t?.daysSinceRegistration,
		t?.payinCount,
		t?.totalPayinAmount
	]), l = G((e) => ({
		amount: i?.some((e) => e.pricing === "merchant") ? bd(a?.eligibilityAmount ?? n) : e?.amount ?? s,
		user: e?.user ?? c
	}), [
		s,
		c,
		i,
		a?.eligibilityAmount,
		n
	]), u = J(/* @__PURE__ */ new Map());
	yl(() => {
		u.current = /* @__PURE__ */ new Map();
	}, [o, l]);
	let d = G((e, t) => {
		let n = l(t), r = [yI(e), bI(n)].join("::"), i = u.current.get(r);
		if (i) return i;
		let a = o3(o, e, n), s = {
			availability: a,
			availableBonuses: a.filter((e) => e.status === "available").map((e) => e.bonus)
		};
		return u.current.set(r, s), s;
	}, [o, l]), f = G((e, t) => d(e, t).availability, [d]), p = G((e, t) => d(e, t).availableBonuses, [d]);
	return {
		bonuses: o,
		getBonusAvailabilityForPaymentType: f,
		getBonusAvailabilityForPaymentTypes: G((e, t, n) => s3(o, e, t, l(n)), [o, l]),
		getAvailableBonusesForPaymentType: p,
		getBonusCountForPaymentType: G((e, t) => p(e, t).length, [p])
	};
}
// src/utils/cashierEntry.ts
var SI = (e, t) => {
	let n = e.fields ?? [], { values: r, resolved: i } = vy(n, t);
	return {
		values: r,
		resolved: i,
		editable: !i || vg(n, r).some((e) => !!e.id && e.id !== "amount" && !e.hidden && e.type !== "display" && e.type !== "qrcode" && d_(e, r).visible)
	};
}, CI = ({ config: e, paymentTypes: t, hasAvailableBonus: n, hasComboOverride: r = !1, hasPendingPaymentTypes: i = !1, pendingWalletPaymentTypes: a = [] }) => {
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
	let l = t.filter((t) => wy(t, e.initialAmount, e).isValid), u = o2(e.uiComboView__PaymentTypes), d = e.gotoPaymentType ?? (e.uiListSelectable ? e.uiPreselectedPaymentType : null), f = d ? nv(t, d) : null;
	if (u && d && !f && !e.gotoPaymentType) {
		let t = nv(a, d);
		if (t?.method === c && wy(t, e.initialAmount, e).isValid) return {
			...o,
			pendingPreselectionId: _0(t)
		};
	}
	if (d && (!f || !l.includes(f))) return e.gotoPaymentType ? {
		kind: "selection",
		route: `/pt/${encodeURIComponent(e.gotoPaymentType)}`
	} : s;
	let p = f ? {
		...o,
		paymentTypeId: _0(f)
	} : o;
	if (u && (t.length > 1 || i)) return p;
	if (l.length === 0) return u ? o : s;
	let m = f ?? (l.length === 1 ? l[0] : null);
	if (!m) return u ? o : s;
	if (!u && !e.gotoPaymentType) return s;
	let h = u2({
		mode: e.uiComboView__PaymentTypes,
		paymentFormEnabled: e.uiComboView__PaymentForm
	}), g = s2(e.uiComboView__PaymentTypes), _ = u && e.uiComboView__PaymentForm && (g || c2(h)), v = SI(m, e.initialAmount), y = (m.fields ?? []).some((e) => [
		"pan",
		"expiryDate",
		"csc"
	].includes(e.id ?? "")) || (m.hfFields?.length ?? 0) > 0;
	if (_ && (y || v.editable || !v.resolved) || e.uiBonuses && !f2(e.uiBonusesStyle) && (g || m2(e.uiBonusesStyle) || _ && (m.fields?.some((e) => e.id !== "amount") || y)) && n(m)) return p;
	let b = _0(m);
	return {
		kind: "selected",
		paymentTypeId: b,
		route: e.uiBonuses && f2(e.uiBonusesStyle) && n(m) ? "/bonus" : `/pt/${encodeURIComponent(b)}`
	};
}, wI = (e, t) => {
	let n = e ?? null;
	return n && t.some((e) => e.code === n) ? n : null;
}, TI = () => {
	let { selectedPaymentType: e, gotoPaymentType: t, hasAppliedGotoPaymentType: n, entryDecision: r, paymentTypeSelectionInvalidated: i, setCashierState: a } = K(gb), o = G((e, t = {}) => {
		a((n) => {
			let r = n.entryDecision;
			if (t.onlyIfPendingPreselection && (r?.pendingPreselectionId !== e || n.selectedPaymentType || n.paymentTypeSelectionInvalidated)) return n;
			let i = r?.pendingPreselectionId ? {
				...r,
				pendingPreselectionId: void 0
			} : r, a = t.availableBonuses === void 0 ? n.selectedBonusCode : wI(n.selectedBonusCode, t.availableBonuses);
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
		clearPaymentSelection: G(() => {
			a((e) => e.selectedPaymentType === null && !e.selectedBonusCode ? e : {
				...e,
				selectedPaymentType: null,
				selectedBonusCode: null,
				paymentFormDraft: null,
				comboViewFormDraft: null
			});
		}, [a]),
		ensureDefaultSelection: G((a) => {
			if (e || i || r?.pendingPreselectionId) return;
			let s = t && !n ? rv(a, t) : null, c = null;
			if (s) c = _0(s);
			else {
				let e = a.find((e) => !v0(e));
				e && (c = _0(e));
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
export { uj as $, S1 as $n, pp as $r, b3 as $t, oP as A, a2 as An, ig as Ar, tC as At, sN as B, l0 as Bn, gm as Br, E6 as Bt, CP as C, h2 as Cn, Cg as Cr, ik as Ct, dP as D, t2 as Dn, xg as Dr, gC as Dt, fP as E, v2 as En, Tg as Er, xC as Et, gN as F, hy as Fn, ah as Fr, _b as Ft, xM as G, _0 as Gn, rm as Gr, s6 as Gt, cM as H, y0 as Hn, im as Hr, m6 as Ht, uN as I, sv as In, rh as Ir, vb as It, iM as J, o0 as Jn, xp as Jr, o6 as Jt, mM as K, v0 as Kn, ym as Kr, x3 as Kt, lN as L, cv as Ln, em as Lr, gb as Lt, xN as M, Ty as Mn, wg as Mr, wb as Mt, bN as N, xy as Nn, yh as Nr, e8 as Nt, cP as O, wy as On, bg as Or, SC as Ot, fN as P, by as Pn, uh as Pr, Eb as Pt, rN as Q, s1 as Qn, up as Qr, t6 as Qt, cN as R, lv as Rn, sm as Rr, fb as Rt, TP as S, o2 as Sn, fg as Sr, gk as St, gP as T, u2 as Tn, Eg as Tr, gD as Tt, uM as U, m0 as Un, Ep as Ur, S6 as Ut, hj as V, c0 as Vn, am as Vr, w6 as Vt, yj as W, p0 as Wn, cm as Wr, f6 as Wt, iN as X, e0 as Xn, bp as Xr, a6 as Xt, eN as Y, nv as Yn, yp as Yr, c6 as Yt, nN as Z, c1 as Zn, _p as Zr, l6 as Zt, nF as _, f2 as _n, t_ as _r, iA as _t, vI as a, xd as ai, c3 as an, t1 as ar, xA as at, xP as b, l2 as bn, Sg as br, wk as bt, sI as c, pu as ci, n4 as cn, e1 as cr, hA as ct, fF as d, iu as di, C2 as dn, v_ as dr, cA as dt, lp as ei, a3 as en, b1 as er, dj as et, pF as f, su as fi, w2 as fn, __ as fr, uA as ft, rF as g, tu as gi, c2 as gn, r_ as gr, oA as gt, uF as h, nu as hi, y2 as hn, d_ as hr, sA as ht, xI as i, vd as ii, h3 as in, i1 as ir, SA as it, aP as j, Sy as jn, og as jr, ES as jt, sP as k, i2 as kn, ag as kr, iC as kt, CF as l, mu as li, t4 as ln, a1 as lr, gA as lt, lF as m, ru as mi, b2 as mn, p_ as mr, fA as mt, TI as n, cp as ni, i3 as nn, m1 as nr, rj as nt, hI as o, bd as oi, a4 as on, n1 as or, bA as ot, cF as p, uu as pi, g2 as pn, f_ as pr, dA as pt, tN as q, av as qn, Sp as qr, E3 as qt, CI as r, Sf as ri, u3 as rn, h1 as rr, nj as rt, oI as s, yd as si, r4 as sn, r1 as sr, yA as st, wI as t, sp as ti, o4 as tn, T1 as tr, tj as tt, dF as u, gd as ui, e4 as un, w_ as ur, lA as ut, tF as v, p2 as vn, vg as vr, rA as vt, hP as w, d2 as wn, dg as wr, bD as wt, SP as x, s2 as xn, pg as xr, bk as xt, EP as y, m2 as yn, ug as yr, eA as yt, oN as z, s0 as zn, om as zr, T6 as zt };
