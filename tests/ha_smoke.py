"""Run one isolated install mode in a fresh process with Core and frontend installed."""
import asyncio
from importlib.metadata import version
from pathlib import Path
import shutil
import socket
import sys
import tempfile

from aiohttp import ClientSession
from homeassistant import bootstrap, core, loader
from homeassistant.components import frontend


async def exercise(root: Path, mode: str) -> None:
    with socket.socket() as sock:
        sock.bind(("127.0.0.1", 0))
        port = sock.getsockname()[1]
    hass = core.HomeAssistant(str(root))
    loader.async_setup(hass)
    config = {
        "homeassistant": {
            "name": "Lab", "time_zone": "UTC", "country": "US",
            "unit_system": "metric", "latitude": 0.0, "longitude": 0.0, "elevation": 0,
        },
        "frontend": {},
        "http": {"server_host": ["127.0.0.1"], "server_port": port},
    }
    if mode != "flow":
        config["home_reactor"] = {"default_for_all": True} if mode == "all" else {}
    try:
        assert await bootstrap.async_from_config_dict(config, hass)
        await hass.async_start()
        await hass.async_block_till_done()
        if mode == "flow":
            flow = await hass.config_entries.flow.async_init("home_reactor", context={"source": "user"})
            assert flow["type"] == "form"
            flow = await hass.config_entries.flow.async_configure(flow["flow_id"], {})
            assert flow["type"] == "create_entry"
            await hass.async_block_till_done()

        assert "home_reactor" in hass.config.components
        path = hass.data["home_reactor"]["url"]
        modules = hass.data[frontend.DATA_EXTRA_MODULE_URL]
        assert path in modules.urls
        prefix = path.rsplit("/", 1)[0]
        assert len(prefix.removeprefix("/home_reactor_static/")) == 16
        assert "default=" + ("all" if mode == "all" else "off") in path
        async with ClientSession() as session:
            for asset in (root / "custom_components/home_reactor/www").iterdir():
                url = path if asset.name == "home-reactor.js" else f"{prefix}/{asset.name}"
                async with session.get(f"http://127.0.0.1:{port}{url}") as response:
                    assert response.status == 200 and await response.read() == asset.read_bytes(), asset.name
                    assert "max-age=" in response.headers.get("Cache-Control", ""), asset.name
        if mode == "flow":
            assert await hass.config_entries.async_unload(flow["result"].entry_id)
            assert path not in modules.urls
        print(version("homeassistant"), version("home-assistant-frontend"), mode, "passed")
    finally:
        await hass.async_stop(force=True)


if __name__ == "__main__":
    if not __debug__ or sys.argv[1:] not in (["off"], ["all"], ["flow"]):
        raise SystemExit("Run without optimization: python tests/ha_smoke.py off|all|flow")
    with tempfile.TemporaryDirectory() as folder:
        root = Path(folder)
        src = Path("custom_components/home_reactor")
        shutil.copytree(src, root / src)
        sys.path.insert(0, str(root))
        asyncio.run(exercise(root, sys.argv[1]))
