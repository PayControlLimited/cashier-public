/* CASHIER_CORE_CRYPTO_SELECT=0 */
import { Suspense as e, forwardRef as t, lazy as n, useCallback as r, useEffect as i, useLayoutEffect as a, useMemo as o, useRef as s, useState as c } from "react";
import { Ai as l, C as u, i as ee, n as te, r as ne, ri as re, t as ie } from "./useCopyToClipboard-DPzertaA.js";
import { At as ae, Bt as oe, Ct as se, Dt as ce, Et as le, Ft as ue, Gt as de, Jt as et, Kt as tt, Mt as nt, Nt as rt, Ot as it, St as at, Tt as ot, Zt as st, _t as d, bn as ct, bt as lt, cn as ut, ct as dt, dt as en, fn as tn, ft as nn, gt as rn, ht as an, in as f, it as on, jt as sn, kt as cn, ln, lt as p, mn as un, mt as dn, on as er, pn as tr, pt as nr, qt as rr, rt as ir, st as ar, un as or, ut as m, vt as h, wt as sr, xt as cr, yt as lr } from "./scrollable-DjWVZ4ir.js";
import { Fragment as ur, jsx as g, jsxs as _ } from "react/jsx-runtime";
// ../ui-foundation/src/lib/Input.tsx
var dr = n(async () => ({ default: (await import("./SingleDatePicker-BMK38eb6.js")).SingleDatePicker })), v = (e) => e == null ? "" : Array.isArray(e) ? e.join(",") : String(e), y = (e, t) => Number.isNaN(e) ? t : e <= 0 ? 0 : e >= t ? t : e, ei = (e, t, n) => {
	if (!t) return 0;
	let r = y(n, t.length);
	return r <= 0 ? 0 : e.parseUserInput(t.slice(0, r)).length;
}, ti = (e, t, n) => {
	if (n <= 0) return 0;
	if (n >= e.parseUserInput(t).length) return t.length;
	for (let r = 0; r <= t.length; r += 1) if (e.parseUserInput(t.slice(0, r)).length >= n) return r;
	return t.length;
}, ni = (e, t, n, r) => {
	let i = t.length, a = r.start ?? r.end ?? i, o = r.end ?? r.start ?? i, s = Math.min(a, o), c = Math.max(a, o), l = ei(e, t, s), u = ei(e, t, c);
	return {
		start: ti(e, n, l),
		end: ti(e, n, u)
	};
}, b = (e) => !!e && typeof e == "object" && ("start" in e || "end" in e), ri = (e, t) => {
	if (b(e)) return {
		start: y(e.start ?? t, t),
		end: y(e.end ?? t, t)
	};
	let n = y(typeof e == "number" ? e : t, t);
	return {
		start: n,
		end: n
	};
}, ii = (e, t) => {
	try {
		let n = t.start ?? t.end ?? null, r = t.end ?? t.start ?? null;
		e.setSelectionRange(n, r);
	} catch {}
}, ai = /* @__PURE__ */ new Set([
	"belowFieldContent",
	"belowFieldContentClassName",
	"belowFieldContentInheritsTheme",
	"containerClassName",
	"density",
	"error",
	"errorClassName",
	"field",
	"form",
	"helperClassName",
	"helperText",
	"hideLabel",
	"innerRef",
	"inputClassName",
	"label",
	"labelClassName",
	"messageClassName",
	"meta",
	"reserveMessageSpace",
	"skeleton",
	"validation",
	"validationMode",
	"variant"
]), oi = (e) => e ? Object.fromEntries(Object.entries(e).filter(([e, t]) => !ai.has(e) || e === "form" && typeof t == "string")) : {}, x = {
	container: d.container,
	layout: {
		labelOffset: "left-0",
		compactLabelOffset: "left-0",
		textareaLabelOffset: "left-0",
		wrapperSpacing: cn,
		wrapperSpacingCompact: ae,
		wrapperHiddenSpacing: ce,
		wrapperHiddenSpacingCompact: it,
		inputSpacing: h.spacing.default,
		hiddenInputSpacing: h.spacing.hiddenDefault,
		textareaSpacing: h.spacing.textarea,
		hiddenTextareaSpacing: h.spacing.hiddenTextarea,
		compactInputSpacing: h.spacing.compact,
		hiddenCompactInputSpacing: h.spacing.hiddenCompact,
		compactTextareaSpacing: h.spacing.compact,
		hiddenCompactTextareaSpacing: h.spacing.hiddenCompact
	},
	label: {
		above: ue,
		aboveWrapper: `flex w-full min-w-0 flex-col ${et}`
	},
	input: { base: `${sn} ${oe}` },
	textarea: {
		base: `${nt} ${oe}`,
		disabled: "disabled:cursor-not-allowed"
	},
	wrapper: {
		base: le,
		text: se,
		textarea: sr,
		neutral: lt,
		raised: cr,
		error: lr
	},
	adornment: {
		base: an.base,
		disabled: "text-[var(--pc-color-input-disabled-foreground,var(--pc-color-input-icon,var(--pc-color-foreground-muted)))]"
	},
	message: {
		error: ot.error,
		helper: ot.helper,
		darkErrorTone: d.message.darkErrorTone,
		darkHelperTone: d.message.darkHelperTone
	},
	inner: at,
	gapWithAdornment: rn
}, S = t(function({ variant: t, label: n, hideLabel: ae, helperText: oe, belowFieldContent: se, belowFieldContentClassName: ce, belowFieldContentInheritsTheme: le = !0, error: ue, containerClassName: et, className: nt, inputClassName: it, labelClassName: at, messageClassName: ot, helperClassName: d, errorClassName: lt, field: rn, meta: an, form: f, innerRef: sn, as: cn, type: m, dateTimeZone: h = "local", onChange: sr, onBlur: cr, onFocus: lr, id: y, name: ei, value: ti, defaultValue: b, leadingAdornment: ai, trailingAdornment: S, clearable: si, clearLabel: ci = "Clear", copyValue: li, copyLabel: ui = "Copy", copiedLabel: di = "Copied", copyErrorLabel: ea = "Could not copy", copyButtonProps: ta, leadingAdornmentClassName: na, trailingAdornmentClassName: ra, validation: ia, validationMode: aa = "internal", required: oa, density: sa = "default", reserveMessageSpace: ca, skeleton: C = !1, formattingAdapter: w, inputProps: la, ...ua }, da) {
	let [eo, to] = c(), no = ue ?? eo, { status: ro, copy: io } = ie(), { inputId: ao, resolvedName: T, handleChange: oo, handleBlur: so, hasValue: co, errorContent: lo, helperContent: uo, sharedProps: es, resolvedValue: E } = tr({
		forwardedRef: da,
		field: rn,
		meta: an,
		form: f,
		innerRef: sn,
		id: y,
		name: ei,
		value: ti,
		defaultValue: b,
		explicitError: no,
		helperText: oe,
		onChange: sr,
		onBlur: cr
	}), { isGrouped: D, reserveChildMessageSpace: ts, suppressChildMessages: ns } = er(), rs = D && ns, is = lo, O = rs ? void 0 : lo, as = rs ? void 0 : uo, os = `${ao}-message`, k = sa === "compact", ss = l(k ? "[--_pc-input-message-size:12px] [--_pc-input-message-line-height:16px]" : void 0, ot), A = cn === "textarea" || m === "textarea", cs = typeof m == "string" ? m.toLowerCase() : m, j = !C && (!!is || ua["aria-invalid"] === !0 || ua["aria-invalid"] === "true"), { dataTheme: ls } = on({
		variant: t,
		hasError: j
	}), us = !A && cs === "datetime-local", M = us || !A && cs === "date", N = !A && cs === "search", P = !A, ds = f?.setFieldValue, F = r((e) => P && typeof e == "boolean" ? String(e) : e, [P]), I = o(() => ({
		...oi(la),
		...oi(ua)
	}), [la, ua]), ec = o(() => {
		if (!P) return es;
		let e = { ...es };
		return "value" in e && (e.value = F(e.value)), "defaultValue" in e && (e.defaultValue = F(e.defaultValue)), e;
	}, [
		F,
		es,
		P
	]), L = s(null), tc = s(null), nc = s(!1), rc = r((e) => {
		tc.current = e;
	}, []), { ref: ic, ...R } = ec, z = Object.prototype.hasOwnProperty.call(R, "value"), ac = Object.prototype.hasOwnProperty.call(R, "defaultValue"), oc = z ? R.value : void 0, sc = ac ? R.defaultValue : void 0, B = z, cc = co ? !0 : z ? or(oc) : ac ? or(sc) : b !== void 0 && or(b), [lc, V] = c(cc), [uc, H] = c(() => F(sc ?? b)), [U, dc] = c(), el = () => {
		dc((e) => e && {
			...e,
			open: !1
		});
	}, tl = (e) => {
		dc((t) => ({
			value: t?.open ? t.value : L.current?.value ?? "",
			open: !0,
			focusPopup: e,
			session: t?.open ? t.session : (t?.session ?? 0) + 1
		}));
	}, nl = B ? co : lc, rl = r((e) => {
		let t = e.currentTarget;
		if (t instanceof HTMLInputElement) return t.type === "checkbox" ? t.checked : t.value;
		if (t instanceof HTMLTextAreaElement) return t.value;
	}, []), il = r((e) => {
		to(e);
	}, [to]), W = r((e) => w ? v(w.parseUserInput(e.value)) : e.value, [w]), al = r((e) => W(e.currentTarget), [W]), { onChange: ol, onBlur: sl, normalizedValidation: cl, prepareValidationReset: ll } = tn({
		value: B ? E : uc,
		required: aa !== "external" && oa,
		validation: aa === "external" ? void 0 : ia,
		validationMode: aa === "external" ? "external" : "local",
		metaTouched: an?.touched,
		submitCount: f?.submitCount,
		resolvedName: T,
		setFieldError: f?.setFieldError,
		handleChange: oo,
		handleBlur: so,
		setManagedError: il,
		getValueFromChangeEvent: rl,
		getValueFromBlurEvent: al,
		normalizeValue: F
	}), ul = (e) => {
		if (!B) {
			H(rl(e));
			let t = e.currentTarget;
			t instanceof HTMLInputElement ? t.type === "checkbox" ? V(t.checked) : V(t.value.length > 0) : t instanceof HTMLTextAreaElement && V(t.value.length > 0);
		}
		ol(e);
	}, dl = (e) => {
		B || (H(W(e.currentTarget)), V(e.currentTarget.value.length > 0)), sl(e);
	};
	i(() => {
		P && ds && T && typeof E == "boolean" && ds(T, String(E), !1);
	}, [
		T,
		E,
		ds,
		P
	]);
	let { hideLabel: eu } = ut(), G = n ?? T ?? "", K;
	typeof G == "string" ? K = G : typeof I["aria-label"] == "string" && (K = I["aria-label"]);
	let tu = en(G), q = ae ?? (N || D ? !0 : eu) ?? !1, nu = ca ?? (D && !ts ? !1 : void 0), ru = !q && (typeof n != "string" || n.length !== 0), iu = ar({
		hideLabel: q,
		isCompact: k,
		withLabelDefaultClassName: x.layout.wrapperSpacing,
		hiddenLabelDefaultClassName: x.layout.wrapperHiddenSpacing,
		withLabelCompactClassName: x.layout.wrapperSpacingCompact,
		hiddenLabelCompactClassName: x.layout.wrapperHiddenSpacingCompact
	}), au = v(li), ou = !A && au.length > 0, { className: su, disabled: cu, id: lu, tabIndex: uu, title: du, "data-testid": ed, "data-payment-field-display-copy": td } = ta ?? {}, nd = {
		idle: ui,
		copied: di,
		error: ea
	}[ro], rd = K && K.trim().length > 0 ? `${nd} ${K}` : nd, id = ou ? /* @__PURE__ */ _(ur, { children: [/* @__PURE__ */ g("span", {
		"data-pc-ui": "",
		role: "status",
		"aria-live": "polite",
		className: "sr-only",
		children: ro === "idle" ? "" : rd
	}), /* @__PURE__ */ g(ee, {
		id: lu,
		type: "button",
		variant: "neutral",
		appearance: "ghost",
		size: "xs",
		iconOnly: !0,
		showTooltip: !0,
		label: nd,
		"aria-label": rd,
		title: du,
		leadingIcon: g(ro === "copied" ? ne : te, {}),
		disabled: !!I.disabled || cu,
		className: l("shrink-0", su),
		tabIndex: uu,
		"data-slot": "input-copy-button",
		"data-testid": ed,
		"data-payment-field-display-copy": td,
		onClick: (e) => {
			e.preventDefault(), e.stopPropagation(), io(au);
		}
	})] }) : null, ad = (si ?? N) && nl && !I.disabled && !I.readOnly && !C ? /* @__PURE__ */ g(nn, {
		label: K ? `${ci} ${K}` : ci,
		onClear: () => {
			nr(L.current);
		}
	}) : null, od = M && !I.disabled && !I.readOnly && !C ? /* @__PURE__ */ g(ee, {
		type: "button",
		label: "Open calendar",
		appearance: "ghost",
		variant: "neutral",
		size: "xs",
		iconOnly: !0,
		leadingIcon: /* @__PURE__ */ g(re, { "aria-hidden": "true" }),
		"aria-haspopup": "dialog",
		"aria-expanded": U?.open ?? !1,
		onClick: () => {
			tl(!0);
		}
	}) : null, sd = S || id || ad || od ? /* @__PURE__ */ _(ur, { children: [
		ad,
		S,
		od,
		id
	] }) : null, cd = ai ?? (N ? /* @__PURE__ */ g(ct, {}) : null), J = !!cd, Y = !!sd, X = !!I.disabled, Z = !!I.readOnly, ld = X && !j ? "border-[var(--pc-color-input-border,var(--pc-color-border))]" : void 0, ud = O ? x.wrapper.error : nl ? x.wrapper.raised : x.wrapper.neutral, dd = l(x.label.above, O ? de : void 0, at), ef = /* @__PURE__ */ g("span", {
		"data-pc-ui": "",
		className: dd,
		title: tu,
		children: G
	}), tf = ru && (C ? ef : /* @__PURE__ */ g("label", {
		"data-pc-ui": "",
		htmlFor: ao,
		children: ef
	})), Q = s({
		isControlledField: B,
		readNativeValue: W,
		prepareValidationReset: ll
	});
	a(() => {
		Q.current = {
			isControlledField: B,
			readNativeValue: W,
			prepareValidationReset: ll
		};
	}, [
		B,
		W,
		ll
	]), i(() => {
		let e = L.current;
		if (!e) return;
		Q.current.isControlledField || (H(Q.current.readNativeValue(e)), V(e.value.length > 0));
		let t = e.form;
		if (!t) return;
		let n, r = (t) => {
			clearTimeout(n);
			let r = Q.current.prepareValidationReset();
			n = setTimeout(() => {
				if (t.defaultPrevented) return;
				let n = Q.current;
				n.isControlledField || (H(n.readNativeValue(e)), V(e.value.length > 0)), dc(void 0), r();
			}, 0);
		};
		return t.addEventListener("reset", r), () => {
			clearTimeout(n), t.removeEventListener("reset", r);
		};
	}, [
		ao,
		A,
		I.form,
		C
	]);
	let nf = ar({
		hideLabel: q,
		isCompact: k,
		withLabelDefaultClassName: x.layout.inputSpacing,
		hiddenLabelDefaultClassName: x.layout.hiddenInputSpacing,
		withLabelCompactClassName: x.layout.compactInputSpacing,
		hiddenLabelCompactClassName: x.layout.hiddenCompactInputSpacing
	}), rf = ar({
		hideLabel: q,
		isCompact: k,
		withLabelDefaultClassName: x.layout.textareaSpacing,
		hiddenLabelDefaultClassName: x.layout.hiddenTextareaSpacing,
		withLabelCompactClassName: x.layout.compactTextareaSpacing,
		hiddenLabelCompactClassName: x.layout.hiddenCompactTextareaSpacing
	}), af = j ? rr : void 0, of = j ? tt : void 0, sf = l(x.input.base, nf, void 0, af, of, M ? dn : void 0, N ? rt : void 0, it), cf = l(x.wrapper.text, (J || Y) && x.gapWithAdornment, D ? "min-h-full border-0 bg-transparent px-0 shadow-none" : x.wrapper.base, D ? "px-0" : iu, D ? void 0 : ud, D ? void 0 : ld, nt), lf = l(x.wrapper.textarea, D ? "min-h-full border-0 bg-transparent px-0 shadow-none" : x.wrapper.base, st, D ? "px-0" : iu, D ? void 0 : ud, D ? void 0 : ld, nt), uf = l(x.textarea.base, rf, void 0, af, of, x.textarea.disabled, it), df = l(x.adornment.base, X ? x.adornment.disabled : void 0, na), ep = l(x.adornment.base, X && !ou ? x.adornment.disabled : void 0, ra);
	if (C) {
		let e = A ? /* @__PURE__ */ g("div", {
			"data-pc-ui": "",
			className: lf,
			"data-disabled": u(X),
			"data-readonly": u(Z),
			"data-skeleton": "true",
			"data-slot": "input-skeleton-shell",
			children: /* @__PURE__ */ g("div", {
				"data-pc-ui": "",
				className: x.inner,
				children: /* @__PURE__ */ _("div", {
					"data-pc-ui": "",
					"aria-hidden": "true",
					className: l(uf, "flex flex-col gap-2 text-transparent select-none"),
					children: [
						/* @__PURE__ */ g(ir, { className: "h-3.5 w-4/5" }),
						/* @__PURE__ */ g(ir, { className: "h-3.5 w-full" }),
						/* @__PURE__ */ g(ir, { className: "h-3.5 w-3/5" })
					]
				})
			})
		}) : /* @__PURE__ */ _("div", {
			"data-pc-ui": "",
			className: cf,
			"data-disabled": u(X),
			"data-readonly": u(Z),
			"data-skeleton": "true",
			"data-slot": "input-skeleton-shell",
			children: [
				J && /* @__PURE__ */ g("div", {
					"data-pc-ui": "",
					className: df,
					children: cd
				}),
				/* @__PURE__ */ g("div", {
					"data-pc-ui": "",
					className: x.inner,
					children: /* @__PURE__ */ g("div", {
						"data-pc-ui": "",
						"aria-hidden": "true",
						className: l(sf, "text-transparent select-none"),
						children: /* @__PURE__ */ _("div", {
							"data-pc-ui": "",
							"data-slot": "input-skeleton-line",
							className: "flex w-full items-center",
							children: [/* @__PURE__ */ g("span", {
								"data-pc-ui": "",
								className: "w-0 shrink-0 overflow-hidden",
								children: "\xA0"
							}), /* @__PURE__ */ g(ir, { className: l("h-3.5 translate-y-0.5", Y ? "w-2/3" : "w-4/5") })]
						})
					})
				}),
				Y && /* @__PURE__ */ g("div", {
					"data-pc-ui": "",
					className: ep,
					children: sd
				})
			]
		}), t = ru ? /* @__PURE__ */ _("div", {
			"data-pc-ui": "",
			className: x.label.aboveWrapper,
			children: [tf, /* @__PURE__ */ g(p, { children: e })]
		}) : /* @__PURE__ */ g(p, { children: e });
		return /* @__PURE__ */ g(dt, {
			messageId: os,
			baseClassName: x.container,
			containerClassName: et,
			dataTheme: ls,
			styles: x.message,
			messageClassName: ss,
			helperClassName: d,
			errorClassName: lt,
			error: O,
			helper: as,
			reserveSpace: nu !== !1,
			children: t
		});
	}
	let $ = {
		...I,
		...R
	};
	$["aria-describedby"] = [$["aria-describedby"], O || as ? os : void 0].filter(Boolean).join(" ") || void 0, $.ref = (e) => {
		L.current = e, ic && ln(ic, e);
	}, $.onChange = ul, $.onBlur = dl, q && typeof G == "string" && G.length > 0 && $["aria-label"] === void 0 && $["aria-labelledby"] === void 0 && ($["aria-label"] = G), A || (us ? ($.type = "text", $.inputMode ??= "numeric", $.autoComplete ??= "off", $.pattern ??= "\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}", $["aria-label"] ??= typeof G == "string" ? G : "Date time input", $["data-datetime-input"] = "true", ($.placeholder === void 0 || $.placeholder === null || $.placeholder === "") && ($.placeholder = "YYYY-MM-DDTHH:MM")) : $.type = (m === "checkbox" ? "text" : m) ?? "text", N && K && ($.placeholder === void 0 || $.placeholder === null || $.placeholder === "") && ($.placeholder = K));
	let tp = cl?.required?.value ?? oa;
	tp && ($.required = !0, $["aria-required"] = !0), j && ($["aria-invalid"] = !0), w ? (z ? $.value = w.formatDisplayValue(v(oc)) : ac && ($.defaultValue = w.formatDisplayValue(v(sc))), $.onChange = (e) => {
		if (!w) {
			ul(e);
			return;
		}
		let t = e.currentTarget, n = t.value, r = {
			start: t.selectionStart ?? n.length,
			end: t.selectionEnd ?? n.length
		}, i = v(w.parseUserInput(n)), a = w.formatDisplayValue(i);
		if (un(t, i), ul(e), t.value !== a && un(t, a), t !== (typeof document < "u" ? document.activeElement : null) || typeof t.setSelectionRange != "function") {
			if (!B) {
				let e = t.type === "checkbox" ? t.checked : t.value.length > 0;
				V(e);
			}
		} else if (ii(t, ri((w.restoreCaret ? w.restoreCaret(n, a, r) : void 0) ?? ni(w, n, a, r), a.length)), !B) {
			let e = t.type === "checkbox" ? t.checked : t.value.length > 0;
			V(e);
		}
	}) : $.onChange = ul, $.onFocus = (e) => {
		lr?.(e), e.defaultPrevented || (nc.current ? nc.current = !1 : !A && M && !Z && !X && tl(!1));
	};
	let np = () => !M || !U || Z || X ? null : /* @__PURE__ */ g(e, {
		fallback: null,
		children: /* @__PURE__ */ g(dr, {
			anchor: tc,
			open: U.open,
			value: U.value,
			includeTime: us,
			timeZone: h,
			required: !!tp,
			min: typeof I.min == "string" ? I.min : void 0,
			max: typeof I.max == "string" ? I.max : void 0,
			initialFocus: U.focusPopup,
			onClose: el,
			finalFocus: () => {
				let e = L.current;
				return e && e !== e.ownerDocument.activeElement && (nc.current = !0), L.current ?? !1;
			},
			onChange: (e) => {
				let t = L.current;
				if (!(t instanceof HTMLInputElement)) return;
				let n = t.getAttribute("min"), r = t.getAttribute("max"), i = e;
				i && n && i < n && (i = n), i && r && i > r && (i = r), t.value !== i && (un(t, i), t.dispatchEvent(new Event("input", { bubbles: !0 })), V(i.length > 0));
			}
		}, U.session)
	}), rp = (e) => {
		let t = e.target;
		e.defaultPrevented || !(t instanceof Element) || t.closest("input,textarea,select,button,a[href],[role=\"button\"]") || L.current?.focus();
	}, ip = /* @__PURE__ */ g("div", {
		"data-pc-ui": "",
		onClick: rp,
		className: lf,
		"data-disabled": u(X),
		"data-readonly": u(Z),
		"data-slot": D ? "field-group-control" : "input-shell",
		children: /* @__PURE__ */ g("div", {
			"data-pc-ui": "",
			className: x.inner,
			children: /* @__PURE__ */ g("textarea", {
				"data-pc-ui": "",
				className: uf,
				...$
			})
		})
	}), ap = /* @__PURE__ */ _("div", {
		"data-pc-ui": "",
		onClick: rp,
		className: cf,
		"data-disabled": u(X),
		"data-readonly": u(Z),
		"data-slot": D ? "field-group-control" : "input-shell",
		ref: rc,
		children: [
			J && /* @__PURE__ */ g("div", {
				"data-pc-ui": "",
				className: df,
				children: cd
			}),
			/* @__PURE__ */ _("div", {
				"data-pc-ui": "",
				className: x.inner,
				children: [/* @__PURE__ */ g("input", {
					"data-pc-ui": "",
					className: sf,
					...$
				}), np()]
			}),
			Y && /* @__PURE__ */ g("div", {
				"data-pc-ui": "",
				className: ep,
				children: sd
			})
		]
	}), op = ru ? /* @__PURE__ */ _("div", {
		"data-pc-ui": "",
		"data-slot": "input-label-stack",
		className: x.label.aboveWrapper,
		children: [tf, /* @__PURE__ */ g(p, { children: A ? ip : ap })]
	}) : /* @__PURE__ */ g(p, { children: /* @__PURE__ */ g("div", {
		"data-pc-ui": "",
		onClick: rp,
		className: A ? lf : cf,
		"data-disabled": u(X),
		"data-readonly": u(Z),
		"data-slot": D ? "field-group-control" : "input-shell",
		ref: A ? void 0 : rc,
		children: A ? /* @__PURE__ */ g("div", {
			"data-pc-ui": "",
			className: x.inner,
			children: /* @__PURE__ */ g("textarea", {
				"data-pc-ui": "",
				className: uf,
				...$
			})
		}) : /* @__PURE__ */ _(ur, { children: [
			J && /* @__PURE__ */ g("div", {
				"data-pc-ui": "",
				className: df,
				children: cd
			}),
			/* @__PURE__ */ _("div", {
				"data-pc-ui": "",
				className: x.inner,
				children: [/* @__PURE__ */ g("input", {
					"data-pc-ui": "",
					className: sf,
					...$
				}), np()]
			}),
			Y && /* @__PURE__ */ g("div", {
				"data-pc-ui": "",
				className: ep,
				children: sd
			})
		] })
	}) });
	return /* @__PURE__ */ g(dt, {
		messageId: os,
		baseClassName: x.container,
		containerClassName: et,
		belowFieldContent: se,
		belowFieldContentClassName: ce,
		belowFieldContentInheritsTheme: le,
		dataTheme: ls,
		styles: x.message,
		messageClassName: ss,
		helperClassName: d,
		errorClassName: lt,
		error: O,
		helper: as,
		reserveSpace: nu !== !1,
		children: op
	});
});
S.displayName = "Input", f(S), m(S);
export { S as t };
