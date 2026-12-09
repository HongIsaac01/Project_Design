/**
 * @file    js/components/scrollbar.js
 * @brief   Afterimage page scrollbar: hides the native bar, draws a cut-corner slab thumb with a pink neon pixel interrobang. While scrolling, outline afterimages are left at a rate that follows the speed (80ms slow → 35ms fast), each turning yellow → neon cyan → lime as it ages; when scrolling stops they fade one by one, oldest first. Real scrolling stays native; the thumb mirrors it and can be dragged.
 * @note    Needs css/components/scrollbar.css. Load at the end of <body>.
 * @version 1.0
 * @author  hongisaac
 * @see     DESIGN.md
 */
(() => {
const root = document.documentElement
/** @brief Attach the afterimage scrollbar. No args = the page. scrollbar(box, host) = an inner scroll box (overflow: auto) whose
 *         track sits in `host` (position: relative, same box edges, not scrolling, e.g. a dialog around it). Returns a refresh
 *         function to call after the box's content changes. */
const scrollbar = (box, host) => {
  const page = !box, se = box || document.scrollingElement, view = () => page ? innerHeight : se.clientHeight, track = document.createElement('div'), thumb = document.createElement('div')
  // interrobang ‽ as pixel art (? with ! through its stem): fonts here lack the glyph, so it is drawn
  const PX = ['.XXXXX.', 'XX.X.XX', '...X.XX', '...X.XX', '...XXX.', '...XX..', '...X...', '...X...', '.......', '...X...', '...X...']
  const BANG = `<svg viewBox="0 0 7 11" width="7" height="11" shape-rendering="crispEdges" aria-hidden="true">${PX.flatMap((r, y) => [...r].map((c, x) => c === 'X' ? `<rect x="${x}" y="${y}" width="1" height="1"/>` : '')).join('')}</svg>`
  track.className = 'sv-track'; track.setAttribute('aria-hidden', 'true')
  thumb.className = 'sv-thumb'; thumb.innerHTML = BANG
  track.append(thumb); if (page) { document.body.append(track); root.classList.add('sv-on') } else { track.classList.add('sv-local'); host.append(track); se.classList.add('sv-on') }
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches
  const H = 44, PAD = 8
  /** @brief Thumb top (px) for the current scroll position. */
  const pos = () => { const max = se.scrollHeight - view(); return PAD + (max > 0 ? se.scrollTop / max : 0) * (view() - H - PAD * 2) }
  let last = pos(), prevY = last, prevT = performance.now(), lastT = 0, queued = false, ghosts = [], endT = 0, ticking = false
  // color by age: yellow (just left) → neon cyan → lime (oldest)
  const STOPS = [[221, 230, 54], [94, 230, 192], [143, 230, 58]], AGE = 700
  /** @brief Color for an age 0-1 along the yellow → cyan → lime ramp. */
  const ramp = t => { const k = Math.min(1.999, t * 2), i = k | 0, f = k - i, a = STOPS[i], b = STOPS[i + 1]
    return `rgb(${a.map((v, n) => Math.round(v + (b[n] - v) * f)).join(',')})` }
  /** @brief Recolor the afterimages as they age (runs only while some exist). */
  const tick = () => {
    const now = performance.now()
    ghosts.forEach((g, i) => { g.el.style.setProperty('--c', ramp(Math.min(1, (now - g.born) / AGE))); { const t = Math.min(1, (now - g.born) / AGE); g.el.style.setProperty('--o', String(.65 - .4 * t * t)) } })
    ticking = ghosts.length > 0; if (ticking) requestAnimationFrame(tick)
  }
  /** @brief Scrolling stopped: afterimages fade out one by one, oldest first. */
  const fadeAll = () => { const gone = ghosts.reverse(); ghosts = []   // oldest first, one after another
    gone.forEach((g, i) => setTimeout(() => { g.el.classList.add('out'); setTimeout(() => g.el.remove(), 280) }, i * 60)) }
  /** @brief Move the thumb; leave an afterimage at the old spot at a rate that follows the scroll speed (newest first, no limit). */
  const sync = () => {
    queued = false; const y = pos(), now = performance.now()
    // spawn rate follows speed: slow scroll = sparse afterimages, fast = one nearly every frame
    const v = Math.abs(y - prevY) / Math.max(1, now - prevT), gap = 80 - 45 * Math.min(1, v / 2)   // linear: 80ms when slow → 35ms at 2px/ms and faster
    if (Math.abs(y - last) > 2 && now - lastT >= gap && !still) {
      lastT = now
      const el = document.createElement('div'); el.className = 'sv-ghost'; el.style.transform = `translateY(${last}px)`
      track.insertBefore(el, thumb); ghosts.unshift({ el, born: performance.now() })
      if (!ticking) { ticking = true; requestAnimationFrame(tick) }
      last = y
    }
    prevY = y; prevT = now
    thumb.style.transform = `translateY(${y}px)`
    track.hidden = se.scrollHeight <= view()
    clearTimeout(endT); endT = setTimeout(() => { fadeAll(); last = pos() }, 160)
  }
  const req = () => { if (!queued) { queued = true; requestAnimationFrame(sync) } }
  (page ? window : se).addEventListener('scroll', req, { passive: true }); addEventListener('resize', req); new ResizeObserver(req).observe(page ? document.body : se); sync()
  // drag the thumb → scroll the box (the ghosts come from the scroll itself)
  thumb.addEventListener('pointerdown', e => {
    e.preventDefault(); thumb.setPointerCapture(e.pointerId)
    const y0 = e.clientY, s0 = se.scrollTop, k = (se.scrollHeight - view()) / (view() - H - PAD * 2)
    const mv = ev => se.scrollTo({ top: s0 + (ev.clientY - y0) * k, behavior: 'instant' })   // instant: ignore page-level scroll-behavior: smooth
    thumb.addEventListener('pointermove', mv)
    const snapped = page && root.classList.contains('sv-snap'); if (snapped) root.classList.remove('sv-snap')   // snap would fight the drag; restored on release
    thumb.addEventListener('pointerup', () => { thumb.removeEventListener('pointermove', mv); if (snapped) root.classList.add('sv-snap') }, { once: true })
  })
  return req
}
scrollbar(); window.scrollbar = scrollbar
  // section snap: near a [data-snap] block top the page settles onto it (CSS mandatory snap). On by default, remembered; any [data-sv-snap] switch toggles it.
  const sw = { forEach: f => document.querySelectorAll('[data-sv-snap]').forEach(f) }   // looked up live: switches added after load work too
  /** @brief Turn section snap on/off, save it, mirror it on the switches. */
  const snap = on => { root.classList.toggle('sv-snap', on); try { localStorage.setItem('sv-snap', on ? '1' : '0') } catch {}
    sw.forEach(s => { s.classList.toggle('on', on); s.setAttribute('aria-checked', String(on)) }) }
  let saved = null; try { saved = localStorage.getItem('sv-snap') } catch {}
  snap(saved !== '0')
  document.addEventListener('click', e => { if (e.target.closest('[data-sv-snap]')) snap(!root.classList.contains('sv-snap')) })
})()
