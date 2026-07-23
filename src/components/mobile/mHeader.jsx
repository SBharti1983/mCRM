import React from 'react';
import { Search, Monitor, HelpCircle } from 'lucide-react';

export function MHeader({ onOpenQuickActions, forceMobileView, onToggleMobileView, onOpenCommandPalette, onOpenSettings }) {
  return (
    <header style={{
      height: '52px',
      backgroundColor: 'var(--surface-card)',
      borderBottom: '1px solid var(--border)',
      padding: '0 8px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: '6px',
      position: 'sticky',
      top: 0,
      zIndex: 50,
      backdropFilter: 'blur(12px)'
    }}>
      {/* Left: Compact Brand Logo Box */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '5px', flexShrink: 0 }}>
        <div style={{
          width: '30px',
          height: '30px',
          borderRadius: '8px',
          backgroundColor: 'var(--accent)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#FFFFFF',
          fontWeight: 800,
          fontSize: '15px'
        }}>
          Z
        </div>
        <div style={{ fontSize: '13.5px', fontWeight: 800, color: 'var(--text-main)', letterSpacing: '-0.01em' }}>
          Zenexa <span style={{ fontSize: '10px', fontWeight: 500, color: 'var(--text-muted)' }}>CRM</span>
        </div>
      </div>

      {/* Middle: Expanded AI Search Bar (Width: 185px) */}
      <div
        onClick={onOpenCommandPalette}
        style={{
          flex: 1,
          maxWidth: '185px',
          height: '32px',
          borderRadius: '8px',
          backgroundColor: 'var(--surface)',
          border: '1px solid var(--border)',
          display: 'flex',
          alignItems: 'center',
          padding: '0 8px',
          gap: '5px',
          cursor: 'pointer',
          boxShadow: '0 1px 2px rgba(0,0,0,0.04)'
        }}
        title="Search or ask Zenexa AI (⌘K)"
      >
        <Search size={13} style={{ color: 'var(--accent)', flexShrink: 0 }} />
        <span style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: 500, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
          Search...
        </span>
      </div>

      {/* Right Action Group: Help Icon, Exit Mobile Simulator & User Profile Avatar */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexShrink: 0 }}>
        {/* Exit Mobile Simulator Button (Visible when forced on Desktop) */}
        {forceMobileView && (
          <button
            onClick={onToggleMobileView}
            className="btn btn-secondary"
            style={{ height: '30px', padding: '0 6px', fontSize: '11px', borderRadius: '6px' }}
            title="Exit Mobile Simulator back to Desktop Workspace"
          >
            <Monitor size={13} style={{ color: 'var(--accent)' }} />
          </button>
        )}

        {/* Help Icon Button (Before User Profile Avatar) */}
        <button
          onClick={() => {
            alert("Zenexa CRM Field Help: Contact support@zenexacrm.com or launch 🤖 Start My Day for AI guidance.");
          }}
          style={{
            width: '32px',
            height: '32px',
            borderRadius: '50%',
            backgroundColor: 'var(--surface)',
            border: '1px solid var(--border)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--text-main)',
            cursor: 'pointer',
            flexShrink: 0,
            transition: 'all 0.15s ease'
          }}
          className="card-hover"
          title="Help & Field Support"
        >
          <HelpCircle size={16} style={{ color: 'var(--accent)' }} />
        </button>

        {/* User Profile Avatar Icon */}
        <div
          onClick={onOpenSettings}
          style={{
            position: 'relative',
            cursor: 'pointer',
            flexShrink: 0
          }}
          title="Rohan Verma • Profile & Settings"
        >
          <img
            src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=120&q=80"
            alt="Rohan Verma"
            style={{
              width: '32px',
              height: '32px',
              borderRadius: '50%',
              objectFit: 'cover',
              border: '2px solid var(--accent)'
            }}
          />
          <span style={{
            position: 'absolute',
            bottom: '0px',
            right: '0px',
            width: '8px',
            height: '8px',
            borderRadius: '50%',
            backgroundColor: '#10B981',
            border: '1.5px solid var(--surface-card)'
          }} />
        </div>
      </div>
    </header>
  );
}
