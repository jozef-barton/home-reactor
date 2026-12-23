// Home Assistant access through the page's existing connection (the admin's own websocket, held by HA's frontend).
// The layer opens no connection and holds no token of its own. getHass returns the current hass object: HA replaces
// it on every change, so never keep one.

export type Hass = {
  connection: { sendMessagePromise(m: object): Promise<any>; subscribeMessage(cb: (m: any) => void, m: object): Promise<() => void> }
  states?: Record<string, { state?: string; attributes?: Record<string, any> & { friendly_name?: string } }>
}
export type HassAccess = {
  /** One websocket command: {type, ...data}. */
  callWS(type: string, data?: Record<string, unknown>): Promise<any>
  /** A subscription; resolves to the unsubscribe function. */
  subscribe(type: string, data: Record<string, unknown>, onMessage: (m: any) => void): Promise<() => void>
  /** The entity states HA's frontend already has (no request). */
  states(): NonNullable<Hass['states']>
}

export const hassAccess = (getHass: () => Hass): HassAccess => ({
  callWS: (type, data) => getHass().connection.sendMessagePromise({ type, ...(data || {}) }),
  subscribe: (type, data, onMessage) => getHass().connection.subscribeMessage(onMessage, { type, ...data }),
  states: () => getHass().states || {},
})
