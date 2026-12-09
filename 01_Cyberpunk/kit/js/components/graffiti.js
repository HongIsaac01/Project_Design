/**
 * @file    js/components/graffiti.js
 * @brief   Graffiti check / radio (.check.graffiti): sprayed mark + random drips.
 * @version 1.0
 * @author  hongisaac
 * @see     DESIGN.md
 */
/**
 * @brief  Graffiti spray: on check, paint pixels land one by one on a 16×16 canvas — rough slanted strokes plus a little
 *         speckle, each pixel at its own random time (dense burst first, stragglers later, ~180ms). Uncheck clears at once.
 * @param  label  .check.graffiti (checkbox or radio; radio paint stays inside the pixel dot). .spray-rl sprays from the top-right.
 */
function sprayMark(label) {
  const mark = label.querySelector('.mark'), input = label.querySelector('input'), cv = document.createElement('canvas')
  cv.className = 'spray'; cv.width = 16; cv.height = 32; cv.style.height = '32px'; mark.append(cv)   // lower half: room for runs
  const g = cv.getContext('2d'), radio = label.classList.contains('radio'); let raf = 0
  /** @brief True when the pixel lies inside the mark (radio = circle). */
  const inside = (x, y) => !radio || Math.hypot(x + .5 - 8, y + .5 - 8) <= 5.6   // radio: keep paint inside the dot
  /** @brief Random spray pixel set for one mark. */
  const shape = () => {
    const px = new Map(), put = (x, y) => { if (x >= 0 && x < 16 && y >= 0 && y < 16 && inside(x, y)) px.set(x + ',' + y, [x, y]) }
    const n = 4 + (Math.random() * 3 | 0)
    for (let i = 0; i < n; i++) {                                   // slanted strokes, uneven width / length / start
      const x0 = 1 + i * (13 / n) + Math.random() * 2, w = 1 + (Math.random() * 3 | 0)
      const y0 = Math.random() * 4 | 0, y1 = 10 + (Math.random() * 6 | 0), lean = .25 + Math.random() * .2
      for (let y = y0; y <= y1; y++) for (let k = 0; k < w; k++) if (Math.random() > .12) put(Math.round(x0 + k + (y1 - y) * lean - 2), y)
    }
    for (let i = 0; i < (radio ? 30 : 14); i++) put(Math.random() * 16 | 0, Math.random() * 16 | 0)   // speckle
    return [...px.values()]
  }
  label.clear = () => { cancelAnimationFrame(raf); g.clearRect(0, 0, 16, 32) }
  input.addEventListener('change', () => {
    cancelAnimationFrame(raf); g.clearRect(0, 0, 16, 32)
    if (radio && input.name) document.querySelectorAll(`input[name="${input.name}"]`).forEach(o => o !== input && o.closest('.check').clear?.())  // radios: the old pick never fires change
    if (!input.checked) return
    const rl = label.classList.contains('spray-rl'), col = getComputedStyle(label).getPropertyValue('--edge') || '#5ee6c0'
    const dots = shape().map(([x, y]) => {
      const d = Math.hypot(rl ? 15 - x : x, y) / 21                // distance from the spray corner, 0–1
      return { x, y, t: Math.pow(Math.random(), 1.6) * 260 + d * 120 }  // spread over ~380ms so the runs (CSS, 40ms in) drip while it sprays
    }).sort((a, b) => a.t - b.t)
    // runs: 2–4 random sprayed pixels (anywhere in the mark) start dripping right after they land, at their own speed
    const runs = [...dots].sort(() => Math.random() - .5).slice(0, 2 + (Math.random() * 3 | 0))
      .map(d => ({ x: d.x, y: d.y, t: d.t + 20, len: 3 + (Math.random() * 12 | 0), ms: 30 + Math.random() * 50, w: Math.random() < .35 ? 2 : 1, n: 0 }))
    const t0 = performance.now(); let i = 0
    g.fillStyle = col.trim()
    const step = now => {
      const e = now - t0
      while (i < dots.length && dots[i].t <= e) { g.fillRect(dots[i].x, dots[i].y, 1, 1); i++ }
      let live = i < dots.length
      for (const r of runs) {
        const want = Math.min(r.len, Math.max(0, (e - r.t) / r.ms | 0))
        for (; r.n < want; r.n++) g.fillRect(r.x, r.y + 1 + r.n, r.w, 1)
        if (r.n >= r.len && !r.end) { r.end = 1; g.fillRect(r.x, r.y + r.len, r.w + 1, 2) }   // drop at the end
        if (r.n < r.len) live = true
      }
      if (live) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
  })
}
document.querySelectorAll('.check.graffiti').forEach(l => { sprayMark(l); const i = l.querySelector('input'); if (i.checked) i.dispatchEvent(new Event('change')) })

/** @brief Drip randomizer: each check gets new run positions, lengths and speed. */
const rnd = (a, b) => a + Math.random() * (b - a) | 0
function graffiti(mark) {
  const xs = [rnd(0, 3), rnd(4, 6), rnd(7, 9)]
  xs.forEach((x, i) => { mark.style.setProperty('--x' + (i + 1), x + 'px'); mark.style.setProperty('--h' + (i + 1), rnd(2, 15) + 'px') })
  mark.style.setProperty('--run', rnd(900, 1800) + 'ms')
}
document.querySelectorAll('.check.graffiti').forEach(l => { const m = l.querySelector('.mark'), i = l.querySelector('input'); graffiti(m); i.addEventListener('change', () => i.checked && graffiti(m)) })
