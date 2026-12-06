/**
 * @file    js/components/pager.js
 * @brief   Pagination (.pager[data-total]): energy select / deselect, group arrows. window.pager(nav) builds one; dispatches "page".
 * @note    Needs (load first): core/motion.js
 * @version 1.0
 * @author  hongisaac
 * @see     DESIGN.md
 */
/**
 * @brief  Pagination: groups of 10. Selected = pixel number over a slider-colored underline; others = middle dots.
 *         Start / end of the group get an end bar; past 10 pages, arrows step to the previous / next group.
 *         Select: dot glides to the underline row → spreads into the underline → the digit fills with energy bottom-up.
 *         Deselect is the exact reverse and runs at the same time as the new select.
 *         Arrows slide out of the end bar and charge up with energy; leaving, they break up into background pixels, then the row pulls in.
 */
const pager = nav => {
  const total = +nav.dataset.total, still = matchMedia('(prefers-reduced-motion: reduce)').matches
  const SLIDE = 260, FILL = 260, OUT = 130, ARROW = 160, BURN = 200, wait = ms => new Promise(r => setTimeout(r, ms))
  const ON_MARK = { width: '100%', height: '2px', background: 'color-mix(in srgb, #fff 80%, var(--cyan))', boxShadow: '0 0 4px var(--cyan)' }
  const DOT = { width: '3px', height: '3px', background: 'var(--text-mute)', boxShadow: 'none' }
  let page = +(nav.dataset.page || 1), shown = -1, busy = false
  const G = +(nav.dataset.group || 10)                              // pages shown per group
  nav.innerHTML = `<button class="pg-arrow prev off" aria-label="이전 ${G}페이지" tabindex="-1"></button><i class="pg-end" aria-hidden="true"></i><span class="pg-group"></span><i class="pg-end" aria-hidden="true"></i><button class="pg-arrow next off" aria-label="다음 ${G}페이지" tabindex="-1"></button>`
  const group = nav.querySelector('.pg-group'), prev = nav.querySelector('.prev'), next = nav.querySelector('.next')
  /** @brief First page of the current group. */
  const groupStart = () => Math.floor((page - 1) / G) * G + 1

  /** @brief Canvas over an element; draw(g, p) each frame for dur ms after delay. Resolves when done. */
  const overlay = (host, box, delay, dur, draw) => new Promise(done => {
    const c = document.createElement('canvas'); c.className = 'pg-plasma'
    c.width = box.w; c.height = box.h; c.style.left = box.x + 'px'; c.style.top = box.y + 'px'; host.append(c)
    if (box.glow) c.style.filter = `drop-shadow(0 0 3px ${box.glow})`
    const g = c.getContext('2d'), t0 = performance.now() + delay
    let live = true
    const f = () => {
      if (!live) return
      const p = (performance.now() - t0) / dur
      g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, box.w, box.h)
      if (p >= 0 && p < 1) draw(g, p)
      requestAnimationFrame(f)
    }
    requestAnimationFrame(f)
    setTimeout(() => { live = false; c.remove(); done() }, delay + dur)   // the clock ends it, not frames: never hangs if frames stall
  })
  /** @brief Energy pixels between row `front` and the bottom, white/cyan, bright 2px front line. */
  const energy = (g, W, H, front) => {
    for (let y = Math.max(0, Math.floor(front)); y < H; y++) for (let x = 0; x < W; x++) {
      const r = Math.random(), hot = y - front < 2
      if (hot || r < .55) { g.fillStyle = hot || r < .25 ? '#fff' : 'rgb(32,230,240)'; g.fillRect(x, y, 1, 1) }
    }
  }
  /** @brief Energy growing sideways out of the group's end bar: prev grows right→left, next left→right. */
  const energyX = (g, W, H, k, fromRight, yellow) => {
    const front = fromRight ? W - k * W : k * W
    for (let x = 0; x < W; x++) {
      if (fromRight ? x < front : x > front) continue
      const hot = Math.abs(x - front) < 2
      for (let y = 0; y < H; y++) { const r = Math.random(); if (hot || r < .55) { g.fillStyle = hot ? (yellow ? 'rgb(240,230,40)' : '#fff') : r < .2 ? '#fff' : yellow && r < .35 ? 'rgb(240,230,40)' : 'rgb(32,230,240)'; g.fillRect(x, y, 1, 1) } }
    }
  }
  /** @brief Box of the selected digit inside its button. */
  const digitBox = num => ({ x: num.offsetLeft, y: num.offsetTop, w: num.offsetWidth, h: num.offsetHeight })
  /** @brief Pixel mask of the selected digit (for the energy fill). */
  const digitMask = (g, num) => {
    const cs = getComputedStyle(num); g.globalCompositeOperation = 'destination-in'
    g.font = cs.font; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#000'; g.fillText(num.textContent, num.offsetWidth / 2, num.offsetHeight / 2)
  }
  /** @brief Vertical position of the dot (row 0) or underline (row 1). */
  const markAt = (b, row) => (b.clientHeight / 2 + (row ? 11 : -1.5)) + 'px'   // row: underline row, else centre

  /** @brief Select: dot glides down → spreads → digit fills with energy bottom-up, then the real glyph takes over. */
  const select = b => {
    if (still) return Promise.resolve()
    const mark = b.querySelector('.mark'), num = b.querySelector('.num'), box = digitBox(num)
    mark.animate([{ top: markAt(b, 0), ...DOT }, { top: markAt(b, 1), ...DOT, offset: .5 }, { top: markAt(b, 1), ...ON_MARK }], { duration: SLIDE, easing: 'ease-in-out' })
    num.animate([{ opacity: 0 }, { opacity: 0, offset: .97 }, { opacity: 1 }], { duration: SLIDE + FILL })
    return overlay(b, box, SLIDE, FILL, (g, p) => { energy(g, box.w, box.h, box.h * (1 - Math.min(1, p / .85))); digitMask(g, num) })
  }
  /** @brief Deselect = select reversed: energy drains top-down out of the digit → underline gathers into a dot → dot rises. */
  const deselect = b => {
    if (still) return Promise.resolve()
    const mark = b.querySelector('.mark'), num = b.querySelector('.num'), box = digitBox(num)
    num.animate([{ opacity: 0 }, { opacity: 0 }], { duration: OUT })
    mark.animate([{ top: markAt(b, 1), ...ON_MARK }, { top: markAt(b, 1), ...DOT, offset: .5 }, { top: markAt(b, 0), ...DOT }], { duration: OUT, delay: OUT, easing: 'ease-in-out', fill: 'backwards' })
    return Promise.all([overlay(b, box, 0, OUT, (g, p) => { energy(g, box.w, box.h, box.h * Math.min(1, p / .85)); digitMask(g, num) }), wait(OUT * 2)])
  }

  /** @brief Arrow outline on a canvas, mirroring the CSS shape (bar + solid triangle pointing out). */
  const arrowPath = (g, W, H, isPrev, e) => {
    const m = x => isPrev ? x : W - x, cy = H / 2
    g.fillStyle = '#000'; g.strokeStyle = '#000'; g.lineWidth = e * 2; g.lineJoin = 'round'; g.beginPath()
    g.rect(Math.min(m(7), m(9)) - e, cy - 5 - e, 2 + e * 2, 10 + e * 2)
    g.moveTo(m(19), cy - 5); g.lineTo(m(19), cy + 5); g.lineTo(m(11), cy); g.closePath()
  }
  /** @brief Pixel mask of a skip arrow; grow = slide-out progress. */
  const arrowMask = (g, W, H, isPrev, grow = 0) => {
    // fill + stroke must be ONE mask: two separate destination-in passes would keep only the stroke band (the rim)
    const mc = document.createElement('canvas'); mc.width = W; mc.height = H
    const mg = mc.getContext('2d'); arrowPath(mg, W, H, isPrev, grow); mg.fill(); if (grow) mg.stroke()
    g.globalCompositeOperation = 'destination-in'; g.drawImage(mc, 0, 0)
  }
  const YEL = 'rgb(240,230,40)', PUR = 'rgb(170,90,255)'
  /** @brief Energy gathers on the end bar | from both ends to the middle (450ms), then swells into a small half-disc toward the arrow (260ms). */
  const gather = (bar, isPrev, color) => {
    const bh = bar.offsetHeight, cy = bh / 2, R = 5, bx = isPrev ? -(R + 1) : 0, x0 = isPrev ? R + 1 : 0   // canvas reaches past the bar on the arrow side
    return overlay(bar, { x: bx, y: 0, w: 2 + R + 1, h: bh, glow: color }, 0, 355, (g, p) => {
      const col = () => Math.random() < .45 ? '#fff' : color
      const k = Math.min(1, p / .63), ease = 1 - Math.pow(1 - k, 2)
      for (let y = 0; y < bh; y++) if (Math.abs(y - cy) >= cy * (1 - ease) && Math.random() < .85) { g.fillStyle = col(); g.fillRect(x0, y, 2, 1) }
      if (p > .63) {
        const r = R * Math.sin(((p - .63) / .37) * Math.PI / 2)
        for (let y = -r; y <= r; y++) for (let d = 0; d <= Math.sqrt(r * r - y * y); d++) if (Math.random() < .75) {
          g.fillStyle = col(); g.fillRect(isPrev ? x0 - 1 - d : x0 + 2 + d, Math.round(cy + y), 1, 1)
        }
      }
    })
  }
  /** @brief One short jagged flash (like the upload signal line) darts out of the bar and stops at the arrow's centre, then dies. */
  const streak = (btn, box, isPrev, color) => {
    const cx = 15, from = isPrev ? box.w : 0, to = isPrev ? box.w - cx : cx
    return overlay(btn, { ...box, glow: color }, 0, ARROW, (g, p) => {
      const head = from + (to - from) * Math.min(1, p / .6)
      const tail = from + (head - from) * Math.max(0, (p - .25) / .6), fade = p > .8 ? 1 - (p - .8) / .2 : 1
      let y = box.h / 2
      for (let x = Math.min(head, tail) | 0; x <= Math.max(head, tail); x++) {
        if (Math.random() < .3) y = box.h / 2 + (Math.random() * 2 - 1) * 2.5
        g.globalAlpha = .6 * fade; g.fillStyle = color; g.fillRect(x, (y | 0) - 1, 1, 3)
        g.globalAlpha = fade; g.fillStyle = '#fff'; g.fillRect(x, y | 0, 1, 1)
      }
      g.globalAlpha = 1
    })
  }
  /** @brief Electric discharge where the flash hits: a few forked lightning bolts jump from the arrow's centre across its shape,
   *         redrawn at random every ~50ms (on / off flashes). Lines, not noise. */
  const zap = (btn, box, isPrev, color) => {
    // electricity runs along the arrow's own edges: points sampled on each piece's outline (triangle, bar), 1px outside
    const W = box.w, cy = box.h / 2, m = x => isPrev ? x : W - x
    const pieces = [[[m(19), cy - 5], [m(19), cy + 5], [m(11), cy]], [[m(7), cy - 5], [m(9), cy - 5], [m(9), cy + 5], [m(7), cy + 5]]]
    const rims = pieces.map(poly => {
      const ox = poly.reduce((s, p) => s + p[0], 0) / poly.length, oy = poly.reduce((s, p) => s + p[1], 0) / poly.length, pts = []
      poly.forEach((p, i) => { const q = poly[(i + 1) % poly.length], n = Math.ceil(Math.hypot(q[0] - p[0], q[1] - p[1]))
        for (let s = 0; s < n; s++) { const x = p[0] + (q[0] - p[0]) * s / n, y = p[1] + (q[1] - p[1]) * s / n, d = Math.hypot(x - ox, y - oy) || 1
          pts.push([x + (x - ox) / d * 1.2, y + (y - oy) / d * 1.2]) } })
      return pts
    })
    let bolts = [], last = -1
    const bolt = () => {                                    // a jagged run along one rim, kinking 1px off it
      const rim = rims[Math.random() < .75 ? 0 : 1], n = rim.length, s0 = Math.random() * n | 0, len = 6 + (Math.random() * 10 | 0), dir = Math.random() < .5 ? 1 : -1
      return Array.from({ length: len }, (_, s) => { const [x, y] = rim[(((s0 + dir * s) % n) + n) % n], j = () => Math.random() < .35 ? (Math.random() < .5 ? -1 : 1) : 0
        return [Math.round(x) + j(), Math.round(y) + j()] })
    }
    const cross = () => {                                   // one bolt cuts diagonally across the triangle, corner-ish to the far side
      const tri = rims[0], a = tri[Math.random() * tri.length | 0], b = tri[(tri.indexOf(a) + (tri.length / 2 | 0) + (Math.random() * 6 - 3 | 0) + tri.length) % tri.length]
      const n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1])), pts = []
      for (let s = 0; s <= n; s++) pts.push([Math.round(a[0] + (b[0] - a[0]) * s / n + (Math.random() < .4 ? Math.random() * 2 - 1 : 0)), Math.round(a[1] + (b[1] - a[1]) * s / n + (Math.random() < .4 ? Math.random() * 2 - 1 : 0))])
      return pts
    }
    return overlay(btn, { ...box, glow: color }, 0, 150, (g, p) => {
      const tick = (p * 300 / 50) | 0
      if (tick !== last) { last = tick; bolts = Math.random() < .2 ? [] : [...Array.from({ length: 1 + (Math.random() * 2 | 0) }, bolt), cross()] }   // some frames go dark
      for (const b of bolts) for (const [x, y] of b) { g.fillStyle = color; g.fillRect(x - 1, y, 3, 1); g.fillStyle = '#fff'; g.fillRect(x, y, 1, 1) }
    })
  }
  /** @brief Show: yellow gathers on the bar → slot opens (numbers pushed) → flash darts to the centre → arrow charges in.
   *         Hide: purple gathers on the bar → flash darts into the arrow → electric discharge → the arrow breaks up into
   *         background pixels → the slot pulls shut. */
  const setArrow = async (btn, on) => {
    const isOn = !btn.classList.contains('off')
    if (on === isOn) return
    btn.tabIndex = on ? 0 : -1
    const box = { x: 0, y: 0, w: 26, h: btn.clientHeight || 44 }, isPrev = btn === prev
    const bar = isPrev ? btn.nextElementSibling : btn.previousElementSibling
    if (still) { btn.classList.toggle('off', !on); return }
    if (on) {
      await gather(bar, isPrev, YEL)
      btn.classList.add('charging'); btn.classList.remove('off')
      await streak(btn, box, isPrev, YEL)
      await overlay(btn, box, 0, 130, (g, p) => { energyX(g, box.w, box.h, Math.min(1, p / .8), isPrev, true); arrowMask(g, box.w, box.h, isPrev) })
      btn.classList.remove('charging')
    } else {
      await gather(bar, isPrev, PUR)
      await streak(btn, box, isPrev, PUR)
      await zap(btn, box, isPrev, PUR)
      // crackles away at random spots across the whole shape: each 2x2 block has its own random moment to die
      // (kept, not re-rolled per frame), flickers just before it, and stays dead after
      // holes open at a few random seeds (inside and on the edge alike) and spread outward from each, with sparks at the front
      const W = box.w, H = box.h, cy = H / 2, m = x => isPrev ? x : W - x
      const inShape = (x, y) => (x >= Math.min(m(7), m(9)) && x < Math.max(m(7), m(9)) && Math.abs(y - cy) < 5) ||
        (Math.abs(y - cy) < 5 * (1 - Math.abs(x - m(19)) / 8) && (isPrev ? x >= 11 && x < 19 : x > W - 19 && x <= W - 11))
      const cells = []; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if ([-1, 0, 1].some(dx => [-1, 0, 1].some(dy => inShape(x + .5 + dx, y + .5 + dy)))) cells.push([x, y])   // 1px rim too, so no anti-aliased edge survives
      // seeds: the triangle's centre always, plus 2 random points inside; edge pixels go a little later, so the middle opens first
      const core = cells.filter(([x, y]) => inShape(x + .5, y + .5))
      const seeds = [[m(16.5), cy], ...Array.from({ length: 2 }, () => core[Math.random() * core.length | 0])]
      const die = cells.map(([x, y]) => Math.min(...seeds.map(([sx, sy]) => Math.hypot(x - sx, y - sy))) / 7 + Math.random() * .2 + (inShape(x + .5, y + .5) ? 0 : .2))
      // the canvas takes over drawing the arrow (real shape hidden), so dead pixels can be truly cleared: the page shows through
      const ink = getComputedStyle(btn).color
      btn.classList.add('dissolving')
      await overlay(btn, box, 0, BURN, (g, p) => {
        const q = p * 1.35
        g.fillStyle = ink; arrowPath(g, box.w, box.h, isPrev, 0); g.fill()
        cells.forEach(([x, y], i) => {
          const d = die[i]
          if (d < q - .08 || (d < q && Math.random() < .6)) g.clearRect(x, y, 1, 1)                                     // dead / flickering off: transparent
          else if (d < q + .15 && Math.random() < .55) { g.fillStyle = Math.random() < .6 ? PUR : '#fff'; g.fillRect(x, y, 1, 1) }   // sparks at the front
        })
        if (p > .9) g.clearRect(0, 0, box.w, box.h)
        arrowMask(g, box.w, box.h, isPrev, 1)
      })
      btn.classList.remove('dissolving')
      btn.classList.add('gone', 'off')                                    // invisible first, then the row pulls in
      await wait(ARROW); btn.classList.remove('gone')
    }
  }

  /** @brief Build the buttons for the current group. */
  const build = () => {
    const start = groupStart(), end = Math.min(total, start + G - 1)
    let h = ''
    for (let n = start; n <= end; n++) h += `<button class="pg${n === page ? ' on' : ''}" data-n="${n}" aria-label="${n}페이지"${n === page ? ' aria-current="page"' : ''}><span class="num">${n}</span><i class="mark"></i></button>`
    group.innerHTML = h; shown = start
    return [setArrow(prev, start > 1), setArrow(next, end < total)]
  }
  /** @brief Same group: swap .on, run the old one's reverse and the new one's select together. */
  const pick = n => {
    const old = group.querySelector('.pg.on'), b = group.querySelector(`.pg[data-n="${n}"]`)
    page = n; nav.dispatchEvent(new CustomEvent('page', { detail: n }))
    old.classList.remove('on'); old.removeAttribute('aria-current'); b.setAttribute('aria-current', 'page')
    b.classList.remove('on'); deselect(old).then(() => { b.classList.add('on'); select(b) })   // the old number is gone before the new one starts
  }
  /** @brief Group change: number reverses into a dot, dots roll out toward the pressed side, next group rolls in, its first page selects. */
  const turn = async dir => {
    busy = true
    nav.dispatchEvent(new CustomEvent('page', { detail: groupStart() + dir * G }))   // content changes at once; the pager animation catches up
    const cur = group.querySelector('.pg.on')
    // dots squeeze into the bar on the pressed side, the next group stretches out of the bar on the other side
    const o = dir > 0 ? 'left' : 'right', i0 = dir > 0 ? 'right' : 'left', w0 = group.offsetWidth   // numbers turn away from the pressed side
    if (!still) {
      cur.classList.remove('on'); await deselect(cur)
      group.style.transformOrigin = o
      group.animate([{ transform: 'scaleX(1)' }, { transform: 'scaleX(0)' }], { duration: 120, easing: 'ease-in', fill: 'forwards' }); await wait(120)
    }
    page = groupStart() + dir * G
    const arrows = build(), on = group.querySelector('.pg.on')
    if (!still) {
      on.classList.remove('on')
      group.getAnimations().forEach(a => a.cancel()); group.style.transformOrigin = i0
      const w1 = group.offsetWidth
      group.animate([{ transform: 'scaleX(0)', width: w0 + 'px' }, { transform: 'scaleX(1)', width: w1 + 'px' }], { duration: 150, easing: 'cubic-bezier(.2,.8,.2,1)' }); await wait(150)
      on.classList.add('on'); select(on)
    }
    await Promise.all(arrows); busy = false
  }
  nav.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b || busy) return
    if (b.classList.contains('pg')) { if (+b.dataset.n !== page) pick(+b.dataset.n) }
    else if (!b.classList.contains('off')) turn(b === next ? 1 : -1).catch(er => { busy = false; console.error(er) })
  })
  // first paint: no animation
  const s0 = groupStart(), e0 = Math.min(total, s0 + G - 1)
  prev.classList.toggle('off', s0 === 1); next.classList.toggle('off', e0 >= total); prev.tabIndex = s0 > 1 ? 0 : -1; next.tabIndex = e0 < total ? 0 : -1
  build()   // arrows already match, so its setArrow calls do nothing
}
document.querySelectorAll('.pager:not([data-manual])').forEach(pager); window.pager = pager
