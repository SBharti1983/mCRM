import React from 'react';
import { X, Settings, Monitor, Moon, Sun, Sparkles, User, ShieldCheck, Bell, Check } from 'lucide-react';

export function AgentSettingsModal({ isOpen, onClose, themeMode, setThemeMode, resolvedTheme }) {
  if (!isOpen) return null;

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      zIndex: 100,
      backgroundColor: 'rgba(0, 0, 0, 0.65)',
      backdropFilter: 'blur(8px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
      animation: 'fadeIn 0.2s ease-out'
    }}>
      <div style={{
        width: '100%',
        maxWidth: '560px',
        backgroundColor: 'var(--surface-card)',
        borderRadius: 'var(--radius-lg)',
        border: '1px solid var(--border)',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column'
      }}>
        {/* Modal Header */}
        <div style={{
          padding: '20px 24px',
          borderBottom: '1px solid var(--border)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          backgroundColor: 'var(--surface)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{
              width: '36px',
              height: '36px',
              borderRadius: '8px',
              backgroundColor: 'var(--accent-light)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--accent)'
            }}>
              <Settings size={20} />
            </div>
            <div>
              <h2 style={{ fontSize: '18px', fontWeight: 700, color: 'var(--text-main)', margin: 0 }}>
                Agent & System Settings
              </h2>
              <p style={{ fontSize: '12px', color: 'var(--text-muted)', margin: '2px 0 0 0' }}>
                Preferences, theme appearance, and AI radar configuration.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="btn btn-ghost"
            style={{ width: '32px', height: '32px', padding: 0, borderRadius: '50%' }}
          >
            <X size={18} />
          </button>
        </div>

        {/* Modal Body */}
        <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '24px', maxHeight: '75vh', overflowY: 'auto' }}>
          
          {/* SECTION 1: THEME & DISPLAY PREFERENCES */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '12px' }}>
              <Sun size={16} style={{ color: 'var(--accent)' }} />
              <h3 style={{ fontSize: '14px', fontWeight: 700, color: 'var(--text-main)', textTransform: 'uppercase', letterSpacing: '0.04em', margin: 0 }}>
                Appearance & Theme
              </h3>
            </div>

            {/* 3 Visual Theme Option Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px' }}>
              
              {/* Option 1: System */}
              <div
                onClick={() => setThemeMode('system')}
                className="card-hover"
                style={{
                  padding: '14px 12px',
                  borderRadius: 'var(--radius-md)',
                  border: themeMode === 'system' ? '2px solid var(--accent)' : '1px solid var(--border)',
                  backgroundColor: themeMode === 'system' ? 'var(--accent-light)' : 'var(--surface)',
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  textAlign: 'center',
                  position: 'relative',
                  transition: 'all 0.2s ease'
                }}
              >
                {themeMode === 'system' && (
                  <div style={{ position: 'absolute', top: '8px', right: '8px', width: '16px', height: '16px', borderRadius: '50%', backgroundColor: 'var(--accent)', color: '#FFF', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Check size={10} strokeWidth={3} />
                  </div>
                )}
                <Monitor size={24} style={{ color: themeMode === 'system' ? 'var(--accent)' : 'var(--text-subtle)', marginBottom: '8px' }} />
                <span style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text-main)' }}>System</span>
                <span style={{ fontSize: '10px', color: 'var(--text-subtle)', marginTop: '2px' }}>Auto-matches OS</span>
              </div>

              {/* Option 2: Dark */}
              <div
                onClick={() => setThemeMode('dark')}
                className="card-hover"
                style={{
                  padding: '14px 12px',
                  borderRadius: 'var(--radius-md)',
                  border: themeMode === 'dark' ? '2px solid var(--accent)' : '1px solid var(--border)',
                  backgroundColor: themeMode === 'dark' ? 'var(--accent-light)' : 'var(--surface)',
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  textAlign: 'center',
                  position: 'relative',
                  transition: 'all 0.2s ease'
                }}
              >
                {themeMode === 'dark' && (
                  <div style={{ position: 'absolute', top: '8px', right: '8px', width: '16px', height: '16px', borderRadius: '50%', backgroundColor: 'var(--accent)', color: '#FFF', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Check size={10} strokeWidth={3} />
                  </div>
                )}
                <Moon size={24} style={{ color: themeMode === 'dark' ? 'var(--accent)' : 'var(--text-subtle)', marginBottom: '8px' }} />
                <span style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text-main)' }}>Dark</span>
                <span style={{ fontSize: '10px', color: 'var(--text-subtle)', marginTop: '2px' }}>High contrast</span>
              </div>

              {/* Option 3: Light */}
              <div
                onClick={() => setThemeMode('light')}
                className="card-hover"
                style={{
                  padding: '14px 12px',
                  borderRadius: 'var(--radius-md)',
                  border: themeMode === 'light' ? '2px solid var(--accent)' : '1px solid var(--border)',
                  backgroundColor: themeMode === 'light' ? 'var(--accent-light)' : 'var(--surface)',
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  textAlign: 'center',
                  position: 'relative',
                  transition: 'all 0.2s ease'
                }}
              >
                {themeMode === 'light' && (
                  <div style={{ position: 'absolute', top: '8px', right: '8px', width: '16px', height: '16px', borderRadius: '50%', backgroundColor: 'var(--accent)', color: '#FFF', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Check size={10} strokeWidth={3} />
                  </div>
                )}
                <Sun size={24} style={{ color: themeMode === 'light' ? 'var(--accent)' : 'var(--text-subtle)', marginBottom: '8px' }} />
                <span style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text-main)' }}>Light</span>
                <span style={{ fontSize: '10px', color: 'var(--text-subtle)', marginTop: '2px' }}>Clean & bright</span>
              </div>

            </div>
          </div>

          {/* SECTION 2: AI RADAR & AUTOMATION */}
          <div style={{ paddingTop: '16px', borderTop: '1px solid var(--border-light)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '12px' }}>
              <Sparkles size={16} style={{ color: 'var(--accent)' }} />
              <h3 style={{ fontSize: '14px', fontWeight: 700, color: 'var(--text-main)', textTransform: 'uppercase', letterSpacing: '0.04em', margin: 0 }}>
                AI Automation & Radar
              </h3>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--surface)', border: '1px solid var(--border-light)' }}>
                <div>
                  <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-main)' }}>AI Pitchbook Auto-Generator</div>
                  <div style={{ fontSize: '11px', color: 'var(--text-subtle)' }}>Generate customized deck on high-intent buyer inquiries</div>
                </div>
                <input type="checkbox" defaultChecked style={{ accentColor: 'var(--accent)', width: '16px', height: '16px', cursor: 'pointer' }} />
              </div>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--surface)', border: '1px solid var(--border-light)' }}>
                <div>
                  <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-main)' }}>Realtime SLA Floor Alerts</div>
                  <div style={{ fontSize: '11px', color: 'var(--text-subtle)' }}>Notify when lead response time exceeds 15 minutes</div>
                </div>
                <input type="checkbox" defaultChecked style={{ accentColor: 'var(--accent)', width: '16px', height: '16px', cursor: 'pointer' }} />
              </div>
            </div>
          </div>

          {/* SECTION 3: AGENT PROFILE SUMMARY */}
          <div style={{ paddingTop: '16px', borderTop: '1px solid var(--border-light)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--surface)', border: '1px solid var(--border-light)' }}>
              <img
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=120&q=80"
                alt="Sales Agent Profile"
                style={{ width: '42px', height: '42px', borderRadius: '50%', objectFit: 'cover', border: '2px solid var(--accent)' }}
              />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '14px', fontWeight: 700, color: 'var(--text-main)' }}>Rohan Verma</div>
                <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Senior Luxury Broker • Beverly Hills Territory</div>
              </div>
              <span className="badge badge-success" style={{ fontSize: '10px' }}><ShieldCheck size={12} /> Verified</span>
            </div>
          </div>

        </div>

        {/* Modal Footer */}
        <div style={{
          padding: '16px 24px',
          borderTop: '1px solid var(--border)',
          backgroundColor: 'var(--surface)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'flex-end',
          gap: '12px'
        }}>
          <button onClick={onClose} className="btn btn-primary" style={{ padding: '0 24px', height: '40px', fontSize: '13px' }}>
            Save Preferences
          </button>
        </div>
      </div>
    </div>
  );
}
