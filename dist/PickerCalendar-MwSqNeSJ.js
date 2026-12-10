/* CASHIER_CORE_CRYPTO_SELECT=0 */
import { n as e } from "./rolldown-runtime-Cbv8sVBq.js";
import { a as t, ji as n, n as r, r as i } from "./icons-B55ve3oS.js";
import { L as a, t as o } from "./Select-Cel82Azj.js";
import s, { createContext as c, useCallback as l, useContext as u, useEffect as d, useLayoutEffect as f, useMemo as p, useRef as m, useState as h } from "react";
import { jsx as g, jsxs as _ } from "react/jsx-runtime";
// ../ui-foundation/src/lib/datePickerValues.ts
var v = "[0-9]{4}-[0-9]{2}-[0-9]{2}", y = "(?:[01][0-9]|2[0-3]):[0-5][0-9]", b = RegExp(`^${v}$`, "u"), x = RegExp(`^${y}$`, "u"), S = (e) => x.test(e);
function C(e, t) {
	if (t === "UTC") return e.toISOString().slice(0, 16);
	let n = e.getTimezoneOffset() * 6e4;
	return new Date(e.getTime() - n).toISOString().slice(0, 16);
}
function w(e, t) {
	return e === t.slice(0, 16) ? t : e;
}
function T(e) {
	if (!b.test(e) || e.startsWith("0000")) return;
	let t = /* @__PURE__ */ new Date(`${e}T00:00:00Z`);
	if (Number.isFinite(t.getTime())) return t.toISOString().slice(0, 10) === e ? t : void 0;
}
var ee = (e) => [
	String(e.getFullYear()).padStart(4, "0"),
	String(e.getMonth() + 1).padStart(2, "0"),
	String(e.getDate()).padStart(2, "0")
].join("-"), te = (e) => /* @__PURE__ */ new Date(`${ne(e).slice(0, 10)}T00:00:00Z`);
function ne(e) {
	return C(/* @__PURE__ */ new Date(), e);
}
function E(e, t) {
	let n = /* @__PURE__ */ new Date(0);
	return n.setUTCFullYear(e, t, 1), n;
}
function re(e, t) {
	return e && t !== void 0 ? `${e}T${t}` : e;
}
// ../../node_modules/@date-fns/tz/tzName/index.js
function D(e, t, n = "long") {
	return new Intl.DateTimeFormat("en-US", {
		hour: "numeric",
		timeZone: e,
		timeZoneName: n
	}).format(t).split(/\s/g).slice(2).join(" ");
}
// ../../node_modules/@date-fns/tz/tzOffset/index.js
var O = {}, k = {};
function A(e, t) {
	try {
		let n = (O[e] ||= new Intl.DateTimeFormat("en-US", {
			timeZone: e,
			timeZoneName: "longOffset"
		}).format)(t).split("GMT")[1];
		return n in k ? k[n] : ae(n, n.split(":"));
	} catch {
		if (e in k) return k[e];
		let t = e?.match(ie);
		return t ? ae(e, t.slice(1)) : NaN;
	}
}
var ie = /([+-]\d\d):?(\d\d)?/;
function ae(e, t) {
	let n = +(t[0] || 0), r = +(t[1] || 0), i = (t[2] || 0) / 60;
	return k[e] = n * 60 + r > 0 ? n * 60 + r + i : n * 60 - r - i;
}
// ../../node_modules/@date-fns/tz/date/mini.js
var j = class e extends Date {
	constructor(...e) {
		super(), e.length > 1 && typeof e[e.length - 1] == "string" && (this.timeZone = e.pop()), this.internal = /* @__PURE__ */ new Date(), isNaN(A(this.timeZone, this)) ? this.setTime(NaN) : e.length ? typeof e[0] == "number" && (e.length === 1 || e.length === 2 && typeof e[1] != "number") ? this.setTime(e[0]) : typeof e[0] == "string" ? this.setTime(+new Date(e[0])) : e[0] instanceof Date ? this.setTime(+e[0]) : (this.setTime(+new Date(...e)), oe(this, NaN), N(this)) : this.setTime(Date.now());
	}
	static tz(t, ...n) {
		return n.length ? new e(...n, t) : new e(Date.now(), t);
	}
	withTimeZone(t) {
		return new e(+this, t);
	}
	getTimezoneOffset() {
		let e = -A(this.timeZone, this);
		return e > 0 ? Math.floor(e) : Math.ceil(e);
	}
	setTime(e) {
		return Date.prototype.setTime.apply(this, arguments), N(this), +this;
	}
	[Symbol.for("constructDateFrom")](t) {
		return new e(+new Date(t), this.timeZone);
	}
}, M = /^(get|set)(?!UTC)/;
Object.getOwnPropertyNames(Date.prototype).forEach((e) => {
	if (!M.test(e)) return;
	let t = e.replace(M, "$1UTC");
	j.prototype[t] && (e.startsWith("get") ? j.prototype[e] = function() {
		return this.internal[t]();
	} : (j.prototype[e] = function() {
		return Date.prototype[t].apply(this.internal, arguments), P(this), +this;
	}, j.prototype[t] = function() {
		return Date.prototype[t].apply(this, arguments), N(this), +this;
	}));
});
function N(e) {
	e.internal.setTime(+e), e.internal.setUTCSeconds(e.internal.getUTCSeconds() - Math.round(-A(e.timeZone, e) * 60));
}
function P(e) {
	Date.prototype.setFullYear.call(e, e.internal.getUTCFullYear(), e.internal.getUTCMonth(), e.internal.getUTCDate()), Date.prototype.setHours.call(e, e.internal.getUTCHours(), e.internal.getUTCMinutes(), e.internal.getUTCSeconds(), e.internal.getUTCMilliseconds()), oe(e);
}
function oe(e) {
	let t = A(e.timeZone, e), n = t > 0 ? Math.floor(t) : Math.ceil(t), r = /* @__PURE__ */ new Date(+e);
	r.setUTCHours(r.getUTCHours() - 1);
	let i = -(/* @__PURE__ */ new Date(+e)).getTimezoneOffset(), a = i - -(/* @__PURE__ */ new Date(+r)).getTimezoneOffset(), o = Date.prototype.getHours.apply(e) !== e.internal.getUTCHours();
	a && o && e.internal.setUTCMinutes(e.internal.getUTCMinutes() + a);
	let s = i - n;
	s && Date.prototype.setUTCMinutes.call(e, Date.prototype.getUTCMinutes.call(e) + s);
	let c = /* @__PURE__ */ new Date(+e);
	c.setUTCSeconds(0);
	let l = i > 0 ? c.getSeconds() : (c.getSeconds() - 60) % 60, u = Math.round(-(A(e.timeZone, e) * 60)) % 60;
	(u || l) && (e.internal.setUTCSeconds(e.internal.getUTCSeconds() + u), Date.prototype.setUTCSeconds.call(e, Date.prototype.getUTCSeconds.call(e) + u + l));
	let d = A(e.timeZone, e), f = d > 0 ? Math.floor(d) : Math.ceil(d), p = -(/* @__PURE__ */ new Date(+e)).getTimezoneOffset() - f, m = f !== n, h = p - s;
	if (m && h) {
		Date.prototype.setUTCMinutes.call(e, Date.prototype.getUTCMinutes.call(e) + h);
		let t = A(e.timeZone, e), n = f - (t > 0 ? Math.floor(t) : Math.ceil(t));
		n && (e.internal.setUTCMinutes(e.internal.getUTCMinutes() + n), Date.prototype.setUTCMinutes.call(e, Date.prototype.getUTCMinutes.call(e) + n));
	}
}
// ../../node_modules/@date-fns/tz/date/index.js
var F = class e extends j {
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
		return `${e} GMT${t}${n}${r} (${D(this.timeZone, this)})`;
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
}, se = 6048e5, ce = 864e5, I = Symbol.for("constructDateFrom");
// ../../node_modules/date-fns/constructFrom.js
function L(e, t) {
	return typeof e == "function" ? e(t) : e && typeof e == "object" && I in e ? e[I](t) : e instanceof Date ? new e.constructor(t) : new Date(t);
}
// ../../node_modules/date-fns/toDate.js
function R(e, t) {
	return L(t || e, e);
}
// ../../node_modules/date-fns/addDays.js
function le(e, t, n) {
	let r = R(e, n?.in);
	return isNaN(t) ? L(n?.in || e, NaN) : (t && r.setDate(r.getDate() + t), r);
}
// ../../node_modules/date-fns/addMonths.js
function ue(e, t, n) {
	let r = R(e, n?.in);
	if (isNaN(t)) return L(n?.in || e, NaN);
	if (!t) return r;
	let i = r.getDate(), a = L(n?.in || e, r.getTime());
	return a.setMonth(r.getMonth() + t + 1, 0), i >= a.getDate() ? a : (r.setFullYear(a.getFullYear(), a.getMonth(), i), r);
}
// ../../node_modules/date-fns/_lib/defaultOptions.js
var de = {};
function z() {
	return de;
}
// ../../node_modules/date-fns/startOfWeek.js
function B(e, t) {
	let n = z(), r = t?.weekStartsOn ?? t?.locale?.options?.weekStartsOn ?? n.weekStartsOn ?? n.locale?.options?.weekStartsOn ?? 0, i = R(e, t?.in), a = i.getDay(), o = (a < r ? 7 : 0) + a - r;
	return i.setDate(i.getDate() - o), i.setHours(0, 0, 0, 0), i;
}
// ../../node_modules/date-fns/startOfISOWeek.js
function fe(e, t) {
	return B(e, {
		...t,
		weekStartsOn: 1
	});
}
// ../../node_modules/date-fns/getISOWeekYear.js
function pe(e, t) {
	let n = R(e, t?.in), r = n.getFullYear(), i = L(n, 0);
	i.setFullYear(r + 1, 0, 4), i.setHours(0, 0, 0, 0);
	let a = fe(i), o = L(n, 0);
	o.setFullYear(r, 0, 4), o.setHours(0, 0, 0, 0);
	let s = fe(o);
	return n.getTime() >= a.getTime() ? r + 1 : n.getTime() >= s.getTime() ? r : r - 1;
}
// ../../node_modules/date-fns/_lib/getTimezoneOffsetInMilliseconds.js
function me(e) {
	let t = R(e), n = new Date(Date.UTC(t.getFullYear(), t.getMonth(), t.getDate(), t.getHours(), t.getMinutes(), t.getSeconds(), t.getMilliseconds()));
	return n.setUTCFullYear(t.getFullYear()), +e - n;
}
// ../../node_modules/date-fns/_lib/normalizeDates.js
function V(e, ...t) {
	let n = L.bind(null, e || t.find((e) => typeof e == "object"));
	return t.map(n);
}
// ../../node_modules/date-fns/startOfDay.js
function he(e, t) {
	let n = R(e, t?.in);
	return n.setHours(0, 0, 0, 0), n;
}
// ../../node_modules/date-fns/differenceInCalendarDays.js
function ge(e, t, n) {
	let [r, i] = V(n?.in, e, t), a = he(r), o = he(i), s = +a - me(a), c = +o - me(o);
	return Math.round((s - c) / ce);
}
// ../../node_modules/date-fns/startOfISOWeekYear.js
function _e(e, t) {
	let n = pe(e, t), r = L(t?.in || e, 0);
	return r.setFullYear(n, 0, 4), r.setHours(0, 0, 0, 0), fe(r);
}
// ../../node_modules/date-fns/addWeeks.js
function ve(e, t, n) {
	return le(e, t * 7, n);
}
// ../../node_modules/date-fns/addYears.js
function ye(e, t, n) {
	return ue(e, t * 12, n);
}
// ../../node_modules/date-fns/max.js
function be(e, t) {
	let n, r = t?.in;
	return e.forEach((e) => {
		!r && typeof e == "object" && (r = L.bind(null, e));
		let t = R(e, r);
		(!n || n < t || isNaN(+t)) && (n = t);
	}), L(r, n || NaN);
}
// ../../node_modules/date-fns/min.js
function xe(e, t) {
	let n, r = t?.in;
	return e.forEach((e) => {
		!r && typeof e == "object" && (r = L.bind(null, e));
		let t = R(e, r);
		(!n || n > t || isNaN(+t)) && (n = t);
	}), L(r, n || NaN);
}
// ../../node_modules/date-fns/isSameDay.js
function Se(e, t, n) {
	let [r, i] = V(n?.in, e, t);
	return +he(r) == +he(i);
}
// ../../node_modules/date-fns/isDate.js
function Ce(e) {
	return e instanceof Date || typeof e == "object" && Object.prototype.toString.call(e) === "[object Date]";
}
// ../../node_modules/date-fns/isValid.js
function we(e) {
	return !(!Ce(e) && typeof e != "number" || isNaN(+R(e)));
}
// ../../node_modules/date-fns/differenceInCalendarMonths.js
function Te(e, t, n) {
	let [r, i] = V(n?.in, e, t), a = r.getFullYear() - i.getFullYear(), o = r.getMonth() - i.getMonth();
	return a * 12 + o;
}
// ../../node_modules/date-fns/endOfMonth.js
function Ee(e, t) {
	let n = R(e, t?.in), r = n.getMonth();
	return n.setFullYear(n.getFullYear(), r + 1, 0), n.setHours(23, 59, 59, 999), n;
}
// ../../node_modules/date-fns/_lib/normalizeInterval.js
function De(e, t) {
	let [n, r] = V(e, t.start, t.end);
	return {
		start: n,
		end: r
	};
}
// ../../node_modules/date-fns/eachMonthOfInterval.js
function Oe(e, t) {
	let { start: n, end: r } = De(t?.in, e), i = +n > +r, a = i ? +n : +r, o = i ? r : n;
	o.setHours(0, 0, 0, 0), o.setDate(1);
	let s = t?.step ?? 1;
	if (!s) return [];
	s < 0 && (s = -s, i = !i);
	let c = [];
	for (; +o <= a;) c.push(L(n, o)), o.setMonth(o.getMonth() + s);
	return i ? c.reverse() : c;
}
// ../../node_modules/date-fns/startOfMonth.js
function ke(e, t) {
	let n = R(e, t?.in);
	return n.setDate(1), n.setHours(0, 0, 0, 0), n;
}
// ../../node_modules/date-fns/endOfYear.js
function Ae(e, t) {
	let n = R(e, t?.in), r = n.getFullYear();
	return n.setFullYear(r + 1, 0, 0), n.setHours(23, 59, 59, 999), n;
}
// ../../node_modules/date-fns/startOfYear.js
function je(e, t) {
	let n = R(e, t?.in);
	return n.setFullYear(n.getFullYear(), 0, 1), n.setHours(0, 0, 0, 0), n;
}
// ../../node_modules/date-fns/eachYearOfInterval.js
function Me(e, t) {
	let { start: n, end: r } = De(t?.in, e), i = +n > +r, a = i ? +n : +r, o = i ? r : n;
	o.setHours(0, 0, 0, 0), o.setMonth(0, 1);
	let s = t?.step ?? 1;
	if (!s) return [];
	s < 0 && (s = -s, i = !i);
	let c = [];
	for (; +o <= a;) c.push(L(n, o)), o.setFullYear(o.getFullYear() + s);
	return i ? c.reverse() : c;
}
// ../../node_modules/date-fns/endOfWeek.js
function Ne(e, t) {
	let n = z(), r = t?.weekStartsOn ?? t?.locale?.options?.weekStartsOn ?? n.weekStartsOn ?? n.locale?.options?.weekStartsOn ?? 0, i = R(e, t?.in), a = i.getDay(), o = (a < r ? -7 : 0) + 6 - (a - r);
	return i.setDate(i.getDate() + o), i.setHours(23, 59, 59, 999), i;
}
// ../../node_modules/date-fns/endOfISOWeek.js
function Pe(e, t) {
	return Ne(e, {
		...t,
		weekStartsOn: 1
	});
}
// ../../node_modules/date-fns/locale/en-US/_lib/formatDistance.js
var Fe = {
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
}, Ie = (e, t, n) => {
	let r, i = Fe[e];
	return r = typeof i == "string" ? i : t === 1 ? i.one : i.other.replace("{{count}}", t.toString()), n?.addSuffix ? n.comparison && n.comparison > 0 ? "in " + r : r + " ago" : r;
};
// ../../node_modules/date-fns/locale/_lib/buildFormatLongFn.js
function Le(e) {
	return (t = {}) => {
		let n = t.width ? String(t.width) : e.defaultWidth;
		return e.formats[n] || e.formats[e.defaultWidth];
	};
}
var Re = {
	date: Le({
		formats: {
			full: "EEEE, MMMM do, y",
			long: "MMMM do, y",
			medium: "MMM d, y",
			short: "MM/dd/yyyy"
		},
		defaultWidth: "full"
	}),
	time: Le({
		formats: {
			full: "h:mm:ss a zzzz",
			long: "h:mm:ss a z",
			medium: "h:mm:ss a",
			short: "h:mm a"
		},
		defaultWidth: "full"
	}),
	dateTime: Le({
		formats: {
			full: "{{date}} 'at' {{time}}",
			long: "{{date}} 'at' {{time}}",
			medium: "{{date}}, {{time}}",
			short: "{{date}}, {{time}}"
		},
		defaultWidth: "full"
	})
}, ze = {
	lastWeek: "'last' eeee 'at' p",
	yesterday: "'yesterday at' p",
	today: "'today at' p",
	tomorrow: "'tomorrow at' p",
	nextWeek: "eeee 'at' p",
	other: "P"
}, Be = (e, t, n, r) => ze[e];
// ../../node_modules/date-fns/locale/_lib/buildLocalizeFn.js
function Ve(e) {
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
var He = {
	ordinalNumber: (e, t) => {
		let n = Number(e), r = n % 100;
		if (r > 20 || r < 10) switch (r % 10) {
			case 1: return n + "st";
			case 2: return n + "nd";
			case 3: return n + "rd";
		}
		return n + "th";
	},
	era: Ve({
		values: {
			narrow: ["B", "A"],
			abbreviated: ["BC", "AD"],
			wide: ["Before Christ", "Anno Domini"]
		},
		defaultWidth: "wide"
	}),
	quarter: Ve({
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
	month: Ve({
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
	day: Ve({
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
	dayPeriod: Ve({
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
};
// ../../node_modules/date-fns/locale/_lib/buildMatchFn.js
function Ue(e) {
	return (t, n = {}) => {
		let r = n.width, i = r && e.matchPatterns[r] || e.matchPatterns[e.defaultMatchWidth], a = t.match(i);
		if (!a) return null;
		let o = a[0], s = r && e.parsePatterns[r] || e.parsePatterns[e.defaultParseWidth], c = Array.isArray(s) ? Ge(s, (e) => e.test(o)) : We(s, (e) => e.test(o)), l;
		l = e.valueCallback ? e.valueCallback(c) : c, l = n.valueCallback ? n.valueCallback(l) : l;
		let u = t.slice(o.length);
		return {
			value: l,
			rest: u
		};
	};
}
function We(e, t) {
	for (let n in e) if (Object.prototype.hasOwnProperty.call(e, n) && t(e[n])) return n;
}
function Ge(e, t) {
	for (let n = 0; n < e.length; n++) if (t(e[n])) return n;
}
// ../../node_modules/date-fns/locale/_lib/buildMatchPatternFn.js
function Ke(e) {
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
}
// ../../node_modules/date-fns/locale/en-US.js
var qe = {
	code: "en-US",
	formatDistance: Ie,
	formatLong: Re,
	formatRelative: Be,
	localize: He,
	match: {
		ordinalNumber: Ke({
			matchPattern: /^(\d+)(th|st|nd|rd)?/i,
			parsePattern: /\d+/i,
			valueCallback: (e) => parseInt(e, 10)
		}),
		era: Ue({
			matchPatterns: {
				narrow: /^(b|a)/i,
				abbreviated: /^(b\.?\s?c\.?|b\.?\s?c\.?\s?e\.?|a\.?\s?d\.?|c\.?\s?e\.?)/i,
				wide: /^(before christ|before common era|anno domini|common era)/i
			},
			defaultMatchWidth: "wide",
			parsePatterns: { any: [/^b/i, /^(a|c)/i] },
			defaultParseWidth: "any"
		}),
		quarter: Ue({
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
		month: Ue({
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
		day: Ue({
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
		dayPeriod: Ue({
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
// ../../node_modules/date-fns/getDayOfYear.js
function Je(e, t) {
	let n = R(e, t?.in);
	return ge(n, je(n)) + 1;
}
// ../../node_modules/date-fns/getISOWeek.js
function Ye(e, t) {
	let n = R(e, t?.in), r = +fe(n) - _e(n);
	return Math.round(r / se) + 1;
}
// ../../node_modules/date-fns/getWeekYear.js
function Xe(e, t) {
	let n = R(e, t?.in), r = n.getFullYear(), i = z(), a = t?.firstWeekContainsDate ?? t?.locale?.options?.firstWeekContainsDate ?? i.firstWeekContainsDate ?? i.locale?.options?.firstWeekContainsDate ?? 1, o = L(t?.in || e, 0);
	o.setFullYear(r + 1, 0, a), o.setHours(0, 0, 0, 0);
	let s = B(o, t), c = L(t?.in || e, 0);
	c.setFullYear(r, 0, a), c.setHours(0, 0, 0, 0);
	let l = B(c, t);
	return +n >= +s ? r + 1 : +n >= +l ? r : r - 1;
}
// ../../node_modules/date-fns/startOfWeekYear.js
function Ze(e, t) {
	let n = z(), r = t?.firstWeekContainsDate ?? t?.locale?.options?.firstWeekContainsDate ?? n.firstWeekContainsDate ?? n.locale?.options?.firstWeekContainsDate ?? 1, i = Xe(e, t), a = L(t?.in || e, 0);
	return a.setFullYear(i, 0, r), a.setHours(0, 0, 0, 0), B(a, t);
}
// ../../node_modules/date-fns/getWeek.js
function Qe(e, t) {
	let n = R(e, t?.in), r = +B(n, t) - Ze(n, t);
	return Math.round(r / se) + 1;
}
// ../../node_modules/date-fns/_lib/addLeadingZeros.js
function H(e, t) {
	return (e < 0 ? "-" : "") + Math.abs(e).toString().padStart(t, "0");
}
// ../../node_modules/date-fns/_lib/format/lightFormatters.js
var U = {
	y(e, t) {
		let n = e.getFullYear(), r = n > 0 ? n : 1 - n;
		return H(t === "yy" ? r % 100 : r, t.length);
	},
	M(e, t) {
		let n = e.getMonth();
		return t === "M" ? String(n + 1) : H(n + 1, 2);
	},
	d(e, t) {
		return H(e.getDate(), t.length);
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
		return H(e.getHours() % 12 || 12, t.length);
	},
	H(e, t) {
		return H(e.getHours(), t.length);
	},
	m(e, t) {
		return H(e.getMinutes(), t.length);
	},
	s(e, t) {
		return H(e.getSeconds(), t.length);
	},
	S(e, t) {
		let n = t.length, r = e.getMilliseconds();
		return H(Math.trunc(r * 10 ** (n - 3)), t.length);
	}
}, $e = {
	am: "am",
	pm: "pm",
	midnight: "midnight",
	noon: "noon",
	morning: "morning",
	afternoon: "afternoon",
	evening: "evening",
	night: "night"
}, et = {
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
		return U.y(e, t);
	},
	Y: function(e, t, n, r) {
		let i = Xe(e, r), a = i > 0 ? i : 1 - i;
		return t === "YY" ? H(a % 100, 2) : t === "Yo" ? n.ordinalNumber(a, { unit: "year" }) : H(a, t.length);
	},
	R: function(e, t) {
		return H(pe(e), t.length);
	},
	u: function(e, t) {
		return H(e.getFullYear(), t.length);
	},
	Q: function(e, t, n) {
		let r = Math.ceil((e.getMonth() + 1) / 3);
		switch (t) {
			case "Q": return String(r);
			case "QQ": return H(r, 2);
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
			case "qq": return H(r, 2);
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
			case "MM": return U.M(e, t);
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
			case "LL": return H(r + 1, 2);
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
		let i = Qe(e, r);
		return t === "wo" ? n.ordinalNumber(i, { unit: "week" }) : H(i, t.length);
	},
	I: function(e, t, n) {
		let r = Ye(e);
		return t === "Io" ? n.ordinalNumber(r, { unit: "week" }) : H(r, t.length);
	},
	d: function(e, t, n) {
		return t === "do" ? n.ordinalNumber(e.getDate(), { unit: "date" }) : U.d(e, t);
	},
	D: function(e, t, n) {
		let r = Je(e);
		return t === "Do" ? n.ordinalNumber(r, { unit: "dayOfYear" }) : H(r, t.length);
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
			case "ee": return H(a, 2);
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
			case "cc": return H(a, t.length);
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
			case "ii": return H(i, t.length);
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
		switch (i = r === 12 ? $e.noon : r === 0 ? $e.midnight : r / 12 >= 1 ? "pm" : "am", t) {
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
		switch (i = r >= 17 ? $e.evening : r >= 12 ? $e.afternoon : r >= 4 ? $e.morning : $e.night, t) {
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
		return U.h(e, t);
	},
	H: function(e, t, n) {
		return t === "Ho" ? n.ordinalNumber(e.getHours(), { unit: "hour" }) : U.H(e, t);
	},
	K: function(e, t, n) {
		let r = e.getHours() % 12;
		return t === "Ko" ? n.ordinalNumber(r, { unit: "hour" }) : H(r, t.length);
	},
	k: function(e, t, n) {
		let r = e.getHours();
		return r === 0 && (r = 24), t === "ko" ? n.ordinalNumber(r, { unit: "hour" }) : H(r, t.length);
	},
	m: function(e, t, n) {
		return t === "mo" ? n.ordinalNumber(e.getMinutes(), { unit: "minute" }) : U.m(e, t);
	},
	s: function(e, t, n) {
		return t === "so" ? n.ordinalNumber(e.getSeconds(), { unit: "second" }) : U.s(e, t);
	},
	S: function(e, t) {
		return U.S(e, t);
	},
	X: function(e, t, n) {
		let r = e.getTimezoneOffset();
		if (r === 0) return "Z";
		switch (t) {
			case "X": return nt(r);
			case "XXXX":
			case "XX": return W(r);
			default: return W(r, ":");
		}
	},
	x: function(e, t, n) {
		let r = e.getTimezoneOffset();
		switch (t) {
			case "x": return nt(r);
			case "xxxx":
			case "xx": return W(r);
			default: return W(r, ":");
		}
	},
	O: function(e, t, n) {
		let r = e.getTimezoneOffset();
		switch (t) {
			case "O":
			case "OO":
			case "OOO": return "GMT" + tt(r, ":");
			default: return "GMT" + W(r, ":");
		}
	},
	z: function(e, t, n) {
		let r = e.getTimezoneOffset();
		switch (t) {
			case "z":
			case "zz":
			case "zzz": return "GMT" + tt(r, ":");
			default: return "GMT" + W(r, ":");
		}
	},
	t: function(e, t, n) {
		return H(Math.trunc(e / 1e3), t.length);
	},
	T: function(e, t, n) {
		return H(+e, t.length);
	}
};
function tt(e, t = "") {
	let n = e > 0 ? "-" : "+", r = Math.abs(e), i = Math.trunc(r / 60), a = r % 60;
	return a === 0 ? n + String(i) : n + String(i) + t + H(a, 2);
}
function nt(e, t) {
	return e % 60 == 0 ? (e > 0 ? "-" : "+") + H(Math.abs(e) / 60, 2) : W(e, t);
}
function W(e, t = "") {
	let n = e > 0 ? "-" : "+", r = Math.abs(e), i = H(Math.trunc(r / 60), 2), a = H(r % 60, 2);
	return n + i + t + a;
}
// ../../node_modules/date-fns/_lib/format/longFormatters.js
var rt = (e, t) => {
	switch (e) {
		case "P": return t.date({ width: "short" });
		case "PP": return t.date({ width: "medium" });
		case "PPP": return t.date({ width: "long" });
		default: return t.date({ width: "full" });
	}
}, it = (e, t) => {
	switch (e) {
		case "p": return t.time({ width: "short" });
		case "pp": return t.time({ width: "medium" });
		case "ppp": return t.time({ width: "long" });
		default: return t.time({ width: "full" });
	}
}, at = {
	p: it,
	P: (e, t) => {
		let n = e.match(/(P+)(p+)?/) || [], r = n[1], i = n[2];
		if (!i) return rt(e, t);
		let a;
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
		return a.replace("{{date}}", rt(r, t)).replace("{{time}}", it(i, t));
	}
}, ot = /^D+$/, st = /^Y+$/, ct = [
	"D",
	"DD",
	"YY",
	"YYYY"
];
function lt(e) {
	return ot.test(e);
}
function ut(e) {
	return st.test(e);
}
function dt(e, t, n) {
	let r = ft(e, t, n);
	if (console.warn(r), ct.includes(e)) throw RangeError(r);
}
function ft(e, t, n) {
	let r = e[0] === "Y" ? "years" : "days of the month";
	return `Use \`${e.toLowerCase()}\` instead of \`${e}\` (in \`${t}\`) for formatting ${r} to the input \`${n}\`; see: https://github.com/date-fns/date-fns/blob/master/docs/unicodeTokens.md`;
}
// ../../node_modules/date-fns/format.js
var pt = /[yYQqMLwIdDecihHKkms]o|(\w)\1*|''|'(''|[^'])+('|$)|./g, mt = /P+p+|P+|p+|''|'(''|[^'])+('|$)|./g, ht = /^'([^]*?)'?$/, gt = /''/g, _t = /[a-zA-Z]/;
function vt(e, t, n) {
	let r = z(), i = n?.locale ?? r.locale ?? qe, a = n?.firstWeekContainsDate ?? n?.locale?.options?.firstWeekContainsDate ?? r.firstWeekContainsDate ?? r.locale?.options?.firstWeekContainsDate ?? 1, o = n?.weekStartsOn ?? n?.locale?.options?.weekStartsOn ?? r.weekStartsOn ?? r.locale?.options?.weekStartsOn ?? 0, s = R(e, n?.in);
	if (!we(s)) throw RangeError("Invalid time value");
	let c = t.match(mt).map((e) => {
		let t = e[0];
		if (t === "p" || t === "P") {
			let n = at[t];
			return n(e, i.formatLong);
		}
		return e;
	}).join("").match(pt).map((e) => {
		if (e === "''") return {
			isToken: !1,
			value: "'"
		};
		let t = e[0];
		if (t === "'") return {
			isToken: !1,
			value: yt(e)
		};
		if (et[t]) return {
			isToken: !0,
			value: e
		};
		if (t.match(_t)) throw RangeError("Format string contains an unescaped latin alphabet character `" + t + "`");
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
		(!n?.useAdditionalWeekYearTokens && ut(a) || !n?.useAdditionalDayOfYearTokens && lt(a)) && dt(a, t, String(e));
		let o = et[a[0]];
		return o(s, a, i.localize, l);
	}).join("");
}
function yt(e) {
	let t = e.match(ht);
	return t ? t[1].replace(gt, "'") : e;
}
// ../../node_modules/date-fns/getDaysInMonth.js
function bt(e, t) {
	let n = R(e, t?.in), r = n.getFullYear(), i = n.getMonth(), a = L(n, 0);
	return a.setFullYear(r, i + 1, 0), a.setHours(0, 0, 0, 0), a.getDate();
}
// ../../node_modules/date-fns/getMonth.js
function xt(e, t) {
	return R(e, t?.in).getMonth();
}
// ../../node_modules/date-fns/getYear.js
function St(e, t) {
	return R(e, t?.in).getFullYear();
}
// ../../node_modules/date-fns/isAfter.js
function Ct(e, t) {
	return +R(e) > +R(t);
}
// ../../node_modules/date-fns/isBefore.js
function wt(e, t) {
	return +R(e) < +R(t);
}
// ../../node_modules/date-fns/isSameMonth.js
function Tt(e, t, n) {
	let [r, i] = V(n?.in, e, t);
	return r.getFullYear() === i.getFullYear() && r.getMonth() === i.getMonth();
}
// ../../node_modules/date-fns/isSameYear.js
function Et(e, t, n) {
	let [r, i] = V(n?.in, e, t);
	return r.getFullYear() === i.getFullYear();
}
// ../../node_modules/date-fns/setMonth.js
function Dt(e, t, n) {
	let r = R(e, n?.in), i = r.getFullYear(), a = r.getDate(), o = L(n?.in || e, 0);
	o.setFullYear(i, t, 15), o.setHours(0, 0, 0, 0);
	let s = bt(o);
	return r.setMonth(t, Math.min(a, s)), r;
}
// ../../node_modules/date-fns/setYear.js
function Ot(e, t, n) {
	let r = R(e, n?.in);
	return isNaN(+r) ? L(n?.in || e, NaN) : (r.setFullYear(t), r);
}
// ../../node_modules/react-day-picker/dist/esm/helpers/getBroadcastWeeksInMonth.js
var kt = 5, At = 4;
function jt(e, t) {
	let n = t.startOfMonth(e), r = n.getDay() > 0 ? n.getDay() : 7, i = t.addDays(e, -r + 1), a = t.addDays(i, 34);
	return t.getMonth(e) === t.getMonth(a) ? kt : At;
}
// ../../node_modules/react-day-picker/dist/esm/helpers/startOfBroadcastWeek.js
function Mt(e, t) {
	let n = t.startOfMonth(e), r = n.getDay();
	return r === 1 ? n : r === 0 ? t.addDays(n, -6) : t.addDays(n, -1 * (r - 1));
}
// ../../node_modules/react-day-picker/dist/esm/helpers/endOfBroadcastWeek.js
function Nt(e, t) {
	let n = Mt(e, t), r = jt(e, t);
	return t.addDays(n, r * 7 - 1);
}
// ../../node_modules/react-day-picker/dist/esm/classes/DateLib.js
var G = class e {
	constructor(e, t) {
		this.Date = Date, this.today = () => this.overrides?.today ? this.overrides.today() : this.options.timeZone ? F.tz(this.options.timeZone) : new this.Date(), this.newDate = (e, t, n) => this.overrides?.newDate ? this.overrides.newDate(e, t, n) : this.options.timeZone ? new F(e, t, n, this.options.timeZone) : new Date(e, t, n), this.addDays = (e, t) => this.overrides?.addDays ? this.overrides.addDays(e, t) : le(e, t), this.addMonths = (e, t) => this.overrides?.addMonths ? this.overrides.addMonths(e, t) : ue(e, t), this.addWeeks = (e, t) => this.overrides?.addWeeks ? this.overrides.addWeeks(e, t) : ve(e, t), this.addYears = (e, t) => this.overrides?.addYears ? this.overrides.addYears(e, t) : ye(e, t), this.differenceInCalendarDays = (e, t) => this.overrides?.differenceInCalendarDays ? this.overrides.differenceInCalendarDays(e, t) : ge(e, t), this.differenceInCalendarMonths = (e, t) => this.overrides?.differenceInCalendarMonths ? this.overrides.differenceInCalendarMonths(e, t) : Te(e, t), this.eachMonthOfInterval = (e) => this.overrides?.eachMonthOfInterval ? this.overrides.eachMonthOfInterval(e) : Oe(e), this.eachYearOfInterval = (e) => {
			let t = this.overrides?.eachYearOfInterval ? this.overrides.eachYearOfInterval(e) : Me(e), n = new Set(t.map((e) => this.getYear(e)));
			if (n.size === t.length) return t;
			let r = [];
			return n.forEach((e) => {
				r.push(new Date(e, 0, 1));
			}), r;
		}, this.endOfBroadcastWeek = (e) => this.overrides?.endOfBroadcastWeek ? this.overrides.endOfBroadcastWeek(e) : Nt(e, this), this.endOfISOWeek = (e) => this.overrides?.endOfISOWeek ? this.overrides.endOfISOWeek(e) : Pe(e), this.endOfMonth = (e) => this.overrides?.endOfMonth ? this.overrides.endOfMonth(e) : Ee(e), this.endOfWeek = (e, t) => this.overrides?.endOfWeek ? this.overrides.endOfWeek(e, t) : Ne(e, this.options), this.endOfYear = (e) => this.overrides?.endOfYear ? this.overrides.endOfYear(e) : Ae(e), this.format = (e, t, n) => {
			let r = this.overrides?.format ? this.overrides.format(e, t, this.options) : vt(e, t, this.options);
			return this.options.numerals && this.options.numerals !== "latn" ? this.replaceDigits(r) : r;
		}, this.getISOWeek = (e) => this.overrides?.getISOWeek ? this.overrides.getISOWeek(e) : Ye(e), this.getMonth = (e, t) => this.overrides?.getMonth ? this.overrides.getMonth(e, this.options) : xt(e, this.options), this.getYear = (e, t) => this.overrides?.getYear ? this.overrides.getYear(e, this.options) : St(e, this.options), this.getWeek = (e, t) => this.overrides?.getWeek ? this.overrides.getWeek(e, this.options) : Qe(e, this.options), this.isAfter = (e, t) => this.overrides?.isAfter ? this.overrides.isAfter(e, t) : Ct(e, t), this.isBefore = (e, t) => this.overrides?.isBefore ? this.overrides.isBefore(e, t) : wt(e, t), this.isDate = (e) => this.overrides?.isDate ? this.overrides.isDate(e) : Ce(e), this.isSameDay = (e, t) => this.overrides?.isSameDay ? this.overrides.isSameDay(e, t) : Se(e, t), this.isSameMonth = (e, t) => this.overrides?.isSameMonth ? this.overrides.isSameMonth(e, t) : Tt(e, t), this.isSameYear = (e, t) => this.overrides?.isSameYear ? this.overrides.isSameYear(e, t) : Et(e, t), this.max = (e) => this.overrides?.max ? this.overrides.max(e) : be(e), this.min = (e) => this.overrides?.min ? this.overrides.min(e) : xe(e), this.setMonth = (e, t) => this.overrides?.setMonth ? this.overrides.setMonth(e, t) : Dt(e, t), this.setYear = (e, t) => this.overrides?.setYear ? this.overrides.setYear(e, t) : Ot(e, t), this.startOfBroadcastWeek = (e, t) => this.overrides?.startOfBroadcastWeek ? this.overrides.startOfBroadcastWeek(e, this) : Mt(e, this), this.startOfDay = (e) => this.overrides?.startOfDay ? this.overrides.startOfDay(e) : he(e), this.startOfISOWeek = (e) => this.overrides?.startOfISOWeek ? this.overrides.startOfISOWeek(e) : fe(e), this.startOfMonth = (e) => this.overrides?.startOfMonth ? this.overrides.startOfMonth(e) : ke(e), this.startOfWeek = (e, t) => this.overrides?.startOfWeek ? this.overrides.startOfWeek(e, this.options) : B(e, this.options), this.startOfYear = (e) => this.overrides?.startOfYear ? this.overrides.startOfYear(e) : je(e), this.options = {
			locale: qe,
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
var K = new G(), Pt = class {
	constructor(e, t, n = K) {
		this.date = e, this.displayMonth = t, this.outside = !(!t || n.isSameMonth(e, t)), this.dateLib = n;
	}
	isEqualTo(e) {
		return this.dateLib.isSameDay(e.date, this.date) && this.dateLib.isSameMonth(e.displayMonth, this.displayMonth);
	}
}, Ft = class {
	constructor(e, t) {
		this.date = e, this.weeks = t;
	}
}, It = class {
	constructor(e, t) {
		this.days = t, this.weekNumber = e;
	}
};
// ../../node_modules/react-day-picker/dist/esm/components/Button.js
function Lt(e) {
	return s.createElement("button", { ...e });
}
// ../../node_modules/react-day-picker/dist/esm/components/CaptionLabel.js
function Rt(e) {
	return s.createElement("span", { ...e });
}
// ../../node_modules/react-day-picker/dist/esm/components/Chevron.js
function zt(e) {
	let { size: t = 24, orientation: n = "left", className: r } = e;
	return s.createElement("svg", {
		className: r,
		width: t,
		height: t,
		viewBox: "0 0 24 24"
	}, n === "up" && s.createElement("polygon", { points: "6.77 17 12.5 11.43 18.24 17 20 15.28 12.5 8 5 15.28" }), n === "down" && s.createElement("polygon", { points: "6.77 8 12.5 13.57 18.24 8 20 9.72 12.5 17 5 9.72" }), n === "left" && s.createElement("polygon", { points: "16 18.112 9.81111111 12 16 5.87733333 14.0888889 4 6 12 14.0888889 20" }), n === "right" && s.createElement("polygon", { points: "8 18.112 14.18888889 12 8 5.87733333 9.91111111 4 18 12 9.91111111 20" }));
}
// ../../node_modules/react-day-picker/dist/esm/components/Day.js
function Bt(e) {
	let { day: t, modifiers: n, ...r } = e;
	return s.createElement("td", { ...r });
}
// ../../node_modules/react-day-picker/dist/esm/components/DayButton.js
function Vt(e) {
	let { day: t, modifiers: n, ...r } = e, i = s.useRef(null);
	return s.useEffect(() => {
		n.focused && i.current?.focus();
	}, [n.focused]), s.createElement("button", {
		ref: i,
		...r
	});
}
// ../../node_modules/react-day-picker/dist/esm/UI.js
var q;
(function(e) {
	e.Root = "root", e.Chevron = "chevron", e.Day = "day", e.DayButton = "day_button", e.CaptionLabel = "caption_label", e.Dropdowns = "dropdowns", e.Dropdown = "dropdown", e.DropdownRoot = "dropdown_root", e.Footer = "footer", e.MonthGrid = "month_grid", e.MonthCaption = "month_caption", e.MonthsDropdown = "months_dropdown", e.Month = "month", e.Months = "months", e.Nav = "nav", e.NextMonthButton = "button_next", e.PreviousMonthButton = "button_previous", e.Week = "week", e.Weeks = "weeks", e.Weekday = "weekday", e.Weekdays = "weekdays", e.WeekNumber = "week_number", e.WeekNumberHeader = "week_number_header", e.YearsDropdown = "years_dropdown";
})(q ||= {});
var J;
(function(e) {
	e.disabled = "disabled", e.hidden = "hidden", e.outside = "outside", e.focused = "focused", e.today = "today";
})(J ||= {});
var Y;
(function(e) {
	e.range_end = "range_end", e.range_middle = "range_middle", e.range_start = "range_start", e.selected = "selected";
})(Y ||= {});
var X;
(function(e) {
	e.weeks_before_enter = "weeks_before_enter", e.weeks_before_exit = "weeks_before_exit", e.weeks_after_enter = "weeks_after_enter", e.weeks_after_exit = "weeks_after_exit", e.caption_after_enter = "caption_after_enter", e.caption_after_exit = "caption_after_exit", e.caption_before_enter = "caption_before_enter", e.caption_before_exit = "caption_before_exit";
})(X ||= {});
// ../../node_modules/react-day-picker/dist/esm/components/Dropdown.js
function Ht(e) {
	let { options: t, className: n, components: r, classNames: i, ...a } = e, o = [i[q.Dropdown], n].join(" "), c = t?.find(({ value: e }) => e === a.value);
	return s.createElement("span", {
		"data-disabled": a.disabled,
		className: i[q.DropdownRoot]
	}, s.createElement(r.Select, {
		className: o,
		...a
	}, t?.map(({ value: e, label: t, disabled: n }) => s.createElement(r.Option, {
		key: e,
		value: e,
		disabled: n
	}, t))), s.createElement("span", {
		className: i[q.CaptionLabel],
		"aria-hidden": !0
	}, c?.label, s.createElement(r.Chevron, {
		orientation: "down",
		size: 18,
		className: i[q.Chevron]
	})));
}
// ../../node_modules/react-day-picker/dist/esm/components/DropdownNav.js
function Ut(e) {
	return s.createElement("div", { ...e });
}
// ../../node_modules/react-day-picker/dist/esm/components/Footer.js
function Wt(e) {
	return s.createElement("div", { ...e });
}
// ../../node_modules/react-day-picker/dist/esm/components/Month.js
function Gt(e) {
	let { calendarMonth: t, displayIndex: n, ...r } = e;
	return s.createElement("div", { ...r }, e.children);
}
// ../../node_modules/react-day-picker/dist/esm/components/MonthCaption.js
function Kt(e) {
	let { calendarMonth: t, displayIndex: n, ...r } = e;
	return s.createElement("div", { ...r });
}
// ../../node_modules/react-day-picker/dist/esm/components/MonthGrid.js
function qt(e) {
	return s.createElement("table", { ...e });
}
// ../../node_modules/react-day-picker/dist/esm/components/Months.js
function Jt(e) {
	return s.createElement("div", { ...e });
}
// ../../node_modules/react-day-picker/dist/esm/useDayPicker.js
var Yt = c(void 0);
function Xt() {
	let e = u(Yt);
	if (e === void 0) throw Error("useDayPicker() must be used within a custom component.");
	return e;
}
// ../../node_modules/react-day-picker/dist/esm/components/MonthsDropdown.js
function Zt(e) {
	let { components: t } = Xt();
	return s.createElement(t.Dropdown, { ...e });
}
// ../../node_modules/react-day-picker/dist/esm/components/Nav.js
function Qt(e) {
	let { onPreviousClick: t, onNextClick: n, previousMonth: r, nextMonth: i, ...a } = e, { components: o, classNames: c, labels: { labelPrevious: u, labelNext: d } } = Xt(), f = l((e) => {
		i && n?.(e);
	}, [i, n]), p = l((e) => {
		r && t?.(e);
	}, [r, t]);
	return s.createElement("nav", { ...a }, s.createElement(o.PreviousMonthButton, {
		type: "button",
		className: c[q.PreviousMonthButton],
		tabIndex: r ? void 0 : -1,
		"aria-disabled": !r || void 0,
		"aria-label": u(r),
		onClick: p
	}, s.createElement(o.Chevron, {
		disabled: !r || void 0,
		className: c[q.Chevron],
		orientation: "left"
	})), s.createElement(o.NextMonthButton, {
		type: "button",
		className: c[q.NextMonthButton],
		tabIndex: i ? void 0 : -1,
		"aria-disabled": !i || void 0,
		"aria-label": d(i),
		onClick: f
	}, s.createElement(o.Chevron, {
		disabled: !i || void 0,
		orientation: "right",
		className: c[q.Chevron]
	})));
}
// ../../node_modules/react-day-picker/dist/esm/components/NextMonthButton.js
function $t(e) {
	let { components: t } = Xt();
	return s.createElement(t.Button, { ...e });
}
// ../../node_modules/react-day-picker/dist/esm/components/Option.js
function en(e) {
	return s.createElement("option", { ...e });
}
// ../../node_modules/react-day-picker/dist/esm/components/PreviousMonthButton.js
function tn(e) {
	let { components: t } = Xt();
	return s.createElement(t.Button, { ...e });
}
// ../../node_modules/react-day-picker/dist/esm/components/Root.js
function nn(e) {
	let { rootRef: t, ...n } = e;
	return s.createElement("div", {
		...n,
		ref: t
	});
}
// ../../node_modules/react-day-picker/dist/esm/components/Select.js
function rn(e) {
	return s.createElement("select", { ...e });
}
// ../../node_modules/react-day-picker/dist/esm/components/Week.js
function an(e) {
	let { week: t, ...n } = e;
	return s.createElement("tr", { ...n });
}
// ../../node_modules/react-day-picker/dist/esm/components/Weekday.js
function on(e) {
	return s.createElement("th", { ...e });
}
// ../../node_modules/react-day-picker/dist/esm/components/Weekdays.js
function sn(e) {
	return s.createElement("thead", { "aria-hidden": !0 }, s.createElement("tr", { ...e }));
}
// ../../node_modules/react-day-picker/dist/esm/components/WeekNumber.js
function cn(e) {
	let { week: t, ...n } = e;
	return s.createElement("th", { ...n });
}
// ../../node_modules/react-day-picker/dist/esm/components/WeekNumberHeader.js
function ln(e) {
	return s.createElement("th", { ...e });
}
// ../../node_modules/react-day-picker/dist/esm/components/Weeks.js
function un(e) {
	return s.createElement("tbody", { ...e });
}
// ../../node_modules/react-day-picker/dist/esm/components/YearsDropdown.js
function dn(e) {
	let { components: t } = Xt();
	return s.createElement(t.Dropdown, { ...e });
}
// ../../node_modules/react-day-picker/dist/esm/components/custom-components.js
var fn = /* @__PURE__ */ e({
	Button: () => Lt,
	CaptionLabel: () => Rt,
	Chevron: () => zt,
	Day: () => Bt,
	DayButton: () => Vt,
	Dropdown: () => Ht,
	DropdownNav: () => Ut,
	Footer: () => Wt,
	Month: () => Gt,
	MonthCaption: () => Kt,
	MonthGrid: () => qt,
	Months: () => Jt,
	MonthsDropdown: () => Zt,
	Nav: () => Qt,
	NextMonthButton: () => $t,
	Option: () => en,
	PreviousMonthButton: () => tn,
	Root: () => nn,
	Select: () => rn,
	Week: () => an,
	WeekNumber: () => cn,
	WeekNumberHeader: () => ln,
	Weekday: () => on,
	Weekdays: () => sn,
	Weeks: () => un,
	YearsDropdown: () => dn
});
// ../../node_modules/react-day-picker/dist/esm/utils/rangeIncludesDate.js
function Z(e, t, n = !1, r = K) {
	let { from: i, to: a } = e, { differenceInCalendarDays: o, isSameDay: s } = r;
	return i && a ? (o(a, i) < 0 && ([i, a] = [a, i]), o(t, i) >= +!!n && o(a, t) >= +!!n) : !n && a ? s(a, t) : !n && i ? s(i, t) : !1;
}
// ../../node_modules/react-day-picker/dist/esm/utils/typeguards.js
function pn(e) {
	return !!(e && typeof e == "object" && "before" in e && "after" in e);
}
function mn(e) {
	return !!(e && typeof e == "object" && "from" in e);
}
function hn(e) {
	return !!(e && typeof e == "object" && "after" in e);
}
function gn(e) {
	return !!(e && typeof e == "object" && "before" in e);
}
function _n(e) {
	return !!(e && typeof e == "object" && "dayOfWeek" in e);
}
function vn(e, t) {
	return Array.isArray(e) && e.every(t.isDate);
}
// ../../node_modules/react-day-picker/dist/esm/utils/dateMatchModifiers.js
function Q(e, t, n = K) {
	let r = Array.isArray(t) ? t : [t], { isSameDay: i, differenceInCalendarDays: a, isAfter: o } = n;
	return r.some((t) => {
		if (typeof t == "boolean") return t;
		if (n.isDate(t)) return i(e, t);
		if (vn(t, n)) return t.includes(e);
		if (mn(t)) return Z(t, e, !1, n);
		if (_n(t)) return Array.isArray(t.dayOfWeek) ? t.dayOfWeek.includes(e.getDay()) : t.dayOfWeek === e.getDay();
		if (pn(t)) {
			let n = a(t.before, e), r = a(t.after, e), i = n > 0, s = r < 0;
			return o(t.before, t.after) ? s && i : i || s;
		}
		return hn(t) ? a(e, t.after) > 0 : gn(t) ? a(t.before, e) > 0 : typeof t == "function" && t(e);
	});
}
// ../../node_modules/react-day-picker/dist/esm/helpers/createGetModifiers.js
function yn(e, t, n, r, i) {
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
function bn(e, t, n = {}) {
	return Object.entries(e).filter(([, e]) => e === !0).reduce((e, [r]) => (n[r] ? e.push(n[r]) : t[J[r]] ? e.push(t[J[r]]) : t[Y[r]] && e.push(t[Y[r]]), e), [t[q.Day]]);
}
// ../../node_modules/react-day-picker/dist/esm/helpers/getComponents.js
function xn(e) {
	return {
		...fn,
		...e
	};
}
// ../../node_modules/react-day-picker/dist/esm/helpers/getDataAttributes.js
function Sn(e) {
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
function Cn() {
	let e = {};
	for (let t in q) e[q[t]] = `rdp-${q[t]}`;
	for (let t in J) e[J[t]] = `rdp-${J[t]}`;
	for (let t in Y) e[Y[t]] = `rdp-${Y[t]}`;
	for (let t in X) e[X[t]] = `rdp-${X[t]}`;
	return e;
}
// ../../node_modules/react-day-picker/dist/esm/formatters/formatCaption.js
function wn(e, t, n) {
	return (n ?? new G(t)).formatMonthYear(e);
}
var Tn = wn;
// ../../node_modules/react-day-picker/dist/esm/formatters/formatDay.js
function En(e, t, n) {
	return (n ?? new G(t)).format(e, "d");
}
// ../../node_modules/react-day-picker/dist/esm/formatters/formatMonthDropdown.js
function Dn(e, t = K) {
	return t.format(e, "LLLL");
}
// ../../node_modules/react-day-picker/dist/esm/formatters/formatWeekdayName.js
function On(e, t, n) {
	return (n ?? new G(t)).format(e, "cccccc");
}
// ../../node_modules/react-day-picker/dist/esm/formatters/formatWeekNumber.js
function kn(e, t = K) {
	return e < 10 ? t.formatNumber(`0${e.toLocaleString()}`) : t.formatNumber(`${e.toLocaleString()}`);
}
// ../../node_modules/react-day-picker/dist/esm/formatters/formatWeekNumberHeader.js
function An() {
	return "";
}
// ../../node_modules/react-day-picker/dist/esm/formatters/formatYearDropdown.js
function jn(e, t = K) {
	return t.format(e, "yyyy");
}
var Mn = jn, Nn = /* @__PURE__ */ e({
	formatCaption: () => wn,
	formatDay: () => En,
	formatMonthCaption: () => Tn,
	formatMonthDropdown: () => Dn,
	formatWeekNumber: () => kn,
	formatWeekNumberHeader: () => An,
	formatWeekdayName: () => On,
	formatYearCaption: () => Mn,
	formatYearDropdown: () => jn
});
// ../../node_modules/react-day-picker/dist/esm/helpers/getFormatters.js
function Pn(e) {
	return e?.formatMonthCaption && !e.formatCaption && (e.formatCaption = e.formatMonthCaption), e?.formatYearCaption && !e.formatYearDropdown && (e.formatYearDropdown = e.formatYearCaption), {
		...Nn,
		...e
	};
}
// ../../node_modules/react-day-picker/dist/esm/helpers/getMonthOptions.js
function Fn(e, t, n, r, i) {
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
function In(e, t = {}, n = {}) {
	let r = { ...t?.[q.Day] };
	return Object.entries(e).filter(([, e]) => e === !0).forEach(([e]) => {
		r = {
			...r,
			...n?.[e]
		};
	}), r;
}
// ../../node_modules/react-day-picker/dist/esm/helpers/getWeekdays.js
function Ln(e, t, n) {
	let r = e.today(), i = n ? e.startOfBroadcastWeek(r, e) : t ? e.startOfISOWeek(r) : e.startOfWeek(r), a = [];
	for (let t = 0; t < 7; t++) {
		let n = e.addDays(i, t);
		a.push(n);
	}
	return a;
}
// ../../node_modules/react-day-picker/dist/esm/helpers/getYearOptions.js
function Rn(e, t, n, r, i = !1) {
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
function zn(e, t, n, r) {
	let i = (r ?? new G(n)).format(e, "PPPP");
	return t.today && (i = `Today, ${i}`), t.selected && (i = `${i}, selected`), i;
}
var Bn = zn;
// ../../node_modules/react-day-picker/dist/esm/labels/labelGrid.js
function Vn(e, t, n) {
	return (n ?? new G(t)).formatMonthYear(e);
}
var Hn = Vn;
// ../../node_modules/react-day-picker/dist/esm/labels/labelGridcell.js
function Un(e, t, n, r) {
	let i = (r ?? new G(n)).format(e, "PPPP");
	return t?.today && (i = `Today, ${i}`), i;
}
// ../../node_modules/react-day-picker/dist/esm/labels/labelMonthDropdown.js
function Wn(e) {
	return "Choose the Month";
}
// ../../node_modules/react-day-picker/dist/esm/labels/labelNav.js
function Gn() {
	return "";
}
// ../../node_modules/react-day-picker/dist/esm/labels/labelNext.js
function Kn(e) {
	return "Go to the Next Month";
}
// ../../node_modules/react-day-picker/dist/esm/labels/labelPrevious.js
function qn(e) {
	return "Go to the Previous Month";
}
// ../../node_modules/react-day-picker/dist/esm/labels/labelWeekday.js
function Jn(e, t, n) {
	return (n ?? new G(t)).format(e, "cccc");
}
// ../../node_modules/react-day-picker/dist/esm/labels/labelWeekNumber.js
function Yn(e, t) {
	return `Week ${e}`;
}
// ../../node_modules/react-day-picker/dist/esm/labels/labelWeekNumberHeader.js
function Xn(e) {
	return "Week Number";
}
// ../../node_modules/react-day-picker/dist/esm/labels/labelYearDropdown.js
function Zn(e) {
	return "Choose the Year";
}
// ../../node_modules/react-day-picker/dist/esm/labels/index.js
var Qn = /* @__PURE__ */ e({
	labelCaption: () => Hn,
	labelDay: () => Bn,
	labelDayButton: () => zn,
	labelGrid: () => Vn,
	labelGridcell: () => Un,
	labelMonthDropdown: () => Wn,
	labelNav: () => Gn,
	labelNext: () => Kn,
	labelPrevious: () => qn,
	labelWeekNumber: () => Yn,
	labelWeekNumberHeader: () => Xn,
	labelWeekday: () => Jn,
	labelYearDropdown: () => Zn
}), $n = (e) => e instanceof HTMLElement ? e : null, er = (e) => [...e.querySelectorAll("[data-animated-month]") ?? []], tr = (e) => $n(e.querySelector("[data-animated-month]")), nr = (e) => $n(e.querySelector("[data-animated-caption]")), rr = (e) => $n(e.querySelector("[data-animated-weeks]")), ir = (e) => $n(e.querySelector("[data-animated-nav]")), ar = (e) => $n(e.querySelector("[data-animated-weekdays]"));
function or(e, t, { classNames: n, months: r, focused: i, dateLib: a }) {
	let o = m(null), s = m(r), c = m(!1);
	f(() => {
		let l = s.current;
		if (s.current = r, !t || !e.current || !(e.current instanceof HTMLElement) || r.length === 0 || l.length === 0 || r.length !== l.length) return;
		let u = a.isSameMonth(r[0].date, l[0].date), d = a.isAfter(r[0].date, l[0].date), f = d ? n[X.caption_after_enter] : n[X.caption_before_enter], p = d ? n[X.weeks_after_enter] : n[X.weeks_before_enter], m = o.current, h = e.current.cloneNode(!0);
		if (h instanceof HTMLElement ? (er(h).forEach((e) => {
			if (!(e instanceof HTMLElement)) return;
			let t = tr(e);
			t && e.contains(t) && e.removeChild(t);
			let n = nr(e);
			n && n.classList.remove(f);
			let r = rr(e);
			r && r.classList.remove(p);
		}), o.current = h) : o.current = null, c.current || u || i) return;
		let g = m instanceof HTMLElement ? er(m) : [], _ = er(e.current);
		if (_?.every((e) => e instanceof HTMLElement) && g && g.every((e) => e instanceof HTMLElement)) {
			c.current = !0;
			let t = [];
			e.current.style.isolation = "isolate";
			let r = ir(e.current);
			r && (r.style.zIndex = "1"), _.forEach((i, a) => {
				let o = g[a];
				if (!o) return;
				i.style.position = "relative", i.style.overflow = "hidden";
				let s = nr(i);
				s && s.classList.add(f);
				let l = rr(i);
				l && l.classList.add(p);
				let u = () => {
					c.current = !1, e.current && (e.current.style.isolation = ""), r && (r.style.zIndex = ""), s && s.classList.remove(f), l && l.classList.remove(p), i.style.position = "", i.style.overflow = "", i.contains(o) && i.removeChild(o);
				};
				t.push(u), o.style.pointerEvents = "none", o.style.position = "absolute", o.style.overflow = "hidden", o.setAttribute("aria-hidden", "true");
				let m = ar(o);
				m && (m.style.opacity = "0");
				let h = nr(o);
				h && (h.classList.add(d ? n[X.caption_before_exit] : n[X.caption_after_exit]), h.addEventListener("animationend", u));
				let _ = rr(o);
				_ && _.classList.add(d ? n[X.weeks_before_exit] : n[X.weeks_after_exit]), i.insertBefore(o, i.firstChild);
			});
		}
	});
}
// ../../node_modules/react-day-picker/dist/esm/helpers/getDates.js
function sr(e, t, n, r) {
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
function cr(e) {
	let t = [];
	return e.reduce((e, n) => {
		let r = n.weeks.reduce((e, t) => e.concat(t.days.slice()), t.slice());
		return e.concat(r.slice());
	}, t.slice());
}
// ../../node_modules/react-day-picker/dist/esm/helpers/getDisplayMonths.js
function lr(e, t, n, r) {
	let { numberOfMonths: i = 1 } = n, a = [];
	for (let n = 0; n < i; n++) {
		let i = r.addMonths(e, n);
		if (t && i > t) break;
		a.push(i);
	}
	return a;
}
// ../../node_modules/react-day-picker/dist/esm/helpers/getInitialMonth.js
function ur(e, t, n, r) {
	let { month: i, defaultMonth: a, today: o = r.today(), numberOfMonths: s = 1 } = e, c = i || a || o, { differenceInCalendarMonths: l, addMonths: u, startOfMonth: d } = r;
	return n && l(n, c) < s - 1 && (c = u(n, -1 * (s - 1))), t && l(c, t) < 0 && (c = t), d(c);
}
// ../../node_modules/react-day-picker/dist/esm/helpers/getMonths.js
function dr(e, t, n, r) {
	let { addDays: i, endOfBroadcastWeek: a, endOfISOWeek: o, endOfMonth: s, endOfWeek: c, getISOWeek: l, getWeek: u, startOfBroadcastWeek: d, startOfISOWeek: f, startOfWeek: p } = r, m = e.reduce((e, m) => {
		let h = n.broadcastCalendar ? d(m, r) : n.ISOWeek ? f(m) : p(m), g = n.broadcastCalendar ? a(m) : n.ISOWeek ? o(s(m)) : c(s(m)), _ = t.filter((e) => e >= h && e <= g), v = n.broadcastCalendar ? 35 : 42;
		if (n.fixedWeeks && _.length < v) {
			let e = t.filter((e) => {
				let t = v - _.length;
				return e > g && e <= i(g, t);
			});
			_.push(...e);
		}
		let y = new Ft(m, _.reduce((e, t) => {
			let i = n.ISOWeek ? l(t) : u(t), a = e.find((e) => e.weekNumber === i), o = new Pt(t, m, r);
			return a ? a.days.push(o) : e.push(new It(i, [o])), e;
		}, []));
		return e.push(y), e;
	}, []);
	return n.reverseMonths ? m.reverse() : m;
}
// ../../node_modules/react-day-picker/dist/esm/helpers/getNavMonth.js
function fr(e, t) {
	let { startMonth: n, endMonth: r } = e, { startOfYear: i, startOfDay: a, startOfMonth: o, endOfMonth: s, addYears: c, endOfYear: l, newDate: u, today: d } = t, { fromYear: f, toYear: p, fromMonth: m, toMonth: h } = e;
	!n && m && (n = m), !n && f && (n = t.newDate(f, 0, 1)), !r && h && (r = h), !r && p && (r = u(p, 11, 31));
	let g = e.captionLayout === "dropdown" || e.captionLayout === "dropdown-years";
	return n ? n = o(n) : f ? n = u(f, 0, 1) : !n && g && (n = i(c(e.today ?? d(), -100))), r ? r = s(r) : p ? r = u(p, 11, 31) : !r && g && (r = l(e.today ?? d())), [n && a(n), r && a(r)];
}
// ../../node_modules/react-day-picker/dist/esm/helpers/getNextMonth.js
function pr(e, t, n, r) {
	if (n.disableNavigation) return;
	let { pagedNavigation: i, numberOfMonths: a = 1 } = n, { startOfMonth: o, addMonths: s, differenceInCalendarMonths: c } = r, l = i ? a : 1, u = o(e);
	if (!t || !(c(t, e) < a)) return s(u, l);
}
// ../../node_modules/react-day-picker/dist/esm/helpers/getPreviousMonth.js
function mr(e, t, n, r) {
	if (n.disableNavigation) return;
	let { pagedNavigation: i, numberOfMonths: a } = n, { startOfMonth: o, addMonths: s, differenceInCalendarMonths: c } = r, l = i ? a ?? 1 : 1, u = o(e);
	if (!t || !(c(u, t) <= 0)) return s(u, -l);
}
// ../../node_modules/react-day-picker/dist/esm/helpers/getWeeks.js
function hr(e) {
	return e.reduce((e, t) => e.concat(t.weeks.slice()), [].slice());
}
// ../../node_modules/react-day-picker/dist/esm/helpers/useControlledValue.js
function gr(e, t) {
	let [n, r] = h(e);
	return [t === void 0 ? n : t, r];
}
// ../../node_modules/react-day-picker/dist/esm/useCalendar.js
function _r(e, t) {
	let [n, r] = fr(e, t), { startOfMonth: i, endOfMonth: a } = t, o = ur(e, n, r, t), [s, c] = gr(o, e.month ? o : void 0);
	d(() => {
		let i = ur(e, n, r, t);
		c(i);
	}, [e.timeZone]);
	let l = lr(s, r, e, t), u = dr(l, sr(l, e.endMonth ? a(e.endMonth) : void 0, e, t), e, t), f = hr(u), p = cr(u), m = mr(s, n, e, t), h = pr(s, r, e, t), { disableNavigation: g, onMonthChange: _ } = e, v = (e) => f.some((t) => t.days.some((t) => t.isEqualTo(e))), y = (e) => {
		if (g) return;
		let t = i(e);
		n && t < i(n) && (t = i(n)), r && t > i(r) && (t = i(r)), c(t), _?.(t);
	};
	return {
		months: u,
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
(function(e) {
	e[e.Today = 0] = "Today", e[e.Selected = 1] = "Selected", e[e.LastFocused = 2] = "LastFocused", e[e.FocusedModifier = 3] = "FocusedModifier";
})($ ||= {});
function vr(e) {
	return !e[J.disabled] && !e[J.hidden] && !e[J.outside];
}
function yr(e, t, n, r) {
	let i, a = -1;
	for (let o of e) {
		let e = t(o);
		vr(e) && (e[J.focused] && a < $.FocusedModifier ? (i = o, a = $.FocusedModifier) : r?.isEqualTo(o) && a < $.LastFocused ? (i = o, a = $.LastFocused) : n(o.date) && a < $.Selected ? (i = o, a = $.Selected) : e[J.today] && a < $.Today && (i = o, a = $.Today));
	}
	return i ||= e.find((e) => vr(t(e))), i;
}
// ../../node_modules/react-day-picker/dist/esm/helpers/getFocusableDate.js
function br(e, t, n, r, i, a, o) {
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
function xr(e, t, n, r, i, a, o, s = 0) {
	if (s > 365) return;
	let c = br(e, t, n.date, r, i, a, o), l = !!(a.disabled && Q(c, a.disabled, o)), u = !!(a.hidden && Q(c, a.hidden, o)), d = new Pt(c, c, o);
	return !l && !u ? d : xr(e, t, d, r, i, a, o, s + 1);
}
// ../../node_modules/react-day-picker/dist/esm/useFocus.js
function Sr(e, t, n, r, i) {
	let { autoFocus: a } = e, [o, s] = h(), c = yr(t.days, n, r || (() => !1), o), [l, u] = h(a ? c : void 0);
	return {
		isFocusTarget: (e) => !!c?.isEqualTo(e),
		setFocused: u,
		focused: l,
		blur: () => {
			s(l), u(void 0);
		},
		moveFocus: (n, r) => {
			if (!l) return;
			let a = xr(n, r, l, t.navStart, t.navEnd, e, i);
			a && (!e.disableNavigation || t.days.some((e) => e.isEqualTo(a))) && (t.goToDay(a), u(a));
		}
	};
}
// ../../node_modules/react-day-picker/dist/esm/selection/useMulti.js
function Cr(e, t) {
	let { selected: n, required: r, onSelect: i } = e, [a, o] = gr(n, i ? n : void 0), s = i ? n : a, { isSameDay: c } = t, l = (e) => s?.some((t) => c(t, e)) ?? !1, { min: u, max: d } = e;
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
function wr(e, t, n = 0, r = 0, i = !1, a = K) {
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
function Tr(e, t, n = K) {
	let r = Array.isArray(t) ? t : [t], i = e.from, a = n.differenceInCalendarDays(e.to, e.from), o = Math.min(a, 6);
	for (let e = 0; e <= o; e++) {
		if (r.includes(i.getDay())) return !0;
		i = n.addDays(i, 1);
	}
	return !1;
}
// ../../node_modules/react-day-picker/dist/esm/utils/rangeOverlaps.js
function Er(e, t, n = K) {
	return Z(e, t.from, !1, n) || Z(e, t.to, !1, n) || Z(t, e.from, !1, n) || Z(t, e.to, !1, n);
}
// ../../node_modules/react-day-picker/dist/esm/utils/rangeContainsModifiers.js
function Dr(e, t, n = K) {
	let r = Array.isArray(t) ? t : [t];
	if (r.filter((e) => typeof e != "function").some((t) => typeof t == "boolean" ? t : n.isDate(t) ? Z(e, t, !1, n) : vn(t, n) ? t.some((t) => Z(e, t, !1, n)) : mn(t) ? t.from && t.to ? Er(e, {
		from: t.from,
		to: t.to
	}, n) : !1 : _n(t) ? Tr(e, t.dayOfWeek, n) : pn(t) ? n.isAfter(t.before, t.after) ? Er(e, {
		from: n.addDays(t.after, 1),
		to: n.addDays(t.before, -1)
	}, n) : Q(e.from, t, n) || Q(e.to, t, n) : hn(t) || gn(t) ? Q(e.from, t, n) || Q(e.to, t, n) : !1)) return !0;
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
function Or(e, t) {
	let { disabled: n, excludeDisabled: r, selected: i, required: a, onSelect: o } = e, [s, c] = gr(i, o ? i : void 0), l = o ? i : s;
	return {
		selected: l,
		select: (i, s, u) => {
			let { min: d, max: f } = e, p = i ? wr(i, l, d, f, a, t) : void 0;
			return r && n && p?.from && p.to && Dr({
				from: p.from,
				to: p.to
			}, n, t) && (p.from = i, p.to = void 0), o || c(p), o?.(p, i, s, u), p;
		},
		isSelected: (e) => l && Z(l, e, !1, t)
	};
}
// ../../node_modules/react-day-picker/dist/esm/selection/useSingle.js
function kr(e, t) {
	let { selected: n, required: r, onSelect: i } = e, [a, o] = gr(n, i ? n : void 0), s = i ? n : a, { isSameDay: c } = t;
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
function Ar(e, t) {
	let n = kr(e, t), r = Cr(e, t), i = Or(e, t);
	switch (e.mode) {
		case "single": return n;
		case "multiple": return r;
		case "range": return i;
		default: return;
	}
}
// ../../node_modules/react-day-picker/dist/esm/DayPicker.js
function jr(e) {
	let t = e;
	t.timeZone && (t = { ...e }, t.today && (t.today = new F(t.today, t.timeZone)), t.month && (t.month = new F(t.month, t.timeZone)), t.defaultMonth && (t.defaultMonth = new F(t.defaultMonth, t.timeZone)), t.startMonth && (t.startMonth = new F(t.startMonth, t.timeZone)), t.endMonth && (t.endMonth = new F(t.endMonth, t.timeZone)), t.mode === "single" && t.selected ? t.selected = new F(t.selected, t.timeZone) : t.mode === "multiple" && t.selected ? t.selected = t.selected?.map((e) => new F(e, t.timeZone)) : t.mode === "range" && t.selected && (t.selected = {
		from: t.selected.from ? new F(t.selected.from, t.timeZone) : void 0,
		to: t.selected.to ? new F(t.selected.to, t.timeZone) : void 0
	}));
	let { components: n, formatters: r, labels: i, dateLib: a, locale: o, classNames: c } = p(() => {
		let e = {
			...qe,
			...t.locale
		};
		return {
			dateLib: new G({
				locale: e,
				weekStartsOn: t.broadcastCalendar ? 1 : t.weekStartsOn,
				firstWeekContainsDate: t.firstWeekContainsDate,
				useAdditionalWeekYearTokens: t.useAdditionalWeekYearTokens,
				useAdditionalDayOfYearTokens: t.useAdditionalDayOfYearTokens,
				timeZone: t.timeZone,
				numerals: t.numerals
			}, t.dateLib),
			components: xn(t.components),
			formatters: Pn(t.formatters),
			labels: {
				...Qn,
				...t.labels
			},
			locale: e,
			classNames: {
				...Cn(),
				...t.classNames
			}
		};
	}, [
		t.locale,
		t.broadcastCalendar,
		t.weekStartsOn,
		t.firstWeekContainsDate,
		t.useAdditionalWeekYearTokens,
		t.useAdditionalDayOfYearTokens,
		t.timeZone,
		t.numerals,
		t.dateLib,
		t.components,
		t.formatters,
		t.labels,
		t.classNames
	]), { captionLayout: u, mode: d, navLayout: f, numberOfMonths: h = 1, onDayBlur: g, onDayClick: _, onDayFocus: v, onDayKeyDown: y, onDayMouseEnter: b, onDayMouseLeave: x, onNextClick: S, onPrevClick: C, showWeekNumber: w, styles: T } = t, { formatCaption: ee, formatDay: te, formatMonthDropdown: ne, formatWeekNumber: E, formatWeekNumberHeader: re, formatWeekdayName: D, formatYearDropdown: O } = r, k = _r(t, a), { days: A, months: ie, navStart: ae, navEnd: j, previousMonth: M, nextMonth: N, goToMonth: P } = k, oe = yn(A, t, ae, j, a), { isSelected: se, select: ce, selected: I } = Ar(t, a) ?? {}, { blur: L, focused: R, isFocusTarget: le, moveFocus: ue, setFocused: de } = Sr(t, k, oe, se ?? (() => !1), a), { labelDayButton: z, labelGridcell: B, labelGrid: fe, labelMonthDropdown: pe, labelNav: me, labelPrevious: V, labelNext: he, labelWeekday: ge, labelWeekNumber: _e, labelWeekNumberHeader: ve, labelYearDropdown: ye } = i, be = p(() => Ln(a, t.ISOWeek), [a, t.ISOWeek]), xe = d !== void 0 || _ !== void 0, Se = l(() => {
		M && (P(M), C?.(M));
	}, [
		M,
		P,
		C
	]), Ce = l(() => {
		N && (P(N), S?.(N));
	}, [
		P,
		N,
		S
	]), we = l((e, t) => (n) => {
		n.preventDefault(), n.stopPropagation(), de(e), ce?.(e.date, t, n), _?.(e.date, t, n);
	}, [
		ce,
		_,
		de
	]), Te = l((e, t) => (n) => {
		de(e), v?.(e.date, t, n);
	}, [v, de]), Ee = l((e, t) => (n) => {
		L(), g?.(e.date, t, n);
	}, [L, g]), De = l((e, n) => (r) => {
		let i = {
			ArrowLeft: [r.shiftKey ? "month" : "day", t.dir === "rtl" ? "after" : "before"],
			ArrowRight: [r.shiftKey ? "month" : "day", t.dir === "rtl" ? "before" : "after"],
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
			ue(e, t);
		}
		y?.(e.date, n, r);
	}, [
		ue,
		y,
		t.dir
	]), Oe = l((e, t) => (n) => {
		b?.(e.date, t, n);
	}, [b]), ke = l((e, t) => (n) => {
		x?.(e.date, t, n);
	}, [x]), Ae = l((e) => (t) => {
		let n = Number(t.target.value), r = a.setMonth(a.startOfMonth(e), n);
		P(r);
	}, [a, P]), je = l((e) => (t) => {
		let n = Number(t.target.value), r = a.setYear(a.startOfMonth(e), n);
		P(r);
	}, [a, P]), { className: Me, style: Ne } = p(() => ({
		className: [c[q.Root], t.className].filter(Boolean).join(" "),
		style: {
			...T?.[q.Root],
			...t.style
		}
	}), [
		c,
		t.className,
		t.style,
		T
	]), Pe = Sn(t), Fe = m(null);
	or(Fe, !!t.animate, {
		classNames: c,
		months: ie,
		focused: R,
		dateLib: a
	});
	let Ie = {
		dayPickerProps: t,
		selected: I,
		select: ce,
		isSelected: se,
		months: ie,
		nextMonth: N,
		previousMonth: M,
		goToMonth: P,
		getModifiers: oe,
		components: n,
		classNames: c,
		styles: T,
		labels: i,
		formatters: r
	};
	return s.createElement(Yt.Provider, { value: Ie }, s.createElement(n.Root, {
		rootRef: t.animate ? Fe : void 0,
		className: Me,
		style: Ne,
		dir: t.dir,
		id: t.id,
		lang: t.lang,
		nonce: t.nonce,
		title: t.title,
		role: t.role,
		"aria-label": t["aria-label"],
		"aria-labelledby": t["aria-labelledby"],
		...Pe
	}, s.createElement(n.Months, {
		className: c[q.Months],
		style: T?.[q.Months]
	}, !t.hideNavigation && !f && s.createElement(n.Nav, {
		"data-animated-nav": t.animate ? "true" : void 0,
		className: c[q.Nav],
		style: T?.[q.Nav],
		"aria-label": me(),
		onPreviousClick: Se,
		onNextClick: Ce,
		previousMonth: M,
		nextMonth: N
	}), ie.map((e, i) => s.createElement(n.Month, {
		"data-animated-month": t.animate ? "true" : void 0,
		className: c[q.Month],
		style: T?.[q.Month],
		key: i,
		displayIndex: i,
		calendarMonth: e
	}, f === "around" && !t.hideNavigation && i === 0 && s.createElement(n.PreviousMonthButton, {
		type: "button",
		className: c[q.PreviousMonthButton],
		tabIndex: M ? void 0 : -1,
		"aria-disabled": !M || void 0,
		"aria-label": V(M),
		onClick: Se,
		"data-animated-button": t.animate ? "true" : void 0
	}, s.createElement(n.Chevron, {
		disabled: !M || void 0,
		className: c[q.Chevron],
		orientation: t.dir === "rtl" ? "right" : "left"
	})), s.createElement(n.MonthCaption, {
		"data-animated-caption": t.animate ? "true" : void 0,
		className: c[q.MonthCaption],
		style: T?.[q.MonthCaption],
		calendarMonth: e,
		displayIndex: i
	}, u?.startsWith("dropdown") ? s.createElement(n.DropdownNav, {
		className: c[q.Dropdowns],
		style: T?.[q.Dropdowns]
	}, (() => {
		let i = u === "dropdown" || u === "dropdown-months" ? s.createElement(n.MonthsDropdown, {
			key: "month",
			className: c[q.MonthsDropdown],
			"aria-label": pe(),
			classNames: c,
			components: n,
			disabled: !!t.disableNavigation,
			onChange: Ae(e.date),
			options: Fn(e.date, ae, j, r, a),
			style: T?.[q.Dropdown],
			value: a.getMonth(e.date)
		}) : s.createElement("span", { key: "month" }, ne(e.date, a)), o = u === "dropdown" || u === "dropdown-years" ? s.createElement(n.YearsDropdown, {
			key: "year",
			className: c[q.YearsDropdown],
			"aria-label": ye(a.options),
			classNames: c,
			components: n,
			disabled: !!t.disableNavigation,
			onChange: je(e.date),
			options: Rn(ae, j, r, a, !!t.reverseYears),
			style: T?.[q.Dropdown],
			value: a.getYear(e.date)
		}) : s.createElement("span", { key: "year" }, O(e.date, a));
		return a.getMonthYearOrder() === "year-first" ? [o, i] : [i, o];
	})(), s.createElement("span", {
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
	}, ee(e.date, a.options, a))) : s.createElement(n.CaptionLabel, {
		className: c[q.CaptionLabel],
		role: "status",
		"aria-live": "polite"
	}, ee(e.date, a.options, a))), f === "around" && !t.hideNavigation && i === h - 1 && s.createElement(n.NextMonthButton, {
		type: "button",
		className: c[q.NextMonthButton],
		tabIndex: N ? void 0 : -1,
		"aria-disabled": !N || void 0,
		"aria-label": he(N),
		onClick: Ce,
		"data-animated-button": t.animate ? "true" : void 0
	}, s.createElement(n.Chevron, {
		disabled: !N || void 0,
		className: c[q.Chevron],
		orientation: t.dir === "rtl" ? "left" : "right"
	})), i === h - 1 && f === "after" && !t.hideNavigation && s.createElement(n.Nav, {
		"data-animated-nav": t.animate ? "true" : void 0,
		className: c[q.Nav],
		style: T?.[q.Nav],
		"aria-label": me(),
		onPreviousClick: Se,
		onNextClick: Ce,
		previousMonth: M,
		nextMonth: N
	}), s.createElement(n.MonthGrid, {
		role: "grid",
		"aria-multiselectable": d === "multiple" || d === "range",
		"aria-label": fe(e.date, a.options, a) || void 0,
		className: c[q.MonthGrid],
		style: T?.[q.MonthGrid]
	}, !t.hideWeekdays && s.createElement(n.Weekdays, {
		"data-animated-weekdays": t.animate ? "true" : void 0,
		className: c[q.Weekdays],
		style: T?.[q.Weekdays]
	}, w && s.createElement(n.WeekNumberHeader, {
		"aria-label": ve(a.options),
		className: c[q.WeekNumberHeader],
		style: T?.[q.WeekNumberHeader],
		scope: "col"
	}, re()), be.map((e) => s.createElement(n.Weekday, {
		"aria-label": ge(e, a.options, a),
		className: c[q.Weekday],
		key: String(e),
		style: T?.[q.Weekday],
		scope: "col"
	}, D(e, a.options, a)))), s.createElement(n.Weeks, {
		"data-animated-weeks": t.animate ? "true" : void 0,
		className: c[q.Weeks],
		style: T?.[q.Weeks]
	}, e.weeks.map((e) => s.createElement(n.Week, {
		className: c[q.Week],
		key: e.weekNumber,
		style: T?.[q.Week],
		week: e
	}, w && s.createElement(n.WeekNumber, {
		week: e,
		style: T?.[q.WeekNumber],
		"aria-label": _e(e.weekNumber, { locale: o }),
		className: c[q.WeekNumber],
		scope: "row",
		role: "rowheader"
	}, E(e.weekNumber, a)), e.days.map((e) => {
		let { date: r } = e, i = oe(e);
		if (i[J.focused] = !i.hidden && !!R?.isEqualTo(e), i[Y.selected] = se?.(r) || i.selected, mn(I)) {
			let { from: e, to: t } = I;
			i[Y.range_start] = !!(e && t && a.isSameDay(r, e)), i[Y.range_end] = !!(e && t && a.isSameDay(r, t)), i[Y.range_middle] = Z(I, r, !0, a);
		}
		let o = In(i, T, t.modifiersStyles), l = bn(i, c, t.modifiersClassNames), u = !xe && !i.hidden ? B(r, i, a.options, a) : void 0;
		return s.createElement(n.Day, {
			key: `${a.format(r, "yyyy-MM-dd")}_${a.format(e.displayMonth, "yyyy-MM")}`,
			day: e,
			modifiers: i,
			className: l.join(" "),
			style: o,
			role: "gridcell",
			"aria-selected": i.selected || void 0,
			"aria-label": u,
			"data-day": a.format(r, "yyyy-MM-dd"),
			"data-month": e.outside ? a.format(r, "yyyy-MM") : void 0,
			"data-selected": i.selected || void 0,
			"data-disabled": i.disabled || void 0,
			"data-hidden": i.hidden || void 0,
			"data-outside": e.outside || void 0,
			"data-focused": i.focused || void 0,
			"data-today": i.today || void 0
		}, !i.hidden && xe ? s.createElement(n.DayButton, {
			className: c[q.DayButton],
			style: T?.[q.DayButton],
			type: "button",
			day: e,
			modifiers: i,
			disabled: i.disabled || void 0,
			tabIndex: le(e) ? 0 : -1,
			"aria-label": z(r, i, a.options, a),
			onClick: we(e, i),
			onBlur: Ee(e, i),
			onFocus: Te(e, i),
			onKeyDown: De(e, i),
			onMouseEnter: Oe(e, i),
			onMouseLeave: ke(e, i)
		}, te(r, a.options, a)) : !i.hidden && te(e.date, a.options, a));
	})))))))), t.footer && s.createElement(n.Footer, {
		className: c[q.Footer],
		style: T?.[q.Footer],
		role: "status",
		"aria-live": "polite"
	}, t.footer)));
}
// ../ui-foundation/src/lib/Calendar.tsx
function Mr({ rootRef: e, ...t }) {
	return /* @__PURE__ */ g("div", {
		"data-pc-ui": "",
		...t,
		ref: e,
		"data-slot": "calendar"
	});
}
function Nr({ className: e, classNames: t, components: o, formatters: s, locale: c, captionLayout: l = "label", showOutsideDays: u = !0, buttonVariant: d, ...f }) {
	let p = Cn();
	return /* @__PURE__ */ g(jr, {
		...f,
		locale: c,
		showOutsideDays: u,
		captionLayout: l,
		className: n("pc-calendar min-w-0 text-sm [--calendar-range-fill:var(--pc-color-accent,var(--pc-color-depth-2))]", e),
		formatters: {
			formatMonthDropdown: (e) => e.toLocaleString(c?.code, { month: "long" }),
			...s
		},
		classNames: {
			...p,
			months: n(p.months, "relative flex gap-3"),
			month: n(p.month, "min-w-0 flex-1"),
			nav: n(p.nav, "absolute inset-x-0 top-0 flex justify-between"),
			button_previous: n(p.button_previous, "size-8 rounded-[var(--pc-radius-button)] hover:bg-accent aria-disabled:opacity-50"),
			button_next: n(p.button_next, "size-8 rounded-[var(--pc-radius-button)] hover:bg-accent aria-disabled:opacity-50"),
			month_caption: n(p.month_caption, "flex h-9 items-center justify-center px-8 text-center font-medium"),
			dropdowns: n(p.dropdowns, "flex gap-1.5"),
			dropdown_root: n(p.dropdown_root, "relative rounded-[var(--pc-radius-button)] border border-border focus-within:ring-2 focus-within:ring-ring"),
			dropdown: n(p.dropdown, "absolute inset-0 opacity-0"),
			caption_label: n(p.caption_label, l !== "label" && "flex items-center gap-1 px-1.5"),
			month_grid: n(p.month_grid, "w-full table-fixed border-collapse"),
			weekday: n(p.weekday, "h-7 text-center text-xs font-normal text-muted-foreground"),
			day: n(p.day, "relative h-8 p-0 text-center align-middle"),
			outside: n(p.outside, "text-muted-foreground"),
			hidden: n(p.hidden, "invisible"),
			disabled: n(p.disabled, "opacity-40"),
			range_start: n(p.range_start, "isolate before:pointer-events-none before:absolute before:inset-y-0 before:start-1/2 before:end-0 before:-z-10 before:bg-[var(--calendar-range-fill)] [&:has([data-range-end=true])]:before:hidden"),
			range_middle: n(p.range_middle, "bg-[var(--calendar-range-fill)] text-accent-foreground"),
			range_end: n(p.range_end, "isolate after:pointer-events-none after:absolute after:inset-y-0 after:start-0 after:end-1/2 after:-z-10 after:bg-[var(--calendar-range-fill)] [&:has([data-range-start=true])]:after:hidden"),
			...t
		},
		components: {
			Root: Mr,
			Chevron: ({ orientation: e, className: t }) => e === "left" ? /* @__PURE__ */ g(i, { className: n("size-4 rtl:rotate-180", t) }) : e === "right" ? /* @__PURE__ */ g(r, { className: n("size-4 rtl:rotate-180", t) }) : /* @__PURE__ */ g(a, { className: n("size-4", t) }),
			DayButton: Pr,
			...o
		}
	});
}
function Pr({ day: e, modifiers: t, className: r, ...i }) {
	let a = m(null);
	d(() => {
		t.focused && a.current?.focus({ preventScroll: !0 });
	}, [t.focused]);
	let o = t.range_start || t.range_end, s = t.selected && !o && !t.range_middle;
	return /* @__PURE__ */ g("button", {
		"data-pc-ui": "",
		...i,
		ref: a,
		type: "button",
		"data-day": e.date.toLocaleDateString(),
		"data-selected-single": s,
		"data-range-start": t.range_start,
		"data-range-end": t.range_end,
		"data-range-middle": t.range_middle,
		"data-range-preview": t.preview_range || void 0,
		className: n("pc-calendar-day-button relative mx-auto flex h-8 w-full max-w-9 items-center justify-center rounded-[var(--pc-radius-button)] tabular-nums leading-none outline-none enabled:hover:bg-accent focus-visible:z-10 focus-visible:ring-2 focus-visible:ring-ring", t.today && "font-semibold underline decoration-1 underline-offset-4", "data-[selected-single=true]:bg-primary data-[selected-single=true]:text-primary-foreground", "data-[range-start=true]:bg-primary data-[range-start=true]:text-primary-foreground", "data-[range-end=true]:bg-primary data-[range-end=true]:text-primary-foreground", "data-[range-middle=true]:rounded-none", (s || o) && "enabled:hover:bg-primary enabled:hover:text-primary-foreground", r)
	});
}
// ../ui-foundation/src/lib/PickerCalendar.tsx
var Fr = /* @__PURE__ */ e({ PickerCalendar: () => Vr }), Ir = E(1, 0), Lr = E(9999, 11), Rr = 448, zr = 50;
function Br(e, t) {
	return e.closest("[role=gridcell]")?.getAttribute("data-day") ?? ee(t);
}
function Vr({ month: e, onMonthChange: n, onPick: a, locale: s = qe, today: c, minimum: l, maximum: u, ...d }) {
	let p = m(null), [v, y] = h(!1), [b, x] = h(), S = d.mode === "range";
	f(() => {
		let e = p.current;
		if (!S || !e) return;
		let t = () => {
			y(e.getBoundingClientRect().width >= Rr);
		};
		if (t(), typeof ResizeObserver > "u") return;
		let n = new ResizeObserver(t);
		return n.observe(e), () => {
			n.disconnect();
		};
	}, [S]);
	let C = l ? E(l.getUTCFullYear(), l.getUTCMonth()) : Ir, w = u ? E(u.getUTCFullYear(), u.getUTCMonth()) : Lr, T = v && C < w ? 2 : 1, te = E(w.getUTCFullYear(), w.getUTCMonth() - T + 1), ne = E(e.getUTCFullYear(), e.getUTCMonth()), re = ne < C ? C : ne, D = re > te ? te : re, O = D.getUTCFullYear(), k = D.getUTCMonth(), A = new Intl.DateTimeFormat(s.code, {
		month: "long",
		timeZone: "UTC"
	}), ie = Math.max(C.getUTCFullYear(), O - zr), ae = Math.min(w.getUTCFullYear(), O + zr), j = (e) => {
		x(void 0), n(e);
	}, M = S ? d.previewFrom : void 0, N = M && b ? [M.toISOString().slice(0, 10), b].sort() : void 0, P = {
		month: D,
		onMonthChange: j,
		startMonth: C,
		endMonth: w,
		today: c,
		locale: s,
		timeZone: "UTC",
		fixedWeeks: !0,
		hideNavigation: !0,
		showOutsideDays: !1,
		classNames: T === 1 ? { month_caption: "sr-only" } : void 0,
		disabled: [...l ? [{ before: l }] : [], ...u ? [{ after: u }] : []],
		modifiers: { preview_range: (e) => {
			if (!N) return !1;
			let t = ee(e), [n, r] = N;
			return t >= n && t <= r;
		} },
		modifiersClassNames: { preview_range: "bg-[var(--calendar-range-fill)] text-accent-foreground" },
		onDayFocus: (e, t, n) => {
			M && !t.disabled && x(Br(n.currentTarget, e));
		},
		onDayMouseEnter: (e, t, n) => {
			M && !t.disabled && x(Br(n.currentTarget, e));
		},
		onDayMouseLeave: (e, t, n) => {
			let r = n.currentTarget.ownerDocument.activeElement?.closest("[role=gridcell][data-day]")?.getAttribute("data-day");
			x(r ?? void 0);
		}
	};
	return /* @__PURE__ */ _("div", {
		"data-pc-ui": "",
		ref: p,
		className: "min-w-0",
		"data-calendar-panes": T,
		children: [/* @__PURE__ */ _("div", {
			"data-pc-ui": "",
			className: "grid grid-cols-[auto_minmax(0,1fr)_6rem_auto] items-center gap-1",
			children: [
				/* @__PURE__ */ g(t, {
					label: "Previous month",
					appearance: "ghost",
					variant: "neutral",
					size: "sm",
					iconOnly: !0,
					leadingIcon: /* @__PURE__ */ g(i, {}),
					disabled: D <= C,
					onClick: () => {
						j(E(O, k - 1));
					}
				}),
				/* @__PURE__ */ g(o, {
					label: "Month",
					hideLabel: !0,
					density: "compact",
					reserveMessageSpace: !1,
					searchable: !1,
					value: String(k),
					onChange: (e) => {
						j(E(O, Number(e.currentTarget.value)));
					},
					children: Array.from({ length: 12 }, (e, t) => {
						let n = E(O, t);
						return /* @__PURE__ */ g("option", {
							"data-pc-ui": "",
							value: t,
							disabled: n < C || n > w,
							children: A.format(n)
						}, t);
					})
				}),
				/* @__PURE__ */ g(o, {
					label: "Year",
					hideLabel: !0,
					density: "compact",
					reserveMessageSpace: !1,
					value: String(O),
					onChange: (e) => {
						j(E(Number(e.currentTarget.value), k));
					},
					children: Array.from({ length: ae - ie + 1 }, (e, t) => {
						let n = ie + t;
						return /* @__PURE__ */ g("option", {
							"data-pc-ui": "",
							value: n,
							children: n
						}, n);
					})
				}),
				/* @__PURE__ */ g(t, {
					label: "Next month",
					appearance: "ghost",
					variant: "neutral",
					size: "sm",
					iconOnly: !0,
					leadingIcon: /* @__PURE__ */ g(r, {}),
					disabled: D >= te,
					onClick: () => {
						j(E(O, k + 1));
					}
				})
			]
		}), d.mode === "range" ? /* @__PURE__ */ g(Nr, {
			...P,
			mode: "range",
			numberOfMonths: T,
			selected: d.selected,
			onSelect: (e, t, n, r) => {
				x(void 0), a(Br(r.currentTarget, t));
			}
		}) : /* @__PURE__ */ g(Nr, {
			...P,
			mode: "single",
			selected: d.selected,
			onSelect: (e, t, n, r) => {
				a(Br(r.currentTarget, t));
			}
		})]
	});
}
export { S as a, ne as c, y as i, te as l, Fr as n, re as o, v as r, T as s, Vr as t, w as u };
