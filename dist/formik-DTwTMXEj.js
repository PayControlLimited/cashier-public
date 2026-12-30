/* CASHIER_CORE_CRYPTO_SELECT=0 */
import { r as e, t } from "./rolldown-runtime-BiPK9o59.js";
import { Ft as n, It as r, Tt as i, _t as a, ct as o, dn as s, dt as c, fn as l, in as u, it as d, pn as f } from "./scrollable-DjWVZ4ir.js";
import { A as p, Ai as m, Dr as h, M as g, O as _, i as v, k as y, n as b, r as x, t as S } from "./useCopyToClipboard-DPzertaA.js";
import { f as C, p as ee } from "./previewScope-CcxctrpR.js";
import { t as w } from "./Select-TolCNDqJ.js";
import { a as te, g as ne } from "./uiTheme-BvYnAb1f.js";
import { t as T } from "./AlertCircleIcon-csjkvMcz.js";
import { t as E } from "./Input-CggXt1nW.js";
import { s as D } from "./brandTheme-B18gfmGG.js";
import { Children as re, Component as ie, Fragment as ae, Suspense as oe, createContext as O, createElement as k, forwardRef as A, lazy as j, useCallback as M, useContext as se, useEffect as N, useId as P, useImperativeHandle as ce, useLayoutEffect as F, useMemo as le, useRef as I, useState as ue, useSyncExternalStore as de } from "react";
import { Fragment as et, jsx as L, jsxs as R } from "react/jsx-runtime";
// ../ui-foundation/src/lib/CreditCardLayout.tsx
var tt = "brandless-card", nt = (e) => {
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
}, rt = { slots: "" }, it = (e, t, n) => {
	if (!e || !n && !t && !nt(e)) return rt;
	let r = e.ownerDocument.defaultView;
	if (!r) return rt;
	let i = r.getComputedStyle(e), a = (e) => !!i.getPropertyValue(`--pc-color-credit-card-panel-${e}`).trim(), o = a("background") || !!i.getPropertyValue("--pc-color-panel-background").trim(), s = n || o, c = e.parentElement, l = c ? r.getComputedStyle(c).colorScheme : "", u = s || t && l !== "dark", d = t ? "dark" : "light", f = a("input-foreground") || !!i.getPropertyValue("--_pc-explicit-input-foreground").trim(), m = a("input-background") ? "--pc-color-credit-card-panel-input-background" : "--_pc-explicit-input-background", h = u && !f && i.getPropertyValue(m).trim() ? p(e, m, d) : void 0, g = i.getPropertyValue("--_pc-explicit-input-error-foreground").trim() || i.getPropertyValue("--pc-color-input-danger-error-foreground").trim(), v = e.querySelector("[data-slot=\"hosted-fields-target\"]") ?? e.querySelector("[data-slot=\"credit-card-layout-card-fields-content\"]"), b = n ? y(e, v, d) : void 0, x = u && !g ? _(e, d, v, {
		branded: n,
		useDefaultHighlight: n && !i.getPropertyValue("--pc-background-credit-card-panel-highlight").trim() && !i.getPropertyValue("--pc-opacity-credit-card-panel-highlight").trim()
	}) : void 0;
	return {
		slots: [
			o && "local-surface",
			x && "error-contrast",
			u && g && "error-override",
			(u || a("input-background")) && "background",
			(u || a("input-foreground")) && "text",
			(u || a("input-placeholder") || a("input-foreground")) && "placeholder",
			(u || a("input-label-foreground") || a("foreground")) && "label-text"
		].filter(Boolean).join(" "),
		inputInk: h,
		...b,
		errorText: x?.text ?? (g || void 0),
		errorBorder: x?.border
	};
}, at = (e, t, n) => {
	let r = rt;
	return {
		getSnapshot: () => r,
		subscribe: (i) => {
			let a = () => {
				let a = it(e, t, n);
				(a.slots !== r.slots || a.inputInk !== r.inputInk || a.border !== r.border || a.borderHover !== r.borderHover || a.errorText !== r.errorText || a.errorBorder !== r.errorBorder) && (r = a, i());
			}, o = ne([e], a);
			return a(), o;
		}
	};
};
function ot({ presentation: e = "card", securityCodeOnly: t = !1, cardFields: n, details: r, footer: i, reserveFooterSpace: a = !1, hasReservedTrailingMessageSpace: o = !1, dataTheme: s = tt, brandMotionKey: c, insetSize: l, className: u, cardFieldsClassName: d, detailsClassName: f, footerClassName: p, rootAttributes: _ }) {
	let { className: v, ...y } = _ ?? {}, b = e === "card", x = Object.fromEntries(Object.entries(y.style ?? {}).filter(([e]) => e.startsWith("--pc-color-input-")).map(([e, t]) => [`--_pc-explicit-input-${e.slice(17)}`, t])), S = a || i != null, w = b && s !== "neutral" && s !== tt, T = b && t && (w || a), E = T && S, [D, re] = ue(null), ie = I(null);
	h(() => {
		let e = ie.current, t = D?.ownerDocument.defaultView;
		if (!b || !D || !t || !e?.animate) return;
		let n = () => {
			let { backgroundColor: e, backgroundImage: n } = t.getComputedStyle(D);
			return {
				theme: D.getAttribute("data-theme"),
				colour: e,
				tone: n === "none" ? g(e) : null
			};
		}, r = t.matchMedia("(prefers-reduced-motion: reduce)"), i = n(), a, o = ne([D], () => {
			let o = n(), { theme: s, colour: c, tone: l } = i;
			if (i = o, s === o.theme && c === o.colour && l === o.tone) return;
			let u = a && (a.playState === "running" || a.playState === "paused") ? t.getComputedStyle(e).backgroundColor : c;
			if (a?.cancel(), a = void 0, r.matches || s === o.theme || !l || !o.tone || u === o.colour) return;
			let d = g(u) === o.tone ? u : `color-mix(in oklab, ${o.colour} 88%, ${u})`;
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
	}, [b, D]);
	let ae = b ? D : null, oe = C(D, void 0, void 0, s, { preferRenderedSurface: !0 }), O = oe === "dark" ? "dark" : "light", k = b && O === "dark", A = le(() => at(ae, k, w), [
		ae,
		k,
		w
	]), j = de(A.subscribe, A.getSnapshot, () => rt), se = M((e) => {
		re(e?.parentElement ?? null);
	}, []), N = { colorScheme: b ? O : void 0 }, P = o ? ["block-start", "inline"] : "all", ce = {
		"--pc-resolved-credit-card-text": oe === "dark" ? "#ffffff" : "#000000",
		"--pc-internal-card-input-ink": j.inputInk,
		"--pc-resolved-card-input-border": j.border,
		"--pc-resolved-card-input-border-hover": j.borderHover,
		"--pc-resolved-card-error-text": j.errorText,
		"--pc-resolved-card-error-border": j.errorBorder,
		...y.style,
		...x
	};
	return /* @__PURE__ */ R(ee, {
		as: "div",
		...y,
		"data-pc-ui": "",
		style: ce,
		size: "xl",
		"data-slot": y["data-slot"] ?? (b ? "credit-card-layout" : void 0),
		"data-pc-card-control-tone": b ? O : void 0,
		"data-pc-input-context": j.slots || void 0,
		dataTheme: b ? s : "neutral",
		chrome: !1,
		spacing: "flush",
		inset: b ? P : void 0,
		insetSize: b ? l : void 0,
		className: m(b ? [
			"relative isolate flex w-full min-w-0 flex-col overflow-hidden rounded-[var(--pc-radius-credit-card-panel,var(--pc-radius-panel,var(--pc-radius-3xl)))] border border-[var(--pc-color-credit-card-panel-border,var(--pc-color-panel-border,var(--pc-card-border-default,var(--pc-resolved-context-surface-border,var(--pc-color-border)))))] bg-[var(--pc-resolved-credit-card-background)] text-[var(--pc-resolved-card-input-text)]",
			t ? "min-h-[var(--pc-internal-saved-card-min-height,0px)]" : "min-h-44 md:min-h-48",
			T && "[--pc-internal-saved-card-min-height:12.5rem] @min-[32rem]:[--pc-internal-saved-card-min-height:14rem]",
			te("creditCardPanel"),
			"shadow-none",
			"[--pc-resolved-credit-card-background:var(--pc-color-credit-card-panel-background,var(--pc-color-panel-background,var(--pc-card-background-default,var(--pc-resolved-theme-surface))))]",
			w ? "[--pc-card-border-default:var(--pc-resolved-card-network-border,var(--pc-color-border-weakest))]" : "[--pc-card-background-default:var(--pc-color-card,var(--pc-color-muted,var(--pc-resolved-theme-muted-background,var(--pc-resolved-theme-surface))))]",
			"[--pc-resolved-autofill-backing:var(--pc-resolved-credit-card-background)]"
		].filter(Boolean).join(" ") : "relative w-full min-w-0", v, u),
		children: [
			b && /* @__PURE__ */ L("div", {
				"data-pc-ui": "",
				ref: ie,
				"aria-hidden": "true",
				"data-slot": "credit-card-layout-brand-colour-transition",
				className: "pointer-events-none absolute inset-0 z-0"
			}),
			/* @__PURE__ */ L("div", {
				"data-pc-ui": "",
				ref: se,
				"aria-hidden": "true",
				"data-slot": "credit-card-layout-ambient-glow",
				style: {
					backgroundImage: "var(--pc-background-credit-card-panel-highlight,radial-gradient(128% 102% at 12% 0%,rgb(255 255 255 / 4%),transparent 44%),linear-gradient(136deg,rgb(255 255 255 / 1%),transparent 48%))",
					opacity: w ? "var(--pc-opacity-credit-card-panel-highlight,0.8)" : 0
				},
				className: "pointer-events-none absolute inset-0 z-0 transition-opacity duration-[220ms] ease-in-out motion-reduce:transition-none"
			}),
			/* @__PURE__ */ L("div", {
				"data-pc-ui": "",
				"aria-hidden": "true",
				"data-slot": "credit-card-layout-spotlight-inner",
				className: "pointer-events-none absolute inset-0 z-0 hidden"
			}),
			/* @__PURE__ */ L("div", {
				"data-pc-ui": "",
				"aria-hidden": "true",
				"data-slot": "credit-card-layout-brand-sheen",
				className: m("pointer-events-none absolute -inset-x-1 inset-y-0 z-0 hidden", w && "pc-card-brand-sheen-enter")
			}, `sheen:${c ?? s}`),
			/* @__PURE__ */ L("div", {
				"data-pc-ui": "",
				style: N,
				"data-slot": "credit-card-layout-card-fields",
				className: m(b ? "relative z-10 w-full min-w-0" : "contents", E && r == null && "grow", d),
				children: /* @__PURE__ */ L("div", {
					"data-pc-ui": "",
					"data-slot": "credit-card-layout-card-fields-content",
					className: b ? "w-full min-w-0" : "contents",
					children: n
				})
			}),
			r != null && /* @__PURE__ */ L("div", {
				"data-pc-ui": "",
				style: N,
				"data-slot": "credit-card-layout-details",
				className: m(b ? "relative z-10 mt-3 w-full min-w-0" : "contents", E && "grow", f),
				children: /* @__PURE__ */ L("div", {
					"data-pc-ui": "",
					"data-slot": "credit-card-layout-details-content",
					className: b ? "w-full min-w-0" : "contents",
					children: r
				})
			}),
			S && /* @__PURE__ */ L("div", {
				"data-pc-ui": "",
				style: N,
				"data-slot": "credit-card-layout-footer",
				"aria-hidden": i == null || void 0,
				className: m("relative z-10 mt-4 flex min-h-8 flex-wrap items-center justify-end gap-2", i == null && "invisible", p),
				children: i
			})
		]
	});
}
// ../ui-foundation/src/lib/QrCodeField.tsx
var st = j(async () => ({ default: (await import("./esm-CO_0TFHl.js")).QRCodeSVG })), z = {
	container: `${a.container} w-full min-w-0`,
	label: `${r} ${n}`,
	wrapper: "flex w-full min-w-0 flex-col items-center gap-3 rounded-[var(--pc-radius-2xl)] border border-[var(--pc-color-border-weakest)] p-4",
	qrCode: "block h-auto max-w-full shrink-0",
	message: {
		error: i.error,
		helper: i.helper,
		darkErrorTone: a.message.darkErrorTone,
		darkHelperTone: a.message.darkHelperTone
	}
};
function ct({ value: e, label: t, hideLabel: n = !1, ariaLabel: r, helperText: i, belowFieldContent: a, belowFieldContentInheritsTheme: s = !0, error: l, variant: u, containerClassName: f, className: p, labelClassName: h, messageClassName: g, helperClassName: _, errorClassName: y, reserveMessageSpace: C = !0, size: ee = 192, level: w = "M", marginSize: te = 2, copyable: ne = !0, copyLabel: E = "Copy", copiedLabel: D = "Copied", copyErrorLabel: re = "Could not copy", "aria-describedby": ie, bgColor: ae, fgColor: O, minVersion: k, boostLevel: A, imageSettings: j }) {
	let M = P(), se = `${M}-label`, N = `${M}-message`, ce = `${M}-value`, { status: F, copy: le } = S(), I = Array.isArray(e) ? e.join("") : e, ue = c(t), de = !!t && !n, { dataTheme: tt } = d({
		variant: u,
		hasError: !!l
	}), nt = r ?? ue ?? "QR code", rt = [
		ie,
		l || i ? N : null,
		ce
	].filter(Boolean).join(" "), it = de ? /* @__PURE__ */ L("div", {
		"data-pc-ui": "",
		id: se,
		className: m(z.label, h),
		title: ue,
		children: t
	}) : null;
	return /* @__PURE__ */ R(o, {
		baseClassName: z.container,
		containerClassName: f,
		belowFieldContent: a,
		belowFieldContentInheritsTheme: s,
		dataTheme: tt,
		styles: z.message,
		error: l,
		helper: i,
		messageClassName: g,
		helperClassName: _,
		errorClassName: y,
		reserveSpace: C,
		messageId: N,
		children: [it, /* @__PURE__ */ R("div", {
			"data-pc-ui": "",
			"data-slot": "qr-code-field",
			className: m(z.wrapper, p),
			children: [
				/* @__PURE__ */ L(oe, {
					fallback: /* @__PURE__ */ L("div", {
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
					children: /* @__PURE__ */ L(st, {
						value: e,
						size: ee,
						level: w,
						marginSize: te,
						bgColor: ae,
						fgColor: O,
						minVersion: k,
						boostLevel: A,
						imageSettings: j,
						role: "img",
						"aria-label": de ? void 0 : nt,
						"aria-labelledby": de ? se : void 0,
						"aria-describedby": rt,
						className: z.qrCode
					})
				}),
				/* @__PURE__ */ L("span", {
					"data-pc-ui": "",
					id: ce,
					className: "sr-only",
					children: I
				}),
				ne && /* @__PURE__ */ R(et, { children: [/* @__PURE__ */ R("span", {
					"data-pc-ui": "",
					role: "status",
					"aria-live": "polite",
					className: "sr-only",
					children: [F === "copied" && D, F === "error" && re]
				}), /* @__PURE__ */ L(v, {
					type: "button",
					appearance: "outline",
					variant: "neutral",
					size: "sm",
					label: F === "copied" ? D : E,
					"aria-label": `${E} ${nt}`,
					disabled: !I,
					onClick: () => {
						le(I);
					},
					leadingIcon: {
						copied: /* @__PURE__ */ L(x, {}),
						error: /* @__PURE__ */ L(T, {}),
						idle: /* @__PURE__ */ L(b, {})
					}[F]
				})] })
			]
		})]
	});
}
u(ct);
// ../ui-foundation/src/lib/cashierFormLayout.ts
var lt = "grid grid-cols-1 items-start gap-x-[var(--pc-resolved-space-inline-gap,0.5rem)] gap-y-[var(--pc-resolved-space-stack-gap,0.75rem)]", ut = "mbs-[var(--pc-resolved-space-stack-gap,0.75rem)]";
// ../cashier-ui/src/PaymentFieldView.tsx
function dt(e) {
	switch (e.kind) {
		case "input": return /* @__PURE__ */ L(E, {
			...e.control,
			validationMode: "external"
		});
		case "select": return /* @__PURE__ */ L(w, {
			...e.control,
			validationMode: "external",
			children: e.options.map((e, t) => /* @__PURE__ */ L("option", {
				"data-pc-ui": "",
				value: e.value,
				disabled: e.disabled,
				children: e.label
			}, `${e.value}-${String(t)}`))
		});
		case "toggle": return /* @__PURE__ */ L(D, {
			...e.control,
			validationMode: "external"
		});
		case "display": return /* @__PURE__ */ L("div", {
			"data-pc-ui": "",
			"data-payment-field-display": e.fieldId,
			children: /* @__PURE__ */ L(E, {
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
		case "qrcode": return e.value ? /* @__PURE__ */ L("div", {
			"data-pc-ui": "",
			"data-payment-field-qrcode": e.fieldId,
			children: /* @__PURE__ */ L(ct, {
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
function en({ fieldId: e, attributes: t, before: n, children: r, after: i, afterRow: a, afterRowAttributes: o }) {
	return /* @__PURE__ */ R(ae, { children: [/* @__PURE__ */ R("div", {
		"data-pc-ui": "",
		...t,
		"data-payment-field-row": e,
		children: [
			n,
			r,
			i
		]
	}), a && /* @__PURE__ */ L("div", {
		"data-pc-ui": "",
		...o,
		children: a
	})] });
}
// ../../node_modules/deepmerge/dist/es.js
var tn = function(e) {
	return !!e && typeof e == "object" && !function(e) {
		var t = Object.prototype.toString.call(e);
		return t === "[object RegExp]" || t === "[object Date]" || e.$$typeof === nn;
	}(e);
}, nn = typeof Symbol == "function" && Symbol.for ? Symbol.for("react.element") : 60103;
function rn(e, t) {
	return t.clone !== !1 && t.isMergeableObject(e) ? sn(function(e) {
		return Array.isArray(e) ? [] : {};
	}(e), e, t) : e;
}
function an(e, t, n) {
	return e.concat(t).map(function(e) {
		return rn(e, n);
	});
}
function on(e, t, n) {
	var r = {};
	return n.isMergeableObject(e) && Object.keys(e).forEach(function(t) {
		r[t] = rn(e[t], n);
	}), Object.keys(t).forEach(function(i) {
		r[i] = !n.isMergeableObject(t[i]) || !e[i] ? rn(t[i], n) : sn(e[i], t[i], n);
	}), r;
}
function sn(e, t, n) {
	n ||= {}, n.arrayMerge = n.arrayMerge || an, n.isMergeableObject = n.isMergeableObject || tn;
	var r = Array.isArray(t);
	return r === Array.isArray(e) ? r ? n.arrayMerge(e, t, n) : on(e, t, n) : rn(t, n);
}
sn.all = function(e, t) {
	if (!Array.isArray(e)) throw Error("first argument should be an array");
	return e.reduce(function(e, n) {
		return sn(e, n, t);
	}, {});
};
var cn = sn, ln = typeof global == "object" && global && global.Object === Object && global, un = typeof self == "object" && self && self.Object === Object && self, B = ln || un || Function("return this")(), V = B.Symbol, dn = Object.prototype, er = dn.hasOwnProperty, tr = dn.toString, nr = V ? V.toStringTag : void 0;
function rr(e) {
	var t = er.call(e, nr), n = e[nr];
	try {
		e[nr] = void 0;
		var r = !0;
	} catch {}
	var i = tr.call(e);
	return r && (t ? e[nr] = n : delete e[nr]), i;
}
// ../../node_modules/lodash-es/_objectToString.js
var ir = Object.prototype.toString, ar = "[object Null]", or = "[object Undefined]", sr = V ? V.toStringTag : void 0;
function H(e) {
	return e == null ? e === void 0 ? or : ar : sr && sr in Object(e) ? rr(e) : function(e) {
		return ir.call(e);
	}(e);
}
// ../../node_modules/lodash-es/_overArg.js
function cr(e, t) {
	return function(n) {
		return e(t(n));
	};
}
// ../../node_modules/lodash-es/_getPrototype.js
var lr = cr(Object.getPrototypeOf, Object);
// ../../node_modules/lodash-es/isObjectLike.js
function ur(e) {
	return typeof e == "object" && !!e;
}
// ../../node_modules/lodash-es/isPlainObject.js
var dr = "[object Object]", ei = Function.prototype, ti = Object.prototype, ni = ei.toString, ri = ti.hasOwnProperty, ii = ni.call(Object);
function ai(e) {
	if (!ur(e) || H(e) != dr) return !1;
	var t = lr(e);
	if (t === null) return !0;
	var n = ri.call(t, "constructor") && t.constructor;
	return typeof n == "function" && n instanceof n && ni.call(n) == ii;
}
// ../../node_modules/lodash-es/eq.js
function oi(e, t) {
	return e === t || e !== e && t !== t;
}
// ../../node_modules/lodash-es/_assocIndexOf.js
function si(e, t) {
	for (var n = e.length; n--;) if (oi(e[n][0], t)) return n;
	return -1;
}
// ../../node_modules/lodash-es/_listCacheDelete.js
var ci = Array.prototype.splice;
// ../../node_modules/lodash-es/_ListCache.js
function U(e) {
	var t = -1, n = e == null ? 0 : e.length;
	for (this.clear(); ++t < n;) {
		var r = e[t];
		this.set(r[0], r[1]);
	}
}
U.prototype.clear = function() {
	this.__data__ = [], this.size = 0;
}, U.prototype.delete = function(e) {
	var t = this.__data__, n = si(t, e);
	return n < 0 ? !1 : (n == t.length - 1 ? t.pop() : ci.call(t, n, 1), --this.size, !0);
}, U.prototype.get = function(e) {
	var t = this.__data__, n = si(t, e);
	return n < 0 ? void 0 : t[n][1];
}, U.prototype.has = function(e) {
	return si(this.__data__, e) > -1;
}, U.prototype.set = function(e, t) {
	var n = this.__data__, r = si(n, e);
	return r < 0 ? (++this.size, n.push([e, t])) : n[r][1] = t, this;
};
// ../../node_modules/lodash-es/isObject.js
function li(e) {
	var t = typeof e;
	return e != null && (t == "object" || t == "function");
}
// ../../node_modules/lodash-es/isFunction.js
var ui = "[object AsyncFunction]", di = "[object Function]", ea = "[object GeneratorFunction]", ta = "[object Proxy]";
function na(e) {
	if (!li(e)) return !1;
	var t = H(e);
	return t == di || t == ea || t == ui || t == ta;
}
// ../../node_modules/lodash-es/_coreJsData.js
var ra = B["__core-js_shared__"], ia = function() {
	var e = /[^.]+$/.exec(ra && ra.keys && ra.keys.IE_PROTO || "");
	return e ? "Symbol(src)_1." + e : "";
}(), aa = Function.prototype.toString;
function oa(e) {
	if (e != null) {
		try {
			return aa.call(e);
		} catch {}
		try {
			return e + "";
		} catch {}
	}
	return "";
}
// ../../node_modules/lodash-es/_baseIsNative.js
var sa = /[\\^$.*+?()[\]{}|]/g, ca = /^\[object .+?Constructor\]$/, la = Function.prototype, ua = Object.prototype, da = la.toString, eo = ua.hasOwnProperty, to = RegExp("^" + da.call(eo).replace(sa, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$");
// ../../node_modules/lodash-es/_getNative.js
function no(e, t) {
	var n = function(e, t) {
		return e?.[t];
	}(e, t);
	return li(n) && !function(e) {
		return !!ia && ia in e;
	}(n) && (na(n) ? to : ca).test(oa(n)) ? n : void 0;
}
// ../../node_modules/lodash-es/_Map.js
var ro = no(B, "Map"), io = no(Object, "create"), ao = "__lodash_hash_undefined__", oo = Object.prototype.hasOwnProperty, so = Object.prototype.hasOwnProperty, co = "__lodash_hash_undefined__";
// ../../node_modules/lodash-es/_Hash.js
function lo(e) {
	var t = -1, n = e == null ? 0 : e.length;
	for (this.clear(); ++t < n;) {
		var r = e[t];
		this.set(r[0], r[1]);
	}
}
lo.prototype.clear = function() {
	this.__data__ = io ? io(null) : {}, this.size = 0;
}, lo.prototype.delete = function(e) {
	var t = this.has(e) && delete this.__data__[e];
	return this.size -= +!!t, t;
}, lo.prototype.get = function(e) {
	var t = this.__data__;
	if (io) {
		var n = t[e];
		return n === ao ? void 0 : n;
	}
	return oo.call(t, e) ? t[e] : void 0;
}, lo.prototype.has = function(e) {
	var t = this.__data__;
	return io ? t[e] !== void 0 : so.call(t, e);
}, lo.prototype.set = function(e, t) {
	var n = this.__data__;
	return this.size += +!this.has(e), n[e] = io && t === void 0 ? co : t, this;
};
// ../../node_modules/lodash-es/_getMapData.js
function uo(e, t) {
	var n = e.__data__;
	return function(e) {
		var t = typeof e;
		return t == "string" || t == "number" || t == "symbol" || t == "boolean" ? e !== "__proto__" : e === null;
	}(t) ? n[typeof t == "string" ? "string" : "hash"] : n.map;
}
// ../../node_modules/lodash-es/_MapCache.js
function W(e) {
	var t = -1, n = e == null ? 0 : e.length;
	for (this.clear(); ++t < n;) {
		var r = e[t];
		this.set(r[0], r[1]);
	}
}
W.prototype.clear = function() {
	this.size = 0, this.__data__ = {
		hash: new lo(),
		map: new (ro || U)(),
		string: new lo()
	};
}, W.prototype.delete = function(e) {
	var t = uo(this, e).delete(e);
	return this.size -= +!!t, t;
}, W.prototype.get = function(e) {
	return uo(this, e).get(e);
}, W.prototype.has = function(e) {
	return uo(this, e).has(e);
}, W.prototype.set = function(e, t) {
	var n = uo(this, e), r = n.size;
	return n.set(e, t), this.size += n.size == r ? 0 : 1, this;
};
// ../../node_modules/lodash-es/_stackSet.js
var es = 200;
// ../../node_modules/lodash-es/_Stack.js
function ts(e) {
	var t = this.__data__ = new U(e);
	this.size = t.size;
}
ts.prototype.clear = function() {
	this.__data__ = new U(), this.size = 0;
}, ts.prototype.delete = function(e) {
	var t = this.__data__, n = t.delete(e);
	return this.size = t.size, n;
}, ts.prototype.get = function(e) {
	return this.__data__.get(e);
}, ts.prototype.has = function(e) {
	return this.__data__.has(e);
}, ts.prototype.set = function(e, t) {
	var n = this.__data__;
	if (n instanceof U) {
		var r = n.__data__;
		if (!ro || r.length < es - 1) return r.push([e, t]), this.size = ++n.size, this;
		n = this.__data__ = new W(r);
	}
	return n.set(e, t), this.size = n.size, this;
};
// ../../node_modules/lodash-es/_defineProperty.js
var ns = function() {
	try {
		var e = no(Object, "defineProperty");
		return e({}, "", {}), e;
	} catch {}
}();
// ../../node_modules/lodash-es/_baseAssignValue.js
function rs(e, t, n) {
	t == "__proto__" && ns ? ns(e, t, {
		configurable: !0,
		enumerable: !0,
		value: n,
		writable: !0
	}) : e[t] = n;
}
// ../../node_modules/lodash-es/_assignValue.js
var is = Object.prototype.hasOwnProperty;
function as(e, t, n) {
	var r = e[t];
	(!(is.call(e, t) && oi(r, n)) || n === void 0 && !(t in e)) && rs(e, t, n);
}
// ../../node_modules/lodash-es/_copyObject.js
function os(e, t, n, r) {
	var i = !n;
	n ||= {};
	for (var a = -1, o = t.length; ++a < o;) {
		var s = t[a], c = r ? r(n[s], e[s], s, n, e) : void 0;
		c === void 0 && (c = e[s]), i ? rs(n, s, c) : as(n, s, c);
	}
	return n;
}
// ../../node_modules/lodash-es/_baseIsArguments.js
var ss = "[object Arguments]";
function cs(e) {
	return ur(e) && H(e) == ss;
}
// ../../node_modules/lodash-es/isArguments.js
var ls = Object.prototype, us = ls.hasOwnProperty, ds = ls.propertyIsEnumerable, ec = cs(function() {
	return arguments;
}()) ? cs : function(e) {
	return ur(e) && us.call(e, "callee") && !ds.call(e, "callee");
}, tc = Array.isArray, nc = typeof exports == "object" && exports && !exports.nodeType && exports, rc = nc && typeof module == "object" && module && !module.nodeType && module, ic = rc && rc.exports === nc ? B.Buffer : void 0, ac = (ic ? ic.isBuffer : void 0) || function() {
	return !1;
}, oc = 0x1fffffffffffff, sc = /^(?:0|[1-9]\d*)$/;
function cc(e, t) {
	var n = typeof e;
	return !!(t ??= oc) && (n == "number" || n != "symbol" && sc.test(e)) && e > -1 && e % 1 == 0 && e < t;
}
// ../../node_modules/lodash-es/isLength.js
var lc = 0x1fffffffffffff;
function uc(e) {
	return typeof e == "number" && e > -1 && e % 1 == 0 && e <= lc;
}
var G = {};
G["[object Float32Array]"] = G["[object Float64Array]"] = G["[object Int8Array]"] = G["[object Int16Array]"] = G["[object Int32Array]"] = G["[object Uint8Array]"] = G["[object Uint8ClampedArray]"] = G["[object Uint16Array]"] = G["[object Uint32Array]"] = !0, G["[object Arguments]"] = G["[object Array]"] = G["[object ArrayBuffer]"] = G["[object Boolean]"] = G["[object DataView]"] = G["[object Date]"] = G["[object Error]"] = G["[object Function]"] = G["[object Map]"] = G["[object Number]"] = G["[object Object]"] = G["[object RegExp]"] = G["[object Set]"] = G["[object String]"] = G["[object WeakMap]"] = !1;
var dc = function(e) {
	return ur(e) && uc(e.length) && !!G[H(e)];
}, el = Object.prototype.hasOwnProperty;
function tl(e, t) {
	var n = tc(e), r = !n && ec(e), i = !n && !r && ac(e), a = !n && !r && !i && dc(e), o = n || r || i || a, s = o ? function(e, t) {
		for (var n = -1, r = Array(e); ++n < e;) r[n] = t(n);
		return r;
	}(e.length, String) : [], c = s.length;
	for (var l in e) (t || el.call(e, l)) && !(o && (l == "length" || i && (l == "offset" || l == "parent") || a && (l == "buffer" || l == "byteLength" || l == "byteOffset") || cc(l, c))) && s.push(l);
	return s;
}
// ../../node_modules/lodash-es/_isPrototype.js
var nl = Object.prototype;
function rl(e) {
	var t = e && e.constructor;
	return e === (typeof t == "function" && t.prototype || nl);
}
// ../../node_modules/lodash-es/_nativeKeys.js
var il = cr(Object.keys, Object), al = Object.prototype.hasOwnProperty;
function ol(e) {
	if (!rl(e)) return il(e);
	var t = [];
	for (var n in Object(e)) al.call(e, n) && n != "constructor" && t.push(n);
	return t;
}
// ../../node_modules/lodash-es/isArrayLike.js
function sl(e) {
	return e != null && uc(e.length) && !na(e);
}
// ../../node_modules/lodash-es/keys.js
function cl(e) {
	return sl(e) ? tl(e) : ol(e);
}
// ../../node_modules/lodash-es/_nativeKeysIn.js
function ll(e) {
	var t = [];
	if (e != null) for (var n in Object(e)) t.push(n);
	return t;
}
// ../../node_modules/lodash-es/_baseKeysIn.js
var ul = Object.prototype.hasOwnProperty;
function dl(e) {
	if (!li(e)) return ll(e);
	var t = rl(e), n = [];
	for (var r in e) (r != "constructor" || !t && ul.call(e, r)) && n.push(r);
	return n;
}
// ../../node_modules/lodash-es/keysIn.js
function eu(e) {
	return sl(e) ? tl(e, !0) : dl(e);
}
// ../../node_modules/lodash-es/_cloneBuffer.js
var tu = typeof exports == "object" && exports && !exports.nodeType && exports, nu = tu && typeof module == "object" && module && !module.nodeType && module, ru = nu && nu.exports === tu ? B.Buffer : void 0, iu = ru ? ru.allocUnsafe : void 0;
function au(e, t) {
	if (t) return e.slice();
	var n = e.length, r = iu ? iu(n) : new e.constructor(n);
	return e.copy(r), r;
}
// ../../node_modules/lodash-es/_copyArray.js
function ou(e, t) {
	var n = -1, r = e.length;
	for (t ||= Array(r); ++n < r;) t[n] = e[n];
	return t;
}
// ../../node_modules/lodash-es/_arrayFilter.js
function su(e, t) {
	for (var n = -1, r = e == null ? 0 : e.length, i = 0, a = []; ++n < r;) {
		var o = e[n];
		t(o, n, e) && (a[i++] = o);
	}
	return a;
}
// ../../node_modules/lodash-es/stubArray.js
function cu() {
	return [];
}
// ../../node_modules/lodash-es/_getSymbols.js
var lu = Object.prototype.propertyIsEnumerable, uu = Object.getOwnPropertySymbols, du = uu ? function(e) {
	return e == null ? [] : (e = Object(e), su(uu(e), function(t) {
		return lu.call(e, t);
	}));
} : cu;
// ../../node_modules/lodash-es/_arrayPush.js
function ed(e, t) {
	for (var n = -1, r = t.length, i = e.length; ++n < r;) e[i + n] = t[n];
	return e;
}
// ../../node_modules/lodash-es/_getSymbolsIn.js
var td = Object.getOwnPropertySymbols ? function(e) {
	for (var t = []; e;) ed(t, du(e)), e = lr(e);
	return t;
} : cu;
// ../../node_modules/lodash-es/_baseGetAllKeys.js
function nd(e, t, n) {
	var r = t(e);
	return tc(e) ? r : ed(r, n(e));
}
// ../../node_modules/lodash-es/_getAllKeys.js
function rd(e) {
	return nd(e, cl, du);
}
// ../../node_modules/lodash-es/_getAllKeysIn.js
function id(e) {
	return nd(e, eu, td);
}
// ../../node_modules/lodash-es/_DataView.js
var ad = no(B, "DataView"), od = no(B, "Promise"), sd = no(B, "Set"), cd = no(B, "WeakMap"), ld = "[object Map]", ud = "[object Object]", dd = "[object Promise]", ef = "[object Set]", tf = "[object WeakMap]", nf = "[object DataView]", rf = oa(ad), af = oa(ro), of = oa(od), sf = oa(sd), cf = oa(cd), lf = H;
(ad && lf(new ad(/* @__PURE__ */ new ArrayBuffer(1))) != nf || ro && lf(new ro()) != ld || od && lf(od.resolve()) != dd || sd && lf(new sd()) != ef || cd && lf(new cd()) != tf) && (lf = function(e) {
	var t = H(e), n = t == ud ? e.constructor : void 0, r = n ? oa(n) : "";
	if (r) switch (r) {
		case rf: return nf;
		case af: return ld;
		case of: return dd;
		case sf: return ef;
		case cf: return tf;
	}
	return t;
});
var uf = lf, df = Object.prototype.hasOwnProperty, ep = B.Uint8Array;
// ../../node_modules/lodash-es/_cloneArrayBuffer.js
function tp(e) {
	var t = new e.constructor(e.byteLength);
	return new ep(t).set(new ep(e)), t;
}
// ../../node_modules/lodash-es/_cloneDataView.js
function np(e, t) {
	var n = t ? tp(e.buffer) : e.buffer;
	return new e.constructor(n, e.byteOffset, e.byteLength);
}
// ../../node_modules/lodash-es/_cloneRegExp.js
var rp = /\w*$/;
function ip(e) {
	var t = new e.constructor(e.source, rp.exec(e));
	return t.lastIndex = e.lastIndex, t;
}
// ../../node_modules/lodash-es/_cloneSymbol.js
var ap = V ? V.prototype : void 0, op = ap ? ap.valueOf : void 0;
function sp(e) {
	return op ? Object(op.call(e)) : {};
}
// ../../node_modules/lodash-es/_cloneTypedArray.js
function cp(e, t) {
	var n = t ? tp(e.buffer) : e.buffer;
	return new e.constructor(n, e.byteOffset, e.length);
}
// ../../node_modules/lodash-es/_initCloneByTag.js
var lp = "[object Boolean]", up = "[object Date]", dp = "[object Map]", em = "[object Number]", tm = "[object RegExp]", nm = "[object Set]", rm = "[object String]", im = "[object Symbol]", am = "[object ArrayBuffer]", om = "[object DataView]", sm = "[object Float32Array]", cm = "[object Float64Array]", lm = "[object Int8Array]", um = "[object Int16Array]", dm = "[object Int32Array]", eh = "[object Uint8Array]", th = "[object Uint8ClampedArray]", nh = "[object Uint16Array]", rh = "[object Uint32Array]";
function ih(e, t, n) {
	var r = e.constructor;
	switch (t) {
		case am: return tp(e);
		case lp:
		case up: return new r(+e);
		case om: return np(e, n);
		case sm:
		case cm:
		case lm:
		case um:
		case dm:
		case eh:
		case th:
		case nh:
		case rh: return cp(e, n);
		case dp: return new r();
		case em:
		case rm: return new r(e);
		case tm: return ip(e);
		case nm: return new r();
		case im: return sp(e);
	}
}
// ../../node_modules/lodash-es/_baseCreate.js
var ah = Object.create, oh = function() {
	function e() {}
	return function(t) {
		if (!li(t)) return {};
		if (ah) return ah(t);
		e.prototype = t;
		var n = new e();
		return e.prototype = void 0, n;
	};
}(), sh = "[object Map]", ch = function(e) {
	return ur(e) && uf(e) == sh;
}, lh = "[object Set]", uh = function(e) {
	return ur(e) && uf(e) == lh;
}, dh = 1, eg = 2, tg = 4, ng = "[object Arguments]", rg = "[object Function]", ig = "[object GeneratorFunction]", ag = "[object Object]", K = {};
K[ng] = K["[object Array]"] = K["[object ArrayBuffer]"] = K["[object DataView]"] = K["[object Boolean]"] = K["[object Date]"] = K["[object Float32Array]"] = K["[object Float64Array]"] = K["[object Int8Array]"] = K["[object Int16Array]"] = K["[object Int32Array]"] = K["[object Map]"] = K["[object Number]"] = K[ag] = K["[object RegExp]"] = K["[object Set]"] = K["[object String]"] = K["[object Symbol]"] = K["[object Uint8Array]"] = K["[object Uint8ClampedArray]"] = K["[object Uint16Array]"] = K["[object Uint32Array]"] = !0, K["[object Error]"] = K[rg] = K["[object WeakMap]"] = !1;
function og(e, t, n, r, i, a) {
	var o, s = t & dh, c = t & eg, l = t & tg;
	if (n && (o = i ? n(e, r, i, a) : n(e)), o !== void 0) return o;
	if (!li(e)) return e;
	var u = tc(e);
	if (u) {
		if (o = function(e) {
			var t = e.length, n = new e.constructor(t);
			return t && typeof e[0] == "string" && df.call(e, "index") && (n.index = e.index, n.input = e.input), n;
		}(e), !s) return ou(e, o);
	} else {
		var d = uf(e), f = d == rg || d == ig;
		if (ac(e)) return au(e, s);
		if (d == ag || d == ng || f && !i) {
			if (o = c || f ? {} : function(e) {
				return typeof e.constructor == "function" && !rl(e) ? oh(lr(e)) : {};
			}(e), !s) return c ? function(e, t) {
				return os(e, td(e), t);
			}(e, function(e, t) {
				return e && os(t, eu(t), e);
			}(o, e)) : function(e, t) {
				return os(e, du(e), t);
			}(e, function(e, t) {
				return e && os(t, cl(t), e);
			}(o, e));
		} else {
			if (!K[d]) return i ? e : {};
			o = ih(e, d, s);
		}
	}
	a ||= new ts();
	var p = a.get(e);
	if (p) return p;
	a.set(e, o), uh(e) ? e.forEach(function(r) {
		o.add(og(r, t, n, r, e, a));
	}) : ch(e) && e.forEach(function(r, i) {
		o.set(i, og(r, t, n, i, e, a));
	});
	var m = u ? void 0 : (l ? c ? id : rd : c ? eu : cl)(e);
	return function(e, t) {
		for (var n = -1, r = e == null ? 0 : e.length; ++n < r && t(e[n], n, e) !== !1;);
		return e;
	}(m || e, function(r, i) {
		m && (i = r, r = e[i]), as(o, i, og(r, t, n, i, e, a));
	}), o;
}
// ../../node_modules/lodash-es/cloneDeep.js
var sg = 1, cg = 4;
function lg(e) {
	return og(e, sg | cg);
}
// ../../node_modules/tiny-warning/dist/tiny-warning.esm.js
var q = /* @__PURE__ */ e((/* @__PURE__ */ t(((e, t) => {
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
})))()), ug = process.env.NODE_ENV === "production";
function J(e, t) {
	if (!ug) {
		if (e) return;
		var n = "Warning: " + t;
		typeof console < "u" && console.warn(n);
		try {
			throw Error(n);
		} catch {}
	}
}
// ../../node_modules/lodash-es/clone.js
var dg = 4;
function e_(e) {
	return og(e, dg);
}
// ../../node_modules/lodash-es/_arrayMap.js
function t_(e, t) {
	for (var n = -1, r = e == null ? 0 : e.length, i = Array(r); ++n < r;) i[n] = t(e[n], n, e);
	return i;
}
// ../../node_modules/lodash-es/isSymbol.js
var n_ = "[object Symbol]";
function r_(e) {
	return typeof e == "symbol" || ur(e) && H(e) == n_;
}
// ../../node_modules/lodash-es/memoize.js
var i_ = "Expected a function";
function a_(e, t) {
	if (typeof e != "function" || t != null && typeof t != "function") throw TypeError(i_);
	var n = function() {
		var r = arguments, i = t ? t.apply(this, r) : r[0], a = n.cache;
		if (a.has(i)) return a.get(i);
		var o = e.apply(this, r);
		return n.cache = a.set(i, o) || a, o;
	};
	return n.cache = new (a_.Cache || W)(), n;
}
a_.Cache = W;
// ../../node_modules/lodash-es/_memoizeCapped.js
var o_ = 500, s_ = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g, c_ = /\\(\\)?/g, l_ = function(e) {
	var t = a_(e, function(e) {
		return n.size === o_ && n.clear(), e;
	}), n = t.cache;
	return t;
}(function(e) {
	var t = [];
	return e.charCodeAt(0) === 46 && t.push(""), e.replace(s_, function(e, n, r, i) {
		t.push(r ? i.replace(c_, "$1") : n || e);
	}), t;
}), u_ = 1 / 0;
function d_(e) {
	if (typeof e == "string" || r_(e)) return e;
	var t = e + "";
	return t == "0" && 1 / e == -u_ ? "-0" : t;
}
// ../../node_modules/lodash-es/_baseToString.js
var e1 = 1 / 0, t1 = V ? V.prototype : void 0, n1 = t1 ? t1.toString : void 0;
function r1(e) {
	if (typeof e == "string") return e;
	if (tc(e)) return t_(e, r1) + "";
	if (r_(e)) return n1 ? n1.call(e) : "";
	var t = e + "";
	return t == "0" && 1 / e == -e1 ? "-0" : t;
}
// ../../node_modules/lodash-es/toPath.js
function i1(e) {
	return tc(e) ? t_(e, d_) : r_(e) ? [e] : ou(l_(e == null ? "" : r1(e)));
}
// ../../node_modules/hoist-non-react-statics/node_modules/react-is/cjs/react-is.production.min.js
var a1 = /* @__PURE__ */ t(((e) => {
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
})), o1 = /* @__PURE__ */ t(((e) => {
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
		var x = l, S = u, C = c, ee = s, w = n, te = d, ne = i, T = h, E = m, D = r, re = o, ie = a, ae = f, oe = !1;
		function O(e) {
			return b(e) === u;
		}
		e.AsyncMode = x, e.ConcurrentMode = S, e.ContextConsumer = C, e.ContextProvider = ee, e.Element = w, e.ForwardRef = te, e.Fragment = ne, e.Lazy = T, e.Memo = E, e.Portal = D, e.Profiler = re, e.StrictMode = ie, e.Suspense = ae, e.isAsyncMode = function(e) {
			return oe || (oe = !0, console.warn("The ReactIs.isAsyncMode() alias has been deprecated, and will be removed in React 17+. Update your code to use ReactIs.isConcurrentMode() instead. It has the exact same API.")), O(e) || b(e) === l;
		}, e.isConcurrentMode = O, e.isContextConsumer = function(e) {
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
})), s1 = /* @__PURE__ */ t(((e, t) => {
	t.exports = process.env.NODE_ENV === "production" ? a1() : o1();
}));
(/* @__PURE__ */ t(((e, t) => {
	var n = s1(), r = {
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
function Y() {
	return (Y = Object.assign || function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}).apply(this, arguments);
}
function c1(e, t) {
	if (e == null) return {};
	for (var n = {}, r = Object.keys(e), i, a = 0; a < r.length; a++) i = r[a], t.indexOf(i) >= 0 || (n[i] = e[i]);
	return n;
}
function l1(e) {
	if (e === void 0) throw ReferenceError("this hasn't been initialised - super() hasn't been called");
	return e;
}
var u1 = /*#__PURE__*/ O(void 0);
u1.displayName = "FormikContext";
var d1 = u1.Provider;
u1.Consumer;
function e0() {
	var e = se(u1);
	return !e && (process.env.NODE_ENV === "production" ? J(!1) : J(!1, "Formik context is undefined, please verify you are calling useFormikContext() as child of a <Formik> component.")), e;
}
var t0 = function(e) {
	return Array.isArray(e) && e.length === 0;
}, X = function(e) {
	return typeof e == "function";
}, n0 = function(e) {
	return typeof e == "object" && !!e;
}, r0 = function(e) {
	return String(Math.floor(Number(e))) === e;
}, i0 = function(e) {
	return Object.prototype.toString.call(e) === "[object String]";
}, a0 = function(e) {
	return re.count(e) === 0;
}, o0 = function(e) {
	return n0(e) && X(e.then);
};
function s0(e) {
	if ((e ||= typeof document < "u" ? document : void 0) === void 0) return null;
	try {
		return e.activeElement || e.body;
	} catch {
		return e.body;
	}
}
function Z(e, t, n, r) {
	r === void 0 && (r = 0);
	for (var i = i1(t); e && r < i.length;) e = e[i[r++]];
	return r !== i.length && !e || e === void 0 ? n : e;
}
function Q(e, t, n) {
	for (var r = e_(e), i = r, a = 0, o = i1(t); a < o.length - 1; a++) {
		var s = o[a], c = Z(e, o.slice(0, a + 1));
		if (c && (n0(c) || Array.isArray(c))) i = i[s] = e_(c);
		else {
			var l = o[a + 1];
			i = i[s] = r0(l) && Number(l) >= 0 ? [] : {};
		}
	}
	return (a === 0 ? e : i)[o[a]] === n ? e : (n === void 0 ? delete i[o[a]] : i[o[a]] = n, a === 0 && n === void 0 && delete r[o[a]], r);
}
function c0(e, t, n, r) {
	n === void 0 && (n = /* @__PURE__ */ new WeakMap()), r === void 0 && (r = {});
	for (var i = 0, a = Object.keys(e); i < a.length; i++) {
		var o = a[i], s = e[o];
		n0(s) ? n.get(s) || (n.set(s, !0), r[o] = Array.isArray(s) ? [] : {}, c0(s, t, n, r[o])) : r[o] = t;
	}
	return r;
}
function l0(e, t) {
	switch (t.type) {
		case "SET_VALUES": return Y({}, e, { values: t.payload });
		case "SET_TOUCHED": return Y({}, e, { touched: t.payload });
		case "SET_ERRORS": return (0, q.default)(e.errors, t.payload) ? e : Y({}, e, { errors: t.payload });
		case "SET_STATUS": return Y({}, e, { status: t.payload });
		case "SET_ISSUBMITTING": return Y({}, e, { isSubmitting: t.payload });
		case "SET_ISVALIDATING": return Y({}, e, { isValidating: t.payload });
		case "SET_FIELD_VALUE": return Y({}, e, { values: Q(e.values, t.payload.field, t.payload.value) });
		case "SET_FIELD_TOUCHED": return Y({}, e, { touched: Q(e.touched, t.payload.field, t.payload.value) });
		case "SET_FIELD_ERROR": return Y({}, e, { errors: Q(e.errors, t.payload.field, t.payload.value) });
		case "RESET_FORM": return Y({}, e, t.payload);
		case "SET_FORMIK_STATE": return t.payload(e);
		case "SUBMIT_ATTEMPT": return Y({}, e, {
			touched: c0(e.values, !0),
			isSubmitting: !0,
			submitCount: e.submitCount + 1
		});
		case "SUBMIT_FAILURE":
		case "SUBMIT_SUCCESS": return Y({}, e, { isSubmitting: !1 });
		default: return e;
	}
}
var u0 = {}, d0 = {};
function ev(e) {
	var t = e.validateOnChange, n = t === void 0 || t, r = e.validateOnBlur, i = r === void 0 || r, a = e.validateOnMount, o = a !== void 0 && a, s = e.isInitialValid, c = e.enableReinitialize, l = c !== void 0 && c, u = e.onSubmit, d = c1(e, [
		"validateOnChange",
		"validateOnBlur",
		"validateOnMount",
		"isInitialValid",
		"enableReinitialize",
		"onSubmit"
	]), f = Y({
		validateOnChange: n,
		validateOnBlur: i,
		validateOnMount: o,
		onSubmit: u
	}, d), p = I(f.initialValues), m = I(f.initialErrors || u0), h = I(f.initialTouched || d0), g = I(f.initialStatus), _ = I(!1), v = I({});
	process.env.NODE_ENV !== "production" && N(function() {
		s !== void 0 && (process.env.NODE_ENV === "production" ? J(!1) : J(!1, "isInitialValid has been deprecated and will be removed in future versions of Formik. Please use initialErrors or validateOnMount instead."));
	}, []), N(function() {
		return _.current = !0, function() {
			_.current = !1;
		};
	}, []);
	var y = ue(0)[1], b = I({
		values: lg(f.initialValues),
		errors: lg(f.initialErrors) || u0,
		touched: lg(f.initialTouched) || d0,
		status: lg(f.initialStatus),
		isSubmitting: !1,
		isValidating: !1,
		submitCount: 0
	}), x = b.current, S = M(function(e) {
		var t = b.current;
		b.current = l0(t, e), t !== b.current && y(function(e) {
			return e + 1;
		});
	}, []), C = M(function(e, t) {
		return new Promise(function(n, r) {
			var i = f.validate(e, t);
			i == null ? n(u0) : o0(i) ? i.then(function(e) {
				n(e || u0);
			}, function(e) {
				process.env.NODE_ENV !== "production" && console.warn("Warning: An unhandled error was caught during validation in <Formik validate />", e), r(e);
			}) : n(i);
		});
	}, [f.validate]), ee = M(function(e, t) {
		var n = f.validationSchema, r = X(n) ? n(t) : n, i = t && r.validateAt ? r.validateAt(t, e) : function(e, t, n, r) {
			n === void 0 && (n = !1);
			var i = iv(e);
			return t[n ? "validateSync" : "validate"](i, {
				abortEarly: !1,
				context: i
			});
		}(e, r);
		return new Promise(function(e, t) {
			i.then(function() {
				e(u0);
			}, function(n) {
				n.name === "ValidationError" ? e(rv(n)) : (process.env.NODE_ENV !== "production" && console.warn("Warning: An unhandled error was caught during validation in <Formik validationSchema />", n), t(n));
			});
		});
	}, [f.validationSchema]), w = M(function(e, t) {
		return new Promise(function(n) {
			return n(v.current[e].validate(t));
		});
	}, []), te = M(function(e) {
		var t = Object.keys(v.current).filter(function(e) {
			return X(v.current[e].validate);
		}), n = t.length > 0 ? t.map(function(t) {
			return w(t, Z(e, t));
		}) : [Promise.resolve("DO_NOT_DELETE_YOU_WILL_BE_FIRED")];
		return Promise.all(n).then(function(e) {
			return e.reduce(function(e, n, r) {
				return n === "DO_NOT_DELETE_YOU_WILL_BE_FIRED" || n && (e = Q(e, t[r], n)), e;
			}, {});
		});
	}, [w]), ne = M(function(e) {
		return Promise.all([
			te(e),
			f.validationSchema ? ee(e) : {},
			f.validate ? C(e) : {}
		]).then(function(e) {
			var t = e[0], n = e[1], r = e[2];
			return cn.all([
				t,
				n,
				r
			], { arrayMerge: av });
		});
	}, [
		f.validate,
		f.validationSchema,
		te,
		C,
		ee
	]), T = $(function(e) {
		return e === void 0 && (e = x.values), S({
			type: "SET_ISVALIDATING",
			payload: !0
		}), ne(e).then(function(e) {
			return _.current && (S({
				type: "SET_ISVALIDATING",
				payload: !1
			}), S({
				type: "SET_ERRORS",
				payload: e
			})), e;
		});
	});
	N(function() {
		o && _.current === !0 && (0, q.default)(p.current, f.initialValues) && T(p.current);
	}, [o, T]);
	var E = M(function(e) {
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
			var o = f.onReset(x.values, nt);
			o0(o) ? o.then(a) : a();
		} else a();
	}, [
		f.initialErrors,
		f.initialStatus,
		f.initialTouched,
		f.onReset
	]);
	N(function() {
		_.current === !0 && !(0, q.default)(p.current, f.initialValues) && l && (p.current = f.initialValues, E(), o && T(p.current));
	}, [
		l,
		f.initialValues,
		E,
		o,
		T
	]), N(function() {
		l && _.current === !0 && !(0, q.default)(m.current, f.initialErrors) && (m.current = f.initialErrors || u0, S({
			type: "SET_ERRORS",
			payload: f.initialErrors || u0
		}));
	}, [l, f.initialErrors]), N(function() {
		l && _.current === !0 && !(0, q.default)(h.current, f.initialTouched) && (h.current = f.initialTouched || d0, S({
			type: "SET_TOUCHED",
			payload: f.initialTouched || d0
		}));
	}, [l, f.initialTouched]), N(function() {
		l && _.current === !0 && !(0, q.default)(g.current, f.initialStatus) && (g.current = f.initialStatus, S({
			type: "SET_STATUS",
			payload: f.initialStatus
		}));
	}, [
		l,
		f.initialStatus,
		f.initialTouched
	]);
	var D = $(function(e) {
		if (v.current[e] && X(v.current[e].validate)) {
			var t = Z(x.values, e), n = v.current[e].validate(t);
			return o0(n) ? (S({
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
					value: Z(t, e)
				}
			}), S({
				type: "SET_ISVALIDATING",
				payload: !1
			});
		})) : Promise.resolve();
	}), re = M(function(e, t) {
		var n = t.validate;
		v.current[e] = { validate: n };
	}, []), ie = M(function(e) {
		delete v.current[e];
	}, []), ae = $(function(e, t) {
		return S({
			type: "SET_TOUCHED",
			payload: e
		}), (t === void 0 ? i : t) ? T(x.values) : Promise.resolve();
	}), oe = M(function(e) {
		S({
			type: "SET_ERRORS",
			payload: e
		});
	}, []), O = $(function(e, t) {
		var r = X(e) ? e(x.values) : e;
		return S({
			type: "SET_VALUES",
			payload: r
		}), (t === void 0 ? n : t) ? T(r) : Promise.resolve();
	}), k = M(function(e, t) {
		S({
			type: "SET_FIELD_ERROR",
			payload: {
				field: e,
				value: t
			}
		});
	}, []), A = $(function(e, t, r) {
		return S({
			type: "SET_FIELD_VALUE",
			payload: {
				field: e,
				value: t
			}
		}), (r === void 0 ? n : r) ? T(Q(x.values, e, t)) : Promise.resolve();
	}), j = M(function(e, t) {
		var n = t, r = e, i;
		if (!i0(e)) {
			e.persist && e.persist();
			var a = e.target ? e.target : e.currentTarget, o = a.type, s = a.name, c = a.id, l = a.value, u = a.checked, d = a.outerHTML, f = a.options, p = a.multiple;
			!(n = t || s || c) && process.env.NODE_ENV !== "production" && nv({
				htmlContent: d,
				documentationAnchorLink: "handlechange-e-reactchangeeventany--void",
				handlerName: "handleChange"
			}), r = /number|range/.test(o) ? (i = parseFloat(l), isNaN(i) ? "" : i) : /checkbox/.test(o) ? ov(Z(x.values, n), u, l) : f && p ? function(e) {
				return Array.from(e).filter(function(e) {
					return e.selected;
				}).map(function(e) {
					return e.value;
				});
			}(f) : l;
		}
		n && A(n, r);
	}, [A, x.values]), se = $(function(e) {
		if (i0(e)) return function(t) {
			return j(t, e);
		};
		j(e);
	}), P = $(function(e, t, n) {
		return t === void 0 && (t = !0), S({
			type: "SET_FIELD_TOUCHED",
			payload: {
				field: e,
				value: t
			}
		}), (n === void 0 ? i : n) ? T(x.values) : Promise.resolve();
	}), ce = M(function(e, t) {
		e.persist && e.persist();
		var n = e.target, r = n.name, i = n.id, a = n.outerHTML, o = t || r || i;
		!o && process.env.NODE_ENV !== "production" && nv({
			htmlContent: a,
			documentationAnchorLink: "handleblur-e-any--void",
			handlerName: "handleBlur"
		}), P(o, !0);
	}, [P]), F = $(function(e) {
		if (i0(e)) return function(t) {
			return ce(t, e);
		};
		ce(e);
	}), de = M(function(e) {
		X(e) ? S({
			type: "SET_FORMIK_STATE",
			payload: e
		}) : S({
			type: "SET_FORMIK_STATE",
			payload: function() {
				return e;
			}
		});
	}, []), et = M(function(e) {
		S({
			type: "SET_STATUS",
			payload: e
		});
	}, []), L = M(function(e) {
		S({
			type: "SET_ISSUBMITTING",
			payload: e
		});
	}, []), R = $(function() {
		return S({ type: "SUBMIT_ATTEMPT" }), T().then(function(e) {
			var t = e instanceof Error;
			if (!t && Object.keys(e).length === 0) {
				var n;
				try {
					if ((n = rt()) === void 0) return;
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
	}), tt = $(function(e) {
		if (e && e.preventDefault && X(e.preventDefault) && e.preventDefault(), e && e.stopPropagation && X(e.stopPropagation) && e.stopPropagation(), process.env.NODE_ENV !== "production" && typeof document < "u") {
			var t = s0();
			t !== null && t instanceof HTMLButtonElement && !(t.attributes && t.attributes.getNamedItem("type")) && (process.env.NODE_ENV === "production" ? J(!1) : J(!1, "You submitted a Formik form using a button with an unspecified `type` attribute.  Most browsers default button elements to `type=\"submit\"`. If this is not a submit button, please add `type=\"button\"`."));
		}
		R().catch(function(e) {
			console.warn("Warning: An unhandled error was caught from submitForm()", e);
		});
	}), nt = {
		resetForm: E,
		validateForm: T,
		validateField: D,
		setErrors: oe,
		setFieldError: k,
		setFieldTouched: P,
		setFieldValue: A,
		setStatus: et,
		setSubmitting: L,
		setTouched: ae,
		setValues: O,
		setFormikState: de,
		submitForm: R
	}, rt = $(function() {
		return u(x.values, nt);
	}), it = $(function(e) {
		e && e.preventDefault && X(e.preventDefault) && e.preventDefault(), e && e.stopPropagation && X(e.stopPropagation) && e.stopPropagation(), E();
	}), at = M(function(e) {
		return {
			value: Z(x.values, e),
			error: Z(x.errors, e),
			touched: !!Z(x.touched, e),
			initialValue: Z(p.current, e),
			initialTouched: !!Z(h.current, e),
			initialError: Z(m.current, e)
		};
	}, [
		x.errors,
		x.touched,
		x.values
	]), ot = M(function(e) {
		return {
			setValue: function(t, n) {
				return A(e, t, n);
			},
			setTouched: function(t, n) {
				return P(e, t, n);
			},
			setError: function(t) {
				return k(e, t);
			}
		};
	}, [
		A,
		P,
		k
	]), st = M(function(e) {
		var t = n0(e), n = t ? e.name : e, r = Z(x.values, n), i = {
			name: n,
			value: r,
			onChange: se,
			onBlur: F
		};
		if (t) {
			var a = e.type, o = e.value, s = e.as, c = e.multiple;
			a === "checkbox" ? o === void 0 ? i.checked = !!r : (i.checked = !!(Array.isArray(r) && ~r.indexOf(o)), i.value = o) : a === "radio" ? (i.checked = r === o, i.value = o) : s === "select" && c && (i.value = i.value || [], i.multiple = !0);
		}
		return i;
	}, [
		F,
		se,
		x.values
	]), z = le(function() {
		return !(0, q.default)(p.current, x.values);
	}, [p.current, x.values]), ct = le(function() {
		return s === void 0 || z ? x.errors && Object.keys(x.errors).length === 0 : s !== !1 && X(s) ? s(f) : s;
	}, [
		s,
		z,
		x.errors,
		f
	]);
	return Y({}, x, {
		initialValues: p.current,
		initialErrors: m.current,
		initialTouched: h.current,
		initialStatus: g.current,
		handleBlur: F,
		handleChange: se,
		handleReset: it,
		handleSubmit: tt,
		resetForm: E,
		setErrors: oe,
		setFormikState: de,
		setFieldTouched: P,
		setFieldValue: A,
		setFieldError: k,
		setStatus: et,
		setSubmitting: L,
		setTouched: ae,
		setValues: O,
		submitForm: R,
		validateForm: T,
		validateField: D,
		isValid: ct,
		dirty: z,
		unregisterField: ie,
		registerField: re,
		getFieldProps: st,
		getFieldMeta: at,
		getFieldHelpers: ot,
		validateOnBlur: i,
		validateOnChange: n,
		validateOnMount: o
	});
}
function tv(e) {
	var t = ev(e), n = e.component, r = e.children, i = e.render, a = e.innerRef;
	return ce(a, function() {
		return t;
	}), process.env.NODE_ENV !== "production" && N(function() {
		e.render && (process.env.NODE_ENV === "production" ? J(!1) : J(!1, "<Formik render> has been deprecated and will be removed in future versions of Formik. Please use a child callback function instead. To get rid of this warning, replace <Formik render={(props) => ...} /> with <Formik>{(props) => ...}</Formik>"));
	}, []), k(d1, { value: t }, n ? k(n, t) : i ? i(t) : r ? X(r) ? r(t) : a0(r) ? null : re.only(r) : null);
}
function nv(e) {
	var t = e.htmlContent, n = e.documentationAnchorLink, r = e.handlerName;
	console.warn("Warning: Formik called `" + r + "`, but you forgot to pass an `id` or `name` attribute to your input:\n    " + t + "\n    Formik cannot determine which value to update. For more info see https://formik.org/docs/api/formik#" + n + "\n  ");
}
function rv(e) {
	var t = {};
	if (e.inner) {
		if (e.inner.length === 0) return Q(t, e.path, e.message);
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
			Z(t, o.path) || (t = Q(t, o.path, o.message));
		}
	}
	return t;
}
function iv(e) {
	var t = Array.isArray(e) ? [] : {};
	for (var n in e) if (Object.prototype.hasOwnProperty.call(e, n)) {
		var r = String(n);
		t[r] = Array.isArray(e[r]) === !0 ? e[r].map(function(e) {
			return Array.isArray(e) === !0 || ai(e) ? iv(e) : e === "" ? void 0 : e;
		}) : ai(e[r]) ? iv(e[r]) : e[r] === "" ? void 0 : e[r];
	}
	return t;
}
function av(e, t, n) {
	var r = e.slice();
	return t.forEach(function(t, i) {
		r[i] === void 0 ? r[i] = n.clone !== !1 && n.isMergeableObject(t) ? cn(Array.isArray(t) ? [] : {}, t, n) : t : n.isMergeableObject(t) ? r[i] = cn(e[i], t, n) : e.indexOf(t) === -1 && r.push(t);
	}), r;
}
function ov(e, t, n) {
	if (typeof e == "boolean") return !!t;
	var r = [], i = !1, a = -1;
	if (Array.isArray(e)) r = e, a = e.indexOf(n), i = a >= 0;
	else if (!n || n == "true" || n == "false") return !!t;
	return t && n && !i ? r.concat(n) : i ? r.slice(0, a).concat(r.slice(a + 1)) : r;
}
var sv = typeof window < "u" && window.document !== void 0 && window.document.createElement !== void 0 ? F : N;
function $(e) {
	var t = I(e);
	return sv(function() {
		t.current = e;
	}), M(function() {
		var e = [...arguments];
		return t.current.apply(void 0, e);
	}, []);
}
function cv(e) {
	var t = e0(), n = t.getFieldProps, r = t.getFieldMeta, i = t.getFieldHelpers, a = t.registerField, o = t.unregisterField, s = n0(e) ? e : { name: e }, c = s.name, l = s.validate;
	N(function() {
		return c && a(c, { validate: l }), function() {
			c && o(c);
		};
	}, [
		a,
		o,
		c,
		l
	]), process.env.NODE_ENV !== "production" && !t && (process.env.NODE_ENV === "production" ? J(!1) : J(!1, "useField() / <Field /> must be used underneath a <Formik> component or withFormik() higher order component")), !c && (process.env.NODE_ENV === "production" ? J(!1) : J(!1, "Invalid field name. Either pass `useField` a string or an object containing a `name` key."));
	var u = le(function() {
		return i(c);
	}, [i, c]);
	return [
		n(s),
		r(c),
		u
	];
}
var lv = /*#__PURE__*/ A(function(e, t) {
	var n = e.action, r = c1(e, ["action"]), i = n ?? "#", a = e0(), o = a.handleReset, s = a.handleSubmit;
	return k("form", Y({
		onSubmit: s,
		ref: t,
		onReset: o,
		action: i
	}, r));
});
lv.displayName = "Form";
var uv = function(e, t, n) {
	var r = ny(e), i = r[t];
	return r.splice(t, 1), r.splice(n, 0, i), r;
}, dv = function(e, t, n) {
	var r = ny(e), i = r[t];
	return r[t] = r[n], r[n] = i, r;
}, ey = function(e, t, n) {
	var r = ny(e);
	return r.splice(t, 0, n), r;
}, ty = function(e, t, n) {
	var r = ny(e);
	return r[t] = n, r;
}, ny = function(e) {
	if (!e) return [];
	if (Array.isArray(e)) return [].concat(e);
	var t = Object.keys(e).map(function(e) {
		return parseInt(e);
	}).reduce(function(e, t) {
		return t > e ? t : e;
	}, 0);
	return Array.from(Y({}, e, { length: t + 1 }));
}, ry = function(e, t) {
	var n = typeof e == "function" ? e : t;
	return function(e) {
		return Array.isArray(e) || n0(e) ? n(ny(e)) : e;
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
				var i = ry(r, e), o = ry(t, e), s = Q(n.values, a, e(Z(n.values, a))), c = r ? i(Z(n.errors, a)) : void 0, l = t ? o(Z(n.touched, a)) : void 0;
				return t0(c) && (c = void 0), t0(l) && (l = void 0), Y({}, n, {
					values: s,
					errors: r ? Q(n.errors, a, c) : n.errors,
					touched: t ? Q(n.touched, a, l) : n.touched
				});
			});
		}, n.push = function(e) {
			return n.updateArrayField(function(t) {
				return [].concat(ny(t), [lg(e)]);
			}, !1, !1);
		}, n.handlePush = function(e) {
			return function() {
				return n.push(e);
			};
		}, n.swap = function(e, t) {
			return n.updateArrayField(function(n) {
				return dv(n, e, t);
			}, !0, !0);
		}, n.handleSwap = function(e, t) {
			return function() {
				return n.swap(e, t);
			};
		}, n.move = function(e, t) {
			return n.updateArrayField(function(n) {
				return uv(n, e, t);
			}, !0, !0);
		}, n.handleMove = function(e, t) {
			return function() {
				return n.move(e, t);
			};
		}, n.insert = function(e, t) {
			return n.updateArrayField(function(n) {
				return ey(n, e, t);
			}, function(t) {
				return ey(t, e, null);
			}, function(t) {
				return ey(t, e, null);
			});
		}, n.handleInsert = function(e, t) {
			return function() {
				return n.insert(e, t);
			};
		}, n.replace = function(e, t) {
			return n.updateArrayField(function(n) {
				return ty(n, e, t);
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
		}, n.remove = n.remove.bind(l1(n)), n.pop = n.pop.bind(l1(n)), n;
	}
	var n = t.prototype;
	return n.componentDidUpdate = function(e) {
		this.props.validateOnChange && this.props.formik.validateOnChange && !(0, q.default)(Z(e.formik.values, e.name), Z(this.props.formik.values, this.props.name)) && this.props.formik.validateForm(this.props.formik.values);
	}, n.remove = function(e) {
		var t;
		return this.updateArrayField(function(n) {
			var r = n ? ny(n) : [];
			return t ||= r[e], X(r.splice) && r.splice(e, 1), X(r.every) && r.every(function(e) {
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
		}, t = this.props, n = t.component, r = t.render, i = t.children, a = t.name, o = c1(t.formik, ["validate", "validationSchema"]), s = Y({}, e, {
			form: o,
			name: a
		});
		return n ? k(n, s) : r ? r(s) : i ? typeof i == "function" ? i(s) : a0(i) ? null : re.only(i) : null;
	}, t;
}(ie);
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
function a2({ name: e, kind: t, validation: n, validationMode: r = "local", onChange: i, error: a, id: o, required: c }) {
	let [u] = cv(e), d = e0(), [p, m] = ue(), h = t === "toggle", g = u.value, _ = h ? s(g) ?? !1 : typeof g == "boolean" ? String(g) : g, { setFieldValue: v, setFieldError: y } = d;
	N(() => {
		let t = h ? s(g) : typeof g == "boolean" ? String(g) : void 0;
		t !== void 0 && t !== g && v(e, t, !1);
	}, [
		h,
		e,
		g,
		v
	]);
	let b = f({
		forwardedRef: null,
		field: u,
		form: {
			errors: d.errors,
			touched: d.touched,
			submitCount: d.submitCount
		},
		name: e,
		id: o,
		explicitError: a ?? p,
		onChange: i
	}), x = M((e) => {
		let t = e.currentTarget;
		return t instanceof HTMLInputElement && t.type === "checkbox" ? t.checked : t.value;
	}, []), S = M((e) => !h && typeof e == "boolean" ? String(e) : e, [h]), C = l({
		value: _,
		required: c,
		validation: n,
		validationMode: r,
		submitCount: d.submitCount,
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
			required: C.normalizedValidation?.required?.value ?? c,
			onChange: C.onChange,
			onBlur: C.onBlur
		}
	};
}
export { r2 as a, tv as c, dt as d, ut as f, i2 as i, e0 as l, ot as m, n2 as n, dy as o, lt as p, t2 as r, lv as s, a2 as t, en as u };
