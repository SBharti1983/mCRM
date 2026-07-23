import { useState } from 'react';
import { Sparkles, Phone, MessageSquare, Calendar, ChevronRight, TrendingUp, CheckCircle, Flame, Trophy, Activity, Building, Plus, Mic, Bot, Users, DollarSign, Zap, BarChart3, HelpCircle, FileText } from 'lucide-react';
import { AnimatedNumber } from './AnimatedNumber';
import { ProgressBar } from './ProgressBar';
import { SparklineChart } from './SparklineChart';
import { WhyAiExplanationModal } from './WhyAiExplanationModal';
import { SwipeableTaskCard } from './mobile/SwipeableTaskCard';

export function AIConfidenceRing({ value = 94.8, size = 20, strokeWidth = 2.5 }) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (value / 100) * circumference;

  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }} title={`AI Confidence Rating: ${value}%`}>
      <div style={{ position: 'relative', width: `${size}px`, height: `${size}px`, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
        <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="var(--border)"
            strokeWidth={strokeWidth}
            fill="none"
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="#3B82F6"
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            fill="none"
            style={{ transition: 'stroke-dashoffset 0.8s ease-in-out' }}
          />
        </svg>
        <span style={{ position: 'absolute', width: '3px', height: '3px', borderRadius: '50%', backgroundColor: '#3B82F6', boxShadow: '0 0 5px #3B82F6' }} />
      </div>
      <span style={{ fontSize: '11px', fontWeight: 700, color: 'var(--accent)' }}>
        {value}%
      </span>
    </div>
  );
}

export function AgentDashboard({ kpis, leads, selectedLead, onSelectLead, onOpenQuickActions, onOpenVoiceNotes, onOpenCopilot }) {
  const [explainLead, setExplainLead] = useState(null);
  const [isBriefingExpanded, setIsBriefingExpanded] = useState(false);
  const [isFocusMode, setIsFocusMode] = useState(false);
  const getKpiIcon = (name) => {
    switch (name) {
      case 'Users': return <Users size={16} style={{ color: 'var(--accent)' }} />;
      case 'DollarSign': return <DollarSign size={16} style={{ color: 'var(--success)' }} />;
      case 'Zap': return <Zap size={16} style={{ color: 'var(--text-main)' }} />;
      case 'BarChart3': return <BarChart3 size={16} style={{ color: 'var(--accent)' }} />;
      default: return <TrendingUp size={16} />;
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
      {/* Personalized Executive Screen Header */}
      <div className="dashboard-header-banner" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 'var(--space-3)', flexWrap: 'wrap' }}>
        <div className="dashboard-header-left" style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
          <div>
            <h1 className="page-title dashboard-greeting-title" style={{ fontSize: 'clamp(20px, 3vw, 24px)', fontWeight: 800, letterSpacing: '-0.025em', margin: 0 }}>
              Good Morning, Rohan <span style={{ fontSize: '20px' }}>👋</span>
            </h1>
            <div className="secondary-text dashboard-greeting-sub" style={{ marginTop: '4px', display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
              <span className="badge" style={{ fontSize: '11.5px', fontWeight: 700, backgroundColor: 'rgba(239, 68, 68, 0.1)', color: '#EF4444', border: '1px solid rgba(239, 68, 68, 0.2)', padding: '2px 8px', borderRadius: '9999px', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                🔥 12 Follow-ups
              </span>
              <span className="badge" style={{ fontSize: '11.5px', fontWeight: 700, backgroundColor: 'rgba(71, 85, 105, 0.08)', color: '#475569', border: '1px solid rgba(71, 85, 105, 0.2)', padding: '2px 8px', borderRadius: '9999px', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                📅 3 Meetings
              </span>
              <span className="badge" style={{ fontSize: '11.5px', fontWeight: 700, backgroundColor: 'rgba(16, 185, 129, 0.1)', color: '#10B981', border: '1px solid rgba(16, 185, 129, 0.2)', padding: '2px 8px', borderRadius: '9999px', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                💰 $28.4M Pipeline
              </span>
              <span className="badge" style={{ fontSize: '11px', fontWeight: 700, backgroundColor: 'rgba(15, 23, 42, 0.06)', color: 'var(--text-main)', border: '1px solid var(--border)', padding: '2px 8px', borderRadius: '9999px' }}>
                ⚡ Priority Dispatch
              </span>
            </div>
          </div>
        </div>

        {/* Page Actions: Focus Mode Toggle & Subdued Secondary CTAs */}
        <div className="dashboard-action-group" style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
          {/* Today's Focus Mode Toggle */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '4px 10px',
            borderRadius: '9999px',
            backgroundColor: isFocusMode ? 'rgba(37, 99, 235, 0.12)' : 'var(--surface-card)',
            border: isFocusMode ? '1px solid #2563EB' : '1px solid var(--border)',
            transition: 'all 0.2s ease'
          }}>
            <Zap size={14} style={{ color: isFocusMode ? '#2563EB' : 'var(--text-muted)' }} />
            <span style={{ fontSize: '12px', fontWeight: 700, color: 'var(--text-main)' }}>Today's Focus</span>
            <button
              onClick={() => setIsFocusMode(!isFocusMode)}
              style={{
                padding: '2px 9px',
                borderRadius: '9999px',
                fontSize: '11px',
                fontWeight: 800,
                border: 'none',
                backgroundColor: isFocusMode ? '#2563EB' : 'var(--border)',
                color: isFocusMode ? '#FFFFFF' : 'var(--text-muted)',
                cursor: 'pointer',
                boxShadow: isFocusMode ? '0 2px 8px rgba(37, 99, 235, 0.4)' : 'none',
                transition: 'all 0.2s ease'
              }}
              title={isFocusMode ? "Disable Focus Mode (Show full dashboard)" : "Enable Focus Mode (Field Agent Tasks Only)"}
            >
              {isFocusMode ? 'ON' : 'OFF'}
            </button>
          </div>

          <button
            onClick={onOpenCopilot}
            className="btn btn-secondary card-hover"
            style={{
              height: '34px',
              padding: '0 12px',
              fontSize: '12px',
              fontWeight: 700,
              backgroundColor: 'rgba(37, 99, 235, 0.1)',
              color: '#2563EB',
              border: '1px solid rgba(37, 99, 235, 0.25)',
              borderRadius: 'var(--radius-md)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px'
            }}
            title="Launch Zenexa AI Copilot Guided Day Plan"
          >
            <Bot size={15} className="pulse-ai" />
            <span>🤖 Start My Day</span>
          </button>

          <button
            onClick={onOpenQuickActions}
            className="btn btn-secondary"
            style={{
              height: '34px',
              padding: '0 12px',
              fontSize: '12px',
              fontWeight: 600,
              backgroundColor: 'var(--surface-card)',
              border: '1px solid var(--border)',
              color: 'var(--text-main)',
              borderRadius: 'var(--radius-md)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            <Plus size={15} style={{ color: 'var(--text-muted)' }} />
            <span>Add Lead</span>
          </button>

          <button
            onClick={() => onSelectLead(leads[0])}
            className="btn btn-secondary"
            style={{
              height: '34px',
              padding: '0 12px',
              fontSize: '12px',
              fontWeight: 600,
              backgroundColor: 'var(--surface-card)',
              border: '1px solid var(--border)',
              color: 'var(--text-main)',
              borderRadius: 'var(--radius-md)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            <Sparkles size={14} style={{ color: 'var(--accent)' }} />
            <span>AI Recommendations</span>
          </button>
        </div>
      </div>

      {/* Compressed & Collapsible Daily Briefing Bar */}
      <div className="card-ai-highlight elevation-level-2" style={{
        padding: isBriefingExpanded ? '14px 18px' : '10px 16px',
        borderRadius: 'var(--radius-lg)',
        border: '1px solid rgba(37, 99, 235, 0.35)',
        background: 'linear-gradient(135deg, var(--surface-card) 0%, rgba(37, 99, 235, 0.08) 100%)',
        boxShadow: '0 12px 30px -6px rgba(37, 99, 235, 0.2), 0 4px 16px -4px rgba(15, 23, 42, 0.12)',
        position: 'relative',
        transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)'
      }}>
        {/* Compact Header Bar (Always Visible) */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}>
          <div 
            onClick={() => setIsBriefingExpanded(!isBriefingExpanded)}
            style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer', flex: 1 }}
          >
            <div style={{
              width: '32px',
              height: '32px',
              borderRadius: '10px',
              background: 'linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%)',
              color: '#FFFFFF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 4px 12px rgba(37, 99, 235, 0.35)',
              flexShrink: 0
            }}>
              <Sparkles size={17} className="pulse-ai" />
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
              <h3 style={{ fontSize: '15.5px', fontWeight: 800, color: 'var(--text-main)', margin: 0, letterSpacing: '-0.02em', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span>⭐ Daily Briefing</span>
              </h3>
              <span className="badge badge-accent" style={{ fontSize: '11px', fontWeight: 800, backgroundColor: 'rgba(37, 99, 235, 0.12)', color: '#2563EB', padding: '2px 9px', borderRadius: '9999px' }}>
                3 Actions Today
              </span>
            </div>
          </div>

          {/* SINGLE VISUALLY DOMINANT PRIMARY CTA: View Today's Plan */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <button
              onClick={() => { if (!isBriefingExpanded) setIsBriefingExpanded(true); }}
              className="btn btn-primary"
              style={{
                height: '34px',
                padding: '0 16px',
                fontSize: '12.5px',
                borderRadius: '9999px',
                fontWeight: 800,
                background: 'linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%)',
                boxShadow: '0 6px 20px rgba(37, 99, 235, 0.45)',
                border: '1px solid rgba(255, 255, 255, 0.25)',
                color: '#FFFFFF',
                display: 'flex',
                alignItems: 'center',
                gap: '6px'
              }}
            >
              <Sparkles size={14} />
              <span>{isBriefingExpanded ? "View Today's Plan" : "View Today's Plan →"}</span>
            </button>

            <button
              onClick={() => setIsBriefingExpanded(!isBriefingExpanded)}
              className="btn btn-ghost"
              style={{
                height: '30px',
                padding: '0 8px',
                fontSize: '11.5px',
                fontWeight: 700,
                color: 'var(--text-muted)',
                borderRadius: '9999px'
              }}
              title={isBriefingExpanded ? "Collapse briefing" : "Expand briefing"}
            >
              {isBriefingExpanded ? 'Hide ↑' : 'Expand ↓'}
            </button>
          </div>
        </div>

        {/* Expanded Content (Visible only when tapped) */}
        {isBriefingExpanded && (
          <div style={{ marginTop: '14px', paddingTop: '12px', borderTop: '1px solid var(--border-light)', animation: 'slideUp 0.2s cubic-bezier(0.16, 1, 0.3, 1)' }}>
            <p style={{ fontSize: '12.5px', color: 'var(--text-muted)', margin: '0 0 12px 0', lineHeight: 1.45 }}>
              3 high-priority client actions scheduled to maximize deal velocity today.
            </p>

            {/* Quick Action Trigger Buttons */}
            <div className="ai-briefing-actions" style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px', flexWrap: 'wrap' }}>
              <button
                onClick={onOpenVoiceNotes || onOpenQuickActions}
                className="btn btn-secondary"
                style={{ height: '32px', padding: '0 12px', fontSize: '12px', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--surface-card)', border: '1px solid var(--border)', color: 'var(--text-main)', gap: '6px' }}
                title="1-Click AI Site Visit Voice Note Recorder"
              >
                <Mic size={14} style={{ color: 'var(--accent)' }} />
                <span>Voice Note</span>
              </button>

              <button
                onClick={() => onSelectLead(leads[0])}
                className="btn btn-secondary"
                style={{ height: '32px', padding: '0 12px', fontSize: '12px', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--surface-card)', border: '1px solid var(--border)', color: 'var(--text-main)', gap: '6px' }}
                title="Generate AI Email Pitch"
              >
                <Bot size={14} style={{ color: 'var(--accent)' }} />
                <span>Email Copilot</span>
              </button>

              <button
                onClick={onOpenQuickActions}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '4px',
                  padding: '6px 12px',
                  fontSize: '11.5px',
                  fontWeight: 700,
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: 'rgba(16, 185, 129, 0.1)',
                  color: '#10B981',
                  border: '1px solid rgba(16, 185, 129, 0.25)',
                  cursor: 'pointer',
                  marginLeft: 'auto'
                }}
              >
                <CheckCircle size={13} />
                <span>Mark Complete</span>
              </button>
            </div>

            {/* Context-Rich Task Cards Grid */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '10px'
            }}>
              {/* Task 1: Phone Call */}
              <div
                onClick={() => onSelectLead(leads[0])}
                className="card-hover"
                style={{
                  padding: '10px 14px',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: 'var(--surface-card)',
                  border: '1px solid var(--border)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '12px',
                  cursor: 'pointer',
                  boxShadow: 'var(--shadow)'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flex: 1, minWidth: 0 }}>
                  <div style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '10px',
                    backgroundColor: 'rgba(71, 85, 105, 0.08)',
                    color: '#475569',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}>
                    <Phone size={20} />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontWeight: 800, fontSize: '13.5px', color: 'var(--text-main)', marginBottom: '2px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      📞 Call Aarav Mehta
                    </div>
                    <div style={{ fontSize: '11.5px', color: 'var(--text-muted)' }}>
                      Today • 9:00 AM
                    </div>
                  </div>
                </div>

                <span style={{
                  fontSize: '10px',
                  fontWeight: 800,
                  color: '#EF4444',
                  backgroundColor: 'rgba(239, 68, 68, 0.12)',
                  border: '1px solid rgba(239, 68, 68, 0.25)',
                  padding: '3px 8px',
                  borderRadius: '9999px',
                  textTransform: 'uppercase',
                  flexShrink: 0
                }}>
                  HIGH PRIORITY
                </span>
              </div>

              {/* Task 2: Digital Brochure */}
              <div
                onClick={() => onSelectLead(leads[1])}
                className="card-hover"
                style={{
                  padding: '10px 14px',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: 'var(--surface-card)',
                  border: '1px solid var(--border)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '12px',
                  cursor: 'pointer',
                  boxShadow: 'var(--shadow)'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flex: 1, minWidth: 0 }}>
                  <div style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '10px',
                    backgroundColor: 'rgba(16, 185, 129, 0.14)',
                    color: '#10B981',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}>
                    <FileText size={20} />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontWeight: 800, fontSize: '13.5px', color: 'var(--text-main)', marginBottom: '2px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      📄 Send brochure to Priya
                    </div>
                    <div style={{ fontSize: '11.5px', color: 'var(--text-muted)' }}>
                      Today • Before 11:00 AM
                    </div>
                  </div>
                </div>

                <span style={{
                  fontSize: '10px',
                  fontWeight: 800,
                  color: '#D97706',
                  backgroundColor: 'rgba(245, 158, 11, 0.12)',
                  border: '1px solid rgba(245, 158, 11, 0.25)',
                  padding: '3px 8px',
                  borderRadius: '9999px',
                  textTransform: 'uppercase',
                  flexShrink: 0
                }}>
                  ACTION REQUIRED
                </span>
              </div>

              {/* Task 3: Site Visit Follow-up */}
              <div
                onClick={() => onSelectLead(leads[2])}
                className="card-hover"
                style={{
                  padding: '10px 14px',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: 'var(--surface-card)',
                  border: '1px solid var(--border)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '12px',
                  cursor: 'pointer',
                  boxShadow: 'var(--shadow)'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flex: 1, minWidth: 0 }}>
                  <div style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '10px',
                    backgroundColor: 'rgba(139, 92, 246, 0.14)',
                    color: '#8B5CF6',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}>
                    <Building size={20} />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontWeight: 800, fontSize: '13.5px', color: 'var(--text-main)', marginBottom: '2px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      🏡 Site Visit Follow-up
                    </div>
                    <div style={{ fontSize: '11.5px', color: 'var(--text-muted)' }}>
                      Today • Pali Hill Duplex
                    </div>
                  </div>
                </div>

                <span style={{
                  fontSize: '10px',
                  fontWeight: 800,
                  color: '#8B5CF6',
                  backgroundColor: 'rgba(139, 92, 246, 0.12)',
                  border: '1px solid rgba(139, 92, 246, 0.25)',
                  padding: '3px 8px',
                  borderRadius: '9999px',
                  textTransform: 'uppercase',
                  flexShrink: 0
                }}>
                  SITE VISIT
                </span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Focus Mode View OR Full Executive Dashboard */}
      {isFocusMode ? (
        /* DEDICATED FOCUS MODE VIEW (FIELD AGENTS FOCUS) */
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginTop: '4px', animation: 'fadeIn 0.25s cubic-bezier(0.16, 1, 0.3, 1)' }}>
          {/* Focus Mode Banner */}
          <div style={{
            padding: '14px 18px',
            borderRadius: 'var(--radius-lg)',
            backgroundColor: 'rgba(37, 99, 235, 0.08)',
            border: '1px solid rgba(37, 99, 235, 0.3)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Zap size={22} className="pulse-ai" style={{ color: '#2563EB' }} />
              <div>
                <div style={{ fontSize: '15px', fontWeight: 800, color: 'var(--text-main)' }}>⚡ Today's Focus Mode Active</div>
                <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>KPIs & background widgets hidden. Displaying only 4 today field actions.</div>
              </div>
            </div>
            <button
              onClick={() => setIsFocusMode(false)}
              className="btn btn-secondary"
              style={{ height: '32px', fontSize: '11.5px', fontWeight: 700 }}
            >
              Exit Focus Mode
            </button>
          </div>

          {/* Focused Task Cards Stack */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {/* Field Task 1 */}
            <div className="card-standard card-hover elevation-level-1" style={{ padding: '18px', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)', backgroundColor: 'var(--surface-card)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px', flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flex: 1, minWidth: '240px' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '14px', backgroundColor: 'rgba(37, 99, 235, 0.12)', color: '#3B82F6', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Phone size={24} />
                </div>
                <div>
                  <div style={{ fontSize: '16px', fontWeight: 800, color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span>📞 Call Aarav Mehta</span>
                    <span className="badge badge-error" style={{ fontSize: '10px', fontWeight: 800 }}>HIGH PRIORITY</span>
                  </div>
                  <div style={{ fontSize: '12.5px', color: 'var(--text-muted)', marginTop: '3px' }}>
                    09:00 AM • Follow up on digital brochure activity (Opened 4 times)
                  </div>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <button onClick={onOpenQuickActions} className="btn btn-primary" style={{ height: '38px', padding: '0 16px', fontSize: '12.5px', fontWeight: 700 }}>
                  <Phone size={15} /> Call Now
                </button>
                <button onClick={onOpenVoiceNotes || onOpenQuickActions} className="btn btn-secondary" style={{ height: '38px', padding: '0 12px', fontSize: '12.5px' }}>
                  <Mic size={15} style={{ color: 'var(--accent)' }} /> Voice Note
                </button>
              </div>
            </div>

            {/* Field Task 2 */}
            <div className="card-standard card-hover elevation-level-1" style={{ padding: '18px', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)', backgroundColor: 'var(--surface-card)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px', flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flex: 1, minWidth: '240px' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '14px', backgroundColor: 'rgba(16, 185, 129, 0.12)', color: '#10B981', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <FileText size={24} />
                </div>
                <div>
                  <div style={{ fontSize: '16px', fontWeight: 800, color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span>📄 Send brochure to Priya Sharma</span>
                    <span className="badge badge-warning" style={{ fontSize: '10px', fontWeight: 800 }}>ACTION REQUIRED</span>
                  </div>
                  <div style={{ fontSize: '12.5px', color: 'var(--text-muted)', marginTop: '3px' }}>
                    11:00 AM • Send Star Island Oceanfront Villa pitchbook & floorplan
                  </div>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <button onClick={onOpenQuickActions} className="btn btn-primary" style={{ height: '38px', padding: '0 16px', fontSize: '12.5px', fontWeight: 700, background: 'linear-gradient(135deg, #10B981 0%, #059669 100%)' }}>
                  <Bot size={15} /> Send Pitch
                </button>
              </div>
            </div>

            {/* Field Task 3 */}
            <div className="card-standard card-hover elevation-level-1" style={{ padding: '18px', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)', backgroundColor: 'var(--surface-card)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px', flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flex: 1, minWidth: '240px' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '14px', backgroundColor: 'rgba(139, 92, 246, 0.12)', color: '#8B5CF6', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Building size={24} />
                </div>
                <div>
                  <div style={{ fontSize: '16px', fontWeight: 800, color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span>🏡 Site Visit: Sky Villa Penthouse 12A</span>
                    <span className="badge badge-accent" style={{ fontSize: '10px', fontWeight: 800 }}>SITE VISIT</span>
                  </div>
                  <div style={{ fontSize: '12.5px', color: 'var(--text-muted)', marginTop: '3px' }}>
                    02:00 PM • Client inspection with Marcus Chen ($4.5M–$6.0M budget)
                  </div>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <button onClick={onOpenVoiceNotes || onOpenQuickActions} className="btn btn-primary" style={{ height: '38px', padding: '0 16px', fontSize: '12.5px', fontWeight: 700, background: 'linear-gradient(135deg, #8B5CF6 0%, #7C3AED 100%)' }}>
                  <Mic size={15} /> Record Visit Note
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <>
      {/* 4 Cohesive Surface KPI Cards with Mini Sparkline Charts (2x2 Grid on Mobile) */}
      <div className="dashboard-kpi-grid" style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: '12px'
      }}>
        {kpis.map((kpi, idx) => {
          const isHero = idx === 0;
          return (
            <div
              key={kpi.id}
              className="card-standard card-hover elevation-level-1"
              style={{
                backgroundColor: 'var(--surface-card)',
                borderRadius: 'var(--radius-lg)',
                border: '1px solid var(--border)',
                boxShadow: 'var(--shadow-level-1)',
                boxShadow: isHero ? '0 12px 35px -8px rgba(0, 0, 0, 0.5)' : '0 8px 25px -5px rgba(0, 0, 0, 0.3)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                height: '160px',
                padding: '16px 18px',
                transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)'
              }}
            >
              {/* Top Row: Category Title + Icon */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span className="caption-text" style={{ fontWeight: 600, color: 'var(--text-muted)' }}>
                  {kpi.title}
                </span>
                <div className="kpi-icon-wrapper" style={{
                  width: '28px',
                  height: '28px',
                  borderRadius: '6px',
                  backgroundColor: 'var(--surface)',
                  border: '1px solid var(--border)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'transform 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
                }}>
                  {getKpiIcon(kpi.icon)}
                </div>
              </div>

              {/* Middle Row: Dominant Number + Mini Sparkline Chart */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '2px' }}>
                <div>
                  <div style={{ fontSize: '28px', fontWeight: 700, color: 'var(--text-main)', lineHeight: 1.1 }}>
                    <AnimatedNumber value={kpi.value} />
                  </div>
                  <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-muted)', marginTop: '2px' }}>
                    {kpi.unitLabel || kpi.title}
                  </div>
                </div>

                {/* Animated SVG Sparkline Area Chart (+26px Taller) */}
                <div style={{ display: 'flex', alignItems: 'center', paddingLeft: '8px' }}>
                  <SparklineChart data={kpi.sparkline} width={92} height={54} color="var(--accent)" />
                </div>
              </div>

              {/* Bottom Row: Change Badge + Comparison Period Label */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '4px', paddingTop: '6px', borderTop: '1px dashed var(--border-light)' }}>
                <span className="badge badge-success" style={{ fontWeight: 700, fontSize: '11px', padding: '2px 8px' }}>
                  ↗ <AnimatedNumber value={kpi.change} />
                </span>
                <span style={{ fontSize: '11px', fontWeight: 500, color: 'var(--text-subtle)' }}>
                  {kpi.vsPeriod || 'vs last week'}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Weekly Sales Funnel Widget (Compact Executive Conversion Overview) */}
      <div className="card-standard elevation-level-1" style={{
        backgroundColor: 'var(--surface-card)',
        borderRadius: 'var(--radius-lg)',
        border: '1px solid var(--border)',
        padding: '18px 22px',
        boxShadow: 'var(--shadow-level-1)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px', flexWrap: 'wrap', gap: '10px' }}>
          <div>
            <h3 style={{ fontSize: '18px', fontWeight: 800, color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '8px', letterSpacing: '-0.02em' }}>
              <TrendingUp size={20} style={{ color: 'var(--accent)' }} />
              <span>Weekly Sales Funnel</span>
            </h3>
            <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '2px' }}>
              Real-time conversion pipeline from inbound buyer inquiry to closed transaction.
            </p>
          </div>
          <span className="badge badge-accent" style={{ fontSize: '11px', fontWeight: 700, padding: '3px 10px' }}>
            🎯 4.8% End-to-End Conversion
          </span>
        </div>

        {/* 5-Stage Connected Funnel Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
          gap: '12px',
          alignItems: 'center'
        }}>
          {/* Stage 1: Leads */}
          <div style={{
            padding: '12px 14px',
            borderRadius: 'var(--radius-md)',
            backgroundColor: 'var(--surface)',
            border: '1px solid var(--border)',
            display: 'flex',
            flexDirection: 'column',
            gap: '4px',
            position: 'relative'
          }}>
            <div style={{ fontSize: '10.5px', fontWeight: 700, color: 'var(--text-subtle)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              1. LEADS
            </div>
            <div style={{ fontSize: '20px', fontWeight: 800, color: 'var(--text-main)' }}>
              <AnimatedNumber value={42} />
            </div>
            <div style={{ fontSize: '11px', color: '#3B82F6', fontWeight: 600 }}>100% Inbound</div>
            <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '3px', backgroundColor: '#3B82F6', borderRadius: '0 0 12px 12px' }} />
          </div>

          {/* Stage 2: Meetings */}
          <div style={{
            padding: '12px 14px',
            borderRadius: 'var(--radius-md)',
            backgroundColor: 'var(--surface)',
            border: '1px solid var(--border)',
            display: 'flex',
            flexDirection: 'column',
            gap: '4px',
            position: 'relative'
          }}>
            <div style={{ fontSize: '10.5px', fontWeight: 700, color: 'var(--text-subtle)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              2. MEETINGS
            </div>
            <div style={{ fontSize: '20px', fontWeight: 800, color: 'var(--text-main)' }}>
              <AnimatedNumber value={18} />
            </div>
            <div style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: 600 }}>42.8% of Leads</div>
            <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '3px', backgroundColor: '#6366F1', borderRadius: '0 0 12px 12px' }} />
          </div>

          {/* Stage 3: Site Visits */}
          <div style={{
            padding: '12px 14px',
            borderRadius: 'var(--radius-md)',
            backgroundColor: 'var(--surface)',
            border: '1px solid var(--border)',
            display: 'flex',
            flexDirection: 'column',
            gap: '4px',
            position: 'relative'
          }}>
            <div style={{ fontSize: '10.5px', fontWeight: 700, color: 'var(--text-subtle)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              3. SITE VISITS
            </div>
            <div style={{ fontSize: '20px', fontWeight: 800, color: 'var(--text-main)' }}>
              <AnimatedNumber value={8} />
            </div>
            <div style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: 600 }}>44.4% of Meetings</div>
            <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '3px', backgroundColor: '#8B5CF6', borderRadius: '0 0 12px 12px' }} />
          </div>

          {/* Stage 4: Bookings */}
          <div style={{
            padding: '12px 14px',
            borderRadius: 'var(--radius-md)',
            backgroundColor: 'var(--surface)',
            border: '1px solid var(--border)',
            display: 'flex',
            flexDirection: 'column',
            gap: '4px',
            position: 'relative'
          }}>
            <div style={{ fontSize: '10.5px', fontWeight: 700, color: 'var(--text-subtle)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              4. BOOKINGS
            </div>
            <div style={{ fontSize: '20px', fontWeight: 800, color: 'var(--text-main)' }}>
              <AnimatedNumber value={4} />
            </div>
            <div style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: 600 }}>50.0% of Visits</div>
            <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '3px', backgroundColor: '#F59E0B', borderRadius: '0 0 12px 12px' }} />
          </div>

          {/* Stage 5: Closed */}
          <div style={{
            padding: '12px 14px',
            borderRadius: 'var(--radius-md)',
            backgroundColor: 'rgba(16, 185, 129, 0.08)',
            border: '1px solid rgba(16, 185, 129, 0.3)',
            display: 'flex',
            flexDirection: 'column',
            gap: '4px',
            position: 'relative'
          }}>
            <div style={{ fontSize: '10.5px', fontWeight: 700, color: '#10B981', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              5. CLOSED
            </div>
            <div style={{ fontSize: '20px', fontWeight: 800, color: '#10B981' }}>
              <AnimatedNumber value={2} />
            </div>
            <div style={{ fontSize: '11px', color: '#10B981', fontWeight: 700 }}>🏆 50.0% Closed</div>
            <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '3px', backgroundColor: '#10B981', borderRadius: '0 0 12px 12px' }} />
          </div>
        </div>
      </div>

      {/* 12-Column Grid Layout: 7-Col Hot Leads Table | 5-Col AI Assistant Panel */}
      <div className="dashboard-main-grid" style={{ display: 'grid', gridTemplateColumns: '7fr 5fr', gap: 'var(--space-6)', alignItems: 'start' }}>
        
        {/* Left Column: Recent Hot Leads & Today's Pipeline */}
        <div className="dashboard-left-col" style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
          <div className="card mobile-sec-high-intent" style={{ padding: '10px 16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <h2 className="card-title" style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '18px', fontWeight: 800, letterSpacing: '-0.02em', margin: 0 }}>
                <Flame size={20} style={{ color: 'var(--accent)' }} />
                <span>High-Intent Buyers (Requires Follow-up)</span>
              </h2>
              <span className="secondary-text" style={{ fontSize: '11px' }}>• Click row for actions</span>
            </div>
            <span className="badge badge-accent" style={{ fontSize: '10.5px', padding: '2px 8px' }}>4 Active</span>
          </div>

          {/* Pixel-Perfect CSS Grid Header & Buyer Row Architecture */}
          <div className="responsive-table-wrapper" style={{ width: '100%', WebkitOverflowScrolling: 'touch' }}>
            <div className="high-intent-table-inner" style={{ width: '100%' }}>
              {/* Table Header Bar */}
              <div className="high-intent-table-header" style={{
                display: 'grid',
                gridTemplateColumns: 'minmax(200px, 2.2fr) minmax(120px, 1.3fr) minmax(140px, 1.4fr) minmax(140px, 1.4fr) minmax(110px, 1.1fr)',
                padding: '8px 12px',
                borderBottom: '1px solid var(--border)',
                fontSize: '10.5px',
                fontWeight: 700,
                color: 'var(--text-subtle)',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                backgroundColor: 'var(--surface-subtle, rgba(255,255,255,0.02))'
              }}>
                <div>LEAD & PROPERTY</div>
                <div>AI MATCH</div>
                <div className="col-next-meeting">NEXT MEETING</div>
                <div>NEXT ACTION</div>
                <div style={{ textAlign: 'right' }}>ACTION</div>
              </div>

              {/* Lead Rows Container */}
              <div className="high-intent-buyer-list" style={{ display: 'flex', flexDirection: 'column' }}>
                {leads.map((lead, idx) => {
                  const isSelected = selectedLead?.id === lead.id;
                  return (
                    <div
                      key={lead.id}
                      onClick={() => onSelectLead(lead)}
                      className={`buyer-row-interactive high-intent-table-row ${isSelected ? 'selected-row' : ''}`}
                      style={{
                        display: 'grid',
                        gridTemplateColumns: 'minmax(200px, 2.2fr) minmax(120px, 1.3fr) minmax(140px, 1.4fr) minmax(140px, 1.4fr) minmax(110px, 1.1fr)',
                        alignItems: 'center',
                        padding: '8px 12px',
                        borderBottom: '1px solid var(--border-light)',
                        cursor: 'pointer',
                        transition: 'all 0.15s ease'
                      }}
                    >
                      {/* Col 1: Lead & Property (Avatar, Name, Property) */}
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <div style={{ position: 'relative', flexShrink: 0 }} title={
                          lead.id === '1' || lead.id === 1
                            ? '🟢 Available'
                            : lead.id === '2' || lead.id === 2
                              ? '🟠 Meeting Scheduled'
                              : '🔵 Site Visit'
                        }>
                          <img
                            src={lead.avatar}
                            alt={lead.name}
                            className="row-avatar-img"
                            style={{
                              width: '28px',
                              height: '28px',
                              borderRadius: '50%',
                              objectFit: 'cover',
                              border: `2px solid ${
                                lead.id === '1' || lead.id === 1
                                  ? '#10B981'
                                  : lead.id === '2' || lead.id === 2
                                    ? '#F59E0B'
                                    : '#3B82F6'
                              }`,
                              boxShadow: `0 0 10px ${
                                lead.id === '1' || lead.id === 1
                                  ? 'rgba(16, 185, 129, 0.35)'
                                  : lead.id === '2' || lead.id === 2
                                    ? 'rgba(245, 158, 11, 0.35)'
                                    : 'rgba(59, 130, 246, 0.35)'
                              }`
                            }}
                          />
                          <span style={{
                            position: 'absolute',
                            bottom: '-1px',
                            right: '-1px',
                            width: '12px',
                            height: '12px',
                            borderRadius: '50%',
                            backgroundColor: lead.id === '1' || lead.id === 1 ? '#10B981' : lead.id === '2' || lead.id === 2 ? '#F59E0B' : '#3B82F6',
                            border: '2px solid var(--surface-card)',
                            boxShadow: '0 1px 3px rgba(0,0,0,0.3)'
                          }} />
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
                          <div style={{ fontWeight: 700, color: 'var(--text-main)', fontSize: '14px', lineHeight: 1.2, display: 'flex', alignItems: 'center', gap: '6px' }}>
                            <span>👤</span>
                            <span>{lead.name}</span>
                          </div>
                          <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--accent)', display: 'flex', alignItems: 'center', gap: '5px' }}>
                            <span>🏡</span>
                            <span>{lead.id === '1' || lead.id === 1 ? 'Sky Villa Penthouse' : lead.id === '2' || lead.id === 2 ? 'Miami Oceanfront Villa' : 'Tribeca High Loft'}</span>
                          </div>
                        </div>
                      </div>

                      {/* Col 2: Match (AI Match score & Rich Interactive Tooltip) */}
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', alignItems: 'flex-start' }}>
                        <span className="badge badge-success" style={{ fontWeight: 700, fontSize: '11.5px', padding: '3px 9px', borderRadius: '12px', width: 'fit-content', display: 'inline-flex', alignItems: 'center', gap: '5px', backgroundColor: 'rgba(16, 185, 129, 0.15)', color: '#10B981', border: '1px solid rgba(16, 185, 129, 0.3)' }}>
                          <span>🟢</span>
                          <span><AnimatedNumber value={`${lead.intentScore}%`} /> Match</span>
                        </span>

                        <div className="ai-tooltip-container">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setExplainLead(lead);
                            }}
                            style={{
                              background: 'rgba(37, 99, 235, 0.08)',
                              border: '1px solid rgba(37, 99, 235, 0.25)',
                              color: '#2563EB',
                              fontSize: '11px',
                              fontWeight: 700,
                              cursor: 'pointer',
                              padding: '2px 8px',
                              borderRadius: '6px',
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '4px',
                              transition: 'all 0.15s ease'
                            }}
                          >
                            <span>✨</span>
                            <span>View AI Reason</span>
                          </button>

                          {/* Hover Tooltip Card (Directional placement: Row 1 opens down, Row 2-4 open up) */}
                          <div className="ai-tooltip-popup" style={{
                            position: 'absolute',
                            [idx === 0 ? 'top' : 'bottom']: 'calc(100% + 6px)',
                            left: '50%',
                            transform: 'translateX(-50%) translateY(0)',
                            width: '230px',
                            padding: '12px 14px',
                            backgroundColor: '#0F172A',
                            color: '#F8FAFC',
                            borderRadius: '10px',
                            border: '1px solid rgba(37, 99, 235, 0.4)',
                            boxShadow: '0 12px 30px rgba(0, 0, 0, 0.45)',
                            fontSize: '11.5px',
                            lineHeight: 1.4,
                            zIndex: 999999,
                            pointerEvents: 'none',
                            opacity: 0,
                            visibility: 'hidden',
                            transition: 'all 0.2s cubic-bezier(0.16, 1, 0.3, 1)'
                          }}>
                            <div style={{ fontWeight: 700, color: '#60A5FA', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                              <span>🤖</span> AI matched this buyer because:
                            </div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '5px', color: '#CBD5E1', fontSize: '11px' }}>
                              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <span>• Budget fits property</span>
                                <span style={{ color: '#10B981', fontWeight: 800 }}>+32%</span>
                              </div>
                              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <span>• Preferred location</span>
                                <span style={{ color: '#10B981', fontWeight: 800 }}>+28%</span>
                              </div>
                              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <span>• Similar past inquiries</span>
                                <span style={{ color: '#10B981', fontWeight: 800 }}>+18%</span>
                              </div>
                              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <span>• Recent activity</span>
                                <span style={{ color: '#10B981', fontWeight: 800 }}>+16%</span>
                              </div>
                            </div>
                            <div style={{ marginTop: '8px', paddingTop: '6px', borderTop: '1px solid rgba(255, 255, 255, 0.1)', fontSize: '10px', color: '#94A3B8', textAlign: 'center' }}>
                              Click button for full breakdown →
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Col 3: Meeting (Hidden on Mobile) */}
                      <div className="col-next-meeting" style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', fontWeight: 700 }}>
                          {lead.id === '1' || lead.id === 1 ? (
                            <>
                              <span>🔴</span>
                              <span style={{ color: '#EF4444', fontWeight: 700 }}>Today 4:00 PM</span>
                            </>
                          ) : lead.id === '2' || lead.id === 2 ? (
                            <>
                              <span>🟢</span>
                              <span style={{ color: '#10B981', fontWeight: 700 }}>Tomorrow 11:00 AM</span>
                            </>
                          ) : (
                            <>
                              <span>🟢</span>
                              <span style={{ color: 'var(--text-main)', fontWeight: 600 }}>Tomorrow 11:00 AM</span>
                            </>
                          )}
                        </div>
                        <div style={{ fontSize: '11px', color: 'var(--text-subtle)' }}>
                          Last Contact {lead.lastContacted || '12 min ago'}
                        </div>
                      </div>

                      {/* Col 4: Next Action */}
                      <div>
                        <span
                          className="row-ai-rec-badge"
                          title="Penthouse Proposal.pdf • Click to auto-generate pitchbook"
                          style={{
                            fontSize: '12px',
                            fontWeight: 700,
                            color: isSelected ? '#FFFFFF' : 'var(--accent)',
                            backgroundColor: isSelected ? '#2563EB' : 'var(--accent-light)',
                            border: isSelected ? '1px solid #1D4ED8' : '1px solid rgba(37, 99, 235, 0.25)',
                            boxShadow: isSelected ? '0 0 18px rgba(37, 99, 235, 0.55), 0 4px 12px rgba(37, 99, 235, 0.35)' : 'none',
                            padding: '6px 14px',
                            borderRadius: 'var(--radius-sm)',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '6px',
                            cursor: 'pointer',
                            whiteSpace: 'nowrap',
                            transition: 'all 200ms cubic-bezier(0.16, 1, 0.3, 1)'
                          }}
                        >
                          <Sparkles size={13} className="pulse-ai" style={{ color: isSelected ? '#FFFFFF' : '#2563EB' }} />
                          <span>📄 Send Proposal</span>
                        </span>
                      </div>

                      {/* Col 5: Action (Default View button + Hover Quick Action Toolbar) */}
                      <div style={{ textAlign: 'right', position: 'relative', display: 'flex', justifyContent: 'flex-end' }}>
                        {/* Default View Link */}
                        <div className="default-action-view">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              onSelectLead(lead);
                            }}
                            className="btn btn-ghost"
                            style={{ height: '30px', padding: '0 8px', fontSize: '11.5px', gap: '4px', fontWeight: 600 }}
                          >
                            View <ChevronRight size={14} />
                          </button>
                        </div>

                        {/* Hover Quick Action Buttons Floating Above Action Area (☎ Call | 💬 WhatsApp | 📧 Email | 📅 Schedule) */}
                        <div
                          className="quick-actions-on-hover"
                          style={{
                            alignItems: 'center',
                            gap: '5px',
                            [idx === 0 ? 'top' : 'bottom']: 'calc(100% + 4px)',
                            right: '0px'
                          }}
                        >
                          <button
                            onClick={(e) => { e.stopPropagation(); onOpenQuickActions(); }}
                            style={{ height: '26px', padding: '0 8px', borderRadius: '6px', fontSize: '10.5px', fontWeight: 700, background: 'rgba(37, 99, 235, 0.12)', color: '#3B82F6', border: '1px solid rgba(59, 130, 246, 0.3)', display: 'inline-flex', alignItems: 'center', gap: '4px', cursor: 'pointer', whiteSpace: 'nowrap' }}
                            title="Call Buyer"
                          >
                            <span>☎</span> Call
                          </button>
                          <button
                            onClick={(e) => { e.stopPropagation(); onOpenQuickActions(); }}
                            style={{ height: '26px', padding: '0 8px', borderRadius: '6px', fontSize: '10.5px', fontWeight: 700, background: 'rgba(16, 185, 129, 0.12)', color: '#10B981', border: '1px solid rgba(16, 185, 129, 0.3)', display: 'inline-flex', alignItems: 'center', gap: '4px', cursor: 'pointer', whiteSpace: 'nowrap' }}
                            title="WhatsApp Message"
                          >
                            <span>💬</span> WhatsApp
                          </button>
                          <button
                            onClick={(e) => { e.stopPropagation(); onOpenQuickActions(); }}
                            style={{ height: '26px', padding: '0 8px', borderRadius: '6px', fontSize: '10.5px', fontWeight: 700, background: 'rgba(168, 85, 247, 0.12)', color: '#C084FC', border: '1px solid rgba(168, 85, 247, 0.3)', display: 'inline-flex', alignItems: 'center', gap: '4px', cursor: 'pointer', whiteSpace: 'nowrap' }}
                            title="Send Email"
                          >
                            <span>📧</span> Email
                          </button>
                          <button
                            onClick={(e) => { e.stopPropagation(); onOpenQuickActions(); }}
                            style={{ height: '26px', padding: '0 8px', borderRadius: '6px', fontSize: '10.5px', fontWeight: 700, background: 'rgba(245, 158, 11, 0.12)', color: '#FBBF24', border: '1px solid rgba(245, 158, 11, 0.3)', display: 'inline-flex', alignItems: 'center', gap: '4px', cursor: 'pointer', whiteSpace: 'nowrap' }}
                            title="Schedule Meeting"
                          >
                            <span>📅</span> Schedule
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

          {/* Today's Pipeline Widget */}
          <div className="card-standard elevation-level-1 mobile-sec-todays-pipeline" style={{
            marginTop: '20px',
            padding: '20px 22px',
            backgroundColor: 'var(--surface-card)',
            borderRadius: 'var(--radius-lg)',
            border: '1px solid var(--border)',
            boxShadow: 'var(--shadow-level-1)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
              <div>
                <h3 style={{ fontSize: '18px', fontWeight: 800, color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '8px', letterSpacing: '-0.02em' }}>
                  <span>📊</span>
                  <span>Today's Pipeline</span>
                </h3>
                <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '2px' }}>
                  Active deal distribution & progression by status stage.
                </p>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', justifyContent: 'flex-end' }}>
                <span className="badge badge-accent" style={{ fontSize: '11px', fontWeight: 700, padding: '4px 10px' }}>
                  44 Active Deals
                </span>
                <span className="badge" style={{
                  fontSize: '11px',
                  fontWeight: 700,
                  padding: '4px 10px',
                  backgroundColor: 'rgba(16, 185, 129, 0.12)',
                  color: '#10B981',
                  border: '1px solid rgba(16, 185, 129, 0.3)'
                }}>
                  Expected Revenue: $6.8M
                </span>
              </div>
            </div>

            {/* Pipeline Stage Rows Container (Option A: Sleek Modern Unified List with Dividers) */}
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              backgroundColor: 'var(--surface)',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--border)',
              overflow: 'hidden'
            }}>
              {/* Stage 1: New Leads */}
              <div
                onClick={onOpenQuickActions}
                className="card-hover pipeline-row-hover"
                style={{
                  padding: '10px 14px',
                  borderBottom: '1px solid var(--border-light)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '6px',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ fontSize: '14px' }}>📥</span>
                    <span style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text-main)' }}>New Leads</span>
                    <span style={{ fontSize: '11px', color: '#10B981', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '2px', backgroundColor: 'rgba(16, 185, 129, 0.12)', padding: '1px 6px', borderRadius: '4px' }}>
                      ▲ +4 Today
                    </span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ fontSize: '12px', fontWeight: 800, color: '#2563EB', backgroundColor: 'rgba(37, 99, 235, 0.1)', padding: '2px 8px', borderRadius: '6px' }}>12 Deals • 27%</span>
                    <span style={{ fontSize: '11px', fontWeight: 600, color: 'var(--accent)' }}>Open →</span>
                  </div>
                </div>
                {/* Horizontal Progress Bar */}
                <div style={{ width: '100%', height: '6px', backgroundColor: 'rgba(59, 130, 246, 0.12)', borderRadius: '4px', overflow: 'hidden' }}>
                  <div style={{ width: '67%', height: '100%', backgroundColor: '#2563EB', borderRadius: '4px', transition: 'width 0.6s ease' }} />
                </div>
              </div>

              {/* Stage 2: Contacted */}
              <div
                onClick={onOpenQuickActions}
                className="card-hover pipeline-row-hover"
                style={{
                  padding: '10px 14px',
                  borderBottom: '1px solid var(--border-light)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '6px',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ fontSize: '14px' }}>📞</span>
                    <span style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text-main)' }}>Contacted</span>
                    <span style={{ fontSize: '11px', color: '#10B981', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '2px', backgroundColor: 'rgba(16, 185, 129, 0.12)', padding: '1px 6px', borderRadius: '4px' }}>
                      ▲ +6 Today
                    </span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ fontSize: '12px', fontWeight: 800, color: '#D97706', backgroundColor: 'rgba(245, 158, 11, 0.1)', padding: '2px 8px', borderRadius: '6px' }}>18 Deals • 41%</span>
                    <span style={{ fontSize: '11px', fontWeight: 600, color: 'var(--accent)' }}>Open →</span>
                  </div>
                </div>
                {/* Horizontal Progress Bar */}
                <div style={{ width: '100%', height: '6px', backgroundColor: 'rgba(245, 158, 11, 0.12)', borderRadius: '4px', overflow: 'hidden' }}>
                  <div style={{ width: '100%', height: '100%', backgroundColor: '#F59E0B', borderRadius: '4px', transition: 'width 0.6s ease' }} />
                </div>
              </div>

              {/* Stage 3: Site Visits */}
              <div
                onClick={onOpenQuickActions}
                className="card-hover pipeline-row-hover"
                style={{
                  padding: '10px 14px',
                  borderBottom: '1px solid var(--border-light)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '6px',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ fontSize: '14px' }}>🏡</span>
                    <span style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text-main)' }}>Site Visits</span>
                    <span style={{ fontSize: '11px', color: '#EF4444', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '2px', backgroundColor: 'rgba(239, 68, 68, 0.12)', padding: '1px 6px', borderRadius: '4px' }}>
                      ▼ -2 Yesterday
                    </span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ fontSize: '12px', fontWeight: 800, color: '#EA580C', backgroundColor: 'rgba(249, 115, 22, 0.1)', padding: '2px 8px', borderRadius: '6px' }}>8 Deals • 18%</span>
                    <span style={{ fontSize: '11px', fontWeight: 600, color: 'var(--accent)' }}>Open →</span>
                  </div>
                </div>
                {/* Horizontal Progress Bar */}
                <div style={{ width: '100%', height: '6px', backgroundColor: 'rgba(249, 115, 22, 0.12)', borderRadius: '4px', overflow: 'hidden' }}>
                  <div style={{ width: '44%', height: '100%', backgroundColor: '#EA580C', borderRadius: '4px', transition: 'width 0.6s ease' }} />
                </div>
              </div>

              {/* Stage 4: Negotiation */}
              <div
                onClick={onOpenQuickActions}
                className="card-hover pipeline-row-hover"
                style={{
                  padding: '10px 14px',
                  borderBottom: '1px solid var(--border-light)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '6px',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ fontSize: '14px' }}>🤝</span>
                    <span style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text-main)' }}>Negotiation</span>
                    <span style={{ fontSize: '11px', color: '#10B981', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '2px', backgroundColor: 'rgba(16, 185, 129, 0.12)', padding: '1px 6px', borderRadius: '4px' }}>
                      ▲ +1 Today
                    </span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ fontSize: '12.5px', fontWeight: 800, color: '#059669', backgroundColor: 'rgba(16, 185, 129, 0.1)', padding: '2px 8px', borderRadius: '6px' }}>4 Deals • 9%</span>
                    <span style={{ fontSize: '11px', fontWeight: 600, color: 'var(--accent)' }}>Open →</span>
                  </div>
                </div>
                {/* Horizontal Progress Bar */}
                <div style={{ width: '100%', height: '6px', backgroundColor: 'rgba(16, 185, 129, 0.12)', borderRadius: '4px', overflow: 'hidden' }}>
                  <div style={{ width: '22%', height: '100%', backgroundColor: '#059669', borderRadius: '4px', transition: 'width 0.6s ease' }} />
                </div>
              </div>

              {/* Stage 5: Closed */}
              <div
                onClick={onOpenQuickActions}
                className="card-hover pipeline-row-hover"
                style={{
                  padding: '10px 14px',
                  backgroundColor: 'rgba(139, 92, 246, 0.04)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '6px',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ fontSize: '14px' }}>🎉</span>
                    <span style={{ fontSize: '13.5px', fontWeight: 700, color: '#7C3AED' }}>Closed</span>
                    <span style={{ fontSize: '11px', color: '#10B981', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '2px', backgroundColor: 'rgba(16, 185, 129, 0.12)', padding: '1px 6px', borderRadius: '4px' }}>
                      ▲ +2 Closed
                    </span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ fontSize: '12.5px', fontWeight: 800, color: '#7C3AED', backgroundColor: 'rgba(139, 92, 246, 0.12)', padding: '2px 8px', borderRadius: '6px' }}>2 Deals • 5%</span>
                    <span style={{ fontSize: '11px', fontWeight: 600, color: '#7C3AED' }}>Open →</span>
                  </div>
                </div>
                {/* Horizontal Progress Bar */}
                <div style={{ width: '100%', height: '6px', backgroundColor: 'rgba(139, 92, 246, 0.15)', borderRadius: '4px', overflow: 'hidden' }}>
                  <div style={{ width: '11%', height: '100%', backgroundColor: '#7C3AED', borderRadius: '4px', transition: 'width 0.6s ease' }} />
                </div>
              </div>
            </div>

            {/* Bottom Executive Overall Conversion Metric */}
            <div style={{
              marginTop: '14px',
              padding: '10px 14px',
              borderRadius: 'var(--radius-md)',
              backgroundColor: 'var(--surface)',
              border: '1px dashed var(--border)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between'
            }}>
              <div>
                <div style={{ fontSize: '12px', fontWeight: 700, color: 'var(--text-main)' }}>Overall Pipeline Conversion</div>
                <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '1px' }}>End-to-End conversion efficiency</div>
              </div>
              <span className="badge badge-success" style={{ fontSize: '13px', fontWeight: 800, padding: '4px 10px' }}>
                34.2%
              </span>
            </div>
          </div>
        </div>

        {/* Right Column: AI Insights Card & Property Widget Card */}
        <div className="dashboard-right-col" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {/* Right Card 1: AI Insights */}
          <div className="card-standard elevation-level-1 mobile-sec-ai-insights" style={{
            backgroundColor: 'var(--surface-card)',
            borderRadius: 'var(--radius-lg)',
            border: '1px solid var(--border)',
            padding: '16px',
            boxShadow: 'var(--shadow-level-1)',
            width: '100%',
            boxSizing: 'border-box'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
                <div style={{
                  width: '38px',
                  height: '38px',
                  borderRadius: '10px',
                  background: 'linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%)',
                  color: '#FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 4px 14px rgba(37, 99, 235, 0.4)'
                }}>
                  <Sparkles size={20} className="pulse-ai" />
                </div>
                <div>
                  <h3 className="card-title" style={{ fontSize: '18px', color: 'var(--text-main)', fontWeight: 800, letterSpacing: '-0.02em' }}>AI Insights</h3>
                  <span className="caption-text" style={{ color: 'var(--accent)', fontWeight: 600 }}>Real-Time Priority Intelligence</span>
                </div>
              </div>
              <span className="badge badge-success" style={{ fontWeight: 700, fontSize: '10px', padding: '3px 10px' }}>
                ● RADAR LIVE
              </span>
            </div>

            {/* AI Insights Direct List Items */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '10px 12px',
                borderRadius: '10px',
                backgroundColor: 'rgba(16, 185, 129, 0.08)',
                border: '1px solid rgba(16, 185, 129, 0.25)'
              }}>
                <div style={{
                  width: '22px',
                  height: '22px',
                  borderRadius: '50%',
                  backgroundColor: '#10B981',
                  color: '#FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 800,
                  fontSize: '11px',
                  flexShrink: 0
                }}>✓</div>
                <div>
                  <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text-main)' }}>
                    4 buyers likely to convert
                  </div>
                  <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '1px' }}>
                    Passed 90%+ purchase intent score.
                  </div>
                </div>
              </div>

              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '10px 12px',
                borderRadius: '10px',
                backgroundColor: 'rgba(71, 85, 105, 0.06)',
                border: '1px solid rgba(71, 85, 105, 0.2)'
              }}>
                <div style={{
                  width: '22px',
                  height: '22px',
                  borderRadius: '50%',
                  backgroundColor: '#475569',
                  color: '#FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 800,
                  fontSize: '11px',
                  flexShrink: 0
                }}>✓</div>
                <div>
                  <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text-main)' }}>
                    2 cold leads reactivated
                  </div>
                  <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '1px' }}>
                    Re-engaged with luxury property brochure.
                  </div>
                </div>
              </div>

              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '10px 12px',
                borderRadius: '10px',
                backgroundColor: 'rgba(245, 158, 11, 0.08)',
                border: '1px solid rgba(245, 158, 11, 0.25)'
              }}>
                <div style={{
                  width: '22px',
                  height: '22px',
                  borderRadius: '50%',
                  backgroundColor: '#F59E0B',
                  color: '#FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 800,
                  fontSize: '11px',
                  flexShrink: 0
                }}>✓</div>
                <div>
                  <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text-main)' }}>
                    Recommend Site Visit
                  </div>
                  <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '1px' }}>
                    Aarav Mehta at Sky Villa Penthouse.
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Card 2: Property Widget (100% Full Column Width) */}
          <div key={selectedLead?.id || 'default'} className="card-standard elevation-level-1 animate-property-update mobile-sec-property-match" style={{
            backgroundColor: 'var(--surface-card)',
            background: 'linear-gradient(145deg, rgba(37, 99, 235, 0.03) 0%, var(--surface-card) 100%)',
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius-lg)',
            boxShadow: 'var(--shadow-level-1)',
            position: 'relative',
            overflow: 'hidden',
            width: '100%'
          }}>
            {/* Ambient Radial AI Glow */}
            <div style={{
              position: 'absolute',
              top: '-70px',
              right: '-70px',
              width: '240px',
              height: '240px',
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(37, 99, 235, 0.28) 0%, transparent 70%)',
              pointerEvents: 'none',
              zIndex: 1
            }}></div>

            {/* 260px Large Hero Property Listing Image (Edge-to-Edge Visual Showcase) */}
            <div style={{ position: 'relative', height: '260px', overflow: 'hidden', cursor: 'pointer', zIndex: 2 }}>
              <img
                src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80"
                alt="Sky Villa Penthouse"
                style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s ease' }}
                className="card-hover-image"
              />
              {/* Top-Left AI Match Badge */}
              <div style={{
                position: 'absolute',
                top: '14px',
                left: '14px',
                backgroundColor: 'rgba(15, 23, 42, 0.88)',
                backdropFilter: 'blur(8px)',
                padding: '6px 14px',
                borderRadius: '9999px',
                fontSize: '12px',
                fontWeight: 800,
                color: '#10B981',
                border: '1px solid rgba(16, 185, 129, 0.4)',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                boxShadow: '0 4px 14px rgba(0, 0, 0, 0.3)'
              }}>
                <span>🟢</span> 94% Match ★★★★★
              </div>

              {/* Bottom-Right Price Highlight */}
              <div style={{
                position: 'absolute',
                bottom: '14px',
                right: '14px',
                background: 'linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%)',
                color: '#FFFFFF',
                padding: '6px 16px',
                borderRadius: 'var(--radius-md)',
                fontSize: '17px',
                fontWeight: 800,
                boxShadow: '0 6px 20px rgba(37, 99, 235, 0.45)',
                border: '1px solid rgba(255, 255, 255, 0.3)'
              }}>
                $5,250,000
              </div>
            </div>

            {/* Rich Listing Metadata: Title, Location, Features & CTA */}
            <div style={{ padding: '20px', position: 'relative', zIndex: 2 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '4px' }}>
                <h4 style={{ fontSize: '18px', fontWeight: 800, color: 'var(--text-main)', margin: 0, letterSpacing: '-0.02em' }}>
                  🏡 Sky Villa Penthouse 12A
                </h4>
                <span className="badge badge-accent" style={{ fontSize: '11px', fontWeight: 700, padding: '3px 9px' }}>6.8% Cap Rate</span>
              </div>

              {/* Location & Specs Feature Badges */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', color: 'var(--text-subtle)', margin: '8px 0 12px 0', flexWrap: 'wrap' }}>
                <span className="badge" style={{ backgroundColor: 'rgba(15, 23, 42, 0.05)', color: 'var(--text-main)', fontWeight: 600, padding: '3px 8px' }}>
                  📍 Beverly Hills Crest
                </span>
                <span className="badge" style={{ backgroundColor: 'rgba(37, 99, 235, 0.08)', color: '#2563EB', fontWeight: 700, padding: '3px 8px' }}>
                  🛏 4 Beds
                </span>
                <span className="badge" style={{ backgroundColor: 'rgba(37, 99, 235, 0.08)', color: '#2563EB', fontWeight: 700, padding: '3px 8px' }}>
                  🛁 5.5 Baths
                </span>
                <span className="badge" style={{ backgroundColor: 'rgba(16, 185, 129, 0.08)', color: '#10B981', fontWeight: 700, padding: '3px 8px' }}>
                  📐 6,200 sqft
                </span>
              </div>

              {/* Matched Buyer Context */}
              <p style={{ fontSize: '12.5px', color: 'var(--text-muted)', marginBottom: '16px', lineHeight: 1.45 }}>
                Matched with <strong>Rohan Verma</strong> ($4.5M–$6.0M budget, wants private pool & high ceilings).
              </p>

              {/* Full Width Primary CTA Button */}
              <button
                onClick={onOpenQuickActions}
                className="btn btn-primary"
                style={{
                  width: '100%',
                  height: '42px',
                  padding: '0 16px',
                  fontSize: '13.5px',
                  borderRadius: 'var(--radius-md)',
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  background: 'linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%)',
                  boxShadow: '0 4px 16px rgba(37, 99, 235, 0.35)'
                }}
              >
                <MessageSquare size={16} />
                <span>Send Pitch & Video Tour</span>
              </button>
            </div>
          </div>


        </div>
      </div>

      {/* Moved Executive Widgets Panel: AI Signals, System Status, Shortcuts & Leaderboard */}
      <div className="dashboard-widgets-grid" style={{ display: 'grid', gridTemplateColumns: '7fr 5fr', gap: 'var(--space-6)', marginTop: 'var(--space-2)', alignItems: 'start' }}>
        {/* Left Column: AI Timeline & Realtime Signals */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-5)' }}>
          {/* AI Real-time Detection & Action Timeline Feed */}
          <div className="card-standard elevation-level-1" style={{
            padding: '22px',
            backgroundColor: 'var(--surface-card)',
            borderRadius: 'var(--radius-lg)',
            border: '1px solid var(--border)',
            boxShadow: 'var(--shadow-level-1)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
              <h4 style={{ fontSize: '18px', fontWeight: 800, color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '8px', letterSpacing: '-0.02em' }}>
                <Sparkles size={20} className="pulse-ai" style={{ color: 'var(--accent)' }} />
                <span>⚡ AI Timeline & Realtime Signals</span>
              </h4>
              <span className="badge badge-success" style={{ fontSize: '10px', fontWeight: 700 }}>● Live Stream</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', position: 'relative' }}>
              {/* Event 1: Aarav Mehta Brochure Signal */}
              <div className="card-hover" style={{
                padding: '14px 16px',
                backgroundColor: 'rgba(37, 99, 235, 0.04)',
                borderRadius: 'var(--radius-md)',
                display: 'flex',
                alignItems: 'flex-start',
                gap: '12px',
                position: 'relative'
              }}>
                {/* Colored Timeline Status Dot & Lead Avatar */}
                <div style={{ position: 'relative', flexShrink: 0 }}>
                  <img
                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80"
                    alt="Aarav Mehta"
                    style={{ width: '36px', height: '36px', borderRadius: '50%', objectFit: 'cover', border: '2px solid #3B82F6', boxShadow: '0 0 10px rgba(59, 130, 246, 0.3)' }}
                  />
                  {/* Colored Blue Timeline Dot */}
                  <span style={{
                    position: 'absolute',
                    bottom: '-2px',
                    right: '-2px',
                    width: '12px',
                    height: '12px',
                    borderRadius: '50%',
                    backgroundColor: '#3B82F6',
                    border: '2px solid var(--surface-card)',
                    boxShadow: '0 0 6px rgba(59, 130, 246, 0.6)'
                  }} />
                </div>

                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', marginBottom: '4px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11.5px', fontWeight: 700, color: 'var(--accent)' }}>
                      <Sparkles size={13} className="pulse-ai" />
                      <span>AI Signal • Aarav Mehta</span>
                    </div>
                    {/* Bolder, Slightly Larger Timestamp */}
                    <span className="badge" style={{ fontSize: '12.5px', fontWeight: 800, color: '#3B82F6', backgroundColor: 'rgba(37, 99, 235, 0.1)', padding: '2px 8px', borderRadius: '6px' }}>
                      9:00 AM
                    </span>
                  </div>

                  <div style={{ fontSize: '13.5px', fontWeight: 700, color: 'var(--text-main)', lineHeight: 1.3, marginBottom: '8px' }}>
                    AI detected buyer opened digital brochure 4 times today.
                  </div>

                  <div style={{
                    padding: '8px 12px',
                    backgroundColor: 'var(--surface-card)',
                    borderRadius: '6px',
                    border: '1px solid var(--border)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '8px',
                    fontSize: '12px'
                  }}>
                    <span style={{ color: '#D97706', fontWeight: 700, fontSize: '11.5px', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                      💡 Recommended: Call within 30 mins
                    </span>
                    <button
                      onClick={onOpenQuickActions}
                      className="btn btn-primary"
                      style={{ height: '28px', fontSize: '11px', padding: '0 10px', gap: '4px', flexShrink: 0 }}
                    >
                      <Phone size={12} /> Call Now
                    </button>
                  </div>
                </div>
              </div>

              {/* Event 2: Marcus Chen Site Tour Completed */}
              <div className="card-hover" style={{
                padding: '14px 16px',
                backgroundColor: 'rgba(16, 185, 129, 0.04)',
                borderRadius: 'var(--radius-md)',
                display: 'flex',
                alignItems: 'flex-start',
                gap: '12px',
                position: 'relative'
              }}>
                {/* Colored Green Timeline Dot & Lead Avatar */}
                <div style={{ position: 'relative', flexShrink: 0 }}>
                  <img
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80"
                    alt="Marcus Chen"
                    style={{ width: '36px', height: '36px', borderRadius: '50%', objectFit: 'cover', border: '2px solid #10B981', boxShadow: '0 0 10px rgba(16, 185, 129, 0.3)' }}
                  />
                  {/* Colored Green Timeline Dot */}
                  <span style={{
                    position: 'absolute',
                    bottom: '-2px',
                    right: '-2px',
                    width: '12px',
                    height: '12px',
                    borderRadius: '50%',
                    backgroundColor: '#10B981',
                    border: '2px solid var(--surface-card)',
                    boxShadow: '0 0 6px rgba(16, 185, 129, 0.6)'
                  }} />
                </div>

                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', marginBottom: '4px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11.5px', fontWeight: 700, color: '#10B981' }}>
                      <CheckCircle size={13} />
                      <span>Tour Completed • Marcus Chen</span>
                    </div>
                    {/* Bolder, Slightly Larger Timestamp */}
                    <span className="badge" style={{ fontSize: '12.5px', fontWeight: 800, color: '#10B981', backgroundColor: 'rgba(16, 185, 129, 0.1)', padding: '2px 8px', borderRadius: '6px' }}>
                      8:15 AM
                    </span>
                  </div>

                  <div style={{ fontSize: '13.5px', fontWeight: 700, color: 'var(--text-main)', lineHeight: 1.3, marginBottom: '8px' }}>
                    Marcus Chen completed site tour of Tribeca High Loft.
                  </div>

                  <div style={{
                    padding: '8px 12px',
                    backgroundColor: 'var(--surface-card)',
                    borderRadius: '6px',
                    border: '1px solid var(--border)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '8px',
                    fontSize: '12px'
                  }}>
                    <span style={{ color: 'var(--accent)', fontWeight: 700, fontSize: '11.5px', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                      🎯 Recommended: Send pitchbook
                    </span>
                    <button
                      onClick={onOpenQuickActions}
                      className="btn btn-secondary"
                      style={{ height: '28px', fontSize: '11px', padding: '0 10px', gap: '4px', flexShrink: 0 }}
                    >
                      <Bot size={12} /> Send Pitch
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="dashboard-right-col" style={{ display: 'flex', flexDirection: 'column', gap: '28px', width: '100%' }}>
          {/* Calendar Timeline Card */}
          <div className="card-standard elevation-level-1" style={{
            padding: '16px',
            backgroundColor: 'var(--surface-card)',
            borderRadius: 'var(--radius-lg)',
            border: '1px solid var(--border)',
            boxShadow: 'var(--shadow-level-1)',
            width: '100%',
            boxSizing: 'border-box'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
              <div>
                <h4 style={{ fontSize: '18px', fontWeight: 800, color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '8px', letterSpacing: '-0.02em' }}>
                  <Calendar size={20} style={{ color: 'var(--accent)' }} />
                  <span>Calendar Timeline</span>
                </h4>
                <p style={{ fontSize: '11.5px', color: 'var(--text-muted)', marginTop: '2px', fontWeight: 600 }}>
                  Today's Schedule & Meetings
                </p>
              </div>
              <span className="badge badge-accent" style={{ fontSize: '10px', fontWeight: 700 }}>4 Events</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {/* Event 1: 09:00 Call Aarav */}
              <div className="card-hover" style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '11px 14px',
                backgroundColor: 'var(--surface)',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--border)'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <span className="badge" style={{
                    backgroundColor: 'rgba(37, 99, 235, 0.1)',
                    color: 'var(--accent)',
                    border: '1px solid rgba(37, 99, 235, 0.25)',
                    fontWeight: 700,
                    fontSize: '11.5px',
                    padding: '4px 8px'
                  }}>
                    09:00
                  </span>
                  <div>
                    <div style={{ fontSize: '13.5px', fontWeight: 700, color: 'var(--text-main)' }}>Call Aarav</div>
                    <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '1px' }}>High-Priority Follow-up Call</div>
                  </div>
                </div>
                <span className="badge badge-success" style={{ fontSize: '10px', fontWeight: 700 }}>Done</span>
              </div>

              {/* Event 2: 11:00 Site Visit */}
              <div className="card-hover" style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '11px 14px',
                backgroundColor: 'rgba(16, 185, 129, 0.04)',
                borderRadius: 'var(--radius-md)',
                border: '1px solid rgba(16, 185, 129, 0.25)'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <span className="badge" style={{
                    backgroundColor: 'rgba(16, 185, 129, 0.12)',
                    color: '#10B981',
                    border: '1px solid rgba(16, 185, 129, 0.3)',
                    fontWeight: 700,
                    fontSize: '11.5px',
                    padding: '4px 8px'
                  }}>
                    11:00
                  </span>
                  <div>
                    <div style={{ fontSize: '13.5px', fontWeight: 700, color: 'var(--text-main)' }}>Site Visit</div>
                    <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '1px' }}>Sky Villa Penthouse 12A</div>
                  </div>
                </div>
                <span className="badge badge-warning" style={{ fontSize: '10px', fontWeight: 700 }}>In Progress</span>
              </div>

              {/* Event 3: 02:00 Proposal Review */}
              <div className="card-hover" style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '11px 14px',
                backgroundColor: 'var(--surface)',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--border)'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <span className="badge" style={{
                    backgroundColor: 'rgba(245, 158, 11, 0.1)',
                    color: '#F59E0B',
                    border: '1px solid rgba(245, 158, 11, 0.25)',
                    fontWeight: 700,
                    fontSize: '11.5px',
                    padding: '4px 8px'
                  }}>
                    02:00
                  </span>
                  <div>
                    <div style={{ fontSize: '13.5px', fontWeight: 700, color: 'var(--text-main)' }}>Proposal Review</div>
                    <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '1px' }}>Tribeca Loft Terms & Pitchbook</div>
                  </div>
                </div>
                <span className="badge" style={{ fontSize: '10px', fontWeight: 600, color: 'var(--text-subtle)' }}>Upcoming</span>
              </div>

              {/* Event 4: 05:30 Client Meeting */}
              <div className="card-hover" style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '11px 14px',
                backgroundColor: 'var(--surface)',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--border)'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <span className="badge" style={{
                    backgroundColor: 'rgba(139, 92, 246, 0.1)',
                    color: '#8B5CF6',
                    border: '1px solid rgba(139, 92, 246, 0.25)',
                    fontWeight: 700,
                    fontSize: '11.5px',
                    padding: '4px 8px'
                  }}>
                    05:30
                  </span>
                  <div>
                    <div style={{ fontSize: '13.5px', fontWeight: 700, color: 'var(--text-main)' }}>Client Meeting</div>
                    <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '1px' }}>Rohan Verma & Investors</div>
                  </div>
                </div>
                <span className="badge" style={{ fontSize: '10px', fontWeight: 600, color: 'var(--text-subtle)' }}>Upcoming</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      </>
      )}
      {/* Why AI Recommendation & Confidence Explanation Modal */}
      <WhyAiExplanationModal
        isOpen={!!explainLead}
        onClose={() => setExplainLead(null)}
        lead={explainLead}
      />
    </div>
  );
// Exported AgentDashboard component
}
