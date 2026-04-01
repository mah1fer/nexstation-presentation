'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import S1Opening from './sections/S1Opening'
import S2Problem from './sections/S2Problem'
import S3Solution from './sections/S3Solution'
import S4Maturity from './sections/S4Maturity'
import S5SocialProof from './sections/S5SocialProof'
import S6Worth from './sections/S6Worth'
import S7ValuePrice from './sections/S7ValuePrice'
import S8ROICalculator from './sections/S8ROICalculator'
import S9FinalOffer from './sections/S9FinalOffer'

const SECTIONS = [
  { title: 'Nossos Números', component: S1Opening },
  { title: 'O Problema', component: S2Problem },
  { title: 'A Solução', component: S3Solution },
  { title: 'Maturação', component: S4Maturity },
  { title: 'Provas Sociais', component: S5SocialProof },
  { title: 'Quanto Vale?', component: S6Worth },
  { title: 'Valor x Preço', component: S7ValuePrice },
  { title: 'Calculadora de ROI', component: S8ROICalculator },
  { title: 'Oferta Final', component: S9FinalOffer },
]

export default function Presentation() {
  const [current, setCurrent] = useState(0)
  const transitioning = useRef(false)
  const touchStartX = useRef<number | null>(null)

  const goTo = useCallback((index: number) => {
    if (index < 0 || index >= SECTIONS.length || transitioning.current) return
    transitioning.current = true
    setCurrent(index)
    setTimeout(() => {
      transitioning.current = false
    }, 550)
  }, [])

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (['ArrowRight', 'ArrowDown', 'PageDown', ' '].includes(e.key)) {
        e.preventDefault()
        goTo(current + 1)
      }
      if (['ArrowLeft', 'ArrowUp', 'PageUp'].includes(e.key)) {
        e.preventDefault()
        goTo(current - 1)
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [current, goTo])

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX
  }

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return
    const diff = touchStartX.current - e.changedTouches[0].clientX
    if (Math.abs(diff) > 60) {
      if (diff > 0) goTo(current + 1)
      else goTo(current - 1)
    }
    touchStartX.current = null
  }

  return (
    <div
      className="w-screen h-screen overflow-hidden relative"
      style={{ background: '#0D0B1E' }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Slides container */}
      <div
        className="flex h-full"
        style={{
          transform: `translateX(-${current * 100}vw)`,
          width: `${SECTIONS.length * 100}vw`,
          transition: 'transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
        }}
      >
        {SECTIONS.map(({ component: Section }, i) => (
          <div key={i} className="h-full flex-shrink-0" style={{ width: '100vw' }}>
            <Section />
          </div>
        ))}
      </div>

      {/* Right navigation dots */}
      <div className="fixed right-5 top-1/2 -translate-y-1/2 flex flex-col gap-2.5 z-50">
        {SECTIONS.map((s, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            title={s.title}
            className="group relative flex items-center justify-end"
          >
            <span
              className="absolute right-5 text-xs text-white/70 bg-black/60 px-2 py-0.5 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
              style={{ backdropFilter: 'blur(4px)' }}
            >
              {s.title}
            </span>
            <span
              className="block rounded-full transition-all duration-300"
              style={{
                width: i === current ? '8px' : '6px',
                height: i === current ? '8px' : '6px',
                background: i === current ? '#7C3AED' : 'rgba(255,255,255,0.25)',
                boxShadow: i === current ? '0 0 8px #7C3AED' : 'none',
                transform: i === current ? 'scale(1.4)' : 'scale(1)',
              }}
            />
          </button>
        ))}
      </div>

      {/* Bottom navigation bar */}
      <div className="fixed bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-4 z-50">
        <button
          onClick={() => goTo(current - 1)}
          disabled={current === 0}
          className="w-9 h-9 rounded-full flex items-center justify-center text-white/50 hover:text-white transition-all disabled:opacity-20 disabled:cursor-not-allowed"
          style={{ border: '1px solid rgba(255,255,255,0.15)' }}
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M9 2L4 7L9 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        <span className="text-white/30 text-xs font-mono tracking-widest">
          {String(current + 1).padStart(2, '0')} / {String(SECTIONS.length).padStart(2, '0')}
        </span>

        <button
          onClick={() => goTo(current + 1)}
          disabled={current === SECTIONS.length - 1}
          className="w-9 h-9 rounded-full flex items-center justify-center text-white/50 hover:text-white transition-all disabled:opacity-20 disabled:cursor-not-allowed"
          style={{ border: '1px solid rgba(255,255,255,0.15)' }}
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M5 2L10 7L5 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>

      {/* Section title — bottom right */}
      <div className="fixed bottom-5 right-14 text-white/25 text-xs uppercase tracking-widest z-50 font-medium hidden md:block">
        {SECTIONS[current].title}
      </div>

      {/* Keyboard hint — bottom left */}
      <div className="fixed bottom-5 left-5 text-white/20 text-xs z-50 hidden md:block">
        ← → navegar
      </div>
    </div>
  )
}
