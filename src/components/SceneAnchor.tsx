import { Suspense, lazy, useCallback, useState } from 'react'
import type { HeroSceneMode } from '@/sceneConfig'
import { cn } from '@/lib/utils'

const SceneCanvas = lazy(() => import('@/components/three/DataUniverse'))
type Variant = 'hero' | 'projects' | 'goals'

interface SceneAnchorProps {
  id: string
  variant: Variant
  className?: string
  heroMode?: HeroSceneMode
  paused?: boolean
}

/**
 * Reserved DOM region for a transparent Three.js scene canvas.
 * Shows a static poster until WebGL renders its first frame,
 * and keeps it on WebGL failure.
 */
export default function SceneAnchor({ id, variant, className, heroMode, paused }: SceneAnchorProps) {
  const [ready, setReady] = useState(false)
  const handleReady = useCallback(() => setReady(true), [])

  return (
    <div id={id} className={cn('pointer-events-none relative', className)} aria-hidden="true">
      <div
        className={cn('scene-poster absolute inset-0 overflow-hidden transition-opacity duration-500', ready ? 'opacity-0' : 'opacity-100')}
        data-variant={variant}
      >
        <div className="absolute inset-0 tech-grid-fade">
          <div className="absolute inset-[8%] rounded-full border border-dashed border-[#7C5CFC]/35" />
          <div className="absolute inset-[22%] rounded-full border border-[#00D4FF]/30" />
          <div className="absolute inset-[32%] rounded-full bg-gradient-to-br from-[#7C5CFC]/25 via-transparent to-[#00D4FF]/20 blur-[2px]" />
          <div className="absolute left-1/2 top-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2 rotate-45 rounded-2xl border border-[#00D4FF]/40 bg-[#101622]/80 shadow-[0_0_60px_rgba(124,92,252,0.35)]" />
        </div>
      </div>
      <Suspense fallback={null}>
        <SceneCanvas variant={variant} heroMode={heroMode} paused={paused} onReady={handleReady} />
      </Suspense>
    </div>
  )
}
