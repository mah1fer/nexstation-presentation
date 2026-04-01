import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'

const cases = [
  {
    client: 'Broker Remax', tag: '15 dias de campanha',
    color: '#7C3AED', border: 'rgba(124,58,237,0.35)', bg: 'rgba(124,58,237,0.08)',
    metrics: [
      { label: 'Investimento', value: 'R$ 1.183,40' },
      { label: 'Leads gerados', value: '102' },
      { label: 'Total em vendas', value: 'R$ 1.180.000' },
    ],
    roi: 'ROI +99.700%',
  },
  {
    client: 'Diego e Ana', tag: '4 meses de parceria',
    color: '#2563EB', border: 'rgba(37,99,235,0.35)', bg: 'rgba(37,99,235,0.08)',
    metrics: [
      { label: 'Investimento', value: 'R$ 8.848,06' },
      { label: 'Imóveis vendidos', value: '8 unidades' },
      { label: 'VGV Total', value: 'R$ 2.136.860' },
    ],
    roi: 'ROI +24.000%',
  },
  {
    client: 'Vianna Lima Imóveis', tag: 'Petrópolis — RJ',
    color: '#06B6D4', border: 'rgba(6,182,212,0.35)', bg: 'rgba(6,182,212,0.08)',
    metrics: [
      { label: 'Investimento', value: 'R$ 1.280,45' },
      { label: 'Produto', value: 'Cobertura' },
      { label: 'Valor da venda', value: 'R$ 1.100.000' },
    ],
    roi: 'ROI +85.900%',
  },
  {
    client: 'Imobiliária', tag: 'Apenas 4 dias',
    color: '#D946EF', border: 'rgba(217,70,239,0.35)', bg: 'rgba(217,70,239,0.08)',
    metrics: [
      { label: 'Investimento', value: 'R$ 1.317,30' },
      { label: 'Leads', value: '33' },
      { label: 'Total em vendas', value: 'R$ 1.500.000' },
    ],
    roi: 'ROI +113.900%',
  },
]

export default function S5SocialProof() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center px-10 relative overflow-hidden">
      <div className="absolute pointer-events-none" style={{ top: 0, right: 0, width: '40%', height: '50%', background: 'radial-gradient(ellipse, rgba(217,70,239,0.08) 0%, transparent 70%)' }} />

      {/* Header */}
      <div className="text-center mb-8 relative z-10">
        <Badge className="mb-3 text-xs tracking-widest uppercase font-bold" style={{ background: 'rgba(217,70,239,0.15)', color: '#D946EF', border: '1px solid rgba(217,70,239,0.3)' }}>
          Não é promessa — é histórico
        </Badge>
        <h2 className="text-4xl md:text-5xl font-black text-white">
          Resultados <span className="gradient-text-pink">Reais</span>
        </h2>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-6xl relative z-10">
        {cases.map((c, i) => (
          <Card
            key={i}
            className="flex flex-col"
            style={{ background: c.bg, border: `1px solid ${c.border}` }}
          >
            <CardHeader className="pb-2">
              <CardTitle className="text-base text-white">{c.client}</CardTitle>
              <CardDescription className="text-xs text-white/40">{c.tag}</CardDescription>
            </CardHeader>

            <CardContent className="flex-1 py-0 space-y-3">
              {c.metrics.map((m, j) => (
                <div key={j}>
                  <p className="text-white/40 text-[10px] uppercase tracking-wide mb-0.5">{m.label}</p>
                  <p className="text-white font-black text-lg leading-none">{m.value}</p>
                </div>
              ))}
            </CardContent>

            <CardFooter className="flex-col items-start pt-3 pb-4 px-6">
              <Separator className="mb-3 bg-white/8" />
              <Badge
                className="font-black tracking-wide text-sm"
                style={{ background: `${c.color}20`, color: c.color, border: `1px solid ${c.color}35` }}
              >
                {c.roi}
              </Badge>
            </CardFooter>
          </Card>
        ))}
      </div>

      <p className="mt-5 text-muted-foreground text-xs text-center relative z-10 max-w-2xl">
        * Resultados reais de clientes NexStation. Desempenho passado não garante resultados futuros — mas é o que baseamos nossa metodologia.
      </p>
    </div>
  )
}
