import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'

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
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" className="flex-shrink-0 mt-0.5">
      <circle cx="12" cy="12" r="10" fill="rgba(124,58,237,0.2)" stroke="#7C3AED" strokeWidth="1.5" />
      <path d="M8 12l3 3 5-5" stroke="#7C3AED" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default function S9FinalOffer() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center px-10 relative overflow-hidden">
      <div className="absolute pointer-events-none" style={{ top: '-10%', left: '50%', transform: 'translateX(-50%)', width: '80%', height: '60%', background: 'radial-gradient(ellipse, rgba(124,58,237,0.15) 0%, transparent 65%)' }} />

      {/* Header */}
      <div className="text-center mb-7 relative z-10">
        <Badge className="mb-3 text-xs font-black uppercase tracking-widest" style={{ background: 'rgba(124,58,237,0.2)', color: '#7C3AED', border: '1px solid rgba(124,58,237,0.4)' }}>
          Oferta Exclusiva — Plano Assessor NexStation
        </Badge>
        <h2 className="text-4xl md:text-5xl font-black text-white">
          Tudo que você precisa,{' '}
          <span className="gradient-text">pronto pra rodar</span>
        </h2>
      </div>

      <div className="flex flex-col md:flex-row gap-5 w-full max-w-5xl relative z-10">
        {/* Deliverables card */}
        <Card className="flex-1">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm text-muted-foreground uppercase tracking-widest font-semibold">
              O que está incluso
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {deliverables.map((item, i) => (
                <div key={i} className="flex items-start gap-2.5">
                  <CheckIcon />
                  <span className="text-white/75 text-sm leading-snug">{item}</span>
                </div>
              ))}
            </div>

            <Separator className="my-4 bg-white/8" />

            <div>
              <p className="text-muted-foreground text-xs uppercase tracking-widest font-semibold mb-3">
                🎁 Bônus inclusos
              </p>
              <div className="space-y-2">
                {bonuses.map((b, i) => (
                  <div key={i} className="flex items-center justify-between">
                    <div>
                      <span className="text-white/70 text-sm">{b.label}</span>
                      <span className="text-muted-foreground text-xs ml-2">({b.detail})</span>
                    </div>
                    <span className="text-muted-foreground text-sm line-through ml-3 flex-shrink-0">{b.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Price + CTA card */}
        <div className="flex flex-col gap-4 w-full md:w-72 flex-shrink-0">
          <Card
            className="flex-1 relative overflow-hidden"
            style={{
              background: 'linear-gradient(145deg, rgba(124,58,237,0.2), rgba(37,99,235,0.15))',
              border: '1px solid rgba(124,58,237,0.45)',
              boxShadow: '0 0 60px rgba(124,58,237,0.18)',
            }}
          >
            <CardHeader>
              <CardDescription className="uppercase tracking-widest text-xs">
                Investimento total 6 meses
              </CardDescription>
              <CardTitle className="text-5xl font-black text-white">R$15.000</CardTitle>
              <CardDescription>≈ R$2.500/mês</CardDescription>
            </CardHeader>

            <CardContent>
              <Badge variant="secondary" className="w-full justify-center py-1.5 mb-4 bg-white/8 text-white/60 border-white/10">
                Plano <strong className="text-white ml-1">Assessor</strong> — 6 meses
              </Badge>

              <Separator className="mb-3 bg-white/10" />

              <div className="space-y-2">
                {[
                  { label: 'Valor real da operação', value: 'R$78.000', strike: true },
                  { label: 'Bônus inclusos', value: 'R$4.500', strike: true },
                  { label: 'Você paga apenas', value: 'R$15.000', highlight: true },
                ].map((row, i) => (
                  <div key={i} className="flex justify-between items-center text-sm">
                    <span className="text-muted-foreground">{row.label}</span>
                    <span className={row.strike ? 'text-muted-foreground line-through' : row.highlight ? 'text-white font-black' : 'text-white/60'}>
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>

            <CardFooter className="flex-col gap-3 border-none bg-transparent">
              <Button
                className="w-full py-5 font-black text-base rounded-xl"
                style={{
                  background: 'linear-gradient(135deg, #7C3AED, #2563EB)',
                  boxShadow: '0 0 30px rgba(124,58,237,0.4)',
                  border: 'none',
                }}
              >
                Quero começar agora →
              </Button>
              <p className="text-center text-muted-foreground text-xs">
                Vagas limitadas por região — exclusividade garantida
              </p>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  )
}
