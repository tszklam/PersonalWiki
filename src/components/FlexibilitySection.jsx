function ArchNode({ label, isCenter = false }) {
  return (
    <div className="flex flex-col items-center gap-2">
      <div
        className="flex items-center justify-center rounded-xl"
        style={{
          width: isCenter ? 54 : 46,
          height: isCenter ? 54 : 46,
          background: isCenter ? 'linear-gradient(135deg, #4f46e5, #7c3aed)' : '#13161E',
          border: isCenter ? '1px solid rgba(139,92,246,0.5)' : '1px solid rgba(255,255,255,0.09)',
          boxShadow: isCenter ? '0 0 40px rgba(124,58,237,0.45), 0 0 0 1px rgba(139,92,246,0.2)' : 'none',
          flexShrink: 0,
        }}
      >
        {isCenter ? (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round">
            <path d="M4 6L2 8.5L4 11M20 6L22 8.5L20 11M14 4L10 20"/>
          </svg>
        ) : (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="1.5" strokeLinecap="round">
            <rect x="3" y="3" width="18" height="18" rx="3"/>
          </svg>
        )}
      </div>
      <span style={{ color: 'rgba(255,255,255,0.45)', fontSize: 11, whiteSpace: 'nowrap' }}>{label}</span>
    </div>
  )
}

export default function FlexibilitySection() {
  const LINE = 'rgba(255,255,255,0.1)'

  return (
    <section className="flex flex-col items-center py-24 px-6 relative">
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse 60% 60% at 50% 60%, rgba(80,40,180,0.18) 0%, transparent 70%)' }} />

      <p className="text-xs font-medium mb-8 tracking-widest uppercase" style={{ color: 'rgba(255,255,255,0.35)', letterSpacing: '0.1em' }}>
        Extensible by design
      </p>

      <h2 className="text-5xl font-bold text-white text-center mb-5 leading-tight" style={{ letterSpacing: '-1.5px' }}>
        Your users. Your data.<br />Maximum flexibility.
      </h2>

      <p className="text-sm text-center max-w-sm mb-16 leading-relaxed" style={{ color: 'rgba(255,255,255,0.45)' }}>
        Obsidian is compatible with any app architecture, allowing you to easily sync user updates via realtime APIs.
      </p>

      {/* Architecture diagram */}
      <div className="flex flex-col items-center" style={{ position: 'relative' }}>

        {/* Top row: AuthKit | User Management */}
        <div className="flex items-end" style={{ gap: 60 }}>
          <ArchNode label="AuthKit" />
          <ArchNode label="User Management" />
        </div>

        {/* Vertical lines down from top nodes + horizontal connector */}
        <div style={{ position: 'relative', height: 32, width: 152 }}>
          {/* Left vertical */}
          <div style={{ position: 'absolute', left: 23, top: 0, width: 1, height: 32, background: LINE }} />
          {/* Right vertical */}
          <div style={{ position: 'absolute', right: 23, top: 0, width: 1, height: 32, background: LINE }} />
          {/* Horizontal connector at bottom */}
          <div style={{ position: 'absolute', left: 23, bottom: 0, right: 23, height: 1, background: LINE }} />
        </div>

        {/* Vertical down to WorkOS */}
        <div style={{ width: 1, height: 28, background: LINE }} />

        {/* WorkOS center node */}
        <ArchNode label="WorkOS" isCenter />

        {/* Vertical down from WorkOS */}
        <div style={{ width: 1, height: 28, background: LINE }} />

        {/* Horizontal connector for bottom nodes */}
        <div style={{ position: 'relative', height: 32, width: 270 }}>
          {/* Horizontal bar at top */}
          <div style={{ position: 'absolute', left: 23, top: 0, right: 23, height: 1, background: LINE }} />
          {/* Left vertical */}
          <div style={{ position: 'absolute', left: 23, top: 0, width: 1, height: 32, background: LINE }} />
          {/* Center vertical */}
          <div style={{ position: 'absolute', left: '50%', top: 0, width: 1, height: 32, background: LINE }} />
          {/* Right vertical */}
          <div style={{ position: 'absolute', right: 23, top: 0, width: 1, height: 32, background: LINE }} />
        </div>

        {/* Bottom row */}
        <div className="flex items-start" style={{ gap: 40 }}>
          <ArchNode label="Your Application" />
          <ArchNode label="Your Database" />
          <ArchNode label="Events API" />
        </div>
      </div>
    </section>
  )
}
