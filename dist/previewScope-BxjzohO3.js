/* CASHIER_CORE_CRYPTO_SELECT=0 */
import { Ai as e, Bi as t, F as n, Oi as r, Rn as i, i as a, j as o, ki as s, x as c } from "./useCopyToClipboard-BWwe7RKP.js";
import { a as l } from "./uiTheme-DR0kLFuk.js";
import { Children as u, Suspense as d, forwardRef as f, isValidElement as p, lazy as m, useCallback as h, useEffect as g, useId as _, useMemo as v, useRef as y, useState as b } from "react";
import { jsx as x, jsxs as S } from "react/jsx-runtime";
// ../../node_modules/@base-ui/react/use-render/useRender.mjs
function C(t) {
	return e(t.defaultTagName ?? "div", t, t);
}
// ../../node_modules/clsx/dist/clsx.mjs
function w(e) {
	var t, n, r = "";
	if (typeof e == "string" || typeof e == "number") r += e;
	else if (typeof e == "object") {
		if (Array.isArray(e)) {
			var i = e.length;
			for (t = 0; t < i; t++) e[t] && (n = w(e[t])) && (r && (r += " "), r += n);
		} else for (n in e) e[n] && (r && (r += " "), r += n);
	}
	return r;
}
// ../../node_modules/class-variance-authority/dist/index.mjs
var T = (e) => typeof e == "boolean" ? `${e}` : e === 0 ? "0" : e, E = function() {
	for (var e, t, n = 0, r = "", i = arguments.length; n < i; n++) (e = arguments[n]) && (t = w(e)) && (r && (r += " "), r += t);
	return r;
}, D = (e, t) => (n) => {
	if (t?.variants == null) return E(e, n?.class, n?.className);
	let { variants: r, defaultVariants: i } = t, a = Object.keys(r).map((e) => {
		let t = n?.[e], a = i?.[e];
		if (t === null) return null;
		let o = T(t) || T(a);
		return r[e][o];
	}), o = n && Object.entries(n).reduce((e, t) => {
		let [n, r] = t;
		return r === void 0 || (e[n] = r), e;
	}, {});
	return E(e, a, t?.compoundVariants?.reduce((e, t) => {
		let { class: n, className: r, ...a } = t;
		return Object.entries(a).every((e) => {
			let [t, n] = e;
			return Array.isArray(n) ? n.includes({
				...i,
				...o
			}[t]) : {
				...i,
				...o
			}[t] === n;
		}) ? [
			...e,
			n,
			r
		] : e;
	}, []), n?.class, n?.className);
}, O = D("[&:is(a[href],button:enabled):not([aria-disabled=true])]:cursor-pointer [a]:hover:bg-[var(--pc-resolved-theme-muted-background)] rounded-[var(--pc-radius-2xl)] border text-sm group/item flex w-full min-w-0 flex-wrap items-center transition-colors duration-100 outline-none focus-visible:border-[var(--pc-color-input-focus-ring)] focus-visible:ring-[3px] focus-visible:ring-[var(--pc-color-input-focus-ring)] [a]:transition-colors", {
	variants: {
		variant: {
			default: "border-transparent",
			outline: "border-[var(--pc-color-border)]",
			muted: "[--_pc-item-muted-fill:var(--pc-resolved-item-muted-background,color-mix(in_srgb,var(--pc-resolved-theme-muted-background)_50%,transparent))] bg-[var(--_pc-item-muted-fill)] border-transparent"
		},
		size: {
			default: "gap-3.5 px-4 py-3.5",
			sm: "gap-3.5 px-3.5 py-3",
			xs: "gap-2.5 px-3 py-2.5 in-data-[slot=dropdown-menu-content]:p-0"
		}
	},
	defaultVariants: {
		variant: "default",
		size: "default"
	}
});
function k({ className: e, variant: n = "default", size: r = "default", render: i, ...a }) {
	return C({
		defaultTagName: "div",
		render: i,
		props: t({
			"data-pc-ui": "",
			className: s(O({
				variant: n,
				size: r
			}), e)
		}, a),
		state: {
			slot: "item",
			variant: n,
			size: r
		}
	});
}
function A(e, n, { className: r, render: i, ...a }) {
	return C({
		defaultTagName: "div",
		render: i,
		props: t({
			"data-pc-ui": "",
			className: s(n, r)
		}, a),
		state: { slot: e }
	});
}
function j({ className: e, ...t }) {
	return /* @__PURE__ */ x("div", {
		"data-pc-ui": "",
		role: "list",
		"data-slot": "item-group",
		className: s("gap-4 has-data-[size=sm]:gap-2.5 has-data-[size=xs]:gap-2 group/item-group flex w-full flex-col", e),
		...t
	});
}
var M = D("gap-2 group-has-data-[slot=item-description]/item:translate-y-0.5 group-has-data-[slot=item-description]/item:self-start flex shrink-0 items-center justify-center [&_svg]:pointer-events-none", {
	variants: { variant: {
		default: "bg-transparent",
		icon: "[&_svg:not([class*=size-])]:size-4",
		image: "size-10 overflow-hidden rounded-[var(--pc-radius-xl)] group-data-[size=sm]/item:size-8 group-data-[size=xs]/item:size-6 group-data-[size=xs]/item:rounded-[var(--pc-radius-lg)] [&_img]:size-full [&_img]:object-cover"
	} },
	defaultVariants: { variant: "default" }
});
function N({ variant: e = "default", className: t, ...n }) {
	return A("item-media", M({ variant: e }), {
		"data-variant": e,
		className: t,
		...n
	});
}
function P(e) {
	return A("item-content", "gap-1 group-data-[size=xs]/item:gap-0.5 flex min-w-0 flex-1 flex-col [&+[data-slot=item-content]]:flex-none", e);
}
function F(e) {
	return A("item-title", "gap-2 text-sm leading-snug font-medium underline-offset-4 line-clamp-1 flex w-fit min-w-0 items-center", e);
}
function I(e) {
	return A("item-description", "text-[var(--pc-color-foreground-muted)] text-start text-sm line-clamp-2 font-normal [&>a]:underline [&>a]:underline-offset-4 [&>a:hover]:text-[var(--pc-color-brand)]", e);
}
function L(e) {
	return A("item-actions", "gap-2 flex items-center", e);
}
function R(e) {
	return A("item-header", "gap-2 flex basis-full items-center justify-between", e);
}
function z(e) {
	return A("item-footer", "gap-2 flex basis-full items-center justify-between", e);
}
// ../ui-foundation/src/lib/card-layout.tsx
var B = "[background:var(--pc-color-card,var(--pc-color-muted,var(--pc-color-workspace-panel-background,var(--pc-resolved-theme-muted-background,var(--pc-resolved-theme-surface)))))] [--pc-resolved-autofill-backing:var(--pc-color-card,var(--pc-color-muted,var(--pc-color-workspace-panel-background,var(--pc-resolved-theme-muted-background,var(--pc-resolved-theme-surface)))))]", V = {
	neutral: "[background:var(--pc-color-card,var(--pc-color-muted,var(--pc-color-workspace-panel-background,var(--pc-resolved-theme-muted-background,var(--pc-resolved-theme-supporting-background)))))] [--pc-resolved-autofill-backing:var(--pc-color-card,var(--pc-color-muted,var(--pc-color-workspace-panel-background,var(--pc-resolved-theme-muted-background,var(--pc-resolved-theme-supporting-background)))))]",
	neutralDarker: "[background:var(--pc-color-card,var(--pc-color-depth-2,var(--pc-resolved-theme-supporting-background)))] [--pc-resolved-autofill-backing:var(--pc-color-card,var(--pc-color-depth-2,var(--pc-resolved-theme-supporting-background)))]",
	neutralDarkest: "[background:var(--pc-color-card,var(--pc-color-depth-3,var(--pc-palette-inset-background)))] [--pc-resolved-autofill-backing:var(--pc-color-card,var(--pc-color-depth-3,var(--pc-palette-inset-background)))]",
	surface: "[background:var(--pc-color-card,var(--pc-resolved-theme-surface))] [--pc-resolved-autofill-backing:var(--pc-color-card,var(--pc-resolved-theme-surface))]",
	secondary: "[background:var(--pc-color-card,var(--pc-color-secondary,var(--pc-resolved-theme-secondary-background,var(--pc-resolved-theme-supporting-background))))] [--pc-resolved-autofill-backing:var(--pc-color-card,var(--pc-color-secondary,var(--pc-resolved-theme-secondary-background,var(--pc-resolved-theme-supporting-background))))]",
	primary: "[background:var(--pc-color-card,var(--pc-color-primary,var(--pc-resolved-theme-action-background)))] [--pc-resolved-autofill-backing:var(--pc-color-card,var(--pc-color-primary,var(--pc-resolved-theme-action-background)))]",
	secondaryInverted: "[background:var(--pc-color-card,var(--pc-resolved-theme-action-background))] [--pc-resolved-autofill-backing:var(--pc-color-card,var(--pc-resolved-theme-action-background))]",
	secondaryPrimary: "[background:var(--pc-color-card,var(--pc-resolved-theme-action-background))] [--pc-resolved-autofill-backing:var(--pc-color-card,var(--pc-resolved-theme-action-background))]"
}, ee = {
	neutral: "text-[var(--pc-color-card-foreground,var(--pc-resolved-theme-foreground))]",
	neutralDarker: "text-[var(--pc-color-card-foreground,var(--pc-resolved-theme-foreground))]",
	neutralDarkest: "text-[var(--pc-color-card-foreground,var(--pc-resolved-theme-foreground))]",
	surface: "text-[var(--pc-color-card-foreground,var(--pc-resolved-theme-foreground))]",
	secondary: "text-[var(--pc-color-card-foreground,var(--pc-color-secondary-foreground,var(--pc-resolved-theme-secondary-foreground,var(--pc-resolved-theme-supporting-foreground))))]",
	primary: "text-[var(--pc-color-card-foreground,var(--pc-color-primary-foreground,var(--pc-resolved-theme-action-foreground)))]",
	secondaryInverted: "text-[var(--pc-color-card-foreground,var(--pc-color-foreground-inverted))]",
	secondaryPrimary: "text-[var(--pc-color-card-foreground,var(--pc-color-brand))]"
}, H = {
	solid: r("outline outline-1 outline-[color:var(--pc-color-card-border,transparent)]", "shadow-[var(--pc-shadow-card,none)]"),
	ghost: "bg-transparent",
	outline: r("border border-[var(--pc-color-card-border,var(--pc-resolved-context-surface-border,var(--pc-color-border)))]", "[background:var(--pc-color-card,var(--pc-color-outline-surface,transparent))] [--pc-resolved-autofill-backing:var(--pc-color-card,var(--pc-color-outline-surface,transparent))]"),
	muted: "[background:var(--pc-color-card-background-muted,var(--pc-color-muted,var(--pc-resolved-theme-muted-background,var(--pc-color-surface-weakest))))] [--pc-resolved-autofill-backing:var(--pc-color-card-background-muted,var(--pc-color-muted,var(--pc-resolved-theme-muted-background,var(--pc-color-surface-weakest))))]"
}, U = {
	flush: "p-0",
	compact: "p-[var(--pc-space-card-padding,var(--pc-resolved-space-inset,0.75rem))]",
	default: "p-[var(--pc-space-card-padding,var(--pc-resolved-space-inset-spacious,1rem))]",
	md: "p-[var(--pc-space-card-padding,var(--pc-resolved-space-inset-spacious,1rem))]",
	lg: "p-[var(--pc-space-card-padding,var(--pc-resolved-space-inset-spacious,1rem))]"
}, te = r("focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--pc-color-card-focus-ring,var(--pc-resolved-theme-foreground))]", "forced-colors:focus-visible:outline-solid forced-colors:focus-visible:outline-2 forced-colors:focus-visible:outline-offset-2 forced-colors:focus-visible:outline-[CanvasText]", "hover:[background:var(--pc-color-card-background-hover,var(--pc-color-depth-4,var(--pc-resolved-context-hover,var(--pc-palette-divider))))]", "hover:[--pc-resolved-autofill-backing:var(--pc-color-card-background-hover,var(--pc-color-depth-4,var(--pc-resolved-context-hover,var(--pc-palette-divider))))]", "group-hover:[background:var(--pc-color-card-background-hover,var(--pc-color-depth-4,var(--pc-resolved-context-hover,var(--pc-palette-divider))))]", "group-hover:[--pc-resolved-autofill-backing:var(--pc-color-card-background-hover,var(--pc-color-depth-4,var(--pc-resolved-context-hover,var(--pc-palette-divider))))]", "group-focus-visible:[background:var(--pc-color-card-background-hover,var(--pc-color-depth-4,var(--pc-resolved-context-hover,var(--pc-palette-divider))))]", "group-focus-visible:[--pc-resolved-autofill-backing:var(--pc-color-card-background-hover,var(--pc-color-depth-4,var(--pc-resolved-context-hover,var(--pc-palette-divider))))]", "cursor-pointer"), ne = f(function({ children: e, variant: t, size: n = "default", appearance: i = "solid", interactive: a = !1, href: o, as: c = "div", target: u, rel: d, ariaLabel: f, ariaDescribedBy: p, ariaLabelledBy: m, overflow: h, layout: g = "slots", className: _, ...v }, y) {
	let b = g === "slots", S = h ?? (b || n === "flush" ? "hidden" : void 0), C = s("rounded-[var(--pc-radius-card,var(--pc-radius-3xl))]", "font-[family-name:var(--pc-font-card-family,inherit)] text-[length:var(--pc-font-card-size,0.875rem)] leading-[var(--pc-font-card-line-height,1.25rem)] tracking-[var(--pc-font-card-letter-spacing,normal)] font-[number:var(--pc-font-card-weight,400)]", l("card"), b ? [
		"pc-card group/card flex min-w-0 flex-col gap-(--pc-resolved-card-content-gap) py-(--pc-resolved-card-spacing)",
		"[--pc-resolved-card-spacing:var(--pc-space-card-padding,var(--pc-resolved-space-inset-spacious,1rem))] data-[size=sm]:[--pc-resolved-card-spacing:var(--pc-space-card-padding,var(--pc-resolved-space-inset,0.75rem))]",
		"[--pc-resolved-card-content-gap:var(--pc-space-card-padding,var(--pc-resolved-space-stack-gap-spacious,1.25rem))] data-[size=sm]:[--pc-resolved-card-content-gap:var(--pc-space-card-padding,var(--pc-resolved-space-stack-gap,0.75rem))]"
	] : r("block transition-colors duration-[var(--pc-motion-duration-control,100ms)] focus-visible:transition-none ease-[var(--pc-motion-ease-reveal)] motion-reduce:transition-none", U[n === "sm" ? "compact" : n]), ee[t ?? "surface"], i === "solid" && (t ? V[t] : B), H[i], S === "hidden" && "overflow-hidden", S === "visible" && "overflow-visible", (a || !!o) && te, _), w = {
		"data-pc-ui": "",
		...b && {
			"data-slot": "card",
			"data-size": n
		},
		"data-pc-appearance": b ? void 0 : i,
		"aria-label": f,
		"aria-describedby": p,
		"aria-labelledby": m,
		className: C,
		...v
	};
	return o ? /* @__PURE__ */ x("a", {
		"data-pc-ui": "",
		...w,
		href: o,
		target: u,
		rel: d,
		children: e
	}) : /* @__PURE__ */ x(c, {
		...w,
		ref: y,
		children: e
	});
});
function re({ className: e, ...t }) {
	return /* @__PURE__ */ x("div", {
		"data-pc-ui": "",
		"data-slot": "card-header",
		className: s("group/card-header @container/card-header grid auto-rows-min items-start gap-[var(--pc-resolved-space-stack-gap-compact,0.5rem)] rounded-t-[var(--pc-radius-card)] px-(--pc-resolved-card-spacing) [.border-b]:pb-(--pc-resolved-card-spacing) has-data-[slot=card-action]:grid-cols-[1fr_auto] has-data-[slot=card-description]:grid-rows-[auto_auto]", e),
		...t
	});
}
function W({ as: e = "h2", className: t, children: n, ...r }) {
	return /* @__PURE__ */ x(e, {
		"data-slot": "card-title",
		"data-pc-heading": "section",
		className: s("min-w-0 [overflow-wrap:anywhere]", t),
		...r,
		children: n
	});
}
function ie({ className: e, ...t }) {
	return /* @__PURE__ */ x("p", {
		"data-pc-ui": "",
		"data-slot": "card-description",
		"data-pc-heading": "description",
		className: e,
		...t
	});
}
function ae({ className: e, ...t }) {
	return /* @__PURE__ */ x("div", {
		"data-pc-ui": "",
		"data-slot": "card-action",
		className: s("col-start-2 row-span-2 row-start-1 self-start justify-self-end", e),
		...t
	});
}
function oe({ className: e, ...t }) {
	return /* @__PURE__ */ x("div", {
		"data-pc-ui": "",
		"data-slot": "card-content",
		className: s("min-w-0 px-(--pc-resolved-card-spacing)", e),
		...t
	});
}
function se({ className: e, ...t }) {
	return /* @__PURE__ */ x("div", {
		"data-pc-ui": "",
		"data-slot": "card-footer",
		className: s("flex items-center rounded-b-[var(--pc-radius-card)] px-(--pc-resolved-card-spacing) [.border-t]:pt-(--pc-resolved-card-spacing)", e),
		...t
	});
}
// ../ui-foundation/src/lib/Card.tsx
function ce({ variant: e = "neutral", ...t }) {
	return /* @__PURE__ */ x(ne, {
		...t,
		variant: e,
		layout: "surface"
	});
}
// ../ui-foundation/src/lib/Panel.tsx
var G = {
	xl: {
		gapDefaultClassName: "[--pc-internal-panel-gap-default:var(--pc-resolved-space-stack-gap-spacious,1.25rem)]",
		paddingDefaultClassName: "[--pc-internal-panel-padding-default:var(--pc-resolved-space-inset-spacious,1rem)]",
		compactPaddingDefaultClassName: "[--pc-internal-panel-padding-default:var(--pc-resolved-space-inset,0.75rem)]",
		extraInsetClassName: "[--pc-panel-extra-inset:var(--pc-space-panel-padding,var(--pc-resolved-space-inset-spacious,1rem))]",
		roundingClassName: "rounded-[var(--pc-radius-panel,var(--pc-radius-3xl))]",
		fontClassName: "text-[length:var(--pc-font-panel-size,1rem)]"
	},
	lg: {
		gapDefaultClassName: "[--pc-internal-panel-gap-default:var(--pc-resolved-space-stack-gap-spacious,1.25rem)]",
		paddingDefaultClassName: "[--pc-internal-panel-padding-default:var(--pc-resolved-space-inset-spacious,1rem)]",
		compactPaddingDefaultClassName: "[--pc-internal-panel-padding-default:var(--pc-resolved-space-inset,0.75rem)]",
		extraInsetClassName: "[--pc-panel-extra-inset:var(--pc-space-panel-padding,var(--pc-resolved-space-inset-spacious,1rem))]",
		roundingClassName: "rounded-[var(--pc-radius-panel,var(--pc-radius-3xl))]",
		fontClassName: "text-[length:var(--pc-font-panel-size,0.875rem)]"
	},
	md: {
		gapDefaultClassName: "[--pc-internal-panel-gap-default:var(--pc-resolved-space-stack-gap-spacious,1.25rem)]",
		paddingDefaultClassName: "[--pc-internal-panel-padding-default:var(--pc-resolved-space-inset-spacious,1rem)]",
		compactPaddingDefaultClassName: "[--pc-internal-panel-padding-default:var(--pc-resolved-space-inset,0.75rem)]",
		extraInsetClassName: "[--pc-panel-extra-inset:var(--pc-space-panel-padding,var(--pc-resolved-space-inset-spacious,1rem))]",
		roundingClassName: "rounded-[var(--pc-radius-panel,var(--pc-radius-3xl))]",
		fontClassName: "text-[length:var(--pc-font-panel-size,0.875rem)]"
	},
	sm: {
		gapDefaultClassName: "[--pc-internal-panel-gap-default:var(--pc-resolved-space-stack-gap,0.75rem)]",
		paddingDefaultClassName: "[--pc-internal-panel-padding-default:var(--pc-resolved-space-inset-spacious,1rem)]",
		compactPaddingDefaultClassName: "[--pc-internal-panel-padding-default:var(--pc-resolved-space-inset,0.75rem)]",
		extraInsetClassName: "[--pc-panel-extra-inset:var(--pc-space-panel-padding,var(--pc-resolved-space-inset-spacious,1rem))]",
		roundingClassName: "rounded-[var(--pc-radius-panel,var(--pc-radius-3xl))]",
		fontClassName: "text-[length:var(--pc-font-panel-size,0.875rem)]"
	},
	xs: {
		gapDefaultClassName: "[--pc-internal-panel-gap-default:var(--pc-resolved-space-stack-gap-compact,0.5rem)]",
		paddingDefaultClassName: "[--pc-internal-panel-padding-default:var(--pc-resolved-space-inset,0.75rem)]",
		compactPaddingDefaultClassName: "[--pc-internal-panel-padding-default:var(--pc-resolved-space-inset-compact,0.5rem)]",
		extraInsetClassName: "[--pc-panel-extra-inset:var(--pc-space-panel-padding,var(--pc-resolved-space-inset,0.75rem))]",
		roundingClassName: "rounded-[var(--pc-radius-panel,var(--pc-radius-3xl))]",
		fontClassName: "text-[length:var(--pc-font-panel-size,0.75rem)]"
	}
}, le = (e) => G[e].fontClassName, K = {
	solid: r("border border-[var(--pc-color-panel-border,var(--pc-resolved-context-surface-border,var(--pc-color-border)))]", "[--pc-resolved-panel-surface:initial] data-[theme=neutral]:[--pc-resolved-panel-surface:var(--pc-color-card,var(--pc-color-muted,var(--pc-resolved-theme-muted-background,var(--pc-resolved-theme-surface))))] [background:var(--pc-color-panel-background,var(--pc-resolved-panel-surface,var(--pc-resolved-theme-surface)))] [--pc-resolved-autofill-backing:var(--pc-color-panel-background,var(--pc-resolved-panel-surface,var(--pc-resolved-theme-surface)))]", "text-[var(--pc-color-panel-foreground,var(--pc-resolved-theme-foreground))] data-[theme=neutral]:text-[var(--pc-color-panel-foreground,var(--pc-color-card-foreground,var(--pc-resolved-theme-foreground)))]"),
	ghost: r("border border-[var(--pc-color-panel-border,var(--pc-color-transparent,var(--pc-internal-cashier-transparent-fallback)))]", "bg-transparent", "text-[var(--pc-color-panel-foreground,var(--pc-resolved-theme-foreground))]"),
	outline: r("border border-[var(--pc-color-panel-border,var(--pc-resolved-context-surface-border,var(--pc-color-border)))]", "[background:var(--pc-color-panel-background,var(--pc-color-outline-surface,transparent))] [--pc-resolved-autofill-backing:var(--pc-color-panel-background,var(--pc-color-outline-surface,transparent))]", "text-[var(--pc-color-panel-foreground,var(--pc-resolved-theme-foreground))]"),
	muted: r("border border-[var(--pc-color-panel-border,var(--pc-color-transparent,var(--pc-internal-cashier-transparent-fallback)))]", "[background:var(--pc-color-panel-background-muted,var(--pc-internal-panel-muted-fill,var(--pc-resolved-context-muted-surface,var(--pc-color-muted,var(--pc-resolved-theme-muted-background,var(--pc-color-surface-weakest))))))]", "[--pc-resolved-autofill-backing:var(--pc-color-panel-background-muted,var(--pc-internal-panel-muted-fill,var(--pc-resolved-context-muted-surface,var(--pc-color-muted,var(--pc-resolved-theme-muted-background,var(--pc-color-surface-weakest))))))]", "text-[var(--pc-color-panel-foreground,var(--pc-resolved-theme-foreground))]")
}, q = "calc(var(--pc-panel-edge-inset, 0px) + var(--pc-panel-extra-inset, 0px))", ue = (e) => {
	if (!e) return null;
	let t = {
		blockStart: !1,
		blockEnd: !1,
		inlineStart: !1,
		inlineEnd: !1
	};
	return (Array.isArray(e) ? e : [e]).forEach((e) => {
		(e === "all" || e === "block" || e === "block-start") && (t.blockStart = !0), (e === "all" || e === "block" || e === "block-end") && (t.blockEnd = !0), (e === "all" || e === "inline" || e === "inline-start") && (t.inlineStart = !0), (e === "all" || e === "inline" || e === "inline-end") && (t.inlineEnd = !0);
	}), {
		...t.blockStart ? { paddingBlockStart: q } : {},
		...t.blockEnd ? { paddingBlockEnd: q } : {},
		...t.inlineStart ? { paddingInlineStart: q } : {},
		...t.inlineEnd ? { paddingInlineEnd: q } : {}
	};
};
function J({ children: e, size: t = "md", spacing: n = "default", inset: i, insetSize: a, fill: o = !1, fillMode: u = "full", grow: d = !1, scroll: f = !1, rounded: p = !1, variant: m, appearance: h = "solid", chrome: g = !0, dataTheme: _, inheritTheme: v = !1, as: y = "section", id: b, role: S, ariaLabel: C, ariaDescribedBy: w, ariaLabelledBy: T, className: E, style: D, ...O }) {
	let k;
	k = v ? void 0 : _ === void 0 ? c(m) ?? "neutral" : _ ?? void 0;
	let A = G[t], j = ue(i), M = j ? {
		...j,
		...D
	} : D, N = n === "flush" ? r("gap-0 p-0", "[--pc-panel-edge-inset:0px]", "[--pc-panel-edge-offset:0px]") : r(A.gapDefaultClassName, n === "compact" ? A.compactPaddingDefaultClassName : A.paddingDefaultClassName, "gap-[var(--pc-space-panel-gap,var(--pc-internal-panel-gap-default))]", "[--pc-resolved-panel-padding:var(--pc-space-panel-padding,var(--pc-internal-panel-padding-default))]", "p-(--pc-resolved-panel-padding)", "[--pc-panel-edge-inset:var(--pc-resolved-panel-padding)]", "[--pc-panel-edge-offset:calc(-1*var(--pc-resolved-panel-padding))]"), P = (() => {
		if (o) return u === "max" ? r("max-h-full w-full min-h-0 min-w-0", d && "flex-1", !f && "overflow-hidden") : r("h-full w-full min-h-0 min-w-0", d && "flex-1");
	})(), F = f ? "overflow-y-auto scroll-fade-y [scrollbar-gutter:stable]" : void 0, I = p ? "rounded-[var(--pc-radius-workspace-main,var(--pc-radius-3xl))]" : A.roundingClassName, L = s("flex flex-col", l("panel"), N, i && G[a ?? t].extraInsetClassName, P, F, g ? I : "rounded-none", A.fontClassName, "font-[family-name:var(--pc-font-panel-family,inherit)] leading-[var(--pc-font-panel-line-height,1.25rem)] tracking-[var(--pc-font-panel-letter-spacing,normal)] font-[number:var(--pc-font-panel-weight,400)]", g && K[h], E);
	return x(y === "article" ? "article" : y === "div" ? "div" : "section", {
		"data-pc-ui": "",
		"data-theme": k,
		"data-pc-appearance": h,
		className: L,
		id: b,
		role: S,
		style: M,
		"aria-label": C,
		"aria-describedby": w,
		"aria-labelledby": T,
		...O,
		children: e
	});
}
function de({ children: e, fill: t = !1, className: n, dataPcPart: i, ...a }) {
	let o = a["data-pc-part"];
	return /* @__PURE__ */ x("div", {
		"data-pc-ui": "",
		...a,
		"data-pc-part": i ?? o,
		className: r("w-full min-w-0", t && "flex flex-1 min-h-0 flex-col", n),
		children: e
	});
}
// ../ui-foundation/src/lib/useLogoTone.ts
var Y = /* @__PURE__ */ new WeakMap(), X = (e, t, n) => {
	let r = Y.get(e);
	if (!r) {
		let n = /* @__PURE__ */ new Set(), i = (e) => e instanceof t.Element && e.matches("style,link[rel=\"stylesheet\"]"), a = (e) => i(e) || e instanceof t.Element && !!e.querySelector("style,link[rel=\"stylesheet\"]"), o = new t.MutationObserver((e) => {
			if (e.some((e) => i(e.target) || e.target.parentElement?.matches("style") || Array.from(e.addedNodes).some(a) || Array.from(e.removedNodes).some(a))) for (let e of n) e();
		});
		o.observe(e, {
			childList: !0,
			characterData: !0,
			subtree: !0,
			attributes: !0,
			attributeFilter: [
				"media",
				"href",
				"disabled"
			]
		}), r = {
			callbacks: n,
			observer: o
		}, Y.set(e, r);
	}
	let { callbacks: i, observer: a } = r;
	return i.add(n), () => {
		i.delete(n), i.size > 0 || (a.disconnect(), Y.delete(e));
	};
};
function Z(e, t, n, r, { preferRenderedSurface: a = !1 } = {}) {
	let s = y(null), [c, l] = b(null);
	return i(() => {
		let r = e?.ownerDocument.defaultView;
		if (!e || !r || t) return;
		let i = e.ownerDocument, c = null, u = !1, d = () => {
			if (u) return;
			let t = o(e, {
				tokenName: n,
				preferRenderedSurface: a
			});
			s.current = e, l((n) => n?.host === e && n.tone === t ? n : {
				host: e,
				tone: t
			});
		}, f = () => {
			u || c !== null || (c = r.requestAnimationFrame(() => {
				c = null, d();
			}));
		}, p = () => {
			let t = new r.MutationObserver(f), n = [];
			for (let r = e; r; r = r.parentElement) n.push(r), t.observe(r, { attributes: !0 }), r.addEventListener("pc-cashier-theme-refresh", f);
			let a = X(i.head, r, f), o = e.closest("[data-pc-colour-mode],.pc-cashier__root") ?? n.filter((e) => e.hasAttribute("data-pc-ui")).pop(), s = o && X(o, r, f), c = (e) => {
				e.target instanceof r.HTMLLinkElement && e.target.rel === "stylesheet" && f();
			}, l = typeof r.ResizeObserver == "function" ? new r.ResizeObserver(f) : null;
			for (let e of n) l?.observe(e);
			let u = typeof r.matchMedia == "function" ? r.matchMedia("(prefers-color-scheme: dark)") : null;
			return u?.addEventListener("change", f), r.addEventListener("resize", f), i.addEventListener("load", c, !0), d(), () => {
				t.disconnect(), a(), s?.(), l?.disconnect(), u?.removeEventListener("change", f), r.removeEventListener("resize", f), i.removeEventListener("load", c, !0);
				for (let e of n) e.removeEventListener("pc-cashier-theme-refresh", f);
			};
		}, m;
		return a && s.current !== e && e.closest(".pc-ui__drawer") ? c = r.requestAnimationFrame(() => {
			c = r.requestAnimationFrame(() => {
				c = null, u || (m = p());
			});
		}) : m = p(), () => {
			u = !0, c !== null && r.cancelAnimationFrame(c), m?.();
		};
	}, [
		e,
		t,
		a,
		r,
		n
	]), t || (c && c.host === e ? c.tone : null);
}
// ../ui-foundation/src/lib/useElementOverflow.ts
var et = ({ axis: e, element: t }) => {
	let n = Math.ceil(t.scrollWidth) > Math.ceil(t.clientWidth), r = Math.ceil(t.scrollHeight) > Math.ceil(t.clientHeight);
	switch (e) {
		case "horizontal": return n;
		case "vertical": return r;
		default: return n || r;
	}
};
function tt({ enabled: e = !0, axis: t = "both" } = {}) {
	let [n, r] = b(null), i = y(null), [a, o] = b(!1), s = y(!1), c = h((n = i.current) => {
		let r = e && n ? et({
			axis: t,
			element: n
		}) : !1;
		return s.current !== r && (s.current = r, o(r)), r;
	}, [t, e]), l = h((e) => {
		i.current = e, r(e), c(e);
	}, [c]);
	return g(() => {
		if (!e || !n || typeof window > "u") return;
		let t = () => {
			c(n);
		};
		return window.addEventListener("resize", t), () => {
			window.removeEventListener("resize", t);
		};
	}, [
		n,
		e,
		c
	]), g(() => {
		if (!e || !n || typeof ResizeObserver != "function") return;
		let t = new ResizeObserver(() => {
			c(n);
		});
		return t.observe(n), () => {
			t.disconnect();
		};
	}, [
		n,
		e,
		c
	]), {
		element: n,
		isOverflowed: a,
		registerElement: l,
		syncOverflow: c
	};
}
// ../ui-foundation/src/lib/Toolbar.tsx
var nt = {
	xl: {
		gap: "gap-4",
		columnGap: "gap-1.5",
		headlineRowGap: "gap-3",
		inlineActionsOffset: "ml-1",
		leadingVisualGap: "gap-4",
		leadingVisualClassName: "self-center h-16 w-16",
		actionsGap: "gap-2",
		secondaryActionsGap: "gap-2",
		headlineClassName: "text-[length:var(--pc-font-toolbar-heading-size,1.875rem)] [font-family:var(--pc-font-toolbar-family,inherit)] [font-weight:var(--pc-font-toolbar-heading-weight,500)] leading-[var(--pc-font-toolbar-heading-line-height,1.4)] tracking-[var(--pc-font-toolbar-heading-letter-spacing,-0.02em)] text-[var(--pc-color-toolbar-foreground,var(--pc-resolved-theme-foreground))]",
		subheaderClassName: "text-base leading-tight text-[var(--pc-color-toolbar-muted-foreground,var(--pc-color-foreground-muted))]",
		padding: {
			top: "pt-4",
			right: "pr-6",
			bottom: "pb-4",
			left: "pl-6"
		}
	},
	lg: {
		gap: "gap-3",
		columnGap: "gap-1",
		headlineRowGap: "gap-2",
		inlineActionsOffset: "ml-1",
		leadingVisualGap: "gap-3",
		leadingVisualClassName: "self-center h-14 w-14",
		actionsGap: "gap-2",
		secondaryActionsGap: "gap-2",
		headlineClassName: "text-[length:var(--pc-font-toolbar-heading-size,1.5rem)] [font-family:var(--pc-font-toolbar-family,inherit)] [font-weight:var(--pc-font-toolbar-heading-weight,500)] leading-[var(--pc-font-toolbar-heading-line-height,1.4)] tracking-[var(--pc-font-toolbar-heading-letter-spacing,-0.02em)] text-[var(--pc-color-toolbar-foreground,var(--pc-resolved-theme-foreground))]",
		subheaderClassName: "text-sm leading-tight text-[var(--pc-color-toolbar-muted-foreground,var(--pc-color-foreground-muted))]",
		padding: {
			top: "pt-3",
			right: "pr-4",
			bottom: "pb-3",
			left: "pl-4"
		}
	},
	md: {
		gap: "gap-2",
		columnGap: "gap-0.5",
		headlineRowGap: "gap-2",
		inlineActionsOffset: "ml-1",
		leadingVisualGap: "gap-3",
		leadingVisualClassName: "self-center h-12 w-12",
		actionsGap: "gap-2",
		secondaryActionsGap: "gap-2",
		headlineClassName: "text-[length:var(--pc-font-toolbar-heading-size,1rem)] [font-family:var(--pc-font-toolbar-family,inherit)] [font-weight:var(--pc-font-toolbar-heading-weight,500)] leading-[var(--pc-font-toolbar-heading-line-height,1.4)] tracking-[var(--pc-font-toolbar-heading-letter-spacing,-0.02em)] text-[var(--pc-color-toolbar-foreground,var(--pc-resolved-theme-foreground))]",
		subheaderClassName: "text-sm leading-tight text-[var(--pc-color-toolbar-muted-foreground,var(--pc-color-foreground-muted))]",
		padding: {
			top: "pt-3",
			right: "pr-4",
			bottom: "pb-3",
			left: "pl-4"
		}
	},
	sm: {
		gap: "gap-2",
		columnGap: "gap-[0.1875rem]",
		headlineRowGap: "gap-1.5",
		inlineActionsOffset: "ml-1",
		leadingVisualGap: "gap-3",
		leadingVisualClassName: "self-center h-10 w-10",
		actionsGap: "gap-1.5",
		secondaryActionsGap: "gap-1.5",
		headlineClassName: "text-[length:var(--pc-font-toolbar-heading-size,0.875rem)] [font-family:var(--pc-font-toolbar-family,inherit)] [font-weight:var(--pc-font-toolbar-heading-weight,500)] leading-[var(--pc-font-toolbar-heading-line-height,1.4)] tracking-[var(--pc-font-toolbar-heading-letter-spacing,-0.02em)] text-[var(--pc-color-toolbar-foreground,var(--pc-resolved-theme-foreground))]",
		subheaderClassName: "text-sm leading-tight text-[var(--pc-color-toolbar-muted-foreground,var(--pc-color-foreground-muted))]",
		padding: {
			top: "pt-2.5",
			right: "pr-2.5",
			bottom: "pb-2.5",
			left: "pl-2.5"
		}
	},
	xs: {
		gap: "gap-1.5",
		columnGap: "gap-0",
		headlineRowGap: "gap-1",
		inlineActionsOffset: "ml-1",
		leadingVisualGap: "gap-3",
		leadingVisualClassName: "self-center h-9 w-9",
		actionsGap: "gap-1",
		secondaryActionsGap: "gap-1",
		headlineClassName: "text-[length:var(--pc-font-toolbar-heading-size,0.875rem)] [font-family:var(--pc-font-toolbar-family,inherit)] [font-weight:var(--pc-font-toolbar-heading-weight,500)] leading-[var(--pc-font-toolbar-heading-line-height,1.4)] tracking-[var(--pc-font-toolbar-heading-letter-spacing,-0.02em)] text-[var(--pc-color-toolbar-foreground,var(--pc-resolved-theme-foreground))]",
		subheaderClassName: "text-xs leading-tight text-[var(--pc-color-toolbar-muted-foreground,var(--pc-color-foreground-muted))]",
		padding: {
			top: "pt-2",
			right: "pr-2.5",
			bottom: "pb-2",
			left: "pl-2.5"
		}
	}
}, rt = {
	solid: "bg-[var(--pc-color-toolbar-background,var(--pc-resolved-theme-surface))] text-[var(--pc-color-toolbar-foreground,var(--pc-resolved-theme-foreground))]",
	ghost: "bg-transparent text-[var(--pc-color-toolbar-foreground,var(--pc-resolved-theme-foreground))]",
	outline: r("border border-[var(--pc-color-toolbar-border,var(--pc-color-border))]", "bg-[var(--pc-color-toolbar-background,var(--pc-color-outline-surface,transparent))]", "text-[var(--pc-color-toolbar-foreground,var(--pc-resolved-theme-foreground))]"),
	muted: "bg-[var(--pc-color-toolbar-background-muted,var(--pc-color-surface-weakest))] text-[var(--pc-color-toolbar-foreground,var(--pc-resolved-theme-foreground))]"
}, it = "border-b border-[var(--pc-color-toolbar-border,var(--pc-color-border))]", Q = {
	n: { top: !0 },
	ne: {
		top: !0,
		right: !0
	},
	e: { right: !0 },
	se: {
		right: !0,
		bottom: !0
	},
	s: { bottom: !0 },
	sw: {
		bottom: !0,
		left: !0
	},
	w: { left: !0 },
	nw: {
		top: !0,
		left: !0
	},
	c: {}
}, at = {
	top: !1,
	right: !1,
	bottom: !1,
	left: !1
}, ot = (e) => Array.isArray(e), st = (e) => e === !0 ? {
	top: !0,
	right: !0,
	bottom: !0,
	left: !0
} : !ot(e) || e.length === 0 ? at : e.reduce((e, t) => {
	let n = Q[t];
	return {
		top: e.top || !!n.top,
		right: e.right || !!n.right,
		bottom: e.bottom || !!n.bottom,
		left: e.left || !!n.left
	};
}, at), ct = (e, t) => {
	let n = st(t);
	return r(n.top ? "pt-0" : e.padding.top, n.right ? "pr-0" : e.padding.right, n.bottom ? "pb-0" : e.padding.bottom, n.left ? "pl-0" : e.padding.left);
}, lt = (e) => {
	let t = 0, n = (e) => {
		let r = u.toArray(e);
		return r.length !== 0 && r.every((e) => {
			if (typeof e == "boolean") return !0;
			if (typeof e == "string" || typeof e == "number") return String(e).trim().length === 0;
			if (!p(e)) return !1;
			let r = e.props;
			return r.iconOnly === !0 || r["data-icon-only"] === !0 || r["data-icon-only"] === "true" ? (t += 1, !0) : "children" in r && n(r.children);
		});
	};
	return n(e) && t > 0 ? t : null;
};
function ut({ className: e, container: t = !0, leadingClassName: i, leadingVisual: a, leadingVisualClassName: o, leadingContentClassName: u, headline: d, headlineId: f, headlineClassName: p, headlineRowClassName: m, subheader: g, subheaderId: _, subheaderClassName: y, startActions: b, actions: C, actionsClassName: w, secondaryActions: T, secondaryActionsClassName: E, secondaryActionsPlacement: D = "default", inlineActionsClassName: O, size: k = "lg", variant: A = "default", appearance: j = "ghost", flush: M = !1, divider: N = !1, as: P = "header", actionsAlign: F = "centre", actionsLayout: I = "adaptive", wrapActions: L = !1, headlineTooltip: R }) {
	let z = nt[k], B = c(A), V = R?.showWhenOverflowed === !0, { isOverflowed: ee, registerElement: H, syncOverflow: U } = tt({
		enabled: V,
		axis: "horizontal"
	}), te = h((e) => {
		U(e.currentTarget);
	}, [U]), ne = h((e) => {
		U(e.currentTarget);
	}, [U]), re = h((e) => {
		U(e.currentTarget);
	}, [U]), W = v(() => {
		if (!d) return null;
		let e = s(z.headlineClassName, "inline-block max-w-full align-top", V && "truncate", p);
		return /* @__PURE__ */ x("h2", {
			"data-pc-ui": "",
			id: f,
			ref: H,
			className: e,
			onMouseEnter: te,
			onMouseMove: ne,
			onFocus: re,
			children: d
		});
	}, [
		re,
		te,
		ne,
		d,
		p,
		f,
		H,
		V,
		z.headlineClassName
	]), ie = v(() => {
		if (g == null) return null;
		let e = s(z.subheaderClassName, y);
		return x(typeof g == "string" || typeof g == "number" ? "p" : "div", {
			"data-pc-ui": "",
			id: _,
			className: e,
			children: g
		});
	}, [
		z.subheaderClassName,
		g,
		y,
		_
	]), ae = R?.label ?? (typeof d == "string" || typeof d == "number" ? String(d) : void 0), oe = !!(R && W), se = !ae || V && !ee, ce = oe && W ? /* @__PURE__ */ x(n, {
		label: ae,
		placement: R?.placement,
		positionMode: R?.positionMode,
		offset: R?.offset,
		disabled: se,
		children: W
	}) : W, G = !!W, le = !!ie, K = !!a, q = !!b, ue = lt(C), J = k === "xs" && G && ue !== null && ue > 1, de = G || q, Y = !!T, X = Y && D === "top", Z = !!C, et = de || le || Y && !X, Q = K || et, at;
	Q && (at = F === "centre" ? "self-center" : "self-start");
	let ot = Y ? /* @__PURE__ */ x("div", {
		"data-pc-ui": "",
		"data-slot": "toolbar-secondary-actions",
		className: s("flex min-w-0 flex-wrap items-center", z.secondaryActionsGap, E),
		children: T
	}) : null, st = Q ? /* @__PURE__ */ S("div", {
		"data-pc-ui": "",
		"data-slot": "toolbar-leading",
		className: s("min-w-0 flex", Z && I === "adaptive" && !J && "flex-1 basis-32", K ? "items-stretch" : "flex-col", K ? z.leadingVisualGap : z.columnGap, i),
		children: [K ? /* @__PURE__ */ x("div", {
			"data-pc-ui": "",
			"data-slot": "toolbar-leading-visual",
			className: s("flex shrink-0 items-center justify-center overflow-hidden rounded-[var(--pc-radius-lg)]", "text-[var(--pc-color-toolbar-foreground,var(--pc-resolved-theme-foreground))]", "[&_img]:h-full [&_img]:w-full [&_img]:object-contain", "[&_svg]:h-full [&_svg]:w-full", z.leadingVisualClassName, o),
			children: a
		}) : null, et ? /* @__PURE__ */ S("div", {
			"data-pc-ui": "",
			"data-slot": "toolbar-leading-content",
			className: s("min-w-0 flex flex-1 flex-col", K && "justify-center", z.columnGap, u),
			children: [
				de ? /* @__PURE__ */ S("div", {
					"data-pc-ui": "",
					"data-slot": "toolbar-headline-row",
					className: s("flex min-w-0 items-center", "flex-wrap", z.headlineRowGap, m),
					children: [G ? /* @__PURE__ */ x("div", {
						"data-pc-ui": "",
						"data-slot": "toolbar-headline-content",
						className: r("max-w-full min-w-0", !q && !J && "flex-1"),
						children: ce
					}) : null, b]
				}) : null,
				le ? /* @__PURE__ */ x("div", {
					"data-pc-ui": "",
					"data-slot": "toolbar-subheader",
					className: "min-w-0",
					children: ie
				}) : null,
				Y && !X ? ot : null
			]
		}) : null]
	}) : null, ut = Z ? /* @__PURE__ */ x("div", {
		"data-pc-ui": "",
		"data-slot": J ? "toolbar-inline-actions" : "toolbar-actions",
		className: s("flex min-w-0 max-w-full flex-wrap items-center justify-self-end overflow-visible", I === "adaptive" && !J && "ms-auto", L && "ms-0 justify-self-start @lg:justify-self-end", z.actionsGap, at, J && z.inlineActionsOffset, J && "justify-self-start", w, J && O),
		children: C
	}) : null, dt = Q ? "contents" : "flex justify-end";
	if (Q && Z) {
		let e = "grid grid-cols-[minmax(0,1fr)_fit-content(100%)] gap-2";
		L ? e = "grid grid-cols-1 @lg:grid-cols-[minmax(0,1fr)_fit-content(100%)] gap-2" : J ? e = "grid grid-cols-[auto_minmax(0,1fr)] gap-2" : I === "adaptive" && (e = "flex flex-wrap gap-x-4 gap-y-3"), dt = r(e, F === "centre" ? "items-center" : "items-start");
	}
	let en = /* @__PURE__ */ S("div", {
		"data-pc-ui": "",
		"data-slot": "toolbar-layout",
		className: dt,
		children: [st, ut]
	});
	return /* @__PURE__ */ S(P, {
		"data-pc-ui": "",
		"data-slot": "toolbar",
		"data-theme": B,
		className: s((t || L) && "@container", "min-w-0", "flex flex-col", l("toolbar"), "text-[var(--pc-color-toolbar-foreground,var(--pc-resolved-theme-foreground))]", rt[j], z.gap, ct(z, M), N && it, e),
		children: [X ? ot : null, en]
	});
}
// ../ui-foundation/src/lib/RandomShape.tsx
var dt = [
	{
		render: ({ fill: e }) => /* @__PURE__ */ x("circle", {
			"data-pc-ui": "",
			cx: "50",
			cy: "50",
			r: "32",
			fill: e
		}),
		minCoordinate: 18,
		maxCoordinate: 82
	},
	{
		render: ({ fill: e }) => /* @__PURE__ */ x("rect", {
			"data-pc-ui": "",
			x: "22",
			y: "22",
			width: "56",
			height: "56",
			fill: e
		}),
		minCoordinate: 22,
		maxCoordinate: 78
	},
	{
		render: ({ fill: e }) => /* @__PURE__ */ x("rect", {
			"data-pc-ui": "",
			x: "20",
			y: "20",
			width: "60",
			height: "60",
			rx: "12",
			fill: e
		}),
		minCoordinate: 20,
		maxCoordinate: 80
	},
	{
		render: ({ fill: e }) => /* @__PURE__ */ x("polygon", {
			"data-pc-ui": "",
			points: "50,18 82,82 18,82",
			fill: e
		}),
		minCoordinate: 18,
		maxCoordinate: 82
	},
	{
		render: ({ fill: e }) => /* @__PURE__ */ x("polygon", {
			"data-pc-ui": "",
			points: "50,12 86,50 50,88 14,50",
			fill: e
		}),
		minCoordinate: 12,
		maxCoordinate: 88
	},
	{
		render: ({ fill: e }) => /* @__PURE__ */ x("polygon", {
			"data-pc-ui": "",
			points: "50,12 82,30 82,70 50,88 18,70 18,30",
			fill: e
		}),
		minCoordinate: 12,
		maxCoordinate: 88
	}
], en = {
	compact: "h-6 w-6",
	default: "h-8 w-8",
	large: "h-12 w-12"
}, tn = {
	compact: "text-xs",
	default: "text-lg",
	large: "text-2xl"
}, nn = (e) => {
	let t = 0;
	for (let n = 0; n < e.length; n += 1) t = t * 31 + e.charCodeAt(n) | 0;
	return Math.abs(t);
}, rn = (e) => {
	let t = e?.trim() ?? "";
	return t ? t.slice(0, 2).toUpperCase() : "";
}, an = (e, { minCoordinate: t, maxCoordinate: n }) => {
	let r = Math.min(48 / (n - 50), 48 / (50 - t));
	return Math.min(e, r);
};
function on({ seed: e, ariaLabel: t, scale: n = 1, size: i, initials: a, tone: o = "secondary" }) {
	let s = dt[nn(e) % dt.length], c = s.render, l = n > 0 ? an(n, s) : 1, u = l === 1 ? void 0 : `translate(50 50) scale(${String(l)}) translate(-50 -50)`, d = !t, f = rn(a), p = f.length > 0, m = i ? en[i] : "h-full w-full", h = i ? tn[i] : "text-base", g = "var(--pc-resolved-theme-foreground)";
	o === "primary" && (g = "var(--pc-color-brand)"), o === "surface" && (g = "var(--pc-resolved-theme-surface)");
	let _ = "text-[var(--pc-resolved-theme-surface)]";
	o === "primary" && (_ = "text-[var(--pc-resolved-theme-action-background)]"), o === "surface" && (_ = "text-[var(--pc-resolved-theme-foreground)]");
	let v = r("relative flex items-center justify-center", _, m);
	return /* @__PURE__ */ S("div", {
		"data-pc-ui": "",
		className: v,
		"aria-hidden": d || void 0,
		children: [/* @__PURE__ */ x("svg", {
			"data-pc-ui": "",
			viewBox: "0 0 100 100",
			className: "h-full w-full block",
			role: d ? void 0 : "img",
			"aria-label": d ? void 0 : t,
			"aria-hidden": d,
			focusable: "false",
			children: /* @__PURE__ */ x("g", {
				"data-pc-ui": "",
				transform: u,
				children: /* @__PURE__ */ x(c, { fill: g })
			})
		}), p && /* @__PURE__ */ x("span", {
			"data-pc-ui": "",
			className: r("absolute inset-0 flex items-center justify-center", "font-normal uppercase", h),
			"aria-hidden": "true",
			children: f
		})]
	});
}
// ../ui-foundation/src/lib/LogoMark.tsx
var sn = .64, cn = 1 / sn, ln = .85 / sn, un = .84 / sn, dn = 1 / sn, er = 1.25, tr = 1.6, nr = 1.12, rr = 1.18, ir = .6, ar = .45, or = 1.12, sr = 1.18, cr = 1.22, lr = 1.28, ur = ["compact-default", "compact-dark"], dr = {
	full: "h-[var(--pc-size-logo-mark-surface-image,var(--pc-size-logo-mark-image,100%))] w-[var(--pc-size-logo-mark-surface-image,var(--pc-size-logo-mark-image,100%))]",
	contained: "h-[var(--pc-size-logo-mark-surface-image,var(--pc-size-logo-mark-image,85%))] w-[var(--pc-size-logo-mark-surface-image,var(--pc-size-logo-mark-image,85%))]"
}, $ = {
	grid: "h-[var(--pc-size-logo-mark-surface-height,var(--pc-size-logo-mark-height,42%))] w-[var(--pc-size-logo-mark-surface-width,var(--pc-size-logo-mark-width,100%))] max-w-[var(--pc-size-logo-mark-surface-max-width,var(--pc-size-logo-mark-max-width,55%))] @md:h-[var(--pc-size-logo-mark-surface-height,var(--pc-size-logo-mark-height,45%))]",
	inline: "h-[var(--pc-size-logo-mark-surface-height,var(--pc-size-logo-mark-height,2rem))] w-[var(--pc-size-logo-mark-surface-width,var(--pc-size-logo-mark-width,2rem))] flex-shrink-0",
	inlineCompact: "h-[var(--pc-size-logo-mark-surface-height,var(--pc-size-logo-mark-height,1.25rem))] w-[var(--pc-size-logo-mark-surface-width,var(--pc-size-logo-mark-width,1.25rem))] flex-shrink-0",
	compact: "h-[var(--pc-size-logo-mark-surface-height,var(--pc-size-logo-mark-height,2.5rem))] w-[var(--pc-size-logo-mark-surface-width,var(--pc-size-logo-mark-width,2.5rem))] flex-shrink-0",
	list: "h-[var(--pc-size-logo-mark-surface-height,var(--pc-size-logo-mark-height,2.25rem))] w-[var(--pc-size-logo-mark-surface-width,var(--pc-size-logo-mark-width,2.25rem))] @sm:h-[var(--pc-size-logo-mark-surface-height,var(--pc-size-logo-mark-height,3rem))] @sm:w-[var(--pc-size-logo-mark-surface-width,var(--pc-size-logo-mark-width,3rem))] @xl:h-[var(--pc-size-logo-mark-surface-height,var(--pc-size-logo-mark-height,4rem))] @xl:w-[var(--pc-size-logo-mark-surface-width,var(--pc-size-logo-mark-width,4rem))] @3xl:h-[var(--pc-size-logo-mark-surface-height,var(--pc-size-logo-mark-height,4rem))] @3xl:w-[var(--pc-size-logo-mark-surface-width,var(--pc-size-logo-mark-width,4rem))] flex-shrink-0",
	stuck: "group-data-[stuck=true]:h-[var(--pc-size-logo-mark-surface-height,var(--pc-size-logo-mark-height,1.25rem))] group-data-[stuck=true]:w-[var(--pc-size-logo-mark-surface-width,var(--pc-size-logo-mark-width,1.25rem))] @md:group-data-[stuck=true]:h-[var(--pc-size-logo-mark-surface-height,var(--pc-size-logo-mark-height,2rem))] @md:group-data-[stuck=true]:w-[var(--pc-size-logo-mark-surface-width,var(--pc-size-logo-mark-width,2rem))]"
}, ei = (e, t, n) => {
	if (!e) return [];
	if (typeof e == "string") return [e];
	let r = e, i = t === "dark" ? "dark" : "default", a = t === "dark" ? "default" : "dark", o = (n ? [
		t === "dark" ? "compact-dark" : "compact-default",
		t === "dark" ? "compact-default" : "compact-dark",
		i,
		a
	] : [i, a]).map((e) => r[e]).filter((e) => !!e), s = Object.entries(r).filter((e) => typeof e[1] == "string" && e[1].length > 0).filter(([e]) => n || !ur.includes(e)).map(([, e]) => e), c = [...o, ...s], l = /* @__PURE__ */ new Set();
	return c.filter((e) => !l.has(e) && (l.add(e), !0));
}, ti = ({ layout: e = "list", compact: t = !1, stuck: n = !1 } = {}) => n || e === "inline" ? dr.full : dr.contained, ni = ({ layout: e = "list", compact: t = !1, stuck: n = !1 } = {}) => {
	let i = e === "grid" ? $.grid : e === "inline" ? t ? $.inlineCompact : $.inline : t ? $.compact : $.list;
	return r("flex items-center justify-center", "[background:var(--pc-color-logo-mark-surface-background,var(--pc-color-logo-mark-background,transparent))]", "text-[var(--pc-color-logo-mark-surface-foreground,var(--pc-color-logo-mark-foreground,var(--pc-resolved-theme-foreground)))]", "rounded-[var(--pc-radius-logo-mark-surface,var(--pc-radius-logo-mark,var(--pc-radius-lg)))]", "ring-inset ring-[length:var(--pc-size-logo-mark-surface-border-width,var(--pc-size-logo-mark-border-width,1px))] ring-[var(--pc-color-logo-mark-surface-border,var(--pc-color-logo-mark-border,transparent))]", i, n && $.stuck);
};
function ri({ as: e = "div", id: t, logo: n, alt: i, seed: a, className: o, contentClassName: s, rootAttributes: c, tone: u, layout: d = "list", compact: f = !1, balanceLogo: p = !0, stuck: m = !1, stablePresentation: g = !1, content: _ }) {
	let [y, S] = b(null), C = Z(y, typeof n == "object" && n && _ == null ? u : u ?? "default", void 0, void 0, { preferRenderedSurface: !0 }), w = d === "grid", T = p && !g && !w && !m, E = ti({
		layout: d,
		compact: f,
		stuck: m
	}), D = m ? dn : f ? cn : w ? ln : un, O = ni({
		layout: d,
		compact: f,
		stuck: m
	}), k = typeof n == "object" && !!n && C === null, A = v(() => k ? [] : ei(n, C ?? "default", f), [
		f,
		n,
		k,
		C
	]), j = v(() => JSON.stringify(A), [A]), [M, N] = b({
		key: "",
		values: []
	}), P = v(() => {
		let e = M.key === j ? M.values : [];
		return A.find((t) => !e.includes(t));
	}, [
		j,
		M,
		A
	]), [F, I] = b(null), L = h((e) => {
		if (!T) return 1;
		let { naturalWidth: t, naturalHeight: n } = e;
		if (!t || !n) return 1;
		let r = n / t;
		return r >= tr ? rr : r >= er ? nr : r <= ar ? f ? lr : sr : r <= ir ? f ? cr : or : 1;
	}, [f, T]), R = P ? [
		P,
		T ? "balanced" : "static",
		f ? "compact" : "regular"
	].join("-") : "logo-fallback", z = F === R ? "opacity-[var(--pc-opacity-logo-mark-surface-image,var(--pc-opacity-logo-mark-image,1))]" : "opacity-0", B = h((e) => {
		let t = L(e);
		e.style.transform = t === 1 ? "" : `scale(${String(t)})`, I(R);
	}, [L, R]), V = h((e) => {
		e && e.complete && e.naturalWidth !== 0 && B(e);
	}, [B]), ee = h((e) => {
		B(e.currentTarget);
	}, [B]), H = h((e) => {
		let t = e.currentTarget, n = t.getAttribute("src") || t.currentSrc || t.src;
		n && (I(null), N((e) => {
			let t = j, r = e.key === t ? e.values : [], i = P ?? n;
			return r.includes(i) ? e : {
				key: t,
				values: [...r, i]
			};
		}));
	}, [j, P]), U = _;
	return U ??= P ? /* @__PURE__ */ x("img", {
		"data-pc-ui": "",
		ref: V,
		src: P,
		alt: i ?? "",
		"data-slot": "logo-mark-image",
		className: r("block object-contain origin-center", E, s, "transition-opacity duration-[var(--pc-motion-duration-feedback,120ms)] ease-out motion-reduce:transition-none", z),
		loading: g ? "eager" : "lazy",
		decoding: "async",
		onLoad: ee,
		onError: H
	}, R) : k ? /* @__PURE__ */ x("span", {
		"data-pc-ui": "",
		"aria-hidden": "true",
		"data-slot": "logo-mark-placeholder",
		className: r(E, s)
	}) : /* @__PURE__ */ x("span", {
		"data-pc-ui": "",
		className: r(E, s),
		children: /* @__PURE__ */ x(on, {
			seed: a,
			ariaLabel: i,
			scale: D
		})
	}), /* @__PURE__ */ x(e, {
		...c,
		id: t,
		ref: S,
		"data-pc-ui": "",
		"data-slot": "logo-mark",
		className: r(l("logoMark"), O, c?.className, o),
		children: U
	});
}
// ../ui-foundation/src/lib/InteractivePrompt.tsx
var ii = {
	xs: "[--pc-internal-prompt-inline-inset:var(--pc-resolved-space-inset-compact,0.5rem)] [--pc-internal-prompt-block-inset:var(--pc-internal-prompt-inline-inset)]",
	sm: "[--pc-internal-prompt-inline-inset:var(--pc-resolved-space-inset,0.75rem)] [--pc-internal-prompt-block-inset:var(--pc-resolved-space-inset-compact,0.5rem)]",
	md: "[--pc-internal-prompt-inline-inset:var(--pc-resolved-space-inset,0.75rem)] [--pc-internal-prompt-block-inset:var(--pc-internal-prompt-inline-inset)]",
	lg: "[--pc-internal-prompt-inline-inset:var(--pc-resolved-space-inset-spacious,1rem)] [--pc-internal-prompt-block-inset:var(--pc-resolved-space-inset,0.75rem)]",
	xl: "[--pc-internal-prompt-inline-inset:var(--pc-resolved-space-inset-spacious,1.25rem)] [--pc-internal-prompt-block-inset:var(--pc-internal-prompt-inline-inset)]"
}, ai = {
	xl: "lg",
	lg: "md",
	md: "sm",
	sm: "xs",
	xs: "xs"
}, oi = {
	xl: "text-lg",
	lg: "text-sm",
	md: "text-sm",
	sm: "text-sm",
	xs: "text-xs"
}, si = {
	solid: "[background:var(--pc-color-interactive-prompt-background,var(--pc-internal-prompt-panel-background,var(--pc-resolved-theme-surface)))]",
	outline: "[background:var(--pc-color-interactive-prompt-background,var(--pc-internal-prompt-panel-background,var(--pc-resolved-theme-surface)))]",
	muted: "[background:var(--pc-color-interactive-prompt-background,var(--pc-internal-prompt-panel-background,var(--pc-resolved-context-muted-surface,var(--pc-color-depth-1,var(--pc-palette-panel)))))]",
	ghost: "[background:var(--pc-color-interactive-prompt-background,transparent)]"
}, ci = {
	solid: "border-[var(--pc-color-interactive-prompt-border,var(--pc-internal-prompt-panel-border,var(--pc-resolved-context-surface-border,var(--pc-color-border-weakest))))]",
	outline: "border-[var(--pc-color-interactive-prompt-border,var(--pc-internal-prompt-panel-border,var(--pc-resolved-context-surface-border,var(--pc-color-border))))]",
	muted: "border-[var(--pc-color-interactive-prompt-border,var(--pc-internal-prompt-panel-border,transparent))]",
	ghost: "border-[var(--pc-color-interactive-prompt-border,var(--pc-internal-prompt-panel-border,transparent))]"
}, li = "text-[var(--pc-color-interactive-prompt-foreground,var(--pc-internal-prompt-panel-foreground,var(--pc-resolved-theme-foreground)))]", ui = "text-[var(--pc-color-interactive-prompt-muted-foreground,var(--pc-resolved-context-tinted-foreground,var(--pc-color-foreground-muted)))]", di = "border-[var(--pc-color-interactive-prompt-border,var(--pc-internal-prompt-panel-border,var(--pc-resolved-context-surface-border,var(--pc-color-border))))]", ea = r("pc-ui__panel", "[--pc-internal-prompt-panel-background:var(--pc-color-panel-background)]", "data-[pc-appearance=muted]:[--pc-internal-prompt-panel-background:var(--pc-color-panel-background-muted,var(--pc-color-panel-background,var(--pc-resolved-context-muted-surface)))]", "[--pc-internal-prompt-panel-border:var(--pc-color-panel-border)]", "[--pc-internal-prompt-panel-foreground:var(--pc-color-panel-foreground)]", "font-[family-name:var(--pc-font-panel-family,inherit)] tracking-[var(--pc-font-panel-letter-spacing,normal)] font-[number:var(--pc-font-panel-weight,400)]"), ta = "M32 31C23 36 13 44 5 48Q2.5 50 5 52C13 56 23 64 32 69", na = "leading-[var(--pc-font-panel-line-height,1.25rem)]";
function ra({ className: e, title: t, titleText: n, messageId: i, body: o, meta: c, icon: u, graphicSize: d = "sm", iconSlotClassName: f, trailingVisual: p, footer: m, actions: h = [], actionsOffsetClassName: g, compact: v = !1, tone: y = "neutral", colourContext: b, appearance: C = "solid", size: w = "lg", notification: T }) {
	let E = _(), D = v ? ai[w] : w, k = Array.from((typeof t == "string" ? t : n ?? "").trim()).length > 16 ? ai[D] : D, A = h.length > 0, j = !!u, M = j && d === "lg", N = T?.variant ?? (y === "default" ? "neutral" : y), P = y === "primary" || y === "secondary" ? `${y}-tinted` : N, F = b ?? P, I = y === "danger" ? "alert" : "status", L = !T && y === "danger" ? "text-[var(--pc-color-interactive-prompt-foreground,var(--pc-color-destructive-ink))]" : li, R = y === "danger" ? "text-[var(--pc-color-interactive-prompt-muted-foreground,var(--pc-color-destructive-ink))]" : ui, z = T ? "pc-notification-inset" : r("px-[var(--pc-internal-prompt-inline-inset)] py-[var(--pc-internal-prompt-block-inset)]", ii[D]);
	return /* @__PURE__ */ x("div", {
		"data-pc-ui": "",
		"data-interactive-prompt": T ? void 0 : "true",
		"data-theme": T ? void 0 : F,
		"data-compact": v ? "true" : void 0,
		className: s("@container/interactive-prompt w-full min-w-0 max-w-full", e),
		children: /* @__PURE__ */ S("section", {
			"data-pc-ui": "",
			"data-slot": T ? "notification-shell" : "interactive-prompt-shell",
			"data-pc-variant": N,
			"aria-labelledby": t ? `${E}-title` : void 0,
			className: r("relative", l("interactivePrompt")),
			children: [!T && C !== "ghost" && /* @__PURE__ */ S("svg", {
				"data-pc-ui": "",
				"data-slot": "interactive-prompt-tail",
				"aria-hidden": "true",
				viewBox: "0 0 32 100",
				preserveAspectRatio: "none",
				className: "pointer-events-none absolute -start-2 top-1/2 z-[2] hidden h-6 w-2 -translate-y-1/2 overflow-visible text-[var(--pc-color-interactive-prompt-background,var(--pc-resolved-theme-surface))] rtl:scale-x-[-1]",
				children: [
					/* @__PURE__ */ x("path", {
						"data-pc-ui": "",
						"data-slot": "interactive-prompt-tail-fill",
						fill: "currentColor",
						d: `${ta}Z`
					}),
					/* @__PURE__ */ x("path", {
						"data-pc-ui": "",
						"data-slot": "interactive-prompt-tail-seam-fill",
						fill: "currentColor",
						d: "M30 29H35V71H30Z"
					}),
					/* @__PURE__ */ x("path", {
						"data-pc-ui": "",
						"data-slot": "interactive-prompt-tail-border",
						fill: "none",
						stroke: "var(--pc-color-interactive-prompt-border,currentColor)",
						strokeWidth: "2",
						strokeLinecap: "butt",
						strokeLinejoin: "round",
						d: ta
					})
				]
			}), /* @__PURE__ */ x(ce, {
				"data-slot": T ? "notification-card" : "interactive-prompt-card",
				"data-theme": T?.variant,
				variant: "surface",
				appearance: C,
				size: "flush",
				className: s("relative w-full min-w-0 max-w-full rounded-[var(--pc-radius-panel,var(--pc-radius-3xl))] border text-sm", T ? ea : "text-start", "outline outline-1 outline-offset-0 outline-[var(--pc-color-interactive-prompt-outline,transparent)]", si[C], T && C === "muted" ? di : ci[C], L),
				children: /* @__PURE__ */ S("div", {
					"data-pc-ui": "",
					"data-graphic-layout": M ? "list" : void 0,
					className: s("w-full min-w-0 max-w-full", M ? r(O({ size: "sm" }), "grid grid-cols-[var(--pc-internal-prompt-media-width)_minmax(0,1fr)] gap-y-3 border-0", "[--pc-internal-prompt-media-width:var(--pc-size-logo-mark-surface-width,var(--pc-size-logo-mark-width,2.25rem))]", "[--pc-internal-prompt-media-height:var(--pc-size-logo-mark-surface-height,var(--pc-size-logo-mark-height,2.25rem))]") : z, L),
					children: [/* @__PURE__ */ x("div", {
						"data-pc-ui": "",
						id: i,
						role: T ? void 0 : I,
						"aria-atomic": !T || void 0,
						className: M ? "col-span-full min-w-0 [column-gap:inherit]" : void 0,
						children: /* @__PURE__ */ x(ut, {
							as: "div",
							container: !1,
							flush: !0,
							size: "sm",
							appearance: "ghost",
							className: r("[--pc-color-toolbar-foreground:var(--pc-color-interactive-prompt-foreground,var(--pc-resolved-theme-foreground))] [--pc-color-toolbar-muted-foreground:var(--pc-color-interactive-prompt-muted-foreground,var(--pc-resolved-context-tinted-foreground,var(--pc-color-foreground-muted)))]", M && "gap-x-[inherit] [&>[data-slot=toolbar-layout]]:gap-x-[inherit]"),
							leadingClassName: M ? "items-center gap-x-[inherit]" : "gap-2.5 items-start",
							leadingVisual: u,
							leadingVisualClassName: s(M ? r("h-[var(--pc-internal-prompt-media-height)] w-[var(--pc-internal-prompt-media-width)]", "[&>img]:h-[var(--pc-size-logo-mark-surface-image,85%)] [&>img]:w-[var(--pc-size-logo-mark-surface-image,85%)]", "[&>svg]:h-[var(--pc-size-logo-mark-surface-image,85%)] [&>svg]:w-[var(--pc-size-logo-mark-surface-image,85%)]") : "mt-0.5 h-4 w-4 self-start", L, f),
							leadingContentClassName: "gap-0.5",
							headline: t,
							headlineId: `${E}-title`,
							headlineClassName: s(oi[k], "font-medium leading-5 tracking-normal break-words text-pretty", L),
							subheader: o,
							subheaderClassName: r("break-words text-pretty", T ? r(le(D), na, L) : r("max-w-[60ch] text-sm leading-6", R)),
							secondaryActions: c ? /* @__PURE__ */ x("div", {
								"data-pc-ui": "",
								className: "flex min-w-0 flex-wrap items-center gap-2 [&_a]:underline [&_a]:underline-offset-2",
								children: c
							}) : void 0,
							actions: p,
							actionsAlign: "start"
						})
					}), (A || m) && /* @__PURE__ */ S("div", {
						"data-pc-ui": "",
						"data-slot": "interactive-prompt-actions",
						className: s("min-w-0", M ? "col-start-2" : "mt-3", j && !M && "ms-6.5", j && g),
						children: [m && /* @__PURE__ */ x("div", {
							"data-pc-ui": "",
							"data-slot": "interactive-prompt-footer",
							className: A ? "pb-3" : void 0,
							children: m
						}), A && /* @__PURE__ */ x("div", {
							"data-pc-ui": "",
							"data-context-controls": "",
							className: "flex min-w-0 flex-wrap items-center gap-2",
							children: h.map((e) => /* @__PURE__ */ x(a, {
								type: "button",
								label: e.label,
								onClick: e.onClick,
								disabled: e.disabled,
								variant: e.variant ?? "default",
								"data-context-control": !e.variant || e.variant === "default" || e.variant === "neutral" || e.variant === "secondary" ? "" : void 0,
								appearance: e.appearance,
								size: "xs",
								leadingIcon: e.leadingIcon,
								trailingIcon: e.trailingIcon
							}, e.id))
						})]
					})]
				})
			})]
		})
	});
}
// ../cashier-ui/src/PaymentTypeLogo.tsx
var ia = (e) => e === "grid" ? "grid" : "list", aa = {
	paymentTypeLogo: "[--pc-color-logo-mark-surface-background:var(--pc-color-payment-type-logo-background,var(--pc-color-logo-mark-background,transparent))] [--pc-color-logo-mark-surface-foreground:var(--pc-color-payment-type-logo-foreground,var(--pc-color-logo-mark-foreground,var(--pc-resolved-theme-foreground)))] [--pc-color-logo-mark-surface-border:var(--pc-color-payment-type-logo-border,var(--pc-color-logo-mark-border,transparent))] [--pc-opacity-logo-mark-surface-image:var(--pc-opacity-payment-type-logo-image,var(--pc-opacity-logo-mark-image,1))] [--pc-size-logo-mark-surface-image:var(--pc-size-payment-type-logo-image,var(--pc-size-logo-mark-image,85%))] [--pc-radius-logo-mark-surface:var(--pc-radius-payment-type-logo,var(--pc-radius-logo-mark,var(--pc-radius-lg)))] [--pc-size-logo-mark-surface-border-width:var(--pc-size-payment-type-logo-border-width,var(--pc-size-logo-mark-border-width,1px))]",
	bonusLogo: "[--pc-color-logo-mark-surface-background:var(--pc-color-bonus-logo-background,var(--pc-color-logo-mark-background,transparent))] [--pc-color-logo-mark-surface-foreground:var(--pc-color-bonus-logo-foreground,var(--pc-color-logo-mark-foreground,var(--pc-resolved-theme-foreground)))] [--pc-color-logo-mark-surface-border:var(--pc-color-bonus-logo-border,var(--pc-color-logo-mark-border,transparent))] [--pc-opacity-logo-mark-surface-image:var(--pc-opacity-bonus-logo-image,var(--pc-opacity-logo-mark-image,1))] [--pc-size-logo-mark-surface-image:var(--pc-size-bonus-logo-image,var(--pc-size-logo-mark-image,85%))] [--pc-radius-logo-mark-surface:var(--pc-radius-bonus-logo,var(--pc-radius-logo-mark,var(--pc-radius-lg)))] [--pc-size-logo-mark-surface-border-width:var(--pc-size-bonus-logo-border-width,var(--pc-size-logo-mark-border-width,1px))]"
}, oa = {
	paymentTypeLogo: {
		list: "[--pc-size-logo-mark-surface-width:var(--pc-size-payment-type-logo-width,var(--pc-size-logo-mark-width,2.25rem))] [--pc-size-logo-mark-surface-height:var(--pc-size-payment-type-logo-height,var(--pc-size-logo-mark-height,2.25rem))]",
		grid: "[--pc-size-logo-mark-surface-width:var(--pc-size-payment-type-logo-width,var(--pc-size-logo-mark-width,100%))] [--pc-size-logo-mark-surface-height:var(--pc-size-payment-type-logo-height,var(--pc-size-logo-mark-height,42%))]"
	},
	bonusLogo: {
		list: "[--pc-size-logo-mark-surface-width:var(--pc-size-bonus-logo-width,var(--pc-size-logo-mark-width,2.25rem))] [--pc-size-logo-mark-surface-height:var(--pc-size-bonus-logo-height,var(--pc-size-logo-mark-height,2.25rem))]",
		grid: "[--pc-size-logo-mark-surface-width:var(--pc-size-bonus-logo-width,var(--pc-size-logo-mark-width,100%))] [--pc-size-logo-mark-surface-height:var(--pc-size-bonus-logo-height,var(--pc-size-logo-mark-height,42%))]"
	}
}, sa = (e = "paymentTypeLogo", t = "list") => [aa[e], oa[e][t]].join(" ");
function ca({ id: e, logo: t, alt: n, seed: r, className: i, contentClassName: a, rootAttributes: o, surface: s = "paymentTypeLogo", tone: c, listStyle: u, compact: d = !1, balanceLogo: f = !0, stuck: p = !1, content: m }) {
	let h = ia(u);
	return /* @__PURE__ */ x(ri, {
		id: e,
		logo: t,
		alt: n,
		seed: r,
		className: [
			l(s),
			sa(s, h),
			i
		].filter(Boolean).join(" "),
		contentClassName: a,
		rootAttributes: o,
		tone: c,
		layout: h,
		compact: d,
		balanceLogo: f,
		stuck: p,
		stablePresentation: !0,
		content: m
	});
}
// ../cashier-ui/src/InteractivePromptView.tsx
var la = {
	dismiss: "secondary",
	accept: "primary"
};
function ua({ className: e, graphicSize: t, notification: n, ...i }) {
	let a = t ?? (n && !i.actions?.length ? "sm" : "lg");
	return /* @__PURE__ */ x(ra, {
		...i,
		notification: n,
		graphicSize: a,
		className: r(a === "lg" && !!i.icon && sa(), e)
	});
}
// ../cashier-ui/src/PaymentNotificationView.tsx
var da = m(() => import("./markdown-B67SEJ_c.js").then((e) => e.t)), eo = "[&_:is(p,li)]:text-[length:var(--pc-font-payment-notification-size,0.875rem)] [&_:is(p,li)]:leading-[var(--pc-font-payment-notification-line-height,1.25rem)]";
function to({ message: e, remarkPlugins: t, variant: n, role: r, icon: i, graphicSize: a, rootAttributes: o }) {
	return /* @__PURE__ */ x("div", {
		"data-pc-ui": "",
		...o,
		role: r,
		children: /* @__PURE__ */ x(ua, {
			notification: { variant: n },
			size: "md",
			icon: i,
			graphicSize: a,
			body: /* @__PURE__ */ x(d, {
				fallback: /* @__PURE__ */ x("p", {
					"data-pc-ui": "",
					"data-slot": "payment-notification-loading",
					"aria-busy": "true",
					children: e
				}),
				children: /* @__PURE__ */ x(da, {
					autolinkLiterals: !1,
					content: e,
					remarkPlugins: t,
					className: `${eo} [&_:is(p,li)]:text-inherit`
				})
			})
		})
	});
}
// ../ui/src/lib/previewScope.ts
function no() {
	let e = `preview-${_().replace(/[^a-zA-Z0-9_-]/g, "")}`, [t, n] = b(null);
	return {
		id: e,
		container: t,
		setContainer: n,
		scopeSelector: `[data-pc-preview-instance="${e}"]`
	};
}
export { N as A, k as C, z as D, I as E, D as M, C as N, j as O, W as S, P as T, ae as _, la as a, se as b, ri as c, ei as d, Z as f, ne as g, ce as h, ua as i, F as j, R as k, ti as l, de as m, eo as n, ca as o, J as p, to as r, sa as s, no as t, ni as u, oe as v, L as w, re as x, ie as y };
