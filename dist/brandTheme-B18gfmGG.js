/* CASHIER_CORE_CRYPTO_SELECT=0 */
import { n as e, t } from "./rolldown-runtime-BiPK9o59.js";
import { Bt as n, zt as r } from "./purchase-i0xtX9tk.js";
import { Gt as i, Jt as a, Tt as o, _t as s, cn as c, ct as l, dn as u, dt as d, fn as f, g as p, h as m, in as h, it as ee, pn as te, rn as ne, rt as re } from "./scrollable-DjWVZ4ir.js";
import { Ai as g, ki as ie, r as ae } from "./useCopyToClipboard-DPzertaA.js";
import { d as oe, f as se, l as ce, m as le, n as ue, o as de, p as fe, r as _, s as pe, t as v, u as me } from "./uiTheme-BvYnAb1f.js";
import { forwardRef as he, useCallback as ge, useEffect as _e, useMemo as et, useRef as tt, useState as nt } from "react";
import { jsx as y, jsxs as rt } from "react/jsx-runtime";
// ../ui-foundation/src/lib/SwitchTrack.tsx
var it = ie("group-has-[:focus-visible]/switch:ring-[length:var(--pc-size-input-focus-ring,3px)]", "forced-colors:group-has-[:focus-visible]/switch:outline forced-colors:group-has-[:focus-visible]/switch:outline-2", "forced-colors:group-has-[:focus-visible]/switch:outline-offset-2", "forced-colors:group-has-[:focus-visible]/switch:outline-[CanvasText]"), b = {
	focusRing: {
		disabled: "group-has-[:focus-visible]/switch:ring-[color:var(--pc-color-input-disabled-focus-ring,color-mix(in_srgb,var(--pc-color-depth-2,var(--pc-palette-divider))_16%,transparent))]",
		error: "ring-[length:var(--pc-size-input-focus-ring,3px)] ring-[color:var(--pc-color-input-invalid-focus-ring)] group-has-[:focus-visible]/switch:ring-[color:var(--pc-color-input-invalid-focus-ring)]",
		default: "group-has-[:focus-visible]/switch:ring-[color:var(--pc-color-input-focus-ring,var(--pc-color-input-focus-border,var(--pc-palette-input-focus-border,var(--pc-resolved-theme-foreground))))]"
	},
	track: {
		base: "relative inline-flex h-[var(--pc-size-toggle-track-height,var(--_pc-toggle-default-height))] w-[var(--_pc-toggle-width)] shrink-0 items-center overflow-hidden rounded-[var(--pc-radius-toggle,var(--pc-radius-full))] border-[length:var(--_pc-toggle-border-width)] [background:var(--_pc-toggle-background)] px-0 [--_pc-switch-direction:1] rtl:[--_pc-switch-direction:-1] transition-colors duration-[var(--pc-motion-duration-control,100ms)] motion-reduce:transition-none ease-[var(--pc-motion-ease-reveal)] [contain:paint]",
		frame: {
			default: "border-[color:var(--_pc-toggle-border)] group-has-[:focus-visible]/switch:border-[var(--pc-color-input-focus-border,var(--_pc-toggle-border))]",
			error: "border-[var(--pc-color-input-invalid-border,light-dark(var(--_pc-toggle-border),var(--pc-palette-input-invalid-border)))] group-has-[:focus-visible]/switch:border-[var(--pc-color-input-invalid-border,light-dark(var(--_pc-toggle-border),var(--pc-palette-input-invalid-border)))]"
		},
		disabled: "border-[color:var(--pc-color-toggle-border-disabled,color-mix(in_oklab,var(--_pc-toggle-background),var(--_pc-toggle-thumb)_38%))] [background:var(--pc-color-toggle-background-disabled,color-mix(in_oklab,var(--_pc-toggle-background),var(--pc-resolved-autofill-backing,var(--pc-resolved-theme-surface))_25%))]",
		unchecked: "hover:[background:var(--pc-color-toggle-background-hover,var(--_pc-toggle-background))]"
	},
	thumb: {
		base: "pointer-events-none inline-block h-[var(--pc-size-toggle-thumb,var(--_pc-toggle-default-thumb-height))] w-[var(--_pc-toggle-thumb-width)] rounded-[var(--pc-radius-toggle-thumb,var(--pc-radius-full))] [background:var(--_pc-toggle-thumb)] outline outline-1 -outline-offset-1 shadow-sm outline-[color:var(--pc-color-toggle-thumb-outline,transparent)] transition-[translate,background-color] duration-[var(--pc-motion-duration-control,100ms)] motion-reduce:transition-none ease-[var(--pc-motion-ease-reveal)] transform [will-change:translate,background-color]",
		checked: "translate-x-[var(--_pc-toggle-travel)]",
		unchecked: "translate-x-0"
	},
	checkedIcon: {
		base: "pointer-events-none absolute inset-y-0 start-0.5 inline-flex w-[var(--pc-size-toggle-icon,0.5rem)] items-center justify-center transition-[opacity,color] duration-[var(--pc-motion-duration-control,100ms)] motion-reduce:transition-none [&_svg]:block [&_svg]:h-[var(--pc-size-toggle-icon,0.625rem)] [&_svg]:w-[var(--pc-size-toggle-icon,0.625rem)]",
		compact: "w-[var(--pc-size-toggle-icon,0.375rem)] [&_svg]:h-[var(--pc-size-toggle-icon,0.5rem)] [&_svg]:w-[var(--pc-size-toggle-icon,0.5rem)]",
		visible: "opacity-100",
		hidden: "opacity-0",
		enabled: "text-[var(--pc-color-toggle-icon-checked,var(--_pc-toggle-thumb))]",
		disabled: "text-[var(--pc-color-foreground-muted)]"
	}
};
function at({ checked: e, disabled: t, invalid: n, compact: r, checkedIcon: i, skeleton: a, className: o, adopted: s }) {
	let c = t ? "disabled" : "default", l = b.focusRing[n ? "error" : c], u = b.track.frame[n ? "error" : "default"], d = g(b.track.base, !a && [
		u,
		it,
		l
	], !e && !t && b.track.unchecked, e ? "[--_pc-toggle-background:var(--pc-color-toggle-background-checked,var(--_pc-toggle-default-checked-fill))] [--_pc-toggle-border:var(--pc-color-toggle-border-checked,var(--pc-color-toggle-background-checked,var(--_pc-toggle-default-checked-fill)))]" : "[--_pc-toggle-background:var(--pc-color-toggle-background,var(--_pc-toggle-default-fill))] [--_pc-toggle-border:var(--_pc-toggle-default-border)]", t ? b.track.disabled : void 0, o), f = g(b.thumb.base, e ? b.thumb.checked : b.thumb.unchecked, t ? "[background:var(--pc-color-toggle-thumb-disabled,var(--_pc-toggle-thumb))]" : void 0);
	return /* @__PURE__ */ rt("span", {
		"data-pc-ui": "",
		"aria-hidden": "true",
		"data-slot": s ? "switch-track" : "toggle-track",
		"data-size": r ? "compact" : "default",
		"data-checked": e ? "" : void 0,
		className: d,
		children: [i && /* @__PURE__ */ y("span", {
			"data-pc-ui": "",
			"data-slot": "checked-icon",
			className: ie(b.checkedIcon.base, r && b.checkedIcon.compact, t ? b.checkedIcon.disabled : b.checkedIcon.enabled, e ? b.checkedIcon.visible : b.checkedIcon.hidden),
			children: i
		}), /* @__PURE__ */ y("span", {
			"data-pc-ui": "",
			"data-slot": s ? "switch-thumb" : "thumb",
			className: f,
			children: a && /* @__PURE__ */ y(re, { className: "h-full w-full rounded-[inherit] [background:var(--pc-color-depth-4,var(--pc-palette-divider))]" })
		})]
	});
}
// ../ui-foundation/src/lib/Toggle.tsx
var x = {
	container: s.container,
	input: "peer sr-only start-0 top-0",
	labelWrapper: {
		base: `group/switch relative flex flex-col ${a}`,
		disabled: "cursor-not-allowed",
		enabled: "cursor-pointer"
	},
	labelText: {
		base: ne,
		error: i,
		disabled: "text-[var(--pc-color-input-label-foreground,var(--pc-color-foreground-muted))]",
		default: "text-[var(--pc-color-input-label-foreground,var(--pc-resolved-theme-foreground))]"
	},
	message: {
		error: o.error,
		helper: o.helper
	},
	srOnly: "sr-only"
}, ot = /* @__PURE__ */ new Set([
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
]), st = (e) => e ? Object.fromEntries(Object.entries(e).filter(([e]) => !ot.has(e))) : {}, ct = he(function({ variant: e, label: t, hideLabel: n, helperText: r, belowFieldContent: i, belowFieldContentClassName: a, belowFieldContentInheritsTheme: o = !0, error: s, density: h = "default", containerClassName: ne, className: re, inputClassName: ie, labelClassName: oe, messageClassName: se, helperClassName: ce, errorClassName: le, reserveMessageSpace: ue, field: de, meta: fe, form: _, innerRef: pe, validation: v, validationMode: me = "internal", onChange: he, onBlur: it, required: b, checkedIcon: ot, skeleton: ct = !1, id: lt, name: ut, value: dt, defaultValue: S, checked: ft, defaultChecked: pt, disabled: mt, ...ht }, gt) {
	let [_t, C] = nt(), en = s ?? _t, tn = ft ?? dt, nn = pt ?? S, w = h === "compact", rn = g(w ? "[--_pc-input-message-size:12px] [--_pc-input-message-line-height:16px]" : void 0, se), { inputId: T, resolvedName: E, handleChange: D, handleBlur: O, errorContent: k, helperContent: A, mergedRef: an, sharedProps: on, resolvedValue: j } = te({
		forwardedRef: gt,
		field: de,
		meta: fe,
		form: _,
		innerRef: pe,
		id: lt,
		name: ut,
		value: tn,
		defaultValue: nn,
		explicitError: en,
		helperText: r,
		onChange: he,
		onBlur: it
	}), M = !ct && (!!k || ht["aria-invalid"] === !0 || ht["aria-invalid"] === "true"), { dataTheme: N } = ee({
		variant: e,
		hasError: M
	}), P = et(() => u(j ?? tn), [j, tn]), F = et(() => u(nn), [nn]), [sn, I] = nt(F ?? !1), L = typeof P == "boolean", R = P ?? sn, cn = ge((e) => !!e.currentTarget?.checked, []);
	_e(() => {
		if (!_?.setFieldValue || !E) return;
		let e = u(j);
		typeof e == "boolean" && e !== j && _.setFieldValue(E, e, !1);
	}, [
		_,
		E,
		j
	]);
	let ln = ge((e) => {
		C(e);
	}, [C]), { onChange: un, onBlur: dn, prepareValidationReset: fn, normalizedValidation: z } = f({
		value: R,
		required: me !== "external" && b,
		validation: me === "external" ? void 0 : v,
		validationMode: me === "external" ? "external" : "local",
		metaTouched: fe?.touched,
		submitCount: _?.submitCount,
		resolvedName: E,
		setFieldError: _?.setFieldError,
		handleChange: D,
		handleBlur: O,
		setManagedError: ln,
		getValueFromChangeEvent: cn,
		getValueFromBlurEvent: cn
	}), B = {
		...st(ht),
		...on
	}, pn = `${T}-message`;
	B["aria-describedby"] = [B["aria-describedby"], k || A ? pn : void 0].filter(Boolean).join(" ") || void 0, k && (B["aria-invalid"] = !0), delete B.value, delete B.defaultValue;
	let mn = typeof dt == "string" ? dt : "true";
	B.type = "checkbox", B.role = "switch", B.value = mn, B.disabled = mt, typeof P == "boolean" ? B.checked = P : typeof F == "boolean" && (B.defaultChecked = F), B.onBlur = dn, (z?.required?.value ?? b) && (B.required = !0, B["aria-required"] = !0);
	let { hideLabel: hn } = c(), V = t ?? E ?? "", gn = d(V), _n = n ?? hn ?? !1;
	_n && typeof V == "string" && V.length > 0 && B["aria-label"] === void 0 && B["aria-labelledby"] === void 0 && (B["aria-label"] = V);
	let er = g(x.input, ie), tr = tt(null), nr = tt(void 0), rr = ge((e) => {
		clearTimeout(nr.current);
		let t = e ? fn() : void 0;
		nr.current = setTimeout(() => {
			let n = tr.current;
			n && (I(n.checked), e && !e.defaultPrevented && t?.());
		}, 0);
	}, [fn, I]), ir = ge((e) => {
		L || I(e.currentTarget.checked), un(e), !L && e.defaultPrevented && rr();
	}, [
		L,
		I,
		rr,
		un
	]);
	_e(() => {
		let e = tr.current;
		if (!e || L) return;
		I(e.checked);
		let t = e.form, n = (e) => {
			rr(e);
		};
		return t?.addEventListener("reset", n), () => {
			clearTimeout(nr.current), t?.removeEventListener("reset", n);
		};
	}, [
		T,
		L,
		F,
		ct,
		rr
	]);
	let H = ge((e) => {
		tr.current = e, an(e);
	}, [an]);
	B.className = er, B.onChange = ir, B.ref = H, B.id = T;
	let U = mt === !0, ar = ge((e) => {
		if (U || e.button !== 0) return;
		e.preventDefault();
		let t = tr.current;
		if (t) try {
			t.focus({ preventScroll: !0 });
		} catch {
			t.focus();
		}
	}, [U]), or = !_n && (typeof V != "string" || V.length !== 0), W = k ? x.labelText.error : U ? x.labelText.disabled : x.labelText.default, G = g(x.labelText.base, W, oe), sr = et(() => ot === !0 ? /* @__PURE__ */ y(ae, { strokeWidth: 2.2 }) : ot, [ot]), cr = A !== void 0 || k !== void 0, lr = !cr && ue !== !1;
	if (ct) {
		let e = cr ? /* @__PURE__ */ y(p, {
			compact: w,
			helper: A,
			error: k,
			reserveSpace: !1
		}) : void 0;
		return /* @__PURE__ */ y(l, {
			baseClassName: x.container,
			containerClassName: ne,
			dataTheme: N,
			styles: x.message,
			messageClassName: rn,
			helperClassName: ce,
			errorClassName: le,
			helper: e,
			reserveSpace: lr,
			children: /* @__PURE__ */ rt("div", {
				"data-pc-ui": "",
				className: g(x.labelWrapper.base, w ? "gap-1" : void 0),
				"data-skeleton": "true",
				"data-slot": "toggle-skeleton-shell",
				children: [/* @__PURE__ */ y(m, {
					showLabel: or,
					labelClassName: G,
					compact: w
				}), /* @__PURE__ */ y(at, {
					skeleton: !0,
					compact: w,
					className: re
				})]
			})
		});
	}
	return /* @__PURE__ */ y(l, {
		baseClassName: x.container,
		containerClassName: ne,
		belowFieldContent: i,
		belowFieldContentClassName: a,
		belowFieldContentInheritsTheme: o,
		dataTheme: N,
		styles: x.message,
		messageClassName: rn,
		helperClassName: ce,
		errorClassName: le,
		messageId: pn,
		error: k,
		helper: A,
		reserveSpace: ue !== !1,
		children: /* @__PURE__ */ rt("label", {
			"data-pc-ui": "",
			htmlFor: T,
			onMouseDown: ar,
			className: g(x.labelWrapper.base, w ? "gap-1" : void 0, U ? x.labelWrapper.disabled : x.labelWrapper.enabled),
			children: [
				/* @__PURE__ */ y("input", {
					"data-pc-ui": "",
					...B
				}),
				or ? /* @__PURE__ */ y("span", {
					"data-pc-ui": "",
					className: G,
					title: gn,
					children: V
				}) : typeof V == "string" && V.length > 0 && /* @__PURE__ */ y("span", {
					"data-pc-ui": "",
					className: g(x.srOnly, oe),
					children: V
				}),
				/* @__PURE__ */ y(at, {
					checked: R,
					disabled: U,
					invalid: M,
					compact: w,
					checkedIcon: sr,
					className: re
				})
			]
		})
	});
});
ct.displayName = "Toggle", h(ct);
// ../ui-foundation/src/lib/cashierThemeVariables.ts
var lt = "--hf-font-family", ut = (e) => e.startsWith("--") ? e : `--${e}`, dt = (e) => typeof e == "string" && e.trim() || null, S = (e) => typeof e == "number" || typeof e == "string" && e.trim().length > 0, ft = (e) => {
	let t = e.trim(), i = r.exec(t);
	if (i) {
		let e = i[1];
		return {
			red: parseInt(e.slice(0, 2), 16),
			green: parseInt(e.slice(2, 4), 16),
			blue: parseInt(e.slice(4, 6), 16)
		};
	}
	let a = n.exec(t);
	if (!a) return null;
	let [o, s, c] = a[1].split("").map((e) => parseInt(`${e}${e}`, 16));
	return {
		red: o,
		green: s,
		blue: c
	};
}, pt = ({ red: e, green: t, blue: n }) => {
	let r = (e) => {
		let t = e / 255;
		return t <= .03928 ? t / 12.92 : ((t + .055) / 1.055) ** 2.4;
	}, i = r(e), a = r(t), o = r(n);
	return .2126 * i + .7152 * a + .0722 * o;
}, mt = (e, t) => {
	let n = Math.max(e, t), r = Math.min(e, t);
	return (n + .05) / (r + .05);
}, ht = (e) => {
	let t = ft(e);
	if (!t) return null;
	let n = pt(t);
	return mt(n, 0) >= mt(1, n) ? "#000000" : "#ffffff";
}, gt = (e, t = {}) => {
	if (!e) return {};
	let n = {}, r = Object.entries(e);
	for (let [e, i] of r) {
		let r = e.trim();
		if (r && r !== "themeTokenVersion" && (typeof i == "string" || typeof i == "number")) {
			if (r === "fontFamily") {
				let e = dt(i);
				e && (n.fontFamily = e, t.includeHostedFieldsFontFamily && (n[lt] = e));
			} else if (typeof i == "string") {
				let e = i.trim();
				if (!e) continue;
				n[ut(r)] = e;
			} else n[ut(r)] = i;
		}
	}
	return !S(n.fontFamily) && dt(n["--pc-font-family"] ?? "") && (n.fontFamily = "var(--pc-font-family)"), n;
};
function _t(e, t) {
	if (S(e["--pc-color-text"]) && !S(e["--pc-color-neutral-text"]) && (e["--pc-color-neutral-text"] = t === "reference" ? "var(--pc-resolved-theme-foreground)" : e["--pc-color-text"]), S(e["--pc-color-secondary"]) && !S(e["--pc-color-secondary-lighter"]) && (e["--pc-color-secondary-lighter"] = pe["--pc-color-secondary-lighter"]), S(e["--pc-color-secondary"]) && !S(e["--pc-color-secondary-lightest"]) && (e["--pc-color-secondary-lightest"] = pe["--pc-color-secondary-lightest"]), !S(e["--pc-color-accent-text"])) {
		let t = e["--pc-color-secondary-text"];
		if (typeof t == "string") e["--pc-color-accent-text"] = t;
		else {
			let t = e["--pc-color-accent"] ?? e["--pc-color-secondary"];
			if (typeof t == "string") {
				let n = ht(t);
				n && (e["--pc-color-accent-text"] = n);
			}
		}
	}
}
// ../../node_modules/css-tree/lib/utils/List.js
var C = null, en = class e {
	static createItem(e) {
		return {
			prev: null,
			next: null,
			data: e
		};
	}
	constructor() {
		this.head = null, this.tail = null, this.cursor = null;
	}
	createItem(t) {
		return e.createItem(t);
	}
	allocateCursor(e, t) {
		let n;
		return C === null ? n = {
			prev: e,
			next: t,
			cursor: this.cursor
		} : (n = C, C = C.cursor, n.prev = e, n.next = t, n.cursor = this.cursor), this.cursor = n, n;
	}
	releaseCursor() {
		let { cursor: e } = this;
		this.cursor = e.cursor, e.prev = null, e.next = null, e.cursor = C, C = e;
	}
	updateCursors(e, t, n, r) {
		let { cursor: i } = this;
		for (; i !== null;) i.prev === e && (i.prev = t), i.next === n && (i.next = r), i = i.cursor;
	}
	*[Symbol.iterator]() {
		for (let e = this.head; e !== null; e = e.next) yield e.data;
	}
	get size() {
		let e = 0;
		for (let t = this.head; t !== null; t = t.next) e++;
		return e;
	}
	get isEmpty() {
		return this.head === null;
	}
	get first() {
		return this.head && this.head.data;
	}
	get last() {
		return this.tail && this.tail.data;
	}
	fromArray(t) {
		let n = null;
		this.head = null;
		for (let r of t) {
			let t = e.createItem(r);
			n === null ? this.head = t : n.next = t, t.prev = n, n = t;
		}
		return this.tail = n, this;
	}
	toArray() {
		return [...this];
	}
	toJSON() {
		return [...this];
	}
	forEach(e, t = this) {
		let n = this.allocateCursor(null, this.head);
		for (; n.next !== null;) {
			let r = n.next;
			n.next = r.next, e.call(t, r.data, r, this);
		}
		this.releaseCursor();
	}
	forEachRight(e, t = this) {
		let n = this.allocateCursor(this.tail, null);
		for (; n.prev !== null;) {
			let r = n.prev;
			n.prev = r.prev, e.call(t, r.data, r, this);
		}
		this.releaseCursor();
	}
	reduce(e, t, n = this) {
		let r = this.allocateCursor(null, this.head), i = t, a;
		for (; r.next !== null;) a = r.next, r.next = a.next, i = e.call(n, i, a.data, a, this);
		return this.releaseCursor(), i;
	}
	reduceRight(e, t, n = this) {
		let r = this.allocateCursor(this.tail, null), i = t, a;
		for (; r.prev !== null;) a = r.prev, r.prev = a.prev, i = e.call(n, i, a.data, a, this);
		return this.releaseCursor(), i;
	}
	some(e, t = this) {
		for (let n = this.head; n !== null; n = n.next) if (e.call(t, n.data, n, this)) return !0;
		return !1;
	}
	map(t, n = this) {
		let r = new e();
		for (let e = this.head; e !== null; e = e.next) r.appendData(t.call(n, e.data, e, this));
		return r;
	}
	filter(t, n = this) {
		let r = new e();
		for (let e = this.head; e !== null; e = e.next) t.call(n, e.data, e, this) && r.appendData(e.data);
		return r;
	}
	nextUntil(e, t, n = this) {
		if (e === null) return;
		let r = this.allocateCursor(null, e);
		for (; r.next !== null;) {
			let e = r.next;
			if (r.next = e.next, t.call(n, e.data, e, this)) break;
		}
		this.releaseCursor();
	}
	prevUntil(e, t, n = this) {
		if (e === null) return;
		let r = this.allocateCursor(e, null);
		for (; r.prev !== null;) {
			let e = r.prev;
			if (r.prev = e.prev, t.call(n, e.data, e, this)) break;
		}
		this.releaseCursor();
	}
	clear() {
		this.head = null, this.tail = null;
	}
	copy() {
		let t = new e();
		for (let e of this) t.appendData(e);
		return t;
	}
	prepend(e) {
		return this.updateCursors(null, e, this.head, e), this.head === null ? this.tail = e : (this.head.prev = e, e.next = this.head), this.head = e, this;
	}
	prependData(t) {
		return this.prepend(e.createItem(t));
	}
	append(e) {
		return this.insert(e);
	}
	appendData(t) {
		return this.insert(e.createItem(t));
	}
	insert(e, t = null) {
		if (t !== null) {
			if (this.updateCursors(t.prev, e, t, e), t.prev === null) {
				if (this.head !== t) throw Error("before doesn't belong to list");
				this.head = e, t.prev = e, e.next = t, this.updateCursors(null, e);
			} else t.prev.next = e, e.prev = t.prev, t.prev = e, e.next = t;
		} else this.updateCursors(this.tail, e, null, e), this.tail === null ? this.head = e : (this.tail.next = e, e.prev = this.tail), this.tail = e;
		return this;
	}
	insertData(t, n) {
		return this.insert(e.createItem(t), n);
	}
	remove(e) {
		if (this.updateCursors(e, e.prev, e, e.next), e.prev !== null) e.prev.next = e.next;
		else {
			if (this.head !== e) throw Error("item doesn't belong to list");
			this.head = e.next;
		}
		if (e.next !== null) e.next.prev = e.prev;
		else {
			if (this.tail !== e) throw Error("item doesn't belong to list");
			this.tail = e.prev;
		}
		return e.prev = null, e.next = null, e;
	}
	push(t) {
		this.insert(e.createItem(t));
	}
	pop() {
		return this.tail === null ? null : this.remove(this.tail);
	}
	unshift(t) {
		this.prepend(e.createItem(t));
	}
	shift() {
		return this.head === null ? null : this.remove(this.head);
	}
	prependList(e) {
		return this.insertList(e, this.head);
	}
	appendList(e) {
		return this.insertList(e);
	}
	insertList(e, t) {
		return e.head === null || (t == null ? (this.updateCursors(this.tail, e.tail, null, e.head), this.tail === null ? this.head = e.head : (this.tail.next = e.head, e.head.prev = this.tail), this.tail = e.tail) : (this.updateCursors(t.prev, e.tail, t, e.head), t.prev === null ? this.head = e.head : (t.prev.next = e.head, e.head.prev = t.prev), t.prev = e.tail, e.tail.next = t), e.head = null, e.tail = null), this;
	}
	replace(e, t) {
		"head" in t ? this.insertList(t, e) : this.insert(t, e), this.remove(e);
	}
}, tn = 100, nn = 60, w = "    ";
function rn({ source: e, line: t, column: n, baseLine: r, baseColumn: i }, a) {
	function o(e, t) {
		return s.slice(e, t).map((t, n) => String(e + n + 1).padStart(u) + " |" + t).join("\n");
	}
	let s = ("\n".repeat(Math.max(r - 1, 0)) + " ".repeat(Math.max(i - 1, 0)) + e).split(/\r\n?|\n|\f/), c = Math.max(1, t - a) - 1, l = Math.min(t + a, s.length + 1), u = Math.max(4, String(l).length) + 1, d = 0;
	(n += 3 * (s[t - 1].substr(0, n - 1).match(/\t/g) || []).length) > tn && (d = n - nn + 3, n = 58);
	for (let e = c; e <= l; e++) e >= 0 && e < s.length && (s[e] = s[e].replace(/\t/g, w), s[e] = (d > 0 && s[e].length > d ? "…" : "") + s[e].substr(d, 98) + (s[e].length > d + tn - 1 ? "…" : ""));
	return [
		o(c, t),
		Array(n + u + 2).join("-") + "^",
		o(t, l)
	].filter(Boolean).join("\n").replace(/^(\s+\d+\s+\|\n)+/, "").replace(/\n(\s+\d+\s+\|)+$/, "");
}
function T(e, t, n, r, i, a = 1, o = 1) {
	return Object.assign(function(e, t) {
		let n = Object.create(SyntaxError.prototype), r = /* @__PURE__ */ Error();
		return Object.assign(n, {
			name: e,
			message: t,
			get stack() {
				return (r.stack || "").replace(/^(.+\n){1,3}/, `${e}: ${t}
`);
			}
		});
	}("SyntaxError", e), {
		source: t,
		offset: n,
		line: r,
		column: i,
		sourceFragment(e) {
			return rn({
				source: t,
				line: r,
				column: i,
				baseLine: a,
				baseColumn: o
			}, isNaN(e) ? 0 : e);
		},
		get formattedMessage() {
			return `Parse error: ${e}
` + rn({
				source: t,
				line: r,
				column: i,
				baseLine: a,
				baseColumn: o
			}, 2);
		}
	});
}
// ../../node_modules/css-tree/lib/tokenizer/char-code-definitions.js
var E = 0;
function D(e) {
	return e >= 48 && e <= 57;
}
function O(e) {
	return D(e) || e >= 65 && e <= 70 || e >= 97 && e <= 102;
}
function k(e) {
	return e >= 65 && e <= 90;
}
function A(e) {
	return k(e) || e >= 97 && e <= 122 || e >= 128 || e === 95;
}
function an(e) {
	return A(e) || D(e) || e === 45;
}
function on(e) {
	return e >= 0 && e <= 8 || e === 11 || e >= 14 && e <= 31 || e === 127;
}
function j(e) {
	return e === 10 || e === 13 || e === 12;
}
function M(e) {
	return j(e) || e === 32 || e === 9;
}
function N(e, t) {
	return !(e !== 92 || j(t) || t === E);
}
function P(e, t, n) {
	return e === 45 ? A(t) || t === 45 || N(t, n) : A(e) ? !0 : e === 92 && N(e, t);
}
function F(e, t, n) {
	return e === 43 || e === 45 ? D(t) ? 2 : t === 46 && D(n) ? 3 : 0 : e === 46 ? D(t) ? 2 : 0 : +!!D(e);
}
function sn(e) {
	return +(e === 65279 || e === 65534);
}
var I = Array(128);
for (let e = 0; e < I.length; e++) I[e] = M(e) && 130 || D(e) && 131 || A(e) && 132 || on(e) && 133 || e || 128;
function L(e) {
	return e < 128 ? I[e] : 132;
}
// ../../node_modules/css-tree/lib/tokenizer/utils.js
function R(e, t) {
	return t < e.length ? e.charCodeAt(t) : 0;
}
function cn(e, t, n) {
	return n === 13 && R(e, t + 1) === 10 ? 2 : 1;
}
function ln(e, t, n) {
	let r = e.charCodeAt(t);
	return k(r) && (r |= 32), r === n;
}
function un(e, t, n, r) {
	if (n - t !== r.length || t < 0 || n > e.length) return !1;
	for (let i = t; i < n; i++) {
		let n = r.charCodeAt(i - t), a = e.charCodeAt(i);
		if (k(a) && (a |= 32), a !== n) return !1;
	}
	return !0;
}
function dn(e, t) {
	for (; t < e.length && M(e.charCodeAt(t)); t++);
	return t;
}
function fn(e, t) {
	for (; t < e.length && D(e.charCodeAt(t)); t++);
	return t;
}
function z(e, t) {
	if (t += 2, O(R(e, t - 1))) {
		for (let n = Math.min(e.length, t + 5); t < n && O(R(e, t)); t++);
		let n = R(e, t);
		M(n) && (t += cn(e, t, n));
	}
	return t;
}
function B(e, t) {
	for (; t < e.length; t++) {
		let n = e.charCodeAt(t);
		if (!an(n)) {
			if (N(n, R(e, t + 1))) t = z(e, t) - 1;
			else break;
		}
	}
	return t;
}
function pn(e, t) {
	let n = e.charCodeAt(t);
	if ((n === 43 || n === 45) && (n = e.charCodeAt(t += 1)), D(n) && (t = fn(e, t + 1), n = e.charCodeAt(t)), n === 46 && D(e.charCodeAt(t + 1)) && (t += 2, t = fn(e, t)), ln(e, t, 101)) {
		let r = 0;
		((n = e.charCodeAt(t + 1)) === 45 || n === 43) && (r = 1, n = e.charCodeAt(t + 2)), D(n) && (t = fn(e, t + 1 + r + 1));
	}
	return t;
}
function mn(e, t) {
	for (; t < e.length; t++) {
		let n = e.charCodeAt(t);
		if (n === 41) {
			t++;
			break;
		}
		N(n, R(e, t + 1)) && (t = z(e, t));
	}
	return t;
}
function hn(e) {
	if (e.length === 1 && !O(e.charCodeAt(0))) return e[0];
	let t = parseInt(e, 16);
	return (t === 0 || t >= 55296 && t <= 57343 || t > 1114111) && (t = 65533), String.fromCodePoint(t);
}
// ../../node_modules/css-tree/lib/tokenizer/names.js
var V = /* @__PURE__ */ "EOF-token.ident-token.function-token.at-keyword-token.hash-token.string-token.bad-string-token.url-token.bad-url-token.delim-token.number-token.percentage-token.dimension-token.whitespace-token.CDO-token.CDC-token.colon-token.semicolon-token.comma-token.[-token.]-token.(-token.)-token.{-token.}-token.comment-token".split("."), gn = 16384;
function _n(e = null, t) {
	return e === null || e.length < t ? new Uint32Array(Math.max(t + 1024, gn)) : e;
}
// ../../node_modules/css-tree/lib/tokenizer/OffsetToLocation.js
var er = 10, tr = 12, nr = 13;
function rr(e) {
	let t = e.source, n = t.length, r = t.length > 0 ? sn(t.charCodeAt(0)) : 0, i = _n(e.lines, n), a = _n(e.columns, n), o = e.startLine, s = e.startColumn;
	for (let e = r; e < n; e++) {
		let r = t.charCodeAt(e);
		i[e] = o, a[e] = s++, (r === er || r === nr || r === tr) && (r === nr && e + 1 < n && t.charCodeAt(e + 1) === er && (e++, i[e] = o, a[e] = s), o++, s = 1);
	}
	i[n] = o, a[n] = s, e.lines = i, e.columns = a, e.computed = !0;
}
var ir = class {
	constructor(e, t, n, r) {
		this.setSource(e, t, n, r), this.lines = null, this.columns = null;
	}
	setSource(e = "", t = 0, n = 1, r = 1) {
		this.source = e, this.startOffset = t, this.startLine = n, this.startColumn = r, this.computed = !1;
	}
	getLocation(e, t) {
		return this.computed || rr(this), {
			source: t,
			offset: this.startOffset + e,
			line: this.lines[e],
			column: this.columns[e]
		};
	}
	getLocationRange(e, t, n) {
		return this.computed || rr(this), {
			source: n,
			start: {
				offset: this.startOffset + e,
				line: this.lines[e],
				column: this.columns[e]
			},
			end: {
				offset: this.startOffset + t,
				line: this.lines[t],
				column: this.columns[t]
			}
		};
	}
}, H = 0xffffff, U = 24, ar = 1, or = 2, W = /* @__PURE__ */ new Uint8Array(32);
W[2] = 22, W[21] = 22, W[19] = 20, W[23] = 24;
var G = /* @__PURE__ */ new Uint8Array(32);
G[2] = ar, G[21] = ar, G[19] = ar, G[23] = ar, G[22] = or, G[20] = or, G[24] = or;
function sr(e, t, n) {
	return e < t ? t : e > n ? n : e;
}
var cr = class {
	constructor(e, t) {
		this.setSource(e, t);
	}
	reset() {
		this.eof = !1, this.tokenIndex = -1, this.tokenType = 0, this.tokenStart = this.firstCharOffset, this.tokenEnd = this.firstCharOffset;
	}
	setSource(e = "", t = () => {}) {
		e = String(e || "");
		let n = e.length, r = _n(this.offsetAndType, e.length + 1), i = _n(this.balance, e.length + 1), a = 0, o = -1, s = 0, c = e.length;
		this.offsetAndType = null, this.balance = null, i.fill(0), t(e, (e, t, n) => {
			let l = a++;
			if (r[l] = e << U | n, o === -1 && (o = t), i[l] = c, e === s) {
				let e = i[c];
				i[c] = l, c = e, s = W[r[e] >> U];
			} else this.isBlockOpenerTokenType(e) && (c = l, s = W[e]);
		}), r[a] = 0 << U | n, i[a] = a;
		for (let e = 0; e < a; e++) {
			let t = i[e];
			if (t <= e) {
				let n = i[t];
				n !== e && (i[e] = n);
			} else t > a && (i[e] = a);
		}
		this.source = e, this.firstCharOffset = o === -1 ? 0 : o, this.tokenCount = a, this.offsetAndType = r, this.balance = i, this.reset(), this.next();
	}
	lookupType(e) {
		return (e += this.tokenIndex) < this.tokenCount ? this.offsetAndType[e] >> U : 0;
	}
	lookupTypeNonSC(e) {
		for (let t = this.tokenIndex; t < this.tokenCount; t++) {
			let n = this.offsetAndType[t] >> U;
			if (n !== 13 && n !== 25 && e-- === 0) return n;
		}
		return 0;
	}
	lookupOffset(e) {
		return (e += this.tokenIndex) < this.tokenCount ? this.offsetAndType[e - 1] & H : this.source.length;
	}
	lookupOffsetNonSC(e) {
		for (let t = this.tokenIndex; t < this.tokenCount; t++) {
			let n = this.offsetAndType[t] >> U;
			if (n !== 13 && n !== 25 && e-- === 0) return t - this.tokenIndex;
		}
		return 0;
	}
	lookupValue(e, t) {
		return (e += this.tokenIndex) < this.tokenCount && un(this.source, this.offsetAndType[e - 1] & H, this.offsetAndType[e] & H, t);
	}
	getTokenStart(e) {
		return e === this.tokenIndex ? this.tokenStart : e > 0 ? e < this.tokenCount ? this.offsetAndType[e - 1] & H : this.offsetAndType[this.tokenCount] & H : this.firstCharOffset;
	}
	getTokenEnd(e) {
		return e === this.tokenIndex ? this.tokenEnd : this.offsetAndType[sr(e, 0, this.tokenCount)] & H;
	}
	getTokenType(e) {
		return e === this.tokenIndex ? this.tokenType : this.offsetAndType[sr(e, 0, this.tokenCount)] >> U;
	}
	substrToCursor(e) {
		return this.source.substring(e, this.tokenStart);
	}
	isBlockOpenerTokenType(e) {
		return G[e] === ar;
	}
	isBlockCloserTokenType(e) {
		return G[e] === or;
	}
	getBlockTokenPairIndex(e) {
		let t = this.getTokenType(e);
		if (G[t] === 1) {
			let n = this.balance[e], r = this.getTokenType(n);
			return W[t] === r ? n : -1;
		}
		if (G[t] === 2) {
			let n = this.balance[e];
			return W[this.getTokenType(n)] === t ? n : -1;
		}
		return -1;
	}
	isBalanceEdge(e) {
		return this.balance[this.tokenIndex] < e;
	}
	isDelim(e, t) {
		return t ? this.lookupType(t) === 9 && this.source.charCodeAt(this.lookupOffset(t)) === e : this.tokenType === 9 && this.source.charCodeAt(this.tokenStart) === e;
	}
	skip(e) {
		let t = this.tokenIndex + e;
		t < this.tokenCount ? (this.tokenIndex = t, this.tokenStart = this.offsetAndType[t - 1] & H, t = this.offsetAndType[t], this.tokenType = t >> U, this.tokenEnd = t & H) : (this.tokenIndex = this.tokenCount, this.next());
	}
	next() {
		let e = this.tokenIndex + 1;
		e < this.tokenCount ? (this.tokenIndex = e, this.tokenStart = this.tokenEnd, e = this.offsetAndType[e], this.tokenType = e >> U, this.tokenEnd = e & H) : (this.eof = !0, this.tokenIndex = this.tokenCount, this.tokenType = 0, this.tokenStart = this.tokenEnd = this.source.length);
	}
	skipSC() {
		for (; this.tokenType === 13 || this.tokenType === 25;) this.next();
	}
	skipUntilBalanced(e, t) {
		let n = e, r = 0, i = 0;
		e: for (; n < this.tokenCount && !((r = this.balance[n]) < e); n++) switch (i = n > 0 ? this.offsetAndType[n - 1] & H : this.firstCharOffset, t(this.source.charCodeAt(i))) {
			case 1: break e;
			case 2:
				n++;
				break e;
			default: this.isBlockOpenerTokenType(this.offsetAndType[n] >> U) && (n = r);
		}
		this.skip(n - this.tokenIndex);
	}
	forEachToken(e) {
		for (let t = 0, n = this.firstCharOffset; t < this.tokenCount; t++) {
			let r = n, i = this.offsetAndType[t], a = i & H, o = i >> U;
			n = a, e(o, r, a, t);
		}
	}
	dump() {
		let e = Array(this.tokenCount);
		return this.forEachToken((t, n, r, i) => {
			e[i] = {
				idx: i,
				type: V[t],
				chunk: this.source.substring(n, r),
				balance: this.balance[i]
			};
		}), e;
	}
};
// ../../node_modules/css-tree/lib/tokenizer/index.js
function lr(e, t) {
	function n(t) {
		return t < s ? e.charCodeAt(t) : 0;
	}
	function r() {
		l = pn(e, l), P(n(l), n(l + 1), n(l + 2)) ? (u = 12, l = B(e, l)) : n(l) === 37 ? (u = 11, l++) : u = 10;
	}
	function i() {
		let t = l;
		if (l = B(e, l), un(e, t, l, "url") && n(l) === 40) {
			if (l = dn(e, l + 1), n(l) === 34 || n(l) === 39) {
				u = 2, l = t + 4;
				return;
			}
			o();
		} else n(l) === 40 ? (u = 2, l++) : u = 1;
	}
	function a(t) {
		for (t ||= n(l++), u = 5; l < e.length; l++) {
			let r = e.charCodeAt(l);
			switch (L(r)) {
				case t:
					l++;
					return;
				case 130:
					if (j(r)) {
						l += cn(e, l, r), u = 6;
						return;
					}
					break;
				case 92:
					if (l === e.length - 1) break;
					let i = n(l + 1);
					j(i) ? l += cn(e, l + 1, i) : N(r, i) && (l = z(e, l) - 1);
			}
		}
	}
	function o() {
		for (u = 7, l = dn(e, l); l < e.length; l++) {
			let t = e.charCodeAt(l);
			switch (L(t)) {
				case 41:
					l++;
					return;
				case 130:
					if (l = dn(e, l), n(l) === 41 || l >= e.length) {
						l < e.length && l++;
						return;
					}
					l = mn(e, l), u = 8;
					return;
				case 34:
				case 39:
				case 40:
				case 133:
					l = mn(e, l), u = 8;
					return;
				case 92:
					if (N(t, n(l + 1))) {
						l = z(e, l) - 1;
						break;
					}
					l = mn(e, l), u = 8;
					return;
			}
		}
	}
	e = String(e || "");
	let s = e.length, c = sn(n(0)), l = c, u;
	for (; l < s;) {
		let o = e.charCodeAt(l);
		switch (L(o)) {
			case 130:
				u = 13, l = dn(e, l + 1);
				break;
			case 34:
				a();
				break;
			case 35:
				an(n(l + 1)) || N(n(l + 1), n(l + 2)) ? (u = 4, l = B(e, l + 1)) : (u = 9, l++);
				break;
			case 39:
				a();
				break;
			case 40:
				u = 21, l++;
				break;
			case 41:
				u = 22, l++;
				break;
			case 43:
				F(o, n(l + 1), n(l + 2)) ? r() : (u = 9, l++);
				break;
			case 44:
				u = 18, l++;
				break;
			case 45:
				F(o, n(l + 1), n(l + 2)) ? r() : n(l + 1) === 45 && n(l + 2) === 62 ? (u = 15, l += 3) : P(o, n(l + 1), n(l + 2)) ? i() : (u = 9, l++);
				break;
			case 46:
				F(o, n(l + 1), n(l + 2)) ? r() : (u = 9, l++);
				break;
			case 47:
				n(l + 1) === 42 ? (u = 25, l = e.indexOf("*/", l + 2), l = l === -1 ? e.length : l + 2) : (u = 9, l++);
				break;
			case 58:
				u = 16, l++;
				break;
			case 59:
				u = 17, l++;
				break;
			case 60:
				n(l + 1) === 33 && n(l + 2) === 45 && n(l + 3) === 45 ? (u = 14, l += 4) : (u = 9, l++);
				break;
			case 64:
				P(n(l + 1), n(l + 2), n(l + 3)) ? (u = 3, l = B(e, l + 1)) : (u = 9, l++);
				break;
			case 91:
				u = 19, l++;
				break;
			case 92:
				N(o, n(l + 1)) ? i() : (u = 9, l++);
				break;
			case 93:
				u = 20, l++;
				break;
			case 123:
				u = 23, l++;
				break;
			case 125:
				u = 24, l++;
				break;
			case 131:
				r();
				break;
			case 132:
				i();
				break;
			default: u = 9, l++;
		}
		t(u, c, c = l);
	}
}
// ../../node_modules/css-tree/lib/parser/sequence.js
function ur(e) {
	let t = this.createList(), n = !1, r = { recognizer: e };
	for (; !this.eof;) {
		switch (this.tokenType) {
			case 25:
				this.next();
				continue;
			case 13:
				n = !0, this.next();
				continue;
		}
		let i = e.getNode.call(this, r);
		if (i === void 0) break;
		n &&= (e.onWhiteSpace && e.onWhiteSpace.call(this, i, t, r), !1), t.push(i);
	}
	return n && e.onWhiteSpace && e.onWhiteSpace.call(this, null, t, r), t;
}
// ../../node_modules/css-tree/lib/parser/create.js
var dr = () => {}, fr = 33, pr = 35, mr = 59, hr = 123, gr = 0, _r = {
	createList() {
		return [];
	},
	createSingleNodeList(e) {
		return [e];
	},
	getFirstListNode(e) {
		return e && e[0] || null;
	},
	getLastListNode(e) {
		return e && e.length > 0 ? e[e.length - 1] : null;
	}
}, ei = {
	createList() {
		return new en();
	},
	createSingleNodeList(e) {
		return new en().appendData(e);
	},
	getFirstListNode(e) {
		return e && e.first;
	},
	getLastListNode(e) {
		return e && e.last;
	}
};
function ti(e) {
	return function() {
		return this[e]();
	};
}
function ni(e) {
	let t = Object.create(null);
	for (let n of Object.keys(e)) {
		let r = e[n], i = r.parse || r;
		i && (t[n] = i);
	}
	return t;
}
function ri(e) {
	let t = {
		context: Object.create(null),
		features: Object.assign(Object.create(null), e.features),
		scope: Object.assign(Object.create(null), e.scope),
		atrule: ni(e.atrule),
		pseudo: ni(e.pseudo),
		node: ni(e.node)
	};
	for (let [n, r] of Object.entries(e.parseContext)) switch (typeof r) {
		case "function":
			t.context[n] = r;
			break;
		case "string": t.context[n] = ti(r);
	}
	return {
		config: t,
		...t,
		...t.node
	};
}
// ../../node_modules/css-tree/lib/syntax/scope/default.js
var ii = 35, ai = 42, oi = 43, si = 45, ci = 47, li = 117;
function ui(e) {
	switch (this.tokenType) {
		case 4: return this.Hash();
		case 18: return this.Operator();
		case 21: return this.Parentheses(this.readSequence, e.recognizer);
		case 19: return this.Brackets(this.readSequence, e.recognizer);
		case 5: return this.String();
		case 12: return this.Dimension();
		case 11: return this.Percentage();
		case 10: return this.Number();
		case 2: return this.cmpStr(this.tokenStart, this.tokenEnd, "url(") ? this.Url() : this.Function(this.readSequence, e.recognizer);
		case 7: return this.Url();
		case 1: return this.cmpChar(this.tokenStart, li) && this.cmpChar(this.tokenStart + 1, oi) ? this.UnicodeRange() : this.Identifier();
		case 9: {
			let e = this.charCodeAt(this.tokenStart);
			if (e === ci || e === ai || e === oi || e === si) return this.Operator();
			e === ii && this.error("Hex or identifier is expected", this.tokenStart + 1);
		}
	}
}
// ../../node_modules/css-tree/lib/syntax/scope/atrulePrelude.js
var di = { getNode: ui }, fi = 35, pi = 38, mi = 42, hi = 43, gi = 47, _i = 46, ea = 62, ta = 124, na = 126, ra = {
	onWhiteSpace: function(e, t) {
		t.last !== null && t.last.type !== "Combinator" && e !== null && e.type !== "Combinator" && t.push({
			type: "Combinator",
			loc: null,
			name: " "
		});
	},
	getNode: function() {
		switch (this.tokenType) {
			case 19: return this.AttributeSelector();
			case 4: return this.IdSelector();
			case 16: return this.lookupType(1) === 16 ? this.PseudoElementSelector() : this.PseudoClassSelector();
			case 1: return this.TypeSelector();
			case 10:
			case 11: return this.Percentage();
			case 12:
				this.charCodeAt(this.tokenStart) === _i && this.error("Identifier is expected", this.tokenStart + 1);
				break;
			case 9: switch (this.charCodeAt(this.tokenStart)) {
				case hi:
				case ea:
				case na:
				case gi: return this.Combinator();
				case _i: return this.ClassSelector();
				case mi:
				case ta: return this.TypeSelector();
				case fi: return this.IdSelector();
				case pi: return this.NestingSelector();
			}
		}
	}
};
// ../../node_modules/css-tree/lib/syntax/scope/value.js
function ia(e) {
	return e !== null && e.type === "Operator" && (e.value[e.value.length - 1] === "-" || e.value[e.value.length - 1] === "+");
}
var aa = {
	getNode: ui,
	onWhiteSpace(e, t) {
		ia(e) && (e.value = " " + e.value), ia(t.last) && (t.last.value += " ");
	},
	expression: 
	// ../../node_modules/css-tree/lib/syntax/function/expression.js
	function() {
		return this.createSingleNodeList(this.Raw(null, !1));
	},
	var: 
	// ../../node_modules/css-tree/lib/syntax/function/var.js
	function() {
		let e = this.createList();
		if (this.skipSC(), e.push(this.Identifier()), this.skipSC(), this.tokenType === 18) {
			e.push(this.Operator());
			let t = this.tokenIndex, n = this.parseCustomProperty ? this.Value(null) : this.Raw(this.consumeUntilExclamationMarkOrSemicolon, !1);
			if (n.type === "Value" && n.children.isEmpty) {
				for (let e = t - this.tokenIndex; e <= 0; e++) if (this.lookupType(e) === 13) {
					n.children.appendData({
						type: "WhiteSpace",
						loc: null,
						value: " "
					});
					break;
				}
			}
			e.push(n);
		}
		return e;
	}
}, oa = /* @__PURE__ */ e({
	AtrulePrelude: () => di,
	Selector: () => ra,
	Value: () => aa
}), sa = /* @__PURE__ */ new Set([
	"none",
	"and",
	"not",
	"or"
]), ca = { parse: {
	prelude() {
		let e = this.createList();
		if (this.tokenType === 1) {
			let t = this.substring(this.tokenStart, this.tokenEnd);
			sa.has(t.toLowerCase()) || e.push(this.Identifier());
		}
		return e.push(this.Condition("container")), e;
	},
	block(e = !1) {
		return this.Block(e);
	}
} }, la = { parse: {
	prelude: null,
	block() {
		return this.Block(!0);
	}
} };
// ../../node_modules/css-tree/lib/syntax/atrule/import.js
function ua(e, t) {
	return this.parseWithFallback(() => {
		try {
			return e.call(this);
		} finally {
			this.skipSC(), this.lookupNonWSType(0) !== 22 && this.error();
		}
	}, t || (() => this.Raw(null, !0)));
}
var da = {
	layer() {
		this.skipSC();
		let e = this.createList(), t = ua.call(this, this.Layer);
		return (t.type !== "Raw" || t.value !== "") && e.push(t), e;
	},
	supports() {
		this.skipSC();
		let e = this.createList(), t = ua.call(this, this.Declaration, () => ua.call(this, () => this.Condition("supports")));
		return (t.type !== "Raw" || t.value !== "") && e.push(t), e;
	}
}, fa = {
	container: ca,
	"font-face": la,
	import: { parse: {
		prelude() {
			let e = this.createList();
			switch (this.tokenType) {
				case 5:
					e.push(this.String());
					break;
				case 7:
				case 2:
					e.push(this.Url());
					break;
				default: this.error("String or url() is expected");
			}
			return this.skipSC(), this.tokenType === 1 && this.cmpStr(this.tokenStart, this.tokenEnd, "layer") ? e.push(this.Identifier()) : this.tokenType === 2 && this.cmpStr(this.tokenStart, this.tokenEnd, "layer(") && e.push(this.Function(null, da)), this.skipSC(), this.tokenType === 2 && this.cmpStr(this.tokenStart, this.tokenEnd, "supports(") && e.push(this.Function(null, da)), (this.lookupNonWSType(0) === 1 || this.lookupNonWSType(0) === 21) && e.push(this.MediaQueryList()), e;
		},
		block: null
	} },
	layer: { parse: {
		prelude() {
			return this.createSingleNodeList(this.LayerList());
		},
		block() {
			return this.Block(!1);
		}
	} },
	media: { parse: {
		prelude() {
			return this.createSingleNodeList(this.MediaQueryList());
		},
		block(e = !1) {
			return this.Block(e);
		}
	} },
	nest: { parse: {
		prelude() {
			return this.createSingleNodeList(this.SelectorList());
		},
		block() {
			return this.Block(!0);
		}
	} },
	page: { parse: {
		prelude() {
			return this.createSingleNodeList(this.SelectorList());
		},
		block() {
			return this.Block(!0);
		}
	} },
	scope: { parse: {
		prelude() {
			return this.createSingleNodeList(this.Scope());
		},
		block(e = !1) {
			return this.Block(e);
		}
	} },
	"starting-style": { parse: {
		prelude: null,
		block(e = !1) {
			return this.Block(e);
		}
	} },
	supports: { parse: {
		prelude() {
			return this.createSingleNodeList(this.Condition("supports"));
		},
		block(e = !1) {
			return this.Block(e);
		}
	} }
}, K = { parse() {
	return this.createSingleNodeList(this.SelectorList());
} }, pa = { parse() {
	return this.createSingleNodeList(this.Selector());
} }, ma = { parse() {
	return this.createSingleNodeList(this.Identifier());
} }, ha = { parse: 
// ../../node_modules/css-tree/lib/syntax/pseudo/lang.js
function() {
	let e = this.createList();
	this.skipSC();
	e: for (; !this.eof;) {
		switch (this.tokenType) {
			case 1:
				e.push(this.Identifier());
				break;
			case 5:
				e.push(this.String());
				break;
			case 18:
				e.push(this.Operator());
				break;
			case 22: break e;
			default: this.error("Identifier, string or comma is expected");
		}
		this.skipSC();
	}
	return e;
} }, ga = { parse() {
	return this.createSingleNodeList(this.Nth());
} }, _a = {
	dir: ma,
	has: K,
	lang: ha,
	matches: K,
	is: K,
	"-moz-any": K,
	"-webkit-any": K,
	where: K,
	not: K,
	"nth-child": ga,
	"nth-last-child": ga,
	"nth-last-of-type": ga,
	"nth-of-type": ga,
	slotted: pa,
	host: pa,
	"host-context": pa
}, eo = /* @__PURE__ */ e({
	generate: () => lo,
	name: () => oo,
	parse: () => co,
	structure: () => so
}), q = 43, J = 45, to = 110, Y = !0, no = !1;
function ro(e, t) {
	let n = this.tokenStart + e, r = this.charCodeAt(n);
	for ((r === q || r === J) && (t && this.error("Number sign is not allowed"), n++); n < this.tokenEnd; n++) D(this.charCodeAt(n)) || this.error("Integer is expected", n);
}
function io(e) {
	return ro.call(this, 0, e);
}
function X(e, t) {
	if (!this.cmpChar(this.tokenStart + e, t)) {
		let n = "";
		switch (t) {
			case to:
				n = "N is expected";
				break;
			case J: n = "HyphenMinus is expected";
		}
		this.error(n, this.tokenStart + e);
	}
}
function ao() {
	let e = 0, t = 0, n = this.tokenType;
	for (; n === 13 || n === 25;) n = this.lookupType(++e);
	if (n !== 10) {
		if (this.isDelim(q, e) || this.isDelim(J, e)) {
			t = this.isDelim(q, e) ? q : J;
			do
				n = this.lookupType(++e);
			while (n === 13 || n === 25);
			n !== 10 && (this.skip(e), io.call(this, Y));
		} else return null;
	}
	return e > 0 && this.skip(e), t === 0 && (n = this.charCodeAt(this.tokenStart)) !== q && n !== J && this.error("Number sign is expected"), io.call(this, t !== 0), t === J ? "-" + this.consume(10) : this.consume(10);
}
var oo = "AnPlusB", so = {
	a: [String, null],
	b: [String, null]
};
function co() {
	let e = this.tokenStart, t = null, n = null;
	if (this.tokenType === 10) io.call(this, no), n = this.consume(10);
	else if (this.tokenType === 1 && this.cmpChar(this.tokenStart, J)) switch (t = "-1", X.call(this, 1, to), this.tokenEnd - this.tokenStart) {
		case 2:
			this.next(), n = ao.call(this);
			break;
		case 3:
			X.call(this, 2, J), this.next(), this.skipSC(), io.call(this, Y), n = "-" + this.consume(10);
			break;
		default: X.call(this, 2, J), ro.call(this, 3, Y), this.next(), n = this.substrToCursor(e + 2);
	}
	else if (this.tokenType === 1 || this.isDelim(q) && this.lookupType(1) === 1) {
		let r = 0;
		switch (t = "1", this.isDelim(q) && (r = 1, this.next()), X.call(this, 0, to), this.tokenEnd - this.tokenStart) {
			case 1:
				this.next(), n = ao.call(this);
				break;
			case 2:
				X.call(this, 1, J), this.next(), this.skipSC(), io.call(this, Y), n = "-" + this.consume(10);
				break;
			default: X.call(this, 1, J), ro.call(this, 2, Y), this.next(), n = this.substrToCursor(e + r + 1);
		}
	} else if (this.tokenType === 12) {
		let r = this.charCodeAt(this.tokenStart), i = r === q || r === J, a = this.tokenStart + i;
		for (; a < this.tokenEnd && D(this.charCodeAt(a)); a++);
		a === this.tokenStart + i && this.error("Integer is expected", this.tokenStart + i), X.call(this, a - this.tokenStart, to), t = this.substring(e, a), a + 1 === this.tokenEnd ? (this.next(), n = ao.call(this)) : (X.call(this, a - this.tokenStart + 1, J), a + 2 === this.tokenEnd ? (this.next(), this.skipSC(), io.call(this, Y), n = "-" + this.consume(10)) : (ro.call(this, a - this.tokenStart + 2, Y), this.next(), n = this.substrToCursor(a + 1)));
	} else this.error();
	return t !== null && t.charCodeAt(0) === q && (t = t.substr(1)), n !== null && n.charCodeAt(0) === q && (n = n.substr(1)), {
		type: "AnPlusB",
		loc: this.getLocation(e, this.tokenStart),
		a: t,
		b: n
	};
}
function lo(e) {
	if (e.a) {
		let t = e.a === "+1" && "n" || e.a === "1" && "n" || e.a === "-1" && "-n" || e.a + "n";
		if (e.b) {
			let n = e.b[0] === "-" || e.b[0] === "+" ? e.b : "+" + e.b;
			this.tokenize(t + n);
		} else this.tokenize(t);
	} else this.tokenize(e.b);
}
// ../../node_modules/css-tree/lib/syntax/node/Atrule.js
var uo = /* @__PURE__ */ e({
	generate: () => es,
	name: () => mo,
	parse: () => _o,
	structure: () => go,
	walkContext: () => ho
});
function fo() {
	return this.Raw(this.consumeUntilLeftCurlyBracketOrSemicolon, !0);
}
function po() {
	for (let e = 1, t; t = this.lookupType(e); e++) {
		if (t === 24) return !0;
		if (t === 23 || t === 3) return !1;
	}
	return !1;
}
var mo = "Atrule", ho = "atrule", go = {
	name: String,
	prelude: [
		"AtrulePrelude",
		"Raw",
		null
	],
	block: ["Block", null]
};
function _o(e = !1) {
	let t = this.tokenStart, n, r, i = null, a = null;
	switch (this.eat(3), n = this.substrToCursor(t + 1), r = n.toLowerCase(), this.skipSC(), this.eof === !1 && this.tokenType !== 23 && this.tokenType !== 17 && (i = this.parseAtrulePrelude ? this.parseWithFallback(this.AtrulePrelude.bind(this, n, e), fo) : fo.call(this, this.tokenIndex), this.skipSC()), this.tokenType) {
		case 17:
			this.next();
			break;
		case 23: a = hasOwnProperty.call(this.atrule, r) && typeof this.atrule[r].block == "function" ? this.atrule[r].block.call(this, e) : this.Block(po.call(this));
	}
	return {
		type: "Atrule",
		loc: this.getLocation(t, this.tokenStart),
		name: n,
		prelude: i,
		block: a
	};
}
function es(e) {
	this.token(3, "@" + e.name), e.prelude !== null && this.node(e.prelude), e.block ? this.node(e.block) : this.token(17, ";");
}
// ../../node_modules/css-tree/lib/syntax/node/AtrulePrelude.js
var ts = /* @__PURE__ */ e({
	generate: () => os,
	name: () => ns,
	parse: () => as,
	structure: () => is,
	walkContext: () => rs
}), ns = "AtrulePrelude", rs = "atrulePrelude", is = { children: [[]] };
function as(e) {
	let t = null;
	return e !== null && (e = e.toLowerCase()), this.skipSC(), t = hasOwnProperty.call(this.atrule, e) && typeof this.atrule[e].prelude == "function" ? this.atrule[e].prelude.call(this) : this.readSequence(this.scope.AtrulePrelude), this.skipSC(), this.eof !== !0 && this.tokenType !== 23 && this.tokenType !== 17 && this.error("Semicolon or block is expected"), {
		type: "AtrulePrelude",
		loc: this.getLocationFromList(t),
		children: t
	};
}
function os(e) {
	this.children(e);
}
// ../../node_modules/css-tree/lib/syntax/node/AttributeSelector.js
var ss = /* @__PURE__ */ e({
	generate: () => tc,
	name: () => gs,
	parse: () => ec,
	structure: () => _s
}), cs = 36, ls = 42, us = 61, ds = 94, fs = 124, ps = 126;
function ms() {
	this.eof && this.error("Unexpected end of input");
	let e = this.tokenStart, t = !1;
	return this.isDelim(ls) ? (t = !0, this.next()) : this.isDelim(fs) || this.eat(1), this.isDelim(fs) ? this.charCodeAt(this.tokenStart + 1) === us ? t && this.error("Identifier is expected", this.tokenEnd) : (this.next(), this.eat(1)) : t && this.error("Vertical line is expected"), {
		type: "Identifier",
		loc: this.getLocation(e, this.tokenStart),
		name: this.substrToCursor(e)
	};
}
function hs() {
	let e = this.tokenStart, t = this.charCodeAt(e);
	return t !== us && t !== ps && t !== ds && t !== cs && t !== ls && t !== fs && this.error("Attribute selector (=, ~=, ^=, $=, *=, |=) is expected"), this.next(), t !== us && (this.isDelim(us) || this.error("Equal sign is expected"), this.next()), this.substrToCursor(e);
}
var gs = "AttributeSelector", _s = {
	name: "Identifier",
	matcher: [String, null],
	value: [
		"String",
		"Identifier",
		null
	],
	flags: [String, null]
};
function ec() {
	let e = this.tokenStart, t, n = null, r = null, i = null;
	return this.eat(19), this.skipSC(), t = ms.call(this), this.skipSC(), this.tokenType !== 20 && (this.tokenType !== 1 && (n = hs.call(this), this.skipSC(), r = this.tokenType === 5 ? this.String() : this.Identifier(), this.skipSC()), this.tokenType === 1 && (i = this.consume(1), this.skipSC())), this.eat(20), {
		type: "AttributeSelector",
		loc: this.getLocation(e, this.tokenStart),
		name: t,
		matcher: n,
		value: r,
		flags: i
	};
}
function tc(e) {
	this.token(9, "["), this.node(e.name), e.matcher !== null && (this.tokenize(e.matcher), this.node(e.value)), e.flags !== null && this.token(1, e.flags), this.token(9, "]");
}
// ../../node_modules/css-tree/lib/syntax/node/Block.js
var nc = /* @__PURE__ */ e({
	generate: () => fc,
	name: () => cc,
	parse: () => dc,
	structure: () => uc,
	walkContext: () => lc
}), rc = 38;
function ic() {
	return this.Raw(null, !0);
}
function ac() {
	return this.parseWithFallback(this.Rule, ic);
}
function oc() {
	return this.Raw(this.consumeUntilSemicolonIncluded, !0);
}
function sc() {
	if (this.tokenType === 17) return oc.call(this, this.tokenIndex);
	let e = this.parseWithFallback(this.Declaration, oc);
	return this.tokenType === 17 && this.next(), e;
}
var cc = "Block", lc = "block", uc = { children: [[
	"Atrule",
	"Rule",
	"Declaration"
]] };
function dc(e) {
	let t = e ? sc : ac, n = this.tokenStart, r = this.createList();
	this.eat(23);
	e: for (; !this.eof;) switch (this.tokenType) {
		case 24: break e;
		case 13:
		case 25:
			this.next();
			break;
		case 3:
			r.push(this.parseWithFallback(this.Atrule.bind(this, e), ic));
			break;
		default: e && this.isDelim(rc) ? r.push(ac.call(this)) : r.push(t.call(this));
	}
	return this.eof || this.eat(24), {
		type: "Block",
		loc: this.getLocation(n, this.tokenStart),
		children: r
	};
}
function fc(e) {
	this.token(23, "{"), this.children(e, (e) => {
		e.type === "Declaration" && this.token(17, ";");
	}), this.token(24, "}");
}
// ../../node_modules/css-tree/lib/syntax/node/Brackets.js
var pc = /* @__PURE__ */ e({
	generate: () => _c,
	name: () => mc,
	parse: () => gc,
	structure: () => hc
}), mc = "Brackets", hc = { children: [[]] };
function gc(e, t) {
	let n = this.tokenStart, r = null;
	return this.eat(19), r = e.call(this, t), this.eof || this.eat(20), {
		type: "Brackets",
		loc: this.getLocation(n, this.tokenStart),
		children: r
	};
}
function _c(e) {
	this.token(9, "["), this.children(e), this.token(9, "]");
}
// ../../node_modules/css-tree/lib/syntax/node/CDC.js
var el = /* @__PURE__ */ e({
	generate: () => rl,
	name: () => "CDC",
	parse: () => nl,
	structure: () => tl
}), tl = [];
function nl() {
	let e = this.tokenStart;
	return this.eat(15), {
		type: "CDC",
		loc: this.getLocation(e, this.tokenStart)
	};
}
function rl() {
	this.token(15, "-->");
}
// ../../node_modules/css-tree/lib/syntax/node/CDO.js
var il = /* @__PURE__ */ e({
	generate: () => sl,
	name: () => "CDO",
	parse: () => ol,
	structure: () => al
}), al = [];
function ol() {
	let e = this.tokenStart;
	return this.eat(14), {
		type: "CDO",
		loc: this.getLocation(e, this.tokenStart)
	};
}
function sl() {
	this.token(14, "<!--");
}
// ../../node_modules/css-tree/lib/syntax/node/ClassSelector.js
var cl = /* @__PURE__ */ e({
	generate: () => pl,
	name: () => ul,
	parse: () => fl,
	structure: () => dl
}), ll = 46, ul = "ClassSelector", dl = { name: String };
function fl() {
	return this.eatDelim(ll), {
		type: "ClassSelector",
		loc: this.getLocation(this.tokenStart - 1, this.tokenEnd),
		name: this.consume(1)
	};
}
function pl(e) {
	this.token(9, "."), this.token(1, e.name);
}
// ../../node_modules/css-tree/lib/syntax/node/Combinator.js
var ml = /* @__PURE__ */ e({
	generate: () => iu,
	name: () => tu,
	parse: () => ru,
	structure: () => nu
}), hl = 43, gl = 47, _l = 62, eu = 126, tu = "Combinator", nu = { name: String };
function ru() {
	let e = this.tokenStart, t;
	switch (this.tokenType) {
		case 13:
			t = " ";
			break;
		case 9:
			switch (this.charCodeAt(this.tokenStart)) {
				case _l:
				case hl:
				case eu:
					this.next();
					break;
				case gl:
					this.next(), this.eatIdent("deep"), this.eatDelim(gl);
					break;
				default: this.error("Combinator is expected");
			}
			t = this.substrToCursor(e);
	}
	return {
		type: "Combinator",
		loc: this.getLocation(e, this.tokenStart),
		name: t
	};
}
function iu(e) {
	this.tokenize(e.name);
}
// ../../node_modules/css-tree/lib/syntax/node/Comment.js
var au = /* @__PURE__ */ e({
	generate: () => du,
	name: () => cu,
	parse: () => uu,
	structure: () => lu
}), ou = 42, su = 47, cu = "Comment", lu = { value: String };
function uu() {
	let e = this.tokenStart, t = this.tokenEnd;
	return this.eat(25), t - e + 2 >= 2 && this.charCodeAt(t - 2) === ou && this.charCodeAt(t - 1) === su && (t -= 2), {
		type: "Comment",
		loc: this.getLocation(e, this.tokenStart),
		value: this.substring(e + 2, t)
	};
}
function du(e) {
	this.token(25, "/*" + e.value + "*/");
}
// ../../node_modules/css-tree/lib/syntax/node/Condition.js
var fu = /* @__PURE__ */ e({
	generate: () => td,
	name: () => mu,
	parse: () => ed,
	structure: () => hu
}), pu = /* @__PURE__ */ new Set([
	16,
	22,
	0
]), mu = "Condition", hu = {
	kind: String,
	children: [[
		"Identifier",
		"Feature",
		"FeatureFunction",
		"FeatureRange",
		"SupportsDeclaration"
	]]
};
function gu(e) {
	return this.lookupTypeNonSC(1) === 1 && pu.has(this.lookupTypeNonSC(2)) ? this.Feature(e) : this.FeatureRange(e);
}
var _u = {
	media: gu,
	container: gu,
	supports() {
		return this.SupportsDeclaration();
	}
};
function ed(e = "media") {
	let t = this.createList();
	e: for (; !this.eof;) switch (this.tokenType) {
		case 25:
		case 13:
			this.next();
			continue;
		case 1:
			t.push(this.Identifier());
			break;
		case 21: {
			let n = this.parseWithFallback(() => _u[e].call(this, e), () => null);
			n ||= this.parseWithFallback(() => {
				this.eat(21);
				let t = this.Condition(e);
				return this.eat(22), t;
			}, () => this.GeneralEnclosed(e)), t.push(n);
			break;
		}
		case 2: {
			let n = this.parseWithFallback(() => this.FeatureFunction(e), () => null);
			n ||= this.GeneralEnclosed(e), t.push(n);
			break;
		}
		default: break e;
	}
	return t.isEmpty && this.error("Condition is expected"), {
		type: "Condition",
		loc: this.getLocationFromList(t),
		kind: e,
		children: t
	};
}
function td(e) {
	e.children.forEach((e) => {
		e.type === "Condition" ? (this.token(21, "("), this.node(e), this.token(22, ")")) : this.node(e);
	});
}
// ../../node_modules/css-tree/lib/utils/names.js
var nd = 45, rd = /* @__PURE__ */ e({
	generate: () => ef,
	name: () => md,
	parse: () => _d,
	structure: () => gd,
	walkContext: () => hd
}), id = 33, ad = 35, od = 36, sd = 38, cd = 42, ld = 43, ud = 47;
function dd() {
	return this.Raw(this.consumeUntilExclamationMarkOrSemicolon, !0);
}
function fd() {
	return this.Raw(this.consumeUntilExclamationMarkOrSemicolon, !1);
}
function pd() {
	let e = this.tokenIndex, t = this.Value();
	return t.type !== "Raw" && this.eof === !1 && this.tokenType !== 17 && this.isDelim(id) === !1 && this.isBalanceEdge(e) === !1 && this.error(), t;
}
var md = "Declaration", hd = "declaration", gd = {
	important: [Boolean, String],
	property: String,
	value: ["Value", "Raw"]
};
function _d() {
	let e = this.tokenStart, t = this.tokenIndex, n = tf.call(this), r = function(e, t) {
		return t ||= 0, e.length - t >= 2 && e.charCodeAt(t) === nd && e.charCodeAt(t + 1) === nd;
	}(n), i = r ? this.parseCustomProperty : this.parseValue, a = r ? fd : dd, o = !1, s;
	this.skipSC(), this.eat(16);
	let c = this.tokenIndex;
	if (r || this.skipSC(), s = i ? this.parseWithFallback(pd, a) : a.call(this, this.tokenIndex), r && s.type === "Value" && s.children.isEmpty) {
		for (let e = c - this.tokenIndex; e <= 0; e++) if (this.lookupType(e) === 13) {
			s.children.appendData({
				type: "WhiteSpace",
				loc: null,
				value: " "
			});
			break;
		}
	}
	return this.isDelim(id) && (o = nf.call(this), this.skipSC()), this.eof === !1 && this.tokenType !== 17 && this.isBalanceEdge(t) === !1 && this.error(), {
		type: "Declaration",
		loc: this.getLocation(e, this.tokenStart),
		important: o,
		property: n,
		value: s
	};
}
function ef(e) {
	this.token(1, e.property), this.token(16, ":"), this.node(e.value), e.important && (this.token(9, "!"), this.token(1, e.important === !0 ? "important" : e.important));
}
function tf() {
	let e = this.tokenStart;
	if (this.tokenType === 9) switch (this.charCodeAt(this.tokenStart)) {
		case cd:
		case od:
		case ld:
		case ad:
		case sd:
			this.next();
			break;
		case ud: this.next(), this.isDelim(ud) && this.next();
	}
	return this.tokenType === 4 ? this.eat(4) : this.eat(1), this.substrToCursor(e);
}
function nf() {
	this.eat(9), this.skipSC();
	let e = this.consume(1);
	return e === "important" || e;
}
// ../../node_modules/css-tree/lib/syntax/node/DeclarationList.js
var rf = /* @__PURE__ */ e({
	generate: () => uf,
	name: () => sf,
	parse: () => lf,
	structure: () => cf
}), af = 38;
function of() {
	return this.Raw(this.consumeUntilSemicolonIncluded, !0);
}
var sf = "DeclarationList", cf = { children: [[
	"Declaration",
	"Atrule",
	"Rule"
]] };
function lf() {
	let e = this.createList();
	for (; !this.eof;) switch (this.tokenType) {
		case 13:
		case 25:
		case 17:
			this.next();
			break;
		case 3:
			e.push(this.parseWithFallback(this.Atrule.bind(this, !0), of));
			break;
		default: this.isDelim(af) ? e.push(this.parseWithFallback(this.Rule, of)) : e.push(this.parseWithFallback(this.Declaration, of));
	}
	return {
		type: "DeclarationList",
		loc: this.getLocationFromList(e),
		children: e
	};
}
function uf(e) {
	this.children(e, (e) => {
		e.type === "Declaration" && this.token(17, ";");
	});
}
// ../../node_modules/css-tree/lib/syntax/node/Dimension.js
var df = /* @__PURE__ */ e({
	generate: () => hf,
	name: () => ff,
	parse: () => mf,
	structure: () => pf
}), ff = "Dimension", pf = {
	value: String,
	unit: String
};
function mf() {
	let e = this.tokenStart, t = this.consumeNumber(12);
	return {
		type: "Dimension",
		loc: this.getLocation(e, this.tokenStart),
		value: t,
		unit: this.substring(e + t.length, this.tokenStart)
	};
}
function hf(e) {
	this.token(12, e.value + e.unit);
}
// ../../node_modules/css-tree/lib/syntax/node/Feature.js
var gf = /* @__PURE__ */ e({
	generate: () => rp,
	name: () => ep,
	parse: () => np,
	structure: () => tp
}), _f = 47, ep = "Feature", tp = {
	kind: String,
	name: String,
	value: [
		"Identifier",
		"Number",
		"Dimension",
		"Ratio",
		"Function",
		null
	]
};
function np(e) {
	let t = this.tokenStart, n, r = null;
	if (this.eat(21), this.skipSC(), n = this.consume(1), this.skipSC(), this.tokenType !== 22) {
		switch (this.eat(16), this.skipSC(), this.tokenType) {
			case 10:
				r = this.lookupNonWSType(1) === 9 ? this.Ratio() : this.Number();
				break;
			case 12:
				r = this.Dimension();
				break;
			case 1:
				r = this.Identifier();
				break;
			case 2:
				r = this.parseWithFallback(() => {
					let e = this.Function(this.readSequence, this.scope.Value);
					return this.skipSC(), this.isDelim(_f) && this.error(), e;
				}, () => this.Ratio());
				break;
			default: this.error("Number, dimension, ratio or identifier is expected");
		}
		this.skipSC();
	}
	return this.eof || this.eat(22), {
		type: "Feature",
		loc: this.getLocation(t, this.tokenStart),
		kind: e,
		name: n,
		value: r
	};
}
function rp(e) {
	this.token(21, "("), this.token(1, e.name), e.value !== null && (this.token(16, ":"), this.node(e.value)), this.token(22, ")");
}
// ../../node_modules/css-tree/lib/syntax/node/FeatureFunction.js
var ip = /* @__PURE__ */ e({
	generate: () => lp,
	name: () => ap,
	parse: () => cp,
	structure: () => op
}), ap = "FeatureFunction", op = {
	kind: String,
	feature: String,
	value: ["Declaration", "Selector"]
};
function sp(e, t) {
	let n = (this.features[e] || {})[t];
	return typeof n != "function" && this.error(`Unknown feature ${t}()`), n;
}
function cp(e = "unknown") {
	let t = this.tokenStart, n = this.consumeFunctionName(), r = sp.call(this, e, n.toLowerCase());
	this.skipSC();
	let i = this.parseWithFallback(() => {
		let e = this.tokenIndex, t = r.call(this);
		return this.eof === !1 && this.isBalanceEdge(e) === !1 && this.error(), t;
	}, () => this.Raw(null, !1));
	return this.eof || this.eat(22), {
		type: "FeatureFunction",
		loc: this.getLocation(t, this.tokenStart),
		kind: e,
		feature: n,
		value: i
	};
}
function lp(e) {
	this.token(2, e.feature + "("), this.node(e.value), this.token(22, ")");
}
// ../../node_modules/css-tree/lib/syntax/node/FeatureRange.js
var up = /* @__PURE__ */ e({
	generate: () => nm,
	name: () => hp,
	parse: () => tm,
	structure: () => gp
}), dp = 47, fp = 60, pp = 61, mp = 62, hp = "FeatureRange", gp = {
	kind: String,
	left: [
		"Identifier",
		"Number",
		"Dimension",
		"Ratio",
		"Function"
	],
	leftComparison: String,
	middle: [
		"Identifier",
		"Number",
		"Dimension",
		"Ratio",
		"Function"
	],
	rightComparison: [String, null],
	right: [
		"Identifier",
		"Number",
		"Dimension",
		"Ratio",
		"Function",
		null
	]
};
function _p() {
	switch (this.skipSC(), this.tokenType) {
		case 10: return this.isDelim(dp, this.lookupOffsetNonSC(1)) ? this.Ratio() : this.Number();
		case 12: return this.Dimension();
		case 1: return this.Identifier();
		case 2: return this.parseWithFallback(() => {
			let e = this.Function(this.readSequence, this.scope.Value);
			return this.skipSC(), this.isDelim(dp) && this.error(), e;
		}, () => this.Ratio());
		default: this.error("Number, dimension, ratio or identifier is expected");
	}
}
function em(e) {
	if (this.skipSC(), this.isDelim(fp) || this.isDelim(mp)) {
		let e = this.source[this.tokenStart];
		return this.next(), this.isDelim(pp) ? (this.next(), e + "=") : e;
	}
	if (this.isDelim(pp)) return "=";
	this.error(`Expected ${e ? "\":\", " : ""}"<", ">", "=" or ")"`);
}
function tm(e = "unknown") {
	let t = this.tokenStart;
	this.skipSC(), this.eat(21);
	let n = _p.call(this), r = em.call(this, n.type === "Identifier"), i = _p.call(this), a = null, o = null;
	return this.lookupNonWSType(0) !== 22 && (a = em.call(this), o = _p.call(this)), this.skipSC(), this.eat(22), {
		type: "FeatureRange",
		loc: this.getLocation(t, this.tokenStart),
		kind: e,
		left: n,
		leftComparison: r,
		middle: i,
		rightComparison: a,
		right: o
	};
}
function nm(e) {
	this.token(21, "("), this.node(e.left), this.tokenize(e.leftComparison), this.node(e.middle), e.right && (this.tokenize(e.rightComparison), this.node(e.right)), this.token(22, ")");
}
// ../../node_modules/css-tree/lib/syntax/node/Function.js
var rm = /* @__PURE__ */ e({
	generate: () => cm,
	name: () => im,
	parse: () => sm,
	structure: () => om,
	walkContext: () => am
}), im = "Function", am = "function", om = {
	name: String,
	children: [[]]
};
function sm(e, t) {
	let n = this.tokenStart, r = this.consumeFunctionName(), i = r.toLowerCase(), a;
	return a = t.hasOwnProperty(i) ? t[i].call(this, t) : e.call(this, t), this.eof || this.eat(22), {
		type: "Function",
		loc: this.getLocation(n, this.tokenStart),
		name: r,
		children: a
	};
}
function cm(e) {
	this.token(2, e.name + "("), this.children(e), this.token(22, ")");
}
// ../../node_modules/css-tree/lib/syntax/node/GeneralEnclosed.js
var lm = /* @__PURE__ */ e({
	generate: () => pm,
	name: () => um,
	parse: () => fm,
	structure: () => dm
}), um = "GeneralEnclosed", dm = {
	kind: String,
	function: [String, null],
	children: [[]]
};
function fm(e) {
	let t = this.tokenStart, n = null;
	this.tokenType === 2 ? n = this.consumeFunctionName() : this.eat(21);
	let r = this.parseWithFallback(() => {
		let e = this.tokenIndex, t = this.readSequence(this.scope.Value);
		return this.eof === !1 && this.isBalanceEdge(e) === !1 && this.error(), t;
	}, () => this.createSingleNodeList(this.Raw(null, !1)));
	return this.eof || this.eat(22), {
		type: "GeneralEnclosed",
		loc: this.getLocation(t, this.tokenStart),
		kind: e,
		function: n,
		children: r
	};
}
function pm(e) {
	e.function ? this.token(2, e.function + "(") : this.token(21, "("), this.children(e), this.token(22, ")");
}
// ../../node_modules/css-tree/lib/syntax/node/Hash.js
var mm = /* @__PURE__ */ e({
	generate: () => eh,
	name: () => hm,
	parse: () => _m,
	structure: () => gm,
	xxx: () => "XXX"
}), hm = "Hash", gm = { value: String };
function _m() {
	let e = this.tokenStart;
	return this.eat(4), {
		type: "Hash",
		loc: this.getLocation(e, this.tokenStart),
		value: this.substrToCursor(e + 1)
	};
}
function eh(e) {
	this.token(4, "#" + e.value);
}
// ../../node_modules/css-tree/lib/syntax/node/Identifier.js
var th = /* @__PURE__ */ e({
	generate: () => ah,
	name: () => nh,
	parse: () => ih,
	structure: () => rh
}), nh = "Identifier", rh = { name: String };
function ih() {
	return {
		type: "Identifier",
		loc: this.getLocation(this.tokenStart, this.tokenEnd),
		name: this.consume(1)
	};
}
function ah(e) {
	this.token(1, e.name);
}
// ../../node_modules/css-tree/lib/syntax/node/IdSelector.js
var oh = /* @__PURE__ */ e({
	generate: () => uh,
	name: () => sh,
	parse: () => lh,
	structure: () => ch
}), sh = "IdSelector", ch = { name: String };
function lh() {
	let e = this.tokenStart;
	return this.eat(4), {
		type: "IdSelector",
		loc: this.getLocation(e, this.tokenStart),
		name: this.substrToCursor(e + 1)
	};
}
function uh(e) {
	this.token(9, "#" + e.name);
}
// ../../node_modules/css-tree/lib/syntax/node/Layer.js
var dh = /* @__PURE__ */ e({
	generate: () => gh,
	name: () => ph,
	parse: () => hh,
	structure: () => mh
}), fh = 46, ph = "Layer", mh = { name: String };
function hh() {
	let e = this.tokenStart, t = this.consume(1);
	for (; this.isDelim(fh);) this.eat(9), t += "." + this.consume(1);
	return {
		type: "Layer",
		loc: this.getLocation(e, this.tokenStart),
		name: t
	};
}
function gh(e) {
	this.tokenize(e.name);
}
// ../../node_modules/css-tree/lib/syntax/node/LayerList.js
var _h = /* @__PURE__ */ e({
	generate: () => rg,
	name: () => eg,
	parse: () => ng,
	structure: () => tg
}), eg = "LayerList", tg = { children: [["Layer"]] };
function ng() {
	let e = this.createList();
	for (this.skipSC(); !this.eof && (e.push(this.Layer()), this.lookupTypeNonSC(0) === 18);) this.skipSC(), this.next(), this.skipSC();
	return {
		type: "LayerList",
		loc: this.getLocationFromList(e),
		children: e
	};
}
function rg(e) {
	this.children(e, () => this.token(18, ","));
}
// ../../node_modules/css-tree/lib/syntax/node/MediaQuery.js
var ig = /* @__PURE__ */ e({
	generate: () => cg,
	name: () => ag,
	parse: () => sg,
	structure: () => og
}), ag = "MediaQuery", og = {
	modifier: [String, null],
	mediaType: [String, null],
	condition: ["Condition", null]
};
function sg() {
	let e = this.tokenStart, t = null, n = null, r = null;
	if (this.skipSC(), this.tokenType === 1 && this.lookupTypeNonSC(1) !== 21) {
		let e = this.consume(1), i = e.toLowerCase();
		switch (i === "not" || i === "only" ? (this.skipSC(), t = i, n = this.consume(1)) : n = e, this.lookupTypeNonSC(0)) {
			case 1:
				this.skipSC(), this.eatIdent("and"), r = this.Condition("media");
				break;
			case 23:
			case 17:
			case 18:
			case 0: break;
			default: this.error("Identifier or parenthesis is expected");
		}
	} else switch (this.tokenType) {
		case 1:
		case 21:
		case 2:
			r = this.Condition("media");
			break;
		case 23:
		case 17:
		case 0: break;
		default: this.error("Identifier or parenthesis is expected");
	}
	return {
		type: "MediaQuery",
		loc: this.getLocation(e, this.tokenStart),
		modifier: t,
		mediaType: n,
		condition: r
	};
}
function cg(e) {
	e.mediaType ? (e.modifier && this.token(1, e.modifier), this.token(1, e.mediaType), e.condition && (this.token(1, "and"), this.node(e.condition))) : e.condition && this.node(e.condition);
}
// ../../node_modules/css-tree/lib/syntax/node/MediaQueryList.js
var lg = /* @__PURE__ */ e({
	generate: () => pg,
	name: () => ug,
	parse: () => fg,
	structure: () => dg
}), ug = "MediaQueryList", dg = { children: [["MediaQuery"]] };
function fg() {
	let e = this.createList();
	for (this.skipSC(); !this.eof && (e.push(this.MediaQuery()), this.tokenType === 18);) this.next();
	return {
		type: "MediaQueryList",
		loc: this.getLocationFromList(e),
		children: e
	};
}
function pg(e) {
	this.children(e, () => this.token(18, ","));
}
// ../../node_modules/css-tree/lib/syntax/node/NestingSelector.js
var mg = /* @__PURE__ */ e({
	generate: () => t_,
	name: () => gg,
	parse: () => e_,
	structure: () => _g
}), hg = 38, gg = "NestingSelector", _g = {};
function e_() {
	let e = this.tokenStart;
	return this.eatDelim(hg), {
		type: "NestingSelector",
		loc: this.getLocation(e, this.tokenStart)
	};
}
function t_() {
	this.token(9, "&");
}
// ../../node_modules/css-tree/lib/syntax/node/Nth.js
var n_ = /* @__PURE__ */ e({
	generate: () => a_,
	name: () => "Nth",
	parse: () => i_,
	structure: () => r_
}), r_ = {
	nth: ["AnPlusB", "Identifier"],
	selector: ["SelectorList", null]
};
function i_() {
	this.skipSC();
	let e = this.tokenStart, t = e, n = null, r;
	return r = this.lookupValue(0, "odd") || this.lookupValue(0, "even") ? this.Identifier() : this.AnPlusB(), t = this.tokenStart, this.skipSC(), this.lookupValue(0, "of") && (this.next(), n = this.SelectorList(), t = this.tokenStart), {
		type: "Nth",
		loc: this.getLocation(e, t),
		nth: r,
		selector: n
	};
}
function a_(e) {
	this.node(e.nth), e.selector !== null && (this.token(1, "of"), this.node(e.selector));
}
// ../../node_modules/css-tree/lib/syntax/node/Number.js
var o_ = /* @__PURE__ */ e({
	generate: () => u_,
	name: () => s_,
	parse: () => l_,
	structure: () => c_
}), s_ = "Number", c_ = { value: String };
function l_() {
	return {
		type: "Number",
		loc: this.getLocation(this.tokenStart, this.tokenEnd),
		value: this.consume(10)
	};
}
function u_(e) {
	this.token(10, e.value);
}
// ../../node_modules/css-tree/lib/syntax/node/Operator.js
var d_ = /* @__PURE__ */ e({
	generate: () => h_,
	name: () => f_,
	parse: () => m_,
	structure: () => p_
}), f_ = "Operator", p_ = { value: String };
function m_() {
	let e = this.tokenStart;
	return this.next(), {
		type: "Operator",
		loc: this.getLocation(e, this.tokenStart),
		value: this.substrToCursor(e)
	};
}
function h_(e) {
	this.tokenize(e.value);
}
// ../../node_modules/css-tree/lib/syntax/node/Parentheses.js
var g_ = /* @__PURE__ */ e({
	generate: () => n1,
	name: () => __,
	parse: () => t1,
	structure: () => e1
}), __ = "Parentheses", e1 = { children: [[]] };
function t1(e, t) {
	let n = this.tokenStart, r = null;
	return this.eat(21), r = e.call(this, t), this.eof || this.eat(22), {
		type: "Parentheses",
		loc: this.getLocation(n, this.tokenStart),
		children: r
	};
}
function n1(e) {
	this.token(21, "("), this.children(e), this.token(22, ")");
}
// ../../node_modules/css-tree/lib/syntax/node/Percentage.js
var r1 = /* @__PURE__ */ e({
	generate: () => s1,
	name: () => i1,
	parse: () => o1,
	structure: () => a1
}), i1 = "Percentage", a1 = { value: String };
function o1() {
	return {
		type: "Percentage",
		loc: this.getLocation(this.tokenStart, this.tokenEnd),
		value: this.consumeNumber(11)
	};
}
function s1(e) {
	this.token(11, e.value + "%");
}
// ../../node_modules/css-tree/lib/syntax/node/PseudoClassSelector.js
var c1 = /* @__PURE__ */ e({
	generate: () => p1,
	name: () => l1,
	parse: () => f1,
	structure: () => d1,
	walkContext: () => u1
}), l1 = "PseudoClassSelector", u1 = "function", d1 = {
	name: String,
	children: [["Raw"], null]
};
function f1() {
	let e = this.tokenStart, t = null, n, r;
	return this.eat(16), this.tokenType === 2 ? (n = this.consumeFunctionName(), r = n.toLowerCase(), this.lookupNonWSType(0) == 22 ? t = this.createList() : hasOwnProperty.call(this.pseudo, r) ? (this.skipSC(), t = this.pseudo[r].call(this), this.skipSC()) : (t = this.createList()).push(this.Raw(null, !1)), this.eat(22)) : n = this.consume(1), {
		type: "PseudoClassSelector",
		loc: this.getLocation(e, this.tokenStart),
		name: n,
		children: t
	};
}
function p1(e) {
	this.token(16, ":"), e.children === null ? this.token(1, e.name) : (this.token(2, e.name + "("), this.children(e), this.token(22, ")"));
}
// ../../node_modules/css-tree/lib/syntax/node/PseudoElementSelector.js
var m1 = /* @__PURE__ */ e({
	generate: () => t0,
	name: () => h1,
	parse: () => e0,
	structure: () => _1,
	walkContext: () => g1
}), h1 = "PseudoElementSelector", g1 = "function", _1 = {
	name: String,
	children: [["Raw"], null]
};
function e0() {
	let e = this.tokenStart, t = null, n, r;
	return this.eat(16), this.eat(16), this.tokenType === 2 ? (n = this.consumeFunctionName(), r = n.toLowerCase(), this.lookupNonWSType(0) == 22 ? t = this.createList() : hasOwnProperty.call(this.pseudo, r) ? (this.skipSC(), t = this.pseudo[r].call(this), this.skipSC()) : (t = this.createList()).push(this.Raw(null, !1)), this.eat(22)) : n = this.consume(1), {
		type: "PseudoElementSelector",
		loc: this.getLocation(e, this.tokenStart),
		name: n,
		children: t
	};
}
function t0(e) {
	this.token(16, ":"), this.token(16, ":"), e.children === null ? this.token(1, e.name) : (this.token(2, e.name + "("), this.children(e), this.token(22, ")"));
}
// ../../node_modules/css-tree/lib/syntax/node/Ratio.js
var n0 = /* @__PURE__ */ e({
	generate: () => c0,
	name: () => a0,
	parse: () => s0,
	structure: () => o0
}), r0 = 47;
function i0() {
	switch (this.skipSC(), this.tokenType) {
		case 10: return this.Number();
		case 2: return this.Function(this.readSequence, this.scope.Value);
		default: this.error("Number of function is expected");
	}
}
var a0 = "Ratio", o0 = {
	left: ["Number", "Function"],
	right: [
		"Number",
		"Function",
		null
	]
};
function s0() {
	let e = this.tokenStart, t = i0.call(this), n = null;
	return this.skipSC(), this.isDelim(r0) && (this.eatDelim(r0), n = i0.call(this)), {
		type: "Ratio",
		loc: this.getLocation(e, this.tokenStart),
		left: t,
		right: n
	};
}
function c0(e) {
	this.node(e.left), this.token(9, "/"), e.right ? this.node(e.right) : this.node(10, 1);
}
// ../../node_modules/css-tree/lib/syntax/node/Raw.js
var l0 = /* @__PURE__ */ e({
	generate: () => p0,
	name: () => "Raw",
	parse: () => f0,
	structure: () => d0
});
function u0() {
	return this.tokenIndex > 0 && this.lookupType(-1) === 13 ? this.tokenIndex > 1 ? this.getTokenStart(this.tokenIndex - 1) : this.firstCharOffset : this.tokenStart;
}
var d0 = { value: String };
function f0(e, t) {
	let n = this.getTokenStart(this.tokenIndex), r;
	return this.skipUntilBalanced(this.tokenIndex, e || this.consumeUntilBalanceEnd), r = t && this.tokenStart > n ? u0.call(this) : this.tokenStart, {
		type: "Raw",
		loc: this.getLocation(n, r),
		value: this.substring(n, r)
	};
}
function p0(e) {
	this.tokenize(e.value);
}
// ../../node_modules/css-tree/lib/syntax/node/Rule.js
var m0 = /* @__PURE__ */ e({
	generate: () => rv,
	name: () => _0,
	parse: () => nv,
	structure: () => tv,
	walkContext: () => ev
});
function h0() {
	return this.Raw(this.consumeUntilLeftCurlyBracket, !0);
}
function g0() {
	let e = this.SelectorList();
	return e.type !== "Raw" && this.eof === !1 && this.tokenType !== 23 && this.error(), e;
}
var _0 = "Rule", ev = "rule", tv = {
	prelude: ["SelectorList", "Raw"],
	block: ["Block"]
};
function nv() {
	let e = this.tokenIndex, t = this.tokenStart, n, r;
	return n = this.parseRulePrelude ? this.parseWithFallback(g0, h0) : h0.call(this, e), r = this.Block(!0), {
		type: "Rule",
		loc: this.getLocation(t, this.tokenStart),
		prelude: n,
		block: r
	};
}
function rv(e) {
	this.node(e.prelude), this.node(e.block);
}
// ../../node_modules/css-tree/lib/syntax/node/Scope.js
var iv = /* @__PURE__ */ e({
	generate: () => cv,
	name: () => av,
	parse: () => sv,
	structure: () => ov
}), av = "Scope", ov = {
	root: [
		"SelectorList",
		"Raw",
		null
	],
	limit: [
		"SelectorList",
		"Raw",
		null
	]
};
function sv() {
	let e = null, t = null;
	this.skipSC();
	let n = this.tokenStart;
	return this.tokenType === 21 && (this.next(), this.skipSC(), e = this.parseWithFallback(this.SelectorList, () => this.Raw(!1, !0)), this.skipSC(), this.eat(22)), this.lookupNonWSType(0) === 1 && (this.skipSC(), this.eatIdent("to"), this.skipSC(), this.eat(21), this.skipSC(), t = this.parseWithFallback(this.SelectorList, () => this.Raw(!1, !0)), this.skipSC(), this.eat(22)), {
		type: "Scope",
		loc: this.getLocation(n, this.tokenStart),
		root: e,
		limit: t
	};
}
function cv(e) {
	e.root && (this.token(21, "("), this.node(e.root), this.token(22, ")")), e.limit && (this.token(1, "to"), this.token(21, "("), this.node(e.limit), this.token(22, ")"));
}
// ../../node_modules/css-tree/lib/syntax/node/Selector.js
var lv = /* @__PURE__ */ e({
	generate: () => pv,
	name: () => uv,
	parse: () => fv,
	structure: () => dv
}), uv = "Selector", dv = { children: [[
	"TypeSelector",
	"IdSelector",
	"ClassSelector",
	"AttributeSelector",
	"PseudoClassSelector",
	"PseudoElementSelector",
	"Combinator"
]] };
function fv() {
	let e = this.readSequence(this.scope.Selector);
	return this.getFirstListNode(e) === null && this.error("Selector is expected"), {
		type: "Selector",
		loc: this.getLocationFromList(e),
		children: e
	};
}
function pv(e) {
	this.children(e);
}
// ../../node_modules/css-tree/lib/syntax/node/SelectorList.js
var mv = /* @__PURE__ */ e({
	generate: () => ty,
	name: () => hv,
	parse: () => ey,
	structure: () => _v,
	walkContext: () => gv
}), hv = "SelectorList", gv = "selector", _v = { children: [["Selector", "Raw"]] };
function ey() {
	let e = this.createList();
	for (; !this.eof && (e.push(this.Selector()), this.tokenType === 18);) this.next();
	return {
		type: "SelectorList",
		loc: this.getLocationFromList(e),
		children: e
	};
}
function ty(e) {
	this.children(e, () => this.token(18, ","));
}
// ../../node_modules/css-tree/lib/utils/string.js
var ny = 92, ry = 34, iy = 39;
function ay(e) {
	let t = e.length, n = e.charCodeAt(0), r = +(n === ry || n === iy), i = r === 1 && t > 1 && e.charCodeAt(t - 1) === n ? t - 2 : t - 1, a = "";
	for (let n = r; n <= i; n++) {
		let r = e.charCodeAt(n);
		if (r === ny) {
			if (n === i) {
				n !== t - 1 && (a = e.substr(n + 1));
				break;
			}
			if (r = e.charCodeAt(++n), N(ny, r)) {
				let t = n - 1, r = z(e, t);
				n = r - 1, a += hn(e.substring(t + 1, r));
			} else r === 13 && e.charCodeAt(n + 1) === 10 && n++;
		} else a += e[n];
	}
	return a;
}
function oy(e, t) {
	let n = t ? "'" : "\"", r = t ? iy : ry, i = "", a = !1;
	for (let t = 0; t < e.length; t++) {
		let n = e.charCodeAt(t);
		n === 0 ? i += "�" : n <= 31 || n === 127 ? (i += "\\" + n.toString(16), a = !0) : n === r || n === ny ? (i += "\\" + e.charAt(t), a = !1) : (a && (O(n) || M(n)) && (i += " "), i += e.charAt(t), a = !1);
	}
	return n + i + n;
}
// ../../node_modules/css-tree/lib/syntax/node/String.js
var sy = /* @__PURE__ */ e({
	generate: () => dy,
	name: () => cy,
	parse: () => uy,
	structure: () => ly
}), cy = "String", ly = { value: String };
function uy() {
	return {
		type: "String",
		loc: this.getLocation(this.tokenStart, this.tokenEnd),
		value: ay(this.consume(5))
	};
}
function dy(e) {
	this.token(5, oy(e.value));
}
// ../../node_modules/css-tree/lib/syntax/node/StyleSheet.js
var fy = /* @__PURE__ */ e({
	generate: () => t2,
	name: () => hy,
	parse: () => e2,
	structure: () => _y,
	walkContext: () => gy
}), py = 33;
function my() {
	return this.Raw(null, !1);
}
var hy = "StyleSheet", gy = "stylesheet", _y = { children: [[
	"Comment",
	"CDO",
	"CDC",
	"Atrule",
	"Rule",
	"Raw"
]] };
function e2() {
	let e = this.tokenStart, t = this.createList(), n;
	for (; !this.eof;) {
		switch (this.tokenType) {
			case 13:
				this.next();
				continue;
			case 25:
				if (this.charCodeAt(this.tokenStart + 2) !== py) {
					this.next();
					continue;
				}
				n = this.Comment();
				break;
			case 14:
				n = this.CDO();
				break;
			case 15:
				n = this.CDC();
				break;
			case 3:
				n = this.parseWithFallback(this.Atrule, my);
				break;
			default: n = this.parseWithFallback(this.Rule, my);
		}
		t.push(n);
	}
	return {
		type: "StyleSheet",
		loc: this.getLocation(e, this.tokenStart),
		children: t
	};
}
function t2(e) {
	this.children(e);
}
// ../../node_modules/css-tree/lib/syntax/node/SupportsDeclaration.js
var n2 = /* @__PURE__ */ e({
	generate: () => o2,
	name: () => r2,
	parse: () => a2,
	structure: () => i2
}), r2 = "SupportsDeclaration", i2 = { declaration: "Declaration" };
function a2() {
	let e = this.tokenStart;
	this.eat(21), this.skipSC();
	let t = this.Declaration();
	return this.eof || this.eat(22), {
		type: "SupportsDeclaration",
		loc: this.getLocation(e, this.tokenStart),
		declaration: t
	};
}
function o2(e) {
	this.token(21, "("), this.node(e.declaration), this.token(22, ")");
}
// ../../node_modules/css-tree/lib/syntax/node/TypeSelector.js
var s2 = /* @__PURE__ */ e({
	generate: () => m2,
	name: () => d2,
	parse: () => p2,
	structure: () => f2
}), c2 = 42, l2 = 124;
function u2() {
	this.tokenType !== 1 && this.isDelim(c2) === !1 && this.error("Identifier or asterisk is expected"), this.next();
}
var d2 = "TypeSelector", f2 = { name: String };
function p2() {
	let e = this.tokenStart;
	return this.isDelim(l2) ? (this.next(), u2.call(this)) : (u2.call(this), this.isDelim(l2) && (this.next(), u2.call(this))), {
		type: "TypeSelector",
		loc: this.getLocation(e, this.tokenStart),
		name: this.substrToCursor(e)
	};
}
function m2(e) {
	this.tokenize(e.name);
}
// ../../node_modules/css-tree/lib/syntax/node/UnicodeRange.js
var h2 = /* @__PURE__ */ e({
	generate: () => c4,
	name: () => a4,
	parse: () => s4,
	structure: () => o4
}), g2 = 43, _2 = 45, e4 = 63;
function t4(e, t) {
	let n = 0;
	for (let r = this.tokenStart + e; r < this.tokenEnd; r++) {
		let i = this.charCodeAt(r);
		if (i === _2 && t && n !== 0) return t4.call(this, e + n + 1, !1), -1;
		O(i) || this.error(t && n !== 0 ? "Hyphen minus" + (n < 6 ? " or hex digit" : "") + " is expected" : n < 6 ? "Hex digit is expected" : "Unexpected input", r), ++n > 6 && this.error("Too many hex digits", r);
	}
	return this.next(), n;
}
function n4(e) {
	let t = 0;
	for (; this.isDelim(e4);) ++t > e && this.error("Too many question marks"), this.next();
}
function r4(e) {
	this.charCodeAt(this.tokenStart) !== e && this.error((e === g2 ? "Plus sign" : "Hyphen minus") + " is expected");
}
function i4() {
	let e = 0;
	switch (this.tokenType) {
		case 10:
			if (e = t4.call(this, 1, !0), this.isDelim(e4)) {
				n4.call(this, 6 - e);
				break;
			}
			(this.tokenType === 12 || this.tokenType === 10) && (r4.call(this, _2), t4.call(this, 1, !1));
			break;
		case 12:
			(e = t4.call(this, 1, !0)) > 0 && n4.call(this, 6 - e);
			break;
		default:
			if (this.eatDelim(g2), this.tokenType === 1) {
				(e = t4.call(this, 0, !0)) > 0 && n4.call(this, 6 - e);
				break;
			}
			if (this.isDelim(e4)) {
				this.next(), n4.call(this, 5);
				break;
			}
			this.error("Hex digit or question mark is expected");
	}
}
var a4 = "UnicodeRange", o4 = { value: String };
function s4() {
	let e = this.tokenStart;
	return this.eatIdent("u"), i4.call(this), {
		type: "UnicodeRange",
		loc: this.getLocation(e, this.tokenStart),
		value: this.substrToCursor(e)
	};
}
function c4(e) {
	this.tokenize(e.value);
}
// ../../node_modules/css-tree/lib/utils/url.js
var l4 = 32, u4 = 92, d4 = 34, f4 = 39, p4 = 40, m4 = 41;
function h4(e) {
	let t = e.length, n = 4, r = e.charCodeAt(t - 1) === m4 ? t - 2 : t - 1, i = "";
	for (; n < r && M(e.charCodeAt(n));) n++;
	for (; n < r && M(e.charCodeAt(r));) r--;
	for (let a = n; a <= r; a++) {
		let n = e.charCodeAt(a);
		if (n === u4) {
			if (a === r) {
				a !== t - 1 && (i = e.substr(a + 1));
				break;
			}
			if (n = e.charCodeAt(++a), N(u4, n)) {
				let t = a - 1, n = z(e, t);
				a = n - 1, i += hn(e.substring(t + 1, n));
			} else n === 13 && e.charCodeAt(a + 1) === 10 && a++;
		} else i += e[a];
	}
	return i;
}
function g4(e) {
	let t = "", n = !1;
	for (let r = 0; r < e.length; r++) {
		let i = e.charCodeAt(r);
		i === 0 ? t += "�" : i <= 31 || i === 127 ? (t += "\\" + i.toString(16), n = !0) : i === l4 || i === u4 || i === d4 || i === f4 || i === p4 || i === m4 ? (t += "\\" + e.charAt(r), n = !1) : (n && O(i) && (t += " "), t += e.charAt(r), n = !1);
	}
	return "url(" + t + ")";
}
// ../../node_modules/css-tree/lib/syntax/node/Url.js
var _4 = /* @__PURE__ */ e({
	generate: () => n3,
	name: () => "Url",
	parse: () => t3,
	structure: () => e3
}), e3 = { value: String };
function t3() {
	let e = this.tokenStart, t;
	switch (this.tokenType) {
		case 7:
			t = h4(this.consume(7));
			break;
		case 2:
			this.cmpStr(this.tokenStart, this.tokenEnd, "url(") || this.error("Function name must be `url`"), this.eat(2), this.skipSC(), t = ay(this.consume(5)), this.skipSC(), this.eof || this.eat(22);
			break;
		default: this.error("Url or Function is expected");
	}
	return {
		type: "Url",
		loc: this.getLocation(e, this.tokenStart),
		value: t
	};
}
function n3(e) {
	this.token(7, g4(e.value));
}
// ../../node_modules/css-tree/lib/syntax/node/Value.js
var r3 = /* @__PURE__ */ e({
	generate: () => s3,
	name: () => i3,
	parse: () => o3,
	structure: () => a3
}), i3 = "Value", a3 = { children: [[]] };
function o3() {
	let e = this.tokenStart, t = this.readSequence(this.scope.Value);
	return {
		type: "Value",
		loc: this.getLocation(e, this.tokenStart),
		children: t
	};
}
function s3(e) {
	this.children(e);
}
// ../../node_modules/css-tree/lib/syntax/node/WhiteSpace.js
var c3 = /* @__PURE__ */ e({
	generate: () => p3,
	name: () => u3,
	parse: () => f3,
	structure: () => d3
}), l3 = Object.freeze({
	type: "WhiteSpace",
	loc: null,
	value: " "
}), u3 = "WhiteSpace", d3 = { value: String };
function f3() {
	return this.eat(13), l3;
}
function p3(e) {
	this.token(13, e.value);
}
// ../../node_modules/css-tree/lib/parser/index.js
var Z = function(e) {
	let t = "", n = "<unknown>", r = !1, i = dr, a = !1, o = new ir(), s = Object.assign(new cr(), ri(e || {}), {
		parseAtrulePrelude: !0,
		parseRulePrelude: !0,
		parseValue: !0,
		parseCustomProperty: !1,
		readSequence: ur,
		consumeUntilBalanceEnd: () => 0,
		consumeUntilLeftCurlyBracket(e) {
			return +(e === hr);
		},
		consumeUntilLeftCurlyBracketOrSemicolon(e) {
			return +(e === hr || e === mr);
		},
		consumeUntilExclamationMarkOrSemicolon(e) {
			return +(e === fr || e === mr);
		},
		consumeUntilSemicolonIncluded(e) {
			return e === mr ? 2 : 0;
		},
		createList: dr,
		createSingleNodeList: dr,
		getFirstListNode: dr,
		getLastListNode: dr,
		parseWithFallback(e, t) {
			let n = this.tokenIndex;
			try {
				return e.call(this);
			} catch (e) {
				if (a) throw e;
				this.skip(n - this.tokenIndex);
				let r = t.call(this);
				return a = !0, i(e, r), a = !1, r;
			}
		},
		lookupNonWSType(e) {
			let t;
			do
				if ((t = this.lookupType(e++)) !== 13 && t !== 25) return t;
			while (t !== gr);
			return gr;
		},
		charCodeAt(e) {
			return e >= 0 && e < t.length ? t.charCodeAt(e) : 0;
		},
		substring(e, n) {
			return t.substring(e, n);
		},
		substrToCursor(e) {
			return this.source.substring(e, this.tokenStart);
		},
		cmpChar(e, n) {
			return ln(t, e, n);
		},
		cmpStr(e, n, r) {
			return un(t, e, n, r);
		},
		consume(e) {
			let t = this.tokenStart;
			return this.eat(e), this.substrToCursor(t);
		},
		consumeFunctionName() {
			let e = t.substring(this.tokenStart, this.tokenEnd - 1);
			return this.eat(2), e;
		},
		consumeNumber(e) {
			let n = t.substring(this.tokenStart, pn(t, this.tokenStart));
			return this.eat(e), n;
		},
		eat(e) {
			if (this.tokenType !== e) {
				let t = V[e].slice(0, -6).replace(/-/g, " ").replace(/^./, (e) => e.toUpperCase()), n = `${/[[\](){}]/.test(t) ? `"${t}"` : t} is expected`, r = this.tokenStart;
				switch (e) {
					case 1:
						this.tokenType === 2 || this.tokenType === 7 ? (r = this.tokenEnd - 1, n = "Identifier is expected but function found") : n = "Identifier is expected";
						break;
					case 4:
						this.isDelim(pr) && (this.next(), r++, n = "Name is expected");
						break;
					case 11: this.tokenType === 10 && (r = this.tokenEnd, n = "Percent sign is expected");
				}
				this.error(n, r);
			}
			this.next();
		},
		eatIdent(e) {
			(this.tokenType !== 1 || this.lookupValue(0, e) === !1) && this.error(`Identifier "${e}" is expected`), this.next();
		},
		eatDelim(e) {
			this.isDelim(e) || this.error(`Delim "${String.fromCharCode(e)}" is expected`), this.next();
		},
		getLocation(e, t) {
			return r ? o.getLocationRange(e, t, n) : null;
		},
		getLocationFromList(e) {
			if (r) {
				let t = this.getFirstListNode(e), r = this.getLastListNode(e);
				return o.getLocationRange(t === null ? this.tokenStart : t.loc.start.offset - o.startOffset, r === null ? this.tokenStart : r.loc.end.offset - o.startOffset, n);
			}
			return null;
		},
		error(e, n) {
			let r = n !== void 0 && n < t.length ? o.getLocation(n) : this.eof ? o.getLocation(function(e, t) {
				for (; t >= 0 && M(e.charCodeAt(t)); t--);
				return t + 1;
			}(t, t.length - 1)) : o.getLocation(this.tokenStart);
			throw new T(e || "Unexpected input", t, r.offset, r.line, r.column, o.startLine, o.startColumn);
		}
	}), c = () => ({
		filename: n,
		source: t,
		tokenCount: s.tokenCount,
		getTokenType: (e) => s.getTokenType(e),
		getTokenTypeName: (e) => V[s.getTokenType(e)],
		getTokenStart: (e) => s.getTokenStart(e),
		getTokenEnd: (e) => s.getTokenEnd(e),
		getTokenValue: (e) => s.source.substring(s.getTokenStart(e), s.getTokenEnd(e)),
		substring: (e, t) => s.source.substring(e, t),
		balance: s.balance.subarray(0, s.tokenCount + 1),
		isBlockOpenerTokenType: s.isBlockOpenerTokenType,
		isBlockCloserTokenType: s.isBlockCloserTokenType,
		getBlockTokenPairIndex: (e) => s.getBlockTokenPairIndex(e),
		getLocation: (e) => o.getLocation(e, n),
		getRangeLocation: (e, t) => o.getLocationRange(e, t, n)
	});
	return Object.assign(function(e, l) {
		t = e, l ||= {}, s.setSource(t, lr), o.setSource(t, l.offset, l.line, l.column), n = l.filename || "<unknown>", r = !!l.positions, i = typeof l.onParseError == "function" ? l.onParseError : dr, a = !1, s.parseAtrulePrelude = "parseAtrulePrelude" in l ? !!l.parseAtrulePrelude : !0, s.parseRulePrelude = "parseRulePrelude" in l ? !!l.parseRulePrelude : !0, s.parseValue = "parseValue" in l ? !!l.parseValue : !0, s.parseCustomProperty = "parseCustomProperty" in l && !!l.parseCustomProperty;
		let { context: u = "default", list: d = !0, onComment: f, onToken: p } = l;
		if (!(u in s.context)) throw Error("Unknown context `" + u + "`");
		Object.assign(s, d ? ei : _r), Array.isArray(p) ? s.forEachToken((e, t, n) => {
			p.push({
				type: e,
				start: t,
				end: n
			});
		}) : typeof p == "function" && s.forEachToken(p.bind(c())), typeof f == "function" && s.forEachToken((e, n, r) => {
			if (e === 25) {
				let e = s.getLocation(n, r), i = un(t, r - 2, r, "*/") ? t.slice(n + 2, r - 2) : t.slice(n + 2, r);
				f(i, e);
			}
		});
		let m = s.context[u].call(s, l);
		return s.eof || s.error(), m;
	}, {
		SyntaxError: T,
		config: s.config
	});
}({
	parseContext: {
		default: "StyleSheet",
		stylesheet: "StyleSheet",
		atrule: "Atrule",
		atrulePrelude(e) {
			return this.AtrulePrelude(e.atrule ? String(e.atrule) : null);
		},
		mediaQueryList: "MediaQueryList",
		mediaQuery: "MediaQuery",
		condition(e) {
			return this.Condition(e.kind);
		},
		rule: "Rule",
		selectorList: "SelectorList",
		selector: "Selector",
		block() {
			return this.Block(!0);
		},
		declarationList: "DeclarationList",
		declaration: "Declaration",
		value: "Value"
	},
	features: {
		supports: { selector() {
			return this.Selector();
		} },
		container: { style() {
			return this.Declaration();
		} }
	},
	scope: oa,
	atrule: fa,
	pseudo: _a,
	node: /* @__PURE__ */ e({
		AnPlusB: () => co,
		Atrule: () => _o,
		AtrulePrelude: () => as,
		AttributeSelector: () => ec,
		Block: () => dc,
		Brackets: () => gc,
		CDC: () => nl,
		CDO: () => ol,
		ClassSelector: () => fl,
		Combinator: () => ru,
		Comment: () => uu,
		Condition: () => ed,
		Declaration: () => _d,
		DeclarationList: () => lf,
		Dimension: () => mf,
		Feature: () => np,
		FeatureFunction: () => cp,
		FeatureRange: () => tm,
		Function: () => sm,
		GeneralEnclosed: () => fm,
		Hash: () => _m,
		IdSelector: () => lh,
		Identifier: () => ih,
		Layer: () => hh,
		LayerList: () => ng,
		MediaQuery: () => sg,
		MediaQueryList: () => fg,
		NestingSelector: () => e_,
		Nth: () => i_,
		Number: () => l_,
		Operator: () => m_,
		Parentheses: () => t1,
		Percentage: () => o1,
		PseudoClassSelector: () => f1,
		PseudoElementSelector: () => e0,
		Ratio: () => s0,
		Raw: () => f0,
		Rule: () => nv,
		Scope: () => sv,
		Selector: () => fv,
		SelectorList: () => ey,
		String: () => uy,
		StyleSheet: () => e2,
		SupportsDeclaration: () => a2,
		TypeSelector: () => p2,
		UnicodeRange: () => s4,
		Url: () => t3,
		Value: () => o3,
		WhiteSpace: () => f3
	})
}), m3 = /* @__PURE__ */ t(((e) => {
	var t = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/".split("");
	e.encode = function(e) {
		if (0 <= e && e < t.length) return t[e];
		throw TypeError("Must be between 0 and 63: " + e);
	}, e.decode = function(e) {
		return 65 <= e && e <= 90 ? e - 65 : 97 <= e && e <= 122 ? e - 97 + 26 : 48 <= e && e <= 57 ? e - 48 + 52 : e == 43 ? 62 : e == 47 ? 63 : -1;
	};
})), h3 = /* @__PURE__ */ t(((e) => {
	var t = m3(), n = 5, r = 1 << n, i = r - 1, a = r;
	e.encode = function(e) {
		var r = "", o, s = e < 0 ? (-e << 1) + 1 : e << 1;
		do
			o = s & i, (s >>>= n) > 0 && (o |= a), r += t.encode(o);
		while (s > 0);
		return r;
	}, e.decode = function(e, r, o) {
		var s = e.length, c = 0, l = 0, u, d;
		do {
			if (r >= s) throw Error("Expected more digits in base 64 VLQ value.");
			if ((d = t.decode(e.charCodeAt(r++))) === -1) throw Error("Invalid base64 digit: " + e.charAt(r - 1));
			u = !!(d & a), d &= i, c += d << l, l += n;
		} while (u);
		o.value = function(e) {
			var t = (e & 1) == 1, n = e >> 1;
			return t ? -n : n;
		}(c), o.rest = r;
	};
})), g3 = /* @__PURE__ */ t(((e) => {
	e.getArg = function(e, t, n) {
		if (t in e) return e[t];
		if (arguments.length === 3) return n;
		throw Error("\"" + t + "\" is a required argument.");
	};
	var t = /^(?:([\w+\-.]+):)?\/\/(?:(\w+:\w+)@)?([\w.-]*)(?::(\d+))?(.*)$/, n = /^data:.+\,.+$/;
	function r(e) {
		var n = e.match(t);
		return n ? {
			scheme: n[1],
			auth: n[2],
			host: n[3],
			port: n[4],
			path: n[5]
		} : null;
	}
	e.urlParse = r;
	function i(e) {
		var t = "";
		return e.scheme && (t += e.scheme + ":"), t += "//", e.auth && (t += e.auth + "@"), e.host && (t += e.host), e.port && (t += ":" + e.port), e.path && (t += e.path), t;
	}
	e.urlGenerate = i;
	var a = 32, o = function(e) {
		var t = [];
		return function(n) {
			for (var r = 0; r < t.length; r++) if (t[r].input === n) {
				var i = t[0];
				return t[0] = t[r], t[r] = i, t[0].result;
			}
			var o = e(n);
			return t.unshift({
				input: n,
				result: o
			}), t.length > a && t.pop(), o;
		};
	}(function(t) {
		var n = t, a = r(t);
		if (a) {
			if (!a.path) return t;
			n = a.path;
		}
		for (var o = e.isAbsolute(n), s = [], c = 0, l = 0;;) {
			if (c = l, (l = n.indexOf("/", c)) === -1) {
				s.push(n.slice(c));
				break;
			}
			for (s.push(n.slice(c, l)); l < n.length && n[l] === "/";) l++;
		}
		for (var u, d = 0, l = s.length - 1; l >= 0; l--) (u = s[l]) === "." ? s.splice(l, 1) : u === ".." ? d++ : d > 0 && (u === "" ? (s.splice(l + 1, d), d = 0) : (s.splice(l, 2), d--));
		return (n = s.join("/")) === "" && (n = o ? "/" : "."), a ? (a.path = n, i(a)) : n;
	});
	e.normalize = o;
	function s(e, t) {
		e === "" && (e = "."), t === "" && (t = ".");
		var a = r(t), s = r(e);
		if (s && (e = s.path || "/"), a && !a.scheme) return s && (a.scheme = s.scheme), i(a);
		if (a || t.match(n)) return t;
		if (s && !s.host && !s.path) return s.host = t, i(s);
		var c = t.charAt(0) === "/" ? t : o(e.replace(/\/+$/, "") + "/" + t);
		return s ? (s.path = c, i(s)) : c;
	}
	e.join = s, e.isAbsolute = function(e) {
		return e.charAt(0) === "/" || t.test(e);
	}, e.relative = function(e, t) {
		e === "" && (e = "."), e = e.replace(/\/$/, "");
		for (var n = 0; t.indexOf(e + "/") !== 0;) {
			var r = e.lastIndexOf("/");
			if (r < 0 || (e = e.slice(0, r)).match(/^([^\/]+:\/)?\/*$/)) return t;
			++n;
		}
		return Array(n + 1).join("../") + t.substr(e.length + 1);
	};
	var c = !("__proto__" in Object.create(null));
	function l(e) {
		return e;
	}
	e.toSetString = c ? l : function(e) {
		return u(e) ? "$" + e : e;
	}, e.fromSetString = c ? l : function(e) {
		return u(e) ? e.slice(1) : e;
	};
	function u(e) {
		if (!e) return !1;
		var t = e.length;
		if (t < 9 || e.charCodeAt(t - 1) !== 95 || e.charCodeAt(t - 2) !== 95 || e.charCodeAt(t - 3) !== 111 || e.charCodeAt(t - 4) !== 116 || e.charCodeAt(t - 5) !== 111 || e.charCodeAt(t - 6) !== 114 || e.charCodeAt(t - 7) !== 112 || e.charCodeAt(t - 8) !== 95 || e.charCodeAt(t - 9) !== 95) return !1;
		for (var n = t - 10; n >= 0; n--) if (e.charCodeAt(n) !== 36) return !1;
		return !0;
	}
	e.compareByOriginalPositions = function(e, t, n) {
		var r = d(e.source, t.source);
		return r !== 0 || (r = e.originalLine - t.originalLine) !== 0 || (r = e.originalColumn - t.originalColumn) !== 0 || n || (r = e.generatedColumn - t.generatedColumn) !== 0 || (r = e.generatedLine - t.generatedLine) !== 0 ? r : d(e.name, t.name);
	}, e.compareByOriginalPositionsNoSource = function(e, t, n) {
		var r = e.originalLine - t.originalLine;
		return r !== 0 || (r = e.originalColumn - t.originalColumn) !== 0 || n || (r = e.generatedColumn - t.generatedColumn) !== 0 || (r = e.generatedLine - t.generatedLine) !== 0 ? r : d(e.name, t.name);
	}, e.compareByGeneratedPositionsDeflated = function(e, t, n) {
		var r = e.generatedLine - t.generatedLine;
		return r !== 0 || (r = e.generatedColumn - t.generatedColumn) !== 0 || n || (r = d(e.source, t.source)) !== 0 || (r = e.originalLine - t.originalLine) !== 0 || (r = e.originalColumn - t.originalColumn) !== 0 ? r : d(e.name, t.name);
	}, e.compareByGeneratedPositionsDeflatedNoLine = function(e, t, n) {
		var r = e.generatedColumn - t.generatedColumn;
		return r !== 0 || n || (r = d(e.source, t.source)) !== 0 || (r = e.originalLine - t.originalLine) !== 0 || (r = e.originalColumn - t.originalColumn) !== 0 ? r : d(e.name, t.name);
	};
	function d(e, t) {
		return e === t ? 0 : e === null ? 1 : t === null ? -1 : e > t ? 1 : -1;
	}
	e.compareByGeneratedPositionsInflated = function(e, t) {
		var n = e.generatedLine - t.generatedLine;
		return n !== 0 || (n = e.generatedColumn - t.generatedColumn) !== 0 || (n = d(e.source, t.source)) !== 0 || (n = e.originalLine - t.originalLine) !== 0 || (n = e.originalColumn - t.originalColumn) !== 0 ? n : d(e.name, t.name);
	}, e.parseSourceMapInput = function(e) {
		return JSON.parse(e.replace(/^\)]}'[^\n]*\n/, ""));
	}, e.computeSourceURL = function(e, t, n) {
		if (t ||= "", e && (e[e.length - 1] !== "/" && t[0] !== "/" && (e += "/"), t = e + t), n) {
			var a = r(n);
			if (!a) throw Error("sourceMapURL could not be parsed");
			if (a.path) {
				var c = a.path.lastIndexOf("/");
				c >= 0 && (a.path = a.path.substring(0, c + 1));
			}
			t = s(i(a), t);
		}
		return o(t);
	};
})), _3 = /* @__PURE__ */ t(((e) => {
	var t = g3(), n = Object.prototype.hasOwnProperty, r = typeof Map < "u";
	function i() {
		this._array = [], this._set = r ? /* @__PURE__ */ new Map() : Object.create(null);
	}
	i.fromArray = function(e, t) {
		for (var n = new i(), r = 0, a = e.length; r < a; r++) n.add(e[r], t);
		return n;
	}, i.prototype.size = function() {
		return r ? this._set.size : Object.getOwnPropertyNames(this._set).length;
	}, i.prototype.add = function(e, i) {
		var a = r ? e : t.toSetString(e), o = r ? this.has(e) : n.call(this._set, a), s = this._array.length;
		(!o || i) && this._array.push(e), o || (r ? this._set.set(e, s) : this._set[a] = s);
	}, i.prototype.has = function(e) {
		if (r) return this._set.has(e);
		var i = t.toSetString(e);
		return n.call(this._set, i);
	}, i.prototype.indexOf = function(e) {
		if (r) {
			var i = this._set.get(e);
			if (i >= 0) return i;
		} else {
			var a = t.toSetString(e);
			if (n.call(this._set, a)) return this._set[a];
		}
		throw Error("\"" + e + "\" is not in the set.");
	}, i.prototype.at = function(e) {
		if (e >= 0 && e < this._array.length) return this._array[e];
		throw Error("No element indexed by " + e);
	}, i.prototype.toArray = function() {
		return this._array.slice();
	}, e.ArraySet = i;
})), e6 = /* @__PURE__ */ t(((e) => {
	var t = g3();
	function n() {
		this._array = [], this._sorted = !0, this._last = {
			generatedLine: -1,
			generatedColumn: 0
		};
	}
	n.prototype.unsortedForEach = function(e, t) {
		this._array.forEach(e, t);
	}, n.prototype.add = function(e) {
		(function(e, n) {
			var r = e.generatedLine, i = n.generatedLine, a = e.generatedColumn, o = n.generatedColumn;
			return i > r || i == r && o >= a || t.compareByGeneratedPositionsInflated(e, n) <= 0;
		})(this._last, e) ? (this._last = e, this._array.push(e)) : (this._sorted = !1, this._array.push(e));
	}, n.prototype.toArray = function() {
		return this._sorted ||= (this._array.sort(t.compareByGeneratedPositionsInflated), !0), this._array;
	}, e.MappingList = n;
})), t6 = (/* @__PURE__ */ t(((e) => {
	var t = h3(), n = g3(), r = _3().ArraySet, i = e6().MappingList;
	function a(e) {
		e ||= {}, this._file = n.getArg(e, "file", null), this._sourceRoot = n.getArg(e, "sourceRoot", null), this._skipValidation = n.getArg(e, "skipValidation", !1), this._ignoreInvalidMapping = n.getArg(e, "ignoreInvalidMapping", !1), this._sources = new r(), this._names = new r(), this._mappings = new i(), this._sourcesContents = null;
	}
	a.prototype._version = 3, a.fromSourceMap = function(e, t) {
		var r = e.sourceRoot, i = new a(Object.assign(t || {}, {
			file: e.file,
			sourceRoot: r
		}));
		return e.eachMapping(function(e) {
			var t = { generated: {
				line: e.generatedLine,
				column: e.generatedColumn
			} };
			e.source != null && (t.source = e.source, r != null && (t.source = n.relative(r, t.source)), t.original = {
				line: e.originalLine,
				column: e.originalColumn
			}, e.name != null && (t.name = e.name)), i.addMapping(t);
		}), e.sources.forEach(function(t) {
			var a = t;
			r !== null && (a = n.relative(r, t)), i._sources.has(a) || i._sources.add(a);
			var o = e.sourceContentFor(t);
			o != null && i.setSourceContent(t, o);
		}), i;
	}, a.prototype.addMapping = function(e) {
		var t = n.getArg(e, "generated"), r = n.getArg(e, "original", null), i = n.getArg(e, "source", null), a = n.getArg(e, "name", null);
		(this._skipValidation || this._validateMapping(t, r, i, a) !== !1) && (i != null && (i = String(i), this._sources.has(i) || this._sources.add(i)), a != null && (a = String(a), this._names.has(a) || this._names.add(a)), this._mappings.add({
			generatedLine: t.line,
			generatedColumn: t.column,
			originalLine: r != null && r.line,
			originalColumn: r != null && r.column,
			source: i,
			name: a
		}));
	}, a.prototype.setSourceContent = function(e, t) {
		var r = e;
		this._sourceRoot != null && (r = n.relative(this._sourceRoot, r)), t == null ? this._sourcesContents && (delete this._sourcesContents[n.toSetString(r)], Object.keys(this._sourcesContents).length === 0 && (this._sourcesContents = null)) : (this._sourcesContents ||= Object.create(null), this._sourcesContents[n.toSetString(r)] = t);
	}, a.prototype.applySourceMap = function(e, t, i) {
		var a = t;
		if (t == null) {
			if (e.file == null) throw Error("SourceMapGenerator.prototype.applySourceMap requires either an explicit source file, or the source map's \"file\" property. Both were omitted.");
			a = e.file;
		}
		var o = this._sourceRoot;
		o != null && (a = n.relative(o, a));
		var s = new r(), c = new r();
		this._mappings.unsortedForEach(function(t) {
			if (t.source === a && t.originalLine != null) {
				var r = e.originalPositionFor({
					line: t.originalLine,
					column: t.originalColumn
				});
				r.source != null && (t.source = r.source, i != null && (t.source = n.join(i, t.source)), o != null && (t.source = n.relative(o, t.source)), t.originalLine = r.line, t.originalColumn = r.column, r.name != null && (t.name = r.name));
			}
			var l = t.source;
			l != null && !s.has(l) && s.add(l);
			var u = t.name;
			u != null && !c.has(u) && c.add(u);
		}, this), this._sources = s, this._names = c, e.sources.forEach(function(t) {
			var r = e.sourceContentFor(t);
			r != null && (i != null && (t = n.join(i, t)), o != null && (t = n.relative(o, t)), this.setSourceContent(t, r));
		}, this);
	}, a.prototype._validateMapping = function(e, t, n, r) {
		if (t && typeof t.line != "number" && typeof t.column != "number") {
			var i = "original.line and original.column are not numbers -- you probably meant to omit the original mapping entirely and only map the generated position. If so, pass null for the original mapping instead of an object with empty or null values.";
			if (this._ignoreInvalidMapping) return typeof console < "u" && console.warn && console.warn(i), !1;
			throw Error(i);
		}
		if (!(e && "line" in e && "column" in e && e.line > 0 && e.column >= 0 && !t && !n && !r) && !(e && "line" in e && "column" in e && t && "line" in t && "column" in t && e.line > 0 && e.column >= 0 && t.line > 0 && t.column >= 0 && n)) {
			var i = "Invalid mapping: " + JSON.stringify({
				generated: e,
				source: n,
				original: t,
				name: r
			});
			if (this._ignoreInvalidMapping) return typeof console < "u" && console.warn && console.warn(i), !1;
			throw Error(i);
		}
	}, a.prototype._serializeMappings = function() {
		for (var e = 0, r = 1, i = 0, a = 0, o = 0, s = 0, c = "", l, u, d, f, p = this._mappings.toArray(), m = 0, h = p.length; m < h; m++) {
			if (u = p[m], l = "", u.generatedLine !== r) {
				e = 0;
				var ee = u.generatedLine - r;
				l += ee === 1 ? ";" : ";".repeat(ee), r = u.generatedLine;
			} else if (m > 0) {
				if (!n.compareByGeneratedPositionsInflated(u, p[m - 1])) continue;
				l += ",";
			}
			l += t.encode(u.generatedColumn - e), e = u.generatedColumn, u.source != null && (f = this._sources.indexOf(u.source), l += t.encode(f - s), s = f, l += t.encode(u.originalLine - 1 - a), a = u.originalLine - 1, l += t.encode(u.originalColumn - i), i = u.originalColumn, u.name != null && (d = this._names.indexOf(u.name), l += t.encode(d - o), o = d)), c += l;
		}
		return c;
	}, a.prototype._generateSourcesContent = function(e, t) {
		return e.map(function(e) {
			if (!this._sourcesContents) return null;
			t != null && (e = n.relative(t, e));
			var r = n.toSetString(e);
			return Object.prototype.hasOwnProperty.call(this._sourcesContents, r) ? this._sourcesContents[r] : null;
		}, this);
	}, a.prototype.toJSON = function() {
		var e = {
			version: this._version,
			sources: this._sources.toArray(),
			names: this._names.toArray(),
			mappings: this._serializeMappings()
		};
		return this._file != null && (e.file = this._file), this._sourceRoot != null && (e.sourceRoot = this._sourceRoot), this._sourcesContents && (e.sourcesContent = this._generateSourcesContent(e.sources, e.sourceRoot)), e;
	}, a.prototype.toString = function() {
		return JSON.stringify(this.toJSON());
	}, e.SourceMapGenerator = a;
})))(), n6 = /* @__PURE__ */ new Set([
	"Atrule",
	"Selector",
	"Declaration"
]);
function r6(e) {
	let t = new t6.SourceMapGenerator(), n = {
		line: 1,
		column: 0
	}, r = {
		line: 0,
		column: 0
	}, i = {
		line: 1,
		column: 0
	}, a = { generated: i }, o = 1, s = 0, c = !1, l = e.node;
	e.node = function(e) {
		if (e.loc && e.loc.start && n6.has(e.type)) {
			let l = e.loc.start.line, u = e.loc.start.column - 1;
			(r.line !== l || r.column !== u) && (r.line = l, r.column = u, n.line = o, n.column = s, c && (c = !1, n.line !== i.line || n.column !== i.column) && t.addMapping(a), c = !0, t.addMapping({
				source: e.loc.source,
				original: r,
				generated: n
			}));
		}
		l.call(this, e), c && n6.has(e.type) && (i.line = o, i.column = s);
	};
	let u = e.emit;
	e.emit = function(e, t, n) {
		for (let t = 0; t < e.length; t++) e.charCodeAt(t) === 10 ? (o++, s = 0) : s++;
		u(e, t, n);
	};
	let d = e.result;
	return e.result = function() {
		return c && t.addMapping(a), {
			css: d(),
			map: t
		};
	}, e;
}
// ../../node_modules/css-tree/lib/generator/token-before.js
var i6 = /* @__PURE__ */ e({
	safe: () => f6,
	spec: () => d6
}), a6 = 43, o6 = 45, s6 = (e, t) => (e === 9 && (e = t), typeof e == "string" && (e = Math.min(e.charCodeAt(0), 128) << 6), e << 1), c6 = [
	[1, 1],
	[1, 2],
	[1, 7],
	[1, 8],
	[1, "-"],
	[1, 10],
	[1, 11],
	[1, 12],
	[1, 15],
	[1, 21],
	[3, 1],
	[3, 2],
	[3, 7],
	[3, 8],
	[3, "-"],
	[3, 10],
	[3, 11],
	[3, 12],
	[3, 15],
	[4, 1],
	[4, 2],
	[4, 7],
	[4, 8],
	[4, "-"],
	[4, 10],
	[4, 11],
	[4, 12],
	[4, 15],
	[12, 1],
	[12, 2],
	[12, 7],
	[12, 8],
	[12, "-"],
	[12, 10],
	[12, 11],
	[12, 12],
	[12, 15],
	["#", 1],
	["#", 2],
	["#", 7],
	["#", 8],
	["#", "-"],
	["#", 10],
	["#", 11],
	["#", 12],
	["#", 15],
	["-", 1],
	["-", 2],
	["-", 7],
	["-", 8],
	["-", "-"],
	["-", 10],
	["-", 11],
	["-", 12],
	["-", 15],
	[10, 1],
	[10, 2],
	[10, 7],
	[10, 8],
	[10, 10],
	[10, 11],
	[10, 12],
	[10, "%"],
	[10, 15],
	["@", 1],
	["@", 2],
	["@", 7],
	["@", 8],
	["@", "-"],
	["@", 15],
	[".", 10],
	[".", 11],
	[".", 12],
	["+", 10],
	["+", 11],
	["+", 12],
	["/", "*"]
], l6 = c6.concat([
	[1, 4],
	[12, 4],
	[4, 4],
	[3, 21],
	[3, 5],
	[3, 16],
	[11, 11],
	[11, 12],
	[11, 2],
	[11, "-"],
	[22, 1],
	[22, 2],
	[22, 11],
	[22, 12],
	[22, 4],
	[22, "-"]
]);
function u6(e) {
	let t = new Set(e.map(([e, t]) => s6(e) << 16 | s6(t)));
	return function(e, n, r) {
		let i = s6(n, r), a = r.charCodeAt(0);
		return i | (a === o6 && n !== 1 && n !== 2 && n !== 15 || a === a6 ? t.has((e & 65534) << 16 | a << 7) : t.has((e & 65534) << 16 | i));
	};
}
var d6 = u6(c6), f6 = u6(l6), p6 = 92;
function m6(e, t) {
	if (typeof t == "function") {
		let n = null;
		e.children.forEach((e) => {
			n !== null && t.call(this, n), this.node(e), n = e;
		});
	} else e.children.forEach(this.node, this);
}
// ../../node_modules/css-tree/lib/generator/index.js
var Q = function(e) {
	let t = /* @__PURE__ */ new Map();
	for (let [n, r] of Object.entries(e.node)) typeof (r.generate || r) == "function" && t.set(n, r.generate || r);
	return function(e, n) {
		let r = "", i = 0, a = {
			node(e) {
				if (t.has(e.type)) t.get(e.type).call(o, e);
				else throw Error("Unknown node type: " + e.type);
			},
			tokenBefore: f6,
			token(e, t, n) {
				i = this.tokenBefore(i, e, t), !n && i & 1 && this.emit(" ", 13, !0), this.emit(t, e, !1), e === 9 && t.charCodeAt(0) === p6 && this.emit("\n", 13, !0);
			},
			emit(e) {
				r += e;
			},
			result() {
				return r;
			}
		};
		n && (typeof n.decorator == "function" && (a = n.decorator(a)), n.sourceMap && (a = r6(a)), n.mode in i6 && (a.tokenBefore = i6[n.mode]));
		let o = {
			node: (e) => a.node(e),
			children: m6,
			token: (e, t) => a.token(e, t),
			tokenize: (e) => lr(e, (t, n, r) => {
				a.token(t, e.slice(n, r), n !== 0);
			})
		};
		return a.node(e), a.result();
	};
}({ node: /* @__PURE__ */ e({
	AnPlusB: () => lo,
	Atrule: () => es,
	AtrulePrelude: () => os,
	AttributeSelector: () => tc,
	Block: () => fc,
	Brackets: () => _c,
	CDC: () => rl,
	CDO: () => sl,
	ClassSelector: () => pl,
	Combinator: () => iu,
	Comment: () => du,
	Condition: () => td,
	Declaration: () => ef,
	DeclarationList: () => uf,
	Dimension: () => hf,
	Feature: () => rp,
	FeatureFunction: () => lp,
	FeatureRange: () => nm,
	Function: () => cm,
	GeneralEnclosed: () => pm,
	Hash: () => eh,
	IdSelector: () => uh,
	Identifier: () => ah,
	Layer: () => gh,
	LayerList: () => rg,
	MediaQuery: () => cg,
	MediaQueryList: () => pg,
	NestingSelector: () => t_,
	Nth: () => a_,
	Number: () => u_,
	Operator: () => h_,
	Parentheses: () => n1,
	Percentage: () => s1,
	PseudoClassSelector: () => p1,
	PseudoElementSelector: () => t0,
	Ratio: () => c0,
	Raw: () => p0,
	Rule: () => rv,
	Scope: () => cv,
	Selector: () => pv,
	SelectorList: () => ty,
	String: () => dy,
	StyleSheet: () => t2,
	SupportsDeclaration: () => o2,
	TypeSelector: () => m2,
	UnicodeRange: () => c4,
	Url: () => n3,
	Value: () => s3,
	WhiteSpace: () => p3
}) }), { hasOwnProperty: h6 } = Object.prototype, g6 = function() {};
function _6(e) {
	return typeof e == "function" ? e : g6;
}
function eb(e, t) {
	return function(n, r, i) {
		n.type === t && e.call(this, n, r, i);
	};
}
function tb(e, t) {
	let n = t.structure, r = [];
	for (let e in n) {
		if (h6.call(n, e) === !1) continue;
		let t = n[e], i = {
			name: e,
			type: !1,
			nullable: !1
		};
		Array.isArray(t) || (t = [t]);
		for (let e of t) e === null ? i.nullable = !0 : typeof e == "string" ? i.type = "node" : Array.isArray(e) && (i.type = "list");
		i.type && r.push(i);
	}
	return r.length ? {
		context: t.walkContext,
		fields: r
	} : null;
}
function nb(e) {
	let t = {};
	for (let n in e.node) if (h6.call(e.node, n)) {
		let r = e.node[n];
		if (!r.structure) throw Error("Missed `structure` field in `" + n + "` node type definition");
		t[n] = tb(n, r);
	}
	return t;
}
function rb(e, t) {
	let n = e.fields.slice(), r = e.context, i = typeof r == "string";
	return t && n.reverse(), function(e, a, o, s) {
		let c;
		i && (c = a[r], a[r] = e);
		for (let r of n) {
			let n = e[r.name];
			if (!r.nullable || n) {
				if (r.type === "list") {
					if (t ? n.reduceRight(s, !1) : n.reduce(s, !1)) return !0;
				} else if (o(n)) return !0;
			}
		}
		i && (a[r] = c);
	};
}
function ib({ StyleSheet: e, Atrule: t, Rule: n, Block: r, DeclarationList: i }) {
	return {
		Atrule: {
			StyleSheet: e,
			Atrule: t,
			Rule: n,
			Block: r
		},
		Rule: {
			StyleSheet: e,
			Atrule: t,
			Rule: n,
			Block: r
		},
		Declaration: {
			StyleSheet: e,
			Atrule: t,
			Rule: n,
			Block: r,
			DeclarationList: i
		}
	};
}
// ../../node_modules/css-tree/lib/walker/index.js
var $ = function(e) {
	let t = nb(e), n = {}, r = {}, i = Symbol("break-walk"), a = Symbol("skip-node");
	for (let e in t) h6.call(t, e) && t[e] !== null && (n[e] = rb(t[e], !1), r[e] = rb(t[e], !0));
	let o = ib(n), s = ib(r), c = function(e, c) {
		function l(e, t, n) {
			let r = u.call(m, e, t, n);
			return r === i || r !== a && !!(f.hasOwnProperty(e.type) && f[e.type](e, m, l, p) || d.call(m, e, t, n) === i);
		}
		let u = g6, d = g6, f = n, p = (e, t, n, r) => e || l(t, n, r), m = {
			break: i,
			skip: a,
			root: e,
			stylesheet: null,
			atrule: null,
			atrulePrelude: null,
			rule: null,
			selector: null,
			block: null,
			declaration: null,
			function: null
		};
		if (typeof c == "function") u = c;
		else if (c && (u = _6(c.enter), d = _6(c.leave), c.reverse && (f = r), c.visit)) {
			if (o.hasOwnProperty(c.visit)) f = c.reverse ? s[c.visit] : o[c.visit];
			else if (!t.hasOwnProperty(c.visit)) throw Error("Bad value `" + c.visit + "` for `visit` option (should be: " + Object.keys(t).sort().join(", ") + ")");
			u = eb(u, c.visit), d = eb(d, c.visit);
		}
		if (u === g6 && d === g6) throw Error("Neither `enter` nor `leave` walker handler is set or both aren't a function");
		l(e);
	};
	return c.break = i, c.skip = a, c.find = function(e, t) {
		let n = null;
		return c(e, function(e, r, a) {
			if (t.call(this, e, r, a)) return n = e, i;
		}), n;
	}, c.findLast = function(e, t) {
		let n = null;
		return c(e, {
			reverse: !0,
			enter(e, r, a) {
				if (t.call(this, e, r, a)) return n = e, i;
			}
		}), n;
	}, c.findAll = function(e, t) {
		let n = [];
		return c(e, function(e, r, i) {
			t.call(this, e, r, i) && n.push(e);
		}), n;
	}, c;
}({ node: /* @__PURE__ */ e({
	AnPlusB: () => eo,
	Atrule: () => uo,
	AtrulePrelude: () => ts,
	AttributeSelector: () => ss,
	Block: () => nc,
	Brackets: () => pc,
	CDC: () => el,
	CDO: () => il,
	ClassSelector: () => cl,
	Combinator: () => ml,
	Comment: () => au,
	Condition: () => fu,
	Declaration: () => rd,
	DeclarationList: () => rf,
	Dimension: () => df,
	Feature: () => gf,
	FeatureFunction: () => ip,
	FeatureRange: () => up,
	Function: () => rm,
	GeneralEnclosed: () => lm,
	Hash: () => mm,
	IdSelector: () => oh,
	Identifier: () => th,
	Layer: () => dh,
	LayerList: () => _h,
	MediaQuery: () => ig,
	MediaQueryList: () => lg,
	NestingSelector: () => mg,
	Nth: () => n_,
	Number: () => o_,
	Operator: () => d_,
	Parentheses: () => g_,
	Percentage: () => r1,
	PseudoClassSelector: () => c1,
	PseudoElementSelector: () => m1,
	Ratio: () => n0,
	Raw: () => l0,
	Rule: () => m0,
	Scope: () => iv,
	Selector: () => lv,
	SelectorList: () => mv,
	String: () => sy,
	StyleSheet: () => fy,
	SupportsDeclaration: () => n2,
	TypeSelector: () => s2,
	UnicodeRange: () => h2,
	Url: () => _4,
	Value: () => r3,
	WhiteSpace: () => c3
}) }), ab = /* @__PURE__ */ RegExp("--(?:pc-color-|pc-radius-base|background|foreground|card|popover|primary|secondary|muted|accent|destructive|border|input|ring|sidebar|chart-[1-5]|radius)[-a-z0-9]*\\s*:");
function ob(e, t, n = "document", r = 1) {
	if (!e.trim() || t === ":root" && !ab.test(e) && !/\bvar\(/i.test(e)) return {
		cssText: e,
		fontFamilies: /* @__PURE__ */ new Map()
	};
	let i = Z(e, { parseCustomProperty: !1 }), a = {};
	r === 1 && $(i, {
		visit: "Declaration",
		enter(e) {
			if (!ce(e.property)) return;
			let t = Q(e.value).trim();
			t && (a[e.property] = t);
		}
	});
	let o = r === 2 ? 2 : oe(a), s = /* @__PURE__ */ new WeakSet();
	if ($(i, {
		visit: "Rule",
		enter(e) {
			let t = {}, r = {};
			if (e.block.children.forEach((e) => {
				e.type === "Declaration" && (!r[e.property] || e.important) && (t[e.property] = Q(e.value), r[e.property] = !!e.important);
			}), !Object.keys(t).some(ce)) return;
			let i = fe(r, o);
			Object.hasOwn(i, "--pc-color-muted") || i[Object.hasOwn(i, "--pc-color-surface-weaker") ? "--pc-color-surface-weaker" : "--pc-color-neutral"] && (i["--pc-color-muted"] = !0);
			for (let [e, t] of Object.entries(se)) i[e] && !Object.hasOwn(i, t) && (i[t] = !0);
			let a = de(t, n, o);
			o === 1 && e.block.children.forEach((e, t, n) => {
				e.type === "Declaration" && Object.hasOwn(me, e.property) && n.remove(t);
			});
			for (let [n, c] of Object.entries(a)) {
				let a = o === 1 && Object.hasOwn(me, n);
				if (!a && t[n] === c) continue;
				let l = /^var\((--[a-z0-9-]+)\)$/.exec(String(c))?.[1], u = i[n] || !a && r[n] || l && i[l], d = Z(`${n}:${String(c)}${u ? "!important" : ""}`, { context: "declaration" });
				d.type === "Declaration" && (s.add(d), e.block.children.appendData(d));
			}
		}
	}), $(i, {
		visit: "Declaration",
		enter(e) {
			if (s.has(e)) return;
			let t = Q(e.value), n = le(t, o);
			if (n === t) return;
			let r = Z(`${e.property}:${n}`, { context: "declaration" });
			r.type === "Declaration" && (e.value = r.value);
		}
	}), t === ":root") return {
		cssText: Q(i),
		fontFamilies: /* @__PURE__ */ new Map()
	};
	let c = `:where(${t})`, l = t.replace(/[^a-zA-Z0-9_-]/g, ""), u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Map(), f = /* @__PURE__ */ new Set(), p = /* @__PURE__ */ new Set(), m = /* @__PURE__ */ new Map(), h = (e, t) => {
		$(Z(e, { context: "value" }), (e) => {
			if (e.type !== "Function" || e.name !== "var") return;
			let n = e.children.first;
			n?.type === "Identifier" && t.add(n.name);
		});
	}, ee = (e) => /^(?:font|font-family)$/.test(e) || /^(?:--pc-.*font.*family|--hf-font-family)$/.test(e), te = (e) => /^(?:-webkit-)?animation(?:-name)?$/.test(e);
	$(i, {
		visit: "Declaration",
		enter(e) {
			let t = Q(e.value);
			if (e.property.startsWith("--")) {
				let n = m.get(e.property) ?? [];
				n.push(t), m.set(e.property, n);
			}
			ee(e.property) && h(t, f), te(e.property) && h(t, p);
		}
	});
	for (let e of [f, p]) for (let t of e) for (let n of m.get(t) ?? []) h(n, e);
	$(i, {
		visit: "Atrule",
		enter(e) {
			if (/^(?:-webkit-)?keyframes$/i.test(e.name) && e.prelude) {
				let t = Q(e.prelude), n = `pc-${l}-${t}`;
				u.set(t, n);
				let r = Z(n, {
					context: "atrulePrelude",
					atrule: e.name
				});
				r.type === "AtrulePrelude" && (e.prelude = r);
			}
			e.name === "font-face" && e.block && e.block.children.forEach((e) => {
				if (e.type !== "Declaration" || e.property !== "font-family") return;
				let t = Q(e.value).replace(/^["']|["']$/g, ""), n = `pc-${l}-${t}`;
				d.set(t, n);
				let r = Z(JSON.stringify(n), { context: "value" });
				r.type === "Value" && (e.value = r);
			});
		}
	});
	let ne = (e) => ($(e, (e) => {
		if (!(e.type === "PseudoClassSelector" && e.name === "root" || e.type === "TypeSelector" && /^(?:html|body)$/i.test(e.name) || e.type === "ClassSelector" && ["pc-cashier", "pc-cashier__root"].includes(e.name))) return;
		let n = Z(t, { context: "selector" });
		n.type === "Selector" && n.children.first && Object.assign(e, n.children.first);
	}), Q(e));
	return $(i, {
		visit: "Rule",
		enter(e) {
			if (this.atrule && /keyframes$/i.test(this.atrule.name) || this.rule || e.prelude.type !== "SelectorList") return;
			let t = Z(e.prelude.children.toArray().flatMap((e) => {
				let t = "";
				if (e.type === "Selector") {
					let n = !1;
					e.children.forEach((e, r, i) => {
						e.type === "PseudoElementSelector" && (n = !0), n && (t += Q(e), i.remove(r));
					});
				}
				let n = ne(e);
				if (n === ".dark") {
					let e = "[data-pc-colour-mode=\"dark\"]";
					return [`${c}:is(.dark,${e})${t}`, `:is(.dark,${e}) ${c}:not([data-pc-colour-mode="light"])${t}`];
				}
				return [`${c}:is(${n || "*"})${t}`, `${c} :is(${n || "*"})${t}`];
			}).join(","), { context: "selectorList" });
			t.type === "SelectorList" && (e.prelude = t);
		}
	}), $(i, {
		visit: "Declaration",
		enter(e) {
			let t;
			(te(e.property) || p.has(e.property)) && (t = u);
			let n = ee(e.property) || f.has(e.property);
			if (n && (t = d), !t?.size) return;
			if (n) {
				let n = Z(sb(Q(e.value), t), { context: "value" });
				n.type === "Value" && (e.value = n);
				return;
			}
			let r = t, i = e.value.type === "Raw" ? Z(e.value.value, { context: "value" }) : e.value;
			$(i, (e) => {
				e.type === "Identifier" && (e.name = r.get(e.name) ?? e.name), e.type === "String" && (e.value = r.get(e.value) ?? e.value);
			}), i.type === "Value" && (e.value = i);
		}
	}), {
		cssText: Q(i),
		fontFamilies: d
	};
}
function sb(e, t) {
	if (!t.size) return e;
	let n = Z(e, { context: "value" });
	if (n.type !== "Value") return e;
	let r = new Map(Array.from(t, ([e, t]) => [e.toLowerCase(), t]));
	return n.children.forEach((e, t, n) => {
		if (e.type === "String") {
			e.value = r.get(e.value.toLowerCase()) ?? e.value;
			return;
		}
		if (e.type !== "Identifier") return;
		let i = e.name, a = t.next, o = t, s = r.get(i.toLowerCase());
		for (; a?.data.type === "Identifier";) {
			i += ` ${a.data.name}`;
			let e = r.get(i.toLowerCase());
			e && (s = e, o = a), a = a.next;
		}
		if (s) {
			for (; t.next && o !== t;) {
				let e = t.next;
				if (n.remove(e), e === o) break;
			}
			Object.assign(e, {
				type: "String",
				value: s
			});
		}
	}), Q(n);
}
function cb(e, t, n, r) {
	if (!t.trim()) return e;
	let { fontFamilies: i } = ob(t, r), a = new Map(i), o = n.replace(/[^a-zA-Z0-9_-]/g, "");
	for (let [e, t] of i) a.set(`pc-${o}-${e}`, t);
	return sb(e, a);
}
// ../ui-foundation/src/lib/theme/serialiseBrandCss.ts
var lb = ":root", ub = /@import\b/iu, db = /url\(\s*(['"]?)(.*?)\1\s*\)/giu, fb = /url\(/iu, pb = /\\/u, mb = /[{}<>]|\/\*|\*\/|@/u, hb = /[{}<>]|\/\*|\*\//u, gb = /^-?[_a-zA-Z][-_a-zA-Z0-9]*$/, _b = /^--[-_a-zA-Z0-9]+$/, e8 = (e) => _b.test(e) || gb.test(e), t8 = (e) => e.replace(/[A-Z]/g, (e) => `-${e.toLowerCase()}`), n8 = (e) => {
	if (ub.test(e)) throw Error("brand.css rejects @import rules.");
}, r8 = (e) => {
	db.lastIndex = 0;
	for (let t of e.matchAll(db)) {
		let e = t[2].trim();
		if (e.length > 0 && !e.startsWith("data:") && !e.startsWith("#")) throw Error("brand.css rejects external url(...) fetches.");
	}
	if (db.lastIndex = 0, fb.test(e.replace(db, ""))) throw Error("brand.css rejects external url(...) fetches.");
}, i8 = (e, t) => {
	if (pb.test(e)) throw Error(`brand.css rejects CSS escape sequences in ${t}.`);
}, a8 = (e) => {
	if (mb.test(e)) throw Error("brand.css rejects selector keys containing block delimiters, HTML characters, comments, or at-rules.");
}, o8 = (e) => {
	if (hb.test(e)) throw Error("brand.css rejects declaration values containing block delimiters, HTML characters, or comments.");
}, s8 = (e, t, n = !0, r = !1) => {
	if (i8(e, "declaration names"), !e8(e)) return null;
	let i = String(t).trim();
	if (!i) return null;
	n8(i), i8(i, "declaration values"), r8(i), o8(i);
	let a = t8(e), o = `${a}:${i};`;
	if (!n || !a.startsWith("--pc-color-input-")) return o;
	let s = a.slice(17), c = `${o}--_pc-explicit-input-${s}:${i};`;
	return r && (s === "border" || s === "border-hover") ? `${c}--_pc-explicit-card-input-${s}:${i};` : c;
}, c8 = (e, t) => {
	let n = e.trim();
	return n8(n), i8(n, "selector keys"), r8(n), a8(n), n ? n.includes("&") ? n.replaceAll("&", t) : `:where(${t}) ${n}` : "";
}, l8 = (e) => {
	let t = [], n = 0, r = 0, i = 0, a = null;
	for (let o = 0; o < e.length; o += 1) {
		let s = e[o], c = o > 0 ? e[o - 1] : "";
		a ? s === a && c !== "\\" && (a = null) : s === "\"" || s === "'" ? a = s : s === "[" ? r += 1 : s === "]" ? r = Math.max(0, r - 1) : s === "(" ? i += 1 : s === ")" ? i = Math.max(0, i - 1) : s === "," && r === 0 && i === 0 && (t.push(e.slice(n, o)), n = o + 1);
	}
	return t.push(e.slice(n)), t;
}, u8 = (e, t) => l8(e).map((e) => c8(e, t)).filter(Boolean).join(","), d8 = (e, t = {}) => {
	if (!e) return "";
	let n = t.scopeSelector ?? lb;
	a8(n);
	let r = [], i = t.themeTokenVersion === 2 || Object.values(e).some((e) => e && oe(e) === 2) ? 2 : 1;
	for (let [a, o] of Object.entries(e)) {
		let e = u8(a, n);
		if (!e || !o) continue;
		let s = Object.fromEntries(Object.entries(o).filter((e) => typeof e[1] == "string" || typeof e[1] == "number")), c = Object.keys(s).some(ce) ? de(s, t.scope, i) : fe(s, i), l = Object.entries(c).map(([e, t]) => s8(e, t, Object.hasOwn(s, e) || Object.hasOwn(s, "--pc-color-input"), Object.hasOwn(s, e))).filter((e) => e !== null).join("");
		l && r.push(`${e}{${l}}`);
	}
	return r.join("\n");
}, f8 = ":root", p8 = {
	...Object.fromEntries(Object.entries(v).map(([e, t]) => [t.replace(/^pc-ui__/u, ""), t]).filter(([e]) => e !== "field")),
	input: v.field,
	toggle: v.field
}, m8 = Object.keys(p8).sort((e, t) => t.length - e.length), h8 = ue.filter((e) => e !== "default"), g8 = [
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
], _8 = [...h8, ...g8], ex = RegExp(`^--pc-(color|space|size|radius|shadow|font|motion|opacity|z)-(${m8.join("|")})-(${_8.join("|")})-([a-z0-9]+(?:-[a-z0-9]+)*)$`, "u"), tx = RegExp(`^--pc-(?:color|space|size|radius|shadow|font|motion|opacity|z)-(${m8.join("|")})(?:-[a-z0-9]+(?:-[a-z0-9]+)*)?$`, "u"), nx = {
	"--pc-font-line-height-input": v.field,
	"--pc-font-size-input": v.field,
	"--pc-size-checkbox": v.field
}, rx = (e) => typeof e == "string" ? e.trim() : "", ix = (e, t, n) => {
	let r = [`:where(${e}) .${t}[data-theme="${n}"]`, `:where(${e}) [data-theme="${n}"] .${t}:not([data-theme])`];
	return t === v.field ? r.join(",") : [
		...r,
		`:where(${e}) .${t}[data-pc-variant="${n}"]`,
		`:where(${e}) [data-pc-variant="${n}"] .${t}:not([data-pc-variant])`
	].join(",");
}, ax = (e, t, n, r) => e === "color" && t === "input" && n === "danger" && r === "border" ? "--pc-color-input-invalid-border" : e === "color" && t === "input" && n === "danger" && r === "focus-ring" ? "--pc-color-input-invalid-focus-ring" : `--pc-${e}-${t}-${r}`, ox = (e, t = {}) => {
	let n = t.scopeSelector ?? f8, r = /* @__PURE__ */ new Map();
	for (let t of Object.keys(e)) {
		let e = ex.exec(t);
		if (!e) continue;
		let [, i, a, o, s] = e, c = p8[a];
		if (!c) continue;
		let l = ix(n, c, o), u = ax(i, a, o, s), d = [`${u}:var(${t});`];
		i === "color" && a === "input" && d.push(`--_pc-explicit-input-${u.slice(17)}:var(${t});`), i === "color" && a === "panel" && s === "foreground" && d.push(`--pc-resolved-theme-foreground:var(${t});`, `--pc-color-foreground-muted:color-mix(in srgb,var(${t}) 75%,transparent 25%);`);
		let f = r.get(l) ?? [];
		f.push(...d), r.set(l, f);
	}
	return Array.from(r.entries()).map(([e, t]) => `${e}{${t.join("")}}`).join("\n");
}, sx = (e, t = {}) => {
	let n = t.scopeSelector ?? f8, r = /* @__PURE__ */ new Map(), i = {};
	for (let [t, a] of Object.entries(e)) {
		if (typeof a != "string" && typeof a != "number" || ex.test(t)) continue;
		let e = tx.exec(t)?.[1], o = nx[t] ?? (e ? p8[e] : void 0);
		if (!o) continue;
		let s = s8(t, a, !1);
		if (!s) continue;
		t.startsWith("--pc-color-input-") && (i[`--_pc-explicit-input-${t.slice(17)}`] = String(a).trim());
		let c = `:where(${n}) .${o}`, l = r.get(c) ?? [];
		l.push(s), r.set(c, l);
	}
	let a = Object.entries(i).map(([e, t]) => `${e}:${t};`).join("");
	return {
		cssText: [...a ? [`:where(${n}){${a}}`] : [], ...Array.from(r.entries()).map(([e, t]) => `${e}{${t.join("")}}`)].join("\n"),
		inputOverrides: i
	};
}, cx = (e, t = {}) => {
	let n = {
		...gt(_(e ?? void 0), t),
		...gt(e, t)
	}, r = oe({
		...n,
		themeTokenVersion: e?.themeTokenVersion
	});
	r === 1 && _t(n, t.neutralTextFallback);
	let i = de(n, t.scope, r, e?.css || e?.cssUrl || t.cssUrlText ? "stylesheet" : "variables"), a = ob(rx(t.cssUrlText), t.scopeSelector ?? f8, t.scope, r), o = a.cssText;
	for (let e of Object.keys(i)) {
		let t = i[e];
		typeof t == "string" && /font.?family|^--pc-font-.*-family$/i.test(e) && Object.assign(i, { [e]: sb(t, a.fontFamilies) });
	}
	let s = fe(n, r), { cssText: c, inputOverrides: l } = sx(Object.fromEntries(Object.keys(s).map((e) => [e, i[e]])), { scopeSelector: t.scopeSelector });
	return t.includeInlineInputOverrides && Object.assign(i, l), {
		variables: i,
		cssText: [
			o,
			c,
			ox(i, { scopeSelector: t.scopeSelector }),
			d8(e?.css, {
				scopeSelector: t.scopeSelector,
				scope: t.scope,
				themeTokenVersion: r
			})
		].filter(Boolean).join("\n"),
		brand: e ?? null
	};
}, lx = cx;
export { Q as a, $ as i, lx as n, Z as o, cb as r, ct as s, cx as t };
