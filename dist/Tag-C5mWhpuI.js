/* CASHIER_CORE_CRYPTO_SELECT=0 */
import { Gn as e, ji as t, ur as n } from "./icons-CUFfY5ub.js";
import { createElement as r } from "react";
import { jsx as i } from "react/jsx-runtime";
// ../ui-foundation/src/lib/icons/AlertCircleIcon.tsx
function a({ className: t, strokeWidth: r = e }) {
	return /* @__PURE__ */ i(n, {
		"data-pc-ui": "",
		size: 20,
		"aria-hidden": "true",
		focusable: "false",
		className: t,
		strokeWidth: r
	});
}
// ../ui-foundation/src/lib/Tag.tsx
function o({ as: e, children: n, className: i, theme: a, size: o = "md", style: c, ...l }) {
	let u = e ?? "span", d = u === "button", f = u === "code", p = s[o];
	return r(u, {
		...l,
		"data-pc-ui": "",
		...a ? { "data-theme": a } : {},
		style: c,
		className: t(f ? "inline-block max-w-full overflow-x-auto whitespace-nowrap break-normal [overflow-wrap:normal] align-middle" : "inline-flex items-center", "[background:var(--pc-resolved-theme-surface)] text-[var(--pc-resolved-theme-foreground)]", "pc-pseudo-mono gap-1 border border-transparent rounded-[var(--pc-radius-tag,var(--pc-radius-2xl))]", "[font-family:var(--pc-font-tag-family,inherit)]", d && [
			"max-w-full cursor-pointer gap-1 transition-colors duration-[var(--pc-motion-duration-control,100ms)] ease-[var(--pc-motion-ease-reveal)]",
			"hover:[background:var(--pc-resolved-context-hover,var(--pc-resolved-theme-muted-background))]",
			"focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--pc-resolved-context-focus,var(--pc-resolved-theme-foreground))]",
			"forced-colors:focus-visible:outline-solid forced-colors:focus-visible:outline-2 forced-colors:focus-visible:outline-offset-2 forced-colors:focus-visible:outline-[CanvasText]",
			"disabled:cursor-not-allowed disabled:opacity-60"
		], p, f ? "font-mono" : void 0, i)
	}, n);
}
var s = {
	xl: "min-h-7 px-3 py-1 font-medium text-sm leading-none",
	lg: "min-h-6 px-2.5 py-1 font-medium text-sm leading-none",
	md: "min-h-5 px-2 py-0.5 font-medium text-xs leading-none",
	sm: "min-h-5 px-2 py-0.5 font-medium text-xs leading-none",
	xs: "min-h-4 px-1.5 py-0.5 font-medium text-[11px] leading-none"
};
export { a as n, o as t };
