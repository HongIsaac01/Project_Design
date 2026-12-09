/**
 * @file    js/core/motion.js
 * @brief   Shared motion core: reduced-motion flags, exit registry (exits / lockFor / busy / cancelExit), purple border lightning (zapBorder), glass break (glitchOut) and the standard exit (zapOut).
 * @version 1.0
 * @author  hongisaac
 * @see     DESIGN.md
 */
const still = matchMedia('(prefers-reduced-motion: reduce)').matches
/**
 * @brief  Shared exit for anything that disappears: purple lightning crackles round the element's frame (2 bolts chasing),
 *         then it drops out like a glitch (flicker, 2px colour split, collapses to a slice). Resolves when it is gone;
 *         the caller then hides it. Reduced motion: resolves at once.
 */
const STILL = matchMedia('(prefers-reduced-motion: reduce)').matches
/** @brief Crack layout shared by the cracks (during the lightning) and the shards (the break): a crack point and rim points. */
const crackPlan = (W, H) => {
  const cx = W * (.3 + Math.random() * .4), cy = H * (.3 + Math.random() * .4), rim = [], N = 9
  for (let i = 0; i < N; i++) { const s = (i + Math.random() * .6) / N * 2 * (W + H)
    rim.push(s < W ? [s, 0] : s < W + H ? [W, s - W] : s < 2 * W + H ? [W - (s - W - H), H] : [0, H - (s - 2 * W - H)]) }
  return { cx, cy, rim }
}
/** @brief One exit per element at a time. Reopening calls cancelExit(el): overlays and shards are removed at once and the element is shown again,
 *         so rapid clicks never leave an orphan effect or a half-hidden box. zapOut resolves true only if the exit ran to the end. */
const exits = new Map()
/** @brief Busy while opening or leaving: clicks / hovers are ignored then, so a close always starts from the fully open box. */
const lockFor = (el, ms) => { el.__until = performance.now() + ms }
const busy = el => exits.has(el) || performance.now() < (el.__until || 0)
const cancelExit = el => { const x = exits.get(el); if (!x) return; x.dead = true; x.nodes.forEach(n => n.remove()); el.style.visibility = ''; el.getAnimations().forEach(a => a.cancel()); exits.delete(el) }
/** @brief Register a node to remove when the exit of el ends or is cancelled. */
const track = (el, n) => { const x = exits.get(el); if (x) x.nodes.add(n) }
/** @brief False once the exit of el was cancelled. */
const alive = el => !exits.get(el)?.dead
/** @brief Purple pixel lightning round el. RUN = one loop (ms); plan = crack layout; hold = false (one run) or ctl {back, onLoop, onGone} for press-and-hold (rewinds when back);
 *         bold = true draws every pixel 3px wide with a stronger glow, for large panels where the 1px bolt gets lost on the frame. */
const zapBorder = (el, RUN = 320, plan, hold = false, bold = false) => new Promise(done => {   // hold: false | { back, onLoop(), onGone() } — progress can run back to the corner
  if (STILL) return done()
  const r = el.getBoundingClientRect(); let W = Math.round(r.width), H = Math.round(r.height), per = 2 * (W + H)
  if (!W || !H) return done()
  const c = document.createElement('canvas'); c.width = W + 8; c.height = H + 8; const fixed = getComputedStyle(el).position === 'fixed', host = fixed ? document.body : el.offsetParent || document.body   // scrolls with the element (fixed: stays with it)
  c.style.cssText = `position:${fixed ? 'fixed' : 'absolute'};left:${(fixed ? r.left : el.offsetLeft) - 4}px;top:${(fixed ? r.top : el.offsetTop) - 4}px;z-index:1000;pointer-events:none;image-rendering:pixelated;filter:drop-shadow(0 0 ${bold ? 5 : 3}px rgb(170,90,255))`
  host.append(c); track(el, c)
  const g = c.getContext('2d')
  // bold: thickness drawn on the canvas (each pixel 3×3), not with stacked drop-shadows: a filter stack on a panel-sized canvas re-blurs every frame and stutters
  if (bold) { const fr = g.fillRect.bind(g); g.fillRect = (x, y, w, h) => fr(x - 1, y - 1, w + 2, h + 2) }
  const at = s => { s = ((s % per) + per) % per
    const X = v => Math.min(W - 2, Math.max(1, v)), Y = v => Math.min(H - 2, Math.max(1, v))   // clamp to the 1px-inset rectangle: clean square corners
    return s < W ? [X(s), 1, 0, -1] : s < W + H ? [W - 2, Y(s - W), 1, 0] : s < 2 * W + H ? [X(W - (s - W - H)), H - 2, 0, 1] : [1, Y(H - (s - 2 * W - H)), -1, 0] }
  let len = Math.min(90, per / 4); const t0 = performance.now(), arcs = []
  let last = t0, pr = 0, lastP = t0, looped = false
  const ctl = typeof hold === 'object' ? hold : {}
  /** @brief Animation frame. */
  const f = () => {
    if (hold) { const n = performance.now(); pr += (n - lastP) / RUN * (ctl.back && !looped ? -.7 : 1); lastP = n }   // runs back slower than it came, so the retreat reads
    if (hold && ctl.back && looped) { looped = false; pr = 1 }                                   // let go after the loop: rewind round the whole frame
    if (hold && ctl.back && !looped && pr <= 0) { c.remove(); ctl.onGone?.(); return }    // ran back to the corner: gone
    if (hold && !looped && !ctl.back && pr >= 1) { looped = true; ctl.onLoop?.() }   // not while rewinding (it starts at 1)
    const p = hold ? pr : (performance.now() - t0) / RUN
    g.clearRect(0, 0, c.width, c.height)
    if (hold && !el.isConnected) { c.remove(); return }
    if (!c.isConnected || (!hold && p >= 1)) return
    if (hold && (el.offsetWidth !== W || el.offsetHeight !== H)) { W = el.offsetWidth; H = el.offsetHeight; per = 2 * (W + H); len = Math.min(90, per / 4); c.width = W + 8; c.height = H + 8 }   // hold: the box can grow (rows closing up into one block)
    if (hold) { c.style.left = el.offsetLeft - 4 + 'px'; c.style.top = el.offsetTop - 4 + 'px'; c.style.scale = getComputedStyle(el).scale }   // follows a dragged / growing element
    // cracks spread from the crack point toward the rim as the lightning runs (staggered, slightly kinked)
    if (plan) { g.fillStyle = 'rgba(235,225,255,.85)'
      plan.rim.forEach(([ex, ey], i) => { const k = Math.max(0, Math.min(1, (p - i / plan.rim.length * .5) / .5)); if (!k) return
        const n = Math.hypot(ex - plan.cx, ey - plan.cy) * k | 0
        for (let s = 0; s < n; s++) { const t = s / Math.hypot(ex - plan.cx, ey - plan.cy), w = Math.sin(t * 9 + i) * 1.2
          g.fillRect(4 + Math.round(plan.cx + (ex - plan.cx) * t - (ey - plan.cy) / (n / k || 1) * w), 4 + Math.round(plan.cy + (ey - plan.cy) * t + (ex - plan.cx) / (n / k || 1) * w), 1, 1) } }) }
    // slider-style plasma along the frame: inside two travelling windows the border glows, and short jagged arcs spring off it,
    // swing over to the other side of the line (front = white, behind = purple), drift along and sink back in. Re-jittered each frame.
    const now = performance.now(), dt = Math.min(40, now - last); last = now
    const line = (x0, y0, x1, y1) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) | 0
      for (let i = 0; i <= n; i++) g.fillRect(Math.round(x0 + (x1 - x0) * i / (n || 1)), Math.round(y0 + (y1 - y0) * i / (n || 1)), 1, 1) }
    const heads = hold ? [p * per] : [p * per, p * per + per / 2]   // hold: one run from the top-left corner first, then loops until released
    if (hold && p < 1) {                                      // hold, first loop: the frame turns purple from the top-left corner, clockwise; the arcs below grow with it
      const hd = p * per
      g.fillStyle = 'rgba(180,110,255,.85)'; for (let s = 0; s < hd; s++) { const [x, y] = at(s); g.fillRect(4 + x, 4 + y, 1, 1) }
    }
    for (const hd of heads) {
      const fade = hold && p >= 1 ? Math.max(0, 1 - (p - 1) * RUN / 400) : 1   // hold: after the loop the running glow fades out over 400ms instead of stopping dead
      g.fillStyle = `rgba(200,150,255,${.8 * fade})`
      // hold: first loop = the exact exit lightning (glow run + short arcs) from the top-left corner; once held, long arcs only, no running glow
      if (fade > 0) for (let s = Math.max(hold && p < 1 ? 0 : -Infinity, hd - len); s < hd; s++) { const [x, y] = at(s); g.fillRect(4 + x, 4 + y, 1, 1) }            // glowing border run
      // hold: one arc type for the whole press; the only difference in the first loop is where it spawns (near the front of the run)
      if (Math.random() < (hold ? .05 : .03) * dt) arcs.push(hold
        ? { s: p < 1 ? Math.max(0, hd - Math.random() * len) : hd - Math.random() * len,   // keeps spawning at the head as it keeps going round: no jump
            len: 24 + Math.random() * 40, life: 320 + Math.random() * 360, t: 0, w: 2,
            a0: Math.random() * Math.PI * 2, spin: (Math.random() < .5 ? -1 : 1) * (1 + Math.random()), amp: 3 + Math.random() * 3, run: 6 + Math.random() * 10 }
        : { s: hd - Math.random() * len, len: 6 + Math.random() * 14, life: 140 + Math.random() * 200, t: 0,
            a0: Math.random() * Math.PI * 2, spin: (Math.random() < .5 ? -1 : 1) * (2 + Math.random() * 2), amp: 4 + Math.random() * 4, run: 4 + Math.random() * 12 })
    }
    // retreating: arcs keep crackling along the whole purple stretch that is left, not just at the head
    if (hold && ctl.back && !looped) { const a = arcs[arcs.length - 1]; if (a && !a.t && !a.back) { a.back = true; a.s = Math.random() * (p * per - a.len) } }
    for (let i = arcs.length - 1; i >= 0; i--) {
      const a = arcs[i]; a.t += dt; const q = a.t / a.life
      if (q >= 1) { arcs.splice(i, 1); continue }
      if (hold && ctl.back && !looped && !a.back) { a.back = true; a.s = ((a.s % per) + per) % per }   // arcs from the held loops count from many laps on: bring them back to this lap
      if (hold && ctl.back && !looped && a.s + a.len > p * per) { arcs.splice(i, 1); continue }   // retreating: no lightning left where the run has pulled back from
      if (hold && ctl.back && !looped && a.run > 0) a.run = -a.run   // retreating arcs drift back with the run
      const ang = a.a0 + q * a.spin, off = Math.sin(Math.PI * q) * a.amp * Math.sin(ang), front = Math.cos(ang) > 0, k = Math.max(3, a.len / 3 | 0), s0 = a.s + q * a.run
      g.fillStyle = front ? '#f4eaff' : 'rgba(170,90,255,.7)'
      let [x, y, nx, ny] = at(s0), px = 4 + x, py = 4 + y
      for (let j = 1; j <= k; j++) {
        const t = j / k, [qx, qy, mx, my] = at(s0 + t * a.len), o = Math.sin(Math.PI * t) * off + (j < k ? (Math.random() * 3 | 0) - 1 : 0)
        const X = 4 + qx + mx * o, Y = 4 + qy + my * o; line(px, py, X, Y); if (a.w) line(px + Math.abs(my), py + Math.abs(mx), X + Math.abs(my), Y + Math.abs(mx)); px = X; py = Y   // w: 2px thick
      }
      if (Math.random() < .3) { const [sx, sy, mx, my] = at(s0 + Math.random() * a.len); g.fillRect(4 + sx + mx * (off + (Math.random() < .5 ? -2 : 2)), 4 + sy + my * off, 1, 1) }   // stray spark
    }
    requestAnimationFrame(f)
  }
  requestAnimationFrame(f)
  setTimeout(() => { if (!hold) c.remove(); done() }, RUN)
})
/** @brief Glass break like a fist through a pane: radial cracks from the impact point crossed by uneven rings, so pieces are
 *         tiny at the impact and large at the rim. Each piece is a clipped copy hinged on its outer edge: it tips inward
 *         (away from the viewer), drifts, falls and fades inside the box's own frame (a clipping stage with perspective).
 *         Impact pieces go first, rim pieces last. The stage sits in the element's positioned parent, so it scrolls with it. */
const glitchOut = (el, plan) => {
  if (STILL) return Promise.resolve()
  const W = el.offsetWidth, H = el.offsetHeight
  if (!W || !H) return Promise.resolve()
  const { cx, cy } = plan || crackPlan(W, H), R = Math.hypot(Math.max(cx, W - cx), Math.max(cy, H - cy)) + 6
  const N = 11 + (Math.random() * 4 | 0), ang = [...Array(N)].map((_, i) => (i + (Math.random() - .5) * .7) / N * Math.PI * 2)
  const RING = [0, .07, .17, .32, .52, .76, 1.08]   // fewer pieces: each one is a full clone, so the count drives the frame rate
  const rad = ang.map(() => RING.map((f, k) => k === 0 ? 0 : k === RING.length - 1 ? R * f : R * f * (.85 + Math.random() * .3)))
  /** @brief Rim point k of crack ray i. */
  const pt = (i, k) => { i %= N; return [cx + Math.cos(ang[i]) * rad[i][k], cy + Math.sin(ang[i]) * rad[i][k]] }
  const pieces = []
  for (let i = 0; i < N; i++) for (let k = 0; k < RING.length - 1; k++) {
    const a = pt(i, k), b = pt(i + 1, k), c = pt(i + 1, k + 1), d = pt(i, k + 1), outer = [d, c]
    if (k === 0) pieces.push({ poly: [a, c, d], outer, k })
    else if (k > 1 && Math.random() < .5) { pieces.push({ poly: [a, b, c], outer: [b, c], k }, { poly: [a, c, d], outer, k }) }   // split some cells by a diagonal
    else pieces.push({ poly: [a, b, c, d], outer, k })
  }
  const host = el.offsetParent || document.body, stage = document.createElement('div')
  Object.assign(stage.style, { position: 'absolute', left: el.offsetLeft + 'px', top: el.offsetTop + 'px', width: W + 'px', height: H + 'px', overflow: 'hidden',
    zIndex: 1000, pointerEvents: 'none', perspective: Math.max(W, H) * 1.4 + 'px' })
  stage.setAttribute('aria-hidden', 'true'); host.append(stage); track(el, stage)
  pieces.forEach(({ poly, outer: [[ax, ay], [bx, by]], k }) => {
    if (poly.every(([x, y]) => x < 0 || x > W || y < 0 || y > H) && !poly.some(([x, y]) => x >= 0 && x <= W && y >= 0 && y <= H)) {
      const mx = poly.reduce((q, p) => q + p[0], 0) / poly.length, my = poly.reduce((q, p) => q + p[1], 0) / poly.length
      if (mx < -20 || mx > W + 20 || my < -20 || my > H + 20) return                                   // fully off the box: nothing to draw
    }
    const c = el.cloneNode(true); c.removeAttribute('id'); c.hidden = false
    const hx = (ax + bx) / 2, hy = (ay + by) / 2, ex = bx - ax || .01, ey = by - ay, vx = cx - hx, vy = cy - hy
    const tip = -Math.sign(ex * vy - ey * vx || 1) * (55 + Math.random() * 40)                       // inner side tips away from the viewer
    const d = k / (RING.length - 1), fall = 18 + d * 40 + Math.random() * 30, spin = (Math.random() - .5) * 30
    const drift = (hx - cx) / R * (6 + Math.random() * 8)
    Object.assign(c.style, { position: 'absolute', left: 0, top: 0, width: W + 'px', height: H + 'px', margin: 0, transformOrigin: `${hx}px ${hy}px`, willChange: 'transform, opacity', backfaceVisibility: 'hidden',
      clipPath: `polygon(${poly.map(([x, y]) => `${x.toFixed(1)}px ${y.toFixed(1)}px`).join(',')})` })
    stage.append(c)
    const rot = `rotate3d(${ex}, ${ey}, 0, `
    c.animate([{ transform: `translate(0,0) rotate(0deg) ${rot}0deg)`, opacity: 1 },          // transform + opacity only: stays on the compositor
      { transform: `translate(${drift * .2}px,${fall * .08}px) rotate(${spin * .2}deg) ${rot}${tip * .25}deg)`, opacity: 1, offset: .18 },
      { transform: `translate(${drift}px,${fall}px) rotate(${spin}deg) ${rot}${tip}deg)`, opacity: 0 }],
      { duration: 700 + Math.random() * 450, easing: 'cubic-bezier(.4,0,.9,.6)', fill: 'forwards', delay: d * 260 + Math.random() * 90 })   // ≤ ~1400ms
  })
  const clones = [stage]
  el.style.visibility = 'hidden'
  // in-flow boxes (file list, dropdown list) also give their space back smoothly while the shards fall, instead of jumping shut at the end
  const pos = getComputedStyle(el).position
  if (pos === 'static' || pos === 'relative') {
    const cs = getComputedStyle(el)
    el.animate([{ height: H + 'px', marginTop: cs.marginTop, marginBottom: cs.marginBottom, paddingTop: cs.paddingTop, paddingBottom: cs.paddingBottom, overflow: 'hidden' },
      { height: '0px', marginTop: '0px', marginBottom: '0px', paddingTop: '0px', paddingBottom: '0px', overflow: 'hidden' }],
      { duration: 900, delay: 250, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'forwards' })
  }
  return new Promise(res => setTimeout(() => { clones.forEach(c => c.remove()); res()
    queueMicrotask(() => { if (alive(el)) { el.style.visibility = ''; el.getAnimations().forEach(a => a.cancel()) } }) }, 1550))   // caller has hidden it by now
}
/** @brief Standard exit: lightning, then glass break, then remove. */
const zapOut = el => {                                       // lightning runs + cracks spread, then it breaks
  if (exits.has(el)) return exits.get(el).promise                 // already leaving: don't start a second one
  if (el.hidden || !el.isConnected) return Promise.resolve(true)
  const x = { dead: false, nodes: new Set() }; exits.set(el, x)
  x.promise = (async () => {
    const r = el.getBoundingClientRect(), plan = crackPlan(Math.round(r.width), Math.round(r.height))
    const zap = zapBorder(el, 420, plan)
    if (!STILL) [el, ...x.nodes].forEach(n => n.animate([0, -1, 1, -1, 1, 0, -1, 1, 0].map(v => ({ translate: `${v}px 0` })), { duration: 420, easing: 'steps(9)', iterations: 1 }))   // very slight shake for the whole time the energy runs round the frame
    await zap; if (x.dead) return false
    await glitchOut(el, plan); if (x.dead) return false
    exits.delete(el); return true
  })()
  return x.promise
}
