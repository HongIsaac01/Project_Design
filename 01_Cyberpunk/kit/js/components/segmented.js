/**
 * @file    js/components/segmented.js
 * @brief   Segmented buttons (.seg): single choice, long labels shrink (fitSeg).
 * @version 1.0
 * @author  hongisaac
 * @see     DESIGN.md
 */
/** @brief fitSeg: a segmented label that wraps gets a smaller font. */
function fitSeg() { document.querySelectorAll('.seg button').forEach(b => { b.classList.remove('tight'); if (b.scrollHeight > 34 || b.scrollWidth > b.clientWidth) b.classList.add('tight') }) }
document.querySelectorAll('.seg').forEach(g => g.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; g.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', String(x === b))) }))
addEventListener('resize', fitSeg); fitSeg()
