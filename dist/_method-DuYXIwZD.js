/* CASHIER_CORE_CRYPTO_SELECT=0 */
import { t as e } from "./_method-CdxpC-Ml.js";
import { Et as t } from "./PaymentTypeSelectionNotice-BFmnZG6E.js";
import { t as n } from "./fileRoute-D0x2jL53.js";
import { Fn as r, Ln as i } from "./usePaymentSelection-Ds52vgSr.js";
import "./previewScope-rHyWauPo.js";
import { CashierMethods as a } from "./types/CashierConfig.js";
import "./purchase-BkVpFFS4.js";
import * as o from "react";
import "react/jsx-runtime";
// ../../node_modules/@tanstack/react-router/dist/esm/utils.js
var s = o.use, c = o.useLayoutEffect;
// ../../node_modules/@tanstack/react-router/dist/esm/lazyRouteComponent.js
function l(e, n) {
	let r, i, a, c = () => (r ||= (a = void 0, e().then((e) => {
		r = void 0, l.preload = void 0, i = e[n ?? "default"];
	}).catch((e) => {
		r = void 0, a = e;
	})), r), l = function(e) {
		if (a) {
			if (t(a) && typeof sessionStorage < "u") {
				let e = `tanstack_router_reload:${a.message}`;
				if (!sessionStorage.getItem(e)) throw sessionStorage.setItem(e, "1"), window.location.reload(), new Promise(() => {});
			}
			throw a;
		}
		if (!i) {
			if (s) s(c());
			else throw c();
		}
		return o.createElement(i, e);
	};
	return l.preload = c, l;
}
// src/routes/pts/$method.tsx
var u = () => import("./_method-xvQl2ijA.js"), d = () => import("./_method-DdJuNuVW.js"), f = async (e) => {
	let { merchantId: t, method: n, userId: o, sessionId: s, currency: c, fetchConfig: l, extraAttributes: u, debug: d, apiClient: f, queryClient: p } = e, m = {
		merchantId: t,
		method: n === a.PAYOUT ? a.PAYOUT : a.PAYIN,
		userId: o,
		sessionId: s,
		currency: c,
		fetchConfig: l,
		extraAttributes: u,
		debug: d
	};
	if (p.getQueryState(r(m))?.status === "error") return { paymentTypes: [] };
	try {
		let e = await i(p, m, f);
		return {
			paymentTypes: e.paymentTypes,
			sections: e.sections
		};
	} catch {
		return { paymentTypes: [] };
	}
}, p = n("/pts/$method")({
	loader: async ({ context: e }) => f(e),
	component: l(d, "component"),
	pendingComponent: e,
	errorComponent: l(u, "errorComponent")
});
export { l as n, c as r, p as t };
