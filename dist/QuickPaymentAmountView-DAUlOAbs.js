/* CASHIER_CORE_CRYPTO_SELECT=0 */
import { Gt as e, Ht as t, Jt as n, Vt as r, Wt as i, Yt as a, in as o, nn as s, rn as c } from "./Select-CBMyQb8H.js";
import { o as l } from "./CircularProgress-CwBB5z3G.js";
import { Ai as u, ji as d } from "./icons-CUFfY5ub.js";
import { p as f } from "./PaymentAccordionView-BeMVco8i.js";
import * as p from "react";
import { useCallback as m, useEffect as h, useId as g, useImperativeHandle as ee, useLayoutEffect as _, useMemo as te, useReducer as ne, useRef as v, useState as re } from "react";
import { jsx as y, jsxs as b } from "react/jsx-runtime";
// ../cashier-ui/src/useAmountTypography.ts
var ie = .747, x = (e) => Number((e * ie).toFixed(3)), S = (e) => ({
	min: x(e.min),
	max: x(e.max)
}), C = x(.8), w = {
	base: S({
		min: 1.05,
		max: 3.25
	}),
	md: S({
		min: 1.24,
		max: 3.8
	}),
	xl: S({
		min: 1.42,
		max: 4.36
	})
}, T = {
	min: w.base.min,
	max: w.base.max
}, E = w.base.max, D = 1.2, O = {
	md: 448,
	xl: 560
}, ae = .01, oe = x(60), se = (e) => {
	let t = Math.max(0, e.min);
	return {
		min: t,
		max: Math.max(t, e.max)
	};
}, ce = (e) => {
	let t = e;
	for (; t;) {
		let e = window.getComputedStyle(t).getPropertyValue("container-type").trim();
		if (e && e !== "normal") return t;
		t = t.parentElement;
	}
	return null;
}, le = (e) => {
	if (!e) return 0;
	let t = ce(e);
	return t ? t.clientWidth : e.clientWidth;
}, k = (e) => {
	if (!e) return null;
	let t = ce(e);
	return t && t !== e ? t : e.parentElement;
}, A = (e) => {
	if (!e) return {
		bounds: T,
		growthFactor: C
	};
	let t = le(e) || e.clientWidth, n = w.base;
	return t >= O.xl ? n = w.xl : t >= O.md && (n = w.md), {
		bounds: se(n),
		growthFactor: Math.max(0, C)
	};
}, j = (e, t, n = C) => {
	let r = e.length || 1, i = t.min, a = t.max, o = Math.max(2.4, 3.15 - Math.max(0, r - 3) * .06), s = a / E, c = o * n * s, l = oe / Math.max(r, 1) * s;
	return Math.max(i, Math.min(c, l, a));
};
function ue(e, t, n) {
	let r = v(null), i = v(null), a = te(() => {
		let n = [e, t].filter(Boolean);
		return n.length === 0 ? "" : n.reduce((e, t) => t.length > e.length ? t : e);
	}, [e, t]) || "0", [o, s] = re(() => j(a, T)), [c, l] = re(E * D), u = v(o), d = v(c);
	return h(() => {
		u.current = o;
	}, [o]), h(() => {
		d.current = c;
	}, [c]), _(() => {
		let e = r.current, t = i.current;
		if (!e || !t) return;
		let o = k(e), c = () => {
			let { bounds: r, growthFactor: i } = A(e), o = r.max * D;
			Math.abs(d.current - o) >= ae && (d.current = o, l(o));
			let c = n.current ? window.getComputedStyle(n.current) : null, f = (parseFloat(c?.paddingLeft ?? "0") || 0) + (parseFloat(c?.paddingRight ?? "0") || 0), p = Math.max(e.clientWidth - f, 0), m = t.getBoundingClientRect().width;
			if (!p || !m) return;
			let h = j(a, r, i), g = p / m, ee = Math.min(h, g, r.max), _ = g < r.min ? ee : Math.max(r.min, ee);
			Math.abs(u.current - _) < ae || (u.current = _, s(_));
		};
		c();
		let f = () => {
			c();
		};
		window.addEventListener("resize", f);
		let p;
		return typeof ResizeObserver < "u" && o && (p = new ResizeObserver(c), p.observe(o), p.observe(t)), () => {
			window.removeEventListener("resize", f), p?.disconnect();
		};
	}, [n, a]), {
		containerRef: r,
		measurementRef: i,
		measurementText: a,
		fontSize: `${o.toFixed(2)}rem`,
		containerHeight: `${c.toFixed(2)}rem`
	};
}
// ../../node_modules/number-flow/dist/lite-BTIaQdTe.mjs
var M = (e, t, n) => {
	let r = document.createElement(e), [i, a] = Array.isArray(t) ? [void 0, t] : [t, n];
	return i && Object.assign(r, i), a?.forEach((e) => r.appendChild(e)), r;
}, de = (e, t) => t === "left" ? e.offsetLeft : ((e.offsetParent instanceof HTMLElement ? e.offsetParent : null)?.offsetWidth ?? 0) - e.offsetWidth - e.offsetLeft, fe = (e) => e.offsetWidth > 0 && e.offsetHeight > 0, pe = (e, t) => {
	!customElements.get(e) && customElements.define(e, t);
};
function me(e, t, { reverse: n = !1 } = {}) {
	let r = e.length;
	for (let i = n ? r - 1 : 0; n ? i >= 0 : i < r; n ? i-- : i++) t(e[i], i);
}
function he(e, t, n, r) {
	let i = t.formatToParts(e);
	n && i.unshift({
		type: "prefix",
		value: n
	}), r && i.push({
		type: "suffix",
		value: r
	});
	let a = [], o = [], s = [], c = [], l = {}, u = (e) => `${e}:${l[e] = (l[e] ?? -1) + 1}`, d = "", f = !1, p = !1;
	for (let e of i) {
		d += e.value;
		let t = e.type === "minusSign" || e.type === "plusSign" ? "sign" : e.type;
		t === "integer" ? (f = !0, o.push(...e.value.split("").map((e) => ({
			type: t,
			value: parseInt(e)
		})))) : t === "group" ? o.push({
			type: t,
			value: e.value
		}) : t === "decimal" ? (p = !0, s.push({
			type: t,
			value: e.value,
			key: u(t)
		})) : t === "fraction" ? s.push(...e.value.split("").map((e) => ({
			type: t,
			value: parseInt(e),
			key: u(t),
			pos: -1 - l[t]
		}))) : (f || p ? c : a).push({
			type: t,
			value: e.value,
			key: u(t)
		});
	}
	let m = [];
	for (let e = o.length - 1; e >= 0; e--) {
		let t = o[e];
		m.unshift(t.type === "integer" ? {
			...t,
			key: u(t.type),
			pos: l[t.type]
		} : {
			...t,
			key: u(t.type)
		});
	}
	return {
		pre: a,
		integer: m,
		fraction: s,
		post: c,
		valueAsString: d,
		value: typeof e == "string" ? parseFloat(e) : e
	};
}
String.raw;
var N = String.raw, P = (() => {
	try {
		document.createElement("div").animate({ opacity: 0 }, { easing: "linear(0, 1)" });
	} catch {
		return !1;
	}
	return !0;
})(), F = typeof CSS < "u" && CSS.supports && CSS.supports("line-height", "mod(1,1)"), ge = typeof matchMedia < "u" ? matchMedia("(prefers-reduced-motion: reduce)") : null, I = "--_number-flow-d-opacity", L = "--_number-flow-d-width", R = "--_number-flow-dx", z = "--_number-flow-d", B = (() => {
	try {
		return CSS.registerProperty({
			name: I,
			syntax: "<number>",
			inherits: !1,
			initialValue: "0"
		}), CSS.registerProperty({
			name: R,
			syntax: "<length>",
			inherits: !0,
			initialValue: "0px"
		}), CSS.registerProperty({
			name: L,
			syntax: "<number>",
			inherits: !1,
			initialValue: "0"
		}), CSS.registerProperty({
			name: z,
			syntax: "<number>",
			inherits: !0,
			initialValue: "0"
		}), !0;
	} catch {
		return !1;
	}
})(), V = "var(--number-flow-char-height, 1em)", H = "var(--number-flow-mask-height, 0.25em)", U = `calc(${H} / 2)`, W = "var(--number-flow-mask-width, 0.5em)", G = `calc(${W} / var(--scale-x))`, K = "#000 0, transparent 71%", _e = N`:host{display:inline-block;direction:ltr;white-space:nowrap;isolation:isolate;line-height:${V} !important}.number,.number__inner{display:inline-block;transform-origin:left top}:host([data-will-change]) :is(.number,.number__inner,.section,.digit,.digit__num,.symbol){will-change:transform}.number{--scale-x:calc(1 + var(${L}) / var(--width));transform:translateX(var(${R})) scaleX(var(--scale-x));margin:0 calc(-1 * ${W});position:relative;-webkit-mask-image:linear-gradient(to right,transparent 0,#000 ${G},#000 calc(100% - ${G}),transparent ),linear-gradient(to bottom,transparent 0,#000 ${H},#000 calc(100% - ${H}),transparent 100% ),radial-gradient(at bottom right,${K}),radial-gradient(at bottom left,${K}),radial-gradient(at top left,${K}),radial-gradient(at top right,${K});-webkit-mask-size:100% calc(100% - ${H} * 2),calc(100% - ${G} * 2) 100%,${G} ${H},${G} ${H},${G} ${H},${G} ${H};-webkit-mask-position:center,center,top left,top right,bottom right,bottom left;-webkit-mask-repeat:no-repeat}.number__inner{padding:${U} ${W};transform:scaleX(calc(1 / var(--scale-x))) translateX(calc(-1 * var(${R})))}:host > :not(.number){z-index:5}.section,.symbol{display:inline-block;position:relative;isolation:isolate}.section::after{content:'\200b';display:inline-block}.section--justify-left{transform-origin:center left}.section--justify-right{transform-origin:center right}.section > [inert],.symbol > [inert]{margin:0 !important;position:absolute !important;z-index:-1}.digit{display:inline-block;position:relative;--c:var(--current) + var(${z})}.digit__num,.number .section::after{padding:${U} 0}.digit__num{display:inline-block;--offset-raw:mod(var(--length) + var(--n) - mod(var(--c),var(--length)),var(--length));--offset:calc( var(--offset-raw) - var(--length) * round(down,var(--offset-raw) / (var(--length) / 2),1) );--y:clamp(-100%,var(--offset) * 100%,100%);transform:translateY(var(--y))}.digit__num[inert]{position:absolute;top:0;left:50%;transform:translateX(-50%) translateY(var(--y))}.digit:not(.is-spinning) .digit__num[inert]{display:none}.symbol__value{display:inline-block;mix-blend-mode:plus-lighter;white-space:pre}.section--justify-left .symbol > [inert]{left:0}.section--justify-right .symbol > [inert]{right:0}.animate-presence{opacity:calc(1 + var(${I}))}`, ve = HTMLElement;
N`:host{display:inline-block;direction:ltr;white-space:nowrap;line-height:${V} !important}span{display:inline-block}:host([data-will-change]) span{will-change:transform}.number,.digit{padding:${U} 0}.symbol{white-space:pre}`;
var ye = F && P && B, q, J = class extends ve {
	constructor() {
		super(), this.created = !1, this.batched = !1;
		let { animated: e, ...t } = this.constructor.defaultProps;
		this._animated = this.computedAnimated = e, Object.assign(this, t);
	}
	get animated() {
		return this._animated;
	}
	set animated(e) {
		var t;
		this.animated !== e && (this._animated = e, (t = this.shadowRoot) == null || t.getAnimations().forEach((e) => e.finish()));
	}
	set data(e) {
		var t;
		if (e == null) return;
		let { pre: n, integer: r, fraction: i, post: a, value: o } = e;
		if (this.created) {
			let s = this._data;
			this._data = e, this.computedTrend = typeof this.trend == "function" ? this.trend(s.value, o) : this.trend, this.computedAnimated = ye && this._animated && (!this.respectMotionPreference || !(ge != null && ge.matches)) && fe(this), (t = this.plugins) == null || t.forEach((t) => t.onUpdate?.call(t, e, s, this)), this.batched || this.willUpdate(), this._pre.update(n), this._num.update({
				integer: r,
				fraction: i
			}), this._post.update(a), this.batched || this.didUpdate();
		} else {
			this._data = e, this.attachShadow({ mode: "open" });
			try {
				this._internals ??= this.attachInternals(), this._internals.role = "img";
			} catch {}
			if (typeof CSSStyleSheet < "u" && this.shadowRoot.adoptedStyleSheets) q || (q = new CSSStyleSheet(), q.replaceSync(_e)), this.shadowRoot.adoptedStyleSheets = [q];
			else {
				let e = document.createElement("style");
				e.textContent = _e, this.shadowRoot.appendChild(e);
			}
			this._pre = new Se(this, n, {
				justify: "right",
				part: "left"
			}), this.shadowRoot.appendChild(this._pre.el), this._num = new be(this, r, i), this.shadowRoot.appendChild(this._num.el), this._post = new Se(this, a, {
				justify: "left",
				part: "right"
			}), this.shadowRoot.appendChild(this._post.el), this.created = !0;
		}
		try {
			this._internals.ariaLabel = e.valueAsString;
		} catch {}
	}
	willUpdate() {
		this._pre.willUpdate(), this._num.willUpdate(), this._post.willUpdate();
	}
	didUpdate() {
		if (!this.computedAnimated) return;
		this._abortAnimationsFinish ? this._abortAnimationsFinish.abort() : this.dispatchEvent(new Event("animationsstart")), this._pre.didUpdate(), this._num.didUpdate(), this._post.didUpdate();
		let e = new AbortController();
		Promise.all(this.shadowRoot.getAnimations().map((e) => e.finished)).then(() => {
			e.signal.aborted || (this.dispatchEvent(new Event("animationsfinish")), this._abortAnimationsFinish = void 0);
		}), this._abortAnimationsFinish = e;
	}
};
J.defaultProps = {
	transformTiming: {
		duration: 900,
		easing: "linear(0,.005,.019,.039,.066,.096,.129,.165,.202,.24,.278,.316,.354,.39,.426,.461,.494,.526,.557,.586,.614,.64,.665,.689,.711,.731,.751,.769,.786,.802,.817,.831,.844,.856,.867,.877,.887,.896,.904,.912,.919,.925,.931,.937,.942,.947,.951,.955,.959,.962,.965,.968,.971,.973,.976,.978,.98,.981,.983,.984,.986,.987,.988,.989,.99,.991,.992,.992,.993,.994,.994,.995,.995,.996,.996,.9963,.9967,.9969,.9972,.9975,.9977,.9979,.9981,.9982,.9984,.9985,.9987,.9988,.9989,1)"
	},
	spinTiming: void 0,
	opacityTiming: {
		duration: 450,
		easing: "ease-out"
	},
	animated: !0,
	trend: (e, t) => Math.sign(t - e),
	respectMotionPreference: !0,
	plugins: void 0,
	digits: void 0
};
var be = class {
	constructor(e, t, n, { className: r, ...i } = {}) {
		this.flow = e, this._integer = new Y(e, t, {
			justify: "right",
			part: "integer"
		}), this._fraction = new Y(e, n, {
			justify: "left",
			part: "fraction"
		}), this._inner = M("span", { className: "number__inner" }, [this._integer.el, this._fraction.el]), this.el = M("span", {
			...i,
			part: "number",
			className: `number ${r ?? ""}`
		}, [this._inner]);
	}
	willUpdate() {
		this._prevWidth = this.el.offsetWidth, this._prevLeft = this.el.getBoundingClientRect().left, this._integer.willUpdate(), this._fraction.willUpdate();
	}
	update({ integer: e, fraction: t }) {
		this._integer.update(e), this._fraction.update(t);
	}
	didUpdate() {
		let e = this.el.getBoundingClientRect();
		this._integer.didUpdate(), this._fraction.didUpdate();
		let t = this._prevLeft - e.left, n = this.el.offsetWidth, r = this._prevWidth - n;
		this.el.style.setProperty("--width", String(n)), this.el.animate({
			[R]: [`${t}px`, "0px"],
			[L]: [r, 0]
		}, {
			...this.flow.transformTiming,
			composite: "accumulate"
		});
	}
}, xe = class {
	constructor(e, t, { justify: n, className: r, ...i }, a) {
		this.flow = e, this.children = /* @__PURE__ */ new Map(), this.onCharRemove = (e) => () => {
			this.children.delete(e);
		}, this.justify = n;
		let o = t.map((e) => this.addChar(e).el);
		this.el = M("span", {
			...i,
			className: `section section--justify-${n} ${r ?? ""}`
		}, a ? a(o) : o);
	}
	addChar(e, { startDigitsAtZero: t = !1, ...n } = {}) {
		let r = e.type === "integer" || e.type === "fraction" ? new Te(this, e.type, t ? 0 : e.value, e.pos, {
			...n,
			onRemove: this.onCharRemove(e.key)
		}) : new Ee(this, e.type, e.value, {
			...n,
			onRemove: this.onCharRemove(e.key)
		});
		return this.children.set(e.key, r), r;
	}
	unpop(e) {
		e.el.removeAttribute("inert"), e.el.style.top = "", e.el.style[this.justify] = "";
	}
	pop(e) {
		e.forEach((e) => {
			e.el.style.top = `${e.el.offsetTop}px`, e.el.style[this.justify] = `${de(e.el, this.justify)}px`;
		}), e.forEach((e) => {
			e.el.setAttribute("inert", ""), e.present = !1;
		});
	}
	addNewAndUpdateExisting(e) {
		let t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map(), r = this.justify === "left", i = r ? "prepend" : "append";
		if (me(e, (e) => {
			let r;
			this.children.has(e.key) ? (r = this.children.get(e.key), n.set(e, r), this.unpop(r), r.present = !0) : (r = this.addChar(e, {
				startDigitsAtZero: !0,
				animateIn: !0
			}), t.set(e, r)), this.el[i](r.el);
		}, { reverse: r }), this.flow.computedAnimated) {
			let e = this.el.getBoundingClientRect();
			t.forEach((t) => {
				t.willUpdate(e);
			});
		}
		t.forEach((e, t) => {
			e.update(t.value);
		}), n.forEach((e, t) => {
			e.update(t.value);
		});
	}
	willUpdate() {
		let e = this.el.getBoundingClientRect();
		this._prevOffset = e[this.justify], this.children.forEach((t) => t.willUpdate(e));
	}
	didUpdate() {
		let e = this.el.getBoundingClientRect();
		this.children.forEach((t) => t.didUpdate(e));
		let t = e[this.justify], n = this._prevOffset - t;
		n && this.children.size && this.el.animate({ transform: [`translateX(${n}px)`, "none"] }, {
			...this.flow.transformTiming,
			composite: "accumulate"
		});
	}
}, Y = class extends xe {
	update(e) {
		let t = /* @__PURE__ */ new Map();
		this.children.forEach((n, r) => {
			e.find((e) => e.key === r) || t.set(r, n), this.unpop(n);
		}), this.addNewAndUpdateExisting(e), t.forEach((e) => {
			e instanceof Te && e.update(0);
		}), this.pop(t);
	}
}, Se = class extends xe {
	update(e) {
		let t = /* @__PURE__ */ new Map();
		this.children.forEach((n, r) => {
			e.find((e) => e.key === r) || t.set(r, n);
		}), this.pop(t), this.addNewAndUpdateExisting(e);
	}
}, Ce = class {
	constructor(e, t, { onRemove: n, animateIn: r = !1 } = {}) {
		this.flow = e, this.el = t, this._present = !0, this._remove = () => {
			var e;
			this.el.remove(), (e = this._onRemove) == null || e.call(this);
		}, this.el.classList.add("animate-presence"), this.flow.computedAnimated && r && this.el.animate({ [I]: [-.9999, 0] }, {
			...this.flow.opacityTiming,
			composite: "accumulate"
		}), this._onRemove = n;
	}
	get present() {
		return this._present;
	}
	set present(e) {
		if (this._present !== e) {
			if (this._present = e, e ? this.el.removeAttribute("inert") : this.el.setAttribute("inert", ""), !this.flow.computedAnimated) {
				e || this._remove();
				return;
			}
			this.el.style.setProperty("--_number-flow-d-opacity", e ? "0" : "-.999"), this.el.animate({ [I]: e ? [-.9999, 0] : [.999, 0] }, {
				...this.flow.opacityTiming,
				composite: "accumulate"
			}), e ? this.flow.removeEventListener("animationsfinish", this._remove) : this.flow.addEventListener("animationsfinish", this._remove, { once: !0 });
		}
	}
}, we = class extends Ce {
	constructor(e, t, n, r) {
		super(e.flow, n, r), this.section = e, this.value = t, this.el = n;
	}
}, Te = class extends we {
	constructor(e, t, n, r, i) {
		let a = (e.flow.digits?.[r]?.max ?? 9) + 1, o = Array.from({ length: a }).map((e, t) => {
			let r = M("span", { className: "digit__num" }, [document.createTextNode(String(t))]);
			return t !== n && r.setAttribute("inert", ""), r.style.setProperty("--n", String(t)), r;
		}), s = M("span", {
			part: `digit ${t}-digit`,
			className: "digit"
		}, o);
		s.style.setProperty("--current", String(n)), s.style.setProperty("--length", String(a)), super(e, n, s, i), this.pos = r, this._onAnimationsFinish = () => {
			this.el.classList.remove("is-spinning");
		}, this._numbers = o, this.length = a;
	}
	willUpdate(e) {
		let t = this.el.getBoundingClientRect();
		this._prevValue = this.value;
		let n = t[this.section.justify] - e[this.section.justify], r = t.width / 2;
		this._prevCenter = this.section.justify === "left" ? n + r : n - r;
	}
	update(e) {
		this.el.style.setProperty("--current", String(e)), this._numbers.forEach((t, n) => n === e ? t.removeAttribute("inert") : t.setAttribute("inert", "")), this.value = e;
	}
	didUpdate(e) {
		let t = this.el.getBoundingClientRect(), n = t[this.section.justify] - e[this.section.justify], r = t.width / 2, i = this.section.justify === "left" ? n + r : n - r, a = this._prevCenter - i;
		a && this.el.animate({ transform: [`translateX(${a}px)`, "none"] }, {
			...this.flow.transformTiming,
			composite: "accumulate"
		});
		let o = this.getDelta();
		o && (this.el.classList.add("is-spinning"), this.el.animate({ [z]: [-o, 0] }, {
			...this.flow.spinTiming ?? this.flow.transformTiming,
			composite: "accumulate"
		}), this.flow.addEventListener("animationsfinish", this._onAnimationsFinish, { once: !0 }));
	}
	getDelta() {
		if (this.flow.plugins) for (let e of this.flow.plugins) {
			let t = e.getDelta?.call(e, this.value, this._prevValue, this);
			if (t != null) return t;
		}
		let e = this.value - this._prevValue, t = this.flow.computedTrend || Math.sign(e);
		return t < 0 && this.value > this._prevValue ? this.value - this.length - this._prevValue : t > 0 && this.value < this._prevValue ? this.length - this._prevValue + this.value : e;
	}
}, Ee = class extends we {
	constructor(e, t, n, r) {
		let i = M("span", {
			className: "symbol__value",
			textContent: n
		});
		super(e, n, M("span", {
			part: `symbol ${t}`,
			className: "symbol"
		}, [i]), r), this.type = t, this._children = /* @__PURE__ */ new Map(), this._onChildRemove = (e) => () => {
			this._children.delete(e);
		}, this._children.set(n, new Ce(this.flow, i, { onRemove: this._onChildRemove(n) }));
	}
	willUpdate(e) {
		if (this.type === "decimal") return;
		let t = this.el.getBoundingClientRect();
		this._prevOffset = t[this.section.justify] - e[this.section.justify];
	}
	update(e) {
		if (this.value !== e) {
			let t = this._children.get(this.value);
			t && (t.present = !1);
			let n = this._children.get(e);
			if (n) n.present = !0;
			else {
				let t = M("span", {
					className: "symbol__value",
					textContent: e
				});
				this.el.appendChild(t), this._children.set(e, new Ce(this.flow, t, {
					animateIn: !0,
					onRemove: this._onChildRemove(e)
				}));
			}
		}
		this.value = e;
	}
	didUpdate(e) {
		if (this.type === "decimal") return;
		let t = this.el.getBoundingClientRect()[this.section.justify] - e[this.section.justify], n = this._prevOffset - t;
		n && this.el.animate({ transform: [`translateX(${n}px)`, "none"] }, {
			...this.flow.transformTiming,
			composite: "accumulate"
		});
	}
}, De = parseInt(p.version.match(/^(\d+)\./)?.[1]) >= 19, Oe = ["data", "digits"], X = class extends J {
	attributeChangedCallback(e, t, n) {
		this[e] = JSON.parse(n);
	}
};
X.observedAttributes = De ? [] : Oe, pe("number-flow-react", X);
var ke = {}, Ae = De ? (e) => e : JSON.stringify;
function je(e) {
	let { transformTiming: t, spinTiming: n, opacityTiming: r, animated: i, respectMotionPreference: a, trend: o, plugins: s, ...c } = e;
	return [{
		transformTiming: t,
		spinTiming: n,
		opacityTiming: r,
		animated: i,
		respectMotionPreference: a,
		trend: o,
		plugins: s
	}, c];
}
var Z = class extends p.Component {
	updateProperties(e) {
		if (!this.el) return;
		this.el.batched = !this.props.isolate;
		let [t] = je(this.props);
		Object.entries(t).forEach(([e, t]) => {
			this.el[e] = t ?? X.defaultProps[e];
		}), e?.onAnimationsStart && this.el.removeEventListener("animationsstart", e.onAnimationsStart), this.props.onAnimationsStart && this.el.addEventListener("animationsstart", this.props.onAnimationsStart), e?.onAnimationsFinish && this.el.removeEventListener("animationsfinish", e.onAnimationsFinish), this.props.onAnimationsFinish && this.el.addEventListener("animationsfinish", this.props.onAnimationsFinish);
	}
	componentDidMount() {
		this.updateProperties(), De && this.el && (this.el.digits = this.props.digits, this.el.data = this.props.data);
	}
	getSnapshotBeforeUpdate(e) {
		if (this.updateProperties(e), e.data !== this.props.data) {
			if (this.props.group) return this.props.group.willUpdate(), () => this.props.group?.didUpdate();
			if (!this.props.isolate) return this.el?.willUpdate(), () => this.el?.didUpdate();
		}
		return null;
	}
	componentDidUpdate(e, t, n) {
		n?.();
	}
	handleRef(e) {
		this.props.innerRef && (this.props.innerRef.current = e), this.el = e;
	}
	render() {
		let [e, { innerRef: t, className: n, data: r, willChange: i, isolate: a, group: o, digits: s, onAnimationsStart: c, onAnimationsFinish: l, ...u }] = je(this.props);
		return /*#__PURE__*/ p.createElement("number-flow-react", {
			ref: this.handleRef,
			"data-will-change": i ? "" : void 0,
			class: n,
			...u,
			dangerouslySetInnerHTML: { __html: "" },
			suppressHydrationWarning: !0,
			digits: Ae(s),
			data: Ae(r)
		});
	}
	constructor(e) {
		super(e), this.handleRef = this.handleRef.bind(this);
	}
}, Me = /*#__PURE__*/ p.forwardRef(function({ value: e, locales: t, format: n, prefix: r, suffix: i, ...a }, o) {
	p.useImperativeHandle(o, () => s.current, []);
	let s = p.useRef(), c = p.useContext(Ne);
	c?.useRegister(s);
	let l = p.useMemo(() => t ? JSON.stringify(t) : "", [t]), u = p.useMemo(() => n ? JSON.stringify(n) : "", [n]), d = p.useMemo(() => he(e, ke[`${l}:${u}`] ??= new Intl.NumberFormat(t, n), r, i), [
		e,
		l,
		u,
		r,
		i
	]);
	return /*#__PURE__*/ p.createElement(Z, {
		...a,
		group: c,
		data: d,
		innerRef: s
	});
}), Ne = /*#__PURE__*/ p.createContext(void 0), Pe = (e) => e.length > 0 ? e : "";
function Fe(e) {
	return typeof e == "object" && !!e;
}
var Ie = "text-[length:var(--pc-font-input-meta-size,0.75rem)] leading-[var(--pc-font-input-meta-line-height,1rem)] [font-weight:var(--pc-font-input-meta-weight,400)] [letter-spacing:var(--pc-font-input-meta-letter-spacing,inherit)] [font-style:var(--pc-font-input-meta-style,inherit)] [text-transform:var(--pc-font-input-meta-text-transform,inherit)] @md:text-[length:var(--pc-font-input-meta-size,0.875rem)] @md:leading-[var(--pc-font-input-meta-line-height,1.25rem)]", Le = "min(6ch, 100%)", Q = "cubic-bezier(0.2, 0.8, 0.2, 1)", Re = "0em", ze = {
	transformTiming: {
		duration: 450,
		easing: Q
	},
	spinTiming: {
		duration: 480,
		easing: Q
	},
	opacityTiming: {
		duration: 300,
		easing: Q
	}
}, Be = (e) => ({
	renderedValue: e,
	pendingValue: null
}), Ve = (e, t) => e.renderedValue === t.renderedValue && e.pendingValue === t.pendingValue, He = (e, t) => {
	let { numericValue: n, defer: r, preserveRendered: i } = t, a = e;
	return a = i ? {
		renderedValue: e.renderedValue,
		pendingValue: null
	} : n === null ? {
		renderedValue: null,
		pendingValue: null
	} : r ? {
		renderedValue: e.renderedValue,
		pendingValue: n
	} : {
		renderedValue: n,
		pendingValue: null
	}, Ve(e, a) ? e : a;
};
function Ue({ value: l, onChange: p, helper: _, onSubmit: ie, canSubmit: x = !1, inputRef: S, formattedValue: C, formattedContent: w = C, numericValue: T, numberFlowConfig: E, formattedMinLimit: D, formattedMaxLimit: O, amountLabel: ae, minLimitLabel: oe, maxLimitLabel: se, isOutOfRange: ce, onEdit: le, attributes: k = f, clearOnFocus: A = !1, errorMessage: j, errorDescriptionId: M, invalid: de = !1, reserveErrorSpace: fe = !1, showMeta: pe = !0, reserveEmptyLimitMetaSpace: me = !0, align: he = "center", animateValueChange: N = !1, disabled: P = !1, readOnly: F = !1, inputTabIndex: ge, onFocusChange: I }) {
	let L = g(), [R, z] = re(!1), B = v(null), V = v(!1), H = v(!1), U = v(l), W = Fe(S) ? S : null, G = m((e) => {
		B.current = e, S && typeof S == "function" && S(e);
	}, [S]);
	ee(W, () => B.current), h(() => {
		V.current && l.length !== 0 && (H.current = !0);
	}, [l]);
	let K = m(() => {
		A && l.length !== 0 && (V.current || (U.current = l, V.current = !0, H.current = !1, p("")));
	}, [
		A,
		p,
		l
	]), _e = m(() => {
		P || (z(!0), I?.(!0), K());
	}, [
		P,
		I,
		K
	]), ve = m(() => {
		if (z(!1), I?.(!1), !A || !V.current) return;
		let e = !H.current && l.length === 0;
		V.current = !1, H.current = !1, e && p(U.current);
	}, [
		A,
		p,
		I,
		l.length
	]), ye = m(() => {
		P || K();
	}, [P, K]), q = m((e) => {
		P || (V.current && (H.current = !0), le(e.target.value));
	}, [P, le]), J = te(() => Pe(l), [l]), be = !!(D || O), xe = typeof window < "u" && window.customElements !== void 0 && !!window.customElements.get("number-flow-react"), [Y, Se] = ne(He, T, Be);
	h(() => {
		Se({
			type: "sync",
			numericValue: T,
			defer: N && R && T !== null,
			preserveRendered: T === null && V.current && !H.current
		});
	}, [
		N,
		R,
		T
	]);
	let { containerRef: Ce, measurementRef: we, measurementText: Te, fontSize: Ee, containerHeight: De } = ue(J, C, B), Oe = m((e) => {
		e.key === "Enter" && (e.preventDefault(), P || x && ie?.());
	}, [
		x,
		P,
		ie
	]), X = !!E && Y.renderedValue !== null && xe, ke = X ? Y.renderedValue : void 0, Ae = !!w || X, je = !!w && (!R || F), Z = k("amount-input").id ?? L, Ne = `${Z}-help`, Q = `${Z}-error`, Ve = !!j || fe, Ue = pe && (!!_ || Ve), $ = de || !!j, We = $ ? "danger" : "neutral", Ge = ce && $ ? "danger" : void 0, Ke = $ ? i : e, qe = $ ? a : o, Je = $ ? n : s, Ye = $ ? "text-[var(--pc-color-input-disabled-foreground,var(--pc-color-input-invalid-foreground,var(--pc-color-input-error-foreground,var(--pc-resolved-theme-foreground))))]" : "text-[var(--pc-color-input-disabled-foreground,var(--pc-color-input-foreground,var(--pc-color-input-text,currentColor)))]", Xe = k("amount-section"), Ze = k("amount-content"), Qe = k("amount-input");
	return /* @__PURE__ */ y("div", {
		"data-pc-ui": "",
		id: k("amount-section").id,
		...Xe,
		className: [Xe.className, "flex min-w-0 w-full flex-col items-center gap-6"].join(" "),
		children: /* @__PURE__ */ b("div", {
			"data-pc-ui": "",
			...Ze,
			className: [Ze.className, "min-w-0 w-full"].join(" "),
			children: [
				/* @__PURE__ */ y("label", {
					"data-pc-ui": "",
					className: "sr-only",
					htmlFor: Z,
					children: ae
				}),
				/* @__PURE__ */ y("div", {
					"data-pc-ui": "",
					"data-slot": "amount-input-control",
					"data-theme": We,
					"data-disabled": P || void 0,
					"data-readonly": F || void 0,
					className: d("pc-ui__field", c, Ke, !P && !F && "cursor-text"),
					onMouseDown: (e) => {
						if (P || F || e.button !== 0) return;
						let t = B.current;
						t && e.target !== t && (e.preventDefault(), t.focus());
					},
					children: /* @__PURE__ */ y("div", {
						"data-pc-ui": "",
						className: "flex min-w-0 w-full items-center justify-center",
						children: /* @__PURE__ */ y("div", {
							"data-pc-ui": "",
							className: "flex min-w-0 w-full items-center justify-center",
							children: /* @__PURE__ */ b("div", {
								"data-pc-ui": "",
								className: u("relative flex min-w-0 w-full items-center justify-center min-h-[var(--pc-internal-amount-min-height,var(--pc-resolved-amount-min-height))]"),
								ref: Ce,
								style: {
									"--pc-resolved-amount-font-size": Ee,
									"--pc-resolved-amount-min-height": De
								},
								children: [
									/* @__PURE__ */ y("span", {
										"data-pc-ui": "",
										"aria-hidden": !0,
										ref: we,
										className: "\n                  pointer-events-none\n                  absolute\n                  top-0\n                  left-0\n                  select-none\n                  whitespace-pre\n                  leading-[var(--pc-font-amount-line-height,1.2)] [font-family:var(--pc-font-amount-family,inherit)]\n                  [font-weight:var(--pc-font-amount-weight,500)]\n                  [letter-spacing:var(--pc-font-amount-letter-spacing,-0.025em)]\n                ",
										style: {
											visibility: "hidden",
											fontSize: "1rem"
										},
										children: Te
									}),
									/* @__PURE__ */ y("input", {
										"data-pc-ui": "",
										id: Z,
										...Qe,
										type: "text",
										autoComplete: "off",
										autoCorrect: "off",
										autoCapitalize: "off",
										spellCheck: !1,
										inputMode: "decimal",
										pattern: "[0-9]*[.]?[0-9]*",
										placeholder: "0",
										value: J,
										disabled: P,
										readOnly: F,
										tabIndex: ge,
										"aria-invalid": $,
										"aria-describedby": [Ue && _ ? Ne : "", M ?? (Ue && j ? Q : "")].filter(Boolean).join(" ") || void 0,
										ref: G,
										onChange: q,
										onKeyDown: Oe,
										onFocus: _e,
										onBlur: ve,
										onClick: ye,
										className: d(Qe.className, "[background:var(--pc-color-transparent,transparent)]", r, "h-auto min-h-[var(--pc-internal-amount-min-height,var(--pc-resolved-amount-min-height))] px-[var(--pc-space-amount-padding-x,0px)] py-[var(--pc-space-amount-padding-y,0px)]", "text-[length:var(--pc-font-amount-size,var(--pc-internal-amount-font-size,var(--pc-resolved-amount-font-size)))] leading-[var(--pc-font-amount-line-height,1.2)] [font-family:var(--pc-font-amount-family,inherit)] [font-weight:var(--pc-font-amount-weight,500)] [letter-spacing:var(--pc-font-amount-letter-spacing,-0.025em)]", "outline-none", qe, !$ && t, Je, "text-center"),
										style: {
											width: "100%",
											maxWidth: "100%",
											minWidth: Le,
											color: je ? "var(--pc-color-transparent, transparent)" : void 0,
											transform: `translateY(${Re})`
										}
									}),
									Ae && /* @__PURE__ */ y("div", {
										"data-pc-ui": "",
										"aria-hidden": "true",
										"data-slot": "amount-formatted-value",
										className: d("pointer-events-none", "absolute inset-0", "flex items-center", "text-[length:var(--pc-font-amount-size,var(--pc-internal-amount-font-size,var(--pc-resolved-amount-font-size)))] leading-[var(--pc-font-amount-line-height,1.2)] [font-family:var(--pc-font-amount-family,inherit)] [font-weight:var(--pc-font-amount-weight,500)] [letter-spacing:var(--pc-font-amount-letter-spacing,-0.025em)]", "transition-opacity duration-150 ease-out", P ? Ye : qe, F && !P && "text-[var(--pc-color-input-readonly-foreground,var(--pc-color-foreground-muted))]", "whitespace-nowrap", je ? "opacity-100" : "opacity-0", "justify-center text-center"),
										style: {
											width: "100%",
											maxWidth: "100%",
											minWidth: Le,
											transform: `translateY(${Re})`
										},
										children: X ? /* @__PURE__ */ y(Me, {
											value: ke,
											locales: E?.locales,
											format: E?.format,
											suffix: E?.suffix,
											animated: N,
											transformTiming: ze.transformTiming,
											spinTiming: ze.spinTiming,
											opacityTiming: ze.opacityTiming,
											respectMotionPreference: !0
										}) : w
									})
								]
							})
						})
					})
				}),
				be && /* @__PURE__ */ b("div", {
					"data-pc-ui": "",
					"data-slot": "amount-limit-meta",
					className: [
						"min-w-0 w-full grid-cols-2 gap-[var(--pc-resolved-space-inline-gap,1rem)]",
						"pbs-[var(--pc-resolved-space-stack-gap-compact,0.5rem)]",
						"text-[var(--pc-color-input-meta-foreground,var(--pc-color-foreground-muted))]",
						"grid cursor-default",
						Ie
					].join(" "),
					children: [/* @__PURE__ */ y("div", {
						"data-pc-ui": "",
						"data-theme": Ge,
						className: u("min-w-0 text-left", Ge && "text-[var(--pc-resolved-theme-foreground)]"),
						children: D ? /* @__PURE__ */ b("span", {
							"data-pc-ui": "",
							className: "inline-flex min-w-0 items-center gap-1 truncate",
							children: [oe && /* @__PURE__ */ b("span", {
								"data-pc-ui": "",
								children: [oe, ":"]
							}), /* @__PURE__ */ y("span", {
								"data-pc-ui": "",
								className: "truncate",
								children: D
							})]
						}) : null
					}), /* @__PURE__ */ y("div", {
						"data-pc-ui": "",
						"data-theme": Ge,
						className: u("min-w-0 text-right", Ge && "text-[var(--pc-resolved-theme-foreground)]"),
						children: O ? /* @__PURE__ */ b("span", {
							"data-pc-ui": "",
							className: "inline-flex min-w-0 items-center justify-end gap-1 truncate",
							children: [se && /* @__PURE__ */ b("span", {
								"data-pc-ui": "",
								children: [se, ":"]
							}), /* @__PURE__ */ y("span", {
								"data-pc-ui": "",
								className: "truncate",
								children: O
							})]
						}) : null
					})]
				}),
				Ue && /* @__PURE__ */ b("div", {
					"data-pc-ui": "",
					className: "flex flex-col items-center gap-2 text-center text-sm",
					children: [_ && /* @__PURE__ */ y("div", {
						"data-pc-ui": "",
						id: Ne,
						className: "text-[var(--pc-color-foreground-muted)]",
						children: _
					}), Ve && /* @__PURE__ */ y("div", {
						"data-pc-ui": "",
						"data-theme": "danger",
						id: Q,
						className: "min-h-5 text-[var(--pc-resolved-theme-foreground)] break-words",
						"aria-live": "polite",
						"aria-atomic": "true",
						children: j ?? ""
					})]
				})
			]
		})
	});
}
// ../cashier-ui/src/QuickPaymentAmountView.tsx
function $({ header: e, amount: t, renderSuggestions: n, layout: r = "prompt", hasLimitMeta: i = !1, attachedSummary: a = !1, locked: o = !1, theme: s = "neutral", titleStyle: c, inputStyle: d, rootAttributes: f }) {
	let p = !n, m = r === "legacy", h = !m && !i, g = n?.(u(m ? "order-2" : "order-3", h && "mbs-[var(--pc-internal-amount-panel-gap)]"));
	return /* @__PURE__ */ b("div", {
		...f,
		"data-pc-ui": "",
		"data-slot": "quick-payment-amount-surface",
		"data-theme": "neutral",
		"data-invalid": s === "danger" || void 0,
		"data-locked": o || void 0,
		className: u(f?.className, "pc-geometry flex min-w-0 w-full flex-col", i ? "gap-[var(--pc-internal-amount-detail-gap)]" : "gap-[var(--pc-internal-amount-panel-gap)]", l[r], "py-[var(--pc-space-panel-padding,var(--pc-internal-amount-panel-gap))]", "[--pc-internal-amount-panel-gap:var(--pc-space-panel-gap,var(--pc-resolved-space-stack-gap-spacious,1.5rem))]", "[--pc-internal-amount-detail-gap:var(--pc-space-panel-gap,var(--pc-resolved-space-stack-gap,1rem))]", "[--pc-internal-suggested-amount-gap:var(--pc-resolved-space-inline-gap-spacious,1rem)]", "bg-[var(--pc-color-panel-background,var(--pc-color-card,var(--pc-resolved-theme-surface)))] text-[var(--pc-color-panel-foreground,var(--pc-color-card-foreground,var(--pc-resolved-theme-foreground)))]", "border-[var(--pc-color-panel-border,var(--pc-color-border))]", a ? "rounded-t-[var(--pc-radius-panel,var(--pc-radius-xl))] rounded-b-none border-x border-t" : "rounded-[var(--pc-radius-panel,var(--pc-radius-xl))] border", i && "min-h-[33.5cqw] [@container_(min-width:520px)]:min-h-[31.5cqw]", !i && (p || m) && "min-h-[27cqw]"),
		children: [/* @__PURE__ */ b("div", {
			"data-pc-ui": "",
			"data-slot": "quick-payment-amount-layout",
			className: u("min-w-0 w-full flex-1 text-center", p ? "mx-auto grid grid-rows-[minmax(0,1fr)_auto_auto_minmax(0,1fr)]" : "flex flex-col justify-center", !p && (m ? "items-center [@container_(max-width:500px)]:[&&]:items-stretch" : "mx-auto")),
			children: [
				/* @__PURE__ */ y("div", {
					"data-pc-ui": "",
					"data-slot": "quick-payment-amount-title-row",
					"data-theme": s,
					style: c,
					className: u("pc-enter-drift-item min-w-0 w-full", !p && !i && "self-center", p && "row-start-2 self-end", p && "pbe-[var(--pc-internal-amount-panel-gap)]"),
					children: e
				}),
				/* @__PURE__ */ y("div", {
					"data-pc-ui": "",
					"data-slot": "quick-payment-amount-input-row",
					style: m ? void 0 : d,
					className: u("min-w-0 w-full", !p && "mbs-[var(--pc-internal-amount-panel-gap)]", p && "row-start-3 self-start", m && !p && "flex-1", !m && "pc-enter-lift-item"),
					children: m ? /* @__PURE__ */ y("div", {
						"data-pc-ui": "",
						className: "w-full pc-enter-lift-item",
						style: d,
						children: t
					}) : t
				}),
				h && g
			]
		}), !h && g]
	});
}
export { Ue as n, $ as t };
