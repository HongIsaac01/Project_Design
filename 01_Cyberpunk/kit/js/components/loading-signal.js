/**
 * @file    js/components/loading-signal.js
 * @brief   Signal trace of the loading card / progress bar (.ld-line): calm while progress moves, spikes harder the longer it stalls.
 * @version 1.0
 * @author  hongisaac
 * @see     DESIGN.md
 */
/** @brief Signal trace reacts to real progress: while --p keeps moving the line runs with a faint hiss;
 *         the longer it stalls, the more often and harder it spikes (max after ~3s). Static under reduced motion. */
let lastMove = performance.now(), stall = 0
function signal() {
  const target = Math.min(1, Math.max(0, (performance.now() - lastMove - 600) / 2400))
  stall += (target - stall) * (target > stall ? 1 : 0.15) // rise at once, fade out over ~1s
  document.querySelectorAll('.ld-line').forEach(box => {
    const w = box.clientWidth || 1, pts = []
    for (let x = 0; x <= w; x += 3) {
      const r = Math.random()
      // base hiss (always on, ~1px) + stall spikes on top; the stall level also eases back down, so no sudden flat line
      const y = r < 0.18 * stall ? 8 + (Math.random() * 2 - 1) * 7 : r < 0.12 + 0.28 * stall ? 8 + (Math.random() * 2 - 1) * (1 + 1.5 * stall) : 8
      pts.push(x + ',' + y.toFixed(1))
    }
    const svg = box.querySelector('svg'); svg.setAttribute('viewBox', '0 0 ' + w + ' 16')
    svg.querySelector('polyline').setAttribute('points', pts.join(' '))
  })
  if (!still) setTimeout(signal, 60 + Math.random() * 160)
}
signal()
