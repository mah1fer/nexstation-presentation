const pillars = [
  {
    num: '01',
    name: 'EXPLORAÇÃO',
    icon: '🔍',
    color: '#7C3AED',
    glow: 'rgba(124,58,237,0.25)',
    border: 'rgba(124,58,237,0.35)',
    bg: 'rgba(124,58,237,0.08)',
    description: 'Teste de criativos, públicos, ofertas e plataformas (Meta + Google).',
    tag: 'Ciclo contínuo e infinito',
  },
  {
    num: '02',
    name: 'LAPIDAÇÃO',
    icon: '💎',
    color: '#2563EB',
    glow: 'rgba(37,99,235,0.25)',
    border: 'rgba(37,99,235,0.35)',
    bg: 'rgba(37,99,235,0.08)',
    description: 'Os melhores ativos ganham variações. Objetivo: menor custo + lead mais qualificado.',
    tag: 'Otimização orientada a dados',
  },
  {
    num: '03',
    name: 'ESCALA',
    icon: '🚀',
    color: '#06B6D4',
    glow: 'rgba(6,182,212,0.25)',
    border: 'rgba(6,182,212,0.35)',
    bg: 'rgba(6,182,212,0.08)',
    description: 'Com a melhor combinação: mesmo orçamento, mais investimento ou multiplicar canais (Google / TikTok Ads).',
    tag: 'Crescimento previsível',
  },
  {
    num: '04',
    name: 'EXTRAÇÃO',
    icon: '🎯',
    color: '#D946EF',
    glow: 'rgba(217,70,239,0.25)',
    border: 'rgba(217,70,239,0.35)',
    bg: 'rgba(217,70,239,0.08)',
    description: 'Remarketing de quem engajou + Lookalike dos melhores leads → novos públicos inteligentes.',
    tag: 'Máxima eficiência do budget',
  },
]

function CheckIcon({ color }: { color: string }) {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="flex-shrink-0">
      <path d="M20 6L9 17l-5-5" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default function S3Solution() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center px-10 relative overflow-hidden">
      {/* Background glow */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
          width: '70%', height: '70%',
          background: 'radial-gradient(ellipse, rgba(124,58,237,0.08) 0%, transparent 70%)',
        }}
      />

      {/* Header */}
      <div className="text-center mb-8 relative z-10">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] mb-3" style={{ color: '#7C3AED' }}>
          Como fazemos diferente
        </p>
        <h2 className="text-4xl md:text-5xl font-black text-white">
          Metodologia{' '}
          <span className="gradient-text">4 Pilares NexStation</span>
        </h2>
      </div>

      {/* Pillar cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-6xl relative z-10 mb-6">
        {pillars.map((p, i) => (
          <div
            key={i}
            className="relative p-6 rounded-2xl flex flex-col"
            style={{ background: p.bg, border: `1px solid ${p.border}`, boxShadow: `0 0 24px ${p.glow}` }}
          >
            {/* Number badge */}
            <div
              className="text-xs font-black tracking-widest mb-3 inline-block"
              style={{ color: p.color }}
            >
              PILAR {p.num}
            </div>
            <div className="text-2xl mb-2">{p.icon}</div>
            <h3 className="text-lg font-black text-white mb-3 tracking-wide">{p.name}</h3>
            <p className="text-white/60 text-sm leading-relaxed flex-1">{p.description}</p>
            <div
              className="mt-4 pt-3 text-xs font-semibold flex items-center gap-1.5"
              style={{ borderTop: `1px solid ${p.border}`, color: p.color }}
            >
              <CheckIcon color={p.color} />
              {p.tag}
            </div>
          </div>
        ))}
      </div>

      {/* Flow arrows */}
      <div className="flex items-center gap-2 relative z-10 mb-6">
        {pillars.map((p, i) => (
          <div key={i} className="flex items-center gap-2">
            <div
              className="px-3 py-1 rounded-full text-xs font-bold"
              style={{ background: `${p.color}20`, color: p.color, border: `1px solid ${p.color}40` }}
            >
              {p.name}
            </div>
            {i < pillars.length - 1 && (
              <span className="text-white/25 text-sm">→</span>
            )}
          </div>
        ))}
        <span className="text-white/25 text-sm ml-1">↺</span>
      </div>

      {/* Extras */}
      <div className="flex flex-wrap justify-center gap-3 relative z-10">
        {[
          '✅ Feedbacks contínuos sobre qualidade dos leads',
          '📈 Plano de crescimento baseado no faturamento atual e desejado',
        ].map((item, i) => (
          <div
            key={i}
            className="px-4 py-2 rounded-full text-sm text-white/70"
            style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}
          >
            {item}
          </div>
        ))}
      </div>
    </div>
  )
}
