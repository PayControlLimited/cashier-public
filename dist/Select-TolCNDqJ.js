/* CASHIER_CORE_CRYPTO_SELECT=0 */
import { $ as e, Bt as t, C as n, Cn as r, Ct as i, D as a, Dn as o, Dt as s, E as c, En as l, Et as u, F as d, Ft as f, H as p, I as m, It as h, L as g, Ot as _, P as v, R as y, S as b, Sn as x, St as S, T as C, Tn as w, Tt as T, V as E, Vt as D, _ as O, _n as k, _t as A, a as j, b as M, bt as N, c as P, cn as F, ct as I, d as L, dt as R, et as ee, fn as te, ft as ne, g as re, gn as ie, gt as z, hn as ae, ht as oe, i as se, in as ce, it as le, jt as ue, l as de, ln as fe, lt as pe, m as me, mn as he, nt as ge, o as _e, on as et, ot as tt, p as nt, pn as rt, pt as it, q as at, qt as ot, r as st, rt as ct, s as lt, st as ut, tt as dt, u as ft, ut as pt, v as B, vn as mt, vt as ht, w as gt, wn as _t, x as en, xn as tn, y as nn, yn as rn, yt as an, z as on } from "./scrollable-DjWVZ4ir.js";
import { $ as sn, Ai as cn, An as ln, B as un, Bi as dn, Cn as fn, En as pn, Fi as mn, Ft as hn, Gr as gn, Hn as _n, Hr as er, In as V, Ir as tr, Jt as nr, Kr as rr, Ln as ir, Mt as ar, Ni as or, Nr as sr, Oi as H, On as cr, Ot as lr, Pi as ur, Q as dr, Qn as fr, Qt as pr, R as mr, Ri as hr, Rn as U, Rr as W, Sn as gr, Tn as _r, Tt as ei, U as ti, V as ni, Vi as ri, W as ii, Wn as G, Wr as ai, _n as K, _r as oi, br as si, bt as ci, dn as li, dr as q, dt as ui, en as di, fn as fi, gr as pi, gt as mi, hr as hi, ht as gi, i as _i, in as ea, ji as J, jr as Y, ki as ta, kr as na, ln as ra, lr as ia, mn as aa, mr as oa, on as sa, or as ca, pn as la, pt as ua, r as da, rn as fa, sn as pa, sr as ma, un as X, wn as ha, xn as ga, yt as _a, z as eo, zi as to } from "./useCopyToClipboard-DPzertaA.js";
import * as Z from "react";
import { Fragment as no, createElement as ro, forwardRef as io, isValidElement as ao, useCallback as oo, useEffect as so, useId as co, useLayoutEffect as lo, useMemo as uo, useRef as fo, useState as po } from "react";
import { Fragment as mo, jsx as Q, jsxs as ho } from "react/jsx-runtime";
import * as go from "react-dom";
import { flushSync as _o } from "react-dom";
// ../ui-foundation/src/lib/adopted/Chip.tsx
function es({ remove: e }) {
	return o({
		defaultTagName: "button",
		render: "render" in e ? e.render : void 0,
		props: {
			"data-pc-ui": "",
			"data-slot": "chip-remove",
			type: "button",
			"aria-label": e.label,
			..."onClick" in e && {
				onClick: e.onClick,
				disabled: e.disabled
			},
			className: "pointer-events-auto inline-flex h-[1.375rem] w-6 shrink-0 cursor-pointer items-center justify-center rounded-none rounded-e-[inherit] opacity-50 hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-[var(--pc-color-input-focus-border,var(--pc-resolved-theme-foreground))] focus-visible:-outline-offset-2 disabled:pointer-events-none disabled:opacity-50",
			children: /* @__PURE__ */ Q(l, { className: "pointer-events-none size-3.5" })
		}
	});
}
function ts({ children: e, leadingIcon: t, truncate: n, remove: r, render: i }) {
	return o({
		defaultTagName: "span",
		render: i,
		props: {
			"data-pc-ui": "",
			"data-slot": "chip",
			"data-theme": "neutral",
			className: ta(H, "inline-flex min-h-[1.375rem] w-fit min-w-0 max-w-full items-center justify-center rounded-[var(--pc-radius-3xl)] ps-2 text-xs font-medium", "[background:var(--pc-multiselect-chip-background,var(--pc-color-control-background))] text-[var(--pc-color-input-foreground,var(--pc-resolved-theme-foreground))]", r ? "pe-0" : "pe-2"),
			children: /* @__PURE__ */ ho(mo, { children: [
				t,
				/* @__PURE__ */ Q("span", {
					"data-pc-ui": "",
					className: ta("min-w-0", t && "ms-1", n ? "truncate" : "whitespace-normal [overflow-wrap:anywhere]"),
					children: e
				}),
				r && /* @__PURE__ */ Q(es, { remove: r })
			] })
		}
	});
}
// ../../node_modules/@base-ui/react/floating-ui-react/hooks/useFloatingRootContext.mjs
function ns(e) {
	let { open: t = !1, onOpenChange: n, elements: r = {} } = e, i = hn(), a = ei() != null;
	if (process.env.NODE_ENV !== "production") {
		let e = r.reference;
		e && !gn(e) && console.error("Cannot pass a virtual element to the `elements.reference` option,", "as it must be a real DOM element. Use `context.setPositionReference()`", "instead.");
	}
	let o = to(() => new gi({
		open: t,
		transitionStatus: void 0,
		onOpenChange: n,
		referenceElement: r.reference ?? null,
		floatingElement: r.floating ?? null,
		triggerElements: new dr(),
		floatingId: i,
		syncOnly: !1,
		nested: a
	})).current;
	return tr(() => {
		let e = {
			open: t,
			floatingId: i
		};
		r.reference !== void 0 && (e.referenceElement = r.reference, e.domReferenceElement = gn(r.reference) ? r.reference : null), r.floating !== void 0 && (e.floatingElement = r.floating), o.update(e);
	}, [
		t,
		i,
		r.reference,
		r.floating,
		o
	]), o.context.onOpenChange = n, o.context.nested = a, o;
}
// ../../node_modules/@tanstack/virtual-core/dist/esm/lazy-measurements.js
function rs(e) {
	return typeof e == "object" ? e.key : e;
}
function is(e, t) {
	let n = e.length;
	return new Proxy(e, { get(e, r, i) {
		if (typeof r == "string") {
			let i = r.charCodeAt(0);
			if (i >= 48 && i <= 57) {
				let i = +r;
				if (Number.isInteger(i) && i >= 0 && i < n) {
					let n = e[i];
					if (typeof n != "object") {
						let r = t[i * 2];
						n = e[i] = {
							index: i,
							key: n,
							start: r,
							size: t[i * 2 + 1],
							end: r + t[i * 2 + 1],
							lane: 0
						};
					}
					return n;
				}
			}
			if (r === "length") return n;
		}
		return Reflect.get(e, r, i);
	} });
}
// ../../node_modules/@tanstack/virtual-core/dist/esm/utils.js
function as(e, t, n) {
	let r = n.initialDeps ?? [], i, a = !0;
	function o() {
		let o = process.env.NODE_ENV !== "production" && !!n.key && !!n.debug?.call(n), s = 0;
		o && (s = Date.now());
		let c = e();
		if (!(c.length !== r.length || c.some((e, t) => r[t] !== e))) return i;
		r = c;
		let l = 0;
		if (o && (l = Date.now()), i = t(...c), o) {
			let e = Math.round((Date.now() - s) * 100) / 100, t = Math.round((Date.now() - l) * 100) / 100, r = t / 16, i = (e, t) => {
				for (e = String(e); e.length < t;) e = " " + e;
				return e;
			};
			console.info(`%c⏱ ${i(t, 5)} /${i(e, 5)} ms`, `
            font-size: .6rem;
            font-weight: bold;
            color: hsl(${Math.max(0, Math.min(120 - 120 * r, 120))}deg 100% 31%);`, n?.key);
		}
		return n?.onChange && !(a && n.skipInitialOnChange) && n.onChange(i), a = !1, i;
	}
	return o.updateDeps = (e) => {
		r = e;
	}, o;
}
function os(e, t) {
	if (e === void 0) throw Error(`Unexpected undefined${t ? `: ${t}` : ""}`);
	return e;
}
var ss = (e, t) => Math.abs(e - t) < 1.01, cs = (e, t, n) => {
	let r;
	return Object.assign(function(...i) {
		e.clearTimeout(r), r = e.setTimeout(() => t.apply(this, i), n);
	}, { cancel: () => {
		e.clearTimeout(r);
	} });
}, ls, us = () => {
	if (ls !== void 0) return ls;
	if (typeof navigator > "u") return ls = !1;
	if (/iP(hone|od|ad)/.test(navigator.userAgent)) return ls = !0;
	let e = navigator.maxTouchPoints;
	return ls = navigator.platform === "MacIntel" && e !== void 0 && e > 0;
}, ds = (e) => {
	let { offsetWidth: t, offsetHeight: n } = e;
	return {
		width: t,
		height: n
	};
}, fs = (e) => e, ps = (e) => {
	let t = Math.max(e.startIndex - e.overscan, 0), n = Math.min(e.endIndex + e.overscan, e.count - 1) - t + 1, r = Array(n);
	for (let e = 0; e < n; e++) r[e] = t + e;
	return r;
}, ms = (e, t) => {
	let n = e.scrollElement;
	if (!n) return;
	let r = e.targetWindow;
	if (!r) return;
	let i = (e) => {
		let { width: n, height: r } = e;
		t({
			width: Math.round(n),
			height: Math.round(r)
		});
	};
	if (i(ds(n)), !r.ResizeObserver) return () => {};
	let a = new r.ResizeObserver((t) => {
		let r = () => {
			let e = t[0];
			if (e?.borderBoxSize) {
				let t = e.borderBoxSize[0];
				if (t) {
					i({
						width: t.inlineSize,
						height: t.blockSize
					});
					return;
				}
			}
			i(ds(n));
		};
		e.options.useAnimationFrameWithResizeObserver ? requestAnimationFrame(r) : r();
	});
	return a.observe(n, { box: "border-box" }), () => {
		a.unobserve(n);
	};
}, hs = { passive: !0 }, gs = typeof window > "u" || "onscrollend" in window, _s = (e, t, n) => {
	let r = e.scrollElement;
	if (!r) return;
	let i = e.targetWindow;
	if (!i) return;
	let a = e.options.useScrollendEvent && gs, o = 0, s = a ? null : cs(i, () => t(n(r), !1), e.options.isScrollingResetDelay), c = (e) => () => {
		o = n(r), s?.(), t(o, e);
	}, l = c(!0), u = c(!1);
	return r.addEventListener("scroll", l, hs), a && r.addEventListener("scrollend", u, hs), () => {
		r.removeEventListener("scroll", l), a && r.removeEventListener("scrollend", u), s?.cancel();
	};
}, ec = (e, t) => _s(e, t, (t) => {
	let { horizontal: n, isRtl: r } = e.options;
	return n ? t.scrollLeft * (r && -1 || 1) : t.scrollTop;
}), tc = (e, t, n) => {
	if (n.options.useCachedMeasurements) {
		let t = n.indexFromElement(e), r = n.options.getItemKey(t);
		return n.itemSizeCache.get(r) ?? n.options.estimateSize(t);
	}
	if (t?.borderBoxSize) {
		let e = t.borderBoxSize[0];
		if (e) return Math.round(e[n.options.horizontal ? "inlineSize" : "blockSize"]);
	}
	if (!t) {
		let t = n.indexFromElement(e), r = n.options.getItemKey(t), i = n.itemSizeCache.get(r);
		if (i !== void 0) return i;
	}
	return e[n.options.horizontal ? "offsetWidth" : "offsetHeight"];
}, nc = (e, { adjustments: t = 0, behavior: n }, r) => {
	var i, a;
	(a = (i = r.scrollElement)?.scrollTo) == null || a.call(i, {
		[r.options.horizontal ? "left" : "top"]: e + t,
		behavior: n
	});
};
function rc(e, t, n, r) {
	if (t === 0) return !1;
	let i = r(0), a = /* @__PURE__ */ new Set(), o = 0;
	for (; o < e;) {
		let e = n(o);
		if (e === i) break;
		a.add(e), o++;
	}
	let s = e - o;
	if (s === 0 || s >= t) return !1;
	for (let e = 0; e < s; e++) if (r(e) !== n(o + e)) return !1;
	for (let e = s; e < t; e++) if (a.has(r(e))) return !1;
	return !0;
}
var ic = class {
	constructor(e) {
		this.unsubs = [], this.scrollElement = null, this.targetWindow = null, this.isScrolling = !1, this.scrollState = null, this.measurementsCache = [], this._singleLaneMeasurements = null, this.itemSizeCache = /* @__PURE__ */ new Map(), this.itemSizeCacheVersion = 0, this.laneAssignments = /* @__PURE__ */ new Map(), this.pendingMin = null, this.prevLanes = void 0, this.lanesChangedFlag = !1, this.lanesSettling = !1, this.pendingScrollAnchor = null, this.scrollRect = null, this.scrollOffset = null, this.scrollDirection = null, this.scrollAdjustments = 0, this._iosDeferredAdjustment = 0, this._iosTouching = !1, this._iosJustTouchEnded = !1, this._iosTouchEndTimerId = null, this._intendedScrollOffset = null, this._clampedAdjustment = null, this.elementsCache = /* @__PURE__ */ new Map(), this.now = () => {
			var e;
			return ((e = this.targetWindow?.performance)?.now)?.call(e) ?? Date.now();
		}, this.observer = /* @__PURE__ */ (() => {
			let e = null, t = () => e || (!this.targetWindow || !this.targetWindow.ResizeObserver ? null : e = new this.targetWindow.ResizeObserver((e) => {
				e.forEach((e) => {
					let t = () => {
						let t = e.target, n = this.indexFromElement(t);
						if (t.isConnected) this.isIndexInRange(n) && this.shouldMeasureDuringScroll(n) && this.resizeItem(n, this.options.measureElement(t, e, this));
						else {
							this.observer.unobserve(t);
							for (let [e, n] of this.elementsCache) if (n === t) {
								this.elementsCache.delete(e);
								break;
							}
						}
					};
					this.options.useAnimationFrameWithResizeObserver ? requestAnimationFrame(t) : t();
				});
			}));
			return {
				disconnect: () => {
					var n;
					(n = t()) == null || n.disconnect(), e = null;
				},
				observe: (e) => t()?.observe(e, { box: "border-box" }),
				unobserve: (e) => t()?.unobserve(e)
			};
		})(), this.range = null, this.setOptions = (e) => {
			let t = {
				debug: !1,
				initialOffset: 0,
				overscan: 1,
				paddingStart: 0,
				paddingEnd: 0,
				scrollPaddingStart: 0,
				scrollPaddingEnd: 0,
				horizontal: !1,
				getItemKey: fs,
				rangeExtractor: ps,
				onChange: () => {},
				measureElement: tc,
				initialRect: {
					width: 0,
					height: 0
				},
				scrollMargin: 0,
				gap: 0,
				indexAttribute: "data-index",
				initialMeasurementsCache: [],
				lanes: 1,
				anchorTo: "start",
				followOnAppend: !1,
				scrollEndThreshold: 1,
				isScrollingResetDelay: 150,
				enabled: !0,
				isRtl: !1,
				useScrollendEvent: !1,
				useAnimationFrameWithResizeObserver: !1,
				laneAssignmentMode: "estimate",
				useCachedMeasurements: !1
			};
			for (let n in e) {
				let r = e[n];
				r !== void 0 && (t[n] = r);
			}
			let n = this.options, r = null, i = null, a = !1;
			if (n !== void 0 && n.enabled && t.enabled && t.anchorTo === "end" && this.scrollElement !== null) {
				let e = n.count, o = t.count, s = this.getMeasurements(), c = this._singleLaneMeasurements?.items ?? s, l = (e) => rs(c[e]), u = e > 0 ? l(0) : null, d = e > 0 ? l(e - 1) : null;
				if (o !== e || e > 0 && o > 0 && (t.getItemKey(0) !== u || t.getItemKey(o - 1) !== d)) {
					a = !0;
					let c = e > 0 ? this.getVirtualItemForOffset(this.getScrollOffset()) ?? s[0] : null;
					c && (r = [c.key, this.getScrollOffset() - c.start]);
					let u = t.followOnAppend === !0 ? "auto" : t.followOnAppend || null;
					u && o > 0 && this.isAtEnd(n.scrollEndThreshold) && (e === 0 || t.getItemKey(o - 1) !== d) && (o > e || rc(e, o, l, t.getItemKey)) && (i = u);
				}
			}
			this.options = t, a && (this.pendingMin = 0, this.itemSizeCacheVersion++);
			let o = !1, s = 0;
			if (r && this.scrollOffset !== null) {
				let [e, t] = r, n = this.getMeasurements(), { count: a, getItemKey: c } = this.options, l = 0;
				for (; l < a && c(l) !== e;) l++;
				if (l < a) {
					let e = n[l];
					if (e) {
						let n = Math.max(0, e.start + t);
						!i && n !== this.scrollOffset && (s = n - this.scrollOffset, this.scrollOffset = n, o = !0);
					}
				}
			}
			(o || i) && (this.pendingScrollAnchor = [
				o ? r[0] : null,
				o ? r[1] : 0,
				i,
				s
			]);
		}, this.notify = (e) => {
			var t, n;
			(n = (t = this.options).onChange) == null || n.call(t, this, e);
		}, this.maybeNotify = as(() => (this.calculateRange(), [
			this.isScrolling,
			this.range ? this.range.startIndex : null,
			this.range ? this.range.endIndex : null
		]), (e) => {
			this.notify(e);
		}, {
			key: process.env.NODE_ENV !== "production" && "maybeNotify",
			debug: () => this.options.debug,
			initialDeps: [
				this.isScrolling,
				this.range ? this.range.startIndex : null,
				this.range ? this.range.endIndex : null
			]
		}), this.cleanup = () => {
			this.unsubs.filter(Boolean).forEach((e) => e()), this.unsubs = [], this.observer.disconnect(), this.rafId != null && this.targetWindow && (this.targetWindow.cancelAnimationFrame(this.rafId), this.rafId = null), this.scrollState = null, this.isScrolling = !1, this.scrollDirection = null, this._iosDeferredAdjustment = 0, this._iosTouching = !1, this._iosJustTouchEnded = !1, this._clampedAdjustment = null, this.scrollElement = null, this.targetWindow = null;
		}, this._didMount = () => () => {
			this.cleanup();
		}, this._willUpdate = () => {
			let e = this.options.enabled ? this.options.getScrollElement() : null;
			if (this.scrollElement !== e) {
				if (this.cleanup(), !e) {
					this.maybeNotify();
					return;
				}
				if (this.scrollElement = e, this.targetWindow = this.scrollElement && "ownerDocument" in this.scrollElement ? this.scrollElement.ownerDocument.defaultView : this.scrollElement?.window ?? null, this.elementsCache.forEach((e) => {
					this.observer.observe(e);
				}), this.unsubs.push(this.options.observeElementRect(this, (e) => {
					this.scrollRect = e, this.maybeNotify();
				})), this.unsubs.push(this.options.observeElementOffset(this, (e, t) => {
					if (t && this._intendedScrollOffset === null && e === this.scrollOffset) return;
					this._intendedScrollOffset !== null && Math.abs(e - this._intendedScrollOffset) < 1.5 && (e = this._intendedScrollOffset), this._intendedScrollOffset = null, this._clampedAdjustment !== null && Math.abs(e - this._clampedAdjustment.maxAtWrite) >= 1.5 && (this._clampedAdjustment = null), this.scrollAdjustments = 0;
					let n = this.getScrollOffset();
					this.scrollDirection = t ? n === e ? this.scrollDirection : n < e ? "forward" : "backward" : null, this.scrollOffset = e, this.isScrolling = t, this._flushIosDeferredIfReady(), this.scrollState && this.scheduleScrollReconcile(), this.maybeNotify();
				})), "addEventListener" in this.scrollElement) {
					let e = this.scrollElement, t = () => {
						this._iosTouching = !0, this._iosJustTouchEnded = !1, this._iosTouchEndTimerId !== null && this.targetWindow != null && (this.targetWindow.clearTimeout(this._iosTouchEndTimerId), this._iosTouchEndTimerId = null);
					}, n = () => {
						this._iosTouching = !1, us() && this.targetWindow != null && (this._iosJustTouchEnded = !0, this._iosTouchEndTimerId = this.targetWindow.setTimeout(() => {
							this._iosJustTouchEnded = !1, this._iosTouchEndTimerId = null, this._flushIosDeferredIfReady();
						}, 150));
					};
					e.addEventListener("touchstart", t, hs), e.addEventListener("touchend", n, hs), this.unsubs.push(() => {
						e.removeEventListener("touchstart", t), e.removeEventListener("touchend", n), this._iosTouchEndTimerId !== null && this.targetWindow != null && (this.targetWindow.clearTimeout(this._iosTouchEndTimerId), this._iosTouchEndTimerId = null);
					});
				}
				this._scrollToOffset(this.getScrollOffset(), {
					adjustments: void 0,
					behavior: void 0
				});
			}
			let t = this.pendingScrollAnchor;
			if (this.pendingScrollAnchor = null, t && this.scrollElement && this.options.enabled) {
				let [e, n, r, i] = t;
				e !== null && !r && (us() && (this.isScrolling || this._iosTouching || this._iosJustTouchEnded) ? i !== 0 && (this._iosDeferredAdjustment += i) : this.scrollState?.behavior === "smooth" && !ss(this.getScrollOffset() - i, this.scrollState.lastTargetOffset) || this._scrollToOffset(this.getScrollOffset(), {
					adjustments: void 0,
					behavior: void 0
				})), r && this.scrollToEnd({ behavior: r });
			}
			this._retryClampedAdjustment();
		}, this._retryClampedAdjustment = () => {
			if (this._clampedAdjustment === null || !this.scrollElement || !this.options.enabled) return;
			let { target: e, maxAtWrite: t } = this._clampedAdjustment, n = this.getMaxScrollOffset();
			n > t + .5 && (this._clampedAdjustment = e > n + .5 ? {
				target: e,
				maxAtWrite: n
			} : null, this._scrollToOffset(e, {
				adjustments: void 0,
				behavior: void 0
			}));
		}, this._flushIosDeferredIfReady = () => {
			if (this._iosDeferredAdjustment === 0 || this.isScrolling || this._iosTouching || this._iosJustTouchEnded) return;
			let e = this.getScrollOffset(), t = this.getMaxScrollOffset();
			if (e < 0 || e > t) return;
			if (this._iosDeferredAdjustment < 0 && e >= t - 1) {
				this._iosDeferredAdjustment = 0;
				return;
			}
			let n = this._iosDeferredAdjustment;
			this._iosDeferredAdjustment = 0, this._scrollToOffset(e, {
				adjustments: this.scrollAdjustments += n,
				behavior: void 0
			});
		}, this.rafId = null, this.getSize = () => this.options.enabled ? (this.scrollRect = this.scrollRect ?? this.options.initialRect, this.scrollRect[this.options.horizontal ? "width" : "height"]) : (this.scrollRect = null, 0), this.getScrollOffset = () => this.options.enabled ? (this.scrollOffset = this.scrollOffset ?? (typeof this.options.initialOffset == "function" ? this.options.initialOffset() : this.options.initialOffset), this.scrollOffset) : (this.scrollOffset = null, 0), this.getMeasurementOptions = as(() => [
			this.options.count,
			this.options.paddingStart,
			this.options.scrollMargin,
			this.options.getItemKey,
			this.options.enabled,
			this.options.lanes,
			this.options.laneAssignmentMode,
			this.options.gap
		], (e, t, n, r, i, a, o, s) => (this.prevLanes !== void 0 && this.prevLanes !== a && (this.lanesChangedFlag = !0), this.prevLanes = a, this.pendingMin = null, {
			count: e,
			paddingStart: t,
			scrollMargin: n,
			getItemKey: r,
			enabled: i,
			lanes: a,
			laneAssignmentMode: o,
			gap: s
		}), { key: !1 }), this.isIndexInRange = (e) => e >= 0 && e < this.options.count, this.getMeasurements = as(() => [this.getMeasurementOptions(), this.itemSizeCacheVersion], ({ count: e, paddingStart: t, scrollMargin: n, getItemKey: r, enabled: i, lanes: a, laneAssignmentMode: o, gap: s }, c) => {
			let l = this.itemSizeCache;
			if (!i) return this.measurementsCache = [], this._singleLaneMeasurements = null, this.itemSizeCache.clear(), this.laneAssignments.clear(), [];
			if (this.laneAssignments.size > e) for (let t of this.laneAssignments.keys()) t >= e && this.laneAssignments.delete(t);
			this.lanesChangedFlag && (this.lanesChangedFlag = !1, this.lanesSettling = !0, this.measurementsCache = [], this._singleLaneMeasurements = null, this.itemSizeCache.clear(), this.laneAssignments.clear(), this.pendingMin = null), this.measurementsCache.length === 0 && !this.lanesSettling && (this.measurementsCache = this.options.initialMeasurementsCache, this.measurementsCache.forEach((e) => {
				this.itemSizeCache.set(e.key, e.size);
			}));
			let u = this.lanesSettling ? 0 : this.pendingMin ?? 0;
			if (this.pendingMin = null, this.lanesSettling && this.measurementsCache.length === e && (this.lanesSettling = !1), a === 1) {
				let i = e * 2, a = this._singleLaneMeasurements?.flat;
				if (!a || a.length < i) {
					let e = new Float64Array(i);
					a && u > 0 && e.set(a.subarray(0, u * 2)), a = e;
				}
				let o = u === 0 ? Array(e) : this._singleLaneMeasurements.items.slice(), c;
				if (u === 0) c = t + n;
				else {
					let e = u - 1;
					c = a[e * 2] + a[e * 2 + 1] + s;
				}
				for (let t = u; t < e; t++) {
					let e = r(t);
					o[t] = e;
					let n = l.get(e), i = typeof n == "number" ? n : this.options.estimateSize(t);
					a[t * 2] = c, a[t * 2 + 1] = i, c += i + s;
				}
				this._singleLaneMeasurements = {
					flat: a,
					items: o
				};
				let d = is(o, a);
				return this.measurementsCache = d, d;
			}
			let d = this.measurementsCache.slice(0, u), f = Array(a).fill(void 0), p = new Float64Array(a), m = 0;
			for (let e = 0; e < u; e++) {
				let t = d[e];
				t && (f[t.lane] === void 0 && m++, f[t.lane] = e, p[t.lane] = t.end);
			}
			for (let i = u; i < e; i++) {
				let e = r(i), c = this.laneAssignments.get(i), u, h, g = o === "estimate" || l.has(e);
				if (c !== void 0 && this.options.lanes > 1) {
					u = c;
					let e = f[u], r = e === void 0 ? void 0 : d[e];
					h = r ? r.end + s : t + n;
				} else if (m === a) {
					let e = 0, t = p[0], n = f[0];
					for (let r = 1; r < a; r++) {
						let i = p[r];
						(i < t || i === t && f[r] < n) && (e = r, t = i, n = f[r]);
					}
					u = e, h = t + s, g && this.laneAssignments.set(i, u);
				} else u = i % this.options.lanes, h = t + n, g && this.laneAssignments.set(i, u);
				let _ = l.get(e), v = typeof _ == "number" ? _ : this.options.estimateSize(i), y = h + v;
				d[i] = {
					index: i,
					start: h,
					size: v,
					end: y,
					key: e,
					lane: u
				}, f[u] === void 0 && m++, f[u] = i, p[u] = y;
			}
			return this.measurementsCache = d, d;
		}, {
			key: process.env.NODE_ENV !== "production" && "getMeasurements",
			debug: () => this.options.debug
		}), this.calculateRange = as(() => [
			this.getMeasurements(),
			this.getSize(),
			this.getScrollOffset(),
			this.options.lanes
		], (e, t, n, r) => e.length === 0 || t === 0 ? (this.range = null, null) : (this.range = sc(e, t, n, r, r === 1 && this._singleLaneMeasurements !== null ? this._singleLaneMeasurements.flat : null), this.range), {
			key: process.env.NODE_ENV !== "production" && "calculateRange",
			debug: () => this.options.debug
		}), this.getVirtualIndexes = as(() => {
			let e = null, t = null, n = this.calculateRange();
			return n && (e = n.startIndex, t = n.endIndex), this.maybeNotify.updateDeps([
				this.isScrolling,
				e,
				t
			]), [
				this.options.rangeExtractor,
				this.options.overscan,
				this.options.count,
				e,
				t
			];
		}, (e, t, n, r, i) => r === null || i === null ? [] : e({
			startIndex: r,
			endIndex: i,
			overscan: t,
			count: n
		}), {
			key: process.env.NODE_ENV !== "production" && "getVirtualIndexes",
			debug: () => this.options.debug
		}), this.indexFromElement = (e) => {
			let t = this.options.indexAttribute, n = e.getAttribute(t);
			return n ? parseInt(n, 10) : (console.warn(`Missing attribute name '${t}={index}' on measured element.`), -1);
		}, this.shouldMeasureDuringScroll = (e) => {
			if (!this.scrollState || this.scrollState.behavior !== "smooth") return !0;
			let t = this.scrollState.index ?? this.getVirtualItemForOffset(this.scrollState.lastTargetOffset)?.index;
			if (t !== void 0 && this.range) {
				let n = Math.max(this.options.overscan, Math.ceil((this.range.endIndex - this.range.startIndex) / 2)), r = Math.max(0, t - n), i = Math.min(this.options.count - 1, t + n);
				return e >= r && e <= i;
			}
			return !0;
		}, this.measureElement = (e) => {
			if (!e) {
				this.elementsCache.forEach((e, t) => {
					e.isConnected || (this.observer.unobserve(e), this.elementsCache.delete(t));
				});
				return;
			}
			let t = this.indexFromElement(e);
			if (!this.isIndexInRange(t)) return;
			let n = this.options.getItemKey(t), r = this.elementsCache.get(n);
			r !== e && (r && this.observer.unobserve(r), this.observer.observe(e), this.elementsCache.set(n, e)), (!this.isScrolling || this.scrollState) && this.shouldMeasureDuringScroll(t) && this.resizeItem(t, this.options.measureElement(e, void 0, this));
		}, this.resizeItem = (e, t) => {
			if (!this.isIndexInRange(e)) return;
			let n, r, i, a = this._singleLaneMeasurements?.flat;
			if (this.options.lanes === 1 && a != null) i = this.options.getItemKey(e), r = a[e * 2], n = a[e * 2 + 1];
			else {
				let t = this.measurementsCache[e];
				if (!t) return;
				i = t.key, r = t.start, n = t.size;
			}
			let o = this.itemSizeCache.get(i) ?? n, s = t - o;
			if (s !== 0) {
				let a = this.options.anchorTo === "end" && this.scrollState?.behavior !== "smooth" && this.getVirtualDistanceFromEnd() <= this.options.scrollEndThreshold, c = a ? this.getTotalSize() : 0, l = this.getScrollOffset() + this.scrollAdjustments, u = this.itemSizeCache.has(i) ? r + o <= l && this.scrollDirection !== "backward" : r < l, d = this.scrollState?.behavior !== "smooth" && (this.shouldAdjustScrollPositionOnItemSizeChange === void 0 ? u : this.shouldAdjustScrollPositionOnItemSizeChange(this.measurementsCache[e] ?? {
					index: e,
					key: i,
					start: r,
					size: n,
					end: r + n,
					lane: 0
				}, s, this));
				(this.pendingMin === null || e < this.pendingMin) && (this.pendingMin = e), this.itemSizeCache.set(i, t), this.itemSizeCacheVersion++;
				let f = !1;
				a ? f = this.applyScrollAdjustment(this.getTotalSize() - c) : d && (f = this.applyScrollAdjustment(s)), this.notify(f), this._retryClampedAdjustment();
			}
		}, this.getVirtualItems = as(() => [this.getVirtualIndexes(), this.getMeasurements()], (e, t) => {
			let n = [];
			for (let r = 0, i = e.length; r < i; r++) {
				let i = t[e[r]];
				n.push(i);
			}
			return n;
		}, {
			key: process.env.NODE_ENV !== "production" && "getVirtualItems",
			debug: () => this.options.debug
		}), this.getVirtualItemForOffset = (e) => {
			let t = this.getMeasurements();
			if (t.length === 0) return;
			let n = this._singleLaneMeasurements?.flat, r = this.options.lanes === 1 && n != null;
			return os(t[ac(0, t.length - 1, r ? (e) => n[e * 2] : (e) => os(t[e]).start, e)]);
		}, this.getMaxScrollOffset = () => {
			if (!this.scrollElement) return 0;
			if ("scrollHeight" in this.scrollElement) return this.options.horizontal ? this.scrollElement.scrollWidth - this.scrollElement.clientWidth : this.scrollElement.scrollHeight - this.scrollElement.clientHeight;
			{
				let e = this.scrollElement.document.documentElement;
				return this.options.horizontal ? e.scrollWidth - this.scrollElement.innerWidth : e.scrollHeight - this.scrollElement.innerHeight;
			}
		}, this.getVirtualDistanceFromEnd = () => Math.max(this.getTotalSize() - this.getSize() - this.getScrollOffset(), 0), this.getDistanceFromEnd = () => Math.max(this.getMaxScrollOffset() - this.getScrollOffset(), 0), this.isAtEnd = (e = this.options.scrollEndThreshold) => this.getDistanceFromEnd() <= e, this.getOffsetForAlignment = (e, t, n = 0) => {
			if (!this.scrollElement) return 0;
			let r = this.getSize(), i = this.getScrollOffset();
			t === "auto" && (t = e >= i + r ? "end" : "start"), t === "center" ? e += (n - r) / 2 : t === "end" && (e -= r);
			let a = this.getMaxScrollOffset();
			return Math.max(Math.min(a, e), 0);
		}, this.getOffsetForIndex = (e, t = "auto") => {
			e = Math.max(0, Math.min(e, this.options.count - 1));
			let n = this.getSize(), r = this.getScrollOffset(), i = this.measurementsCache[e];
			if (!i) return;
			if (t === "auto") {
				if (i.end >= r + n - this.options.scrollPaddingEnd) t = "end";
				else if (i.start <= r + this.options.scrollPaddingStart) t = "start";
				else return [r, t];
			}
			if (t === "end" && e === this.options.count - 1) return [this.getMaxScrollOffset(), t];
			let a = t === "end" ? i.end + this.options.scrollPaddingEnd : i.start - this.options.scrollPaddingStart;
			return [this.getOffsetForAlignment(a, t, i.size), t];
		}, this.scrollToOffset = (e, { align: t = "start", behavior: n = "auto" } = {}) => {
			this._iosDeferredAdjustment = 0;
			let r = this.getOffsetForAlignment(e, t), i = this.now();
			this.scrollState = {
				index: null,
				align: t,
				behavior: n,
				startedAt: i,
				lastTargetOffset: r,
				stableFrames: 0
			}, this._scrollToOffset(r, {
				adjustments: void 0,
				behavior: n
			}), this.scheduleScrollReconcile();
		}, this.scrollToIndex = (e, { align: t = "auto", behavior: n = "auto" } = {}) => {
			this._iosDeferredAdjustment = 0, e = Math.max(0, Math.min(e, this.options.count - 1));
			let r = this.getOffsetForIndex(e, t);
			if (!r) return;
			let [i, a] = r, o = this.now();
			this.scrollState = {
				index: e,
				align: a,
				behavior: n,
				startedAt: o,
				lastTargetOffset: i,
				stableFrames: 0
			}, this._scrollToOffset(i, {
				adjustments: void 0,
				behavior: n
			}), this.scheduleScrollReconcile();
		}, this.scrollBy = (e, { behavior: t = "auto" } = {}) => {
			let n = this.getScrollOffset() + e, r = this.now();
			this.scrollState = {
				index: null,
				align: "start",
				behavior: t,
				startedAt: r,
				lastTargetOffset: n,
				stableFrames: 0
			}, this._scrollToOffset(n, {
				adjustments: void 0,
				behavior: t
			}), this.scheduleScrollReconcile();
		}, this.scrollToEnd = ({ behavior: e = "auto" } = {}) => {
			this.options.count > 0 ? this.scrollToIndex(this.options.count - 1, {
				align: "end",
				behavior: e
			}) : this.scrollToOffset(Math.max(this.getTotalSize() - this.getSize(), 0), { behavior: e });
		}, this.getTotalSize = () => {
			let e = this.getMeasurements(), t;
			if (e.length === 0) t = this.options.paddingStart;
			else if (this.options.lanes === 1) {
				let n = e.length - 1, r = this._singleLaneMeasurements?.flat;
				t = r == null ? e[n]?.end ?? 0 : r[n * 2] + r[n * 2 + 1];
			} else {
				let n = Array(this.options.lanes).fill(null), r = e.length - 1;
				for (; r >= 0 && n.some((e) => e === null);) {
					let t = e[r];
					n[t.lane] === null && (n[t.lane] = t.end), r--;
				}
				t = Math.max(...n.filter((e) => e !== null));
			}
			return Math.max(t - this.options.scrollMargin + this.options.paddingEnd, 0);
		}, this.takeSnapshot = () => {
			let e = [];
			if (this.itemSizeCache.size === 0) return e;
			let t = this.getMeasurements();
			for (let n of t) n && this.itemSizeCache.has(n.key) && e.push({
				index: n.index,
				key: n.key,
				start: n.start,
				size: n.size,
				end: n.end,
				lane: n.lane
			});
			return e;
		}, this._scrollToOffset = (e, { adjustments: t, behavior: n }) => {
			this._intendedScrollOffset = e + (t ?? 0), this.options.scrollToFn(e, {
				behavior: n,
				adjustments: t
			}, this);
		}, this.measure = () => {
			this.pendingMin = null, this.itemSizeCache.clear(), this.laneAssignments.clear(), this.itemSizeCacheVersion++, this.notify(!1);
		}, this.setOptions(e);
	}
	applyScrollAdjustment(e, t) {
		if (e === 0) return !1;
		if (process.env.NODE_ENV !== "production" && this.options.debug && console.info("correction", e), us() && (this.isScrolling || this._iosTouching || this._iosJustTouchEnded)) return this._iosDeferredAdjustment += e, !1;
		{
			let n = this.getScrollOffset() + this.scrollAdjustments + e, r = this.scrollElement, i = r !== null && ("scrollHeight" in r || "document" in r) ? this.getMaxScrollOffset() : null;
			return this._clampedAdjustment = i !== null && n > i + .5 ? {
				target: n,
				maxAtWrite: i
			} : null, this._scrollToOffset(this.getScrollOffset(), {
				adjustments: this.scrollAdjustments += e,
				behavior: t
			}), this.scrollOffset !== null && (this.scrollOffset += this.scrollAdjustments, this.scrollOffset < 0 && (this.scrollOffset = 0), this.scrollAdjustments = 0), !0;
		}
	}
	scheduleScrollReconcile() {
		this.targetWindow ? this.rafId ??= this.targetWindow.requestAnimationFrame(() => {
			this.rafId = null, this.reconcileScroll();
		}) : this.scrollState = null;
	}
	reconcileScroll() {
		if (!this.scrollState || !this.scrollElement) return;
		if (this.now() - this.scrollState.startedAt > 5e3) {
			this.scrollState = null;
			return;
		}
		let e = this.scrollState.index == null ? void 0 : this.getOffsetForIndex(this.scrollState.index, this.scrollState.align), t = e ? e[0] : this.scrollState.lastTargetOffset, n = t !== this.scrollState.lastTargetOffset;
		if (!n && ss(t, this.getScrollOffset())) {
			if (this.scrollState.stableFrames++, this.scrollState.stableFrames >= 1) {
				this.getScrollOffset() !== t && this._scrollToOffset(t, {
					adjustments: void 0,
					behavior: "auto"
				}), this.scrollState = null;
				return;
			}
		} else if (this.scrollState.stableFrames = 0, n) {
			let e = this.getSize() || 600, n = Math.abs(t - this.getScrollOffset()), r = this.scrollState.behavior === "smooth" && n > e;
			this.scrollState.lastTargetOffset = t, r || (this.scrollState.behavior = "auto"), this._scrollToOffset(t, {
				adjustments: void 0,
				behavior: r ? "smooth" : "auto"
			});
		}
		this.scheduleScrollReconcile();
	}
}, ac = (e, t, n, r) => {
	for (; e <= t;) {
		let i = (e + t) / 2 | 0, a = n(i);
		if (a < r) e = i + 1;
		else if (a > r) t = i - 1;
		else return i;
	}
	return e > 0 ? e - 1 : 0;
};
function oc(e, t, n) {
	let r = 0;
	for (; r <= t;) {
		let i = (r + t) / 2 | 0, a = e[i * 2];
		if (a < n) r = i + 1;
		else if (a > n) t = i - 1;
		else return i;
	}
	return r > 0 ? r - 1 : 0;
}
function sc(e, t, n, r, i) {
	let a = e.length - 1;
	if (e.length <= r) return {
		startIndex: 0,
		endIndex: a
	};
	if (r === 1 && i !== null) {
		let e = oc(i, a, n), r = e, o = n + t;
		for (; r < a && i[r * 2] + i[r * 2 + 1] < o;) r++;
		return {
			startIndex: e,
			endIndex: r
		};
	}
	let o = ac(0, a, (t) => e[t].start, n), s = o;
	if (r === 1) for (; s < a && e[s].end < n + t;) s++;
	else if (r > 1) {
		let i = Array(r).fill(0);
		for (; s < a && i.some((e) => e < n + t);) {
			let t = e[s];
			i[t.lane] = t.end, s++;
		}
		let c = Array(r).fill(n + t);
		for (; o >= 0 && c.some((e) => e >= n);) {
			let t = e[o];
			c[t.lane] = t.start, o--;
		}
		o = Math.max(0, o - o % r), s = Math.min(a, s + (r - 1 - s % r));
	}
	return {
		startIndex: o,
		endIndex: s
	};
}
// ../../node_modules/@tanstack/react-virtual/dist/esm/index.js
var cc = typeof document < "u" ? Z.useLayoutEffect : Z.useEffect;
function lc({ useFlushSync: e = !0, directDomUpdates: t = !1, directDomUpdatesMode: n = "transform", ...r }) {
	let i = Z.useReducer((e) => e + 1, 0)[1], a = Z.useRef({
		enabled: t,
		mode: n,
		container: null,
		lastSize: null,
		lastPositions: /* @__PURE__ */ new WeakMap(),
		prevRange: null
	});
	a.current.enabled = t, a.current.mode = n;
	let o = Z.useRef(!1), s = (e) => {
		let t = a.current;
		if (!t.enabled || !t.container) return;
		let n = e.getTotalSize();
		if (n !== t.lastSize) {
			t.lastSize = n;
			let r = e.options.horizontal ? "width" : "height";
			t.container.style[r] = `${n}px`;
		}
	}, c = (e) => {
		let t = a.current;
		if (!t.enabled || !t.container) return;
		s(e);
		let n = !!e.options.horizontal, r = t.mode === "transform", i = n ? "left" : "top", o = e.options.scrollMargin, c = e.getVirtualItems();
		for (let a of c) {
			let s = a.start - o, c = e.elementsCache.get(a.key);
			c && t.lastPositions.get(c) !== s && (t.lastPositions.set(c, s), r ? c.style.transform = n ? `translate3d(${s}px, 0, 0)` : `translate3d(0, ${s}px, 0)` : c.style[i] = `${s}px`);
		}
	}, l = {
		...r,
		onChange: (t, n) => {
			var s;
			let l = a.current, u = !0;
			if (l.enabled) {
				c(t);
				let e = t.range, n = l.prevRange;
				(u = !n || n.isScrolling !== t.isScrolling || n.startIndex !== e?.startIndex || n.endIndex !== e?.endIndex) && (l.prevRange = e ? {
					startIndex: e.startIndex,
					endIndex: e.endIndex,
					isScrolling: t.isScrolling
				} : null);
			}
			u && (e && n && !o.current ? _o(i) : i()), (s = r.onChange) == null || s.call(r, t, n);
		}
	}, [u] = Z.useState(() => {
		let e = new ic(l), t = e.measureElement;
		return e.measureElement = (e) => {
			o.current = !0;
			try {
				t(e);
			} finally {
				o.current = !1;
			}
		}, Object.assign(e, { containerRef: (t) => {
			let n = a.current;
			if (n.container = t, n.lastSize = null, t && n.enabled) {
				let r = e.getTotalSize();
				n.lastSize = r;
				let i = e.options.horizontal ? "width" : "height";
				t.style[i] = `${r}px`;
			}
		} });
	});
	return u.setOptions(l), cc(() => u._didMount(), []), cc(() => (s(u), u._willUpdate())), cc(() => {
		c(u);
	}), u;
}
// ../ui-foundation/src/lib/useVirtualList.ts
function uc({ pinnedIndex: e, ...t }) {
	let n = function(e) {
		return lc({
			observeElementRect: ms,
			observeElementOffset: ec,
			scrollToFn: nc,
			...e
		});
	}({
		...t,
		rangeExtractor(t) {
			let n = ps(t);
			return e < 0 || e >= t.count || n.includes(e) ? n : [...n, e].sort((e, t) => e - t);
		}
	});
	return {
		rows: n.getVirtualItems(),
		totalSize: n.getTotalSize(),
		measureElement: n.measureElement,
		scrollToIndex: n.scrollToIndex
	};
}
// ../ui-foundation/src/lib/ChoiceFieldShell.tsx
function dc({ compact: e, disabled: t, invalid: n, open: r, grouped: a, ghost: o, className: c }) {
	let l = e ? _ : s;
	return o && !n && !a ? cn(i, z, l, "group min-h-8 min-w-0 max-w-full rounded-[var(--pc-radius-button)] border-0 bg-transparent", D, t ? "cursor-not-allowed opacity-50" : [
		"[--pc-internal-control-rest-surface:transparent]",
		"[--pc-internal-control-ink:var(--pc-color-input-foreground,var(--pc-resolved-theme-foreground))]",
		"[--pc-color-control-background-hover:var(--pc-color-button-background-hover,var(--pc-context-control-hover,var(--pc-resolved-control-hover-surface,var(--pc-palette-inset-background))))]",
		"[--pc-color-control-background-active:var(--pc-color-button-background-active,var(--pc-context-control-pressed,var(--pc-resolved-control-pressed-surface,var(--pc-palette-strong-selection-background))))]",
		"not-active:hover:bg-[var(--pc-color-control-background-hover)] active:bg-[var(--pc-color-control-background-active)]",
		"not-active:hover:[&_:is(button[role=combobox],select)]:text-[var(--pc-color-button-foreground-hover,var(--pc-color-button-foreground,var(--pc-resolved-control-hover-ink,var(--pc-internal-control-ink))))]",
		"active:[&_:is(button[role=combobox],select)]:text-[var(--pc-color-button-foreground-active,var(--pc-color-button-foreground,var(--pc-resolved-control-pressed-ink,var(--pc-internal-control-ink))))]"
	], c) : cn(i, z, "group min-w-0 max-w-full", a ? "min-h-full border-0 bg-transparent px-0 shadow-none" : [
		u,
		l,
		n ? an : N,
		r && !t && !n && ["[box-shadow:0_0_0_var(--pc-size-input-focus-ring,3px)_var(--pc-color-input-focus-ring,var(--pc-color-input-focus-border,var(--pc-palette-input-focus-border,var(--pc-resolved-theme-foreground))))]", "border-[var(--pc-color-input-focus-border,var(--pc-palette-input-focus-border,var(--pc-color-input-focus-ring,var(--pc-resolved-theme-foreground))))]"]
	], c);
}
function fc(e, t) {
	return cn(f, h, e && "text-[var(--pc-color-input-error-foreground,var(--pc-internal-cashier-field-error-fallback,var(--pc-resolved-theme-foreground)))]", t);
}
function pc({ open: e, spinOnGroupFocus: t }) {
	return /* @__PURE__ */ Q("span", {
		"data-pc-ui": "",
		"data-slot": "choice-field-chevron",
		className: "inline-flex shrink-0",
		children: /* @__PURE__ */ Q(ge, { className: tt({
			isOpen: e,
			spinOnGroupFocus: t
		}) })
	});
}
// ../ui-foundation/src/lib/useScrollEdgeFade.ts
var mc = 16, hc = .82;
function gc(e, t) {
	return e <= .5 ? 1 : 1 - hc * Math.min(1, e / Math.min(t, mc));
}
function _c(e, t, { headerRef: n, documentOffset: r = 0, enabled: i = !0, observeViewportChildren: a } = {}) {
	lo(() => {
		if (!i) return;
		let r = e.current, o = t.current, s = n?.current, c = r?.ownerDocument.defaultView;
		if (!r || !o || !c) return;
		let l = s && o.contains(s), u, d = "", f = () => {
			u = void 0;
			let e = r.clientHeight, t = Math.max(0, r.scrollHeight - e), n = Math.max(0, Math.min(r.scrollTop, t)), i = t - n, a = n, c = 0;
			if (s && e > 0) {
				let t = s.getBoundingClientRect();
				if (t.height > 0) {
					let n = r.getBoundingClientRect(), i = n.height / r.offsetHeight || 1, s = (t.bottom - n.top) / i;
					c = Math.max(0, Math.min(e, s - r.clientTop));
					let u = o.getBoundingClientRect().top, d = l ? t.top : t.bottom;
					a = Math.max(0, (d - u) / i);
				}
			}
			let f = gc(a, a + i), p = gc(i, t), m = t > 0 && e > c && (f < 1 || p < 1), h = m ? `${String(c)} ${String(f)} ${String(p)}` : "";
			h !== d && (d = h, r.toggleAttribute("data-scroll-edge-fade", m), m && (r.style.setProperty("--pc-scroll-edge-inset", `${String(c)}px`), r.style.setProperty("--pc-scroll-edge-leading", String(f)), r.style.setProperty("--pc-scroll-edge-trailing", String(p))));
		}, p = () => {
			u ??= c.requestAnimationFrame(f);
		};
		f(), r.addEventListener("scroll", p, { passive: !0 });
		let m = typeof ResizeObserver == "function" ? new ResizeObserver(p) : void 0;
		if (m?.observe(r), m?.observe(o), s && m?.observe(s), a && m) for (let e of Array.from(r.children)) e !== o && e !== s && m.observe(e);
		return m || c.addEventListener("resize", p), () => {
			r.removeEventListener("scroll", p), m?.disconnect(), m || c.removeEventListener("resize", p), u !== void 0 && c.cancelAnimationFrame(u), r.removeAttribute("data-scroll-edge-fade");
			for (let e of [
				"inset",
				"leading",
				"trailing"
			]) r.style.removeProperty(`--pc-scroll-edge-${e}`);
		};
	}, [
		e,
		t,
		n,
		r,
		i,
		a
	]);
}
// ../../node_modules/@base-ui/utils/useOnFirstRender.mjs
function el(e) {
	let t = Z.useRef(!0);
	t.current && (t.current = !1, e());
}
// ../../node_modules/@base-ui/react/floating-ui-react/hooks/gridNavigation.mjs
function tl(e, t, n, r, i, a, o, s, c, l = 2) {
	let u = nr(n.current, {
		event: e,
		orientation: r,
		loopFocus: i,
		rtl: a,
		cols: l,
		disabledIndices: o,
		minIndex: s,
		maxIndex: c,
		prevIndex: t > c ? s : t,
		stopEvent: !0
	});
	return pr(n.current, u) ? void 0 : u;
}
// ../../node_modules/@base-ui/react/combobox/root/ComboboxRootContext.mjs
var nl = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (nl.displayName = "ComboboxRootContext");
var rl = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (rl.displayName = "ComboboxFloatingContext");
var il = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (il.displayName = "ComboboxDerivedItemsContext");
var al = /*#__PURE__*/ Z.createContext(!1);
process.env.NODE_ENV !== "production" && (al.displayName = "ComboboxHasItemsContext");
var ol = /*#__PURE__*/ Z.createContext("");
process.env.NODE_ENV !== "production" && (ol.displayName = "ComboboxInputValueContext");
function sl() {
	let e = Z.useContext(nl);
	if (!e) throw Error(process.env.NODE_ENV === "production" ? dn(22) : "Base UI: ComboboxRootContext is missing. Combobox parts must be placed within <Combobox.Root>.");
	return e;
}
function cl() {
	let e = Z.useContext(rl);
	if (!e) throw Error(process.env.NODE_ENV === "production" ? dn(23) : "Base UI: ComboboxFloatingContext is missing. Combobox parts must be placed within <Combobox.Root>.");
	return e;
}
function ll() {
	let e = Z.useContext(il);
	if (!e) throw Error(process.env.NODE_ENV === "production" ? dn(24) : "Base UI: ComboboxItemsContext is missing. Combobox parts must be placed within <Combobox.Root>.");
	return e;
}
function ul() {
	return Z.useContext(ol);
}
// ../../node_modules/@base-ui/utils/areArraysEqual.mjs
function dl(e, t, n = Object.is) {
	let { length: r } = e;
	if (r !== t.length) return !1;
	for (let i = 0; i < r; i += 1) if (!n(e[i], t[i])) return !1;
	return !0;
}
// ../../node_modules/@base-ui/react/internals/itemEquality.mjs
var fl = (e, t) => Object.is(e, t);
function pl(e, t, n) {
	return e == null || t == null ? Object.is(e, t) : n(e, t);
}
function ml(e, t, n) {
	return Array.isArray(e) && Array.isArray(t) ? !dl(e, t, (e, t) => pl(e, t, n)) : e !== t;
}
function hl(e, t, n) {
	return e ? e.some((e) => e !== void 0 && pl(t, e, n)) : !1;
}
function gl(e, t, n) {
	return e ? e.findIndex((e) => e !== void 0 && pl(e, t, n)) : -1;
}
function _l(e, t) {
	if (t !== fl) return (n) => hl(e, n, t);
	let n = new Set(e);
	return n.delete(void 0), (t) => n.has(t) && (t !== 0 || e.some((e) => Object.is(t, e)));
}
function eu(e, t, n, r) {
	let i = r && Array.isArray(t) ? e.findIndex(_l(t, n)) : gl(e, t, n);
	return i === -1 ? null : i;
}
function tu(e, t, n, r, i, a) {
	return hl(r, t, i) ? a != null && e > a && hl(r, n[a], i) ? a : e : e === a ? eu(n, r, i, !0) : a;
}
function nu(e, t, n) {
	return e.filter((e) => !pl(t, e, n));
}
function ru(e) {
	var t = e?.[0];
	return typeof t == "object" && !!t && Array.isArray(t.items);
}
function iu(e) {
	return ru(e) ? e.flatMap((e) => e.items) : e;
}
function au(e) {
	if (!Array.isArray(e)) return e != null && "null" in e;
	let t = e;
	if (ru(t)) {
		for (let e of t) for (let t of e.items) if (t && t.value == null && t.label != null) return !0;
		return !1;
	}
	for (let e of t) if (e && e.value == null && e.label != null) return !0;
	return !1;
}
function ou(e, t) {
	if (t && e != null) return t(e) ?? "";
	if (e && typeof e == "object") {
		if ("label" in e && e.label != null) return String(e.label);
		if ("value" in e) return String(e.value);
	}
	return me(e);
}
function su(e, t) {
	return t && e != null ? t(e) ?? "" : e && typeof e == "object" && "value" in e && "label" in e ? me(e.value) : me(e);
}
// ../../node_modules/@base-ui/react/combobox/store.mjs
var cu = {
	id: (e) => e.id,
	labelId: (e) => e.labelId,
	items: (e) => e.items,
	selectedValue: (e) => e.selectedValue,
	hasSelectionChips: (e) => {
		let t = e.selectedValue;
		return Array.isArray(t) && t.length > 0;
	},
	hasSelectedValue: (e) => {
		let { selectedValue: t, selectionMode: n } = e;
		return t == null ? !1 : n === "multiple" && Array.isArray(t) ? t.length > 0 : !0;
	},
	hasNullItemLabel: (e, t) => t ? au(e.items) : !1,
	open: (e) => e.open,
	mounted: (e) => e.mounted,
	forceMounted: (e) => e.forceMounted,
	inline: (e) => e.inline,
	activeIndex: (e) => e.activeIndex,
	selectedIndex: (e) => e.selectedIndex,
	isActive: (e, t) => e.activeIndex === t,
	isSelected: (e, t) => {
		let n = e.isItemEqualToValue, r = e.selectedValue;
		return Array.isArray(r) ? r.some((e) => pl(t, e, n)) : pl(t, r, n);
	},
	transitionStatus: (e) => e.transitionStatus,
	popupProps: (e) => e.popupProps,
	listProps: (e) => e.listProps,
	inputProps: (e) => e.inputProps,
	triggerProps: (e) => e.triggerProps,
	itemProps: (e) => e.itemProps,
	positionerElement: (e) => e.positionerElement,
	listElement: (e) => e.listElement,
	popupId: (e) => e.popupId,
	triggerElement: (e) => e.triggerElement,
	inputElement: (e) => e.inputElement,
	inputGroupElement: (e) => e.inputGroupElement,
	popupSide: (e) => e.popupSide,
	openMethod: (e) => e.openMethod,
	inputInsidePopup: (e) => e.inputInsidePopup,
	inputOwnsFormValue: (e) => e.inputOwnsFormValue,
	selectionMode: (e) => e.selectionMode,
	name: (e) => e.name,
	form: (e) => e.form,
	disabled: (e) => e.disabled,
	readOnly: (e) => e.readOnly,
	required: (e) => e.required,
	grid: (e) => e.grid,
	virtualized: (e) => e.virtualized,
	itemToStringLabel: (e) => e.itemToStringLabel,
	isItemEqualToValue: (e) => e.isItemEqualToValue,
	modal: (e) => e.modal,
	autoHighlight: (e) => e.autoHighlight
};
// ../../node_modules/@base-ui/react/combobox/root/utils/index.mjs
function lu(e) {
	return e == null ? void 0 : `${e}-popup`;
}
// ../../node_modules/@base-ui/utils/stringifyLocale.mjs
function uu(e) {
	return Array.isArray(e) ? e.map((e) => uu(e)).join(",") : e == null ? "" : String(e);
}
// ../../node_modules/@base-ui/react/internals/filter.mjs
var du = /* @__PURE__ */ new Map(), fu = function(e = {}) {
	let t = {
		usage: "search",
		sensitivity: "base",
		ignorePunctuation: !0,
		...e
	}, n = `${uu(e.locale)}|${JSON.stringify(t)}`, r = du.get(n);
	if (r) return r;
	let i = new Intl.Collator(e.locale, t), a = {
		contains(e, t, n) {
			if (!t) return !0;
			let r = ou(e, n);
			for (let e = 0; e <= r.length - t.length; e += 1) if (i.compare(r.slice(e, e + t.length), t) === 0) return !0;
			return !1;
		},
		startsWith(e, t, n) {
			if (!t) return !0;
			let r = ou(e, n);
			return i.compare(r.slice(0, t.length), t) === 0;
		},
		endsWith(e, t, n) {
			if (!t) return !0;
			let r = ou(e, n), a = t.length;
			return r.length >= a && i.compare(r.slice(r.length - a), t) === 0;
		}
	};
	return du.set(n, a), a;
}, pu = Symbol("none"), mu = {
	value: pu,
	index: -1
};
// ../../node_modules/@base-ui/react/combobox/items/itemCollection.mjs
function hu(e, t, n) {
	let r = e.get(t);
	if (r !== void 0 || n === fl) return r;
	for (let [r, i] of e) if (pl(r, t, n)) return i;
}
// ../../node_modules/@base-ui/react/combobox/root/AriaCombobox.mjs
function gu(e) {
	let { id: t, onOpenChangeComplete: n, defaultSelectedValue: i = null, selectedValue: a, onSelectedValueChange: o, defaultInputValue: s, inputValue: c, open: l, defaultOpen: u = !1, selectionMode: d, onItemHighlighted: f, name: p, form: m, disabled: h = !1, readOnly: _ = !1, required: v = !1, inputRef: b, grid: x = !1, items: S, filteredItems: C, filter: w, filterQuery: T, openOnInputClick: E = !0, autoHighlight: D = !1, keepHighlight: O = !1, highlightItemOnHover: k = !0, loopFocus: A = !0, itemToStringLabel: j, itemToStringValue: M, isItemEqualToValue: N = fl, virtualized: P = !1, inline: F = !1, fillInputOnItemPress: I = !0, modal: L = !1, limit: R = -1, autoComplete: ee = "list", formAutoComplete: te, locale: ne, submitOnItemClick: re = !1 } = e, { clearErrors: ie } = _e(), { setDirty: z, validityData: ae, setFilled: oe, name: ce, disabled: le, setTouched: ue, setFocused: de, validationMode: fe, validation: pe } = ft(), me = ti(), he = se({ id: t }), ge = fu({ locale: ne }), et = Array.isArray(S) ? null : S;
	if (et && typeof et.label != "function") throw Error(process.env.NODE_ENV === "production" ? dn(100) : "Base UI: the `items` prop received an object that is not a collection, so its items cannot be read. Pass an array of items, an array of groups with items, or the result of `createItems()`. See https://base-ui.com/react/components/combobox#createitems");
	let tt = et ? et.data : S, nt = et?.value, rt = nt ? void 0 : tt, it = Z.useMemo(() => {
		if (!C || !nt) return;
		let e = iu(C), t = e.map(nt), n;
		return {
			values: t,
			findItem(r, i) {
				if (!n) {
					n = /* @__PURE__ */ new Map();
					for (let r = 0; r < t.length; r += 1) n.has(t[r]) || n.set(t[r], e[r]);
				}
				return hu(n, r, i);
			}
		};
	}, [C, nt]), at = Z.useMemo(() => et ? (e) => et.label(e, N, (e) => {
		let t = it?.findItem(e, N);
		return t == null ? ou(e, j) : et.itemLabel(t);
	}) : j, [
		et,
		j,
		it,
		N
	]), ot = Z.useMemo(() => et ? Object.assign((e) => et.itemLabel(e), { selected: (e) => ou(e, at) }) : j, [
		et,
		at,
		j
	]);
	function ct(e) {
		return ou(e, at);
	}
	let [ut, pt] = Z.useState(!1), [B, mt] = Z.useState(null), ht = Z.useRef(B), gt = Z.useRef([]), en = Z.useRef([]), tn = Z.useRef(null), nn = Z.useRef(null), rn = Z.useRef(null), an = Z.useRef(null), on = Z.useRef(null), cn = Z.useRef(!0), un = Z.useRef(!1), pn = Z.useRef(null), hn = Z.useRef(null), gn = Z.useRef(null), _n = Z.useRef(mu), V = Z.useRef(null), nr = Z.useRef([]), ir = Z.useRef(null), ar = le || h, sr = ce ?? p, H = d === "multiple", lr = d === "single", dr = c !== void 0 || s !== void 0, fr = tt !== void 0, pr = C !== void 0, mr;
	mr = D === "always" ? "always" : D ? "input-change" : !1;
	let [U, ei] = dt({
		controlled: a,
		default: H ? i ?? or : i,
		name: "Combobox",
		state: "selectedValue"
	}), ni = Z.useMemo(() => w === null ? () => !0 : w === void 0 ? function(e, t) {
		return (n, r) => n != null && e.contains(n, r, t);
	}(ge, ot) : w, [
		w,
		ge,
		ot
	]), ii = to(() => dr ? s ?? "" : lr ? ct(U) : "").current, [G, ai] = dt({
		controlled: c,
		default: ii,
		name: "Combobox",
		state: "inputValue"
	}), [K, oi] = dt({
		controlled: l,
		default: u,
		name: "Combobox",
		state: "open"
	}), si = ru(tt), q = !K && B !== null ? B : String(G).trim(), di = lr ? ct(U) : "", fi = lr && !ut && q !== "" && di.length === q.length && ge.contains(di, q), pi = fi ? "" : T ?? q, hi = fr && pr && fi && (!et || et.hasValue(U, N)), gi = Z.useMemo(() => tt ? iu(tt) : or, [tt]), _i = Z.useMemo(() => {
		if (C && !hi) return C;
		if (!tt) return or;
		if (si) {
			let e = tt, t = [], n = 0;
			for (let r of e) {
				if (R > -1 && n >= R) break;
				let e = R > -1 ? R - n : 1e400, i = pi === "" ? r.items.slice(0, e) : [];
				if (pi !== "") for (let t of r.items) {
					if (i.length >= e) break;
					ni(t, pi, ot) && i.push(t);
				}
				if (i.length > 0) {
					let e = {
						...r,
						items: i
					};
					t.push(e), n += i.length;
				}
			}
			return t;
		}
		if (pi === "") return R > -1 ? gi.slice(0, R) : gi;
		let e = [];
		for (let t of gi) {
			if (R > -1 && e.length >= R) break;
			ni(t, pi, ot) && e.push(t);
		}
		return e;
	}, [
		C,
		hi,
		tt,
		si,
		pi,
		R,
		ni,
		ot,
		gi
	]), J = Z.useMemo(() => {
		if (it && _i === C) return it.values;
		let e = iu(_i);
		return nt ? e.map((e) => nt(e)) : e;
	}, [
		_i,
		C,
		it,
		nt
	]), Y = to(() => {
		let e = null;
		return F && K && fr && d !== "none" && (e = eu(J, U, N, H)), new mi({
			id: he,
			labelId: void 0,
			selectedValue: U,
			open: K,
			items: rt,
			selectionMode: d,
			name: sr,
			form: m,
			disabled: ar,
			readOnly: _,
			required: v,
			grid: x,
			virtualized: P,
			openOnInputClick: E,
			itemToStringLabel: at,
			isItemEqualToValue: N,
			modal: L,
			autoHighlight: mr,
			submitOnItemClick: re,
			hasInputValue: dr,
			mounted: !1,
			forceMounted: !1,
			transitionStatus: "idle",
			inline: F,
			activeIndex: null,
			selectedIndex: e,
			popupProps: {},
			listProps: {},
			inputProps: {},
			triggerProps: {},
			itemProps: ur,
			positionerElement: null,
			listElement: null,
			popupId: void 0,
			triggerElement: null,
			inputElement: null,
			inputGroupElement: null,
			popupSide: null,
			openMethod: null,
			inputInsidePopup: !0,
			inputOwnsFormValue: d === "none"
		}, {
			onOpenChangeComplete: mn,
			setOpen: mn,
			setInputValue: mn,
			setSelectedValue: mn,
			setIndices: mn,
			handleSelection: mn,
			forceMount: mn,
			requestSubmit: mn,
			listRef: gt,
			labelsRef: en,
			popupRef: tn,
			emptyRef: on,
			inputRef: nn,
			startDismissRef: rn,
			endDismissRef: an,
			keyboardActiveRef: cn,
			chipsContainerRef: pn,
			clearRef: hn,
			valuesRef: nr,
			pointerDownItemRef: ir,
			selectionEventRef: gn
		}, cu);
	}).current, ta = d === "none" ? G : U, na = Z.useMemo(() => d === "none" ? ta : Array.isArray(U) ? U.map((e) => su(e, M)) : su(U, M), [
		ta,
		M,
		d,
		U
	]), ra = W(f), ia = W(n), aa = Y.useState("activeIndex"), oa = Y.useState("selectedIndex"), sa = Y.useState("positionerElement"), la = Y.useState("listElement"), da = Y.useState("triggerElement"), _a = Y.useState("inputElement"), eo = Y.useState("inputGroupElement"), no = Y.useState("inline"), ro = Y.useState("inputInsidePopup"), io = Y.useState("inputOwnsFormValue"), ao = lr && !ro && G === di, oo = pa(da), { mounted: so, setMounted: co, transitionStatus: lo } = ua(K), { openMethod: uo, triggerProps: fo } = g(K), po = W(() => na);
	lt(ro ? oo : nn, he, ta, po, !ar, p);
	let mo = W(() => {
		tt ? en.current = J.map(ct) : Y.set("forceMounted", !0);
	}), go = W((e, t, n) => {
		if (t === -1) {
			if (_n.current === mu) return;
			_n.current = mu;
		} else _n.current = {
			value: e,
			index: t
		};
		ra(e, li(n, void 0, { index: t }));
	}), _o = W((e) => {
		let t = {};
		e.activeIndex !== void 0 && (t.activeIndex = e.activeIndex), e.selectedIndex !== void 0 && (t.selectedIndex = e.selectedIndex), Y.update(t);
		let n = e.activeIndex;
		if (n === void 0) return;
		let r = e.type || "none";
		n === null ? go(void 0, -1, r) : go(nr.current[n], n, r);
	}), es = W((t, n) => {
		if (e.onInputValueChange?.(t, n), !n.isCanceled) {
			if (un.current = n.reason === gr, n.reason === "input-change") {
				K && B !== null && mt(null);
				let e = n.event, r = e.inputType;
				if (e.type === "compositionend" || r != null && r !== "" && r !== "insertReplacementText") {
					let e = t.trim() !== "";
					e && pt(!0), V.current = { hasQuery: e };
					let n = Y.state.listElement;
					if (!Y.state.virtualized && n) {
						let e = tn.current;
						for (let t of er(n.firstElementChild ?? n)) {
							if (!rr(t) || (e ? !ca(e, t) : t.getAttribute("role") === "dialog")) break;
							if (st(t)) {
								t.scrollTop = 0;
								break;
							}
						}
					}
					e && mr && Y.state.activeIndex == null && (K || no) && Y.set("activeIndex", 0);
				}
			} else n.reason === "input-clear" && t === "" && Y.state.inputInsidePopup && (V.current = {
				hasQuery: !1,
				selection: !0
			});
			ai(t);
		}
	}), ts = W((e) => {
		let t = !e && ro && !no && G !== "" && (String(G).trim() === B || G === di);
		!e && (t || G === "" || ao) && pt(!1), mt(null), t && es("", X(gr));
	}), rs = W((t, n) => {
		if (K !== t && (n.reason === "escape-key" && fr && J.length === 0 && !on.current && n.allowPropagation(), e.onOpenChange?.(t, n), !n.isCanceled && (t && B !== null && ts(n.reason === ga), !t && ut && (lr ? (no || mt(q), q === "" && pt(!1)) : H && (no || mt(q), ro && _o({ activeIndex: null }), !ro || no) && es("", X(gr, n.event, void 0, { isItemPress: n.reason === ha }))), oi(t), !t && ro && (n.reason === "focus-out" || n.reason === "outside-press") && (ue(!0), de(!1), fe === "onBlur")))) {
			let e = d === "none" ? G : U;
			pe.commit(e);
		}
	}), is = W((e, t) => {
		o?.(e, t), t.isCanceled || (ei(e), (d === "none" && tn.current && I || lr && !Y.state.inputInsidePopup) && es(ct(e), X(t.reason, t.event)));
	}), as = W((e, t) => {
		let n = ma(e), r = gn.current ?? e;
		gn.current = null;
		let i = X(ha, r), a = n?.closest("a")?.getAttribute("href");
		if (a) a.startsWith("#") && rs(!1, i);
		else if (H) {
			let e = Array.isArray(U) ? U : [], n = hl(e, t, N), r = n ? nu(e, t, N) : [...e, t];
			if (is(r, i), i.isCanceled || !(nn.current && nn.current.value.trim() !== "")) return;
			if (Y.state.inputInsidePopup) {
				es("", X(gr, i.event, void 0, { isItemPress: !0 }));
				let e = V.current;
				e && !n && (e.toggledValue = t);
			} else rs(!1, i);
		} else {
			if (is(t, i), i.isCanceled) return;
			rs(!1, i);
		}
	}), os = W(() => {
		let e = pe.inputRef.current?.form ?? Y.state.inputElement?.form;
		e && typeof e.requestSubmit == "function" && e.requestSubmit();
	}), ss = W(() => {
		if (co(!1), ia?.(!1), pt(!1), mt(null), _o(d === "none" ? {
			activeIndex: null,
			selectedIndex: null
		} : { activeIndex: null }), H && nn.current && nn.current.value !== "" && !un.current && es("", X(gr)), lr) {
			if (Y.state.inputInsidePopup) nn.current && nn.current.value !== "" && es("", X(gr));
			else {
				let e = ct(U);
				nn.current && nn.current.value !== e && es(e, X(e === "" ? gr : cr));
			}
		}
	}), cs = Z.useMemo(() => no && sa ? { current: sa.closest("[role=\"dialog\"]") } : tn, [no, sa]);
	ui({
		enabled: !e.actionsRef,
		open: K,
		ref: cs,
		onComplete() {
			K || ss();
		}
	}), Z.useImperativeHandle(e.actionsRef, () => ({ unmount: ss }), [ss]), tr(function() {
		let e = ht.current !== null && B === null;
		if (ht.current = B, K && (!e || !fr) || (K || (ir.current = null), d === "none")) return;
		let t = fr ? J : nr.current;
		_o({ selectedIndex: eu(t, U, N, H) });
	}, [
		K,
		B,
		U,
		d,
		H,
		fr,
		J,
		N,
		_o
	]), tr(() => {
		tt && (nr.current = J, gt.current.length = J.length);
	}, [tt, J]), tr(() => {
		let e = V.current;
		if (e) {
			let t = K || no || Y.state.positionerElement?.hidden === !1;
			if (e.hasQuery) mr && t && Y.set("activeIndex", 0), V.current = null;
			else if (String(G).trim() === "" && (V.current = null, t)) {
				let t = e.selection;
				mr === "always" && !t && Y.state.selectionMode === "none" && Y.set("activeIndex", 0), queueMicrotask(() => {
					if (!Y.state.open && !Y.state.inline || nn.current && nn.current.value.trim() !== "") return;
					let n = Y.state.selectedValue, r = Y.state.selectionMode === "multiple";
					if (r && Array.isArray(n) ? n.length > 0 : Y.state.selectionMode !== "none" && n != null) {
						let t = fr || pr ? J : nr.current, i = gl(t, e.toggledValue, Y.state.isItemEqualToValue);
						Y.set("activeIndex", i === -1 ? eu(t, n, Y.state.isItemEqualToValue, r) : i);
					} else t ? Y.set("activeIndex", null) : mr === "always" && Y.set("activeIndex", 0);
				});
			}
		}
		if (!K && !no) return;
		let t = fr || pr ? J : nr.current, n = Y.state.activeIndex;
		if (n == null) {
			if (mr === "always" && t.length > 0) {
				Y.set("activeIndex", 0);
				return;
			}
			go(void 0, -1, cr);
			return;
		}
		if (n >= t.length) {
			go(void 0, -1, cr), Y.set("activeIndex", null);
			return;
		}
		let r = t[n], i = _n.current.value, a = i !== pu && pl(r, i, Y.state.isItemEqualToValue);
		_n.current.index === n && a || go(r, n, cr);
	}, [
		aa,
		mr,
		go,
		pr,
		fr,
		J,
		no,
		K,
		Y,
		G
	]), tr(() => {
		oe(d === "none" ? String(G) !== "" : H ? Array.isArray(U) && U.length > 0 : U != null);
	}, [
		oe,
		d,
		G,
		U,
		H
	]), Z.useEffect(() => {
		fr && mr && J.length === 0 && _o({ activeIndex: null });
	}, [
		fr,
		mr,
		J.length,
		_o
	]);
	let ls = !1;
	function us() {
		!ls && G !== di && (ls = !0, es(di, X(cr)));
	}
	function ds() {
		lr && !dr && !ro && !ut && us();
	}
	y(q, function() {
		K && q !== "" && q !== String(ii) && !ao && pt(!0);
	}), y(K, function() {
		K && B !== null && ts(!1);
	}), y(U, function() {
		d !== "none" && (ie(sr), z(ml(U, ae.initialValue, N)), pe.change(U), lr && !dr && !ro && us());
	}), y(di, ds), y(tt, ds), y(G, function() {
		d === "none" && (ie(sr), z(G !== ae.initialValue), pe.change(G));
	});
	let fs = ns({
		open: no ? !0 : K,
		onOpenChange: rs,
		elements: {
			reference: ro ? da : _a,
			floating: sa
		}
	}), ps = x ? "grid" : "listbox", ms = K || no, hs = ms ? "true" : "false", gs = Z.useMemo(() => {
		let e = _a?.tagName === "INPUT", t = _a == null || e, n = t || ms, r = t ? {
			autoComplete: "off",
			spellCheck: "false",
			autoCorrect: "off",
			autoCapitalize: "none"
		} : {};
		return n && (r.role = "combobox", r["aria-expanded"] = hs, r["aria-haspopup"] = ps, r["aria-controls"] = ms ? la?.id : void 0, r["aria-autocomplete"] = _ ? "none" : ee), {
			reference: r,
			floating: { role: "presentation" }
		};
	}, [
		_a,
		ms,
		hs,
		ps,
		la?.id,
		ee,
		_
	]), _s = _t(fs, {
		enabled: !ar && E,
		event: "mousedown-only",
		toggle: !1,
		touchOpenDelay: ro ? 0 : 100,
		reason: fn
	}), ec = ci(fs, {
		enabled: !ar && !no,
		outsidePressEvent: {
			mouse: "sloppy",
			touch: "intentional"
		},
		bubbles: no ? !0 : void 0,
		outsidePress(e) {
			let t = ma(e);
			return !ca(da, t) && !ca(hn.current, t) && !ca(pn.current, t) && !ca(eo, t);
		}
	}), tc = r(fs, {
		enabled: !ar,
		id: he,
		listRef: gt,
		activeIndex: aa,
		selectedIndex: oa,
		virtual: !0,
		loopFocus: A,
		allowEscape: A && !mr,
		focusItemOnOpen: ut || d === "none" && !mr ? !1 : "auto",
		focusItemOnHover: k,
		resetOnPointerLeave: !O,
		orientation: x ? "horizontal" : void 0,
		rtl: me === "rtl",
		disabledIndices: or,
		grid: x ? tl : void 0,
		onNavigate(e, t) {
			(t || K) && lo !== "ending" && _o(t ? {
				activeIndex: e,
				type: cn.current ? _r : ln
			} : { activeIndex: e });
		}
	}), nc = Z.useMemo(() => ri(tc.reference, { onKeyDown(e) {
		x && Y.state.activeIndex == null && (e.key === "ArrowLeft" || e.key === "ArrowRight") && e.preventBaseUIHandler();
	} }, ec.reference, _s.reference, gs.reference), [
		tc.reference,
		ec.reference,
		_s.reference,
		gs.reference,
		x,
		Y
	]), rc = Z.useMemo(() => ri(sn, ec.floating), [ec.floating]), ic = Z.useMemo(() => ri(tc.floating, gs.floating), [tc.floating, gs.floating]), ac = Z.useMemo(() => {
		let e = tc.item;
		return e ? {
			...e,
			onFocus: void 0
		} : ur;
	}, [tc.item]);
	Y.useContextCallback("setOpen", rs), Y.useContextCallback("setInputValue", es), Y.useContextCallback("setSelectedValue", is), Y.useContextCallback("setIndices", _o), Y.useContextCallback("handleSelection", as), Y.useContextCallback("forceMount", mo), Y.useContextCallback("requestSubmit", os), Y.useContextCallback("onOpenChangeComplete", n), el(() => {
		Y.update({
			inline: F,
			popupProps: rc,
			listProps: ic,
			inputProps: nc,
			triggerProps: fo,
			itemProps: ac
		});
	});
	let oc = {
		id: he,
		selectedValue: U,
		open: K,
		mounted: so,
		transitionStatus: lo,
		items: rt,
		inline: F,
		popupProps: rc,
		listProps: ic,
		inputProps: nc,
		triggerProps: fo,
		itemProps: ac,
		openMethod: uo,
		selectionMode: d,
		name: sr,
		form: m,
		disabled: ar,
		readOnly: _,
		required: v,
		grid: x,
		virtualized: P,
		openOnInputClick: E,
		itemToStringLabel: at,
		modal: L,
		autoHighlight: mr,
		isItemEqualToValue: N,
		submitOnItemClick: re,
		hasInputValue: dr
	};
	tr(() => {
		Y.update({
			...oc,
			inputOwnsFormValue: d === "none" && (F || !Y.state.inputInsidePopup)
		});
	}, [Y, ...Object.values(oc)]);
	let sc = hr(b, pe.inputRef), cc = Z.useMemo(() => ({
		query: q,
		hasItems: fr,
		filteredItems: _i,
		flatFilteredValues: J
	}), [
		q,
		fr,
		_i,
		J
	]), lc = Z.useMemo(() => Array.isArray(ta) ? "" : su(ta, M), [ta, M]), uc = H && Array.isArray(U) && U.length > 0, dc = H || d === "none" && io ? void 0 : sr, fc = Z.useMemo(() => !H || !Array.isArray(U) || !sr ? null : U.map((e) => {
		let t = su(e, M);
		return /*#__PURE__*/ Q("input", {
			type: "hidden",
			form: m,
			name: sr,
			value: t,
			disabled: ar
		}, t);
	}), [
		H,
		U,
		m,
		sr,
		M,
		ar
	]), pc = /*#__PURE__*/ ho(Z.Fragment, { children: [
		e.children,
		/*#__PURE__*/ Q("input", {
			...pe.getValidationProps(ar, {
				onFocus() {
					ro ? da?.focus() : (nn.current || da)?.focus();
				},
				onChange(e) {
					if (e.nativeEvent.defaultPrevented || ar || _) return;
					let t = e.currentTarget.value, n = t.toLowerCase(), r = X(cr, e.nativeEvent), i = () => nr.current.findIndex((e) => su(e, M).toLowerCase() === n || ct(e).toLowerCase() === n);
					lr && (mo(), tt && i() === -1 && Y.set("forceMounted", !0)), queueMicrotask(function() {
						if (H) return;
						if (d === "none") {
							es(t, r);
							return;
						}
						let e = i();
						e === -1 && (e = nr.current.findIndex((e, t) => {
							let r = en.current[t];
							return r != null && r.toLowerCase() === n;
						}));
						let a = e === -1 ? void 0 : nr.current[e];
						a != null && is?.(a, r);
					});
				}
			}),
			id: he && dc == null ? `${he}-hidden-input` : void 0,
			form: m,
			name: dc,
			autoComplete: te,
			disabled: ar,
			required: v && !uc,
			readOnly: _,
			value: lc,
			ref: sc,
			style: dc ? ea : fa,
			tabIndex: -1,
			"aria-hidden": !0,
			suppressHydrationWarning: !0
		}),
		fc
	] });
	return /*#__PURE__*/ Q(nl.Provider, {
		value: Y,
		children: /*#__PURE__*/ Q(rl.Provider, {
			value: fs,
			children: /*#__PURE__*/ Q(al.Provider, {
				value: fr,
				children: /*#__PURE__*/ Q(il.Provider, {
					value: cc,
					children: /*#__PURE__*/ Q(ol.Provider, {
						value: G,
						children: pc
					})
				})
			})
		})
	});
}
// ../../node_modules/@base-ui/react/utils/resolveAriaLabelledBy.mjs
function _u(e, t) {
	return e ?? t;
}
var ed = "data-popup-side", td = "data-list-empty", nd = {
	...G,
	...nt,
	popupSide: (e) => e ? { [ed]: e } : null,
	listEmpty: (e) => e ? { [td]: "" } : null
}, rd = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (rd.displayName = "ComboboxChipsContext");
function id() {
	return Z.useContext(rd);
}
// ../../node_modules/@base-ui/react/combobox/positioner/ComboboxPositionerContext.mjs
var ad = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (ad.displayName = "ComboboxPositionerContext");
function od(e) {
	let t = Z.useContext(ad);
	if (t === void 0 && !e) throw Error(process.env.NODE_ENV === "production" ? dn(21) : "Base UI: <Combobox.Popup> and <Combobox.Arrow> must be used within the <Combobox.Positioner> component");
	return t;
}
// ../../node_modules/@base-ui/react/combobox/utils/ComboboxInternalDismissButton.mjs
var sd = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let n = sl(), { buttonRef: r, getButtonProps: i } = Y({ native: !1 }), a = hr(t, r), o = i({ onClick: function(e) {
		n.context.setOpen(!1, X(aa, e.nativeEvent, e.currentTarget));
	} });
	return /*#__PURE__*/ Q("span", {
		ref: a,
		...o,
		"aria-label": "Dismiss",
		tabIndex: void 0,
		style: ea
	});
});
process.env.NODE_ENV !== "production" && (sd.displayName = "ComboboxInternalDismissButton");
// ../../node_modules/@base-ui/react/combobox/utils/parts.mjs
function cd(e) {
	let t = e.useState("mounted"), n = e.useState("popupSide"), r = e.useState("positionerElement");
	return t && r ? n : null;
}
function ld() {
	return ll().filteredItems.length === 0;
}
function ud(e) {
	return e === "rtl" ? ["ArrowRight", "ArrowLeft"] : ["ArrowLeft", "ArrowRight"];
}
function dd(e, t) {
	let n = e >= t - 1 ? t - 2 : e;
	return n >= 0 ? n : void 0;
}
function fd(e, t, n) {
	let r = e.context.listRef.current[t];
	r && (e.context.selectionEventRef.current = n, r.click(), e.context.selectionEventRef.current = null);
}
// ../../node_modules/@base-ui/react/combobox/input/ComboboxInput.mjs
var pd = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: r, disabled: i = !1, id: a, style: o, ...s } = e, { state: c, disabled: l, setTouched: u, setFocused: d, validationMode: f, validation: p } = ft(), { labelId: m } = j(), h = id(), g = !!od(!0), _ = sl(), v = ul(), y = ti(), b = _.useState("required"), x = _.useState("disabled"), S = _.useState("readOnly"), C = _.useState("name"), w = _.useState("form"), T = _.useState("selectionMode"), E = _.useState("autoHighlight"), D = _.useState("inputProps"), O = _.useState("triggerProps"), k = _.useState("open"), A = _.useState("mounted"), M = _.useState("selectedValue"), N = _.useState("id"), F = _.useState("inline"), I = _.useState("modal"), R = !!E, ee = cd(_), te = l || x || i, ne = ld(), re = g || F, ie = !re || I, z = ii(a ?? (re ? void 0 : N)), ae = g ? L : c, [oe, se] = Z.useState(null), ce = Z.useRef(!1), le = Z.useRef(null), ue = Z.useRef(!1), fe = T === "none" && !g, pe = W((e) => {
		let t = g || _.state.inline;
		t && !_.state.hasInputValue && _.context.setInputValue("", X(cr)), _.update({
			inputElement: e,
			inputInsidePopup: t,
			inputOwnsFormValue: fe
		});
	}), me = g ? s : p.getValidationProps(te, s);
	function he() {
		_.context.setIndices({
			activeIndex: null,
			selectedIndex: null,
			type: _.context.keyboardActiveRef.current ? _r : ln
		});
	}
	function ge() {
		_.context.keyboardActiveRef.current = !1;
	}
	let _e = {
		...ae,
		open: k,
		disabled: te,
		readOnly: S,
		popupSide: ee,
		listEmpty: ne
	};
	function et(e) {
		if (!h) return;
		let t, { highlightedChipIndex: n } = h, r = h.chipsRef.current.length, [i, a] = ud(y);
		return n === void 0 ? (e.key === i && (e.currentTarget.selectionStart ?? 0) === 0 && M.length > 0 && (e.preventDefault(), t = r > 0 ? r - 1 : void 0), t) : (e.key === i ? (e.preventDefault(), t = n > 0 ? n - 1 : void 0) : e.key === a ? (e.preventDefault(), t = n < r - 1 ? n + 1 : void 0) : (e.key === "Backspace" || e.key === "Delete") && (e.preventDefault(), t = dd(n, M.length), he()), t);
	}
	let tt = J("input", e, {
		state: _e,
		ref: [
			t,
			_.context.inputRef,
			pe
		],
		props: [
			D,
			O,
			{
				value: oe ?? v,
				"aria-readonly": S || void 0,
				"aria-required": b || void 0,
				"aria-labelledby": m,
				disabled: te,
				readOnly: S,
				required: T === "none" ? b : void 0,
				form: w,
				...fe && C && { name: C },
				id: z,
				onFocus() {
					if (d(!0), !F || !ue.current) return;
					ue.current = !1;
					let e = le.current;
					e != null && Object.hasOwn(_.context.valuesRef.current, e) && _.context.setIndices({ activeIndex: e });
				},
				onBlur() {
					u(!0), d(!1);
					let e = _.state.activeIndex;
					if (F && e !== null && E !== "always" && (le.current = e, ue.current = !0, _.context.setIndices({ activeIndex: null })), f === "onBlur") {
						let e = T === "none" ? v : M;
						p.commit(e);
					}
				},
				onCompositionStart(e) {
					pi || (ce.current = !0, se(e.currentTarget.value));
				},
				onCompositionEnd(e) {
					ce.current = !1;
					let t = e.currentTarget.value;
					se(null), _.context.setInputValue(t, X(ga, e.nativeEvent));
				},
				onChange(e) {
					let t = e.nativeEvent, n = t.inputType, r = !n || n === "insertReplacementText", i = ce.current || !r;
					function a(e) {
						!S && !te && e && i && (_.context.setOpen(!0, X(ga, t)), R || he());
					}
					if (ce.current) {
						let n = e.currentTarget.value;
						se(n), n === "" && !_.state.openOnInputClick && !_.state.inputInsidePopup && _.context.setOpen(!1, X(gr, t));
						let r = n.trim(), i = R && r !== "";
						a(r), k && _.state.activeIndex !== null && !i && he();
						return;
					}
					let o = X(ga, t);
					if (_.context.setInputValue(e.currentTarget.value, o), o.isCanceled) return;
					let s = e.currentTarget.value === "", c = X(gr, t);
					s && !_.state.inputInsidePopup && (T === "single" && _.context.setSelectedValue(null, c), _.state.openOnInputClick || _.context.setOpen(!1, c)), a(e.currentTarget.value.trim()), k && _.state.activeIndex !== null && !R && he();
				},
				onKeyDown(e) {
					if (e.ctrlKey || e.shiftKey || e.altKey || e.metaKey) return;
					if (_.context.keyboardActiveRef.current = !0, te || S) {
						S && e.key === "Enter" && k && _.state.activeIndex !== null && q(e);
						return;
					}
					let t = e.currentTarget, n = t.scrollWidth - t.clientWidth, r = y === "rtl";
					if (e.key === "Home") {
						q(e);
						let n = oa && r ? t.value.length : 0;
						t.setSelectionRange(n, n), t.scrollLeft = 0;
						return;
					}
					if (e.key === "End") {
						q(e);
						let i = oa && r ? 0 : t.value.length;
						t.setSelectionRange(i, i), t.scrollLeft = r ? -n : n;
						return;
					}
					if (!A && e.key === "Escape") {
						let t = T === "multiple" && Array.isArray(M) ? M.length === 0 : M === null, n = X(K, e.nativeEvent), r = T === "multiple" ? [] : null;
						_.context.setInputValue("", n), _.context.setSelectedValue(r, n), t || _.state.inline || n.isPropagationAllowed || e.stopPropagation();
						return;
					}
					if (h && e.key === "Backspace" && t.value === "" && h.highlightedChipIndex === void 0 && Array.isArray(M) && M.length > 0) {
						let t = h.chipsRef.current.length, n = t > 0 ? t - 1 : M.length - 1, r = M.filter((e, t) => t !== n);
						he(), _.context.setSelectedValue(r, X(cr, e.nativeEvent));
						return;
					}
					let i = h?.highlightedChipIndex !== void 0, a = et(e);
					if (h?.setHighlightedChipIndex(a), a === void 0 ? i && _.context.inputRef.current?.focus() : h?.chipsRef.current[a]?.focus(), e.which !== 229 && e.key === "Enter" && k) {
						let t = _.state.activeIndex, n = e.nativeEvent;
						if (t === null) {
							if (F) return;
							_.context.setOpen(!1, X(cr, n));
							return;
						}
						q(e), fd(_, t, n);
					}
				},
				onPointerMove: ge,
				onPointerDown: ge
			},
			me
		],
		stateAttributesMapping: nd
	}), nt = g ? /*#__PURE__*/ Q(de.Provider, {
		value: P,
		children: tt
	}) : tt;
	return /*#__PURE__*/ ho(Z.Fragment, { children: [k && ie && /*#__PURE__*/ Q(sd, { ref: _.context.startDismissRef }), nt] });
});
process.env.NODE_ENV !== "production" && (pd.displayName = "ComboboxInput");
// ../../node_modules/@base-ui/react/combobox/utils/handleInputPress.mjs
function md(e, t, n, r) {
	if (e.baseUIHandlerPrevented) return;
	let i = ma(e.nativeEvent), a = gn(i) ? i : null;
	(a === e.currentTarget || !r?.(a) && !U(a)) && (e.preventDefault(), n || (t.context.inputRef.current?.focus(), t.state.openOnInputClick && t.context.setOpen(!0, X(fn, e.nativeEvent))));
}
// ../../node_modules/@base-ui/react/combobox/trigger/ComboboxTrigger.mjs
var hd = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: r, nativeButton: i = !0, disabled: a = !1, id: o, style: s, ...c } = e, { state: l, disabled: u, setTouched: d, setFocused: f, validationMode: p, validation: h } = ft(), { labelId: g } = j(), _ = sl(), v = _.useState("selectionMode"), y = _.useState("disabled"), b = _.useState("readOnly"), S = _.useState("required"), C = _.useState("positionerElement"), w = _.useState("listElement"), T = _.useState("popupId"), E = _.useState("triggerProps"), D = _.useState("inputInsidePopup"), O = _.useState("id"), k = _.useState("labelId"), A = _.useState("open"), M = _.useState("selectedValue"), N = _.useState("activeIndex"), P = _.useState("selectedIndex"), F = _.useState("hasSelectedValue"), I = cl(), L = ul(), R = si(), ee = u || y || a, te = ld(), ne = cd(_);
	se({ id: D ? o : void 0 });
	let re = D ? o ?? O : o, ie = _u(g, k), z;
	A && D ? z = T ?? lu(O) : A && (z = w?.id);
	let ae = Z.useRef("");
	function oe(e) {
		ae.current = e.pointerType;
	}
	let { reference: ce } = x(I, {
		enabled: !A && !b && !y && v === "single",
		listRef: _.context.labelsRef,
		activeIndex: N,
		selectedIndex: P,
		onMatch(e) {
			let t = _.context.valuesRef.current[e];
			t !== void 0 && _.context.setSelectedValue(t, X(cr));
		}
	}), { reference: le } = _t(I, {
		enabled: !y,
		event: "mousedown"
	}), { buttonRef: ue, getButtonProps: de } = Y({
		native: i,
		disabled: ee
	}), fe = {
		...l,
		readOnly: b,
		open: A,
		disabled: ee,
		popupSide: ne,
		listEmpty: te,
		placeholder: v !== "none" && !F
	}, pe = W((e) => {
		_.set("triggerElement", e);
	});
	return J("button", e, {
		ref: [
			t,
			ue,
			pe
		],
		state: fe,
		props: [
			E,
			le,
			ce,
			{
				id: re,
				tabIndex: D ? 0 : -1,
				role: D ? "combobox" : void 0,
				"aria-expanded": A,
				"aria-haspopup": D ? "dialog" : "listbox",
				"aria-controls": z,
				"aria-required": D && S || void 0,
				"aria-readonly": D && b || void 0,
				"aria-labelledby": ie,
				onPointerDown: oe,
				onPointerEnter: oe,
				onFocus() {
					f(!0), ee || R.start(0, _.context.forceMount);
				},
				onBlur(e) {
					if (!ca(C, e.relatedTarget) && (d(!0), f(!1), p === "onBlur")) {
						let e = v === "none" ? L : M;
						h.commit(e);
					}
				},
				onMouseDown(e) {
					if (ee || (D || I.set("domReferenceElement", e.currentTarget), _.context.forceMount(), ae.current !== "touch" && (_.context.inputRef.current?.focus(), D || e.preventDefault()), A)) return;
					let t = sr(e.currentTarget);
					D && t.addEventListener("mouseup", function(e) {
						let t = _.state.triggerElement;
						if (!t) return;
						let n = ma(e), r = _.state.positionerElement, i = _.state.listElement;
						ca(t, n) || ca(r, n) || ca(i, n) || m(e, t) || _.context.setOpen(!1, X(fi, e));
					}, { once: !0 });
				},
				onKeyDown(e) {
					(e.key === "ArrowDown" || e.key === "ArrowUp") && (q(e), _.context.setOpen(!0, X(pn, e.nativeEvent)), _.context.inputRef.current?.focus());
				}
			},
			h.getValidationProps(ee, c),
			de
		],
		stateAttributesMapping: nd
	});
});
process.env.NODE_ENV !== "production" && (hd.displayName = "ComboboxTrigger");
// ../../node_modules/@base-ui/react/combobox/collection/GroupCollectionContext.mjs
var gd = /*#__PURE__*/ Z.createContext(null);
process.env.NODE_ENV !== "production" && (gd.displayName = "GroupCollectionContext");
// ../../node_modules/@base-ui/react/combobox/collection/ComboboxCollection.mjs
function _d(e) {
	let { children: t } = e, { filteredItems: n } = ll(), r = Z.useContext(gd), i = r ? r.items : n;
	return /*#__PURE__*/ Q(Z.Fragment, { children: i.map(t) });
}
// ../../node_modules/@base-ui/react/combobox/list/ComboboxList.mjs
var ef = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	var n;
	let { render: r, className: i, style: a, children: o, ...s } = e, c = sl(), l = cl(), u = !!od(!0), { filteredItems: d, hasItems: f } = ll(), m = c.useState("selectionMode"), h = c.useState("grid"), g = c.useState("readOnly"), _ = c.useState("listProps"), v = c.useState("virtualized"), y = c.useState("forceMounted"), b = m === "multiple", x = d.length === 0, S = W((e) => {
		c.set("positionerElement", e);
	}), C = W((e) => {
		c.set("listElement", e);
	}), w = Z.useMemo(() => typeof o == "function" ? n ||= /*#__PURE__*/ Q(_d, { children: o }) : o, [o]), T = { empty: x }, E = l.useState("floatingId"), D = J("div", e, {
		state: T,
		ref: [
			t,
			C,
			u ? null : S
		],
		props: [
			_,
			{
				children: w,
				tabIndex: -1,
				id: E,
				role: h ? "grid" : "listbox",
				"aria-multiselectable": b ? "true" : void 0,
				"aria-readonly": !h && g ? !0 : void 0,
				onKeyDown(e) {
					if (!(c.state.disabled || c.state.readOnly) && e.key === "Enter") {
						let t = c.state.activeIndex;
						if (t == null) return;
						q(e), fd(c, t, e.nativeEvent);
					}
				},
				onKeyDownCapture() {
					c.context.keyboardActiveRef.current = !0;
				},
				onPointerMoveCapture() {
					c.context.keyboardActiveRef.current = !1;
				}
			},
			s
		]
	});
	if (v) return D;
	let O = f && !y ? void 0 : c.context.labelsRef;
	return /*#__PURE__*/ Q(p, {
		elementsRef: c.context.listRef,
		labelsRef: O,
		children: D
	});
});
process.env.NODE_ENV !== "production" && (ef.displayName = "ComboboxList");
// ../../node_modules/@base-ui/react/combobox/utils/useInitialLiveRegionTextMutation.mjs
var tf = "⁠";
function nf(e) {
	let t = e.ownerDocument.createTreeWalker(e, NodeFilter.SHOW_TEXT), n = null;
	for (; t.nextNode();) {
		let e = t.currentNode;
		e.nodeValue !== "" && (n = e);
	}
	return n;
}
function rf() {
	let e = si(), t = Z.useRef(null);
	return Z.useEffect(() => {
		if (oi) return;
		let n = t.current;
		if (n == null) return;
		let r = nf(n);
		if (r == null) return;
		let i = r.data, a = `${i}${tf}`;
		return r.nodeValue = a, e.start(200, () => {
			r.nodeValue === a && (r.nodeValue = i);
		}), () => {
			e.clear(), r.nodeValue === a && (r.nodeValue = i);
		};
	}, [t, e]), t;
}
// ../../node_modules/@base-ui/react/combobox/portal/ComboboxPortalContext.mjs
var af = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (af.displayName = "ComboboxPortalContext");
function of() {
	let e = Z.useContext(af);
	if (e === void 0) throw Error(process.env.NODE_ENV === "production" ? dn(20) : "Base UI: <Combobox.Portal> is missing.");
	return e;
}
// ../../node_modules/@base-ui/react/combobox/portal/ComboboxPortal.mjs
var sf = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { keepMounted: n = !1, ...r } = e, i = sl(), a = i.useState("mounted"), o = i.useState("forceMounted");
	return a || n || o ? /*#__PURE__*/ Q(af.Provider, {
		value: n,
		children: /*#__PURE__*/ Q(lr, {
			ref: t,
			...r
		})
	}) : null;
});
process.env.NODE_ENV !== "production" && (sf.displayName = "ComboboxPortal");
// ../../node_modules/@base-ui/react/combobox/positioner/ComboboxPositioner.mjs
var cf = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: r, anchor: i, positionMethod: a, side: o, align: s, sideOffset: c, alignOffset: l, collisionBoundary: u = "clipping-ancestors", collisionPadding: d, arrowPadding: f, sticky: p, disableAnchorTracking: m = !1, collisionAvoidance: h = ar, style: g, ..._ } = e, v = sl(), y = cl(), b = of(), x = v.useState("modal"), S = v.useState("open"), C = v.useState("mounted"), w = v.useState("openMethod"), T = v.useState("positionerElement"), D = v.useState("triggerElement"), O = v.useState("inputElement"), k = v.useState("inputGroupElement"), A = v.useState("inputInsidePopup"), j = v.useState("transitionStatus"), M = ld(), N = ni({
		anchor: i ?? (A ? D : k ?? O),
		floatingRootContext: y,
		positionMethod: a,
		mounted: C,
		side: o,
		sideOffset: c,
		align: s,
		alignOffset: l,
		arrowPadding: f,
		collisionBoundary: u,
		collisionPadding: d,
		sticky: p,
		disableAnchorTracking: m,
		keepMounted: b,
		collisionAvoidance: h,
		lazyFlip: !0
	});
	on(S && x, w === "touch", T, D);
	let P = {
		open: S,
		side: N.side,
		align: N.align,
		anchorHidden: N.anchorHidden,
		empty: M
	};
	tr(() => {
		v.set("popupSide", N.side);
	}, [v, N.side]);
	let F = W((e) => {
		v.set("positionerElement", e);
	}), I = eo(e, P, {
		styles: N.positionerStyles,
		transitionStatus: j,
		props: _,
		refs: [t, F],
		hidden: !C,
		inert: !S
	});
	return /*#__PURE__*/ ho(ad.Provider, {
		value: N,
		children: [C && x && /*#__PURE__*/ Q(E, {
			inert: tn(!S),
			cutout: k ?? O ?? D
		}), I]
	});
});
process.env.NODE_ENV !== "production" && (cf.displayName = "ComboboxPositioner");
// ../../node_modules/@base-ui/react/combobox/popup/ComboboxPopup.mjs
var lf = {
	..._n,
	...fr
}, uf = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, initialFocus: a, finalFocus: o, ...s } = e, c = sl(), l = od(), u = cl(), d = c.useState("mounted"), f = c.useState("open"), p = c.useState("openMethod"), m = c.useState("popupProps"), h = c.useState("transitionStatus"), g = c.useState("inputInsidePopup"), _ = c.useState("inputElement"), v = c.useState("modal"), y = c.useState("id"), b = ld(), x = s.id ?? (g ? lu(y) : void 0);
	tr(() => (c.set("popupId", c.context.popupRef.current?.id || x), () => {
		c.set("popupId", void 0);
	}), [c, x]), ui({
		open: f,
		ref: c.context.popupRef,
		onComplete() {
			f && c.context.onOpenChangeComplete(!0);
		}
	});
	let S = {
		open: f,
		side: l.side,
		align: l.align,
		anchorHidden: l.anchorHidden,
		transitionStatus: h,
		empty: b
	}, C = J("div", e, {
		state: S,
		ref: [t, c.context.popupRef],
		props: [
			m,
			{
				id: x,
				role: g ? "dialog" : "presentation",
				onFocus(e) {
					let t = ma(e.nativeEvent);
					p !== "touch" && (ca(c.state.listElement, t) || t === e.currentTarget) && c.context.inputRef.current?.focus();
				}
			},
			un(h),
			s
		],
		stateAttributesMapping: lf
	}), T = a === void 0 ? g ? (e) => e === "touch" ? c.context.popupRef.current : _ : !1 : a, E;
	E = o ?? (g ? void 0 : !1);
	let D = !g || v;
	return /*#__PURE__*/ Q(w, {
		context: u,
		disabled: !d,
		modal: D,
		openInteractionType: p,
		initialFocus: T,
		returnFocus: E,
		getInsideElements: () => [c.context.startDismissRef.current, c.context.endDismissRef.current],
		children: /*#__PURE__*/ ho(Z.Fragment, { children: [C, D && /*#__PURE__*/ Q(sd, { ref: c.context.endDismissRef })] })
	});
});
process.env.NODE_ENV !== "production" && (uf.displayName = "ComboboxPopup");
// ../../node_modules/@base-ui/react/combobox/item/ComboboxItemContext.mjs
var df = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (df.displayName = "ComboboxItemContext");
function ff() {
	let e = Z.useContext(df);
	if (!e) throw Error(process.env.NODE_ENV === "production" ? dn(19) : "Base UI: ComboboxItemContext is missing. ComboboxItem parts must be placed within <Combobox.Item>.");
	return e;
}
// ../../node_modules/@base-ui/react/combobox/row/ComboboxRowContext.mjs
var pf = /*#__PURE__*/ Z.createContext(!1);
process.env.NODE_ENV !== "production" && (pf.displayName = "ComboboxRowContext");
// ../../node_modules/@base-ui/react/combobox/item/ComboboxItem.mjs
function mf(e) {
	let { componentProps: t, forwardedRef: n, virtualized: r, indexFromFilter: i } = e, { render: a, className: o, style: s, value: c = null, index: l, disabled: u = !1, nativeButton: d = !1, ...f } = t, p = Z.useRef(null), m = ee({
		guess: !0,
		index: l,
		textRef: p
	}), h = sl(), g = Z.useContext(pf), _ = Z.useContext(al), v = h.useState("selectionMode"), y = h.useState("disabled"), b = h.useState("readOnly"), x = h.useState("isItemEqualToValue"), S = y || u, C = v !== "none", w = l ?? i ?? m.index, T = w !== -1, E = h.useState("id"), D = h.useState("isActive", w), O = h.useState("isSelected", c), k = h.useState("itemProps"), A = Z.useRef(null), j = E != null && T ? `${E}-${w}` : void 0, M = O && C;
	tr(() => {
		if (!T || !r && l == null) return;
		let e = h.context.listRef.current;
		return e[w] = A.current, () => {
			delete e[w];
		};
	}, [
		T,
		r,
		w,
		l,
		h
	]), tr(() => {
		if (!T || _) return;
		let e = h.context.valuesRef.current;
		return e[w] = c, () => {
			delete e[w];
		};
	}, [
		T,
		_,
		w,
		c,
		h
	]), tr(() => {
		if (!T || _) return;
		let e = h.state.selectedValue, t = h.state.selectedIndex;
		h.state.selectionMode === "multiple" && Array.isArray(e) ? t = tu(w, c, h.context.valuesRef.current, e, x, t) : pl(c, e, x) && (t = w), h.set("selectedIndex", t);
	}, [
		T,
		_,
		h,
		w,
		c,
		x
	]);
	let { getButtonProps: N, buttonRef: P } = Y({
		disabled: S,
		focusableWhenDisabled: !0,
		native: d,
		composite: !0
	}), F = {
		disabled: S,
		selected: M,
		highlighted: D
	};
	function I(e) {
		function t() {
			h.context.handleSelection(e, c);
		}
		h.state.submitOnItemClick ? (go.flushSync(t), h.context.requestSubmit()) : t();
	}
	let L = {
		id: j,
		role: g ? "gridcell" : "option",
		"aria-selected": C ? M : void 0,
		tabIndex: void 0,
		onPointerDownCapture(e) {
			e.isPrimary && (h.context.pointerDownItemRef.current = e.currentTarget), e.preventDefault();
		},
		onMouseDown(e) {
			e.preventDefault();
		},
		onClick(e) {
			S || b || I(e.nativeEvent);
		},
		onMouseUp(e) {
			let t = h.context.pointerDownItemRef.current === e.currentTarget;
			h.context.pointerDownItemRef.current = null, S || b || e.button !== 0 || t || !D || I(e.nativeEvent);
		}
	}, R = J("div", t, {
		ref: [
			P,
			n,
			m.ref,
			A
		],
		state: F,
		props: [
			k,
			L,
			f,
			N
		]
	}), te = Z.useMemo(() => ({
		selected: M,
		textRef: p
	}), [M, p]);
	return /*#__PURE__*/ Q(df.Provider, {
		value: te,
		children: R
	});
}
function hf(e) {
	let { componentProps: t, forwardedRef: n } = e, r = sl().useState("isItemEqualToValue"), { flatFilteredValues: i } = ll(), a = gl(i, t.value ?? null, r);
	return /*#__PURE__*/ Q(mf, {
		componentProps: t,
		forwardedRef: n,
		virtualized: !0,
		indexFromFilter: a
	});
}
var gf = /*#__PURE__*/ Z.memo(/*#__PURE__*/ Z.forwardRef(function(e, t) {
	let n = sl().useState("virtualized");
	return n && e.index == null ? /*#__PURE__*/ Q(hf, {
		componentProps: e,
		forwardedRef: t
	}) : /*#__PURE__*/ Q(mf, {
		componentProps: e,
		forwardedRef: t,
		virtualized: n,
		indexFromFilter: void 0
	});
}));
process.env.NODE_ENV !== "production" && (gf.displayName = "ComboboxItem");
// ../../node_modules/@base-ui/react/combobox/item-indicator/ComboboxItemIndicator.mjs
var _f = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { selected: n } = ff();
	return e.keepMounted || n ? /*#__PURE__*/ Q(ep, {
		...e,
		ref: t
	}) : null;
});
process.env.NODE_ENV !== "production" && (_f.displayName = "ComboboxItemIndicator");
var ep = /*#__PURE__*/ Z.memo(/*#__PURE__*/ Z.forwardRef((e, t) => {
	let { render: n, className: r, style: i, keepMounted: a, ...o } = e, { selected: s } = ff(), c = Z.useRef(null), { transitionStatus: l, setMounted: u } = ua(s), d = J("span", e, {
		ref: [t, c],
		state: {
			selected: s,
			transitionStatus: l
		},
		props: [{
			"aria-hidden": !0,
			children: "✔️"
		}, o],
		stateAttributesMapping: fr
	});
	return ui({
		batch: !0,
		enabled: !s,
		open: s,
		ref: c,
		onComplete() {
			s || u(!1);
		}
	}), d;
}));
process.env.NODE_ENV !== "production" && (ep.displayName = "Inner");
// ../../node_modules/@base-ui/react/combobox/chips/ComboboxChips.mjs
var tp = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, ...a } = e, o = sl(), s = o.useState("open"), c = o.useState("hasSelectionChips"), [l, u] = Z.useState(void 0);
	s && l !== void 0 && u(void 0);
	let d = Z.useRef([]), f = J("div", e, {
		ref: [t, o.context.chipsContainerRef],
		props: [
			c ? { role: "toolbar" } : ur,
			{ onMouseDown(e) {
				md(e, o, o.state.disabled);
			} },
			a
		]
	}), m = Z.useMemo(() => ({
		highlightedChipIndex: l,
		setHighlightedChipIndex: u,
		chipsRef: d
	}), [
		l,
		u,
		d
	]);
	return /*#__PURE__*/ Q(rd.Provider, {
		value: m,
		children: /*#__PURE__*/ Q(p, {
			elementsRef: d,
			children: f
		})
	});
});
process.env.NODE_ENV !== "production" && (tp.displayName = "ComboboxChips");
// ../../node_modules/@base-ui/react/combobox/chip/ComboboxChipContext.mjs
var np = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (np.displayName = "ComboboxChipContext");
function rp() {
	let e = Z.useContext(np);
	if (!e) throw Error(process.env.NODE_ENV === "production" ? dn(17) : "Base UI: ComboboxChipContext is missing. ComboboxChip parts must be placed within <Combobox.Chip>.");
	return e;
}
// ../../node_modules/@base-ui/react/combobox/chip/ComboboxChip.mjs
var ip = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, ...a } = e, o = sl(), { setHighlightedChipIndex: s, chipsRef: c } = id(), l = ti(), u = o.useState("disabled"), d = o.useState("readOnly"), f = o.useState("selectedValue"), { ref: p, index: m } = ee();
	function h(e) {
		let t = m, [n, r] = ud(l);
		return e.key === n ? (e.preventDefault(), t = m > 0 ? m - 1 : void 0) : e.key === r ? (e.preventDefault(), t = m < c.current.length - 1 ? m + 1 : void 0) : e.key === "Backspace" || e.key === "Delete" ? (t = dd(m, f.length), q(e), o.context.setIndices({
			activeIndex: null,
			selectedIndex: null,
			type: _r
		}), o.context.setSelectedValue(f.filter((e, t) => t !== m), X(cr, e.nativeEvent))) : e.key === "Enter" || e.key === " " ? (q(e), t = void 0) : e.key === "ArrowDown" || e.key === "ArrowUp" ? (q(e), o.context.setOpen(!0, X(pn, e.nativeEvent)), t = void 0) : e.key.length !== 1 || e.ctrlKey || e.metaKey || e.altKey || (t = void 0), t;
	}
	let g = J("div", e, {
		ref: [t, p],
		state: { disabled: u },
		props: [{
			tabIndex: -1,
			"aria-disabled": u || void 0,
			"aria-readonly": d || void 0,
			onKeyDown(e) {
				if (u || d) return;
				let t = h(e);
				go.flushSync(() => {
					s(t);
				}), t === void 0 ? o.context.inputRef.current?.focus() : c.current[t]?.focus();
			}
		}, a]
	}), _ = Z.useMemo(() => ({ index: m }), [m]);
	return /*#__PURE__*/ Q(np.Provider, {
		value: _,
		children: g
	});
});
process.env.NODE_ENV !== "production" && (ip.displayName = "ComboboxChip");
// ../../node_modules/@base-ui/react/combobox/chip-remove/ComboboxChipRemove.mjs
var ap = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: r, disabled: i = !1, nativeButton: a = !0, style: o, ...s } = e, c = sl(), { index: l } = rp(), u = c.useState("disabled"), d = c.useState("readOnly"), f = c.useState("selectedValue"), p = c.useState("isItemEqualToValue"), m = u || i, { buttonRef: h, getButtonProps: g } = Y({
		native: a,
		disabled: m || d,
		focusableWhenDisabled: !0
	});
	function _(e) {
		let t = c.state.activeIndex;
		if (t == null) return;
		let n = gl(c.context.valuesRef.current, e, p);
		n !== -1 && t === n && c.context.setIndices({
			activeIndex: null,
			type: c.context.keyboardActiveRef.current ? _r : ln
		});
	}
	function v(e) {
		let t = X(la, e.nativeEvent);
		return _(f[l]), c.context.setSelectedValue(f.filter((e, t) => t !== l), t), c.context.inputRef.current?.focus(), t;
	}
	return J("button", e, {
		ref: [t, h],
		state: { disabled: m },
		props: [
			{
				tabIndex: -1,
				onMouseDown(e) {
					e.preventDefault();
				},
				onClick(e) {
					v(e).isPropagationAllowed || e.stopPropagation();
				},
				onKeyDown(e) {
					e.key !== "Enter" && e.key !== " " || v(e).isPropagationAllowed || q(e);
				}
			},
			s,
			g
		]
	});
});
process.env.NODE_ENV !== "production" && (ap.displayName = "ComboboxChipRemove");
// ../../node_modules/@base-ui/react/combobox/empty/ComboboxEmpty.mjs
var op = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, children: a, ...o } = e, { filteredItems: s } = ll(), c = sl(), l = rf(), u = s.length === 0 ? a : null;
	return J("div", e, {
		ref: [
			t,
			c.context.emptyRef,
			l
		],
		props: [{
			children: u,
			role: "status",
			"aria-live": "polite",
			"aria-atomic": !0
		}, o]
	});
});
process.env.NODE_ENV !== "production" && (op.displayName = "ComboboxEmpty");
// ../ui-foundation/src/lib/adopted/UntrappedChoicePopup.tsx
function sp({ open: e, onClose: t, anchorRef: n, children: r }) {
	let i = na(), o = mr(), s = fo(null), [c, l] = po(null), u = oo(() => n.current, [n]), { side: d, resolveAnchor: f } = v({
		open: e,
		anchor: u,
		popup: c,
		boundary: o,
		lockPlacement: !0,
		fitContent: !0
	}), p = a({
		open: e,
		onClose: t,
		anchorRef: n,
		popup: s,
		container: o
	}), m = oo((e) => {
		s.current = e, l(e);
	}, []);
	return so(() => {
		if (!e) return;
		let r = n.current?.ownerDocument ?? document, i = (e) => {
			let r = e.target;
			!(r instanceof Node) || n.current?.contains(r) || s.current?.contains(r) || t();
		};
		return r.addEventListener("pointerdown", i, !0), r.addEventListener("focusin", i, !0), () => {
			r.removeEventListener("pointerdown", i, !0), r.removeEventListener("focusin", i, !0);
		};
	}, [
		n,
		t,
		e
	]), /* @__PURE__ */ Q(M, {
		open: e,
		modal: !1,
		onOpenChange: (e) => {
			e || t();
		},
		children: /* @__PURE__ */ Q(nn, {
			"data-pc-ui": "",
			container: o ?? i ?? void 0,
			children: /* @__PURE__ */ Q(B, {
				"data-pc-ui": "",
				anchor: f,
				side: d,
				align: "start",
				sideOffset: 8,
				collisionPadding: 12,
				collisionAvoidance: {
					side: "none",
					align: "shift",
					fallbackAxisSide: "none"
				},
				collisionBoundary: o ?? "clipping-ancestors",
				positionMethod: o ? "absolute" : "fixed",
				className: "z-[2200] isolate",
				children: /* @__PURE__ */ Q(O, {
					"data-pc-ui": "",
					role: "presentation",
					initialFocus: !1,
					finalFocus: !1,
					ref: m,
					onPointerDownCapture: p,
					onMouseDownCapture: p,
					onTouchStartCapture: p,
					onKeyDownCapture: p,
					className: cn(gt, b, "flex min-h-0 flex-col overflow-y-hidden"),
					children: r
				})
			})
		})
	});
}
// ../ui-foundation/src/lib/adopted/ChoiceList.tsx
var cp = function(e) {
	let { multiple: t = !1, defaultValue: n, value: r, onValueChange: i, autoComplete: a, ...o } = e;
	return /*#__PURE__*/ Q(gu, {
		...o,
		selectionMode: t ? "multiple" : "single",
		selectedValue: r,
		defaultSelectedValue: n,
		onSelectedValueChange: i,
		formAutoComplete: a
	});
}, lp = pd, up = ef, dp = hd, fp = tp;
function pp({ children: e, removeLabel: t, disabled: n }) {
	return /* @__PURE__ */ Q(ts, {
		truncate: !0,
		render: /* @__PURE__ */ Q(ip, { "data-slot": "combobox-chip" }),
		remove: {
			label: t,
			render: /* @__PURE__ */ Q(ap, {
				"data-slot": "combobox-chip-remove",
				"data-pc-multiselect-chip": "true",
				disabled: n,
				onPointerDown: (e) => {
					e.stopPropagation();
				},
				onMouseDown: (e) => {
					e.stopPropagation();
				},
				onKeyDown: (e) => {
					e.stopPropagation();
				},
				onClick: (e) => {
					e.stopPropagation();
				}
			})
		},
		children: e
	});
}
function mp(e) {
	return e.nativeEvent.isComposing ? (e.preventBaseUIHandler(), !0) : !1;
}
function hp(e) {
	return e.dialog ? ro(gp, e) : /* @__PURE__ */ Q(sp, {
		open: e.open,
		onClose: e.onClose,
		anchorRef: e.anchorRef,
		children: e.children
	});
}
function gp({ open: e, onClose: t, anchorRef: n, id: r, labelledBy: i, ariaLabel: o, ownerId: s, children: c }) {
	let l = na(), u = mr(), d = fo(null), [f, p] = po(null), m = oo(() => n.current, [n]), { side: h, resolveAnchor: g } = v({
		open: e,
		anchor: m,
		popup: f,
		boundary: u,
		lockPlacement: !0,
		fitContent: !0
	}), _ = a({
		open: e,
		onClose: t,
		anchorRef: n,
		popup: d,
		container: u
	}), y = oo((e) => {
		d.current = e, p(e);
	}, []);
	return /* @__PURE__ */ Q(sf, {
		"data-pc-ui": "",
		container: u ?? l ?? void 0,
		children: /* @__PURE__ */ Q(cf, {
			"data-pc-ui": "",
			anchor: g,
			side: h,
			collisionAvoidance: {
				side: "none",
				align: "shift",
				fallbackAxisSide: "none"
			},
			align: "start",
			sideOffset: 8,
			collisionPadding: 12,
			collisionBoundary: u ?? "clipping-ancestors",
			positionMethod: u ? "absolute" : "fixed",
			className: "z-[2200] isolate",
			children: /* @__PURE__ */ Q(uf, {
				"data-pc-ui": "",
				"data-pc-control-ramp": "",
				ref: y,
				id: r,
				role: "dialog",
				"aria-labelledby": i,
				"aria-label": o,
				"data-dropdown-menu-owner": s ?? i,
				onPointerDownCapture: _,
				onMouseDownCapture: _,
				onTouchStartCapture: _,
				onKeyDownCapture: _,
				className: cn(gt, b, "flex min-h-0 flex-col overflow-y-hidden"),
				children: c
			})
		})
	});
}
var _p = io(function({ placeholder: e, ariaLabel: t, onKeyDown: r, query: i }, a) {
	let o = fo(null);
	return /* @__PURE__ */ ho("div", {
		"data-pc-ui": "",
		className: "flex shrink-0 items-center gap-1 border-b border-[var(--pc-color-border-weakest)] px-1 py-2",
		children: [/* @__PURE__ */ Q(pd, {
			"data-pc-ui": "",
			ref: (e) => {
				o.current = e, fe(a, e);
			},
			autoComplete: "off",
			className: n,
			placeholder: e,
			"aria-label": t,
			onKeyDown: r
		}), i && /* @__PURE__ */ Q(ne, {
			label: `Clear ${t}`,
			onClear: () => {
				it(o.current);
			}
		})]
	});
});
function em({ children: e }) {
	return /* @__PURE__ */ Q("div", {
		"data-pc-ui": "",
		className: "flex shrink-0 flex-col border-b border-[var(--pc-color-border-weakest)] py-1",
		onMouseDown: (e) => {
			e.preventDefault(), e.stopPropagation();
		},
		onTouchStart: (e) => {
			e.preventDefault(), e.stopPropagation();
		},
		children: e
	});
}
function tm({ label: e, onClick: t, disabled: n }) {
	return /* @__PURE__ */ Q("button", {
		"data-pc-ui": "",
		type: "button",
		"data-pc-control-ramp": "",
		className: C,
		disabled: n,
		onClick: t,
		children: /* @__PURE__ */ Q(en, { label: e })
	});
}
function nm({ value: e, label: t, description: n, disabled: r, selected: i = !1, leading: a, trailing: o, index: s, showIndicator: l = !1 }) {
	let u = co(), d = n ? `${u}-label` : void 0, f = n ? `${u}-description` : void 0, p = /* @__PURE__ */ Q(en, {
		leading: a,
		label: t,
		description: n,
		labelId: d,
		descriptionId: f,
		trailing: o ?? (l && /* @__PURE__ */ Q("span", {
			"data-pc-ui": "",
			"aria-hidden": "true",
			className: "flex size-4 shrink-0 items-center justify-center",
			children: r ? i && /* @__PURE__ */ Q(da, {}) : /* @__PURE__ */ Q(_f, { children: /* @__PURE__ */ Q(da, {}) })
		}))
	});
	return r ? /* @__PURE__ */ Q("div", {
		"data-pc-ui": "",
		className: c,
		children: /* @__PURE__ */ Q("div", {
			"data-pc-ui": "",
			role: "option",
			"data-pc-control-ramp": "",
			"aria-labelledby": d,
			"aria-describedby": f,
			"aria-disabled": "true",
			"aria-selected": i,
			"data-disabled": "true",
			"data-selected": i ? "true" : void 0,
			className: ta(C, "cursor-not-allowed opacity-60"),
			children: p
		})
	}) : /* @__PURE__ */ Q("div", {
		"data-pc-ui": "",
		className: c,
		children: /* @__PURE__ */ Q(gf, {
			"data-pc-ui": "",
			"data-pc-control-ramp": "",
			"aria-labelledby": d,
			"aria-describedby": f,
			value: e,
			index: s,
			"data-selected": i ? "true" : void 0,
			disabled: r,
			className: ta(C, "data-[disabled]:cursor-not-allowed data-[disabled]:opacity-60"),
			children: p
		})
	});
}
function rm(e, t, n) {
	let r = fo(null), [i, a] = po(null), o = oo((e) => {
		r.current = e, a(e);
	}, []), [s, c] = po(), l = s === void 0 ? -1 : e.findIndex((e) => e.value === s), { rows: u, totalSize: d, measureElement: f, scrollToIndex: p } = uc({
		count: n ? e.length : 0,
		enabled: n,
		getScrollElement: () => i,
		estimateSize: () => 40,
		initialRect: {
			width: 240,
			height: 320
		},
		overscan: 12,
		getItemKey: (t) => e[t]?.value ?? t,
		pinnedIndex: l
	});
	return {
		listRef: r,
		attachList: o,
		rows: u,
		totalSize: d,
		measureElement: f,
		enabled: n,
		onItemHighlighted: (t, { reason: r }) => {
			if (!n || (c(t), t === void 0 || r === "pointer")) return;
			let i = e.findIndex((e) => e.value === t);
			i < 0 || queueMicrotask(() => {
				p(i, { align: "auto" });
			});
		},
		indexes: uo(() => new Map(n ? t.map((e, t) => [e, t]) : []), [n, t])
	};
}
function im({ options: e, selected: t, empty: n, choiceWindow: r, className: i, ...a }) {
	let { listRef: o, attachList: s, rows: c, totalSize: l, measureElement: u, enabled: d, indexes: f } = r, p = fo(null), m = e.length > 0, h = cn("min-h-0 overflow-y-auto overscroll-y-contain py-1", i);
	_c(o, p);
	let g = (e) => /* @__PURE__ */ Q(nm, {
		value: e.value,
		label: e.label,
		description: e.description,
		leading: e.leading,
		trailing: e.trailing,
		disabled: e.disabled,
		selected: t(e.value),
		showIndicator: !0,
		index: f.get(e.value)
	}, e.value);
	return /* @__PURE__ */ ho(mo, { children: [/* @__PURE__ */ Q(op, {
		"data-pc-ui": "",
		className: m ? void 0 : h,
		children: !m && /* @__PURE__ */ Q("div", {
			"data-pc-ui": "",
			className: "px-3 py-3 text-sm text-[var(--pc-color-dropdown-muted-foreground)]",
			children: n
		})
	}), /* @__PURE__ */ Q(up, {
		...a,
		"data-pc-ui": "",
		ref: s,
		className: m ? h : void 0,
		children: /* @__PURE__ */ Q("div", {
			"data-pc-ui": "",
			ref: p,
			role: "presentation",
			className: "relative",
			style: d && m ? { height: l } : void 0,
			children: d ? c.map((t) => {
				let n = e.at(t.index);
				return n ? /* @__PURE__ */ Q("div", {
					"data-pc-ui": "",
					role: "presentation",
					ref: u,
					"data-index": t.index,
					className: "absolute inset-x-0 top-0",
					style: { transform: `translateY(${String(t.start)}px)` },
					children: g(n)
				}, t.key) : null;
			}) : e.map(g)
		})
	})] });
}
// ../../node_modules/@base-ui/react/select/root/SelectRootContext.mjs
var am = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (am.displayName = "SelectRootContext");
var om = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (om.displayName = "SelectRootPropsContext");
var sm = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (sm.displayName = "SelectFloatingContext");
function cm() {
	let e = Z.useContext(am);
	if (e === void 0) throw Error(process.env.NODE_ENV === "production" ? dn(60) : "Base UI: SelectRootContext is missing. Select parts must be placed within <Select.Root>.");
	return e;
}
function lm() {
	let e = Z.useContext(om);
	if (e === void 0) throw Error(process.env.NODE_ENV === "production" ? dn(101) : "Base UI: SelectRootPropsContext is missing. Select parts must be placed within <Select.Root>.");
	return e;
}
function um() {
	let e = Z.useContext(sm);
	if (e === void 0) throw Error(process.env.NODE_ENV === "production" ? dn(61) : "Base UI: SelectFloatingContext is missing. Select parts must be placed within <Select.Root>.");
	return e;
}
// ../../node_modules/@base-ui/react/select/store.mjs
var dm = {
	id: (e) => e.id,
	labelId: (e) => e.labelId,
	modal: (e) => e.modal,
	items: (e) => e.items,
	itemToStringLabel: (e) => e.itemToStringLabel,
	isItemEqualToValue: (e) => e.isItemEqualToValue,
	value: (e) => e.value,
	hasSelectedValue: (e) => {
		let { value: t, multiple: n, itemToStringValue: r } = e;
		return t == null ? !1 : n && Array.isArray(t) ? t.length > 0 : su(t, r) !== "";
	},
	hasNullItemLabel: (e, t) => t ? au(e.items) : !1,
	open: (e) => e.open,
	mounted: (e) => e.mounted,
	forceMount: (e) => e.forceMount,
	transitionStatus: (e) => e.transitionStatus,
	openMethod: (e) => e.openMethod,
	activeIndex: (e) => e.activeIndex,
	selectedIndex: (e) => e.selectedIndex,
	isActive: (e, t) => e.activeIndex === t,
	isSelected: (e, t) => {
		let n = e.isItemEqualToValue, r = e.value;
		return e.multiple ? Array.isArray(r) && r.some((e) => pl(t, e, n)) : pl(t, r, n);
	},
	isSelectedByFocus: (e, t) => e.selectedIndex === t,
	popupProps: (e) => e.popupProps,
	triggerProps: (e) => e.triggerProps,
	triggerElement: (e) => e.triggerElement,
	positionerElement: (e) => e.positionerElement,
	listElement: (e) => e.listElement,
	popupSide: (e) => e.popupSide,
	scrollUpArrowVisible: (e) => e.scrollUpArrowVisible,
	scrollDownArrowVisible: (e) => e.scrollDownArrowVisible,
	hasScrollArrows: (e) => e.hasScrollArrows
}, fm = "data-popup-side", pm = 400, mm = {
	...G,
	...nt,
	popupSide: (e) => e ? { [fm]: e } : null,
	value: () => null
}, hm = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: r, id: i, disabled: a = !1, nativeButton: o = !0, style: s, ...c } = e, { setTouched: l, setFocused: u, validationMode: d, validation: f, state: p, disabled: h } = ft(), { labelId: g } = j(), _ = cm(), { readOnly: v, required: y, disabled: b } = lm(), x = h || b || a, S = _.useState("open"), C = _.useState("mounted"), w = _.useState("value"), T = _.useState("triggerProps"), E = _.useState("positionerElement"), D = _.useState("listElement"), O = _.useState("popupSide"), k = _.useState("id"), A = _.useState("labelId"), M = _.useState("hasSelectedValue"), N = C && E ? O : null, P = i ?? k, F = _u(g, A);
	se({ id: i });
	let I = pa(E), L = Z.useRef(null), { getButtonProps: R, buttonRef: ee } = Y({
		disabled: x,
		native: o
	}), te = _.useStateSetter("triggerElement"), ne = si(), re = si(), ie = si();
	Z.useEffect(() => {
		if (S) return ie.start(pm, () => {
			_.context.selectionRef.current.allowUnselectedMouseUp = !0, _.context.selectionRef.current.allowSelectedMouseUp = !0;
		}), () => {
			ie.clear();
		};
		_.context.selectionRef.current = {
			allowSelectedMouseUp: !1,
			allowUnselectedMouseUp: !1,
			dragY: 0
		}, re.clear();
	}, [
		S,
		_,
		re,
		ie
	]);
	let z = ri(T, {
		id: P,
		role: "combobox",
		"aria-expanded": S,
		"aria-haspopup": "listbox",
		"aria-controls": S ? D?.id ?? ir(E)?.id : void 0,
		"aria-labelledby": F,
		"aria-readonly": v || void 0,
		"aria-required": y || void 0,
		tabIndex: x ? -1 : 0,
		onFocus(e) {
			u(!0), S && _.context.alignItemWithTriggerActiveRef.current && _.context.setOpen(!1, X(cr, e.nativeEvent)), ne.start(0, () => {
				_.set("forceMount", !0);
			});
		},
		onBlur(e) {
			ca(E, e.relatedTarget) || (l(!0), u(!1), d === "onBlur" && f.commit(w));
		},
		onMouseDown(e) {
			if (S) return;
			let t = sr(e.currentTarget);
			function n(e) {
				if (!L.current) return;
				let t = e.target;
				ca(L.current, t) || ca(I.current, t) || m(e, L.current) || _.context.setOpen(!1, X(fi, e));
			}
			re.start(0, () => {
				t.addEventListener("mouseup", n, { once: !0 });
			});
		}
	}, c, R), ae = f.getValidationProps(x, z);
	ae.role = "combobox";
	let oe = {
		...p,
		open: S,
		disabled: x,
		value: w,
		readOnly: v,
		popupSide: N,
		placeholder: !M
	};
	return J("button", e, {
		ref: [
			t,
			L,
			ee,
			te
		],
		state: oe,
		stateAttributesMapping: mm,
		props: ae
	});
});
process.env.NODE_ENV !== "production" && (hm.displayName = "SelectTrigger");
// ../../node_modules/@base-ui/react/select/portal/SelectPortal.mjs
var gm = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let n = cm(), r = n.useState("mounted"), i = n.useState("forceMount");
	return r || i ? /*#__PURE__*/ Q(lr, {
		ref: t,
		...e
	}) : null;
});
process.env.NODE_ENV !== "production" && (gm.displayName = "SelectPortal");
// ../../node_modules/@base-ui/react/select/positioner/SelectPositionerContext.mjs
var _m = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (_m.displayName = "SelectPositionerContext");
function eh() {
	let e = Z.useContext(_m);
	if (!e) throw Error(process.env.NODE_ENV === "production" ? dn(59) : "Base UI: SelectPositionerContext is missing. SelectPositioner parts must be placed within <Select.Positioner>.");
	return e;
}
// ../../node_modules/@base-ui/react/select/popup/utils.mjs
function th(e, t) {
	e && Object.assign(e.style, t);
}
var nh = {
	position: "relative",
	maxHeight: "100%",
	overflowX: "hidden",
	overflowY: "auto"
}, rh = { position: "fixed" }, ih = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { anchor: n, className: r, render: i, positionMethod: a, side: o, align: s, sideOffset: c, alignOffset: l, collisionBoundary: u = "clipping-ancestors", collisionPadding: d, arrowPadding: f, sticky: m, disableAnchorTracking: h, alignItemWithTrigger: g = !0, collisionAvoidance: _ = ar, style: v, ...y } = e, b = cm(), x = um(), S = b.useState("open"), C = b.useState("mounted"), w = b.useState("modal"), T = b.useState("value"), D = b.useState("openMethod"), O = b.useState("positionerElement"), k = b.useState("triggerElement"), A = b.useState("isItemEqualToValue"), j = b.useState("transitionStatus"), M = Z.useRef(null), N = Z.useRef(null), [P, F] = Z.useState(g), I = C && P && D !== "touch";
	!C && P !== g && F(g), Z.useImperativeHandle(b.context.alignItemWithTriggerActiveRef, () => I), on((I || w) && S, D === "touch", O, k);
	let L = ni({
		anchor: n,
		floatingRootContext: x,
		positionMethod: a,
		mounted: C,
		side: o,
		sideOffset: c,
		align: s,
		alignOffset: l,
		arrowPadding: f,
		collisionBoundary: u,
		collisionPadding: d,
		sticky: m,
		disableAnchorTracking: h ?? I,
		collisionAvoidance: _,
		keepMounted: !0
	}), R = I ? "none" : L.side, ee = I ? rh : L.positionerStyles, te = {
		open: S,
		side: R,
		align: L.align,
		anchorHidden: L.anchorHidden
	};
	tr(() => {
		b.set("popupSide", L.side);
	}, [b, L.side]);
	let ne = b.useStateSetter("positionerElement"), re = eo(e, te, {
		styles: ee,
		transitionStatus: j,
		props: y,
		refs: [t, ne],
		hidden: !C,
		inert: !S
	}), ie = Z.useRef(0), z = W((e) => {
		if (b.context.valuesRef.current.length === 0) return;
		let t = ie.current;
		ie.current = e.size;
		let n = X(cr);
		if (t !== 0 && !b.state.multiple && T !== null && gl(b.context.valuesRef.current, T, A) === -1) {
			let e = b.context.initialValueRef.current, t = e != null && gl(b.context.valuesRef.current, e, A) !== -1 ? e : null;
			b.context.setValue(t, n), t === null && (b.set("selectedIndex", null), b.context.selectedItemTextRef.current = null);
		}
		if (t !== 0 && b.state.multiple && Array.isArray(T)) {
			let e = T.filter((e) => gl(b.context.valuesRef.current, e, A) !== -1);
			e.length !== T.length && (b.context.setValue(e, n), e.length === 0 && (b.set("selectedIndex", null), b.context.selectedItemTextRef.current = null));
		}
		if (S && I) {
			b.update({
				scrollUpArrowVisible: !1,
				scrollDownArrowVisible: !1
			});
			let e = { height: "" };
			th(O, e), th(b.context.popupRef.current, e);
		}
	}), ae = Z.useMemo(() => ({
		...L,
		side: R,
		alignItemWithTriggerActive: I,
		setControlledAlignItemWithTrigger: F,
		scrollUpArrowRef: M,
		scrollDownArrowRef: N
	}), [
		L,
		R,
		I,
		F
	]);
	return /*#__PURE__*/ Q(p, {
		elementsRef: b.context.listRef,
		labelsRef: b.context.labelsRef,
		onMapChange: z,
		children: /*#__PURE__*/ ho(_m.Provider, {
			value: ae,
			children: [C && w && /*#__PURE__*/ Q(E, {
				inert: tn(!S),
				cutout: k
			}), re]
		})
	});
});
process.env.NODE_ENV !== "production" && (ih.displayName = "SelectPositioner");
// ../../node_modules/@base-ui/react/select/positioner/SelectPositionerCssVars.mjs
var ah = "--transform-origin", oh = {
	..._n,
	...fr
}, sh = /*#__PURE__*/ Z.forwardRef(function(t, n) {
	let { render: r, className: i, style: a, finalFocus: o, ...s } = t, c = cm(), { multiple: l, readOnly: u, highlightItemOnHover: d } = lm(), f = um(), { side: p, align: m, alignItemWithTriggerActive: h, isPositioned: g, setControlledAlignItemWithTrigger: _ } = eh(), v = e(!0) != null, y = ti(), { nonce: b, disableStyleElements: x } = mt(), S = c.useState("id"), C = c.useState("open"), T = c.useState("openMethod"), E = c.useState("mounted"), D = c.useState("popupProps"), O = c.useState("transitionStatus"), A = c.useState("triggerElement"), j = c.useState("positionerElement"), M = c.useState("listElement"), N = Z.useRef(!1), P = Z.useRef(!1), F = Z.useRef({}), I = sa(), L = W((e) => {
		if (!j || !c.context.popupRef.current || !P.current) return;
		let t = j.style.top === "0px", n = j.style.bottom === "0px";
		if (N.current || !h || !t && !n) {
			c.context.handleScrollArrowVisibility(e);
			return;
		}
		let r = uh(j), i = dh(j.getBoundingClientRect().height, "y", r), a = sr(j), o = ai(j), s = o.getComputedStyle(j), l = parseFloat(s.marginTop), u = parseFloat(s.marginBottom), d = ch(o.getComputedStyle(c.context.popupRef.current)), f = Math.min(a.documentElement.clientHeight - l - u, d), p = e.scrollTop, m = lh(e), g = null, _ = (e) => {
			j.style.height = `${e}px`;
		}, v = t ? m - p : p, y = Math.min(i + v, f);
		if (v <= 1) {
			let n = k(v, 0, f - i);
			n > 0 && _(i + n), e.scrollTop = t ? m : 0, f - (i + n) <= 1 && (N.current = !0), c.context.handleScrollArrowVisibility(e);
			return;
		}
		f - y > 1 ? g = t ? 1e400 : 0 : n && p < m && (g = p - (v - (i + v - f)));
		let b = Math.ceil(y);
		if (b !== 0 && _(b), g != null) {
			let t = k(g, 0, lh(e));
			Math.abs(e.scrollTop - t) > 1 && (e.scrollTop = t);
		}
		b >= f - 1 && (N.current = !0), c.context.handleScrollArrowVisibility(e);
	});
	Z.useImperativeHandle(c.context.scrollHandlerRef, () => L, [L]), ui({
		open: C,
		ref: c.context.popupRef,
		onComplete() {
			C && c.context.onOpenChangeComplete(!0);
		}
	});
	let R = {
		open: C,
		transitionStatus: O,
		side: p,
		align: m
	};
	tr(() => {
		j && c.context.popupRef.current && !Object.keys(F.current).length && (F.current = {
			top: j.style.top || "0",
			left: j.style.left || "0",
			right: j.style.right,
			height: j.style.height,
			bottom: j.style.bottom,
			minHeight: j.style.minHeight,
			maxHeight: j.style.maxHeight,
			marginTop: j.style.marginTop,
			marginBottom: j.style.marginBottom
		});
	}, [c, j]), tr(() => {
		C || h || (P.current = !1, N.current = !1, th(j, F.current));
	}, [
		C,
		h,
		j
	]), tr(() => {
		let e = c.context.popupRef.current;
		if (!C || !A || !j || !e || h && !g || c.state.transitionStatus === "ending") return;
		if (P.current = !0, e.style.removeProperty(ah), !h) {
			I.request(() => c.context.handleScrollArrowVisibility(M || e));
			return;
		}
		let t = mh(e);
		try {
			let t = c.context.selectedItemTextRef.current;
			t?.isConnected || (t = !c.select("hasSelectedValue") && c.context.firstItemTextRef.current?.isConnected ? c.context.firstItemTextRef.current : null);
			let n = c.context.valueRef.current, r = ai(j), i = r.getComputedStyle(j), a = r.getComputedStyle(e), o = sr(A), s = uh(A), l = fh(A.getBoundingClientRect(), s), u = fh(j.getBoundingClientRect(), s), f = l.height, p = M || e, m = p.scrollHeight, h = parseFloat(a.borderBottomWidth), g = parseFloat(i.marginTop) || 10, v = parseFloat(i.marginBottom) || 10, b = parseFloat(i.minHeight) || 100, x = ch(a), S = o.documentElement.clientHeight - g - v, C = o.documentElement.clientWidth, w = S - l.bottom + f, T, E = y === "rtl" ? l.right - u.width : l.left, D = 0;
			if (t && n) {
				let e = fh(n.getBoundingClientRect(), s);
				T = fh(t.getBoundingClientRect(), s), E = u.left + (y === "rtl" ? e.right - T.right : e.left - T.left);
				let r = e.top - l.top + e.height / 2;
				D = T.top - u.top + T.height / 2 - r;
			}
			let O = w + D + v + h, P = Math.min(S, O), I = S - g - v, L = O - P, R = C - 5;
			j.style.left = `${k(E, 5, R - u.width)}px`, j.style.height = `${P}px`, j.style.maxHeight = "none", j.style.marginTop = `${g}px`, j.style.marginBottom = `${v}px`, e.style.height = "100%";
			let ee = lh(p), te = L >= ee - 1;
			te && (P = Math.min(S, u.height) - (L - ee));
			let ne = l.top < 20 || l.bottom > S - 20 || Math.ceil(P) + 1 < Math.min(m, b), re = (r.visualViewport?.scale ?? 1) !== 1 && hi;
			if (ne || re) {
				th(j, F.current), _(!1);
				return;
			}
			let ie = Math.max(b, P);
			if (te) {
				let e = Math.max(0, S - O);
				j.style.top = u.height >= I ? "0" : `${e}px`, j.style.height = `${P}px`, p.scrollTop = lh(p);
			} else j.style.bottom = "0", p.scrollTop = L;
			if (T) {
				let t = u.top, n = u.height, r = T.top + T.height / 2, i = k(n > 0 ? (r - t) / n * 100 : 50, 0, 100);
				e.style.setProperty(ah, `50% ${i}%`);
			}
			(ie === S || P >= x) && (N.current = !0), c.context.handleScrollArrowVisibility(p), d && c.state.selectedIndex === null && c.state.activeIndex === null && c.context.listRef.current[0] != null && c.set("activeIndex", 0);
		} finally {
			t();
		}
	}, [
		c,
		C,
		j,
		A,
		h,
		_,
		I,
		M,
		d,
		y,
		g
	]), Z.useEffect(() => {
		if (!h || !j || !C) return;
		let e = ai(j);
		return ra(e, "resize", function(e) {
			c.context.setOpen(!1, X(V, e));
		});
	}, [
		c,
		h,
		j,
		C
	]);
	let ee = {
		...M ? { role: "presentation" } : {
			role: "listbox",
			"aria-multiselectable": l || void 0,
			"aria-readonly": u || void 0,
			id: `${S}-list`
		},
		onKeyDown(e) {
			v && at.has(e.key) && e.stopPropagation();
		},
		onScroll(e) {
			M || L(e.currentTarget);
		},
		...h && { style: M ? { height: "100%" } : nh },
		className: !M && h ? rn.className : void 0
	}, te = J("div", t, {
		ref: [n, c.context.popupRef],
		state: R,
		stateAttributesMapping: oh,
		props: [
			D,
			ee,
			un(O),
			s
		]
	});
	return /*#__PURE__*/ ho(Z.Fragment, { children: [!x && rn.getElement(b), /*#__PURE__*/ Q(w, {
		context: f,
		modal: !1,
		disabled: !E,
		openInteractionType: T,
		returnFocus: o,
		restoreFocus: !0,
		children: te
	})] });
});
process.env.NODE_ENV !== "production" && (sh.displayName = "SelectPopup");
function ch(e) {
	let t = e.maxHeight;
	return t.endsWith("px") && parseFloat(t) || 1e400;
}
function lh(e) {
	return ae(e.scrollHeight, e.clientHeight);
}
function uh(e) {
	return _a.getScale(e);
}
function dh(e, t, n) {
	return e / n[t];
}
function fh(e, t) {
	return di({
		x: dh(e.x, "x", t),
		y: dh(e.y, "y", t),
		width: dh(e.width, "x", t),
		height: dh(e.height, "y", t)
	});
}
var ph = [
	["transform", "none"],
	["scale", "1"],
	["translate", "0 0"]
];
function mh(e) {
	let { style: t } = e, n = {};
	for (let [e, r] of ph) n[e] = t.getPropertyValue(e), t.setProperty(e, r, "important");
	return () => {
		for (let [e] of ph) {
			let r = n[e];
			r ? t.setProperty(e, r) : t.removeProperty(e);
		}
	};
}
// ../../node_modules/@base-ui/react/select/list/SelectList.mjs
var hh = /*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, ...a } = e, o = cm(), { multiple: s, readOnly: c } = lm(), { alignItemWithTriggerActive: l } = eh(), u = o.useState("hasScrollArrows"), d = o.useState("openMethod"), f = {
		id: `${o.useState("id")}-list`,
		role: "listbox",
		"aria-multiselectable": s || void 0,
		"aria-readonly": c || void 0,
		onScroll(e) {
			o.context.scrollHandlerRef.current?.(e.currentTarget);
		},
		...l && { style: nh },
		className: u && d !== "touch" ? rn.className : void 0
	}, p = o.useStateSetter("listElement");
	return J("div", e, {
		ref: [t, p],
		props: [f, a]
	});
});
process.env.NODE_ENV !== "production" && (hh.displayName = "SelectList");
// ../../node_modules/@base-ui/react/select/item/SelectItemContext.mjs
var gh = /*#__PURE__*/ Z.createContext(void 0);
process.env.NODE_ENV !== "production" && (gh.displayName = "SelectItemContext");
function _h() {
	let e = Z.useContext(gh);
	if (!e) throw Error(process.env.NODE_ENV === "production" ? dn(57) : "Base UI: SelectItemContext is missing. SelectItem parts must be placed within <Select.Item>.");
	return e;
}
// ../../node_modules/@base-ui/react/select/item/SelectItem.mjs
var eg = /*#__PURE__*/ Z.memo(/*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, value: a = null, label: o, disabled: s = !1, nativeButton: c = !1, ...l } = e, u = Z.useRef(null), d = ee({
		guess: !0,
		label: o,
		textRef: u
	}), f = cm(), { itemProps: p, multiple: m, disabled: h, readOnly: g } = lm(), _ = h || s, v = f.useState("isActive", d.index), y = f.useState("open"), b = f.useState("isSelected", a), x = f.useState("isSelectedByFocus", d.index), S = f.useState("isItemEqualToValue"), C = d.index, w = Z.useRef(null);
	tr(() => {
		let e = f.context.valuesRef.current;
		return e[C] = a, () => {
			delete e[C];
		};
	}, [
		C,
		a,
		f
	]), tr(() => {
		let e = f.state.value, t = f.state.selectedIndex, n = t, r;
		m && Array.isArray(e) ? (n = tu(C, a, f.context.valuesRef.current, e, S, t), r = n === C, C === t && !r && (f.context.selectedItemTextRef.current = null)) : (r = e !== void 0 && pl(a, e, S)) && (n = C), f.set("selectedIndex", n), r && u.current && (f.context.selectedItemTextRef.current = u.current);
	}, [
		C,
		m,
		S,
		f,
		a
	]);
	let T = Z.useRef("mouse"), E = Z.useRef(!1), { getButtonProps: D, buttonRef: O } = Y({
		disabled: _,
		focusableWhenDisabled: !0,
		native: c,
		composite: !0
	}), k = {
		disabled: _,
		selected: b,
		highlighted: v
	};
	function A(e) {
		if (h || g) return;
		let t = f.state.value;
		if (m) {
			let n = Array.isArray(t) ? t : [], r = b ? nu(n, a, S) : [...n, a];
			f.context.setValue(r, X(ha, e));
		} else f.context.setValue(a, X(ha, e)), f.context.setOpen(!1, X(ha, e));
	}
	function j() {
		f.context.selectionRef.current.dragY = 0;
	}
	let M = {
		role: "option",
		"aria-selected": b,
		tabIndex: y && v ? 0 : -1,
		onKeyDown(e) {
			f.set("activeIndex", C), e.key === " " && f.context.typingRef.current && e.preventDefault();
		},
		onClick(e) {
			let t = T.current !== "touch", n = e.nativeEvent.pointerType, r = t && ia(e.nativeEvent) && (n !== void 0 || v), i = t && !r && !E.current;
			E.current = !1, _ || i || A(e.nativeEvent);
		},
		onPointerEnter(e) {
			T.current = e.pointerType;
		},
		onPointerMove(e) {
			if (e.pointerType === "mouse" && e.buttons === 1) {
				let t = f.context.selectionRef.current;
				t.dragY += e.movementY, t.dragY ** 2 >= 64 && (t.allowUnselectedMouseUp = !0);
			}
		},
		onPointerDown(e) {
			T.current = e.pointerType, E.current = !0, j();
		},
		onMouseUp() {
			if (j(), _ || T.current === "touch" || E.current) return;
			let e = !f.context.selectionRef.current.allowSelectedMouseUp && b, t = !f.context.selectionRef.current.allowUnselectedMouseUp && !b;
			e || t || (E.current = !0, w.current?.click(), E.current = !1);
		}
	}, N = J("div", e, {
		ref: [
			O,
			t,
			d.ref,
			w
		],
		state: k,
		props: [
			p,
			M,
			l,
			D
		]
	}), P = Z.useMemo(() => ({
		selected: b,
		index: C,
		textRef: u,
		selectedByFocus: x
	}), [
		b,
		C,
		u,
		x
	]);
	return /*#__PURE__*/ Q(gh.Provider, {
		value: P,
		children: N
	});
}));
process.env.NODE_ENV !== "production" && (eg.displayName = "SelectItem");
// ../../node_modules/@base-ui/react/select/item-text/SelectItemText.mjs
var tg = /*#__PURE__*/ Z.memo(/*#__PURE__*/ Z.forwardRef(function(e, t) {
	let { index: n, textRef: r, selectedByFocus: i } = _h(), a = cm(), { render: o, className: s, style: c, ...l } = e, u = Z.useCallback((e) => {
		e && (n === 0 && (a.context.firstItemTextRef.current = e), i && (a.context.selectedItemTextRef.current = e));
	}, [
		a,
		n,
		i
	]);
	return J("div", e, {
		ref: [
			u,
			t,
			r
		],
		props: l
	});
}));
process.env.NODE_ENV !== "production" && (tg.displayName = "SelectItemText");
// ../ui-foundation/src/lib/adopted/PlainSelect.tsx
var ng = function(e) {
	let { id: t, value: n, defaultValue: i = null, onValueChange: a, open: o, defaultOpen: s = !1, onOpenChange: c, name: l, form: u, autoComplete: f, disabled: p = !1, readOnly: m = !1, required: h = !1, modal: _ = !0, actionsRef: v, inputRef: b, onOpenChangeComplete: S, items: C, multiple: w = !1, itemToStringLabel: T, itemToStringValue: E, isItemEqualToValue: D = fl, highlightItemOnHover: O = !0, children: k } = e, { clearErrors: A } = _e(), { setDirty: j, setTouched: M, setFocused: N, validityData: P, setFilled: F, name: I, disabled: L, validation: R, validationMode: ee } = ft(), te = se({ id: t }), ne = L || p, re = I ?? l, [z, oe] = dt({
		controlled: n,
		default: w ? i ?? or : i,
		name: "Select",
		state: "value"
	}), [ce, le] = dt({
		controlled: o,
		default: s,
		name: "Select",
		state: "open"
	}), ue = Z.useRef([]), de = Z.useRef([]), fe = Z.useRef(null), pe = Z.useRef(null), me = Z.useRef(0), he = Z.useRef(null), ge = Z.useRef([]), et = Z.useRef(!1), tt = Z.useRef(null), nt = Z.useRef(null), rt = Z.useRef({
		allowSelectedMouseUp: !1,
		allowUnselectedMouseUp: !1,
		dragY: 0
	}), it = Z.useRef(!1), at = Z.useRef(z), { mounted: ot, setMounted: st, transitionStatus: ct } = ua(ce), { openMethod: ut, triggerProps: pt } = g(ce), B = to(() => new mi({
		id: te,
		labelId: void 0,
		modal: _,
		multiple: w,
		itemToStringLabel: T,
		itemToStringValue: E,
		isItemEqualToValue: D,
		value: z,
		open: ce,
		mounted: ot,
		transitionStatus: ct,
		items: C,
		forceMount: !1,
		openMethod: null,
		activeIndex: null,
		selectedIndex: null,
		popupProps: ur,
		triggerProps: ur,
		triggerElement: null,
		positionerElement: null,
		listElement: null,
		popupSide: null,
		scrollUpArrowVisible: !1,
		scrollDownArrowVisible: !1,
		hasScrollArrows: !1
	}, {
		setValue: mn,
		setOpen: mn,
		handleScrollArrowVisibility: mn,
		onOpenChangeComplete: mn,
		listRef: ue,
		popupRef: fe,
		scrollHandlerRef: pe,
		scrollArrowsMountedCountRef: me,
		valueRef: he,
		valuesRef: ge,
		labelsRef: de,
		typingRef: et,
		selectionRef: rt,
		firstItemTextRef: tt,
		selectedItemTextRef: nt,
		alignItemWithTriggerActiveRef: it,
		initialValueRef: at
	}, dm)).current, mt = B.useState("activeIndex"), ht = B.useState("selectedIndex"), gt = B.useState("triggerElement"), en = B.useState("positionerElement"), tn = function(e) {
		let [t, n] = Z.useState({
			current: e,
			previous: null
		});
		return Object.is(e, t.current) || n({
			current: e,
			previous: t.current
		}), t.previous;
	}(ut), nn = ut ?? tn, rn = Z.useMemo(() => w ? "" : su(z, E), [
		w,
		z,
		E
	]), an = Z.useMemo(() => w && Array.isArray(z) ? z.map((e) => su(e, E)) : su(z, E), [
		w,
		z,
		E
	]), on = pa(gt), cn = W(() => an);
	lt(on, te, z, cn, !ne, l);
	let ln = w ? Array.isArray(z) && z.length > 0 : z != null && rn !== "";
	tr(() => {
		F(ln);
	}, [ln, F]), tr(function() {
		let e = eu(ge.current, z, D, w);
		e === null && (nt.current = null), ce || B.set("selectedIndex", e);
	}, [
		w,
		ce,
		z,
		D,
		B
	]), y(z, () => {
		A(re), j(ml(z, P.initialValue, D)), R.change(z);
	});
	let un = W((e, t) => {
		c?.(e, t), t.isCanceled || (le(e), e || t.reason !== "focus-out" && t.reason !== "outside-press" || (M(!0), N(!1), ee === "onBlur" && R.commit(z)));
	}), dn = W(() => {
		st(!1), B.update({
			activeIndex: null,
			openMethod: null,
			scrollUpArrowVisible: !1,
			scrollDownArrowVisible: !1
		}), S?.(!1);
	});
	ui({
		enabled: !v,
		open: ce,
		ref: fe,
		onComplete() {
			ce || dn();
		}
	}), Z.useImperativeHandle(v, () => ({ unmount: dn }), [dn]);
	let fn = W((e, t) => {
		a?.(e, t), t.isCanceled || oe(e);
	}), pn = W((e) => {
		let t = ae(e.scrollHeight, e.clientHeight), n = ie(e.scrollTop, t), r = n > 0, i = n < t;
		B.set("scrollUpArrowVisible", r), B.set("scrollDownArrowVisible", i);
	}), hn = ns({
		open: ce,
		onOpenChange: un,
		elements: {
			reference: gt,
			floating: en
		}
	}), gn = _t(hn, {
		enabled: !ne,
		event: "mousedown"
	}), _n = ci(hn), er = r(hn, {
		enabled: !ne,
		listRef: ue,
		activeIndex: mt,
		selectedIndex: ht,
		disabledIndices: or,
		onNavigate(e) {
			(e !== null || ce) && B.set("activeIndex", e);
		},
		focusItemOnHover: O
	}), V = x(hn, {
		enabled: !ne && (ce || !m && !w),
		listRef: de,
		activeIndex: mt,
		selectedIndex: ht,
		disabledIndices: (e) => d(ue.current[e]),
		onMatch(e) {
			ce ? B.set("activeIndex", e) : fn(ge.current[e], X(cr));
		},
		onTyping(e) {
			et.current = e;
		}
	}), nr = Z.useMemo(() => ri(V.reference, er.reference, _n.reference, gn.reference, pt), [
		gn.reference,
		V.reference,
		er.reference,
		_n.reference,
		pt
	]), rr = Z.useMemo(() => ri(sn, V.floating, er.floating, _n.floating), [
		V.floating,
		er.floating,
		_n.floating
	]), ir = er.item ?? ur;
	B.useContextCallback("setValue", fn), B.useContextCallback("setOpen", un), B.useContextCallback("handleScrollArrowVisibility", pn), B.useContextCallback("onOpenChangeComplete", S), el(() => {
		B.update({
			popupProps: rr,
			triggerProps: nr
		});
	}), B.useSyncedValues({
		id: te,
		modal: _,
		multiple: w,
		value: z,
		open: ce,
		mounted: ot,
		transitionStatus: ct,
		popupProps: rr,
		triggerProps: nr,
		items: C,
		itemToStringLabel: T,
		itemToStringValue: E,
		isItemEqualToValue: D,
		openMethod: nn
	});
	let ar = Z.useMemo(() => ({
		disabled: ne,
		readOnly: m,
		required: h,
		multiple: w,
		highlightItemOnHover: O,
		itemProps: ir
	}), [
		ne,
		m,
		h,
		w,
		O,
		ir
	]), sr = hr(b, R.inputRef), H = w ? void 0 : re, lr = Z.useMemo(() => !w || !Array.isArray(z) || !re ? null : z.map((e) => {
		let t = su(e, E);
		return /*#__PURE__*/ Q("input", {
			type: "hidden",
			form: u,
			name: re,
			value: t,
			disabled: ne
		}, t);
	}), [
		w,
		z,
		u,
		re,
		E,
		ne
	]);
	return /*#__PURE__*/ ho(am.Provider, {
		value: B,
		children: [
			/*#__PURE__*/ Q(om.Provider, {
				value: ar,
				children: /*#__PURE__*/ Q(sm.Provider, {
					value: hn,
					children: k
				})
			}),
			/*#__PURE__*/ Q("input", {
				...R.getValidationProps(ne, {
					onFocus() {
						B.state.triggerElement?.focus({ focusVisible: !0 });
					},
					onChange(e) {
						if (e.nativeEvent.defaultPrevented || ne || m) return;
						let t = e.currentTarget.value, n = X(cr, e.nativeEvent);
						B.set("forceMount", !0), queueMicrotask(function() {
							if (w) return;
							let e = t.toLowerCase(), r = ge.current.findIndex((t) => su(t, E).toLowerCase() === e || ou(t, T).toLowerCase() === e);
							r === -1 && (r = ge.current.findIndex((t, n) => {
								let r = de.current[n];
								return r != null && r.toLowerCase() === e;
							}));
							let i = ge.current[r];
							i != null && fn(i, n);
						});
					}
				}),
				id: te && H == null ? `${te}-hidden-input` : void 0,
				form: u,
				name: H,
				autoComplete: f,
				value: rn,
				disabled: ne,
				required: h && !(w && ln),
				readOnly: m,
				ref: sr,
				style: re ? ea : fa,
				tabIndex: -1,
				"aria-hidden": !0,
				suppressHydrationWarning: !0
			}),
			lr
		]
	});
}, rg = hm;
function ig({ open: e, onClose: t, anchorRef: n, id: r, labelledBy: i, ariaLabel: o, children: s }) {
	let c = mr(), l = na(), u = c ? "absolute" : "fixed", d = fo(null), [f, p] = po(null), m = oo(() => n.current, [n]), { side: h, resolveAnchor: g } = v({
		open: e,
		anchor: m,
		popup: f,
		boundary: c,
		lockPlacement: !0
	}), _ = a({
		open: e,
		onClose: t,
		anchorRef: n,
		popup: d,
		container: c
	}), y = oo((e) => {
		d.current = e, p(e);
	}, []);
	return /* @__PURE__ */ Q(gm, {
		"data-pc-ui": "",
		container: c ?? l ?? void 0,
		children: /* @__PURE__ */ Q(ih, {
			"data-pc-ui": "",
			anchor: g,
			side: h,
			sideOffset: 8,
			align: "start",
			alignItemWithTrigger: !1,
			collisionPadding: 12,
			collisionBoundary: c ?? "clipping-ancestors",
			positionMethod: u,
			style: { position: u },
			className: "z-[2200] isolate",
			children: /* @__PURE__ */ Q(sh, {
				id: `${r}-popup`,
				"data-pc-ui": "",
				"data-pc-control-ramp": "",
				ref: y,
				onPointerDownCapture: _,
				onMouseDownCapture: _,
				className: ta(gt, b),
				children: /* @__PURE__ */ Q(hh, {
					id: r,
					"aria-labelledby": i,
					"aria-label": o,
					className: "overflow-y-auto scroll-fade-y py-1",
					children: s
				})
			})
		})
	});
}
function ag({ value: e, label: t, disabled: n, leading: r, trailing: i, description: a }) {
	let o = co(), s = a ? `${o}-label` : void 0, l = a ? `${o}-description` : void 0;
	return /* @__PURE__ */ Q("div", {
		"data-pc-ui": "",
		className: c,
		children: /* @__PURE__ */ Q(eg, {
			"data-pc-ui": "",
			"data-pc-control-ramp": "",
			value: e,
			"aria-labelledby": s,
			"aria-describedby": l,
			disabled: n,
			className: ta(C, "data-[disabled]:cursor-not-allowed data-[disabled]:opacity-60"),
			children: /* @__PURE__ */ Q(en, {
				leading: r,
				label: /* @__PURE__ */ Q(tg, { children: t }),
				trailing: i,
				description: a,
				labelId: s,
				descriptionId: l
			})
		})
	});
}
// ../ui-foundation/src/lib/selectSearchUtils.ts
var og = (e) => typeof e == "string" || typeof e == "number" ? String(e) : Array.isArray(e) ? e.map((e) => og(e)).join(" ") : ao(e) ? og(e.props.children ?? "") : "", sg = (e) => e.trim().toLowerCase(), cg = (e, t) => e.map((e) => ({
	option: e,
	text: sg(t(e).map(og).filter(Boolean).join(" "))
})), lg = (e, t) => e.filter((e) => !t || e.text.includes(t)).map((e) => e.option), ug = (e, t) => typeof e == "string" && e.length > 0 ? `Search ${e}` : t, dg = 8, fg = /* @__PURE__ */ new Set(/* @__PURE__ */ "belowFieldContent.belowFieldContentClassName.belowFieldContentInheritsTheme.containerClassName.density.error.errorClassName.field.form.helperClassName.helperText.hideLabel.innerRef.label.labelClassName.messageClassName.meta.optionLeadingIconByValue.optionDescriptionByValue.reserveMessageSpace.renderSelectedLabel.searchPlaceholder.noMatchesMessage.emptyMessage.optionSearchTextByValue.optionLabelByValue.buttonRef.onOpenChange.popupAction.searchThreshold.searchable.selectClassName.skeleton.validation.validationMode.variant".split(".")), pg = (e) => e ? Object.fromEntries(Object.entries(e).filter(([e]) => !fg.has(e))) : {}, $ = {
	container: A.container,
	layout: {
		labelOffset: "left-0",
		compactLabelOffset: "left-0",
		selectSpacing: ht.spacing.select,
		hiddenSelectSpacing: ht.spacing.hiddenSelect,
		selectSpacingCompact: ht.spacing.selectCompact,
		hiddenSelectSpacingCompact: ht.spacing.hiddenSelectCompact
	},
	control: {
		base: [
			ue,
			"flex items-center text-left",
			"cursor-pointer",
			t
		].join(" "),
		disabled: "cursor-not-allowed",
		display: "block min-w-0 flex-1 overflow-hidden text-ellipsis whitespace-nowrap"
	},
	nativeSelect: {
		base: [
			ue,
			"appearance-none cursor-pointer",
			t
		].join(" "),
		multiple: "appearance-auto cursor-default min-h-32",
		option: "[&>option]:bg-[var(--pc-resolved-theme-surface)] [&>option]:text-[var(--pc-resolved-theme-foreground)]",
		hidden: "sr-only"
	},
	adornment: {
		base: oe.base,
		disabled: "text-[var(--pc-color-input-disabled-foreground,var(--pc-color-input-icon,var(--pc-color-foreground-muted)))]"
	},
	dropdown: {
		content: "flex flex-col",
		list: "min-h-0 overflow-y-auto overscroll-y-contain py-1",
		empty: "px-3 py-3 text-sm text-[var(--pc-color-foreground-muted)]",
		optionSelectedIcon: "shrink-0 text-[var(--pc-resolved-theme-foreground)]"
	},
	message: {
		error: T.error,
		helper: T.helper
	},
	inner: `${S} min-w-0`
}, mg = (e) => typeof e == "string" || typeof e == "number" || typeof e == "boolean" ? String(e) : null, hg = (e) => {
	if (e == null) return [];
	if (Array.isArray(e)) return e.map(mg).filter((e) => e !== null).filter((e) => e.length > 0);
	let t = mg(e);
	return t === null || t.length === 0 ? [] : [t];
}, gg = (e) => {
	if (e == null) return;
	if (Array.isArray(e)) {
		let [t] = e;
		if (t === void 0) return;
		let n = mg(t);
		return n === null ? void 0 : n;
	}
	let t = mg(e);
	return t === null ? void 0 : t;
}, _g = (e) => {
	let t = [], n = !0, r = (e) => {
		if (e == null || typeof e == "boolean") return;
		if (Array.isArray(e)) {
			e.forEach(r);
			return;
		}
		if (typeof e == "string") {
			if (e.trim().length === 0) return;
			n = !1;
			return;
		}
		if (typeof e == "number" || !ao(e)) {
			n = !1;
			return;
		}
		if (e.type === no) {
			let t = e.props;
			r(t.children);
			return;
		}
		if (e.type !== "option") {
			n = !1;
			return;
		}
		let i = e.props;
		t.push({
			value: mg(i.value) ?? "",
			label: i.children ?? "",
			disabled: !!i.disabled,
			hidden: !!i.hidden
		});
	};
	return r(e), {
		options: t,
		supportsCustomSingle: n
	};
}, e_ = (e) => ({
	target: e,
	currentTarget: e,
	type: "change",
	timeStamp: Date.now(),
	bubbles: !0,
	cancelable: !0,
	defaultPrevented: !1,
	eventPhase: 3,
	isTrusted: !1,
	nativeEvent: typeof Event == "function" ? new Event("change", { bubbles: !0 }) : void 0,
	preventDefault: () => void 0,
	isDefaultPrevented: () => !1,
	stopPropagation: () => void 0,
	isPropagationStopped: () => !1,
	persist: () => void 0
}), t_ = (e) => ({
	target: e,
	currentTarget: e,
	type: "blur",
	timeStamp: Date.now(),
	bubbles: !1,
	cancelable: !1,
	defaultPrevented: !1,
	eventPhase: 3,
	isTrusted: !1,
	nativeEvent: typeof FocusEvent == "function" ? new FocusEvent("blur") : void 0,
	relatedTarget: typeof document == "object" ? document.activeElement : null,
	preventDefault: () => void 0,
	isDefaultPrevented: () => !1,
	stopPropagation: () => void 0,
	isPropagationStopped: () => !1,
	persist: () => void 0
}), n_ = io(function({ variant: e, label: t, hideLabel: n, helperText: r, belowFieldContent: i, belowFieldContentClassName: a, belowFieldContentInheritsTheme: o = !0, error: s, containerClassName: c, className: u, selectClassName: d, labelClassName: f, messageClassName: p, helperClassName: m, errorClassName: h, field: g, meta: _, form: v, innerRef: y, onChange: b, onBlur: x, validation: S, validationMode: C = "internal", required: w, id: T, name: E, value: D, defaultValue: O, leadingAdornment: k, clearable: A = !1, clearLabel: j = "Clear", clearValue: M = "", trailingAdornment: N, leadingAdornmentClassName: P, trailingAdornmentClassName: L, children: ee, density: ne = "default", appearance: ie = "field", reserveMessageSpace: z, skeleton: ae = !1, searchable: oe = "auto", searchThreshold: se = dg, searchPlaceholder: ce = "Search options", noMatchesMessage: ue = "No options match your search.", emptyMessage: de = "No options are available.", optionSearchTextByValue: me, optionLabelByValue: ge, buttonRef: _e, onOpenChange: tt, popupAction: nt, optionLeadingIconByValue: it, optionDescriptionByValue: at, renderSelectedLabel: st, ...lt }, dt) {
	let ft = typeof v == "string" ? void 0 : v, pt = typeof v == "string" ? v : void 0, [B, mt] = po(), { inputId: ht, resolvedName: gt, handleChange: _t, handleBlur: en, errorContent: tn, helperContent: nn, sharedProps: rn, mergedRef: an, resolvedValue: on } = rt({
		forwardedRef: dt,
		field: g,
		meta: _,
		form: ft,
		innerRef: y,
		id: T,
		name: E,
		value: D,
		defaultValue: O,
		explicitError: s ?? B,
		helperText: r,
		onChange: b,
		onBlur: x
	}), { isGrouped: sn, reserveChildMessageSpace: ln, suppressChildMessages: un } = et(), dn = sn && un, fn = tn, pn = dn ? void 0 : tn, mn = dn ? void 0 : nn, hn = !!lt.multiple, gn = !ae && (!!fn || lt["aria-invalid"] === !0 || lt["aria-invalid"] === "true"), { dataTheme: _n } = le({
		variant: e,
		hasError: gn
	}), er = oo((e) => {
		mt(e);
	}, []), V = Object.prototype.hasOwnProperty.call(rn, "value"), tr = Object.prototype.hasOwnProperty.call(rn, "defaultValue"), nr = V ? rn.value : void 0, rr = tr ? rn.defaultValue : O, { options: ir, supportsCustomSingle: ar } = uo(() => _g(ee), [ee]), or = ht, sr = `${or}-label`, H = `${or}-listbox`, cr = `${or}-native`, lr = uo(() => gg(nr), [nr]), ur = uo(() => gg(rr), [rr]), dr = uo(() => hg(rr), [rr]), fr = uo(() => hg(nr), [nr]), pr = ir[0]?.value ?? "", mr = V ? lr ?? pr : ur ?? pr, [hr, U] = po(() => V ? fr : dr), [W, gr] = po(() => mr), [_r, ei] = po(!1), [ti, ni] = po(""), ri = fo(/* @__PURE__ */ new Map());
	so(() => {
		let e = ri.current;
		return () => {
			for (let t of e.keys()) window.cancelAnimationFrame(t);
			e.clear();
		};
	}, []);
	let ii = V ? lr ?? pr : W, G = fr;
	V || (G = hn ? hr : hg(ii));
	let ai = oo((e) => e.currentTarget.multiple ? Array.from(e.currentTarget.selectedOptions).map((e) => e.value) : e.currentTarget.value, []), K = oo((e) => hn && Array.isArray(e) ? e.join(",") : e, [hn]), oi;
	oi = hn ? V ? on : hr : ii;
	let { onChange: si, onBlur: ci, normalizedValidation: li, prepareValidationReset: q } = te({
		value: oi,
		required: C !== "external" && w,
		validation: C === "external" ? void 0 : S,
		validationMode: C === "external" ? "external" : "local",
		metaTouched: _?.touched,
		submitCount: ft?.submitCount,
		resolvedName: gt,
		setFieldError: ft?.setFieldError,
		handleChange: _t,
		handleBlur: en,
		setManagedError: er,
		getValueFromChangeEvent: ai,
		getValueFromBlurEvent: ai,
		normalizeValue: K
	}), ui = fo(null), di = fo(null), fi = fo(null), pi = oo((e) => {
		ui.current = e, an(e);
	}, [an]), mi = oo((e) => {
		fi.current = e, fe(_e, e);
	}, [_e]), hi = hn || typeof lt.size == "number" && lt.size > 1 || !ar, gi = fo({
		hasValueProp: V,
		isMultiple: hn,
		currentSelection: G,
		currentSingleValue: ii,
		prepareValidationReset: q
	});
	lo(() => {
		gi.current = {
			hasValueProp: V,
			isMultiple: hn,
			currentSelection: G,
			currentSingleValue: ii,
			prepareValidationReset: q
		};
	}, [
		G,
		ii,
		V,
		hn,
		q
	]), so(() => {
		let e = ui.current, t = e?.form;
		if (!e || !t) return;
		let n, r = (t) => {
			for (let e of ri.current.values()) e.push(t);
			clearTimeout(n);
			let r = gi.current.prepareValidationReset();
			n = setTimeout(() => {
				if (t.defaultPrevented) return;
				let n = gi.current;
				if (n.hasValueProp) for (let t of Array.from(e.options)) t.selected = n.isMultiple ? n.currentSelection.includes(t.value) : t.value === n.currentSingleValue;
				else U(Array.from(e.selectedOptions, (e) => e.value)), gr(e.value);
				ni(""), ei(!1), r();
			}, 0);
		};
		return t.addEventListener("reset", r), () => {
			clearTimeout(n), t.removeEventListener("reset", r);
		};
	}, [
		pt,
		hi,
		ae
	]);
	let ea = fo(!1);
	so(() => {
		ea.current !== _r && (ea.current = _r, tt?.(_r));
	}, [_r, tt]);
	let J = Math.max(0, se), Y = !hi && (oe === !0 || !!nt || oe !== !1 && ir.length >= J), ta = Y ? sg(ti) : "", na = uo(() => ir.flatMap((e, t) => e.hidden ? [] : [{
		option: e,
		index: t
	}]), [ir]), ra = uo(() => cg(na, ({ option: e }) => [
		e.value,
		e.label,
		at?.[e.value],
		me?.[e.value]
	]), [
		na,
		at,
		me
	]), ia = uo(() => ta ? lg(ra, ta) : na, [
		na,
		ta,
		ra
	]), aa = oo(() => {
		let e = ui.current;
		if (!e) return;
		let t = e;
		if (t.focus?.(), !e.multiple) {
			try {
				t.showPicker?.();
				return;
			} catch {}
			t.click?.();
		}
	}, []), { hideLabel: oa } = F(), sa = t ?? gt ?? "", ca = R(sa), la = n ?? (sn ? !0 : oa) ?? !1, ua = z ?? (sn && !ln ? !1 : void 0), fa = !la && (typeof t != "string" || t.length !== 0), pa = ne === "compact", ma = (() => {
		let e = lt["aria-label"] ?? rn["aria-label"];
		return typeof e == "string" ? e : void 0;
	})(), X = (() => {
		let e = lt["aria-labelledby"] ?? rn["aria-labelledby"];
		return typeof e == "string" && e.trim().length > 0 ? e.trim() : void 0;
	})(), ha = la && typeof sa == "string" && sa.length > 0 && X === void 0 ? ma ?? sa : ma, ga = ir.find((e) => e.value === ii) ?? (ir.length > 0 ? ir[0] : null), _a = ga === null ? "" : ge?.[ga.value] ?? ga.label, eo = ga === null ? null : it?.[ga.value], to = R(_a), Z = !!ga?.hidden && !ii, no = uo(() => ir.filter((e) => !e.disabled).map((e) => e.value), [ir]), ro = uo(() => ia.filter((e) => !e.option.disabled).map((e) => e.option.value), [ia]), io = uo(() => ia.map(({ option: e }) => ({
		...e,
		label: ge?.[e.value] ?? e.label,
		leading: it?.[e.value],
		description: at?.[e.value]
	})), [
		at,
		ge,
		it,
		ia
	]), ao = rm(io, ro, Y && ir.length >= 200), co = () => {
		ei(!1), ni("");
	}, go = () => {
		_r || hi || lt.disabled || (ni(""), ei(!0));
	}, _o = (e) => {
		if (e.disabled) return;
		let t = ui.current;
		t && (V || gr(e.value), he(t, e.value), si(e_(t)), ei(!1), fi.current?.focus());
	}, es = (e) => {
		if (e.target instanceof Element && e.target.closest("[data-slot=select-clear-button]") || lt.disabled) return;
		if (hi) {
			let t = ui.current;
			if (!t) return;
			let n = e.target;
			if (n && t.contains(n)) return;
			e.preventDefault(), aa();
			return;
		}
		let t = fi.current;
		if (!t) return;
		let n = e.target;
		n && t.contains(n) || (e.preventDefault(), t.focus(), _r || go());
	}, ts = oo((e) => {
		let t = e.currentTarget.multiple ? Array.from(e.currentTarget.selectedOptions).map((e) => e.value) : [e.currentTarget.value];
		V || (U(t), e.currentTarget.multiple || gr(e.currentTarget.value)), si(e);
	}, [V, si]), ns = (e) => {
		if (mp(e) || e.key !== "Enter" || e.currentTarget.getAttribute("aria-activedescendant")) return;
		e.preventDefault(), e.preventBaseUIHandler();
		let t = ia.find((e) => !e.option.disabled)?.option;
		t && _o(t);
	}, rs = () => {
		let e = [], t = window.requestAnimationFrame(() => {
			ri.current.delete(t);
			let n = di.current?.ownerDocument ?? (typeof document == "object" ? document : null), r = n?.activeElement ?? null, i = n?.getElementById(Y ? `${H}-dialog` : `${H}-popup`) ?? null;
			if (r instanceof Node && (di.current?.contains(r) || i?.contains(r))) return;
			co();
			let a = ui.current;
			if (!a) return;
			let o = t_(a);
			e.some((e) => !e.defaultPrevented) ? en(o) : ci(o);
		});
		ri.current.set(t, e);
	}, is = cn(pa ? "[--_pc-input-message-size:12px] [--_pc-input-message-line-height:16px]" : void 0, p), as = !!lt.disabled, os = fc(gn, f), ss = ut({
		hideLabel: !0,
		isCompact: pa,
		withLabelDefaultClassName: $.layout.selectSpacing,
		hiddenLabelDefaultClassName: $.layout.hiddenSelectSpacing,
		withLabelCompactClassName: $.layout.selectSpacingCompact,
		hiddenLabelCompactClassName: $.layout.hiddenSelectSpacingCompact
	}), cs = cn($.control.base, "min-h-0", ss, as ? $.control.disabled : void 0, gn ? ot : void 0, d), ls = cn($.nativeSelect.base, "min-h-0", ss, hn && $.nativeSelect.multiple, $.nativeSelect.option, gn ? ot : void 0, d), us = dc({
		compact: pa,
		disabled: as,
		invalid: gn,
		open: _r && !hi,
		grouped: sn,
		ghost: ie === "ghost",
		className: cn("cursor-pointer", u)
	}), ds = cn($.adornment.base, as ? $.adornment.disabled : void 0, P), fs = N ?? (hn ? null : /* @__PURE__ */ Q(pc, { open: !hi && _r })), ps = A && !as && !ae && !hn && ii !== M ? /* @__PURE__ */ Q(_i, {
		type: "button",
		variant: "neutral",
		appearance: "ghost",
		size: "xs",
		iconOnly: !0,
		label: j,
		"aria-label": `${j} ${R(t) ?? "selection"}`,
		leadingIcon: /* @__PURE__ */ Q(l, {}),
		"data-slot": "select-clear-button",
		onClick: (e) => {
			e.stopPropagation();
			let t = ui.current;
			t && (V || gr(M), he(t, M), si(e_(t)), ei(!1), (fi.current ?? t).focus({ preventScroll: !0 }));
		}
	}) : null, ms = ps || fs ? /* @__PURE__ */ ho(mo, { children: [ps, fs] }) : null, hs = cn($.adornment.base, "text-[var(--pc-color-input-icon,var(--pc-color-foreground-muted))]", as ? $.adornment.disabled : void 0, L), gs = mn !== void 0 || pn !== void 0, _s = !gs && z !== !1;
	if (ae) {
		let e = gs ? /* @__PURE__ */ Q(re, {
			compact: pa,
			helper: mn,
			error: pn,
			reserveSpace: !1
		}) : void 0;
		return /* @__PURE__ */ ho(I, {
			baseClassName: $.container,
			containerClassName: c,
			dataTheme: _n,
			styles: $.message,
			messageClassName: is,
			helperClassName: m,
			errorClassName: h,
			helper: e,
			reserveSpace: sn ? ua !== !1 : _s,
			children: [fa && /* @__PURE__ */ Q("label", {
				"data-pc-ui": "",
				id: sr,
				htmlFor: or,
				className: os,
				title: ca,
				children: sa
			}), /* @__PURE__ */ Q(pe, { children: /* @__PURE__ */ ho("div", {
				"data-pc-ui": "",
				className: us,
				"data-disabled": as ? "true" : void 0,
				"data-skeleton": "true",
				"data-slot": sn ? "field-group-control" : "select-skeleton-shell",
				children: [
					k && /* @__PURE__ */ Q("div", {
						"data-pc-ui": "",
						className: ds,
						children: /* @__PURE__ */ Q(ct, { className: "h-4 w-4 rounded-full" })
					}),
					/* @__PURE__ */ Q("div", {
						"data-pc-ui": "",
						className: $.inner,
						children: /* @__PURE__ */ Q("div", {
							"data-pc-ui": "",
							"aria-hidden": "true",
							className: cn(cs, "flex items-center text-transparent select-none"),
							children: /* @__PURE__ */ Q(ct, { className: "h-3.5 w-3/5 rounded-full" })
						})
					}),
					ms && /* @__PURE__ */ Q("div", {
						"data-pc-ui": "",
						className: hs,
						children: /* @__PURE__ */ Q(ct, { className: "h-4 w-4 rounded-full" })
					})
				]
			}) })]
		});
	}
	let ec = li?.required?.value ?? w, tc = pg(lt), nc = {
		...tc,
		...rn,
		form: pt,
		id: or,
		ref: pi,
		className: ls
	}, rc = `${ht}-message`, ic = [tc["aria-describedby"], pn || mn ? rc : void 0].filter(Boolean).join(" ") || void 0;
	nc["aria-describedby"] = ic, ha === void 0 ? X === void 0 ? fa && (nc["aria-labelledby"] = sr) : nc["aria-labelledby"] = X : nc["aria-label"] = ha, nc.onChange = ts, nc.onBlur = ci, ec && (nc.required = !0, nc["aria-required"] = !0), gn && (nc["aria-invalid"] = !0), hn ? V ? nc.value = G : nc.defaultValue = dr : V ? nc.value = ii : nc.defaultValue = ur;
	let ac = {
		...tc,
		id: cr,
		form: pt,
		name: gt,
		className: $.nativeSelect.hidden,
		tabIndex: -1,
		disabled: as,
		required: ec,
		...V ? { value: ii } : { defaultValue: ur },
		onChange: ts
	};
	ac["aria-hidden"] = !0;
	let oc = (() => {
		if (ha === void 0) return X ?? (fa ? sr : void 0);
	})(), sc = !Y && (ia.length > 0 ? ia.map(({ option: e, index: t }) => {
		let n = e.value === ii;
		return /* @__PURE__ */ Q(ag, {
			value: e.value,
			disabled: e.disabled,
			label: ge?.[e.value] ?? e.label,
			leading: it?.[e.value],
			description: at?.[e.value],
			trailing: n && /* @__PURE__ */ Q("span", {
				"data-pc-ui": "",
				className: $.dropdown.optionSelectedIcon,
				children: /* @__PURE__ */ Q(da, {})
			})
		}, `${e.value}-${String(t)}`);
	}) : /* @__PURE__ */ Q("div", {
		"data-pc-ui": "",
		className: $.dropdown.empty,
		children: "No options are available."
	})), cc = Y ? dp : rg, lc = /* @__PURE__ */ ho(mo, { children: [
		/* @__PURE__ */ ho(I, {
			baseClassName: $.container,
			containerClassName: c,
			belowFieldContent: i,
			belowFieldContentClassName: a,
			belowFieldContentInheritsTheme: o,
			dataTheme: _n,
			styles: $.message,
			messageClassName: is,
			helperClassName: m,
			errorClassName: h,
			messageId: rc,
			error: pn,
			helper: mn,
			reserveSpace: ua !== !1,
			children: [fa && /* @__PURE__ */ Q("label", {
				"data-pc-ui": "",
				id: sr,
				htmlFor: or,
				className: os,
				title: ca,
				children: sa
			}), /* @__PURE__ */ Q(pe, { children: /* @__PURE__ */ ho("div", {
				"data-pc-ui": "",
				ref: di,
				className: us,
				"data-disabled": as ? "true" : void 0,
				onMouseDown: es,
				"data-slot": sn ? "field-group-control" : "select-shell",
				"data-pc-appearance": ie === "ghost" && !gn && !sn ? ie : void 0,
				children: [
					k && /* @__PURE__ */ Q("div", {
						"data-pc-ui": "",
						className: ds,
						children: k
					}),
					/* @__PURE__ */ Q("div", {
						"data-pc-ui": "",
						className: $.inner,
						children: hi ? /* @__PURE__ */ Q("select", {
							"data-pc-ui": "",
							...nc,
							children: ee
						}) : /* @__PURE__ */ ho(mo, { children: [/* @__PURE__ */ Q("select", {
							"data-pc-ui": "",
							ref: pi,
							...ac,
							children: ee
						}), /* @__PURE__ */ ho(cc, {
							"data-pc-ui": "",
							id: or,
							ref: mi,
							type: "button",
							role: "combobox",
							"aria-expanded": _r,
							"aria-controls": Y ? `${H}-dialog` : H,
							"aria-haspopup": Y ? "dialog" : "listbox",
							"aria-describedby": ic,
							"aria-invalid": gn ? !0 : void 0,
							"aria-required": ec ? !0 : void 0,
							"aria-label": ha,
							"aria-labelledby": oc,
							disabled: as,
							autoFocus: lt.autoFocus,
							className: cs,
							onBlur: rs,
							children: [eo && /* @__PURE__ */ Q("span", {
								"data-pc-ui": "",
								"aria-hidden": "true",
								className: "mr-2 flex shrink-0 items-center",
								children: eo
							}), /* @__PURE__ */ Q("span", {
								"data-pc-ui": "",
								"data-slot": Z ? "select-placeholder" : "select-value",
								className: cn($.control.display, Z && "text-[var(--pc-color-input-placeholder,var(--pc-color-foreground-muted))]"),
								title: to,
								children: ga && st ? st(ga.value, _a) : _a
							})]
						})] })
					}),
					ms && /* @__PURE__ */ Q("div", {
						"data-pc-ui": "",
						className: hs,
						children: ms
					})
				]
			}) })]
		}),
		!hi && Y && /* @__PURE__ */ Q(hp, {
			id: `${H}-dialog`,
			anchorRef: di,
			open: _r,
			onClose: co,
			dialog: !0,
			labelledBy: fa ? sr : void 0,
			ariaLabel: ha,
			children: /* @__PURE__ */ ho("div", {
				"data-pc-ui": "",
				className: "flex min-h-0 flex-col",
				children: [
					/* @__PURE__ */ Q(_p, {
						query: ti,
						onKeyDown: ns,
						placeholder: ce,
						ariaLabel: ug(sa, "Search options")
					}),
					/* @__PURE__ */ Q(im, {
						id: H,
						"aria-labelledby": fa ? sr : void 0,
						"aria-label": ha,
						className: $.dropdown.list,
						options: io,
						selected: (e) => e === ii,
						empty: ta ? ue : de,
						choiceWindow: ao
					}),
					nt && /* @__PURE__ */ Q("div", {
						"data-pc-ui": "",
						"data-slot": "select-popup-action",
						className: "shrink-0 border-t border-[var(--pc-color-border)] p-1",
						children: /* @__PURE__ */ Q(_i, {
							variant: "neutral",
							appearance: "ghost",
							size: "sm",
							fullWidth: !0,
							alignment: "start",
							label: nt.label,
							leadingIcon: nt.leadingIcon,
							disabled: nt.disabled,
							onClick: () => {
								co(), fi.current?.focus({ preventScroll: !0 }), nt.onSelect();
							}
						})
					})
				]
			})
		}),
		!hi && !Y && /* @__PURE__ */ Q(ig, {
			id: H,
			labelledBy: fa ? sr : void 0,
			ariaLabel: ha,
			anchorRef: di,
			open: _r,
			onClose: co,
			children: /* @__PURE__ */ Q("div", {
				"data-pc-ui": "",
				className: $.dropdown.content,
				children: sc
			})
		})
	] });
	return !Y && !hi ? /* @__PURE__ */ Q(ng, {
		value: ii,
		open: _r,
		modal: !1,
		disabled: as,
		onOpenChange: (e) => {
			e ? go() : co();
		},
		onValueChange: (e) => {
			let t = ir.find((t) => t.value === e);
			t && _o(t);
		},
		children: lc
	}) : /* @__PURE__ */ Q(cp, {
		modal: !1,
		open: _r,
		onOpenChange: (e) => {
			e ? go() : co();
		},
		value: ii,
		onValueChange: (e) => {
			let t = ir.find((t) => t.value === e);
			t && _o(t);
		},
		inputValue: ti,
		onInputValueChange: (e, t) => {
			t.reason === "input-change" && ni(e);
		},
		items: no,
		filteredItems: ro,
		virtualized: ao.enabled,
		onItemHighlighted: ao.onItemHighlighted,
		filter: null,
		autoHighlight: !0,
		disabled: hi || as,
		children: lc
	});
});
n_.displayName = "Select", ce(n_), pt(n_);
export { rm as _, og as a, dc as b, pp as c, hp as d, im as f, mp as g, dp as h, lg as i, fp as l, _p as m, cg as n, tm as o, cp as p, sg as r, em as s, n_ as t, lp as u, pc as v, fc as y };
