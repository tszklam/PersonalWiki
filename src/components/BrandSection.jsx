function CustomizableLoginPreview() {
  const swatches = ['#E74C3C', '#F39C12', '#3498DB', '#2ECC71']

  return (
    <div
      className="relative"
      style={{ height: 340 }}
    >
      {/* Corner dots */}
      {['top-2 left-2', 'top-2 right-2', 'bottom-2 left-2', 'bottom-2 right-2'].map((pos, i) => (
        <div key={i} className={`absolute ${pos} w-1.5 h-1.5 rounded-full`} style={{ background: 'rgba(255,255,255,0.12)' }} />
      ))}
      {/* Corner dots decoration */}
      {[['top-3 left-3'], ['top-3 right-3'], ['bottom-3 left-3'], ['bottom-3 right-3']].map(([pos], i) => (
        <div key={i} className={`absolute ${pos} w-1.5 h-1.5 rounded-full`} style={{ background: 'rgba(255,255,255,0.15)' }} />
      ))}

      <div className="flex h-full">
        {/* Left sidebar */}
        <div className="flex flex-col p-4 gap-4" style={{ width: 160, borderRight: '1px solid rgba(255,255,255,0.06)' }}>
          {/* Styled label */}
          <div className="rounded px-2 py-1 text-xs" style={{ background: '#1a1d28', border: '1px solid rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.5)', width: 'fit-content' }}>
            Styled
          </div>

          {/* Color swatches */}
          <div className="flex gap-1.5">
            {swatches.map((c) => (
              <div key={c} className="w-4 h-4 rounded-full" style={{ background: c }} />
            ))}
          </div>

          {/* Mock controls */}
          <div className="flex flex-col gap-2 mt-2">
            {['Radius', 'Scaling', ''].map((label, i) => (
              <div key={i} className="flex flex-col gap-1">
                {label && <div className="text-xs" style={{ color: 'rgba(255,255,255,0.3)', fontSize: 10 }}>{label}</div>}
                <div className="rounded h-5" style={{ background: '#13161E', border: '1px solid rgba(255,255,255,0.06)', width: i === 2 ? '60%' : '80%' }} />
              </div>
            ))}
          </div>
        </div>

        {/* Center — login form */}
        <div className="flex-1 flex items-center justify-center p-4">
          <div className="w-full max-w-xs flex flex-col gap-3.5">
            {/* Logo */}
            <div className="flex flex-col items-center gap-2 mb-1">
              <div className="w-9 h-9 rounded-full flex items-center justify-center" style={{ background: '#1a1d28', border: '1px solid rgba(255,255,255,0.1)' }}>
                <div className="w-4 h-4 rounded-full" style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }} />
              </div>
              <p className="text-white font-semibold text-sm">Sign in to SuperApp</p>
            </div>

            {/* Email */}
            <div className="flex flex-col gap-1">
              <label className="text-xs" style={{ color: 'rgba(255,255,255,0.55)' }}>Email</label>
              <div className="rounded-lg px-3 py-2 text-xs" style={{ background: '#080B12', border: '1px solid rgba(255,255,255,0.09)', color: 'rgba(255,255,255,0.25)' }}>
                Your email address
              </div>
            </div>

            {/* Password */}
            <div className="flex flex-col gap-1">
              <label className="text-xs" style={{ color: 'rgba(255,255,255,0.55)' }}>Password</label>
              <div className="rounded-lg px-3 py-2 text-xs" style={{ background: '#080B12', border: '1px solid rgba(255,255,255,0.09)', color: 'rgba(255,255,255,0.25)' }}>
                Enter your password
              </div>
            </div>

            {/* Continue button — purple */}
            <div className="rounded-lg py-2 text-center text-sm font-medium text-white" style={{ background: '#7C3AED' }}>
              Continue
            </div>

            {/* OR */}
            <div className="flex items-center gap-2">
              <div className="flex-1 h-px" style={{ background: 'rgba(255,255,255,0.07)' }} />
              <span className="text-xs" style={{ color: 'rgba(255,255,255,0.25)' }}>OR</span>
              <div className="flex-1 h-px" style={{ background: 'rgba(255,255,255,0.07)' }} />
            </div>

            {/* Google */}
            <div className="rounded-lg px-3 py-2 flex items-center gap-2 text-xs" style={{ background: '#13161E', border: '1px solid rgba(255,255,255,0.07)', color: 'rgba(255,255,255,0.6)' }}>
              <svg width="13" height="13" viewBox="0 0 24 24">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              Continue with Google
            </div>

            <p className="text-center text-xs" style={{ color: 'rgba(255,255,255,0.3)' }}>
              Don't have an account? <span style={{ color: 'rgba(255,255,255,0.55)' }}>Sign up</span>
            </p>
          </div>
        </div>

        {/* Right — placeholder */}
        <div className="flex items-center justify-center p-4" style={{ width: 130, borderLeft: '1px solid rgba(255,255,255,0.06)' }}>
          <div className="flex flex-col items-center gap-2">
            <div className="rounded-lg" style={{ width: 80, height: 80, background: '#13161E', border: '1px solid rgba(255,255,255,0.07)' }} />
            <span className="text-xs" style={{ color: 'rgba(255,255,255,0.25)', fontSize: 10 }}>Login text</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function BrandSection() {
  return (
    <section className="flex flex-col items-center py-24 px-6">
      <p className="text-xs font-medium mb-8 tracking-widest uppercase" style={{ color: 'rgba(255,255,255,0.35)', letterSpacing: '0.1em' }}>
        Shine bright
      </p>

      <h2 className="text-4xl md:text-5xl font-bold text-white text-center mb-5 leading-tight" style={{ letterSpacing: '-1px' }}>
        Your brand. Your style.
      </h2>

      <p className="text-sm text-center max-w-sm mb-14 leading-relaxed" style={{ color: 'rgba(255,255,255,0.45)' }}>
        Obsidian can be fully customized to fit natively with your app's unique design.
      </p>

      {/* Browser chrome wrapper */}
      <div
        className="rounded-2xl overflow-hidden"
        style={{
          background: '#0A0D14',
          border: '1px solid rgba(255,255,255,0.1)',
          boxShadow: '0 30px 80px rgba(0,0,0,0.8)',
          width: 600,
          maxWidth: '90vw',
        }}
      >
        {/* Browser top bar */}
        <div className="flex items-center gap-1.5 px-3 py-2.5" style={{ borderBottom: '1px solid rgba(255,255,255,0.07)', background: '#0D1019' }}>
          <div className="w-2.5 h-2.5 rounded-full" style={{ background: 'rgba(255,255,255,0.12)' }} />
          <div className="w-2.5 h-2.5 rounded-full" style={{ background: 'rgba(255,255,255,0.12)' }} />
          <div className="w-2.5 h-2.5 rounded-full" style={{ background: 'rgba(255,255,255,0.12)' }} />
        </div>
        <CustomizableLoginPreview />
      </div>
    </section>
  )
}
