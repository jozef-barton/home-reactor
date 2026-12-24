// Classic script, also safe to import for side effects. No connection or credentials.
;(() => {
  class State extends HTMLElement {
    static observedAttributes = ['entity']
    #hass
    set hass(value) {
      this.#hass = value
      this.render()
    }
    connectedCallback() {
      // A host may have assigned the property before this element was defined.
      if (Object.hasOwn(this, 'hass')) {
        const pending = this.hass
        delete this.hass
        this.hass = pending
      } else this.render()
    }
    attributeChangedCallback() { this.render() }
    render() {
      const h = this.#hass
      const entity = h?.states?.[this.getAttribute('entity')]
      let text = 'Unavailable'
      if (h?.connected !== false && entity?.state != null && entity.state !== 'unavailable') {
        const unit = entity.attributes?.unit_of_measurement
        text = h.formatEntityState?.(entity) ??
          (entity.state === 'unknown' ? 'Unknown' : [entity.state, unit].filter(Boolean).join(' '))
      }
      if (this.textContent !== text) this.textContent = text
    }
  }

  class Theme extends HTMLElement {
    connectedCallback() {
      const label = document.createElement('label')
      const select = document.createElement('select')
      select.add(new Option('System', ''))
      select.add(new Option('Light', 'light'))
      select.add(new Option('Dark', 'dark'))
      const root = document.documentElement
      select.value = root.dataset.theme || ''
      select.onchange = () => {
        if (select.value) root.dataset.theme = select.value
        else delete root.dataset.theme
      }
      label.append('Theme ', select)
      this.replaceChildren(label)
    }
  }

  if (!customElements.get('hr-state')) customElements.define('hr-state', State)
  if (!customElements.get('hr-theme')) customElements.define('hr-theme', Theme)
})()
