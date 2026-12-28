import { publicUrl } from './publicUrl'

let cache: Promise<Set<string>> | null = null
let known = new Set<string>()

function assetKey(path: string): string {
  const clean = path.split('?')[0] ?? path
  const art = clean.lastIndexOf('art/')
  const audio = clean.lastIndexOf('audio/')
  const collection = clean.lastIndexOf('collection/')
  const index = Math.max(art, audio, collection)
  if (index >= 0) return clean.slice(index)
  return clean.replace(/^\.\//, '').replace(/^\//, '')
}

export function loadAvailableAssets(): Promise<Set<string>> {
  if (!cache) {
    cache = fetch(publicUrl('available-assets.json'))
      .then((response) => (response.ok ? response.json() : { files: [] }))
      .then((data: { files?: string[] }) => {
        known = new Set(data.files ?? [])
        return known
      })
      .catch(() => new Set<string>())
  }
  return cache
}

export async function hasPublicAsset(path: string): Promise<boolean> {
  const files = await loadAvailableAssets()
  return files.has(assetKey(path))
}

/** No waiting: iPad Safari only lets sound start inside the tap itself. */
export function knownAsset(path: string): boolean {
  return known.has(assetKey(path))
}

if (typeof window !== 'undefined' && typeof fetch === 'function') void loadAvailableAssets()
