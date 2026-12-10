/* CASHIER_CORE_CRYPTO_SELECT=0 */
import { I as e, L as t, Ot as n, Q as r, S as i, Tt as a, a as o, f as s, i as c, n as l, p as u, r as d } from "./usePaymentSelection-B2vRHDrX.js";
import { useContext as f, useEffect as p, useRef as m } from "react";
import { jsx as h } from "react/jsx-runtime";
// src/components/CashierEntry.tsx
function g() {
	let g = f(n), { setCashierState: _, method: v } = g, y = e(), { history: b } = t(), x = i(), { paymentTypesList: S, selectablePaymentTypesList: C, pendingWalletPaymentTypes: w, isLoading: T, isWalletReadinessPending: E, isError: D, hasPaymentTypesResponse: O } = o(), { getAvailableBonusesForPaymentType: k } = c(), { selectPaymentType: A } = l(), j = r("combo"), { translateKey: M } = a(), N = m(null);
	return p(() => {
		if (x || N.current === v) return;
		if (!g.uiComboView || !g.lockAmount) {
			y({
				to: s(g),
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
		let n = g.gotoPaymentType ? S : C, r = d({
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
	]), /* @__PURE__ */ h(u, {
		label: M("loading.payment_types"),
		labelKey: "loading.payment_types",
		testId: "cashier-payment-types-loading"
	});
}
export { g as t };
