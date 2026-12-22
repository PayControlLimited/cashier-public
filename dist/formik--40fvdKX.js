/* CASHIER_CORE_CRYPTO_SELECT=0 */
import { r as e, t } from "./rolldown-runtime-BiPK9o59.js";
import { A as n, E as r, G as i, N as a, P as o, S as s, U as c, W as l, _t as u, at as d, dt as f, vt as p } from "./CSPContext-jfok9xnc.js";
import { A as m, M as h, O as g, Rn as _, i as v, k as y, ki as b, n as x, r as S, t as C } from "./useCopyToClipboard-BWwe7RKP.js";
import { f as ee, p as te } from "./previewScope-BxjzohO3.js";
import { t as ne } from "./Select-C7VRFbz6.js";
import { a as re, g as w } from "./uiTheme-DR0kLFuk.js";
import { t as T } from "./AlertCircleIcon-D3KI95dn.js";
import { s as E } from "./brandTheme-xDKNxOOM.js";
import { Children as ie, Component as ae, Fragment as oe, Suspense as se, createContext as D, createElement as O, forwardRef as k, lazy as A, useCallback as j, useContext as ce, useEffect as M, useId as N, useImperativeHandle as le, useLayoutEffect as P, useMemo as ue, useRef as F, useState as de, useSyncExternalStore as et } from "react";
import { Fragment as tt, jsx as I, jsxs as L } from "react/jsx-runtime";
// ../ui-foundation/src/lib/CreditCardLayout.tsx
var nt = "brandless-card", rt = (e) => {
	let t = (e) => Array.from({ length: e.length }, (t, n) => e.item(n)).some((e) => e === "--pc-color-panel-background" || e.startsWith("--pc-color-credit-card-panel-") && (e === "--pc-color-credit-card-panel-background" || e.endsWith("-foreground") || e.endsWith("-text") || e.includes("-input-"))), n = e;
	for (; n;) {
		if (t(n.style)) return !0;
		n = n.parentElement;
	}
	let r = (e) => "style" in e && t(e.style) ? !0 : "cssRules" in e && Array.from(e.cssRules).some(r);
	for (let t of Array.from(e.ownerDocument.styleSheets)) try {
		if (Array.from(t.cssRules).some(r)) return !0;
	} catch {
		return !0;
	}
	return !1;
}, it = { slots: "" }, at = (e, t, n) => {
	if (!e || !n && !t && !rt(e)) return it;
	let r = e.ownerDocument.defaultView;
	if (!r) return it;
	let i = r.getComputedStyle(e), a = (e) => !!i.getPropertyValue(`--pc-color-credit-card-panel-${e}`).trim(), o = a("background") || !!i.getPropertyValue("--pc-color-panel-background").trim(), s = n || o, c = e.parentElement, l = c ? r.getComputedStyle(c).colorScheme : "", u = s || t && l !== "dark", d = t ? "dark" : "light", f = a("input-foreground") || !!i.getPropertyValue("--_pc-explicit-input-foreground").trim(), p = a("input-background") ? "--pc-color-credit-card-panel-input-background" : "--_pc-explicit-input-background", h = u && !f && i.getPropertyValue(p).trim() ? m(e, p, d) : void 0, _ = i.getPropertyValue("--_pc-explicit-input-error-foreground").trim() || i.getPropertyValue("--pc-color-input-danger-error-foreground").trim(), v = e.querySelector("[data-slot=\"hosted-fields-target\"]") ?? e.querySelector("[data-slot=\"credit-card-layout-card-fields-content\"]"), b = n ? y(e, v, d) : void 0, x = u && !_ ? g(e, d, v, {
		branded: n,
		useDefaultHighlight: n && !i.getPropertyValue("--pc-background-credit-card-panel-highlight").trim() && !i.getPropertyValue("--pc-opacity-credit-card-panel-highlight").trim()
	}) : void 0;
	return {
		slots: [
			o && "local-surface",
			x && "error-contrast",
			u && _ && "error-override",
			(u || a("input-background")) && "background",
			(u || a("input-foreground")) && "text",
			(u || a("input-placeholder") || a("input-foreground")) && "placeholder",
			(u || a("input-label-foreground") || a("foreground")) && "label-text"
		].filter(Boolean).join(" "),
		inputInk: h,
		...b,
		errorText: x?.text ?? (_ || void 0),
		errorBorder: x?.border
	};
}, ot = (e, t, n) => {
	let r = it;
	return {
		getSnapshot: () => r,
		subscribe: (i) => {
			let a = () => {
				let a = at(e, t, n);
				(a.slots !== r.slots || a.inputInk !== r.inputInk || a.border !== r.border || a.borderHover !== r.borderHover || a.errorText !== r.errorText || a.errorBorder !== r.errorBorder) && (r = a, i());
			}, o = w([e], a);
			return a(), o;
		}
	};
};
function st({ presentation: e = "card", securityCodeOnly: t = !1, cardFields: n, details: r, footer: i, reserveFooterSpace: a = !1, hasReservedTrailingMessageSpace: o = !1, dataTheme: s = nt, brandMotionKey: c, insetSize: l, className: u, cardFieldsClassName: d, detailsClassName: f, footerClassName: p, rootAttributes: m }) {
	let { className: g, ...v } = m ?? {}, y = e === "card", x = Object.fromEntries(Object.entries(v.style ?? {}).filter(([e]) => e.startsWith("--pc-color-input-")).map(([e, t]) => [`--_pc-explicit-input-${e.slice(17)}`, t])), S = a || i != null, C = y && s !== "neutral" && s !== nt, ne = y && t && (C || a), T = ne && S, [E, ie] = de(null), ae = F(null);
	_(() => {
		let e = ae.current, t = E?.ownerDocument.defaultView;
		if (!y || !E || !t || !e?.animate) return;
		let n = () => {
			let { backgroundColor: e, backgroundImage: n } = t.getComputedStyle(E);
			return {
				theme: E.getAttribute("data-theme"),
				colour: e,
				tone: n === "none" ? h(e) : null
			};
		}, r = t.matchMedia("(prefers-reduced-motion: reduce)"), i = n(), a, o = w([E], () => {
			let o = n(), { theme: s, colour: c, tone: l } = i;
			if (i = o, s === o.theme && c === o.colour && l === o.tone) return;
			let u = a && (a.playState === "running" || a.playState === "paused") ? t.getComputedStyle(e).backgroundColor : c;
			if (a?.cancel(), a = void 0, r.matches || s === o.theme || !l || !o.tone || u === o.colour) return;
			let d = h(u) === o.tone ? u : `color-mix(in oklab, ${o.colour} 88%, ${u})`;
			a = e.animate([{ backgroundColor: d }, { backgroundColor: o.colour }], {
				duration: 220,
				easing: "ease-in-out"
			});
		}), s = () => {
			r.matches && a?.cancel();
		};
		return r.addEventListener("change", s), () => {
			o(), r.removeEventListener("change", s), a?.cancel();
		};
	}, [y, E]);
	let oe = y ? E : null, se = ee(E, void 0, void 0, s, { preferRenderedSurface: !0 }), D = se === "dark" ? "dark" : "light", O = y && D === "dark", k = ue(() => ot(oe, O, C), [
		oe,
		O,
		C
	]), A = et(k.subscribe, k.getSnapshot, () => it), ce = j((e) => {
		ie(e?.parentElement ?? null);
	}, []), M = { colorScheme: y ? D : void 0 }, N = o ? ["block-start", "inline"] : "all", le = {
		"--pc-resolved-credit-card-text": se === "dark" ? "#ffffff" : "#000000",
		"--pc-internal-card-input-ink": A.inputInk,
		"--pc-resolved-card-input-border": A.border,
		"--pc-resolved-card-input-border-hover": A.borderHover,
		"--pc-resolved-card-error-text": A.errorText,
		"--pc-resolved-card-error-border": A.errorBorder,
		...v.style,
		...x
	};
	return /* @__PURE__ */ L(te, {
		as: "div",
		...v,
		"data-pc-ui": "",
		style: le,
		size: "xl",
		"data-slot": v["data-slot"] ?? (y ? "credit-card-layout" : void 0),
		"data-pc-card-control-tone": y ? D : void 0,
		"data-pc-input-context": A.slots || void 0,
		dataTheme: y ? s : "neutral",
		chrome: !1,
		spacing: "flush",
		inset: y ? N : void 0,
		insetSize: y ? l : void 0,
		className: b(y ? [
			"relative isolate flex w-full min-w-0 flex-col overflow-hidden rounded-[var(--pc-radius-credit-card-panel,var(--pc-radius-panel,var(--pc-radius-3xl)))] border border-[var(--pc-color-credit-card-panel-border,var(--pc-color-panel-border,var(--pc-card-border-default,var(--pc-resolved-context-surface-border,var(--pc-color-border)))))] bg-[var(--pc-resolved-credit-card-background)] text-[var(--pc-resolved-card-input-text)]",
			t ? "min-h-[var(--pc-internal-saved-card-min-height,0px)]" : "min-h-44 md:min-h-48",
			ne && "[--pc-internal-saved-card-min-height:12.5rem] @min-[32rem]:[--pc-internal-saved-card-min-height:14rem]",
			re("creditCardPanel"),
			"shadow-none",
			"[--pc-resolved-credit-card-background:var(--pc-color-credit-card-panel-background,var(--pc-color-panel-background,var(--pc-card-background-default,var(--pc-resolved-theme-surface))))]",
			C ? "[--pc-card-border-default:var(--pc-resolved-card-network-border,var(--pc-color-border-weakest))]" : "[--pc-card-background-default:var(--pc-color-card,var(--pc-color-muted,var(--pc-resolved-theme-muted-background,var(--pc-resolved-theme-surface))))]",
			"[--pc-resolved-autofill-backing:var(--pc-resolved-credit-card-background)]"
		].filter(Boolean).join(" ") : "relative w-full min-w-0", g, u),
		children: [
			y && /* @__PURE__ */ I("div", {
				"data-pc-ui": "",
				ref: ae,
				"aria-hidden": "true",
				"data-slot": "credit-card-layout-brand-colour-transition",
				className: "pointer-events-none absolute inset-0 z-0"
			}),
			/* @__PURE__ */ I("div", {
				"data-pc-ui": "",
				ref: ce,
				"aria-hidden": "true",
				"data-slot": "credit-card-layout-ambient-glow",
				style: {
					backgroundImage: "var(--pc-background-credit-card-panel-highlight,radial-gradient(128% 102% at 12% 0%,rgb(255 255 255 / 4%),transparent 44%),linear-gradient(136deg,rgb(255 255 255 / 1%),transparent 48%))",
					opacity: C ? "var(--pc-opacity-credit-card-panel-highlight,0.8)" : 0
				},
				className: "pointer-events-none absolute inset-0 z-0 transition-opacity duration-[220ms] ease-in-out motion-reduce:transition-none"
			}),
			/* @__PURE__ */ I("div", {
				"data-pc-ui": "",
				"aria-hidden": "true",
				"data-slot": "credit-card-layout-spotlight-inner",
				className: "pointer-events-none absolute inset-0 z-0 hidden"
			}),
			/* @__PURE__ */ I("div", {
				"data-pc-ui": "",
				"aria-hidden": "true",
				"data-slot": "credit-card-layout-brand-sheen",
				className: b("pointer-events-none absolute -inset-x-1 inset-y-0 z-0 hidden", C && "pc-card-brand-sheen-enter")
			}, `sheen:${c ?? s}`),
			/* @__PURE__ */ I("div", {
				"data-pc-ui": "",
				style: M,
				"data-slot": "credit-card-layout-card-fields",
				className: b(y ? "relative z-10 w-full min-w-0" : "contents", T && r == null && "grow", d),
				children: /* @__PURE__ */ I("div", {
					"data-pc-ui": "",
					"data-slot": "credit-card-layout-card-fields-content",
					className: y ? "w-full min-w-0" : "contents",
					children: n
				})
			}),
			r != null && /* @__PURE__ */ I("div", {
				"data-pc-ui": "",
				style: M,
				"data-slot": "credit-card-layout-details",
				className: b(y ? "relative z-10 mt-3 w-full min-w-0" : "contents", T && "grow", f),
				children: /* @__PURE__ */ I("div", {
					"data-pc-ui": "",
					"data-slot": "credit-card-layout-details-content",
					className: y ? "w-full min-w-0" : "contents",
					children: r
				})
			}),
			S && /* @__PURE__ */ I("div", {
				"data-pc-ui": "",
				style: M,
				"data-slot": "credit-card-layout-footer",
				"aria-hidden": i == null || void 0,
				className: b("relative z-10 mt-4 flex min-h-8 flex-wrap items-center justify-end gap-2", i == null && "invisible", p),
				children: i
			})
		]
	});
}
// ../ui-foundation/src/lib/QrCodeField.tsx
var ct = A(async () => ({ default: (await import("./esm-CO_0TFHl.js")).QRCodeSVG })), R = {
	container: `${d.container} w-full min-w-0`,
	label: `${p} ${u}`,
	wrapper: "flex w-full min-w-0 flex-col items-center gap-3 rounded-[var(--pc-radius-2xl)] border border-[var(--pc-color-border-weakest)] p-4",
	qrCode: "block h-auto max-w-full shrink-0",
	message: {
		error: f.error,
		helper: f.helper,
		darkErrorTone: d.message.darkErrorTone,
		darkHelperTone: d.message.darkHelperTone
	}
};
function lt({ value: e, label: t, hideLabel: i = !1, ariaLabel: o, helperText: s, belowFieldContent: c, belowFieldContentInheritsTheme: l = !0, error: u, variant: d, containerClassName: f, className: p, labelClassName: m, messageClassName: h, helperClassName: g, errorClassName: _, reserveMessageSpace: y = !0, size: ee = 192, level: te = "M", marginSize: ne = 2, copyable: re = !0, copyLabel: w = "Copy", copiedLabel: E = "Copied", copyErrorLabel: ie = "Could not copy", "aria-describedby": ae, bgColor: oe, fgColor: D, minVersion: O, boostLevel: k, imageSettings: A }) {
	let j = N(), ce = `${j}-label`, M = `${j}-message`, le = `${j}-value`, { status: P, copy: ue } = C(), F = Array.isArray(e) ? e.join("") : e, de = a(t), et = !!t && !i, { dataTheme: nt } = r({
		variant: d,
		hasError: !!u
	}), rt = o ?? de ?? "QR code", it = [
		ae,
		u || s ? M : null,
		le
	].filter(Boolean).join(" "), at = et ? /* @__PURE__ */ I("div", {
		"data-pc-ui": "",
		id: ce,
		className: b(R.label, m),
		title: de,
		children: t
	}) : null;
	return /* @__PURE__ */ L(n, {
		baseClassName: R.container,
		containerClassName: f,
		belowFieldContent: c,
		belowFieldContentInheritsTheme: l,
		dataTheme: nt,
		styles: R.message,
		error: u,
		helper: s,
		messageClassName: h,
		helperClassName: g,
		errorClassName: _,
		reserveSpace: y,
		messageId: M,
		children: [at, /* @__PURE__ */ L("div", {
			"data-pc-ui": "",
			"data-slot": "qr-code-field",
			className: b(R.wrapper, p),
			children: [
				/* @__PURE__ */ I(se, {
					fallback: /* @__PURE__ */ I("div", {
						"data-pc-ui": "",
						role: "status",
						"aria-label": "Loading QR code",
						"aria-busy": "true",
						style: {
							width: ee,
							maxWidth: "100%",
							aspectRatio: "1"
						}
					}),
					children: /* @__PURE__ */ I(ct, {
						value: e,
						size: ee,
						level: te,
						marginSize: ne,
						bgColor: oe,
						fgColor: D,
						minVersion: O,
						boostLevel: k,
						imageSettings: A,
						role: "img",
						"aria-label": et ? void 0 : rt,
						"aria-labelledby": et ? ce : void 0,
						"aria-describedby": it,
						className: R.qrCode
					})
				}),
				/* @__PURE__ */ I("span", {
					"data-pc-ui": "",
					id: le,
					className: "sr-only",
					children: F
				}),
				re && /* @__PURE__ */ L(tt, { children: [/* @__PURE__ */ L("span", {
					"data-pc-ui": "",
					role: "status",
					"aria-live": "polite",
					className: "sr-only",
					children: [P === "copied" && E, P === "error" && ie]
				}), /* @__PURE__ */ I(v, {
					type: "button",
					appearance: "outline",
					variant: "neutral",
					size: "sm",
					label: P === "copied" ? E : w,
					"aria-label": `${w} ${rt}`,
					disabled: !F,
					onClick: () => {
						ue(F);
					},
					leadingIcon: {
						copied: /* @__PURE__ */ I(S, {}),
						error: /* @__PURE__ */ I(T, {}),
						idle: /* @__PURE__ */ I(x, {})
					}[P]
				})] })
			]
		})]
	});
}
o(lt);
// ../ui-foundation/src/lib/cashierFormLayout.ts
var ut = "grid grid-cols-1 items-start gap-x-[var(--pc-resolved-space-inline-gap,0.5rem)] gap-y-[var(--pc-resolved-space-stack-gap,0.75rem)]", dt = "mbs-[var(--pc-resolved-space-stack-gap,0.75rem)]";
// ../cashier-ui/src/PaymentFieldView.tsx
function en(e) {
	switch (e.kind) {
		case "input": return /* @__PURE__ */ I(s, {
			...e.control,
			validationMode: "external"
		});
		case "select": return /* @__PURE__ */ I(ne, {
			...e.control,
			validationMode: "external",
			children: e.options.map((e, t) => /* @__PURE__ */ I("option", {
				"data-pc-ui": "",
				value: e.value,
				disabled: e.disabled,
				children: e.label
			}, `${e.value}-${String(t)}`))
		});
		case "toggle": return /* @__PURE__ */ I(E, {
			...e.control,
			validationMode: "external"
		});
		case "display": return /* @__PURE__ */ I("div", {
			"data-pc-ui": "",
			"data-payment-field-display": e.fieldId,
			children: /* @__PURE__ */ I(s, {
				label: e.label,
				value: e.value,
				readOnly: !0,
				copyValue: e.value,
				copyLabel: e.copyLabel,
				copiedLabel: e.copiedLabel,
				copyErrorLabel: e.copyErrorLabel,
				copyButtonProps: { "data-payment-field-display-copy": e.fieldId },
				"data-payment-field-display-value": e.fieldId,
				inputClassName: "font-mono"
			})
		});
		case "qrcode": return e.value ? /* @__PURE__ */ I("div", {
			"data-pc-ui": "",
			"data-payment-field-qrcode": e.fieldId,
			children: /* @__PURE__ */ I(lt, {
				copyLabel: e.copyLabel,
				copiedLabel: e.copiedLabel,
				copyErrorLabel: e.copyErrorLabel,
				label: e.label,
				value: e.value,
				hideLabel: !0,
				reserveMessageSpace: !1
			})
		}) : null;
	}
}
function tn({ fieldId: e, attributes: t, before: n, children: r, after: i, afterRow: a, afterRowAttributes: o }) {
	return /* @__PURE__ */ L(oe, { children: [/* @__PURE__ */ L("div", {
		"data-pc-ui": "",
		...t,
		"data-payment-field-row": e,
		children: [
			n,
			r,
			i
		]
	}), a && /* @__PURE__ */ I("div", {
		"data-pc-ui": "",
		...o,
		children: a
	})] });
}
// ../../node_modules/deepmerge/dist/es.js
var nn = function(e) {
	return !!e && typeof e == "object" && !function(e) {
		var t = Object.prototype.toString.call(e);
		return t === "[object RegExp]" || t === "[object Date]" || e.$$typeof === rn;
	}(e);
}, rn = typeof Symbol == "function" && Symbol.for ? Symbol.for("react.element") : 60103;
function an(e, t) {
	return t.clone !== !1 && t.isMergeableObject(e) ? cn(function(e) {
		return Array.isArray(e) ? [] : {};
	}(e), e, t) : e;
}
function on(e, t, n) {
	return e.concat(t).map(function(e) {
		return an(e, n);
	});
}
function sn(e, t, n) {
	var r = {};
	return n.isMergeableObject(e) && Object.keys(e).forEach(function(t) {
		r[t] = an(e[t], n);
	}), Object.keys(t).forEach(function(i) {
		r[i] = !n.isMergeableObject(t[i]) || !e[i] ? an(t[i], n) : cn(e[i], t[i], n);
	}), r;
}
function cn(e, t, n) {
	n ||= {}, n.arrayMerge = n.arrayMerge || on, n.isMergeableObject = n.isMergeableObject || nn;
	var r = Array.isArray(t);
	return r === Array.isArray(e) ? r ? n.arrayMerge(e, t, n) : sn(e, t, n) : an(t, n);
}
cn.all = function(e, t) {
	if (!Array.isArray(e)) throw Error("first argument should be an array");
	return e.reduce(function(e, n) {
		return cn(e, n, t);
	}, {});
};
var ln = cn, un = typeof global == "object" && global && global.Object === Object && global, dn = typeof self == "object" && self && self.Object === Object && self, z = un || dn || Function("return this")(), B = z.Symbol, er = Object.prototype, tr = er.hasOwnProperty, nr = er.toString, rr = B ? B.toStringTag : void 0;
function ir(e) {
	var t = tr.call(e, rr), n = e[rr];
	try {
		e[rr] = void 0;
		var r = !0;
	} catch {}
	var i = nr.call(e);
	return r && (t ? e[rr] = n : delete e[rr]), i;
}
// ../../node_modules/lodash-es/_objectToString.js
var ar = Object.prototype.toString, or = "[object Null]", sr = "[object Undefined]", cr = B ? B.toStringTag : void 0;
function V(e) {
	return e == null ? e === void 0 ? sr : or : cr && cr in Object(e) ? ir(e) : function(e) {
		return ar.call(e);
	}(e);
}
// ../../node_modules/lodash-es/_overArg.js
function lr(e, t) {
	return function(n) {
		return e(t(n));
	};
}
// ../../node_modules/lodash-es/_getPrototype.js
var ur = lr(Object.getPrototypeOf, Object);
// ../../node_modules/lodash-es/isObjectLike.js
function dr(e) {
	return typeof e == "object" && !!e;
}
// ../../node_modules/lodash-es/isPlainObject.js
var ei = "[object Object]", ti = Function.prototype, ni = Object.prototype, ri = ti.toString, ii = ni.hasOwnProperty, ai = ri.call(Object);
function oi(e) {
	if (!dr(e) || V(e) != ei) return !1;
	var t = ur(e);
	if (t === null) return !0;
	var n = ii.call(t, "constructor") && t.constructor;
	return typeof n == "function" && n instanceof n && ri.call(n) == ai;
}
// ../../node_modules/lodash-es/eq.js
function si(e, t) {
	return e === t || e !== e && t !== t;
}
// ../../node_modules/lodash-es/_assocIndexOf.js
function ci(e, t) {
	for (var n = e.length; n--;) if (si(e[n][0], t)) return n;
	return -1;
}
// ../../node_modules/lodash-es/_listCacheDelete.js
var li = Array.prototype.splice;
// ../../node_modules/lodash-es/_ListCache.js
function H(e) {
	var t = -1, n = e == null ? 0 : e.length;
	for (this.clear(); ++t < n;) {
		var r = e[t];
		this.set(r[0], r[1]);
	}
}
H.prototype.clear = function() {
	this.__data__ = [], this.size = 0;
}, H.prototype.delete = function(e) {
	var t = this.__data__, n = ci(t, e);
	return n < 0 ? !1 : (n == t.length - 1 ? t.pop() : li.call(t, n, 1), --this.size, !0);
}, H.prototype.get = function(e) {
	var t = this.__data__, n = ci(t, e);
	return n < 0 ? void 0 : t[n][1];
}, H.prototype.has = function(e) {
	return ci(this.__data__, e) > -1;
}, H.prototype.set = function(e, t) {
	var n = this.__data__, r = ci(n, e);
	return r < 0 ? (++this.size, n.push([e, t])) : n[r][1] = t, this;
};
// ../../node_modules/lodash-es/isObject.js
function ui(e) {
	var t = typeof e;
	return e != null && (t == "object" || t == "function");
}
// ../../node_modules/lodash-es/isFunction.js
var di = "[object AsyncFunction]", ea = "[object Function]", ta = "[object GeneratorFunction]", na = "[object Proxy]";
function ra(e) {
	if (!ui(e)) return !1;
	var t = V(e);
	return t == ea || t == ta || t == di || t == na;
}
// ../../node_modules/lodash-es/_coreJsData.js
var ia = z["__core-js_shared__"], aa = function() {
	var e = /[^.]+$/.exec(ia && ia.keys && ia.keys.IE_PROTO || "");
	return e ? "Symbol(src)_1." + e : "";
}(), oa = Function.prototype.toString;
function sa(e) {
	if (e != null) {
		try {
			return oa.call(e);
		} catch {}
		try {
			return e + "";
		} catch {}
	}
	return "";
}
// ../../node_modules/lodash-es/_baseIsNative.js
var ca = /[\\^$.*+?()[\]{}|]/g, la = /^\[object .+?Constructor\]$/, ua = Function.prototype, da = Object.prototype, eo = ua.toString, to = da.hasOwnProperty, no = RegExp("^" + eo.call(to).replace(ca, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$");
// ../../node_modules/lodash-es/_getNative.js
function ro(e, t) {
	var n = function(e, t) {
		return e?.[t];
	}(e, t);
	return ui(n) && !function(e) {
		return !!aa && aa in e;
	}(n) && (ra(n) ? no : la).test(sa(n)) ? n : void 0;
}
// ../../node_modules/lodash-es/_Map.js
var io = ro(z, "Map"), ao = ro(Object, "create"), oo = "__lodash_hash_undefined__", so = Object.prototype.hasOwnProperty, co = Object.prototype.hasOwnProperty, lo = "__lodash_hash_undefined__";
// ../../node_modules/lodash-es/_Hash.js
function uo(e) {
	var t = -1, n = e == null ? 0 : e.length;
	for (this.clear(); ++t < n;) {
		var r = e[t];
		this.set(r[0], r[1]);
	}
}
uo.prototype.clear = function() {
	this.__data__ = ao ? ao(null) : {}, this.size = 0;
}, uo.prototype.delete = function(e) {
	var t = this.has(e) && delete this.__data__[e];
	return this.size -= +!!t, t;
}, uo.prototype.get = function(e) {
	var t = this.__data__;
	if (ao) {
		var n = t[e];
		return n === oo ? void 0 : n;
	}
	return so.call(t, e) ? t[e] : void 0;
}, uo.prototype.has = function(e) {
	var t = this.__data__;
	return ao ? t[e] !== void 0 : co.call(t, e);
}, uo.prototype.set = function(e, t) {
	var n = this.__data__;
	return this.size += +!this.has(e), n[e] = ao && t === void 0 ? lo : t, this;
};
// ../../node_modules/lodash-es/_getMapData.js
function es(e, t) {
	var n = e.__data__;
	return function(e) {
		var t = typeof e;
		return t == "string" || t == "number" || t == "symbol" || t == "boolean" ? e !== "__proto__" : e === null;
	}(t) ? n[typeof t == "string" ? "string" : "hash"] : n.map;
}
// ../../node_modules/lodash-es/_MapCache.js
function U(e) {
	var t = -1, n = e == null ? 0 : e.length;
	for (this.clear(); ++t < n;) {
		var r = e[t];
		this.set(r[0], r[1]);
	}
}
U.prototype.clear = function() {
	this.size = 0, this.__data__ = {
		hash: new uo(),
		map: new (io || H)(),
		string: new uo()
	};
}, U.prototype.delete = function(e) {
	var t = es(this, e).delete(e);
	return this.size -= +!!t, t;
}, U.prototype.get = function(e) {
	return es(this, e).get(e);
}, U.prototype.has = function(e) {
	return es(this, e).has(e);
}, U.prototype.set = function(e, t) {
	var n = es(this, e), r = n.size;
	return n.set(e, t), this.size += n.size == r ? 0 : 1, this;
};
// ../../node_modules/lodash-es/_stackSet.js
var ts = 200;
// ../../node_modules/lodash-es/_Stack.js
function ns(e) {
	var t = this.__data__ = new H(e);
	this.size = t.size;
}
ns.prototype.clear = function() {
	this.__data__ = new H(), this.size = 0;
}, ns.prototype.delete = function(e) {
	var t = this.__data__, n = t.delete(e);
	return this.size = t.size, n;
}, ns.prototype.get = function(e) {
	return this.__data__.get(e);
}, ns.prototype.has = function(e) {
	return this.__data__.has(e);
}, ns.prototype.set = function(e, t) {
	var n = this.__data__;
	if (n instanceof H) {
		var r = n.__data__;
		if (!io || r.length < ts - 1) return r.push([e, t]), this.size = ++n.size, this;
		n = this.__data__ = new U(r);
	}
	return n.set(e, t), this.size = n.size, this;
};
// ../../node_modules/lodash-es/_defineProperty.js
var rs = function() {
	try {
		var e = ro(Object, "defineProperty");
		return e({}, "", {}), e;
	} catch {}
}();
// ../../node_modules/lodash-es/_baseAssignValue.js
function is(e, t, n) {
	t == "__proto__" && rs ? rs(e, t, {
		configurable: !0,
		enumerable: !0,
		value: n,
		writable: !0
	}) : e[t] = n;
}
// ../../node_modules/lodash-es/_assignValue.js
var as = Object.prototype.hasOwnProperty;
function os(e, t, n) {
	var r = e[t];
	(!(as.call(e, t) && si(r, n)) || n === void 0 && !(t in e)) && is(e, t, n);
}
// ../../node_modules/lodash-es/_copyObject.js
function ss(e, t, n, r) {
	var i = !n;
	n ||= {};
	for (var a = -1, o = t.length; ++a < o;) {
		var s = t[a], c = r ? r(n[s], e[s], s, n, e) : void 0;
		c === void 0 && (c = e[s]), i ? is(n, s, c) : os(n, s, c);
	}
	return n;
}
// ../../node_modules/lodash-es/_baseIsArguments.js
var cs = "[object Arguments]";
function ls(e) {
	return dr(e) && V(e) == cs;
}
// ../../node_modules/lodash-es/isArguments.js
var us = Object.prototype, ds = us.hasOwnProperty, ec = us.propertyIsEnumerable, tc = ls(function() {
	return arguments;
}()) ? ls : function(e) {
	return dr(e) && ds.call(e, "callee") && !ec.call(e, "callee");
}, nc = Array.isArray, rc = typeof exports == "object" && exports && !exports.nodeType && exports, ic = rc && typeof module == "object" && module && !module.nodeType && module, ac = ic && ic.exports === rc ? z.Buffer : void 0, oc = (ac ? ac.isBuffer : void 0) || function() {
	return !1;
}, sc = 0x1fffffffffffff, cc = /^(?:0|[1-9]\d*)$/;
function lc(e, t) {
	var n = typeof e;
	return !!(t ??= sc) && (n == "number" || n != "symbol" && cc.test(e)) && e > -1 && e % 1 == 0 && e < t;
}
// ../../node_modules/lodash-es/isLength.js
var uc = 0x1fffffffffffff;
function dc(e) {
	return typeof e == "number" && e > -1 && e % 1 == 0 && e <= uc;
}
var W = {};
W["[object Float32Array]"] = W["[object Float64Array]"] = W["[object Int8Array]"] = W["[object Int16Array]"] = W["[object Int32Array]"] = W["[object Uint8Array]"] = W["[object Uint8ClampedArray]"] = W["[object Uint16Array]"] = W["[object Uint32Array]"] = !0, W["[object Arguments]"] = W["[object Array]"] = W["[object ArrayBuffer]"] = W["[object Boolean]"] = W["[object DataView]"] = W["[object Date]"] = W["[object Error]"] = W["[object Function]"] = W["[object Map]"] = W["[object Number]"] = W["[object Object]"] = W["[object RegExp]"] = W["[object Set]"] = W["[object String]"] = W["[object WeakMap]"] = !1;
var el = function(e) {
	return dr(e) && dc(e.length) && !!W[V(e)];
}, tl = Object.prototype.hasOwnProperty;
function nl(e, t) {
	var n = nc(e), r = !n && tc(e), i = !n && !r && oc(e), a = !n && !r && !i && el(e), o = n || r || i || a, s = o ? function(e, t) {
		for (var n = -1, r = Array(e); ++n < e;) r[n] = t(n);
		return r;
	}(e.length, String) : [], c = s.length;
	for (var l in e) (t || tl.call(e, l)) && !(o && (l == "length" || i && (l == "offset" || l == "parent") || a && (l == "buffer" || l == "byteLength" || l == "byteOffset") || lc(l, c))) && s.push(l);
	return s;
}
// ../../node_modules/lodash-es/_isPrototype.js
var rl = Object.prototype;
function il(e) {
	var t = e && e.constructor;
	return e === (typeof t == "function" && t.prototype || rl);
}
// ../../node_modules/lodash-es/_nativeKeys.js
var al = lr(Object.keys, Object), ol = Object.prototype.hasOwnProperty;
function sl(e) {
	if (!il(e)) return al(e);
	var t = [];
	for (var n in Object(e)) ol.call(e, n) && n != "constructor" && t.push(n);
	return t;
}
// ../../node_modules/lodash-es/isArrayLike.js
function cl(e) {
	return e != null && dc(e.length) && !ra(e);
}
// ../../node_modules/lodash-es/keys.js
function ll(e) {
	return cl(e) ? nl(e) : sl(e);
}
// ../../node_modules/lodash-es/_nativeKeysIn.js
function ul(e) {
	var t = [];
	if (e != null) for (var n in Object(e)) t.push(n);
	return t;
}
// ../../node_modules/lodash-es/_baseKeysIn.js
var dl = Object.prototype.hasOwnProperty;
function eu(e) {
	if (!ui(e)) return ul(e);
	var t = il(e), n = [];
	for (var r in e) (r != "constructor" || !t && dl.call(e, r)) && n.push(r);
	return n;
}
// ../../node_modules/lodash-es/keysIn.js
function tu(e) {
	return cl(e) ? nl(e, !0) : eu(e);
}
// ../../node_modules/lodash-es/_cloneBuffer.js
var nu = typeof exports == "object" && exports && !exports.nodeType && exports, ru = nu && typeof module == "object" && module && !module.nodeType && module, iu = ru && ru.exports === nu ? z.Buffer : void 0, au = iu ? iu.allocUnsafe : void 0;
function ou(e, t) {
	if (t) return e.slice();
	var n = e.length, r = au ? au(n) : new e.constructor(n);
	return e.copy(r), r;
}
// ../../node_modules/lodash-es/_copyArray.js
function su(e, t) {
	var n = -1, r = e.length;
	for (t ||= Array(r); ++n < r;) t[n] = e[n];
	return t;
}
// ../../node_modules/lodash-es/_arrayFilter.js
function cu(e, t) {
	for (var n = -1, r = e == null ? 0 : e.length, i = 0, a = []; ++n < r;) {
		var o = e[n];
		t(o, n, e) && (a[i++] = o);
	}
	return a;
}
// ../../node_modules/lodash-es/stubArray.js
function lu() {
	return [];
}
// ../../node_modules/lodash-es/_getSymbols.js
var uu = Object.prototype.propertyIsEnumerable, du = Object.getOwnPropertySymbols, ed = du ? function(e) {
	return e == null ? [] : (e = Object(e), cu(du(e), function(t) {
		return uu.call(e, t);
	}));
} : lu;
// ../../node_modules/lodash-es/_arrayPush.js
function td(e, t) {
	for (var n = -1, r = t.length, i = e.length; ++n < r;) e[i + n] = t[n];
	return e;
}
// ../../node_modules/lodash-es/_getSymbolsIn.js
var nd = Object.getOwnPropertySymbols ? function(e) {
	for (var t = []; e;) td(t, ed(e)), e = ur(e);
	return t;
} : lu;
// ../../node_modules/lodash-es/_baseGetAllKeys.js
function rd(e, t, n) {
	var r = t(e);
	return nc(e) ? r : td(r, n(e));
}
// ../../node_modules/lodash-es/_getAllKeys.js
function id(e) {
	return rd(e, ll, ed);
}
// ../../node_modules/lodash-es/_getAllKeysIn.js
function ad(e) {
	return rd(e, tu, nd);
}
// ../../node_modules/lodash-es/_DataView.js
var od = ro(z, "DataView"), sd = ro(z, "Promise"), cd = ro(z, "Set"), ld = ro(z, "WeakMap"), ud = "[object Map]", dd = "[object Object]", ef = "[object Promise]", tf = "[object Set]", nf = "[object WeakMap]", rf = "[object DataView]", af = sa(od), of = sa(io), sf = sa(sd), cf = sa(cd), lf = sa(ld), uf = V;
(od && uf(new od(/* @__PURE__ */ new ArrayBuffer(1))) != rf || io && uf(new io()) != ud || sd && uf(sd.resolve()) != ef || cd && uf(new cd()) != tf || ld && uf(new ld()) != nf) && (uf = function(e) {
	var t = V(e), n = t == dd ? e.constructor : void 0, r = n ? sa(n) : "";
	if (r) switch (r) {
		case af: return rf;
		case of: return ud;
		case sf: return ef;
		case cf: return tf;
		case lf: return nf;
	}
	return t;
});
var df = uf, ep = Object.prototype.hasOwnProperty, tp = z.Uint8Array;
// ../../node_modules/lodash-es/_cloneArrayBuffer.js
function np(e) {
	var t = new e.constructor(e.byteLength);
	return new tp(t).set(new tp(e)), t;
}
// ../../node_modules/lodash-es/_cloneDataView.js
function rp(e, t) {
	var n = t ? np(e.buffer) : e.buffer;
	return new e.constructor(n, e.byteOffset, e.byteLength);
}
// ../../node_modules/lodash-es/_cloneRegExp.js
var ip = /\w*$/;
function ap(e) {
	var t = new e.constructor(e.source, ip.exec(e));
	return t.lastIndex = e.lastIndex, t;
}
// ../../node_modules/lodash-es/_cloneSymbol.js
var op = B ? B.prototype : void 0, sp = op ? op.valueOf : void 0;
function cp(e) {
	return sp ? Object(sp.call(e)) : {};
}
// ../../node_modules/lodash-es/_cloneTypedArray.js
function lp(e, t) {
	var n = t ? np(e.buffer) : e.buffer;
	return new e.constructor(n, e.byteOffset, e.length);
}
// ../../node_modules/lodash-es/_initCloneByTag.js
var up = "[object Boolean]", dp = "[object Date]", em = "[object Map]", tm = "[object Number]", nm = "[object RegExp]", rm = "[object Set]", im = "[object String]", am = "[object Symbol]", om = "[object ArrayBuffer]", sm = "[object DataView]", cm = "[object Float32Array]", lm = "[object Float64Array]", um = "[object Int8Array]", dm = "[object Int16Array]", eh = "[object Int32Array]", th = "[object Uint8Array]", nh = "[object Uint8ClampedArray]", rh = "[object Uint16Array]", ih = "[object Uint32Array]";
function ah(e, t, n) {
	var r = e.constructor;
	switch (t) {
		case om: return np(e);
		case up:
		case dp: return new r(+e);
		case sm: return rp(e, n);
		case cm:
		case lm:
		case um:
		case dm:
		case eh:
		case th:
		case nh:
		case rh:
		case ih: return lp(e, n);
		case em: return new r();
		case tm:
		case im: return new r(e);
		case nm: return ap(e);
		case rm: return new r();
		case am: return cp(e);
	}
}
// ../../node_modules/lodash-es/_baseCreate.js
var oh = Object.create, sh = function() {
	function e() {}
	return function(t) {
		if (!ui(t)) return {};
		if (oh) return oh(t);
		e.prototype = t;
		var n = new e();
		return e.prototype = void 0, n;
	};
}(), ch = "[object Map]", lh = function(e) {
	return dr(e) && df(e) == ch;
}, uh = "[object Set]", dh = function(e) {
	return dr(e) && df(e) == uh;
}, eg = 1, tg = 2, ng = 4, rg = "[object Arguments]", ig = "[object Function]", ag = "[object GeneratorFunction]", og = "[object Object]", G = {};
G[rg] = G["[object Array]"] = G["[object ArrayBuffer]"] = G["[object DataView]"] = G["[object Boolean]"] = G["[object Date]"] = G["[object Float32Array]"] = G["[object Float64Array]"] = G["[object Int8Array]"] = G["[object Int16Array]"] = G["[object Int32Array]"] = G["[object Map]"] = G["[object Number]"] = G[og] = G["[object RegExp]"] = G["[object Set]"] = G["[object String]"] = G["[object Symbol]"] = G["[object Uint8Array]"] = G["[object Uint8ClampedArray]"] = G["[object Uint16Array]"] = G["[object Uint32Array]"] = !0, G["[object Error]"] = G[ig] = G["[object WeakMap]"] = !1;
function sg(e, t, n, r, i, a) {
	var o, s = t & eg, c = t & tg, l = t & ng;
	if (n && (o = i ? n(e, r, i, a) : n(e)), o !== void 0) return o;
	if (!ui(e)) return e;
	var u = nc(e);
	if (u) {
		if (o = function(e) {
			var t = e.length, n = new e.constructor(t);
			return t && typeof e[0] == "string" && ep.call(e, "index") && (n.index = e.index, n.input = e.input), n;
		}(e), !s) return su(e, o);
	} else {
		var d = df(e), f = d == ig || d == ag;
		if (oc(e)) return ou(e, s);
		if (d == og || d == rg || f && !i) {
			if (o = c || f ? {} : function(e) {
				return typeof e.constructor == "function" && !il(e) ? sh(ur(e)) : {};
			}(e), !s) return c ? function(e, t) {
				return ss(e, nd(e), t);
			}(e, function(e, t) {
				return e && ss(t, tu(t), e);
			}(o, e)) : function(e, t) {
				return ss(e, ed(e), t);
			}(e, function(e, t) {
				return e && ss(t, ll(t), e);
			}(o, e));
		} else {
			if (!G[d]) return i ? e : {};
			o = ah(e, d, s);
		}
	}
	a ||= new ns();
	var p = a.get(e);
	if (p) return p;
	a.set(e, o), dh(e) ? e.forEach(function(r) {
		o.add(sg(r, t, n, r, e, a));
	}) : lh(e) && e.forEach(function(r, i) {
		o.set(i, sg(r, t, n, i, e, a));
	});
	var m = u ? void 0 : (l ? c ? ad : id : c ? tu : ll)(e);
	return function(e, t) {
		for (var n = -1, r = e == null ? 0 : e.length; ++n < r && t(e[n], n, e) !== !1;);
		return e;
	}(m || e, function(r, i) {
		m && (i = r, r = e[i]), os(o, i, sg(r, t, n, i, e, a));
	}), o;
}
// ../../node_modules/lodash-es/cloneDeep.js
var cg = 1, lg = 4;
function ug(e) {
	return sg(e, cg | lg);
}
// ../../node_modules/tiny-warning/dist/tiny-warning.esm.js
var K = /* @__PURE__ */ e((/* @__PURE__ */ t(((e, t) => {
	var n = Array.isArray, r = Object.keys, i = Object.prototype.hasOwnProperty, a = typeof Element < "u";
	function o(e, t) {
		if (e === t) return !0;
		if (e && t && typeof e == "object" && typeof t == "object") {
			var s = n(e), c = n(t), l, u, d;
			if (s && c) {
				if ((u = e.length) != t.length) return !1;
				for (l = u; l-- !== 0;) if (!o(e[l], t[l])) return !1;
				return !0;
			}
			if (s != c) return !1;
			var f = e instanceof Date, p = t instanceof Date;
			if (f != p) return !1;
			if (f && p) return e.getTime() == t.getTime();
			var m = e instanceof RegExp, h = t instanceof RegExp;
			if (m != h) return !1;
			if (m && h) return e.toString() == t.toString();
			var g = r(e);
			if ((u = g.length) !== r(t).length) return !1;
			for (l = u; l-- !== 0;) if (!i.call(t, g[l])) return !1;
			if (a && e instanceof Element && t instanceof Element) return e === t;
			for (l = u; l-- !== 0;) if (!((d = g[l]) === "_owner" && e.$$typeof) && !o(e[d], t[d])) return !1;
			return !0;
		}
		return e !== e && t !== t;
	}
	t.exports = function(e, t) {
		try {
			return o(e, t);
		} catch (e) {
			if (e.message && e.message.match(/stack|recursion/i) || e.number === -0x7ff5ffe4) return console.warn("Warning: react-fast-compare does not handle circular references.", e.name, e.message), !1;
			throw e;
		}
	};
})))()), dg = process.env.NODE_ENV === "production";
function q(e, t) {
	if (!dg) {
		if (e) return;
		var n = "Warning: " + t;
		typeof console < "u" && console.warn(n);
		try {
			throw Error(n);
		} catch {}
	}
}
// ../../node_modules/lodash-es/clone.js
var e_ = 4;
function t_(e) {
	return sg(e, e_);
}
// ../../node_modules/lodash-es/_arrayMap.js
function n_(e, t) {
	for (var n = -1, r = e == null ? 0 : e.length, i = Array(r); ++n < r;) i[n] = t(e[n], n, e);
	return i;
}
// ../../node_modules/lodash-es/isSymbol.js
var r_ = "[object Symbol]";
function i_(e) {
	return typeof e == "symbol" || dr(e) && V(e) == r_;
}
// ../../node_modules/lodash-es/memoize.js
var a_ = "Expected a function";
function o_(e, t) {
	if (typeof e != "function" || t != null && typeof t != "function") throw TypeError(a_);
	var n = function() {
		var r = arguments, i = t ? t.apply(this, r) : r[0], a = n.cache;
		if (a.has(i)) return a.get(i);
		var o = e.apply(this, r);
		return n.cache = a.set(i, o) || a, o;
	};
	return n.cache = new (o_.Cache || U)(), n;
}
o_.Cache = U;
// ../../node_modules/lodash-es/_memoizeCapped.js
var s_ = 500, c_ = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g, l_ = /\\(\\)?/g, u_ = function(e) {
	var t = o_(e, function(e) {
		return n.size === s_ && n.clear(), e;
	}), n = t.cache;
	return t;
}(function(e) {
	var t = [];
	return e.charCodeAt(0) === 46 && t.push(""), e.replace(c_, function(e, n, r, i) {
		t.push(r ? i.replace(l_, "$1") : n || e);
	}), t;
}), d_ = 1 / 0;
function e1(e) {
	if (typeof e == "string" || i_(e)) return e;
	var t = e + "";
	return t == "0" && 1 / e == -d_ ? "-0" : t;
}
// ../../node_modules/lodash-es/_baseToString.js
var t1 = 1 / 0, n1 = B ? B.prototype : void 0, r1 = n1 ? n1.toString : void 0;
function i1(e) {
	if (typeof e == "string") return e;
	if (nc(e)) return n_(e, i1) + "";
	if (i_(e)) return r1 ? r1.call(e) : "";
	var t = e + "";
	return t == "0" && 1 / e == -t1 ? "-0" : t;
}
// ../../node_modules/lodash-es/toPath.js
function a1(e) {
	return nc(e) ? n_(e, e1) : i_(e) ? [e] : su(u_(e == null ? "" : i1(e)));
}
// ../../node_modules/hoist-non-react-statics/node_modules/react-is/cjs/react-is.production.min.js
var o1 = /* @__PURE__ */ t(((e) => {
	var t = typeof Symbol == "function" && Symbol.for, n = t ? Symbol.for("react.element") : 60103, r = t ? Symbol.for("react.portal") : 60106, i = t ? Symbol.for("react.fragment") : 60107, a = t ? Symbol.for("react.strict_mode") : 60108, o = t ? Symbol.for("react.profiler") : 60114, s = t ? Symbol.for("react.provider") : 60109, c = t ? Symbol.for("react.context") : 60110, l = t ? Symbol.for("react.async_mode") : 60111, u = t ? Symbol.for("react.concurrent_mode") : 60111, d = t ? Symbol.for("react.forward_ref") : 60112, f = t ? Symbol.for("react.suspense") : 60113, p = t ? Symbol.for("react.suspense_list") : 60120, m = t ? Symbol.for("react.memo") : 60115, h = t ? Symbol.for("react.lazy") : 60116, g = t ? Symbol.for("react.block") : 60121, _ = t ? Symbol.for("react.fundamental") : 60117, v = t ? Symbol.for("react.responder") : 60118, y = t ? Symbol.for("react.scope") : 60119;
	function b(e) {
		if (typeof e == "object" && e) {
			var t = e.$$typeof;
			switch (t) {
				case n: switch (e = e.type) {
					case l:
					case u:
					case i:
					case o:
					case a:
					case f: return e;
					default: switch (e &&= e.$$typeof) {
						case c:
						case d:
						case h:
						case m:
						case s: return e;
						default: return t;
					}
				}
				case r: return t;
			}
		}
	}
	function x(e) {
		return b(e) === u;
	}
	e.AsyncMode = l, e.ConcurrentMode = u, e.ContextConsumer = c, e.ContextProvider = s, e.Element = n, e.ForwardRef = d, e.Fragment = i, e.Lazy = h, e.Memo = m, e.Portal = r, e.Profiler = o, e.StrictMode = a, e.Suspense = f, e.isAsyncMode = function(e) {
		return x(e) || b(e) === l;
	}, e.isConcurrentMode = x, e.isContextConsumer = function(e) {
		return b(e) === c;
	}, e.isContextProvider = function(e) {
		return b(e) === s;
	}, e.isElement = function(e) {
		return typeof e == "object" && !!e && e.$$typeof === n;
	}, e.isForwardRef = function(e) {
		return b(e) === d;
	}, e.isFragment = function(e) {
		return b(e) === i;
	}, e.isLazy = function(e) {
		return b(e) === h;
	}, e.isMemo = function(e) {
		return b(e) === m;
	}, e.isPortal = function(e) {
		return b(e) === r;
	}, e.isProfiler = function(e) {
		return b(e) === o;
	}, e.isStrictMode = function(e) {
		return b(e) === a;
	}, e.isSuspense = function(e) {
		return b(e) === f;
	}, e.isValidElementType = function(e) {
		return typeof e == "string" || typeof e == "function" || e === i || e === u || e === o || e === a || e === f || e === p || typeof e == "object" && !!e && (e.$$typeof === h || e.$$typeof === m || e.$$typeof === s || e.$$typeof === c || e.$$typeof === d || e.$$typeof === _ || e.$$typeof === v || e.$$typeof === y || e.$$typeof === g);
	}, e.typeOf = b;
})), s1 = /* @__PURE__ */ t(((e) => {
	process.env.NODE_ENV !== "production" && (function() {
		var t = typeof Symbol == "function" && Symbol.for, n = t ? Symbol.for("react.element") : 60103, r = t ? Symbol.for("react.portal") : 60106, i = t ? Symbol.for("react.fragment") : 60107, a = t ? Symbol.for("react.strict_mode") : 60108, o = t ? Symbol.for("react.profiler") : 60114, s = t ? Symbol.for("react.provider") : 60109, c = t ? Symbol.for("react.context") : 60110, l = t ? Symbol.for("react.async_mode") : 60111, u = t ? Symbol.for("react.concurrent_mode") : 60111, d = t ? Symbol.for("react.forward_ref") : 60112, f = t ? Symbol.for("react.suspense") : 60113, p = t ? Symbol.for("react.suspense_list") : 60120, m = t ? Symbol.for("react.memo") : 60115, h = t ? Symbol.for("react.lazy") : 60116, g = t ? Symbol.for("react.block") : 60121, _ = t ? Symbol.for("react.fundamental") : 60117, v = t ? Symbol.for("react.responder") : 60118, y = t ? Symbol.for("react.scope") : 60119;
		function b(e) {
			if (typeof e == "object" && e) {
				var t = e.$$typeof;
				switch (t) {
					case n:
						var p = e.type;
						switch (p) {
							case l:
							case u:
							case i:
							case o:
							case a:
							case f: return p;
							default:
								var g = p && p.$$typeof;
								switch (g) {
									case c:
									case d:
									case h:
									case m:
									case s: return g;
									default: return t;
								}
						}
					case r: return t;
				}
			}
		}
		var x = l, S = u, C = c, ee = s, te = n, ne = d, re = i, w = h, T = m, E = r, ie = o, ae = a, oe = f, se = !1;
		function D(e) {
			return b(e) === u;
		}
		e.AsyncMode = x, e.ConcurrentMode = S, e.ContextConsumer = C, e.ContextProvider = ee, e.Element = te, e.ForwardRef = ne, e.Fragment = re, e.Lazy = w, e.Memo = T, e.Portal = E, e.Profiler = ie, e.StrictMode = ae, e.Suspense = oe, e.isAsyncMode = function(e) {
			return se || (se = !0, console.warn("The ReactIs.isAsyncMode() alias has been deprecated, and will be removed in React 17+. Update your code to use ReactIs.isConcurrentMode() instead. It has the exact same API.")), D(e) || b(e) === l;
		}, e.isConcurrentMode = D, e.isContextConsumer = function(e) {
			return b(e) === c;
		}, e.isContextProvider = function(e) {
			return b(e) === s;
		}, e.isElement = function(e) {
			return typeof e == "object" && !!e && e.$$typeof === n;
		}, e.isForwardRef = function(e) {
			return b(e) === d;
		}, e.isFragment = function(e) {
			return b(e) === i;
		}, e.isLazy = function(e) {
			return b(e) === h;
		}, e.isMemo = function(e) {
			return b(e) === m;
		}, e.isPortal = function(e) {
			return b(e) === r;
		}, e.isProfiler = function(e) {
			return b(e) === o;
		}, e.isStrictMode = function(e) {
			return b(e) === a;
		}, e.isSuspense = function(e) {
			return b(e) === f;
		}, e.isValidElementType = function(e) {
			return typeof e == "string" || typeof e == "function" || e === i || e === u || e === o || e === a || e === f || e === p || typeof e == "object" && !!e && (e.$$typeof === h || e.$$typeof === m || e.$$typeof === s || e.$$typeof === c || e.$$typeof === d || e.$$typeof === _ || e.$$typeof === v || e.$$typeof === y || e.$$typeof === g);
		}, e.typeOf = b;
	})();
})), c1 = /* @__PURE__ */ t(((e, t) => {
	t.exports = process.env.NODE_ENV === "production" ? o1() : s1();
}));
(/* @__PURE__ */ t(((e, t) => {
	var n = c1(), r = {
		childContextTypes: !0,
		contextType: !0,
		contextTypes: !0,
		defaultProps: !0,
		displayName: !0,
		getDefaultProps: !0,
		getDerivedStateFromError: !0,
		getDerivedStateFromProps: !0,
		mixins: !0,
		propTypes: !0,
		type: !0
	}, i = {
		name: !0,
		length: !0,
		prototype: !0,
		caller: !0,
		callee: !0,
		arguments: !0,
		arity: !0
	}, a = {
		$$typeof: !0,
		render: !0,
		defaultProps: !0,
		displayName: !0,
		propTypes: !0
	}, o = {
		$$typeof: !0,
		compare: !0,
		defaultProps: !0,
		displayName: !0,
		propTypes: !0,
		type: !0
	}, s = {};
	s[n.ForwardRef] = a, s[n.Memo] = o;
	function c(e) {
		return n.isMemo(e) ? o : s[e.$$typeof] || r;
	}
	var l = Object.defineProperty, u = Object.getOwnPropertyNames, d = Object.getOwnPropertySymbols, f = Object.getOwnPropertyDescriptor, p = Object.getPrototypeOf, m = Object.prototype;
	function h(e, t, n) {
		if (typeof t != "string") {
			if (m) {
				var r = p(t);
				r && r !== m && h(e, r, n);
			}
			var a = u(t);
			d && (a = a.concat(d(t)));
			for (var o = c(e), s = c(t), g = 0; g < a.length; ++g) {
				var _ = a[g];
				if (!i[_] && !(n && n[_]) && !(s && s[_]) && !(o && o[_])) {
					var v = f(t, _);
					try {
						l(e, _, v);
					} catch {}
				}
			}
		}
		return e;
	}
	t.exports = h;
})))();
function J() {
	return (J = Object.assign || function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}).apply(this, arguments);
}
function l1(e, t) {
	if (e == null) return {};
	for (var n = {}, r = Object.keys(e), i, a = 0; a < r.length; a++) i = r[a], t.indexOf(i) >= 0 || (n[i] = e[i]);
	return n;
}
function u1(e) {
	if (e === void 0) throw ReferenceError("this hasn't been initialised - super() hasn't been called");
	return e;
}
var d1 = /*#__PURE__*/ D(void 0);
d1.displayName = "FormikContext";
var e0 = d1.Provider;
d1.Consumer;
function t0() {
	var e = ce(d1);
	return !e && (process.env.NODE_ENV === "production" ? q(!1) : q(!1, "Formik context is undefined, please verify you are calling useFormikContext() as child of a <Formik> component.")), e;
}
var n0 = function(e) {
	return Array.isArray(e) && e.length === 0;
}, Y = function(e) {
	return typeof e == "function";
}, r0 = function(e) {
	return typeof e == "object" && !!e;
}, i0 = function(e) {
	return String(Math.floor(Number(e))) === e;
}, a0 = function(e) {
	return Object.prototype.toString.call(e) === "[object String]";
}, o0 = function(e) {
	return ie.count(e) === 0;
}, s0 = function(e) {
	return r0(e) && Y(e.then);
};
function c0(e) {
	if ((e ||= typeof document < "u" ? document : void 0) === void 0) return null;
	try {
		return e.activeElement || e.body;
	} catch {
		return e.body;
	}
}
function X(e, t, n, r) {
	r === void 0 && (r = 0);
	for (var i = a1(t); e && r < i.length;) e = e[i[r++]];
	return r !== i.length && !e || e === void 0 ? n : e;
}
function Z(e, t, n) {
	for (var r = t_(e), i = r, a = 0, o = a1(t); a < o.length - 1; a++) {
		var s = o[a], c = X(e, o.slice(0, a + 1));
		if (c && (r0(c) || Array.isArray(c))) i = i[s] = t_(c);
		else {
			var l = o[a + 1];
			i = i[s] = i0(l) && Number(l) >= 0 ? [] : {};
		}
	}
	return (a === 0 ? e : i)[o[a]] === n ? e : (n === void 0 ? delete i[o[a]] : i[o[a]] = n, a === 0 && n === void 0 && delete r[o[a]], r);
}
function l0(e, t, n, r) {
	n === void 0 && (n = /* @__PURE__ */ new WeakMap()), r === void 0 && (r = {});
	for (var i = 0, a = Object.keys(e); i < a.length; i++) {
		var o = a[i], s = e[o];
		r0(s) ? n.get(s) || (n.set(s, !0), r[o] = Array.isArray(s) ? [] : {}, l0(s, t, n, r[o])) : r[o] = t;
	}
	return r;
}
function u0(e, t) {
	switch (t.type) {
		case "SET_VALUES": return J({}, e, { values: t.payload });
		case "SET_TOUCHED": return J({}, e, { touched: t.payload });
		case "SET_ERRORS": return (0, K.default)(e.errors, t.payload) ? e : J({}, e, { errors: t.payload });
		case "SET_STATUS": return J({}, e, { status: t.payload });
		case "SET_ISSUBMITTING": return J({}, e, { isSubmitting: t.payload });
		case "SET_ISVALIDATING": return J({}, e, { isValidating: t.payload });
		case "SET_FIELD_VALUE": return J({}, e, { values: Z(e.values, t.payload.field, t.payload.value) });
		case "SET_FIELD_TOUCHED": return J({}, e, { touched: Z(e.touched, t.payload.field, t.payload.value) });
		case "SET_FIELD_ERROR": return J({}, e, { errors: Z(e.errors, t.payload.field, t.payload.value) });
		case "RESET_FORM": return J({}, e, t.payload);
		case "SET_FORMIK_STATE": return t.payload(e);
		case "SUBMIT_ATTEMPT": return J({}, e, {
			touched: l0(e.values, !0),
			isSubmitting: !0,
			submitCount: e.submitCount + 1
		});
		case "SUBMIT_FAILURE":
		case "SUBMIT_SUCCESS": return J({}, e, { isSubmitting: !1 });
		default: return e;
	}
}
var d0 = {}, ev = {};
function tv(e) {
	var t = e.validateOnChange, n = t === void 0 || t, r = e.validateOnBlur, i = r === void 0 || r, a = e.validateOnMount, o = a !== void 0 && a, s = e.isInitialValid, c = e.enableReinitialize, l = c !== void 0 && c, u = e.onSubmit, d = l1(e, [
		"validateOnChange",
		"validateOnBlur",
		"validateOnMount",
		"isInitialValid",
		"enableReinitialize",
		"onSubmit"
	]), f = J({
		validateOnChange: n,
		validateOnBlur: i,
		validateOnMount: o,
		onSubmit: u
	}, d), p = F(f.initialValues), m = F(f.initialErrors || d0), h = F(f.initialTouched || ev), g = F(f.initialStatus), _ = F(!1), v = F({});
	process.env.NODE_ENV !== "production" && M(function() {
		s !== void 0 && (process.env.NODE_ENV === "production" ? q(!1) : q(!1, "isInitialValid has been deprecated and will be removed in future versions of Formik. Please use initialErrors or validateOnMount instead."));
	}, []), M(function() {
		return _.current = !0, function() {
			_.current = !1;
		};
	}, []);
	var y = de(0)[1], b = F({
		values: ug(f.initialValues),
		errors: ug(f.initialErrors) || d0,
		touched: ug(f.initialTouched) || ev,
		status: ug(f.initialStatus),
		isSubmitting: !1,
		isValidating: !1,
		submitCount: 0
	}), x = b.current, S = j(function(e) {
		var t = b.current;
		b.current = u0(t, e), t !== b.current && y(function(e) {
			return e + 1;
		});
	}, []), C = j(function(e, t) {
		return new Promise(function(n, r) {
			var i = f.validate(e, t);
			i == null ? n(d0) : s0(i) ? i.then(function(e) {
				n(e || d0);
			}, function(e) {
				process.env.NODE_ENV !== "production" && console.warn("Warning: An unhandled error was caught during validation in <Formik validate />", e), r(e);
			}) : n(i);
		});
	}, [f.validate]), ee = j(function(e, t) {
		var n = f.validationSchema, r = Y(n) ? n(t) : n, i = t && r.validateAt ? r.validateAt(t, e) : function(e, t, n, r) {
			n === void 0 && (n = !1);
			var i = av(e);
			return t[n ? "validateSync" : "validate"](i, {
				abortEarly: !1,
				context: i
			});
		}(e, r);
		return new Promise(function(e, t) {
			i.then(function() {
				e(d0);
			}, function(n) {
				n.name === "ValidationError" ? e(iv(n)) : (process.env.NODE_ENV !== "production" && console.warn("Warning: An unhandled error was caught during validation in <Formik validationSchema />", n), t(n));
			});
		});
	}, [f.validationSchema]), te = j(function(e, t) {
		return new Promise(function(n) {
			return n(v.current[e].validate(t));
		});
	}, []), ne = j(function(e) {
		var t = Object.keys(v.current).filter(function(e) {
			return Y(v.current[e].validate);
		}), n = t.length > 0 ? t.map(function(t) {
			return te(t, X(e, t));
		}) : [Promise.resolve("DO_NOT_DELETE_YOU_WILL_BE_FIRED")];
		return Promise.all(n).then(function(e) {
			return e.reduce(function(e, n, r) {
				return n === "DO_NOT_DELETE_YOU_WILL_BE_FIRED" || n && (e = Z(e, t[r], n)), e;
			}, {});
		});
	}, [te]), re = j(function(e) {
		return Promise.all([
			ne(e),
			f.validationSchema ? ee(e) : {},
			f.validate ? C(e) : {}
		]).then(function(e) {
			var t = e[0], n = e[1], r = e[2];
			return ln.all([
				t,
				n,
				r
			], { arrayMerge: ov });
		});
	}, [
		f.validate,
		f.validationSchema,
		ne,
		C,
		ee
	]), w = Q(function(e) {
		return e === void 0 && (e = x.values), S({
			type: "SET_ISVALIDATING",
			payload: !0
		}), re(e).then(function(e) {
			return _.current && (S({
				type: "SET_ISVALIDATING",
				payload: !1
			}), S({
				type: "SET_ERRORS",
				payload: e
			})), e;
		});
	});
	M(function() {
		o && _.current === !0 && (0, K.default)(p.current, f.initialValues) && w(p.current);
	}, [o, w]);
	var T = j(function(e) {
		var t = e && e.values ? e.values : p.current, n = e && e.errors ? e.errors : m.current ? m.current : f.initialErrors || {}, r = e && e.touched ? e.touched : h.current ? h.current : f.initialTouched || {}, i = e && e.status ? e.status : g.current ? g.current : f.initialStatus;
		p.current = t, m.current = n, h.current = r, g.current = i;
		var a = function() {
			S({
				type: "RESET_FORM",
				payload: {
					isSubmitting: !!e && !!e.isSubmitting,
					errors: n,
					touched: r,
					status: i,
					values: t,
					isValidating: !!e && !!e.isValidating,
					submitCount: e && e.submitCount && typeof e.submitCount == "number" ? e.submitCount : 0
				}
			});
		};
		if (f.onReset) {
			var o = f.onReset(x.values, rt);
			s0(o) ? o.then(a) : a();
		} else a();
	}, [
		f.initialErrors,
		f.initialStatus,
		f.initialTouched,
		f.onReset
	]);
	M(function() {
		_.current === !0 && !(0, K.default)(p.current, f.initialValues) && l && (p.current = f.initialValues, T(), o && w(p.current));
	}, [
		l,
		f.initialValues,
		T,
		o,
		w
	]), M(function() {
		l && _.current === !0 && !(0, K.default)(m.current, f.initialErrors) && (m.current = f.initialErrors || d0, S({
			type: "SET_ERRORS",
			payload: f.initialErrors || d0
		}));
	}, [l, f.initialErrors]), M(function() {
		l && _.current === !0 && !(0, K.default)(h.current, f.initialTouched) && (h.current = f.initialTouched || ev, S({
			type: "SET_TOUCHED",
			payload: f.initialTouched || ev
		}));
	}, [l, f.initialTouched]), M(function() {
		l && _.current === !0 && !(0, K.default)(g.current, f.initialStatus) && (g.current = f.initialStatus, S({
			type: "SET_STATUS",
			payload: f.initialStatus
		}));
	}, [
		l,
		f.initialStatus,
		f.initialTouched
	]);
	var E = Q(function(e) {
		if (v.current[e] && Y(v.current[e].validate)) {
			var t = X(x.values, e), n = v.current[e].validate(t);
			return s0(n) ? (S({
				type: "SET_ISVALIDATING",
				payload: !0
			}), n.then(function(e) {
				return e;
			}).then(function(t) {
				S({
					type: "SET_FIELD_ERROR",
					payload: {
						field: e,
						value: t
					}
				}), S({
					type: "SET_ISVALIDATING",
					payload: !1
				});
			})) : (S({
				type: "SET_FIELD_ERROR",
				payload: {
					field: e,
					value: n
				}
			}), Promise.resolve(n));
		}
		return f.validationSchema ? (S({
			type: "SET_ISVALIDATING",
			payload: !0
		}), ee(x.values, e).then(function(e) {
			return e;
		}).then(function(t) {
			S({
				type: "SET_FIELD_ERROR",
				payload: {
					field: e,
					value: X(t, e)
				}
			}), S({
				type: "SET_ISVALIDATING",
				payload: !1
			});
		})) : Promise.resolve();
	}), ie = j(function(e, t) {
		var n = t.validate;
		v.current[e] = { validate: n };
	}, []), ae = j(function(e) {
		delete v.current[e];
	}, []), oe = Q(function(e, t) {
		return S({
			type: "SET_TOUCHED",
			payload: e
		}), (t === void 0 ? i : t) ? w(x.values) : Promise.resolve();
	}), se = j(function(e) {
		S({
			type: "SET_ERRORS",
			payload: e
		});
	}, []), D = Q(function(e, t) {
		var r = Y(e) ? e(x.values) : e;
		return S({
			type: "SET_VALUES",
			payload: r
		}), (t === void 0 ? n : t) ? w(r) : Promise.resolve();
	}), O = j(function(e, t) {
		S({
			type: "SET_FIELD_ERROR",
			payload: {
				field: e,
				value: t
			}
		});
	}, []), k = Q(function(e, t, r) {
		return S({
			type: "SET_FIELD_VALUE",
			payload: {
				field: e,
				value: t
			}
		}), (r === void 0 ? n : r) ? w(Z(x.values, e, t)) : Promise.resolve();
	}), A = j(function(e, t) {
		var n = t, r = e, i;
		if (!a0(e)) {
			e.persist && e.persist();
			var a = e.target ? e.target : e.currentTarget, o = a.type, s = a.name, c = a.id, l = a.value, u = a.checked, d = a.outerHTML, f = a.options, p = a.multiple;
			!(n = t || s || c) && process.env.NODE_ENV !== "production" && rv({
				htmlContent: d,
				documentationAnchorLink: "handlechange-e-reactchangeeventany--void",
				handlerName: "handleChange"
			}), r = /number|range/.test(o) ? (i = parseFloat(l), isNaN(i) ? "" : i) : /checkbox/.test(o) ? sv(X(x.values, n), u, l) : f && p ? function(e) {
				return Array.from(e).filter(function(e) {
					return e.selected;
				}).map(function(e) {
					return e.value;
				});
			}(f) : l;
		}
		n && k(n, r);
	}, [k, x.values]), ce = Q(function(e) {
		if (a0(e)) return function(t) {
			return A(t, e);
		};
		A(e);
	}), N = Q(function(e, t, n) {
		return t === void 0 && (t = !0), S({
			type: "SET_FIELD_TOUCHED",
			payload: {
				field: e,
				value: t
			}
		}), (n === void 0 ? i : n) ? w(x.values) : Promise.resolve();
	}), le = j(function(e, t) {
		e.persist && e.persist();
		var n = e.target, r = n.name, i = n.id, a = n.outerHTML, o = t || r || i;
		!o && process.env.NODE_ENV !== "production" && rv({
			htmlContent: a,
			documentationAnchorLink: "handleblur-e-any--void",
			handlerName: "handleBlur"
		}), N(o, !0);
	}, [N]), P = Q(function(e) {
		if (a0(e)) return function(t) {
			return le(t, e);
		};
		le(e);
	}), et = j(function(e) {
		Y(e) ? S({
			type: "SET_FORMIK_STATE",
			payload: e
		}) : S({
			type: "SET_FORMIK_STATE",
			payload: function() {
				return e;
			}
		});
	}, []), tt = j(function(e) {
		S({
			type: "SET_STATUS",
			payload: e
		});
	}, []), I = j(function(e) {
		S({
			type: "SET_ISSUBMITTING",
			payload: e
		});
	}, []), L = Q(function() {
		return S({ type: "SUBMIT_ATTEMPT" }), w().then(function(e) {
			var t = e instanceof Error;
			if (!t && Object.keys(e).length === 0) {
				var n;
				try {
					if ((n = it()) === void 0) return;
				} catch (e) {
					throw e;
				}
				return Promise.resolve(n).then(function(e) {
					return _.current && S({ type: "SUBMIT_SUCCESS" }), e;
				}).catch(function(e) {
					if (_.current) throw S({ type: "SUBMIT_FAILURE" }), e;
				});
			}
			if (_.current && (S({ type: "SUBMIT_FAILURE" }), t)) throw e;
		});
	}), nt = Q(function(e) {
		if (e && e.preventDefault && Y(e.preventDefault) && e.preventDefault(), e && e.stopPropagation && Y(e.stopPropagation) && e.stopPropagation(), process.env.NODE_ENV !== "production" && typeof document < "u") {
			var t = c0();
			t !== null && t instanceof HTMLButtonElement && !(t.attributes && t.attributes.getNamedItem("type")) && (process.env.NODE_ENV === "production" ? q(!1) : q(!1, "You submitted a Formik form using a button with an unspecified `type` attribute.  Most browsers default button elements to `type=\"submit\"`. If this is not a submit button, please add `type=\"button\"`."));
		}
		L().catch(function(e) {
			console.warn("Warning: An unhandled error was caught from submitForm()", e);
		});
	}), rt = {
		resetForm: T,
		validateForm: w,
		validateField: E,
		setErrors: se,
		setFieldError: O,
		setFieldTouched: N,
		setFieldValue: k,
		setStatus: tt,
		setSubmitting: I,
		setTouched: oe,
		setValues: D,
		setFormikState: et,
		submitForm: L
	}, it = Q(function() {
		return u(x.values, rt);
	}), at = Q(function(e) {
		e && e.preventDefault && Y(e.preventDefault) && e.preventDefault(), e && e.stopPropagation && Y(e.stopPropagation) && e.stopPropagation(), T();
	}), ot = j(function(e) {
		return {
			value: X(x.values, e),
			error: X(x.errors, e),
			touched: !!X(x.touched, e),
			initialValue: X(p.current, e),
			initialTouched: !!X(h.current, e),
			initialError: X(m.current, e)
		};
	}, [
		x.errors,
		x.touched,
		x.values
	]), st = j(function(e) {
		return {
			setValue: function(t, n) {
				return k(e, t, n);
			},
			setTouched: function(t, n) {
				return N(e, t, n);
			},
			setError: function(t) {
				return O(e, t);
			}
		};
	}, [
		k,
		N,
		O
	]), ct = j(function(e) {
		var t = r0(e), n = t ? e.name : e, r = X(x.values, n), i = {
			name: n,
			value: r,
			onChange: ce,
			onBlur: P
		};
		if (t) {
			var a = e.type, o = e.value, s = e.as, c = e.multiple;
			a === "checkbox" ? o === void 0 ? i.checked = !!r : (i.checked = !!(Array.isArray(r) && ~r.indexOf(o)), i.value = o) : a === "radio" ? (i.checked = r === o, i.value = o) : s === "select" && c && (i.value = i.value || [], i.multiple = !0);
		}
		return i;
	}, [
		P,
		ce,
		x.values
	]), R = ue(function() {
		return !(0, K.default)(p.current, x.values);
	}, [p.current, x.values]), lt = ue(function() {
		return s === void 0 || R ? x.errors && Object.keys(x.errors).length === 0 : s !== !1 && Y(s) ? s(f) : s;
	}, [
		s,
		R,
		x.errors,
		f
	]);
	return J({}, x, {
		initialValues: p.current,
		initialErrors: m.current,
		initialTouched: h.current,
		initialStatus: g.current,
		handleBlur: P,
		handleChange: ce,
		handleReset: at,
		handleSubmit: nt,
		resetForm: T,
		setErrors: se,
		setFormikState: et,
		setFieldTouched: N,
		setFieldValue: k,
		setFieldError: O,
		setStatus: tt,
		setSubmitting: I,
		setTouched: oe,
		setValues: D,
		submitForm: L,
		validateForm: w,
		validateField: E,
		isValid: lt,
		dirty: R,
		unregisterField: ae,
		registerField: ie,
		getFieldProps: ct,
		getFieldMeta: ot,
		getFieldHelpers: st,
		validateOnBlur: i,
		validateOnChange: n,
		validateOnMount: o
	});
}
function nv(e) {
	var t = tv(e), n = e.component, r = e.children, i = e.render, a = e.innerRef;
	return le(a, function() {
		return t;
	}), process.env.NODE_ENV !== "production" && M(function() {
		e.render && (process.env.NODE_ENV === "production" ? q(!1) : q(!1, "<Formik render> has been deprecated and will be removed in future versions of Formik. Please use a child callback function instead. To get rid of this warning, replace <Formik render={(props) => ...} /> with <Formik>{(props) => ...}</Formik>"));
	}, []), O(e0, { value: t }, n ? O(n, t) : i ? i(t) : r ? Y(r) ? r(t) : o0(r) ? null : ie.only(r) : null);
}
function rv(e) {
	var t = e.htmlContent, n = e.documentationAnchorLink, r = e.handlerName;
	console.warn("Warning: Formik called `" + r + "`, but you forgot to pass an `id` or `name` attribute to your input:\n    " + t + "\n    Formik cannot determine which value to update. For more info see https://formik.org/docs/api/formik#" + n + "\n  ");
}
function iv(e) {
	var t = {};
	if (e.inner) {
		if (e.inner.length === 0) return Z(t, e.path, e.message);
		for (var n = e.inner, r = Array.isArray(n), i = 0, n = r ? n : n[Symbol.iterator]();;) {
			var a;
			if (r) {
				if (i >= n.length) break;
				a = n[i++];
			} else {
				if ((i = n.next()).done) break;
				a = i.value;
			}
			var o = a;
			X(t, o.path) || (t = Z(t, o.path, o.message));
		}
	}
	return t;
}
function av(e) {
	var t = Array.isArray(e) ? [] : {};
	for (var n in e) if (Object.prototype.hasOwnProperty.call(e, n)) {
		var r = String(n);
		t[r] = Array.isArray(e[r]) === !0 ? e[r].map(function(e) {
			return Array.isArray(e) === !0 || oi(e) ? av(e) : e === "" ? void 0 : e;
		}) : oi(e[r]) ? av(e[r]) : e[r] === "" ? void 0 : e[r];
	}
	return t;
}
function ov(e, t, n) {
	var r = e.slice();
	return t.forEach(function(t, i) {
		r[i] === void 0 ? r[i] = n.clone !== !1 && n.isMergeableObject(t) ? ln(Array.isArray(t) ? [] : {}, t, n) : t : n.isMergeableObject(t) ? r[i] = ln(e[i], t, n) : e.indexOf(t) === -1 && r.push(t);
	}), r;
}
function sv(e, t, n) {
	if (typeof e == "boolean") return !!t;
	var r = [], i = !1, a = -1;
	if (Array.isArray(e)) r = e, a = e.indexOf(n), i = a >= 0;
	else if (!n || n == "true" || n == "false") return !!t;
	return t && n && !i ? r.concat(n) : i ? r.slice(0, a).concat(r.slice(a + 1)) : r;
}
var cv = typeof window < "u" && window.document !== void 0 && window.document.createElement !== void 0 ? P : M;
function Q(e) {
	var t = F(e);
	return cv(function() {
		t.current = e;
	}), j(function() {
		var e = [...arguments];
		return t.current.apply(void 0, e);
	}, []);
}
function lv(e) {
	var t = t0(), n = t.getFieldProps, r = t.getFieldMeta, i = t.getFieldHelpers, a = t.registerField, o = t.unregisterField, s = r0(e) ? e : { name: e }, c = s.name, l = s.validate;
	M(function() {
		return c && a(c, { validate: l }), function() {
			c && o(c);
		};
	}, [
		a,
		o,
		c,
		l
	]), process.env.NODE_ENV !== "production" && !t && (process.env.NODE_ENV === "production" ? q(!1) : q(!1, "useField() / <Field /> must be used underneath a <Formik> component or withFormik() higher order component")), !c && (process.env.NODE_ENV === "production" ? q(!1) : q(!1, "Invalid field name. Either pass `useField` a string or an object containing a `name` key."));
	var u = ue(function() {
		return i(c);
	}, [i, c]);
	return [
		n(s),
		r(c),
		u
	];
}
var uv = /*#__PURE__*/ k(function(e, t) {
	var n = e.action, r = l1(e, ["action"]), i = n ?? "#", a = t0(), o = a.handleReset, s = a.handleSubmit;
	return O("form", J({
		onSubmit: s,
		ref: t,
		onReset: o,
		action: i
	}, r));
});
uv.displayName = "Form";
var dv = function(e, t, n) {
	var r = $(e), i = r[t];
	return r.splice(t, 1), r.splice(n, 0, i), r;
}, ey = function(e, t, n) {
	var r = $(e), i = r[t];
	return r[t] = r[n], r[n] = i, r;
}, ty = function(e, t, n) {
	var r = $(e);
	return r.splice(t, 0, n), r;
}, ny = function(e, t, n) {
	var r = $(e);
	return r[t] = n, r;
}, $ = function(e) {
	if (!e) return [];
	if (Array.isArray(e)) return [].concat(e);
	var t = Object.keys(e).map(function(e) {
		return parseInt(e);
	}).reduce(function(e, t) {
		return t > e ? t : e;
	}, 0);
	return Array.from(J({}, e, { length: t + 1 }));
}, ry = function(e, t) {
	var n = typeof e == "function" ? e : t;
	return function(e) {
		return Array.isArray(e) || r0(e) ? n($(e)) : e;
	};
}, iy = /*#__PURE__*/ function(e) {
	{
		let n = t, r = e;
		n.prototype = Object.create(r.prototype), n.prototype.constructor = n, n.__proto__ = r;
	}
	function t(t) {
		var n = e.call(this, t) || this;
		return n.updateArrayField = function(e, t, r) {
			var i = n.props, a = i.name;
			(0, i.formik.setFormikState)(function(n) {
				var i = ry(r, e), o = ry(t, e), s = Z(n.values, a, e(X(n.values, a))), c = r ? i(X(n.errors, a)) : void 0, l = t ? o(X(n.touched, a)) : void 0;
				return n0(c) && (c = void 0), n0(l) && (l = void 0), J({}, n, {
					values: s,
					errors: r ? Z(n.errors, a, c) : n.errors,
					touched: t ? Z(n.touched, a, l) : n.touched
				});
			});
		}, n.push = function(e) {
			return n.updateArrayField(function(t) {
				return [].concat($(t), [ug(e)]);
			}, !1, !1);
		}, n.handlePush = function(e) {
			return function() {
				return n.push(e);
			};
		}, n.swap = function(e, t) {
			return n.updateArrayField(function(n) {
				return ey(n, e, t);
			}, !0, !0);
		}, n.handleSwap = function(e, t) {
			return function() {
				return n.swap(e, t);
			};
		}, n.move = function(e, t) {
			return n.updateArrayField(function(n) {
				return dv(n, e, t);
			}, !0, !0);
		}, n.handleMove = function(e, t) {
			return function() {
				return n.move(e, t);
			};
		}, n.insert = function(e, t) {
			return n.updateArrayField(function(n) {
				return ty(n, e, t);
			}, function(t) {
				return ty(t, e, null);
			}, function(t) {
				return ty(t, e, null);
			});
		}, n.handleInsert = function(e, t) {
			return function() {
				return n.insert(e, t);
			};
		}, n.replace = function(e, t) {
			return n.updateArrayField(function(n) {
				return ny(n, e, t);
			}, !1, !1);
		}, n.handleReplace = function(e, t) {
			return function() {
				return n.replace(e, t);
			};
		}, n.unshift = function(e) {
			var t = -1;
			return n.updateArrayField(function(n) {
				var r = n ? [e].concat(n) : [e];
				return t = r.length, r;
			}, function(e) {
				return e ? [null].concat(e) : [null];
			}, function(e) {
				return e ? [null].concat(e) : [null];
			}), t;
		}, n.handleUnshift = function(e) {
			return function() {
				return n.unshift(e);
			};
		}, n.handleRemove = function(e) {
			return function() {
				return n.remove(e);
			};
		}, n.handlePop = function() {
			return function() {
				return n.pop();
			};
		}, n.remove = n.remove.bind(u1(n)), n.pop = n.pop.bind(u1(n)), n;
	}
	var n = t.prototype;
	return n.componentDidUpdate = function(e) {
		this.props.validateOnChange && this.props.formik.validateOnChange && !(0, K.default)(X(e.formik.values, e.name), X(this.props.formik.values, this.props.name)) && this.props.formik.validateForm(this.props.formik.values);
	}, n.remove = function(e) {
		var t;
		return this.updateArrayField(function(n) {
			var r = n ? $(n) : [];
			return t ||= r[e], Y(r.splice) && r.splice(e, 1), Y(r.every) && r.every(function(e) {
				return e === void 0;
			}) ? [] : r;
		}, !0, !0), t;
	}, n.pop = function() {
		var e;
		return this.updateArrayField(function(t) {
			var n = t.slice();
			return e ||= n && n.pop && n.pop(), n;
		}, !0, !0), e;
	}, n.render = function() {
		var e = {
			push: this.push,
			pop: this.pop,
			swap: this.swap,
			move: this.move,
			insert: this.insert,
			replace: this.replace,
			unshift: this.unshift,
			remove: this.remove,
			handlePush: this.handlePush,
			handlePop: this.handlePop,
			handleSwap: this.handleSwap,
			handleMove: this.handleMove,
			handleInsert: this.handleInsert,
			handleReplace: this.handleReplace,
			handleUnshift: this.handleUnshift,
			handleRemove: this.handleRemove
		}, t = this.props, n = t.component, r = t.render, i = t.children, a = t.name, o = l1(t.formik, ["validate", "validationSchema"]), s = J({}, e, {
			form: o,
			name: a
		});
		return n ? O(n, s) : r ? r(s) : i ? typeof i == "function" ? i(s) : o0(i) ? null : ie.only(i) : null;
	}, t;
}(ae);
iy.defaultProps = { validateOnChange: !0 };
// ../../node_modules/credit-card-type/dist/lib/card-types.js
var ay = /* @__PURE__ */ t(((e, t) => {
	t.exports = {
		visa: {
			niceType: "Visa",
			type: "visa",
			patterns: [4],
			gaps: [
				4,
				8,
				12
			],
			lengths: [
				16,
				18,
				19
			],
			code: {
				name: "CVV",
				size: 3
			}
		},
		mastercard: {
			niceType: "Mastercard",
			type: "mastercard",
			patterns: [
				[51, 55],
				[2221, 2229],
				[223, 229],
				[23, 26],
				[270, 271],
				2720
			],
			gaps: [
				4,
				8,
				12
			],
			lengths: [16],
			code: {
				name: "CVC",
				size: 3
			}
		},
		"american-express": {
			niceType: "American Express",
			type: "american-express",
			patterns: [34, 37],
			gaps: [4, 10],
			lengths: [15],
			code: {
				name: "CID",
				size: 4
			}
		},
		"diners-club": {
			niceType: "Diners Club",
			type: "diners-club",
			patterns: [
				[300, 305],
				36,
				38,
				39
			],
			gaps: [4, 10],
			lengths: [
				14,
				16,
				19
			],
			code: {
				name: "CVV",
				size: 3
			}
		},
		discover: {
			niceType: "Discover",
			type: "discover",
			patterns: [
				6011,
				[644, 649],
				65
			],
			gaps: [
				4,
				8,
				12
			],
			lengths: [16, 19],
			code: {
				name: "CID",
				size: 3
			}
		},
		jcb: {
			niceType: "JCB",
			type: "jcb",
			patterns: [
				2131,
				1800,
				[3528, 3589]
			],
			gaps: [
				4,
				8,
				12
			],
			lengths: [
				16,
				17,
				18,
				19
			],
			code: {
				name: "CVV",
				size: 3
			}
		},
		unionpay: {
			niceType: "UnionPay",
			type: "unionpay",
			patterns: [
				620,
				[62100, 62182],
				[62184, 62187],
				[62185, 62197],
				[62200, 62205],
				[622010, 622999],
				622018,
				[62207, 62209],
				[623, 626],
				6270,
				6272,
				6276,
				[627700, 627779],
				[627781, 627799],
				[6282, 6289],
				6291,
				6292,
				810,
				[8110, 8131],
				[8132, 8151],
				[8152, 8163],
				[8164, 8171]
			],
			gaps: [
				4,
				8,
				12
			],
			lengths: [
				14,
				15,
				16,
				17,
				18,
				19
			],
			code: {
				name: "CVN",
				size: 3
			}
		},
		maestro: {
			niceType: "Maestro",
			type: "maestro",
			patterns: [
				493698,
				[5e5, 504174],
				[504176, 506698],
				[506779, 508999],
				[56, 59],
				63,
				67,
				6
			],
			gaps: [
				4,
				8,
				12
			],
			lengths: [
				12,
				13,
				14,
				15,
				16,
				17,
				18,
				19
			],
			code: {
				name: "CVC",
				size: 3
			}
		},
		elo: {
			niceType: "Elo",
			type: "elo",
			patterns: [
				401178,
				401179,
				438935,
				457631,
				457632,
				431274,
				451416,
				457393,
				504175,
				[506699, 506778],
				[509e3, 509999],
				627780,
				636297,
				636368,
				[650031, 650033],
				[650035, 650051],
				[650405, 650439],
				[650485, 650538],
				[650541, 650598],
				[650700, 650718],
				[650720, 650727],
				[650901, 650978],
				[651652, 651679],
				[655e3, 655019],
				[655021, 655058]
			],
			gaps: [
				4,
				8,
				12
			],
			lengths: [16],
			code: {
				name: "CVE",
				size: 3
			}
		},
		mir: {
			niceType: "Mir",
			type: "mir",
			patterns: [[2200, 2204]],
			gaps: [
				4,
				8,
				12
			],
			lengths: [
				16,
				17,
				18,
				19
			],
			code: {
				name: "CVP2",
				size: 3
			}
		},
		hiper: {
			niceType: "Hiper",
			type: "hiper",
			patterns: [
				637095,
				63737423,
				63743358,
				637568,
				637599,
				637609,
				637612
			],
			gaps: [
				4,
				8,
				12
			],
			lengths: [16],
			code: {
				name: "CVC",
				size: 3
			}
		},
		hipercard: {
			niceType: "Hipercard",
			type: "hipercard",
			patterns: [606282],
			gaps: [
				4,
				8,
				12
			],
			lengths: [16],
			code: {
				name: "CVC",
				size: 3
			}
		},
		verve: {
			niceType: "Verve",
			type: "verve",
			patterns: [
				[506099, 506127],
				506129,
				[506133, 506150],
				[506158, 506163],
				506166,
				506168,
				506170,
				506173,
				[506176, 506180],
				506184,
				[506187, 506188],
				506191,
				506195,
				506197,
				507865,
				507866,
				[507868, 507877],
				[507880, 507888],
				507900,
				507941
			],
			gaps: [
				4,
				8,
				12
			],
			lengths: [
				16,
				18,
				19
			],
			code: {
				name: "CVV",
				size: 3
			}
		}
	};
})), oy = /* @__PURE__ */ t(((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e.clone = void 0, e.clone = function(e) {
		return e ? JSON.parse(JSON.stringify(e)) : null;
	};
})), sy = /* @__PURE__ */ t(((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e.matches = void 0, e.matches = function(e, t) {
		return Array.isArray(t) ? function(e, t, n) {
			var r = String(t).length, i = e.substr(0, r), a = parseInt(i, 10);
			return t = parseInt(String(t).substr(0, i.length), 10), n = parseInt(String(n).substr(0, i.length), 10), a >= t && a <= n;
		}(e, t[0], t[1]) : function(e, t) {
			return (t = String(t)).substring(0, e.length) === e.substring(0, t.length);
		}(e, t);
	};
})), cy = /* @__PURE__ */ t(((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e.addMatchingCardsToResults = void 0;
	var t = oy(), n = sy();
	e.addMatchingCardsToResults = function(e, r, i) {
		for (var a = 0, o; a < r.patterns.length; a++) {
			var s = r.patterns[a];
			if ((0, n.matches)(e, s)) {
				var c = (0, t.clone)(r);
				o = Array.isArray(s) ? String(s[0]).length : String(s).length, e.length >= o && (c.matchStrength = o), i.push(c);
				break;
			}
		}
	};
})), ly = /* @__PURE__ */ t(((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e.isValidInputType = void 0, e.isValidInputType = function(e) {
		return typeof e == "string" || e instanceof String;
	};
})), uy = /* @__PURE__ */ t(((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e.findBestMatch = void 0, e.findBestMatch = function(e) {
		return function(e) {
			var t = e.filter(function(e) {
				return e.matchStrength;
			}).length;
			return t > 0 && t === e.length;
		}(e) ? e.reduce(function(e, t) {
			return !e || Number(e.matchStrength) < Number(t.matchStrength) ? t : e;
		}) : null;
	};
})), dy = /* @__PURE__ */ t(((e, t, n) => {
	var r = n && n.__assign || function() {
		return (r = Object.assign || function(e) {
			for (var t, n = 1, r = arguments.length; n < r; n++) for (var i in t = arguments[n]) Object.prototype.hasOwnProperty.call(t, i) && (e[i] = t[i]);
			return e;
		}).apply(this, arguments);
	}, i = ay(), a = cy(), o = ly(), s = uy(), c = oy(), l = {}, u = {
		VISA: "visa",
		MASTERCARD: "mastercard",
		AMERICAN_EXPRESS: "american-express",
		DINERS_CLUB: "diners-club",
		DISCOVER: "discover",
		JCB: "jcb",
		UNIONPAY: "unionpay",
		VERVE: "verve",
		MAESTRO: "maestro",
		ELO: "elo",
		MIR: "mir",
		HIPER: "hiper",
		HIPERCARD: "hipercard"
	}, d = [
		u.VISA,
		u.MASTERCARD,
		u.AMERICAN_EXPRESS,
		u.DINERS_CLUB,
		u.DISCOVER,
		u.JCB,
		u.UNIONPAY,
		u.VERVE,
		u.MAESTRO,
		u.ELO,
		u.MIR,
		u.HIPER,
		u.HIPERCARD
	], f = (0, c.clone)(d);
	function p(e) {
		return l[e] || i[e];
	}
	function m(e, t) {
		t === void 0 && (t = !1);
		var n = f.indexOf(e);
		if (!t && n === -1) throw Error("\"" + e + "\" is not a supported card type.");
		return n;
	}
	function h(e) {
		var t = [];
		if (!(0, o.isValidInputType)(e)) return t;
		if (e.length === 0) return f.map(function(e) {
			return (0, c.clone)(p(e));
		});
		f.forEach(function(n) {
			var r = p(n);
			(0, a.addMatchingCardsToResults)(e, r, t);
		});
		var n = (0, s.findBestMatch)(t);
		return n ? [n] : t;
	}
	h.getTypeInfo = function(e) {
		return (0, c.clone)(p(e));
	}, h.removeCard = function(e) {
		var t = m(e);
		f.splice(t, 1);
	}, h.addCard = function(e) {
		var t = m(e.type, !0);
		l[e.type] = e, t === -1 && f.push(e.type);
	}, h.updateCard = function(e, t) {
		var n = l[e] || i[e];
		if (!n) throw Error(`"${e}" is not a recognized type. Use \`addCard\` instead.'`);
		if (t.type && n.type !== t.type) throw Error("Cannot overwrite type parameter.");
		var a = (0, c.clone)(n);
		a = r(r({}, a), t), l[a.type] = a;
	}, h.changeOrder = function(e, t) {
		var n = m(e);
		f.splice(n, 1), f.splice(t, 0, e);
	}, h.resetModifications = function() {
		f = (0, c.clone)(d), l = {};
	}, h.types = u, t.exports = h;
})), e2 = /* @__PURE__ */ e(dy(), 1), t2 = "neutral", n2 = /* @__PURE__ */ new Set([
	"american-express",
	"diners-club",
	"discover",
	"elo",
	"hiper",
	"hipercard",
	"jcb",
	"maestro",
	"mastercard",
	"mir",
	"unionpay",
	"verve",
	"visa"
]), r2 = (e) => {
	if (e) return n2.has(e) ? e : void 0;
}, i2 = (e) => {
	let t = e?.trim();
	if (!t) return;
	let n = (0, e2.default)(t);
	if (n.length === 0) return;
	let r = n[0];
	return (r.matchStrength ?? 0) <= 0 ? void 0 : r2(typeof r.type == "string" ? r.type : void 0);
};
// ../ui-foundation/src/formik.ts
function a2({ name: e, kind: t, validation: n, validationMode: r = "local", onChange: a, error: o, id: s, required: u }) {
	let [d] = lv(e), f = t0(), [p, m] = de(), h = t === "toggle", g = d.value, _ = h ? c(g) ?? !1 : typeof g == "boolean" ? String(g) : g, { setFieldValue: v, setFieldError: y } = f;
	M(() => {
		let t = h ? c(g) : typeof g == "boolean" ? String(g) : void 0;
		t !== void 0 && t !== g && v(e, t, !1);
	}, [
		h,
		e,
		g,
		v
	]);
	let b = i({
		forwardedRef: null,
		field: d,
		form: {
			errors: f.errors,
			touched: f.touched,
			submitCount: f.submitCount
		},
		name: e,
		id: s,
		explicitError: o ?? p,
		onChange: a
	}), x = j((e) => {
		let t = e.currentTarget;
		return t instanceof HTMLInputElement && t.type === "checkbox" ? t.checked : t.value;
	}, []), S = j((e) => !h && typeof e == "boolean" ? String(e) : e, [h]), C = l({
		value: _,
		required: u,
		validation: n,
		validationMode: r,
		submitCount: f.submitCount,
		resolvedName: e,
		setFieldError: y,
		handleChange: b.handleChange,
		handleBlur: b.handleBlur,
		setManagedError: m,
		getValueFromChangeEvent: x,
		normalizeValue: S
	});
	return {
		value: _,
		control: {
			id: b.inputId,
			name: e,
			error: b.errorContent,
			required: C.normalizedValidation?.required?.value ?? u,
			onChange: C.onChange,
			onBlur: C.onBlur
		}
	};
}
export { r2 as a, nv as c, en as d, dt as f, i2 as i, t0 as l, st as m, n2 as n, dy as o, ut as p, t2 as r, uv as s, a2 as t, tn as u };
