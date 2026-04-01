'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'

interface Inputs {
  investimento: number
  custoPorLead: number
  taxaVisita: number
  taxaVenda: number
  ticketMedio: number
  comissao: number
}

function fmt(n: number) {
  return n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 })
}
function fmtN(n: number) {
  return n.toLocaleString('pt-BR', { maximumFractionDigits: 0 })
}

function Field({
  label, value, onChange, prefix, suffix, step = 1, min = 0,
}: {
  label: string; value: number; onChange: (v: number) => void
  prefix?: string; suffix?: string; step?: number; min?: number
}) {
  return (
    <div>
      <label className="block text-muted-foreground text-xs uppercase tracking-wide mb-1.5 font-semibold">
        {label}
      </label>
      <div
        className="flex items-center rounded-xl overflow-hidden"
        style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)' }}
      >
        {prefix && (
          <span className="px-3 py-2.5 text-muted-foreground text-sm flex-shrink-0" style={{ borderRight: '1px solid rgba(255,255,255,0.08)' }}>
            {prefix}
          </span>
        )}
        <input
          type="number"
          value={value}
          min={min}
          step={step}
          onChange={(e) => onChange(parseFloat(e.target.value) || 0)}
          className="flex-1 bg-transparent px-3 py-2.5 text-white text-sm outline-none min-w-0"
        />
        {suffix && (
          <span className="px-3 py-2.5 text-muted-foreground text-sm flex-shrink-0" style={{ borderLeft: '1px solid rgba(255,255,255,0.08)' }}>
            {suffix}
          </span>
        )}
      </div>
    </div>
  )
}

function ROIContent() {
  const [inputs, setInputs] = useState<Inputs>({
    investimento: 3000, custoPorLead: 30, taxaVisita: 10,
    taxaVenda: 20, ticketMedio: 500000, comissao: 5,
  })
  const set = (key: keyof Inputs) => (v: number) => setInputs((prev) => ({ ...prev, [key]: v }))

  const leads = inputs.custoPorLead > 0 ? Math.floor(inputs.investimento / inputs.custoPorLead) : 0
  const visitas = Math.floor(leads * (inputs.taxaVisita / 100))
  const vendas = Math.floor(visitas * (inputs.taxaVenda / 100))
  const comissao = vendas * inputs.ticketMedio * (inputs.comissao / 100)
  const roi = inputs.investimento > 0 ? ((comissao - inputs.investimento) / inputs.investimento) * 100 : 0

  return (
    <div className="flex flex-col gap-5">
      <div className="grid grid-cols-2 gap-3">
        <Field label="Investimento mensal" value={inputs.investimento} onChange={set('investimento')} prefix="R$" step={500} />
        <Field label="Custo por lead estimado" value={inputs.custoPorLead} onChange={set('custoPorLead')} prefix="R$" step={5} min={1} />
        <Field label="Taxa conversão em visitas" value={inputs.taxaVisita} onChange={set('taxaVisita')} suffix="%" step={1} />
        <Field label="Taxa conversão em vendas" value={inputs.taxaVenda} onChange={set('taxaVenda')} suffix="%" step={1} />
        <Field label="Ticket médio do imóvel" value={inputs.ticketMedio} onChange={set('ticketMedio')} prefix="R$" step={50000} />
        <Field label="Comissão" value={inputs.comissao} onChange={set('comissao')} suffix="%" step={0.5} />
      </div>

      <Separator className="bg-white/8" />

      <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
        {[
          { label: 'Leads', value: fmtN(leads), color: '#7C3AED' },
          { label: 'Visitas', value: fmtN(visitas), color: '#2563EB' },
          { label: 'Vendas', value: fmtN(vendas), color: '#06B6D4' },
          { label: 'Comissão', value: fmt(comissao), color: '#D946EF' },
          {
            label: 'ROI', value: `${roi >= 0 ? '+' : ''}${fmtN(roi)}%`,
            color: roi >= 0 ? '#22c55e' : '#ef4444',
          },
        ].map((r, i) => (
          <div
            key={i}
            className="p-3 rounded-xl text-center"
            style={{ background: `${r.color}12`, border: `1px solid ${r.color}30` }}
          >
            <p className="text-white/40 text-[10px] uppercase tracking-wide mb-1">{r.label}</p>
            <p className="font-black text-base" style={{ color: r.color }}>{r.value}</p>
          </div>
        ))}
      </div>

      <p className="text-muted-foreground text-xs text-center">
        Simulação baseada nos parâmetros inseridos. Resultados reais variam conforme o produto e mercado.
      </p>
    </div>
  )
}

export default function S8ROICalculator() {
  const [open, setOpen] = useState(false)

  return (
    <div className="w-full h-full flex flex-col items-center justify-center px-12 relative overflow-hidden">
      <div className="absolute pointer-events-none" style={{ top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: '60%', height: '60%', background: 'radial-gradient(ellipse, rgba(6,182,212,0.08) 0%, transparent 70%)' }} />

      {/* Teaser */}
      <div className="text-center relative z-10 max-w-xl">
        <Badge className="mb-4 text-xs tracking-widest uppercase font-bold" style={{ background: 'rgba(6,182,212,0.15)', color: '#06B6D4', border: '1px solid rgba(6,182,212,0.3)' }}>
          Simule seu cenário
        </Badge>
        <h2 className="text-5xl md:text-6xl font-black text-white mb-4">
          Calculadora de <span style={{ color: '#06B6D4' }}>ROI</span>
        </h2>
        <p className="text-muted-foreground text-lg mb-3">
          Descubra quantos leads, visitas e vendas você pode gerar com seu investimento atual.
        </p>
        <p className="text-muted-foreground text-sm mb-10">
          Preencha os parâmetros do seu negócio e veja a projeção em tempo real.
        </p>

        {/* Example numbers */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {[
            { label: 'Investimento', value: 'R$ 3.000/mês', color: '#7C3AED' },
            { label: 'Leads', value: '~100/mês', color: '#2563EB' },
            { label: 'Comissão est.', value: 'R$ 50.000+', color: '#06B6D4' },
          ].map((item, i) => (
            <div key={i} className="px-4 py-2 rounded-xl text-center" style={{ background: `${item.color}10`, border: `1px solid ${item.color}25` }}>
              <p className="text-white/40 text-[10px] uppercase tracking-wide">{item.label}</p>
              <p className="font-black text-sm mt-0.5" style={{ color: item.color }}>{item.value}</p>
            </div>
          ))}
        </div>

        <Button
          size="lg"
          className="px-10 py-6 text-base font-black rounded-2xl"
          style={{
            background: 'linear-gradient(135deg, #06B6D4, #7C3AED)',
            boxShadow: '0 0 40px rgba(6,182,212,0.3)',
            border: 'none',
          }}
          onClick={() => setOpen(true)}
        >
          Simular meu ROI →
        </Button>
      </div>

      {/* Dialog */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent
          className="max-w-3xl"
          style={{
            background: '#100e27',
            border: '1px solid rgba(255,255,255,0.1)',
            boxShadow: '0 0 80px rgba(6,182,212,0.15)',
          }}
        >
          <DialogHeader>
            <DialogTitle className="text-white text-xl font-black">
              Calculadora de <span style={{ color: '#06B6D4' }}>ROI</span>
            </DialogTitle>
            <DialogDescription>
              Ajuste os parâmetros e veja a projeção atualizar em tempo real.
            </DialogDescription>
          </DialogHeader>
          <ROIContent />
        </DialogContent>
      </Dialog>
    </div>
  )
}
