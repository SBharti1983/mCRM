import React from 'react';
import { LayoutDashboard, Trello, Users, Calendar, PhoneCall } from 'lucide-react';

export function MBottomNav({ activeTab, setActiveTab, onOpenQuickActions }) {
  const tabs = [
    { id: 'dashboard', label: 'Home', icon: LayoutDashboard },
    { id: 'pipeline', label: 'Pipeline', icon: Trello },
    { id: 'quick', label: '1-Tap Sheet', icon: PhoneCall, isAction: true },
    { id: 'leads', label: 'Leads', icon: Users },
    { id: 'activity', label: 'Activity', icon: Calendar }
  ];

  return (
    <nav style={{
      position: 'fixed',
      bottom: 0,
      left: 0,
      right: 0,
      height: '64px',
      backgroundColor: 'var(--surface-card)',
      borderTop: '1px solid var(--border)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-around',
      zIndex: 90,
      paddingBottom: 'safe-area-inset-bottom'
    }}>
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;

        if (tab.isAction) {
          return (
            <button
              key={tab.id}
              onClick={onOpenQuickActions}
              style={{
                width: '48px',
                height: '48px',
                borderRadius: '50%',
                backgroundColor: 'var(--accent)',
                color: '#FFFFFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: 'none',
                boxShadow: '0 4px 12px rgba(37, 99, 235, 0.4)',
                transform: 'translateY(-10px)'
              }}
            >
              <Icon size={22} />
            </button>
          );
        }

        return (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '3px',
              background: 'none',
              border: 'none',
              color: isActive ? 'var(--accent)' : 'var(--text-muted)',
              fontSize: '11px',
              fontWeight: isActive ? 600 : 500,
              cursor: 'pointer',
              flex: 1
            }}
          >
            <Icon size={20} />
            <span>{tab.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
