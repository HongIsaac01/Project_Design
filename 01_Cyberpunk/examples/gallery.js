/**
 * @file    examples/gallery.js
 * @brief   Gallery page only (not part of the kit): brightness / saturation sliders, device frames, loading-card and page-loading demo controls, typography draft controls.
 * @note    Needs (load first): js/components/loading-signal.js
 * @version 1.0
 * @author  hongisaac
 * @see     DESIGN.md
 */
// kit tokens (base/tokens.css, same as the portfolio); the sliders scale them: brightness = RGB × v%, saturation = mix toward grey.
const BASE = { '--cyan': '#5ee6c0', '--green': '#c4ff4a', '--yellow': '#ffe02e', '--magenta': '#e9a2f2', '--red': '#e63553', '--violet': '#a99af0' }
const theme = document.getElementById('theme')
const ctl = { bri: Number(localStorage.getItem('vd-bri') ?? 100), sat: Number(localStorage.getItem('vd-sat') ?? 100) }
const hex = n => Math.round(Math.max(0, Math.min(255, n))).toString(16).padStart(2, '0')
function paint() {
  const b = ctl.bri / 100, s = ctl.sat / 100
  for (const [k, v] of Object.entries(BASE)) {
    let [r, g, bl] = [1, 3, 5].map(i => parseInt(v.slice(i, i + 2), 16))
    const grey = 0.299 * r + 0.587 * g + 0.114 * bl
    ;[r, g, bl] = [r, g, bl].map(c => (grey + (c - grey) * s) * b)
    theme.style.setProperty(k, '#' + hex(r) + hex(g) + hex(bl))
  }
  for (const id of ['bri', 'sat']) {
    document.getElementById(id).value = ctl[id]
    document.getElementById(id + 'v').textContent = ctl[id] + '%'
    document.querySelectorAll('[data-for="' + id + '"] button').forEach(x => x.setAttribute('aria-pressed', String(Number(x.dataset.v) === ctl[id])))
    localStorage.setItem('vd-' + id, ctl[id])
  }
}
for (const id of ['bri', 'sat']) {
  document.getElementById(id).oninput = e => { ctl[id] = Number(e.target.value); paint() }
  document.querySelectorAll('[data-for="' + id + '"] button').forEach(x => x.onclick = () => { ctl[id] = Number(x.dataset.v); paint() })
}
paint()

// Device frames: fix the stage width (container queries + cqw follow it) and zoom it down to fit the window.
const stage = document.getElementById('stage')
let dev = Number(localStorage.getItem('vd-dev') ?? 0)
function frame() {
  stage.style.width = dev ? dev + 'px' : ''
  stage.style.margin = dev ? '0 auto' : ''
  stage.style.zoom = dev ? Math.min(1, (innerWidth - 16) / dev) : ''
  document.querySelectorAll('[data-for="dev"] button').forEach(x => x.setAttribute('aria-pressed', String(Number(x.dataset.v) === dev)))
  localStorage.setItem('vd-dev', dev)
}
document.querySelectorAll('[data-for="dev"] button').forEach(x => x.onclick = () => { dev = Number(x.dataset.v); frame() })
const ctl$ = document.getElementById('ctl'); ctl$.open = localStorage.getItem('vd-ctl') !== '0'
ctl$.ontoggle = () => localStorage.setItem('vd-ctl', ctl$.open ? '1' : '0')
addEventListener('resize', frame)
frame()

const ldp = document.getElementById('ldp')
const ld = () => { document.getElementById('ldv').textContent = ldp.value; document.querySelectorAll('.load-card').forEach(c => { c.style.setProperty('--p', ldp.value); c.querySelector('.ld-pct').textContent = ldp.value + '%' }) }
ldp.oninput = () => { lastMove = performance.now(); ld() }; ld()
/** @brief Section loading card: "작업 완료" = real completion → "Complete." → 0.5s → content. */
const ldCard = document.querySelector('.load-card')
document.getElementById('lddone').onclick = () => {
  ldCard.setAttribute('aria-busy', 'false'); ldCard.querySelector('.ld-done').hidden = false
  setTimeout(() => { ldCard.hidden = true; document.querySelector('.ld-next').hidden = false }, 500)
}
document.getElementById('ldre').onclick = () => {
  ldCard.hidden = false; ldCard.setAttribute('aria-busy', 'true'); ldCard.querySelector('.ld-done').hidden = true
  document.querySelector('.ld-next').hidden = true; lastMove = performance.now()
}
/** @brief Page loading iframe controls. */
const boot = document.getElementById('boot'), bootp = document.getElementById('bootp')
bootp.oninput = () => { document.getElementById('bootv').textContent = bootp.value; boot.contentWindow.setProgress(bootp.value) }
document.getElementById('bootdone').onclick = () => boot.contentWindow.complete()
document.getElementById('bootre').onclick = () => { bootp.value = 0; document.getElementById('bootv').textContent = 0; boot.contentWindow.setProgress(0); boot.contentWindow.restart() }

// Typography draft controls. Sizes: FHD (1920) px and phone (360) px; the page scales linearly between them.
// Line height is a ratio of the size, letter spacing in 1/1000 em. Values become CSS variables used by the theme.
const ROLES = [ // key, label, FHD px, phone px, line-height ratio, tracking ‰
  ['display', '앱 제목', 32, 26, 1.125, 20], ['title', '화면 제목', 24, 20, 1.17, 20], ['subtitle', '소제목', 16, 15, 1.25, 40],
  ['label', '버튼', 16, 15, 1.25, 60], ['chip', '배지', 12, 12, 1.33, 60], ['body', '본문', 15, 14, 1.53, 0], ['small', '작은 글씨', 13, 12, 1.46, 0],
]
const FIELDS = ['FHD', '모바일', '줄높이×', '자간‰']
const typo = JSON.parse(localStorage.getItem('vd-typo2') || '{}')
const val = (r, i) => typo[r[0]]?.[i] ?? r[2 + i]
const box = document.getElementById('typo')
box.innerHTML = ROLES.map(r => '<div style="margin-top:8px;font-size:12px;color:var(--text-mute)">' + r[1]
  + FIELDS.map((n, i) => ' <label style="display:inline-flex;gap:3px;align-items:center">' + n
  + '<input type="number" step="' + (i === 2 ? '0.05' : '1') + '" data-r="' + r[0] + '" data-i="' + i + '" value="' + val(r, i) + '" style="width:50px;background:var(--surface-2);color:var(--text);border:1px solid var(--line)"></label>').join('') + '</div>').join('')
  + '<button id="typoreset" style="margin-top:8px;font-size:12px;color:var(--text-mute);border:1px solid var(--line);padding:2px 8px">가안으로 되돌리기</button>'
const fluid = (max, min) => 'clamp(' + min + 'px, calc(' + min + 'px + ' + (max - min) + ' * (100cqw - 360px) / 1560), ' + max + 'px)'
function typeset() {
  document.getElementById('typostyle').textContent = '#theme{' + ROLES.map(r => '--fs-' + r[0] + ':' + fluid(val(r, 0), val(r, 1)) + ';--lh-' + r[0] + ':' + val(r, 2) + ';--ls-' + r[0] + ':' + val(r, 3) / 1000 + 'em').join(';') + '}'
  document.getElementById('typov').textContent = ROLES.map(r => r[0] + ' ' + val(r, 0) + '→' + val(r, 1) + 'px ×' + val(r, 2) + ' ' + val(r, 3) + '‰').join(' · ')
  localStorage.setItem('vd-typo2', JSON.stringify(typo))
}
box.oninput = e => { const t = e.target; if (!t.dataset.r) return; (typo[t.dataset.r] ??= [])[t.dataset.i] = Number(t.value); typeset() }
box.onclick = e => { if (e.target.id !== 'typoreset') return; for (const k in typo) delete typo[k]; box.querySelectorAll('input').forEach(i => { const r = ROLES.find(x => x[0] === i.dataset.r); i.value = r[2 + Number(i.dataset.i)] }); typeset() }
typeset()

// inner scroll box demo: kit afterimage bar inside a still .card outline
window.scrollbar(document.getElementById('inner-box'), document.getElementById('inner-host'))

// section snap: the sticky control bar covers the snapport top, so blocks snap just below it (the header snap point then lands on scrollTop 0)
const bar = document.querySelector('.satbar')
new ResizeObserver(() => document.documentElement.style.scrollPaddingTop = bar.offsetHeight + 'px').observe(bar)
