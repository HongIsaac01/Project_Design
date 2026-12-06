/**
 * @file    js/components/page-loading.js
 * @brief   Full-page loading terminal. Owns <body> of its page (put it in an iframe or a route-change overlay page). API: setProgress(0-100), complete(), restart().
 * @note    Completion is a real "done" signal, not 100%. Needs css/components/page-loading.css.
 * @version 1.0
 * @author  hongisaac
 * @see     DESIGN.md
 */
const CMDS = [
  ['$ sys.boot --route /dashboard', ''], ['  mounting /dev/neon0 ........ ok', 'dim'], ['$ net.handshake relay://edge', ''],
  ['  tls 1.3 · cipher aes-256-gcm', 'dim'], ['  session key exchanged', 'dim'], ['$ fetch /api/state --stream', ''],
  ['  ▸ chunk 01  4.2kb', 'dim'], ['  ▸ chunk 02  7.9kb', 'dim'], ['  ▸ chunk 03  1.1kb', 'dim'], ['$ decrypt --layer ice', ''],
  ['  bypass 0x3f2a ..... ok', 'dim'], ['$ render --hud', ''], ['  compositing 12 panels', 'dim'], ['  syncing clock · 23:41:07', 'dim'],
  ['$ watch --signal', ''], ['  waiting for upstream', 'dim'],
]
let p = 0, lastMove = 0, stall = 0, done = false, timers = [], term, out, line, pct
const still = matchMedia('(prefers-reduced-motion: reduce)').matches
const later = (fn, ms) => timers.push(setTimeout(fn, ms))

/** @brief Render the terminal window into <body>. */
function build() {
  document.body.innerHTML = `<section class="boot-term" role="status" aria-busy="true" aria-live="polite">
    <div class="boot-bar"><span>SYS://BOOT</span><span>LINK ●</span></div>
    <div class="boot-out"></div><hr class="boot-sep">
    <div class="boot-foot"><div class="trk"><div class="ld-line" aria-hidden="true" style="--p:${p}"><svg preserveAspectRatio="none"><polyline/></svg></div></div><span class="pct">${p}%</span></div>
  </section>`
  term = document.querySelector('.boot-term'); out = term.querySelector('.boot-out'); line = term.querySelector('.ld-line'); pct = term.querySelector('.pct')
}
/** @brief Type one line char by char, then schedule the next after a random pause. */
function typeLine(i) {
  if (done) return
  const [text, cls] = CMDS[i % CMDS.length], el = document.createElement('p')
  if (cls) el.className = cls
  out.querySelectorAll('.boot-cursor').forEach(c => c.classList.remove('boot-cursor'))
  el.classList.add('boot-cursor'); out.append(el)
  while (out.children.length > 12) out.firstChild.remove()
  let k = 0
  const step = () => { if (done) return; el.textContent = text.slice(0, ++k); k < text.length ? later(step, 30) : later(() => typeLine(i + 1), 450 + Math.random() * 900) }
  step()
}
/** @brief Redraw the signal trace: flat while progress moves, spikier the longer it stalls. */
function signal() {
  if (!line) return
  const target = done ? 0 : Math.min(1, Math.max(0, (performance.now() - lastMove - 600) / 2400))
  stall += (target - stall) * (target > stall ? 1 : 0.15)
  const w = line.clientWidth || 1, pts = []
  for (let x = 0; x <= w; x += 3) {
    const r = Math.random()
    const y = r < 0.18 * stall ? 8 + (Math.random() * 2 - 1) * 7 : r < 0.12 + 0.28 * stall ? 8 + (Math.random() * 2 - 1) * (1 + 1.5 * stall) : 8
    pts.push(x + ',' + y.toFixed(1))
  }
  const svg = line.querySelector('svg'); svg.setAttribute('viewBox', '0 0 ' + w + ' 16'); svg.querySelector('polyline').setAttribute('points', pts.join(' '))
  if (!still) later(signal, 60 + Math.random() * 160)
}
/** @brief Set progress 0-100 (also resets the stall timer). */
window.setProgress = v => { p = Number(v); lastMove = performance.now(); if (line) { line.style.setProperty('--p', p); pct.textContent = p + '%' } }
/** @brief Real completion: print "Complete.", wait 0.5s, fold shut, show the next screen. */
window.complete = () => {
  if (done || !out) return
  done = true; out.querySelectorAll('.boot-cursor').forEach(c => c.classList.remove('boot-cursor'))
  const el = document.createElement('p'); el.className = 'done'; el.textContent = 'Complete.'; out.append(el)
  term.setAttribute('aria-busy', 'false')
  later(() => { term.classList.add('closing'); later(() => { document.body.innerHTML = '<p class="next">다음 화면</p>' }, still ? 0 : 300) }, 500)
}
/** @brief Start over from 0. */
window.restart = () => {
  timers.forEach(clearTimeout); timers = []; done = false; stall = 0; lastMove = performance.now()
  build(); later(() => typeLine(0), still ? 0 : 560); signal()
}
