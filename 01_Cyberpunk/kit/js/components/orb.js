/**
 * @file    js/components/orb.js
 * @brief   VIEW: wireframe icosphere in the top-left HUD (.proc-list). Each section is a vertex; the current one glows.
 *          Not interactive. Usage: orb.mount(hostEl, [[id, label], ...]); orb.select(id, forced). Design: DESIGN.md › Page patterns › Wire orb.
 */
(() => {
const still = matchMedia('(prefers-reduced-motion: reduce)').matches
// icosahedron subdivided once: 42 vertices, 120 edges
const t = (1 + Math.sqrt(5)) / 2
let V = [[-1, t, 0], [1, t, 0], [-1, -t, 0], [1, -t, 0], [0, -1, t], [0, 1, t], [0, -1, -t], [0, 1, -t], [t, 0, -1], [t, 0, 1], [-t, 0, -1], [-t, 0, 1]]
let F = [[0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11], [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8], [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9], [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1]]
const norm = v => { const l = Math.hypot(...v); return v.map(c => c / l) }
V = V.map(norm)
const mid = new Map(), m = (a, b) => { const k = a < b ? a + ',' + b : b + ',' + a; if (!mid.has(k)) { V.push(norm(V[a].map((c, i) => c + V[b][i]))); mid.set(k, V.length - 1) } return mid.get(k) }
F = F.flatMap(([a, b, c]) => { const ab = m(a, b), bc = m(b, c), ca = m(c, a); return [[a, ab, ca], [b, bc, ab], [c, ca, bc], [ab, bc, ca]] })
const E = new Set(); F.forEach(([a, b, c]) => [[a, b], [b, c], [c, a]].forEach(([x, y]) => E.add(x < y ? x + ',' + y : y + ',' + x)))
const EDGES = [...E].map(k => k.split(',').map(Number))
const SPOT = [0, 5, 9, 3, 6, 10, 1]   // vertices that stand for the sections, spread over the sphere

let cv, g
const css = getComputedStyle(document.documentElement), col = n => css.getPropertyValue(n).trim()
let ids = [], cur = null, glow = 0, W = 0, H = 0, hop = null   // hop: { a, b (vertex idx), t0, forced } signal moving between points
const size = () => { const r = cv.getBoundingClientRect(), d = devicePixelRatio || 1; W = r.width; H = r.height; cv.width = W * d; cv.height = H * d; g.setTransform(d, 0, 0, d, 0, 0); draw(performance.now()) }

function draw(now) {
  if (!W || !g) return
  const a = still ? .6 : now * .00018, b = .42, R = Math.min(W * .4, H * .42)
  const sh = hop && hop.forced ? Math.max(0, 1 - (now - hop.t0) / 700) : 0   // forced (scroll) move: the sphere shudders, decaying
  const cx = W / 2 + (Math.random() - .5) * 6 * sh, cy = H / 2 + (Math.random() - .5) * 6 * sh
  const proj = ([x, y, z]) => { const x1 = x * Math.cos(a) + z * Math.sin(a), z1 = -x * Math.sin(a) + z * Math.cos(a), y1 = y * Math.cos(b) - z1 * Math.sin(b), z2 = y * Math.sin(b) + z1 * Math.cos(b); return [cx + x1 * R, cy + y1 * R, z2] }
  const P = V.map(([x, y, z]) => { const x1 = x * Math.cos(a) + z * Math.sin(a), z1 = -x * Math.sin(a) + z * Math.cos(a), y1 = y * Math.cos(b) - z1 * Math.sin(b), z2 = y * Math.sin(b) + z1 * Math.cos(b); return [cx + x1 * R, cy + y1 * R, z2] })
  g.clearRect(0, 0, W, H); g.lineWidth = 1
  EDGES.forEach(([i, j]) => { const z = (P[i][2] + P[j][2]) / 2; g.strokeStyle = col('--cyan'); g.globalAlpha = .1 + .35 * (z + 1) / 2; g.beginPath(); g.moveTo(P[i][0], P[i][1]); g.lineTo(P[j][0], P[j][1]); g.stroke() })
  if (hop) {   // signal glides along the great circle (lifted a little off the surface) from the old point to the new one
    const CH = still ? 0 : 380, e = Math.max(0, (now - hop.t0 - CH) / (still ? 1 : 650)), A = V[hop.a], B = V[hop.b]
    if (e > 0) hop.gone = true
    if (now - hop.t0 < CH) {   // charge: energy gathers at the source point before it leaves
      const k = Math.max(0, (now - hop.t0) / CH), [sx, sy] = proj(A), r = 4 + 12 * (1 - k), c = hop.forced ? 'rgb(190,120,255)' : col('--cyan')
      g.globalAlpha = .3 + .6 * k; g.strokeStyle = c; g.lineWidth = 1; g.beginPath(); g.arc(sx, sy, r, 0, Math.PI * 2); g.stroke()
      for (let i = 0; i < 5; i++) { const an = Math.random() * 6.28, d = r + 6 * (1 - k); g.fillStyle = '#fff'; g.fillRect(sx + Math.cos(an) * d, sy + Math.sin(an) * d, 1.2, 1.2) }
      const gr = g.createRadialGradient(sx, sy, 0, sx, sy, 10 * k + 2); gr.addColorStop(0, c); gr.addColorStop(1, 'transparent'); g.fillStyle = gr; g.globalAlpha = k; g.fillRect(sx - 14, sy - 14, 28, 28); g.globalAlpha = 1
    }
    const dot = Math.max(-1, Math.min(1, A[0] * B[0] + A[1] * B[1] + A[2] * B[2])), om = Math.acos(dot) || 1e-3
    const at = t => { const s1 = Math.sin((1 - t) * om) / Math.sin(om), s2 = Math.sin(t * om) / Math.sin(om), l = 1 + .18 * Math.sin(Math.PI * t); return proj(A.map((c, i) => (c * s1 + B[i] * s2) * l)) }
    const head = Math.min(1, e), tail = Math.min(1, Math.max(0, e - .35)), N = 24, pts = []   // tail keeps running after the head lands, so the signal drains into the point
    if (e > 0) {
    for (let i = 0; i <= N; i++) pts.push(at(tail + (head - tail) * i / N))
    const purple = hop.forced, jit = purple ? 3 : 0
    const line = (w, c, al) => { g.lineWidth = w; g.strokeStyle = c; g.globalAlpha = al; g.beginPath(); pts.forEach(([x, y], i) => { const jx = i && i < N ? (Math.random() - .5) * jit : 0, jy = i && i < N ? (Math.random() - .5) * jit : 0; i ? g.lineTo(x + jx, y + jy) : g.moveTo(x, y) }); g.stroke() }
    line(4, purple ? 'rgb(170,90,255)' : col('--cyan'), .25); line(1.6, purple ? 'rgb(200,140,255)' : col('--cyan'), .9); line(.7, '#fff', .9)
    if (purple && Math.random() < .5) { const [x, y] = pts[N]; g.strokeStyle = '#e6d4ff'; g.lineWidth = .8; g.globalAlpha = .8; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (Math.random() - .5) * 14, y + (Math.random() - .5) * 14); g.stroke() }   // stray arc at the head
    }
    g.globalAlpha = 1
    if (e >= 1) glow = hop.in ? glow : 0, hop.in = true, glow = Math.max(glow, Math.min(1, (e - 1) / .35))   // the point lights up as the signal pours in
    if (e >= 1.35) { hop = null; glow = 1 }
  }
  if (!hop) glow = Math.min(1, glow + .06)
  ids.forEach(([id, label], k) => {
    const [x, y, z] = P[SPOT[k % SPOT.length]], on = id === (hop && !hop.in ? (hop.gone ? null : hop.prev) : cur), f = (z + 1) / 2   // source goes dark as the signal leaves; target lights only once it arrives
    g.globalAlpha = .35 + .65 * f
    if (on) { const r = 14 * glow, gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, col('--green')); gr.addColorStop(1, 'transparent'); g.fillStyle = gr; g.globalAlpha = .9 * glow; g.fillRect(x - r, y - r, 2 * r, 2 * r) }
    g.globalAlpha = on ? 1 : .35 + .65 * f; g.fillStyle = on ? '#fff' : col('--magenta'); g.fillRect(x - (on ? 2.5 : 1.5), y - (on ? 2.5 : 1.5), on ? 5 : 3, on ? 5 : 3)
    if (on || f > .55) { g.font = `${on ? 10 : 8}px ${col('--pixel') || 'monospace'}`; g.fillStyle = on ? col('--green') : col('--text-mute'); g.globalAlpha = on ? 1 : .4 + .5 * (f - .55) * 2; g.fillText(label, x + 6, y - 4) }
  })
  g.globalAlpha = 1
}
const loop = now => { draw(now); requestAnimationFrame(loop) }

window.orb = {
  /** @brief Draw into host; list = [[id, label], ...] in section order (top first). */
  mount: (host, list) => { ids = list; cv = document.createElement('canvas'); cv.className = 'orb'; cv.setAttribute('aria-hidden', 'true'); host.append(cv); g = cv.getContext('2d')
    new ResizeObserver(size).observe(cv); if (!still) requestAnimationFrame(loop) },
  /** @brief Make id current; forced = scroll / swipe move (purple crackling signal, sphere shakes). */
  select: (id, forced = false) => {
    if (id === cur) return
    const k = ids.findIndex(x => x[0] === id), j = ids.findIndex(x => x[0] === cur)
    if (j >= 0 && k >= 0 && !still) hop = { a: SPOT[j % SPOT.length], b: SPOT[k % SPOT.length], t0: performance.now(), forced, prev: cur }
    cur = id; glow = 1; if (still) draw(performance.now())
  }
}
})()
