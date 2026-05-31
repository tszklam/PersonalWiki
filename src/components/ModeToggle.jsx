export default function ModeToggle() {
  return (
    <section className="flex flex-col items-center py-16 gap-5">
      {/* Toggle pill */}
      <div className="flex items-center gap-1 rounded-full p-1" style={{ background: '#0F1117', border: '1px solid rgba(255,255,255,0.1)' }}>
        {/* Sun (light) */}
        <div className="flex items-center justify-center w-9 h-9 rounded-full" style={{ background: '#1A1D28' }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.7)" strokeWidth="2" strokeLinecap="round">
            <circle cx="12" cy="12" r="4"/>
            <line x1="12" y1="2" x2="12" y2="5"/>
            <line x1="12" y1="19" x2="12" y2="22"/>
            <line x1="4.22" y1="4.22" x2="6.34" y2="6.34"/>
            <line x1="17.66" y1="17.66" x2="19.78" y2="19.78"/>
            <line x1="2" y1="12" x2="5" y2="12"/>
            <line x1="19" y1="12" x2="22" y2="12"/>
            <line x1="4.22" y1="19.78" x2="6.34" y2="17.66"/>
            <line x1="17.66" y1="6.34" x2="19.78" y2="4.22"/>
          </svg>
        </div>
        {/* Moon (dark) */}
        <div className="flex items-center justify-center w-9 h-9 rounded-full">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="2" strokeLinecap="round">
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
          </svg>
        </div>
      </div>

      <p className="text-sm" style={{ color: 'rgba(255,255,255,0.4)' }}>
        Light and dark mode supported
      </p>
    </section>
  )
}
