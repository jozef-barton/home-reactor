import { n, r, t } from "./suspend.js";
window === window.top && window.CSS?.supports("color", "light-dark(white, black)") && new URLSearchParams(location.search).get("home_reactor") !== "off" && (
// renderer/bootstrap.ts
function() {
	let e = new URL(import.meta.url).searchParams.get("default") === "all", i = new AbortController(), a;
	function o() {
		clearTimeout(a);
		let s = document.querySelector("home-assistant")?.shadowRoot?.querySelector("home-assistant-main"), c = s?.hass;
		if (s && c?.user && !c.kioskMode) {
			let a = c.panels?.[location.pathname.split("/")[1]], o = r(c.user.id, e);
			if (o.enabled || ["profile", "config"].includes(a?.component_name) || new URLSearchParams(location.search).get("home_reactor") === "settings") {
				i.abort();
				let r = o.enabled && a?.component_name === "lovelace" && !n(o, location.pathname) ? t(s) : void 0, c = window.setTimeout(() => r?.(), 4e3);
				import("./renderer.js").then(({ install: n }) => n(e, (n) => {
					clearTimeout(c), r?.(n);
				})).catch(() => {
					clearTimeout(c), r?.();
				});
				return;
			}
		}
		a = window.setTimeout(o, c?.user ? 2e3 : performance.now() < 15e3 ? 16 : 250);
	}
	for (let n of [
		"location-changed",
		"popstate",
		"pageshow",
		"storage",
		"visibilitychange"
	]) window.addEventListener(n, o, { signal: i.signal });
	o();
})();
