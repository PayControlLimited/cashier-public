/* CASHIER_CORE_CRYPTO_SELECT=0 */
import { n as e } from "./rolldown-runtime-BiPK9o59.js";
import t, { createContext as n, useCallback as r, useContext as i, useEffect as a, useLayoutEffect as o, useMemo as s, useRef as c, useState as l } from "react";
import { Ai as u, R as d, i as f, ki as p, kr as m } from "./useCopyToClipboard-DPzertaA.js";
import { t as h } from "./Input-CggXt1nW.js";
import { jsx as g, jsxs as _ } from "react/jsx-runtime";
import { D as v, _ as y, b, nt as x, v as S, y as C } from "./scrollable-DjWVZ4ir.js";
import { t as w } from "./ChevronLeftIcon-D4k7UNAB.js";
import { t as T } from "./ChevronRightIcon-DIH-A3Ky.js";
import { t as E } from "./Select-TolCNDqJ.js";
// ../ui-foundation/src/lib/datePickerValues.ts
var D = "[0-9]{4}-[0-9]{2}-[0-9]{2}", O = "(?:[01][0-9]|2[0-3]):[0-5][0-9]", k = RegExp(`^${D}$`, "u"), A = RegExp(`^${O}$`, "u"), ee = (e) => A.test(e);
function te(e, t) {
	if (t === "UTC") return e.toISOString().slice(0, 16);
	let n = e.getTimezoneOffset() * 6e4;
	return new Date(e.getTime() - n).toISOString().slice(0, 16);
}
function j(e) {
	if (!k.test(e) || e.startsWith("0000")) return;
	let t = /* @__PURE__ */ new Date(`${e}T00:00:00Z`);
	if (Number.isFinite(t.getTime())) return t.toISOString().slice(0, 10) === e ? t : void 0;
}
var ne = (e) => [
	String(e.getFullYear()).padStart(4, "0"),
	String(e.getMonth() + 1).padStart(2, "0"),
	String(e.getDate()).padStart(2, "0")
].join("-"), re = (e) => /* @__PURE__ */ new Date(`${M(e).slice(0, 10)}T00:00:00Z`);
function M(e) {
	return te(/* @__PURE__ */ new Date(), e);
}
function N(e, t) {
	let n = /* @__PURE__ */ new Date(0);
	return n.setUTCFullYear(e, t, 1), n;
}
// ../ui-foundation/src/lib/DatePickerFields.tsx
function P({ label: e, value: t, onChange: n, onEnter: r, invalid: i }) {
	return /* @__PURE__ */ g(h, {
		label: e,
		value: t,
		density: "compact",
		reserveMessageSpace: !1,
		placeholder: "YYYY-MM-DD",
		pattern: D,
		maxLength: 10,
		autoComplete: "off",
		"aria-invalid": i || void 0,
		onChange: (e) => {
			n(e.currentTarget.value);
		},
		onKeyDown: (e) => {
			e.key === "Enter" && (e.preventDefault(), r());
		}
	});
}
// ../ui-foundation/src/lib/TimeField.tsx
function F({ label: e, value: t, onChange: n, onEnter: r, invalid: i, required: a, density: o = "compact" }) {
	return /* @__PURE__ */ g(h, {
		label: e,
		value: t,
		type: "text",
		density: o,
		reserveMessageSpace: !1,
		placeholder: "HH:MM",
		pattern: O,
		maxLength: 5,
		autoComplete: "off",
		required: a,
		"aria-invalid": i || void 0,
		onChange: (e) => {
			n(e.currentTarget.value);
		},
		onKeyDown: (e) => {
			e.key === "Enter" && r && (e.preventDefault(), r());
		}
	});
}
// ../ui-foundation/src/lib/DatePickerPopup.tsx
function I({ anchor: e, open: t, onClose: n, label: r, kind: i, children: a, keepInputFocus: s, finalFocus: u }) {
	let f = d(), h = m(), _ = f ?? h ?? e.current?.ownerDocument.body, b = c(null), [x, w] = l();
	return v({
		open: t,
		onClose: n,
		anchorRef: e,
		popup: b,
		container: f ?? h
	}), o(() => {
		if (!t) return;
		let n = e.current?.closest("[data-swipe-axis]"), r = () => {
			let e = n?.matches("[role=dialog], [role=alertdialog]") ? n.getBoundingClientRect().width : 0;
			w(e > 0 ? Math.max(0, e - 24) : void 0);
		};
		if (r(), !n) return;
		let i = new MutationObserver(r);
		i.observe(n, {
			attributes: !0,
			attributeFilter: ["role"]
		});
		let a = typeof ResizeObserver > "u" ? void 0 : new ResizeObserver(r);
		return a?.observe(n), () => {
			a?.disconnect(), i.disconnect();
		};
	}, [e, t]), /* @__PURE__ */ g(C, {
		container: _,
		children: /* @__PURE__ */ g(S, {
			anchor: e,
			align: "start",
			sideOffset: 8,
			sticky: !0,
			collisionPadding: 12,
			collisionAvoidance: {
				side: "flip",
				align: "shift"
			},
			collisionBoundary: f ?? "clipping-ancestors",
			positionMethod: f ? "absolute" : "fixed",
			className: "z-[2200]",
			children: /* @__PURE__ */ g(y, {
				ref: b,
				"aria-label": r,
				"data-slot": "popover-content",
				"data-pc-ui": "",
				"data-date-picker": i,
				initialFocus: !s && void 0,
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
				style: x === void 0 ? void 0 : { maxWidth: `min(${String(x)}px, var(--available-width))` },
				className: p("@container/date-picker pc-popup-motion max-h-[var(--available-height)] max-w-[var(--available-width)] overflow-auto rounded-[var(--pc-radius-popover,var(--pc-radius-xl))] bg-popover text-popover-foreground shadow-md ring-1 ring-border outline-none", i === "single" && "w-68", i === "range" && "w-[31rem]", i === "range-with-presets" && "w-[42rem]"),
				children: a
			})
		})
	});
}
// ../../node_modules/@date-fns/tz/tzName/index.js
function ie(e, t, n = "long") {
	return new Intl.DateTimeFormat("en-US", {
		hour: "numeric",
		timeZone: e,
		timeZoneName: n
	}).format(t).split(/\s/g).slice(2).join(" ");
}
// ../../node_modules/@date-fns/tz/tzOffset/index.js
var ae = {}, L = {};
function R(e, t) {
	try {
		let n = (ae[e] ||= new Intl.DateTimeFormat("en-US", {
			timeZone: e,
			timeZoneName: "longOffset"
		}).format)(t).split("GMT")[1];
		return n in L ? L[n] : se(n, n.split(":"));
	} catch {
		if (e in L) return L[e];
		let t = e?.match(oe);
		return t ? se(e, t.slice(1)) : NaN;
	}
}
var oe = /([+-]\d\d):?(\d\d)?/;
function se(e, t) {
	let n = +(t[0] || 0), r = +(t[1] || 0), i = (t[2] || 0) / 60;
	return L[e] = n * 60 + r > 0 ? n * 60 + r + i : n * 60 - r - i;
}
// ../../node_modules/@date-fns/tz/date/mini.js
var ce = class e extends Date {
	constructor(...e) {
		super(), e.length > 1 && typeof e[e.length - 1] == "string" && (this.timeZone = e.pop()), this.internal = /* @__PURE__ */ new Date(), isNaN(R(this.timeZone, this)) ? this.setTime(NaN) : e.length ? typeof e[0] == "number" && (e.length === 1 || e.length === 2 && typeof e[1] != "number") ? this.setTime(e[0]) : typeof e[0] == "string" ? this.setTime(+new Date(e[0])) : e[0] instanceof Date ? this.setTime(+e[0]) : (this.setTime(+new Date(...e)), de(this, NaN), z(this)) : this.setTime(Date.now());
	}
	static tz(t, ...n) {
		return n.length ? new e(...n, t) : new e(Date.now(), t);
	}
	withTimeZone(t) {
		return new e(+this, t);
	}
	getTimezoneOffset() {
		let e = -R(this.timeZone, this);
		return e > 0 ? Math.floor(e) : Math.ceil(e);
	}
	setTime(e) {
		return Date.prototype.setTime.apply(this, arguments), z(this), +this;
	}
	[Symbol.for("constructDateFrom")](t) {
		return new e(+new Date(t), this.timeZone);
	}
}, le = /^(get|set)(?!UTC)/;
Object.getOwnPropertyNames(Date.prototype).forEach((e) => {
	if (!le.test(e)) return;
	let t = e.replace(le, "$1UTC");
	ce.prototype[t] && (e.startsWith("get") ? ce.prototype[e] = function() {
		return this.internal[t]();
	} : (ce.prototype[e] = function() {
		return Date.prototype[t].apply(this.internal, arguments), ue(this), +this;
	}, ce.prototype[t] = function() {
		return Date.prototype[t].apply(this, arguments), z(this), +this;
	}));
});
function z(e) {
	e.internal.setTime(+e), e.internal.setUTCSeconds(e.internal.getUTCSeconds() - Math.round(-R(e.timeZone, e) * 60));
}
function ue(e) {
	Date.prototype.setFullYear.call(e, e.internal.getUTCFullYear(), e.internal.getUTCMonth(), e.internal.getUTCDate()), Date.prototype.setHours.call(e, e.internal.getUTCHours(), e.internal.getUTCMinutes(), e.internal.getUTCSeconds(), e.internal.getUTCMilliseconds()), de(e);
}
function de(e) {
	let t = R(e.timeZone, e), n = t > 0 ? Math.floor(t) : Math.ceil(t), r = /* @__PURE__ */ new Date(+e);
	r.setUTCHours(r.getUTCHours() - 1);
	let i = -(/* @__PURE__ */ new Date(+e)).getTimezoneOffset(), a = i - -(/* @__PURE__ */ new Date(+r)).getTimezoneOffset(), o = Date.prototype.getHours.apply(e) !== e.internal.getUTCHours();
	a && o && e.internal.setUTCMinutes(e.internal.getUTCMinutes() + a);
	let s = i - n;
	s && Date.prototype.setUTCMinutes.call(e, Date.prototype.getUTCMinutes.call(e) + s);
	let c = /* @__PURE__ */ new Date(+e);
	c.setUTCSeconds(0);
	let l = i > 0 ? c.getSeconds() : (c.getSeconds() - 60) % 60, u = Math.round(-(R(e.timeZone, e) * 60)) % 60;
	(u || l) && (e.internal.setUTCSeconds(e.internal.getUTCSeconds() + u), Date.prototype.setUTCSeconds.call(e, Date.prototype.getUTCSeconds.call(e) + u + l));
	let d = R(e.timeZone, e), f = d > 0 ? Math.floor(d) : Math.ceil(d), p = -(/* @__PURE__ */ new Date(+e)).getTimezoneOffset() - f, m = f !== n, h = p - s;
	if (m && h) {
		Date.prototype.setUTCMinutes.call(e, Date.prototype.getUTCMinutes.call(e) + h);
		let t = R(e.timeZone, e), n = f - (t > 0 ? Math.floor(t) : Math.ceil(t));
		n && (e.internal.setUTCMinutes(e.internal.getUTCMinutes() + n), Date.prototype.setUTCMinutes.call(e, Date.prototype.getUTCMinutes.call(e) + n));
	}
}
// ../../node_modules/@date-fns/tz/date/index.js
var B = class e extends ce {
	static tz(t, ...n) {
		return n.length ? new e(...n, t) : new e(Date.now(), t);
	}
	toISOString() {
		let [e, t, n] = this.tzComponents(), r = `${e}${t}:${n}`;
		return this.internal.toISOString().slice(0, -1) + r;
	}
	toString() {
		return `${this.toDateString()} ${this.toTimeString()}`;
	}
	toDateString() {
		let [e, t, n, r] = this.internal.toUTCString().split(" ");
		return `${e?.slice(0, -1)} ${n} ${t} ${r}`;
	}
	toTimeString() {
		let e = this.internal.toUTCString().split(" ")[4], [t, n, r] = this.tzComponents();
		return `${e} GMT${t}${n}${r} (${ie(this.timeZone, this)})`;
	}
	toLocaleString(e, t) {
		return Date.prototype.toLocaleString.call(this, e, {
			...t,
			timeZone: t?.timeZone || this.timeZone
		});
	}
	toLocaleDateString(e, t) {
		return Date.prototype.toLocaleDateString.call(this, e, {
			...t,
			timeZone: t?.timeZone || this.timeZone
		});
	}
	toLocaleTimeString(e, t) {
		return Date.prototype.toLocaleTimeString.call(this, e, {
			...t,
			timeZone: t?.timeZone || this.timeZone
		});
	}
	tzComponents() {
		let e = this.getTimezoneOffset();
		return [
			e > 0 ? "-" : "+",
			String(Math.floor(Math.abs(e) / 60)).padStart(2, "0"),
			String(Math.abs(e) % 60).padStart(2, "0")
		];
	}
	withTimeZone(t) {
		return new e(+this, t);
	}
	[Symbol.for("constructDateFrom")](t) {
		return new e(+new Date(t), this.timeZone);
	}
}, et = 6048e5, tt = 864e5, nt = Symbol.for("constructDateFrom");
// ../../node_modules/date-fns/constructFrom.js
function V(e, t) {
	return typeof e == "function" ? e(t) : e && typeof e == "object" && nt in e ? e[nt](t) : e instanceof Date ? new e.constructor(t) : new Date(t);
}
// ../../node_modules/date-fns/toDate.js
function H(e, t) {
	return V(t || e, e);
}
// ../../node_modules/date-fns/addDays.js
function rt(e, t, n) {
	let r = H(e, n?.in);
	return isNaN(t) ? V(n?.in || e, NaN) : (t && r.setDate(r.getDate() + t), r);
}
// ../../node_modules/date-fns/addMonths.js
function it(e, t, n) {
	let r = H(e, n?.in);
	if (isNaN(t)) return V(n?.in || e, NaN);
	if (!t) return r;
	let i = r.getDate(), a = V(n?.in || e, r.getTime());
	return a.setMonth(r.getMonth() + t + 1, 0), i >= a.getDate() ? a : (r.setFullYear(a.getFullYear(), a.getMonth(), i), r);
}
// ../../node_modules/date-fns/_lib/defaultOptions.js
var at = {};
function ot() {
	return at;
}
// ../../node_modules/date-fns/startOfWeek.js
function st(e, t) {
	let n = ot(), r = t?.weekStartsOn ?? t?.locale?.options?.weekStartsOn ?? n.weekStartsOn ?? n.locale?.options?.weekStartsOn ?? 0, i = H(e, t?.in), a = i.getDay(), o = (a < r ? 7 : 0) + a - r;
	return i.setDate(i.getDate() - o), i.setHours(0, 0, 0, 0), i;
}
// ../../node_modules/date-fns/startOfISOWeek.js
function ct(e, t) {
	return st(e, {
		...t,
		weekStartsOn: 1
	});
}
// ../../node_modules/date-fns/getISOWeekYear.js
function lt(e, t) {
	let n = H(e, t?.in), r = n.getFullYear(), i = V(n, 0);
	i.setFullYear(r + 1, 0, 4), i.setHours(0, 0, 0, 0);
	let a = ct(i), o = V(n, 0);
	o.setFullYear(r, 0, 4), o.setHours(0, 0, 0, 0);
	let s = ct(o);
	return n.getTime() >= a.getTime() ? r + 1 : n.getTime() >= s.getTime() ? r : r - 1;
}
// ../../node_modules/date-fns/_lib/getTimezoneOffsetInMilliseconds.js
function ut(e) {
	let t = H(e), n = new Date(Date.UTC(t.getFullYear(), t.getMonth(), t.getDate(), t.getHours(), t.getMinutes(), t.getSeconds(), t.getMilliseconds()));
	return n.setUTCFullYear(t.getFullYear()), +e - n;
}
// ../../node_modules/date-fns/_lib/normalizeDates.js
function dt(e, ...t) {
	let n = V.bind(null, e || t.find((e) => typeof e == "object"));
	return t.map(n);
}
// ../../node_modules/date-fns/startOfDay.js
function en(e, t) {
	let n = H(e, t?.in);
	return n.setHours(0, 0, 0, 0), n;
}
// ../../node_modules/date-fns/differenceInCalendarDays.js
function tn(e, t, n) {
	let [r, i] = dt(n?.in, e, t), a = en(r), o = en(i), s = +a - ut(a), c = +o - ut(o);
	return Math.round((s - c) / tt);
}
// ../../node_modules/date-fns/addWeeks.js
function nn(e, t, n) {
	return rt(e, t * 7, n);
}
// ../../node_modules/date-fns/addYears.js
function rn(e, t, n) {
	return it(e, t * 12, n);
}
// ../../node_modules/date-fns/max.js
function an(e, t) {
	let n, r = t?.in;
	return e.forEach((e) => {
		!r && typeof e == "object" && (r = V.bind(null, e));
		let t = H(e, r);
		(!n || n < t || isNaN(+t)) && (n = t);
	}), V(r, n || NaN);
}
// ../../node_modules/date-fns/min.js
function on(e, t) {
	let n, r = t?.in;
	return e.forEach((e) => {
		!r && typeof e == "object" && (r = V.bind(null, e));
		let t = H(e, r);
		(!n || n > t || isNaN(+t)) && (n = t);
	}), V(r, n || NaN);
}
// ../../node_modules/date-fns/isSameDay.js
function sn(e, t, n) {
	let [r, i] = dt(n?.in, e, t);
	return +en(r) == +en(i);
}
// ../../node_modules/date-fns/isDate.js
function cn(e) {
	return e instanceof Date || typeof e == "object" && Object.prototype.toString.call(e) === "[object Date]";
}
// ../../node_modules/date-fns/differenceInCalendarMonths.js
function ln(e, t, n) {
	let [r, i] = dt(n?.in, e, t), a = r.getFullYear() - i.getFullYear(), o = r.getMonth() - i.getMonth();
	return a * 12 + o;
}
// ../../node_modules/date-fns/endOfMonth.js
function un(e, t) {
	let n = H(e, t?.in), r = n.getMonth();
	return n.setFullYear(n.getFullYear(), r + 1, 0), n.setHours(23, 59, 59, 999), n;
}
// ../../node_modules/date-fns/_lib/normalizeInterval.js
function dn(e, t) {
	let [n, r] = dt(e, t.start, t.end);
	return {
		start: n,
		end: r
	};
}
// ../../node_modules/date-fns/eachMonthOfInterval.js
function er(e, t) {
	let { start: n, end: r } = dn(t?.in, e), i = +n > +r, a = i ? +n : +r, o = i ? r : n;
	o.setHours(0, 0, 0, 0), o.setDate(1);
	let s = t?.step ?? 1;
	if (!s) return [];
	s < 0 && (s = -s, i = !i);
	let c = [];
	for (; +o <= a;) c.push(V(n, o)), o.setMonth(o.getMonth() + s);
	return i ? c.reverse() : c;
}
// ../../node_modules/date-fns/startOfMonth.js
function tr(e, t) {
	let n = H(e, t?.in);
	return n.setDate(1), n.setHours(0, 0, 0, 0), n;
}
// ../../node_modules/date-fns/endOfYear.js
function nr(e, t) {
	let n = H(e, t?.in), r = n.getFullYear();
	return n.setFullYear(r + 1, 0, 0), n.setHours(23, 59, 59, 999), n;
}
// ../../node_modules/date-fns/startOfYear.js
function rr(e, t) {
	let n = H(e, t?.in);
	return n.setFullYear(n.getFullYear(), 0, 1), n.setHours(0, 0, 0, 0), n;
}
// ../../node_modules/date-fns/eachYearOfInterval.js
function ir(e, t) {
	let { start: n, end: r } = dn(t?.in, e), i = +n > +r, a = i ? +n : +r, o = i ? r : n;
	o.setHours(0, 0, 0, 0), o.setMonth(0, 1);
	let s = t?.step ?? 1;
	if (!s) return [];
	s < 0 && (s = -s, i = !i);
	let c = [];
	for (; +o <= a;) c.push(V(n, o)), o.setFullYear(o.getFullYear() + s);
	return i ? c.reverse() : c;
}
// ../../node_modules/date-fns/endOfWeek.js
function ar(e, t) {
	let n = ot(), r = t?.weekStartsOn ?? t?.locale?.options?.weekStartsOn ?? n.weekStartsOn ?? n.locale?.options?.weekStartsOn ?? 0, i = H(e, t?.in), a = i.getDay(), o = (a < r ? -7 : 0) + 6 - (a - r);
	return i.setDate(i.getDate() + o), i.setHours(23, 59, 59, 999), i;
}
// ../../node_modules/date-fns/endOfISOWeek.js
function or(e, t) {
	return ar(e, {
		...t,
		weekStartsOn: 1
	});
}
// ../../node_modules/date-fns/locale/en-US/_lib/formatDistance.js
var sr = {
	lessThanXSeconds: {
		one: "less than a second",
		other: "less than {{count}} seconds"
	},
	xSeconds: {
		one: "1 second",
		other: "{{count}} seconds"
	},
	halfAMinute: "half a minute",
	lessThanXMinutes: {
		one: "less than a minute",
		other: "less than {{count}} minutes"
	},
	xMinutes: {
		one: "1 minute",
		other: "{{count}} minutes"
	},
	aboutXHours: {
		one: "about 1 hour",
		other: "about {{count}} hours"
	},
	xHours: {
		one: "1 hour",
		other: "{{count}} hours"
	},
	xDays: {
		one: "1 day",
		other: "{{count}} days"
	},
	aboutXWeeks: {
		one: "about 1 week",
		other: "about {{count}} weeks"
	},
	xWeeks: {
		one: "1 week",
		other: "{{count}} weeks"
	},
	aboutXMonths: {
		one: "about 1 month",
		other: "about {{count}} months"
	},
	xMonths: {
		one: "1 month",
		other: "{{count}} months"
	},
	aboutXYears: {
		one: "about 1 year",
		other: "about {{count}} years"
	},
	xYears: {
		one: "1 year",
		other: "{{count}} years"
	},
	overXYears: {
		one: "over 1 year",
		other: "over {{count}} years"
	},
	almostXYears: {
		one: "almost 1 year",
		other: "almost {{count}} years"
	}
}, cr = (e, t, n) => {
	let r, i = sr[e];
	return r = typeof i == "string" ? i : t === 1 ? i.one : i.other.replace("{{count}}", t.toString()), n?.addSuffix ? n.comparison && n.comparison > 0 ? "in " + r : r + " ago" : r;
};
// ../../node_modules/date-fns/locale/_lib/buildFormatLongFn.js
function lr(e) {
	return (t = {}) => {
		let n = t.width ? String(t.width) : e.defaultWidth;
		return e.formats[n] || e.formats[e.defaultWidth];
	};
}
var ur = {
	date: lr({
		formats: {
			full: "EEEE, MMMM do, y",
			long: "MMMM do, y",
			medium: "MMM d, y",
			short: "MM/dd/yyyy"
		},
		defaultWidth: "full"
	}),
	time: lr({
		formats: {
			full: "h:mm:ss a zzzz",
			long: "h:mm:ss a z",
			medium: "h:mm:ss a",
			short: "h:mm a"
		},
		defaultWidth: "full"
	}),
	dateTime: lr({
		formats: {
			full: "{{date}} 'at' {{time}}",
			long: "{{date}} 'at' {{time}}",
			medium: "{{date}}, {{time}}",
			short: "{{date}}, {{time}}"
		},
		defaultWidth: "full"
	})
}, dr = {
	lastWeek: "'last' eeee 'at' p",
	yesterday: "'yesterday at' p",
	today: "'today at' p",
	tomorrow: "'tomorrow at' p",
	nextWeek: "eeee 'at' p",
	other: "P"
};
// ../../node_modules/date-fns/locale/_lib/buildLocalizeFn.js
function ei(e) {
	return (t, n) => {
		let r = n?.context ? String(n.context) : "standalone", i;
		if (r === "formatting" && e.formattingValues) {
			let t = e.defaultFormattingWidth || e.defaultWidth, r = n?.width ? String(n.width) : t;
			i = e.formattingValues[r] || e.formattingValues[t];
		} else {
			let t = e.defaultWidth, r = n?.width ? String(n.width) : e.defaultWidth;
			i = e.values[r] || e.values[t];
		}
		let a = e.argumentCallback ? e.argumentCallback(t) : t;
		return i[a];
	};
}
// ../../node_modules/date-fns/locale/_lib/buildMatchFn.js
function ti(e) {
	return (t, n = {}) => {
		let r = n.width, i = r && e.matchPatterns[r] || e.matchPatterns[e.defaultMatchWidth], a = t.match(i);
		if (!a) return null;
		let o = a[0], s = r && e.parsePatterns[r] || e.parsePatterns[e.defaultParseWidth], c = Array.isArray(s) ? function(e, t) {
			for (let n = 0; n < e.length; n++) if (t(e[n])) return n;
		}(s, (e) => e.test(o)) : function(e, t) {
			for (let n in e) if (Object.prototype.hasOwnProperty.call(e, n) && t(e[n])) return n;
		}(s, (e) => e.test(o)), l;
		l = e.valueCallback ? e.valueCallback(c) : c, l = n.valueCallback ? n.valueCallback(l) : l;
		let u = t.slice(o.length);
		return {
			value: l,
			rest: u
		};
	};
}
// ../../node_modules/date-fns/locale/en-US.js
var ni = {
	code: "en-US",
	formatDistance: cr,
	formatLong: ur,
	formatRelative: (e, t, n, r) => dr[e],
	localize: {
		ordinalNumber: (e, t) => {
			let n = Number(e), r = n % 100;
			if (r > 20 || r < 10) switch (r % 10) {
				case 1: return n + "st";
				case 2: return n + "nd";
				case 3: return n + "rd";
			}
			return n + "th";
		},
		era: ei({
			values: {
				narrow: ["B", "A"],
				abbreviated: ["BC", "AD"],
				wide: ["Before Christ", "Anno Domini"]
			},
			defaultWidth: "wide"
		}),
		quarter: ei({
			values: {
				narrow: [
					"1",
					"2",
					"3",
					"4"
				],
				abbreviated: [
					"Q1",
					"Q2",
					"Q3",
					"Q4"
				],
				wide: [
					"1st quarter",
					"2nd quarter",
					"3rd quarter",
					"4th quarter"
				]
			},
			defaultWidth: "wide",
			argumentCallback: (e) => e - 1
		}),
		month: ei({
			values: {
				narrow: [
					"J",
					"F",
					"M",
					"A",
					"M",
					"J",
					"J",
					"A",
					"S",
					"O",
					"N",
					"D"
				],
				abbreviated: [
					"Jan",
					"Feb",
					"Mar",
					"Apr",
					"May",
					"Jun",
					"Jul",
					"Aug",
					"Sep",
					"Oct",
					"Nov",
					"Dec"
				],
				wide: [
					"January",
					"February",
					"March",
					"April",
					"May",
					"June",
					"July",
					"August",
					"September",
					"October",
					"November",
					"December"
				]
			},
			defaultWidth: "wide"
		}),
		day: ei({
			values: {
				narrow: [
					"S",
					"M",
					"T",
					"W",
					"T",
					"F",
					"S"
				],
				short: [
					"Su",
					"Mo",
					"Tu",
					"We",
					"Th",
					"Fr",
					"Sa"
				],
				abbreviated: [
					"Sun",
					"Mon",
					"Tue",
					"Wed",
					"Thu",
					"Fri",
					"Sat"
				],
				wide: [
					"Sunday",
					"Monday",
					"Tuesday",
					"Wednesday",
					"Thursday",
					"Friday",
					"Saturday"
				]
			},
			defaultWidth: "wide"
		}),
		dayPeriod: ei({
			values: {
				narrow: {
					am: "a",
					pm: "p",
					midnight: "mi",
					noon: "n",
					morning: "morning",
					afternoon: "afternoon",
					evening: "evening",
					night: "night"
				},
				abbreviated: {
					am: "AM",
					pm: "PM",
					midnight: "midnight",
					noon: "noon",
					morning: "morning",
					afternoon: "afternoon",
					evening: "evening",
					night: "night"
				},
				wide: {
					am: "a.m.",
					pm: "p.m.",
					midnight: "midnight",
					noon: "noon",
					morning: "morning",
					afternoon: "afternoon",
					evening: "evening",
					night: "night"
				}
			},
			defaultWidth: "wide",
			formattingValues: {
				narrow: {
					am: "a",
					pm: "p",
					midnight: "mi",
					noon: "n",
					morning: "in the morning",
					afternoon: "in the afternoon",
					evening: "in the evening",
					night: "at night"
				},
				abbreviated: {
					am: "AM",
					pm: "PM",
					midnight: "midnight",
					noon: "noon",
					morning: "in the morning",
					afternoon: "in the afternoon",
					evening: "in the evening",
					night: "at night"
				},
				wide: {
					am: "a.m.",
					pm: "p.m.",
					midnight: "midnight",
					noon: "noon",
					morning: "in the morning",
					afternoon: "in the afternoon",
					evening: "in the evening",
					night: "at night"
				}
			},
			defaultFormattingWidth: "wide"
		})
	},
	match: {
		ordinalNumber: function(e) {
			return (t, n = {}) => {
				let r = t.match(e.matchPattern);
				if (!r) return null;
				let i = r[0], a = t.match(e.parsePattern);
				if (!a) return null;
				let o = e.valueCallback ? e.valueCallback(a[0]) : a[0];
				o = n.valueCallback ? n.valueCallback(o) : o;
				let s = t.slice(i.length);
				return {
					value: o,
					rest: s
				};
			};
		}({
			matchPattern: /^(\d+)(th|st|nd|rd)?/i,
			parsePattern: /\d+/i,
			valueCallback: (e) => parseInt(e, 10)
		}),
		era: ti({
			matchPatterns: {
				narrow: /^(b|a)/i,
				abbreviated: /^(b\.?\s?c\.?|b\.?\s?c\.?\s?e\.?|a\.?\s?d\.?|c\.?\s?e\.?)/i,
				wide: /^(before christ|before common era|anno domini|common era)/i
			},
			defaultMatchWidth: "wide",
			parsePatterns: { any: [/^b/i, /^(a|c)/i] },
			defaultParseWidth: "any"
		}),
		quarter: ti({
			matchPatterns: {
				narrow: /^[1234]/i,
				abbreviated: /^q[1234]/i,
				wide: /^[1234](th|st|nd|rd)? quarter/i
			},
			defaultMatchWidth: "wide",
			parsePatterns: { any: [
				/1/i,
				/2/i,
				/3/i,
				/4/i
			] },
			defaultParseWidth: "any",
			valueCallback: (e) => e + 1
		}),
		month: ti({
			matchPatterns: {
				narrow: /^[jfmasond]/i,
				abbreviated: /^(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)/i,
				wide: /^(january|february|march|april|may|june|july|august|september|october|november|december)/i
			},
			defaultMatchWidth: "wide",
			parsePatterns: {
				narrow: [
					/^j/i,
					/^f/i,
					/^m/i,
					/^a/i,
					/^m/i,
					/^j/i,
					/^j/i,
					/^a/i,
					/^s/i,
					/^o/i,
					/^n/i,
					/^d/i
				],
				any: [
					/^ja/i,
					/^f/i,
					/^mar/i,
					/^ap/i,
					/^may/i,
					/^jun/i,
					/^jul/i,
					/^au/i,
					/^s/i,
					/^o/i,
					/^n/i,
					/^d/i
				]
			},
			defaultParseWidth: "any"
		}),
		day: ti({
			matchPatterns: {
				narrow: /^[smtwf]/i,
				short: /^(su|mo|tu|we|th|fr|sa)/i,
				abbreviated: /^(sun|mon|tue|wed|thu|fri|sat)/i,
				wide: /^(sunday|monday|tuesday|wednesday|thursday|friday|saturday)/i
			},
			defaultMatchWidth: "wide",
			parsePatterns: {
				narrow: [
					/^s/i,
					/^m/i,
					/^t/i,
					/^w/i,
					/^t/i,
					/^f/i,
					/^s/i
				],
				any: [
					/^su/i,
					/^m/i,
					/^tu/i,
					/^w/i,
					/^th/i,
					/^f/i,
					/^sa/i
				]
			},
			defaultParseWidth: "any"
		}),
		dayPeriod: ti({
			matchPatterns: {
				narrow: /^(a|p|mi|n|(in the|at) (morning|afternoon|evening|night))/i,
				any: /^([ap]\.?\s?m\.?|midnight|noon|(in the|at) (morning|afternoon|evening|night))/i
			},
			defaultMatchWidth: "any",
			parsePatterns: { any: {
				am: /^a/i,
				pm: /^p/i,
				midnight: /^mi/i,
				noon: /^no/i,
				morning: /morning/i,
				afternoon: /afternoon/i,
				evening: /evening/i,
				night: /night/i
			} },
			defaultParseWidth: "any"
		})
	},
	options: {
		weekStartsOn: 0,
		firstWeekContainsDate: 1
	}
};
// ../../node_modules/date-fns/getISOWeek.js
function ri(e, t) {
	let n = H(e, t?.in), r = +ct(n) - function(e, t) {
		let n = lt(e, t), r = V(e, 0);
		return r.setFullYear(n, 0, 4), r.setHours(0, 0, 0, 0), ct(r);
	}(n);
	return Math.round(r / et) + 1;
}
// ../../node_modules/date-fns/getWeekYear.js
function ii(e, t) {
	let n = H(e, t?.in), r = n.getFullYear(), i = ot(), a = t?.firstWeekContainsDate ?? t?.locale?.options?.firstWeekContainsDate ?? i.firstWeekContainsDate ?? i.locale?.options?.firstWeekContainsDate ?? 1, o = V(t?.in || e, 0);
	o.setFullYear(r + 1, 0, a), o.setHours(0, 0, 0, 0);
	let s = st(o, t), c = V(t?.in || e, 0);
	c.setFullYear(r, 0, a), c.setHours(0, 0, 0, 0);
	let l = st(c, t);
	return +n >= +s ? r + 1 : +n >= +l ? r : r - 1;
}
// ../../node_modules/date-fns/getWeek.js
function ai(e, t) {
	let n = H(e, t?.in), r = +st(n, t) - function(e, t) {
		let n = ot(), r = t?.firstWeekContainsDate ?? t?.locale?.options?.firstWeekContainsDate ?? n.firstWeekContainsDate ?? n.locale?.options?.firstWeekContainsDate ?? 1, i = ii(e, t), a = V(t?.in || e, 0);
		return a.setFullYear(i, 0, r), a.setHours(0, 0, 0, 0), st(a, t);
	}(n, t);
	return Math.round(r / et) + 1;
}
// ../../node_modules/date-fns/_lib/addLeadingZeros.js
function U(e, t) {
	return (e < 0 ? "-" : "") + Math.abs(e).toString().padStart(t, "0");
}
// ../../node_modules/date-fns/_lib/format/lightFormatters.js
var W = {
	y(e, t) {
		let n = e.getFullYear(), r = n > 0 ? n : 1 - n;
		return U(t === "yy" ? r % 100 : r, t.length);
	},
	M(e, t) {
		let n = e.getMonth();
		return t === "M" ? String(n + 1) : U(n + 1, 2);
	},
	d(e, t) {
		return U(e.getDate(), t.length);
	},
	a(e, t) {
		let n = e.getHours() / 12 >= 1 ? "pm" : "am";
		switch (t) {
			case "a":
			case "aa": return n.toUpperCase();
			case "aaa": return n;
			case "aaaaa": return n[0];
			default: return n === "am" ? "a.m." : "p.m.";
		}
	},
	h(e, t) {
		return U(e.getHours() % 12 || 12, t.length);
	},
	H(e, t) {
		return U(e.getHours(), t.length);
	},
	m(e, t) {
		return U(e.getMinutes(), t.length);
	},
	s(e, t) {
		return U(e.getSeconds(), t.length);
	},
	S(e, t) {
		let n = t.length, r = e.getMilliseconds();
		return U(Math.trunc(r * 10 ** (n - 3)), t.length);
	}
}, oi = {
	am: "am",
	pm: "pm",
	midnight: "midnight",
	noon: "noon",
	morning: "morning",
	afternoon: "afternoon",
	evening: "evening",
	night: "night"
}, si = {
	G: function(e, t, n) {
		let r = +(e.getFullYear() > 0);
		switch (t) {
			case "G":
			case "GG":
			case "GGG": return n.era(r, { width: "abbreviated" });
			case "GGGGG": return n.era(r, { width: "narrow" });
			default: return n.era(r, { width: "wide" });
		}
	},
	y: function(e, t, n) {
		if (t === "yo") {
			let t = e.getFullYear(), r = t > 0 ? t : 1 - t;
			return n.ordinalNumber(r, { unit: "year" });
		}
		return W.y(e, t);
	},
	Y: function(e, t, n, r) {
		let i = ii(e, r), a = i > 0 ? i : 1 - i;
		return t === "YY" ? U(a % 100, 2) : t === "Yo" ? n.ordinalNumber(a, { unit: "year" }) : U(a, t.length);
	},
	R: function(e, t) {
		return U(lt(e), t.length);
	},
	u: function(e, t) {
		return U(e.getFullYear(), t.length);
	},
	Q: function(e, t, n) {
		let r = Math.ceil((e.getMonth() + 1) / 3);
		switch (t) {
			case "Q": return String(r);
			case "QQ": return U(r, 2);
			case "Qo": return n.ordinalNumber(r, { unit: "quarter" });
			case "QQQ": return n.quarter(r, {
				width: "abbreviated",
				context: "formatting"
			});
			case "QQQQQ": return n.quarter(r, {
				width: "narrow",
				context: "formatting"
			});
			default: return n.quarter(r, {
				width: "wide",
				context: "formatting"
			});
		}
	},
	q: function(e, t, n) {
		let r = Math.ceil((e.getMonth() + 1) / 3);
		switch (t) {
			case "q": return String(r);
			case "qq": return U(r, 2);
			case "qo": return n.ordinalNumber(r, { unit: "quarter" });
			case "qqq": return n.quarter(r, {
				width: "abbreviated",
				context: "standalone"
			});
			case "qqqqq": return n.quarter(r, {
				width: "narrow",
				context: "standalone"
			});
			default: return n.quarter(r, {
				width: "wide",
				context: "standalone"
			});
		}
	},
	M: function(e, t, n) {
		let r = e.getMonth();
		switch (t) {
			case "M":
			case "MM": return W.M(e, t);
			case "Mo": return n.ordinalNumber(r + 1, { unit: "month" });
			case "MMM": return n.month(r, {
				width: "abbreviated",
				context: "formatting"
			});
			case "MMMMM": return n.month(r, {
				width: "narrow",
				context: "formatting"
			});
			default: return n.month(r, {
				width: "wide",
				context: "formatting"
			});
		}
	},
	L: function(e, t, n) {
		let r = e.getMonth();
		switch (t) {
			case "L": return String(r + 1);
			case "LL": return U(r + 1, 2);
			case "Lo": return n.ordinalNumber(r + 1, { unit: "month" });
			case "LLL": return n.month(r, {
				width: "abbreviated",
				context: "standalone"
			});
			case "LLLLL": return n.month(r, {
				width: "narrow",
				context: "standalone"
			});
			default: return n.month(r, {
				width: "wide",
				context: "standalone"
			});
		}
	},
	w: function(e, t, n, r) {
		let i = ai(e, r);
		return t === "wo" ? n.ordinalNumber(i, { unit: "week" }) : U(i, t.length);
	},
	I: function(e, t, n) {
		let r = ri(e);
		return t === "Io" ? n.ordinalNumber(r, { unit: "week" }) : U(r, t.length);
	},
	d: function(e, t, n) {
		return t === "do" ? n.ordinalNumber(e.getDate(), { unit: "date" }) : W.d(e, t);
	},
	D: function(e, t, n) {
		let r = function(e, t) {
			let n = H(e, void 0);
			return tn(n, rr(n)) + 1;
		}(e);
		return t === "Do" ? n.ordinalNumber(r, { unit: "dayOfYear" }) : U(r, t.length);
	},
	E: function(e, t, n) {
		let r = e.getDay();
		switch (t) {
			case "E":
			case "EE":
			case "EEE": return n.day(r, {
				width: "abbreviated",
				context: "formatting"
			});
			case "EEEEE": return n.day(r, {
				width: "narrow",
				context: "formatting"
			});
			case "EEEEEE": return n.day(r, {
				width: "short",
				context: "formatting"
			});
			default: return n.day(r, {
				width: "wide",
				context: "formatting"
			});
		}
	},
	e: function(e, t, n, r) {
		let i = e.getDay(), a = (i - r.weekStartsOn + 8) % 7 || 7;
		switch (t) {
			case "e": return String(a);
			case "ee": return U(a, 2);
			case "eo": return n.ordinalNumber(a, { unit: "day" });
			case "eee": return n.day(i, {
				width: "abbreviated",
				context: "formatting"
			});
			case "eeeee": return n.day(i, {
				width: "narrow",
				context: "formatting"
			});
			case "eeeeee": return n.day(i, {
				width: "short",
				context: "formatting"
			});
			default: return n.day(i, {
				width: "wide",
				context: "formatting"
			});
		}
	},
	c: function(e, t, n, r) {
		let i = e.getDay(), a = (i - r.weekStartsOn + 8) % 7 || 7;
		switch (t) {
			case "c": return String(a);
			case "cc": return U(a, t.length);
			case "co": return n.ordinalNumber(a, { unit: "day" });
			case "ccc": return n.day(i, {
				width: "abbreviated",
				context: "standalone"
			});
			case "ccccc": return n.day(i, {
				width: "narrow",
				context: "standalone"
			});
			case "cccccc": return n.day(i, {
				width: "short",
				context: "standalone"
			});
			default: return n.day(i, {
				width: "wide",
				context: "standalone"
			});
		}
	},
	i: function(e, t, n) {
		let r = e.getDay(), i = r === 0 ? 7 : r;
		switch (t) {
			case "i": return String(i);
			case "ii": return U(i, t.length);
			case "io": return n.ordinalNumber(i, { unit: "day" });
			case "iii": return n.day(r, {
				width: "abbreviated",
				context: "formatting"
			});
			case "iiiii": return n.day(r, {
				width: "narrow",
				context: "formatting"
			});
			case "iiiiii": return n.day(r, {
				width: "short",
				context: "formatting"
			});
			default: return n.day(r, {
				width: "wide",
				context: "formatting"
			});
		}
	},
	a: function(e, t, n) {
		let r = e.getHours() / 12 >= 1 ? "pm" : "am";
		switch (t) {
			case "a":
			case "aa": return n.dayPeriod(r, {
				width: "abbreviated",
				context: "formatting"
			});
			case "aaa": return n.dayPeriod(r, {
				width: "abbreviated",
				context: "formatting"
			}).toLowerCase();
			case "aaaaa": return n.dayPeriod(r, {
				width: "narrow",
				context: "formatting"
			});
			default: return n.dayPeriod(r, {
				width: "wide",
				context: "formatting"
			});
		}
	},
	b: function(e, t, n) {
		let r = e.getHours(), i;
		switch (i = r === 12 ? oi.noon : r === 0 ? oi.midnight : r / 12 >= 1 ? "pm" : "am", t) {
			case "b":
			case "bb": return n.dayPeriod(i, {
				width: "abbreviated",
				context: "formatting"
			});
			case "bbb": return n.dayPeriod(i, {
				width: "abbreviated",
				context: "formatting"
			}).toLowerCase();
			case "bbbbb": return n.dayPeriod(i, {
				width: "narrow",
				context: "formatting"
			});
			default: return n.dayPeriod(i, {
				width: "wide",
				context: "formatting"
			});
		}
	},
	B: function(e, t, n) {
		let r = e.getHours(), i;
		switch (i = r >= 17 ? oi.evening : r >= 12 ? oi.afternoon : r >= 4 ? oi.morning : oi.night, t) {
			case "B":
			case "BB":
			case "BBB": return n.dayPeriod(i, {
				width: "abbreviated",
				context: "formatting"
			});
			case "BBBBB": return n.dayPeriod(i, {
				width: "narrow",
				context: "formatting"
			});
			default: return n.dayPeriod(i, {
				width: "wide",
				context: "formatting"
			});
		}
	},
	h: function(e, t, n) {
		if (t === "ho") {
			let t = e.getHours() % 12;
			return t === 0 && (t = 12), n.ordinalNumber(t, { unit: "hour" });
		}
		return W.h(e, t);
	},
	H: function(e, t, n) {
		return t === "Ho" ? n.ordinalNumber(e.getHours(), { unit: "hour" }) : W.H(e, t);
	},
	K: function(e, t, n) {
		let r = e.getHours() % 12;
		return t === "Ko" ? n.ordinalNumber(r, { unit: "hour" }) : U(r, t.length);
	},
	k: function(e, t, n) {
		let r = e.getHours();
		return r === 0 && (r = 24), t === "ko" ? n.ordinalNumber(r, { unit: "hour" }) : U(r, t.length);
	},
	m: function(e, t, n) {
		return t === "mo" ? n.ordinalNumber(e.getMinutes(), { unit: "minute" }) : W.m(e, t);
	},
	s: function(e, t, n) {
		return t === "so" ? n.ordinalNumber(e.getSeconds(), { unit: "second" }) : W.s(e, t);
	},
	S: function(e, t) {
		return W.S(e, t);
	},
	X: function(e, t, n) {
		let r = e.getTimezoneOffset();
		if (r === 0) return "Z";
		switch (t) {
			case "X": return li(r);
			case "XXXX":
			case "XX": return ui(r);
			default: return ui(r, ":");
		}
	},
	x: function(e, t, n) {
		let r = e.getTimezoneOffset();
		switch (t) {
			case "x": return li(r);
			case "xxxx":
			case "xx": return ui(r);
			default: return ui(r, ":");
		}
	},
	O: function(e, t, n) {
		let r = e.getTimezoneOffset();
		switch (t) {
			case "O":
			case "OO":
			case "OOO": return "GMT" + ci(r, ":");
			default: return "GMT" + ui(r, ":");
		}
	},
	z: function(e, t, n) {
		let r = e.getTimezoneOffset();
		switch (t) {
			case "z":
			case "zz":
			case "zzz": return "GMT" + ci(r, ":");
			default: return "GMT" + ui(r, ":");
		}
	},
	t: function(e, t, n) {
		return U(Math.trunc(e / 1e3), t.length);
	},
	T: function(e, t, n) {
		return U(+e, t.length);
	}
};
function ci(e, t = "") {
	let n = e > 0 ? "-" : "+", r = Math.abs(e), i = Math.trunc(r / 60), a = r % 60;
	return a === 0 ? n + String(i) : n + String(i) + t + U(a, 2);
}
function li(e, t) {
	return e % 60 == 0 ? (e > 0 ? "-" : "+") + U(Math.abs(e) / 60, 2) : ui(e, t);
}
function ui(e, t = "") {
	let n = e > 0 ? "-" : "+", r = Math.abs(e), i = U(Math.trunc(r / 60), 2), a = U(r % 60, 2);
	return n + i + t + a;
}
// ../../node_modules/date-fns/_lib/format/longFormatters.js
var di = (e, t) => {
	switch (e) {
		case "P": return t.date({ width: "short" });
		case "PP": return t.date({ width: "medium" });
		case "PPP": return t.date({ width: "long" });
		default: return t.date({ width: "full" });
	}
}, ea = (e, t) => {
	switch (e) {
		case "p": return t.time({ width: "short" });
		case "pp": return t.time({ width: "medium" });
		case "ppp": return t.time({ width: "long" });
		default: return t.time({ width: "full" });
	}
}, ta = {
	p: ea,
	P: (e, t) => {
		let n = e.match(/(P+)(p+)?/) || [], r = n[1], i = n[2], a;
		if (!i) return di(e, t);
		switch (r) {
			case "P":
				a = t.dateTime({ width: "short" });
				break;
			case "PP":
				a = t.dateTime({ width: "medium" });
				break;
			case "PPP":
				a = t.dateTime({ width: "long" });
				break;
			default: a = t.dateTime({ width: "full" });
		}
		return a.replace("{{date}}", di(r, t)).replace("{{time}}", ea(i, t));
	}
}, na = /^D+$/, ra = /^Y+$/, ia = [
	"D",
	"DD",
	"YY",
	"YYYY"
];
function aa(e, t, n) {
	let r = function(e, t, n) {
		let r = e[0] === "Y" ? "years" : "days of the month";
		return `Use \`${e.toLowerCase()}\` instead of \`${e}\` (in \`${t}\`) for formatting ${r} to the input \`${n}\`; see: https://github.com/date-fns/date-fns/blob/master/docs/unicodeTokens.md`;
	}(e, t, n);
	if (console.warn(r), ia.includes(e)) throw RangeError(r);
}
// ../../node_modules/date-fns/format.js
var oa = /[yYQqMLwIdDecihHKkms]o|(\w)\1*|''|'(''|[^'])+('|$)|./g, sa = /P+p+|P+|p+|''|'(''|[^'])+('|$)|./g, ca = /^'([^]*?)'?$/, la = /''/g, ua = /[a-zA-Z]/;
function da(e, t, n) {
	let r = ot(), i = n?.locale ?? r.locale ?? ni, a = n?.firstWeekContainsDate ?? n?.locale?.options?.firstWeekContainsDate ?? r.firstWeekContainsDate ?? r.locale?.options?.firstWeekContainsDate ?? 1, o = n?.weekStartsOn ?? n?.locale?.options?.weekStartsOn ?? r.weekStartsOn ?? r.locale?.options?.weekStartsOn ?? 0, s = H(e, n?.in);
	if (!cn(s) && typeof s != "number" || isNaN(+H(s))) throw RangeError("Invalid time value");
	let c = t.match(sa).map((e) => {
		let t = e[0];
		return t === "p" || t === "P" ? (0, ta[t])(e, i.formatLong) : e;
	}).join("").match(oa).map((e) => {
		if (e === "''") return {
			isToken: !1,
			value: "'"
		};
		let t = e[0];
		if (t === "'") return {
			isToken: !1,
			value: function(e) {
				let t = e.match(ca);
				return t ? t[1].replace(la, "'") : e;
			}(e)
		};
		if (si[t]) return {
			isToken: !0,
			value: e
		};
		if (t.match(ua)) throw RangeError("Format string contains an unescaped latin alphabet character `" + t + "`");
		return {
			isToken: !1,
			value: e
		};
	});
	i.localize.preprocessor && (c = i.localize.preprocessor(s, c));
	let l = {
		firstWeekContainsDate: a,
		weekStartsOn: o,
		locale: i
	};
	return c.map((r) => {
		if (!r.isToken) return r.value;
		let a = r.value;
		return (!n?.useAdditionalWeekYearTokens && function(e) {
			return ra.test(e);
		}(a) || !n?.useAdditionalDayOfYearTokens && function(e) {
			return na.test(e);
		}(a)) && aa(a, t, String(e)), (0, si[a[0]])(s, a, i.localize, l);
	}).join("");
}
// ../../node_modules/date-fns/getMonth.js
function eo(e, t) {
	return H(e, t?.in).getMonth();
}
// ../../node_modules/date-fns/getYear.js
function to(e, t) {
	return H(e, t?.in).getFullYear();
}
// ../../node_modules/date-fns/isAfter.js
function no(e, t) {
	return +H(e) > +H(t);
}
// ../../node_modules/date-fns/isBefore.js
function ro(e, t) {
	return +H(e) < +H(t);
}
// ../../node_modules/date-fns/isSameMonth.js
function io(e, t, n) {
	let [r, i] = dt(n?.in, e, t);
	return r.getFullYear() === i.getFullYear() && r.getMonth() === i.getMonth();
}
// ../../node_modules/date-fns/isSameYear.js
function ao(e, t, n) {
	let [r, i] = dt(n?.in, e, t);
	return r.getFullYear() === i.getFullYear();
}
// ../../node_modules/date-fns/setMonth.js
function oo(e, t, n) {
	let r = H(e, n?.in), i = r.getFullYear(), a = r.getDate(), o = V(n?.in || e, 0);
	o.setFullYear(i, t, 15), o.setHours(0, 0, 0, 0);
	let s = function(e, t) {
		let n = H(e, void 0), r = n.getFullYear(), i = n.getMonth(), a = V(n, 0);
		return a.setFullYear(r, i + 1, 0), a.setHours(0, 0, 0, 0), a.getDate();
	}(o);
	return r.setMonth(t, Math.min(a, s)), r;
}
// ../../node_modules/date-fns/setYear.js
function so(e, t, n) {
	let r = H(e, n?.in);
	return isNaN(+r) ? V(n?.in || e, NaN) : (r.setFullYear(t), r);
}
// ../../node_modules/react-day-picker/dist/esm/helpers/getBroadcastWeeksInMonth.js
var co = 5, lo = 4;
// ../../node_modules/react-day-picker/dist/esm/helpers/startOfBroadcastWeek.js
function uo(e, t) {
	let n = t.startOfMonth(e), r = n.getDay();
	return r === 1 ? n : r === 0 ? t.addDays(n, -6) : t.addDays(n, -1 * (r - 1));
}
// ../../node_modules/react-day-picker/dist/esm/helpers/endOfBroadcastWeek.js
function es(e, t) {
	let n = uo(e, t), r = function(e, t) {
		let n = t.startOfMonth(e), r = n.getDay() > 0 ? n.getDay() : 7, i = t.addDays(e, -r + 1), a = t.addDays(i, 34);
		return t.getMonth(e) === t.getMonth(a) ? co : lo;
	}(e, t);
	return t.addDays(n, r * 7 - 1);
}
// ../../node_modules/react-day-picker/dist/esm/classes/DateLib.js
var G = class e {
	constructor(e, t) {
		this.Date = Date, this.today = () => this.overrides?.today ? this.overrides.today() : this.options.timeZone ? B.tz(this.options.timeZone) : new this.Date(), this.newDate = (e, t, n) => this.overrides?.newDate ? this.overrides.newDate(e, t, n) : this.options.timeZone ? new B(e, t, n, this.options.timeZone) : new Date(e, t, n), this.addDays = (e, t) => this.overrides?.addDays ? this.overrides.addDays(e, t) : rt(e, t), this.addMonths = (e, t) => this.overrides?.addMonths ? this.overrides.addMonths(e, t) : it(e, t), this.addWeeks = (e, t) => this.overrides?.addWeeks ? this.overrides.addWeeks(e, t) : nn(e, t), this.addYears = (e, t) => this.overrides?.addYears ? this.overrides.addYears(e, t) : rn(e, t), this.differenceInCalendarDays = (e, t) => this.overrides?.differenceInCalendarDays ? this.overrides.differenceInCalendarDays(e, t) : tn(e, t), this.differenceInCalendarMonths = (e, t) => this.overrides?.differenceInCalendarMonths ? this.overrides.differenceInCalendarMonths(e, t) : ln(e, t), this.eachMonthOfInterval = (e) => this.overrides?.eachMonthOfInterval ? this.overrides.eachMonthOfInterval(e) : er(e), this.eachYearOfInterval = (e) => {
			let t = this.overrides?.eachYearOfInterval ? this.overrides.eachYearOfInterval(e) : ir(e), n = new Set(t.map((e) => this.getYear(e)));
			if (n.size === t.length) return t;
			let r = [];
			return n.forEach((e) => {
				r.push(new Date(e, 0, 1));
			}), r;
		}, this.endOfBroadcastWeek = (e) => this.overrides?.endOfBroadcastWeek ? this.overrides.endOfBroadcastWeek(e) : es(e, this), this.endOfISOWeek = (e) => this.overrides?.endOfISOWeek ? this.overrides.endOfISOWeek(e) : or(e), this.endOfMonth = (e) => this.overrides?.endOfMonth ? this.overrides.endOfMonth(e) : un(e), this.endOfWeek = (e, t) => this.overrides?.endOfWeek ? this.overrides.endOfWeek(e, t) : ar(e, this.options), this.endOfYear = (e) => this.overrides?.endOfYear ? this.overrides.endOfYear(e) : nr(e), this.format = (e, t, n) => {
			let r = this.overrides?.format ? this.overrides.format(e, t, this.options) : da(e, t, this.options);
			return this.options.numerals && this.options.numerals !== "latn" ? this.replaceDigits(r) : r;
		}, this.getISOWeek = (e) => this.overrides?.getISOWeek ? this.overrides.getISOWeek(e) : ri(e), this.getMonth = (e, t) => this.overrides?.getMonth ? this.overrides.getMonth(e, this.options) : eo(e, this.options), this.getYear = (e, t) => this.overrides?.getYear ? this.overrides.getYear(e, this.options) : to(e, this.options), this.getWeek = (e, t) => this.overrides?.getWeek ? this.overrides.getWeek(e, this.options) : ai(e, this.options), this.isAfter = (e, t) => this.overrides?.isAfter ? this.overrides.isAfter(e, t) : no(e, t), this.isBefore = (e, t) => this.overrides?.isBefore ? this.overrides.isBefore(e, t) : ro(e, t), this.isDate = (e) => this.overrides?.isDate ? this.overrides.isDate(e) : cn(e), this.isSameDay = (e, t) => this.overrides?.isSameDay ? this.overrides.isSameDay(e, t) : sn(e, t), this.isSameMonth = (e, t) => this.overrides?.isSameMonth ? this.overrides.isSameMonth(e, t) : io(e, t), this.isSameYear = (e, t) => this.overrides?.isSameYear ? this.overrides.isSameYear(e, t) : ao(e, t), this.max = (e) => this.overrides?.max ? this.overrides.max(e) : an(e), this.min = (e) => this.overrides?.min ? this.overrides.min(e) : on(e), this.setMonth = (e, t) => this.overrides?.setMonth ? this.overrides.setMonth(e, t) : oo(e, t), this.setYear = (e, t) => this.overrides?.setYear ? this.overrides.setYear(e, t) : so(e, t), this.startOfBroadcastWeek = (e, t) => this.overrides?.startOfBroadcastWeek ? this.overrides.startOfBroadcastWeek(e, this) : uo(e, this), this.startOfDay = (e) => this.overrides?.startOfDay ? this.overrides.startOfDay(e) : en(e), this.startOfISOWeek = (e) => this.overrides?.startOfISOWeek ? this.overrides.startOfISOWeek(e) : ct(e), this.startOfMonth = (e) => this.overrides?.startOfMonth ? this.overrides.startOfMonth(e) : tr(e), this.startOfWeek = (e, t) => this.overrides?.startOfWeek ? this.overrides.startOfWeek(e, this.options) : st(e, this.options), this.startOfYear = (e) => this.overrides?.startOfYear ? this.overrides.startOfYear(e) : rr(e), this.options = {
			locale: ni,
			...e
		}, this.overrides = t;
	}
	getDigitMap() {
		let { numerals: e = "latn" } = this.options, t = new Intl.NumberFormat("en-US", { numberingSystem: e }), n = {};
		for (let e = 0; e < 10; e++) n[e.toString()] = t.format(e);
		return n;
	}
	replaceDigits(e) {
		let t = this.getDigitMap();
		return e.replace(/\d/g, (e) => t[e] || e);
	}
	formatNumber(e) {
		return this.replaceDigits(e.toString());
	}
	getMonthYearOrder() {
		let t = this.options.locale?.code;
		return t && e.yearFirstLocales.has(t) ? "year-first" : "month-first";
	}
	formatMonthYear(t) {
		let { locale: n, timeZone: r, numerals: i } = this.options, a = n?.code;
		if (a && e.yearFirstLocales.has(a)) try {
			return new Intl.DateTimeFormat(a, {
				month: "long",
				year: "numeric",
				timeZone: r,
				numberingSystem: i
			}).format(t);
		} catch {}
		let o = this.getMonthYearOrder() === "year-first" ? "y LLLL" : "LLLL y";
		return this.format(t, o);
	}
};
G.yearFirstLocales = /* @__PURE__ */ new Set([
	"eu",
	"hu",
	"ja",
	"ja-Hira",
	"ja-JP",
	"ko",
	"ko-KR",
	"lt",
	"lt-LT",
	"lv",
	"lv-LV",
	"mn",
	"mn-MN",
	"zh",
	"zh-CN",
	"zh-HK",
	"zh-TW"
]);
var K = new G(), ts = class {
	constructor(e, t, n = K) {
		this.date = e, this.displayMonth = t, this.outside = !(!t || n.isSameMonth(e, t)), this.dateLib = n;
	}
	isEqualTo(e) {
		return this.dateLib.isSameDay(e.date, this.date) && this.dateLib.isSameMonth(e.displayMonth, this.displayMonth);
	}
}, ns = class {
	constructor(e, t) {
		this.date = e, this.weeks = t;
	}
}, rs = class {
	constructor(e, t) {
		this.days = t, this.weekNumber = e;
	}
};
// ../../node_modules/react-day-picker/dist/esm/components/Button.js
function is(e) {
	return t.createElement("button", { ...e });
}
// ../../node_modules/react-day-picker/dist/esm/components/CaptionLabel.js
function as(e) {
	return t.createElement("span", { ...e });
}
// ../../node_modules/react-day-picker/dist/esm/components/Chevron.js
function os(e) {
	let { size: n = 24, orientation: r = "left", className: i } = e;
	return t.createElement("svg", {
		className: i,
		width: n,
		height: n,
		viewBox: "0 0 24 24"
	}, r === "up" && t.createElement("polygon", { points: "6.77 17 12.5 11.43 18.24 17 20 15.28 12.5 8 5 15.28" }), r === "down" && t.createElement("polygon", { points: "6.77 8 12.5 13.57 18.24 8 20 9.72 12.5 17 5 9.72" }), r === "left" && t.createElement("polygon", { points: "16 18.112 9.81111111 12 16 5.87733333 14.0888889 4 6 12 14.0888889 20" }), r === "right" && t.createElement("polygon", { points: "8 18.112 14.18888889 12 8 5.87733333 9.91111111 4 18 12 9.91111111 20" }));
}
// ../../node_modules/react-day-picker/dist/esm/components/Day.js
function ss(e) {
	let { day: n, modifiers: r, ...i } = e;
	return t.createElement("td", { ...i });
}
// ../../node_modules/react-day-picker/dist/esm/components/DayButton.js
function cs(e) {
	let { day: n, modifiers: r, ...i } = e, a = t.useRef(null);
	return t.useEffect(() => {
		r.focused && a.current?.focus();
	}, [r.focused]), t.createElement("button", {
		ref: a,
		...i
	});
}
// ../../node_modules/react-day-picker/dist/esm/UI.js
var q;
{
	let e = q ||= {};
	e.Root = "root", e.Chevron = "chevron", e.Day = "day", e.DayButton = "day_button", e.CaptionLabel = "caption_label", e.Dropdowns = "dropdowns", e.Dropdown = "dropdown", e.DropdownRoot = "dropdown_root", e.Footer = "footer", e.MonthGrid = "month_grid", e.MonthCaption = "month_caption", e.MonthsDropdown = "months_dropdown", e.Month = "month", e.Months = "months", e.Nav = "nav", e.NextMonthButton = "button_next", e.PreviousMonthButton = "button_previous", e.Week = "week", e.Weeks = "weeks", e.Weekday = "weekday", e.Weekdays = "weekdays", e.WeekNumber = "week_number", e.WeekNumberHeader = "week_number_header", e.YearsDropdown = "years_dropdown";
}
var J;
{
	let e = J ||= {};
	e.disabled = "disabled", e.hidden = "hidden", e.outside = "outside", e.focused = "focused", e.today = "today";
}
var Y;
{
	let e = Y ||= {};
	e.range_end = "range_end", e.range_middle = "range_middle", e.range_start = "range_start", e.selected = "selected";
}
var X;
{
	let e = X ||= {};
	e.weeks_before_enter = "weeks_before_enter", e.weeks_before_exit = "weeks_before_exit", e.weeks_after_enter = "weeks_after_enter", e.weeks_after_exit = "weeks_after_exit", e.caption_after_enter = "caption_after_enter", e.caption_after_exit = "caption_after_exit", e.caption_before_enter = "caption_before_enter", e.caption_before_exit = "caption_before_exit";
}
// ../../node_modules/react-day-picker/dist/esm/components/Dropdown.js
function ls(e) {
	let { options: n, className: r, components: i, classNames: a, ...o } = e, s = [a[q.Dropdown], r].join(" "), c = n?.find(({ value: e }) => e === o.value);
	return t.createElement("span", {
		"data-disabled": o.disabled,
		className: a[q.DropdownRoot]
	}, t.createElement(i.Select, {
		className: s,
		...o
	}, n?.map(({ value: e, label: n, disabled: r }) => t.createElement(i.Option, {
		key: e,
		value: e,
		disabled: r
	}, n))), t.createElement("span", {
		className: a[q.CaptionLabel],
		"aria-hidden": !0
	}, c?.label, t.createElement(i.Chevron, {
		orientation: "down",
		size: 18,
		className: a[q.Chevron]
	})));
}
// ../../node_modules/react-day-picker/dist/esm/components/DropdownNav.js
function us(e) {
	return t.createElement("div", { ...e });
}
// ../../node_modules/react-day-picker/dist/esm/components/Footer.js
function ds(e) {
	return t.createElement("div", { ...e });
}
// ../../node_modules/react-day-picker/dist/esm/components/Month.js
function ec(e) {
	let { calendarMonth: n, displayIndex: r, ...i } = e;
	return t.createElement("div", { ...i }, e.children);
}
// ../../node_modules/react-day-picker/dist/esm/components/MonthCaption.js
function tc(e) {
	let { calendarMonth: n, displayIndex: r, ...i } = e;
	return t.createElement("div", { ...i });
}
// ../../node_modules/react-day-picker/dist/esm/components/MonthGrid.js
function nc(e) {
	return t.createElement("table", { ...e });
}
// ../../node_modules/react-day-picker/dist/esm/components/Months.js
function rc(e) {
	return t.createElement("div", { ...e });
}
// ../../node_modules/react-day-picker/dist/esm/useDayPicker.js
var ic = n(void 0);
function ac() {
	let e = i(ic);
	if (e === void 0) throw Error("useDayPicker() must be used within a custom component.");
	return e;
}
// ../../node_modules/react-day-picker/dist/esm/components/MonthsDropdown.js
function oc(e) {
	let { components: n } = ac();
	return t.createElement(n.Dropdown, { ...e });
}
// ../../node_modules/react-day-picker/dist/esm/components/Nav.js
function sc(e) {
	let { onPreviousClick: n, onNextClick: i, previousMonth: a, nextMonth: o, ...s } = e, { components: c, classNames: l, labels: { labelPrevious: u, labelNext: d } } = ac(), f = r((e) => {
		o && i?.(e);
	}, [o, i]), p = r((e) => {
		a && n?.(e);
	}, [a, n]);
	return t.createElement("nav", { ...s }, t.createElement(c.PreviousMonthButton, {
		type: "button",
		className: l[q.PreviousMonthButton],
		tabIndex: a ? void 0 : -1,
		"aria-disabled": !a || void 0,
		"aria-label": u(a),
		onClick: p
	}, t.createElement(c.Chevron, {
		disabled: !a || void 0,
		className: l[q.Chevron],
		orientation: "left"
	})), t.createElement(c.NextMonthButton, {
		type: "button",
		className: l[q.NextMonthButton],
		tabIndex: o ? void 0 : -1,
		"aria-disabled": !o || void 0,
		"aria-label": d(o),
		onClick: f
	}, t.createElement(c.Chevron, {
		disabled: !o || void 0,
		orientation: "right",
		className: l[q.Chevron]
	})));
}
// ../../node_modules/react-day-picker/dist/esm/components/NextMonthButton.js
function cc(e) {
	let { components: n } = ac();
	return t.createElement(n.Button, { ...e });
}
// ../../node_modules/react-day-picker/dist/esm/components/Option.js
function lc(e) {
	return t.createElement("option", { ...e });
}
// ../../node_modules/react-day-picker/dist/esm/components/PreviousMonthButton.js
function uc(e) {
	let { components: n } = ac();
	return t.createElement(n.Button, { ...e });
}
// ../../node_modules/react-day-picker/dist/esm/components/Root.js
function dc(e) {
	let { rootRef: n, ...r } = e;
	return t.createElement("div", {
		...r,
		ref: n
	});
}
// ../../node_modules/react-day-picker/dist/esm/components/Select.js
function el(e) {
	return t.createElement("select", { ...e });
}
// ../../node_modules/react-day-picker/dist/esm/components/Week.js
function tl(e) {
	let { week: n, ...r } = e;
	return t.createElement("tr", { ...r });
}
// ../../node_modules/react-day-picker/dist/esm/components/Weekday.js
function nl(e) {
	return t.createElement("th", { ...e });
}
// ../../node_modules/react-day-picker/dist/esm/components/Weekdays.js
function rl(e) {
	return t.createElement("thead", { "aria-hidden": !0 }, t.createElement("tr", { ...e }));
}
// ../../node_modules/react-day-picker/dist/esm/components/WeekNumber.js
function il(e) {
	let { week: n, ...r } = e;
	return t.createElement("th", { ...r });
}
// ../../node_modules/react-day-picker/dist/esm/components/WeekNumberHeader.js
function al(e) {
	return t.createElement("th", { ...e });
}
// ../../node_modules/react-day-picker/dist/esm/components/Weeks.js
function ol(e) {
	return t.createElement("tbody", { ...e });
}
// ../../node_modules/react-day-picker/dist/esm/components/YearsDropdown.js
function sl(e) {
	let { components: n } = ac();
	return t.createElement(n.Dropdown, { ...e });
}
// ../../node_modules/react-day-picker/dist/esm/components/custom-components.js
var cl = /* @__PURE__ */ e({
	Button: () => is,
	CaptionLabel: () => as,
	Chevron: () => os,
	Day: () => ss,
	DayButton: () => cs,
	Dropdown: () => ls,
	DropdownNav: () => us,
	Footer: () => ds,
	Month: () => ec,
	MonthCaption: () => tc,
	MonthGrid: () => nc,
	Months: () => rc,
	MonthsDropdown: () => oc,
	Nav: () => sc,
	NextMonthButton: () => cc,
	Option: () => lc,
	PreviousMonthButton: () => uc,
	Root: () => dc,
	Select: () => el,
	Week: () => tl,
	WeekNumber: () => il,
	WeekNumberHeader: () => al,
	Weekday: () => nl,
	Weekdays: () => rl,
	Weeks: () => ol,
	YearsDropdown: () => sl
});
// ../../node_modules/react-day-picker/dist/esm/utils/rangeIncludesDate.js
function Z(e, t, n = !1, r = K) {
	let { from: i, to: a } = e, { differenceInCalendarDays: o, isSameDay: s } = r;
	return i && a ? (o(a, i) < 0 && ([i, a] = [a, i]), o(t, i) >= +!!n && o(a, t) >= +!!n) : !n && a ? s(a, t) : !n && i ? s(i, t) : !1;
}
// ../../node_modules/react-day-picker/dist/esm/utils/typeguards.js
function ll(e) {
	return !!(e && typeof e == "object" && "before" in e && "after" in e);
}
function ul(e) {
	return !!(e && typeof e == "object" && "from" in e);
}
function dl(e) {
	return !!(e && typeof e == "object" && "after" in e);
}
function eu(e) {
	return !!(e && typeof e == "object" && "before" in e);
}
function tu(e) {
	return !!(e && typeof e == "object" && "dayOfWeek" in e);
}
function nu(e, t) {
	return Array.isArray(e) && e.every(t.isDate);
}
// ../../node_modules/react-day-picker/dist/esm/utils/dateMatchModifiers.js
function Q(e, t, n = K) {
	let r = Array.isArray(t) ? t : [t], { isSameDay: i, differenceInCalendarDays: a, isAfter: o } = n;
	return r.some((t) => {
		if (typeof t == "boolean") return t;
		if (n.isDate(t)) return i(e, t);
		if (nu(t, n)) return t.includes(e);
		if (ul(t)) return Z(t, e, !1, n);
		if (tu(t)) return Array.isArray(t.dayOfWeek) ? t.dayOfWeek.includes(e.getDay()) : t.dayOfWeek === e.getDay();
		if (ll(t)) {
			let n = a(t.before, e), r = a(t.after, e), i = n > 0, s = r < 0;
			return o(t.before, t.after) ? s && i : i || s;
		}
		return dl(t) ? a(e, t.after) > 0 : eu(t) ? a(t.before, e) > 0 : typeof t == "function" && t(e);
	});
}
// ../../node_modules/react-day-picker/dist/esm/helpers/createGetModifiers.js
function ru(e, t, n, r, i) {
	let { disabled: a, hidden: o, modifiers: s, showOutsideDays: c, broadcastCalendar: l, today: u } = t, { isSameDay: d, isSameMonth: f, startOfMonth: p, isBefore: m, endOfMonth: h, isAfter: g } = i, _ = n && p(n), v = r && h(r), y = {
		[J.focused]: [],
		[J.outside]: [],
		[J.disabled]: [],
		[J.hidden]: [],
		[J.today]: []
	}, b = {};
	for (let t of e) {
		let { date: e, displayMonth: n } = t, r = !(!n || f(e, n)), p = !!(_ && m(e, _)), h = !!(v && g(e, v)), x = !!(a && Q(e, a, i)), S = !!(o && Q(e, o, i)) || p || h || !l && !c && r || l && c === !1 && r, C = d(e, u ?? i.today());
		r && y.outside.push(t), x && y.disabled.push(t), S && y.hidden.push(t), C && y.today.push(t), s && Object.keys(s).forEach((n) => {
			let r = s?.[n];
			r && Q(e, r, i) && (b[n] ? b[n].push(t) : b[n] = [t]);
		});
	}
	return (e) => {
		let t = {
			[J.focused]: !1,
			[J.disabled]: !1,
			[J.hidden]: !1,
			[J.outside]: !1,
			[J.today]: !1
		}, n = {};
		for (let n in y) t[n] = y[n].some((t) => t === e);
		for (let t in b) n[t] = b[t].some((t) => t === e);
		return {
			...t,
			...n
		};
	};
}
// ../../node_modules/react-day-picker/dist/esm/helpers/getClassNamesForModifiers.js
function iu(e, t, n = {}) {
	return Object.entries(e).filter(([, e]) => e === !0).reduce((e, [r]) => (n[r] ? e.push(n[r]) : t[J[r]] ? e.push(t[J[r]]) : t[Y[r]] && e.push(t[Y[r]]), e), [t[q.Day]]);
}
// ../../node_modules/react-day-picker/dist/esm/helpers/getDataAttributes.js
function au(e) {
	let t = {
		"data-mode": e.mode ?? void 0,
		"data-required": "required" in e ? e.required : void 0,
		"data-multiple-months": e.numberOfMonths && e.numberOfMonths > 1 || void 0,
		"data-week-numbers": e.showWeekNumber || void 0,
		"data-broadcast-calendar": e.broadcastCalendar || void 0,
		"data-nav-layout": e.navLayout || void 0
	};
	return Object.entries(e).forEach(([e, n]) => {
		e.startsWith("data-") && (t[e] = n);
	}), t;
}
// ../../node_modules/react-day-picker/dist/esm/helpers/getDefaultClassNames.js
function ou() {
	let e = {};
	for (let t in q) e[q[t]] = `rdp-${q[t]}`;
	for (let t in J) e[J[t]] = `rdp-${J[t]}`;
	for (let t in Y) e[Y[t]] = `rdp-${Y[t]}`;
	for (let t in X) e[X[t]] = `rdp-${X[t]}`;
	return e;
}
// ../../node_modules/react-day-picker/dist/esm/formatters/formatCaption.js
function su(e, t, n) {
	return (n ?? new G(t)).formatMonthYear(e);
}
var cu = su;
// ../../node_modules/react-day-picker/dist/esm/formatters/formatDay.js
function lu(e, t, n) {
	return (n ?? new G(t)).format(e, "d");
}
// ../../node_modules/react-day-picker/dist/esm/formatters/formatMonthDropdown.js
function uu(e, t = K) {
	return t.format(e, "LLLL");
}
// ../../node_modules/react-day-picker/dist/esm/formatters/formatWeekdayName.js
function du(e, t, n) {
	return (n ?? new G(t)).format(e, "cccccc");
}
// ../../node_modules/react-day-picker/dist/esm/formatters/formatWeekNumber.js
function ed(e, t = K) {
	return e < 10 ? t.formatNumber(`0${e.toLocaleString()}`) : t.formatNumber(`${e.toLocaleString()}`);
}
// ../../node_modules/react-day-picker/dist/esm/formatters/formatWeekNumberHeader.js
function td() {
	return "";
}
// ../../node_modules/react-day-picker/dist/esm/formatters/formatYearDropdown.js
function nd(e, t = K) {
	return t.format(e, "yyyy");
}
var rd = nd, id = /* @__PURE__ */ e({
	formatCaption: () => su,
	formatDay: () => lu,
	formatMonthCaption: () => cu,
	formatMonthDropdown: () => uu,
	formatWeekNumber: () => ed,
	formatWeekNumberHeader: () => td,
	formatWeekdayName: () => du,
	formatYearCaption: () => rd,
	formatYearDropdown: () => nd
});
// ../../node_modules/react-day-picker/dist/esm/helpers/getMonthOptions.js
function ad(e, t, n, r, i) {
	let { startOfMonth: a, startOfYear: o, endOfYear: s, eachMonthOfInterval: c, getMonth: l } = i;
	return c({
		start: o(e),
		end: s(e)
	}).map((e) => {
		let o = r.formatMonthDropdown(e, i);
		return {
			value: l(e),
			label: o,
			disabled: t && e < a(t) || n && e > a(n) || !1
		};
	});
}
// ../../node_modules/react-day-picker/dist/esm/helpers/getStyleForModifiers.js
function od(e, t = {}, n = {}) {
	let r = { ...t?.[q.Day] };
	return Object.entries(e).filter(([, e]) => e === !0).forEach(([e]) => {
		r = {
			...r,
			...n?.[e]
		};
	}), r;
}
// ../../node_modules/react-day-picker/dist/esm/helpers/getWeekdays.js
function sd(e, t, n) {
	let r = e.today(), i = n ? e.startOfBroadcastWeek(r, e) : t ? e.startOfISOWeek(r) : e.startOfWeek(r), a = [];
	for (let t = 0; t < 7; t++) {
		let n = e.addDays(i, t);
		a.push(n);
	}
	return a;
}
// ../../node_modules/react-day-picker/dist/esm/helpers/getYearOptions.js
function cd(e, t, n, r, i = !1) {
	if (!e || !t) return;
	let { startOfYear: a, endOfYear: o, eachYearOfInterval: s, getYear: c } = r, l = s({
		start: a(e),
		end: o(t)
	});
	return i && l.reverse(), l.map((e) => {
		let t = n.formatYearDropdown(e, r);
		return {
			value: c(e),
			label: t,
			disabled: !1
		};
	});
}
// ../../node_modules/react-day-picker/dist/esm/labels/labelDayButton.js
function ld(e, t, n, r) {
	let i = (r ?? new G(n)).format(e, "PPPP");
	return t.today && (i = `Today, ${i}`), t.selected && (i = `${i}, selected`), i;
}
var ud = ld;
// ../../node_modules/react-day-picker/dist/esm/labels/labelGrid.js
function dd(e, t, n) {
	return (n ?? new G(t)).formatMonthYear(e);
}
var ef = dd;
// ../../node_modules/react-day-picker/dist/esm/labels/labelGridcell.js
function tf(e, t, n, r) {
	let i = (r ?? new G(n)).format(e, "PPPP");
	return t?.today && (i = `Today, ${i}`), i;
}
// ../../node_modules/react-day-picker/dist/esm/labels/labelMonthDropdown.js
function nf(e) {
	return "Choose the Month";
}
// ../../node_modules/react-day-picker/dist/esm/labels/labelNav.js
function rf() {
	return "";
}
// ../../node_modules/react-day-picker/dist/esm/labels/labelNext.js
function af(e) {
	return "Go to the Next Month";
}
// ../../node_modules/react-day-picker/dist/esm/labels/labelPrevious.js
function of(e) {
	return "Go to the Previous Month";
}
// ../../node_modules/react-day-picker/dist/esm/labels/labelWeekday.js
function sf(e, t, n) {
	return (n ?? new G(t)).format(e, "cccc");
}
// ../../node_modules/react-day-picker/dist/esm/labels/labelWeekNumber.js
function cf(e, t) {
	return `Week ${e}`;
}
// ../../node_modules/react-day-picker/dist/esm/labels/labelWeekNumberHeader.js
function lf(e) {
	return "Week Number";
}
// ../../node_modules/react-day-picker/dist/esm/labels/labelYearDropdown.js
function uf(e) {
	return "Choose the Year";
}
// ../../node_modules/react-day-picker/dist/esm/labels/index.js
var df = /* @__PURE__ */ e({
	labelCaption: () => ef,
	labelDay: () => ud,
	labelDayButton: () => ld,
	labelGrid: () => dd,
	labelGridcell: () => tf,
	labelMonthDropdown: () => nf,
	labelNav: () => rf,
	labelNext: () => af,
	labelPrevious: () => of,
	labelWeekNumber: () => cf,
	labelWeekNumberHeader: () => lf,
	labelWeekday: () => sf,
	labelYearDropdown: () => uf
}), ep = (e) => e instanceof HTMLElement ? e : null, tp = (e) => [...e.querySelectorAll("[data-animated-month]") ?? []], np = (e) => ep(e.querySelector("[data-animated-month]")), rp = (e) => ep(e.querySelector("[data-animated-caption]")), ip = (e) => ep(e.querySelector("[data-animated-weeks]")), ap = (e) => ep(e.querySelector("[data-animated-nav]")), op = (e) => ep(e.querySelector("[data-animated-weekdays]"));
function sp(e, t, { classNames: n, months: r, focused: i, dateLib: a }) {
	let s = c(null), l = c(r), u = c(!1);
	o(() => {
		let o = l.current;
		if (l.current = r, !t || !e.current || !(e.current instanceof HTMLElement) || r.length === 0 || o.length === 0 || r.length !== o.length) return;
		let c = a.isSameMonth(r[0].date, o[0].date), d = a.isAfter(r[0].date, o[0].date), f = d ? n[X.caption_after_enter] : n[X.caption_before_enter], p = d ? n[X.weeks_after_enter] : n[X.weeks_before_enter], m = s.current, h = e.current.cloneNode(!0);
		if (h instanceof HTMLElement ? (tp(h).forEach((e) => {
			if (!(e instanceof HTMLElement)) return;
			let t = np(e);
			t && e.contains(t) && e.removeChild(t);
			let n = rp(e);
			n && n.classList.remove(f);
			let r = ip(e);
			r && r.classList.remove(p);
		}), s.current = h) : s.current = null, u.current || c || i) return;
		let g = m instanceof HTMLElement ? tp(m) : [], _ = tp(e.current);
		if (_?.every((e) => e instanceof HTMLElement) && g && g.every((e) => e instanceof HTMLElement)) {
			u.current = !0;
			let t = [];
			e.current.style.isolation = "isolate";
			let r = ap(e.current);
			r && (r.style.zIndex = "1"), _.forEach((i, a) => {
				let o = g[a];
				if (!o) return;
				i.style.position = "relative", i.style.overflow = "hidden";
				let s = rp(i);
				s && s.classList.add(f);
				let c = ip(i);
				c && c.classList.add(p);
				let l = () => {
					u.current = !1, e.current && (e.current.style.isolation = ""), r && (r.style.zIndex = ""), s && s.classList.remove(f), c && c.classList.remove(p), i.style.position = "", i.style.overflow = "", i.contains(o) && i.removeChild(o);
				};
				t.push(l), o.style.pointerEvents = "none", o.style.position = "absolute", o.style.overflow = "hidden", o.setAttribute("aria-hidden", "true");
				let m = op(o);
				m && (m.style.opacity = "0");
				let h = rp(o);
				h && (h.classList.add(d ? n[X.caption_before_exit] : n[X.caption_after_exit]), h.addEventListener("animationend", l));
				let _ = ip(o);
				_ && _.classList.add(d ? n[X.weeks_before_exit] : n[X.weeks_after_exit]), i.insertBefore(o, i.firstChild);
			});
		}
	});
}
// ../../node_modules/react-day-picker/dist/esm/helpers/getDates.js
function cp(e, t, n, r) {
	let i = e[0], a = e[e.length - 1], { ISOWeek: o, fixedWeeks: s, broadcastCalendar: c } = n ?? {}, { addDays: l, differenceInCalendarDays: u, differenceInCalendarMonths: d, endOfBroadcastWeek: f, endOfISOWeek: p, endOfMonth: m, endOfWeek: h, isAfter: g, startOfBroadcastWeek: _, startOfISOWeek: v, startOfWeek: y } = r, b = c ? _(i, r) : o ? v(i) : y(i), x = u(c ? f(a) : o ? p(m(a)) : h(m(a)), b), S = d(a, i) + 1, C = [];
	for (let e = 0; e <= x; e++) {
		let n = l(b, e);
		if (t && g(n, t)) break;
		C.push(n);
	}
	let w = (c ? 35 : 42) * S;
	if (s && C.length < w) {
		let e = w - C.length;
		for (let t = 0; t < e; t++) {
			let e = l(C[C.length - 1], 1);
			C.push(e);
		}
	}
	return C;
}
// ../../node_modules/react-day-picker/dist/esm/helpers/getDays.js
function lp(e) {
	let t = [];
	return e.reduce((e, n) => {
		let r = n.weeks.reduce((e, t) => e.concat(t.days.slice()), t.slice());
		return e.concat(r.slice());
	}, t.slice());
}
// ../../node_modules/react-day-picker/dist/esm/helpers/getDisplayMonths.js
function up(e, t, n, r) {
	let { numberOfMonths: i = 1 } = n, a = [];
	for (let n = 0; n < i; n++) {
		let i = r.addMonths(e, n);
		if (t && i > t) break;
		a.push(i);
	}
	return a;
}
// ../../node_modules/react-day-picker/dist/esm/helpers/getInitialMonth.js
function dp(e, t, n, r) {
	let { month: i, defaultMonth: a, today: o = r.today(), numberOfMonths: s = 1 } = e, c = i || a || o, { differenceInCalendarMonths: l, addMonths: u, startOfMonth: d } = r;
	return n && l(n, c) < s - 1 && (c = u(n, -1 * (s - 1))), t && l(c, t) < 0 && (c = t), d(c);
}
// ../../node_modules/react-day-picker/dist/esm/helpers/getMonths.js
function em(e, t, n, r) {
	let { addDays: i, endOfBroadcastWeek: a, endOfISOWeek: o, endOfMonth: s, endOfWeek: c, getISOWeek: l, getWeek: u, startOfBroadcastWeek: d, startOfISOWeek: f, startOfWeek: p } = r, m = e.reduce((e, m) => {
		let h = n.broadcastCalendar ? d(m, r) : n.ISOWeek ? f(m) : p(m), g = n.broadcastCalendar ? a(m) : n.ISOWeek ? o(s(m)) : c(s(m)), _ = t.filter((e) => e >= h && e <= g), v = n.broadcastCalendar ? 35 : 42;
		if (n.fixedWeeks && _.length < v) {
			let e = t.filter((e) => {
				let t = v - _.length;
				return e > g && e <= i(g, t);
			});
			_.push(...e);
		}
		let y = new ns(m, _.reduce((e, t) => {
			let i = n.ISOWeek ? l(t) : u(t), a = e.find((e) => e.weekNumber === i), o = new ts(t, m, r);
			return a ? a.days.push(o) : e.push(new rs(i, [o])), e;
		}, []));
		return e.push(y), e;
	}, []);
	return n.reverseMonths ? m.reverse() : m;
}
// ../../node_modules/react-day-picker/dist/esm/helpers/getNavMonth.js
function tm(e, t) {
	let { startMonth: n, endMonth: r } = e, { startOfYear: i, startOfDay: a, startOfMonth: o, endOfMonth: s, addYears: c, endOfYear: l, newDate: u, today: d } = t, { fromYear: f, toYear: p, fromMonth: m, toMonth: h } = e;
	!n && m && (n = m), !n && f && (n = t.newDate(f, 0, 1)), !r && h && (r = h), !r && p && (r = u(p, 11, 31));
	let g = e.captionLayout === "dropdown" || e.captionLayout === "dropdown-years";
	return n ? n = o(n) : f ? n = u(f, 0, 1) : !n && g && (n = i(c(e.today ?? d(), -100))), r ? r = s(r) : p ? r = u(p, 11, 31) : !r && g && (r = l(e.today ?? d())), [n && a(n), r && a(r)];
}
// ../../node_modules/react-day-picker/dist/esm/helpers/getNextMonth.js
function nm(e, t, n, r) {
	if (n.disableNavigation) return;
	let { pagedNavigation: i, numberOfMonths: a = 1 } = n, { startOfMonth: o, addMonths: s, differenceInCalendarMonths: c } = r, l = i ? a : 1, u = o(e);
	if (!t || !(c(t, e) < a)) return s(u, l);
}
// ../../node_modules/react-day-picker/dist/esm/helpers/getPreviousMonth.js
function rm(e, t, n, r) {
	if (n.disableNavigation) return;
	let { pagedNavigation: i, numberOfMonths: a } = n, { startOfMonth: o, addMonths: s, differenceInCalendarMonths: c } = r, l = i ? a ?? 1 : 1, u = o(e);
	if (!t || !(c(u, t) <= 0)) return s(u, -l);
}
// ../../node_modules/react-day-picker/dist/esm/helpers/useControlledValue.js
function im(e, t) {
	let [n, r] = l(e);
	return [t === void 0 ? n : t, r];
}
// ../../node_modules/react-day-picker/dist/esm/useCalendar.js
function am(e, t) {
	let [n, r] = tm(e, t), { startOfMonth: i, endOfMonth: o } = t, s = dp(e, n, r, t), [c, l] = im(s, e.month ? s : void 0);
	a(() => {
		let i = dp(e, n, r, t);
		l(i);
	}, [e.timeZone]);
	let u = up(c, r, e, t), d = em(u, cp(u, e.endMonth ? o(e.endMonth) : void 0, e, t), e, t), f = d.reduce((e, t) => e.concat(t.weeks.slice()), [].slice()), p = lp(d), m = rm(c, n, e, t), h = nm(c, r, e, t), { disableNavigation: g, onMonthChange: _ } = e, v = (e) => f.some((t) => t.days.some((t) => t.isEqualTo(e))), y = (e) => {
		if (g) return;
		let t = i(e);
		n && t < i(n) && (t = i(n)), r && t > i(r) && (t = i(r)), l(t), _?.(t);
	};
	return {
		months: d,
		weeks: f,
		days: p,
		navStart: n,
		navEnd: r,
		previousMonth: m,
		nextMonth: h,
		goToMonth: y,
		goToDay: (e) => {
			v(e) || y(e.date);
		}
	};
}
// ../../node_modules/react-day-picker/dist/esm/helpers/calculateFocusTarget.js
var $;
{
	let e = $ ||= {};
	e[e.Today = 0] = "Today", e[e.Selected = 1] = "Selected", e[e.LastFocused = 2] = "LastFocused", e[e.FocusedModifier = 3] = "FocusedModifier";
}
function om(e) {
	return !e[J.disabled] && !e[J.hidden] && !e[J.outside];
}
function sm(e, t, n, r) {
	let i, a = -1;
	for (let o of e) {
		let e = t(o);
		om(e) && (e[J.focused] && a < $.FocusedModifier ? (i = o, a = $.FocusedModifier) : r?.isEqualTo(o) && a < $.LastFocused ? (i = o, a = $.LastFocused) : n(o.date) && a < $.Selected ? (i = o, a = $.Selected) : e[J.today] && a < $.Today && (i = o, a = $.Today));
	}
	return i ||= e.find((e) => om(t(e)));
}
// ../../node_modules/react-day-picker/dist/esm/helpers/getFocusableDate.js
function cm(e, t, n, r, i, a, o) {
	let { ISOWeek: s, broadcastCalendar: c } = a, { addDays: l, addMonths: u, addWeeks: d, addYears: f, endOfBroadcastWeek: p, endOfISOWeek: m, endOfWeek: h, max: g, min: _, startOfBroadcastWeek: v, startOfISOWeek: y, startOfWeek: b } = o, x = {
		day: l,
		week: d,
		month: u,
		year: f,
		startOfWeek: (e) => c ? v(e, o) : s ? y(e) : b(e),
		endOfWeek: (e) => c ? p(e) : s ? m(e) : h(e)
	}[e](n, t === "after" ? 1 : -1);
	return t === "before" && r ? x = g([r, x]) : t === "after" && i && (x = _([i, x])), x;
}
// ../../node_modules/react-day-picker/dist/esm/helpers/getNextFocus.js
function lm(e, t, n, r, i, a, o, s = 0) {
	if (s > 365) return;
	let c = cm(e, t, n.date, r, i, a, o), l = !!(a.disabled && Q(c, a.disabled, o)), u = !!(a.hidden && Q(c, a.hidden, o)), d = new ts(c, c, o);
	return !l && !u ? d : lm(e, t, d, r, i, a, o, s + 1);
}
// ../../node_modules/react-day-picker/dist/esm/useFocus.js
function um(e, t, n, r, i) {
	let { autoFocus: a } = e, [o, s] = l(), c = sm(t.days, n, r || (() => !1), o), [u, d] = l(a ? c : void 0);
	return {
		isFocusTarget: (e) => !!c?.isEqualTo(e),
		setFocused: d,
		focused: u,
		blur: () => {
			s(u), d(void 0);
		},
		moveFocus: (n, r) => {
			if (!u) return;
			let a = lm(n, r, u, t.navStart, t.navEnd, e, i);
			a && (!e.disableNavigation || t.days.some((e) => e.isEqualTo(a))) && (t.goToDay(a), d(a));
		}
	};
}
// ../../node_modules/react-day-picker/dist/esm/selection/useMulti.js
function dm(e, t) {
	let { selected: n, required: r, onSelect: i } = e, [a, o] = im(n, i ? n : void 0), s = i ? n : a, { isSameDay: c } = t, l = (e) => s?.some((t) => c(t, e)) ?? !1, { min: u, max: d } = e;
	return {
		selected: s,
		select: (e, t, n) => {
			let a = [...s ?? []];
			if (l(e)) {
				if (s?.length === u || r && s?.length === 1) return;
				a = s?.filter((t) => !c(t, e));
			} else a = s?.length === d ? [e] : [...a, e];
			return i || o(a), i?.(a, e, t, n), a;
		},
		isSelected: l
	};
}
// ../../node_modules/react-day-picker/dist/esm/utils/addToRange.js
function eh(e, t, n = 0, r = 0, i = !1, a = K) {
	let { from: o, to: s } = t || {}, { isSameDay: c, isAfter: l, isBefore: u } = a, d;
	if (!o && !s) d = {
		from: e,
		to: n > 0 ? void 0 : e
	};
	else if (o && !s) d = c(o, e) ? n === 0 ? {
		from: o,
		to: e
	} : i ? {
		from: o,
		to: void 0
	} : void 0 : u(e, o) ? {
		from: e,
		to: o
	} : {
		from: o,
		to: e
	};
	else if (o && s) {
		if (c(o, e) && c(s, e)) d = i ? {
			from: o,
			to: s
		} : void 0;
		else if (c(o, e)) d = {
			from: o,
			to: n > 0 ? void 0 : e
		};
		else if (c(s, e)) d = {
			from: e,
			to: n > 0 ? void 0 : e
		};
		else if (u(e, o)) d = {
			from: e,
			to: s
		};
		else if (l(e, o)) d = {
			from: o,
			to: e
		};
		else if (l(e, s)) d = {
			from: o,
			to: e
		};
		else throw Error("Invalid range");
	}
	if (d?.from && d?.to) {
		let t = a.differenceInCalendarDays(d.to, d.from);
		(r > 0 && t > r || n > 1 && t < n) && (d = {
			from: e,
			to: void 0
		});
	}
	return d;
}
// ../../node_modules/react-day-picker/dist/esm/utils/rangeContainsDayOfWeek.js
function th(e, t, n = K) {
	let r = Array.isArray(t) ? t : [t], i = e.from, a = n.differenceInCalendarDays(e.to, e.from), o = Math.min(a, 6);
	for (let e = 0; e <= o; e++) {
		if (r.includes(i.getDay())) return !0;
		i = n.addDays(i, 1);
	}
	return !1;
}
// ../../node_modules/react-day-picker/dist/esm/utils/rangeOverlaps.js
function nh(e, t, n = K) {
	return Z(e, t.from, !1, n) || Z(e, t.to, !1, n) || Z(t, e.from, !1, n) || Z(t, e.to, !1, n);
}
// ../../node_modules/react-day-picker/dist/esm/utils/rangeContainsModifiers.js
function rh(e, t, n = K) {
	let r = Array.isArray(t) ? t : [t];
	if (r.filter((e) => typeof e != "function").some((t) => typeof t == "boolean" ? t : n.isDate(t) ? Z(e, t, !1, n) : nu(t, n) ? t.some((t) => Z(e, t, !1, n)) : ul(t) ? t.from && t.to ? nh(e, {
		from: t.from,
		to: t.to
	}, n) : !1 : tu(t) ? th(e, t.dayOfWeek, n) : ll(t) ? n.isAfter(t.before, t.after) ? nh(e, {
		from: n.addDays(t.after, 1),
		to: n.addDays(t.before, -1)
	}, n) : Q(e.from, t, n) || Q(e.to, t, n) : dl(t) || eu(t) ? Q(e.from, t, n) || Q(e.to, t, n) : !1)) return !0;
	let i = r.filter((e) => typeof e == "function");
	if (i.length) {
		let t = e.from, r = n.differenceInCalendarDays(e.to, e.from);
		for (let e = 0; e <= r; e++) {
			if (i.some((e) => e(t))) return !0;
			t = n.addDays(t, 1);
		}
	}
	return !1;
}
// ../../node_modules/react-day-picker/dist/esm/selection/useRange.js
function ih(e, t) {
	let { disabled: n, excludeDisabled: r, selected: i, required: a, onSelect: o } = e, [s, c] = im(i, o ? i : void 0), l = o ? i : s;
	return {
		selected: l,
		select: (i, s, u) => {
			let { min: d, max: f } = e, p = i ? eh(i, l, d, f, a, t) : void 0;
			return r && n && p?.from && p.to && rh({
				from: p.from,
				to: p.to
			}, n, t) && (p.from = i, p.to = void 0), o || c(p), o?.(p, i, s, u), p;
		},
		isSelected: (e) => l && Z(l, e, !1, t)
	};
}
// ../../node_modules/react-day-picker/dist/esm/selection/useSingle.js
function ah(e, t) {
	let { selected: n, required: r, onSelect: i } = e, [a, o] = im(n, i ? n : void 0), s = i ? n : a, { isSameDay: c } = t;
	return {
		selected: s,
		select: (e, t, n) => {
			let a = e;
			return !r && s && s && c(e, s) && (a = void 0), i || o(a), i?.(a, e, t, n), a;
		},
		isSelected: (e) => s ? c(s, e) : !1
	};
}
// ../../node_modules/react-day-picker/dist/esm/useSelection.js
function oh(e, t) {
	let n = ah(e, t), r = dm(e, t), i = ih(e, t);
	switch (e.mode) {
		case "single": return n;
		case "multiple": return r;
		case "range": return i;
	}
}
// ../../node_modules/react-day-picker/dist/esm/DayPicker.js
function sh(e) {
	let n = e;
	n.timeZone && ((n = { ...e }).today && (n.today = new B(n.today, n.timeZone)), n.month && (n.month = new B(n.month, n.timeZone)), n.defaultMonth && (n.defaultMonth = new B(n.defaultMonth, n.timeZone)), n.startMonth && (n.startMonth = new B(n.startMonth, n.timeZone)), n.endMonth && (n.endMonth = new B(n.endMonth, n.timeZone)), n.mode === "single" && n.selected ? n.selected = new B(n.selected, n.timeZone) : n.mode === "multiple" && n.selected ? n.selected = n.selected?.map((e) => new B(e, n.timeZone)) : n.mode === "range" && n.selected && (n.selected = {
		from: n.selected.from ? new B(n.selected.from, n.timeZone) : void 0,
		to: n.selected.to ? new B(n.selected.to, n.timeZone) : void 0
	}));
	let { components: i, formatters: a, labels: o, dateLib: l, locale: u, classNames: d } = s(() => {
		var e;
		let t = {
			...ni,
			...n.locale
		};
		return {
			dateLib: new G({
				locale: t,
				weekStartsOn: n.broadcastCalendar ? 1 : n.weekStartsOn,
				firstWeekContainsDate: n.firstWeekContainsDate,
				useAdditionalWeekYearTokens: n.useAdditionalWeekYearTokens,
				useAdditionalDayOfYearTokens: n.useAdditionalDayOfYearTokens,
				timeZone: n.timeZone,
				numerals: n.numerals
			}, n.dateLib),
			components: function(e) {
				return {
					...cl,
					...e
				};
			}(n.components),
			formatters: ((e = n.formatters)?.formatMonthCaption && !e.formatCaption && (e.formatCaption = e.formatMonthCaption), e?.formatYearCaption && !e.formatYearDropdown && (e.formatYearDropdown = e.formatYearCaption), {
				...id,
				...e
			}),
			labels: {
				...df,
				...n.labels
			},
			locale: t,
			classNames: {
				...ou(),
				...n.classNames
			}
		};
	}, [
		n.locale,
		n.broadcastCalendar,
		n.weekStartsOn,
		n.firstWeekContainsDate,
		n.useAdditionalWeekYearTokens,
		n.useAdditionalDayOfYearTokens,
		n.timeZone,
		n.numerals,
		n.dateLib,
		n.components,
		n.formatters,
		n.labels,
		n.classNames
	]), { captionLayout: f, mode: p, navLayout: m, numberOfMonths: h = 1, onDayBlur: g, onDayClick: _, onDayFocus: v, onDayKeyDown: y, onDayMouseEnter: b, onDayMouseLeave: x, onNextClick: S, onPrevClick: C, showWeekNumber: w, styles: T } = n, { formatCaption: E, formatDay: D, formatMonthDropdown: O, formatWeekNumber: k, formatWeekNumberHeader: A, formatWeekdayName: ee, formatYearDropdown: te } = a, j = am(n, l), { days: ne, months: re, navStart: M, navEnd: N, previousMonth: P, nextMonth: F, goToMonth: I } = j, ie = ru(ne, n, M, N, l), { isSelected: ae, select: L, selected: R } = oh(n, l) ?? {}, { blur: oe, focused: se, isFocusTarget: ce, moveFocus: le, setFocused: z } = um(n, j, ie, ae ?? (() => !1), l), { labelDayButton: ue, labelGridcell: de, labelGrid: et, labelMonthDropdown: tt, labelNav: nt, labelPrevious: V, labelNext: H, labelWeekday: rt, labelWeekNumber: it, labelWeekNumberHeader: at, labelYearDropdown: ot } = o, st = s(() => sd(l, n.ISOWeek), [l, n.ISOWeek]), ct = p !== void 0 || _ !== void 0, lt = r(() => {
		P && (I(P), C?.(P));
	}, [
		P,
		I,
		C
	]), ut = r(() => {
		F && (I(F), S?.(F));
	}, [
		I,
		F,
		S
	]), dt = r((e, t) => (n) => {
		n.preventDefault(), n.stopPropagation(), z(e), L?.(e.date, t, n), _?.(e.date, t, n);
	}, [
		L,
		_,
		z
	]), en = r((e, t) => (n) => {
		z(e), v?.(e.date, t, n);
	}, [v, z]), tn = r((e, t) => (n) => {
		oe(), g?.(e.date, t, n);
	}, [oe, g]), nn = r((e, t) => (r) => {
		let i = {
			ArrowLeft: [r.shiftKey ? "month" : "day", n.dir === "rtl" ? "after" : "before"],
			ArrowRight: [r.shiftKey ? "month" : "day", n.dir === "rtl" ? "before" : "after"],
			ArrowDown: [r.shiftKey ? "year" : "week", "after"],
			ArrowUp: [r.shiftKey ? "year" : "week", "before"],
			PageUp: [r.shiftKey ? "year" : "month", "before"],
			PageDown: [r.shiftKey ? "year" : "month", "after"],
			Home: ["startOfWeek", "before"],
			End: ["endOfWeek", "after"]
		};
		if (i[r.key]) {
			r.preventDefault(), r.stopPropagation();
			let [e, t] = i[r.key];
			le(e, t);
		}
		y?.(e.date, t, r);
	}, [
		le,
		y,
		n.dir
	]), rn = r((e, t) => (n) => {
		b?.(e.date, t, n);
	}, [b]), an = r((e, t) => (n) => {
		x?.(e.date, t, n);
	}, [x]), on = r((e) => (t) => {
		let n = Number(t.target.value), r = l.setMonth(l.startOfMonth(e), n);
		I(r);
	}, [l, I]), sn = r((e) => (t) => {
		let n = Number(t.target.value), r = l.setYear(l.startOfMonth(e), n);
		I(r);
	}, [l, I]), { className: cn, style: ln } = s(() => ({
		className: [d[q.Root], n.className].filter(Boolean).join(" "),
		style: {
			...T?.[q.Root],
			...n.style
		}
	}), [
		d,
		n.className,
		n.style,
		T
	]), un = au(n), dn = c(null);
	sp(dn, !!n.animate, {
		classNames: d,
		months: re,
		focused: se,
		dateLib: l
	});
	let er = {
		dayPickerProps: n,
		selected: R,
		select: L,
		isSelected: ae,
		months: re,
		nextMonth: F,
		previousMonth: P,
		goToMonth: I,
		getModifiers: ie,
		components: i,
		classNames: d,
		styles: T,
		labels: o,
		formatters: a
	};
	return t.createElement(ic.Provider, { value: er }, t.createElement(i.Root, {
		rootRef: n.animate ? dn : void 0,
		className: cn,
		style: ln,
		dir: n.dir,
		id: n.id,
		lang: n.lang,
		nonce: n.nonce,
		title: n.title,
		role: n.role,
		"aria-label": n["aria-label"],
		"aria-labelledby": n["aria-labelledby"],
		...un
	}, t.createElement(i.Months, {
		className: d[q.Months],
		style: T?.[q.Months]
	}, !n.hideNavigation && !m && t.createElement(i.Nav, {
		"data-animated-nav": n.animate ? "true" : void 0,
		className: d[q.Nav],
		style: T?.[q.Nav],
		"aria-label": nt(),
		onPreviousClick: lt,
		onNextClick: ut,
		previousMonth: P,
		nextMonth: F
	}), re.map((e, r) => t.createElement(i.Month, {
		"data-animated-month": n.animate ? "true" : void 0,
		className: d[q.Month],
		style: T?.[q.Month],
		key: r,
		displayIndex: r,
		calendarMonth: e
	}, m === "around" && !n.hideNavigation && r === 0 && t.createElement(i.PreviousMonthButton, {
		type: "button",
		className: d[q.PreviousMonthButton],
		tabIndex: P ? void 0 : -1,
		"aria-disabled": !P || void 0,
		"aria-label": V(P),
		onClick: lt,
		"data-animated-button": n.animate ? "true" : void 0
	}, t.createElement(i.Chevron, {
		disabled: !P || void 0,
		className: d[q.Chevron],
		orientation: n.dir === "rtl" ? "right" : "left"
	})), t.createElement(i.MonthCaption, {
		"data-animated-caption": n.animate ? "true" : void 0,
		className: d[q.MonthCaption],
		style: T?.[q.MonthCaption],
		calendarMonth: e,
		displayIndex: r
	}, f?.startsWith("dropdown") ? t.createElement(i.DropdownNav, {
		className: d[q.Dropdowns],
		style: T?.[q.Dropdowns]
	}, (() => {
		let r = f === "dropdown" || f === "dropdown-months" ? t.createElement(i.MonthsDropdown, {
			key: "month",
			className: d[q.MonthsDropdown],
			"aria-label": tt(),
			classNames: d,
			components: i,
			disabled: !!n.disableNavigation,
			onChange: on(e.date),
			options: ad(e.date, M, N, a, l),
			style: T?.[q.Dropdown],
			value: l.getMonth(e.date)
		}) : t.createElement("span", { key: "month" }, O(e.date, l)), o = f === "dropdown" || f === "dropdown-years" ? t.createElement(i.YearsDropdown, {
			key: "year",
			className: d[q.YearsDropdown],
			"aria-label": ot(l.options),
			classNames: d,
			components: i,
			disabled: !!n.disableNavigation,
			onChange: sn(e.date),
			options: cd(M, N, a, l, !!n.reverseYears),
			style: T?.[q.Dropdown],
			value: l.getYear(e.date)
		}) : t.createElement("span", { key: "year" }, te(e.date, l));
		return l.getMonthYearOrder() === "year-first" ? [o, r] : [r, o];
	})(), t.createElement("span", {
		role: "status",
		"aria-live": "polite",
		style: {
			border: 0,
			clip: "rect(0 0 0 0)",
			height: "1px",
			margin: "-1px",
			overflow: "hidden",
			padding: 0,
			position: "absolute",
			width: "1px",
			whiteSpace: "nowrap",
			wordWrap: "normal"
		}
	}, E(e.date, l.options, l))) : t.createElement(i.CaptionLabel, {
		className: d[q.CaptionLabel],
		role: "status",
		"aria-live": "polite"
	}, E(e.date, l.options, l))), m === "around" && !n.hideNavigation && r === h - 1 && t.createElement(i.NextMonthButton, {
		type: "button",
		className: d[q.NextMonthButton],
		tabIndex: F ? void 0 : -1,
		"aria-disabled": !F || void 0,
		"aria-label": H(F),
		onClick: ut,
		"data-animated-button": n.animate ? "true" : void 0
	}, t.createElement(i.Chevron, {
		disabled: !F || void 0,
		className: d[q.Chevron],
		orientation: n.dir === "rtl" ? "left" : "right"
	})), r === h - 1 && m === "after" && !n.hideNavigation && t.createElement(i.Nav, {
		"data-animated-nav": n.animate ? "true" : void 0,
		className: d[q.Nav],
		style: T?.[q.Nav],
		"aria-label": nt(),
		onPreviousClick: lt,
		onNextClick: ut,
		previousMonth: P,
		nextMonth: F
	}), t.createElement(i.MonthGrid, {
		role: "grid",
		"aria-multiselectable": p === "multiple" || p === "range",
		"aria-label": et(e.date, l.options, l) || void 0,
		className: d[q.MonthGrid],
		style: T?.[q.MonthGrid]
	}, !n.hideWeekdays && t.createElement(i.Weekdays, {
		"data-animated-weekdays": n.animate ? "true" : void 0,
		className: d[q.Weekdays],
		style: T?.[q.Weekdays]
	}, w && t.createElement(i.WeekNumberHeader, {
		"aria-label": at(l.options),
		className: d[q.WeekNumberHeader],
		style: T?.[q.WeekNumberHeader],
		scope: "col"
	}, A()), st.map((e) => t.createElement(i.Weekday, {
		"aria-label": rt(e, l.options, l),
		className: d[q.Weekday],
		key: String(e),
		style: T?.[q.Weekday],
		scope: "col"
	}, ee(e, l.options, l)))), t.createElement(i.Weeks, {
		"data-animated-weeks": n.animate ? "true" : void 0,
		className: d[q.Weeks],
		style: T?.[q.Weeks]
	}, e.weeks.map((e) => t.createElement(i.Week, {
		className: d[q.Week],
		key: e.weekNumber,
		style: T?.[q.Week],
		week: e
	}, w && t.createElement(i.WeekNumber, {
		week: e,
		style: T?.[q.WeekNumber],
		"aria-label": it(e.weekNumber, { locale: u }),
		className: d[q.WeekNumber],
		scope: "row",
		role: "rowheader"
	}, k(e.weekNumber, l)), e.days.map((e) => {
		let { date: r } = e, a = ie(e);
		if (a[J.focused] = !a.hidden && !!se?.isEqualTo(e), a[Y.selected] = ae?.(r) || a.selected, ul(R)) {
			let { from: e, to: t } = R;
			a[Y.range_start] = !!(e && t && l.isSameDay(r, e)), a[Y.range_end] = !!(e && t && l.isSameDay(r, t)), a[Y.range_middle] = Z(R, r, !0, l);
		}
		let o = od(a, T, n.modifiersStyles), s = iu(a, d, n.modifiersClassNames), c = !ct && !a.hidden ? de(r, a, l.options, l) : void 0;
		return t.createElement(i.Day, {
			key: `${l.format(r, "yyyy-MM-dd")}_${l.format(e.displayMonth, "yyyy-MM")}`,
			day: e,
			modifiers: a,
			className: s.join(" "),
			style: o,
			role: "gridcell",
			"aria-selected": a.selected || void 0,
			"aria-label": c,
			"data-day": l.format(r, "yyyy-MM-dd"),
			"data-month": e.outside ? l.format(r, "yyyy-MM") : void 0,
			"data-selected": a.selected || void 0,
			"data-disabled": a.disabled || void 0,
			"data-hidden": a.hidden || void 0,
			"data-outside": e.outside || void 0,
			"data-focused": a.focused || void 0,
			"data-today": a.today || void 0
		}, !a.hidden && ct ? t.createElement(i.DayButton, {
			className: d[q.DayButton],
			style: T?.[q.DayButton],
			type: "button",
			day: e,
			modifiers: a,
			disabled: a.disabled || void 0,
			tabIndex: ce(e) ? 0 : -1,
			"aria-label": ue(r, a, l.options, l),
			onClick: dt(e, a),
			onBlur: tn(e, a),
			onFocus: en(e, a),
			onKeyDown: nn(e, a),
			onMouseEnter: rn(e, a),
			onMouseLeave: an(e, a)
		}, D(r, l.options, l)) : !a.hidden && D(e.date, l.options, l));
	})))))))), n.footer && t.createElement(i.Footer, {
		className: d[q.Footer],
		style: T?.[q.Footer],
		role: "status",
		"aria-live": "polite"
	}, n.footer)));
}
// ../ui-foundation/src/lib/Calendar.tsx
function ch({ rootRef: e, ...t }) {
	return /* @__PURE__ */ g("div", {
		"data-pc-ui": "",
		...t,
		ref: e,
		"data-slot": "calendar"
	});
}
function lh({ className: e, classNames: t, components: n, formatters: r, locale: i, captionLayout: a = "label", showOutsideDays: o = !0, buttonVariant: s, ...c }) {
	let l = ou();
	return /* @__PURE__ */ g(sh, {
		...c,
		locale: i,
		showOutsideDays: o,
		captionLayout: a,
		className: u("pc-calendar min-w-0 text-sm [--calendar-range-fill:var(--pc-color-accent,var(--pc-color-depth-2,var(--pc-color-selection)))]", e),
		formatters: {
			formatMonthDropdown: (e) => e.toLocaleString(i?.code, { month: "long" }),
			...r
		},
		classNames: {
			...l,
			months: u(l.months, "relative flex gap-3"),
			month: u(l.month, "min-w-0 flex-1"),
			nav: u(l.nav, "absolute inset-x-0 top-0 flex justify-between"),
			button_previous: u(l.button_previous, "size-8 rounded-[var(--pc-radius-button)] hover:bg-accent aria-disabled:opacity-50"),
			button_next: u(l.button_next, "size-8 rounded-[var(--pc-radius-button)] hover:bg-accent aria-disabled:opacity-50"),
			month_caption: u(l.month_caption, "flex h-9 items-center justify-center px-8 text-center font-medium"),
			dropdowns: u(l.dropdowns, "flex gap-1.5"),
			dropdown_root: u(l.dropdown_root, "relative rounded-[var(--pc-radius-button)] border border-border focus-within:ring-2 focus-within:ring-ring"),
			dropdown: u(l.dropdown, "absolute inset-0 opacity-0"),
			caption_label: u(l.caption_label, a !== "label" && "flex items-center gap-1 px-1.5"),
			month_grid: u(l.month_grid, "w-full table-fixed border-collapse"),
			weekday: u(l.weekday, "h-7 text-center text-xs font-normal text-muted-foreground"),
			day: u(l.day, "relative h-8 p-0 text-center align-middle"),
			outside: u(l.outside, "text-muted-foreground"),
			hidden: u(l.hidden, "invisible"),
			disabled: u(l.disabled, "opacity-40"),
			range_start: u(l.range_start, "isolate before:pointer-events-none before:absolute before:inset-y-0 before:start-1/2 before:end-0 before:-z-10 before:bg-[var(--calendar-range-fill)] [&:has([data-range-end=true])]:before:hidden"),
			range_middle: u(l.range_middle, "bg-[var(--calendar-range-fill)] text-accent-foreground"),
			range_end: u(l.range_end, "isolate after:pointer-events-none after:absolute after:inset-y-0 after:start-0 after:end-1/2 after:-z-10 after:bg-[var(--calendar-range-fill)] [&:has([data-range-start=true])]:after:hidden"),
			...t
		},
		components: {
			Root: ch,
			Chevron: ({ orientation: e, className: t }) => e === "left" ? /* @__PURE__ */ g(w, { className: u("size-4 rtl:rotate-180", t) }) : e === "right" ? /* @__PURE__ */ g(T, { className: u("size-4 rtl:rotate-180", t) }) : /* @__PURE__ */ g(x, { className: u("size-4", t) }),
			DayButton: uh,
			...n
		}
	});
}
function uh({ day: e, modifiers: t, className: n, ...r }) {
	let i = c(null);
	a(() => {
		t.focused && i.current?.focus({ preventScroll: !0 });
	}, [t.focused]);
	let o = t.range_start || t.range_end, s = t.selected && !o && !t.range_middle;
	return /* @__PURE__ */ g("button", {
		"data-pc-ui": "",
		...r,
		ref: i,
		type: "button",
		"data-day": e.date.toLocaleDateString(),
		"data-selected-single": s,
		"data-range-start": t.range_start,
		"data-range-end": t.range_end,
		"data-range-middle": t.range_middle,
		"data-range-preview": t.preview_range || void 0,
		className: u("pc-calendar-day-button relative mx-auto flex h-8 w-full max-w-9 items-center justify-center rounded-[var(--pc-radius-button)] tabular-nums leading-none outline-none enabled:hover:bg-accent focus-visible:z-10 focus-visible:ring-2 focus-visible:ring-ring", t.today && "font-semibold underline decoration-1 underline-offset-4", "data-[selected-single=true]:bg-primary data-[selected-single=true]:text-primary-foreground", "data-[range-start=true]:bg-primary data-[range-start=true]:text-primary-foreground", "data-[range-end=true]:bg-primary data-[range-end=true]:text-primary-foreground", "data-[range-middle=true]:rounded-none", (s || o) && "enabled:hover:bg-primary enabled:hover:text-primary-foreground", n)
	});
}
// ../ui-foundation/src/lib/PickerCalendar.tsx
var dh = N(1, 0), eg = N(9999, 11), tg = 448, ng = 50;
function rg(e, t) {
	return e.closest("[role=gridcell]")?.getAttribute("data-day") ?? ne(t);
}
function ig({ month: e, onMonthChange: t, onPick: n, locale: r = ni, today: i, minimum: a, maximum: s, ...u }) {
	let d = c(null), [p, m] = l(!1), [h, v] = l(), y = u.mode === "range";
	o(() => {
		let e = d.current;
		if (!y || !e) return;
		let t = () => {
			m(e.getBoundingClientRect().width >= tg);
		};
		if (t(), typeof ResizeObserver > "u") return;
		let n = new ResizeObserver(t);
		return n.observe(e), () => {
			n.disconnect();
		};
	}, [y]);
	let b = a ? N(a.getUTCFullYear(), a.getUTCMonth()) : dh, x = s ? N(s.getUTCFullYear(), s.getUTCMonth()) : eg, S = p && b < x ? 2 : 1, C = N(x.getUTCFullYear(), x.getUTCMonth() - S + 1), D = N(e.getUTCFullYear(), e.getUTCMonth()), O = D < b ? b : D, k = O > C ? C : O, A = k.getUTCFullYear(), ee = k.getUTCMonth(), te = new Intl.DateTimeFormat(r.code, {
		month: "long",
		timeZone: "UTC"
	}), j = Math.max(b.getUTCFullYear(), A - ng), re = Math.min(x.getUTCFullYear(), A + ng), M = (e) => {
		v(void 0), t(e);
	}, P = y ? u.previewFrom : void 0, F = P && h ? [P.toISOString().slice(0, 10), h].sort() : void 0, I = {
		month: k,
		onMonthChange: M,
		startMonth: b,
		endMonth: x,
		today: i,
		locale: r,
		timeZone: "UTC",
		fixedWeeks: !0,
		hideNavigation: !0,
		showOutsideDays: !1,
		classNames: S === 1 ? { month_caption: "sr-only" } : void 0,
		disabled: [...a ? [{ before: a }] : [], ...s ? [{ after: s }] : []],
		modifiers: { preview_range: (e) => {
			if (!F) return !1;
			let t = ne(e), [n, r] = F;
			return t >= n && t <= r;
		} },
		modifiersClassNames: { preview_range: "bg-[var(--calendar-range-fill)] text-accent-foreground" },
		onDayFocus: (e, t, n) => {
			P && !t.disabled && v(rg(n.currentTarget, e));
		},
		onDayMouseEnter: (e, t, n) => {
			P && !t.disabled && v(rg(n.currentTarget, e));
		},
		onDayMouseLeave: (e, t, n) => {
			let r = n.currentTarget.ownerDocument.activeElement?.closest("[role=gridcell][data-day]")?.getAttribute("data-day");
			v(r ?? void 0);
		}
	};
	return /* @__PURE__ */ _("div", {
		"data-pc-ui": "",
		ref: d,
		className: "min-w-0",
		"data-calendar-panes": S,
		children: [/* @__PURE__ */ _("div", {
			"data-pc-ui": "",
			className: "grid grid-cols-[auto_minmax(0,1fr)_6rem_auto] items-center gap-1",
			children: [
				/* @__PURE__ */ g(f, {
					label: "Previous month",
					appearance: "ghost",
					variant: "neutral",
					size: "sm",
					iconOnly: !0,
					leadingIcon: /* @__PURE__ */ g(w, {}),
					disabled: k <= b,
					onClick: () => {
						M(N(A, ee - 1));
					}
				}),
				/* @__PURE__ */ g(E, {
					label: "Month",
					hideLabel: !0,
					density: "compact",
					reserveMessageSpace: !1,
					searchable: !1,
					value: String(ee),
					onChange: (e) => {
						M(N(A, Number(e.currentTarget.value)));
					},
					children: Array.from({ length: 12 }, (e, t) => {
						let n = N(A, t);
						return /* @__PURE__ */ g("option", {
							"data-pc-ui": "",
							value: t,
							disabled: n < b || n > x,
							children: te.format(n)
						}, t);
					})
				}),
				/* @__PURE__ */ g(E, {
					label: "Year",
					hideLabel: !0,
					density: "compact",
					reserveMessageSpace: !1,
					value: String(A),
					onChange: (e) => {
						M(N(Number(e.currentTarget.value), ee));
					},
					children: Array.from({ length: re - j + 1 }, (e, t) => {
						let n = j + t;
						return /* @__PURE__ */ g("option", {
							"data-pc-ui": "",
							value: n,
							children: n
						}, n);
					})
				}),
				/* @__PURE__ */ g(f, {
					label: "Next month",
					appearance: "ghost",
					variant: "neutral",
					size: "sm",
					iconOnly: !0,
					leadingIcon: /* @__PURE__ */ g(T, {}),
					disabled: k >= C,
					onClick: () => {
						M(N(A, ee + 1));
					}
				})
			]
		}), u.mode === "range" ? /* @__PURE__ */ g(lh, {
			...I,
			mode: "range",
			numberOfMonths: S,
			selected: u.selected,
			onSelect: (e, t, r, i) => {
				v(void 0), n(rg(i.currentTarget, t));
			}
		}) : /* @__PURE__ */ g(lh, {
			...I,
			mode: "single",
			selected: u.selected,
			onSelect: (e, t, r, i) => {
				n(rg(i.currentTarget, t));
			}
		})]
	});
}
// ../ui-foundation/src/lib/SingleDatePicker.tsx
function ag({ open: e, anchor: t, value: n, onChange: r, onClose: i, finalFocus: a, includeTime: o, timeZone: s, required: c, min: u, max: d, initialFocus: p }) {
	let m = re(s), [h, v] = l(n.split("T")[0]), [y, x] = l(n.split("T")[1]?.slice(0, 5) ?? "00:00"), [S, C] = l(() => j(h) ?? m), [w, T] = l(!1), E = j(h), D = j(u?.split("T")[0] ?? ""), O = j(d?.split("T")[0] ?? ""), k = E && (!D || E >= D) && (!O || E <= O), A = !o || ee(y), te = !!(k && A) || !h && !c, ne = (e, t) => {
		let i = function(e, t) {
			return e && t !== void 0 ? `${e}T${t}` : e;
		}(e, o ? t : void 0);
		r(o ? function(e, t) {
			return e === t.slice(0, 16) ? t : e;
		}(i, n) : i);
	}, N = () => {
		T(!0), te && (ne(h, y), i());
	};
	return /* @__PURE__ */ g(b, {
		open: e,
		onOpenChange: (e) => {
			e || i();
		},
		children: /* @__PURE__ */ g(I, {
			anchor: t,
			open: e,
			onClose: i,
			finalFocus: a,
			keepInputFocus: !p,
			kind: "single",
			label: o ? "Choose date and time" : "Choose date",
			children: /* @__PURE__ */ _("div", {
				"data-pc-ui": "",
				className: "grid gap-3 p-3",
				children: [
					/* @__PURE__ */ g(ig, {
						mode: "single",
						month: S,
						onMonthChange: C,
						onPick: (e) => {
							v(e), o || (ne(e, y), i());
						},
						minimum: D,
						maximum: O,
						selected: E,
						today: m
					}),
					/* @__PURE__ */ g(P, {
						label: "Date",
						value: h,
						onEnter: N,
						invalid: w && !k,
						onChange: (e) => {
							v(e);
							let t = j(e);
							t && C(t);
						}
					}),
					o && /* @__PURE__ */ g(F, {
						label: "Time",
						value: y,
						onEnter: N,
						invalid: w && !A,
						onChange: x
					}),
					w && !te && /* @__PURE__ */ g("p", {
						"data-pc-ui": "",
						role: "alert",
						className: "text-sm text-destructive",
						children: k ? "Enter a time as HH:MM." : "Enter a valid date as YYYY-MM-DD."
					}),
					/* @__PURE__ */ _("div", {
						"data-pc-ui": "",
						className: "flex flex-wrap items-center justify-end gap-1",
						children: [
							!c && /* @__PURE__ */ g(f, {
								label: "Clear",
								size: "sm",
								variant: "neutral",
								appearance: "ghost",
								disabled: !h && !n,
								onClick: () => {
									v(""), x("00:00"), o || (r(""), i());
								}
							}),
							o && /* @__PURE__ */ g(f, {
								label: "Use now",
								size: "sm",
								variant: "neutral",
								appearance: "ghost",
								onClick: () => {
									let e = M(s), t = u && e < u ? u : e, n = d && t > d ? d : t;
									v(n.slice(0, 10)), x(n.slice(11, 16)), C(j(n.slice(0, 10)) ?? m);
								}
							}),
							/* @__PURE__ */ g(f, {
								label: "Done",
								variant: "secondary",
								size: "sm",
								onClick: N
							})
						]
					})
				]
			})
		})
	});
}
export { ag as SingleDatePicker };
