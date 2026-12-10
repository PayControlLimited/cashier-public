/* CASHIER_CORE_CRYPTO_SELECT=0 */
import { Gn as e, xr as t } from "./icons-B55ve3oS.js";
import { useCallback as n, useEffect as r, useRef as i, useState as a } from "react";
import { jsx as o } from "react/jsx-runtime";
// ../ui-foundation/src/lib/icons/CopyIcon.tsx
function s({ className: n, strokeWidth: r = e }) {
	return /* @__PURE__ */ o(t, {
		"data-pc-ui": "",
		size: 16,
		"aria-hidden": "true",
		focusable: "false",
		className: n,
		strokeWidth: r
	});
}
// ../ui-foundation/src/lib/useCopyToClipboard.ts
var c = (e) => {
	if (typeof document > "u") return !1;
	let t = document.activeElement, n = document.getSelection(), r = n ? Array.from({ length: n.rangeCount }, (e, t) => n.getRangeAt(t).cloneRange()) : [], i = t instanceof HTMLInputElement || t instanceof HTMLTextAreaElement ? {
		start: t.selectionStart,
		end: t.selectionEnd,
		direction: t.selectionDirection
	} : null, a = document.createElement("textarea");
	a.value = e, a.setAttribute("readonly", ""), a.style.position = "fixed", a.style.top = "0", a.style.left = "0", a.style.width = "1px", a.style.height = "1px", a.style.opacity = "0", document.body.appendChild(a), a.select(), a.setSelectionRange(0, e.length);
	try {
		return document.execCommand("copy");
	} catch {
		return !1;
	} finally {
		if (a.remove(), t instanceof HTMLElement && t.isConnected && (t.focus({ preventScroll: !0 }), i?.start != null && i.end != null && (t instanceof HTMLInputElement || t instanceof HTMLTextAreaElement) && t.setSelectionRange(i.start, i.end, i.direction ?? void 0)), n) {
			n.removeAllRanges();
			for (let e of r) n.addRange(e);
		}
	}
}, l = ({ resetDelayMs: e = 1200, onCopied: t } = {}) => {
	let [o, s] = a({
		status: "idle",
		attempt: 0
	}), l = i(0), u = i(!0), d = i(t);
	r(() => {
		d.current = t;
	}, [t]), r(() => (u.current = !0, () => {
		u.current = !1, l.current += 1;
	}), []);
	let f = n((e) => {
		if (!e) return;
		let t = ++l.current, n = () => u.current && l.current === t;
		s({
			status: "idle",
			attempt: t
		});
		let r = (r) => {
			n() && (s({
				status: r ? "copied" : "error",
				attempt: t
			}), r && d.current?.(e));
		}, i = () => {
			n() && r(c(e));
		}, a = typeof navigator > "u" ? null : navigator.clipboard;
		if (!a || typeof a.writeText != "function") {
			i();
			return;
		}
		let o;
		try {
			o = a.writeText(e);
		} catch {
			i();
			return;
		}
		o.then(() => {
			r(!0);
		}, i);
	}, []);
	return r(() => {
		if (o.status === "idle" || typeof e != "number" || e <= 0) return;
		let t = window.setTimeout(() => {
			s((e) => e.attempt === o.attempt ? {
				...e,
				status: "idle"
			} : e);
		}, e);
		return () => {
			window.clearTimeout(t);
		};
	}, [e, o]), {
		status: o.status,
		copy: f
	};
};
export { s as n, l as t };
