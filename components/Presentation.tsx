'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import { cn } from '@/lib/utils'
import {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuLink,
} from '@/components/ui/navigation-menu'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { Badge } from '@/components/ui/badge'
import S1Opening from './sections/S1Opening'
import S2Problem from './sections/S2Problem'
import S3Solution from './sections/S3Solution'
import S4Maturity from './sections/S4Maturity'
import S5SocialProof from './sections/S5SocialProof'
import S6Worth from './sections/S6Worth'
import S7ValuePrice from './sections/S7ValuePrice'
import S8ROICalculator from './sections/S8ROICalculator'
import S9FinalOffer from './sections/S9FinalOffer'
import { MenuIcon } from 'lucide-react'

const SECTIONS = [
  { title: 'Nossos Números', component: S1Opening },
  { title: 'O Problema', component: S2Problem },
  { title: 'A Solução', component: S3Solution },
  { title: 'Maturação', component: S4Maturity },
  { title: 'Provas Sociais', component: S5SocialProof },
  { title: 'Quanto Vale?', component: S6Worth },
  { title: 'Valor × Preço', component: S7ValuePrice },
  { title: 'ROI', component: S8ROICalculator },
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
    setTimeout(() => { transitioning.current = false }, 550)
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
      {/* ── Top navigation bar ── */}
      <header
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-5 h-11"
        style={{
          background: 'rgba(13,11,30,0.85)',
          backdropFilter: 'blur(12px)',
          borderBottom: '1px solid rgba(255,255,255,0.07)',
        }}
      >
        {/* Logo */}
        <div className="text-sm font-black tracking-tight select-none">
          <span style={{ color: '#7C3AED' }}>Nex</span>
          <span className="text-white">Station</span>
        </div>

        {/* Desktop NavigationMenu */}
        <NavigationMenu className="hidden md:flex">
          <NavigationMenuList className="gap-0">
            {SECTIONS.map((s, i) => (
              <NavigationMenuItem key={i}>
                <NavigationMenuLink
                  active={current === i}
                  render={
                    <button
                      type="button"
                      onClick={() => goTo(i)}
                      className={cn(
                        'px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors',
                        current === i
                          ? 'text-white bg-white/10'
                          : 'text-white/40 hover:text-white hover:bg-white/5'
                      )}
                    />
                  }
                >
                  {s.title}
                </NavigationMenuLink>
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>

        {/* Slide counter */}
        <div className="flex items-center gap-3">
          <span className="text-white/30 text-xs font-mono hidden md:block">
            {String(current + 1).padStart(2, '0')} / {String(SECTIONS.length).padStart(2, '0')}
          </span>

          {/* Mobile Sheet trigger */}
          <Sheet>
            <SheetTrigger
              render={
                <Button variant="ghost" size="sm" className="md:hidden text-white/60 h-8 w-8 p-0" />
              }
            >
              <MenuIcon size={16} />
            </SheetTrigger>
            <SheetContent
              side="left"
              className="w-72 p-0"
              style={{
                background: '#0D0B1E',
                border: 'none',
                borderRight: '1px solid rgba(255,255,255,0.08)',
              }}
            >
              <SheetHeader className="px-5 pt-5 pb-0">
                <SheetTitle className="text-sm font-black">
                  <span style={{ color: '#7C3AED' }}>Nex</span>
                  <span className="text-white">Station</span>
                </SheetTitle>
              </SheetHeader>
              <Separator className="my-4 bg-white/8" />
              <nav className="flex flex-col gap-1 px-3">
                {SECTIONS.map((s, i) => (
                  <button
                    key={i}
                    onClick={() => goTo(i)}
                    className={cn(
                      'flex items-center gap-3 w-full text-left px-3 py-2 rounded-lg text-sm transition-colors',
                      i === current
                        ? 'bg-white/10 text-white font-semibold'
                        : 'text-white/45 hover:text-white hover:bg-white/5'
                    )}
                  >
                    <span className="font-mono text-xs w-5 flex-shrink-0" style={{ color: i === current ? '#7C3AED' : undefined }}>
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    {s.title}
                    {i === current && (
                      <Badge variant="secondary" className="ml-auto text-[10px] py-0 px-1.5 bg-white/10 text-white/60 border-0">
                        atual
                      </Badge>
                    )}
                  </button>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </header>

      {/* ── Slides container ── */}
      <div className="h-full pt-11">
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
      </div>

      {/* ── Right navigation dots ── */}
      <div className="fixed right-4 top-1/2 -translate-y-1/2 flex flex-col gap-2 z-50">
        {SECTIONS.map((s, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            title={s.title}
            className="flex items-center justify-end group"
          >
            <span
              className="block rounded-full transition-all duration-300"
              style={{
                width: i === current ? '8px' : '6px',
                height: i === current ? '8px' : '6px',
                background: i === current ? '#7C3AED' : 'rgba(255,255,255,0.2)',
                boxShadow: i === current ? '0 0 8px #7C3AED' : 'none',
                transform: i === current ? 'scale(1.4)' : 'scale(1)',
              }}
            />
          </button>
        ))}
      </div>

      {/* ── Bottom prev/next ── */}
      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-4 z-50">
        <button
          onClick={() => goTo(current - 1)}
          disabled={current === 0}
          className="w-8 h-8 rounded-full flex items-center justify-center text-white/40 hover:text-white transition-all disabled:opacity-20 disabled:cursor-not-allowed"
          style={{ border: '1px solid rgba(255,255,255,0.12)' }}
        >
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M8 2L4 6L8 10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <span className="text-white/25 text-xs font-mono">
          {String(current + 1).padStart(2, '0')} / {String(SECTIONS.length).padStart(2, '0')}
        </span>
        <button
          onClick={() => goTo(current + 1)}
          disabled={current === SECTIONS.length - 1}
          className="w-8 h-8 rounded-full flex items-center justify-center text-white/40 hover:text-white transition-all disabled:opacity-20 disabled:cursor-not-allowed"
          style={{ border: '1px solid rgba(255,255,255,0.12)' }}
        >
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M4 2L8 6L4 10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
    </div>
  )
}
