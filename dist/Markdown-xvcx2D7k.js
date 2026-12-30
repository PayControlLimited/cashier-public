/* CASHIER_CORE_CRYPTO_SELECT=0 */
import { n as e, r as t, t as n } from "./rolldown-runtime-BiPK9o59.js";
import { $r as r, Ai as i, Di as a, i as o, ki as s, n as c, r as l, t as u } from "./useCopyToClipboard-DPzertaA.js";
import { t as d } from "./AlertCircleIcon-csjkvMcz.js";
import * as f from "react";
import { Children as p, createElement as m, isValidElement as h } from "react";
import { Fragment as g, jsx as _, jsxs as v } from "react/jsx-runtime";
// ../../node_modules/bail/index.js
function y(e) {
	if (e) throw e;
}
// ../../node_modules/devlop/lib/default.js
var b = /* @__PURE__ */ t((/* @__PURE__ */ n(((e, t) => {
	var n = Object.prototype.hasOwnProperty, r = Object.prototype.toString, i = Object.defineProperty, a = Object.getOwnPropertyDescriptor, o = function(e) {
		return typeof Array.isArray == "function" ? Array.isArray(e) : r.call(e) === "[object Array]";
	}, s = function(e) {
		if (!e || r.call(e) !== "[object Object]") return !1;
		var t = n.call(e, "constructor"), i = e.constructor && e.constructor.prototype && n.call(e.constructor.prototype, "isPrototypeOf");
		if (e.constructor && !t && !i) return !1;
		for (var a in e);
		return a === void 0 || n.call(e, a);
	}, c = function(e, t) {
		i && t.name === "__proto__" ? i(e, t.name, {
			enumerable: !0,
			configurable: !0,
			value: t.newValue,
			writable: !0
		}) : e[t.name] = t.newValue;
	}, l = function(e, t) {
		if (t === "__proto__") {
			if (!n.call(e, t)) return;
			if (a) return a(e, t).value;
		}
		return e[t];
	};
	t.exports = function e() {
		var t, n, r, i, a, u, d = arguments[0], f = 1, p = arguments.length, m = !1;
		for (typeof d == "boolean" && (m = d, d = arguments[1] || {}, f = 2), (d == null || typeof d != "object" && typeof d != "function") && (d = {}); f < p; ++f) if ((t = arguments[f]) != null) for (n in t) r = l(d, n), i = l(t, n), d !== i && (m && i && (s(i) || (a = o(i))) ? (a ? (a = !1, u = r && o(r) ? r : []) : u = r && s(r) ? r : {}, c(d, {
			name: n,
			newValue: e(m, u, i)
		})) : i !== void 0 && c(d, {
			name: n,
			newValue: i
		}));
		return d;
	};
})))(), 1);
// ../../node_modules/is-plain-obj/index.js
function x(e) {
	if (typeof e != "object" || !e) return !1;
	let t = Object.getPrototypeOf(e);
	return (t === null || t === Object.prototype || Object.getPrototypeOf(t) === null) && !(Symbol.toStringTag in e) && !(Symbol.iterator in e);
}
// ../../node_modules/trough/lib/index.js
function S() {
	let e = [], t = {
		run: function(...t) {
			let n = -1, r = t.pop();
			if (typeof r != "function") throw TypeError("Expected function as last argument, not " + r);
			i(null, ...t);
			function i(a, ...o) {
				let s = e[++n], c = -1;
				if (a) r(a);
				else {
					for (; ++c < t.length;) (o[c] === null || o[c] === void 0) && (o[c] = t[c]);
					t = o, s ? ee(s, i)(...o) : r(null, ...o);
				}
			}
		},
		use: function(n) {
			if (typeof n != "function") throw TypeError("Expected `middelware` to be a function, not " + n);
			return e.push(n), t;
		}
	};
	return t;
}
function ee(e, t) {
	let n;
	return function(...t) {
		let a = e.length > t.length, o;
		a && t.push(r);
		try {
			o = e.apply(this, t);
		} catch (e) {
			let t = e;
			if (a && n) throw t;
			return r(t);
		}
		a || (o && o.then && typeof o.then == "function" ? o.then(i, r) : o instanceof Error ? r(o) : i(o));
	};
	function r(e, ...r) {
		n || (n = !0, t(e, ...r));
	}
	function i(e) {
		r(null, e);
	}
}
// ../../node_modules/unist-util-stringify-position/lib/index.js
function C(e) {
	return !e || typeof e != "object" ? "" : "position" in e || "type" in e ? T(e.position) : "start" in e || "end" in e ? T(e) : "line" in e || "column" in e ? w(e) : "";
}
function w(e) {
	return E(e && e.line) + ":" + E(e && e.column);
}
function T(e) {
	return w(e && e.start) + "-" + w(e && e.end);
}
function E(e) {
	return e && typeof e == "number" ? e : 1;
}
// ../../node_modules/vfile-message/lib/index.js
var D = class extends Error {
	constructor(e, t, n) {
		super(), typeof t == "string" && (n = t, t = void 0);
		let r = "", i = {}, a = !1;
		if (t && (i = "line" in t && "column" in t || "start" in t && "end" in t ? { place: t } : "type" in t ? {
			ancestors: [t],
			place: t.position
		} : { ...t }), typeof e == "string" ? r = e : !i.cause && e && (a = !0, r = e.message, i.cause = e), !i.ruleId && !i.source && typeof n == "string") {
			let e = n.indexOf(":");
			e === -1 ? i.ruleId = n : (i.source = n.slice(0, e), i.ruleId = n.slice(e + 1));
		}
		if (!i.place && i.ancestors && i.ancestors) {
			let e = i.ancestors[i.ancestors.length - 1];
			e && (i.place = e.position);
		}
		let o = i.place && "start" in i.place ? i.place.start : i.place;
		this.ancestors = i.ancestors || void 0, this.cause = i.cause || void 0, this.column = o ? o.column : void 0, this.fatal = void 0, this.file = "", this.message = r, this.line = o ? o.line : void 0, this.name = C(i.place) || "1:1", this.place = i.place || void 0, this.reason = this.message, this.ruleId = i.ruleId || void 0, this.source = i.source || void 0, this.stack = a && i.cause && typeof i.cause.stack == "string" ? i.cause.stack : "", this.actual = void 0, this.expected = void 0, this.note = void 0, this.url = void 0;
	}
};
D.prototype.file = "", D.prototype.name = "", D.prototype.reason = "", D.prototype.message = "", D.prototype.stack = "", D.prototype.column = void 0, D.prototype.line = void 0, D.prototype.ancestors = void 0, D.prototype.cause = void 0, D.prototype.fatal = void 0, D.prototype.place = void 0, D.prototype.ruleId = void 0, D.prototype.source = void 0;
// ../../node_modules/vfile/lib/minpath.browser.js
var O = {
	basename: function(e, t) {
		if (t !== void 0 && typeof t != "string") throw TypeError("\"ext\" argument must be a string");
		A(e);
		let n = 0, r = -1, i = e.length, a;
		if (t === void 0 || t.length === 0 || t.length > e.length) {
			for (; i--;) if (e.codePointAt(i) === 47) {
				if (a) {
					n = i + 1;
					break;
				}
			} else r < 0 && (a = !0, r = i + 1);
			return r < 0 ? "" : e.slice(n, r);
		}
		if (t === e) return "";
		let o = -1, s = t.length - 1;
		for (; i--;) if (e.codePointAt(i) === 47) {
			if (a) {
				n = i + 1;
				break;
			}
		} else o < 0 && (a = !0, o = i + 1), s > -1 && (e.codePointAt(i) === t.codePointAt(s--) ? s < 0 && (r = i) : (s = -1, r = o));
		return n === r ? r = o : r < 0 && (r = e.length), e.slice(n, r);
	},
	dirname: function(e) {
		if (A(e), e.length === 0) return ".";
		let t = -1, n = e.length, r;
		for (; --n;) if (e.codePointAt(n) === 47) {
			if (r) {
				t = n;
				break;
			}
		} else r ||= !0;
		return t < 0 ? e.codePointAt(0) === 47 ? "/" : "." : t === 1 && e.codePointAt(0) === 47 ? "//" : e.slice(0, t);
	},
	extname: function(e) {
		A(e);
		let t = e.length, n = -1, r = 0, i = -1, a = 0, o;
		for (; t--;) {
			let s = e.codePointAt(t);
			if (s === 47) {
				if (o) {
					r = t + 1;
					break;
				}
			} else n < 0 && (o = !0, n = t + 1), s === 46 ? i < 0 ? i = t : a !== 1 && (a = 1) : i > -1 && (a = -1);
		}
		return i < 0 || n < 0 || a === 0 || a === 1 && i === n - 1 && i === r + 1 ? "" : e.slice(i, n);
	},
	join: function(...e) {
		let t = -1, n;
		for (; ++t < e.length;) A(e[t]), e[t] && (n = n === void 0 ? e[t] : n + "/" + e[t]);
		return n === void 0 ? "." : te(n);
	},
	sep: "/"
};
function te(e) {
	A(e);
	let t = e.codePointAt(0) === 47, n = k(e, !t);
	return n.length === 0 && !t && (n = "."), n.length > 0 && e.codePointAt(e.length - 1) === 47 && (n += "/"), t ? "/" + n : n;
}
function k(e, t) {
	let n = "", r = 0, i = -1, a = 0, o = -1, s, c;
	for (; ++o <= e.length;) {
		if (o < e.length) s = e.codePointAt(o);
		else if (s === 47) break;
		else s = 47;
		if (s === 47) {
			if (i !== o - 1 && a !== 1) {
				if (i !== o - 1 && a === 2) {
					if (n.length < 2 || r !== 2 || n.codePointAt(n.length - 1) !== 46 || n.codePointAt(n.length - 2) !== 46) {
						if (n.length > 2) {
							if ((c = n.lastIndexOf("/")) !== n.length - 1) {
								c < 0 ? (n = "", r = 0) : (n = n.slice(0, c), r = n.length - 1 - n.lastIndexOf("/")), i = o, a = 0;
								continue;
							}
						} else if (n.length > 0) {
							n = "", r = 0, i = o, a = 0;
							continue;
						}
					}
					t && (n = n.length > 0 ? n + "/.." : "..", r = 2);
				} else n.length > 0 ? n += "/" + e.slice(i + 1, o) : n = e.slice(i + 1, o), r = o - i - 1;
			}
			i = o, a = 0;
		} else s === 46 && a > -1 ? a++ : a = -1;
	}
	return n;
}
function A(e) {
	if (typeof e != "string") throw TypeError("Path must be a string. Received " + JSON.stringify(e));
}
// ../../node_modules/vfile/lib/minproc.browser.js
var ne = { cwd: function() {
	return "/";
} };
// ../../node_modules/vfile/lib/minurl.shared.js
function j(e) {
	return !!(typeof e == "object" && e && "href" in e && e.href && "protocol" in e && e.protocol && e.auth === void 0);
}
// ../../node_modules/vfile/lib/minurl.browser.js
function re(e) {
	if (typeof e == "string") e = new URL(e);
	else if (!j(e)) {
		let t = /* @__PURE__ */ TypeError("The \"path\" argument must be of type string or an instance of URL. Received `" + e + "`");
		throw t.code = "ERR_INVALID_ARG_TYPE", t;
	}
	if (e.protocol !== "file:") {
		let e = /* @__PURE__ */ TypeError("The URL must be of scheme file");
		throw e.code = "ERR_INVALID_URL_SCHEME", e;
	}
	return ie(e);
}
function ie(e) {
	if (e.hostname !== "") {
		let e = /* @__PURE__ */ TypeError("File URL host must be \"localhost\" or empty on darwin");
		throw e.code = "ERR_INVALID_FILE_URL_HOST", e;
	}
	let t = e.pathname, n = -1;
	for (; ++n < t.length;) if (t.codePointAt(n) === 37 && t.codePointAt(n + 1) === 50) {
		let e = t.codePointAt(n + 2);
		if (e === 70 || e === 102) {
			let e = /* @__PURE__ */ TypeError("File URL path must not include encoded / characters");
			throw e.code = "ERR_INVALID_FILE_URL_PATH", e;
		}
	}
	return decodeURIComponent(t);
}
// ../../node_modules/vfile/lib/index.js
var ae = [
	"history",
	"path",
	"basename",
	"stem",
	"extname",
	"dirname"
], oe = class {
	constructor(e) {
		let t;
		t = e ? j(e) ? { path: e } : typeof e == "string" || ue(e) ? { value: e } : e : {}, this.cwd = "cwd" in t ? "" : ne.cwd(), this.data = {}, this.history = [], this.messages = [], this.value, this.map, this.result, this.stored;
		let n = -1, r;
		for (; ++n < ae.length;) {
			let e = ae[n];
			e in t && t[e] !== void 0 && t[e] !== null && (this[e] = e === "history" ? [...t[e]] : t[e]);
		}
		for (r in t) ae.includes(r) || (this[r] = t[r]);
	}
	get basename() {
		return typeof this.path == "string" ? O.basename(this.path) : void 0;
	}
	set basename(e) {
		ce(e, "basename"), se(e, "basename"), this.path = O.join(this.dirname || "", e);
	}
	get dirname() {
		return typeof this.path == "string" ? O.dirname(this.path) : void 0;
	}
	set dirname(e) {
		le(this.basename, "dirname"), this.path = O.join(e || "", this.basename);
	}
	get extname() {
		return typeof this.path == "string" ? O.extname(this.path) : void 0;
	}
	set extname(e) {
		if (se(e, "extname"), le(this.dirname, "extname"), e) {
			if (e.codePointAt(0) !== 46) throw Error("`extname` must start with `.`");
			if (e.includes(".", 1)) throw Error("`extname` cannot contain multiple dots");
		}
		this.path = O.join(this.dirname, this.stem + (e || ""));
	}
	get path() {
		return this.history[this.history.length - 1];
	}
	set path(e) {
		j(e) && (e = re(e)), ce(e, "path"), this.path !== e && this.history.push(e);
	}
	get stem() {
		return typeof this.path == "string" ? O.basename(this.path, this.extname) : void 0;
	}
	set stem(e) {
		ce(e, "stem"), se(e, "stem"), this.path = O.join(this.dirname || "", e + (this.extname || ""));
	}
	fail(e, t, n) {
		let r = this.message(e, t, n);
		throw r.fatal = !0, r;
	}
	info(e, t, n) {
		let r = this.message(e, t, n);
		return r.fatal = void 0, r;
	}
	message(e, t, n) {
		let r = new D(e, t, n);
		return this.path && (r.name = this.path + ":" + r.name, r.file = this.path), r.fatal = !1, this.messages.push(r), r;
	}
	toString(e) {
		return this.value === void 0 ? "" : typeof this.value == "string" ? this.value : new TextDecoder(e || void 0).decode(this.value);
	}
};
function se(e, t) {
	if (e && e.includes(O.sep)) throw Error("`" + t + "` cannot be a path: did not expect `" + O.sep + "`");
}
function ce(e, t) {
	if (!e) throw Error("`" + t + "` cannot be empty");
}
function le(e, t) {
	if (!e) throw Error("Setting `" + t + "` requires `path` to be set too");
}
function ue(e) {
	return !!(e && typeof e == "object" && "byteLength" in e && "byteOffset" in e);
}
// ../../node_modules/unified/lib/callable-instance.js
var de = (function(e) {
	let t = this.constructor.prototype, n = t[e], r = function() {
		return n.apply(r, arguments);
	};
	return Object.setPrototypeOf(r, t), r;
}), fe = {}.hasOwnProperty, pe = new class e extends de {
	constructor() {
		super("copy"), this.Compiler = void 0, this.Parser = void 0, this.attachers = [], this.compiler = void 0, this.freezeIndex = -1, this.frozen = void 0, this.namespace = {}, this.parser = void 0, this.transformers = S();
	}
	copy() {
		let t = new e(), n = -1;
		for (; ++n < this.attachers.length;) {
			let e = this.attachers[n];
			t.use(...e);
		}
		return t.data((0, b.default)(!0, {}, this.namespace)), t;
	}
	data(e, t) {
		return typeof e == "string" ? arguments.length === 2 ? (ge("data", this.frozen), this.namespace[e] = t, this) : fe.call(this.namespace, e) && this.namespace[e] || void 0 : e ? (ge("data", this.frozen), this.namespace = e, this) : this.namespace;
	}
	freeze() {
		if (this.frozen) return this;
		let e = this;
		for (; ++this.freezeIndex < this.attachers.length;) {
			let [t, ...n] = this.attachers[this.freezeIndex];
			if (n[0] === !1) continue;
			n[0] === !0 && (n[0] = void 0);
			let r = t.call(e, ...n);
			typeof r == "function" && this.transformers.use(r);
		}
		return this.frozen = !0, this.freezeIndex = 1e400, this;
	}
	parse(e) {
		this.freeze();
		let t = tt(e), n = this.parser || this.Parser;
		return me("parse", n), n(String(t), t);
	}
	process(e, t) {
		let n = this;
		return this.freeze(), me("process", this.parser || this.Parser), he("process", this.compiler || this.Compiler), t ? r(void 0, t) : new Promise(r);
		function r(r, i) {
			let a = tt(e), o = n.parse(a);
			n.run(o, a, function(e, t, r) {
				if (e || !t || !r) return s(e);
				let i = t, a = n.stringify(i, r);
				nt(a) ? r.value = a : r.result = a, s(e, r);
			});
			function s(e, n) {
				e || !n ? i(e) : r ? r(n) : t(void 0, n);
			}
		}
	}
	processSync(e) {
		let t = !1, n;
		return this.freeze(), me("processSync", this.parser || this.Parser), he("processSync", this.compiler || this.Compiler), this.process(e, function(e, r) {
			t = !0, y(e), n = r;
		}), et("processSync", "process", t), n;
	}
	run(e, t, n) {
		_e(e), this.freeze();
		let r = this.transformers;
		return !n && typeof t == "function" && (n = t, t = void 0), n ? i(void 0, n) : new Promise(i);
		function i(i, a) {
			let o = tt(t);
			r.run(e, o, function(t, r, o) {
				let s = r || e;
				t ? a(t) : i ? i(s) : n(void 0, s, o);
			});
		}
	}
	runSync(e, t) {
		let n = !1, r;
		return this.run(e, t, function(e, t) {
			y(e), r = t, n = !0;
		}), et("runSync", "run", n), r;
	}
	stringify(e, t) {
		this.freeze();
		let n = tt(t), r = this.compiler || this.Compiler;
		return he("stringify", r), _e(e), r(e, n);
	}
	use(e, ...t) {
		let n = this.attachers, r = this.namespace;
		if (ge("use", this.frozen), e != null) {
			if (typeof e == "function") s(e, t);
			else if (typeof e == "object") Array.isArray(e) ? o(e) : a(e);
			else throw TypeError("Expected usable value, not `" + e + "`");
		}
		return this;
		function i(e) {
			if (typeof e == "function") s(e, []);
			else if (typeof e == "object") {
				if (Array.isArray(e)) {
					let [t, ...n] = e;
					s(t, n);
				} else a(e);
			} else throw TypeError("Expected usable value, not `" + e + "`");
		}
		function a(e) {
			if (!("plugins" in e) && !("settings" in e)) throw Error("Expected usable value but received an empty preset, which is probably a mistake: presets typically come with `plugins` and sometimes with `settings`, but this has neither");
			o(e.plugins), e.settings && (r.settings = (0, b.default)(!0, r.settings, e.settings));
		}
		function o(e) {
			let t = -1;
			if (e != null) {
				if (Array.isArray(e)) for (; ++t < e.length;) i(e[t]);
				else throw TypeError("Expected a list of plugins, not `" + e + "`");
			}
		}
		function s(e, t) {
			let r = -1, i = -1;
			for (; ++r < n.length;) if (n[r][0] === e) {
				i = r;
				break;
			}
			if (i === -1) n.push([e, ...t]);
			else if (t.length > 0) {
				let [r, ...a] = t, o = n[i][1];
				x(o) && x(r) && (r = (0, b.default)(!0, o, r)), n[i] = [
					e,
					r,
					...a
				];
			}
		}
	}
}().freeze();
function me(e, t) {
	if (typeof t != "function") throw TypeError("Cannot `" + e + "` without `parser`");
}
function he(e, t) {
	if (typeof t != "function") throw TypeError("Cannot `" + e + "` without `compiler`");
}
function ge(e, t) {
	if (t) throw Error("Cannot call `" + e + "` on a frozen processor.\nCreate a new processor first, by calling it: use `processor()` instead of `processor`.");
}
function _e(e) {
	if (!x(e) || typeof e.type != "string") throw TypeError("Expected node, got `" + e + "`");
}
function et(e, t, n) {
	if (!n) throw Error("`" + e + "` finished async. Use `" + t + "` instead");
}
function tt(e) {
	return e && typeof e == "object" && "message" in e && "messages" in e ? e : new oe(e);
}
function nt(e) {
	return typeof e == "string" || !!(e && typeof e == "object" && "byteLength" in e && "byteOffset" in e);
}
// ../../node_modules/mdast-util-to-string/lib/index.js
var rt = {};
function it(e, t) {
	let n = t || rt;
	return at(e, typeof n.includeImageAlt != "boolean" || n.includeImageAlt, typeof n.includeHtml != "boolean" || n.includeHtml);
}
function at(e, t, n) {
	if (e && typeof e == "object") {
		if ("value" in e) return e.type === "html" && !n ? "" : e.value;
		if (t && "alt" in e && e.alt) return e.alt;
		if ("children" in e) return ot(e.children, t, n);
	}
	return Array.isArray(e) ? ot(e, t, n) : "";
}
function ot(e, t, n) {
	let r = [], i = -1;
	for (; ++i < e.length;) r[i] = at(e[i], t, n);
	return r.join("");
}
// ../../node_modules/decode-named-character-reference/index.dom.js
var st = document.createElement("i");
function ct(e) {
	let t = "&" + e + ";";
	st.innerHTML = t;
	let n = st.textContent;
	return n.charCodeAt(n.length - 1) === 59 && e !== "semi" ? !1 : n !== t && n;
}
// ../../node_modules/micromark-util-chunked/index.js
function M(e, t, n, r) {
	let i = e.length, a = 0, o;
	if (t = t < 0 ? -t > i ? 0 : i + t : t > i ? i : t, n = n > 0 ? n : 0, r.length < 1e4) (o = Array.from(r)).unshift(t, n), e.splice(...o);
	else for (n && e.splice(t, n); a < r.length;) (o = r.slice(a, a + 1e4)).unshift(t, 0), e.splice(...o), a += 1e4, t += 1e4;
}
function N(e, t) {
	return e.length > 0 ? (M(e, e.length, 0, t), e) : t;
}
// ../../node_modules/micromark-util-combine-extensions/index.js
var lt = {}.hasOwnProperty;
function ut(e) {
	let t = {}, n = -1;
	for (; ++n < e.length;) dt(t, e[n]);
	return t;
}
function dt(e, t) {
	let n;
	for (n in t) {
		let r = (lt.call(e, n) ? e[n] : void 0) || (e[n] = {}), i = t[n], a;
		if (i) for (a in i) {
			lt.call(r, a) || (r[a] = []);
			let e = i[a];
			ft(r[a], Array.isArray(e) ? e : e ? [e] : []);
		}
	}
}
function ft(e, t) {
	let n = -1, r = [];
	for (; ++n < t.length;) (t[n].add === "after" ? e : r).push(t[n]);
	M(e, 0, 0, r);
}
// ../../node_modules/micromark-util-decode-numeric-character-reference/index.js
function pt(e, t) {
	let n = Number.parseInt(e, t);
	return n < 9 || n === 11 || n > 13 && n < 32 || n > 126 && n < 160 || n > 55295 && n < 57344 || n > 64975 && n < 65008 || (n & 65535) == 65535 || (n & 65535) == 65534 || n > 1114111 ? "�" : String.fromCodePoint(n);
}
// ../../node_modules/micromark-util-normalize-identifier/index.js
function P(e) {
	return e.replace(/[\t\n\r ]+/g, " ").replace(/^ | $/g, "").toLowerCase().toUpperCase();
}
// ../../node_modules/micromark-util-character/index.js
var F = V(/[A-Za-z]/), I = V(/[\dA-Za-z]/), mt = V(/[#-'*+\--9=?A-Z^-~]/);
function ht(e) {
	return e !== null && (e < 32 || e === 127);
}
var gt = V(/\d/), _t = V(/[\dA-Fa-f]/), en = V(/[!-/:-@[-`{-~]/);
function L(e) {
	return e !== null && e < -2;
}
function R(e) {
	return e !== null && (e < 0 || e === 32);
}
function z(e) {
	return e === -2 || e === -1 || e === 32;
}
var tn = V(/\p{P}|\p{S}/u), B = V(/\s/);
function V(e) {
	return function(t) {
		return t !== null && t > -1 && e.test(String.fromCharCode(t));
	};
}
// ../../node_modules/micromark-util-sanitize-uri/index.js
function nn(e) {
	let t = [], n = -1, r = 0, i = 0;
	for (; ++n < e.length;) {
		let a = e.charCodeAt(n), o = "";
		if (a === 37 && I(e.charCodeAt(n + 1)) && I(e.charCodeAt(n + 2))) i = 2;
		else if (a < 128) /[!#$&-;=?-Z_a-z~]/.test(String.fromCharCode(a)) || (o = String.fromCharCode(a));
		else if (a > 55295 && a < 57344) {
			let t = e.charCodeAt(n + 1);
			a < 56320 && t > 56319 && t < 57344 ? (o = String.fromCharCode(a, t), i = 1) : o = "�";
		} else o = String.fromCharCode(a);
		o &&= (t.push(e.slice(r, n), encodeURIComponent(o)), r = n + i + 1, ""), i &&= (n += i, 0);
	}
	return t.join("") + e.slice(r);
}
// ../../node_modules/micromark-factory-space/index.js
function H(e, t, n, r) {
	let i = r ? r - 1 : 1e400, a = 0;
	return function(r) {
		return z(r) ? (e.enter(n), o(r)) : t(r);
	};
	function o(r) {
		return z(r) && a++ < i ? (e.consume(r), o) : (e.exit(n), t(r));
	}
}
// ../../node_modules/micromark/lib/initialize/content.js
var rn = { tokenize: function(e) {
	let t = e.attempt(this.parser.constructs.contentInitial, function(n) {
		if (n === null) e.consume(n);
		else return e.enter("lineEnding"), e.consume(n), e.exit("lineEnding"), H(e, t, "linePrefix");
	}, function(t) {
		return e.enter("paragraph"), r(t);
	}), n;
	return t;
	function r(t) {
		let r = e.enter("chunkText", {
			contentType: "text",
			previous: n
		});
		return n && (n.next = r), n = r, i(t);
	}
	function i(t) {
		if (t === null) e.exit("chunkText"), e.exit("paragraph"), e.consume(t);
		else return L(t) ? (e.consume(t), e.exit("chunkText"), r) : (e.consume(t), i);
	}
} }, an = { tokenize: function(e) {
	let t = this, n = [], r = 0, i, a, o;
	return s;
	function s(i) {
		if (r < n.length) {
			let a = n[r];
			return t.containerState = a[1], e.attempt(a[0].continuation, c, l)(i);
		}
		return l(i);
	}
	function c(e) {
		if (r++, t.containerState._closeFlow) {
			t.containerState._closeFlow = void 0, i && v();
			let n = t.events.length, a = n, o;
			for (; a--;) if (t.events[a][0] === "exit" && t.events[a][1].type === "chunkFlow") {
				o = t.events[a][1].end;
				break;
			}
			_(r);
			let s = n;
			for (; s < t.events.length;) t.events[s][1].end = { ...o }, s++;
			return M(t.events, a + 1, 0, t.events.slice(n)), t.events.length = s, l(e);
		}
		return s(e);
	}
	function l(a) {
		if (r === n.length) {
			if (!i) return f(a);
			if (i.currentConstruct && i.currentConstruct.concrete) return m(a);
			t.interrupt = !(!i.currentConstruct || i._gfmTableDynamicInterruptHack);
		}
		return t.containerState = {}, e.check(on, u, d)(a);
	}
	function u(e) {
		return i && v(), _(r), f(e);
	}
	function d(e) {
		return t.parser.lazy[t.now().line] = r !== n.length, o = t.now().offset, m(e);
	}
	function f(n) {
		return t.containerState = {}, e.attempt(on, p, m)(n);
	}
	function p(e) {
		return r++, n.push([t.currentConstruct, t.containerState]), f(e);
	}
	function m(n) {
		if (n === null) i && v(), _(0), e.consume(n);
		else return i ||= t.parser.flow(t.now()), e.enter("chunkFlow", {
			_tokenizer: i,
			contentType: "flow",
			previous: a
		}), h(n);
	}
	function h(n) {
		if (n === null) g(e.exit("chunkFlow"), !0), _(0), e.consume(n);
		else return L(n) ? (e.consume(n), g(e.exit("chunkFlow")), r = 0, t.interrupt = void 0, s) : (e.consume(n), h);
	}
	function g(e, n) {
		let s = t.sliceStream(e);
		if (n && s.push(null), e.previous = a, a && (a.next = e), a = e, i.defineSkip(e.start), i.write(s), t.parser.lazy[e.start.line]) {
			let e = i.events.length;
			for (; e--;) if (i.events[e][1].start.offset < o && (!i.events[e][1].end || i.events[e][1].end.offset > o)) return;
			let n = t.events.length, a = n, s, c;
			for (; a--;) if (t.events[a][0] === "exit" && t.events[a][1].type === "chunkFlow") {
				if (s) {
					c = t.events[a][1].end;
					break;
				}
				s = !0;
			}
			for (_(r), e = n; e < t.events.length;) t.events[e][1].end = { ...c }, e++;
			M(t.events, a + 1, 0, t.events.slice(n)), t.events.length = e;
		}
	}
	function _(r) {
		let i = n.length;
		for (; i-- > r;) {
			let r = n[i];
			t.containerState = r[1], r[0].exit.call(t, e);
		}
		n.length = r;
	}
	function v() {
		i.write([null]), a = void 0, i = void 0, t.containerState._closeFlow = void 0;
	}
} }, on = { tokenize: function(e, t, n) {
	return H(e, e.attempt(this.parser.constructs.document, t, n), "linePrefix", this.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4);
} };
// ../../node_modules/micromark-util-classify-character/index.js
function sn(e) {
	if (e === null || R(e) || B(e)) return 1;
	if (tn(e)) return 2;
}
// ../../node_modules/micromark-util-resolve-all/index.js
function cn(e, t, n) {
	let r = [], i = -1;
	for (; ++i < e.length;) {
		let a = e[i].resolveAll;
		a && !r.includes(a) && (t = a(t, n), r.push(a));
	}
	return t;
}
// ../../node_modules/micromark-core-commonmark/lib/attention.js
var ln = {
	name: "attention",
	resolveAll: function(e, t) {
		let n = -1, r, i, a, o, s, c, l, u;
		for (; ++n < e.length;) if (e[n][0] === "enter" && e[n][1].type === "attentionSequence" && e[n][1]._close) {
			for (r = n; r--;) if (e[r][0] === "exit" && e[r][1].type === "attentionSequence" && e[r][1]._open && t.sliceSerialize(e[r][1]).charCodeAt(0) === t.sliceSerialize(e[n][1]).charCodeAt(0)) {
				if ((e[r][1]._close || e[n][1]._open) && (e[n][1].end.offset - e[n][1].start.offset) % 3 && !((e[r][1].end.offset - e[r][1].start.offset + e[n][1].end.offset - e[n][1].start.offset) % 3)) continue;
				c = e[r][1].end.offset - e[r][1].start.offset > 1 && e[n][1].end.offset - e[n][1].start.offset > 1 ? 2 : 1;
				let d = { ...e[r][1].end }, f = { ...e[n][1].start };
				un(d, -c), un(f, c), o = {
					type: c > 1 ? "strongSequence" : "emphasisSequence",
					start: d,
					end: { ...e[r][1].end }
				}, s = {
					type: c > 1 ? "strongSequence" : "emphasisSequence",
					start: { ...e[n][1].start },
					end: f
				}, a = {
					type: c > 1 ? "strongText" : "emphasisText",
					start: { ...e[r][1].end },
					end: { ...e[n][1].start }
				}, i = {
					type: c > 1 ? "strong" : "emphasis",
					start: { ...o.start },
					end: { ...s.end }
				}, e[r][1].end = { ...o.start }, e[n][1].start = { ...s.end }, l = [], e[r][1].end.offset - e[r][1].start.offset && (l = N(l, [[
					"enter",
					e[r][1],
					t
				], [
					"exit",
					e[r][1],
					t
				]])), l = N(l, [
					[
						"enter",
						i,
						t
					],
					[
						"enter",
						o,
						t
					],
					[
						"exit",
						o,
						t
					],
					[
						"enter",
						a,
						t
					]
				]), l = N(l, cn(t.parser.constructs.insideSpan.null, e.slice(r + 1, n), t)), l = N(l, [
					[
						"exit",
						a,
						t
					],
					[
						"enter",
						s,
						t
					],
					[
						"exit",
						s,
						t
					],
					[
						"exit",
						i,
						t
					]
				]), e[n][1].end.offset - e[n][1].start.offset ? (u = 2, l = N(l, [[
					"enter",
					e[n][1],
					t
				], [
					"exit",
					e[n][1],
					t
				]])) : u = 0, M(e, r - 1, n - r + 3, l), n = r + l.length - u - 2;
				break;
			}
		}
		for (n = -1; ++n < e.length;) e[n][1].type === "attentionSequence" && (e[n][1].type = "data");
		return e;
	},
	tokenize: function(e, t) {
		let n = this.parser.constructs.attentionMarkers.null, r = this.previous, i = sn(r), a;
		return function(t) {
			return a = t, e.enter("attentionSequence"), o(t);
		};
		function o(s) {
			if (s === a) return e.consume(s), o;
			let c = e.exit("attentionSequence"), l = sn(s), u = !l || l === 2 && i || n.includes(s), d = !i || i === 2 && l || n.includes(r);
			return c._open = !!(a === 42 ? u : u && (i || !d)), c._close = !!(a === 42 ? d : d && (l || !u)), t(s);
		}
	}
};
function un(e, t) {
	e.column += t, e.offset += t, e._bufferIndex += t;
}
// ../../node_modules/micromark-core-commonmark/lib/autolink.js
var dn = {
	name: "autolink",
	tokenize: function(e, t, n) {
		let r = 0;
		return function(t) {
			return e.enter("autolink"), e.enter("autolinkMarker"), e.consume(t), e.exit("autolinkMarker"), e.enter("autolinkProtocol"), i;
		};
		function i(t) {
			return F(t) ? (e.consume(t), a) : t === 64 ? n(t) : c(t);
		}
		function a(e) {
			return e === 43 || e === 45 || e === 46 || I(e) ? (r = 1, o(e)) : c(e);
		}
		function o(t) {
			return t === 58 ? (e.consume(t), r = 0, s) : (t === 43 || t === 45 || t === 46 || I(t)) && r++ < 32 ? (e.consume(t), o) : (r = 0, c(t));
		}
		function s(r) {
			return r === 62 ? (e.exit("autolinkProtocol"), e.enter("autolinkMarker"), e.consume(r), e.exit("autolinkMarker"), e.exit("autolink"), t) : r === null || r === 32 || r === 60 || ht(r) ? n(r) : (e.consume(r), s);
		}
		function c(t) {
			return t === 64 ? (e.consume(t), l) : mt(t) ? (e.consume(t), c) : n(t);
		}
		function l(e) {
			return I(e) ? u(e) : n(e);
		}
		function u(n) {
			return n === 46 ? (e.consume(n), r = 0, l) : n === 62 ? (e.exit("autolinkProtocol").type = "autolinkEmail", e.enter("autolinkMarker"), e.consume(n), e.exit("autolinkMarker"), e.exit("autolink"), t) : d(n);
		}
		function d(t) {
			if ((t === 45 || I(t)) && r++ < 63) {
				let n = t === 45 ? d : u;
				return e.consume(t), n;
			}
			return n(t);
		}
	}
}, fn = {
	partial: !0,
	tokenize: function(e, t, n) {
		return function(t) {
			return z(t) ? H(e, r, "linePrefix")(t) : r(t);
		};
		function r(e) {
			return e === null || L(e) ? t(e) : n(e);
		}
	}
}, pn = {
	continuation: { tokenize: function(e, t, n) {
		let r = this;
		return function(t) {
			return z(t) ? H(e, i, "linePrefix", r.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4)(t) : i(t);
		};
		function i(r) {
			return e.attempt(pn, t, n)(r);
		}
	} },
	exit: function(e) {
		e.exit("blockQuote");
	},
	name: "blockQuote",
	tokenize: function(e, t, n) {
		let r = this;
		return function(t) {
			if (t === 62) {
				let n = r.containerState;
				return n.open ||= (e.enter("blockQuote", { _container: !0 }), !0), e.enter("blockQuotePrefix"), e.enter("blockQuoteMarker"), e.consume(t), e.exit("blockQuoteMarker"), i;
			}
			return n(t);
		};
		function i(n) {
			return z(n) ? (e.enter("blockQuotePrefixWhitespace"), e.consume(n), e.exit("blockQuotePrefixWhitespace"), e.exit("blockQuotePrefix"), t) : (e.exit("blockQuotePrefix"), t(n));
		}
	}
}, mn = {
	name: "characterEscape",
	tokenize: function(e, t, n) {
		return function(t) {
			return e.enter("characterEscape"), e.enter("escapeMarker"), e.consume(t), e.exit("escapeMarker"), r;
		};
		function r(r) {
			return en(r) ? (e.enter("characterEscapeValue"), e.consume(r), e.exit("characterEscapeValue"), e.exit("characterEscape"), t) : n(r);
		}
	}
}, hn = {
	name: "characterReference",
	tokenize: function(e, t, n) {
		let r = this, i = 0, a, o;
		return function(t) {
			return e.enter("characterReference"), e.enter("characterReferenceMarker"), e.consume(t), e.exit("characterReferenceMarker"), s;
		};
		function s(t) {
			return t === 35 ? (e.enter("characterReferenceMarkerNumeric"), e.consume(t), e.exit("characterReferenceMarkerNumeric"), c) : (e.enter("characterReferenceValue"), a = 31, o = I, l(t));
		}
		function c(t) {
			return t === 88 || t === 120 ? (e.enter("characterReferenceMarkerHexadecimal"), e.consume(t), e.exit("characterReferenceMarkerHexadecimal"), e.enter("characterReferenceValue"), a = 6, o = _t, l) : (e.enter("characterReferenceValue"), a = 7, o = gt, l(t));
		}
		function l(s) {
			if (s === 59 && i) {
				let i = e.exit("characterReferenceValue");
				return o === I && !ct(r.sliceSerialize(i)) ? n(s) : (e.enter("characterReferenceMarker"), e.consume(s), e.exit("characterReferenceMarker"), e.exit("characterReference"), t);
			}
			return o(s) && i++ < a ? (e.consume(s), l) : n(s);
		}
	}
}, gn = {
	partial: !0,
	tokenize: function(e, t, n) {
		let r = this;
		return function(t) {
			return t === null ? n(t) : (e.enter("lineEnding"), e.consume(t), e.exit("lineEnding"), i);
		};
		function i(e) {
			return r.parser.lazy[r.now().line] ? n(e) : t(e);
		}
	}
}, _n = {
	concrete: !0,
	name: "codeFenced",
	tokenize: function(e, t, n) {
		let r = this, i = {
			partial: !0,
			tokenize: function(e, t, n) {
				let i = 0;
				return function(t) {
					return e.enter("lineEnding"), e.consume(t), e.exit("lineEnding"), a;
				};
				function a(t) {
					return e.enter("codeFencedFence"), z(t) ? H(e, c, "linePrefix", r.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4)(t) : c(t);
				}
				function c(t) {
					return t === s ? (e.enter("codeFencedFenceSequence"), l(t)) : n(t);
				}
				function l(t) {
					return t === s ? (i++, e.consume(t), l) : i >= o ? (e.exit("codeFencedFenceSequence"), z(t) ? H(e, u, "whitespace")(t) : u(t)) : n(t);
				}
				function u(r) {
					return r === null || L(r) ? (e.exit("codeFencedFence"), t(r)) : n(r);
				}
			}
		}, a = 0, o = 0, s;
		return function(e) {
			return c(e);
		};
		function c(t) {
			let n = r.events[r.events.length - 1];
			return a = n && n[1].type === "linePrefix" ? n[2].sliceSerialize(n[1], !0).length : 0, s = t, e.enter("codeFenced"), e.enter("codeFencedFence"), e.enter("codeFencedFenceSequence"), l(t);
		}
		function l(t) {
			return t === s ? (o++, e.consume(t), l) : o < 3 ? n(t) : (e.exit("codeFencedFenceSequence"), z(t) ? H(e, u, "whitespace")(t) : u(t));
		}
		function u(n) {
			return n === null || L(n) ? (e.exit("codeFencedFence"), r.interrupt ? t(n) : e.check(gn, m, y)(n)) : (e.enter("codeFencedFenceInfo"), e.enter("chunkString", { contentType: "string" }), d(n));
		}
		function d(t) {
			return t === null || L(t) ? (e.exit("chunkString"), e.exit("codeFencedFenceInfo"), u(t)) : z(t) ? (e.exit("chunkString"), e.exit("codeFencedFenceInfo"), H(e, f, "whitespace")(t)) : t === 96 && t === s ? n(t) : (e.consume(t), d);
		}
		function f(t) {
			return t === null || L(t) ? u(t) : (e.enter("codeFencedFenceMeta"), e.enter("chunkString", { contentType: "string" }), p(t));
		}
		function p(t) {
			return t === null || L(t) ? (e.exit("chunkString"), e.exit("codeFencedFenceMeta"), u(t)) : t === 96 && t === s ? n(t) : (e.consume(t), p);
		}
		function m(t) {
			return e.attempt(i, y, h)(t);
		}
		function h(t) {
			return e.enter("lineEnding"), e.consume(t), e.exit("lineEnding"), g;
		}
		function g(t) {
			return a > 0 && z(t) ? H(e, _, "linePrefix", a + 1)(t) : _(t);
		}
		function _(t) {
			return t === null || L(t) ? e.check(gn, m, y)(t) : (e.enter("codeFlowValue"), v(t));
		}
		function v(t) {
			return t === null || L(t) ? (e.exit("codeFlowValue"), _(t)) : (e.consume(t), v);
		}
		function y(n) {
			return e.exit("codeFenced"), t(n);
		}
	}
}, er = {
	name: "codeIndented",
	tokenize: function(e, t, n) {
		let r = this;
		return function(t) {
			return e.enter("codeIndented"), H(e, i, "linePrefix", 5)(t);
		};
		function i(e) {
			let t = r.events[r.events.length - 1];
			return t && t[1].type === "linePrefix" && t[2].sliceSerialize(t[1], !0).length >= 4 ? a(e) : n(e);
		}
		function a(t) {
			return t === null ? s(t) : L(t) ? e.attempt(tr, a, s)(t) : (e.enter("codeFlowValue"), o(t));
		}
		function o(t) {
			return t === null || L(t) ? (e.exit("codeFlowValue"), a(t)) : (e.consume(t), o);
		}
		function s(n) {
			return e.exit("codeIndented"), t(n);
		}
	}
}, tr = {
	partial: !0,
	tokenize: function(e, t, n) {
		let r = this;
		return i;
		function i(t) {
			return r.parser.lazy[r.now().line] ? n(t) : L(t) ? (e.enter("lineEnding"), e.consume(t), e.exit("lineEnding"), i) : H(e, a, "linePrefix", 5)(t);
		}
		function a(e) {
			let a = r.events[r.events.length - 1];
			return a && a[1].type === "linePrefix" && a[2].sliceSerialize(a[1], !0).length >= 4 ? t(e) : L(e) ? i(e) : n(e);
		}
	}
}, nr = {
	name: "codeText",
	previous: function(e) {
		return e !== 96 || this.events[this.events.length - 1][1].type === "characterEscape";
	},
	resolve: function(e) {
		let t = e.length - 4, n = 3, r, i;
		if ((e[n][1].type === "lineEnding" || e[n][1].type === "space") && (e[t][1].type === "lineEnding" || e[t][1].type === "space")) {
			for (r = n; ++r < t;) if (e[r][1].type === "codeTextData") {
				e[n][1].type = "codeTextPadding", e[t][1].type = "codeTextPadding", n += 2, t -= 2;
				break;
			}
		}
		for (r = n - 1, t++; ++r <= t;) i === void 0 ? r !== t && e[r][1].type !== "lineEnding" && (i = r) : (r === t || e[r][1].type === "lineEnding") && (e[i][1].type = "codeTextData", r !== i + 2 && (e[i][1].end = e[r - 1][1].end, e.splice(i + 2, r - i - 2), t -= r - i - 2, r = i + 2), i = void 0);
		return e;
	},
	tokenize: function(e, t, n) {
		let r = 0, i, a;
		return function(t) {
			return e.enter("codeText"), e.enter("codeTextSequence"), o(t);
		};
		function o(t) {
			return t === 96 ? (e.consume(t), r++, o) : (e.exit("codeTextSequence"), s(t));
		}
		function s(t) {
			return t === null ? n(t) : t === 32 ? (e.enter("space"), e.consume(t), e.exit("space"), s) : t === 96 ? (a = e.enter("codeTextSequence"), i = 0, l(t)) : L(t) ? (e.enter("lineEnding"), e.consume(t), e.exit("lineEnding"), s) : (e.enter("codeTextData"), c(t));
		}
		function c(t) {
			return t === null || t === 32 || t === 96 || L(t) ? (e.exit("codeTextData"), s(t)) : (e.consume(t), c);
		}
		function l(n) {
			return n === 96 ? (e.consume(n), i++, l) : i === r ? (e.exit("codeTextSequence"), e.exit("codeText"), t(n)) : (a.type = "codeTextData", c(n));
		}
	}
}, rr = class {
	constructor(e) {
		this.left = e ? [...e] : [], this.right = [];
	}
	get(e) {
		if (e < 0 || e >= this.left.length + this.right.length) throw RangeError("Cannot access index `" + e + "` in a splice buffer of size `" + (this.left.length + this.right.length) + "`");
		return e < this.left.length ? this.left[e] : this.right[this.right.length - e + this.left.length - 1];
	}
	get length() {
		return this.left.length + this.right.length;
	}
	shift() {
		return this.setCursor(0), this.right.pop();
	}
	slice(e, t) {
		let n = t ?? 1e400;
		return n < this.left.length ? this.left.slice(e, n) : e > this.left.length ? this.right.slice(this.right.length - n + this.left.length, this.right.length - e + this.left.length).reverse() : this.left.slice(e).concat(this.right.slice(this.right.length - n + this.left.length).reverse());
	}
	splice(e, t, n) {
		let r = t || 0;
		this.setCursor(Math.trunc(e));
		let i = this.right.splice(this.right.length - r, 1e400);
		return n && ir(this.left, n), i.reverse();
	}
	pop() {
		return this.setCursor(1e400), this.left.pop();
	}
	push(e) {
		this.setCursor(1e400), this.left.push(e);
	}
	pushMany(e) {
		this.setCursor(1e400), ir(this.left, e);
	}
	unshift(e) {
		this.setCursor(0), this.right.push(e);
	}
	unshiftMany(e) {
		this.setCursor(0), ir(this.right, e.reverse());
	}
	setCursor(e) {
		if (!(e === this.left.length || e > this.left.length && this.right.length === 0 || e < 0 && this.left.length === 0)) {
			if (e < this.left.length) {
				let t = this.left.splice(e, 1e400);
				ir(this.right, t.reverse());
			} else {
				let t = this.right.splice(this.left.length + this.right.length - e, 1e400);
				ir(this.left, t.reverse());
			}
		}
	}
};
function ir(e, t) {
	let n = 0;
	if (t.length < 1e4) e.push(...t);
	else for (; n < t.length;) e.push(...t.slice(n, n + 1e4)), n += 1e4;
}
// ../../node_modules/micromark-util-subtokenize/index.js
function ar(e) {
	let t = {}, n = -1, r, i, a, o, s, c, l, u = new rr(e);
	for (; ++n < u.length;) {
		for (; n in t;) n = t[n];
		if (r = u.get(n), n && r[1].type === "chunkFlow" && u.get(n - 1)[1].type === "listItemPrefix" && (c = r[1]._tokenizer.events, (a = 0) < c.length && c[a][1].type === "lineEndingBlank" && (a += 2), a < c.length && c[a][1].type === "content")) for (; ++a < c.length && c[a][1].type !== "content";) c[a][1].type === "chunkText" && (c[a][1]._isInFirstContentOfListItem = !0, a++);
		if (r[0] === "enter") r[1].contentType && (Object.assign(t, or(u, n)), n = t[n], l = !0);
		else if (r[1]._container) {
			for (a = n, i = void 0; a--;) if ((o = u.get(a))[1].type === "lineEnding" || o[1].type === "lineEndingBlank") o[0] === "enter" && (i && (u.get(i)[1].type = "lineEndingBlank"), o[1].type = "lineEnding", i = a);
			else if (o[1].type !== "linePrefix" && o[1].type !== "listItemIndent") break;
			i && (r[1].end = { ...u.get(i)[1].start }, (s = u.slice(i, n)).unshift(r), u.splice(i, n - i + 1, s));
		}
	}
	return M(e, 0, 1e400, u.slice(0)), !l;
}
function or(e, t) {
	let n = e.get(t)[1], r = e.get(t)[2], i = t - 1, a = [], o = n._tokenizer;
	o || (o = r.parser[n.contentType](n.start), n._contentTypeTextTrailing && (o._contentTypeTextTrailing = !0));
	let s = o.events, c = [], l = {}, u, d, f = -1, p = n, m = 0, h = 0, g = [h];
	for (; p;) {
		for (; e.get(++i)[1] !== p;);
		a.push(i), p._tokenizer || (u = r.sliceStream(p), p.next || u.push(null), d && o.defineSkip(p.start), p._isInFirstContentOfListItem && (o._gfmTasklistFirstContentOfListItem = !0), o.write(u), p._isInFirstContentOfListItem && (o._gfmTasklistFirstContentOfListItem = void 0)), d = p, p = p.next;
	}
	for (p = n; ++f < s.length;) s[f][0] === "exit" && s[f - 1][0] === "enter" && s[f][1].type === s[f - 1][1].type && s[f][1].start.line !== s[f][1].end.line && (h = f + 1, g.push(h), p._tokenizer = void 0, p.previous = void 0, p = p.next);
	for (o.events = [], p ? (p._tokenizer = void 0, p.previous = void 0) : g.pop(), f = g.length; f--;) {
		let t = s.slice(g[f], g[f + 1]), n = a.pop();
		c.push([n, n + t.length - 1]), e.splice(n, 2, t);
	}
	for (c.reverse(), f = -1; ++f < c.length;) l[m + c[f][0]] = m + c[f][1], m += c[f][1] - c[f][0] - 1;
	return l;
}
// ../../node_modules/micromark-core-commonmark/lib/content.js
var sr = {
	resolve: function(e) {
		return ar(e), e;
	},
	tokenize: function(e, t) {
		let n;
		return function(t) {
			return e.enter("content"), n = e.enter("chunkContent", { contentType: "content" }), r(t);
		};
		function r(t) {
			return t === null ? i(t) : L(t) ? e.check(cr, a, i)(t) : (e.consume(t), r);
		}
		function i(n) {
			return e.exit("chunkContent"), e.exit("content"), t(n);
		}
		function a(t) {
			return e.consume(t), e.exit("chunkContent"), n.next = e.enter("chunkContent", {
				contentType: "content",
				previous: n
			}), n = n.next, r;
		}
	}
}, cr = {
	partial: !0,
	tokenize: function(e, t, n) {
		let r = this;
		return function(t) {
			return e.exit("chunkContent"), e.enter("lineEnding"), e.consume(t), e.exit("lineEnding"), H(e, i, "linePrefix");
		};
		function i(i) {
			if (i === null || L(i)) return n(i);
			let a = r.events[r.events.length - 1];
			return !r.parser.constructs.disable.null.includes("codeIndented") && a && a[1].type === "linePrefix" && a[2].sliceSerialize(a[1], !0).length >= 4 ? t(i) : e.interrupt(r.parser.constructs.flow, n, t)(i);
		}
	}
};
// ../../node_modules/micromark-factory-destination/index.js
function lr(e, t, n, r, i, a, o, s, c) {
	let l = c || 1e400, u = 0;
	return function(t) {
		return t === 60 ? (e.enter(r), e.enter(i), e.enter(a), e.consume(t), e.exit(a), d) : t === null || t === 32 || t === 41 || ht(t) ? n(t) : (e.enter(r), e.enter(o), e.enter(s), e.enter("chunkString", { contentType: "string" }), m(t));
	};
	function d(n) {
		return n === 62 ? (e.enter(a), e.consume(n), e.exit(a), e.exit(i), e.exit(r), t) : (e.enter(s), e.enter("chunkString", { contentType: "string" }), f(n));
	}
	function f(t) {
		return t === 62 ? (e.exit("chunkString"), e.exit(s), d(t)) : t === null || t === 60 || L(t) ? n(t) : (e.consume(t), t === 92 ? p : f);
	}
	function p(t) {
		return t === 60 || t === 62 || t === 92 ? (e.consume(t), f) : f(t);
	}
	function m(i) {
		return !u && (i === null || i === 41 || R(i)) ? (e.exit("chunkString"), e.exit(s), e.exit(o), e.exit(r), t(i)) : u < l && i === 40 ? (e.consume(i), u++, m) : i === 41 ? (e.consume(i), u--, m) : i === null || i === 32 || i === 40 || ht(i) ? n(i) : (e.consume(i), i === 92 ? h : m);
	}
	function h(t) {
		return t === 40 || t === 41 || t === 92 ? (e.consume(t), m) : m(t);
	}
}
// ../../node_modules/micromark-factory-label/index.js
function ur(e, t, n, r, i, a) {
	let o = this, s = 0, c;
	return function(t) {
		return e.enter(r), e.enter(i), e.consume(t), e.exit(i), e.enter(a), l;
	};
	function l(d) {
		return s > 999 || d === null || d === 91 || d === 93 && !c || 
		/* c8 ignore next 3 */
		d === 94 && !s && "_hiddenFootnoteSupport" in o.parser.constructs ? n(d) : d === 93 ? (e.exit(a), e.enter(i), e.consume(d), e.exit(i), e.exit(r), t) : L(d) ? (e.enter("lineEnding"), e.consume(d), e.exit("lineEnding"), l) : (e.enter("chunkString", { contentType: "string" }), u(d));
	}
	function u(t) {
		return t === null || t === 91 || t === 93 || L(t) || s++ > 999 ? (e.exit("chunkString"), l(t)) : (e.consume(t), c ||= !z(t), t === 92 ? d : u);
	}
	function d(t) {
		return t === 91 || t === 92 || t === 93 ? (e.consume(t), s++, u) : u(t);
	}
}
// ../../node_modules/micromark-factory-title/index.js
function dr(e, t, n, r, i, a) {
	let o;
	return function(t) {
		return t === 34 || t === 39 || t === 40 ? (e.enter(r), e.enter(i), e.consume(t), e.exit(i), o = t === 40 ? 41 : t, s) : n(t);
	};
	function s(n) {
		return n === o ? (e.enter(i), e.consume(n), e.exit(i), e.exit(r), t) : (e.enter(a), c(n));
	}
	function c(t) {
		return t === o ? (e.exit(a), s(o)) : t === null ? n(t) : L(t) ? (e.enter("lineEnding"), e.consume(t), e.exit("lineEnding"), H(e, c, "linePrefix")) : (e.enter("chunkString", { contentType: "string" }), l(t));
	}
	function l(t) {
		return t === o || t === null || L(t) ? (e.exit("chunkString"), c(t)) : (e.consume(t), t === 92 ? u : l);
	}
	function u(t) {
		return t === o || t === 92 ? (e.consume(t), l) : l(t);
	}
}
// ../../node_modules/micromark-factory-whitespace/index.js
function fr(e, t) {
	let n;
	return r;
	function r(i) {
		return L(i) ? (e.enter("lineEnding"), e.consume(i), e.exit("lineEnding"), n = !0, r) : z(i) ? H(e, r, n ? "linePrefix" : "lineSuffix")(i) : t(i);
	}
}
// ../../node_modules/micromark-core-commonmark/lib/definition.js
var pr = {
	name: "definition",
	tokenize: function(e, t, n) {
		let r = this, i;
		return function(t) {
			return e.enter("definition"), function(t) {
				return ur.call(r, e, a, n, "definitionLabel", "definitionLabelMarker", "definitionLabelString")(t);
			}(t);
		};
		function a(t) {
			return i = P(r.sliceSerialize(r.events[r.events.length - 1][1]).slice(1, -1)), t === 58 ? (e.enter("definitionMarker"), e.consume(t), e.exit("definitionMarker"), o) : n(t);
		}
		function o(t) {
			return R(t) ? fr(e, s)(t) : s(t);
		}
		function s(t) {
			return lr(e, c, n, "definitionDestination", "definitionDestinationLiteral", "definitionDestinationLiteralMarker", "definitionDestinationRaw", "definitionDestinationString")(t);
		}
		function c(t) {
			return e.attempt(mr, l, l)(t);
		}
		function l(t) {
			return z(t) ? H(e, u, "whitespace")(t) : u(t);
		}
		function u(a) {
			return a === null || L(a) ? (e.exit("definition"), r.parser.defined.push(i), t(a)) : n(a);
		}
	}
}, mr = {
	partial: !0,
	tokenize: function(e, t, n) {
		return function(t) {
			return R(t) ? fr(e, r)(t) : n(t);
		};
		function r(t) {
			return dr(e, i, n, "definitionTitle", "definitionTitleMarker", "definitionTitleString")(t);
		}
		function i(t) {
			return z(t) ? H(e, a, "whitespace")(t) : a(t);
		}
		function a(e) {
			return e === null || L(e) ? t(e) : n(e);
		}
	}
}, hr = {
	name: "hardBreakEscape",
	tokenize: function(e, t, n) {
		return function(t) {
			return e.enter("hardBreakEscape"), e.consume(t), r;
		};
		function r(r) {
			return L(r) ? (e.exit("hardBreakEscape"), t(r)) : n(r);
		}
	}
}, gr = {
	name: "headingAtx",
	resolve: function(e, t) {
		let n = e.length - 2, r = 3, i, a;
		return e[r][1].type === "whitespace" && (r += 2), n - 2 > r && e[n][1].type === "whitespace" && (n -= 2), e[n][1].type === "atxHeadingSequence" && (r === n - 1 || n - 4 > r && e[n - 2][1].type === "whitespace") && (n -= r + 1 === n ? 2 : 4), n > r && (i = {
			type: "atxHeadingText",
			start: e[r][1].start,
			end: e[n][1].end
		}, a = {
			type: "chunkText",
			start: e[r][1].start,
			end: e[n][1].end,
			contentType: "text"
		}, M(e, r, n - r + 1, [
			[
				"enter",
				i,
				t
			],
			[
				"enter",
				a,
				t
			],
			[
				"exit",
				a,
				t
			],
			[
				"exit",
				i,
				t
			]
		])), e;
	},
	tokenize: function(e, t, n) {
		let r = 0;
		return function(t) {
			return e.enter("atxHeading"), function(t) {
				return e.enter("atxHeadingSequence"), i(t);
			}(t);
		};
		function i(t) {
			return t === 35 && r++ < 6 ? (e.consume(t), i) : t === null || R(t) ? (e.exit("atxHeadingSequence"), a(t)) : n(t);
		}
		function a(n) {
			return n === 35 ? (e.enter("atxHeadingSequence"), o(n)) : n === null || L(n) ? (e.exit("atxHeading"), t(n)) : z(n) ? H(e, a, "whitespace")(n) : (e.enter("atxHeadingText"), s(n));
		}
		function o(t) {
			return t === 35 ? (e.consume(t), o) : (e.exit("atxHeadingSequence"), a(t));
		}
		function s(t) {
			return t === null || t === 35 || R(t) ? (e.exit("atxHeadingText"), a(t)) : (e.consume(t), s);
		}
	}
}, _r = /* @__PURE__ */ "address.article.aside.base.basefont.blockquote.body.caption.center.col.colgroup.dd.details.dialog.dir.div.dl.dt.fieldset.figcaption.figure.footer.form.frame.frameset.h1.h2.h3.h4.h5.h6.head.header.hr.html.iframe.legend.li.link.main.menu.menuitem.nav.noframes.ol.optgroup.option.p.param.search.section.summary.table.tbody.td.tfoot.th.thead.title.tr.track.ul".split("."), ei = [
	"pre",
	"script",
	"style",
	"textarea"
], ti = {
	concrete: !0,
	name: "htmlFlow",
	resolveTo: function(e) {
		let t = e.length;
		for (; t-- && (e[t][0] !== "enter" || e[t][1].type !== "htmlFlow"););
		return t > 1 && e[t - 2][1].type === "linePrefix" && (e[t][1].start = e[t - 2][1].start, e[t + 1][1].start = e[t - 2][1].start, e.splice(t - 2, 2)), e;
	},
	tokenize: function(e, t, n) {
		let r = this, i, a, o, s, c;
		return function(t) {
			return function(t) {
				return e.enter("htmlFlow"), e.enter("htmlFlowData"), e.consume(t), l;
			}(t);
		};
		function l(s) {
			return s === 33 ? (e.consume(s), u) : s === 47 ? (e.consume(s), a = !0, p) : s === 63 ? (e.consume(s), i = 3, r.interrupt ? t : j) : F(s) ? (e.consume(s), o = String.fromCharCode(s), m) : n(s);
		}
		function u(a) {
			return a === 45 ? (e.consume(a), i = 2, d) : a === 91 ? (e.consume(a), i = 5, s = 0, f) : F(a) ? (e.consume(a), i = 4, r.interrupt ? t : j) : n(a);
		}
		function d(i) {
			return i === 45 ? (e.consume(i), r.interrupt ? t : j) : n(i);
		}
		function f(i) {
			return i === "CDATA[".charCodeAt(s++) ? (e.consume(i), s === 6 ? r.interrupt ? t : T : f) : n(i);
		}
		function p(t) {
			return F(t) ? (e.consume(t), o = String.fromCharCode(t), m) : n(t);
		}
		function m(s) {
			if (s === null || s === 47 || s === 62 || R(s)) {
				let c = s === 47, l = o.toLowerCase();
				return !c && !a && ei.includes(l) ? (i = 1, r.interrupt ? t(s) : T(s)) : _r.includes(o.toLowerCase()) ? (i = 6, c ? (e.consume(s), h) : r.interrupt ? t(s) : T(s)) : (i = 7, r.interrupt && !r.parser.lazy[r.now().line] ? n(s) : a ? g(s) : _(s));
			}
			return s === 45 || I(s) ? (e.consume(s), o += String.fromCharCode(s), m) : n(s);
		}
		function h(i) {
			return i === 62 ? (e.consume(i), r.interrupt ? t : T) : n(i);
		}
		function g(t) {
			return z(t) ? (e.consume(t), g) : C(t);
		}
		function _(t) {
			return t === 47 ? (e.consume(t), C) : t === 58 || t === 95 || F(t) ? (e.consume(t), v) : z(t) ? (e.consume(t), _) : C(t);
		}
		function v(t) {
			return t === 45 || t === 46 || t === 58 || t === 95 || I(t) ? (e.consume(t), v) : y(t);
		}
		function y(t) {
			return t === 61 ? (e.consume(t), b) : z(t) ? (e.consume(t), y) : _(t);
		}
		function b(t) {
			return t === null || t === 60 || t === 61 || t === 62 || t === 96 ? n(t) : t === 34 || t === 39 ? (e.consume(t), c = t, x) : z(t) ? (e.consume(t), b) : S(t);
		}
		function x(t) {
			return t === c ? (e.consume(t), c = null, ee) : t === null || L(t) ? n(t) : (e.consume(t), x);
		}
		function S(t) {
			return t === null || t === 34 || t === 39 || t === 47 || t === 60 || t === 61 || t === 62 || t === 96 || R(t) ? y(t) : (e.consume(t), S);
		}
		function ee(e) {
			return e === 47 || e === 62 || z(e) ? _(e) : n(e);
		}
		function C(t) {
			return t === 62 ? (e.consume(t), w) : n(t);
		}
		function w(t) {
			return t === null || L(t) ? T(t) : z(t) ? (e.consume(t), w) : n(t);
		}
		function T(t) {
			return t === 45 && i === 2 ? (e.consume(t), te) : t === 60 && i === 1 ? (e.consume(t), k) : t === 62 && i === 4 ? (e.consume(t), re) : t === 63 && i === 3 ? (e.consume(t), j) : t === 93 && i === 5 ? (e.consume(t), ne) : L(t) && (i === 6 || i === 7) ? (e.exit("htmlFlowData"), e.check(ni, ie, E)(t)) : t === null || L(t) ? (e.exit("htmlFlowData"), E(t)) : (e.consume(t), T);
		}
		function E(t) {
			return e.check(ri, D, ie)(t);
		}
		function D(t) {
			return e.enter("lineEnding"), e.consume(t), e.exit("lineEnding"), O;
		}
		function O(t) {
			return t === null || L(t) ? E(t) : (e.enter("htmlFlowData"), T(t));
		}
		function te(t) {
			return t === 45 ? (e.consume(t), j) : T(t);
		}
		function k(t) {
			return t === 47 ? (e.consume(t), o = "", A) : T(t);
		}
		function A(t) {
			if (t === 62) {
				let n = o.toLowerCase();
				return ei.includes(n) ? (e.consume(t), re) : T(t);
			}
			return F(t) && o.length < 8 ? (e.consume(t), o += String.fromCharCode(t), A) : T(t);
		}
		function ne(t) {
			return t === 93 ? (e.consume(t), j) : T(t);
		}
		function j(t) {
			return t === 62 ? (e.consume(t), re) : t === 45 && i === 2 ? (e.consume(t), j) : T(t);
		}
		function re(t) {
			return t === null || L(t) ? (e.exit("htmlFlowData"), ie(t)) : (e.consume(t), re);
		}
		function ie(n) {
			return e.exit("htmlFlow"), t(n);
		}
	}
}, ni = {
	partial: !0,
	tokenize: function(e, t, n) {
		return function(r) {
			return e.enter("lineEnding"), e.consume(r), e.exit("lineEnding"), e.attempt(fn, t, n);
		};
	}
}, ri = {
	partial: !0,
	tokenize: function(e, t, n) {
		let r = this;
		return function(t) {
			return L(t) ? (e.enter("lineEnding"), e.consume(t), e.exit("lineEnding"), i) : n(t);
		};
		function i(e) {
			return r.parser.lazy[r.now().line] ? n(e) : t(e);
		}
	}
}, ii = {
	name: "htmlText",
	tokenize: function(e, t, n) {
		let r = this, i, a, o;
		return function(t) {
			return e.enter("htmlText"), e.enter("htmlTextData"), e.consume(t), s;
		};
		function s(t) {
			return t === 33 ? (e.consume(t), c) : t === 47 ? (e.consume(t), b) : t === 63 ? (e.consume(t), v) : F(t) ? (e.consume(t), ee) : n(t);
		}
		function c(t) {
			return t === 45 ? (e.consume(t), l) : t === 91 ? (e.consume(t), a = 0, p) : F(t) ? (e.consume(t), _) : n(t);
		}
		function l(t) {
			return t === 45 ? (e.consume(t), f) : n(t);
		}
		function u(t) {
			return t === null ? n(t) : t === 45 ? (e.consume(t), d) : L(t) ? (o = u, A(t)) : (e.consume(t), u);
		}
		function d(t) {
			return t === 45 ? (e.consume(t), f) : u(t);
		}
		function f(e) {
			return e === 62 ? k(e) : e === 45 ? d(e) : u(e);
		}
		function p(t) {
			return t === "CDATA[".charCodeAt(a++) ? (e.consume(t), a === 6 ? m : p) : n(t);
		}
		function m(t) {
			return t === null ? n(t) : t === 93 ? (e.consume(t), h) : L(t) ? (o = m, A(t)) : (e.consume(t), m);
		}
		function h(t) {
			return t === 93 ? (e.consume(t), g) : m(t);
		}
		function g(t) {
			return t === 62 ? k(t) : t === 93 ? (e.consume(t), g) : m(t);
		}
		function _(t) {
			return t === null || t === 62 ? k(t) : L(t) ? (o = _, A(t)) : (e.consume(t), _);
		}
		function v(t) {
			return t === null ? n(t) : t === 63 ? (e.consume(t), y) : L(t) ? (o = v, A(t)) : (e.consume(t), v);
		}
		function y(e) {
			return e === 62 ? k(e) : v(e);
		}
		function b(t) {
			return F(t) ? (e.consume(t), x) : n(t);
		}
		function x(t) {
			return t === 45 || I(t) ? (e.consume(t), x) : S(t);
		}
		function S(t) {
			return L(t) ? (o = S, A(t)) : z(t) ? (e.consume(t), S) : k(t);
		}
		function ee(t) {
			return t === 45 || I(t) ? (e.consume(t), ee) : t === 47 || t === 62 || R(t) ? C(t) : n(t);
		}
		function C(t) {
			return t === 47 ? (e.consume(t), k) : t === 58 || t === 95 || F(t) ? (e.consume(t), w) : L(t) ? (o = C, A(t)) : z(t) ? (e.consume(t), C) : k(t);
		}
		function w(t) {
			return t === 45 || t === 46 || t === 58 || t === 95 || I(t) ? (e.consume(t), w) : T(t);
		}
		function T(t) {
			return t === 61 ? (e.consume(t), E) : L(t) ? (o = T, A(t)) : z(t) ? (e.consume(t), T) : C(t);
		}
		function E(t) {
			return t === null || t === 60 || t === 61 || t === 62 || t === 96 ? n(t) : t === 34 || t === 39 ? (e.consume(t), i = t, D) : L(t) ? (o = E, A(t)) : z(t) ? (e.consume(t), E) : (e.consume(t), O);
		}
		function D(t) {
			return t === i ? (e.consume(t), i = void 0, te) : t === null ? n(t) : L(t) ? (o = D, A(t)) : (e.consume(t), D);
		}
		function O(t) {
			return t === null || t === 34 || t === 39 || t === 60 || t === 61 || t === 96 ? n(t) : t === 47 || t === 62 || R(t) ? C(t) : (e.consume(t), O);
		}
		function te(e) {
			return e === 47 || e === 62 || R(e) ? C(e) : n(e);
		}
		function k(r) {
			return r === 62 ? (e.consume(r), e.exit("htmlTextData"), e.exit("htmlText"), t) : n(r);
		}
		function A(t) {
			return e.exit("htmlTextData"), e.enter("lineEnding"), e.consume(t), e.exit("lineEnding"), ne;
		}
		function ne(t) {
			return z(t) ? H(e, j, "linePrefix", r.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4)(t) : j(t);
		}
		function j(t) {
			return e.enter("htmlTextData"), o(t);
		}
	}
}, ai = {
	name: "labelEnd",
	resolveAll: function(e) {
		let t = -1, n = [];
		for (; ++t < e.length;) {
			let r = e[t][1];
			if (n.push(e[t]), r.type === "labelImage" || r.type === "labelLink" || r.type === "labelEnd") {
				let e = r.type === "labelImage" ? 4 : 2;
				r.type = "data", t += e;
			}
		}
		return e.length !== n.length && M(e, 0, e.length, n), e;
	},
	resolveTo: function(e, t) {
		let n = e.length, r = 0, i, a, o, s;
		for (; n--;) if (i = e[n][1], a) {
			if (i.type === "link" || i.type === "labelLink" && i._inactive) break;
			e[n][0] === "enter" && i.type === "labelLink" && (i._inactive = !0);
		} else if (o) {
			if (e[n][0] === "enter" && (i.type === "labelImage" || i.type === "labelLink") && !i._balanced && (a = n, i.type !== "labelLink")) {
				r = 2;
				break;
			}
		} else i.type === "labelEnd" && (o = n);
		let c = {
			type: e[a][1].type === "labelLink" ? "link" : "image",
			start: { ...e[a][1].start },
			end: { ...e[e.length - 1][1].end }
		}, l = {
			type: "label",
			start: { ...e[a][1].start },
			end: { ...e[o][1].end }
		}, u = {
			type: "labelText",
			start: { ...e[a + r + 2][1].end },
			end: { ...e[o - 2][1].start }
		};
		return s = [[
			"enter",
			c,
			t
		], [
			"enter",
			l,
			t
		]], s = N(s, e.slice(a + 1, a + r + 3)), s = N(s, [[
			"enter",
			u,
			t
		]]), s = N(s, cn(t.parser.constructs.insideSpan.null, e.slice(a + r + 4, o - 3), t)), s = N(s, [
			[
				"exit",
				u,
				t
			],
			e[o - 2],
			e[o - 1],
			[
				"exit",
				l,
				t
			]
		]), s = N(s, e.slice(o + 1)), s = N(s, [[
			"exit",
			c,
			t
		]]), M(e, a, e.length, s), e;
	},
	tokenize: function(e, t, n) {
		let r = this, i = r.events.length, a, o;
		for (; i--;) if ((r.events[i][1].type === "labelImage" || r.events[i][1].type === "labelLink") && !r.events[i][1]._balanced) {
			a = r.events[i][1];
			break;
		}
		return function(t) {
			return a ? a._inactive ? u(t) : (o = r.parser.defined.includes(P(r.sliceSerialize({
				start: a.end,
				end: r.now()
			}))), e.enter("labelEnd"), e.enter("labelMarker"), e.consume(t), e.exit("labelMarker"), e.exit("labelEnd"), s) : n(t);
		};
		function s(t) {
			return t === 40 ? e.attempt(oi, l, o ? l : u)(t) : t === 91 ? e.attempt(si, l, o ? c : u)(t) : o ? l(t) : u(t);
		}
		function c(t) {
			return e.attempt(ci, l, u)(t);
		}
		function l(e) {
			return t(e);
		}
		function u(e) {
			return a._balanced = !0, n(e);
		}
	}
}, oi = { tokenize: function(e, t, n) {
	return function(t) {
		return e.enter("resource"), e.enter("resourceMarker"), e.consume(t), e.exit("resourceMarker"), r;
	};
	function r(t) {
		return R(t) ? fr(e, i)(t) : i(t);
	}
	function i(t) {
		return t === 41 ? l(t) : lr(e, a, o, "resourceDestination", "resourceDestinationLiteral", "resourceDestinationLiteralMarker", "resourceDestinationRaw", "resourceDestinationString", 32)(t);
	}
	function a(t) {
		return R(t) ? fr(e, s)(t) : l(t);
	}
	function o(e) {
		return n(e);
	}
	function s(t) {
		return t === 34 || t === 39 || t === 40 ? dr(e, c, n, "resourceTitle", "resourceTitleMarker", "resourceTitleString")(t) : l(t);
	}
	function c(t) {
		return R(t) ? fr(e, l)(t) : l(t);
	}
	function l(r) {
		return r === 41 ? (e.enter("resourceMarker"), e.consume(r), e.exit("resourceMarker"), e.exit("resource"), t) : n(r);
	}
} }, si = { tokenize: function(e, t, n) {
	let r = this;
	return function(t) {
		return ur.call(r, e, i, a, "reference", "referenceMarker", "referenceString")(t);
	};
	function i(e) {
		return r.parser.defined.includes(P(r.sliceSerialize(r.events[r.events.length - 1][1]).slice(1, -1))) ? t(e) : n(e);
	}
	function a(e) {
		return n(e);
	}
} }, ci = { tokenize: function(e, t, n) {
	return function(t) {
		return e.enter("reference"), e.enter("referenceMarker"), e.consume(t), e.exit("referenceMarker"), r;
	};
	function r(r) {
		return r === 93 ? (e.enter("referenceMarker"), e.consume(r), e.exit("referenceMarker"), e.exit("reference"), t) : n(r);
	}
} }, li = {
	name: "labelStartImage",
	resolveAll: ai.resolveAll,
	tokenize: function(e, t, n) {
		let r = this;
		return function(t) {
			return e.enter("labelImage"), e.enter("labelImageMarker"), e.consume(t), e.exit("labelImageMarker"), i;
		};
		function i(t) {
			return t === 91 ? (e.enter("labelMarker"), e.consume(t), e.exit("labelMarker"), e.exit("labelImage"), a) : n(t);
		}
		function a(e) {
			/* c8 ignore next 3 */
			return e === 94 && "_hiddenFootnoteSupport" in r.parser.constructs ? n(e) : t(e);
		}
	}
}, ui = {
	name: "labelStartLink",
	resolveAll: ai.resolveAll,
	tokenize: function(e, t, n) {
		let r = this;
		return function(t) {
			return e.enter("labelLink"), e.enter("labelMarker"), e.consume(t), e.exit("labelMarker"), e.exit("labelLink"), i;
		};
		function i(e) {
			/* c8 ignore next 3 */
			return e === 94 && "_hiddenFootnoteSupport" in r.parser.constructs ? n(e) : t(e);
		}
	}
}, di = {
	name: "lineEnding",
	tokenize: function(e, t) {
		return function(n) {
			return e.enter("lineEnding"), e.consume(n), e.exit("lineEnding"), H(e, t, "linePrefix");
		};
	}
}, fi = {
	name: "thematicBreak",
	tokenize: function(e, t, n) {
		let r = 0, i;
		return function(t) {
			return e.enter("thematicBreak"), i = t, a(t);
		};
		function a(a) {
			return a === i ? (e.enter("thematicBreakSequence"), o(a)) : r >= 3 && (a === null || L(a)) ? (e.exit("thematicBreak"), t(a)) : n(a);
		}
		function o(t) {
			return t === i ? (e.consume(t), r++, o) : (e.exit("thematicBreakSequence"), z(t) ? H(e, a, "whitespace")(t) : a(t));
		}
	}
}, U = {
	continuation: { tokenize: function(e, t, n) {
		let r = this;
		return r.containerState._closeFlow = void 0, e.check(fn, function(n) {
			return r.containerState.furtherBlankLines = r.containerState.furtherBlankLines || r.containerState.initialBlankLine, H(e, t, "listItemIndent", r.containerState.size + 1)(n);
		}, function(n) {
			return r.containerState.furtherBlankLines || !z(n) ? (r.containerState.furtherBlankLines = void 0, r.containerState.initialBlankLine = void 0, i(n)) : (r.containerState.furtherBlankLines = void 0, r.containerState.initialBlankLine = void 0, e.attempt(mi, t, i)(n));
		});
		function i(i) {
			return r.containerState._closeFlow = !0, r.interrupt = void 0, H(e, e.attempt(U, t, n), "linePrefix", r.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4)(i);
		}
	} },
	exit: function(e) {
		e.exit(this.containerState.type);
	},
	name: "list",
	tokenize: function(e, t, n) {
		let r = this, i = r.events[r.events.length - 1], a = i && i[1].type === "linePrefix" ? i[2].sliceSerialize(i[1], !0).length : 0, o = 0;
		return function(t) {
			let i = r.containerState.type || (t === 42 || t === 43 || t === 45 ? "listUnordered" : "listOrdered");
			if (i === "listUnordered" ? !r.containerState.marker || t === r.containerState.marker : gt(t)) {
				if (r.containerState.type || (r.containerState.type = i, e.enter(i, { _container: !0 })), i === "listUnordered") return e.enter("listItemPrefix"), t === 42 || t === 45 ? e.check(fi, n, c)(t) : c(t);
				if (!r.interrupt || t === 49) return e.enter("listItemPrefix"), e.enter("listItemValue"), s(t);
			}
			return n(t);
		};
		function s(t) {
			return gt(t) && ++o < 10 ? (e.consume(t), s) : (!r.interrupt || o < 2) && (r.containerState.marker ? t === r.containerState.marker : t === 41 || t === 46) ? (e.exit("listItemValue"), c(t)) : n(t);
		}
		function c(t) {
			return e.enter("listItemMarker"), e.consume(t), e.exit("listItemMarker"), r.containerState.marker = r.containerState.marker || t, e.check(fn, r.interrupt ? n : l, e.attempt(pi, d, u));
		}
		function l(e) {
			return r.containerState.initialBlankLine = !0, a++, d(e);
		}
		function u(t) {
			return z(t) ? (e.enter("listItemPrefixWhitespace"), e.consume(t), e.exit("listItemPrefixWhitespace"), d) : n(t);
		}
		function d(n) {
			return r.containerState.size = a + r.sliceSerialize(e.exit("listItemPrefix"), !0).length, t(n);
		}
	}
}, pi = {
	partial: !0,
	tokenize: function(e, t, n) {
		let r = this;
		return H(e, function(e) {
			let i = r.events[r.events.length - 1];
			return !z(e) && i && i[1].type === "listItemPrefixWhitespace" ? t(e) : n(e);
		}, "listItemPrefixWhitespace", r.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 5);
	}
}, mi = {
	partial: !0,
	tokenize: function(e, t, n) {
		let r = this;
		return H(e, function(e) {
			let i = r.events[r.events.length - 1];
			return i && i[1].type === "listItemIndent" && i[2].sliceSerialize(i[1], !0).length === r.containerState.size ? t(e) : n(e);
		}, "listItemIndent", r.containerState.size + 1);
	}
}, hi = {
	name: "setextUnderline",
	resolveTo: function(e, t) {
		let n = e.length, r, i, a;
		for (; n--;) if (e[n][0] === "enter") {
			if (e[n][1].type === "content") {
				r = n;
				break;
			}
			e[n][1].type === "paragraph" && (i = n);
		} else e[n][1].type === "content" && e.splice(n, 1), !a && e[n][1].type === "definition" && (a = n);
		let o = {
			type: "setextHeading",
			start: { ...e[r][1].start },
			end: { ...e[e.length - 1][1].end }
		};
		return e[i][1].type = "setextHeadingText", a ? (e.splice(i, 0, [
			"enter",
			o,
			t
		]), e.splice(a + 1, 0, [
			"exit",
			e[r][1],
			t
		]), e[r][1].end = { ...e[a][1].end }) : e[r][1] = o, e.push([
			"exit",
			o,
			t
		]), e;
	},
	tokenize: function(e, t, n) {
		let r = this, i;
		return function(t) {
			let o = r.events.length, s;
			for (; o--;) if (r.events[o][1].type !== "lineEnding" && r.events[o][1].type !== "linePrefix" && r.events[o][1].type !== "content") {
				s = r.events[o][1].type === "paragraph";
				break;
			}
			return !r.parser.lazy[r.now().line] && (r.interrupt || s) ? (e.enter("setextHeadingLine"), i = t, function(t) {
				return e.enter("setextHeadingLineSequence"), a(t);
			}(t)) : n(t);
		};
		function a(t) {
			return t === i ? (e.consume(t), a) : (e.exit("setextHeadingLineSequence"), z(t) ? H(e, o, "lineSuffix")(t) : o(t));
		}
		function o(r) {
			return r === null || L(r) ? (e.exit("setextHeadingLine"), t(r)) : n(r);
		}
	}
}, gi = { tokenize: function(e) {
	let t = this, n = e.attempt(fn, function(r) {
		if (r === null) e.consume(r);
		else return e.enter("lineEndingBlank"), e.consume(r), e.exit("lineEndingBlank"), t.currentConstruct = void 0, n;
	}, e.attempt(this.parser.constructs.flowInitial, r, H(e, e.attempt(this.parser.constructs.flow, r, e.attempt(sr, r)), "linePrefix")));
	return n;
	function r(r) {
		if (r === null) e.consume(r);
		else return e.enter("lineEnding"), e.consume(r), e.exit("lineEnding"), t.currentConstruct = void 0, n;
	}
} }, _i = { resolveAll: ra() }, ea = na("string"), ta = na("text");
function na(e) {
	return {
		resolveAll: ra(e === "text" ? ia : void 0),
		tokenize: function(t) {
			let n = this, r = this.parser.constructs[e], i = t.attempt(r, a, o);
			return a;
			function a(e) {
				return c(e) ? i(e) : o(e);
			}
			function o(e) {
				if (e === null) t.consume(e);
				else return t.enter("data"), t.consume(e), s;
			}
			function s(e) {
				return c(e) ? (t.exit("data"), i(e)) : (t.consume(e), s);
			}
			function c(e) {
				if (e === null) return !0;
				let t = r[e], i = -1;
				if (t) for (; ++i < t.length;) {
					let e = t[i];
					if (!e.previous || e.previous.call(n, n.previous)) return !0;
				}
				return !1;
			}
		}
	};
}
function ra(e) {
	return function(t, n) {
		let r = -1, i;
		for (; ++r <= t.length;) i === void 0 ? t[r] && t[r][1].type === "data" && (i = r, r++) : t[r] && t[r][1].type === "data" || (r !== i + 2 && (t[i][1].end = t[r - 1][1].end, t.splice(i + 2, r - i - 2), r = i + 2), i = void 0);
		return e ? e(t, n) : t;
	};
}
function ia(e, t) {
	let n = 0;
	for (; ++n <= e.length;) if ((n === e.length || e[n][1].type === "lineEnding") && e[n - 1][1].type === "data") {
		let r = e[n - 1][1], i = t.sliceStream(r), a = i.length, o = -1, s = 0, c;
		for (; a--;) {
			let e = i[a];
			if (typeof e == "string") {
				for (o = e.length; e.charCodeAt(o - 1) === 32;) s++, o--;
				if (o) break;
				o = -1;
			} else if (e === -2) c = !0, s++;
			else if (e !== -1) {
				a++;
				break;
			}
		}
		if (t._contentTypeTextTrailing && n === e.length && (s = 0), s) {
			let i = {
				type: n === e.length || c || s < 2 ? "lineSuffix" : "hardBreakTrailing",
				start: {
					_bufferIndex: a ? o : r.start._bufferIndex + o,
					_index: r.start._index + a,
					line: r.end.line,
					column: r.end.column - s,
					offset: r.end.offset - s
				},
				end: { ...r.end }
			};
			r.end = { ...i.start }, r.start.offset === r.end.offset ? Object.assign(r, i) : (e.splice(n, 0, [
				"enter",
				i,
				t
			], [
				"exit",
				i,
				t
			]), n += 2);
		}
		n++;
	}
	return e;
}
// ../../node_modules/micromark/lib/constructs.js
var aa = /* @__PURE__ */ e({
	attentionMarkers: () => pa,
	contentInitial: () => sa,
	disable: () => ma,
	document: () => oa,
	flow: () => la,
	flowInitial: () => ca,
	insideSpan: () => fa,
	string: () => ua,
	text: () => da
}), oa = {
	42: U,
	43: U,
	45: U,
	48: U,
	49: U,
	50: U,
	51: U,
	52: U,
	53: U,
	54: U,
	55: U,
	56: U,
	57: U,
	62: pn
}, sa = { 91: pr }, ca = {
	[-2]: er,
	[-1]: er,
	32: er
}, la = {
	35: gr,
	42: fi,
	45: [hi, fi],
	60: ti,
	61: hi,
	95: fi,
	96: _n,
	126: _n
}, ua = {
	38: hn,
	92: mn
}, da = {
	[-5]: di,
	[-4]: di,
	[-3]: di,
	33: li,
	38: hn,
	42: ln,
	60: [dn, ii],
	91: ui,
	92: [hr, mn],
	93: ai,
	95: ln,
	96: nr
}, fa = { null: [ln, _i] }, pa = { null: [42, 95] }, ma = { null: [] };
// ../../node_modules/micromark/lib/create-tokenizer.js
function ha(e, t, n) {
	let r = {
		_bufferIndex: -1,
		_index: 0,
		line: n && n.line || 1,
		column: n && n.column || 1,
		offset: n && n.offset || 0
	}, i = {}, a = [], o = [], s = [], c = {
		attempt: g(function(e, t) {
			_(e, t.from);
		}),
		check: g(h),
		consume: function(e) {
			L(e) ? (r.line++, r.column = 1, r.offset += e === -3 ? 2 : 1, v()) : e !== -1 && (r.column++, r.offset++), r._bufferIndex < 0 ? r._index++ : (r._bufferIndex++, r._bufferIndex === o[r._index].length && (r._bufferIndex = -1, r._index++)), l.previous = e;
		},
		enter: function(e, t) {
			let n = t || {};
			return n.type = e, n.start = f(), l.events.push([
				"enter",
				n,
				l
			]), s.push(n), n;
		},
		exit: function(e) {
			let t = s.pop();
			return t.end = f(), l.events.push([
				"exit",
				t,
				l
			]), t;
		},
		interrupt: g(h, { interrupt: !0 })
	}, l = {
		code: null,
		containerState: {},
		defineSkip: function(e) {
			i[e.line] = e.column, v();
		},
		events: [],
		now: f,
		parser: e,
		previous: null,
		sliceSerialize: function(e, t) {
			return _a(d(e), t);
		},
		sliceStream: d,
		write: function(e) {
			return o = N(o, e), p(), o[o.length - 1] === null ? (_(t, 0), l.events = cn(a, l.events, l), l.events) : [];
		}
	}, u = t.tokenize.call(l, c);
	return t.resolveAll && a.push(t), l;
	function d(e) {
		return ga(o, e);
	}
	function f() {
		let { _bufferIndex: e, _index: t, line: n, column: i, offset: a } = r;
		return {
			_bufferIndex: e,
			_index: t,
			line: n,
			column: i,
			offset: a
		};
	}
	function p() {
		let e;
		for (; r._index < o.length;) {
			let t = o[r._index];
			if (typeof t == "string") for (e = r._index, r._bufferIndex < 0 && (r._bufferIndex = 0); r._index === e && r._bufferIndex < t.length;) m(t.charCodeAt(r._bufferIndex));
			else m(t);
		}
	}
	function m(e) {
		u = u(e);
	}
	function h(e, t) {
		t.restore();
	}
	function g(e, t) {
		return function(n, i, a) {
			let o, u, d, p;
			return Array.isArray(n) ? m(n) : "tokenize" in n ? m([n]) : function(e) {
				return function(t) {
					let n = t !== null && e[t], r = t !== null && e.null;
					return m([...Array.isArray(n) ? n : n ? [n] : [], ...Array.isArray(r) ? r : r ? [r] : []])(t);
				};
			}(n);
			function m(e) {
				return o = e, u = 0, e.length === 0 ? a : h(e[u]);
			}
			function h(e) {
				return function(n) {
					return p = function() {
						let e = f(), t = l.previous, n = l.currentConstruct, i = l.events.length, a = Array.from(s);
						return {
							from: i,
							restore: function() {
								r = e, l.previous = t, l.currentConstruct = n, l.events.length = i, s = a, v();
							}
						};
					}(), d = e, e.partial || (l.currentConstruct = e), e.name && l.parser.constructs.disable.null.includes(e.name) ? _(n) : e.tokenize.call(t ? Object.assign(Object.create(l), t) : l, c, g, _)(n);
				};
			}
			function g(t) {
				return e(d, p), i;
			}
			function _(e) {
				return p.restore(), ++u < o.length ? h(o[u]) : a;
			}
		};
	}
	function _(e, t) {
		e.resolveAll && !a.includes(e) && a.push(e), e.resolve && M(l.events, t, l.events.length - t, e.resolve(l.events.slice(t), l)), e.resolveTo && (l.events = e.resolveTo(l.events, l));
	}
	function v() {
		r.line in i && r.column < 2 && (r.column = i[r.line], r.offset += i[r.line] - 1);
	}
}
function ga(e, t) {
	let n = t.start._index, r = t.start._bufferIndex, i = t.end._index, a = t.end._bufferIndex, o;
	if (n === i) o = [e[n].slice(r, a)];
	else {
		if (o = e.slice(n, i), r > -1) {
			let e = o[0];
			typeof e == "string" ? o[0] = e.slice(r) : o.shift();
		}
		a > 0 && o.push(e[i].slice(0, a));
	}
	return o;
}
function _a(e, t) {
	let n = -1, r = [], i;
	for (; ++n < e.length;) {
		let a = e[n], o;
		if (typeof a == "string") o = a;
		else switch (a) {
			case -5:
				o = "\r";
				break;
			case -4:
				o = "\n";
				break;
			case -3:
				o = "\r\n";
				break;
			case -2:
				o = t ? " " : "	";
				break;
			case -1:
				if (!t && i) continue;
				o = " ";
				break;
			default: o = String.fromCharCode(a);
		}
		i = a === -2, r.push(o);
	}
	return r.join("");
}
// ../../node_modules/micromark/lib/parse.js
function eo(e) {
	let t = {
		constructs: ut([aa, ...(e || {}).extensions || []]),
		content: n(rn),
		defined: [],
		document: n(an),
		flow: n(gi),
		lazy: {},
		string: n(ea),
		text: n(ta)
	};
	return t;
	function n(e) {
		return function(n) {
			return ha(t, e, n);
		};
	}
}
// ../../node_modules/micromark/lib/preprocess.js
var to = /[\0\t\n\r]/g;
function no() {
	let e = 1, t = "", n = !0, r;
	return function(i, a, o) {
		let s = [], c, l, u, d, f;
		for (i = t + (typeof i == "string" ? i.toString() : new TextDecoder(a || void 0).decode(i)), u = 0, t = "", n &&= (i.charCodeAt(0) === 65279 && u++, void 0); u < i.length;) {
			if (to.lastIndex = u, c = to.exec(i), d = c && c.index !== void 0 ? c.index : i.length, f = i.charCodeAt(d), !c) {
				t = i.slice(u);
				break;
			}
			if (f === 10 && u === d && r) s.push(-3), r = void 0;
			else switch (r &&= (s.push(-5), void 0), u < d && (s.push(i.slice(u, d)), e += d - u), f) {
				case 0:
					s.push(65533), e++;
					break;
				case 9:
					for (l = Math.ceil(e / 4) * 4, s.push(-2); e++ < l;) s.push(-1);
					break;
				case 10:
					s.push(-4), e = 1;
					break;
				default: r = !0, e = 1;
			}
			u = d + 1;
		}
		return o && (r && s.push(-5), t && s.push(t), s.push(null)), s;
	};
}
// ../../node_modules/micromark-util-decode-string/index.js
var ro = /\\([!-/:-@[-`{-~])|&(#(?:\d{1,7}|x[\da-f]{1,6})|[\da-z]{1,31});/gi;
function io(e) {
	return e.replace(ro, ao);
}
function ao(e, t, n) {
	if (t) return t;
	if (n.charCodeAt(0) === 35) {
		let e = n.charCodeAt(1), t = e === 120 || e === 88;
		return pt(n.slice(t ? 2 : 1), t ? 16 : 10);
	}
	return ct(n) || e;
}
// ../../node_modules/mdast-util-from-markdown/lib/index.js
var oo = {}.hasOwnProperty;
function so(e, t, n) {
	return typeof t != "string" && (n = t, t = void 0), co(n)(function(e) {
		for (; !ar(e););
		return e;
	}(eo(n).document().write(no()(e, t, !0))));
}
function co(e) {
	let t = {
		transforms: [],
		canContainEols: [
			"emphasis",
			"fragment",
			"heading",
			"paragraph",
			"strong"
		],
		enter: {
			autolink: i(v),
			autolinkProtocol: u,
			autolinkEmail: u,
			atxHeading: i(h),
			blockQuote: i(function() {
				return {
					type: "blockquote",
					children: []
				};
			}),
			characterEscape: u,
			characterReference: u,
			codeFenced: i(m),
			codeFencedFenceInfo: a,
			codeFencedFenceMeta: a,
			codeIndented: i(m, a),
			codeText: i(function() {
				return {
					type: "inlineCode",
					value: ""
				};
			}, a),
			codeTextData: u,
			data: u,
			codeFlowValue: u,
			definition: i(function() {
				return {
					type: "definition",
					identifier: "",
					label: null,
					title: null,
					url: ""
				};
			}),
			definitionDestinationString: a,
			definitionLabelString: a,
			definitionTitleString: a,
			emphasis: i(function() {
				return {
					type: "emphasis",
					children: []
				};
			}),
			hardBreakEscape: i(g),
			hardBreakTrailing: i(g),
			htmlFlow: i(_, a),
			htmlFlowData: u,
			htmlText: i(_, a),
			htmlTextData: u,
			image: i(function() {
				return {
					type: "image",
					title: null,
					url: "",
					alt: null
				};
			}),
			label: a,
			link: i(v),
			listItem: i(function(e) {
				return {
					type: "listItem",
					spread: e._spread,
					checked: null,
					children: []
				};
			}),
			listItemValue: function(e) {
				if (this.data.expectingFirstListItemValue) {
					let t = this.stack[this.stack.length - 2];
					t.start = Number.parseInt(this.sliceSerialize(e), 10), this.data.expectingFirstListItemValue = void 0;
				}
			},
			listOrdered: i(y, function() {
				this.data.expectingFirstListItemValue = !0;
			}),
			listUnordered: i(y),
			paragraph: i(function() {
				return {
					type: "paragraph",
					children: []
				};
			}),
			reference: function() {
				this.data.referenceType = "collapsed";
			},
			referenceString: a,
			resourceDestinationString: a,
			resourceTitleString: a,
			setextHeading: i(h),
			strong: i(function() {
				return {
					type: "strong",
					children: []
				};
			}),
			thematicBreak: i(function() {
				return { type: "thematicBreak" };
			})
		},
		exit: {
			atxHeading: s(),
			atxHeadingSequence: function(e) {
				let t = this.stack[this.stack.length - 1];
				t.depth ||= this.sliceSerialize(e).length;
			},
			autolink: s(),
			autolinkEmail: function(e) {
				d.call(this, e);
				let t = this.stack[this.stack.length - 1];
				t.url = "mailto:" + this.sliceSerialize(e);
			},
			autolinkProtocol: function(e) {
				d.call(this, e);
				let t = this.stack[this.stack.length - 1];
				t.url = this.sliceSerialize(e);
			},
			blockQuote: s(),
			characterEscapeValue: d,
			characterReferenceMarkerHexadecimal: p,
			characterReferenceMarkerNumeric: p,
			characterReferenceValue: function(e) {
				let t = this.sliceSerialize(e), n = this.data.characterReferenceType, r;
				n ? (r = pt(t, n === "characterReferenceMarkerNumeric" ? 10 : 16), this.data.characterReferenceType = void 0) : r = ct(t);
				let i = this.stack[this.stack.length - 1];
				i.value += r;
			},
			characterReference: function(e) {
				let t = this.stack.pop();
				t.position.end = W(e.end);
			},
			codeFenced: s(function() {
				let e = this.resume(), t = this.stack[this.stack.length - 1];
				t.value = e.replace(/^(\r?\n|\r)|(\r?\n|\r)$/g, ""), this.data.flowCodeInside = void 0;
			}),
			codeFencedFence: function() {
				this.data.flowCodeInside || (this.buffer(), this.data.flowCodeInside = !0);
			},
			codeFencedFenceInfo: function() {
				let e = this.resume(), t = this.stack[this.stack.length - 1];
				t.lang = e;
			},
			codeFencedFenceMeta: function() {
				let e = this.resume(), t = this.stack[this.stack.length - 1];
				t.meta = e;
			},
			codeFlowValue: d,
			codeIndented: s(function() {
				let e = this.resume(), t = this.stack[this.stack.length - 1];
				t.value = e.replace(/(\r?\n|\r)$/g, "");
			}),
			codeText: s(function() {
				let e = this.resume(), t = this.stack[this.stack.length - 1];
				t.value = e;
			}),
			codeTextData: d,
			data: d,
			definition: s(),
			definitionDestinationString: function() {
				let e = this.resume(), t = this.stack[this.stack.length - 1];
				t.url = e;
			},
			definitionLabelString: function(e) {
				let t = this.resume(), n = this.stack[this.stack.length - 1];
				n.label = t, n.identifier = P(this.sliceSerialize(e)).toLowerCase();
			},
			definitionTitleString: function() {
				let e = this.resume(), t = this.stack[this.stack.length - 1];
				t.title = e;
			},
			emphasis: s(),
			hardBreakEscape: s(f),
			hardBreakTrailing: s(f),
			htmlFlow: s(function() {
				let e = this.resume(), t = this.stack[this.stack.length - 1];
				t.value = e;
			}),
			htmlFlowData: d,
			htmlText: s(function() {
				let e = this.resume(), t = this.stack[this.stack.length - 1];
				t.value = e;
			}),
			htmlTextData: d,
			image: s(function() {
				let e = this.stack[this.stack.length - 1];
				if (this.data.inReference) {
					let t = this.data.referenceType || "shortcut";
					e.type += "Reference", e.referenceType = t, delete e.url, delete e.title;
				} else delete e.identifier, delete e.label;
				this.data.referenceType = void 0;
			}),
			label: function() {
				let e = this.stack[this.stack.length - 1], t = this.resume(), n = this.stack[this.stack.length - 1];
				this.data.inReference = !0, n.type === "link" ? n.children = e.children : n.alt = t;
			},
			labelText: function(e) {
				let t = this.sliceSerialize(e), n = this.stack[this.stack.length - 2];
				n.label = io(t), n.identifier = P(t).toLowerCase();
			},
			lineEnding: function(e) {
				let n = this.stack[this.stack.length - 1];
				if (this.data.atHardBreak) {
					let t = n.children[n.children.length - 1];
					t.position.end = W(e.end), this.data.atHardBreak = void 0;
				} else !this.data.setextHeadingSlurpLineEnding && t.canContainEols.includes(n.type) && (u.call(this, e), d.call(this, e));
			},
			link: s(function() {
				let e = this.stack[this.stack.length - 1];
				if (this.data.inReference) {
					let t = this.data.referenceType || "shortcut";
					e.type += "Reference", e.referenceType = t, delete e.url, delete e.title;
				} else delete e.identifier, delete e.label;
				this.data.referenceType = void 0;
			}),
			listItem: s(),
			listOrdered: s(),
			listUnordered: s(),
			paragraph: s(),
			referenceString: function(e) {
				let t = this.resume(), n = this.stack[this.stack.length - 1];
				n.label = t, n.identifier = P(this.sliceSerialize(e)).toLowerCase(), this.data.referenceType = "full";
			},
			resourceDestinationString: function() {
				let e = this.resume(), t = this.stack[this.stack.length - 1];
				t.url = e;
			},
			resourceTitleString: function() {
				let e = this.resume(), t = this.stack[this.stack.length - 1];
				t.title = e;
			},
			resource: function() {
				this.data.inReference = void 0;
			},
			setextHeading: s(function() {
				this.data.setextHeadingSlurpLineEnding = void 0;
			}),
			setextHeadingLineSequence: function(e) {
				let t = this.stack[this.stack.length - 1];
				t.depth = this.sliceSerialize(e).codePointAt(0) === 61 ? 1 : 2;
			},
			setextHeadingText: function() {
				this.data.setextHeadingSlurpLineEnding = !0;
			},
			strong: s(),
			thematicBreak: s()
		}
	};
	lo(t, (e || {}).mdastExtensions || []);
	let n = {};
	return function(e) {
		let i = {
			type: "root",
			children: []
		}, s = {
			stack: [i],
			tokenStack: [],
			config: t,
			enter: o,
			exit: c,
			buffer: a,
			resume: l,
			data: n
		}, u = [], d = -1;
		for (; ++d < e.length;) (e[d][1].type === "listOrdered" || e[d][1].type === "listUnordered") && (e[d][0] === "enter" ? u.push(d) : d = r(e, u.pop(), d));
		for (d = -1; ++d < e.length;) {
			let n = t[e[d][0]];
			oo.call(n, e[d][1].type) && n[e[d][1].type].call(Object.assign({ sliceSerialize: e[d][2].sliceSerialize }, s), e[d][1]);
		}
		if (s.tokenStack.length > 0) {
			let e = s.tokenStack[s.tokenStack.length - 1];
			(e[1] || fo).call(s, void 0, e[0]);
		}
		for (i.position = {
			start: W(e.length > 0 ? e[0][1].start : {
				line: 1,
				column: 1,
				offset: 0
			}),
			end: W(e.length > 0 ? e[e.length - 2][1].end : {
				line: 1,
				column: 1,
				offset: 0
			})
		}, d = -1; ++d < t.transforms.length;) i = t.transforms[d](i) || i;
		return i;
	};
	function r(e, t, n) {
		let r = t - 1, i = -1, a = !1, o, s, c, l;
		for (; ++r <= n;) {
			let t = e[r];
			switch (t[1].type) {
				case "listUnordered":
				case "listOrdered":
				case "blockQuote":
					t[0] === "enter" ? i++ : i--, l = void 0;
					break;
				case "lineEndingBlank":
					t[0] === "enter" && (o && !l && !i && !c && (c = r), l = void 0);
					break;
				case "linePrefix":
				case "listItemValue":
				case "listItemMarker":
				case "listItemPrefix":
				case "listItemPrefixWhitespace": break;
				default: l = void 0;
			}
			if (!i && t[0] === "enter" && t[1].type === "listItemPrefix" || i === -1 && t[0] === "exit" && (t[1].type === "listUnordered" || t[1].type === "listOrdered")) {
				if (o) {
					let i = r;
					for (s = void 0; i--;) {
						let t = e[i];
						if (t[1].type === "lineEnding" || t[1].type === "lineEndingBlank") {
							if (t[0] === "exit") continue;
							s && (e[s][1].type = "lineEndingBlank", a = !0), t[1].type = "lineEnding", s = i;
						} else if (t[1].type !== "linePrefix" && t[1].type !== "blockQuotePrefix" && t[1].type !== "blockQuotePrefixWhitespace" && t[1].type !== "blockQuoteMarker" && t[1].type !== "listItemIndent") break;
					}
					c && (!s || c < s) && (o._spread = !0), o.end = Object.assign({}, s ? e[s][1].start : t[1].end), e.splice(s || r, 0, [
						"exit",
						o,
						t[2]
					]), r++, n++;
				}
				if (t[1].type === "listItemPrefix") {
					let i = {
						type: "listItem",
						_spread: !1,
						start: Object.assign({}, t[1].start),
						end: void 0
					};
					o = i, e.splice(r, 0, [
						"enter",
						i,
						t[2]
					]), r++, n++, c = void 0, l = !0;
				}
			}
		}
		return e[t][1]._spread = a, n;
	}
	function i(e, t) {
		return function(n) {
			o.call(this, e(n), n), t && t.call(this, n);
		};
	}
	function a() {
		this.stack.push({
			type: "fragment",
			children: []
		});
	}
	function o(e, t, n) {
		this.stack[this.stack.length - 1].children.push(e), this.stack.push(e), this.tokenStack.push([t, n || void 0]), e.position = {
			start: W(t.start),
			end: void 0
		};
	}
	function s(e) {
		return function(t) {
			e && e.call(this, t), c.call(this, t);
		};
	}
	function c(e, t) {
		let n = this.stack.pop(), r = this.tokenStack.pop();
		if (r) r[0].type !== e.type && (t ? t.call(this, e, r[0]) : (r[1] || fo).call(this, e, r[0]));
		else throw Error("Cannot close `" + e.type + "` (" + C({
			start: e.start,
			end: e.end
		}) + "): it’s not open");
		n.position.end = W(e.end);
	}
	function l() {
		return it(this.stack.pop());
	}
	function u(e) {
		let t = this.stack[this.stack.length - 1].children, n = t[t.length - 1];
		n && n.type === "text" || (n = {
			type: "text",
			value: ""
		}, n.position = {
			start: W(e.start),
			end: void 0
		}, t.push(n)), this.stack.push(n);
	}
	function d(e) {
		let t = this.stack.pop();
		t.value += this.sliceSerialize(e), t.position.end = W(e.end);
	}
	function f() {
		this.data.atHardBreak = !0;
	}
	function p(e) {
		this.data.characterReferenceType = e.type;
	}
	function m() {
		return {
			type: "code",
			lang: null,
			meta: null,
			value: ""
		};
	}
	function h() {
		return {
			type: "heading",
			depth: 0,
			children: []
		};
	}
	function g() {
		return { type: "break" };
	}
	function _() {
		return {
			type: "html",
			value: ""
		};
	}
	function v() {
		return {
			type: "link",
			title: null,
			url: "",
			children: []
		};
	}
	function y(e) {
		return {
			type: "list",
			ordered: e.type === "listOrdered",
			start: null,
			spread: e._spread,
			children: []
		};
	}
}
function W(e) {
	return {
		line: e.line,
		column: e.column,
		offset: e.offset
	};
}
function lo(e, t) {
	let n = -1;
	for (; ++n < t.length;) {
		let r = t[n];
		Array.isArray(r) ? lo(e, r) : uo(e, r);
	}
}
function uo(e, t) {
	let n;
	for (n in t) if (oo.call(t, n)) switch (n) {
		case "canContainEols":
		case "transforms": {
			let r = t[n];
			r && e[n].push(...r);
			break;
		}
		case "enter":
		case "exit": {
			let r = t[n];
			r && Object.assign(e[n], r);
		}
	}
}
function fo(e, t) {
	throw Error(e ? "Cannot close `" + e.type + "` (" + C({
		start: e.start,
		end: e.end
	}) + "): a different token (`" + t.type + "`, " + C({
		start: t.start,
		end: t.end
	}) + ") is open" : "Cannot close document, a token (`" + t.type + "`, " + C({
		start: t.start,
		end: t.end
	}) + ") is still open");
}
// ../../node_modules/remark-parse/lib/index.js
function po(e) {
	let t = this;
	t.parser = function(n) {
		return so(n, {
			...t.data("settings"),
			...e,
			extensions: t.data("micromarkExtensions") || [],
			mdastExtensions: t.data("fromMarkdownExtensions") || []
		});
	};
}
// ../../node_modules/ccount/index.js
function mo(e, t) {
	let n = String(e);
	if (typeof t != "string") throw TypeError("Expected character");
	let r = 0, i = n.indexOf(t);
	for (; i !== -1;) r++, i = n.indexOf(t, i + t.length);
	return r;
}
// ../../node_modules/unist-util-is/lib/index.js
var ho = (function(e) {
	if (e == null) return ts;
	if (typeof e == "function") return es(e);
	if (typeof e == "object") return Array.isArray(e) ? go(e) : _o(e);
	if (typeof e == "string") return function(e) {
		return es(function(t) {
			return t && t.type === e;
		});
	}(e);
	throw Error("Expected function, string, or object as test");
});
function go(e) {
	let t = [], n = -1;
	for (; ++n < e.length;) t[n] = ho(e[n]);
	return es(function(...e) {
		let n = -1;
		for (; ++n < t.length;) if (t[n].apply(this, e)) return !0;
		return !1;
	});
}
function _o(e) {
	let t = e;
	return es(function(n) {
		let r = n, i;
		for (i in e) if (r[i] !== t[i]) return !1;
		return !0;
	});
}
function es(e) {
	return function(t, n, r) {
		return !!(typeof t == "object" && t && "type" in t && e.call(this, t, typeof n == "number" ? n : void 0, r || void 0));
	};
}
function ts() {
	return !0;
}
// ../../node_modules/unist-util-visit-parents/lib/index.js
var ns = [];
function rs(e, t, n, r) {
	let i;
	typeof t == "function" && typeof n != "function" ? (r = n, n = t) : i = t;
	let a = ho(i), o = r ? -1 : 1;
	s(e, void 0, [])();
	function s(e, i, c) {
		let l = e && typeof e == "object" ? e : {};
		if (typeof l.type == "string") {
			let t = typeof l.tagName == "string" ? l.tagName : typeof l.name == "string" ? l.name : void 0;
			Object.defineProperty(u, "name", { value: "node (" + (e.type + (t ? "<" + t + ">" : "")) + ")" });
		}
		return u;
		function u() {
			var l;
			let u = ns, d, f, p;
			if ((!t || a(e, i, c[c.length - 1] || void 0)) && (u = (l = n(e, c), Array.isArray(l) ? l : typeof l == "number" ? [!0, l] : l == null ? ns : [l]))[0] === !1) return u;
			if ("children" in e && e.children) {
				let t = e;
				if (t.children && u[0] !== "skip") for (f = (r ? t.children.length : -1) + o, p = c.concat(t); f > -1 && f < t.children.length;) {
					if ((d = s(t.children[f], f, p)())[0] === !1) return d;
					f = typeof d[1] == "number" ? d[1] : f + o;
				}
			}
			return u;
		}
	}
}
// ../../node_modules/mdast-util-find-and-replace/lib/index.js
function is(e, t, n) {
	let r = ho((n || {}).ignore || []), i = as(t), a = -1;
	for (; ++a < i.length;) rs(e, "text", o);
	function o(e, t) {
		let n = -1, i;
		for (; ++n < t.length;) {
			let e = t[n], a = i ? i.children : void 0;
			if (r(e, a ? a.indexOf(e) : void 0, i)) return;
			i = e;
		}
		if (i) return s(e, t);
	}
	function s(e, t) {
		let n = t[t.length - 1], r = i[a][0], o = i[a][1], s = 0, c = n.children.indexOf(e), l = !1, u = [];
		r.lastIndex = 0;
		let d = r.exec(e.value);
		for (; d;) {
			let n = d.index, i = {
				index: d.index,
				input: d.input,
				stack: [...t, e]
			}, a = o(...d, i);
			if (typeof a == "string" && (a = a.length > 0 ? {
				type: "text",
				value: a
			} : void 0), a === !1 ? r.lastIndex = n + 1 : (s !== n && u.push({
				type: "text",
				value: e.value.slice(s, n)
			}), Array.isArray(a) ? u.push(...a) : a && u.push(a), s = n + d[0].length, l = !0), !r.global) break;
			d = r.exec(e.value);
		}
		return l ? (s < e.value.length && u.push({
			type: "text",
			value: e.value.slice(s)
		}), n.children.splice(c, 1, ...u)) : u = [e], c + u.length;
	}
}
function as(e) {
	let t = [];
	if (!Array.isArray(e)) throw TypeError("Expected find and replace tuple or list of tuples");
	let n = !e[0] || Array.isArray(e[0]) ? e : [e], r = -1;
	for (; ++r < n.length;) {
		let e = n[r];
		t.push([os(e[0]), ss(e[1])]);
	}
	return t;
}
function os(e) {
	return typeof e == "string" ? new RegExp(function(e) {
		if (typeof e != "string") throw TypeError("Expected a string");
		return e.replace(/[|\\{}()[\]^$+*?.]/g, "\\$&").replace(/-/g, "\\x2d");
	}(e), "g") : e;
}
function ss(e) {
	return typeof e == "function" ? e : function() {
		return e;
	};
}
// ../../node_modules/mdast-util-gfm-autolink-literal/lib/index.js
var cs = "phrasing", ls = [
	"autolink",
	"link",
	"image",
	"label"
];
function us(e) {
	this.enter({
		type: "link",
		title: null,
		url: "",
		children: []
	}, e);
}
function ds(e) {
	this.config.enter.autolinkProtocol.call(this, e);
}
function fs(e) {
	this.config.exit.autolinkProtocol.call(this, e);
}
function ps(e) {
	this.config.exit.data.call(this, e);
	let t = this.stack[this.stack.length - 1];
	t.type, t.url = "http://" + this.sliceSerialize(e);
}
function ms(e) {
	this.config.exit.autolinkEmail.call(this, e);
}
function hs(e) {
	this.exit(e);
}
function gs(e) {
	is(e, [[/(https?:\/\/|www(?=\.))([-.\w]+)([^ \t\r\n]*)/gi, _s], [/(?<=^|\s|\p{P}|\p{S})([-.\w+]+)@([-\w]+(?:\.[-\w]+)+)/gu, ec]], { ignore: ["link", "linkReference"] });
}
function _s(e, t, n, r, i) {
	let a = "";
	if (!rc(i) || (/^w/i.test(t) && (n = t + n, t = "", a = "http://"), !tc(n))) return !1;
	let o = nc(n + r);
	if (!o[0]) return !1;
	let s = {
		type: "link",
		title: null,
		url: a + t + o[0],
		children: [{
			type: "text",
			value: t + o[0]
		}]
	};
	return o[1] ? [s, {
		type: "text",
		value: o[1]
	}] : s;
}
function ec(e, t, n, r) {
	return !rc(r, !0) || /[-\d_]$/.test(n) ? !1 : {
		type: "link",
		title: null,
		url: "mailto:" + t + "@" + n,
		children: [{
			type: "text",
			value: t + "@" + n
		}]
	};
}
function tc(e) {
	let t = e.split(".");
	return !(t.length < 2 || t[t.length - 1] && (/_/.test(t[t.length - 1]) || !/[a-zA-Z\d]/.test(t[t.length - 1])) || t[t.length - 2] && (/_/.test(t[t.length - 2]) || !/[a-zA-Z\d]/.test(t[t.length - 2])));
}
function nc(e) {
	let t = /[!"&'),.:;<>?\]}]+$/.exec(e);
	if (!t) return [e, void 0];
	e = e.slice(0, t.index);
	let n = t[0], r = n.indexOf(")"), i = mo(e, "("), a = mo(e, ")");
	for (; r !== -1 && i > a;) e += n.slice(0, r + 1), n = n.slice(r + 1), r = n.indexOf(")"), a++;
	return [e, n];
}
function rc(e, t) {
	let n = e.input.charCodeAt(e.index - 1);
	return (e.index === 0 || B(n) || tn(n)) && (!t || n !== 47);
}
// ../../node_modules/mdast-util-gfm-footnote/lib/index.js
fc.peek = function() {
	return "[";
};
function ic() {
	this.buffer();
}
function ac(e) {
	this.enter({
		type: "footnoteReference",
		identifier: "",
		label: ""
	}, e);
}
function oc() {
	this.buffer();
}
function sc(e) {
	this.enter({
		type: "footnoteDefinition",
		identifier: "",
		label: "",
		children: []
	}, e);
}
function cc(e) {
	let t = this.resume(), n = this.stack[this.stack.length - 1];
	n.type, n.identifier = P(this.sliceSerialize(e)).toLowerCase(), n.label = t;
}
function lc(e) {
	this.exit(e);
}
function uc(e) {
	let t = this.resume(), n = this.stack[this.stack.length - 1];
	n.type, n.identifier = P(this.sliceSerialize(e)).toLowerCase(), n.label = t;
}
function dc(e) {
	this.exit(e);
}
function fc(e, t, n, r) {
	let i = n.createTracker(r), a = i.move("[^"), o = n.enter("footnoteReference"), s = n.enter("reference");
	return a += i.move(n.safe(n.associationId(e), {
		after: "]",
		before: a
	})), s(), o(), a += i.move("]");
}
function pc(e) {
	let t = !1;
	return e && e.firstLineBlank && (t = !0), {
		handlers: {
			footnoteDefinition: function(e, n, r, i) {
				let a = r.createTracker(i), o = a.move("[^"), s = r.enter("footnoteDefinition"), c = r.enter("label");
				return o += a.move(r.safe(r.associationId(e), {
					before: o,
					after: "]"
				})), c(), o += a.move("]:"), e.children && e.children.length > 0 && (a.shift(4), o += a.move((t ? "\n" : " ") + r.indentLines(r.containerFlow(e, a.current()), t ? hc : mc))), s(), o;
			},
			footnoteReference: fc
		},
		unsafe: [{
			character: "[",
			inConstruct: [
				"label",
				"phrasing",
				"reference"
			]
		}]
	};
}
function mc(e, t, n) {
	return t === 0 ? e : hc(e, t, n);
}
function hc(e, t, n) {
	return (n ? "" : "    ") + e;
}
// ../../node_modules/mdast-util-gfm-strikethrough/lib/index.js
var gc = [
	"autolink",
	"destinationLiteral",
	"destinationRaw",
	"reference",
	"titleQuote",
	"titleApostrophe"
];
tl.peek = function() {
	return "~";
};
function _c(e) {
	this.enter({
		type: "delete",
		children: []
	}, e);
}
function el(e) {
	this.exit(e);
}
function tl(e, t, n, r) {
	let i = n.createTracker(r), a = n.enter("strikethrough"), o = i.move("~~");
	return o += n.containerPhrasing(e, {
		...i.current(),
		before: o,
		after: "~"
	}), o += i.move("~~"), a(), o;
}
// ../../node_modules/markdown-table/index.js
function nl(e) {
	return e.length;
}
function rl(e, t) {
	let n = t || {}, r = (n.align || []).concat(), i = n.stringLength || nl, a = [], o = [], s = [], c = [], l = 0, u = -1;
	for (; ++u < e.length;) {
		let t = [], r = [], a = -1;
		for (e[u].length > l && (l = e[u].length); ++a < e[u].length;) {
			let o = il(e[u][a]);
			if (n.alignDelimiters !== !1) {
				let e = i(o);
				r[a] = e, (c[a] === void 0 || e > c[a]) && (c[a] = e);
			}
			t.push(o);
		}
		o[u] = t, s[u] = r;
	}
	let d = -1;
	if (typeof r == "object" && "length" in r) for (; ++d < l;) a[d] = al(r[d]);
	else {
		let e = al(r);
		for (; ++d < l;) a[d] = e;
	}
	d = -1;
	let f = [], p = [];
	for (; ++d < l;) {
		let e = a[d], t = "", r = "";
		e === 99 ? (t = ":", r = ":") : e === 108 ? t = ":" : e === 114 && (r = ":");
		let i = n.alignDelimiters === !1 ? 1 : Math.max(1, c[d] - t.length - r.length), o = t + "-".repeat(i) + r;
		n.alignDelimiters !== !1 && ((i = t.length + i + r.length) > c[d] && (c[d] = i), p[d] = i), f[d] = o;
	}
	o.splice(1, 0, f), s.splice(1, 0, p), u = -1;
	let m = [];
	for (; ++u < o.length;) {
		let e = o[u], t = s[u];
		d = -1;
		let r = [];
		for (; ++d < l;) {
			let i = e[d] || "", o = "", s = "";
			if (n.alignDelimiters !== !1) {
				let e = c[d] - (t[d] || 0), n = a[d];
				n === 114 ? o = " ".repeat(e) : n === 99 ? e % 2 ? (o = " ".repeat(e / 2 + .5), s = " ".repeat(e / 2 - .5)) : (o = " ".repeat(e / 2), s = o) : s = " ".repeat(e);
			}
			n.delimiterStart !== !1 && !d && r.push("|"), n.padding === !1 || n.alignDelimiters === !1 && i === "" || n.delimiterStart === !1 && !d || r.push(" "), n.alignDelimiters !== !1 && r.push(o), r.push(i), n.alignDelimiters !== !1 && r.push(s), n.padding !== !1 && r.push(" "), (n.delimiterEnd !== !1 || d !== l - 1) && r.push("|");
		}
		m.push(n.delimiterEnd === !1 ? r.join("").replace(/ +$/, "") : r.join(""));
	}
	return m.join("\n");
}
function il(e) {
	return e == null ? "" : String(e);
}
function al(e) {
	let t = typeof e == "string" ? e.codePointAt(0) : 0;
	return t === 67 || t === 99 ? 99 : t === 76 || t === 108 ? 108 : t === 82 || t === 114 ? 114 : 0;
}
function ol(e, t, n) {
	return ">" + (n ? "" : " ") + e;
}
// ../../node_modules/mdast-util-to-markdown/lib/util/pattern-in-scope.js
function sl(e, t) {
	return cl(e, t.inConstruct, !0) && !cl(e, t.notInConstruct, !1);
}
function cl(e, t, n) {
	if (typeof t == "string" && (t = [t]), !t || t.length === 0) return n;
	let r = -1;
	for (; ++r < t.length;) if (e.includes(t[r])) return !0;
	return !1;
}
// ../../node_modules/mdast-util-to-markdown/lib/handle/break.js
function ll(e, t, n, r) {
	let i = -1;
	for (; ++i < n.unsafe.length;) if (n.unsafe[i].character === "\n" && sl(n.stack, n.unsafe[i])) return /[ \t]/.test(r.before) ? "" : " ";
	return "\\\n";
}
// ../../node_modules/longest-streak/index.js
function ul(e, t) {
	let n = String(e), r = n.indexOf(t), i = r, a = 0, o = 0;
	if (typeof t != "string") throw TypeError("Expected substring");
	for (; r !== -1;) r === i ? ++a > o && (o = a) : a = 1, i = r + t.length, r = n.indexOf(t, i);
	return o;
}
// ../../node_modules/mdast-util-to-markdown/lib/util/format-code-as-indented.js
function dl(e, t) {
	return !(t.options.fences !== !1 || !e.value || e.lang || !/[^ \r\n]/.test(e.value) || /^[\t ]*(?:[\r\n]|$)|(?:^|[\r\n])[\t ]*$/.test(e.value));
}
// ../../node_modules/mdast-util-to-markdown/lib/util/check-fence.js
function fl(e) {
	let t = e.options.fence || "`";
	if (t !== "`" && t !== "~") throw Error("Cannot serialize code with `" + t + "` for `options.fence`, expected `` ` `` or `~`");
	return t;
}
function pl(e, t, n) {
	return (n ? "" : "    ") + e;
}
// ../../node_modules/mdast-util-to-markdown/lib/util/check-quote.js
function ml(e) {
	let t = e.options.quote || "\"";
	if (t !== "\"" && t !== "'") throw Error("Cannot serialize title with `" + t + "` for `options.quote`, expected `\"`, or `'`");
	return t;
}
// ../../node_modules/mdast-util-to-markdown/lib/util/check-emphasis.js
function hl(e) {
	let t = e.options.emphasis || "*";
	if (t !== "*" && t !== "_") throw Error("Cannot serialize emphasis with `" + t + "` for `options.emphasis`, expected `*`, or `_`");
	return t;
}
// ../../node_modules/mdast-util-to-markdown/lib/util/encode-character-reference.js
function gl(e) {
	return "&#x" + e.toString(16).toUpperCase() + ";";
}
// ../../node_modules/mdast-util-to-markdown/lib/util/encode-info.js
function _l(e, t, n) {
	let r = sn(e), i = sn(t);
	return r === void 0 ? i === void 0 ? n === "_" ? {
		inside: !0,
		outside: !0
	} : {
		inside: !1,
		outside: !1
	} : i === 1 ? {
		inside: !0,
		outside: !0
	} : {
		inside: !1,
		outside: !0
	} : r === 1 ? i === void 0 ? {
		inside: !1,
		outside: !1
	} : i === 1 ? {
		inside: !0,
		outside: !0
	} : {
		inside: !1,
		outside: !1
	} : i === void 0 ? {
		inside: !1,
		outside: !1
	} : i === 1 ? {
		inside: !0,
		outside: !1
	} : {
		inside: !1,
		outside: !1
	};
}
// ../../node_modules/mdast-util-to-markdown/lib/handle/emphasis.js
eu.peek = function(e, t, n) {
	return n.options.emphasis || "*";
};
function eu(e, t, n, r) {
	let i = hl(n), a = n.enter("emphasis"), o = n.createTracker(r), s = o.move(i), c = o.move(n.containerPhrasing(e, {
		after: i,
		before: s,
		...o.current()
	})), l = c.charCodeAt(0), u = _l(r.before.charCodeAt(r.before.length - 1), l, i);
	u.inside && (c = gl(l) + c.slice(1));
	let d = c.charCodeAt(c.length - 1), f = _l(r.after.charCodeAt(0), d, i);
	f.inside && (c = c.slice(0, -1) + gl(d));
	let p = o.move(i);
	return a(), n.attentionEncodeSurroundingInfo = {
		after: f.outside,
		before: u.outside
	}, s + c + p;
}
// ../../node_modules/unist-util-visit/lib/index.js
function tu(e, t, n, r) {
	let i, a, o;
	typeof t == "function" && typeof n != "function" ? (a = void 0, o = t, i = n) : (a = t, o = n, i = r), rs(e, a, function(e, t) {
		let n = t[t.length - 1], r = n ? n.children.indexOf(e) : void 0;
		return o(e, r, n);
	}, i);
}
// ../../node_modules/mdast-util-to-markdown/lib/util/format-heading-as-setext.js
function nu(e, t) {
	let n = !1;
	return tu(e, function(e) {
		if ("value" in e && /\r?\n|\r/.test(e.value) || e.type === "break") return n = !0, !1;
	}), !!((!e.depth || e.depth < 3) && it(e) && (t.options.setext || n));
}
// ../../node_modules/mdast-util-to-markdown/lib/handle/html.js
ru.peek = function() {
	return "<";
};
function ru(e) {
	return e.value || "";
}
// ../../node_modules/mdast-util-to-markdown/lib/handle/image.js
iu.peek = function() {
	return "!";
};
function iu(e, t, n, r) {
	let i = ml(n), a = i === "\"" ? "Quote" : "Apostrophe", o = n.enter("image"), s = n.enter("label"), c = n.createTracker(r), l = c.move("![");
	return l += c.move(n.safe(e.alt, {
		before: l,
		after: "]",
		...c.current()
	})), l += c.move("]("), s(), !e.url && e.title || /[\0- \u007F]/.test(e.url) ? (s = n.enter("destinationLiteral"), l += c.move("<"), l += c.move(n.safe(e.url, {
		before: l,
		after: ">",
		...c.current()
	})), l += c.move(">")) : (s = n.enter("destinationRaw"), l += c.move(n.safe(e.url, {
		before: l,
		after: e.title ? " " : ")",
		...c.current()
	}))), s(), e.title && (s = n.enter(`title${a}`), l += c.move(" " + i), l += c.move(n.safe(e.title, {
		before: l,
		after: i,
		...c.current()
	})), l += c.move(i), s()), l += c.move(")"), o(), l;
}
// ../../node_modules/mdast-util-to-markdown/lib/handle/image-reference.js
au.peek = function() {
	return "!";
};
function au(e, t, n, r) {
	let i = e.referenceType, a = n.enter("imageReference"), o = n.enter("label"), s = n.createTracker(r), c = s.move("!["), l = n.safe(e.alt, {
		before: c,
		after: "]",
		...s.current()
	});
	c += s.move(l + "]["), o();
	let u = n.stack;
	n.stack = [], o = n.enter("reference");
	let d = n.safe(n.associationId(e), {
		before: c,
		after: "]",
		...s.current()
	});
	return o(), n.stack = u, a(), i === "full" || !l || l !== d ? c += s.move(d + "]") : i === "shortcut" ? c = c.slice(0, -1) : c += s.move("]"), c;
}
// ../../node_modules/mdast-util-to-markdown/lib/handle/inline-code.js
ou.peek = function() {
	return "`";
};
function ou(e, t, n) {
	let r = e.value || "", i = "`", a = -1;
	for (; RegExp("(^|[^`])" + i + "([^`]|$)").test(r);) i += "`";
	for (/[^ \r\n]/.test(r) && (/^[ \r\n]/.test(r) && /[ \r\n]$/.test(r) || /^`|`$/.test(r)) && (r = " " + r + " "); ++a < n.unsafe.length;) {
		let e = n.unsafe[a], t = n.compilePattern(e), i;
		if (e.atBreak) for (; i = t.exec(r);) {
			let e = i.index;
			r.charCodeAt(e) === 10 && r.charCodeAt(e - 1) === 13 && e--, r = r.slice(0, e) + " " + r.slice(i.index + 1);
		}
	}
	return i + r + i;
}
// ../../node_modules/mdast-util-to-markdown/lib/util/format-link-as-autolink.js
function su(e, t) {
	let n = it(e);
	return !(t.options.resourceLink || !e.url || e.title || !e.children || e.children.length !== 1 || e.children[0].type !== "text" || n !== e.url && "mailto:" + n !== e.url || !/^[a-z][a-z+.-]+:/i.test(e.url) || /[\0- <>\u007F]/.test(e.url));
}
// ../../node_modules/mdast-util-to-markdown/lib/handle/link.js
cu.peek = function(e, t, n) {
	return su(e, n) ? "<" : "[";
};
function cu(e, t, n, r) {
	let i = ml(n), a = i === "\"" ? "Quote" : "Apostrophe", o = n.createTracker(r), s, c;
	if (su(e, n)) {
		let t = n.stack;
		n.stack = [], s = n.enter("autolink");
		let r = o.move("<");
		return r += o.move(n.containerPhrasing(e, {
			before: r,
			after: ">",
			...o.current()
		})), r += o.move(">"), s(), n.stack = t, r;
	}
	s = n.enter("link"), c = n.enter("label");
	let l = o.move("[");
	return l += o.move(n.containerPhrasing(e, {
		before: l,
		after: "](",
		...o.current()
	})), l += o.move("]("), c(), !e.url && e.title || /[\0- \u007F]/.test(e.url) ? (c = n.enter("destinationLiteral"), l += o.move("<"), l += o.move(n.safe(e.url, {
		before: l,
		after: ">",
		...o.current()
	})), l += o.move(">")) : (c = n.enter("destinationRaw"), l += o.move(n.safe(e.url, {
		before: l,
		after: e.title ? " " : ")",
		...o.current()
	}))), c(), e.title && (c = n.enter(`title${a}`), l += o.move(" " + i), l += o.move(n.safe(e.title, {
		before: l,
		after: i,
		...o.current()
	})), l += o.move(i), c()), l += o.move(")"), s(), l;
}
// ../../node_modules/mdast-util-to-markdown/lib/handle/link-reference.js
lu.peek = function() {
	return "[";
};
function lu(e, t, n, r) {
	let i = e.referenceType, a = n.enter("linkReference"), o = n.enter("label"), s = n.createTracker(r), c = s.move("["), l = n.containerPhrasing(e, {
		before: c,
		after: "]",
		...s.current()
	});
	c += s.move(l + "]["), o();
	let u = n.stack;
	n.stack = [], o = n.enter("reference");
	let d = n.safe(n.associationId(e), {
		before: c,
		after: "]",
		...s.current()
	});
	return o(), n.stack = u, a(), i === "full" || !l || l !== d ? c += s.move(d + "]") : i === "shortcut" ? c = c.slice(0, -1) : c += s.move("]"), c;
}
// ../../node_modules/mdast-util-to-markdown/lib/util/check-bullet.js
function uu(e) {
	let t = e.options.bullet || "*";
	if (t !== "*" && t !== "+" && t !== "-") throw Error("Cannot serialize items with `" + t + "` for `options.bullet`, expected `*`, `+`, or `-`");
	return t;
}
// ../../node_modules/mdast-util-to-markdown/lib/util/check-bullet-other.js
function du(e) {
	let t = uu(e), n = e.options.bulletOther;
	if (!n) return t === "*" ? "-" : "*";
	if (n !== "*" && n !== "+" && n !== "-") throw Error("Cannot serialize items with `" + n + "` for `options.bulletOther`, expected `*`, `+`, or `-`");
	if (n === t) throw Error("Expected `bullet` (`" + t + "`) and `bulletOther` (`" + n + "`) to be different");
	return n;
}
// ../../node_modules/mdast-util-to-markdown/lib/util/check-bullet-ordered.js
function fu(e) {
	let t = e.options.bulletOrdered || ".";
	if (t !== "." && t !== ")") throw Error("Cannot serialize items with `" + t + "` for `options.bulletOrdered`, expected `.` or `)`");
	return t;
}
// ../../node_modules/mdast-util-to-markdown/lib/util/check-rule.js
function pu(e) {
	let t = e.options.rule || "*";
	if (t !== "*" && t !== "-" && t !== "_") throw Error("Cannot serialize rules with `" + t + "` for `options.rule`, expected `*`, `-`, or `_`");
	return t;
}
// ../../node_modules/mdast-util-to-markdown/lib/util/check-list-item-indent.js
function mu(e) {
	let t = e.options.listItemIndent || "one";
	if (t !== "tab" && t !== "one" && t !== "mixed") throw Error("Cannot serialize items with `" + t + "` for `options.listItemIndent`, expected `tab`, `one`, or `mixed`");
	return t;
}
// ../../node_modules/mdast-util-phrasing/lib/index.js
var hu = ho([
	"break",
	"delete",
	"emphasis",
	"footnote",
	"footnoteReference",
	"image",
	"imageReference",
	"inlineCode",
	"inlineMath",
	"link",
	"linkReference",
	"mdxJsxTextElement",
	"mdxTextExpression",
	"strong",
	"text",
	"textDirective"
]);
// ../../node_modules/mdast-util-to-markdown/lib/util/check-strong.js
function gu(e) {
	let t = e.options.strong || "*";
	if (t !== "*" && t !== "_") throw Error("Cannot serialize strong with `" + t + "` for `options.strong`, expected `*`, or `_`");
	return t;
}
// ../../node_modules/mdast-util-to-markdown/lib/handle/strong.js
_u.peek = function(e, t, n) {
	return n.options.strong || "*";
};
function _u(e, t, n, r) {
	let i = gu(n), a = n.enter("strong"), o = n.createTracker(r), s = o.move(i + i), c = o.move(n.containerPhrasing(e, {
		after: i,
		before: s,
		...o.current()
	})), l = c.charCodeAt(0), u = _l(r.before.charCodeAt(r.before.length - 1), l, i);
	u.inside && (c = gl(l) + c.slice(1));
	let d = c.charCodeAt(c.length - 1), f = _l(r.after.charCodeAt(0), d, i);
	f.inside && (c = c.slice(0, -1) + gl(d));
	let p = o.move(i + i);
	return a(), n.attentionEncodeSurroundingInfo = {
		after: f.outside,
		before: u.outside
	}, s + c + p;
}
// ../../node_modules/mdast-util-to-markdown/lib/util/check-rule-repetition.js
function ed(e) {
	let t = e.options.ruleRepetition || 3;
	if (t < 3) throw Error("Cannot serialize rules with repetition `" + t + "` for `options.ruleRepetition`, expected `3` or more");
	return t;
}
// ../../node_modules/mdast-util-to-markdown/lib/handle/index.js
var td = {
	blockquote: 
	// ../../node_modules/mdast-util-to-markdown/lib/handle/blockquote.js
	function(e, t, n, r) {
		let i = n.enter("blockquote"), a = n.createTracker(r);
		a.move("> "), a.shift(2);
		let o = n.indentLines(n.containerFlow(e, a.current()), ol);
		return i(), o;
	},
	break: ll,
	code: 
	// ../../node_modules/mdast-util-to-markdown/lib/handle/code.js
	function(e, t, n, r) {
		let i = fl(n), a = e.value || "", o = i === "`" ? "GraveAccent" : "Tilde";
		if (dl(e, n)) {
			let e = n.enter("codeIndented"), t = n.indentLines(a, pl);
			return e(), t;
		}
		let s = n.createTracker(r), c = i.repeat(Math.max(ul(a, i) + 1, 3)), l = n.enter("codeFenced"), u = s.move(c);
		if (e.lang) {
			let t = n.enter(`codeFencedLang${o}`);
			u += s.move(n.safe(e.lang, {
				before: u,
				after: " ",
				encode: ["`"],
				...s.current()
			})), t();
		}
		if (e.lang && e.meta) {
			let t = n.enter(`codeFencedMeta${o}`);
			u += s.move(" "), u += s.move(n.safe(e.meta, {
				before: u,
				after: "\n",
				encode: ["`"],
				...s.current()
			})), t();
		}
		return u += s.move("\n"), a && (u += s.move(a + "\n")), u += s.move(c), l(), u;
	},
	definition: 
	// ../../node_modules/mdast-util-to-markdown/lib/handle/definition.js
	function(e, t, n, r) {
		let i = ml(n), a = i === "\"" ? "Quote" : "Apostrophe", o = n.enter("definition"), s = n.enter("label"), c = n.createTracker(r), l = c.move("[");
		return l += c.move(n.safe(n.associationId(e), {
			before: l,
			after: "]",
			...c.current()
		})), l += c.move("]: "), s(), !e.url || /[\0- \u007F]/.test(e.url) ? (s = n.enter("destinationLiteral"), l += c.move("<"), l += c.move(n.safe(e.url, {
			before: l,
			after: ">",
			...c.current()
		})), l += c.move(">")) : (s = n.enter("destinationRaw"), l += c.move(n.safe(e.url, {
			before: l,
			after: e.title ? " " : "\n",
			...c.current()
		}))), s(), e.title && (s = n.enter(`title${a}`), l += c.move(" " + i), l += c.move(n.safe(e.title, {
			before: l,
			after: i,
			...c.current()
		})), l += c.move(i), s()), o(), l;
	},
	emphasis: eu,
	hardBreak: ll,
	heading: 
	// ../../node_modules/mdast-util-to-markdown/lib/handle/heading.js
	function(e, t, n, r) {
		let i = Math.max(Math.min(6, e.depth || 1), 1), a = n.createTracker(r);
		if (nu(e, n)) {
			let t = n.enter("headingSetext"), r = n.enter("phrasing"), o = n.containerPhrasing(e, {
				...a.current(),
				before: "\n",
				after: "\n"
			});
			return r(), t(), o + "\n" + (i === 1 ? "=" : "-").repeat(o.length - (Math.max(o.lastIndexOf("\r"), o.lastIndexOf("\n")) + 1));
		}
		let o = "#".repeat(i), s = n.enter("headingAtx"), c = n.enter("phrasing");
		a.move(o + " ");
		let l = n.containerPhrasing(e, {
			before: "# ",
			after: "\n",
			...a.current()
		});
		return /^[\t ]/.test(l) && (l = gl(l.charCodeAt(0)) + l.slice(1)), l = l ? o + " " + l : o, n.options.closeAtx && (l += " " + o), c(), s(), l;
	},
	html: ru,
	image: iu,
	imageReference: au,
	inlineCode: ou,
	link: cu,
	linkReference: lu,
	list: 
	// ../../node_modules/mdast-util-to-markdown/lib/handle/list.js
	function(e, t, n, r) {
		let i = n.enter("list"), a = n.bulletCurrent, o = e.ordered ? fu(n) : uu(n), s = e.ordered ? o === "." ? ")" : "." : du(n), c = t && n.bulletLastUsed ? o === n.bulletLastUsed : !1;
		if (!e.ordered) {
			let t = e.children ? e.children[0] : void 0;
			if (o !== "*" && o !== "-" || !t || t.children && t.children[0] || n.stack[n.stack.length - 1] !== "list" || n.stack[n.stack.length - 2] !== "listItem" || n.stack[n.stack.length - 3] !== "list" || n.stack[n.stack.length - 4] !== "listItem" || n.indexStack[n.indexStack.length - 1] !== 0 || n.indexStack[n.indexStack.length - 2] !== 0 || n.indexStack[n.indexStack.length - 3] !== 0 || (c = !0), pu(n) === o && t) {
				let t = -1;
				for (; ++t < e.children.length;) {
					let n = e.children[t];
					if (n && n.type === "listItem" && n.children && n.children[0] && n.children[0].type === "thematicBreak") {
						c = !0;
						break;
					}
				}
			}
		}
		c && (o = s), n.bulletCurrent = o;
		let l = n.containerFlow(e, r);
		return n.bulletLastUsed = o, n.bulletCurrent = a, i(), l;
	},
	listItem: 
	// ../../node_modules/mdast-util-to-markdown/lib/handle/list-item.js
	function(e, t, n, r) {
		let i = mu(n), a = n.bulletCurrent || uu(n);
		t && t.type === "list" && t.ordered && (a = (typeof t.start == "number" && t.start > -1 ? t.start : 1) + (n.options.incrementListMarker === !1 ? 0 : t.children.indexOf(e)) + a);
		let o = a.length + 1;
		(i === "tab" || i === "mixed" && (t && t.type === "list" && t.spread || e.spread)) && (o = Math.ceil(o / 4) * 4);
		let s = n.createTracker(r);
		s.move(a + " ".repeat(o - a.length)), s.shift(o);
		let c = n.enter("listItem"), l = n.indentLines(n.containerFlow(e, s.current()), function(e, t, n) {
			return t ? (n ? "" : " ".repeat(o)) + e : (n ? a : a + " ".repeat(o - a.length)) + e;
		});
		return c(), l;
	},
	paragraph: 
	// ../../node_modules/mdast-util-to-markdown/lib/handle/paragraph.js
	function(e, t, n, r) {
		let i = n.enter("paragraph"), a = n.enter("phrasing"), o = n.containerPhrasing(e, r);
		return a(), i(), o;
	},
	root: 
	// ../../node_modules/mdast-util-to-markdown/lib/handle/root.js
	function(e, t, n, r) {
		return (e.children.some(function(e) {
			return hu(e);
		}) ? n.containerPhrasing : n.containerFlow).call(n, e, r);
	},
	strong: _u,
	text: 
	// ../../node_modules/mdast-util-to-markdown/lib/handle/text.js
	function(e, t, n, r) {
		return n.safe(e.value, r);
	},
	thematicBreak: 
	// ../../node_modules/mdast-util-to-markdown/lib/handle/thematic-break.js
	function(e, t, n) {
		let r = (pu(n) + (n.options.ruleSpaces ? " " : "")).repeat(ed(n));
		return n.options.ruleSpaces ? r.slice(0, -1) : r;
	}
};
function nd(e) {
	let t = e._align;
	this.enter({
		type: "table",
		align: t.map(function(e) {
			return e === "none" ? null : e;
		}),
		children: []
	}, e), this.data.inTable = !0;
}
function rd(e) {
	this.exit(e), this.data.inTable = void 0;
}
function id(e) {
	this.enter({
		type: "tableRow",
		children: []
	}, e);
}
function ad(e) {
	this.exit(e);
}
function od(e) {
	this.enter({
		type: "tableCell",
		children: []
	}, e);
}
function sd(e) {
	let t = this.resume();
	this.data.inTable && (t = t.replace(/\\([\\|])/g, cd));
	let n = this.stack[this.stack.length - 1];
	n.type, n.value = t, this.exit(e);
}
function cd(e, t) {
	return t === "|" ? t : e;
}
function ld(e) {
	let t = e || {}, n = t.tableCellPadding, r = t.tablePipeAlign, i = t.stringLength, a = n ? " " : "|";
	return {
		unsafe: [
			{
				character: "\r",
				inConstruct: "tableCell"
			},
			{
				character: "\n",
				inConstruct: "tableCell"
			},
			{
				atBreak: !0,
				character: "|",
				after: "[	 :-]"
			},
			{
				character: "|",
				inConstruct: "tableCell"
			},
			{
				atBreak: !0,
				character: ":",
				after: "-"
			},
			{
				atBreak: !0,
				character: "-",
				after: "[:|-]"
			}
		],
		handlers: {
			inlineCode: function(e, t, n) {
				let r = td.inlineCode(e, t, n);
				return n.stack.includes("tableCell") && (r = r.replace(/\|/g, "\\$&")), r;
			},
			table: function(e, t, n, r) {
				return s(c(e, n, r), e.align);
			},
			tableCell: o,
			tableRow: function(e, t, n, r) {
				let i = s([l(e, n, r)]);
				return i.slice(0, i.indexOf("\n"));
			}
		}
	};
	function o(e, t, n, r) {
		let i = n.enter("tableCell"), o = n.enter("phrasing"), s = n.containerPhrasing(e, {
			...r,
			before: a,
			after: a
		});
		return o(), i(), s;
	}
	function s(e, t) {
		return rl(e, {
			align: t,
			alignDelimiters: r,
			padding: n,
			stringLength: i
		});
	}
	function c(e, t, n) {
		let r = e.children, i = -1, a = [], o = t.enter("table");
		for (; ++i < r.length;) a[i] = l(r[i], t, n);
		return o(), a;
	}
	function l(e, t, n) {
		let r = e.children, i = -1, a = [], s = t.enter("tableRow");
		for (; ++i < r.length;) a[i] = o(r[i], e, t, n);
		return s(), a;
	}
}
function ud(e) {
	let t = this.stack[this.stack.length - 2];
	t.type, t.checked = e.type === "taskListCheckValueChecked";
}
function dd(e) {
	let t = this.stack[this.stack.length - 2];
	if (t && t.type === "listItem" && typeof t.checked == "boolean") {
		let e = this.stack[this.stack.length - 1];
		e.type;
		let n = e.children[0];
		if (n && n.type === "text") {
			let r = t.children, i = -1, a;
			for (; ++i < r.length;) {
				let e = r[i];
				if (e.type === "paragraph") {
					a = e;
					break;
				}
			}
			a === e && (n.value = n.value.slice(1), n.value.length === 0 ? e.children.shift() : e.position && n.position && typeof n.position.start.offset == "number" && (n.position.start.column++, n.position.start.offset++, e.position.start = Object.assign({}, n.position.start)));
		}
	}
	this.exit(e);
}
function fd(e, t, n, r) {
	let i = e.children[0], a = typeof e.checked == "boolean" && i && i.type === "paragraph", o = "[" + (e.checked ? "x" : " ") + "] ", s = n.createTracker(r);
	a && s.move(o);
	let c = td.listItem(e, t, n, {
		...r,
		...s.current()
	});
	return a && (c = c.replace(/^(?:[*+-]|\d+\.)([\r\n]| {1,3})/, function(e) {
		return e + o;
	})), c;
}
// ../../node_modules/mdast-util-gfm/lib/index.js
function pd() {
	return [
		{
			transforms: [gs],
			enter: {
				literalAutolink: us,
				literalAutolinkEmail: ds,
				literalAutolinkHttp: ds,
				literalAutolinkWww: ds
			},
			exit: {
				literalAutolink: hs,
				literalAutolinkEmail: ms,
				literalAutolinkHttp: fs,
				literalAutolinkWww: ps
			}
		},
		{
			enter: {
				gfmFootnoteCallString: ic,
				gfmFootnoteCall: ac,
				gfmFootnoteDefinitionLabelString: oc,
				gfmFootnoteDefinition: sc
			},
			exit: {
				gfmFootnoteCallString: cc,
				gfmFootnoteCall: lc,
				gfmFootnoteDefinitionLabelString: uc,
				gfmFootnoteDefinition: dc
			}
		},
		{
			canContainEols: ["delete"],
			enter: { strikethrough: _c },
			exit: { strikethrough: el }
		},
		{
			enter: {
				table: nd,
				tableData: od,
				tableHeader: od,
				tableRow: id
			},
			exit: {
				codeText: sd,
				table: rd,
				tableData: ad,
				tableHeader: ad,
				tableRow: ad
			}
		},
		{ exit: {
			taskListCheckValueChecked: ud,
			taskListCheckValueUnchecked: ud,
			paragraph: dd
		} }
	];
}
function md(e) {
	return { extensions: [
		{ unsafe: [
			{
				character: "@",
				before: "[+\\-.\\w]",
				after: "[\\-.\\w]",
				inConstruct: cs,
				notInConstruct: ls
			},
			{
				character: ".",
				before: "[Ww]",
				after: "[\\-.\\w]",
				inConstruct: cs,
				notInConstruct: ls
			},
			{
				character: ":",
				before: "[ps]",
				after: "\\/",
				inConstruct: cs,
				notInConstruct: ls
			}
		] },
		pc(e),
		{
			unsafe: [{
				character: "~",
				inConstruct: "phrasing",
				notInConstruct: gc
			}],
			handlers: { delete: tl }
		},
		ld(e),
		{
			unsafe: [{
				atBreak: !0,
				character: "-",
				after: "[:|-]"
			}],
			handlers: { listItem: fd }
		}
	] };
}
for (var hd = {
	tokenize: function(e, t, n) {
		let r = 0;
		return i;
		function i(t) {
			return (t === 87 || t === 119) && r < 3 ? (r++, e.consume(t), i) : t === 46 && r === 3 ? (e.consume(t), a) : n(t);
		}
		function a(e) {
			return e === null ? n(e) : t(e);
		}
	},
	partial: !0
}, gd = {
	tokenize: function(e, t, n) {
		let r, i, a;
		return o;
		function o(t) {
			return t === 46 || t === 95 ? e.check(ef, c, s)(t) : t === null || R(t) || B(t) || t !== 45 && tn(t) ? c(t) : (a = !0, e.consume(t), o);
		}
		function s(t) {
			return t === 95 ? r = !0 : (i = r, r = void 0), e.consume(t), o;
		}
		function c(e) {
			return i || r || !a ? n(e) : t(e);
		}
	},
	partial: !0
}, _d = {
	tokenize: function(e, t) {
		let n = 0, r = 0;
		return i;
		function i(o) {
			return o === 40 ? (n++, e.consume(o), i) : o === 41 && r < n ? a(o) : o === 33 || o === 34 || o === 38 || o === 39 || o === 41 || o === 42 || o === 44 || o === 46 || o === 58 || o === 59 || o === 60 || o === 63 || o === 93 || o === 95 || o === 126 ? e.check(ef, t, a)(o) : o === null || R(o) || B(o) ? t(o) : (e.consume(o), i);
		}
		function a(t) {
			return t === 41 && r++, e.consume(t), i;
		}
	},
	partial: !0
}, ef = {
	tokenize: function(e, t, n) {
		return r;
		function r(o) {
			return o === 33 || o === 34 || o === 39 || o === 41 || o === 42 || o === 44 || o === 46 || o === 58 || o === 59 || o === 63 || o === 95 || o === 126 ? (e.consume(o), r) : o === 38 ? (e.consume(o), a) : o === 93 ? (e.consume(o), i) : o === 60 || o === null || R(o) || B(o) ? t(o) : n(o);
		}
		function i(e) {
			return e === null || e === 40 || e === 91 || R(e) || B(e) ? t(e) : r(e);
		}
		function a(e) {
			return F(e) ? o(e) : n(e);
		}
		function o(t) {
			return t === 59 ? (e.consume(t), r) : F(t) ? (e.consume(t), o) : n(t);
		}
	},
	partial: !0
}, tf = {
	tokenize: function(e, t, n) {
		return function(t) {
			return e.consume(t), r;
		};
		function r(e) {
			return I(e) ? n(e) : t(e);
		}
	},
	partial: !0
}, nf = {
	name: "wwwAutolink",
	tokenize: function(e, t, n) {
		let r = this;
		return function(t) {
			return t !== 87 && t !== 119 || !of.call(r, r.previous) || uf(r.events) ? n(t) : (e.enter("literalAutolink"), e.enter("literalAutolinkWww"), e.check(hd, e.attempt(gd, e.attempt(_d, i), n), n)(t));
		};
		function i(n) {
			return e.exit("literalAutolinkWww"), e.exit("literalAutolink"), t(n);
		}
	},
	previous: of
}, rf = {
	name: "protocolAutolink",
	tokenize: function(e, t, n) {
		let r = this, i = "", a = !1;
		return function(t) {
			return (t === 72 || t === 104) && sf.call(r, r.previous) && !uf(r.events) ? (e.enter("literalAutolink"), e.enter("literalAutolinkHttp"), i += String.fromCodePoint(t), e.consume(t), o) : n(t);
		};
		function o(t) {
			if (F(t) && i.length < 5) return i += String.fromCodePoint(t), e.consume(t), o;
			if (t === 58) {
				let n = i.toLowerCase();
				if (n === "http" || n === "https") return e.consume(t), s;
			}
			return n(t);
		}
		function s(t) {
			return t === 47 ? (e.consume(t), a ? c : (a = !0, s)) : n(t);
		}
		function c(t) {
			return t === null || ht(t) || R(t) || B(t) || tn(t) ? n(t) : e.attempt(gd, e.attempt(_d, l), n)(t);
		}
		function l(n) {
			return e.exit("literalAutolinkHttp"), e.exit("literalAutolink"), t(n);
		}
	},
	previous: sf
}, G = {
	name: "emailAutolink",
	tokenize: function(e, t, n) {
		let r = this, i, a;
		return function(t) {
			return !lf(t) || !cf.call(r, r.previous) || uf(r.events) ? n(t) : (e.enter("literalAutolink"), e.enter("literalAutolinkEmail"), o(t));
		};
		function o(t) {
			return lf(t) ? (e.consume(t), o) : t === 64 ? (e.consume(t), s) : n(t);
		}
		function s(t) {
			return t === 46 ? e.check(tf, l, c)(t) : t === 45 || t === 95 || I(t) ? (a = !0, e.consume(t), s) : l(t);
		}
		function c(t) {
			return e.consume(t), i = !0, s;
		}
		function l(o) {
			return a && i && F(r.previous) ? (e.exit("literalAutolinkEmail"), e.exit("literalAutolink"), t(o)) : n(o);
		}
	},
	previous: cf
}, K = {}, af = 48; af < 123;) K[af] = G, ++af === 58 ? af = 65 : af === 91 && (af = 97);
K[43] = G, K[45] = G, K[46] = G, K[95] = G, K[72] = [G, rf], K[104] = [G, rf], K[87] = [G, nf], K[119] = [G, nf];
function of(e) {
	return e === null || e === 40 || e === 42 || e === 95 || e === 91 || e === 93 || e === 126 || R(e);
}
function sf(e) {
	return !F(e);
}
function cf(e) {
	return !(e === 47 || lf(e));
}
function lf(e) {
	return e === 43 || e === 45 || e === 46 || e === 95 || I(e);
}
function uf(e) {
	let t = e.length, n = !1;
	for (; t--;) {
		let r = e[t][1];
		if ((r.type === "labelLink" || r.type === "labelImage") && !r._balanced) {
			n = !0;
			break;
		}
		if (r._gfmAutolinkLiteralWalkedInto) {
			n = !1;
			break;
		}
	}
	return e.length > 0 && !n && (e[e.length - 1][1]._gfmAutolinkLiteralWalkedInto = !0), n;
}
// ../../node_modules/micromark-extension-gfm-footnote/lib/syntax.js
var df = {
	tokenize: function(e, t, n) {
		let r = this;
		return H(e, function(e) {
			let i = r.events[r.events.length - 1];
			return i && i[1].type === "gfmFootnoteDefinitionIndent" && i[2].sliceSerialize(i[1], !0).length === 4 ? t(e) : n(e);
		}, "gfmFootnoteDefinitionIndent", 5);
	},
	partial: !0
};
function ff(e, t, n) {
	let r = this, i = r.events.length, a = r.parser.gfmFootnotes || (r.parser.gfmFootnotes = []), o;
	for (; i--;) {
		let e = r.events[i][1];
		if (e.type === "labelImage") {
			o = e;
			break;
		}
		if (e.type === "gfmFootnoteCall" || e.type === "labelLink" || e.type === "label" || e.type === "image" || e.type === "link") break;
	}
	return function(i) {
		if (!o || !o._balanced) return n(i);
		let s = P(r.sliceSerialize({
			start: o.end,
			end: r.now()
		}));
		return s.codePointAt(0) !== 94 || !a.includes(s.slice(1)) ? n(i) : (e.enter("gfmFootnoteCallLabelMarker"), e.consume(i), e.exit("gfmFootnoteCallLabelMarker"), t(i));
	};
}
function pf(e, t) {
	let n = e.length;
	for (; n--;) if (e[n][1].type === "labelImage" && e[n][0] === "enter") {
		e[n][1];
		break;
	}
	e[n + 1][1].type = "data", e[n + 3][1].type = "gfmFootnoteCallLabelMarker";
	let r = {
		type: "gfmFootnoteCall",
		start: Object.assign({}, e[n + 3][1].start),
		end: Object.assign({}, e[e.length - 1][1].end)
	}, i = {
		type: "gfmFootnoteCallMarker",
		start: Object.assign({}, e[n + 3][1].end),
		end: Object.assign({}, e[n + 3][1].end)
	};
	i.end.column++, i.end.offset++, i.end._bufferIndex++;
	let a = {
		type: "gfmFootnoteCallString",
		start: Object.assign({}, i.end),
		end: Object.assign({}, e[e.length - 1][1].start)
	}, o = {
		type: "chunkString",
		contentType: "string",
		start: Object.assign({}, a.start),
		end: Object.assign({}, a.end)
	}, s = [
		e[n + 1],
		e[n + 2],
		[
			"enter",
			r,
			t
		],
		e[n + 3],
		e[n + 4],
		[
			"enter",
			i,
			t
		],
		[
			"exit",
			i,
			t
		],
		[
			"enter",
			a,
			t
		],
		[
			"enter",
			o,
			t
		],
		[
			"exit",
			o,
			t
		],
		[
			"exit",
			a,
			t
		],
		e[e.length - 2],
		e[e.length - 1],
		[
			"exit",
			r,
			t
		]
	];
	return e.splice(n, e.length - n + 1, ...s), e;
}
function mf(e, t, n) {
	let r = this, i = r.parser.gfmFootnotes || (r.parser.gfmFootnotes = []), a = 0, o;
	return function(t) {
		return e.enter("gfmFootnoteCall"), e.enter("gfmFootnoteCallLabelMarker"), e.consume(t), e.exit("gfmFootnoteCallLabelMarker"), s;
	};
	function s(t) {
		return t === 94 ? (e.enter("gfmFootnoteCallMarker"), e.consume(t), e.exit("gfmFootnoteCallMarker"), e.enter("gfmFootnoteCallString"), e.enter("chunkString").contentType = "string", c) : n(t);
	}
	function c(s) {
		if (a > 999 || s === 93 && !o || s === null || s === 91 || R(s)) return n(s);
		if (s === 93) {
			e.exit("chunkString");
			let a = e.exit("gfmFootnoteCallString");
			return i.includes(P(r.sliceSerialize(a))) ? (e.enter("gfmFootnoteCallLabelMarker"), e.consume(s), e.exit("gfmFootnoteCallLabelMarker"), e.exit("gfmFootnoteCall"), t) : n(s);
		}
		return R(s) || (o = !0), a++, e.consume(s), s === 92 ? l : c;
	}
	function l(t) {
		return t === 91 || t === 92 || t === 93 ? (e.consume(t), a++, c) : c(t);
	}
}
function hf(e, t, n) {
	let r = this, i = r.parser.gfmFootnotes || (r.parser.gfmFootnotes = []), a, o = 0, s;
	return function(t) {
		return e.enter("gfmFootnoteDefinition")._container = !0, e.enter("gfmFootnoteDefinitionLabel"), e.enter("gfmFootnoteDefinitionLabelMarker"), e.consume(t), e.exit("gfmFootnoteDefinitionLabelMarker"), c;
	};
	function c(t) {
		return t === 94 ? (e.enter("gfmFootnoteDefinitionMarker"), e.consume(t), e.exit("gfmFootnoteDefinitionMarker"), e.enter("gfmFootnoteDefinitionLabelString"), e.enter("chunkString").contentType = "string", l) : n(t);
	}
	function l(t) {
		if (o > 999 || t === 93 && !s || t === null || t === 91 || R(t)) return n(t);
		if (t === 93) {
			e.exit("chunkString");
			let n = e.exit("gfmFootnoteDefinitionLabelString");
			return a = P(r.sliceSerialize(n)), e.enter("gfmFootnoteDefinitionLabelMarker"), e.consume(t), e.exit("gfmFootnoteDefinitionLabelMarker"), e.exit("gfmFootnoteDefinitionLabel"), d;
		}
		return R(t) || (s = !0), o++, e.consume(t), t === 92 ? u : l;
	}
	function u(t) {
		return t === 91 || t === 92 || t === 93 ? (e.consume(t), o++, l) : l(t);
	}
	function d(t) {
		return t === 58 ? (e.enter("definitionMarker"), e.consume(t), e.exit("definitionMarker"), i.includes(a) || i.push(a), H(e, f, "gfmFootnoteDefinitionWhitespace")) : n(t);
	}
	function f(e) {
		return t(e);
	}
}
function gf(e, t, n) {
	return e.check(fn, t, e.attempt(df, t, n));
}
function _f(e) {
	e.exit("gfmFootnoteDefinition");
}
// ../../node_modules/micromark-extension-gfm-strikethrough/lib/syntax.js
function ep(e) {
	let t = (e || {}).singleTilde, n = {
		name: "strikethrough",
		tokenize: function(e, n, r) {
			let i = this.previous, a = this.events, o = 0;
			return function(t) {
				return i === 126 && a[a.length - 1][1].type !== "characterEscape" ? r(t) : (e.enter("strikethroughSequenceTemporary"), s(t));
			};
			function s(a) {
				let c = sn(i);
				if (a === 126) return o > 1 ? r(a) : (e.consume(a), o++, s);
				if (o < 2 && !t) return r(a);
				let l = e.exit("strikethroughSequenceTemporary"), u = sn(a);
				return l._open = !u || u === 2 && !!c, l._close = !c || c === 2 && !!u, n(a);
			}
		},
		resolveAll: function(e, t) {
			let n = -1;
			for (; ++n < e.length;) if (e[n][0] === "enter" && e[n][1].type === "strikethroughSequenceTemporary" && e[n][1]._close) {
				let r = n;
				for (; r--;) if (e[r][0] === "exit" && e[r][1].type === "strikethroughSequenceTemporary" && e[r][1]._open && e[n][1].end.offset - e[n][1].start.offset === e[r][1].end.offset - e[r][1].start.offset) {
					e[n][1].type = "strikethroughSequence", e[r][1].type = "strikethroughSequence";
					let i = {
						type: "strikethrough",
						start: Object.assign({}, e[r][1].start),
						end: Object.assign({}, e[n][1].end)
					}, a = {
						type: "strikethroughText",
						start: Object.assign({}, e[r][1].end),
						end: Object.assign({}, e[n][1].start)
					}, o = [
						[
							"enter",
							i,
							t
						],
						[
							"enter",
							e[r][1],
							t
						],
						[
							"exit",
							e[r][1],
							t
						],
						[
							"enter",
							a,
							t
						]
					], s = t.parser.constructs.insideSpan.null;
					s && M(o, o.length, 0, cn(s, e.slice(r + 1, n), t)), M(o, o.length, 0, [
						[
							"exit",
							a,
							t
						],
						[
							"enter",
							e[n][1],
							t
						],
						[
							"exit",
							e[n][1],
							t
						],
						[
							"exit",
							i,
							t
						]
					]), M(e, r - 1, n - r + 3, o), n = r + o.length - 2;
					break;
				}
			}
			for (n = -1; ++n < e.length;) e[n][1].type === "strikethroughSequenceTemporary" && (e[n][1].type = "data");
			return e;
		}
	};
	return t ??= !0, {
		text: { 126: n },
		insideSpan: { null: [n] },
		attentionMarkers: { null: [126] }
	};
}
// ../../node_modules/micromark-extension-gfm-table/lib/edit-map.js
var tp = class {
	constructor() {
		this.map = [];
	}
	add(e, t, n) {
		np(this, e, t, n);
	}
	consume(e) {
		/* c8 ignore next 3 -- `resolve` is never called without tables, so without edits. */
		if (this.map.sort(function(e, t) {
			return e[0] - t[0];
		}), this.map.length === 0) return;
		let t = this.map.length, n = [];
		for (; t > 0;) --t, n.push(e.slice(this.map[t][0] + this.map[t][1]), this.map[t][2]), e.length = this.map[t][0];
		n.push(e.slice()), e.length = 0;
		let r = n.pop();
		for (; r;) {
			for (let t of r) e.push(t);
			r = n.pop();
		}
		this.map.length = 0;
	}
};
function np(e, t, n, r) {
	let i = 0;
	/* c8 ignore next 3 -- `resolve` is never called without tables, so without edits. */
	if (n !== 0 || r.length !== 0) {
		for (; i < e.map.length;) {
			if (e.map[i][0] === t) {
				e.map[i][1] += n, e.map[i][2].push(...r);
				return;
			}
			i += 1;
		}
		e.map.push([
			t,
			n,
			r
		]);
	}
}
// ../../node_modules/micromark-extension-gfm-table/lib/infer.js
function rp(e, t) {
	let n = !1, r = [];
	for (; t < e.length;) {
		let i = e[t];
		if (n) {
			if (i[0] === "enter") i[1].type === "tableContent" && r.push(e[t + 1][1].type === "tableDelimiterMarker" ? "left" : "none");
			else if (i[1].type === "tableContent") {
				if (e[t - 1][1].type === "tableDelimiterMarker") {
					let e = r.length - 1;
					r[e] = r[e] === "left" ? "center" : "right";
				}
			} else if (i[1].type === "tableDelimiterRow") break;
		} else i[0] === "enter" && i[1].type === "tableDelimiterRow" && (n = !0);
		t += 1;
	}
	return r;
}
function ip(e, t, n) {
	let r = this, i = 0, a = 0, o;
	return function(e) {
		let t = r.events.length - 1;
		for (; t > -1;) {
			let e = r.events[t][1].type;
			if (e === "lineEnding" || e === "linePrefix") t--;
			else break;
		}
		let i = t > -1 ? r.events[t][1].type : null, a = i === "tableHead" || i === "tableRow" ? b : s;
		return a === b && r.parser.lazy[r.now().line] ? n(e) : a(e);
	};
	function s(t) {
		return e.enter("tableHead"), e.enter("tableRow"), t === 124 || (o = !0, a += 1), c(t);
	}
	function c(t) {
		return t === null ? n(t) : L(t) ? a > 1 ? (a = 0, r.interrupt = !0, e.exit("tableRow"), e.enter("lineEnding"), e.consume(t), e.exit("lineEnding"), d) : n(t) : z(t) ? H(e, c, "whitespace")(t) : (a += 1, o && (o = !1, i += 1), t === 124 ? (e.enter("tableCellDivider"), e.consume(t), e.exit("tableCellDivider"), o = !0, c) : (e.enter("data"), l(t)));
	}
	function l(t) {
		return t === null || t === 124 || R(t) ? (e.exit("data"), c(t)) : (e.consume(t), t === 92 ? u : l);
	}
	function u(t) {
		return t === 92 || t === 124 ? (e.consume(t), l) : l(t);
	}
	function d(t) {
		return r.interrupt = !1, r.parser.lazy[r.now().line] ? n(t) : (e.enter("tableDelimiterRow"), o = !1, z(t) ? H(e, f, "linePrefix", r.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4)(t) : f(t));
	}
	function f(t) {
		return t === 45 || t === 58 ? m(t) : t === 124 ? (o = !0, e.enter("tableCellDivider"), e.consume(t), e.exit("tableCellDivider"), p) : y(t);
	}
	function p(t) {
		return z(t) ? H(e, m, "whitespace")(t) : m(t);
	}
	function m(t) {
		return t === 58 ? (a += 1, o = !0, e.enter("tableDelimiterMarker"), e.consume(t), e.exit("tableDelimiterMarker"), h) : t === 45 ? (a += 1, h(t)) : t === null || L(t) ? v(t) : y(t);
	}
	function h(t) {
		return t === 45 ? (e.enter("tableDelimiterFiller"), g(t)) : y(t);
	}
	function g(t) {
		return t === 45 ? (e.consume(t), g) : t === 58 ? (o = !0, e.exit("tableDelimiterFiller"), e.enter("tableDelimiterMarker"), e.consume(t), e.exit("tableDelimiterMarker"), _) : (e.exit("tableDelimiterFiller"), _(t));
	}
	function _(t) {
		return z(t) ? H(e, v, "whitespace")(t) : v(t);
	}
	function v(n) {
		return n === 124 ? f(n) : n === null || L(n) ? !o || i !== a ? y(n) : (e.exit("tableDelimiterRow"), e.exit("tableHead"), t(n)) : y(n);
	}
	function y(e) {
		return n(e);
	}
	function b(t) {
		return e.enter("tableRow"), x(t);
	}
	function x(n) {
		return n === 124 ? (e.enter("tableCellDivider"), e.consume(n), e.exit("tableCellDivider"), x) : n === null || L(n) ? (e.exit("tableRow"), t(n)) : z(n) ? H(e, x, "whitespace")(n) : (e.enter("data"), S(n));
	}
	function S(t) {
		return t === null || t === 124 || R(t) ? (e.exit("data"), x(t)) : (e.consume(t), t === 92 ? ee : S);
	}
	function ee(t) {
		return t === 92 || t === 124 ? (e.consume(t), S) : S(t);
	}
}
function ap(e, t) {
	let n = -1, r = !0, i = 0, a = [
		0,
		0,
		0,
		0
	], o = [
		0,
		0,
		0,
		0
	], s = !1, c = 0, l, u, d, f = new tp();
	for (; ++n < e.length;) {
		let p = e[n], m = p[1];
		p[0] === "enter" ? m.type === "tableHead" ? (s = !1, c !== 0 && (sp(f, t, c, l, u), u = void 0, c = 0), l = {
			type: "table",
			start: Object.assign({}, m.start),
			end: Object.assign({}, m.end)
		}, f.add(n, 0, [[
			"enter",
			l,
			t
		]])) : m.type === "tableRow" || m.type === "tableDelimiterRow" ? (r = !0, d = void 0, a = [
			0,
			0,
			0,
			0
		], o = [
			0,
			n + 1,
			0,
			0
		], s && (s = !1, u = {
			type: "tableBody",
			start: Object.assign({}, m.start),
			end: Object.assign({}, m.end)
		}, f.add(n, 0, [[
			"enter",
			u,
			t
		]])), i = m.type === "tableDelimiterRow" ? 2 : u ? 3 : 1) : i && (m.type === "data" || m.type === "tableDelimiterMarker" || m.type === "tableDelimiterFiller") ? (r = !1, o[2] === 0 && (a[1] !== 0 && (o[0] = o[1], d = op(f, t, a, i, void 0, d), a = [
			0,
			0,
			0,
			0
		]), o[2] = n)) : m.type === "tableCellDivider" && (r ? r = !1 : (a[1] !== 0 && (o[0] = o[1], d = op(f, t, a, i, void 0, d)), a = o, o = [
			a[1],
			n,
			0,
			0
		])) : m.type === "tableHead" ? (s = !0, c = n) : m.type === "tableRow" || m.type === "tableDelimiterRow" ? (c = n, a[1] === 0 ? o[1] !== 0 && (d = op(f, t, o, i, n, d)) : (o[0] = o[1], d = op(f, t, a, i, n, d)), i = 0) : i && (m.type === "data" || m.type === "tableDelimiterMarker" || m.type === "tableDelimiterFiller") && (o[3] = n);
	}
	for (c !== 0 && sp(f, t, c, l, u), f.consume(t.events), n = -1; ++n < t.events.length;) {
		let e = t.events[n];
		e[0] === "enter" && e[1].type === "table" && (e[1]._align = rp(t.events, n));
	}
	return e;
}
function op(e, t, n, r, i, a) {
	let o = r === 1 ? "tableHeader" : r === 2 ? "tableDelimiter" : "tableData";
	n[0] !== 0 && (a.end = Object.assign({}, cp(t.events, n[0])), e.add(n[0], 0, [[
		"exit",
		a,
		t
	]]));
	let s = cp(t.events, n[1]);
	if (a = {
		type: o,
		start: Object.assign({}, s),
		end: Object.assign({}, s)
	}, e.add(n[1], 0, [[
		"enter",
		a,
		t
	]]), n[2] !== 0) {
		let i = cp(t.events, n[2]), a = cp(t.events, n[3]), o = {
			type: "tableContent",
			start: Object.assign({}, i),
			end: Object.assign({}, a)
		};
		if (e.add(n[2], 0, [[
			"enter",
			o,
			t
		]]), r !== 2) {
			let r = t.events[n[2]], i = t.events[n[3]];
			if (r[1].end = Object.assign({}, i[1].end), r[1].type = "chunkText", r[1].contentType = "text", n[3] > n[2] + 1) {
				let t = n[2] + 1, r = n[3] - n[2] - 1;
				e.add(t, r, []);
			}
		}
		e.add(n[3] + 1, 0, [[
			"exit",
			o,
			t
		]]);
	}
	return i !== void 0 && (a.end = Object.assign({}, cp(t.events, i)), e.add(i, 0, [[
		"exit",
		a,
		t
	]]), a = void 0), a;
}
function sp(e, t, n, r, i) {
	let a = [], o = cp(t.events, n);
	i && (i.end = Object.assign({}, o), a.push([
		"exit",
		i,
		t
	])), r.end = Object.assign({}, o), a.push([
		"exit",
		r,
		t
	]), e.add(n + 1, 0, a);
}
function cp(e, t) {
	let n = e[t], r = n[0] === "enter" ? "start" : "end";
	return n[1][r];
}
// ../../node_modules/micromark-extension-gfm-task-list-item/lib/syntax.js
var lp = {
	name: "tasklistCheck",
	tokenize: function(e, t, n) {
		let r = this;
		return function(t) {
			return r.previous !== null || !r._gfmTasklistFirstContentOfListItem ? n(t) : (e.enter("taskListCheck"), e.enter("taskListCheckMarker"), e.consume(t), e.exit("taskListCheckMarker"), i);
		};
		function i(t) {
			return R(t) ? (e.enter("taskListCheckValueUnchecked"), e.consume(t), e.exit("taskListCheckValueUnchecked"), a) : t === 88 || t === 120 ? (e.enter("taskListCheckValueChecked"), e.consume(t), e.exit("taskListCheckValueChecked"), a) : n(t);
		}
		function a(t) {
			return t === 93 ? (e.enter("taskListCheckMarker"), e.consume(t), e.exit("taskListCheckMarker"), e.exit("taskListCheck"), o) : n(t);
		}
		function o(r) {
			return L(r) ? t(r) : z(r) ? e.check({ tokenize: up }, t, n)(r) : n(r);
		}
	}
};
function up(e, t, n) {
	return H(e, function(e) {
		return e === null ? n(e) : t(e);
	}, "whitespace");
}
// ../../node_modules/micromark-extension-gfm/index.js
function dp(e) {
	return ut([
		{ text: K },
		{
			document: { 91: {
				name: "gfmFootnoteDefinition",
				tokenize: hf,
				continuation: { tokenize: gf },
				exit: _f
			} },
			text: {
				91: {
					name: "gfmFootnoteCall",
					tokenize: mf
				},
				93: {
					name: "gfmPotentialFootnoteCall",
					add: "after",
					tokenize: ff,
					resolveTo: pf
				}
			}
		},
		ep(e),
		{ flow: { null: {
			name: "table",
			tokenize: ip,
			resolveAll: ap
		} } },
		{ text: { 91: lp } }
	]);
}
// ../../node_modules/remark-gfm/lib/index.js
var fp = {};
function pp(e) {
	let t = this, n = e || fp, r = t.data(), i = r.micromarkExtensions ||= [], a = r.fromMarkdownExtensions ||= [], o = r.toMarkdownExtensions ||= [];
	i.push(dp(n)), a.push(pd()), o.push(md(n));
}
// ../ui-foundation/src/lib/CopyActionButton.tsx
function mp({ status: e, idleClassName: t, className: n, appearance: r = "ghost", size: i = "xs", ...a }) {
	let u = /* @__PURE__ */ _(c, {});
	return e === "copied" && (u = /* @__PURE__ */ _(l, {})), e === "error" && (u = /* @__PURE__ */ _(d, {})), /* @__PURE__ */ _(o, {
		...a,
		type: "button",
		"data-copied": e === "copied" || void 0,
		"data-copy-error": e === "error" || void 0,
		className: s(n, e === "idle" && t),
		appearance: r,
		size: i,
		iconOnly: !0,
		leadingIcon: u
	});
}
// ../ui-foundation/src/lib/icons/ExternalLinkIcon.tsx
function hp({ className: e, strokeWidth: t = a }) {
	return /* @__PURE__ */ _(r, {
		"data-pc-ui": "",
		size: 16,
		"aria-hidden": "true",
		focusable: "false",
		className: e,
		strokeWidth: t
	});
}
// ../ui-foundation/src/lib/Tag.tsx
function gp({ as: e, children: t, className: n, theme: r, size: a = "md", style: o, ...s }) {
	let c = e ?? "span", l = c === "button", u = c === "code", d = _p[a];
	return m(c, {
		...s,
		"data-pc-ui": "",
		...r ? { "data-theme": r } : {},
		style: o,
		className: i(u ? "inline-block max-w-full overflow-x-auto whitespace-nowrap break-normal [overflow-wrap:normal] align-middle" : "inline-flex items-center", "[background:var(--pc-resolved-theme-surface)] text-[var(--pc-resolved-theme-foreground)]", "pc-pseudo-mono gap-1 border border-transparent rounded-[var(--pc-radius-tag,var(--pc-radius-2xl))]", "[font-family:var(--pc-font-tag-family,inherit)]", l && [
			"max-w-full cursor-pointer gap-1 transition-colors duration-[var(--pc-motion-duration-control,100ms)] ease-[var(--pc-motion-ease-reveal)]",
			"hover:[background:var(--pc-resolved-context-hover,var(--pc-resolved-theme-muted-background))]",
			"focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--pc-resolved-context-focus,var(--pc-resolved-theme-foreground))]",
			"forced-colors:focus-visible:outline-solid forced-colors:focus-visible:outline-2 forced-colors:focus-visible:outline-offset-2 forced-colors:focus-visible:outline-[CanvasText]",
			"disabled:cursor-not-allowed disabled:opacity-60"
		], d, u ? "font-mono" : void 0, n)
	}, t);
}
var _p = {
	xl: "min-h-7 px-3 py-1 font-medium text-sm leading-none",
	lg: "min-h-6 px-2.5 py-1 font-medium text-sm leading-none",
	md: "min-h-5 px-2 py-0.5 font-medium text-xs leading-none",
	sm: "min-h-5 px-2 py-0.5 font-medium text-xs leading-none",
	xs: "min-h-4 px-1.5 py-0.5 font-medium text-[11px] leading-none"
};
// ../../node_modules/comma-separated-tokens/index.js
function em(e, t) {
	let n = t || {};
	return (e[e.length - 1] === "" ? [...e, ""] : e).join((n.padRight ? " " : "") + "," + (n.padLeft === !1 ? "" : " ")).trim();
}
// ../../node_modules/estree-util-is-identifier-name/lib/index.js
var tm = /^[$_\p{ID_Start}][$_\u{200C}\u{200D}\p{ID_Continue}]*$/u, nm = /^[$_\p{ID_Start}][-$_\u{200C}\u{200D}\p{ID_Continue}]*$/u, rm = {};
function im(e, t) {
	return ((t || rm).jsx ? nm : tm).test(e);
}
// ../../node_modules/hast-util-whitespace/lib/index.js
var am = /[ \t\n\f\r]/g;
function om(e) {
	return e.replace(am, "") === "";
}
// ../../node_modules/property-information/lib/util/schema.js
var sm = class {
	constructor(e, t, n) {
		this.normal = t, this.property = e, n && (this.space = n);
	}
};
sm.prototype.normal = {}, sm.prototype.property = {}, sm.prototype.space = void 0;
// ../../node_modules/property-information/lib/util/merge.js
function cm(e, t) {
	let n = {}, r = {};
	for (let t of e) Object.assign(n, t.property), Object.assign(r, t.normal);
	return new sm(n, r, t);
}
// ../../node_modules/property-information/lib/normalize.js
function lm(e) {
	return e.toLowerCase();
}
// ../../node_modules/property-information/lib/util/info.js
var q = class {
	constructor(e, t) {
		this.attribute = t, this.property = e;
	}
};
q.prototype.attribute = "", q.prototype.booleanish = !1, q.prototype.boolean = !1, q.prototype.commaOrSpaceSeparated = !1, q.prototype.commaSeparated = !1, q.prototype.defined = !1, q.prototype.mustUseProperty = !1, q.prototype.number = !1, q.prototype.overloadedBoolean = !1, q.prototype.property = "", q.prototype.spaceSeparated = !1, q.prototype.space = void 0;
// ../../node_modules/property-information/lib/util/types.js
var um = /* @__PURE__ */ e({
	boolean: () => J,
	booleanish: () => Y,
	commaOrSpaceSeparated: () => Q,
	commaSeparated: () => pm,
	number: () => X,
	overloadedBoolean: () => fm,
	spaceSeparated: () => Z
}), dm = 0, J = $(), Y = $(), fm = $(), X = $(), Z = $(), pm = $(), Q = $();
function $() {
	return 2 ** ++dm;
}
// ../../node_modules/property-information/lib/util/defined-info.js
var mm = Object.keys(um), hm = class extends q {
	constructor(e, t, n, r) {
		let i = -1;
		if (super(e, t), gm(this, "space", r), typeof n == "number") for (; ++i < mm.length;) {
			let e = mm[i];
			gm(this, mm[i], (n & um[e]) === um[e]);
		}
	}
};
hm.prototype.defined = !0;
function gm(e, t, n) {
	n && (e[t] = n);
}
// ../../node_modules/property-information/lib/util/create.js
function _m(e) {
	let t = {}, n = {};
	for (let [r, i] of Object.entries(e.properties)) {
		let a = new hm(r, e.transform(e.attributes || {}, r), i, e.space);
		e.mustUseProperty && e.mustUseProperty.includes(r) && (a.mustUseProperty = !0), t[r] = a, n[lm(r)] = r, n[lm(a.attribute)] = r;
	}
	return new sm(t, n, e.space);
}
// ../../node_modules/property-information/lib/aria.js
var eh = _m({
	properties: {
		ariaActiveDescendant: null,
		ariaAtomic: Y,
		ariaAutoComplete: null,
		ariaBusy: Y,
		ariaChecked: Y,
		ariaColCount: X,
		ariaColIndex: X,
		ariaColSpan: X,
		ariaControls: Z,
		ariaCurrent: null,
		ariaDescribedBy: Z,
		ariaDetails: null,
		ariaDisabled: Y,
		ariaDropEffect: Z,
		ariaErrorMessage: null,
		ariaExpanded: Y,
		ariaFlowTo: Z,
		ariaGrabbed: Y,
		ariaHasPopup: null,
		ariaHidden: Y,
		ariaInvalid: null,
		ariaKeyShortcuts: null,
		ariaLabel: null,
		ariaLabelledBy: Z,
		ariaLevel: X,
		ariaLive: null,
		ariaModal: Y,
		ariaMultiLine: Y,
		ariaMultiSelectable: Y,
		ariaOrientation: null,
		ariaOwns: Z,
		ariaPlaceholder: null,
		ariaPosInSet: X,
		ariaPressed: Y,
		ariaReadOnly: Y,
		ariaRelevant: null,
		ariaRequired: Y,
		ariaRoleDescription: Z,
		ariaRowCount: X,
		ariaRowIndex: X,
		ariaRowSpan: X,
		ariaSelected: Y,
		ariaSetSize: X,
		ariaSort: null,
		ariaValueMax: X,
		ariaValueMin: X,
		ariaValueNow: X,
		ariaValueText: null,
		role: null
	},
	transform(e, t) {
		return t === "role" ? t : "aria-" + t.slice(4).toLowerCase();
	}
});
// ../../node_modules/property-information/lib/util/case-sensitive-transform.js
function th(e, t) {
	return t in e ? e[t] : t;
}
// ../../node_modules/property-information/lib/util/case-insensitive-transform.js
function nh(e, t) {
	return th(e, t.toLowerCase());
}
// ../../node_modules/property-information/lib/html.js
var rh = _m({
	attributes: {
		acceptcharset: "accept-charset",
		classname: "class",
		htmlfor: "for",
		httpequiv: "http-equiv"
	},
	mustUseProperty: [
		"checked",
		"multiple",
		"muted",
		"selected"
	],
	properties: {
		abbr: null,
		accept: pm,
		acceptCharset: Z,
		accessKey: Z,
		action: null,
		allow: null,
		allowFullScreen: J,
		allowPaymentRequest: J,
		allowUserMedia: J,
		alt: null,
		as: null,
		async: J,
		autoCapitalize: null,
		autoComplete: Z,
		autoFocus: J,
		autoPlay: J,
		blocking: Z,
		capture: null,
		charSet: null,
		checked: J,
		cite: null,
		className: Z,
		cols: X,
		colSpan: null,
		content: null,
		contentEditable: Y,
		controls: J,
		controlsList: Z,
		coords: X | pm,
		crossOrigin: null,
		data: null,
		dateTime: null,
		decoding: null,
		default: J,
		defer: J,
		dir: null,
		dirName: null,
		disabled: J,
		download: fm,
		draggable: Y,
		encType: null,
		enterKeyHint: null,
		fetchPriority: null,
		form: null,
		formAction: null,
		formEncType: null,
		formMethod: null,
		formNoValidate: J,
		formTarget: null,
		headers: Z,
		height: X,
		hidden: fm,
		high: X,
		href: null,
		hrefLang: null,
		htmlFor: Z,
		httpEquiv: Z,
		id: null,
		imageSizes: null,
		imageSrcSet: null,
		inert: J,
		inputMode: null,
		integrity: null,
		is: null,
		isMap: J,
		itemId: null,
		itemProp: Z,
		itemRef: Z,
		itemScope: J,
		itemType: Z,
		kind: null,
		label: null,
		lang: null,
		language: null,
		list: null,
		loading: null,
		loop: J,
		low: X,
		manifest: null,
		max: null,
		maxLength: X,
		media: null,
		method: null,
		min: null,
		minLength: X,
		multiple: J,
		muted: J,
		name: null,
		nonce: null,
		noModule: J,
		noValidate: J,
		onAbort: null,
		onAfterPrint: null,
		onAuxClick: null,
		onBeforeMatch: null,
		onBeforePrint: null,
		onBeforeToggle: null,
		onBeforeUnload: null,
		onBlur: null,
		onCancel: null,
		onCanPlay: null,
		onCanPlayThrough: null,
		onChange: null,
		onClick: null,
		onClose: null,
		onContextLost: null,
		onContextMenu: null,
		onContextRestored: null,
		onCopy: null,
		onCueChange: null,
		onCut: null,
		onDblClick: null,
		onDrag: null,
		onDragEnd: null,
		onDragEnter: null,
		onDragExit: null,
		onDragLeave: null,
		onDragOver: null,
		onDragStart: null,
		onDrop: null,
		onDurationChange: null,
		onEmptied: null,
		onEnded: null,
		onError: null,
		onFocus: null,
		onFormData: null,
		onHashChange: null,
		onInput: null,
		onInvalid: null,
		onKeyDown: null,
		onKeyPress: null,
		onKeyUp: null,
		onLanguageChange: null,
		onLoad: null,
		onLoadedData: null,
		onLoadedMetadata: null,
		onLoadEnd: null,
		onLoadStart: null,
		onMessage: null,
		onMessageError: null,
		onMouseDown: null,
		onMouseEnter: null,
		onMouseLeave: null,
		onMouseMove: null,
		onMouseOut: null,
		onMouseOver: null,
		onMouseUp: null,
		onOffline: null,
		onOnline: null,
		onPageHide: null,
		onPageShow: null,
		onPaste: null,
		onPause: null,
		onPlay: null,
		onPlaying: null,
		onPopState: null,
		onProgress: null,
		onRateChange: null,
		onRejectionHandled: null,
		onReset: null,
		onResize: null,
		onScroll: null,
		onScrollEnd: null,
		onSecurityPolicyViolation: null,
		onSeeked: null,
		onSeeking: null,
		onSelect: null,
		onSlotChange: null,
		onStalled: null,
		onStorage: null,
		onSubmit: null,
		onSuspend: null,
		onTimeUpdate: null,
		onToggle: null,
		onUnhandledRejection: null,
		onUnload: null,
		onVolumeChange: null,
		onWaiting: null,
		onWheel: null,
		open: J,
		optimum: X,
		pattern: null,
		ping: Z,
		placeholder: null,
		playsInline: J,
		popover: null,
		popoverTarget: null,
		popoverTargetAction: null,
		poster: null,
		preload: null,
		readOnly: J,
		referrerPolicy: null,
		rel: Z,
		required: J,
		reversed: J,
		rows: X,
		rowSpan: X,
		sandbox: Z,
		scope: null,
		scoped: J,
		seamless: J,
		selected: J,
		shadowRootClonable: J,
		shadowRootDelegatesFocus: J,
		shadowRootMode: null,
		shape: null,
		size: X,
		sizes: null,
		slot: null,
		span: X,
		spellCheck: Y,
		src: null,
		srcDoc: null,
		srcLang: null,
		srcSet: null,
		start: X,
		step: null,
		style: null,
		tabIndex: X,
		target: null,
		title: null,
		translate: null,
		type: null,
		typeMustMatch: J,
		useMap: null,
		value: Y,
		width: X,
		wrap: null,
		writingSuggestions: null,
		align: null,
		aLink: null,
		archive: Z,
		axis: null,
		background: null,
		bgColor: null,
		border: X,
		borderColor: null,
		bottomMargin: X,
		cellPadding: null,
		cellSpacing: null,
		char: null,
		charOff: null,
		classId: null,
		clear: null,
		code: null,
		codeBase: null,
		codeType: null,
		color: null,
		compact: J,
		declare: J,
		event: null,
		face: null,
		frame: null,
		frameBorder: null,
		hSpace: X,
		leftMargin: X,
		link: null,
		longDesc: null,
		lowSrc: null,
		marginHeight: X,
		marginWidth: X,
		noResize: J,
		noHref: J,
		noShade: J,
		noWrap: J,
		object: null,
		profile: null,
		prompt: null,
		rev: null,
		rightMargin: X,
		rules: null,
		scheme: null,
		scrolling: Y,
		standby: null,
		summary: null,
		text: null,
		topMargin: X,
		valueType: null,
		version: null,
		vAlign: null,
		vLink: null,
		vSpace: X,
		allowTransparency: null,
		autoCorrect: null,
		autoSave: null,
		disablePictureInPicture: J,
		disableRemotePlayback: J,
		prefix: null,
		property: null,
		results: X,
		security: null,
		unselectable: null
	},
	space: "html",
	transform: nh
}), ih = _m({
	attributes: {
		accentHeight: "accent-height",
		alignmentBaseline: "alignment-baseline",
		arabicForm: "arabic-form",
		baselineShift: "baseline-shift",
		capHeight: "cap-height",
		className: "class",
		clipPath: "clip-path",
		clipRule: "clip-rule",
		colorInterpolation: "color-interpolation",
		colorInterpolationFilters: "color-interpolation-filters",
		colorProfile: "color-profile",
		colorRendering: "color-rendering",
		crossOrigin: "crossorigin",
		dataType: "datatype",
		dominantBaseline: "dominant-baseline",
		enableBackground: "enable-background",
		fillOpacity: "fill-opacity",
		fillRule: "fill-rule",
		floodColor: "flood-color",
		floodOpacity: "flood-opacity",
		fontFamily: "font-family",
		fontSize: "font-size",
		fontSizeAdjust: "font-size-adjust",
		fontStretch: "font-stretch",
		fontStyle: "font-style",
		fontVariant: "font-variant",
		fontWeight: "font-weight",
		glyphName: "glyph-name",
		glyphOrientationHorizontal: "glyph-orientation-horizontal",
		glyphOrientationVertical: "glyph-orientation-vertical",
		hrefLang: "hreflang",
		horizAdvX: "horiz-adv-x",
		horizOriginX: "horiz-origin-x",
		horizOriginY: "horiz-origin-y",
		imageRendering: "image-rendering",
		letterSpacing: "letter-spacing",
		lightingColor: "lighting-color",
		markerEnd: "marker-end",
		markerMid: "marker-mid",
		markerStart: "marker-start",
		navDown: "nav-down",
		navDownLeft: "nav-down-left",
		navDownRight: "nav-down-right",
		navLeft: "nav-left",
		navNext: "nav-next",
		navPrev: "nav-prev",
		navRight: "nav-right",
		navUp: "nav-up",
		navUpLeft: "nav-up-left",
		navUpRight: "nav-up-right",
		onAbort: "onabort",
		onActivate: "onactivate",
		onAfterPrint: "onafterprint",
		onBeforePrint: "onbeforeprint",
		onBegin: "onbegin",
		onCancel: "oncancel",
		onCanPlay: "oncanplay",
		onCanPlayThrough: "oncanplaythrough",
		onChange: "onchange",
		onClick: "onclick",
		onClose: "onclose",
		onCopy: "oncopy",
		onCueChange: "oncuechange",
		onCut: "oncut",
		onDblClick: "ondblclick",
		onDrag: "ondrag",
		onDragEnd: "ondragend",
		onDragEnter: "ondragenter",
		onDragExit: "ondragexit",
		onDragLeave: "ondragleave",
		onDragOver: "ondragover",
		onDragStart: "ondragstart",
		onDrop: "ondrop",
		onDurationChange: "ondurationchange",
		onEmptied: "onemptied",
		onEnd: "onend",
		onEnded: "onended",
		onError: "onerror",
		onFocus: "onfocus",
		onFocusIn: "onfocusin",
		onFocusOut: "onfocusout",
		onHashChange: "onhashchange",
		onInput: "oninput",
		onInvalid: "oninvalid",
		onKeyDown: "onkeydown",
		onKeyPress: "onkeypress",
		onKeyUp: "onkeyup",
		onLoad: "onload",
		onLoadedData: "onloadeddata",
		onLoadedMetadata: "onloadedmetadata",
		onLoadStart: "onloadstart",
		onMessage: "onmessage",
		onMouseDown: "onmousedown",
		onMouseEnter: "onmouseenter",
		onMouseLeave: "onmouseleave",
		onMouseMove: "onmousemove",
		onMouseOut: "onmouseout",
		onMouseOver: "onmouseover",
		onMouseUp: "onmouseup",
		onMouseWheel: "onmousewheel",
		onOffline: "onoffline",
		onOnline: "ononline",
		onPageHide: "onpagehide",
		onPageShow: "onpageshow",
		onPaste: "onpaste",
		onPause: "onpause",
		onPlay: "onplay",
		onPlaying: "onplaying",
		onPopState: "onpopstate",
		onProgress: "onprogress",
		onRateChange: "onratechange",
		onRepeat: "onrepeat",
		onReset: "onreset",
		onResize: "onresize",
		onScroll: "onscroll",
		onSeeked: "onseeked",
		onSeeking: "onseeking",
		onSelect: "onselect",
		onShow: "onshow",
		onStalled: "onstalled",
		onStorage: "onstorage",
		onSubmit: "onsubmit",
		onSuspend: "onsuspend",
		onTimeUpdate: "ontimeupdate",
		onToggle: "ontoggle",
		onUnload: "onunload",
		onVolumeChange: "onvolumechange",
		onWaiting: "onwaiting",
		onZoom: "onzoom",
		overlinePosition: "overline-position",
		overlineThickness: "overline-thickness",
		paintOrder: "paint-order",
		panose1: "panose-1",
		pointerEvents: "pointer-events",
		referrerPolicy: "referrerpolicy",
		renderingIntent: "rendering-intent",
		shapeRendering: "shape-rendering",
		stopColor: "stop-color",
		stopOpacity: "stop-opacity",
		strikethroughPosition: "strikethrough-position",
		strikethroughThickness: "strikethrough-thickness",
		strokeDashArray: "stroke-dasharray",
		strokeDashOffset: "stroke-dashoffset",
		strokeLineCap: "stroke-linecap",
		strokeLineJoin: "stroke-linejoin",
		strokeMiterLimit: "stroke-miterlimit",
		strokeOpacity: "stroke-opacity",
		strokeWidth: "stroke-width",
		tabIndex: "tabindex",
		textAnchor: "text-anchor",
		textDecoration: "text-decoration",
		textRendering: "text-rendering",
		transformOrigin: "transform-origin",
		typeOf: "typeof",
		underlinePosition: "underline-position",
		underlineThickness: "underline-thickness",
		unicodeBidi: "unicode-bidi",
		unicodeRange: "unicode-range",
		unitsPerEm: "units-per-em",
		vAlphabetic: "v-alphabetic",
		vHanging: "v-hanging",
		vIdeographic: "v-ideographic",
		vMathematical: "v-mathematical",
		vectorEffect: "vector-effect",
		vertAdvY: "vert-adv-y",
		vertOriginX: "vert-origin-x",
		vertOriginY: "vert-origin-y",
		wordSpacing: "word-spacing",
		writingMode: "writing-mode",
		xHeight: "x-height",
		playbackOrder: "playbackorder",
		timelineBegin: "timelinebegin"
	},
	properties: {
		about: Q,
		accentHeight: X,
		accumulate: null,
		additive: null,
		alignmentBaseline: null,
		alphabetic: X,
		amplitude: X,
		arabicForm: null,
		ascent: X,
		attributeName: null,
		attributeType: null,
		azimuth: X,
		bandwidth: null,
		baselineShift: null,
		baseFrequency: null,
		baseProfile: null,
		bbox: null,
		begin: null,
		bias: X,
		by: null,
		calcMode: null,
		capHeight: X,
		className: Z,
		clip: null,
		clipPath: null,
		clipPathUnits: null,
		clipRule: null,
		color: null,
		colorInterpolation: null,
		colorInterpolationFilters: null,
		colorProfile: null,
		colorRendering: null,
		content: null,
		contentScriptType: null,
		contentStyleType: null,
		crossOrigin: null,
		cursor: null,
		cx: null,
		cy: null,
		d: null,
		dataType: null,
		defaultAction: null,
		descent: X,
		diffuseConstant: X,
		direction: null,
		display: null,
		dur: null,
		divisor: X,
		dominantBaseline: null,
		download: J,
		dx: null,
		dy: null,
		edgeMode: null,
		editable: null,
		elevation: X,
		enableBackground: null,
		end: null,
		event: null,
		exponent: X,
		externalResourcesRequired: null,
		fill: null,
		fillOpacity: X,
		fillRule: null,
		filter: null,
		filterRes: null,
		filterUnits: null,
		floodColor: null,
		floodOpacity: null,
		focusable: null,
		focusHighlight: null,
		fontFamily: null,
		fontSize: null,
		fontSizeAdjust: null,
		fontStretch: null,
		fontStyle: null,
		fontVariant: null,
		fontWeight: null,
		format: null,
		fr: null,
		from: null,
		fx: null,
		fy: null,
		g1: pm,
		g2: pm,
		glyphName: pm,
		glyphOrientationHorizontal: null,
		glyphOrientationVertical: null,
		glyphRef: null,
		gradientTransform: null,
		gradientUnits: null,
		handler: null,
		hanging: X,
		hatchContentUnits: null,
		hatchUnits: null,
		height: null,
		href: null,
		hrefLang: null,
		horizAdvX: X,
		horizOriginX: X,
		horizOriginY: X,
		id: null,
		ideographic: X,
		imageRendering: null,
		initialVisibility: null,
		in: null,
		in2: null,
		intercept: X,
		k: X,
		k1: X,
		k2: X,
		k3: X,
		k4: X,
		kernelMatrix: Q,
		kernelUnitLength: null,
		keyPoints: null,
		keySplines: null,
		keyTimes: null,
		kerning: null,
		lang: null,
		lengthAdjust: null,
		letterSpacing: null,
		lightingColor: null,
		limitingConeAngle: X,
		local: null,
		markerEnd: null,
		markerMid: null,
		markerStart: null,
		markerHeight: null,
		markerUnits: null,
		markerWidth: null,
		mask: null,
		maskContentUnits: null,
		maskUnits: null,
		mathematical: null,
		max: null,
		media: null,
		mediaCharacterEncoding: null,
		mediaContentEncodings: null,
		mediaSize: X,
		mediaTime: null,
		method: null,
		min: null,
		mode: null,
		name: null,
		navDown: null,
		navDownLeft: null,
		navDownRight: null,
		navLeft: null,
		navNext: null,
		navPrev: null,
		navRight: null,
		navUp: null,
		navUpLeft: null,
		navUpRight: null,
		numOctaves: null,
		observer: null,
		offset: null,
		onAbort: null,
		onActivate: null,
		onAfterPrint: null,
		onBeforePrint: null,
		onBegin: null,
		onCancel: null,
		onCanPlay: null,
		onCanPlayThrough: null,
		onChange: null,
		onClick: null,
		onClose: null,
		onCopy: null,
		onCueChange: null,
		onCut: null,
		onDblClick: null,
		onDrag: null,
		onDragEnd: null,
		onDragEnter: null,
		onDragExit: null,
		onDragLeave: null,
		onDragOver: null,
		onDragStart: null,
		onDrop: null,
		onDurationChange: null,
		onEmptied: null,
		onEnd: null,
		onEnded: null,
		onError: null,
		onFocus: null,
		onFocusIn: null,
		onFocusOut: null,
		onHashChange: null,
		onInput: null,
		onInvalid: null,
		onKeyDown: null,
		onKeyPress: null,
		onKeyUp: null,
		onLoad: null,
		onLoadedData: null,
		onLoadedMetadata: null,
		onLoadStart: null,
		onMessage: null,
		onMouseDown: null,
		onMouseEnter: null,
		onMouseLeave: null,
		onMouseMove: null,
		onMouseOut: null,
		onMouseOver: null,
		onMouseUp: null,
		onMouseWheel: null,
		onOffline: null,
		onOnline: null,
		onPageHide: null,
		onPageShow: null,
		onPaste: null,
		onPause: null,
		onPlay: null,
		onPlaying: null,
		onPopState: null,
		onProgress: null,
		onRateChange: null,
		onRepeat: null,
		onReset: null,
		onResize: null,
		onScroll: null,
		onSeeked: null,
		onSeeking: null,
		onSelect: null,
		onShow: null,
		onStalled: null,
		onStorage: null,
		onSubmit: null,
		onSuspend: null,
		onTimeUpdate: null,
		onToggle: null,
		onUnload: null,
		onVolumeChange: null,
		onWaiting: null,
		onZoom: null,
		opacity: null,
		operator: null,
		order: null,
		orient: null,
		orientation: null,
		origin: null,
		overflow: null,
		overlay: null,
		overlinePosition: X,
		overlineThickness: X,
		paintOrder: null,
		panose1: null,
		path: null,
		pathLength: X,
		patternContentUnits: null,
		patternTransform: null,
		patternUnits: null,
		phase: null,
		ping: Z,
		pitch: null,
		playbackOrder: null,
		pointerEvents: null,
		points: null,
		pointsAtX: X,
		pointsAtY: X,
		pointsAtZ: X,
		preserveAlpha: null,
		preserveAspectRatio: null,
		primitiveUnits: null,
		propagate: null,
		property: Q,
		r: null,
		radius: null,
		referrerPolicy: null,
		refX: null,
		refY: null,
		rel: Q,
		rev: Q,
		renderingIntent: null,
		repeatCount: null,
		repeatDur: null,
		requiredExtensions: Q,
		requiredFeatures: Q,
		requiredFonts: Q,
		requiredFormats: Q,
		resource: null,
		restart: null,
		result: null,
		rotate: null,
		rx: null,
		ry: null,
		scale: null,
		seed: null,
		shapeRendering: null,
		side: null,
		slope: null,
		snapshotTime: null,
		specularConstant: X,
		specularExponent: X,
		spreadMethod: null,
		spacing: null,
		startOffset: null,
		stdDeviation: null,
		stemh: null,
		stemv: null,
		stitchTiles: null,
		stopColor: null,
		stopOpacity: null,
		strikethroughPosition: X,
		strikethroughThickness: X,
		string: null,
		stroke: null,
		strokeDashArray: Q,
		strokeDashOffset: null,
		strokeLineCap: null,
		strokeLineJoin: null,
		strokeMiterLimit: X,
		strokeOpacity: X,
		strokeWidth: null,
		style: null,
		surfaceScale: X,
		syncBehavior: null,
		syncBehaviorDefault: null,
		syncMaster: null,
		syncTolerance: null,
		syncToleranceDefault: null,
		systemLanguage: Q,
		tabIndex: X,
		tableValues: null,
		target: null,
		targetX: X,
		targetY: X,
		textAnchor: null,
		textDecoration: null,
		textRendering: null,
		textLength: null,
		timelineBegin: null,
		title: null,
		transformBehavior: null,
		type: null,
		typeOf: Q,
		to: null,
		transform: null,
		transformOrigin: null,
		u1: null,
		u2: null,
		underlinePosition: X,
		underlineThickness: X,
		unicode: null,
		unicodeBidi: null,
		unicodeRange: null,
		unitsPerEm: X,
		values: null,
		vAlphabetic: X,
		vMathematical: X,
		vectorEffect: null,
		vHanging: X,
		vIdeographic: X,
		version: null,
		vertAdvY: X,
		vertOriginX: X,
		vertOriginY: X,
		viewBox: null,
		viewTarget: null,
		visibility: null,
		width: null,
		widths: null,
		wordSpacing: null,
		writingMode: null,
		x: null,
		x1: null,
		x2: null,
		xChannelSelector: null,
		xHeight: X,
		y: null,
		y1: null,
		y2: null,
		yChannelSelector: null,
		z: null,
		zoomAndPan: null
	},
	space: "svg",
	transform: th
}), ah = _m({
	properties: {
		xLinkActuate: null,
		xLinkArcRole: null,
		xLinkHref: null,
		xLinkRole: null,
		xLinkShow: null,
		xLinkTitle: null,
		xLinkType: null
	},
	space: "xlink",
	transform(e, t) {
		return "xlink:" + t.slice(5).toLowerCase();
	}
}), oh = _m({
	attributes: { xmlnsxlink: "xmlns:xlink" },
	properties: {
		xmlnsXLink: null,
		xmlns: null
	},
	space: "xmlns",
	transform: nh
}), sh = _m({
	properties: {
		xmlBase: null,
		xmlLang: null,
		xmlSpace: null
	},
	space: "xml",
	transform(e, t) {
		return "xml:" + t.slice(3).toLowerCase();
	}
}), ch = {
	classId: "classID",
	dataType: "datatype",
	itemId: "itemID",
	strokeDashArray: "strokeDasharray",
	strokeDashOffset: "strokeDashoffset",
	strokeLineCap: "strokeLinecap",
	strokeLineJoin: "strokeLinejoin",
	strokeMiterLimit: "strokeMiterlimit",
	typeOf: "typeof",
	xLinkActuate: "xlinkActuate",
	xLinkArcRole: "xlinkArcrole",
	xLinkHref: "xlinkHref",
	xLinkRole: "xlinkRole",
	xLinkShow: "xlinkShow",
	xLinkTitle: "xlinkTitle",
	xLinkType: "xlinkType",
	xmlnsXLink: "xmlnsXlink"
}, lh = /[A-Z]/g, uh = /-[a-z]/g, dh = /^data[-\w.:]+$/i;
function fh(e, t) {
	let n = lm(t), r = t, i = q;
	if (n in e.normal) return e.property[e.normal[n]];
	if (n.length > 4 && n.slice(0, 4) === "data" && dh.test(t)) {
		if (t.charAt(4) === "-") {
			let e = t.slice(5).replace(uh, mh);
			r = "data" + e.charAt(0).toUpperCase() + e.slice(1);
		} else {
			let e = t.slice(4);
			if (!uh.test(e)) {
				let n = e.replace(lh, ph);
				n.charAt(0) !== "-" && (n = "-" + n), t = "data" + n;
			}
		}
		i = hm;
	}
	return new i(r, t);
}
function ph(e) {
	return "-" + e.toLowerCase();
}
function mh(e) {
	return e.charAt(1).toUpperCase();
}
// ../../node_modules/property-information/index.js
var hh = cm([
	eh,
	rh,
	ah,
	oh,
	sh
], "html"), gh = cm([
	eh,
	ih,
	ah,
	oh,
	sh
], "svg"), _h = /* @__PURE__ */ n(((e, t) => {
	var n = /\/\*[^*]*\*+([^/*][^*]*\*+)*\//g, r = /\n/g, i = /^\s*/, a = /^(\*?[-#/*\\\w]+(\[[0-9a-z_-]+\])?)\s*/, o = /^:\s*/, s = /^((?:'(?:\\'|.)*?'|"(?:\\"|.)*?"|\([^)]*?\)|[^};])+)/, c = /^[;\s]*/, l = /^\s+|\s+$/g;
	function u(e) {
		return e ? e.replace(l, "") : "";
	}
	t.exports = function(e, t) {
		if (typeof e != "string") throw TypeError("First argument must be a string");
		if (!e) return [];
		t ||= {};
		var l = 1, d = 1;
		function f(e) {
			var t = e.match(r);
			t && (l += t.length);
			var n = e.lastIndexOf("\n");
			d = ~n ? e.length - n : d + e.length;
		}
		function p() {
			var e = {
				line: l,
				column: d
			};
			return function(t) {
				return t.position = new m(e), _(), t;
			};
		}
		function m(e) {
			this.start = e, this.end = {
				line: l,
				column: d
			}, this.source = t.source;
		}
		m.prototype.content = e;
		function h(n) {
			var r = /* @__PURE__ */ Error(t.source + ":" + l + ":" + d + ": " + n);
			if (r.reason = n, r.filename = t.source, r.line = l, r.column = d, r.source = e, !t.silent) throw r;
		}
		function g(t) {
			var n = t.exec(e);
			if (n) {
				var r = n[0];
				return f(r), e = e.slice(r.length), n;
			}
		}
		function _() {
			g(i);
		}
		function v(e) {
			var t;
			for (e ||= []; t = y();) t !== !1 && e.push(t);
			return e;
		}
		function y() {
			var t = p();
			if (e.charAt(0) == "/" && e.charAt(1) == "*") {
				for (var n = 2; e.charAt(n) != "" && (e.charAt(n) != "*" || e.charAt(n + 1) != "/");) ++n;
				if (n += 2, e.charAt(n - 1) === "") return h("End of comment missing");
				var r = e.slice(2, n - 2);
				return d += 2, f(r), e = e.slice(n), d += 2, t({
					type: "comment",
					comment: r
				});
			}
		}
		function b() {
			var e = p(), t = g(a);
			if (t) {
				if (y(), !g(o)) return h("property missing ':'");
				var r = g(s), i = e({
					type: "declaration",
					property: u(t[0].replace(n, "")),
					value: r ? u(r[0].replace(n, "")) : ""
				});
				return g(c), i;
			}
		}
		return _(), function() {
			var e = [];
			v(e);
			for (var t; t = b();) t !== !1 && (e.push(t), v(e));
			return e;
		}();
	};
})), eg = /* @__PURE__ */ n(((e, t, n) => {
	var r = n && n.__importDefault || function(e) {
		return e && e.__esModule ? e : { default: e };
	};
	Object.defineProperty(e, "__esModule", { value: !0 }), e.default = function(e, t) {
		let n = null;
		if (!e || typeof e != "string") return n;
		let r = (0, i.default)(e), a = typeof t == "function";
		return r.forEach((e) => {
			if (e.type !== "declaration") return;
			let { property: r, value: i } = e;
			a ? t(r, i, e) : i && (n ||= {}, n[r] = i);
		}), n;
	};
	var i = r(_h());
})), tg = /* @__PURE__ */ n(((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e.camelCase = void 0;
	var t = /^--[a-zA-Z0-9_-]+$/, n = /-([a-z])/g, r = /^[^-]+$/, i = /^-(webkit|moz|ms|o|khtml)-/, a = /^-(ms)-/, o = function(e) {
		return !e || r.test(e) || t.test(e);
	}, s = function(e, t) {
		return t.toUpperCase();
	}, c = function(e, t) {
		return `${t}-`;
	};
	e.camelCase = function(e, t) {
		return t === void 0 && (t = {}), o(e) ? e : (e = e.toLowerCase(), (e = t.reactCompat ? e.replace(a, c) : e.replace(i, c)).replace(n, s));
	};
})), ng = /* @__PURE__ */ n(((e, t, n) => {
	var r = (n && n.__importDefault || function(e) {
		return e && e.__esModule ? e : { default: e };
	})(eg()), i = tg();
	function a(e, t) {
		var n = {};
		return !e || typeof e != "string" || (0, r.default)(e, function(e, r) {
			e && r && (n[(0, i.camelCase)(e, t)] = r);
		}), n;
	}
	a.default = a, t.exports = a;
})), rg = ag("end"), ig = ag("start");
function ag(e) {
	return function(t) {
		let n = t && t.position && t.position[e] || {};
		if (typeof n.line == "number" && n.line > 0 && typeof n.column == "number" && n.column > 0) return {
			line: n.line,
			column: n.column,
			offset: typeof n.offset == "number" && n.offset > -1 ? n.offset : void 0
		};
	};
}
// ../../node_modules/hast-util-to-jsx-runtime/lib/index.js
var og = /* @__PURE__ */ t(ng(), 1), sg = {}.hasOwnProperty, cg = /* @__PURE__ */ new Map(), lg = /[A-Z]/g, ug = /* @__PURE__ */ new Set([
	"table",
	"tbody",
	"thead",
	"tfoot",
	"tr"
]), dg = /* @__PURE__ */ new Set(["td", "th"]), fg = "https://github.com/syntax-tree/hast-util-to-jsx-runtime";
function pg(e, t) {
	if (!t || t.Fragment === void 0) throw TypeError("Expected `Fragment` in options");
	let n = t.filePath || void 0, r;
	if (t.development) {
		if (typeof t.jsxDEV != "function") throw TypeError("Expected `jsxDEV` in options when `development: true`");
		r = function(e, t) {
			return function(n, r, i, a) {
				let o = Array.isArray(i.children), s = ig(n);
				return t(r, i, a, o, {
					columnNumber: s ? s.column - 1 : void 0,
					fileName: e,
					lineNumber: s ? s.line : void 0
				}, void 0);
			};
		}(n, t.jsxDEV);
	} else {
		if (typeof t.jsx != "function") throw TypeError("Expected `jsx` in production options");
		if (typeof t.jsxs != "function") throw TypeError("Expected `jsxs` in production options");
		r = function(e, t, n) {
			return function(e, r, i, a) {
				let o = Array.isArray(i.children) ? n : t;
				return a ? o(r, i, a) : o(r, i);
			};
		}(n, t.jsx, t.jsxs);
	}
	let i = {
		Fragment: t.Fragment,
		ancestors: [],
		components: t.components || {},
		create: r,
		elementAttributeNameCase: t.elementAttributeNameCase || "react",
		evaluater: t.createEvaluater ? t.createEvaluater() : void 0,
		filePath: n,
		ignoreInvalidStyle: t.ignoreInvalidStyle || !1,
		passKeys: t.passKeys !== !1,
		passNode: t.passNode || !1,
		schema: t.space === "svg" ? gh : hh,
		stylePropertyNameCase: t.stylePropertyNameCase || "dom",
		tableCellAlignToStyle: t.tableCellAlignToStyle !== !1
	}, a = mg(i, e, void 0);
	return a && typeof a != "string" ? a : i.create(e, i.Fragment, { children: a || void 0 }, void 0);
}
function mg(e, t, n) {
	if (t.type === "element") return hg(e, t, n);
	if (t.type === "mdxFlowExpression" || t.type === "mdxTextExpression") return gg(e, t);
	if (t.type === "mdxJsxFlowElement" || t.type === "mdxJsxTextElement") return _g(e, t, n);
	if (t.type === "mdxjsEsm") return function(e, t) {
		if (t.data && t.data.estree && e.evaluater) return e.evaluater.evaluateProgram(t.data.estree);
		c_(e, t.position);
	}(e, t);
	if (t.type === "root") return function(e, t, n) {
		let r = {};
		return t_(r, i_(e, t)), e.create(t, e.Fragment, r, n);
	}(e, t, n);
	if (t.type === "text") return t.value;
}
function hg(e, t, n) {
	let r = e.schema, i = r;
	t.tagName.toLowerCase() === "svg" && r.space === "html" && (i = gh, e.schema = i), e.ancestors.push(t);
	let a = s_(e, t.tagName, !1), o = n_(e, t), s = i_(e, t);
	return ug.has(t.tagName) && (s = s.filter(function(e) {
		return typeof e != "string" || !(typeof e == "object" ? e.type === "text" && om(e.value) : om(e));
	})), e_(e, o, a, t), t_(o, s), e.ancestors.pop(), e.schema = r, e.create(t, a, o, n);
}
function gg(e, t) {
	if (t.data && t.data.estree && e.evaluater) {
		let n = t.data.estree.body[0];
		return n.type, e.evaluater.evaluateExpression(n.expression);
	}
	c_(e, t.position);
}
function _g(e, t, n) {
	let r = e.schema, i = r;
	t.name === "svg" && r.space === "html" && (i = gh, e.schema = i), e.ancestors.push(t);
	let a = t.name === null ? e.Fragment : s_(e, t.name, !0), o = r_(e, t), s = i_(e, t);
	return e_(e, o, a, t), t_(o, s), e.ancestors.pop(), e.schema = r, e.create(t, a, o, n);
}
function e_(e, t, n, r) {
	typeof n != "string" && n !== e.Fragment && e.passNode && (t.node = r);
}
function t_(e, t) {
	if (t.length > 0) {
		let n = t.length > 1 ? t : t[0];
		n && (e.children = n);
	}
}
function n_(e, t) {
	let n = {}, r, i;
	for (i in t.properties) if (i !== "children" && sg.call(t.properties, i)) {
		let a = a_(e, i, t.properties[i]);
		if (a) {
			let [i, o] = a;
			e.tableCellAlignToStyle && i === "align" && typeof o == "string" && dg.has(t.tagName) ? r = o : n[i] = o;
		}
	}
	if (r) {
		let t = n.style ||= {};
		t[e.stylePropertyNameCase === "css" ? "text-align" : "textAlign"] = r;
	}
	return n;
}
function r_(e, t) {
	let n = {};
	for (let r of t.attributes) if (r.type === "mdxJsxExpressionAttribute") {
		if (r.data && r.data.estree && e.evaluater) {
			let t = r.data.estree.body[0];
			t.type;
			let i = t.expression;
			i.type;
			let a = i.properties[0];
			a.type, Object.assign(n, e.evaluater.evaluateExpression(a.argument));
		} else c_(e, t.position);
	} else {
		let i = r.name, a;
		if (r.value && typeof r.value == "object") {
			if (r.value.data && r.value.data.estree && e.evaluater) {
				let t = r.value.data.estree.body[0];
				t.type, a = e.evaluater.evaluateExpression(t.expression);
			} else c_(e, t.position);
		} else a = r.value === null || r.value;
		n[i] = a;
	}
	return n;
}
function i_(e, t) {
	let n = [], r = -1, i = e.passKeys ? /* @__PURE__ */ new Map() : cg;
	for (; ++r < t.children.length;) {
		let a = t.children[r], o;
		if (e.passKeys) {
			let e = a.type === "element" ? a.tagName : a.type === "mdxJsxFlowElement" || a.type === "mdxJsxTextElement" ? a.name : void 0;
			if (e) {
				let t = i.get(e) || 0;
				o = e + "-" + t, i.set(e, t + 1);
			}
		}
		let s = mg(e, a, o);
		s !== void 0 && n.push(s);
	}
	return n;
}
function a_(e, t, n) {
	let r = fh(e.schema, t);
	if (!(n == null || typeof n == "number" && Number.isNaN(n))) {
		if (Array.isArray(n) && (n = r.commaSeparated ? em(n) : n.join(" ").trim()), r.property === "style") {
			let t = typeof n == "object" ? n : o_(e, String(n));
			return e.stylePropertyNameCase === "css" && (t = l_(t)), ["style", t];
		}
		return [e.elementAttributeNameCase === "react" && r.space ? ch[r.property] || r.property : r.attribute, n];
	}
}
function o_(e, t) {
	try {
		return (0, og.default)(t, { reactCompat: !0 });
	} catch (t) {
		if (e.ignoreInvalidStyle) return {};
		let n = t, r = new D("Cannot parse `style` attribute", {
			ancestors: e.ancestors,
			cause: n,
			ruleId: "style",
			source: "hast-util-to-jsx-runtime"
		});
		throw r.file = e.filePath || void 0, r.url = fg + "#cannot-parse-style-attribute", r;
	}
}
function s_(e, t, n) {
	let r;
	if (!n) r = {
		type: "Literal",
		value: t
	};
	else if (t.includes(".")) {
		let e = t.split("."), n = -1, i;
		for (; ++n < e.length;) {
			let t = im(e[n]) ? {
				type: "Identifier",
				name: e[n]
			} : {
				type: "Literal",
				value: e[n]
			};
			i = i ? {
				type: "MemberExpression",
				object: i,
				property: t,
				computed: !!(n && t.type === "Literal"),
				optional: !1
			} : t;
		}
		r = i;
	} else r = im(t) && !/^[a-z]/.test(t) ? {
		type: "Identifier",
		name: t
	} : {
		type: "Literal",
		value: t
	};
	if (r.type === "Literal") {
		let t = r.value;
		return sg.call(e.components, t) ? e.components[t] : t;
	}
	if (e.evaluater) return e.evaluater.evaluateExpression(r);
	c_(e);
}
function c_(e, t) {
	let n = new D("Cannot handle MDX estrees without `createEvaluater`", {
		ancestors: e.ancestors,
		place: t,
		ruleId: "mdx-estree",
		source: "hast-util-to-jsx-runtime"
	});
	throw n.file = e.filePath || void 0, n.url = fg + "#cannot-handle-mdx-estrees-without-createevaluater", n;
}
function l_(e) {
	let t = {}, n;
	for (n in e) sg.call(e, n) && (t[u_(n)] = e[n]);
	return t;
}
function u_(e) {
	let t = e.replace(lg, d_);
	return t.slice(0, 3) === "ms-" && (t = "-" + t), t;
}
function d_(e) {
	return "-" + e.toLowerCase();
}
// ../../node_modules/html-url-attributes/lib/index.js
var f_ = {
	action: ["form"],
	cite: [
		"blockquote",
		"del",
		"ins",
		"q"
	],
	data: ["object"],
	formAction: ["button", "input"],
	href: [
		"a",
		"area",
		"base",
		"link"
	],
	icon: ["menuitem"],
	itemId: null,
	manifest: ["html"],
	ping: ["a", "area"],
	poster: ["video"],
	src: [
		"audio",
		"embed",
		"iframe",
		"img",
		"input",
		"script",
		"source",
		"track",
		"video"
	]
};
// ../../node_modules/mdast-util-to-hast/lib/revert.js
function p_(e, t) {
	let n = t.referenceType, r = "]";
	if (n === "collapsed" ? r += "[]" : n === "full" && (r += "[" + (t.label || t.identifier) + "]"), t.type === "imageReference") return [{
		type: "text",
		value: "![" + t.alt + r
	}];
	let i = e.all(t), a = i[0];
	a && a.type === "text" ? a.value = "[" + a.value : i.unshift({
		type: "text",
		value: "["
	});
	let o = i[i.length - 1];
	return o && o.type === "text" ? o.value += r : i.push({
		type: "text",
		value: r
	}), i;
}
function m_(e) {
	let t = !1;
	if (e.type === "list") {
		t = e.spread || !1;
		let n = e.children, r = -1;
		for (; !t && ++r < n.length;) t = h_(n[r]);
	}
	return t;
}
function h_(e) {
	return e.spread ?? e.children.length > 1;
}
// ../../node_modules/trim-lines/index.js
var g_ = 9, __ = 32;
function e1(e) {
	let t = String(e), n = /\r?\n|\r/g, r = n.exec(t), i = 0, a = [];
	for (; r;) a.push(t1(t.slice(i, r.index), i > 0, !0), r[0]), i = r.index + r[0].length, r = n.exec(t);
	return a.push(t1(t.slice(i), i > 0, !1)), a.join("");
}
function t1(e, t, n) {
	let r = 0, i = e.length;
	if (t) {
		let t = e.codePointAt(r);
		for (; t === g_ || t === __;) r++, t = e.codePointAt(r);
	}
	if (n) {
		let t = e.codePointAt(i - 1);
		for (; t === g_ || t === __;) i--, t = e.codePointAt(i - 1);
	}
	return i > r ? e.slice(r, i) : "";
}
// ../../node_modules/mdast-util-to-hast/lib/handlers/index.js
var n1 = {
	blockquote: 
	// ../../node_modules/mdast-util-to-hast/lib/handlers/blockquote.js
	function(e, t) {
		let n = {
			type: "element",
			tagName: "blockquote",
			properties: {},
			children: e.wrap(e.all(t), !0)
		};
		return e.patch(t, n), e.applyData(t, n);
	},
	break: 
	// ../../node_modules/mdast-util-to-hast/lib/handlers/break.js
	function(e, t) {
		let n = {
			type: "element",
			tagName: "br",
			properties: {},
			children: []
		};
		return e.patch(t, n), [e.applyData(t, n), {
			type: "text",
			value: "\n"
		}];
	},
	code: 
	// ../../node_modules/mdast-util-to-hast/lib/handlers/code.js
	function(e, t) {
		let n = t.value ? t.value + "\n" : "", r = {}, i = t.lang ? t.lang.split(/\s+/) : [];
		i.length > 0 && (r.className = ["language-" + i[0]]);
		let a = {
			type: "element",
			tagName: "code",
			properties: r,
			children: [{
				type: "text",
				value: n
			}]
		};
		return t.meta && (a.data = { meta: t.meta }), e.patch(t, a), a = e.applyData(t, a), a = {
			type: "element",
			tagName: "pre",
			properties: {},
			children: [a]
		}, e.patch(t, a), a;
	},
	delete: 
	// ../../node_modules/mdast-util-to-hast/lib/handlers/delete.js
	function(e, t) {
		let n = {
			type: "element",
			tagName: "del",
			properties: {},
			children: e.all(t)
		};
		return e.patch(t, n), e.applyData(t, n);
	},
	emphasis: 
	// ../../node_modules/mdast-util-to-hast/lib/handlers/emphasis.js
	function(e, t) {
		let n = {
			type: "element",
			tagName: "em",
			properties: {},
			children: e.all(t)
		};
		return e.patch(t, n), e.applyData(t, n);
	},
	footnoteReference: 
	// ../../node_modules/mdast-util-to-hast/lib/handlers/footnote-reference.js
	function(e, t) {
		let n = typeof e.options.clobberPrefix == "string" ? e.options.clobberPrefix : "user-content-", r = String(t.identifier).toUpperCase(), i = nn(r.toLowerCase()), a = e.footnoteOrder.indexOf(r), o, s = e.footnoteCounts.get(r);
		s === void 0 ? (s = 0, e.footnoteOrder.push(r), o = e.footnoteOrder.length) : o = a + 1, s += 1, e.footnoteCounts.set(r, s);
		let c = {
			type: "element",
			tagName: "a",
			properties: {
				href: "#" + n + "fn-" + i,
				id: n + "fnref-" + i + (s > 1 ? "-" + s : ""),
				dataFootnoteRef: !0,
				ariaDescribedBy: ["footnote-label"]
			},
			children: [{
				type: "text",
				value: String(o)
			}]
		};
		e.patch(t, c);
		let l = {
			type: "element",
			tagName: "sup",
			properties: {},
			children: [c]
		};
		return e.patch(t, l), e.applyData(t, l);
	},
	heading: 
	// ../../node_modules/mdast-util-to-hast/lib/handlers/heading.js
	function(e, t) {
		let n = {
			type: "element",
			tagName: "h" + t.depth,
			properties: {},
			children: e.all(t)
		};
		return e.patch(t, n), e.applyData(t, n);
	},
	html: 
	// ../../node_modules/mdast-util-to-hast/lib/handlers/html.js
	function(e, t) {
		if (e.options.allowDangerousHtml) {
			let n = {
				type: "raw",
				value: t.value
			};
			return e.patch(t, n), e.applyData(t, n);
		}
	},
	imageReference: 
	// ../../node_modules/mdast-util-to-hast/lib/handlers/image-reference.js
	function(e, t) {
		let n = String(t.identifier).toUpperCase(), r = e.definitionById.get(n);
		if (!r) return p_(e, t);
		let i = {
			src: nn(r.url || ""),
			alt: t.alt
		};
		r.title !== null && r.title !== void 0 && (i.title = r.title);
		let a = {
			type: "element",
			tagName: "img",
			properties: i,
			children: []
		};
		return e.patch(t, a), e.applyData(t, a);
	},
	image: 
	// ../../node_modules/mdast-util-to-hast/lib/handlers/image.js
	function(e, t) {
		let n = { src: nn(t.url) };
		t.alt !== null && t.alt !== void 0 && (n.alt = t.alt), t.title !== null && t.title !== void 0 && (n.title = t.title);
		let r = {
			type: "element",
			tagName: "img",
			properties: n,
			children: []
		};
		return e.patch(t, r), e.applyData(t, r);
	},
	inlineCode: 
	// ../../node_modules/mdast-util-to-hast/lib/handlers/inline-code.js
	function(e, t) {
		let n = {
			type: "text",
			value: t.value.replace(/\r?\n|\r/g, " ")
		};
		e.patch(t, n);
		let r = {
			type: "element",
			tagName: "code",
			properties: {},
			children: [n]
		};
		return e.patch(t, r), e.applyData(t, r);
	},
	linkReference: 
	// ../../node_modules/mdast-util-to-hast/lib/handlers/link-reference.js
	function(e, t) {
		let n = String(t.identifier).toUpperCase(), r = e.definitionById.get(n);
		if (!r) return p_(e, t);
		let i = { href: nn(r.url || "") };
		r.title !== null && r.title !== void 0 && (i.title = r.title);
		let a = {
			type: "element",
			tagName: "a",
			properties: i,
			children: e.all(t)
		};
		return e.patch(t, a), e.applyData(t, a);
	},
	link: 
	// ../../node_modules/mdast-util-to-hast/lib/handlers/link.js
	function(e, t) {
		let n = { href: nn(t.url) };
		t.title !== null && t.title !== void 0 && (n.title = t.title);
		let r = {
			type: "element",
			tagName: "a",
			properties: n,
			children: e.all(t)
		};
		return e.patch(t, r), e.applyData(t, r);
	},
	listItem: 
	// ../../node_modules/mdast-util-to-hast/lib/handlers/list-item.js
	function(e, t, n) {
		let r = e.all(t), i = n ? m_(n) : h_(t), a = {}, o = [];
		if (typeof t.checked == "boolean") {
			let e = r[0], n;
			e && e.type === "element" && e.tagName === "p" ? n = e : (n = {
				type: "element",
				tagName: "p",
				properties: {},
				children: []
			}, r.unshift(n)), n.children.length > 0 && n.children.unshift({
				type: "text",
				value: " "
			}), n.children.unshift({
				type: "element",
				tagName: "input",
				properties: {
					type: "checkbox",
					checked: t.checked,
					disabled: !0
				},
				children: []
			}), a.className = ["task-list-item"];
		}
		let s = -1;
		for (; ++s < r.length;) {
			let e = r[s];
			(i || s !== 0 || e.type !== "element" || e.tagName !== "p") && o.push({
				type: "text",
				value: "\n"
			}), e.type === "element" && e.tagName === "p" && !i ? o.push(...e.children) : o.push(e);
		}
		let c = r[r.length - 1];
		c && (i || c.type !== "element" || c.tagName !== "p") && o.push({
			type: "text",
			value: "\n"
		});
		let l = {
			type: "element",
			tagName: "li",
			properties: a,
			children: o
		};
		return e.patch(t, l), e.applyData(t, l);
	},
	list: 
	// ../../node_modules/mdast-util-to-hast/lib/handlers/list.js
	function(e, t) {
		let n = {}, r = e.all(t), i = -1;
		for (typeof t.start == "number" && t.start !== 1 && (n.start = t.start); ++i < r.length;) {
			let e = r[i];
			if (e.type === "element" && e.tagName === "li" && e.properties && Array.isArray(e.properties.className) && e.properties.className.includes("task-list-item")) {
				n.className = ["contains-task-list"];
				break;
			}
		}
		let a = {
			type: "element",
			tagName: t.ordered ? "ol" : "ul",
			properties: n,
			children: e.wrap(r, !0)
		};
		return e.patch(t, a), e.applyData(t, a);
	},
	paragraph: 
	// ../../node_modules/mdast-util-to-hast/lib/handlers/paragraph.js
	function(e, t) {
		let n = {
			type: "element",
			tagName: "p",
			properties: {},
			children: e.all(t)
		};
		return e.patch(t, n), e.applyData(t, n);
	},
	root: 
	// ../../node_modules/mdast-util-to-hast/lib/handlers/root.js
	function(e, t) {
		let n = {
			type: "root",
			children: e.wrap(e.all(t))
		};
		return e.patch(t, n), e.applyData(t, n);
	},
	strong: 
	// ../../node_modules/mdast-util-to-hast/lib/handlers/strong.js
	function(e, t) {
		let n = {
			type: "element",
			tagName: "strong",
			properties: {},
			children: e.all(t)
		};
		return e.patch(t, n), e.applyData(t, n);
	},
	table: 
	// ../../node_modules/mdast-util-to-hast/lib/handlers/table.js
	function(e, t) {
		let n = e.all(t), r = n.shift(), i = [];
		if (r) {
			let n = {
				type: "element",
				tagName: "thead",
				properties: {},
				children: e.wrap([r], !0)
			};
			e.patch(t.children[0], n), i.push(n);
		}
		if (n.length > 0) {
			let r = {
				type: "element",
				tagName: "tbody",
				properties: {},
				children: e.wrap(n, !0)
			}, a = ig(t.children[1]), o = rg(t.children[t.children.length - 1]);
			a && o && (r.position = {
				start: a,
				end: o
			}), i.push(r);
		}
		let a = {
			type: "element",
			tagName: "table",
			properties: {},
			children: e.wrap(i, !0)
		};
		return e.patch(t, a), e.applyData(t, a);
	},
	tableCell: 
	// ../../node_modules/mdast-util-to-hast/lib/handlers/table-cell.js
	function(e, t) {
		let n = {
			type: "element",
			tagName: "td",
			properties: {},
			children: e.all(t)
		};
		return e.patch(t, n), e.applyData(t, n);
	},
	tableRow: 
	// ../../node_modules/mdast-util-to-hast/lib/handlers/table-row.js
	function(e, t, n) {
		let r = n ? n.children : void 0, i = (r ? r.indexOf(t) : 1) === 0 ? "th" : "td", a = n && n.type === "table" ? n.align : void 0, o = a ? a.length : t.children.length, s = -1, c = [];
		for (; ++s < o;) {
			let n = t.children[s], r = {}, o = a ? a[s] : void 0;
			o && (r.align = o);
			let l = {
				type: "element",
				tagName: i,
				properties: r,
				children: []
			};
			n && (l.children = e.all(n), e.patch(n, l), l = e.applyData(n, l)), c.push(l);
		}
		let l = {
			type: "element",
			tagName: "tr",
			properties: {},
			children: e.wrap(c, !0)
		};
		return e.patch(t, l), e.applyData(t, l);
	},
	text: 
	// ../../node_modules/mdast-util-to-hast/lib/handlers/text.js
	function(e, t) {
		let n = {
			type: "text",
			value: e1(String(t.value))
		};
		return e.patch(t, n), e.applyData(t, n);
	},
	thematicBreak: 
	// ../../node_modules/mdast-util-to-hast/lib/handlers/thematic-break.js
	function(e, t) {
		let n = {
			type: "element",
			tagName: "hr",
			properties: {},
			children: []
		};
		return e.patch(t, n), e.applyData(t, n);
	},
	toml: r1,
	yaml: r1,
	definition: r1,
	footnoteDefinition: r1
};
function r1() {}
// ../../node_modules/@ungap/structured-clone/esm/deserialize.js
var i1 = typeof self == "object" ? self : globalThis, a1 = (e, t) => {
	switch (e) {
		case "Function":
		case "SharedWorker":
		case "Worker":
		case "eval":
		case "setInterval":
		case "setTimeout": throw TypeError("unable to deserialize " + e);
	}
	return new i1[e](t);
}, o1 = (e, t) => {
	let n = (t, n) => (e.set(n, t), t), r = (i) => {
		if (e.has(i)) return e.get(i);
		let [a, o] = t[i];
		switch (a) {
			case 0:
			case -1: return n(o, i);
			case 1: {
				let e = n([], i);
				for (let t of o) e.push(r(t));
				return e;
			}
			case 2: {
				let e = n({}, i);
				for (let [t, n] of o) e[r(t)] = r(n);
				return e;
			}
			case 3: return n(new Date(o), i);
			case 4: {
				let { source: e, flags: t } = o;
				return n(new RegExp(e, t), i);
			}
			case 5: {
				let e = n(/* @__PURE__ */ new Map(), i);
				for (let [t, n] of o) e.set(r(t), r(n));
				return e;
			}
			case 6: {
				let e = n(/* @__PURE__ */ new Set(), i);
				for (let t of o) e.add(r(t));
				return e;
			}
			case 7: {
				let { name: e, message: t } = o;
				return n(a1(e, t), i);
			}
			case 8: return n(BigInt(o), i);
			case "BigInt": return n(Object(BigInt(o)), i);
			case "ArrayBuffer": return n(new Uint8Array(o).buffer, o);
			case "DataView": {
				let { buffer: e } = new Uint8Array(o);
				return n(new DataView(e), o);
			}
		}
		return n(a1(a, o), i);
	};
	return r;
}, s1 = (e) => o1(/* @__PURE__ */ new Map(), e)(0), c1 = "", { toString: l1 } = {}, { keys: u1 } = Object, d1 = (e) => {
	let t = typeof e;
	if (t !== "object" || !e) return [0, t];
	let n = l1.call(e).slice(8, -1);
	switch (n) {
		case "Array": return [1, c1];
		case "Object": return [2, c1];
		case "Date": return [3, c1];
		case "RegExp": return [4, c1];
		case "Map": return [5, c1];
		case "Set": return [6, c1];
		case "DataView": return [1, n];
	}
	return n.includes("Array") ? [1, n] : n.includes("Error") ? [7, n] : [2, n];
}, f1 = ([e, t]) => e === 0 && (t === "function" || t === "symbol"), p1 = (e, t, n, r) => {
	let i = (e, t) => {
		let i = r.push(e) - 1;
		return n.set(t, i), i;
	}, a = (r) => {
		if (n.has(r)) return n.get(r);
		let [o, s] = d1(r);
		switch (o) {
			case 0: {
				let t = r;
				switch (s) {
					case "bigint":
						o = 8, t = r.toString();
						break;
					case "function":
					case "symbol":
						if (e) throw TypeError("unable to serialize " + s);
						t = null;
						break;
					case "undefined": return i([-1], r);
				}
				return i([o, t], r);
			}
			case 1: {
				if (s) {
					let e = r;
					return s === "DataView" ? e = new Uint8Array(r.buffer) : s === "ArrayBuffer" && (e = new Uint8Array(r)), i([s, [...e]], r);
				}
				let e = [], t = i([o, e], r);
				for (let t of r) e.push(a(t));
				return t;
			}
			case 2: {
				if (s) switch (s) {
					case "BigInt": return i([s, r.toString()], r);
					case "Boolean":
					case "Number":
					case "String": return i([s, r.valueOf()], r);
				}
				if (t && "toJSON" in r) return a(r.toJSON());
				let n = [], c = i([o, n], r);
				for (let t of u1(r)) (e || !f1(d1(r[t]))) && n.push([a(t), a(r[t])]);
				return c;
			}
			case 3: return i([o, r.toISOString()], r);
			case 4: {
				let { source: e, flags: t } = r;
				return i([o, {
					source: e,
					flags: t
				}], r);
			}
			case 5: {
				let t = [], n = i([o, t], r);
				for (let [n, i] of r) (e || !(f1(d1(n)) || f1(d1(i)))) && t.push([a(n), a(i)]);
				return n;
			}
			case 6: {
				let t = [], n = i([o, t], r);
				for (let n of r) (e || !f1(d1(n))) && t.push(a(n));
				return n;
			}
		}
		let { message: c } = r;
		return i([o, {
			name: s,
			message: c
		}], r);
	};
	return a;
}, m1 = (e, { json: t, lossy: n } = {}) => {
	let r = [];
	return p1(!(t || n), !!t, /* @__PURE__ */ new Map(), r)(e), r;
}, h1 = typeof structuredClone == "function" ? 
/* c8 ignore start */
(e, t) => t && ("json" in t || "lossy" in t) ? s1(m1(e, t)) : structuredClone(e) : (e, t) => s1(m1(e, t));
// ../../node_modules/mdast-util-to-hast/lib/footer.js
function g1(e, t) {
	let n = [{
		type: "text",
		value: "↩"
	}];
	return t > 1 && n.push({
		type: "element",
		tagName: "sup",
		properties: {},
		children: [{
			type: "text",
			value: String(t)
		}]
	}), n;
}
function _1(e, t) {
	return "Back to reference " + (e + 1) + (t > 1 ? "-" + t : "");
}
function e0(e) {
	let t = typeof e.options.clobberPrefix == "string" ? e.options.clobberPrefix : "user-content-", n = e.options.footnoteBackContent || g1, r = e.options.footnoteBackLabel || _1, i = e.options.footnoteLabel || "Footnotes", a = e.options.footnoteLabelTagName || "h2", o = e.options.footnoteLabelProperties || { className: ["sr-only"] }, s = [], c = -1;
	for (; ++c < e.footnoteOrder.length;) {
		let i = e.footnoteById.get(e.footnoteOrder[c]);
		if (!i) continue;
		let a = e.all(i), o = String(i.identifier).toUpperCase(), l = nn(o.toLowerCase()), u = 0, d = [], f = e.footnoteCounts.get(o);
		for (; f !== void 0 && ++u <= f;) {
			d.length > 0 && d.push({
				type: "text",
				value: " "
			});
			let e = typeof n == "string" ? n : n(c, u);
			typeof e == "string" && (e = {
				type: "text",
				value: e
			}), d.push({
				type: "element",
				tagName: "a",
				properties: {
					href: "#" + t + "fnref-" + l + (u > 1 ? "-" + u : ""),
					dataFootnoteBackref: "",
					ariaLabel: typeof r == "string" ? r : r(c, u),
					className: ["data-footnote-backref"]
				},
				children: Array.isArray(e) ? e : [e]
			});
		}
		let p = a[a.length - 1];
		if (p && p.type === "element" && p.tagName === "p") {
			let e = p.children[p.children.length - 1];
			e && e.type === "text" ? e.value += " " : p.children.push({
				type: "text",
				value: " "
			}), p.children.push(...d);
		} else a.push(...d);
		let m = {
			type: "element",
			tagName: "li",
			properties: { id: t + "fn-" + l },
			children: e.wrap(a, !0)
		};
		e.patch(i, m), s.push(m);
	}
	if (s.length !== 0) return {
		type: "element",
		tagName: "section",
		properties: {
			dataFootnotes: !0,
			className: ["footnotes"]
		},
		children: [
			{
				type: "element",
				tagName: a,
				properties: {
					...h1(o),
					id: "footnote-label"
				},
				children: [{
					type: "text",
					value: i
				}]
			},
			{
				type: "text",
				value: "\n"
			},
			{
				type: "element",
				tagName: "ol",
				properties: {},
				children: e.wrap(s, !0)
			},
			{
				type: "text",
				value: "\n"
			}
		]
	};
}
// ../../node_modules/mdast-util-to-hast/lib/state.js
var t0 = {}.hasOwnProperty, n0 = {};
function r0(e, t) {
	let n = t || n0, r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map(), a = {
		all: function(e) {
			let t = [];
			if ("children" in e) {
				let n = e.children, r = -1;
				for (; ++r < n.length;) {
					let i = a.one(n[r], e);
					if (i) {
						if (r && n[r - 1].type === "break" && (!Array.isArray(i) && i.type === "text" && (i.value = c0(i.value)), !Array.isArray(i) && i.type === "element")) {
							let e = i.children[0];
							e && e.type === "text" && (e.value = c0(e.value));
						}
						Array.isArray(i) ? t.push(...i) : t.push(i);
					}
				}
			}
			return t;
		},
		applyData: a0,
		definitionById: r,
		footnoteById: i,
		footnoteCounts: /* @__PURE__ */ new Map(),
		footnoteOrder: [],
		handlers: {
			...n1,
			...n.handlers
		},
		one: function(e, t) {
			let n = e.type, r = a.handlers[n];
			if (t0.call(a.handlers, n) && r) return r(a, e, t);
			if (a.options.passThrough && a.options.passThrough.includes(n)) {
				if ("children" in e) {
					let { children: t, ...n } = e, r = h1(n);
					return r.children = a.all(e), r;
				}
				return h1(e);
			}
			return (a.options.unknownHandler || o0)(a, e, t);
		},
		options: n,
		patch: i0,
		wrap: s0
	};
	return tu(e, function(e) {
		if (e.type === "definition" || e.type === "footnoteDefinition") {
			let t = e.type === "definition" ? r : i, n = String(e.identifier).toUpperCase();
			t.has(n) || t.set(n, e);
		}
	}), a;
}
function i0(e, t) {
	e.position && (t.position = function(e) {
		let t = ig(e), n = rg(e);
		if (t && n) return {
			start: t,
			end: n
		};
	}(e));
}
function a0(e, t) {
	let n = t;
	if (e && e.data) {
		let t = e.data.hName, r = e.data.hChildren, i = e.data.hProperties;
		typeof t == "string" && (n.type === "element" ? n.tagName = t : n = {
			type: "element",
			tagName: t,
			properties: {},
			children: "children" in n ? n.children : [n]
		}), n.type === "element" && i && Object.assign(n.properties, h1(i)), "children" in n && n.children && r != null && (n.children = r);
	}
	return n;
}
function o0(e, t) {
	let n = t.data || {}, r = "value" in t && !(t0.call(n, "hProperties") || t0.call(n, "hChildren")) ? {
		type: "text",
		value: t.value
	} : {
		type: "element",
		tagName: "div",
		properties: {},
		children: e.all(t)
	};
	return e.patch(t, r), e.applyData(t, r);
}
function s0(e, t) {
	let n = [], r = -1;
	for (t && n.push({
		type: "text",
		value: "\n"
	}); ++r < e.length;) r && n.push({
		type: "text",
		value: "\n"
	}), n.push(e[r]);
	return t && e.length > 0 && n.push({
		type: "text",
		value: "\n"
	}), n;
}
function c0(e) {
	let t = 0, n = e.charCodeAt(t);
	for (; n === 9 || n === 32;) t++, n = e.charCodeAt(t);
	return e.slice(t);
}
// ../../node_modules/mdast-util-to-hast/lib/index.js
function l0(e, t) {
	let n = r0(e, t), r = n.one(e, void 0), i = e0(n), a = Array.isArray(r) ? {
		type: "root",
		children: r
	} : r || {
		type: "root",
		children: []
	};
	return i && ("children" in a, a.children.push({
		type: "text",
		value: "\n"
	}, i)), a;
}
// ../../node_modules/remark-rehype/lib/index.js
function u0(e, t) {
	return e && "run" in e ? async function(n, r) {
		let i = l0(n, {
			file: r,
			...t
		});
		await e.run(i, r);
	} : function(n, r) {
		return l0(n, {
			file: r,
			...e || t
		});
	};
}
// ../../node_modules/react-markdown/lib/index.js
var d0 = [], f0 = { allowDangerousHtml: !0 }, p0 = /^(https?|ircs?|mailto|xmpp)$/i, m0 = [
	{
		from: "astPlugins",
		id: "remove-buggy-html-in-markdown-parser"
	},
	{
		from: "allowDangerousHtml",
		id: "remove-buggy-html-in-markdown-parser"
	},
	{
		from: "allowNode",
		id: "replace-allownode-allowedtypes-and-disallowedtypes",
		to: "allowElement"
	},
	{
		from: "allowedTypes",
		id: "replace-allownode-allowedtypes-and-disallowedtypes",
		to: "allowedElements"
	},
	{
		from: "className",
		id: "remove-classname"
	},
	{
		from: "disallowedTypes",
		id: "replace-allownode-allowedtypes-and-disallowedtypes",
		to: "disallowedElements"
	},
	{
		from: "escapeHtml",
		id: "remove-buggy-html-in-markdown-parser"
	},
	{
		from: "includeElementIndex",
		id: "#remove-includeelementindex"
	},
	{
		from: "includeNodeIndex",
		id: "change-includenodeindex-to-includeelementindex"
	},
	{
		from: "linkTarget",
		id: "remove-linktarget"
	},
	{
		from: "plugins",
		id: "change-plugins-to-remarkplugins",
		to: "remarkPlugins"
	},
	{
		from: "rawSourcePos",
		id: "#remove-rawsourcepos"
	},
	{
		from: "renderers",
		id: "change-renderers-to-components",
		to: "components"
	},
	{
		from: "source",
		id: "change-source-to-children",
		to: "children"
	},
	{
		from: "sourcePos",
		id: "#remove-sourcepos"
	},
	{
		from: "transformImageUri",
		id: "#add-urltransform",
		to: "urlTransform"
	},
	{
		from: "transformLinkUri",
		id: "#add-urltransform",
		to: "urlTransform"
	}
];
function h0(e) {
	let t = function(e) {
		let t = e.rehypePlugins || d0, n = e.remarkPlugins || d0, r = e.remarkRehypeOptions ? {
			...e.remarkRehypeOptions,
			...f0
		} : f0;
		return pe().use(po).use(n).use(u0, r).use(t);
	}(e), n = function(e) {
		let t = e.children || "", n = new oe();
		return typeof t == "string" ? n.value = t : "" + t, n;
	}(e);
	return g0(t.runSync(t.parse(n), n), e);
}
function g0(e, t) {
	let n = t.allowedElements, r = t.allowElement, i = t.components, a = t.disallowedElements, o = t.skipHtml, s = t.unwrapDisallowed, c = t.urlTransform || _0;
	for (let e of m0) Object.hasOwn(t, e.from) && "" + e.from + (e.to ? "use `" + e.to + "` instead" : "remove it") + e.id;
	return tu(e, function(e, t, i) {
		if (e.type === "raw" && i && typeof t == "number") return o ? i.children.splice(t, 1) : i.children[t] = {
			type: "text",
			value: e.value
		}, t;
		if (e.type === "element") {
			let t;
			for (t in f_) if (Object.hasOwn(f_, t) && Object.hasOwn(e.properties, t)) {
				let n = e.properties[t], r = f_[t];
				(r === null || r.includes(e.tagName)) && (e.properties[t] = c(String(n || ""), t, e));
			}
		}
		if (e.type === "element") {
			let o = n ? !n.includes(e.tagName) : a ? a.includes(e.tagName) : !1;
			if (!o && r && typeof t == "number" && (o = !r(e, t, i)), o && i && typeof t == "number") return s && e.children ? i.children.splice(t, 1, ...e.children) : i.children.splice(t, 1), t;
		}
	}), pg(e, {
		Fragment: g,
		components: i,
		ignoreInvalidStyle: !0,
		jsx: _,
		jsxs: v,
		passKeys: !0,
		passNode: !0
	});
}
function _0(e) {
	let t = e.indexOf(":"), n = e.indexOf("?"), r = e.indexOf("#"), i = e.indexOf("/");
	return t === -1 || i !== -1 && t > i || n !== -1 && t > n || r !== -1 && t > r || p0.test(e.slice(0, t)) ? e : "";
}
// ../ui-foundation/src/lib/CodeBlock.tsx
var ev = f.forwardRef(function({ className: e, variant: t = "default", size: n = "default", ...r }, a) {
	return /* @__PURE__ */ _("div", {
		"data-pc-ui": "",
		ref: a,
		"data-slot": "code-block",
		"data-variant": t,
		"data-size": n,
		className: i("pc-code-block group/code-block relative flex w-full min-w-0 flex-col overflow-hidden border text-sm data-[size=sm]:text-xs", e),
		...r
	});
});
function tv({ className: e, ...t }) {
	return /* @__PURE__ */ _("div", {
		"data-pc-ui": "",
		"data-slot": "code-block-actions",
		className: i("-my-1 ms-auto -me-1.5 flex shrink-0 items-center gap-1 [[data-slot=code-block]>&]:absolute [[data-slot=code-block]>&]:end-2 [[data-slot=code-block]>&]:top-2 [[data-slot=code-block]>&]:z-10 [[data-slot=code-block]>&]:m-0 [[data-slot=code-block]>&]:opacity-0 [[data-slot=code-block]>&]:transition-opacity [[data-slot=code-block]>&]:group-focus-within/code-block:opacity-100 [[data-slot=code-block]>&]:group-hover/code-block:opacity-100 group-data-[size=sm]/code-block:[[data-slot=code-block]>&]:end-1.5 group-data-[size=sm]/code-block:[[data-slot=code-block]>&]:top-1.5 [[data-slot=code-block]>&]:pointer-coarse:opacity-100 motion-reduce:transition-none", "[[data-slot=code-block]>&]:has-[[data-copied],[data-copy-error]]:opacity-100", e),
		...t
	});
}
function nv({ value: e, variant: t = "neutral", label: n = "Copy code block", onClick: r, ...i }) {
	let { copy: a, status: o } = u();
	return /* @__PURE__ */ v(g, { children: [/* @__PURE__ */ _(mp, {
		...i,
		"data-slot": "code-block-copy-button",
		status: o,
		variant: t,
		label: n,
		onClick: (t) => {
			r?.(t), t.defaultPrevented || a(e);
		}
	}), /* @__PURE__ */ v("span", {
		"data-pc-ui": "",
		role: "status",
		className: "sr-only",
		children: [o === "copied" && "Code copied to clipboard", o === "error" && "Could not copy code to clipboard"]
	})] });
}
var rv = f.forwardRef(function({ className: e, children: t, style: n, wrap: r = !1, lineNumbers: a = !1, startLine: o = 1, ...s }, c) {
	return /* @__PURE__ */ _("pre", {
		"data-pc-ui": "",
		ref: c,
		"data-slot": "code-block-content",
		"data-wrap": r || void 0,
		"data-numbered": a || void 0,
		dir: "ltr",
		tabIndex: 0,
		style: {
			counterReset: `line ${String(o - 1)}`,
			...n
		},
		className: i("pc-code-block-content m-0 min-h-0 min-w-0 scroll-fade-x scrollbar-thin overflow-auto px-3 py-3 text-start font-mono outline-none group-has-data-[slot=code-block-footer]/code-block:pb-2 group-has-data-[slot=code-block-header]/code-block:pt-2 group-data-[size=sm]/code-block:px-2.5 group-data-[size=sm]/code-block:py-2.5 group-data-[size=sm]/code-block:group-has-data-[slot=code-block-header]/code-block:pt-1.5 data-wrap:scroll-fade-y data-wrap:wrap-break-word data-wrap:whitespace-pre-wrap", e),
		...s,
		children: /* @__PURE__ */ _("code", {
			"data-pc-ui": "",
			"data-slot": "code-block-code",
			className: "grid min-h-lh min-w-max content-start in-data-numbered:grid-cols-[auto_1fr] in-data-wrap:min-w-0",
			children: a && typeof t == "string" ? t.split("\n").map((e, t) => /* @__PURE__ */ _(iv, { children: e }, t)) : t
		})
	});
});
function iv({ className: e, variant: t = "default", children: n, ...r }) {
	let a = n == null || n === "" || Array.isArray(n) && n.length === 0;
	return /* @__PURE__ */ v("span", {
		"data-pc-ui": "",
		"data-slot": "code-block-line",
		"data-variant": t,
		className: i("relative -mx-3 block min-h-lh px-3 group-data-[size=sm]/code-block:-mx-2.5 group-data-[size=sm]/code-block:px-2.5 before:min-w-6 before:text-end in-data-numbered:col-span-2 in-data-numbered:grid in-data-numbered:grid-cols-subgrid in-data-numbered:gap-x-3 in-data-numbered:[counter-increment:line] in-data-numbered:before:content-[counter(line)] in-data-numbered:before:select-none in-data-numbered:supports-[content:counter(line)_/_'']:before:content-[counter(line)_/_'']", e),
		...r,
		children: [(t === "added" || t === "removed") && /* @__PURE__ */ v(g, { children: [/* @__PURE__ */ _("span", {
			"data-pc-ui": "",
			className: "pc-code-block-diff-marker",
			"aria-hidden": "true",
			children: t === "added" ? "+" : "−"
		}), /* @__PURE__ */ _("span", {
			"data-pc-ui": "",
			className: "sr-only",
			children: t === "added" ? "Added line" : "Removed line"
		})] }), /* @__PURE__ */ _("span", {
			"data-pc-ui": "",
			"data-slot": "code-block-line-content",
			className: "min-w-0",
			children: a ? "\n" : n
		})]
	});
}
// ../ui-foundation/src/lib/markdown/extractText.ts
var av = (e) => typeof e == "string" || typeof e == "number" ? String(e) : Array.isArray(e) ? e.map(av).join("") : h(e) ? av(e.props.children ?? "") : "";
// ../ui-foundation/src/lib/markdown/inlineCode.tsx
function ov({ className: e, ...t }) {
	return /* @__PURE__ */ _("code", {
		...t,
		"data-pc-ui": "",
		className: i("pc-markdown-inline-code font-mono", e)
	});
}
// ../ui-foundation/src/lib/Markdown.tsx
var sv = (e) => {
	if (!e) return null;
	let t = e.match(/language-([\w-]+)/);
	return t ? t[1] : null;
}, cv = (e, t) => (n) => {
	let { inline: r, children: i, className: a, node: o, ...s } = n, c = av(i), l = sv(a), u = s, d = c.includes("\n");
	return r ?? (!l && !d) ? t === "prose" ? m(ov, s, i) : m(gp, {
		...s,
		as: "code",
		theme: "neutral"
	}, i) : e ? e({
		children: i,
		textToCopy: c,
		preProps: u,
		language: l
	}) : /* @__PURE__ */ v(ev, { children: [/* @__PURE__ */ _(tv, { children: /* @__PURE__ */ _(nv, {
		value: c,
		disabled: !c
	}) }), m(rv, {
		role: "region",
		"aria-label": "Code block",
		...u
	}, i)] });
}, lv = cv(), uv = (e, t) => ({ children: n, node: r, ...a }) => m(e, {
	...a,
	"data-pc-ui": "",
	className: i("font-semibold", t)
}, n), dv = "inline text-[var(--pc-resolved-theme-foreground)] underline underline-offset-2", fv = () => /* @__PURE__ */ _("span", {
	"data-pc-ui": "",
	"aria-hidden": "true",
	className: "ms-1 inline-flex align-middle",
	children: /* @__PURE__ */ _(hp, {})
}), pv = [
	"p",
	"h1",
	"h2",
	"h3",
	"h4",
	"h5",
	"h6",
	"table",
	"thead",
	"tbody",
	"tr",
	"th",
	"td",
	"del",
	"ul",
	"ol",
	"li",
	"strong",
	"em",
	"code",
	"pre",
	"blockquote",
	"hr",
	"a",
	"br"
], mv = (e) => {
	try {
		let t = new URL(e);
		return t.protocol === "https:" || t.protocol === "http:" ? t.href : "";
	} catch {
		return "";
	}
}, hv = ({ children: e, href: t }) => t ? /* @__PURE__ */ v("a", {
	"data-pc-ui": "",
	className: dv,
	href: t,
	target: "_blank",
	rel: "noopener noreferrer",
	children: [e, /* @__PURE__ */ _(fv, {})]
}) : /* @__PURE__ */ _("span", {
	"data-pc-ui": "",
	children: e
}), gv = {
	h1: uv("h2", "text-xl"),
	h2: uv("h3", "text-lg"),
	pre: ({ children: e }) => e,
	a: ({ children: e, node: t, ...n }) => /* @__PURE__ */ v("a", {
		"data-pc-ui": "",
		className: dv,
		target: "_blank",
		rel: "noreferrer noopener",
		...n,
		children: [e, /* @__PURE__ */ _(fv, {})]
	}),
	h3: uv("h4"),
	h4: uv("h5"),
	h5: uv("h6"),
	h6: uv("h6"),
	table: ({ children: e, node: t, className: n, ...r }) => /* @__PURE__ */ _("div", {
		"data-pc-ui": "",
		role: "region",
		"aria-label": "Table",
		tabIndex: 0,
		className: "max-w-full overflow-x-auto scroll-fade-x outline-none focus-visible:ring-[3px] focus-visible:ring-[color-mix(in_srgb,var(--pc-color-border)_50%,transparent)]",
		children: /* @__PURE__ */ _("table", {
			...r,
			"data-pc-ui": "",
			className: i("pc-native-table caption-bottom", n),
			children: e
		})
	}),
	th: ({ node: e, ...t }) => /* @__PURE__ */ _("th", {
		"data-pc-ui": "",
		scope: "col",
		...t
	}),
	blockquote: ({ node: e, className: t, ...n }) => /* @__PURE__ */ _("blockquote", {
		"data-pc-ui": "",
		...n,
		className: i("border-s-2 border-[var(--pc-color-border)] ps-4 italic", t)
	}),
	p: ({ children: e, node: t, className: n, ...r }) => /* @__PURE__ */ _("p", {
		...r,
		"data-pc-ui": "",
		className: i("text-sm @md:text-base text-[var(--pc-color-foreground-muted)]", n),
		children: e
	}),
	strong: ({ children: e, node: t, className: n, ...r }) => /* @__PURE__ */ _("strong", {
		"data-pc-ui": "",
		...r,
		className: i("font-medium text-[var(--pc-resolved-theme-foreground)]", n),
		children: e
	}),
	ul: ({ children: e, node: t, ...n }) => /* @__PURE__ */ _("ul", {
		"data-pc-ui": "",
		className: "list-disc ps-5 space-y-1 marker:text-[var(--pc-color-foreground-muted)]",
		...n,
		children: e
	}),
	ol: ({ children: e, node: t, ...n }) => /* @__PURE__ */ _("ol", {
		"data-pc-ui": "",
		className: "list-decimal ps-5 space-y-1 marker:text-[var(--pc-color-foreground-muted)]",
		style: { listStyleType: "decimal" },
		type: "1",
		...n,
		children: e
	}),
	li: ({ children: e, node: t, className: n, ...r }) => {
		let a = p.toArray(e).some((e) => h(e) && e.type === "a"), o = [
			"text-sm @md:text-base",
			"text-[var(--pc-color-foreground-muted)]",
			"[&>p:first-child]:inline",
			"[&>p+p]:mt-2",
			"[&>p+ul]:mt-2 [&>p+ol]:mt-2 [&>p+pre]:mt-2 [&>p+table]:mt-2",
			"[&>ul+p]:mt-2 [&>ol+p]:mt-2 [&>pre+p]:mt-2 [&>table+p]:mt-2",
			"[&>ul+pre]:mt-2 [&>ol+pre]:mt-2 [&>pre+ul]:mt-2 [&>pre+ol]:mt-2"
		], s = a ? "transition-colors" : void 0;
		return /* @__PURE__ */ _("li", {
			...r,
			"data-pc-ui": "",
			className: i(o, s, n),
			children: e
		});
	},
	code: lv
}, _v = (e, t) => ({
	...gv,
	code: t?.codeBlockRenderer || t?.typography === "prose" ? cv(t.codeBlockRenderer, t.typography) : gv.code,
	...e ?? {}
}), ey = function(e) {
	pp.call(this, e);
	let t = this.data(), n = (e) => Array.isArray(e) ? e.flatMap(n) : [e];
	t.fromMarkdownExtensions = t.fromMarkdownExtensions?.flatMap(n).filter((e) => !(e && typeof e == "object" && "enter" in e && e.enter && typeof e.enter == "object" && "literalAutolink" in e.enter)), t.micromarkExtensions?.push({ disable: { null: [
		"wwwAutolink",
		"protocolAutolink",
		"emailAutolink"
	] } });
};
function ty({ content: e, autolinkLiterals: t = !0, components: n, className: r, typography: a = "default", codeBlockRenderer: o, remarkPlugins: s, trust: c = "trusted" }) {
	let l = _v(n, {
		codeBlockRenderer: o,
		typography: a
	}), u = c === "untrusted";
	return /* @__PURE__ */ _("div", {
		"data-pc-ui": "",
		className: i("w-full max-w-full min-w-0", a === "prose" && "pc-readable-prose", "[&_h1]:break-words [&_h2]:break-words [&_h3]:break-words [&_h4]:break-words [&_h5]:break-words [&_h6]:break-words", "[&_p]:break-words [&_li]:break-words [&_a]:break-words [&_code]:break-words", "[&_h1]:mt-8 [&_h1:first-child]:mt-0", "[&_h2]:mt-7 [&_h2:first-child]:mt-0", "[&_h3]:mt-5 [&_h3:first-child]:mt-0", "[&_h4]:mt-5 [&_h4:first-child]:mt-0", "[&_h5]:mt-4 [&_h5:first-child]:mt-0", "[&_h6]:mt-4 [&_h6:first-child]:mt-0", "[&_h1+h1]:mt-3 [&_h1+h2]:mt-3", "[&_h2+h2]:mt-3 [&_h2+h3]:mt-3", "[&_h3+h3]:mt-2 [&_h3+h4]:mt-2", "[&_h4+h4]:mt-2 [&_h4+h5]:mt-2", "[&_h5+h5]:mt-2 [&_h5+h6]:mt-2", "[&_h6+h6]:mt-2", "[&_h1+*]:mt-2 [&_h2+*]:mt-2 [&_h3+*]:mt-2 [&_h4+*]:mt-2 [&_h5+*]:mt-2 [&_h6+*]:mt-2", "[&_h3+p]:mt-1.5", "[&_p+p]:mt-2 [&_p+ul]:mt-2 [&_p+ol]:mt-2 [&_p+pre]:mt-2 [&_p+table]:mt-2", "[&_ul+p]:mt-2 [&_ol+p]:mt-2 [&_pre+p]:mt-2 [&_table+p]:mt-2", "[&_ul+pre]:mt-2 [&_ol+pre]:mt-2 [&_pre+ul]:mt-2 [&_pre+ol]:mt-2", r),
		children: /* @__PURE__ */ _(h0, {
			remarkPlugins: [t ? pp : ey, ...s ?? []],
			components: u ? {
				...l,
				a: hv
			} : l,
			allowedElements: u ? pv : void 0,
			skipHtml: u,
			urlTransform: u ? mv : void 0,
			children: e
		})
	});
}
export { gp as a, nu as c, sl as d, po as f, av as i, gl as l, pe as m, gv as n, pp as o, io as p, _v as r, td as s, ty as t, dl as u };
