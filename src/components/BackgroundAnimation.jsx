import { useEffect, useRef } from 'react'

export default function BackgroundAnimation() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    let animationFrameId
    let particles = []
    let dots = []
    let time = 0

    const handleResize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
      initParticles()
    }

    const initParticles = () => {
      // Large glowing blobs
      const blobCount = Math.min(28, Math.floor((canvas.width * canvas.height) / 40000))
      particles = []

      const colors = [
        [59, 130, 246],   // Blue
        [6, 182, 212],    // Cyan
        [16, 185, 129],   // Emerald
        [99, 102, 241],   // Indigo
        [6, 182, 212],    // Cyan (repeat for variation)
      ]

      for (let i = 0; i < blobCount; i++) {
        const color = colors[i % colors.length]
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          radius: Math.random() * 80 + 40,
          vx: (Math.random() - 0.5) * 0.6,
          vy: (Math.random() - 0.5) * 0.6,
          r: color[0],
          g: color[1],
          b: color[2],
          alpha: Math.random() * 0.18 + 0.06,
          pulseSpeed: Math.random() * 0.0015 + 0.0008,
          angle: Math.random() * Math.PI * 2,
        })
      }

      // Tiny floating star-dots
      const dotCount = Math.min(60, Math.floor((canvas.width * canvas.height) / 18000))
      dots = []
      for (let i = 0; i < dotCount; i++) {
        dots.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          radius: Math.random() * 1.8 + 0.4,
          vx: (Math.random() - 0.5) * 0.25,
          vy: (Math.random() - 0.5) * 0.25,
          alpha: Math.random() * 0.5 + 0.15,
          twinkleSpeed: Math.random() * 0.04 + 0.01,
          twinkleAngle: Math.random() * Math.PI * 2,
        })
      }
    }

    const animate = () => {
      time += 0.005
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      const isLight = document.documentElement.dataset.theme === 'light'
      ctx.globalCompositeOperation = isLight ? 'source-over' : 'screen'

      // Draw large glowing blobs
      particles.forEach((p) => {
        p.x += p.vx
        p.y += p.vy

        // Wrap edges
        if (p.x + p.radius < 0) p.x = canvas.width + p.radius
        if (p.x - p.radius > canvas.width) p.x = -p.radius
        if (p.y + p.radius < 0) p.y = canvas.height + p.radius
        if (p.y - p.radius > canvas.height) p.y = -p.radius

        p.angle += p.pulseSpeed
        let currentAlpha = p.alpha + Math.sin(p.angle) * 0.04
        if (isLight) currentAlpha *= 0.35

        const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius)
        gradient.addColorStop(0, `rgba(${p.r}, ${p.g}, ${p.b}, ${currentAlpha})`)
        gradient.addColorStop(0.35, `rgba(${p.r}, ${p.g}, ${p.b}, ${currentAlpha * 0.45})`)
        gradient.addColorStop(1, `rgba(${p.r}, ${p.g}, ${p.b}, 0)`)

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
        ctx.fillStyle = gradient
        ctx.fill()
      })

      // Reset blend for dots
      ctx.globalCompositeOperation = 'source-over'

      // Draw tiny twinkling dots
      dots.forEach((d) => {
        d.x += d.vx
        d.y += d.vy

        if (d.x < 0) d.x = canvas.width
        if (d.x > canvas.width) d.x = 0
        if (d.y < 0) d.y = canvas.height
        if (d.y > canvas.height) d.y = 0

        d.twinkleAngle += d.twinkleSpeed
        const alpha = isLight
          ? (d.alpha * 0.2) * (0.5 + 0.5 * Math.sin(d.twinkleAngle))
          : d.alpha * (0.5 + 0.5 * Math.sin(d.twinkleAngle))

        ctx.beginPath()
        ctx.arc(d.x, d.y, d.radius, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(200, 190, 255, ${alpha})`
        ctx.fill()
      })

      // Subtle moving grid shimmer (dark mode only)
      if (!isLight) {
        ctx.globalCompositeOperation = 'source-over'
        const gridSpacing = 80
        const shimmerAlpha = 0.022 + Math.sin(time * 0.8) * 0.008

        ctx.strokeStyle = `rgba(59, 130, 246, ${shimmerAlpha})`
        ctx.lineWidth = 0.5

        for (let x = (time * 12) % gridSpacing; x < canvas.width; x += gridSpacing) {
          ctx.beginPath()
          ctx.moveTo(x, 0)
          ctx.lineTo(x, canvas.height)
          ctx.stroke()
        }
        for (let y = (time * 8) % gridSpacing; y < canvas.height; y += gridSpacing) {
          ctx.beginPath()
          ctx.moveTo(0, y)
          ctx.lineTo(canvas.width, y)
          ctx.stroke()
        }
      }

      ctx.globalCompositeOperation = 'source-over'
      animationFrameId = requestAnimationFrame(animate)
    }

    window.addEventListener('resize', handleResize)
    handleResize()
    animate()

    return () => {
      window.removeEventListener('resize', handleResize)
      cancelAnimationFrame(animationFrameId)
    }
  }, [])

  return (
    <div className="background-animation-container">
      <canvas ref={canvasRef} className="bg-canvas" />
      <div className="floating-blur-orb bg-orb-1" />
      <div className="floating-blur-orb bg-orb-2" />
      <div className="floating-blur-orb bg-orb-3" />
      <div className="floating-blur-orb bg-orb-4" />
      <div className="bg-noise-overlay" />
    </div>
  )
}
