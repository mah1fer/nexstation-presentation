# NexStation — Apresentação Interativa de Vendas

Apresentação interativa full-screen para reuniões de vendas da NexStation, agência de tráfego pago para imobiliárias.

## Stack

- **Next.js 16** (App Router)
- **Tailwind CSS v4**
- **TypeScript**
- Deploy: **Vercel**

## Estrutura

```
app/
  layout.tsx          # Layout raiz
  page.tsx            # Entry point
  globals.css         # Tema NexStation + utilitários
components/
  Presentation.tsx    # Container com navegação
  sections/
    S1Opening.tsx     # Nossos Números
    S2Problem.tsx     # O Problema
    S3Solution.tsx    # Metodologia 4 Pilares
    S4Maturity.tsx    # Estágio de Maturação
    S5SocialProof.tsx # Provas Sociais
    S6Worth.tsx       # Quanto Vale?
    S7ValuePrice.tsx  # Valor × Preço
    S8ROICalculator.tsx # Calculadora de ROI
    S9FinalOffer.tsx  # Oferta Final
public/
  logo.png            # Logo NexStation (adicionar manualmente)
```

## Navegação

| Ação | Resultado |
|------|-----------|
| `→` / `↓` / `Espaço` | Próximo slide |
| `←` / `↑` | Slide anterior |
| Clique nos dots | Ir direto ao slide |
| Swipe (touch) | Navegar entre slides |

## Rodando localmente

```bash
npm install
npm run dev
```

Acesse `http://localhost:3000`

## Logo

Adicione o arquivo `logo.png` em `/public/logo.png`. Se não existir, a seção 1 exibe o nome textual "NexStation" como fallback.

## Deploy (Vercel)

1. Faça push para o GitHub
2. Importe o repositório no [Vercel](https://vercel.com)
3. Deploy automático — zero configuração necessária

## Personalização

- **Cores:** `app/globals.css` → bloco `@theme`
- **Conteúdo:** edite os arquivos em `components/sections/`
- **Seção 9 (Oferta Final):** ajuste entregáveis, bônus e preço conforme a proposta do cliente
