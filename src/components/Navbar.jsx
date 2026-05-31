export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-4" style={{ background: 'rgba(8,11,18,0.85)', backdropFilter: 'blur(12px)', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
      <span className="text-white font-semibold text-sm tracking-wide">Obsidian</span>

      <div className="flex items-center justify-center w-8 h-8 rounded-lg" style={{ background: '#13161E', border: '1px solid rgba(255,255,255,0.1)' }}>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d="M4 5.5L2 8l2 2.5M12 5.5L14 8l-2 2.5M9.5 4l-3 8" stroke="rgba(255,255,255,0.6)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>

      <button className="text-sm font-medium px-4 py-1.5 rounded-lg transition-colors" style={{ border: '1px solid rgba(255,255,255,0.15)', color: 'rgba(255,255,255,0.85)', background: 'rgba(255,255,255,0.04)' }}>
        Get started
      </button>
    </nav>
  )
}
