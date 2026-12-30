/* CASHIER_CORE_CRYPTO_SELECT=0 */
import { a as e, n as t, o as n, r, t as i } from "./_method-BttoMHI4.js";
import { C as a, E as ee, K as te, M as ne, N as re, P as ie, a as ae, d as oe, g as se, h as ce, i as le, j as ue, n as de, o as et, p as tt, r as nt, s as rt, t as it, w as at, yt as ot } from "./PaymentTypeSelectionNotice-CVZyW8Za.js";
import { Cn as st, Dn as ct, En as o, G as lt, Gn as s, I as ut, Kn as dt, Lt as en, Nn as tn, On as nn, Ot as rn, Pt as an, S as on, Sn as sn, Un as cn, Y as ln, Yn as un, _ as dn, _n as er, a as tr, ai as nr, bn as rr, d as ir, dn as ar, dr as or, fn as sr, ft as cr, gn as lr, hn as ur, i as dr, it as ei, lt as ti, mn as ni, n as ri, oi as c, pn as ii, qn as ai, t as oi, ut as si, vn as ci, yn as li } from "./usePaymentSelection-BACuRrvV.js";
import { En as ui } from "./scrollable-DjWVZ4ir.js";
import { g as di, l as ea, u as ta } from "./CircularProgress-BJWBFhh_.js";
import { i as na, ki as ra } from "./useCopyToClipboard-DPzertaA.js";
import { CashierMethods as l } from "./types/CashierConfig.js";
import { cloneElement as ia, useCallback as u, useContext as aa, useEffect as oa, useLayoutEffect as sa, useMemo as d, useRef as ca, useState as la } from "react";
import { B as ua, Dt as da, Et as eo, H as to, K as no, L as ro, N as io, P as ao, V as oo, j as so, z as co } from "./purchase-i0xtX9tk.js";
import { jsx as f, jsxs as lo } from "react/jsx-runtime";
// src/routes/pts/$method.tsx?tsr-split=errorComponent
var uo = ea, es = "pbs-[var(--pc-resolved-space-stack-gap-compact,0.5rem)] @md:pbs-[var(--pc-resolved-space-stack-gap,1rem)] [@container_(max-height:620px)]:pbs-[var(--pc-resolved-space-stack-gap-compact,0.5rem)]", ts = (e, t) => e?.value ? e.feeType === "percentage" ? `${e.value}%` : t(e.value) || e.value : "", ns = (e) => {
	if (!e?.value) return !1;
	let t = Number.parseFloat(e.value);
	return Number.isNaN(t) ? !0 : t !== 0;
}, rs = (e) => typeof e == "string" ? e : e.baseName;
function is({ loaderPaymentTypes: is = [], loaderSections: as }) {
	let os = rn(), { resolveTextKey: p, resolveTextKeys: ss, translateKey: m } = an(), h = ut(), { uiComboView: g, lockAmount: _, entryDecision: cs, uiComboView__PaymentTypes: ls, uiInteractivePrompts: us, uiPaymentConfirmView: ds, uiBonusesStyle: v, uiShowFees: y, uiListStyle: ec, uiPaymentTypesSort: tc, selectedPaymentType: b, selectedBonusCode: nc, initialAmount: x, method: S, currency: C, currencyFormatOptions: rc, user: w, locale: T, uiAccountDelete: ic, uiListSelectable: ac, uiFixedControls: E, uiPreselectedPaymentType: oc, onPaymentTypeSelected: sc, onPaymentTypeDeselected: cc, paymentFormDraft: lc, comboViewFormDraft: uc, setCashierState: dc } = aa(en), { currencyFormatter: el, formatCurrencyValue: tl, formatDisplayValue: nl } = ti(), rl = _ ? ar(x, C, T, rc) : void 0, { selectablePaymentTypesList: il, paymentTypeGroups: al, hasPaymentTypesResponse: ol, isError: sl, isLoading: cl, isWalletReadinessPending: ll, retryPaymentTypes: ul } = tr(), { getBonusCountForPaymentType: D, getBonusAvailabilityForPaymentType: dl, getAvailableBonusesForPaymentType: O } = dr(), { appliesLegacyDefaultOnPaymentList: eu, ensureDefaultSelection: tu } = ue(), nu = d(() => ro(el), [el]), { selectPaymentType: ru, clearPaymentSelection: iu } = ri(), { requestAccountDelete: au, actionConfirmationModal: ou } = oe(), su = ca(!1), [cu, lu] = la(null), [k, uu] = la({
		isComplete: !1,
		errorMessage: null,
		paymentTypeName: null
	}), [du, ed] = la(!1), td = d(() => ai(is.filter((e) => !or(e)), as, tc), [
		is,
		as,
		tc
	]), nd = d(() => td.groups?.map(({ nameKey: e, ...t }) => ({
		...t,
		label: p(e)
	})), [td.groups, p]), rd = ol ? al : nd, A = ol ? il : td.paymentTypes, j = on(), id = ir({
		uiComboView: g,
		lockAmount: _,
		method: S
	}), ad = m("cta.back"), od = g && !sn(ls), { canGoBack: M, handleBack: N } = e({
		defaultRoute: id,
		requireCanGoBackForHotkey: !0,
		enableHotkey: !1,
		replace: !g,
		beforeBack: od ? iu : void 0,
		hideBackDuringNavigation: !0
	}), sd = m("cta.continue"), P = d(() => un(A, b), [A, b]), F = P ? s(P) : b, I = u((e) => {
		let t = o(e, x), n = {
			paymentTypeName: s(e),
			method: S,
			amount: t
		};
		if (at(uc, n)) return uc.values;
		if (at(lc, n)) return lc.values;
	}, [
		uc,
		x,
		S,
		lc
	]), cd = u((e) => nn(e, x, {
		method: S,
		currency: C,
		user: w,
		values: I(e)
	}), [
		C,
		I,
		x,
		S,
		w
	]), ld = d(() => {
		if (!P || !y || !ns(P.fee)) return null;
		let e = ts(P.fee, nl);
		if (!e) return null;
		let t = S === l.PAYOUT, n = {
			fee: e,
			method: m(t ? "cta.payout" : "cta.payin").toLocaleLowerCase(rs(T))
		}, r = "interactive_prompt.payment_types.selected.fee_only";
		return P.fee?.direction === "add" ? r = "interactive_prompt.payment_types.selected.fee_add" : P.fee?.direction === "deduct" && (r = "interactive_prompt.payment_types.selected.fee_deduct"), {
			key: r,
			values: n
		};
	}, [
		nl,
		T,
		S,
		P,
		m,
		y
	]), ud = (g || _) && (x.length > 0 || _), dd = g && eo(x), ef = dd ? x : "", L = u((e) => {
		if (dt(e)) return !0;
		if (!ud) return !1;
		let t = cd(e);
		return ae(t, _);
	}, [
		cd,
		_,
		ud
	]), tf = P ? L(P) : !1, R = lr(ec), nf = rr(ec), rf = li(v), af = rf, z = ac || R || rf, B = !!P && !tf;
	sa(() => {
		if (!eu || nc || !B || !P || j) return;
		let e = o(P, x);
		tu(O(P, { amount: c(e) }));
	}, [
		eu,
		tu,
		O,
		B,
		x,
		j,
		P,
		nc
	]);
	let of = ct(A, x, {
		method: S,
		currency: C,
		user: w
	}), sf = P ? cd(P) : of.assessment, V = (() => {
		if (ud) return le(sf, m, (e) => ar(e, C, T, rc), {
			lockAmount: _,
			locale: T,
			formatRange: (e, t) => sr(e, t, C, T, rc),
			hasAmountlessAlternative: !P && of.hasAmountlessMethods
		});
	})(), cf = m("account.delete.title"), lf = u((e) => ic && e.accountId ? /* @__PURE__ */ f(na, {
		size: "sm",
		variant: "neutral",
		appearance: "ghost",
		"aria-label": cf,
		disabled: j,
		onClick: () => {
			au(e);
		},
		iconOnly: !0,
		label: cf,
		leadingIcon: /* @__PURE__ */ f(ui, {})
	}) : null, [
		cf,
		j,
		au,
		ic
	]), uf = u((e) => {
		let t = o(e, x), n = tn(S, w, e.adjustments, C), r = nr(t, to(S, e, C), { maxBoundary: n }), i = nt(S, C, w, {
			amount: t,
			adjustments: e.adjustments,
			includeBalanceRows: !1,
			includeRemainingBalance: S === l.PAYOUT
		}), a = y ? co(e.fee, da(t) || "0", {
			feeCurrencyFormatter: nu,
			formatCurrencyValue: tl
		}) : null, ee = S === l.PAYOUT ? oo(e, da(t) || "0", C) : null, te = S === l.PAYIN && y ? ua(e, da(t) || "0", C) : null, ne = S === l.PAYOUT ? no(i, [a, ee]) : i, re = S === l.PAYIN ? [a, te].filter((e) => e !== null) : [], ie = n !== null && r.value !== null && r.value > n ? { "withdrawable-balance": "danger" } : {};
		return {
			fields: [
				..._ && st(e) ? [{
					id: "amount",
					label: "field.amount.label",
					value: {
						value: t,
						currency: C
					}
				}] : [],
				...ne,
				...re
			],
			rowVariants: ie
		};
	}, [
		C,
		nu,
		tl,
		x,
		_,
		S,
		y,
		w
	]), H = u((e) => ur(e, ef), [ef]), U = u((e, { hasVisibleInlineContent: t }) => de({
		uiPaymentConfirmView: ds,
		hasPendingStep: er(v) && D(e) > 0,
		hasVisibleInlineContent: t,
		hasConfirmOnlyContent: !t && (e.notifications ?? []).length > 0
	}), [
		D,
		v,
		ds
	]), df = u((e) => !ii(e) && U(e, { hasVisibleInlineContent: !1 }).action === "submit", [U]), ep = u((e) => H(e) && U(e, { hasVisibleInlineContent: !0 }).action === "submit", [H, U]), tp = u((e) => !dd && st(e), [dd]), np = u((e) => ii(e) || !_ && H(e) || ni(e) || !E || ci(v) && !(_ && tp(e)) && dl(e).length > 0, [
		dl,
		H,
		_,
		tp,
		E,
		v
	]), rp = u((e) => np(e) || H(e) || uf(e).fields.length > 0 || df(e), [
		df,
		uf,
		np,
		H
	]), W = !!(R && P && H(P)), G = !!(R && P && df(P)), ip = !!(R && P && ep(P));
	oa(() => {
		if (!z || su.current || b || !oc) return;
		let e = un(A, oc);
		e && !L(e) && ru(s(e), { availableBonuses: O(e, { amount: c(x) }) });
	}, [
		O,
		x,
		A,
		ru,
		b,
		z,
		L,
		oc
	]), oa(() => {
		j || tf && iu();
	}, [
		iu,
		j,
		tf
	]);
	let ap = u((e) => {
		if (j) return;
		let t = un(A, e);
		if (!t || L(t)) return;
		let n = s(t);
		if (z) {
			if (su.current = !0, P === t) {
				nf && R && rp(t) && (iu(), cc?.(t));
				return;
			}
			ru(n, { availableBonuses: O(t, { amount: c(x) }) }), sc && sc(t);
		} else ru(n, { availableBonuses: O(t, { amount: c(x) }) }), sc && sc(t), er(v) && D(t) > 0 ? h({ to: "/bonus" }) : h({
			to: "/pt/$id",
			params: { id: n }
		});
	}, [
		O,
		D,
		rp,
		R,
		nf,
		z,
		j,
		L,
		x,
		iu,
		h,
		cc,
		sc,
		A,
		P,
		ru,
		v
	]), op = u((e, t) => {
		if (L(e)) return;
		let n = st(e), r = o(e, x, t.values);
		if (n && r.length === 0) return;
		let i = n ? {
			...t.values,
			amount: r
		} : t.values, a = s(e), ee = O(e, { amount: c(r) });
		dc((e) => ({
			...e,
			selectedPaymentType: a,
			selectedBonusCode: oi(e.selectedBonusCode, ee),
			initialAmount: r,
			paymentFormDraft: null,
			comboViewFormDraft: {
				paymentTypeName: a,
				method: S,
				amount: r,
				values: i,
				hasHostedFields: t.hasHostedFields
			}
		})), er(v) && D(e) > 0 ? h({ to: "/bonus" }) : h({
			to: "/pt/$id",
			params: { id: a }
		});
	}, [
		O,
		D,
		x,
		L,
		S,
		h,
		dc,
		v
	]), sp = u((e, t) => {
		let n = st(e), r = o(e, x, t.values), i = {
			paymentTypeName: s(e),
			method: S,
			amount: r,
			values: n ? {
				...t.values,
				amount: r
			} : t.values,
			hasHostedFields: t.hasHostedFields
		};
		dc((e) => a(e.paymentFormDraft, i) ? e : {
			...e,
			paymentFormDraft: i
		});
	}, [
		x,
		S,
		dc
	]), cp = u((e, t) => {
		uu((n) => n.paymentTypeName === e && n.isComplete === t.isComplete && n.errorMessage === t.errorMessage ? n : {
			...t,
			paymentTypeName: e
		});
	}, []), K = cu?.submit, q = or(P) && (G || ip), J = !W && !G || k.paymentTypeName === F, lp = u(() => {
		if (j || q) return;
		if (W || G) return J ? K?.onClick() : void 0;
		if (!P || !b) return;
		let e = s(P);
		er(v) && D(P) > 0 ? h({ to: "/bonus" }) : h({
			to: "/pt/$id",
			params: { id: e }
		});
	}, [
		K,
		G,
		D,
		J,
		j,
		h,
		P,
		b,
		W,
		v,
		q
	]), up = !!K?.visible, Y = (W || G) && J && !!K?.loading, dp = W || G, X = dp ? j || !B || !J || !up || !!K?.disabled : j || !B, em = G || ip ? m(S === l.PAYOUT ? "cta.payout" : "cta.payin") : sd, Z = d(() => M ? /* @__PURE__ */ f(na, {
		variant: "neutral",
		size: "xl",
		fullWidth: !0,
		disabled: Y || j,
		onClick: N,
		label: ad
	}, "cashier-pts-back") : null, [
		Y,
		ad,
		M,
		N,
		j
	]), Q = d(() => !z || sl || A.length === 0 ? null : q ? J && K?.walletControl ? ia(K.walletControl, {
		disabled: X,
		size: "xl"
	}) : null : /* @__PURE__ */ f(na, {
		variant: "primary",
		size: "xl",
		fullWidth: !0,
		onClick: () => {
			lp();
		},
		disabled: X,
		loading: Y,
		label: em
	}, "cashier-pts-continue"), [
		Y,
		K?.walletControl,
		X,
		em,
		lp,
		sl,
		J,
		z,
		A.length,
		q
	]);
	n(M && !j && !Y ? N : void 0);
	let tm = d(() => Z ? [Z] : [], [Z]), nm = d(() => Q ? [Q] : [], [Q]), rm = d(() => q && Z && Q ? [/* @__PURE__ */ lo("div", {
		className: "flex w-full flex-col gap-[var(--pc-resolved-space-stack-gap-compact,0.5rem)]",
		children: [Z, Q]
	}, "cashier-pts-wallet")] : [...tm, ...nm], [
		Z,
		tm,
		Q,
		nm,
		q
	]), im = d(() => E ? rm : [], [rm, E]), am = u((e) => {
		let t = s(e), n = U(e, { hasVisibleInlineContent: H(e) }), r = I(e), i = o(e, x, r), a = ci(v) && dl(e, { amount: c(i) }).length > 0 ? /* @__PURE__ */ f(rt, {
			paymentType: e,
			amount: i
		}) : null, ee = !!a && tp(e), te = !E && t === F, ne = !!(a && te);
		return /* @__PURE__ */ lo("div", {
			"data-slot": "route-payment-types-accordion-panel-stack",
			className: ra("flex min-w-0 flex-col", ne ? ta : "gap-[var(--pc-resolved-space-stack-gap-compact,0.5rem)]"),
			children: [
				!ee && a,
				/* @__PURE__ */ f(se, {
					paymentType: e,
					selectionId: t,
					amountValue: x,
					hideAmountField: dd,
					presentedAmountError: t === F ? V : void 0,
					renderAfterAmountField: ee ? a : void 0,
					onActionsChange: lu,
					onPromptStateChange: cp,
					onPreparedValues: op,
					onValuesChange: sp,
					valueOverrides: r,
					surfaceChrome: "plain",
					fieldPanelMode: "none",
					submitMode: n.submitMode,
					reserveTrailingActionSpace: te && !ne,
					animateEntrance: !1
				}, t),
				te && /* @__PURE__ */ f(re, {
					domScope: "route-payment-types-accordion-actions",
					items: nm,
					adaptive: !1
				})
			]
		});
	}, [
		nm,
		dl,
		I,
		op,
		cp,
		sp,
		H,
		x,
		V,
		U,
		F,
		dd,
		tp,
		v,
		E
	]), om = u((e) => {
		let t = uf(e);
		return t.fields.length === 0 && s(e) !== F ? null : /* @__PURE__ */ f(ce, {
			amountDisplay: rl,
			summaryFields: t.fields,
			merchantElements: s(e) === F,
			rowVariants: t.rowVariants
		});
	}, [
		rl,
		uf,
		F
	]), sm = u((e) => ({ amount: c(o(e, x, I(e))) }), [I, x]), cm = d(() => {
		let e = si({ translateKey: m });
		if (V) return {
			...e,
			legacyTitle: V,
			preferLegacyTitle: !0,
			titleKey: void 0,
			bodyKey: void 0,
			icon: /* @__PURE__ */ f(di, {}),
			tone: "danger"
		};
		if (!B || !P) return e;
		if (W) {
			let t = k.paymentTypeName === F;
			if (t && k.errorMessage) return {
				...e,
				legacyTitle: k.errorMessage,
				titleKey: void 0,
				bodyKey: void 0,
				icon: /* @__PURE__ */ f(di, {}),
				tone: "danger"
			};
			if (!t || !k.isComplete) return cr({ translateKey: m });
		}
		return {
			legacyTitle: m("cta.interactive_prompt.payment_type_selected.title"),
			titleKey: "cta.interactive_prompt.payment_type_selected.title",
			bodyKey: ld?.key ?? "cta.interactive_prompt.payment_type_selected.desc",
			bodyValues: ld?.values,
			graphicSize: "logo",
			icon: /* @__PURE__ */ f(ei, {
				logo: P.logo,
				alt: "",
				seed: P.name
			}),
			tone: "neutral"
		};
	}, [
		k,
		B,
		V,
		W,
		ld,
		P,
		F,
		m
	]);
	te("bottom", im, im.length > 0, { reserveSpace: E }), ie({
		onBack: M && !j ? N : void 0,
		backKey: "Backspace"
	}), oa(() => {
		if (_ && cs || !g || !sn(ls) || z || !b) return;
		let e = un(A, b);
		if (!e || L(e)) return;
		let t = s(e);
		er(v) && D(e) > 0 ? h({
			to: "/bonus",
			replace: !0
		}) : h({
			to: "/pt/$id",
			params: { id: t },
			replace: !0
		});
	}, [
		h,
		A,
		b,
		g,
		_,
		cs,
		ls,
		z,
		D,
		L,
		v
	]);
	let { createAction: lm, revision: um } = ln({
		kind: "screen",
		id: "paymentTypes",
		scope: "content"
	}), dm = d(() => A.flatMap((e) => {
		let t = s(e), n = cn(e), r = ao({
			paymentType: e,
			id: t,
			label: n ? io(n) : ss(e.nameKeys ?? e.name),
			method: S,
			currency: C,
			formatMoney: tl,
			minimumLabel: p("field.limits.min.label"),
			maximumLabel: p("field.limits.max.label"),
			selected: t === F,
			disabled: L(e),
			unavailable: dt(e)
		});
		return r ? [r] : [];
	}), [
		C,
		tl,
		L,
		S,
		A,
		p,
		ss,
		F
	]), $ = dp, eh = !$ || J && !!cu, th = $ && !eh ? "protected-surface-not-ready" : X || q ? "invalid-state" : void 0, nh = d(() => ({
		screen: "paymentTypes",
		revision: um,
		busy: j || Y,
		method: S,
		title: p("cta.choose_payment_type"),
		continueLabel: p("cta.continue"),
		backLabel: p("cta.back"),
		paymentTypes: dm,
		paymentTypeGroups: rd,
		protectedSurfaceRequired: $,
		protectedSurfaceReady: eh,
		...$ ? { protectedSurfaceLabel: p(so) } : {},
		canContinue: !X && !q
	}), [
		Y,
		X,
		j,
		S,
		dm,
		rd,
		p,
		eh,
		$,
		um,
		q
	]), rh = d(() => ({
		selectPaymentType: lm("selectPaymentType", ap, {
			busy: j,
			validate: (e) => dm.some((t) => t.id === e && !t.disabled && !t.unavailable)
		}),
		continue: lm("continue", lp, {
			busy: j || Y,
			unavailableReason: th
		}),
		goBack: lm("goBack", N, {
			busy: j || Y,
			unavailableReason: M ? void 0 : "invalid-state"
		})
	}), [
		Y,
		M,
		th,
		lm,
		N,
		lp,
		ap,
		j,
		dm
	]);
	if (cl && !ol || ll && A.length === 0) return /* @__PURE__ */ f(i, {});
	if (sl) return /* @__PURE__ */ f(t, { onRetry: ul });
	if (A.length === 0) return /* @__PURE__ */ f(r, {
		text: "payment.no_pts_found",
		presentationScreen: "empty"
	});
	let ih = (e) => /* @__PURE__ */ lo("div", {
		"data-pc-ui": "",
		className: ra("pc-geometry", os.className("route-payment-types-content"), ea, !E && "pbe-[var(--pc-resolved-space-inset-spacious,1.5rem)]", es),
		children: [
			/* @__PURE__ */ f(it, {}),
			/* @__PURE__ */ lo("div", {
				"data-slot": "route-payment-types-selection-stack",
				className: ra(os.className("route-payment-types-selection-stack"), "flex flex-col", ta),
				children: [
					e?.top,
					(!R || !P) && /* @__PURE__ */ f(ot, {
						summaryFields: [],
						merchantElements: !0,
						onlyMerchantElements: !0
					}),
					af && /* @__PURE__ */ f(rt, {
						placement: "payment-list",
						paymentType: P,
						paymentTypes: A,
						amount: P ? o(P, x) : x
					}),
					R ? /* @__PURE__ */ f(et, {
						paymentTypes: A,
						paymentTypeGroups: rd,
						domScope: "route-payment-types",
						selectedPaymentType: b,
						onSelect: ap,
						renderPanel: am,
						renderFooter: om,
						hasPanel: rp,
						hasPanelBody: np,
						collapsible: nf,
						renderActions: lf,
						isPaymentTypeDisabled: L,
						interactionLocked: j,
						preserveDisabledSelection: !0,
						showMeta: !0,
						bonusEvaluationContext: sm
					}) : /* @__PURE__ */ f(tt, {
						paymentTypes: A,
						paymentTypeGroups: rd,
						domScope: "route-payment-types",
						animateItems: !0,
						selectable: z,
						selectedPaymentType: b,
						onSelect: ap,
						renderActions: lf,
						isPaymentTypeDisabled: L,
						interactionLocked: j,
						preserveDisabledSelection: !0,
						showMeta: !0
					})
				]
			}),
			e?.bottom,
			R ? !E && /* @__PURE__ */ f(re, {
				domScope: "route-payment-types-back",
				items: tm
			}) : !E && /* @__PURE__ */ f("div", {
				"data-slot": "route-payment-types-action-stack",
				className: ra(os.className("route-payment-types-action-stack"), du ? "pbs-0 pbe-[var(--pc-resolved-space-inset-spacious,1.5rem)]" : "pbs-[var(--pc-resolved-space-stack-gap,0.75rem)] @md:pbs-[var(--pc-resolved-space-stack-gap-spacious,1.25rem)]"),
				children: /* @__PURE__ */ f(ne, {
					domScope: "route-payment-types-actions",
					items: rm,
					fixed: !1,
					onFallbackActiveChange: ed
				})
			}),
			ou
		]
	});
	return /* @__PURE__ */ f(lt, {
		id: "paymentTypes",
		bonusPreviewOwned: !!(af || R && B && P && np(P) && ci(v) && dl(P, sm(P)).length > 0),
		model: nh,
		actions: rh,
		deferPresentationUpdates: $,
		frame: (e) => /* @__PURE__ */ f(dn, {
			id: os.id("route-payment-types"),
			className: os.className("route-payment-types"),
			title: us || V ? void 0 : m("cta.choose_payment_type"),
			header: us || V ? /* @__PURE__ */ f("div", { children: /* @__PURE__ */ f(ee, {
				forceVisible: !!V,
				content: cm,
				className: uo
			}) }) : void 0,
			fitted: !0,
			stickyHeader: !0,
			children: e
		}),
		protectedContent: $ ? ih() : void 0,
		children: (e) => ih(e)
	});
}
var as = () => /* @__PURE__ */ f(r, {
	text: "payment.no_pts_found",
	presentationScreen: "empty"
});
export { is as PtsView, as as errorComponent };
