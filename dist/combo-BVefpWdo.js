/* CASHIER_CORE_CRYPTO_SELECT=0 */
import { B as e, Dt as t, Et as n, F as r, H as i, K as a, L as o, M as s, N as c, Ot as l, P as u, j as ee, tt as d, wt as te, z as ne } from "./purchase-i0xtX9tk.js";
import { CashierMethods as re, CashierSuggestAction as f } from "./types/CashierConfig.js";
import { A as p, At as m, Cn as ie, Dn as ae, G as h, Gn as g, I as oe, Kn as se, Lt as ce, N as le, On as ue, Ot as de, Pt as fe, Q as _, Qr as pe, S as me, Sn as he, T as ge, Tn as _e, Un as et, Wn as v, Xn as tt, Y as nt, Yn as rt, _n as it, _r as y, a as at, ai as b, bn as ot, di as st, dn as ct, dr as lt, dt as x, ei as ut, en as dt, f as S, fi as ft, fn as pt, ft as mt, gn as ht, i as C, ii as gt, j as _t, jn as en, lt as tn, m as nn, mn as rn, mt as an, n as on, nt as sn, oi as cn, pi as ln, pn as un, pt as dn, rt as fn, ut as pn, v as mn, vn as hn, vt as gn, xn as _n, y as er, yn as tr, yt as nr } from "./usePaymentSelection-BACuRrvV.js";
import { En as rr } from "./scrollable-DjWVZ4ir.js";
import { C as ir, E as ar, M as or, N as sr, P as cr, a as lr, at as w, b as ur, c as dr, d as fr, f as T, g as pr, h as mr, i as hr, j as gr, l as _r, m as E, n as ei, o as ti, p as ni, q as ri, r as ii, s as ai, t as oi, u as si, v as ci, w as li, wt as ui, y as di, yt as fi, z as D } from "./PaymentTypeSelectionNotice-CVZyW8Za.js";
import { g as pi, m as mi, rt as hi, s as gi, u as _i, v as ea, y as ta } from "./CircularProgress-BJWBFhh_.js";
import { Di as na, i as ra, ki as O, yi as ia } from "./useCopyToClipboard-DPzertaA.js";
import { C as aa, E as oa, T as k, j as sa } from "./previewScope-CcxctrpR.js";
import { m as ca, y as la } from "./PaymentAccordionView-DPOXDEhv.js";
import { c as ua } from "./uiTheme-BvYnAb1f.js";
import { n as A, t as da } from "./QuickPaymentAmountView-BMmB2iEU.js";
import { t as fa } from "./fileRoute-DFkd5Jxg.js";
import { t as j } from "./CashierEntry-DYIXdraT.js";
import { cloneElement as pa, createContext as ma, useCallback as M, useContext as ha, useEffect as N, useMemo as P, useReducer as ga, useRef as _a, useState as eo } from "react";
import { Fragment as to, jsx as F, jsxs as I } from "react/jsx-runtime";
import { createPortal as no } from "react-dom";
// src/utils/pendingWithdrawals.ts
var ro = 1, io = 100, L = /* @__PURE__ */ new Set([
	"pending_approval",
	"pending_delayed_approval",
	"pending_dual_approval"
]), R = (e) => {
	if (!e) return null;
	let t = Number(e.value);
	if (typeof e.currency != "string") return null;
	let n = e.currency.trim().toUpperCase();
	return !Number.isFinite(t) || !n ? null : {
		value: t,
		currency: n
	};
}, ao = (e) => {
	if (!L.has(e.subStatus)) return null;
	let t = R(e.amount);
	return t === null ? null : {
		...e,
		amountValue: t.value,
		amountCurrency: t.currency
	};
}, oo = (e) => (e ?? []).flatMap((e) => {
	let t = ao(e);
	return t ? [t] : [];
}), so = async (e, t, n) => {
	let { data: r, error: i } = await ut({
		client: t,
		query: {
			...e,
			method: "payout",
			page: ro,
			pageSize: io
		},
		cache: "no-store",
		signal: n
	});
	if (i) throw Error("Failed to fetch pending withdrawal history.");
	return {
		payments: oo(r?.payments),
		totalItems: r?.totalItems ?? 0,
		totalPages: r?.totalPages ?? 0,
		currentPage: r?.currentPage ?? ro,
		pageSize: r?.pageSize ?? io
	};
}, z = async ({ client: e, merchantId: t, userId: n, sessionId: r, paymentId: i, signal: a }) => {
	let { data: o, error: s } = await pe({
		client: e,
		signal: a,
		path: { paymentId: i },
		query: {
			merchantId: t,
			userId: n,
			sessionId: r
		}
	});
	if (s) {
		let e = "Failed to cancel pending withdrawal.";
		throw s instanceof Error ? e = s.message : typeof s == "object" && "error" in s && typeof s.error == "string" && (e = s.error), Error(e);
	}
	return o;
}, co = (e) => e.length === 0 ? null : ["pending-withdrawal-cancellation", ...e.map((e) => [
	e.paymentId,
	e.amountValue,
	e.amountCurrency,
	e.subStatus
].join(":"))].join("|"), lo = (e) => {
	let t = /* @__PURE__ */ new Map();
	for (let n of e) t.set(n.amountCurrency, (t.get(n.amountCurrency) ?? 0) + n.amountValue);
	return [...t].map(([e, t]) => ({
		currency: e,
		amount: t
	}));
};
// ../ui-foundation/src/lib/icons/InteractivePromptReadyIcon.tsx
function uo({ className: e, strokeWidth: t = na }) {
	return /* @__PURE__ */ F(ia, {
		"data-pc-ui": "",
		size: 20,
		"aria-hidden": "true",
		focusable: "false",
		className: e,
		strokeWidth: t
	});
}
// ../ui-foundation/src/lib/icons/CheckCircleIcon.tsx
function fo({ className: e, strokeWidth: t = na }) {
	return /* @__PURE__ */ F(ia, {
		"data-pc-ui": "",
		size: 16,
		"aria-hidden": "true",
		focusable: "false",
		className: e,
		strokeWidth: t
	});
}
// ../cashier-ui/src/PendingWithdrawalListView.tsx
function po({ items: e, onSelect: t, isDisabled: n = !1, focusPaymentId: r = null, isFocusRestoreActive: i = !1 }) {
	let a = _a(null);
	return N(() => {
		if (!i || !r) return;
		let e = a.current;
		if (!e) return;
		let t = () => {
			e.isConnected && e.focus({ preventScroll: !0 });
		};
		if (typeof window > "u" || typeof window.requestAnimationFrame != "function") {
			t();
			return;
		}
		let n = null, o = window.requestAnimationFrame(() => {
			n = window.requestAnimationFrame(t);
		});
		return () => {
			window.cancelAnimationFrame(o), n !== null && window.cancelAnimationFrame(n);
		};
	}, [r, i]), /* @__PURE__ */ F(ui, {
		inDrawer: !0,
		children: e.map(({ id: e, amount: i, supportingText: o }) => {
			let s = [i, o].filter(Boolean).join(", ");
			return /* @__PURE__ */ F(aa, {
				render: /* @__PURE__ */ F("button", {
					"data-pc-ui": "",
					ref: e === r ? a : void 0,
					type: "button",
					disabled: n
				}),
				variant: "outline",
				size: "sm",
				"data-pc-slot": "pending-withdrawal-item",
				style: {
					...ua({
						appearance: "outline",
						disabled: n
					}),
					"--pc-resolved-item-radius": "var(--pc-radius-pending-withdrawal,var(--pc-radius-list-item,var(--pc-radius-2xl)))"
				},
				className: O(hi, !n && "hover:[background:var(--pc-resolved-item-background-hover)] hover:text-[var(--pc-resolved-item-text-hover)] active:[background:var(--pc-resolved-item-background-active)] active:text-[var(--pc-resolved-item-text-active)]", "text-start focus-visible:border-[var(--pc-color-button-focus-ring,var(--pc-color-input-focus-ring))] focus-visible:ring-[length:var(--pc-size-button-focus-ring,3px)] focus-visible:ring-[var(--pc-color-button-focus-ring,var(--pc-color-input-focus-ring))] disabled:cursor-not-allowed disabled:opacity-55"),
				"aria-label": s || void 0,
				onClick: () => {
					t(e);
				},
				children: /* @__PURE__ */ I(k, {
					render: /* @__PURE__ */ F("span", { "data-pc-ui": "" }),
					children: [/* @__PURE__ */ F(sa, {
						render: /* @__PURE__ */ F("span", { "data-pc-ui": "" }),
						className: "line-clamp-none min-w-0 break-words text-[var(--pc-resolved-item-title)]",
						children: i
					}), o && /* @__PURE__ */ F(oa, {
						render: /* @__PURE__ */ F("span", { "data-pc-ui": "" }),
						className: "line-clamp-none min-w-0 break-words text-[var(--pc-resolved-item-description)]",
						children: o
					})]
				})
			}, e);
		})
	});
}
// src/components/Amount.tsx
var B = (e, t, n) => e && e !== t ? e : n;
function mo({ value: e, onChange: t, currency: n, locale: r, formatOptions: i, limits: a, ...o }) {
	let s = de(), { translateKey: c } = fe(), l = e.length > 0 ? e : "", { currencyFormatter: u } = nr(n, r, i), ee = P(() => ft(l, u) || l, [u, l]), d = P(() => {
		if (!l) return null;
		let e = Number(l);
		return !Number.isFinite(e) || u && u.format(e) !== ee ? null : e;
	}, [
		u,
		l,
		ee
	]), te = a?.min ?? "", ne = a?.max ?? "", re = te ? ln(te, u, void 0, r) || te : "", f = ne ? ln(ne, u, void 0, r) || ne : "", p = P(() => {
		if (!u || typeof u.resolvedOptions != "function") return null;
		let { locale: e, notation: t, ...n } = u.resolvedOptions(), r = { ...n };
		return t !== "scientific" && t !== "engineering" && (r.notation = t), {
			locales: e,
			format: r,
			suffix: u.currencyCodeSuffix || void 0
		};
	}, [u]), m = c("field.amount.label"), ie = B(c("field.limits.min.label"), "field.limits.min.label", "Min"), ae = B(c("field.limits.max.label"), "field.limits.max.label", "Max"), h = M((n) => {
		t(gt(e, n));
	}, [t, e]), g = b(e, a);
	return /* @__PURE__ */ F(A, {
		helper: o.helper,
		onSubmit: o.onSubmit,
		canSubmit: o.canSubmit,
		inputRef: o.inputRef,
		clearOnFocus: o.clearOnFocus,
		errorMessage: o.errorMessage,
		errorDescriptionId: o.errorDescriptionId,
		invalid: o.invalid,
		reserveErrorSpace: o.reserveErrorSpace,
		showMeta: o.showMeta,
		reserveEmptyLimitMetaSpace: o.reserveEmptyLimitMetaSpace,
		align: o.align,
		animateValueChange: o.animateValueChange,
		disabled: o.disabled,
		onFocusChange: o.onFocusChange,
		value: e,
		onChange: t,
		onEdit: h,
		formattedValue: ee,
		numericValue: d,
		numberFlowConfig: p,
		formattedMinLimit: re,
		formattedMaxLimit: f,
		amountLabel: m,
		minLimitLabel: ie,
		maxLimitLabel: ae,
		isOutOfRange: g.isOutOfRange,
		attributes: (e) => ({
			...s.attrs(e),
			id: s.id(e)
		})
	});
}
// src/components/PaymentTypePicker.tsx
function ho({ animationStyle: e, bonusEvaluationContext: t, floating: n = !0, isPaymentTypeDisabled: r }) {
	let i = me(), { entryDecision: a, uiComboView: o, uiComboView__PaymentTypes: s, onPaymentTypeSelected: c, uiAccountDelete: l } = ha(ce), { translateKey: u } = fe(), { paymentTypesList: ee, selectablePaymentTypesList: d, paymentTypeGroups: te } = at(), { getBonusCountForPaymentType: ne, getAvailableBonusesForPaymentType: re } = C(), { selectedPaymentType: f, selectPaymentType: p, ensureDefaultSelection: m } = on(), { requestAccountDelete: ie, actionConfirmationModal: ae } = fr();
	N(() => {
		o && _n(s) && m(d);
	}, [
		m,
		d,
		o,
		s
	]);
	let h = P(() => rt(ee, f), [ee, f]), oe = d.length > 0 || !!h, le = !!(h || a?.pendingPreselectionId), ue = d.length > 1 || le && d.some((e) => e !== h), de = o && _n(s) && ue && !i, _ = P(() => h ? et(h) : null, [h]), pe = P(() => {
		if (!h) return null;
		let e = ne(h, t), n = g(h);
		return e > 0 ? /* @__PURE__ */ F(E, {
			count: e,
			domSlug: n
		}) : null;
	}, [
		t,
		ne,
		h
	]), he = u("cta.choose_payment_type"), ge = u("cta.interactive_prompt.choose_payment_type.title"), _e = u("account.delete.title"), v = h?.name ?? "cta.choose_payment_type", tt = h ? g(h) : v, nt = M((e, t) => {
		if (i) return;
		let n = rt(d, e);
		n && !se(n) && !r(n) && (p(g(n), { availableBonuses: re(n) }), c && c(n)), t();
	}, [
		re,
		i,
		r,
		c,
		d,
		p
	]), it = M((e) => l && e.accountId ? /* @__PURE__ */ F(ra, {
		size: "sm",
		variant: "neutral",
		appearance: "ghost",
		"aria-label": _e,
		disabled: i,
		onClick: () => {
			ie(e);
		},
		iconOnly: !0,
		label: _e,
		leadingIcon: /* @__PURE__ */ F(rr, {})
	}) : null, [
		_e,
		i,
		ie,
		l
	]);
	return /* @__PURE__ */ F(si, {
		domScope: "payment-type-picker",
		title: /* @__PURE__ */ F(er, { children: he }),
		triggerLabel: he,
		canOpen: de,
		shouldRender: o && _n(s) && oe,
		animationStyle: e,
		floating: n,
		actionContent: ae,
		triggerContent: ({ toggle: e }) => /* @__PURE__ */ F(_r, {
			domSlug: tt,
			name: v,
			presentationPaymentType: h ?? void 0,
			nameKeys: h?.nameKeys,
			logo: h?.logo,
			logoContent: h ? void 0 : x("h-full w-full"),
			limits: h?.limits,
			fee: h?.fee,
			showMeta: !0,
			compact: !0,
			bonusLabel: pe,
			title: _ ?? void 0,
			interactive: !1,
			isDisabled: i,
			hoverMode: de ? "group" : "none",
			themeSlot: "payment-type-picker",
			actions: de ? /* @__PURE__ */ F(dr, {
				label: ge,
				disabled: i,
				onClick: e
			}) : void 0,
			actionStopsPropagation: !0
		}),
		children: ({ close: e }) => /* @__PURE__ */ F(ni, {
			isPaymentTypeDisabled: r,
			paymentTypes: d,
			paymentTypeGroups: te,
			domScope: "picker",
			inDrawer: !0,
			showMeta: !0,
			onSelect: (t) => {
				nt(t, e);
			},
			interactionLocked: i,
			renderActions: it
		})
	});
}
// src/components/PaymentSurfaceStack.tsx
function go({ className: e, spaceAfter: t = !1, ...n }) {
	return /* @__PURE__ */ F("div", {
		"data-pc-ui": "",
		...n,
		className: O("pc-geometry flex flex-col", _i, t && "pbe-[var(--pc-resolved-space-stack-gap,0.75rem)]", e)
	});
}
// src/context/interactivePrompt.tsx
var _o = ma({
	dismissPrompt: () => {},
	isPromptDismissed: () => !1
}), V = () => ha(_o);
function es({ children: e }) {
	let [t, n] = eo(() => /* @__PURE__ */ new Set()), r = M((e) => {
		e && n((t) => {
			if (t.has(e)) return t;
			let n = new Set(t);
			return n.add(e), n;
		});
	}, []), i = M((e) => e ? t.has(e) : !1, [t]), a = P(() => ({
		dismissPrompt: r,
		isPromptDismissed: i
	}), [r, i]);
	return /* @__PURE__ */ F(_o.Provider, {
		value: a,
		children: e
	});
}
// src/utils/pendingWithdrawalDisplay.ts
var ts = (e, t, n) => [n(v(e.paymentType, e.method)), t(e.createdAt)].filter(Boolean).join(" · ");
// src/components/PendingWithdrawalSelectionList.tsx
function ns({ pendingWithdrawals: e, formatPendingWithdrawalAmount: t, formatDisplayValue: n, onSelect: r, ...i }) {
	let { translateKeys: a } = fe(), o = e.map((e) => ({
		id: e.paymentId,
		amount: t(e),
		supportingText: ts(e, n, a)
	}));
	return /* @__PURE__ */ F(po, {
		...i,
		items: o,
		onSelect: (t) => {
			let n = e.find((e) => e.paymentId === t);
			n && r(n);
		}
	});
}
// src/utils/pendingWithdrawalsQuery.ts
var H = ({ merchantId: e, userId: t, sessionId: n }) => [
	"pending-withdrawal-history",
	e,
	t,
	n
], rs = (e, t, n = !0) => ({
	queryKey: H(e),
	queryFn: () => so(e, t),
	enabled: n && !!(e.merchantId && e.userId && e.sessionId),
	staleTime: 6e4,
	gcTime: 6e5
}), is = ma({
	interactivePromptContent: null,
	pendingWithdrawalDrawer: null,
	attachSuccessFooter: (e) => e
}), as = "text-sm font-medium leading-5 text-[var(--pc-color-success-foreground)]", os = {
	isDrawerOpen: !1,
	selectedPaymentId: null,
	cancellingPaymentId: null,
	cancellationState: null
}, ss = (e) => ({
	baselinePaymentIds: e.map((e) => e.paymentId),
	cancelledPayments: []
}), cs = (e, t) => {
	let n = e.cancelledPayments.map((e) => e.paymentId), r = e.baselinePaymentIds.filter((e) => !n.includes(e));
	if (t.length === 0) return r.length === 0 && e.cancelledPayments.length > 0;
	let i = t.map((e) => e.paymentId), a = new Set(r);
	return i.length === a.size && i.every((e) => a.has(e));
}, ls = (e, t) => {
	switch (t.type) {
		case "reset": return os;
		case "dismiss": return {
			...e,
			isDrawerOpen: !1,
			selectedPaymentId: null,
			cancellationState: null
		};
		case "open-drawer": return {
			...e,
			isDrawerOpen: !0,
			selectedPaymentId: null
		};
		case "close-drawer": return e.isDrawerOpen ? {
			...e,
			isDrawerOpen: !1,
			selectedPaymentId: null
		} : e;
		case "select-payment": return {
			...e,
			selectedPaymentId: t.paymentId
		};
		case "start-cancelling": return {
			...e,
			isDrawerOpen: !1,
			selectedPaymentId: null,
			cancellingPaymentId: t.paymentId
		};
		case "finish-cancelling": return e.cancellingPaymentId === null ? e : {
			...e,
			cancellingPaymentId: null
		};
		case "sync-pending-withdrawals": {
			if (!t.featureEnabled) return os;
			let n = e.cancellationState === null ? t.pendingWithdrawals.length > 0 ? ss(t.pendingWithdrawals) : null : cs(e.cancellationState, t.pendingWithdrawals) ? e.cancellationState : t.pendingWithdrawals.length > 0 ? ss(t.pendingWithdrawals) : null, r = t.pendingWithdrawals.length > 1 && e.isDrawerOpen, i = e.selectedPaymentId && t.pendingWithdrawals.some((t) => t.paymentId === e.selectedPaymentId) ? e.selectedPaymentId : null;
			return r === e.isDrawerOpen && i === e.selectedPaymentId && n === e.cancellationState ? e : {
				...e,
				isDrawerOpen: r,
				selectedPaymentId: i,
				cancellationState: n
			};
		}
		case "record-success": {
			let n = e.cancellationState ?? ss(t.pendingWithdrawals);
			return {
				...e,
				cancellationState: {
					baselinePaymentIds: n.baselinePaymentIds,
					cancelledPayments: [...n.cancelledPayments, t.payment]
				}
			};
		}
		default: return e;
	}
}, us = ({ pendingWithdrawals: e, activePendingWithdrawal: t, isPaymentInteractionLocked: n, isCancelling: r, isDrawerOpen: i, onDismiss: a, onCancel: o, onView: s, formatPendingWithdrawalAmount: c, formatPendingWithdrawalTotals: l, successFooter: u }) => {
	if (!t) return null;
	let ee = e.length, d = ee === 1;
	return {
		legacyTitle: "Hold on a second",
		titleKey: "pending_withdrawal.cancel.title",
		bodyKey: d ? "pending_withdrawal.cancel.single.desc" : "pending_withdrawal.cancel.multi.desc",
		bodyValues: d ? { amount: c(t) } : {
			count: String(ee),
			totalAmount: l(e)
		},
		icon: /* @__PURE__ */ F(ta, {}),
		tone: "secondary",
		footer: u,
		actions: [{
			id: "pending-withdrawal-dismiss",
			labelKey: "cta.deny_cancel_pending_withdrawal",
			legacyLabel: "No thanks",
			onClick: a,
			disabled: r || n,
			variant: "secondary"
		}, {
			id: d ? "pending-withdrawal-cancel" : "pending-withdrawal-view",
			labelKey: d ? "cta.cancel_pending_withdrawal" : "cta.view",
			legacyLabel: d ? "Yes, please!" : "View",
			onClick: d ? o : s,
			disabled: r || i || n,
			variant: "primary"
		}]
	};
}, ds = ({ successFooter: e }) => e ? {
	legacyTitle: "Nice!",
	titleKey: "pending_withdrawal.cancel.confirmed.title",
	legacyBody: "Your pending withdrawal has been cancelled.",
	bodyKey: "pending_withdrawal.cancel.confirmed.desc",
	icon: /* @__PURE__ */ F(fo, {}),
	tone: "success",
	footer: e
} : null, fs = ({ actionConfirmationModal: e, formatDisplayValue: t, formatPendingWithdrawalAmount: n, isActionConfirmationOpen: r, isDrawerOpen: i, isSelectionDisabled: a, selectedPaymentId: o, onClose: s, onSelect: c, pendingWithdrawals: l, title: u }) => /* @__PURE__ */ I(to, { children: [l.length > 1 && /* @__PURE__ */ F(D, {
	isOpen: i && !r,
	onClose: s,
	title: u,
	children: /* @__PURE__ */ F(ns, {
		pendingWithdrawals: l,
		formatPendingWithdrawalAmount: n,
		formatDisplayValue: t,
		onSelect: c,
		isDisabled: a,
		focusPaymentId: o,
		isFocusRestoreActive: i && !r
	})
}), e] });
function ps({ children: e }) {
	let t = ge(), n = me(), r = ha(ce), { merchantId: i, userId: a, sessionId: o, debug: s, locale: c, currencyFormatOptions: l, method: u, lockAmount: ee, uiInteractivePrompts: d, uiSuggestAction: te, onPendingWithdrawalCancelled: ne } = r, m = r.uiCancelPendingPayout === !0, { translateKey: ie, translateKeys: ae } = fe(), { formatDisplayValue: h } = tn(), g = P(() => {
		try {
			return new Intl.ListFormat(c, {
				style: "long",
				type: "conjunction"
			});
		} catch {
			return null;
		}
	}, [c]), { dismissPrompt: oe, isPromptDismissed: se } = V(), ue = le(), [de, _] = ga(ls, os), { isDrawerOpen: pe, selectedPaymentId: he, cancellingPaymentId: _e, cancellationState: et } = de, v = u === re.PAYIN && !ee && d && m && te.includes(f.ON_PENDING_PAYOUT_CANCEL) && !!(i && a && o), nt = P(() => ({
		merchantId: i,
		userId: a,
		sessionId: o
	}), [
		i,
		o,
		a
	]), rt = P(() => H(nt), [nt]), { data: it } = _t(rs(nt, t, v)), y = P(() => it?.payments ?? [], [it?.payments]), at = P(() => {
		let e = /* @__PURE__ */ new Map(), t = [...y, ...et?.cancelledPayments ?? []];
		for (let n of t) e.has(n.amountCurrency) || e.set(n.amountCurrency, st(n.amountCurrency, c, l));
		return e;
	}, [
		et?.cancelledPayments,
		l,
		c,
		y
	]), b = M((e) => ft(e.amountValue, at.get(e.amountCurrency)), [at]), ot = M((e) => {
		let t = e.map((e) => ft(e.amount, at.get(e.currency))).filter(Boolean);
		return t.length <= 1 ? t[0] ?? "" : g?.format(t) ?? t.join(", ");
	}, [g, at]), ct = M((e) => ot(lo(e)), [ot]), lt = P(() => co(y), [y]), x = se(lt), ut = y.length === 1 ? y[0] : y.at(0) ?? null, { openActionConfirmation: dt, actionConfirmationModal: S, isActionConfirmationOpen: pt, closeActionConfirmation: mt } = T({ isConfirmDisabled: n });
	N(() => {
		_({ type: "reset" }), mt();
	}, [
		mt,
		v,
		i,
		o,
		a
	]), N(() => {
		x && _({ type: "dismiss" });
	}, [x]), N(() => {
		_({
			type: "sync-pending-withdrawals",
			pendingWithdrawals: y,
			featureEnabled: v
		});
	}, [v, y]), N(() => {
		n && (_({ type: "close-drawer" }), mt());
	}, [mt, n]);
	let { mutateAsync: ht, isPending: C } = p({
		mutationFn: async (e) => await z({
			client: t,
			merchantId: i,
			userId: a,
			sessionId: o,
			paymentId: e.paymentId
		}),
		onSuccess: async (e, n) => {
			let r = y.filter((e) => e.paymentId !== n.paymentId);
			await ue.invalidateQueries({ queryKey: rt });
			try {
				r = (await ue.query(rs(nt, t, !0))).payments;
			} catch {}
			let i = r.length, a = lo(r), o = a.find((e) => e.currency === n.amountCurrency)?.amount ?? 0;
			_({
				type: "record-success",
				payment: n,
				pendingWithdrawals: y
			}), tt({
				callback: ne,
				callbackName: "onPendingWithdrawalCancelled",
				debug: s,
				payload: {
					paymentId: n.paymentId,
					amount: n.amountValue,
					currency: n.amountCurrency,
					createdAt: n.createdAt,
					remainingPendingCount: i,
					remainingPendingTotal: o,
					remainingPendingTotals: a
				}
			});
		},
		onSettled: () => {
			_({ type: "finish-cancelling" });
		}
	}), gt = M(() => {
		!n && lt && oe(lt);
	}, [
		lt,
		oe,
		n
	]), en = M((e) => {
		if (C || n) return;
		let t = b(e), r = ts(e, h, ae);
		dt({
			title: ae(["pending_withdrawal.cancel.confirmation.title", "pending_withdrawal.cancel.title"]),
			description: /* @__PURE__ */ I("div", {
				"data-pc-ui": "",
				className: "flex flex-col gap-2",
				children: [/* @__PURE__ */ F("p", {
					"data-pc-ui": "",
					children: gn(ae(["pending_withdrawal.cancel.confirmation.desc", "pending_withdrawal.cancel.single.desc"]), { amount: t })
				}), r && /* @__PURE__ */ F("p", {
					"data-pc-ui": "",
					className: "text-sm leading-5 text-[var(--pc-color-foreground-muted)]",
					children: r
				})]
			}),
			confirmLabel: ae(["cta.confirm_cancel_pending_withdrawal", "cta.cancel_pending_withdrawal"]),
			confirmVariant: "danger",
			errorMessage: ie("error.pending_withdrawal_cancel_failed"),
			onConfirm: async () => {
				_({
					type: "start-cancelling",
					paymentId: e.paymentId
				}), await ht(e);
			}
		});
	}, [
		ht,
		h,
		b,
		C,
		n,
		dt,
		ie,
		ae
	]), nn = M(() => {
		ut !== null && en(ut);
	}, [ut, en]), rn = M((e) => {
		_({
			type: "select-payment",
			paymentId: e.paymentId
		}), en(e);
	}, [en]), an = M(() => {
		C || n || y.length <= 1 || _({ type: "open-drawer" });
	}, [
		C,
		n,
		y.length
	]), on = M(() => {
		C || _({ type: "close-drawer" });
	}, [C]), sn = P(() => {
		if (!et || et.cancelledPayments.length === 0) return null;
		let e = lo(et.cancelledPayments);
		return /* @__PURE__ */ F("p", {
			"data-pc-ui": "",
			className: as,
			children: gn(ie("pending_withdrawal.cancel.success"), { amount: ot(e) })
		});
	}, [
		et,
		ot,
		ie
	]), cn = P(() => !v || x ? null : ut ? us({
		pendingWithdrawals: y,
		activePendingWithdrawal: ut,
		isPaymentInteractionLocked: n,
		isCancelling: C,
		isDrawerOpen: pe,
		onDismiss: gt,
		onCancel: nn,
		onView: an,
		formatPendingWithdrawalAmount: b,
		formatPendingWithdrawalTotals: ct,
		successFooter: sn
	}) : ds({ successFooter: sn }), [
		ut,
		v,
		b,
		ct,
		nn,
		gt,
		an,
		C,
		n,
		pe,
		x,
		y,
		sn
	]), ln = P(() => v ? /* @__PURE__ */ F(fs, {
		actionConfirmationModal: S,
		formatDisplayValue: h,
		formatPendingWithdrawalAmount: b,
		isActionConfirmationOpen: pt,
		isDrawerOpen: pe,
		isSelectionDisabled: n || C || _e !== null,
		onClose: on,
		onSelect: rn,
		pendingWithdrawals: y,
		selectedPaymentId: he,
		title: ie("pending_withdrawal.cancel.drawer.title")
	}) : null, [
		S,
		_e,
		v,
		h,
		b,
		on,
		rn,
		C,
		pt,
		n,
		pe,
		y,
		he,
		ie
	]), un = M((e) => e, []), dn = P(() => ({
		interactivePromptContent: cn,
		pendingWithdrawalDrawer: ln,
		attachSuccessFooter: un
	}), [
		un,
		cn,
		ln
	]);
	return /* @__PURE__ */ F(is.Provider, {
		value: dn,
		children: e
	});
}
var ms = () => ha(is), hs = (e, t) => t === "Backspace" ? e.length === 0 ? e : e.slice(0, -1) : /^[0-9.]$/.test(t) ? gt(e, `${e}${t}`) : e, gs = (e) => {
	let t = e.trim();
	return /^\d*\.?\d*$/.test(t) ? t : e;
}, _s = (e) => ({
	value: gs(e),
	changeOrigin: "programmatic",
	hasExplicitSelection: !1
}), ec = (e, t) => {
	let n = t.type === "user" ? gt(e.value, t.value) : gs(t.value), r = t.type === "user" ? "user" : "programmatic", i = t.type !== "sync-external" && !!t.markExplicitSelection;
	return e.value === n && e.changeOrigin === r && e.hasExplicitSelection === i ? e : {
		value: n,
		changeOrigin: r,
		hasExplicitSelection: i
	};
}, tc = ({ paymentTypeSupportsAmount: e, visiblePaymentSummaryAmount: t }) => e ? t : "", nc = "pc-enter-drift-item", rc = m, ic = "justify-center [@container_(max-height:620px)]:justify-start [@container_(max-height:620px)]:pbs-[var(--pc-resolved-space-inset,0.75rem)] [@container_(max-height:520px)]:pbs-[var(--pc-resolved-space-inset-compact,0.5rem)]", ac = 650, oc = "interactive_prompt.quick_payment.ready.title", sc = (e) => {
	let t = e;
	if (t.uiComboView) return;
	let n = S(t);
	throw w({
		to: n,
		replace: !0
	});
}, cc = fa("/combo/")({
	beforeLoad: ({ context: e }) => {
		sc(e);
	},
	component: lc
});
function lc() {
	let { initialAmount: e, lockAmount: t, uiComboView: n, entryDecision: r } = ha(ce);
	return t && n && !r ? /* @__PURE__ */ F(j, {}) : /* @__PURE__ */ F(U, {
		initialAmount: e,
		lockAmount: t
	});
}
var uc = (e) => {
	let t = y(e);
	return t.isValid ? t.amount ?? e : e;
}, dc = (e, t) => {
	if (e === t) return !0;
	let n = y(e), r = y(t);
	return n.isValid && r.isValid && te(n.amount ?? e, r.amount ?? t) === 0;
};
function U({ initialAmount: f, lockAmount: p }) {
	let m = de(), le = _("combo"), { bottomDockNode: pe } = ri(), ge = ha(ce), v = me(), { isSubscribed: tt, publishInactive: rt } = fn(), { method: b, uiSuggestAmounts: st, selectedPaymentType: x, entryDecision: ut, uiComboView: S, uiComboView__PaymentTypes: ft, uiComboView__PaymentForm: _t, gotoPaymentType: ln, bonuses: er, uiPaymentConfirmView: nr, uiBonusesStyle: w, uiInteractivePrompts: dr, uiFixedControls: T, hasAppliedGotoPaymentType: _r, setCashierState: E, onPaymentTypeSelected: si, onPaymentTypeDeselected: ui, currency: D, locale: hi, currencyFormatOptions: ta, user: na, uiShowFees: ia, uiAccountDelete: aa, paymentFormDraft: oa, selectedBonusCode: k, onBonusSelected: sa, onBonusDeselected: ua } = ha(ce), { resolveTextKey: A, resolveTextKeys: fa, translateKey: j } = fe(), ma = oe(), ro = _a(null), io = _a(!1), L = _a(!1), R = _a(!1), ao = _a(null), oo = _a(null), [so, z] = ga(ec, f, _s), [co, lo] = eo(!1), [fo, po] = eo(null), [B, _o] = eo({
		isComplete: !1,
		errorMessage: null,
		paymentTypeName: null
	}), V = so.value, es = _a(V), ts = _a({
		amount: V,
		amountIsOutOfRange: !1,
		gotoPaymentType: ln,
		selectedPaymentType: x,
		selectedPaymentTypeId: x,
		shouldShowBonusStep: !1,
		shouldSkipPaymentTypeSelection: !1,
		isPaymentTypesUnavailable: !1,
		isPaymentTypeSelectionMissing: !1,
		paymentTypeSupportsAmount: !0,
		method: b
	}), { getPaymentType: ns, selectablePaymentTypesList: H, paymentTypeGroups: rs, isLoading: is, pendingWalletPaymentTypes: as, isWalletReadinessPending: os, isError: ss, retryPaymentTypes: cs } = at(), { getBonusCountForPaymentType: ls, getBonusAvailabilityForPaymentType: us, getAvailableBonusesForPaymentType: ds } = C(), { selectPaymentType: fs, clearPaymentSelection: ps } = on(), { selectBonusCode: gs } = gr(), { requestAccountDelete: sc, actionConfirmationModal: cc } = fr();
	N(() => {
		es.current = V;
	}, [V]), N(() => {
		L.current = !1, R.current = !1, z({
			type: "sync-external",
			value: f
		});
	}, [f]), N(() => {
		io.current && (io.current = !1, ro.current?.blur());
	}, [V]);
	let lc = P(() => l(st), [st]), U = P(() => x ? ns(x) : null, [ns, x]), fc = U ? g(U) : null, pc = fc ? `quick-payment-form:${fc}` : null, W = fc ?? x, mc = H.length > 0, G = mc || !!U, hc = is || !G && os, gc = !!(fc && H.some((e) => g(e) === fc)), _c = ae(H, V, {
		method: b,
		currency: D,
		user: na
	}), el = S && he(ft), tl = S && _n(ft), nl = S ? _e({
		mode: ft,
		paymentFormEnabled: _t
	}) : null, rl = ht(nl), il = ot(nl), al = !!(nl && mc), K = S && U ? ie(U) : !G || _c.hasAmountBearingMethods, ol = !!(U && un(U)), sl = !!(U && (ol || rn(U))), cl = !!(S && el && _t && U && sl && (!nl || rl)), ll = rl && cl && gc, q = G && !p && (K || _c.hasAmountBearingMethods), J = K ? V : "", ul = q ? V : J, dl = x && li(oa, {
		paymentTypeName: W ?? x,
		method: b,
		amount: J
	}, dc) ? oa : null, fl = P(() => ({
		...dl?.values ?? {},
		amount: J
	}), [dl?.values, J]), pl = M((e, t) => ue(e, t, {
		method: b,
		currency: D,
		user: na,
		values: g(e) === W ? {
			...fl,
			amount: t
		} : void 0
	}), [
		W,
		fl,
		D,
		b,
		na
	]), ml = K && n(V) && !!x && !U && hc && !ss, hl = !!ln && !_r, gl = el, _l = !!(S && U && se(U)), eu = hc && !ss && !G && !x, tu = gl && !U || _l, nu = S && !!x && (el || hl), ru = !G || hc || ss, iu = i(b, U, D), au = S && U ? pl(U, J) : _c.assessment, Y = S && U ? au.isValid : _c.canProceed, ou = M((e) => {
		if (se(e)) return !0;
		if (tl && !p) return !1;
		let t = pl(e, V);
		return lr(t, p);
	}, [
		V,
		pl,
		p,
		tl
	]), su = !p && (au.status === "empty" || au.status === "incomplete") && (co || so.changeOrigin !== "user") ? void 0 : en(au), [cu, lu] = eo(() => ({
		value: V,
		key: su
	})), [uu, du] = eo(V), fu = K && co && so.changeOrigin === "user" && !!su && cu.key === void 0, pu = K && co && so.changeOrigin === "user", mu = cu.value === V && cu.key === su, hu = pu && uu !== V, gu = K ? hu ? uu : V : "", _u = tc({
		livePaymentAmount: J,
		paymentTypeSupportsAmount: K,
		visiblePaymentSummaryAmount: gu
	}), ed = fu && !mu, td = su;
	ed && (td = void 0);
	let { currencyFormatter: nd, formatCurrencyValue: rd, formatDisplayValue: id } = tn(), { interactivePromptContent: ad, pendingWithdrawalDrawer: od, attachSuccessFooter: sd } = ms(), cd = P(() => o(nd), [nd]), X = (() => {
		if (td) return hr(au, j, (e) => ct(e, D, hi, ta), {
			lockAmount: p,
			locale: hi,
			formatRange: (e, t) => pt(e, t, D, hi, ta),
			hasAmountlessAlternative: (!S || !U) && _c.hasAmountlessMethods
		});
	})(), ld = m.id("quick-payment-amount-error"), ud = M((e) => S && U && K ? pl(U, e).isValid : ae(H, e, {
		method: b,
		currency: D,
		user: na
	}).assessment.isValid, [
		D,
		pl,
		b,
		H,
		K,
		U,
		S,
		na
	]), dd = M((e) => se(e) ? !0 : !ed && ou(e), [ed, ou]), fd = K ? Y : !!U, pd = v || !Y || ru || tu, md = j("cta.continue"), hd = j(b === re.PAYOUT ? "cta.payout" : "cta.payin"), gd = hd.toLocaleLowerCase(hi), _d = P(() => K ? cn(V) : null, [V, K]), ef = P(() => cn(f), [f]), tf = ut?.pendingPreselectionId;
	N(() => {
		if (!tf || v || as.some((e) => g(e) === tf)) return;
		let e = H.find((e) => g(e) === tf);
		e && pl(e, V).isValid && fs(tf, {
			onlyIfPendingPreselection: !0,
			availableBonuses: ds(e, { amount: ef })
		}), E((e) => {
			let t = e.entryDecision;
			return t?.pendingPreselectionId === tf ? {
				...e,
				entryDecision: {
					...t,
					pendingPreselectionId: void 0
				}
			} : e;
		});
	}, [
		V,
		ds,
		pl,
		ef,
		v,
		H,
		tf,
		as,
		fs,
		E
	]);
	let [Z, nf] = eo(null), rf = M((e) => {
		p || v || (z({
			type: "sync-external",
			value: an(e.nextAmount)
		}), nf(e));
	}, [v, p]), af = !(!Z || it(w) || k !== Z.bonus.code || _d !== Z.nextAmount), of = K ? p ? n(V) : n(V) && (so.hasExplicitSelection || af) : !!U, sf = P(() => K ? cn(gu) : null, [K, gu]), cf = P(() => K ? cn(_u) : null, [K, _u]), lf = P(() => ({ amount: cf }), [cf]), uf = U ? ls(U, { amount: _d }) : 0, df = U ? us(U, { amount: cf }).length : 0, ff = it(w) && (U ? uf > 0 : dt(er)), pf = tl && (hn(w) || tr(w)) && !!U && df > 0, mf = al && tr(w), hf = U ? ei({
		uiPaymentConfirmView: nr,
		hasPendingStep: ff,
		hasVisibleInlineContent: !1,
		hasConfirmOnlyContent: (U.notifications?.length ?? 0) > 0
	}) : null, gf = S && el && !!U && !ol && hf?.action === "submit", _f = gf && fd && Y, ep = U ? ei({
		uiPaymentConfirmView: nr,
		hasPendingStep: ff,
		hasVisibleInlineContent: ol,
		hasConfirmOnlyContent: rn(U)
	}) : null, tp = S && cl && !!U && ep?.action === "submit", np = tp && fd && Y, rp = gf || tp, ip = cl || _f || np, ap = ip ? W : null;
	N(() => {
		let e = K ? uc(V) : "", t = x ? {
			paymentTypeName: W ?? x,
			method: b,
			amount: e
		} : null;
		E((e) => {
			let n = e.comboViewFormDraft, r = e.paymentFormDraft;
			return !n || t && li(n, t, dc) || (n = null), r && (!t || r.paymentTypeName !== t.paymentTypeName || r.method !== t.method ? r = null : dc(r.amount, t.amount) || (r = {
				...r,
				amount: t.amount,
				values: K ? {
					...r.values,
					amount: t.amount
				} : r.values
			})), e.comboViewFormDraft === n && e.paymentFormDraft === r ? e : {
				...e,
				comboViewFormDraft: n,
				paymentFormDraft: r
			};
		});
	}, [
		V,
		W,
		b,
		K,
		x,
		E
	]), N(() => {
		let e = () => {
			ao.current &&= (clearTimeout(ao.current), null);
		};
		if (e(), fu) ao.current = setTimeout(() => {
			ao.current = null, lu({
				value: V,
				key: su
			});
		}, ac);
		else return lu((e) => e.value === V && e.key === su ? e : {
			value: V,
			key: su
		}), () => {
			e();
		};
		return e;
	}, [
		V,
		su,
		fu
	]), N(() => {
		let e = () => {
			oo.current &&= (clearTimeout(oo.current), null);
		};
		if (e(), pu) oo.current = setTimeout(() => {
			oo.current = null, du(V);
		}, ac);
		else return du((e) => e === V ? e : V), () => {
			e();
		};
		return e;
	}, [V, pu]), N(() => {
		ts.current = {
			amount: V,
			amountIsOutOfRange: !Y,
			gotoPaymentType: ln,
			selectedPaymentType: x,
			selectedPaymentTypeId: W,
			shouldShowBonusStep: ff,
			shouldSkipPaymentTypeSelection: nu,
			isPaymentTypesUnavailable: ru,
			isPaymentTypeSelectionMissing: tu,
			paymentTypeSupportsAmount: K,
			method: b
		};
	}, [
		W,
		V,
		Y,
		ln,
		x,
		ff,
		nu,
		ru,
		tu,
		K,
		b
	]);
	let op = M(() => {
		let { amount: e, amountIsOutOfRange: t, gotoPaymentType: n, selectedPaymentTypeId: r, shouldShowBonusStep: i, shouldSkipPaymentTypeSelection: a, isPaymentTypesUnavailable: o, isPaymentTypeSelectionMissing: s, paymentTypeSupportsAmount: c, method: l } = ts.current;
		if (o || s) return;
		let u = "";
		if (c) {
			let t = y(e);
			u = t.isValid ? t.amount ?? e : e;
		}
		t || (E((e) => {
			let t = e.initialAmount !== u, r = !!n && !e.hasAppliedGotoPaymentType, i = !!(e.paymentFormDraft || e.comboViewFormDraft);
			return !t && !r && !i ? e : {
				...e,
				...t ? { initialAmount: u } : {},
				paymentFormDraft: null,
				comboViewFormDraft: null,
				...r ? { hasAppliedGotoPaymentType: !0 } : {}
			};
		}), ma(a && r ? i ? { to: "/bonus" } : {
			to: "/pt/$id",
			params: { id: r }
		} : { to: `/pts/${l}` }));
	}, [ma, E]), sp = M((e, t) => {
		if (!W) return;
		let n = g(e);
		if (n !== W || ru || tu || !Y) return;
		let r = K ? uc(es.current) : "";
		K && r.length === 0 || (E((e) => {
			let i = !!ln && !e.hasAppliedGotoPaymentType, a = K ? {
				...t.values,
				amount: r
			} : t.values;
			return {
				...e,
				initialAmount: r,
				comboViewFormDraft: {
					paymentTypeName: n,
					method: b,
					amount: r,
					values: a,
					hasHostedFields: t.hasHostedFields
				},
				...i ? { hasAppliedGotoPaymentType: !0 } : {}
			};
		}), ma(ff ? { to: "/bonus" } : {
			to: "/pt/$id",
			params: { id: n }
		}));
	}, [
		W,
		Y,
		ln,
		tu,
		ru,
		b,
		ma,
		K,
		E,
		ff
	]), cp = M((e, t) => {
		if (!W) return;
		let n = g(e);
		if (n !== W) return;
		let r = K ? uc(es.current) : "", i = {
			paymentTypeName: n,
			method: b,
			amount: r,
			values: K ? {
				...t.values,
				amount: r
			} : t.values,
			hasHostedFields: t.hasHostedFields
		};
		E((e) => ir(e.paymentFormDraft, i) ? e : {
			...e,
			paymentFormDraft: i
		});
	}, [
		W,
		b,
		K,
		E
	]), lp = M((e) => {
		p || v || (R.current ? (R.current = !1, L.current = !1, z({
			type: "user",
			value: e,
			markExplicitSelection: !1
		})) : L.current && e.length === 0 ? z({
			type: "user",
			value: e,
			markExplicitSelection: !1
		}) : (L.current = !1, R.current = !1, z({
			type: "user",
			value: e,
			markExplicitSelection: e.length > 0
		})));
	}, [
		p,
		v,
		z
	]), up = M((e) => {
		if (p || v || !ud(e)) return;
		let t = e;
		L.current = !1, R.current = !1, io.current = !0, z({
			type: "programmatic",
			value: t,
			markExplicitSelection: t.length > 0
		});
	}, [
		p,
		v,
		z,
		ud
	]), Q = fo?.submit, dp = lt(U) && (gf || cl && ep?.submitMode === "submit"), fp = !ip || B.paymentTypeName === ap, pp = ge.offers !== void 0 && ge.checkoutState?.phase !== "confirmed" || dp ? !0 : ip ? !fp || !Q || pd || !Q.visible || Q.disabled : pd, mp = ip && fp && Q ? Q.loading : !1, hp = M(() => {
		if (!dp) {
			if (ip && fp && Q) return Q.onClick();
			op();
		}
	}, [
		Q,
		op,
		fp,
		ip,
		dp
	]), gp = rp || cl && ep?.buttonLabel === "pay" ? hd : md, _p = M(() => {
		hp();
	}, [hp]), em = P(() => dp ? !fp || !Q?.walletControl ? [] : [pa(Q.walletControl, {
		disabled: Q.disabled || pd,
		size: "xl"
	})] : [/* @__PURE__ */ F(ra, {
		variant: "primary",
		size: "xl",
		fullWidth: !0,
		disabled: pp,
		loading: mp,
		onClick: _p,
		label: gp
	}, "cashier-amount-continue")], [
		Q?.walletControl,
		Q?.disabled,
		gp,
		pp,
		mp,
		_p,
		fp,
		pd,
		dp
	]), tm = M((e) => {
		if (p || v) return;
		let t = e.key === "," ? "." : e.key, n = hs(es.current, t);
		L.current = !1, R.current = !1, z({
			type: "user",
			value: n,
			markExplicitSelection: n.length > 0
		});
	}, [
		p,
		v,
		z
	]), nm = M((e) => {
		lo(e), p || v || !S ? (L.current = !1, R.current = !1) : e ? n(es.current) && (L.current = !0, R.current = !1) : L.current && !n(es.current) ? R.current = !0 : (L.current = !1, R.current = !1);
	}, [
		v,
		p,
		S
	]);
	cr({
		inputRef: ro,
		inputType: "decimal",
		onType: v || !q ? void 0 : tm
	});
	let rm = U?.type === "info", im = q ? "cta.enter_amount" : rm ? "payment.info_details" : "payment.enter_details", am = q ? "interactive_prompt.quick_payment.enter_amount.title" : rm ? "payment.interactive_prompt.info_details" : "payment.interactive_prompt.enter_details", om = j(im), sm = M((e) => id(e) || e, [id]), $ = P(() => ({
		legacyTitle: om,
		titleKey: am,
		titleValues: { method: gd },
		bodyKey: "interactive_prompt.quick_payment.default.body",
		icon: /* @__PURE__ */ F(mi, {})
	}), [
		gd,
		am,
		om
	]), cm = P(() => X ? {
		...$,
		legacyTitle: X,
		titleKey: "interactive_prompt.quick_payment.amount_limit.title",
		preferLegacyTitle: !0,
		titleValues: void 0,
		bodyKey: "interactive_prompt.quick_payment.amount_limit.body",
		icon: /* @__PURE__ */ F(pi, {}),
		tone: "danger"
	} : null, [X, $]), lm = P(() => {
		if (!Z || !it(w) || _d !== Z.nextAmount && ef !== Z.nextAmount || so.changeOrigin === "user" && _d !== Z.nextAmount || k !== Z.bonus.code) return null;
		let e = rd(Z.nextAmount);
		return {
			...$,
			titleKey: "bonus.selected.title",
			titleValues: void 0,
			bodyKey: "bonus.selected.desc",
			bodyValues: {
				amount: e,
				method: gd
			},
			icon: /* @__PURE__ */ F(ea, {}),
			tone: "success",
			footer: /* @__PURE__ */ F("p", {
				"data-pc-ui": "",
				className: "text-sm font-medium leading-5 text-[var(--pc-color-success-foreground)]",
				children: gn(j("bonus.top_up.success"), { amount: rd(Z.addedAmount) })
			})
		};
	}, [
		_d,
		so.changeOrigin,
		$,
		Z,
		rd,
		ef,
		gd,
		k,
		j,
		w
	]), um = P(() => rm ? dn({ translateKey: j }) : mt({ translateKey: j }), [rm, j]), dm = P(() => {
		if (!hc && (ss || !G)) {
			let e = ss ? "error.payment_types_unavailable" : "payment.no_pts_found";
			return {
				...$,
				legacyTitle: j(e),
				titleKey: e,
				titleValues: void 0,
				bodyKey: void 0,
				icon: /* @__PURE__ */ F(pi, {}),
				tone: "danger",
				actions: ss ? [{
					id: "retry-payment-types",
					labelKey: "cta.retry",
					onClick: cs,
					variant: "danger",
					appearance: "outline"
				}] : void 0
			};
		}
		return null;
	}, [
		$,
		G,
		ss,
		hc,
		cs,
		j
	]), fm = !ip || B.paymentTypeName === ap, pm = !ip || B.isComplete, mm = !!(tt && gf && U && pc), hm = (!K || n(J)) && Y && !B.errorMessage, gm = mm && U ? ci({
		amount: J,
		bonusCode: ge.offers === void 0 ? k : d(ge.offers, ge.selectedOfferId) ?? null,
		canSubmit: !pp,
		complete: hm && pm,
		currency: D,
		dirty: J !== f,
		errors: hm ? {} : { amount: "invalid" },
		fields: (U.fields ?? []).filter((e) => e.id === "amount"),
		hostedFields: null,
		initialValues: { amount: K ? f : "" },
		method: b,
		paymentType: U,
		submitting: mp,
		valid: hm,
		values: { amount: J }
	}) : null, _m = M(() => {
		pc && rt(pc);
	}, [rt, pc]), eh = !hc && !ml && fm, th = P(() => {
		let e = $, t = {
			...e,
			titleKey: p ? void 0 : e.titleKey
		};
		return ml ? t : cm || (ip && B.errorMessage ? {
			...e,
			legacyTitle: B.errorMessage,
			titleKey: void 0,
			titleValues: void 0,
			bodyKey: void 0,
			icon: /* @__PURE__ */ F(pi, {}),
			tone: "danger"
		} : lm || (!of || !Y ? e : tu ? {
			...e,
			...pn({ translateKey: j }),
			titleValues: void 0
		} : !pm || rm ? um : {
			...e,
			legacyTitle: j(oc),
			titleKey: oc,
			titleValues: void 0,
			bodyKey: void 0,
			icon: /* @__PURE__ */ F(uo, {}),
			tone: "success"
		}));
	}, [
		cm,
		$,
		lm,
		Y,
		B.errorMessage,
		j,
		of,
		ml,
		rm,
		tu,
		pm,
		p,
		um,
		ip
	]), [nh, rh] = eo(null), ih = nh?.methodPromptLabel === gd ? nh.content : null, ah = ih?.titleKey === "interactive_prompt.quick_payment.amount_limit.title", oh = hu || ed, sh = oh && !cm && !ah && (Y || ih?.titleKey !== oc), ch = cm ?? (sh ? ih ?? th : th), lh = P(() => sd(ch), [sd, ch]), uh = P(() => ({
		...$,
		legacyTitle: " ",
		titleKey: void 0,
		titleValues: void 0,
		preferLegacyTitle: !0,
		legacyBody: $.bodyKey || $.legacyBody ? " " : void 0,
		bodyKey: void 0,
		bodyValues: void 0,
		preferLegacyBody: !0,
		meta: void 0,
		iconSlotClassName: O($.iconSlotClassName, "opacity-0"),
		trailingVisual: void 0,
		footer: void 0,
		actions: void 0,
		actionsOffsetClassName: void 0
	}), [$]);
	N(() => {
		!eh || oh || dm || ad || rh((e) => e?.methodPromptLabel === gd && e.content === th ? e : {
			methodPromptLabel: gd,
			content: th
		});
	}, [
		oh,
		eh,
		gd,
		th,
		dm,
		ad
	]);
	let dh = dm ?? uh;
	!dm && eh && (dh = ad ? ch : lh);
	let fh = dm ?? cm, ph = !(!k || !Y || it(w) || dm || cm || dh.titleKey !== "interactive_prompt.quick_payment.enter_amount.title"), mh = P(() => {
		if (!ph) return null;
		let e = $;
		return tu ? {
			...e,
			...pn({ translateKey: j }),
			titleValues: void 0
		} : !pm || rm ? um : {
			...e,
			legacyTitle: j(oc),
			titleKey: oc,
			titleValues: void 0,
			bodyKey: void 0,
			icon: /* @__PURE__ */ F(uo, {}),
			tone: "success"
		};
	}, [
		$,
		rm,
		pm,
		tu,
		um,
		ph,
		j
	]), hh = ph ? mh : dh, gh = dr ? hh : fh, _h = !!(gh || dr && ad), eg = dr ? ic : "justify-center", tg = !!(X && gh?.preferLegacyTitle && gh.legacyTitle === X), ng = le ? void 0 : X, rg = q && lc.length > 0, ig = !!(iu?.min || iu?.max), ag = ii(b, D, na, {
		amount: gu,
		adjustments: U?.adjustments,
		includeRemainingBalance: !0
	}), og = ia ? ne(U?.fee, t(gu) || "0", {
		feeCurrencyFormatter: cd,
		formatCurrencyValue: rd
	}) : null, sg = b === re.PAYIN && ia ? e(U, t(gu) || "0", D) : null, cg = (() => {
		let e = p && !U && _c.hasAmountBearingMethods;
		if (!K && !e) return [];
		let t = p ? [{
			id: "amount",
			label: "field.amount.label",
			value: {
				value: e ? f : gu,
				currency: D
			}
		}] : [];
		return e ? t : b === re.PAYOUT ? a(ag, [...t, og]) : t.length || og || sg ? [
			...t,
			og,
			sg
		].filter((e) => e !== null) : ag;
	})(), lg = p ? ct(V, D, hi, ta) : void 0, ug = cg.length > 0, dg = rl && gc, fg = ug && dg && (!K || sf !== null && sf > 0), pg = ug && !dg, mg = P(() => X && td === "error.insufficient_balance" ? { "withdrawable-balance": "danger" } : {}, [X, td]), hg = q || rg, gg = cl && !ll && !!x, _g = al, e_ = !S && G || S && !el && _c.hasAmountlessMethods || p && G || hg || gg || _g || !!fo, t_ = tl && G, n_ = t_ && T, r_ = t_ && !T, i_ = 2 + +!!r_ + +!!gg + +!!_g + +!!n_, a_ = 2 + +!!r_, o_ = a_ + +!!gg, s_ = o_ + +!!_g, c_ = dr ? "prompt" : "legacy", l_ = X ? "danger" : "neutral", u_ = /* @__PURE__ */ F(mn, {
		className: "py-0 group-data-[stuck=true]:py-0 @md:group-data-[stuck=true]:py-2",
		title: om,
		titleTypography: "section",
		presentationTitle: A(im),
		titleWrapperClassName: "relative items-center"
	}), d_ = hg && pg, f_ = !T || p && cg.some((e) => e.id === "amount"), p_ = m.attrs("quick-payment-summary-surface"), m_ = m.attrs("quick-payment-amount-surface"), h_ = M((e, t) => {
		_o((n) => n.paymentTypeName === e && n.isComplete === t.isComplete && n.errorMessage === t.errorMessage && n.walletErrorMessage === t.walletErrorMessage ? n : {
			...t,
			paymentTypeName: e
		});
	}, []), g_ = gg && U ? /* @__PURE__ */ F("div", {
		"data-pc-ui": "",
		"data-slot": "quick-payment-form-stack",
		className: "flex w-full flex-col",
		style: la({
			index: a_,
			total: i_,
			direction: "reverse"
		}),
		children: /* @__PURE__ */ F(pr, {
			paymentType: U,
			selectionId: fc ?? void 0,
			amountValue: J,
			hideAmountField: !0,
			presentedAmountError: ng,
			onActionsChange: po,
			onPromptStateChange: h_,
			onPreparedValues: sp,
			onValuesChange: cp,
			submitMode: ep?.submitMode,
			valueOverrides: fl,
			animateEntrance: !1
		}, fc ?? U.name)
	}) : null, __ = pf && U ? /* @__PURE__ */ F(ai, {
		placement: tr(w) ? "payment-list" : "payment-form",
		paymentType: U,
		amount: _u,
		onTopUpAccepted: rf
	}) : null, e1 = pg ? /* @__PURE__ */ F("div", {
		"data-pc-ui": "",
		"data-slot": "quick-payment-summary-surface",
		"data-pc-slot": p_["data-pc-slot"],
		className: O(p_.className, "w-full"),
		children: /* @__PURE__ */ F(fi, {
			amountDisplay: lg,
			merchantElements: !0,
			summaryFields: cg,
			rowVariants: mg,
			animateEntrance: !1,
			panelBorderEdges: d_ ? "without-top" : "all",
			attachedAmountLayout: d_ ? c_ : void 0
		})
	}) : null, t1 = mf ? /* @__PURE__ */ F(ai, {
		placement: "payment-list",
		paymentType: U,
		paymentTypes: H,
		amount: _u,
		onTopUpAccepted: rf
	}) : null, n1 = r_ ? /* @__PURE__ */ F("div", {
		"data-pc-ui": "",
		"data-slot": "quick-payment-payment-type-picker",
		className: O("w-full", ca),
		children: /* @__PURE__ */ F(ho, {
			isPaymentTypeDisabled: ou,
			bonusEvaluationContext: lf,
			floating: !1,
			animationStyle: la({
				index: 2,
				total: i_,
				direction: "forward",
				baseDelayMs: 70,
				staggerMs: 36
			})
		})
	}) : null, r1 = G && (T || !rl) ? /* @__PURE__ */ F(or, {
		domScope: "quick-payment-actions",
		items: em,
		fixed: T
	}) : null, i1 = _f && U ? /* @__PURE__ */ F("div", {
		"data-pc-ui": "",
		hidden: !0,
		"aria-hidden": "true",
		children: /* @__PURE__ */ F(pr, {
			paymentType: U,
			selectionId: fc ?? void 0,
			amountValue: J,
			hideAmountField: !0,
			presentedAmountError: ng,
			onActionsChange: po,
			onPromptStateChange: h_,
			onPreparedValues: sp,
			onValuesChange: cp,
			submitMode: "submit",
			valueOverrides: fl,
			surfaceChrome: "plain",
			showWalletErrorInParent: !0,
			observePublicState: !1,
			onPaymentSubmitted: _m
		}, fc ?? U.name)
	}) : null, { paymentTypeName: a1, walletErrorMessage: o1 } = B, s1 = _f && a1 === ap && o1 ? /* @__PURE__ */ F(ur, { message: o1 }) : null, c1 = M((e) => hn(w) && us(e, { amount: cf }).length > 0, [
		us,
		w,
		cf
	]), l1 = M((e) => {
		let t = g(e), n = c1(e), r = !T, i = n && r;
		return /* @__PURE__ */ I("div", {
			"data-pc-ui": "",
			"data-slot": "quick-payment-accordion-panel-stack",
			className: O("flex min-w-0 flex-col", i ? "gap-[var(--pc-resolved-space-stack-gap,0.75rem)]" : "gap-[var(--pc-resolved-space-stack-gap-compact,0.5rem)]"),
			children: [
				n && /* @__PURE__ */ F(ai, {
					paymentType: e,
					amount: _u,
					onTopUpAccepted: rf
				}),
				/* @__PURE__ */ F(pr, {
					paymentType: e,
					selectionId: t,
					amountValue: J,
					hideAmountField: !0,
					presentedAmountError: ng,
					onActionsChange: po,
					onPromptStateChange: h_,
					onPreparedValues: sp,
					onValuesChange: cp,
					valueOverrides: fl,
					surfaceChrome: "plain",
					fieldPanelMode: "none",
					submitMode: ep?.submitMode,
					reserveTrailingActionSpace: r && !i,
					animateEntrance: !1
				}, t),
				r && /* @__PURE__ */ F(sr, {
					domScope: "quick-payment-accordion-actions",
					items: em,
					adaptive: !1
				})
			]
		});
	}, [
		ng,
		fl,
		sp,
		cp,
		h_,
		rf,
		c1,
		J,
		em,
		ep?.submitMode,
		T,
		_u
	]), u1 = M((e) => fg ? /* @__PURE__ */ F(mr, {
		amountDisplay: lg,
		summaryFields: cg,
		rowVariants: mg
	}) : null, [
		cg,
		lg,
		fg,
		mg
	]), d1 = M((e) => un(e) || rn(e) || !T || c1(e), [c1, T]), f1 = M((e) => d1(e) || fg, [d1, fg]), p1 = M((e) => {
		if (v) return;
		let t = ns(e);
		if (!t || ou(t)) return;
		let n = g(t);
		H.some((e) => g(e) === n) && (il && W === n && f1(t) ? (ps(), ui?.(t)) : (fs(n, { availableBonuses: ds(t, { amount: _d }) }), si?.(t)));
	}, [
		W,
		_d,
		ps,
		ds,
		ns,
		f1,
		il,
		v,
		ou,
		ui,
		si,
		H,
		fs
	]), m1 = j("account.delete.title"), h1 = M((e) => aa && e.accountId ? /* @__PURE__ */ F(ra, {
		size: "sm",
		variant: "neutral",
		appearance: "ghost",
		"aria-label": m1,
		disabled: v,
		onClick: () => {
			sc(e);
		},
		iconOnly: !0,
		label: m1,
		leadingIcon: /* @__PURE__ */ F(rr, {})
	}) : null, [
		m1,
		v,
		sc,
		aa
	]), g1 = _g && nl ? /* @__PURE__ */ F("div", {
		"data-pc-ui": "",
		"data-slot": "quick-payment-payment-types",
		className: O("w-full", ca),
		style: la({
			index: o_,
			total: i_,
			direction: "forward",
			baseDelayMs: 70,
			staggerMs: 36
		}),
		children: rl ? /* @__PURE__ */ F(ti, {
			paymentTypes: H,
			paymentTypeGroups: rs,
			domScope: "quick-payment",
			selectedPaymentType: x,
			onSelect: p1,
			renderActions: h1,
			renderPanel: l1,
			renderFooter: u1,
			hasPanel: f1,
			hasPanelBody: d1,
			collapsible: il,
			isPaymentTypeDisabled: dd,
			interactionLocked: v,
			preserveDisabledSelection: !0,
			showMeta: !0,
			bonusEvaluationContext: lf
		}) : /* @__PURE__ */ F(ni, {
			paymentTypes: H,
			paymentTypeGroups: rs,
			domScope: "quick-payment",
			listStyle: nl,
			selectable: !0,
			selectedPaymentType: x,
			onSelect: p1,
			renderActions: h1,
			isPaymentTypeDisabled: dd,
			interactionLocked: v,
			preserveDisabledSelection: !0,
			showMeta: !0,
			bonusEvaluationContext: lf
		})
	}) : null, _1 = t1 || g1 ? /* @__PURE__ */ I("div", {
		"data-pc-ui": "",
		"data-slot": "quick-payment-payment-list-stack",
		className: O("flex w-full flex-col", _i),
		children: [t1, g1]
	}) : null, e0 = ad ? /* @__PURE__ */ I("div", {
		"data-pc-ui": "",
		className: "flex w-full flex-col gap-[var(--pc-resolved-space-stack-gap,0.75rem)]",
		children: [/* @__PURE__ */ F(ar, {
			content: ad,
			forceVisible: !0
		}), od]
	}) : null, t0 = g_ || _1 || i1 || e0 ? /* @__PURE__ */ I(to, { children: [
		g_,
		_1,
		s1,
		i1,
		e0,
		cc
	] }) : void 0, n0 = !!(g_ || i1 || _1 && ll), r0 = !!(n0 || e0), i0 = !n0 || !!fo, a0 = r0 && !i0 ? "protected-surface-not-ready" : pp ? "invalid-state" : void 0, o0 = M((e) => {
		if (e === k) return;
		let t = k ? er?.find((e) => e.code === k) : void 0, n = e ? er?.find((t) => t.code === e) : void 0;
		(!e || n) && (gs(e), t && ua?.(t), n && sa?.(n));
	}, [
		er,
		ua,
		sa,
		gs,
		k
	]), s0 = P(() => H.flatMap((e) => {
		let t = g(e), n = et(e), r = u({
			paymentType: e,
			id: t,
			label: n ? c(n) : fa(e.nameKeys ?? e.name),
			method: b,
			currency: D,
			formatMoney: rd,
			minimumLabel: A("field.limits.min.label"),
			maximumLabel: A("field.limits.max.label"),
			selected: W === t,
			disabled: ou(e),
			unavailable: se(e)
		});
		return r ? [r] : [];
	}), [
		W,
		D,
		b,
		rd,
		ou,
		H,
		A,
		fa
	]), c0 = P(() => (U ? us(U, { amount: _d }) : (er ?? []).map((e) => ({
		bonus: e,
		status: "available",
		reasons: []
	}))).map(({ bonus: e, status: t }) => ({
		id: e.code,
		title: A(e.title),
		description: A(e.description),
		selected: e.code === k,
		available: t === "available"
	})), [
		_d,
		er,
		us,
		U,
		k,
		A
	]), { createAction: l0, revision: u0 } = nt({
		kind: "screen",
		id: "combo",
		scope: "content"
	}), d0 = P(() => q ? lc.map((e) => ({
		amount: s(e, D, rd),
		selected: n(ul) && te(e, ul) === 0,
		disabled: v || !ud(e)
	})) : [], [
		D,
		rd,
		v,
		ul,
		ud,
		q,
		lc
	]), f0 = P(() => ({
		screen: "combo",
		revision: u0,
		busy: v || mp,
		amountEntryVisible: q,
		amount: s(ul, D, p ? () => lg ?? "" : rd),
		...K && X && td ? { amountError: r(A(td), X) } : {},
		method: b,
		amountLocked: p,
		amountLabel: A("field.amount.label"),
		paymentTypesLabel: A("cta.choose_payment_type"),
		continueLabel: A("cta.continue"),
		paymentTypes: s0,
		paymentTypeGroups: rs,
		suggestedAmounts: d0,
		bonuses: c0,
		selectedBonusId: k,
		protectedSurfaceRequired: r0,
		protectedSurfaceReady: i0,
		...r0 ? { protectedSurfaceLabel: A(ee) } : {},
		canContinue: !pp
	}), [
		X,
		K,
		D,
		i0,
		r0,
		pp,
		mp,
		rd,
		lg,
		v,
		p,
		b,
		c0,
		s0,
		rs,
		d0,
		ul,
		A,
		u0,
		k,
		q,
		td
	]), p0 = P(() => ({
		setAmount: l0("setAmount", (e) => {
			lp(e);
		}, {
			busy: v,
			validate: (e) => gt("", e) === e,
			unavailableReason: p || !q ? "invalid-state" : void 0
		}),
		selectPaymentType: l0("selectPaymentType", p1, {
			busy: v,
			validate: (e) => s0.some((t) => t.id === e && !t.disabled && !t.unavailable)
		}),
		selectBonus: l0("selectBonus", o0, {
			busy: v,
			validate: (e) => e === null || c0.some((t) => t.id === e && t.available)
		}),
		continue: l0("continue", () => hp(), {
			busy: v || mp,
			unavailableReason: a0
		})
	}), [
		l0,
		mp,
		p1,
		hp,
		o0,
		lp,
		v,
		p,
		a0,
		c0,
		s0,
		q
	]), m0 = M((e) => /* @__PURE__ */ I("div", {
		"data-pc-ui": "",
		id: m.id("route-quick-payment"),
		"data-pc-route": "combo",
		className: O(m.className("route-quick-payment"), m.className("route-combo"), "pc-geometry relative flex min-h-full flex-col", T ? "flex-auto shrink-0" : "flex-1", gi),
		children: [
			/* @__PURE__ */ F(oi, {}),
			le && X && !n0 && /* @__PURE__ */ F("div", {
				"data-pc-ui": "",
				className: rc,
				children: /* @__PURE__ */ F(ur, {
					id: ld,
					message: X
				})
			}),
			e
		]
	}), [
		m,
		ld,
		X,
		n0,
		le,
		T
	]), h0 = /* @__PURE__ */ F(da, {
		layout: c_,
		hasLimitMeta: ig,
		attachedSummary: d_,
		locked: p || v,
		theme: l_,
		rootAttributes: m_,
		titleStyle: la({
			index: 0,
			total: i_,
			direction: "reverse",
			baseDelayMs: 12,
			staggerMs: 24
		}),
		inputStyle: la({
			index: 0,
			total: i_,
			direction: "reverse",
			baseDelayMs: 58,
			staggerMs: 38
		}),
		header: u_,
		amount: /* @__PURE__ */ F(mo, {
			inputRef: ro,
			value: V,
			onChange: lp,
			onSubmit: _p,
			onFocusChange: nm,
			canSubmit: !pp,
			disabled: p || v,
			invalid: !!X,
			errorDescriptionId: X && (tg || p) ? ld : void 0,
			limits: iu,
			showMeta: !1,
			reserveEmptyLimitMetaSpace: !0,
			align: "right",
			currency: D,
			locale: hi,
			formatOptions: ta,
			clearOnFocus: S && !p && !v,
			animateValueChange: so.changeOrigin === "programmatic"
		}),
		renderSuggestions: rg ? (e) => /* @__PURE__ */ F(di, {
			suggestions: lc,
			activeSuggestion: V,
			onSelect: up,
			disabled: v,
			formatLabel: sm,
			amountLimits: iu,
			isSuggestionSupported: ud,
			size: "xs",
			className: e
		}) : void 0
	});
	return /* @__PURE__ */ I(to, { children: [mm && pc && /* @__PURE__ */ F(sn, {
		sourceId: pc,
		state: gm
	}), /* @__PURE__ */ F(nn, {
		isLoading: eu,
		loaderLabel: j("loading.payment_types"),
		loaderLabelKey: "loading.payment_types",
		loaderTestId: "cashier-payment-types-loading",
		children: /* @__PURE__ */ F(h, {
			id: "combo",
			bonusPreviewOwned: !!(__ || t1 || ll && U && c1(U)),
			model: f0,
			actions: p0,
			deferPresentationUpdates: r0,
			frame: m0,
			protectedContent: t0,
			children: (e) => /* @__PURE__ */ I(to, { children: [
				/* @__PURE__ */ F("div", {
					"data-pc-ui": "",
					className: O("flex flex-1 flex-col items-center", _h ? "justify-start" : eg),
					children: /* @__PURE__ */ F("div", {
						"data-pc-ui": "",
						className: O(rc, "[container-type:inline-size]"),
						children: /* @__PURE__ */ I(go, {
							className: _h ? "pbs-[var(--pc-resolved-space-stack-gap-compact,0.5rem)]" : void 0,
							children: [
								dr && (ad || hh) && /* @__PURE__ */ I(go, {
									"data-slot": "quick-payment-prompt-sticky-anchor",
									className: nc,
									style: la({
										index: 0,
										total: i_,
										direction: "reverse",
										baseDelayMs: 12,
										staggerMs: 24
									}),
									children: [
										ad && /* @__PURE__ */ F(ar, {
											content: ad,
											inSurfaceStack: !0
										}),
										hh && /* @__PURE__ */ F(ar, {
											messageId: tg ? ld : void 0,
											content: hh,
											inSurfaceStack: !0
										}),
										/* @__PURE__ */ F("div", {
											"data-pc-ui": "",
											"aria-hidden": "true",
											"data-slot": "quick-payment-prompt-sticky-fade",
											hidden: !0
										})
									]
								}),
								!dr && fh && /* @__PURE__ */ F("div", {
									"data-pc-ui": "",
									className: nc,
									style: la({
										index: 1,
										total: i_,
										direction: "reverse"
									}),
									children: /* @__PURE__ */ F(ar, {
										messageId: tg ? ld : void 0,
										content: fh,
										forceVisible: !0,
										inSurfaceStack: !0
									})
								}),
								G && p && X && !tg && /* @__PURE__ */ F(ur, {
									id: ld,
									message: X
								}),
								(e_ || e.hasContent) && /* @__PURE__ */ I(go, {
									"data-slot": "quick-payment-surface-stack",
									className: O("pc-enter-rise", "empty:hidden"),
									children: [
										e.top,
										!pg && e.hasSummaryContent && /* @__PURE__ */ F(fi, {
											summaryFields: [],
											merchantElements: !0,
											onlyMerchantElements: !0
										}),
										hg && /* @__PURE__ */ I("div", {
											"data-pc-ui": "",
											className: "min-w-0 w-full",
											children: [h0, d_ && e1]
										}),
										!d_ && f_ && e1,
										n1,
										__,
										g_,
										_1,
										!d_ && !f_ && e1,
										e.bottom,
										s1,
										r1
									]
								})
							]
						})
					})
				}),
				n_ && pe && no(/* @__PURE__ */ F("div", {
					"data-pc-ui": "",
					"data-slot": "payment-type-picker-docked",
					className: rc,
					children: /* @__PURE__ */ F(ho, {
						isPaymentTypeDisabled: ou,
						bonusEvaluationContext: lf,
						floating: !1,
						animationStyle: la({
							index: s_,
							total: i_,
							direction: "forward",
							baseDelayMs: 70,
							staggerMs: 36
						})
					})
				}), pe),
				i1,
				od
			] })
		})
	})] });
}
export { ms as a, ps as i, cc as n, es as o, sc as r, go as s, lc as t };
