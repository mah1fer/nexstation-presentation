const phases = [
  {
    num: '01',
    period: '10 primeiros dias',
    icon: '⚙️',
    color: '#7C3AED',
    border: 'rgba(124,58,237,0.4)',
    bg: 'rgba(124,58,237,0.1)',
    items: ['Configurações técnicas', 'Planejamento estratégico', 'Criação de anúncios'],
  },
  {
    num: '02',
    period: '1º Mês',
    icon: '🔬',
    color: '#2563EB',
    border: 'rgba(37,99,235,0.4)',
    bg: 'rgba(37,99,235,0.1)',
    items: ['Iniciar campanhas', 'Identificar custos e oportunidades', 'Otimização diária'],
  },
  {
    num: '03',
    period: '2–3 Meses',
    icon: '📊',
    color: '#06B6D4',
    border: 'rgba(6,182,212,0.4)',
    bg: 'rgba(6,182,212,0.1)',
    items: ['Coletar dados e feedbacks', 'Visitas realizadas', 'Vendas realizadas'],
  },
  {
    num: '04',
    period: '4–6 Meses',
    icon: '🚀',
    color: '#D946EF',
    border: 'rgba(217,70,239,0.4)',
    bg: 'rgba(217,70,239,0.1)',
    items: [
      'Ajustes finos e campanhas validadas',
      'Multiplicar canais',
      'Potencializar fidelização',
      'Replanejamento para escala',
    ],
  },
]

export default function S4Maturity() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center px-10 relative overflow-hidden">
      {/* Background gradient */}
      <div
        className="absolute pointer-events-none"
        style={{
          bottom: 0, left: 0, right: 0, height: '50%',
          background: 'linear-gradient(0deg, rgba(37,99,235,0.06) 0%, transparent 100%)',
        }}
      />

      {/* Header */}
      <div className="text-center mb-12 relative z-10">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] mb-3" style={{ color: '#06B6D4' }}>
          Sua jornada com a NexStation
        </p>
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
          style={{
            top: '52px',
            left: '12.5%',
            right: '12.5%',
            height: '2px',
            background: 'linear-gradient(90deg, #7C3AED, #2563EB, #06B6D4, #D946EF)',
            opacity: 0.4,
          }}
        />

        {/* Phase cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {phases.map((phase, i) => (
            <div key={i} className="flex flex-col items-center text-center">
              {/* Circle */}
              <div
                className="relative z-10 w-[52px] h-[52px] rounded-full flex items-center justify-center text-xl mb-5 flex-shrink-0"
                style={{
                  background: phase.bg,
                  border: `2px solid ${phase.color}`,
                  boxShadow: `0 0 20px ${phase.color}50`,
                }}
              >
                {phase.icon}
              </div>

              {/* Card */}
              <div
                className="w-full p-5 rounded-2xl text-left"
                style={{ background: phase.bg, border: `1px solid ${phase.border}` }}
              >
                <div
                  className="text-xs font-black tracking-widest mb-1"
                  style={{ color: phase.color }}
                >
                  FASE {phase.num}
                </div>
                <div className="text-white font-bold text-sm mb-3">{phase.period}</div>
                <ul className="space-y-1.5">
                  {phase.items.map((item, j) => (
                    <li key={j} className="flex items-start gap-2 text-white/65 text-xs leading-snug">
                      <span style={{ color: phase.color }} className="mt-0.5 flex-shrink-0">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom note */}
      <div
        className="mt-8 px-6 py-3 rounded-full text-sm text-white/50 relative z-10"
        style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}
      >
        📅 Resultados tangíveis já a partir do <strong className="text-white/80">1º mês</strong> — escala real a partir do <strong className="text-white/80">4º mês</strong>
      </div>
    </div>
  )
}
