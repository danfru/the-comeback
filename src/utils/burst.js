const COLORS = [
  '#C0392B', '#E74C3C', '#F39C12', '#F1C40F',
  '#2ECC71', '#1ABC9C', '#3498DB', '#9B59B6',
  '#FF6B6B', '#FFD93D', '#6BCB77', '#4D96FF',
]

function rnd(min, max) { return min + Math.random() * (max - min) }

export function triggerBurst(el, accentColor) {
  const rect = el.getBoundingClientRect()
  const cx = rect.left + rect.width / 2
  const cy = rect.top + rect.height / 2

  const wrap = document.createElement('div')
  wrap.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;pointer-events:none;z-index:99999;overflow:hidden;'
  document.body.appendChild(wrap)

  const count = 22
  for (let i = 0; i < count; i++) {
    const angle = (i / count) * Math.PI * 2 + rnd(-0.3, 0.3)
    const dist = rnd(55, 130)
    const dx = Math.cos(angle) * dist
    const dy = Math.sin(angle) * dist
    const size = rnd(5, 13)
    const color = i === 0 ? accentColor : COLORS[Math.floor(Math.random() * COLORS.length)]
    const isCircle = Math.random() > 0.4
    const rot = rnd(-300, 300)
    const dur = rnd(400, 650)
    const delay = rnd(0, 80)

    const p = document.createElement('div')
    p.style.cssText = `
      position:fixed;
      left:${cx - size / 2}px;
      top:${cy - size / 2}px;
      width:${size}px;
      height:${isCircle ? size : size * rnd(0.4, 1.8)}px;
      background:${color};
      border-radius:${isCircle ? '50%' : rnd(1, 4) + 'px'};
      pointer-events:none;
      animation: particle-fly ${dur}ms ease-out ${delay}ms forwards;
      --dx: ${dx}px;
      --dy: ${dy}px;
      --rot: ${rot}deg;
    `
    wrap.appendChild(p)
  }

  // Ripple ring
  const ring = document.createElement('div')
  ring.style.cssText = `
    position:fixed;
    left:${cx - 20}px;
    top:${cy - 20}px;
    width:40px;height:40px;
    border-radius:50%;
    border:3px solid ${accentColor};
    pointer-events:none;
    animation: ripple-out 500ms ease-out forwards;
    transform-origin: center;
  `
  wrap.appendChild(ring)

  const ring2 = document.createElement('div')
  ring2.style.cssText = `
    position:fixed;
    left:${cx - 20}px;
    top:${cy - 20}px;
    width:40px;height:40px;
    border-radius:50%;
    border:2px solid ${COLORS[Math.floor(Math.random() * COLORS.length)]};
    pointer-events:none;
    animation: ripple-out 600ms ease-out 80ms forwards;
    transform-origin: center;
  `
  wrap.appendChild(ring2)

  setTimeout(() => { if (wrap.parentNode) document.body.removeChild(wrap) }, 800)
}

export function triggerDayComplete(color) {
  const wrap = document.createElement('div')
  wrap.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;pointer-events:none;z-index:99998;overflow:hidden;'
  document.body.appendChild(wrap)

  // 120 confetti pieces
  const confettiColors = [
    color, '#F1C40F', '#E74C3C', '#3498DB', '#2ECC71',
    '#9B59B6', '#FF6B6B', '#FFD93D', '#6BCB77', '#4D96FF', '#FF9F43', '#EE5A24',
  ]

  for (let i = 0; i < 120; i++) {
    const c = document.createElement('div')
    const x = rnd(0, 100)
    const size = rnd(6, 14)
    const colr = confettiColors[Math.floor(Math.random() * confettiColors.length)]
    const dur = rnd(1600, 3200)
    const delay = rnd(0, 1200)
    const spin = rnd(-720, 720)
    const drift = rnd(-120, 120)
    const isCircle = Math.random() > 0.55
    const isRect = !isCircle && Math.random() > 0.5

    c.style.cssText = `
      position:fixed;
      left:${x}vw;
      top:-20px;
      width:${size}px;
      height:${isRect ? size * rnd(0.3, 0.6) : size}px;
      background:${colr};
      border-radius:${isCircle ? '50%' : '2px'};
      pointer-events:none;
      animation: confetti-fall ${dur}ms ease-in ${delay}ms forwards;
      --spin: ${spin}deg;
      --drift: ${drift}px;
    `
    wrap.appendChild(c)
  }

  // Stars / flashes at random positions
  for (let i = 0; i < 14; i++) {
    const star = document.createElement('div')
    const sx = rnd(-40, 40) + 'px'
    const sy = rnd(-40, 40) + 'px'
    const ex = rnd(-120, 120) + 'px'
    const ey = rnd(-120, 120) + 'px'
    const x = rnd(10, 90)
    const y = rnd(10, 80)
    const size = rnd(8, 22)
    const colr = confettiColors[Math.floor(Math.random() * confettiColors.length)]
    const dur = rnd(600, 1000)
    const delay = rnd(0, 600)

    star.style.cssText = `
      position:fixed;
      left:${x}vw;
      top:${y}vh;
      width:${size}px;height:${size}px;
      background:${colr};
      border-radius:50%;
      pointer-events:none;
      animation: star-spin ${dur}ms ease-out ${delay}ms forwards;
      --sx:${sx};--sy:${sy};--ex:${ex};--ey:${ey};
    `
    wrap.appendChild(star)
  }

  setTimeout(() => { if (wrap.parentNode) document.body.removeChild(wrap) }, 4500)
}
