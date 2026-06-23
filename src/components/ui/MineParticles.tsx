import { useEffect, useRef, useCallback } from 'react'

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  size: number
  alpha: number
  color: string
  type: 'dot' | 'line' | 'geo'
  geoType?: 'hex' | 'diamond' | 'triangle'
  rotation: number
  rotationSpeed: number
  pulsePhase: number
  pulseSpeed: number
}

const COLORS = [
  'rgba(10, 132, 255, ',   // 蓝
  'rgba(191, 90, 242, ',   // 紫
  'rgba(100, 210, 255, ',  // 青
  'rgba(48, 209, 88, ',    // 绿
  'rgba(255, 214, 10, ',   // 金
]

export default function MineParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const particlesRef = useRef<Particle[]>([])
  const mouseRef = useRef({ x: 0, y: 0 })
  const animFrameRef = useRef<number>(0)

  const initParticles = useCallback((w: number, h: number) => {
    const count = Math.min(Math.floor((w * h) / 8000), 120)
    const particles: Particle[] = []

    for (let i = 0; i < count; i++) {
      const isGeo = Math.random() < 0.2
      const geoTypes: Array<'hex' | 'diamond' | 'triangle'> = ['hex', 'diamond', 'triangle']
      particles.push({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        size: isGeo ? Math.random() * 12 + 8 : Math.random() * 2 + 1,
        alpha: Math.random() * 0.4 + 0.1,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        type: isGeo ? 'geo' : (Math.random() < 0.6 ? 'dot' : 'line'),
        geoType: isGeo ? geoTypes[Math.floor(Math.random() * geoTypes.length)] : undefined,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.01,
        pulsePhase: Math.random() * Math.PI * 2,
        pulseSpeed: Math.random() * 0.02 + 0.01,
      })
    }
    particlesRef.current = particles
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
      initParticles(canvas.width, canvas.height)
    }
    resize()
    window.addEventListener('resize', resize)

    const handleMouse = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY }
    }
    window.addEventListener('mousemove', handleMouse)

    const drawHex = (ctx: CanvasRenderingContext2D, x: number, y: number, size: number, rotation: number) => {
      ctx.save()
      ctx.translate(x, y)
      ctx.rotate(rotation)
      ctx.beginPath()
      for (let i = 0; i < 6; i++) {
        const angle = (Math.PI / 3) * i - Math.PI / 6
        ctx.lineTo(size * Math.cos(angle), size * Math.sin(angle))
      }
      ctx.closePath()
      ctx.restore()
    }

    const drawDiamond = (ctx: CanvasRenderingContext2D, x: number, y: number, size: number, rotation: number) => {
      ctx.save()
      ctx.translate(x, y)
      ctx.rotate(rotation)
      ctx.beginPath()
      ctx.moveTo(0, -size)
      ctx.lineTo(size * 0.6, 0)
      ctx.lineTo(0, size)
      ctx.lineTo(-size * 0.6, 0)
      ctx.closePath()
      ctx.restore()
    }

    const drawTriangle = (ctx: CanvasRenderingContext2D, x: number, y: number, size: number, rotation: number) => {
      ctx.save()
      ctx.translate(x, y)
      ctx.rotate(rotation)
      ctx.beginPath()
      ctx.moveTo(0, -size)
      ctx.lineTo(size * 0.866, size * 0.5)
      ctx.lineTo(-size * 0.866, size * 0.5)
      ctx.closePath()
      ctx.restore()
    }

    const animate = () => {
      const w = canvas.width
      const h = canvas.height
      ctx.clearRect(0, 0, w, h)

      const particles = particlesRef.current
      const mouse = mouseRef.current

      // 更新与绘制
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]

        // 鼠标引力
        const dx = mouse.x - p.x
        const dy = mouse.y - p.y
        const dist = Math.sqrt(dx * dx + dy * dy)
        if (dist < 200 && dist > 0) {
          const force = (200 - dist) / 200 * 0.02
          p.vx += dx / dist * force
          p.vy += dy / dist * force
        }

        // 阻尼
        p.vx *= 0.995
        p.vy *= 0.995

        p.x += p.vx
        p.y += p.vy
        p.rotation += p.rotationSpeed
        p.pulsePhase += p.pulseSpeed

        // 边界环绕
        if (p.x < -20) p.x = w + 20
        if (p.x > w + 20) p.x = -20
        if (p.y < -20) p.y = h + 20
        if (p.y > h + 20) p.y = -20

        // 脉冲透明度
        const pulseAlpha = p.alpha + Math.sin(p.pulsePhase) * 0.1
        const alpha = Math.max(0, Math.min(1, pulseAlpha))

        if (p.type === 'dot') {
          ctx.beginPath()
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
          ctx.fillStyle = p.color + alpha + ')'
          ctx.fill()
        } else if (p.type === 'line') {
          ctx.beginPath()
          ctx.moveTo(p.x, p.y)
          ctx.lineTo(p.x + p.vx * 80, p.y + p.vy * 80)
          ctx.strokeStyle = p.color + (alpha * 0.4) + ')'
          ctx.lineWidth = 0.5
          ctx.stroke()
        } else if (p.type === 'geo') {
          ctx.globalAlpha = alpha * 0.6
          if (p.geoType === 'hex') {
            drawHex(ctx, p.x, p.y, p.size, p.rotation)
          } else if (p.geoType === 'diamond') {
            drawDiamond(ctx, p.x, p.y, p.size, p.rotation)
          } else {
            drawTriangle(ctx, p.x, p.y, p.size, p.rotation)
          }
          ctx.fillStyle = p.color + (alpha * 0.3) + ')'
          ctx.fill()
          ctx.strokeStyle = p.color + (alpha * 0.5) + ')'
          ctx.lineWidth = 0.5
          ctx.stroke()
          ctx.globalAlpha = 1
        }
      }

      // 连线（近距粒子间）
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 120) {
            const alpha = (120 - dist) / 120 * 0.06
            ctx.beginPath()
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[j].x, particles[j].y)
            ctx.strokeStyle = `rgba(10, 132, 255, ${alpha})`
            ctx.lineWidth = 0.3
            ctx.stroke()
          }
        }
      }

      animFrameRef.current = requestAnimationFrame(animate)
    }

    animFrameRef.current = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', handleMouse)
      cancelAnimationFrame(animFrameRef.current)
    }
  }, [initParticles])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-0 pointer-events-none"
      style={{ opacity: 0.8 }}
    />
  )
}
