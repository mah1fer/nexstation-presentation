const cases = [
  {
    client: 'Broker Remax',
    color: '#7C3AED',
    border: 'rgba(124,58,237,0.4)',
    bg: 'rgba(124,58,237,0.08)',
    metrics: [
      { label: 'Investimento', value: 'R$\u00A01.183', sub: '.40' },
      { label: 'Leads gerados', value: '102' },
      { label: 'Vendas', value: 'R$\u00A01,18MI' },
    ],
    tag: '15 dias de campanha',
    roi: 'ROI +99.700%',
  },
  {
    client: 'Diego e Ana',
    color: '#2563EB',
    border: 'rgba(37,99,235,0.4)',
    bg: 'rgba(37,99,235,0.08)',
    metrics: [
      { label: 'Investimento', value: 'R$\u00A08.848' },
      { label: 'Imóveis vendidos', value: '8' },
      { label: 'VGV Total', value: 'R$\u00A02,13MI' },
    ],
    tag: '4 meses de parceria',
    roi: 'ROI +24.000%',
  },
  {
    client: 'Vianna Lima Imóveis',
    color: '#06B6D4',
    border: 'rgba(6,182,212,0.4)',
    bg: 'rgba(6,182,212,0.08)',
    metrics: [
      { label: 'Investimento', value: 'R$\u00A01.280' },
      { label: 'Imóvel', value: 'Cobertura' },
      { label: 'Venda', value: 'R$\u00A01,1MI' },
    ],
    tag: 'Petrópolis - RJ',
    roi: 'ROI +85.900%',
  },
  {
    client: 'Imobiliária',
    color: '#D946EF',
    border: 'rgba(217,70,239,0.4)',
    bg: 'rgba(217,70,239,0.08)',
    metrics: [
      { label: 'Investimento', value: 'R$\u00A01.317' },
      { label: 'Leads', value: '33' },
      { label: 'Total vendas', value: 'R$\u00A01,5MI' },
    ],
    tag: 'Apenas 4 dias',
    roi: 'ROI +113.900%',
  },
]

export default function S5SocialProof() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center px-10 relative overflow-hidden">
      {/* Background */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: 0, right: 0, width: '40%', height: '50%',
          background: 'radial-gradient(ellipse, rgba(217,70,239,0.08) 0%, transparent 70%)',
        }}
      />

      {/* Header */}
      <div className="text-center mb-8 relative z-10">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] mb-3" style={{ color: '#D946EF' }}>
          Não é promessa — é histórico
        </p>
        <h2 className="text-4xl md:text-5xl font-black text-white">
          Resultados <span className="gradient-text-pink">Reais</span>
        </h2>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-6xl relative z-10">
        {cases.map((c, i) => (
          <div
            key={i}
            className="relative p-5 rounded-2xl flex flex-col"
            style={{ background: c.bg, border: `1px solid ${c.border}` }}
          >
            {/* Client name */}
            <div className="mb-4">
              <p className="text-white font-bold text-base leading-tight">{c.client}</p>
              <p className="text-white/40 text-xs mt-0.5">{c.tag}</p>
            </div>

            {/* Metrics */}
            <div className="space-y-3 flex-1">
              {c.metrics.map((m, j) => (
                <div key={j}>
                  <p className="text-white/40 text-xs uppercase tracking-wide mb-0.5">{m.label}</p>
                  <p className="text-white font-black text-xl leading-none">
                    {m.value}
                    {m.sub && <span className="text-sm font-bold text-white/60">{m.sub}</span>}
                  </p>
                </div>
              ))}
            </div>

            {/* ROI badge */}
            <div
              className="mt-4 pt-3 text-center"
              style={{ borderTop: `1px solid ${c.border}` }}
            >
              <span
                className="text-sm font-black tracking-wide"
                style={{ color: c.color }}
              >
                {c.roi}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom note */}
      <p className="mt-6 text-white/30 text-xs text-center relative z-10">
        * Resultados reais de clientes NexStation. Desempenho passado não garante resultados futuros — mas é o que baseamos nossa metodologia.
      </p>
    </div>
  )
}
