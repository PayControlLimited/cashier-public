/* CASHIER_CORE_CRYPTO_SELECT=0 */
import { a as e, n as t, o as n, r, t as i } from "./_method-D56LtkSp.js";
import { B as a, C as o, Dt as ee, It as s, Lt as te, O as ne, R as re, V as ie, a as ae, d as oe, et as se, g as ce, h as le, i as ue, j as de, k as fe, n as pe, o as me, p as he, r as ge, s as _e, t as ve, w as ye, z as be } from "./PaymentTypeSelectionNotice-CXqYxKRX.js";
import { Cn as xe, Dn as c, G as Se, Gn as Ce, Hn as we, I as Te, Jn as Ee, Kn as De, On as Oe, Ot as ke, S as Ae, Si as je, Tt as Me, Wn as l, Y as Ne, _ as Pe, _n as Fe, a as Ie, bi as Le, bn as Re, d as ze, di as Be, fi as Ve, gn as He, hn as Ue, i as We, it as Ge, kn as Ke, lt as qe, mn as Je, n as Ye, pi as u, pr as Xe, t as Ze, vi as Qe, vn as $e, wi as et, wn as tt, xi as nt, xn as rt, yn as it, yt as at } from "./usePaymentSelection-B2vRHDrX.js";
import { et as ot } from "./Select-Cel82Azj.js";
import "./previewScope-DbvfD39K.js";
import { g as st, l as ct, u as lt } from "./CircularProgress-CyIclrdA.js";
import { Ai as ut, a as dt } from "./icons-B55ve3oS.js";
import { CashierMethods as d } from "./types/CashierConfig.js";
import { N as ft, P as pt, dt as mt, j as ht, ut as gt } from "./purchase-BkVpFFS4.js";
import { t as _t } from "./_method-ByRUd3y-.js";
import { cloneElement as vt, useCallback as f, useContext as yt, useEffect as bt, useLayoutEffect as xt, useMemo as p, useRef as St, useState as Ct } from "react";
import { jsx as m, jsxs as wt } from "react/jsx-runtime";
// src/routes/pts/$method.tsx?tsr-split=component
var Tt = ct, Et = "pbs-[var(--pc-resolved-space-stack-gap-compact,0.5rem)] @md:pbs-[var(--pc-resolved-space-stack-gap,1rem)] [@container_(max-height:620px)]:pbs-[var(--pc-resolved-space-stack-gap-compact,0.5rem)]", Dt = (e, t) => e?.value ? e.feeType === "percentage" ? `${e.value}%` : t(e.value) || e.value : "", Ot = (e) => {
	if (!e?.value) return !1;
	let t = Number.parseFloat(e.value);
	return Number.isNaN(t) ? !0 : t !== 0;
}, kt = (e) => typeof e == "string" ? e : e.baseName;
function At() {
	let { paymentTypes: e, sections: t } = _t.useLoaderData();
	return /* @__PURE__ */ m(h, {
		loaderPaymentTypes: e,
		loaderSections: t
	});
}
function h({ loaderPaymentTypes: _t = [], loaderSections: At }) {
	let h = at(), { resolveTextKey: g, resolveTextKeys: jt, translateKey: _ } = Me(), v = Te(), { uiComboView: y, lockAmount: b, entryDecision: Mt, uiComboView__PaymentTypes: Nt, uiInteractivePrompts: Pt, uiPaymentConfirmView: Ft, uiBonusesStyle: x, uiShowFees: It, uiListStyle: Lt, uiPaymentTypesSort: Rt, selectedPaymentType: S, selectedBonusCode: zt, initialAmount: C, method: w, currency: T, currencyFormatOptions: Bt, user: E, locale: D, uiAccountDelete: Vt, uiListSelectable: Ht, uiFixedControls: O, uiPreselectedPaymentType: Ut, onPaymentTypeSelected: Wt, onPaymentTypeDeselected: Gt, paymentFormDraft: Kt, comboViewFormDraft: qt, setCashierState: Jt } = yt(ke), { currencyFormatter: Yt, formatCurrencyValue: Xt, formatDisplayValue: Zt } = qe(), Qt = b ? s(C, T, D, Bt) : void 0, { selectablePaymentTypesList: $t, paymentTypeGroups: en, hasPaymentTypesResponse: tn, isError: nn, isLoading: rn, isWalletReadinessPending: an, retryPaymentTypes: on } = Ie(), { getBonusCountForPaymentType: k, getBonusAvailabilityForPaymentType: sn, getAvailableBonusesForPaymentType: A } = We(), { appliesLegacyDefaultOnPaymentList: cn, ensureDefaultSelection: ln } = re(), un = p(() => Qe(Yt), [Yt]), { selectPaymentType: dn, clearPaymentSelection: fn } = Ye(), { requestAccountDelete: pn, actionConfirmationModal: mn } = oe(), hn = St(!1), [gn, _n] = Ct(null), [j, vn] = Ct({
		isComplete: !1,
		errorMessage: null,
		paymentTypeName: null
	}), [yn, bn] = Ct(!1), xn = p(() => De(_t.filter((e) => !Xe(e)), At, Rt), [
		_t,
		At,
		Rt
	]), Sn = p(() => xn.groups?.map(({ nameKey: e, ...t }) => ({
		...t,
		label: g(e)
	})), [xn.groups, g]), Cn = tn ? en : Sn, M = tn ? $t : xn.paymentTypes, N = Ae(), wn = ze({
		uiComboView: y,
		lockAmount: b,
		method: w
	}), Tn = _("cta.back"), En = y && !xe(Nt), { canGoBack: P, handleBack: F } = e({
		defaultRoute: wn,
		requireCanGoBackForHotkey: !0,
		enableHotkey: !1,
		replace: !y,
		beforeBack: En ? fn : void 0,
		hideBackDuringNavigation: !0
	}), Dn = _("cta.continue"), I = p(() => Ee(M, S), [M, S]), L = I ? l(I) : S, R = f((e) => {
		let t = c(e, C), n = {
			paymentTypeName: l(e),
			method: w,
			amount: t
		};
		if (ye(qt, n)) return qt.values;
		if (ye(Kt, n)) return Kt.values;
	}, [
		qt,
		C,
		w,
		Kt
	]), On = f((e) => Ke(e, C, {
		method: w,
		user: E,
		values: R(e)
	}), [
		R,
		C,
		w,
		E
	]), kn = p(() => {
		if (!I || !It || !Ot(I.fee)) return null;
		let e = Dt(I.fee, Zt);
		if (!e) return null;
		let t = w === d.PAYOUT, n = {
			fee: e,
			method: _(t ? "cta.payout" : "cta.payin").toLocaleLowerCase(kt(D))
		}, r = "interactive_prompt.payment_types.selected.fee_only";
		return I.fee?.direction === "add" ? r = "interactive_prompt.payment_types.selected.fee_add" : I.fee?.direction === "deduct" && (r = "interactive_prompt.payment_types.selected.fee_deduct"), {
			key: r,
			values: n
		};
	}, [
		Zt,
		D,
		w,
		I,
		_,
		It
	]), An = (y || b) && (C.length > 0 || b), jn = y && gt(C), Mn = jn ? C : "", z = f((e) => {
		if (Ce(e)) return !0;
		if (!An) return !1;
		let t = On(e);
		return ae(t, b);
	}, [
		On,
		b,
		An
	]), Nn = I ? z(I) : !1, B = Fe(Lt), Pn = rt(Lt), Fn = Re(x), In = Fn, V = Ht || B || Fn, H = !!I && !Nn;
	xt(() => {
		if (!cn || zt || !H || !I || N) return;
		let e = c(I, C);
		ln(A(I, { amount: u(e) }));
	}, [
		cn,
		ln,
		A,
		H,
		C,
		N,
		I,
		zt
	]);
	let Ln = Oe(M, C, {
		method: w,
		user: E
	}), Rn = I ? On(I) : Ln.assessment, U = (() => {
		if (An) return ue(Rn, _, (e) => s(e, T, D, Bt), {
			lockAmount: b,
			locale: D,
			formatRange: (e, t) => te(e, t, T, D, Bt),
			hasAmountlessAlternative: !I && Ln.hasAmountlessMethods
		});
	})(), zn = _("account.delete.title"), Bn = f((e) => Vt && e.accountId ? /* @__PURE__ */ m(dt, {
		size: "sm",
		variant: "neutral",
		appearance: "ghost",
		"aria-label": zn,
		disabled: N,
		onClick: () => {
			pn(e);
		},
		iconOnly: !0,
		label: zn,
		leadingIcon: /* @__PURE__ */ m(ot, {})
	}) : null, [
		zn,
		N,
		pn,
		Vt
	]), Vn = f((e) => {
		let t = c(e, C), n = Ve(w, E, e.fee), r = Be(t, e.limits, { maxBoundary: n }), i = ge(w, T, E, {
			amount: t,
			fee: e.fee,
			includeBalanceRows: !1,
			includeRemainingBalance: w === d.PAYOUT
		}), a = It ? Le(e.fee, mt(t) || "0", {
			feeCurrencyFormatter: un,
			formatCurrencyValue: Xt
		}) : null, o = w === d.PAYOUT ? je(e.fee, mt(t) || "0", T) : null, ee = w === d.PAYIN && It ? nt(e.fee, mt(t) || "0", T) : null, s = w === d.PAYOUT ? et(i, [a, o]) : i, te = w === d.PAYIN ? [a, ee].filter((e) => e !== null) : [], ne = n !== null && r.value !== null && r.value > n ? { "withdrawable-balance": "danger" } : {};
		return {
			fields: [
				...b && tt(e) ? [{
					id: "amount",
					label: "field.amount.label",
					value: {
						value: t,
						currency: T
					}
				}] : [],
				...s,
				...te
			],
			rowVariants: ne
		};
	}, [
		T,
		un,
		Xt,
		C,
		b,
		w,
		It,
		E
	]), W = f((e) => He(e, Mn), [Mn]), G = f((e, { hasVisibleInlineContent: t }) => pe({
		uiPaymentConfirmView: Ft,
		hasPendingStep: $e(x) && k(e) > 0,
		hasVisibleInlineContent: t,
		hasConfirmOnlyContent: !t && (e.notifications ?? []).length > 0
	}), [
		k,
		x,
		Ft
	]), Hn = f((e) => !Je(e) && G(e, { hasVisibleInlineContent: !1 }).action === "submit", [G]), Un = f((e) => W(e) && G(e, { hasVisibleInlineContent: !0 }).action === "submit", [W, G]), Wn = f((e) => !jn && tt(e), [jn]), Gn = f((e) => Je(e) || !b && W(e) || Ue(e) || !O || it(x) && !(b && Wn(e)) && sn(e).length > 0, [
		sn,
		W,
		b,
		Wn,
		O,
		x
	]), Kn = f((e) => Gn(e) || W(e) || Vn(e).fields.length > 0 || Hn(e), [
		Hn,
		Vn,
		Gn,
		W
	]), K = !!(B && I && W(I)), q = !!(B && I && Hn(I)), qn = !!(B && I && Un(I));
	bt(() => {
		if (!V || hn.current || S || !Ut) return;
		let e = Ee(M, Ut);
		e && !z(e) && dn(l(e), { availableBonuses: A(e, { amount: u(C) }) });
	}, [
		A,
		C,
		M,
		dn,
		S,
		V,
		z,
		Ut
	]), bt(() => {
		N || Nn && fn();
	}, [
		fn,
		N,
		Nn
	]);
	let Jn = f((e) => {
		if (N) return;
		let t = Ee(M, e);
		if (!t || z(t)) return;
		let n = l(t);
		if (V) {
			if (hn.current = !0, I === t) {
				Pn && B && Kn(t) && (fn(), Gt?.(t));
				return;
			}
			dn(n, { availableBonuses: A(t, { amount: u(C) }) }), Wt && Wt(t);
		} else dn(n, { availableBonuses: A(t, { amount: u(C) }) }), Wt && Wt(t), $e(x) && k(t) > 0 ? v({ to: "/bonus" }) : v({
			to: "/pt/$id",
			params: { id: n }
		});
	}, [
		A,
		k,
		Kn,
		B,
		Pn,
		V,
		N,
		z,
		C,
		fn,
		v,
		Gt,
		Wt,
		M,
		I,
		dn,
		x
	]), Yn = f((e, t) => {
		if (z(e)) return;
		let n = tt(e), r = c(e, C, t.values);
		if (n && r.length === 0) return;
		let i = n ? {
			...t.values,
			amount: r
		} : t.values, a = l(e), o = A(e, { amount: u(r) });
		Jt((e) => ({
			...e,
			selectedPaymentType: a,
			selectedBonusCode: Ze(e.selectedBonusCode, o),
			initialAmount: r,
			paymentFormDraft: null,
			comboViewFormDraft: {
				paymentTypeName: a,
				method: w,
				amount: r,
				values: i,
				hasHostedFields: t.hasHostedFields
			}
		})), $e(x) && k(e) > 0 ? v({ to: "/bonus" }) : v({
			to: "/pt/$id",
			params: { id: a }
		});
	}, [
		A,
		k,
		C,
		z,
		w,
		v,
		Jt,
		x
	]), Xn = f((e, t) => {
		let n = tt(e), r = c(e, C, t.values), i = {
			paymentTypeName: l(e),
			method: w,
			amount: r,
			values: n ? {
				...t.values,
				amount: r
			} : t.values,
			hasHostedFields: t.hasHostedFields
		};
		Jt((e) => o(e.paymentFormDraft, i) ? e : {
			...e,
			paymentFormDraft: i
		});
	}, [
		C,
		w,
		Jt
	]), Zn = f((e, t) => {
		vn((n) => n.paymentTypeName === e && n.isComplete === t.isComplete && n.errorMessage === t.errorMessage ? n : {
			...t,
			paymentTypeName: e
		});
	}, []), J = gn?.submit, Y = Xe(I) && (q || qn), X = !K && !q || j.paymentTypeName === L, Qn = f(() => {
		if (N || Y) return;
		if (K || q) return X ? J?.onClick() : void 0;
		if (!I || !S) return;
		let e = l(I);
		$e(x) && k(I) > 0 ? v({ to: "/bonus" }) : v({
			to: "/pt/$id",
			params: { id: e }
		});
	}, [
		J,
		q,
		k,
		X,
		N,
		v,
		I,
		S,
		K,
		x,
		Y
	]), $n = !!J?.visible, Z = (K || q) && X && !!J?.loading, er = K || q, Q = er ? N || !H || !X || !$n || !!J?.disabled : N || !H, tr = q || qn ? _(w === d.PAYOUT ? "cta.payout" : "cta.payin") : Dn, nr = p(() => P ? /* @__PURE__ */ m(dt, {
		variant: "neutral",
		size: "xl",
		fullWidth: !0,
		disabled: Z || N,
		onClick: F,
		label: Tn
	}, "cashier-pts-back") : null, [
		Z,
		Tn,
		P,
		F,
		N
	]), rr = p(() => !V || nn || M.length === 0 ? null : Y ? X && J?.walletControl ? vt(J.walletControl, {
		disabled: Q,
		size: "xl"
	}) : null : /* @__PURE__ */ m(dt, {
		variant: "primary",
		size: "xl",
		fullWidth: !0,
		onClick: () => {
			Qn();
		},
		disabled: Q,
		loading: Z,
		label: tr
	}, "cashier-pts-continue"), [
		Z,
		J?.walletControl,
		Q,
		tr,
		Qn,
		nn,
		X,
		V,
		M.length,
		Y
	]);
	n(P && !N && !Z ? F : void 0);
	let ir = p(() => nr ? [nr] : [], [nr]), ar = p(() => rr ? [rr] : [], [rr]), or = p(() => Y && nr && rr ? [/* @__PURE__ */ wt("div", {
		className: "flex w-full flex-col gap-[var(--pc-resolved-space-stack-gap-compact,0.5rem)]",
		children: [nr, rr]
	}, "cashier-pts-wallet")] : [...ir, ...ar], [
		nr,
		ir,
		rr,
		ar,
		Y
	]), sr = p(() => O ? or : [], [or, O]), cr = f((e) => {
		let t = l(e), n = G(e, { hasVisibleInlineContent: W(e) }), r = R(e), i = c(e, C, r), o = it(x) && sn(e, { amount: u(i) }).length > 0 ? /* @__PURE__ */ m(_e, {
			paymentType: e,
			amount: i
		}) : null, ee = !!o && Wn(e), s = !O && t === L, te = !!(o && s);
		return /* @__PURE__ */ wt("div", {
			"data-slot": "route-payment-types-accordion-panel-stack",
			className: ut("flex min-w-0 flex-col", te ? lt : "gap-[var(--pc-resolved-space-stack-gap-compact,0.5rem)]"),
			children: [
				!ee && o,
				/* @__PURE__ */ m(ce, {
					paymentType: e,
					selectionId: t,
					amountValue: C,
					hideAmountField: jn,
					presentedAmountError: t === L ? U : void 0,
					renderAfterAmountField: ee ? o : void 0,
					onActionsChange: _n,
					onPromptStateChange: Zn,
					onPreparedValues: Yn,
					onValuesChange: Xn,
					valueOverrides: r,
					surfaceChrome: "plain",
					fieldPanelMode: "none",
					submitMode: n.submitMode,
					reserveTrailingActionSpace: s && !te,
					animateEntrance: !1
				}, t),
				s && /* @__PURE__ */ m(a, {
					domScope: "route-payment-types-accordion-actions",
					items: ar,
					adaptive: !1
				})
			]
		});
	}, [
		ar,
		sn,
		R,
		Yn,
		Zn,
		Xn,
		W,
		C,
		U,
		G,
		L,
		jn,
		Wn,
		x,
		O
	]), lr = f((e) => {
		let t = Vn(e);
		return t.fields.length === 0 && l(e) !== L ? null : /* @__PURE__ */ m(le, {
			amountDisplay: Qt,
			summaryFields: t.fields,
			merchantElements: l(e) === L,
			rowVariants: t.rowVariants
		});
	}, [
		Qt,
		Vn,
		L
	]), ur = f((e) => ({ amount: u(c(e, C, R(e))) }), [R, C]), dr = p(() => {
		let e = fe({ translateKey: _ });
		if (U) return {
			...e,
			legacyTitle: U,
			preferLegacyTitle: !0,
			titleKey: void 0,
			bodyKey: void 0,
			icon: /* @__PURE__ */ m(st, {}),
			tone: "danger"
		};
		if (!H || !I) return e;
		if (K) {
			let t = j.paymentTypeName === L;
			if (t && j.errorMessage) return {
				...e,
				legacyTitle: j.errorMessage,
				titleKey: void 0,
				bodyKey: void 0,
				icon: /* @__PURE__ */ m(st, {}),
				tone: "danger"
			};
			if (!t || !j.isComplete) return de({ translateKey: _ });
		}
		return {
			legacyTitle: _("cta.interactive_prompt.payment_type_selected.title"),
			titleKey: "cta.interactive_prompt.payment_type_selected.title",
			bodyKey: kn?.key ?? "cta.interactive_prompt.payment_type_selected.desc",
			bodyValues: kn?.values,
			icon: /* @__PURE__ */ m(Ge, {
				logo: I.logo,
				alt: "",
				seed: I.name
			}),
			tone: "neutral"
		};
	}, [
		j,
		H,
		U,
		K,
		kn,
		I,
		L,
		_
	]);
	se("bottom", sr, sr.length > 0, { reserveSpace: O }), ie({
		onBack: P && !N ? F : void 0,
		backKey: "Backspace"
	}), bt(() => {
		if (b && Mt || !y || !xe(Nt) || V || !S) return;
		let e = Ee(M, S);
		if (!e || z(e)) return;
		let t = l(e);
		$e(x) && k(e) > 0 ? v({
			to: "/bonus",
			replace: !0
		}) : v({
			to: "/pt/$id",
			params: { id: t },
			replace: !0
		});
	}, [
		v,
		M,
		S,
		y,
		b,
		Mt,
		Nt,
		V,
		k,
		z,
		x
	]);
	let { createAction: fr, revision: pr } = Ne({
		kind: "screen",
		id: "paymentTypes",
		scope: "content"
	}), mr = p(() => M.flatMap((e) => {
		let t = l(e), n = we(e), r = pt({
			paymentType: e,
			id: t,
			label: n ? ft(n) : jt(e.nameKeys ?? e.name),
			currency: T,
			formatMoney: Xt,
			minimumLabel: g("field.limits.min.label"),
			maximumLabel: g("field.limits.max.label"),
			selected: t === L,
			disabled: z(e),
			unavailable: Ce(e)
		});
		return r ? [r] : [];
	}), [
		T,
		Xt,
		z,
		M,
		g,
		jt,
		L
	]), $ = er, hr = !$ || X && !!gn, gr = $ && !hr ? "protected-surface-not-ready" : Q || Y ? "invalid-state" : void 0, _r = p(() => ({
		screen: "paymentTypes",
		revision: pr,
		busy: N || Z,
		method: w,
		title: g("cta.choose_payment_type"),
		continueLabel: g("cta.continue"),
		backLabel: g("cta.back"),
		paymentTypes: mr,
		paymentTypeGroups: Cn,
		protectedSurfaceRequired: $,
		protectedSurfaceReady: hr,
		...$ ? { protectedSurfaceLabel: g(ht) } : {},
		canContinue: !Q && !Y
	}), [
		Z,
		Q,
		N,
		w,
		mr,
		Cn,
		g,
		hr,
		$,
		pr,
		Y
	]), vr = p(() => ({
		selectPaymentType: fr("selectPaymentType", Jn, {
			busy: N,
			validate: (e) => mr.some((t) => t.id === e && !t.disabled && !t.unavailable)
		}),
		continue: fr("continue", Qn, {
			busy: N || Z,
			unavailableReason: gr
		}),
		goBack: fr("goBack", F, {
			busy: N || Z,
			unavailableReason: P ? void 0 : "invalid-state"
		})
	}), [
		Z,
		P,
		gr,
		fr,
		F,
		Qn,
		Jn,
		N,
		mr
	]);
	if (rn && !tn || an && M.length === 0) return /* @__PURE__ */ m(i, {});
	if (nn) return /* @__PURE__ */ m(t, { onRetry: on });
	if (M.length === 0) return /* @__PURE__ */ m(r, {
		text: "payment.no_pts_found",
		presentationScreen: "empty"
	});
	let yr = (e) => /* @__PURE__ */ wt("div", {
		"data-pc-ui": "",
		className: ut("pc-geometry", h.className("route-payment-types-content"), ct, !O && "pbe-[var(--pc-resolved-space-inset-spacious,1.5rem)]", Et),
		children: [
			/* @__PURE__ */ m(ve, {}),
			/* @__PURE__ */ wt("div", {
				"data-slot": "route-payment-types-selection-stack",
				className: ut(h.className("route-payment-types-selection-stack"), "flex flex-col", lt),
				children: [
					e?.top,
					(!B || !I) && /* @__PURE__ */ m(ee, {
						summaryFields: [],
						merchantElements: !0,
						onlyMerchantElements: !0
					}),
					In && /* @__PURE__ */ m(_e, {
						placement: "payment-list",
						paymentType: I,
						paymentTypes: M,
						amount: I ? c(I, C) : C
					}),
					B ? /* @__PURE__ */ m(me, {
						paymentTypes: M,
						paymentTypeGroups: Cn,
						domScope: "route-payment-types",
						selectedPaymentType: S,
						onSelect: Jn,
						renderPanel: cr,
						renderFooter: lr,
						hasPanel: Kn,
						hasPanelBody: Gn,
						collapsible: Pn,
						renderActions: Bn,
						isPaymentTypeDisabled: z,
						interactionLocked: N,
						preserveDisabledSelection: !0,
						showMeta: !0,
						bonusEvaluationContext: ur
					}) : /* @__PURE__ */ m(he, {
						paymentTypes: M,
						paymentTypeGroups: Cn,
						domScope: "route-payment-types",
						animateItems: !0,
						selectable: V,
						selectedPaymentType: S,
						onSelect: Jn,
						renderActions: Bn,
						isPaymentTypeDisabled: z,
						interactionLocked: N,
						preserveDisabledSelection: !0,
						showMeta: !0
					})
				]
			}),
			e?.bottom,
			B ? !O && /* @__PURE__ */ m(a, {
				domScope: "route-payment-types-back",
				items: ir
			}) : !O && /* @__PURE__ */ m("div", {
				"data-slot": "route-payment-types-action-stack",
				className: ut(h.className("route-payment-types-action-stack"), yn ? "pbs-0 pbe-[var(--pc-resolved-space-inset-spacious,1.5rem)]" : "pbs-[var(--pc-resolved-space-stack-gap,0.75rem)] @md:pbs-[var(--pc-resolved-space-stack-gap-spacious,1.25rem)]"),
				children: /* @__PURE__ */ m(be, {
					domScope: "route-payment-types-actions",
					items: or,
					fixed: !1,
					onFallbackActiveChange: bn
				})
			}),
			mn
		]
	});
	return /* @__PURE__ */ m(Se, {
		id: "paymentTypes",
		bonusPreviewOwned: !!(In || B && H && I && Gn(I) && it(x) && sn(I, ur(I)).length > 0),
		model: _r,
		actions: vr,
		deferPresentationUpdates: $,
		frame: (e) => /* @__PURE__ */ m(Pe, {
			id: h.id("route-payment-types"),
			className: h.className("route-payment-types"),
			title: Pt || U ? void 0 : _("cta.choose_payment_type"),
			header: Pt || U ? /* @__PURE__ */ m("div", { children: /* @__PURE__ */ m(ne, {
				forceVisible: !!U,
				content: dr,
				className: Tt
			}) }) : void 0,
			fitted: !0,
			stickyHeader: !0,
			children: e
		}),
		protectedContent: $ ? yr() : void 0,
		children: (e) => yr(e)
	});
}
export { h as PtsView, At as component };
