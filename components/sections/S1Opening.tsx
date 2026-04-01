import { Card, CardContent } from '@/components/ui/card'

const stats = [
  { value: '+4', label: 'anos no mercado digital', color: '#7C3AED', glow: 'rgba(124,58,237,0.25)' },
  { value: '+250', label: 'empresas atendidas', color: '#2563EB', glow: 'rgba(37,99,235,0.25)' },
  { value: '+2MI', label: 'Investidos em tráfego', color: '#06B6D4', glow: 'rgba(6,182,212,0.25)' },
  { value: '+200MI', label: 'de VGV gerado', color: '#D946EF', glow: 'rgba(217,70,239,0.25)' },
]

export default function S1Opening() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center px-12 relative overflow-hidden">
      {/* Background glows */}
      <div className="absolute pointer-events-none" style={{ top: '-10%', left: '-10%', width: '50%', height: '60%', background: 'radial-gradient(ellipse, rgba(124,58,237,0.15) 0%, transparent 70%)' }} />
      <div className="absolute pointer-events-none" style={{ bottom: '-10%', right: '-5%', width: '45%', height: '55%', background: 'radial-gradient(ellipse, rgba(6,182,212,0.12) 0%, transparent 70%)' }} />

      {/* Logo */}
      <div className="mb-10 relative z-10">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/logo.png"
          alt="NexStation"
          className="h-14 object-contain"
          onError={(e) => {
            e.currentTarget.style.display = 'none'
            const fb = e.currentTarget.nextElementSibling as HTMLElement | null
            if (fb) fb.style.display = 'block'
          }}
        />
        <div className="hidden text-4xl font-black tracking-tight" style={{ display: 'none' }}>
          <span style={{ color: '#7C3AED' }}>Nex</span>
          <span className="text-white">Station</span>
        </div>
      </div>

      {/* Headline */}
      <div className="relative z-10 text-center mb-4">
        <p className="text-xs font-bold uppercase tracking-[0.3em] mb-4" style={{ color: '#7C3AED' }}>
          Tráfego Pago para Imobiliárias
        </p>
        <h1 className="text-5xl md:text-6xl font-black text-white leading-tight mb-3">
          Resultados que{' '}
          <span className="gradient-text">falam por si</span>
        </h1>
        <p className="text-muted-foreground text-lg max-w-lg mx-auto">
          Transformando investimento em demanda real e previsível para o seu negócio
        </p>
      </div>

      <div className="my-8 relative z-10" style={{ width: '60px', height: '3px', background: 'linear-gradient(90deg, #7C3AED, #06B6D4)', borderRadius: '2px' }} />

      {/* Stats grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-5xl relative z-10">
        {stats.map((stat, i) => (
          <Card
            key={i}
            className="text-center cursor-default transition-all duration-300 hover:-translate-y-1"
            style={{
              background: `${stat.color}10`,
              border: `1px solid ${stat.color}35`,
              boxShadow: `0 0 0px ${stat.glow}`,
            }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.boxShadow = `0 0 40px ${stat.glow}` }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.boxShadow = `0 0 0px ${stat.glow}` }}
          >
            <CardContent className="p-7">
              <div className="text-5xl font-black mb-2 leading-none" style={{ color: stat.color }}>
                {stat.value}
              </div>
              <div className="text-muted-foreground text-sm font-medium leading-snug">
                {stat.label}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
