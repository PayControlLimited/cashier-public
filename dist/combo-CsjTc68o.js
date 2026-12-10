/* CASHIER_CORE_CRYPTO_SELECT=0 */
import { CashierMethods as e, CashierSuggestAction as t } from "./types/CashierConfig.js";
import { F as n, H as r, M as i, N as a, P as o, ct as s, dt as c, ft as l, j as u, ut as d } from "./purchase-BkVpFFS4.js";
import { A as f, Cn as ee, En as te, G as ne, Gn as re, Hn as ie, I as ae, Jn as p, Mn as oe, N as se, On as ce, Ot as le, Q as ue, Qt as m, S as de, Sn as fe, T as pe, Tt as me, Un as he, Wn as h, Y as g, Zn as _, _n as ge, a as _e, bi as ve, bn as v, di as y, f as ye, hn as be, i as xe, ii as b, j as Se, kn as Ce, ln as x, lt as we, m as Te, mn as Ee, n as De, nt as Oe, oi as ke, pi as Ae, pr as je, rt as Me, sn as S, ui as Ne, un as Pe, ut as Fe, v as C, vi as Ie, vn as Le, wi as Re, wn as ze, xi as Be, xn as Ve, xr as He, xt as Ue, y as We, yn as Ge, yt as Ke } from "./usePaymentSelection-B2vRHDrX.js";
import { et as qe } from "./Select-Cel82Azj.js";
import { A as Je, B as Ye, C as Xe, Dt as Ze, It as Qe, Lt as $e, M as et, Mt as w, N as tt, O as nt, R as rt, U as it, V as at, a as ot, b as st, c as ct, d as lt, f as T, g as ut, h as dt, i as ft, j as pt, k as mt, l as ht, m as E, n as gt, o as _t, p as vt, pt as yt, q as bt, r as xt, s as St, t as Ct, tt as wt, u as D, v as Tt, w as Et, y as Dt, z as Ot } from "./PaymentTypeSelectionNotice-CXqYxKRX.js";
import { g as kt, m as At, s as jt, u as Mt, v as Nt, w as Pt, y as Ft } from "./CircularProgress-CyIclrdA.js";
import { At as It, Ct as Lt, Et as Rt, Tt as zt } from "./previewScope-DbvfD39K.js";
import { Ai as O, Gn as k, a as Bt, hr as Vt } from "./icons-B55ve3oS.js";
import { c as Ht } from "./uiTheme-DuMkpnLI.js";
import { m as Ut, y as Wt } from "./PaymentAccordionView-CbcimY1-.js";
import { n as A, t as Gt } from "./QuickPaymentAmountView-BDbnysAT.js";
import { t as Kt } from "./fileRoute-BgsYaR5d.js";
import { t as j } from "./CashierEntry-CVKCP1td.js";
import { cloneElement as qt, createContext as Jt, useCallback as M, useContext as Yt, useEffect as N, useMemo as P, useReducer as Xt, useRef as Zt, useState as Qt } from "react";
import { Fragment as $t, jsx as F, jsxs as I } from "react/jsx-runtime";
import { createPortal as en } from "react-dom";
// src/utils/pendingWithdrawals.ts
var tn = 1, nn = 100, L = /* @__PURE__ */ new Set([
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
}, rn = (e) => {
	if (!L.has(e.subStatus)) return null;
	let t = R(e.amount);
	return t === null ? null : {
		...e,
		amountValue: t.value,
		amountCurrency: t.currency
	};
}, an = (e) => (e ?? []).flatMap((e) => {
	let t = rn(e);
	return t ? [t] : [];
}), z = async (e, t, n) => {
	let { data: r, error: i } = await ke({
		client: t,
		query: {
			...e,
			method: "payout",
			page: tn,
			pageSize: nn
		},
		cache: "no-store",
		signal: n
	});
	if (i) throw Error("Failed to fetch pending withdrawal history.");
	return {
		payments: an(r?.payments),
		totalItems: r?.totalItems ?? 0,
		totalPages: r?.totalPages ?? 0,
		currentPage: r?.currentPage ?? tn,
		pageSize: r?.pageSize ?? nn
	};
}, B = async ({ client: e, merchantId: t, userId: n, sessionId: r, paymentId: i, signal: a }) => {
	let { data: o, error: s } = await b({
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
}, on = (e) => e.length === 0 ? null : ["pending-withdrawal-cancellation", ...e.map((e) => [
	e.paymentId,
	e.amountValue,
	e.amountCurrency,
	e.subStatus
].join(":"))].join("|"), sn = (e) => {
	let t = /* @__PURE__ */ new Map();
	for (let n of e) t.set(n.amountCurrency, (t.get(n.amountCurrency) ?? 0) + n.amountValue);
	return [...t].map(([e, t]) => ({
		currency: e,
		amount: t
	}));
};
// ../ui-foundation/src/lib/icons/InteractivePromptReadyIcon.tsx
function cn({ className: e, strokeWidth: t = k }) {
	return /* @__PURE__ */ F(Vt, {
		"data-pc-ui": "",
		size: 20,
		"aria-hidden": "true",
		focusable: "false",
		className: e,
		strokeWidth: t
	});
}
// ../ui-foundation/src/lib/icons/CheckCircleIcon.tsx
function ln({ className: e, strokeWidth: t = k }) {
	return /* @__PURE__ */ F(Vt, {
		"data-pc-ui": "",
		size: 16,
		"aria-hidden": "true",
		focusable: "false",
		className: e,
		strokeWidth: t
	});
}
// ../cashier-ui/src/PendingWithdrawalListView.tsx
function un({ items: e, onSelect: t, isDisabled: n = !1, focusPaymentId: r = null, isFocusRestoreActive: i = !1 }) {
	let a = Zt(null);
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
	}, [r, i]), /* @__PURE__ */ F(w, {
		inDrawer: !0,
		className: "px-[var(--pc-resolved-space-inset,1rem)] pbe-[var(--pc-resolved-space-inset,1rem)]",
		children: e.map(({ id: e, amount: i, supportingText: o }) => {
			let s = [i, o].filter(Boolean).join(", ");
			return /* @__PURE__ */ F(Lt, {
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
					...Ht({
						appearance: "outline",
						disabled: n
					}),
					"--pc-resolved-item-radius": "var(--pc-radius-pending-withdrawal,var(--pc-radius-list-item,var(--pc-radius-2xl)))"
				},
				className: O(Pt, !n && "hover:[background:var(--pc-resolved-item-background-hover)] hover:text-[var(--pc-resolved-item-text-hover)] active:[background:var(--pc-resolved-item-background-active)] active:text-[var(--pc-resolved-item-text-active)]", "text-start focus-visible:border-[var(--pc-color-button-focus-ring,var(--pc-color-input-focus-ring))] focus-visible:ring-[length:var(--pc-size-button-focus-ring,3px)] focus-visible:ring-[var(--pc-color-button-focus-ring,var(--pc-color-input-focus-ring))] disabled:cursor-not-allowed disabled:opacity-55"),
				"aria-label": s || void 0,
				onClick: () => {
					t(e);
				},
				children: /* @__PURE__ */ I(zt, {
					render: /* @__PURE__ */ F("span", { "data-pc-ui": "" }),
					children: [/* @__PURE__ */ F(It, {
						render: /* @__PURE__ */ F("span", { "data-pc-ui": "" }),
						className: "line-clamp-none min-w-0 break-words text-[var(--pc-resolved-item-title)]",
						children: i
					}), o && /* @__PURE__ */ F(Rt, {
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
var dn = (e, t, n) => e && e !== t ? e : n;
function fn({ value: e, onChange: t, currency: n, locale: r, formatOptions: i, limits: a, ...o }) {
	let s = Ke(), { translateKey: c } = me(), l = e.length > 0 ? e : "", { currencyFormatter: u } = Fe(n, r, i), d = P(() => x(l, u) || l, [u, l]), f = P(() => {
		if (!l) return null;
		let e = Number(l);
		return !Number.isFinite(e) || u && u.format(e) !== d ? null : e;
	}, [
		u,
		l,
		d
	]), ee = a?.min ?? "", te = a?.max ?? "", ne = ee ? Pe(ee, u, void 0, r) || ee : "", re = te ? Pe(te, u, void 0, r) || te : "", ie = P(() => {
		if (!u || typeof u.resolvedOptions != "function") return null;
		let { locale: e, notation: t, ...n } = u.resolvedOptions(), r = { ...n };
		return t !== "scientific" && t !== "engineering" && (r.notation = t), {
			locales: e,
			format: r,
			suffix: u.currencyCodeSuffix || void 0
		};
	}, [u]), ae = c("field.amount.label"), p = dn(c("field.limits.min.label"), "field.limits.min.label", "Min"), oe = dn(c("field.limits.max.label"), "field.limits.max.label", "Max"), se = M((n) => {
		t(Ne(e, n));
	}, [t, e]), ce = y(e, a);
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
		onEdit: se,
		formattedValue: d,
		numericValue: f,
		numberFlowConfig: ie,
		formattedMinLimit: ne,
		formattedMaxLimit: re,
		amountLabel: ae,
		minLimitLabel: p,
		maxLimitLabel: oe,
		isOutOfRange: ce.isOutOfRange,
		attributes: (e) => ({
			...s.attrs(e),
			id: s.id(e)
		})
	});
}
// src/components/PaymentTypePicker.tsx
function pn({ animationStyle: e, bonusEvaluationContext: t, floating: n = !0, isPaymentTypeDisabled: r }) {
	let i = de(), { entryDecision: a, uiComboView: o, uiComboView__PaymentTypes: s, onPaymentTypeSelected: c, uiAccountDelete: l } = Yt(le), { translateKey: u } = me(), { paymentTypesList: d, selectablePaymentTypesList: f, paymentTypeGroups: ee } = _e(), { getBonusCountForPaymentType: te, getAvailableBonusesForPaymentType: ne } = xe(), { selectedPaymentType: ae, selectPaymentType: oe, ensureDefaultSelection: se } = De(), { requestAccountDelete: ce, actionConfirmationModal: ue } = lt();
	N(() => {
		o && fe(s) && se(f);
	}, [
		se,
		f,
		o,
		s
	]);
	let m = P(() => p(d, ae), [d, ae]), pe = f.length > 0 || !!m, he = !!(m || a?.pendingPreselectionId), g = f.length > 1 || he && f.some((e) => e !== m), _ = o && fe(s) && g && !i, ge = P(() => m ? ie(m) : null, [m]), ve = P(() => {
		if (!m) return null;
		let e = te(m, t), n = h(m);
		return e > 0 ? /* @__PURE__ */ F(E, {
			count: e,
			domSlug: n
		}) : null;
	}, [
		t,
		te,
		m
	]), v = u("cta.choose_payment_type"), y = u("cta.interactive_prompt.choose_payment_type.title"), ye = u("account.delete.title"), be = m?.name ?? "cta.choose_payment_type", b = m ? h(m) : be, Se = M((e, t) => {
		if (i) return;
		let n = p(f, e);
		n && !re(n) && !r(n) && (oe(h(n), { availableBonuses: ne(n) }), c && c(n)), t();
	}, [
		ne,
		i,
		r,
		c,
		f,
		oe
	]), Ce = M((e) => l && e.accountId ? /* @__PURE__ */ F(Bt, {
		size: "sm",
		variant: "neutral",
		appearance: "ghost",
		"aria-label": ye,
		disabled: i,
		onClick: () => {
			ce(e);
		},
		iconOnly: !0,
		label: ye,
		leadingIcon: /* @__PURE__ */ F(qe, {})
	}) : null, [
		ye,
		i,
		ce,
		l
	]);
	return /* @__PURE__ */ F(D, {
		domScope: "payment-type-picker",
		title: /* @__PURE__ */ F(We, { children: v }),
		triggerLabel: v,
		canOpen: _,
		shouldRender: o && fe(s) && pe,
		animationStyle: e,
		floating: n,
		actionContent: ue,
		triggerContent: ({ toggle: e }) => /* @__PURE__ */ F(ht, {
			domSlug: b,
			name: be,
			presentationPaymentType: m ?? void 0,
			nameKeys: m?.nameKeys,
			logo: m?.logo,
			logoContent: m ? void 0 : Je("h-full w-full"),
			limits: m?.limits,
			fee: m?.fee,
			showMeta: !0,
			compact: !0,
			bonusLabel: ve,
			title: ge ?? void 0,
			interactive: !1,
			isDisabled: i,
			hoverMode: _ ? "group" : "none",
			themeSlot: "payment-type-picker",
			actions: _ ? /* @__PURE__ */ F(ct, {
				label: y,
				disabled: i,
				onClick: e
			}) : void 0,
			actionStopsPropagation: !0
		}),
		children: ({ close: e }) => /* @__PURE__ */ F(vt, {
			isPaymentTypeDisabled: r,
			paymentTypes: f,
			paymentTypeGroups: ee,
			domScope: "picker",
			inDrawer: !0,
			showMeta: !0,
			onSelect: (t) => {
				Se(t, e);
			},
			interactionLocked: i,
			renderActions: Ce
		})
	});
}
// src/components/PaymentSurfaceStack.tsx
function mn({ className: e, spaceAfter: t = !1, ...n }) {
	return /* @__PURE__ */ F("div", {
		"data-pc-ui": "",
		...n,
		className: O("pc-geometry flex flex-col", Mt, t && "pbe-[var(--pc-resolved-space-stack-gap,0.75rem)]", e)
	});
}
// src/context/interactivePrompt.tsx
var hn = Jt({
	dismissPrompt: () => {},
	isPromptDismissed: () => !1
}), V = () => Yt(hn);
function gn({ children: e }) {
	let [t, n] = Qt(() => /* @__PURE__ */ new Set()), r = M((e) => {
		e && n((t) => {
			if (t.has(e)) return t;
			let n = new Set(t);
			return n.add(e), n;
		});
	}, []), i = M((e) => e ? t.has(e) : !1, [t]), a = P(() => ({
		dismissPrompt: r,
		isPromptDismissed: i
	}), [r, i]);
	return /* @__PURE__ */ F(hn.Provider, {
		value: a,
		children: e
	});
}
// src/utils/pendingWithdrawalDisplay.ts
var _n = (e, t, n) => [n(he(e.paymentType, e.method)), t(e.createdAt)].filter(Boolean).join(" · ");
// src/components/PendingWithdrawalSelectionList.tsx
function vn({ pendingWithdrawals: e, formatPendingWithdrawalAmount: t, formatDisplayValue: n, onSelect: r, ...i }) {
	let { translateKeys: a } = me(), o = e.map((e) => ({
		id: e.paymentId,
		amount: t(e),
		supportingText: _n(e, n, a)
	}));
	return /* @__PURE__ */ F(un, {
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
], yn = (e, t, n = !0) => ({
	queryKey: H(e),
	queryFn: () => z(e, t),
	enabled: n && !!(e.merchantId && e.userId && e.sessionId),
	staleTime: 6e4,
	gcTime: 6e5
}), bn = Jt({
	interactivePromptContent: null,
	pendingWithdrawalDrawer: null,
	attachSuccessFooter: (e) => e
}), xn = "text-sm font-medium leading-5 text-[var(--pc-color-success-foreground)]", Sn = {
	isDrawerOpen: !1,
	selectedPaymentId: null,
	cancellingPaymentId: null,
	cancellationState: null
}, Cn = (e) => ({
	baselinePaymentIds: e.map((e) => e.paymentId),
	cancelledPayments: []
}), wn = (e, t) => {
	let n = e.cancelledPayments.map((e) => e.paymentId), r = e.baselinePaymentIds.filter((e) => !n.includes(e));
	if (t.length === 0) return r.length === 0 && e.cancelledPayments.length > 0;
	let i = t.map((e) => e.paymentId), a = new Set(r);
	return i.length === a.size && i.every((e) => a.has(e));
}, Tn = (e, t) => {
	switch (t.type) {
		case "reset": return Sn;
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
			if (!t.featureEnabled) return Sn;
			let n = e.cancellationState === null ? t.pendingWithdrawals.length > 0 ? Cn(t.pendingWithdrawals) : null : wn(e.cancellationState, t.pendingWithdrawals) ? e.cancellationState : t.pendingWithdrawals.length > 0 ? Cn(t.pendingWithdrawals) : null, r = t.pendingWithdrawals.length > 1 && e.isDrawerOpen, i = e.selectedPaymentId && t.pendingWithdrawals.some((t) => t.paymentId === e.selectedPaymentId) ? e.selectedPaymentId : null;
			return r === e.isDrawerOpen && i === e.selectedPaymentId && n === e.cancellationState ? e : {
				...e,
				isDrawerOpen: r,
				selectedPaymentId: i,
				cancellationState: n
			};
		}
		case "record-success": {
			let n = e.cancellationState ?? Cn(t.pendingWithdrawals);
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
}, En = ({ pendingWithdrawals: e, activePendingWithdrawal: t, isPaymentInteractionLocked: n, isCancelling: r, isDrawerOpen: i, onDismiss: a, onCancel: o, onView: s, formatPendingWithdrawalAmount: c, formatPendingWithdrawalTotals: l, successFooter: u }) => {
	if (!t) return null;
	let d = e.length, f = d === 1;
	return {
		legacyTitle: "Hold on a second",
		titleKey: "pending_withdrawal.cancel.title",
		bodyKey: f ? "pending_withdrawal.cancel.single.desc" : "pending_withdrawal.cancel.multi.desc",
		bodyValues: f ? { amount: c(t) } : {
			count: String(d),
			totalAmount: l(e)
		},
		icon: /* @__PURE__ */ F(Ft, {}),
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
			id: f ? "pending-withdrawal-cancel" : "pending-withdrawal-view",
			labelKey: f ? "cta.cancel_pending_withdrawal" : "cta.view",
			legacyLabel: f ? "Yes, please!" : "View",
			onClick: f ? o : s,
			disabled: r || i || n,
			variant: "primary"
		}]
	};
}, Dn = ({ successFooter: e }) => e ? {
	legacyTitle: "Nice!",
	titleKey: "pending_withdrawal.cancel.confirmed.title",
	legacyBody: "Your pending withdrawal has been cancelled.",
	bodyKey: "pending_withdrawal.cancel.confirmed.desc",
	icon: /* @__PURE__ */ F(ln, {}),
	tone: "success",
	footer: e
} : null, On = ({ actionConfirmationModal: e, formatDisplayValue: t, formatPendingWithdrawalAmount: n, isActionConfirmationOpen: r, isDrawerOpen: i, isSelectionDisabled: a, selectedPaymentId: o, onClose: s, onSelect: c, pendingWithdrawals: l, title: u }) => /* @__PURE__ */ I($t, { children: [l.length > 1 && /* @__PURE__ */ F(bt, {
	isOpen: i && !r,
	onClose: s,
	title: u,
	children: /* @__PURE__ */ F(vn, {
		pendingWithdrawals: l,
		formatPendingWithdrawalAmount: n,
		formatDisplayValue: t,
		onSelect: c,
		isDisabled: a,
		focusPaymentId: o,
		isFocusRestoreActive: i && !r
	})
}), e] });
function kn({ children: n }) {
	let r = pe(), i = de(), a = Yt(le), { merchantId: o, userId: s, sessionId: c, debug: l, locale: u, currencyFormatOptions: d, method: ee, lockAmount: te, uiInteractivePrompts: ne, uiSuggestAction: re, onPendingWithdrawalCancelled: ie } = a, ae = a.uiCancelPendingPayout === !0, { translateKey: p, translateKeys: oe } = me(), { formatDisplayValue: ce } = we(), ue = P(() => {
		try {
			return new Intl.ListFormat(u, {
				style: "long",
				type: "conjunction"
			});
		} catch {
			return null;
		}
	}, [u]), { dismissPrompt: m, isPromptDismissed: fe } = V(), he = se(), [h, g] = Xt(Tn, Sn), { isDrawerOpen: ge, selectedPaymentId: _e, cancellingPaymentId: ve, cancellationState: v } = h, y = ee === e.PAYIN && !te && ne && ae && re.includes(t.ON_PENDING_PAYOUT_CANCEL) && !!(o && s && c), ye = P(() => ({
		merchantId: o,
		userId: s,
		sessionId: c
	}), [
		o,
		c,
		s
	]), be = P(() => H(ye), [ye]), { data: xe } = Se(yn(ye, r, y)), b = P(() => xe?.payments ?? [], [xe?.payments]), Ce = P(() => {
		let e = /* @__PURE__ */ new Map(), t = [...b, ...v?.cancelledPayments ?? []];
		for (let n of t) e.has(n.amountCurrency) || e.set(n.amountCurrency, S(n.amountCurrency, u, d));
		return e;
	}, [
		v?.cancelledPayments,
		d,
		u,
		b
	]), Te = M((e) => x(e.amountValue, Ce.get(e.amountCurrency)), [Ce]), Ee = M((e) => {
		let t = e.map((e) => x(e.amount, Ce.get(e.currency))).filter(Boolean);
		return t.length <= 1 ? t[0] ?? "" : ue?.format(t) ?? t.join(", ");
	}, [ue, Ce]), De = M((e) => Ee(sn(e)), [Ee]), Oe = P(() => on(b), [b]), ke = fe(Oe), Ae = b.length === 1 ? b[0] : b.at(0) ?? null, { openActionConfirmation: je, actionConfirmationModal: Me, isActionConfirmationOpen: Ne, closeActionConfirmation: Pe } = T({ isConfirmDisabled: i });
	N(() => {
		g({ type: "reset" }), Pe();
	}, [
		Pe,
		y,
		o,
		c,
		s
	]), N(() => {
		ke && g({ type: "dismiss" });
	}, [ke]), N(() => {
		g({
			type: "sync-pending-withdrawals",
			pendingWithdrawals: b,
			featureEnabled: y
		});
	}, [y, b]), N(() => {
		i && (g({ type: "close-drawer" }), Pe());
	}, [Pe, i]);
	let { mutateAsync: Fe, isPending: C } = f({
		mutationFn: async (e) => await B({
			client: r,
			merchantId: o,
			userId: s,
			sessionId: c,
			paymentId: e.paymentId
		}),
		onSuccess: async (e, t) => {
			let n = b.filter((e) => e.paymentId !== t.paymentId);
			await he.invalidateQueries({ queryKey: be });
			try {
				n = (await he.query(yn(ye, r, !0))).payments;
			} catch {}
			let i = n.length, a = sn(n), o = a.find((e) => e.currency === t.amountCurrency)?.amount ?? 0;
			g({
				type: "record-success",
				payment: t,
				pendingWithdrawals: b
			}), _({
				callback: ie,
				callbackName: "onPendingWithdrawalCancelled",
				debug: l,
				payload: {
					paymentId: t.paymentId,
					amount: t.amountValue,
					currency: t.amountCurrency,
					createdAt: t.createdAt,
					remainingPendingCount: i,
					remainingPendingTotal: o,
					remainingPendingTotals: a
				}
			});
		},
		onSettled: () => {
			g({ type: "finish-cancelling" });
		}
	}), Ie = M(() => {
		!i && Oe && m(Oe);
	}, [
		Oe,
		m,
		i
	]), Le = M((e) => {
		if (C || i) return;
		let t = Te(e), n = _n(e, ce, oe);
		je({
			title: oe(["pending_withdrawal.cancel.confirmation.title", "pending_withdrawal.cancel.title"]),
			description: /* @__PURE__ */ I("div", {
				"data-pc-ui": "",
				className: "flex flex-col gap-2",
				children: [/* @__PURE__ */ F("p", {
					"data-pc-ui": "",
					children: it(oe(["pending_withdrawal.cancel.confirmation.desc", "pending_withdrawal.cancel.single.desc"]), { amount: t })
				}), n && /* @__PURE__ */ F("p", {
					"data-pc-ui": "",
					className: "text-sm leading-5 text-[var(--pc-color-foreground-muted)]",
					children: n
				})]
			}),
			confirmLabel: oe(["cta.confirm_cancel_pending_withdrawal", "cta.cancel_pending_withdrawal"]),
			confirmVariant: "danger",
			errorMessage: p("error.pending_withdrawal_cancel_failed"),
			onConfirm: async () => {
				g({
					type: "start-cancelling",
					paymentId: e.paymentId
				}), await Fe(e);
			}
		});
	}, [
		Fe,
		ce,
		Te,
		C,
		i,
		je,
		p,
		oe
	]), Re = M(() => {
		Ae !== null && Le(Ae);
	}, [Ae, Le]), ze = M((e) => {
		g({
			type: "select-payment",
			paymentId: e.paymentId
		}), Le(e);
	}, [Le]), Be = M(() => {
		C || i || b.length <= 1 || g({ type: "open-drawer" });
	}, [
		C,
		i,
		b.length
	]), Ve = M(() => {
		C || g({ type: "close-drawer" });
	}, [C]), He = P(() => {
		if (!v || v.cancelledPayments.length === 0) return null;
		let e = sn(v.cancelledPayments);
		return /* @__PURE__ */ F("p", {
			"data-pc-ui": "",
			className: xn,
			children: it(p("pending_withdrawal.cancel.success"), { amount: Ee(e) })
		});
	}, [
		v,
		Ee,
		p
	]), Ue = P(() => !y || ke ? null : Ae ? En({
		pendingWithdrawals: b,
		activePendingWithdrawal: Ae,
		isPaymentInteractionLocked: i,
		isCancelling: C,
		isDrawerOpen: ge,
		onDismiss: Ie,
		onCancel: Re,
		onView: Be,
		formatPendingWithdrawalAmount: Te,
		formatPendingWithdrawalTotals: De,
		successFooter: He
	}) : Dn({ successFooter: He }), [
		Ae,
		y,
		Te,
		De,
		Re,
		Ie,
		Be,
		C,
		i,
		ge,
		ke,
		b,
		He
	]), We = P(() => y ? /* @__PURE__ */ F(On, {
		actionConfirmationModal: Me,
		formatDisplayValue: ce,
		formatPendingWithdrawalAmount: Te,
		isActionConfirmationOpen: Ne,
		isDrawerOpen: ge,
		isSelectionDisabled: i || C || ve !== null,
		onClose: Ve,
		onSelect: ze,
		pendingWithdrawals: b,
		selectedPaymentId: _e,
		title: p("pending_withdrawal.cancel.drawer.title")
	}) : null, [
		Me,
		ve,
		y,
		ce,
		Te,
		Ve,
		ze,
		C,
		Ne,
		i,
		ge,
		b,
		_e,
		p
	]), Ge = M((e) => e, []), Ke = P(() => ({
		interactivePromptContent: Ue,
		pendingWithdrawalDrawer: We,
		attachSuccessFooter: Ge
	}), [
		Ge,
		Ue,
		We
	]);
	return /* @__PURE__ */ F(bn.Provider, {
		value: Ke,
		children: n
	});
}
var An = () => Yt(bn), jn = (e, t) => t === "Backspace" ? e.length === 0 ? e : e.slice(0, -1) : /^[0-9.]$/.test(t) ? Ne(e, `${e}${t}`) : e, Mn = (e) => {
	let t = e.trim();
	return /^\d*\.?\d*$/.test(t) ? t : e;
}, Nn = (e) => ({
	value: Mn(e),
	changeOrigin: "programmatic",
	hasExplicitSelection: !1
}), Pn = (e, t) => {
	let n = t.type === "user" ? Ne(e.value, t.value) : Mn(t.value), r = t.type === "user" ? "user" : "programmatic", i = t.type !== "sync-external" && !!t.markExplicitSelection;
	return e.value === n && e.changeOrigin === r && e.hasExplicitSelection === i ? e : {
		value: n,
		changeOrigin: r,
		hasExplicitSelection: i
	};
}, Fn = ({ paymentTypeSupportsAmount: e, visiblePaymentSummaryAmount: t }) => e ? t : "", In = "pc-enter-drift-item", Ln = Ue, Rn = "justify-center [@container_(max-height:620px)]:justify-start [@container_(max-height:620px)]:pbs-[var(--pc-resolved-space-inset,0.75rem)] [@container_(max-height:520px)]:pbs-[var(--pc-resolved-space-inset-compact,0.5rem)]", zn = 650, Bn = "interactive_prompt.quick_payment.ready.title", Vn = (e) => {
	let t = e;
	if (t.uiComboView) return;
	let n = ye(t);
	throw yt({
		to: n,
		replace: !0
	});
}, Hn = Kt("/combo/")({
	beforeLoad: ({ context: e }) => {
		Vn(e);
	},
	component: Un
});
function Un() {
	let { initialAmount: e, lockAmount: t, uiComboView: n, entryDecision: r } = Yt(le);
	return t && n && !r ? /* @__PURE__ */ F(j, {}) : /* @__PURE__ */ F(U, {
		initialAmount: e,
		lockAmount: t
	});
}
var Wn = (e) => {
	let t = He(e);
	return t.isValid ? t.amount ?? e : e;
}, Gn = (e, t) => {
	if (e === t) return !0;
	let n = He(e), r = He(t);
	return n.isValid && r.isValid && s(n.amount ?? e, r.amount ?? t) === 0;
};
function U({ initialAmount: t, lockAmount: f }) {
	let p = Ke(), se = ue("combo"), { bottomDockNode: pe } = wt(), he = Yt(le), _ = de(), { isSubscribed: y, publishInactive: ye } = Me(), { method: b, uiSuggestAmounts: Se, selectedPaymentType: x, entryDecision: ke, uiComboView: S, uiComboView__PaymentTypes: Pe, uiComboView__PaymentForm: Fe, gotoPaymentType: Ue, bonuses: We, uiPaymentConfirmView: Je, uiBonusesStyle: w, uiInteractivePrompts: ct, uiFixedControls: T, hasAppliedGotoPaymentType: ht, setCashierState: E, onPaymentTypeSelected: yt, onPaymentTypeDeselected: bt, currency: D, locale: Pt, currencyFormatOptions: Ft, user: It, uiShowFees: Lt, uiAccountDelete: Rt, paymentFormDraft: zt, selectedBonusCode: k, onBonusSelected: Vt, onBonusDeselected: Ht } = Yt(le), { resolveTextKey: A, resolveTextKeys: Kt, translateKey: j } = me(), Jt = ae(), tn = Zt(null), nn = Zt(!1), L = Zt(!1), R = Zt(!1), rn = Zt(null), an = Zt(null), [z, B] = Xt(Pn, t, Nn), [on, sn] = Qt(!1), [ln, un] = Qt(null), [dn, hn] = Qt({
		isComplete: !1,
		errorMessage: null,
		paymentTypeName: null
	}), V = z.value, gn = Zt(V), _n = Zt({
		amount: V,
		amountIsOutOfRange: !1,
		gotoPaymentType: Ue,
		selectedPaymentType: x,
		selectedPaymentTypeId: x,
		shouldShowBonusStep: !1,
		shouldSkipPaymentTypeSelection: !1,
		isPaymentTypesUnavailable: !1,
		isPaymentTypeSelectionMissing: !1,
		paymentTypeSupportsAmount: !0,
		method: b
	}), { getPaymentType: vn, selectablePaymentTypesList: H, paymentTypeGroups: yn, isLoading: bn, pendingWalletPaymentTypes: xn, isWalletReadinessPending: Sn, isError: Cn, retryPaymentTypes: wn } = _e(), { getBonusCountForPaymentType: Tn, getBonusAvailabilityForPaymentType: En, getAvailableBonusesForPaymentType: Dn } = xe(), { selectPaymentType: On, clearPaymentSelection: kn } = De(), { selectBonusCode: Mn } = rt(), { requestAccountDelete: Vn, actionConfirmationModal: Hn } = lt();
	N(() => {
		gn.current = V;
	}, [V]), N(() => {
		L.current = !1, R.current = !1, B({
			type: "sync-external",
			value: t
		});
	}, [t]), N(() => {
		nn.current && (nn.current = !1, tn.current?.blur());
	}, [V]);
	let Un = P(() => l(Se), [Se]), U = P(() => x ? vn(x) : null, [vn, x]), Kn = U ? h(U) : null, qn = Kn ? `quick-payment-form:${Kn}` : null, W = Kn ?? x, Jn = H.length > 0, G = Jn || !!U, Yn = bn || !G && Sn, Xn = !!(Kn && H.some((e) => h(e) === Kn)), Zn = ce(H, V, {
		method: b,
		user: It
	}), Qn = S && ee(Pe), $n = S && fe(Pe), er = S ? te({
		mode: Pe,
		paymentFormEnabled: Fe
	}) : null, tr = ge(er), nr = Ve(er), rr = !!(er && Jn), K = S && U ? ze(U) : !G || Zn.hasAmountBearingMethods, ir = !!(U && Ee(U)), ar = !!(U && (ir || be(U))), or = !!(S && Qn && Fe && U && ar && (!er || tr)), sr = tr && or && Xn, q = G && !f && (K || Zn.hasAmountBearingMethods), J = K ? V : "", cr = q ? V : J, lr = x && Et(zt, {
		paymentTypeName: W ?? x,
		method: b,
		amount: J
	}, Gn) ? zt : null, ur = P(() => ({
		...lr?.values ?? {},
		amount: J
	}), [lr?.values, J]), dr = M((e, t) => Ce(e, t, {
		method: b,
		user: It,
		values: h(e) === W ? {
			...ur,
			amount: t
		} : void 0
	}), [
		W,
		ur,
		b,
		It
	]), fr = K && d(V) && !!x && !U && Yn && !Cn, pr = !!Ue && !ht, mr = Qn, hr = !!(S && U && re(U)), gr = Yn && !Cn && !G && !x, _r = mr && !U || hr, vr = S && !!x && (Qn || pr), yr = !G || Yn || Cn, br = U?.limits, xr = S && U ? dr(U, J) : Zn.assessment, Y = S && U ? xr.isValid : Zn.canProceed, Sr = M((e) => {
		if (re(e)) return !0;
		if ($n && !f) return !1;
		let t = dr(e, V);
		return ot(t, f);
	}, [
		V,
		dr,
		f,
		$n
	]), Cr = !f && (xr.status === "empty" || xr.status === "incomplete") && (on || z.changeOrigin !== "user") ? void 0 : oe(xr), [wr, Tr] = Qt(() => ({
		value: V,
		key: Cr
	})), [Er, Dr] = Qt(V), Or = K && on && z.changeOrigin === "user" && !!Cr && wr.key === void 0, kr = K && on && z.changeOrigin === "user", Ar = wr.value === V && wr.key === Cr, jr = kr && Er !== V, Mr = K ? jr ? Er : V : "", Nr = Fn({
		livePaymentAmount: J,
		paymentTypeSupportsAmount: K,
		visiblePaymentSummaryAmount: Mr
	}), Pr = Or && !Ar, Fr = Cr;
	Pr && (Fr = void 0);
	let { currencyFormatter: Ir, formatCurrencyValue: Lr, formatDisplayValue: Rr } = we(), { interactivePromptContent: zr, pendingWithdrawalDrawer: Br, attachSuccessFooter: Vr } = An(), Hr = P(() => Ie(Ir), [Ir]), X = (() => {
		if (Fr) return ft(xr, j, (e) => Qe(e, D, Pt, Ft), {
			lockAmount: f,
			locale: Pt,
			formatRange: (e, t) => $e(e, t, D, Pt, Ft),
			hasAmountlessAlternative: (!S || !U) && Zn.hasAmountlessMethods
		});
	})(), Ur = p.id("quick-payment-amount-error"), Wr = M((e) => S && U && K ? dr(U, e).isValid : ce(H, e, {
		method: b,
		user: It
	}).assessment.isValid, [
		dr,
		b,
		H,
		K,
		U,
		S,
		It
	]), Gr = M((e) => re(e) ? !0 : !Pr && Sr(e), [Pr, Sr]), Kr = K ? Y : !!U, qr = _ || !Y || yr || _r, Jr = j("cta.continue"), Yr = j(b === e.PAYOUT ? "cta.payout" : "cta.payin"), Xr = Yr.toLocaleLowerCase(Pt), Zr = P(() => K ? Ae(V) : null, [V, K]), Qr = P(() => Ae(t), [t]), $r = ke?.pendingPreselectionId;
	N(() => {
		if (!$r || _ || xn.some((e) => h(e) === $r)) return;
		let e = H.find((e) => h(e) === $r);
		e && dr(e, V).isValid && On($r, {
			onlyIfPendingPreselection: !0,
			availableBonuses: Dn(e, { amount: Qr })
		}), E((e) => {
			let t = e.entryDecision;
			return t?.pendingPreselectionId === $r ? {
				...e,
				entryDecision: {
					...t,
					pendingPreselectionId: void 0
				}
			} : e;
		});
	}, [
		V,
		Dn,
		dr,
		Qr,
		_,
		H,
		$r,
		xn,
		On,
		E
	]);
	let [Z, ei] = Qt(null), ti = M((e) => {
		f || _ || (B({
			type: "sync-external",
			value: tt(e.nextAmount)
		}), ei(e));
	}, [_, f]), ni = !(!Z || Le(w) || k !== Z.bonus.code || Zr !== Z.nextAmount), ri = K ? f ? d(V) : d(V) && (z.hasExplicitSelection || ni) : !!U, ii = P(() => K ? Ae(Mr) : null, [K, Mr]), ai = P(() => K ? Ae(Nr) : null, [K, Nr]), oi = P(() => ({ amount: ai }), [ai]), si = U ? Tn(U, { amount: Zr }) : 0, ci = U ? En(U, { amount: ai }).length : 0, li = Le(w) && (U ? si > 0 : m(We)), ui = $n && (Ge(w) || v(w)) && !!U && ci > 0, di = rr && v(w), fi = U ? gt({
		uiPaymentConfirmView: Je,
		hasPendingStep: li,
		hasVisibleInlineContent: !1,
		hasConfirmOnlyContent: (U.notifications?.length ?? 0) > 0
	}) : null, pi = S && Qn && !!U && !ir && fi?.action === "submit", mi = pi && Kr && Y, hi = U ? gt({
		uiPaymentConfirmView: Je,
		hasPendingStep: li,
		hasVisibleInlineContent: ir,
		hasConfirmOnlyContent: be(U)
	}) : null, gi = S && or && !!U && hi?.action === "submit", _i = gi && Kr && Y, vi = pi || gi, yi = or || mi || _i, bi = yi ? W : null;
	N(() => {
		let e = K ? Wn(V) : "", t = x ? {
			paymentTypeName: W ?? x,
			method: b,
			amount: e
		} : null;
		E((e) => {
			let n = e.comboViewFormDraft, r = e.paymentFormDraft;
			return !n || t && Et(n, t, Gn) || (n = null), r && (!t || r.paymentTypeName !== t.paymentTypeName || r.method !== t.method ? r = null : Gn(r.amount, t.amount) || (r = {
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
			rn.current &&= (clearTimeout(rn.current), null);
		};
		if (e(), Or) rn.current = setTimeout(() => {
			rn.current = null, Tr({
				value: V,
				key: Cr
			});
		}, zn);
		else return Tr((e) => e.value === V && e.key === Cr ? e : {
			value: V,
			key: Cr
		}), () => {
			e();
		};
		return e;
	}, [
		V,
		Cr,
		Or
	]), N(() => {
		let e = () => {
			an.current &&= (clearTimeout(an.current), null);
		};
		if (e(), kr) an.current = setTimeout(() => {
			an.current = null, Dr(V);
		}, zn);
		else return Dr((e) => e === V ? e : V), () => {
			e();
		};
		return e;
	}, [V, kr]), N(() => {
		_n.current = {
			amount: V,
			amountIsOutOfRange: !Y,
			gotoPaymentType: Ue,
			selectedPaymentType: x,
			selectedPaymentTypeId: W,
			shouldShowBonusStep: li,
			shouldSkipPaymentTypeSelection: vr,
			isPaymentTypesUnavailable: yr,
			isPaymentTypeSelectionMissing: _r,
			paymentTypeSupportsAmount: K,
			method: b
		};
	}, [
		W,
		V,
		Y,
		Ue,
		x,
		li,
		vr,
		yr,
		_r,
		K,
		b
	]);
	let xi = M(() => {
		let { amount: e, amountIsOutOfRange: t, gotoPaymentType: n, selectedPaymentTypeId: r, shouldShowBonusStep: i, shouldSkipPaymentTypeSelection: a, isPaymentTypesUnavailable: o, isPaymentTypeSelectionMissing: s, paymentTypeSupportsAmount: c, method: l } = _n.current;
		if (o || s) return;
		let u = "";
		if (c) {
			let t = He(e);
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
		}), Jt(a && r ? i ? { to: "/bonus" } : {
			to: "/pt/$id",
			params: { id: r }
		} : { to: `/pts/${l}` }));
	}, [Jt, E]), Si = M((e, t) => {
		if (!W) return;
		let n = h(e);
		if (n !== W || yr || _r || !Y) return;
		let r = K ? Wn(gn.current) : "";
		K && r.length === 0 || (E((e) => {
			let i = !!Ue && !e.hasAppliedGotoPaymentType, a = K ? {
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
		}), Jt(li ? { to: "/bonus" } : {
			to: "/pt/$id",
			params: { id: n }
		}));
	}, [
		W,
		Y,
		Ue,
		_r,
		yr,
		b,
		Jt,
		K,
		E,
		li
	]), Ci = M((e, t) => {
		if (!W) return;
		let n = h(e);
		if (n !== W) return;
		let r = K ? Wn(gn.current) : "", i = {
			paymentTypeName: n,
			method: b,
			amount: r,
			values: K ? {
				...t.values,
				amount: r
			} : t.values,
			hasHostedFields: t.hasHostedFields
		};
		E((e) => Xe(e.paymentFormDraft, i) ? e : {
			...e,
			paymentFormDraft: i
		});
	}, [
		W,
		b,
		K,
		E
	]), wi = M((e) => {
		f || _ || (R.current ? (R.current = !1, L.current = !1, B({
			type: "user",
			value: e,
			markExplicitSelection: !1
		})) : L.current && e.length === 0 ? B({
			type: "user",
			value: e,
			markExplicitSelection: !1
		}) : (L.current = !1, R.current = !1, B({
			type: "user",
			value: e,
			markExplicitSelection: e.length > 0
		})));
	}, [
		f,
		_,
		B
	]), Ti = M((e) => {
		if (f || _ || !Wr(e)) return;
		let t = e;
		L.current = !1, R.current = !1, nn.current = !0, B({
			type: "programmatic",
			value: t,
			markExplicitSelection: t.length > 0
		});
	}, [
		f,
		_,
		B,
		Wr
	]), Q = ln?.submit, Ei = je(U) && (pi || or && hi?.submitMode === "submit"), Di = !yi || dn.paymentTypeName === bi, Oi = he.offers !== void 0 && he.checkoutState?.phase !== "confirmed" || Ei ? !0 : yi ? !Di || !Q || qr || !Q.visible || Q.disabled : qr, ki = yi && Di && Q ? Q.loading : !1, Ai = M(() => {
		if (!Ei) {
			if (yi && Di && Q) return Q.onClick();
			xi();
		}
	}, [
		Q,
		xi,
		Di,
		yi,
		Ei
	]), ji = vi || or && hi?.buttonLabel === "pay" ? Yr : Jr, Mi = M(() => {
		Ai();
	}, [Ai]), Ni = P(() => Ei ? !Di || !Q?.walletControl ? [] : [qt(Q.walletControl, {
		disabled: Q.disabled || qr,
		size: "xl"
	})] : [/* @__PURE__ */ F(Bt, {
		variant: "primary",
		size: "xl",
		fullWidth: !0,
		disabled: Oi,
		loading: ki,
		onClick: Mi,
		label: ji
	}, "cashier-amount-continue")], [
		Q?.walletControl,
		Q?.disabled,
		ji,
		Oi,
		ki,
		Mi,
		Di,
		qr,
		Ei
	]), Pi = M((e) => {
		if (f || _) return;
		let t = e.key === "," ? "." : e.key, n = jn(gn.current, t);
		L.current = !1, R.current = !1, B({
			type: "user",
			value: n,
			markExplicitSelection: n.length > 0
		});
	}, [
		f,
		_,
		B
	]), Fi = M((e) => {
		sn(e), f || _ || !S ? (L.current = !1, R.current = !1) : e ? d(gn.current) && (L.current = !0, R.current = !1) : L.current && !d(gn.current) ? R.current = !0 : (L.current = !1, R.current = !1);
	}, [
		_,
		f,
		S
	]);
	at({
		inputRef: tn,
		inputType: "decimal",
		onType: _ || !q ? void 0 : Pi
	});
	let Ii = U?.type === "info", Li = q ? "cta.enter_amount" : Ii ? "payment.info_details" : "payment.enter_details", Ri = q ? "interactive_prompt.quick_payment.enter_amount.title" : Ii ? "payment.interactive_prompt.info_details" : "payment.interactive_prompt.enter_details", zi = j(Li), Bi = M((e) => Rr(e) || e, [Rr]), $ = P(() => ({
		legacyTitle: zi,
		titleKey: Ri,
		titleValues: { method: Xr },
		bodyKey: "interactive_prompt.quick_payment.default.body",
		icon: /* @__PURE__ */ F(At, {})
	}), [
		Xr,
		Ri,
		zi
	]), Vi = P(() => X ? {
		...$,
		legacyTitle: X,
		titleKey: "interactive_prompt.quick_payment.amount_limit.title",
		preferLegacyTitle: !0,
		titleValues: void 0,
		bodyKey: "interactive_prompt.quick_payment.amount_limit.body",
		icon: /* @__PURE__ */ F(kt, {}),
		tone: "danger"
	} : null, [X, $]), Hi = P(() => {
		if (!Z || !Le(w) || Zr !== Z.nextAmount && Qr !== Z.nextAmount || z.changeOrigin === "user" && Zr !== Z.nextAmount || k !== Z.bonus.code) return null;
		let e = Lr(Z.nextAmount);
		return {
			...$,
			titleKey: "bonus.selected.title",
			titleValues: void 0,
			bodyKey: "bonus.selected.desc",
			bodyValues: {
				amount: e,
				method: Xr
			},
			icon: /* @__PURE__ */ F(Nt, {}),
			tone: "success",
			footer: /* @__PURE__ */ F("p", {
				"data-pc-ui": "",
				className: "text-sm font-medium leading-5 text-[var(--pc-color-success-foreground)]",
				children: it(j("bonus.top_up.success"), { amount: Lr(Z.addedAmount) })
			})
		};
	}, [
		Zr,
		z.changeOrigin,
		$,
		Z,
		Lr,
		Qr,
		Xr,
		k,
		j,
		w
	]), Ui = P(() => Ii ? et({ translateKey: j }) : pt({ translateKey: j }), [Ii, j]), Wi = P(() => {
		if (!Yn && (Cn || !G)) {
			let e = Cn ? "error.payment_types_unavailable" : "payment.no_pts_found";
			return {
				...$,
				legacyTitle: j(e),
				titleKey: e,
				titleValues: void 0,
				bodyKey: void 0,
				icon: /* @__PURE__ */ F(kt, {}),
				tone: "danger",
				actions: Cn ? [{
					id: "retry-payment-types",
					labelKey: "cta.retry",
					onClick: wn,
					variant: "danger",
					appearance: "outline"
				}] : void 0
			};
		}
		return null;
	}, [
		$,
		G,
		Cn,
		Yn,
		wn,
		j
	]), Gi = !yi || dn.paymentTypeName === bi, Ki = !yi || dn.isComplete, qi = !!(y && pi && U && qn), Ji = (!K || d(J)) && Y && !dn.errorMessage, Yi = qi && U ? Tt({
		amount: J,
		bonusCode: he.offers === void 0 ? k : r(he.offers, he.selectedOfferId) ?? null,
		canSubmit: !Oi,
		complete: Ji && Ki,
		currency: D,
		dirty: J !== t,
		errors: Ji ? {} : { amount: "invalid" },
		fields: (U.fields ?? []).filter((e) => e.id === "amount"),
		hostedFields: null,
		initialValues: { amount: K ? t : "" },
		method: b,
		paymentType: U,
		submitting: ki,
		valid: Ji,
		values: { amount: J }
	}) : null, Xi = M(() => {
		qn && ye(qn);
	}, [ye, qn]), Zi = !Yn && !fr && Gi, Qi = P(() => {
		let e = $, t = {
			...e,
			titleKey: f ? void 0 : e.titleKey
		};
		return fr ? t : Vi || (yi && dn.errorMessage ? {
			...e,
			legacyTitle: dn.errorMessage,
			titleKey: void 0,
			titleValues: void 0,
			bodyKey: void 0,
			icon: /* @__PURE__ */ F(kt, {}),
			tone: "danger"
		} : Hi || (!ri || !Y ? e : _r ? {
			...e,
			...mt({ translateKey: j }),
			titleValues: void 0
		} : !Ki || Ii ? Ui : {
			...e,
			legacyTitle: j(Bn),
			titleKey: Bn,
			titleValues: void 0,
			bodyKey: void 0,
			icon: /* @__PURE__ */ F(cn, {}),
			tone: "success"
		}));
	}, [
		Vi,
		$,
		Hi,
		Y,
		dn.errorMessage,
		j,
		ri,
		fr,
		Ii,
		_r,
		Ki,
		f,
		Ui,
		yi
	]), [$i, ea] = Qt(null), ta = $i?.methodPromptLabel === Xr ? $i.content : null, na = ta?.titleKey === "interactive_prompt.quick_payment.amount_limit.title", ra = jr || Pr, ia = ra && !Vi && !na && (Y || ta?.titleKey !== Bn), aa = Vi ?? (ia ? ta ?? Qi : Qi), oa = P(() => Vr(aa), [Vr, aa]), sa = P(() => ({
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
		!Zi || ra || Wi || zr || ea((e) => e?.methodPromptLabel === Xr && e.content === Qi ? e : {
			methodPromptLabel: Xr,
			content: Qi
		});
	}, [
		ra,
		Zi,
		Xr,
		Qi,
		Wi,
		zr
	]);
	let ca = Wi ?? sa;
	!Wi && Zi && (ca = zr ? aa : oa);
	let la = Wi ?? Vi, ua = !(!k || !Y || Le(w) || Wi || Vi || ca.titleKey !== "interactive_prompt.quick_payment.enter_amount.title"), da = P(() => {
		if (!ua) return null;
		let e = $;
		return _r ? {
			...e,
			...mt({ translateKey: j }),
			titleValues: void 0
		} : !Ki || Ii ? Ui : {
			...e,
			legacyTitle: j(Bn),
			titleKey: Bn,
			titleValues: void 0,
			bodyKey: void 0,
			icon: /* @__PURE__ */ F(cn, {}),
			tone: "success"
		};
	}, [
		$,
		Ii,
		Ki,
		_r,
		Ui,
		ua,
		j
	]), fa = ua ? da : ca, pa = ct ? fa : la, ma = !!(pa || ct && zr), ha = ct ? Rn : "justify-center", ga = !!(X && pa?.preferLegacyTitle && pa.legacyTitle === X), _a = se ? void 0 : X, va = q && Un.length > 0, ya = !!(br?.min || br?.max), ba = xt(b, D, It, {
		amount: Mr,
		fee: U?.fee,
		includeRemainingBalance: !0
	}), xa = Lt ? ve(U?.fee, c(Mr) || "0", {
		feeCurrencyFormatter: Hr,
		formatCurrencyValue: Lr
	}) : null, Sa = b === e.PAYIN && Lt ? Be(U?.fee, c(Mr) || "0", D) : null, Ca = (() => {
		let n = f && !U && Zn.hasAmountBearingMethods;
		if (!K && !n) return [];
		let r = f ? [{
			id: "amount",
			label: "field.amount.label",
			value: {
				value: n ? t : Mr,
				currency: D
			}
		}] : [];
		return n ? r : b === e.PAYOUT ? Re(ba, [...r, xa]) : r.length || xa || Sa ? [
			...r,
			xa,
			Sa
		].filter((e) => e !== null) : ba;
	})(), wa = f ? Qe(V, D, Pt, Ft) : void 0, Ta = Ca.length > 0, Ea = tr && Xn, Da = Ta && Ea && (!K || ii !== null && ii > 0), Oa = Ta && !Ea, ka = P(() => X && Fr === "error.insufficient_balance" ? { "withdrawable-balance": "danger" } : {}, [X, Fr]), Aa = q || va, ja = or && !sr && !!x, Ma = rr, Na = !S && G || S && !Qn && Zn.hasAmountlessMethods || f && G || Aa || ja || Ma || !!ln, Pa = $n && G, Fa = Pa && T, Ia = Pa && !T, La = 2 + +!!Ia + +!!ja + +!!Ma + +!!Fa, Ra = 2 + +!!Ia, za = Ra + +!!ja, Ba = za + +!!Ma, Va = ct ? "prompt" : "legacy", Ha = X ? "danger" : "neutral", Ua = /* @__PURE__ */ F(C, {
		className: "py-0 group-data-[stuck=true]:py-0 @md:group-data-[stuck=true]:py-2",
		title: zi,
		titleTypography: "section",
		presentationTitle: A(Li),
		titleWrapperClassName: "relative items-center"
	}), Wa = Aa && Oa, Ga = !T || f && Ca.some((e) => e.id === "amount"), Ka = p.attrs("quick-payment-summary-surface"), qa = p.attrs("quick-payment-amount-surface"), Ja = M((e, t) => {
		hn((n) => n.paymentTypeName === e && n.isComplete === t.isComplete && n.errorMessage === t.errorMessage && n.walletErrorMessage === t.walletErrorMessage ? n : {
			...t,
			paymentTypeName: e
		});
	}, []), Ya = ja && U ? /* @__PURE__ */ F("div", {
		"data-pc-ui": "",
		"data-slot": "quick-payment-form-stack",
		className: "flex w-full flex-col",
		style: Wt({
			index: Ra,
			total: La,
			direction: "reverse"
		}),
		children: /* @__PURE__ */ F(ut, {
			paymentType: U,
			selectionId: Kn ?? void 0,
			amountValue: J,
			hideAmountField: !0,
			presentedAmountError: _a,
			onActionsChange: un,
			onPromptStateChange: Ja,
			onPreparedValues: Si,
			onValuesChange: Ci,
			submitMode: hi?.submitMode,
			valueOverrides: ur,
			animateEntrance: !1
		}, Kn ?? U.name)
	}) : null, Xa = ui && U ? /* @__PURE__ */ F(St, {
		placement: v(w) ? "payment-list" : "payment-form",
		paymentType: U,
		amount: Nr,
		onTopUpAccepted: ti
	}) : null, Za = Oa ? /* @__PURE__ */ F("div", {
		"data-pc-ui": "",
		"data-slot": "quick-payment-summary-surface",
		"data-pc-slot": Ka["data-pc-slot"],
		className: O(Ka.className, "w-full"),
		children: /* @__PURE__ */ F(Ze, {
			amountDisplay: wa,
			merchantElements: !0,
			summaryFields: Ca,
			rowVariants: ka,
			animateEntrance: !1,
			panelBorderEdges: Wa ? "without-top" : "all",
			attachedAmountLayout: Wa ? Va : void 0
		})
	}) : null, Qa = di ? /* @__PURE__ */ F(St, {
		placement: "payment-list",
		paymentType: U,
		paymentTypes: H,
		amount: Nr,
		onTopUpAccepted: ti
	}) : null, $a = Ia ? /* @__PURE__ */ F("div", {
		"data-pc-ui": "",
		"data-slot": "quick-payment-payment-type-picker",
		className: O("w-full", Ut),
		children: /* @__PURE__ */ F(pn, {
			isPaymentTypeDisabled: Sr,
			bonusEvaluationContext: oi,
			floating: !1,
			animationStyle: Wt({
				index: 2,
				total: La,
				direction: "forward",
				baseDelayMs: 70,
				staggerMs: 36
			})
		})
	}) : null, eo = G && (T || !tr) ? /* @__PURE__ */ F(Ot, {
		domScope: "quick-payment-actions",
		items: Ni,
		fixed: T
	}) : null, to = mi && U ? /* @__PURE__ */ F("div", {
		"data-pc-ui": "",
		hidden: !0,
		"aria-hidden": "true",
		children: /* @__PURE__ */ F(ut, {
			paymentType: U,
			selectionId: Kn ?? void 0,
			amountValue: J,
			hideAmountField: !0,
			presentedAmountError: _a,
			onActionsChange: un,
			onPromptStateChange: Ja,
			onPreparedValues: Si,
			onValuesChange: Ci,
			submitMode: "submit",
			valueOverrides: ur,
			surfaceChrome: "plain",
			showWalletErrorInParent: !0,
			observePublicState: !1,
			onPaymentSubmitted: Xi
		}, Kn ?? U.name)
	}) : null, { paymentTypeName: no, walletErrorMessage: ro } = dn, io = mi && no === bi && ro ? /* @__PURE__ */ F(st, { message: ro }) : null, ao = M((e) => Ge(w) && En(e, { amount: ai }).length > 0, [
		En,
		w,
		ai
	]), oo = M((e) => {
		let t = h(e), n = ao(e), r = !T, i = n && r;
		return /* @__PURE__ */ I("div", {
			"data-pc-ui": "",
			"data-slot": "quick-payment-accordion-panel-stack",
			className: O("flex min-w-0 flex-col", i ? "gap-[var(--pc-resolved-space-stack-gap,0.75rem)]" : "gap-[var(--pc-resolved-space-stack-gap-compact,0.5rem)]"),
			children: [
				n && /* @__PURE__ */ F(St, {
					paymentType: e,
					amount: Nr,
					onTopUpAccepted: ti
				}),
				/* @__PURE__ */ F(ut, {
					paymentType: e,
					selectionId: t,
					amountValue: J,
					hideAmountField: !0,
					presentedAmountError: _a,
					onActionsChange: un,
					onPromptStateChange: Ja,
					onPreparedValues: Si,
					onValuesChange: Ci,
					valueOverrides: ur,
					surfaceChrome: "plain",
					fieldPanelMode: "none",
					submitMode: hi?.submitMode,
					reserveTrailingActionSpace: r && !i,
					animateEntrance: !1
				}, t),
				r && /* @__PURE__ */ F(Ye, {
					domScope: "quick-payment-accordion-actions",
					items: Ni,
					adaptive: !1
				})
			]
		});
	}, [
		_a,
		ur,
		Si,
		Ci,
		Ja,
		ti,
		ao,
		J,
		Ni,
		hi?.submitMode,
		T,
		Nr
	]), so = M((e) => Da ? /* @__PURE__ */ F(dt, {
		amountDisplay: wa,
		summaryFields: Ca,
		rowVariants: ka
	}) : null, [
		Ca,
		wa,
		Da,
		ka
	]), co = M((e) => Ee(e) || be(e) || !T || ao(e), [ao, T]), lo = M((e) => co(e) || Da, [co, Da]), uo = M((e) => {
		if (_) return;
		let t = vn(e);
		if (!t || Sr(t)) return;
		let n = h(t);
		H.some((e) => h(e) === n) && (nr && W === n && lo(t) ? (kn(), bt?.(t)) : (On(n, { availableBonuses: Dn(t, { amount: Zr }) }), yt?.(t)));
	}, [
		W,
		Zr,
		kn,
		Dn,
		vn,
		lo,
		nr,
		_,
		Sr,
		bt,
		yt,
		H,
		On
	]), fo = j("account.delete.title"), po = M((e) => Rt && e.accountId ? /* @__PURE__ */ F(Bt, {
		size: "sm",
		variant: "neutral",
		appearance: "ghost",
		"aria-label": fo,
		disabled: _,
		onClick: () => {
			Vn(e);
		},
		iconOnly: !0,
		label: fo,
		leadingIcon: /* @__PURE__ */ F(qe, {})
	}) : null, [
		fo,
		_,
		Vn,
		Rt
	]), mo = Ma && er ? /* @__PURE__ */ F("div", {
		"data-pc-ui": "",
		"data-slot": "quick-payment-payment-types",
		className: O("w-full", Ut),
		style: Wt({
			index: za,
			total: La,
			direction: "forward",
			baseDelayMs: 70,
			staggerMs: 36
		}),
		children: tr ? /* @__PURE__ */ F(_t, {
			paymentTypes: H,
			paymentTypeGroups: yn,
			domScope: "quick-payment",
			selectedPaymentType: x,
			onSelect: uo,
			renderActions: po,
			renderPanel: oo,
			renderFooter: so,
			hasPanel: lo,
			hasPanelBody: co,
			collapsible: nr,
			isPaymentTypeDisabled: Gr,
			interactionLocked: _,
			preserveDisabledSelection: !0,
			showMeta: !0,
			bonusEvaluationContext: oi
		}) : /* @__PURE__ */ F(vt, {
			paymentTypes: H,
			paymentTypeGroups: yn,
			domScope: "quick-payment",
			listStyle: er,
			selectable: !0,
			selectedPaymentType: x,
			onSelect: uo,
			renderActions: po,
			isPaymentTypeDisabled: Gr,
			interactionLocked: _,
			preserveDisabledSelection: !0,
			showMeta: !0,
			bonusEvaluationContext: oi
		})
	}) : null, ho = Qa || mo ? /* @__PURE__ */ I("div", {
		"data-pc-ui": "",
		"data-slot": "quick-payment-payment-list-stack",
		className: O("flex w-full flex-col", Mt),
		children: [Qa, mo]
	}) : null, go = zr ? /* @__PURE__ */ I("div", {
		"data-pc-ui": "",
		className: "flex w-full flex-col gap-[var(--pc-resolved-space-stack-gap,0.75rem)]",
		children: [/* @__PURE__ */ F(nt, {
			content: zr,
			forceVisible: !0
		}), Br]
	}) : null, _o = Ya || ho || to || go ? /* @__PURE__ */ I($t, { children: [
		Ya,
		ho,
		io,
		to,
		go,
		Hn
	] }) : void 0, vo = !!(Ya || to || ho && sr), yo = !!(vo || go), bo = !vo || !!ln, xo = yo && !bo ? "protected-surface-not-ready" : Oi ? "invalid-state" : void 0, So = M((e) => {
		if (e === k) return;
		let t = k ? We?.find((e) => e.code === k) : void 0, n = e ? We?.find((t) => t.code === e) : void 0;
		(!e || n) && (Mn(e), t && Ht?.(t), n && Vt?.(n));
	}, [
		We,
		Ht,
		Vt,
		Mn,
		k
	]), Co = P(() => H.flatMap((e) => {
		let t = h(e), n = ie(e), r = o({
			paymentType: e,
			id: t,
			label: n ? a(n) : Kt(e.nameKeys ?? e.name),
			currency: D,
			formatMoney: Lr,
			minimumLabel: A("field.limits.min.label"),
			maximumLabel: A("field.limits.max.label"),
			selected: W === t,
			disabled: Sr(e),
			unavailable: re(e)
		});
		return r ? [r] : [];
	}), [
		W,
		D,
		Lr,
		Sr,
		H,
		A,
		Kt
	]), wo = P(() => (U ? En(U, { amount: Zr }) : (We ?? []).map((e) => ({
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
		Zr,
		We,
		En,
		U,
		k,
		A
	]), { createAction: To, revision: Eo } = g({
		kind: "screen",
		id: "combo",
		scope: "content"
	}), Do = P(() => q ? Un.map((e) => ({
		amount: i(e, D, Lr),
		selected: d(cr) && s(e, cr) === 0,
		disabled: _ || !Wr(e)
	})) : [], [
		D,
		Lr,
		_,
		cr,
		Wr,
		q,
		Un
	]), Oo = P(() => ({
		screen: "combo",
		revision: Eo,
		busy: _ || ki,
		amountEntryVisible: q,
		amount: i(cr, D, f ? () => wa ?? "" : Lr),
		...K && X && Fr ? { amountError: n(A(Fr), X) } : {},
		method: b,
		amountLocked: f,
		amountLabel: A("field.amount.label"),
		paymentTypesLabel: A("cta.choose_payment_type"),
		continueLabel: A("cta.continue"),
		paymentTypes: Co,
		paymentTypeGroups: yn,
		suggestedAmounts: Do,
		bonuses: wo,
		selectedBonusId: k,
		protectedSurfaceRequired: yo,
		protectedSurfaceReady: bo,
		...yo ? { protectedSurfaceLabel: A(u) } : {},
		canContinue: !Oi
	}), [
		X,
		K,
		D,
		bo,
		yo,
		Oi,
		ki,
		Lr,
		wa,
		_,
		f,
		b,
		wo,
		Co,
		yn,
		Do,
		cr,
		A,
		Eo,
		k,
		q,
		Fr
	]), ko = P(() => ({
		setAmount: To("setAmount", (e) => {
			wi(e);
		}, {
			busy: _,
			validate: (e) => Ne("", e) === e,
			unavailableReason: f || !q ? "invalid-state" : void 0
		}),
		selectPaymentType: To("selectPaymentType", uo, {
			busy: _,
			validate: (e) => Co.some((t) => t.id === e && !t.disabled && !t.unavailable)
		}),
		selectBonus: To("selectBonus", So, {
			busy: _,
			validate: (e) => e === null || wo.some((t) => t.id === e && t.available)
		}),
		continue: To("continue", () => Ai(), {
			busy: _ || ki,
			unavailableReason: xo
		})
	}), [
		To,
		ki,
		uo,
		Ai,
		So,
		wi,
		_,
		f,
		xo,
		wo,
		Co,
		q
	]), Ao = M((e) => /* @__PURE__ */ I("div", {
		"data-pc-ui": "",
		id: p.id("route-quick-payment"),
		"data-pc-route": "combo",
		className: O(p.className("route-quick-payment"), p.className("route-combo"), "pc-geometry relative flex min-h-full flex-col", T ? "flex-auto shrink-0" : "flex-1", jt),
		children: [
			/* @__PURE__ */ F(Ct, {}),
			se && X && !vo && /* @__PURE__ */ F("div", {
				"data-pc-ui": "",
				className: Ln,
				children: /* @__PURE__ */ F(st, {
					id: Ur,
					message: X
				})
			}),
			e
		]
	}), [
		p,
		Ur,
		X,
		vo,
		se,
		T
	]), jo = /* @__PURE__ */ F(Gt, {
		layout: Va,
		hasLimitMeta: ya,
		attachedSummary: Wa,
		locked: f || _,
		theme: Ha,
		rootAttributes: qa,
		titleStyle: Wt({
			index: 0,
			total: La,
			direction: "reverse",
			baseDelayMs: 12,
			staggerMs: 24
		}),
		inputStyle: Wt({
			index: 0,
			total: La,
			direction: "reverse",
			baseDelayMs: 58,
			staggerMs: 38
		}),
		header: Ua,
		amount: /* @__PURE__ */ F(fn, {
			inputRef: tn,
			value: V,
			onChange: wi,
			onSubmit: Mi,
			onFocusChange: Fi,
			canSubmit: !Oi,
			disabled: f || _,
			invalid: !!X,
			errorDescriptionId: X && (ga || f) ? Ur : void 0,
			limits: br,
			showMeta: !1,
			reserveEmptyLimitMetaSpace: !0,
			align: "right",
			currency: D,
			locale: Pt,
			formatOptions: Ft,
			clearOnFocus: S && !f && !_,
			animateValueChange: z.changeOrigin === "programmatic"
		}),
		renderSuggestions: va ? (e) => /* @__PURE__ */ F(Dt, {
			suggestions: Un,
			activeSuggestion: V,
			onSelect: Ti,
			disabled: _,
			formatLabel: Bi,
			amountLimits: br,
			isSuggestionSupported: Wr,
			size: "xs",
			className: e
		}) : void 0
	});
	return /* @__PURE__ */ I($t, { children: [qi && qn && /* @__PURE__ */ F(Oe, {
		sourceId: qn,
		state: Yi
	}), /* @__PURE__ */ F(Te, {
		isLoading: gr,
		loaderLabel: j("loading.payment_types"),
		loaderLabelKey: "loading.payment_types",
		loaderTestId: "cashier-payment-types-loading",
		children: /* @__PURE__ */ F(ne, {
			id: "combo",
			bonusPreviewOwned: !!(Xa || Qa || sr && U && ao(U)),
			model: Oo,
			actions: ko,
			deferPresentationUpdates: yo,
			frame: Ao,
			protectedContent: _o,
			children: (e) => /* @__PURE__ */ I($t, { children: [
				/* @__PURE__ */ F("div", {
					"data-pc-ui": "",
					className: O("flex flex-1 flex-col items-center", ma ? "justify-start" : ha),
					children: /* @__PURE__ */ F("div", {
						"data-pc-ui": "",
						className: O(Ln, "[container-type:inline-size]"),
						children: /* @__PURE__ */ I(mn, {
							className: ma ? "pbs-[var(--pc-resolved-space-stack-gap-compact,0.5rem)]" : void 0,
							children: [
								ct && (zr || fa) && /* @__PURE__ */ I(mn, {
									"data-slot": "quick-payment-prompt-sticky-anchor",
									className: In,
									style: Wt({
										index: 0,
										total: La,
										direction: "reverse",
										baseDelayMs: 12,
										staggerMs: 24
									}),
									children: [
										zr && /* @__PURE__ */ F(nt, {
											content: zr,
											inSurfaceStack: !0
										}),
										fa && /* @__PURE__ */ F(nt, {
											messageId: ga ? Ur : void 0,
											content: fa,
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
								!ct && la && /* @__PURE__ */ F("div", {
									"data-pc-ui": "",
									className: In,
									style: Wt({
										index: 1,
										total: La,
										direction: "reverse"
									}),
									children: /* @__PURE__ */ F(nt, {
										messageId: ga ? Ur : void 0,
										content: la,
										forceVisible: !0,
										inSurfaceStack: !0
									})
								}),
								G && f && X && !ga && /* @__PURE__ */ F(st, {
									id: Ur,
									message: X
								}),
								(Na || e.hasContent) && /* @__PURE__ */ I(mn, {
									"data-slot": "quick-payment-surface-stack",
									className: O("pc-enter-rise", "empty:hidden"),
									children: [
										e.top,
										!Oa && e.hasSummaryContent && /* @__PURE__ */ F(Ze, {
											summaryFields: [],
											merchantElements: !0,
											onlyMerchantElements: !0
										}),
										Aa && /* @__PURE__ */ I("div", {
											"data-pc-ui": "",
											className: "min-w-0 w-full",
											children: [jo, Wa && Za]
										}),
										!Wa && Ga && Za,
										$a,
										Xa,
										Ya,
										ho,
										!Wa && !Ga && Za,
										e.bottom,
										io,
										eo
									]
								})
							]
						})
					})
				}),
				Fa && pe && en(/* @__PURE__ */ F("div", {
					"data-pc-ui": "",
					"data-slot": "payment-type-picker-docked",
					className: Ln,
					children: /* @__PURE__ */ F(pn, {
						isPaymentTypeDisabled: Sr,
						bonusEvaluationContext: oi,
						floating: !1,
						animationStyle: Wt({
							index: Ba,
							total: La,
							direction: "forward",
							baseDelayMs: 70,
							staggerMs: 36
						})
					})
				}), pe),
				to,
				Br
			] })
		})
	})] });
}
export { An as a, B as c, kn as i, z as l, Hn as n, gn as o, Vn as r, mn as s, Un as t };
