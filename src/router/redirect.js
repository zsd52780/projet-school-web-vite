const targets = new Set(['/', '/about', '/features', '/shop', '/user'])

export function safeRedirect(value, fallback = '/user') {
  if (typeof value !== 'string' || !value.startsWith('/') || value.startsWith('//') || /[\\\r\n]/.test(value)) return fallback
  try {
    const url = new URL(value, 'https://local.invalid')
    if (url.origin !== 'https://local.invalid' || !targets.has(url.pathname)) return fallback
    return url.pathname + url.search
  } catch { return fallback }
}
