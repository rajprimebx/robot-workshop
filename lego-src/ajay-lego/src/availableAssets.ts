import { publicUrl } from './publicUrl'

let cache: Promise<Set<string>> | null = null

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
      .then((data: { files?: string[] }) => new Set(data.files ?? []))
      .catch(() => new Set<string>())
  }
  return cache
}

export async function hasPublicAsset(path: string): Promise<boolean> {
  const files = await loadAvailableAssets()
  return files.has(assetKey(path))
}
