/**
 * @file    js/components/upload.js
 * @brief   File upload (#up .drop) demo progress and the terminal-style file list (#fb / #ft).
 * @note    Needs (load first): core/motion.js, components/loading-signal.js
 * @version 1.0
 * @author  hongisaac
 * @see     DESIGN.md
 */
/** @brief Upload demo: click the drop zone → progress climbs with random stalls (signal trace reacts); done → "Complete." */
const up = document.getElementById('up'), drop = up.querySelector('.drop'), upLine = up.querySelector('.ld-line')
let upT = 0
drop.onclick = drop.onkeydown = e => {
  if (e.type === 'keydown' && e.key !== 'Enter' && e.key !== ' ') return
  clearTimeout(upT); let p = 0; up.querySelector('.ld-done').hidden = true
  /** @brief Demo progress step with random stalls. */
  const tick = () => {
    const stall = Math.random() < .2
    if (!stall) { p = Math.min(100, p + 2 + Math.random() * 9); lastMove = performance.now() }
    upLine.style.setProperty('--p', p); drop.querySelector('.pct').textContent = Math.round(p) + '%'
    if (p < 100) upT = setTimeout(tick, stall ? 900 : 160); else up.querySelector('.ld-done').hidden = false   // real app: on server "done"
  }
  tick()
}
/** @brief File list: opens like the page-loading terminal; ✕ removes a file. */
const fb = document.getElementById('fb'), ft = document.getElementById('ft')
fb.onclick = () => { if (busy(ft)) return; const open = ft.hidden;
  if (!open) {                                               // closes like the terminal: folds into a line (240ms), then gives its space back (160ms)
    fb.setAttribute('aria-expanded', false); ft.classList.remove('opening')
    if (STILL) { ft.hidden = true; return }
    lockFor(ft, 560); const h = ft.offsetHeight, cs = getComputedStyle(ft); ft.style.overflow = 'hidden'
    ft.animate([{ transform: 'none', opacity: 1 }, { transform: 'scale(1,.004)', opacity: 1, offset: .85 }, { transform: 'scale(1,.004)', opacity: 0 }], { duration: 240, easing: 'ease-in', fill: 'forwards' })
    ft.animate([{ height: h + 'px', marginTop: cs.marginTop, marginBottom: cs.marginBottom, paddingTop: cs.paddingTop, paddingBottom: cs.paddingBottom, borderTopWidth: cs.borderTopWidth, borderBottomWidth: cs.borderBottomWidth },
      { height: 0, marginTop: 0, marginBottom: 0, paddingTop: 0, paddingBottom: 0, borderTopWidth: 0, borderBottomWidth: 0 }],   // padding + border too, or they jump away at the end
      { duration: 300, delay: 240, easing: 'cubic-bezier(.3,0,.2,1)', fill: 'both' })   // the space closes after the fold, smoothly
    setTimeout(() => { if (fb.getAttribute('aria-expanded') === 'false') ft.hidden = true; ft.getAnimations().forEach(a => a.cancel()); ft.style.overflow = '' }, 550)
    return
  } lockFor(ft, 520); ft.hidden = false; fb.setAttribute('aria-expanded', open); if (open) { ft.classList.remove('opening'); void ft.offsetWidth; ft.classList.add('opening') } }
ft.addEventListener('click', e => { const d = e.target.closest('.del'); if (!d) return; d.closest('li').remove(); fb.querySelector('span').textContent = ft.querySelectorAll('li').length })
