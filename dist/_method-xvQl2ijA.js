/* CASHIER_CORE_CRYPTO_SELECT=0 */
import { a as e, n as t, o as n, r, t as i } from "./_method-CdxpC-Ml.js";
import { B as a, C as o, Dt as ee, It as s, Lt as te, O as ne, R as re, V as ie, a as ae, d as oe, et as se, g as ce, h as le, i as ue, j as de, k as fe, n as pe, o as me, p as he, r as ge, s as _e, t as ve, w as ye, z as be } from "./PaymentTypeSelectionNotice-BFmnZG6E.js";
import { Cn as xe, Dn as c, G as Se, Gn as Ce, Hn as we, I as Te, Jn as Ee, Kn as De, On as Oe, Ot as ke, S as Ae, Si as je, Tt as Me, Wn as l, Y as Ne, _ as Pe, _n as Fe, a as Ie, bi as Le, bn as Re, d as ze, di as Be, fi as Ve, gn as He, hn as Ue, i as We, it as Ge, kn as Ke, lt as qe, mn as Je, n as Ye, pi as u, pr as Xe, t as Ze, vi as Qe, vn as $e, wi as et, wn as tt, xi as nt, xn as rt, yn as it, yt as at } from "./usePaymentSelection-Ds52vgSr.js";
import { et as ot } from "./Select-CBMyQb8H.js";
import "./previewScope-rHyWauPo.js";
import { g as st, l as ct, u as lt } from "./CircularProgress-CwBB5z3G.js";
import { Ai as ut, a as dt } from "./icons-CUFfY5ub.js";
import { CashierMethods as d } from "./types/CashierConfig.js";
import { N as ft, P as pt, dt as mt, j as ht, ut as gt } from "./purchase-BkVpFFS4.js";
import { cloneElement as _t, useCallback as f, useContext as vt, useEffect as yt, useLayoutEffect as bt, useMemo as p, useRef as xt, useState as St } from "react";
import { jsx as m, jsxs as Ct } from "react/jsx-runtime";
// src/routes/pts/$method.tsx?tsr-split=errorComponent
var wt = ct, Tt = "pbs-[var(--pc-resolved-space-stack-gap-compact,0.5rem)] @md:pbs-[var(--pc-resolved-space-stack-gap,1rem)] [@container_(max-height:620px)]:pbs-[var(--pc-resolved-space-stack-gap-compact,0.5rem)]", Et = (e, t) => e?.value ? e.feeType === "percentage" ? `${e.value}%` : t(e.value) || e.value : "", Dt = (e) => {
	if (!e?.value) return !1;
	let t = Number.parseFloat(e.value);
	return Number.isNaN(t) ? !0 : t !== 0;
}, Ot = (e) => typeof e == "string" ? e : e.baseName;
function kt({ loaderPaymentTypes: kt = [], loaderSections: At }) {
	let jt = at(), { resolveTextKey: h, resolveTextKeys: Mt, translateKey: g } = Me(), _ = Te(), { uiComboView: v, lockAmount: y, entryDecision: Nt, uiComboView__PaymentTypes: Pt, uiInteractivePrompts: Ft, uiPaymentConfirmView: It, uiBonusesStyle: b, uiShowFees: Lt, uiListStyle: Rt, uiPaymentTypesSort: zt, selectedPaymentType: x, selectedBonusCode: Bt, initialAmount: S, method: C, currency: w, currencyFormatOptions: Vt, user: T, locale: E, uiAccountDelete: Ht, uiListSelectable: Ut, uiFixedControls: D, uiPreselectedPaymentType: Wt, onPaymentTypeSelected: Gt, onPaymentTypeDeselected: Kt, paymentFormDraft: qt, comboViewFormDraft: Jt, setCashierState: Yt } = vt(ke), { currencyFormatter: Xt, formatCurrencyValue: Zt, formatDisplayValue: Qt } = qe(), $t = y ? s(S, w, E, Vt) : void 0, { selectablePaymentTypesList: en, paymentTypeGroups: tn, hasPaymentTypesResponse: nn, isError: rn, isLoading: an, isWalletReadinessPending: on, retryPaymentTypes: sn } = Ie(), { getBonusCountForPaymentType: O, getBonusAvailabilityForPaymentType: cn, getAvailableBonusesForPaymentType: k } = We(), { appliesLegacyDefaultOnPaymentList: ln, ensureDefaultSelection: un } = re(), dn = p(() => Qe(Xt), [Xt]), { selectPaymentType: fn, clearPaymentSelection: pn } = Ye(), { requestAccountDelete: mn, actionConfirmationModal: hn } = oe(), gn = xt(!1), [_n, vn] = St(null), [A, yn] = St({
		isComplete: !1,
		errorMessage: null,
		paymentTypeName: null
	}), [bn, xn] = St(!1), Sn = p(() => De(kt.filter((e) => !Xe(e)), At, zt), [
		kt,
		At,
		zt
	]), Cn = p(() => Sn.groups?.map(({ nameKey: e, ...t }) => ({
		...t,
		label: h(e)
	})), [Sn.groups, h]), wn = nn ? tn : Cn, j = nn ? en : Sn.paymentTypes, M = Ae(), Tn = ze({
		uiComboView: v,
		lockAmount: y,
		method: C
	}), En = g("cta.back"), Dn = v && !xe(Pt), { canGoBack: N, handleBack: P } = e({
		defaultRoute: Tn,
		requireCanGoBackForHotkey: !0,
		enableHotkey: !1,
		replace: !v,
		beforeBack: Dn ? pn : void 0,
		hideBackDuringNavigation: !0
	}), On = g("cta.continue"), F = p(() => Ee(j, x), [j, x]), I = F ? l(F) : x, L = f((e) => {
		let t = c(e, S), n = {
			paymentTypeName: l(e),
			method: C,
			amount: t
		};
		if (ye(Jt, n)) return Jt.values;
		if (ye(qt, n)) return qt.values;
	}, [
		Jt,
		S,
		C,
		qt
	]), kn = f((e) => Ke(e, S, {
		method: C,
		user: T,
		values: L(e)
	}), [
		L,
		S,
		C,
		T
	]), An = p(() => {
		if (!F || !Lt || !Dt(F.fee)) return null;
		let e = Et(F.fee, Qt);
		if (!e) return null;
		let t = C === d.PAYOUT, n = {
			fee: e,
			method: g(t ? "cta.payout" : "cta.payin").toLocaleLowerCase(Ot(E))
		}, r = "interactive_prompt.payment_types.selected.fee_only";
		return F.fee?.direction === "add" ? r = "interactive_prompt.payment_types.selected.fee_add" : F.fee?.direction === "deduct" && (r = "interactive_prompt.payment_types.selected.fee_deduct"), {
			key: r,
			values: n
		};
	}, [
		Qt,
		E,
		C,
		F,
		g,
		Lt
	]), jn = (v || y) && (S.length > 0 || y), Mn = v && gt(S), Nn = Mn ? S : "", R = f((e) => {
		if (Ce(e)) return !0;
		if (!jn) return !1;
		let t = kn(e);
		return ae(t, y);
	}, [
		kn,
		y,
		jn
	]), Pn = F ? R(F) : !1, z = Fe(Rt), Fn = rt(Rt), In = Re(b), Ln = In, B = Ut || z || In, V = !!F && !Pn;
	bt(() => {
		if (!ln || Bt || !V || !F || M) return;
		let e = c(F, S);
		un(k(F, { amount: u(e) }));
	}, [
		ln,
		un,
		k,
		V,
		S,
		M,
		F,
		Bt
	]);
	let Rn = Oe(j, S, {
		method: C,
		user: T
	}), zn = F ? kn(F) : Rn.assessment, H = (() => {
		if (jn) return ue(zn, g, (e) => s(e, w, E, Vt), {
			lockAmount: y,
			locale: E,
			formatRange: (e, t) => te(e, t, w, E, Vt),
			hasAmountlessAlternative: !F && Rn.hasAmountlessMethods
		});
	})(), Bn = g("account.delete.title"), Vn = f((e) => Ht && e.accountId ? /* @__PURE__ */ m(dt, {
		size: "sm",
		variant: "neutral",
		appearance: "ghost",
		"aria-label": Bn,
		disabled: M,
		onClick: () => {
			mn(e);
		},
		iconOnly: !0,
		label: Bn,
		leadingIcon: /* @__PURE__ */ m(ot, {})
	}) : null, [
		Bn,
		M,
		mn,
		Ht
	]), Hn = f((e) => {
		let t = c(e, S), n = Ve(C, T, e.fee), r = Be(t, e.limits, { maxBoundary: n }), i = ge(C, w, T, {
			amount: t,
			fee: e.fee,
			includeBalanceRows: !1,
			includeRemainingBalance: C === d.PAYOUT
		}), a = Lt ? Le(e.fee, mt(t) || "0", {
			feeCurrencyFormatter: dn,
			formatCurrencyValue: Zt
		}) : null, o = C === d.PAYOUT ? je(e.fee, mt(t) || "0", w) : null, ee = C === d.PAYIN && Lt ? nt(e.fee, mt(t) || "0", w) : null, s = C === d.PAYOUT ? et(i, [a, o]) : i, te = C === d.PAYIN ? [a, ee].filter((e) => e !== null) : [], ne = n !== null && r.value !== null && r.value > n ? { "withdrawable-balance": "danger" } : {};
		return {
			fields: [
				...y && tt(e) ? [{
					id: "amount",
					label: "field.amount.label",
					value: {
						value: t,
						currency: w
					}
				}] : [],
				...s,
				...te
			],
			rowVariants: ne
		};
	}, [
		w,
		dn,
		Zt,
		S,
		y,
		C,
		Lt,
		T
	]), U = f((e) => He(e, Nn), [Nn]), W = f((e, { hasVisibleInlineContent: t }) => pe({
		uiPaymentConfirmView: It,
		hasPendingStep: $e(b) && O(e) > 0,
		hasVisibleInlineContent: t,
		hasConfirmOnlyContent: !t && (e.notifications ?? []).length > 0
	}), [
		O,
		b,
		It
	]), Un = f((e) => !Je(e) && W(e, { hasVisibleInlineContent: !1 }).action === "submit", [W]), Wn = f((e) => U(e) && W(e, { hasVisibleInlineContent: !0 }).action === "submit", [U, W]), Gn = f((e) => !Mn && tt(e), [Mn]), Kn = f((e) => Je(e) || !y && U(e) || Ue(e) || !D || it(b) && !(y && Gn(e)) && cn(e).length > 0, [
		cn,
		U,
		y,
		Gn,
		D,
		b
	]), qn = f((e) => Kn(e) || U(e) || Hn(e).fields.length > 0 || Un(e), [
		Un,
		Hn,
		Kn,
		U
	]), G = !!(z && F && U(F)), K = !!(z && F && Un(F)), Jn = !!(z && F && Wn(F));
	yt(() => {
		if (!B || gn.current || x || !Wt) return;
		let e = Ee(j, Wt);
		e && !R(e) && fn(l(e), { availableBonuses: k(e, { amount: u(S) }) });
	}, [
		k,
		S,
		j,
		fn,
		x,
		B,
		R,
		Wt
	]), yt(() => {
		M || Pn && pn();
	}, [
		pn,
		M,
		Pn
	]);
	let Yn = f((e) => {
		if (M) return;
		let t = Ee(j, e);
		if (!t || R(t)) return;
		let n = l(t);
		if (B) {
			if (gn.current = !0, F === t) {
				Fn && z && qn(t) && (pn(), Kt?.(t));
				return;
			}
			fn(n, { availableBonuses: k(t, { amount: u(S) }) }), Gt && Gt(t);
		} else fn(n, { availableBonuses: k(t, { amount: u(S) }) }), Gt && Gt(t), $e(b) && O(t) > 0 ? _({ to: "/bonus" }) : _({
			to: "/pt/$id",
			params: { id: n }
		});
	}, [
		k,
		O,
		qn,
		z,
		Fn,
		B,
		M,
		R,
		S,
		pn,
		_,
		Kt,
		Gt,
		j,
		F,
		fn,
		b
	]), Xn = f((e, t) => {
		if (R(e)) return;
		let n = tt(e), r = c(e, S, t.values);
		if (n && r.length === 0) return;
		let i = n ? {
			...t.values,
			amount: r
		} : t.values, a = l(e), o = k(e, { amount: u(r) });
		Yt((e) => ({
			...e,
			selectedPaymentType: a,
			selectedBonusCode: Ze(e.selectedBonusCode, o),
			initialAmount: r,
			paymentFormDraft: null,
			comboViewFormDraft: {
				paymentTypeName: a,
				method: C,
				amount: r,
				values: i,
				hasHostedFields: t.hasHostedFields
			}
		})), $e(b) && O(e) > 0 ? _({ to: "/bonus" }) : _({
			to: "/pt/$id",
			params: { id: a }
		});
	}, [
		k,
		O,
		S,
		R,
		C,
		_,
		Yt,
		b
	]), Zn = f((e, t) => {
		let n = tt(e), r = c(e, S, t.values), i = {
			paymentTypeName: l(e),
			method: C,
			amount: r,
			values: n ? {
				...t.values,
				amount: r
			} : t.values,
			hasHostedFields: t.hasHostedFields
		};
		Yt((e) => o(e.paymentFormDraft, i) ? e : {
			...e,
			paymentFormDraft: i
		});
	}, [
		S,
		C,
		Yt
	]), Qn = f((e, t) => {
		yn((n) => n.paymentTypeName === e && n.isComplete === t.isComplete && n.errorMessage === t.errorMessage ? n : {
			...t,
			paymentTypeName: e
		});
	}, []), q = _n?.submit, J = Xe(F) && (K || Jn), Y = !G && !K || A.paymentTypeName === I, $n = f(() => {
		if (M || J) return;
		if (G || K) return Y ? q?.onClick() : void 0;
		if (!F || !x) return;
		let e = l(F);
		$e(b) && O(F) > 0 ? _({ to: "/bonus" }) : _({
			to: "/pt/$id",
			params: { id: e }
		});
	}, [
		q,
		K,
		O,
		Y,
		M,
		_,
		F,
		x,
		G,
		b,
		J
	]), er = !!q?.visible, X = (G || K) && Y && !!q?.loading, tr = G || K, Z = tr ? M || !V || !Y || !er || !!q?.disabled : M || !V, nr = K || Jn ? g(C === d.PAYOUT ? "cta.payout" : "cta.payin") : On, Q = p(() => N ? /* @__PURE__ */ m(dt, {
		variant: "neutral",
		size: "xl",
		fullWidth: !0,
		disabled: X || M,
		onClick: P,
		label: En
	}, "cashier-pts-back") : null, [
		X,
		En,
		N,
		P,
		M
	]), rr = p(() => !B || rn || j.length === 0 ? null : J ? Y && q?.walletControl ? _t(q.walletControl, {
		disabled: Z,
		size: "xl"
	}) : null : /* @__PURE__ */ m(dt, {
		variant: "primary",
		size: "xl",
		fullWidth: !0,
		onClick: () => {
			$n();
		},
		disabled: Z,
		loading: X,
		label: nr
	}, "cashier-pts-continue"), [
		X,
		q?.walletControl,
		Z,
		nr,
		$n,
		rn,
		Y,
		B,
		j.length,
		J
	]);
	n(N && !M && !X ? P : void 0);
	let ir = p(() => Q ? [Q] : [], [Q]), ar = p(() => rr ? [rr] : [], [rr]), or = p(() => J && Q && rr ? [/* @__PURE__ */ Ct("div", {
		className: "flex w-full flex-col gap-[var(--pc-resolved-space-stack-gap-compact,0.5rem)]",
		children: [Q, rr]
	}, "cashier-pts-wallet")] : [...ir, ...ar], [
		Q,
		ir,
		rr,
		ar,
		J
	]), sr = p(() => D ? or : [], [or, D]), cr = f((e) => {
		let t = l(e), n = W(e, { hasVisibleInlineContent: U(e) }), r = L(e), i = c(e, S, r), o = it(b) && cn(e, { amount: u(i) }).length > 0 ? /* @__PURE__ */ m(_e, {
			paymentType: e,
			amount: i
		}) : null, ee = !!o && Gn(e), s = !D && t === I, te = !!(o && s);
		return /* @__PURE__ */ Ct("div", {
			"data-slot": "route-payment-types-accordion-panel-stack",
			className: ut("flex min-w-0 flex-col", te ? lt : "gap-[var(--pc-resolved-space-stack-gap-compact,0.5rem)]"),
			children: [
				!ee && o,
				/* @__PURE__ */ m(ce, {
					paymentType: e,
					selectionId: t,
					amountValue: S,
					hideAmountField: Mn,
					presentedAmountError: t === I ? H : void 0,
					renderAfterAmountField: ee ? o : void 0,
					onActionsChange: vn,
					onPromptStateChange: Qn,
					onPreparedValues: Xn,
					onValuesChange: Zn,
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
		cn,
		L,
		Xn,
		Qn,
		Zn,
		U,
		S,
		H,
		W,
		I,
		Mn,
		Gn,
		b,
		D
	]), lr = f((e) => {
		let t = Hn(e);
		return t.fields.length === 0 && l(e) !== I ? null : /* @__PURE__ */ m(le, {
			amountDisplay: $t,
			summaryFields: t.fields,
			merchantElements: l(e) === I,
			rowVariants: t.rowVariants
		});
	}, [
		$t,
		Hn,
		I
	]), ur = f((e) => ({ amount: u(c(e, S, L(e))) }), [L, S]), dr = p(() => {
		let e = fe({ translateKey: g });
		if (H) return {
			...e,
			legacyTitle: H,
			preferLegacyTitle: !0,
			titleKey: void 0,
			bodyKey: void 0,
			icon: /* @__PURE__ */ m(st, {}),
			tone: "danger"
		};
		if (!V || !F) return e;
		if (G) {
			let t = A.paymentTypeName === I;
			if (t && A.errorMessage) return {
				...e,
				legacyTitle: A.errorMessage,
				titleKey: void 0,
				bodyKey: void 0,
				icon: /* @__PURE__ */ m(st, {}),
				tone: "danger"
			};
			if (!t || !A.isComplete) return de({ translateKey: g });
		}
		return {
			legacyTitle: g("cta.interactive_prompt.payment_type_selected.title"),
			titleKey: "cta.interactive_prompt.payment_type_selected.title",
			bodyKey: An?.key ?? "cta.interactive_prompt.payment_type_selected.desc",
			bodyValues: An?.values,
			icon: /* @__PURE__ */ m(Ge, {
				logo: F.logo,
				alt: "",
				seed: F.name
			}),
			tone: "neutral"
		};
	}, [
		A,
		V,
		H,
		G,
		An,
		F,
		I,
		g
	]);
	se("bottom", sr, sr.length > 0, { reserveSpace: D }), ie({
		onBack: N && !M ? P : void 0,
		backKey: "Backspace"
	}), yt(() => {
		if (y && Nt || !v || !xe(Pt) || B || !x) return;
		let e = Ee(j, x);
		if (!e || R(e)) return;
		let t = l(e);
		$e(b) && O(e) > 0 ? _({
			to: "/bonus",
			replace: !0
		}) : _({
			to: "/pt/$id",
			params: { id: t },
			replace: !0
		});
	}, [
		_,
		j,
		x,
		v,
		y,
		Nt,
		Pt,
		B,
		O,
		R,
		b
	]);
	let { createAction: fr, revision: pr } = Ne({
		kind: "screen",
		id: "paymentTypes",
		scope: "content"
	}), mr = p(() => j.flatMap((e) => {
		let t = l(e), n = we(e), r = pt({
			paymentType: e,
			id: t,
			label: n ? ft(n) : Mt(e.nameKeys ?? e.name),
			currency: w,
			formatMoney: Zt,
			minimumLabel: h("field.limits.min.label"),
			maximumLabel: h("field.limits.max.label"),
			selected: t === I,
			disabled: R(e),
			unavailable: Ce(e)
		});
		return r ? [r] : [];
	}), [
		w,
		Zt,
		R,
		j,
		h,
		Mt,
		I
	]), $ = tr, hr = !$ || Y && !!_n, gr = $ && !hr ? "protected-surface-not-ready" : Z || J ? "invalid-state" : void 0, _r = p(() => ({
		screen: "paymentTypes",
		revision: pr,
		busy: M || X,
		method: C,
		title: h("cta.choose_payment_type"),
		continueLabel: h("cta.continue"),
		backLabel: h("cta.back"),
		paymentTypes: mr,
		paymentTypeGroups: wn,
		protectedSurfaceRequired: $,
		protectedSurfaceReady: hr,
		...$ ? { protectedSurfaceLabel: h(ht) } : {},
		canContinue: !Z && !J
	}), [
		X,
		Z,
		M,
		C,
		mr,
		wn,
		h,
		hr,
		$,
		pr,
		J
	]), vr = p(() => ({
		selectPaymentType: fr("selectPaymentType", Yn, {
			busy: M,
			validate: (e) => mr.some((t) => t.id === e && !t.disabled && !t.unavailable)
		}),
		continue: fr("continue", $n, {
			busy: M || X,
			unavailableReason: gr
		}),
		goBack: fr("goBack", P, {
			busy: M || X,
			unavailableReason: N ? void 0 : "invalid-state"
		})
	}), [
		X,
		N,
		gr,
		fr,
		P,
		$n,
		Yn,
		M,
		mr
	]);
	if (an && !nn || on && j.length === 0) return /* @__PURE__ */ m(i, {});
	if (rn) return /* @__PURE__ */ m(t, { onRetry: sn });
	if (j.length === 0) return /* @__PURE__ */ m(r, {
		text: "payment.no_pts_found",
		presentationScreen: "empty"
	});
	let yr = (e) => /* @__PURE__ */ Ct("div", {
		"data-pc-ui": "",
		className: ut("pc-geometry", jt.className("route-payment-types-content"), ct, !D && "pbe-[var(--pc-resolved-space-inset-spacious,1.5rem)]", Tt),
		children: [
			/* @__PURE__ */ m(ve, {}),
			/* @__PURE__ */ Ct("div", {
				"data-slot": "route-payment-types-selection-stack",
				className: ut(jt.className("route-payment-types-selection-stack"), "flex flex-col", lt),
				children: [
					e?.top,
					(!z || !F) && /* @__PURE__ */ m(ee, {
						summaryFields: [],
						merchantElements: !0,
						onlyMerchantElements: !0
					}),
					Ln && /* @__PURE__ */ m(_e, {
						placement: "payment-list",
						paymentType: F,
						paymentTypes: j,
						amount: F ? c(F, S) : S
					}),
					z ? /* @__PURE__ */ m(me, {
						paymentTypes: j,
						paymentTypeGroups: wn,
						domScope: "route-payment-types",
						selectedPaymentType: x,
						onSelect: Yn,
						renderPanel: cr,
						renderFooter: lr,
						hasPanel: qn,
						hasPanelBody: Kn,
						collapsible: Fn,
						renderActions: Vn,
						isPaymentTypeDisabled: R,
						interactionLocked: M,
						preserveDisabledSelection: !0,
						showMeta: !0,
						bonusEvaluationContext: ur
					}) : /* @__PURE__ */ m(he, {
						paymentTypes: j,
						paymentTypeGroups: wn,
						domScope: "route-payment-types",
						animateItems: !0,
						selectable: B,
						selectedPaymentType: x,
						onSelect: Yn,
						renderActions: Vn,
						isPaymentTypeDisabled: R,
						interactionLocked: M,
						preserveDisabledSelection: !0,
						showMeta: !0
					})
				]
			}),
			e?.bottom,
			z ? !D && /* @__PURE__ */ m(a, {
				domScope: "route-payment-types-back",
				items: ir
			}) : !D && /* @__PURE__ */ m("div", {
				"data-slot": "route-payment-types-action-stack",
				className: ut(jt.className("route-payment-types-action-stack"), bn ? "pbs-0 pbe-[var(--pc-resolved-space-inset-spacious,1.5rem)]" : "pbs-[var(--pc-resolved-space-stack-gap,0.75rem)] @md:pbs-[var(--pc-resolved-space-stack-gap-spacious,1.25rem)]"),
				children: /* @__PURE__ */ m(be, {
					domScope: "route-payment-types-actions",
					items: or,
					fixed: !1,
					onFallbackActiveChange: xn
				})
			}),
			hn
		]
	});
	return /* @__PURE__ */ m(Se, {
		id: "paymentTypes",
		bonusPreviewOwned: !!(Ln || z && V && F && Kn(F) && it(b) && cn(F, ur(F)).length > 0),
		model: _r,
		actions: vr,
		deferPresentationUpdates: $,
		frame: (e) => /* @__PURE__ */ m(Pe, {
			id: jt.id("route-payment-types"),
			className: jt.className("route-payment-types"),
			title: Ft || H ? void 0 : g("cta.choose_payment_type"),
			header: Ft || H ? /* @__PURE__ */ m("div", { children: /* @__PURE__ */ m(ne, {
				forceVisible: !!H,
				content: dr,
				className: wt
			}) }) : void 0,
			fitted: !0,
			stickyHeader: !0,
			children: e
		}),
		protectedContent: $ ? yr() : void 0,
		children: (e) => yr(e)
	});
}
var At = () => /* @__PURE__ */ m(r, {
	text: "payment.no_pts_found",
	presentationScreen: "empty"
});
export { kt as PtsView, At as errorComponent };
