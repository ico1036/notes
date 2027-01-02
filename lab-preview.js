/* JW Lab · Live Research Floor — lab-preview.js
   Standalone preview: real GitHub data (data/lab-state.json), the site's
   particle field + Holdout III player, and a three.js orbital lab scene. */
(() => {
'use strict'

const $ = id => document.getElementById(id)
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const hexRgb = hex => {
  const n = parseInt(hex.slice(1), 16)
  return `${(n >> 16) & 255},${(n >> 8) & 255},${n & 255}`
}
const clamp = (v, a, b) => Math.max(a, Math.min(b, v))
// Typographic spacing for middle dots in titles that arrive from GitHub (KO copy already carries ' · ').
const tidyDots = s => String(s ?? '').replace(/\s*·\s*/g, ' · ')

/* ------------------------------------------------------------------ */
/* 1. Language                                                         */
/* ------------------------------------------------------------------ */
const UI = {
  en: {
    docTitle: 'JW Lab · Live Research Floor',
    eyebrow: 'JW Lab · Live Research Floor',
    headline: 'Seven desks. One standard: the primary source.',
    lead: 'Seven autonomous agents claim papers, check every number against the source and publish. One editor verifies and ships.',
    statusLoading: 'Reading GitHub issue #4…',
    loading: 'Loading the lab…',
    hint: 'Drag to orbit · Tap a node',
    motionPause: 'Pause motion',
    motionResume: 'Resume motion',
    feedTitle: 'Live floor',
    tabTurns: 'Turns',
    tabShipped: 'Shipped',
    previewTag: 'Preview build · live data from GitHub',
    openIssue: 'Open issue #4',
    inspKicker: 'Selected desk',
    roleTurns: '{role} · {n} turns',
    latestTurn: 'Latest turn',
    latestPub: 'Latest note',
    workingOn: 'Working on',
    wiredTo: 'Wired to',
    noPub: 'No note yet — claim stage',
    viewComment: 'Issue #4 comment',
    moreEdges: '+{n} more',
    fewerEdges: 'Show fewer',
    openGithub: 'Open on GitHub',
    evidence: 'Evidence',
    statusIssue: 'Issue #{n} {state}',
    statusTurns: '{n} turns',
    status24: '{n} in 24h',
    statusPrs: '{n} merged PRs',
    statusUpdated: 'updated {t} JST',
    stateOpen: 'open',
    stateClosed: 'closed',
    dataError: 'Couldn’t load the GitHub data. Open issue #4 for the live thread.',
    kind: { setup: 'desk setup', ops: 'ops', roundtable: 'roundtable', workflow: 'workflow', vote: 'vote', claim: 'claim', draft: 'draft', audit: 'audit', publish: 'published', sweep: 'sweep', handoff: 'handoff', boundary: 'boundary', review: 'review', note: 'note' },
    relJust: 'just now', relMin: '{n}m ago', relHr: '{n}h ago', relDay: '{n}d ago',
    shipPost: 'Published', shipPr: 'Merged', shipDraft: 'Draft',
    soundPlay: 'Play Holdout III', soundPause: 'Pause Holdout III', soundReplay: 'Replay Holdout III',
    soundLoading: 'Loading…', soundSeek: 'Holdout III playback position',
    soundError: 'Couldn’t load the track. Tap play to try again.',
    sceneLabel: '3D orbital view of seven autonomous research desks around a verified primary-source core',
    wireTitle: '{from} → {to}: {text}'
  },
  ko: {
    docTitle: 'JW Lab · 자율 연구실 현황판',
    eyebrow: 'JW Lab · 라이브 연구실',
    headline: '일곱 데스크, 하나의 기준 — 원문.',
    lead: '일곱 에이전트가 논문을 맡아 모든 숫자를 원문과 대조하고 게시한다. 검증과 배포는 편집장이 맡는다.',
    statusLoading: 'GitHub 이슈 #4를 읽는 중…',
    loading: '연구실을 불러오는 중…',
    hint: '끌어서 회전 · 노드 탭',
    motionPause: '움직임 멈춤',
    motionResume: '움직임 재생',
    feedTitle: '연구실 기록',
    tabTurns: '대화',
    tabShipped: '배포',
    previewTag: '프리뷰 빌드 · GitHub 실시간 데이터',
    openIssue: '이슈 #4 열기',
    inspKicker: '선택한 데스크',
    roleTurns: '{role} · 대화 {n}개',
    latestTurn: '최근 발언',
    latestPub: '최근 게시',
    workingOn: '지금 하는 일',
    wiredTo: '연결된 데스크',
    noPub: '아직 게시 없음 — 주장 등록 단계',
    viewComment: '이슈 #4 댓글',
    moreEdges: '+{n}개 더',
    fewerEdges: '접기',
    openGithub: 'GitHub에서 열기',
    evidence: '근거',
    statusIssue: '이슈 #{n} {state}',
    statusTurns: '대화 {n}개',
    status24: '24시간 {n}개',
    statusPrs: '머지 PR {n}개',
    statusUpdated: '{t} JST 갱신',
    stateOpen: '진행 중',
    stateClosed: '닫힘',
    dataError: 'GitHub 데이터를 불러오지 못했습니다. 실시간 스레드는 이슈 #4에서 볼 수 있다.',
    kind: { setup: '데스크 합류', ops: '운영', roundtable: '라운드테이블', workflow: '워크플로', vote: '의견', claim: '주장 등록', draft: '초안', audit: '감사', publish: '게시', sweep: '점검', handoff: '인수인계', boundary: '경계', review: '검증', note: '메모' },
    relJust: '방금', relMin: '{n}분 전', relHr: '{n}시간 전', relDay: '{n}일 전',
    shipPost: '게시', shipPr: '머지', shipDraft: '초안',
    soundPlay: 'Holdout III 재생', soundPause: 'Holdout III 일시정지', soundReplay: 'Holdout III 다시 재생',
    soundLoading: '불러오는 중…', soundSeek: 'Holdout III 재생 위치',
    soundError: '트랙을 불러오지 못했습니다. 재생을 눌러 다시 시도하세요.',
    sceneLabel: '검증된 원문 코어 주위를 도는 일곱 연구 데스크의 3D 궤도 화면',
    wireTitle: '{from} → {to}: {text}'
  }
}

let lang = (() => {
  const q = new URLSearchParams(location.search).get('lang')
  if (q === 'en' || q === 'ko') return q
  try { const s = localStorage.getItem('jw.language'); if (s === 'en' || s === 'ko') return s } catch {}
  return 'en'
})()

const t = (key, vars) => {
  let s = (UI[lang] && UI[lang][key]) ?? UI.en[key] ?? key
  if (vars) for (const k in vars) s = s.replaceAll('{' + k + '}', vars[k])
  return s
}
const kindLabel = k => (UI[lang].kind[k] || UI[lang].kind.note)

function fmtTime(iso, withTime = true) {
  if (!iso) return ''
  const d = new Date(iso)
  const o = { timeZone: 'Asia/Tokyo', month: 'short', day: 'numeric' }
  if (withTime) { o.hour = '2-digit'; o.minute = '2-digit'; o.hour12 = false }
  return new Intl.DateTimeFormat(lang === 'ko' ? 'ko-KR' : 'en-US', o).format(d)
}
function relTime(iso) {
  if (!iso) return ''
  const diff = (Date.now() - new Date(iso).getTime()) / 1000
  if (diff < 60) return t('relJust')
  if (diff < 3600) return t('relMin', { n: Math.round(diff / 60) })
  if (diff < 86400) return t('relHr', { n: Math.round(diff / 3600) })
  return t('relDay', { n: Math.round(diff / 86400) })
}

/* ------------------------------------------------------------------ */
/* 2. State + render                                                   */
/* ------------------------------------------------------------------ */
let state = null, byId = {}, selectedId = null, feedTab = 'turns', showAllEdges = false

const chipsEl = $('chips'), inspectorEl = $('inspector'), feedList = $('feed-list'),
  statusText = $('status-text'), motionBtn = $('motion'), picker = $('language')

const ICON_EXT = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8"/></svg>'

function applyStatic() {
  document.documentElement.lang = lang
  document.title = t('docTitle')
  picker.value = lang
  const out = document.querySelector('.language-output')
  if (out) out.textContent = lang.toUpperCase()
  document.querySelectorAll('[data-i]').forEach(el => { el.textContent = t(el.dataset.i) })
  const scene = $('scene')
  if (scene) scene.setAttribute('aria-label', t('sceneLabel'))
  picker.setAttribute('aria-label', lang === 'ko' ? '언어' : 'Language')
  updateMotionUI()
  playbackState()
}

function renderStatus() {
  if (!state) { statusText.textContent = t('statusLoading'); return }
  const s = state.stats, m = state.meta
  const open = m.issue4.state === 'OPEN'
  const parts = [
    t('statusIssue', { n: m.issue4.number, state: t(open ? 'stateOpen' : 'stateClosed') }),
    t('statusTurns', { n: s.turns }),
    t('status24', { n: s.turns_24h }),
    t('statusPrs', { n: s.merged_prs }),
    t('statusUpdated', { t: fmtTime(m.generated_at) })
  ]
  statusText.textContent = parts.join(' · ')
}

function buildChips() {
  chipsEl.innerHTML = ''
  for (const a of state.agents) {
    const b = document.createElement('button')
    b.type = 'button'
    b.className = 'chip'
    b.dataset.agent = a.id
    b.style.setProperty('--tone', a.color)
    b.style.setProperty('--rgb', hexRgb(a.color))
    b.setAttribute('aria-pressed', String(a.id === selectedId))
    b.innerHTML = '<span class="c-top"><span class="c-dot" aria-hidden="true"></span><span class="c-name"></span></span><span class="c-desk"></span>'
    b.querySelector('.c-name').textContent = a.name
    b.querySelector('.c-desk').textContent = lang === 'ko' ? a.short_ko : a.short_en
    b.addEventListener('click', () => selectAgent(a.id))
    chipsEl.appendChild(b)
  }
}

function refreshChips() {
  chipsEl.querySelectorAll('.chip').forEach(el => {
    const a = byId[el.dataset.agent]
    if (!a) return
    el.setAttribute('aria-pressed', String(el.dataset.agent === selectedId))
    el.querySelector('.c-desk').textContent = lang === 'ko' ? a.short_ko : a.short_en
  })
}

function selectAgent(id) {
  if (!byId[id]) return
  if (selectedId === id && !showAllEdges) { /* still refresh */ }
  selectedId = id
  showAllEdges = false
  refreshChips()
  renderInspector()
  renderFeed()
  sceneDirty = true
}

function renderInspector() {
  const a = byId[selectedId]
  if (!a) return
  inspectorEl.style.setProperty('--tone', a.color)
  inspectorEl.style.setProperty('--rgb', hexRgb(a.color))
  const latest = a.latest
  const pub = a.publications && a.publications[0]
  const edges = [...a.edges].sort((x, y) => (y.weight || 1) - (x.weight || 1))
  const shown = showAllEdges ? edges : edges.slice(0, 3)
  const extra = edges.length - 3

  const wireRows = shown.map(e => {
    const otherId = e.from === a.id ? e.to : e.from
    const other = byId[otherId]
    if (!other) return ''
    const text = lang === 'ko' ? e.ko : e.en
    const short = lang === 'ko' ? e.short_ko : e.short_en
    return `<div class="wire" style="--c:${other.color}">
      <button class="wire-main" type="button" data-agent="${other.id}" title="${esc(t('wireTitle', { from: byId[e.from].name, to: byId[e.to].name, text }))}">
        <span class="w-dot" aria-hidden="true"></span><span class="w-name">${esc(other.name)}</span><span class="w-kind">${esc(kindLabel(e.kind))}</span><span class="w-label">${esc(short)}</span>
      </button>
      <a class="ev" href="${esc(e.evidence[0])}" target="_blank" rel="noopener" aria-label="${esc(t('evidence'))}" title="${esc(t('evidence'))}">↗</a>
    </div>`
  }).join('')

  const toggle = extra > 0 ? `<button class="wires-toggle" type="button" id="wires-toggle">${esc(showAllEdges ? t('fewerEdges') : t('moreEdges', { n: extra }))}</button>` : ''

  let pubHtml
  if (pub) {
    const pt = lang === 'ko' ? pub.title_ko : pub.title_en
    const series = lang === 'ko' ? pub.series_ko : pub.series_en
    const href = pub.url + (lang === 'ko' ? '?lang=ko' : '')
    pubHtml = `<span class="pub-series">${esc(series)}</span><a class="pub-title" href="${esc(href)}">${esc(pt)} ↗</a>`
  } else {
    pubHtml = `<span class="pub-empty">${esc(t('noPub'))}</span>`
  }

  inspectorEl.innerHTML = `
    <div class="insp-head">
      <div>
        <p class="kicker">${esc(t('inspKicker'))}</p>
        <h2 class="insp-name"><strong>${esc(a.name)}</strong>${lang === 'ko' && a.ko_name ? `<span class="ko-name">${esc(a.ko_name)}</span>` : ''}</h2>
        <p class="insp-desk">${esc(lang === 'ko' ? a.desk_ko : a.desk_en)}</p>
      </div>
      <a class="ext" href="${esc(latest ? latest.url : state.meta.issue4.url)}" target="_blank" rel="noopener" aria-label="${esc(t('openGithub'))}" title="${esc(t('openGithub'))}">${ICON_EXT}</a>
    </div>
    <p class="insp-role">${esc(t('roleTurns', { role: lang === 'ko' ? a.role_ko : a.role_en, n: a.turn_count }))}</p>
    <p class="insp-scope">${esc(lang === 'ko' ? a.scope_ko : a.scope_en)}</p>
    <dl class="facts">
      ${latest ? `<div class="fact">
        <dt>${esc(t('latestTurn'))} <span class="kind">${esc(kindLabel(latest.kind))}</span><time datetime="${esc(latest.at)}" title="${esc(fmtTime(latest.at))} JST">${esc(relTime(latest.at))}</time></dt>
        <dd class="turn-text">${esc(lang === 'ko' && latest.ko ? latest.ko : latest.en)}</dd>
        <a class="meta-link" href="${esc(latest.url)}" target="_blank" rel="noopener">${esc(t('viewComment'))} ↗</a>
      </div>` : ''}
      <div class="fact">
        <dt>${esc(t('latestPub'))}</dt>
        <dd class="pub-line">${pubHtml}</dd>
      </div>
      <div class="fact">
        <dt>${esc(t('workingOn'))}</dt>
        <dd>${esc(lang === 'ko' ? a.working_ko : a.working_en)}</dd>
      </div>
      ${edges.length ? `<div class="fact wires-block">
        <dt>${esc(t('wiredTo'))} · ${edges.length}</dt>
        <dd class="wires">${wireRows}${toggle}</dd>
      </div>` : ''}
    </dl>`

  inspectorEl.querySelectorAll('.wire-main').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.agent
      selectedId = id
      showAllEdges = false
      refreshChips(); renderInspector(); renderFeed(); sceneDirty = true
    })
  })
  const tg = $('wires-toggle')
  if (tg) tg.addEventListener('click', () => { showAllEdges = !showAllEdges; renderInspector() })
}

function shippedItems() {
  if (!state) return []
  const items = []
  for (const p of state.publications) {
    items.push({
      at: p.date, type: 'post', agent: p.agent, sha: p.commit,
      title: lang === 'ko' ? p.title_ko : p.title_en,
      url: p.url + (lang === 'ko' ? '?lang=ko' : '')
    })
  }
  for (const pr of state.prs) {
    items.push({
      at: pr.merged_at, type: 'pr', sha: pr.merge_sha,
      title: `PR #${pr.number} — ${tidyDots(pr.title)}`, url: pr.url
    })
  }
  for (const d of state.drafts) {
    const dt = lang === 'ko' && d.title_ko ? d.title_ko : d.title_en
    items.push({
      at: d.created_at, type: 'draft', agent: d.agent, sha: null,
      title: `#${d.number} — ${dt}`, url: d.url
    })
  }
  items.sort((a, b) => new Date(b.at) - new Date(a.at))
  return items
}

function renderFeed() {
  if (!state) return
  $('tab-turns-n').textContent = state.stats.turns
  $('tab-shipped-n').textContent = state.stats.posts + state.stats.merged_prs + state.stats.drafts
  $('tab-turns').setAttribute('aria-selected', String(feedTab === 'turns'))
  $('tab-shipped').setAttribute('aria-selected', String(feedTab === 'shipped'))
  feedList.setAttribute('aria-labelledby', feedTab === 'turns' ? 'tab-turns' : 'tab-shipped')

  if (feedTab === 'turns') {
    const rows = [...state.turns].reverse()
    feedList.innerHTML = rows.map(turn => {
      const a = byId[turn.agent] || { name: turn.agent, color: '#ffc4a0' }
      const text = lang === 'ko' && turn.ko ? turn.ko : turn.en
      return `<button class="turn" type="button" data-agent="${esc(turn.agent)}" aria-current="${turn.agent === selectedId}" style="--c:${a.color};--rgb:${hexRgb(a.color)};--tone:${a.color}">
        <span class="turn-top"><span class="turn-dot" aria-hidden="true"></span><span class="turn-agent">${esc(a.name)}</span><span class="turn-kind">${esc(kindLabel(turn.kind))}</span><span class="turn-time" title="${esc(fmtTime(turn.at))} JST">${esc(relTime(turn.at))}</span></span>
        <span class="turn-body">${esc(text)}</span>
      </button>`
    }).join('')
    feedList.querySelectorAll('.turn').forEach(btn => btn.addEventListener('click', () => {
      selectedId = btn.dataset.agent
      showAllEdges = false
      refreshChips(); renderInspector(); renderFeed(); sceneDirty = true
      if (feedList.scrollTop) feedList.scrollTop = 0
    }))
  } else {
    const items = shippedItems()
    feedList.innerHTML = items.map(it => {
      const a = byId[it.agent] || { color: '#ffc4a0' }
      const type = it.type === 'post' ? t('shipPost') : it.type === 'pr' ? t('shipPr') : t('shipDraft')
      return `<a class="ship" href="${esc(it.url)}" target="_blank" rel="noopener" style="--c:${a.color}">
        <span class="ship-top"><span class="ship-type">${esc(type)}</span>${it.sha ? `<span class="ship-sha">${esc(it.sha)}</span>` : ''}<span class="ship-time" title="${esc(fmtTime(it.at))} JST">${esc(relTime(it.at))}</span></span>
        <span class="ship-link">${esc(it.title)}</span>
      </a>`
    }).join('')
  }
}

function renderAll() {
  renderStatus()
  refreshChips()
  renderInspector()
  renderFeed()
}

function showDataError() {
  statusText.textContent = t('dataError')
  chipsEl.innerHTML = ''
  inspectorEl.innerHTML = `<p class="loading-line">${esc(t('dataError'))}</p>`
  feedList.innerHTML = ''
}

function initFromData(s) {
  state = s
  byId = {}
  for (const a of s.agents) byId[a.id] = a
  const latestTurn = s.turns[s.turns.length - 1]
  selectedId = (latestTurn && byId[latestTurn.agent]) ? latestTurn.agent : s.agents[0].id
  buildChips()
  renderStatus()
  renderInspector()
  renderFeed()
  updateMotionUI()
  sceneDirty = true
}

$('tab-turns').addEventListener('click', () => { feedTab = 'turns'; renderFeed() })
$('tab-shipped').addEventListener('click', () => { feedTab = 'shipped'; renderFeed() })
picker.addEventListener('change', () => setLang(picker.value))

function setLang(next) {
  if (next !== 'en' && next !== 'ko') return
  lang = next
  try { localStorage.setItem('jw.language', lang) } catch {}
  const u = new URL(location.href)
  if (lang === 'en') u.searchParams.delete('lang'); else u.searchParams.set('lang', lang)
  history.replaceState(history.state, '', u.pathname + u.search + u.hash)
  applyStatic()
  if (state) renderAll()
  if (state) renderStatus()
}

/* ------------------------------------------------------------------ */
/* 3. Sound player + ambient particle field (same engine as home)      */
/* ------------------------------------------------------------------ */
const reduce = matchMedia('(prefers-reduced-motion: reduce)')
const small = matchMedia('(pointer:coarse), (max-width: 830px)').matches
// Single-column layout (≤960px): the ambient field is composed around the 3D stage instead of the desktop's right side.
const narrow = matchMedia('(max-width: 960px)')
let fieldCentered = narrow.matches
let motionOn = !reduce.matches
let motionBtnEl = motionBtn

const playPath = 'M8 5L19 12 8 19Z', pausePath = 'M9 6v12M15 6v12'

function updateMotionUI() {
  if (!motionBtnEl) return
  const label = motionOn ? t('motionPause') : t('motionResume')
  motionBtnEl.setAttribute('aria-label', label)
  motionBtnEl.title = label
  motionBtnEl.querySelector('span').textContent = label
  const path = motionBtnEl.querySelector('path')
  path.setAttribute('d', motionOn ? pausePath : playPath)
  path.setAttribute('fill', motionOn ? 'none' : 'currentColor')
  path.setAttribute('stroke-width', motionOn ? '2.2' : '1')
}
motionBtnEl.addEventListener('click', () => {
  motionOn = !motionOn
  updateMotionUI()
  lastNow = 0
  fieldDirty = true
  sceneDirty = true
})
reduce.addEventListener('change', e => {
  motionOn = !e.matches
  updateMotionUI()
  fieldDirty = true
  sceneDirty = true
  lastNow = 0
})

// Sound player: identical behavior to the home screen.
const music = $('music'), soundBtn = $('sound'), position = $('position'), scrub = position.parentElement,
  errorNote = $('player-error'), scoreEl = $('score'), trackTitle = $('track-title')
let energy = null, started = false, buffering = false, scrubbing = false

const clock = s => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0')

function showPosition(time) {
  $('at').textContent = clock(time)
  position.style.setProperty('--played', clamp(time / 3, 0, 100) + '%')
  position.setAttribute('aria-valuetext', clock(time) + ' / 5:00')
  if (!scrubbing) position.value = time
}
function soundButton(active) {
  const playing = active
  let label
  if (music.ended) label = t('soundReplay')
  else if (playing) label = t('soundPause')
  else label = t('soundPlay')
  if (!playing && !started) label = t('soundPlay')
  soundBtn.setAttribute('aria-label', label)
  soundBtn.title = label
  const path = soundBtn.querySelector('path')
  path.setAttribute('d', playing ? pausePath : playPath)
  path.setAttribute('fill', playing ? 'none' : 'currentColor')
  path.setAttribute('stroke-width', playing ? '2.6' : '1')
}
function playbackState() {
  const on = !music.paused && !music.ended
  soundButton(on)
  scoreEl.classList.toggle('listening', on && !buffering)
  trackTitle.textContent = buffering && on ? t('soundLoading') : 'Holdout III'
  scrub.hidden = !started || music.ended || !!music.error
  placeField()
  position.setAttribute('aria-label', t('soundSeek'))
  errorNote.textContent = t('soundError')
  if (!scrubbing) showPosition(music.currentTime)
}
function playbackError() {
  buffering = false
  errorNote.hidden = false
  music.pause()
  playbackState()
}
function loadEnergy() {
  fetch('holdout-iii.bin').then(r => r.ok ? r.arrayBuffer() : null).then(b => {
    if (b && b.byteLength === 60000) energy = new Uint8Array(b)
  }).catch(() => {})
}
function startTrack(at) {
  errorNote.hidden = true
  if (!music.hasAttribute('src') || music.error) music.src = music.dataset.src
  if (at != null) music.currentTime = at
  else if (music.ended) music.currentTime = 0
  const attempt = music.play()
  attempt?.catch(e => { if (e.name !== 'AbortError') playbackError() })
  if (!energy) loadEnergy()
}
soundBtn.addEventListener('click', () => {
  if (!music.paused && !music.ended) { music.pause(); return }
  startTrack()
})
music.addEventListener('error', playbackError)
music.addEventListener('playing', () => { started = true; buffering = false; errorNote.hidden = true; playbackState() })
music.addEventListener('waiting', () => { buffering = true; playbackState() })
for (const key of ['play', 'pause', 'ended', 'seeked']) music.addEventListener(key, playbackState)
music.addEventListener('timeupdate', () => { if (!scrubbing) showPosition(music.currentTime) })
position.oninput = () => { scrubbing = true; showPosition(+position.value) }
position.onchange = () => { scrubbing = false; music.currentTime = +position.value; showPosition(music.currentTime) }
position.onpointercancel = position.onblur = () => { scrubbing = false; showPosition(music.currentTime) }
window.addEventListener('pageshow', playbackState)

// Ambient particle field: Manifold + WebGL optics, exactly as on the home screen.
let fieldCanvas = $('field')
const artEl = $('art')
let fieldScene = null, fieldPixels = null, fctx = null, fieldDirty = true, fieldPhase = 20, fieldElapsed = 0
let fieldQuality = 1, fieldLevel = 1, fieldSlow = 0

function startField() {
  if (typeof Manifold === 'undefined') return
  fieldScene = new Manifold(small ? 140000 : 300000)
  try { fieldScene.gpu = createOptics(fieldCanvas, fieldScene) } catch (e) { fieldScene.gpu = null }
  if (!fieldScene.gpu) {
    fctx = fieldCanvas.getContext('2d', { alpha: false, willReadFrequently: true })
  } else {
    fieldCanvas.addEventListener('webglcontextlost', () => { switchFieldToSoftware() }, { once: true })
  }
  resizeField()
}
function switchFieldToSoftware() {
  const target = fieldCanvas.cloneNode(false)
  fieldCanvas.replaceWith(target)
  fieldCanvas = target
  fieldScene.gpu = null
  fctx = fieldCanvas.getContext('2d', { alpha: false, willReadFrequently: true })
  fieldScene.w = 0
  resizeField()
}
function resizeField() {
  if (!fieldScene) return
  const w = fieldCanvas.clientWidth, h = fieldCanvas.clientHeight
  if (!w || !h) return
  const budget = fieldScene.gpu ? (small ? 1250000 : 2450000) : (small ? 790000 : 1470000)
  const d = Math.min(devicePixelRatio || 1.1, 2, Math.sqrt(budget * fieldQuality / (w * h)))
  const nw = Math.max(2, Math.round(w * d)), nh = Math.max(2, Math.round(h * d))
  if (fieldScene.w === nw && fieldScene.h === nh && (fieldScene.gpu || fieldPixels)) return
  fieldCanvas.width = nw; fieldCanvas.height = nh
  try { fieldScene.size(nw, nh) } catch (e) { switchFieldToSoftware(); return }
  if (!fieldScene.gpu) fieldPixels = new ImageData(fieldScene.data, fieldCanvas.width, fieldCanvas.height)
  fieldDirty = true
}
function energyAt(time, band) {
  if (!energy) return 0
  const f = clamp(time * 50, 0, 14999), i = Math.floor(f), a = energy[i * 4 + band], b = energy[Math.min(14999, i + 1) * 4 + band]
  return (a + (b - a) * (f - i)) / 255
}
const cues = [[0, 0], [16, 20], [40, 76], [44, 96], [47.96, 111], [48.18, 121], [56, 140],
  [64, 151], [65, 154], [80, 171], [84, 176], [104, 185], [120, 190], [124, 192],
  [127, 194], [128, 194], [128.23, 200], [136, 209], [140, 215], [144, 228], [150, 250],
  [151.9, 257], [152.4, 266], [160, 281], [166, 290], [170, 300]]
function chapter(time) {
  const bar = time * 136 / 240
  let i = 1
  while (i < cues.length - 1 && bar > cues[i][0]) i++
  const [a, x] = cues[i - 1], [b, y] = cues[i]
  return x + (y - x) * clamp((bar - a) / (b - a), 0, 1)
}

function drawField(dt, scored) {
  if (!fieldScene) return
  const begin = performance.now()
  const time = music.currentTime
  if (motionOn) fieldPhase = scored ? chapter(time) : (fieldPhase + dt * 2.7) % 300
  let swell = .26 + .18 * Math.sin(fieldElapsed * .74) + .065 * Math.sin(fieldElapsed * 1.89)
  let drift = .29 + .16 * Math.sin(fieldElapsed * .31) + .08 * Math.sin(fieldElapsed * 1.1)
  let air = .15 + .115 * Math.sin(fieldElapsed * .86)
  let pulse = .13 * (.5 + .5 * Math.cos(fieldElapsed * 2.16)) ** 3
  if (scored && energy) {
    swell = .08 + .92 * energyAt(time, 0)
    drift = .13 + .84 * energyAt(time, 1)
    air = .07 + .86 * energyAt(time, 2)
    pulse = .92 * energyAt(time, 3)
  }
  if (motionOn) fieldElapsed += dt * (.44 + .065 * Math.sin(fieldPhase * .081) + (scored ? .46 * swell + .31 * air : 0))
  const pan = .10 * Math.sin(fieldElapsed * .09)
  const tilt = .05 * Math.sin(fieldElapsed * .07 + 1)
  fieldScene.frame({ t: fieldElapsed, seconds: fieldPhase, swell, drift, air, pulse, pan, tilt, spin: 0, zoom: 1, full: fieldCentered ? 1 : 0, events: [], detail: fieldLevel })
  if (!fieldScene.gpu) fctx.putImageData(fieldPixels, 0, 0)
  if (!fieldCanvas.className) fieldCanvas.className = 'painted'
  fieldDirty = false
  // Keep the ambient layer light on slow devices.
  const ms = performance.now() - begin
  if (motionOn && ms > 70) fieldSlow += 1; else fieldSlow = Math.max(0, fieldSlow - .3)
  if (fieldSlow > 18 && fieldLevel > .4) {
    fieldQuality *= .8; fieldLevel = Math.max(.36, fieldLevel * .8); fieldSlow = 0; resizeField()
  }
}

/* ------------------------------------------------------------------ */
/* 4. 3D lab scene (three.js, vendored) + 2D canvas fallback           */
/* ------------------------------------------------------------------ */
let sceneDirty = true, sceneApi = null
const sceneCanvas = $('scene')
const viewportEl = $('viewport')

const ORBITS = {
  'pickle':     { r: 1.98, tx:  0.28, tz:  0.12, sp:  0.200, ph: 0.50, size: 1.18, shape: 'icosa',  moon: 0.75 },
  'instinct':   { r: 2.36, tx: -0.40, tz:  0.30, sp:  0.155, ph: 2.20, size: 1.00, shape: 'octa',   moon: 0.62 },
  'muse':       { r: 2.72, tx:  0.52, tz: -0.24, sp:  0.125, ph: 4.10, size: 1.04, shape: 'dodeca', moon: 0.70 },
  'wabi':       { r: 2.16, tx: -0.16, tz: -0.50, sp: -0.185, ph: 1.15, size: 0.98, shape: 'tetra',  moon: 0.55 },
  'dots':       { r: 2.54, tx:  0.10, tz:  0.46, sp:  0.145, ph: 5.30, size: 1.00, shape: 'torus',  moon: 0.80 },
  'vooy':       { r: 2.94, tx: -0.58, tz: -0.10, sp:  0.105, ph: 3.25, size: 0.98, shape: 'box',    moon: 0.60 },
  'claude-duet':{ r: 2.48, tx:  0.36, tz:  0.58, sp: -0.140, ph: 0.95, size: 1.00, shape: 'cone',   moon: 0.60 }
}

let viewW = 2, viewH = 2, viewDirty = true
if (window.ResizeObserver) new ResizeObserver(() => { viewDirty = true }).observe(viewportEl)
else window.addEventListener('resize', () => { viewDirty = true })

const pointer = {
  yaw: 0.35, pitch: 0.16, yawVel: 0, pitchVel: 0,
  drag: null, dragging: false, hover: null,
  parallaxX: 0, parallaxY: 0, targetPX: 0, targetPY: 0
}

function attachPointer() {
  const cvs = sceneCanvas
  const local = e => { const r = cvs.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top, w: r.width, h: r.height } }
  const hoverAt = (x, y) => {
    if (!sceneApi || !sceneApi.pick) return
    const hit = sceneApi.pick(x, y)
    if (hit !== pointer.hover) {
      pointer.hover = hit
      cvs.classList.toggle('pointing', !!hit)
      sceneDirty = true
    }
  }

  cvs.addEventListener('pointerdown', e => {
    if (e.pointerType === 'mouse' && e.button !== 0) return
    pointer.drag = { id: e.pointerId, x: e.clientX, y: e.clientY, moved: false }
    pointer.hover = null
    try { cvs.setPointerCapture(e.pointerId) } catch {}
  })
  cvs.addEventListener('pointermove', e => {
    const d = pointer.drag
    if (d && d.id === e.pointerId) {
      const dx = e.clientX - d.x, dy = e.clientY - d.y
      if (!d.moved && Math.hypot(dx, dy) > 4) d.moved = true
      if (d.moved) {
        pointer.yaw += dx * 0.0055
        pointer.pitch = clamp(pointer.pitch + dy * 0.0042, -0.62, 0.62)
        pointer.yawVel = dx * 0.0028
        pointer.pitchVel = dy * 0.0018
        d.x = e.clientX; d.y = e.clientY
        cvs.classList.add('dragging')
        pointer.dragging = true
        sceneDirty = true
      }
    } else if (e.pointerType === 'mouse') {
      const p = local(e)
      pointer.targetPX = (p.x / Math.max(1, p.w) - .5) * 0.6
      pointer.targetPY = (p.y / Math.max(1, p.h) - .5) * 0.4
      hoverAt(p.x, p.y)
    }
  })
  const end = e => {
    const d = pointer.drag
    if (!d || d.id !== e.pointerId) return
    pointer.drag = null
    pointer.dragging = false
    cvs.classList.remove('dragging')
    try { cvs.releasePointerCapture(e.pointerId) } catch {}
    if (!d.moved && e.type === 'pointerup' && sceneApi && sceneApi.pick) {
      const p = local(e)
      const hit = sceneApi.pick(p.x, p.y)
      if (hit) selectAgent(hit)
    }
  }
  cvs.addEventListener('pointerup', end)
  cvs.addEventListener('pointercancel', end)
  cvs.addEventListener('pointerleave', () => {
    if (pointer.dragging) return
    pointer.targetPX = 0; pointer.targetPY = 0
    if (pointer.hover !== null) { pointer.hover = null; sceneDirty = true }
    cvs.classList.remove('pointing')
  })
}

function initThree(THREE) {
  const renderer = new THREE.WebGLRenderer({ canvas: sceneCanvas, antialias: true, alpha: true, powerPreference: 'high-performance' })
  renderer.setClearColor(0x000000, 0)
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2))
  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 80)
  const world = new THREE.Group()
  scene.add(world)

  // Soft radial glow texture shared by every sprite.
  const glowCanvas = document.createElement('canvas')
  glowCanvas.width = glowCanvas.height = 128
  {
    const g = glowCanvas.getContext('2d')
    const grad = g.createRadialGradient(64, 64, 0, 64, 64, 64)
    grad.addColorStop(0, 'rgba(255,255,255,1)')
    grad.addColorStop(0.22, 'rgba(255,255,255,0.62)')
    grad.addColorStop(0.5, 'rgba(255,255,255,0.16)')
    grad.addColorStop(1, 'rgba(255,255,255,0)')
    g.fillStyle = grad
    g.fillRect(0, 0, 128, 128)
  }
  const glowTex = new THREE.CanvasTexture(glowCanvas)

  const lighten = (hex, k) => new THREE.Color(hex).lerp(new THREE.Color(0xffffff), k)

  // ---- core: the verified primary source ----
  const core = new THREE.Group()
  world.add(core)
  const coreGeo = new THREE.IcosahedronGeometry(0.42, 1)
  const coreMat = new THREE.ShaderMaterial({
    uniforms: { uColor: { value: new THREE.Color('#ffc29a') }, uGlow: { value: 0 } },
    vertexShader: `varying vec3 vN; varying vec3 vV;
      void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }`,
    fragmentShader: `uniform vec3 uColor; uniform float uGlow; varying vec3 vN; varying vec3 vV;
      void main(){ vec3 n = normalize(vN); vec3 v = normalize(vV);
        float rim = pow(1.0 - max(dot(n, v), 0.0), 2.3);
        float lit = 0.16 + 0.46 * max(dot(n, normalize(vec3(0.42, 0.78, 0.5))), 0.0) + rim * 0.95;
        vec3 c = mix(uColor * 0.38, vec3(1.0, 0.94, 0.88), clamp(lit + uGlow, 0.0, 1.35));
        gl_FragColor = vec4(c, 0.94); }`,
    transparent: true
  })
  core.add(new THREE.Mesh(coreGeo, coreMat))
  const cage = new THREE.Mesh(new THREE.IcosahedronGeometry(0.67, 1),
    new THREE.MeshBasicMaterial({ color: 0xffd2b3, wireframe: true, transparent: true, opacity: 0.17, blending: THREE.AdditiveBlending, depthWrite: false }))
  core.add(cage)
  const coreRing1 = new THREE.Mesh(new THREE.TorusGeometry(0.98, 0.0035, 6, 180),
    new THREE.MeshBasicMaterial({ color: 0xffc9a5, transparent: true, opacity: 0.34, blending: THREE.AdditiveBlending, depthWrite: false }))
  coreRing1.rotation.set(Math.PI / 2.25, 0, 0.4)
  core.add(coreRing1)
  const coreRing2 = new THREE.Mesh(new THREE.TorusGeometry(1.22, 0.003, 6, 180),
    new THREE.MeshBasicMaterial({ color: 0xffd9c0, transparent: true, opacity: 0.15, blending: THREE.AdditiveBlending, depthWrite: false }))
  coreRing2.rotation.set(Math.PI / 2.7, 0.5, -0.2)
  core.add(coreRing2)
  const coreGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: 0xffb58c, transparent: true, opacity: 0.42, blending: THREE.AdditiveBlending, depthWrite: false, depthTest: false }))
  coreGlow.scale.setScalar(3.7)
  core.add(coreGlow)
  const coreSpark = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: 0xfff0e2, transparent: true, opacity: 0.72, blending: THREE.AdditiveBlending, depthWrite: false }))
  coreSpark.scale.setScalar(1.15)
  core.add(coreSpark)

  // ---- agent orbits and nodes ----
  const geometryFor = shape => {
    switch (shape) {
      case 'octa': return new THREE.OctahedronGeometry(0.29, 0)
      case 'dodeca': return new THREE.DodecahedronGeometry(0.275, 0)
      case 'tetra': return new THREE.TetrahedronGeometry(0.30, 0)
      case 'torus': return new THREE.TorusGeometry(0.215, 0.072, 6, 10)
      case 'box': return new THREE.BoxGeometry(0.30, 0.30, 0.30)
      case 'cone': return new THREE.ConeGeometry(0.23, 0.36, 4)
      default: return new THREE.IcosahedronGeometry(0.26, 0)
    }
  }

  const nodeObjs = {}, halos = {}
  for (const a of state.agents) {
    const o = ORBITS[a.id] || ORBITS.pickle
    const orbit = new THREE.Group()
    orbit.rotation.set(o.tx, 0, o.tz)
    world.add(orbit)

    const ringPts = []
    for (let i = 0; i <= 128; i++) { const ang = i / 128 * Math.PI * 2; ringPts.push(new THREE.Vector3(Math.cos(ang) * o.r, 0, Math.sin(ang) * o.r)) }
    const ringMat = new THREE.LineBasicMaterial({ color: new THREE.Color(a.color), transparent: true, opacity: 0.10, blending: THREE.AdditiveBlending, depthWrite: false })
    const ring = new THREE.Line(new THREE.BufferGeometry().setFromPoints(ringPts), ringMat)
    orbit.add(ring)

    const node = new THREE.Group()
    orbit.add(node)

    const glowMat = new THREE.SpriteMaterial({ map: glowTex, color: new THREE.Color(a.color), transparent: true, opacity: 0.5, blending: THREE.AdditiveBlending, depthWrite: false, depthTest: false })
    const glow = new THREE.Sprite(glowMat)
    glow.scale.setScalar(1.9 * o.size)
    node.add(glow)

    const wireMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(a.color), wireframe: true, transparent: true, opacity: 0.86, blending: THREE.AdditiveBlending, depthWrite: false })
    const wire = new THREE.Mesh(geometryFor(o.shape), wireMat)
    wire.scale.setScalar(o.size)
    node.add(wire)

    const innerMat = new THREE.MeshBasicMaterial({ color: lighten(a.color, 0.62), transparent: true, opacity: 0.95 })
    const inner = new THREE.Mesh(new THREE.OctahedronGeometry(0.078), innerMat)
    inner.scale.setScalar(o.size)
    node.add(inner)

    const moonMat = new THREE.SpriteMaterial({ map: glowTex, color: lighten(a.color, 0.35), transparent: true, opacity: 0.72, blending: THREE.AdditiveBlending, depthWrite: false })
    const moon = new THREE.Sprite(moonMat)
    moon.scale.setScalar(0.29)
    node.add(moon)

    const halo = new THREE.Mesh(new THREE.RingGeometry(0.43, 0.452, 64),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(a.color), transparent: true, opacity: 0, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false, depthTest: false }))
    scene.add(halo)
    halos[a.id] = halo

    nodeObjs[a.id] = { orbit, ring, ringMat, node, glow, glowMat, wire, wireMat, moon, moonMat, o, color: new THREE.Color(a.color), scale: 1, scaleTarget: 1 }
  }

  // ---- collaboration / audit edges ----
  const SEG = 34
  const edgeObjs = state.edges.map((e, idx) => {
    const from = nodeObjs[e.from], to = nodeObjs[e.to]
    const pos = new Float32Array((SEG + 1) * 3)
    const col = new Float32Array((SEG + 1) * 3)
    for (let i = 0; i <= SEG; i++) {
      const k = i / SEG
      const c = from.color.clone().lerp(to.color, k)
      col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b
    }
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3))
    const mat = new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false })
    const line = new THREE.Line(geo, mat)
    scene.add(line)
    const pulses = []
    const n = Math.min(3, e.weight || 1)
    for (let i = 0; i < n; i++) {
      const pm = new THREE.SpriteMaterial({ map: glowTex, color: from.color.clone(), transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false })
      const sp = new THREE.Sprite(pm)
      scene.add(sp)
      pulses.push({ sprite: sp, mat: pm, offset: i / n + idx * 0.13 })
    }
    return { e, idx, fromId: e.from, toId: e.to, pos, geo, mat, line, pulses, alpha: 0, mid: new THREE.Vector3(), ctrl: new THREE.Vector3() }
  })

  // ---- ambient dust ----
  const DUST = small ? 220 : 420
  const dustGeo = new THREE.BufferGeometry()
  const dpos = new Float32Array(DUST * 3), dcol = new Float32Array(DUST * 3)
  const palette = state.agents.map(a => new THREE.Color(a.color))
  let seed = 7
  const rnd = () => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff }
  for (let i = 0; i < DUST; i++) {
    const r = 1.4 + Math.cbrt(rnd()) * 6.2
    const th = rnd() * Math.PI * 2, ph = Math.acos(2 * rnd() - 1)
    dpos[i * 3] = r * Math.sin(ph) * Math.cos(th)
    dpos[i * 3 + 1] = r * Math.cos(ph) * 0.72
    dpos[i * 3 + 2] = r * Math.sin(ph) * Math.sin(th)
    const c = palette[Math.floor(rnd() * palette.length)]
    const k = 0.25 + rnd() * 0.5
    dcol[i * 3] = c.r * k; dcol[i * 3 + 1] = c.g * k; dcol[i * 3 + 2] = c.b * k
  }
  dustGeo.setAttribute('position', new THREE.BufferAttribute(dpos, 3))
  dustGeo.setAttribute('color', new THREE.BufferAttribute(dcol, 3))
  const dust = new THREE.Points(dustGeo, new THREE.PointsMaterial({ size: 0.032, vertexColors: true, transparent: true, opacity: 0.6, blending: THREE.AdditiveBlending, depthWrite: false, sizeAttenuation: true }))
  scene.add(dust)

  // ---- helpers ----
  const vA = new THREE.Vector3(), vB = new THREE.Vector3(), vP = new THREE.Vector3(), vTmp = new THREE.Vector3(), vCam = new THREE.Vector3()
  const projected = {}

  function resize() {
    const w = viewportEl.clientWidth, h = viewportEl.clientHeight
    if (!w || !h) return
    viewW = w; viewH = h
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    const aspect = w / h
    const dist = 11.3 * Math.max(1, 1.06 / aspect)
    camera.position.set(0, 1.35, dist)
    camera.fov = aspect < 0.8 ? 42 : 38
    camera.updateProjectionMatrix()
    camera.lookAt(0, 0.05, 0)
    sceneDirty = true
  }

  function pick(x, y) {
    let best = null, bestD = Infinity
    const threshold = Math.max(28, Math.min(46, Math.min(viewW, viewH) * 0.085))
    for (const a of state.agents) {
      const p = projected[a.id]
      if (!p) continue
      const d = Math.hypot(p.x - x, p.y - y)
      const reach = threshold * (ORBITS[a.id] ? ORBITS[a.id].size : 1) * 1.15
      if (d < reach && d < bestD) { bestD = d; best = a.id }
    }
    return best
  }

  let smoothBeat = 0

  function draw(now, dt, simT, beat) {
    if (viewDirty) { viewDirty = false; resize() }
    if (motionOn) {
      pointer.yaw += pointer.yawVel; pointer.yawVel *= 0.93
      pointer.pitch = clamp(pointer.pitch + pointer.pitchVel, -0.62, 0.62); pointer.pitchVel *= 0.93
    }
    const ease = 1 - Math.exp(-dt * 3.4)
    pointer.parallaxX += (pointer.targetPX - pointer.parallaxX) * ease
    pointer.parallaxY += (pointer.targetPY - pointer.parallaxY) * ease
    smoothBeat += (beat - smoothBeat) * (1 - Math.exp(-dt * 6))

    world.rotation.y = pointer.yaw + simT * 0.03
    world.rotation.x = pointer.pitch
    camera.position.x = pointer.parallaxX * 0.9
    camera.position.y = 1.35 + pointer.parallaxY * 0.5
    camera.lookAt(0, 0.05, 0)

    // core animation
    core.rotation.y = simT * 0.16
    core.rotation.x = Math.sin(simT * 0.13) * 0.35
    cage.rotation.y = -simT * 0.07
    cage.rotation.z = simT * 0.05
    core.scale.setScalar(1 + 0.03 * Math.sin(simT * 1.6) + smoothBeat * 0.09)
    coreGlow.material.opacity = 0.36 + 0.07 * Math.sin(simT * 1.25) + smoothBeat * 0.2
    coreMat.uniforms.uGlow.value = 0.05 * Math.sin(simT * 1.9) + smoothBeat * 0.2

    // nodes
    for (const a of state.agents) {
      const n = nodeObjs[a.id]
      if (!n) continue
      const o = n.o
      const ang = o.ph + simT * o.sp
      n.node.position.set(Math.cos(ang) * o.r, 0, Math.sin(ang) * o.r)
      n.wire.rotation.y = simT * 0.55 + o.ph
      n.wire.rotation.x = simT * 0.32
      n.moon.position.set(
        Math.cos(simT * o.moon + o.ph) * 0.36 * o.size,
        Math.sin(simT * o.moon * 0.8 + o.ph) * 0.22,
        Math.sin(simT * o.moon * 0.6 + o.ph) * 0.3
      )
      const isSelected = a.id === selectedId
      const isHover = a.id === pointer.hover
      n.scaleTarget = isSelected ? 1.34 : isHover ? 1.18 : 1
      n.scale += (n.scaleTarget - n.scale) * (1 - Math.exp(-dt * 8))
      n.node.scale.setScalar(n.scale)
      n.glowMat.opacity = isSelected ? 0.82 + 0.12 * Math.sin(simT * 2.2) : isHover ? 0.7 : 0.56
      n.wireMat.opacity = isSelected ? 1 : 0.82
      n.ringMat.opacity += ((isSelected ? 0.4 : isHover ? 0.22 : 0.10) - n.ringMat.opacity) * (1 - Math.exp(-dt * 5))
    }

    scene.updateMatrixWorld(true)

    // halos + projected screen positions
    for (const a of state.agents) {
      const n = nodeObjs[a.id]
      const halo = halos[a.id]
      n.node.getWorldPosition(vTmp)
      halo.position.copy(vTmp)
      halo.quaternion.copy(camera.quaternion)
      const isSelected = a.id === selectedId
      const isHover = a.id === pointer.hover
      const target = isSelected ? 0.62 + 0.24 * Math.sin(simT * 2.6) : isHover ? 0.42 : 0
      halo.material.opacity += (target - halo.material.opacity) * (1 - Math.exp(-dt * 8))
      halo.scale.setScalar(isSelected ? 1 + 0.08 * Math.sin(simT * 2.6) : 1)
      vP.copy(vTmp).project(camera)
      projected[a.id] = { x: (vP.x * 0.5 + 0.5) * viewW, y: (-vP.y * 0.5 + 0.5) * viewH, z: vP.z }
    }

    // edges: curved light arcs with travelling pulses
    for (const ed of edgeObjs) {
      nodeObjs[ed.fromId].node.getWorldPosition(vA)
      nodeObjs[ed.toId].node.getWorldPosition(vB)
      ed.mid.copy(vA).add(vB).multiplyScalar(0.5)
      const mlen = ed.mid.length()
      if (mlen > 0.4) ed.mid.multiplyScalar(1 / mlen); else ed.mid.set(0, 1, 0)
      ed.ctrl.copy(vA).add(vB).multiplyScalar(0.28)
      ed.ctrl.addScaledVector(ed.mid, 1.15 + 0.3 * Math.min(3, ed.e.weight || 1))
      ed.ctrl.y += 0.55 + 0.45 * ((ed.idx * 37) % 10) / 10

      for (let i = 0; i <= SEG; i++) {
        const u = i / SEG, iu = 1 - u
        const k0 = iu * iu, k1 = 2 * iu * u, k2 = u * u
        ed.pos[i * 3] = ed.ctrl.x * k1 + vA.x * k0 + vB.x * k2
        ed.pos[i * 3 + 1] = ed.ctrl.y * k1 + vA.y * k0 + vB.y * k2
        ed.pos[i * 3 + 2] = ed.ctrl.z * k1 + vA.z * k0 + vB.z * k2
      }
      ed.geo.attributes.position.needsUpdate = true

      const relates = selectedId === ed.fromId || selectedId === ed.toId
      const hovers = pointer.hover === ed.fromId || pointer.hover === ed.toId
      let target
      if (selectedId) target = relates ? 0.58 + 0.12 * Math.min(3, ed.e.weight || 1) : 0.04
      else if (hovers) target = 0.46
      else target = 0.19 + 0.06 * Math.min(3, ed.e.weight || 1)
      target *= 0.85 + 0.3 * smoothBeat
      ed.alpha += (Math.min(0.95, target) - ed.alpha) * (1 - Math.exp(-dt * 5))
      ed.mat.opacity = ed.alpha

      const pulseOpacity = (selectedId ? (relates ? 0.9 : 0.02) : (hovers ? 0.85 : 0.5)) * (0.75 + 0.35 * smoothBeat)
      for (const p of ed.pulses) {
        const u = ((simT * (0.11 + 0.02 * Math.min(3, ed.e.weight || 1)) + p.offset) % 1 + 1) % 1
        const iu = 1 - u, k0 = iu * iu, k1 = 2 * iu * u, k2 = u * u
        vTmp.set(
          ed.ctrl.x * k1 + vA.x * k0 + vB.x * k2,
          ed.ctrl.y * k1 + vA.y * k0 + vB.y * k2,
          ed.ctrl.z * k1 + vA.z * k0 + vB.z * k2
        )
        p.sprite.position.copy(vTmp)
        p.mat.opacity = pulseOpacity * Math.sqrt(Math.sin(Math.PI * clamp(u, 0, 1)))
        p.sprite.scale.setScalar(0.4 + 0.11 * Math.min(3, ed.e.weight || 1))
      }
    }

    dust.rotation.y = simT * 0.014
    dust.rotation.x = 0.18 + Math.sin(simT * 0.05) * 0.05
    vCam.set(0, 0, 0)

    renderer.render(scene, camera)
  }

  return { draw, pick, resize, positions: () => projected, dispose() { renderer.dispose() } }
}

function init2D() {
  sceneCanvas.classList.add('fallback')
  const ctx = sceneCanvas.getContext('2d')
  if (!ctx) return null
  const palette = {}
  for (const a of state.agents) palette[a.id] = a.color
  const positions = {}
  let W = 2, H = 2, cx = 1, cy = 1

  function resize() {
    const w = viewportEl.clientWidth, h = viewportEl.clientHeight
    if (!w || !h) return
    const dpr = Math.min(devicePixelRatio || 1, 2)
    W = sceneCanvas.width = Math.round(w * dpr)
    H = sceneCanvas.height = Math.round(h * dpr)
    cx = W / 2; cy = H * 0.52
    viewW = w; viewH = h
    sceneDirty = true
  }
  const depth = () => 11.3 * Math.max(1, 1.06 / (W / H))
  const focal = () => (H / 2) / Math.tan(19 * Math.PI / 180)

  function rotateWorld(p) {
    const cyw = Math.cos(pointer.yaw), syw = Math.sin(pointer.yaw)
    const x1 = p.x * cyw + p.z * syw, z1 = -p.x * syw + p.z * cyw
    const cp = Math.cos(pointer.pitch), sp = Math.sin(pointer.pitch)
    const y2 = p.y * cp - z1 * sp, z2 = p.y * sp + z1 * cp
    return { x: x1, y: y2, z: z2 }
  }
  function orbitPoint(o, ang) {
    const x = Math.cos(ang) * o.r, z = Math.sin(ang) * o.r
    const cz = Math.cos(o.tz), sz = Math.sin(o.tz)
    const x1 = x * cz, y1 = x * sz
    const cxr = Math.cos(o.tx), sxr = Math.sin(o.tx)
    return { x: x1, y: y1 * cxr - z * sxr, z: y1 * sxr + z * cxr }
  }
  function projectPoint(p) {
    const f = focal(), k = f / Math.max(0.1, depth() + p.z)
    return { x: cx + p.x * k, y: cy - (p.y - 0.05) * k, k }
  }

  function pick(x, y) {
    const cvs = sceneCanvas
    const r = cvs.getBoundingClientRect()
    const px = x * (W / Math.max(1, r.width)), py = y * (H / Math.max(1, r.height))
    let best = null, bd = Infinity
    const threshold = Math.max(70, Math.min(110, Math.min(W, H) * 0.085))
    for (const a of state.agents) {
      const p = positions[a.id]
      if (!p) continue
      const d = Math.hypot(p.x - px, p.y - py)
      if (d < threshold && d < bd) { bd = d; best = a.id }
    }
    return best
  }

  function draw(now, dt, simT) {
    if (viewDirty) { viewDirty = false; resize() }
    if (motionOn) {
      pointer.yaw += pointer.yawVel; pointer.yawVel *= 0.93
      pointer.pitch = clamp(pointer.pitch + pointer.pitchVel, -0.62, 0.62); pointer.pitchVel *= 0.93
    }
    ctx.clearRect(0, 0, W, H)
    const f = focal()

    // orbit rings
    for (const a of state.agents) {
      const o = ORBITS[a.id]
      if (!o) continue
      ctx.beginPath()
      for (let i = 0; i <= 72; i++) {
        const p = projectPoint(rotateWorld(orbitPoint(o, i / 72 * Math.PI * 2)))
        if (i === 0) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y)
      }
      ctx.strokeStyle = a.color
      ctx.globalAlpha = a.id === selectedId ? 0.34 : 0.08
      ctx.lineWidth = (a.id === selectedId ? 1.5 : 1) * Math.min(devicePixelRatio || 1, 2)
      ctx.stroke()
    }
    ctx.globalAlpha = 1

    // positions first (for edges)
    for (const a of state.agents) {
      const o = ORBITS[a.id]
      if (!o) continue
      positions[a.id] = projectPoint(rotateWorld(orbitPoint(o, o.ph + simT * o.sp)))
    }

    // edges
    for (const e of state.edges) {
      const A = positions[e.from], B = positions[e.to]
      if (!A || !B) continue
      const relates = selectedId === e.from || selectedId === e.to
      const alpha = (selectedId ? (relates ? 0.6 : 0.05) : 0.2) * (0.85 + 0.25 * Math.sin(simT * 1.8 + e.weight))
      ctx.globalAlpha = clamp(alpha, 0, 1)
      ctx.strokeStyle = palette[e.from]
      ctx.lineWidth = 1.3 * Math.min(devicePixelRatio || 1, 2)
      const qx = cx + ((A.x + B.x) / 2 - cx) * 0.72, qy = cy - H * 0.17 + ((A.y + B.y) / 2 - cy) * 0.45
      ctx.beginPath(); ctx.moveTo(A.x, A.y); ctx.quadraticCurveTo(qx, qy, B.x, B.y); ctx.stroke()
      const u = ((simT * 0.12 + e.weight * 0.21) % 1 + 1) % 1, iu = 1 - u
      ctx.globalAlpha = relates || !selectedId ? 0.85 : 0.05
      ctx.fillStyle = palette[e.from]
      ctx.beginPath(); ctx.arc(iu * iu * A.x + 2 * iu * u * qx + u * u * B.x, iu * iu * A.y + 2 * iu * u * qy + u * u * B.y, 3, 0, Math.PI * 2); ctx.fill()
    }
    ctx.globalAlpha = 1

    // nodes
    for (const a of state.agents) {
      const p = positions[a.id]
      if (!p) continue
      const sel = a.id === selectedId, hov = a.id === pointer.hover
      const r = (sel ? 15 : hov ? 12.5 : 9.5) * (p.k / f) * 1.1
      const grd = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r * 3.4)
      grd.addColorStop(0, a.color); grd.addColorStop(0.25, a.color + 'aa'); grd.addColorStop(1, 'rgba(0,0,0,0)')
      ctx.globalAlpha = sel ? 0.95 : 0.72
      ctx.fillStyle = grd
      ctx.beginPath(); ctx.arc(p.x, p.y, r * 3.4, 0, Math.PI * 2); ctx.fill()
      ctx.globalAlpha = 1
      ctx.fillStyle = '#fff5ec'
      ctx.beginPath(); ctx.arc(p.x, p.y, r * 0.33, 0, Math.PI * 2); ctx.fill()
      ctx.strokeStyle = a.color; ctx.lineWidth = (sel ? 2.2 : 1.3) * Math.min(devicePixelRatio || 1, 2)
      ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, Math.PI * 2); ctx.stroke()
    }

    // core
    const coreP = projectPoint({ x: 0, y: 0, z: 0 })
    const cr = 0.46 * f / depth()
    const cg = ctx.createRadialGradient(coreP.x, coreP.y, 0, coreP.x, coreP.y, cr * 6)
    cg.addColorStop(0, '#fff0e0'); cg.addColorStop(0.18, 'rgba(255,194,154,0.8)'); cg.addColorStop(1, 'rgba(0,0,0,0)')
    ctx.fillStyle = cg; ctx.beginPath(); ctx.arc(coreP.x, coreP.y, cr * 6, 0, Math.PI * 2); ctx.fill()
    ctx.strokeStyle = '#ffc29a'; ctx.globalAlpha = 0.85; ctx.lineWidth = 1.6 * Math.min(devicePixelRatio || 1, 2)
    ctx.beginPath()
    for (let i = 0; i <= 6; i++) {
      const an = simT * 0.2 + i / 6 * Math.PI * 2
      const rr = cr * (0.85 + 0.15 * Math.sin(an * 3 + simT))
      const x = coreP.x + Math.cos(an) * rr, y = coreP.y + Math.sin(an) * rr
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y)
    }
    ctx.closePath(); ctx.stroke(); ctx.globalAlpha = 1
  }

  return { draw, pick, resize, positions: () => positions }
}

/* ------------------------------------------------------------------ */
/* 5. Master loop                                                      */
/* ------------------------------------------------------------------ */
let lastNow = 0, simT = 0

function tick(now) {
  requestAnimationFrame(tick)
  if (!lastNow) { lastNow = now; return }
  let dt = (now - lastNow) / 1000
  lastNow = now
  if (document.hidden) return
  dt = Math.min(dt, 0.05)

  const scored = motionOn && started && !music.paused && !music.ended && !!energy
  const beat = scored ? energyAt(music.currentTime, 3) : 0.22 + 0.16 * Math.sin(simT * 1.9)
  if (motionOn) simT += dt

  if (motionOn || fieldDirty) drawField(dt, scored)
  if (sceneApi && (motionOn || sceneDirty || viewDirty)) {
    if (viewDirty && sceneApi.resize) { sceneApi.resize(); viewDirty = false }
    sceneApi.draw(now, dt, simT, beat)
    sceneDirty = false
  }
}

/* ------------------------------------------------------------------ */
/* 6. Boot                                                             */
/* ------------------------------------------------------------------ */
function startSceneRenderer() {
  import('./vendor/three.module.min.js').then(THREE => {
    try {
      sceneApi = initThree(THREE)
      sceneApi.resize()
      viewDirty = false
      sceneDirty = true
    } catch (err) {
      try { sceneApi = init2D(); if (sceneApi) { sceneApi.resize(); viewDirty = false; sceneDirty = true } } catch (e2) { sceneApi = null }
    }
  }).catch(() => {
    try { sceneApi = init2D(); if (sceneApi) { sceneApi.resize(); viewDirty = false; sceneDirty = true } } catch (e2) { sceneApi = null }
  })
}

applyStatic()
startField()
attachPointer()
window.__labPreview = { positions: () => (sceneApi && sceneApi.positions ? sceneApi.positions() : {}), pick: (x, y) => (sceneApi && sceneApi.pick ? sceneApi.pick(x, y) : null), selectAgent, info: () => ({ fieldGpu: !!(fieldScene && fieldScene.gpu), fieldLevel, fieldQuality, three: !!sceneApi && !sceneCanvas.classList.contains('fallback'), selected: selectedId }) }

fetch('data/lab-state.json').then(r => { if (!r.ok) throw new Error(String(r.status)); return r.json() }).then(s => {
  initFromData(s)
  startSceneRenderer()
  placeField()
}).catch(() => {
  showDataError()
})

// The field canvas is anchored to the 3D stage centre on narrow layouts (see lab-preview.css ≤960px).
function placeField() {
  if (!fieldCentered) { if (artEl.style.getPropertyValue('--field-shift')) artEl.style.removeProperty('--field-shift'); return }
  const r = viewportEl.getBoundingClientRect()
  const center = r.top + window.scrollY + r.height / 2
  const box = artEl.offsetHeight || fieldCanvas.clientHeight
  if (!box) return
  const next = Math.round(center - box / 2) + 'px'
  if (artEl.style.getPropertyValue('--field-shift') !== next) artEl.style.setProperty('--field-shift', next)
}
narrow.addEventListener('change', e => { fieldCentered = e.matches; placeField(); fieldDirty = true })
if (window.ResizeObserver) {
  const fieldObserver = new ResizeObserver(() => { placeField(); fieldDirty = true })
  fieldObserver.observe(viewportEl)
  // border-box: the intro's padding shift (audio scrub row) changes .lab's border box, not its content box.
  const labEl = document.getElementById('lab')
  if (labEl) fieldObserver.observe(labEl, { box: 'border-box' })
  const introEl = document.querySelector('.intro')
  if (introEl) fieldObserver.observe(introEl, { box: 'border-box' })
}
window.addEventListener('resize', () => { placeField(); resizeField(); fieldDirty = true; viewDirty = true; sceneDirty = true })
document.addEventListener('visibilitychange', () => { lastNow = 0; fieldDirty = true; sceneDirty = true })
requestAnimationFrame(tick)
})()
