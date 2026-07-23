import React from 'react';
import { LayoutDashboard, Users, Calendar, BarChart3, Menu } from 'lucide-react';

export function MBottomNav({ activeTab, setActiveTab, onToggleMobileSidebar }) {
  const tabs = [
    { id: 'dashboard', label: 'Home', icon: LayoutDashboard },
    { id: 'leads', label: 'Leads', icon: Users },
    { id: 'activity', label: 'Tasks', icon: Calendar },
    { id: 'pipeline', label: 'Deals', icon: BarChart3 },
    { id: 'more', label: 'More', icon: Menu, isMore: true }
  ];

  return (
    <nav style={{
      position: 'fixed',
      bottom: 0,
      left: 0,
      right: 0,
      height: '60px',
      backgroundColor: 'var(--surface-card)',
      borderTop: '1px solid var(--border)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-around',
      zIndex: 90,
      paddingBottom: 'safe-area-inset-bottom',
      boxShadow: '0 -4px 20px rgba(0, 0, 0, 0.05)'
    }}>
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;

        const handleClick = () => {
          if (tab.isMore) {
            onToggleMobileSidebar();
          } else {
            setActiveTab(tab.id);
          }
        };

        return (
          <button
            key={tab.id}
            onClick={handleClick}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative',
              height: '100%',
              flex: 1,
              background: 'none',
              border: 'none',
              color: isActive ? '#FFFFFF' : 'var(--text-muted, #94A3B8)',
              cursor: 'pointer',
              padding: '2px 0',
              transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)'
            }}
          >
            {/* Top Active Line Indicator */}
            {isActive && (
              <div style={{
                position: 'absolute',
                top: 0,
                width: '26px',
                height: '3px',
                borderRadius: '0 0 3px 3px',
                backgroundColor: '#2563EB'
              }} />
            )}

            {/* Filled Premium Brand Blue Active Pill Container */}
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              padding: isActive ? '4px 14px' : '4px 8px',
              borderRadius: '12px',
              background: isActive ? 'linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%)' : 'transparent',
              boxShadow: isActive ? '0 4px 16px rgba(37, 99, 235, 0.45)' : 'none',
              transform: isActive ? 'translateY(-1px) scale(1.02)' : 'none',
              transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)'
            }}>
              {/* Larger Icon on Active */}
              <Icon size={isActive ? 22 : 20} strokeWidth={isActive ? 2.5 : 1.8} />
              <span style={{
                fontSize: '11px',
                fontWeight: isActive ? 800 : 500,
                marginTop: '2px',
                letterSpacing: '-0.01em',
                color: isActive ? '#FFFFFF' : 'var(--text-muted, #94A3B8)'
              }}>
                {tab.label}
              </span>
            </div>
          </button>
        );
      })}
    </nav>
  );
}
