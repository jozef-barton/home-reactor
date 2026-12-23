// Errors for people (DESIGN_SYSTEM.md 7.12): every error shown reads "Couldn't <verb> <object>." and then a reason
// written for people. Transport noise (status codes, JSON or HTML bodies, stack traces, internal names) becomes a plain
// sentence; the raw error goes to the console only (never to a log or the network). Never put e.message on screen.
//
// An app gives its own sentences for the cases it knows (createErrors); the defaults say nothing app-specific.

const APOS = '’'
const NOISE = /[{}<>]|\b[45]\d\d\b|traceback|exception|stack|undefined|null|errno|\bat \w+ \(|internal server|error handling message|unknown_error/i

export type ErrorWords = {
  /** Home Assistant doesn't know the command: the integration is older than the page. */
  unknownCommand: string
  /** The connection to Home Assistant is down. */
  unreachable: string
  /** The user isn't allowed (not an admin). */
  unauthorized: string
  /** Anything unreadable. */
  fallback: string
}
const DEFAULT_WORDS: ErrorWords = {
  unknownCommand: `Home Assistant${APOS}s integration is older than this page. Update it and restart Home Assistant.`,
  unreachable: `Home Assistant can${APOS}t be reached${'…'}`,
  unauthorized: 'Only Home Assistant admins can do that.',
  fallback: 'Something went wrong. Try again in a moment.',
}

export function createErrors(w: Partial<ErrorWords> = {}) {
  const words = { ...DEFAULT_WORDS, ...w }
  function reason(err: unknown): string {
    const e = err as { code?: string | number; message?: string; error?: { message?: string } } | string | null
    const msg = (typeof e === 'string' ? e : (e && (e.message || (e.error && e.error.message))) || '').trim()
    const code = typeof e === 'object' && e ? e.code : undefined
    if (code === 'unknown_command') return words.unknownCommand
    if (code === 3 || /connection (lost|closed)|not connected|failed to fetch|network/i.test(msg)) return words.unreachable
    if (code === 'unauthorized') return words.unauthorized
    if (!msg || msg.length > 240 || NOISE.test(msg)) return words.fallback
    const s = msg.replace(/^error:\s*/i, '').replace(/'/g, APOS)
    return s.charAt(0).toUpperCase() + s.slice(1) + (/[.?…]$/.test(s) ? '' : '.')
  }
  // what: "save the note", "add Sam to the garden chat".
  function errMsg(what: string, err: unknown): string {
    // eslint-disable-next-line no-console
    console.info('could not ' + what, err)
    return `Couldn${APOS}t ${what}. ${reason(err)}`
  }
  return { reason, errMsg }
}

export const { reason, errMsg } = createErrors()
