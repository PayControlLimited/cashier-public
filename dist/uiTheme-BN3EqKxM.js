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
	return a(e) ? "none" : (e = +o(e, t), e + (n ?? ""));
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
	return (n - e) / (t - e);
}
function l(e, t, n) {
	return !e || !t || e === t || e[0] === t[0] && e[1] === t[1] || isNaN(n) || n === null ? n : s(t[0], t[1], c(e[0], e[1], n));
}
function u(e, t, n) {
	return Math.max(Math.min(n, t), e);
}
function d(e, t) {
	return Math.sign(e) === Math.sign(t) ? e : -e;
}
function ee(e, t) {
	return d(Math.abs(e) ** t, e);
}
function te(e, t) {
	return t === 0 ? 0 : e / t;
}
function ne(e, t, n = 0, r = e.length) {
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
var re = class {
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
		return this.type === "<percentage>" && (n ??= this.percentageRange()), l(t, n, e);
	}
	serialize(e, t) {
		let n = this.type === "<percentage>" ? this.percentageRange(100) : this.computedRange, r = this.unit;
		return e = l(this.coordRange, n, e), i(e, {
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
}, p = Symbol("instance"), m = class e {
	type;
	name;
	spaceCoords;
	coords;
	id;
	alpha;
	constructor(e, t = e.space) {
		e[p] = this, this.type = "function", this.name = "color", Object.assign(this, e), this.space = t, this.type !== "custom" && (this.spaceCoords = Object.values(t.coords), this.coords ||= this.spaceCoords.map((e) => {
			let t = ["<number>", "<percentage>"];
			return e.type === "angle" && t.push("<angle>"), t;
		}), this.coords = this.coords.map((e, t) => {
			let n = this.spaceCoords[t];
			return typeof e == "string" && (e = e.trim().split(/\s*\|\s*/)), e.map((e) => re.get(e, n));
		}));
	}
	serializeCoords(e, t, n) {
		return n = e.map((e, t) => re.get(n?.[t] ?? this.coords[t][0], this.spaceCoords[t])), e.map((e, r) => n[r].serialize(e, t));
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
		return !t || f(t, this) ? t : t[p] ? t[p] : new e(t, ...n);
	}
}, h = new class {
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
}(), g = {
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
function _(e) {
	return Array.isArray(e) ? e : g[e];
}
function v(e, n, r, i = {}) {
	if (e = _(e), n = _(n), !e || !n) throw TypeError(`Missing white point to convert ${e ? "" : "from"}${!e && !n ? "/" : ""}${n ? "" : "to"}`);
	if (e === n) return r;
	let a = {
		W1: e,
		W2: n,
		XYZ: r,
		options: i
	};
	if (h.run("chromatic-adaptation-start", a), a.M || (a.W1 === g.D65 && a.W2 === g.D50 ? a.M = [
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
	] : a.W1 === g.D50 && a.W2 === g.D65 && (a.M = [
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
	])), h.run("chromatic-adaptation-end", a), a.M) return t(a.XYZ, a.M);
	throw TypeError("Only Bradford CAT with white points D50 and D65 supported for now.");
}
// ../../node_modules/colorjs.io/src/defaults.js
var ie = {
	gamut_mapping: "css",
	precision: 5,
	deltaE: "76",
	verbose: globalThis?.process?.env?.NODE_ENV?.toLowerCase() !== "test",
	warn: function(e) {
		this.verbose && globalThis?.console?.warn?.(e);
	}
};
// ../../node_modules/colorjs.io/src/parse.js
function ae(e, t) {
	let n = {
		str: String(e)?.trim(),
		options: t
	};
	if (h.run("parse-start", n), n.color) return n.color;
	n.parsed = ce(n.str);
	let r, i = n.options ? n.options.parseMeta ?? n.options.meta : null;
	if (n.parsed) {
		let t = n.parsed.name, a, o, s = n.parsed.args, c = s.map((e, t) => n.parsed.argMeta[t]?.type);
		if (t === "color") {
			let r = s.shift();
			c.shift();
			let i = r.startsWith("--") ? r.substring(2) : `--${r}`, l = [r, i];
			if (a = x.findFormat({
				name: t,
				id: l,
				type: "function"
			}), !a) {
				let t, a = r in x.registry ? r : i;
				if (a in x.registry) {
					let n = x.registry[a].formats?.color?.id;
					n && (t = `Did you mean ${e.replace("color(" + r, "color(" + n)}?`);
				}
				throw TypeError(`Cannot parse ${n.str}. ` + (t ?? "Missing a plugin?"));
			}
			o = a.space, a.id.startsWith("--") && !r.startsWith("--") && ie.warn(`${o.name} is a non-standard space and not currently supported in the CSS spec. Use prefixed color(${a.id}) instead of color(${r}).`), r.startsWith("--") && !a.id.startsWith("--") && ie.warn(`${o.name} is a standard space and supported in the CSS spec. Use color(${a.id}) instead of prefixed color(${r}).`);
		} else a = x.findFormat({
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
	} else spaceloop: for (let e of x.all) for (let t in e.formats) {
		let a = e.formats[t];
		if (a.type !== "custom" || a.test && !a.test(n.str)) continue;
		let o = e.getFormat(a), s = o.parse(n.str);
		if (s) {
			i && Object.assign(i, {
				format: o,
				formatId: t
			}), r = s;
			break spaceloop;
		}
	}
	if (!r) throw TypeError(`Could not parse ${e} as a color. Missing a plugin?`);
	return r.alpha = a(r.alpha) ? r.alpha : r.alpha === void 0 ? 1 : u(0, r.alpha, 1), r;
}
var oe = {
	"%": .01,
	deg: 1,
	grad: .9,
	rad: 180 / Math.PI,
	turn: 360
}, y = {
	function: /^([a-z]+)\(((?:calc\(NaN\)|.)+?)\)$/i,
	number: /^([-+]?(?:[0-9]*\.)?[0-9]+(e[-+]?[0-9]+)?)$/i,
	unitValue: RegExp(`(${Object.keys(oe).join("|")})$`),
	singleArgument: /\/?\s*(none|NaN|calc\(NaN\)|[-+\w.]+(?:%|deg|g?rad|turn)?)/g
};
function se(e) {
	let t = {}, n = e.match(y.unitValue)?.[0], r = t.raw = e;
	return n ? (t.type = n === "%" ? "<percentage>" : "<angle>", t.unit = n, t.unitless = Number(r.slice(0, -n.length)), r = t.unitless * oe[n]) : y.number.test(r) ? (r = Number(r), t.type = "<number>") : r === "none" ? r = null : r === "NaN" || r === "calc(NaN)" ? (r = NaN, t.type = "<number>") : t.type = "<ident>", {
		value: r,
		meta: t
	};
}
function ce(e) {
	if (!e) return;
	e = e.trim();
	let t = e.match(y.function);
	if (t) {
		let e = [], n = [], r = !1, i = t[1].toLowerCase(), a = t[2].replace(y.singleArgument, (t, a) => {
			let { value: o, meta: s } = se(a);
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
function b(e, t) {
	if (Array.isArray(e)) return e.map((e) => b(e, t));
	if (!e) throw TypeError("Empty color reference");
	n(e) && (e = ae(e, t));
	let r = e.space || e.spaceId;
	return typeof r == "string" && (e.space = x.get(r)), e.alpha === void 0 && (e.alpha = 1), e;
}
// ../../node_modules/colorjs.io/src/ColorSpace.js
var le = 75e-6, x = class e {
	constructor(t) {
		this.id = t.id, this.name = t.name, this.base = t.base ? e.get(t.base) : null, this.aliases = t.aliases, this.displaySpaces = t.displaySpaces?.map((t) => e.get(t)), this.bases = [];
		for (let e = this.base; e; e = e.base) this.bases.push(e);
		t.rgbGamut && (this.rgbGamut = t.rgbGamut), t.linearGamut && (this.linearGamut = t.linearGamut), this.base && (t.fromBase && (this.fromBase = t.fromBase), t.toBase && (this.toBase = t.toBase));
		let n = t.coords ?? this.base.coords;
		for (let e in n) "name" in n[e] || (n[e].name = e);
		this.coords = n;
		let r = t.white ?? this.base.white ?? "D65";
		this.white = _(r), this.formats = t.formats ?? {};
		for (let e in this.formats) {
			let t = this.formats[e];
			t.type ||= "function", t.name ||= e;
		}
		this.formats.color?.id || (this.formats.color = {
			...this.formats.color ?? {},
			id: t.cssId || this.id
		}), this.gamutSpace = t.gamutSpace ? t.gamutSpace === "self" ? this : e.get(t.gamutSpace) : this.isPolar ? this.base : this, this.gamutSpace.isUnbounded && (this.inGamut = (e, t) => !0), this.M = t.M ?? {}, this.referred = t.referred, Object.defineProperty(this, "path", {
			value: ue(this).reverse(),
			writable: !1,
			enumerable: !0,
			configurable: !0
		}), h.run("colorspace-init-end", this);
	}
	inGamut(e, { epsilon: t = le } = {}) {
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
		let t = m.get(e, this);
		return t !== e && e.name in this.formats && (this.formats[e.name] = t), t;
	}
	equals(e) {
		return e ? this === e || this.id === e || this.id === e.id : !1;
	}
	to(t, n) {
		if (arguments.length === 1) {
			let e = b(t);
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
			let e = b(t);
			[t, n] = [e.space, e.coords];
		}
		return t = e.get(t), t.to(this, n);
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
				let t = m.get(r, e);
				return t !== r && (e.formats[r.name] = t), t;
			}
		}
		return null;
	}
	static resolveCoord(t, n) {
		let i = r(t), a, o;
		if (i === "string" ? t.includes(".") ? [a, o] = t.split(".") : [a, o] = [, t] : Array.isArray(t) ? [a, o] = t : (a = t.space, o = t.coordId), a = e.get(a), a ||= n, !a) throw TypeError(`Cannot resolve coordinate reference ${t}: No color space specified and relative references are not allowed here`);
		if (i = r(o), i === "number" || i === "string" && o >= 0) {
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
function ue(e) {
	let t = [e];
	for (let n = e; n = n.base;) t.push(n);
	return t;
}
// ../../node_modules/colorjs.io/src/spaces/xyz-d65.js
var S = new x({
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
}), C = class extends x {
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
		}, e.base ||= S;
		let t = e.toXYZ_M ?? e.M?.toXYZ, n = e.fromXYZ_M ?? e.M?.fromXYZ;
		e.referred ??= "display", super(e), t && n && (this.M.toXYZ = t, this.M.fromXYZ = n);
	}
	toBase(e) {
		let n = t(e, this.M.toXYZ);
		return this.white !== this.base.white && (n = v(this.white, this.base.white, n)), n;
	}
	fromBase(e) {
		return e = v(this.base.white, this.white, e), t(e, this.M.fromXYZ);
	}
}, de = new x({
	id: "xyz-d50",
	name: "XYZ D50",
	white: "D50",
	base: S,
	fromBase: (e) => v(S.white, "D50", e),
	toBase: (e) => v("D50", S.white, e)
}), fe = 216 / 24389, pe = 24 / 116, me = 24389 / 27, he = g.D50, ge = new x({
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
	white: he,
	base: de,
	fromBase(e) {
		let t = e.map((e, t) => e / he[t]).map((e) => e > fe ? Math.cbrt(e) : (me * e + 16) / 116);
		return [
			116 * t[1] - 16,
			500 * (t[0] - t[1]),
			200 * (t[1] - t[2])
		];
	},
	toBase(e) {
		let [t, n, r] = e, i = [];
		return i[1] = (t + 16) / 116, i[0] = n / 500 + i[1], i[2] = i[1] - r / 200, [
			i[0] > pe ? i[0] ** 3 : (116 * i[0] - 16) / me,
			e[0] > 8 ? ((e[0] + 16) / 116) ** 3 : e[0] / me,
			i[2] > pe ? i[2] ** 3 : (116 * i[2] - 16) / me
		].map((e, t) => e * he[t]);
	},
	formats: { lab: { coords: [
		"<percentage> | <number>",
		"<number> | <percentage>",
		"<number> | <percentage>"
	] } }
});
// ../../node_modules/colorjs.io/src/angles.js
function _e(e) {
	return typeof e == "number" ? (e % 360 + 360) % 360 : e;
}
// ../../node_modules/colorjs.io/src/spaces/lch.js
var w = new x({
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
	base: ge,
	fromBase(e) {
		if (this.ε === void 0) {
			let e = Object.values(this.base.coords)[1].refRange, t = e[1] - e[0];
			this.ε = t / 1e5;
		}
		let [t, n, r] = e, i = Math.abs(n) < this.ε && Math.abs(r) < this.ε, a = i ? null : _e(Math.atan2(r, n) * 180 / Math.PI);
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
}), T = {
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
}, ve = new x({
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
	base: S,
	M: T,
	fromBase(e) {
		let n = t(e, T.XYZtoLMS);
		return n[0] = Math.cbrt(n[0]), n[1] = Math.cbrt(n[1]), n[2] = Math.cbrt(n[2]), t(n, T.LMStoLab, n);
	},
	toBase(e) {
		let n = t(e, T.LabtoLMS);
		return n[0] **= 3, n[1] **= 3, n[2] **= 3, t(n, T.LMStoXYZ, n);
	},
	formats: { oklab: { coords: [
		"<percentage> | <number>",
		"<number> | <percentage>",
		"<number> | <percentage>"
	] } }
}), ye = new x({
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
	base: ve,
	fromBase: w.fromBase,
	toBase: w.toBase,
	formats: { oklch: { coords: [
		"<percentage> | <number>",
		"<number> | <percentage>",
		"<number> | <angle>"
	] } }
}), be = new C({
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
}), xe = new C({
	id: "rec2020",
	name: "REC.2020",
	base: be,
	linearGamut: be,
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
}), Se = new C({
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
}), Ce = new C({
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
}), we = {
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
		153 / 255,
		50 / 255,
		204 / 255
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
		153 / 255
	],
	lightslategrey: [
		119 / 255,
		136 / 255,
		153 / 255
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
		102 / 255,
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
		204 / 255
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
		102 / 255,
		51 / 255,
		153 / 255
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
}, Te = [
	,
	,
	,
].fill("<percentage> | <number>[0, 255]"), Ee = [
	,
	,
	,
].fill("<number>[0, 255]"), E = new C({
	id: "srgb",
	name: "sRGB",
	base: Ce,
	linearGamut: Ce,
	fromBase: (e) => e.map((e) => {
		let t = e < 0 ? -1 : 1, n = e * t;
		return n > .0031308 ? t * (1.055 * n ** (1 / 2.4) - .055) : 12.92 * e;
	}),
	toBase: (e) => e.map((e) => {
		let t = e < 0 ? -1 : 1, n = e * t;
		return n <= .04045 ? e / 12.92 : t * ((n + .055) / 1.055) ** 2.4;
	}),
	formats: {
		rgb: { coords: Te },
		rgb_number: {
			name: "rgb",
			commas: !0,
			coords: Ee,
			alpha: !1
		},
		color: {},
		rgba: {
			coords: Te,
			commas: !0,
			alpha: !0
		},
		rgba_number: {
			name: "rgba",
			commas: !0,
			coords: Ee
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
				if (e === "transparent" ? (t.coords = we.black, t.alpha = 0) : t.coords = we[e], t.coords) return t;
			}
		}
	}
}), De = new C({
	id: "p3",
	cssId: "display-p3",
	name: "P3",
	base: Se,
	linearGamut: Se,
	fromBase: E.fromBase,
	toBase: E.toBase
}), Oe = new x({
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
	base: E,
	rgbGamut: E,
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
		t %= 360, t < 0 && (t += 360), n /= 100, r /= 100;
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
}), ke = new x({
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
	base: new x({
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
		base: E,
		rgbGamut: E,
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
			t %= 360, t < 0 && (t += 360), n /= 100, r /= 100;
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
	rgbGamut: E,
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
}), Ae = new C({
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
}), je = new C({
	id: "a98rgb",
	cssId: "a98-rgb",
	name: "Adobe® 98 RGB compatible",
	base: Ae,
	linearGamut: Ae,
	toBase: (e) => e.map((e) => Math.abs(e) ** (563 / 256) * Math.sign(e)),
	fromBase: (e) => e.map((e) => Math.abs(e) ** (256 / 563) * Math.sign(e))
}), Me = new C({
	id: "prophoto-linear",
	cssId: "--prophoto-rgb-linear",
	name: "Linear ProPhoto",
	white: "D50",
	base: de,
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
}), Ne = 1 / 512, Pe = 16 / 512, Fe = new C({
	id: "prophoto",
	cssId: "prophoto-rgb",
	name: "ProPhoto",
	base: Me,
	linearGamut: Me,
	toBase(e) {
		return e.map((e) => {
			let t = e < 0 ? -1 : 1, n = e * t;
			return n < Pe ? e / 16 : t * n ** 1.8;
		});
	},
	fromBase(e) {
		return e.map((e) => {
			let t = e < 0 ? -1 : 1, n = e * t;
			return n >= Ne ? t * n ** (1 / 1.8) : 16 * e;
		});
	}
});
// ../ui-foundation/src/lib/concreteColour.ts
for (let e of [
	E,
	Ce,
	Oe,
	ke,
	De,
	ge,
	w,
	ve,
	ye,
	je,
	Fe,
	xe,
	de,
	S
]) x.register(e);
var D = (e) => Math.min(1, Math.max(0, e));
function Ie(e) {
	if (!e.trim()) return null;
	try {
		let t = ae(e), [n, r, i] = E.from(t), a = t.alpha ?? 1;
		return n === null || r === null || i === null || ![
			n,
			r,
			i,
			a
		].every(Number.isFinite) ? null : {
			r: D(n),
			g: D(r),
			b: D(i),
			a: D(a)
		};
	} catch {
		return null;
	}
}
// ../ui-foundation/src/lib/observeThemeChanges.ts
var Le = (e, t) => {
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
}, O = {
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
	destructive: "light-dark(oklch(0.577 0.245 27.325), oklch(0.704 0.191 22.216))",
	secondaryChartLightness: [
		.556,
		.439,
		.371,
		.269
	]
}, k = "oklch(0.145 0 0)", Re = "#fff", A = {
	success: {
		light: "oklch(0.627 0.194 149.214)",
		dark: "oklch(0.792 0.209 151.711)",
		lightText: k,
		darkText: k
	},
	warning: {
		light: "oklch(0.769 0.188 70.08)",
		dark: "oklch(0.828 0.189 84.429)",
		lightText: k,
		darkText: k
	},
	info: {
		light: "oklch(0.546 0.245 262.881)",
		dark: "oklch(0.707 0.165 254.624)",
		lightText: Re,
		darkText: k
	},
	unknown: {
		light: "oklch(0.558 0.288 302.321)",
		dark: "oklch(0.714 0.203 305.504)",
		lightText: Re,
		darkText: k
	}
}, ze = "var(--pc-color-base, var(--pc-color-brand))", Be = `var(--pc-palette-focus-ring, ${j(`light-dark(oklch(from ${ze} clamp(0.36, l, 0.49) min(c, 0.2) h / 1), oklch(from ${ze} clamp(0.74, l, 0.93) min(c, 0.2) h / 1))`, "var(--pc-resolved-theme-foreground)")})`;
function j(e, t) {
	return `var(--pc-css-relative-colour-modern, ${e}) var(--pc-css-relative-colour-fallback, ${t})`;
}
O.surface, O.canvas, O.text, O.supportingText, O.neutral, O.divider, `${Be}`, O.brand, O.brandForeground, O.action, O.actionText;
// ../theme/src/colourContexts.ts
var Ve = {
	primary: ["var(--pc-color-primary, var(--pc-resolved-theme-action-background))", "var(--pc-color-primary-foreground, var(--pc-resolved-theme-action-foreground))"],
	secondary: ["var(--pc-color-secondary, var(--pc-resolved-theme-secondary-background, var(--pc-resolved-theme-supporting-background)))", "var(--pc-color-secondary-foreground, var(--pc-resolved-theme-secondary-foreground, var(--pc-resolved-theme-supporting-foreground)))"],
	neutral: ["var(--pc-internal-neutral-context-background, var(--pc-color-card, var(--pc-color-muted, var(--pc-resolved-theme-supporting-background))))", "var(--pc-color-card-foreground, var(--pc-resolved-theme-supporting-foreground))"],
	success: ["var(--pc-color-success)", "var(--pc-color-success-foreground)"],
	info: ["var(--pc-color-info)", "var(--pc-color-info-foreground)"],
	warning: ["var(--pc-color-warning)", "var(--pc-color-warning-foreground)"],
	danger: ["var(--pc-color-destructive-surface)", "var(--pc-color-destructive-ink)"],
	unknown: ["var(--pc-color-unknown)", "var(--pc-color-unknown-foreground)"]
}, M = "var(--pc-resolved-context-background)", N = "var(--pc-resolved-context-foreground)", P = "var(--pc-semantic-item-surface, var(--pc-color-background, var(--pc-resolved-theme-background)))", He = "var(--pc-color-foreground, var(--pc-resolved-theme-supporting-foreground))", F = (e, t, n) => `color-mix(in oklab, ${e}, ${t} ${String(n)}%)`, I = (e) => F(M, N, e), Ue = "var(--pc-resolved-context-tinted)", We = "var(--pc-resolved-context-tinted-foreground)", Ge = 28, Ke = 12, qe = 18, L = (e) => F(P, I(8), e), R = {
	background: "var(--pc-resolved-context-depth-2)",
	foreground: N,
	hover: "var(--pc-resolved-context-hover)",
	pressed: "var(--pc-resolved-context-pressed)",
	disabled: "var(--pc-resolved-context-depth-1)",
	focus: "var(--pc-resolved-context-focus)"
}, Je = {
	...R,
	background: L(10),
	foreground: We,
	hover: L(4),
	pressed: L(0),
	disabled: L(14)
}, Ye = (e) => Object.fromEntries(Object.entries(e).map(([e, t]) => [`--pc-resolved-context-supporting-control-${e}`, t])), z = {
	"--pc-resolved-context-depth-1": I(4),
	"--pc-resolved-context-depth-2": I(8),
	"--pc-resolved-context-depth-3": I(Ke),
	"--pc-resolved-context-depth-4": I(qe),
	"--pc-resolved-context-depth-5": I(24),
	"--pc-resolved-context-muted-surface": "var(--pc-resolved-context-depth-2)",
	"--pc-resolved-context-border": I(Ge),
	"--pc-resolved-context-surface-border": "var(--pc-resolved-context-border)",
	"--pc-resolved-context-hover-border": I(52),
	"--pc-resolved-context-tinted": L(18),
	"--pc-resolved-context-tinted-hover": L(28),
	"--pc-resolved-context-tinted-pressed": L(40),
	"--pc-resolved-context-hover": "var(--pc-resolved-context-depth-3)",
	"--pc-resolved-context-pressed": "var(--pc-resolved-context-depth-4)",
	"--pc-resolved-context-selected": "var(--pc-resolved-context-depth-5)",
	"--pc-resolved-context-disabled": F(P, M, 60),
	"--pc-resolved-context-focus": "var(--pc-color-ring, var(--pc-resolved-context-tinted-foreground))",
	...Ye(R)
}, Xe = Object.entries(Ve).flatMap(([e, [t, n]]) => {
	let r = [
		"primary",
		"secondary",
		"neutral"
	].includes(e), i = r ? F(He, e === "primary" ? M : N, 24) : n, a = e === "neutral" ? "initial" : z["--pc-resolved-context-surface-border"], o = e === "neutral" ? "var(--pc-color-muted, var(--pc-resolved-context-background))" : z["--pc-resolved-context-muted-surface"];
	return [
		{
			selector: [
				`[data-theme='${e}']`,
				`[data-theme='${e}-tinted']`,
				`[data-semantic-tone='${e}']`,
				`.pc-data-grid-row-highlighted.pc-row-highlight-${e}`,
				...e === "warning" ? [".pc-data-grid-row-highlighted:not([class*=\"pc-row-highlight-\"])"] : []
			].join(",\n  "),
			declarations: {
				"--pc-resolved-context-background": t,
				"--pc-resolved-context-foreground": n,
				"--pc-resolved-context-tinted-foreground": i,
				...z,
				"--pc-resolved-context-muted-surface": o,
				"--pc-resolved-context-surface-border": a
			}
		},
		{
			selector: `[data-theme='${e}']`,
			declarations: {
				...!r && { "--pc-resolved-context-foreground": `var(--pc-color-semantic-surface-foreground, ${n})` },
				"--pc-resolved-theme-surface": M,
				"--pc-resolved-theme-foreground": N
			}
		},
		{
			selector: `[data-theme='${e}-tinted']`,
			declarations: {
				"--pc-resolved-theme-surface": Ue,
				"--pc-resolved-theme-foreground": We,
				"--pc-resolved-context-border": F(Ue, We, Ge),
				"--pc-resolved-context-surface-border": z["--pc-resolved-context-surface-border"],
				...Ye(Je)
			}
		},
		{
			selector: [`[data-connected-list='branch'] > [data-semantic-tone='${e}'] + li`, `[data-connected-list='sequence'] > li:has(+ [data-semantic-tone='${e}'])`].join(",\n  "),
			declarations: { "--_pc-connected-list-adjacent-border": F(t, n, Ge) }
		}
	];
}), Ze = Object.fromEntries([
	"--pc-resolved-context-background",
	"--pc-resolved-context-foreground",
	"--pc-resolved-context-tinted-foreground",
	...Object.keys(z),
	...Object.keys(R).flatMap((e) => [`--pc-scoped-context-control-${e}`, `--pc-context-control-${e}`])
].map((e) => [e, "initial"])), Qe = [{
	selector: ":where([data-context-controls], [data-semantic-item])",
	declarations: Object.fromEntries(Object.keys(R).map((e) => [`--pc-scoped-context-control-${e}`, `var(--pc-resolved-context-supporting-control-${e})`]))
}, {
	selector: ":where([data-context-control]),\n  :where([data-semantic-item] [data-pc-appearance=\"ghost\"], [data-semantic-item] [data-pc-appearance=\"outline\"]):where([data-theme=\"neutral\"], :not([data-theme]))",
	declarations: Object.fromEntries(Object.keys(R).map((e) => [`--pc-context-control-${e}`, `var(--pc-scoped-context-control-${e})`]))
}], $e = "var(--pc-color-control-background, var(--pc-resolved-theme-surface))", et = "var(--pc-color-control-foreground, var(--pc-resolved-theme-foreground))", tt = {
	selector: ":where([data-pc-appearance])",
	declarations: {
		"--pc-resolved-context-control-hover": F($e, et, Ke),
		"--pc-resolved-context-control-pressed": F($e, et, qe),
		"--pc-resolved-context-control-disabled": F(P, $e, 60),
		"--pc-resolved-context-muted-control-disabled": F(P, "var(--pc-color-control-background-muted, var(--pc-color-surface-weakest))", 60)
	}
}, nt = "var(--pc-resolved-payment-form-surface, var(--pc-color-panel-background, var(--pc-color-card, var(--pc-resolved-theme-surface))))", B = "var(--pc-color-panel-foreground, var(--pc-color-card-foreground, var(--pc-resolved-theme-foreground)))", rt = {
	selector: ":where(.pc-cashier__theme-host, .pc-ui__cashier-theme-preview, .pc-ui__payment-form-surface, [data-slot=\"quick-payment-amount-surface\"])",
	declarations: {
		"--pc-resolved-payment-input-ink": B,
		"--pc-resolved-payment-control-fill": F(nt, B, 8),
		"--pc-resolved-payment-control-hover": F(nt, B, Ke),
		"--pc-resolved-payment-control-pressed": F(nt, B, qe)
	}
}, it = {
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
}, at = {
	"--pc-size-preference-label-width": "min(40%, 26rem)",
	"--pc-space-preference-row": "1rem",
	"--pc-space-preference-row-compact": "0.75rem",
	"--pc-space-preference-section": "1.5rem",
	"--pc-font-preference-label-size": "0.875rem",
	"--pc-font-preference-description-size": "0.8125rem",
	"--pc-font-preference-context-size": "0.75rem",
	"--pc-font-preference-section-size": "1rem"
}, ot = {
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
}).map(([e, { cashierStep: t }]) => [e, ot[t]]));
// ../theme/src/foregroundCompatibility.ts
var V = {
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
function st(e) {
	let t = { ...e };
	for (let [n, r] of Object.entries(V)) Object.hasOwn(e, r) && (t[n] = e[r]);
	return t;
}
// ../theme/src/semanticTokens.ts
var ct = {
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
}, H = {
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
}, lt = Object.keys(ct), ut = (e) => Object.hasOwn(ct, e);
function dt(e) {
	return Object.hasOwn(H, e);
}
function ft(e, t = (e) => `var(${e})`) {
	let n = { ...e };
	for (let [r, i] of Object.entries(ct)) {
		let a = e[r];
		if (Object.hasOwn(e, r) && a !== "initial") for (let o of i) {
			if (typeof a == "string" && a.includes(o) || (/^--pc-color-(?:card|modal|drawer|input|navigation)-/.test(o) || /^--pc-color-dropdown-/.test(o)) && Object.hasOwn(e, o)) continue;
			let i = U[o] ?? o;
			i !== r && (n[i] = t(r)), i !== o && (n[o] = `var(${i})`);
		}
	}
	if (Object.hasOwn(e, "--pc-color-input")) for (let [r, i] of [["--pc-color-input-background", 50], ["--pc-color-input-checkbox-background", 90]]) Object.hasOwn(e, r) || (n[r] = `color-mix(in srgb, ${t("--pc-color-input")} ${String(i)}%, transparent)`);
	return n;
}
var pt = {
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
}, mt = {
	"--pc-color-primary": "--pc-color-brand",
	"--pc-color-secondary": "--pc-color-primary"
}, ht = {
	"--pc-color-action": "--pc-color-primary",
	"--pc-color-action-foreground": "--pc-color-primary-foreground",
	"--pc-color-supporting": "--pc-color-secondary",
	"--pc-color-supporting-foreground": "--pc-color-secondary-foreground",
	...Object.fromEntries(Array.from({ length: 5 }, (e, t) => [`--pc-color-series-${String(t + 1)}`, `--pc-color-chart-${String(t + 1)}`]))
}, gt = Object.fromEntries(Object.entries(pt).filter(([, [e, t]]) => e === t).map(([e, [t]]) => [e, t])), _t = {
	...H,
	...ht,
	...V,
	...Object.fromEntries(Object.entries(pt).map(([e, [t]]) => [e, t]))
}, U = Object.fromEntries(Object.entries(pt).map(([e, [, t]]) => [e, t]));
function vt(e) {
	return {
		...e,
		...Object.fromEntries(Object.entries(U).filter(([, t]) => Object.hasOwn(e, t)).map(([e, t]) => [e, `var(${t})`]))
	};
}
var yt = (e) => ut(e) || Object.hasOwn(_t, e);
function bt(e) {
	return e.themeTokenVersion === 2 || [e["--pc-color-primary-foreground"], e["--pc-color-secondary-foreground"]].some((e) => typeof e == "number" || typeof e == "string" && e.trim() !== "") ? 2 : 1;
}
function xt(e, t = 2) {
	let n = {
		...t === 2 ? {} : mt,
		...V,
		...gt,
		"--pc-color-secondary-text": "--pc-color-primary-foreground",
		...ht,
		...H
	}, r = Object.fromEntries(Object.entries(e).filter(([e]) => !Object.hasOwn(n, e)));
	for (let [t, i] of Object.entries(n).reverse()) Object.hasOwn(e, t) && !Object.hasOwn(r, i) && (r[i] = e[t]);
	for (let [e, t] of Object.entries(r)) typeof t == "string" && (r[e] = t.replace(/var\(\s*(--[\w-]+)/g, (e, t) => Object.hasOwn(n, t) ? `var(${n[t]}` : e));
	return r;
}
function St(e, t = 1) {
	let n = xt(e, t), r = Object.hasOwn(n, "--pc-color-neutral") ? n["--pc-color-neutral"] : void 0, i = Object.hasOwn(n, "--pc-color-surface-weaker") ? n["--pc-color-surface-weaker"] : void 0, a = Object.hasOwn(n, "--pc-color-muted"), o = i ?? r;
	!a && o !== void 0 && (n["--pc-color-muted"] = o), !a && i !== void 0 && r !== void 0 && !Object.hasOwn(n, "--pc-color-card") && (n["--pc-color-card"] = "var(--pc-resolved-theme-supporting-background)"), !Object.hasOwn(n, "--pc-color-card-foreground") && Object.hasOwn(n, "--pc-color-neutral-text") && (n["--pc-color-card-foreground"] = "var(--pc-resolved-theme-supporting-foreground)");
	let s = ft(n);
	for (let [e, t] of Object.entries(U)) Object.hasOwn(s, e) && !Object.hasOwn(s, t) && (s[t] = s[e]);
	for (let [e, t] of Object.entries(gt)) Object.hasOwn(s, t) && (s[e] = `var(${t})`);
	for (let [e, t] of Object.entries(H)) Object.hasOwn(s, t) && (s[e] = `var(${t})`);
	return s;
}
var Ct = Object.fromEntries(lt.filter((e) => e !== "--pc-color-border" && e !== "--pc-radius" && e !== "--pc-color-brand" && e !== "--pc-color-brand-foreground").map((e) => [e, "initial"]));
({ ...Object.fromEntries([
	1,
	2,
	3,
	4,
	5
].map((e) => [`chart-${String(e)}`, `var(--pc-resolved-theme-chart-${String(e)})`])) });
// ../theme/src/paletteRules.ts
var wt = "var(--_pc-explicit-input-placeholder, color-mix(in oklab, var(--pc-palette-neutral-backing, var(--pc-resolved-theme-background)), var(--pc-resolved-theme-foreground) 62%))", Tt = {
	"--pc-palette-raised-surface": "var(--pc-palette-panel)",
	"--pc-color-card-foreground": "var(--pc-resolved-theme-foreground)",
	"--pc-color-popover": "light-dark(var(--pc-resolved-theme-background), var(--pc-palette-raised-surface))",
	"--pc-color-popover-foreground": "var(--pc-resolved-theme-foreground)",
	"--pc-color-secondary": "var(--pc-palette-neutral)",
	"--pc-color-secondary-foreground": "var(--pc-resolved-theme-foreground)",
	"--pc-color-accent-foreground": "var(--pc-resolved-theme-supporting-foreground)",
	"--pc-color-input-helper-foreground": "var(--pc-resolved-theme-muted-foreground)",
	"--pc-color-input-icon": "var(--pc-resolved-theme-muted-foreground)",
	"--pc-color-input-placeholder": wt,
	"--pc-color-sidebar": "var(--pc-palette-raised-surface)",
	"--pc-color-sidebar-foreground": "var(--pc-resolved-theme-foreground)",
	"--pc-color-sidebar-primary": "var(--pc-palette-navigation-selected-background)",
	"--pc-color-sidebar-primary-foreground": "var(--pc-palette-navigation-selected-text)",
	"--pc-color-sidebar-accent": "var(--pc-palette-navigation-hover-background)",
	"--pc-color-sidebar-accent-foreground": "var(--pc-resolved-theme-sidebar-foreground)",
	"--pc-color-sidebar-border": "var(--pc-color-border)",
	"--pc-color-sidebar-ring": "var(--pc-color-input-focus-border)",
	"--pc-palette-table-header": "var(--pc-palette-panel)"
}, Et = "var(--pc-palette-brand-accent)", Dt = "#021715", Ot = "#f5f6f5", kt = `var(--pc-color-base, ${`light-dark(${Dt}, ${Ot})`})`, At = (e, t, n) => `oklch(from ${e} ${t} ${n} h / 1)`, W = (e, t) => At(kt, e, t), jt = j(`light-dark(${W("min(l, 0.43)", "min(c, 0.08)")}, ${W("max(l, 0.80)", "min(c, 0.08)")})`, kt), Mt = `color(from ${Et} srgb-linear clamp(0, r, 1) clamp(0, g, 1) clamp(0, b, 1) / 1)`, Nt = "var(--pc-palette-action-fill-fallback, #404040)", G = "calc(0.2126 * r + 0.7152 * g + 0.0722 * b)", Pt = `clamp(0, calc((0.152 - ${G}) / max(0.001, 1 - ${G})), 1)`, Ft = `color(from ${Mt} srgb-linear ${[
	"r",
	"g",
	"b"
].map((e) => `calc(${e} + (1 - ${e}) * ${Pt})`).join(" ")} / 1)`, It = "var(--pc-color-navigation-active-background)", Lt = [
	"r",
	"g",
	"b"
].map((e) => `round(${e}, calc(1 / 255))`).join(" "), Rt = .025, zt = .05, Bt = .055, Vt = .42, Ht = (Math.sqrt(.05 * 1.05) - .05).toFixed(7), Ut = 7.1, Wt = (1 - .95 ** 3).toFixed(7), Gt = `calc(${G} * (1 - ${`(1 - max(0, sign(${String(Vt)} - ${G})))`} * ${Wt}))`, Kt = `color(from ${It} srgb ${Lt} / 1)`, qt = `max(max(0, sign(${Ht} - ${G})), (${Gt} + 0.05) / ${String(Ut)} - 0.05)`, Jt = `calc(max(0, sign(${String(Vt)} - ${G})) * ${qt})`, Yt = `color(from ${Kt} srgb-linear ${Jt} ${Jt} ${Jt} / 1)`, Xt = `color(from var(--pc-resolved-theme-action-background) srgb ${[
	"r",
	"g",
	"b"
].map((e) => `clamp(0, round(${e}, calc(1 / 255)), 1)`).join(" ")} / 1)`, Zt = `max(0, sign(${G} - ${Ht}))`, Qt = `calc(${Zt} * ${`max(0, (${G} + 0.05) / 7.1 - 0.05)`} + (1 - ${Zt}) * ${`clamp(0.956, (${G} + 0.05) * 7.1 - 0.05, 1)`})`;
`${Xt}${Qt}${Qt}${Qt}`;
function $t(e) {
	return [
		1,
		3,
		5
	].map((t) => {
		let n = Number.parseInt(e.slice(t, t + 2), 16) / 255;
		return n <= .04045 ? n / 12.92 : ((n + .055) / 1.055) ** 2.4;
	});
}
var en = $t(Dt), tn = $t(Ot), nn = ([e, t, n]) => .2126 * e + .7152 * t + .0722 * n, rn = 14, an = (nn(en) + .05) * rn - .05, on = (nn(tn) + .05) / rn - .05, sn = `max(0, sign(${G} - ${an.toFixed(7)}))`, cn = `max(0, sign(${on.toFixed(7)} - ${G}))`, ln = `color(from ${Xt} srgb-linear ${en.map((e, t) => `calc(${sn} * ${e.toFixed(8)} + ${cn} * ${tn[t].toFixed(8)} + (1 - ${sn} - ${cn}) * ${Qt})`).join(" ")} / 1)`, un = W("0.178", "min(c, 0.017)"), dn = W("0.95", "min(c, 0.056)"), fn = W("0.23", "min(c, 0.043)");
function pn(e) {
	let t = `oklch(from ${e} l c h / 1)`;
	return j(`light-dark(color-mix(in oklab, ${t}, ${dn} 22%), color-mix(in oklab, ${t}, ${fn} 25%))`, e);
}
function K(e, t, n = "var(--pc-palette-neutral-backing)") {
	let r = (e) => `color-mix(in oklab, ${n}, var(--pc-palette-neutral-ink) ${e})`;
	return j(`light-dark(${r(e)}, ${r(t)})`, r(e));
}
var q = (e) => `clamp(0%, calc(${String(e)}% * var(--pc-contrast-factor, 1)), 100%)`, mn = (e) => K(q(3.1), q(7.4), e), hn = "oklch(from var(--pc-color-background, oklch(from var(--pc-resolved-theme-background) l 0 none / 1)) l min(c, 0.035) h / 1)", gn = [
	[30, 28],
	[47, 42],
	[62, 56]
];
function _n(e, t = kt) {
	let [n, r] = gn[e], i = At(t, "0.885", "min(calc(c * 0.36), 0.05)"), a = At(t, "0.56", "min(calc(c * 0.45), 0.06)");
	return j(`light-dark(color-mix(in oklab, ${hn}, ${i} ${String(n)}%), color-mix(in oklab, ${hn}, ${a} ${String(r)}%))`, `color-mix(in oklab, var(--pc-palette-neutral), ${t} ${String(8 + e * 4)}%)`);
}
var vn = _n(0);
function yn(e) {
	let t = e / 4, n = (e, n) => {
		let r = `calc(${e} * ${String(1 - t)} + ${String(n)} * ${String(t)})`;
		return `oklch(from var(--pc-color-input-focus-border) ${r} calc(c * min(1, ${r} / max(l, 0.001))) h / 1)`;
	}, r = n("clamp(0.34, l, 0.39)", .19), i = n("clamp(0.94, l, 0.985)", .62), a = `color-mix(in oklab, CanvasText, Canvas ${String(18 + t * 38)}%)`;
	return j(`light-dark(${r}, ${i})`, a);
}
var bn = Object.fromEntries(Array.from({ length: 5 }, (e, t) => [`--pc-resolved-theme-chart-${String(t + 1)}`, yn(t)])), xn = {
	"--pc-palette-depth-1": "var(--pc-palette-panel)",
	"--pc-palette-depth-2": "var(--pc-resolved-theme-supporting-background)",
	"--pc-palette-depth-3": "var(--pc-color-accent)",
	"--pc-palette-depth-4": "var(--pc-palette-divider)",
	"--pc-palette-depth-5": "var(--pc-palette-choice-border)"
}, Sn = {
	"--pc-palette-brand-accent": `var(--pc-color-brand, ${O.brand})`,
	"--pc-palette-neutral-ink": "var(--pc-resolved-theme-foreground)",
	"--pc-palette-neutral-backing": pn("var(--pc-resolved-theme-background)"),
	"--pc-color-background": j(`light-dark(white, ${un})`, O.canvas),
	"--pc-color-foreground": jt,
	"--pc-color-primary": "var(--pc-resolved-theme-foreground)",
	"--pc-color-primary-foreground": j(ln, "Canvas"),
	"--pc-palette-navigation-selected-background": j(`var(--pc-palette-action-fill-fallback, light-dark(${Mt}, ${Ft}))`, Nt),
	"--pc-palette-navigation-selected-text": j(`var(--pc-palette-action-text-fallback, ${Yt})`, "white"),
	"--pc-palette-action-pale-text-limit": Ht,
	"--pc-palette-action-near-black-threshold": String(Bt),
	"--pc-palette-action-bright-fill-threshold": String(Vt),
	"--pc-palette-action-hover-strength": `${String(Rt * 100)}%`,
	"--pc-palette-action-press-strength": `${String(zt * 100)}%`,
	...bn,
	"--pc-color-muted-foreground": K("72%", "68%"),
	"--pc-palette-divider": K(q(11), q(17)),
	"--pc-color-border": "var(--pc-palette-divider)",
	"--pc-palette-field-border": "var(--pc-color-border)",
	"--pc-palette-field-background": "light-dark(transparent, color-mix(in srgb, var(--pc-resolved-theme-background), var(--pc-color-input-border) 30%))",
	"--pc-palette-outline-button-border": "light-dark(var(--pc-color-border), var(--pc-color-input-border))",
	"--pc-palette-choice-border": K("58%", "57%"),
	"--pc-color-foreground-inverted": "var(--pc-resolved-theme-action-foreground)",
	"--pc-color-dropdown-muted-foreground": "var(--pc-resolved-theme-muted-foreground)",
	"--pc-color-border-weakest": "var(--pc-color-border)",
	"--pc-palette-chart-grid-line": "var(--pc-palette-choice-border)",
	"--pc-palette-strong-surface": "var(--pc-palette-divider)",
	"--pc-palette-action-soft-background": "var(--pc-color-accent)",
	"--pc-palette-overlay-backdrop": "color-mix(in srgb, light-dark(var(--pc-resolved-theme-foreground), var(--pc-color-foreground-inverted)) 30%, transparent)",
	"--pc-color-ring": Be,
	"--pc-palette-focus-ring": j(`light-dark(${W("clamp(0.36, l, 0.585)", "min(c, 0.2)")}, ${W("clamp(0.74, l, 0.89)", "min(c, 0.11)")})`, "CanvasText"),
	"--pc-palette-inset-background": vn,
	"--pc-color-accent": "var(--pc-palette-inset-background)",
	"--pc-color-muted": "var(--pc-palette-inset-background)",
	"--pc-palette-navigation-hover-background": _n(0, Et),
	"--pc-palette-count-badge-background": "var(--pc-resolved-theme-action-background)",
	"--pc-palette-count-badge-text": "var(--pc-resolved-theme-action-foreground)",
	"--pc-color-selection": _n(1),
	"--pc-palette-control-selected-background": "var(--pc-color-selection)",
	"--pc-palette-strong-selection-background": _n(2),
	"--pc-color-dropdown-item-background-active": "var(--pc-palette-strong-selection-background)",
	"--pc-color-dropdown-item-background-selected": "var(--pc-color-selection)",
	"--pc-color-dropdown-item-background-selected-hover": "var(--pc-palette-strong-selection-background)",
	"--pc-color-dropdown-item-background-selected-active": "var(--pc-palette-strong-selection-background)",
	"--pc-palette-panel": mn(),
	"--pc-palette-neutral": K(q(6), q(10.5)),
	"--pc-resolved-theme-supporting-background": "var(--pc-palette-neutral)",
	"--pc-resolved-theme-supporting-foreground": "var(--pc-resolved-theme-foreground)",
	...xn,
	...Tt
}, Cn = ft(Sn, (e) => `var(${e}, ${Sn[e]})`), wn = /* @__PURE__ */ new Set([
	"--pc-color-accent",
	"--pc-color-accent-foreground",
	"--pc-color-popover",
	"--pc-color-popover-foreground",
	"--pc-color-border"
]), Tn = Object.fromEntries(Object.entries(Cn).filter(([e]) => !ut(e) || wn.has(e)).map(([e, t]) => [e, String(t)]));
Tn["--pc-resolved-theme-surface"] = "var(--pc-palette-raised-surface)";
var En = vt(Tn), Dn = {
	family: "font-family",
	size: "font-size",
	weight: "font-weight",
	"line-height": "line-height",
	"letter-spacing": "letter-spacing"
}, On = {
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
}, kn = Object.fromEntries(Object.entries({
	main: {
		"line-height": "1.17",
		"letter-spacing": "-0.02em"
	},
	pane: { "letter-spacing": "-0.016em" },
	dialog: { "line-height": "1.333333" },
	compact: { "line-height": "1.428571" }
}).flatMap(([e, t]) => Object.entries(t).map(([t, n]) => [`--pc-resolved-heading-${e}-${t}`, n]))), An = {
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
}, jn = Object.entries(On).flatMap(([e, t]) => Object.entries({
	family: "inherit",
	...t
}).map(([t, n]) => ({
	token: `--pc-font-heading-${e}-${t}`,
	placeholder: n
})));
jn.map(({ token: e, placeholder: t }) => ({
	token: e,
	placeholder: t,
	kind: "text"
}));
var Mn = Object.fromEntries([
	...jn.map(({ token: e }) => e),
	"--pc-resolved-heading-main-size",
	...Object.keys(kn),
	...Object.entries(An).flatMap(([e, t]) => t.map((t) => `--pc-font-${e}-${t}`))
].map((e) => [e, "initial"])), Nn = [
	{
		selector: ":where([data-pc-typography=\"workbench\"])",
		declarations: kn
	},
	...Object.entries(An).map(([e, t]) => ({
		selector: `:where([data-pc-heading-source="${e}"])`,
		declarations: Object.fromEntries(t.map((t) => [`--pc-resolved-heading-legacy-${t}`, `var(--pc-font-${e}-${t})`]))
	})),
	...Object.entries(On).map(([e, t]) => ({
		selector: `[data-pc-heading="${e}"]`,
		declarations: Object.fromEntries([...Object.entries(Dn).map(([n, r]) => {
			let i = n === "family" ? "inherit" : t[n], a = `--pc-resolved-heading-${e}-${n}`, o = e === "main" && n === "size" || Object.hasOwn(kn, a) ? `var(${a}, ${i})` : i;
			return [r, `var(--pc-font-heading-${e}-${n}, ${e === "main" || e === "section" || e === "description" ? `var(--pc-resolved-heading-legacy-${n}, ${o})` : o})`];
		}), ["color", e === "description" ? "var(--pc-color-foreground-muted)" : "inherit"]])
	}))
], Pn = {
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
}, Fn = {
	"list-item": "--pc-radius-list-item",
	"accordion-header": "--pc-radius-accordion-header",
	"payment-type-picker": "--pc-radius-payment-type-picker",
	"bonus-picker": "--pc-radius-bonus-picker"
}, In = (e, t) => e.reduceRight((e, t) => `var(${t},${e})`, t), Ln = (e, t) => `color-mix(in oklab, ${e}, ${t} clamp(0%, calc(var(--pc-palette-item-hover-weight, 2%) * var(--pc-contrast-factor, 1)), 100%))`;
function Rn({ scope: e = "list-item", selected: t = !1, disabled: n = !1, appearance: r = "solid", embedded: i = !1 } = {}) {
	let a = (t) => Pn[e][t], o = (e) => Pn["list-item"][e], s = (e, t) => In([...new Set(e)], t), c = s([
		a("text"),
		o("text"),
		"--pc-color-panel-foreground"
	], r === "solid" ? "var(--pc-color-card-foreground,var(--pc-resolved-theme-foreground))" : "var(--pc-resolved-theme-foreground)"), l = e === "bonus-picker" || e === "payment-type-picker", u = r === "solid" && !i && l, d = s([a("background-hover"), o("background-hover")], Ln("var(--pc-resolved-item-background)", "var(--pc-resolved-item-text)")), ee = s([a("text-hover"), o("text-hover")], "var(--pc-resolved-item-text)"), te = u ? "var(--pc-color-panel-border,var(--pc-color-input-border))" : r === "outline" || e === "list-item" && r === "solid" && !i ? "var(--pc-color-border)" : "transparent", ne = r === "outline" ? "var(--pc-color-outline-surface,transparent)" : "var(--pc-color-card,var(--pc-color-muted,var(--pc-resolved-theme-muted-background,var(--pc-resolved-theme-surface))))";
	e === "accordion-header" && (ne = "var(--pc-resolved-accordion-surface,var(--pc-resolved-theme-surface))");
	let f = s(l ? [a("background"), ...u ? ["--pc-resolved-accordion-item-background", "--pc-color-panel-background"] : []] : [
		a("background"),
		...e === "accordion-header" ? ["--pc-resolved-accordion-item-background"] : [],
		o("background"),
		"--pc-color-panel-background"
	], ne), re = s([
		a("title-text"),
		o("title-text"),
		a("text"),
		o("text")
	], "var(--pc-resolved-theme-foreground)"), p = s([a("description-text"), o("description-text")], r === "muted" ? "var(--pc-resolved-theme-foreground)" : "var(--pc-color-foreground-muted)"), m = f;
	t && (m = s([a("background-selected"), ...e === "list-item" ? [] : [a("background")]], f)), r === "muted" && (m = s([
		a("background-muted"),
		o("background-muted"),
		"--pc-color-panel-background-muted"
	], "var(--pc-color-muted,var(--pc-resolved-theme-muted-background,var(--pc-color-surface-weakest)))")), (i || r === "ghost") && (m = "transparent");
	let h = t ? s([a("text-selected")], re) : re, g = s([a("text-disabled"), o("text-disabled")], "color-mix(in oklab, var(--pc-resolved-item-text)," + (i || r === "ghost" || r === "outline" ? " var(--pc-resolved-theme-surface) 48%)" : " var(--pc-resolved-item-background) 48%)"));
	n && (h = g);
	let _ = t ? s([a("text-selected")], p) : p;
	return {
		"--pc-resolved-item-background": m,
		"--pc-resolved-item-background-hover": d,
		"--pc-resolved-item-background-active": s([a("background-active"), o("background-active")], d),
		"--pc-resolved-item-text": t ? s([a("text-selected")], c) : c,
		"--pc-resolved-item-text-hover": ee,
		"--pc-resolved-item-text-active": s([a("text-active"), o("text-active")], ee),
		"--pc-resolved-item-title": h,
		"--pc-resolved-item-description": n ? g : _,
		"--pc-resolved-item-border": s([a("border"), o("border")], te),
		"--pc-resolved-item-border-selected": s([a("border-selected"), o("border-selected")], u ? "var(--pc-color-input-focus-border,var(--pc-palette-input-focus-border))" : "var(--pc-resolved-theme-action-background)"),
		"--pc-resolved-item-divider": s([a("divider"), o("divider")], "var(--pc-color-border)"),
		"--pc-resolved-item-radius": s([Fn[e], "--pc-radius-list-item"], "var(--pc-radius-2xl)")
	};
}
// ../theme/src/tokenRules.ts
var J = (e) => `color-mix(in srgb, var(--pc-color-base, ${e}) 4%, ${e})`, Y = (e) => `clamp(0%, calc(${String(e)}% * var(--pc-contrast-factor)), 100%)`, X = (e, t) => `var(--pc-palette-depth-${String(e)}, color-mix(in srgb, var(--pc-resolved-theme-foreground) ${t}, var(--pc-palette-neutral-backing, transparent)))`, zn = "var(--pc-color-base, var(--pc-palette-chart-basis, var(--pc-resolved-theme-supporting-background)))", Bn = Object.fromEntries(O.secondaryChartLightness.map((e, t) => {
	let n = `oklch(${String(e)} 0 0)`, r = `oklch(from ${zn} ${String(e)} c h / 1)`, i = `color-mix(in oklab, var(--pc-color-base, var(--pc-palette-chart-basis, ${n})) 18%, ${n})`;
	return [`--pc-resolved-theme-chart-${String(t + 2)}`, j(r, i)];
})), Vn = "clamp(0.875rem, calc(1.208333rem - 0.694444cqw), 1rem)", Hn = Object.fromEntries(Object.entries(A).flatMap(([e, t]) => [[`--pc-color-${e}-accent`, `light-dark(${t.light}, ${t.dark})`], [`--pc-color-${e}-accent-foreground`, `light-dark(${t.lightText}, ${t.darkText})`]])), Z = (e) => `light-dark(color-mix(in srgb, ${e} var(--pc-palette-semantic-light-fill-weight), white), color-mix(in oklab, ${e} 30%, #171717))`, Q = (e) => `light-dark(color-mix(in oklab, ${e} 65%, black), color-mix(in oklab, ${e} 85%, white))`, Un = `var(--pc-color-destructive, ${O.destructive})`, Wn = `var(--pc-color-ring, ${Be})`, Gn = "var(--pc-resolved-theme-action-background)", Kn = {
	...it,
	...Object.fromEntries(Object.entries(at).filter(([e]) => !e.startsWith("--pc-space-"))),
	...ot,
	"--pc-font-size-adjust": "none",
	"--pc-font-code-size": "13px",
	"--pc-font-size-input": Vn,
	"--pc-font-line-height-input": "20px",
	"--hf-font-family": "inherit",
	"--pc-resolved-theme-chart-1": "var(--pc-color-primary, light-dark(var(--pc-palette-chart-light-ink, var(--pc-resolved-theme-action-background)), var(--pc-palette-chart-dark-ink, var(--pc-color-brand))))",
	...Bn,
	"--pc-color-chart-success": "var(--pc-color-success-accent)",
	"--pc-color-chart-danger": "var(--pc-color-destructive, #e7000b)",
	"--pc-color-chart-warning": "var(--pc-color-warning-accent)",
	"--pc-color-chart-info": "var(--pc-color-info-accent)",
	"--pc-color-chart-unknown": "var(--pc-color-unknown-accent)",
	"--pc-color-chart-neutral": "var(--pc-resolved-theme-supporting-foreground)",
	"--pc-resolved-theme-background": O.canvas,
	"--pc-resolved-theme-surface": J(O.surface),
	"--pc-resolved-theme-foreground": J(O.text),
	"--pc-color-brand": O.brand,
	"--pc-color-brand-foreground": O.brandForeground,
	"--pc-resolved-theme-action-background": O.action,
	"--pc-resolved-theme-action-foreground": O.actionText,
	"--pc-color-secondary-lighter": "var(--pc-palette-action-soft-background, color-mix(in srgb, var(--pc-resolved-theme-action-background) 90%, var(--pc-resolved-theme-surface)))",
	"--pc-color-secondary-lightest": "var(--pc-palette-action-soft-background, color-mix(in srgb, var(--pc-resolved-theme-action-background) 84%, var(--pc-resolved-theme-surface)))",
	"--pc-resolved-theme-supporting-background": J(O.neutral),
	"--pc-resolved-theme-supporting-foreground": "var(--pc-resolved-theme-foreground)",
	"--pc-palette-semantic-light-fill-weight": "14%",
	...Hn,
	"--pc-color-success": Z("var(--pc-color-success-accent)"),
	"--pc-color-success-foreground": Q("var(--pc-color-success-accent)"),
	"--pc-color-destructive-surface": Z(Un),
	"--pc-color-destructive-ink": Q(Un),
	"--pc-color-destructive": O.destructive,
	"--pc-color-destructive-foreground": "#ffffff",
	"--pc-color-warning": Z("var(--pc-color-warning-accent)"),
	"--pc-color-warning-foreground": Q("var(--pc-color-warning-accent)"),
	"--pc-color-info": Z("var(--pc-color-info-accent)"),
	"--pc-color-info-foreground": Q("var(--pc-color-info-accent)"),
	"--pc-color-unknown": Z("var(--pc-color-unknown-accent)"),
	"--pc-color-unknown-foreground": Q("var(--pc-color-unknown-accent)"),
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
	"--pc-color-border": O.divider,
	"--pc-color-border-weaker": "var(--pc-color-border)",
	"--pc-color-border-weakest": "color-mix(in srgb, var(--pc-color-border) 70%, transparent)",
	"--pc-color-dropdown-border": "var(--pc-color-border)",
	"--pc-resolved-theme-muted-foreground": J(O.supportingText),
	"--pc-color-foreground-inverted": "light-dark(#fafafa, #171717)",
	"--pc-text-inverted-95": "color-mix(in srgb, var(--pc-color-foreground-inverted) 95%, transparent)",
	"--pc-text-inverted-90": "color-mix(in srgb, var(--pc-color-foreground-inverted) 90%, transparent)",
	"--pc-text-inverted-80": "color-mix(in srgb, var(--pc-color-foreground-inverted) 80%, transparent)",
	"--pc-text-inverted-70": "var(--pc-color-foreground-muted)",
	"--pc-text-inverted-50": "color-mix(in srgb, var(--pc-color-foreground-inverted) 50%, transparent)",
	"--pc-radius-factor": "0",
	"--pc-color-transparent": "transparent",
	"--pc-color-accent": Gn,
	"--pc-color-selection": O.selection,
	"--pc-color-input-background": "var(--pc-palette-field-background, transparent)",
	"--pc-color-input-focus-border": Wn,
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
}, qn = { "--pc-radius-factor": "0.72" }, Jn = "color-mix(in srgb, var(--pc-color-input-focus-border,var(--pc-palette-input-focus-border)) var(--pc-opacity-input-focus-ring, 30%), transparent)", Yn = {
	"--pc-color-input-focus-border": Wn,
	"--pc-palette-input-focus-border": Wn,
	"--pc-color-input-focus-ring": Jn,
	"--pc-color-input-readonly-focus-ring": "var(--pc-color-input-focus-ring)"
}, Xn = ":where(:root, .pc-cashier__root, :is([data-theme]:not([data-theme='default']), .pc-theme-dark):not(.pc-cashier__root *))", Zn = "var(--pc-radius, calc(0.625rem * var(--pc-radius-factor)))", $ = (e) => `calc(var(--pc-radius-lg) * ${String(e)})`, Qn = {
	"--pc-internal-card-from-canvas": "color-mix(in oklab, var(--pc-color-background), var(--pc-resolved-theme-supporting-foreground) 6%)",
	"--pc-color-card": "var(--pc-color-muted, var(--pc-internal-card-from-canvas, var(--pc-resolved-theme-background)))",
	"--pc-color-card-foreground": "var(--pc-resolved-theme-foreground)",
	"--pc-internal-neutral-context-background": "var(--pc-color-muted, var(--pc-internal-card-from-canvas, var(--pc-resolved-theme-muted-background, var(--pc-palette-raised-surface, var(--pc-resolved-theme-surface)))))"
}, $n = {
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
}, er = [
	...Nn,
	{
		selector: ":where(.pc-cashier__root)",
		declarations: {
			...Ct,
			...Mn,
			...Ze,
			"--pc-internal-cashier-transparent-fallback": "transparent",
			"--pc-internal-cashier-success-accent-fallback": Hn["--pc-color-success-accent"],
			"--pc-internal-cashier-success-accent-foreground-fallback": Hn["--pc-color-success-accent-foreground"],
			"--pc-internal-cashier-field-error-fallback": `var(--pc-color-input-danger-error-foreground, var(--pc-color-destructive-ink, ${Q(Un)}))`,
			"--pc-internal-cashier-input-size-fallback": Vn
		}
	},
	{
		selector: ".pc-canvas",
		declarations: {
			"--pc-palette-canvas-background": O.canvas,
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
		selector: ":where(:root)",
		declarations: Kn
	},
	{
		selector: ":where(.pc-cashier__root, .pc-ui__cashier-theme-preview)",
		declarations: {
			...Qn,
			...Yn,
			"--pc-color-accent": `var(--pc-palette-inset-background, ${Gn})`,
			"--pc-color-accent-foreground": "var(--pc-resolved-theme-supporting-foreground)"
		}
	},
	{
		selector: ":where(.pc-cashier__root)",
		declarations: {
			...qn,
			"--pc-color-destructive": O.destructive,
			"--pc-color-destructive-foreground": "#ffffff"
		}
	},
	{
		selector: Xn,
		declarations: {
			"--pc-radius-sm": $(.6),
			"--pc-radius-md": $(.8),
			"--pc-radius-lg": Zn,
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
	...Xe,
	...Qe,
	tt,
	rt,
	{
		selector: "[data-theme='brandless-card']",
		declarations: {
			"--pc-resolved-theme-surface": "var(--pc-resolved-theme-supporting-background)",
			"--pc-resolved-theme-foreground": "var(--pc-resolved-theme-supporting-foreground)"
		}
	},
	...Object.entries($n).map(([e, t]) => ({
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
			"--pc-palette-depth-1-weight": Y(2),
			"--pc-color-depth-1": X(1, "var(--pc-palette-depth-1-weight)"),
			"--pc-color-depth-2": X(2, Y(8)),
			"--pc-color-depth-3": X(3, Y(12)),
			"--pc-color-depth-4": X(4, Y(18)),
			"--pc-color-depth-5": X(5, Y(50)),
			"--pc-color-dropdown-background": `var(--pc-color-popover, ${J(O.canvas)})`,
			"--pc-color-dropdown-foreground": `var(--pc-color-popover-foreground, ${O.text})`,
			"--pc-color-dropdown-muted-foreground": "var(--pc-color-muted-foreground, var(--pc-resolved-theme-muted-foreground))",
			"--pc-color-dropdown-item-background-hover": "var(--pc-color-accent, var(--pc-resolved-theme-supporting-background))",
			"--pc-color-dropdown-item-background-active": "var(--pc-color-dropdown-item-background-hover)",
			"--pc-color-dropdown-item-background-selected": "var(--pc-color-dropdown-item-background-active)",
			"--pc-color-dropdown-item-background-selected-hover": "var(--pc-color-dropdown-item-background-selected)",
			"--pc-color-dropdown-item-background-selected-active": "var(--pc-color-dropdown-item-background-active)",
			"--pc-color-dropdown-item-action-background-hover": "var(--pc-color-dropdown-item-background-hover)",
			"--pc-color-dropdown-item-action-background-active": "var(--pc-color-dropdown-item-background-active)",
			"--pc-color-foreground-muted": "var(--pc-resolved-theme-muted-foreground)",
			"--pc-palette-input-background": "transparent",
			"--pc-color-input-background-hover": "var(--pc-color-input-background, var(--pc-palette-input-background))",
			"--pc-color-input-background-active": "var(--pc-color-input-background-hover)",
			"--pc-color-input-placeholder": wt,
			"--pc-color-input-label-foreground": "currentColor",
			"--pc-color-input-helper-foreground": "var(--pc-resolved-theme-muted-foreground)",
			"--pc-color-input-error-foreground": "var(--pc-color-input-danger-error-foreground, var(--pc-color-destructive-ink))",
			"--pc-color-input-invalid-placeholder": "var(--pc-color-input-placeholder)",
			"--pc-color-input-border": `var(--_pc-explicit-input-border, var(--pc-color-input, var(--pc-palette-field-border, ${O.controlBorder})))`,
			"--pc-color-input-editor-border": "var(--pc-color-border-weakest)",
			"--pc-color-input-border-hover": "var(--_pc-explicit-input-border-hover, var(--pc-color-input-border))",
			"--pc-color-input-checkbox-background": "var(--pc-palette-input-background)",
			"--pc-color-input-checkbox-background-checked": "var(--pc-color-primary, var(--pc-resolved-theme-action-background))",
			"--pc-color-input-checkbox-border": `var(--pc-color-input, var(--pc-palette-choice-border, ${O.controlBorder}))`,
			"--pc-color-input-checkbox-border-hover": "var(--pc-color-input-checkbox-border)",
			"--pc-color-input-checkbox-border-disabled": "var(--pc-color-input-checkbox-border)",
			"--pc-color-input-checkbox-icon": "var(--pc-color-primary-foreground, var(--pc-resolved-theme-action-foreground))",
			"--pc-palette-input-focus-border": Wn,
			"--pc-color-input-focus-ring": Jn,
			"--pc-color-input-invalid-focus-ring": "var(--pc-color-input-danger-focus-ring, light-dark(color-mix(in srgb, var(--pc-color-input-error-foreground) 20%, transparent), color-mix(in srgb, var(--pc-color-input-error-foreground) 40%, transparent)))",
			"--pc-opacity-input-focus-ring": "30%",
			"--pc-opacity-input-invalid-background": "0%",
			"--pc-color-input-readonly-background": "var(--pc-color-input-background, var(--pc-palette-input-background))",
			"--pc-color-input-readonly-foreground": "var(--pc-color-input-foreground, var(--pc-color-input-text, currentColor))",
			"--pc-color-input-readonly-focus-ring": "var(--pc-color-input-focus-ring)",
			"--pc-palette-input-invalid-border": "var(--pc-color-input-danger-border, var(--pc-color-input-error-foreground))",
			"--pc-color-input-invalid-background": "color-mix(in srgb, var(--pc-color-destructive-surface) var(--pc-opacity-input-invalid-background), var(--pc-color-input-background, var(--pc-palette-input-background, var(--pc-resolved-theme-surface))))",
			"--pc-color-input-invalid-background-hover": "var(--pc-color-input-invalid-background)",
			"--pc-color-input-warning-border": "var(--pc-color-warning-foreground, var(--pc-resolved-theme-foreground))",
			"--pc-color-input-warning-background": "color-mix(in srgb, var(--pc-color-warning) 22%, var(--pc-resolved-theme-surface))",
			"--pc-color-input-success-border": "var(--pc-color-success-accent)",
			"--pc-color-input-success-background": "color-mix(in srgb, var(--pc-color-success) 22%, var(--pc-resolved-theme-surface))",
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
		declarations: { "--pc-resolved-item-background-hover": `var(--pc-color-list-item-background-hover, ${Ln("var(--pc-color-interactive-prompt-background, var(--pc-internal-prompt-panel-background, var(--pc-resolved-theme-surface)))", "var(--pc-color-interactive-prompt-foreground, var(--pc-resolved-theme-foreground))")})` }
	}
].map((e) => ({
	...e,
	declarations: vt(e.declarations)
})), tr = (e) => [
	":root",
	":where(:root)",
	":where(:root, [data-theme]:not([data-theme='default']), .pc-theme-dark)",
	Xn
].includes(e), nr = Object.fromEntries(er.filter((e) => tr(e.selector) && !e.supports).flatMap((e) => Object.entries(e.declarations)).concat(Object.entries(En))), rr = {
	...nr,
	...qn,
	...Yn,
	...Qn
}, ir = Object.fromEntries(Object.entries(A).flatMap(([e, t]) => [[`--pc-color-${e}-accent`, t.light], [`--pc-color-${e}-accent-foreground`, t.lightText]])), ar = "color-mix(in srgb, CanvasText 78%, var(--pc-color-destructive, #e7000b))", or = {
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
	"--pc-color-selection": "color-mix(in srgb, var(--pc-color-brand) 13%, Canvas)",
	"--pc-resolved-theme-chart-1": "var(--pc-color-primary, var(--pc-palette-chart-light-ink, var(--pc-resolved-theme-action-background)))",
	"--pc-color-input-focus-border": "var(--pc-color-ring, var(--pc-palette-focus-ring, LinkText))",
	"--pc-color-input-border": "var(--_pc-explicit-input-border, var(--pc-color-input, var(--pc-palette-field-border, color-mix(in srgb, CanvasText 55%, Canvas))))",
	"--pc-color-input-checkbox-border": "var(--pc-color-input, var(--pc-palette-choice-border, color-mix(in srgb, CanvasText 55%, Canvas)))",
	"--pc-resolved-theme-supporting-background": "color-mix(in srgb, var(--pc-color-base, ButtonFace) 4%, ButtonFace)",
	...ir,
	"--pc-internal-cashier-success-accent-fallback": A.success.light,
	"--pc-internal-cashier-success-accent-foreground-fallback": A.success.lightText,
	"--pc-internal-cashier-field-error-fallback": `var(--pc-color-input-danger-error-foreground, var(--pc-color-destructive-ink, ${ar}))`,
	"--pc-color-destructive": "#e7000b",
	"--pc-color-destructive-foreground": "#ffffff",
	"--pc-color-success": "color-mix(in srgb, Canvas 88%, var(--pc-color-success-accent))",
	"--pc-color-success-foreground": "color-mix(in oklab, var(--pc-color-success-accent) 65%, CanvasText)",
	"--pc-color-destructive-surface": "color-mix(in srgb, Canvas 88%, var(--pc-color-destructive, #e7000b))",
	"--pc-color-destructive-ink": ar,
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
}, sr = Object.fromEntries(Object.entries(rr).filter(([e]) => !Object.hasOwn(Yn, e) && !Object.hasOwn(Qn, e)));
function cr(e, t = "document", n = 1) {
	let r = St(e, n);
	e = r, Object.hasOwn(r, "--pc-resolved-theme-surface") && !Object.hasOwn(r, "--pc-resolved-theme-background") && (r["--pc-resolved-theme-background"] = "var(--pc-resolved-theme-surface)", r["--pc-color-canvas"] = "var(--pc-resolved-theme-background)");
	let i = t === "cashier" ? sr : nr, a = new Set(Object.keys(e)), o = !0;
	for (; o;) {
		o = !1;
		for (let [e, t] of Object.entries(i)) Object.hasOwn(r, e) || Array.from(t.matchAll(/var\(\s*(--[\w-]+)/g), (e) => e[1]).some((e) => a.has(e)) && (r[e] = t.includes("light-dark(") && or[e] ? `var(--pc-css-current-colour-fallback, ${t}) var(--pc-css-current-colour-modern, ${or[e]})` : t, a.add(e), o = !0);
	}
	return r;
}
// ../ui-foundation/src/lib/types/uiTheme.ts
var lr = {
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
}, ur = [
	"default",
	"neutral",
	"secondary",
	"primary",
	"success",
	"danger",
	"warning",
	"info"
], dr = /* @__PURE__ */ RegExp("^--pc-(?:color|space|size|radius|shadow|font|motion|opacity|z)-[a-z0-9]+(?:-[a-z0-9]+)*$", "u"), fr = (e) => dt(e) || e === "--hf-font-family" || e === "--pc-contrast-factor" || dr.test(e), pr = (e) => typeof e == "string" && e.trim().length > 0 || typeof e == "number", mr = (e) => lr[e], hr = (e) => {
	let t = {};
	if (e?.variables) for (let [n, r] of Object.entries(e.variables)) fr(n) && pr(r) && (t[n] = r);
	return t;
}, gr = (e) => e && e !== "default" ? e : void 0;
export { g as A, o as B, ge as C, b as D, x as E, f as F, te as H, a as I, n as L, u as M, d as N, ae as O, s as P, i as R, _e as S, S as T, t as U, r as V, Ie as _, mr as a, ve as b, Rn as c, bt as d, U as f, Le as g, st as h, gr as i, ne as j, ie as k, yt as l, V as m, ur as n, cr as o, xt as p, hr as r, nr as s, lr as t, mt as u, E as v, C as w, w as x, ye as y, ee as z };
