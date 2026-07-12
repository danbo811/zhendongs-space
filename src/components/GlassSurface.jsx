import { useEffect, useId, useRef, useState } from 'react'
import './GlassSurface.css'

export default function GlassSurface({
  children, width = 200, height = 80, borderRadius = 20, borderWidth = .07,
  brightness = 50, opacity = .93, blur = 11, displace = 0, backgroundOpacity = 0,
  saturation = 1, distortionScale = -180, redOffset = 0, greenOffset = 10,
  blueOffset = 20, xChannel = 'R', yChannel = 'G', mixBlendMode = 'difference',
  className = '', style = {},
}) {
  const uid = useId().replace(/:/g, '-')
  const filterId = `glass-filter-${uid}`
  const redGradId = `red-grad-${uid}`
  const blueGradId = `blue-grad-${uid}`
  const containerRef = useRef(null)
  const imageRef = useRef(null)
  const redRef = useRef(null)
  const greenRef = useRef(null)
  const blueRef = useRef(null)
  const blurRef = useRef(null)
  const [svgSupported, setSvgSupported] = useState(false)

  useEffect(() => {
    const updateMap = () => {
      const rect = containerRef.current?.getBoundingClientRect()
      const w = Math.max(1, rect?.width || 400)
      const h = Math.max(1, rect?.height || 200)
      const edge = Math.min(w, h) * borderWidth * .5
      const markup = `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="${redGradId}" x1="100%" x2="0%"><stop offset="0%" stop-color="#0000"/><stop offset="100%" stop-color="red"/></linearGradient><linearGradient id="${blueGradId}" y1="0%" y2="100%"><stop offset="0%" stop-color="#0000"/><stop offset="100%" stop-color="blue"/></linearGradient></defs><rect width="${w}" height="${h}" fill="black"/><rect width="${w}" height="${h}" rx="${borderRadius}" fill="url(#${redGradId})"/><rect width="${w}" height="${h}" rx="${borderRadius}" fill="url(#${blueGradId})" style="mix-blend-mode:${mixBlendMode}"/><rect x="${edge}" y="${edge}" width="${w - edge * 2}" height="${h - edge * 2}" rx="${borderRadius}" fill="hsl(0 0% ${brightness}% / ${opacity})" style="filter:blur(${blur}px)"/></svg>`
      imageRef.current?.setAttribute('href', `data:image/svg+xml,${encodeURIComponent(markup)}`)
    }
    const channels = [[redRef, redOffset], [greenRef, greenOffset], [blueRef, blueOffset]]
    channels.forEach(([ref, offset]) => {
      ref.current?.setAttribute('scale', String(distortionScale + offset))
      ref.current?.setAttribute('xChannelSelector', xChannel)
      ref.current?.setAttribute('yChannelSelector', yChannel)
    })
    blurRef.current?.setAttribute('stdDeviation', String(displace))
    const ro = new ResizeObserver(updateMap)
    if (containerRef.current) ro.observe(containerRef.current)
    updateMap()
    setSvgSupported(CSS.supports?.('backdrop-filter', `url(#${filterId})`) ?? false)
    return () => ro.disconnect()
  }, [blueGradId, blueOffset, blur, borderRadius, borderWidth, brightness, displace, distortionScale, filterId, greenOffset, mixBlendMode, opacity, redGradId, redOffset, xChannel, yChannel])

  const containerStyle = {
    ...style,
    width: typeof width === 'number' ? `${width}px` : width,
    height: typeof height === 'number' ? `${height}px` : height,
    borderRadius: `${borderRadius}px`,
    '--glass-frost': backgroundOpacity,
    '--glass-saturation': saturation,
    '--glass-filter': `url(#${filterId})`,
  }

  return (
    <div ref={containerRef} className={`glass-surface ${svgSupported ? 'glass-surface--svg' : 'glass-surface--fallback'} ${className}`} style={containerStyle}>
      <svg className="glass-surface__filter" aria-hidden="true">
        <defs>
          <filter id={filterId} colorInterpolationFilters="sRGB" x="0" y="0" width="100%" height="100%">
            <feImage ref={imageRef} width="100%" height="100%" preserveAspectRatio="none" result="map" />
            <feDisplacementMap ref={redRef} in="SourceGraphic" in2="map" result="dispRed" />
            <feColorMatrix in="dispRed" type="matrix" values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" result="red" />
            <feDisplacementMap ref={greenRef} in="SourceGraphic" in2="map" result="dispGreen" />
            <feColorMatrix in="dispGreen" type="matrix" values="0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0" result="green" />
            <feDisplacementMap ref={blueRef} in="SourceGraphic" in2="map" result="dispBlue" />
            <feColorMatrix in="dispBlue" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0" result="blue" />
            <feBlend in="red" in2="green" mode="screen" result="rg" />
            <feBlend in="rg" in2="blue" mode="screen" result="output" />
            <feGaussianBlur ref={blurRef} in="output" stdDeviation=".7" />
          </filter>
        </defs>
      </svg>
      <div className="glass-surface__content">{children}</div>
    </div>
  )
}
