/* CASHIER_CORE_CRYPTO_SELECT=0 */
import { Gn as e, I as t, It as n, L as r, Lt as i, On as a, Pt as o, Q as s, S as c, _ as l, a as u, g as d, i as f, p, r as m, v as h } from "./usePaymentSelection-Dye5Kkut.js";
import { P as g, X as _, Z as v } from "./PaymentTypeSelectionNotice-C6-K_DFZ.js";
import { i as y } from "./useCopyToClipboard-BWwe7RKP.js";
import { n as b, r as x } from "./StatusHeaderView-BXv5JoOa.js";
import { useCallback as S, useContext as C, useLayoutEffect as w, useMemo as T, useState as E } from "react";
import { jsx as D } from "react/jsx-runtime";
// ../../node_modules/@tanstack/react-router/dist/esm/useRouterState.js
function O(e) {
	let t = r({ warn: e?.router === void 0 }), n = e?.router || t;
	return v(n.stores.__store, _(e, n));
}
// src/hooks/useEmbeddingBack.ts
var k = (e) => {
	let t = n(), [r] = E(() => ({}));
	w(() => {
		t?.bindBack(r, e);
	}, [
		e,
		t,
		r
	]), w(() => () => t?.unbindBack(r), [t, r]);
}, A = (e, t) => e.__TSR_index === t.__TSR_index && e.__TSR_key === t.__TSR_key;
function j({ defaultRoute: o, paymentType: l, backKey: d = "Backspace", enableHotkey: p = !0, useHistory: h = !0, requireCanGoBackForHotkey: _ = !1, replace: v = !1, resetHistory: y = !1, restartPurchase: b = !1, restartAmount: x, beforeBack: w, hideBackDuringNavigation: E = !1 }) {
	let D = n(), k = t(), j = r().history, M = O({ select: ({ location: e, resolvedLocation: t }) => (t ?? e).state.__TSR_index }), N = O({ select: ({ location: e, resolvedLocation: t }) => (t ?? e).state.__TSR_key }), P = O({ select: ({ location: e, resolvedLocation: t }) => (t ?? e).pathname }), F = O({ select: ({ location: e, resolvedLocation: t }) => !!(E && t && !A(e.state, t.state)) }), I = C(i), L = c(), { paymentTypesList: R, selectablePaymentTypesList: z, pendingWalletPaymentTypes: B, isWalletReadinessPending: V } = u(), { getAvailableBonusesForPaymentType: H } = f(), U = s("combo"), W = T(() => {
		if (!I.uiComboView || !I.lockAmount) return o;
		if (m({
			config: I,
			paymentTypes: I.gotoPaymentType ? R : z,
			hasComboOverride: U,
			hasPendingPaymentTypes: V && !I.gotoPaymentType,
			pendingWalletPaymentTypes: B,
			hasAvailableBonus: (e) => H(e).length > 0
		}).kind === "combo") return "/combo";
		if (I.entryDecision?.kind === "selected" && l && a(l, I.initialAmount, I).isValid) {
			let t = e(l), n = I.method;
			if (!z.some((r) => r.method === n && e(r) !== t && a(r, I.initialAmount, I).isValid)) return null;
		}
		return `/pts/${I.method}`;
	}, [
		I,
		o,
		H,
		U,
		l,
		R,
		B,
		V,
		z
	]), G = I.entryDecision?.historyIndex, { checkoutHistoryStartIndex: K } = I, q = K !== void 0 && M <= K, J = S(() => h && !q && !!j?.canGoBack() && (G === void 0 || M > G), [
		q,
		G,
		j,
		M,
		h
	]), Y = W !== null && W !== P && `${W}/` !== P, X = I.uiComboView && I.lockAmount && !!I.entryDecision, Z = l === void 0 ? h && X && W !== P : W !== null, Q = !F && (J() || (q ? h && Y : Z)), $ = S(() => {
		if (L || F || j && !A(j.location.state, {
			__TSR_index: M,
			__TSR_key: N
		})) return !1;
		let e = b && !I.lockAmount ? x : void 0, t = y && I.uiComboView && I.lockAmount, n = y && K !== void 0, r = y && !n && j && M > 0, i = J(), a = q && !Y ? null : W;
		if (!r && !t && !i && !a) return !1;
		if (b) {
			if (D && !D.restartPurchase()) return !1;
			D?.summaryState.clearAccess(), D?.summaryState.clearProgress();
		}
		return w?.(), (e || t || n) && I.setCashierState((r) => ({
			...r,
			initialAmount: e || r.initialAmount,
			entryDecision: t ? null : r.entryDecision,
			checkoutHistoryStartIndex: n ? M : r.checkoutHistoryStartIndex
		})), r && (j.go(-M), !t) || (t ? k({
			to: "/",
			replace: !0
		}) : j && i ? j.back() : a && k({
			to: a,
			replace: v || q || l !== void 0 && I.entryDecision?.kind === "selected"
		})), !0;
	}, [
		q,
		w,
		D,
		J,
		K,
		I,
		W,
		Y,
		j,
		F,
		L,
		k,
		l,
		v,
		M,
		N,
		y,
		b,
		x
	]);
	return g({
		onBack: p && !F && (!(l !== void 0 || _) || Q) ? $ : void 0,
		backKey: d
	}), T(() => ({
		canGoBack: Q,
		handleBack: $
	}), [Q, $]);
}
// src/ui/StatusHeader.tsx
function M({ presentationTitle: e, presentationSubtitle: t, ...n }) {
	return /* @__PURE__ */ D(x, {
		...n,
		renderHeader: (n) => /* @__PURE__ */ D(h, {
			...n,
			presentationTitle: e,
			presentationSubtitle: t
		})
	});
}
// src/ui/StatusText.tsx
function N({ text: e, children: t, paymentStatus: n, subtitle: r, theme: i, withLoader: a = !1, onRetry: s, presentationScreen: c = "error" }) {
	let { resolveTextKey: u, translateKey: f } = o(), p = a ? /* @__PURE__ */ D(b, {}) : void 0, m = f(e), h = r ? f(r) : void 0, g = !r && !i && !p ? /* @__PURE__ */ D(l, {
		title: e,
		children: t
	}) : /* @__PURE__ */ D(l, {
		header: /* @__PURE__ */ D(M, {
			title: m,
			presentationTitle: u(e),
			subtitle: h,
			presentationSubtitle: r ? u(r) : void 0,
			theme: i,
			leading: p
		}),
		children: t
	});
	return /* @__PURE__ */ D(d, {
		id: c,
		title: m,
		titleKey: e,
		message: h,
		messageKey: r,
		paymentStatus: n,
		onRetry: s,
		children: g
	});
}
// src/components/PaymentTypesLoadError.tsx
function P({ onRetry: e }) {
	let { translateKey: t } = o();
	return /* @__PURE__ */ D(N, {
		text: "error.payment_types_unavailable",
		theme: "danger",
		onRetry: e,
		children: /* @__PURE__ */ D(y, {
			onClick: e,
			label: t("cta.retry")
		})
	});
}
// src/routes/pts/$method.tsx?tsr-shared=1
function F() {
	let { translateKey: e } = o();
	return /* @__PURE__ */ D(p, {
		label: e("loading.payment_types"),
		labelKey: "loading.payment_types",
		testId: "cashier-payment-types-loading"
	});
}
export { j as a, M as i, P as n, k as o, N as r, O as s, F as t };
