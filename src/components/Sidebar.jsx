import React from 'react';
import {
  LayoutDashboard,
  Trello,
  Users,
  User,
  Calendar,
  Building2,
  Sparkles,
  Settings,
  Activity,
  LogOut,
  ChevronLeft,
  ChevronRight,
  PanelLeftClose,
  PanelLeftOpen,
  UserCheck,
  UserMinus,
  CalendarCheck,
  MapPin,
  BookOpen,
  Inbox,
  MessageSquare,
  PhoneCall,
  GraduationCap
} from 'lucide-react';

export function Sidebar({ activeTab, setActiveTab, onOpenSettings, isCollapsed = false, onToggleCollapse }) {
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

  return (
    <aside style={{
      width: isCollapsed ? '72px' : 'var(--sidebar-width)',
      backgroundColor: 'var(--sidebar-bg)',
      borderRight: '1px solid var(--sidebar-border, var(--border))',
      height: '100vh',
      position: 'fixed',
      left: 0,
      top: 0,
      zIndex: 50,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      padding: isCollapsed ? '16px 8px' : 'var(--space-6)',
      transition: 'all 240ms cubic-bezier(0.16, 1, 0.3, 1)',
      overflow: 'hidden'
    }}>
      {/* Top Header & Scrollable Nav Container */}
      <div style={{ display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0, overflow: 'hidden' }}>
        {/* Brand Header & Toggle Button (Fixed Top) */}
        <div style={{ flexShrink: 0 }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: isCollapsed ? 'center' : 'space-between',
            marginBottom: 'var(--space-5)',
            position: 'relative'
          }}>
            <div
              onClick={isCollapsed ? onToggleCollapse : undefined}
              className={isCollapsed ? 'sidebar-logo-interactive-btn' : ''}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 'var(--space-3)',
                cursor: isCollapsed ? 'pointer' : 'default'
              }}
              title={isCollapsed ? 'Expand Sidebar' : undefined}
            >
              <div style={{
                width: '36px',
                height: '36px',
                borderRadius: '9px',
                backgroundColor: 'var(--accent)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#FFFFFF',
                fontWeight: 700,
                fontSize: '18px',
                boxShadow: '0 4px 14px rgba(37, 99, 235, 0.35)',
                flexShrink: 0
              }}>
                Z
              </div>
              {!isCollapsed && (
                <div>
                  <div style={{ fontSize: '17px', fontWeight: 700, letterSpacing: '-0.02em', color: 'var(--sidebar-title)', whiteSpace: 'nowrap' }}>
                    Zenexa <span style={{ fontSize: '13px', fontWeight: 500, color: 'var(--sidebar-muted)' }}>CRM</span>
                  </div>
                  <div style={{ fontSize: '11.5px', color: 'var(--sidebar-muted)', whiteSpace: 'nowrap' }}>Real Estate Sales CRM</div>
                </div>
              )}
            </div>
          </div>

          {/* Clean Workspace Label */}
          {!isCollapsed ? (
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              color: 'var(--sidebar-muted)',
              fontSize: '12px',
              fontWeight: 600,
              marginBottom: 'var(--space-4)',
              paddingLeft: '4px',
              whiteSpace: 'nowrap'
            }}>
              <User size={14} style={{ color: 'var(--accent)' }} />
              <span>Sales Agent Workspace</span>
            </div>
          ) : (
            <div style={{ height: '1px', backgroundColor: 'var(--sidebar-border)', margin: '10px 4px 12px 4px' }} />
          )}
        </div>

        {/* Scrollable Navigation Section with Grouped Headers (Isolated Scroll & 100% Invisible Scrollbar) */}
        <nav
          className="sidebar-nav-scroll"
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '14px',
            flex: '1 1 auto',
            minHeight: 0,
            overflowY: 'auto',
            overflowX: 'hidden',
            overscrollBehaviorY: 'contain',
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
            paddingRight: '2px'
          }}
        >
          {navSections.map((section, idx) => (
            <div key={section.title || idx} style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              {!isCollapsed && (
                <div style={{
                  fontSize: '11px',
                  fontWeight: 700,
                  letterSpacing: '1.5px',
                  color: 'var(--sidebar-section-title, var(--sidebar-muted))',
                  textTransform: 'uppercase',
                  paddingLeft: '8px',
                  marginBottom: '4px',
                  opacity: 0.85
                }}>
                  {section.title}
                </div>
              )}
              {section.items.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`nav-item ${isActive ? 'active-nav' : ''}`}
                    style={{
                      width: '100%',
                      height: '44px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: isCollapsed ? 'center' : 'space-between',
                      padding: isCollapsed ? '0' : '0 12px',
                      borderRadius: 'var(--radius-md)',
                      fontSize: 'var(--text-sm)',
                      cursor: 'pointer',
                      position: 'relative',
                      transition: 'all 0.15s ease'
                    }}
                    title={isCollapsed ? `${item.label} (${item.badge})` : undefined}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: isCollapsed ? '0' : 'var(--space-3)', flex: isCollapsed ? '0' : 1, minWidth: 0, justifyContent: isCollapsed ? 'center' : 'flex-start' }}>
                      <Icon size={isCollapsed ? 19 : 18} strokeWidth={1.8} style={{ flexShrink: 0 }} />
                      {!isCollapsed && (
                        <span style={{ fontWeight: isActive ? 700 : 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                          {item.label}
                        </span>
                      )}
                    </div>
                    {!isCollapsed && (
                      item.badge ? (
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', flexShrink: 0, marginLeft: 'auto', paddingLeft: '8px' }}>
                          <span className={`sidebar-badge sidebar-badge-${isActive ? 'active' : item.badgeType}`}>
                            {item.badge}
                          </span>
                        </div>
                      ) : (
                        <div style={{ width: '40px', flexShrink: 0 }} />
                      )
                    )}

                    {/* Collapsed Sidebar Rich Hover Tooltip */}
                    {isCollapsed && (
                      <div className="sidebar-item-tooltip">
                        <span style={{ marginRight: '6px' }}>{item.iconEmoji}</span>
                        <span>{item.label}</span>
                        {item.badge && (
                          <span className={`sidebar-badge sidebar-badge-${isActive ? 'active' : item.badgeType}`} style={{ marginLeft: '8px', fontSize: '9.5px', padding: '1px 6px' }}>
                            {item.badge}
                          </span>
                        )}
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          ))}
        </nav>
      </div>

      {/* Footer Info & System Settings (Fixed Bottom) */}
      <div style={{ flexShrink: 0, marginTop: 'auto', paddingTop: '8px' }}>
        {/* User Profile Footer Section */}
        <div className="sidebar-user-profile-card" style={{ padding: isCollapsed ? '6px 4px' : '6px 8px' }}>
          {/* Profile Header Row */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: isCollapsed ? 'center' : 'flex-start', gap: isCollapsed ? '0' : '10px' }}>
            <div style={{ position: 'relative', flexShrink: 0 }}>
              <img
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=120&q=80"
                alt="Rohan Verma"
                style={{
                  width: isCollapsed ? '34px' : '40px',
                  height: isCollapsed ? '34px' : '40px',
                  borderRadius: '50%',
                  objectFit: 'cover',
                  border: '2px solid var(--accent)',
                  boxShadow: '0 3px 10px rgba(37, 99, 235, 0.2)'
                }}
                title={isCollapsed ? 'Rohan Verma • Senior Luxury Agent' : undefined}
              />
              <span style={{
                position: 'absolute',
                bottom: '1px',
                right: '1px',
                width: '9px',
                height: '9px',
                borderRadius: '50%',
                backgroundColor: '#10B981',
                border: '2px solid var(--sidebar-bg)',
                boxShadow: '0 0 6px #10B981'
              }} />
            </div>

            {!isCollapsed && (
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: '13.5px', fontWeight: 800, letterSpacing: '-0.01em', color: 'var(--sidebar-title)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  Rohan Verma
                </div>
                <div style={{ fontSize: '11px', fontWeight: 500, color: 'var(--sidebar-muted)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  Senior Luxury Agent
                </div>
              </div>
            )}
          </div>

          {/* Quick Account Action Buttons: Settings & Logout (Reduced height by 12% to 28px with equal visual weight) */}
          {!isCollapsed ? (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px', paddingTop: '6px', borderTop: '1px dashed var(--sidebar-border)' }}>
              <button
                onClick={onOpenSettings}
                className="sidebar-settings-btn"
                style={{
                  height: '28px',
                  padding: '0 8px',
                  fontSize: '11px',
                  fontWeight: 600,
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '4px',
                  borderRadius: '6px',
                  backgroundColor: 'rgba(255, 255, 255, 0.06)',
                  color: 'var(--sidebar-title)',
                  border: '1px solid var(--sidebar-border)',
                  cursor: 'pointer',
                  transition: 'all 0.15s ease'
                }}
                title="Agent & System Settings"
              >
                <Settings size={12} />
                <span>Settings</span>
              </button>

              <button
                onClick={() => alert('Logged out cleanly. Demo session active.')}
                className="sidebar-logout-btn"
                style={{
                  height: '28px',
                  padding: '0 8px',
                  fontSize: '11px',
                  fontWeight: 600,
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '4px',
                  borderRadius: '6px',
                  backgroundColor: 'rgba(239, 68, 68, 0.06)',
                  color: 'var(--sidebar-muted, #94A3B8)',
                  border: '1px solid rgba(239, 68, 68, 0.15)',
                  cursor: 'pointer',
                  transition: 'all 0.15s ease'
                }}
                title="Sign Out"
              >
                <LogOut size={12} style={{ color: 'rgba(248, 113, 113, 0.75)' }} />
                <span>Logout</span>
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px', paddingTop: '6px' }}>
              <button
                onClick={onOpenSettings}
                className="sidebar-settings-btn"
                style={{ width: '28px', height: '28px', padding: 0, borderRadius: '6px', backgroundColor: 'rgba(255, 255, 255, 0.06)', color: 'var(--sidebar-title)', border: '1px solid var(--sidebar-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
                title="Agent & System Settings"
              >
                <Settings size={12} />
              </button>
              <button
                onClick={() => alert('Logged out cleanly. Demo session active.')}
                className="sidebar-logout-btn"
                style={{ width: '28px', height: '28px', padding: 0, borderRadius: '6px', backgroundColor: 'rgba(239, 68, 68, 0.06)', color: 'rgba(248, 113, 113, 0.75)', border: '1px solid rgba(239, 68, 68, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
                title="Sign Out"
              >
                <LogOut size={12} />
              </button>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}
