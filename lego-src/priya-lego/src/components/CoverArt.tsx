import { useEffect, useState, type ReactNode } from 'react'
import { artPathForCover } from '../data/mediaManifest'
import type { Manual } from '../data/types'
import { hasPublicAsset } from '../lib/availableAssets'
import { BrickSvg } from './BrickSvg'

function useOptionalArt(src: string): boolean {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    let cancelled = false
    void hasPublicAsset(src).then((exists) => {
      if (!exists || cancelled) {
        if (!cancelled) setReady(false)
        return
      }
      const image = new Image()
      image.onload = () => {
        if (!cancelled) setReady(true)
      }
      image.onerror = () => {
        if (!cancelled) setReady(false)
      }
      image.src = src
    })
    return () => {
      cancelled = true
    }
  }, [src])

  return ready
}

export function CoverArt({ manual, className }: { manual: Manual; className?: string }) {
  const src = artPathForCover(manual.id)
  const ready = useOptionalArt(src)
  const last = manual.steps[manual.steps.length - 1]

  return (
    <div className={className}>
      {ready ? (
        <img src={src} alt="" className="cover-photo is-ready" />
      ) : (
        <div className="cover-fallback">
          <BrickSvg kit={manual.kit} placements={last.place} />
        </div>
      )}
    </div>
  )
}

export function SceneArt({ path, fallback }: { path: string; fallback: ReactNode }) {
  const ready = useOptionalArt(path)
  if (!ready) return <>{fallback}</>
  return <img src={path} alt="" className="scene-photo is-ready" />
}
