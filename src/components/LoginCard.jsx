export default function LoginCard({ title = 'Sign in to SuperApp', variant = 'center' }) {
  const isCenter = variant === 'center'

  return (
    <div
      className="rounded-2xl p-6 flex flex-col gap-4"
      style={{
        background: '#0F1117',
        border: '1px solid rgba(255,255,255,0.09)',
        boxShadow: isCenter ? '0 25px 60px rgba(0,0,0,0.7), 0 0 0 1px rgba(255,255,255,0.06)' : '0 10px 30px rgba(0,0,0,0.5)',
        width: isCenter ? 320 : 260,
        opacity: isCenter ? 1 : 0.75,
      }}
    >
      {/* Logo */}
      <div className="flex flex-col items-center gap-3 mb-1">
        <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: '#1a1d28', border: '1px solid rgba(255,255,255,0.1)' }}>
          <div className="w-5 h-5 rounded-full" style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }} />
        </div>
        <p className="text-white font-semibold text-base">{title}</p>
      </div>

      {/* Email field */}
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-medium" style={{ color: 'rgba(255,255,255,0.6)' }}>Email</label>
        <input
          type="email"
          placeholder="Your email address"
          readOnly
          className="w-full rounded-lg px-3 py-2 text-sm outline-none"
          style={{
            background: '#080B12',
            border: '1px solid rgba(255,255,255,0.1)',
            color: 'rgba(255,255,255,0.35)',
          }}
        />
      </div>

      {/* Continue button */}
      <button
        className="w-full rounded-lg py-2 text-sm font-medium text-white transition-all"
        style={{ background: '#1E2230', border: '1px solid rgba(255,255,255,0.1)' }}
      >
        Continue
      </button>

      {/* OR divider */}
      <div className="flex items-center gap-3">
        <div className="flex-1 h-px" style={{ background: 'rgba(255,255,255,0.08)' }} />
        <span className="text-xs" style={{ color: 'rgba(255,255,255,0.3)' }}>OR</span>
        <div className="flex-1 h-px" style={{ background: 'rgba(255,255,255,0.08)' }} />
      </div>

      {/* OAuth buttons */}
      <div className="flex flex-col gap-2">
        <button className="w-full flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-all" style={{ background: '#1A1D28', border: '1px solid rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.75)' }}>
          <svg width="16" height="16" viewBox="0 0 24 24">
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
          </svg>
          Continue with Google
        </button>

        <button className="w-full flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-all" style={{ background: '#1A1D28', border: '1px solid rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.75)' }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="rgba(255,255,255,0.8)">
            <path d="M3 3h8v8H3V3zm10 0h8v8h-8V3zm0 10h8v8h-8v-8zM3 13h8v8H3v-8z"/>
          </svg>
          Continue with Microsoft
        </button>
      </div>

      {/* Sign up link */}
      <p className="text-center text-xs" style={{ color: 'rgba(255,255,255,0.35)' }}>
        Don't have an account?{' '}
        <span className="cursor-pointer" style={{ color: 'rgba(255,255,255,0.6)' }}>Sign up</span>
      </p>
    </div>
  )
}
