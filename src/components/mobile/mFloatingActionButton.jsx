import React, { useState } from 'react';
import { Plus, Phone, Mic, UserPlus, Camera, Building, CalendarDays, X } from 'lucide-react';

export function MFloatingActionButton({ 
  forceMobileView,
  onCall,
  onVoiceNote,
  onNewLead,
  onCamera,
  onProperty,
  onMeeting 
}) {
  const [isOpen, setIsOpen] = useState(false);

  const actions = [
    { id: 'call', label: 'Call', icon: Phone, color: '#3B82F6', onClick: onCall },
    { id: 'voice', label: 'Voice Note', icon: Mic, color: '#8B5CF6', onClick: onVoiceNote },
    { id: 'lead', label: 'New Lead', icon: UserPlus, color: '#10B981', onClick: onNewLead },
    { id: 'camera', label: 'Camera', icon: Camera, color: '#F59E0B', onClick: onCamera },
    { id: 'property', label: 'Property', icon: Building, color: '#EF4444', onClick: onProperty },
    { id: 'meeting', label: 'Meeting', icon: CalendarDays, color: '#6366F1', onClick: onMeeting },
  ];

  // Right position dynamically adapts whether forced mobile preview, desktop workspace or native mobile viewport
  const rightPosition = forceMobileView ? 'calc(50% - 195px)' : '24px';
  // Bottom position: above mobile bottom nav bar or standard bottom offset
  const bottomPosition = '84px';

  const handleActionSelect = (actionFn) => {
    setIsOpen(false);
    if (actionFn) {
      actionFn();
    }
  };

  return (
    <>
      {/* Backdrop for smooth focus */}
      {isOpen && (
        <div 
          onClick={() => setIsOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(15, 23, 42, 0.55)',
            backdropFilter: 'blur(6px)',
            zIndex: 190,
            animation: 'fadeIn 0.2s ease-in-out'
          }}
        />
      )}

      {/* Persistent FAB Container */}
      <div 
        className="floating-quick-action-fab"
        style={{
          position: 'fixed',
          bottom: bottomPosition,
          right: rightPosition,
          zIndex: 200,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-end',
          gap: '10px'
        }}
      >
        {/* Speed-Dial Expanded Quick Actions Stack */}
        {isOpen && (
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
            marginBottom: '6px',
            alignItems: 'flex-end'
          }}>
            {actions.map((action, index) => {
              const ActionIcon = action.icon;
              return (
                <div 
                  key={action.id} 
                  onClick={() => handleActionSelect(action.onClick)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    cursor: 'pointer',
                    animation: `fabItemPop 0.22s cubic-bezier(0.16, 1, 0.3, 1) ${index * 0.03}s backwards`
                  }}
                  className="fab-item-row"
                >
                  {/* Action Label Badge */}
                  <span style={{
                    backgroundColor: 'var(--surface-card, #1E293B)',
                    color: 'var(--text-main, #F8FAFC)',
                    padding: '6px 14px',
                    borderRadius: '10px',
                    fontSize: '13px',
                    fontWeight: 700,
                    boxShadow: '0 6px 20px rgba(0,0,0,0.3)',
                    border: '1px solid var(--border, rgba(255,255,255,0.1))',
                    letterSpacing: '-0.01em',
                    whiteSpace: 'nowrap'
                  }}>
                    {action.label}
                  </span>

                  {/* Icon Circle Button */}
                  <button
                    style={{
                      width: '46px',
                      height: '46px',
                      borderRadius: '50%',
                      backgroundColor: 'var(--surface-card, #1E293B)',
                      border: `1.5px solid ${action.color}`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: action.color,
                      boxShadow: `0 6px 18px ${action.color}35`,
                      cursor: 'pointer',
                      transition: 'transform 0.15s ease'
                    }}
                  >
                    <ActionIcon size={21} strokeWidth={2.5} />
                  </button>
                </div>
              );
            })}
          </div>
        )}

        {/* Persistent Floating Quick Action Button (+) */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Floating Quick Action Menu"
          title="Persistent Quick Actions (+)"
          style={{
            width: '58px',
            height: '58px',
            borderRadius: '50%',
            background: isOpen 
              ? 'linear-gradient(135deg, #EF4444 0%, #DC2626 100%)'
              : 'linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%)',
            border: '2px solid rgba(255, 255, 255, 0.25)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#FFFFFF',
            boxShadow: isOpen 
              ? '0 10px 30px rgba(239, 68, 68, 0.45)' 
              : '0 10px 30px rgba(37, 99, 235, 0.55)',
            cursor: 'pointer',
            transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
            transform: isOpen ? 'rotate(45deg)' : 'none'
          }}
          className="fab-primary-btn card-hover"
        >
          {isOpen ? <X size={26} strokeWidth={2.8} /> : <Plus size={30} strokeWidth={2.8} />}
        </button>
      </div>

      <style>{`
        @keyframes fabItemPop {
          from { opacity: 0; transform: translateY(12px) scale(0.9); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .fab-item-row:hover span {
          transform: translateX(-3px);
        }
        .fab-item-row:hover button {
          transform: scale(1.08);
        }
      `}</style>
    </>
  );
}
