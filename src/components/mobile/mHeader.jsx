import React from 'react';
import { Moon, Sun, PhoneCall, Monitor } from 'lucide-react';

export function MHeader({ themeMode, setThemeMode, resolvedTheme, onOpenQuickActions, forceMobileView, onToggleMobileView }) {
  const cycleTheme = () => {
    if (themeMode === 'system') setThemeMode('dark');
    else if (themeMode === 'dark') setThemeMode('light');
    else setThemeMode('system');
  };
  return (
    <header style={{
      height: '56px',
      backgroundColor: 'var(--surface-card)',
      borderBottom: '1px solid var(--border)',
      padding: '0 16px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      position: 'sticky',
      top: 0,
      zIndex: 50,
      backdropFilter: 'blur(12px)'
    }}>
      {/* Brand & Mobile Badge */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <div style={{
          width: '32px',
          height: '32px',
          borderRadius: '8px',
          backgroundColor: 'var(--accent)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#FFFFFF',
          fontWeight: 700,
          fontSize: '16px'
        }}>
          Z
        </div>
        <div>
          <div style={{ fontSize: '15px', fontWeight: 700, color: 'var(--text-main)' }}>
            Zenexa <span style={{ fontSize: '12px', fontWeight: 500, color: 'var(--text-muted)' }}>CRM</span>
          </div>
        </div>
      </div>

      {/* Quick Action Button, Exit Mobile Simulator Button & Theme */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        {/* Exit Mobile Simulator Button (Visible when forced on Desktop) */}
        {forceMobileView && (
          <button
            onClick={onToggleMobileView}
            className="btn btn-secondary"
            style={{ height: '34px', padding: '0 10px', fontSize: '11px', borderRadius: 'var(--radius-md)' }}
            title="Exit Mobile Simulator back to Desktop Workspace"
          >
            <Monitor size={14} style={{ color: 'var(--accent)' }} />
            <span>Desktop</span>
          </button>
        )}

        <button
          onClick={onOpenQuickActions}
          className="btn btn-primary"
          style={{ height: '34px', padding: '0 10px', fontSize: '12px', borderRadius: 'var(--radius-md)' }}
        >
          <PhoneCall size={14} />
          1-Tap
        </button>

        <button
          onClick={cycleTheme}
          className="btn btn-ghost"
          style={{ height: '34px', padding: '0 8px', fontSize: '11px', gap: '4px' }}
          title={`Theme Mode: ${themeMode} (Resolved: ${resolvedTheme})`}
        >
          {themeMode === 'system' && <Monitor size={14} style={{ color: 'var(--accent)' }} />}
          {themeMode === 'dark' && <Moon size={14} style={{ color: 'var(--accent)' }} />}
          {themeMode === 'light' && <Sun size={14} style={{ color: 'var(--accent)' }} />}
          <span style={{ textTransform: 'capitalize' }}>{themeMode}</span>
        </button>
      </div>
    </header>
  );
}
