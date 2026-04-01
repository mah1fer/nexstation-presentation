const deliverables = [
  'Gestão completa de tráfego pago (Meta + Google Ads)',
  'Planejamento estratégico mensal',
  'Criação de criativos e copywriting',
  'Relatórios semanais de performance',
  'Feedbacks e reuniões de alinhamento',
  'Otimização diária das campanhas',
  'Rastreamento e qualificação de leads',
  'Suporte prioritário via WhatsApp',
]

const bonuses = [
  { label: 'Setup completo', value: 'R$ 2.000', detail: 'configurações, pixel, rastreamento' },
  { label: 'Treinamento comercial', value: 'R$ 1.000', detail: 'como atender o lead da NexStation' },
  { label: 'Plano de escala', value: 'R$ 1.500', detail: 'roadmap dos próximos 6 meses' },
]

function CheckIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="flex-shrink-0 mt-0.5">
      <circle cx="12" cy="12" r="10" fill="rgba(124,58,237,0.2)" stroke="#7C3AED" strokeWidth="1.5" />
      <path d="M8 12l3 3 5-5" stroke="#7C3AED" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default function S9FinalOffer() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center px-10 relative overflow-hidden">
      {/* Background glows */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: '-10%', left: '50%', transform: 'translateX(-50%)',
          width: '80%', height: '60%',
          background: 'radial-gradient(ellipse, rgba(124,58,237,0.15) 0%, transparent 65%)',
        }}
      />

      {/* Header */}
      <div className="text-center mb-8 relative z-10">
        <div
          className="inline-block px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest mb-4"
          style={{ background: 'rgba(124,58,237,0.2)', border: '1px solid rgba(124,58,237,0.4)', color: '#7C3AED' }}
        >
          Oferta Exclusiva — Assessor NexStation
        </div>
        <h2 className="text-4xl md:text-5xl font-black text-white">
          Tudo que você precisa,{' '}
          <span className="gradient-text">pronto pra rodar</span>
        </h2>
      </div>

      <div className="flex flex-col md:flex-row gap-5 w-full max-w-5xl relative z-10">
        {/* Deliverables */}
        <div
          className="flex-1 p-6 rounded-2xl"
          style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}
        >
          <p className="text-white/40 text-xs uppercase tracking-widest font-semibold mb-4">
            O que está incluso
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            {deliverables.map((item, i) => (
              <div key={i} className="flex items-start gap-2.5">
                <CheckIcon />
                <span className="text-white/75 text-sm leading-snug">{item}</span>
              </div>
            ))}
          </div>

          {/* Bonuses */}
          <div className="mt-5 pt-5" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
            <p className="text-white/40 text-xs uppercase tracking-widest font-semibold mb-3">
              🎁 Bônus inclusos
            </p>
            <div className="flex flex-col gap-2">
              {bonuses.map((b, i) => (
                <div key={i} className="flex items-center justify-between">
                  <div>
                    <span className="text-white/70 text-sm">{b.label}</span>
                    <span className="text-white/35 text-xs ml-2">({b.detail})</span>
                  </div>
                  <span className="text-white/40 text-sm line-through ml-3 flex-shrink-0">{b.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Price & CTA */}
        <div className="flex flex-col gap-4 w-full md:w-72 flex-shrink-0">
          {/* Price card */}
          <div
            className="p-6 rounded-2xl text-center relative overflow-hidden flex-1"
            style={{
              background: 'linear-gradient(145deg, rgba(124,58,237,0.2), rgba(37,99,235,0.15))',
              border: '1px solid rgba(124,58,237,0.45)',
              boxShadow: '0 0 60px rgba(124,58,237,0.2)',
            }}
          >
            <p className="text-white/50 text-xs uppercase tracking-widest mb-1">Investimento total 6 meses</p>
            <p className="text-5xl font-black text-white mb-1">R$15.000</p>
            <p className="text-white/40 text-sm">≈ R$2.500/mês</p>

            <div
              className="mt-4 pt-3 mb-4 text-xs text-white/40"
              style={{ borderTop: '1px solid rgba(255,255,255,0.08)', borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: '12px' }}
            >
              Plano <span className="text-white/70 font-bold">Assessor</span> — 6 meses de parceria
            </div>

            <div className="space-y-2.5">
              {[
                { label: 'Valor real da operação', value: 'R$78.000', strike: true },
                { label: 'Bônus inclusos', value: 'R$4.500', strike: true },
                { label: 'Você paga apenas', value: 'R$15.000', highlight: true },
              ].map((row, i) => (
                <div key={i} className="flex justify-between items-center text-sm">
                  <span className="text-white/40">{row.label}</span>
                  <span
                    className={row.strike ? 'text-white/30 line-through' : row.highlight ? 'text-white font-black' : 'text-white/60'}
                  >
                    {row.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <button
            className="w-full py-4 rounded-2xl font-black text-white text-base tracking-wide transition-all duration-300 hover:scale-105 hover:shadow-2xl"
            style={{
              background: 'linear-gradient(135deg, #7C3AED, #2563EB)',
              boxShadow: '0 0 30px rgba(124,58,237,0.4)',
            }}
          >
            Quero começar agora →
          </button>

          <p className="text-center text-white/25 text-xs">
            Vagas limitadas por região — garantia de exclusividade
          </p>
        </div>
      </div>
    </div>
  )
}
