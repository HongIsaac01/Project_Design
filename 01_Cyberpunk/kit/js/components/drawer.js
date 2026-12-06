/**
 * @file    js/components/drawer.js
 * @brief   Hamburger (.burger) + drawer (.drawer): bars fold into an X, drawer slides in over a dim layer.
 * @note    Needs (load first): core/motion.js
 * @version 1.0
 * @author  hongisaac
 * @see     DESIGN.md
 */
{
  /** @brief Hamburger: three pixel bars fold into an ✕; the drawer slides in from the left over a dim layer. */
  document.querySelectorAll('.drawer-demo').forEach(d => {
    const b = d.querySelector('.burger'), dr = d.querySelector('.drawer'), dim = d.querySelector('.drawer-dim'), right = dr.dataset.side === 'right'
    const set = on => {
      b.setAttribute('aria-expanded', String(on)); b.setAttribute('aria-label', on ? '메뉴 닫기' : '메뉴 열기')
      gen++                                                                 // any newer click wins over a close still running
      if (on) { cancelExit(dr); closing = false; dim.getAnimations().forEach(a => a.cancel()); dr.hidden = dim.hidden = false; dr.querySelector('a')?.focus() }
      if (still) { if (!on) dr.hidden = dim.hidden = true; return }
      if (on) {
        lockFor(dr, 300)
        dr.animate([{ transform: `translateX(${right ? 104 : -104}%)` }, { transform: 'none' }], { duration: 280, easing: 'cubic-bezier(.2,.8,.2,1)' })
        dim.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 280 })
      } else closeFx()
    }
    /** @brief Close: purple lightning runs round the frame → the box judders sideways like an error window → it shuts right→left like a terminal. */
    let closing = false, gen = 0
    const closeFx = async () => {
      if (closing) return; closing = true
      const my = gen, x = { dead: false, nodes: new Set() }; exits.set(dr, x)
      const stale = () => my !== gen || x.dead
      const plan = crackPlan(dr.offsetWidth, dr.offsetHeight)
      // lightning runs round and cracks spread (660ms); for its last 240ms the box judders sideways like an error window,
      // the lightning layer moving with it. No colour fringes.
      const zap = zapBorder(dr, 660, plan)
      if (!still) [dr, ...x.nodes].forEach(n => n.animate([0, -1, 1, -1, 1, 0, -1, 1, 0].map(v => ({ translate: `${v}px 0` })), { duration: 420, easing: 'steps(9)' }))   // slight shake while the energy runs
      await new Promise(r => setTimeout(r, 420)); if (stale()) return
      const J = [0, -5, 4, -3, 5, -2, 3, 0].map(x => ({ transform: `translateX(${x}px)` }))
      ;[dr, ...x.nodes].forEach(n => n.animate(J, { duration: 240, easing: 'steps(8)' }))
      await zap; if (stale()) return
      // then it breaks into glass shards like the rest
      dim.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 600, fill: 'forwards' })   // holds at 0 until hidden (no flash back)
      await glitchOut(dr, plan); if (stale()) return
      exits.delete(dr); dr.getAnimations().forEach(a => a.cancel()); dr.hidden = dim.hidden = true; dim.getAnimations().forEach(a => a.cancel()); closing = false; b.focus()
    }
    b.addEventListener('click', () => { if (!busy(dr)) set(b.getAttribute('aria-expanded') !== 'true') })
    dim.addEventListener('click', () => { if (!busy(dr)) set(false) })
    d.addEventListener('keydown', e => { if (e.key === 'Escape' && b.getAttribute('aria-expanded') === 'true' && !busy(dr)) set(false) })
    dr.querySelectorAll('a').forEach(a => a.addEventListener('click', e => { e.preventDefault(); dr.querySelector('[aria-current]')?.removeAttribute('aria-current'); a.setAttribute('aria-current', 'page'); set(false) }))
  })
}
