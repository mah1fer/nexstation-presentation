import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'

const problems = [
  'Coletam informações básicas dos produtos/serviços',
  'Sobem campanhas com pressa, sem atenção a detalhes',
  'Geram volume, mas sem qualidade',
  { text: 'Não passam da fase de Exploração', detail: 'testam anúncios, mas não lapidam variações' },
  'Não rastreiam os melhores leads (mantêm no "achismo")',
  'Não se importam com feedbacks sobre qualidade dos leads',
  'Não mantêm anúncios campeões pelo tempo necessário',
  'Não filtram leads pelos anúncios ou formulários',
]

const results = ['Alto Volume', 'Baixa Qualidade', 'Sem Escala', 'CAC Alto']

function AlertIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="flex-shrink-0 mt-0.5">
      <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" stroke="#EF4444" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="12" y1="9" x2="12" y2="13" stroke="#EF4444" strokeWidth="2" strokeLinecap="round" />
      <line x1="12" y1="17" x2="12.01" y2="17" stroke="#EF4444" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  )
}

export default function S2Problem() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center px-12 relative overflow-hidden">
      <div className="absolute pointer-events-none" style={{ top: '-5%', left: '50%', transform: 'translateX(-50%)', width: '40%', height: '40%', background: 'radial-gradient(ellipse, rgba(239,68,68,0.1) 0%, transparent 70%)' }} />

      {/* Header */}
      <div className="text-center mb-7 relative z-10">
        <Badge variant="destructive" className="mb-3 text-xs tracking-widest uppercase font-bold">
          O que 90% das agências fazem
        </Badge>
        <h2 className="text-4xl md:text-5xl font-black text-white">
          Por que os <span style={{ color: '#EF4444' }}>resultados não chegam?</span>
        </h2>
      </div>

      {/* Problems grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 w-full max-w-4xl relative z-10 mb-7">
        {problems.map((problem, i) => {
          const isObj = typeof problem === 'object'
          return (
            <div
              key={i}
              className="flex items-start gap-3 px-4 py-3 rounded-xl"
              style={{ background: 'rgba(239,68,68,0.06)', border: '1px solid rgba(239,68,68,0.18)' }}
            >
              <AlertIcon />
              <div>
                <p className="text-foreground/85 text-sm leading-snug">
                  {isObj ? problem.text : problem}
                </p>
                {isObj && (
                  <p className="text-red-400/65 text-xs mt-0.5 italic">→ {problem.detail}</p>
                )}
              </div>
            </div>
          )
        })}
      </div>

      <Separator className="w-full max-w-4xl bg-white/8 mb-7" />

      {/* Result bar */}
      <div
        className="w-full max-w-4xl rounded-xl px-5 py-4 relative z-10"
        style={{ background: 'rgba(239,68,68,0.12)', border: '1px solid rgba(239,68,68,0.3)' }}
      >
        <p className="text-center text-white/40 text-xs uppercase tracking-widest mb-3 font-semibold">
          O resultado disso tudo:
        </p>
        <div className="flex flex-wrap items-center justify-center gap-2">
          {results.map((r, i) => (
            <span key={i} className="flex items-center gap-2">
              <Badge
                className="font-black text-sm px-3 py-1"
                style={{ background: 'rgba(239,68,68,0.2)', color: '#EF4444', border: '1px solid rgba(239,68,68,0.35)' }}
              >
                {r}
              </Badge>
              {i < results.length - 1 && (
                <span className="text-red-700 font-black">|</span>
              )}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
