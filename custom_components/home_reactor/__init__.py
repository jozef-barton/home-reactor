"""Serve the local React renderer to Home Assistant's authenticated frontend."""
from __future__ import annotations

from hashlib import sha256
from pathlib import Path

import voluptuous as vol

from homeassistant.components import frontend
from homeassistant.components.http import StaticPathConfig
from homeassistant.helpers import config_validation as cv

DOMAIN = "home_reactor"
STATIC = "/home_reactor_static"
CONFIG_SCHEMA = vol.Schema(
    {vol.Optional(DOMAIN): vol.Any(None, {
        vol.Optional("default_for_all", default=False): cv.boolean,
    })},
    extra=vol.ALLOW_EXTRA,
)


def _version(www: Path) -> str:
    # Relative imports and font URLs inherit the same content-versioned path.
    digest = sha256()
    for asset in sorted(www.iterdir()):
        if asset.is_file() and asset.suffix in (".js", ".woff2"):
            digest.update(asset.name.encode())
            digest.update(sha256(asset.read_bytes()).digest())
    return digest.hexdigest()[:16]


async def async_setup(hass, config):
    www = Path(__file__).parent / "www"
    version = await hass.async_add_executor_job(_version, www)
    prefix = f"{STATIC}/{version}"
    await hass.http.async_register_static_paths(
        [StaticPathConfig(prefix, str(www), cache_headers=True)]
    )
    options = config.get(DOMAIN) or {}
    policy = "all" if options.get("default_for_all", False) else "off"
    url = f"{prefix}/home-reactor.js?default={policy}"
    hass.data[DOMAIN] = {"url": url, "yaml": DOMAIN in config}
    if DOMAIN in config:
        frontend.add_extra_js_url(hass, hass.data[DOMAIN]["url"])
    return True


async def async_setup_entry(hass, entry):
    data = hass.data[DOMAIN]
    if not data["yaml"]:
        frontend.add_extra_js_url(hass, data["url"])
    return True


async def async_unload_entry(hass, entry):
    data = hass.data[DOMAIN]
    if not data["yaml"]:
        frontend.remove_extra_js_url(hass, data["url"])
    return True

