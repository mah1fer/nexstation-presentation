import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'

const phases = [
  {
    num: '01', period: '10 primeiros dias', icon: '⚙️',
    color: '#7C3AED', border: 'rgba(124,58,237,0.35)', bg: 'rgba(124,58,237,0.08)',
    items: ['Configurações técnicas', 'Planejamento estratégico', 'Criação de anúncios'],
  },
  {
    num: '02', period: '1º Mês', icon: '🔬',
    color: '#2563EB', border: 'rgba(37,99,235,0.35)', bg: 'rgba(37,99,235,0.08)',
    items: ['Iniciar campanhas', 'Identificar custos e oportunidades', 'Otimização diária'],
  },
  {
    num: '03', period: '2–3 Meses', icon: '📊',
    color: '#06B6D4', border: 'rgba(6,182,212,0.35)', bg: 'rgba(6,182,212,0.08)',
    items: ['Coletar dados e feedbacks', 'Visitas realizadas', 'Vendas realizadas'],
  },
  {
    num: '04', period: '4–6 Meses', icon: '🚀',
    color: '#D946EF', border: 'rgba(217,70,239,0.35)', bg: 'rgba(217,70,239,0.08)',
    items: ['Ajustes finos + campanhas validadas', 'Multiplicar canais', 'Replanejamento para escala'],
  },
]

export default function S4Maturity() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center px-10 relative overflow-hidden">
      <div className="absolute pointer-events-none" style={{ bottom: 0, left: 0, right: 0, height: '50%', background: 'linear-gradient(0deg, rgba(37,99,235,0.05) 0%, transparent 100%)' }} />

      {/* Header */}
      <div className="text-center mb-10 relative z-10">
        <Badge className="mb-3 text-xs tracking-widest uppercase font-bold" style={{ background: 'rgba(6,182,212,0.15)', color: '#06B6D4', border: '1px solid rgba(6,182,212,0.3)' }}>
          Sua jornada com a NexStation
        </Badge>
        <h2 className="text-4xl md:text-5xl font-black text-white">
          Estágio de{' '}
          <span style={{ color: '#06B6D4' }}>Maturação</span>
        </h2>
      </div>

      {/* Timeline */}
      <div className="relative w-full max-w-6xl z-10">
        {/* Connector line */}
        <div
          className="absolute hidden md:block"
          style={{ top: '52px', left: '12.5%', right: '12.5%', height: '2px', background: 'linear-gradient(90deg, #7C3AED, #2563EB, #06B6D4, #D946EF)', opacity: 0.35 }}
        />

        {/* Phase cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {phases.map((phase, i) => (
            <div key={i} className="flex flex-col items-center text-center">
              {/* Circle */}
              <div
                className="relative z-10 w-[52px] h-[52px] rounded-full flex items-center justify-center text-xl mb-5 flex-shrink-0"
                style={{ background: phase.bg, border: `2px solid ${phase.color}`, boxShadow: `0 0 20px ${phase.color}45` }}
              >
                {phase.icon}
              </div>

              <Card
                className="w-full text-left"
                style={{ background: phase.bg, border: `1px solid ${phase.border}` }}
              >
                <CardContent className="p-4">
                  <Badge
                    className="mb-1.5 text-[10px] font-black tracking-widest"
                    style={{ background: `${phase.color}20`, color: phase.color, border: `1px solid ${phase.color}35` }}
                  >
                    FASE {phase.num}
                  </Badge>
                  <p className="text-white font-bold text-sm mb-3">{phase.period}</p>
                  <ul className="space-y-1.5">
                    {phase.items.map((item, j) => (
                      <li key={j} className="flex items-start gap-2 text-xs leading-snug" style={{ color: 'rgba(255,255,255,0.6)' }}>
                        <span style={{ color: phase.color }} className="mt-0.5 flex-shrink-0">•</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom note */}
      <Badge
        variant="secondary"
        className="mt-8 px-5 py-2 text-sm font-normal bg-white/4 text-white/50 border-white/8 relative z-10"
      >
        📅 Resultados tangíveis já a partir do <strong className="text-white/75 ml-1 mr-1">1º mês</strong> — escala real a partir do <strong className="text-white/75 ml-1">4º mês</strong>
      </Badge>
    </div>
  )
}
