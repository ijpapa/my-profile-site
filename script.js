// ==========================================
// 타이핑 효과
// ==========================================
const roles = [
  'AI Ready Data Architect',
  'Data Modeling Expert',
  'SQL Specialist',
  '데이터 아키텍트',
]
let roleIndex = 0, charIndex = 0, isDeleting = false
const typingEl = document.getElementById('typing-text')

function typeEffect() {
  const current = roles[roleIndex]
  if (isDeleting) {
    typingEl.textContent = current.substring(0, charIndex - 1)
    charIndex--
  } else {
    typingEl.textContent = current.substring(0, charIndex + 1)
    charIndex++
  }
  let delay = isDeleting ? 60 : 110
  if (!isDeleting && charIndex === current.length) {
    delay = 2000
    isDeleting = true
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false
    roleIndex = (roleIndex + 1) % roles.length
    delay = 400
  }
  setTimeout(typeEffect, delay)
}
typeEffect()

// ==========================================
// 네비게이션
// ==========================================
const navbar = document.getElementById('navbar')
window.addEventListener('scroll', () => navbar.classList.toggle('scrolled', window.scrollY > 50))

const hamburger = document.getElementById('hamburger')
const mobileMenu = document.getElementById('mobile-menu')
hamburger.addEventListener('click', () => mobileMenu.classList.toggle('hidden'))
document.querySelectorAll('.mobile-nav-link').forEach(link =>
  link.addEventListener('click', () => mobileMenu.classList.add('hidden'))
)

// 스크롤 진입 애니메이션
const fadeObserver = new IntersectionObserver(
  entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
  { threshold: 0.12 }
)
document.querySelectorAll('.fade-in').forEach(el => fadeObserver.observe(el))

// 활성 네비게이션 링크
const sections = document.querySelectorAll('section[id]')
const navLinks = document.querySelectorAll('.nav-link')
window.addEventListener('scroll', () => {
  let current = ''
  sections.forEach(s => { if (window.scrollY >= s.offsetTop - 100) current = s.id })
  navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${current}`))
})

// 스무스 스크롤
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    e.preventDefault()
    const target = document.querySelector(a.getAttribute('href'))
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' })
  })
})

// ==========================================
// Hero 파티클 배경
// ==========================================
function initHeroParticles() {
  const canvas = document.getElementById('hero-canvas')
  if (!canvas) return
  const ctx = canvas.getContext('2d')
  let pts = []

  function resize() {
    canvas.width = canvas.offsetWidth
    canvas.height = canvas.offsetHeight
    pts = Array.from({ length: 48 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.22,
      vy: (Math.random() - 0.5) * 0.22,
      r: Math.random() * 1.6 + 0.5,
      a: Math.random() * 0.28 + 0.07,
    }))
  }

  resize()
  window.addEventListener('resize', resize)

  ;(function draw() {
    const w = canvas.width, h = canvas.height
    ctx.clearRect(0, 0, w, h)

    pts.forEach(p => {
      p.x = (p.x + p.vx + w) % w
      p.y = (p.y + p.vy + h) % h
    })

    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        const dx = pts[i].x - pts[j].x
        const dy = pts[i].y - pts[j].y
        const d = Math.hypot(dx, dy)
        if (d < 150) {
          ctx.beginPath()
          ctx.moveTo(pts[i].x, pts[i].y)
          ctx.lineTo(pts[j].x, pts[j].y)
          ctx.strokeStyle = `rgba(139,92,246,${(1 - d / 150) * 0.11})`
          ctx.lineWidth = 0.5
          ctx.stroke()
        }
      }
    }

    pts.forEach(p => {
      ctx.beginPath()
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
      ctx.fillStyle = `rgba(139,92,246,${p.a})`
      ctx.fill()
    })

    requestAnimationFrame(draw)
  })()
}

// ==========================================
// 스킬 네트워크 그래프 (Obsidian 스타일)
// ==========================================
function initNetworkGraph() {
  const canvas = document.getElementById('network-canvas')
  if (!canvas) return
  const ctx = canvas.getContext('2d')

  // 노드 정의 (level: 0=중심, 1=주요, 2=세부)
  const nodeData = [
    // 중심
    { label: 'ijpapa',            level: 0, angle: 0,   r: 0,    size: 16, color: '#a855f7', hoverColor: '#c084fc' },
    // 주요 스킬
    { label: 'SQL',               level: 1, angle: 50,  r: 0.30, size: 11, color: '#818cf8', hoverColor: '#a5b4fc' },
    { label: 'Data Modeling',    level: 1, angle: 145, r: 0.29, size: 11, color: '#818cf8', hoverColor: '#a5b4fc' },
    { label: 'AI Ready',         level: 1, angle: 240, r: 0.30, size: 11, color: '#818cf8', hoverColor: '#a5b4fc' },
    { label: 'Data Architect',   level: 1, angle: 340, r: 0.29, size: 11, color: '#818cf8', hoverColor: '#a5b4fc' },
    // 개인 노드
    { label: '40대 아빠',        level: 1, angle: 193, r: 0.22, size: 9,  color: '#34d399', hoverColor: '#6ee7b7' },
    { label: 'AI 시대',          level: 1, angle: 292, r: 0.22, size: 9,  color: '#34d399', hoverColor: '#6ee7b7' },
    // SQL 세부
    { label: 'SELECT / JOIN',    level: 2, angle: 18,  r: 0.56, size: 7,  color: '#94a3b8', hoverColor: '#f1f5f9' },
    { label: '집계 함수',        level: 2, angle: 48,  r: 0.60, size: 7,  color: '#94a3b8', hoverColor: '#f1f5f9' },
    { label: '성능 최적화',      level: 2, angle: 74,  r: 0.56, size: 7,  color: '#94a3b8', hoverColor: '#f1f5f9' },
    { label: '서브쿼리',         level: 2, angle: 32,  r: 0.64, size: 7,  color: '#94a3b8', hoverColor: '#f1f5f9' },
    // Data Modeling 세부
    { label: 'ERD 설계',         level: 2, angle: 115, r: 0.56, size: 7,  color: '#94a3b8', hoverColor: '#f1f5f9' },
    { label: '정규화',           level: 2, angle: 145, r: 0.60, size: 7,  color: '#94a3b8', hoverColor: '#f1f5f9' },
    { label: '스키마 설계',      level: 2, angle: 174, r: 0.56, size: 7,  color: '#94a3b8', hoverColor: '#f1f5f9' },
    // AI Ready 세부
    { label: '데이터 파이프라인', level: 2, angle: 212, r: 0.57, size: 7, color: '#94a3b8', hoverColor: '#f1f5f9' },
    { label: 'ETL',              level: 2, angle: 240, r: 0.60, size: 7,  color: '#94a3b8', hoverColor: '#f1f5f9' },
    { label: '데이터 웨어하우스', level: 2, angle: 267, r: 0.57, size: 7, color: '#94a3b8', hoverColor: '#f1f5f9' },
    // Data Architect 세부
    { label: 'MDM',              level: 2, angle: 308, r: 0.57, size: 7,  color: '#94a3b8', hoverColor: '#f1f5f9' },
    { label: '데이터 인사이트',  level: 2, angle: 340, r: 0.60, size: 7,  color: '#94a3b8', hoverColor: '#f1f5f9' },
    { label: '분석 설계',        level: 2, angle: 366, r: 0.57, size: 7,  color: '#94a3b8', hoverColor: '#f1f5f9' },
  ]

  // 엣지 (배열 인덱스 기준)
  const edges = [
    [0,1],[0,2],[0,3],[0,4],[0,5],[0,6],
    [1,7],[1,8],[1,9],[1,10],
    [2,11],[2,12],[2,13],
    [3,14],[3,15],[3,16],
    [4,17],[4,18],[4,19],
    [1,2],[3,4],
  ]

  let nodes = []
  let mouse = { x: -9999, y: -9999 }
  let shockwaves = []  // { node, progress, maxR, rgb }

  function buildNodes() {
    const w = canvas.offsetWidth, h = canvas.offsetHeight
    const cx = w / 2, cy = h / 2
    const rMax = Math.min(w, h) * 0.46

    nodes = nodeData.map(d => {
      const rad = (d.angle * Math.PI) / 180
      const bx = cx + Math.cos(rad) * d.r * rMax
      const by = cy + Math.sin(rad) * d.r * rMax
      return {
        ...d,
        x: bx, y: by, bx, by,
        phase: Math.random() * Math.PI * 2,
        speed: 0.20 + Math.random() * 0.18,
        amp: d.level === 0 ? 0 : (d.level === 1 ? 5 : 9),
        hovered: false,
      }
    })
  }

  function resize() {
    canvas.width = canvas.offsetWidth
    canvas.height = canvas.offsetHeight
    buildNodes()
  }

  resize()
  window.addEventListener('resize', resize)

  canvas.addEventListener('mousemove', e => {
    const rect = canvas.getBoundingClientRect()
    mouse.x = e.clientX - rect.left
    mouse.y = e.clientY - rect.top
    const hit = nodes.some(n => Math.hypot(mouse.x - n.x, mouse.y - n.y) < n.size + 10)
    canvas.style.cursor = hit ? 'pointer' : 'default'
  })

  canvas.addEventListener('mouseleave', () => {
    mouse.x = -9999; mouse.y = -9999
    canvas.style.cursor = 'default'
  })

  canvas.addEventListener('click', e => {
    const rect = canvas.getBoundingClientRect()
    const mx = e.clientX - rect.left, my = e.clientY - rect.top
    nodes.forEach(n => {
      if (Math.hypot(mx - n.x, my - n.y) < n.size + 10) {
        const rgb = n.color === '#34d399' ? '52,211,153' : '139,92,246'
        // 3겹 파동 — 각각 다른 딜레이와 최대 반경
        shockwaves.push({ node: n, progress: 0,     maxR: 90,  rgb })
        shockwaves.push({ node: n, progress: -0.22, maxR: 115, rgb })
        shockwaves.push({ node: n, progress: -0.44, maxR: 140, rgb })
      }
    })
  })

  ;(function draw(t) {
    const w = canvas.width, h = canvas.height
    const time = (t || 0) * 0.001

    // 배경
    ctx.fillStyle = '#06090f'
    ctx.fillRect(0, 0, w, h)

    // 중심 방사형 글로우
    const grd = ctx.createRadialGradient(w/2, h/2, 0, w/2, h/2, Math.min(w,h) * 0.46)
    grd.addColorStop(0, 'rgba(99,102,241,0.07)')
    grd.addColorStop(1, 'rgba(0,0,0,0)')
    ctx.fillStyle = grd
    ctx.fillRect(0, 0, w, h)

    // 노드 위치 업데이트 (유기적 부동)
    nodes.forEach(n => {
      if (n.level > 0) {
        n.x = n.bx + Math.sin(time * n.speed + n.phase) * n.amp
        n.y = n.by + Math.cos(time * n.speed * 0.7 + n.phase + 1) * n.amp * 0.65
      }
      n.hovered = Math.hypot(mouse.x - n.x, mouse.y - n.y) < n.size + 10
    })

    // 파동 링 업데이트 및 렌더링
    shockwaves = shockwaves.filter(sw => sw.progress < 1.0)
    shockwaves.forEach(sw => {
      sw.progress += 0.009
      const eff = sw.progress  // 딜레이 구간(음수)이면 렌더 생략
      if (eff <= 0) return
      const r = sw.node.size + eff * sw.maxR
      const alpha = (1 - eff) * 0.75
      const lw = 2.5 - eff * 2
      ctx.beginPath()
      ctx.arc(sw.node.x, sw.node.y, r, 0, Math.PI * 2)
      ctx.strokeStyle = `rgba(${sw.rgb},${alpha})`
      ctx.lineWidth = Math.max(0.3, lw)
      ctx.stroke()
    })

    // 엣지 그리기
    edges.forEach(([a, b]) => {
      const na = nodes[a], nb = nodes[b]
      const hl = na.hovered || nb.hovered
      ctx.beginPath()
      ctx.moveTo(na.x, na.y)
      ctx.lineTo(nb.x, nb.y)
      ctx.strokeStyle = hl ? 'rgba(168,85,247,0.90)' : 'rgba(148,163,184,0.40)'
      ctx.lineWidth = hl ? 2 : 1.2
      ctx.stroke()
    })

    // 노드 그리기
    nodes.forEach(n => {
      const isCenter = n.level === 0
      const displayR = n.size * (n.hovered ? 1.35 : 1)
      const isGreen = n.color === '#34d399'
      const glowRGB = isGreen ? '52,211,153' : (isCenter ? '168,85,247' : '129,140,248')

      // 글로우 — 모든 노드에 항상 표시, 크기/강도만 다르게
      const glowScale = isCenter ? 4.0 : (n.level === 1 ? 3.0 : 2.2)
      const glowR = displayR * glowScale
      const glowAlpha = isCenter
        ? 0.45 + 0.15 * Math.sin(time * 1.5)
        : (n.hovered ? 0.35 : (n.level === 1 ? 0.20 : 0.12))
      const g = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, glowR)
      g.addColorStop(0, `rgba(${glowRGB},${glowAlpha})`)
      g.addColorStop(1, `rgba(${glowRGB},0)`)
      ctx.beginPath()
      ctx.arc(n.x, n.y, glowR, 0, Math.PI * 2)
      ctx.fillStyle = g
      ctx.fill()

      // 중심 노드 펄스 링 (2겹)
      if (isCenter) {
        const pv = 0.5 + 0.5 * Math.sin(time * 1.4)
        ctx.beginPath()
        ctx.arc(n.x, n.y, n.size + 6 + pv * 6, 0, Math.PI * 2)
        ctx.strokeStyle = `rgba(168,85,247,${0.30 + pv * 0.18})`
        ctx.lineWidth = 1.5
        ctx.stroke()
        ctx.beginPath()
        ctx.arc(n.x, n.y, n.size + 15 + pv * 5, 0, Math.PI * 2)
        ctx.strokeStyle = `rgba(168,85,247,${0.10 + pv * 0.08})`
        ctx.lineWidth = 1.0
        ctx.stroke()
      }

      // 노드 원
      ctx.beginPath()
      ctx.arc(n.x, n.y, displayR, 0, Math.PI * 2)
      ctx.fillStyle = n.hovered ? n.hoverColor : n.color
      ctx.fill()

      // 레이블 — 전체 노드 항상 표시
      ctx.save()
      const fontSize = isCenter ? 13 : (n.level === 1 ? 11 : 10)
      ctx.font = isCenter
        ? `bold ${fontSize}px "Inter","Noto Sans KR",sans-serif`
        : `${fontSize}px "Inter","Noto Sans KR",sans-serif`
      ctx.textAlign = 'center'
      const label = n.label
      const tw = ctx.measureText(label).width
      const ty = n.y + displayR + 15

      // 레이블 배경 (가독성)
      ctx.fillStyle = 'rgba(6,9,15,0.82)'
      ctx.fillRect(n.x - tw / 2 - 4, ty - 12, tw + 8, 16)

      // 레이블 텍스트
      ctx.fillStyle = isCenter
        ? '#f0abfc'
        : (n.hovered ? '#ffffff' : (n.level === 1 ? '#e2e8f0' : '#cbd5e1'))
      ctx.fillText(label, n.x, ty)
      ctx.restore()
    })

    requestAnimationFrame(draw)
  })(0)
}

// ==========================================
// 초기화
// ==========================================
initHeroParticles()
initNetworkGraph()
