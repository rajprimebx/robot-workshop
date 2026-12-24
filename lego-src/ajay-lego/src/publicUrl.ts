/** Resolve a file from `public/` against the folder that served this page. */
export function publicUrl(path: string): string {
  const clean = path.replace(/^\/+/, '')
  const base = import.meta.env.BASE_URL
  if (base.startsWith('/') || /^https?:/i.test(base)) {
    return `${base.endsWith('/') ? base : `${base}/`}${clean}`
  }
  if (typeof window === 'undefined') return `${base}${clean}`

  const url = new URL(window.location.href)
  let dir = url.pathname
  if (!dir.endsWith('/')) {
    dir = /\.[a-z0-9]+$/i.test(dir) ? dir.replace(/\/[^/]*$/, '/') : `${dir}/`
  }
  return new URL(clean, `${url.origin}${dir}`).pathname
}
