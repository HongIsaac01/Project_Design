/**
 * @file    js/components/tooltip.js
 * @brief   Holo tooltip (.tip-wrap): hover / focus opens, click pins, zap exit.
 * @note    Needs (load first): core/motion.js
 * @version 1.0
 * @author  hongisaac
 * @see     DESIGN.md
 */
/**
 * @brief  Holo tooltip: hover / focus opens, leaving closes; click pins it (click again to unpin). Floats over other content.
 *         1) the L lead grows out of its corner (data-pos tr/tl/br/bl)  2) the window opens like the boot terminal
 *         double brackets appear with it  3) a scan bar sweeps down over the text area only; the title is revealed behind it (180ms);
 *         then the body types at 18ms per char.
 */
document.querySelectorAll('.tip-wrap').forEach(w => {
  const t = w.querySelector('.tip-target'), tip = w.querySelector('.tip'), lead = w.querySelector('.tip-lead'), body = tip.querySelector('.tip-body')
  const scan = tip.querySelector('.scan'), content = tip.querySelector('.tip-content')
  let pinned = false, typing = 0, raf = 0, px = 0, py = 0, closing = null
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches
  t.addEventListener('pointermove', e => { px = e.clientX; py = e.clientY })
  /** @brief Open: terminal open, scan, typing. */
  const show = () => {
    if (exits.has(tip)) return                                   // leaving: let it finish
    if (!tip.hidden && !closing) return
    cancelAnimationFrame(raf); clearInterval(typing)
    tip.querySelector('.tip-head span').textContent = t.dataset.tipTitle || 'INFO'
    tip.style.height = ''; body.style.height = ''; body.textContent = t.dataset.tip
    tip.classList.remove('framed', 'scanned'); content.style.clipPath = 'inset(0 0 100% 0)'; scan.style.opacity = 0
    lead.hidden = tip.hidden = false; lead.classList.remove('show', 'retract'); void lead.offsetWidth; lead.classList.add('show')
    const r = tip.getBoundingClientRect()
    tip.style.height = r.height + 'px'; body.style.height = body.offsetHeight + 'px'; body.textContent = ''   // lock the final size before tracing, so typing never grows the box
    closing?.cancel(); closing = null
    // opens like the boot terminal: a thin line stretches wide, then the window unfolds down; then brackets, scan, typing
    const OPEN = still ? 0 : 420, LEAD = still ? 0 : 160   // lead draws first, then the window opens
    tip.classList.add('framed')   // brackets open with the window, not with the scan
    if (OPEN) tip.animate([{ transform: 'scale(.02,.004)', opacity: 0 }, { transform: 'scale(1,.004)', opacity: 1, offset: .45 }, { transform: 'none' }], { duration: OPEN, delay: LEAD, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' })
    const T2 = 180, t0 = performance.now() + LEAD + OPEN
    lockFor(tip, LEAD + OPEN + T2)                                // fully open (frame + scan) before it may close
    const f = now => {
      const e = now - t0
      // scan bar runs only over the text area; the body types in step with it (same clock), revealed right behind the bar
      const s = Math.min(1, Math.max(0, e / T2))
      scan.style.opacity = s > 0 && s < 1 ? 1 : 0; scan.style.top = `calc(${s * 100}% - 1px)`; content.style.clipPath = `inset(-2px 0 ${100 - s * 100}% 0)`
      if (s < 1) { raf = requestAnimationFrame(f); return }
      const text = t.dataset.tip; let i = 0                       // body types only after the bar has finished
      typing = setInterval(() => { body.textContent = text.slice(0, ++i); if (i >= text.length) clearInterval(typing) }, 18)
    }
    raf = requestAnimationFrame(f)
  }
  /** @brief Close with the zap exit. */
  const close = () => {                                       // folds back into a line, like the boot terminal closing
    cancelAnimationFrame(raf); clearInterval(typing)
    if (still) { tip.hidden = lead.hidden = true; return }
    closing = { cancel() { this.dead = true } }
    const me = closing
    zapOut(tip).then(ok => { if (!ok || me.dead) return; me.onfinish() })
    closing.onfinish = () => {                                // then the lead's two arms pull back into the corner point
      tip.hidden = true; lead.classList.remove('show'); lead.classList.add('retract')
      setTimeout(() => { if (closing) { lead.hidden = true; lead.classList.remove('retract'); closing = null } }, 160)
    }
  }
  /** @brief Close unless pinned (waits for the open to finish). */
  const hide = () => { if (pinned) return; const wait = (tip.__until || 0) - performance.now(); if (wait > 0) { clearTimeout(tip.__defer); tip.__defer = setTimeout(hide, wait) } else close() }   // close only once fully open
  t.addEventListener('pointerenter', e => { px = e.clientX; py = e.clientY; show() }); t.addEventListener('pointerleave', hide)
  t.addEventListener('focus', show); t.addEventListener('blur', hide)
  t.addEventListener('click', () => { if (busy(tip)) return; pinned = !pinned; if (pinned) show(); else close() })
})
