/* CASHIER_CORE_CRYPTO_SELECT=0 */
import { Dn as e } from "./scrollable-DjWVZ4ir.js";
import { Ai as t, Dr as n, F as r, Vi as i, i as a, j as o, ki as s, x as c } from "./useCopyToClipboard-DPzertaA.js";
import { a as l } from "./uiTheme-BvYnAb1f.js";
import { Children as u, Suspense as d, forwardRef as f, isValidElement as p, lazy as m, useCallback as h, useEffect as g, useId as _, useMemo as v, useRef as y, useState as b } from "react";
import { jsx as x, jsxs as S } from "react/jsx-runtime";
// ../../node_modules/clsx/dist/clsx.mjs
function C(e) {
	var t, n, r = "";
	if (typeof e == "string" || typeof e == "number") r += e;
	else if (typeof e == "object") {
		if (Array.isArray(e)) {
			var i = e.length;
			for (t = 0; t < i; t++) e[t] && (n = C(e[t])) && (r && (r += " "), r += n);
		} else for (n in e) e[n] && (r && (r += " "), r += n);
	}
	return r;
}
// ../../node_modules/class-variance-authority/dist/index.mjs
var w = (e) => typeof e == "boolean" ? `${e}` : e === 0 ? "0" : e, T = function() {
	for (var e, t, n = 0, r = "", i = arguments.length; n < i; n++) (e = arguments[n]) && (t = C(e)) && (r && (r += " "), r += t);
	return r;
}, E = (e, t) => (n) => {
	if (t?.variants == null) return T(e, n?.class, n?.className);
	let { variants: r, defaultVariants: i } = t, a = Object.keys(r).map((e) => {
		let t = n?.[e], a = i?.[e];
		if (t === null) return null;
		let o = w(t) || w(a);
		return r[e][o];
	}), o = n && Object.entries(n).reduce((e, t) => {
		let [n, r] = t;
		return r === void 0 || (e[n] = r), e;
	}, {});
	return T(e, a, t?.compoundVariants?.reduce((e, t) => {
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
}, D = ({ axis: e, element: t }) => {
	let n = Math.ceil(t.scrollWidth) > Math.ceil(t.clientWidth), r = Math.ceil(t.scrollHeight) > Math.ceil(t.clientHeight);
	switch (e) {
		case "horizontal": return n;
		case "vertical": return r;
		default: return n || r;
	}
};
function ee({ enabled: e = !0, axis: t = "both" } = {}) {
	let [n, r] = b(null), i = y(null), [a, o] = b(!1), s = y(!1), c = h((n = i.current) => {
		let r = e && n ? D({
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
var O = {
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
}, k = {
	solid: "bg-[var(--pc-color-toolbar-background,var(--pc-resolved-theme-surface))] text-[var(--pc-color-toolbar-foreground,var(--pc-resolved-theme-foreground))]",
	ghost: "bg-transparent text-[var(--pc-color-toolbar-foreground,var(--pc-resolved-theme-foreground))]",
	outline: s("border border-[var(--pc-color-toolbar-border,var(--pc-color-border))]", "bg-[var(--pc-color-toolbar-background,var(--pc-color-outline-surface,transparent))]", "text-[var(--pc-color-toolbar-foreground,var(--pc-resolved-theme-foreground))]"),
	muted: "bg-[var(--pc-color-toolbar-background-muted,var(--pc-color-surface-weakest))] text-[var(--pc-color-toolbar-foreground,var(--pc-resolved-theme-foreground))]"
}, A = "border-b border-[var(--pc-color-toolbar-border,var(--pc-color-border))]", j = {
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
}, M = {
	top: !1,
	right: !1,
	bottom: !1,
	left: !1
}, N = (e) => Array.isArray(e), P = (e) => e === !0 ? {
	top: !0,
	right: !0,
	bottom: !0,
	left: !0
} : !N(e) || e.length === 0 ? M : e.reduce((e, t) => {
	let n = j[t];
	return {
		top: e.top || !!n.top,
		right: e.right || !!n.right,
		bottom: e.bottom || !!n.bottom,
		left: e.left || !!n.left
	};
}, M), F = (e, t) => {
	let n = P(t);
	return s(n.top ? "pt-0" : e.padding.top, n.right ? "pr-0" : e.padding.right, n.bottom ? "pb-0" : e.padding.bottom, n.left ? "pl-0" : e.padding.left);
}, I = (e) => {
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
function L({ className: e, container: n = !0, leadingClassName: i, leadingVisual: a, leadingVisualClassName: o, leadingContentClassName: u, headline: d, headlineId: f, headlineClassName: p, headlineRowClassName: m, subheader: g, subheaderId: _, subheaderClassName: y, startActions: b, actions: C, actionsClassName: w, secondaryActions: T, secondaryActionsClassName: E, secondaryActionsPlacement: D = "default", inlineActionsClassName: j, size: M = "lg", variant: N = "default", appearance: P = "ghost", flush: L = !1, divider: te = !1, as: R = "header", actionsAlign: z = "centre", actionsLayout: B = "adaptive", wrapActions: V = !1, headlineTooltip: H }) {
	let U = O[M], ne = c(N), W = H?.showWhenOverflowed === !0, { isOverflowed: re, registerElement: ie, syncOverflow: G } = ee({
		enabled: W,
		axis: "horizontal"
	}), ae = h((e) => {
		G(e.currentTarget);
	}, [G]), oe = h((e) => {
		G(e.currentTarget);
	}, [G]), se = h((e) => {
		G(e.currentTarget);
	}, [G]), K = v(() => {
		if (!d) return null;
		let e = t(U.headlineClassName, "inline-block max-w-full align-top", W && "truncate", p);
		return /* @__PURE__ */ x("h2", {
			"data-pc-ui": "",
			id: f,
			ref: ie,
			className: e,
			onMouseEnter: ae,
			onMouseMove: oe,
			onFocus: se,
			children: d
		});
	}, [
		se,
		ae,
		oe,
		d,
		p,
		f,
		ie,
		W,
		U.headlineClassName
	]), ce = v(() => {
		if (g == null) return null;
		let e = t(U.subheaderClassName, y);
		return x(typeof g == "string" || typeof g == "number" ? "p" : "div", {
			"data-pc-ui": "",
			id: _,
			className: e,
			children: g
		});
	}, [
		U.subheaderClassName,
		g,
		y,
		_
	]), le = H?.label ?? (typeof d == "string" || typeof d == "number" ? String(d) : void 0), ue = !!(H && K), de = !le || W && !re, et = ue && K ? /* @__PURE__ */ x(r, {
		label: le,
		placement: H?.placement,
		positionMode: H?.positionMode,
		offset: H?.offset,
		disabled: de,
		children: K
	}) : K, tt = !!K, nt = !!ce, q = !!a, rt = !!b, it = I(C), J = M === "xs" && tt && it !== null && it > 1, at = tt || rt, Y = !!T, X = Y && D === "top", ot = !!C, st = at || nt || Y && !X, Z = q || st, Q;
	Z && (Q = z === "centre" ? "self-center" : "self-start");
	let ct = Y ? /* @__PURE__ */ x("div", {
		"data-pc-ui": "",
		"data-slot": "toolbar-secondary-actions",
		className: t("flex min-w-0 flex-wrap items-center", U.secondaryActionsGap, E),
		children: T
	}) : null, lt = Z ? /* @__PURE__ */ S("div", {
		"data-pc-ui": "",
		"data-slot": "toolbar-leading",
		className: t("min-w-0 flex", ot && B === "adaptive" && !J && "flex-1 basis-32", q ? "items-stretch" : "flex-col", q ? U.leadingVisualGap : U.columnGap, i),
		children: [q ? /* @__PURE__ */ x("div", {
			"data-pc-ui": "",
			"data-slot": "toolbar-leading-visual",
			className: t("flex shrink-0 items-center justify-center overflow-hidden rounded-[var(--pc-radius-lg)]", "text-[var(--pc-color-toolbar-foreground,var(--pc-resolved-theme-foreground))]", "[&_img]:h-full [&_img]:w-full [&_img]:object-contain", "[&_svg]:h-full [&_svg]:w-full", U.leadingVisualClassName, o),
			children: a
		}) : null, st ? /* @__PURE__ */ S("div", {
			"data-pc-ui": "",
			"data-slot": "toolbar-leading-content",
			className: t("min-w-0 flex flex-1 flex-col", q && "justify-center", U.columnGap, u),
			children: [
				at ? /* @__PURE__ */ S("div", {
					"data-pc-ui": "",
					"data-slot": "toolbar-headline-row",
					className: t("flex min-w-0 items-center", "flex-wrap", U.headlineRowGap, m),
					children: [tt ? /* @__PURE__ */ x("div", {
						"data-pc-ui": "",
						"data-slot": "toolbar-headline-content",
						className: s("max-w-full min-w-0", !rt && !J && "flex-1"),
						children: et
					}) : null, b]
				}) : null,
				nt ? /* @__PURE__ */ x("div", {
					"data-pc-ui": "",
					"data-slot": "toolbar-subheader",
					className: "min-w-0",
					children: ce
				}) : null,
				Y && !X ? ct : null
			]
		}) : null]
	}) : null, ut = ot ? /* @__PURE__ */ x("div", {
		"data-pc-ui": "",
		"data-slot": J ? "toolbar-inline-actions" : "toolbar-actions",
		className: t("flex min-w-0 max-w-full flex-wrap items-center justify-self-end overflow-visible", B === "adaptive" && !J && "ms-auto", V && "ms-0 justify-self-start @lg:justify-self-end", U.actionsGap, Q, J && U.inlineActionsOffset, J && "justify-self-start", w, J && j),
		children: C
	}) : null, dt = Z ? "contents" : "flex justify-end";
	if (Z && ot) {
		let e = "grid grid-cols-[minmax(0,1fr)_fit-content(100%)] gap-2";
		V ? e = "grid grid-cols-1 @lg:grid-cols-[minmax(0,1fr)_fit-content(100%)] gap-2" : J ? e = "grid grid-cols-[auto_minmax(0,1fr)] gap-2" : B === "adaptive" && (e = "flex flex-wrap gap-x-4 gap-y-3"), dt = s(e, z === "centre" ? "items-center" : "items-start");
	}
	let en = /* @__PURE__ */ S("div", {
		"data-pc-ui": "",
		"data-slot": "toolbar-layout",
		className: dt,
		children: [lt, ut]
	});
	return /* @__PURE__ */ S(R, {
		"data-pc-ui": "",
		"data-slot": "toolbar",
		"data-theme": ne,
		className: t((n || V) && "@container", "min-w-0", "flex flex-col", l("toolbar"), "text-[var(--pc-color-toolbar-foreground,var(--pc-resolved-theme-foreground))]", k[P], U.gap, F(U, L), te && A, e),
		children: [X ? ct : null, en]
	});
}
// ../ui-foundation/src/lib/adopted/ItemParts.tsx
var te = E("[&:is(a[href],button:enabled):not([aria-disabled=true])]:cursor-pointer [a]:hover:bg-[var(--pc-resolved-theme-muted-background)] rounded-[var(--pc-radius-2xl)] border text-sm group/item flex w-full min-w-0 flex-wrap items-center transition-colors duration-100 outline-none focus-visible:border-[var(--pc-color-input-focus-ring)] focus-visible:ring-[3px] focus-visible:ring-[var(--pc-color-input-focus-ring)] [a]:transition-colors", {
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
function R({ className: n, variant: r = "default", size: a = "default", render: o, ...s }) {
	return e({
		defaultTagName: "div",
		render: o,
		props: i({
			"data-pc-ui": "",
			className: t(te({
				variant: r,
				size: a
			}), n)
		}, s),
		state: {
			slot: "item",
			variant: r,
			size: a
		}
	});
}
function z(n, r, { className: a, render: o, ...s }) {
	return e({
		defaultTagName: "div",
		render: o,
		props: i({
			"data-pc-ui": "",
			className: t(r, a)
		}, s),
		state: { slot: n }
	});
}
function B({ className: e, ...n }) {
	return /* @__PURE__ */ x("div", {
		"data-pc-ui": "",
		role: "list",
		"data-slot": "item-group",
		className: t("gap-4 has-data-[size=sm]:gap-2.5 has-data-[size=xs]:gap-2 group/item-group flex w-full flex-col", e),
		...n
	});
}
var V = E("gap-2 group-has-data-[slot=item-description]/item:translate-y-0.5 group-has-data-[slot=item-description]/item:self-start flex shrink-0 items-center justify-center [&_svg]:pointer-events-none", {
	variants: { variant: {
		default: "bg-transparent",
		icon: "[&_svg:not([class*=size-])]:size-5",
		image: "size-10 overflow-hidden rounded-[var(--pc-radius-xl)] group-data-[size=sm]/item:size-8 group-data-[size=xs]/item:size-6 group-data-[size=xs]/item:rounded-[var(--pc-radius-lg)] [&>img]:size-full [&>img]:object-cover"
	} },
	defaultVariants: { variant: "default" }
});
function H({ variant: e = "default", className: t, ...n }) {
	return z("item-media", V({ variant: e }), {
		"data-variant": e,
		className: t,
		...n
	});
}
function U(e) {
	return z("item-content", "gap-1 group-data-[size=xs]/item:gap-0.5 flex min-w-0 flex-1 flex-col [&+[data-slot=item-content]]:flex-none", e);
}
function ne(e) {
	return z("item-title", "gap-2 text-sm leading-snug font-medium underline-offset-4 line-clamp-1 flex w-fit min-w-0 items-center", e);
}
function W(e) {
	return z("item-description", "text-[var(--pc-color-foreground-muted)] text-start text-sm line-clamp-2 font-normal [&>a]:underline [&>a]:underline-offset-4 [&>a:hover]:text-[var(--pc-color-brand)]", e);
}
function re(e) {
	return z("item-actions", "gap-2 flex items-center", e);
}
function ie(e) {
	return z("item-header", "gap-2 flex basis-full items-center justify-between", e);
}
function G(e) {
	return z("item-footer", "gap-2 flex basis-full items-center justify-between", e);
}
// ../ui-foundation/src/lib/card-layout.tsx
var ae = "[background:var(--pc-color-card,var(--pc-color-muted,var(--pc-color-workspace-panel-background,var(--pc-resolved-theme-muted-background,var(--pc-resolved-theme-surface)))))] [--pc-resolved-autofill-backing:var(--pc-color-card,var(--pc-color-muted,var(--pc-color-workspace-panel-background,var(--pc-resolved-theme-muted-background,var(--pc-resolved-theme-surface)))))]", oe = {
	neutral: "[background:var(--pc-color-card,var(--pc-color-muted,var(--pc-color-workspace-panel-background,var(--pc-resolved-theme-muted-background,var(--pc-resolved-theme-supporting-background)))))] [--pc-resolved-autofill-backing:var(--pc-color-card,var(--pc-color-muted,var(--pc-color-workspace-panel-background,var(--pc-resolved-theme-muted-background,var(--pc-resolved-theme-supporting-background)))))]",
	neutralDarker: "[background:var(--pc-color-card,var(--pc-color-depth-2,var(--pc-resolved-theme-supporting-background)))] [--pc-resolved-autofill-backing:var(--pc-color-card,var(--pc-color-depth-2,var(--pc-resolved-theme-supporting-background)))]",
	neutralDarkest: "[background:var(--pc-color-card,var(--pc-color-depth-3,var(--pc-palette-inset-background)))] [--pc-resolved-autofill-backing:var(--pc-color-card,var(--pc-color-depth-3,var(--pc-palette-inset-background)))]",
	surface: "[background:var(--pc-color-card,var(--pc-resolved-theme-surface))] [--pc-resolved-autofill-backing:var(--pc-color-card,var(--pc-resolved-theme-surface))]",
	secondary: "[background:var(--pc-color-card,var(--pc-color-secondary,var(--pc-resolved-theme-secondary-background,var(--pc-resolved-theme-supporting-background))))] [--pc-resolved-autofill-backing:var(--pc-color-card,var(--pc-color-secondary,var(--pc-resolved-theme-secondary-background,var(--pc-resolved-theme-supporting-background))))]",
	primary: "[background:var(--pc-color-card,var(--pc-color-primary,var(--pc-resolved-theme-action-background)))] [--pc-resolved-autofill-backing:var(--pc-color-card,var(--pc-color-primary,var(--pc-resolved-theme-action-background)))]",
	secondaryInverted: "[background:var(--pc-color-card,var(--pc-resolved-theme-action-background))] [--pc-resolved-autofill-backing:var(--pc-color-card,var(--pc-resolved-theme-action-background))]",
	secondaryPrimary: "[background:var(--pc-color-card,var(--pc-resolved-theme-action-background))] [--pc-resolved-autofill-backing:var(--pc-color-card,var(--pc-resolved-theme-action-background))]"
}, se = {
	neutral: "text-[var(--pc-color-card-foreground,var(--pc-resolved-theme-foreground))]",
	neutralDarker: "text-[var(--pc-color-card-foreground,var(--pc-resolved-theme-foreground))]",
	neutralDarkest: "text-[var(--pc-color-card-foreground,var(--pc-resolved-theme-foreground))]",
	surface: "text-[var(--pc-color-card-foreground,var(--pc-resolved-theme-foreground))]",
	secondary: "text-[var(--pc-color-card-foreground,var(--pc-color-secondary-foreground,var(--pc-resolved-theme-secondary-foreground,var(--pc-resolved-theme-supporting-foreground))))]",
	primary: "text-[var(--pc-color-card-foreground,var(--pc-color-primary-foreground,var(--pc-resolved-theme-action-foreground)))]",
	secondaryInverted: "text-[var(--pc-color-card-foreground,var(--pc-color-foreground-inverted))]",
	secondaryPrimary: "text-[var(--pc-color-card-foreground,var(--pc-color-brand))]"
}, K = {
	solid: s("outline outline-1 outline-[color:var(--pc-color-card-border,transparent)]", "shadow-[var(--pc-shadow-card,none)]"),
	ghost: "bg-transparent",
	outline: s("border border-[var(--pc-color-card-border,var(--pc-resolved-context-surface-border,var(--pc-color-border)))]", "[background:var(--pc-color-card,var(--pc-color-outline-surface,transparent))] [--pc-resolved-autofill-backing:var(--pc-color-card,var(--pc-color-outline-surface,transparent))]"),
	muted: "[background:var(--pc-color-card-background-muted,var(--pc-color-muted,var(--pc-resolved-theme-muted-background,var(--pc-color-surface-weakest))))] [--pc-resolved-autofill-backing:var(--pc-color-card-background-muted,var(--pc-color-muted,var(--pc-resolved-theme-muted-background,var(--pc-color-surface-weakest))))]"
}, ce = {
	flush: "p-0",
	compact: "p-[var(--pc-space-card-padding,var(--pc-resolved-space-inset,0.75rem))]",
	default: "p-[var(--pc-space-card-padding,var(--pc-resolved-space-inset-spacious,1rem))]",
	md: "p-[var(--pc-space-card-padding,var(--pc-resolved-space-inset-spacious,1rem))]",
	lg: "p-[var(--pc-space-card-padding,var(--pc-resolved-space-inset-spacious,1rem))]"
}, le = s("focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--pc-color-card-focus-ring,var(--pc-resolved-theme-foreground))]", "forced-colors:focus-visible:outline-solid forced-colors:focus-visible:outline-2 forced-colors:focus-visible:outline-offset-2 forced-colors:focus-visible:outline-[CanvasText]", "hover:[background:var(--pc-color-card-background-hover,var(--pc-color-depth-4,var(--pc-resolved-context-hover,var(--pc-palette-divider))))]", "hover:[--pc-resolved-autofill-backing:var(--pc-color-card-background-hover,var(--pc-color-depth-4,var(--pc-resolved-context-hover,var(--pc-palette-divider))))]", "group-hover:[background:var(--pc-color-card-background-hover,var(--pc-color-depth-4,var(--pc-resolved-context-hover,var(--pc-palette-divider))))]", "group-hover:[--pc-resolved-autofill-backing:var(--pc-color-card-background-hover,var(--pc-color-depth-4,var(--pc-resolved-context-hover,var(--pc-palette-divider))))]", "group-focus-visible:[background:var(--pc-color-card-background-hover,var(--pc-color-depth-4,var(--pc-resolved-context-hover,var(--pc-palette-divider))))]", "group-focus-visible:[--pc-resolved-autofill-backing:var(--pc-color-card-background-hover,var(--pc-color-depth-4,var(--pc-resolved-context-hover,var(--pc-palette-divider))))]", "cursor-pointer"), ue = f(function({ children: e, variant: n, size: r = "default", appearance: i = "solid", interactive: a = !1, href: o, as: c = "div", target: u, rel: d, ariaLabel: f, ariaDescribedBy: p, ariaLabelledBy: m, overflow: h, layout: g = "slots", className: _, ...v }, y) {
	let b = g === "slots", S = h ?? (b || r === "flush" ? "hidden" : void 0), C = t("rounded-[var(--pc-radius-card,var(--pc-radius-3xl))]", "font-[family-name:var(--pc-font-card-family,inherit)] text-[length:var(--pc-font-card-size,0.875rem)] leading-[var(--pc-font-card-line-height,1.25rem)] tracking-[var(--pc-font-card-letter-spacing,normal)] font-[number:var(--pc-font-card-weight,400)]", l("card"), b ? [
		"pc-card group/card flex min-w-0 flex-col gap-(--pc-resolved-card-content-gap) py-(--pc-resolved-card-spacing)",
		"[--pc-resolved-card-spacing:var(--pc-space-card-padding,var(--pc-resolved-space-inset-spacious,1rem))] data-[size=sm]:[--pc-resolved-card-spacing:var(--pc-space-card-padding,var(--pc-resolved-space-inset,0.75rem))]",
		"[--pc-resolved-card-content-gap:var(--pc-space-card-padding,var(--pc-resolved-space-stack-gap-spacious,1.25rem))] data-[size=sm]:[--pc-resolved-card-content-gap:var(--pc-space-card-padding,var(--pc-resolved-space-stack-gap,0.75rem))]"
	] : s("block transition-colors duration-[var(--pc-motion-duration-control,100ms)] focus-visible:transition-none ease-[var(--pc-motion-ease-reveal)] motion-reduce:transition-none", ce[r === "sm" ? "compact" : r]), se[n ?? "surface"], i === "solid" && (n ? oe[n] : ae), K[i], S === "hidden" && "overflow-hidden", S === "visible" && "overflow-visible", (a || !!o) && le, _), w = {
		"data-pc-ui": "",
		...b && {
			"data-slot": "card",
			"data-size": r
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
function de({ className: e, ...n }) {
	return /* @__PURE__ */ x("div", {
		"data-pc-ui": "",
		"data-slot": "card-header",
		className: t("group/card-header @container/card-header grid auto-rows-min items-start gap-[var(--pc-resolved-space-stack-gap-compact,0.5rem)] rounded-t-[var(--pc-radius-card)] px-(--pc-resolved-card-spacing) [.border-b]:pb-(--pc-resolved-card-spacing) has-data-[slot=card-action]:grid-cols-[1fr_auto] has-data-[slot=card-description]:grid-rows-[auto_auto]", e),
		...n
	});
}
function et({ as: e = "h2", className: n, children: r, ...i }) {
	return /* @__PURE__ */ x(e, {
		"data-slot": "card-title",
		"data-pc-heading": "section",
		className: t("min-w-0 [overflow-wrap:anywhere]", n),
		...i,
		children: r
	});
}
function tt({ className: e, ...t }) {
	return /* @__PURE__ */ x("p", {
		"data-pc-ui": "",
		"data-slot": "card-description",
		"data-pc-heading": "description",
		className: e,
		...t
	});
}
function nt({ className: e, ...n }) {
	return /* @__PURE__ */ x("div", {
		"data-pc-ui": "",
		"data-slot": "card-action",
		className: t("col-start-2 row-span-2 row-start-1 self-start justify-self-end", e),
		...n
	});
}
function q({ className: e, ...n }) {
	return /* @__PURE__ */ x("div", {
		"data-pc-ui": "",
		"data-slot": "card-content",
		className: t("min-w-0 px-(--pc-resolved-card-spacing)", e),
		...n
	});
}
function rt({ className: e, ...n }) {
	return /* @__PURE__ */ x("div", {
		"data-pc-ui": "",
		"data-slot": "card-footer",
		className: t("flex items-center rounded-b-[var(--pc-radius-card)] px-(--pc-resolved-card-spacing) [.border-t]:pt-(--pc-resolved-card-spacing)", e),
		...n
	});
}
// ../ui-foundation/src/lib/Card.tsx
function it({ variant: e = "neutral", ...t }) {
	return /* @__PURE__ */ x(ue, {
		...t,
		variant: e,
		layout: "surface"
	});
}
// ../ui-foundation/src/lib/Panel.tsx
var J = {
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
}, at = (e) => J[e].fontClassName, Y = {
	solid: s("border border-[var(--pc-color-panel-border,var(--pc-resolved-context-surface-border,var(--pc-color-border)))]", "[--pc-resolved-panel-surface:initial] data-[theme=neutral]:[--pc-resolved-panel-surface:var(--pc-color-card,var(--pc-color-muted,var(--pc-resolved-theme-muted-background,var(--pc-resolved-theme-surface))))] [background:var(--pc-color-panel-background,var(--pc-resolved-panel-surface,var(--pc-resolved-theme-surface)))] [--pc-resolved-autofill-backing:var(--pc-color-panel-background,var(--pc-resolved-panel-surface,var(--pc-resolved-theme-surface)))]", "text-[var(--pc-color-panel-foreground,var(--pc-resolved-theme-foreground))] data-[theme=neutral]:text-[var(--pc-color-panel-foreground,var(--pc-color-card-foreground,var(--pc-resolved-theme-foreground)))]"),
	ghost: s("border border-[var(--pc-color-panel-border,var(--pc-color-transparent,var(--pc-internal-cashier-transparent-fallback)))]", "bg-transparent", "text-[var(--pc-color-panel-foreground,var(--pc-resolved-theme-foreground))]"),
	outline: s("border border-[var(--pc-color-panel-border,var(--pc-resolved-context-surface-border,var(--pc-color-border)))]", "[background:var(--pc-color-panel-background,var(--pc-color-outline-surface,transparent))] [--pc-resolved-autofill-backing:var(--pc-color-panel-background,var(--pc-color-outline-surface,transparent))]", "text-[var(--pc-color-panel-foreground,var(--pc-resolved-theme-foreground))]"),
	muted: s("border border-[var(--pc-color-panel-border,var(--pc-color-transparent,var(--pc-internal-cashier-transparent-fallback)))]", "[background:var(--pc-color-panel-background-muted,var(--pc-internal-panel-muted-fill,var(--pc-resolved-context-muted-surface,var(--pc-color-muted,var(--pc-resolved-theme-muted-background,var(--pc-color-surface-weakest))))))]", "[--pc-resolved-autofill-backing:var(--pc-color-panel-background-muted,var(--pc-internal-panel-muted-fill,var(--pc-resolved-context-muted-surface,var(--pc-color-muted,var(--pc-resolved-theme-muted-background,var(--pc-color-surface-weakest))))))]", "text-[var(--pc-color-panel-foreground,var(--pc-resolved-theme-foreground))]")
}, X = "calc(var(--pc-panel-edge-inset, 0px) + var(--pc-panel-extra-inset, 0px))", ot = (e) => {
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
		...t.blockStart ? { paddingBlockStart: X } : {},
		...t.blockEnd ? { paddingBlockEnd: X } : {},
		...t.inlineStart ? { paddingInlineStart: X } : {},
		...t.inlineEnd ? { paddingInlineEnd: X } : {}
	};
};
function st({ children: e, size: n = "md", spacing: r = "default", inset: i, insetSize: a, fill: o = !1, fillMode: u = "full", grow: d = !1, scroll: f = !1, rounded: p = !1, variant: m, appearance: h = "solid", chrome: g = !0, dataTheme: _, inheritTheme: v = !1, as: y = "section", id: b, role: S, ariaLabel: C, ariaDescribedBy: w, ariaLabelledBy: T, className: E, style: D, ...ee }) {
	let O;
	O = v ? void 0 : _ === void 0 ? c(m) ?? "neutral" : _ ?? void 0;
	let k = J[n], A = ot(i), j = A ? {
		...A,
		...D
	} : D, M = r === "flush" ? s("gap-0 p-0", "[--pc-panel-edge-inset:0px]", "[--pc-panel-edge-offset:0px]") : s(k.gapDefaultClassName, r === "compact" ? k.compactPaddingDefaultClassName : k.paddingDefaultClassName, "gap-[var(--pc-space-panel-gap,var(--pc-internal-panel-gap-default))]", "[--pc-resolved-panel-padding:var(--pc-space-panel-padding,var(--pc-internal-panel-padding-default))]", "p-(--pc-resolved-panel-padding)", "[--pc-panel-edge-inset:var(--pc-resolved-panel-padding)]", "[--pc-panel-edge-offset:calc(-1*var(--pc-resolved-panel-padding))]"), N = (() => {
		if (o) return u === "max" ? s("max-h-full w-full min-h-0 min-w-0", d && "flex-1", !f && "overflow-hidden") : s("h-full w-full min-h-0 min-w-0", d && "flex-1");
	})(), P = f ? "overflow-y-auto scroll-fade-y [scrollbar-gutter:stable]" : void 0, F = p ? "rounded-[var(--pc-radius-workspace-main,var(--pc-radius-3xl))]" : k.roundingClassName, I = t("flex flex-col", l("panel"), M, i && J[a ?? n].extraInsetClassName, N, P, g ? F : "rounded-none", k.fontClassName, "font-[family-name:var(--pc-font-panel-family,inherit)] leading-[var(--pc-font-panel-line-height,1.25rem)] tracking-[var(--pc-font-panel-letter-spacing,normal)] font-[number:var(--pc-font-panel-weight,400)]", g && Y[h], E);
	return x(y === "article" ? "article" : y === "div" ? "div" : "section", {
		"data-pc-ui": "",
		"data-theme": O,
		"data-pc-appearance": h,
		className: I,
		id: b,
		role: S,
		style: j,
		"aria-label": C,
		"aria-describedby": w,
		"aria-labelledby": T,
		...ee,
		children: e
	});
}
function Z({ children: e, fill: t = !1, className: n, dataPcPart: r, ...i }) {
	let a = i["data-pc-part"];
	return /* @__PURE__ */ x("div", {
		"data-pc-ui": "",
		...i,
		"data-pc-part": r ?? a,
		className: s("w-full min-w-0", t && "flex flex-1 min-h-0 flex-col", n),
		children: e
	});
}
// ../ui-foundation/src/lib/useLogoTone.ts
var Q = /* @__PURE__ */ new WeakMap(), ct = (e, t, n) => {
	let r = Q.get(e);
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
		}, Q.set(e, r);
	}
	let { callbacks: i, observer: a } = r;
	return i.add(n), () => {
		i.delete(n), i.size > 0 || (a.disconnect(), Q.delete(e));
	};
};
function lt(e, t, r, i, { preferRenderedSurface: a = !1 } = {}) {
	let s = y(null), [c, l] = b(null);
	return n(() => {
		let n = e?.ownerDocument.defaultView;
		if (!e || !n || t) return;
		let i = e.ownerDocument, c = null, u = !1, d = () => {
			if (u) return;
			let t = o(e, {
				tokenName: r,
				preferRenderedSurface: a
			});
			s.current = e, l((n) => n?.host === e && n.tone === t ? n : {
				host: e,
				tone: t
			});
		}, f = () => {
			u || c !== null || (c = n.requestAnimationFrame(() => {
				c = null, d();
			}));
		}, p = () => {
			let t = new n.MutationObserver(f), r = [];
			for (let n = e; n; n = n.parentElement) r.push(n), t.observe(n, { attributes: !0 }), n.addEventListener("pc-cashier-theme-refresh", f);
			let a = ct(i.head, n, f), o = e.closest("[data-pc-colour-mode],.pc-cashier__root") ?? r.filter((e) => e.hasAttribute("data-pc-ui")).pop(), s = o && ct(o, n, f), c = (e) => {
				e.target instanceof n.HTMLLinkElement && e.target.rel === "stylesheet" && f();
			}, l = typeof n.ResizeObserver == "function" ? new n.ResizeObserver(f) : null;
			for (let e of r) l?.observe(e);
			let u = typeof n.matchMedia == "function" ? n.matchMedia("(prefers-color-scheme: dark)") : null;
			return u?.addEventListener("change", f), n.addEventListener("resize", f), i.addEventListener("load", c, !0), d(), () => {
				t.disconnect(), a(), s?.(), l?.disconnect(), u?.removeEventListener("change", f), n.removeEventListener("resize", f), i.removeEventListener("load", c, !0);
				for (let e of r) e.removeEventListener("pc-cashier-theme-refresh", f);
			};
		}, m;
		return a && s.current !== e && e.closest(".pc-ui__drawer") ? c = n.requestAnimationFrame(() => {
			c = n.requestAnimationFrame(() => {
				c = null, u || (m = p());
			});
		}) : m = p(), () => {
			u = !0, c !== null && n.cancelAnimationFrame(c), m?.();
		};
	}, [
		e,
		t,
		a,
		i,
		r
	]), t || (c && c.host === e ? c.tone : null);
}
// ../ui-foundation/src/lib/RandomShape.tsx
var ut = [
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
], dt = {
	compact: "h-6 w-6",
	default: "h-8 w-8",
	large: "h-12 w-12"
}, en = {
	compact: "text-xs",
	default: "text-lg",
	large: "text-2xl"
}, tn = (e) => {
	let t = 0;
	for (let n = 0; n < e.length; n += 1) t = t * 31 + e.charCodeAt(n) | 0;
	return Math.abs(t);
}, nn = (e) => {
	let t = e?.trim() ?? "";
	return t ? t.slice(0, 2).toUpperCase() : "";
}, rn = (e, { minCoordinate: t, maxCoordinate: n }) => {
	let r = Math.min(48 / (n - 50), 48 / (50 - t));
	return Math.min(e, r);
};
function an({ seed: e, ariaLabel: t, scale: n = 1, size: r, initials: i, tone: a = "secondary" }) {
	let o = ut[tn(e) % ut.length], c = o.render, l = n > 0 ? rn(n, o) : 1, u = l === 1 ? void 0 : `translate(50 50) scale(${String(l)}) translate(-50 -50)`, d = !t, f = nn(i), p = f.length > 0, m = r ? dt[r] : "h-full w-full", h = r ? en[r] : "text-base", g = "var(--pc-resolved-theme-foreground)";
	a === "primary" && (g = "var(--pc-color-brand)"), a === "surface" && (g = "var(--pc-resolved-theme-surface)");
	let _ = "text-[var(--pc-resolved-theme-surface)]";
	a === "primary" && (_ = "text-[var(--pc-resolved-theme-action-background)]"), a === "surface" && (_ = "text-[var(--pc-resolved-theme-foreground)]");
	let v = s("relative flex items-center justify-center", _, m);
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
			className: s("absolute inset-0 flex items-center justify-center", "font-normal uppercase", h),
			"aria-hidden": "true",
			children: f
		})]
	});
}
// ../ui-foundation/src/lib/LogoMark.tsx
var on = .64, sn = 1 / on, cn = .85 / on, ln = .84 / on, un = 1 / on, dn = 1.25, er = 1.6, tr = 1.12, nr = 1.18, rr = .6, ir = .45, ar = 1.12, or = 1.18, sr = 1.22, cr = 1.28, lr = ["compact-default", "compact-dark"], ur = {
	full: "h-[var(--pc-size-logo-mark-surface-image,var(--pc-size-logo-mark-image,100%))] w-[var(--pc-size-logo-mark-surface-image,var(--pc-size-logo-mark-image,100%))]",
	contained: "h-[var(--pc-size-logo-mark-surface-image,var(--pc-size-logo-mark-image,85%))] w-[var(--pc-size-logo-mark-surface-image,var(--pc-size-logo-mark-image,85%))]"
}, $ = {
	grid: "h-[var(--pc-size-logo-mark-surface-height,var(--pc-size-logo-mark-height,42%))] w-[var(--pc-size-logo-mark-surface-width,var(--pc-size-logo-mark-width,100%))] max-w-[var(--pc-size-logo-mark-surface-max-width,var(--pc-size-logo-mark-max-width,55%))] @md:h-[var(--pc-size-logo-mark-surface-height,var(--pc-size-logo-mark-height,45%))]",
	inline: "h-[var(--pc-size-logo-mark-surface-height,var(--pc-size-logo-mark-height,2rem))] w-[var(--pc-size-logo-mark-surface-width,var(--pc-size-logo-mark-width,2rem))] flex-shrink-0",
	inlineCompact: "h-[var(--pc-size-logo-mark-surface-height,var(--pc-size-logo-mark-height,1.25rem))] w-[var(--pc-size-logo-mark-surface-width,var(--pc-size-logo-mark-width,1.25rem))] flex-shrink-0",
	compact: "h-[var(--pc-size-logo-mark-surface-height,var(--pc-size-logo-mark-height,2.5rem))] w-[var(--pc-size-logo-mark-surface-width,var(--pc-size-logo-mark-width,2.5rem))] flex-shrink-0",
	list: "h-[var(--pc-size-logo-mark-surface-height,var(--pc-size-logo-mark-height,2.25rem))] w-[var(--pc-size-logo-mark-surface-width,var(--pc-size-logo-mark-width,2.25rem))] @sm:h-[var(--pc-size-logo-mark-surface-height,var(--pc-size-logo-mark-height,3rem))] @sm:w-[var(--pc-size-logo-mark-surface-width,var(--pc-size-logo-mark-width,3rem))] @xl:h-[var(--pc-size-logo-mark-surface-height,var(--pc-size-logo-mark-height,4rem))] @xl:w-[var(--pc-size-logo-mark-surface-width,var(--pc-size-logo-mark-width,4rem))] @3xl:h-[var(--pc-size-logo-mark-surface-height,var(--pc-size-logo-mark-height,4rem))] @3xl:w-[var(--pc-size-logo-mark-surface-width,var(--pc-size-logo-mark-width,4rem))] flex-shrink-0",
	stuck: "group-data-[stuck=true]:h-[var(--pc-size-logo-mark-surface-height,var(--pc-size-logo-mark-height,1.25rem))] group-data-[stuck=true]:w-[var(--pc-size-logo-mark-surface-width,var(--pc-size-logo-mark-width,1.25rem))] @md:group-data-[stuck=true]:h-[var(--pc-size-logo-mark-surface-height,var(--pc-size-logo-mark-height,2rem))] @md:group-data-[stuck=true]:w-[var(--pc-size-logo-mark-surface-width,var(--pc-size-logo-mark-width,2rem))]"
}, dr = (e, t, n) => {
	if (!e) return [];
	if (typeof e == "string") return [e];
	let r = e, i = t === "dark" ? "dark" : "default", a = t === "dark" ? "default" : "dark", o = (n ? [
		t === "dark" ? "compact-dark" : "compact-default",
		t === "dark" ? "compact-default" : "compact-dark",
		i,
		a
	] : [i, a]).map((e) => r[e]).filter((e) => !!e), s = Object.entries(r).filter((e) => typeof e[1] == "string" && e[1].length > 0).filter(([e]) => n || !lr.includes(e)).map(([, e]) => e), c = [...o, ...s], l = /* @__PURE__ */ new Set();
	return c.filter((e) => !l.has(e) && (l.add(e), !0));
}, ei = ({ layout: e = "list", compact: t = !1, stuck: n = !1 } = {}) => n || e === "inline" ? ur.full : ur.contained, ti = ({ layout: e = "list", compact: t = !1, stuck: n = !1 } = {}) => {
	let r = e === "grid" ? $.grid : e === "inline" ? t ? $.inlineCompact : $.inline : t ? $.compact : $.list;
	return s("flex items-center justify-center", "[background:var(--pc-color-logo-mark-surface-background,var(--pc-color-logo-mark-background,transparent))]", "text-[var(--pc-color-logo-mark-surface-foreground,var(--pc-color-logo-mark-foreground,var(--pc-resolved-theme-foreground)))]", "rounded-[var(--pc-radius-logo-mark-surface,var(--pc-radius-logo-mark,var(--pc-radius-lg)))]", "ring-inset ring-[length:var(--pc-size-logo-mark-surface-border-width,var(--pc-size-logo-mark-border-width,1px))] ring-[var(--pc-color-logo-mark-surface-border,var(--pc-color-logo-mark-border,transparent))]", r, n && $.stuck);
};
function ni({ as: e = "div", id: t, logo: n, alt: r, seed: i, className: a, contentClassName: o, rootAttributes: c, tone: u, layout: d = "list", compact: f = !1, balanceLogo: p = !0, stuck: m = !1, stablePresentation: g = !1, content: _ }) {
	let [y, S] = b(null), C = lt(y, typeof n == "object" && n && _ == null ? u : u ?? "default", void 0, void 0, { preferRenderedSurface: !0 }), w = d === "grid", T = p && !g && !w && !m, E = ei({
		layout: d,
		compact: f,
		stuck: m
	}), D = m ? un : f ? sn : w ? cn : ln, ee = ti({
		layout: d,
		compact: f,
		stuck: m
	}), O = typeof n == "object" && !!n && C === null, k = v(() => O ? [] : dr(n, C ?? "default", f), [
		f,
		n,
		O,
		C
	]), A = v(() => JSON.stringify(k), [k]), [j, M] = b({
		key: "",
		values: []
	}), N = v(() => {
		let e = j.key === A ? j.values : [];
		return k.find((t) => !e.includes(t));
	}, [
		A,
		j,
		k
	]), [P, F] = b(null), I = h((e) => {
		if (!T) return 1;
		let { naturalWidth: t, naturalHeight: n } = e;
		if (!t || !n) return 1;
		let r = n / t;
		return r >= er ? nr : r >= dn ? tr : r <= ir ? f ? cr : or : r <= rr ? f ? sr : ar : 1;
	}, [f, T]), L = N ? [
		N,
		T ? "balanced" : "static",
		f ? "compact" : "regular"
	].join("-") : "logo-fallback", te = P === L ? "opacity-[var(--pc-opacity-logo-mark-surface-image,var(--pc-opacity-logo-mark-image,1))]" : "opacity-0", R = h((e) => {
		let t = I(e);
		e.style.transform = t === 1 ? "" : `scale(${String(t)})`, F(L);
	}, [I, L]), z = h((e) => {
		e && e.complete && e.naturalWidth !== 0 && R(e);
	}, [R]), B = h((e) => {
		R(e.currentTarget);
	}, [R]), V = h((e) => {
		let t = e.currentTarget, n = t.getAttribute("src") || t.currentSrc || t.src;
		n && (F(null), M((e) => {
			let t = A, r = e.key === t ? e.values : [], i = N ?? n;
			return r.includes(i) ? e : {
				key: t,
				values: [...r, i]
			};
		}));
	}, [A, N]), H = _;
	return H ??= N ? /* @__PURE__ */ x("img", {
		"data-pc-ui": "",
		ref: z,
		src: N,
		alt: r ?? "",
		"data-slot": "logo-mark-image",
		className: s("block object-contain origin-center", E, o, "transition-opacity duration-[var(--pc-motion-duration-feedback,120ms)] ease-out motion-reduce:transition-none", te),
		loading: g ? "eager" : "lazy",
		decoding: "async",
		onLoad: B,
		onError: V
	}, L) : O ? /* @__PURE__ */ x("span", {
		"data-pc-ui": "",
		"aria-hidden": "true",
		"data-slot": "logo-mark-placeholder",
		className: s(E, o)
	}) : /* @__PURE__ */ x("span", {
		"data-pc-ui": "",
		className: s(E, o),
		children: /* @__PURE__ */ x(an, {
			seed: i,
			ariaLabel: r,
			scale: D
		})
	}), /* @__PURE__ */ x(e, {
		...c,
		id: t,
		ref: S,
		"data-pc-ui": "",
		"data-slot": "logo-mark",
		className: s(l("logoMark"), ee, c?.className, a),
		children: H
	});
}
// ../ui-foundation/src/lib/InteractivePrompt.tsx
var ri = {
	lg: "[--pc-internal-prompt-media-width:2.25rem] [--pc-internal-prompt-media-height:2.25rem]",
	logo: s("[--pc-internal-prompt-media-width:var(--pc-size-logo-mark-surface-width,var(--pc-size-logo-mark-width,2.25rem))]", "[--pc-internal-prompt-media-height:var(--pc-size-logo-mark-surface-height,var(--pc-size-logo-mark-height,2.25rem))]", "[--pc-internal-prompt-media-image:var(--pc-size-logo-mark-surface-image,85%)]")
}, ii = {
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
}, li = "text-[var(--pc-color-interactive-prompt-foreground,var(--pc-internal-prompt-panel-foreground,var(--pc-resolved-theme-foreground)))]", ui = "text-[var(--pc-color-interactive-prompt-muted-foreground,var(--pc-resolved-context-tinted-foreground,var(--pc-color-foreground-muted)))]", di = "border-[var(--pc-color-interactive-prompt-border,var(--pc-internal-prompt-panel-border,var(--pc-resolved-context-surface-border,var(--pc-color-border))))]", ea = s("pc-ui__panel", "[--pc-internal-prompt-panel-background:var(--pc-color-panel-background)]", "data-[pc-appearance=muted]:[--pc-internal-prompt-panel-background:var(--pc-color-panel-background-muted,var(--pc-color-panel-background,var(--pc-resolved-context-muted-surface)))]", "[--pc-internal-prompt-panel-border:var(--pc-color-panel-border)]", "[--pc-internal-prompt-panel-foreground:var(--pc-color-panel-foreground)]", "font-[family-name:var(--pc-font-panel-family,inherit)] tracking-[var(--pc-font-panel-letter-spacing,normal)] font-[number:var(--pc-font-panel-weight,400)]"), ta = "M32 31C23 36 13 44 5 48Q2.5 50 5 52C13 56 23 64 32 69", na = "leading-[var(--pc-font-panel-line-height,1.25rem)]";
function ra({ className: e, title: n, titleText: r, messageId: i, body: o, meta: c, icon: u, graphicSize: d = "sm", iconSlotClassName: f, trailingVisual: p, footer: m, actions: h = [], actionsOffsetClassName: g, compact: v = !1, tone: y = "neutral", colourContext: b, appearance: C = "solid", size: w = "lg", notification: T }) {
	let E = _(), D = v ? ai[w] : w, ee = Array.from((typeof n == "string" ? n : r ?? "").trim()).length > 16 ? ai[D] : D, O = h.length > 0, k = !!u, A = k && d !== "sm", j = T?.variant ?? (y === "default" ? "neutral" : y), M = y === "primary" || y === "secondary" ? `${y}-tinted` : j, N = b ?? M, P = y === "danger" ? "alert" : "status", F = !T && y === "danger" ? "text-[var(--pc-color-interactive-prompt-foreground,var(--pc-color-destructive-ink))]" : li, I = y === "danger" ? "text-[var(--pc-color-interactive-prompt-muted-foreground,var(--pc-color-destructive-ink))]" : ui, R = T ? "pc-notification-inset" : s("px-[var(--pc-internal-prompt-inline-inset)] py-[var(--pc-internal-prompt-block-inset)]", ii[D]);
	return /* @__PURE__ */ x("div", {
		"data-pc-ui": "",
		"data-interactive-prompt": T ? void 0 : "true",
		"data-theme": T ? void 0 : N,
		"data-compact": v ? "true" : void 0,
		className: t("@container/interactive-prompt w-full min-w-0 max-w-full", e),
		children: /* @__PURE__ */ S("section", {
			"data-pc-ui": "",
			"data-slot": T ? "notification-shell" : "interactive-prompt-shell",
			"data-pc-variant": j,
			"aria-labelledby": n ? `${E}-title` : void 0,
			className: s("relative", l("interactivePrompt")),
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
			}), /* @__PURE__ */ x(it, {
				"data-slot": T ? "notification-card" : "interactive-prompt-card",
				"data-theme": T?.variant,
				variant: "surface",
				appearance: C,
				size: "flush",
				className: t("relative w-full min-w-0 max-w-full rounded-[var(--pc-radius-panel,var(--pc-radius-3xl))] border text-sm", T ? ea : "text-start", "outline outline-1 outline-offset-0 outline-[var(--pc-color-interactive-prompt-outline,transparent)]", si[C], T && C === "muted" ? di : ci[C], F),
				children: /* @__PURE__ */ S("div", {
					"data-pc-ui": "",
					"data-graphic-layout": A ? "list" : void 0,
					className: t("w-full min-w-0 max-w-full", A ? s(te({ size: "sm" }), "grid grid-cols-[var(--pc-internal-prompt-media-width)_minmax(0,1fr)] gap-y-3 border-0", ri[d]) : R, F),
					children: [/* @__PURE__ */ x("div", {
						"data-pc-ui": "",
						id: i,
						role: T ? void 0 : P,
						"aria-atomic": !T || void 0,
						className: A ? "col-span-full min-w-0 [column-gap:inherit]" : void 0,
						children: /* @__PURE__ */ x(L, {
							as: "div",
							container: !1,
							flush: !0,
							size: "sm",
							appearance: "ghost",
							className: s("[--pc-color-toolbar-foreground:var(--pc-color-interactive-prompt-foreground,var(--pc-resolved-theme-foreground))] [--pc-color-toolbar-muted-foreground:var(--pc-color-interactive-prompt-muted-foreground,var(--pc-resolved-context-tinted-foreground,var(--pc-color-foreground-muted)))]", A && "gap-x-[inherit] [&>[data-slot=toolbar-layout]]:gap-x-[inherit]"),
							leadingClassName: A ? "items-center gap-x-[inherit]" : "gap-2.5 items-start",
							leadingVisual: u,
							leadingVisualClassName: t(A ? s("h-[var(--pc-internal-prompt-media-height)] w-[var(--pc-internal-prompt-media-width)]", "[&>img]:size-[var(--pc-internal-prompt-media-image,85%)]", "[&>svg]:size-[var(--pc-internal-prompt-media-image,85%)]") : "mt-0.5 h-4 w-4 self-start", F, f),
							leadingContentClassName: "gap-0.5",
							headline: n,
							headlineId: `${E}-title`,
							headlineClassName: t(oi[ee], "font-medium leading-5 tracking-normal break-words text-pretty", F),
							subheader: o,
							subheaderClassName: s("break-words text-pretty", T ? s(at(D), na, F) : s("max-w-[60ch] text-sm leading-6", I)),
							secondaryActions: c ? /* @__PURE__ */ x("div", {
								"data-pc-ui": "",
								className: "flex min-w-0 flex-wrap items-center gap-2 [&_a]:underline [&_a]:underline-offset-2",
								children: c
							}) : void 0,
							actions: p,
							actionsAlign: "start"
						})
					}), (O || m) && /* @__PURE__ */ S("div", {
						"data-pc-ui": "",
						"data-slot": "interactive-prompt-actions",
						className: t("min-w-0", A ? "col-start-2" : "mt-3", k && !A && "ms-6.5", k && g),
						children: [m && /* @__PURE__ */ x("div", {
							"data-pc-ui": "",
							"data-slot": "interactive-prompt-footer",
							className: O ? "pb-3" : void 0,
							children: m
						}), O && /* @__PURE__ */ x("div", {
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
	return /* @__PURE__ */ x(ni, {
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
function ua({ className: e, graphicSize: t, notification: n, ...r }) {
	let i = t ?? (n && !r.actions?.length ? "sm" : "lg");
	return /* @__PURE__ */ x(ra, {
		...r,
		notification: n,
		graphicSize: i,
		className: s(i === "logo" && sa(), e)
	});
}
// ../cashier-ui/src/PaymentNotificationView.tsx
var da = m(() => import("./markdown-DpKBfDug.js").then((e) => e.t)), eo = "[&_:is(p,li)]:text-[length:var(--pc-font-payment-notification-size,0.875rem)] [&_:is(p,li)]:leading-[var(--pc-font-payment-notification-line-height,1.25rem)]";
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
export { H as A, R as C, G as D, W as E, E as M, B as O, et as S, U as T, nt as _, la as a, rt as b, ni as c, dr as d, lt as f, ue as g, it as h, ua as i, ne as j, ie as k, ei as l, Z as m, eo as n, ca as o, st as p, to as r, sa as s, no as t, ti as u, q as v, re as w, de as x, tt as y };
