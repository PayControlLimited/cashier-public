/* CASHIER_CORE_CRYPTO_SELECT=0 */
import { useContext as e, useEffect as t, useRef as n } from "react";
import { I as r, L as i, Lt as a, Pt as o, Q as s, S as c, a as l, f as u, i as d, n as f, p, r as m } from "./usePaymentSelection-BACuRrvV.js";
import { jsx as h } from "react/jsx-runtime";
// src/components/CashierEntry.tsx
function g() {
	let g = e(a), { setCashierState: _, method: v } = g, y = r(), { history: b } = i(), x = c(), { paymentTypesList: S, selectablePaymentTypesList: C, pendingWalletPaymentTypes: w, isLoading: T, isWalletReadinessPending: E, isError: D, hasPaymentTypesResponse: O } = l(), { getAvailableBonusesForPaymentType: k } = d(), { selectPaymentType: A } = f(), j = s("combo"), { translateKey: M } = o(), N = n(null);
	return t(() => {
		if (x || N.current === v) return;
		if (!g.uiComboView || !g.lockAmount) {
			y({
				to: u(g),
				replace: !0
			});
			return;
		}
		if (T || !D && !O) return;
		let e = !g.gotoPaymentType && E;
		if (e && C.length === 0) return;
		let t = v;
		if (S.some((e) => e.method !== t)) return;
		N.current = v;
		let n = g.gotoPaymentType ? S : C, r = m({
			config: g,
			paymentTypes: D ? [] : n,
			hasComboOverride: j,
			hasPendingPaymentTypes: e,
			pendingWalletPaymentTypes: D ? [] : w,
			hasAvailableBonus: (e) => k(e).length > 0
		});
		r.paymentTypeId && A(r.paymentTypeId);
		let i = b.location.state.__TSR_index;
		_((e) => e.method === v ? {
			...e,
			entryDecision: {
				...r,
				historyIndex: i
			}
		} : e), y({
			to: r.route,
			replace: !0
		});
	}, [
		g,
		k,
		O,
		b,
		D,
		T,
		E,
		x,
		v,
		y,
		j,
		S,
		w,
		C,
		A,
		_
	]), /* @__PURE__ */ h(p, {
		label: M("loading.payment_types"),
		labelKey: "loading.payment_types",
		testId: "cashier-payment-types-loading"
	});
}
export { g as t };
