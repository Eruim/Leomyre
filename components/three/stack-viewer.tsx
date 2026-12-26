'use client'

import dynamic from 'next/dynamic'
import { Component, useEffect, useRef, useState, type ReactNode } from 'react'
import { Rotate3d } from 'lucide-react'

const StackScene = dynamic(() => import('./stack-scene').then((module) => module.StackScene), {
  ssr: false,
  loading: () => <StaticStack />,
})

class SceneErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    return this.state.failed ? <StaticStack /> : this.props.children
  }
}

/* Version illustrée, sans WebGL : chargement, navigateur sans 3D ou contexte perdu. */
function StaticStack() {
  return (
    <div aria-hidden="true" className="flex h-full w-full items-center justify-center px-6">
      <div className="flex -rotate-2 flex-col items-center gap-3">
        <span className="relative h-8 w-24 rounded-xl bg-primary shadow-[0_10px_18px_-10px_rgba(16,17,20,0.5)]">
          <span className="absolute left-2.5 top-1/2 h-1.5 w-8 -translate-y-1/2 rounded-full bg-primary-foreground/90" />
          <span className="absolute right-2.5 top-1/2 size-1.5 -translate-y-1/2 rounded-full bg-primary-foreground/90" />
        </span>
        <span className="h-7 w-38 rounded-xl bg-[#272b36] shadow-[0_12px_20px_-12px_rgba(16,17,20,0.55)]" />
        <span className="h-7 w-48 rounded-xl bg-[#e2ded4] shadow-[0_12px_20px_-12px_rgba(16,17,20,0.35)]" />
        <span className="h-9 w-60 rounded-2xl bg-foreground shadow-[0_16px_26px_-14px_rgba(16,17,20,0.6)]" />
      </div>
    </div>
  )
}

function supportsWebGL() {
  try {
    const canvas = document.createElement('canvas')
    const context = canvas.getContext('webgl2') ?? canvas.getContext('webgl')
    if (!context) return false
    const loseContext = (context as WebGLRenderingContext).getExtension('WEBGL_lose_context')
    loseContext?.loseContext()
    return true
  } catch {
    return false
  }
}

type StackViewerLabels = {
  aria: string
  dragHint: string
  fallback: string
}

export function StackViewer({ labels }: { labels: StackViewerLabels }) {
  const ref = useRef<HTMLDivElement>(null)
  const [webgl, setWebgl] = useState<'checking' | 'ok' | 'none'>('checking')
  const [active, setActive] = useState(true)
  const [reduced, setReduced] = useState(false)
  const [draggable, setDraggable] = useState(true)

  useEffect(() => {
    setWebgl(supportsWebGL() ? 'ok' : 'none')

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const touchQuery = window.matchMedia('(pointer: coarse)')

    const sync = () => {
      setReduced(motionQuery.matches)
      setDraggable(!touchQuery.matches)
    }
    sync()

    motionQuery.addEventListener('change', sync)
    touchQuery.addEventListener('change', sync)
    return () => {
      motionQuery.removeEventListener('change', sync)
      touchQuery.removeEventListener('change', sync)
    }
  }, [])

  useEffect(() => {
    const node = ref.current
    if (!node || typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting), {
      threshold: 0.05,
    })
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      role="img"
      aria-label={labels.aria}
      className="relative h-[300px] w-full touch-pan-y select-none sm:h-[400px] lg:h-[470px]"
    >
      {webgl === 'ok' ? (
        <SceneErrorBoundary>
          <StackScene
            active={active}
            reduced={reduced}
            draggable={draggable}
            fallbackText={labels.fallback}
          />
        </SceneErrorBoundary>
      ) : (
        <StaticStack />
      )}

      {webgl === 'ok' && draggable ? (
        <p className="pointer-events-none absolute right-6 top-10 hidden items-center gap-2 text-[10px] font-medium uppercase tracking-[0.16em] text-muted-foreground sm:flex">
          <Rotate3d className="size-3.5" aria-hidden="true" />
          {labels.dragHint}
        </p>
      ) : null}
    </div>
  )
}
