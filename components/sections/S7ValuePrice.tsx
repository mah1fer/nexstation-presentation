import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'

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
      <div className="absolute pointer-events-none" style={{ top: '10%', right: '5%', width: '35%', height: '50%', background: 'radial-gradient(ellipse, rgba(124,58,237,0.1) 0%, transparent 70%)' }} />

      {/* Header */}
      <div className="text-center mb-8 relative z-10">
        <Badge className="mb-3 text-xs tracking-widest uppercase font-bold" style={{ background: 'rgba(124,58,237,0.15)', color: '#7C3AED', border: '1px solid rgba(124,58,237,0.3)' }}>
          Transparência total
        </Badge>
        <h2 className="text-4xl md:text-5xl font-black text-white">
          Valor <span className="text-white/30">×</span> Preço{' '}
          <span className="gradient-text">→ Custo Real</span>
        </h2>
      </div>

      <div className="flex flex-col md:flex-row gap-5 w-full max-w-5xl relative z-10 items-start">
        {/* Cost table */}
        <Card className="flex-1">
          <CardHeader className="pb-0">
            <p className="text-muted-foreground text-xs uppercase tracking-widest font-semibold">
              Operação completa em 6 meses
            </p>
          </CardHeader>
          <CardContent className="pt-4">
            <div className="space-y-0">
              {costItems.map((item, i) => (
                <div key={i}>
                  <div className="flex items-center justify-between py-2.5">
                    <span className="text-muted-foreground text-sm">{item.role}</span>
                    <span className="text-white/80 text-sm font-semibold">
                      {fmt(item.monthly)}<span className="text-muted-foreground font-normal">/mês</span>
                    </span>
                  </div>
                  {i < costItems.length - 1 && <Separator className="bg-white/5" />}
                </div>
              ))}
            </div>

            <Separator className="my-3 bg-white/12" />

            <div className="space-y-1.5">
              <div className="flex justify-between">
                <span className="text-muted-foreground text-sm">Mensal</span>
                <span className="text-white font-bold text-sm">{fmt(totalMonthly)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground text-sm">Total 6 meses</span>
                <span className="text-white font-bold">{fmt(totalSixMonths)}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Pricing reveal */}
        <div className="flex flex-col gap-4 w-full md:w-72 flex-shrink-0">
          {/* What it costs */}
          <Card>
            <CardContent className="p-5 text-center">
              <p className="text-muted-foreground text-xs uppercase tracking-widest mb-2">Custo real da operação</p>
              <p className="text-3xl font-black text-muted-foreground line-through">{fmt(totalSixMonths)}</p>
              <p className="text-muted-foreground text-xs mt-1">em 6 meses</p>
            </CardContent>
          </Card>

          <div className="text-center text-muted-foreground text-xl">↓</div>

          {/* NexStation price */}
          <Card
            className="relative overflow-hidden"
            style={{
              background: 'linear-gradient(135deg, rgba(124,58,237,0.2), rgba(37,99,235,0.15))',
              border: '1px solid rgba(124,58,237,0.5)',
              boxShadow: '0 0 50px rgba(124,58,237,0.18)',
            }}
          >
            <Badge
              className="absolute top-3 right-3 font-black"
              style={{ background: '#7C3AED', color: 'white', border: 'none' }}
            >
              80% OFF
            </Badge>
            <CardContent className="p-6 text-center">
              <p className="text-muted-foreground text-xs uppercase tracking-widest mb-1">Com a NexStation</p>
              <p className="text-5xl font-black text-white mb-1">{fmt(nexPrice)}</p>
              <p className="text-muted-foreground text-sm">em 6 meses</p>
              <p className="text-muted-foreground text-xs mt-0.5">≈ {fmt(nexPrice / 6)}/mês</p>

              <Separator className="my-4 bg-white/10" />

              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Você economiza</span>
                <span className="text-white font-black">{fmt(totalSixMonths - nexPrice)}</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
