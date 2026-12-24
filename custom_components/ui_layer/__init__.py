"""Serve the local React renderer to Home Assistant's authenticated frontend."""
from __future__ import annotations

from hashlib import sha256
from pathlib import Path

import voluptuous as vol

from homeassistant.components import frontend
from homeassistant.components.http import StaticPathConfig
from homeassistant.helpers import config_validation as cv

DOMAIN = "ui_layer"
URL = "/ui_layer_static/home-reactor.js"
CONFIG_SCHEMA = vol.Schema(
    {vol.Optional(DOMAIN): vol.Any(None, {
        vol.Optional("default_for_all"): cv.boolean,
        vol.Optional("default_for_admins"): cv.boolean,
    })},
    extra=vol.ALLOW_EXTRA,
)


def _version(path: Path) -> str:
    return sha256(path.read_bytes()).hexdigest()[:12]


async def async_setup(hass, config):
    path = Path(__file__).parent / "www" / "home-reactor.js"
    version = await hass.async_add_executor_job(_version, path)
    await hass.http.async_register_static_paths(
        [StaticPathConfig(URL, str(path), cache_headers=False)]
    )
    options = config.get(DOMAIN) or {}
    # Honor sites which previously selected an explicit admin-only pilot.
    everyone = options.get("default_for_all", "default_for_admins" not in options)
    policy = "all" if everyone else "admins" if options.get("default_for_admins") else "off"
    url = f"{URL}?v={version}&default={policy}"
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

