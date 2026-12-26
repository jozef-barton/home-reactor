"""Private pipe for cards.mjs: boot disposable Core and serve pinned upstream fixtures."""
import asyncio
from hashlib import sha256
from importlib.metadata import version
import json
import logging
import os
from pathlib import Path
import shutil
import socket
import sys
import tempfile
import time
from urllib.error import HTTPError
from urllib.request import urlopen

from homeassistant import bootstrap, core, loader
from homeassistant.auth.const import GROUP_ID_ADMIN
from homeassistant.components import recorder
from homeassistant.components.onboarding.const import STEPS


# Release assets, then published files from tagged repository roots.
# Review each tag's license and update docs/cards.md when changing the pins.
RELEASES = [
    ("piitaya/lovelace-mushroom", "v5.5.1", "mushroom.js",
     "ec8537e4c066894d7db940c44969ecc4547f1867331486d0c6c31b09647ec4b8"),
    ("Clooos/Bubble-Card", "v3.4.3", "bubble-card.js",
     "51b54894e51624d8a4596a576ad82b084df69cc7c9473aeaa167f255e01fb396"),
    ("custom-cards/button-card", "v7.1.1", "button-card.js",
     "c0a6266473621edb052170eb4a8793f634c568115e7ec0f9e928a64d3f290521"),
    ("kalkih/mini-graph-card", "v0.14.0", "mini-graph-card-bundle.js",
     "5a64f1c75e4155fd0d36f55061272f287378a5fbb89de8f85a917a6797503820"),
    ("RomRider/apexcharts-card", "v3.2.0", "apexcharts-card.js",
     "9ecb31ae74bc6d91e0e0457574c920c9aacae019d3ad215935e3d4fa8d2c44d9"),
]
TAGGED = [
    ("lovelace-auto-entities", "v1.16.1", "auto-entities.js",
     "b7327b2fcd39f1fb859b60b53c869760d1d762ab4d4e4617b748971f528bd407"),
    ("lovelace-layout-card", "v2.4.7", "layout-card.js",
     "aa7ed2f010b7453687b02a54dc5372bb0c98451244c1aa40e85d6f7c71608191"),
    ("lovelace-card-mod", "v4.2.1", "card-mod.js",
     "5e7e71ad61796f59070f8c4621e69fa8e71a9864d0be0922bc4dbc72f990cd35"),
]


def download(url):
    # GitHub's asset backend occasionally returns 503. Never retry a bad pin.
    for attempt in range(3):
        try:
            with urlopen(url, timeout=45) as response:
                return response.read()
        except HTTPError as error:
            if attempt == 2 or error.code not in (502, 503, 504):
                raise
            time.sleep(2 ** attempt)


def fixtures(www):
    www.mkdir()
    (www / "bubble").mkdir()
    (www / "bubble/bubble-modules.yaml").write_text("{}")
    cache = os.getenv("CARD_FIXTURES")
    resources = []
    for repo, tag, name, digest in RELEASES + TAGGED:
        if cache:
            data = (Path(cache) / name).read_bytes()
        else:
            url = (f"https://github.com/{repo}/releases/download/{tag}/{name}" if "/" in repo
                   else f"https://raw.githubusercontent.com/thomasloven/{repo}/{tag}/{name}")
            data = download(url)
        if sha256(data).hexdigest() != digest:
            raise ValueError(f"Unexpected upstream bytes: {name}")
        (www / name).write_bytes(data)
        resources.append({"url": "/local/" + name, "type": "module"})
    return resources


SENSOR = "sensor.bench_temperature"
LIGHT = "light.bench"
CARDS = [
    {"type": "heading", "heading": "React control"},
    {"type": "entity", "entity": SENSOR, "name": "React temperature"},
    {"type": "custom:mushroom-light-card", "entity": LIGHT, "name": "Mushroom lamp",
     "show_brightness_control": True},
    {"type": "custom:bubble-card", "card_type": "button", "button_type": "state",
     "entity": SENSOR, "name": "Bubble sensor", "show_state": True},
    {"type": "custom:button-card", "entity": SENSOR, "template": "reading"},
    {"type": "custom:mini-graph-card", "name": "Mini readings", "entities": [SENSOR],
     "hours_to_show": 0.05, "points_per_hour": 3600, "update_interval": 1},
    {"type": "custom:apexcharts-card", "graph_span": "3min", "update_delay": "1s",
     "header": {"show": True, "title": "Apex readings", "show_states": True},
     "series": [{"entity": SENSOR, "name": "Bench"}]},
    {"type": "custom:auto-entities", "card": {"type": "entities", "title": "Auto list"},
     "filter": {"include": [{"entity_id": "sensor.bench_*"}]}},
    {"type": "custom:layout-card", "layout_type": "custom:grid-layout",
     "layout": {"grid-template-columns": "1fr 1fr"}, "cards": [
         {"type": "entity", "entity": SENSOR, "name": "Left"},
         {"type": "entity", "entity": LIGHT, "name": "Right"}]},
    {"type": "entities", "title": "Styled sensor", "entities": [SENSOR], "show_header_toggle": False,
     "card_mod": {"style": "ha-card { border-top: 7px solid rgb(12, 34, 56) !important; }"}},
]
DASHBOARD = {
    "button_card_templates": {"reading": {
        "name": "Custom button", "show_state": True, "tap_action": {"action": "more-info"}}},
    "views": [
        {"title": "Showcase", "path": "showcase", "cards": CARDS},
        {"title": "Missing", "path": "missing",
         "cards": [CARDS[0], {"type": "custom:unregistered-test-card"}]},
        {"title": "Full layout", "path": "grid", "type": "custom:grid-layout",
         "layout": {"grid-template-columns": "1fr"},
         "cards": [{"type": "entities", "title": "Original grid", "entities": [SENSOR]}]},
        {"title": "Cost", "path": "cost", "cards": [
            {"type": "history-graph", "hours_to_show": 1, "entities": [SENSOR]}]},
        {"title": "Bindings", "path": "bindings", "cards": [
            {"type": "gauge", "entity": SENSOR, "min": 0, "max": 40},
            {"type": "button", "name": "Bench info", "entity": SENSOR, "tap_action": {"action": "more-info"}},
            {"type": "glance", "entities": [LIGHT, SENSOR]},
            {"type": "sensor", "entity": SENSOR, "graph": "line", "hours_to_show": 1},
             {"type": "markdown", "content": "## Workshop\n**Bench** is ready."}]},
        {"title": "Advanced", "path": "advanced", "cards": [
            {"type": "tile", "entity": LIGHT, "features": [{"type": "light-brightness"}]},
            {"type": "entities", "entities": [{"type": "custom:example-row", "entity": LIGHT}]},
            {"type": "button", "entity": LIGHT, "tap_action": {"action": "fire-dom-event"}},
            {"type": "picture-entity", "entity": "camera.bench", "camera_view": "live"},
            {"type": "markdown", "content": '{{ states("light.bench") }}'},
            {"type": "entity", "entity": LIGHT, "card_mod": {"style": "ha-card {color:red}"}},
            {"type": "custom:mushroom-light-card", "entity": LIGHT}]},
    ],
}


async def main(root, resources):
    with socket.socket() as sock:
        sock.bind(("127.0.0.1", 0))
        port = sock.getsockname()[1]
    base = f"http://127.0.0.1:{port}"
    (root / ".storage").mkdir()
    (root / ".storage/onboarding").write_text(json.dumps({
        "version": 4, "minor_version": 1, "key": "onboarding", "data": {"done": STEPS}}))
    source = Path("custom_components/home_reactor")
    shutil.copytree(source, root / source)
    sys.path.insert(0, str(root))
    (root / "cards.yaml").write_text(json.dumps(DASHBOARD))
    hass = core.HomeAssistant(str(root))
    loader.async_setup(hass)
    config = {
        "homeassistant": {"name": "Lab", "time_zone": "UTC", "country": "US",
                          "unit_system": "metric", "latitude": 0.0, "longitude": 0.0, "elevation": 0},
        "frontend": {}, "http": {"server_host": ["127.0.0.1"], "server_port": port},
        "recorder": {"commit_interval": 1}, "history": {},
        "lovelace": {"resource_mode": "yaml", "resources": resources, "dashboards": {
            "sample-cards": {"mode": "yaml", "filename": "cards.yaml",
                             "title": "Card lab", "show_in_sidebar": True}}},
        "home_reactor": {"default_for_all": True},
    }

    async def update(n):
        hass.states.async_set("camera.bench", "unavailable", {"friendly_name": "Bench camera"})
        hass.states.async_set(SENSOR, str(n), {
            "friendly_name": "Bench temperature", "device_class": "temperature",
            "unit_of_measurement": "°C", "state_class": "measurement"})
        hass.states.async_set(LIGHT, "on" if n > 20 else "off", {
            "friendly_name": "Bench lamp", "supported_color_modes": ["brightness"],
            "brightness": 160 if n > 20 else None, "supported_features": 0})
        if n > 20:
            hass.states.async_set("sensor.bench_extra", "active", {"friendly_name": "Extra reading"})
        else:
            hass.states.async_remove("sensor.bench_extra")
        await recorder.get_instance(hass).async_block_till_done()

    try:
        assert await bootstrap.async_from_config_dict(config, hass)
        await hass.async_start()
        await hass.async_block_till_done()
        assert {"home_reactor", "frontend", "lovelace", "history", "recorder"} <= hass.config.components
        user = await hass.auth.async_create_user("Lab user", group_ids=[GROUP_ID_ADMIN])
        token = await hass.auth.async_create_refresh_token(user, client_id=base + "/")
        # Give the two history renderers distinct time buckets, not a single point.
        for value in (16, 19, 20):
            await update(value)
            await asyncio.sleep(1.1)
        print(json.dumps({
            "base": base, "core": version("homeassistant"), "frontend": version("home-assistant-frontend"),
            "files": [r["url"] for r in resources],
            "auth": {"hassUrl": base, "clientId": base + "/", "access_token": hass.auth.async_create_access_token(token),
                     "token_type": "Bearer", "expires_in": 1800, "expires": int((time.time() + 1700) * 1000)}
        }), flush=True)
        while cmd := await asyncio.to_thread(sys.stdin.readline):
            value = int(cmd)
            await update(value)
            print(json.dumps({"value": value}), flush=True)
    finally:
        await hass.async_stop(force=True)


if __name__ == "__main__":
    if not __debug__ or sys.stdout.isatty() or sys.argv[1:] != ["--pipe"]:
        raise SystemExit("Use npm run test:cards")
    logging.basicConfig(level=logging.ERROR)
    with tempfile.TemporaryDirectory() as folder:
        root = Path(folder)
        asyncio.run(main(root, fixtures(root / "www")))
