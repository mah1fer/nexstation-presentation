const costItems = [
  { role: 'Coordenador de Projetos', monthly: 4000 },
  { role: 'Gestor de Performance', monthly: 2500 },
  { role: 'Designer Gráfico', monthly: 2500 },
  { role: 'Ferramentas e automações', monthly: 2000 },
  { role: 'CRM', monthly: 500 },
  { role: 'Treinamento Comercial', monthly: 1000 },
  { role: 'Alinhamento Comercial', monthly: 500 },
]

const totalMonthly = costItems.reduce((acc, i) => acc + i.monthly, 0)
const totalSixMonths = totalMonthly * 6
const nexPrice = 15000

function fmt(n: number) {
  return n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 })
}

export default function S7ValuePrice() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center px-10 relative overflow-hidden">
      {/* Background */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: '10%', right: '5%', width: '35%', height: '50%',
          background: 'radial-gradient(ellipse, rgba(124,58,237,0.1) 0%, transparent 70%)',
        }}
      />

      {/* Header */}
      <div className="text-center mb-8 relative z-10">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] mb-3" style={{ color: '#7C3AED' }}>
          Transparência total
        </p>
        <h2 className="text-4xl md:text-5xl font-black text-white">
          Valor <span className="text-white/40">×</span> Preço{' '}
          <span className="gradient-text">→ Custo Real</span>
        </h2>
      </div>

      <div className="flex flex-col md:flex-row gap-6 w-full max-w-5xl relative z-10 items-start">
        {/* Cost table */}
        <div
          className="flex-1 rounded-2xl overflow-hidden"
          style={{ border: '1px solid rgba(255,255,255,0.08)', background: 'rgba(255,255,255,0.03)' }}
        >
          <div
            className="px-5 py-3 text-xs font-bold uppercase tracking-widest text-white/40"
            style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}
          >
            Operação completa em 6 meses
          </div>
          {costItems.map((item, i) => (
            <div
              key={i}
              className="flex items-center justify-between px-5 py-3"
              style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}
            >
              <span className="text-white/65 text-sm">{item.role}</span>
              <div className="text-right">
                <span className="text-white/80 text-sm font-semibold">{fmt(item.monthly)}<span className="text-white/30">/mês</span></span>
              </div>
            </div>
          ))}
          {/* Totals */}
          <div
            className="px-5 py-4"
            style={{ borderTop: '1px solid rgba(255,255,255,0.12)', background: 'rgba(255,255,255,0.03)' }}
          >
            <div className="flex justify-between mb-1">
              <span className="text-white/50 text-sm">Mensal</span>
              <span className="text-white font-bold text-sm">{fmt(totalMonthly)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-white/50 text-sm">Total 6 meses</span>
              <span className="text-white font-bold">{fmt(totalSixMonths)}</span>
            </div>
          </div>
        </div>

        {/* Pricing reveal */}
        <div className="flex flex-col gap-4 w-full md:w-72 flex-shrink-0">
          {/* What it costs */}
          <div
            className="p-5 rounded-2xl text-center"
            style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}
          >
            <p className="text-white/40 text-xs uppercase tracking-widest mb-2">Custo real da operação</p>
            <p className="text-3xl font-black text-white/40 line-through">{fmt(totalSixMonths)}</p>
            <p className="text-white/30 text-xs mt-1">em 6 meses</p>
          </div>

          {/* Discount arrow */}
          <div className="text-center text-white/25 text-2xl">↓</div>

          {/* NexStation price */}
          <div
            className="p-6 rounded-2xl text-center relative overflow-hidden"
            style={{
              background: 'linear-gradient(135deg, rgba(124,58,237,0.25), rgba(37,99,235,0.2))',
              border: '1px solid rgba(124,58,237,0.5)',
              boxShadow: '0 0 50px rgba(124,58,237,0.2)',
            }}
          >
            <div
              className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-xs font-black"
              style={{ background: '#7C3AED', color: 'white' }}
            >
              80% OFF
            </div>
            <p className="text-white/60 text-xs uppercase tracking-widest mb-1">Com a NexStation</p>
            <p className="text-5xl font-black text-white mb-1">{fmt(nexPrice)}</p>
            <p className="text-white/50 text-sm">em 6 meses</p>
            <p className="text-white/40 text-xs mt-1">≈ {fmt(nexPrice / 6)}/mês</p>

            <div
              className="mt-4 pt-3 text-xs text-white/50"
              style={{ borderTop: '1px solid rgba(255,255,255,0.1)' }}
            >
              Você economiza{' '}
              <span className="font-black text-white">{fmt(totalSixMonths - nexPrice)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
