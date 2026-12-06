/**
 * @file    js/components/panel-fold.js
 * @brief   Collapsible panel (.panel-fold): each side bracket rides its edge.
 * @version 1.0
 * @author  hongisaac
 * @see     DESIGN.md
 */
/**
 * @brief  Panel-fold ride. Each side's bracket rides its own edge on open/close.
 * @param  panel  .panel-fold whose first child is <details>. data-ride-right / data-ride-left = "up" | "down" | "none"
 *                (default right "up", left "none"). "up": bracket sits at the bottom when closed and rides to the top on open;
 *                "down": the reverse; "none": stays at the bottom.
 * @note   The stroke follows the frame (bottom edge → side edge → top edge), so the corner straightens and bends again.
 *         Tip breaks reshuffle every frame (hiss). Cross-fade 80ms with the real bracket when closing. 480ms ease-out.
 */
function panelFold(panel) {
  const det = panel.querySelector(':scope > details'), sum = det.querySelector(':scope > summary'), NS = 'http://www.w3.org/2000/svg'
  const D = 480, FADE = 80, ease = x => 1 - Math.pow(1 - x, 3), calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches
  /** @brief Ride direction of one side bracket (up / down / none). */
  const dirOf = side => panel.dataset['ride' + side] || (side === 'Right' ? 'up' : 'none')
  const R = dirOf('Right'), Lf = dirOf('Left')
  /** @brief Whether a bracket sits on top for this direction and open state. */
  const topWhen = (dir, open) => dir === 'up' ? open : dir === 'down' ? !open : false
  /** @brief Place both brackets for the open / closed state. */
  const place = open => { panel.classList.toggle('r-top', topWhen(R, open)); panel.classList.toggle('l-top', topWhen(Lf, open)) }
  /** @brief Sides that ride (direction not none). */
  const movers = () => [['Right', R], ['Left', Lf]].filter(([, d]) => d !== 'none')
  /** @brief Panel content below the summary. */
  const body = () => [...det.children].filter(el => el !== sum)
  let raf = 0, busy = false
  /** @brief Random scratch pattern for the bracket tips. */
  const tipNoise = () => { const t = []; for (let i = 0; i < 5; i++) t.push(1 + (Math.random() * 3 | 0), 1 + (Math.random() * 2 | 0)); return t }
  place(det.open)
  function ride(opening, onDone) {
    cancelAnimationFrame(raf); panel.querySelector('.ride')?.remove()
    const ms = movers(); if (!ms.length) { onDone?.(); return }
    const svg = document.createElementNS(NS, 'svg'); svg.setAttribute('class', 'ride'); svg.setAttribute('aria-hidden', 'true')
    const lines = ms.map(([side, dir]) => { const pl = document.createElementNS(NS, 'polyline'); svg.append(pl); return { side, rising: (dir === 'up') === opening, pl } })
    const fadeIn = !opening; svg.style.opacity = fadeIn ? 0 : 1; svg.style.transition = `opacity ${FADE}ms`
    panel.append(svg); ms.forEach(([side]) => panel.classList.add(side === 'Right' ? 'ride-r' : 'ride-l')); requestAnimationFrame(() => svg.style.opacity = 1)
    const t0 = performance.now()
    const frame = now => {
      const k = ease(Math.min(1, Math.max(0, now - t0 - (fadeIn ? FADE : 0)) / D)), W = panel.clientWidth, H = panel.clientHeight
      const yb = H - 2.5, yt = 2.5, Rn = yb - yt, h = W / 3, v = H / 3, L = h + v, from = -h, to = Rn - v
      svg.setAttribute('viewBox', `0 0 ${W} ${H}`)
      for (const { side, rising, pl } of lines) {
        const x = side === 'Right' ? W - 2.5 : 2.5, s = side === 'Right' ? 1 : -1   // s mirrors the bottom/top arms
        const u0 = rising ? from + k * (to - from) : to + k * (from - to)
        const at = u => u < 0 ? [x + s * u, yb] : u <= Rn ? [x, yb - u] : [x - s * (u - Rn), yt]
        const pts = [at(u0)]; if (u0 < 0 && u0 + L > 0) pts.push([x, yb]); if (u0 < Rn && u0 + L > Rn) pts.push([x, yt]); pts.push(at(u0 + L))
        pl.setAttribute('points', pts.map(p => p.join(',')).join(' '))
        const a = tipNoise(), b = tipNoise().reverse(), tip = [...a, ...b].reduce((q, n) => q + n, 0) / 2
        let mid = Math.max(0, L - 2 * tip), mp = [mid]
        if (Math.random() < .5 && mid > 12) { const cut = 4 + Math.random() * (mid - 8), g = 1 + (Math.random() * 2 | 0); mp = [cut, g, mid - cut - g] }
        pl.setAttribute('stroke-dasharray', [...a, ...mp, ...b].join(' '))
      }
      if (k < 1) { raf = requestAnimationFrame(frame); return }
      place(opening); panel.classList.remove('ride-r', 'ride-l'); svg.style.opacity = 0; setTimeout(() => svg.remove(), FADE); onDone?.()
    }
    raf = requestAnimationFrame(frame)
  }
  det.addEventListener('toggle', () => {
    body().forEach(el => el.getAnimations().forEach(a => a.cancel()))
    if (!det.open) { place(false); return }
    if (busy || calm()) { place(true); return }
    ride(true); body().forEach(el => el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: D * .6, delay: D * .3, easing: 'ease-out', fill: 'backwards' }))
  })
  sum.addEventListener('click', e => {
    if (!det.open) { if (!calm() && !busy) movers().forEach(([side]) => panel.classList.add(side === 'Right' ? 'ride-r' : 'ride-l')); return }
    if (calm()) return
    e.preventDefault(); if (busy) return; busy = true; panel.classList.add('folding')
    const full = panel.offsetHeight, closed = full - (det.offsetHeight - sum.offsetHeight)
    const fold = panel.animate([{ height: full + 'px' }, { height: closed + 'px' }], { duration: D, delay: FADE, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'forwards' })
    body().forEach(el => el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: D * .45, delay: FADE, easing: 'ease-in', fill: 'forwards' }))
    ride(false, () => { det.open = false; fold.cancel(); panel.classList.remove('folding'); busy = false })
  })
}
document.querySelectorAll('.panel-fold').forEach(panelFold)
