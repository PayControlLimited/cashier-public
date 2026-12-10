/* CASHIER_CORE_CRYPTO_SELECT=0 */
import { r as e } from "./rolldown-runtime-Cbv8sVBq.js";
import { a as t, c as n, d as r, i, n as a, o, t as s } from "./formik-5bP8yN_u.js";
import { vt as c } from "./purchase-BkVpFFS4.js";
import { I as l, J as u, U as d, Z as f, a as p, n as m, q as h, r as g, t as _ } from "./previewScope-DbvfD39K.js";
import { Ai as v, R as ee } from "./icons-B55ve3oS.js";
import "./cashierFormLayout-CiG1m80d.js";
import { useMemo as y, useState as b } from "react";
import { jsx as x, jsxs as S } from "react/jsx-runtime";
// ../ui/src/lib/CashierLivePreviewRenderer.tsx
var C = /* @__PURE__ */ e(o(), 1), w = [
	"default",
	"dark",
	"compact-default",
	"compact-dark"
], T = "pan", E = "expiryDate", D = "csc", O = "saveAccount", k = /* @__PURE__ */ new Set([
	T,
	E,
	D
]), A = [
	T,
	E,
	D
], j = /* @__PURE__ */ new Set([
	"holderName",
	"accountHolder",
	"cardholderName"
]), M = "/logos/payment-types", N = "http://localhost:8099", P = "brandless", F = /\D/g, I = [
	4,
	8,
	12
], L = 19, R = 4, z = 4, B = (e, t) => {
	let n = e.replace(F, "");
	return t === void 0 ? n : n.slice(0, t);
}, V = (e, t) => {
	if (!e) return "";
	let n = [], r = 0;
	for (let i of t) i <= r || i >= e.length || (n.push(e.slice(r, i)), r = i);
	return n.push(e.slice(r)), n.filter(Boolean).join(" ");
}, H = (e) => {
	let t = (0, C.default)(e).at(0), n = [L], r = I;
	t && (t.lengths.length > 0 && (n = t.lengths), t.gaps.length > 0 && (r = t.gaps));
	let i = Math.max(...n);
	return {
		gaps: r,
		maxLength: i
	};
}, te = {
	formatDisplayValue: (e) => {
		let { gaps: t, maxLength: n } = H(e);
		return V(B(e, n), t);
	},
	parseUserInput: (e) => {
		let t = B(e), { maxLength: n } = H(t);
		return t.slice(0, n);
	}
}, ne = {
	formatDisplayValue: (e) => {
		let t = B(e, R);
		return t.length <= 2 ? t : `${t.slice(0, 2)}/${t.slice(2)}`;
	},
	parseUserInput: (e) => B(e, R)
}, re = {
	formatDisplayValue: (e) => B(e, z),
	parseUserInput: (e) => B(e, z)
}, U = (e) => e === "default" || e === "compact-default" ? "light" : "dark", W = (e) => U(e) === "dark" ? "bg-black text-[var(--pc-resolved-theme-surface)]" : "bg-white text-[var(--pc-resolved-theme-foreground)]", G = (e) => {
	let t = c(e?.key);
	return t ? {
		key: t,
		type: e?.type ?? "info",
		orientation: e?.orientation === "top" ? "top" : "bottom"
	} : null;
}, K = (e) => e?.orientation === "top", q = (e) => e === "info" ? "info" : e === "warning" ? "warning" : e === "positive" ? "success" : e === "negative" ? "danger" : e === "unknown" ? "unknown" : "neutral", J = ({ notification: e }) => /* @__PURE__ */ x(p, {
	variant: q(e.type),
	message: e.key
}), Y = (e) => e.flatMap((e) => {
	let t = c(e.id);
	return t ? [{
		id: t,
		label: typeof e.label == "string" && e.label.trim() ? e.label : t,
		type: c(e.type) || "text",
		required: e.required === !0,
		validation: e.validation,
		previewError: typeof e.previewError == "string" ? e.previewError : void 0,
		placeholder: typeof e.placeholder == "string" ? e.placeholder : void 0,
		options: e.options,
		notification: G(e.notification)
	}] : [];
}), ie = (e) => e.replace(/\/+$/, ""), ae = () => {
	let e = globalThis.__cdnBaseUrl?.trim();
	if (e) return `${ie(e)}${M}`;
	if (typeof window < "u") {
		let e = window.location.hostname.trim().toLowerCase();
		return e === "localhost" || e === "127.0.0.1" || e === "::1" ? `${N}${M}` : `${window.location.origin}${M}`;
	}
	return M;
}, oe = (e) => {
	if (!e || !a.has(e)) return null;
	let t = ae();
	return {
		default: `${t}/${e}.svg`,
		dark: `${t}/${e}-dark.svg`
	};
}, X = (e, t, n) => e === T || e !== D && e !== E ? "col-span-2" : t === n ? "col-span-1" : "col-span-2", se = (e, t) => {
	let n = e.findIndex((e) => k.has(e.id));
	if (n < 0) return {
		fieldsBeforeCard: [...e],
		cardFields: [],
		detailsField: null,
		footerField: null,
		fieldsAfterCard: [],
		shouldUseCreditCardLayout: !1
	};
	let r = new Map(e.map((e) => [e.id, e])), i = A.flatMap((e) => {
		let t = r.get(e);
		return t ? [t] : [];
	}), a = t && i.length > 0, o = new Set(i.map((e) => e.id)), s = [], c = [], l = null, u = null;
	return e.forEach((e, t) => {
		o.has(e.id) || (a && e.id === O && !u ? u = e : a && !l && j.has(e.id) ? l = e : t < n ? s.push(e) : c.push(e));
	}), {
		fieldsBeforeCard: s,
		cardFields: i,
		detailsField: l,
		footerField: u,
		fieldsAfterCard: c,
		shouldUseCreditCardLayout: a
	};
}, ce = (e) => w.flatMap((t) => {
	let n = w.some((t) => {
		let n = e?.[t];
		return typeof n == "string" && n.trim().length > 0;
	});
	return !e || !n ? [] : [{
		variant: t,
		logo: e
	}];
}), Z = (e) => e.type === "checkbox" ? !1 : e.type === "select" ? e.options?.[0]?.value ?? "" : "", Q = (e, t) => {
	let n = K(e.notification) ? e.notification : null, r = e.notification && !n ? e.notification : null;
	return /* @__PURE__ */ S("div", {
		"data-pc-ui": "",
		className: v("flex w-full flex-col gap-2", t),
		children: [
			n && /* @__PURE__ */ x("div", {
				"data-pc-ui": "",
				children: /* @__PURE__ */ x(J, { notification: n })
			}),
			/* @__PURE__ */ x(le, { field: e }),
			r && /* @__PURE__ */ x("div", {
				"data-pc-ui": "",
				children: /* @__PURE__ */ x(J, { notification: r })
			})
		]
	}, e.id);
};
function le({ field: e }) {
	let t = e.type === "checkbox", n = e.type === "select", i = e.id === "amount", a = e.id === T, o = e.id === E, c = e.id === D, l, u;
	a ? (l = te, u = "cc-number") : o ? (l = ne, u = "cc-exp") : c && (l = re, u = "cc-csc");
	let d = "input";
	t ? d = "toggle" : n && (d = "select");
	let { value: f, control: p } = s({
		name: e.id,
		kind: d,
		required: e.required,
		validation: e.validation,
		error: e.previewError
	}), m = {
		...p,
		label: e.label,
		placeholder: t ? void 0 : e.placeholder,
		reserveMessageSpace: !1
	};
	if (d === "toggle") return /* @__PURE__ */ x(r, {
		kind: "toggle",
		control: {
			...m,
			checked: !!f
		}
	});
	let h = typeof f == "string" || typeof f == "number" ? f : "";
	return d === "select" ? /* @__PURE__ */ x(r, {
		kind: "select",
		control: {
			...m,
			value: h
		},
		options: (e.options ?? []).flatMap((e) => {
			let t = e.value ?? "", n = e.label ?? t;
			return t || n ? [{
				value: t,
				label: n
			}] : [];
		})
	}) : /* @__PURE__ */ x(r, {
		kind: "input",
		control: {
			...m,
			value: h,
			autoComplete: u,
			formattingAdapter: l,
			inputMode: i || l ? "numeric" : void 0,
			pattern: i ? "[0-9]*" : void 0,
			maxLength: c ? z : void 0,
			type: i ? "text" : e.type
		}
	});
}
function $({ fields: e = [], notifications: r = [], notificationsContainerClassName: a, logo: o = null, uiCardBrand: s = !0, uiTheme: c, colourMode: u, brandlessCardShellTheme: p, emptyFieldsMessage: h = "No fields configured yet.", embedded: b = !1 }) {
	let { id: C, container: w, setContainer: O, scopeSelector: k } = _(), A = y(() => g(c, { scopeSelector: k }), [c, k]), j = A.variables, M = y(() => Y(e), [e]), N = y(() => r.flatMap((e) => {
		let t = G(e);
		return t ? [t] : [];
	}), [r]), P = y(() => N.filter(K), [N]), F = y(() => N.filter((e) => !K(e)), [N]), I = y(() => ce(o), [o]), L = y(() => se(M, s), [M, s]), R = Object.keys(j).length > 0 ? j : void 0, z = y(() => M.reduce((e, t) => (e[t.id] = Z(t), e), {}), [M]);
	return /* @__PURE__ */ x(ee, {
		portalContainer: w,
		children: /* @__PURE__ */ S("section", {
			"data-pc-ui": "",
			ref: O,
			"data-pc-preview-instance": C,
			"data-pc-colour-mode": u,
			"data-testid": b ? void 0 : "cashier-live-preview",
			"data-theme": b ? void 0 : "default",
			style: R,
			className: v(m, "flex w-full max-w-full min-w-0 flex-col gap-2", !b && "@container rounded-[var(--pc-radius-lg)] bg-[var(--pc-resolved-theme-surface)]"),
			children: [
				A.cssText && /* @__PURE__ */ x("style", {
					"data-pc-ui": "",
					"data-slot": "cashier-live-preview-brand-css",
					children: A.cssText
				}),
				I.length > 0 && /* @__PURE__ */ x("section", {
					"data-pc-ui": "",
					className: "flex flex-col gap-2",
					children: /* @__PURE__ */ x("div", {
						"data-pc-ui": "",
						className: "grid grid-cols-1 gap-2 @lg:grid-cols-2",
						children: I.map(({ variant: e, logo: t }) => /* @__PURE__ */ x(f, {
							variant: "surface",
							size: "flush",
							children: /* @__PURE__ */ S("div", {
								"data-pc-ui": "",
								className: v("flex w-full items-center justify-between gap-2 rounded-[var(--pc-radius-lg)] px-3 py-2", W(e)),
								children: [/* @__PURE__ */ x("p", {
									"data-pc-ui": "",
									className: "text-sm leading-relaxed text-current",
									children: e
								}), /* @__PURE__ */ x(d, {
									seed: e,
									logo: t,
									layout: "list",
									compact: e.startsWith("compact-"),
									alt: `${e} logo`
								})]
							})
						}, e))
					})
				}),
				P.length > 0 && /* @__PURE__ */ x("section", {
					"data-pc-ui": "",
					className: "flex flex-col gap-2",
					children: /* @__PURE__ */ x("div", {
						"data-pc-ui": "",
						className: v("flex flex-col gap-2", a),
						children: P.map((e, t) => /* @__PURE__ */ x(J, { notification: e }, `${e.key}:${String(t)}`))
					})
				}),
				/* @__PURE__ */ x("section", {
					"data-pc-ui": "",
					className: "flex flex-col gap-2",
					children: M.length === 0 ? /* @__PURE__ */ x(f, {
						variant: "surface",
						size: "compact",
						children: /* @__PURE__ */ x("p", {
							"data-pc-ui": "",
							className: "text-sm text-[var(--pc-color-foreground-muted)]",
							children: h
						})
					}) : /* @__PURE__ */ x("div", {
						"data-pc-ui": "",
						className: "w-full min-w-0",
						children: /* @__PURE__ */ x(n, {
							initialValues: z,
							enableReinitialize: !0,
							onSubmit: () => void 0,
							children: ({ values: e }) => {
								let n = i(typeof e[T] == "string" ? e[T] : void 0), r = t(n) ?? p ?? "neutral", a = L.cardFields.some((e) => e.id === D), o = L.cardFields.some((e) => e.id === E);
								return /* @__PURE__ */ S("div", {
									"data-pc-ui": "",
									className: l,
									children: [
										L.fieldsBeforeCard.map((e) => Q(e)),
										L.cardFields.length > 0 && /* @__PURE__ */ x("div", {
											"data-pc-ui": "",
											className: "w-full",
											children: L.shouldUseCreditCardLayout ? /* @__PURE__ */ x(ue, {
												dataTheme: r,
												cardFields: /* @__PURE__ */ S("div", {
													"data-pc-ui": "",
													className: "grid grid-cols-2 items-start gap-x-[var(--pc-resolved-space-inline-gap,0.5rem)] gap-y-[var(--pc-resolved-space-stack-gap,0.75rem)]",
													children: [L.cardFields.map((e) => Q(e, X(e.id, a, o))), L.detailsField && Q(L.detailsField, "col-span-2")]
												}),
												footerField: L.footerField,
												brand: n,
												logo: oe(n)
											}) : /* @__PURE__ */ x("div", {
												"data-pc-ui": "",
												className: v("grid grid-cols-2 items-start gap-2"),
												children: L.cardFields.map((e) => Q(e, X(e.id, a, o)))
											})
										}),
										L.fieldsAfterCard.map((e) => Q(e))
									]
								});
							}
						})
					})
				}),
				F.length > 0 && /* @__PURE__ */ x("section", {
					"data-pc-ui": "",
					className: "flex flex-col gap-2",
					children: /* @__PURE__ */ x("div", {
						"data-pc-ui": "",
						className: v("flex flex-col gap-2", a),
						children: F.map((e, t) => /* @__PURE__ */ x(J, { notification: e }, `${e.key}:${String(t)}`))
					})
				})
			]
		})
	});
}
function ue({ dataTheme: e, cardFields: t, footerField: n, brand: r, logo: i }) {
	let [a, o] = b(null), s = u(a, void 0, "") ?? "default", c = n ? /* @__PURE__ */ x("div", {
		"data-pc-ui": "",
		className: "min-w-0 flex-1",
		children: Q(n)
	}) : null;
	return /* @__PURE__ */ x(h, {
		dataTheme: e,
		brandMotionKey: r ?? P,
		className: "min-h-0 md:min-h-0",
		cardFields: t,
		footer: (c || i) && /* @__PURE__ */ S("div", {
			"data-pc-ui": "",
			"data-slot": "cashier-live-preview-card-shell-footer-row",
			className: v("flex w-full min-w-0 items-end gap-3 pb-1.5", c ? "justify-between" : "justify-end px-0.5"),
			children: [c, /* @__PURE__ */ x(de, {
				brand: r,
				logo: i,
				logoTone: s,
				onThemeHostChange: o
			})]
		}),
		footerClassName: "w-full"
	});
}
function de({ brand: e, logo: t, logoTone: n, onThemeHostChange: r }) {
	let [i, a] = b({
		key: "",
		values: []
	}), o = [
		e,
		t?.default ?? "",
		t?.dark ?? "",
		n
	].join("|"), s = i.key === o ? i.values : [], c = (t ? [n === "dark" ? t.dark : t.default, n === "dark" ? t.default : t.dark].filter((e, t, n) => typeof e == "string" && e.length > 0 && n.indexOf(e) === t) : []).find((e) => !s.includes(e));
	return /* @__PURE__ */ x("div", {
		"data-pc-ui": "",
		ref: r,
		"data-slot": "cashier-live-preview-card-brand-footer",
		className: "flex h-7 w-[4.125rem] shrink-0 items-center justify-end overflow-hidden",
		children: c ? /* @__PURE__ */ x("img", {
			"data-pc-ui": "",
			src: c,
			alt: "",
			"aria-hidden": "true",
			className: v("block h-full w-full object-contain object-right", "pc-card-brand-logo-enter"),
			onError: () => {
				a((e) => {
					let t = e.key === o ? e.values : [];
					return t.includes(c) ? e.key === o ? e : {
						key: o,
						values: t
					} : {
						key: o,
						values: [...t, c]
					};
				});
			}
		}, c) : null
	});
}
export { $ as CashierLivePreview, $ as default };
