import React from 'react';
import { ChevronDown, Globe } from 'lucide-react';

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="nav-left">
        <div className="nav-brand" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="6" cy="18" r="3" fill="#1e62d0"/>
            <circle cx="18" cy="18" r="3" fill="#00c4cc"/>
            <circle cx="12" cy="6" r="3" fill="#0a52d6"/>
            <line x1="8.5" y1="16.5" x2="10.5" y2="8.5" stroke="#1e62d0" strokeWidth="2"/>
            <line x1="15.5" y1="16.5" x2="13.5" y2="8.5" stroke="#1e62d0" strokeWidth="2"/>
          </svg>
          <div style={{ display: 'flex', flexDirection: 'column', lineHeight: '1.1' }}>
            <span style={{ fontWeight: '800', color: '#0f172a', fontSize: '18px', fontFamily: 'var(--font-display)' }}>vState</span>
            <span style={{ fontWeight: '700', color: '#1e62d0', fontSize: '8px', letterSpacing: '2.5px', textTransform: 'uppercase' }}>Texas</span>
          </div>
        </div>
      </div>

      <div className="nav-right">
        <div className="nav-selector" style={{ marginRight: '12px' }}>
          <span>RedBeryl Tech</span>
          <ChevronDown size={14} style={{ marginLeft: '4px' }} />
        </div>

        <div className="nav-user">
          <span className="nav-welcome">
            Welcome, <span className="nav-username" style={{ color: '#1e62d0', fontWeight: '500' }}>Nandakumar Rowote</span>
          </span>
          <div className="avatar" style={{ backgroundColor: '#0a52d6', color: 'white', fontWeight: '600' }}>NR</div>
        </div>
      </div>
    </header>
  );
}
