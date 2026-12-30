/* CASHIER_CORE_CRYPTO_SELECT=0 */
import { CashierMethods as e, CashierSummaryActionType as t } from "./types/CashierConfig.js";
// ../format/src/cryptoCurrencyDecimals.gen.ts
var n = {
	ADA: 6,
	BCH: 8,
	BNB: 8,
	BTC: 8,
	DOGE: 8,
	ETH: 8,
	LTC: 8,
	POL: 8,
	SOL: 8,
	TRX: 6,
	USDC: 6,
	USDT: 6,
	XLM: 7,
	XRP: 6
}, r = {
	ADA: 6,
	BCH: 8,
	BHD: 3,
	BIF: 0,
	BNB: 8,
	BTC: 8,
	CLF: 4,
	CLP: 0,
	DJF: 0,
	DOGE: 8,
	ETH: 8,
	GNF: 0,
	IQD: 3,
	ISK: 0,
	JOD: 3,
	JPY: 0,
	KMF: 0,
	KRW: 0,
	KWD: 3,
	LTC: 8,
	LYD: 3,
	OMR: 3,
	POL: 8,
	PYG: 0,
	RWF: 0,
	SOL: 8,
	TND: 3,
	TRX: 6,
	UGX: 0,
	USDC: 6,
	USDT: 6,
	VND: 0,
	VUV: 0,
	XAF: 0,
	XLM: 7,
	XOF: 0,
	XPF: 0,
	XRP: 6
}, i = (e) => {
	if (typeof e == "number") return Number.isFinite(e) ? e : null;
	if (typeof e == "bigint") {
		let t = Number(e);
		return Number.isFinite(t) ? t : null;
	}
	if (typeof e == "string") {
		let t = e.trim();
		if (!t) return null;
		let n = Number(t);
		return Number.isFinite(n) ? n : null;
	}
	return null;
}, a = (e, t) => {
	let n;
	if (typeof e == "bigint") n = e;
	else if (typeof e == "string") {
		let t = e.trim();
		if (!t || !Number.isFinite(Number(t))) return "";
		n = t;
	} else if (typeof e == "number" && Number.isFinite(e)) n = e;
	else return "";
	return t.formatExact ? t.formatExact(n) : t.format(typeof n == "string" ? Number(n) : n);
}, o = (e) => Object.hasOwn(n, e.toUpperCase()), s = (e) => typeof e == "string" && (/^[A-Z]{3}$/.test(e) || Object.hasOwn(n, e)), c = (e) => r[e.toUpperCase()] ?? 2, l = (e, t) => e.format.bind(e)(t), u = (e, t) => {
	let r = n[e.toUpperCase()];
	if (r !== void 0) return r;
	try {
		let n = new Intl.NumberFormat(t ?? void 0, {
			style: "currency",
			currency: e
		}).resolvedOptions().maximumFractionDigits;
		return typeof n == "number" ? n : 2;
	} catch {
		return 2;
	}
}, d = (e, t, n, r, i) => {
	let { style: a, currency: o, currencyDisplay: s, ...c } = n ?? {}, u = new Intl.NumberFormat(t ?? void 0, {
		style: "decimal",
		...c,
		...r === void 0 ? {} : { minimumFractionDigits: r },
		...i === void 0 ? {} : { maximumFractionDigits: i }
	}), d = ` ${e.toUpperCase()}`;
	return {
		format: (e) => `${u.format(e)}${d}`,
		formatExact: (e) => `${l(u, e)}${d}`,
		resolvedOptions: () => u.resolvedOptions(),
		currencyCodeSuffix: d
	};
}, f = ({ currency: e, locale: t, formatOptions: n, useCurrencyScale: r = !1, defaultMaxFractionDigits: i = 2 }) => {
	let a = n?.minimumFractionDigits, s = n?.maximumFractionDigits;
	if (r) {
		let n = u(e, t);
		a === void 0 && (a = Math.min(n, s ?? n)), s === void 0 && (s = Math.max(n, a));
	} else s === void 0 && (s = i);
	if (!o(e)) try {
		let r = new Intl.NumberFormat(t ?? void 0, {
			style: "currency",
			currencyDisplay: "code",
			...n,
			currency: e,
			...a === void 0 ? {} : { minimumFractionDigits: a },
			maximumFractionDigits: s
		});
		return Object.assign(r, { formatExact: (e) => l(r, e) });
	} catch {}
	return d(e, t, n, a, s);
}, p = {
	trailingZeroDisplay: "stripIfInteger",
	maximumFractionDigits: 20
}, m = ({ currency: e, locale: t, formatOptions: n }) => {
	let r = {
		...p,
		...n
	};
	return o(e) && r.minimumFractionDigits === void 0 && (r.minimumFractionDigits = Math.min(2, r.maximumFractionDigits ?? 2)), f({
		currency: e,
		locale: t,
		formatOptions: r,
		useCurrencyScale: !0
	});
}, h = /* @__PURE__ */ new Map(), g = (e, t) => {
	let { currency: n } = e, r = t?.locale, i = r && s(n) ? JSON.stringify([r.toString(), n]) : void 0, o = i ? h.get(i) : void 0;
	return o || (o = f({
		currency: n,
		locale: r,
		useCurrencyScale: !0
	}), i && (h.size >= 32 && h.clear(), h.set(i, o))), a(e.value, o);
}, _ = (e) => {
	if (!e || typeof e != "object") return !1;
	let t = e, n = typeof t.currency == "string", r = i(t.value) !== null;
	return n && r;
}, v = "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$";
new RegExp(v, "u"), `${["[A-Z]{3}", ...Object.keys(n).filter((e) => e.length !== 3)].join("|")}`;
var ee = /^(\d{4}-\d{2}-\d{2})T(\d{2}):(\d{2})/, te = /^#?([a-fA-F0-9]{6})$/, ne = /^#?([a-fA-F0-9]{3})$/, re = /^[0-9]$/, ie = /^[0-9a-z]$/i, ae = /^[a-z]$/i, oe = /[?#]/u, se = /^https:\/\//iu, ce = /^data:font\//iu, le = /\D/g, ue = /(.{4})/g, de = /,/g, et = /[^\d.]/g;
new RegExp(v, "u");
var y = (e) => {
	if (typeof e != "string") return null;
	let t = e.trim();
	return t.length > 0 ? t : null;
}, tt = (e) => y(e) ?? "", nt = 15, rt = 34, it = /[^a-z0-9]/gi, at = /^[A-Z]{2}[0-9]{2}[A-Z0-9]+$/, ot = {
	AD: 24,
	AE: 23,
	AL: 28,
	AO: 25,
	AT: 20,
	AZ: 28,
	BA: 20,
	BE: 16,
	BF: 27,
	BG: 22,
	BH: 22,
	BI: 16,
	BJ: 28,
	BL: 27,
	BR: 29,
	BY: 28,
	CH: 21,
	CI: 28,
	CM: 27,
	CR: 22,
	CV: 25,
	CY: 28,
	CZ: 24,
	DE: 22,
	DK: 18,
	DO: 28,
	DZ: 24,
	EE: 20,
	EG: 29,
	ES: 24,
	FI: 18,
	FO: 18,
	FR: 27,
	GB: 22,
	GE: 22,
	GF: 27,
	GI: 23,
	GL: 18,
	GP: 27,
	GR: 27,
	GT: 28,
	HR: 21,
	HU: 28,
	IE: 22,
	IL: 23,
	IQ: 23,
	IR: 26,
	IS: 26,
	IT: 27,
	JO: 30,
	KW: 30,
	KZ: 20,
	LB: 28,
	LC: 32,
	LI: 21,
	LT: 20,
	LU: 20,
	LV: 21,
	MC: 27,
	MD: 24,
	ME: 22,
	MF: 27,
	MG: 27,
	MK: 19,
	ML: 28,
	MQ: 27,
	MR: 27,
	MT: 31,
	MU: 30,
	MZ: 25,
	NC: 27,
	NL: 18,
	NO: 15,
	PF: 27,
	PK: 24,
	PL: 28,
	PM: 27,
	PS: 29,
	PT: 25,
	QA: 29,
	RE: 27,
	RO: 24,
	RS: 22,
	SA: 24,
	SC: 31,
	SE: 24,
	SI: 19,
	SK: 24,
	SM: 27,
	SN: 28,
	ST: 25,
	SV: 28,
	TF: 27,
	TL: 23,
	TN: 24,
	TR: 26,
	UA: 29,
	VA: 22,
	VG: 24,
	WF: 27,
	XK: 20,
	YT: 27
}, st = (e) => {
	if (typeof e != "string") return "";
	let t = e.trim();
	return t.length === 0 ? "" : t.replace(it, "").toUpperCase();
}, ct = (e) => {
	let t = st(e);
	return t.length === 0 ? "" : t.replace(ue, "$1 ").trim();
}, lt = {
	formatDisplayValue: (e) => ct(e),
	parseUserInput: (e) => st(e)
}, ut = (e) => {
	let t = `${e.slice(4)}${e.slice(0, 4)}`, n = 0;
	for (let e = 0; e < t.length; e += 1) {
		let r = t.charCodeAt(e);
		if (r >= 48 && r <= 57) {
			n = (n * 10 + (r - 48)) % 97;
			continue;
		}
		let i = r - 55;
		n = (n * 100 + i) % 97;
	}
	return n;
}, dt = (e) => {
	let t = st(e);
	if (t.length === 0 || t.length < nt || t.length > rt || !at.test(t)) return !1;
	let n = ot[t.slice(0, 2)];
	return !n || t.length !== n ? !1 : ut(t) === 1;
}, en = /^\d+(?:\.\d+)?$/u, tn = (e) => {
	if (typeof e != "string") return "";
	let t = e.trim().replace(de, ".");
	if (t.length === 0) return "";
	let n = t.replace(et, "");
	if (n.length === 0) return "";
	let [r = "", ...i] = n.split("."), a = i.pop() ?? "", o = `${r}${i.join("")}`;
	return t.endsWith(".") ? `${o}.` : a.length === 0 ? o : `${o}.${a}`;
}, b = (e) => {
	let t = tn(e);
	return t.length === 0 || t === "." ? "" : t.startsWith(".") ? `0${t}` : t.endsWith(".") ? t.slice(0, -1) : t;
}, nn = (e) => b(e).length > 0, rn = (e) => {
	let [t = "0", n = ""] = b(e).split(".");
	return {
		integer: t.replace(/^0+(?=\d)/, "") || "0",
		fraction: n.replace(/0+$/, "")
	};
}, an = (e, t) => {
	let n = rn(e), r = rn(t);
	if (n.integer.length !== r.integer.length) return n.integer.length > r.integer.length ? 1 : -1;
	if (n.integer !== r.integer) return n.integer > r.integer ? 1 : -1;
	let i = Math.max(n.fraction.length, r.fraction.length), a = n.fraction.padEnd(i, "0"), o = r.fraction.padEnd(i, "0");
	return a === o ? 0 : a > o ? 1 : -1;
}, on = (e) => {
	if (e == null) return null;
	let t = b(e);
	return t.length > 0 ? t : null;
}, sn = (e) => e.length === 0 || e === "." || e.endsWith("."), cn = (e, t) => {
	let n = tn(e), r = sn(n), i = r ? null : b(n), a = on(t?.min), o = on(t?.max), s = on(t?.maxBoundary), c = o === null ? s : s === null || an(o, s) <= 0 ? o : s, l = i !== null && a !== null && an(i, a) < 0, u = i !== null && c !== null && an(i, c) > 0;
	return {
		value: i,
		min: a,
		max: c,
		isBelowMin: l,
		isAboveMax: u,
		isOutOfRange: l || u,
		isIncomplete: r
	};
}, ln = (e) => {
	if (typeof e != "string" || e.trim().length === 0) return [];
	let t = /* @__PURE__ */ new Set(), n = [];
	return e.split(",").forEach((e) => {
		let r = e.trim();
		if (!en.test(r)) return;
		let i = b(r);
		i.length !== 0 && (t.has(i) || (t.add(i), n.push(i)));
	}), n;
}, un = /^\d{4}-\d{2}-\d{2}$/, dn = /^\d{4}-\d{2}-\d{2}\s\d{2}:\d{2}/, er = (e) => un.test(e) || ee.test(e) || dn.test(e), tr = (e, t = {}) => {
	if (e == null) return null;
	if (e instanceof Date) return Number.isNaN(e.getTime()) ? null : e;
	if (typeof e == "number") {
		if (t.strict || !Number.isFinite(e)) return null;
		let n = new Date(e);
		return Number.isNaN(n.getTime()) ? null : n;
	}
	if (typeof e == "string") {
		let n = e.trim();
		if (!n || t.strict && !er(n)) return null;
		let r = new Date(n);
		return Number.isNaN(r.getTime()) ? null : r;
	}
	return null;
}, nr = ({ locale: e, formatOptions: t }) => new Intl.DateTimeFormat(e ?? void 0, t), rr = (e, t, n) => {
	let r = tr(e);
	if (!r) return "—";
	try {
		return nr({
			locale: t,
			formatOptions: n
		}).format(r);
	} catch {
		return r.toISOString();
	}
}, ir = /* @__PURE__ */ RegExp("^[a-zA-Z]{2,3}(?:-[a-zA-Z0-9]{2,8})*$", "u"), ar = new Intl.Locale("en-GB"), or = (e, t = ar) => {
	if (e instanceof Intl.Locale) return e;
	if (typeof e == "string" && e.length > 0) {
		if (!ir.test(e)) return t;
		try {
			return new Intl.Locale(e);
		} catch {}
		try {
			let [t] = Intl.getCanonicalLocales(e);
			if (t) return new Intl.Locale(t);
		} catch {}
	}
	return t;
}, sr = (e) => e instanceof Intl.Locale ? e.toString() : or(e).toString();
Object.freeze({
	id: "ID",
	paymentId: "Payment ID",
	connectionPaymentId: "Connection Payment ID",
	merchantPaymentId: "Merchant Payment ID",
	merchantPaymentReference: "Merchant Payment Reference",
	connectionId: "Connection ID",
	providerReference: "Connection Reference",
	merchantId: "Merchant ID",
	merchantIds: "Merchant IDs",
	merchantName: "Merchant Name",
	merchantReference: "Merchant Reference",
	organisationName: "Organisation Name",
	organisationEmail: "Organisation Email",
	organisationPhone: "Organisation Phone",
	organisationAddress: "Organisation Address",
	organisationDescription: "Organisation Description",
	baseCurrency: "Base Currency",
	ipTrustlist: "IP Trustlist",
	accountId: "Account ID",
	merchantCustomerId: "Merchant Customer ID",
	externalId: "External ID",
	organisationId: "Organisation ID",
	organisationRole: "Organisation Role",
	settings: "Settings",
	merchants: "Merchants",
	permissions: "Permissions",
	visible: "Visible",
	status: "Status",
	subStatus: "Substatus",
	type: "Type",
	method: "Method",
	sub: "Subject",
	oauthProvider: "OAuth Provider",
	oauthProviderId: "OAuth Provider ID",
	actions: "Actions",
	events: "Events",
	transactions: "Transactions",
	paymentType: "Payment Type",
	paymentTypes: "Payment Types",
	paymentMethod: "Payment Method",
	bonusCode: "Bonus Code",
	service: "Service",
	initiator: "Initiator",
	dateFrom: "Date From",
	dateTo: "Date To",
	updatedFrom: "Updated From",
	updatedTo: "Updated To",
	amount: "Amount",
	transactionAmount: "Transaction Amount",
	baseAmount: "Base Amount",
	transactionBaseAmount: "Transaction Base Amount",
	amountMin: "Min Amount",
	amountMax: "Max Amount",
	baseAmountMin: "Min Base Amount",
	baseAmountMax: "Max Base Amount",
	transactionAmountMin: "Min Transaction Amount",
	transactionAmountMax: "Max Transaction Amount",
	value: "Value",
	locale: "Locale",
	key: "Key",
	currency: "Currency",
	transactionCurrency: "Transaction Currency",
	sortBy: "Sort By",
	sortOrder: "Sort Order",
	createdAt: "Created At",
	updatedAt: "Updated At",
	eventId: "Event ID",
	eventType: "Event Type",
	transactionId: "Transaction ID",
	transactionType: "Transaction Type",
	connectionTransactionId: "Connection Transaction ID",
	userId: "User ID",
	email: "Email",
	name: "Name",
	description: "Description",
	content: "Content",
	logo: "Logo",
	logoUrl: "Logo URL",
	firstName: "First Name",
	lastName: "Last Name",
	displayName: "Display Name",
	identityProviderStatus: "Identity Provider Status",
	authenticatorApp: "Authenticator app",
	parentId: "Parent ID",
	provider: "Connection",
	grantedAt: "Granted At",
	grantedBy: "Granted By",
	role: "Role",
	permission: "Permission",
	keyPrefix: "Key Prefix",
	lastUsedAt: "Last Used At",
	expiresAt: "Expires At",
	plainKey: "Plain Key",
	exprRule: "Expression Rule",
	decisionType: "Decision Type",
	version: "Version",
	steps: "Steps",
	context: "Context",
	properties: "Properties",
	valid: "Valid",
	warnings: "Warnings",
	error: "Error",
	testResult: "Test Result",
	actionId: "Action ID",
	reason: "Reason",
	data: "Data",
	metadata: "Metadata",
	bic: "BIC",
	iban: "IBAN",
	bankName: "Bank Name",
	accountHolder: "Account Holder",
	accountNumber: "Account Number",
	truncatedPan: "Truncated PAN",
	token: "Token",
	holderName: "Holder Name",
	expiryDate: "Expiry Date",
	iin: "IIN",
	brand: "Brand",
	organization: "Organization",
	category: "Category",
	country: "Country",
	hash: "Hash",
	accountFields: "Account Data",
	updatedBy: "Updated By",
	lastLogin: "Last login",
	tags: "Tags"
});
// src/utils/debugLogger.ts
var cr = {
	log(e, ...t) {
		e && console.log(...t);
	},
	warn(e, ...t) {
		e && console.warn(...t);
	},
	error(e, ...t) {
		e && console.error(...t);
	}
}, lr = {
	layout: "row",
	items: [{
		id: "restart",
		type: t.BUTTON,
		label: "cta.back",
		themeVariant: "neutral",
		action: "restart"
	}]
}, ur = /* @__PURE__ */ new Set([
	"https:",
	"http:",
	"mailto:",
	"tel:"
]), dr = (e) => {
	if (typeof e != "string") return null;
	let t = e.trim().toLowerCase();
	return t.length > 0 ? t : null;
}, x = (e, t) => {
	cr.warn(e, "Cashier summaryActions ignored:", t);
}, ei = (e) => {
	let t = e.trim();
	if (!t) return !1;
	try {
		let e = new URL(t, "https://cashier.local");
		return ur.has(e.protocol.toLowerCase());
	} catch {
		return !1;
	}
}, ti = (e, t) => {
	let n = new Set(e?.split(/\s+/).map((e) => e.trim()).filter(Boolean) ?? []);
	return t === "_blank" && (n.add("noopener"), n.add("noreferrer")), n.size > 0 ? Array.from(n).join(" ") : void 0;
}, ni = (e) => ei(e.href) ? {
	href: e.href,
	...e.target === void 0 ? {} : { target: e.target },
	...ti(e.rel, e.target) === void 0 ? {} : { rel: ti(e.rel, e.target) },
	...e.referrerPolicy === void 0 ? {} : { referrerPolicy: e.referrerPolicy },
	...e.download === void 0 ? {} : { download: e.download }
} : null, ri = (e) => !!e && typeof e == "object" && "href" in e, ii = (e, t) => {
	if (e.paymentStatuses === void 0) return !0;
	let n = dr(t);
	return n ? e.paymentStatuses.map((e) => dr(e)).includes(n) : !1;
}, ai = (e, n) => {
	let r = e.type === t.TEXT ? t.TEXT : t.BUTTON, i;
	if (!n.preview && e.paymentStatuses?.length === 0) return x(n.debug, `action "${e.id}" has empty paymentStatuses`), null;
	if (!n.preview && !ii(e, n.paymentStatus)) return null;
	if (r === t.BUTTON && e.action === void 0) return x(n.debug, `button action "${e.id}" is missing action`), null;
	if (e.action === "restart") i = "restart";
	else if (ri(e.action) && !(i = ni(e.action) ?? void 0)) return x(n.debug, `action "${e.id}" has an unsafe URL`), null;
	return {
		id: e.id,
		type: r,
		label: e.label,
		themeVariant: e.themeVariant ?? "neutral",
		...i === void 0 ? {} : { action: i }
	};
}, oi = (e) => e.layout ? e.layout : e.items.some((e) => e.type === t.TEXT) || e.items.filter((e) => e.type !== t.TEXT).length > 2 ? "stack" : "row", si = (e, t) => {
	let n = /* @__PURE__ */ new Set(), r = [];
	return e.items.forEach((e) => {
		if (n.has(e.id)) {
			x(t.debug, `duplicate action id "${e.id}"`);
			return;
		}
		n.add(e.id);
		let i = ai(e, t);
		i && r.push(i);
	}), r.length === 0 ? null : {
		layout: oi({
			...e,
			items: r
		}),
		items: r
	};
}, ci = (e, t = {}) => si(e ?? lr, t), li = (e) => !!(e && typeof e == "object" && !Array.isArray(e) && [Object.prototype, null].includes(Object.getPrototypeOf(e)) && Object.values(Object.getOwnPropertyDescriptors(e)).every((e) => Object.hasOwn(e, "value"))), ui = (e, t) => Object.keys(e).every((e) => t.includes(e)), S = (e) => typeof e == "string" && e.length <= 8192, di = (e) => S(e) && e.trim().length > 0 && e === e.trim() && e.length <= 256, C = (e, t) => e === void 0 || t(e), w = (e) => (t) => typeof t == "string" && e.includes(t), ea = (e, t = !1) => {
	try {
		if (!li(e) || !C(e.layout, w(["row", "stack"])) || !Array.isArray(e.items) || t && (!ui(e, ["layout", "items"]) || e.items.length > 256 || Object.keys(e.items).length !== e.items.length || Object.values(Object.getOwnPropertyDescriptors(e.items)).some((e) => !Object.hasOwn(e, "value")))) return !1;
		let n = /* @__PURE__ */ new Set();
		return e.items.every((e) => {
			if (!li(e) || typeof e.id != "string" || typeof e.label != "string" || !C(e.type, w(["button", "text"])) || !C(e.themeVariant, w([
				"neutral",
				"secondary",
				"primary",
				"success",
				"danger",
				"warning",
				"info"
			])) || t && (!C(e.appearance, w([
				"solid",
				"ghost",
				"outline",
				"muted"
			])) || !C(e.size, w([
				"xs",
				"sm",
				"md",
				"lg",
				"xl"
			]))) || !C(e.paymentStatuses, (e) => Array.isArray(e) && e.every((e) => typeof e == "string")) || t && (!di(e.id) || !S(e.label) || !e.label.trim() || n.has(e.id) || !ui(e, [
				"id",
				"type",
				"label",
				"themeVariant",
				"appearance",
				"size",
				"paymentStatuses",
				"action"
			]) || e.type !== "text" && e.action === void 0)) return !1;
			if (n.add(e.id), e.action === void 0 || e.action === "restart") return !0;
			let r = e.action;
			return !li(r) || typeof r.href != "string" || !C(r.target, S) || !C(r.rel, S) || !C(r.referrerPolicy, S) || !C(r.download, (e) => typeof e == "boolean" || S(e)) ? !1 : !t || ui(r, [
				"href",
				"target",
				"rel",
				"referrerPolicy",
				"download"
			]) && S(r.href) && ei(r.href) && C(r.referrerPolicy, w([
				"no-referrer",
				"no-referrer-when-downgrade",
				"origin",
				"origin-when-cross-origin",
				"same-origin",
				"strict-origin",
				"strict-origin-when-cross-origin",
				"unsafe-url",
				""
			]));
		});
	} catch {
		return !1;
	}
}, T = (e) => {
	let t = /^([+-]?)(\d+)(?:\.(\d+))?(?:e([+-]?\d+))?$/i.exec(String(e));
	if (!t || String(e).length > 8192) throw Error("Invalid decimal");
	let [, n, r, i = "", a = "0"] = t, o = i.length - Number(a);
	if (!Number.isSafeInteger(o) || Math.abs(o) > 8192) throw Error("Invalid decimal scale");
	let s = BigInt(`${r}${i}`) * (n === "-" ? -1n : 1n);
	return o < 0 ? {
		coefficient: s * 10n ** BigInt(-o),
		scale: 0
	} : {
		coefficient: s,
		scale: o
	};
}, E = ({ coefficient: e, scale: t }) => {
	let n = e < 0n, r = (n ? -e : e).toString().padStart(t + 1, "0"), i = t ? `${r.slice(0, -t)}.${r.slice(-t)}`.replace(/\.?0+$/, "") : r;
	return `${n ? "-" : ""}${i}`;
}, D = (e, t) => ({
	coefficient: e.coefficient * t.coefficient,
	scale: e.scale + t.scale
}), O = (e, t) => {
	let n = Math.max(e.scale, t.scale);
	return {
		coefficient: e.coefficient * 10n ** BigInt(n - e.scale) + t.coefficient * 10n ** BigInt(n - t.scale),
		scale: n
	};
}, k = (e, t) => {
	if (e.scale <= t) return e;
	let n = 10n ** BigInt(e.scale - t), r = e.coefficient < 0n ? -1n : 1n, i = e.coefficient * r;
	return {
		coefficient: (i / n + (i % n * 2n >= n ? 1n : 0n)) * r,
		scale: t
	};
}, A = c, ta = (e, t, n) => {
	let r = e.coefficient * 10n ** BigInt(t.scale + n), i = t.coefficient * 10n ** BigInt(e.scale);
	return {
		coefficient: (r + i - 1n) / i,
		scale: n
	};
}, na = (e, t, n) => E(k(D(T(e), T(t ?? 1)), A(n))), ra = (e, t, n, r) => m({
	currency: t,
	locale: n,
	formatOptions: r
}).format(e), j = (e, t) => {
	let n = O(e, {
		...t,
		coefficient: -t.coefficient
	});
	return n.coefficient === 0n ? 0 : n.coefficient < 0n ? -1 : 1;
}, ia = (e, t) => O(e, {
	...t,
	coefficient: -t.coefficient
}), aa = (e, t) => {
	let n = D(e, t);
	return {
		...n,
		scale: n.scale + 2
	};
}, oa = (e, t) => {
	let n = T(e), r = T(t);
	if (r.coefficient <= 0n) return "0";
	let i = n.coefficient * 10n ** BigInt(r.scale) * 10000n, a = r.coefficient * 10n ** BigInt(n.scale);
	return E({
		coefficient: i / a + (i % a * 2n >= a ? 1n : 0n),
		scale: 2
	});
}, sa = (e, t) => e.replace(/\{(\w+)\}/g, (e, n) => t[n] ?? e), M = (e) => !!(e && typeof e == "object" && !Array.isArray(e) && [Object.prototype, null].includes(Object.getPrototypeOf(e)) && Object.values(Object.getOwnPropertyDescriptors(e)).every((e) => Object.hasOwn(e, "value"))), N = (e, t) => Object.keys(e).every((e) => t.includes(e)), P = (e) => typeof e == "string" && e.length <= 512 && /^\d+(?:\.\d+)?$/.test(e), F = (e, t) => e === void 0 || t(e), ca = (e) => typeof e == "string" && e.length > 0 && e.length <= 256 && e.trim() === e, la = (e, t = !1) => !M(e) || !N(e, [
	"referenceAmount",
	...t ? [] : ["amount"],
	"discount",
	"allocations",
	"savingsDisplay"
]) ? !1 : F(e.referenceAmount, P) && F(e.amount, P) && F(e.savingsDisplay, (e) => [
	"amount",
	"percentage",
	"both"
].includes(String(e))) && F(e.discount, (e) => M(e) && N(e, [
	"type",
	"value",
	"maxValue",
	"basis"
]) && ["fixed", "percentage"].includes(String(e.type)) && P(e.value) && F(e.maxValue, P) && (t ? e.basis === "order" : ["unit", "line"].includes(String(e.basis))) && (e.type !== "percentage" || j(T(e.value), T(100)) <= 0)) && F(e.allocations, (e) => Array.isArray(e) && e.length <= 256 && Object.keys(e).length === e.length && new Set(e.map((e) => M(e) ? e.id : void 0)).size === e.length && e.every((e) => M(e) && N(e, [
	"id",
	"applicationId",
	"offerId",
	"amount"
]) && ca(e.id) && ca(e.applicationId) && F(e.offerId, ca) && P(e.amount))), ua = (e, t, n, r = 1, i = !1) => {
	if (!e) return;
	let a = e.discount, o = t === void 0 ? void 0 : T(t);
	(!i && a?.basis === "unit" && o || !i && o) && (o = D(o, T(r)));
	let s = o;
	if (!i && e.amount !== void 0 && (s = T(e.amount)), !i && e.amount === void 0 && o && a) {
		let e = a.basis === "unit" && t !== void 0 ? T(t) : o, n = a.type === "fixed" ? T(a.value) : aa(e, T(a.value));
		a.maxValue !== void 0 && j(n, T(a.maxValue)) > 0 && (n = T(a.maxValue));
		let i = ia(e, n);
		i.coefficient < 0n && (i = T(0)), s = a.basis === "unit" ? D(i, T(r)) : i;
	}
	if (!s) return;
	let c = A(n.currency), l = (e) => ({
		value: e,
		currency: n.currency,
		display: ra(e, n.currency, n.locale, n.formatOptions)
	}), u = l(E(k(s, c))), d = e.referenceAmount ?? (a && o ? E(o) : void 0), f = d === void 0 ? void 0 : l(na(d, 1, n.currency)), p = f ? ia(T(f.value), T(u.value)) : void 0, m = p && p.coefficient > 0n ? l(E(p)) : void 0, h = f && m ? oa(m.value, f.value) : void 0, g = (e) => {
		let t = T(e);
		return new Intl.NumberFormat(n.locale, {
			style: "percent",
			maximumFractionDigits: 2
		}).format(E({
			...t,
			scale: t.scale + 2
		}));
	}, _ = `offer.saving.${e.savingsDisplay ?? "amount"}`, v = m && h !== void 0 ? { value: sa(n.resolveText(_).value, {
		amount: m.display,
		percentage: g(h)
	}) } : void 0, ee = a ? { value: sa(n.resolveText(a.type === "fixed" ? "offer.discount.amount" : "offer.discount.percentage").value, { value: a.type === "fixed" ? l(a.value).display : g(a.value) }) } : void 0;
	return {
		current: u,
		...f && j(T(f.value), T(u.value)) > 0 ? { reference: f } : {},
		...m ? {
			saving: m,
			savingLabel: v
		} : {},
		...ee ? { advertisedLabel: ee } : {},
		...e.allocations ? { allocations: structuredClone(e.allocations) } : {}
	};
}, da = (e) => {
	let t = (e) => M(e) && N(e, [
		"value",
		"currency",
		"display"
	]) && P(e.value) && typeof e.currency == "string" && s(e.currency) && typeof e.display == "string" && e.display.length <= 8192, n = (e) => M(e) && N(e, ["value", "key"]) && typeof e.value == "string" && e.value.length <= 8192 && (e.key === void 0 || typeof e.key == "string");
	return M(e) && N(e, [
		"current",
		"reference",
		"saving",
		"savingLabel",
		"advertisedLabel",
		"allocations"
	]) && t(e.current) && F(e.reference, t) && F(e.saving, t) && F(e.savingLabel, n) && F(e.advertisedLabel, n) && la({ allocations: e.allocations }) && [e.reference, e.saving].every((t) => t === void 0 || M(t) && M(e.current) && t.currency === e.current.currency);
}, eo = (e) => e.offers !== void 0 || e.checkout !== void 0, to = (e) => typeof e == "string" && e.trim() === e && e.length > 0 && e.length <= 256, no = /* @__PURE__ */ RegExp("^(?:min|max|closeTo)(?:Amount|PayinCount|TotalPayinAmount|DaysSinceRegistration)$"), I = (e) => typeof e == "string" && e.length <= 8192, L = (e, t) => e === void 0 || t(e), ro = (e) => M(e) && N(e, [
	"pricing",
	"expiresAt",
	"eligibilityAmount"
]) && L(e.pricing, (e) => la(e, !0)) && L(e.expiresAt, (e) => typeof e == "string" && /^\d{4}-\d\d-\d\dT.*(?:Z|[+-]\d\d:\d\d)$/.test(e) && Number.isFinite(Date.parse(e))) && L(e.eligibilityAmount, P), io = (e, t) => e === void 0 || Array.isArray(e) && e.length <= 256 && Object.keys(e).length === e.length && new Set(e.map((e) => M(e) ? e.id : void 0)).size === e.length && e.every((e) => M(e) && N(e, [
	"id",
	"title",
	"description",
	"logo",
	"awards",
	"preselected",
	"termsAndConditions",
	"conditions",
	"pricing",
	"submission",
	"couponCode"
]) && to(e.id) && I(e.title) && I(e.description) && L(e.logo, I) && L(e.termsAndConditions, I) && L(e.couponCode, I) && L(e.preselected, (e) => typeof e == "boolean") && L(e.pricing, (e) => e === "unchanged" || e === "merchant") && L(e.submission, (e) => M(e) && N(e, ["bonusCode"]) && to(e.bonusCode)) && L(e.awards, (e) => Array.isArray(e) && e.length <= 256 && Object.keys(e).length === e.length && e.every(t) && new Set(e.map((e) => M(e) ? e.id : void 0)).size === e.length) && L(e.conditions, (e) => M(e) && N(e, ["include", "exclude"]) && ["include", "exclude"].every((t) => L(e[t], (e) => Array.isArray(e) && e.length <= 256 && e.every((e) => M(e) && Object.entries(e).every(([e, t]) => [
	"method",
	"type",
	"service",
	"accountId"
].includes(e) ? typeof t == "string" : no.test(e) && typeof t == "number" && Number.isFinite(t))))))), ao = (e) => (Array.isArray(e) ? e : void 0)?.map(({ id: e, pricing: t, submission: n, couponCode: r, ...i }) => ({
	...i,
	code: e
})), oo = (e) => ({
	...e,
	...e.offers === void 0 ? {} : {
		bonuses: ao(e.offers),
		uiBonuses: e.uiOffers ?? !0,
		onBonusSelected: void 0,
		onBonusDeselected: void 0
	},
	...e.uiOffers === void 0 ? {} : { uiBonuses: e.uiOffers },
	...e.uiOffersStyle === void 0 ? {} : { uiBonusesStyle: e.uiOffersStyle },
	...e.uiOffersAvailable === void 0 ? {} : { uiBonusesAvailable: e.uiOffersAvailable }
}), so = (e, t) => ({
	...e.checkout,
	initialAmount: e.initialAmount,
	currency: e.currency,
	paymentContextId: e.paymentContextId ?? "",
	selectedOfferId: e.selectedOfferId ?? null,
	elements: t.filter((e) => e.scope === "payment")
}), co = (e, t) => e?.find((e) => e.id === t)?.submission?.bonusCode, lo = (e) => ({
	id: e.code,
	title: e.title,
	description: e.description,
	logo: e.logo,
	awards: e.awards,
	conditions: e.conditions,
	preselected: e.preselected,
	termsAndConditions: e.termsAndConditions,
	submission: { bonusCode: e.code }
}), uo = (e) => e.some((e) => e.pricing === "merchant" && [...e.conditions?.include ?? [], ...e.conditions?.exclude ?? []].some((e) => e.minAmount !== void 0 || e.maxAmount !== void 0 || e.closeToAmount !== void 0)), es = {
	payin: e.PAYIN,
	payout: e.PAYOUT,
	verify: e.VERIFY
}, ts = (e) => e === "payout", ns = (e) => e === "fixed" || e === "percentage", rs = (e) => e === "add" || e === "deduct", is = (e) => e?.value === void 0 ? null : i(e.value), as = (e) => is(e) !== null, os = (e) => e === "add" ? "" : e === "deduct" ? "-" : "", ss = (e) => {
	if (!e) return null;
	if (e.currencyCodeSuffix) return e;
	try {
		let { locale: t, ...n } = e.resolvedOptions();
		return new Intl.NumberFormat(t, { ...n });
	} catch {
		return null;
	}
}, cs = (e, t, n) => {
	let r = n.feeCurrencyFormatter?.resolvedOptions().currency ?? n.feeCurrencyFormatter?.currencyCodeSuffix?.trim() ?? "EUR", i = dc(e, Number.isFinite(Number(t)) && Number(t) >= 0 ? String(t) : "0", r);
	if (!i) return "";
	let a = `${e?.direction === "deduct" && i.feeAmount !== "0" ? "-" : ""}${i.feeAmount}`;
	return n.feeCurrencyFormatter ? n.feeCurrencyFormatter.format(a) : n.formatCurrencyValue(a) || a;
}, ls = (e, t, n) => {
	let r = cs(e, t, n);
	return r ? {
		id: "fee",
		label: "field.fee.label",
		value: r
	} : null;
}, us = (e, t, n) => {
	let r = "total-payout", i = "field.total_payout.label", a = ic(e, t, n);
	return a === null ? ac(e?.fee, t, n, {
		id: r,
		label: i,
		includeAddedFee: !1,
		hideWhenUnchanged: !1
	}) : ec(t, a) ? null : {
		id: r,
		label: i,
		value: {
			value: a,
			currency: n
		}
	};
}, ds = (e, t, n) => {
	let r = "total", i = "field.total.label", a = ic(e, t, n);
	return a === null ? ac(e?.fee, t, n, {
		id: r,
		label: i,
		includeAddedFee: !0,
		hideWhenUnchanged: !0,
		showWhenEmpty: !0
	}) : ec(t, a) || Number(a) === R(t) && e?.fee?.direction !== "deduct" && !(R(t) === 0 && nc(e?.adjustments?.transactionAmount)) ? null : {
		id: r,
		label: i,
		value: {
			value: a,
			currency: n
		}
	};
}, R = (e) => Math.max(Number.isFinite(Number(e)) ? Number(e) : 0, 0), ec = (e, t) => R(e) > 0 && Number(t) <= 0, tc = (e) => /^\d+(?:\.\d+)?(?:e[+-]?\d+)?$/i.test(e) && e.length <= 8192, nc = (e) => Number(e?.percentage) !== 0 || Number(e?.fixed) !== 0, rc = (e, t, n) => {
	if (!t || !tc(e)) return null;
	try {
		let r = T(e);
		return E(O(r, k(O(aa(r, T(t.percentage)), T(t.fixed)), A(n))));
	} catch {
		return null;
	}
}, ic = (e, t, n) => {
	let r = e?.adjustments?.transactionAmount;
	return r ? R(t) === 0 ? "0" : rc(String(t), r, n) : null;
}, ac = (e, t, n, r) => {
	if (!e || !ns(e.feeType) || !rs(e.direction) || is(e) === null) return null;
	let i = Math.max(Number.isFinite(Number(t)) ? Number(t) : 0, 0);
	if (r.showWhenEmpty && i === 0) return {
		id: r.id,
		label: r.label,
		value: {
			value: 0,
			currency: n
		}
	};
	let a = dc(e, typeof t == "string" ? t : String(i), n);
	if (!a) return null;
	let o = r.includeAddedFee ? a.chargedAmount : a.receivedAmount, s = Number(o);
	return r.hideWhenUnchanged && s === i && e.direction !== "deduct" ? null : {
		id: r.id,
		label: r.label,
		value: {
			value: o,
			currency: n
		}
	};
}, oc = (e, t) => {
	let n = t.filter((e) => e !== null);
	if (n.length === 0) return e;
	let r = e.findIndex((e) => e.id === "remaining-balance");
	return r === -1 ? [...e, ...n] : [
		...e.slice(0, r),
		...n,
		...e.slice(r)
	];
}, z = (e, t) => {
	let n = e / t;
	return e < 0n && e % t !== 0n ? n - 1n : n;
}, sc = (e, t, n) => {
	let r = O(T(1), aa(T(1), T(t.percentage)));
	if (r.coefficient <= 0n) return null;
	let i = ia({
		coefficient: e * 10n + 5n,
		scale: n + 1
	}, T(t.fixed)), a = i.coefficient * 10n ** BigInt(r.scale + n), o = r.coefficient * 10n ** BigInt(i.scale), s = z(a, o);
	return s > e ? s : z(a - 1n, o);
}, cc = (e, t, n) => {
	let r = Math.max(e, 0), i = t?.amount;
	if (!i || !nc(i)) return r;
	try {
		let e = A(n), t = T(r), a = sc(z(t.coefficient * 10n ** BigInt(e), 10n ** BigInt(t.scale)), i, e);
		return a === null ? r : Math.max(Number(E({
			coefficient: a,
			scale: e
		})), 0);
	} catch {
		return r;
	}
}, lc = (e, t, n) => {
	let r = t?.limits, i = t?.adjustments?.amount;
	if (!ts(e) || !r || !i || !nc(i)) return r;
	let a = A(n), o = (e, t) => {
		if (!e) return e;
		try {
			let { coefficient: n, scale: r } = T(e.trim().replace(/^\./, "0."));
			if (n < 0n) return e;
			let i = t(n * 10n ** BigInt(a), 10n ** BigInt(r));
			return i === null ? e : E({
				coefficient: i > 0n ? i : 0n,
				scale: a
			});
		} catch {
			return e;
		}
	};
	return {
		...r,
		min: o(r.min, (e, t) => {
			let n = sc(z(e - 1n, t), i, a);
			return n === null ? null : n + 1n;
		}),
		max: o(r.max, (e, t) => sc(z(e, t), i, a))
	};
}, uc = (e, t, n) => {
	let r = R(e);
	if (r === 0) return 0;
	let i = rc(String(r), t?.amount, n);
	return i === null ? r : R(i);
}, dc = (e, t, n) => {
	if (!e || !ns(e.feeType) || !rs(e.direction) || is(e) === null || !tc(t)) return null;
	let r;
	try {
		r = T(t);
	} catch {
		return null;
	}
	if (r.coefficient < 0n) return null;
	let i = T(String(e.value));
	i.coefficient = i.coefficient < 0n ? -i.coefficient : i.coefficient;
	let a = k(e.feeType === "percentage" ? D(r, {
		...i,
		scale: i.scale + 2
	}) : i, A(n)), o = {
		...a,
		coefficient: -a.coefficient
	}, s = O(r, e.direction === "deduct" ? o : T(0));
	return s.coefficient < 0n ? null : {
		feeAmount: E(a),
		chargedAmount: E(O(r, e.direction === "add" ? a : T(0))),
		receivedAmount: E(s)
	};
}, el = /^\d+(?:\.\d+)?$/u, tl = "aria.payment_content", nl = /* @__PURE__ */ new Set([
	"ar",
	"arc",
	"ckb",
	"dv",
	"fa",
	"he",
	"ks",
	"ku",
	"ps",
	"sd",
	"ug",
	"ur",
	"yi"
]), rl = (e) => ({ value: e }), il = (e, t) => e.key ? {
	key: e.key,
	value: t
} : { value: t }, al = (e, t, n) => ({
	value: e,
	currency: t,
	display: n(e) || e
}), ol = (e, t, n) => {
	let r = y(e);
	if (!r || !el.test(r)) return;
	let i = n(r);
	if (i) return {
		value: r,
		currency: t,
		display: i
	};
}, sl = (e) => {
	if (!e || typeof e != "object" || Array.isArray(e)) return;
	let t = {}, n = (n, r) => {
		let i = y(e[n]);
		i && (t[r] = i);
	};
	return n("default", "default"), n("dark", "dark"), n("compact-default", "compactDefault"), n("compact-dark", "compactDark"), Object.keys(t).length > 0 ? t : void 0;
}, cl = ({ currency: e, description: t, disabled: n, formatMoney: r, id: i, label: a, maximumLabel: o, method: s, minimumLabel: c, paymentType: l, selected: u, unavailable: d }) => {
	let f = y(l.type);
	if (!f) return null;
	let p = y(l.service) ?? void 0, m = lc(s, l, e), h = ol(m?.min, e, r), g = ol(m?.max, e, r), _ = h || g ? {
		...h ? { minimum: {
			label: c,
			amount: h
		} } : {},
		...g ? { maximum: {
			label: o,
			amount: g
		} } : {}
	} : void 0, v = sl(l.logo);
	return {
		id: i,
		identity: {
			type: f,
			...p ? { service: p } : {}
		},
		label: a,
		...t ? { description: t } : {},
		...v ? { logo: v } : {},
		..._ ? { limits: _ } : {},
		selected: u,
		disabled: n,
		unavailable: d
	};
}, ll = (e) => {
	let t;
	try {
		t = e instanceof Intl.Locale ? e : new Intl.Locale(e);
	} catch {
		t = new Intl.Locale("en-GB");
	}
	let n = t.textInfo?.direction ?? (nl.has(t.language) ? "rtl" : "ltr");
	return {
		locale: t.toString(),
		direction: n
	};
}, B = (e) => !!(e && typeof e == "object" && !Array.isArray(e) && [Object.prototype, null].includes(Object.getPrototypeOf(e)) && Object.values(Object.getOwnPropertyDescriptors(e)).every((e) => Object.hasOwn(e, "value"))), V = (e) => typeof e == "string" && e.length <= 8192, H = (e, t) => e === void 0 || t(e), ul = (e) => {
	if (!V(e) || !e.trim() || /[\u0000-\u001f]/.test(e)) return !1;
	try {
		return ["http:", "https:"].includes(new URL(e, "https://cashier.invalid/").protocol);
	} catch {
		return !1;
	}
}, dl = (e) => B(e) && Object.keys(e).every((e) => [
	"id",
	"scope",
	"title",
	"description",
	"image",
	"quantity",
	"unitPrice",
	"pricing",
	"params"
].includes(e)) && V(e.id) && e.id.trim().length > 0 && e.id.trim() === e.id && e.id.length <= 256 && ["global", "payment"].includes(String(e.scope)) && V(e.title) && e.title.trim().length > 0 && H(e.description, V) && H(e.quantity, (e) => typeof e == "number" && Number.isSafeInteger(e) && e > 0) && H(e.unitPrice, (e) => V(e) && /^\d+(?:\.\d+)?$/.test(e)) && H(e.pricing, la) && H(e.params, (e) => B(e) && Object.keys(e).length <= 256 && Object.values(e).every(V)) && H(e.image, (e) => B(e) && Object.keys(e).every((e) => ["src", "alt"].includes(e)) && ul(e.src) && H(e.alt, V)), eu = (e) => B(e) && Object.keys(e).every((e) => ["value", "key"].includes(e)) && V(e.value) && H(e.key, V), tu = (e, t = !1) => B(e) && Object.keys(e).every((e) => [
	"id",
	"scope",
	"title",
	"description",
	"image",
	"quantity",
	"quantityDisplay",
	"amount",
	...t ? ["pricing"] : [],
	"localisation"
].includes(e)) && V(e.id) && e.id.trim().length > 0 && e.id.trim() === e.id && e.id.length <= 256 && e.scope === "payment" && eu(e.title) && H(e.description, eu) && H(e.quantity, (e) => typeof e == "number" && Number.isSafeInteger(e) && e > 0) && H(e.quantityDisplay, V) && H(e.image, (e) => B(e) && Object.keys(e).every((e) => ["src", "alt"].includes(e)) && ul(e.src) && eu(e.alt)) && H(e.amount, (e) => B(e) && Object.keys(e).every((e) => [
	"value",
	"currency",
	"display"
].includes(e)) && V(e.value) && /^\d+(?:\.\d+)?$/.test(e.value) && V(e.currency) && V(e.display)) && H(e.pricing, (t) => da(t) && B(e.amount) && t.current.value === e.amount.value && t.current.currency === e.amount.currency) && B(e.localisation) && Object.keys(e.localisation).every((e) => ["locale", "direction"].includes(e)) && V(e.localisation.locale) && ["ltr", "rtl"].includes(String(e.localisation.direction)) && ll(e.localisation.locale).locale === e.localisation.locale && ll(e.localisation.locale).direction === e.localisation.direction && (e.quantity === void 0 ? e.quantityDisplay === void 0 : V(e.quantityDisplay)), nu = (e) => !!(e && typeof e == "object" && !Array.isArray(e) && [Object.prototype, null].includes(Object.getPrototypeOf(e)) && Object.values(Object.getOwnPropertyDescriptors(e)).every((e) => Object.hasOwn(e, "value"))), ru = {
	appearance: [
		"plain",
		"solid",
		"ghost",
		"outline",
		"muted"
	],
	themeVariant: [
		"neutral",
		"secondary",
		"primary",
		"success",
		"danger",
		"warning",
		"info"
	],
	size: [
		"xs",
		"sm",
		"md",
		"lg",
		"xl"
	],
	alignment: [
		"start",
		"centre",
		"end"
	],
	placement: [
		"top",
		"bottom",
		"summary"
	],
	layout: [
		"row",
		"stack",
		"list"
	]
}, U = Object.keys(ru), iu = (e, t = !1) => {
	try {
		return nu(e) && Object.keys(e).every((e) => U.includes(e) && (t || e !== "layout")) && U.every((t) => e[t] === void 0 || ru[t].includes(e[t]));
	} catch {
		return !1;
	}
}, W = (e, t = !1) => iu(e, t) ? Object.freeze(Object.fromEntries(U.filter((t) => e[t] !== void 0).map((t) => [t, e[t]]))) : Object.freeze({}), au = (e) => {
	try {
		return nu(e) && Object.keys(e).every((e) => e === "summary") && (e.summary === void 0 || nu(e.summary) && Object.keys(e.summary).every((e) => e === "actions") && (e.summary.actions === void 0 || ea(e.summary.actions)));
	} catch {
		return !1;
	}
}, ou = (e) => W(Object.fromEntries(U.filter((t) => t !== "layout" && Object.hasOwn(e, t)).map((t) => [t, e[t]]))), G = (e) => Object.fromEntries(Object.entries(e).filter(([e]) => !U.includes(e))), su = (e) => JSON.stringify([
	e.source?.kind ?? "checkout",
	e.source?.kind === "bonus" ? e.source.bonusCode : "",
	e.id
]), cu = [
	"combo",
	"paymentTypes",
	"bonusSelection",
	"paymentDetails",
	"paymentConfirmation",
	"providerAction",
	"summary",
	"loading",
	"empty",
	"processing",
	"unsupported",
	"error"
], lu = [
	"header",
	"methodSwitcher",
	"progress",
	"paymentTypeItem",
	"providerActionPrompt",
	"summaryDetails",
	"summaryActions"
], K = (e) => {
	if (!e || typeof e != "object" || Array.isArray(e)) return !1;
	let t = Object.getPrototypeOf(e);
	return (t === Object.prototype || t === null) && Object.values(Object.getOwnPropertyDescriptors(e)).every((e) => Object.hasOwn(e, "value"));
}, q = (e) => typeof e == "string" && e.length <= 8192, J = (e) => q(e) && e.trim().length > 0 && e === e.trim() && e.length <= 256, uu = (e, t = 256) => Array.isArray(e) && e.length <= t && Object.keys(e).length === e.length && Object.values(Object.getOwnPropertyDescriptors(e)).every((e) => Object.hasOwn(e, "value")), du = (e) => uu(e) && e.every(q), ed = (e) => q(e) && /^\d+(?:\.\d+)?$/.test(e) && e.length <= 8192, Y = (e, t) => Object.keys(e).every((e) => t.includes(e)), td = (e) => typeof e == "number" && Number.isFinite(e), X = (e, t) => e === void 0 || t(e), nd = (e) => X(e, du), Z = (e) => nd(e.paymentStatuses) && X(e.screens, (e) => du(e) && e.every((e) => cu.includes(e))), rd = (e) => X(e, (e) => K(e) && Object.keys(e).length <= 256 && Object.values(e).every(q)), id = (e) => K(e) && Y(e, ["value", "key"]) && q(e.value) && X(e.key, q), ad = (e, t) => e === "payment" || !t && e === "global", od = (e, t = !1, n = !1) => !K(e) || !Y(e, [
	"id",
	"scope",
	"text",
	"screens",
	"paymentStatuses",
	"tone",
	"announcement",
	...n ? [
		"placement",
		"params",
		"actions"
	] : [],
	...!n && t ? ["format"] : [],
	...!n && !t ? ["params", ...U.filter((e) => e !== "layout")] : []
]) ? !1 : J(e.id) && ad(e.scope, t) && (t && !n ? id(e.text) && e.format === "markdown" : q(e.text)) && rd(e.params) && Z(e) && X(e.tone, (e) => [
	"info",
	"warning",
	"positive",
	"negative"
].includes(e)) && X(e.announcement, (e) => ["polite", "assertive"].includes(e)) && (!n || ["top", "bottom"].includes(e.placement) && X(e.actions, (e) => ea(e, !0))), sd = (e, t = !1) => K(e) && Y(e, [
	"id",
	"scope",
	"label",
	"screens",
	"paymentStatuses",
	"action",
	...t ? [] : ["params", ...U.filter((e) => e !== "layout")]
]) && J(e.id) && ad(e.scope, t) && Z(e) && (t ? id(e.label) : J(e.label)) && rd(e.params) && e.action !== void 0 && ea({ items: [{
	id: e.id,
	label: "resolved",
	action: e.action
}] }, !0), cd = (e) => {
	if (!K(e) || !Y(e, [
		"id",
		"type",
		"name",
		"paymentStatuses",
		"screens",
		"message",
		"value"
	]) || !K(e.value)) return !1;
	let t = e.value;
	return J(e.id) && ["item", "currency"].includes(e.type) && X(e.name, q) && Z(e) && X(e.message, q) && Y(t, [
		"type",
		"value",
		"maxValue",
		"rounding"
	]) && [
		"fixed",
		"percentage",
		"multiplier"
	].includes(t.type) && td(t.value) && X(t.maxValue, td) && X(t.rounding, (e) => [
		"floor",
		"ceil",
		"round",
		"none"
	].includes(e));
}, ld = (e) => K(e) && Y(e, [
	"id",
	"type",
	"name",
	"value",
	"formattedValue",
	"quantityText",
	"text",
	"paymentStatuses",
	"screens",
	"source"
]) && X(e.source, (e) => K(e) && (e.kind === "checkout" && Y(e, ["kind"]) || e.kind === "bonus" && Y(e, ["kind", "bonusCode"]) && J(e.bonusCode))) && J(e.id) && ["item", "currency"].includes(e.type) && ed(e.value) && q(e.formattedValue) && X(e.quantityText, q) && q(e.text) && X(e.name, q) && Z(e), Q = (e, t, n, r, i = (e) => String(e.id), a = 256) => {
	if (e === void 0) return;
	if (!uu(e, a)) {
		r.push({
			code: "invalid-value",
			path: t
		});
		return;
	}
	let o = /* @__PURE__ */ new Set();
	e.forEach((e, a) => {
		if (!n(e)) r.push({
			code: "invalid-value",
			path: `${t}[${String(a)}]`
		});
		else if (K(e) && q(e.id)) {
			let n = i(e);
			o.has(n) && r.push({
				code: "duplicate-id",
				path: `${t}[${String(a)}].id`
			}), o.add(n);
		}
	});
}, ud = (e, t = "awards") => {
	let n = [];
	try {
		Q(e, t, cd, n);
	} catch {
		n.push({
			code: "invalid-value",
			path: t
		});
	}
	return n;
}, dd = (e) => {
	let t = [];
	if (!K(e)) return [{
		code: "invalid-value",
		path: "configuration"
	}];
	io(e.offers, cd) || t.push({
		code: "invalid-value",
		path: "offers"
	}), X(e.checkout, ro) || t.push({
		code: "invalid-value",
		path: "checkout"
	}), X(e.selectedOfferId, (e) => e === null || J(e)) || t.push({
		code: "invalid-value",
		path: "selectedOfferId"
	}), typeof e.selectedOfferId != "string" || Array.isArray(e.offers) && e.offers.some((t) => K(t) && t.id === e.selectedOfferId) || t.push({
		code: "invalid-value",
		path: "selectedOfferId"
	}), (e.checkout !== void 0 || Array.isArray(e.offers) && e.offers.some((e) => K(e) && e.pricing === "merchant")) && (e.lockAmount !== !0 || !J(e.paymentContextId)) && t.push({
		code: "invalid-value",
		path: "checkout"
	}), io(e.offers, cd) && Array.isArray(e.offers) && uo(e.offers) && (!K(e.checkout) || e.checkout.eligibilityAmount === void 0) && t.push({
		code: "invalid-value",
		path: "checkout.eligibilityAmount"
	});
	for (let n of ["uiOffers", "uiOffersAvailable"]) X(e[n], (e) => typeof e == "boolean") || t.push({
		code: "invalid-value",
		path: n
	});
	return X(e.uiOffersStyle, (e) => typeof e == "string" && [
		"page",
		"picker-payment-form",
		"picker-payment-list"
	].includes(e)) || t.push({
		code: "invalid-value",
		path: "uiOffersStyle"
	}), Array.isArray(e.elementIssues) && t.push(...e.elementIssues), t.push(...ud(e.purchaseItems, "purchaseItems")), e.awards !== void 0 && t.push({
		code: "invalid-value",
		path: "awards"
	}), Q(e.displayItems, "displayItems", dl, t, (e) => JSON.stringify([e.scope, e.id])), Q(e.messages, "messages", (e) => od(e), t, (e) => JSON.stringify([e.scope, e.id])), Q(e.actions, "actions", (e) => sd(e), t, (e) => JSON.stringify([e.scope, e.id])), X(e.paymentContextId, J) || t.push({
		code: "invalid-value",
		path: "paymentContextId"
	}), t;
}, ef = (e) => {
	if (!K(e)) return [{
		code: "invalid-value",
		path: "resumePaymentContext"
	}];
	if (e.schemaVersion !== 1 && e.schemaVersion !== 2 && e.schemaVersion !== 3 && e.schemaVersion !== 4) return [{
		code: "unsupported-version",
		path: "resumePaymentContext.schemaVersion"
	}];
	let t = [];
	Y(e, [
		"schemaVersion",
		"paymentId",
		"merchantId",
		"paymentContextId",
		"amount",
		"currency",
		"locale",
		...e.schemaVersion === 1 ? ["awards"] : [
			"items",
			"actions",
			"elements"
		],
		"messages",
		...[3, 4].includes(e.schemaVersion) ? ["displayItems"] : [],
		...e.schemaVersion === 4 ? ["offer", "orderPricing"] : []
	]) && J(e.paymentId) && J(e.merchantId) && X(e.paymentContextId, J) && X(e.amount, ed) && J(e.currency) && q(e.locale) || t.push({
		code: "invalid-value",
		path: "resumePaymentContext"
	});
	try {
		if (!q(e.locale) || Intl.getCanonicalLocales(e.locale).length !== 1) throw Error();
	} catch {
		t.push({
			code: "invalid-value",
			path: "resumePaymentContext.locale"
		});
	}
	e.schemaVersion === 4 && (X(e.orderPricing, (t) => da(t) && t.current.currency === e.currency && typeof e.amount == "string" && typeof e.currency == "string" && j(T(t.current.value), T(na(e.amount, 1, e.currency))) === 0) || t.push({
		code: "invalid-value",
		path: "resumePaymentContext.orderPricing"
	}), X(e.offer, (e) => K(e) && Y(e, [
		"id",
		"title",
		"description",
		"submission",
		"couponCode"
	]) && J(e.id) && id(e.title) && id(e.description) && X(e.couponCode, q) && X(e.submission, (e) => K(e) && Y(e, ["bonusCode"]) && J(e.bonusCode))) || t.push({
		code: "invalid-value",
		path: "resumePaymentContext.offer"
	})), (e.schemaVersion === 3 || e.schemaVersion === 4) && Q(e.displayItems, "resumePaymentContext.displayItems", (t) => tu(t, e.schemaVersion === 4) && (!t.amount || t.amount.currency === e.currency), t);
	let n = e.schemaVersion === 1, r = n ? "awards" : "items";
	return Q(e[r], `resumePaymentContext.${r}`, ld, t, (e) => su(e), 512), Q(e.messages, "resumePaymentContext.messages", (e) => od(e, !0, n), t), n || Q(e.actions, "resumePaymentContext.actions", (e) => sd(e, !0), t), !n && e.elements !== void 0 && (Array.isArray(e.elements) && e.elements.reduce((e, t) => e + (K(t) && Array.isArray(t.items) ? t.items.length : 0), 0) > 512 && t.push({
		code: "invalid-value",
		path: "resumePaymentContext.elements"
	}), Q(e.elements, "resumePaymentContext.elements", (t) => K(t) && Y(t, [
		"id",
		"scope",
		"screens",
		"paymentStatuses",
		"items"
	]) && J(t.id) && t.scope === "payment" && Z(t) && uu(t.items) && t.items.every((t) => {
		if (!K(t) || !Y(t, ["id", "kind"]) || !J(t.id)) return !1;
		let n = {
			text: "messages",
			action: "actions",
			award: "items"
		};
		if (t.kind === "item" && e.schemaVersion !== 3 && e.schemaVersion !== 4 || t.kind !== "item" && !Object.hasOwn(n, String(t.kind))) return !1;
		let r = t.kind === "item" ? "displayItems" : n[t.kind];
		return Array.isArray(e[r]) && e[r].some((e) => K(e) && e.id === t.id && (t.kind === "award" ? !K(e.source) || e.source.kind === "checkout" : e.scope === "payment"));
	}) && new Set(t.items.map((e) => K(e) ? `${String(e.kind)}:${String(e.id)}` : "")).size === t.items.length, t)), t;
}, tf = (e) => {
	try {
		let t = dd(e);
		return !t.length && K(e) && (structuredClone(e.displayItems), structuredClone(e.purchaseItems), structuredClone(e.actions), structuredClone(e.messages)), t;
	} catch {
		return [{
			code: "invalid-value",
			path: "configuration"
		}];
	}
}, nf = (e) => {
	try {
		if (!K(e)) return [{
			code: "invalid-value",
			path: "configuration"
		}];
		let t = [
			"purchaseItems",
			"messages",
			"actions",
			"itemOptions",
			"actionLayout",
			"elementGroups",
			"elementIssues",
			"displayItems"
		].filter((t) => Object.hasOwn(e, t)).map((e) => ({
			code: "invalid-value",
			path: e
		}));
		return t.length ? t : tf(e);
	} catch {
		return [{
			code: "invalid-value",
			path: "configuration"
		}];
	}
}, rf = (e) => {
	try {
		let t = ef(e);
		return t.length || structuredClone(e), t;
	} catch {
		return [{
			code: "invalid-value",
			path: "resumePaymentContext"
		}];
	}
}, af = (e) => {
	try {
		return io(e, cd) ? [] : [{
			code: "invalid-value",
			path: "offers"
		}];
	} catch {
		return [{
			code: "invalid-value",
			path: "offers"
		}];
	}
}, of = (e) => {
	try {
		return e === void 0 || ro(e) ? [] : [{
			code: "invalid-value",
			path: "checkout"
		}];
	} catch {
		return [{
			code: "invalid-value",
			path: "checkout"
		}];
	}
}, sf = (e, t, n) => {
	let r = T(e.value);
	if (e.type !== "fixed") {
		if (t === void 0) return null;
		let n = T(t);
		r = {
			coefficient: n.coefficient * r.coefficient,
			scale: n.scale + r.scale + (e.type === "percentage" ? 2 : 0)
		};
	}
	if (e.maxValue !== void 0) {
		let t = T(e.maxValue);
		j(r, t) > 0 && (r = t);
	}
	if (r.coefficient <= 0n) return null;
	if (n && e.rounding !== "none") {
		let t = 10n ** BigInt(r.scale), n = r.coefficient / t, i = r.coefficient % t;
		(e.rounding === "ceil" && i > 0n || e.rounding === "round" && i * 2n >= t) && (n += 1n), r = {
			coefficient: n,
			scale: 0
		};
	}
	return r.coefficient > 0n ? E(r) : null;
}, cf = (e, t) => {
	let [n, r] = e.split("."), i = new Intl.NumberFormat(t, { useGrouping: !1 }), a = i.format(BigInt(n));
	return r ? `${a}${i.formatToParts(1.1).find((e) => e.type === "decimal")?.value ?? "."}${r.split("").map((e) => i.format(Number(e))).join("")}` : a;
}, lf = (e, t, n = !1) => e === void 0 ? n : !!(t && e.some((e) => e.trim().toLowerCase() === t.trim().toLowerCase())), uf = (e, t) => {
	let n = [];
	if (ud(e).length) return n;
	for (let r of e ?? []) {
		if (!Number.isFinite(r.value.value) || r.value.maxValue !== void 0 && !Number.isFinite(r.value.maxValue)) continue;
		let e = sf(r.value, t.amount, r.type === "item");
		if (e === null) continue;
		let i = r.type === "item" ? t.resolveText(r.name ?? "") : "";
		if (r.type === "item" && !i.trim()) continue;
		let a = r.type === "item" ? (t.formatItemValue ?? cf)(e, t.locale) : t.formatAmount(e), o = r.type === "item" ? "award.quantity.item" : "{value}", s = t.resolveText(o), c = s === "award.quantity.item" ? "{value} {name}" : s, l = t.resolveText(r.message || t.defaultMessage || c), u = {
			...t.parameters,
			value: a,
			name: i,
			amount: t.amount === void 0 ? "" : t.formatAmount(t.amount)
		};
		if (ll(t.locale).direction === "rtl") for (let e of ["value", "amount"]) u[e] && (u[e] = `⁨${u[e]}⁩`);
		n.push({
			id: r.id,
			type: r.type,
			value: e,
			formattedValue: a,
			quantityText: c.replace(/\{(value|name)\}/g, (e, t) => u[t] ?? e),
			...i ? { name: i } : {},
			text: l.replace(/\{(value|amount|name|bonusTitle|bonusCode)\}/g, (e, t) => u[t] ?? e),
			...r.screens ? { screens: [...r.screens] } : {},
			...r.paymentStatuses ? { paymentStatuses: [...r.paymentStatuses] } : {},
			...t.source ? { source: structuredClone(t.source) } : {}
		});
	}
	return n;
}, df = (e, t, n, r = t === "preview" ? "quantity" : "message") => {
	if (r === "message") return e.text;
	if (e.quantityText !== void 0) return e.quantityText;
	let i = n === "rtl" ? `⁨${e.formattedValue}⁩` : e.formattedValue;
	return e.type === "currency" ? i : e.name ? `${i} ${e.name}` : e.text;
}, $ = (e) => !!(e && typeof e == "object" && !Array.isArray(e) && [Object.prototype, null].includes(Object.getPrototypeOf(e)) && Object.values(Object.getOwnPropertyDescriptors(e)).every((e) => Object.hasOwn(e, "value"))), ep = (e) => Array.isArray(e) && e.length <= 256 && Object.keys(e).length === e.length && Object.values(Object.getOwnPropertyDescriptors(e)).every((e) => Object.hasOwn(e, "value")), tp = (e) => typeof e == "string" && e.length > 0 && e.length <= 256 && e.trim() === e, np = (e) => ep(e) && e.every((e) => typeof e == "string" && e.length <= 8192), rp = (e) => (e.screens === void 0 || np(e.screens) && e.screens.every((e) => cu.includes(e))) && (e.paymentStatuses === void 0 || np(e.paymentStatuses)), ip = (e) => (e && typeof e == "object" && !Object.isFrozen(e) && (Object.values(e).forEach(ip), Object.freeze(e)), e), ap = (e) => JSON.stringify(e, (e, t) => $(t) ? Object.fromEntries(Object.keys(t).sort().map((e) => [e, t[e]])) : t);
function op(e) {
	if (e === void 0) return {};
	let t = (e, t = "invalid-value") => ({
		elementGroups: [],
		elementIssues: [{
			code: t,
			path: e
		}]
	});
	try {
		if (!ep(e)) return t("presentation.elements");
		let n = [], r = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Map(), a = 0, o = [], s = [], c = [], l = [];
		for (let [u, d] of e.entries()) {
			let e = `presentation.elements[${String(u)}]`;
			if (!$(d) || !tp(d.id) || !["payment", "global"].includes(String(d.scope)) || !rp(d) || !ep(d.items) || Object.keys(d).some((e) => ![
				"id",
				"scope",
				"screens",
				"paymentStatuses",
				"items",
				...U
			].includes(e))) return t(e);
			if (r.has(d.id)) return t(`${e}.id`, "duplicate-id");
			r.add(d.id);
			let f = /* @__PURE__ */ new Set();
			for (let [n, r] of d.items.entries()) {
				if (++a > 512) return t("presentation.elements");
				let u = `${e}.items[${String(n)}]`;
				if (!$(r) || !tp(r.id) || ![
					"text",
					"action",
					"award",
					"item"
				].includes(String(r.kind))) return t(u);
				let { kind: p, ...m } = G(r), h = `${String(d.scope)}:${String(p)}:${r.id}`;
				if (f.has(h)) return t(`${u}.id`, "duplicate-id");
				f.add(h);
				let g = {
					...m,
					scope: d.scope
				};
				if (p === "award" && (g = $(m.award) ? {
					...m.award,
					id: r.id
				} : void 0), p === "award" && (d.scope !== "payment" || Object.keys(m).some((e) => !["id", "award"].includes(e)))) return t(u);
				let _ = {
					text: "messages",
					action: "actions",
					award: "purchaseItems"
				}[p];
				if (p === "item" ? !dl(g) : tf({ [_]: [g] }).length > 0) return t(u);
				let v = ap(g);
				if (i.has(h)) {
					if (i.get(h) !== v) return t(`${u}.id`, "duplicate-id");
				} else i.set(h, v), p === "item" ? l.push(g) : p === "text" ? o.push(g) : p === "action" ? s.push(g) : c.push(g);
			}
			n.push({
				id: d.id,
				scope: d.scope,
				screens: d.screens,
				paymentStatuses: d.paymentStatuses,
				...lp(d),
				items: d.items.map((e) => ({
					...G(e),
					...W(Object.fromEntries(U.filter((t) => t !== "layout" && t !== "placement" && Object.hasOwn(e, t)).map((t) => [t, e[t]])))
				}))
			});
		}
		return {
			elementGroups: structuredClone(n),
			messages: o,
			actions: s,
			purchaseItems: c,
			displayItems: l
		};
	} catch {
		return t("presentation.elements");
	}
}
var sp = (e) => op(e).elementIssues ?? [], cp = (e) => e?.filter((e) => e.scope === "payment").map((e) => ({
	id: e.id,
	scope: "payment",
	screens: e.screens,
	paymentStatuses: e.paymentStatuses,
	items: e.items.map((e) => ({
		id: e.id,
		kind: e.kind
	}))
})), lp = (e) => W(Object.fromEntries(U.filter((t) => e?.[t] !== void 0).map((t) => [t, e?.[t]])), !0);
function up({ groups: e, frozen: t, messages: n, actions: r, items: i, displayItems: a = [], screen: o, status: s }) {
	let c = t ?? e.filter((e) => e.scope === "payment"), l = [], u = 0;
	for (let t of e) if (t.scope === "global") l.push(t);
	else {
		let e = c.at(u++);
		e && l.push(e);
	}
	return l.push(...c.slice(u)), l.filter((e) => (e.screens === void 0 || e.screens.includes(o)) && ([
		"combo",
		"paymentTypes",
		"bonusSelection",
		"paymentDetails",
		"paymentConfirmation"
	].includes(o) || e.paymentStatuses === void 0 || lf(e.paymentStatuses, s, !0))).flatMap((t) => {
		let o = e.find((e) => e.scope === t.scope && e.id === t.id), s = lp(o), { layout: c, placement: l, ...u } = s, d = t.items.flatMap((e) => {
			let s = o?.items.find((t) => t.kind === e.kind && t.id === e.id), c = {
				...u,
				...W(Object.fromEntries(U.filter((e) => e !== "layout" && e !== "placement" && s?.[e] !== void 0).map((e) => [e, s?.[e]])))
			};
			if (e.kind === "text") {
				let r = n.find((n) => n.scope === t.scope && n.id === e.id);
				return r ? [{
					kind: "text",
					...r,
					presentation: c
				}] : [];
			}
			if (e.kind === "action") {
				let n = r.find((n) => n.scope === t.scope && n.id === e.id);
				return n ? [{
					kind: "action",
					...n,
					presentation: c
				}] : [];
			}
			if (e.kind === "item") {
				let n = a.find((n) => n.scope === t.scope && n.id === e.id);
				return n ? [{
					kind: "item",
					...n,
					presentation: c
				}] : [];
			}
			let l = i.find((t) => t.source?.kind !== "bonus" && t.id === e.id);
			return l ? [{
				kind: "award",
				...l,
				presentation: c
			}] : [];
		});
		return d.length ? [ip({
			id: t.id,
			scope: t.scope,
			presentation: s,
			items: d
		})] : [];
	});
}
var dp = (e) => {
	let t = op(e);
	return ap({
		issues: t.elementIssues,
		groups: cp(t.elementGroups),
		items: t.purchaseItems,
		displayItems: t.displayItems?.filter((e) => e.scope === "payment"),
		messages: t.messages?.filter((e) => e.scope === "payment"),
		actions: t.actions?.filter((e) => e.scope === "payment")
	});
}, em = (e) => {
	try {
		return $(e) && Object.keys(e).every((e) => ["elements", "options"].includes(e)) && sp(e.elements).length === 0 && (e.options === void 0 || au(e.options));
	} catch {
		return !1;
	}
}, tm = (e) => [
	...(e.messages ?? []).map((e) => ({
		id: `recovered-text:${e.id}`,
		scope: "payment",
		screens: e.screens,
		paymentStatuses: e.paymentStatuses,
		items: [{
			id: e.id,
			kind: "text"
		}]
	})),
	...(e.items ?? []).filter((e) => e.source?.kind !== "bonus").length ? [{
		id: "recovered-awards",
		scope: "payment",
		items: (e.items ?? []).filter((e) => e.source?.kind !== "bonus").map((e) => ({
			id: e.id,
			kind: "award"
		}))
	}] : [],
	...(e.actions ?? []).length ? [{
		id: "recovered-actions",
		scope: "payment",
		items: (e.actions ?? []).map((e) => ({
			id: e.id,
			kind: "action"
		}))
	}] : []
], nm = ({ messages: e, actions: t, items: n, itemOptions: r = {}, actionLayout: i }) => ip([
	...e.map((e) => ({
		id: `recovered-text:${e.id}`,
		scope: e.scope,
		presentation: {
			placement: "legacyPlacement" in e ? e.legacyPlacement : e.presentation?.placement,
			...e.presentation
		},
		items: [{
			...e,
			kind: "text",
			presentation: e.presentation ?? {}
		}]
	})),
	...n.length ? [{
		id: "recovered-awards",
		scope: "payment",
		presentation: r,
		items: n.map((e) => ({
			...e,
			kind: "award",
			presentation: r
		}))
	}] : [],
	...t.map((e) => ({
		id: `recovered-action:${e.id}`,
		scope: e.scope,
		presentation: {
			placement: "bottom",
			layout: i,
			...e.presentation
		},
		items: [{
			...e,
			kind: "action",
			presentation: e.presentation ?? {}
		}]
	}))
]), rm = (e, t) => {
	let n = (e, t) => ({
		...G(e),
		...W(Object.fromEntries(U.filter((e) => Object.hasOwn(t, e)).map((e) => [e, t[e]])), !0)
	});
	return e.map((e) => {
		let r = t.find((t) => t.id === e.id && t.scope === e.scope);
		return {
			...n(e, r ?? e),
			items: e.items.map((e) => n(e, r?.items.find((t) => t.id === e.id && t.kind === e.kind) ?? e))
		};
	});
}, im = au, am = iu, om = sp, sm = em;
export { eo as $, G as A, lt as At, ds as B, ne as Bt, tf as C, tr as Ct, au as D, b as Dt, su as E, nn as Et, il as F, ie as Ft, as as G, m as Gt, lc as H, le as Ht, ll as I, ae as It, es as J, s as Jt, oc as K, g as Kt, ss as L, ce as Lt, al as M, st as Mt, rl as N, y as Nt, W as O, ln as Ot, cl as P, tt as Pt, so as Q, cs as R, re as Rt, nf as S, rr as St, lu as T, cn as Tt, cc as U, oe as Ut, us as V, se as Vt, uc as W, p as Wt, oo as X, i as Xt, ts as Y, _ as Yt, lo as Z, ed as _, ci as _t, tm as a, M as at, af as b, or as bt, cp as c, j as ct, nm as d, ta as dt, ro as et, sp as f, ra as ft, sf as g, ni as gt, uf as h, ea as ht, om as i, P as it, tl as j, dt as jt, ou as k, tn as kt, op as l, A as lt, df as m, ia as mt, sm as n, uo as nt, rm as o, ua as ot, lf as p, T as pt, os as q, o as qt, im as r, N as rt, dp as s, na as st, am as t, co as tt, up as u, E as ut, ud as v, cr as vt, cu as w, an as wt, rf as x, nr as xt, of as y, sr as yt, ls as z, te as zt };
