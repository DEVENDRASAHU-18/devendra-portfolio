let activeFrame: number | null = null
let restoreBehavior: (() => void) | null = null

function cancelActiveScroll() {
  if (activeFrame !== null) {
    cancelAnimationFrame(activeFrame)
    activeFrame = null
  }
  if (restoreBehavior) {
    restoreBehavior()
    restoreBehavior = null
  }
}

export function scrollToHash(hash: string) {
  const id = hash.replace(/^#/, '')
  const el = document.getElementById(id)
  if (!el) return
  cancelActiveScroll()

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const offset = id === 'home' ? 0 : 84
  const rawTop = id === 'home' ? 0 : el.getBoundingClientRect().top + window.scrollY - offset
  const maxTop = Math.max(0, document.documentElement.scrollHeight - window.innerHeight)
  const targetTop = Math.min(Math.max(0, rawTop), maxTop)
  const startTop = window.scrollY
  const distance = targetTop - startTop

  const previousBehavior = document.documentElement.style.scrollBehavior
  document.documentElement.style.scrollBehavior = 'auto'
  let cleaned = false
  const cleanup = () => {
    if (cleaned) return
    cleaned = true
    document.documentElement.style.scrollBehavior = previousBehavior
    window.removeEventListener('wheel', onUserInterrupt)
    window.removeEventListener('touchstart', onUserInterrupt)
    window.removeEventListener('keydown', onKeyInterrupt)
    if (activeFrame !== null) {
      cancelAnimationFrame(activeFrame)
      activeFrame = null
    }
  }
  restoreBehavior = cleanup
  const onUserInterrupt = () => cancelActiveScroll()
  const onKeyInterrupt = (e: KeyboardEvent) => {
    if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '].includes(e.key)) cancelActiveScroll()
  }

  if (reduced || Math.abs(distance) < 4) {
    window.scrollTo({ top: targetTop, behavior: 'instant' as ScrollBehavior })
    cleanup()
  } else {
    window.addEventListener('wheel', onUserInterrupt, { passive: true })
    window.addEventListener('touchstart', onUserInterrupt, { passive: true })
    window.addEventListener('keydown', onKeyInterrupt)
    const duration = Math.min(780, Math.max(420, Math.abs(distance) * 0.09))
    const startTime = performance.now()
    const step = (now: number) => {
      const p = Math.min(1, (now - startTime) / duration)
      const eased = 1 - Math.pow(1 - p, 3)
      window.scrollTo({ top: startTop + distance * eased, behavior: 'instant' as ScrollBehavior })
      if (p < 1) activeFrame = requestAnimationFrame(step)
      else cleanup()
    }
    activeFrame = requestAnimationFrame(step)
  }

  if (window.location.hash !== hash) window.history.replaceState(null, '', hash)
}
