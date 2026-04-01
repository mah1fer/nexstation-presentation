import { Badge } from '@/components/ui/badge'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'

const pillars = [
  {
    num: '01',
    name: 'EXPLORAÇÃO',
    icon: '🔍',
    color: '#7C3AED',
    border: 'rgba(124,58,237,0.35)',
    bg: 'rgba(124,58,237,0.08)',
    description:
      'Teste de criativos, públicos, ofertas e plataformas (Meta + Google Ads). O ciclo se repete infinitamente — sem estagnação.',
    tag: 'Ciclo contínuo e infinito',
  },
  {
    num: '02',
    name: 'LAPIDAÇÃO',
    icon: '💎',
    color: '#2563EB',
    border: 'rgba(37,99,235,0.35)',
    bg: 'rgba(37,99,235,0.08)',
    description:
      'Os melhores ativos ganham variações. Objetivo: menor custo por lead + perfil de lead mais qualificado para o seu produto.',
    tag: 'Otimização orientada a dados',
  },
  {
    num: '03',
    name: 'ESCALA',
    icon: '🚀',
    color: '#06B6D4',
    border: 'rgba(6,182,212,0.35)',
    bg: 'rgba(6,182,212,0.08)',
    description:
      'Com a melhor combinação validada: mantemos o orçamento, aumentamos o investimento ou multiplicamos canais (Google Ads, TikTok Ads).',
    tag: 'Crescimento previsível',
  },
  {
    num: '04',
    name: 'EXTRAÇÃO',
    icon: '🎯',
    color: '#D946EF',
    border: 'rgba(217,70,239,0.35)',
    bg: 'rgba(217,70,239,0.08)',
    description:
      'Remarketing de quem engajou + Lookalike dos melhores leads = novos públicos inteligentes. Cada real investido rende mais.',
    tag: 'Máxima eficiência do budget',
  },
]

function CheckIcon({ color }: { color: string }) {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" className="flex-shrink-0">
      <path d="M20 6L9 17l-5-5" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default function S3Solution() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center px-10 relative overflow-hidden">
      <div className="absolute pointer-events-none" style={{ top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '70%', height: '70%', background: 'radial-gradient(ellipse, rgba(124,58,237,0.07) 0%, transparent 70%)' }} />

      {/* Header */}
      <div className="text-center mb-7 relative z-10">
        <Badge className="mb-3 text-xs tracking-widest uppercase font-bold" style={{ background: 'rgba(124,58,237,0.2)', color: '#7C3AED', border: '1px solid rgba(124,58,237,0.35)' }}>
          Como fazemos diferente
        </Badge>
        <h2 className="text-4xl md:text-5xl font-black text-white">
          Metodologia{' '}
          <span className="gradient-text">4 Pilares NexStation</span>
        </h2>
      </div>

      {/* Accordion */}
      <Accordion
        defaultValue={[0, 1, 2, 3]}
        className="w-full max-w-3xl relative z-10 gap-2"
      >
        {pillars.map((p, i) => (
          <AccordionItem
            key={i}
            value={i}
            className="mb-2 rounded-xl overflow-hidden border-none"
            style={{ background: p.bg, border: `1px solid ${p.border}` }}
          >
            <AccordionTrigger className="px-5 py-3 hover:no-underline hover:bg-white/4 transition-colors">
              <div className="flex items-center gap-3">
                <span className="text-lg">{p.icon}</span>
                <Badge
                  className="text-[10px] font-black tracking-widest px-2 py-0.5"
                  style={{ background: `${p.color}20`, color: p.color, border: `1px solid ${p.color}40` }}
                >
                  PILAR {p.num}
                </Badge>
                <span className="font-black text-white text-sm tracking-wide">{p.name}</span>
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-5 pb-4">
              <p className="text-muted-foreground text-sm leading-relaxed mb-2">{p.description}</p>
              <div className="flex items-center gap-1.5 text-xs font-semibold" style={{ color: p.color }}>
                <CheckIcon color={p.color} />
                {p.tag}
              </div>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>

      {/* Flow + extras */}
      <div className="flex flex-wrap items-center justify-center gap-2 mt-5 relative z-10">
        {pillars.map((p, i) => (
          <span key={i} className="flex items-center gap-1.5">
            <Badge
              className="text-[10px] font-bold"
              style={{ background: `${p.color}15`, color: p.color, border: `1px solid ${p.color}35` }}
            >
              {p.name}
            </Badge>
            {i < pillars.length - 1 && <span className="text-white/20 text-xs">→</span>}
          </span>
        ))}
        <span className="text-white/20 text-xs ml-1">↺</span>
      </div>

      {/* Extras */}
      <div className="flex flex-wrap justify-center gap-2 mt-3 relative z-10">
        {[
          '✅ Feedbacks contínuos sobre qualidade dos leads',
          '📈 Plano de crescimento baseado no faturamento atual e desejado',
        ].map((item, i) => (
          <Badge key={i} variant="secondary" className="px-3 py-1 text-xs text-white/60 bg-white/5 border-white/10">
            {item}
          </Badge>
        ))}
      </div>
    </div>
  )
}
