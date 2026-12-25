export function animateSketch(sketch: SVGSVGElement) {
  const controller = new AbortController()
  const camera = sketch.querySelector<SVGElement>('#camera')!
  const preview = sketch.querySelector<SVGElement>('#preview')!
  const rays = sketch.querySelector<SVGElement>('#rays')!
  const canMove = matchMedia(
    '(hover: hover) and (prefers-reduced-motion: no-preference)',
  )

  function positionCamera(t: number) {
    const x = 42 * t
    const y = 17 * t - 6 * t * t
    camera.setAttribute(
      'transform',
      `translate(${x} ${y}) rotate(${t * 4} 146 200)`,
    )
    preview.setAttribute('transform', `translate(${-t * 6} 0)`)
    const lens = `${146 + x} ${200 + y}`
    rays.setAttribute(
      'd',
      `M309 136 ${lens} 381 256M${lens} 309 220M${lens} 381 100`,
    )
  }

  // Ease both the entry and the return to center. Stop drawing once settled.
  let current = 0
  let target = 0
  let frame: number | null = null
  function step() {
    current += (target - current) * 0.28
    if (Math.abs(target - current) < 0.002) current = target
    positionCamera(current)
    frame = current === target ? null : requestAnimationFrame(step)
  }
  function moveToPoint(value: number) {
    target = value
    if (!frame) frame = requestAnimationFrame(step)
  }

  const { signal } = controller
  sketch.addEventListener(
    'pointermove',
    (event) => {
      if (!canMove.matches || event.pointerType === 'touch') return
      const bounds = sketch.getBoundingClientRect()
      moveToPoint((2 * (event.clientX - bounds.left)) / bounds.width - 1)
    },
    { signal },
  )
  sketch.addEventListener('pointerleave', () => moveToPoint(0), { signal })
  canMove.addEventListener(
    'change',
    () => {
      if (frame) cancelAnimationFrame(frame)
      frame = null
      current = target = 0
      positionCamera(0)
    },
    { signal },
  )
  return () => {
    controller.abort()
    if (frame) cancelAnimationFrame(frame)
  }
}
