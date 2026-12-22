/* CASHIER_CORE_CRYPTO_SELECT=0 */
import { t as e } from "./_method-DhdTTeRK.js";
import "react/jsx-runtime";
import * as t from "react";
import { vt as n } from "./PaymentTypeSelectionNotice-C6-K_DFZ.js";
import { t as r } from "./fileRoute-DHewQNB6.js";
import { In as i, Rn as a } from "./usePaymentSelection-Dye5Kkut.js";
import { CashierMethods as o } from "./types/CashierConfig.js";
import "./purchase-B-WxXpO3.js";
// ../../node_modules/@tanstack/react-router/dist/esm/utils.js
var s = t.use, c = t.useLayoutEffect;
// ../../node_modules/@tanstack/react-router/dist/esm/lazyRouteComponent.js
function l(e, r) {
	let i, a, o, c = () => i ||= (o = void 0, e().then((e) => {
		i = void 0, l.preload = void 0, a = e[r ?? "default"];
	}).catch((e) => {
		i = void 0, o = e;
	})), l = function(e) {
		if (o) {
			if (n(o) && typeof sessionStorage < "u") {
				let e = `tanstack_router_reload:${o.message}`;
				if (!sessionStorage.getItem(e)) throw sessionStorage.setItem(e, "1"), window.location.reload(), new Promise(() => {});
			}
			throw o;
		}
		if (!a) {
			if (s) s(c());
			else throw c();
		}
		return t.createElement(a, e);
	};
	return l.preload = c, l;
}
// src/routes/pts/$method.tsx
var u = () => import("./_method-DGx00sNr.js"), d = () => import("./_method-BN63lNvn.js"), f = async (e) => {
	let { merchantId: t, method: n, userId: r, sessionId: s, currency: c, fetchConfig: l, extraAttributes: u, debug: d, currencyFormatOptions: f, apiClient: p, queryClient: m } = e, h = {
		merchantId: t,
		method: n === o.PAYOUT ? o.PAYOUT : o.PAYIN,
		userId: r,
		sessionId: s,
		currency: c,
		fetchConfig: l,
		extraAttributes: u,
		debug: d,
		currencyFormatOptions: f
	};
	if (m.getQueryState(i(h))?.status === "error") return { paymentTypes: [] };
	try {
		let e = await a(m, h, p);
		return {
			paymentTypes: e.paymentTypes,
			sections: e.sections
		};
	} catch {
		return { paymentTypes: [] };
	}
}, p = r("/pts/$method")({
	loader: async ({ context: e }) => f(e),
	component: l(d, "component"),
	pendingComponent: e,
	errorComponent: l(u, "errorComponent")
});
export { l as n, c as r, p as t };
