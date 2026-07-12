import { useEffect, useRef } from 'react'
import './LaserFlow.css'

const toRgb = (hex) => {
  const raw = hex.replace('#', '')
  const value = Number.parseInt(raw.length === 3 ? raw.split('').map(c => c + c).join('') : raw, 16)
  return { r: (value >> 16) & 255, g: (value >> 8) & 255, b: value & 255 }
}

export default function LaserFlow({
  color = '#ffb238', horizontalBeamOffset = 0, verticalBeamOffset = 0.08,
  wispDensity = 1, flowSpeed = 0.35, mouseSmoothTime = 0.12, dpr, className = '',
}) {
  const mountRef = useRef(null)

  useEffect(() => {
    const mount = mountRef.current
    const parent = mount.parentElement
    const canvas = document.createElement('canvas')
    const ctx = canvas.getContext('2d', { alpha: true })
    if (!ctx) return
    mount.appendChild(canvas)
    const rgb = toRgb(color)
    const pointer = { x: .5, y: .55, tx: .5, ty: .55 }
    let width = 1, height = 1, ratio = 1, frame = 0, visible = true, last = performance.now()

    const resize = () => {
      width = mount.clientWidth || 1; height = mount.clientHeight || 1
      ratio = Math.min(dpr ?? window.devicePixelRatio ?? 1, 1.6)
      canvas.width = Math.round(width * ratio); canvas.height = Math.round(height * ratio)
      canvas.style.width = `${width}px`; canvas.style.height = `${height}px`
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
    }
    const move = (event) => {
      const rect = parent.getBoundingClientRect()
      pointer.tx = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width))
      pointer.ty = Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height))
    }
    const draw = (now) => {
      frame = requestAnimationFrame(draw)
      if (!visible || document.hidden) return
      const dt = Math.min(.034, (now - last) / 1000); last = now
      const smooth = 1 - Math.exp(-dt / Math.max(.01, mouseSmoothTime))
      pointer.x += (pointer.tx - pointer.x) * smooth; pointer.y += (pointer.ty - pointer.y) * smooth
      const time = now * .001 * flowSpeed
      const beamY = height * (.52 + verticalBeamOffset * .35) + (pointer.y - .5) * height * .08
      const beamX = width * (.5 + horizontalBeamOffset * .35) + (pointer.x - .5) * width * .06
      ctx.clearRect(0, 0, width, height); ctx.globalCompositeOperation = 'lighter'

      const fog = ctx.createRadialGradient(beamX, beamY, 0, beamX, beamY, Math.max(width, height) * .56)
      fog.addColorStop(0, `rgba(${rgb.r},${rgb.g},${rgb.b},.2)`)
      fog.addColorStop(.3, `rgba(${rgb.r},${rgb.g},${rgb.b},.08)`); fog.addColorStop(1, 'transparent')
      ctx.fillStyle = fog; ctx.fillRect(0, 0, width, height)

      const fall = ctx.createLinearGradient(beamX, 0, beamX, height)
      fall.addColorStop(0, 'transparent'); fall.addColorStop(.48, `rgba(${rgb.r},${rgb.g},${rgb.b},.04)`)
      fall.addColorStop(.75, `rgba(${rgb.r},${rgb.g},${rgb.b},.3)`); fall.addColorStop(1, 'transparent')
      ctx.fillStyle = fall; ctx.beginPath(); ctx.moveTo(beamX - width * .2, 0); ctx.lineTo(beamX + width * .2, 0)
      ctx.lineTo(beamX + width * .035, height); ctx.lineTo(beamX - width * .035, height); ctx.closePath(); ctx.fill()

      for (let layer = 0; layer < 5; layer += 1) {
        const spread = 1 + layer * 1.9
        const beam = ctx.createLinearGradient(0, beamY, width, beamY)
        beam.addColorStop(0, 'transparent'); beam.addColorStop(.18, `rgba(${rgb.r},${rgb.g},${rgb.b},${.08 / spread})`)
        beam.addColorStop(.5, `rgba(255,245,211,${.8 / spread})`)
        beam.addColorStop(.82, `rgba(${rgb.r},${rgb.g},${rgb.b},${.08 / spread})`); beam.addColorStop(1, 'transparent')
        ctx.strokeStyle = beam; ctx.lineWidth = .8 + layer * 2.1; ctx.beginPath()
        ctx.moveTo(0, beamY + Math.sin(time * 3 + layer) * 2)
        ctx.quadraticCurveTo(beamX, beamY + Math.sin(time * 4.2 + layer) * 5, width, beamY + Math.cos(time * 2.8 + layer) * 2); ctx.stroke()
      }
      const count = Math.round(22 * wispDensity); ctx.lineWidth = .65
      for (let i = 0; i < count; i += 1) {
        const seed = (i * .61803398875) % 1
        const x = ((seed + time * (.025 + (i % 5) * .006)) % 1) * width
        const y = beamY + Math.sin(i * 8.13 + time * 7) * (7 + (i % 4) * 3); const len = 16 + (i % 6) * 9
        ctx.strokeStyle = `rgba(255,232,179,${.08 + (i % 4) * .035})`
        ctx.beginPath(); ctx.moveTo(x - len, y); ctx.lineTo(x, y); ctx.stroke()
      }
      ctx.globalCompositeOperation = 'source-over'
    }
    const ro = new ResizeObserver(resize)
    const io = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting })
    ro.observe(mount); io.observe(mount); resize()
    parent.addEventListener('pointermove', move, { passive: true }); parent.addEventListener('pointerdown', move, { passive: true })
    frame = requestAnimationFrame(draw)
    return () => {
      cancelAnimationFrame(frame); ro.disconnect(); io.disconnect()
      parent.removeEventListener('pointermove', move); parent.removeEventListener('pointerdown', move); canvas.remove()
    }
  }, [color, dpr, flowSpeed, horizontalBeamOffset, mouseSmoothTime, verticalBeamOffset, wispDensity])

  return <div ref={mountRef} className={`laser-flow-container ${className}`} aria-hidden="true" />
}
