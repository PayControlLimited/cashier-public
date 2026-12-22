/* CASHIER_CORE_CRYPTO_SELECT=0 */
import { r as e } from "./rolldown-runtime-BiPK9o59.js";
import { a as t, c as n, d as r, i, m as a, n as o, o as s, p as c, t as l } from "./formik--40fvdKX.js";
import { Pt as u } from "./purchase-B-WxXpO3.js";
import { n as d, t as f } from "./cashierLivePreviewTheme-7_MbpW9m.js";
import { useMemo as p, useState as m } from "react";
import { c as h, f as g, h as _, r as v, t as y } from "./previewScope-BxjzohO3.js";
import { L as b, Oi as x } from "./useCopyToClipboard-BWwe7RKP.js";
import { jsx as S, jsxs as C } from "react/jsx-runtime";
// ../ui/src/lib/CashierLivePreviewRenderer.tsx
var w = /* @__PURE__ */ e(s(), 1), T = [
	"default",
	"dark",
	"compact-default",
	"compact-dark"
], E = "pan", D = "expiryDate", O = "csc", k = "saveAccount", A = /* @__PURE__ */ new Set([
	E,
	D,
	O
]), j = [
	E,
	D,
	O
], M = /* @__PURE__ */ new Set([
	"holderName",
	"accountHolder",
	"cardholderName"
]), N = "/logos/payment-types", P = "http://localhost:8099", F = "brandless", I = /\D/g, L = [
	4,
	8,
	12
], R = 19, z = 4, B = 4, V = (e, t) => {
	let n = e.replace(I, "");
	return t === void 0 ? n : n.slice(0, t);
}, H = (e, t) => {
	if (!e) return "";
	let n = [], r = 0;
	for (let i of t) i <= r || i >= e.length || (n.push(e.slice(r, i)), r = i);
	return n.push(e.slice(r)), n.filter(Boolean).join(" ");
}, U = (e) => {
	let t = (0, w.default)(e).at(0), n = [R], r = L;
	t && (t.lengths.length > 0 && (n = t.lengths), t.gaps.length > 0 && (r = t.gaps));
	let i = Math.max(...n);
	return {
		gaps: r,
		maxLength: i
	};
}, ee = {
	formatDisplayValue: (e) => {
		let { gaps: t, maxLength: n } = U(e);
		return H(V(e, n), t);
	},
	parseUserInput: (e) => {
		let t = V(e), { maxLength: n } = U(t);
		return t.slice(0, n);
	}
}, te = {
	formatDisplayValue: (e) => {
		let t = V(e, z);
		return t.length <= 2 ? t : `${t.slice(0, 2)}/${t.slice(2)}`;
	},
	parseUserInput: (e) => V(e, z)
}, ne = {
	formatDisplayValue: (e) => V(e, B),
	parseUserInput: (e) => V(e, B)
}, re = (e) => e === "default" || e === "compact-default" ? "light" : "dark", W = (e) => re(e) === "dark" ? "bg-black text-[var(--pc-resolved-theme-surface)]" : "bg-white text-[var(--pc-resolved-theme-foreground)]", G = (e) => {
	let t = u(e?.key);
	return t ? {
		key: t,
		type: e?.type ?? "info",
		orientation: e?.orientation === "top" ? "top" : "bottom"
	} : null;
}, K = (e) => e?.orientation === "top", q = (e) => e === "info" ? "info" : e === "warning" ? "warning" : e === "positive" ? "success" : e === "negative" ? "danger" : e === "unknown" ? "unknown" : "neutral", J = ({ notification: e }) => /* @__PURE__ */ S(v, {
	variant: q(e.type),
	message: e.key
}), Y = (e) => e.flatMap((e) => {
	let t = u(e.id);
	return t ? [{
		id: t,
		label: typeof e.label == "string" && e.label.trim() ? e.label : t,
		type: u(e.type) || "text",
		required: e.required === !0,
		validation: e.validation,
		previewError: typeof e.previewError == "string" ? e.previewError : void 0,
		placeholder: typeof e.placeholder == "string" ? e.placeholder : void 0,
		options: e.options,
		notification: G(e.notification)
	}] : [];
}), ie = (e) => e.replace(/\/+$/, ""), ae = () => {
	let e = globalThis.__cdnBaseUrl?.trim();
	if (e) return `${ie(e)}${N}`;
	if (typeof window < "u") {
		let e = window.location.hostname.trim().toLowerCase();
		return e === "localhost" || e === "127.0.0.1" || e === "::1" ? `${P}${N}` : `${window.location.origin}${N}`;
	}
	return N;
}, oe = (e) => {
	if (!e || !o.has(e)) return null;
	let t = ae();
	return {
		default: `${t}/${e}.svg`,
		dark: `${t}/${e}-dark.svg`
	};
}, X = (e, t, n) => e === E || e !== O && e !== D ? "col-span-2" : t === n ? "col-span-1" : "col-span-2", se = (e, t) => {
	let n = e.findIndex((e) => A.has(e.id));
	if (n < 0) return {
		fieldsBeforeCard: [...e],
		cardFields: [],
		detailsField: null,
		footerField: null,
		fieldsAfterCard: [],
		shouldUseCreditCardLayout: !1
	};
	let r = new Map(e.map((e) => [e.id, e])), i = j.flatMap((e) => {
		let t = r.get(e);
		return t ? [t] : [];
	}), a = t && i.length > 0, o = new Set(i.map((e) => e.id)), s = [], c = [], l = null, u = null;
	return e.forEach((e, t) => {
		o.has(e.id) || (a && e.id === k && !u ? u = e : a && !l && M.has(e.id) ? l = e : t < n ? s.push(e) : c.push(e));
	}), {
		fieldsBeforeCard: s,
		cardFields: i,
		detailsField: l,
		footerField: u,
		fieldsAfterCard: c,
		shouldUseCreditCardLayout: a
	};
}, Z = (e) => T.flatMap((t) => {
	let n = T.some((t) => {
		let n = e?.[t];
		return typeof n == "string" && n.trim().length > 0;
	});
	return !e || !n ? [] : [{
		variant: t,
		logo: e
	}];
}), ce = (e) => e.type === "checkbox" ? !1 : e.type === "select" ? e.options?.[0]?.value ?? "" : "", Q = (e, t) => {
	let n = K(e.notification) ? e.notification : null, r = e.notification && !n ? e.notification : null;
	return /* @__PURE__ */ C("div", {
		"data-pc-ui": "",
		className: x("flex w-full flex-col gap-2", t),
		children: [
			n && /* @__PURE__ */ S("div", {
				"data-pc-ui": "",
				children: /* @__PURE__ */ S(J, { notification: n })
			}),
			/* @__PURE__ */ S(le, { field: e }),
			r && /* @__PURE__ */ S("div", {
				"data-pc-ui": "",
				children: /* @__PURE__ */ S(J, { notification: r })
			})
		]
	}, e.id);
};
function le({ field: e }) {
	let t = e.type === "checkbox", n = e.type === "select", i = e.id === "amount", a = e.id === E, o = e.id === D, s = e.id === O, c, u;
	a ? (c = ee, u = "cc-number") : o ? (c = te, u = "cc-exp") : s && (c = ne, u = "cc-csc");
	let d = "input";
	t ? d = "toggle" : n && (d = "select");
	let { value: f, control: p } = l({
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
	if (d === "toggle") return /* @__PURE__ */ S(r, {
		kind: "toggle",
		control: {
			...m,
			checked: !!f
		}
	});
	let h = typeof f == "string" || typeof f == "number" ? f : "";
	return d === "select" ? /* @__PURE__ */ S(r, {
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
	}) : /* @__PURE__ */ S(r, {
		kind: "input",
		control: {
			...m,
			value: h,
			autoComplete: u,
			formattingAdapter: c,
			inputMode: i || c ? "numeric" : void 0,
			pattern: i ? "[0-9]*" : void 0,
			maxLength: s ? B : void 0,
			type: i ? "text" : e.type
		}
	});
}
function $({ fields: e = [], notifications: r = [], notificationsContainerClassName: a, logo: o = null, uiCardBrand: s = !0, uiTheme: l, colourMode: u, brandlessCardShellTheme: m, emptyFieldsMessage: g = "No fields configured yet.", embedded: v = !1 }) {
	let { id: w, container: T, setContainer: k, scopeSelector: A } = y(), j = p(() => d(l, { scopeSelector: A }), [l, A]), M = j.variables, N = p(() => Y(e), [e]), P = p(() => r.flatMap((e) => {
		let t = G(e);
		return t ? [t] : [];
	}), [r]), F = p(() => P.filter(K), [P]), I = p(() => P.filter((e) => !K(e)), [P]), L = p(() => Z(o), [o]), R = p(() => se(N, s), [N, s]), z = Object.keys(M).length > 0 ? M : void 0, B = p(() => N.reduce((e, t) => (e[t.id] = ce(t), e), {}), [N]);
	return /* @__PURE__ */ S(b, {
		portalContainer: T,
		children: /* @__PURE__ */ C("section", {
			"data-pc-ui": "",
			ref: k,
			"data-pc-preview-instance": w,
			"data-pc-colour-mode": u,
			"data-testid": v ? void 0 : "cashier-live-preview",
			"data-theme": v ? void 0 : "default",
			style: z,
			className: x(f, "flex w-full max-w-full min-w-0 flex-col gap-2", !v && "@container rounded-[var(--pc-radius-lg)] bg-[var(--pc-resolved-theme-surface)]"),
			children: [
				j.cssText && /* @__PURE__ */ S("style", {
					"data-pc-ui": "",
					"data-slot": "cashier-live-preview-brand-css",
					children: j.cssText
				}),
				L.length > 0 && /* @__PURE__ */ S("section", {
					"data-pc-ui": "",
					className: "flex flex-col gap-2",
					children: /* @__PURE__ */ S("div", {
						"data-pc-ui": "",
						className: "grid grid-cols-1 gap-2 @lg:grid-cols-2",
						children: L.map(({ variant: e, logo: t }) => /* @__PURE__ */ S(_, {
							variant: "surface",
							size: "flush",
							children: /* @__PURE__ */ C("div", {
								"data-pc-ui": "",
								className: x("flex w-full items-center justify-between gap-2 rounded-[var(--pc-radius-lg)] px-3 py-2", W(e)),
								children: [/* @__PURE__ */ S("p", {
									"data-pc-ui": "",
									className: "text-sm leading-relaxed text-current",
									children: e
								}), /* @__PURE__ */ S(h, {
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
				F.length > 0 && /* @__PURE__ */ S("section", {
					"data-pc-ui": "",
					className: "flex flex-col gap-2",
					children: /* @__PURE__ */ S("div", {
						"data-pc-ui": "",
						className: x("flex flex-col gap-2", a),
						children: F.map((e, t) => /* @__PURE__ */ S(J, { notification: e }, `${e.key}:${String(t)}`))
					})
				}),
				/* @__PURE__ */ S("section", {
					"data-pc-ui": "",
					className: "flex flex-col gap-2",
					children: N.length === 0 ? /* @__PURE__ */ S(_, {
						variant: "surface",
						size: "compact",
						children: /* @__PURE__ */ S("p", {
							"data-pc-ui": "",
							className: "text-sm text-[var(--pc-color-foreground-muted)]",
							children: g
						})
					}) : /* @__PURE__ */ S("div", {
						"data-pc-ui": "",
						className: "w-full min-w-0",
						children: /* @__PURE__ */ S(n, {
							initialValues: B,
							enableReinitialize: !0,
							onSubmit: () => void 0,
							children: ({ values: e }) => {
								let n = i(typeof e[E] == "string" ? e[E] : void 0), r = t(n) ?? m ?? "neutral", a = R.cardFields.some((e) => e.id === O), o = R.cardFields.some((e) => e.id === D);
								return /* @__PURE__ */ C("div", {
									"data-pc-ui": "",
									className: c,
									children: [
										R.fieldsBeforeCard.map((e) => Q(e)),
										R.cardFields.length > 0 && /* @__PURE__ */ S("div", {
											"data-pc-ui": "",
											className: "w-full",
											children: R.shouldUseCreditCardLayout ? /* @__PURE__ */ S(ue, {
												dataTheme: r,
												cardFields: /* @__PURE__ */ C("div", {
													"data-pc-ui": "",
													className: "grid grid-cols-2 items-start gap-x-[var(--pc-resolved-space-inline-gap,0.5rem)] gap-y-[var(--pc-resolved-space-stack-gap,0.75rem)]",
													children: [R.cardFields.map((e) => Q(e, X(e.id, a, o))), R.detailsField && Q(R.detailsField, "col-span-2")]
												}),
												footerField: R.footerField,
												brand: n,
												logo: oe(n)
											}) : /* @__PURE__ */ S("div", {
												"data-pc-ui": "",
												className: x("grid grid-cols-2 items-start gap-2"),
												children: R.cardFields.map((e) => Q(e, X(e.id, a, o)))
											})
										}),
										R.fieldsAfterCard.map((e) => Q(e))
									]
								});
							}
						})
					})
				}),
				I.length > 0 && /* @__PURE__ */ S("section", {
					"data-pc-ui": "",
					className: "flex flex-col gap-2",
					children: /* @__PURE__ */ S("div", {
						"data-pc-ui": "",
						className: x("flex flex-col gap-2", a),
						children: I.map((e, t) => /* @__PURE__ */ S(J, { notification: e }, `${e.key}:${String(t)}`))
					})
				})
			]
		})
	});
}
function ue({ dataTheme: e, cardFields: t, footerField: n, brand: r, logo: i }) {
	let [o, s] = m(null), c = g(o, void 0, "") ?? "default", l = n ? /* @__PURE__ */ S("div", {
		"data-pc-ui": "",
		className: "min-w-0 flex-1",
		children: Q(n)
	}) : null;
	return /* @__PURE__ */ S(a, {
		dataTheme: e,
		brandMotionKey: r ?? F,
		className: "min-h-0 md:min-h-0",
		cardFields: t,
		footer: (l || i) && /* @__PURE__ */ C("div", {
			"data-pc-ui": "",
			"data-slot": "cashier-live-preview-card-shell-footer-row",
			className: x("flex w-full min-w-0 items-end gap-3 pb-1.5", l ? "justify-between" : "justify-end px-0.5"),
			children: [l, /* @__PURE__ */ S(de, {
				brand: r,
				logo: i,
				logoTone: c,
				onThemeHostChange: s
			})]
		}),
		footerClassName: "w-full"
	});
}
function de({ brand: e, logo: t, logoTone: n, onThemeHostChange: r }) {
	let [i, a] = m({
		key: "",
		values: []
	}), o = [
		e,
		t?.default ?? "",
		t?.dark ?? "",
		n
	].join("|"), s = i.key === o ? i.values : [], c = (t ? [n === "dark" ? t.dark : t.default, n === "dark" ? t.default : t.dark].filter((e, t, n) => typeof e == "string" && e.length > 0 && n.indexOf(e) === t) : []).find((e) => !s.includes(e));
	return /* @__PURE__ */ S("div", {
		"data-pc-ui": "",
		ref: r,
		"data-slot": "cashier-live-preview-card-brand-footer",
		className: "flex h-7 w-[4.125rem] shrink-0 items-center justify-end overflow-hidden",
		children: c ? /* @__PURE__ */ S("img", {
			"data-pc-ui": "",
			src: c,
			alt: "",
			"aria-hidden": "true",
			className: x("block h-full w-full object-contain object-right", "pc-card-brand-logo-enter"),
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
