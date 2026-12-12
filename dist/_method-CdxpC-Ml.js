/* CASHIER_CORE_CRYPTO_SELECT=0 */
import { Dt as e, I as t, L as n, Ot as r, Q as i, S as a, Tt as o, Wn as s, _ as c, a as l, g as u, i as d, kn as f, p, r as m, v as h } from "./usePaymentSelection-Ds52vgSr.js";
import { V as g, at as _, it as v } from "./PaymentTypeSelectionNotice-BFmnZG6E.js";
import "./previewScope-rHyWauPo.js";
import { a as y } from "./icons-CUFfY5ub.js";
import { n as b, r as x } from "./StatusHeaderView-2OzLq_TI.js";
import { useCallback as S, useContext as C, useLayoutEffect as w, useMemo as T, useState as E } from "react";
import { jsx as D } from "react/jsx-runtime";
// ../../node_modules/@tanstack/react-router/dist/esm/useRouterState.js
function O(e) {
	let t = n({ warn: e?.router === void 0 }), r = e?.router || t;
	return _(r.stores.__store, v(e, r));
}
// src/hooks/useEmbeddingBack.ts
var k = (t) => {
	let n = e(), [r] = E(() => ({}));
	w(() => {
		n?.bindBack(r, t);
	}, [
		t,
		n,
		r
	]), w(() => () => n?.unbindBack(r), [n, r]);
}, A = (e, t) => e.__TSR_index === t.__TSR_index && e.__TSR_key === t.__TSR_key;
function j({ defaultRoute: o, paymentType: c, backKey: u = "Backspace", enableHotkey: p = !0, useHistory: h = !0, requireCanGoBackForHotkey: _ = !1, replace: v = !1, resetHistory: y = !1, restartPurchase: b = !1, restartAmount: x, beforeBack: w, hideBackDuringNavigation: E = !1 }) {
	let D = e(), k = t(), j = n().history, M = O({ select: ({ location: e, resolvedLocation: t }) => (t ?? e).state.__TSR_index }), N = O({ select: ({ location: e, resolvedLocation: t }) => (t ?? e).state.__TSR_key }), P = O({ select: ({ location: e, resolvedLocation: t }) => (t ?? e).pathname }), F = O({ select: ({ location: e, resolvedLocation: t }) => !!(E && t && !A(e.state, t.state)) }), I = C(r), L = a(), { paymentTypesList: R, selectablePaymentTypesList: z, pendingWalletPaymentTypes: B, isWalletReadinessPending: V } = l(), { getAvailableBonusesForPaymentType: H } = d(), U = i("combo"), W = T(() => {
		if (!I.uiComboView || !I.lockAmount) return o;
		if (m({
			config: I,
			paymentTypes: I.gotoPaymentType ? R : z,
			hasComboOverride: U,
			hasPendingPaymentTypes: V && !I.gotoPaymentType,
			pendingWalletPaymentTypes: B,
			hasAvailableBonus: (e) => H(e).length > 0
		}).kind === "combo") return "/combo";
		if (I.entryDecision?.kind === "selected" && c && f(c, I.initialAmount, I).isValid) {
			let e = s(c), t = I.method;
			if (!z.some((n) => n.method === t && s(n) !== e && f(n, I.initialAmount, I).isValid)) return null;
		}
		return `/pts/${I.method}`;
	}, [
		I,
		o,
		H,
		U,
		c,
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
	]), Y = W !== null && W !== P && `${W}/` !== P, X = I.uiComboView && I.lockAmount && !!I.entryDecision, Z = c === void 0 ? h && X && W !== P : W !== null, Q = !F && (J() || (q ? h && Y : Z)), $ = S(() => {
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
			replace: v || q || c !== void 0 && I.entryDecision?.kind === "selected"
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
		c,
		v,
		M,
		N,
		y,
		b,
		x
	]);
	return g({
		onBack: p && !F && (!(c !== void 0 || _) || Q) ? $ : void 0,
		backKey: u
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
function N({ text: e, children: t, paymentStatus: n, subtitle: r, theme: i, withLoader: a = !1, onRetry: s, presentationScreen: l = "error" }) {
	let { resolveTextKey: d, translateKey: f } = o(), p = a ? /* @__PURE__ */ D(b, {}) : void 0, m = f(e), h = r ? f(r) : void 0, g = !r && !i && !p ? /* @__PURE__ */ D(c, {
		title: e,
		children: t
	}) : /* @__PURE__ */ D(c, {
		header: /* @__PURE__ */ D(M, {
			title: m,
			presentationTitle: d(e),
			subtitle: h,
			presentationSubtitle: r ? d(r) : void 0,
			theme: i,
			leading: p
		}),
		children: t
	});
	return /* @__PURE__ */ D(u, {
		id: l,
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
