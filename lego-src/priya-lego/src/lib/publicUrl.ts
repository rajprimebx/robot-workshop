/** Resolve a public file against Vite's base so GitHub Pages subpaths work. */
export function publicUrl(path: string): string {
  const base = import.meta.env.BASE_URL || './'
  const normalizedBase = base.endsWith('/') ? base : `${base}/`
  return `${normalizedBase}${path.replace(/^\.\//, '').replace(/^\//, '')}`
}
