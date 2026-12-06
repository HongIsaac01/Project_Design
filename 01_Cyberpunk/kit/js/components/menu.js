/**
 * @file    js/components/menu.js
 * @brief   Menu (.more-btn -> .menu, .ctx-zone right click): terminal-style open, keyboard, zap exit.
 * @note    Needs (load first): core/motion.js
 * @version 1.0
 * @author  hongisaac
 * @see     DESIGN.md
 */
/**
 * @brief  Menu (more button / right click). Opens like the boot terminal (line stretches wide, then unfolds down), brackets with it.
 *         Arrow keys move, Enter picks, Esc / outside click closes. Disabled items are skipped.
 */
{
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches
  let openMenu = null, opener = null
  /** @brief Enabled menu items of a menu. */
  const items = m => [...m.querySelectorAll('[role=menuitem]:not([aria-disabled=true])')]
  /** @brief Close the open menu; focusBack returns focus to its opener. */
  const close = (focusBack = true) => {
    if (!openMenu) return
    const m = openMenu; openMenu = null
    opener?.setAttribute('aria-expanded', 'false'); if (focusBack) opener?.focus()
    if (m.closest('.ctx-zone')) {                            // right-click menu: just folds shut into a line (the energy break would be too much here)
      if (STILL) { m.hidden = true; return }
      lockFor(m, 190)
      m.animate([{ transform: 'none' }, { transform: 'scale(1,.02)', opacity: 0 }], { duration: 180, easing: 'ease-in', fill: 'forwards' })
      m._fold = setTimeout(() => { if (openMenu !== m) m.hidden = true; m.getAnimations().forEach(x => x.cancel()) }, 190)
      return
    }
    zapOut(m).then(ok => { if (ok && openMenu !== m) m.hidden = true })
  }
  /** @brief Open menu m from opener by (or at x, y for right click). */
  const open = (m, by, x, y) => {
    if (openMenu === m) openMenu = null; else close(false)            // same menu again (right click twice): move + reopen, no fold in between
    clearTimeout(m._fold); m.getAnimations().forEach(a => a.cancel())  // a pending fold must not cut the new open short
    cancelExit(m); openMenu = m; opener = by; lockFor(m, 340)
    m.hidden = false; if (x !== undefined) { m.style.left = x + 'px'; m.style.top = y + 'px' }
    by.setAttribute('aria-expanded', 'true')
    if (!still) m.animate([{ transform: 'scale(.04,.02)', opacity: 0 }, { transform: 'scale(1,.02)', opacity: 1, offset: .45 }, { transform: 'none' }], { duration: 320, easing: 'cubic-bezier(.2,.8,.2,1)' })
    items(m)[0]?.focus()
  }
  document.querySelectorAll('.more-btn').forEach(b => b.addEventListener('click', e => {
    e.stopPropagation(); const m = b.parentElement.querySelector('.menu'); if (busy(m)) return; openMenu === m ? close() : open(m, b)
  }))
  document.querySelectorAll('.ctx-zone').forEach(z => z.addEventListener('contextmenu', e => {
    e.preventDefault(); const m = z.querySelector('.menu'); if (busy(m) || (openMenu && busy(openMenu))) return; const r = z.getBoundingClientRect(); open(m, z, e.clientX - r.left, e.clientY - r.top)
  }))
  document.addEventListener('click', e => { if (openMenu && !openMenu.contains(e.target) && !busy(openMenu)) close(false) })
  document.addEventListener('keydown', e => {
    if (!openMenu) return
    const list = items(openMenu), i = list.indexOf(document.activeElement)
    if (e.key === 'Escape') { e.preventDefault(); close() }
    else if (e.key === 'ArrowDown') { e.preventDefault(); list[(i + 1) % list.length].focus() }
    else if (e.key === 'ArrowUp') { e.preventDefault(); list[(i - 1 + list.length) % list.length].focus() }
    else if (e.key === 'Tab') close(false)
  })
  document.querySelectorAll('.menu [role=menuitem]').forEach(b => b.addEventListener('click', () => { if (b.getAttribute('aria-disabled') !== 'true') close() }))

}
