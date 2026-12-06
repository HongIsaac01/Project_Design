/**
 * @file    js/components/dropdown.js
 * @brief   Dropdown (.dd): bracket ride open / close, list drop, keyboard.
 * @version 1.0
 * @author  hongisaac
 * @see     DESIGN.md
 */
/**
 * @brief  Dropdown open/close. Phase 1 (300ms): top-right bracket rides down the right edge; once it passes the left
 *         bracket's top, the left bracket folds down. Phase 2 (140ms): both run along the bottom into one full underline.
 *         Phase 3: the list drops (like the fold panel). Closing plays it back.
 */
function dropdown(dd) {
  const btn = dd.querySelector('.dd-btn'), list = dd.querySelector('.dd-list'), NS = 'http://www.w3.org/2000/svg'
  let raf = 0, open = false
  /** @brief Draw the bracket ride frame: a = right ride, b = left fold, c = underline. */
  const draw = (svg, a, b, c) => {            // a: right ride 0–1, b: left fold 0–1, c: merge 0–1
    const W = btn.offsetWidth, H = btn.offsetHeight, l = 2.5, r = W - 2.5, t = 2.5, bt = H - 2.5, h = W / 3, v = H / 3, R = bt - t
    svg.setAttribute('width', W); svg.setAttribute('height', H); svg.setAttribute('viewBox', `0 0 ${W} ${H}`)
    const ease = x => x, L = h + v   // easing is applied once to the whole timeline (run), so ride → merge flows without a stop
    // right: path top edge (u<0, going left) → right edge → bottom edge (u>R, going left)
    const u0 = -h + ease(a) * (R + h), atR = u => u < 0 ? [r + u, t] : u <= R ? [r, t + u] : [r - (u - R), bt]
    const lenR = L + c * (W / 2 - L)
    const pr = [atR(u0)]; if (u0 < 0 && u0 + lenR > 0) pr.push([r, t]); if (u0 < R && u0 + lenR > R) pr.push([r, bt]); pr.push(atR(u0 + lenR))
    // left: vertical arm (length v) folds down into the bottom, horizontal arm grows
    const vv = v * (1 - ease(b)), lenL = h + (v - vv) + c * (W / 2 - L)
    const pl = vv > 0 ? [[l, bt - vv], [l, bt], [l + lenL, bt]] : [[l, bt], [l + lenL, bt]]
    const [p1, p2] = svg.children
    p1.setAttribute('points', pr.map(p => p.join(',')).join(' ')); p2.setAttribute('points', pl.map(p => p.join(',')).join(' '))
    // hiss: tips reshuffle every frame, like the fold panel; lengths match the drawn strokes
    const noise = () => { const t = []; for (let i = 0; i < 4; i++) t.push(1 + (Math.random() * 3 | 0), 1 + (Math.random() * 2 | 0)); return t }
    for (const [el, len] of [[p1, lenR], [p2, vv + lenL]]) {
      const a = noise(), z = noise().reverse(), tip = [...a, ...z].reduce((q, n) => q + n, 0)
      el.setAttribute('stroke-dasharray', [...a, Math.max(0, len - tip), ...z].join(' '))
    }
  }
  /** @brief Run the open (forward) or close ride, then call done. */
  const run = (forward, done) => {
    cancelAnimationFrame(raf); dd.querySelector('.ride')?.remove()
    const svg = document.createElementNS(NS, 'svg'); svg.setAttribute('class', 'ride'); svg.setAttribute('aria-hidden', 'true')
    svg.append(document.createElementNS(NS, 'polyline'), document.createElementNS(NS, 'polyline')); svg.style.setProperty('--edge', getComputedStyle(btn).getPropertyValue('--edge'))
    dd.append(svg); dd.classList.add('riding'); dd.classList.remove('open')
    const T = 220, SPLIT = .7, t0 = performance.now(), H = btn.offsetHeight, startB = (H / 3) / (H - 5)   // left folds once the ride passes its top
    const io = x => x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2   // one ease-in-out for the whole move
    const f = now => {
      let e = Math.min(1, (now - t0) / T); const s = io(forward ? e : 1 - e)
      const a = Math.min(1, s / SPLIT), b = Math.min(1, Math.max(0, (a - (1 - startB)) / startB)), c = Math.max(0, (s - SPLIT) / (1 - SPLIT))
      draw(svg, a, b, c)
      if (e < 1) { raf = requestAnimationFrame(f); return }
      svg.remove(); dd.classList.remove('riding'); done()
    }
    raf = requestAnimationFrame(f)
  }
  /** @brief Open or close the dropdown. */
  const setOpen = next => {
    open = next; btn.setAttribute('aria-expanded', String(next))
    if (next) { cancelExit(list); lockFor(list, 500) }
    if (next) run(true, () => { dd.classList.add('open'); list.hidden = false; list.animate([{ height: 0 }, { height: list.scrollHeight + 'px' }], { duration: 240, easing: 'cubic-bezier(.2,.8,.2,1)' }); [...list.children].forEach((li, i) => li.animate([{ opacity: 0, transform: 'translateY(-4px)' }, { opacity: 1, transform: 'none' }], { duration: 130, delay: 70 + i * 25, easing: 'ease-out', fill: 'backwards' })) })
    else { lockFor(list, 350); const a = list.animate([{ height: list.offsetHeight + 'px', opacity: 1 }, { height: 0, opacity: 0 }], { duration: 100, easing: 'ease-in', fill: 'forwards' }); setTimeout(() => { list.hidden = true; a.cancel(); run(false, () => {}) }, 100) }   // folds shut, no energy break
  }
  btn.onclick = () => { if (!busy(list)) setOpen(!open) }
  list.onclick = e => { const o = e.target.closest('[role=option]'); if (!o) return; list.querySelectorAll('[role=option]').forEach(x => x.setAttribute('aria-selected', String(x === o))); btn.querySelector('span').textContent = o.textContent; setOpen(false) }
}
document.querySelectorAll('.dd').forEach(dropdown)
