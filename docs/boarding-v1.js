// Runs independently of Three.js, including on a cold module cache.
;(() => {
  const panel = document.getElementById('departure')
  const el = (selector) => panel.querySelector(selector)
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
  const listeners = new AbortController()
  const on = (node, type, fn) => node.addEventListener(type, fn, { signal: listeners.signal })
  let frame,
    closing = false
  function leave() {
    if (!panel.isConnected) return
    cancelAnimationFrame(frame)
    clearTimeout(deadline)
    listeners.abort()
    panel.close()
    panel.remove()
  }
  // A stalled worker, failed script or lost context must never lock the page.
  const deadline = setTimeout(leave, 15000)
  panel.showModal()
  on(panel, 'cancel', (e) => e.preventDefault())
  const ship = el('.shuttle'),
    preview = el('.shuttle img')
  const bar = el('.track'),
    fill = el('.charge'),
    number = el('.telemetry b')
  const message = el('[role=status]'),
    curtain = el('.crossing')
  const stages = [
    'Initializing GameLink…',
    'Establishing connection…',
    'Preparing flight systems…',
    'Calibrating instruments…',
    'Preparing atmospheric entry…',
    'Passing through clouds…',
    'Mapping Pixel City…',
    'Lighting up the skyline…',
    'Starting the trains…',
    'Approaching the harbor…',
    'Ready for landing',
  ]
  // The modal, brand and input lock are in place before the 3D module loads.
  let target = 4,
    progress = 0,
    previous = -1,
    last = performance.now()
  let px = 0,
    py = 0,
    x = 0,
    y = 0
  on(panel, 'prepared', ({ detail }) => {
    target = Math.min(100, target + detail)
  })
  const paint = (canvas) => {
    const ctx = canvas.getContext('2d')
    return (x, y, w, h, color) => {
      ctx.fillStyle = color
      ctx.fillRect(x, y, w, h)
    }
  }
  // Paint the layered waterfront once at sprite resolution. Only the train
  // and cloud transforms need to change while the city is on screen.
  function waterfront() {
    const city = el('.skyline')
    const w = (city.width = Math.min(1200, Math.round((400 * innerWidth) / innerHeight)))
    city.height = 168
    const rect = paint(city)
    let seed = 5
    const rand = (n) => {
      seed = (seed * 16807) % 2147483647
      return Math.floor((seed / 2147483647) * n)
    }
    for (let layer = 0; layer < 2; layer++) {
      for (let i = 0; i < w; i += 5) {
        const top = 68 + layer * 14 + Math.floor(Math.cos(i * 0.035) * 12) + rand(6)
        rect(i, top, 5, 112 - top, layer ? '#4ba1c1' : '#86cddc')
      }
    }
    const facades = [
      ['#ffb967', '#cf6554', '#fff1a5'],
      ['#70e2ea', '#2369a5', '#e2fffa'],
      ['#fff1d3', '#ce7e70', '#ff804c'],
      ['#6199d9', '#324e90', '#ffdc7a'],
      ['#ff8564', '#a64760', '#ffe695'],
    ]
    const ink = '#183967'
    for (let layer = 0; layer < 2; layer++) {
      for (let i = -5; i < w;) {
        const width = 10 + rand(14),
          height = layer ? 13 + rand(34) : 28 + rand(58)
        const top = 103 - height
        const [wall, shade, trim] = facades[rand(facades.length)]
        if (!layer && rand(3) === 0) {
          rect(i + 4, top - 12, 1, 10, ink)
          rect(i + 4, top - 13, 1, 1, '#ff6440')
        }
        rect(i + 2, top - 4, 6, 4, shade)
        rect(i, top, width, height, ink)
        rect(i + 1, top + 1, width - 2, height - 1, wall)
        rect(i + 1, top + 1, 4, height - 1, shade)
        rect(i, top, width, 2, trim)
        for (let j = 6; j < width - 2; j += 4)
          for (let k = top + 5; k < 100; k += 5) rect(i + j, k, 2, 3, rand(4) ? ink : '#ffed8e')
        i += width + rand(3)
      }
    }
    // Harbor landmarks: observation wheel, trees and the striped lighthouse.
    const cx = Math.floor(w * 0.21)
    for (let i = 0; i < 180; i++) {
      const a = (i * Math.PI) / 90
      const dx = Math.round(Math.cos(a) * 29),
        dy = Math.round(Math.sin(a) * 29)
      if (i % 15 === 0) {
        for (let j = 0; j < 29; j++)
          rect(cx + Math.round((dx * j) / 29), 68 + Math.round((dy * j) / 29), 1, 1, '#fff1dc')
      }
      rect(cx + dx, 68 + dy, 2, 2, '#ed4141')
    }
    for (let i = 0; i < 12; i++) {
      const dx = Math.round(Math.cos((i * Math.PI) / 6) * 29),
        dy = Math.round(Math.sin((i * Math.PI) / 6) * 29)
      rect(cx + dx - 2, 68 + dy, 6, 5, ink)
      rect(cx + dx - 1, 68 + dy, 4, 3, '#ffce49')
    }
    for (let i = 0; i < 34; i++) {
      rect(cx - (i >> 2), 68 + i, 3, 1, 'white')
      rect(cx + (i >> 2), 68 + i, 3, 1, 'white')
    }
    rect(cx - 2, 66, 6, 6, '#fd5238')
    for (let i = -2; i < w; i += 5) {
      const top = 90 + rand(9)
      rect(i, top, 7, 104 - top, '#176f67')
      rect(i, top, 5, 5, '#65c749')
      rect(i, top, 4, 2, '#c0ea64')
    }
    const light = Math.floor(w * 0.83)
    rect(light, 63, 13, 40, ink)
    for (let i = 0; i < 5; i++) rect(light + 1, 64 + 8 * i, 11, 8, i % 2 ? '#fd4434' : '#fff6cf')
    rect(light - 2, 61, 17, 3, ink)
    rect(light + 2, 54, 9, 7, '#ffec67')
    rect(light, 51, 13, 3, '#ef5226')
    rect(light + 3, 49, 7, 2, '#ef5226')
    rect(0, 103, w, 65, '#19adc9')
    rect(0, 103, w, 3, '#ffdc86')
    for (let i = 0; i < w; i++)
      rect(rand(w), 106 + rand(62), 1 + rand(14), 1, ['#76edf0', '#267eaf', '#fff3b1'][rand(3)])
    for (let i = 0; i < w; i += 38) {
      rect(i, 130, 9, 38, ink)
      rect(i + 5, 132, 3, 36, '#6084a4')
      rect(i - 3, 134, 15, 4, ink)
    }
    rect(0, 129, w, 6, ink)
    rect(0, 130, w, 2, '#f6ac60')
    rect(0, 133, w, 1, '#5283a7')
  }
  function sprites() {
    const train = paint(el('.express'))
    for (let i = 0; i < 176; i += 44) {
      train(i, 11, 44, 3, '#1e3363')
      train(i, 2, 42, 10, '#ff5430')
      train(i + 2, 0, 38, 2, '#fff2b4')
      train(i, 8, 42, 2, '#fff6c7')
      for (let j = 2; j < 40; j += 6) {
        train(i + j, 3, 4, 4, '#182f58')
        train(i + j, 3, 4, 1, '#65caff')
      }
    }
    train(172, 5, 4, 6, '#ffdd45')
    for (const [left, top] of [
      [-9, 21],
      [61, 10],
      [77, 35],
      [-7, 61],
      [68, 62],
    ]) {
      const c = document.createElement('canvas')
      c.width = 90
      c.height = 22
      const rect = paint(c)
      for (let j = 0; j < 2; j++)
        for (const [x, y, w] of [
          [0, 15, 90],
          [12, 11, 55],
          [23, 5, 23],
          [29, 1, 12],
          [56, 8, 17],
        ])
          rect(x, y + 3 - j * 3, w, 19 - y, j ? '#fff6e5' : '#acd6f1')
      c.style.cssText = `left:${left}%;top:${top}%;animation-delay:${-top % 14}s`
      el('.puffs').append(c)
    }
  }
  function pixelShip() {
    const c = el('.shuttle canvas')
    if (!preview.naturalWidth) return
    const ctx = c.getContext('2d')
    ctx.imageSmoothingQuality = 'high'
    ctx.drawImage(preview, 0, 0, c.width, c.height)
    // Limit the sprite to the same palette as the train and harbor.
    const image = ctx.getImageData(0, 0, c.width, c.height)
    const pixels = image.data
    for (let i = 0; i < pixels.length; i += 4) {
      const [r, g, b, alpha] = pixels.subarray(i, i + 4)
      if (alpha < 85) pixels[i + 3] = 0
      else {
        const color =
          r > b + 36
            ? [255, 114, 42]
            : g > r + 60
              ? [92, 247, 255]
              : g > 175
                ? [255, 250, 226]
                : g > 110
                  ? [130, 190, 237]
                  : g > 72
                    ? [58, 104, 167]
                    : [18, 41, 87]
        pixels.set(color, i)
        pixels[i + 3] = 255
      }
    }
    ctx.putImageData(image, 0, 0)
  }
  if (preview.complete) pixelShip()
  else on(preview, 'load', pixelShip)
  const stars = el('.starlight')
  stars.width = 960
  stars.height = 540
  const dot = paint(stars)
  for (let i = 0; i < 460; i++) {
    const a = Math.floor(Math.random() * 960),
      b = Math.floor(Math.random() * 540)
    dot(a, b, 1, 1, i % 3 ? '#b4deff55' : '#b4deffb0')
    if (i % 37 === 0) {
      dot(a - 1, b, 3, 1, '#78e7ff80')
      dot(a, b - 1, 1, 3, '#ddffffb0')
    }
  }
  const horizon = el('.horizon')
  function aim(e) {
    if (reduced) return
    px = e.clientX / innerWidth - 0.5
    py = e.clientY / innerHeight - 0.5
    stars.style.transform = `translate(${px * 24}px,${py * 20}px)`
    horizon.style.transform = `translate(${px * -14}px,${py * -12}px)`
  }
  on(panel, 'pointermove', aim)
  on(panel, 'pointerdown', (e) => {
    aim(e)
    if (reduced || panel.getElementsByClassName('ripple').length >= 4) return
    const ring = document.createElement('i')
    ring.className = 'ripple'
    ring.style.cssText = `left:${e.clientX}px;top:${e.clientY}px`
    panel.append(ring)
    ring.onanimationend = () => ring.remove()
  })
  on(window, 'resize', waterfront)
  sprites()
  waterfront()
  function tick(now) {
    const dt = Math.max(0, Math.min(64, now - last))
    if (dt < 14) {
      frame = requestAnimationFrame(tick)
      return
    }
    last = now
    // Ease between completed milestones. Never run ahead of the work.
    progress = Math.min(target, progress + dt * (reduced ? 0.17 : 0.032))
    const value = Math.floor(progress)
    if (value !== previous) {
      if (previous < 18 && value >= 18 && !reduced) {
        for (let i = 0; i < 3; i++) {
          const cloud = new Image()
          cloud.alt = ''
          cloud.decoding = 'async'
          cloud.src = `./bank${i}.webp`
          curtain.append(cloud)
        }
      }
      if (previous < 50 && value >= 50) {
        panel.classList.add('retro')
        el('.flight-mode span').textContent = 'Dumb Mode'
      }
      if (Math.floor(previous / 10) !== Math.floor(value / 10))
        message.textContent = stages[Math.floor(value / 10)]
      number.textContent = value + '%'
      bar.setAttribute('aria-valuenow', value)
      previous = value
    }
    fill.style.clipPath = `inset(0 ${100 - progress}% 0 0)`
    if (!reduced) {
      x += (px - x) * dt * 0.006
      y += (py - y) * dt * 0.006
      ship.style.transform = `translate3d(${26 + progress * 0.48 + x * 9}vw,${Math.sin(now * 0.002) * 1.4 + y * 8}vh,0)`
      const fade = 1 - Math.abs(progress - 50) / 8
      curtain.style.visibility = fade > 0 ? 'visible' : 'hidden'
      if (fade > 0) {
        curtain.style.opacity = Math.min(1, fade * 1.4)
        for (let i = 0; i < curtain.children.length; i++) {
          const img = curtain.children[i]
          img.style.transform = `translate(${i === 0 ? -73 : i === 1 ? -28 : -50}%,${(50 - progress) * 6 - 55 + i * 14}%)`
        }
      }
    }
    if (value === 100 && !closing) {
      closing = true
      setTimeout(
        () => {
          panel.classList.add('arrived')
          setTimeout(leave, reduced ? 0 : 360)
        },
        reduced ? 0 : 210,
      )
    } else if (!closing) frame = requestAnimationFrame(tick)
  }
  frame = requestAnimationFrame(tick)
})()
