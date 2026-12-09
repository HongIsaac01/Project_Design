/**
 * @file    js/components/slider.js
 * @brief   Slider (.slider): plasma arcs around the canvas fill.
 * @version 1.0
 * @author  hongisaac
 * @see     DESIGN.md
 */
/**
 * @brief  Slider: plasma — short jagged 1px pixel arcs spring out of the fill, swing around it in 3D while sliding
 *         toward the thumb, then sink back in. Always crackling; hover / drag spawns more, longer, taller arcs.
 */
/** @brief Mount one .slider (exported as window.slider for sliders added after load). */
const slider = box => {
  if (box.querySelector('canvas')) return
  const inp = box.querySelector('input'), cv = document.createElement('canvas'), g = cv.getContext('2d'); box.append(cv)
  let hot = false
  /** @brief Mirror the value into --v. */
  const sync = () => box.style.setProperty('--v', inp.value); sync(); inp.addEventListener('input', sync)
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches
  // plasma arcs: short jagged pixel bolts spring out of the bar, swing around it in 3D (front bright, back dim) while
  // sliding a little toward the thumb, then sink back in. Re-jittered every frame so they crackle.
  const arcs = []
  /** @brief Draw a 1px pixel line. */
  const line = (x0, y0, x1, y1) => {                         // 1px pixel line (Bresenham)
    x0 |= 0; y0 |= 0; x1 |= 0; y1 |= 0
    const dx = Math.abs(x1 - x0), dy = -Math.abs(y1 - y0), sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1; let e = dx + dy
    for (;;) { g.fillRect(x0, y0, 1, 1); if (x0 === x1 && y0 === y1) break; const e2 = 2 * e; if (e2 >= dy) { e += dy; x0 += sx } if (e2 <= dx) { e += dx; y0 += sy } }
  }
  let last = performance.now(), hp = 0
  /** @brief Animation frame: fill, thumb and plasma arcs. */
  const tick = now => {
    const dt = Math.min(50, now - last); last = now
    const W = box.clientWidth; cv.width = W + 14; const H = cv.height = 28, cy = 14   // canvas reaches 14px past the cell for the thumb at 100%
    const x1 = 2 + (W - 4) * inp.value / 100   // energy ends at the thumb's left edge; at 100% it fills the cell and the thumb sits past the end
    g.clearRect(0, 0, W, H)
    // energy cell: a dark housing with solid walls and ribs every 16px; the lit part of the cell glows from the energy inside
    const tl = 0, tr = W - 1, top = cy - 9, bot = cy + 8, f0 = tl + 2
    g.fillStyle = 'rgba(0, 0, 0, .45)'; g.fillRect(tl + 1, top + 1, tr - tl - 1, bot - top - 1)                       // housing interior
    g.fillStyle = 'rgba(40, 210, 230, .10)'; g.fillRect(f0, top + 1, Math.max(0, x1 - f0), bot - top - 1)            // energy light on the inside
    g.fillStyle = 'rgba(190, 225, 240, .45)'
    g.fillRect(tl + 2, top, tr - tl - 3, 1); g.fillRect(tl + 2, bot, tr - tl - 3, 1); g.fillRect(tl, top + 2, 1, bot - top - 3); g.fillRect(tr, top + 2, 1, bot - top - 3)
    g.fillRect(tl + 1, top + 1, 1, 1); g.fillRect(tl + 1, bot - 1, 1, 1); g.fillRect(tr - 1, top + 1, 1, 1); g.fillRect(tr - 1, bot - 1, 1, 1)
    for (let x = 16; x < tr - 4; x += 16) { g.fillStyle = x < x1 ? 'rgba(120, 240, 255, .55)' : 'rgba(190, 225, 240, .18)'; g.fillRect(x, top + 1, 1, 2); g.fillRect(x, bot - 2, 1, 2) }  // ribs
    for (let x = f0 + 6 + ((now / 40) % 24 | 0); x < x1 - 4; x += 24) { g.fillStyle = 'rgba(255, 255, 255, .22)'; g.fillRect(x, bot - 1, 4, 1) }        // glints sliding along the lower wall
    // energy fill: a 4px plasma band that writhes (two travelling waves) with pulses of brightness running toward the thumb
    for (let x = f0; x < x1; x++) {
      const yc = Math.round(cy + Math.sin(x * .16 - now * .011) * .9 + Math.sin(x * .061 + now * .0047) * .8)
      const pulse = .5 + .5 * Math.sin(x * .09 - now * .014)
      g.fillStyle = `rgba(40, 210, 230, ${.3 + .35 * pulse})`; g.fillRect(x, yc - 2, 1, 1); g.fillRect(x, yc + 1, 1, 1)   // halo
      g.fillStyle = pulse > .8 ? '#ffffff' : '#bff7ff'; g.fillRect(x, yc - 1, 1, 2)                                         // core
    }
    // thumb: a cut-corner magenta emitter with a glowing slit and two prongs pointing right, closed by a green bar
    hp = 1   // prongs always out (the thumb reads better at full size)
    const tx = Math.round(x1), ty = cy - 7, M = '#e63ec4'   // thumb starts where the energy ends (energy never passes it)
    g.fillStyle = M
    // frame cut on both left corners (TL/BL) so it is symmetric top-to-bottom: the right side, where the prongs attach, is full height
    g.fillRect(tx, ty + 2, 1, 10); g.fillRect(tx + 5, ty, 1, 14); g.fillRect(tx + 2, ty, 4, 1); g.fillRect(tx + 2, ty + 13, 4, 1)
    g.fillRect(tx + 1, ty + 1, 1, 1); g.fillRect(tx + 1, ty + 12, 1, 1)                                                          // diagonal cut pixels
    g.fillStyle = '#101522'; g.fillRect(tx + 1, ty + 2, 4, 10)
    g.fillStyle = Math.random() < .15 ? '#bff7ff' : '#ffffff'; g.fillRect(tx + 2, ty + 3, 2, 8)                                 // slit (flickers)
    const pr = Math.round(hp * 5)
    if (pr) { g.fillStyle = M; g.fillRect(tx + 6, ty + 2, pr, 1); g.fillRect(tx + 6, ty + 11, pr, 1)              // prongs
      // the yellow tips are joined by a solid green vertical bar, so the thumb reads as one piece
      const bx = tx + 6 + pr
      g.fillStyle = '#ffd400'; g.fillRect(bx, ty + 2, 2, 2); g.fillRect(bx, ty + 10, 2, 2)   // yellow hooked tips (kept)
      g.fillStyle = '#2ee67a'; g.fillRect(bx, ty + 4, 2, 6) }                               // green bar continues straight down from one hook to the other
    const rate = hot ? .02 : .005                              // new arcs per ms
    if (x1 > 8 && Math.random() < rate * dt) arcs.push({ x: Math.random() * (x1 - 6), len: 5 + Math.random() * (hot ? 16 : 9),
      life: 160 + Math.random() * 260, t: 0, a0: Math.random() * Math.PI * 2, spin: (Math.random() < .5 ? -1 : 1) * (2 + Math.random() * 2),
      amp: (hot ? 6 : 4) + Math.random() * 3, run: 4 + Math.random() * 14 })
    for (let i = arcs.length - 1; i >= 0; i--) {
      const c = arcs[i]; c.t += dt; const p = c.t / c.life
      if (p >= 1) { arcs.splice(i, 1); continue }
      const ang = c.a0 + p * c.spin, out = Math.sin(Math.PI * p) * c.amp, yo = Math.sin(ang) * out, front = Math.cos(ang) > 0
      const sx = Math.min(c.x + p * c.run, x1 - c.len), k = Math.max(3, c.len / 3 | 0)
      g.fillStyle = front ? '#ecfeff' : 'rgba(90, 225, 240, .55)'
      let px = sx, py = cy
      for (let j = 1; j <= k; j++) {
        const s = j / k, nx = sx + s * c.len, ny = cy + Math.sin(Math.PI * s) * yo + (j < k ? (Math.random() * 3 | 0) - 1 : 0)
        const cl = Math.max(cy - 7, Math.min(cy + 6, ny)); line(px, py, nx, cl); px = nx; py = cl   // arcs stay inside the cell
      }
      if (Math.random() < .3) g.fillRect(sx + Math.random() * c.len, Math.max(cy - 7, Math.min(cy + 6, cy + yo + (Math.random() < .5 ? -2 : 2))), 1, 1)   // stray spark
    }
    if (!still) requestAnimationFrame(tick)
  }
  box.addEventListener('pointerenter', () => hot = true)
  box.addEventListener('pointerleave', () => { if (!inp.matches(':active')) hot = false })
  inp.addEventListener('pointerup', () => { if (!box.matches(':hover')) hot = false })
  if (still) inp.addEventListener('input', () => requestAnimationFrame(tick))   // no loop: redraw on change
  requestAnimationFrame(tick)
}
window.slider = slider
document.querySelectorAll('.slider').forEach(slider)
