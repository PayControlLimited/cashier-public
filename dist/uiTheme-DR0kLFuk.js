/* CASHIER_CORE_CRYPTO_SELECT=0 */
// ../../node_modules/colorjs.io/src/multiply-matrices.js
function e(e, t) {
	return e[0] * t[0] + e[1] * t[1] + e[2] * t[2];
}
function t(t, n, r = [
	0,
	0,
	0
]) {
	let i = e(t, n[0]), a = e(t, n[1]), o = e(t, n[2]);
	return r[0] = i, r[1] = a, r[2] = o, r;
}
// ../../node_modules/colorjs.io/src/util.js
function n(e) {
	return r(e) === "string";
}
function r(e) {
	return (Object.prototype.toString.call(e).match(/^\[object\s+(.*?)\]$/)[1] || "").toLowerCase();
}
function i(e, { precision: t = 16, unit: n }) {
	return a(e) ? "none" : (e = +o(e, t)) + (n ?? "");
}
function a(e) {
	return e === null;
}
function o(e, t) {
	if (e === 0) return 0;
	let n = ~~e, r = 0;
	n && t && (r = ~~Math.log10(Math.abs(n)) + 1);
	let i = 10 ** (t - r);
	return Math.floor(e * i + .5) / i;
}
function s(e, t, n) {
	return a(e) || isNaN(e) ? t : a(t) || isNaN(t) ? e : e + (t - e) * n;
}
function c(e, t, n) {
	return !e || !t || e === t || e[0] === t[0] && e[1] === t[1] || isNaN(n) || n === null ? n : s(t[0], t[1], function(e, t, n) {
		return (n - e) / (t - e);
	}(e[0], e[1], n));
}
function l(e, t, n) {
	return Math.max(Math.min(n, t), e);
}
function u(e, t) {
	return Math.sign(e) === Math.sign(t) ? e : -e;
}
function d(e, t) {
	return u(Math.abs(e) ** t, e);
}
function ee(e, t) {
	return t === 0 ? 0 : e / t;
}
function te(e, t, n = 0, r = e.length) {
	for (; n < r;) {
		let i = n + r >> 1;
		e[i] < t ? n = i + 1 : r = i;
	}
	return n;
}
function f(e, t) {
	if (e instanceof t) return !0;
	let n = t.name;
	for (; e;) {
		let t = Object.getPrototypeOf(e), r = t?.constructor?.name;
		if (r === n) return !0;
		if (!r || r === "Object") return !1;
		e = t;
	}
	return !1;
}
// ../../node_modules/colorjs.io/src/Type.js
var ne = class {
	type;
	coordMeta;
	coordRange;
	range;
	constructor(e, t) {
		if (typeof e == "object" && (this.coordMeta = e), t && (this.coordMeta = t, this.coordRange = t.range ?? t.refRange), typeof e == "string") {
			let t = e.trim().match(/^(?<type><[a-z]+>)(\[(?<min>-?[.\d]+),\s*(?<max>-?[.\d]+)\])?$/);
			if (!t) throw TypeError(`Cannot parse ${e} as a type definition.`);
			this.type = t.groups.type;
			let { min: n, max: r } = t.groups;
			(n || r) && (this.range = [+n, +r]);
		}
	}
	get computedRange() {
		return this.range ? this.range : this.type === "<percentage>" ? this.percentageRange() : this.type === "<angle>" ? [0, 360] : null;
	}
	get unit() {
		return this.type === "<percentage>" ? "%" : this.type === "<angle>" ? "deg" : "";
	}
	resolve(e) {
		if (this.type === "<angle>") return e;
		let t = this.computedRange, n = this.coordRange;
		return this.type === "<percentage>" && (n ??= this.percentageRange()), c(t, n, e);
	}
	serialize(e, t) {
		let n = this.type === "<percentage>" ? this.percentageRange(100) : this.computedRange, r = this.unit;
		return e = c(this.coordRange, n, e), i(e, {
			unit: r,
			precision: t
		});
	}
	toString() {
		let e = this.type;
		if (this.range) {
			let [t = "", n = ""] = this.range;
			e += `[${t},${n}]`;
		}
		return e;
	}
	percentageRange(e = 1) {
		let t;
		return t = this.coordMeta && this.coordMeta.range || this.coordRange && this.coordRange[0] >= 0 ? [0, 1] : [-1, 1], [t[0] * e, t[1] * e];
	}
	static get(e, t) {
		return f(e, this) ? e : new this(e, t);
	}
}, re = Symbol("instance"), ie = class e {
	type;
	name;
	spaceCoords;
	coords;
	id;
	alpha;
	constructor(e, t = e.space) {
		e[re] = this, this.type = "function", this.name = "color", Object.assign(this, e), this.space = t, this.type !== "custom" && (this.spaceCoords = Object.values(t.coords), this.coords ||= this.spaceCoords.map((e) => {
			let t = ["<number>", "<percentage>"];
			return e.type === "angle" && t.push("<angle>"), t;
		}), this.coords = this.coords.map((e, t) => {
			let n = this.spaceCoords[t];
			return typeof e == "string" && (e = e.trim().split(/\s*\|\s*/)), e.map((e) => ne.get(e, n));
		}));
	}
	serializeCoords(e, t, n) {
		return n = e.map((e, t) => ne.get(n?.[t] ?? this.coords[t][0], this.spaceCoords[t])), e.map((e, r) => n[r].serialize(e, t));
	}
	coerceCoords(e, t) {
		return Object.entries(this.space.coords).map(([n, r], i) => {
			let o = e[i];
			if (a(o) || isNaN(o)) return o;
			let s = t[i], c = this.coords[i].find((e) => e.type == s);
			if (!c) {
				let e = r.name || n;
				throw TypeError(`${s ?? o?.raw ?? o} not allowed for ${e} in ${this.name}()`);
			}
			return o = c.resolve(o), c.range && (t[i] = c.toString()), o;
		});
	}
	canSerialize() {
		return this.type === "function" || this.serialize;
	}
	parse(e) {
		return null;
	}
	static get(t, ...n) {
		return !t || f(t, this) ? t : t[re] ? t[re] : new e(t, ...n);
	}
}, p = new class {
	add(e, t, n) {
		if (typeof arguments[0] != "string") for (var e in arguments[0]) this.add(e, arguments[0][e], arguments[1]);
		else (Array.isArray(e) ? e : [e]).forEach(function(e) {
			this[e] = this[e] || [], t && this[e][n ? "unshift" : "push"](t);
		}, this);
	}
	run(e, t) {
		this[e] = this[e] || [], this[e].forEach(function(e) {
			e.call(t && t.context ? t.context : t, t);
		});
	}
}(), m = {
	D50: [
		.3457 / .3585,
		1,
		.2958 / .3585
	],
	D65: [
		.3127 / .329,
		1,
		.3583 / .329
	]
};
function ae(e) {
	return Array.isArray(e) ? e : m[e];
}
function oe(e, n, r, i = {}) {
	if (e = ae(e), n = ae(n), !e || !n) throw TypeError(`Missing white point to convert ${e ? "" : "from"}${!e && !n ? "/" : ""}${n ? "" : "to"}`);
	if (e === n) return r;
	let a = {
		W1: e,
		W2: n,
		XYZ: r,
		options: i
	};
	if (p.run("chromatic-adaptation-start", a), a.M || (a.W1 === m.D65 && a.W2 === m.D50 ? a.M = [
		[
			1.0479297925449969,
			.022946870601609652,
			-.05019226628920524
		],
		[
			.02962780877005599,
			.9904344267538799,
			-.017073799063418826
		],
		[
			-.009243040646204504,
			.015055191490298152,
			.7518742814281371
		]
	] : a.W1 === m.D50 && a.W2 === m.D65 && (a.M = [
		[
			.955473421488075,
			-.02309845494876471,
			.06325924320057072
		],
		[
			-.0283697093338637,
			1.0099953980813041,
			.021041441191917323
		],
		[
			.012314014864481998,
			-.020507649298898964,
			1.330365926242124
		]
	])), p.run("chromatic-adaptation-end", a), a.M) return t(a.XYZ, a.M);
	throw TypeError("Only Bradford CAT with white points D50 and D65 supported for now.");
}
// ../../node_modules/colorjs.io/src/defaults.js
var se = {
	gamut_mapping: "css",
	precision: 5,
	deltaE: "76",
	verbose: globalThis?.process?.env?.NODE_ENV?.toLowerCase() !== "test",
	warn: function(e) {
		this.verbose && globalThis?.console?.warn?.(e);
	}
};
// ../../node_modules/colorjs.io/src/parse.js
function ce(e, t) {
	let n = {
		str: String(e)?.trim(),
		options: t
	};
	if (p.run("parse-start", n), n.color) return n.color;
	n.parsed = fe(n.str);
	let r, i = n.options ? n.options.parseMeta ?? n.options.meta : null;
	if (n.parsed) {
		let t = n.parsed.name, a, o, s = n.parsed.args, c = s.map((e, t) => n.parsed.argMeta[t]?.type);
		if (t === "color") {
			let r = s.shift();
			c.shift();
			let i = r.startsWith("--") ? r.substring(2) : `--${r}`, l = [r, i];
			if (!(a = h.findFormat({
				name: t,
				id: l,
				type: "function"
			}))) {
				let t, a = r in h.registry ? r : i;
				if (a in h.registry) {
					let n = h.registry[a].formats?.color?.id;
					n && (t = `Did you mean ${e.replace("color(" + r, "color(" + n)}?`);
				}
				throw TypeError(`Cannot parse ${n.str}. ` + (t ?? "Missing a plugin?"));
			}
			o = a.space, a.id.startsWith("--") && !r.startsWith("--") && se.warn(`${o.name} is a non-standard space and not currently supported in the CSS spec. Use prefixed color(${a.id}) instead of color(${r}).`), r.startsWith("--") && !a.id.startsWith("--") && se.warn(`${o.name} is a standard space and supported in the CSS spec. Use color(${a.id}) instead of prefixed color(${r}).`);
		} else a = h.findFormat({
			name: t,
			type: "function"
		}), o = a.space;
		i && Object.assign(i, {
			format: a,
			formatId: a.name,
			types: c,
			commas: n.parsed.commas
		});
		let l = 1;
		n.parsed.lastAlpha && (l = n.parsed.args.pop(), i && (i.alphaType = c.pop()));
		let u = a.coords.length;
		if (s.length !== u) throw TypeError(`Expected ${u} coordinates for ${o.id} in ${n.str}), got ${s.length}`);
		s = a.coerceCoords(s, c), r = {
			spaceId: o.id,
			coords: s,
			alpha: l
		};
	} else e: for (let e of h.all) for (let t in e.formats) {
		let a = e.formats[t];
		if (a.type !== "custom" || a.test && !a.test(n.str)) continue;
		let o = e.getFormat(a), s = o.parse(n.str);
		if (s) {
			i && Object.assign(i, {
				format: o,
				formatId: t
			}), r = s;
			break e;
		}
	}
	if (!r) throw TypeError(`Could not parse ${e} as a color. Missing a plugin?`);
	return r.alpha = a(r.alpha) ? r.alpha : r.alpha === void 0 ? 1 : l(0, r.alpha, 1), r;
}
var le = {
	"%": .01,
	deg: 1,
	grad: .9,
	rad: 180 / Math.PI,
	turn: 360
}, ue = {
	function: /^([a-z]+)\(((?:calc\(NaN\)|.)+?)\)$/i,
	number: /^([-+]?(?:[0-9]*\.)?[0-9]+(e[-+]?[0-9]+)?)$/i,
	unitValue: RegExp(`(${Object.keys(le).join("|")})$`),
	singleArgument: /\/?\s*(none|NaN|calc\(NaN\)|[-+\w.]+(?:%|deg|g?rad|turn)?)/g
};
function de(e) {
	let t = {}, n = e.match(ue.unitValue)?.[0], r = t.raw = e;
	return n ? (t.type = n === "%" ? "<percentage>" : "<angle>", t.unit = n, t.unitless = Number(r.slice(0, -n.length)), r = t.unitless * le[n]) : ue.number.test(r) ? (r = Number(r), t.type = "<number>") : r === "none" ? r = null : r === "NaN" || r === "calc(NaN)" ? (r = NaN, t.type = "<number>") : t.type = "<ident>", {
		value: r,
		meta: t
	};
}
function fe(e) {
	if (!e) return;
	e = e.trim();
	let t = e.match(ue.function);
	if (t) {
		let e = [], n = [], r = !1, i = t[1].toLowerCase(), a = t[2].replace(ue.singleArgument, (t, a) => {
			let { value: o, meta: s } = de(a);
			return (t.startsWith("/") || i !== "color" && e.length === 3) && (r = !0), e.push(o), n.push(s), "";
		});
		return {
			name: i,
			args: e,
			argMeta: n,
			lastAlpha: r,
			commas: a.includes(","),
			rawName: t[1],
			rawArgs: t[2]
		};
	}
}
// ../../node_modules/colorjs.io/src/getColor.js
function pe(e, t) {
	if (Array.isArray(e)) return e.map((e) => pe(e, t));
	if (!e) throw TypeError("Empty color reference");
	n(e) && (e = ce(e, t));
	let r = e.space || e.spaceId;
	return typeof r == "string" && (e.space = h.get(r)), e.alpha === void 0 && (e.alpha = 1), e;
}
// ../../node_modules/colorjs.io/src/ColorSpace.js
var me = 75e-6, h = class e {
	constructor(t) {
		this.id = t.id, this.name = t.name, this.base = t.base ? e.get(t.base) : null, this.aliases = t.aliases, this.displaySpaces = t.displaySpaces?.map((t) => e.get(t)), this.bases = [];
		for (let e = this.base; e; e = e.base) this.bases.push(e);
		t.rgbGamut && (this.rgbGamut = t.rgbGamut), t.linearGamut && (this.linearGamut = t.linearGamut), this.base && (t.fromBase && (this.fromBase = t.fromBase), t.toBase && (this.toBase = t.toBase));
		let n = t.coords ?? this.base.coords;
		for (let e in n) "name" in n[e] || (n[e].name = e);
		this.coords = n;
		let r = t.white ?? this.base.white ?? "D65";
		this.white = ae(r), this.formats = t.formats ?? {};
		for (let e in this.formats) {
			let t = this.formats[e];
			t.type ||= "function", t.name ||= e;
		}
		this.formats.color?.id || (this.formats.color = {
			...this.formats.color ?? {},
			id: t.cssId || this.id
		}), this.gamutSpace = t.gamutSpace ? t.gamutSpace === "self" ? this : e.get(t.gamutSpace) : this.isPolar ? this.base : this, this.gamutSpace.isUnbounded && (this.inGamut = (e, t) => !0), this.M = t.M ?? {}, this.referred = t.referred, Object.defineProperty(this, "path", {
			value: he(this).reverse(),
			writable: !1,
			enumerable: !0,
			configurable: !0
		}), p.run("colorspace-init-end", this);
	}
	inGamut(e, { epsilon: t = me } = {}) {
		if (!this.equals(this.gamutSpace)) return e = this.to(this.gamutSpace, e), this.gamutSpace.inGamut(e, { epsilon: t });
		let n = Object.values(this.coords);
		return e.every((e, r) => {
			let i = n[r];
			if (i.type !== "angle" && i.range) {
				if (a(e)) return !0;
				let [n, r] = i.range;
				return (n === void 0 || e >= n - t) && (r === void 0 || e <= r + t);
			}
			return !0;
		});
	}
	get isUnbounded() {
		return Object.values(this.coords).every((e) => !("range" in e));
	}
	get cssId() {
		return this.formats?.color?.id || this.id;
	}
	get hueId() {
		for (let e in this.coords) if (this.coords[e].type === "angle") return e;
		return null;
	}
	get hueIndex() {
		return Object.keys(this.coords).findIndex((e) => this.coords[e].type === "angle");
	}
	get isPolar() {
		return this.hueId !== null;
	}
	getFormat(e) {
		if (!e) return null;
		e === "default" ? e = Object.values(this.formats)[0] : typeof e == "string" && (e = this.formats[e]);
		let t = ie.get(e, this);
		return t !== e && e.name in this.formats && (this.formats[e.name] = t), t;
	}
	equals(e) {
		return e ? this === e || this.id === e || this.id === e.id : !1;
	}
	to(t, n) {
		if (arguments.length === 1) {
			let e = pe(t);
			[t, n] = [e.space, e.coords];
		}
		if (t = e.get(t), this.equals(t)) return n;
		n = n.map((e) => a(e) ? 0 : e);
		let r = this.path, i = t.path, o, s;
		for (let e = 0; e < r.length && r[e].equals(i[e]); e++) o = r[e], s = e;
		if (!o) throw Error(`Cannot convert between color spaces ${this} and ${t}: no connection space was found`);
		for (let e = r.length - 1; e > s; e--) n = r[e].toBase(n);
		for (let e = s + 1; e < i.length; e++) n = i[e].fromBase(n);
		return n;
	}
	from(t, n) {
		if (arguments.length === 1) {
			let e = pe(t);
			[t, n] = [e.space, e.coords];
		}
		return (t = e.get(t)).to(this, n);
	}
	toString() {
		return `${this.name} (${this.id})`;
	}
	getMinCoords() {
		let e = [];
		for (let t in this.coords) {
			let n = this.coords[t], r = n.range || n.refRange;
			e.push(r?.min ?? 0);
		}
		return e;
	}
	static registry = {};
	static get all() {
		return [...new Set(Object.values(e.registry))];
	}
	static register(e, t) {
		if (arguments.length === 1 && (t = arguments[0], e = t.id), t = this.get(t), this.registry[e] && this.registry[e] !== t) throw Error(`Duplicate color space registration: '${e}'`);
		if (this.registry[e] = t, arguments.length === 1 && t.aliases) for (let e of t.aliases) this.register(e, t);
		return t;
	}
	static get(t, ...n) {
		if (!t || f(t, this)) return t;
		if (r(t) === "string") {
			let n = e.registry[t.toLowerCase()];
			if (!n) throw TypeError(`No color space found with id = "${t}"`);
			return n;
		}
		if (n.length) return e.get(...n);
		throw TypeError(`${t} is not a valid color space`);
	}
	static findFormat(t, n = e.all) {
		if (!t) return null;
		typeof t == "string" && (t = { name: t });
		for (let e of n) for (let [n, r] of Object.entries(e.formats)) {
			r.name ??= n, r.type ??= "function";
			let i = (!t.name || r.name === t.name) && (!t.type || r.type === t.type);
			if (t.id) {
				let e = r.ids || [r.id], n = Array.isArray(t.id) ? t.id : [t.id];
				i &&= n.some((t) => e.includes(t));
			}
			if (i) {
				let t = ie.get(r, e);
				return t !== r && (e.formats[r.name] = t), t;
			}
		}
		return null;
	}
	static resolveCoord(t, n) {
		let i = r(t), a, o;
		if (i === "string" ? t.includes(".") ? [a, o] = t.split(".") : [a, o] = [, t] : Array.isArray(t) ? [a, o] = t : (a = t.space, o = t.coordId), a = e.get(a), !(a ||= n)) throw TypeError(`Cannot resolve coordinate reference ${t}: No color space specified and relative references are not allowed here`);
		if ((i = r(o)) === "number" || i === "string" && o >= 0) {
			let e = Object.entries(a.coords)[o];
			if (e) return {
				space: a,
				id: e[0],
				index: o,
				...e[1]
			};
		}
		a = e.get(a);
		let s = o.toLowerCase(), c = 0;
		for (let e in a.coords) {
			let t = a.coords[e];
			if (e.toLowerCase() === s || t.name?.toLowerCase() === s) return {
				space: a,
				id: e,
				index: c,
				...t
			};
			c++;
		}
		throw TypeError(`No "${o}" coordinate found in ${a.name}. Its coordinates are: ${Object.keys(a.coords).join(", ")}`);
	}
	static DEFAULT_FORMAT = {
		type: "functions",
		name: "color"
	};
};
function he(e) {
	let t = [e];
	for (let n = e; n = n.base;) t.push(n);
	return t;
}
// ../../node_modules/colorjs.io/src/spaces/xyz-d65.js
var g = new h({
	id: "xyz-d65",
	name: "XYZ D65",
	coords: {
		x: {
			refRange: [0, 1],
			name: "X"
		},
		y: {
			refRange: [0, 1],
			name: "Y"
		},
		z: {
			refRange: [0, 1],
			name: "Z"
		}
	},
	white: "D65",
	formats: { color: { ids: ["xyz-d65", "xyz"] } },
	aliases: ["xyz"]
}), _ = class extends h {
	constructor(e) {
		e.coords ||= {
			r: {
				range: [0, 1],
				name: "Red"
			},
			g: {
				range: [0, 1],
				name: "Green"
			},
			b: {
				range: [0, 1],
				name: "Blue"
			}
		}, e.base ||= g;
		let t = e.toXYZ_M ?? e.M?.toXYZ, n = e.fromXYZ_M ?? e.M?.fromXYZ;
		e.referred ??= "display", super(e), t && n && (this.M.toXYZ = t, this.M.fromXYZ = n);
	}
	toBase(e) {
		let n = t(e, this.M.toXYZ);
		return this.white !== this.base.white && (n = oe(this.white, this.base.white, n)), n;
	}
	fromBase(e) {
		return e = oe(this.base.white, this.white, e), t(e, this.M.fromXYZ);
	}
}, ge = new h({
	id: "xyz-d50",
	name: "XYZ D50",
	white: "D50",
	base: g,
	fromBase: (e) => oe(g.white, "D50", e),
	toBase: (e) => oe("D50", g.white, e)
}), _e = 216 / 24389, et = 24 / 116, tt = 24389 / 27, nt = m.D50, rt = new h({
	id: "lab",
	name: "Lab",
	coords: {
		l: {
			refRange: [0, 100],
			name: "Lightness"
		},
		a: { refRange: [-125, 125] },
		b: { refRange: [-125, 125] }
	},
	white: nt,
	base: ge,
	fromBase(e) {
		let t = e.map((e, t) => e / nt[t]).map((e) => e > _e ? Math.cbrt(e) : (tt * e + 16) / 116);
		return [
			116 * t[1] - 16,
			500 * (t[0] - t[1]),
			200 * (t[1] - t[2])
		];
	},
	toBase(e) {
		let [t, n, r] = e, i = [];
		return i[1] = (t + 16) / 116, i[0] = n / 500 + i[1], i[2] = i[1] - r / 200, [
			i[0] > et ? i[0] ** 3 : (116 * i[0] - 16) / tt,
			e[0] > 8 ? ((e[0] + 16) / 116) ** 3 : e[0] / tt,
			i[2] > et ? i[2] ** 3 : (116 * i[2] - 16) / tt
		].map((e, t) => e * nt[t]);
	},
	formats: { lab: { coords: [
		"<percentage> | <number>",
		"<number> | <percentage>",
		"<number> | <percentage>"
	] } }
});
// ../../node_modules/colorjs.io/src/angles.js
function it(e) {
	return typeof e == "number" ? (e % 360 + 360) % 360 : e;
}
// ../../node_modules/colorjs.io/src/spaces/lch.js
var at = new h({
	id: "lch",
	name: "LCH",
	coords: {
		l: {
			refRange: [0, 100],
			name: "Lightness"
		},
		c: {
			refRange: [0, 150],
			name: "Chroma"
		},
		h: {
			refRange: [0, 360],
			type: "angle",
			name: "Hue"
		}
	},
	base: rt,
	fromBase(e) {
		if (this.ε === void 0) {
			let e = Object.values(this.base.coords)[1].refRange, t = e[1] - e[0];
			this.ε = t / 1e5;
		}
		let [t, n, r] = e, i = Math.abs(n) < this.ε && Math.abs(r) < this.ε, a = i ? null : it(Math.atan2(r, n) * 180 / Math.PI);
		return [
			t,
			i ? 0 : Math.sqrt(n ** 2 + r ** 2),
			a
		];
	},
	toBase(e) {
		let [t, n, r] = e, i = null, o = null;
		return a(r) || (n = n < 0 ? 0 : n, i = n * Math.cos(r * Math.PI / 180), o = n * Math.sin(r * Math.PI / 180)), [
			t,
			i,
			o
		];
	},
	formats: { lch: { coords: [
		"<percentage> | <number>",
		"<number> | <percentage>",
		"<number> | <angle>"
	] } }
}), ot = {
	XYZtoLMS: [
		[
			.819022437996703,
			.3619062600528904,
			-.1288737815209879
		],
		[
			.0329836539323885,
			.9292868615863434,
			.0361446663506424
		],
		[
			.0481771893596242,
			.2642395317527308,
			.6335478284694309
		]
	],
	LMStoXYZ: [
		[
			1.2268798758459243,
			-.5578149944602171,
			.2813910456659647
		],
		[
			-.0405757452148008,
			1.112286803280317,
			-.0717110580655164
		],
		[
			-.0763729366746601,
			-.4214933324022432,
			1.5869240198367816
		]
	],
	LMStoLab: [
		[
			.210454268309314,
			.7936177747023054,
			-.0040720430116193
		],
		[
			1.9779985324311684,
			-2.42859224204858,
			.450593709617411
		],
		[
			.0259040424655478,
			.7827717124575296,
			-.8086757549230774
		]
	],
	LabtoLMS: [
		[
			1,
			.3963377773761749,
			.2158037573099136
		],
		[
			1,
			-.1055613458156586,
			-.0638541728258133
		],
		[
			1,
			-.0894841775298119,
			-1.2914855480194092
		]
	]
}, st = new h({
	id: "oklab",
	name: "Oklab",
	coords: {
		l: {
			refRange: [0, 1],
			name: "Lightness"
		},
		a: { refRange: [-.4, .4] },
		b: { refRange: [-.4, .4] }
	},
	white: "D65",
	base: g,
	M: ot,
	fromBase(e) {
		let n = t(e, ot.XYZtoLMS);
		return n[0] = Math.cbrt(n[0]), n[1] = Math.cbrt(n[1]), n[2] = Math.cbrt(n[2]), t(n, ot.LMStoLab, n);
	},
	toBase(e) {
		let n = t(e, ot.LabtoLMS);
		return n[0] **= 3, n[1] **= 3, n[2] **= 3, t(n, ot.LMStoXYZ, n);
	},
	formats: { oklab: { coords: [
		"<percentage> | <number>",
		"<number> | <percentage>",
		"<number> | <percentage>"
	] } }
}), ct = new h({
	id: "oklch",
	name: "OkLCh",
	coords: {
		l: {
			refRange: [0, 1],
			name: "Lightness"
		},
		c: {
			refRange: [0, .4],
			name: "Chroma"
		},
		h: {
			refRange: [0, 360],
			type: "angle",
			name: "Hue"
		}
	},
	white: "D65",
	base: st,
	fromBase: at.fromBase,
	toBase: at.toBase,
	formats: { oklch: { coords: [
		"<percentage> | <number>",
		"<number> | <percentage>",
		"<number> | <angle>"
	] } }
}), lt = new _({
	id: "rec2020-linear",
	cssId: "--rec2020-linear",
	name: "Linear REC.2020",
	white: "D65",
	M: {
		toXYZ: [
			[
				.6369580483012914,
				.14461690358620832,
				.1688809751641721
			],
			[
				.2627002120112671,
				.6779980715188708,
				.05930171646986196
			],
			[
				0,
				.028072693049087428,
				1.060985057710791
			]
		],
		fromXYZ: [
			[
				1.716651187971268,
				-.355670783776392,
				-.25336628137366
			],
			[
				-.666684351832489,
				1.616481236634939,
				.0157685458139111
			],
			[
				.017639857445311,
				-.042770613257809,
				.942103121235474
			]
		]
	}
}), ut = new _({
	id: "rec2020",
	name: "REC.2020",
	base: lt,
	linearGamut: lt,
	toBase(e) {
		return e.map(function(e) {
			let t = e < 0 ? -1 : 1;
			return t * (e * t) ** 2.4;
		});
	},
	fromBase(e) {
		return e.map(function(e) {
			let t = e < 0 ? -1 : 1;
			return t * (e * t) ** (1 / 2.4);
		});
	}
}), dt = new _({
	id: "p3-linear",
	cssId: "display-p3-linear",
	name: "Linear P3",
	white: "D65",
	M: {
		toXYZ: [
			[
				.4865709486482162,
				.26566769316909306,
				.1982172852343625
			],
			[
				.2289745640697488,
				.6917385218365064,
				.079286914093745
			],
			[
				0,
				.04511338185890264,
				1.043944368900976
			]
		],
		fromXYZ: [
			[
				2.493496911941425,
				-.9313836179191239,
				-.40271078445071684
			],
			[
				-.8294889695615747,
				1.7626640603183463,
				.023624685841943577
			],
			[
				.03584583024378447,
				-.07617238926804182,
				.9568845240076872
			]
		]
	}
}), ft = new _({
	id: "srgb-linear",
	name: "Linear sRGB",
	white: "D65",
	M: {
		toXYZ: [
			[
				.41239079926595934,
				.357584339383878,
				.1804807884018343
			],
			[
				.21263900587151027,
				.715168678767756,
				.07219231536073371
			],
			[
				.01933081871559182,
				.11919477979462598,
				.9505321522496607
			]
		],
		fromXYZ: [
			[
				3.2409699419045226,
				-1.537383177570094,
				-.4986107602930034
			],
			[
				-.9692436362808796,
				1.8759675015077202,
				.04155505740717559
			],
			[
				.05563007969699366,
				-.20397695888897652,
				1.0569715142428786
			]
		]
	}
}), pt = {
	aliceblue: [
		240 / 255,
		248 / 255,
		1
	],
	antiquewhite: [
		250 / 255,
		235 / 255,
		215 / 255
	],
	aqua: [
		0,
		1,
		1
	],
	aquamarine: [
		127 / 255,
		1,
		212 / 255
	],
	azure: [
		240 / 255,
		1,
		1
	],
	beige: [
		245 / 255,
		245 / 255,
		220 / 255
	],
	bisque: [
		1,
		228 / 255,
		196 / 255
	],
	black: [
		0,
		0,
		0
	],
	blanchedalmond: [
		1,
		235 / 255,
		205 / 255
	],
	blue: [
		0,
		0,
		1
	],
	blueviolet: [
		138 / 255,
		43 / 255,
		226 / 255
	],
	brown: [
		165 / 255,
		42 / 255,
		42 / 255
	],
	burlywood: [
		222 / 255,
		184 / 255,
		135 / 255
	],
	cadetblue: [
		95 / 255,
		158 / 255,
		160 / 255
	],
	chartreuse: [
		127 / 255,
		1,
		0
	],
	chocolate: [
		210 / 255,
		105 / 255,
		30 / 255
	],
	coral: [
		1,
		127 / 255,
		80 / 255
	],
	cornflowerblue: [
		100 / 255,
		149 / 255,
		237 / 255
	],
	cornsilk: [
		1,
		248 / 255,
		220 / 255
	],
	crimson: [
		220 / 255,
		20 / 255,
		60 / 255
	],
	cyan: [
		0,
		1,
		1
	],
	darkblue: [
		0,
		0,
		139 / 255
	],
	darkcyan: [
		0,
		139 / 255,
		139 / 255
	],
	darkgoldenrod: [
		184 / 255,
		134 / 255,
		11 / 255
	],
	darkgray: [
		169 / 255,
		169 / 255,
		169 / 255
	],
	darkgreen: [
		0,
		100 / 255,
		0
	],
	darkgrey: [
		169 / 255,
		169 / 255,
		169 / 255
	],
	darkkhaki: [
		189 / 255,
		183 / 255,
		107 / 255
	],
	darkmagenta: [
		139 / 255,
		0,
		139 / 255
	],
	darkolivegreen: [
		85 / 255,
		107 / 255,
		47 / 255
	],
	darkorange: [
		1,
		140 / 255,
		0
	],
	darkorchid: [
		.6,
		50 / 255,
		.8
	],
	darkred: [
		139 / 255,
		0,
		0
	],
	darksalmon: [
		233 / 255,
		150 / 255,
		122 / 255
	],
	darkseagreen: [
		143 / 255,
		188 / 255,
		143 / 255
	],
	darkslateblue: [
		72 / 255,
		61 / 255,
		139 / 255
	],
	darkslategray: [
		47 / 255,
		79 / 255,
		79 / 255
	],
	darkslategrey: [
		47 / 255,
		79 / 255,
		79 / 255
	],
	darkturquoise: [
		0,
		206 / 255,
		209 / 255
	],
	darkviolet: [
		148 / 255,
		0,
		211 / 255
	],
	deeppink: [
		1,
		20 / 255,
		147 / 255
	],
	deepskyblue: [
		0,
		191 / 255,
		1
	],
	dimgray: [
		105 / 255,
		105 / 255,
		105 / 255
	],
	dimgrey: [
		105 / 255,
		105 / 255,
		105 / 255
	],
	dodgerblue: [
		30 / 255,
		144 / 255,
		1
	],
	firebrick: [
		178 / 255,
		34 / 255,
		34 / 255
	],
	floralwhite: [
		1,
		250 / 255,
		240 / 255
	],
	forestgreen: [
		34 / 255,
		139 / 255,
		34 / 255
	],
	fuchsia: [
		1,
		0,
		1
	],
	gainsboro: [
		220 / 255,
		220 / 255,
		220 / 255
	],
	ghostwhite: [
		248 / 255,
		248 / 255,
		1
	],
	gold: [
		1,
		215 / 255,
		0
	],
	goldenrod: [
		218 / 255,
		165 / 255,
		32 / 255
	],
	gray: [
		128 / 255,
		128 / 255,
		128 / 255
	],
	green: [
		0,
		128 / 255,
		0
	],
	greenyellow: [
		173 / 255,
		1,
		47 / 255
	],
	grey: [
		128 / 255,
		128 / 255,
		128 / 255
	],
	honeydew: [
		240 / 255,
		1,
		240 / 255
	],
	hotpink: [
		1,
		105 / 255,
		180 / 255
	],
	indianred: [
		205 / 255,
		92 / 255,
		92 / 255
	],
	indigo: [
		75 / 255,
		0,
		130 / 255
	],
	ivory: [
		1,
		1,
		240 / 255
	],
	khaki: [
		240 / 255,
		230 / 255,
		140 / 255
	],
	lavender: [
		230 / 255,
		230 / 255,
		250 / 255
	],
	lavenderblush: [
		1,
		240 / 255,
		245 / 255
	],
	lawngreen: [
		124 / 255,
		252 / 255,
		0
	],
	lemonchiffon: [
		1,
		250 / 255,
		205 / 255
	],
	lightblue: [
		173 / 255,
		216 / 255,
		230 / 255
	],
	lightcoral: [
		240 / 255,
		128 / 255,
		128 / 255
	],
	lightcyan: [
		224 / 255,
		1,
		1
	],
	lightgoldenrodyellow: [
		250 / 255,
		250 / 255,
		210 / 255
	],
	lightgray: [
		211 / 255,
		211 / 255,
		211 / 255
	],
	lightgreen: [
		144 / 255,
		238 / 255,
		144 / 255
	],
	lightgrey: [
		211 / 255,
		211 / 255,
		211 / 255
	],
	lightpink: [
		1,
		182 / 255,
		193 / 255
	],
	lightsalmon: [
		1,
		160 / 255,
		122 / 255
	],
	lightseagreen: [
		32 / 255,
		178 / 255,
		170 / 255
	],
	lightskyblue: [
		135 / 255,
		206 / 255,
		250 / 255
	],
	lightslategray: [
		119 / 255,
		136 / 255,
		.6
	],
	lightslategrey: [
		119 / 255,
		136 / 255,
		.6
	],
	lightsteelblue: [
		176 / 255,
		196 / 255,
		222 / 255
	],
	lightyellow: [
		1,
		1,
		224 / 255
	],
	lime: [
		0,
		1,
		0
	],
	limegreen: [
		50 / 255,
		205 / 255,
		50 / 255
	],
	linen: [
		250 / 255,
		240 / 255,
		230 / 255
	],
	magenta: [
		1,
		0,
		1
	],
	maroon: [
		128 / 255,
		0,
		0
	],
	mediumaquamarine: [
		.4,
		205 / 255,
		170 / 255
	],
	mediumblue: [
		0,
		0,
		205 / 255
	],
	mediumorchid: [
		186 / 255,
		85 / 255,
		211 / 255
	],
	mediumpurple: [
		147 / 255,
		112 / 255,
		219 / 255
	],
	mediumseagreen: [
		60 / 255,
		179 / 255,
		113 / 255
	],
	mediumslateblue: [
		123 / 255,
		104 / 255,
		238 / 255
	],
	mediumspringgreen: [
		0,
		250 / 255,
		154 / 255
	],
	mediumturquoise: [
		72 / 255,
		209 / 255,
		.8
	],
	mediumvioletred: [
		199 / 255,
		21 / 255,
		133 / 255
	],
	midnightblue: [
		25 / 255,
		25 / 255,
		112 / 255
	],
	mintcream: [
		245 / 255,
		1,
		250 / 255
	],
	mistyrose: [
		1,
		228 / 255,
		225 / 255
	],
	moccasin: [
		1,
		228 / 255,
		181 / 255
	],
	navajowhite: [
		1,
		222 / 255,
		173 / 255
	],
	navy: [
		0,
		0,
		128 / 255
	],
	oldlace: [
		253 / 255,
		245 / 255,
		230 / 255
	],
	olive: [
		128 / 255,
		128 / 255,
		0
	],
	olivedrab: [
		107 / 255,
		142 / 255,
		35 / 255
	],
	orange: [
		1,
		165 / 255,
		0
	],
	orangered: [
		1,
		69 / 255,
		0
	],
	orchid: [
		218 / 255,
		112 / 255,
		214 / 255
	],
	palegoldenrod: [
		238 / 255,
		232 / 255,
		170 / 255
	],
	palegreen: [
		152 / 255,
		251 / 255,
		152 / 255
	],
	paleturquoise: [
		175 / 255,
		238 / 255,
		238 / 255
	],
	palevioletred: [
		219 / 255,
		112 / 255,
		147 / 255
	],
	papayawhip: [
		1,
		239 / 255,
		213 / 255
	],
	peachpuff: [
		1,
		218 / 255,
		185 / 255
	],
	peru: [
		205 / 255,
		133 / 255,
		63 / 255
	],
	pink: [
		1,
		192 / 255,
		203 / 255
	],
	plum: [
		221 / 255,
		160 / 255,
		221 / 255
	],
	powderblue: [
		176 / 255,
		224 / 255,
		230 / 255
	],
	purple: [
		128 / 255,
		0,
		128 / 255
	],
	rebeccapurple: [
		.4,
		.2,
		.6
	],
	red: [
		1,
		0,
		0
	],
	rosybrown: [
		188 / 255,
		143 / 255,
		143 / 255
	],
	royalblue: [
		65 / 255,
		105 / 255,
		225 / 255
	],
	saddlebrown: [
		139 / 255,
		69 / 255,
		19 / 255
	],
	salmon: [
		250 / 255,
		128 / 255,
		114 / 255
	],
	sandybrown: [
		244 / 255,
		164 / 255,
		96 / 255
	],
	seagreen: [
		46 / 255,
		139 / 255,
		87 / 255
	],
	seashell: [
		1,
		245 / 255,
		238 / 255
	],
	sienna: [
		160 / 255,
		82 / 255,
		45 / 255
	],
	silver: [
		192 / 255,
		192 / 255,
		192 / 255
	],
	skyblue: [
		135 / 255,
		206 / 255,
		235 / 255
	],
	slateblue: [
		106 / 255,
		90 / 255,
		205 / 255
	],
	slategray: [
		112 / 255,
		128 / 255,
		144 / 255
	],
	slategrey: [
		112 / 255,
		128 / 255,
		144 / 255
	],
	snow: [
		1,
		250 / 255,
		250 / 255
	],
	springgreen: [
		0,
		1,
		127 / 255
	],
	steelblue: [
		70 / 255,
		130 / 255,
		180 / 255
	],
	tan: [
		210 / 255,
		180 / 255,
		140 / 255
	],
	teal: [
		0,
		128 / 255,
		128 / 255
	],
	thistle: [
		216 / 255,
		191 / 255,
		216 / 255
	],
	tomato: [
		1,
		99 / 255,
		71 / 255
	],
	turquoise: [
		64 / 255,
		224 / 255,
		208 / 255
	],
	violet: [
		238 / 255,
		130 / 255,
		238 / 255
	],
	wheat: [
		245 / 255,
		222 / 255,
		179 / 255
	],
	white: [
		1,
		1,
		1
	],
	whitesmoke: [
		245 / 255,
		245 / 255,
		245 / 255
	],
	yellow: [
		1,
		1,
		0
	],
	yellowgreen: [
		154 / 255,
		205 / 255,
		50 / 255
	]
}, mt = [
	,
	,
	,
].fill("<percentage> | <number>[0, 255]"), ht = [
	,
	,
	,
].fill("<number>[0, 255]"), v = new _({
	id: "srgb",
	name: "sRGB",
	base: ft,
	linearGamut: ft,
	fromBase: (e) => e.map((e) => {
		let t = e < 0 ? -1 : 1, n = e * t;
		return n > .0031308 ? t * (1.055 * n ** (1 / 2.4) - .055) : 12.92 * e;
	}),
	toBase: (e) => e.map((e) => {
		let t = e < 0 ? -1 : 1, n = e * t;
		return n <= .04045 ? e / 12.92 : t * ((n + .055) / 1.055) ** 2.4;
	}),
	formats: {
		rgb: { coords: mt },
		rgb_number: {
			name: "rgb",
			commas: !0,
			coords: ht,
			alpha: !1
		},
		color: {},
		rgba: {
			coords: mt,
			commas: !0,
			alpha: !0
		},
		rgba_number: {
			name: "rgba",
			commas: !0,
			coords: ht
		},
		hex: {
			type: "custom",
			toGamut: !0,
			test: (e) => /^#(([a-f0-9]{2}){3,4}|[a-f0-9]{3,4})$/i.test(e),
			parse(e) {
				e.length <= 5 && (e = e.replace(/[a-f0-9]/gi, "$&$&"));
				let t = [];
				return e.replace(/[a-f0-9]{2}/gi, (e) => {
					t.push(parseInt(e, 16) / 255);
				}), {
					spaceId: "srgb",
					coords: t.slice(0, 3),
					alpha: t.slice(3)[0]
				};
			},
			serialize: (e, t, { collapse: n = !0, alpha: r } = {}) => {
				(r !== !1 && t < 1 || r === !0) && e.push(t), e = e.map((e) => Math.round(e * 255));
				let i = n && e.every((e) => e % 17 == 0);
				return "#" + e.map((e) => i ? (e / 17).toString(16) : e.toString(16).padStart(2, "0")).join("");
			}
		},
		keyword: {
			type: "custom",
			test: (e) => /^[a-z]+$/i.test(e),
			parse(e) {
				e = e.toLowerCase();
				let t = {
					spaceId: "srgb",
					coords: null,
					alpha: 1
				};
				if (e === "transparent" ? (t.coords = pt.black, t.alpha = 0) : t.coords = pt[e], t.coords) return t;
			}
		}
	}
}), gt = new _({
	id: "p3",
	cssId: "display-p3",
	name: "P3",
	base: dt,
	linearGamut: dt,
	fromBase: v.fromBase,
	toBase: v.toBase
}), _t = new h({
	id: "hsl",
	name: "HSL",
	coords: {
		h: {
			refRange: [0, 360],
			type: "angle",
			name: "Hue"
		},
		s: {
			range: [0, 100],
			name: "Saturation"
		},
		l: {
			range: [0, 100],
			name: "Lightness"
		}
	},
	base: v,
	rgbGamut: v,
	fromBase: (e) => {
		let t = Math.max(...e), n = Math.min(...e), [r, i, a] = e, [o, s, c] = [
			null,
			0,
			(n + t) / 2
		], l = t - n;
		if (l !== 0) {
			switch (s = c === 0 || c === 1 ? 0 : (t - c) / Math.min(c, 1 - c), t) {
				case r:
					o = (i - a) / l + (i < a ? 6 : 0);
					break;
				case i:
					o = (a - r) / l + 2;
					break;
				case a: o = (r - i) / l + 4;
			}
			o *= 60;
		}
		return s < 0 && (o += 180, s = Math.abs(s)), o >= 360 && (o -= 360), [
			o,
			s * 100,
			c * 100
		];
	},
	toBase: (e) => {
		let [t, n, r] = e;
		(t %= 360) < 0 && (t += 360), n /= 100, r /= 100;
		function i(e) {
			let i = (e + t / 30) % 12, a = n * Math.min(r, 1 - r);
			return r - a * Math.max(-1, Math.min(i - 3, 9 - i, 1));
		}
		return [
			i(0),
			i(8),
			i(4)
		];
	},
	formats: {
		hsl: { coords: [
			"<number> | <angle>",
			"<percentage> | <number>",
			"<percentage> | <number>"
		] },
		hsla: {
			coords: [
				"<number> | <angle>",
				"<percentage> | <number>",
				"<percentage> | <number>"
			],
			commas: !0,
			alpha: !0
		}
	}
}), en = new h({
	id: "hwb",
	name: "HWB",
	coords: {
		h: {
			refRange: [0, 360],
			type: "angle",
			name: "Hue"
		},
		w: {
			range: [0, 100],
			name: "Whiteness"
		},
		b: {
			range: [0, 100],
			name: "Blackness"
		}
	},
	base: new h({
		id: "hsv",
		name: "HSV",
		coords: {
			h: {
				refRange: [0, 360],
				type: "angle",
				name: "Hue"
			},
			s: {
				range: [0, 100],
				name: "Saturation"
			},
			v: {
				range: [0, 100],
				name: "Value"
			}
		},
		base: v,
		rgbGamut: v,
		fromBase(e) {
			let t = Math.max(...e), n = Math.min(...e), [r, i, a] = e, [o, s, c] = [
				null,
				0,
				t
			], l = t - n;
			if (l !== 0) {
				switch (t) {
					case r:
						o = (i - a) / l + (i < a ? 6 : 0);
						break;
					case i:
						o = (a - r) / l + 2;
						break;
					case a: o = (r - i) / l + 4;
				}
				o *= 60;
			}
			return c && (s = l / c), o >= 360 && (o -= 360), [
				o,
				s * 100,
				c * 100
			];
		},
		toBase(e) {
			let [t, n, r] = e;
			(t %= 360) < 0 && (t += 360), n /= 100, r /= 100;
			function i(e) {
				let i = (e + t / 60) % 6;
				return r - r * n * Math.max(0, Math.min(i, 4 - i, 1));
			}
			return [
				i(5),
				i(3),
				i(1)
			];
		},
		formats: { color: {
			id: "--hsv",
			coords: [
				"<number> | <angle>",
				"<percentage> | <number>",
				"<percentage> | <number>"
			]
		} }
	}),
	rgbGamut: v,
	fromBase(e) {
		let [t, n, r] = e;
		return [
			t,
			r * (100 - n) / 100,
			100 - r
		];
	},
	toBase(e) {
		let [t, n, r] = e;
		n /= 100, r /= 100;
		let i = n + r;
		if (i >= 1) return [
			t,
			0,
			n / i * 100
		];
		let a = 1 - r;
		return [
			t,
			(a === 0 ? 0 : 1 - n / a) * 100,
			a * 100
		];
	},
	formats: { hwb: { coords: [
		"<number> | <angle>",
		"<percentage> | <number>",
		"<percentage> | <number>"
	] } }
}), tn = new _({
	id: "a98rgb-linear",
	cssId: "--a98-rgb-linear",
	name: "Linear Adobe® 98 RGB compatible",
	white: "D65",
	M: {
		toXYZ: [
			[
				.5766690429101305,
				.1855582379065463,
				.1882286462349947
			],
			[
				.29734497525053605,
				.6273635662554661,
				.07529145849399788
			],
			[
				.02703136138641234,
				.07068885253582723,
				.9913375368376388
			]
		],
		fromXYZ: [
			[
				2.0415879038107465,
				-.5650069742788596,
				-.34473135077832956
			],
			[
				-.9692436362808795,
				1.8759675015077202,
				.04155505740717557
			],
			[
				.013444280632031142,
				-.11836239223101838,
				1.0151749943912054
			]
		]
	}
}), nn = new _({
	id: "a98rgb",
	cssId: "a98-rgb",
	name: "Adobe® 98 RGB compatible",
	base: tn,
	linearGamut: tn,
	toBase: (e) => e.map((e) => Math.abs(e) ** (563 / 256) * Math.sign(e)),
	fromBase: (e) => e.map((e) => Math.abs(e) ** (256 / 563) * Math.sign(e))
}), rn = new _({
	id: "prophoto-linear",
	cssId: "--prophoto-rgb-linear",
	name: "Linear ProPhoto",
	white: "D50",
	base: ge,
	M: {
		toXYZ: [
			[
				.7977666449006423,
				.13518129740053308,
				.0313477341283922
			],
			[
				.2880748288194013,
				.711835234241873,
				8993693872564e-17
			],
			[
				0,
				0,
				.8251046025104602
			]
		],
		fromXYZ: [
			[
				1.3457868816471583,
				-.25557208737979464,
				-.05110186497554526
			],
			[
				-.5446307051249019,
				1.5082477428451468,
				.02052744743642139
			],
			[
				0,
				0,
				1.2119675456389452
			]
		]
	}
}), an = 1 / 512, on = .03125, sn = new _({
	id: "prophoto",
	cssId: "prophoto-rgb",
	name: "ProPhoto",
	base: rn,
	linearGamut: rn,
	toBase(e) {
		return e.map((e) => {
			let t = e < 0 ? -1 : 1, n = e * t;
			return n < on ? e / 16 : t * n ** 1.8;
		});
	},
	fromBase(e) {
		return e.map((e) => {
			let t = e < 0 ? -1 : 1, n = e * t;
			return n >= an ? t * n ** (1 / 1.8) : 16 * e;
		});
	}
});
// ../ui-foundation/src/lib/concreteColour.ts
for (let e of [
	v,
	ft,
	_t,
	en,
	gt,
	rt,
	at,
	st,
	ct,
	nn,
	sn,
	ut,
	ge,
	g
]) h.register(e);
var cn = (e) => Math.min(1, Math.max(0, e));
function ln(e) {
	if (!e.trim()) return null;
	try {
		let t = ce(e), [n, r, i] = v.from(t), a = t.alpha ?? 1;
		return n === null || r === null || i === null || ![
			n,
			r,
			i,
			a
		].every(Number.isFinite) ? null : {
			r: cn(n),
			g: cn(r),
			b: cn(i),
			a: cn(a)
		};
	} catch {
		return null;
	}
}
// ../ui-foundation/src/lib/observeThemeChanges.ts
var un = (e, t) => {
	let n = e.find((e) => e !== null), r = n?.ownerDocument.defaultView;
	if (!n || !r?.MutationObserver) return () => void 0;
	let i = (e) => e instanceof r.Element && (e.matches("style,link[rel=\"stylesheet\"]") || e.querySelector("style,link[rel=\"stylesheet\"]") !== null), a = new r.MutationObserver((e) => {
		e.some((e) => e.type === "attributes" || e.target.parentElement?.closest("style") || e.target instanceof r.Element && e.target.matches("style") ? !0 : [...Array.from(e.addedNodes), ...Array.from(e.removedNodes)].some(i)) && (o(), t());
	}), o = () => {
		n.ownerDocument.querySelectorAll("style").forEach((e) => {
			a.observe(e, {
				childList: !0,
				characterData: !0,
				subtree: !0
			});
		});
	}, s = /* @__PURE__ */ new Set();
	for (let t of e) {
		let e = t;
		for (; e;) s.add(e), e = e.parentElement;
	}
	for (let e of s) {
		let t = [
			"class",
			"data-theme",
			"data-pc-variant",
			"data-pc-colour-mode"
		];
		e.hasAttribute("data-pc-layout-style") || t.push("style"), a.observe(e, {
			attributes: !0,
			attributeFilter: t,
			childList: !0
		});
	}
	a.observe(n.ownerDocument.head, { childList: !0 }), o();
	let c = (e) => {
		e.target instanceof r.Element && e.target.matches("link[rel=\"stylesheet\"]") && t();
	};
	return n.ownerDocument.addEventListener("load", c, { capture: !0 }), r.addEventListener("resize", t), () => {
		a.disconnect(), n.ownerDocument.removeEventListener("load", c, { capture: !0 }), r.removeEventListener("resize", t);
	};
}, y = {
	canvas: "light-dark(#FFFFFF, #0D0D0D)",
	surface: "light-dark(#FAFAFA, #141414)",
	neutral: "light-dark(#F2F2F2, #202020)",
	hover: "light-dark(#ECECEC, #292929)",
	text: "light-dark(#0D0D0D, #FAFAFA)",
	supportingText: "light-dark(#595959, #AEAEAE)",
	divider: "light-dark(#E3E3E3, #333333)",
	controlBorder: "light-dark(#838383, #767676)",
	action: "light-dark(#0D0D0D, #FAFAFA)",
	actionText: "light-dark(#FFFFFF, #0D0D0D)",
	brand: { accent: "#E0FF7B" }.accent,
	brandForeground: "#0D0D0D",
	selection: "light-dark(color-mix(in oklab, var(--pc-resolved-theme-background), var(--pc-color-brand) 22%), color-mix(in oklab, var(--pc-resolved-theme-background), var(--pc-color-brand) 13%))",
	destructive: "light-dark(oklch(0.577 0.245 27.325), oklch(0.704 0.191 22.216))"
}, b = "oklch(0.145 0 0)", dn = "#fff", fn = {
	success: {
		light: "oklch(0.627 0.194 149.214)",
		dark: "oklch(0.792 0.209 151.711)",
		lightText: b,
		darkText: b
	},
	warning: {
		light: "oklch(0.769 0.188 70.08)",
		dark: "oklch(0.828 0.189 84.429)",
		lightText: b,
		darkText: b
	},
	info: {
		light: "oklch(0.546 0.245 262.881)",
		dark: "oklch(0.707 0.165 254.624)",
		lightText: dn,
		darkText: b
	},
	unknown: {
		light: "oklch(0.558 0.288 302.321)",
		dark: "oklch(0.714 0.203 305.504)",
		lightText: dn,
		darkText: b
	}
}, pn = "var(--pc-color-primary, var(--pc-resolved-theme-action-background))", mn = [
	1,
	.75,
	.5,
	.25,
	0
];
function hn(e) {
	let t = (e) => `color-mix(in oklab, ${pn}, Canvas ${String(e)}%)`;
	return `light-dark(${t(51 - 10 * e)}, ${t(48 - 36 * e)})`;
}
var gn = Object.fromEntries(mn.map((e, t) => [`--pc-resolved-theme-chart-${String(t + 1)}`, function(e) {
	let t = (e) => `oklch(from ${pn} ${e} min(c, 0.16) h / 1)`;
	return x(`light-dark(${t(`calc(0.64 + ${String(e)} * (clamp(0.545, l + 0.305, 0.565) - 0.64))`)}, ${t(`calc(0.57 + ${String(e)} * (clamp(0.785, l - 0.075, 0.875) - 0.57))`)})`, hn(e));
}(e)])), _n = "var(--pc-color-base, var(--pc-color-brand))", er = `var(--pc-palette-focus-ring, ${x(`light-dark(oklch(from ${_n} clamp(0.36, l, 0.49) min(c, 0.2) h / 1), oklch(from ${_n} clamp(0.74, l, 0.93) min(c, 0.2) h / 1))`, "var(--pc-resolved-theme-foreground)")})`;
function x(e, t) {
	return `var(--pc-css-relative-colour-modern, ${e}) var(--pc-css-relative-colour-fallback, ${t})`;
}
function S(e, t) {
	return `var(--pc-css-colour-ramp-modern, ${e}) var(--pc-css-colour-ramp-fallback, ${t})`;
}
y.surface, y.canvas, y.text, y.supportingText, y.neutral, y.divider, `${er}`, y.brand, y.brandForeground, y.action, y.actionText;
// ../theme/src/colourRamp.ts
var tr = .025, nr = tr, rr = Math.cbrt(Math.sqrt(.05 * 1.05) - .05);
function ir(e, t, n) {
	let r = `(${n} / max(${ar(t)}, 0.000001))`;
	return `oklab(from ${e} calc(l + (${t} - l) * ${r}) calc(a * (1 - ${r})) calc(b * (1 - ${r})) / 1)`;
}
var ar = (e) => `hypot(${e === "0" ? "l" : `calc(${e} - l)`}, a, b)`;
function or(e, t, n, { backdrop: r, scale: i }) {
	if (!Number.isInteger(t) || t < 0) throw RangeError("Colour ramp magnitudes are non-negative integers");
	let a = r ? function(e, t) {
		return `color-mix(in srgb, color(from color-mix(in srgb, color(from ${e} srgb r g b / calc(alpha / (2 - alpha))), color(from ${t} srgb r g b / 1)) srgb calc(4 * r) calc(4 * g) calc(4 * b) / 1), color(from ${t} srgb calc(-2 * r) calc(-2 * g) calc(-2 * b) / 1))`;
	}(e, r) : e;
	if (t === 0) return `oklab(from ${a} l a b / 1)`;
	let o = ar(n), s = (t * tr).toFixed(3);
	return ir(a, n, `min(${i ? `${s} * max(0, ${i})` : s}, round(down, ${o}, ${String(tr)}))`);
}
function C(e, t, n = {}) {
	return or(e, Math.abs(t), t < 0 ? "0" : "1", n);
}
function w(e, t, n = {}) {
	let { lightnessThreshold: r = rr, ...i } = n;
	return or(e, t, `max(0, sign(${r.toFixed(7)} - l))`, i);
}
var sr = [
	`(color: ${w("rgb(64 96 128 / 0.5)", 1, {
		backdrop: "#fff",
		scale: "1"
	})})`,
	"(color: color(from red srgb-linear calc(pow(0.5, 1 / 3) + abs(0) + mod(1, 1)) g b / 1))",
	"(color: color(from red srgb-linear calc((2px / 1px) * r) g b / 1))"
].join(" and ");
function cr(e) {
	let t = Math.abs(e), n = t <= .04045 ? t / 12.92 : ((t + .055) / 1.055) ** 2.4;
	return Math.sign(e) * n;
}
function lr([e, t, n]) {
	return .2126 * cr(e) + .7152 * cr(t) + .0722 * cr(n);
}
// ../theme/src/foregroundCompatibility.ts
var ur = {
	"--pc-color-accent-text": "--pc-color-accent-foreground",
	"--pc-color-accordion-header-description-text": "--pc-color-accordion-header-description-foreground",
	"--pc-color-accordion-header-text": "--pc-color-accordion-header-foreground",
	"--pc-color-accordion-header-text-active": "--pc-color-accordion-header-foreground-active",
	"--pc-color-accordion-header-text-disabled": "--pc-color-accordion-header-foreground-disabled",
	"--pc-color-accordion-header-text-hover": "--pc-color-accordion-header-foreground-hover",
	"--pc-color-accordion-header-text-selected": "--pc-color-accordion-header-foreground-selected",
	"--pc-color-accordion-header-title-text": "--pc-color-accordion-header-title-foreground",
	"--pc-color-bonus-logo-text": "--pc-color-bonus-logo-foreground",
	"--pc-color-bonus-picker-description-text": "--pc-color-bonus-picker-description-foreground",
	"--pc-color-bonus-picker-text": "--pc-color-bonus-picker-foreground",
	"--pc-color-bonus-picker-text-active": "--pc-color-bonus-picker-foreground-active",
	"--pc-color-bonus-picker-text-disabled": "--pc-color-bonus-picker-foreground-disabled",
	"--pc-color-bonus-picker-text-hover": "--pc-color-bonus-picker-foreground-hover",
	"--pc-color-bonus-picker-text-selected": "--pc-color-bonus-picker-foreground-selected",
	"--pc-color-bonus-picker-title-text": "--pc-color-bonus-picker-title-foreground",
	"--pc-color-bonus-summary-text": "--pc-color-bonus-summary-foreground",
	"--pc-color-button-danger-text": "--pc-color-button-danger-foreground",
	"--pc-color-button-danger-text-disabled": "--pc-color-button-danger-foreground-disabled",
	"--pc-color-button-neutral-text": "--pc-color-button-neutral-foreground",
	"--pc-color-button-neutral-text-disabled": "--pc-color-button-neutral-foreground-disabled",
	"--pc-color-button-primary-text": "--pc-color-button-primary-foreground",
	"--pc-color-button-secondary-text": "--pc-color-button-secondary-foreground",
	"--pc-color-button-secondary-text-disabled": "--pc-color-button-secondary-foreground-disabled",
	"--pc-color-button-text": "--pc-color-button-foreground",
	"--pc-color-button-text-active": "--pc-color-button-foreground-active",
	"--pc-color-button-text-disabled": "--pc-color-button-foreground-disabled",
	"--pc-color-button-text-hover": "--pc-color-button-foreground-hover",
	"--pc-color-control-text": "--pc-color-control-foreground",
	"--pc-color-control-text-active": "--pc-color-control-foreground-active",
	"--pc-color-control-text-disabled": "--pc-color-control-foreground-disabled",
	"--pc-color-control-text-hover": "--pc-color-control-foreground-hover",
	"--pc-color-credit-card-panel-american-express-input-label-text": "--pc-color-credit-card-panel-american-express-input-label-foreground",
	"--pc-color-credit-card-panel-american-express-input-text": "--pc-color-credit-card-panel-american-express-input-foreground",
	"--pc-color-credit-card-panel-american-express-text": "--pc-color-credit-card-panel-american-express-foreground",
	"--pc-color-credit-card-panel-diners-club-input-label-text": "--pc-color-credit-card-panel-diners-club-input-label-foreground",
	"--pc-color-credit-card-panel-diners-club-input-text": "--pc-color-credit-card-panel-diners-club-input-foreground",
	"--pc-color-credit-card-panel-diners-club-text": "--pc-color-credit-card-panel-diners-club-foreground",
	"--pc-color-credit-card-panel-discover-input-label-text": "--pc-color-credit-card-panel-discover-input-label-foreground",
	"--pc-color-credit-card-panel-discover-input-text": "--pc-color-credit-card-panel-discover-input-foreground",
	"--pc-color-credit-card-panel-discover-text": "--pc-color-credit-card-panel-discover-foreground",
	"--pc-color-credit-card-panel-elo-input-label-text": "--pc-color-credit-card-panel-elo-input-label-foreground",
	"--pc-color-credit-card-panel-elo-input-text": "--pc-color-credit-card-panel-elo-input-foreground",
	"--pc-color-credit-card-panel-elo-text": "--pc-color-credit-card-panel-elo-foreground",
	"--pc-color-credit-card-panel-hiper-input-label-text": "--pc-color-credit-card-panel-hiper-input-label-foreground",
	"--pc-color-credit-card-panel-hiper-input-text": "--pc-color-credit-card-panel-hiper-input-foreground",
	"--pc-color-credit-card-panel-hiper-text": "--pc-color-credit-card-panel-hiper-foreground",
	"--pc-color-credit-card-panel-hipercard-input-label-text": "--pc-color-credit-card-panel-hipercard-input-label-foreground",
	"--pc-color-credit-card-panel-hipercard-input-text": "--pc-color-credit-card-panel-hipercard-input-foreground",
	"--pc-color-credit-card-panel-hipercard-text": "--pc-color-credit-card-panel-hipercard-foreground",
	"--pc-color-credit-card-panel-input-label-text": "--pc-color-credit-card-panel-input-label-foreground",
	"--pc-color-credit-card-panel-input-text": "--pc-color-credit-card-panel-input-foreground",
	"--pc-color-credit-card-panel-jcb-input-label-text": "--pc-color-credit-card-panel-jcb-input-label-foreground",
	"--pc-color-credit-card-panel-jcb-input-text": "--pc-color-credit-card-panel-jcb-input-foreground",
	"--pc-color-credit-card-panel-jcb-text": "--pc-color-credit-card-panel-jcb-foreground",
	"--pc-color-credit-card-panel-maestro-input-label-text": "--pc-color-credit-card-panel-maestro-input-label-foreground",
	"--pc-color-credit-card-panel-maestro-input-text": "--pc-color-credit-card-panel-maestro-input-foreground",
	"--pc-color-credit-card-panel-maestro-text": "--pc-color-credit-card-panel-maestro-foreground",
	"--pc-color-credit-card-panel-mastercard-input-label-text": "--pc-color-credit-card-panel-mastercard-input-label-foreground",
	"--pc-color-credit-card-panel-mastercard-input-text": "--pc-color-credit-card-panel-mastercard-input-foreground",
	"--pc-color-credit-card-panel-mastercard-text": "--pc-color-credit-card-panel-mastercard-foreground",
	"--pc-color-credit-card-panel-mir-input-label-text": "--pc-color-credit-card-panel-mir-input-label-foreground",
	"--pc-color-credit-card-panel-mir-input-text": "--pc-color-credit-card-panel-mir-input-foreground",
	"--pc-color-credit-card-panel-mir-text": "--pc-color-credit-card-panel-mir-foreground",
	"--pc-color-credit-card-panel-text": "--pc-color-credit-card-panel-foreground",
	"--pc-color-credit-card-panel-unionpay-input-label-text": "--pc-color-credit-card-panel-unionpay-input-label-foreground",
	"--pc-color-credit-card-panel-unionpay-input-text": "--pc-color-credit-card-panel-unionpay-input-foreground",
	"--pc-color-credit-card-panel-unionpay-text": "--pc-color-credit-card-panel-unionpay-foreground",
	"--pc-color-credit-card-panel-verve-input-label-text": "--pc-color-credit-card-panel-verve-input-label-foreground",
	"--pc-color-credit-card-panel-verve-input-text": "--pc-color-credit-card-panel-verve-input-foreground",
	"--pc-color-credit-card-panel-verve-text": "--pc-color-credit-card-panel-verve-foreground",
	"--pc-color-credit-card-panel-visa-input-label-text": "--pc-color-credit-card-panel-visa-input-label-foreground",
	"--pc-color-credit-card-panel-visa-input-text": "--pc-color-credit-card-panel-visa-input-foreground",
	"--pc-color-credit-card-panel-visa-text": "--pc-color-credit-card-panel-visa-foreground",
	"--pc-color-drawer-danger-muted-text": "--pc-color-drawer-danger-muted-foreground",
	"--pc-color-drawer-danger-text": "--pc-color-drawer-danger-foreground",
	"--pc-color-drawer-info-muted-text": "--pc-color-drawer-info-muted-foreground",
	"--pc-color-drawer-info-text": "--pc-color-drawer-info-foreground",
	"--pc-color-drawer-muted-text": "--pc-color-drawer-muted-foreground",
	"--pc-color-drawer-neutral-muted-text": "--pc-color-drawer-neutral-muted-foreground",
	"--pc-color-drawer-neutral-text": "--pc-color-drawer-neutral-foreground",
	"--pc-color-drawer-primary-muted-text": "--pc-color-drawer-primary-muted-foreground",
	"--pc-color-drawer-primary-text": "--pc-color-drawer-primary-foreground",
	"--pc-color-drawer-secondary-muted-text": "--pc-color-drawer-secondary-muted-foreground",
	"--pc-color-drawer-secondary-text": "--pc-color-drawer-secondary-foreground",
	"--pc-color-drawer-success-muted-text": "--pc-color-drawer-success-muted-foreground",
	"--pc-color-drawer-success-text": "--pc-color-drawer-success-foreground",
	"--pc-color-drawer-text": "--pc-color-drawer-foreground",
	"--pc-color-drawer-warning-muted-text": "--pc-color-drawer-warning-muted-foreground",
	"--pc-color-drawer-warning-text": "--pc-color-drawer-warning-foreground",
	"--pc-color-dropdown-item-text-hover": "--pc-color-dropdown-item-foreground-hover",
	"--pc-color-dropdown-muted-text": "--pc-color-dropdown-muted-foreground",
	"--pc-color-dropdown-search-text": "--pc-color-dropdown-search-foreground",
	"--pc-color-dropdown-text": "--pc-color-dropdown-foreground",
	"--pc-color-info-accent-text": "--pc-color-info-accent-foreground",
	"--pc-color-info-text": "--pc-color-info-foreground",
	"--pc-color-input-autofill-text": "--pc-color-input-autofill-foreground",
	"--pc-color-input-danger-error-text": "--pc-color-input-danger-error-foreground",
	"--pc-color-input-disabled-text": "--pc-color-input-disabled-foreground",
	"--pc-color-input-error-text": "--pc-color-input-error-foreground",
	"--pc-color-input-helper-text": "--pc-color-input-helper-foreground",
	"--pc-color-input-invalid-text": "--pc-color-input-invalid-foreground",
	"--pc-color-input-label-text": "--pc-color-input-label-foreground",
	"--pc-color-input-meta-text": "--pc-color-input-meta-foreground",
	"--pc-color-input-placeholder-text": "--pc-color-input-placeholder-foreground",
	"--pc-color-input-readonly-text": "--pc-color-input-readonly-foreground",
	"--pc-color-input-text": "--pc-color-input-foreground",
	"--pc-color-interactive-prompt-danger-muted-text": "--pc-color-interactive-prompt-danger-muted-foreground",
	"--pc-color-interactive-prompt-danger-text": "--pc-color-interactive-prompt-danger-foreground",
	"--pc-color-interactive-prompt-muted-text": "--pc-color-interactive-prompt-muted-foreground",
	"--pc-color-interactive-prompt-neutral-muted-text": "--pc-color-interactive-prompt-neutral-muted-foreground",
	"--pc-color-interactive-prompt-neutral-text": "--pc-color-interactive-prompt-neutral-foreground",
	"--pc-color-interactive-prompt-secondary-muted-text": "--pc-color-interactive-prompt-secondary-muted-foreground",
	"--pc-color-interactive-prompt-secondary-text": "--pc-color-interactive-prompt-secondary-foreground",
	"--pc-color-interactive-prompt-text": "--pc-color-interactive-prompt-foreground",
	"--pc-color-list-item-description-text": "--pc-color-list-item-description-foreground",
	"--pc-color-list-item-text": "--pc-color-list-item-foreground",
	"--pc-color-list-item-text-active": "--pc-color-list-item-foreground-active",
	"--pc-color-list-item-text-disabled": "--pc-color-list-item-foreground-disabled",
	"--pc-color-list-item-text-hover": "--pc-color-list-item-foreground-hover",
	"--pc-color-list-item-text-selected": "--pc-color-list-item-foreground-selected",
	"--pc-color-list-item-title-text": "--pc-color-list-item-title-foreground",
	"--pc-color-logo-mark-surface-text": "--pc-color-logo-mark-surface-foreground",
	"--pc-color-logo-mark-text": "--pc-color-logo-mark-foreground",
	"--pc-color-modal-danger-muted-text": "--pc-color-modal-danger-muted-foreground",
	"--pc-color-modal-danger-text": "--pc-color-modal-danger-foreground",
	"--pc-color-modal-info-muted-text": "--pc-color-modal-info-muted-foreground",
	"--pc-color-modal-info-text": "--pc-color-modal-info-foreground",
	"--pc-color-modal-muted-text": "--pc-color-modal-muted-foreground",
	"--pc-color-modal-neutral-muted-text": "--pc-color-modal-neutral-muted-foreground",
	"--pc-color-modal-neutral-text": "--pc-color-modal-neutral-foreground",
	"--pc-color-modal-primary-muted-text": "--pc-color-modal-primary-muted-foreground",
	"--pc-color-modal-primary-text": "--pc-color-modal-primary-foreground",
	"--pc-color-modal-secondary-muted-text": "--pc-color-modal-secondary-muted-foreground",
	"--pc-color-modal-secondary-text": "--pc-color-modal-secondary-foreground",
	"--pc-color-modal-success-muted-text": "--pc-color-modal-success-muted-foreground",
	"--pc-color-modal-success-text": "--pc-color-modal-success-foreground",
	"--pc-color-modal-text": "--pc-color-modal-foreground",
	"--pc-color-modal-warning-muted-text": "--pc-color-modal-warning-muted-foreground",
	"--pc-color-modal-warning-text": "--pc-color-modal-warning-foreground",
	"--pc-color-navigation-active-text": "--pc-color-navigation-active-foreground",
	"--pc-color-navigation-hover-text": "--pc-color-navigation-hover-foreground",
	"--pc-color-panel-danger-text": "--pc-color-panel-danger-foreground",
	"--pc-color-panel-info-text": "--pc-color-panel-info-foreground",
	"--pc-color-panel-success-text": "--pc-color-panel-success-foreground",
	"--pc-color-panel-text": "--pc-color-panel-foreground",
	"--pc-color-panel-warning-text": "--pc-color-panel-warning-foreground",
	"--pc-color-payment-form-text": "--pc-color-payment-form-foreground",
	"--pc-color-payment-method-switcher-text": "--pc-color-payment-method-switcher-foreground",
	"--pc-color-payment-method-switcher-text-active": "--pc-color-payment-method-switcher-foreground-active",
	"--pc-color-payment-method-switcher-text-hover": "--pc-color-payment-method-switcher-foreground-hover",
	"--pc-color-payment-section-heading-text": "--pc-color-payment-section-heading-foreground",
	"--pc-color-payment-summary-label-text": "--pc-color-payment-summary-label-foreground",
	"--pc-color-payment-summary-row-text": "--pc-color-payment-summary-row-foreground",
	"--pc-color-payment-summary-text": "--pc-color-payment-summary-foreground",
	"--pc-color-payment-summary-value-text": "--pc-color-payment-summary-value-foreground",
	"--pc-color-payment-type-logo-text": "--pc-color-payment-type-logo-foreground",
	"--pc-color-payment-type-picker-description-text": "--pc-color-payment-type-picker-description-foreground",
	"--pc-color-payment-type-picker-text": "--pc-color-payment-type-picker-foreground",
	"--pc-color-payment-type-picker-text-active": "--pc-color-payment-type-picker-foreground-active",
	"--pc-color-payment-type-picker-text-disabled": "--pc-color-payment-type-picker-foreground-disabled",
	"--pc-color-payment-type-picker-text-hover": "--pc-color-payment-type-picker-foreground-hover",
	"--pc-color-payment-type-picker-text-selected": "--pc-color-payment-type-picker-foreground-selected",
	"--pc-color-payment-type-picker-title-text": "--pc-color-payment-type-picker-title-foreground",
	"--pc-color-progress-bar-text": "--pc-color-progress-bar-foreground",
	"--pc-color-success-accent-text": "--pc-color-success-accent-foreground",
	"--pc-color-success-text": "--pc-color-success-foreground",
	"--pc-color-suggested-amount-text": "--pc-color-suggested-amount-foreground",
	"--pc-color-suggested-amount-text-active": "--pc-color-suggested-amount-foreground-active",
	"--pc-color-suggested-amount-text-hover": "--pc-color-suggested-amount-foreground-hover",
	"--pc-color-text-danger": "--pc-color-foreground-danger",
	"--pc-color-text-inverted": "--pc-color-foreground-inverted",
	"--pc-color-text-muted": "--pc-color-foreground-muted",
	"--pc-color-toolbar-muted-text": "--pc-color-toolbar-muted-foreground",
	"--pc-color-toolbar-text": "--pc-color-toolbar-foreground",
	"--pc-color-tooltip-text": "--pc-color-tooltip-foreground",
	"--pc-color-unknown-accent-text": "--pc-color-unknown-accent-foreground",
	"--pc-color-unknown-text": "--pc-color-unknown-foreground",
	"--pc-color-warning-accent-text": "--pc-color-warning-accent-foreground",
	"--pc-color-warning-text": "--pc-color-warning-foreground",
	"--pc-color-workspace-main-text": "--pc-color-workspace-main-foreground",
	"--pc-color-workspace-sidebar-hover-text": "--pc-color-workspace-sidebar-hover-foreground",
	"--pc-color-workspace-sidebar-primary-text": "--pc-color-workspace-sidebar-primary-foreground",
	"--pc-color-workspace-sidebar-selected-text": "--pc-color-workspace-sidebar-selected-foreground",
	"--pc-color-workspace-sidebar-text": "--pc-color-workspace-sidebar-foreground"
};
function dr(e) {
	let t = { ...e };
	for (let [n, r] of Object.entries(ur)) Object.hasOwn(e, r) && (t[n] = e[r]);
	return t;
}
// ../theme/src/semanticTokens.ts
var fr = {
	"--pc-color-background": ["--pc-color-canvas"],
	"--pc-color-foreground": ["--pc-color-text"],
	"--pc-color-card": [],
	"--pc-color-card-foreground": [],
	"--pc-color-brand": [],
	"--pc-color-brand-foreground": [],
	"--pc-color-popover": [
		"--pc-color-dropdown-background",
		"--pc-color-modal-background",
		"--pc-color-drawer-background"
	],
	"--pc-color-popover-foreground": [
		"--pc-color-dropdown-foreground",
		"--pc-color-modal-foreground",
		"--pc-color-drawer-foreground"
	],
	"--pc-color-primary": ["--pc-resolved-theme-action-background"],
	"--pc-color-primary-foreground": ["--pc-resolved-theme-action-foreground"],
	"--pc-color-secondary": ["--pc-resolved-theme-secondary-background"],
	"--pc-color-secondary-foreground": ["--pc-resolved-theme-secondary-foreground"],
	"--pc-color-muted": ["--pc-color-surface-weaker"],
	"--pc-color-muted-foreground": ["--pc-color-text-secondary"],
	"--pc-color-accent": ["--pc-color-dropdown-item-background-hover"],
	"--pc-color-accent-foreground": ["--pc-color-dropdown-item-foreground-hover"],
	"--pc-color-destructive": [],
	"--pc-color-destructive-foreground": [],
	"--pc-color-border": [],
	"--pc-color-input": ["--pc-color-input-border"],
	"--pc-color-ring": ["--pc-color-input-focus-border"],
	"--pc-color-sidebar": ["--pc-color-navigation-background"],
	"--pc-color-sidebar-foreground": ["--pc-color-navigation-text"],
	"--pc-color-sidebar-primary": ["--pc-color-navigation-active-background"],
	"--pc-color-sidebar-primary-foreground": ["--pc-color-navigation-active-foreground"],
	"--pc-color-sidebar-accent": ["--pc-color-navigation-hover-background"],
	"--pc-color-sidebar-accent-foreground": ["--pc-color-navigation-hover-foreground"],
	"--pc-color-sidebar-border": ["--pc-color-navigation-border"],
	"--pc-color-sidebar-ring": ["--pc-color-navigation-focus-ring"],
	"--pc-color-chart-1": ["--pc-resolved-theme-chart-1"],
	"--pc-color-chart-2": ["--pc-resolved-theme-chart-2"],
	"--pc-color-chart-3": ["--pc-resolved-theme-chart-3"],
	"--pc-color-chart-4": ["--pc-resolved-theme-chart-4"],
	"--pc-color-chart-5": ["--pc-resolved-theme-chart-5"],
	"--pc-radius": ["--pc-css-radius"]
}, pr = {
	"--background": "--pc-color-background",
	"--foreground": "--pc-color-foreground",
	"--card": "--pc-color-card",
	"--card-foreground": "--pc-color-card-foreground",
	"--popover": "--pc-color-popover",
	"--popover-foreground": "--pc-color-popover-foreground",
	"--primary": "--pc-color-primary",
	"--primary-foreground": "--pc-color-primary-foreground",
	"--secondary": "--pc-color-secondary",
	"--secondary-foreground": "--pc-color-secondary-foreground",
	"--muted": "--pc-color-muted",
	"--muted-foreground": "--pc-color-muted-foreground",
	"--accent": "--pc-color-accent",
	"--accent-foreground": "--pc-color-accent-foreground",
	"--destructive": "--pc-color-destructive",
	"--destructive-foreground": "--pc-color-destructive-foreground",
	"--border": "--pc-color-border",
	"--input": "--pc-color-input",
	"--ring": "--pc-color-ring",
	"--sidebar": "--pc-color-sidebar",
	"--sidebar-foreground": "--pc-color-sidebar-foreground",
	"--sidebar-primary": "--pc-color-sidebar-primary",
	"--sidebar-primary-foreground": "--pc-color-sidebar-primary-foreground",
	"--sidebar-accent": "--pc-color-sidebar-accent",
	"--sidebar-accent-foreground": "--pc-color-sidebar-accent-foreground",
	"--sidebar-border": "--pc-color-sidebar-border",
	"--sidebar-ring": "--pc-color-sidebar-ring",
	"--chart-1": "--pc-color-chart-1",
	"--chart-2": "--pc-color-chart-2",
	"--chart-3": "--pc-color-chart-3",
	"--chart-4": "--pc-color-chart-4",
	"--chart-5": "--pc-color-chart-5",
	"--radius": "--pc-radius"
}, mr = Object.keys(fr), hr = (e) => Object.hasOwn(fr, e);
function gr(e, t = (e) => `var(${e})`) {
	let n = { ...e };
	for (let [r, i] of Object.entries(fr)) {
		let a = e[r];
		if (Object.hasOwn(e, r) && a !== "initial") for (let o of i) {
			if (typeof a == "string" && a.includes(o) || (/^--pc-color-(?:card|modal|drawer|input|navigation)-/.test(o) || /^--pc-color-dropdown-/.test(o)) && Object.hasOwn(e, o)) continue;
			let i = ii[o] ?? o;
			i !== r && (n[i] = t(r)), i !== o && (n[o] = `var(${i})`);
		}
	}
	if (Object.hasOwn(e, "--pc-color-input")) for (let [r, i] of [["--pc-color-input-background", 50], ["--pc-color-input-checkbox-background", 90]]) Object.hasOwn(e, r) || (n[r] = `color-mix(in srgb, ${t("--pc-color-input")} ${String(i)}%, transparent)`);
	return n;
}
var _r = {
	"--pc-color-canvas": ["--pc-color-background", "--pc-resolved-theme-background"],
	"--pc-color-surface": ["--pc-color-background", "--pc-resolved-theme-surface"],
	"--pc-color-text": ["--pc-color-foreground", "--pc-resolved-theme-foreground"],
	"--pc-color-primary-text": ["--pc-color-brand-foreground", "--pc-color-brand-foreground"],
	"--pc-color-secondary-text": ["--pc-color-primary-foreground", "--pc-resolved-theme-action-foreground"],
	"--pc-color-neutral": ["--pc-color-muted", "--pc-resolved-theme-supporting-background"],
	"--pc-color-neutral-text": ["--pc-color-card-foreground", "--pc-resolved-theme-supporting-foreground"],
	"--pc-color-surface-weaker": ["--pc-color-muted", "--pc-resolved-theme-muted-background"],
	"--pc-color-text-secondary": ["--pc-color-muted-foreground", "--pc-resolved-theme-muted-foreground"],
	"--pc-color-card-background": ["--pc-color-card", "--pc-color-card"],
	"--pc-color-card-text": ["--pc-color-card-foreground", "--pc-color-card-foreground"],
	"--pc-color-brand-highlight": ["--pc-color-brand", "--pc-color-brand"],
	"--pc-color-brand-highlight-foreground": ["--pc-color-brand-foreground", "--pc-color-brand-foreground"],
	"--pc-color-navigation-background": ["--pc-color-sidebar", "--pc-resolved-theme-sidebar-background"],
	"--pc-color-navigation-text": ["--pc-color-sidebar-foreground", "--pc-resolved-theme-sidebar-foreground"],
	"--pc-color-danger": ["--pc-color-destructive-surface", "--pc-color-destructive-surface"],
	"--pc-color-danger-text": ["--pc-color-destructive-ink", "--pc-color-destructive-ink"],
	"--pc-color-danger-accent": ["--pc-color-destructive", "--pc-color-destructive"],
	"--pc-color-danger-accent-text": ["--pc-color-destructive-foreground", "--pc-color-destructive-foreground"],
	"--pc-css-radius": ["--pc-radius", "--pc-radius"],
	"--pc-radius-base": ["--pc-radius", "--pc-radius"]
}, ei = {
	"--pc-color-primary": "--pc-color-brand",
	"--pc-color-secondary": "--pc-color-primary"
}, ti = {
	"--pc-color-action": "--pc-color-primary",
	"--pc-color-action-foreground": "--pc-color-primary-foreground",
	"--pc-color-supporting": "--pc-color-secondary",
	"--pc-color-supporting-foreground": "--pc-color-secondary-foreground",
	...Object.fromEntries(Array.from({ length: 5 }, (e, t) => [`--pc-color-series-${String(t + 1)}`, `--pc-color-chart-${String(t + 1)}`]))
}, ni = Object.fromEntries(Object.entries(_r).filter(([, [e, t]]) => e === t).map(([e, [t]]) => [e, t])), ri = {
	...pr,
	...ti,
	...ur,
	...Object.fromEntries(Object.entries(_r).map(([e, [t]]) => [e, t]))
}, ii = Object.fromEntries(Object.entries(_r).map(([e, [, t]]) => [e, t]));
function ai(e) {
	return {
		...e,
		...Object.fromEntries(Object.entries(ii).filter(([, t]) => Object.hasOwn(e, t)).map(([e, t]) => [e, `var(${t})`]))
	};
}
var oi = (e) => hr(e) || Object.hasOwn(ri, e);
function si(e) {
	return e.themeTokenVersion === 2 || [e["--pc-color-primary-foreground"], e["--pc-color-secondary-foreground"]].some((e) => typeof e == "number" || typeof e == "string" && e.trim() !== "") ? 2 : 1;
}
var ci = {
	...ur,
	...ni,
	"--pc-color-secondary-text": "--pc-color-primary-foreground",
	...ti,
	...pr
}, li = {
	1: {
		...ei,
		...ci
	},
	2: ci
}, ui = /* @__PURE__ */ RegExp("\"(?:\\\\[\\s\\S]|[^\"\\\\])*\"|'(?:\\\\[\\s\\S]|[^'\\\\])*'|\\/\\*[\\s\\S]*?\\*\\/|((?:^|[^\\w-])var\\((?:\\s|\\/\\*[\\s\\S]*?\\*\\/)*)(--[\\w-]+)(?=\\s*(?:[,)]|\\/\\*))", "gi");
function di(e, t) {
	let n = li[t];
	return e.replace(ui, (e, t, r) => t && r && Object.hasOwn(n, r) ? `${t}${n[r]}` : e);
}
function fi(e, t = 2) {
	let n = li[t], r = Object.fromEntries(Object.entries(e).filter(([e]) => !Object.hasOwn(n, e)));
	for (let [t, i] of Object.entries(n).reverse()) Object.hasOwn(e, t) && !Object.hasOwn(r, i) && (r[i] = e[t]);
	for (let [e, n] of Object.entries(r)) typeof n == "string" && (r[e] = di(n, t));
	return r;
}
function pi(e, t = 1) {
	let n = fi(e, t), r = Object.hasOwn(n, "--pc-color-neutral") ? n["--pc-color-neutral"] : void 0, i = Object.hasOwn(n, "--pc-color-surface-weaker") ? n["--pc-color-surface-weaker"] : void 0, a = Object.hasOwn(n, "--pc-color-muted"), o = i ?? r;
	!a && o !== void 0 && (n["--pc-color-muted"] = o), !a && i !== void 0 && r !== void 0 && !Object.hasOwn(n, "--pc-color-card") && (n["--pc-color-card"] = "var(--pc-resolved-theme-supporting-background)"), !Object.hasOwn(n, "--pc-color-card-foreground") && Object.hasOwn(n, "--pc-color-neutral-text") && (n["--pc-color-card-foreground"] = "var(--pc-resolved-theme-supporting-foreground)");
	let s = gr(n);
	for (let [e, t] of Object.entries(ii)) Object.hasOwn(s, e) && !Object.hasOwn(s, t) && (s[t] = s[e]);
	for (let [e, t] of Object.entries(ni)) Object.hasOwn(s, t) && (s[e] = `var(${t})`);
	for (let [e, t] of Object.entries(pr)) Object.hasOwn(s, t) && (s[e] = `var(${t})`);
	return s;
}
var mi = Object.fromEntries(mr.filter((e) => e !== "--pc-color-border" && e !== "--pc-radius" && e !== "--pc-color-brand" && e !== "--pc-color-brand-foreground").map((e) => [e, "initial"]));
({ ...Object.fromEntries([
	1,
	2,
	3,
	4,
	5
].map((e) => [`chart-${String(e)}`, `var(--pc-resolved-theme-chart-${String(e)})`])) });
// ../theme/src/surfaceContrast.ts
var hi = (Math.sqrt(.05 * 1.05) - .05).toFixed(7), T = "calc(0.2126 * r + 0.7152 * g + 0.0722 * b)", gi = `calc(0.02858 + 0.10 * ${T})`, _i = 4.7, ea = (1.05 / _i - .05).toFixed(7), ta = (.05 * _i - .05).toFixed(7);
function na(e, t, n) {
	let r = (e, t) => `color(from color(from ${e} srgb clamp(0, r, 1) clamp(0, g, 1) clamp(0, b, 1) / 1) srgb-linear ${[
		"r",
		"g",
		"b"
	].map((e, n) => n === t ? T : "0").join(" ")} / 1)`;
	return `color-mix(in srgb-linear, ${r(e, 0)} calc(100% / 3), color-mix(in srgb-linear, ${r(t, 1)}, ${r(n, 2)}))`;
}
// ../theme/src/surfacePalette.ts
var ra = Math.sqrt(.05 * 1.05) - .05, ia = "(0.2126 * r + 0.7152 * g + 0.0722 * b)", aa = String(nr), oa = [
	"r",
	"g",
	"b"
], sa = /* @__PURE__ */ new Set();
function E(...e) {
	for (let t of e) sa.add(t);
}
var ca = {
	hover: 1.08,
	pressed: 1.17
}, la = {
	raised: 1.08,
	supporting: 1.19,
	inset: 1.2,
	hover: 1.27,
	selected: 1.38,
	pressed: 1.48,
	strongSelected: 1.59,
	strong: 1.65,
	choiceBorder: 3
}, ua = (e) => {
	let t = e / 255;
	return lr([
		t,
		t,
		t
	]);
}, da = Math.sqrt(ua(17)), D = (e) => Math.sqrt(ua(e)) - da, fa = D(53), pa = {
	1: D(26),
	2: D(31),
	3: D(33),
	4: D(35),
	5: D(45),
	6: D(51),
	7: D(56)
}, ma = "--pc-internal-surface-depth";
Object.keys(pa).map((e) => Number(e));
var ha = (e, t, n = "1") => `color(from ${e} srgb-linear ${t} / ${n})`, ga = (e, t) => ha(e, oa.map(() => t).join(" ")), _a = (e) => `color(from ${e} srgb clamp(0, r, 1) clamp(0, g, 1) clamp(0, b, 1) / 1)`;
function eo(e, t, n) {
	return ha(e, oa.map(t).join(" "), n);
}
var to = `max(0, sign(${ra.toFixed(7)} - ${ia}))`, no = "round(down, 2 * alpha, 1)", ro = "(mod(round(down, 12 * alpha, 1), 6) - 2)", io = ar(no), ao = `round(down, mod(12 * alpha, 1) * ${io} / max(0.000001, abs(${no} - l)), ${aa})`;
function oo(e, t) {
	return _a(ir(e, no, `clamp(0, ${ao} + (${ro} + ${String(t)}) * ${aa}, ${io})`));
}
function so(e, t) {
	return eo(`color-mix(in srgb-linear, ${e}, ${t})`, (e) => `calc(2 * alpha * ${e})`, "calc(2 * alpha - 1)");
}
function co(e, t, n = "2") {
	return ha(e, "r g b", `calc((6 * ${to} + ${n} + clamp(0, abs(pow(${t}, 1 / 3) - pow(${ia}, 1 / 3)), 0.99)) / 12)`);
}
var lo = (e, t) => ha(e, "0 0 0", t), uo = "(3 * (b - r) * sign(g - r) / max(0.000001, 3 * abs(g - r)))";
function fo(e, t, n) {
	let r = `clamp(0, ${uo}, 1)`;
	return `color-mix(in srgb-linear, ${eo(`color-mix(in srgb-linear, ${e}, ${so(t, lo(n, `calc(${r} / (2 - ${r}))`))})`, (e) => `calc(4 * ${e})`)}, ${eo(e, (e) => `calc(-2 * ${e})`)})`;
}
function po(e, t, n, r, i = "anchor") {
	let a = {}, o = {}, s = (e, t) => {
		let r = `${n.prefix}-${e}`;
		return E(r), a[r] = t, `var(${r})`;
	}, c = s(i, _a(e));
	for (let e of Object.keys(t)) {
		let i = r(t[e], n.scale), a = s(`${e}-target`, ga(c, i)), l = s(`${e}-estimate`, co(c, i)), u = so(c, lo(s(`${e}-samples`, na(oo(l, 0), oo(l, 1), a)), `calc((round(down, clamp(-2, ${uo}, 2), 1) + 2) / 4)`)), d = s(`${e}-position`, co(u, i, "round(nearest, 4 * alpha, 1)")), ee = s(`${e}-lower`, oo(d, 0)), te = s(`${e}-upper`, oo(d, 1));
		o[e] = s(e, S(fo(ee, te, s(`${e}-luminances`, na(ee, te, a))), n.fallback(e)));
	}
	return {
		declarations: a,
		paints: o
	};
}
function mo(e, t, n) {
	return po(e, t, n, (e, t) => function(e, t) {
		return `clamp(0, (${ia} + 0.05) * (${t} * ${e} + (1 - ${t}) / ${e}) - 0.05, 1)`;
	}(function(e, t) {
		return t ? `(1 + ${String(Number((e - 1).toFixed(4)))} * max(0, ${t}))` : String(e);
	}(e, t), to));
}
function ho(e, t, n = ma) {
	return S(`var(${n}-${String(e)})`, t);
}
// ../theme/src/paletteRules.ts
var go = "var(--_pc-explicit-input-placeholder, color-mix(in oklab, var(--pc-palette-neutral-backing, var(--pc-resolved-theme-background)), var(--pc-resolved-theme-foreground) 62%))", _o = "--pc-internal-overlay-canvas", es = {
	"--pc-palette-raised-surface": "var(--pc-palette-panel)",
	"--pc-color-card-foreground": "var(--pc-resolved-theme-foreground)",
	"--pc-color-popover": `var(${_o}, var(--pc-color-background, var(--pc-resolved-theme-background, Canvas)))`,
	"--pc-color-popover-foreground": "var(--pc-resolved-theme-foreground)",
	"--pc-color-secondary": "var(--pc-palette-neutral)",
	"--pc-color-secondary-foreground": "var(--pc-resolved-theme-foreground)",
	"--pc-color-accent-foreground": "var(--pc-resolved-theme-supporting-foreground)",
	"--pc-color-input-helper-foreground": "var(--pc-resolved-theme-muted-foreground)",
	"--pc-color-input-icon": "var(--pc-resolved-theme-muted-foreground)",
	"--pc-color-input-placeholder": go,
	"--pc-color-sidebar": "var(--pc-palette-raised-surface)",
	"--pc-color-sidebar-foreground": "var(--pc-resolved-theme-foreground)",
	"--pc-color-sidebar-primary": "var(--pc-palette-navigation-selected-background)",
	"--pc-color-sidebar-primary-foreground": "var(--pc-palette-navigation-selected-text)",
	"--pc-color-sidebar-accent": "var(--pc-palette-navigation-hover-background)",
	"--pc-color-sidebar-accent-foreground": "var(--pc-resolved-theme-sidebar-foreground)",
	"--pc-color-sidebar-border": "var(--pc-color-border)",
	"--pc-color-sidebar-ring": "var(--pc-color-input-focus-border)",
	"--pc-palette-table-header": "var(--pc-palette-panel)"
}, ts = "var(--pc-palette-brand-accent)", ns = "#021715", rs = "#f5f6f5", is = `var(--pc-color-base, light-dark(${ns}, ${rs}))`, as = (e, t, n) => `oklch(from ${e} ${t} ${n} h / 1)`, O = (e, t) => as(is, e, t), os = x(`light-dark(${O("min(l, 0.43)", "min(c, 0.08)")}, ${O("max(l, 0.80)", "min(c, 0.08)")})`, is), ss = `color(from ${ts} srgb-linear clamp(0, r, 1) clamp(0, g, 1) clamp(0, b, 1) / 1)`, k = "calc(0.2126 * r + 0.7152 * g + 0.0722 * b)", cs = `clamp(0, calc((0.152 - ${k}) / max(0.001, 1 - ${k})), 1)`, ls = `color(from ${ss} srgb-linear ${[
	"r",
	"g",
	"b"
].map((e) => `calc(${e} + (1 - ${e}) * ${cs})`).join(" ")} / 1)`, us = [
	"r",
	"g",
	"b"
].map((e) => `round(${e}, calc(1 / 255))`).join(" "), ds = .42, fs = (Math.sqrt(.05 * 1.05) - .05).toFixed(7), ps = (1 - .95 ** 3).toFixed(7), ms = `calc(${k} * (1 - (1 - max(0, sign(${String(ds)} - ${k}))) * ${ps}))`, hs = `color(from var(--pc-color-navigation-active-background) srgb ${us} / 1)`, gs = `max(max(0, sign(${fs} - ${k})), (${ms} + 0.05) / 7.1 - 0.05)`, _s = `calc(max(0, sign(${String(ds)} - ${k})) * ${gs})`, ec = `color(from ${hs} srgb-linear ${_s} ${_s} ${_s} / 1)`, tc = [
	"r",
	"g",
	"b"
].map((e) => `clamp(0, round(${e}, calc(1 / 255)), 1)`).join(" "), A = (e) => `color(from ${e} srgb ${tc} / 1)`, nc = A("var(--pc-resolved-theme-action-background)");
function rc(e) {
	let t = `max(0, sign(${e} - ${fs}))`;
	return `calc(${t} * max(0, (${e} + 0.05) / 7.1 - 0.05) + (1 - ${t}) * clamp(0.956, (${e} + 0.05) * 7.1 - 0.05, 1))`;
}
var ic = rc(k), ac = (e) => `color(from ${A(e)} srgb-linear ${ic} ${ic} ${ic} / 1)`;
ac("var(--pc-resolved-theme-action-background)");
function j(e, t) {
	return oc(e, C(t, 0, { backdrop: e }));
}
function oc(e, t) {
	let n = `color-mix(in srgb-linear, color(from ${A(e)} srgb-linear ${k} 0 0 / 1), color(from ${A(t)} srgb-linear 0 ${k} 0 / 1))`, r = rc("calc(2 * r)");
	return `color(from color-mix(in srgb-linear, ${t} 0.0001%, color(from ${n} srgb-linear ${r} ${r} ${r} / max(0, sign(4.55 * (2 * min(r, g) + 0.05) - (2 * max(r, g) + 0.05))))) srgb-linear r g b / 1)`;
}
function sc(e, t) {
	let n = `color(from ${A(e)} srgb-linear 0 0 0 / ${k})`, r = `color-mix(in srgb-linear, ${A(t)}, ${n})`, i = "(2 * alpha)", a = `(${i} - 1)`, o = `(${k} * ${i})`, s = `max(0, sign(${fs} - ${a}))`, c = "4.65", l = `clamp(0, (${a} + 0.05) * (${s} * ${c} + (1 - ${s}) / ${c}) - 0.05, 1)`, u = `max(0, (${l} - ${o}) / max(0.0001, 1 - ${o}))`, d = `max(0, (${o} - ${l}) / max(0.0001, ${o}))`;
	return `color(from ${r} srgb-linear ${[
		"r",
		"g",
		"b"
	].map((e) => {
		let t = `(${e} * ${i})`;
		return `calc(${t} + ${s} * (1 - ${t}) * ${u} - (1 - ${s}) * ${t} * ${d})`;
	}).join(" ")} / 1)`;
}
function cc(e) {
	return [
		1,
		3,
		5
	].map((t) => {
		let n = Number.parseInt(e.slice(t, t + 2), 16) / 255;
		return n <= .04045 ? n / 12.92 : ((n + .055) / 1.055) ** 2.4;
	});
}
var lc = cc(ns), uc = cc(rs), dc = ([e, t, n]) => .2126 * e + .7152 * t + .0722 * n, fc = (dc(lc) + .05) * 14 - .05, pc = (dc(uc) + .05) / 14 - .05, mc = `max(0, sign(${k} - ${fc.toFixed(7)}))`, hc = `max(0, sign(${pc.toFixed(7)} - ${k}))`, gc = `color(from ${nc} srgb-linear ${lc.map((e, t) => `calc(${mc} * ${e.toFixed(8)} + ${hc} * ${uc[t].toFixed(8)} + (1 - ${mc} - ${hc}) * ${ic})`).join(" ")} / 1)`, _c = O("0.178", "min(c, 0.017)"), el = O("0.95", "min(c, 0.056)"), tl = O("0.23", "min(c, 0.043)"), M = "var(--pc-resolved-theme-background)", N = "var(--pc-palette-neutral-backing)", P = "var(--pc-contrast-factor, 1)";
function nl(e, t, n, r, i) {
	return S(`light-dark(${C(e, t, i)}, ${C(e, n, i)})`, r);
}
function rl(e, t, n = "var(--pc-palette-neutral-backing)") {
	let r = (e) => `color-mix(in oklab, ${n}, var(--pc-palette-neutral-ink) ${e})`;
	return x(`light-dark(${r(e)}, ${r(t)})`, r(e));
}
var F = (e) => `clamp(0%, calc(${String(e)}% * var(--pc-contrast-factor, 1)), 100%)`, il = (e = N) => rl(F(3.1), F(7.4), e), al = (e, t, n, r) => S(w(e, t, {
	backdrop: y.canvas,
	scale: r
}), n), ol = (e = M, t = N) => al(e, 2, il(t), P), sl = rl(F(11), F(17)), cl = al(M, 4, sl, P), ll = `calc((2 + 3 * max(1, ${P})) / 5)`, ul = S(`light-dark(${C(N, -4, { scale: P })}, ${C("var(--pc-palette-neutral)", 5, { scale: ll })})`, sl), dl = "oklch(from var(--pc-color-background, oklch(from var(--pc-resolved-theme-background) l 0 none / 1)) l min(c, 0.035) h / 1)", fl = [
	[30, 28],
	[47, 42],
	[62, 56]
];
function pl(e, t = is) {
	let [n, r] = fl[e], i = as(t, "0.885", "min(calc(c * 0.36), 0.05)"), a = as(t, "0.56", "min(calc(c * 0.45), 0.06)");
	return x(`light-dark(color-mix(in oklab, ${dl}, ${i} ${String(n)}%), color-mix(in oklab, ${dl}, ${a} ${String(r)}%))`, `color-mix(in oklab, var(--pc-palette-neutral), ${t} ${String(8 + e * 4)}%)`);
}
var ml = (e) => S(w("var(--pc-resolved-theme-supporting-background)", e, { backdrop: C(M, 0, { backdrop: y.canvas }) }), pl(e)), hl = S(w(N, 1), pl(0)), gl = x(`light-dark(white, ${_c})`, y.canvas), _l = {
	light: "#ffffff",
	dark: "#111111"
}, eu = x(`light-dark(${_l.light}, ${_l.dark})`, y.canvas), tu = nl(N, -2, 3, rl(F(6), F(10.5)), { scale: P }), nu = nl(N, -19, 18, rl("58%", "57%")), ru = "--pc-internal-surface-group", iu = `${ru}-canvas`, au = `${ru}-page`, ou = "--pc-internal-theme-page-override";
E(iu, au);
var su = `var(--pc-color-background, ${M})`, cu = `var(${iu}, ${su})`, lu = S(C(su, 0, { backdrop: eu }), su), I = {
	raised: ol(),
	supporting: tu,
	hover: pl(0),
	inset: hl,
	selected: ml(1),
	pressed: pl(2),
	divider: ul,
	strongSelected: ml(2),
	strong: cl,
	choiceBorder: nu
}, uu = {
	raised: la.raised,
	selected: la.selected,
	strongSelected: la.strongSelected
}, du = (e) => ({
	"--pc-palette-navigation-hover-background": e.raised,
	"--pc-color-selection": e.selected,
	"--pc-palette-strong-selection-background": e.strongSelected
});
function fu(e) {
	let { declarations: t, paints: n } = mo(S(C(e, 0, { backdrop: cu }), e), uu, {
		prefix: ru,
		scale: P,
		fallback: (e) => I[e]
	});
	return {
		...t,
		...du(n)
	};
}
function pu(e, t) {
	return S(C(`var(${e}, transparent)`, 0, { backdrop: t }), `var(${e}, ${t})`);
}
var mu = {
	"--pc-palette-depth-1": il(),
	"--pc-palette-depth-2": "var(--pc-resolved-theme-supporting-background)",
	"--pc-palette-depth-3": "var(--pc-color-accent)",
	"--pc-palette-depth-4": sl,
	"--pc-palette-depth-5": "var(--pc-palette-choice-border)"
}, hu = {
	"--pc-palette-panel": I.raised,
	"--pc-palette-neutral": I.supporting,
	"--pc-palette-inset-background": I.inset,
	"--pc-palette-divider": I.divider,
	"--pc-palette-strong-surface": I.strong,
	"--pc-palette-choice-border": I.choiceBorder,
	"--pc-palette-navigation-hover-background": pl(0, ts),
	"--pc-color-selection": I.selected,
	"--pc-palette-strong-selection-background": I.strongSelected,
	"--pc-resolved-theme-background": `var(--pc-color-background, ${gl})`,
	[au]: M
}, gu = {
	[iu]: lu,
	[_o]: pu(ou, lu),
	...function(e) {
		let t = `var(${au})`, n = {
			prefix: ru,
			scale: P
		}, { declarations: r, paints: i } = mo(t, la, {
			...n,
			fallback: (e) => I[e]
		}), a = function(e, t, n, r) {
			return po(e, t, n, (e, t = "1") => function(e, t) {
				return `pow(clamp(0, pow(clamp(0, ${ia}, 1), 0.5) + (2 * ${t} - 1) * ${e}, 1), 2)`;
			}(`(${e.toFixed(7)} * max(0, ${t}))`, to), r);
		}(t, { divider: fa }, {
			...n,
			fallback: () => I.divider
		});
		return {
			[au]: pu(e, cu),
			...r,
			...a.declarations,
			"--pc-palette-panel": i.raised,
			"--pc-palette-neutral": i.supporting,
			"--pc-palette-inset-background": i.inset,
			"--pc-palette-divider": a.paints.divider,
			"--pc-palette-strong-surface": i.strong,
			"--pc-palette-choice-border": i.choiceBorder,
			"--pc-palette-group-hover": i.hover,
			"--pc-palette-group-pressed": i.pressed,
			...du(i)
		};
	}(ou),
	"--pc-palette-brand-accent": `var(--pc-color-brand, ${y.brand})`,
	"--pc-palette-neutral-ink": "var(--pc-resolved-theme-foreground)",
	"--pc-palette-neutral-backing": function(e) {
		let t = `oklch(from ${e} l c h / 1)`, n = S(C(e, 0, { backdrop: y.canvas }), t);
		return x(`light-dark(color-mix(in oklab, ${n}, ${el} 22%), color-mix(in oklab, ${n}, ${tl} 25%))`, e);
	}(M),
	"--pc-color-background": eu,
	"--pc-color-foreground": os,
	"--pc-color-primary": "var(--pc-resolved-theme-foreground)",
	"--pc-color-primary-foreground": x(gc, "Canvas"),
	"--pc-palette-navigation-selected-background": x(`var(--pc-palette-action-fill-fallback, light-dark(${ss}, ${ls}))`, "var(--pc-palette-action-fill-fallback, #404040)"),
	"--pc-palette-navigation-selected-text": x(`var(--pc-palette-action-text-fallback, ${ec})`, "white"),
	"--pc-palette-action-pale-text-limit": fs,
	"--pc-palette-action-near-black-threshold": "0.055",
	"--pc-palette-action-bright-fill-threshold": String(ds),
	"--pc-palette-action-hover-strength": "2.5%",
	"--pc-palette-action-press-strength": "5%",
	...gn,
	"--pc-color-muted-foreground": rl("72%", "68%"),
	"--pc-color-border": "var(--pc-palette-divider)",
	"--pc-palette-field-border": "var(--pc-color-border)",
	"--pc-palette-field-background": "light-dark(transparent, color-mix(in srgb, var(--pc-resolved-theme-background), var(--pc-color-input-border) 30%))",
	"--pc-palette-outline-button-border": "light-dark(var(--pc-color-border), var(--pc-color-input-border))",
	"--pc-color-foreground-inverted": "var(--pc-resolved-theme-action-foreground)",
	"--pc-color-dropdown-muted-foreground": "var(--pc-resolved-theme-muted-foreground)",
	"--pc-color-border-weakest": "var(--pc-color-border)",
	"--pc-palette-chart-grid-line": "var(--pc-palette-choice-border)",
	"--pc-palette-action-soft-background": "var(--pc-color-accent)",
	"--pc-palette-overlay-backdrop": "color-mix(in srgb, light-dark(var(--pc-resolved-theme-foreground), var(--pc-color-foreground-inverted)) 30%, transparent)",
	"--pc-color-ring": er,
	"--pc-palette-focus-ring": x(`light-dark(${O("clamp(0.36, l, 0.585)", "min(c, 0.2)")}, ${O("clamp(0.74, l, 0.89)", "min(c, 0.11)")})`, "CanvasText"),
	"--pc-color-accent": "var(--pc-palette-inset-background)",
	"--pc-color-muted": "var(--pc-palette-inset-background)",
	"--pc-palette-count-badge-background": "var(--pc-resolved-theme-action-background)",
	"--pc-palette-count-badge-text": "var(--pc-resolved-theme-action-foreground)",
	"--pc-palette-control-selected-background": "var(--pc-color-selection)",
	"--pc-resolved-theme-supporting-background": "var(--pc-palette-neutral)",
	"--pc-resolved-theme-supporting-foreground": "var(--pc-resolved-theme-foreground)",
	...es
}, _u = gr(gu, (e) => `var(${e}, ${gu[e]})`), ed = /* @__PURE__ */ new Set([
	"--pc-color-accent",
	"--pc-color-accent-foreground",
	"--pc-color-popover",
	"--pc-color-popover-foreground",
	"--pc-color-border"
]), td = Object.fromEntries(Object.entries(_u).filter(([e]) => !hr(e) || ed.has(e)).map(([e, t]) => [e, String(t)]));
td["--pc-resolved-theme-surface"] = "var(--pc-palette-raised-surface)", delete td["--pc-color-dropdown-item-background-hover"], delete td["--pc-color-dropdown-item-foreground-hover"];
var nd = {
	...ai(td),
	"--pc-color-text": os
}, rd = {
	primary: ["var(--pc-color-primary, var(--pc-resolved-theme-action-background))", "var(--pc-color-primary-foreground, var(--pc-resolved-theme-action-foreground))"],
	secondary: ["var(--pc-color-secondary, var(--pc-resolved-theme-secondary-background, var(--pc-resolved-theme-supporting-background)))", "var(--pc-color-secondary-foreground, var(--pc-resolved-theme-secondary-foreground, var(--pc-resolved-theme-supporting-foreground)))"],
	neutral: ["var(--pc-internal-neutral-context-background, var(--pc-color-card, var(--pc-color-muted, var(--pc-resolved-theme-supporting-background))))", "var(--pc-color-card-foreground, var(--pc-resolved-theme-supporting-foreground))"],
	success: ["var(--pc-color-success)", "var(--pc-color-success-foreground)"],
	info: ["var(--pc-color-info)", "var(--pc-color-info-foreground)"],
	warning: ["var(--pc-color-warning)", "var(--pc-color-warning-foreground)"],
	danger: ["var(--pc-color-destructive-surface)", "var(--pc-color-destructive-ink)"],
	unknown: ["var(--pc-color-unknown)", "var(--pc-color-unknown-foreground)"]
}, id = {
	success: "var(--pc-color-success-accent)",
	info: "var(--pc-color-info-accent)",
	warning: "var(--pc-color-warning-accent)",
	danger: "var(--pc-color-destructive)",
	unknown: "var(--pc-color-unknown-accent)"
}, ad = "--pc-internal-semantic-ink-seed", L = (e, t = `var(${ad})`) => S(sc(e, t), t), R = "var(--pc-resolved-context-background)", z = "var(--pc-resolved-context-foreground)", od = "var(--pc-semantic-item-surface, var(--pc-color-background, var(--pc-resolved-theme-background)))", sd = "var(--pc-color-foreground, var(--pc-resolved-theme-supporting-foreground))", B = (e, t, n) => `color-mix(in oklab, ${e}, ${t} ${String(n)}%)`, V = (e) => B(R, z, e), cd = "var(--pc-resolved-context-tinted)", ld = "var(--pc-resolved-context-tinted-foreground)", ud = 28, dd = 12, fd = 18, H = (e) => B(od, V(8), e), U = (e, t, n) => S(w(e, t, { backdrop: od }), n), pd = "--pc-internal-context-supporting-surface-seed", md = "--pc-internal-context-supporting-ink-seed", hd = "--pc-resolved-context-supporting-surface", gd = `var(${pd})`, _d = `var(${md})`, ef = {
	[hd]: x(function(e) {
		let t = `max(0, sign(${hi} - ${T}))`, n = `min(${ea}, calc(${T} + ${gi}))`, r = `max(${ta}, calc(${T} - ${gi}))`, i = `max(0, calc((${n} - ${T}) / max(0.001, 1 - ${T})))`, a = `max(0, calc((${T} - ${r}) / max(0.001, ${T})))`;
		return `color(from color(from ${e} srgb clamp(0, r, 1) clamp(0, g, 1) clamp(0, b, 1) / 1) srgb-linear ${[
			"r",
			"g",
			"b"
		].map((e) => `calc(${e} + ${t} * (1 - ${e}) * ${i} - (1 - ${t}) * ${e} * ${a})`).join(" ")} / 1)`;
	}(gd), B(gd, _d, fd)),
	"--pc-resolved-context-supporting-foreground": x(ac(`var(${hd})`), _d)
}, tf = (e, t) => ({
	[pd]: e,
	[md]: t
}), nf = U(R, 2, V(8)), rf = {
	background: nf,
	foreground: z,
	hover: "var(--pc-resolved-context-hover)",
	pressed: "var(--pc-resolved-context-pressed)",
	disabled: "var(--pc-resolved-context-quiet-surface)",
	focus: "var(--pc-resolved-context-focus)"
}, af = {
	...rf,
	background: H(10),
	foreground: ld,
	hover: H(4),
	pressed: H(0),
	disabled: H(14)
}, of = (e) => Object.fromEntries(Object.entries(e).map(([e, t]) => [`--pc-resolved-context-supporting-control-${e}`, t])), W = {
	"--pc-resolved-context-quiet-surface": U(R, 1, V(4)),
	"--pc-resolved-context-muted-surface": nf,
	"--pc-resolved-context-border": V(ud),
	"--pc-resolved-context-surface-border": "var(--pc-resolved-context-border)",
	"--pc-resolved-context-hover-border": V(52),
	"--pc-resolved-context-tinted": H(18),
	"--pc-resolved-context-tinted-hover": H(28),
	"--pc-resolved-context-tinted-pressed": H(40),
	"--pc-resolved-context-hover": U(R, 4, V(dd)),
	"--pc-resolved-context-pressed": U(R, 6, V(fd)),
	"--pc-resolved-context-selected": U(R, 8, V(24)),
	"--pc-resolved-context-disabled": B(od, R, 60),
	"--pc-resolved-context-focus": "var(--pc-color-ring, var(--pc-resolved-context-tinted-foreground))",
	...of(rf)
}, sf = (e) => [`.pc-data-grid-row-highlighted.pc-row-highlight-${e}`, ...e === "warning" ? [".pc-data-grid-row-highlighted:not([class*=\"pc-row-highlight-\"])"] : []], cf = (e) => [
	`[data-theme='${e}']`,
	`[data-theme='${e}-tinted']`,
	`[data-semantic-tone='${e}']`,
	...sf(e)
], lf = [{
	selector: Object.keys(rd).flatMap(cf).join(",\n  "),
	declarations: ef
}, ...Object.entries(rd).flatMap(([e, [t, n]]) => {
	let r = [
		"primary",
		"secondary",
		"neutral"
	].includes(e), i = r ? B(sd, e === "primary" ? R : z, 24) : n, a = e === "neutral" ? "initial" : W["--pc-resolved-context-surface-border"], o = e === "neutral" ? "var(--pc-color-muted, var(--pc-resolved-context-background))" : W["--pc-resolved-context-muted-surface"], s = id[e];
	return [
		{
			selector: cf(e).join(",\n  "),
			declarations: {
				"--pc-resolved-context-background": t,
				"--pc-resolved-context-foreground": n,
				"--pc-resolved-context-tinted-foreground": i,
				"--pc-internal-semantic-accent": s ?? "initial",
				[ad]: s ? n : "initial",
				...tf(t, n),
				...W,
				"--pc-resolved-context-muted-surface": o,
				"--pc-resolved-context-surface-border": a
			}
		},
		{
			selector: `[data-theme='${e}']`,
			declarations: {
				...!r && { "--pc-resolved-context-foreground": `var(--pc-color-semantic-surface-foreground, ${n})` },
				"--pc-resolved-theme-surface": R,
				"--pc-resolved-theme-foreground": z
			}
		},
		{
			selector: `[data-theme='${e}-tinted']`,
			declarations: {
				"--pc-resolved-theme-surface": cd,
				"--pc-resolved-theme-foreground": ld,
				"--pc-resolved-context-border": B(cd, ld, ud),
				"--pc-resolved-context-surface-border": W["--pc-resolved-context-surface-border"],
				...of(af)
			}
		},
		{
			selector: [`[data-connected-list='branch'] > [data-semantic-tone='${e}'] + li`, `[data-connected-list='sequence'] > li:has(+ [data-semantic-tone='${e}'])`].join(",\n  "),
			declarations: { "--_pc-connected-list-adjacent-border": B(t, n, ud) }
		}
	];
})], uf = Object.fromEntries([
	"--pc-resolved-context-background",
	"--pc-resolved-context-foreground",
	"--pc-resolved-context-tinted-foreground",
	ad,
	pd,
	md,
	...Object.keys(ef),
	...Object.keys(W),
	...Object.keys(rf).flatMap((e) => [`--pc-scoped-context-control-${e}`, `--pc-context-control-${e}`])
].map((e) => [e, "initial"])), df = Object.fromEntries(Object.keys(rf).map((e) => [`--pc-scoped-context-control-${e}`, `var(--pc-resolved-context-supporting-control-${e})`])), ff = [{
	selector: ":where([data-context-controls], [data-semantic-item])",
	declarations: df
}, {
	selector: ":where([data-context-control]),\n  :where([data-semantic-item] [data-pc-appearance=\"ghost\"], [data-semantic-item] [data-pc-appearance=\"outline\"]):where([data-theme=\"neutral\"], :not([data-theme]))",
	declarations: Object.fromEntries(Object.keys(rf).map((e) => [`--pc-context-control-${e}`, `var(--pc-scoped-context-control-${e})`]))
}], pf = {
	background: "--pc-color-page-header-background",
	foreground: "--pc-color-page-header-foreground",
	mutedForeground: "--pc-color-page-header-muted-foreground",
	border: "--pc-color-page-header-border"
}, [, mf] = rd.secondary, hf = `var(${pf.background})`, gf = "--pc-internal-page-header-contrasting-foreground", _f = "--pc-internal-page-header-authored-fill-muted-ink", ep = "--pc-internal-page-header-default-fill", tp = "--pc-internal-page-header-effective-fill", np = `var(${tp})`, rp = S(j(`var(${ep})`, mf), mf), ip = `var(${pf.foreground}, var(${gf}, ${rp}))`, ap = {
	[ep]: `var(${au}, var(--pc-color-background, var(--pc-resolved-theme-background)))`,
	[tp]: `var(${pf.background}, var(${ep}))`,
	[gf]: x(ac(hf), mf)
}, op = B(R, z, 78), sp = {
	selector: ".backoffice-page-header",
	declarations: {
		...ap,
		"--pc-resolved-context-background": np,
		"--pc-resolved-context-foreground": ip,
		"--pc-resolved-context-tinted-foreground": B(sd, R, 24),
		...tf(R, z),
		...ef,
		...W,
		"--pc-resolved-context-focus": z,
		"--pc-resolved-theme-surface": R,
		"--pc-resolved-theme-foreground": z,
		[_f]: B(hf, z, 100),
		"--pc-resolved-theme-muted-foreground": `var(${pf.mutedForeground}, var(${_f}, ${S(j(R, op), op)}))`,
		...df
	}
}, cp = "--pc-workspace-action-rail-background", lp = "--pc-internal-backoffice-page-action-surface", up = "--pc-internal-backoffice-page-action-ink", dp = [".backoffice-shell [data-slot=\"workspace-shell-main-content-pane\"] > [data-slot=\"workspace-shell-main-toolbar-pane\"]:has(> .backoffice-page-header) ~ [data-slot=\"workspace-pane-command-rail\"] .backoffice-record-action-rail", ".backoffice-shell [data-slot=\"filterable-workspace-table-header\"]"], fp = (e) => dp.map((t) => `${t} :where([data-pc-appearance="ghost"], [data-pc-appearance="outline"])${e}:not(:where([role="dialog"] *, [role="menu"] *))`).join(",\n  ");
dp.join(",\n  "), { ...ap }, `${cp}${np}`, x(ac(`var(${cp})`), ip), `${ip}`, `${lp}`, `${up}`, {
	...tf(R, z),
	...ef,
	...W
}, `${lp}`;
var pp = `var(${up})`;
fp(":where([data-theme=\"neutral\"], :not([data-theme]))"), S(j("var(--pc-resolved-control-rest-surface)", pp), pp), fp(`:where(${Object.keys(id).map((e) => `[data-theme="${e}"]`).join(", ")})`), fu("var(--pc-color-modal-background, var(--pc-resolved-theme-surface))"), fu("var(--pc-color-dropdown-background, var(--pc-resolved-theme-surface))");
var mp = (e) => `:is(${Object.keys(id).map((t) => `[${e}="${t}"]`).join(", ")})`, G = mp("data-semantic-tone"), hp = `:is([data-semantic-item]${G}, ${G} > [data-semantic-item]:not([data-semantic-tone]))`, gp = Object.keys(id).flatMap(sf), _p = `:is(${[
	`${G}:not([data-slot="status-tag"])`,
	mp("data-theme"),
	hp,
	...gp
].join(", ")})`, em = `${hp} > [data-slot="item-row-content"]`, tm = `${em} > [data-slot="item-content"]`, nm = "var(--pc-resolved-context-background, var(--pc-resolved-theme-surface))", rm = "--pc-internal-status-seed-paint", im = "var(--pc-internal-semantic-item-current-fill)", am = "var(--pc-color-foreground-muted, var(--pc-resolved-theme-muted-foreground))", om = "var(--pc-resolved-context-hover, var(--pc-resolved-theme-muted-background))", sm = (e, t, n) => {
	let r = (e) => C(`var(${rm})`, e);
	return S(`light-dark(${r(e)}, ${r(t)})`, n);
}, cm = (e) => ({
	"--pc-internal-status-rest": sm(3 - e, e, e ? om : nm),
	"--pc-internal-status-hover": sm(2 - e, 1 + e, e ? "var(--pc-resolved-context-pressed, var(--pc-color-selection))" : om),
	"--pc-internal-status-selected": sm(1 - e, 2 + e, "var(--pc-resolved-context-selected, var(--pc-color-selection))")
}), lm = "var(--pc-table-cell-background, var(--pc-internal-semantic-item-current-fill, var(--pc-resolved-autofill-backing, var(--pc-resolved-theme-background))))", um = "--pc-internal-semantic-label-paint", dm = "--pc-resolved-semantic-ink";
E(rm, um);
var fm = [
	{
		selector: ":where([data-semantic-item], [data-semantic-tone], [data-slot=\"alert\"], .pc-semantic-highlight)",
		declarations: {
			"--pc-internal-status-rest": "initial",
			"--pc-internal-status-hover": "initial",
			"--pc-internal-status-selected": "initial",
			"--pc-internal-status-ink": "initial"
		}
	},
	{
		selector: _p,
		declarations: {
			[rm]: S(C(nm, 0, { backdrop: "var(--pc-semantic-item-surface, var(--pc-resolved-autofill-backing, var(--pc-resolved-theme-background)))" }), nm),
			...cm(0),
			"--pc-internal-status-ink": L("var(--pc-internal-status-rest)", z)
		}
	},
	{
		selector: `.pc-data-grid-group-row:is(${gp.join(", ")})`,
		declarations: {
			...cm(1),
			"--pc-internal-semantic-highlight-depth": "8%",
			"--pc-internal-table-group-highlight-ink": L("var(--pc-internal-table-group-highlight-fill)", z)
		}
	},
	{
		selector: ":where([data-slot=\"badge\"], [data-slot=\"status-tag\"], [data-slot=\"status-tag-marker\"])",
		declarations: { [dm]: "initial" }
	},
	{
		selector: [
			`[data-slot="status-tag"][data-appearance="outline"]${G}`,
			`[data-slot="badge"][data-variant="outline"]${G}`,
			`[data-slot="status-tag-marker"]${G}`
		].join(",\n  "),
		declarations: {
			[um]: S(C(lm, 0, { backdrop: "var(--pc-resolved-theme-background)" }), lm),
			[dm]: L(`var(${um})`)
		}
	},
	{
		selector: [`[data-slot="status-tag"][data-appearance="solid"]${mp("data-theme")}`, `[data-slot="badge"][data-variant="destructive"]${G}`].join(",\n  "),
		declarations: { [dm]: L(`var(${rm})`, z) }
	},
	{
		selector: hp,
		declarations: {
			"--pc-internal-semantic-list-ink": L(im, "var(--pc-resolved-theme-foreground)"),
			"--pc-internal-semantic-list-muted-ink": S(j(im, am), am)
		}
	},
	{
		selector: `${tm} > [data-slot="item-row-heading"]`,
		declarations: { color: "var(--pc-color-list-item-foreground, var(--pc-internal-semantic-list-ink))" }
	},
	{
		selector: [
			`${em} > [data-slot="item-row-timestamp"]`,
			`${tm} > [data-slot="item-description"]`,
			`${tm} > [data-slot="item-row-details"] > [data-slot="item-description"]`
		].join(",\n    "),
		declarations: { "--pc-color-foreground-muted": "var(--pc-internal-semantic-list-muted-ink)" }
	}
], pm = (e, t = "var(--pc-context-control-foreground)") => {
	let n = `var(--pc-color-control-background-${e})`, r = x(ac(n), t);
	return `var(--pc-color-button-foreground-${e}, var(--pc-color-button-foreground, ${S(j(n, t), r)}))`;
};
`${sp.selector}`, pm("hover"), pm("active"), ["[data-slot=\"backoffice-top-navigation\"]", ".pc-dashboard-widget > [data-slot=\"workspace-section-header\"]"].map((e) => `${e} :where([data-pc-appearance]):not(:where([role="dialog"] *, [role="menu"] *))`).join(",\n  ");
var mm = "var(--pc-color-control-background, var(--pc-resolved-theme-surface))", hm = "var(--pc-resolved-theme-background, Canvas)", gm = `var(--pc-internal-control-backdrop, var(--pc-resolved-autofill-backing, ${hm}))`, _m = "var(--pc-resolved-control-backdrop)", eh = "--pc-internal-control-backdrop-paint", th = "--pc-internal-control-rest-paint", nh = S(`var(${th})`, _m), rh = `var(--pc-internal-control-rest-surface, ${_m})`, K = "var(--pc-internal-control-ink, var(--pc-resolved-theme-supporting-foreground, CanvasText))", ih = `var(--pc-color-button-foreground, var(--pc-resolved-control-state-text-default, ${K}))`, ah = mo(nh, ca, {
	prefix: "--pc-internal-control-state",
	scale: "var(--pc-internal-control-feedback-scale, 1)",
	fallback: (e) => {
		let t = e === "hover" ? dd : fd;
		return x(B(nh, K, t), B(rh, K, t));
	}
});
function oh(e, t) {
	let n = `var(--pc-color-control-background-${t}, var(--pc-resolved-control-${e}-surface))`, r = `--pc-internal-control-${e}-paint`, i = `--pc-internal-control-${e}-ink-candidate`, a = `var(${r})`;
	return E(r, i), {
		[r]: S(C(n, 0, { backdrop: _m }), _m),
		[i]: S(C(K, 0, { backdrop: a }), K),
		[`--pc-resolved-control-${e}-ink`]: S(oc(a, `var(${i})`), K)
	};
}
E(eh, th);
var sh = {
	selector: ":where([data-pc-appearance], [data-pc-control-ramp])",
	declarations: {
		[eh]: S(C(gm, 0, { backdrop: hm }), "transparent"),
		"--pc-resolved-control-backdrop": S(`var(${eh})`, gm),
		[th]: S(C("var(--pc-internal-control-rest-surface, transparent)", 0, { backdrop: _m }), "transparent"),
		"--pc-resolved-control-rest-surface": nh,
		...ah.declarations,
		"--pc-resolved-control-hover-surface": ah.paints.hover,
		"--pc-resolved-control-pressed-surface": ah.paints.pressed,
		...oh("hover", "hover"),
		...oh("pressed", "active"),
		"--pc-resolved-context-control-hover": B(mm, ih, dd),
		"--pc-resolved-context-control-pressed": B(mm, ih, fd),
		"--pc-resolved-context-control-disabled": B(od, mm, 60),
		"--pc-resolved-context-muted-control-disabled": B(od, "var(--pc-color-control-background-muted, var(--pc-color-surface-weakest))", 60)
	}
};
function ch(e, t) {
	return `light-dark(${S(C(nh, -t), B(rh, "black", t * 4))}, ${ah.paints[e]})`;
}
var lh = {
	selector: ":where([data-pc-appearance=\"solid\"][data-theme=\"danger\"])",
	declarations: {
		"--pc-resolved-control-hover-surface": ch("hover", 1),
		"--pc-resolved-control-pressed-surface": ch("pressed", 2)
	}
}, uh = {
	selector: `:where([data-pc-appearance="ghost"], [data-pc-appearance="outline"], [data-pc-appearance="muted"])${mp("data-theme")}`,
	declarations: {
		"--pc-internal-control-unfilled-text": L(nh),
		"--pc-resolved-control-hover-ink": L("var(--pc-internal-control-hover-paint)"),
		"--pc-resolved-control-pressed-ink": L("var(--pc-internal-control-pressed-paint)")
	}
}, q = "var(--pc-resolved-payment-form-surface, var(--pc-color-panel-background, var(--pc-color-card, var(--pc-resolved-theme-surface))))", dh = "var(--pc-color-panel-foreground, var(--pc-color-card-foreground, var(--pc-resolved-theme-foreground)))", fh = {
	selector: ":where(.pc-cashier__theme-host, .pc-ui__cashier-theme-preview, .pc-ui__payment-form-surface, [data-slot=\"quick-payment-amount-surface\"])",
	declarations: {
		"--pc-resolved-payment-input-ink": dh,
		"--pc-resolved-payment-control-fill": U(q, 2, B(q, dh, 8)),
		"--pc-resolved-payment-control-hover": U(q, 4, B(q, dh, dd)),
		"--pc-resolved-payment-control-pressed": U(q, 6, B(q, dh, fd))
	}
}, ph = {
	"--pc-motion-duration-control": "120ms",
	"--pc-motion-duration-popup-enter": "140ms",
	"--pc-motion-duration-popup-exit": "120ms",
	"--pc-motion-duration-dialog-enter": "180ms",
	"--pc-motion-duration-dialog-exit": "120ms",
	"--pc-motion-duration-drawer-enter": "320ms",
	"--pc-motion-duration-drawer-exit": "320ms",
	"--pc-motion-duration-scrim-enter": "140ms",
	"--pc-motion-duration-scrim-exit": "120ms",
	"--pc-motion-duration-disclosure": "160ms",
	"--pc-motion-duration-content": "220ms",
	"--pc-motion-duration-route": "300ms",
	"--pc-motion-duration-pane": "280ms",
	"--pc-motion-duration-feedback": "120ms",
	"--pc-workspace-entrance-duration": "300ms",
	"--pc-workspace-entrance-stagger": "30ms",
	"--pc-workspace-indicator-duration": "260ms",
	"--pc-workspace-disclosure-duration": "320ms",
	"--pc-dashboard-settle-duration": "460ms",
	"--pc-motion-ease-reveal": "cubic-bezier(0.2, 0, 0, 1)",
	"--pc-motion-ease-exit": "cubic-bezier(0.4, 0, 1, 1)",
	"--pc-motion-ease-geometry": "cubic-bezier(0.4, 0, 0.2, 1)"
}, mh = {
	"--pc-size-preference-label-width": "min(40%, 26rem)",
	"--pc-space-preference-row": "1rem",
	"--pc-space-preference-row-compact": "0.75rem",
	"--pc-space-preference-section": "1.5rem",
	"--pc-font-preference-label-size": "0.875rem",
	"--pc-font-preference-description-size": "0.8125rem",
	"--pc-font-preference-context-size": "0.75rem",
	"--pc-font-preference-section-size": "1rem"
}, hh = {
	"--pc-space-1": "0.25rem",
	"--pc-space-2": "0.5rem",
	"--pc-space-3": "0.75rem",
	"--pc-space-4": "1rem",
	"--pc-space-5": "1.25rem",
	"--pc-space-6": "1.5rem",
	"--pc-space-7": "1.75rem",
	"--pc-space-10": "2.5rem"
};
Object.fromEntries(Object.entries({
	"--pc-space-inset-compact": {
		label: "Compact inset",
		step: "--pc-space-2",
		cashierStep: "--pc-space-2"
	},
	"--pc-space-inset": {
		label: "Inset",
		step: "--pc-space-3",
		cashierStep: "--pc-space-4"
	},
	"--pc-space-inset-spacious": {
		label: "Spacious inset",
		step: "--pc-space-4",
		cashierStep: "--pc-space-6"
	},
	"--pc-space-stack-gap-compact": {
		label: "Compact stack gap",
		step: "--pc-space-2",
		cashierStep: "--pc-space-2"
	},
	"--pc-space-stack-gap": {
		label: "Stack gap",
		step: "--pc-space-3",
		cashierStep: "--pc-space-4"
	},
	"--pc-space-stack-gap-spacious": {
		label: "Spacious stack gap",
		step: "--pc-space-5",
		cashierStep: "--pc-space-6"
	},
	"--pc-space-inline-gap-compact": {
		label: "Compact inline gap",
		step: "--pc-space-1",
		cashierStep: "--pc-space-2"
	},
	"--pc-space-inline-gap": {
		label: "Inline gap",
		step: "--pc-space-2",
		cashierStep: "--pc-space-4"
	},
	"--pc-space-inline-gap-spacious": {
		label: "Spacious inline gap",
		step: "--pc-space-3",
		cashierStep: "--pc-space-4"
	}
}).map(([e, { cashierStep: t }]) => [e, hh[t]]));
// ../theme/src/headingTokens.ts
var gh = {
	family: "font-family",
	size: "font-size",
	weight: "font-weight",
	"line-height": "line-height",
	"letter-spacing": "letter-spacing"
}, _h = {
	main: {
		size: "clamp(1.5rem, calc(1.1rem + 2cqi), 2.125rem)",
		weight: "400",
		"line-height": "1.16",
		"letter-spacing": "-0.035em"
	},
	pane: {
		size: "1rem",
		weight: "500",
		"line-height": "1.375",
		"letter-spacing": "-0.024em"
	},
	dialog: {
		size: "1.125rem",
		weight: "500",
		"line-height": "1.375",
		"letter-spacing": "-0.024em"
	},
	section: {
		size: "1rem",
		weight: "500",
		"line-height": "1.375",
		"letter-spacing": "-0.016em"
	},
	compact: {
		size: "0.875rem",
		weight: "500",
		"line-height": "1.375",
		"letter-spacing": "-0.01em"
	},
	description: {
		size: "0.875rem",
		weight: "400",
		"line-height": "1.5",
		"letter-spacing": "normal"
	}
}, eg = Object.fromEntries(Object.entries({
	main: {
		"line-height": "1.17",
		"letter-spacing": "-0.02em"
	},
	pane: { "letter-spacing": "-0.016em" },
	dialog: { "line-height": "1.333333" },
	compact: { "line-height": "1.428571" }
}).flatMap(([e, t]) => Object.entries(t).map(([t, n]) => [`--pc-resolved-heading-${e}-${t}`, n]))), tg = {
	"cashier-header": [
		"family",
		"size",
		"weight",
		"line-height",
		"letter-spacing"
	],
	"cashier-subtitle": ["size", "line-height"],
	"payment-section-heading": [
		"size",
		"weight",
		"line-height",
		"letter-spacing"
	]
}, ng = Object.entries(_h).flatMap(([e, t]) => Object.entries({
	family: "inherit",
	...t
}).map(([t, n]) => ({
	token: `--pc-font-heading-${e}-${t}`,
	placeholder: n
})));
ng.map(({ token: e, placeholder: t }) => ({
	token: e,
	placeholder: t,
	kind: "text"
}));
var rg = Object.fromEntries([
	...ng.map(({ token: e }) => e),
	"--pc-resolved-heading-main-size",
	...Object.keys(eg),
	...Object.entries(tg).flatMap(([e, t]) => t.map((t) => `--pc-font-${e}-${t}`))
].map((e) => [e, "initial"])), ig = [
	{
		selector: ":where([data-pc-typography=\"workbench\"])",
		declarations: eg
	},
	...Object.entries(tg).map(([e, t]) => ({
		selector: `:where([data-pc-heading-source="${e}"])`,
		declarations: Object.fromEntries(t.map((t) => [`--pc-resolved-heading-legacy-${t}`, `var(--pc-font-${e}-${t})`]))
	})),
	...Object.entries(_h).map(([e, t]) => ({
		selector: `[data-pc-heading="${e}"]`,
		declarations: Object.fromEntries([...Object.entries(gh).map(([n, r]) => {
			let i = n === "family" ? "inherit" : t[n], a = `--pc-resolved-heading-${e}-${n}`, o = e === "main" && n === "size" || Object.hasOwn(eg, a) ? `var(${a}, ${i})` : i;
			return [r, `var(--pc-font-heading-${e}-${n}, ${e === "main" || e === "section" || e === "description" ? `var(--pc-resolved-heading-legacy-${n}, ${o})` : o})`];
		}), ["color", e === "description" ? "var(--pc-color-foreground-muted)" : "inherit"]])
	}))
], ag = {
	"list-item": {
		text: "--pc-color-list-item-foreground",
		"text-hover": "--pc-color-list-item-foreground-hover",
		"text-active": "--pc-color-list-item-foreground-active",
		"text-selected": "--pc-color-list-item-foreground-selected",
		"text-disabled": "--pc-color-list-item-foreground-disabled",
		"title-text": "--pc-color-list-item-title-foreground",
		"description-text": "--pc-color-list-item-description-foreground",
		background: "--pc-color-list-item-background",
		"background-muted": "--pc-color-list-item-background-muted",
		"background-hover": "--pc-color-list-item-background-hover",
		"background-active": "--pc-color-list-item-background-active",
		"background-selected": "--pc-color-list-item-background-selected",
		border: "--pc-color-list-item-border",
		"border-selected": "--pc-color-list-item-border-selected",
		divider: "--pc-color-list-item-divider"
	},
	"accordion-header": {
		text: "--pc-color-accordion-header-foreground",
		"text-hover": "--pc-color-accordion-header-foreground-hover",
		"text-active": "--pc-color-accordion-header-foreground-active",
		"text-selected": "--pc-color-accordion-header-foreground-selected",
		"text-disabled": "--pc-color-accordion-header-foreground-disabled",
		"title-text": "--pc-color-accordion-header-title-foreground",
		"description-text": "--pc-color-accordion-header-description-foreground",
		background: "--pc-color-accordion-header-background",
		"background-muted": "--pc-color-accordion-header-background-muted",
		"background-hover": "--pc-color-accordion-header-background-hover",
		"background-active": "--pc-color-accordion-header-background-active",
		"background-selected": "--pc-color-accordion-header-background-selected",
		border: "--pc-color-accordion-header-border",
		"border-selected": "--pc-color-accordion-header-border-selected",
		divider: "--pc-color-list-item-divider"
	},
	"payment-type-picker": {
		text: "--pc-color-payment-type-picker-foreground",
		"text-hover": "--pc-color-payment-type-picker-foreground-hover",
		"text-active": "--pc-color-payment-type-picker-foreground-active",
		"text-selected": "--pc-color-payment-type-picker-foreground-selected",
		"text-disabled": "--pc-color-payment-type-picker-foreground-disabled",
		"title-text": "--pc-color-payment-type-picker-title-foreground",
		"description-text": "--pc-color-payment-type-picker-description-foreground",
		background: "--pc-color-payment-type-picker-background",
		"background-muted": "--pc-color-payment-type-picker-background-muted",
		"background-hover": "--pc-color-payment-type-picker-background-hover",
		"background-active": "--pc-color-payment-type-picker-background-active",
		"background-selected": "--pc-color-payment-type-picker-background-selected",
		border: "--pc-color-payment-type-picker-border",
		"border-selected": "--pc-color-payment-type-picker-border-selected",
		divider: "--pc-color-payment-type-picker-divider"
	},
	"bonus-picker": {
		text: "--pc-color-bonus-picker-foreground",
		"text-hover": "--pc-color-bonus-picker-foreground-hover",
		"text-active": "--pc-color-bonus-picker-foreground-active",
		"text-selected": "--pc-color-bonus-picker-foreground-selected",
		"text-disabled": "--pc-color-bonus-picker-foreground-disabled",
		"title-text": "--pc-color-bonus-picker-title-foreground",
		"description-text": "--pc-color-bonus-picker-description-foreground",
		background: "--pc-color-bonus-picker-background",
		"background-muted": "--pc-color-bonus-picker-background-muted",
		"background-hover": "--pc-color-bonus-picker-background-hover",
		"background-active": "--pc-color-bonus-picker-background-active",
		"background-selected": "--pc-color-bonus-picker-background-selected",
		border: "--pc-color-bonus-picker-border",
		"border-selected": "--pc-color-bonus-picker-border-selected",
		divider: "--pc-color-bonus-picker-divider"
	}
}, og = {
	"list-item": "--pc-radius-list-item",
	"accordion-header": "--pc-radius-accordion-header",
	"payment-type-picker": "--pc-radius-payment-type-picker",
	"bonus-picker": "--pc-radius-bonus-picker"
}, sg = (e, t) => e.reduceRight((e, t) => `var(${t},${e})`, t), cg = (e, t) => `color-mix(in oklab, ${e}, ${t} clamp(0%, calc(var(--pc-palette-item-hover-weight, 2%) * var(--pc-contrast-factor, 1)), 100%))`;
function lg({ scope: e = "list-item", selected: t = !1, disabled: n = !1, appearance: r = "solid", embedded: i = !1 } = {}) {
	let a = (t) => ag[e][t], o = (e) => ag["list-item"][e], s = (e, t) => sg([...new Set(e)], t), c = s([
		a("text"),
		o("text"),
		"--pc-color-panel-foreground"
	], r === "solid" ? "var(--pc-color-card-foreground,var(--pc-resolved-theme-foreground))" : "var(--pc-resolved-theme-foreground)"), l = e === "bonus-picker" || e === "payment-type-picker", u = r === "solid" && !i && l, d = s([a("background-hover"), o("background-hover")], cg("var(--pc-resolved-item-background)", "var(--pc-resolved-item-text)")), ee = s([a("text-hover"), o("text-hover")], "var(--pc-resolved-item-text)"), te = u ? "var(--pc-color-panel-border,var(--pc-color-input-border))" : r === "outline" || e === "list-item" && r === "solid" && !i ? "var(--pc-color-border)" : "transparent", f = r === "outline" ? "var(--pc-color-outline-surface,transparent)" : "var(--pc-color-card,var(--pc-color-muted,var(--pc-resolved-theme-muted-background,var(--pc-resolved-theme-surface))))";
	e === "accordion-header" && (f = "var(--pc-resolved-accordion-surface,var(--pc-resolved-theme-surface))");
	let ne = s(l ? [a("background"), ...u ? ["--pc-resolved-accordion-item-background", "--pc-color-panel-background"] : []] : [
		a("background"),
		...e === "accordion-header" ? ["--pc-resolved-accordion-item-background"] : [],
		o("background"),
		"--pc-color-panel-background"
	], f), re = s([
		a("title-text"),
		o("title-text"),
		a("text"),
		o("text")
	], "var(--pc-resolved-theme-foreground)"), ie = s([a("description-text"), o("description-text")], r === "muted" ? "var(--pc-resolved-theme-foreground)" : "var(--pc-color-foreground-muted)"), p = ne;
	t && (p = s([a("background-selected"), ...e === "list-item" ? [] : [a("background")]], ne)), r === "muted" && (p = s([
		a("background-muted"),
		o("background-muted"),
		"--pc-color-panel-background-muted"
	], "var(--pc-color-muted,var(--pc-resolved-theme-muted-background,var(--pc-color-surface-weakest)))")), (i || r === "ghost") && (p = "transparent");
	let m = t ? s([a("text-selected")], re) : re, ae = s([a("text-disabled"), o("text-disabled")], "color-mix(in oklab, var(--pc-resolved-item-text)," + (i || r === "ghost" || r === "outline" ? " var(--pc-resolved-theme-surface) 48%)" : " var(--pc-resolved-item-background) 48%)"));
	n && (m = ae);
	let oe = t ? s([a("text-selected")], ie) : ie;
	return {
		"--pc-resolved-item-background": p,
		"--pc-resolved-item-background-hover": d,
		"--pc-resolved-item-background-active": s([a("background-active"), o("background-active")], d),
		"--pc-resolved-item-text": t ? s([a("text-selected")], c) : c,
		"--pc-resolved-item-text-hover": ee,
		"--pc-resolved-item-text-active": s([a("text-active"), o("text-active")], ee),
		"--pc-resolved-item-title": m,
		"--pc-resolved-item-description": n ? ae : oe,
		"--pc-resolved-item-border": s([a("border"), o("border")], te),
		"--pc-resolved-item-border-selected": s([a("border-selected"), o("border-selected")], u ? "var(--pc-color-input-focus-border,var(--pc-palette-input-focus-border))" : "var(--pc-resolved-theme-action-background)"),
		"--pc-resolved-item-divider": s([a("divider"), o("divider")], "var(--pc-color-border)"),
		"--pc-resolved-item-radius": s([og[e], "--pc-radius-list-item"], "var(--pc-radius-2xl)")
	};
}
// ../theme/src/sidebarColourRules.ts
var ug = "var(--pc-resolved-theme-surface, var(--pc-resolved-theme-background))", dg = `var(--pc-internal-sidebar-muted-backing, ${ug})`, fg = "--pc-internal-sidebar-muted-opaque-backing", pg = `var(${fg})`, mg = "var(--pc-color-foreground-muted, var(--pc-resolved-theme-muted-foreground))", hg = `color-mix(in oklab, ${mg}, ${pg} 25%)`, gg = {
	selector: ":where(.pc-sidebar-menu-button[data-sidebar-muted=\"true\"])",
	declarations: {
		[fg]: S(C(dg, 0, { backdrop: ug }), dg),
		"--pc-resolved-sidebar-muted-foreground": `var(--pc-color-sidebar-muted-foreground, ${S(sc(pg, hg), mg)})`
	}
}, _g = "--pc-internal-row-depth", e_ = `${_g}-seed`, t_ = {
	hover: 2,
	pressed: 3,
	selected: 5,
	selectedHover: 6,
	selectedPressed: 7
};
Object.values(t_);
function n_(e, t) {
	return S(C(e, 0, { backdrop: t }), e);
}
function J(e, t) {
	return ho(t_[e], t, _g);
}
// ../theme/src/tableColourRules.ts
var r_ = ".pc-table .pc-table-row", i_ = `${r_}:where(:hover, :active, [aria-selected="true"], .pc-row-highlight-neutral)`, a_ = "var(--pc-internal-surface-group-page, var(--pc-color-background, var(--pc-resolved-theme-background, Canvas)))", o_ = `var(--pc-table-surface, var(--pc-resolved-autofill-backing, ${a_}))`, s_ = "var(--pc-internal-table-row-rest-fill, var(--pc-table-row-background, transparent))", c_ = "var(--pc-internal-table-row-current-fill, var(--pc-table-row-background, transparent))", l_ = `var(--pc-table-cell-background, ${c_})`;
n_(l_, o_);
var u_ = "--pc-internal-table-authored-selection", d_ = "--pc-internal-table-selection-override-hover", f_ = "--pc-internal-table-selection-override-pressed", p_ = `${r_}:where([aria-selected="true"], .pc-row-highlight-neutral)`, m_ = "var(--pc-color-control-background)", h_ = "var(--pc-resolved-theme-foreground)";
function g_(e, t, n) {
	return S(w(e, t, { backdrop: o_ }), n);
}
var Y = (e, t) => `color-mix(in oklab, ${e}, ${h_} ${String(t)}%)`, __ = "--pc-internal-table-painted-backing", e1 = "--pc-internal-table-painted-cell", t1 = "--pc-internal-table-painted-row-state", n1 = `var(${__})`, r1 = "var(--pc-resolved-theme-foreground)";
E(__, e1, t1);
var i1 = "var(--pc-resolved-table-selection-background)", a1 = J("selectedHover", Y(i1, 4)), o1 = J("selectedPressed", Y(i1, 8)), s1 = `var(${u_})`, c1 = J("hover", Y(s1, 4)), l1 = J("pressed", Y(s1, 8)), u1 = mo(`var(${e1})`, { range: la.supporting }, {
	prefix: "--pc-internal-table-cell",
	scale: "var(--pc-contrast-factor, 1)",
	fallback: () => Y("transparent", 6)
}), d1 = [
	{
		selector: ".pc-table",
		declarations: {
			[__]: n_(o_, a_),
			[d_]: "initial",
			[f_]: "initial"
		}
	},
	{
		selector: i_,
		declarations: {
			[e_]: n_(s_, n1),
			[u_]: "var(--pc-table-selection-fill, var(--pc-internal-inset-table-selection, var(--pc-internal-backoffice-row-selected, var(--pc-resolved-table-selected-background, var(--pc-resolved-inset-table-selection)))))",
			"--pc-resolved-table-row-hover-background": J("hover", Y(s_, 3)),
			"--pc-resolved-table-row-pressed-background": J("pressed", Y(s_, 6)),
			"--pc-resolved-table-selection-background": `var(${u_}, ${J("selected", "var(--pc-color-selection)")})`,
			"--pc-resolved-table-selection-hover-background": `var(${d_}, ${a1})`,
			"--pc-resolved-table-selection-pressed-background": `var(${f_}, ${o1})`
		}
	},
	{
		selector: `${p_}:where(:hover, :active)`,
		declarations: {
			[e_]: n_(`var(${u_}, ${s_})`, n1),
			[d_]: `color-mix(in srgb-linear, ${c1}, ${s1} 0%)`,
			[f_]: `color-mix(in srgb-linear, ${l1}, ${s1} 0%)`
		}
	},
	{
		selector: `${r_} > .pc-table-cell:where([data-cell-range], [data-cell-active])`,
		declarations: {
			[e1]: n_(l_, n1),
			...u1.declarations,
			"--pc-resolved-table-range-fill": u1.paints.range
		}
	}
];
n_(c_, n1), S(j(`var(${t1})`, r1), r1), g_(l_, 2, Y(l_, 8)), g_(m_, 1, Y(m_, 5)), g_(m_, 2, Y(m_, 10));
// ../theme/src/visualisationColourRules.ts
var f1 = ":where(.pc-area-chart, .pc-data-chart, .pc-chart, .pc-chart-tooltip, .pc-dashboard-bklit)", p1 = "var(--pc-chart-plot-surface, var(--pc-internal-chart-plot-surface, var(--pc-resolved-chart-plot-background, var(--pc-resolved-theme-surface, Canvas))))", m1 = "--pc-internal-chart-plot-paint", X = `var(${m1})`, h1 = "var(--pc-chart-lead-line, var(--pc-color-chart-1, var(--pc-resolved-theme-chart-1)))", g1 = {
	volume: h1,
	success: "var(--pc-color-chart-success)",
	danger: "var(--pc-color-chart-danger)"
}, _1 = [
	"success",
	"danger",
	"warning",
	"info",
	"unknown",
	"neutral"
], e0 = 12, t0 = 11, n0 = [
	"r",
	"g",
	"b"
], r0 = ([e, t, n]) => `(0.2126 * ${e} + 0.7152 * ${t} + 0.0722 * ${n})`, i0 = r0(n0.map((e) => `clamp(0, ${e}, 1)`)), a0 = (e, t) => `--pc-internal-chart-mark-target-${String(e)}-of-${String(t)}`;
function o0(e, t) {
	let n = `max(0, sign(0.1791288 - ${i0}))`, r = `pow(clamp(0, calc((${i0} + 0.05) * 3.04 - 0.05), 1), calc(1 / 3))`, i = `pow(clamp(0, calc((${i0} + 0.05) / 3.04 - 0.05), 1), calc(1 / 3))`, a = String(nr * .8), o = t === t0 ? "0.007" : a, s = `(${n} * (1 + ${e > 0 ? `pow(calc(${r} + ${String(e)} * min(${a}, (1 - ${r}) / ${String(t)})), 3)` : `pow(${r}, 3)`}) + (1 - ${n}) * ${e > 0 ? `pow(calc(${i} - ${String(e)} * min(${o}, ${i} / ${String(t)})), 3)` : `pow(${i}, 3)`})`;
	return [
		a0(e, t),
		`color(from ${X} srgb-linear 0 0 0 / calc(${s} / 2))`,
		"transparent"
	];
}
function Z(e, t, n) {
	let r = `color-mix(in srgb-linear, color(from ${e} srgb-linear ${n0.map((e) => `clamp(0, ${e}, 1)`).join(" ")} / 1), var(${a0(t, n)}))`, i = "(2 * alpha)", a = `(2 * (${i} - 1))`, o = `max(0, sign(${a} - 1))`, s = `(${a} - ${o})`, c = `(${i} * ${r0(n0)})`, l = `(${o} * max(0, (${s} - ${c}) / max(0.0001, 1 - ${c})))`, u = `((1 - ${o}) * max(0, (${c} - ${s}) / max(0.0001, ${c})))`;
	return `color(from ${r} srgb-linear ${n0.map((e) => {
		let t = `(${e} * ${i})`;
		return `calc(${t} + (1 - ${t}) * ${l} - ${t} * ${u})`;
	}).join(" ")} / 1)`;
}
function s0(e, t, n, r, i) {
	let a = `--pc-internal-chart-${e}-seed`;
	return [[
		a,
		C(t, 0, { backdrop: X }),
		t
	], ...Array.from({ length: n }, (e, t) => [
		r(t),
		Z(t === 0 ? `var(${a})` : `color-mix(in oklab, var(${a}), light-dark(black, white) ${String(4 * t)}%)`, 0, 0),
		i(t)
	])];
}
var Q = "var(--pc-resolved-theme-chart-1)", c0 = "var(--pc-resolved-theme-chart-5)", l0 = (e) => `color-mix(in oklab, ${c0}, ${Q} ${String(100 * e)}%)`, u0 = [
	[
		"--pc-resolved-chart-reference",
		Z(Q, 0, 0),
		Q
	],
	[
		"--pc-resolved-chart-selected",
		Z(Q, 0, 0),
		Q
	],
	[
		"--pc-resolved-chart-muted",
		Z(c0, 0, 0),
		c0
	],
	[
		"--pc-resolved-chart-lead",
		Z(Q, 0, 0),
		Q
	]
], d0 = Array.from({ length: e0 }, (e, t) => {
	let n = l0(t / t0);
	return [
		`--pc-resolved-chart-sequential-${String(t + 1)}`,
		Z(n, t, t0),
		n
	];
}), f0 = _1.flatMap((e) => {
	let t = `var(--pc-color-chart-${e})`;
	return s0(`status-${e}`, t, e0, (t) => `--pc-resolved-chart-status-${e}-${String(t + 1)}`, (e) => e === 0 ? t : `color-mix(in oklab, ${t}, var(--pc-resolved-theme-foreground) ${String(4 * e)}%)`);
}), p0 = Object.entries(g1).flatMap(([e, t]) => {
	let n = C(t, 0, { backdrop: X });
	return [
		10,
		28,
		49,
		74,
		100
	].map((r, i) => [
		`--pc-resolved-chart-heatmap-${e}-${String(i + 1)}`,
		e === "volume" ? Z(l0(i / 4), Math.round(i * t0 / 4), t0) : `color-mix(in oklab, ${X}, ${n} ${String(r)}%)`,
		`color-mix(in oklab, ${p1}, ${t} ${String(r)}%)`
	]);
}), m0 = mn.flatMap((e, t) => {
	let n = String(t + 1), r = `var(--pc-color-chart-${n}, var(--pc-resolved-theme-chart-${n}))`, i = `var(--pc-chart-series-${n}, ${t === 0 ? h1 : r})`, a = `--pc-resolved-chart-category-${n}`;
	return s0(`category-${n}`, i, e0, (e) => e === 0 ? a : `${a}-alternate-${String(e)}`, () => i);
}), h0 = [
	[
		"--pc-resolved-chart-gauge-track",
		w(X, 5),
		`color-mix(in oklab, ${p1}, var(--pc-resolved-theme-foreground) 19%)`
	],
	[
		"--pc-resolved-chart-gauge-success-start",
		Z(C(g1.success, 2, { backdrop: X }), 0, 1),
		`color-mix(in oklab, ${g1.success}, white 12%)`
	],
	[
		"--pc-resolved-chart-gauge-success-end",
		Z(C(g1.success, -4, { backdrop: X }), 1, 1),
		`color-mix(in oklab, ${g1.success}, black 18%)`
	]
], g0 = "var(--pc-resolved-theme-surface, Canvas)", _0 = "var(--pc-resolved-theme-foreground, CanvasText)", ev = [
	[
		"connector",
		12,
		40
	],
	[
		"marker",
		15,
		48
	],
	[
		"connector-hover",
		18,
		58
	]
].map(([e, t, n]) => [
	`--pc-resolved-diagram-${e}`,
	w(g0, t, { backdrop: "Canvas" }),
	`color-mix(in srgb, ${_0} ${String(n)}%, var(--pc-resolved-theme-supporting-background, Canvas))`
]);
function tv(e, t, n = sr) {
	return [{
		selector: e,
		declarations: Object.fromEntries(t.map(([e, , t]) => [e, t]))
	}, {
		selector: e,
		supports: n,
		declarations: Object.fromEntries(t.map(([e, t]) => [e, t]))
	}];
}
var nv = [[
	m1,
	C(p1, 0, { backdrop: "var(--pc-resolved-theme-surface, Canvas)" }),
	p1
]];
E(m1);
var rv = [
	...[
		0,
		1,
		t0
	].flatMap((e) => Array.from({ length: e + 1 }, (t, n) => o0(n, e))),
	...p0,
	...u0,
	...d0,
	...m0,
	...f0,
	...h0
], iv = [
	{
		selector: f1,
		declarations: gn
	},
	...tv(f1, nv),
	...tv(f1, rv, `${sr} and (color: color(from #333 srgb-linear pow(0.2, calc(1 / 3)) g b / 1))`),
	...tv(":where(.pc-graph-diagram)", ev)
];
Object.fromEntries([...nv, ...rv].map(([e, , t]) => [e, t]));
// ../theme/src/tokenRules.ts
var av = (e) => `color-mix(in srgb, var(--pc-color-base, ${e}) 4%, ${e})`, ov = (e) => `clamp(0%, calc(${String(e)}% * var(--pc-contrast-factor)), 100%)`, sv = (e, t) => `var(--pc-palette-depth-${String(e)}, color-mix(in srgb, var(--pc-resolved-theme-foreground) ${t}, var(--pc-palette-neutral-backing, transparent)))`, cv = {
	...mu,
	"--pc-palette-depth-1-weight": ov(2),
	"--pc-color-depth-1": sv(1, "var(--pc-palette-depth-1-weight)"),
	"--pc-color-depth-2": sv(2, ov(8)),
	"--pc-color-depth-3": sv(3, ov(12)),
	"--pc-color-depth-4": sv(4, ov(18)),
	"--pc-color-depth-5": sv(5, ov(50)),
	"--pc-color-secondary-lighter": "var(--pc-palette-action-soft-background, color-mix(in srgb, var(--pc-resolved-theme-action-background) 90%, var(--pc-resolved-theme-surface)))",
	"--pc-color-secondary-lightest": "var(--pc-palette-action-soft-background, color-mix(in srgb, var(--pc-resolved-theme-action-background) 84%, var(--pc-resolved-theme-surface)))"
}, lv = ".pc-cashier__root, .pc-ui__cashier-theme-preview, .pc-ui__cashier-live-preview", uv = {
	"--pc-color-dropdown-item-background-hover": "var(--pc-color-accent, var(--pc-resolved-theme-supporting-background))",
	"--pc-color-dropdown-item-foreground-hover": "var(--pc-color-accent-foreground, var(--pc-resolved-theme-supporting-foreground))",
	"--pc-internal-dropdown-item-selected-ink": "var(--pc-color-dropdown-item-foreground-hover)",
	"--pc-color-dropdown-item-background-active": "var(--pc-color-dropdown-item-background-hover)",
	"--pc-color-dropdown-item-background-selected": "var(--pc-color-dropdown-item-background-active)",
	"--pc-color-dropdown-item-background-selected-hover": "var(--pc-color-dropdown-item-background-selected)",
	"--pc-color-dropdown-item-background-selected-active": "var(--pc-color-dropdown-item-background-active)",
	"--pc-color-dropdown-item-action-background-hover": "var(--pc-color-dropdown-item-background-hover)",
	"--pc-color-dropdown-item-action-background-active": "var(--pc-color-dropdown-item-background-active)"
}, dv = "clamp(0.875rem, calc(1.208333rem - 0.694444cqw), 1rem)", fv = Object.fromEntries(Object.entries(fn).flatMap(([e, t]) => [[`--pc-color-${e}-accent`, `light-dark(${t.light}, ${t.dark})`], [`--pc-color-${e}-accent-foreground`, `light-dark(${t.lightText}, ${t.darkText})`]])), pv = (e) => `light-dark(color-mix(in srgb, ${e} var(--pc-palette-semantic-light-fill-weight), white), color-mix(in oklab, ${e} 30%, #171717))`, mv = (e) => `light-dark(color-mix(in oklab, ${e} 65%, black), color-mix(in oklab, ${e} 85%, white))`, hv = `var(--pc-color-destructive, ${y.destructive})`, gv = [
	{
		fill: "--pc-color-success",
		ink: "--pc-color-success-foreground",
		accent: "var(--pc-color-success-accent)",
		steps: [
			11,
			-20,
			-9
		],
		darkScale: "calc(1 + round(nearest, (l - 0.79) / 0.025, 1) / 20)"
	},
	{
		fill: "--pc-color-info",
		ink: "--pc-color-info-foreground",
		accent: "var(--pc-color-info-accent)",
		steps: [
			15,
			-16,
			-8
		]
	},
	{
		fill: "--pc-color-warning",
		ink: "--pc-color-warning-foreground",
		accent: "var(--pc-color-warning-accent)",
		steps: [
			6,
			-21,
			-11
		]
	},
	{
		fill: "--pc-color-destructive-surface",
		ink: "--pc-color-destructive-ink",
		accent: hv,
		steps: [
			14,
			-16,
			-9
		]
	},
	{
		fill: "--pc-color-unknown",
		ink: "--pc-color-unknown-foreground",
		accent: "var(--pc-color-unknown-accent)",
		steps: [
			16,
			-16,
			-9
		]
	}
], _v = { backdrop: "var(--pc-resolved-theme-background)" }, ey = Object.fromEntries(gv.flatMap(({ fill: e, ink: t, accent: n, steps: [r, i, a], darkScale: o }) => {
	let s = (e) => C(n, e, _v), c = `light-dark(${s(a)}, ${s(2)})`, l = C(n, i, {
		..._v,
		scale: o
	});
	return [[e, S(`light-dark(${s(r)}, ${l})`, pv(n))], [t, S(sc(`var(${e})`, c), mv(n))]];
})), ty = "var(--pc-internal-autofill-backing, var(--pc-resolved-autofill-backing, var(--pc-palette-panel, var(--pc-resolved-theme-background))))", ny = C(ty, 0, _v), ry = ":where(:root, [data-theme]:not([data-theme=\"default\"]), .pc-theme-dark, .pc-ui__field)", iy = "--pc-internal-success-validation-border", ay = (e) => {
	let t = `var(--pc-color-input-${e}-background)`, n = `var(--pc-color-${e}-foreground)`;
	return S(j(t, n), n);
}, oy = Object.fromEntries(["warning", "success"].flatMap((e) => {
	let t = `--pc-color-input-${e}-background`, n = `--pc-color-input-${e}-border`, r = `var(--pc-color-${e})`, i = (e) => `color-mix(in oklab, ${e}, ${r} 30%)`;
	return [[n, `var(--_pc-explicit-input-${e}-border, ${e === "success" ? `var(${iy}, var(--pc-color-success-accent))` : ay(e)})`], [t, `var(--_pc-explicit-input-${e}-background, ${S(i(ny), i(ty))})`]];
})), sy = `var(--pc-color-ring, ${er})`, cy = "var(--pc-resolved-theme-action-background)", ly = {
	...ph,
	...Object.fromEntries(Object.entries(mh).filter(([e]) => !e.startsWith("--pc-space-"))),
	...hh,
	"--pc-font-size-adjust": "none",
	"--pc-font-code-size": "13px",
	"--pc-font-size-input": dv,
	"--pc-font-line-height-input": "20px",
	"--hf-font-family": "inherit",
	...gn,
	"--pc-color-chart-success": "var(--pc-color-success-accent)",
	"--pc-color-chart-danger": "var(--pc-color-destructive, #e7000b)",
	"--pc-color-chart-warning": "var(--pc-color-warning-accent)",
	"--pc-color-chart-info": "var(--pc-color-info-accent)",
	"--pc-color-chart-unknown": "var(--pc-color-unknown-accent)",
	"--pc-color-chart-neutral": "var(--pc-resolved-theme-supporting-foreground)",
	"--pc-resolved-theme-background": y.canvas,
	"--pc-resolved-theme-surface": av(y.surface),
	"--pc-resolved-theme-foreground": av(y.text),
	"--pc-color-brand": y.brand,
	"--pc-color-brand-foreground": y.brandForeground,
	"--pc-resolved-theme-action-background": y.action,
	"--pc-resolved-theme-action-foreground": y.actionText,
	"--pc-resolved-theme-supporting-background": av(y.neutral),
	"--pc-resolved-theme-supporting-foreground": "var(--pc-resolved-theme-foreground)",
	"--pc-palette-semantic-light-fill-weight": "14%",
	...fv,
	...ey,
	"--pc-color-destructive": y.destructive,
	"--pc-color-destructive-foreground": "#ffffff",
	"--pc-color-category-0": "color-mix(in oklch, var(--pc-color-unknown) 82%, var(--pc-resolved-theme-supporting-background))",
	"--pc-color-category-1": "color-mix(in oklch, var(--pc-color-success) 90%, var(--pc-resolved-theme-supporting-background))",
	"--pc-color-category-2": "color-mix(in oklch, var(--pc-color-info) 88%, var(--pc-resolved-theme-supporting-background))",
	"--pc-color-category-3": "color-mix(in oklch, var(--pc-color-info) 80%, var(--pc-color-success))",
	"--pc-color-category-4": "color-mix(in oklch, var(--pc-color-warning) 92%, var(--pc-resolved-theme-supporting-background))",
	"--pc-color-category-5": "color-mix(in oklch, var(--pc-color-destructive-surface) 72%, var(--pc-color-warning))",
	"--pc-color-category-6": "color-mix(in oklch, var(--pc-color-success) 72%, var(--pc-color-info))",
	"--pc-color-category-7": "color-mix(in oklch, var(--pc-color-info) 76%, var(--pc-color-unknown))",
	"--pc-color-category-8": "color-mix(in oklch, var(--pc-color-success) 76%, var(--pc-color-warning))",
	"--pc-color-category-9": "color-mix(in oklch, var(--pc-color-unknown) 72%, var(--pc-color-warning))",
	"--pc-color-category-10": "color-mix(in oklch, var(--pc-color-warning) 78%, var(--pc-color-success))",
	"--pc-color-category-11": "var(--pc-color-destructive-surface)",
	"--pc-color-category-12": "color-mix(in oklch, var(--pc-color-warning) 52%, var(--pc-resolved-theme-supporting-background))",
	"--pc-color-category-13": "color-mix(in oklch, var(--pc-color-info) 68%, var(--pc-color-warning))",
	"--pc-color-category-14": "color-mix(in oklch, var(--pc-color-info) 82%, var(--pc-resolved-theme-supporting-background))",
	"--pc-color-backdrop": "var(--pc-palette-overlay-backdrop, rgb(0 0 0 / 30%))",
	"--pc-contrast-factor": "1",
	"--pc-color-border-weaker": "var(--pc-color-border)",
	"--pc-color-border-weakest": "color-mix(in srgb, var(--pc-color-border) 70%, transparent)",
	"--pc-color-dropdown-border": "var(--pc-color-border)",
	"--pc-resolved-theme-muted-foreground": av(y.supportingText),
	"--pc-color-foreground-inverted": "light-dark(#fafafa, #171717)",
	"--pc-text-inverted-95": "color-mix(in srgb, var(--pc-color-foreground-inverted) 95%, transparent)",
	"--pc-text-inverted-90": "color-mix(in srgb, var(--pc-color-foreground-inverted) 90%, transparent)",
	"--pc-text-inverted-80": "color-mix(in srgb, var(--pc-color-foreground-inverted) 80%, transparent)",
	"--pc-text-inverted-70": "var(--pc-color-foreground-muted)",
	"--pc-text-inverted-50": "color-mix(in srgb, var(--pc-color-foreground-inverted) 50%, transparent)",
	"--pc-radius-factor": "0",
	"--pc-color-transparent": "transparent",
	"--pc-color-accent": cy,
	"--pc-color-selection": y.selection,
	"--pc-color-input-background": "var(--pc-palette-field-background, transparent)",
	"--pc-color-input-focus-border": sy,
	"--pc-temp-rose-700": "var(--pc-color-destructive-ink)",
	"--pc-temp-slate-400": "oklch(0.556 0 0)",
	"--pc-temp-slate-500": "oklch(0.556 0 0)",
	"--pc-temp-slate-900-60": "color-mix(in srgb, var(--pc-resolved-theme-action-background) 88%, var(--pc-resolved-theme-surface))",
	"--pc-temp-input-surface": "#f1f4fa",
	"--pc-avatar-gradient-1": "radial-gradient(circle at bottom,\n      color-mix(in srgb, var(--pc-color-brand) 78%, var(--pc-color-info)),\n      color-mix(in srgb, var(--pc-color-info) 74%, var(--pc-color-brand)))",
	"--pc-avatar-gradient-2": "radial-gradient(circle at bottom,\n      color-mix(in srgb, var(--pc-color-warning) 72%, var(--pc-color-brand)),\n      color-mix(in srgb, var(--pc-color-info) 68%, var(--pc-color-brand)))",
	"--pc-avatar-gradient-3": "radial-gradient(circle at bottom,\n      color-mix(in srgb, var(--pc-color-success) 76%, var(--pc-color-brand)),\n      color-mix(in srgb, var(--pc-color-success) 66%, var(--pc-color-info)))",
	"--pc-avatar-gradient-4": "radial-gradient(circle at bottom,\n      color-mix(in srgb, var(--pc-color-destructive-surface) 72%, var(--pc-color-brand)),\n      color-mix(in srgb, var(--pc-color-warning) 70%, var(--pc-color-brand)))",
	"--pc-avatar-gradient-5": "radial-gradient(circle at bottom,\n      color-mix(in srgb, var(--pc-color-warning) 78%, var(--pc-color-brand)),\n      color-mix(in srgb, var(--pc-color-warning) 62%, var(--pc-color-destructive-surface)))",
	"--pc-avatar-gradient-6": "radial-gradient(circle at bottom,\n      color-mix(in srgb, var(--pc-color-info) 70%, var(--pc-color-brand)),\n      color-mix(in srgb, var(--pc-color-info) 72%, var(--pc-color-success)))",
	"--pc-avatar-gradient-7": "radial-gradient(circle at bottom,\n      color-mix(in srgb, var(--pc-color-success) 68%, var(--pc-color-brand)),\n      color-mix(in srgb, var(--pc-color-brand) 58%, var(--pc-color-success)))",
	"--pc-avatar-gradient-8": "radial-gradient(circle at bottom,\n      color-mix(in srgb, var(--pc-color-destructive-surface) 50%, var(--pc-color-warning)),\n      color-mix(in srgb, var(--pc-color-unknown) 72%, var(--pc-color-brand)))",
	"--pc-temp-amber-800": "var(--pc-color-warning-foreground)",
	"--pc-temp-input-surface-focus": "#e8ecf4",
	"--pc-temp-rose-50": "var(--pc-color-destructive-surface)",
	"--pc-temp-rose-200": "color-mix(in srgb, var(--pc-color-destructive-ink) 30%, var(--pc-color-destructive-surface))",
	"--pc-font-family": "\"PayControl Geist\", ui-sans-serif, system-ui, sans-serif",
	"--pc-font-family-mono": "ui-monospace, monospace"
}, uy = { "--pc-radius-factor": "0.72" }, dy = "color-mix(in srgb, var(--pc-color-input-focus-border,var(--pc-palette-input-focus-border)) var(--pc-opacity-input-focus-ring, 30%), transparent)", fy = {
	"--pc-color-input-focus-border": sy,
	"--pc-palette-input-focus-border": sy,
	"--pc-color-input-focus-ring": dy,
	"--pc-color-input-readonly-focus-ring": "var(--pc-color-input-focus-ring)"
}, py = ":where(:root, .pc-cashier__root, :is([data-theme]:not([data-theme='default']), .pc-theme-dark):not(.pc-cashier__root *))", $ = (e) => `calc(var(--pc-radius-lg) * ${String(e)})`, my = {
	"--pc-internal-card-from-canvas": "color-mix(in oklab, var(--pc-color-background), var(--pc-resolved-theme-supporting-foreground) 6%)",
	"--pc-color-card": "var(--pc-color-muted, var(--pc-internal-card-from-canvas, var(--pc-resolved-theme-background)))",
	"--pc-color-card-foreground": "var(--pc-resolved-theme-foreground)",
	"--pc-internal-neutral-context-background": "var(--pc-color-muted, var(--pc-internal-card-from-canvas, var(--pc-resolved-theme-muted-background, var(--pc-palette-raised-surface, var(--pc-resolved-theme-surface)))))"
}, hy = {
	"american-express": "#2E77BC",
	"diners-club": "#0069AA",
	discover: "#FF6000",
	elo: "#000000",
	hiper: "#F76E1E",
	hipercard: "#822124",
	jcb: "#0B4EA2",
	maestro: "#009DDD",
	mastercard: "#EB001B",
	mir: "#0A9F5D",
	unionpay: "#007A9D",
	verve: "#EF4123",
	visa: "#1A1F71"
}, gy = [
	...ig,
	{
		selector: ":where(.pc-cashier__root)",
		declarations: {
			...mi,
			...rg,
			...uf,
			"--pc-internal-cashier-transparent-fallback": "transparent",
			"--pc-internal-cashier-success-accent-fallback": fv["--pc-color-success-accent"],
			"--pc-internal-cashier-success-accent-foreground-fallback": fv["--pc-color-success-accent-foreground"],
			"--pc-internal-cashier-field-error-fallback": `var(--pc-color-input-danger-error-foreground, var(--pc-color-destructive-ink, ${mv(hv)}))`,
			"--pc-internal-cashier-input-size-fallback": dv
		}
	},
	{
		selector: ".pc-canvas",
		declarations: {
			"--pc-palette-canvas-background": y.canvas,
			background: "var(--pc-color-background, var(--pc-resolved-theme-background, var(--pc-palette-canvas-background)))"
		}
	},
	{
		selector: ":root",
		declarations: {
			"--pc-css-current-colour-modern": "initial",
			"--pc-css-current-colour-fallback": " "
		}
	},
	{
		selector: ":root",
		supports: "(color: light-dark(white, black))",
		declarations: {
			"--pc-css-current-colour-modern": " ",
			"--pc-css-current-colour-fallback": "initial"
		}
	},
	{
		selector: ":root",
		declarations: {
			"--pc-css-relative-colour-modern": " ",
			"--pc-css-relative-colour-fallback": "initial"
		}
	},
	{
		selector: ":root",
		supports: "(color: oklch(from red l c h / 1)) and (color: light-dark(white, black))",
		declarations: {
			"--pc-css-relative-colour-modern": "initial",
			"--pc-css-relative-colour-fallback": " "
		}
	},
	{
		selector: ":root",
		declarations: {
			"--pc-css-colour-ramp-modern": " ",
			"--pc-css-colour-ramp-fallback": "initial"
		}
	},
	{
		selector: ":root",
		supports: `${sr} and (color: light-dark(white, black))`,
		declarations: {
			"--pc-css-colour-ramp-modern": "initial",
			"--pc-css-colour-ramp-fallback": " "
		}
	},
	{
		selector: ":where(:root)",
		declarations: ly
	},
	{
		selector: ":where(:root)",
		declarations: { "--pc-color-border": y.divider }
	},
	{
		selector: ":where(.pc-cashier__root, .pc-ui__cashier-theme-preview)",
		declarations: {
			...my,
			...fy,
			"--pc-color-accent": `var(--pc-palette-inset-background, ${cy})`,
			"--pc-color-accent-foreground": "var(--pc-resolved-theme-supporting-foreground)"
		}
	},
	{
		selector: `:where(${lv}, .pc-cashier__theme-host:not(:is(${lv}) *))`,
		declarations: {
			...cv,
			...uv
		}
	},
	{
		selector: ":where(.pc-cashier__root)",
		declarations: {
			...uy,
			"--pc-color-destructive": y.destructive,
			"--pc-color-destructive-foreground": "#ffffff"
		}
	},
	{
		selector: py,
		declarations: {
			"--pc-radius-sm": $(.6),
			"--pc-radius-md": $(.8),
			"--pc-radius-lg": "var(--pc-radius, calc(0.625rem * var(--pc-radius-factor)))",
			"--pc-radius-xl": $(1.4),
			"--pc-radius-2xl": $(1.8),
			"--pc-radius-3xl": $(2.2),
			"--pc-radius-full": "9999px",
			"--pc-radius-button": $(2.6),
			"--pc-radius-input": $(2.2),
			"--pc-radius-dropdown": $(2.2),
			"--pc-radius-card": $(2.6),
			"--pc-radius-panel": $(2.6),
			"--pc-radius-drawer": $(2.6),
			"--pc-radius-modal": $(2.6),
			"--pc-radius-input-multiline": $(1.8)
		}
	},
	...lf,
	gg,
	...fm,
	...d1,
	...iv,
	...ff,
	sh,
	lh,
	uh,
	fh,
	{
		selector: "[data-theme='brandless-card']",
		declarations: {
			"--pc-resolved-theme-surface": "var(--pc-resolved-theme-supporting-background)",
			"--pc-resolved-theme-foreground": "var(--pc-resolved-theme-supporting-foreground)"
		}
	},
	...Object.entries(hy).map(([e, t]) => ({
		selector: `[data-theme='${e}']`,
		declarations: {
			"--pc-resolved-card-network-colour": t,
			"--pc-resolved-theme-surface": "color-mix(in srgb, var(--pc-resolved-theme-action-background) 75%, var(--pc-resolved-card-network-colour))",
			"--pc-resolved-theme-foreground": "var(--pc-resolved-theme-action-foreground)"
		}
	})),
	{
		selector: ":is([data-theme=\"primary\"], [data-theme=\"secondary\"]):is([data-pc-appearance=\"ghost\"], [data-pc-appearance=\"outline\"], [data-pc-appearance=\"muted\"])",
		declarations: { "--pc-resolved-theme-foreground": "var(--pc-resolved-context-tinted-foreground)" }
	},
	{
		selector: ":where(:root)",
		declarations: {
			"--pc-size-input-focus-ring": "3px",
			"--pc-size-input-height": "2.25rem",
			"--pc-space-input-label-gap": "0.75rem"
		}
	},
	{
		selector: ":where(:root, [data-theme]:not([data-theme='default']), .pc-theme-dark)",
		declarations: {
			"--pc-color-surface-strongest": "var(--pc-palette-strong-surface, color-mix(in srgb, var(--pc-resolved-theme-surface) 90%, var(--pc-resolved-theme-foreground)))",
			"--pc-resolved-theme-muted-background": "var(--pc-color-muted, var(--pc-palette-inset-background, var(--pc-resolved-theme-supporting-background)))",
			"--pc-color-surface-weakest": "var(--pc-resolved-theme-supporting-background)",
			"--pc-color-backdrop": "var(--pc-palette-overlay-backdrop, rgb(0 0 0 / 30%))",
			"--pc-color-dropdown-background": `var(--pc-color-popover, ${av(y.canvas)})`,
			"--pc-color-dropdown-foreground": `var(--pc-color-popover-foreground, ${y.text})`,
			"--pc-color-dropdown-muted-foreground": "var(--pc-color-muted-foreground, var(--pc-resolved-theme-muted-foreground))",
			"--pc-color-foreground-muted": "var(--pc-resolved-theme-muted-foreground)",
			"--pc-palette-input-background": "transparent",
			"--pc-color-input-background-hover": "var(--pc-color-input-background, var(--pc-palette-input-background))",
			"--pc-color-input-background-active": "var(--pc-color-input-background-hover)",
			"--pc-color-input-placeholder": go,
			"--pc-color-input-label-foreground": "currentColor",
			"--pc-color-input-helper-foreground": "var(--pc-resolved-theme-muted-foreground)",
			"--pc-color-input-error-foreground": "var(--pc-color-input-danger-error-foreground, var(--pc-color-destructive-ink))",
			"--pc-color-input-invalid-placeholder": "var(--pc-color-input-placeholder)",
			"--pc-color-input-border": `var(--_pc-explicit-input-border, var(--pc-color-input, var(--pc-palette-field-border, ${y.controlBorder})))`,
			"--pc-color-input-editor-border": "var(--pc-color-border-weakest)",
			"--pc-color-input-border-hover": "var(--_pc-explicit-input-border-hover, var(--pc-color-input-border))",
			"--pc-color-input-checkbox-background": "var(--pc-palette-input-background)",
			"--pc-color-input-checkbox-background-checked": "var(--pc-color-primary, var(--pc-resolved-theme-action-background))",
			"--pc-color-input-checkbox-border": `var(--pc-color-input, var(--pc-palette-choice-border, ${y.controlBorder}))`,
			"--pc-color-input-checkbox-border-hover": "var(--pc-color-input-checkbox-border)",
			"--pc-color-input-checkbox-border-disabled": "var(--pc-color-input-checkbox-border)",
			"--pc-color-input-checkbox-icon": "var(--pc-color-primary-foreground, var(--pc-resolved-theme-action-foreground))",
			"--pc-palette-input-focus-border": sy,
			"--pc-color-input-focus-ring": dy,
			"--pc-color-input-invalid-focus-ring": "var(--pc-color-input-danger-focus-ring, light-dark(color-mix(in srgb, var(--pc-color-input-error-foreground) 20%, transparent), color-mix(in srgb, var(--pc-color-input-error-foreground) 40%, transparent)))",
			"--pc-opacity-input-focus-ring": "30%",
			"--pc-opacity-input-invalid-background": "0%",
			"--pc-color-input-readonly-background": "var(--pc-color-input-background, var(--pc-palette-input-background))",
			"--pc-color-input-readonly-foreground": "var(--pc-color-input-foreground, var(--pc-color-input-text, currentColor))",
			"--pc-color-input-readonly-focus-ring": "var(--pc-color-input-focus-ring)",
			"--pc-palette-input-invalid-border": "var(--pc-color-input-danger-border, var(--pc-color-input-error-foreground))",
			"--pc-color-input-invalid-background": "color-mix(in srgb, var(--pc-color-destructive-surface) var(--pc-opacity-input-invalid-background), var(--pc-color-input-background, var(--pc-palette-input-background, var(--pc-resolved-theme-surface))))",
			"--pc-color-input-invalid-background-hover": "var(--pc-color-input-invalid-background)",
			"--pc-color-input-icon": "var(--pc-color-input-helper-foreground)",
			"--pc-color-input-autofill-background": "color-mix(in srgb, Canvas 86%, #9ec5ff 14%)",
			"--pc-color-input-autofill-foreground": "var(--pc-color-input-foreground, var(--pc-color-input-text, currentColor))",
			"--pc-color-input-autofill-border": "var(--pc-color-input-border)",
			"--pc-size-checkbox": "1rem",
			"--pc-size-input-height-compact": "2rem",
			"--pc-space-input-padding-x": "0.75rem",
			"--pc-space-input-padding-y": "0.25rem",
			"--pc-space-input-gap": "0.625rem",
			"--pc-font-line-height-input": "1.25rem"
		}
	},
	{
		selector: ry,
		declarations: oy
	},
	{
		selector: ":where(.pc-ui__field)",
		declarations: { [iy]: ay("success") }
	},
	{
		selector: ":where([data-pc-colour-mode=\"light\"])",
		declarations: {
			"color-scheme": "light",
			"--pc-palette-item-hover-weight": "2%"
		}
	},
	{
		selector: ":where([data-pc-colour-mode=\"dark\"], .pc-theme-dark)",
		declarations: {
			"color-scheme": "dark",
			"--pc-palette-item-hover-weight": "8%"
		}
	},
	{
		selector: ":where(.pc-cashier__root, .pc-ui__cashier-theme-preview)[data-pc-colour-mode=\"light\"]",
		declarations: { "--pc-palette-item-hover-weight": "6%" }
	},
	{
		selector: ":where(.pc-cashier__root, .pc-ui__cashier-theme-preview) :where([data-theme=\"neutral\"][data-pc-appearance=\"solid\"])",
		declarations: { "--pc-internal-neutral-control-hover": "var(--pc-resolved-context-control-hover)" }
	},
	{
		selector: ":where(.pc-ui__cashier-suggested-payment [data-slot=\"interactive-prompt-card\"])",
		declarations: { "--pc-resolved-item-background-hover": `var(--pc-color-list-item-background-hover, ${cg("var(--pc-color-interactive-prompt-background, var(--pc-internal-prompt-panel-background, var(--pc-resolved-theme-surface)))", "var(--pc-color-interactive-prompt-foreground, var(--pc-resolved-theme-foreground))")})` }
	}
].map((e) => ({
	...e,
	declarations: ai(e.declarations)
})), _y = (e) => [
	":root",
	":where(:root)",
	":where(:root, [data-theme]:not([data-theme='default']), .pc-theme-dark)",
	py,
	ry
].includes(e), e2 = Object.fromEntries(gy.filter((e) => _y(e.selector) && !e.supports).flatMap((e) => Object.entries(e.declarations)).concat(Object.entries(nd))), t2 = {
	...e2,
	...hu,
	...cv,
	...uv,
	...uy,
	...fy,
	...my
}, n2 = Object.fromEntries(Object.entries(fn).flatMap(([e, t]) => [[`--pc-color-${e}-accent`, t.light], [`--pc-color-${e}-accent-foreground`, t.lightText]])), r2 = "color-mix(in srgb, CanvasText 78%, var(--pc-color-destructive, #e7000b))", i2 = {
	"--pc-internal-status-rest": "initial",
	"--pc-internal-status-hover": "initial",
	"--pc-internal-status-selected": "initial",
	"--pc-palette-depth-1": "initial",
	"--pc-palette-depth-4": "initial",
	"--pc-color-input-invalid-focus-ring": "var(--pc-color-input-danger-focus-ring, color-mix(in srgb, var(--pc-color-input-error-foreground) 30%, transparent))",
	"--pc-palette-canvas-background": "Canvas",
	"--pc-resolved-theme-background": "Canvas",
	"--pc-resolved-theme-surface": "color-mix(in srgb, var(--pc-color-base, Canvas) 4%, Canvas)",
	"--pc-resolved-theme-foreground": "color-mix(in srgb, var(--pc-color-base, CanvasText) 4%, CanvasText)",
	"--pc-color-dropdown-background": "Canvas",
	"--pc-color-dropdown-foreground": "CanvasText",
	"--pc-color-dropdown-muted-foreground": "color-mix(in srgb, CanvasText 70%, Canvas)",
	"--pc-color-dropdown-border": "color-mix(in srgb, CanvasText 15%, Canvas)",
	"--pc-color-brand": "LinkText",
	"--pc-color-brand-foreground": "Canvas",
	"--pc-resolved-theme-action-background": "CanvasText",
	"--pc-resolved-theme-action-foreground": "Canvas",
	"--pc-resolved-control-hover-surface": "var(--pc-internal-control-state-hover)",
	"--pc-resolved-control-pressed-surface": "var(--pc-internal-control-state-pressed)",
	"--pc-color-selection": "color-mix(in srgb, var(--pc-color-brand) 13%, Canvas)",
	...Object.fromEntries(mn.map((e, t) => [`--pc-resolved-theme-chart-${String(t + 1)}`, hn(e)])),
	"--pc-color-input-focus-border": "var(--pc-color-ring, var(--pc-palette-focus-ring, LinkText))",
	"--pc-color-input-border": "var(--_pc-explicit-input-border, var(--pc-color-input, var(--pc-palette-field-border, color-mix(in srgb, CanvasText 55%, Canvas))))",
	"--pc-color-input-checkbox-border": "var(--pc-color-input, var(--pc-palette-choice-border, color-mix(in srgb, CanvasText 55%, Canvas)))",
	"--pc-resolved-theme-supporting-background": "color-mix(in srgb, var(--pc-color-base, ButtonFace) 4%, ButtonFace)",
	...n2,
	"--pc-internal-cashier-success-accent-fallback": fn.success.light,
	"--pc-internal-cashier-success-accent-foreground-fallback": fn.success.lightText,
	"--pc-internal-cashier-field-error-fallback": `var(--pc-color-input-danger-error-foreground, var(--pc-color-destructive-ink, ${r2}))`,
	"--pc-color-destructive": "#e7000b",
	"--pc-color-destructive-foreground": "#ffffff",
	"--pc-color-success": "color-mix(in srgb, Canvas 88%, var(--pc-color-success-accent))",
	"--pc-color-success-foreground": "color-mix(in oklab, var(--pc-color-success-accent) 65%, CanvasText)",
	"--pc-color-destructive-surface": "color-mix(in srgb, Canvas 88%, var(--pc-color-destructive, #e7000b))",
	"--pc-color-destructive-ink": r2,
	"--pc-color-warning": "color-mix(in srgb, Canvas 88%, var(--pc-color-warning-accent))",
	"--pc-color-warning-foreground": "color-mix(in oklab, var(--pc-color-warning-accent) 65%, CanvasText)",
	"--pc-color-info": "color-mix(in srgb, Canvas 88%, var(--pc-color-info-accent))",
	"--pc-color-info-foreground": "color-mix(in oklab, var(--pc-color-info-accent) 65%, CanvasText)",
	"--pc-color-unknown": "color-mix(in srgb, Canvas 88%, var(--pc-color-unknown-accent))",
	"--pc-color-unknown-foreground": "color-mix(in oklab, var(--pc-color-unknown-accent) 65%, CanvasText)",
	"--pc-resolved-theme-muted-background": "var(--pc-resolved-theme-supporting-background)",
	"--pc-resolved-theme-muted-foreground": "color-mix(in srgb, var(--pc-color-base, color-mix(in srgb, CanvasText 65%, Canvas)) 4%, color-mix(in srgb, CanvasText 65%, Canvas))",
	"--pc-color-border": "color-mix(in srgb, var(--pc-color-base, color-mix(in srgb, CanvasText 16%, transparent)) 4%, color-mix(in srgb, CanvasText 16%, transparent))",
	"--pc-color-foreground-inverted": "Canvas",
	"--pc-palette-input-focus-border": "var(--pc-color-ring, var(--pc-palette-focus-ring, LinkText))",
	"--pc-color-dropdown-item-background-hover": "color-mix(in srgb, CanvasText 4%, Canvas)",
	"--pc-palette-input-background": "color-mix(in srgb, currentColor 5%, transparent)",
	"--pc-palette-input-invalid-border": "var(--pc-color-input-danger-border, var(--pc-color-input-error-foreground))",
	"--pc-color-input-checkbox-background-checked": "CanvasText",
	"--pc-color-input-checkbox-icon": "Canvas",
	"--pc-color-toggle-background-checked": "CanvasText",
	"--pc-color-input-checkbox-background": "color-mix(in srgb, Canvas 90%, CanvasText 10%)"
};
function a2(e) {
	let t = /* @__PURE__ */ new Map();
	for (let [n, r] of Object.entries(e)) {
		let e = r.includes("light-dark(") && i2[n] ? `var(--pc-css-current-colour-fallback, ${r}) var(--pc-css-current-colour-modern, ${i2[n]})` : r;
		for (let [, i] of r.matchAll(/var\(\s*(--[\w-]+)/g)) {
			let r = t.get(i) ?? /* @__PURE__ */ new Map();
			r.set(n, e), t.set(i, r);
		}
	}
	return t;
}
var o2 = {
	cashier: a2(Object.fromEntries(Object.entries(t2).filter(([e]) => !Object.hasOwn(fy, e) && !Object.hasOwn(my, e)))),
	document: a2(e2)
};
function s2(e, t = "document", n = 1) {
	let r = pi(e, n);
	Object.hasOwn(r, "--pc-resolved-theme-surface") && !Object.hasOwn(r, "--pc-resolved-theme-background") && (r["--pc-resolved-theme-background"] = "var(--pc-resolved-theme-surface)", r["--pc-color-canvas"] = "var(--pc-resolved-theme-background)");
	let i = new Set(Object.keys(r));
	for (let e of i) for (let [n, a] of o2[t].get(e) ?? []) Object.hasOwn(r, n) || (r[n] = a, i.add(n));
	return r;
}
// ../ui-foundation/src/lib/types/uiTheme.ts
var c2 = {
	button: "pc-ui__button",
	card: "pc-ui__card",
	panel: "pc-ui__panel",
	toolbar: "pc-ui__toolbar",
	field: "pc-ui__field",
	progressBar: "pc-ui__progress-bar",
	modal: "pc-ui__modal",
	drawer: "pc-ui__drawer",
	icon: "pc-ui__icon",
	circularProgress: "pc-ui__circular-progress",
	interactivePrompt: "pc-ui__interactive-prompt",
	logoMark: "pc-ui__logo-mark",
	paymentTypeLogo: "pc-ui__payment-type-logo",
	bonusLogo: "pc-ui__bonus-logo",
	creditCardPanel: "pc-ui__credit-card-panel",
	choiceItem: "pc-ui__choice-item",
	selectableCard: "pc-ui__selectable-card",
	navigationItem: "pc-ui__navigation-item",
	dataGridRow: "pc-ui__data-grid-row"
}, l2 = [
	"default",
	"neutral",
	"secondary",
	"primary",
	"success",
	"danger",
	"warning",
	"info"
], u2 = /* @__PURE__ */ RegExp("^--pc-(?:color|space|size|radius|shadow|font|motion|opacity|z)-[a-z0-9]+(?:-[a-z0-9]+)*$", "u"), d2 = (e) => function(e) {
	return Object.hasOwn(pr, e);
}(e) || e === "--hf-font-family" || e === "--pc-contrast-factor" || u2.test(e), f2 = (e) => typeof e == "string" && e.trim().length > 0 || typeof e == "number", p2 = (e) => c2[e], m2 = (e) => {
	let t = {};
	if (e?.variables) for (let [n, r] of Object.entries(e.variables)) d2(n) && f2(r) && (t[n] = r);
	return t;
}, h2 = (e) => e && e !== "default" ? e : void 0;
export { m as A, o as B, rt as C, pe as D, h as E, f as F, ee as H, a as I, n as L, l as M, u as N, ce as O, s as P, i as R, it as S, g as T, t as U, r as V, ln as _, p2 as a, st as b, lg as c, si as d, ii as f, un as g, dr as h, h2 as i, te as j, se as k, oi as l, di as m, l2 as n, s2 as o, fi as p, m2 as r, t2 as s, c2 as t, ei as u, v, _ as w, at as x, ct as y, d as z };
