/* CASHIER_CORE_CRYPTO_SELECT=0 */
import { P as e, ki as t } from "./useCopyToClipboard-DPzertaA.js";
import { i as n, l as r } from "./CircularProgress-BJWBFhh_.js";
import { jsx as i } from "react/jsx-runtime";
// ../cashier-ui/src/StatusHeaderView.tsx
var a = "h-12 w-12 @md:h-16 @md:w-16 group-data-[stuck=true]:h-6 group-data-[stuck=true]:w-6 @md:group-data-[stuck=true]:h-8 @md:group-data-[stuck=true]:w-8 inline-flex items-center justify-center", o = "h-full w-full text-inherit", s = "h-[70%] w-[70%] text-[var(--pc-resolved-theme-surface)]", c = "group-data-[stuck=true]:mt-0 group-data-[stuck=true]:mb-0 group-data-[stuck=true]:min-w-0";
function l() {
	return /* @__PURE__ */ i(e, { className: s });
}
function u({ title: e, titleAs: o, subtitle: s, renderHeader: l, theme: u, leading: d, className: f, subtitleClassName: p }) {
	let m = d ? /* @__PURE__ */ i("span", {
		"data-pc-ui": "",
		"data-theme": u,
		className: "inline-flex items-center justify-center",
		children: /* @__PURE__ */ i("span", {
			"data-pc-ui": "",
			className: a,
			children: d
		})
	}) : void 0, h = {
		className: t(r, "group-data-[stuck=true]:pt-[var(--pc-resolved-space-inset-compact,0.5rem)]", f),
		stuckLayout: "row",
		titleWrapperClassName: "min-w-0 group-data-[stuck=true]:flex-1 group-data-[stuck=true]:gap-0.5",
		leading: m,
		title: e,
		titleAs: o,
		titleClassName: "group-data-[stuck=true]:w-auto",
		subtitle: s,
		subtitleClassName: t(c, p)
	};
	return l ? l(h) : /* @__PURE__ */ i(n, {
		className: h.className,
		stuckLayout: h.stuckLayout,
		titleWrapperClassName: h.titleWrapperClassName,
		leading: h.leading,
		title: h.title,
		titleAs: h.titleAs,
		titleClassName: h.titleClassName,
		subtitle: h.subtitle,
		subtitleClassName: h.subtitleClassName
	});
}
export { l as n, u as r, o as t };
