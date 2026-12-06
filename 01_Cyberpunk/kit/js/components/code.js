/**
 * @file    js/components/code.js
 * @brief   Code box copy button (.copy-btn): "복사 완료" / "복사 실패" for 1.5s.
 * @version 1.0
 * @author  hongisaac
 * @see     DESIGN.md
 */
/** @brief Copy button: copies the code, then says "복사 완료" (green) for 1.5s; screen readers hear it via the status span. */
document.querySelectorAll('.copy-btn').forEach(b => b.addEventListener('click', async () => {
  const box = b.closest('.code'), live = box.querySelector('[role=status]')
  let ok = true; try { await navigator.clipboard.writeText(box.querySelector('code').textContent) } catch { ok = false }
  b.textContent = ok ? '복사 완료' : '복사 실패'; b.classList.toggle('done', ok); b.classList.toggle('fail', !ok); live.textContent = b.textContent
  clearTimeout(b._t); b._t = setTimeout(() => { b.textContent = '복사'; b.classList.remove('done', 'fail'); live.textContent = '' }, 1500)
}))
