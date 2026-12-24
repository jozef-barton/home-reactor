"""Enable the frontend module once per installation."""
from homeassistant import config_entries

from . import DOMAIN


class HomeReactorFlow(config_entries.ConfigFlow, domain=DOMAIN):
    VERSION = 1

    async def async_step_user(self, user_input=None):
        await self.async_set_unique_id(DOMAIN)
        self._abort_if_unique_id_configured()
        if self.hass.data.get(DOMAIN, {}).get("yaml"):
            return self.async_abort(reason="yaml")
        if user_input is not None:
            return self.async_create_entry(title="Home Reactor", data={})
        return self.async_show_form(step_id="user")
