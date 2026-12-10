/* CASHIER_CORE_CRYPTO_SELECT=0 */
import { $ as e, $t as t, At as n, Ct as r, Dt as i, Et as a, Ft as o, G as ee, H as te, Ht as ne, It as re, Jt as ie, K as ae, Lt as oe, Mt as se, Nt as ce, Ot as s, Q as le, R as ue, Rt as de, St as fe, Tt as pe, U as me, W as c, Xt as he, Y as ge, Yt as _e, Z as ve, _t as ye, at as be, bt as xe, it as Se, jt as Ce, kt as l, nt as we, q as Te, qt as Ee, st as De, tt as Oe, vt as ke, wt as u, xt as d, yt as Ae, z as je } from "./Select-Cel82Azj.js";
import { $n as Me, Gn as Ne, a as Pe, i as Fe, ji as f, sr as Ie, w as p } from "./icons-B55ve3oS.js";
import { n as Le, t as Re } from "./useCopyToClipboard-R5YUvvYS.js";
import { Suspense as ze, forwardRef as Be, lazy as Ve, useCallback as m, useEffect as He, useLayoutEffect as Ue, useMemo as We, useRef as h, useState as g } from "react";
import { Fragment as Ge, jsx as _, jsxs as v } from "react/jsx-runtime";
// ../ui-foundation/src/lib/icons/SearchIcon.tsx
function Ke({ className: e, strokeWidth: t = Ne }) {
	return /* @__PURE__ */ _(Ie, {
		"data-pc-ui": "",
		size: 20,
		"aria-hidden": "true",
		focusable: "false",
		className: e,
		strokeWidth: t
	});
}
// ../ui-foundation/src/lib/Input.tsx
var qe = Ve(async () => ({ default: (await import("./SingleDatePicker-BbRXLsz-.js")).SingleDatePicker })), y = (e) => e == null ? "" : Array.isArray(e) ? e.join(",") : String(e), b = (e, t) => Number.isNaN(e) ? t : e <= 0 ? 0 : e >= t ? t : e, x = (e, t, n) => {
	if (!t) return 0;
	let r = b(n, t.length);
	return r <= 0 ? 0 : e.parseUserInput(t.slice(0, r)).length;
}, Je = (e, t, n) => {
	if (n <= 0) return 0;
	if (n >= e.parseUserInput(t).length) return t.length;
	for (let r = 0; r <= t.length; r += 1) if (e.parseUserInput(t.slice(0, r)).length >= n) return r;
	return t.length;
}, Ye = (e, t, n, r) => {
	let i = t.length, a = r.start ?? r.end ?? i, o = r.end ?? r.start ?? i, ee = Math.min(a, o), te = Math.max(a, o), ne = x(e, t, ee), re = x(e, t, te);
	return {
		start: Je(e, n, ne),
		end: Je(e, n, re)
	};
}, Xe = (e) => !!e && typeof e == "object" && ("start" in e || "end" in e), Ze = (e, t) => {
	if (Xe(e)) return {
		start: b(e.start ?? t, t),
		end: b(e.end ?? t, t)
	};
	let n = b(typeof e == "number" ? e : t, t);
	return {
		start: n,
		end: n
	};
}, Qe = (e, t) => {
	try {
		let n = t.start ?? t.end ?? null, r = t.end ?? t.start ?? null;
		e.setSelectionRange(n, r);
	} catch {}
}, $e = /* @__PURE__ */ new Set([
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
]), et = (e) => e ? Object.fromEntries(Object.entries(e).filter(([e, t]) => !$e.has(e) || e === "form" && typeof t == "string")) : {}, S = {
	container: xe.container,
	layout: {
		labelOffset: "left-0",
		compactLabelOffset: "left-0",
		textareaLabelOffset: "left-0",
		wrapperSpacing: se,
		wrapperSpacingCompact: ce,
		wrapperHiddenSpacing: n,
		wrapperHiddenSpacingCompact: Ce,
		inputSpacing: d.spacing.default,
		hiddenInputSpacing: d.spacing.hiddenDefault,
		textareaSpacing: d.spacing.textarea,
		hiddenTextareaSpacing: d.spacing.hiddenTextarea,
		compactInputSpacing: d.spacing.compact,
		hiddenCompactInputSpacing: d.spacing.hiddenCompact,
		compactTextareaSpacing: d.spacing.compact,
		hiddenCompactTextareaSpacing: d.spacing.hiddenCompact
	},
	label: {
		above: de,
		aboveWrapper: `flex w-full min-w-0 flex-col ${he}`
	},
	input: { base: `${o} ${ne}` },
	textarea: {
		base: `${re} ${ne}`,
		disabled: "disabled:cursor-not-allowed"
	},
	wrapper: {
		base: l,
		text: a,
		textarea: i,
		neutral: r,
		raised: u,
		error: fe
	},
	adornment: {
		base: ke.base,
		disabled: "text-[var(--pc-color-input-disabled-foreground,var(--pc-color-input-icon,var(--pc-color-foreground-muted)))]"
	},
	message: {
		error: s.error,
		helper: s.helper,
		darkErrorTone: xe.message.darkErrorTone,
		darkHelperTone: xe.message.darkHelperTone
	},
	inner: pe,
	gapWithAdornment: Ae
}, C = Be(function({ variant: n, label: r, hideLabel: i, helperText: a, belowFieldContent: o, belowFieldContentClassName: ee, belowFieldContentInheritsTheme: ne = !0, error: re, containerClassName: se, className: ce, inputClassName: s, labelClassName: de, messageClassName: fe, helperClassName: pe, errorClassName: he, field: xe, meta: Ce, form: l, innerRef: Te, as: ke, type: u, dateTimeZone: d = "local", onChange: Ae, onBlur: Ne, onFocus: Ie, id: Be, name: Ve, value: b, defaultValue: x, leadingAdornment: Je, trailingAdornment: Xe, clearable: $e, clearLabel: C = "Clear", copyValue: tt, copyLabel: nt = "Copy", copiedLabel: rt = "Copied", copyErrorLabel: it = "Could not copy", copyButtonProps: at, leadingAdornmentClassName: ot, trailingAdornmentClassName: st, validation: ct, validationMode: lt = "internal", required: ut, density: dt = "default", reserveMessageSpace: ft, skeleton: w = !1, formattingAdapter: T, inputProps: pt, ...mt }, ht) {
	let [gt, _t] = g(), vt = re ?? gt, { status: yt, copy: bt } = Re(), { inputId: xt, resolvedName: E, handleChange: St, handleBlur: Ct, hasValue: wt, errorContent: Tt, helperContent: Et, sharedProps: Dt, resolvedValue: D } = be({
		forwardedRef: ht,
		field: xe,
		meta: Ce,
		form: l,
		innerRef: Te,
		id: Be,
		name: Ve,
		value: b,
		defaultValue: x,
		explicitError: vt,
		helperText: a,
		onChange: Ae,
		onBlur: Ne
	}), { isGrouped: O, reserveChildMessageSpace: Ot, suppressChildMessages: kt } = ge(), At = O && kt, jt = Tt, k = At ? void 0 : Tt, Mt = At ? void 0 : Et, Nt = `${xt}-message`, Pt = dt === "compact", Ft = f(Pt ? "[--_pc-input-message-size:12px] [--_pc-input-message-line-height:16px]" : void 0, fe), A = ke === "textarea" || u === "textarea", It = typeof u == "string" ? u.toLowerCase() : u, j = !w && (!!jt || mt["aria-invalid"] === !0 || mt["aria-invalid"] === "true"), { dataTheme: Lt } = je({
		variant: n,
		hasError: j
	}), Rt = !A && It === "datetime-local", M = Rt || !A && It === "date", N = !A && It === "search", P = !A, zt = l?.setFieldValue, F = m((e) => P && typeof e == "boolean" ? String(e) : e, [P]), I = We(() => ({
		...et(pt),
		...et(mt)
	}), [pt, mt]), Bt = We(() => {
		if (!P) return Dt;
		let e = { ...Dt };
		return "value" in e && (e.value = F(e.value)), "defaultValue" in e && (e.defaultValue = F(e.defaultValue)), e;
	}, [
		F,
		Dt,
		P
	]), L = h(null), Vt = h(null), Ht = h(!1), Ut = m((e) => {
		Vt.current = e;
	}, []), { ref: Wt, ...R } = Bt, z = Object.prototype.hasOwnProperty.call(R, "value"), Gt = Object.prototype.hasOwnProperty.call(R, "defaultValue"), Kt = z ? R.value : void 0, qt = Gt ? R.defaultValue : void 0, B = z, Jt = wt ? !0 : z ? we(Kt) : Gt ? we(qt) : x !== void 0 && we(x), [Yt, V] = g(Jt), [Xt, H] = g(() => F(qt ?? x)), [U, Zt] = g(), Qt = () => {
		Zt((e) => e && {
			...e,
			open: !1
		});
	}, $t = (e) => {
		Zt((t) => ({
			value: t?.open ? t.value : L.current?.value ?? "",
			open: !0,
			focusPopup: e,
			session: t?.open ? t.session : (t?.session ?? 0) + 1
		}));
	}, en = B ? wt : Yt, tn = m((e) => {
		let t = e.currentTarget;
		if (t instanceof HTMLInputElement) return t.type === "checkbox" ? t.checked : t.value;
		if (t instanceof HTMLTextAreaElement) return t.value;
	}, []), nn = m((e) => {
		_t(e);
	}, [_t]), W = m((e) => T ? y(T.parseUserInput(e.value)) : e.value, [T]), rn = m((e) => W(e.currentTarget), [W]), { onChange: an, onBlur: on, normalizedValidation: sn, prepareValidationReset: cn } = Se({
		value: B ? D : Xt,
		required: lt !== "external" && ut,
		validation: lt === "external" ? void 0 : ct,
		validationMode: lt === "external" ? "external" : "local",
		metaTouched: Ce?.touched,
		submitCount: l?.submitCount,
		resolvedName: E,
		setFieldError: l?.setFieldError,
		handleChange: St,
		handleBlur: Ct,
		setManagedError: nn,
		getValueFromChangeEvent: tn,
		getValueFromBlurEvent: rn,
		normalizeValue: F
	}), G = (e) => {
		if (!B) {
			H(tn(e));
			let t = e.currentTarget;
			t instanceof HTMLInputElement ? t.type === "checkbox" ? V(t.checked) : V(t.value.length > 0) : t instanceof HTMLTextAreaElement && V(t.value.length > 0);
		}
		an(e);
	}, ln = (e) => {
		B || (H(W(e.currentTarget)), V(e.currentTarget.value.length > 0)), on(e);
	};
	He(() => {
		P && zt && E && typeof D == "boolean" && zt(E, String(D), !1);
	}, [
		E,
		D,
		zt,
		P
	]);
	let { hideLabel: un } = ve(), K = r ?? E ?? "", q;
	typeof K == "string" ? q = K : typeof I["aria-label"] == "string" && (q = I["aria-label"]);
	let dn = ae(K), J = i ?? (N || O ? !0 : un) ?? !1, fn = ft ?? (O && !Ot ? !1 : void 0), pn = !J && (typeof r != "string" || r.length !== 0), mn = te({
		hideLabel: J,
		isCompact: Pt,
		withLabelDefaultClassName: S.layout.wrapperSpacing,
		hiddenLabelDefaultClassName: S.layout.wrapperHiddenSpacing,
		withLabelCompactClassName: S.layout.wrapperSpacingCompact,
		hiddenLabelCompactClassName: S.layout.wrapperHiddenSpacingCompact
	}), hn = y(tt), gn = !A && hn.length > 0, { className: _n, disabled: vn, id: yn, tabIndex: bn, title: xn, "data-testid": Sn, "data-payment-field-display-copy": Cn } = at ?? {}, wn = {
		idle: nt,
		copied: rt,
		error: it
	}[yt], Tn = q && q.trim().length > 0 ? `${wn} ${q}` : wn, En = gn ? /* @__PURE__ */ v(Ge, { children: [/* @__PURE__ */ _("span", {
		"data-pc-ui": "",
		role: "status",
		"aria-live": "polite",
		className: "sr-only",
		children: yt === "idle" ? "" : Tn
	}), /* @__PURE__ */ _(Pe, {
		id: yn,
		type: "button",
		variant: "neutral",
		appearance: "ghost",
		size: "xs",
		iconOnly: !0,
		showTooltip: !0,
		label: wn,
		"aria-label": Tn,
		title: xn,
		leadingIcon: _(yt === "copied" ? Fe : Le, {}),
		disabled: !!I.disabled || vn,
		className: f("shrink-0", _n),
		tabIndex: bn,
		"data-slot": "input-copy-button",
		"data-testid": Sn,
		"data-payment-field-display-copy": Cn,
		onClick: (e) => {
			e.preventDefault(), e.stopPropagation(), bt(hn);
		}
	})] }) : null, Dn = ($e ?? N) && en && !I.disabled && !I.readOnly && !w ? /* @__PURE__ */ _(le, {
		label: q ? `${C} ${q}` : C,
		onClear: () => {
			e(L.current);
		}
	}) : null, On = M && !I.disabled && !I.readOnly && !w ? /* @__PURE__ */ _(Pe, {
		type: "button",
		label: "Open calendar",
		appearance: "ghost",
		variant: "neutral",
		size: "xs",
		iconOnly: !0,
		leadingIcon: /* @__PURE__ */ _(Me, { "aria-hidden": "true" }),
		"aria-haspopup": "dialog",
		"aria-expanded": U?.open ?? !1,
		onClick: () => {
			$t(!0);
		}
	}) : null, kn = Xe || En || Dn || On ? /* @__PURE__ */ v(Ge, { children: [
		Dn,
		Xe,
		On,
		En
	] }) : null, An = Je ?? (N ? /* @__PURE__ */ _(Ke, {}) : null), jn = !!An, Y = !!kn, X = !!I.disabled, Z = !!I.readOnly, Mn = X && !j ? "border-[var(--pc-color-input-border,var(--pc-color-border))]" : void 0, Nn = k ? S.wrapper.error : en ? S.wrapper.raised : S.wrapper.neutral, Pn = f(S.label.above, k ? Ee : void 0, de), Fn = /* @__PURE__ */ _("span", {
		"data-pc-ui": "",
		className: Pn,
		title: dn,
		children: K
	}), In = pn && (w ? Fn : /* @__PURE__ */ _("label", {
		"data-pc-ui": "",
		htmlFor: xt,
		children: Fn
	})), Q = h({
		isControlledField: B,
		readNativeValue: W,
		prepareValidationReset: cn
	});
	Ue(() => {
		Q.current = {
			isControlledField: B,
			readNativeValue: W,
			prepareValidationReset: cn
		};
	}, [
		B,
		W,
		cn
	]), He(() => {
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
				n.isControlledField || (H(n.readNativeValue(e)), V(e.value.length > 0)), Zt(void 0), r();
			}, 0);
		};
		return t.addEventListener("reset", r), () => {
			clearTimeout(n), t.removeEventListener("reset", r);
		};
	}, [
		xt,
		A,
		I.form,
		w
	]);
	let Ln = te({
		hideLabel: J,
		isCompact: Pt,
		withLabelDefaultClassName: S.layout.inputSpacing,
		hiddenLabelDefaultClassName: S.layout.hiddenInputSpacing,
		withLabelCompactClassName: S.layout.compactInputSpacing,
		hiddenLabelCompactClassName: S.layout.hiddenCompactInputSpacing
	}), Rn = te({
		hideLabel: J,
		isCompact: Pt,
		withLabelDefaultClassName: S.layout.textareaSpacing,
		hiddenLabelDefaultClassName: S.layout.hiddenTextareaSpacing,
		withLabelCompactClassName: S.layout.compactTextareaSpacing,
		hiddenLabelCompactClassName: S.layout.hiddenCompactTextareaSpacing
	}), zn = j ? _e : void 0, Bn = j ? ie : void 0, Vn = f(S.input.base, Ln, void 0, zn, Bn, M ? ye : void 0, N ? oe : void 0, s), Hn = f(S.wrapper.text, (jn || Y) && S.gapWithAdornment, O ? "min-h-full border-0 bg-transparent px-0 shadow-none" : S.wrapper.base, O ? "px-0" : mn, O ? void 0 : Nn, O ? void 0 : Mn, ce), Un = f(S.wrapper.textarea, O ? "min-h-full border-0 bg-transparent px-0 shadow-none" : S.wrapper.base, t, O ? "px-0" : mn, O ? void 0 : Nn, O ? void 0 : Mn, ce), Wn = f(S.textarea.base, Rn, void 0, zn, Bn, S.textarea.disabled, s), Gn = f(S.adornment.base, X ? S.adornment.disabled : void 0, ot), Kn = f(S.adornment.base, X && !gn ? S.adornment.disabled : void 0, st);
	if (w) {
		let e = A ? /* @__PURE__ */ _("div", {
			"data-pc-ui": "",
			className: Un,
			"data-disabled": p(X),
			"data-readonly": p(Z),
			"data-skeleton": "true",
			"data-slot": "input-skeleton-shell",
			children: /* @__PURE__ */ _("div", {
				"data-pc-ui": "",
				className: S.inner,
				children: /* @__PURE__ */ v("div", {
					"data-pc-ui": "",
					"aria-hidden": "true",
					className: f(Wn, "flex flex-col gap-2 text-transparent select-none"),
					children: [
						/* @__PURE__ */ _(ue, { className: "h-3.5 w-4/5" }),
						/* @__PURE__ */ _(ue, { className: "h-3.5 w-full" }),
						/* @__PURE__ */ _(ue, { className: "h-3.5 w-3/5" })
					]
				})
			})
		}) : /* @__PURE__ */ v("div", {
			"data-pc-ui": "",
			className: Hn,
			"data-disabled": p(X),
			"data-readonly": p(Z),
			"data-skeleton": "true",
			"data-slot": "input-skeleton-shell",
			children: [
				jn && /* @__PURE__ */ _("div", {
					"data-pc-ui": "",
					className: Gn,
					children: An
				}),
				/* @__PURE__ */ _("div", {
					"data-pc-ui": "",
					className: S.inner,
					children: /* @__PURE__ */ _("div", {
						"data-pc-ui": "",
						"aria-hidden": "true",
						className: f(Vn, "text-transparent select-none"),
						children: /* @__PURE__ */ v("div", {
							"data-pc-ui": "",
							"data-slot": "input-skeleton-line",
							className: "flex w-full items-center",
							children: [/* @__PURE__ */ _("span", {
								"data-pc-ui": "",
								className: "w-0 shrink-0 overflow-hidden",
								children: "\xA0"
							}), /* @__PURE__ */ _(ue, { className: f("h-3.5 translate-y-0.5", Y ? "w-2/3" : "w-4/5") })]
						})
					})
				}),
				Y && /* @__PURE__ */ _("div", {
					"data-pc-ui": "",
					className: Kn,
					children: kn
				})
			]
		}), t = pn ? /* @__PURE__ */ v("div", {
			"data-pc-ui": "",
			className: S.label.aboveWrapper,
			children: [In, /* @__PURE__ */ _(c, { children: e })]
		}) : /* @__PURE__ */ _(c, { children: e });
		return /* @__PURE__ */ _(me, {
			messageId: Nt,
			baseClassName: S.container,
			containerClassName: se,
			dataTheme: Lt,
			styles: S.message,
			messageClassName: Ft,
			helperClassName: pe,
			errorClassName: he,
			error: k,
			helper: Mt,
			reserveSpace: fn !== !1,
			children: t
		});
	}
	let $ = {
		...I,
		...R
	};
	$["aria-describedby"] = [$["aria-describedby"], k || Mt ? Nt : void 0].filter(Boolean).join(" ") || void 0, $.ref = (e) => {
		L.current = e, Wt && Oe(Wt, e);
	}, $.onChange = G, $.onBlur = ln, J && typeof K == "string" && K.length > 0 && $["aria-label"] === void 0 && $["aria-labelledby"] === void 0 && ($["aria-label"] = K), A || (Rt ? ($.type = "text", $.inputMode ??= "numeric", $.autoComplete ??= "off", $.pattern ??= "\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}", $["aria-label"] ??= typeof K == "string" ? K : "Date time input", $["data-datetime-input"] = "true", ($.placeholder === void 0 || $.placeholder === null || $.placeholder === "") && ($.placeholder = "YYYY-MM-DDTHH:MM")) : $.type = (u === "checkbox" ? "text" : u) ?? "text", N && q && ($.placeholder === void 0 || $.placeholder === null || $.placeholder === "") && ($.placeholder = q));
	let qn = sn?.required?.value ?? ut;
	qn && ($.required = !0, $["aria-required"] = !0), j && ($["aria-invalid"] = !0), T ? (z ? $.value = T.formatDisplayValue(y(Kt)) : Gt && ($.defaultValue = T.formatDisplayValue(y(qt))), $.onChange = (e) => {
		if (!T) {
			G(e);
			return;
		}
		let t = e.currentTarget, n = t.value, r = {
			start: t.selectionStart ?? n.length,
			end: t.selectionEnd ?? n.length
		}, i = y(T.parseUserInput(n)), a = T.formatDisplayValue(i);
		if (De(t, i), G(e), t.value !== a && De(t, a), t !== (typeof document < "u" ? document.activeElement : null) || typeof t.setSelectionRange != "function") {
			if (!B) {
				let e = t.type === "checkbox" ? t.checked : t.value.length > 0;
				V(e);
			}
		} else if (Qe(t, Ze((T.restoreCaret ? T.restoreCaret(n, a, r) : void 0) ?? Ye(T, n, a, r), a.length)), !B) {
			let e = t.type === "checkbox" ? t.checked : t.value.length > 0;
			V(e);
		}
	}) : $.onChange = G, $.onFocus = (e) => {
		Ie?.(e), e.defaultPrevented || (Ht.current ? Ht.current = !1 : !A && M && !Z && !X && $t(!1));
	};
	let Jn = () => !M || !U || Z || X ? null : /* @__PURE__ */ _(ze, {
		fallback: null,
		children: /* @__PURE__ */ _(qe, {
			anchor: Vt,
			open: U.open,
			value: U.value,
			includeTime: Rt,
			timeZone: d,
			required: !!qn,
			min: typeof I.min == "string" ? I.min : void 0,
			max: typeof I.max == "string" ? I.max : void 0,
			initialFocus: U.focusPopup,
			onClose: Qt,
			finalFocus: () => {
				let e = L.current;
				return e && e !== e.ownerDocument.activeElement && (Ht.current = !0), L.current ?? !1;
			},
			onChange: (e) => {
				let t = L.current;
				if (!(t instanceof HTMLInputElement)) return;
				let n = t.getAttribute("min"), r = t.getAttribute("max"), i = e;
				i && n && i < n && (i = n), i && r && i > r && (i = r), t.value !== i && (De(t, i), t.dispatchEvent(new Event("input", { bubbles: !0 })), V(i.length > 0));
			}
		}, U.session)
	}), Yn = (e) => {
		let t = e.target;
		e.defaultPrevented || !(t instanceof Element) || t.closest("input,textarea,select,button,a[href],[role=\"button\"]") || L.current?.focus();
	}, Xn = /* @__PURE__ */ _("div", {
		"data-pc-ui": "",
		onClick: Yn,
		className: Un,
		"data-disabled": p(X),
		"data-readonly": p(Z),
		"data-slot": O ? "field-group-control" : "input-shell",
		children: /* @__PURE__ */ _("div", {
			"data-pc-ui": "",
			className: S.inner,
			children: /* @__PURE__ */ _("textarea", {
				"data-pc-ui": "",
				className: Wn,
				...$
			})
		})
	}), Zn = /* @__PURE__ */ v("div", {
		"data-pc-ui": "",
		onClick: Yn,
		className: Hn,
		"data-disabled": p(X),
		"data-readonly": p(Z),
		"data-slot": O ? "field-group-control" : "input-shell",
		ref: Ut,
		children: [
			jn && /* @__PURE__ */ _("div", {
				"data-pc-ui": "",
				className: Gn,
				children: An
			}),
			/* @__PURE__ */ v("div", {
				"data-pc-ui": "",
				className: S.inner,
				children: [/* @__PURE__ */ _("input", {
					"data-pc-ui": "",
					className: Vn,
					...$
				}), Jn()]
			}),
			Y && /* @__PURE__ */ _("div", {
				"data-pc-ui": "",
				className: Kn,
				children: kn
			})
		]
	}), Qn = pn ? /* @__PURE__ */ v("div", {
		"data-pc-ui": "",
		"data-slot": "input-label-stack",
		className: S.label.aboveWrapper,
		children: [In, /* @__PURE__ */ _(c, { children: A ? Xn : Zn })]
	}) : /* @__PURE__ */ _(c, { children: /* @__PURE__ */ _("div", {
		"data-pc-ui": "",
		onClick: Yn,
		className: A ? Un : Hn,
		"data-disabled": p(X),
		"data-readonly": p(Z),
		"data-slot": O ? "field-group-control" : "input-shell",
		ref: A ? void 0 : Ut,
		children: A ? /* @__PURE__ */ _("div", {
			"data-pc-ui": "",
			className: S.inner,
			children: /* @__PURE__ */ _("textarea", {
				"data-pc-ui": "",
				className: Wn,
				...$
			})
		}) : /* @__PURE__ */ v(Ge, { children: [
			jn && /* @__PURE__ */ _("div", {
				"data-pc-ui": "",
				className: Gn,
				children: An
			}),
			/* @__PURE__ */ v("div", {
				"data-pc-ui": "",
				className: S.inner,
				children: [/* @__PURE__ */ _("input", {
					"data-pc-ui": "",
					className: Vn,
					...$
				}), Jn()]
			}),
			Y && /* @__PURE__ */ _("div", {
				"data-pc-ui": "",
				className: Kn,
				children: kn
			})
		] })
	}) });
	return /* @__PURE__ */ _(me, {
		messageId: Nt,
		baseClassName: S.container,
		containerClassName: se,
		belowFieldContent: o,
		belowFieldContentClassName: ee,
		belowFieldContentInheritsTheme: ne,
		dataTheme: Lt,
		styles: S.message,
		messageClassName: Ft,
		helperClassName: pe,
		errorClassName: he,
		error: k,
		helper: Mt,
		reserveSpace: fn !== !1,
		children: Qn
	});
});
C.displayName = "Input", Te(C), ee(C);
export { Ke as n, C as t };
