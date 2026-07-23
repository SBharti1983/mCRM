import React from 'react';
import {
  LayoutDashboard,
  Trello,
  Users,
  Calendar,
  Building2,
  Settings,
  Activity,
  LogOut,
  X,
  UserCheck,
  UserMinus,
  CalendarCheck,
  MapPin,
  BookOpen,
  MessageSquare,
  PhoneCall,
  GraduationCap
} from 'lucide-react';

export function MSidebarDrawer({ isOpen, onClose, activeTab, setActiveTab, onOpenSettings }) {
  if (!isOpen) return null;

  const navSections = [
    {
      title: 'SALES WORKSPACE',
      items: [
        { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, iconEmoji: '📊', badge: 'Core', badgeType: 'purple' },
        { id: 'pipeline', label: 'Deals', icon: Trello, iconEmoji: '💼', badge: 'Kanban', badgeType: 'neutral' },
        { id: 'leads', label: 'Leads', icon: Users, iconEmoji: '👥', badge: '42', badgeType: 'blue' },
        { id: 'nurture_leads', label: 'Nurture Leads', icon: UserCheck, iconEmoji: '👤', badge: '28', badgeType: 'purple' },
        { id: 'lost_leads', label: 'Lost Leads', icon: UserMinus, iconEmoji: '👤', badge: '14', badgeType: 'red' }
      ]
    },
    {
      title: 'PLANNING',
      items: [
        { id: 'followups', label: 'Follow-Ups', icon: CalendarCheck, iconEmoji: '📅', badge: '5 Today', badgeType: 'orange' },
        { id: 'site_visits', label: 'Site Visits', icon: MapPin, iconEmoji: '📍', badge: '3 Today', badgeType: 'green' },
        { id: 'calendar', label: 'Calendar', icon: Calendar, iconEmoji: '📅', badge: '3 Today', badgeType: 'indigo' },
        { id: 'activity', label: 'Activity Log', icon: Activity, iconEmoji: '📈', badge: '4 Today', badgeType: 'green' }
      ]
    },
    {
      title: 'COMMUNICATION',
      items: [
        { id: 'inbox', label: 'Messages', icon: MessageSquare, iconEmoji: '💬', badge: '18 New', badgeType: 'blue' },
        { id: 'call_logs', label: 'Call Logs', icon: PhoneCall, iconEmoji: '📞', badge: '24 Rec', badgeType: 'green' }
      ]
    },
    {
      title: 'PROPERTIES & ACADEMY',
      items: [
        { id: 'projects', label: 'Projects', icon: Building2, iconEmoji: '🏢', badge: '12 Active', badgeType: 'neutral' },
        { id: 'inventory', label: 'Inventory', icon: BookOpen, iconEmoji: '📖', badge: '360°', badgeType: 'neutral' },
        { id: 'academy', label: 'Zenexa Academy', icon: GraduationCap, iconEmoji: '🎓', badge: 'PRO', badgeType: 'purple' }
      ]
    }
  ];

  const handleSelectTab = (tabId) => {
    setActiveTab(tabId);
    onClose();
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      zIndex: 999999,
      display: 'flex'
    }}>
      {/* Dimmed Backdrop Overlay */}
      <div
        onClick={onClose}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(15, 23, 42, 0.65)',
          backdropFilter: 'blur(4px)',
          animation: 'fadeIn 0.2s ease'
        }}
      />

      {/* Slide-in Mobile Sidebar Card (Width 280px / 82vw) */}
      <div style={{
        position: 'relative',
        width: '280px',
        maxWidth: '84vw',
        height: '100vh',
        backgroundColor: '#0F172A',
        color: '#F8FAFC',
        display: 'flex',
        flexDirection: 'column',
        boxShadow: '8px 0 32px rgba(0, 0, 0, 0.5)',
        zIndex: 2,
        overflowY: 'auto',
        animation: 'slideInLeft 0.22s cubic-bezier(0.16, 1, 0.3, 1)'
      }}>
        {/* Header: Brand & Close Button */}
        <div style={{
          padding: '16px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{
              width: '34px',
              height: '34px',
              borderRadius: '9px',
              backgroundColor: '#2563EB',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#FFFFFF',
              fontWeight: 800,
              fontSize: '18px'
            }}>
              Z
            </div>
            <div>
              <div style={{ fontSize: '15px', fontWeight: 800, color: '#FFFFFF', letterSpacing: '-0.01em' }}>
                Zenexa <span style={{ fontSize: '12px', fontWeight: 500, color: '#94A3B8' }}>CRM</span>
              </div>
              <div style={{ fontSize: '10.5px', color: '#60A5FA', fontWeight: 700 }}>
                ● Admin Workspace
              </div>
            </div>
          </div>

          <button
            onClick={onClose}
            style={{
              width: '32px',
              height: '32px',
              borderRadius: '50%',
              backgroundColor: 'rgba(255, 255, 255, 0.08)',
              border: 'none',
              color: '#94A3B8',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer'
            }}
          >
            <X size={18} />
          </button>
        </div>

        {/* Section Navigation List */}
        <div style={{ flex: 1, padding: '16px 12px' }}>
          {navSections.map((section, idx) => (
            <div key={idx} style={{ marginBottom: '20px' }}>
              <div style={{
                fontSize: '10px',
                fontWeight: 800,
                color: '#64748B',
                letterSpacing: '0.08em',
                marginBottom: '8px',
                paddingLeft: '8px'
              }}>
                {section.title}
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                {section.items.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => handleSelectTab(item.id)}
                      style={{
                        width: '100%',
                        height: '42px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '0 10px',
                        borderRadius: '8px',
                        backgroundColor: isActive ? '#2563EB' : 'transparent',
                        color: isActive ? '#FFFFFF' : '#CBD5E1',
                        border: 'none',
                        fontSize: '13px',
                        fontWeight: isActive ? 700 : 500,
                        cursor: 'pointer',
                        transition: 'all 0.15s ease'
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <Icon size={18} style={{ color: isActive ? '#FFFFFF' : '#94A3B8' }} />
                        <span>{item.label}</span>
                      </div>

                      {item.badge && (
                        <span className={`sidebar-badge sidebar-badge-${isActive ? 'active' : item.badgeType}`} style={{ fontSize: '10px' }}>
                          {item.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Footer: User Profile & Actions */}
        <div style={{
          padding: '14px 12px',
          borderTop: '1px solid rgba(255, 255, 255, 0.1)',
          backgroundColor: 'rgba(0, 0, 0, 0.2)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
            <img
              src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=120&q=80"
              alt="Rohan Verma"
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '50%',
                objectFit: 'cover',
                border: '2px solid #2563EB'
              }}
            />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: '13px', fontWeight: 800, color: '#FFFFFF' }}>
                Rohan Verma
              </div>
              <div style={{ fontSize: '11px', color: '#94A3B8' }}>
                Senior Luxury Agent
              </div>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px' }}>
            <button
              onClick={() => { onOpenSettings(); onClose(); }}
              style={{
                height: '30px',
                borderRadius: '6px',
                backgroundColor: 'rgba(255, 255, 255, 0.08)',
                border: 'none',
                color: '#E2E8F0',
                fontSize: '11px',
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '4px',
                cursor: 'pointer'
              }}
            >
              <Settings size={13} />
              Settings
            </button>

            <button
              onClick={onClose}
              style={{
                height: '30px',
                borderRadius: '6px',
                backgroundColor: 'rgba(239, 68, 68, 0.15)',
                border: 'none',
                color: '#F87171',
                fontSize: '11px',
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '4px',
                cursor: 'pointer'
              }}
            >
              <LogOut size={13} />
              Logout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
