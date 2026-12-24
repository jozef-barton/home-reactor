import { n } from "./prefs.js";
window === window.top && window.CSS?.supports("color", "light-dark(white, black)") && new URLSearchParams(location.search).get("home_reactor") !== "off" && (
// renderer/bootstrap.ts
function() {
	let t = new URL(import.meta.url).searchParams.get("default") === "all", e = new AbortController(), r;
	function i() {
		clearTimeout(r);
		let a = document.querySelector("home-assistant")?.shadowRoot?.querySelector("home-assistant-main")?.hass;
		if (a?.user && !a.kioskMode) {
			let r = a.panels?.[location.pathname.split("/")[1]];
			if (n(a.user.id, t).enabled || ["profile", "config"].includes(r?.component_name) || new URLSearchParams(location.search).get("home_reactor") === "settings") {
				e.abort(), import("./renderer.js").then(({ install: n }) => n(t)).catch(() => {});
				return;
			}
		}
		r = window.setTimeout(i, a?.user ? 2e3 : 250);
	}
	for (let n of [
		"location-changed",
		"popstate",
		"pageshow",
		"storage",
		"visibilitychange"
	]) window.addEventListener(n, i, { signal: e.signal });
	i();
})();
