/* CASHIER_CORE_CRYPTO_SELECT=0 */
import { t as e } from "./brandTheme-xDKNxOOM.js";
// ../ui/src/lib/cashierLivePreviewTheme.ts
var t = "pc-ui__cashier-live-preview", n = `.${t}`, r = (t, r = {}) => {
	let { variables: i, cssText: a } = e(t, {
		scopeSelector: r.scopeSelector ?? n,
		cssUrlText: r.cssUrlText,
		includeInlineInputOverrides: !0,
		scope: "cashier",
		neutralTextFallback: "reference"
	});
	return {
		variables: i,
		cssText: a
	};
};
export { r as n, t };
