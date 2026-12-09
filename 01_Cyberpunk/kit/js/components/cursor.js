/**
 * @file    js/components/cursor.js
 * @brief   Mouse afterimage: like the scrollbar's, outline arrow ghosts left at a speed-following rate (80ms slow → 35ms fast). Fine pointers only; off under reduced motion.
 * @note    Needs css/components/cursor.css. Moved from the portfolio (view/app.js).
 * @version 1.0
 * @author  hongisaac
 * @see     DESIGN.md
 */
if (!matchMedia('(prefers-reduced-motion: reduce)').matches && matchMedia('(pointer: fine)').matches) {
  let lt = 0, lx = 0, ly = 0
  addEventListener('pointermove', e => {
    const now = performance.now(), v = Math.hypot(e.clientX - lx, e.clientY - ly) / Math.max(1, now - lt)
    if (now - lt < 80 - 45 * Math.min(1, v / 2)) return
    lt = now; lx = e.clientX; ly = e.clientY
    const g = document.createElement('i'); g.className = 'cur-ghost'; g.style.cssText = `position:fixed;pointer-events:none;width:12px;height:19px;left:${lx}px;top:${ly}px`   // inline: stays tiny even if cursor.css is missing/cached
    g.innerHTML = '<svg viewBox="0 0 12 19" width="12" height="19" fill="none" stroke="currentColor" shape-rendering="crispEdges"><path d="M.5 .5v15l4-4 3 6.5 2-1-3-6.5h5.5z"/></svg>'   // outline of the arrow pointer, tip on the hotspot
    document.body.append(g); g.addEventListener('animationend', () => g.remove()); setTimeout(() => g.remove(), 1000)   // also removed if the animation never runs
  }, { passive: true })
}
