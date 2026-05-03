const COLORS = [
  '#C0392B','#E74C3C','#F39C12','#F1C40F',
  '#2ECC71','#1ABC9C','#3498DB','#9B59B6',
  '#FF6B6B','#FFD93D','#6BCB77','#4D96FF','#FF9F43','#EE5A24',
]

function rnd(min, max) { return min + Math.random() * (max - min) }
function pick(arr) { return arr[Math.floor(rnd(0, arr.length))] }
function raf2(fn) { requestAnimationFrame(() => requestAnimationFrame(fn)) }

// ─────────────────────────────────────────────────────────────────────────────
// SHOCKWAVE  — fires on every set check
// ─────────────────────────────────────────────────────────────────────────────
export function triggerShockwave(el, accentColor) {
  const rect = el.getBoundingClientRect()
  const cx = rect.left + rect.width / 2
  const cy = rect.top + rect.height / 2
  const diag = Math.sqrt(window.innerWidth ** 2 + window.innerHeight ** 2) * 2.4

  const wrap = document.createElement('div')
  wrap.style.cssText = 'position:fixed;inset:0;z-index:99990;pointer-events:none;overflow:hidden;'
  document.body.appendChild(wrap)

  // ── 6 concentric shockwave rings, each slightly delayed ──
  for (let i = 0; i < 6; i++) {
    const ring = document.createElement('div')
    const thickness = Math.max(2, (6 - i) * 6)
    const dur = 600 + i * 70
    const delay = i * 50
    const ringColor = i === 0 ? accentColor : i % 2 === 0 ? accentColor : pick(COLORS)
    ring.style.cssText = `
      position:fixed;
      left:${cx}px; top:${cy}px;
      width:${diag}px; height:${diag}px;
      border-radius:50%;
      border:${thickness}px solid ${ringColor};
      opacity:${(0.9 - i * 0.12).toFixed(2)};
      animation:shockwave-ring ${dur}ms ease-out ${delay}ms forwards;
    `
    wrap.appendChild(ring)
  }

  // ── Full-screen color flash ──
  const flash = document.createElement('div')
  flash.style.cssText = `
    position:fixed;inset:0;
    background:${accentColor};
    opacity:0;
    animation:screen-flash 320ms ease-out 20ms forwards;
  `
  wrap.appendChild(flash)

  // ── 36 particles ──
  for (let i = 0; i < 36; i++) {
    const angle = (i / 36) * Math.PI * 2 + rnd(-0.25, 0.25)
    const dist = rnd(90, 260)
    const size = rnd(5, 16)
    const color = i < 3 ? accentColor : pick(COLORS)
    const isCircle = Math.random() > 0.35
    const dur = rnd(420, 780)
    const delay = rnd(0, 55)
    const rot = rnd(-450, 450)
    const p = document.createElement('div')
    p.style.cssText = `
      position:fixed;
      left:${cx - size / 2}px; top:${cy - size / 2}px;
      width:${size}px; height:${isCircle ? size : size * rnd(0.25, 2.2)}px;
      background:${color};
      border-radius:${isCircle ? '50%' : rnd(1, 4) + 'px'};
      animation:particle-fly ${dur}ms ease-out ${delay}ms forwards;
      --dx:${Math.cos(angle) * dist}px;
      --dy:${Math.sin(angle) * dist}px;
      --rot:${rot}deg;
    `
    wrap.appendChild(p)
  }

  // ── Two quick ripple rings right at the checkbox ──
  for (let i = 0; i < 2; i++) {
    const ripple = document.createElement('div')
    ripple.style.cssText = `
      position:fixed;
      left:${cx - 18}px; top:${cy - 18}px;
      width:36px; height:36px;
      border-radius:50%;
      border:${3 - i}px solid ${i === 0 ? accentColor : pick(COLORS)};
      transform-origin:center;
      animation:ripple-out ${480 + i * 100}ms ease-out ${i * 80}ms forwards;
    `
    wrap.appendChild(ripple)
  }

  // ── Shake the entire app ──
  const root = document.getElementById('root')
  if (root) {
    root.style.animation = 'screen-shake 520ms ease-out'
    setTimeout(() => { root.style.animation = '' }, 540)
  }

  setTimeout(() => { if (wrap.parentNode) document.body.removeChild(wrap) }, 1000)
}

// ─────────────────────────────────────────────────────────────────────────────
// MELT → VOID → REBIRTH  — fires when the entire workout is complete
// ─────────────────────────────────────────────────────────────────────────────
let meltActive = false

export function triggerMeltRebirth(color, day, weekName) {
  if (meltActive) return
  meltActive = true

  const root = document.getElementById('root')
  if (!root) { meltActive = false; return }

  // ─ 1. MELT the page ─
  root.style.transformOrigin = 'center bottom'
  root.style.animation = 'melt-down 1000ms cubic-bezier(0.55,0,0.95,0.45) forwards'

  // ─ 2. Void overlay fades in behind the melt ─
  const overlay = document.createElement('div')
  overlay.style.cssText = `
    position:fixed;inset:0;z-index:99970;
    background:#0A0806;
    opacity:0;
    transition:opacity 300ms ease;
  `
  document.body.appendChild(overlay)

  setTimeout(() => { overlay.style.opacity = '1' }, 600)

  // ─ 3. Silence in the void ─

  // ─ 4. A single point of color ignites at center ─
  setTimeout(() => {
    const cx = window.innerWidth / 2
    const cy = window.innerHeight / 2
    const maxDim = Math.sqrt(window.innerWidth ** 2 + window.innerHeight ** 2) * 2.6

    const orb = document.createElement('div')
    orb.style.cssText = `
      position:absolute;
      left:${cx}px; top:${cy}px;
      width:4px; height:4px;
      border-radius:50%;
      background:${color};
      transform:translate(-50%,-50%);
      transition:width 520ms cubic-bezier(0.9,0,1,0.6), height 520ms cubic-bezier(0.9,0,1,0.6);
      z-index:1;
    `
    overlay.appendChild(orb)
    raf2(() => {
      orb.style.width = maxDim + 'px'
      orb.style.height = maxDim + 'px'
    })
  }, 1100)

  // ─ 5. FLASH — cream explosion ─
  setTimeout(() => {
    overlay.style.transition = 'background 80ms ease'
    overlay.style.background = '#F5F0E8'
    setTimeout(() => {
      overlay.style.transition = 'background 400ms ease'
      overlay.style.background = '#0A0806'
    }, 120)
  }, 1620)

  // ─ 6. REBIRTH — content appears ─
  setTimeout(() => {
    _buildRebirth(overlay, color, day, weekName, () => {
      // ─ 7. EXIT ─
      meltActive = false
      overlay.style.transition = 'opacity 500ms ease'
      overlay.style.opacity = '0'
      setTimeout(() => {
        if (overlay.parentNode) document.body.removeChild(overlay)
        root.style.animation = 'page-return 750ms cubic-bezier(0.34,1.15,0.64,1) forwards'
        setTimeout(() => { root.style.animation = '' }, 800)
      }, 520)
    })
  }, 1820)
}

function _buildRebirth(overlay, color, day, weekName, onClose) {
  // Confetti layer
  const confettiLayer = document.createElement('div')
  confettiLayer.style.cssText = 'position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:2;'
  overlay.appendChild(confettiLayer)
  _spawnConfetti(confettiLayer, color)

  // Content layer
  const content = document.createElement('div')
  content.style.cssText = `
    position:absolute;inset:0;z-index:10;
    display:flex;flex-direction:column;
    align-items:center;justify-content:center;
    gap:0;
  `
  overlay.appendChild(content)

  // Helper: create animated text element
  function txt(text, cssBase, animName, delay) {
    const el = document.createElement('div')
    el.style.cssText = `
      font-family:-apple-system,BlinkMacSystemFont,'Helvetica Neue',sans-serif;
      text-align:center;
      ${cssBase}
      opacity:0;
      animation:${animName} 750ms cubic-bezier(0.34,1.2,0.64,1) ${delay}ms forwards;
    `
    el.textContent = text
    content.appendChild(el)
    return el
  }

  // "THE COMEBACK" — crashes from top
  txt('The Comeback', `
    font-size:clamp(22px,4.5vw,56px);
    font-weight:800;
    letter-spacing:-0.02em;
    color:${color};
    text-transform:uppercase;
    line-height:1;
    margin-bottom:6px;
  `, 'crash-from-top', 0)

  // Giant day number — surges from below
  txt(String(day).padStart(2, '0'), `
    font-size:clamp(110px,24vw,260px);
    font-weight:800;
    letter-spacing:-0.07em;
    color:#F5F0E8;
    line-height:0.82;
  `, 'surge-from-below', 80)

  // "DONE." — stamps in
  txt('DONE.', `
    font-size:clamp(16px,3.2vw,42px);
    font-weight:800;
    letter-spacing:0.18em;
    color:rgba(245,240,232,0.38);
    text-transform:uppercase;
    margin-top:4px;
  `, 'stamp-in', 200)

  // Week subtitle — fades up
  txt(weekName.toUpperCase() + ' — COMPLETE', `
    font-size:clamp(10px,1.4vw,15px);
    font-weight:700;
    letter-spacing:0.14em;
    color:rgba(245,240,232,0.3);
    text-transform:uppercase;
    margin-top:28px;
  `, 'fade-rise', 550)

  // Close button
  const btn = document.createElement('button')
  btn.style.cssText = `
    position:absolute;
    bottom:max(60px, env(safe-area-inset-bottom,0px) + 40px);
    left:50%;
    transform:translateX(-50%) translateY(30px);
    opacity:0;
    background:${color};
    color:#fff;
    border:none;
    border-radius:10px;
    padding:16px 52px;
    min-height:50px;
    font-family:-apple-system,BlinkMacSystemFont,'Helvetica Neue',sans-serif;
    font-size:13px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;
    cursor:pointer;
    animation:fade-rise 500ms ease-out 800ms forwards;
    z-index:11;
  `
  btn.textContent = 'Continue'
  overlay.appendChild(btn)

  const autoTimer = setTimeout(onClose, 6500)
  btn.onclick = () => { clearTimeout(autoTimer); onClose() }
}

function _spawnConfetti(wrap, accentColor) {
  const colors = [
    accentColor, '#F1C40F','#E74C3C','#3498DB','#2ECC71',
    '#9B59B6','#FF6B6B','#FFD93D','#6BCB77','#4D96FF','#FF9F43','#EE5A24',
  ]
  for (let i = 0; i < 160; i++) {
    const c = document.createElement('div')
    const size = rnd(6, 17)
    const isCircle = Math.random() > 0.5
    c.style.cssText = `
      position:absolute;
      left:${rnd(0, 100)}vw;
      top:-20px;
      width:${size}px;
      height:${isCircle ? size : size * rnd(0.25, 0.65)}px;
      background:${pick(colors)};
      border-radius:${isCircle ? '50%' : '2px'};
      animation:confetti-fall ${rnd(1800, 3600)}ms ease-in ${rnd(0, 1600)}ms forwards;
      --spin:${rnd(-720, 720)}deg;
      --drift:${rnd(-160, 160)}px;
    `
    wrap.appendChild(c)
  }
}
