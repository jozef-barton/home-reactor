// renderer/prefs.ts
var e = {
	enabled: !1,
	classic: [],
	theme: "auto",
	compact: !1,
	collapsed: !1
}, t = (e) => "home-reactor:v1:" + e;
function n(n, r = !1) {
	try {
		let e = JSON.parse(localStorage.getItem(t(n)) || "{}");
		return {
			enabled: e.enabled === void 0 ? r : e.enabled === !0,
			collapsed: e.collapsed === !0,
			compact: e.compact === !0,
			theme: ["dark", "light"].includes(e.theme) ? e.theme : "auto",
			classic: Array.isArray(e.classic) ? e.classic.filter((e) => typeof e == "string") : []
		};
	} catch {
		return {
			...e,
			enabled: r
		};
	}
}
function r(e, n) {
	try {
		return localStorage.setItem(t(e), JSON.stringify(n)), !0;
	} catch {
		return !1;
	}
}
function i(e, t) {
	return e.classic.includes(t) ? e.classic.filter((e) => e !== t) : [...e.classic, t];
}
var a = (e, t) => e.classic.some((e) => e === t || t.startsWith(e + "/"));
export { i, n, r, a as t };
