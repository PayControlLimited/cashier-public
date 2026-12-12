/* CASHIER_CORE_CRYPTO_SELECT=0 */
import { n as e } from "./rolldown-runtime-Cbv8sVBq.js";
import { i as t, n, r, t as i } from "./Markdown-D4Y4sdW7.js";
import { Children as a, Fragment as o, isValidElement as s } from "react";
// ../ui-foundation/src/lib/markdown/tableRenderer.tsx
var c = 140, l = 420, u = 180, d = 20, f = 16, p = 36, m = 24, h = 8, g = 2, _ = (e) => e.replace(/\s+/g, " ").trim(), v = (e, t) => s(e) && (e.type === t || e.props.node?.tagName === t), y = (e) => a.toArray(e).flatMap((e) => s(e) && e.type === o ? y(e.props.children) : [e]), b = (e, t) => y(e).filter((e) => v(e, t)), x = (e) => v(e, "th") || v(e, "td"), S = (e) => a.toArray(e.props.children).filter(x), C = (e) => S(e).map((e) => _(t(e.props.children))), w = (e) => S(e).map((e) => e.props.children), T = (e) => {
	let t = y(e), n = t.find((e) => v(e, "thead")), r = t.find((e) => v(e, "tbody")), i = n ? b(n.props.children, "tr") : [], a = b(r ? r.props.children : e, "tr"), o = i.length > 0 ? C(i[0]) : [], s = a.map((e) => ({
		cells: C(e),
		nodes: w(e)
	})).filter((e) => e.cells.length > 0), c = s.map((e) => e.cells), l = s.map((e) => e.nodes);
	if (o.length > 0) return {
		headers: o,
		rows: c,
		rowNodes: l
	};
	if (c.length > 0) {
		let [e, ...t] = c, [, ...n] = l;
		return {
			headers: e,
			rows: t,
			rowNodes: n
		};
	}
	return null;
}, E = (e, t, n) => Math.min(Math.max(e, t), n), D = (e, t, n) => {
	let r = t.reduce((e, t) => Math.max(e, (t[n] ?? "").length), e.length);
	return r === 0 ? u : E(r * 9 + 40, c, l);
}, O = (e) => {
	let t = 0;
	for (let n = 0; n < e.length; n += 1) t = (t << 5) - t + e.charCodeAt(n), t |= 0;
	return Math.abs(t).toString(36);
}, k = (e, t) => {
	let n = e.trim();
	if (n.length === 0) return 1;
	let r = Math.max(40, t - m), i = Math.max(1, Math.floor(r / h));
	return n.split("\n").reduce((e, t) => e + Math.max(1, Math.ceil(t.length / i)), 0);
}, A = (e, t) => {
	let n = Math.max(e.headers.length, ...e.rows.map((e) => e.length), 0);
	if (n === 0) return null;
	let r = Array.from({ length: n }, (t, n) => {
		let r = `column_${String(n)}`, i = e.headers[n]?.trim() || `Column ${String(n + 1)}`;
		return {
			key: r,
			name: i,
			width: D(i, e.rows, n)
		};
	}), i = r.reduce((e, t, n) => t.width > r[e].width ? n : e, 0), a = r.map((e, t) => ({
		...e,
		isFlexible: t === i
	})), o = e.rows.map((t, r) => {
		let i = {}, a = {}, o = e.rowNodes[r] ?? [];
		for (let e = 0; e < n; e += 1) {
			let n = `column_${String(e)}`;
			i[n] = t[e] ?? "", a[n] = o[e] ?? null;
		}
		return {
			id: `row-${String(r)}`,
			cells: i,
			nodes: a
		};
	});
	return {
		tableId: `${t}-${O([e.headers.join("|"), ...e.rows.map((e) => e.join("|"))].join("\n"))}`,
		columns: a,
		rows: o,
		minimumRowHeight: p,
		resolveRowHeight: (e, t) => {
			let n = a.reduce((n, r, i) => {
				let a = e.cells[r.key] ?? "", o = t?.[i] ?? r.width;
				return Math.max(n, k(a, o));
			}, 1), r = n * d + f + (n > 1 ? g : 0);
			return Math.max(p, r);
		}
	};
}, j = ({ tableIdPrefix: e = "markdown-table", renderTable: t }) => ({ table: ({ children: n }) => {
	let r = T(n);
	if (!r) return null;
	let i = A(r, e);
	return i ? t(i) : null;
} }), M = /* @__PURE__ */ e({
	Markdown: () => i,
	STANDARD_MARKDOWN_COMPONENTS: () => n,
	createMarkdownComponents: () => r,
	createMarkdownTableRenderer: () => j,
	default: () => i,
	extractMarkdownText: () => t
});
export { M as t };
