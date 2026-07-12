import { useEffect, useMemo, useRef, useState } from 'react'
import './SplitText.css'

const easeMap = {
  'power3.out': 'cubic-bezier(.22,1,.36,1)',
  'power2.out': 'cubic-bezier(.16,1,.3,1)',
  'expo.out': 'cubic-bezier(.19,1,.22,1)',
}

export default function SplitText({
  text = '', className = '', delay = 50, duration = 1.25, ease = 'power3.out',
  from = { opacity: 0, y: 40 }, to = { opacity: 1, y: 0 }, threshold = 0.1,
  rootMargin = '-100px', textAlign = 'left', tag = 'span', onLetterAnimationComplete,
}) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  const letters = useMemo(() => Array.from(text), [text])

  useEffect(() => {
    const el = ref.current
    if (!el) return
    let doneTimer
    let observer
    const start = () => {
      observer = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return
        setVisible(true)
        observer.disconnect()
        doneTimer = window.setTimeout(() => onLetterAnimationComplete?.(), Math.max(0, letters.length - 1) * delay + duration * 1000)
      }, { threshold, rootMargin })
      observer.observe(el)
    }
    if (document.fonts?.status === 'loaded') start()
    else document.fonts?.ready.then(start)
    return () => { observer?.disconnect(); window.clearTimeout(doneTimer) }
  }, [delay, duration, letters.length, onLetterAnimationComplete, rootMargin, threshold])

  const Tag = tag || 'span'
  const cssEase = easeMap[ease] || ease
  return (
    <Tag ref={ref} className={`split-parent ${visible ? 'is-visible' : ''} ${className}`} style={{ textAlign }} aria-label={text}>
      {letters.map((letter, index) => (
        <span className="split-char" aria-hidden="true" key={`${letter}-${index}`} style={{
          '--char-delay': `${index * delay}ms`, '--char-duration': `${duration}s`, '--char-ease': cssEase,
          '--from-x': `${from.x ?? 0}px`, '--from-y': `${from.y ?? 40}px`, '--from-opacity': from.opacity ?? 0,
          '--to-x': `${to.x ?? 0}px`, '--to-y': `${to.y ?? 0}px`, '--to-opacity': to.opacity ?? 1,
        }}>{letter === ' ' ? '\u00A0' : letter}</span>
      ))}
    </Tag>
  )
}
