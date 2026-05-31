import LoginCard from './LoginCard'

function SideCard({ title, side }) {
  return (
    <div
      className="rounded-2xl p-5 flex flex-col gap-3 absolute top-8"
      style={{
        background: '#0D1019',
        border: '1px solid rgba(255,255,255,0.07)',
        boxShadow: '0 10px 40px rgba(0,0,0,0.6)',
        width: 220,
        opacity: 0.65,
        [side === 'left' ? 'right' : 'left']: -10,
        transform: side === 'left' ? 'rotate(-4deg) translateX(-60px)' : 'rotate(4deg) translateX(60px)',
        zIndex: 1,
      }}
    >
      <div className="flex items-center gap-2 mb-1">
        <div className="w-7 h-7 rounded-full flex items-center justify-center" style={{ background: '#1a1d28' }}>
          <div className="w-3.5 h-3.5 rounded-full" style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }} />
        </div>
        <span className="text-white text-xs font-semibold">{title}</span>
      </div>
      <div className="flex flex-col gap-1.5">
        <div className="text-xs" style={{ color: 'rgba(255,255,255,0.45)' }}>Email</div>
        <div className="rounded-md px-2.5 py-1.5 text-xs" style={{ background: '#080B12', border: '1px solid rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.2)' }}>Your email address</div>
      </div>
      <div className="rounded-md py-1.5 text-center text-xs font-medium" style={{ background: '#1E2230', border: '1px solid rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.6)' }}>
        Continue
      </div>
      <p className="text-center text-xs" style={{ color: 'rgba(255,255,255,0.25)' }}>
        {side === 'left' ? "Don't have an account?" : 'to sign in'}
      </p>
    </div>
  )
}

export default function Hero() {
  return (
    <section className="relative flex flex-col items-center pt-36 pb-24 overflow-hidden hero-glow">
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse 60% 45% at 50% 18%, rgba(110,60,240,0.28) 0%, rgba(80,40,180,0.12) 40%, transparent 70%)' }} />

      {/* Badge */}
      <p className="text-xs font-medium mb-4 tracking-widest uppercase" style={{ color: 'rgba(255,255,255,0.4)', letterSpacing: '0.12em' }}>
        Introducing
      </p>

      {/* Title */}
      <h1 className="font-bold text-white mb-5 tracking-tight leading-none" style={{ fontSize: 96, letterSpacing: '-3px' }}>
        Obsidian
      </h1>

      {/* Subtitle */}
      <p className="text-base mb-16 max-w-xs text-center leading-relaxed" style={{ color: 'rgba(255,255,255,0.45)' }}>
        The world's best login box,<br />powered by Obsidian.
      </p>

      {/* Cards cluster */}
      <div className="relative flex items-start justify-center" style={{ height: 380, width: 600 }}>
        {/* Left card */}
        <div
          className="absolute rounded-2xl p-5 flex flex-col gap-3"
          style={{
            background: '#0D1019',
            border: '1px solid rgba(255,255,255,0.07)',
            boxShadow: '0 10px 40px rgba(0,0,0,0.6)',
            width: 210,
            left: 20,
            top: 30,
            transform: 'rotate(-5deg)',
            zIndex: 1,
            opacity: 0.7,
          }}
        >
          <div className="flex items-center gap-2 mb-1">
            <div className="w-6 h-6 rounded-full" style={{ background: '#1a1d28', border: '1px solid rgba(255,255,255,0.08)' }} />
            <span className="text-white text-xs font-semibold">Welcome to th...</span>
          </div>
          <div className="text-xs mb-1" style={{ color: 'rgba(255,255,255,0.45)' }}>Log in to conti...</div>
          <div className="flex flex-col gap-1.5">
            <div className="text-xs" style={{ color: 'rgba(255,255,255,0.45)' }}>Email</div>
            <div className="rounded-md px-2.5 py-1.5 text-xs" style={{ background: '#080B12', border: '1px solid rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.2)' }}>Your email address</div>
          </div>
          <div className="rounded-md py-1.5 text-center text-xs font-medium" style={{ background: '#1E2230', color: 'rgba(255,255,255,0.6)' }}>Continue</div>
          <p className="text-xs" style={{ color: 'rgba(255,255,255,0.25)' }}>Don't have an account</p>
        </div>

        {/* Center card */}
        <div className="absolute z-10" style={{ left: '50%', transform: 'translateX(-50%)', top: 0 }}>
          <LoginCard title="Sign in to SuperApp" variant="center" />
        </div>

        {/* Right card */}
        <div
          className="absolute rounded-2xl p-5 flex flex-col gap-3"
          style={{
            background: '#0D1019',
            border: '1px solid rgba(255,255,255,0.07)',
            boxShadow: '0 10px 40px rgba(0,0,0,0.6)',
            width: 210,
            right: 20,
            top: 30,
            transform: 'rotate(5deg)',
            zIndex: 1,
            opacity: 0.7,
          }}
        >
          <div className="flex items-center gap-2 mb-1">
            <div className="w-6 h-6 rounded-full" style={{ background: '#1a1d28', border: '1px solid rgba(255,255,255,0.08)' }} />
            <span className="text-white text-xs font-semibold">to Clamer</span>
          </div>
          <p className="text-xs" style={{ color: 'rgba(255,255,255,0.35)' }}>y passcode from your transfer app.</p>
          <div className="rounded-md px-2 py-1 text-xs" style={{ background: '#080B12', border: '1px solid rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.2)' }}>...</div>
          <div className="rounded-md py-1.5 text-center text-xs font-medium" style={{ background: '#1E2230', color: 'rgba(255,255,255,0.6)' }}>ontinue</div>
          <p className="text-xs" style={{ color: 'rgba(255,255,255,0.25)' }}>to sign in</p>
        </div>
      </div>
    </section>
  )
}
