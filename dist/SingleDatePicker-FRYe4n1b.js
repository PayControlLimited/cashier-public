/* CASHIER_CORE_CRYPTO_SELECT=0 */
import { Ai as e, Vn as t, a as n, z as r } from "./icons-CUFfY5ub.js";
import { t as i } from "./Input-CCPTsA6Q.js";
import { a, c as o, i as s, l as c, o as l, r as u, s as d, t as f, u as p } from "./PickerCalendar-CrpszhTe.js";
import { ct as m, dt as h, lt as g, on as _, ut as v } from "./Select-CBMyQb8H.js";
import { useLayoutEffect as y, useRef as b, useState as x } from "react";
import { jsx as S, jsxs as C } from "react/jsx-runtime";
// ../ui-foundation/src/lib/DatePickerFields.tsx
function w({ label: e, value: t, onChange: n, onEnter: r, invalid: a }) {
	return /* @__PURE__ */ S(i, {
		label: e,
		value: t,
		density: "compact",
		reserveMessageSpace: !1,
		placeholder: "YYYY-MM-DD",
		pattern: u,
		maxLength: 10,
		autoComplete: "off",
		"aria-invalid": a || void 0,
		onChange: (e) => {
			n(e.currentTarget.value);
		},
		onKeyDown: (e) => {
			e.key === "Enter" && (e.preventDefault(), r());
		}
	});
}
// ../ui-foundation/src/lib/TimeField.tsx
function T({ label: e, value: t, onChange: n, onEnter: r, invalid: a, required: o, density: c = "compact" }) {
	return /* @__PURE__ */ S(i, {
		label: e,
		value: t,
		type: "text",
		density: c,
		reserveMessageSpace: !1,
		placeholder: "HH:MM",
		pattern: s,
		maxLength: 5,
		autoComplete: "off",
		required: o,
		"aria-invalid": a || void 0,
		onChange: (e) => {
			n(e.currentTarget.value);
		},
		onKeyDown: (e) => {
			e.key === "Enter" && r && (e.preventDefault(), r());
		}
	});
}
// ../ui-foundation/src/lib/DatePickerPopup.tsx
function E({ anchor: n, open: i, onClose: a, label: o, kind: s, children: c, keepInputFocus: l, finalFocus: u }) {
	let d = r(), f = t(), p = d ?? f ?? n.current?.ownerDocument.body, h = b(null), [C, w] = x();
	return _({
		open: i,
		onClose: a,
		anchorRef: n,
		popup: h,
		container: d ?? f
	}), y(() => {
		if (!i) return;
		let e = n.current?.closest("[data-swipe-axis]"), t = () => {
			let t = e?.matches("[role=dialog], [role=alertdialog]") ? e.getBoundingClientRect().width : 0;
			w(t > 0 ? Math.max(0, t - 24) : void 0);
		};
		if (t(), !e) return;
		let r = new MutationObserver(t);
		r.observe(e, {
			attributes: !0,
			attributeFilter: ["role"]
		});
		let a = typeof ResizeObserver > "u" ? void 0 : new ResizeObserver(t);
		return a?.observe(e), () => {
			a?.disconnect(), r.disconnect();
		};
	}, [n, i]), /* @__PURE__ */ S(v, {
		container: p,
		children: /* @__PURE__ */ S(g, {
			anchor: n,
			align: "start",
			sideOffset: 8,
			sticky: !0,
			collisionPadding: 12,
			collisionAvoidance: {
				side: "flip",
				align: "shift"
			},
			collisionBoundary: d ?? "clipping-ancestors",
			positionMethod: d ? "absolute" : "fixed",
			className: "z-[2200]",
			children: /* @__PURE__ */ S(m, {
				ref: h,
				"aria-label": o,
				"data-slot": "popover-content",
				"data-pc-ui": "",
				"data-date-picker": s,
				initialFocus: !l && void 0,
				finalFocus: u,
				onMouseDown: (e) => {
					e.stopPropagation();
				},
				onPointerDown: (e) => {
					e.stopPropagation();
				},
				onTouchStart: (e) => {
					e.stopPropagation();
				},
				onClick: (e) => {
					e.stopPropagation();
				},
				style: C === void 0 ? void 0 : { maxWidth: `min(${String(C)}px, var(--available-width))` },
				className: e("@container/date-picker pc-popup-motion max-h-[var(--available-height)] max-w-[var(--available-width)] overflow-auto rounded-[var(--pc-radius-popover,var(--pc-radius-xl))] bg-popover text-popover-foreground shadow-md ring-1 ring-border outline-none", s === "single" && "w-68", s === "range" && "w-[31rem]", s === "range-with-presets" && "w-[42rem]"),
				children: c
			})
		})
	});
}
// ../ui-foundation/src/lib/SingleDatePicker.tsx
function D({ open: e, anchor: t, value: r, onChange: i, onClose: s, finalFocus: u, includeTime: m, timeZone: g, required: _, min: v, max: y, initialFocus: b }) {
	let D = c(g), [O, k] = x(r.split("T")[0]), [A, j] = x(r.split("T")[1]?.slice(0, 5) ?? "00:00"), [M, N] = x(() => d(O) ?? D), [P, F] = x(!1), I = d(O), L = d(v?.split("T")[0] ?? ""), R = d(y?.split("T")[0] ?? ""), z = I && (!L || I >= L) && (!R || I <= R), B = !m || a(A), V = !!(z && B) || !O && !_, H = (e, t) => {
		let n = l(e, m ? t : void 0);
		i(m ? p(n, r) : n);
	}, U = () => {
		F(!0), V && (H(O, A), s());
	};
	return /* @__PURE__ */ S(h, {
		open: e,
		onOpenChange: (e) => {
			e || s();
		},
		children: /* @__PURE__ */ S(E, {
			anchor: t,
			open: e,
			onClose: s,
			finalFocus: u,
			keepInputFocus: !b,
			kind: "single",
			label: m ? "Choose date and time" : "Choose date",
			children: /* @__PURE__ */ C("div", {
				"data-pc-ui": "",
				className: "grid gap-3 p-3",
				children: [
					/* @__PURE__ */ S(f, {
						mode: "single",
						month: M,
						onMonthChange: N,
						onPick: (e) => {
							k(e), m || (H(e, A), s());
						},
						minimum: L,
						maximum: R,
						selected: I,
						today: D
					}),
					/* @__PURE__ */ S(w, {
						label: "Date",
						value: O,
						onEnter: U,
						invalid: P && !z,
						onChange: (e) => {
							k(e);
							let t = d(e);
							t && N(t);
						}
					}),
					m && /* @__PURE__ */ S(T, {
						label: "Time",
						value: A,
						onEnter: U,
						invalid: P && !B,
						onChange: j
					}),
					P && !V && /* @__PURE__ */ S("p", {
						"data-pc-ui": "",
						role: "alert",
						className: "text-sm text-destructive",
						children: z ? "Enter a time as HH:MM." : "Enter a valid date as YYYY-MM-DD."
					}),
					/* @__PURE__ */ C("div", {
						"data-pc-ui": "",
						className: "flex flex-wrap items-center justify-end gap-1",
						children: [
							!_ && /* @__PURE__ */ S(n, {
								label: "Clear",
								size: "sm",
								variant: "neutral",
								appearance: "ghost",
								disabled: !O && !r,
								onClick: () => {
									k(""), j("00:00"), m || (i(""), s());
								}
							}),
							m && /* @__PURE__ */ S(n, {
								label: "Use now",
								size: "sm",
								variant: "neutral",
								appearance: "ghost",
								onClick: () => {
									let e = o(g), t = v && e < v ? v : e, n = y && t > y ? y : t;
									k(n.slice(0, 10)), j(n.slice(11, 16)), N(d(n.slice(0, 10)) ?? D);
								}
							}),
							/* @__PURE__ */ S(n, {
								label: "Done",
								variant: "secondary",
								size: "sm",
								onClick: U
							})
						]
					})
				]
			})
		})
	});
}
export { D as SingleDatePicker };
