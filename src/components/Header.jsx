import React, { useState, useEffect } from 'react';
import { Search, Moon, Sun, Bell, PhoneCall, Sparkles, Calendar, TrendingUp, Smartphone, Monitor, Mic, PanelLeft } from 'lucide-react';

export function Header({ themeMode, setThemeMode, resolvedTheme, onOpenQuickActions, forceMobileView, onToggleMobileView, onOpenSettings, onOpenCommandPalette, onOpenVoiceNotes, isSidebarCollapsed, onToggleSidebar }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const aiPrompts = [
    'Ask Zenexa AI: Show deals closing this week...',
    'Ask Zenexa AI: Find leads at risk...',
    'Ask Zenexa AI: Summarize pipeline velocity...',
    'Ask Zenexa AI: High-value buyers over $5M...',
    'Ask Zenexa AI: Generate proposal for Rohan...'
  ];

  const [promptIndex, setPromptIndex] = useState(0);
  const [isFading, setIsFading] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsFading(true);
      setTimeout(() => {
        setPromptIndex(prev => (prev + 1) % aiPrompts.length);
        setIsFading(false);
      }, 250);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const autocompleteBuyers = [
    { name: 'Rohan Verma', type: 'Buyer', budget: '$4.5M - $6.0M', location: 'Beverly Hills' },
    { name: 'Sophia Laurent', type: 'Buyer', budget: '$8.0M - $10.0M', location: 'Miami Waterfront' },
    { name: 'Marcus Chen', type: 'Buyer', budget: '$3.0M - $4.0M', location: 'Manhattan Tribeca' }
  ];

  const autocompleteListings = [
    { name: 'Sky Villa Penthouse 12A', type: 'Listing', price: '$5,250,000', location: 'Downtown Beverly Hills' },
    { name: 'The Sovereign Estate', type: 'Listing', price: '$5,900,000', location: 'Bel Air Crest' }
  ];

  const filteredBuyers = autocompleteBuyers.filter(b => b.name.toLowerCase().includes(searchQuery.toLowerCase()) || b.location.toLowerCase().includes(searchQuery.toLowerCase()));
  const filteredListings = autocompleteListings.filter(l => l.name.toLowerCase().includes(searchQuery.toLowerCase()) || l.location.toLowerCase().includes(searchQuery.toLowerCase()));

  // Current Date display
  const currentDateStr = new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });

  return (
    <header className="topbar" style={{
      height: 'var(--topbar-height)',
      backgroundColor: 'var(--surface-card)',
      borderBottom: '1px solid var(--border)',
      padding: '0 var(--space-6)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      position: 'sticky',
      top: 0,
      zIndex: 40,
      backdropFilter: 'blur(12px)'
    }}>
      {/* Left: Sidebar Collapse Toggle + Interactive AI Command Search Bar (⌘K) */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', flex: 1, maxWidth: '460px', position: 'relative' }}>
        {onToggleSidebar && (
          <button
            onClick={onToggleSidebar}
            style={{
              width: '34px',
              height: '34px',
              borderRadius: '8px',
              border: '1px solid var(--border)',
              backgroundColor: 'var(--surface)',
              color: 'var(--text-main)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              flexShrink: 0,
              transition: 'all 0.15s ease'
            }}
            title={isSidebarCollapsed ? 'Expand Sidebar (Ctrl+\\)' : 'Collapse Sidebar (Ctrl+\\)'}
          >
            <PanelLeft size={18} />
          </button>
        )}
        <div
          onClick={onOpenCommandPalette}
          className="card-hover"
          style={{
            position: 'relative',
            width: '100%',
            cursor: 'pointer',
            borderRadius: 'var(--radius-md)'
          }}
        >
          <Sparkles size={16} className="pulse-ai" style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#6366F1', zIndex: 2 }} />
          <input
            type="text"
            className="input-field"
            placeholder={aiPrompts[promptIndex]}
            readOnly
            onClick={onOpenCommandPalette}
            style={{
              paddingLeft: '40px',
              paddingRight: '48px',
              height: '40px',
              fontSize: '13px',
              fontWeight: 600,
              borderRadius: 'var(--radius-md)',
              cursor: 'pointer',
              border: '1.5px solid rgba(99, 102, 241, 0.45)',
              boxShadow: '0 0 16px rgba(99, 102, 241, 0.18), 0 0 4px rgba(37, 99, 235, 0.25)',
              opacity: isFading ? 0.3 : 1,
              transition: 'opacity 0.25s ease, border-color 0.2s ease, box-shadow 0.2s ease'
            }}
          />
          <kbd
            onClick={onOpenCommandPalette}
            style={{
              position: 'absolute',
              right: '10px',
              top: '50%',
              transform: 'translateY(-50%)',
              backgroundColor: 'var(--surface)',
              border: '1px solid var(--border)',
              borderRadius: '6px',
              padding: '2px 7px',
              fontSize: '11px',
              fontWeight: 700,
              color: 'var(--accent)',
              boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
              cursor: 'pointer'
            }}
          >
            ⌘K
          </kbd>
        </div>

        {/* Autocomplete Dropdown Menu */}
        {isSearchOpen && (
          <div style={{
            position: 'absolute',
            top: '46px',
            left: 0,
            right: 0,
            backgroundColor: 'var(--surface-card)',
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius-md)',
            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)',
            padding: 'var(--space-3)',
            zIndex: 100
          }}>
            <div style={{ marginBottom: 'var(--space-3)' }}>
              <div className="caption-text" style={{ padding: '4px 8px', marginBottom: '4px', textTransform: 'uppercase' }}>
                👤 BUYERS ({filteredBuyers.length})
              </div>
              {filteredBuyers.map((b, i) => (
                <div key={i} style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '8px 10px',
                  borderRadius: 'var(--radius-sm)',
                  cursor: 'pointer',
                  fontSize: '13px'
                }} className="card-hover">
                  <div>
                    <span style={{ fontWeight: 600, color: 'var(--text-main)' }}>{b.name}</span>
                    <span style={{ fontSize: '11px', color: 'var(--text-muted)', marginLeft: '8px' }}>{b.location}</span>
                  </div>
                  <span style={{ fontWeight: 700, color: 'var(--accent)', fontSize: '12px' }}>{b.budget}</span>
                </div>
              ))}
            </div>

            <div>
              <div className="caption-text" style={{ padding: '4px 8px', marginBottom: '4px', textTransform: 'uppercase' }}>
                🏡 LISTINGS ({filteredListings.length})
              </div>
              {filteredListings.map((l, i) => (
                <div key={i} style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '8px 10px',
                  borderRadius: 'var(--radius-sm)',
                  cursor: 'pointer',
                  fontSize: '13px'
                }} className="card-hover">
                  <div>
                    <span style={{ fontWeight: 600, color: 'var(--text-main)' }}>{l.name}</span>
                    <span style={{ fontSize: '11px', color: 'var(--text-muted)', marginLeft: '8px' }}>{l.location}</span>
                  </div>
                  <span style={{ fontWeight: 700, color: 'var(--accent)', fontSize: '12px' }}>{l.price}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Center & Right: Visually Grouped Top Navigation Controls */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)' }}>
        
        {/* GROUP 1: STATUS (Date, AI Radar, Q3 Volume) */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          padding: '4px 12px',
          backgroundColor: 'var(--surface)',
          border: '1px solid var(--border)',
          borderRadius: 'var(--radius-md)'
        }}>
          {/* Date Display */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '12px', fontWeight: 600, color: 'var(--text-muted)' }}>
            <Calendar size={13} style={{ color: 'var(--accent)' }} />
            <span>{currentDateStr}</span>
          </div>

          <div style={{ width: '1px', height: '14px', backgroundColor: 'var(--border)' }}></div>

          {/* AI Radar Status */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '12px', fontWeight: 600, color: 'var(--success)' }}>
            <Sparkles size={13} className="pulse-ai" />
            <span>🤖 AI Radar</span>
            <span style={{ fontSize: '10px', color: 'var(--text-subtle)', fontWeight: 500 }}>• 12s ago</span>
          </div>

          <div style={{ width: '1px', height: '14px', backgroundColor: 'var(--border)' }}></div>

          {/* Q3 Volume Ticker */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '12px', fontWeight: 600, color: 'var(--text-main)' }}>
            <TrendingUp size={13} style={{ color: 'var(--accent)' }} />
            <span>Q3 Volume: <strong style={{ color: 'var(--accent)' }}>$28.4M</strong></span>
          </div>
        </div>

        {/* GROUP 2: VIEWS & VOICE AI */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          padding: '3px 4px',
          backgroundColor: 'var(--surface)',
          border: '1px solid var(--border)',
          borderRadius: 'var(--radius-md)'
        }}>
          <button
            onClick={onOpenVoiceNotes}
            className="btn btn-ghost card-hover"
            style={{
              height: '32px',
              padding: '0 10px',
              fontSize: '12px',
              gap: '6px',
              color: '#3B82F6',
              fontWeight: 700,
              backgroundColor: 'rgba(37, 99, 235, 0.10)',
              border: '1px solid rgba(37, 99, 235, 0.25)'
            }}
            title="1-Click AI Site Visit Voice Note Recorder"
          >
            <Mic size={14} className="pulse-ai" style={{ color: '#3B82F6' }} />
            <span>Voice Note</span>
          </button>

          <button
            onClick={onToggleMobileView}
            className="btn btn-ghost"
            style={{ height: '32px', padding: '0 8px', fontSize: '12px', gap: '6px' }}
            title="Toggle Mobile Simulator Layout"
          >
            {forceMobileView ? <Monitor size={14} style={{ color: 'var(--accent)' }} /> : <Smartphone size={14} style={{ color: 'var(--accent)' }} />}
            <span>{forceMobileView ? 'Desktop' : 'Mobile View'}</span>
          </button>

          <button
            onClick={onOpenQuickActions}
            className="btn btn-ghost"
            style={{ height: '32px', padding: '0 8px', fontSize: '12px', gap: '6px' }}
            title="Mobile Quick Actions Sheet"
          >
            <PhoneCall size={14} style={{ color: 'var(--accent)' }} />
            <span>1-Tap Sheet</span>
          </button>
        </div>

        {/* GROUP 3: PREFERENCES (Notifications & Profile) */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          padding: '3px 6px',
          backgroundColor: 'var(--surface)',
          border: '1px solid var(--border)',
          borderRadius: 'var(--radius-md)'
        }}>
          {/* Notifications Badge Button */}
          <div style={{ position: 'relative' }}>
            <button className="btn btn-ghost" style={{ width: '32px', height: '32px', padding: 0, borderRadius: '6px' }}>
              <Bell size={16} />
            </button>
            <span style={{
              position: 'absolute',
              top: '5px',
              right: '5px',
              width: '7px',
              height: '7px',
              backgroundColor: 'var(--accent)',
              borderRadius: '50%',
              boxShadow: '0 0 6px var(--accent)'
            }}></span>
          </div>

          {/* Agent Profile Avatar */}
          <div onClick={onOpenSettings} style={{ display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer', paddingLeft: '2px' }} title="Agent Settings & Profile">
            <img
              src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=120&q=80"
              alt="Sales Agent Profile"
              style={{ width: '32px', height: '32px', borderRadius: '50%', objectFit: 'cover', border: '2px solid var(--accent)' }}
            />
          </div>
        </div>
      </div>
    </header>
  );
}
