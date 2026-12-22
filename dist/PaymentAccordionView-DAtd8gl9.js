/* CASHIER_CORE_CRYPTO_SELECT=0 */
import { D as e, V as t, w as n } from "./CSPContext-jfok9xnc.js";
import { Q as r, W as i, b as a, et as o, nt as s, o as c, rt as l, tt as u } from "./CircularProgress-DVCsKxVh.js";
import { Bi as d, Oi as f, Wn as p, gr as m, i as h, ki as g, r as _, tr as v, x as y } from "./useCopyToClipboard-BWwe7RKP.js";
import { C as b, D as x, E as S, M as C, N as w, O as ee, T as te, j as T, k as ne, p as re, w as E } from "./previewScope-BxjzohO3.js";
import { a as D, c as O } from "./uiTheme-DR0kLFuk.js";
import { Children as k, Fragment as ie, forwardRef as A, useCallback as ae, useId as oe, useLayoutEffect as se, useRef as j, useState as ce } from "react";
import { Fragment as M, jsx as N, jsxs as P } from "react/jsx-runtime";
// ../ui-foundation/src/lib/adopted/Badge.tsx
var le = C("h-5 gap-1 rounded-[var(--pc-radius-tag,var(--pc-radius-3xl))] border border-transparent px-2 py-0.5 text-xs font-medium transition-[background-color,color] duration-[var(--pc-motion-duration-control,100ms)] motion-reduce:transition-none has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&>svg]:size-3! group/badge inline-flex w-fit shrink-0 items-center justify-center overflow-hidden whitespace-nowrap focus-visible:border-[var(--pc-color-input-focus-ring)] focus-visible:ring-[3px] focus-visible:ring-[var(--pc-color-input-focus-ring)] aria-invalid:border-[var(--pc-color-destructive,var(--pc-color-destructive-ink))] aria-invalid:ring-[var(--pc-color-input-invalid-focus-ring)] [&>svg]:pointer-events-none", {
	variants: { variant: {
		default: "bg-[var(--pc-color-primary,var(--pc-resolved-theme-action-background))] text-[var(--pc-color-primary-foreground,var(--pc-resolved-theme-action-foreground))] [a]:hover:bg-[color-mix(in_srgb,var(--pc-color-primary,var(--pc-resolved-theme-action-background))_80%,transparent)]",
		secondary: "bg-[var(--pc-color-secondary,var(--pc-resolved-theme-supporting-background))] text-[var(--pc-color-secondary-foreground,var(--pc-resolved-theme-supporting-foreground))] [a]:hover:bg-[color-mix(in_srgb,var(--pc-color-secondary,var(--pc-resolved-theme-supporting-background))_80%,transparent)]",
		destructive: "bg-[var(--pc-resolved-context-background)] [a]:hover:bg-[var(--pc-resolved-context-hover)] focus-visible:ring-[var(--pc-resolved-context-focus)] text-[var(--pc-resolved-semantic-ink,var(--pc-resolved-context-foreground))]",
		outline: "border-[color-mix(in_srgb,var(--pc-color-border),var(--pc-resolved-theme-foreground)_45%)] text-[var(--pc-resolved-theme-foreground)] data-[semantic-tone]:text-[var(--pc-resolved-semantic-ink,var(--pc-resolved-theme-foreground))] [a]:hover:bg-[var(--pc-resolved-theme-muted-background)] [a]:hover:text-[var(--pc-color-muted-foreground,var(--pc-color-foreground-muted))]",
		ghost: "hover:bg-[var(--pc-resolved-theme-muted-background)] hover:text-[var(--pc-color-muted-foreground,var(--pc-color-foreground-muted))] dark:hover:bg-[color-mix(in_srgb,var(--pc-resolved-theme-muted-background)_50%,transparent)]",
		link: "text-[var(--pc-color-primary,var(--pc-resolved-theme-action-background))] underline-offset-4 hover:underline"
	} },
	defaultVariants: { variant: "default" }
});
function ue({ className: e, variant: t = "default", render: n, ...r }) {
	return w({
		defaultTagName: "span",
		props: d({
			"data-pc-ui": "",
			"data-semantic-tone": t === "destructive" ? "danger" : void 0,
			className: g(le({ variant: t }), e)
		}, r),
		render: n,
		state: {
			slot: "badge",
			variant: t
		}
	});
}
// ../ui-foundation/src/lib/ItemInteraction.tsx
var de = [
	"button",
	"a[href]",
	"input",
	"select",
	"textarea",
	"summary",
	"[contenteditable]:not([contenteditable=\"false\"])",
	...[
		"button",
		"link",
		"checkbox",
		"switch",
		"radio",
		"combobox",
		"slider",
		"spinbutton",
		"textbox",
		"treeitem",
		"menuitem",
		"menuitemcheckbox",
		"menuitemradio",
		"option"
	].map((e) => `[role="${e}"]`)
].join(",");
function et(e, t) {
	if (e.defaultPrevented) return;
	let n = e.target;
	if (n instanceof Element) {
		if (n.closest(de)) return;
		let e = n.closest("label");
		if (e instanceof HTMLLabelElement && e.control) return;
	}
	let r = e.currentTarget.ownerDocument.getSelection();
	r && !r.isCollapsed && e.currentTarget.contains(r.anchorNode) || e.currentTarget.querySelector(":scope > button[data-item-activation]")?.matches(":disabled") || t();
}
var tt = A(function({ label: e, labelledBy: t, expanded: n, controls: r, disabled: i, className: a, onSelect: o, onClick: s, ...c }, l) {
	return /* @__PURE__ */ N("button", {
		...c,
		ref: l,
		type: "button",
		"data-pc-ui": "",
		"data-item-activation": "",
		"data-slot": c["data-slot"] ?? "selection-surface-control",
		"data-pc-part": c["data-pc-part"] ?? "selection-control",
		"aria-label": e ?? c["aria-label"],
		"aria-labelledby": e ? void 0 : t ?? c["aria-labelledby"],
		"aria-expanded": n ?? c["aria-expanded"],
		"aria-controls": r ?? c["aria-controls"],
		"aria-disabled": i ?? c["aria-disabled"],
		disabled: i,
		className: g("absolute inset-0 -z-[1] h-full w-full cursor-inherit rounded-[inherit] border-0 bg-transparent p-0 focus-visible:outline-solid focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--pc-color-ring,var(--pc-color-input-focus-border,var(--pc-resolved-theme-foreground)))]", a),
		onClick: (e) => {
			s?.(e), e.defaultPrevented || (e.stopPropagation(), o?.(e));
		}
	});
});
// ../ui-foundation/src/lib/icons/PresentIcon.tsx
function nt({ className: e, strokeWidth: t = p }) {
	return /* @__PURE__ */ N(v, {
		"data-pc-ui": "",
		size: 20,
		"aria-hidden": "true",
		focusable: "false",
		className: e,
		strokeWidth: t,
		"data-testid": "present-icon"
	});
}
// ../ui-foundation/src/lib/icons/SwitchArrowsIcon.tsx
function F({ className: e, strokeWidth: t = p }) {
	return /* @__PURE__ */ N(m, {
		"data-pc-ui": "",
		size: 24,
		"aria-hidden": "true",
		focusable: "false",
		className: e,
		strokeWidth: t
	});
}
// ../ui-foundation/src/lib/LinearProgress.tsx
var I = {
	xl: "h-4",
	lg: "h-3.5",
	md: "h-3",
	sm: "h-2",
	xs: "h-1.5"
}, rt = {
	neutral: f("[--pc-linear-progress-surface:var(--pc-resolved-theme-supporting-background)]", "[--pc-linear-progress-text:var(--pc-resolved-theme-supporting-foreground)]"),
	secondary: f("[--pc-linear-progress-surface:var(--pc-color-secondary,var(--pc-resolved-theme-secondary-background,var(--pc-resolved-theme-supporting-background)))]", "[--pc-linear-progress-text:var(--pc-color-secondary-foreground,var(--pc-resolved-theme-secondary-foreground,var(--pc-resolved-theme-supporting-foreground)))]"),
	primary: f("[--pc-linear-progress-surface:var(--pc-color-primary,var(--pc-resolved-theme-action-background))]", "[--pc-linear-progress-text:var(--pc-color-primary-foreground,var(--pc-resolved-theme-action-foreground))]"),
	success: f("[--pc-linear-progress-surface:var(--pc-color-success-accent,var(--pc-internal-cashier-success-accent-fallback))]", "[--pc-linear-progress-text:var(--pc-color-success-accent-foreground,var(--pc-internal-cashier-success-accent-foreground-fallback))]"),
	danger: f("[--pc-linear-progress-surface:var(--pc-color-destructive)]", "[--pc-linear-progress-text:var(--pc-color-destructive-foreground)]"),
	warning: f("[--pc-linear-progress-surface:var(--pc-color-warning-accent)]", "[--pc-linear-progress-text:var(--pc-color-warning-accent-foreground)]"),
	info: f("[--pc-linear-progress-surface:var(--pc-color-info-accent)]", "[--pc-linear-progress-text:var(--pc-color-info-accent-foreground)]")
}, L = (e, t, n) => Math.min(Math.max(e, t), n), it = (e) => Number.isFinite(e) ? Math.max(Math.trunc(e ?? 1), 1) : 1, at = (e, t) => Number.isFinite(e) ? L(Math.trunc(e ?? 0), 0, Math.max(t - 1, 0)) : 0, ot = ({ stepCount: e = 1, currentStepIndex: t = 0, showInitialFill: n = !1 }) => {
	let r = it(e), i = at(t, r);
	return r <= 1 ? 100 : L(n ? (i + 1) / r * 100 : i / (r - 1) * 100, 0, 100);
};
function st({ mode: e = "determinate", size: t = "md", variant: n = "default", trackTone: r = "neutral", inheritTheme: i = !1, stepCount: a = 1, currentStepIndex: o = 0, showInitialFill: s = !1, showPercentageLabel: c = !1, rangeLabelsColour: l = "muted", rangeLabels: u, id: d, ariaLabel: p, ariaLabelledBy: m, ariaDescribedBy: h }) {
	let _ = i ? void 0 : y(n), v = _ ? rt[_] : void 0, b = "[background:var(--pc-color-progress-bar-fill,var(--pc-linear-progress-surface,var(--pc-resolved-theme-surface)))]", x = r === "depth" ? "[background:var(--pc-color-progress-bar-track,color-mix(in_srgb,var(--pc-resolved-theme-supporting-background)_85%,var(--pc-resolved-theme-supporting-foreground)))]" : "[background:var(--pc-color-progress-bar-track,var(--pc-resolved-theme-supporting-background))]", S = e === "indeterminate", C = S ? void 0 : ot({
		stepCount: a,
		currentStepIndex: o,
		showInitialFill: s
	}), w = C === void 0 ? void 0 : `${C.toFixed(2)}%`, ee = !S && C !== void 0 && C <= 0, te = C !== void 0 && C > 0 && C < 100, T = C === void 0 ? void 0 : Math.round(C), ne = c && !S && T !== void 0 && T < 100, re = u !== void 0 && !S && C !== void 0, E = ne ? `${String(T)}%` : null, O = ne ? E ?? void 0 : void 0;
	return /* @__PURE__ */ P("div", {
		"data-pc-ui": "",
		id: d,
		role: "progressbar",
		"data-slot": "linear-progress",
		"data-mode": e,
		"data-size": t,
		"data-track-tone": r,
		"aria-label": p,
		"aria-labelledby": m,
		"aria-describedby": h,
		"aria-valuemin": S ? void 0 : 0,
		"aria-valuemax": S ? void 0 : 100,
		"aria-valuenow": C === void 0 ? void 0 : Math.round(C),
		className: "block w-full overflow-visible",
		children: [/* @__PURE__ */ P("div", {
			"data-pc-ui": "",
			"data-slot": "linear-progress-bar",
			"data-pc-variant": _,
			className: f(D("progressBar"), "relative block w-full overflow-visible", v),
			children: [/* @__PURE__ */ N("div", {
				"data-pc-ui": "",
				"data-slot": "linear-progress-track",
				className: f("relative w-full overflow-hidden rounded-[var(--pc-radius-full)]", "[box-shadow:inset_0_0_0_1px_var(--pc-color-progress-bar-border,var(--pc-linear-progress-border,transparent))]", ee ? "[background:transparent]" : x, I[t]),
				children: /* @__PURE__ */ N("span", {
					"data-pc-ui": "",
					"aria-hidden": "true",
					"data-slot": "linear-progress-fill",
					"data-mode": e,
					className: g(f("block h-full", b, "will-change-[transform,width]", te ? "rounded-r-[var(--pc-radius-full)]" : void 0), S ? f("absolute inset-y-0 left-0 w-[36%]", "rounded-[var(--pc-radius-full)]", "motion-safe:animate-[pc-linear-progress-indeterminate_1.4s_ease-in-out_infinite] motion-reduce:animate-none") : "transition-[width] duration-[var(--pc-motion-duration-content,160ms)] ease-[var(--pc-motion-ease-reveal)]"),
					style: w ? { width: w } : void 0
				})
			}), ne && /* @__PURE__ */ N("span", {
				"data-pc-ui": "",
				"aria-hidden": "true",
				"data-slot": "linear-progress-percentage-label",
				className: f("pointer-events-none absolute top-1/2 z-[1]", "-translate-x-1/2 -translate-y-1/2", "rounded-[var(--pc-radius-full)] px-1 py-px", "whitespace-nowrap text-[0.625rem] font-medium leading-none", b, "text-[var(--pc-color-progress-bar-foreground,var(--pc-linear-progress-text,var(--pc-resolved-theme-foreground)))]", "transition-[left] duration-[var(--pc-motion-duration-content,160ms)] ease-[var(--pc-motion-ease-reveal)]"),
				style: { left: O },
				children: E
			})]
		}), re && /* @__PURE__ */ P("div", {
			"data-pc-ui": "",
			"aria-hidden": "true",
			"data-slot": "linear-progress-range-labels",
			className: f("mt-1.5 flex w-full justify-between gap-2", "text-xs font-normal leading-none", l === "inherit" ? "text-current" : "text-[var(--pc-color-foreground-muted)]"),
			children: [/* @__PURE__ */ N("span", {
				"data-pc-ui": "",
				children: u.min
			}), /* @__PURE__ */ N("span", {
				"data-pc-ui": "",
				children: u.max
			})]
		})]
	});
}
// ../cashier-ui/src/PaymentMethodView.tsx
var ct = [
	"payment-list-item",
	"payment-list-item-main",
	"payment-list-item-main-trigger",
	"payment-list-item-title",
	"payment-list-item-description",
	"payment-list-item-actions",
	"payment-list-item-full-row-meta",
	"payment-list-item-section"
];
function lt({ children: e, placement: t = "item", isGrid: n = !1, id: r, dataSlot: i = "payment-list-item-actions", domClassName: a, onClick: o, onKeyDown: s }) {
	let c = k.toArray(e).filter(Boolean);
	return c.length === 0 ? null : /* @__PURE__ */ N(E, {
		id: r,
		"data-slot": i,
		className: f(a, "relative z-[2] flex items-center justify-end gap-1", n ? "absolute end-2 top-2" : (() => {
			switch (t) {
				case "content-start": return "ms-auto self-start translate-y-px";
				case "section": return "shrink-0 self-center";
				default: return "ms-auto self-center";
			}
		})()),
		onClick: o,
		onKeyDown: s,
		children: c
	});
}
function ut({ isGrid: e = !1, compact: t, variant: n = "neutral", appearance: r = "solid", shape: i = "default", titleContent: a, hasNameSlot: c, descriptionContent: d, hasDescriptionSlot: p = !1, descriptionPresentation: m = "description", meta: h, metaPlacement: g = "content", isSelected: _ = !1, showSelectedIndicator: v = !0, bonusLabel: C = null, badges: w, interactive: ee = !0, includeDataTheme: re = !0, hoverMode: E = "self", themeSlot: D, isDisabled: k = !1, isUnavailable: A = !1, density: se = "default", embedded: j = !1, embeddedSurfacePosition: ce = "middle", actions: le, actionsAlignment: de = "item", interactiveSurface: nt = "item", section: F, actionStopsPropagation: I = !0, ariaLabel: rt, ariaExpanded: L, ariaControls: it, className: at, animationClassName: ot, animationStyle: st, limitMeta: ct, hasVisibleLimitMeta: ut = !1, logoNode: dt, infoAction: en, hasInfoAction: tn = !1, onSelect: nn, hooks: R = {}, renderPrimaryContent: rn }) {
	let an = ee && !k, on = !!t, sn = se === "compact", z = i === "rounded", cn = n === "unknown" ? "unknown" : y(n), ln = re && !j, B = oe(), un = C, dn = [...w ?? [], ...e && un ? [{
		id: "bonus",
		label: un
	}] : []], V = D === "payment-types-accordion-header", H = O({
		scope: V ? "accordion-header" : D ?? "list-item",
		selected: _,
		disabled: k || A,
		appearance: r,
		embedded: j
	}), er = f("w-full line-clamp-none break-words", "text-[var(--pc-resolved-item-title)]", !k && !A && "text-[var(--pc-resolved-item-title)] group-hover:text-[var(--pc-resolved-item-text-hover)] group-active:text-[var(--pc-resolved-item-text-active)]", e ? "justify-center text-center" : "text-start"), tr = e ? "text-center" : "text-start", U = f("relative min-w-0", e ? "flex-none items-center w-full" : "items-start flex-1"), W = !(!h || g !== "full-row" || e), G = !!F?.content && !e, nr = D === "bonus-picker", rr = (nr || D === "payment-type-picker") && !G && !e && !j, ir = G && nt === "main", K = G && nt === "content", q = K && F?.headerLayout !== "list-row", J = an && !ir && !K, Y = an && ir, X = an && K, Z = nr && X, Q;
	E === "group" && !k && !A ? Q = o : E === "self" && (Q = u);
	let ar = Z && Q ? o : Q, or = s, sr = f("pc-ui__panel relative isolate min-w-0 overflow-hidden", "font-[family-name:var(--pc-font-panel-family,inherit)] text-[length:var(--pc-font-panel-size,0.875rem)] leading-[var(--pc-font-panel-line-height,1.25rem)] tracking-[var(--pc-font-panel-letter-spacing,normal)] font-[number:var(--pc-font-panel-weight,400)]", l, G && "flex-col gap-0 p-0", !G && e && "aspect-square flex-col flex-nowrap items-center justify-around", !G && !e && "flex-row items-center", rr && "px-[var(--pc-space-panel-padding,var(--pc-payment-list-item-inline-padding))]", r === "ghost" && "border-transparent", j && "border-0 rounded-none px-0", j && !G && !e && (on || sn ? "gap-x-2" : "gap-x-3"), j && !G && ce === "first" && "pt-0", j && !G && ce === "last" && "pb-0", j && !G && ce === "only" && "py-0", !j && V && "border-0", !j && z && "rounded-[var(--pc-radius-payment-picker,var(--pc-radius-full))]", J && "group cursor-pointer", !an && (k || E !== "group") && "cursor-default", (J || E === "group") && Q, W && "flex-wrap", e ? null : on ? "[--pc-internal-payment-list-item-logo-reservation:1.375rem] @md:[--pc-internal-payment-list-item-logo-reservation:1.5rem]" : z ? "[--pc-internal-payment-list-item-logo-reservation:1rem] @sm:[--pc-internal-payment-list-item-logo-reservation:1.75rem] @lg:[--pc-internal-payment-list-item-logo-reservation:1.875rem] @xl:[--pc-internal-payment-list-item-logo-reservation:2.875rem]" : "[--pc-internal-payment-list-item-logo-reservation:1.25rem] @sm:[--pc-internal-payment-list-item-logo-reservation:2rem]", "[--pc-payment-list-item-inline-padding:var(--pc-resolved-space-inset,1rem)]", "[--pc-internal-payment-list-item-inline-gap:var(--pc-resolved-space-inline-gap,1rem)]", !e && "[--pc-payment-list-item-content-inset:calc(var(--pc-payment-list-item-inline-padding)+var(--pc-internal-payment-list-item-inline-gap)+var(--pc-internal-payment-list-item-logo-reservation))]", K && "[--pc-payment-list-item-panel-action-inset:calc(var(--pc-resolved-space-inset-compact,0.5rem)+var(--pc-payment-list-item-inline-padding))]", ot, at), cr = f("relative flex w-full min-w-0 gap-[var(--pc-internal-payment-list-item-inline-gap)]", K ? q && "p-[var(--pc-resolved-space-inset-compact,0.5rem)]" : "items-center px-[var(--pc-payment-list-item-inline-padding)] py-[var(--pc-resolved-space-inset,1rem)]", (Y || Z) && "group cursor-pointer", Z && q && "group/bonus-picker", Y && Q), lr = f("relative flex w-full min-w-0 items-center gap-[var(--pc-internal-payment-list-item-inline-gap)] px-[var(--pc-payment-list-item-inline-padding)]", q ? "py-[var(--pc-resolved-space-inset-compact,0.5rem)]" : "py-[var(--pc-resolved-space-inset,1rem)]", q && "rounded-[var(--pc-resolved-item-radius)]", Z && q && "after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] group-hover/bonus-picker:after:border group-hover/bonus-picker:after:border-[color:var(--pc-resolved-item-border)]", q && z && "rounded-[var(--pc-radius-payment-picker,var(--pc-radius-full))]", X && "cursor-pointer", X && !Z && "group", Z && "transition-colors", X && ar), ur = !!(p || ut || h), dr = dn.length > 0 ? /* @__PURE__ */ N("div", {
		"data-pc-ui": "",
		className: f("flex flex-wrap gap-1", e ? "justify-center text-center" : "justify-start text-start", e && ur && "-mt-0.5"),
		children: dn.map((e) => e.content ? /* @__PURE__ */ N(ie, { children: e.content }, e.id) : /* @__PURE__ */ N(ue, {
			variant: "outline",
			"data-theme": y(e.variant ?? "success"),
			className: f("h-auto rounded-[var(--pc-radius-full)] border-transparent bg-[var(--pc-resolved-theme-surface)] px-2.5 py-1 text-xs font-medium leading-tight", e.variant === "neutral" ? "text-[var(--pc-color-foreground-muted)]" : "text-[var(--pc-resolved-theme-foreground)]", e.id !== "bonus" && "italic"),
			children: e.label
		}, e.id))
	}) : null, ei = !!(p || ct || g === "content" && h || dr), ti = m === "lone-body" && p && !c && !(ut || un !== null && !e) && !(g === "content" && h) && !dr, ni = "text-xs @sm:text-sm @md:leading-tight";
	m === "list-label" ? ni = "text-sm font-medium leading-snug" : ti && (ni = "text-sm @sm:text-base @md:leading-tight");
	let ri = null;
	ei ? ri = /* @__PURE__ */ P(te, {
		className: U,
		children: [
			c && /* @__PURE__ */ N(T, {
				render: /* @__PURE__ */ N("h3", { "data-pc-ui": "" }),
				style: H,
				id: B,
				className: f(R["payment-list-item-title"]?.className, er),
				children: a
			}),
			p && /* @__PURE__ */ N(S, {
				render: /* @__PURE__ */ N("p", { "data-pc-ui": "" }),
				id: c ? void 0 : B,
				style: H,
				className: f(R["payment-list-item-description"]?.className, ni, "text-[var(--pc-resolved-item-description)]", tr),
				children: d
			}),
			ct,
			g === "content" && h,
			dr
		]
	}) : c && (ri = /* @__PURE__ */ N(T, {
		render: /* @__PURE__ */ N("h3", { "data-pc-ui": "" }),
		style: H,
		id: B,
		className: f(R["payment-list-item-title"]?.className, er),
		children: a
	}));
	let ii = le, ai = ae((e) => {
		I && e.target instanceof Element && e.target.closest("button, a[href], [role=\"button\"]") && e.stopPropagation();
	}, [I]), oi = ae((e) => {
		I && e.stopPropagation();
	}, [I]), si = /* @__PURE__ */ P(lt, {
		id: R["payment-list-item-actions"]?.id,
		domClassName: R["payment-list-item-actions"]?.className,
		isGrid: e,
		placement: de,
		onClick: ai,
		onKeyDown: oi,
		children: [en, ii]
	}), ci = W ? /* @__PURE__ */ N("div", {
		"data-pc-ui": "",
		"data-slot": "payment-list-item-full-row-meta",
		className: f(R["payment-list-item-full-row-meta"]?.className, "relative z-[1] basis-full min-w-0"),
		children: h
	}) : null, li = G ? /* @__PURE__ */ N(x, {
		style: H,
		"data-slot": "payment-list-item-section",
		onClick: (e) => {
			e.stopPropagation();
		},
		onKeyDown: (e) => {
			e.stopPropagation();
		},
		className: f(R["payment-list-item-section"]?.className, "relative z-[1] basis-full min-w-0", (F?.width ?? "content-aligned") === "full" ? ["w-full", q ? ["pl-[var(--pc-payment-list-item-panel-action-inset)]", "pr-[var(--pc-payment-list-item-panel-action-inset)]"] : "px-[var(--pc-payment-list-item-inline-padding)]"] : ["ms-[var(--pc-payment-list-item-content-inset)]", "w-[calc(100%-var(--pc-payment-list-item-content-inset))]"], F?.border && ["border-t border-[var(--pc-resolved-item-divider)]", "py-[var(--pc-resolved-space-inset,1rem)]"]),
		children: F?.content
	}) : null, ui = (e) => e ? /* @__PURE__ */ N(tt, {
		label: rt || void 0,
		labelledBy: c || p ? B : void 0,
		expanded: L,
		controls: it,
		onSelect: nn
	}) : null, di = (e) => e ? (e) => {
		et(e, () => {
			nr && L !== void 0 && e.currentTarget.querySelector("[data-item-activation]")?.focus({ preventScroll: !0 }), nn();
		});
	} : void 0, ea = /* @__PURE__ */ P(M, { children: [dt && (k || A ? /* @__PURE__ */ N("div", {
		"data-pc-ui": "",
		className: e ? "contents *:grayscale *:opacity-45" : "inline-flex shrink-0 grayscale opacity-45",
		children: dt
	}) : dt), ri] }), ta = rn?.(ea) ?? ea, na = /* @__PURE__ */ P(M, { children: [
		ta,
		si,
		ci
	] }), $ = R["payment-list-item"] ?? {}, ra = R["payment-list-item-main"] ?? {}, ia = R["payment-list-item-main-trigger"] ?? {};
	return /* @__PURE__ */ P(b, {
		size: on || sn ? "xs" : "sm",
		variant: r === "outline" ? "outline" : "default",
		...$,
		"data-selected": _ ? "true" : void 0,
		id: R["payment-list-item"]?.id,
		"data-pc-slot": $["data-pc-slot"],
		"data-pc-slug": $["data-pc-slug"],
		"data-pc-interactive": J ? "true" : void 0,
		"data-pc-expanded": J ? L : void 0,
		onClick: di(J),
		"aria-disabled": k || void 0,
		"data-theme": ln ? cn : void 0,
		"data-pc-appearance": r,
		style: {
			...H,
			...st ?? $.style
		},
		className: f($.className, sr, e && "relative", "outline-[var(--pc-resolved-item-border-selected)] -outline-offset-2", _ && v && [
			"[outline-style:solid]",
			or,
			"-outline-offset-2"
		].join(" ")),
		children: [
			ui(J),
			G ? /* @__PURE__ */ P(ne, {
				"data-slot": "payment-list-item-main",
				"data-pc-slot": ra["data-pc-slot"],
				"data-pc-slug": ra["data-pc-slug"],
				"data-pc-interactive": Y ? "true" : void 0,
				"data-pc-expanded": Y ? L : void 0,
				onClick: di(Y || Z),
				className: f(ra.className, cr),
				children: [ui(Y), K ? /* @__PURE__ */ P("div", {
					"data-pc-ui": "",
					"data-slot": "payment-list-item-main-trigger",
					"data-pc-slot": ia["data-pc-slot"],
					"data-pc-slug": ia["data-pc-slug"],
					"data-pc-interactive": X ? "true" : void 0,
					"data-pc-expanded": X ? L : void 0,
					onClick: di(X && !Z),
					className: f(ia.className, lr),
					children: [ui(X), na]
				}) : na]
			}) : na,
			li
		]
	});
}
// ../cashier-ui/src/CashierDrawerView.tsx
var dt = "bottom";
function en({ isOpen: e, onClose: t, side: n = dt, title: r, children: i, portalContainer: o, closeButtonLabel: s, overlayClassName: c, contentClassName: l, variant: u, contentRef: d }) {
	return /* @__PURE__ */ N(a, {
		isOpen: e,
		onClose: t,
		side: n,
		title: r,
		closeButtonLabel: s,
		portalContainer: o,
		overlayClassName: c,
		contentClassName: g("pc-geometry [--_pc-overlay-content-inset:var(--pc-resolved-space-inset,1rem)] [--_pc-drawer-swipe-header-after:var(--pc-resolved-space-inset-compact,0.5rem)]", l),
		bodyClassName: "px-(--_pc-overlay-content-inset) pbe-(--_pc-overlay-content-inset)",
		showSwipeHandle: !0,
		variant: u,
		contentRef: d,
		children: i
	});
}
// ../cashier-ui/src/entranceAnimation.ts
var tn = "pc-enter-rise", nn = "pc-enter-rise-item", R = "pc-enter-panel", rn = "pc-enter-sweep", an = "pc-enter-sweep-item", on = 70, sn = 45, z = 100, cn = 360, ln = 3, B = 36, un = 12, dn = 80, V = (e) => Number.isFinite(e) ? Math.max(0, e) : 0, H = (e, t) => t <= 1 ? 0 : e / (t - 1), er = (e, t) => {
	switch (t) {
		case "linear": return e;
		case "ease-out": return 1 - (1 - e) ** 1.35;
		default: return e;
	}
}, tr = ({ index: e, total: t, direction: n = "forward", baseDelayMs: r = on, staggerMs: i = sn, maxAdditionalDelayMs: a, distribution: o = "step" }) => {
	let s = Math.trunc(V(e)), c = Math.max(s + 1, Math.trunc(V(t ?? s + 1))), l = n === "reverse" ? Math.max(0, c - s - 1) : s, u = (() => {
		if (a !== void 0) {
			let e = er(H(l, c), o);
			return Math.round(r + e * a);
		}
		return Math.round(r + l * i);
	})();
	return { animationDelay: `${String(u)}ms` };
}, U = (e, t, n = "forward", { baseDelayMs: r = z, maxAdditionalDelayMs: i = cn, distribution: a = "linear", staggerMode: o = "distributed" } = {}) => {
	if (o === "distributed") return tr({
		index: e,
		total: t,
		direction: n,
		baseDelayMs: r,
		maxAdditionalDelayMs: i,
		distribution: a
	});
	let s = Math.trunc(V(e)), c = Math.max(s + 1, Math.trunc(V(t))), l = n === "reverse" ? Math.max(0, c - s - 1) : s, u = Math.min(c, ln), d = Math.max(0, (u - 1) * B), f = Math.min(V(i), d), p = u > 1 ? f / (u - 1) : 0, m = (() => {
		if (l < u) return Math.round(r + l * p);
		let e = Math.max(V(i) - f, 0);
		if (e <= 0 || c - u <= 0) return Math.round(r + f);
		let t = Math.min(un, e);
		return Math.round(r + f + t);
	})();
	return { animationDelay: `${String(m)}ms` };
}, W = ({ baseDelayMs: e = z } = {}) => ({ animationDelay: `${String(Math.max(0, Math.round(e - dn)))}ms` }), G = (e, t) => ({
	"data-pc-slot": e,
	"data-pc-slug": t?.slug,
	"data-pc-part": t?.part
}), nr = "w-full border-b border-[var(--pc-color-payment-summary-divider,var(--pc-color-border))] last:border-b-0", rr = "flex w-full items-baseline justify-between gap-x-[var(--pc-resolved-space-inline-gap,1rem)] text-[var(--pc-color-payment-summary-row-foreground,var(--pc-color-payment-summary-foreground,var(--pc-resolved-theme-foreground)))] text-[length:var(--pc-font-payment-summary-size,0.875rem)] leading-[var(--pc-font-payment-summary-line-height,1.25rem)] tracking-[var(--pc-font-payment-summary-letter-spacing,normal)]", ir = "shrink-0 max-w-[50%] font-[number:var(--pc-font-payment-summary-label-weight,400)] text-[var(--pc-color-payment-summary-label-foreground,var(--pc-color-payment-summary-row-foreground,var(--pc-resolved-theme-foreground)))]", K = "min-w-0 break-words text-end tabular-nums";
function q({ summaryFields: e, variant: t = "neutral", rowVariants: n, className: r, children: i, panelBorderEdges: a = "all", surfaceChrome: o = "panel", attachedAmountLayout: s, animationDirection: l, animationStyleOptions: u, animateEntrance: d = !1, attributes: p = G, renderDetails: m }) {
	let h = t === null, _ = t === null ? void 0 : y(t), v = o === "panel", b = "default";
	v ? s !== "legacy" && (b = "compact") : b = "flush";
	let x = k.toArray(i).length > 0, S = e.length > 0, C = l ?? (x ? "forward" : "reverse"), w = +!!x + (x && S ? 1 : 0) + e.length, ee = +!!x, te = +!!x + (x && S ? 1 : 0), T = {
		staggerMode: "compressed-tail",
		...u
	}, ne = g("w-full", v && [
		"[background:var(--pc-color-payment-summary-background,var(--pc-color-panel-background,var(--pc-color-card,var(--pc-resolved-theme-surface))))]",
		"text-[var(--pc-color-payment-summary-foreground,var(--pc-color-panel-foreground,var(--pc-resolved-theme-foreground)))]",
		"rounded-[var(--pc-radius-payment-summary,var(--pc-radius-panel,var(--pc-radius-3xl)))]"
	], v && a === "without-top" && "border-t-0", v && s && [
		c[s],
		"relative rounded-t-none border-t border-t-transparent",
		"before:pointer-events-none before:absolute before:-top-px before:inset-x-[var(--pc-internal-payment-summary-inset)]",
		"before:border-t before:border-[var(--pc-color-payment-summary-divider,var(--pc-color-border))]"
	], v ? "[--pc-internal-payment-summary-inset:var(--pc-resolved-panel-padding)]" : "[--pc-internal-payment-summary-inset:var(--pc-space-panel-padding,var(--pc-resolved-space-inset,1rem))]", "[--pc-internal-payment-summary-row-padding-default:var(--pc-internal-payment-summary-inset)]", d && "pc-enter-panel", r), E = p("payment-summary"), D = p("payment-summary-children", { part: "children" }), O = p("payment-summary-divider", { part: "divider" }), ie = S ? /* @__PURE__ */ P("div", {
		"data-pc-ui": "",
		className: "flex w-full flex-col",
		children: [x && /* @__PURE__ */ N("div", {
			"data-pc-ui": "",
			"data-pc-slot": O["data-pc-slot"],
			"data-pc-part": O["data-pc-part"],
			"data-payment-summary-divider": "true",
			className: f(O.className, "border-b border-[var(--pc-color-payment-summary-divider,var(--pc-color-border))]", d && "pc-enter-panel-item"),
			style: d ? U(ee, w, C, T) : void 0
		}), e.map(({ id: t, label: r, value: i }, a) => {
			let o = a === 0, s = a === e.length - 1, c = n?.[t], l = c ? y(c) : void 0, u = p("payment-summary-row", { slug: t }), m = p("payment-summary-row-content", { slug: t }), h = p("payment-summary-label", { slug: t }), g = p("payment-summary-value", { slug: t });
			return /* @__PURE__ */ N("div", {
				"data-pc-ui": "",
				"data-pc-slot": u["data-pc-slot"],
				"data-pc-slug": u["data-pc-slug"],
				"data-payment-summary-row": t,
				className: f(u.className, nr, d && "pc-enter-panel-item", !x && o ? "pt-0" : "pbs-[var(--pc-space-payment-summary-row-padding,var(--pc-internal-payment-summary-row-padding-default))]", s ? "pb-0" : "pbe-[var(--pc-space-payment-summary-row-padding,var(--pc-internal-payment-summary-row-padding-default))]"),
				style: d ? U(te + a, w, C, T) : void 0,
				children: /* @__PURE__ */ P("div", {
					"data-pc-ui": "",
					"data-pc-slot": m["data-pc-slot"],
					"data-pc-slug": m["data-pc-slug"],
					"data-payment-summary-row-content": t,
					"data-theme": l,
					className: f(m.className, rr),
					children: [/* @__PURE__ */ N("span", {
						"data-pc-ui": "",
						"data-pc-slot": h["data-pc-slot"],
						"data-pc-slug": h["data-pc-slug"],
						className: f(h.className, ir),
						children: r
					}), /* @__PURE__ */ N("span", {
						"data-pc-ui": "",
						"data-pc-slot": g["data-pc-slot"],
						"data-pc-slug": g["data-pc-slug"],
						className: f(g.className, K, l && l !== "neutral" ? "text-[var(--pc-color-payment-summary-value-foreground,var(--pc-color-payment-summary-row-foreground,var(--pc-resolved-theme-foreground)))]" : "text-[var(--pc-color-payment-summary-value-foreground,var(--pc-color-foreground-muted))]"),
						children: i
					})]
				})
			}, t);
		})]
	}) : null;
	return /* @__PURE__ */ N(re, {
		as: "div",
		size: "lg",
		"data-pc-slot": E["data-pc-slot"],
		dataTheme: _,
		inheritTheme: h,
		chrome: v,
		spacing: b,
		className: f(E.className, ne),
		style: d ? W(T) : void 0,
		children: /* @__PURE__ */ P("div", {
			"data-pc-ui": "",
			className: "flex w-full flex-col gap-0",
			children: [x && /* @__PURE__ */ N("div", {
				"data-pc-ui": "",
				"data-pc-slot": D["data-pc-slot"],
				"data-pc-part": D["data-pc-part"],
				"data-payment-summary-children": "true",
				"data-payment-summary-stack": "",
				className: f(D.className, S && "pbe-[var(--pc-space-payment-summary-row-padding,var(--pc-internal-payment-summary-row-padding-default))]", d && "pc-enter-panel-item"),
				style: d ? U(0, w, C, T) : void 0,
				children: i
			}), m ? m(ie) : ie]
		})
	});
}
// ../cashier-ui/src/PaymentMetaView.tsx
function J({ as: e = "div", items: t, rowGap: n = "tight", align: r = "center", truncate: i = !1, className: a }) {
	return t.length === 0 ? null : /* @__PURE__ */ N(e, {
		"data-pc-ui": "",
		className: f(i ? "min-w-0 line-clamp-2 leading-tight @md:leading-snug" : "flex flex-wrap items-center leading-tight @md:leading-snug", !i && (n === "normal" ? "gap-y-1.5" : "gap-y-0.5"), r === "left" ? "justify-start text-left" : "justify-center text-center", a),
		children: t.map((e, n) => {
			let r = i && n > 0, a = !i && n < t.length - 1, o = /* @__PURE__ */ P(M, { children: [e.label && /* @__PURE__ */ P(M, { children: [/* @__PURE__ */ N("span", {
				"data-pc-ui": "",
				className: "font-medium",
				children: e.label
			}), ": "] }), /* @__PURE__ */ N("span", {
				"data-pc-ui": "",
				children: e.value
			})] });
			return /* @__PURE__ */ P("span", {
				"data-pc-ui": "",
				"data-payment-meta-item": e.id,
				"data-theme": e.theme ?? (e.id === "bonus" ? "success" : void 0),
				className: f("inline-flex items-center whitespace-nowrap", (e.theme || e.id === "bonus") && "text-[var(--pc-resolved-context-tinted-foreground,var(--pc-resolved-theme-foreground))]"),
				children: [
					r ? /* @__PURE__ */ N("span", {
						"data-pc-ui": "",
						"aria-hidden": "true",
						className: "mx-1 text-[var(--pc-color-foreground-muted)]",
						children: "|"
					}) : null,
					o,
					a ? /* @__PURE__ */ N("span", {
						"data-pc-ui": "",
						"aria-hidden": "true",
						className: "mx-1 text-[var(--pc-color-foreground-muted)]",
						children: "|"
					}) : null
				]
			}, e.id);
		})
	});
}
// ../cashier-ui/src/useSuggestedAmountColumns.ts
var Y = 4, X = 4, Z = (e, t) => {
	let n = Math.min(t, Y), r = parseFloat(window.getComputedStyle(e).columnGap) || 0, i = Math.max(0, ...Array.from(e.querySelectorAll("[data-slot=\"button-label\"]"), (e) => e.offsetWidth));
	if (!e.clientWidth || !i) return n;
	for (let a = n; a > 1; --a) {
		if (a < n && t % a === 1) continue;
		let o = (e.clientWidth - r * (a - 1)) / a;
		if (i + X <= o) return a;
	}
	return 1;
}, Q = (e) => {
	let t = j(null), n = e.length, [r, i] = ce(Math.min(n, Y)), a = e.join("\n");
	return se(() => {
		let e = t.current;
		if (!e) return;
		let r = () => {
			i(Z(e, n));
		};
		if (r(), typeof ResizeObserver > "u") return;
		let a = new ResizeObserver(r);
		return a.observe(e), e.querySelectorAll("[data-slot=\"button-label\"]").forEach((e) => {
			e.parentElement && a.observe(e.parentElement);
		}), () => {
			a.disconnect();
		};
	}, [n, a]), {
		rootRef: t,
		columns: r
	};
}, ar = f("[--pc-color-button-background:var(--pc-color-suggested-amount-background,var(--pc-resolved-payment-control-fill,var(--pc-color-depth-4)))]", "[--pc-color-button-foreground:var(--pc-color-suggested-amount-foreground)]", "[--pc-color-button-background-hover:var(--pc-color-suggested-amount-background-hover,var(--pc-resolved-payment-control-hover,var(--pc-resolved-context-hover)))]", "[--pc-color-button-background-active:var(--pc-color-suggested-amount-background-active,var(--pc-resolved-payment-control-pressed,var(--pc-resolved-context-pressed)))]", "[--pc-color-button-foreground-hover:var(--pc-color-suggested-amount-foreground-hover)]", "[--pc-color-button-foreground-active:var(--pc-color-suggested-amount-foreground-active)]", "rounded-[var(--pc-radius-suggested-amount,var(--pc-radius-3xl))]"), or = f("[--pc-color-button-background:var(--pc-color-suggested-amount-background-active,var(--pc-color-primary,var(--pc-resolved-theme-action-background)))]", "[--pc-color-button-foreground:var(--pc-color-suggested-amount-foreground-active,var(--pc-color-primary-foreground,var(--pc-resolved-theme-action-foreground)))]", "[--pc-color-button-background-hover:var(--pc-color-suggested-amount-background-hover,var(--pc-color-button-background))]", "[--pc-color-button-background-active:var(--pc-color-suggested-amount-background-active,var(--pc-color-button-background))]", "[--pc-color-button-foreground-hover:var(--pc-color-suggested-amount-foreground-hover,var(--pc-color-button-foreground))]", "enabled:active:text-[var(--pc-color-suggested-amount-foreground-active,var(--pc-color-button-foreground))]", "rounded-[var(--pc-radius-suggested-amount,var(--pc-radius-3xl))]");
function sr({ items: e, onSelect: t, size: n = "xs", className: r, style: i, rootAttributes: a }) {
	let { rootRef: o, columns: s } = Q(e.map((e) => e.label));
	return e.length === 0 ? null : /* @__PURE__ */ N("div", {
		"data-pc-ui": "",
		...a,
		ref: o,
		"data-slot": "suggested-amounts",
		style: {
			...i,
			gridTemplateColumns: `repeat(${String(s)}, minmax(0, 1fr))`
		},
		className: f(a?.className, "grid text-center", "gap-[var(--pc-internal-suggested-amount-gap,var(--pc-resolved-space-inline-gap-compact,0.25rem))] @sm:gap-[var(--pc-internal-suggested-amount-gap,var(--pc-resolved-space-inline-gap,0.5rem))]", r),
		children: e.map((e) => /* @__PURE__ */ N(h, {
			id: e.domId,
			label: e.label,
			variant: e.selected ? "secondary" : "neutral",
			appearance: e.selected ? "solid" : "muted",
			size: n,
			disabled: e.disabled,
			className: f(e.selected ? or : ar, "min-w-0 w-full bg-clip-border", "disabled:[--pc-internal-control-state-text:color-mix(in_oklab,var(--pc-resolved-control-disabled-fill),var(--pc-color-button-foreground,var(--pc-resolved-control-state-text-default))_60%)]"),
			onMouseDown: (e) => {
				e.preventDefault();
			},
			onClick: () => {
				t(e.value);
			}
		}, `cashier-amount-suggestion-${e.id}`))
	});
}
// ../cashier-ui/src/BonusViews.tsx
function cr(e) {
	return !Number.isFinite(e.count) || e.count <= 0 ? null : /* @__PURE__ */ N(lr, {
		count: e.count,
		attributes: e.attributes
	});
}
function lr({ count: e, attributes: t = G }) {
	let n = t("bonus-count"), r = t("bonus-count-value");
	return /* @__PURE__ */ P(ue, {
		...n,
		variant: "outline",
		className: f(n.className, "gap-1 whitespace-nowrap border-transparent bg-transparent p-0 text-inherit [font-weight:inherit]"),
		"data-testid": "cashier-bonus-count",
		children: [/* @__PURE__ */ N(v, {
			strokeWidth: p,
			"data-pc-ui": "",
			size: 12,
			"aria-hidden": "true",
			className: "shrink-0"
		}), /* @__PURE__ */ N("span", {
			"data-pc-ui": "",
			...r,
			"data-testid": "cashier-bonus-count-value",
			children: e
		})]
	});
}
function ur({ items: e, align: t = "left", tone: n = "hint" }) {
	return e.length ? /* @__PURE__ */ N("div", {
		"data-pc-ui": "",
		"data-theme": n === "hint" ? "success" : void 0,
		className: f("text-xs @sm:text-sm text-[var(--pc-resolved-context-tinted-foreground,var(--pc-resolved-theme-foreground))] italic", t === "center" ? "text-center" : "text-start"),
		children: e.map((e) => /* @__PURE__ */ N("p", {
			"data-pc-ui": "",
			children: e.label
		}, e.key))
	}) : null;
}
function dr({ percentage: e, success: t, rangeLabels: n, label: r }) {
	let i = Number.isFinite(e) ? Math.max(0, Math.min(100, Math.round(e))) : 0;
	return /* @__PURE__ */ N("div", {
		"data-pc-ui": "",
		"data-slot": "bonus-picker-progress",
		className: f("flex w-full min-w-0 flex-col", t ? "text-[var(--pc-color-success-foreground)] [&_[data-slot=linear-progress-bar]]:[--pc-linear-progress-surface:var(--pc-color-success-foreground)]" : "text-[var(--pc-color-foreground-muted)]"),
		children: /* @__PURE__ */ N(st, {
			size: "xs",
			variant: t ? "success" : "primary",
			stepCount: 101,
			currentStepIndex: i,
			showPercentageLabel: !0,
			trackTone: "depth",
			rangeLabelsColour: "inherit",
			rangeLabels: n,
			ariaLabel: r
		})
	});
}
function ei({ disabled: e, rejectLabel: n, acceptLabel: r, onReject: i, onAccept: a }) {
	return /* @__PURE__ */ P(lt, {
		placement: "section",
		dataSlot: "bonus-picker-top-up-actions",
		domClassName: "bonus-picker-top-up-actions",
		children: [/* @__PURE__ */ N(h, {
			"data-slot": "bonus-picker-top-up-reject",
			variant: "neutral",
			appearance: "ghost",
			size: "sm",
			label: n,
			"aria-label": n,
			iconOnly: !0,
			showTooltip: !0,
			disabled: e,
			leadingIcon: /* @__PURE__ */ N(t, {}),
			onClick: (e) => {
				e.stopPropagation(), i();
			}
		}), /* @__PURE__ */ N(h, {
			"data-slot": "bonus-picker-top-up-accept",
			variant: "primary",
			appearance: "solid",
			size: "sm",
			label: r,
			"aria-label": r,
			iconOnly: !0,
			showTooltip: !0,
			disabled: e,
			leadingIcon: /* @__PURE__ */ N(_, {}),
			onClick: (e) => {
				e.stopPropagation(), a();
			}
		})]
	});
}
function ti({ notice: e, message: t, progress: n, actions: r, success: i, attributes: a = G }) {
	if (!e && !t && !n) return null;
	let o = a("bonus-picker-top-up-section"), s = a("bonus-picker-top-up-content"), c = a("bonus-picker-top-up-progress");
	return /* @__PURE__ */ P(x, {
		...o,
		"data-slot": "bonus-picker-top-up-section",
		className: f(o.className, "w-full min-w-0 @lg:gap-[var(--pc-resolved-space-inline-gap,1rem)]"),
		children: [/* @__PURE__ */ P(te, {
			...s,
			"data-slot": "bonus-picker-top-up-content",
			className: f(s.className, "gap-[var(--pc-resolved-space-stack-gap-compact,0.5rem)] group-data-[size=xs]/item:gap-[var(--pc-resolved-space-stack-gap-compact,0.5rem)]"),
			children: [
				e,
				!e && t && /* @__PURE__ */ N(S, {
					render: /* @__PURE__ */ N("p", { "data-pc-ui": "" }),
					className: f("line-clamp-none min-w-0 leading-snug", n && "text-xs", i ? "text-[var(--pc-color-success-foreground)]" : "text-[var(--pc-color-foreground-muted)]"),
					children: t
				}),
				n && /* @__PURE__ */ N("div", {
					"data-pc-ui": "",
					...c,
					"data-slot": "bonus-picker-top-up-progress",
					className: f(c.className, "min-w-0 w-full"),
					children: n
				})
			]
		}), r]
	});
}
// ../cashier-ui/src/PaymentAccordionView.tsx
function ni({ id: e, rootAttributes: t, contentAttributes: n, animate: r, children: i }) {
	return /* @__PURE__ */ N("div", {
		"data-pc-ui": "",
		id: e,
		...t,
		className: f(t?.className, "w-full"),
		children: /* @__PURE__ */ N(ee, {
			...n,
			role: "presentation",
			className: f("grid grid-cols-1 gap-1.5", n?.className, r && "pc-enter-sweep"),
			style: {
				...r ? W({ staggerMode: "compressed-tail" }) : {},
				"--pc-resolved-accordion-surface": "var(--pc-color-card,var(--pc-resolved-theme-surface))"
			},
			children: i
		})
	});
}
function ri({ label: t, expanded: r, panelId: i, onToggle: a }) {
	return /* @__PURE__ */ N(h, {
		variant: "neutral",
		appearance: "ghost",
		size: "sm",
		iconOnly: !0,
		showTooltip: !1,
		label: t,
		"aria-controls": i,
		"aria-expanded": r,
		"data-slot": "payment-types-accordion-toggle",
		className: "[--pc-color-button-foreground:var(--pc-color-accordion-header-foreground,var(--pc-color-list-item-foreground,var(--pc-color-panel-foreground,var(--pc-resolved-theme-foreground))))]",
		leadingIcon: /* @__PURE__ */ N(n, { className: e({ isOpen: r }) }),
		onClick: (e) => {
			e.stopPropagation(), a(e.currentTarget);
		}
	});
}
function ii({ attributes: e, theme: t, selected: n, expanded: a, expandable: o, unavailable: s, disabled: c, headerId: l, panelId: u, label: d, hoverMode: p, animate: m, style: h, onToggle: g, header: _, body: v, bodyVisible: y = !0, footer: x }) {
	let S = j(null), C = o && !s;
	return /* @__PURE__ */ P(i.Root, {
		className: f("gap-0 p-0 rounded-[var(--pc-radius-accordion-item,var(--pc-radius-panel,var(--pc-radius-2xl)))] border border-[var(--pc-color-panel-border,var(--pc-color-border))]", a || n ? "overflow-visible" : "overflow-hidden"),
		value: a && C ? [u] : [],
		disabled: c || s,
		onValueChange: (e) => {
			e.includes(u) !== a && S.current && g(S.current);
		},
		render: /* @__PURE__ */ N(i.Item, {
			value: u,
			"data-selected": n ? "true" : void 0,
			className: "rounded-[var(--pc-radius-accordion-item,var(--pc-radius-panel,var(--pc-radius-2xl)))] bg-[var(--pc-resolved-accordion-item-background)] data-open:bg-[var(--pc-resolved-accordion-item-background)]",
			render: /* @__PURE__ */ N(b, {
				...e,
				"data-theme": t,
				variant: "outline",
				size: "sm",
				style: {
					...h,
					"--pc-resolved-accordion-item-background": "var(--pc-color-accordion-item-background,var(--pc-color-list-item-background,var(--pc-color-panel-background,var(--pc-resolved-accordion-surface,var(--pc-resolved-theme-surface)))))"
				},
				className: f(e.className, "pc-ui__panel relative isolate flex-nowrap items-stretch gap-0 p-0", a || n ? "overflow-visible" : "overflow-hidden", m && "pc-enter-sweep-item")
			})
		}),
		children: [
			/* @__PURE__ */ P(i.Header, {
				render: /* @__PURE__ */ N("div", { "data-pc-ui": "" }),
				id: l,
				"aria-disabled": s ? void 0 : c,
				className: f("relative isolate min-w-0 w-full", a ? "rounded-t-[var(--pc-radius-accordion-header,var(--pc-radius-accordion-item,var(--pc-radius-panel,var(--pc-radius-2xl))))]" : "rounded-[var(--pc-radius-accordion-header,var(--pc-radius-accordion-item,var(--pc-radius-panel,var(--pc-radius-2xl))))]", !a && p === "group" && "group", c || s ? "cursor-default" : "cursor-pointer"),
				onClick: (e) => {
					if (c || s) return;
					let t = e.currentTarget;
					et(e, () => {
						g(t);
					});
				},
				children: [!s && (C ? /* @__PURE__ */ N(i.Trigger, {
					"data-slot": "selection-surface-control",
					showChevron: !1,
					className: "absolute inset-0 h-full w-full rounded-[inherit] border-0 p-0",
					render: /* @__PURE__ */ N(tt, {
						ref: S,
						label: d,
						disabled: c
					})
				}) : /* @__PURE__ */ N(tt, {
					ref: S,
					label: d,
					disabled: c,
					onSelect: (e) => {
						g(e.currentTarget);
					}
				})), /* @__PURE__ */ N("div", {
					"data-pc-ui": "",
					className: "relative z-1 w-full overflow-hidden rounded-[inherit]",
					children: _
				})]
			}),
			C && /* @__PURE__ */ N(i.Panel, {
				id: u,
				role: "region",
				"aria-labelledby": l,
				keepMounted: !0,
				"aria-hidden": !a,
				inert: r(!a),
				className: f("min-w-0 w-full px-0", a ? "overflow-visible" : "overflow-hidden"),
				children: a && /* @__PURE__ */ P(M, { children: [/* @__PURE__ */ N("div", {
					"data-pc-ui": "",
					"data-slot": "payment-types-accordion-body",
					hidden: !y,
					className: f("pc-geometry min-w-0 rounded-b-[inherit] border-t border-[var(--pc-color-accordion-item-divider,var(--pc-color-accordion-header-border,var(--pc-color-border)))]", "[--pc-internal-amount-panel-inset:var(--pc-space-panel-padding,var(--pc-resolved-space-inset,1rem))]", "p-[var(--pc-internal-amount-panel-inset)]"),
					children: v
				}), x && /* @__PURE__ */ N("div", {
					"data-pc-ui": "",
					"data-slot": "payment-types-accordion-footer",
					className: f("pc-geometry min-w-0 empty:hidden rounded-b-[var(--pc-radius-accordion-item,var(--pc-radius-panel,var(--pc-radius-2xl)))]", "border-t border-[var(--pc-color-accordion-item-divider,var(--pc-color-border))]", "[background:var(--pc-color-accordion-header-background,var(--pc-resolved-accordion-item-background))]", "text-[var(--pc-color-accordion-header-foreground,var(--pc-color-list-item-foreground,var(--pc-color-panel-foreground,var(--pc-resolved-theme-foreground))))]", "p-[var(--pc-space-panel-padding,var(--pc-resolved-space-inset,1rem))]"),
					children: x
				})] })
			}),
			n && /* @__PURE__ */ N("span", {
				"data-pc-ui": "",
				"aria-hidden": "true",
				"data-slot": "payment-types-accordion-selection",
				className: "pointer-events-none absolute -inset-px z-2 rounded-[inherit] border-2 border-[var(--pc-color-accordion-item-border-selected,var(--pc-color-primary,var(--pc-resolved-theme-action-background)))]"
			})
		]
	});
}
export { ue as A, ct as C, nt as D, F as E, tt as O, en as S, st as T, R as _, cr as a, U as b, ei as c, J as d, q as f, rn as g, an as h, lr as i, et as k, ti as l, nn as m, ni as n, ur as o, G as p, ri as r, dr as s, ii as t, sr as u, tn as v, ut as w, W as x, tr as y };
