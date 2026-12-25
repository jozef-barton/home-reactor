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
var a = (e, t) => e.classic.some((e) => e === t || t.startsWith(e + "/")), 
// renderer/suspend.ts
o = /* @__PURE__ */ new WeakMap();
function s(e) {
	let t = !0, n, r = new MutationObserver(s);
	function i(e) {
		let t = o.get(e);
		if (t && e.parentNode) {
			for (let n of [
				"hass",
				"narrow",
				"panel",
				"route",
				"lovelace"
			]) Object.hasOwn(e, n) && Object.assign(t, { [n]: e[n] });
			e.replaceWith(t);
		}
	}
	function a(e) {
		e && r.observe(e, { childList: !0 });
	}
	function s() {
		r.disconnect();
		let s = e.shadowRoot, c = s?.querySelector("ha-drawer"), l = c?.querySelector("partial-panel-resolver"), u = l?.lastElementChild, d = u?.localName === "ha-panel-lovelace" ? u.shadowRoot : null, f = d?.querySelector("hui-root")?.shadowRoot, p = f?.getElementById("view"), m = (d ? p : l)?.lastElementChild;
		if (n && n !== m && i(n), n = void 0, m) {
			if (!t) i(m);
			else if (o.has(m)) n = m;
			else if (m.localName === "hui-view" || /^ha-panel-(home|config|profile|history|logbook|energy|light|climate|security|maintenance|media-browser|map|calendar|todo)$/.test(m.localName)) {
				let e = document.createElement("div");
				o.set(e, m), m.replaceWith(e), n = e;
			}
		}
		if (t) for (let e of [
			s,
			c,
			l,
			d,
			f,
			p
		]) a(e);
	}
	return s(), (e = !1) => {
		t && (t = !1, e ? r.disconnect() : s());
	};
}
export { i as a, r as i, a as n, n as r, s as t };
