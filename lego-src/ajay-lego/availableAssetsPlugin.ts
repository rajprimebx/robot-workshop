import { existsSync, readdirSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'
import type { Plugin } from 'vite'

function listPublicFiles(dir: string, root = dir): string[] {
  if (!existsSync(dir)) return []
  const files: string[] = []
  for (const name of readdirSync(dir)) {
    const full = join(dir, name)
    if (statSync(full).isDirectory()) files.push(...listPublicFiles(full, root))
    else files.push(relative(root, full).replaceAll('\\', '/'))
  }
  return files.sort()
}

/** Emit a list of files that actually exist in public/, so the app never probes missing art or audio. */
export function availableAssetsPlugin(): Plugin {
  let publicDir = ''
  const payload = () => JSON.stringify({ files: listPublicFiles(publicDir) })

  return {
    name: 'available-assets',
    configResolved(config) {
      publicDir = config.publicDir
    },
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const url = req.url?.split('?')[0] ?? ''
        if (url.endsWith('/available-assets.json') || url === '/available-assets.json' || url === 'available-assets.json') {
          res.setHeader('Content-Type', 'application/json')
          res.end(payload())
          return
        }
        next()
      })
    },
    generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: 'available-assets.json',
        source: payload(),
      })
    },
  }
}
