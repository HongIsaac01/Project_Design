/**
 * @file    js/components/gallery.js
 * @brief   Gallery (.gal > .gal-strip): one photo at a time, ◀ ▶ / swipe / ←→ keys, 전체 보기 toggles a grid, tap = zoom dialog.
 * @note    Needs css/components/gallery.css. Auto-runs on .gal:not([data-manual]); for galleries added later call window.gallery(el).
 * @version 1.0
 * @author  hongisaac
 * @see     DESIGN.md
 */
(() => {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches
  const nav = n => `<span class="gal-nav"><button type="button" class="text-btn gal-prev" aria-label="이전 사진">◀</button><span class="gal-n muted small" aria-live="polite">1 / ${n}</span><button type="button" class="text-btn gal-next" aria-label="다음 사진">▶</button></span>`
  // one zoom dialog for the page, shown on top of anything (top layer)
  let zoom
  /** @brief Open photo i of list in the zoom dialog. */
  const openZoom = (list, i) => {
    if (!zoom) {
      zoom = document.createElement('dialog'); zoom.className = 'gal-zoom'; zoom.setAttribute('aria-label', '사진 확대')
      zoom.innerHTML = `<img alt=""><div class="gal-bar">${nav(1)}<button type="button" class="text-btn gal-x" aria-label="닫기">닫기 ✕</button></div>`
      document.body.append(zoom)
      zoom.addEventListener('click', e => { if (e.target === zoom || e.target.closest('.gal-x')) zoom.close() })
    }
    const img = zoom.querySelector('img'), n = zoom.querySelector('.gal-n'), multi = list.length > 1
    const show = k => { i = (k + list.length) % list.length; img.src = list[i].currentSrc || list[i].src; img.alt = list[i].alt; n.textContent = `${i + 1} / ${list.length}` }
    zoom.querySelector('.gal-nav').hidden = !multi
    zoom.querySelector('.gal-prev').onclick = () => show(i - 1); zoom.querySelector('.gal-next').onclick = () => show(i + 1)
    zoom.onkeydown = e => { if (!multi) return; if (e.key === 'ArrowLeft') show(i - 1); if (e.key === 'ArrowRight') show(i + 1) }
    show(i); zoom.showModal()
  }
  /** @brief Wire one gallery. */
  const gallery = el => {
    const strip = el.querySelector('.gal-strip'), imgs = [...strip.querySelectorAll('img')], N = imgs.length
    strip.addEventListener('click', e => { const im = e.target.closest('img'); if (im) openZoom(imgs, imgs.indexOf(im)) })
    imgs.forEach(im => { im.tabIndex = 0; im.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openZoom(imgs, imgs.indexOf(im)) } }) })
    if (N < 2) return
    el.insertAdjacentHTML('beforeend', `<div class="gal-bar"><button type="button" class="text-btn gal-all" aria-pressed="false">전체 보기</button>${nav(N)}</div>`)
    const n = el.querySelector('.gal-n'), all = el.querySelector('.gal-all')
    const at = () => Math.round(strip.scrollLeft / strip.clientWidth)
    const go = d => strip.scrollTo({ left: Math.max(0, Math.min(N - 1, at() + d)) * strip.clientWidth, behavior: still ? 'instant' : 'smooth' })
    el.querySelector('.gal-prev').onclick = () => go(-1); el.querySelector('.gal-next').onclick = () => go(1)
    strip.addEventListener('scroll', () => { n.textContent = `${at() + 1} / ${N}` }, { passive: true })
    strip.tabIndex = 0; strip.setAttribute('aria-label', '사진 (← → 로 넘기기)')
    strip.addEventListener('keydown', e => { if (strip.classList.contains('all')) return
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1) } if (e.key === 'ArrowRight') { e.preventDefault(); go(1) } })
    all.onclick = () => { const on = strip.classList.toggle('all'); all.setAttribute('aria-pressed', String(on)); all.textContent = on ? '한 장씩' : '전체 보기'
      el.querySelector('.gal-nav').hidden = on; strip.scrollLeft = 0; el.dispatchEvent(new Event('galresize', { bubbles: true })) }
  }
  document.querySelectorAll('.gal:not([data-manual])').forEach(gallery); window.gallery = gallery
})()
