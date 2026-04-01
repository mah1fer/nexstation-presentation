'use client'

import { useState } from 'react'

interface Inputs {
  investimento: number
  custoPorLead: number
  taxaVisita: number
  taxaVenda: number
  ticketMedio: number
  comissao: number
}

function fmt(n: number, decimals = 0) {
  return n.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })
}

function fmtNum(n: number, decimals = 0) {
  return n.toLocaleString('pt-BR', { maximumFractionDigits: decimals })
}

interface InputFieldProps {
  label: string
  value: number
  onChange: (v: number) => void
  prefix?: string
  suffix?: string
  step?: number
  min?: number
}

function InputField({ label, value, onChange, prefix, suffix, step = 1, min = 0 }: InputFieldProps) {
  return (
    <div>
      <label className="block text-white/50 text-xs uppercase tracking-wide mb-1.5 font-semibold">
        {label}
      </label>
      <div
        className="flex items-center rounded-xl overflow-hidden"
        style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)' }}
      >
        {prefix && (
          <span className="px-3 py-2.5 text-white/40 text-sm border-r flex-shrink-0" style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
            {prefix}
          </span>
        )}
        <input
          type="number"
          value={value}
          min={min}
          step={step}
          onChange={(e) => onChange(parseFloat(e.target.value) || 0)}
          className="flex-1 bg-transparent px-3 py-2.5 text-white text-sm outline-none"
          style={{ minWidth: 0 }}
        />
        {suffix && (
          <span className="px-3 py-2.5 text-white/40 text-sm border-l flex-shrink-0" style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
            {suffix}
          </span>
        )}
      </div>
    </div>
  )
}

export default function S8ROICalculator() {
  const [inputs, setInputs] = useState<Inputs>({
    investimento: 3000,
    custoPorLead: 30,
    taxaVisita: 10,
    taxaVenda: 20,
    ticketMedio: 500000,
    comissao: 5,
  })

  const set = (key: keyof Inputs) => (v: number) =>
    setInputs((prev) => ({ ...prev, [key]: v }))

  const leadsGerados = inputs.custoPorLead > 0 ? Math.floor(inputs.investimento / inputs.custoPorLead) : 0
  const visitas = Math.floor(leadsGerados * (inputs.taxaVisita / 100))
  const vendas = Math.floor(visitas * (inputs.taxaVenda / 100))
  const comissaoEstimada = vendas * inputs.ticketMedio * (inputs.comissao / 100)
  const roi = inputs.investimento > 0 ? ((comissaoEstimada - inputs.investimento) / inputs.investimento) * 100 : 0
  const roiPositive = roi >= 0

  return (
    <div className="w-full h-full flex flex-col items-center justify-center px-10 relative overflow-hidden">
      {/* Background */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: '50%', left: '50%', transform: 'translate(-50%,-50%)',
          width: '60%', height: '60%',
          background: 'radial-gradient(ellipse, rgba(6,182,212,0.07) 0%, transparent 70%)',
        }}
      />

      {/* Header */}
      <div className="text-center mb-8 relative z-10">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] mb-3" style={{ color: '#06B6D4' }}>
          Simule seu cenário
        </p>
        <h2 className="text-4xl md:text-5xl font-black text-white">
          Calculadora de{' '}
          <span style={{ color: '#06B6D4' }}>ROI</span>
        </h2>
      </div>

      <div className="flex flex-col md:flex-row gap-6 w-full max-w-5xl relative z-10">
        {/* Inputs */}
        <div
          className="flex-1 p-6 rounded-2xl"
          style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}
        >
          <p className="text-white/50 text-xs uppercase tracking-widest font-semibold mb-5">
            Parâmetros
          </p>
          <div className="grid grid-cols-2 gap-4">
            <InputField
              label="Investimento mensal"
              value={inputs.investimento}
              onChange={set('investimento')}
              prefix="R$"
              step={500}
            />
            <InputField
              label="Custo por lead estimado"
              value={inputs.custoPorLead}
              onChange={set('custoPorLead')}
              prefix="R$"
              step={5}
              min={1}
            />
            <InputField
              label="Taxa de conversão em visitas"
              value={inputs.taxaVisita}
              onChange={set('taxaVisita')}
              suffix="%"
              step={1}
              min={0}
            />
            <InputField
              label="Taxa de conversão em vendas"
              value={inputs.taxaVenda}
              onChange={set('taxaVenda')}
              suffix="%"
              step={1}
              min={0}
            />
            <InputField
              label="Ticket médio do imóvel"
              value={inputs.ticketMedio}
              onChange={set('ticketMedio')}
              prefix="R$"
              step={50000}
            />
            <InputField
              label="Comissão"
              value={inputs.comissao}
              onChange={set('comissao')}
              suffix="%"
              step={0.5}
              min={0}
            />
          </div>
        </div>

        {/* Results */}
        <div className="flex flex-col gap-3 w-full md:w-64 flex-shrink-0">
          {[
            { label: 'Leads gerados', value: fmtNum(leadsGerados), color: '#7C3AED' },
            { label: 'Visitas esperadas', value: fmtNum(visitas), color: '#2563EB' },
            { label: 'Vendas estimadas', value: fmtNum(vendas), color: '#06B6D4' },
            { label: 'Comissão estimada', value: fmt(comissaoEstimada), color: '#D946EF' },
          ].map((r, i) => (
            <div
              key={i}
              className="p-4 rounded-xl"
              style={{
                background: `${r.color}12`,
                border: `1px solid ${r.color}30`,
              }}
            >
              <p className="text-white/50 text-xs uppercase tracking-wide mb-1">{r.label}</p>
              <p className="text-white font-black text-xl" style={{ color: r.color }}>
                {r.value}
              </p>
            </div>
          ))}

          {/* ROI */}
          <div
            className="p-4 rounded-xl text-center"
            style={{
              background: roiPositive ? 'rgba(34,197,94,0.12)' : 'rgba(239,68,68,0.12)',
              border: `1px solid ${roiPositive ? 'rgba(34,197,94,0.4)' : 'rgba(239,68,68,0.4)'}`,
            }}
          >
            <p className="text-white/50 text-xs uppercase tracking-wide mb-1">ROI</p>
            <p
              className="font-black text-3xl"
              style={{ color: roiPositive ? '#22c55e' : '#ef4444' }}
            >
              {roiPositive ? '+' : ''}{fmtNum(roi, 0)}%
            </p>
          </div>
        </div>
      </div>

      <p className="mt-4 text-white/20 text-xs text-center relative z-10">
        Simulação baseada nos parâmetros inseridos. Resultados reais variam conforme o produto e o mercado.
      </p>
    </div>
  )
}
