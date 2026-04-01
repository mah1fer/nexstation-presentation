const questions = [
  {
    q: 'Quanto vale ter uma equipe especializada no seu segmento?',
    label: 'Especialização',
    color: '#7C3AED',
  },
  {
    q: 'Quanto vale parar de perder tempo trocando de agência?',
    label: 'Estabilidade',
    color: '#06B6D4',
  },
  {
    q: 'Quanto vale não ter que se preocupar com a demanda de leads?',
    label: 'Tranquilidade',
    color: '#D946EF',
  },
]

function GoogleIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="flex-shrink-0">
      <path d="M21.8 10.2H12v3.6h5.6c-.5 2.5-2.7 4.2-5.6 4.2-3.3 0-6-2.7-6-6s2.7-6 6-6c1.5 0 2.8.5 3.8 1.4l2.6-2.6C16.8 3.1 14.5 2 12 2 6.5 2 2 6.5 2 12s4.5 10 10 10c5.5 0 9.5-4 9.5-9.7 0-.7-.1-1.4-.2-1.8l-.5-.3z" fill="rgba(255,255,255,0.15)" />
    </svg>
  )
}

function SearchIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <circle cx="11" cy="11" r="8" stroke="rgba(255,255,255,0.3)" strokeWidth="2" />
      <path d="M21 21l-4.35-4.35" stroke="rgba(255,255,255,0.3)" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

export default function S6Worth() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center px-10 relative overflow-hidden">
      {/* Background glows */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: '20%', left: '10%', width: '30%', height: '40%',
          background: 'radial-gradient(ellipse, rgba(124,58,237,0.1) 0%, transparent 70%)',
        }}
      />
      <div
        className="absolute pointer-events-none"
        style={{
          bottom: '10%', right: '10%', width: '35%', height: '45%',
          background: 'radial-gradient(ellipse, rgba(217,70,239,0.1) 0%, transparent 70%)',
        }}
      />

      {/* Header */}
      <div className="text-center mb-14 relative z-10">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] mb-4 text-white/40">
          Antes de falar em preço
        </p>
        <h2 className="text-5xl md:text-6xl font-black text-white">
          Quanto <span className="gradient-text">vale</span>?
        </h2>
      </div>

      {/* Search bars */}
      <div className="flex flex-col gap-5 w-full max-w-3xl relative z-10">
        {questions.map((item, i) => (
          <div
            key={i}
            className="group"
            style={{
              animationDelay: `${i * 150}ms`,
            }}
          >
            {/* Label pill */}
            <div className="flex items-center gap-2 mb-2 pl-2">
              <div
                className="w-1.5 h-1.5 rounded-full"
                style={{ background: item.color }}
              />
              <span
                className="text-xs uppercase tracking-widest font-semibold"
                style={{ color: item.color }}
              >
                {item.label}
              </span>
            </div>

            {/* Google-style search bar */}
            <div
              className="flex items-center gap-3 px-5 py-4 rounded-full w-full transition-all duration-300"
              style={{
                background: 'rgba(255,255,255,0.06)',
                border: `1px solid rgba(255,255,255,0.12)`,
                boxShadow: '0 2px 20px rgba(0,0,0,0.3)',
              }}
            >
              <GoogleIcon />
              <div className="flex items-center gap-3 flex-1">
                <SearchIcon />
                <span className="text-white/75 text-base">
                  {item.q}
                </span>
                <span
                  className="w-0.5 h-5 rounded-sm animate-pulse flex-shrink-0"
                  style={{ background: item.color }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom hint */}
      <div className="mt-14 relative z-10 text-center">
        <p className="text-white/30 text-sm">
          Se essas respostas têm valor para você →{' '}
          <span className="text-white/60 font-semibold">continue</span>
        </p>
      </div>
    </div>
  )
}
