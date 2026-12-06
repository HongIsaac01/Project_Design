/**
 * @file    js/components/table.js
 * @brief   Data table (#tbl-main): sort, search, typing, pager, row move with lightning, pick column.
 * @note    Needs (load first): core/motion.js, components/pager.js, components/dropdown.js
 * @version 1.0
 * @author  hongisaac
 * @see     DESIGN.md
 */
/**
 * @brief  Data table. Options are data attributes on .tbl-box, each "off" to disable (all on by default):
 *         data-search (column picker + search box), data-move (row up/down), data-pager (page numbers), data-size (rows per page).
 *         Sort arrows are per column (`sort: true`), always right of the label. Rows type in on load, refresh, page and size change.
 */
{
  const COLS = [{ k: 'name', t: '이름', sort: true }, { k: 'addr', t: '주소' }, { k: 'state', t: '상태', sort: true, tag: true }, { k: 'jobs', t: '작업', sort: true, num: true }]
  const picked = new Set()   // selection lives in the pick column (data-pick: check | radio | button | off), never on a row click
  /** @brief Current pick mode: check | radio | button, or empty when off. */
  const pick = () => ['check', 'radio', 'button'].includes(box.dataset.pick) ? box.dataset.pick : ''
  /** @brief Pick column cell for a row in the current mode. */
  const pickCell = r => { const p = pick(), on = picked.has(r.id); if (!p) return ''
    return '<td class="tbl-pick">' + (p === 'button'
      ? `<button class="tbl-pick-btn" aria-pressed="${on}" aria-label="${r.name} 선택">${on ? '선택됨' : '선택'}</button>`
      : p === 'radio'
        ? `<label class="check cyan radio"><input type="radio" name="tbl-pick"${on ? ' checked' : ''} aria-label="${r.name} 선택"><span class="mark"><i class="ring"></i></span></label>`
        : `<label class="check cyan"><input type="checkbox"${on ? ' checked' : ''} aria-label="${r.name} 선택"><span class="mark"></span></label>`) + '</td>' }
  const ST = { LIVE: 'var(--green)', IDLE: 'var(--text-mute)', WAIT: 'var(--yellow)', DOWN: 'var(--red)' }
  const NAMES = ['relay-edge', 'stt-whisper', 'hook-claude', 'worker-cf', 'bridge-wsl', 'relay-tokyo', 'relay-seoul', 'cache-kv', 'auth-gate', 'log-sink', 'queue-ice', 'tts-node', 'proxy-03', 'probe-net', 'clock-ntp', 'store-r2', 'mesh-07', 'scan-ids', 'vault-key', 'ping-loop', 'hud-sync', 'cron-tick', 'dns-edge']
  const rows = [...NAMES, ...NAMES.map(n => n + '-b'), ...NAMES.map(n => n + '-c')].slice(0, 60).map((n, i) => ({ id: i, name: n, addr: `10.0.${i}.${(i * 37) % 255}:${8000 + i}`, state: Object.keys(ST)[(i * 7) % 4], jobs: String((i * 53) % 300) }))
  const box = document.getElementById('tbl-main'), frame = box.parentElement, tbl = box.querySelector('.tbl'), thead = tbl.tHead, body = tbl.tBodies[0]
  const input = box.querySelector('input[type=search]'), pgHost = box.querySelector('.tbl-pg')
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches, on = k => box.dataset[k] !== 'off'
  let order = rows.slice(), sortK = null, sortUp = true, qCol = '', q = '', page = 1, size = 5, pages = 0, typing = [], fixedFor = ''

  // pixel refresh icon (12×12, 1px rects)
  const ICON = ['....XXXX.X..', '..XX....XX..', '.X.....XXX..', '.X..........', 'X...........', 'X...........', 'X..........X', 'X..........X', '.X........X.', '.X........X.', '..XX....XX..', '....XXXX....']
  box.querySelector('.tbl-refresh').innerHTML = `<svg viewBox="0 0 12 12" width="12" height="12" shape-rendering="crispEdges" aria-hidden="true">${ICON.flatMap((r, y) => [...r].map((c, x) => c === 'X' ? `<rect x="${x}" y="${y}" width="1" height="1"/>` : '')).join('')}</svg>`

  /** @brief Render the header row (sort buttons, pick column). */
  const head = () => {
    thead.innerHTML = '<tr>' + (pick() ? '<th class="tbl-pick"><span class="sr-only">선택</span></th>' : '') + COLS.map(c => {
      const sorted = sortK === c.k, aria = sorted ? ` aria-sort="${sortUp ? 'ascending' : 'descending'}"` : ''
      return `<th class="${c.num ? 'num' : ''}"${aria}>` + (c.sort ? `<button data-k="${c.k}"><span data-text="${c.t}">${c.t}</span><i aria-hidden="true">${sorted && !sortUp ? '▼' : '▲'}</i></button>` : `<span data-text="${c.t}">${c.t}</span>`) + '</th>'
    }).join('') + '</tr>'
  }
  /** @brief Rows after search and sort. */
  const view = () => {
    let v = order.filter(r => !q || (qCol ? [qCol] : COLS.map(c => c.k)).some(k => r[k].toLowerCase().includes(q)))
    if (sortK) { const c = COLS.find(c => c.k === sortK); v = v.slice().sort((a, b) => (c.num ? a[sortK] - b[sortK] : a[sortK].localeCompare(b[sortK])) * (sortUp ? 1 : -1)) }
    return v
  }
  /** @brief HTML-escape text. */
  const esc = t => t.replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[ch])
  /** @brief Search hits get the medium emphasis (neon text + soft glow). */
  const hl = t => { if (!q) return esc(t); const i = t.toLowerCase().indexOf(q); return i < 0 ? esc(t) : esc(t.slice(0, i)) + `<mark class="hit">${esc(t.slice(i, i + q.length))}</mark>` + esc(t.slice(i + q.length)) }
  /** @brief DOS-style typing: glyphs appear left → right one by one behind a thin blinking underscore cursor.
   *         All glyphs hold their place from the start (hidden), so right-aligned cells also fill left → right and nothing shifts. */
  const typeIn = () => {
    typing.forEach(clearTimeout); typing = []
    if (still) return
    const cells = [...tbl.querySelectorAll('thead [data-text]'), ...body.querySelectorAll('[data-text]')]
    cells.forEach(el => {
      const full = el.dataset.text, head = !!el.closest('thead'), row = head ? 0 : el.closest('tr').rowIndex
      if (el.classList.contains('tag')) {                   // tags: split glyphs would break their letter spacing, so the whole tag is wiped in left → right
        el.animate([{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0 0 0)' }], { duration: full.length * 22, delay: row * 50 + 40, easing: `steps(${full.length})`, fill: 'backwards' }); return
      }
      el.innerHTML = [...full].map(ch => `<i class="gl">${esc(ch)}</i>`).join('')
      const gl = el.children, t0 = row * 50
      if (gl[0]) gl[0].classList.add('cur')
      for (let i = 0; i < gl.length; i++) typing.push(setTimeout(() => {
        gl[i].className = 'gl on'; if (gl[i + 1]) gl[i + 1].classList.add('cur')
      }, t0 + 40 + i * 22))
      typing.push(setTimeout(() => { el.innerHTML = head ? esc(full) : hl(full) }, t0 + 40 + gl.length * 22 + 120))
    })
  }
  /** @brief Render the current page; type = play the DOS typing. */
  const render = (type = false) => {
    tbl.dataset.pick = pick(); head()
    const v = view(), n = on('pager') ? size : v.length || 1, total = Math.max(1, Math.ceil(v.length / n))
    if (page > total) page = total
    const shown = v.slice((page - 1) * n, page * n), cols = COLS.length + (pick() ? 1 : 0)
    body.innerHTML = shown.length ? shown.map(r => `<tr data-id="${r.id}"${on('move') ? ' tabindex="0" aria-roledescription="끌 수 있는 줄"' : ''}${picked.has(r.id) ? ' aria-selected="true"' : ''}>` +
      pickCell(r) +
      COLS.map(c => c.tag ? `<td><span class="tag${q && r.state.toLowerCase().includes(q) ? ' hit' : ''}" style="--edge:${ST[r.state]}" data-text="${r.state}">${r.state}</span></td>` : `<td class="${c.num ? 'num' : ''}"><span data-text="${r[c.k]}">${hl(r[c.k])}</span></td>`).join('') + '</tr>').join('')
      : `<tr class="empty"><td colspan="${cols}">${q ? '검색 결과 없음.' : '기록 없음.'}</td></tr>`
    if (on('pager') && total !== pages) {                    // rebuild the pager only when the page count changes
      pgHost.innerHTML = `<nav class="pager" data-manual data-total="${total}" data-page="${page}" data-group="5" aria-label="표 페이지"></nav>`
      const nav = pgHost.firstChild; window.pager(nav); nav.addEventListener('page', e => { page = e.detail; render(true) })
    }
    pages = on('pager') ? total : 0; if (!on('pager')) pgHost.innerHTML = ''
    box.querySelector('.tbl-search').hidden = !on('search'); box.querySelector('.tbl-size').hidden = !on('size') || !on('pager'); box.querySelector('.tbl-jump').hidden = !on('jump') || !on('pager')
    const ji = box.querySelector('.tbl-jump input'); ji.max = total; ji.placeholder = `1–${total}`
    box.querySelector('.tbl-foot').hidden = !on('pager')
    fixWidths()
    if (type) typeIn()
  }
  /** @brief Column widths are measured once from the first full render, then locked (table-layout: fixed), so search,
   *         paging and typing never change them. */
  const fixWidths = () => {
    if (fixedFor || !body.querySelector('tr:not(.empty)')) return
    const w = [...thead.rows[0].cells].map(th => th.getBoundingClientRect().width)
    tbl.querySelector('colgroup')?.remove()
    const sum = w.reduce((a, b) => a + b, 0)                    // ratios, so the table still fills its box
    tbl.insertAdjacentHTML('afterbegin', '<colgroup>' + w.map(x => `<col style="width:${(x / sum * 100).toFixed(3)}%">`).join('') + '</colgroup>')
    tbl.style.tableLayout = 'fixed'; fixedFor = 'y'
  }
  /** @brief Back to page 1 and rebuild the pager. */
  const repage = () => { page = 1; pages = 0; render(true) }   // page count may change: rebuild the pager at page 1

  thead.addEventListener('click', e => {
    const b = e.target.closest('button[data-k]'); if (!b) return
    sortUp = sortK === b.dataset.k ? !sortUp : true; sortK = b.dataset.k; render()
  })
  /** @brief Move a row: press and hold → a purple light runs fast round the row (260ms); once it has closed the loop the
   *         row is held and follows the pointer up/down; release drops it. A row click selects nothing: selection = checkbox / radio column; pressing a control in a row never starts the lightning.
   *         Keyboard: Alt+↑ / Alt+↓ on a focused row. A manual move drops the sort. */
  const HOLD = 700, wrap = frame, NS = 'http://www.w3.org/2000/svg'   // ring anchors on the card (clip-path), so its canvas never adds a scrollbar
  /** @brief Save the visible DOM order into the full order. */
  const commit = () => {                                      // visible rows' new DOM order → the full order
    const v = view(), ids = [...body.rows].map(tr => +tr.dataset.id), n = on('pager') ? size : v.length, start = (page - 1) * n
    if (sortK) { order = v.slice(); sortK = null }
    const slots = v.slice(start, start + ids.length).map(r => order.indexOf(r)).sort((a, b) => a - b)
    ids.forEach((id, i) => { order[slots[i]] = rows[id] })
    render()
  }
  /** @brief Purple lightning round the row (shared zapBorder in hold mode). ctl.back rewinds it to the corner. */
  const ring = (trs, ctl) => {                                // one ring round a run of adjacent rows: the lightning runs their outer edge, not the lines between them
    const r = trs[0].getBoundingClientRect(), w = wrap.getBoundingClientRect(), box = document.createElement('div')
    box.className = 'tbl-ring'; box.setAttribute('aria-hidden', 'true')
    Object.assign(box.style, { left: r.left - w.left + 2 + 'px', top: r.top - w.top + 'px', width: r.width - 2 + 'px', height: trs[trs.length - 1].getBoundingClientRect().bottom - r.top + 'px' })   // right of the 2px cyan bar
    wrap.append(box); if (still) setTimeout(() => ctl.onLoop(), 0); else zapBorder(box, HOLD, null, ctl)
    return box
  }
  /** @brief Grab: the row lifts out (scale + shadow) and follows the pointer; the rows it passes slide aside to leave its slot. */
  const PICK_HOLD = 250   // pick first, lightning only if still pressed after this: a tap stays a plain pick
  const GATHER = still ? 0 : 260, glide = { duration: GATHER, easing: 'cubic-bezier(.2,.8,.2,1)' }
  /** @brief Rest rows make room for the block (start slot `to`), sliding via the .dragging transition. */
  const place = h => h.rest.forEach((r, j) => { const d = (j < h.to ? j : j + h.grp.length) - h.rows.indexOf(r); r.style.transform = d ? `translateY(${d * h.hgt}px)` : '' })
  const arm = h => {
    // the group = every picked row on this page when the pressed row is picked, else just the pressed row
    h.armed = true; h.rows = [...body.rows]; h.hgt = h.tr.offsetHeight; h.n = h.rows.length
    h.k = h.grp.indexOf(h.tr); h.i0 = h.rows.indexOf(h.tr); h.b0 = h.to = h.i0 - h.k   // block start: the group closes up round the pressed row
    h.rest = h.rows.filter(r => !h.grp.includes(r))
    // the lifted rows are copies floating over the frame (outside the card's clipping), stacked as one block; their slots stay empty
    const r = h.tr.getBoundingClientRect(), fr = frame.getBoundingClientRect(), w = wrap.getBoundingClientRect(), fl = h.float = document.createElement('table')
    fl.className = 'tbl tbl-float'; fl.setAttribute('aria-hidden', 'true'); fl.append(tbl.querySelector('colgroup')?.cloneNode(true) || '')
    const tb = document.createElement('tbody'); h.grp.forEach(g => tb.append(g.cloneNode(true))); fl.append(tb)
    Object.assign(fl.style, { left: r.left - fr.left + 'px', top: r.top - fr.top - h.k * h.hgt + 'px', width: r.width + 'px' }); frame.append(fl)
    // each copy glides from its own row to its place in the block (no snap)
    ;[...tb.rows].forEach((c, j) => { const d = (h.rows.indexOf(h.grp[j]) - (h.b0 + j)) * h.hgt; if (d) c.animate([{ translate: `0 ${d}px` }, { translate: '0 0' }], glide) })
    // each run keeps its own ring and glides in with its rows (rows that were apart keep the line between them)
    const top = r.top - w.top - h.k * h.hgt
    h.tops = h.svgs.map((s, j) => { const to = top + h.grp.indexOf(h.runs[j][0]) * h.hgt; s.animate([{ top: s.style.top }, { top: to + 'px' }], glide); s.style.top = to + 'px'; s.classList.add('lit'); return to })
    body.classList.add('dragging'); h.grp.forEach(g => { g.classList.add('held'); g.style.opacity = '0' })   // opacity, not visibility: a visible child (the check mark) would show through
    place(h)
    try { body.setPointerCapture(h.pid) } catch {}
  }
  let hold = null
  /** @brief Rewind every ring of a hold to its corner and remove it. */
  const goBack = h => h.svgs.forEach((s, j) => { s.classList.remove('lit'); const c = h.ctls[j]; c.back = true; c.onGone = () => s.remove(); if (still) s.remove() })
  body.addEventListener('pointerdown', e => {
    if (e.target.closest('label, input, button, a, select, textarea')) return   // controls inside a row: their own click, no hold lightning
    const tr = e.target.closest('tr'); if (!tr || tr.classList.contains('empty') || e.button || settling || !on('move')) return
    // pick column on: pressing an unpicked row picks it first; still held after PICK_HOLD → the lightning starts (move).
    // Pressing a picked row waits: let go within PICK_HOLD = unpick (no lightning); still held = lightning, the picked rows move (radio: never unpicks).
    // data-rowpick only decides where picking works: anywhere in the row (on) or only on the pick control (off: rows don't pick, unpicked rows ignore the press)
    const ctrl = tr.querySelector('.tbl-pick input, .tbl-pick button'), sel = !!tr.getAttribute('aria-selected'); let wait = 0
    if (pick()) {
      if (!on('rowpick')) { if (!sel) return }
      else if (!sel) { ctrl?.click(); wait = still ? 0 : PICK_HOLD }
      else if (pick() !== 'radio') wait = PICK_HOLD
    }
    const h = hold = { tr, y0: e.clientY, pid: e.pointerId, armed: false, svgs: [], ctls: [], unpick: sel && wait > 0 }
    setTimeout(() => {
      if (hold !== h) return
      h.unpick = false
      const grp = tr.getAttribute('aria-selected') ? [...body.rows].filter(r => r.getAttribute('aria-selected')) : [tr]
      const runs = []; grp.forEach(g => { const l = runs.at(-1); l && l.at(-1).nextElementSibling === g ? l.push(g) : runs.push([g]) })   // adjacent picked rows share one ring
      Object.assign(h, { grp, runs, main: runs.findIndex(x => x.includes(tr)) })
      h.ctls = runs.map(() => ({ back: false }))
      const mc = h.ctls[h.main]; mc.onLoop = () => { if (hold === h && !mc.back) arm(h) }   // the pressed run's loop arms the whole group
      h.svgs = runs.map((x, j) => ring(x, h.ctls[j]))
    }, wait)
  })
  document.addEventListener('pointermove', e => {
    const h = hold; if (!h) return
    if (!h.armed) {                                           // left the row while the lightning runs: it runs back and goes out
      if (e.target.closest?.('tr') !== h.tr) { hold = null; goBack(h) }
      return
    }
    e.preventDefault()
    const dy = Math.max(-h.b0 * h.hgt, Math.min((h.n - h.grp.length - h.b0) * h.hgt, e.clientY - h.y0))
    h.to = Math.round(h.b0 + dy / h.hgt)                      // block start slot among all rows
    h.float.style.translate = `0 ${dy}px`; h.svgs.forEach((s, j) => s.style.top = h.tops[j] + dy + 'px')
    place(h)
  })
  /** @brief Let go: the lightning always runs back to the corner. Held rows settle into their slots (slide + shrink + shadow fades, 240ms) before the order is saved. */
  let settling = false
  const release = e => {
    const h = hold; if (!h) return; hold = null
    goBack(h)
    if (!h.armed) { if (h.unpick && e.type === 'pointerup') h.tr.querySelector('.tbl-pick input, .tbl-pick button')?.click(); return }   // tap on a picked row: unpick
    const fy = (h.to - h.b0) * h.hgt, D = still ? 0 : 240, ease = { duration: D, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'forwards' }; settling = true
    h.float.animate([{ translate: h.float.style.translate || '0 0', scale: '1.03' }, { translate: `0 ${fy}px`, scale: '1', filter: 'none' }], ease)
    h.svgs.forEach((s, j) => s.animate([{ top: s.style.top }, { top: h.tops[j] + fy + 'px' }], ease))
    setTimeout(() => {
      h.rows.forEach(r => r.style.transform = ''); body.classList.remove('dragging')
      h.grp.forEach(g => { g.classList.remove('held'); g.style.opacity = '' }); h.float.remove()
      const fin = h.rest.slice(); fin.splice(h.to, 0, ...h.grp); fin.forEach(r => body.append(r))
      settling = false; commit()
    }, D)
  }
  body.addEventListener('change', e => {                      // checkbox column → picked set + row highlight
    const tr = e.target.closest('tr'); if (!tr) return; const id = +tr.dataset.id
    if (e.target.type === 'radio') { picked.clear(); body.querySelectorAll('[aria-selected]').forEach(x => x.removeAttribute('aria-selected')) }   // radio column: one row only (other radios fire no change)
    e.target.checked ? picked.add(id) : picked.delete(id); e.target.checked ? tr.setAttribute('aria-selected', 'true') : tr.removeAttribute('aria-selected')
  })
  body.addEventListener('click', e => {                       // row move off: a click anywhere in the row works its pick control
    if (on('move') || !on('rowpick') || e.target.closest('label, input, button, a, select, textarea')) return
    e.target.closest('tr')?.querySelector('.tbl-pick input, .tbl-pick button')?.click()
  })
  body.addEventListener('click', e => {                       // button column: 선택 ↔ 선택됨 (several rows, like checkboxes)
    const b = e.target.closest('.tbl-pick-btn'); if (!b) return; const tr = b.closest('tr'), id = +tr.dataset.id, now = !picked.has(id)
    now ? picked.add(id) : picked.delete(id); b.setAttribute('aria-pressed', String(now)); b.textContent = now ? '선택됨' : '선택'
    now ? tr.setAttribute('aria-selected', 'true') : tr.removeAttribute('aria-selected')
  })
  body.addEventListener('touchmove', e => { if (hold?.armed) e.preventDefault() }, { passive: false })   // held row: the finger drags, the page does not scroll
  document.addEventListener('pointerup', release); document.addEventListener('pointercancel', release)
  body.addEventListener('keydown', e => {
    const tr = e.target.closest('tr'); if (!on('move') || !tr || !e.altKey || !['ArrowUp', 'ArrowDown'].includes(e.key)) return
    e.preventDefault(); const id = tr.dataset.id, up = e.key === 'ArrowUp', o = up ? tr.previousElementSibling : tr.nextElementSibling
    if (!o) return; body.insertBefore(tr, up ? o : o.nextSibling); commit(); body.querySelector(`tr[data-id="${id}"]`)?.focus()
  })
  box.querySelector('.tbl-jump').addEventListener('submit', e => {   // go to a page by number
    e.preventDefault(); const ji = e.currentTarget.querySelector('input'), n = Math.round(+ji.value)
    const max = +ji.max || 1; if (!n) return; page = Math.min(max, Math.max(1, n)); ji.value = ''; pages = 0; render(true)
  })
  input.addEventListener('input', () => { q = input.value.trim().toLowerCase(); page = 1; pages = 0; render() })
  box.querySelector('.tbl-col .dd-list').addEventListener('click', e => {
    const o = e.target.closest('[role=option]'); if (!o) return
    qCol = COLS.find(c => c.t === o.textContent)?.k || ''; if (q) { page = 1; pages = 0; render() }
  })
  box.querySelector('.tbl-n .dd-list').addEventListener('click', e => { const o = e.target.closest('[role=option]'); if (o) { size = +o.textContent; repage() } })
  box.querySelector('.tbl-refresh').addEventListener('click', e => {
    const b = e.currentTarget; if (!still) b.animate([{ transform: 'rotate(0)' }, { transform: 'rotate(360deg)' }], { duration: 480, easing: 'steps(8)' })
    body.innerHTML = ''; setTimeout(() => render(true), still ? 0 : 160)
  })
  // demo controls: frame style + feature switches
  document.querySelectorAll('#tbl-frame-seg button').forEach(b => b.addEventListener('click', () => {
    document.querySelectorAll('#tbl-frame-seg button').forEach(x => x.setAttribute('aria-pressed', String(x === b)))
    frame.classList.remove('frame-double', 'frame-single'); if (b.dataset.v) frame.classList.add(b.dataset.v)
  }))
  document.querySelectorAll('#tbl-pick-seg button').forEach(b => b.addEventListener('click', () => {   // pick mode: the column count changes, so widths are measured again
    document.querySelectorAll('#tbl-pick-seg button').forEach(x => x.setAttribute('aria-pressed', String(x === b)))
    box.dataset.pick = b.dataset.v; picked.clear(); tbl.querySelector('colgroup')?.remove(); tbl.style.tableLayout = ''; fixedFor = ''; render(true)
  }))
  document.querySelectorAll('#tbl-opts .chip').forEach(c => c.addEventListener('click', () => {
    box.dataset[c.dataset.k] = c.getAttribute('aria-pressed') === 'true' ? 'on' : 'off'; repage()   // the chip's own handler already flipped aria-pressed
  }))
  render(true)
}
